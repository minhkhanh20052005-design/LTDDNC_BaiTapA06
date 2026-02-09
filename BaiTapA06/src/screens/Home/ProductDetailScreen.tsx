import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons'; // Import Icon
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';

const ProductDetailScreen = () => {
  const navigation = useNavigation();
  const route: any = useRoute();
  const { product } = route.params;
  const dispatch = useDispatch<any>();

  const handleAddToCart = async () => {
    try {
      // Gọi Action thêm vào giỏ hàng
      await dispatch(addToCart({ productId: product._id, quantity: 1 })).unwrap();
      Alert.alert('Thành công', 'Đã thêm sản phẩm vào giỏ hàng');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể thêm vào giỏ hàng');
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết sản phẩm</Text>
        <View style={{width: 24}} /> 
      </View>

      <ScrollView contentContainerStyle={{paddingBottom: 20}}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{product.name}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{product.price.toLocaleString()} đ</Text>
            {product.discount > 0 && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>-{product.discount}%</Text>
              </View>
            )}
          </View>
          
          <Text style={styles.sectionTitle}>Mô tả</Text>
          <Text style={styles.description}>{product.description || 'Chưa có mô tả.'}</Text>
          
          <Text style={styles.sectionTitle}>Hãng sản xuất</Text>
          <Text style={styles.subInfo}>{product.category}</Text>
        </View>
      </ScrollView>

      {/* Footer: Nút Thêm vào giỏ */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.buyButton} onPress={handleAddToCart}>
          <Icon name="cart-outline" size={24} color="#fff" style={{marginRight: 10}} />
          <Text style={styles.buyText}>Thêm vào giỏ hàng</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  image: { width: '100%', height: 300, backgroundColor: '#f9f9f9' },
  infoContainer: { padding: 20 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  price: { fontSize: 22, color: 'red', fontWeight: 'bold', marginRight: 10 },
  discountBadge: { backgroundColor: 'red', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  discountText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 10, marginBottom: 5 },
  description: { fontSize: 14, color: '#555', lineHeight: 22, marginBottom: 10 },
  subInfo: { fontSize: 16, color: '#333' },
  footer: { padding: 15, borderTopWidth: 1, borderTopColor: '#eee', backgroundColor: '#fff' },
  // Style Nút bấm có Icon
  buyButton: { 
    flexDirection: 'row', // Xếp ngang icon và chữ
    backgroundColor: '#007BFF', 
    padding: 15, 
    borderRadius: 8, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  buyText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});

export default ProductDetailScreen;