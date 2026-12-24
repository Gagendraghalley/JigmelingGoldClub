/* Golf Course Company: members, rounds, tee sheet, course, driving range, carts, academy, events, pro shop.
   Static sample data. The front nine is open for play; the back nine is still being built (see projects). */

const GOLF = {
  kpi: { members: 412, newMembers: 18, rounds: 1286, greenFees: 1418000, greenFeesPrev: 1512000, range: 384000, rangePrev: 351000, academy: 64, academyPrev: 58, maint: 612000, maintPrev: 574000 },
  rounds: [820, 910, 1080, 990, 640, 310, 220, 260, 540, 1120, 1390, 1286],
  members: [
    { l: 'Individual', v: 168 },
    { l: 'Family', v: 74 },
    { l: 'Corporate', v: 58 },
    { l: 'Annual', v: 46 },
    { l: 'International and overseas', v: 39 },
    { l: 'Junior and student', v: 27 },
  ],
  greenFees: [ // per round, Nu.
    { l: 'Member', nine: 0, eighteen: 0 },
    { l: 'Domestic visitor', nine: 2500, eighteen: 4000 },
    { l: 'International visitor', nine: 4500, eighteen: 7200 },
    { l: 'Group, 8 or more', nine: 2200, eighteen: 3500 },
  ],
};

// Tee sheet for today, front nine (sample).
const TEESHEET = [
  { t: '06:30', who: 'Tashi Dorji', n: 4, holes: 9, type: 'Member', cart: 2, st: 'Completed' },
  { t: '06:45', who: 'Karma Choki', n: 3, holes: 9, type: 'Member', cart: 1, st: 'Completed' },
  { t: '07:00', who: 'Himal Tours group', n: 4, holes: 18, type: 'Package', cart: 2, st: 'On course' },
  { t: '07:15', who: 'Rahul Mehta', n: 2, holes: 9, type: 'Visitor', cart: 1, st: 'On course' },
  { t: '07:30', who: 'Peaktop Engineering corporate day', n: 4, holes: 18, type: 'Corporate', cart: 2, st: 'On course' },
  { t: '07:45', who: 'Sonam Choden', n: 4, holes: 9, type: 'Member', cart: 0, st: 'Checked in' },
  { t: '08:00', who: 'Aiko Tanaka', n: 2, holes: 18, type: 'Visitor', cart: 1, st: 'Checked in' },
  { t: '08:15', who: 'Academy juniors', n: 4, holes: 9, type: 'Academy', cart: 0, st: 'Booked' },
  { t: '08:30', who: 'Ugyen Tshering', n: 3, holes: 9, type: 'Member', cart: 1, st: 'Booked' },
  { t: '08:45', who: '', n: 0, holes: 9, type: '', cart: 0, st: 'Open' },
  { t: '09:00', who: 'James Whitfield', n: 4, holes: 18, type: 'Package', cart: 2, st: 'Booked' },
  { t: '09:15', who: 'Dechen Wangmo', n: 2, holes: 9, type: 'Member', cart: 1, st: 'Booked' },
  { t: '09:30', who: '', n: 0, holes: 9, type: '', cart: 0, st: 'Open' },
  { t: '09:45', who: 'Lena Hoffmann', n: 1, holes: 9, type: 'Visitor', cart: 0, st: 'Booked' },
  { t: '10:00', who: 'Jigme Tenzin', n: 4, holes: 9, type: 'Member', cart: 2, st: 'Booked' },
];

// Share of tee places taken this week, by day and hour (sample, generated once from a stable seed).
const TEE_HOURS = ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17'];
const TEE_DAYS = [['Mon', 'Monday'], ['Tue', 'Tuesday'], ['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday'], ['Sun', 'Sunday']];
const TEE_UTIL = TEE_DAYS.map(([d], i) => TEE_HOURS.map((h, j) => {
  const shape = [.62, .9, .94, .82, .64, .48, .36, .4, .52, .7, .78, .46][j], wk = i >= 5 ? 1.12 : i === 4 ? 1.02 : .86;
  return Math.round(clamp(shape * wk * 100 * (.86 + rnd(d + h) * .24), 8, 100));
}));

// Course: front nine open, back nine under construction.
const HOLES = [[4, 352], [3, 158], [5, 488], [4, 374], [4, 331], [3, 176], [4, 398], [5, 512], [4, 366], [4, 402], [3, 171], [5, 524], [4, 388], [4, 359], [3, 192], [4, 417], [5, 538], [4, 445]]
  .map(([par, yd], i) => ({ n: i + 1, par, yd, st: i < 9 ? 'Open' : i < 12 ? 'Grow-in' : i < 16 ? 'Shaping' : 'Earthworks', p: i < 9 ? 100 : [74, 68, 61, 46, 41, 38, 33, 18, 14][i - 9] }));
