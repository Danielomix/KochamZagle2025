import auth, { FirebaseAuthTypes, onAuthStateChanged, getAuth } from '@react-native-firebase/auth';
import firestore, { FirebaseFirestoreTypes, doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, getFirestore } from '@react-native-firebase/firestore';
import { getApp } from '@react-native-firebase/app';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

// Firebase configuration type
interface FirebaseConfig {
  webClientId: string;
  offlineAccess: boolean;
}

// Google Sign-In configuration - simple iOS-only config
const googleSignInConfig = {
  // offlineAccess: false, // Disable offline access for now
};

class FirebaseService {
  private _auth: FirebaseAuthTypes.Module;
  private _firestore: FirebaseFirestoreTypes.Module;
  private isGoogleConfigured = false;

  constructor() {
    const app = getApp();
    this._auth = getAuth(app);
    this._firestore = getFirestore(app);
    this.configureGoogleSignIn();
    console.log('Firebase services initialized with modular API');
  }

  private configureGoogleSignIn(): void {
    try {
      GoogleSignin.configure(googleSignInConfig);
      this.isGoogleConfigured = true;
      console.log('Google Sign-In configured successfully');
    } catch (error) {
      console.error('Google Sign-In configuration error:', error);
    }
  }

  // Auth methods
  get auth(): FirebaseAuthTypes.Module {
    return this._auth;
  }

  // Firestore methods
  get firestore(): FirebaseFirestoreTypes.Module {
    return this._firestore;
  }

