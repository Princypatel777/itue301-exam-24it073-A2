/**
 * Global requestLogger Middleware
 * Requirement: Logs [METHOD] [PATH] [TIMESTAMP] for every incoming HTTP request.
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.originalUrl} - ${timestamp}`);
  next(); // Pass control to the next middleware or route handler
};

module.exports = requestLogger;
