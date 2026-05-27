import React, { useState, useEffect } from 'react';
import '../styles/TopCompanies.css';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import logo1 from '../assets/brand/1.webp';
import logo2 from '../assets/brand/2.webp';
import logo3 from '../assets/brand/3.webp';
import logo4 from '../assets/brand/4.webp';
import logo5 from '../assets/brand/5.webp';
import logo6 from '../assets/brand/6.webp';
import logo7 from '../assets/brand/7.webp';
import logo8 from '../assets/brand/8.webp';
import logo9 from '../assets/brand/9.webp';
import logo10 from '../assets/brand/10.webp';

const TopCompanies = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const companies = [
    { id: 1, name: 'L&T', logo: logo1, openings: '42 open jobs' },
    { id: 2, name: 'Cognizant', logo: logo2, openings: '124 open jobs' },
    { id: 3, name: 'Infosys', logo: logo3, openings: '82 open jobs' },
    { id: 4, name: 'Capgemini', logo: logo4, openings: '96 open jobs' },
    { id: 5, name: 'Quess', logo: logo5, openings: '15 open jobs' },
    { id: 6, name: 'Quess Tech', logo: logo6, openings: '38 open jobs' },
    { id: 7, name: 'Xoriant', logo: logo7, openings: '24 open jobs' },
    { id: 8, name: 'Zomato', logo: logo8, openings: '53 open jobs' },
    { id: 9, name: 'Paytm', logo: logo9, openings: '67 open jobs' },
    { id: 10, name: 'Flipkart', logo: logo10, openings: '110 open jobs' },
  ];

  const itemsPerView = 5;
  const totalSlides = Math.ceil(companies.length / itemsPerView);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const startIndex = currentIndex * itemsPerView;
  const visibleCompanies = companies.slice(startIndex, startIndex + itemsPerView);

  return (
    <div className="top-companies-container">
      <div className="companies-header">
        <span className="companies-badge">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Leading Partnerships
        </span>
        <h2 className="companies-title">Top Leading Companies</h2>
        <p className="companies-subtitle">Over 1,200+ top brands and fast-growing organizations source talent through our system.</p>
      </div>

      <div className="slider-wrapper">
        <button className="slider-nav-btn prev-btn-glow" onClick={goToPrevious} aria-label="Previous slide">
          <ChevronLeft className="slider-arrow-icon" />
        </button>

        <div className="companies-slider">
          <div className="companies-track">
            {visibleCompanies.map((company) => (
              <div key={company.id} className="company-item-card">
                <div className="company-logo-circle">
                  <img src={company.logo} alt={`${company.name} logo`} className="comp-brand-img" />
                </div>
                <h3 className="company-name-heading">{company.name}</h3>
                <span className="company-openings-count">{company.openings}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="slider-nav-btn next-btn-glow" onClick={goToNext} aria-label="Next slide">
          <ChevronRight className="slider-arrow-icon" />
        </button>
      </div>

      <div className="slider-indicators-pill">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            className={`indicator-dot ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TopCompanies;
