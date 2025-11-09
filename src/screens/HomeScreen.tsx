import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../models';

interface HomeScreenProps {
  navigation?: any;
}

const { width } = Dimensions.get('window');
const tileWidth = (width - 60) / 2; // 2 tiles per row with margins

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { user, isAdmin, isInstructor, isClient } = useAuth();

  const renderWelcomeHeader = () => (
    <View style={styles.welcomeHeader}>
      <Text style={styles.welcomeTitle}>Witaj, {user?.name || 'Marynarz'}! ⛵</Text>
      <Text style={styles.welcomeSubtitle}>
        {getRoleDisplayName(user?.role)}
      </Text>
      {isClient && !user?.hasPracticalAccess && (
        <Text style={styles.accessInfo}>
          💡 Aby zapisywać się na szkolenia praktyczne, wykup dostęp praktyczny
        </Text>
      )}
      {isClient && user?.hasPracticalAccess && (
        <Text style={styles.accessInfoPositive}>
          ✅ Masz dostęp do szkoleń praktycznych
        </Text>
      )}
    </View>
  );

  const renderTile = (title: string, icon: string, onPress: () => void, color: string = '#3b82f6') => (
    <TouchableOpacity 
      style={[styles.tile, { backgroundColor: color }]} 
      onPress={onPress}
    >
      <Text style={styles.tileIcon}>{icon}</Text>
      <Text style={styles.tileTitle}>{title}</Text>
    </TouchableOpacity>
  );

  const renderClientTiles = () => (
    <View style={styles.tilesContainer}>
      {renderTile('Zapisy na Szkolenia', '�', () => navigation?.navigate('BookingCalendar'), '#1e40af')}
      {renderTile('Testy Teoretyczne', '🧠', () => navigation?.navigate('TheoryTests'), '#059669')}
      {renderTile('Mój Terminarz', '�', () => navigation?.navigate('MySchedule'), '#dc2626')}
      {renderTile('Mój Profil', '👤', () => {/* TODO: Navigate to profile */}, '#7c3aed')}
    </View>
  );

  const renderInstructorTiles = () => (
    <View style={styles.tilesContainer}>
      {renderTile('Kursy', '📚', () => navigation?.navigate('Courses'), '#1e40af')}
      {renderTile('Testy Teoretyczne', '🧠', () => navigation?.navigate('TheoryTests'), '#059669')}
      {renderTile('Plan Zajęć', '📅', () => {/* TODO: Navigate to schedule */}, '#dc2626')}
      {renderTile('Raporty', '📊', () => navigation?.navigate('Reports'), '#ea580c')}
    </View>
  );

  const renderAdminTiles = () => (
    <View style={styles.tilesContainer}>
      {renderTile('Panel Administracyjny', '⚙️', () => navigation?.navigate('AdminDashboard'), '#1e40af')}
      {renderTile('Terminarz Szkoleń', '📅', () => navigation?.navigate('TrainingCalendar'), '#059669')}
    </View>
  );

  const renderRoleBasedTiles = () => {
    if (isAdmin) return renderAdminTiles();
    if (isInstructor) return renderInstructorTiles();
    if (isClient) return renderClientTiles();
    return null;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {renderWelcomeHeader()}
      {renderRoleBasedTiles()}
    </ScrollView>
  );
};

// Helper functions
const getRoleDisplayName = (role?: UserRole): string => {
  switch (role) {
    case 'admin': return 'Administrator';
    case 'instructor': return 'Instruktor';
    case 'client': return 'Klient';
    default: return 'Nieznana';
  }
};

const getExperienceDisplayName = (experience: string): string => {
  switch (experience) {
    case 'beginner': return 'Początkujący';
    case 'intermediate': return 'Średniozaawansowany';
    case 'advanced': return 'Zaawansowany';
    case 'expert': return 'Ekspert';
    default: return experience;
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  welcomeHeader: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
    borderTopWidth: 4,
    borderTopColor: '#1e40af',
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 8,
    textAlign: 'center' as const,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center' as const,
    fontWeight: '600' as const,
  },
  tilesContainer: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    justifyContent: 'space-between' as const,
  },
  tile: {
    width: tileWidth,
    height: 120,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tileIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  tileTitle: {
    fontSize: 14,
    fontWeight: 'bold' as const,
    color: '#ffffff',
    textAlign: 'center' as const,
  },
  accessInfo: {
    fontSize: 14,
    color: '#f59e0b',
    marginTop: 8,
    textAlign: 'center' as const,
  },
  accessInfoPositive: {
    fontSize: 14,
    color: '#059669',
    marginTop: 8,
    textAlign: 'center' as const,
  },
});

export default HomeScreen;