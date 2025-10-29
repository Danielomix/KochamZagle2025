import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

interface ReportsScreenProps {}

const ReportsScreen: React.FC<ReportsScreenProps> = () => {
  const { user, isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <View style={styles.accessDeniedContainer}>
        <Text style={styles.accessDeniedText}>🔒 Brak dostępu</Text>
        <Text style={styles.accessDeniedSubtext}>
          Raporty są dostępne tylko dla administratorów
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.title}>Raporty i Statystyki</Text>
        <Text style={styles.subtitle}>Eksport danych do plików Excel</Text>
        
        <View style={styles.reportsContainer}>
          <TouchableOpacity style={styles.reportCard}>
            <Text style={styles.reportIcon}>👥</Text>
            <Text style={styles.reportTitle}>Raport użytkowników</Text>
            <Text style={styles.reportDescription}>
              Lista wszystkich zarejestrowanych użytkowników z rolami i uprawnieniami
            </Text>
            <View style={styles.reportButton}>
              <Text style={styles.reportButtonText}>📊 Generuj Excel</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.reportCard}>
            <Text style={styles.reportIcon}>📚</Text>
            <Text style={styles.reportTitle}>Raport kursów</Text>
            <Text style={styles.reportDescription}>
              Szczegółowe informacje o wszystkich kursach i ich popularności
            </Text>
            <View style={styles.reportButton}>
              <Text style={styles.reportButtonText}>📊 Generuj Excel</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.reportCard}>
            <Text style={styles.reportIcon}>🚤</Text>
            <Text style={styles.reportTitle}>Raport rezerwacji</Text>
            <Text style={styles.reportDescription}>
              Historia wszystkich rezerwacji kursów praktycznych
            </Text>
            <View style={styles.reportButton}>
              <Text style={styles.reportButtonText}>📊 Generuj Excel</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.reportCard}>
            <Text style={styles.reportIcon}>🧠</Text>
            <Text style={styles.reportTitle}>Raport testów</Text>
            <Text style={styles.reportDescription}>
              Wyniki testów i postępy użytkowników w nauce
            </Text>
            <View style={styles.reportButton}>
              <Text style={styles.reportButtonText}>📊 Generuj Excel</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.reportCard}>
            <Text style={styles.reportIcon}>💰</Text>
            <Text style={styles.reportTitle}>Raport finansowy</Text>
            <Text style={styles.reportDescription}>
              Przychody z kursów i analiza sprzedaży
            </Text>
            <View style={styles.reportButton}>
              <Text style={styles.reportButtonText}>📊 Generuj Excel</Text>
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.comingSoonCard}>
          <Text style={styles.comingSoonText}>🚧 W budowie</Text>
          <Text style={styles.description}>
            Funkcjonalność eksportu raportów Excel będzie dostępna w następnej wersji. 
            Planowane są również interaktywne wykresy i dashboardy.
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
  reportsContainer: {
    marginBottom: 24,
  },
  reportCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  reportIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 8,
  },
  reportDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
    lineHeight: 20,
  },
  reportButton: {
    backgroundColor: '#059669',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center' as const,
  },
  reportButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600' as const,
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

export default ReportsScreen;