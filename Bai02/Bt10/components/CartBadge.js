
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CartBadge({ count }) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🛒</Text>
      <View style={styles.badge}>
        <Text style={styles.number}>{count}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  icon: {
    fontSize: 25,
  },
  badge: {
    position: 'absolute',
    right: -8,
    top: -7,
    backgroundColor: 'red',
    borderRadius: 20,
    minWidth: 19,
    height: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
