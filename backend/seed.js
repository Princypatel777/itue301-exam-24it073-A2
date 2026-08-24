const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('./models/Employee');
const LeaveType = require('./models/LeaveType');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/employee_leave_db');
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await Employee.deleteMany({});
    await LeaveType.deleteMany({});

    // Seed Leave Types
    await LeaveType.insertMany([
      { name: 'Casual', maxDaysPerYear: 12 },
      { name: 'Sick', maxDaysPerYear: 10 },
      { name: 'Earned', maxDaysPerYear: 15 },
      { name: 'CompOff', maxDaysPerYear: 5 }
    ]);
    console.log('Leave Types Seeded!');

    // Seed Initial Employees for 3 roles: Employee, Manager, HR
    await Employee.insertMany([
      {
        name: 'Rahul Sharma',
        email: 'student@example.com',
        department: 'Information Technology',
        designation: 'Software Developer',
        leaveBalance: 20,
        role: 'employee'
      },
      {
        name: 'Vikram Singh',
        email: 'manager@example.com',
        department: 'Engineering',
        designation: 'Engineering Manager',
        leaveBalance: 20,
        role: 'manager'
      },
      {
        name: 'Priya Verma',
        email: 'hr@example.com',
        department: 'Human Resources',
        designation: 'HR Lead',
        leaveBalance: 20,
        role: 'hr'
      }
    ]);
    console.log('Demo Employees Seeded (Employee, Manager, HR)!');

    console.log('Database Seeding Complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error);
    process.exit(1);
  }
};

seedData();
