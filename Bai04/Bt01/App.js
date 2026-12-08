
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Switch,
  ScrollView,
  StyleSheet,
  Modal
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_SETTINGS = {
  name: '',
  email: '',
  language: 'Tiếng Việt',
  fontSize: 16,
  darkMode: false,
  notification: true
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await AsyncStorage.getItem('settings');
        if (data) {
          setSettings({
            ...DEFAULT_SETTINGS,
            ...JSON.parse(data)
          });
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const resetSettings = () => {
    setShowModal(true);
  };

  const confirmReset = async () => {
    try {
      await AsyncStorage.setItem(
        'settings',
        JSON.stringify(DEFAULT_SETTINGS)
      );
      setSettings({ ...DEFAULT_SETTINGS });
      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const dark = settings.darkMode;
  const bg = dark ? '#252238' : '#F3F0FA';
  const card = dark ? '#39334F' : '#FFFFFF';
  const color = dark ? '#FFFFFF' : '#352B50';

  return (
    <ScrollView style={{ backgroundColor: bg }}>
      <View style={styles.container}>
        <Text style={[styles.title, { color }]}>
          MY SETTINGS
        </Text>

        <Text style={[styles.subtitle, { color }]}>
          Quản lý cài đặt cá nhân của bạn
        </Text>

        <View style={[styles.card, { backgroundColor: card }]}>
          <Text style={[styles.heading, { color }]}>
            Thông tin cá nhân
          </Text>

          <Text style={[styles.label, { color }]}>Họ và tên</Text>
          <TextInput
            style={[styles.input, { backgroundColor: bg, color }]}
            placeholder="Nhập họ và tên"
            placeholderTextColor="#999"
            value={settings.name}
            onChangeText={v => updateSetting('name', v)}
          />

          <Text style={[styles.label, { color }]}>Email</Text>
          <TextInput
            style={[styles.input, { backgroundColor: bg, color }]}
            placeholder="Nhập email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            value={settings.email}
            onChangeText={v => updateSetting('email', v)}
          />
        </View>

        <View style={[styles.card, { backgroundColor: card }]}>
          <Text style={[styles.heading, { color }]}>
            Ngôn ngữ
          </Text>

          <View style={styles.row}>
            {['Tiếng Việt', 'English'].map(item => (
              <Pressable
                key={item}
                style={[
                  styles.option,
                  settings.language === item && styles.selected
                ]}
                onPress={() => updateSetting('language', item)}
              >
                <Text style={{
                  color: settings.language === item ? '#FFFFFF' : color
                }}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={[styles.heading, { color, marginTop: 22 }]}>
            Cỡ chữ
          </Text>

          <View style={styles.row}>
            {[14, 16, 20, 24].map(size => (
              <Pressable
                key={size}
                style={[
                  styles.option,
                  settings.fontSize === size && styles.selected
                ]}
                onPress={() => updateSetting('fontSize', size)}
              >
                <Text style={{
                  color: settings.fontSize === size ? '#FFFFFF' : color
                }}>
                  {size}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: card }]}>
          <Text style={[styles.heading, { color }]}>
            Giao diện và thông báo
          </Text>

          <View style={styles.switchRow}>
            <Text style={[styles.label, { color }]}>Giao diện tối</Text>
            <Switch
              value={settings.darkMode}
              onValueChange={v => updateSetting('darkMode', v)}
              trackColor={{ false: '#D6CDE8', true: '#9675D5' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={[styles.label, { color }]}>Nhận thông báo</Text>
            <Switch
              value={settings.notification}
              onValueChange={v => updateSetting('notification', v)}
              trackColor={{ false: '#D6CDE8', true: '#9675D5' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: card }]}>
          <Text style={[styles.heading, { color }]}>
            Xem trước cài đặt
          </Text>

          <Text style={{ color, fontSize: settings.fontSize }}>
            Họ tên: {settings.name || 'Chưa nhập'}
          </Text>

          <Text style={{ color, fontSize: settings.fontSize, marginTop: 8 }}>
            Email: {settings.email || 'Chưa nhập'}
          </Text>

          <Text style={{ color, fontSize: settings.fontSize, marginTop: 8 }}>
            Ngôn ngữ: {settings.language}
          </Text>

          <Text style={{ color, fontSize: settings.fontSize, marginTop: 8 }}>
            Cỡ chữ: {settings.fontSize}
          </Text>
        </View>

        <Pressable
          style={styles.resetButton}
          onPress={resetSettings}
        >
          <Text style={styles.buttonText}>
            KHÔI PHỤC MẶC ĐỊNH
          </Text>
        </Pressable>

        <Modal
          visible={showModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={styles.overlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>
                Xác nhận khôi phục
              </Text>

              <Text style={styles.modalText}>
                Bạn có chắc chắn muốn đưa tất cả cài đặt về mặc định không?
              </Text>

              <View style={styles.row}>
                <Pressable
                  style={styles.cancelButton}
                  onPress={() => setShowModal(false)}
                >
                  <Text style={styles.buttonText}>HỦY</Text>
                </Pressable>

                <Pressable
                  style={styles.confirmButton}
                  onPress={confirmReset}
                >
                  <Text style={styles.buttonText}>ĐỒNG Ý</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 40
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
    fontSize: 14
  },
  card: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 17,
    elevation: 3
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    marginBottom: 5
  },
  input: {
    height: 46,
    borderRadius: 10,
    paddingHorizontal: 13,
    marginBottom: 15
  },
  row: {
    flexDirection: 'row',
    gap: 10
  },
  option: {
    backgroundColor: '#EAE4F5',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center'
  },
  selected: {
    backgroundColor: '#8965C5'
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 9
  },
  resetButton: {
    backgroundColor: '#8965C5',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 3
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  modalBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center'
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#65449B',
    marginBottom: 15
  },
  modalText: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 25
  },
  cancelButton: {
    backgroundColor: '#999999',
    padding: 13,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center'
  },
  confirmButton: {
    backgroundColor: '#8965C5',
    padding: 13,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center'
  }
});
