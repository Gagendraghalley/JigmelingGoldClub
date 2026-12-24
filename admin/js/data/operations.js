/* Operations: bookings and orders from the website, customers, people and console users.
   Static sample data. Booking types match what the public site lets visitors request. */

const BOOKINGS = [
  { id: 'RJ-24117', who: 'James Whitfield', k: 'hotel', type: 'Room', item: 'Fairway Lodge, executive suite, 4 nights', d: '2026-12-24', amt: 57600, ch: 'Website', st: 'Confirmed', h: 30 },
  { id: 'RJ-24116', who: 'Sarpang Road Works Pvt Ltd', k: 'mines', type: 'Quotation', item: 'Aggregates 20 mm, 300 t to Gelephu town', d: '2026-12-29', amt: 585000, ch: 'Website', st: 'Received', h: 2 },
  { id: 'RJ-24115', who: 'Aiko Tanaka', k: 'golf', type: 'Tee time', item: '18 holes, 2 players, 08:00', d: '2026-12-24', amt: 16400, ch: 'Website', st: 'Confirmed', h: 26 },
  { id: 'RJ-24114', who: 'Peaktop Engineering', k: 'hotel', type: 'Group stay', item: '7 rooms, 3 nights, corporate rate', d: '2027-01-09', amt: 128100, ch: 'Email', st: 'Confirmed', h: 5 },
  { id: 'RJ-24113', who: 'Karma Choki', k: 'golf', type: 'Academy', item: 'Junior golf development, 10 sessions', d: '2026-12-26', amt: 3500, ch: 'Front desk', st: 'Confirmed', h: 8 },
  { id: 'RJ-24112', who: 'Mountain Brew Café', k: 'nursery', type: 'Wholesale order', item: '60 periwinkle, 20 forest fern', d: '2026-12-27', amt: 20304, ch: 'Website', st: 'Received', h: 4 },
  { id: 'RJ-24111', who: 'Tshering Lhamo', k: 'golf', type: 'Sports court', item: 'Tennis court, 2 hours', d: '2026-12-25', amt: 1200, ch: 'Website', st: 'Confirmed', h: 11 },
  { id: 'RJ-24110', who: 'Lhomon Constructions', k: 'mines', type: 'Quotation', item: 'Crushed stone 120 t, washed sand 80 t', d: '2027-01-04', amt: 268000, ch: 'Phone', st: 'Received', h: 7 },
  { id: 'RJ-24109', who: 'Wei Chen', k: 're', type: 'Viewing', item: 'Riverfront Homes, river villa', d: '2026-12-28', amt: 0, ch: 'Website', st: 'Confirmed', h: 15 },
  { id: 'RJ-24108', who: 'Wangmo and Dorji families', k: 'hotel', type: 'Event', item: 'Wedding, 260 guests, lakeside lawn', d: '2027-01-29', amt: 1840000, ch: 'Walk-in', st: 'Confirmed', h: 50 },
  { id: 'RJ-24107', who: 'GMC Infrastructure Division', k: 'nursery', type: 'Landscaping', item: 'Riverfront promenade, phase 2 survey', d: '2027-01-06', amt: 2500, ch: 'Email', st: 'Received', h: 20 },
  { id: 'RJ-24106', who: 'Rahul Mehta', k: 'golf', type: 'Tee time', item: '9 holes, 2 players, 07:15', d: '2026-12-24', amt: 5000, ch: 'Website', st: 'Completed', h: 44 },
  { id: 'RJ-24105', who: 'Priya Nair', k: 'hotel', type: 'Room', item: 'Fairway Lodge, premium, 3 nights', d: '2026-12-21', amt: 22500, ch: 'Online travel agent', st: 'Completed', h: 80 },
  { id: 'RJ-24104', who: 'Dorji Wangda', k: 'golf', type: 'Machine hire', item: 'Excavator with operator, 3 days', d: '2027-01-05', amt: 54000, ch: 'Website', st: 'Received', h: 26 },
  { id: 'RJ-24103', who: 'Mark Ellison', k: 'hotel', type: 'Room', item: 'Riverfront Hotel, deluxe, 2 nights', d: '2026-12-22', amt: 8500, ch: 'Tour operator', st: 'Completed', h: 98 },
  { id: 'RJ-24102', who: 'Sonam Choden', k: 'nursery', type: 'Retail order', item: '4 white garden roses, delivery to Gelephu', d: '2026-12-20', amt: 3700, ch: 'Website', st: 'Completed', h: 120 },
  { id: 'RJ-24101', who: 'Kunzang Wangdi', k: 're', type: 'Register interest', item: 'Foothill Estates, hillside villa', d: '2026-12-19', amt: 0, ch: 'Website', st: 'Cancelled', h: 140 },
  { id: 'RJ-24100', who: 'Himal Tours and Treks', k: 'golf', type: 'Package', item: 'Stay and play, 4 golfers, 3 nights', d: '2027-01-12', amt: 96800, ch: 'Tour operator', st: 'Received', h: 31 },
];
const BOOKING_ST = ['Received', 'Confirmed', 'Completed', 'Cancelled'];

