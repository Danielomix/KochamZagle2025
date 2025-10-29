export type CourseType = 'theoretical' | 'practical';

export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Test {
  id: string;
  title: string;
  description: string;
  questions: TestQuestion[];
  passingScore: number;
  timeLimit?: number; // minutes
}

export interface CourseMaterial {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'video' | 'image' | 'pdf';
  url?: string;
  order: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  type: CourseType;
  price: number;
  instructorId?: string;
  instructorName?: string;
  availableSeats?: number; // for practical courses
  materials: CourseMaterial[];
  tests: Test[];
  duration?: number; // hours
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseCreateData {
  title: string;
  description: string;
  type: CourseType;
  price: number;
  instructorId?: string;
  availableSeats?: number;
  materials?: CourseMaterial[];
  tests?: Test[];
  duration?: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}