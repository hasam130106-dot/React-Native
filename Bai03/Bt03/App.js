
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import ProductCard from './components/ProductCard';

const products = [
  { id: '1', name: 'Tai nghe Bluetooth', price: '450.000đ', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
  { id: '2', name: 'Đồng hồ thông minh', price: '890.000đ', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
  { id: '3', name: 'Máy ảnh mini', price: '1.200.000đ', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400' },
  { id: '4', name: 'Giày thể thao', price: '650.000đ', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
  { id: '5', name: 'Balo thời trang', price: '350.000đ', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
  { id: '6', name: 'Kính thời trang', price: '280.000đ', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400' },
];

export default function App() {
  const { width, height } = useWindowDimensions();

  const columns = width < 500 ? 1 : width < 850 ? 2 : 3;
  const orientation = width > height ? 'Ngang' : 'Dọc';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SÂM STORE</Text>
      <Text style={styles.subtitle}>Sản phẩm dành cho bạn</Text>

      <View style={styles.info}>
        <Text>Chiều rộng: {Math.round(width)} px</Text>
        <Text>Chiều cao: {Math.round(height)} px</Text>
        <Text>Chế độ: {orientation}</Text>
      </View>

      <Text style={styles.heading}>DANH SÁCH SẢN PHẨM</Text>

      <FlatList
        key={columns}
        data={products}
        numColumns={columns}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard product={item} columns={columns} />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5F7',
    paddingTop: 45,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#245B45',
  },
  subtitle: {
    color: '#777',
    marginTop: 5,
  },
  info: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    gap: 7,
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 22,
    marginBottom: 12,
    color: '#333',
  },
  list: {
    paddingBottom: 25,
  },
});
