import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const existing = authService.getCurrentUser();
    if (existing) {
      setUser(existing);
    }
  }, []);

  const showToast = (message, type = 'info') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const login = async (email, password, remember = false) => {
    try {
      const loggedUser = await authService.login(email, password, remember);
      setUser(loggedUser);
      showToast(`Welcome back, ${loggedUser.name}!`, 'success');
      return loggedUser;
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const signup = async (fullName, email, password, studentType, college) => {
    try {
      const newUser = await authService.signup(fullName, email, password, studentType, college);
      setUser(newUser);
      showToast(`Account created successfully! Welcome, ${newUser.name}.`, 'success');
      return newUser;
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    showToast('Logged out successfully.', 'info');
  };

  const enrollInCourse = (courseId, courseTitle) => {
    authService.enrollCourse(courseId);
    showToast(`Enrolled in "${courseTitle}"! Added to your dashboard.`, 'success');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, enrollInCourse, showToast, toastMessage }}>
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
