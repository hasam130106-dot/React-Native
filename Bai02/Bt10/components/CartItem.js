
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.price}>
          {item.price.toLocaleString('vi-VN')}đ
        </Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.qty} onPress={onDecrease}>
            <Text>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>{item.quantity}</Text>

          <TouchableOpacity style={styles.qty} onPress={onIncrease}>
            <Text>+</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onRemove}>
            <Text style={styles.remove}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  price: {
    color: '#B8860B',
    marginVertical: 7,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  qty: {
    backgroundColor: '#eee',
    width: 27,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  quantity: {
    fontWeight: 'bold',
  },
  remove: {
    color: 'red',
  },
});
