/* Hotel and Hospitality Company: front desk, room board, events and dining, recreation. */

const HC = ENT.hotel.c;
const roomOf = id => { const [p, n] = id.split('-'), P = PROPS.find(x => x.id === p); return P && { P, r: P.rooms.find(x => x.n === n) }; };

function hotelKpis() {
  const k = HOTEL.kpi, rp = k.occ * k.adr / 100, rpP = k.occPrev * k.adrPrev / 100;
  const ooo = sum(PROPS.map(p => p.rooms.filter(r => r.st === 'ooo').length));
  return `<div class="tiles t6">
    ${tile({ l: 'Occupancy', icon: 'bed', v: pct(k.occ), note: `+${k.occ - k.occPrev} points vs November`, trend: HOTEL.occ, c: HC })}
    ${tile({ l: 'Average room rate', icon: 'coins', v: nu(k.adr), d: change(k.adr, k.adrPrev) })}
    ${tile({ l: 'Revenue per available room', icon: 'bars', v: nu(Math.round(rp)), d: change(rp, rpP) })}
    ${tile({ l: 'Food and beverage', icon: 'wallet', v: nuM(k.fnb), d: change(k.fnb, k.fnbPrev) })}
    ${tile({ l: 'Guest satisfaction', icon: 'spark', v: fmtN(k.csat, 1), unit: '/ 5', note: `${k.reviews} reviews · was ${k.csatPrev}` })}
    ${tile({ l: 'Rooms out of order', icon: 'tool', v: ooo, note: `of ${sum(PROPS.map(p => p.rooms.length))} rooms`, alert: ooo > 3 })}
  </div>`;
}

const HOTEL_TABS = {
  desk() {
    return `<div class="row r75">
      ${card('Arrivals today', `${ARRIVALS.length} bookings · ${sum(ARRIVALS.map(a => a.n))} guests`, table([
        { l: 'Guest', f: a => who(a.who, `${a.n} ${a.n === 1 ? 'guest' : 'guests'} · ${a.pkg}`, 1) },
        { l: 'Room', f: a => `<b>${a.room}</b><small>${a.prop}</small>` },
        { l: 'Nights', r: 1, f: a => a.nights },
        { l: 'Arrives', r: 1, f: a => a.eta },
        { l: 'Status', f: a => pill(a.st) },
      ], ARRIVALS), { cls: 'flush', act: demoBtn('Walk-in', DEMO, 'o s', 'plus') })}
      ${card('Departures today', `${DEPARTURES.filter(d => d.st === 'Due').length} still to check out`, table([
        { l: 'Guest', f: d => who(d.who, `Room ${d.room} · ${d.prop}`, 1) },
        { l: 'Balance', r: 1, f: d => d.bal ? `<b>${nu(d.bal)}</b>` : '<span class="muted">Settled</span>' },
        { l: 'Status', r: 1, f: d => d.st === 'Due' ? demoBtn('Check out', DEMO, 'o xs') : pill(d.st) },
      ], DEPARTURES), { cls: 'flush' })}
    </div>
    <div class="row r66 md2">
      ${card('Occupancy', 'All properties, each month of 2026', viz('occ', { type: 'lines', h: 240, area: 1, endLabel: 1, label: 'Occupancy by month, 2026', series: [{ k: 'o', n: 'Occupancy', c: HC }], rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: { o: HOTEL.occ[i] } })), ref: { n: 'Target', v: 75 }, top: 100, step: 25, vf: v => pct(v), yf: v => v + '%' }), { act: tvBtn('occ') })}
      ${card('Average room rate', 'Nu. a night, each month of 2026', viz('adr', { type: 'cols', h: 240, label: 'Average room rate by month, 2026', series: [{ k: 'a', n: 'Average rate', c: HC }], rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: { a: HOTEL.adr[i] } })), vf: v => nu(v), yf: v => compact(v), yw: 44 }), { act: tvBtn('adr') })}
    </div>`;
  },

  rooms() {
    const pid = F('hotel.prop', 'fairway'), P = PROPS.find(p => p.id === pid), c = countBy(P.rooms, 'st');
    const floors = [...new Set(P.rooms.map(r => r.f))].sort((a, b) => b - a);
    return `<section class="card">
      <header class="card-h"><div><h2>${P.n}</h2><p>${P.at} · ${P.rooms.length} rooms · tonight ${pct(P.occ)} full at ${nu(P.adr)} a night</p></div><div class="card-a">${segc('hotel.prop', PROPS.map(p => [p.id, p.n.replace(' Hotel', '').replace(' Retreat', '')]), pid)}</div></header>
      ${legend(Object.entries(ROOM_ST).map(([k, s]) => [`${s.code} · ${s.n} · ${c[k] || 0}`, { occ: '#2a7cc4', arr: '#c8962a', dep: '#e2b44f', vc: '#cfe6d8', vd: '#e3ded3', ooo: '#a8261b' }[k]]))}
      <div class="board">${floors.map(f => {
        const rs = P.rooms.filter(r => r.f === f);
        return `<div class="fl"><div class="fl-l"><b>Floor ${f}</b><small>${rs[0].t}</small></div><div class="fl-g">${rs.map(r =>
          `<button class="room ${r.st}" data-a="open" data-k="room" data-id="${P.id}-${r.n}" aria-label="Room ${r.n}, ${ROOM_ST[r.st].n}${r.guest ? ', ' + r.guest : ''}"><b>${r.n}</b><span>${ROOM_ST[r.st].code}</span><small>${r.guest ? esc(r.guest.split(' ')[0]) : '&nbsp;'}</small></button>`).join('')}</div></div>`;
      }).join('')}</div>
    </section>`;
  },

  events() {
    return `${card('Events and banquets', 'Confirmed and pending', table([
        { l: 'Event', f: e => `<b>${e.n}</b><small>${e.type} · ${e.id}</small>` },
        { l: 'Date', f: e => `${fullDate(e.d)}<small>${rel(e.d)}</small>` },
        { l: 'Guests', r: 1, f: e => e.pax },
        { l: 'Venue', f: e => e.venue },
        { l: 'Value', r: 1, f: e => `<b>${nu(e.val)}</b>` },
        { l: 'Status', f: e => pill(e.st) },
      ], [...HEVENTS].sort((a, b) => a.d.localeCompare(b.d))), { cls: 'flush', act: demoBtn('New event', DEMO, 'o s', 'plus') })}
      <div class="row r57">
        ${card('Food and beverage, December', `By outlet · ${nuM(sum(OUTLETS.map(o => o.v)))}`, hbars(OUTLETS.map(o => ({ l: o.l, v: o.v, c: HC })), { f: v => nuM(v), lw: '150px' }))}
        ${card('Latest guest reviews', `${fmtN(HOTEL.kpi.csat, 1)} of 5 from ${HOTEL.kpi.reviews} reviews`, `<div class="quotes">${REVIEWS.map(r => `<blockquote>${stars(r.r)}<p>“${esc(r.t)}”</p><footer>${esc(r.who)} · ${r.src}</footer></blockquote>`).join('')}</div>`)}
      </div>`;
  },

  rec() {
    return `${card('Recreation and wellness', 'Use this month', `<div class="list">${RECREATION.map(x =>
        `<div class="li"><span class="li-ic">${ic(x.st === 'Pending' ? 'clock' : 'trophy', 17)}</span><div class="li-m"><b>${x.n}</b><small>${x.cap}</small></div><div class="li-r"><b>${x.use ? fmtN(x.use) : '—'}</b><small class="xs muted">${x.unit}</small></div>${pill(x.st)}</div>`).join('')}</div>`, { foot: `<span>The clubhouse, pool and courts sit outside the golf course budget and need their own (section 11.3).</span>` })}`;
  },
};

