
import React, { useState, useRef, useEffect } from 'react';
import {
  Text,
  TouchableOpacity,
  Animated,
  View
} from 'react-native';

export default function Flashcard({ word }) {
  const [flipped, setFlipped] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    animation.setValue(0);
    setFlipped(false);
  }, [word, animation]);

  const flipCard = () => {
    Animated.timing(animation, {
      toValue: flipped ? 0 : 1,
      duration: 400,
      useNativeDriver: true
    }).start();

    setFlipped(!flipped);
  };

  const frontRotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg']
  });

  const backRotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg']
  });

  return (
    <TouchableOpacity onPress={flipCard} activeOpacity={1}>
      <View style={{ height: 220, margin: 20 }}>

        <Animated.View style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundColor: '#BFDBFE',
          borderRadius: 15,
          justifyContent: 'center',
          alignItems: 'center',
          backfaceVisibility: 'hidden',
          transform: [
            { perspective: 1000 },
            { rotateY: frontRotate }
          ]
        }}>
          <Text style={{ fontSize: 30, fontWeight: 'bold' }}>
            {word.en}
          </Text>
          <Text>Nhấn để xem nghĩa</Text>
        </Animated.View>

        <Animated.View style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundColor: '#BBF7D0',
          borderRadius: 15,
          justifyContent: 'center',
          alignItems: 'center',
          backfaceVisibility: 'hidden',
          transform: [
            { perspective: 1000 },
            { rotateY: backRotate }
          ]
        }}>
          <Text style={{ fontSize: 30, fontWeight: 'bold' }}>
            {word.vi}
          </Text>
          <Text>Nhấn để quay lại</Text>
        </Animated.View>

      </View>
    </TouchableOpacity>
  );
}
