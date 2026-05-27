import React, { useState } from 'react';
import '../styles/Category.css';
import {
  Globe,
  TrendingUp,
  Target,
  Laptop,
  Brain,
  Headphones,
  ShieldCheck,
  Building2,
  Users2,
  Clock,
  Calendar,
  Home,
  Briefcase,
  GraduationCap,
  Sparkles
} from 'lucide-react';

const Category = () => {
  const [activeTab, setActiveTab] = useState('category');

  const categories = [
    { id: 1, name: 'Operations', icon: <Globe className="cat-lucide-icon text-blue-500" /> },
    { id: 2, name: 'Marketing', icon: <TrendingUp className="cat-lucide-icon text-indigo-500" /> },
    { id: 3, name: 'Sales', icon: <Target className="cat-lucide-icon text-rose-500" /> },
    { id: 4, name: 'IT & Software', icon: <Laptop className="cat-lucide-icon text-sky-500" /> },
    { id: 5, name: 'Data Science', icon: <Brain className="cat-lucide-icon text-purple-500" /> },
    { id: 6, name: 'Customer Service', icon: <Headphones className="cat-lucide-icon text-emerald-500" /> },
    { id: 7, name: 'Insurance', icon: <ShieldCheck className="cat-lucide-icon text-teal-500" /> },
    { id: 8, name: 'BFSI', icon: <Building2 className="cat-lucide-icon text-cyan-500" /> },
    { id: 9, name: 'HR', icon: <Users2 className="cat-lucide-icon text-amber-500" /> },
  ];

  const workModes = [
    { id: 1, name: 'Full-Time', icon: <Clock className="cat-lucide-icon text-blue-500" /> },
    { id: 2, name: 'Part-Time', icon: <Calendar className="cat-lucide-icon text-indigo-500" /> },
    { id: 3, name: 'Remote', icon: <Home className="cat-lucide-icon text-emerald-500" /> },
    { id: 4, name: 'Freelance', icon: <Briefcase className="cat-lucide-icon text-rose-500" /> },
    { id: 6, name: 'Internship', icon: <GraduationCap className="cat-lucide-icon text-purple-500" /> },
  ];

  const displayItems = activeTab === 'category' ? categories : workModes;

  return (
    <div className="category-container">
      <div className="category-header">
        <span className="cat-badge">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Browse Openings
        </span>
        <h2 className="category-section-title">Explore Jobs Globally</h2>
        <p className="category-section-subtitle">Choose how you want to search. Browse by structural business departments or by contract work styles.</p>
      </div>

      <div className="tabs-wrapper">
        <div className="segmented-control">
          <button
            className={`tab-btn ${activeTab === 'category' ? 'active' : ''}`}
            onClick={() => setActiveTab('category')}
          >
            By Department
          </button>
          <button
            className={`tab-btn ${activeTab === 'workmode' ? 'active' : ''}`}
            onClick={() => setActiveTab('workmode')}
          >
            By Work Style
          </button>
        </div>
      </div>

      <div className="categories-grid">
        {displayItems.map((item) => (
          <div key={item.id} className="category-card">
            <div className="category-icon-bg">
              {item.icon}
            </div>
            <p className="category-name">{item.name}</p>
            <span className="category-count">120+ active jobs</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
