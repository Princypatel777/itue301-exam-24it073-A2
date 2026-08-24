const express = require('express');
const router = express.Router();
const LeaveRequest = require('../models/LeaveRequest');
const Employee = require('../models/Employee');
const authGuard = require('../middleware/authGuard');

// Protect all leave routes using authGuard
router.use(authGuard);

/**
 * POST /api/v1/leaves
 * Protected Route
 * Create a new leave request.
 * Requirement: Validate days <= employee.leaveBalance and deduct leaveBalance.
 */
router.post('/', async (req, res, next) => {
  try {
    const { leaveTypeId, fromDate, toDate, days, reason } = req.body;
    const employeeId = req.user.id;

    // Validate input fields
    if (!leaveTypeId || !fromDate || !toDate || !days) {
      return res.status(400).json({
        success: false,
        message: 'Please provide leaveTypeId, fromDate, toDate, and days'
      });
    }

    if (days <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Leave duration must be at least 1 day'
      });
    }

    // Find current employee to check leave balance
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee record not found'
      });
    }

    // Validation: check if requested days <= employee.leaveBalance
    if (days > employee.leaveBalance) {
      return res.status(400).json({
        success: false,
        message: `Insufficient leave balance. You requested ${days} day(s), but your current balance is ${employee.leaveBalance} day(s).`
      });
    }

    // Create the leave request
    const leaveRequest = await LeaveRequest.create({
      employeeId,
      leaveTypeId,
      fromDate,
      toDate,
      days,
      reason,
      status: 'pending'
    });

    // Deduct days from employee's leave balance
    employee.leaveBalance -= days;
    await employee.save();

    // Populate leaveTypeId before returning response
    await leaveRequest.populate('leaveTypeId', 'name maxDaysPerYear');

    res.status(201).json({
      success: true,
      message: 'Leave request submitted successfully',
      data: leaveRequest,
      updatedLeaveBalance: employee.leaveBalance
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/v1/leaves/my
 * Protected Route
 * Requirement: Returns logged-in employee's leaves using populate('leaveTypeId', 'name maxDaysPerYear')
 */
router.get('/my', async (req, res, next) => {
  try {
    const employeeId = req.user.id;

    const leaves = await LeaveRequest.find({ employeeId })
      .populate('leaveTypeId', 'name maxDaysPerYear')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/v1/leaves/all
 * Protected Route (HR Access)
 * Fetch all leave requests in system with employee and leave type details.
 */
router.get('/all', async (req, res, next) => {
  try {
    const leaves = await LeaveRequest.find()
      .populate('employeeId', 'name email department designation leaveBalance')
      .populate('leaveTypeId', 'name maxDaysPerYear')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/v1/leaves/:id/status
 * Protected Route
 * Requirement: Allow only status = 'approved' or 'rejected'. Validate input.
 */
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status input strictly
    const allowedStatuses = ['approved', 'rejected'];
    if (!status || !allowedStatuses.includes(status.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Status can only be updated to "approved" or "rejected".'
      });
    }

    const leaveRequest = await LeaveRequest.findById(id);
    if (!leaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    // If leave request was pending and is now rejected, restore employee's leave balance
    if (leaveRequest.status === 'pending' && status === 'rejected') {
      const employee = await Employee.findById(leaveRequest.employeeId);
      if (employee) {
        employee.leaveBalance += leaveRequest.days;
        await employee.save();
      }
    }

    leaveRequest.status = status.toLowerCase();
    await leaveRequest.save();

    await leaveRequest.populate('leaveTypeId', 'name maxDaysPerYear');
    await leaveRequest.populate('employeeId', 'name email department');

    res.status(200).json({
      success: true,
      message: `Leave request has been ${leaveRequest.status}`,
      data: leaveRequest
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
