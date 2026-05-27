import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';
import Profile from './Profile';
import ManageJob from './ManageJob';
import NewJob from './NewJob';
import Applicants from './Applicants';
import logo from '../assets/logo.png';
import {
  LayoutDashboard,
  Building,
  PlusCircle,
  Briefcase,
  Users,
  Key,
  LogOut,
  ArrowLeftRight,
  ChevronRight,
  TrendingUp,
  FileText,
  Mail,
  Bookmark,
  Bell,
  Sparkles,
  Search,
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const stats = [
    {
      id: 1,
      icon: <Briefcase className="w-6 h-6 text-blue-600" />,
      label: 'Posted Jobs',
      value: '22',
      change: '+3 new this week',
      color: '#e3f2fd',
      textColor: '#0052cc',
    },
    {
      id: 2,
      icon: <FileText className="w-6 h-6 text-pink-600" />,
      label: 'Applications',
      value: '9,382',
      change: '+142 today',
      color: '#fce4ec',
      textColor: '#c2185b',
    },
    {
      id: 3,
      icon: <Mail className="w-6 h-6 text-amber-600" />,
      label: 'Messages',
      value: '74',
      change: '12 unread',
      color: '#fff3e0',
      textColor: '#f57c00',
    },
    {
      id: 4,
      icon: <Bookmark className="w-6 h-6 text-emerald-600" />,
      label: 'Shortlisted',
      value: '32',
      change: '8 in progress',
      color: '#e8f5e9',
      textColor: '#2e7d32',
    },
  ];

  const notifications = [
    {
      id: 1,
      name: 'Henry Wilson',
      position: 'Product Designer',
      type: 'applied',
      icon: '👨‍💼',
      time: '10 mins ago'
    },
    {
      id: 2,
      name: 'Raul Costa',
      position: 'Product Manager, Risk',
      type: 'applied',
      icon: '👨‍💼',
      time: '34 mins ago'
    },
    {
      id: 3,
      name: 'Jack Milk',
      position: 'Technical Architect',
      type: 'applied',
      icon: '👨‍💼',
      time: '2 hours ago'
    },
    {
      id: 4,
      name: 'Michel Arian',
      position: 'Software Engineer',
      type: 'applied',
      icon: '👨‍💼',
      time: '4 hours ago'
    },
    {
      id: 5,
      name: 'Wade Warren',
      position: 'Web Developer',
      type: 'applied',
      icon: '👨‍💼',
      time: '1 day ago'
    },
    {
      id: 6,
      name: 'Michel Arian',
      position: 'Software Engineer',
      type: 'applied',
      icon: '👨‍💼',
      time: '2 days ago'
    },
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Home', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'profile', label: 'Company Profile', icon: <Building className="w-5 h-5" /> },
    { id: 'post-job', label: 'Post A New Job', icon: <PlusCircle className="w-5 h-5" /> },
    { id: 'manage', label: 'Manage Jobs', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'applicants', label: 'All Applicants', icon: <Users className="w-5 h-5" /> },
    { id: 'recruiter', label: 'Recruiter Controls', icon: <Key className="w-5 h-5" /> },
  ];

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          <Link to="/">
            <img src={logo} alt="Get Job Updates" className="logo-img" />
          </Link>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
              onClick={() => setActiveMenu(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Dynamic Switcher in Sidebar */}
        <div className="sidebar-footer">
          <Link
            to="/employee-dashboard"
            className="role-switcher-btn"
          >
            <span className="role-switcher-text">
              <ArrowLeftRight className="w-4 h-4 text-blue-600" />
              Switch to Candidate View
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-blue-600" />
          </Link>

          <Link
            to="/"
            className="nav-item logout-btn"
          >
            <span className="nav-icon"><LogOut className="w-5 h-5" /></span>
            <span className="nav-label">Logout</span>
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="dashboard-main">
        {activeMenu === 'dashboard' && (
          <>
            {/* Header section with rich aesthetic welcome banner */}
            <div className="recruiter-welcome-banner">
              <div className="banner-glow-effect"></div>
              <div className="banner-content">
                <span className="premium-badge">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" /> Recruiter Space
                </span>
                <h1 className="dashboard-title">Welcome Back, Invisionn!</h1>
                <p className="dashboard-subtitle">Ready to hire your next superstar team member?</p>
              </div>
            </div>

            {/* Stats Dashboard Grid */}
            <div className="stats-grid">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="stat-card"
                  style={{ '--card-accent-bg': stat.color }}
                >
                  <div className="stat-card-inner">
                    <div className="stat-icon-wrapper" style={{ backgroundColor: stat.color }}>
                      {stat.icon}
                    </div>
                    <div className="stat-content">
                      <p className="stat-value" style={{ color: stat.textColor }}>
                        {stat.value}
                      </p>
                      <p className="stat-label">{stat.label}</p>
                      <span className="stat-change-tag">{stat.change}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Interactive Spline Graph & Feed */}
            <div className="dashboard-content">
              <section className="profile-views-section">
                <div className="section-header">
                  <div>
                    <h2 className="section-title">Profile Visibility Analytics</h2>
                    <p className="section-subtitle-desc">Traffic volume visiting your active openings</p>
                  </div>
                  <select className="time-filter">
                    <option>Last 6 Months</option>
                    <option>Last 3 Months</option>
                    <option>Last Month</option>
                  </select>
                </div>

                <div className="chart-container">
                  <svg className="line-chart" viewBox="0 0 600 300">
                    <defs>
                      <linearGradient id="recruiterChartGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0052cc" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#0052cc" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Grid lines */}
                    <line x1="50" y1="250" x2="550" y2="250" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="50" y1="200" x2="550" y2="200" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="50" y1="150" x2="550" y2="150" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="50" y1="100" x2="550" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="50" y1="50" x2="550" y2="50" stroke="#f1f5f9" strokeWidth="1" />

                    {/* Gradient Fill Spline */}
                    <path
                      d="M 100,220 Q 150,240 200,180 T 300,100 T 400,200 T 450,130 L 450,250 L 100,250 Z"
                      fill="url(#recruiterChartGlow)"
                    />

                    {/* Curved spline line */}
                    <path
                      d="M 100,220 Q 150,240 200,180 T 300,100 T 400,200 T 450,130"
                      fill="none"
                      stroke="#0052cc"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    {/* Data points */}
                    <circle cx="100" cy="220" r="5" fill="#0052cc" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="200" cy="180" r="5" fill="#0052cc" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="300" cy="100" r="5" fill="#0052cc" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="400" cy="200" r="5" fill="#0052cc" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="450" cy="130" r="5" fill="#0052cc" stroke="#ffffff" strokeWidth="2" />

                    {/* X-Axis labels */}
                    <text x="100" y="280" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">Jan</text>
                    <text x="200" y="280" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">Mar</text>
                    <text x="300" y="280" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">May</text>
                    <text x="400" y="280" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">Jul</text>
                    <text x="450" y="280" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">Sep</text>

                    {/* Y-axis labels */}
                    <text x="35" y="55" textAnchor="end" fontSize="11" fontWeight="600" fill="#94a3b8">400</text>
                    <text x="35" y="105" textAnchor="end" fontSize="11" fontWeight="600" fill="#94a3b8">300</text>
                    <text x="35" y="155" textAnchor="end" fontSize="11" fontWeight="600" fill="#94a3b8">200</text>
                    <text x="35" y="205" textAnchor="end" fontSize="11" fontWeight="600" fill="#94a3b8">100</text>
                  </svg>
                </div>
              </section>

              {/* Sleek Notifications panel */}
              <section className="notifications-section">
                <div className="section-header">
                  <h2 className="section-title flex items-center gap-2">
                    Applications Feed <span className="feed-pulse-indicator" />
                  </h2>
                  <span className="notif-count-badge">Live Feed</span>
                </div>
                <div className="notifications-list">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="notification-item">
                      <span className="notif-icon">{notif.icon}</span>
                      <div className="notif-content">
                        <p className="notif-text">
                          <span className="notif-name">{notif.name}</span>
                          <span className="notif-action">applied for</span>
                          <span className="notif-position">{notif.position}</span>
                        </p>
                        <span className="notif-time-tag">{notif.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}
        {activeMenu === 'profile' && <Profile />}
        {activeMenu === 'manage' && <ManageJob onAddNew={() => setActiveMenu('post-job')} />}
        {activeMenu === 'applicants' && <Applicants />}
        {activeMenu === 'post-job' && <NewJob />}
        {activeMenu === 'recruiter' && (
          <section className="profile-views-section premium-card-access">
            <div className="section-header">
              <h2 className="section-title">Recruiter Access & Logs</h2>
            </div>
            <p className="recruiter-desc">
              Manage system permissions, generate token keys, and overview company activities. This premium control panel is restricted to verified HR point of contacts.
            </p>
            <div className="recruiter-action-grid">
              <div className="action-card">
                <h3 className="action-card-title flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Active Company Key</h3>
                <p className="action-card-desc">Token valid until June 2026</p>
                <button className="submit-btn mini-btn" type="button">Regenerate Token</button>
              </div>
              <div className="action-card">
                <h3 className="action-card-title flex items-center gap-2"><AlertCircle className="w-5 h-5 text-indigo-500" /> Member Management</h3>
                <p className="action-card-desc">3 HR recruiters registered</p>
                <button className="submit-btn mini-btn" type="button">Manage HR Users</button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
