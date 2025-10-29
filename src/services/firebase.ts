import auth, { FirebaseAuthTypes, onAuthStateChanged, getAuth } from '@react-native-firebase/auth';
import firestore, { FirebaseFirestoreTypes, doc, getDoc, setDoc, updateDoc, collection, getFirestore } from '@react-native-firebase/firestore';
import { getApp } from '@react-native-firebase/app';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

// Firebase configuration type
interface FirebaseConfig {
  webClientId: string;
  offlineAccess: boolean;
}

// Google Sign-In configuration
const googleSignInConfig = {
  webClientId: '825265794487-vefg68pe5iv1osblptic40c94jff13lh.apps.googleusercontent.com',
  offlineAccess: true,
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
      if (!googleSignInConfig.webClientId) {
        console.log('Google Sign-In not configured - missing webClientId');
        return;
      }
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

      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      
      // Get the users ID token
      const userInfo = await GoogleSignin.signIn();
      
      if (!userInfo.data?.idToken) {
        throw new Error('No ID token found');
      }

      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(userInfo.data.idToken);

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
      const userDocRef = doc(this._firestore, 'users', uid);
      await setDoc(userDocRef, userData);
    } catch (error) {
      console.error('Set User Document error:', error);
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
}

// Export singleton instance
const firebaseService = new FirebaseService();
export default firebaseService;

// Export types for other files
export { FirebaseAuthTypes, FirebaseFirestoreTypes };