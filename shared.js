const BOB_STORAGE = {
  bookings: 'bob_web_bookings_v1',
  workers: 'bob_web_workers_v1',
  config: 'bob_web_config_v1',
  theme: 'bob_web_theme_v1',
  auth: 'bob_web_auth_v1',
};

const BOB_CATEGORIES = [
  { id: 'masonry', name: 'Masonry & Bricks', division: 'construction' },
  { id: 'waterproofing', name: 'Waterproofing', division: 'construction' },
  { id: 'tiling', name: 'Tiling & Marble', division: 'construction' },
  { id: 'renovation', name: 'Full Renovation', division: 'construction' },
  { id: 'ac_appliance', name: 'AC & Appliance', division: 'home' },
  { id: 'cleaning', name: 'Home Cleaning', division: 'home' },
  { id: 'salon', name: 'Salon & Spa', division: 'home' },
  { id: 'electrician', name: 'Electrician', division: 'home' },
  { id: 'plumber', name: 'Plumber', division: 'home' },
  { id: 'carpenter', name: 'Carpenter', division: 'home' },
  { id: 'pest', name: 'Pest Control', division: 'home' },
  { id: 'painting', name: 'Painting', division: 'home' },
];

const BOB_SERVICES = [
  {
    id: 'masonry_wall_repair',
    categoryId: 'masonry',
    title: 'Brick Wall Patch & Cement Plastering (25 sq.ft)',
    subtitle: 'Trained mason + helper for wall cracks, door framing & mortar',
    priceInr: 1199,
    originalPriceInr: 1499,
    durationMinutes: 150,
    rating: 4.89,
    warrantyDays: 90,
    bestSeller: true,
    included: [
      'Skilled mason visit with plumb, level & plastering tools',
      'Crack hacking, curing prep & smooth cement finish',
      '90-day Brick on Brick structural finish warranty',
    ],
    rateCard: [
      { item: 'Red Clay Brick (per unit)', price: '₹9' },
      { item: 'OPC/PPC Cement (50kg bag)', price: '₹410' },
      { item: 'Extra Mason Helper (half-day)', price: '₹450' },
    ],
  },
  {
    id: 'waterproof_terrace',
    categoryId: 'waterproofing',
    title: 'Terrace & Bathroom Seepage Waterproofing',
    subtitle: '2-coat elastomeric polymer seal + crack inspection (100 sq.ft)',
    priceInr: 1899,
    originalPriceInr: 2499,
    durationMinutes: 180,
    rating: 4.87,
    warrantyDays: 365,
    bestSeller: true,
    included: [
      'Moisture meter & seepage source diagnosis',
      'V-groove crack opening & polymer mortar sealing',
      '1-year Brick on Brick leak-free warranty',
    ],
    rateCard: [
      { item: 'Additional Terrace Area (per sq.ft)', price: '₹28' },
      { item: 'Polymer Chemical (per litre)', price: '₹390' },
    ],
  },
  {
    id: 'tiling_regrout',
    categoryId: 'tiling',
    title: 'Broken Floor/Wall Tile Replacement (Up to 4 Tiles)',
    subtitle: 'Precision diamond cutting, adhesive bedding & epoxy grout',
    priceInr: 899,
    originalPriceInr: 1199,
    durationMinutes: 120,
    rating: 4.84,
    warrantyDays: 90,
    included: [
      'Dust-controlled removal of damaged tiles',
      'High-bond adhesive leveling & stain-free grouting',
    ],
    rateCard: [{ item: 'Tile Adhesive (20kg bag)', price: '₹480' }],
  },
  {
    id: 'reno_site_consult',
    categoryId: 'renovation',
    title: 'Site Measurement, BOQ & Renovation Blueprint',
    subtitle: 'Civil engineer site visit with itemized cost & timeline',
    priceInr: 299,
    originalPriceInr: 599,
    durationMinutes: 60,
    rating: 4.92,
    warrantyDays: 30,
    included: [
      'Laser room measurement & structural inspection',
      '100% fee adjusted when renovation is booked with BOB',
    ],
    rateCard: [],
  },
  {
    id: 'ac_foam_jet',
    categoryId: 'ac_appliance',
    title: 'Foam-Jet Split AC Service',
    subtitle: 'Deep indoor coil wash, outdoor condenser rinse & drain flush',
    priceInr: 599,
    originalPriceInr: 799,
    durationMinutes: 45,
    rating: 4.86,
    warrantyDays: 30,
    bestSeller: true,
    included: [
      'Foam spray & high-pressure jet wash',
      'Drain pipe flush & cooling check',
      '30-day Brick on Brick service warranty',
    ],
    rateCard: [
      { item: 'AC Capacitor (50 MFD)', price: '₹450' },
      { item: 'PCB Repair / Relay', price: '₹1,250' },
    ],
  },
  {
    id: 'bath_deep_clean',
    categoryId: 'cleaning',
    title: 'Intense Bathroom Cleaning (2 Bathrooms)',
    subtitle: 'Hard-water stain removal, tile scrubbing & sanitization',
    priceInr: 899,
    originalPriceInr: 1198,
    durationMinutes: 110,
    rating: 4.89,
    warrantyDays: 7,
    bestSeller: true,
    included: [
      'Machine scrubbing for tiles & grout',
      'Hospital-grade disinfectant finish',
    ],
    rateCard: [],
  },
  {
    id: 'salon_haircut',
    categoryId: 'salon',
    title: "Men's Haircut + Beard Grooming",
    subtitle: 'Stylist visit with sanitized kit & disposable cape',
    priceInr: 399,
    originalPriceInr: 549,
    durationMinutes: 45,
    rating: 4.91,
    warrantyDays: 3,
    bestSeller: true,
    included: [
      'Precision haircut & beard line-up',
      '100% single-use blade & full cleanup',
    ],
    rateCard: [],
  },
  {
    id: 'elec_fan_install',
    categoryId: 'electrician',
    title: 'Ceiling Fan & Switchboard Repair',
    subtitle: 'Installation, regulator replacement or wiring fix',
    priceInr: 199,
    originalPriceInr: 299,
    durationMinutes: 35,
    rating: 4.82,
    warrantyDays: 30,
    included: ['Safety isolation & up to 2 switch/fan fixes'],
    rateCard: [{ item: 'Modular 6A Switch', price: '₹95' }],
  },
  {
    id: 'plumber_tap_fix',
    categoryId: 'plumber',
    title: 'Tap, Mixer & Jet Spray Repair',
    subtitle: 'Fix dripping taps, spindle or health faucet install',
    priceInr: 179,
    originalPriceInr: 249,
    durationMinutes: 30,
    rating: 4.8,
    warrantyDays: 30,
    included: ['Leak inspection & washer/cartridge fix'],
    rateCard: [{ item: 'SS Health Faucet + Hose', price: '₹590' }],
  },
  {
    id: 'carpenter_door',
    categoryId: 'carpenter',
    title: 'Door Lock & Hinge Alignment',
    subtitle: 'Fix jammed doors, latches & wardrobe hinges',
    priceInr: 229,
    originalPriceInr: 329,
    durationMinutes: 45,
    rating: 4.79,
    warrantyDays: 30,
    included: ['Up to 2 hinge/latch alignments'],
    rateCard: [],
  },
  {
    id: 'pest_cockroach',
    categoryId: 'pest',
    title: 'Cockroach & Ant Gel Treatment (2 BHK)',
    subtitle: 'Odourless herbal gel without emptying kitchen',
    priceInr: 799,
    originalPriceInr: 999,
    durationMinutes: 50,
    rating: 4.87,
    warrantyDays: 90,
    included: ['90-day free re-service warranty'],
    rateCard: [],
  },
  {
    id: 'paint_accent_wall',
    categoryId: 'painting',
    title: '1-Wall Designer Refresh & Putty',
    subtitle: 'Crack filling, primer & 2 coats of washable emulsion',
    priceInr: 1499,
    originalPriceInr: 1999,
    durationMinutes: 180,
    rating: 4.83,
    warrantyDays: 180,
    included: ['Furniture masking & 2-coat smooth finish'],
    rateCard: [],
  },
];

