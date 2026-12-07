const BOB_ELEC_STORAGE_KEY = 'bob_web_elec_catalog_v2_60';

const BOB_ELEC_PROPERTIES = [
  { id: 'house_villa', name: 'Independent House / Villa / Bungalow', sector: 'residential' },
  { id: 'apartment_flat', name: 'Apartment / Flat / Builder Floor', sector: 'residential' },
  { id: 'housing_society', name: 'Residential Society / Gated Community', sector: 'commercial' },
  { id: 'retail_shop', name: 'Small Retail Shop / Salon / Clinic', sector: 'commercial' },
  { id: 'showroom_mall', name: 'Large Showroom / Shopping Mall', sector: 'commercial' },
  { id: 'restaurant_kitchen', name: 'Restaurant / Cafe / Commercial Kitchen', sector: 'commercial' },
  { id: 'office_corporate', name: 'Office / Corporate Floor / Co-Working', sector: 'commercial' },
  { id: 'hotel_hospitality', name: 'Hotel / Resort / Banquet Hall', sector: 'commercial' },
  { id: 'hospital_healthcare', name: 'Hospital / Nursing Home / Medical Lab', sector: 'institutional' },
  { id: 'school_university', name: 'School / College / Govt Building', sector: 'institutional' },
  { id: 'warehouse_logistics', name: 'Warehouse / Cold Storage / Logistics Hub', sector: 'industrial' },
  { id: 'factory_plant', name: 'Workshop / Factory / Manufacturing Plant', sector: 'industrial' },
  { id: 'datacenter_server', name: 'Data Centre / Server Room / Critical IT', sector: 'industrial' },
  { id: 'substation_solar', name: 'Substation / Solar Farm / EV Hub / WTP', sector: 'industrial' },
  { id: 'construction_site', name: 'Construction / Renovation Site', sector: 'eventTemp' },
];

const BOB_SUPPLY_MODES = [
  { id: 'labourOnly', label: 'Labour Only (Installation / Repair)' },
  { id: 'materialPlusInstallation', label: 'BOB Material + Complete Installation' },
  { id: 'customerSuppliedMaterial', label: 'Customer-Supplied Material (Install Only)' },
  { id: 'bobSuppliedMaterial', label: 'Supply Material Only (Product Purchase)' },
  { id: 'inspectionThenQuote', label: 'Site Survey -> BOQ & Quote First' },
];

const BOB_ELEC_ATTRIBUTES = {
  phase: { label: 'Supply Phase', options: ['Single-Phase (230V)', 'Three-Phase (415V)', 'DC System'] },
  poles: { label: 'Poles', options: ['SP', 'SPN / 1P+N', 'DP', 'TP', 'TPN', 'FP'] },
  mcb_rating: { label: 'MCB Current Rating (0.5A-63A)', options: ['0.5A-4A', '6A', '10A', '16A', '20A', '25A', '32A', '40A', '50A', '63A'] },
  mccb_rating: { label: 'MCCB / ACB Rating (63A-800A+)', options: ['63A-80A', '100A', '125A', '160A', '200A', '250A', '400A', '630A', '800A+'] },
  rccb_sensitivity: { label: 'Earth Leakage Sensitivity', options: ['30 mA (Personal)', '100 mA (Fire Safety)', '300 mA (Industrial)'] },
  db_ways: { label: 'DB Way Configuration', options: ['2-4 Way', '6-8 Way', '10-12 Way', '16-18 Way', '24-36 Way+', 'Vertical Custom DB'] },
  cable_size: { label: 'Wire / Cable Cross-Section', options: ['0.5-1.5 sq.mm', '2.5 sq.mm', '4.0 sq.mm', '6.0 sq.mm', '10-16 sq.mm', '25-50 sq.mm', '70-300 sq.mm Armoured'] },
  conductor: { label: 'Conductor Material', options: ['Electrolytic Copper', 'Aluminium (Heavy Feeder)'] },
  mounting: { label: 'Mounting Method', options: ['Concealed Wall', 'Surface Conduit', 'False Ceiling', 'Cable Tray', 'Underground', 'Floor Panel'] },
  environment: { label: 'Environment / IP Rating', options: ['Indoor (IP20/IP40)', 'Covered Semi-Outdoor (IP54)', 'Weatherproof Outdoor (IP65/IP67)'] },
  kva_size: { label: 'Backup / DG / UPS Rating', options: ['700VA - 1.5kVA', '2kVA - 5kVA', '7.5kVA - 20kVA', '25kVA - 125kVA', '160kVA+'] },
  solar_kw: { label: 'Solar Capacity', options: ['1-3 kW', '5 kW', '10-20 kW', '25-100 kW+'] },
  ev_kw: { label: 'EV Charger Power', options: ['3.3 kW Slow AC', '7.4 kW 1-Phase AC', '11/22 kW 3-Phase AC', '30-120 kW DC Fast'] },
  motor_hp: { label: 'Motor / Pump HP', options: ['0.5-1 HP', '1.5-3 HP', '5-15 HP', '20-100 HP VFD'] },
  urgency: { label: 'Urgency', options: ['Scheduled Slot', 'Same-Day Express', 'Emergency 24x7 Dispatch'], noUnknown: true },
};

