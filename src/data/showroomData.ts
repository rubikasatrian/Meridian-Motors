export type PaintId = 'obsidian' | 'champagne' | 'alpine' | 'forest';

export interface PaintFinish {
  id: PaintId;
  name: string;
  finishType: string;
  swatchHex: string;
  swatchRingHex: string;
  priceDelta: number;
  imageFilter: string;
  overlayGradient: string;
  overlayBlend: 'color' | 'soft-light' | 'screen' | 'multiply';
  overlayOpacity: number;
  floorGlowColor: string;
}

export interface VehicleModel {
  id: string;
  shortName: string;
  name: string;
  category: string;
  year: string;
  tagline: string;
  basePrice: number;
  leaseResidualRatio: number;
  defaultApr: number;
  leaseMoneyFactor: number;
  image: string;
  powertrain: string;
  telemetry: {
    horsepower: string;
    torque: string;
    range: string;
    clearance: string;
    cabinRating: string;
    cargo: string;
  };
  scores: {
    comfort: number;
    offRoad: number;
    technology: number;
    touring: number;
  };
  highlights: string[];
}

export interface AdCampaign {
  id: string;
  partner: string;
  category: string;
  title: string;
  subtitle: string;
  offerHeadline: string;
  terms: string;
  ctaLabel: string;
  expiresInHours: number;
  image?: string;
  imagePosition?: string;
  imageGrade?: string;
  spanClass: string;
  vehicleInterest: string;
  theme: 'photo-hero' | 'photo-card' | 'architectural';
}

export interface CommercialVideo {
  id: string;
  reelLabel: string;
  title: string;
  directorNote: string;
  durationLabel: string;
  campaignTag: string;
  defaultSrc: string;
  poster: string;
  vehicleInterest: string;
}

export interface GalleryImage {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  category: string;
  src: string;
  vehicleInterest: string;
}

export const SHOWROOM_ASSETS = {
  heroOffroader: '/src/assets/images/hero_luxury_offroader_1798059107936.jpg',
  ruggedSuv: '/src/assets/images/vehicle_rugged_suv_1798059108418.jpg',
  flagshipSuv: '/src/assets/images/vehicle_flagship_suv_1798059109760.jpg',
  executiveGt: '/src/assets/images/vehicle_executive_gt_1798059108194.jpg',
  hybridCrossover: '/src/assets/images/vehicle_hybrid_crossover_1798059109427.jpg',
  expeditionBanner: '/src/assets/images/campaign_expedition_banner_1798059110784.jpg',
} as const;

export const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'obsidian',
    name: 'Obsidian Black',
    finishType: 'Deep Metallic Clearcoat',
    swatchHex: '#12151C',
    swatchRingHex: '#4A5264',
    priceDelta: 0,
    imageFilter: 'contrast(1.06) brightness(0.94) saturate(0.85)',
    overlayGradient:
      'radial-gradient(ellipse 68% 62% at 50% 54%, rgba(28, 34, 48, 0.25) 0%, transparent 72%)',
    overlayBlend: 'soft-light',
    overlayOpacity: 0.45,
    floorGlowColor: 'rgba(180, 195, 220, 0.14)',
  },
  {
    id: 'champagne',
    name: 'Champagne Gold',
    finishType: 'Satin Liquid Metallic',
    swatchHex: '#C5A03F',
    swatchRingHex: '#E5C65C',
    priceDelta: 2400,
    imageFilter: 'sepia(0.36) saturate(1.18) brightness(1.05) contrast(1.04)',
    overlayGradient:
      'radial-gradient(ellipse 64% 56% at 48% 50%, rgba(212, 175, 55, 0.42) 0%, rgba(168, 132, 42, 0.16) 48%, transparent 78%)',
    overlayBlend: 'color',
    overlayOpacity: 0.72,
    floorGlowColor: 'rgba(212, 175, 55, 0.28)',
  },
  {
    id: 'alpine',
    name: 'Alpine White',
    finishType: 'Pearlescent Multi-Coat',
    swatchHex: '#E4E7EC',
    swatchRingHex: '#FFFFFF',
    priceDelta: 1800,
    imageFilter: 'brightness(1.26) contrast(0.96) saturate(0.28)',
    overlayGradient:
      'radial-gradient(ellipse 60% 52% at 48% 48%, rgba(242, 246, 255, 0.46) 0%, rgba(215, 224, 238, 0.18) 46%, transparent 76%)',
    overlayBlend: 'screen',
    overlayOpacity: 0.58,
    floorGlowColor: 'rgba(232, 238, 248, 0.24)',
  },
  {
    id: 'forest',
    name: 'Forest Matte',
    finishType: 'Low-Sheen Expedition Finish',
    swatchHex: '#233B31',
    swatchRingHex: '#4E7A66',
    priceDelta: 3200,
    imageFilter: 'hue-rotate(102deg) saturate(0.78) brightness(0.96) contrast(1.08)',
    overlayGradient:
      'radial-gradient(ellipse 64% 58% at 49% 52%, rgba(42, 92, 68, 0.55) 0%, rgba(24, 52, 40, 0.25) 50%, transparent 78%)',
    overlayBlend: 'color',
    overlayOpacity: 0.78,
    floorGlowColor: 'rgba(68, 128, 96, 0.26)',
  },
];

