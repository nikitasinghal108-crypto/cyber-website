import type { AuthSession, StoredUser } from "./types";

const USERS_KEY = "threatiq_users";
const SESSION_KEY = "threatiq_session";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getUsers(): StoredUser[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: StoredUser[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getUserById(id: string): StoredUser | undefined {
  return getUsers().find((user) => user.id === id);
}

export function getUserByEmail(email: string): StoredUser | undefined {
  const normalized = email.trim().toLowerCase();
  return getUsers().find((user) => user.email === normalized);
}

export function saveUser(user: StoredUser): void {
  const users = getUsers();
  const index = users.findIndex((entry) => entry.id === user.id);
  if (index >= 0) users[index] = user;
  else users.push(user);
  saveUsers(users);
}

export function getSession(): AuthSession | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession | null): void {
  if (!isBrowser()) return;
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}

export function generateUserId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `user_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
