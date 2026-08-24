import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import ApplyLeavePage from './pages/ApplyLeavePage';
import MyLeavesPage from './pages/MyLeavesPage';

// Requirement: HRPanel & ManagerPanel lazy loaded using React.lazy()
const HRPanel = lazy(() => import('./pages/HRPanel'));
const ManagerPanel = lazy(() => import('./pages/ManagerPanel'));

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <Suspense fallback={
            <div style={{ textAlign: 'center', marginTop: '4rem', color: '#64748b' }}>
              <div className="spinner"></div>
              <p>Loading view...</p>
            </div>
          }>
            <Routes>
              {/* Route 1: "/" -> LoginPage */}
              <Route path="/" element={<LoginPage />} />

              {/* Route 2: "/apply" -> Protected */}
              <Route
                path="/apply"
                element={
                  <ProtectedRoute>
                    <ApplyLeavePage />
                  </ProtectedRoute>
                }
              />

              {/* Route 3: "/my-leaves" -> Protected */}
              <Route
                path="/my-leaves"
                element={
                  <ProtectedRoute>
                    <MyLeavesPage />
                  </ProtectedRoute>
                }
              />

              {/* Route 4: "/manager" -> Lazy loaded and protected for Manager role */}
              <Route
                path="/manager"
                element={
                  <ProtectedRoute requiredRoles={['manager', 'hr']}>
                    <ManagerPanel />
                  </ProtectedRoute>
                }
              />

              {/* Route 5: "/hr" -> Lazy loaded and protected for HR role */}
              <Route
                path="/hr"
                element={
                  <ProtectedRoute requiredRoles={['hr']}>
                    <HRPanel />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all redirect to login */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
