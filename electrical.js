const BOB_ELEC_STORAGE_KEY = 'bob_web_elec_catalog_v1';

const BOB_ELEC_PROPERTIES = [
  { id: 'house_villa', name: 'Independent House / Villa', sector: 'residential' },
  { id: 'apartment_flat', name: 'Apartment / Flat', sector: 'residential' },
  { id: 'housing_society', name: 'Housing Society / Common Area', sector: 'commercial' },
  { id: 'retail_shop', name: 'Retail Shop / Showroom', sector: 'commercial' },
  { id: 'office_floor', name: 'Office / Commercial Floor', sector: 'commercial' },
  { id: 'restaurant_kitchen', name: 'Restaurant / Commercial Kitchen', sector: 'commercial' },
  { id: 'clinic_hospital', name: 'Clinic / Hospital', sector: 'institutional' },
  { id: 'hotel_lodge', name: 'Hotel / Guest House', sector: 'commercial' },
  { id: 'school_institution', name: 'School / College / Institution', sector: 'institutional' },
  { id: 'warehouse_godown', name: 'Warehouse / Godown', sector: 'industrial' },
  { id: 'workshop_factory', name: 'Workshop / Industrial Unit', sector: 'industrial' },
  { id: 'construction_site', name: 'Under-Construction Site', sector: 'industrial' },
  { id: 'farmhouse_outdoor', name: 'Farmhouse / Outdoor Property', sector: 'residential' },
  { id: 'event_temporary', name: 'Event / Temporary Setup', sector: 'eventTemp' },
  { id: 'other_property', name: 'Other Commercial / Custom Site', sector: 'commercial' },
];

const BOB_ELEC_ATTRIBUTES = {
  phase: { label: 'Supply Phase', options: ['Single-Phase (230V)', 'Three-Phase (415V)'] },
  poles: { label: 'Poles', options: ['SP', 'SPN', 'DP', 'TP', 'TPN', 'FP'] },
  mcb_rating: { label: 'MCB Current Rating (6A-63A)', options: ['6A', '10A', '16A', '20A', '25A', '32A', '40A', '63A'] },
  mccb_rating: { label: 'MCCB / ACB Rating (100A-800A+)', options: ['100A', '125A', '160A', '200A', '250A', '400A', '630A+'] },
  rccb_sensitivity: { label: 'Earth Leakage Sensitivity', options: ['30 mA (Personal)', '100 mA (Fire Safety)', '300 mA (Industrial)'] },
  cable_size: { label: 'Wire / Cable Size', options: ['1.5 sq.mm', '2.5 sq.mm', '4.0 sq.mm', '6.0 sq.mm', '10-16 sq.mm', '25+ sq.mm Armoured'] },
  conductor: { label: 'Conductor Material', options: ['Copper', 'Aluminium (Heavy Feeder)'] },
  mounting: { label: 'Mounting Type', options: ['Concealed Wall', 'Surface Conduit', 'False Ceiling', 'Floor / DIN Panel', 'Underground'] },
  environment: { label: 'Environment / IP Rating', options: ['Indoor (IP20/IP40)', 'Covered Semi-Outdoor (IP54)', 'Weatherproof Outdoor (IP65/IP66)'] },
  kva_size: { label: 'Backup / DG / UPS Rating', options: ['700VA - 1.5kVA', '2kVA - 5kVA', '7.5kVA - 20kVA', '25kVA - 125kVA+', '160kVA+'] },
  solar_kw: { label: 'Solar Capacity', options: ['1-3 kW', '5 kW', '10-20 kW', '25-100 kW+'] },
  ev_kw: { label: 'EV Charger Power', options: ['3.3 kW Slow AC', '7.4 kW 1-Phase AC', '11/22 kW 3-Phase AC', '30-120 kW DC Fast'] },
  motor_hp: { label: 'Motor / Pump HP', options: ['0.5-1 HP', '1.5-3 HP', '5-15 HP', '20-100 HP VFD'] },
  urgency: { label: 'Urgency', options: ['Scheduled Slot', 'Same-Day Express', 'Emergency 24x7 Dispatch'], noUnknown: true },
};

