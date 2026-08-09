import { useAppSelector } from '../store/hooks';

export const useAuth = () => {
  const { user, token, loading, error } = useAppSelector((state) => state.auth);
  const isAuthenticated = !!token;
  const isAdmin = user?.role === 'admin';

  return { user, token, loading, error, isAuthenticated, isAdmin };
};

export default useAuth;
