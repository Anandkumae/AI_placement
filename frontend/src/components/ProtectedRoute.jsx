import React, { useContext } from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return (
            <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e2e8f0' }}>
                <div style={{ textAlign: 'center' }}>
                    <div className="loader" style={{ margin: '0 auto 1rem' }} />
                    <p>Verifying session...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    const userRole = user.role || 'candidate';
    if (allowedRoles && !allowedRoles.includes(userRole)) {
        const homeRoute = userRole === 'recruiter' ? '/hr-portal' : '/dashboard';
        return (
            <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                <div style={{
                    maxWidth: '480px',
                    width: '100%',
                    padding: '2.5rem',
                    borderRadius: '16px',
                    background: 'var(--bg-surface)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    boxShadow: 'var(--shadow-md)',
                    textAlign: 'center',
                    color: 'var(--text-primary)',
                }}>
                    <div style={{ marginBottom: '0.75rem', color: '#ef4444', display: 'flex', justifyContent: 'center' }}>
                        <Lock size={34} strokeWidth={2} />
                    </div>
                    <h2 style={{ marginBottom: '0.75rem', color: '#ef4444' }}>Access Restricted (403)</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                        You are signed in as <strong>{user.name}</strong> (role: <code>{userRole}</code>).
                        This area requires one of the following roles: <code>{allowedRoles.join(', ')}</code>.
                    </p>
                    <Link
                        to={homeRoute}
                        style={{
                            display: 'inline-block',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '10px',
                            background: 'linear-gradient(45deg, #00e676, #00b0ff)',
                            color: '#0a192f',
                            fontWeight: 700,
                            textDecoration: 'none',
                        }}
                    >
                        Go to My Workspace
                    </Link>
                </div>
            </div>
        );
    }

    return children;
};

export default ProtectedRoute;
