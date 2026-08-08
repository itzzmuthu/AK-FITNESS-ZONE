import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem('ak_access_token');
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await API.get('/auth/me');
      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch (err) {
      console.error('Failed to load authenticated user profile', err);
      localStorage.removeItem('ak_access_token');
      localStorage.removeItem('ak_refresh_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const login = async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    if (res.data.success) {
      localStorage.setItem('ak_access_token', res.data.accessToken);
      localStorage.setItem('ak_refresh_token', res.data.refreshToken);
      setUser(res.data.user);
    }
    return res.data;
  };

  const register = async (userData) => {
    const res = await API.post('/auth/register', userData);
    if (res.data.success) {
      localStorage.setItem('ak_access_token', res.data.accessToken);
      localStorage.setItem('ak_refresh_token', res.data.refreshToken);
      setUser(res.data.user);
    }
    return res.data;
  };

  const sendOtp = async (phone) => {
    const res = await API.post('/auth/send-otp', { phone });
    return res.data;
  };

  const verifyOtp = async (phone, otp) => {
    const res = await API.post('/auth/verify-otp', { phone, otp });
    if (res.data.success) {
      localStorage.setItem('ak_access_token', res.data.accessToken);
      localStorage.setItem('ak_refresh_token', res.data.refreshToken);
      setUser(res.data.user);
    }
    return res.data;
  };

  const logout = async () => {
    try {
      await API.post('/auth/logout');
    } catch (err) {
      console.error('Logout error', err);
    } finally {
      localStorage.removeItem('ak_access_token');
      localStorage.removeItem('ak_refresh_token');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, sendOtp, verifyOtp, logout, fetchCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
