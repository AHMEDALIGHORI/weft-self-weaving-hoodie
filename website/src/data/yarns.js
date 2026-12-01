export const PRODUCT = {
  sku: 'WFT-01',
  name: 'No. 01 — Self-Woven Tartan Hoodie',
  subtitle: '620 GSM Coarse-Spun Virgin Wool · Single-Loom Construction',
  price: 380,
  currency: 'USD',
  sizes: ['S', 'M', 'L', 'XL'],
  edition: 'AW26 · RUN 04',
  mill: 'Hawick & Biella Cooperative Looms'
};

export const YARNS = [
  {
    id: 'oxblood',
    index: 0,
    code: 'OXB',
    lot: 'LOT 01-OXB',
    name: 'Oxblood',
    tagline: 'Deep burgundy warp crossed with blackened madder weft.',
    hex: '#7A1F2B',
    accent: '#B5384A',
    checkLight: '#9C2B3A',
    checkDark: '#3A0C14',
    glow: 'rgba(138, 35, 50, 0.28)',
    dyeNote: 'Double-vat madder root & iron-mordant finish',
    remaining: 14,
    stillPath: 'hoodies/01-oxblood.jpg',
    patchPath: 'patches/01-oxblood-patch.jpg',
    videoPath: 'hoodies/01-oxblood.mp4'
  },
  {
    id: 'indigo',
    index: 1,
    code: 'IND',
    lot: 'LOT 02-IND',
    name: 'Indigo',
    tagline: 'Midnight vat-dyed indigo wool with shadow navy overcheck.',
    hex: '#1F3666',
    accent: '#4A72B8',
    checkLight: '#2E4C88',
    checkDark: '#0D172E',
    glow: 'rgba(42, 76, 148, 0.28)',
    dyeNote: 'Seven-dip natural ferment indigo immersion',
    remaining: 9,
    stillPath: 'hoodies/02-indigo.jpg',
    patchPath: 'patches/02-indigo-patch.jpg',
    videoPath: 'hoodies/02-indigo.mp4'
  },
  {
    id: 'forest',
    index: 2,
    code: 'FOR',
    lot: 'LOT 03-FOR',
    name: 'Forest',
    tagline: 'Deep pine needle wool interlaced with peat moss twill.',
    hex: '#1E4635',
    accent: '#3F8867',
    checkLight: '#2D634C',
    checkDark: '#0C2118',
    glow: 'rgba(38, 102, 74, 0.26)',
    dyeNote: 'Highland lichen & oxidized copper-bath green',
    remaining: 11,
    stillPath: 'hoodies/03-forest.jpg',
    patchPath: 'patches/03-forest-patch.jpg',
    videoPath: 'hoodies/03-forest.mp4'
  },
  {
    id: 'graphite',
    index: 3,
    code: 'GRP',
    lot: 'LOT 04-GRP',
    name: 'Graphite',
    tagline: 'Warm basalt charcoal spun with unbleached slate heather.',
    hex: '#4D5158',
    accent: '#8E949E',
    checkLight: '#6A6F78',
    checkDark: '#23262A',
    glow: 'rgba(130, 138, 150, 0.22)',
    dyeNote: 'Undyed black-faced fleece blended with carbon ash',
    remaining: 6,
    stillPath: 'hoodies/04-graphite.jpg',
    patchPath: 'patches/04-graphite-patch.jpg',
    videoPath: 'hoodies/04-graphite.mp4'
  },
  {
    id: 'bone',
    index: 4,
    code: 'BON',
    lot: 'LOT 05-BON',
    name: 'Bone',
    tagline: 'Raw unbleached ecru wool crossed with warm oat chalk.',
    hex: '#C9C0B1',
    accent: '#E7DFD1',
    checkLight: '#DDD5C7',
    checkDark: '#877E70',
    glow: 'rgba(218, 208, 190, 0.22)',
    dyeNote: 'Zero-bleach raw lanolin-washed natural fleece',
    remaining: 4,
    stillPath: 'hoodies/05-bone.jpg',
    patchPath: 'patches/05-bone-patch.jpg',
    videoPath: 'hoodies/05-bone.mp4'
  }
];

