import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>SỔ ĐIỂM SINH VIÊN</Text>
      <Text style={styles.subtitle}>Quản lý kết quả học tập</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#2563EB',
    padding: 22,
    borderRadius: 15,
    marginBottom: 18,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#DBEAFE',
    textAlign: 'center',
    marginTop: 7,
  },
});