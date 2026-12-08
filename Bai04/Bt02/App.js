
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button,
  FlatList, StyleSheet, Alert, Platform
} from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

const FILE = FileSystem.documentDirectory + 'notes.json';
const BACKUP = FileSystem.documentDirectory + 'backup.json';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);

  const categories = ['Học tập', 'Cá nhân', 'Công việc'];

  const save = async (data) => {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem('notes.json', JSON.stringify(data));
      } else {
        await FileSystem.writeAsStringAsync(FILE, JSON.stringify(data));
      }

      setNotes(data);
      return true;
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu dữ liệu');
      return false;
    }
  };

  const loadNotes = async () => {
    try {
      let text;

      if (Platform.OS === 'web') {
        text = localStorage.getItem('notes.json');
      } else {
        const file = await FileSystem.getInfoAsync(FILE);

        if (file.exists) {
          text = await FileSystem.readAsStringAsync(FILE);
        }
      }

      if (text) {
        const data = JSON.parse(text);

        if (!Array.isArray(data)) throw new Error();

        setNotes(data);
      } else {
        setNotes([]);
        await save([]);
      }
    } catch (error) {
      setNotes([]);
      await save([]);
    }
  };
useEffect(() => {
  const load = async () => {
    
  };

  load();
}, []);

  const addNote = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Thông báo', 'Nhập đầy đủ thông tin');
      return;
    }

    let data = [...notes];

    if (editId !== null) {
      data = data.map(n => n.id === editId
        ? {
            ...n,
            title,
            content,
            category,
            date: new Date().toLocaleDateString()
          }
        : n
      );
    } else {
      data.unshift({
        id: Date.now().toString(),
        title,
        content,
        category,
        date: new Date().toLocaleDateString()
      });
    }

    const success = await save(data);

    if (success) {
      setTitle('');
      setContent('');
      setEditId(null);
    }
  };

  const deleteNote = async (id) => {
    await save(notes.filter(n => n.id !== id));
  };

  const editNote = (item) => {
    setTitle(item.title);
    setContent(item.content);
    setCategory(item.category);
    setEditId(item.id);
  };

  const backup = async () => {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem('backup.json', JSON.stringify(notes));
      } else {
        await FileSystem.writeAsStringAsync(
          BACKUP,
          JSON.stringify(notes)
        );
      }

      Alert.alert('Thông báo', 'Sao lưu thành công');
    } catch (error) {
      Alert.alert('Lỗi', 'Sao lưu thất bại');
    }
  };

  const restore = async () => {
    try {
      let text;

      if (Platform.OS === 'web') {
        text = localStorage.getItem('backup.json');
      } else {
        const file = await FileSystem.getInfoAsync(BACKUP);

        if (!file.exists) {
          Alert.alert('Thông báo', 'Chưa có bản sao lưu');
          return;
        }

        text = await FileSystem.readAsStringAsync(BACKUP);
      }

      if (!text) {
        Alert.alert('Thông báo', 'Chưa có bản sao lưu');
        return;
      }

      const data = JSON.parse(text);

      const valid = Array.isArray(data) && data.every(n =>
        n &&
        typeof n.id === 'string' &&
        typeof n.title === 'string' &&
        typeof n.content === 'string' &&
        typeof n.category === 'string' &&
        typeof n.date === 'string'
      );

      if (!valid) {
        Alert.alert('Lỗi', 'Dữ liệu sao lưu không hợp lệ');
        return;
      }

      const success = await save(data);

      if (success) {
        setTitle('');
        setContent('');
        setEditId(null);
        Alert.alert('Thông báo', 'Khôi phục thành công');
      }
    } catch (error) {
      Alert.alert('Thông báo', 'Không có bản sao lưu hợp lệ');
    }
  };

  const deleteAll = async () => {
    const success = await save([]);

    if (success) {
      setTitle('');
      setContent('');
      setEditId(null);
      Alert.alert('Thông báo', 'Đã xóa tất cả ghi chú');
    }
  };

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>QUẢN LÝ GHI CHÚ</Text>

      <TextInput
        style={styles.input}
        placeholder="Tiêu đề"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Nội dung"
        value={content}
        onChangeText={setContent}
      />

      <View style={styles.row}>
        {categories.map(c => (
          <Text
            key={c}
            onPress={() => setCategory(c)}
            style={[styles.cat, category === c && styles.active]}
          >
            {c}
          </Text>
        ))}
      </View>

      <Button
        title={editId !== null ? 'CẬP NHẬT' : 'THÊM GHI CHÚ'}
        onPress={addNote}
        color="#6C63FF"
      />

      <View style={styles.row}>
        <Button title="Sao lưu" onPress={backup} />
        <Button title="Khôi phục" onPress={restore} />
        <Button title="Xóa hết" onPress={deleteAll} />
      </View>

      <Text style={styles.count}>
        Tổng: {notes.length} ghi chú
      </Text>

      {categories.map(c => (
        <Text key={c}>
          {c}: {notes.filter(n => n.category === c).length}
        </Text>
      ))}

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm tiêu đề..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text>Chưa có ghi chú</Text>}
        renderItem={({ item }) => (
          <View style={styles.note}>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text>{item.content}</Text>
            <Text>{item.category} - {item.date}</Text>

            <View style={styles.row}>
              <Button title="Sửa" onPress={() => editNote(item)} />
              <Button title="Xóa" onPress={() => deleteNote(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 45,
    backgroundColor: '#F0F0FF'
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6C63FF',
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    backgroundColor: 'white',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    flexWrap: 'wrap'
  },
  cat: {
    padding: 8,
    backgroundColor: '#DDD',
    borderRadius: 8
  },
  active: {
    backgroundColor: '#A5A0FF',
    color: 'white'
  },
  count: {
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 10
  },
  note: {
    backgroundColor: 'white',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8
  },
  noteTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#6C63FF'
  }
});
