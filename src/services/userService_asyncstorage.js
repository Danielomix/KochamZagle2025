import AsyncStorage from '@react-native-async-storage/async-storage';
import authService from './authService_asyncstorage';

class UserService {
  constructor() {
    this.userData = null;
  }

  // Get user data for current user
  async getUserData() {
    const user = authService.getCurrentUser();
    if (!user) {
      throw new Error('Brak zalogowanego użytkownika');
    }

    try {
      const usersJson = await AsyncStorage.getItem('users');
      const users = usersJson ? JSON.parse(usersJson) : [];
      const userData = users.find(u => u.uid === user.uid);
      
      this.userData = userData;
      return userData;
    } catch (error) {
      console.error('Error getting user data:', error);
      throw new Error('Błąd podczas pobierania danych użytkownika');
    }
  }

  // Update user profile data
  async updateUserProfile(updates) {
    const user = authService.getCurrentUser();
    if (!user) {
      throw new Error('Brak zalogowanego użytkownika');
    }

    try {
      const usersJson = await AsyncStorage.getItem('users');
      const users = usersJson ? JSON.parse(usersJson) : [];
      
      const userIndex = users.findIndex(u => u.uid === user.uid);
      if (userIndex === -1) {
        throw new Error('Nie znaleziono danych użytkownika');
      }

      // Update user data
      users[userIndex] = {
        ...users[userIndex],
        ...updates,
        updatedAt: new Date().toISOString()
      };

      await AsyncStorage.setItem('users', JSON.stringify(users));
      
      // Update auth service user object
      const updatedUser = users[userIndex];
      authService.user = updatedUser;
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      
      this.userData = updatedUser;
      return updatedUser;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw new Error('Błąd podczas aktualizacji profilu');
    }
  }

  // Save sailing preferences
  async saveSailingPreferences(preferences) {
    const updates = {
      sailingPreferences: {
        ...preferences,
        updatedAt: new Date().toISOString()
      }
    };
    
    return await this.updateUserProfile(updates);
  }

  // Get sailing preferences
  async getSailingPreferences() {
    const userData = await this.getUserData();
    return userData?.sailingPreferences || {};
  }

  // Save sailing statistics
  async saveSailingStats(stats) {
    const userData = await this.getUserData();
    const currentStats = userData?.sailingStats || {};
    
    const updates = {
      sailingStats: {
        ...currentStats,
        ...stats,
        updatedAt: new Date().toISOString()
      }
    };
    
    return await this.updateUserProfile(updates);
  }

  // Get sailing statistics
  async getSailingStats() {
    const userData = await this.getUserData();
    return userData?.sailingStats || {};
  }

  // Add sailing log entry
  async addSailingLog(logEntry) {
    const userData = await this.getUserData();
    const currentLogs = userData?.sailingLogs || [];
    
    const newLogEntry = {
      id: Date.now().toString(),
      ...logEntry,
      createdAt: new Date().toISOString()
    };
    
    const updates = {
      sailingLogs: [...currentLogs, newLogEntry]
    };
    
    await this.updateUserProfile(updates);
    return newLogEntry;
  }

  // Get sailing logs
  async getSailingLogs() {
    const userData = await this.getUserData();
    return userData?.sailingLogs || [];
  }

  // Delete sailing log entry
  async deleteSailingLog(logId) {
    const userData = await this.getUserData();
    const currentLogs = userData?.sailingLogs || [];
    
    const updates = {
      sailingLogs: currentLogs.filter(log => log.id !== logId)
    };
    
    return await this.updateUserProfile(updates);
  }

  // Update user settings
  async updateSettings(settings) {
    const userData = await this.getUserData();
    const currentSettings = userData?.settings || {};
    
    const updates = {
      settings: {
        ...currentSettings,
        ...settings,
        updatedAt: new Date().toISOString()
      }
    };
    
    return await this.updateUserProfile(updates);
  }

