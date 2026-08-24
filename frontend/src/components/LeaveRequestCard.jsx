import React from 'react';

/**
 * Task 1: LeaveRequestCard Component
 * Accepts props: fromDate, toDate, days, leaveType, reason, status, employee, onAction
 * Renders status as a coloured pill badge.
 */
const LeaveRequestCard = ({ fromDate, toDate, days, leaveType, reason, status, employee, onAction }) => {
  // Task 1 Requirement: Status badge colors (adjusted for light theme readability)
  const statusColors = {
    pending: '#b45309',  // Amber/Dark Yellow
    approved: '#15803d', // Green
    rejected: '#b91c1c', // Red
    cancelled: '#4b5563' // Gray
  };

  const statusBgColors = {
    pending: '#fef3c7',
    approved: '#dcfce7',
    rejected: '#fee2e2',
    cancelled: '#f3f4f6'
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const activeColor = statusColors[status?.toLowerCase()] || statusColors.pending;
  const activeBg = statusBgColors[status?.toLowerCase()] || statusBgColors.pending;

  return (
    <div className="leave-card">
      <div className="leave-card-header">
        <div>
          <span className="leave-type-title">
            {typeof leaveType === 'object' ? leaveType?.name : leaveType || 'Leave Request'}
          </span>
          {employee && (
            <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.2rem' }}>
              Employee: <strong style={{ color: '#0f172a' }}>{employee.name}</strong> ({employee.department})
            </div>
          )}
        </div>

        {/* Task 1 Requirement: Coloured Pill Badge */}
        <span
          className="status-pill"
          style={{
            backgroundColor: activeBg,
            color: activeColor,
            border: `1px solid ${activeColor}44`
          }}
        >
          {status}
        </span>
      </div>

      <div className="leave-details">
        <div>📅 <strong>From:</strong> {formatDate(fromDate)}</div>
        <div>📅 <strong>To:</strong> {formatDate(toDate)}</div>
        <div>⏳ <strong>Days:</strong> {days}</div>
      </div>

      {reason && (
        <div className="leave-reason">
          💬 <strong>Reason:</strong> {reason}
        </div>
      )}

      {onAction && status === 'pending' && (
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button
            className="btn btn-success"
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', backgroundColor: '#16a34a' }}
            onClick={() => onAction('approved')}
          >
            Approve
          </button>
          <button
            className="btn btn-danger"
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', backgroundColor: '#dc2626' }}
            onClick={() => onAction('rejected')}
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
};

export default LeaveRequestCard;
