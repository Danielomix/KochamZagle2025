import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function TestApp() {
  console.log('TestApp renderuje się!');
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🎉 APLIKACJA DZIAŁA! 🎉</Text>
      <Text style={styles.subtitle}>Kocham Żagle - Test</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e40af',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: '#e0e7ff',
    textAlign: 'center',
  },
});

export default TestApp;