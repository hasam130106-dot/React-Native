
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';

import Header from './components/Header';
import SaveButton from './components/SaveButton';
import DeleteButton from './components/DeleteButton';
import ExitButton from './components/ExitButton';
import ConfirmModal from './components/ConfirmModal';

export default function App() {
  const [modal, setModal] = useState('');
  const [data, setData] = useState('Chưa có dữ liệu');
  const [status, setStatus] = useState('Sẵn sàng');

  const handleSave = () => {
    setData('Thông tin đã được lưu');
    setStatus('Lưu thành công');
    setModal('save');
  };

  const handleDelete = () => {
    setData('Dữ liệu đã được xóa');
    setStatus('Xóa thành công');
    setModal('');
  };

  const handleExit = () => {
    setData('Đang chuẩn bị thoát ứng dụng');
    setStatus('Đang chờ xác nhận thoát');
    setModal('exit');
  };

  const handleConfirmExit = () => {
    setData('Đã xác nhận thoát ứng dụng');
    setStatus('Đã xác nhận thoát');
    setModal('');
  };

  const handleCancel = () => {
    setStatus('Đã hủy thao tác');
    setData('Thao tác chưa hoàn thành');
    setModal('');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1769D2" barStyle="light-content" />

      <Header />

      <View style={styles.content}>
        <Text style={styles.label}>TRẠNG THÁI DỮ LIỆU</Text>
        <Text style={styles.data}>{data}</Text>

        <Text style={styles.label}>TRẠNG THÁI HOẠT ĐỘNG</Text>
        <Text style={styles.status}>{status}</Text>

        <SaveButton onPress={handleSave} />

        <DeleteButton onPress={() => {
          setData('Đang chờ xác nhận xóa dữ liệu');
          setStatus('Đang chờ xác nhận xóa');
          setModal('delete');
        }} />

        <ExitButton onPress={handleExit} />
      </View>

      <ConfirmModal
        visible={modal === 'save'}
        title="Thành công"
        message="Lưu thông tin thành công!"
        isSave={true}
        onCancel={() => setModal('')}
      />

      <ConfirmModal
        visible={modal === 'delete'}
        title="Xác nhận xóa"
        message="Bạn có chắc chắn muốn xóa dữ liệu không?"
        onCancel={handleCancel}
        onConfirm={handleDelete}
      />

      <ConfirmModal
        visible={modal === 'exit'}
        title="Xác nhận thoát"
        message="Bạn có muốn thoát ứng dụng không?"
        onCancel={handleCancel}
        onConfirm={handleConfirmExit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F6FC',
    padding: 20,
    paddingTop: 60,
  },
  content: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
    gap: 18,
  },
  label: {
    fontSize: 14,
    color: '#777',
    fontWeight: 'bold',
  },
  data: {
    fontSize: 17,
    color: '#1769D2',
  },
  status: {
    fontSize: 16,
    color: '#219653',
    fontWeight: 'bold',
  },
});
