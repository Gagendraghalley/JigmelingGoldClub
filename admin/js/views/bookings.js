/* Bookings and orders: everything visitors request on the public site, across the five companies. */

const BK_ICON = { Room: 'bed', 'Group stay': 'bed', Event: 'calendar', 'Tee time': 'flag', Academy: 'badge', Package: 'flag', 'Sports court': 'trophy', 'Machine hire': 'truck', Quotation: 'mountain', 'Wholesale order': 'leaf', 'Retail order': 'leaf', Landscaping: 'leaf', Viewing: 'building', 'Register interest': 'building' };

ACT.book = el => {
  const b = BOOKINGS.find(x => x.id === el.dataset.id), v = el.dataset.v;
  if (!b) return;
  b.st = { confirm: 'Confirmed', cancel: 'Cancelled', done: 'Completed' }[v];
  b.h = 0;
  toast(`${b.id} ${b.st.toLowerCase()}. ${b.who} would get an email.`, v === 'cancel' ? 'x' : 'check');
  rerender();
  refreshDrawer();
};

V.bookings = () => {
  const st = T('bk', 'all'), co = F('bk.co'), ty = F('bk.type'), q = F('bk.q', '');
  const rows = BOOKINGS.filter(b => (st === 'all' || b.st === st) && (co === 'all' || b.k === co) && (ty === 'all' || b.type === ty) && match(q, b.who, b.id, b.item, b.type));
  const n = countBy(BOOKINGS, 'st'), byCo = countBy(BOOKINGS, 'k');
  const live = BOOKINGS.filter(b => ['Received', 'Confirmed'].includes(b.st)), web = BOOKINGS.filter(b => b.ch === 'Website').length;
  const upcoming = BOOKINGS.filter(b => b.st === 'Confirmed' && daysFrom(b.d) >= 0);

  return `${pageHead({ eb: 'Operations', title: 'Bookings and orders', sub: 'Tee times, rooms, courts, plant orders, material quotations and property viewings from the public site, the front desk, email and phone.', act: `${demoBtn('Export', DEMO, 'o', 'download')}${demoBtn('New booking', DEMO, '', 'plus')}` })}
    <div class="tiles">
      ${tile({ l: 'New requests', icon: 'bell', v: n.Received || 0, note: 'waiting for a reply', alert: (n.Received || 0) > 5 })}
      ${tile({ l: 'Confirmed, still to come', icon: 'calendar', v: upcoming.length, note: `${upcoming.filter(b => b.d === TODAY).length} today` })}
      ${tile({ l: 'Value of open bookings', icon: 'coins', v: nuM(sum(live.map(b => b.amt))), note: 'received and confirmed' })}
      ${tile({ l: 'Booked on the website', icon: 'globe', v: pct(web / BOOKINGS.length * 100), note: `${web} of the last ${BOOKINGS.length}` })}
    </div>
    <section class="card flush">
      ${tabs('bk', [['all', 'All', BOOKINGS.length], ...BOOKING_ST.map(s => [s, s, n[s] || 0])], st)}
      <div class="fbar pad">${searchBox('bk.q', q, 'Search name, reference or item')}${chips('bk.co', [['all', 'All companies'], ...EK.map(k => [k, ENT[k].n, { c: ENT[k].c, n: byCo[k] || 0 }])], co)}${selectBox('bk.type', [['all', 'All types'], ...[...new Set(BOOKINGS.map(b => b.type))].sort().map(t => [t, t])], ty, 'Type')}</div>
      ${table([
        { l: 'Reference', f: b => `<span class="code">${b.id}</span><small>${ago(b.h)}</small>` },
        { l: 'Customer', f: b => `<b>${esc(b.who)}</b><small>${b.ch}</small>` },
        { l: 'What', f: b => `<div class="bk-w"><span class="li-ic s" style="--c:${ENT[b.k].c}">${ic(BK_ICON[b.type] || 'calendar', 15)}</span><div><b>${b.type}</b><small>${esc(b.item)}</small></div></div>` },
        { l: 'Company', f: b => entTag(b.k) },
        { l: 'Date', f: b => `${fullDate(b.d)}<small>${rel(b.d)}</small>` },
        { l: 'Amount', r: 1, f: b => b.amt ? nu(b.amt) : '<span class="muted">No charge</span>' },
        { l: 'Status', f: b => pill(b.st) },
      ], rows, { open: 'booking' })}
      <footer class="card-f"><span>${rows.length} of ${BOOKINGS.length} shown</span><b>${nu(sum(rows.filter(b => b.st !== 'Cancelled').map(b => b.amt)))}</b></footer>
    </section>`;
};

DR.booking = id => {
  const b = BOOKINGS.find(x => x.id === id);
  if (!b) return null;
  const c = CUSTOMERS.find(x => x.n === b.who || b.who.startsWith(x.n));
  const steps = b.st === 'Cancelled'
    ? [['done', 'Request received', `${b.ch} · ${ago(b.h)}`], ['no', 'Cancelled', 'No charge was taken']]
    : [['done', 'Request received', `${b.ch}`], [b.st === 'Received' ? 'wait' : 'done', b.type === 'Quotation' ? 'Quotation sent' : 'Confirmed', b.st === 'Received' ? 'Reply within one working day' : ''], [b.st === 'Completed' ? 'done' : 'todo', b.type === 'Quotation' || b.type.includes('order') ? 'Delivered' : 'Completed', fullDate(b.d)]];
  return {
    eb: `${b.type} · ${b.id}`,
    title: esc(b.who),
    meta: `${pill(b.st)}${entTag(b.k)}`,
    body: `${big(b.type === 'Quotation' ? 'Estimated value' : 'Amount', b.amt ? nu(b.amt) : 'No charge', b.type === 'Quotation' ? 'To be confirmed in the quotation' : b.st === 'Received' ? 'No payment is taken until confirmed' : '')}
      <div><h3>Booking</h3>${kv([['What', esc(b.item)], ['Date', dFull(b.d)], ['Company', ENT[b.k].full], ['Channel', b.ch], ['Received', ago(b.h)]])}</div>
      <div><h3>Progress</h3>${trail(steps)}</div>
      ${c ? `<div><h3>Customer</h3><button class="li" data-a="open" data-k="customer" data-id="${c.id}">${avatar(c.n)}<div class="li-m"><b>${esc(c.n)}</b><small>${c.seg} · lifetime ${nu(c.ltv)}</small></div>${ic('chevR', 16)}</button></div>` : ''}`,
    foot: b.st === 'Received'
      ? `<button class="btn no" data-a="book" data-v="cancel" data-id="${b.id}">Decline</button><button class="btn" data-a="book" data-v="confirm" data-id="${b.id}">${ic('check', 15, 2)}${b.type === 'Quotation' ? 'Send quotation' : 'Confirm'}</button>`
      : b.st === 'Confirmed'
        ? `<button class="btn no" data-a="book" data-v="cancel" data-id="${b.id}">Cancel booking</button><button class="btn" data-a="book" data-v="done" data-id="${b.id}">${ic('check', 15, 2)}Mark completed</button>`
        : `<button class="btn o" data-a="close">Close</button>`,
  };
};
