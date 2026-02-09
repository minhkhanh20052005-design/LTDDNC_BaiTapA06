import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const ProfileScreen = () => {
  const { user } = useSelector((state: any) => state.auth);
  const navigation: any = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header với nút Back */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
         <Icon name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <Image source={{ uri: user?.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.info}>{user?.email}</Text>
        <Text style={styles.info}>{user?.phone || 'Chưa cập nhật SĐT'}</Text>
      </View>

      <TouchableOpacity 
        style={styles.btn} 
        onPress={() => navigation.navigate('EditProfile')}
      >
        <Text style={styles.btnText}>Cập nhật hồ sơ</Text>
      </TouchableOpacity>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center', backgroundColor: '#fff' },
  backBtn: { alignSelf: 'flex-start', marginBottom: 10 },
  infoContainer: { alignItems: 'center', marginBottom: 30, marginTop: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15, borderWidth: 2, borderColor: '#eee' },
  name: { fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  info: { fontSize: 16, color: '#555', marginBottom: 5 },
  btn: { width: '100%', padding: 15, backgroundColor: '#007BFF', borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' }
});

export default ProfileScreen;