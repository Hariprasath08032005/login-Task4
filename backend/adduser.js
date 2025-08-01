const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
require('dotenv').config();

async function addUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    const users = [
      { username: 'Ram', email: 'ram@gmail.com', password: 'rk123456' },
      { username: 'Hari', email: 'hari2365@gmail.com', password: 'hr0098' },
      { username: 'Aruna', email: 'arunaD345@gmail.com', password: 'Ad0000' }
    ];

    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await User.create({
        username: user.username,
        email: user.email,
        password: hashedPassword
      });
      console.log(`✅ Created: ${user.email}`);
    }

    console.log('🎉 All users inserted successfully');
    mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error inserting users:', err.message);
  }
}

addUsers();