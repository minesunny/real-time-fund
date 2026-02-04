'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import LoginPage from './LoginPage';

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

const ADMIN_USER = process.env.NEXT_PUBLIC_ADMIN_USER;
const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS;
const TOKEN_KEY = process.env.NEXT_PUBLIC_TOKEN_KEY || 'auth_token';

export default function AuthGate({ children }) {
  const [authed, setAuthed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token === 'authenticated') {
      setAuthed(true);
    }
    setIsLoading(false);
  }, []);

  const onLogin = (username, password) => {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      localStorage.setItem(TOKEN_KEY, 'authenticated');
      setAuthed(true);
      return true;
    }
    return false;
  };

  const onLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setAuthed(false);
  };

  if (isLoading) {
    return null;
  }

  if (!authed) {
    return <LoginPage onLogin={onLogin} />;
  }

  return (
    <AuthContext.Provider value={{ onLogout }}>
      {children}
    </AuthContext.Provider>
  );
}
