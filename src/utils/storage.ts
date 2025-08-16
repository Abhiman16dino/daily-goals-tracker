import { Goal } from '../types/Goal';

const STORAGE_KEY = 'daily-goals-tracker';

export const saveGoals = (goals: Goal[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
};

export const loadGoals = (): Goal[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  
  try {
    const goals = JSON.parse(stored);
    return goals.map((goal: any) => ({
      ...goal,
      createdAt: new Date(goal.createdAt),
      completedAt: goal.completedAt ? new Date(goal.completedAt) : undefined,
      lastCompletedDate: goal.lastCompletedDate ? new Date(goal.lastCompletedDate) : undefined,
    }));
  } catch {
    return [];
  }
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const calculateStreak = (goals: Goal[], goalId: string): { current: number; max: number } => {
  const goal = goals.find(g => g.id === goalId);
  if (!goal) return { current: 0, max: 0 };
  
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  let currentStreak = goal.streak;
  let maxStreak = goal.maxStreak;
  
  // If completed today, increment streak
  if (goal.completed && goal.lastCompletedDate) {
    const lastCompleted = new Date(goal.lastCompletedDate);
    const isToday = lastCompleted.toDateString() === today.toDateString();
    const isYesterday = lastCompleted.toDateString() === yesterday.toDateString();
    
    if (isToday || isYesterday) {
      currentStreak = Math.max(currentStreak, 1);
    } else {
      currentStreak = 0;
    }
  } else {
    currentStreak = 0;
  }
  
  maxStreak = Math.max(maxStreak, currentStreak);
  
  return { current: currentStreak, max: maxStreak };
};
