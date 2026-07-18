import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    return localStorage.getItem('party_menu_token') || null;
  });
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('party_menu_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://serverless-api-teal.vercel.app/api/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (result.success && result.data) {
        const { token: userToken, user: userData } = result.data;
        localStorage.setItem('party_menu_token', userToken);
        localStorage.setItem('party_menu_user', JSON.stringify(userData));
        setToken(userToken);
        setUser(userData);
        return { success: true };
      } else {
        const errMsg = result.message || 'Invalid email or password';
        setError(errMsg);
        return { success: false, error: errMsg };
      }
    } catch (err) {
      console.error('Authentication Error:', err);
      const errMsg = 'Failed to connect to authentication server. Please try again.';
      setError(errMsg);
      return { success: false, error: errMsg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('party_menu_token');
    localStorage.removeItem('party_menu_user');
    setToken(null);
    setUser(null);
    setError(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, loading, error, login, logout, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
