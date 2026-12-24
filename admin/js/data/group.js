/* Group-level data: the five companies, Royal Project funding, the golf course development budget,
   monthly revenue and operating cost, inter-company transactions, receivables, activity and alerts.

   FUNDS, BUDGET.total, PENDING_BILLS, ALLOCATION and EXCLUDED come from the business plan
   (financial report at 31 October 2026, revised budget of 18 November 2026).
   Everything else is static sample data for the design. Replace each constant with an API call later. */

// The five subsidiaries, in the fixed order their chart colours were validated in.
const ENT = {
  golf: { n: 'Golf Course', full: 'Golf Course Company', c: '#16865a', r: 'golf', icon: 'flag', lead: 'Tandin Wangdi', role: 'Golf Course Manager', does: 'Golf course, driving range, golf academy and sporting operations' },
  hotel: { n: 'Hospitality', full: 'Hotel and Hospitality Company', c: '#c8962a', r: 'hotel', icon: 'bed', lead: 'Dechen Yangzom', role: 'Hotel General Manager', does: 'Hotel, villas, accommodation, food and beverage and recreation' },
  nursery: { n: 'Nursery', full: 'Nursery and Landscaping Company', c: '#2a7cc4', r: 'nursery', icon: 'leaf', lead: 'Pema Wangmo', role: 'Nursery Manager', does: 'Nursery, plantation, turf, landscaping and horticulture' },
  mines: { n: 'Mining', full: 'Mining Company', c: '#bd5530', r: 'mines', icon: 'mountain', lead: 'Sangay Tenzin', role: 'Mining Manager', does: 'Approved extraction, processing and supply of construction materials' },
  re: { n: 'Real estate', full: 'Real Estate Company', c: '#7b52bd', r: 'realestate', icon: 'building', lead: 'Kinley Penjor', role: 'Real Estate Manager', does: 'Property development, leasing, commercial properties and property management' },
};
const EK = Object.keys(ENT);
const PARENT = { n: 'Parent', full: 'Royal Jigmeling Golf Club (parent)', c: '#6b746e', icon: 'grid' };
const EXT = { n: 'External', full: 'External customer', c: '#a8a191' }; // customers outside the group ('ext')
const entOf = k => ENT[k] || (k === 'ext' ? EXT : PARENT);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL = MONTHS.map(m => m + ' 2026');

// Revenue by company, Nu. million per month, January to December 2026 (sample).
// Golf and mining follow the dry season; the monsoon (June to August) slows both.
const REVENUE = {
  golf: [1.62, 1.84, 2.11, 1.93, 1.38, 0.91, 0.72, 0.81, 1.24, 2.18, 2.61, 2.44],
  hotel: [3.92, 4.18, 4.63, 4.41, 3.62, 2.84, 2.51, 2.73, 3.38, 4.82, 5.31, 5.64],
  nursery: [0.78, 0.86, 1.02, 1.18, 1.41, 1.63, 1.52, 1.31, 1.12, 0.98, 0.91, 0.82],
  mines: [5.81, 6.12, 6.43, 6.02, 4.21, 2.08, 1.62, 1.94, 3.81, 6.33, 6.82, 6.51],
  re: [2.91, 2.92, 3.02, 3.08, 3.11, 3.18, 3.22, 3.27, 3.31, 3.42, 3.51, 3.6],
};
// Group operating cost, Nu. million per month (sample).
const OPEX = [9.42, 9.71, 10.18, 9.86, 8.94, 8.12, 7.81, 7.98, 8.66, 10.14, 10.82, 10.91];

// Royal Project funding position at 31 October 2026 (business plan, section 11.4).
const FUNDS = {
  asOf: '31 Oct 2026',
  assured: 1e9, // up to Nu. 100 crore
  received: 109980000,
  interest: 1156292.98,
  available: 111136292.98,
  spent: 97149909.12,
  balance: 13986383.86,
  pending: 34662470,
  shortfall: 20676086.14,
};

// Pending bills recorded in the same report.
const PENDING_BILLS = [
  { id: 'BILL-0418', to: 'SGDC', what: 'Certified bill, course earthworks and shaping', amt: 19692470, date: '2026-10-21', st: 'Awaiting funds' },
  { id: 'BILL-0412', to: 'Ugyen Trading Private Limited', what: 'Certified bill, sand and aggregates supply', amt: 14970000, date: '2026-10-09', st: 'Awaiting funds' },
];

// Golf course development budget, revised 18 November 2026: Nu. 877,908,417.01.
// The split into lines and the amount spent on each are sample figures that add up to the recorded totals.
const BUDGET = {
  total: 877908417.01,
  date: '18 Nov 2026',
  lines: [
    { n: 'Fairway preparation and shaping', b: 132500000, s: 18900000 },
    { n: 'Civil works and internal roads', b: 108300000, s: 10700000 },
    { n: 'Irrigation', b: 96500000, s: 2100000 },
    { n: 'Lakes', b: 71800000, s: 9600000 },
    { n: 'Grassing', b: 64200000, s: 4100000 },
    { n: 'Sand', b: 58400000, s: 7200000 },
    { n: 'Professional services', b: 48600000, s: 21400000 },
    { n: 'Water and power infrastructure', b: 44700000, s: 400000 },
    { n: 'Salaries', b: 42600000, s: 8900000 },
    { n: 'Aggregates', b: 39700000, s: 5800000 },
    { n: 'Machinery rentals', b: 36900000, s: 6400000 },
    { n: 'Landscaping', b: 34200000, s: 900000 },
    { n: 'Driving range development', b: 27300000, s: 149909.12 },
    { n: 'Maintenance equipment', b: 25900000, s: 0 },
    { n: 'Golf carts', b: 22400000, s: 0 },
    { n: 'Fertilisers', b: 12800000, s: 600000 },
    { n: 'Signage', b: 6100000, s: 0 },
    { n: 'Other and contingency', b: 5008417.01, s: 0 },
  ],
};

