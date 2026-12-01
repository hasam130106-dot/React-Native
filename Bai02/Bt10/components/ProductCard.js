
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProductCard({ item, onPress, onAdd }) {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>
          {item.price.toLocaleString('vi-VN')}đ
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={onAdd}>
        <Text style={styles.buttonText}>Thêm vào giỏ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 10,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 125,
    borderRadius: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#333',
  },
  price: {
    color: '#B8860B',
    fontWeight: 'bold',
    marginVertical: 7,
  },
  button: {
    backgroundColor: '#B8860B',
    padding: 9,
    borderRadius: 7,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
