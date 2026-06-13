import { generateCertificateId, getInitials } from "@/lib/utils";
import type { UserProfile } from "./types";
import { getDefaultAchievements, getDefaultBadges } from "@/lib/data/dashboard";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export function createDefaultProfile(name: string, department: string): UserProfile {
  return {
    name: name.trim(),
    department: department.trim(),
    role: "Security Trainee",
    avatar: getInitials(name),
    level: 1,
    xp: 0,
    xpToNext: 500,
    securityScore: 0,
    assessmentProgress: {
      completed: false,
      score: null,
      questionsAnswered: 0,
      totalQuestions: 20,
      sectionScores: [],
      lastCompletedAt: null,
    },
    certificate: {
      id: generateCertificateId(),
      issued: false,
      score: null,
      completionDate: null,
    },
    stats: {
      threatsMastered: 0,
      totalThreats: 32,
      learningProgress: 0,
      securityStreak: 0,
      weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
      riskTrend: MONTHS.map((month) => ({ month, score: 0 })),
    },
    badges: getDefaultBadges(),
    achievements: getDefaultAchievements(),
  };
}

export function applyXp(profile: UserProfile, xpGain: number): UserProfile {
  let { xp, level, xpToNext } = profile;
  xp += xpGain;

  while (xp >= xpToNext) {
    xp -= xpToNext;
    level += 1;
    xpToNext = Math.round(xpToNext * 1.2);
  }

  return { ...profile, xp, level, xpToNext };
}

export function updateRiskTrend(profile: UserProfile, score: number): UserProfile {
  const riskTrend = profile.stats.riskTrend.map((entry, index) =>
    index === profile.stats.riskTrend.length - 1
      ? { ...entry, score }
      : entry
  );

  return {
    ...profile,
    stats: { ...profile.stats, riskTrend },
  };
}
