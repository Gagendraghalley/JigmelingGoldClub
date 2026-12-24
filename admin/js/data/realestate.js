/* Real Estate Company: portfolio, leases, maintenance tickets and villa plots. Static sample data;
   development names match the public site. */

const RE_INCOME = [2.91, 2.92, 3.02, 3.08, 3.11, 3.18, 3.22, 3.27, 3.31, 3.42, 3.51, 3.6]; // Nu. million per month
const RE_KPI = { renew: 5, util: 81, utilPrev: 78, maint: 418000, maintPrev: 452000 };

const PORTFOLIO = [
  { id: 'fv', n: 'Fairway Villas', type: 'Residential', sub: 'Villas around the lake', units: 12, occ: 9, rent: 1260000, st: 'Active' },
  { id: 'rh', n: 'Riverfront Homes', type: 'Residential', sub: 'River villas and townhouses', units: 8, occ: 7, rent: 610000, st: 'Active' },
  { id: 'fe', n: 'Foothill Estates', type: 'Residential', sub: 'Terraced hillside villas', units: 6, occ: 4, rent: 420000, st: 'Active' },
  { id: 'ca', n: 'Clubhouse Arcade', type: 'Commercial', sub: 'Retail units by the clubhouse', units: 10, occ: 8, rent: 486000, st: 'Active' },
  { id: 'bs', n: 'GMC Business Suites', type: 'Commercial', sub: 'Serviced offices', units: 14, occ: 13, rent: 572000, st: 'Active' },
  { id: 'sr', n: 'Staff residences', type: 'Residential', sub: 'Group staff housing', units: 24, occ: 22, rent: 252000, st: 'Active' },
];

const LEASES = [
  { id: 'L-R03', unit: 'Clubhouse Arcade R-03', tenant: 'Mountain Brew Café', end: '2027-01-14', rent: 58000, st: 'Renewal due' },
  { id: 'L-B11', unit: 'Business Suites 11', tenant: 'Peaktop Engineering', end: '2027-01-31', rent: 46000, st: 'In review' },
  { id: 'L-FV07', unit: 'Fairway Villa 7', tenant: 'Sarah Lindqvist', end: '2027-02-15', rent: 145000, st: 'Renewal due' },
  { id: 'L-R07', unit: 'Clubhouse Arcade R-07', tenant: 'Druk Crafts Gallery', end: '2027-03-01', rent: 44000, st: 'Sent' },
  { id: 'L-RH2', unit: 'Riverfront Home 2', tenant: 'Wei Chen', end: '2027-03-20', rent: 82000, st: 'Sent' },
];

const TICKETS = [
  { id: 'T-884', t: 'Water heater not working', where: 'Fairway Villa 3', pri: 'High', st: 'Open', h: 5 },
  { id: 'T-883', t: 'Gate intercom faulty', where: 'Riverfront Homes', pri: 'Medium', st: 'Open', h: 9 },
  { id: 'T-881', t: 'Shop-front shutter jammed', where: 'Clubhouse Arcade R-05', pri: 'High', st: 'Open', h: 20 },
  { id: 'T-880', t: 'Air-conditioning service', where: 'Business Suites, 2nd floor', pri: 'Low', st: 'In progress', h: 26 },
  { id: 'T-879', t: 'Roof leak after storm', where: 'Staff residences, block B', pri: 'High', st: 'In progress', h: 40 },
  { id: 'T-877', t: 'Common-area lighting', where: 'Foothill Estates', pri: 'Medium', st: 'In progress', h: 52 },
  { id: 'T-875', t: 'Pest control, quarterly', where: 'Staff residences', pri: 'Low', st: 'Done', h: 70 },
  { id: 'T-874', t: 'Lift inspection', where: 'Business Suites', pri: 'Medium', st: 'Done', h: 75 },
  { id: 'T-871', t: 'Repaint villa terrace', where: 'Fairway Villa 9', pri: 'Low', st: 'Done', h: 96 },
];

// Fairway Villas plots, numbered as on the public site's plan (sample states).
const PLOTS = [
  ['Ridge', 'Leased'], ['Ridge', 'Leased'], ['Ridge', 'Leased'], ['Ridge', 'Reserved'], ['Ridge', 'Leased'],
  ['Courtyard', 'Leased'], ['Courtyard', 'Leased'], ['Courtyard', 'Reserved'], ['Courtyard', 'Available'],
  ['Lakeside', 'Leased'], ['Lakeside', 'Leased'], ['Lakeside', 'Leased'],
].map(([t, st], i) => ({ n: i + 1, t, st }));
