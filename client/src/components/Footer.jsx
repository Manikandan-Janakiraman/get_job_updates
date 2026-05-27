import { Link } from "react-router-dom";
import { Globe, ArrowRight, Heart } from "lucide-react";
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 font-sans">
            {/* Top / Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                
                {/* Brand Column */}
                <div className="lg:col-span-2 space-y-6">
                    <div>
                        {/* Logo with filter to stand out on dark background */}
                        <img 
                            src={logo} 
                            alt="logo" 
                            className="w-40 md:w-48 object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity duration-300" 
                        />
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                        Connecting top talent with leading industries worldwide. Streamline your job hunt or recruiter pipeline with our smart career solutions.
                    </p>
                    
                    {/* Social Icons */}
                    <div className="flex items-center gap-3">
                        <a 
                            href="https://linkedin.com" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-inner shadow-slate-950/20"
                            aria-label="LinkedIn"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://twitter.com" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-inner shadow-slate-950/20"
                            aria-label="Twitter"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://github.com" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-inner shadow-slate-950/20"
                            aria-label="GitHub"
                        >
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://google.com" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-inner shadow-slate-950/20"
                            aria-label="Website"
                        >
                            <Globe size={18} />
                        </a>
                    </div>
                </div>

                {/* Column 2: Job Seeker */}
                <div>
                    <h2 className="text-white font-semibold text-xs tracking-wider uppercase mb-5">Job Seeker</h2>
                    <div className="flex flex-col space-y-3 text-sm">
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Courses</Link>
                        <Link to="/find" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Job Search</Link>
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Job Alerts</Link>
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Job Assistance</Link>
                        <Link to="/employee-dashboard" className="hover:text-indigo-400 hover:translate-x-1 transition-all duration-200 w-fit font-medium text-indigo-300">Candidate Dashboard</Link>
                    </div>
                </div>

                {/* Column 3: Job by City */}
                <div>
                    <h2 className="text-white font-semibold text-xs tracking-wider uppercase mb-5">Popular Cities</h2>
                    <div className="flex flex-col space-y-3 text-sm">
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Chennai</Link>
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Mumbai</Link>
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Hyderabad</Link>
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Pune</Link>
                        <Link to="/" className="hover:text-white hover:translate-x-1 transition-all duration-200 w-fit">Kolkata</Link>
                    </div>
                </div>

                {/* Column 4: Newsletter & Signup */}
                <div className="lg:col-span-1">
                    <h2 className="text-white font-semibold text-xs tracking-wider uppercase mb-5">Career Newsletter</h2>
                    <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                        Stay ahead with job recommendations, career tips, and hiring events.
                    </p>
                    <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
                        <div className="flex items-center bg-slate-900 rounded-xl border border-slate-800 focus-within:border-blue-500/50 transition duration-300 p-1">
                            <input 
                                type="email" 
                                placeholder="Your email address" 
                                className="bg-transparent border-0 text-white placeholder-slate-500 rounded-l-lg pl-3 pr-2 py-2 text-xs focus:outline-none focus:ring-0 w-full"
                                required
                            />
                            <button 
                                type="submit" 
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-2 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95 cursor-pointer"
                                aria-label="Subscribe"
                            >
                                <ArrowRight size={14} />
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="border-t border-slate-900 bg-slate-950/50">
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
                    
                    {/* Copyright & Core Signature */}
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-slate-500">
                        <p>© 2026 Getjobupdates. All Rights Reserved.</p>
                        {/* <span className="hidden md:inline text-slate-800">|</span> */}
                        {/* <p className="flex items-center gap-1">
                            Made with <Heart size={10} className="text-rose-500 fill-rose-500 animate-pulse" /> for job seekers & recruiters.
                        </p> */}
                    </div>

                    {/* Footer Legal Links */}
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-slate-500">
                        <Link to="/" className="hover:text-blue-400 transition-colors w-fit">Terms & Conditions</Link>
                        <Link to="/" className="hover:text-blue-400 transition-colors w-fit">Privacy Policy</Link>
                        <Link to="/" className="hover:text-blue-400 transition-colors w-fit">Sitemap</Link>
                        <Link to="/" className="hover:text-blue-400 transition-colors w-fit">Report Abuse</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;