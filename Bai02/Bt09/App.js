
import React, { useState } from 'react';
import { View, Text, Button, StatusBar } from 'react-native';

import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';


const words = [
  { en: 'Hello', vi: 'Xin chào' },
  { en: 'Apple', vi: 'Quả táo' },
  { en: 'Book', vi: 'Quyển sách' },
  { en: 'School', vi: 'Trường học' },
  { en: 'Friend', vi: 'Bạn bè' },
  { en: 'Family', vi: 'Gia đình' },
  { en: 'Beautiful', vi: 'Xinh đẹp' },
  { en: 'Happy', vi: 'Hạnh phúc' },
  { en: 'Water', vi: 'Nước' },
  { en: 'Love', vi: 'Tình yêu' }
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [remembered, setRemembered] = useState([]);
  const [review, setReview] = useState([]);
  const [completed, setCompleted] = useState(false);

 
  const next = () => {
    if (index === words.length - 1) {
      setCompleted(true);
    } else {
      setIndex(index + 1);
    }
  };

  
  const previous = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  
  const markRemembered = () => {
    setRemembered(old =>
      old.includes(index) ? old : [...old, index]
    );

    setReview(old => old.filter(item => item !== index));
  };

 
  const markReview = () => {
    setReview(old =>
      old.includes(index) ? old : [...old, index]
    );

    setRemembered(old => old.filter(item => item !== index));
  };

 
  const restart = () => {
    setIndex(0);
    setRemembered([]);
    setReview([]);
    setCompleted(false);
    setStarted(true);
  };

  
  const home = () => {
    setStarted(false);
    setCompleted(false);
    setIndex(0);
    setRemembered([]);
    setReview([]);
  };

  
  if (!started) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#F5F7FF'
      }}>
        <StatusBar backgroundColor="#2563EB" />

        <Text style={{
          fontSize: 26,
          fontWeight: 'bold',
          textAlign: 'center'
        }}>
          HỌC TỪ VỰNG
        </Text>

        <Text style={{ textAlign: 'center', margin: 15 }}>
          Chọn bộ từ vựng để bắt đầu
        </Text>

        <DeckCard
          title="English Vocabulary"
          onPress={() => setStarted(true)}
        />
      </View>
    );
  }

  
  if (completed) {
    return (
      <ResultSummary
        remembered={remembered.length}
        review={review.length}
        onRestart={restart}
        onHome={home}
      />
    );
  }

  
  return (
    <View style={{
      flex: 1,
      paddingTop: 50,
      backgroundColor: '#F5F7FF'
    }}>
      <StatusBar backgroundColor="#2563EB" />

      <Text style={{
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center'
      }}>
        FLASHCARD
      </Text>

      <ProgressBar
        current={index + 1}
        total={words.length}
      />

      <Flashcard word={words[index]} />

      <StudyControls
        onNext={next}
        onPrevious={previous}
        onRemember={markRemembered}
        onReview={markReview}
      />
    </View>
  );
}
