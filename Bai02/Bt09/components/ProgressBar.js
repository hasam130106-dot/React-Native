
import React from 'react';
import { View, Text } from 'react-native';

export default function ProgressBar({ current, total }) {
  return (
    <View style={{ margin: 20 }}>
      <Text style={{ fontSize: 16 }}>
        Tiến độ: {current}/{total} thẻ
      </Text>

      <View style={{
        height: 10,
        backgroundColor: '#ddd',
        borderRadius: 10,
        marginTop: 10
      }}>
        <View style={{
          height: 10,
          width: `${current / total * 100}%`,
          backgroundColor: '#2563EB',
          borderRadius: 10
        }} />
      </View>
    </View>
  );
}
