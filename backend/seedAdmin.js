// backend/seedAdmin.js
require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');

(async () => {
  try {
    await connectDB();

    // Delete existing admin if it exists
    const deleted = await User.deleteOne({ email: 'admin@thefolio.com' });
    console.log('Deleted existing admin:', deleted.deletedCount);

    // Create new admin (password will be hashed by pre-save hook)
    const user = new User({
      name: 'TheFolio Admin',
      email: 'admin@thefolio.com',
      password: 'AdminMC@123',  // plain here, but will be hashed automatically
      role: 'admin',
    });

    await user.save(); // 👈 triggers pre-save hook

    console.log('Admin account created successfully!');
    console.log('Email:    admin@thefolio.com');
    console.log('Password: AdminMC@123'); // this is the password you’ll use to log in
    console.log('User ID:', user._id);

    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
