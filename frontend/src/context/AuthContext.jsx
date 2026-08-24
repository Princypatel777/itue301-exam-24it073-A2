import React, { createContext, useState, useEffect } from 'react';

// 1. Create Context Object
export const AuthContext = createContext();

/**
 * AuthProvider Component
 * Manages global authentication state: { employee, token, role, login(), logout() }
 * Persists token and employee details in localStorage.
 */
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [employee, setEmployee] = useState(() => {
    const saved = localStorage.getItem('employee');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name === 'John Student' || parsed.name === 'Student') {
          parsed.name = 'Rahul Sharma';
        }
        return parsed;
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Derived state for role
  const role = employee?.role || 'employee';

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (employee) {
      // Auto upgrade cached name if John Student
      if (employee.name === 'John Student' || employee.name === 'Student') {
        employee.name = 'Rahul Sharma';
      }
      localStorage.setItem('employee', JSON.stringify(employee));
    } else {
      localStorage.removeItem('employee');
    }
  }, [employee]);

  // Login function
  const login = (authToken, employeeData) => {
    if (employeeData && (employeeData.name === 'John Student' || employeeData.name === 'Student')) {
      employeeData.name = 'Rahul Sharma';
    }
    setToken(authToken);
    setEmployee(employeeData);
  };

  // Logout function
  const logout = () => {
    setToken(null);
    setEmployee(null);
    localStorage.removeItem('token');
    localStorage.removeItem('employee');
  };

  // Update employee leave balance locally after submitting leave
  const updateLeaveBalance = (newBalance) => {
    if (employee) {
      const updated = { ...employee, leaveBalance: newBalance };
      setEmployee(updated);
    }
  };

  return (
    <AuthContext.Provider value={{ employee, token, role, login, logout, updateLeaveBalance }}>
      {children}
    </AuthContext.Provider>
  );
};
