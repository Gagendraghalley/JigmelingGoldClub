/* Golf Course Company: tee sheet, driving range, carts, members, academy, events, pro shop and the course. */

const GC = ENT.golf.c;
const BAY_ST = { Available: 'ok', 'In use': 'info', Reserved: 'warn', 'Out of order': 'bad' };

function golfKpis() {
  const k = GOLF.kpi;
  return `<div class="tiles t6">
    ${tile({ l: 'Members', icon: 'users', v: fmtN(k.members), note: `+${k.newMembers} this month` })}
    ${tile({ l: 'Rounds played', icon: 'flag', v: fmtN(k.rounds), d: change(GOLF.rounds[11], GOLF.rounds[10]), vs: 'vs November', trend: GOLF.rounds, c: GC })}
    ${tile({ l: 'Green fee revenue', icon: 'coins', v: nuM(k.greenFees), d: change(k.greenFees, k.greenFeesPrev) })}
    ${tile({ l: 'Driving range revenue', icon: 'bars', v: nuM(k.range), d: change(k.range, k.rangePrev) })}
    ${tile({ l: 'Academy enrolment', icon: 'badge', v: k.academy, d: change(k.academy, k.academyPrev) })}
    ${tile({ l: 'Maintenance cost', icon: 'tool', v: nuM(k.maint), d: change(k.maint, k.maintPrev), good: false })}
  </div>`;
}

