import React, { useState, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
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
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMenuOpen(false);
  };

  const isRecruiter = user?.role === 'recruiter';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo" onClick={() => setIsMenuOpen(false)}>
          <Compass size={22} strokeWidth={2.2} />
          <span>Skillbridge</span>
        </NavLink>

        <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsMenuOpen(false)}>
            Home
          </NavLink>

          {user && !isRecruiter && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsMenuOpen(false)}>
                Dashboard
              </NavLink>
              <NavLink to="/my-progress" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsMenuOpen(false)}>
                Mistakes & Progress
              </NavLink>
            </>
          )}

          {user && isRecruiter && (
            <NavLink to="/hr-portal" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsMenuOpen(false)}>
              Recruiter Portal
            </NavLink>
          )}

          <div className="dropdown">
            <span className="nav-link dropdown-toggle">
              Roadmaps <ChevronDown size={15} strokeWidth={2} />
            </span>
            <div className="dropdown-content">
              <NavLink to="/roadmaps" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                Job Based
              </NavLink>
              <NavLink to="/skill-roadmap" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                Skill Based
              </NavLink>
            </div>
          </div>

          {!isRecruiter && (
            <div className="dropdown">
              <span className="nav-link dropdown-toggle">
                Tools <ChevronDown size={15} strokeWidth={2} />
              </span>
              <div className="dropdown-content">
                <NavLink to="/assessment" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Career Assessment
                </NavLink>
                <NavLink to="/skill-quiz" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Skill Assessment (Quiz)
                </NavLink>
                <NavLink to="/mock-interview" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Mock Interview
                </NavLink>
                <NavLink to="/my-progress" className={({ isActive }) => (isActive ? 'dropdown-item active icon-inline' : 'dropdown-item icon-inline')} onClick={() => setIsMenuOpen(false)}>
                  <BarChart3 size={15} /> My Progress & Mistakes
                </NavLink>
                <NavLink to="/resume-Builder" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Resume Builder
                </NavLink>
                <NavLink to="/cover-letter" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Cover Letter
                </NavLink>
                <NavLink to="/ats-resume" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  PDF Resume Maker
                </NavLink>
                <NavLink to="/portfolio-generator" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Portfolio Generator
                </NavLink>
                <NavLink to="/project-generator" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Project Generator
                </NavLink>
                <NavLink to="/github-analyzer" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  GitHub Analyzer
                </NavLink>
                <NavLink to="/video-script" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Video Resume Script
                </NavLink>
                <NavLink to="/cheat-sheet" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Interview Cheat Sheet
                </NavLink>
                <NavLink to="/salary-insight" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Market Salary Insights
                </NavLink>
                <NavLink to="/salary-negotiation" className={({ isActive }) => (isActive ? 'dropdown-item active icon-inline' : 'dropdown-item icon-inline')} onClick={() => setIsMenuOpen(false)}>
                  <Handshake size={15} /> HR Salary Negotiation
                </NavLink>
                <NavLink to="/outreach" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  Networking Suite
                </NavLink>
                <NavLink to="/certificates" className={({ isActive }) => (isActive ? 'dropdown-item active' : 'dropdown-item')} onClick={() => setIsMenuOpen(false)}>
                  My Achievements
                </NavLink>
                <NavLink to="/job-match" className={({ isActive }) => (isActive ? 'dropdown-item active icon-inline' : 'dropdown-item icon-inline')} onClick={() => setIsMenuOpen(false)}>
                  <Target size={15} /> Job Match Score
                </NavLink>
              </div>
            </div>
          )}

          <NavLink to="/leaderboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsMenuOpen(false)}>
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
                  <NavLink to="/profile" className={({ isActive }) => (isActive ? 'nav-link active icon-inline' : 'nav-link icon-inline')} onClick={() => setIsMenuOpen(false)}>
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
                <NavLink to="/login" className="guest-login-link" onClick={() => setIsMenuOpen(false)}>
                  Sign In
                </NavLink>
                <NavLink to="/signup" className="signup-btn" onClick={() => setIsMenuOpen(false)}>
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
