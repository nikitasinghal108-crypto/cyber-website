export interface PasswordAnalysis {
  score: number;
  strength: "Very Weak" | "Weak" | "Fair" | "Strong" | "Very Strong";
  entropy: number;
  crackTime: string;
  suggestions: string[];
  breakdown: { label: string; value: number; color: string }[];
}

const COMMON_PASSWORDS = new Set([
  "password", "123456", "12345678", "qwerty", "abc123", "monkey",
  "letmein", "dragon", "master", "login", "princess", "football",
  "shadow", "sunshine", "iloveyou", "admin", "welcome", "password1",
]);

export function analyzePassword(password: string): PasswordAnalysis {
  if (!password) {
    return {
      score: 0,
      strength: "Very Weak",
      entropy: 0,
      crackTime: "Instant",
      suggestions: ["Enter a password to analyze"],
      breakdown: [],
    };
  }

  let score = 0;
  const suggestions: string[] = [];
  const breakdown: { label: string; value: number; color: string }[] = [];

  const length = password.length;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);
  const hasRepeating = /(.)\1{2,}/.test(password);
  const hasSequential = /(abc|bcd|cde|123|234|345|456|567|678|789)/i.test(password);
  const isCommon = COMMON_PASSWORDS.has(password.toLowerCase());

  // Length scoring
  let lengthScore = 0;
  if (length >= 8) lengthScore += 15;
  if (length >= 12) lengthScore += 15;
  if (length >= 16) lengthScore += 10;
  if (length >= 20) lengthScore += 10;
  score += lengthScore;
  breakdown.push({ label: "Length", value: Math.min(lengthScore, 50), color: "#8B5CF6" });

  // Character variety
  let varietyScore = 0;
  if (hasLower) varietyScore += 10;
  if (hasUpper) varietyScore += 15;
  if (hasDigit) varietyScore += 15;
  if (hasSpecial) varietyScore += 20;
  score += varietyScore;
  breakdown.push({ label: "Variety", value: varietyScore, color: "#3B82F6" });

  // Penalties
  if (hasRepeating) score -= 15;
  if (hasSequential) score -= 10;
  if (isCommon) score -= 30;

  score = Math.max(0, Math.min(100, score));

  // Entropy calculation
  let charsetSize = 0;
  if (hasLower) charsetSize += 26;
  if (hasUpper) charsetSize += 26;
  if (hasDigit) charsetSize += 10;
  if (hasSpecial) charsetSize += 32;
  const entropy = length * Math.log2(charsetSize || 1);

  // Crack time estimation
  const guessesPerSecond = 1e10;
  const combinations = Math.pow(charsetSize || 1, length);
  const seconds = combinations / (2 * guessesPerSecond);
  const crackTime = formatCrackTime(seconds);

  // Suggestions
  if (length < 12) suggestions.push("Use at least 12 characters");
  if (!hasUpper) suggestions.push("Add uppercase letters");
  if (!hasLower) suggestions.push("Add lowercase letters");
  if (!hasDigit) suggestions.push("Include numbers");
  if (!hasSpecial) suggestions.push("Add special characters (!@#$%)");
  if (hasRepeating) suggestions.push("Avoid repeating characters");
  if (hasSequential) suggestions.push("Avoid sequential patterns");
  if (isCommon) suggestions.push("Avoid common passwords");
  if (suggestions.length === 0) suggestions.push("Excellent password strength!");

  const strength = getStrengthLabel(score);

  return { score, strength, entropy: Math.round(entropy), crackTime, suggestions, breakdown };
}

function getStrengthLabel(score: number): PasswordAnalysis["strength"] {
  if (score < 20) return "Very Weak";
  if (score < 40) return "Weak";
  if (score < 60) return "Fair";
  if (score < 80) return "Strong";
  return "Very Strong";
}

function formatCrackTime(seconds: number): string {
  if (seconds < 1) return "Instant";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 31536000 * 1000) return `${Math.round(seconds / 31536000)} years`;
  if (seconds < 31536000 * 1e6) return `${Math.round(seconds / 31536000 / 1000)}K years`;
  if (seconds < 31536000 * 1e9) return `${Math.round(seconds / 31536000 / 1e6)}M years`;
  return "Centuries";
}
