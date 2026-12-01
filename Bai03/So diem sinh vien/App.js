
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from './components/Header';
import SubjectItem from './components/SubjectItem';
import AddSubjectModal from './components/AddSubjectModal';

export default function App() {
  const [subjects, setSubjects] = useState([]);
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      const data = await AsyncStorage.getItem('subjects');
      if (data) setSubjects(JSON.parse(data));
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải dữ liệu');
    }
  };

  const addSubject = async () => {
    const point = Number(score.replace(',', '.'));

    if (!name.trim() || score.trim() === '') {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    if (!Number.isFinite(point) || point < 0 || point > 10) {
      Alert.alert('Thông báo', 'Điểm phải từ 0 đến 10');
      return;
    }

    const newData = [
      ...subjects,
      {
        id: Date.now().toString(),
        name: name.trim(),
        score: point,
      },
    ];

    try {
      await AsyncStorage.setItem('subjects', JSON.stringify(newData));
      setSubjects(newData);
      setName('');
      setScore('');
      setVisible(false);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu dữ liệu');
    }
  };

  const average = subjects.length
    ? subjects.reduce((sum, item) => sum + item.score, 0) / subjects.length
    : 0;

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.averageBox}>
        <Text style={styles.label}>ĐIỂM TRUNG BÌNH</Text>
        <Text style={styles.average}>{average.toFixed(2)}</Text>
        <Text>Tổng số môn: {subjects.length}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setVisible(true)}
      >
        <Text style={styles.buttonText}>+ THÊM MÔN HỌC</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>DANH SÁCH MÔN HỌC</Text>

      <FlatList
        data={subjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SubjectItem item={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có môn học nào!</Text>
        }
      />

      <AddSubjectModal
        visible={visible}
        name={name}
        score={score}
        setName={setName}
        setScore={setScore}
        onSave={addSubject}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 18,
    paddingTop: 45,
  },
  averageBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 18,
  },
  label: {
    fontWeight: 'bold',
    color: '#64748B',
  },
  average: {
    fontSize: 38,
    color: '#2563EB',
    fontWeight: 'bold',
    margin: 8,
  },
  button: {
    backgroundColor: '#16A34A',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 18,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
  },
});
