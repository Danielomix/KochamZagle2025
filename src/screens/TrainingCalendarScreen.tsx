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
import trainingService from '../services/trainingService';

interface TrainingCalendarScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');
const dayWidth = 80; // Fixed width for each day
const visibleDays = Math.floor(width / dayWidth); // Number of days visible at once

const TrainingCalendarScreen: React.FC<TrainingCalendarScreenProps> = ({ navigation }) => {
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(getWeekStart(new Date()));
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [trainings, setTrainings] = useState<PracticalTraining[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const [calendarDays, setCalendarDays] = useState<Date[]>([]);

  useEffect(() => {
    loadTrainingsForWeek(currentWeekStart);
    generateCalendarDays();
  }, [currentWeekStart]);

  useEffect(() => {
    // Scroll to today's date when component mounts
    scrollToToday();
  }, [calendarDays]);

  const generateCalendarDays = () => {
    const days: Date[] = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30); // Start from 30 days ago
    
    for (let i = 0; i < 90; i++) { // Show 90 days total (30 past + 60 future)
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

  const loadTrainingsForWeek = async (weekStart: Date) => {
    setLoading(true);
    try {
      const allTrainings = await trainingService.getAllTrainings();
      setTrainings(allTrainings);
      console.log(`Loaded ${allTrainings.length} trainings for admin calendar`);
    } catch (error) {
      console.error('Load trainings error:', error);
      Alert.alert('Błąd', 'Nie udało się załadować szkoleń');
    } finally {
      setLoading(false);
    }
  };

  const getTrainingsCountForDay = (date: Date): number => {
    return trainings.filter(training => isSameDay(training.startTime, date)).length;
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
            const trainingsCount = getTrainingsCountForDay(date);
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
                {trainingsCount > 0 && (
                  <View style={[
                    styles.trainingsBadge,
                    isSelected && styles.selectedTrainingsBadge
                  ]}>
                    <Text style={[
                      styles.trainingsBadgeText,
                      isSelected && styles.selectedTrainingsBadgeText
                    ]}>
                      {trainingsCount}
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

  const renderTrainingCard = (training: PracticalTraining) => (
    <TouchableOpacity
      key={training.id}
      style={styles.trainingCard}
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
          👥 {training.registeredParticipants.length}/{training.maxParticipants}
        </Text>
      </View>
      
      <View style={styles.trainingFooter}>
        <Text style={styles.trainingLocation}>� {training.location}</Text>
        <View style={[styles.statusBadge, getStatusStyle(training.status)]}>
          <Text style={styles.statusText}>{getStatusText(training.status)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderTrainingsForDay = () => {
    const dayTrainings = trainings.filter(training => 
      isSameDay(training.startTime, selectedDate)
    );

    if (dayTrainings.length === 0) {
      return (
        <View style={styles.noTrainings}>
          <Text style={styles.noTrainingsIcon}>📅</Text>
          <Text style={styles.noTrainingsText}>
            Brak szkoleń na {formatDate(selectedDate)}
          </Text>
          <TouchableOpacity style={styles.addButton} onPress={() => addNewTraining()}>
            <Text style={styles.addButtonText}>+ Dodaj szkolenie</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <ScrollView style={styles.trainingsContainer}>
        {dayTrainings.map(renderTrainingCard)}
        
        <TouchableOpacity style={styles.addButton} onPress={() => addNewTraining()}>
          <Text style={styles.addButtonText}>+ Dodaj szkolenie</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  const showTrainingDetails = (training: PracticalTraining) => {
    Alert.alert(
      training.title,
      `Instruktor: ${training.instructorName}\n` +
      `Data: ${formatDateTime(training.startTime)}\n` +
      `Uczestnicy: ${training.registeredParticipants.length}/${training.maxParticipants}\n` +
      `Lokalizacja: ${training.location}\n` +
      `Cena: ${training.price} zł\n` +
      `Status: ${getStatusText(training.status)}`,
      [
        { text: 'Edytuj', onPress: () => editTraining(training) },
        { text: 'Anuluj', style: 'cancel' },
        { text: 'Usuń', style: 'destructive', onPress: () => deleteTraining(training) }
      ]
    );
  };

  const addNewTraining = () => {
    Alert.alert('Dodaj szkolenie', 'Ta funkcjonalność zostanie wkrótce dodana');
  };

  const editTraining = (training: PracticalTraining) => {
    Alert.alert('Edytuj szkolenie', 'Ta funkcjonalność zostanie wkrótce dodana');
  };

  const deleteTraining = (training: PracticalTraining) => {
    Alert.alert(
      'Usuń szkolenie',
      `Czy na pewno chcesz usunąć szkolenie "${training.title}"?`,
      [
        { text: 'Anuluj', style: 'cancel' as const },
        { 
          text: 'Usuń', 
          style: 'destructive' as const, 
          onPress: async () => {
            try {
              setLoading(true);
              await trainingService.deleteTraining(training.id);
              Alert.alert('Usunięto', 'Szkolenie zostało usunięte');
              // Refresh trainings list
              await loadTrainingsForWeek(currentWeekStart);
            } catch (error: any) {
              Alert.alert('Błąd', error.message || 'Nie udało się usunąć szkolenia');
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Terminarz Szkoleń</Text>
            <Text style={styles.headerSubtitle}>Zarządzanie szkoleniami żeglarskimi</Text>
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
const getWeekStart = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is Sunday
  return new Date(d.setDate(diff));
};

const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

const formatWeekRange = (weekStart: Date): string => {
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  
  const startStr = `${weekStart.getDate()}.${(weekStart.getMonth() + 1).toString().padStart(2, '0')}`;
  const endStr = `${weekEnd.getDate()}.${(weekEnd.getMonth() + 1).toString().padStart(2, '0')}.${weekEnd.getFullYear()}`;
  
  return `${startStr} - ${endStr}`;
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

const getStatusText = (status: string): string => {
  switch (status) {
    case 'confirmed': return 'Potwierdzone';
    case 'pending': return 'Oczekuje';
    case 'cancelled': return 'Anulowane';
    default: return status;
  }
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'confirmed': return { backgroundColor: '#dcfce7' };
    case 'pending': return { backgroundColor: '#fef3c7' };
    case 'cancelled': return { backgroundColor: '#fee2e2' };
    default: return { backgroundColor: '#f3f4f6' };
  }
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
    backgroundColor: '#3b82f6',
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
    borderColor: '#3b82f6',
  },
  selectedCalendarDay: {
    backgroundColor: '#3b82f6',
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
    color: '#1d4ed8',
  },
  selectedCalendarText: {
    color: '#ffffff',
  },
  trainingsBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  selectedTrainingsBadge: {
    backgroundColor: '#fbbf24',
  },
  trainingsBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  selectedTrainingsBadgeText: {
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
    marginBottom: 24,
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
    color: '#3b82f6',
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
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  addButton: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TrainingCalendarScreen;