import React, { useState, useMemo, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { JobContext } from '../context/JobContext';
import { Search, MapPin, SlidersHorizontal, Briefcase, DollarSign, Clock, Star, ChevronDown, X, Building } from 'lucide-react';
import '../styles/Listing.css';

const Listing = () => {
  const navigate = useNavigate();
  const { jobs } = useContext(JobContext);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [salary, setSalary] = useState('');
  const [employment, setEmployment] = useState('');

  const sortOptions = ['Most recent', 'Highest salary', 'Lowest salary', 'Popular'];
  const locationOptions = ['Australia', 'USA', 'UK', 'Canada', 'Melbourne', 'Sydney', 'Brisbane', 'Perth'];
  const experienceOptions = ['0-1', '1-3', '3-5', '5+'];
  const salaryOptions = ['0-20k', '20-40k', '40-60k', '60k+'];
  const employmentOptions = ['full-time', 'part-time', 'contract', 'temporary'];

  const filteredJobs = useMemo(() => {
    const filterText = query.trim().toLowerCase();

    const salaryRank = {
      '0-20k': 1,
      '20-40k': 2,
      '40-60k': 3,
      '60k+': 4,
    };

    const normalizeValue = (value) =>
      value?.toString().trim().toLowerCase().replace(/[-_]/g, ' ');

    const compareNormalized = (field, filter) => {
      if (!field || !filter) return false;
      const normalizedField = normalizeValue(field);
      const normalizedFilter = normalizeValue(filter);
      return (
        normalizedField === normalizedFilter ||
        normalizedField.includes(normalizedFilter) ||
        normalizedFilter.includes(normalizedField)
      );
    };

    const filtered = jobs.filter((job) => {
      const matchesQuery =
        !filterText ||
        [job.jobTitle, job.jobDescription, job.username, job.industry, job.city, job.country]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(filterText));

      const matchesLocation =
        !location ||
        job.city?.toLowerCase() === location.toLowerCase() ||
        job.country?.toLowerCase() === location.toLowerCase();

      const matchesExperience = !experience || compareNormalized(job.experience, experience);
      const matchesSalary = !salary || job.offeredSalary === salary;
      const matchesEmployment = !employment || compareNormalized(job.jobType, employment);

      return matchesQuery && matchesLocation && matchesExperience && matchesSalary && matchesEmployment;
    });

    if (sortBy === 'Highest salary') {
      return [...filtered].sort((a, b) => (salaryRank[b.offeredSalary] || 0) - (salaryRank[a.offeredSalary] || 0));
    }

    if (sortBy === 'Lowest salary') {
      return [...filtered].sort((a, b) => (salaryRank[a.offeredSalary] || 0) - (salaryRank[b.offeredSalary] || 0));
    }

    if (sortBy === 'Most recent' || sortBy === 'Popular') {
      return [...filtered].sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
    }

    return filtered;
  }, [jobs, query, sortBy, location, experience, salary, employment]);

  const getPostedLabel = (postedAt) => {
    if (!postedAt) return 'Posted just now';
    const postedDate = new Date(postedAt);
    const diffDays = Math.floor((Date.now() - postedDate.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Posted today';
    if (diffDays === 1) return 'Posted 1 day ago';
    return `Posted ${diffDays} days ago`;
  };

  const hasActiveFilters = query || location || experience || salary || employment || sortBy;
  const handleResetFilters = () => {
    setQuery('');
    setLocation('');
    setExperience('');
    setSalary('');
    setEmployment('');
    setSortBy('');
  };

  return (
    <div className="list">
      {/* Premium Hero Search Banner */}
      <div className="listing-hero-banner">
        <div className="listing-hero-content">
          <span className="hero-badge">Discover Opportunities</span>
          <h1 className="hero-title">Find Your Next Dream Career</h1>
          <p className="hero-subtitle">Search through thousands of live jobs and discover opportunities matching your profile.</p>
          
          {/* Main Search Panel */}
          <div className="search-panel">
            <div className="search-field">
              <Search className="search-field-icon" size={20} />
              <input 
                type="text" 
                placeholder="Job title, keywords or company..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-field-input"
              />
            </div>
            
            <div className="search-divider"></div>
            
            <div className="search-field">
              <MapPin className="search-field-icon" size={20} />
              <select 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="search-field-select"
              >
                <option value="">All Locations (Anywhere)</option>
                {locationOptions.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            
            <button className="search-panel-btn" type="button">
              Search Jobs
            </button>
          </div>
        </div>
      </div>

      <div className="listing-container">
        {/* Dynamic Filters Toolbar */}
        <div className="filters-toolbar">
          <div className="filters-left">
            <div className="filter-item">
              <SlidersHorizontal size={16} className="filter-icon-left text-blue-600" />
              <span className="filter-label">Sort By:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
                <option value="">Default</option>
                {sortOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="filter-item">
              <Briefcase size={16} className="filter-icon-left text-indigo-600" />
              <span className="filter-label">Experience:</span>
              <select value={experience} onChange={(e) => setExperience(e.target.value)} className="filter-select">
                <option value="">Any Experience</option>
                {experienceOptions.map(opt => (
                  <option key={opt} value={opt}>{opt} Years</option>
                ))}
              </select>
            </div>

            <div className="filter-item">
              <DollarSign size={16} className="filter-icon-left text-emerald-600" />
              <span className="filter-label">Salary:</span>
              <select value={salary} onChange={(e) => setSalary(e.target.value)} className="filter-select">
                <option value="">Any Salary</option>
                {salaryOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="filter-item">
              <Clock size={16} className="filter-icon-left text-amber-600" />
              <span className="filter-label">Job Type:</span>
              <select value={employment} onChange={(e) => setEmployment(e.target.value)} className="filter-select">
                <option value="">Any Type</option>
                {employmentOptions.map(opt => (
                  <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <button onClick={handleResetFilters} className="reset-filters-btn" type="button">
              <X size={14} />
              Reset Filters
            </button>
          )}
        </div>

        {/* Results Info */}
        <div className="results-meta">
          <p className="results-count">
            Showing <span>{filteredJobs.length}</span> jobs 
            {hasActiveFilters && " matching your criteria"}
          </p>
        </div>

        <div className="listing-wrapper">
          <div className="listing-left">
            <div className="job-list">
              {filteredJobs.length === 0 ? (
                <div className="job-list-empty-premium">
                  <div className="empty-icon-wrap">
                    <Building size={48} className="text-slate-300" />
                  </div>
                  <h3>No Jobs Found</h3>
                  <p>We couldn't find any job opportunities that match your filters. Try resetting the filters or modifying your search query.</p>
                  {hasActiveFilters && (
                    <button onClick={handleResetFilters} className="empty-reset-btn" type="button">
                      Clear Search & Filters
                    </button>
                  )}
                </div>
              ) : (
                filteredJobs.map((job) => {
                  const companyName = job.username || job.email || 'Amazon';
                  const locationLabel = job.city && job.country ? `${job.city}, ${job.country}` : job.location || 'Remote';
                  const experienceLabel = job.experience || '0-5';
                  const salaryLabel = job.offeredSalary || '₹ 3.5-4.5 Lacs PA';
                  const jobTypeLabel = job.jobType ? job.jobType.replace('-', ' ') : 'Full Time';
                  const privacyLabel = job.privacy || 'Private';
                  const urgencyLabel = job.urgency || 'Urgent';
                  const reviewCount = job.reviewCount || '31,450';
                  const rating = job.rating || '3.9';

                  return (
                    <article key={job.id} className="premium-job-card">
                      <div className="card-body">
                        {/* Company Logo Section */}
                        <div className="card-brand-logo">
                          {companyName.charAt(0).toUpperCase()}
                        </div>

                        {/* Details Section */}
                        <div className="card-details">
                          <div className="card-company-header">
                            <span className="company-title">{companyName}</span>
                            <div className="company-rating">
                              <Star size={14} className="fill-amber-400 text-amber-400" />
                              <span>{rating}</span>
                              <span className="rating-reviews">({reviewCount} reviews)</span>
                            </div>
                          </div>

                          <h3 
                            className="card-job-title"
                            onClick={() => navigate(`/subpage/${job.id}`)}
                          >
                            {job.jobTitle || 'Virtual Customer Support Role'}
                          </h3>

                          {/* Info Pills/Row */}
                          <div className="card-info-grid">
                            <div className="info-meta-item">
                              <MapPin size={16} className="text-slate-400 flex-shrink-0" />
                              <span>{locationLabel}</span>
                            </div>
                            <div className="info-meta-item">
                              <Briefcase size={16} className="text-slate-400 flex-shrink-0" />
                              <span>{experienceLabel} Years</span>
                            </div>
                            <div className="info-meta-item">
                              <DollarSign size={16} className="text-slate-400 flex-shrink-0" />
                              <span>{salaryLabel}</span>
                            </div>
                            <div className="info-meta-item">
                              <Clock size={16} className="text-slate-400 flex-shrink-0" />
                              <span>{getPostedLabel(job.postedAt)}</span>
                            </div>
                          </div>

                          {/* Attribute Badges */}
                          <div className="card-badges-row">
                            <span className="badge-pill badge-type">{jobTypeLabel}</span>
                            <span className="badge-pill badge-privacy">{privacyLabel}</span>
                            {urgencyLabel.toLowerCase() === 'urgent' && (
                              <span className="badge-pill badge-urgent">{urgencyLabel}</span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="card-actions-panel">
                          <button 
                            type="button" 
                            onClick={() => navigate(`/subpage/${job.id}`)} 
                            className="premium-apply-btn"
                          >
                            Apply Now
                          </button>
                          <button type="button" className="premium-bookmark-btn" title="Bookmark Job">
                            <Star size={18} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>

          <aside className="listing-right">
            <div className="premium-promo-card promo-gradient-primary">
              <div className="promo-info">
                <span className="promo-badge">Shine Application</span>
                <h3>Accelerate Your Job Search</h3>
                <p>Get instant updates on the go. Download the Shine Mobile App now.</p>
                <button type="button" className="promo-action-btn">Download App</button>
              </div>
             
            </div>

            <div className="premium-promo-card promo-gradient-secondary">
              <div className="promo-info">
                <span className="promo-badge">Resume Booster</span>
                <h3>Stand Out to Recruiters</h3>
                <p>Improve your profile score by 3x and get noticed by premium hirers instantly.</p>
                <button type="button" className="promo-action-btn-secondary">Get Featured</button>
              </div>
              <div className="promo-avatar-icon">
                <Building size={40} className="text-amber-500 animate-pulse" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Listing;
