import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthService {
  constructor() {
    this.user = null;
    this.isInitialized = false;
  }

  // Initialize auth by checking AsyncStorage
  async initializeAuth() {
    try {
      const userJson = await AsyncStorage.getItem('user');
      this.user = userJson ? JSON.parse(userJson) : null;
      this.isInitialized = true;
      return this.user;
    } catch (error) {
      console.error('Error initializing auth:', error);
      this.isInitialized = true;
      return null;
    }
  }

  // Get current user
  getCurrentUser() {
    return this.user;
  }

  // Register with email and password (simulated)
  async register(email, password, additionalData = {}) {
    try {
      // Sprawdź czy użytkownik już istnieje
      const existingUsers = await this.getStoredUsers();
      if (existingUsers.find(u => u.email === email)) {
        throw new Error('auth/email-already-in-use');
      }

      // Utwórz nowego użytkownika
      const newUser = {
        uid: Date.now().toString(), // Prosty UID
        email: email,
        emailVerified: false,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
        ...additionalData
      };

      // Zapisz użytkownika
      const users = [...existingUsers, newUser];
      await AsyncStorage.setItem('users', JSON.stringify(users));
      await AsyncStorage.setItem('userPasswords', JSON.stringify({
        ...await this.getStoredPasswords(),
        [newUser.uid]: password
      }));

      // Zaloguj użytkownika
      this.user = newUser;
      await AsyncStorage.setItem('user', JSON.stringify(newUser));

      return { user: newUser };
    } catch (error) {
      throw this.mapError(error);
    }
  }

  // Sign in with email and password
  async signIn(email, password) {
    try {
      const users = await this.getStoredUsers();
      const user = users.find(u => u.email === email);
      
      if (!user) {
        throw new Error('auth/user-not-found');
      }

      const passwords = await this.getStoredPasswords();
      if (passwords[user.uid] !== password) {
        throw new Error('auth/wrong-password');
      }

      // Zaktualizuj czas ostatniego logowania
      user.lastLoginAt = new Date().toISOString();
      const updatedUsers = users.map(u => u.uid === user.uid ? user : u);
      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));

      // Zaloguj użytkownika
      this.user = user;
      await AsyncStorage.setItem('user', JSON.stringify(user));

      return { user };
    } catch (error) {
      throw this.mapError(error);
    }
  }

  // Sign out
  async signOut() {
    try {
      this.user = null;
      await AsyncStorage.removeItem('user');
      return true;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  // Reset password (simulated)
  async sendPasswordResetEmail(email) {
    try {
      const users = await this.getStoredUsers();
      const user = users.find(u => u.email === email);
      
      if (!user) {
        throw new Error('auth/user-not-found');
      }

      // W prawdziwej aplikacji wysłałbyś email
      console.log(`Reset hasła wysłany na: ${email}`);
      return true;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  // Helper methods
  async getStoredUsers() {
    try {
      const usersJson = await AsyncStorage.getItem('users');
      return usersJson ? JSON.parse(usersJson) : [];
    } catch (error) {
      return [];
    }
  }

  async getStoredPasswords() {
    try {
      const passwordsJson = await AsyncStorage.getItem('userPasswords');
      return passwordsJson ? JSON.parse(passwordsJson) : {};
    } catch (error) {
      return {};
    }
  }

  // Map errors to Firebase-like format for compatibility
  mapError(error) {
    const errorCode = error.message || error.code || 'unknown';
    
    const errorMap = {
      'auth/email-already-in-use': 'Konto z tym adresem email już istnieje',
      'auth/invalid-email': 'Niepoprawny format adresu email',
      'auth/user-not-found': 'Nie znaleziono użytkownika o podanym adresie email',
      'auth/wrong-password': 'Niepoprawne hasło',
      'auth/weak-password': 'Hasło jest zbyt słabe',
      'auth/too-many-requests': 'Zbyt wiele prób logowania. Spróbuj ponownie później',
      'auth/network-request-failed': 'Błąd połączenia sieciowego',
    };

    return {
      code: errorCode,
      message: errorMap[errorCode] || 'Wystąpił nieoczekiwany błąd podczas uwierzytelniania'
    };
  }

  // Validate email format
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Validate password strength
  validatePassword(password) {
    const minLength = 6;
    
    if (!password || password.length < minLength) {
      return {
        isValid: false,
        message: `Hasło musi mieć co najmniej ${minLength} znaków`
      };
    }
    
    // Dodaj więcej walidacji jeśli potrzebne
    const hasNumber = /\d/.test(password);
    const hasLetter = /[a-zA-Z]/.test(password);
    
    if (!hasNumber || !hasLetter) {
      return {
        isValid: false,
        message: 'Hasło musi zawierać co najmniej jedną literę i jedną cyfrę'
      };
    }
    
    return {
      isValid: true,
      message: 'Hasło jest prawidłowe'
    };
  }

  // Get user profile
  async getUserProfile() {
    if (!this.user) {
      throw new Error('auth/no-current-user');
    }
    return this.user;
  }

  // Update user profile
  async updateUserProfile(updates) {
    if (!this.user) {
      throw new Error('auth/no-current-user');
    }

    try {
      const updatedUser = { ...this.user, ...updates };
      const users = await this.getStoredUsers();
      const updatedUsers = users.map(u => u.uid === this.user.uid ? updatedUser : u);
      
      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      
      this.user = updatedUser;
      return updatedUser;
    } catch (error) {
      throw this.mapError(error);
    }
  }

  // Check if user is logged in
  isLoggedIn() {
    return !!this.user;
  }

  // Delete user account
  async deleteAccount() {
    if (!this.user) {
      throw new Error('auth/no-current-user');
    }

    try {
      const users = await this.getStoredUsers();
      const passwords = await this.getStoredPasswords();
      
      // Usuń użytkownika z listy
      const filteredUsers = users.filter(u => u.uid !== this.user.uid);
      delete passwords[this.user.uid];
      
      await AsyncStorage.setItem('users', JSON.stringify(filteredUsers));
      await AsyncStorage.setItem('userPasswords', JSON.stringify(passwords));
      await AsyncStorage.removeItem('user');
      
      this.user = null;
      return true;
    } catch (error) {
      throw this.mapError(error);
    }
  }
}

const authService = new AuthService();
export default authService;

