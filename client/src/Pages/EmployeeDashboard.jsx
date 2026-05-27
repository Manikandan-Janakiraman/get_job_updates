import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Briefcase,
  Bookmark,
  Bell,
  ArrowLeftRight,
  Calendar,
  ChevronRight,
  TrendingUp,
  LogOut,
  Mail,
  Phone,
  MapPin,
  Upload,
  Plus,
  Trash2,
  Clock,
  Building,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  Sparkles,
  BookOpen
} from 'lucide-react';
import logo from '../assets/logo.png';

const EmployeeDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [greeting, setGreeting] = useState('Welcome back');
  const [skills, setSkills] = useState(['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Next.js']);
  const [newSkill, setNewSkill] = useState('');

  // Forms state
  const [profileData, setProfileData] = useState({
    fullName: 'Manikandan Janakiraman',
    headline: 'Senior Frontend Engineer & UI/UX Specialist',
    email: 'mani.janak@gmail.com',
    phone: '+91 98765 43210',
    location: 'Chennai, India',
    about: 'Passionate frontend engineer with 5+ years of experience crafting ultra-premium, interactive, and responsive web applications. Expert in React, modern CSS systems, and frontend architecture.',
    expectedSalary: '$120,000/year',
    experienceLevel: 'Senior Level'
  });

  const [experience, setExperience] = useState([
    { id: 1, role: 'Senior Frontend Developer', company: 'Invisionn Tech', duration: '2023 - Present', desc: 'Led development of user-facing components, design system, and premium dashboard panels.' },
    { id: 2, role: 'Software Engineer', company: 'DevFlow Studio', duration: '2021 - 2023', desc: 'Designed high-performance web applications and collaborated with product teams to build clean UIs.' }
  ]);

  const [education, setEducation] = useState([
    { id: 1, degree: 'B.E. Computer Science & Engineering', school: 'Anna University', duration: '2017 - 2021' }
  ]);

  const [savedJobs, setSavedJobs] = useState([
    { id: 1, title: 'Lead React Developer', company: 'Stripe', location: 'Remote', salary: '$140k - $160k', type: 'Full-time' },
    { id: 2, title: 'UI Architect', company: 'Linear', location: 'San Francisco, CA', salary: '$160k - $190k', type: 'Full-time' },
    { id: 3, title: 'Frontend Engineer', company: 'Vercel', location: 'Remote', salary: '$120k - $150k', type: 'Contract' }
  ]);

  const [jobAlerts, setJobAlerts] = useState({
    dailyAlerts: true,
    weeklyDigest: false,
    interviewReminders: true,
    applicationStatusUpdates: true,
    marketingEmails: false
  });

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) setGreeting('Good morning');
    else if (hours < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const stats = [
    {
      id: 1,
      icon: <Briefcase className="w-6 h-6 text-indigo-500" />,
      label: 'Applied Jobs',
      value: '28',
      change: '+4 this week',
      color: 'from-indigo-500/10 to-blue-500/10',
      borderColor: 'border-indigo-500/20',
      glow: 'shadow-indigo-500/5'
    },
    {
      id: 2,
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      label: 'Shortlisted',
      value: '5',
      change: '2 under review',
      color: 'from-emerald-500/10 to-teal-500/10',
      borderColor: 'border-emerald-500/20',
      glow: 'shadow-emerald-500/5'
    },
    {
      id: 3,
      icon: <Calendar className="w-6 h-6 text-purple-500" />,
      label: 'Interviews',
      value: '3',
      change: 'Next: Friday 4PM',
      color: 'from-purple-500/10 to-fuchsia-500/10',
      borderColor: 'border-purple-500/20',
      glow: 'shadow-purple-500/5'
    },
    {
      id: 4,
      icon: <TrendingUp className="w-6 h-6 text-amber-500" />,
      label: 'Profile Views',
      value: '482',
      change: '+24% this month',
      color: 'from-amber-500/10 to-orange-500/10',
      borderColor: 'border-amber-500/20',
      glow: 'shadow-amber-500/5'
    },
  ];

  const applications = [
    {
      id: 1,
      company: 'Google',
      role: 'Senior UI Developer',
      date: 'May 20, 2026',
      status: 'Shortlisted',
      progress: 3, // 1: Applied, 2: CV Matching, 3: Interviewing, 4: Offer/Rejected
      icon: '🏢',
      details: 'Technical Round 2 scheduled. Focus on System Design and React Performance.'
    },
    {
      id: 2,
      company: 'Airbnb',
      role: 'Frontend Engineer (Design Systems)',
      date: 'May 18, 2026',
      status: 'Interviewing',
      progress: 3,
      icon: '🏡',
      details: 'HM Interview completed. Awaiting panel review for final round schedule.'
    },
    {
      id: 3,
      company: 'Stripe',
      role: 'Staff React Engineer',
      date: 'May 12, 2026',
      status: 'Under Review',
      progress: 2,
      icon: '💳',
      details: 'Recruiter screen done. Hiring Manager is currently reviewing the profile.'
    },
    {
      id: 4,
      company: 'Netflix',
      role: 'UI Developer (L5)',
      date: 'May 08, 2026',
      status: 'Applied',
      progress: 1,
      icon: '🎬',
      details: 'Application submitted successfully. Waiting for initial resume assessment.'
    },
    {
      id: 5,
      company: 'Meta',
      role: 'Frontend Specialist',
      date: 'April 28, 2026',
      status: 'Offered',
      progress: 4,
      icon: '♾️',
      details: 'Offer letter received! Base salary $165k + stock options. Response requested by next Monday.'
    }
  ];

  const upcomingInterviews = [
    { id: 1, company: 'Google', role: 'Technical Panel 2', time: 'Friday, 4:00 PM', duration: '45 mins', interviewer: 'Sarah Connor (Staff SWE)' },
    { id: 2, company: 'Airbnb', role: 'System Design Round', time: 'Monday, 10:30 AM', duration: '60 mins', interviewer: 'Marcus Aurelius (Principal Arch)' }
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'profile', label: 'My Resume & Profile', icon: <User className="w-5 h-5" /> },
    { id: 'applied', label: 'Applied Jobs', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'saved', label: 'Saved Jobs', icon: <Bookmark className="w-5 h-5" /> },
    { id: 'alerts', label: 'Job Alerts Settings', icon: <Bell className="w-5 h-5" /> },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Shortlisted':
        return 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20';
      case 'Interviewing':
        return 'bg-purple-500/10 text-purple-600 border border-purple-500/20';
      case 'Under Review':
        return 'bg-blue-500/10 text-blue-600 border border-blue-500/20';
      case 'Offered':
        return 'bg-teal-500/10 text-teal-600 border border-teal-500/20';
      case 'Rejected':
        return 'bg-rose-500/10 text-rose-600 border border-rose-500/20';
      default:
        return 'bg-slate-500/10 text-slate-600 border border-slate-500/20';
    }
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const [expandedApp, setExpandedApp] = useState(null);

  return (
    <div className="flex min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-indigo-500 selection:text-white antialiased">
      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[140px]" />
      </div>

      {/* SIDEBAR */}
      <aside className="w-72 border-r border-slate-900 bg-slate-950/80 backdrop-blur-xl p-6 flex flex-col justify-between fixed h-screen z-10">
        <div>
          {/* Logo */}
          <div className="mb-10 flex items-center justify-between pb-6 border-b border-slate-900">
            <Link to="/" className="flex items-center gap-2 group">
              <img src={logo} alt="Get Job Updates" className="h-10 w-auto group-hover:scale-105 transition duration-300" />
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeMenu === item.id
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                }`}
              >
                <span className={`transition-all duration-300 ${activeMenu === item.id ? 'scale-110' : 'text-slate-500 group-hover:text-slate-100'}`}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3">
          <Link
            to="/dashboard"
            className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-indigo-400 hover:text-indigo-300 border border-slate-800 transition duration-300"
          >
            <span className="flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4" />
              Switch to Recruiter Dashboard
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 transition duration-300"
          >
            <LogOut className="w-5 h-5 text-slate-500 hover:text-rose-400" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-1 ml-72 p-10 min-h-screen relative z-10 overflow-y-auto">
        {/* TOP STATUS BAR */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-sm font-medium text-slate-500">Workspace / Candidate Portal</h2>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent flex items-center gap-2">
              Candidate Space <Sparkles className="w-6 h-6 text-indigo-400 animate-pulse" />
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-slate-900/60 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-md">
                MJ
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-slate-200">{profileData.fullName}</p>
                <p className="text-[10px] text-slate-500 font-medium">Candidate</p>
              </div>
            </div>
          </div>
        </div>

        {/* ACTIVE MENU VIEWS */}

        {/* 1. OVERVIEW VIEW */}
        {activeMenu === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Header Premium Card */}
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 p-8 md:p-10 border border-slate-800 shadow-xl shadow-indigo-950/10">
              <div className="absolute right-0 top-0 w-80 h-full opacity-10 pointer-events-none">
                <svg className="w-full h-full text-indigo-400" viewBox="0 0 100 100" fill="none" preserveAspectRatio="none">
                  <path d="M0,0 C30,40 70,60 100,100 L100,0 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="relative z-10 space-y-4 max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" /> Premium Member
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  {greeting}, {profileData.fullName.split(' ')[0]}!
                </h2>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  Your job application status is looking strong. You have <strong className="text-indigo-300 font-semibold">3 active interview calls</strong> scheduled for this week and next. Keep going!
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button onClick={() => setActiveMenu('applied')} className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition duration-300">
                    Track Applications
                  </button>
                  <button onClick={() => setActiveMenu('profile')} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700 transition duration-300">
                    View Live Resume
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className={`p-6 rounded-[1.5rem] bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-900 hover:${stat.borderColor} shadow-lg ${stat.glow} hover:shadow-xl transition-all duration-300 group`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} border border-slate-800`}>
                      {stat.icon}
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 bg-slate-900 px-2 py-1 rounded-md">
                      Live
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white group-hover:scale-105 origin-left transition duration-300">
                      {stat.value}
                    </h3>
                    <p className="text-xs font-medium text-slate-400 mt-1">{stat.label}</p>
                    <p className="text-[11px] font-semibold text-slate-500 mt-2.5 flex items-center gap-1">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                      {stat.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts & Interactive Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Views Premium Chart */}
              <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-900/60 shadow-xl space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-bold text-white">Profile Analytics</h2>
                    <p className="text-xs text-slate-500">Views of your resume & credentials</p>
                  </div>
                  <select className="bg-slate-900 border border-slate-800 text-slate-400 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500 transition duration-300">
                    <option>Last 6 Months</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>

                <div className="h-64 w-full flex items-center justify-center relative">
                  {/* Curated Curved Premium Chart SVG */}
                  <svg className="w-full h-full" viewBox="0 0 600 240" fill="none">
                    <defs>
                      <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="50%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>

                    {/* Chart horizontal gridlines */}
                    <line x1="40" y1="30" x2="560" y2="30" stroke="#1e293b" strokeDasharray="4 4" />
                    <line x1="40" y1="80" x2="560" y2="80" stroke="#1e293b" strokeDasharray="4 4" />
                    <line x1="40" y1="130" x2="560" y2="130" stroke="#1e293b" strokeDasharray="4 4" />
                    <line x1="40" y1="180" x2="560" y2="180" stroke="#1e293b" strokeDasharray="4 4" />

                    {/* Gradient Fill under the path */}
                    <path
                      d="M 60,160 Q 140,110 220,135 T 380,85 T 540,55 L 540,180 L 60,180 Z"
                      fill="url(#chartGlow)"
                    />

                    {/* Smooth Bezier Spline Line Chart */}
                    <path
                      d="M 60,160 Q 140,110 220,135 T 380,85 T 540,55"
                      fill="none"
                      stroke="url(#lineGrad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Glowing Points */}
                    <circle cx="60" cy="160" r="5" fill="#6366f1" className="animate-ping" />
                    <circle cx="60" cy="160" r="4.5" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />

                    <circle cx="220" cy="135" r="4.5" fill="#1e1b4b" stroke="#3b82f6" strokeWidth="2" />

                    <circle cx="380" cy="85" r="4.5" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="2" />

                    <circle cx="540" cy="55" r="5" fill="#8b5cf6" className="animate-ping" />
                    <circle cx="540" cy="55" r="4.5" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="2" />

                    {/* X-axis Month Labels */}
                    <text x="60" y="210" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="500">Jan</text>
                    <text x="156" y="210" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="500">Feb</text>
                    <text x="252" y="210" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="500">Mar</text>
                    <text x="348" y="210" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="500">Apr</text>
                    <text x="444" y="210" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="500">May</text>
                    <text x="540" y="210" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="500">Jun</text>

                    {/* Y-axis Labels */}
                    <text x="25" y="34" textAnchor="end" fill="#475569" fontSize="10" fontWeight="600">600</text>
                    <text x="25" y="84" textAnchor="end" fill="#475569" fontSize="10" fontWeight="600">400</text>
                    <text x="25" y="134" textAnchor="end" fill="#475569" fontSize="10" fontWeight="600">200</text>
                    <text x="25" y="184" textAnchor="end" fill="#475569" fontSize="10" fontWeight="600">0</text>
                  </svg>
                </div>
              </div>

              {/* Interviews Calendar Widgets */}
              <div className="p-6 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-900/60 shadow-xl space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      Interviews <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    </h2>
                    <Calendar className="w-5 h-5 text-indigo-400" />
                  </div>
                  <p className="text-xs text-slate-500">Your upcoming calendar schedule</p>

                  <div className="space-y-4">
                    {upcomingInterviews.map((interview) => (
                      <div key={interview.id} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-900 space-y-2 hover:border-slate-800 transition duration-300">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xs font-semibold text-slate-400">{interview.company}</h4>
                            <h3 className="text-sm font-bold text-white mt-0.5">{interview.role}</h3>
                          </div>
                          <span className="text-[10px] font-semibold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                            {interview.duration}
                          </span>
                        </div>
                        <div className="pt-2 flex justify-between items-center text-[11px] text-slate-500 border-t border-slate-900">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-slate-600" /> {interview.time}</span>
                          <span className="text-indigo-400 font-semibold hover:underline cursor-pointer">Join Call</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900 flex justify-between items-center text-xs">
                  <span className="text-slate-500">Total 3 invites pending</span>
                  <button onClick={() => setActiveMenu('applied')} className="text-indigo-400 hover:text-indigo-300 font-semibold hover:underline">
                    View application details
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Applications list on Overview */}
            <div className="p-6 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-900/60 shadow-xl space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-bold text-white">Recent Job Applications</h2>
                  <p className="text-xs text-slate-500">Updates on your latest submissions</p>
                </div>
                <button onClick={() => setActiveMenu('applied')} className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline">
                  View All Applications
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-900 text-xs font-semibold text-slate-500">
                      <th className="pb-3.5">Company</th>
                      <th className="pb-3.5">Role</th>
                      <th className="pb-3.5">Applied Date</th>
                      <th className="pb-3.5">Status</th>
                      <th className="pb-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/60 text-sm">
                    {applications.slice(0, 3).map((app) => (
                      <tr key={app.id} className="hover:bg-slate-900/20 transition duration-200">
                        <td className="py-4 font-bold text-white flex items-center gap-2">
                          <span className="text-lg">{app.icon}</span> {app.company}
                        </td>
                        <td className="py-4 text-slate-300 font-medium">{app.role}</td>
                        <td className="py-4 text-slate-500 text-xs">{app.date}</td>
                        <td className="py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusStyle(app.status)}`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button
                            onClick={() => setActiveMenu('applied')}
                            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. MY RESUME & PROFILE VIEW */}
        {activeMenu === 'profile' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="p-6 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-900/60 shadow-xl space-y-6">
              <h2 className="text-2xl font-extrabold text-white">Live Profile & Resume details</h2>
              <p className="text-xs text-slate-500 -mt-4">Keep your skills and details up to date to matching algorithms.</p>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-6 pt-4">
                {/* Profile Banner / Image Dropzone */}
                <div className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl bg-slate-950/70 border border-slate-900">
                  <div className="relative group cursor-pointer">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-black text-white text-3xl shadow-lg shadow-indigo-500/10">
                      MJ
                    </div>
                    <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                      <Upload className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="space-y-1 text-center md:text-left">
                    <h3 className="text-sm font-bold text-white">Upload New Profile Picture</h3>
                    <p className="text-xs text-slate-500">Supports JPG, PNG under 2MB. Recommended size 400x400.</p>
                    <button className="mt-2 text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 justify-center md:justify-start">
                      <Upload className="w-3.5 h-3.5" /> Upload Photo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-sm rounded-xl px-4 py-3 outline-none transition duration-300"
                      placeholder="Enter Full Name"
                    />
                  </div>

                  {/* Headline */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Headline / Title</label>
                    <input
                      type="text"
                      value={profileData.headline}
                      onChange={(e) => setProfileData({ ...profileData, headline: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-sm rounded-xl px-4 py-3 outline-none transition duration-300"
                      placeholder="e.g. Senior Software Architect"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-500" /> Email</label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-sm rounded-xl px-4 py-3 outline-none transition duration-300"
                      placeholder="Enter Email"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-500" /> Phone</label>
                    <input
                      type="text"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-sm rounded-xl px-4 py-3 outline-none transition duration-300"
                      placeholder="Enter Phone"
                    />
                  </div>

                  {/* Location */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-500" /> Location</label>
                    <input
                      type="text"
                      value={profileData.location}
                      onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-sm rounded-xl px-4 py-3 outline-none transition duration-300"
                      placeholder="e.g. City, Country"
                    />
                  </div>

                  {/* Expected Salary */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-slate-500" /> Expected Salary</label>
                    <input
                      type="text"
                      value={profileData.expectedSalary}
                      onChange={(e) => setProfileData({ ...profileData, expectedSalary: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-sm rounded-xl px-4 py-3 outline-none transition duration-300"
                      placeholder="e.g. $100k/year"
                    />
                  </div>
                </div>

                {/* Bio / About */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Professional Bio</label>
                  <textarea
                    value={profileData.about}
                    onChange={(e) => setProfileData({ ...profileData, about: e.target.value })}
                    rows={4}
                    className="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-sm rounded-xl px-4 py-3 outline-none transition duration-300"
                    placeholder="Tell recruiters about yourself..."
                  />
                </div>

                {/* Skills Tag Management */}
                <div className="space-y-3 pt-4 border-t border-slate-900">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Professional Skills</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {skills.map((skill) => (
                      <span key={skill} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {skill}
                        <button type="button" onClick={() => handleRemoveSkill(skill)} className="text-indigo-400 hover:text-indigo-200 focus:outline-none ml-1">
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2 max-w-sm">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add another skill..."
                      className="flex-1 bg-slate-950 border border-slate-900 focus:border-indigo-500 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none transition duration-300"
                    />
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1 transition duration-300"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </div>

                {/* Professional History */}
                <div className="pt-6 border-t border-slate-900 space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-slate-500" /> Work History
                    </label>
                    <button type="button" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline flex items-center gap-1">
                      <Plus className="w-3 h-3" /> Add Experience
                    </button>
                  </div>

                  <div className="space-y-3">
                    {experience.map((exp) => (
                      <div key={exp.id} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-900 flex justify-between gap-4">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-white">{exp.role}</h4>
                          <p className="text-xs text-indigo-400 font-semibold">{exp.company} &bull; <span className="text-slate-500">{exp.duration}</span></p>
                          <p className="text-xs text-slate-500 mt-2 leading-relaxed">{exp.desc}</p>
                        </div>
                        <button type="button" className="text-slate-600 hover:text-rose-400 transition h-fit">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="pt-6 border-t border-slate-900 space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-slate-500" /> Education Level
                    </label>
                    <button type="button" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline flex items-center gap-1">
                      <Plus className="w-3 h-3" /> Add School
                    </button>
                  </div>

                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-900 flex justify-between gap-4">
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                          <p className="text-xs text-indigo-400 font-semibold">{edu.school} &bull; <span className="text-slate-500">{edu.duration}</span></p>
                        </div>
                        <button type="button" className="text-slate-600 hover:text-rose-400 transition h-fit">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Resume Glowing Dropzone */}
                <div className="pt-6 border-t border-slate-900 space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Resume Upload</label>
                  <div className="border border-dashed border-indigo-500/25 bg-slate-950/50 hover:border-indigo-500/50 rounded-2xl p-8 text-center cursor-pointer transition duration-300 group flex flex-col items-center justify-center space-y-2">
                    <div className="p-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-110 transition duration-300">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-slate-200 font-bold text-sm">Drag & drop your resume PDF here</div>
                    <div className="text-xs text-slate-500">Supports PDF, DOCX under 4MB. Your current uploaded resume is <span className="text-indigo-400 font-semibold underline">Manikandan_CV.pdf</span></div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-900 flex justify-end">
                  <button type="submit" className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-2xl text-xs shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition duration-300">
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* 3. APPLIED JOBS VIEW */}
        {activeMenu === 'applied' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="p-6 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-900/60 shadow-xl space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Applied Jobs Tracker</h2>
                <p className="text-xs text-slate-500">Interactive live milestones of your active job searches</p>
              </div>

              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="p-5 rounded-2xl bg-slate-950/70 border border-slate-900 space-y-4 hover:border-slate-800 transition duration-300">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl">
                          {app.icon}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white flex items-center gap-2">
                            {app.role}
                          </h3>
                          <p className="text-xs font-semibold text-indigo-400 flex items-center gap-2 mt-0.5">
                            <Building className="w-3.5 h-3.5 text-slate-500" /> {app.company} &bull; <span className="text-slate-500">Applied {app.date}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-slate-900 pt-3 md:pt-0">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(app.status)}`}>
                          {app.status}
                        </span>
                        <button
                          onClick={() => setExpandedApp(expandedApp === app.id ? null : app.id)}
                          className="text-xs font-bold text-indigo-400 hover:text-indigo-300 hover:underline"
                        >
                          {expandedApp === app.id ? 'Hide Details' : 'Show Milestones'}
                        </button>
                      </div>
                    </div>

                    {/* Progress milestone steps tracker - toggled */}
                    {(expandedApp === app.id || app.id <= 2) && (
                      <div className="pt-4 border-t border-slate-900 space-y-4 animate-in slide-in-from-top-4 duration-300">
                        <div className="grid grid-cols-4 gap-2 relative">
                          {/* Progress Line */}
                          <div className="absolute top-4 left-[12.5%] right-[12.5%] h-0.5 bg-slate-800 z-0">
                            <div
                              className="h-full bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500 transition-all duration-500"
                              style={{ width: `${((app.progress - 1) / 3) * 100}%` }}
                            />
                          </div>

                          {/* Steps */}
                          <div className="text-center z-10 space-y-2">
                            <div className={`w-8.5 h-8.5 mx-auto rounded-full flex items-center justify-center border font-bold text-xs transition duration-300 ${
                              app.progress >= 1 ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 border-slate-800 text-slate-600'
                            }`}>
                              1
                            </div>
                            <span className="block text-[10px] font-bold text-slate-400">Applied</span>
                          </div>

                          <div className="text-center z-10 space-y-2">
                            <div className={`w-8.5 h-8.5 mx-auto rounded-full flex items-center justify-center border font-bold text-xs transition duration-300 ${
                              app.progress >= 2 ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 border-slate-800 text-slate-600'
                            }`}>
                              2
                            </div>
                            <span className="block text-[10px] font-bold text-slate-400">CV Match</span>
                          </div>

                          <div className="text-center z-10 space-y-2">
                            <div className={`w-8.5 h-8.5 mx-auto rounded-full flex items-center justify-center border font-bold text-xs transition duration-300 ${
                              app.progress >= 3 ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 border-slate-800 text-slate-600'
                            }`}>
                              3
                            </div>
                            <span className="block text-[10px] font-bold text-slate-400">Interviewing</span>
                          </div>

                          <div className="text-center z-10 space-y-2">
                            <div className={`w-8.5 h-8.5 mx-auto rounded-full flex items-center justify-center border font-bold text-xs transition duration-300 ${
                              app.progress >= 4 ? 'bg-emerald-600 border-emerald-400 text-white shadow-md shadow-emerald-600/30' : 'bg-slate-900 border-slate-800 text-slate-600'
                            }`}>
                              4
                            </div>
                            <span className="block text-[10px] font-bold text-slate-400">Outcome</span>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-900 text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
                          <AlertCircle className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                          <span><strong>Recruiter Update:</strong> {app.details}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. SAVED JOBS VIEW */}
        {activeMenu === 'saved' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="p-6 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-900/60 shadow-xl space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Bookmarked & Saved Jobs</h2>
                <p className="text-xs text-slate-500">Quick list of saved jobs to apply for later</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedJobs.map((job) => (
                  <div key={job.id} className="p-5 rounded-2xl bg-slate-950/70 border border-slate-900 space-y-4 hover:border-slate-850 hover:shadow-lg transition-all duration-300 group flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                          {job.type}
                        </span>
                        <button
                          onClick={() => setSavedJobs(savedJobs.filter(j => j.id !== job.id))}
                          className="text-slate-600 hover:text-rose-400 transition"
                        >
                          <Bookmark className="w-4 h-4 fill-indigo-500/20 text-indigo-500 group-hover:scale-105" />
                        </button>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-500">{job.company}</h4>
                        <h3 className="text-base font-bold text-white mt-0.5 group-hover:text-indigo-400 transition duration-300">{job.title}</h3>
                      </div>
                      <div className="flex gap-4 pt-1 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-600" /> {job.location}</span>
                        <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-slate-600" /> {job.salary}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-900 flex gap-2">
                      <button className="flex-1 py-2.5 bg-indigo-600/10 hover:bg-indigo-600 hover:text-white border border-indigo-500/20 text-indigo-300 text-xs font-bold rounded-xl transition duration-300">
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. JOB ALERTS VIEW */}
        {activeMenu === 'alerts' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="p-6 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-900/60 shadow-xl space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Job Alert preferences</h2>
                <p className="text-xs text-slate-500">Configure how and when you receive job updates</p>
              </div>

              <div className="space-y-6 pt-4">
                {/* Daily Alert Toggles */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 border border-slate-900">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white">Instant Job Alerts</h3>
                    <p className="text-xs text-slate-500">Get notified immediately when matches are posted.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={jobAlerts.dailyAlerts}
                      onChange={(e) => setJobAlerts({ ...jobAlerts, dailyAlerts: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                  </label>
                </div>

                {/* Weekly Digest Toggles */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 border border-slate-900">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white">Weekly Career Digests</h3>
                    <p className="text-xs text-slate-500">Get a weekend summary of trends, recommendations, and view analytics.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={jobAlerts.weeklyDigest}
                      onChange={(e) => setJobAlerts({ ...jobAlerts, weeklyDigest: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                  </label>
                </div>

                {/* Application status Updates */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 border border-slate-900">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white">Interview & Status Updates</h3>
                    <p className="text-xs text-slate-500">Receive alerts when recruiters shortlist or update your milestones.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={jobAlerts.applicationStatusUpdates}
                      onChange={(e) => setJobAlerts({ ...jobAlerts, applicationStatusUpdates: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                  </label>
                </div>

                <div className="pt-6 border-t border-slate-900 flex justify-between items-center">
                  <span className="text-xs text-slate-500">Settings sync in real-time</span>
                  <button
                    onClick={() => {
                      alert('Preferences saved successfully!');
                    }}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-bold rounded-xl transition duration-300"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployeeDashboard;
