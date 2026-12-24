/* Governance: approvals under the delegation of authority, the development roadmap, licences and approvals,
   the risk register, monthly reporting and notifications.
   Phases, risk areas, register items and report sections follow the business plan; dates, owners,
   scores, amounts and progress are sample data. */

// Delegation of authority: sample thresholds, to be replaced by the formally adopted DoA (section 10.3).
const DOA = [
  { lvl: 'PM', n: 'Project Manager', up: 1e6, d: 'Payments, procurement and budget variations up to Nu. 1M' },
  { lvl: 'Chairman', n: 'Chairman', up: 1e7, d: 'Contracts, procurement and recruitment up to Nu. 10M' },
  { lvl: 'Board', n: 'Board of Directors', up: Infinity, d: 'Above Nu. 10M, capital expenditure and Board-reserved matters' },
];
const levelFor = a => a.reserved ? 'Board' : (DOA.find(l => a.amt <= l.up) || DOA[2]).lvl;

const APPROVALS = [
  { id: 'APR-2041', type: 'Payment', icon: 'wallet', t: 'Certified bill: SGDC, course earthworks and shaping', k: 'golf', amt: 19692470, by: 'Namgay Dem', h: .4, st: 'Pending', pri: 'Urgent', line: 'Fairway preparation and shaping', why: 'Certified by the project engineer on 21 October. Paying in full needs Nu. 5.71M more than the reported balance.' },
  { id: 'APR-2040', type: 'Payment', icon: 'wallet', t: 'Certified bill: Ugyen Trading Private Limited, sand and aggregates', k: 'golf', amt: 14970000, by: 'Namgay Dem', h: 26, st: 'Pending', pri: 'Urgent', line: 'Sand; Aggregates', why: 'Supply of washed sand and graded aggregates for holes 10 to 14. Reconcile against delivery notes before release.' },
  { id: 'APR-2039', type: 'Procurement', icon: 'truck', t: 'Greens and fairway mower fleet, 3 units', k: 'golf', amt: 6850000, by: 'Tandin Wangdi', h: 30, st: 'Pending', pri: 'Normal', line: 'Maintenance equipment', why: 'Front nine is maintained with hired machines at Nu. 210,000 a month. Three quotations attached; lowest compliant bid recommended.' },
  { id: 'APR-2038', type: 'Recruitment', icon: 'badge', t: 'Golf Course Superintendent, 3-year contract', k: 'golf', amt: 2400000, by: 'Tandin Wangdi', h: 50, st: 'Pending', pri: 'Normal', line: 'Salaries', why: 'Required before the back nine grow-in. Annual package shown; shortlisted candidate has 12 years of tournament-course experience.' },
  { id: 'APR-2037', type: 'Contract', icon: 'doc', t: 'Clubhouse approach landscaping, phase 1', k: 'nursery', amt: 3200000, by: 'Pema Wangmo', h: 74, st: 'Pending', pri: 'Normal', line: 'Landscaping', why: 'Inter-company contract with the Nursery and Landscaping Company at cost plus 12%.' },
  { id: 'APR-2036', type: 'Budget variation', icon: 'swap', t: 'Irrigation pumps: move Nu. 850,000 from contingency', k: 'golf', amt: 850000, by: 'Namgay Dem', h: 6, st: 'Pending', pri: 'Normal', line: 'Irrigation', why: 'Pump station design changed to two duty pumps and one standby after the hydraulic review.' },
  { id: 'APR-2035', type: 'Procurement', icon: 'leaf', t: 'Bermuda turf seed (Tifway 419), 400 kg', k: 'nursery', amt: 640000, by: 'Pema Wangmo', h: 12, st: 'Pending', pri: 'Normal', line: 'Grassing', why: 'For holes 13 to 16 before the spring planting window.' },
  { id: 'APR-2034', type: 'Lease', icon: 'building', t: 'Clubhouse Arcade R-03 lease renewal, 5 years', k: 're', amt: 3480000, by: 'Kinley Penjor', h: 90, st: 'Approved', pri: 'Normal', line: 'Commercial leasing', why: 'Renewal at Nu. 58,000 a month with a 5% yearly step.', dec: 'Chairman, 22 Dec' },
  { id: 'APR-2032', type: 'Procurement', icon: 'tool', t: 'Weighbridge calibration and certification', k: 'mines', amt: 180000, by: 'Sangay Tenzin', h: 120, st: 'Approved', pri: 'Normal', line: 'Mining operations', why: 'Annual legal-metrology calibration.', dec: 'Project Manager, 20 Dec' },
  { id: 'APR-2029', type: 'Budget variation', icon: 'swap', t: 'Signage: bring forward wayfinding design', k: 'golf', amt: 420000, by: 'Tandin Wangdi', h: 170, st: 'Rejected', pri: 'Normal', line: 'Signage', why: 'Proposed ahead of the clubhouse design freeze.', dec: 'Project Manager, 18 Dec: wait for the clubhouse design' },
];
APPROVALS.forEach(a => { a.lvl = levelFor(a); });