const GOLF_TABS = {
  today() {
    const booked = TEESHEET.filter(s => s.who), players = sum(TEESHEET.map(s => s.n));
    const bays = countBy(RANGE_BAYS, 'st'), carts = CARTS;
    const sheet = card('Tee sheet, front nine', `${dFull(TODAY)} · ${booked.length} of ${TEESHEET.length} slots booked · ${players} players`, table([
      { l: 'Time', w: '72px', f: s => `<b class="tnum">${s.t}</b>` },
      { l: 'Booking', f: s => s.who ? who(s.who, s.type, 1) : `<span class="muted">Open slot</span>` },
      { l: 'Players', f: s => s.who ? `<span class="seats" aria-label="${s.n} of 4">${[0, 1, 2, 3].map(i => `<i class="${i < s.n ? 'on' : ''}"></i>`).join('')}</span>` : '' },
      { l: 'Holes', r: 1, f: s => s.who ? s.holes : '' },
      { l: 'Carts', r: 1, f: s => s.who ? s.cart || '—' : '' },
      { l: 'Status', f: s => s.who ? pill(s.st) : demoBtn('Book', DEMO, 'o xs', 'plus') },
    ], TEESHEET, { cls: 'compact' }), { cls: 'flush', act: `${demoBtn('Block slots', DEMO, 'o s')}${demoBtn('New tee time', DEMO, 's', 'plus')}` });
    const range = card('Driving range', `24 bays · ${bays['In use']} in use now`, `<div class="bays">${RANGE_BAYS.map(b => `<span class="bay ${BAY_ST[b.st]}" title="Bay ${b.n}: ${b.st}"><b>${b.n}</b><span class="sr"> ${b.st}</span></span>`).join('')}</div>
      ${legend(Object.keys(BAY_ST).map(s => [`${s} · ${bays[s] || 0}`, { ok: '#e3f1e8', info: '#2a7cc4', warn: '#e2b44f', bad: '#a8261b' }[BAY_ST[s]]]))}`, { foot: `<span>Range revenue this month</span><b>${nuM(GOLF.kpi.range)}</b>` });
    const cartCard = card('Golf carts', `${carts.total} in the fleet`, `${segbar([{ n: 'On the course', v: carts.use, c: GC }, { n: 'Ready', v: carts.avail, c: '#bcdac6', lt: 1 }, { n: 'Charging', v: carts.charging, c: '#e2b44f', lt: 1 }, { n: 'In service', v: carts.service, c: '#a8261b' }], { minLabel: 10 })}
      ${kv([['On the course', carts.use], ['Ready', carts.avail], ['Charging', carts.charging], ['In service', carts.service]])}`);
    return `<div class="row r75">${sheet}<div class="stack">${range}${cartCard}</div></div>
      <div class="row r66 md2">
        ${card('How full the tee sheet is', 'Share of tee places taken this week, by hour', heatViz('tee', { cols: TEE_HOURS.map(h => h + ':00'), every: 2, rows: TEE_DAYS.map(([l, full], i) => ({ l, full, v: TEE_UTIL[i] })), label: 'Tee sheet use by day and hour this week', vn: 'Places taken', rl: 'Day', scaleNote: 'Saturday mornings sell out first' }), { act: tvBtn('tee') })}
        ${card('Rounds played', 'Each month of 2026; the monsoon closes the course for days at a time', viz('rounds', { type: 'cols', h: 240, label: 'Rounds played by month, 2026', series: [{ k: 'r', n: 'Rounds', c: GC }], rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: { r: GOLF.rounds[i] } })) }), { act: tvBtn('rounds') })}
      </div>`;
  },

  members() {
    const cat = F('mem.cat'), q = F('mem.q', '');
    const rows = MEMBERS.filter(m => (cat === 'all' || m.cat === cat) && match(q, m.n, m.id));
    const cats = countBy(MEMBERS, 'cat');
    return `<div class="row r75">
      <section class="card flush">
        <header class="card-h"><div><h2>Members</h2><p>${GOLF.kpi.members} in total · showing a sample of ${MEMBERS.length}</p></div><div class="card-a">${demoBtn('Add member', DEMO, 's', 'plus')}</div></header>
        <div class="fbar pad">${searchBox('mem.q', q, 'Search members')}${chips('mem.cat', [['all', 'All', { n: MEMBERS.length }], ...Object.keys(cats).map(c => [c, c.replace(' and overseas', '').replace(' and student', ''), { n: cats[c] }])], cat)}</div>
        ${table([
          { l: 'Member', f: m => who(m.n, m.id, 1) },
          { l: 'Category', f: m => m.cat },
          { l: 'Since', f: m => fullDate(m.since) },
          { l: 'Rounds', r: 1, f: m => m.rounds },
          { l: 'Handicap', r: 1, f: m => m.hcp == null ? '—' : fmtN(m.hcp, 1) },
          { l: 'Renewal', f: m => `${fullDate(m.renew)}<small>${rel(m.renew)}</small>` },
          { l: 'Status', f: m => pill(m.st) },
        ], rows, { open: 'member' })}
      </section>
      <div class="stack">
        ${card('Membership mix', `${GOLF.kpi.members} members by category`, hbars(GOLF.members.map(m => ({ l: m.l, v: m.v, c: GC })), { lw: '128px' }))}
        ${card('Green fees', 'Per player, Nu.; members play free', table([{ l: 'Player', f: g => g.l }, { l: '9 holes', r: 1, f: g => g.nine ? fmtN(g.nine) : 'Free' }, { l: '18 holes', r: 1, f: g => g.eighteen ? fmtN(g.eighteen) : 'Free' }], GOLF.greenFees, { cls: 'compact' }), { cls: 'flush', act: demoBtn('Edit', DEMO, 'o xs') })}
      </div>
    </div>`;
  },

  academy() {
    return `${card('Golf academy', 'Programmes, coaches and places', table([
        { l: 'Programme', f: a => `<b>${a.n}</b><small>${a.coach}</small>` },
        { l: 'Places taken', w: '220px', f: a => `<div class="mt-row">${meter(a.students, a.cap, toneFor(a.students / a.cap * 100, 85, 101) || 'forest')}<b>${a.students}/${a.cap}</b></div>` },
        { l: 'Next session', f: a => `${fullDate(a.next)}<small>${rel(a.next)}</small>` },
        { l: 'Fee', r: 1, f: a => nu(a.fee) },
      ], ACADEMY), { cls: 'flush', act: demoBtn('New programme', DEMO, 'o s', 'plus') })}
      <div class="row r75">
        ${card('Tournaments and events', 'Registrations so far', `<div class="evs">${EVENTS.map(e =>
          `<div class="ev"><span class="dt"><b>${D(e.d).getDate()}</b>${MONTHS[D(e.d).getMonth()]}</span><div class="ev-m"><b>${e.n}</b><small>${e.type} · ${rel(e.d)}${e.prize ? ` · prize fund ${nu(e.prize)}` : ''}</small>${meterRow(e.reg, e.cap, 'forest')}<small>${e.note || `${e.reg} of ${e.cap} places`}</small></div>${pill(e.st)}</div>`).join('')}</div>`)}
        ${card('Pro shop, December', `Sales by line · ${nuM(sum(PROSHOP.map(p => p.v)))}`, hbars(PROSHOP.map(p => ({ l: p.l, v: p.v, c: GC })), { f: v => nu(v), lw: '140px' }))}
      </div>`;
  },

  course() {
    return `${card('The 18 holes', `Par ${sum(HOLES.map(h => h.par))} · ${fmtN(sum(HOLES.map(h => h.yd)))} yards when complete`, holeStrip(), { foot: `<span>Construction progress is tracked on the development page.</span>${linkTo('projects', 'Development')}` })}
      <div class="row r66 md2">
        ${card('Course conditions', 'Front nine, this morning’s check', kv(COURSE.map(c => [c.l, `${c.v} ${pill(c.st)}`])), { foot: `<span>Checked by the greenkeeping team at 05:45</span>` })}
        ${card('Today’s weather', 'Gelephu · sample forecast; the live one would come from Open-Meteo', `<div class="wx">${ic('sun', 40, 1.4)}<div><b>22°</b><span>Clear and dry · light wind from the south</span></div></div>${kv([['Sunrise', '06:31'], ['Sunset', '17:12'], ['Rain chance', '5%'], ['Frost delay', 'None expected']])}`)}
      </div>`;
  },
};

