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
import { Course } from '../models';

interface CourseDetailsScreenProps {
  route: {
    params: {
      courseId: string;
    };
  };
  navigation: any;
}

const CourseDetailsScreen: React.FC<CourseDetailsScreenProps> = ({ route, navigation }) => {
  const { courseId } = route.params;
  const { user, isAdmin, isInstructor } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourseDetails();
  }, [courseId]);

  const loadCourseDetails = async () => {
    try {
      setLoading(true);
      // TODO: Pobierz szczegóły kursu z Firebase
      // Na razie używamy przykładowych danych
      const mockCourse: Course = {
        id: courseId,
        title: 'Podstawy żeglarstwa',
        description: 'Kompleksowy kurs dla początkujących żeglarzy. Nauczysz się podstaw teorii żeglarskiej, bezpieczeństwa na wodzie oraz praktycznych umiejętności potrzebnych do prowadzenia jachtu.',
        type: 'theoretical',
        price: 299,
        instructorId: 'instructor1',
        instructorName: 'Jan Kowalski',
        materials: [
          {
            id: '1',
            title: 'Wprowadzenie do żeglarstwa',
            content: 'Podstawowe informacje o żeglarstwie...',
            type: 'text',
            order: 1,
          },
          {
            id: '2',
            title: 'Bezpieczeństwo na wodzie',
            content: 'Zasady bezpieczeństwa...',
            type: 'video',
            url: 'https://example.com/video1',
            order: 2,
          },
        ],
        tests: [
          {
            id: '1',
            title: 'Test podstawowy',
            description: 'Test sprawdzający podstawową wiedzę',
            questions: [],
            passingScore: 70,
            timeLimit: 30,
          },
        ],
        duration: 20,
        difficulty: 'beginner',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      setCourse(mockCourse);
    } catch (error) {
      console.error('Error loading course details:', error);
      Alert.alert('Błąd', 'Nie udało się załadować szczegółów kursu');
    } finally {
      setLoading(false);
    }
  };

  const canAccessCourse = () => {
    if (isAdmin || isInstructor) return true;
    if (course?.type === 'theoretical') return user?.hasTheoryAccess;
    if (course?.type === 'practical') return user?.hasPracticalAccess;
    return false;
  };

  const handleStartCourse = () => {
    if (!course) return;
    
    if (course.type === 'theoretical') {
      navigation.navigate('TheorySection', { courseId: course.id });
    } else {
      navigation.navigate('PracticalSection', { courseId: course.id });
    }
  };

  const handleTakeTest = () => {
    if (!course) return;
    navigation.navigate('TestsAndQuizzes', { courseId: course.id });
  };

  const renderCourseHeader = () => (
    <View style={styles.headerCard}>
      <Text style={styles.courseTitle}>{course?.title}</Text>
      
      <View style={styles.courseMeta}>
        <View style={[
          styles.typeBadge,
          course?.type === 'theoretical' ? styles.theoryBadge : styles.practicalBadge
        ]}>
          <Text style={styles.typeText}>
            {course?.type === 'theoretical' ? '📚 Kurs teoretyczny' : '⛵ Kurs praktyczny'}
          </Text>
        </View>
        
        <Text style={styles.price}>{course?.price} PLN</Text>
      </View>
      
      <Text style={styles.description}>{course?.description}</Text>
    </View>
  );

  const renderCourseInfo = () => (
    <View style={styles.infoCard}>
      <Text style={styles.cardTitle}>Informacje o kursie</Text>
      
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>👨‍🏫 Instruktor:</Text>
        <Text style={styles.infoValue}>{course?.instructorName || 'Nieprzypisany'}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>⏱️ Czas trwania:</Text>
        <Text style={styles.infoValue}>{course?.duration}h</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>📊 Poziom trudności:</Text>
        <Text style={styles.infoValue}>{getDifficultyDisplayName(course?.difficulty)}</Text>
      </View>
      
      {course?.type === 'practical' && course.availableSeats && (
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>👥 Dostępne miejsca:</Text>
          <Text style={styles.infoValue}>{course.availableSeats}</Text>
        </View>
      )}
    </View>
  );

  const renderMaterials = () => (
    <View style={styles.materialsCard}>
      <Text style={styles.cardTitle}>Materiały kursu ({course?.materials.length || 0})</Text>
      
      {course?.materials.map((material, index) => (
        <TouchableOpacity key={material.id} style={styles.materialItem}>
          <Text style={styles.materialIcon}>
            {material.type === 'video' ? '🎥' : material.type === 'pdf' ? '📄' : '📝'}
          </Text>
          <Text style={styles.materialTitle}>{material.title}</Text>
        </TouchableOpacity>
      ))}
      
      {(!course?.materials || course.materials.length === 0) && (
        <Text style={styles.emptyText}>Brak dostępnych materiałów</Text>
      )}
    </View>
  );

  const renderTests = () => (
    <View style={styles.testsCard}>
      <Text style={styles.cardTitle}>Testy i quizy ({course?.tests.length || 0})</Text>
      
      {course?.tests.map((test, index) => (
        <TouchableOpacity 
          key={test.id} 
          style={styles.testItem}
          onPress={handleTakeTest}
        >
          <View style={styles.testInfo}>
            <Text style={styles.testTitle}>{test.title}</Text>
            <Text style={styles.testDescription}>{test.description}</Text>
            <Text style={styles.testMeta}>
              Próg zaliczenia: {test.passingScore}% | Czas: {test.timeLimit}min
            </Text>
          </View>
          <Text style={styles.testIcon}>📝</Text>
        </TouchableOpacity>
      ))}
      
      {(!course?.tests || course.tests.length === 0) && (
        <Text style={styles.emptyText}>Brak dostępnych testów</Text>
      )}
    </View>
  );

  const renderActionButtons = () => {
    if (!canAccessCourse()) {
      return (
        <View style={styles.accessDeniedCard}>
          <Text style={styles.accessDeniedText}>
            🔒 Nie masz dostępu do tego kursu
          </Text>
          <Text style={styles.accessDeniedSubtext}>
            Skontaktuj się z administratorem aby uzyskać dostęp
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.actionsCard}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleStartCourse}>
          <Text style={styles.primaryButtonText}>
            {course?.type === 'theoretical' ? '📚 Rozpocznij naukę' : '⛵ Zobacz praktykę'}
          </Text>
        </TouchableOpacity>
        
        {course?.tests && course.tests.length > 0 && (
          <TouchableOpacity style={styles.secondaryButton} onPress={handleTakeTest}>
            <Text style={styles.secondaryButtonText}>📝 Rozwiąż test</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1e40af" />
        <Text style={styles.loadingText}>Ładowanie kursu...</Text>
      </View>
    );
  }

  if (!course) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Nie znaleziono kursu</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Wróć</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {renderCourseHeader()}
      {renderCourseInfo()}
      {renderMaterials()}
      {renderTests()}
      {renderActionButtons()}
    </ScrollView>
  );
};