const DONT_KNOW_OPT = "I don't know — assess on site";

const BOB_ELEC_SKILL_LEVELS = [
  { level: 1, title: 'Level 1 — General Residential Electrician (Tier 1)', scope: 'Faults, switches, sockets, fans, lights, MCBs' },
  { level: 2, title: 'Level 2 — Wiring & Conduit Technician (Tier 2)', scope: 'Concealed/surface wiring, dedicated circuits & points' },
  { level: 3, title: 'Level 3 — Domestic Backup & AC Technician (Tier 2)', scope: 'Inverter, battery, domestic UPS, stabilizer, split AC' },
  { level: 4, title: 'Level 4 — 3-Phase DB, Panel & Switchgear (Tier 3)', scope: 'SPN/TPN DBs, MDB, MCCB/ACB, changeover, busbars & metering' },
  { level: 5, title: 'Level 5 — Lighting Design & Outdoor Specialist (Tier 3)', scope: 'Architectural LED, facade, poles, DALI & industrial high-bay' },
  { level: 6, title: 'Level 6 — Earthing, Lightning & SPD Specialist (Tier 3)', scope: 'Chemical/plate earthing pits, SPD & lightning arresters' },
  { level: 7, title: 'Level 7 — Solar PV, BESS & EV Charging Specialist (Tier 4)', scope: 'On-grid/hybrid solar PV, ACDB/DCDB, BESS & EV chargers' },
  { level: 8, title: 'Level 8 — Motors, Pumps, DG & ATS/AMF Specialist (Tier 4)', scope: 'DG sets, AMF/ATS sync, VFD/starters, pumps & VRF HVAC' },
  { level: 9, title: 'Level 9 — Fire, Life-Safety, CCTV & ELV Specialist (Tier 4)', scope: 'Fire alarm, smoke interfaces, CCTV, biometrics, Cat6, smart home' },
  { level: 10, title: 'Level 10 — HT/LT, Automation & Turnkey Contractor (Tier 5)', scope: 'Transformers, HT substations, APFC, lifts, BMS/PLC/SCADA, hospitals, audits & AMC' },
];

const BOB_ELEC_44_SPECS = [
  '1. Domestic maintenance electrician', '2. Residential wiring electrician',
  '3. Commercial installation electrician', '4. Three-phase electrician',
  '5. DB installation technician', '6. Electrical panel technician',
  '7. Industrial switchgear technician', '8. Cable installation technician',
  '9. Cable jointing technician', '10. Cable termination technician',
  '11. Lighting installation technician', '12. Architectural lighting technician',
  '13. Industrial lighting technician', '14. Earthing and lightning protection technician',
  '15. Generator electrical technician', '16. UPS technician',
  '17. Inverter and battery technician', '18. Solar PV technician',
  '19. EV charging technician', '20. HVAC electrical technician',
  '21. Motor control technician', '22. Pump control technician',
  '23. Lift electrical specialist', '24. Fire alarm technician',
  '25. CCTV technician', '26. Access control technician',
  '27. Network cabling technician', '28. EPABX and intercom technician',
  '29. Smart home technician', '30. BMS technician',
  '31. PLC automation technician', '32. SCADA technician',
  '33. Instrumentation technician', '34. Data centre electrical specialist',
  '35. Hospital electrical specialist', '36. HT electrical contractor',
  '37. LT panel contractor', '38. Substation specialist',
  '39. Transformer specialist', '40. Electrical testing & commissioning engineer',
  '41. Electrical safety auditor', '42. Electrical BOQ & estimation specialist',
  '43. Commercial electrical contractor', '44. Industrial electrical contractor',
];