// Left out of the golf course budget; to be budgeted under the relevant company (section 11.3).
const EXCLUDED = ['Clubhouse and its landscaping', 'Boutique hotel, at least 40 rooms', 'Twelve villas', 'Recreational centre', 'Swimming pool', 'Tennis court', 'Basketball court', 'Gymnasium', 'Pickleball facilities'];

// Recommended order of investment (section 11.2) and where each stands (status is sample).
const ALLOCATION = [
  { n: 'Complete the 18-hole golf course', k: 'golf', st: 'In progress', p: 41 },
  { n: 'Complete and open the driving range', k: 'golf', st: 'In progress', p: 18 },
  { n: 'Utilities, irrigation, drainage and supporting infrastructure', k: 'golf', st: 'In progress', p: 14 },
  { n: 'Course maintenance equipment and operational facilities', k: 'golf', st: 'Planned', p: 0 },
  { n: 'Hospitality infrastructure', k: 'hotel', st: 'Feasibility', p: 0 },
  { n: 'Nursery and landscaping facilities', k: 'nursery', st: 'Feasibility', p: 0 },
  { n: 'Approved mining infrastructure and equipment', k: 'mines', st: 'Pending', p: 0 },
  { n: 'Approved real estate development', k: 're', st: 'Feasibility', p: 0 },
];

// Transactions between group companies (sample).
const INTERCO = [
  { id: 'IC-2291', from: 'nursery', to: 'golf', what: 'Bermuda turf and fairway sprigs, 12,400 m²', amt: 1054000, st: 'Invoiced' },
  { id: 'IC-2288', from: 'mines', to: 'golf', what: 'Washed sand for bunkers and greens, 620 t', amt: 527000, st: 'Settled' },
  { id: 'IC-2284', from: 'hotel', to: 'golf', what: 'Stay-and-play package green fees, November', amt: 286500, st: 'Settled' },
  { id: 'IC-2280', from: 'parent', to: 'all', what: 'Shared services: finance, HR, IT and legal, Q4', amt: 1840000, st: 'Invoiced' },
  { id: 'IC-2276', from: 'nursery', to: 'hotel', what: 'Lobby and event plant hire, December', amt: 64800, st: 'Pending' },
  { id: 'IC-2271', from: 'mines', to: 're', what: 'Aggregates for Riverfront Homes footings, 340 t', amt: 612000, st: 'Pending' },
];

// Money owed to the group, by age (sample, Nu.).
const RECEIVABLES = [
  { l: '0–30 days', v: 4820000 },
  { l: '31–60 days', v: 1960000 },
  { l: '61–90 days', v: 740000 },
  { l: 'Over 90 days', v: 385000 },
];
const DEBTORS = [
  { n: 'Sarpang Road Works Pvt Ltd', k: 'mines', amt: 1420000, days: 38 },
  { n: 'GMC Infrastructure Division', k: 'nursery', amt: 960000, days: 22 },
  { n: 'Himal Tours and Treks', k: 'hotel', amt: 418000, days: 64 },
  { n: 'Lhomon Constructions', k: 'mines', amt: 385000, days: 97 },
];

// Recent activity across the group, hours ago (sample).
const ACTIVITY = [
  { k: 'parent', h: .4, t: '<b>Finance</b> sent the SGDC certified bill of Nu. 19.69M to the Board for approval' },
  { k: 'golf', h: 1.2, t: '<b>Tee sheet</b> is 86% full for Saturday; morning slots are sold out' },
  { k: 'hotel', h: 2.5, t: '<b>Fairway Lodge</b> confirmed a corporate block of 14 rooms for 9–12 January' },
  { k: 'mines', h: 3.1, t: '<b>Quality test</b> MQ-1187 on washed sand failed the silt limit; batch held' },
  { k: 'nursery', h: 5.6, t: '<b>Propagation</b> batch PB-306 (Bermuda turf) moved to hardening' },
  { k: 're', h: 8.2, t: '<b>Lease renewal</b> for Clubhouse Arcade unit R-03 sent to the tenant' },
  { k: 'parent', h: 21, t: '<b>Monthly report</b> for November submitted by the Golf Course Company' },
  { k: 'golf', h: 27, t: '<b>Winter Open</b> registrations reached 72 of 96 places' },
];

// Things that need attention soon (sample, except the bills and funding gap).
const ALERTS = [
  { tone: 'bad', icon: 'wallet', t: 'Pending bills exceed the available balance', s: 'Nu. 34.66M owed against Nu. 13.99M available; shortfall Nu. 20.68M', r: 'finance' },
  { tone: 'warn', icon: 'shield', t: 'Mining licence still under review', s: 'Extraction is limited to the trial permit until it is granted', r: 'compliance' },
  { tone: 'warn', icon: 'file', t: 'December monthly reports due 5 January', s: '2 of 6 entities have started; none submitted', r: 'reports' },
  { tone: 'warn', icon: 'building', t: 'Five leases end in the next 90 days', s: 'First: Clubhouse Arcade R-03 on 14 January', r: 'realestate' },
  { tone: 'info', icon: 'leaf', t: 'Three plants below reorder level', s: 'Tree fern, red maple and column cactus', r: 'nursery' },
];