export const WEAVE_HOTSPOTS = [
  {
    id: 'gsm',
    x: 28,
    y: 36,
    label: '620 GSM Heavyweight Wool',
    metric: '620 g/m² · 3-Ply Twisted',
    desc: 'Coarse plain-weave virgin wool spun thick enough to hold sculptural hood volume without synthetic stiffeners.'
  },
  {
    id: 'tartan',
    x: 56,
    y: 52,
    label: 'Tonal Tartan Overcheck',
    metric: '18 × 18 Thread Pitch',
    desc: 'Subtle low-contrast warp and weft intersections engineered to emerge only when raking studio light catches the fibers.'
  },
  {
    id: 'seam',
    x: 74,
    y: 30,
    label: 'Double-Linked Drop Shoulder',
    metric: 'Zero-Bulk Flat Join',
    desc: 'Hand-linked shoulder tension distributes the garment weight evenly so sleeves hang with a relaxed architectural bend.'
  },
  {
    id: 'edge',
    x: 42,
    y: 74,
    label: 'Self-Terminating Rib Hem',
    metric: '2×2 Tubular Knit',
    desc: 'Every advancing yarn edge terminates into a dense tubular rib with zero cut-and-sew offcuts.'
  }
];

export const LOOM_SPECS = [
  { key: 'FABRIC WEIGHT', value: '620 GSM Heavyweight' },
  { key: 'FIBER CONTENT', value: '100% Virgin Highland Wool' },
  { key: 'WEAVE STRUCTURE', value: 'Coarse Plain-Weave Tartan' },
  { key: 'LOOM GAUGE', value: '5-Gauge Whole-Garment' },
  { key: 'TWIST ANGLE', value: '32° Z-Twist 3-Ply' },
  { key: 'ORIGIN MILL', value: 'Hawick / Biella Atelier' }
];

export const DOSSIER_TABS = [
  {
    id: 'provenance',
    title: 'Material Provenance',
    eyebrow: '01 · ORIGIN',
    heading: 'Spun from single-clip highland fleece, dyed in small mineral vats.',
    body: 'Every yarn lot is traceable to a single seasonal shearing. We leave micro-traces of natural lanolin intact during washing so the coarse wool fibers resist light rain, soften with every wear, and retain their unmistakable dry matte halo.',
    bullets: [
      'Traceable non-mulesed Scottish & Piedmontese wool clips',
      'Small-batch kettle dyeing — no two runs share identical depth',
      'Zero polyester, zero acrylic, zero chemical anti-pill coating'
    ]
  },
  {
    id: 'care',
    title: 'Garment Care & Brushing',
    eyebrow: '02 · LONGEVITY',
    heading: 'Air it out. Brush along the warp. Wash rarely.',
    body: 'Heavyweight virgin wool is naturally antimicrobial and self-refreshing. Hang on a wide cedar hanger overnight after wear to release creases. Each order ships with a boar-bristle atelier garment brush.',
    bullets: [
      'Steam lightly from inside-out to revive sculptural drape',
      'Cold hand-wash with lanolin wool wash once per season max',
      'Dry flat on a towel away from direct heat; never tumble dry'
    ]
  },
  {
    id: 'batch',
    title: 'Numbered Batch Guarantee',
    eyebrow: '03 · ARCHIVE',
    heading: 'Every hoodie carries an individually woven Loom Batch Serial.',
    body: 'Each colorway is woven in micro-runs of 50 pieces before the loom is re-threaded for the next dye lot. Your garment includes a lifetime free re-linking and mend service at our atelier.',
    bullets: [
      'Woven cotton-tape serial sewn inside the left hem',
      'Lifetime complimentary seam re-linking & yarn darning',
      'Priority access to archive dye lots for existing owners'
    ]
  },
  {
    id: 'shipping',
    title: 'Shipping & Returns',
    eyebrow: '04 · DISPATCH',
    heading: 'Dispatched in reusable raw-canvas garment envelopes.',
    body: 'Complimentary express courier shipping worldwide on all orders. Unworn pieces with intact loom seal may be returned or exchanged for another yarn or size within 30 days.',
    bullets: [
      '2–4 business day worldwide DHL Express delivery',
      'Duties & taxes calculated transparently at checkout',
      '30-day complimentary size or yarn exchange'
    ]
  }
];

export const SIZE_SPECS = {
  S: { chest: 122, length: 68, shoulder: 57, sleeve: 60, heightRange: [158, 173] },
  M: { chest: 128, length: 71, shoulder: 60, sleeve: 62, heightRange: [170, 182] },
  L: { chest: 134, length: 74, shoulder: 63, sleeve: 64, heightRange: [179, 190] },
  XL: { chest: 140, length: 77, shoulder: 66, sleeve: 66, heightRange: [187, 202] }
};
