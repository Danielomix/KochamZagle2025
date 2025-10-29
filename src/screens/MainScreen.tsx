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

interface MainScreenProps {}

const MainScreen: React.FC<MainScreenProps> = () => {
  const { 
    user, 
    firebaseUser, 
    signOut, 
    isAdmin, 
    isInstructor, 
    isClient 
  } = useAuth();

  const handleLogout = async (): Promise<void> => {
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
              console.error('Logout error:', error);
              Alert.alert('Błąd', 'Nie udało się wylogować');
            }
          },
        },
      ]
    );
  };

  const getUserProfile = async (): Promise<void> => {
    const profile = {
      email: firebaseUser?.email,
      displayName: firebaseUser?.displayName,
      emailVerified: firebaseUser?.emailVerified,
      uid: firebaseUser?.uid,
      role: user?.role || 'client',
      practicalAccess: user?.hasPracticalAccess || false,
      theoryAccess: user?.hasTheoryAccess || false,
      sailingExperience: user?.sailingExperience || 'beginner'
    };
    
    Alert.alert(
      'Profil użytkownika',
      JSON.stringify(profile, null, 2)
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>⛵</Text>
          <Text style={styles.title}>Witaj w Kocham Żagle!</Text>
          <Text style={styles.subtitle}>
            {user?.name || firebaseUser?.displayName || firebaseUser?.email || 'Żeglarzu'}
          </Text>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.sectionTitle}>Informacje o koncie</Text>
          <Text style={styles.userText}>Email: {firebaseUser?.email}</Text>
          <Text style={styles.userText}>
            Status: {firebaseUser?.emailVerified ? 'Zweryfikowany' : 'Niezweryfikowany'}
          </Text>
          <Text style={styles.userText}>
            Rola: {isAdmin ? '👑 Administrator' : isInstructor ? '🧑‍🏫 Instruktor' : '👤 Klient'}
          </Text>
          <Text style={styles.userText}>
            Praktyka: {user?.hasPracticalAccess ? '✅ Dostępna' : '❌ Niedostępna'}
          </Text>
          <Text style={styles.userText}>
            Teoria: {user?.hasTheoryAccess ? '✅ Dostępna' : '❌ Niedostępna'}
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

          {/* Admin Panel - tylko dla administratorów */}
          {isAdmin && (
            <TouchableOpacity 
              style={[styles.button, styles.adminButton]}
              onPress={() => Alert.alert('Panel Admin', 'Panel administratora zostanie wkrótce dodany!')}
            >
              <Text style={styles.buttonText}>⚙️ Panel Administratora</Text>
            </TouchableOpacity>
          )}

          {/* Instructor Panel - tylko dla instruktorów */}
          {isInstructor && (
            <TouchableOpacity 
              style={[styles.button, styles.instructorButton]}
              onPress={() => Alert.alert('Panel Instruktora', 'Panel instruktora zostanie wkrótce dodany!')}
            >
              <Text style={styles.buttonText}>🎓 Panel Instruktora</Text>
            </TouchableOpacity>
          )}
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
    fontWeight: 'bold',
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
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: 'bold',
    color: Colors.gray800,
    marginBottom: Spacing.md,
  },
  userText: {
    fontSize: Typography.fontSize.base,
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
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.base,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    color: Colors.primary,
  },
  adminButton: {
    backgroundColor: Colors.error,
  },
  instructorButton: {
    backgroundColor: '#7c2d12',
  },
  logoutButton: {
    backgroundColor: Colors.error,
  },
  logoutButtonText: {
    color: Colors.white,
  },
});

export default MainScreen;