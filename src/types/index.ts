export type Role = 'delegueur' | 'collaborateur';
export type Currency = 'XOF' | 'EUR' | 'USD';
export type Level = 'Débutant' | 'Intermédiaire' | 'Confirmé' | 'Expert';

export interface User {
  id: string;
  lastName: string;
  firstName: string;
  email: string;
  phone: string;
  profession: string;
  avatar?: string;
  role: Role;
}

export interface Budget {
  currency: Currency;
  min: number;
  max: number;
}

export interface Attachment {
  id: string;
  name: string;
  size: number; // octets
  url?: string;
  previewUrl?: string;
  progress?: number; // 0-100 pendant l'envoi
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO
  skills: string[];
  level: Level;
  budget: Budget;
  attachments: Attachment[];
  image?: string;
}

export interface Offer {
  id: string;
  title: string;
  description?: string;
  image?: string;
  budget: Budget;
  deadline?: string;
  skills?: string[];
  delegator?: string;
  city?: string;
  status?: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED';
  tasks?: Task[];
}

export interface Review {
  id: string;
  author: string;
  authorRole: string;
  avatar?: string;
  rating: number; // 0-5
  date: string;
  comment: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
}

export interface Applicant {
  id: string;
  name: string;
  title: string;
  avatar: string;
  email: string;
  phone: string;
  rating: number;
  reviewCount: number;
  bio: string;
  quizScore: number; // 0-100
  stats: { tasksDone: number; recommendations: number; hoursWorked: number };
  reviews: Review[];
  experiences: Experience[];
  education: Experience[];
}

export interface QuizOption {
  id: string;
  label: string;
  correct?: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
}

export interface ProfileEntry {
  id: string;
  title: string;
}
