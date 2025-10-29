export type UserRole = 'admin' | 'instructor' | 'client';

export interface UserAccess {
  hasPracticalAccess: boolean;
  hasTheoryAccess: boolean;
}

export interface User {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  hasPracticalAccess: boolean;
  hasTheoryAccess: boolean;
  preferences?: {
    notifications: boolean;
    weatherAlerts: boolean;
  };
  sailingExperience?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  createdAt: Date;
  updatedAt: Date;
}

export interface UserCreateData {
  email: string;
  name: string;
  role?: UserRole;
  hasPracticalAccess?: boolean;
  hasTheoryAccess?: boolean;
  preferences?: {
    notifications: boolean;
    weatherAlerts: boolean;
  };
  sailingExperience?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}