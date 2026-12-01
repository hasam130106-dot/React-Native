
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>QUẢN LÝ THÔNG TIN</Text>
      <Text style={styles.sub}>Ứng dụng lưu trữ dữ liệu</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1769D2',
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  sub: {
    color: '#fff',
    marginTop: 8,
  },
});
