import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * Restricts route access to authenticated users and optionally specific roles (e.g. ['manager', 'hr']).
 */
const ProtectedRoute = ({ children, requiredRoles }) => {
  const { token, role } = useContext(AuthContext);

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (requiredRoles) {
    const rolesArray = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
    if (!rolesArray.includes(role)) {
      return <Navigate to="/my-leaves" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
