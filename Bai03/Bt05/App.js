
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  AppState
} from 'react-native';

import NetInfo from '@react-native-community/netinfo';

export default function App() {
  const [ungDung, setUngDung] = useState(AppState.currentState);
  const [mang, setMang] = useState(false);
  const [loaiMang, setLoaiMang] = useState('Chưa xác định');
  const [suKien, setSuKien] = useState([]);

  useEffect(() => {
    const theoDoiApp = AppState.addEventListener('change', trangThai => {
      setUngDung(trangThai);

      let tenSuKien = trangThai === 'active'
        ? 'Mở lại ứng dụng'
        : 'Ứng dụng chuyển xuống nền';

      setSuKien(ds => [
        tenSuKien + ' - ' + new Date().toLocaleTimeString(),
        ...ds
      ].slice(0, 5));
    });

    const theoDoiMang = NetInfo.addEventListener(thongTin => {
      setMang(thongTin.isConnected === true);
      setLoaiMang(thongTin.type);
    });

    return () => {
      theoDoiApp.remove();
      theoDoiMang();
    };
  }, []);

  return (
    <View style={styles.page}>
      <Text style={styles.title}>DEVICE STATE</Text>
      <Text style={styles.sub}>Thông tin hoạt động thiết bị</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Ứng dụng</Text>
        <Text style={styles.value}>
          {ungDung === 'active' ? 'Đang hoạt động' : 'Đang chạy nền'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Kết nối Internet</Text>
        <Text style={{
          color: mang ? 'green' : 'red',
          fontSize: 17,
          fontWeight: 'bold'
        }}>
          {mang ? 'Đã kết nối' : 'Mất kết nối'}
        </Text>
        <Text>Loại mạng: {loaiMang}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Lịch sử hoạt động</Text>

        {suKien.length === 0
          ? <Text>Chưa có sự kiện</Text>
          : suKien.map((item, index) => (
            <Text key={index} style={styles.event}>
              {index + 1}. {item}
            </Text>
          ))
        }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#EAF1F5',
    padding: 20,
    paddingTop: 60
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#087F8C'
  },
  sub: {
    textAlign: 'center',
    marginBottom: 25,
    color: '#666'
  },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 10,
    marginBottom: 15
  },
  label: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12
  },
  value: {
    color: '#087F8C',
    fontSize: 16
  },
  event: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#eee',
    color: '#444'
  }
});