const DONT_KNOW_OPT = "I don't know — assess on site";

const BOB_ELEC_SKILL_LEVELS = [
  { level: 1, title: 'Level 1 — General Residential Electrician', scope: 'Faults, switches, sockets, fans, lights, MCBs' },
  { level: 2, title: 'Level 2 — Wiring & Rewiring Technician', scope: 'Concealed/surface wiring, dedicated AC/geyser circuits' },
  { level: 3, title: 'Level 3 — Appliance & Backup Technician', scope: 'Inverter, battery, domestic UPS, stabilizer' },
  { level: 4, title: 'Level 4 — Panel & Switchgear Technician', scope: 'SPN/TPN DB, MDB, MCCB, ACB, changeover, meters' },
  { level: 5, title: 'Level 5 — Lighting & Outdoor Systems Technician', scope: 'Architectural LED, facade, poles, industrial high-bay' },
  { level: 6, title: 'Level 6 — Earthing & Protection Specialist', scope: 'Chemical/plate earthing pits, SPD & lightning arresters' },
  { level: 7, title: 'Level 7 — Solar & EV Infrastructure Specialist', scope: 'On-grid/hybrid solar PV, ACDB/DCDB & EV chargers' },
  { level: 8, title: 'Level 8 — Motor, Pump & HVAC Electrical Specialist', scope: 'Starters, VFD, borewell pumps, chillers/VRF' },
  { level: 9, title: 'Level 9 — Automation, Fire & ELV Technician', scope: 'Fire alarm, CCTV, access control, Cat6/fiber, smart BMS' },
  { level: 10, title: 'Level 10 — Commercial & Industrial Specialist Contractor', scope: 'HT/LT substations, APFC, hospitals, audits, AMC & turnkey' },
];