const BOB_ELEC_PRODUCTS = [
  { id: 'prod_db_spn_8w', section: 'D1 Distribution', name: '8-Way SPN Double-Door Metal DB', sku: 'ELEC-D1-SPN8', price: 1850 },
  { id: 'prod_mcb_32a_dp', section: 'D2 Protection', name: '32A DP C-Curve MCB (10kA)', sku: 'ELEC-D2-MCB32', price: 680 },
  { id: 'prod_rccb_40a_30ma', section: 'D2 Protection', name: '40A 30mA 2P RCCB Shock Guard', sku: 'ELEC-D2-RCCB40', price: 2150 },
  { id: 'prod_mccb_200a_4p', section: 'D2 Protection', name: '200A 4P MCCB (36kA) Industrial', sku: 'ELEC-D2-MCCB200', price: 9800 },
  { id: 'prod_wire_frls_25', section: 'D3 Wiring', name: '2.5 sq.mm FRLS Copper Coil (90m)', sku: 'ELEC-D3-25FRLS', price: 2350 },
  { id: 'prod_conduit_pvc_hms', section: 'D4 Conduit', name: '25mm HMS Rigid PVC Conduit (30m)', sku: 'ELEC-D4-CND25', price: 1450 },
  { id: 'prod_mod_6m_usb', section: 'D5 Switches', name: '6-Module Glass Plate w/ 16A + USB-C PD', sku: 'ELEC-D5-6MUSB', price: 1290 },
  { id: 'prod_led_panel_18w', section: 'D6 Lighting', name: '18W Slim Recessed LED Panel', sku: 'ELEC-D6-LED18', price: 499 },
  { id: 'prod_inv_1100va_kit', section: 'D7 Backup', name: '1100VA Sine-Wave Inverter + 150Ah Battery', sku: 'ELEC-D7-INV150', price: 17900 },
  { id: 'prod_ev_74kw_ac', section: 'D7 EV Charger', name: '7.4kW Type-2 Smart AC EV Wallbox', sku: 'ELEC-D7-EV74', price: 31500 },
  { id: 'prod_dol_starter_5hp', section: 'D8 Control', name: '5HP 3-Phase DOL Motor Starter', sku: 'ELEC-D8-DOL5', price: 2950 },
  { id: 'prod_earth_chem_copper', section: 'D9 Safety', name: '3m Copper-Bonded Chemical Earth Kit', sku: 'ELEC-D9-EARCU', price: 4200 },
];

const BOB_ELEC_PACKAGES = [
  { id: 'pkg_res_bedroom', group: 'Residential', name: 'Complete Bedroom Electrical Package', price: 1499, skill: 2, pricing: 'fixed' },
  { id: 'pkg_res_kitchen', group: 'Residential', name: 'Complete Kitchen Electrical Package', price: 1699, skill: 2, pricing: 'fixed' },
  { id: 'pkg_res_safety', group: 'Residential', name: 'Home Electrical Safety & Earthing Audit', price: 699, skill: 4, pricing: 'fixed' },
  { id: 'pkg_res_db_upgrade', group: 'Residential', name: 'Complete SPN DB + RCCB + SPD Upgrade', price: 1899, skill: 4, pricing: 'fixed' },
  { id: 'pkg_com_office_fitout', group: 'Commercial', name: 'Office Electrical Fit-Out & Workstation Package', price: 999, skill: 10, pricing: 'inspectionQuote' },
  { id: 'pkg_com_server_room', group: 'Commercial', name: 'Server Room Redundant PDU & Clean Earth Pack', price: 1999, skill: 10, pricing: 'inspectionQuote' },
  { id: 'pkg_soc_common_audit', group: 'Society', name: 'Housing Society Common-Area & Pump AMC Visit', price: 1999, skill: 10, pricing: 'inspectionQuote' },
];

