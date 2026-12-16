const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');
const createApp = require('../app');
const { connectDB, disconnectDB } = require('../config/db');
const { seedAdminAccount } = require('./seedAdmin');
const { seedInitialCatalog } = require('./seedCatalog');

// Minimal valid 1x1 PNG buffer (with authentic PNG magic bytes)
const VALID_1X1_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
  'base64'
);

async function runTests() {
  process.env.NODE_ENV = 'test';
  process.env.USE_IN_MEMORY_DB = 'true';
  process.env.JWT_SECRET = 'test_super_secret_64_char_jwt_signing_key_for_mk_textiles_2026';
  process.env.ADMIN_NAME = 'MK Textiles QA Admin';
  process.env.ADMIN_EMAIL = 'qa.admin@mktextiles.in';
  process.env.ADMIN_PASSWORD = 'StrongTestPassword@2026';
  process.env.FRONTEND_URL = 'http://localhost:5173';
  process.env.PUBLIC_SITE_URL = 'https://mktextiles.in';

  let server;
  let passed = 0;

  async function step(name, fn) {
    await fn();
    passed += 1;
    console.log(`  [PASS] ${name}`);
  }

  try {
    console.log('\n=== Starting MK Textiles End-to-End Integration & Security Tests ===\n');
    await connectDB();
    await seedAdminAccount();
    await seedInitialCatalog();

    const app = createApp();
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    let adminCookie = '';

    async function request(urlPath, options = {}) {
      const headers = { ...(options.headers || {}) };
      if (options.authenticated && adminCookie) {
        headers.Cookie = adminCookie;
      }
      if (options.jsonBody !== undefined) {
        headers['Content-Type'] = 'application/json';
      }

      const res = await fetch(`${baseUrl}${urlPath}`, {
        method: options.method || 'GET',
        headers,
        body:
          options.jsonBody !== undefined
            ? JSON.stringify(options.jsonBody)
            : options.rawBody,
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await res.json()
        : await res.text();

      return { status: res.status, headers: res.headers, data };
    }

    // 1. Security Headers & Unauthenticated Admin Route Protection
    await step('Helmet security headers & protected admin endpoints block unauthorized access', async () => {
      const health = await request('/api/health');
      assert.strictEqual(health.status, 200);
      assert.ok(health.headers.get('x-content-type-options') === 'nosniff');

      const protectedEndpoints = [
        { method: 'GET', path: '/api/auth/me' },
        { method: 'GET', path: '/api/admin/dashboard/stats' },
        { method: 'GET', path: '/api/admin/categories' },
        { method: 'POST', path: '/api/admin/categories' },
        { method: 'GET', path: '/api/admin/products' },
        { method: 'POST', path: '/api/admin/products' },
        { method: 'PUT', path: '/api/admin/banner' },
        { method: 'POST', path: '/api/admin/upload' },
      ];

      for (const ep of protectedEndpoints) {
        const res = await request(ep.path, { method: ep.method });
        assert.strictEqual(
          res.status,
          401,
          `Expected 401 for unauthenticated ${ep.method} ${ep.path}, got ${res.status}`
        );
      }
    });

    // 2. MongoDB Injection Defense on Login
    await step('MongoDB operator injection ($gt) on login is sanitized and rejected', async () => {
      const res = await request('/api/auth/login', {
        method: 'POST',
        jsonBody: { email: { $gt: '' }, password: { $gt: '' } },
      });
      assert.ok(res.status === 400 || res.status === 401);
      assert.strictEqual(res.data.success, false);
    });

    // 3. Admin Login, Session Verification (/me) & Logout
    await step('Admin login issues httpOnly JWT cookie, /api/auth/me succeeds, logout invalidates', async () => {
      const badLogin = await request('/api/auth/login', {
        method: 'POST',
        jsonBody: { email: 'qa.admin@mktextiles.in', password: 'WrongPassword123' },
      });
      assert.strictEqual(badLogin.status, 401);

      const loginRes = await request('/api/auth/login', {
        method: 'POST',
        jsonBody: {
          email: process.env.ADMIN_EMAIL,
          password: process.env.ADMIN_PASSWORD,
        },
      });
      assert.strictEqual(loginRes.status, 200);
      assert.strictEqual(loginRes.data.success, true);
      assert.strictEqual(loginRes.data.admin.password, undefined);

      const setCookie = loginRes.headers.get('set-cookie') || '';
      assert.ok(setCookie.includes('mk_admin_token='), 'Expected mk_admin_token cookie');
      assert.ok(setCookie.toLowerCase().includes('httponly'), 'Cookie must be HttpOnly');
      adminCookie = setCookie.split(';')[0];

      const meRes = await request('/api/auth/me', { authenticated: true });
      assert.strictEqual(meRes.status, 200);
      assert.strictEqual(meRes.data.admin.email, 'qa.admin@mktextiles.in');

      // Test logout clears cookie, then re-login for remaining admin tests
      const logoutRes = await request('/api/auth/logout', {
        method: 'POST',
        authenticated: true,
      });
      assert.strictEqual(logoutRes.status, 200);
      const clearedCookie = (logoutRes.headers.get('set-cookie') || '').split(';')[0];
      const afterLogout = await request('/api/auth/me', {
        headers: { Cookie: clearedCookie },
      });
      assert.strictEqual(afterLogout.status, 401);

      // Re-login
      const relogin = await request('/api/auth/login', {
        method: 'POST',
        jsonBody: {
          email: process.env.ADMIN_EMAIL,
          password: process.env.ADMIN_PASSWORD,
        },
      });
      adminCookie = (relogin.headers.get('set-cookie') || '').split(';')[0];
    });

    // 4. Dashboard Stats
    await step('Dashboard stats return initial seeded categories & products accurately', async () => {
      const statsRes = await request('/api/admin/dashboard/stats', { authenticated: true });
      assert.strictEqual(statsRes.status, 200);
      assert.strictEqual(statsRes.data.stats.totalCategories, 8);
      assert.strictEqual(statsRes.data.stats.totalProducts, 32);
      assert.strictEqual(statsRes.data.stats.activeProducts, 32);
      assert.strictEqual(statsRes.data.stats.recentProducts.length, 5);
    });

    // 5. Image Upload & Magic-Byte MIME Validation
    let uploadedTestImage = null;
    await step('Image upload validates MIME & magic bytes and uploads valid PNG', async () => {
      // Spoofed PNG with plain text bytes must fail magic-byte validation
      const spoofForm = new FormData();
      spoofForm.append(
        'images',
        new Blob(['not a real png image'], { type: 'image/png' }),
        'spoof.png'
      );
      spoofForm.append('folder', 'categories');

      const spoofRes = await request('/api/admin/upload', {
        method: 'POST',
        authenticated: true,
        rawBody: spoofForm,
      });
      assert.strictEqual(spoofRes.status, 400);

      // Disallowed MIME type (.txt) must fail
      const txtForm = new FormData();
      txtForm.append('images', new Blob(['hello'], { type: 'text/plain' }), 'readme.txt');
      const txtRes = await request('/api/admin/upload', {
        method: 'POST',
        authenticated: true,
        rawBody: txtForm,
      });
      assert.strictEqual(txtRes.status, 400);

      // Authentic PNG image upload must succeed
      const validForm = new FormData();
      validForm.append(
        'images',
        new Blob([VALID_1X1_PNG], { type: 'image/png' }),
        'valid.png'
      );
      validForm.append('folder', 'categories');

      const validRes = await request('/api/admin/upload', {
        method: 'POST',
        authenticated: true,
        rawBody: validForm,
      });
      assert.strictEqual(validRes.status, 200);
      assert.ok(validRes.data.image.url);
      uploadedTestImage = validRes.data.image;
    });

    // 6. Category CRUD, Duplicate Slug Prevention & Deletion Protection
    let customCategory = null;
    await step('Category CRUD, duplicate slug prevention, and active/inactive visibility', async () => {
      const createRes = await request('/api/admin/categories', {
        method: 'POST',
        authenticated: true,
        jsonBody: {
          name: 'Corporate Blazers',
          description: 'Tailored institutional blazers',
          image: uploadedTestImage,
          isActive: true,
        },
      });
      assert.strictEqual(createRes.status, 201);
      assert.strictEqual(createRes.data.category.slug, 'corporate-blazers');
      customCategory = createRes.data.category;

      // Duplicate slug must return 409
      const dupRes = await request('/api/admin/categories', {
        method: 'POST',
        authenticated: true,
        jsonBody: {
          name: 'Corporate Blazers',
          image: uploadedTestImage,
        },
      });
      assert.strictEqual(dupRes.status, 409);

      // Visible publicly while active
      const pubCats = await request('/api/categories');
      assert.ok(pubCats.data.categories.some((c) => c.slug === 'corporate-blazers'));

      // Deactivate category -> hidden publicly
      const deactRes = await request(`/api/admin/categories/${customCategory._id}`, {
        method: 'PUT',
        authenticated: true,
        jsonBody: { isActive: false },
      });
      assert.strictEqual(deactRes.status, 200);

      const pubCatsAfter = await request('/api/categories');
      assert.ok(!pubCatsAfter.data.categories.some((c) => c.slug === 'corporate-blazers'));

      const slugLookupInactive = await request('/api/categories/corporate-blazers');
      assert.strictEqual(slugLookupInactive.status, 404);
    });

    // 7. Product CRUD, Inactive Category Assignment Prevention & Category Delete Guard
    let customProduct = null;
    await step('Product creation rejects inactive categories, enforces unique slugs & blocks category deletion', async () => {
      // Attempting to create a new product under an inactive category must fail (400)
      const failInactiveCat = await request('/api/admin/products', {
        method: 'POST',
        authenticated: true,
        jsonBody: {
          name: 'Executive Navy Blazer',
          category: customCategory._id,
          shortDescription: 'Formal institutional blazer',
          images: [uploadedTestImage],
        },
      });
      assert.strictEqual(failInactiveCat.status, 400);

      // Re-activate category, then create product
      await request(`/api/admin/categories/${customCategory._id}`, {
        method: 'PUT',
        authenticated: true,
        jsonBody: { isActive: true },
      });

      const createProd = await request('/api/admin/products', {
        method: 'POST',
        authenticated: true,
        jsonBody: {
          name: 'Executive Navy Blazer',
          category: customCategory._id,
          shortDescription: 'Formal institutional blazer',
          description: 'Full description of executive navy blazer.',
          images: [uploadedTestImage, { url: '/images/cat-polo.jpg', publicId: '' }],
          sizes: ['M', 'L', 'XL'],
          colours: ['Navy Blue', 'Black'],
          specifications: [{ label: 'Fabric', value: 'Terry Rayon Suiting' }],
          customisationDetails: 'Pocket crest embroidery available',
          isActive: true,
        },
      });
      assert.strictEqual(createProd.status, 201);
      customProduct = createProd.data.product;

      // Duplicate product slug must return 409
      const dupProd = await request('/api/admin/products', {
        method: 'POST',
        authenticated: true,
        jsonBody: {
          name: 'Executive Navy Blazer',
          category: customCategory._id,
          images: [uploadedTestImage],
        },
      });
      assert.strictEqual(dupProd.status, 409);

      // Attempt to delete category while product is assigned MUST be blocked (400)
      const blockedDelCat = await request(`/api/admin/categories/${customCategory._id}`, {
        method: 'DELETE',
        authenticated: true,
      });
      assert.strictEqual(blockedDelCat.status, 400);

      // Product visible publicly
      const pubProd = await request(`/api/products/${customProduct.slug}`);
      assert.strictEqual(pubProd.status, 200);
      assert.strictEqual(pubProd.data.product.images.length, 2);

      // Deactivating category hides its active products from public endpoints & sitemap!
      await request(`/api/admin/categories/${customCategory._id}`, {
        method: 'PUT',
        authenticated: true,
        jsonBody: { isActive: false },
      });

      const hiddenByCat = await request(`/api/products/${customProduct.slug}`);
      assert.strictEqual(hiddenByCat.status, 404);

      const sitemapInactiveCat = await request('/sitemap.xml');
      assert.ok(!sitemapInactiveCat.data.includes(customProduct.slug));
      assert.ok(!sitemapInactiveCat.data.includes(customCategory.slug));

      // Edit product & delete product, then delete empty category
      const editProd = await request(`/api/admin/products/${customProduct._id}`, {
        method: 'PUT',
        authenticated: true,
        jsonBody: {
          name: 'Executive Navy Blazer Updated',
          isActive: false,
        },
      });
      assert.strictEqual(editProd.status, 200);
      assert.strictEqual(editProd.data.product.name, 'Executive Navy Blazer Updated');

      const delProd = await request(`/api/admin/products/${customProduct._id}`, {
        method: 'DELETE',
        authenticated: true,
      });
      assert.strictEqual(delProd.status, 200);

      const delEmptyCat = await request(`/api/admin/categories/${customCategory._id}`, {
        method: 'DELETE',
        authenticated: true,
      });
      assert.strictEqual(delEmptyCat.status, 200);
    });

    // 8. Homepage Banner Dynamic Replacement
    await step('Homepage banner GET & Admin PUT update dynamically', async () => {
      const initialBanner = await request('/api/banner');
      assert.strictEqual(initialBanner.status, 200);
      assert.strictEqual(initialBanner.data.banner.image.url, '/images/hero-banner.jpg');

      const newBannerUploadForm = new FormData();
      newBannerUploadForm.append(
        'images',
        new Blob([VALID_1X1_PNG], { type: 'image/png' }),
        'new-hero.png'
      );
      newBannerUploadForm.append('folder', 'banners');
      const bannerUpRes = await request('/api/admin/upload', {
        method: 'POST',
        authenticated: true,
        rawBody: newBannerUploadForm,
      });
      assert.strictEqual(bannerUpRes.status, 200);

      const putBanner = await request('/api/admin/banner', {
        method: 'PUT',
        authenticated: true,
        jsonBody: { image: bannerUpRes.data.image },
      });
      assert.strictEqual(putBanner.status, 200);

      const updatedBanner = await request('/api/banner');
      assert.strictEqual(updatedBanner.data.banner.image.url, bannerUpRes.data.image.url);
    });

    // 9. SEO Endpoints: robots.txt, dynamic sitemap.xml, and SSR HTML Prerendering
    await step('SEO robots.txt, active-only XML sitemap, and SSR dynamic product metadata work', async () => {
      const robots = await request('/robots.txt');
      assert.strictEqual(robots.status, 200);
      assert.ok(robots.data.includes('Disallow: /admin'));
      assert.ok(robots.data.includes('Sitemap: https://mktextiles.in/sitemap.xml'));

      const sitemap = await request('/sitemap.xml');
      assert.strictEqual(sitemap.status, 200);
      assert.ok(sitemap.data.includes('<loc>https://mktextiles.in/products/category/polo-t-shirts</loc>'));
      assert.ok(
        sitemap.data.includes(
          '<loc>https://mktextiles.in/products/classic-cotton-polo-t-shirt</loc>'
        )
      );

      // Verify Server-Side Prerendered HTML when frontend/dist exists
      const prodPageHtml = await request('/products/classic-cotton-polo-t-shirt');
      if (typeof prodPageHtml.data === 'string' && prodPageHtml.data.includes('<!doctype html>')) {
        assert.ok(
          prodPageHtml.data.includes(
            '<title>Classic Cotton Polo T-Shirt – Polo T-Shirts | MK Textiles Nagpur</title>'
          ),
          'Expected dynamic SSR product <title>'
        );
        assert.ok(
          prodPageHtml.data.includes('"@type":"Product"'),
          'Expected SSR Product JSON-LD structured data'
        );
        assert.ok(
          prodPageHtml.data.includes('"@type":"LocalBusiness"'),
          'Expected SSR LocalBusiness JSON-LD structured data'
        );
      }

      const adminPageHtml = await request('/admin/login');
      if (typeof adminPageHtml.data === 'string' && adminPageHtml.data.includes('<!doctype html>')) {
        assert.ok(
          adminPageHtml.data.includes('content="noindex, nofollow"'),
          'Expected noindex, nofollow on /admin/login'
        );
      }
    });

    // Clean up temporary test upload files created during test run
    for (const sub of ['categories', 'banners', 'products', 'general']) {
      const dir = path.join(__dirname, '..', 'uploads', sub);
      if (fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    }

    console.log(`\nALL ${passed} END-TO-END TEST SUITES PASSED SUCCESSFULLY!\n`);
    server.close();
    await disconnectDB();
    process.exit(0);
  } catch (err) {
    console.error('\n[TEST FAILURE]:', err);
    if (server) server.close();
    await disconnectDB().catch(() => {});
    process.exit(1);
  }
}

runTests();
