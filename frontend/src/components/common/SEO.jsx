import { useEffect } from 'react';
import { BUSINESS_INFO } from '@/utils/constants';

function upsertMeta(selector, attributes) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, val]) => {
    if (val !== undefined && val !== null) {
      el.setAttribute(key, val);
    }
  });
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function getBaseOrganizationSchema(origin) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BUSINESS_INFO.name,
      url: origin,
      logo: `${origin}/logo.svg`,
      email: BUSINESS_INFO.email,
      telephone: '+91-8048060834',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 35 Laxmi Nagar, Wardhaman Nagar, Pardi',
        addressLocality: BUSINESS_INFO.city,
        addressRegion: BUSINESS_INFO.state,
        postalCode: BUSINESS_INFO.postalCode,
        addressCountry: BUSINESS_INFO.country,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${origin}/#localbusiness`,
      name: BUSINESS_INFO.name,
      description:
        'Textile manufacturer and wholesale apparel supplier in Nagpur, Maharashtra manufacturing polo t-shirts, round neck t-shirts, cricket jerseys, school uniforms and tracksuits.',
      url: origin,
      image: `${origin}/images/hero-banner.jpg`,
      telephone: '+91-8048060834',
      email: BUSINESS_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 35 Laxmi Nagar, Wardhaman Nagar, Pardi',
        addressLocality: BUSINESS_INFO.city,
        addressRegion: BUSINESS_INFO.state,
        postalCode: BUSINESS_INFO.postalCode,
        addressCountry: BUSINESS_INFO.country,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '10:00',
          closes: '19:00',
        },
      ],
    },
  ];
}

export function SEO({
  title,
  description,
  canonicalPath = '/',
  ogImage = '/images/hero-banner.jpg',
  ogType = 'website',
  noindex = false,
  structuredData = null,
}) {
  useEffect(() => {
    const origin =
      import.meta.env.VITE_SITE_URL ||
      (typeof window !== 'undefined' ? window.location.origin : 'https://mktextiles.in');

    const fullTitle = title
      ? `${title} | MK Textiles Nagpur`
      : 'MK Textiles | Apparel Manufacturer & Wholesale Supplier in Nagpur';

    const metaDescription =
      description ||
      'MK Textiles is a Nagpur-based textile manufacturer and wholesale apparel supplier specialising in polo t-shirts, round neck t-shirts, cricket jerseys, school uniforms and tracksuits.';

    const canonicalUrl = `${origin}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`;
    const absoluteImage = ogImage?.startsWith('http') ? ogImage : `${origin}${ogImage}`;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: metaDescription,
    });

    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noindex ? 'noindex, nofollow' : 'index, follow',
    });

    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: metaDescription,
    });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: ogType });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: absoluteImage });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: 'MK Textiles',
    });

    // Twitter Cards
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: metaDescription,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: absoluteImage,
    });

    // JSON-LD Structured Data
    const existingScript = document.getElementById('mk-jsonld-seo');
    if (existingScript) {
      existingScript.remove();
    }

    if (!noindex) {
      const baseSchemas = getBaseOrganizationSchema(origin);
      const extraSchemas = structuredData
        ? Array.isArray(structuredData)
          ? structuredData
          : [structuredData]
        : [];

      const script = document.createElement('script');
      script.id = 'mk-jsonld-seo';
      script.type = 'application/ld+json';
      script.text = JSON.stringify([...baseSchemas, ...extraSchemas]);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, ogImage, ogType, noindex, structuredData]);

  return null;
}
