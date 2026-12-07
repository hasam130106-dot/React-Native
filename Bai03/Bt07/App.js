
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert
} from 'react-native';
import * as Location from 'expo-location';

export default function App() {
  const [location, setLocation] = useState(null);
  const [accuracy, setAccuracy] = useState(0);
  const [time, setTime] = useState('');
  const [distance, setDistance] = useState(0);
  const [tracking, setTracking] = useState(false);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState('Chưa bắt đầu');

  const watch = useRef(null);
  const last = useRef(null);

  const updateLocation = data => {
    setLocation(data.coords);
    setAccuracy(data.coords.accuracy || 0);
    setTime(new Date(data.timestamp).toLocaleString('vi-VN'));
  };

  const formatDistance = m => m >= 1000
    ? (m / 1000).toFixed(2) + ' km'
    : Math.round(m) + ' m';

  const getDistance = (a, b) => {
    const rad = n => n * Math.PI / 180;
    const dLat = rad(b.latitude - a.latitude);
    const dLon = rad(b.longitude - a.longitude);

    const x = Math.sin(dLat / 2) ** 2 +
      Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) *
      Math.sin(dLon / 2) ** 2;

    return 6371000 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  };

  const startJourney = async () => {
    try {
      const permission = await Location.requestForegroundPermissionsAsync();

      if (permission.status !== 'granted') {
        Alert.alert('Thông báo', 'Vui lòng cấp quyền GPS.');
        return;
      }

      const first = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      updateLocation(first);
      last.current = first.coords;

      setDistance(0);
      setHistory([]);
      setTracking(true);
      setStatus('Đang di chuyển');

     
      watch.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 2000,
          distanceInterval: 0,
        },
        (data) => {
          const current = data.coords;

          updateLocation(data);

          // Tính số mét từ vị trí trước đó
          let meters = 0;

          if (last.current) {
            meters = getDistance(last.current, current);
          }

       
          if (current.accuracy <= 50 && meters >= 1) {
            setDistance(old => old + meters);
          }

          
          last.current = current;

         
          setHistory(old => [
            {
              id: Date.now().toString(),
              latitude: current.latitude,
              longitude: current.longitude,
              meters: meters.toFixed(1),
              time: new Date(data.timestamp).toLocaleTimeString('vi-VN'),
            },
            ...old,
          ].slice(0, 5));
        }
      );

    } catch (error) {
      setTracking(false);
      setStatus('Có lỗi xảy ra');
      Alert.alert('Lỗi', 'Không thể bắt đầu hành trình.');
    }
  };

  const stopJourney = () => {
    watch.current?.remove();
    watch.current = null;

    setTracking(false);
    setStatus('Đã kết thúc');

    Alert.alert(
      'Hoàn thành',
      'Quãng đường: ' + formatDistance(distance)
    );
  };

  useEffect(() => {
    const loadLocation = async () => {
      try {
        const permission = await Location.requestForegroundPermissionsAsync();

        if (permission.status !== 'granted') return;

        const result = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High
        });

        updateLocation(result);
      } catch (error) {
        Alert.alert('Lỗi', 'Không thể lấy vị trí hiện tại.');
      }
    };

    loadLocation();

    return () => watch.current?.remove();
  }, []);

  return (
    <ScrollView style={s.container}>
      <View style={s.header}>
        <Text style={s.logo}>✦ JOURNEY</Text>
        <Text style={s.title}>Nhật ký hành trình</Text>
        <Text style={s.sub}>Mỗi bước chân là một câu chuyện</Text>
      </View>

      <View style={s.box}>
        <Text style={s.label}>TRẠNG THÁI</Text>
        <Text style={s.status}>
          {tracking ? '🟢 ' : '⚪ '}
          {status}
        </Text>
      </View>

      <View style={s.distanceBox}>
        <Text style={s.label}>QUÃNG ĐƯỜNG ĐÃ ĐI</Text>
        <Text style={s.distance}>{formatDistance(distance)}</Text>
        <Text style={s.sub}>Tổng khoảng cách di chuyển</Text>
      </View>

      <View style={s.box}>
        <Text style={s.heading}>📍 Vị trí hiện tại</Text>

        <Info
          label="Vĩ độ"
          value={location ? location.latitude.toFixed(6) : 'Đang tải...'}
        />

        <Info
          label="Kinh độ"
          value={location ? location.longitude.toFixed(6) : 'Đang tải...'}
        />

        <Info
          label="Độ chính xác"
          value={accuracy ? accuracy.toFixed(1) + ' m' : '--'}
        />

        <Info label="Thời gian" value={time || '--'} />
      </View>

      <TouchableOpacity
        style={[
          s.button,
          { backgroundColor: tracking ? '#C45B4B' : '#176B62' }
        ]}
        onPress={tracking ? stopJourney : startJourney}
      >
        <Text style={s.buttonText}>
          {tracking
            ? '■ KẾT THÚC HÀNH TRÌNH'
            : '▶ BẮT ĐẦU HÀNH TRÌNH'}
        </Text>
      </TouchableOpacity>

      <View style={s.box}>
        <Text style={s.heading}>🧭 Lịch sử vị trí gần nhất</Text>

        {history.length === 0 ? (
          <Text style={s.empty}>Chưa có dữ liệu di chuyển</Text>
        ) : (
          history.map((item, i) => (
            <View style={s.history} key={item.id}>
              <Text style={s.number}>{i + 1}</Text>

              <View style={{ flex: 1 }}>
                <Text style={s.historyText}>
                  {item.latitude.toFixed(5)}, {item.longitude.toFixed(5)}
                </Text>

                <Text style={s.sub}>{item.time}</Text>

                <Text style={s.meters}>
                  📏 Di chuyển: {item.meters} mét
                </Text>
              </View>
            </View>
          ))
        )}
      </View>

      <Text style={s.footer}>
        JOURNEY APP • EXPLORE YOUR WORLD
      </Text>
    </ScrollView>
  );
}

