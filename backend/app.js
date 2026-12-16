const fs = require('fs');
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const sanitizeMiddleware = require('./middleware/sanitizeMiddleware');
const { apiLimiter } = require('./middleware/rateLimiter');
const { notFoundHandler, errorHandler } = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const bannerRoutes = require('./routes/bannerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const {
  getRobotsTxt,
  getSitemapXml,
  serveFrontendWithSeo,
} = require('./controllers/seoController');

function createApp() {
  const app = express();

  // Trust first proxy when deployed behind Render / Railway / Nginx / Cloudflare
  app.set('trust proxy', 1);

  // Security headers via Helmet (allowing Cloudinary images & Google Maps embed)
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'blob:', 'https://res.cloudinary.com', 'https:'],
          frameSrc: ["'self'", 'https://maps.google.com', 'https://www.google.com'],
          connectSrc: ["'self'"],
        },
      },
    })
  );

  // CORS restrictions
  const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        // Allow same-origin / server-to-server / curl requests with no origin header
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not permitted by CORS policy'));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    })
  );

  // Body parsing & cookies
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  // Request sanitization & MongoDB injection protection
  app.use(sanitizeMiddleware);

  // General API rate limiting
  app.use('/api', apiLimiter);

  // Local uploads static serving (used in local dev/test when Cloudinary keys aren't set)
  const uploadsDir = path.join(__dirname, 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.use('/uploads', express.static(uploadsDir));

  // Public SEO endpoints
  app.get('/robots.txt', getRobotsTxt);
  app.get('/sitemap.xml', getSitemapXml);

  // Health check
  app.get('/api/health', (_req, res) => {
    res.status(200).json({ success: true, status: 'ok' });
  });

  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/categories', categoryRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/banner', bannerRoutes);
  app.use('/api/admin', adminRoutes);

  // Catch unmatched /api/* endpoints cleanly with JSON 404
  app.use('/api', notFoundHandler);

  // Serve built frontend with Server-Side SEO Prerendering when frontend/dist exists
  const frontendDist = path.resolve(__dirname, '..', 'frontend', 'dist');
  const distIndex = path.join(frontendDist, 'index.html');

  if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist, { index: false }));
    app.get('*', serveFrontendWithSeo(distIndex));
  }

  // Global error handler
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
