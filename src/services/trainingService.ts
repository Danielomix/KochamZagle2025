import { PracticalTraining } from '../models';
import firebaseService from './firebase';

class TrainingService {
  // Create initial training data in Firestore
  async initializeTrainings(): Promise<void> {
    try {
      console.log('Initializing training data...');
      
      const initialTrainings: Omit<PracticalTraining, 'id'>[] = [
        {
          title: 'Żeglowanie podstawowe',
          description: 'Podstawy żeglowania dla początkujących. Poznasz podstawy obsługi jachtu, bezpieczeństwa na wodzie i podstawowych manewrów.',
          type: 'practical',
          instructorId: 'inst1',
          instructorName: 'Jan Kowalski',
          startTime: new Date(2025, 10, 9, 10, 0), // 9 listopada 2025, 10:00
          endTime: new Date(2025, 10, 9, 13, 0),
          maxParticipants: 8,
          registeredParticipants: [],
          equipment: ['Jacht szkolny Sasanka 620', 'Kamizelki ratunkowe', 'Bosman'],
          weatherRequirements: 'Słonecznie, wiatr 3-4 B, fala do 0.5m',
          status: 'confirmed',
          location: 'Marina Gdynia',
          difficulty: 'beginner',
          price: 180
        },
        {
          title: 'Żeglowanie zaawansowane',
          description: 'Zaawansowane techniki żeglarskie dla doświadczonych. Manewry regatowe, taktyka wyścigowa, optymalizacja ustawień.',
          type: 'practical',
          instructorId: 'inst2',
          instructorName: 'Anna Nowak',
          startTime: new Date(2025, 10, 11, 14, 0), // 11 listopada 2025, 14:00
          endTime: new Date(2025, 10, 11, 18, 0),
          maxParticipants: 6,
          registeredParticipants: [],
          equipment: ['Jacht sportowy Maxus 22', 'GPS Chartplotter', 'Windex'],
          weatherRequirements: 'Wiatr 4-6 B, fala do 1m, dobra widoczność',
          status: 'confirmed',
          location: 'Marina Sopot',
          difficulty: 'advanced',
          price: 250
        },
        {
          title: 'Manewry portowe',
          description: 'Praktyka manewrów w porcie i przy nabrzeżu. Cumowanie, odbicie, manewry w ograniczonej przestrzeni.',
          type: 'practical',
          instructorId: 'inst1',
          instructorName: 'Jan Kowalski',
          startTime: new Date(2025, 10, 12, 9, 0), // 12 listopada 2025, 9:00
          endTime: new Date(2025, 10, 12, 12, 0),
          maxParticipants: 4,
          registeredParticipants: [],
          equipment: ['Jacht motorowy Antila 24', 'Boathook', 'Cumownice'],
          weatherRequirements: 'Bez ograniczeń pogodowych',
          status: 'confirmed',
          location: 'Marina Hel',
          difficulty: 'intermediate',
          price: 200
        },
        {
          title: 'Kurs podstawowy - weekend',
          description: 'Intensywny weekendowy kurs żeglarstwa. Teoria i praktyka w jednym pakiecie dla początkujących.',
          type: 'practical',
          instructorId: 'inst3',
          instructorName: 'Piotr Wiśniewski',
          startTime: new Date(2025, 10, 15, 10, 0), // 15 listopada 2025, 10:00
          endTime: new Date(2025, 10, 15, 16, 0),
          maxParticipants: 10,
          registeredParticipants: [],
          equipment: ['Jacht szkolny Yacht 760', 'Materiały szkoleniowe', 'Sprzęt ratunkowy'],
          weatherRequirements: 'Spokojne morze, wiatr 2-4 B',
          status: 'confirmed',
          location: 'Marina Gdynia',
          difficulty: 'beginner',
          price: 300
        },
        {
          title: 'Nocne żeglowanie',
          description: 'Szkolenie z technik żeglowania nocnego. Nawigacja, światła, procedury bezpieczeństwa.',
          type: 'practical',
          instructorId: 'inst2',
          instructorName: 'Anna Nowak',
          startTime: new Date(2025, 10, 16, 18, 0), // 16 listopada 2025, 18:00
          endTime: new Date(2025, 10, 16, 22, 0),
          maxParticipants: 6,
          registeredParticipants: [],
          equipment: ['Jacht z oświetleniem', 'GPS', 'Latarnie sygnałowe', 'Kompas'],
          weatherRequirements: 'Czysta noc, wiatr do 4 B, dobra widoczność',
          status: 'confirmed',
          location: 'Marina Sopot',
          difficulty: 'advanced',
          price: 280
        },
        {
          title: 'Ratownictwo wodne',
          description: 'Szkolenie z podstaw ratownictwa wodnego na jachcie. MOB, pierwsza pomoc, procedury alarmowe.',
          type: 'practical',
          instructorId: 'inst3',
          instructorName: 'Piotr Wiśniewski',
          startTime: new Date(2025, 10, 18, 13, 0), // 18 listopada 2025, 13:00
          endTime: new Date(2025, 10, 18, 17, 0),
          maxParticipants: 8,
          registeredParticipants: [],
          equipment: ['Koło ratunkowe', 'Linka ratunkowa', 'Apteczka', 'Radio VHF'],
          weatherRequirements: 'Wiatr do 3 B, spokojna woda',
          status: 'confirmed',
          location: 'Marina Gdynia',
          difficulty: 'intermediate',
          price: 220
        },
        {
          title: 'Regaty - wprowadzenie',
          description: 'Wprowadzenie do żeglarstwa regatowego. Zasady, taktyka, manewry startowe.',
          type: 'practical',
          instructorId: 'inst1',
          instructorName: 'Jan Kowalski',
          startTime: new Date(2025, 10, 20, 11, 0), // 20 listopada 2025, 11:00
          endTime: new Date(2025, 10, 20, 15, 0),
          maxParticipants: 6,
          registeredParticipants: [],
          equipment: ['Jacht regatowy', 'Stoper', 'Instrukcje regatowe'],
          weatherRequirements: 'Stabilny wiatr 3-5 B',
          status: 'confirmed',
          location: 'Marina Hel',
          difficulty: 'intermediate',
          price: 260
        }
      ];

      // Create each training in Firestore
      const createdTrainings: string[] = [];
      for (const training of initialTrainings) {
        try {
          const trainingId = await firebaseService.createTraining(training);
          createdTrainings.push(trainingId);
          console.log(`Created training: ${training.title} (${trainingId})`);
        } catch (error) {
          console.error(`Failed to create training ${training.title}:`, error);
        }
      }

      console.log(`Successfully initialized ${createdTrainings.length} trainings`);
    } catch (error) {
      console.error('Initialize trainings error:', error);
      throw error;
    }
  }

