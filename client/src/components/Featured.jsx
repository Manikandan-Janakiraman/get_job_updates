import React, { useState } from 'react';
import '../styles/Featured.css';
import {
  Briefcase,
  MapPin,
  Clock,
  Building,
  DollarSign,
  Bookmark,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

const Featured = () => {
  const [bookmarkedJobs, setBookmarkedJobs] = useState([2, 4]); // Initial bookmarked IDs

  const jobs = [
    {
      id: 1,
      category: 'Development',
      title: 'Senior Software Engineer (Android)',
      location: 'London, UK (Hybrid)',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Segment',
      companyLogo: '◐',
      logoColor: 'bg-indigo-600',
      salary: '$130,000 - $160,000'
    },
    {
      id: 2,
      category: 'Marketing',
      title: 'Senior Full Stack Developer, Growth Team',
      location: 'Remote (US/EU)',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Catalyst',
      companyLogo: '◉',
      logoColor: 'bg-blue-600',
      salary: '$120,000 - $150,000'
    },
    {
      id: 3,
      category: 'Design',
      title: 'Senior Product UI/UX Designer',
      location: 'New York, NY',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Invision',
      companyLogo: 'in',
      logoColor: 'bg-rose-500',
      salary: '$115,000 - $140,000'
    },
    {
      id: 4,
      category: 'Human Resource',
      title: 'HR Operations Manager',
      location: 'San Francisco, CA',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Upwork',
      companyLogo: 'Up',
      logoColor: 'bg-emerald-500',
      salary: '$95,000 - $120,000'
    },
    {
      id: 5,
      category: 'Health & Care',
      title: 'Clinical Platform Product Lead',
      location: 'Remote (US)',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Medium Health',
      companyLogo: 'M',
      logoColor: 'bg-slate-900',
      salary: '$140,000 - $175,000'
    },
    {
      id: 6,
      category: 'Customer Service',
      title: 'Technical Support Architect',
      location: 'London, UK',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Figma',
      companyLogo: '▶',
      logoColor: 'bg-fuchsia-600',
      salary: '$80,000 - $105,000'
    },
    {
      id: 7,
      category: 'Automotive Jobs',
      title: 'Autonomous Systems Engineer',
      location: 'Munich, Germany',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Spectrap',
      companyLogo: 'S',
      logoColor: 'bg-violet-600',
      salary: '$150,000 - $190,000'
    },
    {
      id: 8,
      category: 'Project Management',
      title: 'Senior Technical Program Manager',
      location: 'Seattle, WA',
      type: 'Full Time',
      postedTime: '3 days ago',
      company: 'Dropbox',
      companyLogo: '⬦',
      logoColor: 'bg-blue-500',
      salary: '$135,000 - $160,000'
    },
  ];

  const toggleBookmark = (id) => {
    if (bookmarkedJobs.includes(id)) {
      setBookmarkedJobs(bookmarkedJobs.filter(item => item !== id));
    } else {
      setBookmarkedJobs([...bookmarkedJobs, id]);
    }
  };

  return (
    <div className="featured-container">
      <div className="featured-header">
        <div className="featured-info">
          <span className="feat-badge">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Featured Positions
          </span>
          <h2 className="featured-title">Explore Featured Jobs</h2>
          <p className="featured-subtitle">Discover roles curated for you by high-growth startups and global corporations.</p>
        </div>
        <button className="featured-explore-all-btn">
          Explore All Openings
        </button>
      </div>

      <div className="jobs-grid">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            {/* Header: Logo and Bookmark */}
            <div className="job-card-header">
              <div className="company-logo-area">
                <div className={`comp-logo-box ${job.logoColor}`}>
                  {job.companyLogo}
                </div>
                <div>
                  <h4 className="comp-name">{job.company}</h4>
                  <span className="job-posted-time">{job.postedTime}</span>
                </div>
              </div>
              <button
                className={`bookmark-btn ${bookmarkedJobs.includes(job.id) ? 'active' : ''}`}
                onClick={() => toggleBookmark(job.id)}
              >
                <Bookmark className="bookmark-icon" />
              </button>
            </div>

            {/* Title & Category */}
            <div className="job-card-body">
              <span className="job-cat-pill">{job.category}</span>
              <h3 className="job-card-title">{job.title}</h3>
            </div>

            {/* Info details */}
            <div className="job-card-details">
              <div className="job-detail-row">
                <span className="job-detail-pill">
                  <MapPin className="job-detail-icon" /> {job.location}
                </span>
                <span className="job-detail-pill">
                  <DollarSign className="job-detail-icon" /> {job.salary}
                </span>
              </div>
              <div className="job-detail-row justify-between pt-4 border-t border-slate-100">
                <span className="job-type-badge">{job.type}</span>
                <button className="apply-trigger-btn">
                  Quick Apply <ArrowUpRight className="apply-trigger-icon" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;
