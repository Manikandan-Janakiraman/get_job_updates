import React, { useState } from 'react';
import '../styles/Banner.css';
import bannerImage from '../assets/brand/image.png';
import { Search, MapPin, Sparkles, Briefcase, Users, Star } from 'lucide-react';

const Banner = () => {
  const [what, setWhat] = useState('');
  const [where, setWhere] = useState('');

  const popularSearches = [
    'Designer',
    'Developer',
    'Web',
    'iOS',
    'PHP',
    'Senior',
    'Engineer',
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search:', { what, where });
  };

  return (
    <div className="banner-container">
      {/* Background grids and glowing elements */}
      <div className="banner-bg-grid"></div>
      <div className="banner-bg-glow banner-bg-glow-1"></div>
      <div className="banner-bg-glow banner-bg-glow-2"></div>

      <div className="banner-content">
        <div className="banner-left">
          <span className="banner-intro-tag">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" /> Your Future Career Starts Here
          </span>

          <h1 className="banner-title">
            Find & Explore Your <br />
            <span className="gradient-text">Dream Tech Job</span>
          </h1>

          <p className="banner-subtitle">
            Discover thousands of high-paying jobs in development, design, and product across global tech leaders and fast-growing startups.
          </p>

          {/* Premium Floating Search Form */}
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-field">
              <div className="input-wrapper">
                <Search className="search-field-icon" />
                <input
                  type="text"
                  placeholder="Job title, skills, or company"
                  value={what}
                  onChange={(e) => setWhat(e.target.value)}
                />
              </div>
            </div>

            <div className="search-field">
              <div className="input-wrapper">
                <MapPin className="search-field-icon" />
                <input
                  type="text"
                  placeholder="City, state, or Remote"
                  value={where}
                  onChange={(e) => setWhere(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="find-jobs-btn">
              Search Jobs
            </button>
          </form>

          {/* Popular Searches */}
          <div className="popular-searches">
            <span className="popular-label">Popular Keywords:</span>
            <div className="search-tags">
              {popularSearches.map((search, index) => (
                <span key={index} className="search-tag">
                  {search}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="banner-right">
          <div className="banner-illustration-wrapper">
            {/* Elegant Illustration Container */}
            <div className="banner-illustration">
              <img src={bannerImage} alt="Job updates illustration" className="hero-main-img" />
            </div>

            {/* Floating Premium Cards */}
            <div className="floating-stat-card card-top-left animate-bounce-slow">
              <div className="floating-stat-icon icon-blue">
                <Briefcase className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="stat-title">12K+ Jobs Live</h4>
                <p className="stat-desc">500+ added today</p>
              </div>
            </div>

            <div className="floating-stat-card card-bottom-right animate-bounce-delayed">
              <div className="floating-stat-icon icon-green">
                <Users className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="stat-title">4.8K+ Talents</h4>
                <p className="stat-desc">Matched this month</p>
              </div>
            </div>

            <div className="floating-stat-card card-middle-right">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="font-bold text-xs text-slate-800">4.9/5</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">Candidate rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
