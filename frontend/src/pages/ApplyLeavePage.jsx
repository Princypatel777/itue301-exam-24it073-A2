import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

/**
 * ApplyLeavePage Component
 * Form to request leaves with automated day duration calculation and balance verification.
 * Light theme styled.
 */
const ApplyLeavePage = () => {
  const { token, employee, updateLeaveBalance } = useContext(AuthContext);
  const navigate = useNavigate();

  const [leaveTypes, setLeaveTypes] = useState([]);
  const [selectedLeaveType, setSelectedLeaveType] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [days, setDays] = useState(0);
  const [reason, setReason] = useState('');

  const [loading, setLoading] = useState(false);
  const [fetchingTypes, setFetchingTypes] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch leave types on component mount
  useEffect(() => {
    const fetchLeaveTypes = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/v1/leave-types');
        if (response.data.success && response.data.data.length > 0) {
          setLeaveTypes(response.data.data);
          setSelectedLeaveType(response.data.data[0]._id);
        }
      } catch (err) {
        setError('Failed to fetch leave types from server.');
      } finally {
        setFetchingTypes(false);
      }
    };
    fetchLeaveTypes();
  }, []);

  // Calculate duration in days whenever fromDate or toDate changes
  useEffect(() => {
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);

      if (end >= start) {
        const diffTime = Math.abs(end - start);
        const calculatedDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        setDays(calculatedDays);
        setError(null);
      } else {
        setDays(0);
        setError('"To Date" must be on or after "From Date"');
      }
    } else {
      setDays(0);
    }
  }, [fromDate, toDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (days <= 0) {
      setError('Please select valid start and end dates.');
      return;
    }

    if (employee && days > employee.leaveBalance) {
      setError(`Insufficient leave balance! You have ${employee.leaveBalance} days remaining.`);
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/v1/leaves',
        {
          leaveTypeId: selectedLeaveType,
          fromDate,
          toDate,
          days,
          reason
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        setSuccess('Leave application submitted successfully!');
        if (response.data.updatedLeaveBalance !== undefined) {
          updateLeaveBalance(response.data.updatedLeaveBalance);
        }
        setTimeout(() => {
          navigate('/my-leaves');
        }, 1200);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit leave application.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px' }}>
      <div className="glass-card">
        <h2 style={{ marginBottom: '1.5rem', color: '#0f172a' }}>📝 Apply for Leave</h2>

        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success}</div>}

        {fetchingTypes ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <span className="spinner"></span>
            <p style={{ marginTop: '0.5rem', color: '#64748b' }}>Loading leave types...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Leave Type</label>
              <select
                className="form-control"
                value={selectedLeaveType}
                onChange={(e) => setSelectedLeaveType(e.target.value)}
                required
              >
                {leaveTypes.map((type) => (
                  <option key={type._id} value={type._id}>
                    {type.name} (Max {type.maxDaysPerYear} days/yr)
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>From Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>To Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  required
                />
              </div>
            </div>

            {days > 0 && (
              <div style={{ marginBottom: '1.25rem', padding: '0.75rem 1rem', background: '#e0e7ff', border: '1px solid #c7d2fe', borderRadius: '8px', color: '#4338ca', fontSize: '0.9rem', fontWeight: 500 }}>
                ⏱️ Calculated Duration: <strong>{days} Day(s)</strong>
              </div>
            )}

            <div className="form-group">
              <label>Reason (Max 500 characters)</label>
              <textarea
                className="form-control"
                rows="4"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={500}
                placeholder="Explain the reason for leave application..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Submit Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ApplyLeavePage;
