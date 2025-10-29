import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { Course, CourseType } from '../models';

interface CoursesListScreenProps {}

const CoursesListScreen: React.FC<CoursesListScreenProps> = () => {
  const { user, isAdmin, isInstructor, hasAccess } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'theoretical' | 'practical'>('all');

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [courses, selectedFilter]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      // TODO: Pobierz kursy z Firebase
      // Na razie używamy przykładowych danych
      const mockCourses: Course[] = [
        {
          id: '1',
          title: 'Podstawy żeglarstwa',
          description: 'Kurs dla początkujących żeglarzy. Nauka podstaw teorii i praktyki.',
          type: 'theoretical',
          price: 299,
          instructorId: 'instructor1',
          instructorName: 'Jan Kowalski',
          materials: [],
          tests: [],
          duration: 20,
          difficulty: 'beginner',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          title: 'Praktyka na jachcie',
          description: 'Kurs praktyczny - nauka żeglowania na prawdziwym jachcie.',
          type: 'practical',
          price: 899,
          instructorId: 'instructor2',
          instructorName: 'Anna Nowak',
          availableSeats: 8,
          materials: [],
          tests: [],
          duration: 40,
          difficulty: 'intermediate',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          title: 'Nawigacja i meteorologia',
          description: 'Zaawansowany kurs teoretyczny o nawigacji i prognozowaniu pogody.',
          type: 'theoretical',
          price: 399,
          instructorId: 'instructor1',
          instructorName: 'Jan Kowalski',
          materials: [],
          tests: [],
          duration: 15,
          difficulty: 'advanced',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      
      setCourses(mockCourses);
    } catch (error) {
      console.error('Error loading courses:', error);
      Alert.alert('Błąd', 'Nie udało się załadować kursów');
    } finally {
      setLoading(false);
    }
  };

  const filterCourses = () => {
    let filtered = courses;
    
    if (selectedFilter !== 'all') {
      filtered = courses.filter(course => course.type === selectedFilter);
    }
    
    // Filtruj według uprawnień użytkownika
    if (!isAdmin && !isInstructor) {
      filtered = filtered.filter(course => {
        if (course.type === 'theoretical') {
          return user?.hasTheoryAccess;
        }
        if (course.type === 'practical') {
          return user?.hasPracticalAccess;
        }
        return true;
      });
    }
    
    setFilteredCourses(filtered);
  };

  const handleCoursePress = (courseId: string) => {
    // TODO: Navigate to CourseDetailsScreen
    Alert.alert('Info', `Przejście do kursu: ${courseId}`);
  };

  const renderFilterButtons = () => (
    <View style={styles.filterContainer}>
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
      
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'theoretical' && styles.activeFilterButton
        ]}
        onPress={() => setSelectedFilter('theoretical')}
      >
        <Text style={[
          styles.filterButtonText,
          selectedFilter === 'theoretical' && styles.activeFilterButtonText
        ]}>
          Teoria
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'practical' && styles.activeFilterButton
        ]}
        onPress={() => setSelectedFilter('practical')}
      >
        <Text style={[
          styles.filterButtonText,
          selectedFilter === 'practical' && styles.activeFilterButtonText
        ]}>
          Praktyka
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderCourseCard = (course: Course) => {
    const canAccess = isAdmin || isInstructor || 
      (course.type === 'theoretical' && user?.hasTheoryAccess) ||
      (course.type === 'practical' && user?.hasPracticalAccess);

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
      {renderFilterButtons()}
      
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
  filterContainer: {
    flexDirection: 'row' as const,
    padding: 20,
    paddingBottom: 10,
    justifyContent: 'space-around' as const,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
    minWidth: 80,
    alignItems: 'center' as const,
  },
  activeFilterButton: {
    backgroundColor: '#3b82f6',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#374151',
  },
  activeFilterButtonText: {
    color: '#ffffff',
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