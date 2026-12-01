
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Keyboard,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [clipboardText, setClipboardText] = useState('');

  const copyText = async () => {
    if (!text.trim()) {
      Alert.alert('Thông báo', 'Bạn chưa nhập văn bản!');
      return;
    }

    try {
      setClipboardText(text);
      await Clipboard.setStringAsync(text);
      Keyboard.dismiss();
      Alert.alert('Thành công', 'Đã sao chép văn bản!');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép!');
    }
  };

  const pasteText = async () => {
    let value = clipboardText;

    if (!value) {
      value = await Clipboard.getStringAsync();
    }

    if (!value.trim()) {
      Alert.alert('Thông báo', 'Clipboard đang trống!');
      return;
    }

    setText(value);
    setResult(value);
    Keyboard.dismiss();
  };

  const deleteText = () => {
    setText('');
    setResult('');
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.smallTitle}>SÂM APPLICATION</Text>
        <Text style={styles.title}>Text Tool</Text>
        <Text style={styles.subtitle}>
          Công cụ sao chép và lưu trữ văn bản
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>NỘI DUNG VĂN BẢN</Text>

        <TextInput
          style={styles.input}
          placeholder="Viết nội dung của bạn..."
          multiline
          value={text}
          onChangeText={setText}
          textAlignVertical="top"
        />

        <View style={styles.footer}>
          <Text style={styles.count}>
            {text.length} ký tự
          </Text>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.copy} onPress={copyText}>
            <Text style={styles.buttonText}>Sao chép</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.paste} onPress={pasteText}>
            <Text style={styles.buttonText}>Dán văn bản</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.delete} onPress={deleteText}>
            <Text style={styles.buttonText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>KẾT QUẢ DÁN</Text>
        <Text style={styles.result}>
          {result || 'Nội dung được sao chép sẽ hiển thị tại đây.'}
        </Text>
      </View>

      <Text style={styles.bottom}>SÂM TEXT TOOL © 2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E9E6DF',
    padding: 22,
    paddingTop: 65,
  },
  header: {
    marginBottom: 30,
  },
  smallTitle: {
    color: '#92764A',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#25372C',
    marginTop: 8,
  },
  subtitle: {
    color: '#777',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#92764A',
    marginBottom: 15,
    letterSpacing: 1,
  },
  input: {
    height: 160,
    backgroundColor: '#F7F6F2',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#25372C',
  },
  footer: {
    alignItems: 'flex-end',
    marginTop: 10,
  },
  count: {
    color: '#92764A',
    fontSize: 13,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 8,
  },
  copy: {
    backgroundColor: '#25372C',
    padding: 12,
    borderRadius: 9,
    flex: 1,
    alignItems: 'center',
  },
  paste: {
    backgroundColor: '#92764A',
    padding: 12,
    borderRadius: 9,
    flex: 1,
    alignItems: 'center',
  },
  delete: {
    backgroundColor: '#A64B42',
    padding: 12,
    borderRadius: 9,
    flex: 1,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  resultBox: {
    backgroundColor: '#25372C',
    padding: 20,
    borderRadius: 18,
    marginTop: 22,
    minHeight: 140,
  },
  resultTitle: {
    color: '#D8B978',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 15,
  },
  result: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 23,
  },
  bottom: {
    textAlign: 'center',
    color: '#92764A',
    marginTop: 30,
    fontSize: 11,
    letterSpacing: 2,
  },
});
