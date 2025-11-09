import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { PracticalTraining } from '../models';
import { useAuth } from '../contexts/AuthContext';
import trainingService from '../services/trainingService';

interface BookingCalendarScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');
const dayWidth = 80; // Fixed width for each day

const BookingCalendarScreen: React.FC<BookingCalendarScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [availableTrainings, setAvailableTrainings] = useState<PracticalTraining[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const [calendarDays, setCalendarDays] = useState<Date[]>([]);

  useEffect(() => {
    generateCalendarDays();
    loadAvailableTrainings();
  }, []);

  useEffect(() => {
    // Scroll to today's date when component mounts
    scrollToToday();
  }, [calendarDays]);

  // Load real trainings from Firebase
  useEffect(() => {
    const initializeData = async () => {
      try {
        // Initialize with sample data if needed (only run once)
        const existingTrainings = await trainingService.getAllTrainings();
        if (existingTrainings.length === 0) {
          console.log('No trainings found, initializing...');
          await trainingService.initializeTrainings();
        }
        await loadAvailableTrainings();
      } catch (error) {
        console.error('Failed to initialize training data:', error);
        Alert.alert('Błąd', 'Nie udało się załadować danych szkoleń');
      }
    };
    
    initializeData();
  }, []);

  const generateCalendarDays = () => {
    const days: Date[] = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7); // Start from 7 days ago
    
    for (let i = 0; i < 60; i++) { // Show 60 days total (7 past + 53 future)
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      days.push(day);
    }
    setCalendarDays(days);
  };

  const scrollToToday = () => {
    const todayIndex = calendarDays.findIndex(day => isSameDay(day, new Date()));
    if (todayIndex !== -1 && scrollViewRef.current) {
      const scrollX = Math.max(0, (todayIndex - 2) * dayWidth); // Center today with 2 days before
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({ x: scrollX, animated: true });
      }, 100);
    }
  };

  const loadAvailableTrainings = async () => {
    setLoading(true);
    try {
      const trainings = await trainingService.getAvailableTrainings();
      setAvailableTrainings(trainings);
      console.log(`Loaded ${trainings.length} available trainings`);
    } catch (error) {
      console.error('Load available trainings error:', error);
      Alert.alert('Błąd', 'Nie udało się załadować dostępnych szkoleń');
    } finally {
      setLoading(false);
    }
  };

  const getAvailableTrainingsForDay = (date: Date): number => {
    return availableTrainings.filter(training => 
      isSameDay(training.startTime, date) && 
      training.registeredParticipants.length < training.maxParticipants
    ).length;
  };

  const isUserRegistered = (training: PracticalTraining): boolean => {
    return trainingService.isUserRegistered(training, user?.uid || '');
  };

  const canUserBook = (): boolean => {
    return user?.hasPracticalAccess === true;
  };

  const renderScrollableCalendar = () => {
    return (
      <View style={styles.calendarContainer}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.calendarScrollView}
          contentContainerStyle={styles.calendarContent}
        >
          {calendarDays.map((date, index) => {
            const isToday = isSameDay(date, new Date());
            const isSelected = isSameDay(date, selectedDate);
            const availableCount = getAvailableTrainingsForDay(date);
            const dayName = ['Nd', 'Pn', 'Wt', 'Śr', 'Czw', 'Pt', 'Sb'][date.getDay()];
            
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.calendarDay,
                  isToday && styles.todayCalendarDay,
                  isSelected && styles.selectedCalendarDay
                ]}
                onPress={() => setSelectedDate(date)}
              >
                <Text style={[
                  styles.calendarDayName,
                  isToday && styles.todayCalendarText,
                  isSelected && styles.selectedCalendarText
                ]}>
                  {dayName}
                </Text>
                <Text style={[
                  styles.calendarDayNumber,
                  isToday && styles.todayCalendarText,
                  isSelected && styles.selectedCalendarText
                ]}>
                  {date.getDate()}
                </Text>
                {availableCount > 0 && (
                  <View style={[
                    styles.availableBadge,
                    isSelected && styles.selectedAvailableBadge
                  ]}>
                    <Text style={[
                      styles.availableBadgeText,
                      isSelected && styles.selectedAvailableBadgeText
                    ]}>
                      {availableCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  const renderTrainingCard = (training: PracticalTraining) => {
    const isRegistered = isUserRegistered(training);
    const isFull = training.registeredParticipants.length >= training.maxParticipants;
    const canBook = canUserBook();
    
    return (
      <TouchableOpacity
        key={training.id}
        style={[
          styles.trainingCard,
          isRegistered && styles.registeredCard,
          isFull && !isRegistered && styles.fullCard
        ]}
        onPress={() => showTrainingDetails(training)}
      >
        <View style={styles.trainingHeader}>
          <Text style={styles.trainingTitle}>{training.title}</Text>
          <Text style={styles.trainingTime}>
            {training.startTime.getHours().toString().padStart(2, '0')}:
            {training.startTime.getMinutes().toString().padStart(2, '0')}
          </Text>
        </View>
        
        <View style={styles.trainingDetails}>
          <Text style={styles.trainingInstructor}>👨‍🏫 {training.instructorName}</Text>
          <Text style={styles.trainingParticipants}>
            👥 {training.registeredParticipants.length}/{training.maxParticipants} miejsc
          </Text>
          <Text style={styles.trainingPrice}>💰 {training.price} zł</Text>
        </View>
        
        <View style={styles.trainingFooter}>
          <Text style={styles.trainingLocation}>📍 {training.location}</Text>
          {isRegistered && (
            <View style={styles.registeredBadge}>
              <Text style={styles.registeredBadgeText}>Zapisany</Text>
            </View>
          )}
          {isFull && !isRegistered && (
            <View style={styles.fullBadge}>
              <Text style={styles.fullBadgeText}>Brak miejsc</Text>
            </View>
          )}
          {!isRegistered && !isFull && canBook && (
            <View style={styles.availableBadgeCard}>
              <Text style={styles.availableBadgeCardText}>Dostępne</Text>
            </View>
          )}
          {!canBook && (
            <View style={styles.noAccessBadge}>
              <Text style={styles.noAccessBadgeText}>Brak dostępu</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderTrainingsForDay = () => {
    const dayTrainings = availableTrainings.filter(training => 
      isSameDay(training.startTime, selectedDate)
    );

    if (dayTrainings.length === 0) {
      return (
        <View style={styles.noTrainings}>
          <Text style={styles.noTrainingsIcon}>📅</Text>
          <Text style={styles.noTrainingsText}>
            Brak dostępnych szkoleń na {formatDate(selectedDate)}
          </Text>
        </View>
      );
    }

    return (
      <ScrollView style={styles.trainingsContainer}>
        {dayTrainings.map(renderTrainingCard)}
      </ScrollView>
    );
  };

  const showTrainingDetails = (training: PracticalTraining) => {
    const isRegistered = isUserRegistered(training);
    const isFull = training.registeredParticipants.length >= training.maxParticipants;
    const canBook = canUserBook();

    const buttons: any[] = [];
    
    if (isRegistered) {
      buttons.push({ text: 'Anuluj zapis', style: 'destructive' as const, onPress: () => cancelRegistration(training) });
    } else if (!isFull && canBook) {
      buttons.push({ text: 'Zapisz się', onPress: () => registerForTraining(training) });
    }
    
    buttons.push({ text: 'Zamknij', style: 'cancel' as const });

    Alert.alert(
      training.title,
      `Instruktor: ${training.instructorName}\n` +
      `Data: ${formatDateTime(training.startTime)}\n` +
      `Miejsca: ${training.registeredParticipants.length}/${training.maxParticipants}\n` +
      `Lokalizacja: ${training.location}\n` +
      `Poziom: ${getDifficultyText(training.difficulty)}\n` +
      `Cena: ${training.price} zł\n` +
      `Status: ${isRegistered ? 'Zapisany' : isFull ? 'Brak miejsc' : canBook ? 'Dostępne' : 'Brak dostępu'}`,
      buttons
    );
  };

  const registerForTraining = (training: PracticalTraining) => {
    Alert.alert(
      'Potwierdzenie zapisu',
      `Czy chcesz zapisać się na szkolenie "${training.title}"?\nKoszt: ${training.price} zł`,
      [
        { text: 'Anuluj', style: 'cancel' as const },
        { 
          text: 'Zapisz się', 
          onPress: async () => {
            try {
              setLoading(true);
              await trainingService.registerUserForTraining(training.id, user?.uid || '');
              Alert.alert('Sukces', 'Zostałeś zapisany na szkolenie!');
              // Refresh trainings to show updated data
              await loadAvailableTrainings();
            } catch (error: any) {
              Alert.alert('Błąd', error.message || 'Nie udało się zapisać na szkolenie');
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  const cancelRegistration = (training: PracticalTraining) => {
    Alert.alert(
      'Potwierdzenie anulowania',
      `Czy chcesz anulować zapis na szkolenie "${training.title}"?`,
      [
        { text: 'Nie', style: 'cancel' as const },
        { 
          text: 'Anuluj zapis', 
          style: 'destructive' as const,
          onPress: async () => {
            try {
              setLoading(true);
              await trainingService.cancelUserRegistration(training.id, user?.uid || '');
              Alert.alert('Anulowano', 'Twój zapis na szkolenie został anulowany');
              // Refresh trainings to show updated data
              await loadAvailableTrainings();
            } catch (error: any) {
              Alert.alert('Błąd', error.message || 'Nie udało się anulować zapisu');
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  const getDifficultyText = (difficulty: string): string => {
    switch (difficulty) {
      case 'beginner': return 'Początkujący';
      case 'intermediate': return 'Średniozaawansowany';
      case 'advanced': return 'Zaawansowany';
      default: return difficulty;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Zapisy na Szkolenia</Text>
            <Text style={styles.headerSubtitle}>
              {canUserBook() 
                ? 'Wybierz szkolenie i zapisz się' 
                : 'Aby zapisać się na szkolenia, wykup dostęp praktyczny'
              }
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.todayButton} 
            onPress={() => {
              setSelectedDate(new Date());
              scrollToToday();
            }}
          >
            <Text style={styles.todayButtonText}>Dzisiaj</Text>
          </TouchableOpacity>
        </View>
      </View>

      {renderScrollableCalendar()}
      
      <View style={styles.content}>
        {renderTrainingsForDay()}
      </View>
    </SafeAreaView>
  );
};

// Helper functions
const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

const formatDate = (date: Date): string => {
  const days = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  const months = [
    'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
    'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'
  ];
  
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
};

const formatDateTime = (date: Date): string => {
  return `${formatDate(date)} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  todayButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  todayButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  calendarContainer: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  calendarScrollView: {
    height: 80,
  },
  calendarContent: {
    paddingHorizontal: 10,
  },
  calendarDay: {
    width: dayWidth,
    height: 70,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    position: 'relative',
  },
  todayCalendarDay: {
    backgroundColor: '#dbeafe',
    borderWidth: 2,
    borderColor: '#10b981',
  },
  selectedCalendarDay: {
    backgroundColor: '#10b981',
  },
  calendarDayName: {
    fontSize: 11,
    fontWeight: '500',
    color: '#64748b',
    marginBottom: 2,
  },
  calendarDayNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  todayCalendarText: {
    color: '#059669',
  },
  selectedCalendarText: {
    color: '#ffffff',
  },
  availableBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#10b981',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  selectedAvailableBadge: {
    backgroundColor: '#fbbf24',
  },
  availableBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  selectedAvailableBadgeText: {
    color: '#1f2937',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  noTrainings: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noTrainingsIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  noTrainingsText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  trainingsContainer: {
    flex: 1,
  },
  trainingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#e2e8f0',
  },
  registeredCard: {
    borderLeftColor: '#10b981',
    backgroundColor: '#f0fdf4',
  },
  fullCard: {
    borderLeftColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  trainingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  trainingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    flex: 1,
  },
  trainingTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10b981',
    marginLeft: 12,
  },
  trainingDetails: {
    marginBottom: 12,
  },
  trainingInstructor: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  trainingParticipants: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  trainingPrice: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '600',
  },
  trainingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trainingLocation: {
    fontSize: 14,
    color: '#64748b',
    flex: 1,
  },
  registeredBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
  },
  registeredBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#059669',
  },
  fullBadge: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
  },
  fullBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#dc2626',
  },
  availableBadgeCard: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
  },
  availableBadgeCardText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1d4ed8',
  },
  noAccessBadge: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
  },
  noAccessBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
});

export default BookingCalendarScreen;