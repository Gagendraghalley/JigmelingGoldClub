/* Mining Company: production against the approved limit, stockpiles, dispatches, quality tests,
   environmental monitoring and equipment. Static sample data. */

const MINES = {
  kpi: { prod: 18400, prodPrev: 24600, limit: 25000, sales: 16900, salesPrev: 22300, unitCost: 412, unitCostPrev: 398, rev: 6510000, quality: 96.8, qualityPrev: 97.9 },
  prod: [21.5, 22.8, 24.1, 23.0, 15.6, 7.2, 4.8, 6.1, 13.9, 23.4, 24.6, 18.4], // thousand tonnes per month
};

const MSTOCK = [
  { l: 'Washed sand', t: 4200, cap: 6000 },
  { l: 'Aggregates, 20 mm', t: 3150, cap: 5000 },
  { l: 'Gravel', t: 2780, cap: 4000 },
  { l: 'Crushed stone', t: 1240, cap: 3000 },
  { l: 'Boulders', t: 610, cap: 1500 },
];

const DISPATCH = [
  { id: 'DN-5521', t: '07:40', truck: 'BP-2-A4417', mat: 'Washed sand', tn: 15, to: 'Golf course, hole 14 bunkers', cust: 'Golf Course Company', k: 'golf', st: 'Completed' },
  { id: 'DN-5522', t: '08:05', truck: 'BP-2-A3109', mat: 'Aggregates, 20 mm', tn: 15, to: 'Gelephu town', cust: 'Sarpang Road Works Pvt Ltd', k: 'ext', st: 'Completed' },
  { id: 'DN-5523', t: '08:30', truck: 'BP-2-A4417', mat: 'Washed sand', tn: 15, to: 'Golf course, hole 14 bunkers', cust: 'Golf Course Company', k: 'golf', st: 'Completed' },
  { id: 'DN-5524', t: '09:10', truck: 'BP-2-A2876', mat: 'Gravel', tn: 12, to: 'Riverfront Homes', cust: 'Real Estate Company', k: 're', st: 'Dispatched' },
  { id: 'DN-5525', t: '09:45', truck: 'BP-2-A3109', mat: 'Crushed stone', tn: 15, to: 'Sarpang', cust: 'Lhomon Constructions', k: 'ext', st: 'Dispatched' },
  { id: 'DN-5526', t: '10:20', truck: 'BP-2-A5530', mat: 'Boulders', tn: 10, to: 'Riverfront embankment', cust: 'GMC Infrastructure Division', k: 'ext', st: 'Loading' },
  { id: 'DN-5527', t: '11:00', truck: 'BP-2-A2876', mat: 'Aggregates, 20 mm', tn: 15, to: 'Gelephu town', cust: 'Sarpang Road Works Pvt Ltd', k: 'ext', st: 'Scheduled' },
];

const MTESTS = [
  { id: 'MQ-1187', mat: 'Washed sand', test: 'Silt content', res: '4.6%', lim: '≤ 3%', st: 'Fail' },
  { id: 'MQ-1186', mat: 'Aggregates, 20 mm', test: 'Aggregate crushing value', res: '24%', lim: '≤ 30%', st: 'Pass' },
  { id: 'MQ-1185', mat: 'Aggregates, 20 mm', test: 'Gradation (sieve analysis)', res: 'Within band', lim: 'Zone II', st: 'Pass' },
  { id: 'MQ-1184', mat: 'Gravel', test: 'Flakiness index', res: '18%', lim: '≤ 25%', st: 'Pass' },
  { id: 'MQ-1183', mat: 'Crushed stone', test: 'Water absorption', res: '1.1%', lim: '≤ 2%', st: 'Pass' },
];

// Readings against permit limits (sample). For rehabilitation, the target is a minimum.
const MENV = [
  { l: 'Dust at site boundary (PM10)', v: 86, lim: 100, u: 'µg/m³' },
  { l: 'Noise at site boundary', v: 64, lim: 75, u: 'dB(A)' },
  { l: 'River turbidity downstream', v: 38, lim: 50, u: 'NTU' },
  { l: 'Water reused in washing', v: 72, lim: 60, u: '%', min: true },
  { l: 'Land rehabilitated this year', v: 1.8, lim: 2.5, u: 'ha', min: true },
];

const MFLEET = [
  { n: 'Excavator, 20 t', id: 'EX-01', st: 'In use', hrs: 1840 },
  { n: 'Excavator, 20 t', id: 'EX-02', st: 'In use', hrs: 1612 },
  { n: 'Excavator, 30 t', id: 'EX-03', st: 'Out of order', hrs: 2210, note: 'Hydraulic pump, parts due 29 Dec' },
  { n: 'Wheel loader', id: 'WL-01', st: 'In use', hrs: 1390 },
  { n: 'Wheel loader', id: 'WL-02', st: 'Available', hrs: 920 },
  { n: 'Screening plant', id: 'SP-01', st: 'In use', hrs: 2480 },
  { n: 'Tipper trucks', id: '8 units', st: 'In use', hrs: null, note: '6 on the road, 2 at the pit' },
];