function Info({ label, value }) {
  return (
    <View style={s.info}>
      <Text style={s.sub}>{label}</Text>
      <Text style={s.value}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5EF'
  },

  header: {
    backgroundColor: '#176B62',
    padding: 30,
    paddingTop: 55,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30
  },

  logo: {
    color: '#BDE3C9',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 3
  },

  title: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 18
  },

  sub: {
    color: '#82918B',
    fontSize: 12,
    marginTop: 5
  },

  box: {
    backgroundColor: '#FFF',
    margin: 18,
    marginBottom: 0,
    padding: 18,
    borderRadius: 16
  },

  label: {
    color: '#82918B',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1
  },

  status: {
    color: '#176B62',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 8
  },

  distanceBox: {
    margin: 18,
    padding: 25,
    backgroundColor: '#DCEEE4',
    borderRadius: 18,
    alignItems: 'center'
  },

  distance: {
    color: '#176B62',
    fontSize: 38,
    fontWeight: 'bold',
    marginVertical: 8
  },

  heading: {
    color: '#24574D',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12
  },

  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1ED'
  },

  value: {
    color: '#263F38',
    fontSize: 12,
    fontWeight: '600',
    maxWidth: '60%',
    textAlign: 'right'
  },

  button: {
    margin: 18,
    padding: 17,
    borderRadius: 13,
    alignItems: 'center'
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14
  },

  empty: {
    color: '#9AA59F',
    textAlign: 'center',
    padding: 15
  },

  history: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1ED'
  },

  number: {
    color: '#176B62',
    backgroundColor: '#DCEEE4',
    padding: 9,
    borderRadius: 20,
    marginRight: 12,
    fontWeight: 'bold'
  },

  historyText: {
    color: '#354D43',
    fontSize: 12,
    fontWeight: '600'
  },

  meters: {
    color: '#176B62',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 5
  },

  footer: {
    textAlign: 'center',
    color: '#A2ACA5',
    fontSize: 10,
    letterSpacing: 2,
    margin: 25
  }
});
