const mongoose = require('mongoose');

/**
 * LeaveRequest Schema
 * Fields:
 * - employeeId: ObjectId (ref 'Employee')
 * - leaveTypeId: ObjectId (ref 'LeaveType')
 * - fromDate: Date (required)
 * - toDate: Date (required)
 * - days: Number (required, min 1)
 * - reason: String (max 500 characters)
 * - status: String (enum: ['pending', 'approved', 'rejected', 'cancelled'], default: 'pending')
 */
const leaveRequestSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: [true, 'Employee reference is required']
  },
  leaveTypeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LeaveType',
    required: [true, 'Leave type reference is required']
  },
  fromDate: {
    type: Date,
    required: [true, 'From date is required']
  },
  toDate: {
    type: Date,
    required: [true, 'To date is required']
  },
  days: {
    type: Number,
    required: [true, 'Number of days is required'],
    min: [1, 'Leave duration must be at least 1 day']
  },
  reason: {
    type: String,
    maxlength: [500, 'Reason cannot exceed 500 characters'],
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('LeaveRequest', leaveRequestSchema);
