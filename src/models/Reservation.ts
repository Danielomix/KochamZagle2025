export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Reservation {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseTitle: string;
  instructorId?: string;
  instructorName?: string;
  date: Date;
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  status: ReservationStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReservationCreateData {
  userId: string;
  courseId: string;
  date: Date;
  startTime: string;
  endTime: string;
  notes?: string;
}

export interface TestResult {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  testId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  passed: boolean;
  completedAt: Date;
  timeSpent: number; // minutes
}

export interface TestResultCreateData {
  userId: string;
  courseId: string;
  testId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
}