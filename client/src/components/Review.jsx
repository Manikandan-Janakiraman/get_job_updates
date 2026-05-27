import React, { useState } from 'react';
import '../styles/Review.css';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';

const Review = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      title: 'Helped me land my dream role!',
      text: "Without Get Job Updates, I'd be lost. They matched my profile with high-paying remote roles and kept me updated at every interview milestone. Best job platform ever!",
      name: 'Nicole Wells',
      position: 'Senior Web Developer',
      initials: 'NW',
      avatarColor: 'from-indigo-500 to-purple-600',
    },
    {
      id: 2,
      title: 'High-quality job feeds',
      text: "The selection of startups and top-tier tech firms on this platform is unmatched. Sourcing is clean, transparent, and direct. Sourced my consultant gig in 2 weeks!",
      name: 'Gabriel Nolan',
      position: 'Technical Consultant',
      initials: 'GN',
      avatarColor: 'from-blue-500 to-cyan-500',
    },
    {
      id: 3,
      title: 'Incredibly premium UX',
      text: "From tracking applied jobs in the candidate workspace to editing resume profiles with the tag systems, everything is beautifully intuitive. The design is absolutely gorgeous.",
      name: 'Ashley Jenkins',
      position: 'Lead UX Designer',
      initials: 'AJ',
      avatarColor: 'from-pink-500 to-rose-500',
    },
    {
      id: 4,
      title: 'Amazing recruiter control',
      text: "As an HR coordinator, managing job listings and tracking applicants has never been this smooth. The analytics charts are crystal-clear. Fully recommended!",
      name: 'John Smith',
      position: 'Recruiting Director',
      initials: 'JS',
      avatarColor: 'from-teal-500 to-emerald-500',
    },
    {
      id: 5,
      title: 'Highly matching results',
      text: "The job alerts match exactly what I configure in my dashboard. I don't get spammed with irrelevant postings. Truly candidate-first!",
      name: 'Emma Davis',
      position: 'VP of Product Marketing',
      initials: 'ED',
      avatarColor: 'from-amber-500 to-orange-500',
    },
    {
      id: 6,
      title: 'Extremely fast outcomes',
      text: "Applied for a Staff Frontend Engineer role and got shortlisted within 24 hours. The milestone tracking kept me fully updated. Highly recommended for senior developers!",
      name: 'Michael Brown',
      position: 'Staff Frontend Engineer',
      initials: 'MB',
      avatarColor: 'from-purple-500 to-pink-500',
    },
  ];

  const itemsPerView = 3;
  const totalSlides = Math.ceil(reviews.length / itemsPerView);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const startIndex = currentIndex * itemsPerView;
  const visibleReviews = reviews.slice(startIndex, startIndex + itemsPerView);

  return (
    <div className="review-container">
      <div className="review-header">
        <span className="review-badge">
          <MessageSquare className="w-3.5 h-3.5 text-blue-600" /> Candidate Success
        </span>
        <h2 className="review-title">What People Are Saying</h2>
        <p className="review-subtitle">Over 10,000+ candidates and recruiters find success using Get Job Updates.</p>
      </div>

      <div className="reviews-wrapper">
        <button className="slider-nav-btn prev-btn-glow" onClick={goToPrevious} aria-label="Previous testimonials">
          <ChevronLeft className="slider-arrow-icon" />
        </button>

        <div className="reviews-slider">
          <div className="reviews-grid">
            {visibleReviews.map((review) => (
              <div key={review.id} className="review-card">
                <Quote className="quote-icon" />
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="star-icon-gold" />
                  ))}
                </div>
                <h3 className="review-headline">&ldquo;{review.title}&rdquo;</h3>
                <p className="review-text">{review.text}</p>
                
                <div className="review-profile-footer">
                  <div className={`avatar-bubble bg-gradient-to-tr ${review.avatarColor}`}>
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="review-name">{review.name}</h4>
                    <p className="review-position">{review.position}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="slider-nav-btn next-btn-glow" onClick={goToNext} aria-label="Next testimonials">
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

export default Review;
