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
import { User } from '../models';

const MainScreen: React.FC = () => {
  const { user, signOut } = useAuth();
  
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
          onPress: async (): Promise<void> => {
            try {
              await signOut();
              console.log('Użytkownik wylogowany');
            } catch (error: any) {
              console.error('Błąd wylogowania:', error);
              Alert.alert('Błąd', 'Nie udało się wylogować');
            }
          },
        },
      ]
    );
  };

  const getUserProfile = async (): Promise<void> => {
    if (user) {
      Alert.alert(
        'Profil użytkownika',
        JSON.stringify(user, null, 2)
      );
    } else {
      Alert.alert('Błąd', 'Brak danych użytkownika');
    }
  };

  const handleSailingTrip = (): void => {
    Alert.alert(
      '⛵ Planowanie wyprawy',
      'Funkcja planowania wypraw żeglarskich będzie wkrótce dostępna!',
      [
        {
          text: 'Świetnie!',
          style: 'default',
        },
      ]
    );
  };

  const handleWeatherCheck = (): void => {
    Alert.alert(
      '🌊 Sprawdzanie pogody',
      'Funkcja sprawdzania warunków pogodowych będzie wkrótce dostępna!',
      [
        {
          text: 'Rozumiem',
          style: 'default',
        },
      ]
    );
  };

  const handleCommunity = (): void => {
    Alert.alert(
      '👥 Społeczność żeglarzy',
      'Funkcja społeczności żeglarzy będzie wkrótce dostępna!',
      [
        {
          text: 'Super!',
          style: 'default',
        },
      ]
    );
  };

  const handleLearning = (): void => {
    Alert.alert(
      '📚 Nauka żeglarstwa',
      'Moduły edukacyjne będą wkrótce dostępne!',
      [
        {
          text: 'Nie mogę się doczekać!',
          style: 'default',
        },
      ]
    );
  };

  const getRoleDisplayName = (role: string): string => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'instructor':
        return 'Instruktor';
      case 'client':
        return 'Żeglarz';
      default:
        return 'Użytkownik';
    }
  };

  const getRoleEmoji = (role: string): string => {
    switch (role) {
      case 'admin':
        return '👑';
      case 'instructor':
        return '🧑‍🏫';
      case 'client':
        return '⛵';
      default:
        return '👤';
    }
  };

  return (
    <SafeAreaView style={[GlobalStyles.container, styles.container]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>
              Witaj, {user?.name || 'Żeglarzu'}! 🌊
            </Text>
            <View style={styles.roleContainer}>
              <Text style={styles.roleEmoji}>
                {getRoleEmoji(user?.role || 'client')}
              </Text>
              <Text style={styles.roleText}>
                {getRoleDisplayName(user?.role || 'client')}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>🚤 Szybkie akcje</Text>
          
          <View style={styles.actionsGrid}>
            <TouchableOpacity 
              style={[styles.actionCard, styles.primaryAction]}
              onPress={handleSailingTrip}
            >
              <Text style={styles.actionIcon}>⛵</Text>
              <Text style={styles.actionTitle}>Planuj wyprawę</Text>
              <Text style={styles.actionSubtitle}>Nowa przygoda na wodzie</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionCard, styles.secondaryAction]}
              onPress={handleWeatherCheck}
            >
              <Text style={styles.actionIcon}>🌊</Text>
              <Text style={styles.actionTitle}>Sprawdź pogodę</Text>
              <Text style={styles.actionSubtitle}>Warunki na morzu</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionCard, styles.tertiaryAction]}
              onPress={handleCommunity}
            >
              <Text style={styles.actionIcon}>👥</Text>
              <Text style={styles.actionTitle}>Społeczność</Text>
              <Text style={styles.actionSubtitle}>Połącz się z żeglarzami</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionCard, styles.quaternaryAction]}
              onPress={handleLearning}
            >
              <Text style={styles.actionIcon}>📚</Text>
              <Text style={styles.actionTitle}>Nauka</Text>
              <Text style={styles.actionSubtitle}>Kursy żeglarskie</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* User Info Section */}
        <View style={styles.userSection}>
          <Text style={styles.sectionTitle}>👤 Twój profil</Text>
          
          <View style={styles.userCard}>
            <View style={styles.userInfo}>
              <Text style={styles.userLabel}>Email:</Text>
              <Text style={styles.userValue}>{user?.email || 'Nie podano'}</Text>
            </View>
            
            <View style={styles.userInfo}>
              <Text style={styles.userLabel}>Doświadczenie:</Text>
              <Text style={styles.userValue}>
                {user?.sailingExperience === 'beginner' ? '🔰 Początkujący' :
                 user?.sailingExperience === 'intermediate' ? '⚓ Średniozaawansowany' :
                 user?.sailingExperience === 'advanced' ? '🏆 Zaawansowany' :
                 '❓ Nie określono'}
              </Text>
            </View>

            <View style={styles.userInfo}>
              <Text style={styles.userLabel}>Dostępy:</Text>
              <View style={styles.accessContainer}>
                <Text style={[styles.accessBadge, user?.hasTheoryAccess && styles.accessActive]}>
                  📖 Teoria
                </Text>
                <Text style={[styles.accessBadge, user?.hasPracticalAccess && styles.accessActive]}>
                  ⛵ Praktyka
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.profileButton}
            onPress={getUserProfile}
          >
            <Text style={styles.profileButtonText}>📋 Zobacz pełny profil</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>⚙️ Ustawienia</Text>
          
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutButtonText}>🚪 Wyloguj się</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.gray100,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  welcomeContainer: {
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '700' as const,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
  },
  roleEmoji: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  roleText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '500' as const,
    color: Colors.white,
  },
  actionsSection: {
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '700' as const,
    color: Colors.gray900,
    marginBottom: Spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    padding: Spacing.md,
    borderRadius: 16,
    marginBottom: Spacing.md,
    alignItems: 'center',
    shadowColor: Colors.gray900,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryAction: {
    backgroundColor: Colors.primary,
  },
  secondaryAction: {
    backgroundColor: '#3B82F6',
  },
  tertiaryAction: {
    backgroundColor: '#10B981',
  },
  quaternaryAction: {
    backgroundColor: '#F59E0B',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  actionTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: '700' as const,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: Typography.fontSize.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  userSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  userCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.lg,
    shadowColor: Colors.gray900,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userInfo: {
    marginBottom: Spacing.md,
  },
  userLabel: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '500' as const,
    color: Colors.gray600,
    marginBottom: 4,
  },
  userValue: {
    fontSize: Typography.fontSize.base,
    fontWeight: '500' as const,
    color: Colors.gray900,
  },
  accessContainer: {
    flexDirection: 'row',
    marginTop: 4,
  },
  accessBadge: {
    fontSize: Typography.fontSize.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    backgroundColor: Colors.gray200,
    color: Colors.gray600,
    borderRadius: 12,
    marginRight: Spacing.sm,
    overflow: 'hidden',
  },
  accessActive: {
    backgroundColor: Colors.primary,
    color: Colors.white,
  },
  profileButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  profileButtonText: {
    fontSize: Typography.fontSize.base,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  settingsSection: {
    paddingHorizontal: Spacing.lg,
  },
  logoutButton: {
    backgroundColor: Colors.error,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: Typography.fontSize.base,
    fontWeight: '700' as const,
    color: Colors.white,
  },
});

export default MainScreen;