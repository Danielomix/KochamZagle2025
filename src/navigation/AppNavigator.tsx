import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

// Importy ekranów
import AuthScreen from '../screens/AuthScreen';
import HomeScreen from '../screens/HomeScreen';
import CoursesListScreen from '../screens/CoursesListScreen';
import CourseDetailsScreen from '../screens/CourseDetailsScreen';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';
import ReportsScreen from '../screens/ReportsScreen';
import TheorySectionScreen from '../screens/TheorySectionScreen';
import PracticalSectionScreen from '../screens/PracticalSectionScreen';
import TestsAndQuizzesScreen from '../screens/TestsAndQuizzesScreen';
import TrainingCalendarScreen from '../screens/TrainingCalendarScreen';
import TheoryTestsScreen from '../screens/TheoryTestsScreen';
import MyScheduleScreen from '../screens/MyScheduleScreen';
import BookingCalendarScreen from '../screens/BookingCalendarScreen';

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Home: undefined;
  Courses: undefined;
  CourseDetails: { courseId: string };
  AdminDashboard: undefined;
  TrainingCalendar: undefined;
  TheoryTests: undefined;
  MySchedule: undefined;
  BookingCalendar: undefined;
  TheorySection: { courseId: string };
  PracticalSection: { courseId: string };
  TestsAndQuizzes: { courseId: string };
  Reports: undefined;
};

const RootStack = createStackNavigator<RootStackParamList>();

// Header Navigation Component
function HeaderNavigation({ navigation }: any) {
  const { user, signOut } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Wyloguj',
      'Czy na pewno chcesz się wylogować?',
      [
        { text: 'Anuluj', style: 'cancel' },
        { text: 'Wyloguj', onPress: signOut, style: 'destructive' }
      ]
    );
  };

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity 
        style={styles.headerButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.headerButtonText}>🏠</Text>
        <Text style={styles.headerButtonLabel}>Główna</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.headerButton}
        onPress={() => {/* TODO: Add profile settings */}}
      >
        <Text style={styles.headerButtonText}>👤</Text>
        <Text style={styles.headerButtonLabel}>Profil</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.headerButton}
        onPress={handleLogout}
      >
        <Text style={styles.headerButtonText}>🚪</Text>
        <Text style={styles.headerButtonLabel}>Wyloguj</Text>
      </TouchableOpacity>
    </View>
  );
}

function AppNavigator() {
  const { isLoading, isAuthenticated } = useAuth();

  // Podczas ładowania nie pokazujemy nawigacji
  if (isLoading) {
    return null;
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator 
        screenOptions={({ navigation }) => ({
          header: () => isAuthenticated ? <HeaderNavigation navigation={navigation} /> : null,
        })}
      >
        {!isAuthenticated ? (
          // Screen dla niezalogowanych użytkowników
          <RootStack.Screen 
            name="Auth" 
            component={AuthScreen}
            options={{ headerShown: false }}
          />
        ) : (
          // Screens dla zalogowanych użytkowników
          <>
            <RootStack.Screen name="Home" component={HomeScreen} />
            <RootStack.Screen name="Courses" component={CoursesListScreen} />
            <RootStack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
            <RootStack.Screen name="TrainingCalendar" component={TrainingCalendarScreen} />
            <RootStack.Screen name="TheoryTests" component={TheoryTestsScreen} />
            <RootStack.Screen name="MySchedule" component={MyScheduleScreen} />
            <RootStack.Screen name="BookingCalendar" component={BookingCalendarScreen} />
            <RootStack.Screen 
              name="CourseDetails" 
              component={CourseDetailsScreen}
            />
            <RootStack.Screen 
              name="TheorySection" 
              component={TheorySectionScreen}
            />
            <RootStack.Screen 
              name="PracticalSection" 
              component={PracticalSectionScreen}
            />
            <RootStack.Screen 
              name="TestsAndQuizzes" 
              component={TestsAndQuizzesScreen}
            />
            <RootStack.Screen 
              name="Reports" 
              component={ReportsScreen}
            />
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1e3a8a',
    paddingVertical: 10,
    paddingTop: 50, // Account for status bar
    borderBottomWidth: 1,
    borderBottomColor: '#3b82f6',
  },
  headerButton: {
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  headerButtonText: {
    fontSize: 20,
    marginBottom: 2,
  },
  headerButtonLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
});

export default AppNavigator;