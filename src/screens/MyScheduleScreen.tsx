import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { PracticalTraining } from '../models';
import trainingService from '../services/trainingService';

interface MyScheduleScreenProps {
  navigation: any;
}

const MyScheduleScreen: React.FC<MyScheduleScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState<PracticalTraining[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

  useEffect(() => {
    loadUserRegistrations();
  }, []);

  const loadUserRegistrations = async () => {
    try {
      setLoading(true);
      if (!user?.uid) return;
      
      const userTrainings = await trainingService.getUserTrainings(user.uid);
      setRegistrations(userTrainings);
    } catch (error) {
      console.error('Błąd ładowania zapisanych szkoleń:', error);
      Alert.alert('Błąd', 'Nie udało się załadować Twoich szkoleń');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUserRegistrations();
    setRefreshing(false);
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'confirmed': return '#059669';
      case 'pending': return '#d97706';
      case 'cancelled': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string): string => {
    switch (status) {
      case 'confirmed': return 'Potwierdzone';
      case 'pending': return 'Oczekuje';
      case 'cancelled': return 'Anulowane';
      default: return status;
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('pl-PL', {
      weekday: 'long',
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    });
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('pl-PL', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isUpcoming = (startTime: Date): boolean => {
    return startTime.getTime() > Date.now();
  };

  const filteredRegistrations = registrations.filter(reg => {
    if (selectedFilter === 'upcoming') {
      return isUpcoming(reg.startTime) && reg.status !== 'cancelled';
    }
    if (selectedFilter === 'past') {
      return !isUpcoming(reg.startTime) || reg.status === 'cancelled';
    }
    return true;
  });

  const handleCancelRegistration = (registrationId: string) => {
    Alert.alert(
      'Anulowanie szkolenia',
      'Czy na pewno chcesz anulować to szkolenie? W przypadku anulowania później niż 24h przed terminem może zostać naliczona opłata.',
      [
        { text: 'Nie', style: 'cancel' },
        {
          text: 'Anuluj szkolenie',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!user?.uid) return;
              
              await trainingService.cancelUserRegistration(registrationId, user.uid);
              await loadUserRegistrations(); // Odśwież listę szkoleń
              Alert.alert('Sukces', 'Szkolenie zostało anulowane');
            } catch (error) {
              console.error('Błąd anulowania szkolenia:', error);
              Alert.alert('Błąd', 'Nie udało się anulować szkolenia');
            }
          }
        }
      ] as const
    );
  };

  const handleReschedule = (registrationId: string) => {
    Alert.alert('Info', 'Funkcja przełożenia szkolenia będzie dostępna wkrótce');
    // TODO: Implementuj logikę przełożenia
  };

  const renderFilterButtons = () => (
    <View style={styles.filterContainer}>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'upcoming' && styles.activeFilterButton
        ]}
        onPress={() => setSelectedFilter('upcoming')}
      >
        <Text style={[
          styles.filterButtonText,
          selectedFilter === 'upcoming' && styles.activeFilterButtonText
        ]}>
          Nadchodzące
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'past' && styles.activeFilterButton
        ]}
        onPress={() => setSelectedFilter('past')}
      >
        <Text style={[
          styles.filterButtonText,
          selectedFilter === 'past' && styles.activeFilterButtonText
        ]}>
          Przeszłe
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'all' && styles.activeFilterButton
        ]}
        onPress={() => setSelectedFilter('all')}
      >
        <Text style={[
          styles.filterButtonText,
          selectedFilter === 'all' && styles.activeFilterButtonText
        ]}>
          Wszystkie
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderTrainingCard = (training: PracticalTraining) => {
    const upcoming = isUpcoming(training.startTime);
    const canCancel = upcoming && training.status === 'confirmed';

    return (
      <View key={training.id} style={styles.trainingCard}>
        <View style={styles.trainingHeader}>
          <Text style={styles.trainingTitle}>{training.title}</Text>
          <View style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(training.status) }
          ]}>
            <Text style={styles.statusText}>
              {getStatusText(training.status)}
            </Text>
          </View>
        </View>

        <Text style={styles.trainingDescription}>{training.description}</Text>

        <View style={styles.trainingDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📅</Text>
            <Text style={styles.detailText}>
              {formatDate(training.startTime)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>⏰</Text>
            <Text style={styles.detailText}>
              {formatTime(training.startTime)} - {formatTime(training.endTime)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📍</Text>
            <Text style={styles.detailText}>{training.location}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>👨‍🏫</Text>
            <Text style={styles.detailText}>{training.instructorName}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>💰</Text>
            <Text style={styles.detailText}>{training.price} PLN</Text>
          </View>
        </View>

        {upcoming && training.status === 'confirmed' && (
          <View style={styles.equipmentInfo}>
            <Text style={styles.equipmentTitle}>Sprzęt:</Text>
            <Text style={styles.equipmentText}>
              {training.equipment.join(', ')}
            </Text>
          </View>
        )}

        {canCancel && (
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.rescheduleButton}
              onPress={() => handleReschedule(training.id)}
            >
              <Text style={styles.rescheduleButtonText}>Przenieś</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => handleCancelRegistration(training.id)}
            >
              <Text style={styles.cancelButtonText}>Anuluj</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Ładowanie Twoich szkoleń...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Moje Szkolenia</Text>
        <Text style={styles.headerSubtitle}>
          Zarządzaj swoimi zapisami na szkolenia praktyczne
        </Text>
      </View>

      {renderFilterButtons()}

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#007AFF']}
          />
        }
      >
        <View style={styles.trainingsContainer}>
          {filteredRegistrations.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>
                {selectedFilter === 'upcoming' ? 'Brak nadchodzących szkoleń' :
                 selectedFilter === 'past' ? 'Brak przeszłych szkoleń' : 
                 'Brak zapisanych szkoleń'}
              </Text>
              <Text style={styles.emptySubtitle}>
                {selectedFilter === 'upcoming' 
                  ? 'Zapisz się na szkolenie z listy dostępnych kursów'
                  : 'Tutaj zobaczysz swoje szkolenia'}
              </Text>
              
              {selectedFilter === 'upcoming' && (
                <TouchableOpacity 
                  style={styles.browseButton}
                  onPress={() => navigation.navigate('BookingCalendar')}
                >
                  <Text style={styles.browseButtonText}>
                    Przeglądaj szkolenia
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            filteredRegistrations.map(renderTrainingCard)
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  activeFilterButton: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  activeFilterButtonText: {
    color: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  trainingsContainer: {
    padding: 20,
  },
  trainingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  trainingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  trainingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    flex: 1,
    marginRight: 10,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  trainingDescription: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 12,
    lineHeight: 20,
  },
  trainingDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailIcon: {
    fontSize: 16,
    marginRight: 8,
    width: 20,
  },
  detailText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  equipmentInfo: {
    backgroundColor: '#f0f9ff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  equipmentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0369a1',
    marginBottom: 4,
  },
  equipmentText: {
    fontSize: 14,
    color: '#0369a1',
    lineHeight: 18,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rescheduleButton: {
    flex: 1,
    backgroundColor: '#f59e0b',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  rescheduleButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#ef4444',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginLeft: 8,
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  browseButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MyScheduleScreen;