# MK Textiles – Official Business Website & Simple Admin Panel

A modern, responsive wholesale apparel manufacturing website and ultra-simple administrator panel built for **MK Textiles** (Nagpur, Maharashtra).

---

## 1. Key Features

### Public Website
- **Homepage (`/`)**:
  - Dynamic hero banner image (admin-replaceable) with preserved brand headline (`"Quality Apparel. Crafted for Every Need."`), description, and CTAs.
  - Business Highlights bar (`Manufacturer & Supplier`, `Quality Fabric`, `Bulk Orders`, `Customisation Available`).
  - Dynamic Product Categories fetched live from MongoDB (only active categories displayed) + `View All` card.
  - Why Choose MK Textiles manufacturing showcase (`Quality Materials`, `Custom Designs`, `Bulk Production`, `Reliable Delivery`).
  - Customisation CTA banner (`"Your Brand. Your Design. Our Craft."`).
  - About Us preview & Nagpur facility Google Maps contact section.
  - Signature dark Navy "Get in Touch with Us" contact strip & dynamic footer.
- **About Us (`/about`)**: Static company story, manufacturing capabilities, fabric quality, customisation, and customer sectors.
- **Manufacturing (`/manufacturing`)**: 5-stage garment manufacturing workflow and custom logo branding capabilities.
- **Products Catalog (`/products` & `/products/category/:categorySlug`)**: Dynamic active categories filter, search, pagination, product cards, and direct WhatsApp wholesale enquiry links.
- **Product Details (`/products/:slug`)**: Multi-image gallery, sizes, colours, structured specifications table, customisation options, and prefilled WhatsApp `Enquire Now` CTA (`"Hello MK Textiles, I am interested in [Product Name]. Please share the details and wholesale quotation."`).
- **Contact Us (`/contact`)**: Fixed Nagpur business contact information (`08048060834`, `mktextilesnagpur@gmail.com`, `Sunday – Saturday 10:00 AM – 07:00 PM`), click-to-call, WhatsApp desk, enquiry form, and Google Maps embed.

### Simple Admin Panel (`/admin/login` → `/admin/dashboard`)
Contains **strictly only** the 6 essential items for effortless operation by non-technical users:
1. **Dashboard**: Total Categories, Total Products, Active Products, Recent Products, and Quick Action buttons.
2. **Categories**: Add, edit, delete (guarded when products are assigned), activate/deactivate, auto-slug, and image upload/replace.
3. **Products**: Add, edit, delete, activate/deactivate, multiple product images with live previews before saving, quick-toggle sizes & colours, specifications rows, search, category/status filtering, and pagination.
4. **Homepage Banner**: Live hero banner preview + one-click hero image upload & replacement (preserving homepage text and buttons).
5. **View Website**
6. **Logout**

### Developer-Controlled SEO & Security
- Static & dynamic `<title>`, meta descriptions, canonical URLs, Open Graph, Twitter Cards, `Organization` + `LocalBusiness` + `Product` JSON-LD structured data.
- Server-Side SEO HTML metadata prerendering in Express for search engine crawlers on dynamic `/products/:slug` and `/products/category/:slug` URLs.
- Dynamic `/robots.txt` and `/sitemap.xml` (strictly active categories and active products only).
- `bcryptjs` password hashing (12 rounds), `HttpOnly` JWT cookies, Helmet CSP headers, CORS whitelist, general & login brute-force rate limiting, recursive MongoDB operator (`$`) injection sanitization, and Multer file size + MIME + binary magic-byte verification.

---

## 2. Project Structure

```text
MK Textile/
├── backend/
│   ├── config/          # MongoDB Atlas & Cloudinary configuration
│   ├── controllers/     # Auth, Category, Product, Banner, Dashboard, Upload, SEO
│   ├── middleware/      # JWT auth, rate limiters, NoSQL sanitizer, upload validator, error handler
│   ├── models/          # Admin, Category, Product, HomepageBanner (4 essential models)
│   ├── routes/          # Modular public & protected admin API routers
│   ├── scripts/         # seedAdmin.js, seedCatalog.js, runTests.js
│   ├── services/        # Cloudinary upload & deletion service
│   ├── utils/           # AppError, asyncHandler, slugify
│   ├── app.js           # Express application factory
│   ├── server.js        # Server entry point
│   └── .env.example     # Backend environment variable template
├── frontend/
│   ├── public/          # Vector brand logo, favicon, robots.txt, studio apparel imagery
│   ├── src/
│   │   ├── admin/       # Login, Dashboard, Categories, Products, Product Form, Banner, ProtectedRoute
│   │   ├── assets/      # Brand SVG logo asset
│   │   ├── components/  # shadcn/ui (JS), Header, Footer, SEO, Homepage & Product components
│   │   ├── hooks/       # useAuth, useCatalog, useDebounce
│   │   ├── layouts/     # PublicLayout, AdminLayout
│   │   ├── pages/       # HomePage, AboutPage, ManufacturingPage, ProductsPage, ProductDetailPage, ContactPage
│   │   ├── services/    # Axios client, publicService, adminService
│   │   └── utils/       # Brand constants, WhatsApp link builders, slugify, cn
│   └── .env.example     # Frontend environment variable template
└── docs/
    └── API_DOCUMENTATION.md
```

