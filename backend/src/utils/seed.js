const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function seedAdmin() {
  const email = 'admin@example.com';
  const exists = await User.findOne({ where: { email } });
  if (exists) return;
  const passwordHash = await bcrypt.hash('Admin@123', 10);
  await User.create({ name: 'Admin', email, passwordHash, role: 'admin' });
  console.log('Seeded admin: admin@example.com / Admin@123');
}

module.exports = { seedAdmin };
