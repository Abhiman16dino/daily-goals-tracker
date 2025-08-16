import React, { useState, useEffect } from 'react';
import './App.css';
import { Goal } from './types/Goal';
import { saveGoals, loadGoals, calculateStreak } from './utils/storage';
import GoalSection from './components/GoalSection';
import AddGoalModal from './components/AddGoalModal';

function App() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalGoalType, setModalGoalType] = useState<'long-term' | 'mid-term' | 'daily'>('daily');

  useEffect(() => {
    const loadedGoals = loadGoals();
    setGoals(loadedGoals);
  }, []);

  useEffect(() => {
    saveGoals(goals);
  }, [goals]);

  const handleAddGoal = (goal: Goal) => {
    setGoals(prev => [...prev, goal]);
  };

  const handleCompleteGoal = (goalId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const streakData = calculateStreak(prev, goalId);
        return {
          ...goal,
          completed: true,
          completedAt: new Date(),
          lastCompletedDate: new Date(),
          streak: streakData.current + 1,
          maxStreak: Math.max(streakData.max, streakData.current + 1)
        };
      }
      return goal;
    }));
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals(prev => prev.filter(goal => goal.id !== goalId));
  };

  const openModal = (type: 'long-term' | 'mid-term' | 'daily') => {
    setModalGoalType(type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const longTermGoals = goals.filter(goal => goal.type === 'long-term');
  const midTermGoals = goals.filter(goal => goal.type === 'mid-term');
  const dailyGoals = goals.filter(goal => goal.type === 'daily');

  const totalGoals = goals.length;
  const completedGoals = goals.filter(goal => goal.completed).length;
  const totalStreak = goals.reduce((sum, goal) => sum + goal.streak, 0);
  const maxStreak = Math.max(...goals.map(goal => goal.maxStreak), 0);

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Goal Tracker</h1>
          <p>Track your progress, build streaks, and achieve your dreams</p>
          <div className="stats-overview">
            <div className="stat-item">
              <span className="stat-number">{completedGoals}</span>
              <span className="stat-label">Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{totalGoals}</span>
              <span className="stat-label">Total Goals</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{totalStreak}</span>
              <span className="stat-label">Active Days</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{maxStreak}</span>
              <span className="stat-label">Best Streak</span>
            </div>
          </div>
        </header>

        <div className="goals-grid">
          <GoalSection
            title="Long-Term Goals"
            type="long-term"
            goals={longTermGoals}
            onAddGoal={() => openModal('long-term')}
            onCompleteGoal={handleCompleteGoal}
            onDeleteGoal={handleDeleteGoal}
          />
          
          <GoalSection
            title="Mid-Term Goals"
            type="mid-term"
            goals={midTermGoals}
            onAddGoal={() => openModal('mid-term')}
            onCompleteGoal={handleCompleteGoal}
            onDeleteGoal={handleDeleteGoal}
          />
          
          <GoalSection
            title="Daily Goals"
            type="daily"
            goals={dailyGoals}
            onAddGoal={() => openModal('daily')}
            onCompleteGoal={handleCompleteGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        </div>
      </div>

      <AddGoalModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onAdd={handleAddGoal}
        goalType={modalGoalType}
      />
    </div>
  );
}

export default App;
