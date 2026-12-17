/**
 * Central Sneaker Catalog & Hero Slides Data
 * Swap any image path here to update storefront photography globally.
 */

export const SIZES = ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12', 'US 13'];

export const heroSlides = [
  {
    id: 'slide-1',
    titleTop: 'Step Into',
    titleBottom: 'Greatness',
    subtitle: 'Premium sneakers for every step of your journey.',
    image: '/assets/aistudio/IMG_20261216_173616_3de89f0f.png',
    imageAlt: 'Monochrome Air Jordan 1 High floating above dark textured rock',
    targetCategory: 'featured',
    productId: 'air-jordan-1-high-og',
    maskLeftSplit: true,
  },
  {
    id: 'slide-2',
    titleTop: 'Monochrome',
    titleBottom: 'Classics',
    subtitle: 'Curated high-top icons authenticated for everyday wear.',
    image: '/src/assets/images/hero_dunk_stone_1797423706984.jpg',
    imageAlt: 'Black and white leather high-top sneaker floating over slate stone',
    targetCategory: 'new-in',
    productId: 'nike-dunk-high-mono',
  },
  {
    id: 'slide-3',
    titleTop: 'Shadow',
    titleBottom: 'Edition',
    subtitle: 'Stealth black leather finished with crimson sole energy.',
    image: '/src/assets/images/air_jordan_1_black_red_1797423707790.jpg',
    imageAlt: 'Triple-black leather Air Jordan 1 with crimson sole glow',
    targetCategory: 'winter-sale',
    productId: 'air-jordan-1',
    hasRockBackdrop: true,
  },
];

