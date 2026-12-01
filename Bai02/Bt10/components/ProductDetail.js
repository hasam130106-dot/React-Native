
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProductDetail({ item, onAdd, onBack }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.price}>
        {item.price.toLocaleString('vi-VN')}đ
      </Text>

      <Text style={styles.description}>{item.description}</Text>

      <TouchableOpacity style={styles.button} onPress={onAdd}>
        <Text style={styles.buttonText}>THÊM VÀO GIỎ HÀNG</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>Quay lại cửa hàng</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
  },
  image: {
    width: '100%',
    height: 280,
    borderRadius: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 15,
  },
  price: {
    color: '#B8860B',
    fontSize: 21,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  description: {
    fontSize: 15,
    color: '#555',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#B8860B',
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  back: {
    textAlign: 'center',
    marginTop: 18,
    color: '#555',
  },
});