// Phased implementation (section 13). Start and end are sample dates for the design.
const PHASES = [
  { n: 'I', t: 'Corporate and institutional establishment', from: '2025-07-01', to: '2027-03-31', p: 68, st: 'In progress', items: [['Finalise RJGC corporate structure', 1], ['Complete corporate conversion and restructuring', 1], ['Decide the legal and ownership structure of the five subsidiaries', 0], ['Set incorporation and registration requirements', 1], ['Prepare individual subsidiary business plans', 1], ['Set up group governance and reporting', 0], ['Define capitalisation and funding arrangements', 0]] },
  { n: 'II', t: 'Feasibility and regulatory approvals', from: '2026-01-01', to: '2027-09-30', p: 34, st: 'In progress', items: [['Market and feasibility assessments', 1], ['Subsidiary financial projections', 0], ['Land-use and development approvals', 0], ['Environmental and operational clearances', 0], ['Mining licences', 0]] },
  { n: 'III', t: 'Core infrastructure and business development', from: '2025-10-01', to: '2028-06-30', p: 23, st: 'In progress', items: [['Complete the 18-hole golf course', 0], ['Complete the driving range', 0], ['Establish nursery and landscaping facilities', 0], ['Prepare hotel and villa development', 0]] },
  { n: 'IV', t: 'Commercial operationalisation', from: '2027-07-01', to: '2028-12-31', p: 6, st: 'Planned', items: [['Golf course operations, memberships and green fees', 0], ['Driving range and academy', 0], ['Nursery sales and landscaping services', 0], ['Hospitality facilities', 0]] },
  { n: 'V', t: 'Expansion and consolidation', from: '2029-01-01', to: '2030-12-31', p: 0, st: 'Planned', items: [['Golf tourism and international partnerships', 0], ['Hospitality occupancy and commercial activity', 0], ['Review subsidiary performance and reinvest', 0]] },
];

const WORKPKG = [
  { l: 'Fairway shaping', v: 64 }, { l: 'Lakes', v: 48 }, { l: 'Internal roads', v: 41 }, { l: 'Drainage', v: 37 },
  { l: 'Grassing', v: 22 }, { l: 'Driving range', v: 18 }, { l: 'Irrigation', v: 15 }, { l: 'Water and power', v: 9 },
];

const MILESTONES = [
  { d: '2027-01-15', t: 'Holes 10–12 grassed and in grow-in', k: 'golf', st: 'On track' },
  { d: '2027-02-15', t: 'Back nine irrigation trunk main complete', k: 'golf', st: 'At risk' },
  { d: '2027-03-31', t: 'Five subsidiaries incorporated', k: 'parent', st: 'Watch' },
  { d: '2027-04-30', t: 'Driving range bays and nets installed', k: 'golf', st: 'On track' },
  { d: '2027-06-30', t: 'Hotel feasibility study and concept design', k: 'hotel', st: 'On track' },
];

