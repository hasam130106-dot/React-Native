
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';

export default function ConfirmModal({
  visible,
  title,
  message,
  onCancel,
  onConfirm,
  isSave,
}) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          {isSave ? (
            <TouchableOpacity style={styles.confirm} onPress={onCancel}>
              <Text style={styles.confirmText}>Đóng</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.actions}>
              <TouchableOpacity style={styles.cancel} onPress={onCancel}>
                <Text style={styles.cancelText}>Hủy bỏ</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.confirm} onPress={onConfirm}>
                <Text style={styles.confirmText}>Đồng ý</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  dialog: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 18,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#302744',
    textAlign: 'center',
  },
  message: {
    color: '#716A7D',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 25,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancel: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    backgroundColor: '#EEEAF4',
  },
  cancelText: {
    color: '#554A68',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  confirm: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    backgroundColor: '#8064B5',
  },
  confirmText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
