import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignInPage() {
  const { login, isAuthenticated, loading, error, setError } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (setError) {
      setError(null);
    }
  }, [setError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!email || !password) {
      setValidationError('Email and password are required');
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <svg viewBox="0 0 100 100" fill="currentColor" style={{ width: '64px', height: '64px', color: 'var(--accent)', marginBottom: '16px' }}>
            <path d="M32 25 v16 a4 4 0 0 0 4 4 h1 v18 h2 v-18 h1 a4 4 0 0 0 4 -4 v-16 h-2 v12 h-1.5 v-12 h-2 v12 h-1.5 v-12 z" />
            <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" strokeWidth="4" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M66 25 c0 0 3 0 4 6 v15 h-3 v18 h-2 v-18 h1 z" />
          </svg>
          <h2>Party Menu</h2>
          <p>Sign in to explore our delicious menu</p>
        </div>

        {(validationError || error) && (
          <div className="auth-error-banner" role="alert">
            {validationError || error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button id="signInBtn" type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '12px' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
