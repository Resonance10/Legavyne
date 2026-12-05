export type ProductCategory = 'Kurti Sets' | 'Single Kurtis' | 'Coat Sets' | 'Atelier Editions';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductMedia {
  url: string;
  label: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  tags: string[];
  price: number;
  mrp?: number;
  isAtelierEdition?: boolean;
  ambientHex: string;
  swatchHex: string;
  colorName: string;
  twinId?: string;
  twinLabel?: string;
  fabric: string;
  craftNote: string;
  description: string;
  includes: string[];
  sizes: GarmentSize[];
  primaryImage: string;
  secondaryImage: string;
  gallery: ProductMedia[];
}

export const ALL_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const PRODUCTS: Product[] = [
  {
    id: 'lv-01-teal',
    sku: 'LV-01',
    name: 'Peacock Teal Organza Set',
    subtitle: 'Embroidered Yoke Straight Kurti & Floral Dupatta',
    category: 'Kurti Sets',
    tags: ['Kurti Sets', 'Bestseller', 'Festive'],
    price: 750,
    mrp: 999,
    ambientHex: '#0F4D5C',
    swatchHex: '#0D5E70',
    colorName: 'Peacock Teal',
    fabric: 'Silk-Blend Chanderi & Sheer Organza Dupatta',
    craftNote: 'Geometric ivory-gold yoke embroidery with scattered buti motifs',
    description:
      'Cut in a sculpted straight silhouette from luminous peacock-teal silk blend, framed by intricate heritage neckline work and paired with a breezy floral-printed organza dupatta.',
    includes: ['Embroidered Straight Kurti', 'Tapered Cigarette Trouser', 'Floral Organza Dupatta'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/looks/lv-01-teal-full.webp'),
    secondaryImage: asset('images/looks/lv-01-teal-editorial.webp'),
    gallery: [
      { url: asset('images/looks/lv-01-teal-full.webp'), label: 'Full Silhouette' },
      { url: asset('images/looks/lv-01-teal-editorial.webp'), label: 'Neckline & Drape' },
    ],
  },
  {
    id: 'lv-02-ivory',
    sku: 'LV-02',
    name: 'Champagne Ivory Grace Set',
    subtitle: 'Tone-on-Tone Embroidered Kurti & Rose Border Dupatta',
    category: 'Kurti Sets',
    tags: ['Kurti Sets', 'Daywear', 'Minimal'],
    price: 699,
    mrp: 999,
    ambientHex: '#D8CFC2',
    swatchHex: '#E5DEC9',
    colorName: 'Champagne Ivory',
    fabric: 'Soft Cotton Silk & Digital Linen-Feel Dupatta',
    craftNote: 'Tonal ivory threadwork along the yoke with coral-rose border drape',
    description:
      'Whisper-light champagne ivory tailored for sun-drenched gatherings. Subtle tonal floral sprigs run down the kurta, lifted by a painterly rose-bordered organza-linen dupatta.',
    includes: ['Tonal Embroidered Kurti', 'Straight Ivory Trouser', 'Rose-Border Dupatta'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/looks/lv-02-ivory-full.webp'),
    secondaryImage: asset('images/looks/lv-02-ivory-editorial.webp'),
    gallery: [
      { url: asset('images/looks/lv-02-ivory-full.webp'), label: 'Full Silhouette' },
      { url: asset('images/looks/lv-02-ivory-editorial.webp'), label: 'Yoke Detail' },
    ],
  },
  {
    id: 'lv-03-rose',
    sku: 'LV-03',
    name: 'Blush Rose Zari-Organza Set',
    subtitle: 'Notch-Neck Straight Kurti & Zari Tissue Dupatta',
    category: 'Kurti Sets',
    tags: ['Kurti Sets', 'Celebration'],
    price: 999,
    mrp: 1500,
    ambientHex: '#C97B97',
    swatchHex: '#E88FB1',
    colorName: 'Blush Rose',
    fabric: 'Lustrous Cotton-Viscose & Metallic Zari Organza',
    craftNote: 'Broad antique-gold woven pallu with hand-knotted tassels',
    description:
      'Soft rose-petal pink elevated with shimmering metallic zari borders across a translucent floral organza dupatta. Crisp notch collar and delicate beaded yoke detailing.',
    includes: ['Notch-Neck Kurti', 'Matching Straight Pant', 'Zari-Border Floral Dupatta'],
    sizes: ['S', 'M', 'L', 'XL'],
    primaryImage: asset('images/looks/lv-03-rose-full.webp'),
    secondaryImage: asset('images/looks/lv-03-rose-editorial.webp'),
    gallery: [
      { url: asset('images/looks/lv-03-rose-full.webp'), label: 'Full Silhouette' },
      { url: asset('images/looks/lv-03-rose-editorial.webp'), label: 'Zari Sheen' },
    ],
  },
  {
    id: 'lv-04-plum',
    sku: 'LV-04',
    name: 'Plum Wine Botanical Anarkali',
    subtitle: 'Flared Kali Anarkali Suit with Scalloped Lace Dupatta',
    category: 'Kurti Sets',
    tags: ['Kurti Sets', 'Festive', 'Signature'],
    price: 1199,
    mrp: 1500,
    ambientHex: '#5D1935',
    swatchHex: '#6E1E40',
    colorName: 'Deep Plum Wine',
    fabric: 'Breathable Mul-Cotton Blend & Whisper Chiffon Dupatta',
    craftNote: 'Multi-panel kali flare with silver gotta piping & bordered hem',
    description:
      'Regal plum wine canvas blooms with heritage botanical florals from yoke to floor-skimming kalis. Finished with delicate metallic lace edging on sleeves, trouser, and chiffon dupatta.',
    includes: ['Flared Botanical Anarkali', 'Lace-Trimmed Palazzo', 'Scalloped Chiffon Dupatta'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/looks/lv-04-plum-full.webp'),
    secondaryImage: asset('images/looks/lv-04-plum-editorial.webp'),
    gallery: [
      { url: asset('images/looks/lv-04-plum-full.webp'), label: 'Full Silhouette' },
      { url: asset('images/looks/lv-04-plum-editorial.webp'), label: 'Kali Embroidery' },
    ],
  },
  {
    id: 'lv-05-sage',
    sku: 'LV-05',
    name: 'Sage Mist Crushed-Silk Tiered Kurti',
    subtitle: 'Collar-Neck Tiered Dress Kurti with Meadow Embroidery',
    category: 'Single Kurtis',
    tags: ['Single Kurtis', 'Modern Vibe'],
    price: 599,
    mrp: 800,
    ambientHex: '#9EB5AE',
    swatchHex: '#A8BFB7',
    colorName: 'Sage Mist',
    fabric: 'Lustrous Crushed Tissue-Silk with Cotton Lining',
    craftNote: 'Three-tier gathered flare with multi-color floral threadwork & tassels',
    description:
      'Effortless fusion dressing: a relaxed shirt collar meets three flowing gathered tiers dusted with wildflower embroidery and twin handcrafted tassel drawstrings.',
    includes: ['Single Tiered Embroidered Kurti'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/looks/lv-05-sage-full.webp'),
    secondaryImage: asset('images/looks/lv-05-sage-editorial.webp'),
    gallery: [
      { url: asset('images/looks/lv-05-sage-full.webp'), label: 'Full Silhouette' },
      { url: asset('images/looks/lv-05-sage-editorial.webp'), label: 'Collar & Embroidery' },
    ],
  },
  {
    id: 'lv-06-taupe',
    sku: 'LV-06',
    name: 'Warm Taupe Scallop Coat Set',
    subtitle: 'Square-Neck Tiered-Sleeve Top & Tapered Co-ord Pant',
    category: 'Coat Sets',
    tags: ['Coat Sets', 'Co-ord', 'Contemporary'],
    price: 599,
    mrp: 999,
    ambientHex: '#B89B82',
    swatchHex: '#A79986',
    colorName: 'Warm Taupe',
    fabric: 'Crisp Breathable Slub Cotton',
    craftNote: 'Ruffled tier cuffs & delicate white crochet lace edging along neckline',
    description:
      'Modern architectural ethnic wear featuring a flattering square neckline edged in crisp ivory crochet, layered bell sleeves, and matching straight-leg printed trousers.',
    includes: ['Square-Neck Printed Tunic', 'Matching Tapered Trouser'],
    sizes: ['S', 'M', 'L', 'XL'],
    primaryImage: asset('images/looks/lv-06-taupe-full.webp'),
    secondaryImage: asset('images/looks/lv-06-taupe-editorial.webp'),
    gallery: [
      { url: asset('images/looks/lv-06-taupe-full.webp'), label: 'Full Co-ord' },
      { url: asset('images/looks/lv-06-taupe-editorial.webp'), label: 'Square Neck & Cuff' },
    ],
  },
  {
    id: 'lg-002-olive',
    sku: 'LG-002',
    name: 'Olive Sage Pleated Lace Kurti',
    subtitle: 'Pin-Tuck Sequin Yoke & Crochet Trim Floral Kurti',
    category: 'Atelier Editions',
    tags: ['Atelier Editions', 'Single Kurtis', 'Craft'],
    price: 849,
    isAtelierEdition: true,
    ambientHex: '#8E9367',
    swatchHex: '#949B6E',
    colorName: 'Olive Sage',
    twinId: 'lg-006-rust',
    twinLabel: 'Rust Terracotta',
    fabric: '100% Soft Breathable Cotton with Crochet Lace',
    craftNote: 'Vertical pin-tuck yoke scattered with micro-sequins & butterfly block motif',
    description:
      'A masterclass in everyday handloom detail: knife-pleated olive bodice accented with hand-tacked micro-sequins, scalloped crochet lace borders, and side waist tie-ups.',
    includes: ['Atelier Crafted Single Kurti'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/atelier/lg-002-olive-main.webp'),
    secondaryImage: asset('images/atelier/lg-002-olive-neck.webp'),
    gallery: [
      { url: asset('images/atelier/lg-002-olive-main.webp'), label: 'Full Garment' },
      { url: asset('images/atelier/lg-002-olive-neck.webp'), label: 'Sequin & Pin-Tuck Yoke' },
      { url: asset('images/atelier/lg-002-olive-sleeve.webp'), label: 'Crochet Sleeve Cuff' },
      { url: asset('images/atelier/lg-002-olive-weave.webp'), label: 'Floral Print Macro' },
    ],
  },
  {
    id: 'lg-006-rust',
    sku: 'LG-006',
    name: 'Rust Terracotta Pleated Lace Kurti',
    subtitle: 'Pin-Tuck Sequin Yoke & Crochet Trim Floral Kurti',
    category: 'Atelier Editions',
    tags: ['Atelier Editions', 'Single Kurtis', 'Craft'],
    price: 849,
    isAtelierEdition: true,
    ambientHex: '#9A3F32',
    swatchHex: '#A23E31',
    colorName: 'Rust Terracotta',
    twinId: 'lg-002-olive',
    twinLabel: 'Olive Sage',
    fabric: '100% Soft Breathable Cotton with Crochet Lace',
    craftNote: 'High-contrast chalk floral block print against rich terracotta cotton',
    description:
      'Earthy terracotta cotton meets crisp ivory crochet lace. Designed with a sculpted V-notch neckline, tailored pin-tucks studded with subtle glint sequins, and adjustable side ties.',
    includes: ['Atelier Crafted Single Kurti'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/atelier/lg-006-rust-main.webp'),
    secondaryImage: asset('images/atelier/lg-006-rust-neck.webp'),
    gallery: [
      { url: asset('images/atelier/lg-006-rust-main.webp'), label: 'Full Garment' },
      { url: asset('images/atelier/lg-006-rust-neck.webp'), label: 'Sequin & Pin-Tuck Yoke' },
      { url: asset('images/atelier/lg-006-rust-sleeve.webp'), label: 'Crochet Sleeve Cuff' },
      { url: asset('images/atelier/lg-006-rust-weave.webp'), label: 'Floral Print Macro' },
    ],
  },
  {
    id: 'lg-003-seafoam',
    sku: 'LG-003',
    name: 'Seafoam Mint Zari-Stripe Set',
    subtitle: 'Woven Foil-Buti Kurti, Matching Pant & Tassel Dupatta',
    category: 'Atelier Editions',
    tags: ['Atelier Editions', 'Kurti Sets', 'Craft'],
    price: 1099,
    isAtelierEdition: true,
    ambientHex: '#84C3AA',
    swatchHex: '#8ED1B7',
    colorName: 'Seafoam Mint',
    twinId: 'lg-004-butter',
    twinLabel: 'Buttercream Gold',
    fabric: 'Featherlight Woven Zari-Stripe Cotton Linen',
    craftNote: 'Pin-tucked sleeve cuffs & woven metallic diamond-stripe texture',
    description:
      'Cool seafoam linen-cotton woven with delicate vertical gold motifs, tailored with an architectural notch-pleat neckline, cuffed sleeves, matching elastic trouser, and fringed dupatta.',
    includes: ['Woven Zari Kurti', 'Matching Seafoam Pant', 'Hand-Tasseled Dupatta'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/atelier/lg-003-seafoam-main.webp'),
    secondaryImage: asset('images/atelier/lg-003-seafoam-weave.webp'),
    gallery: [
      { url: asset('images/atelier/lg-003-seafoam-main.webp'), label: 'Full 3-Piece Set' },
      { url: asset('images/atelier/lg-003-seafoam-neck.webp'), label: 'Notch-Pleat Neckline' },
      { url: asset('images/atelier/lg-003-seafoam-sleeve.webp'), label: 'Pin-Tuck Sleeve' },
      { url: asset('images/atelier/lg-003-seafoam-weave.webp'), label: 'Zari Weave Macro' },
      { url: asset('images/atelier/lg-003-seafoam-pant.webp'), label: 'Matching Trouser' },
    ],
  },
  {
    id: 'lg-004-butter',
    sku: 'LG-004',
    name: 'Buttercream Gold Woven Set',
    subtitle: 'Woven Zari-Stripe Kurti, Matching Pant & Tassel Dupatta',
    category: 'Atelier Editions',
    tags: ['Atelier Editions', 'Kurti Sets', 'Craft'],
    price: 1099,
    isAtelierEdition: true,
    ambientHex: '#D4B47A',
    swatchHex: '#E0C086',
    colorName: 'Buttercream Gold',
    twinId: 'lg-003-seafoam',
    twinLabel: 'Seafoam Mint',
    fabric: 'Featherlight Woven Zari-Stripe Cotton Linen',
    craftNote: 'Warm marigold-cream weave with subtle coral-gold vertical flecks & white tassels',
    description:
      'Warm buttercream radiance woven with tonal coral and gold yarn dashes. Complete three-piece ensemble pairing a keyhole-pleated kurta with matching straight pants and white-tasseled drape.',
    includes: ['Woven Zari Kurti', 'Matching Buttercream Pant', 'Tasseled Dupatta'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    primaryImage: asset('images/atelier/lg-004-butter-main.webp'),
    secondaryImage: asset('images/atelier/lg-004-butter-weave.webp'),
    gallery: [
      { url: asset('images/atelier/lg-004-butter-main.webp'), label: 'Full 3-Piece Set' },
      { url: asset('images/atelier/lg-004-butter-neck.webp'), label: 'Notch-Pleat Neckline' },
      { url: asset('images/atelier/lg-004-butter-sleeve.webp'), label: 'Tailored Cuff' },
      { url: asset('images/atelier/lg-004-butter-weave.webp'), label: 'Tassel & Weave Macro' },
      { url: asset('images/atelier/lg-004-butter-pant.webp'), label: 'Matching Trouser' },
    ],
  },
];
