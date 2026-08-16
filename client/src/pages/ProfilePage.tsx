import useAuth from '../hooks/useAuth';
import { Navigate } from 'react-router-dom';

const ProfilePage = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">My Profile</h1>
        <div className="content-card" style={{ maxWidth: '600px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: 'var(--space-xs)' }}>
                Full Name
              </p>
              <p style={{ fontSize: '1.125rem', fontWeight: 600 }}>{user?.name}</p>
            </div>

            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: 'var(--space-xs)' }}>
                Email Address
              </p>
              <p style={{ fontSize: '1.125rem', fontWeight: 600 }}>{user?.email}</p>
            </div>

            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: 'var(--space-xs)' }}>
                Account Type
              </p>
              <span
                style={{
                  display: 'inline-block',
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  textTransform: 'capitalize',
                  background: user?.role === 'admin' ? 'rgba(167, 255, 155, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                  color: user?.role === 'admin' ? '#a7ff9b' : '#60a5fa',
                }}
              >
                {user?.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
