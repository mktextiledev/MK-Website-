require('dotenv').config();
const Admin = require('../models/Admin');
const { connectDB, disconnectDB } = require('../config/db');

async function seedAdminAccount({ name, email, password } = {}) {
  const adminName = (name || process.env.ADMIN_NAME || 'MK Textiles Admin').trim();
  const adminEmail = (email || process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const adminPassword = password || process.env.ADMIN_PASSWORD || '';

  if (!adminEmail || !adminPassword) {
    throw new Error(
      'ADMIN_EMAIL and ADMIN_PASSWORD must be set in your .env file before running seed:admin.'
    );
  }

  if (adminPassword.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters long.');
  }

  let admin = await Admin.findOne({ email: adminEmail }).select('+password');

  if (admin) {
    admin.name = adminName;
    admin.password = adminPassword;
    await admin.save();
    return { admin, created: false };
  }

  admin = await Admin.create({
    name: adminName,
    email: adminEmail,
    password: adminPassword,
  });

  return { admin, created: true };
}

if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      const { admin, created } = await seedAdminAccount();
      console.log(
        created
          ? `Initial administrator created: ${admin.email}`
          : `Existing administrator updated: ${admin.email}`
      );
      await disconnectDB();
      process.exit(0);
    } catch (error) {
      console.error('Admin seed failed:', error.message);
      await disconnectDB().catch(() => {});
      process.exit(1);
    }
  })();
}

module.exports = { seedAdminAccount };
