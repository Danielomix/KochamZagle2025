import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  SafeAreaView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { 
  TheoryQuestion, 
  TheoreticalTest, 
  TestCategory, 
  TheoryTestAttempt,
  TestProgress 
} from '../models';
import { GlobalStyles } from '../styles';

interface TheoryTestsScreenProps {
  navigation: any;
}

// Przykładowe dane - później będą z Firebase
const SAMPLE_TESTS: TheoreticalTest[] = [
  {
    id: '1',
    title: 'Podstawy Nawigacji',
    description: 'Test podstawowej wiedzy nawigacyjnej - kompas, mapy, pozycje',
    category: TestCategory.NAVIGATION,
    questions: [],
    passingScore: 75,
    timeLimit: 30,
    attempts: 3,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Bezpieczeństwo na Wodzie',
    description: 'Zasady bezpieczeństwa, sytuacje awaryjne, pierwsza pomoc',
    category: TestCategory.SAFETY,
    questions: [],
    passingScore: 80,
    timeLimit: 25,
    attempts: 3,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'Przepisy Żeglugowe',
    description: 'Międzynarodowe przepisy o zapobieganiu zderzeniom na morzu',
    category: TestCategory.REGULATIONS,
    questions: [],
    passingScore: 85,
    timeLimit: 40,
    attempts: 2,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    title: 'Meteorologia Morska',
    description: 'Pogoda, wiatr, prognozowanie, bezpieczne żeglowanie',
    category: TestCategory.METEOROLOGY,
    questions: [],
    passingScore: 70,
    timeLimit: 35,
    attempts: 3,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const SAMPLE_PROGRESS: Record<string, TestProgress> = {
  '1': {
    userId: 'current_user',
    testId: '1',
    attempts: [],
    bestScore: 85,
    passed: true,
    lastAttemptDate: new Date(),
    totalTimeSpent: 45,
  },
  '2': {
    userId: 'current_user',
    testId: '2',
    attempts: [],
    bestScore: 92,
    passed: true,
    lastAttemptDate: new Date(),
    totalTimeSpent: 30,
  },
};

const TheoryTestsScreen: React.FC<TheoryTestsScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [tests, setTests] = useState<TheoreticalTest[]>([]);
  const [progress, setProgress] = useState<Record<string, TestProgress>>({});
  const [selectedCategory, setSelectedCategory] = useState<TestCategory | 'all'>('all');
  const [loading, setLoading] = useState(true);
  const [selectedTest, setSelectedTest] = useState<TheoreticalTest | null>(null);
  const [showTestModal, setShowTestModal] = useState(false);

  useEffect(() => {
    loadTests();
  }, []);

  const loadTests = async () => {
    try {
      setLoading(true);
      // TODO: Load from Firebase
      setTests(SAMPLE_TESTS);
      setProgress(SAMPLE_PROGRESS);
    } catch (error) {
      console.error('Błąd ładowania testów:', error);
      Alert.alert('Błąd', 'Nie udało się załadować testów');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryName = (category: TestCategory): string => {
    const names = {
      [TestCategory.NAVIGATION]: 'Nawigacja',
      [TestCategory.SAFETY]: 'Bezpieczeństwo',
      [TestCategory.REGULATIONS]: 'Przepisy',
      [TestCategory.METEOROLOGY]: 'Meteorologia',
      [TestCategory.YACHT_HANDLING]: 'Prowadzenie Jachtu',
      [TestCategory.MOTORBOAT]: 'Motorówki',
      [TestCategory.RADIO_COMMUNICATION]: 'Łączność Radiowa',
      [TestCategory.FIRST_AID]: 'Pierwsza Pomoc',
      [TestCategory.BASIC_SAILING]: 'Podstawy Żeglarstwa',
      [TestCategory.ADVANCED_SAILING]: 'Zaawansowane Żeglarstwo',
    };
    return names[category] || category;
  };

  const getCategoryColor = (category: TestCategory): string => {
    const colors = {
      [TestCategory.NAVIGATION]: '#3498db',
      [TestCategory.SAFETY]: '#e74c3c',
      [TestCategory.REGULATIONS]: '#f39c12',
      [TestCategory.METEOROLOGY]: '#2ecc71',
      [TestCategory.YACHT_HANDLING]: '#9b59b6',
      [TestCategory.MOTORBOAT]: '#34495e',
      [TestCategory.RADIO_COMMUNICATION]: '#1abc9c',
      [TestCategory.FIRST_AID]: '#e67e22',
      [TestCategory.BASIC_SAILING]: '#3498db',
      [TestCategory.ADVANCED_SAILING]: '#8e44ad',
    };
    return colors[category] || '#95a5a6';
  };

  const getTestStatus = (test: TheoreticalTest) => {
    const testProgress = progress[test.id];
    if (!testProgress) {
      return { status: 'not_started', color: '#95a5a6', text: 'Nie rozpoczęty' };
    }
    
    if (testProgress.passed) {
      return { status: 'passed', color: '#27ae60', text: `Zdany (${testProgress.bestScore}%)` };
    }
    
    const remainingAttempts = test.attempts - testProgress.attempts.length;
    if (remainingAttempts <= 0) {
      return { status: 'failed', color: '#e74c3c', text: 'Wyczerpano próby' };
    }
    
    return { 
      status: 'in_progress', 
      color: '#f39c12', 
      text: `${remainingAttempts} prób pozostało` 
    };
  };

  const filteredTests = tests.filter(test => 
    selectedCategory === 'all' || test.category === selectedCategory
  );

  const categories = Object.values(TestCategory);

  const startTest = (test: TheoreticalTest) => {
    const testProgress = progress[test.id];
    const remainingAttempts = testProgress ? 
      test.attempts - testProgress.attempts.length : test.attempts;
    
    if (remainingAttempts <= 0) {
      Alert.alert('Brak prób', 'Wyczerpałeś wszystkie próby dla tego testu.');
      return;
    }

    Alert.alert(
      'Rozpocznij test',
      `Czy na pewno chcesz rozpocząć test "${test.title}"?\n\n` +
      `• Czas: ${test.timeLimit} minut\n` +
      `• Próg zdawalności: ${test.passingScore}%\n` +
      `• Pozostałe próby: ${remainingAttempts}`,
      [
        { text: 'Anuluj', style: 'cancel' },
        { 
          text: 'Rozpocznij', 
          onPress: () => {
            // TODO: Navigate to test taking screen
            navigation.navigate('TakeTest', { testId: test.id });
          }
        }
      ]
    );
  };

  const showTestDetails = (test: TheoreticalTest) => {
    setSelectedTest(test);
    setShowTestModal(true);
  };

  if (loading) {
    return (
      <SafeAreaView style={[GlobalStyles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={[GlobalStyles.text, { textAlign: 'center', marginTop: 10 }]}>
          Ładowanie testów...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Testy Teoretyczne</Text>
          <Text style={styles.headerSubtitle}>
            Sprawdź swoją wiedzę żeglarską
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.categoryContainer}
          contentContainerStyle={styles.categoryContent}
        >
          <TouchableOpacity 
            style={[
              styles.categoryButton,
              selectedCategory === 'all' && styles.categoryButtonActive
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text style={[
              styles.categoryButtonText,
              selectedCategory === 'all' && styles.categoryButtonTextActive
            ]}>
              Wszystkie
            </Text>
          </TouchableOpacity>
          
          {categories.map(category => (
            <TouchableOpacity 
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
                { borderColor: getCategoryColor(category) }
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === category && styles.categoryButtonTextActive
              ]}>
                {getCategoryName(category)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Tests List */}
        <View style={styles.testsContainer}>
          {filteredTests.map(test => {
            const status = getTestStatus(test);
            return (
              <TouchableOpacity 
                key={test.id}
                style={styles.testCard}
                onPress={() => showTestDetails(test)}
              >
                <View style={styles.testHeader}>
                  <View style={styles.testTitleContainer}>
                    <Text style={styles.testTitle}>{test.title}</Text>
                    <View style={[
                      styles.categoryBadge,
                      { backgroundColor: getCategoryColor(test.category) }
                    ]}>
                      <Text style={styles.categoryBadgeText}>
                        {getCategoryName(test.category)}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
                    <Text style={styles.statusText}>{status.text}</Text>
                  </View>
                </View>

                <Text style={styles.testDescription}>{test.description}</Text>

                <View style={styles.testFooter}>
                  <View style={styles.testInfo}>
                    <Text style={styles.testInfoText}>⏱️ {test.timeLimit} min</Text>
                    <Text style={styles.testInfoText}>📊 {test.passingScore}%</Text>
                    <Text style={styles.testInfoText}>🔄 {test.attempts} prób</Text>
                  </View>
                  
                  <TouchableOpacity 
                    style={[
                      styles.startButton,
                      status.status === 'failed' && styles.startButtonDisabled
                    ]}
                    onPress={() => startTest(test)}
                    disabled={status.status === 'failed'}
                  >
                    <Text style={styles.startButtonText}>
                      {status.status === 'passed' ? 'Powtórz' : 'Rozpocznij'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {filteredTests.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Brak testów w wybranej kategorii
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Test Details Modal */}
      <Modal
        visible={showTestModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowTestModal(false)}
      >
        {selectedTest && (
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedTest.title}</Text>
              <TouchableOpacity 
                onPress={() => setShowTestModal(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalContent}>
              <View style={[
                styles.categoryBadge,
                { backgroundColor: getCategoryColor(selectedTest.category), alignSelf: 'flex-start' }
              ]}>
                <Text style={styles.categoryBadgeText}>
                  {getCategoryName(selectedTest.category)}
                </Text>
              </View>
              
              <Text style={styles.modalDescription}>{selectedTest.description}</Text>
              
              <View style={styles.modalDetails}>
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Czas na test:</Text>
                  <Text style={styles.modalDetailValue}>{selectedTest.timeLimit} minut</Text>
                </View>
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Próg zdawalności:</Text>
                  <Text style={styles.modalDetailValue}>{selectedTest.passingScore}%</Text>
                </View>
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Liczba prób:</Text>
                  <Text style={styles.modalDetailValue}>{selectedTest.attempts}</Text>
                </View>
              </View>

              {progress[selectedTest.id] && (
                <View style={styles.progressSection}>
                  <Text style={styles.progressTitle}>Twój postęp:</Text>
                  <View style={styles.modalDetailRow}>
                    <Text style={styles.modalDetailLabel}>Najlepszy wynik:</Text>
                    <Text style={styles.modalDetailValue}>
                      {progress[selectedTest.id].bestScore}%
                    </Text>
                  </View>
                  <View style={styles.modalDetailRow}>
                    <Text style={styles.modalDetailLabel}>Status:</Text>
                    <Text style={[
                      styles.modalDetailValue,
                      { color: progress[selectedTest.id].passed ? '#27ae60' : '#e74c3c' }
                    ]}>
                      {progress[selectedTest.id].passed ? 'Zdany' : 'Nie zdany'}
                    </Text>
                  </View>
                  <View style={styles.modalDetailRow}>
                    <Text style={styles.modalDetailLabel}>Wykorzystane próby:</Text>
                    <Text style={styles.modalDetailValue}>
                      {progress[selectedTest.id].attempts.length} / {selectedTest.attempts}
                    </Text>
                  </View>
                </View>
              )}
            </ScrollView>
            
            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.modalStartButton}
                onPress={() => {
                  setShowTestModal(false);
                  startTest(selectedTest);
                }}
              >
                <Text style={styles.modalStartButtonText}>Rozpocznij Test</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        )}
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold' as 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  categoryContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  categoryContent: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#dee2e6',
    backgroundColor: '#fff',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500' as '500',
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  testsContainer: {
    padding: 15,
  },
  testCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  testHeader: {
    flexDirection: 'row' as 'row',
    justifyContent: 'space-between' as 'space-between',
    alignItems: 'flex-start' as 'flex-start',
    marginBottom: 10,
  },
  testTitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  testTitle: {
    fontSize: 18,
    fontWeight: 'bold' as 'bold',
    color: '#2c3e50',
    marginBottom: 6,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start' as 'flex-start',
  },
  categoryBadgeText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600' as '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600' as '600',
  },
  testDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
    marginBottom: 12,
  },
  testFooter: {
    flexDirection: 'row' as 'row',
    justifyContent: 'space-between' as 'space-between',
    alignItems: 'center' as 'center',
  },
  testInfo: {
    flexDirection: 'row' as 'row',
    flex: 1,
  },
  testInfoText: {
    fontSize: 12,
    color: '#6c757d',
    marginRight: 15,
  },
  startButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  startButtonDisabled: {
    backgroundColor: '#95a5a6',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600' as '600',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center' as 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center' as 'center',
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row' as 'row',
    justifyContent: 'space-between' as 'space-between',
    alignItems: 'center' as 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold' as 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  closeButton: {
    padding: 5,
  },
  closeButtonText: {
    fontSize: 18,
    color: '#7f8c8d',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  modalDescription: {
    fontSize: 16,
    color: '#7f8c8d',
    lineHeight: 22,
    marginVertical: 15,
  },
  modalDetails: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 15,
    marginVertical: 15,
  },
  modalDetailRow: {
    flexDirection: 'row' as 'row',
    justifyContent: 'space-between' as 'space-between',
    marginBottom: 10,
  },
  modalDetailLabel: {
    fontSize: 14,
    color: '#6c757d',
  },
  modalDetailValue: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600' as '600',
  },
  progressSection: {
    marginTop: 15,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold' as 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  modalStartButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center' as 'center',
  },
  modalStartButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600' as '600',
  },
});

export default TheoryTestsScreen;