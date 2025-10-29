import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

const SimpleApp: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>⛵ Kocham Żagle</Text>
        <Text style={styles.subtitle}>Aplikacja do nauki żeglarstwa</Text>
        <Text style={styles.message}>
          Aplikacja działa na iOS! 🎉
        </Text>
        <Text style={styles.note}>
          Firebase zostanie skonfigurowany w następnym kroku.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#374151',
    marginBottom: 30,
    textAlign: 'center',
  },
  message: {
    fontSize: 20,
    color: '#059669',
    marginBottom: 20,
    textAlign: 'center',
  },
  note: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default SimpleApp;