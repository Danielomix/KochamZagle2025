// Lazy loading Firebase modules to prevent initialization crashes
let auth = null;
let firestore = null;

const getAuth = () => {
  if (!auth) {
    auth = require('@react-native-firebase/auth').default;
  }
  return auth;
};

const getFirestore = () => {
  if (!firestore) {
    firestore = require('@react-native-firebase/firestore').default;
  }
  return firestore;
};

class AuthService {
  constructor() {
    this.user = null;
    this.isInitialized = false;
    this.unsubscribeAuth = null;
  }

  // Initialize auth by setting up Firebase auth state listener
  async initializeAuth() {
    return new Promise((resolve) => {
      this.unsubscribeAuth = getAuth().onAuthStateChanged((user) => {
        this.user = user;
        if (!this.isInitialized) {
          this.isInitialized = true;
          resolve(user);
        }
      });
    });
  }

  // Get current user
  getCurrentUser() {
    return this.user;
  }

  // Register with email and password
  async register(email, password, additionalData = {}) {
    try {
      if (!email || !password) {
        throw new Error('Email i hasło są wymagane');
      }

      const userCredential = await getAuth().createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;

      // Save additional user data to Firestore
      const userData = {
        email: user.email,
        uid: user.uid,
        displayName: additionalData.displayName || '',
        sailingPreferences: additionalData.sailingPreferences || {},
        createdAt: firestore.FieldValue.serverTimestamp(),
        ...additionalData
      };

      await getFirestore().collection('users').doc(user.uid).set(userData);

      this.user = user;
      return { 
        user: user,
        additionalData: userData
      };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  // Sign in with email and password
  async signIn(email, password) {
    try {
      if (!email || !password) {
        throw new Error('Email i hasło są wymagane');
      }

      const userCredential = await getAuth().signInWithEmailAndPassword(email, password);
      this.user = userCredential.user;
      
      return userCredential.user;
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  }

  // Sign out
  async signOut() {
    try {
      await getAuth().signOut();
      this.user = null;
      return true;
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  }

  // Send password reset email
  async sendPasswordResetEmail(email) {
    try {
      if (!email) {
        throw new Error('Email jest wymagany');
      }

      await getAuth().sendPasswordResetEmail(email);
      return true;
    } catch (error) {
      console.error('Password reset error:', error);
      throw error;
    }
  }

  // Update user profile
  async updateProfile(updates) {
    try {
      if (!this.user) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      // Update Firebase Auth profile
      if (updates.displayName !== undefined) {
        await this.user.updateProfile({ displayName: updates.displayName });
      }

      // Update Firestore user document
      await getFirestore().collection('users').doc(this.user.uid).update({
        ...updates,
        updatedAt: getFirestore().FieldValue.serverTimestamp()
      });

      return true;
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  }

  // Get user data from Firestore
  async getUserData() {
    try {
      if (!this.user) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const userDoc = await getFirestore().collection('users').doc(this.user.uid).get();
      
      if (userDoc.exists) {
        return userDoc.data();
      } else {
        return null;
      }
    } catch (error) {
      console.error('Get user data error:', error);
      throw error;
    }
  }

  // Update email
  async updateEmail(newEmail) {
    try {
      if (!this.user) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      await this.user.updateEmail(newEmail);
      
      // Update email in Firestore
      await getFirestore().collection('users').doc(this.user.uid).update({
        email: newEmail,
        updatedAt: getFirestore().FieldValue.serverTimestamp()
      });

      return true;
    } catch (error) {
      console.error('Email update error:', error);
      throw error;
    }
  }

  // Update password
  async updatePassword(newPassword) {
    try {
      if (!this.user) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      await this.user.updatePassword(newPassword);
      return true;
    } catch (error) {
      console.error('Password update error:', error);
      throw error;
    }
  }

  // Delete user account
  async deleteAccount() {
    try {
      if (!this.user) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const uid = this.user.uid;

      // Delete user data from Firestore
      await getFirestore().collection('users').doc(uid).delete();

      // Delete user account from Firebase Auth
      await this.user.delete();

      this.user = null;
      return true;
    } catch (error) {
      console.error('Account deletion error:', error);
      throw error;
    }
  }

  // Clean up listeners
  cleanup() {
    if (this.unsubscribeAuth) {
      this.unsubscribeAuth();
      this.unsubscribeAuth = null;
    }
  }
}

// Create and export a singleton instance
const authService = new AuthService();
export default authService;