import { Badge, Achievement } from "@/types";

export const upcomingAssessments = [
  { id: "1", title: "Phishing Simulation", date: "Jun 14", type: "Simulation" },
  { id: "2", title: "Q2 Security Review", date: "Jun 18", type: "Assessment" },
  { id: "3", title: "MFA Compliance Check", date: "Jun 22", type: "Audit" },
];

export function getDefaultBadges(): Badge[] {
  return [
    { id: "1", name: "First Steps", description: "Complete your first training module", icon: "Footprints", earned: false, rarity: "common" },
    { id: "2", name: "Phishing Hunter", description: "Identify 10 phishing emails correctly", icon: "Fish", earned: false, rarity: "rare" },
    { id: "3", name: "Password Guardian", description: "Create a 90+ strength password", icon: "Key", earned: false, rarity: "rare" },
    { id: "4", name: "Social Shield", description: "Complete all social engineering scenarios", icon: "Shield", earned: false, rarity: "epic" },
    { id: "5", name: "Streak Master", description: "Maintain a 30-day learning streak", icon: "Flame", earned: false, rarity: "epic" },
    { id: "6", name: "Threat Sage", description: "Master all threat categories", icon: "Brain", earned: false, rarity: "legendary" },
    { id: "7", name: "Perfect Assessment", description: "Score 100% on security assessment", icon: "Trophy", earned: false, rarity: "legendary" },
    { id: "8", name: "Team Leader", description: "Top 3 in department leaderboard", icon: "Crown", earned: false, rarity: "legendary" },
  ];
}

export function getDefaultAchievements(): Achievement[] {
  return [
    { id: "1", title: "Quick Learner", description: "Complete 5 modules in one day", xp: 200, earned: false, icon: "Zap" },
    { id: "2", title: "Inbox Defender", description: "Score 90%+ on phishing simulator", xp: 350, earned: false, icon: "Mail" },
    { id: "3", title: "Code Breaker", description: "Analyze 20 passwords in Password Lab", xp: 150, earned: false, icon: "Key" },
    { id: "4", title: "Scenario Master", description: "Complete all social engineering scenarios", xp: 500, earned: false, icon: "Users" },
    { id: "5", title: "Assessment Ace", description: "Score above 85% on threat assessment", xp: 400, earned: false, icon: "ClipboardCheck" },
    { id: "6", title: "Consistency King", description: "14-day learning streak", xp: 300, earned: false, icon: "Calendar" },
    { id: "7", title: "Threat Explorer", description: "Study all 8 threat categories", xp: 250, earned: false, icon: "Compass" },
    { id: "8", title: "Certified Pro", description: "Earn security certification", xp: 1000, earned: false, icon: "Award" },
  ];
}

export const badges = getDefaultBadges();
export const achievements = getDefaultAchievements();

export const analyticsData = {
  departmentRisk: [
    { department: "Engineering", score: 87, employees: 142 },
    { department: "Sales", score: 72, employees: 89 },
    { department: "Marketing", score: 78, employees: 56 },
    { department: "HR", score: 91, employees: 34 },
    { department: "Finance", score: 85, employees: 45 },
    { department: "Operations", score: 69, employees: 67 },
  ],
  awarenessTrend: [
    { month: "Jan", phishing: 62, social: 58, password: 70, device: 65 },
    { month: "Feb", phishing: 68, social: 64, password: 74, device: 70 },
    { month: "Mar", phishing: 74, social: 70, password: 78, device: 75 },
    { month: "Apr", phishing: 79, social: 76, password: 82, device: 80 },
    { month: "May", phishing: 84, social: 82, password: 86, device: 85 },
    { month: "Jun", phishing: 88, social: 87, password: 90, device: 89 },
  ],
  assessmentPerformance: [
    { quarter: "Q1", avgScore: 72, completion: 85 },
    { quarter: "Q2", avgScore: 78, completion: 91 },
    { quarter: "Q3", avgScore: 83, completion: 94 },
    { quarter: "Q4", avgScore: 87, completion: 97 },
  ],
  trainingCompletion: [
    { module: "Phishing", completed: 94, total: 100 },
    { module: "Password", completed: 88, total: 100 },
    { module: "Social Eng.", completed: 76, total: 100 },
    { module: "Data Handling", completed: 82, total: 100 },
    { module: "Remote Work", completed: 91, total: 100 },
    { module: "Device Sec.", completed: 85, total: 100 },
  ],
};

export const companyLogos = [
  "Acme Corp", "TechVault", "SecureNet", "DataFlow", "CloudPeak", "CyberFirst",
];
