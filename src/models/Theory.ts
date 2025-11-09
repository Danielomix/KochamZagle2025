// Theoretical Test Models - for self-paced learning without schedules

// Question types for theoretical tests  
export interface TheoryQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct answer
  explanation?: string;
  category: TestCategory;
  difficulty: 'easy' | 'medium' | 'hard';
  imageUrl?: string;
  points: number;
}

// Test/Quiz Model
export interface TheoreticalTest {
  id: string;
  title: string;
  description: string;
  category: TestCategory;
  questions: TheoryQuestion[];
  passingScore: number; // Percentage needed to pass
  timeLimit?: number; // Minutes (optional)
  attempts: number; // How many times user can attempt
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// User's test attempt/result
export interface TheoryTestAttempt {
  id: string;
  userId: string;
  testId: string;
  answers: TheoryUserAnswer[];
  score: number;
  passed: boolean;
  startedAt: Date;
  completedAt?: Date;
  timeSpent?: number; // Minutes
}

export interface TheoryUserAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  timeSpent?: number; // Seconds per question
}

// User's progress tracking
export interface TestProgress {
  userId: string;
  testId: string;
  attempts: TheoryTestAttempt[];
  bestScore: number;
  passed: boolean;
  lastAttemptDate: Date;
  totalTimeSpent: number; // Minutes
}

// Certificate Model
export interface Certificate {
  id: string;
  userId: string;
  testId: string;
  type: 'theoretical' | 'practical' | 'combined';
  issuedDate: Date;
  validUntil?: Date;
  certificateNumber: string;
  instructorId?: string; // Who validated practical part
  score: number;
}

// Categories for organizing tests
export enum TestCategory {
  NAVIGATION = 'navigation',
  SAFETY = 'safety', 
  REGULATIONS = 'regulations',
  METEOROLOGY = 'meteorology',
  YACHT_HANDLING = 'yacht_handling',
  MOTORBOAT = 'motorboat',
  RADIO_COMMUNICATION = 'radio_communication',
  FIRST_AID = 'first_aid',
  BASIC_SAILING = 'basic_sailing',
  ADVANCED_SAILING = 'advanced_sailing',
}

// Test statistics for admin
export interface TestStatistics {
  totalTests: number;
  totalAttempts: number;
  averageScore: number;
  passRate: number; // Percentage
  mostDifficultTest: string;
  easiestTest: string;
  popularCategory: TestCategory;
  userProgress: {
    completed: number;
    inProgress: number;
    notStarted: number;
  };
}