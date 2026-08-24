const mongoose = require('mongoose');

/**
 * Employee Schema
 * Fields:
 * - name: String (required)
 * - email: String (required, unique)
 * - department: String (required)
 * - designation: String
 * - leaveBalance: Number (default 20, min 0)
 * - role: String (enum: ['employee', 'manager', 'hr'], default: 'employee')
 */
const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Employee name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Employee email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  department: {
    type: String,
    required: [true, 'Department is required'],
    trim: true
  },
  designation: {
    type: String,
    default: 'Software Engineer',
    trim: true
  },
  leaveBalance: {
    type: Number,
    default: 20,
    min: [0, 'Leave balance cannot be negative']
  },
  role: {
    type: String,
    enum: ['employee', 'manager', 'hr'],
    default: 'employee'
  }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
