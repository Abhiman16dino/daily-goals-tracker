import React from 'react';
import { Plus, Brain, Dumbbell, Briefcase, Target } from 'lucide-react';
import { Goal } from '../types/Goal';
import GoalItem from './GoalItem';

interface GoalSectionProps {
  title: string;
  type: 'long-term' | 'mid-term' | 'daily';
  goals: Goal[];
  onAddGoal: () => void;
  onCompleteGoal: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

const GoalSection: React.FC<GoalSectionProps> = ({ 
  title, 
  type, 
  goals, 
  onAddGoal, 
  onCompleteGoal, 
  onDeleteGoal 
}) => {
  const categoryIcons = {
    mental: Brain,
    physical: Dumbbell,
    professional: Briefcase
  };

  const categoryNames = {
    mental: 'Mind Development',
    physical: 'Physical Wellness',
    professional: 'Career Growth'
  };

  const groupedGoals = goals.reduce((acc, goal) => {
    if (!acc[goal.category]) {
      acc[goal.category] = [];
    }
    acc[goal.category].push(goal);
    return acc;
  }, {} as Record<string, Goal[]>);

  const getCategoryStats = (categoryGoals: Goal[]) => {
    const completed = categoryGoals.filter(g => g.completed).length;
    const total = categoryGoals.length;
    const totalStreak = categoryGoals.reduce((sum, g) => sum + g.streak, 0);
    return { completed, total, totalStreak };
  };

  return (
    <div className="goal-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <button className="add-goal-btn" onClick={onAddGoal}>
          <Plus size={16} />
          Add Goal
        </button>
      </div>

      <div className="categories">
        {(['mental', 'physical', 'professional'] as const).map(category => {
          const categoryGoals = groupedGoals[category] || [];
          const stats = getCategoryStats(categoryGoals);
          const IconComponent = categoryIcons[category];

          return (
            <div key={category} className="category">
              <div className="category-header">
                <div className="category-name">
                  <IconComponent size={18} />
                  {categoryNames[category]}
                </div>
                <div className="category-stats">
                  {stats.completed}/{stats.total} completed
                  {stats.totalStreak > 0 && (
                    <span className="streak-badge">
                      <Target size={12} />
                      {stats.totalStreak} total days
                    </span>
                  )}
                </div>
              </div>

              <div className="goals-list">
                {categoryGoals.length > 0 ? (
                  categoryGoals.map(goal => (
                    <GoalItem
                      key={goal.id}
                      goal={goal}
                      onComplete={onCompleteGoal}
                      onDelete={onDeleteGoal}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">
                      <IconComponent size={24} />
                    </div>
                    <p>No {type} goals yet. Add one to get started!</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GoalSection;
