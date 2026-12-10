// VivaChek Ghana — demo catalogue.
//
// PRICE SOURCING (verified December 2026, Ghana-facing stores):
// - Ino meter GH₵250 — Ololo Express, Accra (ololoexpress.com)
// - Eco meter GH₵230 — Scab Pharmacy, Ghana (scabpharmacy.com)
// - Smart Bluetooth kit GH₵618 and Talking kit GH₵623 — Ubuy Ghana
//   (ubuy.com.gh; imported listings, manufacturer VivaChek Biotech)
// - Strips and lancets: no Ghana retail price could be verified —
//   "Price on enquiry". Never invent a price.
// All prices are SAMPLE demo prices. Confirm real prices before launch.

export type Product = {
  id: string;
  name: string;
  short: string;
  price: number | null; // null = price on enquiry
  compareAt?: number | null;
  badge?: string;
  category: 'Meters' | 'Test strips' | 'Lancets' | 'Kits';
  stock: number;
  rating: number | null; // null = no rating shown (no invented ratings)
  blurb: string;
  features: string[];
  inBox: string[];
  howTo: string[];
  faqs: { q: string; a: string }[];
  accent: string; // art colour for the meter illustration
  source: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'ino-meter',
    name: 'VivaChek Ino Blood Glucose Meter',
    short: 'Ino Meter — starter kit',
    price: 250,
    compareAt: 300,
    badge: 'Best seller',
    category: 'Meters',
    stock: 42,
    rating: null,
    blurb:
      'The everyday meter for home testing. Result in 5 seconds from a tiny 0.5 µL blood sample, with 900-result memory and no coding needed.',
    features: [
      '5-second result, 0.5 µL sample',
      '900 results stored with date and time',
      'No coding — strip in, test, done',
      'Large LCD, easy to read',
      'Uses VivaChek Ino test strips',
    ],
    inBox: [
      'VivaChek Ino blood glucose meter',
      '10 VivaChek Ino test strips',
      'Lancing device',
      '10 disposable lancets',
      'Batteries',
      'User manual',
    ],
    howTo: [
      'Wash and dry your hands.',
      'Insert a VivaChek Ino test strip into the meter.',
      'Prick the side of your fingertip with the lancing device.',
      'Touch the blood drop to the edge of the strip.',
      'Read your result in about 5 seconds.',
    ],
    faqs: [
      {
        q: 'Which strips does the Ino meter use?',
        a: 'VivaChek Ino blood glucose test strips only. Other brands’ strips will not work with this meter.',
      },
      {
        q: 'How big is the blood sample?',
        a: 'About 0.5 microlitres — a very small drop from the side of the fingertip.',
      },
      {
        q: 'Does it need coding?',
        a: 'No. The Ino meter is no-coding: insert the strip and test.',
      },
    ],
    accent: '#6EB92B',
    source: 'Sample price GH₵250 — Ololo Express, Accra (Dec 2026)',
  },
  {
    id: 'eco-meter',
    name: 'VivaChek Eco Blood Glucose Meter (VGM02)',
    short: 'Eco Meter — starter kit',
    price: 230,
    compareAt: null,
    category: 'Meters',
    stock: 35,
    rating: null,
    blurb:
      'A light, simple meter for everyday checks. The Eco measures glucose in fresh capillary whole blood and comes ready to test out of the box.',
    features: [
      'Lightweight — 39 g with batteries',
      'Simple one-button operation',
      'Ready to test — strips and lancets included',
      'Uses VivaChek Eco test strips',
    ],
    inBox: [
      'VivaChek Eco blood glucose meter (VGM02)',
      '10 test strips',
      '10 lancets',
      'Lancing device',
    ],
    howTo: [
      'Wash and dry your hands.',
      'Insert a VivaChek Eco test strip into the meter.',
      'Prick the side of your fingertip with the lancing device.',
      'Touch the blood drop to the edge of the strip.',
      'Read your result and record it.',
    ],
    faqs: [
      {
        q: 'What comes in the box?',
        a: 'The Eco meter, 10 test strips, 10 lancets and a lancing device — everything needed for the first tests.',
      },
      {
        q: 'Is the Eco meter good for daily use?',
        a: 'Yes. It is designed for regular home monitoring of blood glucose.',
      },
    ],
    accent: '#4A9E2B',
    source: 'Sample price GH₵230 — Scab Pharmacy, Ghana (Dec 2026)',
  },
  {
    id: 'smart-kit',
    name: 'VivaGuard Smart Bluetooth Kit',
    short: 'Smart kit — meter + 100 strips + 100 lancets',
    price: 618,
    compareAt: 916,
    badge: 'Bluetooth',
    category: 'Kits',
    stock: 18,
    rating: null,
    blurb:
      'The connected kit: rechargeable meter with Bluetooth, a free app to track readings, diet and medication in one chart, plus 100 strips and 100 lancets.',
    features: [
      'Bluetooth — syncs readings to the VivaGuard app',
      'Rechargeable battery, backlit display',
      '100 test strips and 100 lancets included',
      'No coding, portable with travel case',
      'FDA-cleared',
    ],
    inBox: [
      'Smart blood glucose meter',
      '100 test strips',
      '100 30G lancets',
      'Lancing device',
      'Carrying case',
      'Charging cable',
    ],
    howTo: [
      'Charge the meter and pair it with the VivaGuard app.',
      'Wash and dry your hands.',
      'Insert a test strip and prick your fingertip.',
      'Touch the blood drop to the strip edge.',
      'Your result appears on the meter and in the app.',
    ],
    faqs: [
      {
        q: 'Do I need the app to use the meter?',
        a: 'No. The meter works on its own. The app adds tracking and charts for diet, medication and readings.',
      },
      {
        q: 'How many strips come with the kit?',
        a: '100 test strips and 100 lancets — enough for about three months of once-a-day testing.',
      },
    ],
    accent: '#2E7D9E',
    source: 'Sample price GH₵618 — Ubuy Ghana listing (Dec 2026)',
  },
  {
    id: 'talking-kit',
    name: 'VivaGuard Talking Monitor Kit (VGM26)',
    short: 'Talking kit — voice guidance + 100 strips',
    price: 623,
    compareAt: null,
    badge: 'Voice guidance',
    category: 'Kits',
    stock: 12,
    rating: null,
    blurb:
      'A talking meter with voice guidance — ideal for seniors and anyone with poor vision. Large display, 1,000-result memory, 5-second tests, with 100 strips and 100 lancets.',
    features: [
      'Voice guidance for every step',
      'Large display, 1,000-result memory',
      '5-second test, no coding',
      '100 test strips and 100 30G lancets included',
      'FDA-cleared',
    ],
    inBox: [
      'Talking blood glucose meter',
      '100 test strips',
      '100 30G lancets',
      'Lancing device',
      'Travel case',
      '2 AAA batteries',
    ],
    howTo: [
      'Switch the meter on and listen to the voice prompts.',
      'Insert a test strip when prompted.',
      'Prick the side of your fingertip.',
      'Touch the blood drop to the strip edge.',
      'The meter speaks your result out loud.',
    ],
    faqs: [
      {
        q: 'Who is the talking meter for?',
        a: 'Anyone who prefers spoken instructions — especially seniors and people with poor vision.',
      },
      {
        q: 'Does it store results?',
        a: 'Yes — 1,000 results with date and time.',
      },
    ],
    accent: '#7A5AA8',
    source: 'Sample price GH₵623 — Ubuy Ghana listing (Dec 2026)',
  },
  {
    id: 'ino-strips-50',
    name: 'VivaChek Ino Test Strips — 50',
    short: 'Ino strips, pack of 50',
    price: null,
    category: 'Test strips',
    stock: 60,
    rating: null,
    blurb:
      'Original VivaChek Ino test strips for the Ino meter. For self-testing and professional use. Always check the expiry date and store in a cool, dry place.',
    features: [
      'For VivaChek Ino meters only',
      'Accurate results in about 5 seconds',
      'Small sample — about 0.5 µL',
      'Individually packed options available',
    ],
    inBox: ['50 VivaChek Ino test strips'],
    howTo: [
      'Check the expiry date before use.',
      'Insert one strip into the meter.',
      'Apply a small blood drop to the strip edge.',
      'Read your result in about 5 seconds.',
    ],
    faqs: [
      {
        q: 'Which meter do these strips fit?',
        a: 'VivaChek Ino meters only. Do not use them with Eco or other brands’ meters.',
      },
      {
        q: 'How should I store test strips?',
        a: 'In a cool, dry place, in their original container, away from heat and moisture.',
      },
    ],
    accent: '#6EB92B',
    source: 'Price on enquiry — no Ghana retail price verified (Dec 2026)',
  },
  {
    id: 'lancets-100',
    name: 'VivaChek Lancets — 100',
    short: 'Sterile lancets, box of 100',
    price: null,
    category: 'Lancets',
    stock: 80,
    rating: null,
    blurb:
      'Sterile single-use lancets for the lancing device. Use a fresh lancet for every test — never share lancets.',
    features: [
      'Sterile, single-use',
      'Fits the VivaChek lancing device',
      'Fine gauge for a gentler prick',
    ],
    inBox: ['100 sterile lancets'],
    howTo: [
      'Load a fresh lancet into the lancing device.',
      'Set the depth and prick the side of your fingertip.',
      'Dispose of the used lancet safely after one use.',
    ],
    faqs: [
      {
        q: 'Can I reuse a lancet?',
        a: 'No. Lancets are single-use. Reusing them is painful and risks infection.',
      },
    ],
    accent: '#8A8D91',
    source: 'Price on enquiry — no Ghana retail price verified (Dec 2026)',
  },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

