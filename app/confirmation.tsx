import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function KonfirmasiScreen() {
  const router = useRouter();
  const { hasil } = useLocalSearchParams();

  const handleSimpan = () => {
    alert(`Nilai ${hasil} telah disimpan!`);
    router.back(); // kembali ke halaman pencari
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Konfirmasi</Text>
      <Text style={styles.text}>Nilai terkecil adalah: {hasil}</Text>

      <View style={{ marginTop: 10 }}>
        <Button title="Simpan" onPress={handleSimpan} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
});
