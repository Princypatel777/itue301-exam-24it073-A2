const jwt = require('jsonwebtoken');

/**
 * AuthGuard Middleware
 * Requirement: Validates JWT token passed in header "Authorization: Bearer <token>"
 */
const authGuard = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Check if Authorization header exists and starts with "Bearer "
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No authentication token provided.'
    });
  }

  // 2. Extract token from header ("Bearer <token>")
  const token = authHeader.split(' ')[1];

  try {
    // 3. Verify token with JWT_SECRET
    const secret = process.env.JWT_SECRET || 'supersecretkey_leave_management_2026';
    const decoded = jwt.verify(token, secret);

    // 4. Attach decoded employee information to request object
    req.user = decoded;
    next(); // Token is valid, proceed to next handler
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.'
    });
  }
};

module.exports = authGuard;