// Helper functions
const getDifficultyDisplayName = (difficulty?: string): string => {
  switch (difficulty) {
    case 'beginner': return 'Początkujący';
    case 'intermediate': return 'Średniozaawansowany';
    case 'advanced': return 'Zaawansowany';
    default: return difficulty || 'Nieznany';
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#ef4444',
    marginBottom: 20,
    textAlign: 'center' as const,
  },
  backButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 16,
  },
  courseMeta: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 16,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  theoryBadge: {
    backgroundColor: '#dbeafe',
  },
  practicalBadge: {
    backgroundColor: '#d1fae5',
  },
  typeText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#374151',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    color: '#059669',
  },
  description: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  materialsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  testsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  accessDeniedCard: {
    backgroundColor: '#fee2e2',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: '#1e3a8a',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1f2937',
  },
  materialItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    marginBottom: 8,
  },
  materialIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  materialTitle: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  testItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    marginBottom: 8,
  },
  testInfo: {
    flex: 1,
  },
  testTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#374151',
    marginBottom: 4,
  },
  testDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  testMeta: {
    fontSize: 12,
    color: '#9ca3af',
  },
  testIcon: {
    fontSize: 24,
    marginLeft: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center' as const,
    fontStyle: 'italic' as const,
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center' as const,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  secondaryButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center' as const,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  accessDeniedText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#dc2626',
    textAlign: 'center' as const,
    marginBottom: 8,
  },
  accessDeniedSubtext: {
    fontSize: 14,
    color: '#991b1b',
    textAlign: 'center' as const,
  },
});

export default CourseDetailsScreen;