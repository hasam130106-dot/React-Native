
import React from 'react';
import { View, Button } from 'react-native';

export default function StudyControls({
  onNext,
  onPrevious,
  onRemember,
  onReview
}) {
  return (
    <View style={{ margin: 20, gap: 10 }}>
      <Button title="Đã nhớ ✓" onPress={onRemember} />
      <Button title="Cần ôn tập" onPress={onReview} />
      <Button title="Quay lại" onPress={onPrevious} />
      <Button title="Tiếp theo" onPress={onNext} />
    </View>
  );
}
