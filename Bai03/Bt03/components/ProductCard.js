
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProductCard({ product, columns }) {
  return (
    <View style={[styles.card, { width: `${100 / columns - 2}%` }]}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    margin: '1%',
    padding: 10,
    borderRadius: 12,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 130,
    borderRadius: 9,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
  },
  price: {
    color: '#E05B45',
    fontWeight: 'bold',
    marginTop: 6,
  },
});
