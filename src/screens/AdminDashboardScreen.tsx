import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

interface AdminDashboardScreenProps {}

const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = () => {
  const { user, isAdmin } = useAuth();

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
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.title}>Panel Administratora</Text>
        <Text style={styles.subtitle}>Zarządzanie aplikacją Kocham Żagle</Text>
        
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Aktywnych kursów</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Zarejestrowanych użytkowników</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Rezerwacji</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Ukończonych testów</Text>
          </View>
        </View>
        
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>📚</Text>
            <Text style={styles.actionTitle}>Zarządzaj kursami</Text>
            <Text style={styles.actionDescription}>Dodaj, edytuj lub usuń kursy</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>👥</Text>
            <Text style={styles.actionTitle}>Zarządzaj użytkownikami</Text>
            <Text style={styles.actionDescription}>Przydziel role i uprawnienia</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionTitle}>Raporty i statystyki</Text>
            <Text style={styles.actionDescription}>Generuj raporty Excel</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>⚙️</Text>
            <Text style={styles.actionTitle}>Ustawienia systemu</Text>
            <Text style={styles.actionDescription}>Konfiguracja aplikacji</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.comingSoonCard}>
          <Text style={styles.comingSoonText}>🚧 Panel w budowie</Text>
          <Text style={styles.description}>
            Kompletny dashboard administratora zostanie wkrótce ukończony z wykresami, 
            szczegółowymi statystykami i narzędziami zarządzania.
          </Text>
        </View>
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