function _f(num, name, minSkill, eqName, pricing, base, unit, label, attrs, actions) {
  return {
    id: `fam_${String(num).padStart(2, '0')}`,
    num,
    name,
    minSkill,
    isActive: true,
    eq: [{
      id: `eq_${String(num).padStart(2, '0')}_main`,
      name: eqName,
      pricing,
      base,
      unit,
      label,
      skill: minSkill,
      attrs,
      actions: actions || ['New Installation', 'Replacement', 'Repair', 'Safety Inspection'],
      isActive: true,
    }],
  };
}

const DEFAULT_ELEC_FAMILIES = [
  { id: 'fam_01', num: 1, name: 'General Electrical Repair & Fault Diagnosis', minSkill: 1, isActive: true, eq: [
    { id: 'eq_01_power_loss', name: 'No Power / Tripping / Burnt Switchboard / Voltage Fault Diagnosis', pricing: 'fixed', base: 249, unit: 0, label: 'visit', skill: 1, attrs: ['phase', 'urgency'], actions: ['Fault Diagnosis', 'Repair', 'Safety Inspection'] },
    { id: 'eq_01_trip_fault', name: 'MCB / RCCB Frequent Tripping & Megger Insulation Diagnosis', pricing: 'fixed', base: 299, unit: 0, label: 'visit', skill: 1, attrs: ['phase', 'mcb_rating', 'rccb_sensitivity'], actions: ['Fault Diagnosis', 'Repair'] },
  ]},
  { id: 'fam_02', num: 2, name: 'Electrical Wiring & Rewiring', minSkill: 2, isActive: true, eq: [
    { id: 'eq_02_internal', name: 'Concealed / Surface Internal Wiring (Per Point)', pricing: 'unitBased', base: 399, unit: 299, label: 'point', skill: 2, attrs: ['mounting', 'conductor', 'cable_size', 'phase'], actions: ['New Installation', 'Complete Project'] },
    { id: 'eq_02_rewiring', name: 'Complete / Partial House or Commercial Rewiring', pricing: 'inspectionQuote', base: 499, unit: 0, label: 'survey', skill: 2, attrs: ['phase', 'mounting', 'conductor', 'cable_size'], actions: ['Rewiring', 'Upgradation'] },
  ]},
  _f(3, 'Electrical Points, Extensions & Power Connections', 2, 'New Light, Fan, 6A-32A Power, TV or LAN Point', 'unitBased', 249, 249, 'point', ['mounting', 'mcb_rating', 'cable_size']),
  { id: 'fam_04', num: 4, name: 'Distribution Boards & Consumer Units', minSkill: 4, isActive: true, eq: [
    { id: 'eq_04_spn_db', name: 'Single-Phase SPN / Consumer Distribution Board (2-24 Way)', pricing: 'inspectionQuote', base: 499, unit: 0, label: 'panel', skill: 4, attrs: ['db_ways', 'mounting'], actions: ['New Installation', 'Replacement', 'Rewiring'] },
    { id: 'eq_04_tpn_db', name: 'Three-Phase TPN / Vertical / UPS / Solar Sub-DB (4-48 Way)', pricing: 'inspectionQuote', base: 699, unit: 0, label: 'panel', skill: 4, attrs: ['db_ways', 'phase', 'environment'], actions: ['New Installation', 'Replacement', 'Upgradation'] },
  ]},
  _f(5, 'Main Electrical Panels & Distribution Panels', 10, 'LT Main Panel / MDB / SMDB / PCC / MCC / APFC / VFD / PLC Panel', 'inspectionQuote', 1499, 0, 'panel', ['phase', 'mccb_rating', 'environment'], ['New Installation', 'Commissioning', 'Preventive AMC', 'Site Survey']),
  { id: 'fam_06', num: 6, name: 'Circuit Breakers & Protective Devices', minSkill: 1, isActive: true, eq: [
    { id: 'eq_06_mcb', name: 'MCB — Miniature Circuit Breaker (0.5A to 63A)', pricing: 'unitBased', base: 199, unit: 149, label: 'breaker', skill: 1, attrs: ['poles', 'mcb_rating'], actions: ['New Installation', 'Replacement', 'Fault Diagnosis'] },
    { id: 'eq_06_mccb', name: 'MCCB / ACB — Heavy Switchgear (100A to 800A+)', pricing: 'inspectionQuote', base: 799, unit: 0, label: 'breaker', skill: 4, attrs: ['poles', 'mccb_rating'], actions: ['New Installation', 'Replacement', 'Testing'] },
    { id: 'eq_06_rccb_rcbo', name: 'RCCB / RCBO Earth Leakage & MPCB Relay', pricing: 'unitBased', base: 299, unit: 249, label: 'device', skill: 4, attrs: ['poles', 'rccb_sensitivity', 'mcb_rating'], actions: ['New Installation', 'Replacement', 'Testing'] },
  ]},
  _f(7, 'Switchgear, Contactors, Relays & Control Devices', 4, 'Contactors, Timers, Phase Relays & DOL/Star-Delta Starters', 'inspectionQuote', 499, 0, 'unit', ['phase', 'mccb_rating']),
  _f(8, 'Isolators, Disconnectors & Fuse Systems', 4, 'AC / Solar DC Isolators, Load-Break Switches & HRC Fuses', 'unitBased', 299, 199, 'unit', ['poles', 'mcb_rating', 'environment']),
  _f(9, 'Busbars, Busducts & Rising Mains', 4, 'Copper/Aluminium Busbar Assembly, Sandwich Busduct & Tap-Off Box', 'inspectionQuote', 999, 0, 'section', ['phase', 'mccb_rating', 'conductor']),
  { id: 'fam_10', num: 10, name: 'Electrical Cables & Wires', minSkill: 2, isActive: true, eq: [
    { id: 'eq_10_building_wire', name: 'FRLS / LSZH Copper Building Wire Pulling (0.5-16 sq.mm)', pricing: 'unitBased', base: 349, unit: 35, label: 'metre', skill: 2, attrs: ['conductor', 'cable_size'], actions: ['New Installation', 'Replacement'] },
    { id: 'eq_10_power_armoured', name: 'XLPE / Armoured Underground & Control Cable (10-300 sq.mm)', pricing: 'inspectionQuote', base: 799, unit: 0, label: 'run', skill: 4, attrs: ['conductor', 'cable_size', 'mounting'], actions: ['New Installation', 'Testing', 'Fault Diagnosis'] },
  ]},
  _f(11, 'Cable Accessories, Jointing & Termination', 4, 'Double-Compression Brass Glands, Copper Lugs & Heat-Shrink Jointing', 'unitBased', 499, 399, 'end', ['cable_size', 'environment']),
  _f(12, 'Conduits, Cable Trays, Trunking & Cable Management', 2, 'PVC/GI Conduit Chasing, Perforated/Ladder Trays & Raceways', 'unitBased', 399, 60, 'metre', ['mounting', 'environment']),
  _f(13, 'Modular Switches, Sockets & Accessories', 1, 'Modular 6A-32A Switches, USB-C Plates, Dimmers & Burnt Switchboards', 'unitBased', 149, 99, 'point', ['mounting', 'mcb_rating']),
  _f(14, 'Industrial Plugs, Sockets & Power Connectors', 4, '16A/32A/63A/125A 3-Phase IP67 Interlocked CEE Industrial Sockets', 'unitBased', 349, 299, 'socket', ['phase', 'mcb_rating', 'environment']),
  _f(15, 'Residential Indoor Lighting', 1, 'LED Bulbs, Panels, Downlights, Battens & Concealed Cove Strips', 'unitBased', 149, 119, 'fixture', ['mounting']),
  _f(16, 'Decorative, Architectural & Designer Lighting', 5, 'Crystal Chandeliers, Magnetic Tracks, Grazing & Profile Lighting', 'unitBased', 499, 299, 'fixture', ['mounting']),
  _f(17, 'Office, Retail & Commercial Lighting', 5, '2x2 Office Troffers, Showroom Track Spotlights & Institutional LEDs', 'unitBased', 349, 199, 'fixture', ['mounting']),
  _f(18, 'Industrial, Warehouse & Factory Lighting', 5, 'High-Bay LEDs, Rack Aisle Luminaires & Flameproof Hazardous Lighting', 'inspectionQuote', 699, 0, 'fixture', ['environment', 'phase']),
  _f(19, 'Outdoor, Street & Landscape Lighting', 5, 'Garden Bollards, Poles, IP65 Floodlights, Street & Facade Lighting', 'unitBased', 299, 249, 'fixture', ['environment', 'mounting']),
  _f(20, 'Emergency, Exit & Specialised Safety Lighting', 9, 'Emergency Escape Bulkheads, Running-Man Exit Signs & Central Battery', 'unitBased', 299, 199, 'unit', ['environment', 'mounting']),
  _f(21, 'Lighting Controls, Sensors & Dimming Systems', 5, 'PIR Motion Sensors, 0-10V / DALI Dimming & Astronomical Timers', 'unitBased', 349, 249, 'controller', ['mounting']),
  _f(22, 'Ceiling Fans & Domestic Air Circulation', 1, 'Standard / BLDC / Smart Ceiling Fans, Regulators & Exhaust Fans', 'unitBased', 179, 149, 'fan', ['mounting']),
  _f(23, 'Commercial Fans & Industrial Ventilation', 5, 'HVLS Warehouse Fans, Axial/Jet Exhaust & VFD Air Blowers', 'inspectionQuote', 699, 0, 'unit', ['phase', 'motor_hp']),
  _f(24, 'Earthing, Grounding & Equipotential Bonding', 6, 'Chemical / Copper-Bonded / GI Pipe Earth Pits & Ohm Testing', 'inspectionQuote', 699, 0, 'pit', ['conductor', 'environment']),
  _f(25, 'Lightning Protection Systems', 6, 'Conventional / ESE Air Terminals, Down Conductors & Dedicated Pits', 'inspectionQuote', 999, 0, 'system', ['conductor', 'environment']),
  _f(26, 'Surge Protection & Transient Voltage Protection', 6, 'Type 1 / Type 2 AC SPDs, Solar DC SPDs & Signal Surge Arresters', 'unitBased', 399, 299, 'spd', ['poles', 'phase']),
  _f(27, 'Electrical Metering & Energy Sub-Metering', 4, 'Tenant kWh Sub-Meters, CT / Modbus Meters & Utility Readiness (No Seal Tampering)', 'inspectionQuote', 499, 0, 'meter', ['phase', 'mccb_rating']),
  _f(28, 'Main Supply, Service Connections & Load Management', 4, 'Phase Balancing, Connected Load Survey & 3-Phase Conversion Prep', 'inspectionQuote', 599, 0, 'survey', ['phase', 'mccb_rating']),
  _f(29, 'Voltage Stabilisation & Power Conditioning', 3, 'Mainline / AC Stabilizers, 3-Phase Servo Stabilizers & Isolation Tx', 'unitBased', 299, 249, 'unit', ['phase', 'kva_size']),
  _f(30, 'Power Factor Correction & Harmonic Management', 10, 'APFC Capacitor Banks, Detuned Reactors & Active Harmonic Filters', 'inspectionQuote', 1299, 0, 'panel', ['phase', 'mccb_rating']),
  _f(31, 'Transformers & Transformer Electrical Systems', 10, 'Oil/Dry-Type Transformers, Buchholz/WTI Relays & Testing (Specialist)', 'inspectionQuote', 2499, 0, 'transformer', ['phase', 'kva_size']),
  _f(32, 'Electrical Substations & HT/LT Distribution', 10, '11kV/33kV VCBs, RMUs, Package Substations & HT Terminations (Licensed HT)', 'inspectionQuote', 2999, 0, 'substation', ['mccb_rating', 'environment']),
  _f(33, 'Generators & Generator Electrical Systems', 8, 'DG Set Alternator Wiring, AVR Calibration, Earthing & Load Tests', 'inspectionQuote', 999, 0, 'dg', ['phase', 'kva_size', 'mccb_rating']),
  _f(34, 'Automatic Transfer, Changeover & Generator Sync', 8, 'Manual Changeover, ATS, AMF Panels & Multi-DG Synchronisation', 'inspectionQuote', 799, 0, 'panel', ['phase', 'poles', 'kva_size']),
  _f(35, 'UPS Systems & Critical Backup Power', 3, 'Online Double-Conversion / Modular UPS, Battery Banks & Bypass', 'inspectionQuote', 699, 0, 'ups', ['phase', 'kva_size']),
  _f(36, 'Inverters, Batteries & DC Power Systems', 3, 'Sine-Wave / Hybrid Inverters, Tubular/LiFePO4 Batteries & DC Breakers', 'unitBased', 499, 499, 'inverter', ['kva_size', 'phase']),
  _f(37, 'Solar Photovoltaic Electrical Systems', 7, 'On-Grid / Hybrid Solar PV, ACDB/DCDB, MC4 Strings & Net-Meter Prep', 'inspectionQuote', 799, 0, 'plant', ['solar_kw', 'phase', 'environment']),
  _f(38, 'Battery Energy Storage Systems (BESS) & Hybrid', 7, 'HV LiFePO4 Storage Racks, PCS Bidirectional Inverters & BMS Sync', 'inspectionQuote', 1499, 0, 'bess', ['kva_size', 'solar_kw']),
  _f(39, 'Electric Vehicle Charging Infrastructure', 7, 'Home 3.3-22kW AC Wallboxes, Society Load Balancing & DC Fast Stations', 'inspectionQuote', 599, 0, 'charger', ['ev_kw', 'phase', 'cable_size']),
  { id: 'fam_40', num: 40, name: 'HVAC & Air Conditioning Electrical Systems', minSkill: 3, isActive: true, eq: [
    { id: 'eq_40_res_ac', name: 'Dedicated Split/Cassette AC Point, 25A-32A Starter & Isolator', pricing: 'unitBased', base: 399, unit: 349, label: 'AC point', skill: 3, attrs: ['mcb_rating', 'cable_size', 'mounting'], actions: ['New Installation', 'Replacement', 'Repair'] },
    { id: 'eq_40_hvac_com', name: 'Central VRF/VRV Feeders, Chillers, AHUs & Thermostat Loops', pricing: 'inspectionQuote', base: 899, unit: 0, label: 'unit', skill: 8, attrs: ['phase', 'mccb_rating'], actions: ['New Installation', 'Maintenance', 'Fault Diagnosis'] },
  ]},
  _f(41, 'Electrical Motors & Variable-Speed Drive Systems', 8, '3-Phase Induction/Servo Motors, MPCB, Soft-Starters & VFD Commissioning', 'inspectionQuote', 799, 0, 'motor', ['motor_hp', 'phase']),
  _f(42, 'Water Pumps & Pump Electrical Control Systems', 8, 'Borewell/Booster/Sewage Pump Starters, Float Switches & Dry-Run Guard', 'unitBased', 399, 349, 'pump', ['motor_hp', 'phase']),
  _f(43, 'Lifts, Elevators & Vertical Transport Electricals', 10, 'Lift Power DBs, VVVF Drives & ARD Rescue Device Checks (Lift Specialist)', 'inspectionQuote', 1499, 0, 'lift', ['phase', 'mccb_rating']),
  _f(44, 'Fire Alarm & Fire Detection Electrical Systems', 9, 'Addressable/Conventional FACP Panels, Smoke/Heat Loops & Commissioning', 'inspectionQuote', 999, 0, 'loop', ['phase', 'environment']),
  _f(45, 'Firefighting, Smoke Control & Life-Safety Interfaces', 9, 'Fire/Jockey Pump Panels, Smoke Dampers & Lift/Access Fire Release', 'inspectionQuote', 1499, 0, 'system', ['phase', 'mccb_rating']),
  _f(46, 'CCTV & Video Surveillance Systems', 9, 'IP/PoE Dome, Bullet, PTZ & ANPR Cameras, NVR Racks & Storage', 'unitBased', 399, 299, 'camera', ['environment', 'mounting']),
  _f(47, 'Access Control, Biometric & Door Automation', 9, 'RFID/Biometric Terminals, EM Magnetic Locks, Turnstiles & Boom Barriers', 'unitBased', 499, 399, 'door', ['environment', 'mounting']),
  _f(48, 'Intrusion Detection, Burglar Alarms & Perimeter', 9, 'Alarm Hubs, Shutter/Glass Contacts, Panic Buttons & IR Perimeter Beams', 'unitBased', 499, 249, 'zone', ['environment', 'mounting']),
  _f(49, 'Data Networking & Structured Cabling', 9, 'Cat6/Cat6A Copper, Fiber Splicing, Patch Panels, PoE Switches & Racks', 'unitBased', 349, 199, 'point', ['mounting']),
  _f(50, 'Telecom, Telephone, Intercom & EPABX Systems', 9, 'Video Door Phones, Society Apartment Intercoms & Office IP PBX', 'unitBased', 399, 249, 'extension', ['mounting']),
  _f(51, 'Audio-Visual, Public Address & Digital Signage', 9, 'PA Zone Amplifiers, Ceiling/Horn Speakers, Projectors & Video Walls', 'unitBased', 499, 249, 'speaker', ['mounting']),
  _f(52, 'Smart Home & Residential Electrical Automation', 9, 'Wi-Fi/Zigbee/Matter/KNX Touch Panels, Curtain Motors & Scene Hubs', 'unitBased', 399, 249, 'module', ['mounting']),
  _f(53, 'Building Management Systems (BMS) & Automation', 10, 'DDC Controllers, BACnet/Modbus Gateways & Central Telemetry', 'inspectionQuote', 1499, 0, 'controller', ['phase']),
  _f(54, 'Industrial Automation, PLC, HMI & SCADA Systems', 10, 'PLC I/O Cabinets, Touchscreen HMIs, SCADA Loops & Servo Drives', 'inspectionQuote', 1999, 0, 'system', ['phase']),
  _f(55, 'Instrumentation, Sensors & Process-Control Systems', 10, 'RTDs, 4-20mA Pressure/Flow/Level Transmitters & Marshalling Boxes', 'inspectionQuote', 1499, 0, 'loop', ['environment']),
  _f(56, 'Data Centre, Server Room & Critical Facility Power', 10, 'Dual-Feed A+B PDUs, Modular N+1 UPS, CRAC Cooling & Leak Detection', 'inspectionQuote', 1999, 0, 'rack', ['phase', 'kva_size', 'mccb_rating']),
  _f(57, 'Hospital, Healthcare & Institutional Electricals', 10, 'OT Isolation Transformers, Medical UPS, ICU Panels & Nurse-Call Systems', 'inspectionQuote', 1999, 0, 'unit', ['phase', 'kva_size']),
  _f(58, 'Commercial Kitchen, Laundry & Special Equipment', 10, 'Commercial Induction Ranges, Ovens, Walk-In Freezers & Laundry Panels', 'inspectionQuote', 799, 0, 'machine', ['phase', 'mcb_rating', 'mccb_rating']),
  _f(59, 'External Infrastructure, Common-Area & Site Power', 5, 'Society Feeder Pillars, Basement Timers & Temporary Construction DBs', 'inspectionQuote', 699, 0, 'system', ['phase', 'environment', 'mccb_rating']),
  { id: 'fam_60', num: 60, name: 'Testing, Commissioning, Audits, AMC & Complete Projects', minSkill: 10, isActive: true, eq: [
    { id: 'eq_60_test_audit', name: 'Safety Audit, IR Thermography, Harmonics & Pre-Handover Commissioning', pricing: 'inspectionQuote', base: 1499, unit: 0, label: 'audit', skill: 10, attrs: ['phase', 'mccb_rating'], actions: ['Testing', 'Safety Inspection', 'Site Survey'] },
    { id: 'eq_60_turnkey_project', name: 'Electrical AMC & Turnkey New-Building / Fit-Out Projects + BOQ', pricing: 'inspectionQuote', base: 999, unit: 0, label: 'project', skill: 10, attrs: ['phase', 'mounting', 'conductor'], actions: ['Complete Project', 'Preventive AMC', 'Site Survey'] },
  ]},
];

function getElecCatalog() {
  try {
    const raw = JSON.parse(localStorage.getItem(BOB_ELEC_STORAGE_KEY) || 'null');
    if (Array.isArray(raw) && raw.length >= 60) return raw;
  } catch {}
  return DEFAULT_ELEC_FAMILIES;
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
