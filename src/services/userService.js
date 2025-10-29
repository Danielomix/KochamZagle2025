// Lazy loading Firebase modules to prevent initialization crashes
let firestore = null;

const getFirestore = () => {
  if (!firestore) {
    firestore = require('@react-native-firebase/firestore').default;
  }
  return firestore;
};

import authService from './authService';

class UserService {
  constructor() {
    // Lazy load collections to ensure Firebase is initialized
    this._userCollection = null;
    this._sailingLogsCollection = null;
  }

  // Lazy getter for user collection
  get userCollection() {
    if (!this._userCollection) {
      this._userCollection = getFirestore().collection('users');
    }
    return this._userCollection;
  }

  // Lazy getter for sailing logs collection
  get sailingLogsCollection() {
    if (!this._sailingLogsCollection) {
      this._sailingLogsCollection = getFirestore().collection('sailingLogs');
    }
    return this._sailingLogsCollection;
  }

  // Get user profile data
  async getUserProfile() {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const userDoc = await this.userCollection.doc(currentUser.uid).get();
      
      if (userDoc.exists) {
        return userDoc.data();
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
    }
  }

  // Update user profile
  async updateUserProfile(updates) {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      await this.userCollection.doc(currentUser.uid).update({
        ...updates,
        updatedAt: getFirestore().FieldValue.serverTimestamp()
      });

      return true;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  // Add sailing preferences
  async updateSailingPreferences(preferences) {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      await this.userCollection.doc(currentUser.uid).update({
        sailingPreferences: preferences,
        updatedAt: getFirestore().FieldValue.serverTimestamp()
      });

      return true;
    } catch (error) {
      console.error('Error updating sailing preferences:', error);
      throw error;
    }
  }

