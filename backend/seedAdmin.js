const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');
require('dotenv').config();

// Create default admin account
async function createAdmin() {
  try {
    await connectDB();

    // Check if admin exists
    const adminExists = await User.findOne({ role: 'admin' });
    if (adminExists) {
      console.log('Admin account already exists');
      process.exit(0);
    }

    // Create admin
    const admin = new User({
      name: 'Admin',
      email: 's.bhavy1212@gmail.com',
      password: 'Admin@123',
      role: 'admin',
      phone: '9999999999',
      address: 'Company Address',
    });

    await admin.save();
    console.log('✓ Admin account created successfully');
    console.log('Email: s.bhavy1212@gmail.com');
    console.log('Password: Admin@123');
    console.log('Please change the password after first login!');

    process.exit(0);
  } catch (err) {
    console.error('Error creating admin:', err);
    process.exit(1);
  }
}

createAdmin();
