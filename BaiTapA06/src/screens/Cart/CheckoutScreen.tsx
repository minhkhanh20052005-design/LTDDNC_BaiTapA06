import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, TextInput, Alert, ActivityIndicator } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import axiosClient from '../../api/axiosClient';
import { fetchCart } from '../../store/slices/cartSlice';

const CheckoutScreen = () => {
  const route: any = useRoute();
  const navigation: any = useNavigation();
  const dispatch = useDispatch<any>();
  const { selectedProducts } = route.params; // Nhận danh sách sản phẩm từ CartScreen
  const { user } = useSelector((state: any) => state.auth);

  // State form
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  // Tính tổng tiền
  const subTotal = selectedProducts.reduce((sum: number, item: any) => sum + (item.product.price * item.quantity), 0);
  const shippingFee = 30000;
  const total = subTotal + shippingFee;

  const handleOrder = async () => {
    if (!name || !phone || !address) return Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin nhận hàng');

    try {
      setLoading(true);
      const payload = {
        name, phone, address, 
        items: selectedProducts.map((item: any) => ({
          product: item.product._id,
          name: item.product.name, // Lưu lại tên phòng khi sản phẩm bị xóa
          image: item.product.image,
          quantity: item.quantity,
          price: item.product.price
        })),
        totalPrice: total,
        paymentMethod: 'COD'
      };

      await axiosClient.post('/orders', payload);
      
      // Load lại giỏ hàng (để cập nhật số lượng badge)
      dispatch(fetchCart());

      Alert.alert('Thành công', 'Đặt hàng thành công!', [
        { text: 'OK', onPress: () => navigation.navigate('Home') }
      ]);
    } catch (error) {
      Alert.alert('Lỗi', 'Đặt hàng thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Icon name="arrow-back" size={24}/></TouchableOpacity>
        <Text style={styles.headerTitle}>Thanh Toán</Text>
        <View style={{width: 24}}/>
      </View>

      <ScrollView contentContainerStyle={{padding: 15}}>
        {/* 1. Địa chỉ nhận hàng */}
        <View style={styles.section}>
            <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 10}}>
                <Icon name="location" size={20} color="#007BFF"/>
                <Text style={styles.sectionTitle}>Địa chỉ nhận hàng</Text>
            </View>
            <TextInput placeholder="Họ và tên" style={styles.input} value={name} onChangeText={setName}/>
            <TextInput placeholder="Số điện thoại" style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad"/>
            <TextInput placeholder="Địa chỉ (Số nhà, Phường, Quận...)" style={styles.input} value={address} onChangeText={setAddress}/>
        </View>

        {/* 2. Danh sách sản phẩm */}
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Danh sách sản phẩm</Text>
            {selectedProducts.map((item: any) => (
                <View key={item.product._id} style={styles.productItem}>
                    <Image source={{uri: item.product.image}} style={styles.img}/>
                    <View style={{flex: 1}}>
                        <Text numberOfLines={1} style={{fontWeight: 'bold'}}>{item.product.name}</Text>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 5}}>
                            <Text style={{color: 'red'}}>{item.product.price.toLocaleString()}đ</Text>
                            <Text>x{item.quantity}</Text>
                        </View>
                    </View>
                </View>
            ))}
        </View>

        {/* 3. Phương thức thanh toán */}
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
            <TouchableOpacity style={styles.methodActive}>
                <Icon name="radio-button-on" size={20} color="#007BFF"/>
                <View style={{marginLeft: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Thanh toán khi nhận hàng (COD)</Text>
                    <Text style={{fontSize: 12, color: '#666'}}>Thanh toán bằng tiền mặt khi nhận hàng</Text>
                </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.methodDisabled} disabled>
                <Icon name="radio-button-off" size={20} color="#ccc"/>
                <View style={{marginLeft: 10}}>
                    <Text style={{color: '#999'}}>Ví điện tử (Momo/ZaloPay)</Text>
                    <Text style={{fontSize: 10, color: '#999'}}>Sắp ra mắt</Text>
                </View>
            </TouchableOpacity>
        </View>

        {/* 4. Tóm tắt chi phí */}
        <View style={styles.section}>
            <View style={styles.row}><Text>Tạm tính</Text><Text>{subTotal.toLocaleString()}đ</Text></View>
            <View style={styles.row}><Text>Phí vận chuyển</Text><Text>{shippingFee.toLocaleString()}đ</Text></View>
            <View style={[styles.row, {marginTop: 10, borderTopWidth: 1, borderColor: '#eee', paddingTop: 10}]}>
                <Text style={{fontWeight: 'bold', fontSize: 16}}>Tổng cộng</Text>
                <Text style={{fontWeight: 'bold', fontSize: 18, color: 'red'}}>{total.toLocaleString()}đ</Text>
            </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.btnOrder} onPress={handleOrder} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff"/> : <Text style={styles.btnText}>ĐẶT HÀNG</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#fff', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  section: { backgroundColor: '#fff', padding: 15, marginBottom: 10 },
  sectionTitle: { fontWeight: 'bold', marginBottom: 10, marginLeft: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 5, padding: 10, marginBottom: 10 },
  productItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  img: { width: 50, height: 50, borderRadius: 5, marginRight: 10 },
  methodActive: { flexDirection: 'row', alignItems: 'center', padding: 10, borderWidth: 1, borderColor: '#007BFF', borderRadius: 5, marginBottom: 10, backgroundColor: '#e6f2ff' },
  methodDisabled: { flexDirection: 'row', alignItems: 'center', padding: 10, borderWidth: 1, borderColor: '#eee', borderRadius: 5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  footer: { padding: 15, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee' },
  btnOrder: { backgroundColor: '#FF5722', padding: 15, borderRadius: 5, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

export default CheckoutScreen;