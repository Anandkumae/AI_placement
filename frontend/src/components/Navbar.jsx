import React, { useState, useContext, useEffect, useRef } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  ChevronDown,
  BarChart3,
  Handshake,
  Target,
  User,
  Building2,
  LogOut,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import NotificationBell from './NotificationBell';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  useEffect(() => {
    closeAllMenus();
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeAllMenus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    closeAllMenus();
  };

  const isRecruiter = user?.role === 'recruiter';
  const isRoadmapsActive =
    location.pathname.startsWith('/roadmaps') || location.pathname.startsWith('/skill-roadmap');

  return (
    <nav className="navbar" ref={navRef}>
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo" onClick={closeAllMenus}>
          <Compass size={22} strokeWidth={2.2} />
          <span>Skillbridge</span>
        </NavLink>

        <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeAllMenus}>
            Home
          </NavLink>

          {user && !isRecruiter && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeAllMenus}>
                Dashboard
              </NavLink>
              <NavLink to="/my-progress" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeAllMenus}>
                Mistakes & Progress
              </NavLink>
            </>
          )}

          {user && isRecruiter && (
            <NavLink to="/hr-portal" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeAllMenus}>
              Recruiter Portal
            </NavLink>
          )}

          <div className={`dropdown ${openDropdown === 'roadmaps' ? 'open' : ''}`}>
            <button
              type="button"
              className={`nav-link dropdown-toggle ${isRoadmapsActive || openDropdown === 'roadmaps' ? 'active' : ''}`}
              onClick={() => toggleDropdown('roadmaps')}
              aria-expanded={openDropdown === 'roadmaps'}
              aria-haspopup="true"
            >
              <span>Roadmaps</span>
              <ChevronDown size={15} strokeWidth={2} className="dropdown-chevron" />
            </button>
            <div className="dropdown-content">
              <NavLink to="/roadmaps" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                Job Based
              </NavLink>
              <NavLink to="/skill-roadmap" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                Skill Based
              </NavLink>
            </div>
          </div>

          {!isRecruiter && (
            <div className={`dropdown ${openDropdown === 'tools' ? 'open' : ''}`}>
              <button
                type="button"
                className={`nav-link dropdown-toggle ${openDropdown === 'tools' ? 'active' : ''}`}
                onClick={() => toggleDropdown('tools')}
                aria-expanded={openDropdown === 'tools'}
                aria-haspopup="true"
              >
                <span>Tools</span>
                <ChevronDown size={15} strokeWidth={2} className="dropdown-chevron" />
              </button>
              <div className="dropdown-content">
                <NavLink to="/assessment" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Career Assessment
                </NavLink>
                <NavLink to="/skill-quiz" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Skill Assessment (Quiz)
                </NavLink>
                <NavLink to="/mock-interview" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Mock Interview
                </NavLink>
                <NavLink to="/my-progress" className={({ isActive }) => (isActive ? 'dropdown-item active icon-inline' : 'dropdown-item icon-inline')} onClick={closeAllMenus}>
                  <BarChart3 size={15} /> My Progress & Mistakes
                </NavLink>
                <NavLink to="/resume-Builder" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Resume Builder
                </NavLink>
                <NavLink to="/cover-letter" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Cover Letter
                </NavLink>
                <NavLink to="/ats-resume" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  PDF Resume Maker
                </NavLink>
                <NavLink to="/portfolio-generator" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Portfolio Generator
                </NavLink>
                <NavLink to="/project-generator" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Project Generator
                </NavLink>
                <NavLink to="/github-analyzer" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  GitHub Analyzer
                </NavLink>
                <NavLink to="/video-script" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Video Resume Script
                </NavLink>
                <NavLink to="/cheat-sheet" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Interview Cheat Sheet
                </NavLink>
                <NavLink to="/salary-insight" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Market Salary Insights
                </NavLink>
                <NavLink to="/salary-negotiation" className={({ isActive }) => (isActive ? 'dropdown-item active icon-inline' : 'dropdown-item icon-inline')} onClick={closeAllMenus}>
                  <Handshake size={15} /> HR Salary Negotiation
                </NavLink>
                <NavLink to="/outreach" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  Networking Suite
                </NavLink>
                <NavLink to="/certificates" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={closeAllMenus}>
                  My Achievements
                </NavLink>
                <NavLink to="/job-match" className={({ isActive }) => (isActive ? 'dropdown-item active icon-inline' : 'dropdown-item icon-inline')} onClick={closeAllMenus}>
                  <Target size={15} /> Job Match Score
                </NavLink>
              </div>
            </div>
          )}

          <NavLink to="/leaderboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeAllMenus}>
            Leaderboard
          </NavLink>

          <div className="auth-nav-links">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={17} strokeWidth={2} /> : <Sun size={17} strokeWidth={2} />}
              <span className="theme-toggle-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>

            {user ? (
              <div className="user-profile-nav">
                <NotificationBell />
                {!isRecruiter ? (
                  <NavLink to="/profile" className={({ isActive }) => (isActive ? 'nav-link active icon-inline' : 'nav-link icon-inline')} onClick={closeAllMenus}>
                    <User size={16} strokeWidth={2} />
                    <span>{user.name}</span>
                  </NavLink>
                ) : (
                  <span className="user-name icon-inline">
                    <Building2 size={16} strokeWidth={2} />
                    <span>{user.name}</span>
                  </span>
                )}
                <button type="button" className="logout-btn icon-inline" onClick={handleLogout}>
                  <LogOut size={15} strokeWidth={2} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="guest-auth-links">
                <NavLink to="/login" className="guest-login-link" onClick={closeAllMenus}>
                  Sign In
                </NavLink>
                <NavLink to="/signup" className="signup-btn" onClick={closeAllMenus}>
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>
        </div>

        <div className="mobile-controls">
          <button
            type="button"
            className="theme-toggle-btn mobile-theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button type="button" className="hamburger" onClick={toggleMenu} aria-label="Toggle Menu">
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
