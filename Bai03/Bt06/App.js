
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  AppState,
  Keyboard,
  SafeAreaView,
  Modal,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryMenu from './components/CategoryMenu';
import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';

const NOTES_KEY = 'MY_NOTES';
const DRAFT_KEY = 'MY_DRAFT';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const notesRef = useRef([]);
  const draftRef = useRef({ title: '', content: '' });

  useEffect(() => {
    notesRef.current = notes;
  }, [notes]);

  useEffect(() => {
    draftRef.current = { title, content };
  }, [title, content]);

  useEffect(() => {
    async function loadData() {
      try {
        const savedNotes = await AsyncStorage.getItem(NOTES_KEY);
        const savedDraft = await AsyncStorage.getItem(DRAFT_KEY);

        if (savedNotes) {
          const data = JSON.parse(savedNotes);
          if (Array.isArray(data)) {
            setNotes(data);
          }
        }

        if (savedDraft) {
          const draft = JSON.parse(savedDraft);
          setTitle(draft.title || '');
          setContent(draft.content || '');

          if (draft.title || draft.content) {
            setShowForm(true);
          }
        }
      } catch (error) {
        Alert.alert('Thông báo', 'Không thể tải dữ liệu!');
      } finally {
        setLoaded(true);
      }
    }

    loadData();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(
      NOTES_KEY,
      JSON.stringify(notes)
    ).catch(error => console.log(error));
  }, [notes, loaded]);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {
        if (
          nextState === 'background' ||
          nextState === 'inactive'
        ) {
          try {
            await AsyncStorage.setItem(
              DRAFT_KEY,
              JSON.stringify(draftRef.current)
            );

            await AsyncStorage.setItem(
              NOTES_KEY,
              JSON.stringify(notesRef.current)
            );
          } catch (error) {
            console.log('Lỗi lưu dữ liệu:', error);
          }
        }
      }
    );

    return () => subscription.remove();
  }, []);

  const openForm = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
    setShowForm(true);
  };

  const saveNote = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tiêu đề và nội dung!'
      );
      return;
    }

    if (editingId !== null) {
      setNotes(oldNotes =>
        oldNotes.map(note =>
          note.id === editingId
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        important: false,
      };

      setNotes(oldNotes => [newNote, ...oldNotes]);
    }

    setTitle('');
    setContent('');
    setEditingId(null);
    setShowForm(false);

    Keyboard.dismiss();
    AsyncStorage.removeItem(DRAFT_KEY);

    Alert.alert('Thành công', 'Ghi chú đã được lưu!');
  };

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
    setShowForm(true);
  };

  const deleteNote = (id) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = () => {
    setNotes(oldNotes =>
      oldNotes.filter(note => note.id !== confirmDeleteId)
    );

    setConfirmDeleteId(null);

    Alert.alert('Thông báo', 'Đã xóa ghi chú!');
  };

  const cancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const toggleFavorite = (id) => {
    setNotes(oldNotes =>
      oldNotes.map(note =>
        note.id === id
          ? { ...note, important: !note.important }
          : note
      )
    );
  };

  const copyNote = async (text) => {
    try {
      await Clipboard.setStringAsync(text);
      Alert.alert('Thông báo', 'Đã sao chép nội dung!');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép!');
    }
  };

  const pasteNote = async () => {
    try {
      let text = await Clipboard.getStringAsync();

      if (
        !text &&
        typeof navigator !== 'undefined' &&
        navigator.clipboard
      ) {
        text = await navigator.clipboard.readText();
      }

      if (!text) {
        Alert.alert(
          'Thông báo',
          'Clipboard đang trống! Hãy sao chép văn bản trước.'
        );
        return;
      }

      setContent(oldContent =>
        oldContent ? oldContent + '\n' + text : text
      );
    } catch (error) {
      Alert.alert(
        'Lỗi',
        'Không thể dán. Hãy kiểm tra quyền truy cập Clipboard của trình duyệt.'
      );
    }
  };

  const cancelForm = () => {
    setShowForm(false);
    setTitle('');
    setContent('');
    setEditingId(null);

    Keyboard.dismiss();
    AsyncStorage.removeItem(DRAFT_KEY);
  };

  const filteredNotes = notes.filter(note => {
    const matchSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === 'Tất cả' ||
      (category === 'Quan trọng' && note.important) ||
      (category === 'Bình thường' && !note.important);

    return matchSearch && matchCategory;
  });

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <Text>Đang tải ghi chú...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <Header />

            <SearchBar
              value={search}
              onChange={setSearch}
            />

            <CategoryMenu
              selected={category}
              onSelect={setCategory}
            />

            {showForm && (
              <NoteForm
                title={title}
                content={content}
                setTitle={setTitle}
                setContent={setContent}
                onSave={saveNote}
                onPaste={pasteNote}
                onCancel={cancelForm}
                editing={editingId !== null}
              />
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Danh sách ghi chú ({filteredNotes.length})
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onEdit={editNote}
            onDelete={deleteNote}
            onFavorite={toggleFavorite}
            onCopy={copyNote}
          />
        )}
      />

      {!showForm && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={openForm}
        >
          <Text style={styles.addText}>
            + Thêm ghi chú
          </Text>
        </TouchableOpacity>
      )}

      <Modal
        visible={confirmDeleteId !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={cancelDelete}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              Xác nhận xóa
            </Text>

            <Text style={styles.modalText}>
              Bạn có chắc chắn muốn xóa ghi chú này không?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={cancelDelete}
              >
                <Text style={styles.buttonText}>
                  Hủy
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={confirmDelete}
              >
                <Text style={styles.buttonText}>
                  Xóa
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F5FA',
  },

  list: {
    padding: 18,
    paddingBottom: 100,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  section: {
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263746',
  },

  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    left: 20,
    backgroundColor: '#1769AA',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
  },

  addText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: '85%',
    backgroundColor: '#FFF',
    padding: 22,
    borderRadius: 15,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1769AA',
    marginBottom: 12,
  },

  modalText: {
    fontSize: 15,
    color: '#555',
    marginBottom: 22,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },

  cancelButton: {
    backgroundColor: '#888',
    padding: 12,
    borderRadius: 8,
  },

  confirmButton: {
    backgroundColor: '#E53935',
    padding: 12,
    borderRadius: 8,
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
