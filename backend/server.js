require('dotenv').config();
const createApp = require('./app');
const { connectDB } = require('./config/db');
const { configureCloudinary } = require('./config/cloudinary');
const Admin = require('./models/Admin');
const Category = require('./models/Category');
const { seedAdminAccount } = require('./scripts/seedAdmin');
const { seedInitialCatalog } = require('./scripts/seedCatalog');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    const { usingMemoryFallback } = await connectDB();
    configureCloudinary();

    // Ensure local dev fallback has a working JWT secret & default admin credentials
    if (usingMemoryFallback && process.env.NODE_ENV !== 'production') {
      if (!process.env.JWT_SECRET || process.env.JWT_SECRET.startsWith('replace_with_')) {
        process.env.JWT_SECRET = 'mk_textiles_local_dev_jwt_secret_key_change_in_production_2026';
      }
      const devEmail = process.env.ADMIN_EMAIL || 'admin@mktextiles.in';
      const devPassword =
        process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD !== 'ChangeThisStrongPassword@2026'
          ? process.env.ADMIN_PASSWORD
          : 'Admin@MKTextiles2026';

      await seedAdminAccount({
        name: process.env.ADMIN_NAME || 'MK Textiles Admin',
        email: devEmail,
        password: devPassword,
      });
    } else if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      const adminCount = await Admin.countDocuments();
      if (adminCount === 0) {
        await seedAdminAccount();
      }
    }

    // Auto-seed initial 8 categories, 32 products & default banner whenever database is completely empty
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      await seedInitialCatalog();
      console.log('Database was empty — seeded initial 8 categories, 32 products & default banner.');
    }

    const app = createApp();
    app.listen(PORT, () => {
      console.log(
        `MK Textiles server running in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error('Failed to start MK Textiles server:', error.message);
    process.exit(1);
  }
}

startServer();
