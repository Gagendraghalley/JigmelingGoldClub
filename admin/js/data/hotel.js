/* Hotel and Hospitality Company: properties, rooms, arrivals, departures, food and beverage, events,
   recreation and guest reviews. Static sample data; property names match the public site. */

const HOTEL = {
  kpi: { occ: 78, occPrev: 72, adr: 6840, adrPrev: 6610, fnb: 1860000, fnbPrev: 1720000, csat: 4.6, csatPrev: 4.5, reviews: 212 },
  occ: [62, 66, 71, 69, 58, 44, 39, 41, 55, 74, 82, 78],
  adr: [6420, 6510, 6780, 6690, 6120, 5480, 5210, 5340, 5960, 6820, 7010, 6840],
};

const GUESTS = ['Aiko Tanaka', 'James Whitfield', 'Rahul Mehta', 'Lena Hoffmann', 'Tshering Lhamo', 'Kencho Dorji', 'Priya Nair', 'Mark Ellison', 'Yeshi Zangmo', 'Wei Chen', 'Namgay Dem', 'Sarah Lindqvist', 'Kunzang Wangdi', 'Anjali Rao', 'Tom Becker', 'Pelden Lhamo'];

// Room types and floors as on the public site.
const PROPS = [
  { id: 'fairway', n: 'Fairway Lodge', at: 'Royal Jigmeling Golf Club', fl: [[4, 6, 'Executive suite'], [3, 10, 'Premium'], [2, 12, 'Deluxe'], [1, 12, 'Deluxe']], occ: 84, adr: 7240 },
  { id: 'river', n: 'Riverfront Hotel', at: 'Riverfront, GMC', fl: [[3, 6, 'Premium'], [2, 8, 'Deluxe'], [1, 8, 'Deluxe']], occ: 73, adr: 6180 },
  { id: 'hill', n: 'Foothill Retreat', at: 'Foothills, GMC', fl: [[2, 4, 'Executive suite'], [1, 6, 'Premium']], occ: 70, adr: 8960 },
].map(p => ({ ...p, rooms: p.fl.flatMap(([f, c, t]) => Array.from({ length: c }, (_, i) => ({ n: String(f * 100 + i + 1), f, t }))) }));

// Room states. Each tile also prints its short code, so the state never rests on colour alone.
const ROOM_ST = {
  occ: { n: 'Occupied', code: 'OC' },
  arr: { n: 'Arriving today', code: 'AR' },
  dep: { n: 'Departing today', code: 'DP' },
  vc: { n: 'Vacant, clean', code: 'VC' },
  vd: { n: 'Vacant, to clean', code: 'VD' },
  ooo: { n: 'Out of order', code: 'OO' },
};
// A stable sample state, guest and stay length for every room.
PROPS.forEach(p => p.rooms.forEach(r => {
  const x = rnd(p.id + r.n), o = p.occ / 100;
  r.st = x < o * .78 ? 'occ' : x < o * .9 ? 'dep' : x < o ? 'arr' : x < o + (1 - o) * .62 ? 'vc' : x < .985 ? 'vd' : 'ooo';
  if (p.id === 'fairway' && r.n === '208') r.st = 'ooo';
  r.guest = ['occ', 'dep', 'arr'].includes(r.st) ? GUESTS[Math.floor(rnd(r.n + p.id + 'g') * GUESTS.length)] : '';
  r.nights = 1 + Math.floor(rnd(r.n + 'n') * 5);
}));

const ARRIVALS = [
  { who: 'James Whitfield', n: 2, prop: 'Fairway Lodge', room: '402', nights: 4, eta: '14:00', pkg: 'Stay and play', st: 'Arriving' },
  { who: 'Wei Chen', n: 1, prop: 'Riverfront Hotel', room: '305', nights: 2, eta: '15:30', pkg: 'Room only', st: 'Arriving' },
  { who: 'Corporate block, Peaktop Engineering', n: 14, prop: 'Fairway Lodge', room: '7 rooms', nights: 3, eta: '16:00', pkg: 'Corporate', st: 'Confirmed' },
  { who: 'Anjali Rao', n: 3, prop: 'Foothill Retreat', room: '201', nights: 5, eta: '18:15', pkg: 'Breakfast', st: 'Arriving' },
  { who: 'Sarah Lindqvist', n: 2, prop: 'Fairway Lodge', room: '404', nights: 7, eta: '19:00', pkg: 'Suite, long stay', st: 'Confirmed' },
];
const DEPARTURES = [
  { who: 'Priya Nair', prop: 'Fairway Lodge', room: '305', bal: 0, st: 'Checked out' },
  { who: 'Mark Ellison', prop: 'Riverfront Hotel', room: '204', bal: 12400, st: 'Due' },
  { who: 'Tom Becker', prop: 'Fairway Lodge', room: '110', bal: 3850, st: 'Due' },
  { who: 'Kencho Dorji', prop: 'Foothill Retreat', room: '104', bal: 0, st: 'Checked out' },
];

const OUTLETS = [
  { l: 'Restaurant', v: 820000 },
  { l: 'Banquets and catering', v: 540000 },
  { l: 'Café and coffee shop', v: 310000 },
  { l: 'In-room dining', v: 190000 },
];

const HEVENTS = [
  { id: 'EV-118', n: 'GMC investors forum', type: 'Conference', d: '2027-01-14', pax: 180, venue: 'Fairway Lodge ballroom', val: 1260000, st: 'Confirmed' },
  { id: 'EV-121', n: 'Wangmo and Dorji wedding', type: 'Wedding', d: '2027-01-29', pax: 260, venue: 'Lakeside lawn', val: 1840000, st: 'Confirmed' },
  { id: 'EV-123', n: 'Regional tourism workshop', type: 'Workshop', d: '2027-02-04', pax: 60, venue: 'Riverfront meeting room', val: 310000, st: 'Pending' },
  { id: 'EV-126', n: 'Winter Open prize dinner', type: 'Sporting event', d: '2027-01-17', pax: 140, venue: 'Fairway Lodge ballroom', val: 690000, st: 'Confirmed' },
];

// Recreation and wellness. The pool still needs development approval.
const RECREATION = [
  { n: 'Gymnasium', use: 342, unit: 'visits this month', cap: 'Members and guests', st: 'Open' },
  { n: 'Tennis courts (2)', use: 118, unit: 'court hours booked', cap: '62% of open hours', st: 'Open' },
  { n: 'Pickleball courts (2)', use: 96, unit: 'court hours booked', cap: '51% of open hours', st: 'Open' },
  { n: 'Basketball court', use: 44, unit: 'court hours booked', cap: '38% of open hours', st: 'Open' },
  { n: 'Swimming pool', use: 0, unit: 'subject to approval', cap: 'Design stage', st: 'Pending' },
];

const REVIEWS = [
  { who: 'Lena Hoffmann', r: 5, src: 'Direct', t: 'The view over the first fairway at breakfast was worth the trip alone. Staff remembered our names.' },
  { who: 'Mark Ellison', r: 4, src: 'Tour operator', t: 'Comfortable rooms and a great golf package. Wi-Fi in the east wing was patchy.' },
  { who: 'Priya Nair', r: 5, src: 'Online booking', t: 'Quiet, spotless, and the ema datshi at the restaurant was the best we had in Bhutan.' },
];
