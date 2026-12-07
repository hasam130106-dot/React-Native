
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function NoteForm({
  title,
  content,
  setTitle,
  setContent,
  onSave,
  onPaste,
  onCancel,
  editing,
}) {
  return (
    <View style={styles.form}>
      <Text style={styles.heading}>
        {editing ? 'Sửa ghi chú' : 'Ghi chú mới'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Tiêu đề"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.area]}
        placeholder="Nhập nội dung ghi chú..."
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.paste} onPress={onPaste}>
          <Text style={styles.buttonText}>Dán</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.save} onPress={onSave}>
          <Text style={styles.buttonText}>Lưu</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancel} onPress={onCancel}>
          <Text style={styles.buttonText}>Hủy</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
    elevation: 3,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1769AA',
  },
  input: {
    backgroundColor: '#F2F5F8',
    padding: 12,
    borderRadius: 9,
    marginBottom: 12,
    fontSize: 15,
  },
  area: {
    height: 110,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  save: {
    flex: 1,
    backgroundColor: '#1769AA',
    padding: 12,
    borderRadius: 9,
    alignItems: 'center',
  },
  paste: {
    flex: 1,
    backgroundColor: '#168C75',
    padding: 12,
    borderRadius: 9,
    alignItems: 'center',
  },
  cancel: {
    flex: 1,
    backgroundColor: '#777',
    padding: 12,
    borderRadius: 9,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
