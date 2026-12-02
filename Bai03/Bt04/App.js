
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, Modal, StyleSheet
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [ma, setMa] = useState('');
  const [ten, setTen] = useState('');
  const [lop, setLop] = useState('');
  const [email, setEmail] = useState('');
  const [thich, setThich] = useState('');
  const [hien, setHien] = useState(false);
  const [thongBao, setThongBao] = useState('');
  const [xacNhan, setXacNhan] = useState(false);

  useEffect(() => {
    docDuLieu();
  }, []);

  const docDuLieu = async () => {
    try {
      const data = await AsyncStorage.getItem('sinhvien');
      if (data) {
        const sv = JSON.parse(data);
        setMa(sv.ma);
        setTen(sv.ten);
        setLop(sv.lop);
        setEmail(sv.email);
        setThich(sv.thich);
      }
    } catch (e) {
      setThongBao('Không đọc được dữ liệu!');
      setHien(true);
    }
  };

  const luu = async () => {
    if (!ma.trim() || !ten.trim() || !lop.trim() || !email.trim()) {
      setThongBao('Bạn chưa nhập đủ thông tin!');
      setHien(true);
      return;
    }

    try {
      await AsyncStorage.setItem('sinhvien', JSON.stringify({
        ma, ten, lop, email, thich
      }));
      setThongBao('Đã lưu thông tin thành công!');
    } catch (e) {
      setThongBao('Lưu thất bại!');
    }
    setHien(true);
  };

  const xoa = async () => {
    try {
      await AsyncStorage.removeItem('sinhvien');
      setMa('');
      setTen('');
      setLop('');
      setEmail('');
      setThich('');
      setXacNhan(false);
      setThongBao('Đã xóa thông tin!');
      setHien(true);
    } catch (e) {
      setXacNhan(false);
      setThongBao('Xóa dữ liệu thất bại!');
      setHien(true);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>HỒ SƠ SINH VIÊN</Text>
          <Text style={styles.sub}>Thông tin cá nhân của bạn</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.heading}>Thông tin cơ bản</Text>

          <Text style={styles.label}>Mã sinh viên</Text>
          <TextInput style={styles.input} placeholder="Nhập mã SV"
            value={ma} onChangeText={setMa} />

          <Text style={styles.label}>Họ tên</Text>
          <TextInput style={styles.input} placeholder="Nhập họ tên"
            value={ten} onChangeText={setTen} />

          <Text style={styles.label}>Lớp</Text>
          <TextInput style={styles.input} placeholder="Nhập lớp"
            value={lop} onChangeText={setLop} />

          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="Nhập email"
            value={email} onChangeText={setEmail} />

          <Text style={styles.label}>Sở thích</Text>
          <TextInput style={styles.input} placeholder="Bạn thích gì?"
            value={thich} onChangeText={setThich} />

          <TouchableOpacity style={styles.save} onPress={luu}>
            <Text style={styles.btnText}>LƯU THÔNG TIN</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.delete}
            onPress={() => setXacNhan(true)}>
            <Text style={styles.btnText}>XÓA THÔNG TIN</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal transparent visible={xacNhan} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Xác nhận xóa</Text>
            <Text style={styles.message}>
              Bạn có muốn xóa toàn bộ thông tin không?
            </Text>
            <View style={styles.row}>
              <TouchableOpacity
                style={styles.cancel}
                onPress={() => setXacNhan(false)}>
                <Text style={styles.btnText}>HỦY</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.delete}
                onPress={xoa}>
                <Text style={styles.btnText}>ĐỒNG Ý</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal transparent visible={hien} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Thông báo</Text>
            <Text style={styles.message}>{thongBao}</Text>
            <TouchableOpacity
              style={styles.save}
              onPress={() => setHien(false)}>
              <Text style={styles.btnText}>ĐÓNG</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF2F5' },
  header: {
    backgroundColor: '#287C78',
    padding: 30,
    paddingTop: 55,
    alignItems: 'center'
  },
  title: { color: 'white', fontSize: 23, fontWeight: 'bold' },
  sub: { color: 'white', marginTop: 8 },
  form: {
    backgroundColor: 'white',
    margin: 18,
    padding: 18,
    borderRadius: 12
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#287C78',
    marginBottom: 15
  },
  label: { fontWeight: 'bold', marginBottom: 6, color: '#444' },
  input: {
    borderWidth: 1,
    borderColor: '#D5DEDF',
    padding: 11,
    borderRadius: 7,
    marginBottom: 13
  },
  save: {
    backgroundColor: '#287C78',
    padding: 14,
    borderRadius: 7,
    alignItems: 'center',
    marginTop: 8
  },
  delete: {
    backgroundColor: '#D9534F',
    padding: 14,
    borderRadius: 7,
    alignItems: 'center',
    flex: 1
  },
  btnText: { color: 'white', fontWeight: 'bold' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  dialog: {
    backgroundColor: 'white',
    padding: 22,
    borderRadius: 12,
    width: '100%',
    maxWidth: 340
  },
  dialogTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#287C78',
    textAlign: 'center'
  },
  message: {
    textAlign: 'center',
    marginVertical: 20,
    fontSize: 15
  },
  row: { flexDirection: 'row', gap: 10 },
  cancel: {
    flex: 1,
    backgroundColor: '#777',
    padding: 14,
    borderRadius: 7,
    alignItems: 'center'
  }
});
