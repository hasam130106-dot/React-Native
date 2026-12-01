
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SubjectItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.score}>Điểm: {item.score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  score: {
    fontSize: 16,
    color: '#2563EB',
    marginTop: 5,
  },
});
