const mongoose = require('mongoose');

/**
 * Connects Express app to MongoDB using Mongoose.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/employee_leave_db');
    console.log(`[MongoDB Connected]: Host ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    process.exit(1); // Stop app if database connection fails
  }
};

module.exports = connectDB;
