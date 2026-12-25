// Temporary structured development fallback dataset used ONLY when the backend API server
// is unreachable during standalone frontend UI preview. Never hardcoded in React components,
// and never overrides live backend responses when the backend server is running.

export const FALLBACK_CATEGORIES = [
  {
    _id: 'cat-polo-t-shirts',
    name: 'Polo T-Shirts',
    slug: 'polo-t-shirts',
    description:
      'Premium combed cotton and poly-cotton honeycomb pique polo t-shirts tailored for corporate wear, institutional uniforms and custom logo embroidery.',
    image: { url: '/images/cat-polo.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-round-neck-t-shirts',
    name: 'Round Neck T-Shirts',
    slug: 'round-neck-t-shirts',
    description:
      'Bio-washed super-combed cotton crew-neck t-shirts manufactured for promotional campaigns, college events, retail merchandise and daily teamwear.',
    image: { url: '/images/cat-round-neck.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-cricket-jerseys',
    name: 'Cricket Jerseys',
    slug: 'cricket-jerseys',
    description:
      'Breathable moisture-wicking micro-mesh cricket jerseys and match kits featuring vibrant sublimation graphics, team crests and player personalisation.',
    image: { url: '/images/cat-cricket-jersey.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-school-uniforms',
    name: 'School Uniforms',
    slug: 'school-uniforms',
    description:
      'Durable everyday school uniform shirts, pinafores, house sports tees and institutional attire engineered for comfort, neatness and colour fastness.',
    image: { url: '/images/cat-school-uniform.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-tracksuits',
    name: 'Tracksuits',
    slug: 'tracksuits',
    description:
      'Coordinated full-zip athletic track jackets and tapered track lowers crafted for sports academies, school winter uniforms and institutional teams.',
    image: { url: '/images/cat-track-suit.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-sportswear',
    name: 'Sportswear',
    slug: 'sportswear',
    description:
      'High-performance athletic training t-shirts, sports shorts and breathable team activewear built for clubs, tournaments and fitness institutions.',
    image: { url: '/images/cat-sportswear.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-corporate-uniforms',
    name: 'Corporate Uniforms',
    slug: 'corporate-uniforms',
    description:
      'Smart factory-direct staff polo uniforms, office workwear tees and coordinated company apparel customised with embroidered corporate branding.',
    image: { url: '/images/cat-corporate-uniforms.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-customised-t-shirts',
    name: 'Customised T-Shirts',
    slug: 'customised-t-shirts',
    description:
      'Bespoke bulk t-shirts tailored in your brand colours with multi-head computerised logo embroidery, HD screen printing and custom neck labels.',
    image: { url: '/images/cat-customised-tshirts.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-towel-cleaner',
    name: 'Towel / Cleaner',
    slug: 'towel-cleaner',
    description:
      'Bulk hotel and hospital bath towels, hand towels, face towels and colour-coded cleaning cloths woven for absorbency and industrial laundering.',
    image: { url: '/images/showroom-collection.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-duvet',
    name: 'Duvet',
    slug: 'duvet',
    description:
      'Wholesale hotel and hospital duvets, comforters and quilted bedding inserts with hypoallergenic fills and repeat-launder durable shells.',
    image: { url: '/images/about-threads.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-chef-cloth',
    name: 'Chef Cloth',
    slug: 'chef-cloth',
    description:
      'Professional chef coats, houndstooth trousers and kitchen uniforms manufactured from heavy-duty twill for hotels, catering teams and hospitals.',
    image: { url: '/images/factory-floor.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-apron',
    name: 'Apron',
    slug: 'apron',
    description:
      'Hospitality and industrial work aprons in canvas, drill and water-resistant fabrics with adjustable straps and custom branding options.',
    image: { url: '/images/embroidery-detail.jpg', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-event-t-shirts',
    name: 'Event T-Shirts',
    slug: 'event-t-shirts',
    description:
      'Custom-printed and embroidered event polo and crew-neck t-shirts for festivals, cultural programmes, marathons, college fests and corporate gatherings.',
    image: { url: '/images/event tshirt.png', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-school-sports',
    name: 'School Sports',
    slug: 'school-sports',
    description:
      'Vibrant house-colour PT polo t-shirts, shorts, track lowers and custom school sports uniforms designed for physical education and sports days.',
    image: { url: '/images/Four Children in Colourful Sports Uniforms.png', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-marathon-t-shirts',
    name: 'Marathon T-Shirts',
    slug: 'marathon-t-shirts',
    description:
      'Lightweight moisture-wicking Dry-Fit running and marathon t-shirts with fade-proof full sublimation printing for marathons, fun runs and fitness events.',
    image: { url: '/images/marathon1.png', publicId: '' },
    isActive: true,
  },
  {
    _id: 'cat-caps',
    name: 'Caps',
    slug: 'caps',
    description:
      'Wholesale embroidered school caps, baseball caps, bucket hats, neck-flap sun caps, winter knit beanies and panelled sports caps customised with your crest or logo.',
    image: { url: '/images/cap-striped-cricket.jpg', publicId: '' },
    isActive: true,
  },
];

const categoryBySlug = Object.fromEntries(FALLBACK_CATEGORIES.map((c) => [c.slug, c]));

function makeProduct(id, categorySlug, name, slug, shortDescription, description, images, sizes, colours, specifications, customisationDetails) {
  const cat = categoryBySlug[categorySlug];
  return {
    _id: id,
    name,
    slug,
    category: { _id: cat._id, name: cat.name, slug: cat.slug, isActive: true },
    shortDescription,
    description,
    images: images.map((url) => ({ url, publicId: '' })),
    sizes,
    colours,
    specifications,
    customisationDetails,
    isActive: true,
  };
}

export const FALLBACK_PRODUCTS = [
  // Polo T-Shirts (4)
  makeProduct(
    'p-1',
    'polo-t-shirts',
    'Classic Cotton Polo T-Shirt',
    'classic-cotton-polo-t-shirt',
    '220 GSM breathable combed cotton honeycomb pique polo t-shirt with flat-knit collar and double-stitched hem.',
    'Manufactured at MK Textiles Nagpur using compact-spun combed cotton honeycomb pique knit. Retains collar structure and deep dye shade across frequent washes.',
    ['/images/cat-polo.jpg', '/images/cat-view-all.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'White', 'Magenta / Maroon', 'Orange', 'Black'],
    [
      { label: 'Fabric', value: '100% Combed Cotton Honeycomb Pique' },
      { label: 'GSM', value: '220 GSM' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Left-chest computerised embroidery, sleeve logo placement and contrast collar tipping.'
  ),
  makeProduct(
    'p-2',
    'polo-t-shirts',
    'Premium Corporate Polo',
    'premium-corporate-polo',
    '240 GSM mercerised-finish poly-cotton corporate polo engineered for wrinkle resistance and sharp executive presentation.',
    'Blends rich combed cotton comfort with spun polyester durability so garments stay crisp throughout long office, retail and hospitality shifts.',
    ['/images/cat-corporate-uniforms.jpg', '/images/cat-polo.jpg'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'White', 'Heather Grey', 'Black', 'Royal Blue'],
    [
      { label: 'Fabric', value: '60/40 Combed Cotton-Polyester Pique' },
      { label: 'GSM', value: '240 GSM' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'High-density corporate crest embroidery, custom dyed buttons and woven private neck labels.'
  ),
  makeProduct(
    'p-3',
    'polo-t-shirts',
    'Custom Logo Polo T-Shirt',
    'custom-logo-polo-t-shirt',
    'Tailor-made collared polo t-shirts in institutional brand shades with precision multi-needle logo embroidery.',
    'Designed specifically for organisations seeking coordinated brand colours, contrast tipping on collar and cuffs, and crisp embroidered emblems.',
    ['/images/cat-customised-tshirts.jpg', '/images/embroidery-detail.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL'],
    ['Navy Blue', 'Magenta / Maroon', 'Orange', 'White', 'Custom Pantone Shade'],
    [
      { label: 'Fabric', value: '220 – 240 GSM Cotton / PC Pique' },
      { label: 'Branding', value: 'Multi-head embroidery & HD screen print' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Front chest logo embroidery, back brand typography printing and custom colour matching.'
  ),
  makeProduct(
    'p-4',
    'polo-t-shirts',
    'Sports Polo T-Shirt',
    'sports-polo-t-shirt',
    'Lightweight moisture-wicking athletic polo t-shirt crafted for coaches, sports officials, academies and outdoor teams.',
    'Constructed with breathable micro-pique polyester knit that draws sweat away rapidly while maintaining a smart collared silhouette on the field.',
    ['/images/cat-view-all.jpg', '/images/cat-sportswear.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'Royal Blue', 'White', 'Orange', 'Black'],
    [
      { label: 'Fabric', value: '180 GSM Dry-Fit Micro-Pique Polyester' },
      { label: 'Minimum Bulk Order', value: '30 Pieces' },
    ],
    'Sublimated accent panels, embroidered club crest and printed back titles.'
  ),

  // Round Neck T-Shirts (4)
  makeProduct(
    'p-5',
    'round-neck-t-shirts',
    'Classic Round Neck T-Shirt',
    'classic-round-neck-t-shirt',
    '180 GSM bio-washed 100% combed cotton crew-neck t-shirt with sag-resistant Lycra ribbed collar.',
    'An everyday wholesale staple sewn with compact single-jersey cotton for a smooth hand-feel, clean drape and reliable printability.',
    ['/images/cat-round-neck.jpg', '/images/prod-round-neck-stack.jpg'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    ['White', 'Navy Blue', 'Magenta / Maroon', 'Black', 'Heather Grey'],
    [
      { label: 'Fabric', value: '100% Super Combed Single Jersey Cotton' },
      { label: 'GSM', value: '180 GSM' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Plastisol screen printing, water-based soft prints, DTF graphics and chest embroidery.'
  ),
  makeProduct(
    'p-6',
    'round-neck-t-shirts',
    'Premium Cotton T-Shirt',
    'premium-cotton-t-shirt',
    '200 GSM heavy compact-spun silicone bio-washed cotton t-shirt offering superior opacity and luxury softness.',
    'Built for premium merchandise lines, corporate gifting and upscale retail basics with double-needle shoulder and bottom hem reinforcement.',
    ['/images/prod-round-neck-stack.jpg', '/images/cat-round-neck.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL'],
    ['Magenta / Maroon', 'Navy Blue', 'White', 'Black', 'Bottle Green'],
    [
      { label: 'Fabric', value: '100% Compact Combed Silicone Bio-Wash Cotton' },
      { label: 'GSM', value: '200 GSM' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Puff print, HD screen print, tonal embroidery and custom woven neck labels.'
  ),
  makeProduct(
    'p-7',
    'round-neck-t-shirts',
    'Oversized Round Neck T-Shirt',
    'oversized-round-neck-t-shirt',
    '220 – 240 GSM heavyweight jersey drop-shoulder oversized crew neck for youth brands and college fests.',
    'Features a contemporary relaxed drop-shoulder silhouette, wide ribbed crew collar and structured heavyweight cotton drape.',
    ['/images/cat-round-neck.jpg', '/images/about-threads.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL'],
    ['White', 'Black', 'Navy Blue', 'Magenta / Maroon', 'Heather Grey'],
    [
      { label: 'Fabric', value: '100% Combed Heavy Jersey / Loopknit Cotton' },
      { label: 'GSM', value: '220 – 240 GSM' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Large back graphic screen prints, DTF full-colour artwork and puff ink branding.'
  ),
  makeProduct(
    'p-8',
    'round-neck-t-shirts',
    'Custom Printed T-Shirt',
    'custom-printed-t-shirt',
    'Smooth-surface poly-cotton and combed cotton round neck t-shirt optimised for vibrant multi-colour bulk printing.',
    'Engineered to deliver sharp ink adhesion and wash-resistant print clarity for marathons, institutional drives and bulk promotions.',
    ['/images/prod-round-neck-stack.jpg', '/images/cat-customised-tshirts.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['White', 'Orange', 'Navy Blue', 'Royal Blue', 'Magenta / Maroon'],
    [
      { label: 'Fabric', value: '160 – 180 GSM Combed Cotton or Poly-Cotton' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Front, back and sleeve multi-colour logo printing with size-sorted packaging.'
  ),

  // Cricket Jerseys (4)
  makeProduct(
    'p-9',
    'cricket-jerseys',
    'Custom Cricket Jersey',
    'custom-cricket-jersey',
    'Pro-grade Dry-Fit micro-mesh cricket jersey personalised with team colours, crest, player names and numbers.',
    'Tailored for clubs, corporate tournaments and cricket academies with athletic raglan sleeves for unrestricted mobility.',
    ['/images/cat-cricket-jersey.jpg', '/images/prod-cricket-mannequin.jpg'],
    ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'Orange', 'Royal Blue', 'Magenta / Maroon'],
    [
      { label: 'Fabric', value: '100% Moisture-Wicking Dry-Fit Micro-Mesh' },
      { label: 'GSM', value: '160 – 180 GSM' },
      { label: 'Minimum Bulk Order', value: '15 Pieces' },
    ],
    'Full-garment sublimation artwork, player name & number printing and sponsor logos.'
  ),
  makeProduct(
    'p-10',
    'cricket-jerseys',
    'Team Cricket Uniform',
    'team-cricket-uniform',
    'Coordinated match-day cricket jersey and athletic trouser kit engineered for tournament durability and breathability.',
    'Complete two-piece team cricket uniform set pairing a ventilated mesh upper jersey with 4-way stretch cricket lowers.',
    ['/images/prod-cricket-mannequin.jpg', '/images/cat-cricket-jersey.jpg'],
    ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Navy & Orange', 'Royal Blue & Gold', 'White Test Kit'],
    [
      { label: 'Jersey Fabric', value: '170 GSM Honeycomb Dry-Fit Mesh' },
      { label: 'Trouser Fabric', value: '220 GSM 4-Way Stretch Super Poly Knit' },
      { label: 'Minimum Bulk Order', value: '15 Sets' },
    ],
    'Matched jersey and trouser side-panel sublimation and team crest branding.'
  ),
  makeProduct(
    'p-11',
    'cricket-jerseys',
    'Premium Sports Jersey',
    'premium-sports-jersey',
    'Dual-texture breathable jacquard mesh sports jersey featuring ventilated side zones for peak summer performance.',
    'Combines smooth micro-interlock front panels with laser-breathable mesh underarms to accelerate airflow during intense match play.',
    ['/images/jersey 2 edited.png', '/images/jersey 1.png'],
    ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'Royal Blue', 'Black & Orange', 'Magenta & Navy'],
    [
      { label: 'Fabric', value: '175 GSM Dual-Knit Micro-Interlock & Air-Mesh' },
      { label: 'Minimum Bulk Order', value: '20 Pieces' },
    ],
    'High-definition sublimation, heat-transfer athletic crests and sleeve sponsor badges.'
  ),
  makeProduct(
    'p-12',
    'cricket-jerseys',
    'Sublimation Cricket Jersey',
    'sublimation-cricket-jersey',
    'Edge-to-edge fade-proof digital sublimation cricket jersey locking vivid geometric team graphics into the yarn.',
    'Zero-peel, zero-crack sublimation technology ensures graphics remain vibrant and breathable without adding weight to the fabric.',
    ['/images/jersey 1.png', '/images/jersey 2 edited.png'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Custom Full-Sublimation Artwork', 'Navy & Orange', 'Magenta & White'],
    [
      { label: 'Fabric', value: '165 GSM Sublimation-Grade Micro-Polyester' },
      { label: 'Minimum Bulk Order', value: '15 Pieces' },
    ],
    'Unlimited colour gradients, custom team patterns, player roster names and tournament logos.'
  ),

  // School Uniforms (4)
  makeProduct(
    'p-13',
    'school-uniforms',
    'School Boys Uniform',
    'school-boys-uniform',
    'Crisp easy-iron poly-cotton school shirt and hard-wearing suiting trouser/shorts ensemble for daily classroom wear.',
    'Tailored with reinforced pocket corners, colour-fast yarns and sturdy buttons built to handle active school routines.',
    ['/images/cat-school-uniform.jpg', '/images/prod-school-mannequin.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    ['White & Navy', 'Sky Blue & Navy', 'White & Grey'],
    [
      { label: 'Shirt Fabric', value: '67/33 Poly-Cotton Easy-Care Shirting' },
      { label: 'Bottom Fabric', value: 'Heavy-Duty Poly-Viscose Uniform Suiting' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    'Embroidered or woven school pocket crest, custom check/stripe shirting and matching ties.'
  ),
  makeProduct(
    'p-14',
    'school-uniforms',
    'School Girls Uniform',
    'school-girls-uniform',
    'Neatly tailored school pinafore tunic, pleated skirt/salwar option and crisp collared uniform blouse.',
    'Pattern-graded across primary, middle and high-school age groups for comfortable movement and permanent pleat retention.',
    ['/images/prod-school-mannequin.jpg', '/images/cat-school-uniform.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    ['Navy & White', 'Grey & White', 'Maroon Check & White'],
    [
      { label: 'Tunic / Skirt Fabric', value: 'Crease-Resistant Poly-Viscose Suiting' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    'School monogram embroidery, coordinated striped ties, belts and house badges.'
  ),
  makeProduct(
    'p-15',
    'school-uniforms',
    'School Sports Uniform',
    'school-sports-uniform',
    'Vibrant house-colour PT polo t-shirt and matching athletic track pant/shorts for school sports days.',
    'Available in all four standard house colours (Red, Blue, Green, Yellow) as well as custom institutional palettes.',
    ['/images/Four Children in Colourful Sports Uniforms.png', '/images/cat-sportswear.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    ['House Red', 'House Royal Blue', 'House Bottle Green', 'House Gold'],
    [
      { label: 'Top Fabric', value: '210 GSM Poly-Cotton Pique or Dry-Fit Mesh' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    'School crest chest embroidery, printed school name on back and contrast collars.'
  ),
  makeProduct(
    'p-16',
    'school-uniforms',
    'Custom School Uniform',
    'custom-school-uniform',
    'End-to-end institutional uniform manufacturing programme tailored to your school trust’s exact fabric shade and pattern specs.',
    'We partner directly with schools, colleges and uniform distributors for annual bulk supply with guaranteed shade continuity.',
    ['/images/Gemini_Generated_Image_df9cb8b5bf47a26b.png', '/images/embroidery-detail.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Custom School Palette', 'Navy Blue', 'Sky Blue', 'Magenta / Maroon'],
    [
      { label: 'Program Scope', value: 'Regular Uniforms, House Kits & Winter Tracksuits' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    'Bespoke yarn-dyed checks/stripes, computerised school crest badges and institutional labels.'
  ),

  // Tracksuits (4)
  makeProduct(
    'p-17',
    'tracksuits',
    'Premium Sports Tracksuit',
    'premium-sports-tracksuit',
    'Sleek 250 GSM Super Poly athletic full-zip track jacket and tapered lower with crisp contrast sleeve stripes.',
    'Designed for athletes, sports clubs and institutional squads seeking a structured modern silhouette and durable zippers.',
    ['/images/cat-track-suit.jpg', '/images/prod-tracksuit-mannequin.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue & White', 'Black & Orange', 'Royal Blue & White'],
    [
      { label: 'Fabric', value: '250 GSM 4-Way Comfort Super Poly Tricot' },
      { label: 'Minimum Bulk Order', value: '30 Sets' },
    ],
    'Embroidered chest emblem, printed back team/institution title and custom contrast stripes.'
  ),
  makeProduct(
    'p-18',
    'tracksuits',
    'School Tracksuit',
    'school-tracksuit',
    'Warm brushed-inner winter and sports tracksuit built for school students across primary to senior secondary grades.',
    'Provides dependable morning warmth, abrasion-resistant knees and easy-wash care for daily winter school assemblies.',
    ['/images/prod-school-tracksuit.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    ['Navy Blue', 'Black', 'Bottle Green', 'Maroon & Navy'],
    [
      { label: 'Fabric', value: '260 GSM Brushed Fleece-Back Super Poly Knit' },
      { label: 'Minimum Bulk Order', value: '50 Sets' },
    ],
    'School badge embroidery on chest, house-colour side piping and printed school name on back.'
  ),
  makeProduct(
    'p-19',
    'tracksuits',
    'Team Training Tracksuit',
    'team-training-tracksuit',
    'Lightweight breathable micro-stretch training tracksuit with mesh lining for pre-match warmups and travel kits.',
    'Ideal for cricket squads, football academies, university contingents and corporate tournament teams.',
    ['/images/cat-track-suit.jpg', '/images/cat-sportswear.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy & Orange', 'Royal Blue', 'Black', 'Charcoal & Magenta'],
    [
      { label: 'Outer Shell', value: 'Micro-Stretch Polyester Active Knit' },
      { label: 'Minimum Bulk Order', value: '25 Sets' },
    ],
    'Club crest embroidery, player initials/numbers and sponsor back prints.'
  ),
  makeProduct(
    'p-20',
    'tracksuits',
    'Custom Tracksuit',
    'custom-tracksuit',
    'Fully customisable institutional and corporate tracksuit tailored with bespoke colour blocking, piping and branding.',
    'Choose your exact jacket panel colours, collar height, cuff style and branding applications for a unified team identity.',
    ['/images/prod-tracksuit-mannequin.jpg', '/images/embroidery-detail.jpg'],
    ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Custom Brand Palette', 'Navy Blue', 'Magenta / Maroon', 'Orange & Navy'],
    [
      { label: 'Fabric Options', value: '240 – 280 GSM Super Poly, Interlock or Loopknit' },
      { label: 'Minimum Bulk Order', value: '30 Sets' },
    ],
    'Multi-location embroidery, HD screen/DTF prints and custom branded labels.'
  ),

  // Sportswear (4)
  makeProduct(
    'p-21',
    'sportswear',
    'Training T-Shirt',
    'training-t-shirt',
    'Ultra-light 160 GSM Dry-Fit athletic training crew-neck t-shirt engineered for rapid sweat dispersion.',
    'Keeps athletes dry and comfortable during high-intensity drills, gym sessions, marathons and academy coaching camps.',
    ['/images/cat-sportswear.jpg', '/images/cat-cricket-jersey.jpg'],
    ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Royal Blue', 'Navy Blue', 'Orange', 'Black', 'White'],
    [
      { label: 'Fabric', value: '100% Dry-Fit Dot-Mesh Polyester' },
      { label: 'GSM', value: '160 GSM' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Reflective or HD chest logo print, back academy branding and sublimation colour options.'
  ),
  makeProduct(
    'p-22',
    'sportswear',
    'Sports Shorts',
    'sports-shorts',
    'Breathable 4-way stretch athletic training shorts with deep zippered pockets and secure drawstring waistband.',
    'Built for sports academies, school PT kits and institutional teams with quick-dry fabric and reinforced stitching.',
    ['/images/prod-sports-shorts.jpg'],
    ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Navy Blue', 'Black', 'Royal Blue', 'Charcoal Grey'],
    [
      { label: 'Fabric', value: '190 GSM 4-Way Stretch Micro-Polyester Knit' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Thigh logo embroidery/print and contrast side piping matched to team jerseys.'
  ),
  makeProduct(
    'p-23',
    'sportswear',
    'Athletic Jersey',
    'athletic-jersey',
    'Versatile multi-sport performance jersey suitable for football, kabaddi, volleyball, athletics and inter-college tournaments.',
    'Engineered for high tear strength and unrestricted movement with fade-proof sublimated colour panels.',
    ['/images/jersey 1.png', '/images/jersey 2 edited.png'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Navy & Orange', 'Magenta & Navy', 'Royal Blue & White'],
    [
      { label: 'Fabric', value: '170 GSM Interlock Dry-Fit Performance Polyester' },
      { label: 'Minimum Bulk Order', value: '20 Pieces' },
    ],
    'Player numbers front & back, team crest, tournament badge and sponsor prints.'
  ),
  makeProduct(
    'p-24',
    'sportswear',
    'Team Sportswear',
    'team-sportswear',
    'Coordinated top-and-bottom team activewear kit unifying athletes across matches, warmups and medal ceremonies.',
    'Complete wholesale sports kit package tailored in matching team colours across youth and adult size runs.',
    ['/images/cat-track-suit.jpg', '/images/cat-sportswear.jpg'],
    ['Kids (24–34)', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue & White', 'Royal Blue & Orange', 'Black & Magenta'],
    [
      { label: 'Kit Options', value: 'Jersey + Shorts OR Jersey + Track Lower' },
      { label: 'Minimum Bulk Order', value: '25 Kits' },
    ],
    'Unified team crest, player name/number roster customisation and custom colour panels.'
  ),

  // Corporate Uniforms (4)
  makeProduct(
    'p-25',
    'corporate-uniforms',
    'Corporate Polo Uniform',
    'corporate-polo-uniform',
    'Executive collared staff uniform polo t-shirt delivering a cohesive, professional brand image across teams and branches.',
    'Trusted by corporate offices, IT parks, logistics companies and retail chains for durable daily staff uniforms.',
    ['/images/cat-corporate-uniforms.jpg', '/images/cat-polo.jpg'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'White', 'Black', 'Heather Grey', 'Magenta / Maroon'],
    [
      { label: 'Fabric', value: '230 GSM Combed Poly-Cotton Honeycomb Pique' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Precision chest & sleeve corporate logo embroidery and department colour coding.'
  ),
  makeProduct(
    'p-26',
    'corporate-uniforms',
    'Office T-Shirt',
    'office-t-shirt',
    'Smart-casual Friday and everyday office crew/polo t-shirt crafted from breathable bio-washed combed cotton.',
    'Offers all-day comfort with minimal creasing and subtle tonal or contrast brand embroidery.',
    ['/images/cat-polo.jpg', '/images/cat-corporate-uniforms.jpg'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Navy Blue', 'White', 'Sky Blue', 'Heather Grey', 'Black'],
    [
      { label: 'Fabric', value: '200 – 220 GSM Combed Cotton Knit' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Subtle chest monogram embroidery, onboarding kit packaging and custom brand neck prints.'
  ),
  makeProduct(
    'p-27',
    'corporate-uniforms',
    'Staff Uniform',
    'staff-uniform',
    'Heavy-duty workwear polo and crew uniform t-shirts built for factory floors, hospitality and field staff.',
    'Engineered with reinforced shoulder seams, fade-resistant dark shades and breathable knit for operational teams.',
    ['/images/showroom-collection.jpg', '/images/cat-corporate-uniforms.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'Black', 'Heather Grey', 'Bottle Green', 'Royal Blue'],
    [
      { label: 'Fabric', value: '220 GSM High-Tenacity Spun Poly-Cotton' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Company logo embroidery on chest, reflective safety strip option and back staff role print.'
  ),
  makeProduct(
    'p-28',
    'corporate-uniforms',
    'Custom Company Uniform',
    'custom-company-uniform',
    'Bespoke multi-department corporate apparel programme manufactured to match your official brand guidelines.',
    'From contrast placket linings and Pantone-matched collar tipping to multi-location embroidery for growing enterprises.',
    ['/images/cat-customised-tshirts.jpg', '/images/embroidery-detail.jpg'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Custom Brand Palette', 'Navy Blue', 'Magenta / Maroon', 'Orange', 'White'],
    [
      { label: 'Fabric Range', value: '180 – 250 GSM Cotton, PC Pique or Dry-Fit' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Custom Pantone dyeing, contrast plackets, embroidery and branded packaging.'
  ),

  // Customised T-Shirts (4)
  makeProduct(
    'p-29',
    'customised-t-shirts',
    'Custom Logo T-Shirt',
    'custom-logo-t-shirt',
    'Premium polo and crew-neck t-shirts customised with crisp computerised logo embroidery or high-definition chest branding.',
    'Ideal for businesses, startups, alumni meets and clubs looking for long-lasting embroidered or printed logo apparel.',
    ['/images/cat-customised-tshirts.jpg', '/images/embroidery-detail.jpg'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'White', 'Magenta / Maroon', 'Orange', 'Black'],
    [
      { label: 'Styles Available', value: 'Collared Polo T-Shirt & Crew Round Neck' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Digitised stitch-file creation for your logo, chest/sleeve placement and custom colours.'
  ),
  makeProduct(
    'p-30',
    'customised-t-shirts',
    'Printed Promotional T-Shirt',
    'printed-promotional-t-shirt',
    'Cost-effective, durable bulk promotional t-shirts with vivid front-and-back branding for marketing campaigns.',
    'Manufactured at scale at our Nagpur unit to meet tight campaign deadlines without compromising stitch neatness.',
    ['/images/prod-round-neck-stack.jpg', '/images/cat-customised-tshirts.jpg'],
    ['S', 'M', 'L', 'XL', 'XXL'],
    ['White', 'Orange', 'Navy Blue', 'Magenta / Maroon', 'Royal Blue'],
    [
      { label: 'Fabric', value: '160 – 180 GSM Poly-Cotton or Combed Cotton' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Bold campaign slogans, brand logos on front & back and size-sorted carton packing.'
  ),
  makeProduct(
    'p-31',
    'customised-t-shirts',
    'Event T-Shirt',
    'event-t-shirt',
    'Vibrant coordinated group t-shirts for corporate offsites, college festivals, marathons, exhibitions and community events.',
    'Breathable all-day fabrics available in rich solid hues so organisers, volunteers and participants stand out clearly.',
    ['/images/cat-view-all.jpg', '/images/prod-round-neck-stack.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Magenta / Maroon', 'Orange', 'Navy Blue', 'White', 'Sky Blue'],
    [
      { label: 'Fabric Options', value: '180 GSM Bio-Wash Cotton or 160 GSM Dry-Fit' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Event theme artwork, sponsor logo grids, volunteer role tags and custom colour coding.'
  ),
  makeProduct(
    'p-32',
    'customised-t-shirts',
    'Bulk Custom T-Shirt',
    'bulk-custom-t-shirt',
    'Factory-direct large-volume custom apparel manufacturing for wholesalers, private-label brands and institutional tenders.',
    'Full OEM/private-label capability from fabric knitting and GSM selection to custom pattern grading, branding and dispatch.',
    ['/images/showroom-collection.jpg', '/images/cat-view-all.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy Blue', 'White', 'Magenta / Maroon', 'Orange', 'Black', 'Custom Pantone Shade'],
    [
      { label: 'Manufacturing Mode', value: 'Factory-Direct OEM & Wholesale Bulk Supply' },
      { label: 'Minimum Bulk Order', value: '100+ Pieces' },
    ],
    'Complete customisation of fabric blend, GSM, collar style, embroidery/printing and packaging.'
  ),
  makeProduct(
    'p-33',
    'towel-cleaner',
    'Hotel Bath Towel Set',
    'hotel-bath-towel-set',
    'Bulk 500 GSM combed cotton bath, hand and face towel sets woven for hotels, hospitals and commercial laundries.',
    'Double-stitched hemmed towels with high absorbency, lint-free weave and shade-stable vat dyeing engineered for industrial wash cycles.',
    ['/images/showroom-collection.jpg', '/images/about-threads.jpg'],
    ['Bath (76x152 cm)', 'Hand (40x70 cm)', 'Face (34x34 cm)'],
    ['White', 'Bleach-Proof White', 'Sky Blue', 'Magenta / Maroon'],
    [
      { label: 'Fabric', value: '100% Combed Cotton Zero-Twist Terry' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Woven hotel name labels, colour-coded edge piping per department and matching cleaning cloth sets.'
  ),
  makeProduct(
    'p-34',
    'duvet',
    'Hotel Duvet Set',
    'hotel-duvet-set',
    'Wholesale quilted duvets and comforters with hypoallergenic microfibre fills and commercial-laundry durable shells.',
    'Box-stitched construction prevents fill migration, while the brushed microfibre shell keeps hospital and hotel bedding soft and breathable.',
    ['/images/about-threads.jpg', '/images/showroom-collection.jpg'],
    ['Single (140x200 cm)', 'Double (200x200 cm)', 'Queen (220x240 cm)'],
    ['White', 'Ivory'],
    [
      { label: 'Fill', value: 'Hypoallergenic Siliconised Microfibre 300 – 600 GSM' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Custom tog/warmth ratings, embroidered hotel monograms and launder-proof care labels.'
  ),
  makeProduct(
    'p-35',
    'chef-cloth',
    'Chef Cloth Uniform Set',
    'chef-cloth-uniform-set',
    'Classic double-breasted chef coat with houndstooth trousers, kitchen uniform cloth sets for hotels and hospital kitchens.',
    'Heavy-duty poly-cotton twill chef cloth uniforms with press-stud front plackets and reinforced seams that survive daily hot washes.',
    ['/images/factory-floor.jpg', '/images/showroom-collection.jpg'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['White', 'White & Black Trim', 'Sky Blue', 'Custom Brand Palette'],
    [
      { label: 'Fabric', value: '220 GSM Poly-Cotton Poplin / Drill Twill' },
      { label: 'Minimum Bulk Order', value: '50 Sets' },
    ],
    'Embroidered hotel crest, name tags, department colour piping and stain-release finish.'
  ),
  makeProduct(
    'p-36',
    'apron',
    'Industrial Work Apron',
    'industrial-work-apron',
    'Hardwearing canvas and drill work aprons with adjustable neck straps for hotels, hospitals, kitchens and workshop staff.',
    'Multi-pocket hospitality aprons stitched from durable drill and water-resistant fabrics, built to protect staff through long shifts.',
    ['/images/embroidery-detail.jpg', '/images/factory-floor.jpg'],
    ['Regular', 'Large'],
    ['Black', 'Navy Blue', 'Denim Blue', 'White', 'Custom Brand Palette'],
    [
      { label: 'Fabric', value: 'Heavy Canvas, Drill or Water-Resistant Poly-Cotton' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Logo embroidery or heat-transfer branding, custom pocket layouts and department colour coding.'
  ),

  // Event T-Shirts (1)
  makeProduct(
    'p-37',
    'event-t-shirts',
    'Custom Event & Festival Polo T-Shirt',
    'custom-event-festival-polo-t-shirt',
    'Custom-designed 220 GSM polo t-shirts tailored for festivals, cultural celebrations, corporate events, marathons and college fests.',
    'Manufactured in coordinated colour-block panels with vivid artwork printing and crisp embroidery. Smooth bio-washed combed cotton or poly-cotton fabric keeps attendees and organising teams comfortable through full-day events.',
    ['/images/event tshirt.png', '/images/event tshirt 2.png'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Saffron / Cream', 'Maroon / Cream', 'Navy Blue', 'Orange', 'Custom Event Palette'],
    [
      { label: 'Fabric', value: '220 GSM Bio-Washed Combed Cotton / PC Pique' },
      { label: 'Branding Options', value: 'DTF, HD Screen Print, Sublimation & Embroidery' },
      { label: 'Collar & Cuffs', value: 'Contrast Ribbed Tipping Collar & Cuffs' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Custom theme artwork, event logo & year embroidery, cultural/festival motifs, sponsor back prints and size-sorted bulk packaging.'
  ),

  // School Sports (2)
  makeProduct(
    'p-38',
    'school-sports',
    'School House Sports Uniform',
    'school-house-sports-uniform',
    'Vibrant house-colour PT polo t-shirt and matching athletic track pant/shorts for school sports days.',
    'Available in all four standard house colours (Red, Blue, Green, Yellow) as well as custom institutional palettes.',
    ['/images/Four Children in Colourful Sports Uniforms.png', '/images/cat-sportswear.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL'],
    ['House Red', 'House Royal Blue', 'House Bottle Green', 'House Gold'],
    [
      { label: 'Top Fabric', value: '210 GSM Poly-Cotton Pique or Dry-Fit Mesh' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    'School crest chest embroidery, printed school name on back and contrast collars.'
  ),
  makeProduct(
    'p-39',
    'school-sports',
    'Custom School Sports Uniform',
    'custom-school-sports-uniform',
    'Tailor-made school sports and house-day uniform sets crafted to your institution’s exact colour palette and crest specs.',
    'We partner directly with schools, academies and uniform distributors for annual bulk supply with guaranteed shade continuity.',
    ['/images/Gemini_Generated_Image_df9cb8b5bf47a26b.png', '/images/embroidery-detail.jpg'],
    ['Kids (24–34)', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
    ['Custom School Palette', 'Navy Blue', 'Sky Blue', 'Yellow & Navy'],
    [
      { label: 'Program Scope', value: 'House Sports Kits, PT Tees & Skirts/Shorts' },
      { label: 'Minimum Bulk Order', value: '100 Sets' },
    ],
    'Bespoke contrast panels, computerised school crest badges and institutional neck labels.'
  ),

  // Marathon T-Shirts (2)
  makeProduct(
    'p-40',
    'marathon-t-shirts',
    'Custom Marathon Dry-Fit T-Shirt',
    'custom-marathon-dry-fit-t-shirt',
    'Ultra-lightweight 150 GSM breathable Dry-Fit running tee with vivid fade-proof sublimation graphics for marathons and endurance runs.',
    'Engineered at MK Textiles Nagpur for 5K, 10K, half-marathon and full-marathon events. Rapid sweat dispersion keeps runners cool over long distances while vibrant all-over prints stay crisp wash after wash.',
    ['/images/marathon1.png', '/images/marathon2.png'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['White / Blue / Teal', 'Navy / Orange', 'Royal Blue', 'Custom Race Palette'],
    [
      { label: 'Fabric', value: '100% Dry-Fit Micro-Mesh Polyester' },
      { label: 'GSM', value: '140 – 160 GSM' },
      { label: 'Print Type', value: 'Full-Garment Digital Sublimation' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Custom race name, edition year, distance markings (5K/10K/21K/42.2K), route graphics, sponsor logos and size-sorted bulk packing.'
  ),
  makeProduct(
    'p-41',
    'marathon-t-shirts',
    'City Marathon Running T-Shirt',
    'city-marathon-running-t-shirt',
    'High-performance quick-dry athletic round-neck running t-shirt with dynamic side-panel artwork and front/back event branding.',
    'Built for city marathons, corporate running clubs, awareness walks and charity runs. Soft chafe-free stitching and feather-light moisture-wicking fabric deliver all-day comfort from start line to finish.',
    ['/images/marathon2.png', '/images/marathon1.png'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    ['Navy / Orange / Amber', 'White / Blue / Teal', 'Black & Orange', 'Custom Race Palette'],
    [
      { label: 'Fabric', value: '150 GSM Quick-Dry Performance Interlock / Mesh' },
      { label: 'Seams', value: 'Soft Chafe-Free Athletic Stitching' },
      { label: 'Branding', value: 'Front & Back Sublimation / Reflective Prints' },
      { label: 'Minimum Bulk Order', value: '50 Pieces' },
    ],
    'Custom runner slogans, event crest, sponsor back prints, runner category tags (Official Runner / Pacer / Volunteer) and individual size polybags.'
  ),

  // Caps (6)
  makeProduct(
    'p-42',
    'caps',
    'Striped School & Club Cap',
    'striped-school-club-cap',
    'Heritage multi-panel striped school and cricket club cap featuring a curved visor and custom embroidered crest badge.',
    'Manufactured from durable cotton twill with crisp contrast stripe panels, structured crown stitching and reinforced inner sweatband for daily school, house and sports club wear.',
    ['/images/cap-striped-cricket.jpg'],
    ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Adult (57–59 cm)'],
    ['Maroon & Gold', 'Navy & White', 'Bottle Green & Gold', 'Custom School Palette'],
    [
      { label: 'Fabric', value: '100% Heavy Brushed Cotton Twill' },
      { label: 'Branding', value: '3D / Woven Embroidered Crest Patch' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Custom school/club crest embroidery, yarn-dyed house stripe colours and adjustable rear strap.'
  ),
  makeProduct(
    'p-43',
    'caps',
    'Embroidered Baseball Cap',
    'embroidered-baseball-cap',
    'Classic 6-panel structured cotton twill baseball cap with stitched ventilation eyelets and custom front logo embroidery.',
    'Versatile everyday promotional, corporate and institutional cap featuring pre-curved stitched brim, breathable eyelets and crisp colour-fast twill fabric.',
    ['/images/cap-baseball.jpg'],
    ['Youth (54–56 cm)', 'Free Size (Adjustable)', 'Adult (57–60 cm)'],
    ['Teal Blue', 'Navy Blue', 'Black', 'White', 'Custom Brand Palette'],
    [
      { label: 'Fabric', value: '240 GSM Brushed Cotton / Poly-Cotton Twill' },
      { label: 'Closure', value: 'Brass Buckle / Velcro Adjustable Strap' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Front crest or logo embroidery, side/back text branding and custom contrast sandwich brim.'
  ),
  makeProduct(
    'p-44',
    'caps',
    'Twill Bucket Hat',
    'twill-bucket-hat',
    'All-round sun-protection cotton twill bucket hat with stitched wide brim and breathable side ventilation eyelets.',
    'Ideal for schools, outdoor sports days, campus camps, excursions and corporate outdoor events requiring full shade and reliable wash durability.',
    ['/images/cap-bucket-hat.jpg'],
    ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Adult (57–59 cm)'],
    ['Khaki / Tan', 'Navy Blue', 'Bottle Green', 'Black', 'White'],
    [
      { label: 'Fabric', value: 'Heavy-Duty Cotton Twill / Drill' },
      { label: 'Brim Style', value: 'Multi-Row Stitched 360° Sun Brim' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Custom embroidered school/brand emblem, reversible colour options and chin-cord toggle attachment.'
  ),
  makeProduct(
    'p-45',
    'caps',
    'Legionnaire Neck-Flap Sun Cap',
    'legionnaire-neck-flap-sun-cap',
    'Protective outdoor sun cap with extended rear neck flap designed for school assemblies, sports fields and field staff.',
    'Combines a 6-panel structured baseball crown and sun-blocking curved peak with a lightweight draped flap that shields neck and ears during prolonged sun exposure.',
    ['/images/cap-neck-flap.jpg'],
    ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Free Size (Adjustable)'],
    ['Olive Green', 'Navy Blue', 'Khaki', 'Royal Blue', 'Maroon'],
    [
      { label: 'Fabric', value: 'Breathable Lightweight Cotton Twill / Ripstop' },
      { label: 'Protection', value: 'Extended Neck & Ear Sun Flap' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Embroidered school badge or company logo on front panel and custom house-colour binding.'
  ),
  makeProduct(
    'p-46',
    'caps',
    'Ribbed Knit Winter Beanie',
    'ribbed-knit-winter-beanie',
    'Warm double-layered ribbed knit cuff beanie with contrast stripes and embroidered front crest for winter uniforms.',
    'Soft, stretchable acrylic knit retains warmth and shape through daily winter school commutes, sports academies and corporate winter gifting.',
    ['/images/cap-knit-beanie.jpg'],
    ['Kids (Free Size)', 'Youth / Adult (Free Size)'],
    ['Mustard & Navy', 'Navy & White', 'Maroon & Gold', 'Black & Grey'],
    [
      { label: 'Fabric', value: 'Soft Anti-Pill Ribbed Acrylic Knit' },
      { label: 'Style', value: 'Fold-Over Cuff with Contrast Stripes' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Front embroidered crest badge, custom knitted stripe colour combinations and woven inner name label.'
  ),
  makeProduct(
    'p-47',
    'caps',
    'Panelled Sports House Cap',
    'panelled-sports-house-cap',
    'Vibrant two-tone alternating 6-panel school house and team sports cap with curved peak and embroidered crest.',
    'Crafted in bold colour-blocked cotton twill panels with matching eyelet vents and reinforced brim stitching for sports days, academies and inter-school teams.',
    ['/images/cap-sports-panel.jpg'],
    ['Kids (52–54 cm)', 'Youth (54–56 cm)', 'Adult (57–59 cm)'],
    ['Royal Blue & Gold', 'Navy & Red', 'Green & White', 'Maroon & Gold'],
    [
      { label: 'Fabric', value: 'Heavy Brushed Cotton / Wool-Blend Twill' },
      { label: 'Panels', value: 'Alternating Two-Tone 6-Panel Crown' },
      { label: 'Minimum Bulk Order', value: '100 Pieces' },
    ],
    'Custom school/team crest embroidery, house-colour panel combinations and contrast peak stitching.'
  ),
];
