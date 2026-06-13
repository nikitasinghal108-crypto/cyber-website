import { Badge, Achievement } from "@/types";

export interface AssessmentProgress {
  completed: boolean;
  score: number | null;
  questionsAnswered: number;
  totalQuestions: number;
  sectionScores: { section: string; score: number }[];
  lastCompletedAt: string | null;
}

export interface CertificateInfo {
  id: string;
  issued: boolean;
  score: number | null;
  completionDate: string | null;
}

export interface UserStats {
  threatsMastered: number;
  totalThreats: number;
  learningProgress: number;
  securityStreak: number;
  weeklyActivity: number[];
  riskTrend: { month: string; score: number }[];
}

export interface UserProfile {
  name: string;
  department: string;
  role: string;
  avatar: string;
  level: number;
  xp: number;
  xpToNext: number;
  securityScore: number;
  assessmentProgress: AssessmentProgress;
  certificate: CertificateInfo;
  stats: UserStats;
  badges: Badge[];
  achievements: Achievement[];
}

export interface StoredUser {
  id: string;
  email: string;
  password: string;
  profile: UserProfile;
  createdAt: string;
}

export interface AuthSession {
  userId: string;
  email: string;
}

export interface AuthUser {
  id: string;
  email: string;
  profile: UserProfile;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  department: string;
}
