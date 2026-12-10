// src/pages/Profile.jsx
import React, { useState, useEffect, useContext } from 'react';
import {
  Bot,
  BarChart3,
  Cloud,
  Compass,
  Share2,
  Zap,
  Trophy,
  Target,
  Clock,
  FileText,
  Check,
} from 'lucide-react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './Profile.css';

const SKILL_LEVELS = [
  { name: 'Problem Solving', pct: 82 },
  { name: 'System Design', pct: 65 },
  { name: 'Communication', pct: 75 },
  { name: 'AI / ML', pct: 70 },
];

const CAREER_PATHS = [
  { Icon: Bot, label: 'AI Engineer' },
  { Icon: BarChart3, label: 'Data Scientist' },
  { Icon: Cloud, label: 'Cloud Architect' },
];

const Profile = () => {
  const { user } = useContext(AuthContext);

  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copyMsg, setCopyMsg] = useState('');
  const [profileStrength, setStrength] = useState(0);

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    api.get('/career/history')
      .then((res) => {
        if (res.data?.success) {
          const items = res.data.assessments || [];
          setHistory(items);
          const score = Math.min(20 + items.length * 12 + (user.badges?.length || 1) * 10 + (user.streak || 1) * 4, 100);
          setStrength(score);
        }
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [user]);

  const displayUser = user || {
    name: 'Guest Explorer',
    points: 150,
    streak: 3,
    badges: ['Newcomer', 'Fast Learner']
  };

  const shareProfile = () => {
    const url = `${window.location.origin}/profile`;
    navigator.clipboard.writeText(url).then(() => {
      setCopyMsg('Link copied to clipboard');
      setTimeout(() => setCopyMsg(''), 2500);
    });
  };

  if (isLoading) return (
    <div className="profile-loading">
      <div className="profile-loader" />
    </div>
  );

  const initials = displayUser.name
    ? displayUser.name.split(' ').map(w => w[0]).slice(0, 2).join('')
    : '?';

  const assessments = history.filter(h => !h.skills?.includes('Resume'));
  const resumeScans = history.filter(h => h.skills?.includes('Resume'));
  const badges = displayUser.badges || ['Newcomer'];
  const points = displayUser.points || 0;
  const streak = displayUser.streak || 1;

  const latestSkills = assessments.length > 0
    ? (assessments[0].skills || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 10)
    : ['React', 'Python', 'Node.js', 'SQL', 'AWS'];

  const recentActivity = history.slice(0, 5).map((item) => ({
    Icon: item.skills?.includes('Resume') ? FileText : Target,
    text: item.skills?.includes('Resume')
      ? <><strong>Resume Analyzed</strong> — AI feedback received</>
      : <><strong>Assessment</strong> for {item.interests || 'Career Path'}</>,
    time: new Date(item.createdAt).toLocaleDateString(),
  }));

  return (
    <div className="profile-page">
      {/* Banner */}
      <div className="profile-banner">
        <div className="banner-pattern" />
      </div>

      {/* Card */}
      <div className="profile-card-wrapper">

        {/* Avatar Row */}
        <div className="profile-avatar-row">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-name-block">
            <h1>{displayUser.name}</h1>
            <p className="profile-headline">
              <Compass size={15} />
              <span>Career Explorer · {points} XP · {streak} Day Streak</span>
            </p>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <button className="profile-share-btn" onClick={shareProfile}>
              {copyMsg ? <Check size={15} /> : <Share2 size={15} />}
              <span>{copyMsg ? 'Copied' : 'Share Profile'}</span>
            </button>
            {copyMsg && <span className="copy-toast">{copyMsg}</span>}
          </div>
        </div>

        {/* Stats Row */}
        <div className="profile-stats-row">
          <div className="pstat">
            <div className="pstat-val">{assessments.length}</div>
            <div className="pstat-label">Assessments</div>
          </div>
          <div className="pstat">
            <div className="pstat-val">{resumeScans.length}</div>
            <div className="pstat-label">Resume Scans</div>
          </div>
          <div className="pstat">
            <div className="pstat-val">{badges.length}</div>
            <div className="pstat-label">Badges</div>
          </div>
          <div className="pstat">
            <div className="pstat-val">{profileStrength}%</div>
            <div className="pstat-label">Profile Score</div>
          </div>
        </div>

        {/* Grid */}
        <div className="profile-grid">

          {/* Skills */}
          <div className="profile-section">
            <div className="section-title">
              <Zap size={15} />
              <span>Skills</span>
            </div>
            <div className="skills-cloud">
              {latestSkills.map((s, i) => (
                <span key={i} className="skill-tag">{s}</span>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="profile-section">
            <div className="section-title">
              <Trophy size={15} />
              <span>Badges Earned</span>
            </div>
            <div className="badges-grid">
              {badges.map((b, i) => (
                <span key={i} className="badge-chip">{b}</span>
              ))}
            </div>
          </div>

          {/* Career Paths */}
          <div className="profile-section">
            <div className="section-title">
              <Target size={15} />
              <span>Career Paths Explored</span>
            </div>
            <ul className="career-path-list">
              {CAREER_PATHS.map((c, i) => {
                const PathIcon = c.Icon;
                return (
                  <li key={i} className="career-path-item">
                    <span className="career-path-icon"><PathIcon size={17} /></span>
                    <span>{c.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Skill Progress */}
          <div className="profile-section">
            <div className="section-title">
              <BarChart3 size={15} />
              <span>Skill Progress</span>
            </div>
            <div className="skill-progress-list">
              {SKILL_LEVELS.map((sp, i) => (
                <div key={i} className="sp-row">
                  <div className="sp-label">
                    <span>{sp.name}</span>
                    <span className="mono">{sp.pct}%</span>
                  </div>
                  <div className="sp-bar-bg">
                    <div className="sp-bar-fill" style={{ width: `${sp.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="profile-section" style={{ gridColumn: '1 / -1' }}>
            <div className="section-title">
              <Clock size={15} />
              <span>Recent Activity</span>
            </div>
            {recentActivity.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
                No activity yet. Start an assessment or upload a resume!
              </p>
            ) : (
              <div className="activity-list">
                {recentActivity.map((a, i) => {
                  const ActivityIcon = a.Icon;
                  return (
                    <div key={i} className="activity-item">
                      <div className="activity-icon"><ActivityIcon size={16} /></div>
                      <div className="activity-body">
                        <div className="activity-text">{a.text}</div>
                        <div className="activity-time">{a.time}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
