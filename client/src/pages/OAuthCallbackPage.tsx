import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppDispatch } from '../store/hooks';
import { oauthLogin } from '../store/slices/authSlice';
import api from '../services/api';
import type { User } from '../types';

const OAuthCallbackPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setError('Google sign-in could not be completed. Please try again.');
      return;
    }

    api.get<User>('/auth/me', token)
      .then((user) => {
        dispatch(oauthLogin({ ...user, token }));
        navigate('/', { replace: true });
      })
      .catch(() => setError('Google sign-in could not be completed. Please try again.'));
  }, [dispatch, navigate, searchParams]);

  return (
    <div className="page flex min-h-screen items-center justify-center px-4 text-center text-white">
      <div className="rounded-2xl border border-white/15 bg-[#080b0a]/90 px-10 py-8 shadow-2xl backdrop-blur-xl">
        <p className="text-lg font-semibold">{error || 'Signing you in with Google...'}</p>
        {error && <button className="mt-5 text-sm text-[#acff9f] underline" onClick={() => navigate('/login')}>Back to login</button>}
      </div>
    </div>
  );
};

export default OAuthCallbackPage;
