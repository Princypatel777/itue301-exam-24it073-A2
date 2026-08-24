const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Employee = require('../models/Employee');

/**
 * POST /api/v1/auth/login
 * Public Route
 * Returns JWT token and employee payload.
 * Supports login by email and role ('employee' | 'manager' | 'hr').
 */
router.post('/login', async (req, res, next) => {
  try {
    const { email, role = 'employee' } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    // Search for employee in Database
    let employee = await Employee.findOne({ email });

    // If not found, create a new employee record
    if (!employee) {
      let mockName = 'Rahul Sharma';
      let mockDept = 'Information Technology';
      let mockDesig = 'Software Engineer';

      if (role === 'hr') {
        mockName = 'Priya Verma (HR)';
        mockDept = 'Human Resources';
        mockDesig = 'HR Lead';
      } else if (role === 'manager') {
        mockName = 'Vikram Singh (Manager)';
        mockDept = 'Engineering';
        mockDesig = 'Engineering Manager';
      }

      employee = await Employee.create({
        name: mockName,
        email: email,
        department: mockDept,
        designation: mockDesig,
        leaveBalance: 20,
        role: role
      });
    }

    // Generate JWT token containing employee details
    const secret = process.env.JWT_SECRET || 'supersecretkey_leave_management_2026';
    const payload = {
      id: employee._id,
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      leaveBalance: employee.leaveBalance,
      role: employee.role
    };

    const token = jwt.sign(payload, secret, { expiresIn: '1d' });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      employee: payload
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
