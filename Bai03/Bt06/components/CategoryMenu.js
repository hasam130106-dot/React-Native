
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CategoryMenu({ selected, onSelect }) {
  const categories = ['Tất cả', 'Bình thường', 'Quan trọng'];

  return (
    <View style={styles.container}>
      {categories.map(item => (
        <TouchableOpacity
          key={item}
          style={[
            styles.button,
            selected === item && styles.active
          ]}
          onPress={() => onSelect(item)}
        >
          <Text style={[
            styles.text,
            selected === item && styles.activeText
          ]}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    backgroundColor: '#E8EEF5',
    borderRadius: 20,
  },
  active: {
    backgroundColor: '#1769AA',
  },
  text: {
    color: '#444',
    fontSize: 12,
  },
  activeText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