---

## 3. Local Setup Instructions

### Prerequisites
- **Node.js** `v18+` (tested on `v22`)
- **MongoDB Atlas** cluster connection URI
- **Cloudinary** account (`Cloud Name`, `API Key`, `API Secret`)

### Step 1: Configure Backend Environment
```bash
cd backend
cp .env.example .env
```
Open `backend/.env` and fill in your credentials:
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `JWT_SECRET`: A strong 64-character random secret string
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`: Initial admin login credentials
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: Your Cloudinary credentials
- `FRONTEND_URL`: `http://localhost:5173`
- `PUBLIC_SITE_URL`: `http://localhost:5173` (or your production domain)

### Step 2: Install Dependencies & Seed Database
```bash
# Inside /backend
npm install

# Create initial administrator account
npm run seed:admin

# (Optional) Seed initial 5 MK Textiles categories, sample products & default hero banner
npm run seed:catalog
```

### Step 3: Start Backend & Frontend in Development
```bash
# Terminal 1 – Start Backend API on http://localhost:5000
cd backend
npm run dev

# Terminal 2 – Start Vite Frontend on http://localhost:5173
cd frontend
cp .env.example .env
npm install
npm run dev
```
- **Public Website**: `http://localhost:5173`
- **Admin Panel**: `http://localhost:5173/admin/login`

---

## 4. Running Automated End-to-End Tests

The backend includes a self-contained integration & security test suite covering admin authentication, protected routes, category/product CRUD, deletion guards, image magic-byte validation, banner updates, NoSQL injection defense, `robots.txt`, dynamic `sitemap.xml`, and SSR SEO prerendering:

```bash
cd backend
npm test
```

---

## 5. Production Deployment Instructions

### Option A: Unified Single-Service Deployment (Render / Railway / VPS – Recommended)
When `frontend/dist` is built, the Express backend automatically serves the static frontend assets **and** injects server-side prerendered SEO metadata (`<title>`, `<meta>`, Open Graph, and JSON-LD) for every public route (`/products/:slug`, `/products/category/:slug`, etc.).

1. **Build Frontend**:
   ```bash
   cd frontend
   VITE_API_URL=/api VITE_SITE_URL=https://yourdomain.com npm run build
   ```
2. **Install & Configure Backend**:
   Set production environment variables on your host:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `PUBLIC_SITE_URL=https://yourdomain.com`
   - `FRONTEND_URL=https://yourdomain.com`
   - `MONGODB_URI=mongodb+srv://...`
   - `JWT_SECRET=<strong-production-secret>`
   - `CLOUDINARY_CLOUD_NAME=...`
   - `CLOUDINARY_API_KEY=...`
   - `CLOUDINARY_API_SECRET=...`
3. **Seed Initial Admin Once**:
   ```bash
   cd backend
   ADMIN_EMAIL=admin@yourdomain.com ADMIN_PASSWORD=StrongPassword! npm run seed:admin
   npm run seed:catalog
   ```
4. **Start Production Server**:
   ```bash
   cd backend
   npm start
   ```

### Option B: Split Frontend (Vercel / Netlify) + Backend (Render / Railway)
1. Deploy `backend/` to Render/Railway with `FRONTEND_URL=https://your-frontend-domain.com` and `NODE_ENV=production`.
2. Deploy `frontend/` to Vercel/Netlify with `VITE_API_URL=https://your-backend-domain.com/api` and `VITE_SITE_URL=https://your-frontend-domain.com`, plus a SPA rewrite rule (`/* -> /index.html`) and proxy `/sitemap.xml` & `/robots.txt` to your backend domain.
