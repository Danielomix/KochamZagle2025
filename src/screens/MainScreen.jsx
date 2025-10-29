import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, GlobalStyles } from '../styles';
import { useAuth } from '../contexts/AuthContext';

const MainScreen = () => {
  const { user, signOut } = useAuth();
  const handleLogout = async () => {
    Alert.alert(
      'Wylogowanie',
      'Czy na pewno chcesz się wylogować?',
      [
        {
          text: 'Anuluj',
          style: 'cancel',
        },
        {
          text: 'Wyloguj',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
              console.log('Użytkownik wylogowany');
            } catch (error) {
              console.error('Błąd wylogowania:', error);
              Alert.alert('Błąd', 'Nie udało się wylogować');
            }
          },
        },
      ]
    );
  };

  const getUserProfile = async () => {
    if (user) {
      Alert.alert(
        'Profil użytkownika',
        JSON.stringify(user, null, 2)
      );
    } else {
      Alert.alert('Błąd', 'Brak danych użytkownika');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>⛵</Text>
          <Text style={styles.title}>Witaj w Kocham Żagle!</Text>
          <Text style={styles.subtitle}>
            {user?.displayName || user?.email || 'Żeglarzu'}
          </Text>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.sectionTitle}>Informacje o koncie</Text>
          <Text style={styles.userText}>Email: {user?.email}</Text>
          <Text style={styles.userText}>
            Status: {user?.emailVerified ? 'Zweryfikowany' : 'Niezweryfikowany'}
          </Text>
          <Text style={styles.userText}>
            Utworzono: {user?.metadata?.creationTime}
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={getUserProfile}
          >
            <Text style={styles.buttonText}>📋 Zobacz profil</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]}
            onPress={() => Alert.alert('Funkcja w budowie', 'Ta funkcja będzie dostępna wkrótce!')}
          >
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>
              🌊 Historia żeglowania
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]}
            onPress={() => Alert.alert('Funkcja w budowie', 'Ta funkcja będzie dostępna wkrótce!')}
          >
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>
              ⭐ Ulubione miejsca
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]}
            onPress={() => Alert.alert('Funkcja w budowie', 'Ta funkcja będzie dostępna wkrótce!')}
          >
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>
              🌤️ Pogoda żeglarska
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.button, styles.logoutButton]}
          onPress={handleLogout}
        >
          <Text style={[styles.buttonText, styles.logoutButtonText]}>
            Wyloguj się
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray100,
  },
  content: {
    flexGrow: 1,
    padding: Spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  welcomeText: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.lg,
    color: Colors.gray600,
    textAlign: 'center',
  },
  userInfo: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: 12,
    marginBottom: Spacing.xl,
    ...GlobalStyles.shadow,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.gray800,
    marginBottom: Spacing.md,
  },
  userText: {
    fontSize: Typography.fontSize.md,
    color: Colors.gray600,
    marginBottom: Spacing.xs,
  },
  buttonsContainer: {
    marginBottom: Spacing.xl,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 12,
    marginBottom: Spacing.md,
    alignItems: 'center',
    ...GlobalStyles.shadow,
  },
  buttonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  secondaryButton: {
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    color: Colors.primary,
  },
  logoutButton: {
    backgroundColor: Colors.error,
  },
  logoutButtonText: {
    color: Colors.white,
  },
});

export default MainScreen;