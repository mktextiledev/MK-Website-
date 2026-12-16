# MK Textiles – Backend API Documentation

Base API Prefix: `/api`

All responses return JSON with a `success` boolean flag (`true` or `false`).
All `/api/admin/*` endpoints and `GET /api/auth/me` require a valid JWT delivered via the `mk_admin_token` `HttpOnly` cookie (or `Authorization: Bearer <token>` header).

---

## 1. Authentication

### `POST /api/auth/login`
Authenticates the administrator and sets the `mk_admin_token` `HttpOnly` cookie. Protected by dedicated login rate limiting (`10` failed attempts / 15 minutes).

- **Request Body:**
  ```json
  {
    "email": "admin@mktextiles.in",
    "password": "YourStrongPassword@2026"
  }
  ```
- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "admin": {
      "id": "6755a1b2c3d4e5f601234567",
      "name": "MK Textiles Admin",
      "email": "admin@mktextiles.in"
    }
  }
  ```
- **Error Responses:** `400 Bad Request`, `401 Unauthorized`, `429 Too Many Requests`

### `GET /api/auth/me` *(Protected)*
Verifies the active administrator session.

- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "admin": {
      "id": "6755a1b2c3d4e5f601234567",
      "name": "MK Textiles Admin",
      "email": "admin@mktextiles.in"
    }
  }
  ```

### `POST /api/auth/logout`
Clears the `mk_admin_token` authentication cookie.

- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "message": "Logged out successfully."
  }
  ```

---

## 2. Public Categories

### `GET /api/categories`
Returns all **active** (`isActive: true`) categories sorted by creation order.

- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "categories": [
      {
        "_id": "6755a1b2c3d4e5f601234568",
        "name": "Polo T-shirt",
        "slug": "polo-t-shirt",
        "description": "Premium honeycomb pique and poly-cotton collared polo t-shirts...",
        "image": {
          "url": "https://res.cloudinary.com/.../cat-polo.jpg",
          "publicId": "mk-textiles/categories/abc123"
        },
        "isActive": true,
        "createdAt": "2026-12-08T12:00:00.000Z",
        "updatedAt": "2026-12-08T12:00:00.000Z"
      }
    ]
  }
  ```

### `GET /api/categories/:slug`
Returns a single **active** category by slug. Returns `404` if inactive or not found.

---

## 3. Public Products

### `GET /api/products`
Returns **active** products belonging to **active** categories.

- **Query Parameters:**
  - `category` *(optional)*: Category `slug` (e.g. `polo-t-shirt`) or MongoDB `ObjectId`
  - `search` *(optional)*: Case-insensitive search across product `name` and `shortDescription`
  - `page` *(optional, default `1`)*: Page number
  - `limit` *(optional, default `12`, max `50`)*: Results per page
- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "products": [
      {
        "_id": "6755a1b2c3d4e5f601234569",
        "name": "Corporate Honeycomb Pique Polo T-shirt",
        "slug": "corporate-honeycomb-pique-polo-t-shirt",
        "category": {
          "_id": "6755a1b2c3d4e5f601234568",
          "name": "Polo T-shirt",
          "slug": "polo-t-shirt",
          "isActive": true
        },
        "shortDescription": "220 GSM breathable honeycomb pique polo t-shirt...",
        "description": "Manufactured at our Nagpur facility...",
        "images": [
          { "url": "https://res.cloudinary.com/.../polo1.jpg", "publicId": "mk-textiles/products/p1" }
        ],
        "sizes": ["S", "M", "L", "XL", "XXL"],
        "colours": ["Navy Blue", "White", "Magenta / Maroon"],
        "specifications": [
          { "label": "Fabric", "value": "Combed Cotton Honeycomb Pique" },
          { "label": "GSM", "value": "220 – 240 GSM" }
        ],
        "customisationDetails": "Chest embroidery, screen printing and collar tipping available.",
        "isActive": true
      }
    ],
    "pagination": {
      "total": 6,
      "page": 1,
      "limit": 12,
      "pages": 1
    }
  }
  ```

### `GET /api/products/:slug`
Returns full details for a single active product whose category is also active. Returns `404` otherwise.

---

## 4. Public Homepage Banner

### `GET /api/banner`
Returns the active homepage hero banner image (or the initial default website banner if no custom upload has been saved yet).

- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "banner": {
      "image": {
        "url": "/images/hero-banner.jpg",
        "publicId": ""
      },
      "updatedAt": "2026-12-08T12:00:00.000Z"
    }
  }
  ```

---

## 5. Admin Dashboard *(Protected)*

### `GET /api/admin/dashboard/stats`
Returns overview counts and the 5 most recently added products.

- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "stats": {
      "totalCategories": 5,
      "totalProducts": 6,
      "activeProducts": 6,
      "recentProducts": []
    }
  }
  ```

---

## 6. Admin Categories *(Protected)*

### `GET /api/admin/categories`
Lists all categories (both active and inactive) along with `productCount` for each category.

### `POST /api/admin/categories`
Creates a new category. Auto-generates `slug` from `name` if omitted and prevents duplicate slugs (`409 Conflict`).

- **Request Body:**
  ```json
  {
    "name": "Polo T-shirt",
    "slug": "polo-t-shirt",
    "description": "Premium collared polo t-shirts",
    "image": { "url": "https://res.cloudinary.com/...", "publicId": "mk-textiles/categories/..." },
    "isActive": true
  }
  ```

### `PUT /api/admin/categories/:id`
Updates category fields or toggles `isActive`. Automatically deletes replaced Cloudinary image if `publicId` changed.

### `DELETE /api/admin/categories/:id`
Deletes a category **only if `0` products are assigned to it**. Returns `400 Bad Request` if products are still assigned.

---

## 7. Admin Products *(Protected)*

### `GET /api/admin/products`
Lists products for admin management.
- **Query Parameters:** `search`, `category` (Category ObjectId), `status` (`active` | `inactive`), `page`, `limit`, or `id` (fetch single product for edit form).

### `POST /api/admin/products`
Creates a product. Requires an existing **active** `category`, unique `slug`, and at least one image.

### `PUT /api/admin/products/:id`
Updates product details, images, sizes, colours, specifications, customisation details or status. Removed Cloudinary images are deleted automatically.

### `DELETE /api/admin/products/:id`
Deletes the product and cleans up its stored Cloudinary images.

---

## 8. Admin Homepage Banner & Image Upload *(Protected)*

### `PUT /api/admin/banner`
Replaces the homepage hero banner image in MongoDB and removes the previous Cloudinary banner asset.
- **Request Body:**
  ```json
  {
    "image": {
      "url": "https://res.cloudinary.com/.../banner.jpg",
      "publicId": "mk-textiles/banners/xyz"
    }
  }
  ```

### `POST /api/admin/upload`
Multipart form upload (`Content-Type: multipart/form-data`).
- **Fields:**
  - `images`: 1 to 10 image files (`image/jpeg`, `image/png`, `image/webp`; max `5 MB` per file; verified by binary magic bytes)
  - `folder`: `categories` | `products` | `banners` | `general`
- **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "image": { "url": "https://res.cloudinary.com/...", "publicId": "mk-textiles/products/..." },
    "images": [
      { "url": "https://res.cloudinary.com/...", "publicId": "mk-textiles/products/..." }
    ]
  }
  ```

---

## 9. Developer-Controlled SEO Endpoints

- `GET /robots.txt` — Allows public crawling, disallows `/admin` and `/api/`, references `/sitemap.xml`.
- `GET /sitemap.xml` — Dynamically generated XML sitemap containing static public pages plus **only active categories** and **only active products belonging to active categories**.
