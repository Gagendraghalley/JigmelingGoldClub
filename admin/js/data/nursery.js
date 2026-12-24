/* Nursery and Landscaping Company: sites, stock, propagation batches, landscaping contracts, sales.
   Static sample data; nursery names and plants match the public site. */

const NURSERY = {
  kpi: { stock: 18420, propagated: 2350, propagatedPrev: 2110, survival: 91.4, survivalPrev: 89.8, ext: 820000, extPrev: 910000, contracts: 7, margin: 24, marginPrev: 22 },
  // Nu. million per month: plants and turf supplied to the golf course, and sales to outside customers.
  toGolf: [0.31, 0.36, 0.44, 0.52, 0.66, 0.81, 0.78, 0.64, 0.49, 0.37, 0.29, 0.24],
  external: [0.47, 0.50, 0.58, 0.66, 0.75, 0.82, 0.74, 0.67, 0.63, 0.61, 0.62, 0.58],
};

const NSITES = [
  { n: 'Jigmeling Nursery', at: 'Royal Jigmeling Golf Club', cap: 12000, stock: 9850, beds: 42, shade: 6, staff: 18 },
  { n: 'Riverfront Garden Centre', at: 'Riverfront, GMC', cap: 6000, stock: 4870, beds: 18, shade: 3, staff: 7 },
  { n: 'Foothill Dryland Nursery', at: 'Foothills, GMC', cap: 5000, stock: 3700, beds: 14, shade: 2, staff: 5 },
];

const STOCK = [
  { id: 'turf', n: 'Bermuda turf (Tifway 419)', cat: 'Turf', site: 'Jigmeling', qty: 5200, unit: 'm²', re: 2000, price: 85 },
  { id: 'zoysia', n: 'Zoysia grass', cat: 'Turf', site: 'Jigmeling', qty: 1850, unit: 'm²', re: 1000, price: 110 },
  { id: 'periwinkle', n: 'Periwinkle', cat: 'Flowering', site: 'Jigmeling', qty: 2600, unit: 'pots', re: 600, price: 220 },
  { id: 'daisy', n: 'Meadow daisy', cat: 'Flowering', site: 'Riverfront', qty: 1480, unit: 'pots', re: 500, price: 180 },
  { id: 'rose', n: 'White garden rose', cat: 'Flowering', site: 'Riverfront', qty: 410, unit: 'pots', re: 150, price: 850 },
  { id: 'fern', n: 'Forest fern', cat: 'Foliage', site: 'Riverfront', qty: 1120, unit: 'pots', re: 300, price: 480 },
  { id: 'palm', n: 'Areca palm', cat: 'Tree', site: 'Jigmeling', qty: 455, unit: 'plants', re: 120, price: 1900 },
  { id: 'agave', n: 'Blue agave', cat: 'Succulent', site: 'Foothill', qty: 640, unit: 'plants', re: 150, price: 950 },
  { id: 'frangipani', n: 'Frangipani', cat: 'Flowering', site: 'Riverfront', qty: 168, unit: 'plants', re: 80, price: 1400 },
  { id: 'cactus', n: 'Column cactus', cat: 'Succulent', site: 'Foothill', qty: 26, unit: 'plants', re: 40, price: 1250 },
  { id: 'maple', n: 'Red maple', cat: 'Tree', site: 'Foothill', qty: 12, unit: 'plants', re: 30, price: 3800 },
  { id: 'treefern', n: 'Tree fern', cat: 'Foliage', site: 'Jigmeling', qty: 14, unit: 'plants', re: 25, price: 2600 },
  { id: 'chirpine', n: 'Chir pine saplings', cat: 'Tree', site: 'Foothill', qty: 980, unit: 'saplings', re: 300, price: 160 },
  { id: 'compost', n: 'Compost, screened', cat: 'Soil', site: 'Jigmeling', qty: 86, unit: 'm³', re: 40, price: 1800 },
];
// Healthy above reorder level; Low at or under it; Critical under half of it.
const stockState = s => s.qty < s.re / 2 ? 'Critical' : s.qty <= s.re ? 'Low' : 'Healthy';

const BATCHES = [
  { id: 'PB-306', n: 'Bermuda turf sprigs', sown: '2026-11-02', qty: 18000, germ: 94, stage: 'Hardening', ready: '2027-01-10' },
  { id: 'PB-311', n: 'Periwinkle', sown: '2026-11-18', qty: 3200, germ: 88, stage: 'Hardening', ready: '2026-12-30' },
  { id: 'PB-314', n: 'Chir pine', sown: '2026-11-25', qty: 1500, germ: 71, stage: 'Germination', ready: '2027-04-15' },
  { id: 'PB-317', n: 'Red maple, grafted', sown: '2026-12-02', qty: 120, germ: 63, stage: 'Germination', ready: '2027-06-01' },
  { id: 'PB-319', n: 'Ranunculus bulbs', sown: '2026-12-09', qty: 2400, germ: 0, stage: 'Germination', ready: '2027-02-20' },
  { id: 'PB-298', n: 'Meadow daisy', sown: '2026-10-12', qty: 2800, germ: 92, stage: 'Ready', ready: '2026-12-15' },
];

const CONTRACTS = [
  { id: 'LC-041', client: 'Golf Course Company', k: 'golf', site: 'Holes 10–12 grassing', val: 4200000, p: 38, due: '2027-03-31', st: 'In progress' },
  { id: 'LC-039', client: 'Hotel and Hospitality Company', k: 'hotel', site: 'Fairway Lodge entrance gardens', val: 860000, p: 72, due: '2027-01-20', st: 'In progress' },
  { id: 'LC-037', client: 'GMC Infrastructure Division', k: 'ext', site: 'Riverfront promenade planting', val: 2350000, p: 55, due: '2027-02-28', st: 'In progress' },
  { id: 'LC-036', client: 'Lhomon Constructions', k: 'ext', site: 'Show-home landscaping, Gelephu', val: 540000, p: 90, due: '2026-12-31', st: 'In progress' },
  { id: 'LC-034', client: 'Real Estate Company', k: 're', site: 'Riverfront Homes common gardens', val: 1180000, p: 24, due: '2027-04-30', st: 'In progress' },
  { id: 'LC-033', client: 'Sarpang Dzongkhag School', k: 'ext', site: 'School grounds tree planting', val: 290000, p: 100, due: '2026-12-10', st: 'Completed' },
  { id: 'LC-032', client: 'Golf Course Company', k: 'golf', site: 'Driving range perimeter screening', val: 640000, p: 12, due: '2027-05-15', st: 'In progress' },
];
