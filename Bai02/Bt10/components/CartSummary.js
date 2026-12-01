
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function CartSummary({ items, onCheckout }) {
  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayment = () => {
    if (items.length === 0) {
      Alert.alert('Thông báo', 'Giỏ hàng đang trống!');
      return;
    }

    onCheckout();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Tổng số lượng: {totalQuantity}
      </Text>

      <Text style={styles.total}>
        Tổng tiền: {totalPrice.toLocaleString('vi-VN')}đ
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handlePayment}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>THANH TOÁN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
  total: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#B8860B',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#B8860B',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
