"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { applyXp, createDefaultProfile, updateRiskTrend } from "@/lib/auth/default-profile";
import {
  generateUserId,
  getSession,
  getUserByEmail,
  getUserById,
  saveUser,
  setSession,
} from "@/lib/auth/storage";
import type { AuthUser, SignupData, UserProfile } from "@/lib/auth/types";
import { getInitials } from "@/lib/utils";

interface AuthResult {
  success: boolean;
  error?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => AuthResult;
  signup: (data: SignupData) => AuthResult;
  logout: () => void;
  updateProfile: (updates: Partial<Pick<UserProfile, "name" | "department" | "role">>) => AuthResult;
  resetPassword: (email: string, newPassword: string) => AuthResult;
  completeAssessment: (
    score: number,
    sectionScores: { section: string; score: number }[]
  ) => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function toAuthUser(stored: { id: string; email: string; profile: UserProfile }): AuthUser {
  return { id: stored.id, email: stored.email, profile: stored.profile };
}

function persistProfile(userId: string, profile: UserProfile): AuthUser | null {
  const stored = getUserById(userId);
  if (!stored) return null;

  const updated = { ...stored, profile };
  saveUser(updated);
  return toAuthUser(updated);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(() => {
    const session = getSession();
    if (!session) {
      setUser(null);
      return;
    }

    const stored = getUserById(session.userId);
    if (!stored) {
      setSession(null);
      setUser(null);
      return;
    }

    setUser(toAuthUser(stored));
  }, []);

  useEffect(() => {
    refreshUser();
    setIsLoading(false);
  }, [refreshUser]);

  const login = useCallback((email: string, password: string): AuthResult => {
    const stored = getUserByEmail(email);
    if (!stored) return { success: false, error: "No account found with this email." };
    if (stored.password !== password) return { success: false, error: "Incorrect password." };

    setSession({ userId: stored.id, email: stored.email });
    setUser(toAuthUser(stored));
    return { success: true };
  }, []);

  const signup = useCallback((data: SignupData): AuthResult => {
    const email = data.email.trim().toLowerCase();
    if (!data.name.trim()) return { success: false, error: "Name is required." };
    if (!email) return { success: false, error: "Email is required." };
    if (data.password.length < 6) return { success: false, error: "Password must be at least 6 characters." };
    if (!data.department.trim()) return { success: false, error: "Department is required." };
    if (getUserByEmail(email)) return { success: false, error: "An account with this email already exists." };

    const newUser = {
      id: generateUserId(),
      email,
      password: data.password,
      profile: createDefaultProfile(data.name, data.department),
      createdAt: new Date().toISOString(),
    };

    saveUser(newUser);
    setSession({ userId: newUser.id, email: newUser.email });
    setUser(toAuthUser(newUser));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Pick<UserProfile, "name" | "department" | "role">>): AuthResult => {
      if (!user) return { success: false, error: "Not authenticated." };

      const nextProfile: UserProfile = {
        ...user.profile,
        ...updates,
        name: updates.name?.trim() || user.profile.name,
        department: updates.department?.trim() || user.profile.department,
        avatar: updates.name ? getInitials(updates.name) : user.profile.avatar,
      };

      const updated = persistProfile(user.id, nextProfile);
      if (!updated) return { success: false, error: "Failed to update profile." };

      setUser(updated);
      return { success: true };
    },
    [user]
  );

  const resetPassword = useCallback((email: string, newPassword: string): AuthResult => {
    const stored = getUserByEmail(email);
    if (!stored) return { success: false, error: "No account found with this email." };
    if (newPassword.length < 6) return { success: false, error: "Password must be at least 6 characters." };

    saveUser({ ...stored, password: newPassword });
    return { success: true };
  }, []);

  const completeAssessment = useCallback(
    (score: number, sectionScores: { section: string; score: number }[]) => {
      if (!user) return;

      let profile = { ...user.profile };
      profile.securityScore = score;
      profile.assessmentProgress = {
        completed: true,
        score,
        questionsAnswered: profile.assessmentProgress.totalQuestions,
        totalQuestions: profile.assessmentProgress.totalQuestions,
        sectionScores,
        lastCompletedAt: new Date().toISOString(),
      };
      profile.stats = {
        ...profile.stats,
        learningProgress: Math.max(profile.stats.learningProgress, score),
      };

      profile = updateRiskTrend(profile, score);

      if (score >= 70) {
        profile.certificate = {
          ...profile.certificate,
          issued: true,
          score,
          completionDate: new Date().toISOString(),
        };
        profile.achievements = profile.achievements.map((item) =>
          item.id === "8" ? { ...item, earned: true } : item
        );
        profile = applyXp(profile, 1000);
      }

      if (score >= 85) {
        profile.achievements = profile.achievements.map((item) =>
          item.id === "5" ? { ...item, earned: true } : item
        );
        profile = applyXp(profile, 400);
      }

      if (score === 100) {
        profile.badges = profile.badges.map((item) =>
          item.id === "7"
            ? { ...item, earned: true, earnedDate: new Date().toISOString().slice(0, 10) }
            : item
        );
      }

      profile = applyXp(profile, Math.round(score * 5));

      const updated = persistProfile(user.id, profile);
      if (updated) setUser(updated);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      isLoading,
      login,
      signup,
      logout,
      updateProfile,
      resetPassword,
      completeAssessment,
      refreshUser,
    }),
    [user, isLoading, login, signup, logout, updateProfile, resetPassword, completeAssessment, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
