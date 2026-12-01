
import React, { useState } from 'react';
import {
  View,
  Text,
  Alert,
  StyleSheet,
} from 'react-native';

import {
  TextInput,
  Button,
  Provider,
} from 'react-native-paper';

const CountdownApp = () => {
  const [inputDate, setInputDate] = useState('');
  const [daysRemaining, setDaysRemaining] = useState(null);

  const calculateDaysRemaining = () => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(inputDate)) {
      Alert.alert('Thông báo', 'Vui lòng nhập ngày theo dạng YYYY-MM-DD!');
      return;
    }

    const [year, month, day] = inputDate.split('-').map(Number);
    const targetDate = new Date(year, month - 1, day);
    const currentDate = new Date();

    if (
      targetDate.getFullYear() !== year ||
      targetDate.getMonth() !== month - 1 ||
      targetDate.getDate() !== day
    ) {
      Alert.alert('Thông báo', 'Ngày nhập không hợp lệ!');
      return;
    }

    const currentTime =
      currentDate.getTime() -
      currentDate.getTimezoneOffset() * 60000;

    const targetTime =
      targetDate.getTime() -
      targetDate.getTimezoneOffset() * 60000;

    const timeDiff = targetTime - currentTime;

    const days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    setDaysRemaining(days);

    Alert.alert(
      'Kết quả',
      `Số ngày còn lại: ${days} ngày`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ĐẾM SỐ NGÀY</Text>

      <TextInput
        label="Nhập ngày (YYYY-MM-DD)"
        mode="outlined"
        value={inputDate}
        onChangeText={setInputDate}
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={calculateDaysRemaining}
        style={styles.button}
      >
        TÍNH SỐ NGÀY
      </Button>

      {daysRemaining !== null && (
        <Text style={styles.result}>
          Số ngày còn lại: {daysRemaining}
        </Text>
      )}
    </View>
  );
};

export default function App() {
  return (
    <Provider>
      <CountdownApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F2F6FC',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1769D2',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    marginBottom: 20,
    backgroundColor: 'white',
  },
  button: {
    padding: 5,
    borderRadius: 8,
  },
  result: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1769D2',
    textAlign: 'center',
    marginTop: 25,
  },
});
