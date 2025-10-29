import React from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import MainScreen from './src/screens/MainScreen';
import AuthScreen from './src/screens/AuthScreen';

function AppContent(): React.JSX.Element {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
        <Text style={styles.loadingText}>Ładowanie aplikacji...</Text>
      </View>
    );
  }

  // Jeśli użytkownik nie jest zalogowany, pokaż AuthScreen
  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  // Główny ekran aplikacji po zalogowaniu
  return <MainScreen />;
}

// Główny komponent App z AuthProvider
function App(): React.JSX.Element {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#1e40af',
  },
});

export default App;