export const VEHICLES: VehicleModel[] = [
  {
    id: 'rugged-suv',
    shortName: 'Rugged Off-Road SUV',
    name: 'Monolith G-400 Trail',
    category: 'Rugged Luxury Off-Roader',
    year: '2027',
    tagline:
      'Body-on-frame architecture with triple locking differentials, portal-grade geometry, and whisper-quiet hand-stitched aniline leather.',
    basePrice: 138500,
    leaseResidualRatio: 0.62,
    defaultApr: 4.9,
    leaseMoneyFactor: 0.00215,
    image: SHOWROOM_ASSETS.ruggedSuv,
    powertrain: '4.0L Twin-Turbo V8 Mild-Hybrid',
    telemetry: {
      horsepower: '577 hp',
      torque: '627 lb-ft',
      range: '540 mi',
      clearance: '10.6 in',
      cabinRating: '58 dBA',
      cargo: '68.6 cu ft',
    },
    scores: {
      comfort: 88,
      offRoad: 98,
      technology: 91,
      touring: 84,
    },
    highlights: [
      'Triple electro-mechanical differential locks',
      'Adaptive air-hydraulic expedition suspension',
      'Double-laminated acoustic alpine glazing',
    ],
  },
  {
    id: 'flagship-suv',
    shortName: 'Flagship Luxury SUV',
    name: 'Sovereign LWB Reserve',
    category: 'Flagship Full-Size SUV',
    year: '2027',
    tagline:
      'Unrivaled executive sanctuary across three continents with rear-axle steering, executive lounge seating, and silent hybrid torque.',
    basePrice: 152900,
    leaseResidualRatio: 0.59,
    defaultApr: 3.9,
    leaseMoneyFactor: 0.00192,
    image: SHOWROOM_ASSETS.flagshipSuv,
    powertrain: '4.4L Plug-In Hybrid V8',
    telemetry: {
      horsepower: '523 hp',
      torque: '553 lb-ft',
      range: '610 mi',
      clearance: '9.8 in',
      cabinRating: '54 dBA',
      cargo: '76.2 cu ft',
    },
    scores: {
      comfort: 99,
      offRoad: 86,
      technology: 96,
      touring: 95,
    },
    highlights: [
      'Active noise-cancelling 35-speaker reference audio',
      'Rear executive reclining suite with deployable table',
      'Predictive road-scanning dual-chamber air suspension',
    ],
  },
  {
    id: 'executive-gt',
    shortName: 'Executive Grand Tourer',
    name: 'Aurelia S-580 Salon',
    category: 'Executive Flagship Sedan',
    year: '2027',
    tagline:
      'Engineered strictly for transcontinental serenity rather than lap times—combining effortless inline-six hybrid composure with handcrafted cabin craft.',
    basePrice: 118400,
    leaseResidualRatio: 0.55,
    defaultApr: 0.0,
    leaseMoneyFactor: 0.00168,
    image: SHOWROOM_ASSETS.executiveGt,
    powertrain: '3.0L Inline-6 Turbo Hybrid',
    telemetry: {
      horsepower: '496 hp',
      torque: '516 lb-ft',
      range: '680 mi',
      clearance: '6.1 in',
      cabinRating: '51 dBA',
      cargo: '18.4 cu ft',
    },
    scores: {
      comfort: 97,
      offRoad: 42,
      technology: 97,
      touring: 99,
    },
    highlights: [
      'Industry-benchmark 51 dBA cabin acoustic rating at 70 mph',
      '4.5-degree rear-wheel steering for tight urban poise',
      'Heated open-pore walnut armrests and infrared comfort panels',
    ],
  },
  {
    id: 'hybrid-crossover',
    shortName: 'Modern Hybrid Crossover',
    name: 'Stratos H-350 Alpine',
    category: 'Hybrid Luxury Crossover',
    year: '2027',
    tagline:
      'Daily urban poise fused with confident all-weather grip, fast-charging EV commuter range, and minimalist Scandinavian-inspired ergonomics.',
    basePrice: 74900,
    leaseResidualRatio: 0.61,
    defaultApr: 2.9,
    leaseMoneyFactor: 0.00155,
    image: SHOWROOM_ASSETS.hybridCrossover,
    powertrain: '2.5L Dual-Motor AWD Plug-In Hybrid',
    telemetry: {
      horsepower: '366 hp',
      torque: '412 lb-ft',
      range: '590 mi',
      clearance: '8.4 in',
      cabinRating: '56 dBA',
      cargo: '59.0 cu ft',
    },
    scores: {
      comfort: 90,
      offRoad: 74,
      technology: 94,
      touring: 92,
    },
    highlights: [
      '52 miles pure-electric zero-emission daily range',
      'Torque-vectoring all-wheel drive with snow & gravel modes',
      'Panoramic electrochromic tint glass roof',
    ],
  },
];

