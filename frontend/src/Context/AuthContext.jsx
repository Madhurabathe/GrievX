import { createContext, useState, useContext, useEffect } from "react";
import apiService from "../services/api";
import { toast } from 'react-toastify';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchMe() {
    try {
      const data = await apiService.getProfile();
      setUser(data.user || null);
      return data.user || null;
    } catch (err) {
      console.error('Failed to fetch user profile:', err);
      setUser(null);
      return null;
    }
  }

  useEffect(() => {
    fetchMe().finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    try {
      const data = await apiService.login(email, password);
      const user = await fetchMe();
      if (user) {
        toast.success(`Welcome back, ${user.name}!`);
      }
      return user;
    } catch (err) {
      console.error('Login failed:', err);
      toast.error(err.message || 'Login failed');
      return null;
    }
  }

  async function register(payload) {
    try {
      await apiService.register(payload);
      const user = await fetchMe();
      if (user) {
        toast.success('Registration successful! Welcome to GrievX!');
      }
      return !!user;
    } catch (err) {
      console.error('Registration failed:', err);
      toast.error(err.message || 'Registration failed');
      return false;
    }
  }

  async function logout() {
    try {
      await apiService.logout();
      toast.success('Logged out successfully');
    } catch (err) {
      console.error('Logout error:', err);
      // Don't show error toast for logout as it might be due to expired session
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, fetchMe }}>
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
