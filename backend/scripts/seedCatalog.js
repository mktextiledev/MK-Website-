require('dotenv').config();
const Category = require('../models/Category');
const Product = require('../models/Product');
const HomepageBanner = require('../models/HomepageBanner');
const { connectDB, disconnectDB } = require('../config/db');
const slugify = require('../utils/slugify');

const INITIAL_CATEGORIES = [
  {
    name: 'Polo T-Shirts',
    slug: 'polo-t-shirts',
    description:
      'Premium combed cotton and poly-cotton honeycomb pique polo t-shirts tailored for corporate wear, institutional uniforms and custom logo embroidery.',
    image: { url: '/images/cat-polo.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Round Neck T-Shirts',
    slug: 'round-neck-t-shirts',
    description:
      'Bio-washed super-combed cotton crew-neck t-shirts manufactured for promotional campaigns, college events, retail merchandise and daily teamwear.',
    image: { url: '/images/cat-round-neck.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Cricket Jerseys',
    slug: 'cricket-jerseys',
    description:
      'Breathable moisture-wicking micro-mesh cricket jerseys and match kits featuring vibrant sublimation graphics, team crests and player personalisation.',
    image: { url: '/images/cat-cricket-jersey.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'School Uniforms',
    slug: 'school-uniforms',
    description:
      'Durable everyday school uniform shirts, pinafores, house sports tees and institutional attire engineered for comfort, neatness and colour fastness.',
    image: { url: '/images/cat-school-uniform.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Tracksuits',
    slug: 'tracksuits',
    description:
      'Coordinated full-zip athletic track jackets and tapered track lowers crafted for sports academies, school winter uniforms and institutional teams.',
    image: { url: '/images/cat-track-suit.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Sportswear',
    slug: 'sportswear',
    description:
      'High-performance athletic training t-shirts, sports shorts and breathable team activewear built for clubs, tournaments and fitness institutions.',
    image: { url: '/images/cat-sportswear.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Corporate Uniforms',
    slug: 'corporate-uniforms',
    description:
      'Smart factory-direct staff polo uniforms, office workwear tees and coordinated company apparel customised with embroidered corporate branding.',
    image: { url: '/images/cat-corporate-uniforms.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Customised T-Shirts',
    slug: 'customised-t-shirts',
    description:
      'Bespoke bulk t-shirts tailored in your brand colours with multi-head computerised logo embroidery, HD screen printing and custom neck labels.',
    image: { url: '/images/cat-customised-tshirts.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Towel / Cleaner',
    slug: 'towel-cleaner',
    description:
      'Bulk hotel and hospital bath towels, hand towels, face towels and colour-coded cleaning cloths woven for absorbency and industrial laundering.',
    image: { url: '/images/showroom-collection.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Duvet',
    slug: 'duvet',
    description:
      'Wholesale hotel and hospital duvets, comforters and quilted bedding inserts with hypoallergenic fills and repeat-launder durable shells.',
    image: { url: '/images/about-threads.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Chef Cloth',
    slug: 'chef-cloth',
    description:
      'Professional chef coats, houndstooth trousers and kitchen uniforms manufactured from heavy-duty twill for hotels, catering teams and hospitals.',
    image: { url: '/images/factory-floor.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Apron',
    slug: 'apron',
    description:
      'Hospitality and industrial work aprons in canvas, drill and water-resistant fabrics with adjustable straps and custom branding options.',
    image: { url: '/images/embroidery-detail.jpg', publicId: '' },
    isActive: true,
  },
  {
    name: 'Event T-Shirts',
    slug: 'event-t-shirts',
    description:
      'Custom-printed and embroidered event polo and crew-neck t-shirts for festivals, cultural programmes, marathons, college fests and corporate gatherings.',
    image: { url: '/images/event tshirt.png', publicId: '' },
    isActive: true,
  },
  {
    name: 'School Sports',
    slug: 'school-sports',
    description:
      'Vibrant house-colour PT polo t-shirts, shorts, track lowers and custom school sports uniforms designed for physical education and sports days.',
    image: { url: '/images/Four Children in Colourful Sports Uniforms.png', publicId: '' },
    isActive: true,
  },
  {
    name: 'Marathon T-Shirts',
    slug: 'marathon-t-shirts',
    description:
      'Lightweight moisture-wicking Dry-Fit running and marathon t-shirts with fade-proof full sublimation printing for marathons, fun runs and fitness events.',
    image: { url: '/images/marathon1.png', publicId: '' },
    isActive: true,
  },
  {
    name: 'Caps',
    slug: 'caps',
    description:
      'Wholesale embroidered school caps, baseball caps, bucket hats, neck-flap sun caps, winter knit beanies and panelled sports caps customised with your crest or logo.',
    image: { url: '/images/cap-striped-cricket.jpg', publicId: '' },
    isActive: true,
  },
];

const RAW_PRODUCTS = [
  // 1. Polo T-Shirts (4)
  {
    categorySlug: 'polo-t-shirts',
    name: 'Classic Cotton Polo T-Shirt',
    shortDescription:
      '220 GSM breathable combed cotton honeycomb pique polo t-shirt with flat-knit collar and double-stitched hem.',
    description:
      'Manufactured at MK Textiles Nagpur using compact-spun combed cotton honeycomb pique knit. Retains collar structure and deep dye shade across frequent washes, making it ideal for daily institutional and wholesale supply.',
    images: ['/images/cat-polo.jpg', '/images/cat-view-all.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'White', 'Magenta / Maroon', 'Orange', 'Black'],
    specifications: [
      { label: 'Fabric', value: '100% Combed Cotton Honeycomb Pique' },
      { label: 'GSM', value: '220 GSM' },
      { label: 'Collar & Placket', value: 'Ribbed collar with 2-button reinforced placket' },
      { label: 'Fit', value: 'Regular Comfort Fit' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Left-chest computerised embroidery, sleeve logo placement, contrast collar tipping and custom size tagging.',
  },
  {
    categorySlug: 'polo-t-shirts',
    name: 'Premium Corporate Polo',
    shortDescription:
      '240 GSM mercerised-finish poly-cotton corporate polo engineered for wrinkle resistance and sharp executive presentation.',
    description:
      'Blends rich combed cotton comfort with spun polyester durability so garments stay crisp throughout long office, retail and hospitality shifts.',
    images: ['/images/cat-corporate-uniforms.jpg', '/images/cat-polo.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'White', 'Heather Grey', 'Black', 'Royal Blue'],
    specifications: [
      { label: 'Fabric', value: '60/40 Combed Cotton-Polyester Pique' },
      { label: 'GSM', value: '240 GSM' },
      { label: 'Finish', value: 'Bio-Washed & Anti-Pilling Finish' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'High-density corporate crest embroidery, custom dyed buttons and woven private neck labels.',
  },
  {
    categorySlug: 'polo-t-shirts',
    name: 'Custom Logo Polo T-Shirt',
    shortDescription:
      'Tailor-made collared polo t-shirts in institutional brand shades with precision multi-needle logo embroidery.',
    description:
      'Designed specifically for organisations seeking coordinated brand colours, contrast tipping on collar and cuffs, and crisp embroidered emblems.',
    images: ['/images/cat-customised-tshirts.jpg', '/images/embroidery-detail.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Navy Blue', 'Magenta / Maroon', 'Orange', 'White', 'Custom Pantone Shade'],
    specifications: [
      { label: 'Fabric', value: '220 – 240 GSM Cotton / PC Pique' },
      { label: 'Trim Options', value: 'Dual-stripe contrast collar & cuff tipping' },
      { label: 'Branding', value: 'Multi-head embroidery & HD screen print' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Front chest logo embroidery, back brand typography printing and custom colour matching for bulk programmes.',
  },
  {
    categorySlug: 'polo-t-shirts',
    name: 'Sports Polo T-Shirt',
    shortDescription:
      'Lightweight moisture-wicking athletic polo t-shirt crafted for coaches, sports officials, academies and outdoor teams.',
    description:
      'Constructed with breathable micro-pique polyester knit that draws sweat away rapidly while maintaining a smart collared silhouette on the field.',
    images: ['/images/cat-view-all.jpg', '/images/cat-sportswear.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'Royal Blue', 'White', 'Orange', 'Black'],
    specifications: [
      { label: 'Fabric', value: '180 GSM Dry-Fit Micro-Pique Polyester' },
      { label: 'Breathability', value: 'Quick-dry moisture management knit' },
      { label: 'Sleeves', value: 'Raglan or set-in athletic half sleeves' },
      { label: 'Minimum Bulk Order', value: '30 Pieces' },
    ],
    customisationDetails:
      'Sublimated accent panels, embroidered club crest and printed back titles.',
  },

  // 2. Round Neck T-Shirts (4)
  {
    categorySlug: 'round-neck-t-shirts',
    name: 'Classic Round Neck T-Shirt',
    shortDescription:
      '180 GSM bio-washed 100% combed cotton crew-neck t-shirt with sag-resistant Lycra ribbed collar.',
    description:
      'An everyday wholesale staple sewn with compact single-jersey cotton for a smooth hand-feel, clean drape and reliable printability.',
    images: ['/images/cat-round-neck.jpg', '/images/prod-round-neck-stack.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['White', 'Navy Blue', 'Magenta / Maroon', 'Black', 'Heather Grey'],
    specifications: [
      { label: 'Fabric', value: '100% Super Combed Single Jersey Cotton' },
      { label: 'GSM', value: '180 GSM' },
      { label: 'Neck Rib', value: 'Cotton-Lycra 1x1 stretch rib' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      ' Plastisol screen printing, water-based soft prints, DTF graphics and chest embroidery.',
  },
  {
    categorySlug: 'round-neck-t-shirts',
    name: 'Premium Cotton T-Shirt',
    shortDescription:
      '200 GSM heavy compact-spun silicone bio-washed cotton t-shirt offering superior opacity and luxury softness.',
    description:
      'Built for premium merchandise lines, corporate gifting and upscale retail basics with double-needle shoulder and bottom hem reinforcement.',
    images: ['/images/prod-round-neck-stack.jpg', '/images/cat-round-neck.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Magenta / Maroon', 'Navy Blue', 'White', 'Black', 'Bottle Green'],
    specifications: [
      { label: 'Fabric', value: '100% Compact Combed Silicone Bio-Wash Cotton' },
      { label: 'GSM', value: '200 GSM' },
      { label: 'Shrinkage Control', value: 'Compacted pre-shrunk tubular/open-width knit' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Puff print, HD screen print, tonal embroidery and custom tear-away or woven neck labels.',
  },
  {
    categorySlug: 'round-neck-t-shirts',
    name: 'Oversized Round Neck T-Shirt',
    shortDescription:
      '220 – 240 GSM French terry and heavyweight jersey drop-shoulder oversized crew neck for youth brands and college fests.',
    description:
      'Features a contemporary relaxed drop-shoulder silhouette, wide ribbed crew collar and structured heavyweight cotton drape.',
    images: ['/images/cat-round-neck.jpg', '/images/about-threads.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['White', 'Black', 'Navy Blue', 'Magenta / Maroon', 'Heather Grey'],
    specifications: [
      { label: 'Fabric', value: '100% Combed Heavy Jersey / Loopknit Cotton' },
      { label: 'GSM', value: '220 – 240 GSM' },
      { label: 'Fit', value: 'Drop-Shoulder Relaxed Oversized Fit' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Large back graphic screen prints, DTF full-colour artwork, puff ink branding and custom brand tags.',
  },
  {
    categorySlug: 'round-neck-t-shirts',
    name: 'Custom Printed T-Shirt',
    shortDescription:
      'Smooth-surface poly-cotton and combed cotton round neck t-shirt optimised for vibrant multi-colour bulk printing.',
    description:
      'Engineered to deliver sharp ink adhesion and wash-resistant print clarity for marathons, institutional drives, corporate launches and bulk promotions.',
    images: ['/images/prod-round-neck-stack.jpg', '/images/cat-customised-tshirts.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['White', 'Orange', 'Navy Blue', 'Royal Blue', 'Magenta / Maroon'],
    specifications: [
      { label: 'Fabric', value: '160 – 180 GSM Combed Cotton or Poly-Cotton' },
      { label: 'Print Compatibility', value: 'Screen Print, DTF & Sublimation (on Poly blends)' },
      { label: 'Stitching', value: '4-thread overlock with shoulder-to-shoulder tape' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Front, back and sleeve multi-colour logo printing with individual size-sorted packaging.',
  },

  // 3. Cricket Jerseys (4)
  {
    categorySlug: 'cricket-jerseys',
    name: 'Custom Cricket Jersey',
    shortDescription:
      'Pro-grade Dry-Fit micro-mesh cricket jersey personalised with team colours, crest, player names and numbers.',
    description:
      'Tailored for clubs, corporate tournaments and cricket academies with athletic raglan sleeves for unrestricted bowling and batting mobility.',
    images: ['/images/cat-cricket-jersey.jpg', '/images/prod-cricket-mannequin.jpg'],
    sizes: ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'Orange', 'Royal Blue', 'Magenta / Maroon', 'Custom Pantone Shade'],
    specifications: [
      { label: 'Fabric', value: '100% Moisture-Wicking Dry-Fit Micro-Mesh' },
      { label: 'GSM', value: '160 – 180 GSM' },
      { label: 'Collar', value: 'Athletic Polo Collar with Concealed Placket / Zip' },
      { label: 'Minimum Bulk Order', value: '15 Pieces' },
    ],
    customisationDetails:
      'Full-garment sublimation artwork, player name & number printing and sponsor logo integration.',
  },
  {
    categorySlug: 'cricket-jerseys',
    name: 'Team Cricket Uniform',
    shortDescription:
      'Coordinated match-day cricket jersey and athletic trouser kit engineered for tournament durability and breathability.',
    description:
      'Complete two-piece team cricket uniform set pairing a ventilated mesh upper jersey with 4-way stretch cricket lowers.',
    images: ['/images/prod-cricket-mannequin.jpg', '/images/cat-cricket-jersey.jpg'],
    sizes: ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Navy & Orange', 'Royal Blue & Gold', 'White Test Kit', 'Custom Team Palette'],
    specifications: [
      { label: 'Jersey Fabric', value: '170 GSM Honeycomb Dry-Fit Mesh' },
      { label: 'Trouser Fabric', value: '220 GSM 4-Way Stretch Super Poly Knit' },
      { label: 'Sleeve Options', value: 'Half Sleeve & Full Sleeve Available' },
      { label: 'Minimum Bulk Order', value: '15 Sets' },
    ],
    customisationDetails:
      'Matched jersey and trouser side-panel sublimation, embroidered or sublimated team crest.',
  },
  {
    categorySlug: 'cricket-jerseys',
    name: 'Premium Sports Jersey',
    shortDescription:
      'Dual-texture breathable jacquard mesh sports jersey featuring ventilated side zones for peak summer performance.',
    description:
      'Combines smooth micro-interlock front panels with laser-breathable mesh underarms to accelerate airflow during intense match play.',
    images: ['/images/jersey 2 edited.png', '/images/jersey 1.png'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'Royal Blue', 'Black & Orange', 'Magenta & Navy'],
    specifications: [
      { label: 'Fabric', value: '175 GSM Dual-Knit Micro-Interlock & Air-Mesh' },
      { label: 'UV & Sweat Care', value: 'Anti-odour rapid evaporation finish' },
      { label: 'Seam Construction', value: 'Chafe-free flatlock athletic seams' },
      { label: 'Minimum Bulk Order', value: '20 Pieces' },
    ],
    customisationDetails:
      'High-definition sublimation, heat-transfer athletic crests and sleeve sponsor badges.',
  },
  {
    categorySlug: 'cricket-jerseys',
    name: 'Sublimation Cricket Jersey',
    shortDescription:
      'Edge-to-edge fade-proof digital sublimation cricket jersey locking vivid geometric team graphics into the yarn.',
    description:
      'Zero-peel, zero-crack sublimation technology ensures graphics remain vibrant and breathable without adding weight to the fabric.',
    images: ['/images/jersey 1.png', '/images/jersey 2 edited.png'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Custom Full-Sublimation Artwork', 'Navy & Orange', 'Magenta & White'],
    specifications: [
      { label: 'Fabric', value: '165 GSM Sublimation-Grade Micro-Polyester' },
      { label: 'Print Technology', value: 'High-DPI Japanese Ink Heat Sublimation' },
      { label: 'Collar Options', value: 'Mandarin Collar, V-Neck or Classic Rib Polo' },
      { label: 'Minimum Bulk Order', value: '15 Pieces' },
    ],
    customisationDetails:
      'Unlimited colour gradients, custom team patterns, player roster names and tournament logos.',
  },

  // 4. School Uniforms (4)
  {
    categorySlug: 'school-uniforms',
    name: 'School Boys Uniform',
    shortDescription:
      'Crisp easy-iron poly-cotton school shirt and hard-wearing suiting trouser/shorts ensemble for daily classroom wear.',
    description:
      'Tailored with reinforced pocket corners, colour-fast yarns and sturdy buttons built to handle active school routines and daily laundering.',
    images: ['/images/cat-school-uniform.jpg', '/images/prod-school-mannequin.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    colours: ['White & Navy', 'Sky Blue & Navy', 'White & Grey', 'Custom School Check'],
    specifications: [
      { label: 'Shirt Fabric', value: '67/33 Poly-Cotton Easy-Care Shirting' },
      { label: 'Bottom Fabric', value: 'Heavy-Duty Poly-Viscose Uniform Suiting' },
      { label: 'Stitching', value: 'Double-stitched stress seams & bar-tacked pockets' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    customisationDetails:
      'Embroidered or woven school pocket crest, custom woven check/stripe shirting and matching ties.',
  },
  {
    categorySlug: 'school-uniforms',
    name: 'School Girls Uniform',
    shortDescription:
      'Neatly tailored school pinafore tunic, pleated skirt/salwar option and crisp collared uniform blouse.',
    description:
      'Pattern-graded across primary, middle and high-school age groups for comfortable movement, permanent pleat retention and neat presentation.',
    images: ['/images/prod-school-mannequin.jpg', '/images/cat-school-uniform.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    colours: ['Navy & White', 'Grey & White', 'Maroon Check & White', 'Sky Blue & Navy'],
    specifications: [
      { label: 'Tunic / Skirt Fabric', value: 'Crease-Resistant Poly-Viscose Suiting' },
      { label: 'Shirt Fabric', value: 'Breathable Poly-Cotton Blend' },
      { label: 'Pleat Finish', value: 'Heat-set durable knife/box pleats' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    customisationDetails:
      'School monogram embroidery, coordinated striped ties, belts and house badge attachments.',
  },
  {
    categorySlug: 'school-uniforms',
    name: 'School Sports Uniform',
    shortDescription:
      'Vibrant house-colour PT polo t-shirt and matching athletic track pant/shorts for school sports days and physical education.',
    description:
      'Available in all four standard house colours (Red, Blue, Green, Yellow) as well as custom institutional palettes with breathable sweat-absorbent knit.',
    images: ['/images/Four Children in Colourful Sports Uniforms.png', '/images/cat-sportswear.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    colours: ['House Red', 'House Royal Blue', 'House Bottle Green', 'House Gold', 'White'],
    specifications: [
      { label: 'Top Fabric', value: '210 GSM Poly-Cotton Pique or Dry-Fit Mesh' },
      { label: 'Bottom Fabric', value: '220 GSM Super Poly Knit with Contrast Piping' },
      { label: 'Colour Fastness', value: 'Zero-bleed vat/disperse dyeing' },
      { label: 'Minimum Bulk Order', value: '100 Sets across House Colours' },
    ],
    customisationDetails:
      'School crest chest embroidery, printed school name on back and contrast house-colour collars.',
  },
  {
    categorySlug: 'school-uniforms',
    name: 'Custom School Uniform',
    shortDescription:
      'End-to-end institutional uniform manufacturing programme tailored to your school trust’s exact fabric shade and pattern specs.',
    description:
      'We partner directly with schools, colleges and uniform distributors for annual bulk supply with guaranteed shade continuity on mid-year reorders.',
    images: ['/images/Gemini_Generated_Image_df9cb8b5bf47a26b.png', '/images/embroidery-detail.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Custom School Palette', 'Navy Blue', 'Sky Blue', 'Magenta / Maroon'],
    specifications: [
      { label: 'Program Scope', value: 'Regular Uniforms, House Kits & Winter Tracksuits' },
      { label: 'Quality Assurance', value: 'Batch-tested GSM, shrinkage & seam strength' },
      { label: 'Packaging', value: 'Size-graded individual polybag & master cartons' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    customisationDetails:
      'Bespoke yarn-dyed checks/stripes, computerised school crest badges and custom institutional labels.',
  },

  // 5. Tracksuits (4)
  {
    categorySlug: 'tracksuits',
    name: 'Premium Sports Tracksuit',
    shortDescription:
      'Sleek 250 GSM Super Poly athletic full-zip track jacket and tapered lower with crisp contrast sleeve stripes.',
    description:
      'Designed for athletes, sports clubs and institutional squads seeking a structured modern silhouette, smooth inner comfort and long-lasting zipper hardware.',
    images: ['/images/cat-track-suit.jpg', '/images/prod-tracksuit-mannequin.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue & White', 'Black & Orange', 'Royal Blue & White', 'Navy & Magenta'],
    specifications: [
      { label: 'Fabric', value: '250 GSM 4-Way Comfort Super Poly Tricot' },
      { label: 'Set Components', value: 'Stand-Collar Full-Zip Jacket + Tapered Track Lower' },
      { label: 'Pockets', value: 'Zippered side pockets on jacket and lower' },
      { label: 'Minimum Bulk Order', value: '30 Sets' },
    ],
    customisationDetails:
      'Embroidered chest emblem, printed back team/institution title and custom contrast stripe colours.',
  },
  {
    categorySlug: 'tracksuits',
    name: 'School Tracksuit',
    shortDescription:
      'Warm brushed-inner winter and sports tracksuit built for school students across primary to senior secondary grades.',
    description:
      'Provides dependable morning warmth, abrasion-resistant knees and easy-wash care for daily winter school assemblies and outdoor sports periods.',
    images: ['/images/prod-school-tracksuit.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    colours: ['Navy Blue', 'Black', 'Bottle Green', 'Maroon & Navy'],
    specifications: [
      { label: 'Fabric', value: '260 GSM Brushed Fleece-Back Super Poly / Nirmal Knit' },
      { label: 'Waist & Cuffs', value: 'Soft ribbed cuffs & elasticated drawstring waist' },
      { label: 'Hardware', value: 'Smooth heavy-duty front zipper' },
      { label: 'Minimum Bulk Order', value: '50 Sets' },
    ],
    customisationDetails:
      'School badge embroidery on chest, house-colour side piping and printed school name on back.',
  },
  {
    categorySlug: 'tracksuits',
    name: 'Team Training Tracksuit',
    shortDescription:
      'Lightweight breathable micro-stretch training tracksuit with mesh lining for pre-match warmups and travel kits.',
    description:
      'Ideal for cricket squads, football academies, university contingents and corporate tournament teams travelling and training together.',
    images: ['/images/cat-track-suit.jpg', '/images/cat-sportswear.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy & Orange', 'Royal Blue', 'Black', 'Charcoal & Magenta'],
    specifications: [
      { label: 'Outer Shell', value: 'Micro-Stretch Polyester / Taslan Active Knit' },
      { label: 'Inner Lining', value: 'Breathable soft micro-mesh lining' },
      { label: 'Fit', value: 'Ergonomic Athletic Tapered Fit' },
      { label: 'Minimum Bulk Order', value: '25 Sets' },
    ],
    customisationDetails:
      'Club crest embroidery, player initials/numbers and sponsor back prints.',
  },
  {
    categorySlug: 'tracksuits',
    name: 'Custom Tracksuit',
    shortDescription:
      'Fully customisable institutional and corporate tracksuit tailored with bespoke colour blocking, piping and branding.',
    description:
      'Choose your exact jacket panel colours, collar height, cuff style and branding applications for a distinctive unified team identity.',
    images: ['/images/prod-tracksuit-mannequin.jpg', '/images/embroidery-detail.jpg'],
    sizes: ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Custom Brand Palette', 'Navy Blue', 'Magenta / Maroon', 'Orange & Navy'],
    specifications: [
      { label: 'Fabric Options', value: '240 – 280 GSM Super Poly, Interlock or Loopknit' },
      { label: 'Custom Panels', value: 'Cut-and-sew colour blocking & piping' },
      { label: 'Quality Check', value: '3-stage seam, zipper & shade inspection' },
      { label: 'Minimum Bulk Order', value: '30 Sets' },
    ],
    customisationDetails:
      'Multi-location embroidery, HD screen/DTF prints and custom branded zipper pullers/labels.',
  },

  // 6. Sportswear (4)
  {
    categorySlug: 'sportswear',
    name: 'Training T-Shirt',
    shortDescription:
      'Ultra-light 150 – 160 GSM Dry-Fit athletic training crew-neck t-shirt engineered for rapid sweat dispersion.',
    description:
      'Keeps athletes dry and comfortable during high-intensity drills, gym sessions, marathons and academy coaching camps.',
    images: ['/images/cat-sportswear.jpg', '/images/cat-cricket-jersey.jpg'],
    sizes: ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Royal Blue', 'Navy Blue', 'Orange', 'Black', 'White'],
    specifications: [
      { label: 'Fabric', value: '100% Dry-Fit Rice-Knit / Dot-Mesh Polyester' },
      { label: 'GSM', value: '160 GSM' },
      { label: 'Seams', value: 'Reinforced athletic flatlock stitching' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Reflective or HD chest logo print, back academy branding and sublimation colour options.',
  },
  {
    categorySlug: 'sportswear',
    name: 'Sports Shorts',
    shortDescription:
      'Breathable 4-way stretch athletic training shorts with deep zippered pockets and secure drawstring waistband.',
    description:
      'Built for sports academies, school PT kits and institutional teams with quick-dry fabric and reinforced crotch gusset stitching.',
    images: ['/images/prod-sports-shorts.jpg'],
    sizes: ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Navy Blue', 'Black', 'Royal Blue', 'Charcoal Grey'],
    specifications: [
      { label: 'Fabric', value: '190 GSM 4-Way Stretch Micro-Polyester Knit' },
      { label: 'Pockets', value: 'Dual side pockets with concealed zip option' },
      { label: 'Waistband', value: 'Multi-needle elastic waist with inner drawcord' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Thigh logo embroidery/print and contrast side piping matched to team jerseys.',
  },
  {
    categorySlug: 'sportswear',
    name: 'Athletic Jersey',
    shortDescription:
      'Versatile multi-sport performance jersey suitable for football, kabaddi, volleyball, athletics and inter-college tournaments.',
    description:
      'Engineered for high tear strength and unrestricted movement with fade-proof sublimated colour panels.',
    images: ['/images/jersey 1.png', '/images/jersey 2 edited.png'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Navy & Orange', 'Magenta & Navy', 'Royal Blue & White', 'Custom Team Shades'],
    specifications: [
      { label: 'Fabric', value: '170 GSM Interlock Dry-Fit Performance Polyester' },
      { label: 'Neck Styles', value: 'Athletic V-Neck or Crew Neck' },
      { label: 'Wash Durability', value: 'Fade-proof & zero-shrinkage construction' },
      { label: 'Minimum Bulk Order', value: '20 Pieces' },
    ],
    customisationDetails:
      'Player numbers front & back, team crest, tournament badge and sponsor prints.',
  },
  {
    categorySlug: 'sportswear',
    name: 'Team Sportswear',
    shortDescription:
      'Coordinated top-and-bottom team activewear kit unifying athletes across matches, warmups and medal ceremonies.',
    description:
      'Complete wholesale sports kit package tailored in matching team colours across youth and adult size runs.',
    images: ['/images/cat-track-suit.jpg', '/images/cat-sportswear.jpg'],
    sizes: ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue & White', 'Royal Blue & Orange', 'Black & Magenta'],
    specifications: [
      { label: 'Kit Options', value: 'Jersey + Shorts OR Jersey + Track Lower' },
      { label: 'Fabric', value: 'Moisture-Wicking Dry-Fit & Super Poly Knit' },
      { label: 'Grading', value: 'Full youth to 3XL team size grading' },
      { label: 'Minimum Bulk Order', value: '25 Kits' },
    ],
    customisationDetails:
      'Unified team crest, player name/number roster customisation and custom colour panels.',
  },

  // 7. Corporate Uniforms (4)
  {
    categorySlug: 'corporate-uniforms',
    name: 'Corporate Polo Uniform',
    shortDescription:
      'Executive collared staff uniform polo t-shirt delivering a cohesive, professional brand image across teams and branches.',
    description:
      'Trusted by corporate offices, IT parks, logistics companies, automobile dealerships and retail chains for durable daily staff uniforms.',
    images: ['/images/cat-corporate-uniforms.jpg', '/images/cat-polo.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'White', 'Black', 'Heather Grey', 'Magenta / Maroon'],
    specifications: [
      { label: 'Fabric', value: '230 GSM Combed Poly-Cotton Honeycomb Pique' },
      { label: 'Fit Options', value: 'Unisex Regular Fit & Ladies Cut Available' },
      { label: 'Colour Stability', value: 'Industrial wash tested for shade consistency' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Precision chest & sleeve corporate logo embroidery and department colour coding.',
  },
  {
    categorySlug: 'corporate-uniforms',
    name: 'Office T-Shirt',
    shortDescription:
      'Smart-casual Friday and everyday office crew/polo t-shirt crafted from breathable bio-washed combed cotton.',
    description:
      'Offers all-day air-conditioned and commuter comfort with minimal creasing and subtle tonal or contrast brand embroidery.',
    images: ['/images/cat-polo.jpg', '/images/cat-corporate-uniforms.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Navy Blue', 'White', 'Sky Blue', 'Heather Grey', 'Black'],
    specifications: [
      { label: 'Fabric', value: '200 – 220 GSM Combed Cotton Knit' },
      { label: 'Finish', value: 'Silicone Softener & Enzyme Bio-Wash' },
      { label: 'Collar', value: 'No-curl flat-knit collar or Lycra crew neck' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Subtle chest monogram embroidery, onboarding kit packaging and custom brand neck prints.',
  },
  {
    categorySlug: 'corporate-uniforms',
    name: 'Staff Uniform',
    shortDescription:
      'Heavy-duty, stain-releasing workwear polo and crew uniform t-shirts built for factory floors, hospitality and field staff.',
    description:
      'Engineered with reinforced shoulder seams, fade-resistant dark shades and breathable knit to keep operational teams comfortable on duty.',
    images: ['/images/showroom-collection.jpg', '/images/cat-corporate-uniforms.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'Black', 'Heather Grey', 'Bottle Green', 'Royal Blue'],
    specifications: [
      { label: 'Fabric', value: '220 GSM High-Tenacity Spun Poly-Cotton' },
      { label: 'Pocket Option', value: 'Optional reinforced chest utility/pen pocket' },
      { label: 'Seam Strength', value: '5-thread safety stitch & double-needle hem' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Company logo embroidery on chest, reflective safety strip option and back staff role print.',
  },
  {
    categorySlug: 'corporate-uniforms',
    name: 'Custom Company Uniform',
    shortDescription:
      'Bespoke multi-department corporate apparel programme manufactured to match your official brand guidelines.',
    description:
      'From contrast placket linings and Pantone-matched collar tipping to multi-location embroidery, we build distinctive uniforms for growing enterprises.',
    images: ['/images/cat-customised-tshirts.jpg', '/images/embroidery-detail.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Custom Brand Palette', 'Navy Blue', 'Magenta / Maroon', 'Orange', 'White'],
    specifications: [
      { label: 'Fabric Range', value: '180 – 250 GSM Cotton, PC Pique or Dry-Fit' },
      { label: 'Sampling', value: 'Pre-production size & logo approval sample support' },
      { label: 'Reorder Guarantee', value: 'Repeatable fabric shade & spec continuity' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Custom Pantone dyeing (MOQ applicable), contrast plackets, embroidery and branded packaging.',
  },

  // 8. Customised T-Shirts (4)
  {
    categorySlug: 'customised-t-shirts',
    name: 'Custom Logo T-Shirt',
    shortDescription:
      'Premium polo and crew-neck t-shirts customised with crisp computerised logo embroidery or high-definition chest branding.',
    description:
      'Ideal for businesses, startups, alumni meets and clubs looking for long-lasting embroidered or printed logo apparel direct from the manufacturer.',
    images: ['/images/cat-customised-tshirts.jpg', '/images/embroidery-detail.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'White', 'Magenta / Maroon', 'Orange', 'Black', 'Royal Blue'],
    specifications: [
      { label: 'Styles Available', value: 'Collared Polo T-Shirt & Crew Round Neck' },
      { label: 'GSM Options', value: '180 GSM, 200 GSM, 220 GSM & 240 GSM' },
      { label: 'Logo Application', value: 'Multi-Head Embroidery, HD Print or DTF' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Digitised stitch-file creation for your logo, chest/sleeve placement and custom colour combinations.',
  },
  {
    categorySlug: 'customised-t-shirts',
    name: 'Printed Promotional T-Shirt',
    shortDescription:
      'Cost-effective, durable bulk promotional t-shirts with vivid front-and-back branding for marketing campaigns and giveaways.',
    description:
      'Manufactured at scale at our Nagpur unit to meet tight campaign deadlines without compromising stitch neatness or print sharpness.',
    images: ['/images/prod-round-neck-stack.jpg', '/images/cat-customised-tshirts.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['White', 'Orange', 'Navy Blue', 'Magenta / Maroon', 'Royal Blue'],
    specifications: [
      { label: 'Fabric', value: '160 – 180 GSM Poly-Cotton or Combed Cotton' },
      { label: 'Printing', value: 'High-opacity multi-colour screen printing' },
      { label: 'Turnaround', value: 'Fast bulk production & pan-India dispatch' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Bold campaign slogans, brand logos on front & back and size-sorted carton packing.',
  },
  {
    categorySlug: 'customised-t-shirts',
    name: 'Event T-Shirt',
    shortDescription:
      'Vibrant coordinated group t-shirts for corporate offsites, college festivals, marathons, exhibitions and community events.',
    description:
      'Breathable all-day fabrics available in rich solid hues so organisers, volunteers and participants stand out clearly.',
    images: ['/images/cat-view-all.jpg', '/images/prod-round-neck-stack.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Magenta / Maroon', 'Orange', 'Navy Blue', 'White', 'Sky Blue', 'Black'],
    specifications: [
      { label: 'Fabric Options', value: '180 GSM Bio-Wash Cotton or 160 GSM Dry-Fit' },
      { label: 'Print Areas', value: 'Front chest, full back and both sleeves' },
      { label: 'Fit', value: 'Unisex Comfort Fit' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Event theme artwork, sponsor logo grids, crew/volunteer role tags and custom colour coding.',
  },
  {
    categorySlug: 'customised-t-shirts',
    name: 'Bulk Custom T-Shirt',
    shortDescription:
      'Factory-direct large-volume custom apparel manufacturing for wholesalers, private-label brands and institutional tenders.',
    description:
      'Full OEM/private-label capability from fabric knitting and GSM selection to custom pattern grading, branding, neck labelling and master carton dispatch.',
    images: ['/images/showroom-collection.jpg', '/images/cat-view-all.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy Blue', 'White', 'Magenta / Maroon', 'Orange', 'Black', 'Custom Pantone Shade'],
    specifications: [
      { label: 'Manufacturing Mode', value: 'Factory-Direct OEM & Wholesale Bulk Supply' },
      { label: 'Fabric & GSM', value: 'Customisable 160 – 260 GSM Cotton, PC & Polyester' },
      { label: 'Private Labelling', value: 'Custom woven neck labels, wash-care & hangtags' },
      { label: 'Minimum Bulk Order', value: '100+ Pieces' },
    ],
    customisationDetails:
      'Complete customisation of fabric blend, GSM, collar style, embroidery/printing and private-label packaging.',
  },

  // 9. Towel / Cleaner (1)
  {
    categorySlug: 'towel-cleaner',
    name: 'Hotel Bath Towel Set',
    shortDescription:
      'Bulk 500 GSM combed cotton bath, hand and face towel sets woven for hotels, hospitals and commercial laundries.',
    description:
      'Double-stitched hemmed towels with high absorbency, lint-free weave and shade-stable vat dyeing engineered to withstand hundreds of industrial wash cycles.',
    images: ['/images/showroom-collection.jpg', '/images/about-threads.jpg'],
    sizes: ['Bath (76x152 cm)', 'Hand (40x70 cm)', 'Face (34x34 cm)'],
    colours: ['White', 'Bleach-Proof White', 'Sky Blue', 'Magenta / Maroon'],
    specifications: [
      { label: 'Fabric', value: '100% Combed Cotton Zero-Twist Terry' },
      { label: 'GSM', value: '400 – 550 GSM' },
      { label: 'Cleaning Cloths', value: 'Colour-coded kitchen, floor and glass microfibre cloths available' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Woven hotel name labels, colour-coded edge piping per department and matching cleaning cloth sets.',
  },

  // 10. Duvet (1)
  {
    categorySlug: 'duvet',
    name: 'Hotel Duvet Set',
    shortDescription:
      'Wholesale quilted duvets and comforters with hypoallergenic microfibre fills and commercial-laundry durable shells.',
    description:
      'Box-stitched construction prevents fill migration, while the brushed microfibre shell keeps hospital and hotel bedding soft, lightweight and breathable.',
    images: ['/images/about-threads.jpg', '/images/showroom-collection.jpg'],
    sizes: ['Single (140x200 cm)', 'Double (200x200 cm)', 'Queen (220x240 cm)'],
    colours: ['White', 'Ivory'],
    specifications: [
      { label: 'Shell', value: 'Dobby-Striped Microfibre / Poly-Cotton Percale' },
      { label: 'Fill', value: 'Hypoallergenic Siliconised Microfibre 300 – 600 GSM' },
      { label: 'Construction', value: 'Box-stitched baffles with piped edges' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Custom tog/warmth ratings, embroidered hotel monograms and launder-proof care labels.',
  },

  // 11. Chef Cloth (1)
  {
    categorySlug: 'chef-cloth',
    name: 'Chef Cloth Uniform Set',
    shortDescription:
      'Classic double-breasted chef coat with houndstooth trousers, kitchen uniform cloth sets for hotels and hospital kitchens.',
    description:
      'Heavy-duty poly-cotton twill chef cloth uniforms with press-stud front plackets, thermometer pocket and reinforced seams that survive daily hot washes.',
    images: ['/images/factory-floor.jpg', '/images/showroom-collection.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['White', 'White & Black Trim', 'Sky Blue', 'Custom Brand Palette'],
    specifications: [
      { label: 'Fabric', value: '220 GSM Poly-Cotton Poplin / Drill Twill' },
      { label: 'Coat Features', value: 'Double-breasted press-stud placket & thermometer pocket' },
      { label: 'Trousers', value: 'Elasticated houndstooth chef trousers' },
      { label: 'Minimum Bulk Order', value: '50 Sets' },
    ],
    customisationDetails:
      'Embroidered hotel crest, name tags, department colour piping and stain-release finish.',
  },

  // 12. Apron (1)
  {
    categorySlug: 'apron',
    name: 'Industrial Work Apron',
    shortDescription:
      'Hardwearing canvas and drill work aprons with adjustable neck straps for hotels, hospitals, kitchens and workshop staff.',
    description:
      'Multi-pocket hospitality aprons stitched from durable drill and water-resistant fabrics, built to protect staff through long demanding shifts.',
    images: ['/images/embroidery-detail.jpg', '/images/factory-floor.jpg'],
    sizes: ['Regular', 'Large'],
    colours: ['Black', 'Navy Blue', 'Denim Blue', 'White', 'Custom Brand Palette'],
    specifications: [
      { label: 'Fabric', value: 'Heavy Canvas, Drill or Water-Resistant Poly-Cotton' },
      { label: 'Straps', value: 'Adjustable neck loop with cross-back ties' },
      { label: 'Pockets', value: 'Triple utility pockets with reinforced bartacks' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Logo embroidery or heat-transfer branding, custom pocket layouts and department colour coding.',
  },

  // 13. Event T-Shirts (1)
  {
    categorySlug: 'event-t-shirts',
    name: 'Custom Event & Festival Polo T-Shirt',
    shortDescription:
      'Custom-designed 220 GSM polo t-shirts tailored for festivals, cultural celebrations, corporate events, marathons and college fests.',
    description:
      'Manufactured in coordinated colour-block panels with vivid artwork printing and crisp embroidery. Smooth bio-washed combed cotton or poly-cotton fabric keeps attendees and organising teams comfortable through full-day events.',
    images: ['/images/event tshirt.png', '/images/event tshirt 2.png'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Saffron / Cream', 'Maroon / Cream', 'Navy Blue', 'Orange', 'Custom Event Palette'],
    specifications: [
      { label: 'Fabric', value: '220 GSM Bio-Washed Combed Cotton / PC Pique' },
      { label: 'Branding Options', value: 'DTF, HD Screen Print, Sublimation & Embroidery' },
      { label: 'Collar & Cuffs', value: 'Contrast Ribbed Tipping Collar & Cuffs' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Custom theme artwork, event logo & year embroidery, cultural/festival motifs, sponsor back prints and size-sorted bulk packaging.',
  },

  // 14. School Sports (2)
  {
    categorySlug: 'school-sports',
    name: 'School House Sports Uniform',
    shortDescription:
      'Vibrant house-colour PT polo t-shirt and matching athletic track pant/shorts for school sports days and physical education.',
    description:
      'Available in all four standard house colours (Red, Blue, Green, Yellow) as well as custom institutional palettes with breathable sweat-absorbent knit.',
    images: ['/images/Four Children in Colourful Sports Uniforms.png', '/images/cat-sportswear.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    colours: ['House Red', 'House Royal Blue', 'House Bottle Green', 'House Gold', 'White'],
    specifications: [
      { label: 'Top Fabric', value: '210 GSM Poly-Cotton Pique or Dry-Fit Mesh' },
      { label: 'Bottom Fabric', value: '220 GSM Super Poly Knit with Contrast Piping' },
      { label: 'Colour Fastness', value: 'Zero-bleed vat/disperse dyeing' },
      { label: 'Minimum Bulk Order', value: '100 Sets across House Colours' },
    ],
    customisationDetails:
      'School crest chest embroidery, printed school name on back and contrast house-colour collars.',
  },
  {
    categorySlug: 'school-sports',
    name: 'Custom School Sports Uniform',
    shortDescription:
      'Tailor-made school sports and house-day uniform sets crafted to your institution’s exact colour palette and crest specs.',
    description:
      'We partner directly with schools, academies and uniform distributors for annual bulk supply with guaranteed shade continuity on mid-year reorders.',
    images: ['/images/Gemini_Generated_Image_df9cb8b5bf47a26b.png', '/images/embroidery-detail.jpg'],
    sizes: ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Custom School Palette', 'Navy Blue', 'Sky Blue', 'Yellow & Navy'],
    specifications: [
      { label: 'Program Scope', value: 'House Sports Kits, PT Tees & Skirts/Shorts' },
      { label: 'Quality Assurance', value: 'Batch-tested GSM, shrinkage & seam strength' },
      { label: 'Packaging', value: 'Size-graded individual polybag & master cartons' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    customisationDetails:
      'Bespoke contrast panels, computerised school crest badges and custom institutional labels.',
  },

  // 15. Marathon T-Shirts (2)
  {
    categorySlug: 'marathon-t-shirts',
    name: 'Custom Marathon Dry-Fit T-Shirt',
    shortDescription:
      'Ultra-lightweight 150 GSM breathable Dry-Fit running tee with vivid fade-proof sublimation graphics for marathons and endurance runs.',
    description:
      'Engineered at MK Textiles Nagpur for 5K, 10K, half-marathon and full-marathon events. Rapid sweat dispersion keeps runners cool over long distances while vibrant all-over prints stay crisp wash after wash.',
    images: ['/images/marathon1.png', '/images/marathon2.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['White / Blue / Teal', 'Navy / Orange', 'Royal Blue', 'Custom Race Palette'],
    specifications: [
      { label: 'Fabric', value: '100% Dry-Fit Micro-Mesh Polyester' },
      { label: 'GSM', value: '140 – 160 GSM' },
      { label: 'Print Type', value: 'Full-Garment Digital Sublimation' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Custom race name, edition year, distance markings (5K/10K/21K/42.2K), route graphics, sponsor logos and size-sorted bulk packing.',
  },
  {
    categorySlug: 'marathon-t-shirts',
    name: 'City Marathon Running T-Shirt',
    shortDescription:
      'High-performance quick-dry athletic round-neck running t-shirt with dynamic side-panel artwork and front/back event branding.',
    description:
      'Built for city marathons, corporate running clubs, awareness walks and charity runs. Soft chafe-free stitching and feather-light moisture-wicking fabric deliver all-day comfort from start line to finish.',
    images: ['/images/marathon2.png', '/images/marathon1.png'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colours: ['Navy / Orange / Amber', 'White / Blue / Teal', 'Black & Orange', 'Custom Race Palette'],
    specifications: [
      { label: 'Fabric', value: '150 GSM Quick-Dry Performance Interlock / Mesh' },
      { label: 'Seams', value: 'Soft Chafe-Free Athletic Stitching' },
      { label: 'Branding', value: 'Front & Back Sublimation / Reflective Prints' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    customisationDetails:
      'Custom runner slogans, event crest, sponsor back prints, runner category tags (Official Runner / Pacer / Volunteer) and individual size polybags.',
  },

  // 16. Caps (6)
  {
    categorySlug: 'caps',
    name: 'Striped School & Club Cap',
    shortDescription:
      'Heritage multi-panel striped school and cricket club cap featuring a curved visor and custom embroidered crest badge.',
    description:
      'Manufactured from durable cotton twill with crisp contrast stripe panels, structured crown stitching and reinforced inner sweatband for daily school, house and sports club wear.',
    images: ['/images/cap-striped-cricket.jpg'],
    sizes: ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Adult (57–59 cm)'],
    colours: ['Maroon & Gold', 'Navy & White', 'Bottle Green & Gold', 'Custom School Palette'],
    specifications: [
      { label: 'Fabric', value: '100% Heavy Brushed Cotton Twill' },
      { label: 'Branding', value: '3D / Woven Embroidered Crest Patch' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Custom school/club crest embroidery, yarn-dyed house stripe colours and adjustable rear strap.',
  },
  {
    categorySlug: 'caps',
    name: 'Embroidered Baseball Cap',
    shortDescription:
      'Classic 6-panel structured cotton twill baseball cap with stitched ventilation eyelets and custom front logo embroidery.',
    description:
      'Versatile everyday promotional, corporate and institutional cap featuring pre-curved stitched brim, breathable eyelets and crisp colour-fast twill fabric.',
    images: ['/images/cap-baseball.jpg'],
    sizes: ['Youth (54–56 cm)', 'Free Size (Adjustable)', 'Adult (57–60 cm)'],
    colours: ['Teal Blue', 'Navy Blue', 'Black', 'White', 'Custom Brand Palette'],
    specifications: [
      { label: 'Fabric', value: '240 GSM Brushed Cotton / Poly-Cotton Twill' },
      { label: 'Closure', value: 'Brass Buckle / Velcro Adjustable Strap' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Front crest or logo embroidery, side/back text branding and custom contrast sandwich brim.',
  },
  {
    categorySlug: 'caps',
    name: 'Twill Bucket Hat',
    shortDescription:
      'All-round sun-protection cotton twill bucket hat with stitched wide brim and breathable side ventilation eyelets.',
    description:
      'Ideal for schools, outdoor sports days, campus camps, excursions and corporate outdoor events requiring full shade and reliable wash durability.',
    images: ['/images/cap-bucket-hat.jpg'],
    sizes: ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Adult (57–59 cm)'],
    colours: ['Khaki / Tan', 'Navy Blue', 'Bottle Green', 'Black', 'White'],
    specifications: [
      { label: 'Fabric', value: 'Heavy-Duty Cotton Twill / Drill' },
      { label: 'Brim Style', value: 'Multi-Row Stitched 360° Sun Brim' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Custom embroidered school/brand emblem, reversible colour options and chin-cord toggle attachment.',
  },
  {
    categorySlug: 'caps',
    name: 'Legionnaire Neck-Flap Sun Cap',
    shortDescription:
      'Protective outdoor sun cap with extended rear neck flap designed for school assemblies, sports fields and field staff.',
    description:
      'Combines a 6-panel structured baseball crown and sun-blocking curved peak with a lightweight draped flap that shields neck and ears during prolonged sun exposure.',
    images: ['/images/cap-neck-flap.jpg'],
    sizes: ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Free Size (Adjustable)'],
    colours: ['Olive Green', 'Navy Blue', 'Khaki', 'Royal Blue', 'Maroon'],
    specifications: [
      { label: 'Fabric', value: 'Breathable Lightweight Cotton Twill / Ripstop' },
      { label: 'Protection', value: 'Extended Neck & Ear Sun Flap' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Embroidered school badge or company logo on front panel and custom house-colour binding.',
  },
  {
    categorySlug: 'caps',
    name: 'Ribbed Knit Winter Beanie',
    shortDescription:
      'Warm double-layered ribbed knit cuff beanie with contrast stripes and embroidered front crest for winter uniforms.',
    description:
      'Soft, stretchable acrylic knit retains warmth and shape through daily winter school commutes, sports academies and corporate winter gifting.',
    images: ['/images/cap-knit-beanie.jpg'],
    sizes: ['Kids (Free Size)', 'Youth / Adult (Free Size)'],
    colours: ['Mustard & Navy', 'Navy & White', 'Maroon & Gold', 'Black & Grey'],
    specifications: [
      { label: 'Fabric', value: 'Soft Anti-Pill Ribbed Acrylic Knit' },
      { label: 'Style', value: 'Fold-Over Cuff with Contrast Stripes' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Front embroidered crest badge, custom knitted stripe colour combinations and woven inner name label.',
  },
  {
    categorySlug: 'caps',
    name: 'Panelled Sports House Cap',
    shortDescription:
      'Vibrant two-tone alternating 6-panel school house and team sports cap with curved peak and embroidered crest.',
    description:
      'Crafted in bold colour-blocked cotton twill panels with matching eyelet vents and reinforced brim stitching for sports days, academies and inter-school teams.',
    images: ['/images/cap-sports-panel.jpg'],
    sizes: ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Adult (57–59 cm)'],
    colours: ['Royal Blue & Gold', 'Navy & Red', 'Green & White', 'Maroon & Gold'],
    specifications: [
      { label: 'Fabric', value: 'Heavy Brushed Cotton / Wool-Blend Twill' },
      { label: 'Panels', value: 'Alternating Two-Tone 6-Panel Crown' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    customisationDetails:
      'Custom school/team crest embroidery, house-colour panel combinations and contrast peak stitching.',
  },
];

function buildInitialProducts(categoryMap) {
  return RAW_PRODUCTS.map((item) => ({
    name: item.name,
    slug: slugify(item.name),
    category: categoryMap[item.categorySlug],
    shortDescription: item.shortDescription,
    description: item.description,
    images: item.images.map((url) => ({ url, publicId: '' })),
    sizes: item.sizes,
    colours: item.colours,
    specifications: item.specifications,
    customisationDetails: item.customisationDetails,
    isActive: true,
  }));
}

async function seedInitialCatalog({ reset = false } = {}) {
  if (reset) {
    await Product.deleteMany({});
    await Category.deleteMany({});
  }

  const categoryMap = {};

  for (const catData of INITIAL_CATEGORIES) {
    let cat = await Category.findOne({ slug: catData.slug });
    if (!cat) {
      cat = await Category.create(catData);
    } else {
      cat.name = catData.name;
      cat.description = catData.description;
      if (!cat.image?.publicId) {
        cat.image = catData.image;
      }
      await cat.save();
    }
    categoryMap[cat.slug] = cat._id;
  }

  const productsData = buildInitialProducts(categoryMap);
  for (const prodData of productsData) {
    const existing = await Product.findOne({ slug: prodData.slug });
    if (!existing) {
      await Product.create(prodData);
    }
  }

  const bannerExists = await HomepageBanner.findOne();
  if (!bannerExists) {
    await HomepageBanner.create({
      image: {
        url: '/images/hero-banner.jpg',
        publicId: '',
      },
      updatedAt: new Date(),
    });
  }
}

if (require.main === module) {
  const shouldReset = process.argv.includes('--reset');
  (async () => {
    try {
      await connectDB();
      await seedInitialCatalog({ reset: shouldReset });
      console.log(
        `Seeded ${INITIAL_CATEGORIES.length} categories and ${RAW_PRODUCTS.length} products into MongoDB.`
      );
      await disconnectDB();
      process.exit(0);
    } catch (error) {
      console.error('Catalog seed failed:', error.message);
      await disconnectDB().catch(() => { });
      process.exit(1);
    }
  })();
}

module.exports = { seedInitialCatalog, INITIAL_CATEGORIES, RAW_PRODUCTS };
