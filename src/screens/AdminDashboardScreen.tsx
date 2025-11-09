import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import firebaseService from '../services/firebase';

interface AdminDashboardScreenProps {}

interface Statistics {
  usersCount: number;
  coursesCount: number;
  reservationsCount: number;
  completedTests: number;
}

const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = () => {
  const { user, isAdmin } = useAuth();
  const [statistics, setStatistics] = useState<Statistics>({
    usersCount: 0,
    coursesCount: 0,
    reservationsCount: 0,
    completedTests: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStatistics = async () => {
    try {
      console.log('📊 Fetching admin statistics...');
      const stats = await firebaseService.getStatistics();
      console.log('📊 Statistics received:', stats);
      setStatistics(stats);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchStatistics();
    }
  }, [isAdmin]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchStatistics();
  };

  if (!isAdmin) {
    return (
      <View style={styles.accessDeniedContainer}>
        <Text style={styles.accessDeniedText}>🔒 Brak dostępu</Text>
        <Text style={styles.accessDeniedSubtext}>
          Ten panel jest dostępny tylko dla administratorów
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text style={styles.title}>Panel Administratora</Text>
        <Text style={styles.subtitle}>Zarządzanie aplikacją Kocham Żagle</Text>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1e3a8a" />
            <Text style={styles.loadingText}>Ładowanie statystyk...</Text>
          </View>
        ) : (
          <>
            {/* Compact Stats Bar */}
            <View style={styles.compactStatsContainer}>
              <View style={styles.compactStat}>
                <Text style={styles.compactStatNumber}>{statistics.usersCount}</Text>
                <Text style={styles.compactStatLabel}>Kursanci</Text>
              </View>
              <View style={styles.compactStat}>
                <Text style={styles.compactStatNumber}>{statistics.coursesCount}</Text>
                <Text style={styles.compactStatLabel}>Kursy</Text>
              </View>
              <View style={styles.compactStat}>
                <Text style={styles.compactStatNumber}>{statistics.reservationsCount}</Text>
                <Text style={styles.compactStatLabel}>Rezerwacje</Text>
              </View>
            </View>

            {/* Main Actions */}
            <View style={styles.mainActionsContainer}>
              <TouchableOpacity style={[styles.mainActionCard, styles.primaryAction]}>
                <Text style={styles.mainActionIcon}>👥</Text>
                <Text style={styles.mainActionTitle}>Zarządzaj Kursantami</Text>
                <Text style={styles.mainActionDescription}>Lista uczestników, uprawnienia, postępy</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.mainActionCard, styles.secondaryAction]}>
                <Text style={styles.mainActionIcon}>📚</Text>
                <Text style={styles.mainActionTitle}>Kursy i Materiały</Text>
                <Text style={styles.mainActionDescription}>Programy szkoleń, testy, certyfikaty</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.mainActionCard, styles.secondaryAction]}>
                <Text style={styles.mainActionIcon}>📊</Text>
                <Text style={styles.mainActionTitle}>Raporty</Text>
                <Text style={styles.mainActionDescription}>Statystyki, eksport danych, analizy</Text>
              </TouchableOpacity>
            </View>

            {/* Quick Info */}
            <View style={styles.quickInfoCard}>
              <Text style={styles.quickInfoTitle}>🚤 System zarządzania szkołą żeglarską</Text>
              <Text style={styles.quickInfoText}>
                Kompleksowe narzędzie do zarządzania kursantami, kursami i certyfikatami żeglarskimi.
              </Text>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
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
  accessDeniedContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  accessDeniedText: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: '#ef4444',
    marginBottom: 12,
  },
  accessDeniedSubtext: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center' as const,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
  },
  // New Compact Stats
  compactStatsContainer: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  compactStat: {
    alignItems: 'center' as const,
    flex: 1,
  },
  compactStatNumber: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 4,
  },
  compactStatLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center' as const,
    fontWeight: '500' as const,
  },
  // Main Actions
  mainActionsContainer: {
    marginBottom: 24,
    gap: 16,
  },
  mainActionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  primaryAction: {
    borderLeftWidth: 4,
    borderLeftColor: '#1e3a8a',
    backgroundColor: '#fafbff',
  },
  secondaryAction: {
    borderLeftWidth: 4,
    borderLeftColor: '#06b6d4',
  },
  mainActionIcon: {
    fontSize: 36,
    marginBottom: 12,
    textAlign: 'left' as const,
  },
  mainActionTitle: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 8,
  },
  mainActionDescription: {
    fontSize: 15,
    color: '#6b7280',
    lineHeight: 22,
  },
  // Quick Info Card
  quickInfoCard: {
    backgroundColor: '#e0f2fe',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#b3e5fc',
  },
  quickInfoTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: '#0277bd',
    marginBottom: 12,
    textAlign: 'center' as const,
  },
  quickInfoText: {
    fontSize: 14,
    color: '#01579b',
    textAlign: 'center' as const,
    lineHeight: 20,
  },
  // Loading
  loadingContainer: {
    padding: 40,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center' as const,
  },
  // Legacy styles (kept for compatibility)
  statsContainer: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    width: '48%',
    alignItems: 'center' as const,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center' as const,
  },
  actionsContainer: {
    marginBottom: 24,
  },
  actionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 8,
  },
  actionDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  comingSoonCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center' as const,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  comingSoonText: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: '#f59e0b',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#92400e',
    textAlign: 'center' as const,
    lineHeight: 20,
  },
});

export default AdminDashboardScreen;