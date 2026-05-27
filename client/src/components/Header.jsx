import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Briefcase, User, LogIn, Sparkles, Send } from "lucide-react";
import logo from "../assets/logo.png";
import RegisterModal from "./Register";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState("login");
    const [signupType, setSignupType] = useState("candidate");
    const [scrolled, setScrolled] = useState(false);

    // Add scroll listener to update header style dynamically
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const openAuth = (mode) => {
        setAuthMode(mode);
        setAuthOpen(true);
        if (mode === "signup") {
            setSignupType("candidate");
        }
    };

    const handleModeSwitch = (mode, type) => {
        setAuthMode(mode);
        if (type) setSignupType(type);
    };

    return (
        <>
            <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
                scrolled 
                    ? "backdrop-blur-md bg-white/85 border-b border-slate-100 shadow-sm shadow-slate-100/50 py-3" 
                    : "bg-white border-b border-slate-50 py-5"
            }`}>

                {/* Top Navbar */}
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group transition-transform duration-300 hover:scale-[1.02]">
                        <img src={logo} alt="logo" className="w-36 md:w-44 object-contain" />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8 text-slate-600">
                        <Link to="/" className="relative text-sm font-semibold hover:text-blue-600 transition-colors duration-200 py-1.5 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
                            Home
                        </Link>

                        <Link to="/find" className="relative text-sm font-semibold hover:text-blue-600 transition-colors duration-200 py-1.5 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
                            Find Jobs
                        </Link>

                        <Link to="/contact" className="relative text-sm font-semibold hover:text-blue-600 transition-colors duration-200 py-1.5 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
                            Contact Us
                        </Link>

                        <Link 
                            to="/employee-dashboard" 
                            className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition bg-indigo-50/50 hover:bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100/80 hover:border-indigo-200/80 shadow-sm shadow-indigo-100/10 hover:-translate-y-0.5 active:translate-y-0 duration-300"
                        >
                            <User size={13} />
                            Candidate Space
                        </Link>

                        <Link 
                            to="/dashboard" 
                            className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition bg-blue-50/50 hover:bg-blue-50 px-4 py-2 rounded-full border border-blue-100/80 hover:border-blue-200/80 shadow-sm shadow-blue-100/10 hover:-translate-y-0.5 active:translate-y-0 duration-300"
                        >
                            <Briefcase size={13} />
                            Recruiter Space
                        </Link>
                    </div>

                    {/* Desktop Buttons */}
                    <div className="hidden lg:flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => openAuth("login")}
                            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all duration-300 cursor-pointer"
                        >
                            <LogIn size={15} />
                            Login/Register
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors duration-200 cursor-pointer"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg border-b border-slate-100 shadow-xl py-6 px-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300 lg:hidden">

                        <Link
                            to="/"
                            className="flex items-center gap-2 font-semibold text-slate-700 hover:text-blue-600 p-2 rounded-lg hover:bg-slate-50 transition"
                            onClick={() => setMenuOpen(false)}
                        >
                            Home
                        </Link>

                        <Link
                            to="/find"
                            className="flex items-center gap-2 font-semibold text-slate-700 hover:text-blue-600 p-2 rounded-lg hover:bg-slate-50 transition"
                            onClick={() => setMenuOpen(false)}
                        >
                            Find Jobs
                        </Link>

                        <Link
                            to="/contact"
                            className="flex items-center gap-2 font-semibold text-slate-700 hover:text-blue-600 p-2 rounded-lg hover:bg-slate-50 transition"
                            onClick={() => setMenuOpen(false)}
                        >
                            Contact Us
                        </Link>

                        <div className="h-[1px] bg-slate-100 my-1"></div>

                        <Link
                            to="/employee-dashboard"
                            className="flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50/50 hover:bg-indigo-50 px-4 py-3 rounded-xl border border-indigo-100"
                            onClick={() => setMenuOpen(false)}
                        >
                            <User size={16} />
                            Candidate Space
                        </Link>

                        <Link
                            to="/dashboard"
                            className="flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-800 bg-blue-50/50 hover:bg-blue-50 px-4 py-3 rounded-xl border border-blue-100"
                            onClick={() => setMenuOpen(false)}
                        >
                            <Briefcase size={16} />
                            Recruiter Space
                        </Link>

                        <div className="flex flex-col gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setMenuOpen(false);
                                    openAuth("login");
                                }}
                                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition cursor-pointer shadow-md"
                            >
                                <LogIn size={16} />
                                Login / Register
                            </button>
                        </div>
                    </div>
                )}
            </header>
            <RegisterModal
                isOpen={authOpen}
                mode={authMode}
                signupType={signupType}
                onClose={() => setAuthOpen(false)}
                onSwitchMode={handleModeSwitch}
            />
        </>
    );
};

export default Header;