  // Get all trainings from Firestore
  async getAllTrainings(): Promise<PracticalTraining[]> {
    try {
      const trainings = await firebaseService.getTrainings();
      return trainings.map((training: any) => ({
        ...training,
        startTime: training.startTime instanceof Date ? training.startTime : new Date(training.startTime),
        endTime: training.endTime instanceof Date ? training.endTime : new Date(training.endTime),
      }));
    } catch (error) {
      console.warn('Firebase access denied, using sample data:', error);
      // Return sample data as fallback when Firebase is not accessible
      return this.getSampleTrainings();
    }
  }

  // Fallback sample data when Firebase is not accessible
  private getSampleTrainings(): PracticalTraining[] {
    return [
      {
        id: 'sample-1',
        title: 'Żeglowanie podstawowe',
        description: 'Podstawy żeglowania dla początkujących. Poznasz podstawy obsługi jachtu, bezpieczeństwa na wodzie i podstawowych manewrów.',
        type: 'practical',
        instructorId: 'inst1',
        instructorName: 'Jan Kowalski',
        startTime: new Date(2025, 10, 12, 10, 0), // 12 listopada 2025, 10:00
        endTime: new Date(2025, 10, 12, 13, 0),
        maxParticipants: 8,
        registeredParticipants: [],
        equipment: ['Jacht szkolny Sasanka 620', 'Kamizelki ratunkowe', 'Bosman'],
        weatherRequirements: 'Słonecznie, wiatr 3-4 B, fala do 0.5m',
        status: 'confirmed',
        location: 'Marina Gdynia',
        difficulty: 'beginner',
        price: 180
      },
      {
        id: 'sample-2',
        title: 'Żeglowanie zaawansowane',
        description: 'Zaawansowane techniki żeglarskie dla doświadczonych. Manewry regatowe, taktyka wyścigowa, optymalizacja ustawień.',
        type: 'practical',
        instructorId: 'inst2',
        instructorName: 'Anna Kowalski',
        startTime: new Date(2025, 10, 15, 14, 0), // 15 listopada 2025, 14:00
        endTime: new Date(2025, 10, 15, 18, 0),
        maxParticipants: 6,
        registeredParticipants: [],
        equipment: ['Jacht regatowy Delphia 37', 'Sprzęt nawigacyjny GPS', 'Komplet żagli wyścigowych'],
        weatherRequirements: 'Wiatr 4-6 B, dobra widoczność',
        status: 'confirmed',
        location: 'Marina Sopot',
        difficulty: 'advanced',
        price: 320
      },
      {
        id: 'sample-3',
        title: 'Podstawy cumowania',
        description: 'Nauka technik cumowania w różnych warunkach portowych. Praktyczne ćwiczenia w marinie.',
        type: 'practical',
        instructorId: 'inst1',
        instructorName: 'Jan Kowalski',
        startTime: new Date(2025, 10, 18, 9, 0), // 18 listopada 2025, 09:00
        endTime: new Date(2025, 10, 18, 12, 0),
        maxParticipants: 10,
        registeredParticipants: [],
        equipment: ['Jacht szkolny Bavaria 32', 'Liny cumownicze', 'Odbijacze'],
        weatherRequirements: 'Spokojne warunki, wiatr do 3 B',
        status: 'confirmed',
        location: 'Marina Gdańsk',
        difficulty: 'beginner',
        price: 150
      }
    ];
  }

