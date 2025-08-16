export interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'mental' | 'physical' | 'professional';
  type: 'long-term' | 'mid-term' | 'daily';
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
  streak: number;
  maxStreak: number;
  lastCompletedDate?: Date;
}

export interface GoalStats {
  totalGoals: number;
  completedGoals: number;
  currentStreak: number;
  maxStreak: number;
}

export type CategoryName = {
  mental: string;
  physical: string;
  professional: string;
};