  // Google Sign-In
  async signInWithGoogle(): Promise<FirebaseAuthTypes.UserCredential> {
    try {
      if (!this.isGoogleConfigured) {
        throw new Error('Google Sign-In nie jest skonfigurowany. Dodaj SHA-1 fingerprint do Firebase Console i skonfiguruj Google Authentication.');
      }

      console.log('Starting Google Sign-In process...');
      
      // Try to sign out any existing session first
      try {
        await GoogleSignin.signOut();
        console.log('Signed out from any existing Google session');
      } catch (error) {
        console.log('Sign out check failed (probably no existing session):', error);
      }
      
      // Check if your device supports Google Play (Android only)
      try {
        await GoogleSignin.hasPlayServices({ 
          showPlayServicesUpdateDialog: true
        });
        console.log('Google Play Services are available');
      } catch (error) {
        console.log('Google Play Services check failed (probably iOS):', error);
        // On iOS, this is expected to fail, continue anyway
      }
      
      console.log('Attempting Google Sign-In...');
      
      // Get the users ID token with retry mechanism
      let userInfo;
      let retryCount = 0;
      const maxRetries = 3;
      
      while (retryCount < maxRetries) {
        try {
          userInfo = await GoogleSignin.signIn();
          console.log('Google Sign-In userInfo success:', userInfo.data?.user?.email);
          break;
        } catch (error: any) {
          retryCount++;
          console.log(`Google Sign-In attempt ${retryCount} failed:`, error);
          
          if (retryCount >= maxRetries) {
            if (error.code === 'NETWORK_ERROR' || error.message?.includes('network')) {
              throw new Error('Błąd połączenia sieciowego. Sprawdź połączenie z internetem i spróbuj ponownie.');
            } else if (error.code === 'SIGN_IN_CANCELLED') {
              throw new Error('Logowanie zostało anulowane.');
            } else {
              throw error;
            }
          }
          
          // Wait 1 second before retry
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
      
      if (!userInfo || !userInfo.data?.idToken) {
        console.error('No ID token found in userInfo:', userInfo);
        throw new Error('Nie udało się uzyskać tokenu autoryzacyjnego Google');
      }

      console.log('Creating Google credential...');
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(userInfo.data.idToken);

      console.log('Signing in with Firebase...');
      // Sign-in the user with the credential
      const result = await this._auth.signInWithCredential(googleCredential);
      console.log('Google Sign-In successful:', result.user.email);
      return result;
    } catch (error) {
      console.error('Google Sign-In error:', error);
      throw error;
    }
  }

  // Email/Password Sign-In
  async signInWithEmail(email: string, password: string): Promise<FirebaseAuthTypes.UserCredential> {
    try {
      return await this._auth.signInWithEmailAndPassword(email, password);
    } catch (error) {
      console.error('Email Sign-In error:', error);
      throw error;
    }
  }

  // Email/Password Registration
  async registerWithEmail(email: string, password: string): Promise<FirebaseAuthTypes.UserCredential> {
    try {
      return await this._auth.createUserWithEmailAndPassword(email, password);
    } catch (error) {
      console.error('Email Registration error:', error);
      throw error;
    }
  }

  // Sign Out
  async signOut(): Promise<void> {
    try {
      // Try to sign out from Google only if user is signed in with Google
      if (this.isGoogleConfigured) {
        try {
          await GoogleSignin.signOut();
        } catch (googleError) {
          console.log('Google Sign-Out not needed or failed:', googleError);
          // Continue with Firebase sign out even if Google sign out fails
        }
      }
      await this._auth.signOut();
      console.log('User signed out successfully');
    } catch (error) {
      console.error('Sign Out error:', error);
      throw error;
    }
  }

  // Get Current User
  getCurrentUser(): FirebaseAuthTypes.User | null {
    return this._auth.currentUser;
  }

  // Auth State Change Listener (modern API)
  onAuthStateChanged(callback: (user: FirebaseAuthTypes.User | null) => void): () => void {
    return onAuthStateChanged(this._auth, callback);
  }

  // Password Reset
  async sendPasswordResetEmail(email: string): Promise<void> {
    try {
      await this._auth.sendPasswordResetEmail(email);
    } catch (error) {
      console.error('Password Reset error:', error);
      throw error;
    }
  }

  // Firestore User Management (deprecated - use setUserDocument)
  async createUserDocument(uid: string, userData: any): Promise<void> {
    return this.setUserDocument(uid, {
      ...userData,
      createdAt: firestore.FieldValue.serverTimestamp(),
      updatedAt: firestore.FieldValue.serverTimestamp(),
    });
  }

  // Modern modular API methods for Firebase v22+
  async getUserDocument(uid: string) {
    try {
      const userDocRef = doc(this._firestore, 'users', uid);
      const userDoc = await getDoc(userDocRef);
      return userDoc;
    } catch (error) {
      console.error('Get User Document error:', error);
      throw error;
    }
  }

  async setUserDocument(uid: string, userData: any) {
    try {
      console.log('Setting user document for UID:', uid, 'with data:', userData);
      const userDocRef = doc(this._firestore, 'users', uid);
      
      // Convert Date objects to Firestore Timestamps
      const firestoreData = {
        ...userData,
        createdAt: userData.createdAt ? firestore.Timestamp.fromDate(userData.createdAt) : firestore.FieldValue.serverTimestamp(),
        updatedAt: userData.updatedAt ? firestore.Timestamp.fromDate(userData.updatedAt) : firestore.FieldValue.serverTimestamp(),
      };
      
      console.log('Firestore data prepared:', firestoreData);
      console.log('About to save to Firestore collection: users, doc:', uid);
      
      await setDoc(userDocRef, firestoreData);
      console.log('User document created successfully for:', uid);
      
      // Verify the document was created
      console.log('Verifying document creation...');
      const verifyDoc = await getDoc(userDocRef);
      if (verifyDoc.exists()) {
        console.log('✅ Document verification SUCCESS - document exists in Firestore');
        console.log('Document data:', verifyDoc.data());
      } else {
        console.error('❌ Document verification FAILED - document not found after creation');
      }
      
    } catch (error) {
      console.error('Set User Document error:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      throw error;
    }
  }

  async updateUserDocument(uid: string, updates: any) {
    try {
      const userDocRef = doc(this._firestore, 'users', uid);
      await updateDoc(userDocRef, {
        ...updates,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
    } catch (error) {
      console.error('Update User Document (modular) error:', error);
      throw error;
    }
  }

  // Admin statistics methods
  async getAllUsers() {
    try {
      const usersCollection = collection(this._firestore, 'users');
      const snapshot = await getDocs(usersCollection);
      return snapshot.docs.map((doc: any) => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Get all users error:', error);
      throw error;
    }
  }

  async getUsersCount() {
    try {
      const usersCollection = collection(this._firestore, 'users');
      const snapshot = await getDocs(usersCollection);
      return snapshot.size;
    } catch (error) {
      console.error('Get users count error:', error);
      throw error;
    }
  }

  async getCoursesCount() {
    try {
      const coursesCollection = collection(this._firestore, 'courses');
      const snapshot = await getDocs(coursesCollection);
      return snapshot.size;
    } catch (error) {
      console.error('Get courses count error:', error);
      return 0; // Return 0 if collection doesn't exist yet
    }
  }

  async getReservationsCount() {
    try {
      const reservationsCollection = collection(this._firestore, 'reservations');
      const snapshot = await getDocs(reservationsCollection);
      return snapshot.size;
    } catch (error) {
      console.error('Get reservations count error:', error);
      return 0; // Return 0 if collection doesn't exist yet
    }
  }

  async getStatistics() {
    try {
      const [usersCount, coursesCount, reservationsCount] = await Promise.all([
        this.getUsersCount(),
        this.getCoursesCount(),
        this.getReservationsCount()
      ]);

      return {
        usersCount,
        coursesCount,
        reservationsCount,
        completedTests: 0 // TODO: Implement when tests collection exists
      };
    } catch (error) {
      console.error('Get statistics error:', error);
      throw error;
    }
  }

  // Training Sessions Management
  async createTrainingSession(trainingData: any): Promise<void> {
    try {
      const trainingRef = doc(collection(this._firestore, 'trainingSessions'));
      await setDoc(trainingRef, {
        ...trainingData,
        id: trainingRef.id,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log('Training session created:', trainingRef.id);
    } catch (error) {
      console.error('Create training session error:', error);
      throw error;
    }
  }

  async getTrainingSessionsByDateRange(startDate: Date, endDate: Date): Promise<any[]> {
    try {
      const trainingsRef = collection(this._firestore, 'trainingSessions');
      const snapshot = await getDocs(trainingsRef);
      
      const trainings: any[] = [];
      snapshot.forEach((docSnapshot: any) => {
        const data = docSnapshot.data();
        const trainingDate = data.date.toDate();
        
        if (trainingDate >= startDate && trainingDate <= endDate) {
          trainings.push({
            id: docSnapshot.id,
            ...data,
            date: trainingDate
          });
        }
      });
      
      return trainings.sort((a, b) => a.date.getTime() - b.date.getTime());
    } catch (error) {
      console.error('Get trainings by date range error:', error);
      throw error;
    }
  }

  async getTrainingSessionsByDate(date: Date): Promise<any[]> {
    try {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      
      return await this.getTrainingSessionsByDateRange(startOfDay, endOfDay);
    } catch (error) {
      console.error('Get trainings by date error:', error);
      throw error;
    }
  }

  async updateTrainingSession(sessionId: string, updateData: Partial<any>): Promise<void> {
    try {
      const sessionRef = doc(this._firestore, 'trainingSessions', sessionId);
      await updateDoc(sessionRef, {
        ...updateData,
        updatedAt: new Date()
      });
      console.log('Training session updated:', sessionId);
    } catch (error) {
      console.error('Update training session error:', error);
      throw error;
    }
  }

  async enrollParticipant(sessionId: string, userId: string): Promise<void> {
    try {
      const sessionRef = doc(this._firestore, 'trainingSessions', sessionId);
      const sessionDoc = await getDoc(sessionRef);
      
      if (sessionDoc.exists()) {
        const sessionData = sessionDoc.data();
        if (sessionData) {
          const currentParticipants = sessionData.enrolledParticipants || [];
          
          if (!currentParticipants.includes(userId)) {
            const updatedParticipants = [...currentParticipants, userId];
            await updateDoc(sessionRef, {
              enrolledParticipants: updatedParticipants,
              updatedAt: new Date()
            });
            console.log('Participant enrolled:', userId, 'to session:', sessionId);
          }
        }
      }
    } catch (error) {
      console.error('Enroll participant error:', error);
      throw error;
    }
  }

  async removeParticipant(sessionId: string, userId: string): Promise<void> {
    try {
      const sessionRef = doc(this._firestore, 'trainingSessions', sessionId);
      const sessionDoc = await getDoc(sessionRef);
      
      if (sessionDoc.exists()) {
        const sessionData = sessionDoc.data();
        if (sessionData) {
          const currentParticipants = sessionData.enrolledParticipants || [];
          const updatedParticipants = currentParticipants.filter((id: string) => id !== userId);
          
          await updateDoc(sessionRef, {
            enrolledParticipants: updatedParticipants,
            updatedAt: new Date()
          });
          console.log('Participant removed:', userId, 'from session:', sessionId);
        }
      }
    } catch (error) {
      console.error('Remove participant error:', error);
      throw error;
    }
  }

  async getTrainingStats(): Promise<any> {
    try {
      const trainingsRef = collection(this._firestore, 'trainingSessions');
      const snapshot = await getDocs(trainingsRef);
      
      const now = new Date();
      let totalSessions = 0;
      let completedSessions = 0;
      let scheduledSessions = 0;
      let totalParticipants = 0;
      
      snapshot.forEach((docSnapshot: any) => {
        const data = docSnapshot.data();
        const trainingDate = data.date.toDate();
        
        totalSessions++;
        totalParticipants += (data.enrolledParticipants || []).length;
        
        if (data.status === 'completed') {
          completedSessions++;
        } else if (trainingDate > now) {
          scheduledSessions++;
        }
      });
      
      return {
        totalSessions,
        completedSessions,
        scheduledSessions,
        totalParticipants,
        averageAttendance: totalSessions > 0 ? (totalParticipants / totalSessions) : 0
      };
    } catch (error) {
      console.error('Get training stats error:', error);
      throw error;
    }
  }

  // ===== TRAINING/COURSE MANAGEMENT =====
  
  // Create a new training session
  async createTraining(trainingData: Omit<any, 'id'>): Promise<string> {
    try {
      const trainingsRef = collection(this._firestore, 'trainings');
      const docRef = doc(trainingsRef);
      
      const training = {
        ...trainingData,
        id: docRef.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      await setDoc(docRef, training);
      console.log('Training created successfully:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('Create training error:', error);
      throw error;
    }
  }

  // Get all trainings
  async getTrainings(): Promise<any[]> {
    try {
      const trainingsRef = collection(this._firestore, 'trainings');
      const snapshot = await getDocs(trainingsRef);
      
      const trainings: any[] = [];
      snapshot.forEach((doc: any) => {
        const data = doc.data();
        trainings.push({
          id: doc.id,
          ...data,
          startTime: data.startTime?.toDate?.() || data.startTime,
          endTime: data.endTime?.toDate?.() || data.endTime,
          createdAt: data.createdAt?.toDate?.() || data.createdAt,
          updatedAt: data.updatedAt?.toDate?.() || data.updatedAt,
        });
      });
      
      console.log(`Retrieved ${trainings.length} trainings`);
      return trainings;
    } catch (error) {
      console.error('Get trainings error:', error);
      throw error;
    }
  }

  // Update training
  async updateTraining(trainingId: string, updates: Partial<any>): Promise<void> {
    try {
      const trainingRef = doc(this._firestore, 'trainings', trainingId);
      await updateDoc(trainingRef, {
        ...updates,
        updatedAt: new Date(),
      });
      console.log('Training updated successfully:', trainingId);
    } catch (error) {
      console.error('Update training error:', error);
      throw error;
    }
  }

  // Delete training
  async deleteTraining(trainingId: string): Promise<void> {
    try {
      const trainingRef = doc(this._firestore, 'trainings', trainingId);
      await this._firestore.doc(`trainings/${trainingId}`).delete();
      console.log('Training deleted successfully:', trainingId);
    } catch (error) {
      console.error('Delete training error:', error);
      throw error;
    }
  }

  // ===== BOOKING MANAGEMENT =====
  
  // Register user for training
  async registerForTraining(trainingId: string, userId: string): Promise<void> {
    try {
      const trainingRef = doc(this._firestore, 'trainings', trainingId);
      const trainingDoc = await getDoc(trainingRef);
      
      if (!trainingDoc.exists()) {
        throw new Error('Szkolenie nie istnieje');
      }
      
      const trainingData = trainingDoc.data();
      const currentParticipants = trainingData?.registeredParticipants || [];
      
      if (currentParticipants.includes(userId)) {
        throw new Error('Jesteś już zapisany na to szkolenie');
      }
      
      if (currentParticipants.length >= trainingData?.maxParticipants) {
        throw new Error('Brak dostępnych miejsc');
      }
      
      await updateDoc(trainingRef, {
        registeredParticipants: [...currentParticipants, userId],
        updatedAt: new Date(),
      });
      
      // Create booking record
      await this.createBookingRecord(trainingId, userId, 'registered');
      
      console.log('User registered for training successfully');
    } catch (error) {
      console.error('Register for training error:', error);
      throw error;
    }
  }

  // Cancel registration for training
  async cancelTrainingRegistration(trainingId: string, userId: string): Promise<void> {
    try {
      const trainingRef = doc(this._firestore, 'trainings', trainingId);
      const trainingDoc = await getDoc(trainingRef);
      
      if (!trainingDoc.exists()) {
        throw new Error('Szkolenie nie istnieje');
      }
      
      const trainingData = trainingDoc.data();
      const currentParticipants = trainingData?.registeredParticipants || [];
      
      if (!currentParticipants.includes(userId)) {
        throw new Error('Nie jesteś zapisany na to szkolenie');
      }
      
      const updatedParticipants = currentParticipants.filter((id: string) => id !== userId);
      
      await updateDoc(trainingRef, {
        registeredParticipants: updatedParticipants,
        updatedAt: new Date(),
      });
      
      // Update booking record
      await this.updateBookingStatus(trainingId, userId, 'cancelled');
      
      console.log('Training registration cancelled successfully');
    } catch (error) {
      console.error('Cancel training registration error:', error);
      throw error;
    }
  }

  // Create booking record for tracking
  async createBookingRecord(trainingId: string, userId: string, status: string): Promise<void> {
    try {
      const bookingsRef = collection(this._firestore, 'bookings');
      const docRef = doc(bookingsRef);
      
      const booking = {
        id: docRef.id,
        trainingId,
        userId,
        status, // 'registered', 'confirmed', 'cancelled', 'completed'
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      await setDoc(docRef, booking);
      console.log('Booking record created:', docRef.id);
    } catch (error) {
      console.error('Create booking record error:', error);
      throw error;
    }
  }

  // Update booking status
  async updateBookingStatus(trainingId: string, userId: string, status: string): Promise<void> {
    try {
      const bookingsRef = collection(this._firestore, 'bookings');
      const snapshot = await getDocs(bookingsRef);
      
      let bookingId = null;
      snapshot.forEach((doc: any) => {
        const data = doc.data();
        if (data.trainingId === trainingId && data.userId === userId) {
          bookingId = doc.id;
        }
      });
      
      if (bookingId) {
        const bookingRef = doc(this._firestore, 'bookings', bookingId);
        await updateDoc(bookingRef, {
          status,
          updatedAt: new Date(),
        });
        console.log('Booking status updated:', bookingId, status);
      }
    } catch (error) {
      console.error('Update booking status error:', error);
      throw error;
    }
  }

  // Get user's bookings
  async getUserBookings(userId: string): Promise<any[]> {
    try {
      const bookingsRef = collection(this._firestore, 'bookings');
      const snapshot = await getDocs(bookingsRef);
      
      const userBookings: any[] = [];
      snapshot.forEach((doc: any) => {
        const data = doc.data();
        if (data.userId === userId) {
          userBookings.push({
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate?.() || data.createdAt,
            updatedAt: data.updatedAt?.toDate?.() || data.updatedAt,
          });
        }
      });
      
      console.log(`Retrieved ${userBookings.length} bookings for user ${userId}`);
      return userBookings;
    } catch (error) {
      console.error('Get user bookings error:', error);
      throw error;
    }
  }

  // Confirm booking (admin function)
  async confirmBooking(trainingId: string, userId: string): Promise<void> {
    try {
      await this.updateBookingStatus(trainingId, userId, 'confirmed');
      console.log('Booking confirmed successfully');
    } catch (error) {
      console.error('Confirm booking error:', error);
      throw error;
    }
  }

  // ===== COURSE MANAGEMENT =====
  
  // Create a new course
  async createCourse(courseData: Omit<any, 'id'>): Promise<string> {
    try {
      const coursesRef = collection(this._firestore, 'courses');
      const docRef = doc(coursesRef);
      
      const course = {
        ...courseData,
        id: docRef.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      await setDoc(docRef, course);
      console.log('Course created successfully:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('Create course error:', error);
      throw error;
    }
  }

  // Get all courses
  async getCourses(): Promise<any[]> {
    try {
      const coursesRef = collection(this._firestore, 'courses');
      const snapshot = await getDocs(coursesRef);
      
      const courses: any[] = [];
      snapshot.forEach((doc: any) => {
        const data = doc.data();
        courses.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate?.() || data.createdAt,
          updatedAt: data.updatedAt?.toDate?.() || data.updatedAt,
        });
      });

      return courses;
    } catch (error) {
      console.error('Get courses error:', error);
      throw error;
    }
  }

  // Get course by ID
  async getCourseById(courseId: string): Promise<any | null> {
    try {
      const courseRef = doc(this._firestore, 'courses', courseId);
      const snapshot = await getDoc(courseRef);
      
      if (snapshot.exists()) {
        const data = snapshot.data();
        return {
          id: snapshot.id,
          ...data,
          createdAt: data?.createdAt?.toDate?.() || data?.createdAt,
          updatedAt: data?.updatedAt?.toDate?.() || data?.updatedAt,
        };
      }
      return null;
    } catch (error) {
      console.error('Get course by ID error:', error);
      throw error;
    }
  }

  // Update course
  async updateCourse(courseId: string, updates: Partial<any>): Promise<void> {
    try {
      const courseRef = doc(this._firestore, 'courses', courseId);
      await updateDoc(courseRef, {
        ...updates,
        updatedAt: new Date(),
      });
      console.log('Course updated successfully:', courseId);
    } catch (error) {
      console.error('Update course error:', error);
      throw error;
    }
  }

  // Delete course
  async deleteCourse(courseId: string): Promise<void> {
    try {
      const courseRef = doc(this._firestore, 'courses', courseId);
      await deleteDoc(courseRef);
      console.log('Course deleted successfully:', courseId);
    } catch (error) {
      console.error('Delete course error:', error);
      throw error;
    }
  }
}

// Export singleton instance
const firebaseService = new FirebaseService();
export default firebaseService;

// Export types for other files
export { FirebaseAuthTypes, FirebaseFirestoreTypes };