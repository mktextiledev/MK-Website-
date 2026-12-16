const fs = require('fs');
const path = require('path');
const Category = require('../models/Category');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSiteOrigin(req) {
  if (process.env.PUBLIC_SITE_URL) {
    return process.env.PUBLIC_SITE_URL.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const host = req.get('host') || 'localhost:5000';
  return `${proto}://${host}`;
}

// GET /robots.txt
const getRobotsTxt = (req, res) => {
  const origin = getSiteOrigin(req);
  const content = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /api/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
  ].join('\n');

  res.type('text/plain').send(content);
};

// GET /sitemap.xml (Only active categories and active products in active categories)
const getSitemapXml = asyncHandler(async (req, res) => {
  const origin = getSiteOrigin(req);
  const nowIso = new Date().toISOString();

  const activeCategories = await Category.find({ isActive: true })
    .select('_id slug updatedAt')
    .lean();
  const activeCategoryIds = activeCategories.map((c) => c._id);

  const activeProducts =
    activeCategoryIds.length > 0
      ? await Product.find({
          isActive: true,
          category: { $in: activeCategoryIds },
        })
          .select('slug updatedAt')
          .lean()
      : [];

  const staticRoutes = [
    { loc: `${origin}/`, priority: '1.0', changefreq: 'weekly', lastmod: nowIso },
    { loc: `${origin}/about`, priority: '0.8', changefreq: 'monthly', lastmod: nowIso },
    { loc: `${origin}/manufacturing`, priority: '0.8', changefreq: 'monthly', lastmod: nowIso },
    { loc: `${origin}/products`, priority: '0.9', changefreq: 'daily', lastmod: nowIso },
    { loc: `${origin}/contact`, priority: '0.8', changefreq: 'monthly', lastmod: nowIso },
  ];

  const categoryUrls = activeCategories.map((cat) => ({
    loc: `${origin}/products/category/${encodeURIComponent(cat.slug)}`,
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: (cat.updatedAt ? new Date(cat.updatedAt) : new Date()).toISOString(),
  }));

  const productUrls = activeProducts.map((prod) => ({
    loc: `${origin}/products/${encodeURIComponent(prod.slug)}`,
    priority: '0.80',
    changefreq: 'weekly',
    lastmod: (prod.updatedAt ? new Date(prod.updatedAt) : new Date()).toISOString(),
  }));

  const allUrls = [...staticRoutes, ...categoryUrls, ...productUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.header('Content-Type', 'application/xml; charset=utf-8').send(xml);
});

// Server-side SEO metadata & JSON-LD prerendering for dynamic crawler discovery
async function buildRouteSeoMeta(req) {
  const origin = getSiteOrigin(req);
  const urlPath = req.path;

  const baseOrgSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'MK Textiles',
      url: origin,
      logo: `${origin}/logo.svg`,
      email: 'mktextilesnagpur@gmail.com',
      telephone: '+91-8048060834',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 35 Laxmi Nagar, Wardhaman Nagar, Pardi',
        addressLocality: 'Nagpur',
        addressRegion: 'Maharashtra',
        postalCode: '441805',
        addressCountry: 'IN',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'MK Textiles',
      url: origin,
      image: `${origin}/images/hero-banner.jpg`,
      telephone: '+91-8048060834',
      email: 'mktextilesnagpur@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 35 Laxmi Nagar, Wardhaman Nagar, Pardi',
        addressLocality: 'Nagpur',
        addressRegion: 'Maharashtra',
        postalCode: '441805',
        addressCountry: 'IN',
      },
    },
  ];

  let meta = {
    title: 'MK Textiles | Apparel Manufacturer & Wholesale Supplier in Nagpur',
    description:
      'MK Textiles manufactures and supplies wholesale polo t-shirts, round neck t-shirts, cricket jerseys, school uniforms and tracksuits in Nagpur, Maharashtra.',
    canonical: `${origin}${urlPath}`,
    ogImage: `${origin}/images/hero-banner.jpg`,
    ogType: 'website',
    robots: urlPath.startsWith('/admin') ? 'noindex, nofollow' : 'index, follow',
    schemas: urlPath.startsWith('/admin') ? [] : baseOrgSchemas,
  };

  if (urlPath === '/about') {
    meta.title = 'About Us – Textile Manufacturer & Wholesale Apparel Supplier | MK Textiles Nagpur';
    meta.description =
      'Learn about MK Textiles in Nagpur, Maharashtra — our apparel manufacturing background, quality standards, custom branding capabilities and wholesale supply.';
  } else if (urlPath === '/manufacturing') {
    meta.title = 'Apparel Manufacturing Process & Custom Branding Facility | MK Textiles Nagpur';
    meta.description =
      'Discover MK Textiles apparel manufacturing workflow in Nagpur — fabric GSM selection, industrial stitching, custom logo embroidery and sublimation printing.';
  } else if (urlPath === '/contact') {
    meta.title = 'Contact Us – Wholesale Apparel Enquiries in Nagpur | MK Textiles Nagpur';
    meta.description =
      'Contact MK Textiles at Plot No. 35 Laxmi Nagar, Wardhaman Nagar, Pardi, Nagpur (Phone: 08048060834, Email: mktextilesnagpur@gmail.com).';
  } else if (urlPath === '/products') {
    meta.title =
      'Wholesale Apparel Catalog – Polo T-shirts, Jerseys, Uniforms & Tracksuits | MK Textiles Nagpur';
    meta.description =
      'Browse MK Textiles wholesale apparel products including polo t-shirts, round neck t-shirts, cricket jerseys, school uniforms and tracksuits.';
  } else if (urlPath.startsWith('/products/category/')) {
    const slug = decodeURIComponent(urlPath.replace('/products/category/', '').split('/')[0] || '')
      .toLowerCase()
      .trim();
    if (slug) {
      const cat = await Category.findOne({ slug, isActive: true }).lean();
      if (cat) {
        meta.title = `${cat.name} Manufacturer & Wholesale Supplier | MK Textiles Nagpur`;
        meta.description =
          cat.description ||
          `Explore wholesale ${cat.name.toLowerCase()} manufactured by MK Textiles in Nagpur. Bulk orders and custom logo branding available.`;
        meta.canonical = `${origin}/products/category/${cat.slug}`;
        if (cat.image?.url) {
          meta.ogImage = cat.image.url.startsWith('http')
            ? cat.image.url
            : `${origin}${cat.image.url}`;
        }
      }
    }
  } else if (urlPath.startsWith('/products/')) {
    const slug = decodeURIComponent(urlPath.replace('/products/', '').split('/')[0] || '')
      .toLowerCase()
      .trim();
    if (slug) {
      const prod = await Product.findOne({ slug, isActive: true })
        .populate('category', 'name slug isActive')
        .lean();
      if (prod && prod.category && prod.category.isActive) {
        meta.title = `${prod.name} – ${prod.category.name} | MK Textiles Nagpur`;
        meta.description =
          prod.shortDescription ||
          `Wholesale ${prod.name} manufactured by MK Textiles in Nagpur. Custom sizes, colours and logo branding available.`;
        meta.canonical = `${origin}/products/${prod.slug}`;
        meta.ogType = 'product';
        const firstImg = prod.images?.[0]?.url;
        if (firstImg) {
          meta.ogImage = firstImg.startsWith('http') ? firstImg : `${origin}${firstImg}`;
        }
        meta.schemas = [
          ...baseOrgSchemas,
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: prod.name,
            description: meta.description,
            image: meta.ogImage,
            brand: { '@type': 'Brand', name: 'MK Textiles' },
            category: prod.category.name,
          },
        ];
      }
    }
  }

  return meta;
}

function renderHtmlWithSeo(templateHtml, meta) {
  const headTags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:site_name" content="MK Textiles" />`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
    meta.schemas.length > 0
      ? `<script id="mk-jsonld-seo" type="application/ld+json">${JSON.stringify(meta.schemas)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  // Strip static default title/description/og tags from index.html template before injecting route-specific SEO tags
  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/i, '')
    .replace(/<meta\s+property="og:[^"]+"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[\s\S]*?\/>/gi, '');

  html = html.replace('</head>', `    ${headTags}\n  </head>`);
  return html;
}

const serveFrontendWithSeo = (distIndexPath) =>
  asyncHandler(async (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    if (!fs.existsSync(distIndexPath)) {
      return next();
    }
    const templateHtml = await fs.promises.readFile(distIndexPath, 'utf8');
    const meta = await buildRouteSeoMeta(req);
    const rendered = renderHtmlWithSeo(templateHtml, meta);
    res.type('html').send(rendered);
  });

module.exports = {
  getRobotsTxt,
  getSitemapXml,
  serveFrontendWithSeo,
};
