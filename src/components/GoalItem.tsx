import React from 'react';
import { CheckCircle, Trash2, Target } from 'lucide-react';
import { Goal } from '../types/Goal';

interface GoalItemProps {
  goal: Goal;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const GoalItem: React.FC<GoalItemProps> = ({ goal, onComplete, onDelete }) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="goal-item">
      <div className="goal-header">
        <div className="goal-title">{goal.title}</div>
        <div className="goal-actions">
          <button
            className={`btn ${goal.completed ? 'btn-completed' : 'btn-complete'}`}
            onClick={() => !goal.completed && onComplete(goal.id)}
            disabled={goal.completed}
            title={goal.completed ? 'Already completed' : 'Mark as complete'}
          >
            <CheckCircle size={16} />
          </button>
          <button
            className="btn btn-delete"
            onClick={() => onDelete(goal.id)}
            title="Delete goal"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      {goal.description && (
        <div className="goal-description">{goal.description}</div>
      )}
      
      <div className="goal-meta">
        <div className="streak-info">
          <span className="streak-badge">
            <Target size={12} />
            {goal.streak} day{goal.streak !== 1 ? 's' : ''}
          </span>
          <span className="max-streak">
            Best: {goal.maxStreak} day{goal.maxStreak !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="created-date">
          Created {formatDate(goal.createdAt)}
        </div>
      </div>
    </div>
  );
};

export default GoalItem;