const CUSTOMERS = [
  { id: 'C-0912', n: 'Tashi Dorji', seg: 'Golf member', from: 'Domestic', ks: ['golf', 'hotel'], ltv: 284000, last: '2026-12-24', st: 'Active' },
  { id: 'C-0938', n: 'Peaktop Engineering', seg: 'Corporate', from: 'Domestic', ks: ['hotel', 'golf', 're'], ltv: 1260000, last: '2026-12-23', st: 'Active' },
  { id: 'C-0941', n: 'Aiko Tanaka', seg: 'Golf member', from: 'International', ks: ['golf', 'hotel'], ltv: 342000, last: '2026-12-24', st: 'Active' },
  { id: 'C-0955', n: 'Sarpang Road Works Pvt Ltd', seg: 'Contractor', from: 'Domestic', ks: ['mines'], ltv: 4820000, last: '2026-12-24', st: 'Active' },
  { id: 'C-0967', n: 'James Whitfield', seg: 'Hotel guest', from: 'International', ks: ['hotel', 'golf'], ltv: 118000, last: '2026-12-24', st: 'Active' },
  { id: 'C-0973', n: 'GMC Infrastructure Division', seg: 'Government', from: 'Domestic', ks: ['nursery', 'mines'], ltv: 3410000, last: '2026-12-20', st: 'Active' },
  { id: 'C-0980', n: 'Mountain Brew Café', seg: 'Tenant', from: 'Domestic', ks: ['re', 'nursery'], ltv: 712000, last: '2026-12-24', st: 'Active' },
  { id: 'C-0988', n: 'Himal Tours and Treks', seg: 'Tour operator', from: 'Domestic', ks: ['hotel', 'golf'], ltv: 986000, last: '2026-12-23', st: 'Watch' },
  { id: 'C-0991', n: 'Lhomon Constructions', seg: 'Contractor', from: 'Domestic', ks: ['mines', 'nursery'], ltv: 1640000, last: '2026-12-23', st: 'Overdue' },
  { id: 'C-1004', n: 'Sarah Lindqvist', seg: 'Tenant', from: 'International', ks: ['re', 'hotel'], ltv: 1450000, last: '2026-12-18', st: 'Active' },
  { id: 'C-1012', n: 'Karma Choki', seg: 'Golf member', from: 'Domestic', ks: ['golf'], ltv: 96000, last: '2026-12-24', st: 'Active' },
  { id: 'C-1019', n: 'Wei Chen', seg: 'Tenant', from: 'International', ks: ['re'], ltv: 410000, last: '2026-12-22', st: 'Active' },
  { id: 'C-1026', n: 'Priya Nair', seg: 'Hotel guest', from: 'International', ks: ['hotel'], ltv: 22500, last: '2026-12-21', st: 'Active' },
  { id: 'C-1031', n: 'Kunzang Wangdi', seg: 'Prospect', from: 'Domestic', ks: ['re'], ltv: 0, last: '2026-12-19', st: 'New' },
];
const CUST_KPI = { total: 1284, totalPrev: 1238, members: 412, corporate: 38, repeat: 41, repeatPrev: 38 };
const CUST_BY_ENT = { golf: 486, hotel: 702, nursery: 214, mines: 96, re: 118 }; // customers with at least one booking or order
const CUST_FROM = [{ l: 'Domestic', v: 742 }, { l: 'International', v: 318 }, { l: 'Corporate and institutional', v: 156 }, { l: 'Government', v: 68 }];

