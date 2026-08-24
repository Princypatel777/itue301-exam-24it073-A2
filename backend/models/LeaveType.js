const mongoose = require('mongoose');

/**
 * LeaveType Schema
 * Fields:
 * - name: String (enum: ['Casual', 'Sick', 'Earned', 'CompOff'])
 * - maxDaysPerYear: Number (required)
 */
const leaveTypeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Leave type name is required'],
    enum: {
      values: ['Casual', 'Sick', 'Earned', 'CompOff'],
      message: '{VALUE} is not a valid leave type'
    }
  },
  maxDaysPerYear: {
    type: Number,
    required: [true, 'Max days per year is required'],
    min: [1, 'Max days must be at least 1']
  }
}, { timestamps: true });

module.exports = mongoose.model('LeaveType', leaveTypeSchema);
