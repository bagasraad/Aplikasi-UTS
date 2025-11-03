import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function PencariScreen() {
  const router = useRouter();
  const [nilai1, setNilai1] = useState('');
  const [nilai2, setNilai2] = useState('');
  const [nilai3, setNilai3] = useState('');
  const [nilai4, setNilai4] = useState('');

  const handleCari = () => {
    if (!nilai1 || !nilai2 || !nilai3 || !nilai4) {
      Alert.alert('Kesalahan', 'Semua nilai harus diisi!');
      return;
    }

    // Konversi ke number dan cari nilai terkecil
    const n1 = parseFloat(nilai1);
    const n2 = parseFloat(nilai2);
    const n3 = parseFloat(nilai3);
    const n4 = parseFloat(nilai4);

    // Validasi apakah input adalah angka valid
    const terkecil = Math.min(n1, n2, n3, n4);

    // Navigate ke confirmation screen dengan parameter
    router.push({
      pathname: '/confirmation',
      params: { hasil: terkecil.toString() }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aplikasi Pencari Nilai Terkecil</Text>

      <Text>Nilai 1:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={nilai1} onChangeText={setNilai1} />

      <Text>Nilai 2:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={nilai2} onChangeText={setNilai2} />

      <Text>Nilai 3:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={nilai3} onChangeText={setNilai3} />

      <Text>Nilai 4:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={nilai4} onChangeText={setNilai4} />

      <View style={{ marginTop: 10 }}>
        <Button title="Cari" onPress={handleCari} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 5,
    marginBottom: 10,
    padding: 8,
  },
});