export const AD_CAMPAIGNS: AdCampaign[] = [
  {
    id: 'winter-apr',
    partner: 'Meridian Financial Services',
    category: 'Winter Fleet Allocation',
    title: '0% APR Financing on Executive Grand Tourers',
    subtitle:
      'Zero interest across 60 months on remaining 2027 salon builds, plus complimentary enclosed white-glove delivery nationwide.',
    offerHeadline: '0.0% APR / 60 mo',
    terms: 'Tier-1 approval · Ends with winter allocation',
    ctaLabel: 'Claim Financing Offer',
    expiresInHours: 46,
    image: SHOWROOM_ASSETS.executiveGt,
    imagePosition: 'center 56%',
    imageGrade: 'contrast(1.06) brightness(0.84)',
    spanClass: 'md:col-span-2 lg:col-span-7',
    vehicleInterest: 'Aurelia S-580 Salon',
    theme: 'photo-hero',
  },
  {
    id: 'vip-lease',
    partner: 'Geneva Private Leasing',
    category: 'Corporate Fleet Program',
    title: 'VIP Executive Lease Privilege',
    subtitle:
      'Flexible 36-month allocations with first payment waived and dedicated airport valet swap on Sovereign LWB models.',
    offerHeadline: '$1,499 / mo',
    terms: '36 mo · $8,500 due at signing · 12k mi/yr',
    ctaLabel: 'Reserve Lease Terms',
    expiresInHours: 118,
    image: SHOWROOM_ASSETS.flagshipSuv,
    imagePosition: 'center 52%',
    imageGrade: 'contrast(1.05) brightness(0.82)',
    spanClass: 'md:col-span-1 lg:col-span-5',
    vehicleInterest: 'Sovereign LWB Reserve',
    theme: 'photo-card',
  },
  {
    id: 'trade-in-bonus',
    partner: 'Pacific Coast Motor House',
    category: 'Equity Appreciation',
    title: 'Up to $12,000 Heritage Trade-In Bonus',
    subtitle:
      'Bring any qualifying luxury SUV or grand tourer to unlock guaranteed wholesale valuation plus winter bonus credit toward a Monolith G-400 Trail.',
    offerHeadline: '+$12,000 Credit',
    terms: 'Appraisal valid 14 days · Instant equity check',
    ctaLabel: 'Request Appraisal',
    expiresInHours: 71,
    image: SHOWROOM_ASSETS.ruggedSuv,
    imagePosition: 'center 54%',
    imageGrade: 'contrast(1.08) brightness(0.86)',
    spanClass: 'md:col-span-1 lg:col-span-5',
    vehicleInterest: 'Monolith G-400 Trail',
    theme: 'photo-card',
  },
  {
    id: 'alpine-hybrid-drop',
    partner: 'Nordic Mobility Partners',
    category: 'Limited Allocation Drop',
    title: 'Alpine Edition Hybrid Crossover',
    subtitle:
      'Twenty-four serialized builds outfitted with heated acoustic glass, forged satin-silver wheels, and complimentary Level 2 home charger installation.',
    offerHeadline: '24 Units Reserved',
    terms: 'Deliveries begin next month · $1,000 refundable hold',
    ctaLabel: 'Lock Build Slot',
    expiresInHours: 29,
    image: SHOWROOM_ASSETS.hybridCrossover,
    imagePosition: 'center 56%',
    imageGrade: 'contrast(1.05) brightness(0.84)',
    spanClass: 'md:col-span-2 lg:col-span-7',
    vehicleInterest: 'Stratos H-350 Alpine',
    theme: 'photo-hero',
  },
];