export const fmt = (n: number) => `GH₵${n.toLocaleString('en-GH')}`;

export type Order = {
  id: string;
  customer: string;
  phone: string;
  city: string;
  items: { id: string; name: string; qty: number; price: number | null }[];
  total: number;
  payment: string;
  status: 'New' | 'Processing' | 'Delivered';
  date: string;
};

export const SEED_ORDERS: Order[] = [
  {
    id: 'VC-2026-0001',
    customer: 'Ama Serwaa',
    phone: '+233 24 000 0001',
    city: 'Accra',
    items: [{ id: 'ino-meter', name: 'VivaChek Ino Blood Glucose Meter', qty: 1, price: 250 }],
    total: 250,
    payment: 'MTN Mobile Money',
    status: 'Delivered',
    date: '2026-12-08',
  },
  {
    id: 'VC-2026-0002',
    customer: 'Kwame Mensah',
    phone: '+233 20 000 0002',
    city: 'Kumasi',
    items: [
      { id: 'eco-meter', name: 'VivaChek Eco Blood Glucose Meter (VGM02)', qty: 1, price: 230 },
      { id: 'ino-strips-50', name: 'VivaChek Ino Test Strips — 50', qty: 2, price: null },
    ],
    total: 230,
    payment: 'Card',
    status: 'Processing',
    date: '2026-12-09',
  },
  {
    id: 'VC-2026-0003',
    customer: 'Efua Boateng',
    phone: '+233 55 000 0003',
    city: 'Tema',
    items: [{ id: 'smart-kit', name: 'VivaGuard Smart Bluetooth Kit', qty: 1, price: 618 }],
    total: 618,
    payment: 'Cash on delivery',
    status: 'New',
    date: '2026-12-10',
  },
];

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  message: string;
  date: string;
};

export const SEED_ENQUIRIES: Enquiry[] = [
  {
    id: 'ENQ-001',
    name: 'Yaw Owusu',
    phone: '+233 27 000 0004',
    message: 'Do you deliver to Takoradi? How long does delivery take?',
    date: '2026-12-09',
  },
];