  // Get trainings for a specific date range
  async getTrainingsForDateRange(startDate: Date, endDate: Date): Promise<PracticalTraining[]> {
    try {
      const allTrainings = await this.getAllTrainings();
      
      return allTrainings.filter(training => {
        const trainingDate = training.startTime;
        return trainingDate >= startDate && trainingDate <= endDate;
      });
    } catch (error) {
      console.error('Get trainings for date range error:', error);
      throw error;
    }
  }

  // Get available trainings (not full)
  async getAvailableTrainings(): Promise<PracticalTraining[]> {
    try {
      const allTrainings = await this.getAllTrainings();
      
      return allTrainings.filter(training => 
        training.registeredParticipants.length < training.maxParticipants &&
        training.status === 'confirmed'
      );
    } catch (error) {
      console.error('Get available trainings error:', error);
      throw error;
    }
  }

  // Register user for training
  async registerUserForTraining(trainingId: string, userId: string): Promise<void> {
    try {
      await firebaseService.registerForTraining(trainingId, userId);
    } catch (error: any) {
      console.error('Register user for training error:', error);
      if (error?.code === 'firestore/permission-denied') {
        throw new Error('Firebase nie jest skonfigurowany. Skontaktuj się z administratorem aby włączyć rejestrację na szkolenia.');
      }
      throw error;
    }
  }

  // Cancel user registration
  async cancelUserRegistration(trainingId: string, userId: string): Promise<void> {
    try {
      await firebaseService.cancelTrainingRegistration(trainingId, userId);
    } catch (error: any) {
      console.error('Cancel user registration error:', error);
      if (error?.code === 'firestore/permission-denied') {
        throw new Error('Firebase nie jest skonfigurowany. Skontaktuj się z administratorem aby anulować rejestrację.');
      }
      throw error;
    }
  }

  // Get user's registered trainings
  async getUserTrainings(userId: string): Promise<PracticalTraining[]> {
    try {
      const bookings = await firebaseService.getUserBookings(userId);
      const allTrainings = await this.getAllTrainings();
      
      const userTrainings: PracticalTraining[] = [];
      
      for (const booking of bookings) {
        if (booking.status !== 'cancelled') {
          const training = allTrainings.find(t => t.id === booking.trainingId);
          if (training) {
            userTrainings.push(training);
          }
        }
      }
      
      return userTrainings;
    } catch (error) {
      console.error('Get user trainings error:', error);
      throw error;
    }
  }

  // Admin: Create new training
  async createTraining(trainingData: Omit<PracticalTraining, 'id'>): Promise<string> {
    try {
      return await firebaseService.createTraining(trainingData);
    } catch (error) {
      console.error('Create training error:', error);
      throw error;
    }
  }

  // Admin: Update training
  async updateTraining(trainingId: string, updates: Partial<PracticalTraining>): Promise<void> {
    try {
      await firebaseService.updateTraining(trainingId, updates);
    } catch (error) {
      console.error('Update training error:', error);
      throw error;
    }
  }

  // Admin: Delete training
  async deleteTraining(trainingId: string): Promise<void> {
    try {
      await firebaseService.deleteTraining(trainingId);
    } catch (error) {
      console.error('Delete training error:', error);
      throw error;
    }
  }

  // Admin: Confirm user booking
  async confirmBooking(trainingId: string, userId: string): Promise<void> {
    try {
      await firebaseService.confirmBooking(trainingId, userId);
    } catch (error) {
      console.error('Confirm booking error:', error);
      throw error;
    }
  }

  // Check if user is registered for training
  isUserRegistered(training: PracticalTraining, userId: string): boolean {
    return training.registeredParticipants.includes(userId);
  }

  // Check if training has available spots
  hasAvailableSpots(training: PracticalTraining): boolean {
    return training.registeredParticipants.length < training.maxParticipants;
  }

  // Get training by ID
  async getTrainingById(trainingId: string): Promise<PracticalTraining | null> {
    try {
      const allTrainings = await this.getAllTrainings();
      return allTrainings.find(t => t.id === trainingId) || null;
    } catch (error) {
      console.error('Get training by ID error:', error);
      throw error;
    }
  }
}

// Export singleton instance
const trainingService = new TrainingService();
export default trainingService;