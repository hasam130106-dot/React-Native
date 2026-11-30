
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export default function DeckCard({ title, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: '#DBEAFE',
        padding: 20,
        margin: 15,
        borderRadius: 10
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
        📚 {title}
      </Text>
      <Text>10 từ vựng</Text>
    </TouchableOpacity>
  );
}
