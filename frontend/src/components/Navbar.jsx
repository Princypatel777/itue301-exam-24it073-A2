import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/**
 * Navbar Component
 * Displays role-specific navigation links:
 * - Employee: Apply Leave, My Leaves
 * - Manager : Apply Leave, My Leaves, Manager Panel (/manager)
 * - HR      : Apply Leave, My Leaves, HR Panel (/hr)
 */
const Navbar = () => {
  const { employee, token, role, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getBadgeClass = (userRole) => {
    switch (userRole) {
      case 'hr':
        return 'badge-hr';
      case 'manager':
        return 'badge-mgr';
      default:
        return 'badge-emp';
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        🏢 LeaveManager Portal
      </div>

      {token && (
        <div className="nav-links">
          <NavLink to="/apply" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Apply Leave
          </NavLink>
          <NavLink to="/my-leaves" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            My Leaves
          </NavLink>

          {/* Role specific portals */}
          {role === 'manager' && (
            <NavLink to="/manager" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Manager Panel
            </NavLink>
          )}

          {role === 'hr' && (
            <NavLink to="/hr" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              HR Panel
            </NavLink>
          )}
        </div>
      )}

      <div className="nav-user">
        {token && employee && (
          <>
            <span style={{ fontSize: '0.9rem', color: '#475569' }}>
              👤 {employee.name} | Balance: <strong style={{ color: '#0284c7' }}>{employee.leaveBalance} days</strong>
            </span>
            <span className={`badge ${getBadgeClass(role)}`}>
              {role}
            </span>
            <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
