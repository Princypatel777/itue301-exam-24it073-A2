const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Import Middlewares
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const leaveTypeRoutes = require('./routes/leaveTypeRoutes');
const leaveRoutes = require('./routes/leaveRoutes');

// Initialize Express App
const app = express();

// Connect to MongoDB
connectDB();

// Global Middlewares
app.use(cors()); // Allow cross-origin requests from React frontend
app.use(express.json()); // Parse JSON request bodies
app.use(requestLogger); // Requirement: Log [METHOD] [PATH] [TIMESTAMP]

// API Endpoints
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/leave-types', leaveTypeRoutes);
app.use('/api/v1/leaves', leaveRoutes);

// Root route for health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Employee Leave Management System API is running...'
  });
});

// Requirement: Global Error Handler Middleware
app.use(errorHandler);

// Start Express Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(` Server running on http://localhost:${PORT}`);
  console.log(`==================================================`);
});
