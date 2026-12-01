
import React from 'react';
import {
  View,
  Text,
  TextInput,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function AddSubjectModal({
  visible,
  name,
  score,
  setName,
  setScore,
  onSave,
  onClose,
}) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>THÊM MÔN HỌC</Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập tên môn học"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Nhập điểm từ 0 đến 10"
            value={score}
            onChangeText={setScore}
            keyboardType="decimal-pad"
          />

          <TouchableOpacity style={styles.save} onPress={onSave}>
            <Text style={styles.buttonText}>LƯU</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.close} onPress={onClose}>
            <Text style={styles.buttonText}>ĐÓNG</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#0008',
    justifyContent: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 15,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  save: {
    backgroundColor: '#2563EB',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  close: {
    backgroundColor: '#EF4444',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