const DEFAULT_WORKERS = [
  {
    id: 'p_ramesh',
    name: 'Ramesh Verma',
    specialty: 'Senior AC, Electrical & Panel Technician (Lvl 4)',
    categories: ['ac_appliance', 'electrician', 'plumber'],
    rating: 4.92,
    phone: '+91 98111 22334',
    city: 'Bengaluru',
    address: 'Indiranagar 12th Main, HAL 2nd Stage, Bangalore',
    isOnline: true,
    adminPaused: false,
    isVerified: true,
    isBlocked: false,
    approvalStatus: 'approved',
    electricalMaxLevel: 4,
    electricalSkillGrants: {
      level_1: 'approved',
      level_2: 'approved',
      level_3: 'approved',
      level_4: 'approved',
    },
  },
  {
    id: 'p_karthik',
    name: 'Karthik Reddy',
    specialty: 'EV Charger, Solar PV & Earthing Specialist (Lvl 7)',
    categories: ['electrician'],
    rating: 4.94,
    phone: '+91 98555 66778',
    city: 'Bengaluru',
    address: 'Jayanagar 4th Block, 11th Main, Bangalore',
    isOnline: true,
    adminPaused: false,
    isVerified: true,
    isBlocked: false,
    approvalStatus: 'approved',
    electricalMaxLevel: 7,
    electricalSkillGrants: {
      level_1: 'approved',
      level_2: 'approved',
      level_4: 'approved',
      level_6: 'approved',
      level_7: 'approved',
    },
  },
  {
    id: 'p_suresh',
    name: 'Suresh Gowda',
    specialty: 'HT/LT Substation, Industrial & Commercial Contractor (Lvl 10)',
    categories: ['electrician', 'renovation'],
    rating: 4.96,
    phone: '+91 98666 77889',
    city: 'Bengaluru',
    address: 'Peenya Industrial Area Phase 2, Bangalore',
    isOnline: true,
    adminPaused: false,
    isVerified: true,
    isBlocked: false,
    approvalStatus: 'approved',
    electricalMaxLevel: 10,
    electricalSkillGrants: {
      level_1: 'approved',
      level_4: 'approved',
      level_6: 'approved',
      level_8: 'approved',
      level_9: 'approved',
      level_10: 'approved',
    },
  },
  {
    id: 'p_mahesh',
    name: 'Mahesh Yadav',
    specialty: 'Master Mason, Waterproofing & Tiling Lead',
    categories: ['masonry', 'waterproofing', 'tiling', 'renovation', 'painting'],
    rating: 4.9,
    phone: '+91 98444 55667',
    city: 'Bengaluru',
    address: 'Koramangala 4th Block, BDA Complex, Bangalore',
    isOnline: true,
    adminPaused: false,
    isVerified: true,
    isBlocked: false,
    approvalStatus: 'approved',
  },
  {
    id: 'p_anita',
    name: 'Anita Deshmukh',
    specialty: 'Certified Salon & Hygiene Expert',
    categories: ['salon'],
    rating: 4.95,
    phone: '+91 98222 33445',
    city: 'Bengaluru',
    address: 'HSR Layout Sector 2, 27th Main, Bangalore',
    isOnline: true,
    adminPaused: false,
    isVerified: true,
    isBlocked: false,
    approvalStatus: 'approved',
  },
  {
    id: 'p_vikram',
    name: 'Vikram Nair',
    specialty: 'Deep Cleaning, Carpentry & Pest Control Lead',
    categories: ['cleaning', 'pest', 'carpenter', 'painting'],
    rating: 4.88,
    phone: '+91 98333 44556',
    city: 'Bengaluru',
    address: 'Whitefield ITPL Main Rd, Brookefield, Bangalore',
    isOnline: true,
    adminPaused: false,
    isVerified: true,
    isBlocked: false,
    approvalStatus: 'approved',
  },
];

