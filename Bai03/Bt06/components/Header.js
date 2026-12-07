
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>MY NOTES</Text>
      <Text style={styles.subtitle}>Ghi lại những điều quan trọng</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 15,
    paddingBottom: 20,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1769AA',
  },
  subtitle: {
    color: '#777',
    marginTop: 5,
  },
});
