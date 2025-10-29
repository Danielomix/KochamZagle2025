import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Alert } from 'react-native';
import firebaseService, { FirebaseAuthTypes } from '../services/firebase';
import { User, UserRole, UserCreateData } from '../models';

// Auth Context Types
interface AuthContextType {
  // State
  user: User | null;
  firebaseUser: FirebaseAuthTypes.User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  // Actions
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, userData: UserCreateData) => Promise<void>;
  signOut: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
  
  // Role-based access
  hasRole: (role: UserRole) => boolean;
  hasAccess: (accessType: 'practical' | 'theory') => boolean;
  isAdmin: boolean;
  isInstructor: boolean;
  isClient: boolean;
}

// Create Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hook to use Auth Context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// AuthProvider Props
interface AuthProviderProps {
  children: ReactNode;
}

// AuthProvider Component
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state listener
  useEffect(() => {
    const unsubscribe = firebaseService.onAuthStateChanged(async (fbUser) => {
      setFirebaseUser(fbUser);
      
      if (fbUser) {
        try {
          // Fetch user data from Firestore
          const userData = await fetchUserData(fbUser.uid);
          setUser(userData);
        } catch (error) {
          console.error('Error fetching user data:', error);
          // If user doesn't exist in Firestore, create a basic profile
          await createUserProfile(fbUser);
        }
      } else {
        setUser(null);
      }
      
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  // Fetch user data from Firestore
  const fetchUserData = async (uid: string): Promise<User> => {
    const userDoc = await firebaseService.getUserDocument(uid);

    if (!userDoc.exists) {
      throw new Error('User document not found');
    }

    const userData = userDoc.data();
    return {
      uid,
      email: userData?.email || '',
      name: userData?.name || '',
      role: userData?.role || 'client',
      hasPracticalAccess: userData?.hasPracticalAccess || false,
      hasTheoryAccess: userData?.hasTheoryAccess || false,
      preferences: userData?.preferences || {
        notifications: true,
        weatherAlerts: true,
      },
      sailingExperience: userData?.sailingExperience || 'beginner',
      createdAt: userData?.createdAt?.toDate() || new Date(),
      updatedAt: userData?.updatedAt?.toDate() || new Date(),
    } as User;
  };

  // Create user profile in Firestore
  const createUserProfile = async (fbUser: FirebaseAuthTypes.User): Promise<void> => {
    const userData: Omit<User, 'uid'> = {
      email: fbUser.email || '',
      name: fbUser.displayName || '',
      role: 'client',
      hasPracticalAccess: false,
      hasTheoryAccess: false,
      preferences: {
        notifications: true,
        weatherAlerts: true,
      },
      sailingExperience: 'beginner',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await firebaseService.setUserDocument(fbUser.uid, userData);

    const newUser: User = { uid: fbUser.uid, ...userData };
    setUser(newUser);
  };

  // Google Sign-In
  const signInWithGoogle = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await firebaseService.signInWithGoogle();
      // Auth state change will be handled by the listener
    } catch (error) {
      console.error('Google sign-in error:', error);
      Alert.alert('Błąd logowania', 'Nie udało się zalogować przez Google. Spróbuj ponownie.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Email/Password Sign-In
  const signInWithEmail = async (email: string, password: string): Promise<void> => {
    try {
      setIsLoading(true);
      await firebaseService.signInWithEmail(email, password);
      // Auth state change will be handled by the listener
    } catch (error) {
      console.error('Email sign-in error:', error);
      Alert.alert('Błąd logowania', 'Nieprawidłowy email lub hasło.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Sign Up
  const signUp = async (email: string, password: string, userData: UserCreateData): Promise<void> => {
    try {
      setIsLoading(true);
      const result = await firebaseService.registerWithEmail(email, password);
      
      // Create user profile in Firestore
      const newUserData: Omit<User, 'uid'> = {
        email: userData.email,
        name: userData.name,
        role: userData.role || 'client',
        hasPracticalAccess: userData.hasPracticalAccess || false,
        hasTheoryAccess: userData.hasTheoryAccess || false,
        preferences: userData.preferences || {
          notifications: true,
          weatherAlerts: true,
        },
        sailingExperience: userData.sailingExperience || 'beginner',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await firebaseService.setUserDocument(result.user.uid, newUserData);

      // Auth state change will be handled by the listener
    } catch (error) {
      console.error('Sign-up error:', error);
      Alert.alert('Błąd rejestracji', 'Nie udało się utworzyć konta. Spróbuj ponownie.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Sign Out
  const signOut = async (): Promise<void> => {
    try {
      await firebaseService.signOut();
      setUser(null);
      setFirebaseUser(null);
    } catch (error) {
      console.error('Sign-out error:', error);
      Alert.alert('Błąd wylogowania', 'Nie udało się wylogować.');
      throw error;
    }
  };

  // Update user profile
  const updateUserProfile = async (updates: Partial<User>): Promise<void> => {
    if (!user) return;

    try {
      const updatedData = {
        ...updates,
        updatedAt: new Date(),
      };

      await firebaseService.updateUserDocument(user.uid, updatedData);

      setUser(prev => prev ? { ...prev, ...updatedData } : null);
    } catch (error) {
      console.error('Update profile error:', error);
      Alert.alert('Błąd aktualizacji', 'Nie udało się zaktualizować profilu.');
      throw error;
    }
  };

  // Role-based access helpers
  const hasRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  const hasAccess = (accessType: 'practical' | 'theory'): boolean => {
    if (!user) return false;
    
    if (user.role === 'admin') return true;
    
    return accessType === 'practical' 
      ? user.hasPracticalAccess 
      : user.hasTheoryAccess;
  };

  const isAdmin = user?.role === 'admin';
  const isInstructor = user?.role === 'instructor';
  const isClient = user?.role === 'client';
  const isAuthenticated = !!user && !!firebaseUser;

  const value: AuthContextType = {
    // State
    user,
    firebaseUser,
    isLoading,
    isAuthenticated,
    
    // Actions
    signInWithGoogle,
    signInWithEmail,
    signUp,
    signOut,
    updateUserProfile,
    
    // Role-based access
    hasRole,
    hasAccess,
    isAdmin,
    isInstructor,
    isClient,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;