// Licences and approvals register (section 18). Authorities are named generically.
const LICENCES = [
  { id: 'REG-01', n: 'Final legal form of RJGC and corporate conversion', k: 'parent', auth: 'Registrar of Companies', st: 'Approved', due: '2026-09-30' },
  { id: 'REG-02', n: 'Incorporation of the five subsidiaries', k: 'parent', auth: 'Registrar of Companies', st: 'In review', due: '2027-03-31' },
  { id: 'REG-03', n: 'Articles of Association and governance documents', k: 'parent', auth: 'Board of Directors', st: 'Draft', due: '2027-02-28' },
  { id: 'REG-04', n: 'Land ownership, lease and development rights', k: 'parent', auth: 'GMC land authority', st: 'In review', due: '2027-01-31' },
  { id: 'REG-05', n: 'Golf course development and construction approval', k: 'golf', auth: 'GMC planning authority', st: 'Approved', due: '2025-11-15' },
  { id: 'REG-06', n: 'Environmental clearance, golf course', k: 'golf', auth: 'Environment authority', st: 'Approved', due: '2025-10-01', exp: '2027-02-10' },
  { id: 'REG-07', n: 'Mining lease and extraction licence', k: 'mines', auth: 'Department of Geology and Mines', st: 'In review', due: '2027-02-28' },
  { id: 'REG-08', n: 'Geological and resource assessment', k: 'mines', auth: 'Independent geologist', st: 'Completed', due: '2026-08-31' },
  { id: 'REG-09', n: 'Environmental and social impact assessment, mining', k: 'mines', auth: 'Environment authority', st: 'In review', due: '2027-01-31' },
  { id: 'REG-10', n: 'Hotel and tourism licence', k: 'hotel', auth: 'Tourism authority', st: 'Not started', due: '2027-09-30' },
  { id: 'REG-11', n: 'Building and occupancy approval, Fairway Lodge', k: 'hotel', auth: 'GMC planning authority', st: 'Not started', due: '2027-12-31' },
  { id: 'REG-12', n: 'Food safety licence', k: 'hotel', auth: 'Food and drug authority', st: 'Not started', due: '2028-01-31' },
  { id: 'REG-13', n: 'Nursery and plant-health registration', k: 'nursery', auth: 'Agriculture authority', st: 'Approved', due: '2026-05-31', exp: '2027-05-31' },
  { id: 'REG-14', n: 'Real estate development scope approval', k: 're', auth: 'GMC planning authority', st: 'In review', due: '2027-04-30' },
  { id: 'REG-15', n: 'Tax registration for each entity', k: 'parent', auth: 'Revenue authority', st: 'Not started', due: '2027-04-30' },
];

