import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

/**
 * LoginPage Component
 * Redirects user to their role-specific portal upon login:
 * - Employee -> /my-leaves
 * - Manager  -> /manager
 * - HR       -> /hr
 */
const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('employee');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { token, role: userRole, login } = useContext(AuthContext);
  const navigate = useNavigate();

  // If already logged in, forward to portal based on role
  useEffect(() => {
    if (token) {
      if (userRole === 'manager') navigate('/manager', { replace: true });
      else if (userRole === 'hr') navigate('/hr', { replace: true });
      else navigate('/my-leaves', { replace: true });
    }
  }, [token, userRole, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/api/v1/auth/login', {
        email,
        role
      });

      if (response.data.success) {
        const { token: authToken, employee } = response.data;
        login(authToken, employee);
        
        // Navigate based on specific role
        if (employee.role === 'manager') {
          navigate('/manager');
        } else if (employee.role === 'hr') {
          navigate('/hr');
        } else {
          navigate('/my-leaves');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Make sure backend server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '450px', marginTop: '4rem' }}>
      <div className="glass-card">
        <h2 style={{ textAlign: 'center', marginBottom: '1rem', color: '#4f46e5', fontWeight: '700' }}>
          Leave Management Portal
        </h2>
        <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Sign in to your account
        </p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Role</label>
            <select
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="hr">HR Manager</option>
            </select>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? <span className="spinner"></span> : 'Sign In & Access Portal'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
