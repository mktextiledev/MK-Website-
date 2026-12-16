require('dotenv').config();
const createApp = require('../app');
const { connectDB } = require('../config/db');
const { seedAdminAccount } = require('./seedAdmin');
const { seedInitialCatalog } = require('./seedCatalog');

async function startLocalDemo() {
  process.env.NODE_ENV = process.env.NODE_ENV || 'development';
  process.env.USE_IN_MEMORY_DB = 'true';
  process.env.JWT_SECRET =
    process.env.JWT_SECRET || 'local_demo_jwt_secret_key_for_mk_textiles_nagpur_2026';
  process.env.ADMIN_NAME = process.env.ADMIN_NAME || 'MK Textiles Admin';
  process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@mktextiles.in';
  process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@MKTextiles2026';

  const port = process.env.PORT || 5000;

  await connectDB();
  await seedAdminAccount();
  await seedInitialCatalog();

  const app = createApp();
  app.listen(port, () => {
    console.log('\n============================================================');
    console.log(`MK Textiles Full-Stack Server running at http://localhost:${port}`);
    console.log(`Public Website : http://localhost:${port}/`);
    console.log(`Admin Panel    : http://localhost:${port}/admin/login`);
    console.log(`Admin Email    : ${process.env.ADMIN_EMAIL}`);
    console.log(`Admin Password : ${process.env.ADMIN_PASSWORD}`);
    console.log('============================================================\n');
  });
}

startLocalDemo().catch((err) => {
  console.error('Demo server failed to start:', err);
  process.exit(1);
});
