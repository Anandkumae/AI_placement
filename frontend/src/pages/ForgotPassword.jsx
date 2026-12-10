import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Mail } from 'lucide-react';
import api from '../services/api';
import './Login.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });
        try {
            const res = await api.post('/auth/forgot-password', { email });
            setStatus({ type: 'success', message: res.data.message });
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.message || 'Something went wrong. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="icon-inline" style={{ justifyContent: 'center' }}>
                        <KeyRound size={22} />
                        <span>Forgot Password</span>
                    </h2>
                    <p>Enter your email and we will send you a reset link</p>
                </div>

                {status.message && (
                    <div
                        className={status.type === 'success' ? 'auth-success' : 'auth-error'}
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
                    </div>
                )}

                {status.type !== 'success' && (
                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="auth-btn icon-inline" style={{ justifyContent: 'center' }} disabled={loading}>
                            <Mail size={16} />
                            <span>{loading ? 'Sending...' : 'Send Reset Link'}</span>
                        </button>
                    </form>
                )}

                <div className="auth-footer" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <p>Remembered it? <Link to="/login">Back to Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