  // Add sailing log entry
  async addSailingLog(logData) {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const logEntry = {
        userId: currentUser.uid,
        date: logData.date || new Date(),
        location: logData.location || '',
        weather: logData.weather || {},
        duration: logData.duration || 0, // minutes
        distance: logData.distance || 0, // nautical miles
        windConditions: logData.windConditions || '',
        notes: logData.notes || '',
        photos: logData.photos || [],
        rating: logData.rating || 0, // 1-5 stars
        createdAt: getFirestore().FieldValue.serverTimestamp(),
        ...logData
      };

      const docRef = await this.sailingLogsCollection.add(logEntry);
      return { id: docRef.id, ...logEntry };
    } catch (error) {
      console.error('Error adding sailing log:', error);
      throw error;
    }
  }

  // Get sailing logs for user
  async getSailingLogs(limit = 50, orderBy = 'date', order = 'desc') {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const query = this.sailingLogsCollection
        .where('userId', '==', currentUser.uid)
        .orderBy(orderBy, order)
        .limit(limit);

      const snapshot = await query.get();
      
      const logs = [];
      snapshot.forEach(doc => {
        logs.push({ id: doc.id, ...doc.data() });
      });

      return logs;
    } catch (error) {
      console.error('Error getting sailing logs:', error);
      throw error;
    }
  }

  // Update sailing log
  async updateSailingLog(logId, updates) {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      // Verify the log belongs to current user
      const logDoc = await this.sailingLogsCollection.doc(logId).get();
      if (!logDoc.exists || logDoc.data().userId !== currentUser.uid) {
        throw new Error('Log nie znaleziony lub brak uprawnień');
      }

      await this.sailingLogsCollection.doc(logId).update({
        ...updates,
        updatedAt: getFirestore().FieldValue.serverTimestamp()
      });

      return true;
    } catch (error) {
      console.error('Error updating sailing log:', error);
      throw error;
    }
  }

  // Delete sailing log
  async deleteSailingLog(logId) {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      // Verify the log belongs to current user
      const logDoc = await this.sailingLogsCollection.doc(logId).get();
      if (!logDoc.exists || logDoc.data().userId !== currentUser.uid) {
        throw new Error('Log nie znaleziony lub brak uprawnień');
      }

      await this.sailingLogsCollection.doc(logId).delete();
      return true;
    } catch (error) {
      console.error('Error deleting sailing log:', error);
      throw error;
    }
  }

  // Get sailing statistics
  async getSailingStatistics() {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const logs = await this.getSailingLogs(500); // Get up to 500 logs for stats

      const stats = {
        totalTrips: logs.length,
        totalDistance: 0,
        totalDuration: 0,
        averageRating: 0,
        favoriteLocation: '',
        bestMonth: '',
        yearlyStats: {},
        monthlyStats: {}
      };

      if (logs.length === 0) {
        return stats;
      }

      let totalRating = 0;
      let ratingCount = 0;
      const locationCounts = {};
      const monthCounts = {};
      const yearCounts = {};

      logs.forEach(log => {
        // Total distance and duration
        stats.totalDistance += log.distance || 0;
        stats.totalDuration += log.duration || 0;

        // Average rating
        if (log.rating && log.rating > 0) {
          totalRating += log.rating;
          ratingCount++;
        }

        // Location frequency
        if (log.location) {
          locationCounts[log.location] = (locationCounts[log.location] || 0) + 1;
        }

        // Monthly and yearly stats
        if (log.date) {
          const date = log.date.toDate ? log.date.toDate() : new Date(log.date);
          const month = date.getMonth();
          const year = date.getFullYear();
          const monthName = new Intl.DateTimeFormatter('pl', { month: 'long' }).format(date);

          monthCounts[monthName] = (monthCounts[monthName] || 0) + 1;
          
          if (!yearCounts[year]) {
            yearCounts[year] = { trips: 0, distance: 0, duration: 0 };
          }
          yearCounts[year].trips++;
          yearCounts[year].distance += log.distance || 0;
          yearCounts[year].duration += log.duration || 0;
        }
      });

      // Calculate averages and favorites
      stats.averageRating = ratingCount > 0 ? totalRating / ratingCount : 0;
      
      // Find favorite location
      let maxLocationCount = 0;
      Object.entries(locationCounts).forEach(([location, count]) => {
        if (count > maxLocationCount) {
          maxLocationCount = count;
          stats.favoriteLocation = location;
        }
      });

      // Find best month
      let maxMonthCount = 0;
      Object.entries(monthCounts).forEach(([month, count]) => {
        if (count > maxMonthCount) {
          maxMonthCount = count;
          stats.bestMonth = month;
        }
      });

      stats.yearlyStats = yearCounts;
      stats.monthlyStats = monthCounts;

      return stats;
    } catch (error) {
      console.error('Error getting sailing statistics:', error);
      throw error;
    }
  }

  // Add favorite location
  async addFavoriteLocation(location) {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const userDoc = await this.userCollection.doc(currentUser.uid).get();
      const userData = userDoc.data() || {};
      const favoriteLocations = userData.favoriteLocations || [];

      if (!favoriteLocations.includes(location)) {
        favoriteLocations.push(location);
        
        await this.userCollection.doc(currentUser.uid).update({
          favoriteLocations,
          updatedAt: getFirestore().FieldValue.serverTimestamp()
        });
      }

      return favoriteLocations;
    } catch (error) {
      console.error('Error adding favorite location:', error);
      throw error;
    }
  }

  // Remove favorite location
  async removeFavoriteLocation(location) {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        throw new Error('Użytkownik nie jest zalogowany');
      }

      const userDoc = await this.userCollection.doc(currentUser.uid).get();
      const userData = userDoc.data() || {};
      const favoriteLocations = userData.favoriteLocations || [];

      const updatedLocations = favoriteLocations.filter(loc => loc !== location);
      
      await this.userCollection.doc(currentUser.uid).update({
        favoriteLocations: updatedLocations,
        updatedAt: getFirestore().FieldValue.serverTimestamp()
      });

      return updatedLocations;
    } catch (error) {
      console.error('Error removing favorite location:', error);
      throw error;
    }
  }

  // Get favorite locations
  async getFavoriteLocations() {
    try {
      const userProfile = await this.getUserProfile();
      return userProfile?.favoriteLocations || [];
    } catch (error) {
      console.error('Error getting favorite locations:', error);
      throw error;
    }
  }
}

// Create and export a singleton instance
const userService = new UserService();
export default userService;