import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

interface PracticalSectionScreenProps {
  route: {
    params: {
      courseId: string;
    };
  };
}

const PracticalSectionScreen: React.FC<PracticalSectionScreenProps> = ({ route }) => {
  const { courseId } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.title}>Sekcja praktyczna</Text>
        <Text style={styles.subtitle}>Kurs ID: {courseId}</Text>
        
        <View style={styles.comingSoonCard}>
          <Text style={styles.comingSoonText}>🚧 W budowie</Text>
          <Text style={styles.description}>
            Tutaj będą dostępne terminy kursów praktycznych, kalendarz rezerwacji i zarządzanie zapisami.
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
    marginBottom: 20,
  },
  comingSoonCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center' as const,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  comingSoonText: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    color: '#f59e0b',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center' as const,
    lineHeight: 24,
  },
});

export default PracticalSectionScreen;