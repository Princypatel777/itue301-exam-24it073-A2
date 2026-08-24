import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import LeaveRequestCard from '../components/LeaveRequestCard';

/**
 * ManagerPanel Component
 * Dedicated portal for Managers to review and approve/reject team leave requests.
 */
const ManagerPanel = () => {
  const { token, employee } = useContext(AuthContext);

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [filter, setFilter] = useState('All');

  const fetchTeamLeaves = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:5000/api/v1/leaves/all', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (response.data.success) {
        setLeaves(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch team leave requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamLeaves();
  }, [token]);

  const handleStatusChange = async (id, newStatus) => {
    setError(null);
    setSuccess(null);
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/v1/leaves/${id}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        setSuccess(`Leave request successfully marked as ${newStatus}.`);
        fetchTeamLeaves();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update leave status.');
    }
  };

  const filteredLeaves = leaves.filter((leave) => {
    if (filter === 'All') return true;
    return leave.status.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="container">
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <h2 style={{ color: '#0f172a', margin: 0 }}>👔 Manager Approval Portal</h2>
          <span className="badge badge-mgr" style={{ fontSize: '0.85rem' }}>
            Manager: {employee?.name || 'Vikram Singh'}
          </span>
        </div>
        <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Review leave applications from team members and grant approval or rejection.
        </p>

        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success}</div>}

        <div className="filter-container">
          {['All', 'Pending', 'Approved', 'Rejected'].map((opt) => (
            <button
              key={opt}
              className={`filter-btn ${filter === opt ? 'active' : ''}`}
              onClick={() => setFilter(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <span className="spinner"></span>
            <p style={{ marginTop: '0.5rem', color: '#64748b' }}>Loading team leave applications...</p>
          </div>
        ) : (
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
                  employee={leave.employeeId}
                  onAction={(newStatus) => handleStatusChange(leave._id, newStatus)}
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

export default ManagerPanel;