V.hotel = () => {
  const t = T('hotel', 'desk');
  return `${pageHead({ eb: ENT.hotel.full, c: HC, title: 'Hospitality', sub: 'Fairway Lodge, Riverfront Hotel and Foothill Retreat: front desk, rooms, events, dining and recreation.', act: `<a class="btn o" href="../index.html#hotel" target="_blank" rel="noopener">${ic('external', 15)}Booking page</a>${demoBtn('New reservation', DEMO, '', 'plus')}` })}
    ${hotelKpis()}
    ${tabs('hotel', [['desk', 'Front desk', ARRIVALS.length + DEPARTURES.length], ['rooms', 'Room board'], ['events', 'Events and dining'], ['rec', 'Recreation']], t)}
    ${HOTEL_TABS[t]()}`;
};

ACT.room = el => {
  const x = roomOf(el.dataset.id), to = el.dataset.v;
  if (!x) return;
  const msg = { occ: 'checked in', vd: 'checked out; housekeeping told', vc: 'marked clean and ready' }[to];
  x.r.st = to;
  if (to === 'vd' || to === 'vc') x.r.guest = '';
  toast(`Room ${x.r.n} ${msg}.`, 'check');
  rerender();
  refreshDrawer();
};

DR.room = id => {
  const x = roomOf(id);
  if (!x) return null;
  const { P, r } = x, s = ROOM_ST[r.st];
  const act = { arr: ['occ', 'Check in'], dep: ['vd', 'Check out'], occ: ['vd', 'Check out early'], vd: ['vc', 'Mark clean'] }[r.st];
  return {
    eb: `${P.n} · floor ${r.f}`,
    title: `Room ${r.n}`,
    meta: `<span class="pill ${{ occ: 'info', arr: 'gold', dep: 'warn', vc: 'ok', vd: '', ooo: 'bad' }[r.st]}">${s.n}</span><span class="pill plain">${r.t}</span>`,
    body: `${r.guest ? `<div><h3>Guest</h3>${who(r.guest, `${r.nights} ${r.nights === 1 ? 'night' : 'nights'} · ${r.st === 'arr' ? 'arriving today' : r.st === 'dep' ? 'leaving today' : 'in house'}`)}</div>` : ''}
      <div><h3>Room</h3>${kv([['Type', r.t], ['Floor', r.f], ['Rate tonight', nu(Math.round(P.adr * ({ 'Executive suite': 1.5, Premium: 1.1, Deluxe: .86 }[r.t] || 1)))], ['Housekeeping', r.st === 'vd' ? 'To clean' : r.st === 'ooo' ? 'Out of order' : 'Done'], r.st === 'ooo' ? ['Fault', r.n === '208' ? 'Bathroom leak; plumber booked for 26 Dec' : 'Air-conditioning unit replaced; awaiting test', 'bad'] : null])}</div>
      ${r.guest ? `<div><h3>Folio</h3>${kv([['Room charges', nu(Math.round(P.adr * r.nights))], ['Food and beverage', nu(Math.round(rnd(r.n + 'f') * 9000))], ['Paid', nu(Math.round(P.adr * r.nights))], ['Balance', nu(Math.round(rnd(r.n + 'f') * 9000)), 'tot']])}</div>` : ''}`,
    foot: act ? `<button class="btn o" data-a="close">Close</button><button class="btn" data-a="room" data-id="${id}" data-v="${act[0]}">${ic('check', 15, 2)}${act[1]}</button>` : `<button class="btn o" data-a="close">Close</button>${r.st === 'ooo' ? demoBtn('Log repair', DEMO, '', 'tool') : ''}`,
  };
};
