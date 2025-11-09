import { Course } from '../models';
import firebaseService from './firebase';

export class CourseService {
  // Initialize with sample courses if none exist
  async initializeCourses(): Promise<void> {
    try {
      const existingCourses = await this.getAllCourses();
      if (existingCourses.length > 0) {
        console.log('Courses already initialized');
        return;
      }

      const sampleCourses: Omit<Course, 'id'>[] = [
        {
          title: 'Podstawy żeglarstwa - praktyka',
          description: 'Praktyczny kurs dla początkujących żeglarzy. Nauka manewrów, cumowania i podstaw prowadzenia jachtu.',
          type: 'practical',
          price: 599,
          instructorId: 'instructor1',
          instructorName: 'Jan Kowalski',
          materials: [],
          tests: [],
          duration: 20,
          difficulty: 'beginner',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: 'Praktyka na jachcie',
          description: 'Kurs praktyczny - nauka żeglowania na prawdziwym jachcie.',
          type: 'practical',
          price: 899,
          instructorId: 'instructor2',
          instructorName: 'Anna Nowak',
          availableSeats: 8,
          materials: [],
          tests: [],
          duration: 40,
          difficulty: 'intermediate',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: 'Zaawansowana praktyka żeglarska',
          description: 'Praktyczny kurs dla doświadczonych żeglarzy. Nauka żeglowania w trudnych warunkach pogodowych.',
          type: 'practical',
          price: 1299,
          instructorId: 'instructor1',
          instructorName: 'Jan Kowalski',
          materials: [],
          tests: [],
          duration: 15,
          difficulty: 'advanced',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: 'Teoria żeglowania',
          description: 'Teoretyczny kurs obejmujący zasady nawigacji, regulamin żeglugi i bezpieczeństwo.',
          type: 'theoretical',
          price: 299,
          instructorId: 'instructor1',
          instructorName: 'Jan Kowalski',
          materials: [
            {
              id: 'material1',
              title: 'Podstawy nawigacji',
              content: 'Materiały podstawowe z nawigacji',
              type: 'pdf',
              url: '',
              order: 1
            }
          ],
          tests: [
            {
              id: 'test1',
              title: 'Test podstaw żeglarstwa',
              description: 'Podstawowy test wiedzy żeglarskiej',
              questions: [],
              passingScore: 80,
              timeLimit: 30
            }
          ],
          duration: 10,
          difficulty: 'beginner',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      for (const course of sampleCourses) {
        await firebaseService.createCourse(course);
      }

      console.log('Sample courses initialized successfully');
    } catch (error) {
      console.error('Initialize courses error:', error);
      throw error;
    }
  }

  // Get all courses
  async getAllCourses(): Promise<Course[]> {
    try {
      return await firebaseService.getCourses();
    } catch (error) {
      console.warn('Firebase access denied, using sample data:', error);
      return this.getSampleCourses();
    }
  }

  // Fallback sample data when Firebase is not accessible
  private getSampleCourses(): Course[] {
    return [
      {
        id: 'sample-course-1',
        title: 'Podstawy żeglarstwa - praktyka',
        description: 'Praktyczny kurs dla początkujących żeglarzy. Nauka manewrów, cumowania i podstaw prowadzenia jachtu.',
        type: 'practical',
        price: 599,
        instructorId: 'instructor1',
        instructorName: 'Jan Kowalski',
        materials: [],
        tests: [],
        duration: 20,
        difficulty: 'beginner',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'sample-course-2',
        title: 'Praktyka na jachcie',
        description: 'Kurs praktyczny - nauka żeglowania na prawdziwym jachcie.',
        type: 'practical',
        price: 899,
        instructorId: 'instructor2',
        instructorName: 'Anna Nowak',
        availableSeats: 8,
        materials: [],
        tests: [],
        duration: 40,
        difficulty: 'intermediate',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'sample-course-3',
        title: 'Teoria żeglowania',
        description: 'Teoretyczny kurs obejmujący zasady nawigacji, regulamin żeglugi i bezpieczeństwo.',
        type: 'theoretical',
        price: 299,
        instructorId: 'instructor1',
        instructorName: 'Jan Kowalski',
        materials: [
          {
            id: 'material1',
            title: 'Podstawy nawigacji',
            content: 'Materiały podstawowe z nawigacji',
            type: 'pdf',
            url: '',
            order: 1
          }
        ],
        tests: [
          {
            id: 'test1',
            title: 'Test podstaw żeglarstwa',
            description: 'Podstawowy test wiedzy żeglarskiej',
            questions: [],
            passingScore: 80,
            timeLimit: 30
          }
        ],
        duration: 10,
        difficulty: 'beginner',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];
  }

  // Get course by ID
  async getCourseById(courseId: string): Promise<Course | null> {
    try {
      return await firebaseService.getCourseById(courseId);
    } catch (error) {
      console.warn('Firebase access denied, using sample data:', error);
      const sampleCourses = this.getSampleCourses();
      return sampleCourses.find(course => course.id === courseId) || null;
    }
  }

  // Create new course (admin only)
  async createCourse(courseData: Omit<Course, 'id'>): Promise<string> {
    try {
      return await firebaseService.createCourse(courseData);
    } catch (error) {
      console.error('Create course error:', error);
      throw error;
    }
  }

  // Update course (admin only)
  async updateCourse(courseId: string, updates: Partial<Course>): Promise<void> {
    try {
      await firebaseService.updateCourse(courseId, updates);
    } catch (error) {
      console.error('Update course error:', error);
      throw error;
    }
  }

  // Delete course (admin only)
  async deleteCourse(courseId: string): Promise<void> {
    try {
      await firebaseService.deleteCourse(courseId);
    } catch (error) {
      console.error('Delete course error:', error);
      throw error;
    }
  }

  // Get courses by type
  async getCoursesByType(type: 'theoretical' | 'practical'): Promise<Course[]> {
    try {
      const allCourses = await this.getAllCourses();
      return allCourses.filter(course => course.type === type && course.isActive);
    } catch (error) {
      console.error('Get courses by type error:', error);
      throw error;
    }
  }

  // Get courses by difficulty
  async getCoursesByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Promise<Course[]> {
    try {
      const allCourses = await this.getAllCourses();
      return allCourses.filter(course => course.difficulty === difficulty && course.isActive);
    } catch (error) {
      console.error('Get courses by difficulty error:', error);
      throw error;
    }
  }
}

// Export singleton instance
const courseService = new CourseService();
export default courseService;