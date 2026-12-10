import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Lock, CheckCircle2, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import PasswordInput from '../components/PasswordInput';
import './Login.css';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setStatus({ type: 'error', message: 'Passwords do not match!' });
            return;
        }
        if (password.length < 6) {
            setStatus({ type: 'error', message: 'Password must be at least 6 characters.' });
            return;
        }
        setLoading(true);
        setStatus({ type: '', message: '' });
        try {
            const res = await api.put(`/auth/reset-password/${token}`, { password });
            setStatus({ type: 'success', message: res.data.message });
            setTimeout(() => navigate('/login'), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.message || 'Reset failed. The link may have expired.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="icon-inline" style={{ justifyContent: 'center' }}>
                        <Lock size={22} />
                        <span>Reset Password</span>
                    </h2>
                    <p>Enter your new password below</p>
                </div>

                {status.message && (
                    <div
                        style={{
                            padding: '12px 16px',
                            borderRadius: '8px',
                            marginBottom: '1rem',
                            background: status.type === 'success' ? 'rgba(5, 150, 105, 0.12)' : 'rgba(220, 38, 38, 0.12)',
                            border: `1px solid ${status.type === 'success' ? 'var(--accent)' : '#dc2626'}`,
                            color: status.type === 'success' ? 'var(--accent)' : '#dc2626'
                        }}
                    >
                        {status.message}
                        {status.type === 'success' && (
                            <span style={{ display: 'block', fontSize: '0.85rem', marginTop: '4px' }}>
                                Redirecting to login...
                            </span>
                        )}
                    </div>
                )}

                {status.type !== 'success' && (
                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="reset-new-password">New Password</label>
                            <PasswordInput
                                id="reset-new-password"
                                placeholder="Minimum 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="reset-confirm-password">Confirm New Password</label>
                            <PasswordInput
                                id="reset-confirm-password"
                                placeholder="Repeat your new password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                        <button type="submit" className="auth-btn icon-inline" style={{ justifyContent: 'center' }} disabled={loading}>
                            <CheckCircle2 size={16} />
                            <span>{loading ? 'Resetting...' : 'Reset Password'}</span>
                        </button>
                    </form>
                )}

                <div className="auth-footer" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <p>
                        <Link to="/login" className="icon-inline" style={{ justifyContent: 'center' }}>
                            <ArrowLeft size={14} />
                            <span>Back to Login</span>
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