function serviceImageForCategory(catId) {
  if (['masonry', 'waterproofing', 'tiling', 'renovation', 'carpenter', 'painting'].includes(catId)) {
    return 'assets/construction.jpg';
  }
  if (['ac_appliance', 'electrician'].includes(catId)) {
    return 'assets/ac_service.jpg';
  }
  if (catId === 'salon') {
    return 'assets/salon.jpg';
  }
  return 'assets/cleaning.jpg';
}

function getBobTheme() {
  return localStorage.getItem(BOB_STORAGE.theme) || 'dark';
}

function applyBobTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(BOB_STORAGE.theme, theme);
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = theme === 'dark' ? 'Yellow Light Mode' : 'AMOLED Dark Mode';
  }
}

function toggleBobTheme() {
  const next = getBobTheme() === 'dark' ? 'light' : 'dark';
  applyBobTheme(next);
}

function getConfig() {
  try {
    const raw = JSON.parse(localStorage.getItem(BOB_STORAGE.config) || '{}');
    return {
      dispatchMode: raw.dispatchMode || 'both',
      backendUrl: raw.backendUrl || '',
    };
  } catch {
    return { dispatchMode: 'both', backendUrl: '' };
  }
}

function saveConfig(patch) {
  const next = { ...getConfig(), ...patch };
  localStorage.setItem(BOB_STORAGE.config, JSON.stringify(next));
  return next;
}

