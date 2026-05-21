import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

import Card from './src/components/Card';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!nama || !password) {
      Alert.alert('🌸 Oops!', 'Yuk isi dulu nama dan password-nya ya 💕');
      return;
    }
    Alert.alert(
      '🎉 Selamat Datang! 🎉',
      `Halo ${nama}! Senang banget kamu kembali ✨\n\nSelamat menikmati hari-hari indahmu 🌈`
    );
  };

  const handleRegister = () => {
    Alert.alert(
      '📝 Daftar Yuk!', 
      'Fitur registrasi akan segera hadir ✨\n\nSiap-siap ya! 🚀'
    );
  };

  const handleDelete = () => {
    Alert.alert(
      '⚠️ Perhatian!', 
      'Yakin mau hapus data ini? 😢\n\nKeputusanmu sangat berarti 💕',
      [
        { text: 'Batal 🥺', style: 'cancel' },
        { text: 'Hapus 💔', onPress: () => Alert.alert('Terhapus', 'Data sudah dihapus ✨') }
      ]
    );
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {/* Header dengan emoji lucu */}
            <View style={styles.headerContainer}>
              <Text style={styles.headerEmoji}>🐱‍👤✨</Text>
              <Text style={styles.title}>
                Login Yuk! 🌟
              </Text>
              <Text style={styles.subtitle}>
                Senang bertemu denganmu lagi! 💕
              </Text>
            </View>

            {/* Decorative line */}
            <View style={styles.decorativeLine}>
              <Text style={styles.decorationText}>🌸 • ✨ • 🦄 • ✨ • 🌸</Text>
            </View>

            <Card>
              <View style={styles.formContainer}>
                <CustomInput
                  label="Nama Lengkap"
                  placeholder="Contoh: Bunga Melati"
                  value={nama}
                  onChangeText={setNama}
                  icon="👤"
                />

                <CustomInput
                  label="Kata Sandi"
                  placeholder="Masukkan password rahasiamu"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  icon="🔒"
                />

                <View style={styles.buttonGroup}>
                  <CustomButton
                    title="Masuk ✈️"
                    variant="primary"
                    onPress={handleLogin}
                    size="medium"
                    fullWidth
                  />

                  <CustomButton
                    title="Daftar Baru 🏠"
                    variant="success"
                    onPress={handleRegister}
                    size="medium"
                    fullWidth
                  />

                  <CustomButton
                    title="Hapus Akun 🔒"
                    variant="danger"
                    onPress={handleDelete}
                    size="small"
                    fullWidth
                  />
                </View>

                {/* Footer lucu */}
                <View style={styles.footerNote}>
                  <Text style={styles.footerText}>
                    Belum punya akun? Yuk daftar! 🎈
                  </Text>
                  <Text style={styles.footerEmoji}>
                    👉🏼👈🏼👈🏼
                  </Text>
                </View>
              </View>
            </Card>

            {/* Footer dengan quotes lucu */}
            <View style={styles.quoteContainer}>
              <Text style={styles.quoteText}>
                "Hari ini adalah petualangan barumu ✨"
              </Text>
              <Text style={styles.quoteEmoji}>
                🌻🐝🦋
              </Text>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#e8d1e2', // Soft warm peach background (lebih hangat)
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#E8A87C', // Soft coral/peach
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 1,
    // fontFamily: 'Poppins-Bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#ae7f6c', // Soft warm taupe
    textAlign: 'center',
    fontWeight: '500',
    // fontFamily: 'Nunito-Regular',
  },
  decorativeLine: {
    alignItems: 'center',
    marginBottom: 10,
  },
  decorationText: {
    fontSize: 14,
    color: '#ae7f6c',
    letterSpacing: 2,
  },
  formContainer: {
    width: '100%',
  },
  buttonGroup: {
    marginTop: 16,
    gap: 10,
  },
  footerNote: {
    marginTop: 24,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#997f6e',
    paddingTop: 16,
  },
  footerText: {
    fontSize: 13,
    color: '#85644d',
    marginBottom: 6,
    fontWeight: '500',
  },
  footerEmoji: {
    fontSize: 14,
    color: '#ae7f6c',
  },
  quoteContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  quoteText: {
    fontSize: 12,
    color: '#d19178',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  quoteEmoji: {
    fontSize: 16,
    marginTop: 6,
    opacity: 0.7,
  },
});