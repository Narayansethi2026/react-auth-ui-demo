import { createContext, useContext, useState, useEffect } from 'react';
import { mockAuthService } from '../services/mockAuthService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(() => mockAuthService.getSession());
  const [intendedPath, setIntendedPath] = useState(null);

  useEffect(() => {
    const sync = () => setSession(mockAuthService.getSession());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const login = (data) => {
    setSession(data);
    mockAuthService.clearRateLimit();
  };

  const logout = () => {
    mockAuthService.signOut();
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, login, logout, intendedPath, setIntendedPath }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};