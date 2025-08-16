import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Goal } from '../types/Goal';
import { generateId } from '../utils/storage';

interface AddGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (goal: Goal) => void;
  goalType: 'long-term' | 'mid-term' | 'daily';
}

const AddGoalModal: React.FC<AddGoalModalProps> = ({ isOpen, onClose, onAdd, goalType }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'mental' as 'mental' | 'physical' | 'professional'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;
    
    const newGoal: Goal = {
      id: generateId(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category,
      type: goalType,
      completed: false,
      createdAt: new Date(),
      streak: 0,
      maxStreak: 0
    };
    
    onAdd(newGoal);
    setFormData({ title: '', description: '', category: 'mental' });
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Add {goalType.charAt(0).toUpperCase() + goalType.slice(1)} Goal</h2>
          <button className="btn-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">
              Goal Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter your goal..."
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="category">
              Category
            </label>
            <select
              id="category"
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="mental">Mind Development</option>
              <option value="physical">Physical Wellness</option>
              <option value="professional">Career Growth</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="description">
              Description (optional)
            </label>
            <textarea
              id="description"
              name="description"
              className="form-textarea"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your goal and how you plan to achieve it..."
            />
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Goal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddGoalModal;