const DEFAULT_ELEC_FAMILIES = [
  { id: 'fam_01', num: 1, name: 'Electrical Inspection, Troubleshooting & Repair', minSkill: 1, eq: [
    { id: 'eq_01_faults', name: 'General Fault Diagnosis (No Power / Tripping / Sparking)', pricing: 'fixed', base: 249, unit: 0, label: 'visit', skill: 1, attrs: ['phase', 'urgency'], actions: ['Fault Diagnosis', 'Repair', 'Safety Inspection'] },
    { id: 'eq_01_test', name: 'Megger Insulation & Load Safety Diagnosis', pricing: 'fixed', base: 499, unit: 0, label: 'visit', skill: 4, attrs: ['phase', 'mcb_rating', 'rccb_sensitivity'], actions: ['Safety Inspection', 'Fault Diagnosis'] },
  ]},
  { id: 'fam_02', num: 2, name: 'Electrical Wiring & Rewiring', minSkill: 2, eq: [
    { id: 'eq_02_internal', name: 'Internal Concealed / Surface / Conduit Wiring', pricing: 'unitBased', base: 399, unit: 299, label: 'point', skill: 2, attrs: ['mounting', 'conductor', 'cable_size', 'phase'], actions: ['New Installation', 'Replacement', 'Complete System'] },
    { id: 'eq_02_rewire', name: 'Complete / Partial House or Office Rewiring', pricing: 'inspectionQuote', base: 499, unit: 0, label: 'survey', skill: 2, attrs: ['phase', 'mounting', 'conductor', 'cable_size'], actions: ['Replacement', 'Capacity Upgrade', 'Complete System'] },
  ]},
  { id: 'fam_03', num: 3, name: 'Distribution Boards & Electrical Panels', minSkill: 4, eq: [
    { id: 'eq_03_db', name: 'SPN / TPN / Per-Phase / Vertical Distribution Board', pricing: 'inspectionQuote', base: 499, unit: 0, label: 'panel', skill: 4, attrs: ['phase', 'mounting', 'environment'], actions: ['New Installation', 'Replacement', 'Upgrade', 'Repair'] },
    { id: 'eq_03_lt', name: 'Main LT Panel / MDB / SMDB / APFC / AMF Panel', pricing: 'inspectionQuote', base: 999, unit: 0, label: 'panel', skill: 10, specialist: true, attrs: ['phase', 'mccb_rating', 'environment'], actions: ['New Installation', 'Preventive AMC', 'Fault Diagnosis'] },
  ]},
  { id: 'fam_04', num: 4, name: 'Circuit Breakers & Protection Devices', minSkill: 1, eq: [
    { id: 'eq_04_mcb', name: 'MCB — Miniature Circuit Breaker (6A to 63A)', pricing: 'unitBased', base: 199, unit: 149, label: 'breaker', skill: 1, attrs: ['poles', 'mcb_rating'], actions: ['New Installation', 'Replacement', 'Fault Diagnosis'] },
    { id: 'eq_04_mccb', name: 'MCCB / ACB — Heavy Switchgear (100A to 800A+)', pricing: 'inspectionQuote', base: 799, unit: 0, label: 'breaker', skill: 4, attrs: ['poles', 'mccb_rating'], actions: ['New Installation', 'Replacement', 'Maintenance'] },
    { id: 'eq_04_rccb', name: 'RCCB / ELCB / RCBO & Surge Arrester (SPD)', pricing: 'unitBased', base: 299, unit: 249, label: 'unit', skill: 4, attrs: ['poles', 'rccb_sensitivity', 'mcb_rating'], actions: ['New Installation', 'Replacement', 'Fault Diagnosis'] },
  ]},
  { id: 'fam_05', num: 5, name: 'Electrical Switchgear & Control Equipment', minSkill: 4, eq: [
    { id: 'eq_05_swg', name: 'Main Isolators, Rotary Changeover, Contactors & Timers', pricing: 'inspectionQuote', base: 399, unit: 0, label: 'unit', skill: 4, attrs: ['phase', 'poles', 'mccb_rating'], actions: ['New Installation', 'Replacement', 'Repair'] },
  ]},
  { id: 'fam_06', num: 6, name: 'Electrical Cables & Wires', minSkill: 2, eq: [
    { id: 'eq_06_wire', name: 'FRLS Building Wires & Sub-Main Pulling', pricing: 'unitBased', base: 349, unit: 35, label: 'metre', skill: 2, attrs: ['conductor', 'cable_size'], actions: ['New Installation', 'Replacement'] },
    { id: 'eq_06_arm', name: 'Armoured UG XLPE Cable Laying & Termination', pricing: 'inspectionQuote', base: 799, unit: 0, label: 'run', skill: 4, attrs: ['conductor', 'cable_size', 'mounting'], actions: ['New Installation', 'Fault Diagnosis', 'Safety Inspection'] },
  ]},
  { id: 'fam_07', num: 7, name: 'Cable Management Systems & Conduits', minSkill: 2, eq: [
    { id: 'eq_07_cnd', name: 'PVC/GI Conduit Chasing, Raceways & Perforated Cable Trays', pricing: 'unitBased', base: 399, unit: 60, label: 'metre', skill: 2, attrs: ['mounting', 'environment'], actions: ['New Installation', 'Replacement', 'Upgrade'] },
  ]},
  { id: 'fam_08', num: 8, name: 'Switches, Sockets & Modular Accessories', minSkill: 1, eq: [
    { id: 'eq_08_mod', name: 'Modular Switches, 6A/16A/25A Sockets, Dimmers & USB Plates', pricing: 'unitBased', base: 149, unit: 99, label: 'point', skill: 1, attrs: ['mounting', 'mcb_rating'], actions: ['New Installation', 'Replacement', 'Repair'] },
    { id: 'eq_08_ind', name: 'Weatherproof IP66 & Industrial Metal-Clad Sockets', pricing: 'unitBased', base: 349, unit: 299, label: 'socket', skill: 4, attrs: ['phase', 'mcb_rating', 'environment'], actions: ['New Installation', 'Replacement'] },
  ]},
  { id: 'fam_09', num: 9, name: 'Indoor & Decorative Lighting Systems', minSkill: 1, eq: [
    { id: 'eq_09_led', name: 'LED Panels, Tube Lights, Chandeliers, Cove Strips & Track Lights', pricing: 'unitBased', base: 149, unit: 119, label: 'fixture', skill: 1, attrs: ['mounting'], actions: ['New Installation', 'Replacement', 'Repair'] },
  ]},
  { id: 'fam_10', num: 10, name: 'Outdoor & Industrial Lighting Systems', minSkill: 5, eq: [
    { id: 'eq_10_ext', name: 'Facade, Garden, Street Poles, Floodlights & High-Bay LEDs', pricing: 'unitBased', base: 299, unit: 249, label: 'fixture', skill: 5, attrs: ['environment', 'mounting'], actions: ['New Installation', 'Replacement', 'Repair'] },
  ]},
  { id: 'fam_11', num: 11, name: 'Fans, Ventilation & Exhaust Systems', minSkill: 1, eq: [
    { id: 'eq_11_fan', name: 'Ceiling/BLDC Fan, Wall Fan, Exhaust & Commercial Air Curtains', pricing: 'unitBased', base: 179, unit: 149, label: 'unit', skill: 1, attrs: ['mounting', 'phase'], actions: ['New Installation', 'Replacement', 'Repair'] },
  ]},
  { id: 'fam_12', num: 12, name: 'Earthing, Grounding & Lightning Protection', minSkill: 6, eq: [
    { id: 'eq_12_earth', name: 'Chemical/Copper Plate/GI Pipe Earthing & Lightning Arrester', pricing: 'inspectionQuote', base: 699, unit: 0, label: 'pit', skill: 6, attrs: ['conductor', 'environment'], actions: ['New Installation', 'Safety Inspection', 'Upgrade'] },
  ]},
  { id: 'fam_13', num: 13, name: 'Electrical Metering & Main Supply Connections', minSkill: 4, eq: [
    { id: 'eq_13_mtr', name: 'Meter Board Fabrication, Private Sub-Meters & Load Prep (No Utility Tampering)', pricing: 'inspectionQuote', base: 499, unit: 0, label: 'board', skill: 4, attrs: ['phase', 'mcb_rating', 'mccb_rating'], actions: ['New Installation', 'Upgrade', 'Safety Inspection'] },
  ]},
  { id: 'fam_14', num: 14, name: 'Voltage Stabilisation & Power Quality Systems', minSkill: 3, eq: [
    { id: 'eq_14_stb', name: 'Mainline/AC Stabilizer, Servo Stabilizer & APFC Panel', pricing: 'unitBased', base: 299, unit: 249, label: 'unit', skill: 3, attrs: ['phase', 'kva_size'], actions: ['New Installation', 'Replacement', 'Repair'] },
  ]},
  { id: 'fam_15', num: 15, name: 'Inverters, UPS & Battery Backup Systems', minSkill: 3, eq: [
    { id: 'eq_15_inv', name: 'Home Sine-Wave/Lithium Inverter & Battery Bank Wiring', pricing: 'unitBased', base: 499, unit: 499, label: 'inverter', skill: 3, attrs: ['kva_size', 'phase'], actions: ['New Installation', 'Replacement', 'Repair', 'Maintenance'] },
    { id: 'eq_15_ups', name: 'Commercial Online UPS (5-120 kVA) & Server Rack PDU', pricing: 'inspectionQuote', base: 899, unit: 0, label: 'ups', skill: 10, attrs: ['phase', 'kva_size'], actions: ['New Installation', 'Maintenance', 'Fault Diagnosis'] },
  ]},
  { id: 'fam_16', num: 16, name: 'Generators & Automatic Changeover Systems', minSkill: 8, eq: [
    { id: 'eq_16_dg', name: 'DG Set Electrical Integration, AMF Panel & ATS Synchronization', pricing: 'inspectionQuote', base: 999, unit: 0, label: 'system', skill: 8, attrs: ['phase', 'kva_size', 'mccb_rating'], actions: ['New Installation', 'Maintenance', 'Fault Diagnosis'] },
  ]},
  { id: 'fam_17', num: 17, name: 'Solar Electrical Systems', minSkill: 7, eq: [
    { id: 'eq_17_sol', name: 'On-Grid / Hybrid / Off-Grid Solar PV, ACDB/DCDB & Net-Meter Prep', pricing: 'inspectionQuote', base: 799, unit: 0, label: 'plant', skill: 7, attrs: ['solar_kw', 'phase', 'environment'], actions: ['New Installation', 'Complete System', 'Maintenance'] },
  ]},
  { id: 'fam_18', num: 18, name: 'Electric Vehicle (EV) Charging Infrastructure', minSkill: 7, eq: [
    { id: 'eq_18_ev', name: 'Home AC Wallbox (3.3-22kW) & Commercial DC Fast Charger Stations', pricing: 'inspectionQuote', base: 599, unit: 0, label: 'charger', skill: 7, attrs: ['ev_kw', 'phase', 'cable_size', 'environment'], actions: ['New Installation', 'Safety Inspection', 'Repair'] },
  ]},
  { id: 'fam_19', num: 19, name: 'Electrical Motors, Pumps & Control Systems', minSkill: 8, eq: [
    { id: 'eq_19_mtr', name: 'Borewell/Booster Pumps, DOL/Star-Delta Starters & VFD Panels', pricing: 'unitBased', base: 399, unit: 349, label: 'panel', skill: 8, attrs: ['motor_hp', 'phase'], actions: ['New Installation', 'Repair', 'Maintenance'] },
  ]},
  { id: 'fam_20', num: 20, name: 'HVAC & Air Conditioning Electrical Systems', minSkill: 3, eq: [
    { id: 'eq_20_ac', name: 'Dedicated AC Metal-Clad Point, VRF/VRV Feeders & Chiller DB', pricing: 'unitBased', base: 399, unit: 349, label: 'AC point', skill: 3, attrs: ['mcb_rating', 'cable_size', 'phase'], actions: ['New Installation', 'Replacement', 'Repair'] },
  ]},
  { id: 'fam_21', num: 21, name: 'Fire Alarm & Emergency Electrical Systems', minSkill: 9, eq: [
    { id: 'eq_21_fire', name: 'Fire Alarm Panel, Smoke Loops, Exit Lighting & Fire Pump Power', pricing: 'inspectionQuote', base: 999, unit: 0, label: 'system', skill: 9, attrs: ['phase', 'environment'], actions: ['New Installation', 'Safety Inspection', 'Preventive AMC'] },
  ]},
  { id: 'fam_22', num: 22, name: 'CCTV, Security & Access Control Systems', minSkill: 9, eq: [
    { id: 'eq_22_cctv', name: 'CCTV Power/PoE Cabling, Video Door Phone & Biometric Gate Power', pricing: 'unitBased', base: 399, unit: 299, label: 'point', skill: 9, attrs: ['environment', 'mounting'], actions: ['New Installation', 'Repair', 'Upgrade'] },
  ]},
  { id: 'fam_23', num: 23, name: 'Data, Networking & Communication Systems', minSkill: 9, eq: [
    { id: 'eq_23_it', name: 'Cat6/Fiber Structured Cabling, I/O Outlets, Rack & Intercom', pricing: 'unitBased', base: 349, unit: 199, label: 'point', skill: 9, attrs: ['mounting'], actions: ['New Installation', 'Fault Diagnosis', 'Complete System'] },
  ]},
  { id: 'fam_24', num: 24, name: 'Smart Home & Building Automation Systems', minSkill: 9, eq: [
    { id: 'eq_24_sm', name: 'Smart Touch Panels, Zigbee/KNX Relays, Motion Sensors & BMS', pricing: 'unitBased', base: 399, unit: 249, label: 'module', skill: 9, attrs: ['mounting'], actions: ['New Installation', 'Upgrade', 'Complete System'] },
  ]},
  { id: 'fam_25', num: 25, name: 'External Infrastructure & Common-Area Systems', minSkill: 5, eq: [
    { id: 'eq_25_soc', name: 'Housing Society Feeder Pillars, Lift ARD/Backup, STP & Pole Lights', pricing: 'inspectionQuote', base: 699, unit: 0, label: 'system', skill: 5, attrs: ['phase', 'environment', 'mccb_rating'], actions: ['New Installation', 'Repair', 'Preventive AMC'] },
  ]},
  { id: 'fam_26', num: 26, name: 'Specialised Commercial Electrical Installations', minSkill: 10, eq: [
    { id: 'eq_26_com', name: 'Shop / Office / Clinic-OT / Restaurant Kitchen / Hotel Fit-Outs', pricing: 'inspectionQuote', base: 999, unit: 0, label: 'project', skill: 10, attrs: ['phase', 'mccb_rating', 'mounting'], actions: ['Complete System', 'Upgrade', 'Site Survey'] },
  ]},
  { id: 'fam_27', num: 27, name: 'Industrial & High-Voltage Electrical Systems', minSkill: 10, eq: [
    { id: 'eq_27_hv', name: '3-Phase Factory Machinery Drops, Bus-Ducts & HT Substations', pricing: 'inspectionQuote', base: 1999, unit: 0, label: 'site', skill: 10, specialist: true, attrs: ['phase', 'mccb_rating', 'environment'], actions: ['New Installation', 'Maintenance', 'Site Survey'] },
  ]},
  { id: 'fam_28', num: 28, name: 'Electrical Testing, Commissioning & Energy Audits', minSkill: 10, eq: [
    { id: 'eq_28_aud', name: 'IR Thermography, Power Quality Harmonics, Megger & Energy Audit', pricing: 'inspectionQuote', base: 1499, unit: 0, label: 'audit', skill: 10, attrs: ['phase', 'mccb_rating'], actions: ['Safety Inspection', 'Site Survey'] },
  ]},
  { id: 'fam_29', num: 29, name: 'Electrical Maintenance & Annual Contracts (AMC)', minSkill: 10, eq: [
    { id: 'eq_29_amc', name: 'Monthly/Quarterly Home, Society, Office & Factory AMC', pricing: 'inspectionQuote', base: 999, unit: 0, label: 'contract', skill: 10, attrs: ['phase', 'urgency'], actions: ['Preventive AMC', 'Safety Inspection', 'Site Survey'] },
  ]},
  { id: 'fam_30', num: 30, name: 'Complete Electrical Construction & Renovation Projects', minSkill: 10, eq: [
    { id: 'eq_30_prj', name: 'Turnkey Slab Piping, BOQ, Wiring, DBs & Final Handover (BOB Civil)', pricing: 'inspectionQuote', base: 999, unit: 0, label: 'project', skill: 10, attrs: ['phase', 'mounting', 'conductor'], actions: ['Complete System', 'Site Survey'] },
  ]},
];