export const products = [
  // New Arrivals (6 products)
  {
    id: 'nike-dunk-low',
    name: 'Nike Dunk Low',
    price: 36400,
    oldPrice: 47600,
    image: '/src/assets/images/nike_dunk_low_panda_1797423706855.jpg',
    category: 'New Arrivals',
    tags: ['new-in', 'mens', 'womens'],
    colorway: 'Black / White Panda',
    description:
      'Crisp tumbled white leather overlays meet jet-black panels in the timeless Panda Dunk Low silhouette. Authenticated and inspected for deadstock perfection.',
    isStudioCutout: true,
  },
  {
    id: 'adidas-superstar',
    name: 'Adidas Superstar',
    price: 33600,
    oldPrice: 42000,
    image: '/src/assets/images/adidas_superstar_white_1797423705693.jpg',
    category: 'New Arrivals',
    tags: ['new-in', 'womens', 'winter-sale'],
    colorway: 'Cloud White / Core Black',
    description:
      'The iconic shell-toe court classic crafted in full-grain white leather with serrated black Three-Stripes and gold-foil tongue branding.',
    isStudioCutout: true,
  },
  {
    id: 'nike-air-force-1',
    name: "Nike Air Force 1 '07",
    price: 32200,
    oldPrice: 42000,
    image: '/src/assets/images/nike_air_force_1_07_1797426362606.jpg',
    category: 'New Arrivals',
    tags: ['new-in', 'mens', 'womens'],
    colorway: 'White / Black Swoosh',
    description:
      'Crisp pebbled white leather paired with a bold black Swoosh and Air-cushioned cupsole for everyday streetwear rotation.',
    isStudioCutout: true,
  },
  {
    id: 'adidas-samba-og',
    name: 'Adidas Samba OG',
    price: 30800,
    oldPrice: 39200,
    image: '/src/assets/images/adidas_samba_og_1797426362680.jpg',
    category: 'New Arrivals',
    tags: ['new-in', 'womens', 'mens'],
    colorway: 'Cloud White / Core Black / Gum',
    description:
      'Low-profile terrace icon featuring supple white leather, cool gray suede T-toe reinforcement, and a classic gum rubber sole.',
    isStudioCutout: true,
  },
  {
    id: 'asics-gel-kayano-14',
    name: 'ASICS Gel-Kayano 14',
    price: 44800,
    oldPrice: 56000,
    image: '/src/assets/images/asics_gel_kayano_14_1797426360135.jpg',
    category: 'New Arrivals',
    tags: ['new-in', 'mens', 'womens'],
    colorway: 'White / Metallic Silver / Black',
    description:
      'Late-2000s performance runner reissued with breathable open mesh, brushed silver overlays, and visible GEL heel cushioning.',
    isStudioCutout: true,
  },
  {
    id: 'nike-dunk-high-mono',
    name: 'Nike Dunk High Retro',
    price: 42000,
    oldPrice: 53200,
    image: '/src/assets/images/hero_dunk_stone_1797423706984.jpg',
    category: 'New Arrivals',
    tags: ['winter-sale', 'new-in', 'mens'],
    colorway: 'Obsidian Black / Pure White',
    description:
      'Padded high-collar basketball build in stark monochrome leather with classic cupsole cushioning and verified Thrift Kicks authentication.',
    isStudioCutout: false,
  },

  // Featured Products (6 products)
  {
    id: 'air-jordan-1',
    name: 'Air Jordan 1',
    price: 53200,
    oldPrice: 64400,
    image: '/src/assets/images/air_jordan_1_black_red_1797423707790.jpg',
    category: 'Featured',
    tags: ['featured', 'mens', 'winter-sale'],
    colorway: 'Triple Black / Crimson Glow',
    description:
      'Stealth full-grain black leather upper anchored by a subtle crimson-tinted heel outsole. Built for elevated monochrome rotation.',
    isStudioCutout: true,
  },
  {
    id: 'new-balance-550',
    name: 'New Balance 550',
    price: 39200,
    oldPrice: 47600,
    image: '/src/assets/images/new_balance_550_gray_1797423705906.jpg',
    category: 'Featured',
    tags: ['featured', 'mens', 'womens'],
    colorway: 'White / Rain Cloud Gray',
    description:
      'Late-80s basketball heritage revived with perforated leather, cool gray suede mudguards, and an understated tonal N emblem.',
    isStudioCutout: true,
  },
  {
    id: 'air-jordan-4-cement',
    name: 'Air Jordan 4 Retro',
    price: 64400,
    oldPrice: 78400,
    image: '/src/assets/images/air_jordan_4_cement_1797426362978.jpg',
    category: 'Featured',
    tags: ['featured', 'mens'],
    colorway: 'White / Tech Gray Cement',
    description:
      'Archival Tinker Hatfield silhouette featuring full-grain white leather, speckled cement wings, and visible Air heel cushioning.',
    isStudioCutout: true,
  },
  {
    id: 'nike-air-max-90',
    name: 'Nike Air Max 90',
    price: 37800,
    oldPrice: 47600,
    image: '/src/assets/images/nike_air_max_90_mono_1797426362996.jpg',
    category: 'Featured',
    tags: ['featured', 'mens', 'winter-sale'],
    colorway: 'White / Wolf Gray / Black',
    description:
      'Classic 90s runner crafted with breathable mesh, cool suede panels, and a sculpted mudguard framing the signature Max Air window.',
    isStudioCutout: true,
  },
  {
    id: 'salomon-xt-6',
    name: 'Salomon XT-6',
    price: 50400,
    oldPrice: 61600,
    image: '/src/assets/images/salomon_xt6_black_1797426364300.jpg',
    category: 'Featured',
    tags: ['featured', 'mens', 'womens', 'winter-sale'],
    colorway: 'Black / Phantom / Silver',
    description:
      'Technical trail silhouette engineered with abrasion-resistant TPU film, Quicklace closure, and Agile Chassis stability.',
    isStudioCutout: true,
  },
  {
    id: 'air-jordan-1-high-og',
    name: 'Air Jordan 1 High OG',
    price: 61600,
    oldPrice: 72800,
    image: '/src/assets/images/hero_jordan_1_rock_1797423707505.jpg',
    category: 'Featured',
    tags: ['featured', 'new-in', 'mens', 'womens'],
    colorway: 'Black / White Monochrome',
    description:
      'High-cut archival Jordan silhouette featuring contrasting black-and-white leather paneling, woven tongue tag, and signature Wings collar stamp.',
    isStudioCutout: false,
  },
];