function getWorkers() {
  try {
    const list = JSON.parse(localStorage.getItem(BOB_STORAGE.workers) || 'null');
    if (Array.isArray(list) && list.length) return list;
  } catch {}
  localStorage.setItem(BOB_STORAGE.workers, JSON.stringify(DEFAULT_WORKERS));
  return [...DEFAULT_WORKERS];
}

function saveWorkers(workers) {
  localStorage.setItem(BOB_STORAGE.workers, JSON.stringify(workers));
}

function getBookings() {
  try {
    const list = JSON.parse(localStorage.getItem(BOB_STORAGE.bookings) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(BOB_STORAGE.bookings, JSON.stringify(bookings));
}

async function apiFetch(path, options = {}) {
  const { backendUrl } = getConfig();
  const base = (backendUrl || '').trim().replace(/\/$/, '');
  if (!base) return null;
  const res = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function canWorkerWork(w) {
  return Boolean(
    w &&
      !w.isBlocked &&
      !w.adminPaused &&
      w.approvalStatus !== 'blocked' &&
      w.approvalStatus !== 'pending' &&
      w.isVerified !== false
  );
}

function workerMatchesKeywords(w, query) {
  const trimmed = (query || '').trim().toLowerCase();
  if (!trimmed) return true;
  const cityText = `${w.city || ''} ${w.address || ''}`.toLowerCase();
  const alias =
    cityText.includes('bengaluru') || cityText.includes('bangalore')
      ? 'bengaluru bangalore'
      : '';
  const haystack = [
    w.id,
    w.name,
    w.specialty,
    w.phone,
    w.email,
    w.city,
    w.address,
    alias,
    (w.categories || []).join(' '),
    w.electricalMaxLevel ? `electrical level ${w.electricalMaxLevel}` : '',
    w.isBlocked ? 'blocked' : '',
    w.adminPaused ? 'paused offline' : '',
    w.isOnline ? 'online' : 'offline',
    w.approvalStatus,
  ]
    .join(' ')
    .toLowerCase();

  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  return tokens.every((t) => haystack.includes(t));
}

function getAuthUser() {
  try {
    return JSON.parse(localStorage.getItem(BOB_STORAGE.auth) || 'null');
  } catch {
    return null;
  }
}

function saveAuthUser(user) {
  if (!user) localStorage.removeItem(BOB_STORAGE.auth);
  else localStorage.setItem(BOB_STORAGE.auth, JSON.stringify(user));
}

function matchBroadcastWorkers(workers, items) {
  const cats = new Set(items.map((i) => i.service.categoryId));
  let reqLvl = 0;
  for (const item of items) {
    const lvl = (item.electricalMeta && item.electricalMeta.requiredSkillLevel) || 0;
    if (lvl > reqLvl) reqLvl = lvl;
  }
  const online = workers.filter((w) => w.isOnline && canWorkerWork(w));
  if (reqLvl > 0 && typeof workerCanHandleElectricalLevel === 'function') {
    return online.filter((w) => workerCanHandleElectricalLevel(w, reqLvl)).map((w) => w.id);
  }
  const matched = online.filter((w) =>
    (w.categories || []).some((c) => cats.has(c))
  );
  return (matched.length ? matched : online).map((w) => w.id);
}
