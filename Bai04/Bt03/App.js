
import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert, Platform
} from 'react-native';

import {
  initDatabase, getClasses, saveClass, removeClass,
  getStudents, saveStudent, removeStudent, getStatistics
} from './database/database';

export default function App() {
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState('students');
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState(0);
  const [sort, setSort] = useState('fullname');

  const empty = {
    class_id: 1,
    code: '',
    fullname: '',
    email: '',
    phone: '',
    score: ''
  };

  const [student, setStudent] = useState(empty);
  const [studentId, setStudentId] = useState(null);
  const [className, setClassName] = useState('');
  const [classId, setClassId] = useState(null);

  useEffect(() => {
    initDatabase()
      .then(() => setReady(true))
      .catch(e => Alert.alert('Lỗi database', e.message));
  }, []);

  const loadData = useCallback(async () => {
    try {
      const c = await getClasses();
      setClasses(c);

      const s = await getStudents(search, filter, sort);
      setStudents(s);

      const st = await getStatistics();
      setStats(st);
    } catch (e) {
      Alert.alert('Lỗi', e.message);
    }
  }, [search, filter, sort]);

  useEffect(() => {
    if (ready) loadData();
  }, [ready, loadData]);

  function change(key, value) {
    setStudent(old => ({ ...old, [key]: value }));
  }

  
async function saveNewStudent() {
  const s = {
    ...student,
    class_id: Number(student.class_id),
    code: student.code.trim(),
    fullname: student.fullname.trim(),
    email: student.email.trim(),
    phone: student.phone.trim(),
    score: Number(student.score)
  };

  const notify = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(title + '\n' + message);
    } else {
      Alert.alert(title, message);
    }
  };

  if (!s.code || !s.fullname || !s.email ||
      !s.phone || student.score === '') {
    notify('Thông báo', 'Vui lòng nhập đầy đủ thông tin');
    return;
  }

  if (!s.email.includes('@')) {
    notify('Thông báo', 'Email không hợp lệ');
    return;
  }

  if (!/^[0-9]{10,11}$/.test(s.phone)) {
    notify('Thông báo', 'Số điện thoại phải có 10 hoặc 11 số');
    return;
  }

  if (!Number.isFinite(s.score) || s.score < 0 || s.score > 10) {
    notify('Thông báo', 'Điểm phải từ 0 đến 10');
    return;
  }

  if (!classes.some(c => Number(c.id) === s.class_id)) {
    notify('Thông báo', 'Vui lòng chọn lớp');
    return;
  }

  try {
    await saveStudent(s, studentId);

    setStudent(empty);
    setStudentId(null);

    await loadData();

    notify('Thành công', studentId
      ? 'Cập nhật sinh viên thành công'
      : 'Thêm sinh viên thành công');

  } catch (e) {
    notify('Lỗi', e.message || 'Không thể lưu sinh viên');
  }
}


  

  function editStudent(s) {
    setStudent({
      class_id: s.class_id,
      code: s.code,
      fullname: s.fullname,
      email: s.email,
      phone: s.phone,
      score: String(s.score)
    });
    setStudentId(s.id);
    setTab('students');
  }

  async function deleteStudent(id) {
    const performDelete = async () => {
      try {
        await removeStudent(id);
        await loadData();

        if (Platform.OS === 'web') {
          window.alert('Đã xóa sinh viên thành công!');
        } else {
          Alert.alert('Thành công', 'Đã xóa sinh viên thành công!');
        }
      } catch (e) {
        if (Platform.OS === 'web') {
          window.alert('Lỗi: ' + e.message);
        } else {
          Alert.alert('Lỗi', e.message);
        }
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Bạn có chắc muốn xóa sinh viên này không?')) {
        await performDelete();
      }
    } else {
      Alert.alert('Xác nhận', 'Bạn muốn xóa sinh viên?', [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: performDelete
        }
      ]);
    }
  }

  async function saveNewClass() {
    if (!className.trim()) {
      Alert.alert('Thông báo', 'Nhập tên lớp học');
      return;
    }

    try {
      await saveClass(className.trim(), classId);
      setClassName('');
      setClassId(null);
      await loadData();
    } catch (e) {
      Alert.alert('Lỗi', e.message);
    }
  }

  function deleteClass(id) {
    const confirmDelete = async () => {
      try {
        await removeClass(id);
        await loadData();
      } catch (e) {
        Alert.alert('Không thể xóa', e.message);
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Bạn muốn xóa lớp này?')) {
        confirmDelete();
      }
    } else {
      Alert.alert('Xác nhận', 'Bạn muốn xóa lớp này?', [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', onPress: confirmDelete }
      ]);
    }
  }

  if (!ready) {
    return (
      <View style={styles.center}>
        <Text>Đang tải StudentApp...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>STUDENT APP</Text>
        <Text style={styles.subtitle}>QUẢN LÝ SINH VIÊN</Text>
      </View>

      <View style={styles.tabs}>
        {[
          ['students', 'Sinh viên'],
          ['classes', 'Lớp học'],
          ['stats', 'Thống kê']
        ].map(t => (
          <TouchableOpacity
            key={t[0]}
            style={[styles.tab, tab === t[0] && styles.active]}
            onPress={() => setTab(t[0])}
          >
            <Text style={styles.tabText}>{t[1]}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content}>
        {tab === 'students' && (
          <>
            <Text style={styles.heading}>
              {studentId ? 'SỬA SINH VIÊN' : 'THÊM SINH VIÊN'}
            </Text>

            {[
              ['code', 'Mã sinh viên'],
              ['fullname', 'Họ và tên'],
              ['email', 'Email'],
              ['phone', 'Số điện thoại'],
              ['score', 'Điểm (0 - 10)']
            ].map(f => (
              <TextInput
                key={f[0]}
                style={styles.input}
                placeholder={f[1]}
                value={String(student[f[0]])}
                onChangeText={v => change(f[0], v)}
              />
            ))}

            <Text style={styles.label}>Chọn lớp:</Text>
            <View style={styles.wrap}>
              {classes.map(c => (
                <TouchableOpacity
                  key={c.id}
                  style={[
                    styles.smallButton,
                    student.class_id === c.id && styles.active
                  ]}
                  onPress={() => change('class_id', c.id)}
                >
                  <Text style={styles.white}>{c.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.save} onPress={saveNewStudent}>
              <Text style={styles.white}>
                {studentId ? 'CẬP NHẬT' : 'THÊM SINH VIÊN'}
              </Text>
            </TouchableOpacity>

            {studentId && (
              <TouchableOpacity
                style={styles.cancel}
                onPress={() => {
                  setStudent(empty);
                  setStudentId(null);
                }}
              >
                <Text style={styles.white}>HỦY SỬA</Text>
              </TouchableOpacity>
            )}

            <Text style={styles.heading}>DANH SÁCH SINH VIÊN</Text>

            <TextInput
              style={styles.input}
              placeholder="Tìm mã hoặc họ tên..."
              value={search}
              onChangeText={setSearch}
            />

            <View style={styles.wrap}>
              <TouchableOpacity
                style={styles.smallButton}
                onPress={() => setFilter(0)}
              >
                <Text style={styles.white}>Tất cả</Text>
              </TouchableOpacity>

              {classes.map(c => (
                <TouchableOpacity
                  key={c.id}
                  style={[
                    styles.smallButton,
                    filter === c.id && styles.active
                  ]}
                  onPress={() => setFilter(c.id)}
                >
                  <Text style={styles.white}>{c.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.wrap}>
              <TouchableOpacity
                style={styles.sort}
                onPress={() => setSort('fullname')}
              >
                <Text style={styles.white}>Sắp xếp tên</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.sort}
                onPress={() => setSort('score')}
              >
                <Text style={styles.white}>Sắp xếp điểm</Text>
              </TouchableOpacity>
            </View>

            {students.map(s => (
              <View style={styles.card} key={s.id}>
                <Text style={styles.name}>{s.fullname}</Text>
                <Text>Mã: {s.code}</Text>
                <Text>Lớp: {s.class_name}</Text>
                <Text>Email: {s.email}</Text>
                <Text>Điện thoại: {s.phone}</Text>
                <Text>Điểm: {s.score}</Text>

                <View style={styles.wrap}>
                  <TouchableOpacity
                    style={styles.edit}
                    onPress={() => editStudent(s)}
                  >
                    <Text style={styles.white}>Sửa</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.delete}
                    onPress={() => deleteStudent(s.id)}
                  >
                    <Text style={styles.white}>Xóa</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {tab === 'classes' && (
          <>
            <Text style={styles.heading}>QUẢN LÝ LỚP HỌC</Text>

            <TextInput
              style={styles.input}
              placeholder="Tên lớp học"
              value={className}
              onChangeText={setClassName}
            />

            <TouchableOpacity style={styles.save} onPress={saveNewClass}>
              <Text style={styles.white}>
                {classId ? 'CẬP NHẬT LỚP' : 'THÊM LỚP'}
              </Text>
            </TouchableOpacity>

            {classes.map(c => (
              <View style={styles.card} key={c.id}>
                <Text style={styles.name}>{c.name}</Text>

                <View style={styles.wrap}>
                  <TouchableOpacity
                    style={styles.edit}
                    onPress={() => {
                      setClassName(c.name);
                      setClassId(c.id);
                    }}
                  >
                    <Text style={styles.white}>Sửa</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.delete}
                    onPress={() => deleteClass(c.id)}
                  >
                    <Text style={styles.white}>Xóa</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {tab === 'stats' && (
          <>
            <Text style={styles.heading}>THỐNG KÊ LỚP HỌC</Text>

            {stats.map(s => (
              <View style={styles.card} key={s.id}>
                <Text style={styles.name}>{s.name}</Text>
                <Text>Số sinh viên: {s.total}</Text>
                <Text>
                  Điểm trung bình: {
                    s.average == null ? 'Chưa có dữ liệu' : s.average
                  }
                </Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F5F5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    backgroundColor: '#087F8C',
    padding: 25,
    paddingTop: 45
  },
  title: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    color: '#D8FFFF',
    textAlign: 'center',
    marginTop: 5
  },
  tabs: { flexDirection: 'row', backgroundColor: 'white' },
  tab: { flex: 1, padding: 15, alignItems: 'center' },
  active: { backgroundColor: '#087F8C' },
  tabText: { color: '#087F8C', fontWeight: 'bold' },
  content: { padding: 15 },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#087F8C',
    marginVertical: 15
  },
  input: {
    backgroundColor: 'white',
    padding: 13,
    borderRadius: 9,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#D5E2E2'
  },
  label: { fontWeight: 'bold', marginBottom: 10 },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12
  },
  smallButton: {
    backgroundColor: '#6B9EA2',
    padding: 10,
    borderRadius: 7
  },
  white: { color: 'white', fontWeight: 'bold' },
  save: {
    backgroundColor: '#087F8C',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginVertical: 10
  },
  cancel: {
    backgroundColor: '#777',
    padding: 12,
    borderRadius: 9,
    alignItems: 'center'
  },
  sort: { backgroundColor: '#506C85', padding: 10, borderRadius: 7 },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#087F8C'
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#087F8C',
    marginBottom: 7
  },
  edit: { backgroundColor: '#E69B35', padding: 10, borderRadius: 7 },
  delete: { backgroundColor: '#D9534F', padding: 10, borderRadius: 7 }
});