function getElecCatalog() {
  try {
    const raw = JSON.parse(localStorage.getItem(BOB_ELEC_STORAGE_KEY) || 'null');
    if (Array.isArray(raw) && raw.length) return raw;
  } catch {}
  return DEFAULT_ELEC_FAMILIES.map((f) => ({
    ...f,
    isActive: true,
    eq: f.eq.map((e) => ({ ...e, isActive: true })),
  }));
}

function saveElecCatalog(list) {
  localStorage.setItem(BOB_ELEC_STORAGE_KEY, JSON.stringify(list));
}

function workerCanHandleElectricalLevel(w, level) {
  if (!canWorkerWork(w)) return false;
  if (!level || level <= 0) return true;
  const grants = w.electricalSkillGrants || {};
  for (let l = level; l <= 10; l += 1) {
    if (grants[`level_${l}`] === 'approved') return true;
  }
  return Object.keys(grants).length === 0 && (w.electricalMaxLevel || 0) >= level;
}

function requiredElectricalLevelOfBooking(b) {
  let mx = (b.electricalMeta && b.electricalMeta.requiredSkillLevel) || 0;
  for (const item of b.items || []) {
    const lvl = (item.electricalMeta && item.electricalMeta.requiredSkillLevel) || 0;
    if (lvl > mx) mx = lvl;
  }
  return mx;
}
