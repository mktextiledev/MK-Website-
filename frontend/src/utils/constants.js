export const BUSINESS_INFO = {
  name: 'MK Textiles',
  tagline: 'Textile Manufacturer & Wholesale Apparel Supplier',
  phoneDisplay: '08048060834',
  phoneTel: 'tel:08048060834',
  phoneNote: '(Please keep 0 before dialling the number)',
  whatsappInternational: '918048060834',
  email: 'mktextilesnagpur@gmail.com',
  emailHref: 'mailto:mktextilesnagpur@gmail.com',
  hoursDays: 'Sunday – Saturday',
  hoursShortDays: 'Sun–Sat:',
  hoursTime: '10:00 AM – 07:00 PM',
  address: 'Plot No. 35 Laxmi Nagar, Wardhaman Nagar, Pardi, Nagpur, 441805, India',
  city: 'Nagpur',
  state: 'Maharashtra',
  postalCode: '441805',
  country: 'IN',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Plot%20No.%2035%20Laxmi%20Nagar%2C%20Wardhaman%20Nagar%2C%20Pardi%2C%20Nagpur%2C%20441805%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Plot+No.+35+Laxmi+Nagar+Wardhaman+Nagar+Pardi+Nagpur+441805+India',
};

export const NAV_CATEGORIES_MENU = {
  label: 'Categories',
  to: '/products',
  groups: [
    {
      label: 'Uniform',
      to: '/products',
      children: [
        { label: 'School', slug: 'school-uniforms' },
        { label: 'Corporate', slug: 'corporate-uniforms' },
      ],
    },
    {
      label: 'Sports',
      to: '/products',
      // Multi-column mega-menu: each column has a heading + items
      columns: [
        {
          heading: 'By Product',
          items: [
            { label: 'Cricket Jerseys', slug: 'cricket-jerseys', image: '/images/cat-cricket-jersey.jpg' },
            { label: 'Tracksuits', slug: 'tracksuits', image: '/images/cat-track-suit.jpg' },
            { label: 'Sportswear', slug: 'sportswear', image: '/images/cat-sportswear.jpg' },
            { label: 'Polo T-Shirts', slug: 'polo-t-shirts', image: '/images/cat-polo.jpg' },
          ],
        },
        {
          heading: 'By Purpose',
          items: [
            { label: 'Team Jerseys', slug: 'cricket-jerseys', image: '/images/prod-cricket-mannequin.jpg' },
            { label: 'Training Wear', slug: 'sportswear', image: '/images/cat-sportswear.jpg' },
            { label: 'Marathon T-Shirts', slug: 'marathon-t-shirts', image: '/images/marathon1.png' },
            { label: 'School Sports', slug: 'school-sports', image: '/images/Four Children in Colourful Sports Uniforms.png' },
            { label: 'Event T-Shirts', slug: 'event-t-shirts', image: '/images/event tshirt.png' },
          ],
        },
        {
          heading: 'By Type',
          items: [
            { label: 'Full Tracksuits', slug: 'tracksuits', image: '/images/prod-tracksuit-mannequin.jpg' },
            { label: 'Sublimation Jerseys', slug: 'cricket-jerseys', image: '/images/cat-cricket-jersey.jpg' },
            { label: 'Dry-Fit T-Shirts', slug: 'sportswear', image: '/images/cat-sportswear.jpg' },
            { label: 'Round Neck Tees', slug: 'round-neck-t-shirts', image: '/images/cat-round-neck.jpg' },
          ],
        },
      ],
      children: [], // kept for mobile accordion fallback
    },
    {
      label: 'Caps',
      to: '/products/category/caps',
      children: [],
    },
    {
      label: 'Customized',
      to: '/products/category/customised-t-shirts',
      children: [],
    },
    {
      label: 'Hospitals / Hospitality',
      to: '/products',
      children: [
        { label: 'Towel / Cleaner', slug: 'towel-cleaner' },
        { label: 'Duvet', slug: 'duvet' },
        { label: 'Chef Cloth', slug: 'chef-cloth' },
        { label: 'Apron', slug: 'apron' },
      ],
    },
  ],
};

export const DEFAULT_HERO_BANNER = '/images/hero-banner.jpg';

export const COMMON_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Kids (24–34)'];

export const COMMON_COLOURS = [
  'Navy Blue',
  'White',
  'Magenta / Maroon',
  'Royal Blue',
  'Black',
  'Orange',
  'Heather Grey',
  'Sky Blue',
  'Bottle Green',
  'Custom Pantone Shade',
];