V.golf = () => {
  const t = T('golf', 'today');
  return `${pageHead({ eb: ENT.golf.full, c: GC, title: 'Golf course', sub: 'The front nine is open for play and the back nine is being built. Tee sheet, driving range, members, academy and events.', act: `<a class="btn o" href="../index.html#golf" target="_blank" rel="noopener">${ic('external', 15)}Booking page</a>${demoBtn('New tee time', DEMO, '', 'plus')}` })}
    ${golfKpis()}
    ${tabs('golf', [['today', 'Today'], ['members', 'Members', GOLF.kpi.members], ['academy', 'Academy and events'], ['course', 'Course']], t)}
    ${GOLF_TABS[t]()}`;
};

DR.member = id => {
  const m = MEMBERS.find(x => x.id === id);
  if (!m) return null;
  const books = BOOKINGS.filter(b => b.who === m.n);
  return {
    eb: `Golf member · ${m.id}`,
    title: esc(m.n),
    meta: `${pill(m.st)}<span class="pill plain">${m.cat}</span>`,
    body: `<div class="dr-tiles">${big('Rounds this year', m.rounds)}${big('Handicap', m.hcp == null ? '—' : fmtN(m.hcp, 1))}</div>
      <div><h3>Membership</h3>${kv([['Category', m.cat], ['Member since', fullDate(m.since)], ['Renews', `${fullDate(m.renew)} (${rel(m.renew)})`, m.st === 'Overdue' ? 'bad' : ''], ['Annual fee', nu({ Individual: 48000, Family: 72000, Corporate: 260000, Annual: 36000, 'International and overseas': 65000, 'Junior and student': 12000 }[m.cat])]])}</div>
      <div><h3>Recent bookings</h3>${books.length ? `<div class="list">${books.map(b => `<div class="li"><div class="li-m"><b>${b.item}</b><small>${b.id} · ${fullDate(b.d)}</small></div>${pill(b.st)}</div>`).join('')}</div>` : '<p class="note">No bookings in this sample.</p>'}</div>`,
    foot: `${demoBtn('Edit member', DEMO, 'o')}${demoBtn(m.st === 'Overdue' || m.st === 'Renewal due' ? 'Send renewal reminder' : 'Send a message', DEMO, '', 'send')}`,
  };
};
