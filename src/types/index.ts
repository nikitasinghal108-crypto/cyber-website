export interface ThreatCard {
  id: string;
  title: string;
  icon: string;
  category: string;
  attack: string;
  impact: string;
  prevention: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  color: string;
}

export interface Email {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  preview: string;
  body: string;
  timestamp: string;
  classification: "safe" | "suspicious" | "malicious";
  explanation: string;
  indicators: string[];
}

export interface SocialScenario {
  id: string;
  title: string;
  type: string;
  description: string;
  icon: string;
  options: {
    id: string;
    text: string;
    correct: boolean;
    explanation: string;
  }[];
}

export interface AssessmentQuestion {
  id: number;
  section: string;
  question: string;
  options: { id: string; text: string; correct: boolean }[];
  explanation: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xp: number;
  earned: boolean;
  icon: string;
}

export interface DashboardStats {
  readinessScore: number;
  threatsMastered: number;
  totalThreats: number;
  learningProgress: number;
  securityStreak: number;
  weeklyActivity: number[];
  riskTrend: { month: string; score: number }[];
}

export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: string;
}
