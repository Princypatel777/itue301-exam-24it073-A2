const express = require('express');
const router = express.Router();
const LeaveType = require('../models/LeaveType');

/**
 * GET /api/v1/leave-types
 * Public Route
 * Returns list of leave types available in system.
 */
router.get('/', async (req, res, next) => {
  try {
    let leaveTypes = await LeaveType.find();

    // If database has no leave types yet, seed default ones automatically
    if (leaveTypes.length === 0) {
      leaveTypes = await LeaveType.insertMany([
        { name: 'Casual', maxDaysPerYear: 12 },
        { name: 'Sick', maxDaysPerYear: 10 },
        { name: 'Earned', maxDaysPerYear: 15 },
        { name: 'CompOff', maxDaysPerYear: 5 }
      ]);
    }

    res.status(200).json({
      success: true,
      count: leaveTypes.length,
      data: leaveTypes
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
