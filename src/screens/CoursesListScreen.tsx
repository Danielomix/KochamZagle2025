import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { Course } from '../models';
import courseService from '../services/courseService';
import { GlobalStyles } from '../styles';

interface CoursesListScreenProps {
  navigation: any;
}

const CoursesListScreen: React.FC<CoursesListScreenProps> = ({ navigation }) => {
  const { user, isAdmin, isInstructor, hasAccess } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    // Wszystkie kursy są teraz praktyczne - nie potrzebujemy filtrowania
    setFilteredCourses(courses.filter(course => {
      // Sprawdź uprawnienia dostępu
      if (isAdmin || isInstructor) {
        return true;
      }
      // Dla użytkowników sprawdź dostęp do praktyki
      return user?.hasPracticalAccess;
    }));
  }, [courses, user, isAdmin, isInstructor]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      // Initialize courses if this is the first time
      await courseService.initializeCourses();
      
      // Load all courses from Firebase
      const allCourses = await courseService.getAllCourses();
      setCourses(allCourses);
    } catch (error) {
      console.error('Error loading courses:', error);
      Alert.alert('Błąd', 'Nie udało się załadować kursów');
    } finally {
      setLoading(false);
    }
  };

  const handleCoursePress = (courseId: string) => {
    navigation.navigate('CourseDetailsScreen', { courseId });
  };

  const renderCourseCard = (course: Course) => {
    const canAccess = isAdmin || isInstructor || user?.hasPracticalAccess;

    return (
      <TouchableOpacity
        key={course.id}
        style={[
          styles.courseCard,
          !canAccess && styles.lockedCourseCard
        ]}
        onPress={() => canAccess ? handleCoursePress(course.id) : showAccessDenied(course)}
      >
        <View style={styles.courseHeader}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <View style={[
            styles.courseTypeBadge,
            course.type === 'theoretical' ? styles.theoryBadge : styles.practicalBadge
          ]}>
            <Text style={styles.courseTypeText}>
              {course.type === 'theoretical' ? '📚 Teoria' : '⛵ Praktyka'}
            </Text>
          </View>
        </View>
        
        <Text style={styles.courseDescription}>{course.description}</Text>
        
        <View style={styles.courseDetails}>
          <Text style={styles.courseDetailText}>
            👨‍🏫 Instruktor: {course.instructorName || 'Nieprzypisany'}
          </Text>
          
          <Text style={styles.courseDetailText}>
            ⏱️ Czas trwania: {course.duration}h
          </Text>
          
          <Text style={styles.courseDetailText}>
            📊 Poziom: {getDifficultyDisplayName(course.difficulty)}
          </Text>
          
          {course.type === 'practical' && course.availableSeats && (
            <Text style={styles.courseDetailText}>
              👥 Dostępne miejsca: {course.availableSeats}
            </Text>
          )}
        </View>
        
        <View style={styles.coursePriceContainer}>
          <Text style={styles.coursePrice}>{course.price} PLN</Text>
          {!canAccess && (
            <Text style={styles.lockedText}>🔒 Brak dostępu</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const showAccessDenied = (course: Course) => {
    const accessType = course.type === 'theoretical' ? 'teoretyczne' : 'praktyczne';
    Alert.alert(
      'Brak dostępu',
      `Nie masz dostępu do kursów ${accessType}. Skontaktuj się z administratorem.`
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
        <Text style={styles.loadingText}>Ładowanie kursów...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Szkolenia Praktyczne</Text>
        <Text style={styles.headerSubtitle}>
          Wybierz szkolenie praktyczne na jachcie
        </Text>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.coursesContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredCourses.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Brak dostępnych kursów w tej kategorii
            </Text>
          </View>
        ) : (
          filteredCourses.map(renderCourseCard)
        )}
      </ScrollView>
      
      {isAdmin && (
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Dodaj kurs</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// Helper functions
const getDifficultyDisplayName = (difficulty: string): string => {
  switch (difficulty) {
    case 'beginner': return 'Początkujący';
    case 'intermediate': return 'Średniozaawansowany';
    case 'advanced': return 'Zaawansowany';
    default: return difficulty;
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: '#1e293b',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  scrollView: {
    flex: 1,
  },
  coursesContainer: {
    padding: 20,
    paddingTop: 10,
  },
  courseCard: {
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
  lockedCourseCard: {
    opacity: 0.7,
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  courseHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'flex-start' as const,
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    flex: 1,
    marginRight: 10,
  },
  courseTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  theoryBadge: {
    backgroundColor: '#dbeafe',
  },
  practicalBadge: {
    backgroundColor: '#d1fae5',
  },
  courseTypeText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#374151',
  },
  courseDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
    lineHeight: 20,
  },
  courseDetails: {
    marginBottom: 16,
  },
  courseDetailText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  coursePriceContainer: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  coursePrice: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: '#059669',
  },
  lockedText: {
    fontSize: 14,
    color: '#ef4444',
    fontWeight: '600' as const,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center' as const,
  },
  addButton: {
    position: 'absolute' as const,
    bottom: 20,
    right: 20,
    backgroundColor: '#059669',
    borderRadius: 50,
    paddingHorizontal: 20,
    paddingVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold' as const,
  },
});

export default CoursesListScreen;