  // Get user settings
  async getSettings() {
    const userData = await this.getUserData();
    return userData?.settings || {
      language: 'pl',
      notifications: true,
      darkMode: false,
      units: 'metric'
    };
  }

  // Clear all user data (for logout)
  clearUserData() {
    this.userData = null;
  }

  // Get user's sailing experience level
  getSailingExperience() {
    if (!this.userData?.sailingPreferences) {
      return 'beginner';
    }
    
    const prefs = this.userData.sailingPreferences;
    return prefs.experienceLevel || 'beginner';
  }

  // Get user's favorite sailing locations
  getFavoriteLocations() {
    if (!this.userData?.sailingPreferences) {
      return [];
    }
    
    return this.userData.sailingPreferences.favoriteLocations || [];
  }

  // Add favorite sailing location
  async addFavoriteLocation(location) {
    const prefs = await this.getSailingPreferences();
    const currentLocations = prefs.favoriteLocations || [];
    
    if (!currentLocations.find(loc => loc.id === location.id)) {
      const updates = {
        sailingPreferences: {
          ...prefs,
          favoriteLocations: [...currentLocations, location],
          updatedAt: new Date().toISOString()
        }
      };
      
      return await this.updateUserProfile(updates);
    }
    
    return this.userData;
  }

  // Remove favorite sailing location
  async removeFavoriteLocation(locationId) {
    const prefs = await this.getSailingPreferences();
    const currentLocations = prefs.favoriteLocations || [];
    
    const updates = {
      sailingPreferences: {
        ...prefs,
        favoriteLocations: currentLocations.filter(loc => loc.id !== locationId),
        updatedAt: new Date().toISOString()
      }
    };
    
    return await this.updateUserProfile(updates);
  }

  // Get all users (for admin purposes or social features)
  async getAllUsers() {
    try {
      const usersJson = await AsyncStorage.getItem('users');
      return usersJson ? JSON.parse(usersJson) : [];
    } catch (error) {
      console.error('Error getting all users:', error);
      return [];
    }
  }

  // Search users by name or email
  async searchUsers(query) {
    const users = await this.getAllUsers();
    const lowerQuery = query.toLowerCase();
    
    return users.filter(user => 
      (user.name && user.name.toLowerCase().includes(lowerQuery)) ||
      (user.email && user.email.toLowerCase().includes(lowerQuery))
    );
  }

  // Calculate user's sailing statistics
  calculateStats() {
    if (!this.userData?.sailingLogs) {
      return {
        totalSails: 0,
        totalHours: 0,
        totalDistance: 0,
        favoriteLocation: null,
        averageWindSpeed: 0
      };
    }
    
    const logs = this.userData.sailingLogs;
    
    return {
      totalSails: logs.length,
      totalHours: logs.reduce((sum, log) => sum + (log.duration || 0), 0),
      totalDistance: logs.reduce((sum, log) => sum + (log.distance || 0), 0),
      favoriteLocation: this.getMostFrequentLocation(logs),
      averageWindSpeed: this.getAverageWindSpeed(logs)
    };
  }

  // Helper method to get most frequent sailing location
  getMostFrequentLocation(logs) {
    const locationCounts = {};
    
    logs.forEach(log => {
      if (log.location) {
        locationCounts[log.location] = (locationCounts[log.location] || 0) + 1;
      }
    });
    
    let mostFrequent = null;
    let maxCount = 0;
    
    Object.entries(locationCounts).forEach(([location, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostFrequent = location;
      }
    });
    
    return mostFrequent;
  }

  // Helper method to get average wind speed
  getAverageWindSpeed(logs) {
    const windSpeeds = logs
      .filter(log => log.windSpeed && log.windSpeed > 0)
      .map(log => log.windSpeed);
    
    if (windSpeeds.length === 0) return 0;
    
    return windSpeeds.reduce((sum, speed) => sum + speed, 0) / windSpeeds.length;
  }
}

const userService = new UserService();
export default userService;

