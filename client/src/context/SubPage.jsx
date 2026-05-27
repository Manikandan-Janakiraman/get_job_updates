import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { JobContext } from './JobContext';
import { 
  ArrowLeft, MapPin, Briefcase, DollarSign, Clock, Star, 
  Building, Calendar, BookOpen, Award, Mail, Phone, User, CheckCircle 
} from 'lucide-react';
import '../styles/SubPage.css';

const SubPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { jobs } = React.useContext(JobContext);
    const job = jobs.find(j => j.id === id);

    if (!job) {
        return (
            <div className="subpage-not-found" style={{ textAlign: 'center', padding: '100px 20px' }}>
                <h2 style={{ fontSize: '2rem', color: '#1e293b', marginBottom: '20px' }}>Job opportunity not found</h2>
                <button className="premium-primary-btn" onClick={() => navigate('/find')}>
                    Back to Job List
                </button>
            </div>
        );
    }

    const getPostedLabel = (postedAt) => {
        if (!postedAt) return 'Posted just now';
        const postedDate = new Date(postedAt);
        const diffDays = Math.floor((Date.now() - postedDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return 'Posted today';
        if (diffDays === 1) return 'Posted 1 day ago';
        return `Posted ${diffDays} days ago`;
    };

    const jobData = {
        title: job.jobTitle || 'Job Title',
        company: job.recruiterCompanyName || job.username || 'Company',
        location: job.city && job.country ? `${job.city}, ${job.country}` : job.location || 'Remote',
        posted: getPostedLabel(job.postedAt),
        employment: job.jobType || 'Full Time',
        privacy: job.privacy || 'Private',
        urgency: job.urgency || 'Urgent',
        description: job.jobDescription || 'Job description not available.',
        requirements: job.requirements || 'No specific requirements listed.',
        department: job.department || 'Not specified',
        industry: job.industry || 'Not specified',
        education: job.education || 'Not specified',
        salary: job.offeredSalary || 'Not specified',
        recruiterCompanyName: job.recruiterCompanyName || job.username || 'Not specified',
        recruiterMobile: job.recruiterMobile || 'Not specified',
        recruiterEmail: job.recruiterEmail || job.email || 'Not specified',
        keySkills: job.keySkills || [],
        jobTags: job.jobTags || [],
        rating: job.rating || '4.2',
    };

    return (
        <div className="subpage-page">
            {/* Back Navigation */}
            <div className="subpage-back-nav">
                <button onClick={() => navigate(-1)} className="back-btn-text">
                    <ArrowLeft size={16} />
                    Back to Jobs
                </button>
            </div>

            {/* Premium Header Banner */}
            <section className="subpage-hero-premium">
                <div className="subpage-hero-left">
                    <div className="subpage-logo-premium">
                        {jobData.company.charAt(0).toUpperCase()}
                    </div>
                    <div className="subpage-hero-info">
                        <div className="company-info-row">
                            <span className="subpage-company-title">{jobData.company}</span>
                            <div className="subpage-rating-badge">
                                <Star size={12} className="fill-amber-400 text-amber-400" />
                                <span>{jobData.rating}</span>
                            </div>
                        </div>
                        <h1 className="subpage-job-title">{jobData.title}</h1>
                        
                        <div className="subpage-meta-row-premium">
                            <div className="meta-item">
                                <MapPin size={16} />
                                <span>{jobData.location}</span>
                            </div>
                            <div className="meta-item">
                                <Briefcase size={16} />
                                <span>{jobData.employment}</span>
                            </div>
                            <div className="meta-item">
                                <Clock size={16} />
                                <span>{jobData.posted}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="subpage-hero-actions-premium">
                    <button className="premium-primary-btn" type="button">
                        <CheckCircle size={18} />
                        Apply For Job
                    </button>
                    <button className="premium-bookmark-btn-sub" type="button" aria-label="Save job">
                        <Star size={20} />
                    </button>
                </div>
            </section>

            <div className="subpage-content-grid">
                <article className="subpage-details-card">
                    <div className="section-block">
                        <h2 className="section-title">Job Description</h2>
                        <div className="text-content">
                            <p>{jobData.description}</p>
                        </div>
                    </div>

                    <div className="section-block">
                        <h2 className="section-title">Requirements</h2>
                        <div className="text-content">
                            <p>{jobData.requirements}</p>
                        </div>
                    </div>

                    {jobData.keySkills.length > 0 && (
                        <div className="section-block">
                            <h2 className="section-title">Key Skills & Core Competencies</h2>
                            <div className="skills-badge-list">
                                {jobData.keySkills.map((skill, index) => (
                                    <span key={index} className="skill-badge-pill">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Recruiter Information Details */}
                    <div className="premium-recruiter-card">
                        <div className="recruiter-card-header">
                            <div className="recruiter-avatar">
                                <User size={24} className="text-blue-600" />
                            </div>
                            <div>
                                <h3 className="recruiter-card-title">Recruiter Details</h3>
                                <p className="recruiter-card-subtitle">Get in touch regarding this posting</p>
                            </div>
                        </div>
                        
                        <div className="recruiter-info-grid">
                            <div className="recruiter-info-item">
                                <span className="info-label">Company</span>
                                <span className="info-value">{jobData.recruiterCompanyName}</span>
                            </div>
                            <div className="recruiter-info-item">
                                <span className="info-label">Mobile</span>
                                <span className="info-value">
                                    <a href={`tel:${jobData.recruiterMobile}`}>{jobData.recruiterMobile}</a>
                                </span>
                            </div>
                            <div className="recruiter-info-item">
                                <span className="info-label">Email</span>
                                <span className="info-value">
                                    <a href={`mailto:${jobData.recruiterEmail}`}>{jobData.recruiterEmail}</a>
                                </span>
                            </div>
                        </div>
                    </div>
                </article>

                <aside className="subpage-overview-sidebar">
                    <div className="overview-card-wrapper">
                        <h2 className="sidebar-section-title">Job Overview</h2>
                        <div className="sidebar-overview-list">
                            <div className="overview-list-item">
                                <div className="overview-icon-wrap bg-blue-50 text-blue-600">
                                    <Calendar size={18} />
                                </div>
                                <div className="overview-text">
                                    <span className="item-label">Date Posted</span>
                                    <span className="item-value">{jobData.posted}</span>
                                </div>
                            </div>

                            <div className="overview-list-item">
                                <div className="overview-icon-wrap bg-indigo-50 text-indigo-600">
                                    <Briefcase size={18} />
                                </div>
                                <div className="overview-text">
                                    <span className="item-label">Employment Type</span>
                                    <span className="item-value">{jobData.employment}</span>
                                </div>
                            </div>

                            <div className="overview-list-item">
                                <div className="overview-icon-wrap bg-emerald-50 text-emerald-600">
                                    <DollarSign size={18} />
                                </div>
                                <div className="overview-text">
                                    <span className="item-label">Offered Salary</span>
                                    <span className="item-value">{jobData.salary}</span>
                                </div>
                            </div>

                            <div className="overview-list-item">
                                <div className="overview-icon-wrap bg-purple-50 text-purple-600">
                                    <Building size={18} />
                                </div>
                                <div className="overview-text">
                                    <span className="item-label">Department</span>
                                    <span className="item-value">{jobData.department}</span>
                                </div>
                            </div>

                            <div className="overview-list-item">
                                <div className="overview-icon-wrap bg-amber-50 text-amber-600">
                                    <BookOpen size={18} />
                                </div>
                                <div className="overview-text">
                                    <span className="item-label">Education</span>
                                    <span className="item-value">{jobData.education}</span>
                                </div>
                            </div>

                            <div className="overview-list-item">
                                <div className="overview-icon-wrap bg-rose-50 text-rose-600">
                                    <Award size={18} />
                                </div>
                                <div className="overview-text">
                                    <span className="item-label">Industry</span>
                                    <span className="item-value">{jobData.industry}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {jobData.jobTags.length > 0 && (
                        <div className="overview-card-wrapper mt-6">
                            <h3 className="sidebar-section-title">Job Tags</h3>
                            <div className="sidebar-tags-list">
                                {jobData.jobTags.map((tag, idx) => (
                                    <span key={idx} className="sidebar-tag-pill">{tag}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
};

export default SubPage;