// Risk register (section 15): likelihood and impact on a 1–5 scale, sample scores.
const RISKS = [
  { id: 'R1', area: 'Regulatory approvals', exp: 'Delays in licences, clearances and development approvals', mit: 'Keep an approvals register with a responsible officer for each item', own: 'Company Secretary', l: 4, i: 4, tr: 'up' },
  { id: 'R2', area: 'Funding', exp: 'Insufficient funds or delays in allocation', mit: 'Phased investment, budget monitoring and cash-flow planning', own: 'Finance Manager', l: 4, i: 5, tr: 'up' },
  { id: 'R3', area: 'Construction', exp: 'Weather-related delays and cost escalation', mit: 'Detailed scheduling, contingency planning and contract monitoring', own: 'Project Manager', l: 3, i: 4, tr: 'flat' },
  { id: 'R4', area: 'Market demand', exp: 'Lower-than-expected revenue', mit: 'Market research, competitive pricing and diversified revenue', own: 'Chief Executive', l: 3, i: 3, tr: 'flat' },
  { id: 'R5', area: 'Operational', exp: 'Shortage of skilled personnel', mit: 'Professional recruitment and staff development', own: 'HR Manager', l: 3, i: 3, tr: 'down' },
  { id: 'R6', area: 'Mining', exp: 'Resource, environmental and licensing risks', mit: 'Geological assessment, approved extraction plans and monitoring', own: 'Mining Manager', l: 3, i: 4, tr: 'flat' },
  { id: 'R7', area: 'Hospitality', exp: 'Low occupancy and operating costs', mit: 'Market positioning, partnerships and professional management', own: 'Hotel General Manager', l: 2, i: 3, tr: 'down' },
  { id: 'R8', area: 'Real estate', exp: 'Land-use and property development constraints', mit: 'Confirm land rights and approvals before investment', own: 'Real Estate Manager', l: 2, i: 4, tr: 'flat' },
  { id: 'R9', area: 'Financial governance', exp: 'Inadequate controls and reporting', mit: 'Separate accounts, internal controls and regular audits', own: 'Finance Manager', l: 2, i: 4, tr: 'down' },
  { id: 'R10', area: 'Environmental', exp: 'Water, waste, biodiversity and pollution impacts', mit: 'Environmental management plans and monitoring', own: 'Compliance Officer', l: 2, i: 3, tr: 'flat' },
];
const riskScore = r => r.l * r.i;
const riskLevel = s => s >= 15 ? 'Critical' : s >= 10 ? 'High' : s >= 5 ? 'Medium' : 'Low';

// Monthly reports to the parent company (section 17.1), January to December 2026.
// s = submitted on time, l = late, d = due (current month), m = missing.
const REPORT_ENT = ['parent', 'golf', 'hotel', 'nursery', 'mines', 're'];
const REPORTS = {
  parent: 'sssssssssssd', golf: 'sssslsssssssd', hotel: 'ssssssslsssd', nursery: 'sslsssssslsd', mines: 'ssslsslsllsd', re: 'sssssssssssd',
};
Object.keys(REPORTS).forEach(k => { REPORTS[k] = REPORTS[k].slice(-12); });
const REPORT_SECTIONS = ['Operational progress', 'Revenue and expenditure', 'Budget use', 'Cash flow and liabilities', 'Staffing', 'Procurement and contracts', 'Regulatory compliance', 'Risks and challenges', 'Performance against targets', 'Corrective actions'];
const DEC_PROGRESS = { parent: 6, golf: 8, hotel: 3, nursery: 0, mines: 2, re: 5 }; // sections drafted for December
const BOARD_REVIEWS = [ // REVIEWS (guest reviews) is taken by hotel.js; the scripts share one scope
  { t: 'Q4 2026 quarterly performance review', d: '2027-01-14', who: 'Board of Directors', st: 'Scheduled' },
  { t: 'Annual strategic review of all subsidiaries', d: '2027-03-18', who: 'Board of Directors', st: 'Planned' },
  { t: 'Q3 2026 quarterly performance review', d: '2026-10-15', who: 'Board of Directors', st: 'Completed' },
];

const NOTIFS = [
  { icon: 'wallet', tone: 'bad', t: '<b>Board approval needed</b> for the SGDC bill of Nu. 19.69M', h: .4, r: 'approvals', unread: 1 },
  { icon: 'alert', tone: 'warn', t: '<b>Quality test failed</b>: washed sand silt content 4.6%', h: 3.1, r: 'mines', unread: 1 },
  { icon: 'calendar', tone: 'info', t: '<b>New quotation</b> from Sarpang Road Works, Nu. 585,000', h: 2, r: 'bookings', unread: 1 },
  { icon: 'building', tone: 'warn', t: '<b>Lease ends in 21 days</b>: Clubhouse Arcade R-03', h: 8.2, r: 'realestate', unread: 0 },
  { icon: 'file', tone: 'ok', t: '<b>November report submitted</b> by the Golf Course Company', h: 21, r: 'reports', unread: 0 },
];
