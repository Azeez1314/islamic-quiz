import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// XP and Level calculations
export function calculateLevel(xp: number): number {
  // Each level requires progressively more XP
  // Level 1: 0 XP, Level 2: 100 XP, Level 3: 250 XP, etc.
  return Math.floor(0.5 + Math.sqrt(1 + 8 * xp / 100) / 2);
}

export function xpForLevel(level: number): number {
  // XP required to reach a specific level
  return 50 * level * (level - 1);
}

export function xpProgress(xp: number): { current: number; required: number; percentage: number } {
  const level = calculateLevel(xp);
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const current = xp - currentLevelXp;
  const required = nextLevelXp - currentLevelXp;
  return {
    current,
    required,
    percentage: Math.round((current / required) * 100),
  };
}

// Adaptive difficulty - Elo-style rating
export function calculateNewRating(
  currentRating: number,
  questionDifficulty: number,
  isCorrect: boolean,
  timeSpent: number,
  timeLimit: number
): number {
  const K = 32; // Rating adjustment factor
  
  // Expected score based on rating difference
  const expectedScore = 1 / (1 + Math.pow(10, (questionDifficulty * 10 - currentRating) / 400));
  
  // Actual score (1 for correct, 0 for incorrect)
  // Bonus for fast answers
  let actualScore = isCorrect ? 1 : 0;
  if (isCorrect && timeSpent < timeLimit * 0.5) {
    actualScore = 1.1; // Small bonus for fast correct answers
  }
  
  // New rating
  const newRating = Math.round(currentRating + K * (actualScore - expectedScore));
  
  // Keep rating within bounds
  return Math.max(500, Math.min(2000, newRating));
}

// Get appropriate difficulty range for a user's rating
export function getDifficultyRange(rating: number): { min: number; max: number } {
  // Convert rating to difficulty score (1-100)
  const centerDifficulty = Math.round((rating - 500) / 15);
  return {
    min: Math.max(1, centerDifficulty - 15),
    max: Math.min(100, centerDifficulty + 15),
  };
}

// Calculate XP earned for a question
export function calculateXpEarned(
  isCorrect: boolean,
  difficulty: number,
  timeSpent: number,
  timeLimit: number,
  answerStreak: number
): { base: number; timeBonus: number; streakBonus: number; total: number } {
  if (!isCorrect) {
    return { base: 0, timeBonus: 0, streakBonus: 0, total: 0 };
  }
  
  // Base XP scales with difficulty
  const base = Math.round(10 + difficulty * 0.5);
  
  // Time bonus (up to 50% extra for fast answers)
  const timeRatio = timeSpent / timeLimit;
  const timeBonus = timeRatio < 0.5 ? Math.round(base * 0.5) : 
                    timeRatio < 0.75 ? Math.round(base * 0.25) : 0;
  
  // Streak bonus (5% per streak, max 50%)
  const streakMultiplier = Math.min(0.5, answerStreak * 0.05);
  const streakBonus = Math.round(base * streakMultiplier);
  
  return {
    base,
    timeBonus,
    streakBonus,
    total: base + timeBonus + streakBonus,
  };
}

// Format time display
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}:${secs.toString().padStart(2, '0')}` : `${secs}s`;
}

// Check if dates are consecutive (for streak)
export function isConsecutiveDay(date1: Date, date2: Date): boolean {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(0, 0, 0, 0);
  d2.setHours(0, 0, 0, 0);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
}

// Check if same day
export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}
