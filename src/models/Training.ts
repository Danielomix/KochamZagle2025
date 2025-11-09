// Training Session Model
export interface TrainingSession {
  id: string;
  title: string;
  description: string;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
  instructorId: string;
  instructorName: string;
  maxParticipants: number;
  enrolledParticipants: string[]; // Array of user IDs
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  courseId?: string;
  notes?: string;
  equipment?: string[];
  weatherRequirements?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Practical Training Model - for calendar and bookings
export interface PracticalTraining {
  id: string;
  title: string;
  description: string;
  type: 'practical';
  startTime: Date;
  endTime: Date;
  location: string;
  instructorId: string;
  instructorName: string;
  maxParticipants: number;
  registeredParticipants: string[];
  equipment: string[];
  weatherRequirements: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  status: 'confirmed' | 'pending' | 'cancelled';
}

// Training Participant Model
export interface TrainingParticipant {
  userId: string;
  userName: string;
  userEmail: string;
  enrollmentDate: Date;
  attendanceStatus: 'registered' | 'present' | 'absent' | 'excused';
  completionStatus: 'pending' | 'passed' | 'failed';
  notes?: string;
}

// Calendar Day Model for UI
export interface CalendarDay {
  date: Date;
  isToday: boolean;
  isSelected: boolean;
  trainingSessions: TrainingSession[];
  hasAvailableSlots: boolean;
}

// Training Statistics
export interface TrainingStats {
  totalSessions: number;
  completedSessions: number;
  scheduledSessions: number;
  totalParticipants: number;
  averageAttendance: number;
  popularInstructor: string;
  busyDay: string;
}

// Enums
export enum TrainingType {
  BASIC = 'basic',
  ADVANCED = 'advanced',
  YACHT = 'yacht',
  MOTORBOAT = 'motorboat',
  SAFETY = 'safety',
  NAVIGATION = 'navigation',
  RACING = 'racing',
}

export enum WeatherCondition {
  ANY = 'any',
  CALM = 'calm',
  LIGHT_WIND = 'light_wind',
  MODERATE_WIND = 'moderate_wind',
  NO_RAIN = 'no_rain',
  GOOD_VISIBILITY = 'good_visibility',
}

export enum TrainingLocation {
  MARINA_GDANSK = 'marina_gdansk',
  PORT_GDYNIA = 'port_gdynia',
  ZATOKA_PUCKA = 'zatoka_pucka',
  HEL_MARINA = 'hel_marina',
  SOPOT_PIER = 'sopot_pier',
  CLASSROOM_A = 'classroom_a',
  CLASSROOM_B = 'classroom_b',
  TRAINING_POOL = 'training_pool',
}