const COURSE = [
  { l: 'Greens speed (stimpmeter)', v: '9.4 ft', st: 'Good' },
  { l: 'Fairway cut height', v: '14 mm', st: 'Good' },
  { l: 'Bunkers raked', v: '18 of 18 (front nine)', st: 'Good' },
  { l: 'Irrigation, front nine', v: '96% heads working', st: 'Fair' },
  { l: 'Hole 6 tee box', v: 'Re-turfing, temporary mat', st: 'Watch' },
];

// Driving range: 24 bays (sample).
const RANGE_BAYS = Array.from({ length: 24 }, (_, i) => ({ n: i + 1, st: [3, 4, 8, 9, 10, 14, 15, 16, 19, 20, 21].includes(i) ? 'In use' : i === 23 ? 'Out of order' : [11, 12].includes(i) ? 'Reserved' : 'Available' }));
const CARTS = { total: 40, use: 11, avail: 25, charging: 3, service: 1 };

const ACADEMY = [
  { n: 'Beginner programme', coach: 'Phurba Lepcha', students: 22, cap: 24, next: '2026-12-28', fee: 6500 },
  { n: 'Junior golf development', coach: 'Chimi Rinzin', students: 18, cap: 20, next: '2026-12-26', fee: 3500 },
  { n: 'Professional coaching, one to one', coach: 'David Owens (PGA)', students: 11, cap: 14, next: '2026-12-24', fee: 4000 },
  { n: 'Corporate golf training', coach: 'Phurba Lepcha', students: 9, cap: 16, next: '2027-01-08', fee: 12000 },
  { n: 'Short course, 5 days', coach: 'Chimi Rinzin', students: 4, cap: 10, next: '2027-01-11', fee: 15000 },
];

const EVENTS = [
  { n: 'GMC Winter Open', type: 'National tournament', d: '2027-01-16', reg: 72, cap: 96, prize: 450000, st: 'Open' },
  { n: 'Corporate golf day', type: 'Corporate event', d: '2027-01-23', reg: 12, cap: 16, prize: 0, st: 'Open', note: '12 of 16 company teams' },
  { n: 'Junior championship', type: 'Junior development', d: '2027-02-06', reg: 21, cap: 40, prize: 60000, st: 'Open' },
  { n: 'Charity scramble for youth sport', type: 'Charity tournament', d: '2027-02-20', reg: 30, cap: 72, prize: 0, st: 'Planned' },
];

const PROSHOP = [
  { l: 'Golf balls, dozen', v: 212000 },
  { l: 'Club rental, 18 holes', v: 168000 },
  { l: 'Gloves and caps', v: 94000 },
  { l: 'Range balls, bucket', v: 83000 },
  { l: 'Club-branded apparel', v: 77000 },
];

const MEMBERS = [
  { id: 'M-1048', n: 'Tashi Dorji', cat: 'Individual', since: '2025-03-14', rounds: 46, hcp: 12.4, renew: '2027-03-14', st: 'Active' },
  { id: 'M-1102', n: 'Karma Choki', cat: 'Family', since: '2025-05-02', rounds: 31, hcp: 18.1, renew: '2027-05-02', st: 'Active' },
  { id: 'M-1150', n: 'Norling Hydro Consult (8 cards)', cat: 'Corporate', since: '2025-07-20', rounds: 88, hcp: null, renew: '2027-01-20', st: 'Renewal due' },
  { id: 'M-1171', n: 'Aiko Tanaka', cat: 'International and overseas', since: '2025-09-11', rounds: 9, hcp: 8.6, renew: '2026-09-11', st: 'Overdue' },
  { id: 'M-1204', n: 'Sonam Choden', cat: 'Annual', since: '2026-01-05', rounds: 27, hcp: 21.0, renew: '2027-01-05', st: 'Renewal due' },
  { id: 'M-1233', n: 'Ugyen Tshering', cat: 'Individual', since: '2026-02-18', rounds: 22, hcp: 15.2, renew: '2027-02-18', st: 'Active' },
  { id: 'M-1260', n: 'Tenzin Norbu', cat: 'Junior and student', since: '2026-04-09', rounds: 38, hcp: 24.5, renew: '2027-04-09', st: 'Active' },
  { id: 'M-1288', n: 'Dechen Wangmo', cat: 'Family', since: '2026-06-30', rounds: 14, hcp: 26.3, renew: '2027-06-30', st: 'Active' },
  { id: 'M-1305', n: 'Jigme Tenzin', cat: 'Individual', since: '2026-08-22', rounds: 12, hcp: 19.8, renew: '2027-08-22', st: 'Active' },
  { id: 'M-1321', n: 'Rahul Mehta', cat: 'International and overseas', since: '2026-11-04', rounds: 3, hcp: 10.9, renew: '2027-11-04', st: 'New' },
];
