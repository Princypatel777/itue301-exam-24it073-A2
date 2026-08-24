import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import LeaveRequestCard from '../components/LeaveRequestCard';

/**
 * MyLeavesPage Component
 * Light theme styled.
 */
const MyLeavesPage = () => {
  const { token, employee } = useContext(AuthContext);

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchMyLeaves = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get('http://localhost:5000/api/v1/leaves/my', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.status === 200 && response.data.success) {
          setLeaves(response.data.data);
        } else {
          setError('Failed to load your leave history.');
        }
      } catch (err) {
        setError('Failed to load your leave history.');
      } finally {
        setLoading(false);
      }
    };

    fetchMyLeaves();
  }, [token]);

  const filteredLeaves = leaves.filter((leave) => {
    if (filter === 'All') return true;
    return leave.status.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="container">
      <div className="glass-card">
        <h3 style={{ color: '#4f46e5', marginBottom: '0.25rem', fontWeight: 700 }}>
          Welcome, {employee?.name || 'Employee'} 👋
        </h3>
        <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Department: <strong style={{ color: '#0f172a' }}>{employee?.department || 'N/A'}</strong> | Remaining Leave Balance: <strong style={{ color: '#0284c7' }}>{employee?.leaveBalance ?? 20} days</strong>
        </p>

        <h2 style={{ marginBottom: '1rem', color: '#0f172a' }}>📋 My Leave Applications</h2>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <label style={{ color: '#475569', fontWeight: 600 }}>Filter by Status:</label>
          <div className="filter-container" style={{ margin: 0 }}>
            {['All', 'Pending', 'Approved', 'Rejected'].map((statusOption) => (
              <button
                key={statusOption}
                className={`filter-btn ${filter === statusOption ? 'active' : ''}`}
                onClick={() => setFilter(statusOption)}
              >
                {statusOption}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <span className="spinner"></span>
            <p style={{ marginTop: '0.5rem', color: '#64748b' }}>Fetching your leave requests...</p>
          </div>
        )}

        {error && <div className="alert-error">{error}</div>}

        {!loading && !error && (
          filteredLeaves.length > 0 ? (
            <div className="cards-list">
              {filteredLeaves.map((leave) => (
                <LeaveRequestCard
                  key={leave._id}
                  fromDate={leave.fromDate}
                  toDate={leave.toDate}
                  days={leave.days}
                  leaveType={leave.leaveTypeId}
                  reason={leave.reason}
                  status={leave.status}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              No leave requests found for filter "{filter}".
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default MyLeavesPage;