// People: headcount and the key positions from the business plan (section 14), sample numbers.
const HEADCOUNT = { parent: 22, golf: 86, hotel: 74, nursery: 30, mines: 24, re: 12 };
const POSITIONS = [
  { k: 'parent', roles: 'Chief Executive, Company Secretary, Finance, Legal, HR, Procurement and Compliance', filled: 22, plan: 26 },
  { k: 'golf', roles: 'Golf Course Manager, Superintendent, Golf Professionals, Greenkeepers and Operations Staff', filled: 86, plan: 92 },
  { k: 'hotel', roles: 'General Manager, Front Office, Housekeeping, Food and Beverage and Maintenance Staff', filled: 74, plan: 78 },
  { k: 'nursery', roles: 'Nursery Manager, Horticulturist, Nursery Supervisors and Landscaping Staff', filled: 30, plan: 31 },
  { k: 'mines', roles: 'Mining Manager, Engineers, Site Supervisors, Equipment Operators and Safety Personnel', filled: 24, plan: 27 },
  { k: 're', roles: 'Real Estate Manager, Property Officers, Facility Management and Leasing Staff', filled: 12, plan: 14 },
];
const PIPELINE = [{ l: 'Applied', v: 86 }, { l: 'Screened', v: 41 }, { l: 'Interviewed', v: 18 }, { l: 'Offered', v: 5 }, { l: 'Hired', v: 3 }];
const OPENINGS = [
  { id: 'REQ-077', role: 'Golf Course Superintendent', k: 'golf', type: 'Contract, 3 years', apps: 14, st: 'In review', d: 21 },
  { id: 'REQ-079', role: 'Mine Safety Officer', k: 'mines', type: 'Permanent', apps: 9, st: 'Open', d: 12 },
  { id: 'REQ-080', role: 'Sous Chef', k: 'hotel', type: 'Permanent', apps: 22, st: 'Open', d: 9 },
  { id: 'REQ-081', role: 'Procurement Officer', k: 'parent', type: 'Permanent', apps: 31, st: 'Open', d: 6 },
  { id: 'REQ-082', role: 'Irrigation Technician', k: 'nursery', type: 'Permanent', apps: 7, st: 'Open', d: 4 },
  { id: 'REQ-083', role: 'Leasing Officer', k: 're', type: 'Permanent', apps: 3, st: 'Draft', d: 1 },
];
const LEADS = [
  { n: 'Karma Dorji', role: 'Group administrator', k: 'parent' },
  { n: 'Tandin Wangdi', role: 'Golf Course Manager', k: 'golf' },
  { n: 'Dechen Yangzom', role: 'Hotel General Manager', k: 'hotel' },
  { n: 'Pema Wangmo', role: 'Nursery Manager', k: 'nursery' },
  { n: 'Sangay Tenzin', role: 'Mining Manager', k: 'mines' },
  { n: 'Kinley Penjor', role: 'Real Estate Manager', k: 're' },
  { n: 'Namgay Dem', role: 'Finance Manager', k: 'parent' },
  { n: 'Yeshi Zangmo', role: 'Company Secretary', k: 'parent' },
];

// Console users and what each role may do (sample).
const USERS = [
  { n: 'Karma Dorji', mail: 'karma.dorji@rjgc.bt', role: 'Group administrator', scope: 'All companies', last: 'Online now', st: 'Active' },
  { n: 'Namgay Dem', mail: 'namgay.dem@rjgc.bt', role: 'Finance', scope: 'All companies', last: '12 min ago', st: 'Active' },
  { n: 'Yeshi Zangmo', mail: 'yeshi.zangmo@rjgc.bt', role: 'Board and Chairman', scope: 'All companies, read only', last: 'Yesterday', st: 'Active' },
  { n: 'Tandin Wangdi', mail: 'tandin.wangdi@rjgc.bt', role: 'Company manager', scope: 'Golf Course', last: '1 h ago', st: 'Active' },
  { n: 'Dechen Yangzom', mail: 'dechen.yangzom@rjgc.bt', role: 'Company manager', scope: 'Hospitality', last: '3 h ago', st: 'Active' },
  { n: 'Ugyen Lhamo', mail: 'ugyen.lhamo@rjgc.bt', role: 'Front office', scope: 'Hospitality, Golf Course', last: '5 min ago', st: 'Active' },
  { n: 'Pema Wangmo', mail: 'pema.wangmo@rjgc.bt', role: 'Company manager', scope: 'Nursery', last: '2 days ago', st: 'Active' },
  { n: 'Sangay Tenzin', mail: 'sangay.tenzin@rjgc.bt', role: 'Company manager', scope: 'Mining', last: 'Invited 23 Dec', st: 'Pending' },
];
const ROLES = ['Group administrator', 'Board and Chairman', 'Finance', 'Company manager', 'Front office'];
const PERMS = [
  ['View dashboards', [1, 1, 1, 1, 1]],
  ['Manage bookings and orders', [1, 0, 0, 1, 1]],
  ['Edit prices and stock', [1, 0, 0, 1, 0]],
  ['Approve up to Nu. 1M', [1, 0, 0, 0, 0]],
  ['Approve above Nu. 1M', [0, 1, 0, 0, 0]],
  ['Record bills and payments', [1, 0, 1, 0, 0]],
  ['Submit monthly reports', [1, 0, 1, 1, 0]],
  ['Manage users and roles', [1, 0, 0, 0, 0]],
];
const INTEGRATIONS = [
  { n: 'Public website bookings', d: 'Tee times, rooms, courts, orders and quotations from the club site', st: 'Connected', icon: 'globe' },
  { n: 'Payment gateway', d: 'Card and mobile payments for deposits and green fees', st: 'Not connected', icon: 'wallet' },
  { n: 'Accounting system', d: 'Separate ledgers per company with group consolidation', st: 'Not connected', icon: 'coins' },
  { n: 'Live weather', d: 'Open-Meteo forecast for Gelephu, used by the tee sheet', st: 'Connected', icon: 'sun' },
];
