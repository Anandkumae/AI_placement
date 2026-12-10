import React, { useState, useEffect, useContext, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
    BarChart3,
    BrainCircuit,
    Mic,
    Target,
    Bot,
    CheckCircle2,
    RotateCcw,
    ArrowRight,
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { getProgressSummary, getMistakes, explainMistake, resolveMistake } from '../services/api';
import './ProgressAndMistakes.css';

const ProgressAndMistakes = () => {
    const { user, refreshUser } = useContext(AuthContext);
    const [summary, setSummary] = useState(null);
    const [mistakes, setMistakes] = useState([]);
    const [statusFilter, setStatusFilter] = useState('unresolved');
    const [topicFilter, setTopicFilter] = useState('');
    const [loading, setLoading] = useState(true);
    const [explainingId, setExplainingId] = useState(null);
    const [resolvingId, setResolvingId] = useState(null);
    const [bannerMsg, setBannerMsg] = useState('');

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const [progressRes, mistakesRes] = await Promise.all([
                getProgressSummary(),
                getMistakes(statusFilter, topicFilter),
            ]);
            if (progressRes.success) {
                setSummary(progressRes);
            }
            if (mistakesRes.success) {
                setMistakes(mistakesRes.mistakes || []);
            }
        } catch (err) {
            console.error('Failed to load progress and mistakes:', err);
        } finally {
            setLoading(false);
        }
    }, [statusFilter, topicFilter]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleExplain = async (id) => {
        setExplainingId(id);
        try {
            const res = await explainMistake(id);
            if (res.success && res.mistake) {
                setMistakes((prev) => prev.map((m) => (m.id === id ? res.mistake : m)));
            }
        } catch (err) {
            console.error('Failed to generate explanation:', err);
        } finally {
            setExplainingId(null);
        }
    };

    const handleResolveToggle = async (mistake) => {
        setResolvingId(mistake.id);
        try {
            const res = await resolveMistake(mistake.id, !mistake.resolved);
            if (res.success) {
                if (res.pointsAwarded > 0) {
                    setBannerMsg(`Marked as learned! +${res.pointsAwarded} XP earned.`);
                    setTimeout(() => setBannerMsg(''), 3500);
                    await refreshUser();
                }
                await loadData();
            }
        } catch (err) {
            console.error('Failed to update mistake status:', err);
        } finally {
            setResolvingId(null);
        }
    };

    const attempts = summary?.attemptsSummary || {};
    const mSummary = summary?.mistakesSummary || {};
    const weakTopics = mSummary.weakTopics || [];

    return (
        <div className="pm-page">
            <header className="pm-header">
                <div>
                    <h1>
                        <BarChart3 size={26} strokeWidth={2.2} style={{ color: 'var(--accent)' }} />
                        <span>{user?.name}'s Progress & Mistakes Hub</span>
                    </h1>
                    <p>Review quiz & mock interview mistakes, learn from AI explanations, and master weak topics.</p>
                </div>
                <div className="pm-header-actions">
                    <Link to="/skill-quiz" className="pm-btn-primary">
                        <BrainCircuit size={17} /> Take Skill Quiz
                    </Link>
                    <Link to="/mock-interview" className="pm-btn-secondary">
                        <Mic size={17} /> Practice Interview
                    </Link>
                </div>
            </header>

            {bannerMsg && (
                <div style={{
                    padding: '0.85rem 1.2rem',
                    marginBottom: '1.25rem',
                    borderRadius: '10px',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent)',
                    color: 'var(--accent)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                }}>
                    <CheckCircle2 size={18} />
                    <span>{bannerMsg}</span>
                </div>
            )}

            <section className="pm-stats-grid">
                <div className="pm-stat-card">
                    <div className="pm-stat-label">Roadmap Modules</div>
                    <div className="pm-stat-value mono">{summary?.completedModulesCount ?? (user?.completedModules?.length || 0)}</div>
                    <div className="pm-stat-sub">Completed learning modules</div>
                </div>
                <div className="pm-stat-card">
                    <div className="pm-stat-label">Skill Quizzes</div>
                    <div className="pm-stat-value mono">{attempts.quizCount || 0}</div>
                    <div className="pm-stat-sub mono">Avg Score: {attempts.avgQuizScore || 0}%</div>
                </div>
                <div className="pm-stat-card">
                    <div className="pm-stat-label">Mock Interviews</div>
                    <div className="pm-stat-value mono">{attempts.interviewCount || 0}</div>
                    <div className="pm-stat-sub mono">Avg Score: {attempts.avgInterviewScore || 0}%</div>
                </div>
                <div className="pm-stat-card">
                    <div className="pm-stat-label">Mistakes Mastery</div>
                    <div className="pm-stat-value mono" style={{ color: '#d97706' }}>
                        {mSummary.resolvedMistakes || 0}/{mSummary.totalMistakes || 0}
                    </div>
                    <div className="pm-stat-sub">{mSummary.unresolvedMistakes || 0} pending review</div>
                </div>
            </section>

            {weakTopics.length > 0 && (
                <section className="pm-weak-topics">
                    <h2 className="pm-section-title">
                        <Target size={19} style={{ color: 'var(--accent)' }} />
                        <span>Focus Areas (Topics With Mistakes)</span>
                    </h2>
                    <div className="pm-topics-grid">
                        {weakTopics.map((wt) => (
                            <div key={wt.topic} className="pm-topic-card">
                                <div>
                                    <div className="pm-topic-name">{wt.topic}</div>
                                    <div className="pm-topic-meta">
                                        {wt.unresolved} pending · {wt.total} total logged
                                    </div>
                                </div>
                                <Link
                                    to={`/skill-quiz?topic=${encodeURIComponent(wt.topic)}&focus=mistakes`}
                                    className="pm-btn-secondary"
                                    style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
                                >
                                    Practice <ArrowRight size={14} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="pm-filters">
                <div className="pm-tabs">
                    {[
                        { key: 'unresolved', label: `Pending Review (${mSummary.unresolvedMistakes || 0})` },
                        { key: 'resolved', label: `Mastered (${mSummary.resolvedMistakes || 0})` },
                        { key: 'all', label: `All (${mSummary.totalMistakes || 0})` },
                    ].map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            className={`pm-tab ${statusFilter === t.key ? 'active' : ''}`}
                            onClick={() => setStatusFilter(t.key)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
                <input
                    type="text"
                    className="pm-search-input"
                    placeholder="Filter by topic (e.g. React, SQL)..."
                    value={topicFilter}
                    onChange={(e) => setTopicFilter(e.target.value)}
                />
            </div>

            {loading ? (
                <div className="pm-empty">Loading your personalized learning log...</div>
            ) : mistakes.length === 0 ? (
                <div className="pm-empty">
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                        {statusFilter === 'unresolved' ? 'No pending mistakes to review!' : 'No mistakes recorded yet.'}
                    </h3>
                    <p style={{ marginBottom: '1.25rem' }}>
                        Take a Skill Quiz or Mock Interview — any missed questions or low-scoring answers are automatically saved here so you can learn from them.
                    </p>
                    <Link to="/skill-quiz" className="pm-btn-primary">
                        <BrainCircuit size={16} /> Start a Skill Quiz
                    </Link>
                </div>
            ) : (
                <div className="pm-mistakes-list">
                    {mistakes.map((m) => (
                        <article key={m.id} className={`pm-mistake-card ${m.resolved ? 'resolved' : ''}`}>
                            <div className="pm-mistake-top">
                                <div className="pm-badges">
                                    <span className={`pm-badge ${m.sourceType}`}>
                                        {m.sourceType === 'interview' ? <Mic size={13} /> : <BrainCircuit size={13} />}
                                        {m.sourceType === 'interview' ? 'Mock Interview' : 'Skill Quiz'}
                                    </span>
                                    <span className="pm-badge topic">{m.topic}</span>
                                    <span className={`pm-badge ${m.resolved ? 'status-done' : 'status-open'}`}>
                                        {m.resolved && <CheckCircle2 size={13} />}
                                        {m.resolved ? 'Mastered' : 'Pending Review'}
                                    </span>
                                </div>
                                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                    {new Date(m.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="pm-question">{m.question}</div>

                            <div className="pm-compare-grid">
                                <div className="pm-answer-box wrong">
                                    <div className="pm-answer-label" style={{ color: '#ef4444' }}>Your Answer</div>
                                    <div>{m.userAnswer || 'No answer provided'}</div>
                                </div>
                                <div className="pm-answer-box correct">
                                    <div className="pm-answer-label" style={{ color: 'var(--accent)' }}>
                                        {m.sourceType === 'interview' ? 'Ideal Answer' : 'Correct Answer'}
                                    </div>
                                    <div>{m.correctAnswer}</div>
                                </div>
                            </div>

                            {m.explanation && (
                                <div className="pm-explanation">
                                    <strong>Feedback / Explanation:</strong> {m.explanation}
                                </div>
                            )}

                            {m.aiLesson && (
                                <div className="pm-ai-lesson">
                                    <strong className="icon-inline" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>
                                        <Bot size={16} /> AI Mentor Breakdown:
                                    </strong>
                                    {m.aiLesson}
                                </div>
                            )}

                            <div className="pm-card-actions">
                                <button
                                    type="button"
                                    className="pm-btn-secondary"
                                    disabled={explainingId === m.id}
                                    onClick={() => handleExplain(m.id)}
                                >
                                    <Bot size={16} />
                                    <span>
                                        {explainingId === m.id
                                            ? 'Generating Lesson...'
                                            : m.aiLesson
                                            ? 'AI Lesson Loaded'
                                            : 'Explain & Learn'}
                                    </span>
                                </button>
                                <button
                                    type="button"
                                    className={m.resolved ? 'pm-btn-secondary' : 'pm-btn-primary'}
                                    disabled={resolvingId === m.id}
                                    onClick={() => handleResolveToggle(m)}
                                >
                                    {m.resolved ? <RotateCcw size={15} /> : <CheckCircle2 size={15} />}
                                    <span>
                                        {resolvingId === m.id
                                            ? 'Saving...'
                                            : m.resolved
                                            ? 'Reopen for Review'
                                            : 'Mark as Learned (+15 XP)'}
                                    </span>
                                </button>
                                <Link
                                    to={`/skill-quiz?topic=${encodeURIComponent(m.topic)}&focus=mistakes`}
                                    className="pm-btn-secondary"
                                >
                                    Practice {m.topic} <ArrowRight size={14} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProgressAndMistakes;
