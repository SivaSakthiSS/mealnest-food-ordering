import { createContext, useContext, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('mealnest_user');
    return saved ? JSON.parse(saved) : null;
  });

  const saveSession = (token, userData) => {
    localStorage.setItem('mealnest_token', token);
    localStorage.setItem('mealnest_user', JSON.stringify(userData));
    setUser(userData);
  };

  const login = async (email, password) => {
    const res = await axiosClient.post('/auth/login', { email, password });
    const { token, user: userData } = res.data;
    saveSession(token, userData);
    return userData;
  };

  const register = async (formData) => {
    const res = await axiosClient.post('/auth/register', formData);
    const { token, user: userData } = res.data;
    if (token && userData) {
      saveSession(token, userData);
    }
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('mealnest_token');
    localStorage.removeItem('mealnest_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin: user?.role === 'ADMIN' }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
