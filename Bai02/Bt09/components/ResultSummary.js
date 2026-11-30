
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ResultSummary({
  remembered,
  review,
  onRestart,
  onHome
}) {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20
    }}>
      <Text style={{ fontSize: 35 }}>🎉</Text>

      <Text style={{ fontSize: 26, fontWeight: 'bold' }}>
        Chúc mừng!
      </Text>

      <Text>Bạn đã hoàn thành bộ từ vựng.</Text>

      <Text style={{ fontSize: 18, margin: 10 }}>
        Đã nhớ: {remembered}
      </Text>

      <Text style={{ fontSize: 18, margin: 10 }}>
        Cần ôn tập: {review}
      </Text>

      <Button title="Học lại" onPress={onRestart} />
      <Button title="Trang chủ" onPress={onHome} />
    </View>
  );
}