export const COMMERCIAL_VIDEOS: CommercialVideo[] = [
  {
    id: 'reel-expedition',
    reelLabel: 'Commercial Spotlight 01',
    title: 'Built Beyond Pavement — The Winter Ridge Film',
    directorNote:
      'Captured across wet basalt passes at twilight, highlighting low-end mild-hybrid torque and whisper-quiet laminated glass at altitude.',
    durationLabel: '0:42 Cut',
    campaignTag: 'Global Brand Film · Monolith G-400 Trail',
    defaultSrc: 'https://files.catbox.moe/gjvikr.mp4',
    poster: SHOWROOM_ASSETS.heroOffroader,
    vehicleInterest: 'Monolith G-400 Trail',
  },
  {
    id: 'reel-grand-tour',
    reelLabel: 'Commercial Spotlight 02',
    title: 'Quiet Authority — Coastline to Penthouse',
    directorNote:
      'An intimate dusk study of air-suspension poise, adaptive matrix lighting, and uninterrupted grand touring serenity.',
    durationLabel: '0:38 Cut',
    campaignTag: 'Executive Campaign · Sovereign LWB & Aurelia',
    defaultSrc: 'https://files.catbox.moe/2coof6.mp4',
    poster: SHOWROOM_ASSETS.expeditionBanner,
    vehicleInterest: 'Sovereign LWB Reserve',
  },
  {
    id: 'reel-alpine-feature',
    reelLabel: 'Commercial Spotlight 03',
    title: 'Unbroken Presence — All-Season Feature Cut',
    directorNote:
      'An extended showroom reel showcasing exterior stance, bespoke lighting geometry, and composed road presence in low light.',
    durationLabel: 'Feature Cut',
    campaignTag: 'Featured Spotlight · Meridian Collection',
    defaultSrc: 'https://files.catbox.moe/fqm48q.mp4',
    poster: 'https://files.catbox.moe/3bvk8p.jpeg',
    vehicleInterest: 'Monolith G-400 Trail',
  },
  {
    id: 'reel-atelier-edition',
    reelLabel: 'Commercial Spotlight 04',
    title: 'Precision & Poise — Twilight Studio Reel',
    directorNote:
      'A close-focus visual study highlighting cabin quietness, metallic surface depth, and effortless touring composure.',
    durationLabel: 'Feature Cut',
    campaignTag: 'Featured Spotlight · Executive Collection',
    defaultSrc: 'https://files.catbox.moe/cdgep3.mp4',
    poster: SHOWROOM_ASSETS.flagshipSuv,
    vehicleInterest: 'Sovereign LWB Reserve',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gallery-01',
    indexLabel: 'Plate 01',
    title: 'Sculpted Exterior Study',
    caption:
      'Signature lighting lines, tailored bodywork proportions, and dark metallic reflections captured in showroom lighting.',
    category: 'Campaign Still',
    src: 'https://files.catbox.moe/bhpi10.jpeg',
    vehicleInterest: 'Sovereign LWB Reserve',
  },
  {
    id: 'gallery-02',
    indexLabel: 'Plate 02',
    title: 'Commanding Stance & Detail',
    caption:
      'Precision-finished exterior trim and composed all-season presence tailored for executive arrival.',
    category: 'Editorial Frame',
    src: 'https://files.catbox.moe/yrnb6k.jpeg',
    vehicleInterest: 'Aurelia S-580 Salon',
  },
  {
    id: 'gallery-03',
    indexLabel: 'Plate 03',
    title: 'Spotlight Feature Frame',
    caption:
      'Still frame from Commercial Spotlight 03 highlighting silhouette balance and evening surface sheen.',
    category: 'Film Still',
    src: 'https://files.catbox.moe/3bvk8p.jpeg',
    vehicleInterest: 'Monolith G-400 Trail',
  },
];
