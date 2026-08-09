import useAuth from '../hooks/useAuth';
import { Navigate } from 'react-router-dom';

const ProfilePage = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="page container">
      <h1 className="page-title">My Profile</h1>
      <div style={{ background: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius)', maxWidth: '500px' }}>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>
    </div>
  );
};

export default ProfilePage;
