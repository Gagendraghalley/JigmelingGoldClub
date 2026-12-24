/* Customers: one record per person or organisation, across every company they buy from. */

const FROM_C = ['#1e4331', '#c6a35a', '#84bb9b', '#a8a191'];
const entDots = ks => `<span class="ents-dots" role="img" aria-label="${ks.map(k => ENT[k].n).join(', ')}">${ks.map(k => `<i style="--c:${ENT[k].c}" title="${ENT[k].n}"></i>`).join('')}</span>`;

V.customers = () => {
  const q = F('cus.q', ''), seg = F('cus.seg'), k = CUST_KPI;
  const rows = CUSTOMERS.filter(c => (seg === 'all' || c.seg === seg) && match(q, c.n, c.id, c.seg));
  const fromTot = sum(CUST_FROM.map(x => x.v));
  return `${pageHead({ eb: 'Operations', title: 'Customers', sub: 'Members, guests, tenants, contractors and companies, with everything they book or buy across the group.', act: `${demoBtn('Export', DEMO, 'o', 'download')}${demoBtn('Add customer', DEMO, '', 'plus')}` })}
    <div class="tiles">
      ${tile({ l: 'Customers', icon: 'users', v: fmtN(k.total), d: change(k.total, k.totalPrev) })}
      ${tile({ l: 'Golf members', icon: 'flag', v: k.members, note: 'all categories' })}
      ${tile({ l: 'Corporate accounts', icon: 'building', v: k.corporate, note: 'invoiced monthly' })}
      ${tile({ l: 'Buy from more than one company', icon: 'swap', v: pct(k.repeat), note: `was ${pct(k.repeatPrev)} last quarter` })}
    </div>
    <div class="row r57">
      ${card('Customers by company', 'With at least one booking or order this year; one customer can count for several', hbars(EK.map(x => ({ l: entTag(x), v: CUST_BY_ENT[x], c: ENT[x].c })), { lw: '130px' }))}
      ${card('Where they come from', `${fmtN(fromTot)} customers with a known origin`, `${segbar(CUST_FROM.map((x, i) => ({ n: x.l, v: x.v, c: FROM_C[i], lt: i > 1 })), { minLabel: 9 })}${kv(CUST_FROM.map((x, i) => [`<span class="ent"><i style="--c:${FROM_C[i]}"></i>${x.l}</span>`, `${fmtN(x.v)} · ${pct(x.v / fromTot * 100)}`]))}`)}
    </div>
    <section class="card flush">
      <header class="card-h"><div><h2>Customer records</h2><p>Largest and most recent, a sample of ${CUSTOMERS.length}</p></div></header>
      <div class="fbar pad">${searchBox('cus.q', q, 'Search customers')}${selectBox('cus.seg', [['all', 'All segments'], ...[...new Set(CUSTOMERS.map(c => c.seg))].sort().map(s => [s, s])], seg, 'Segment')}<span class="sp"></span><span class="xs muted">${rows.length} shown</span></div>
      ${table([
        { l: 'Customer', f: c => who(c.n, c.id, 1) },
        { l: 'Segment', f: c => `${c.seg}<small>${c.from}</small>` },
        { l: 'Buys from', f: c => `${entDots(c.ks)}<small>${c.ks.map(x => ENT[x].n).join(', ')}</small>` },
        { l: 'Lifetime value', r: 1, f: c => c.ltv ? `<b>${nu(c.ltv)}</b>` : '<span class="muted">—</span>' },
        { l: 'Last activity', f: c => rel(c.last).replace(/^./, m => m.toUpperCase()) },
        { l: 'Status', f: c => pill(c.st) },
      ], rows, { open: 'customer' })}
    </section>`;
};

DR.customer = id => {
  const c = CUSTOMERS.find(x => x.id === id);
  if (!c) return null;
  const books = BOOKINGS.filter(b => b.who === c.n || b.who.startsWith(c.n));
  const mem = MEMBERS.find(m => m.n === c.n), debt = DEBTORS.find(d => d.n === c.n);
  return {
    eb: `${c.seg} · ${c.id}`,
    title: esc(c.n),
    meta: `${pill(c.st)}<span class="pill plain">${c.from}</span>`,
    body: `<div class="dr-tiles">${big('Lifetime value', c.ltv ? nu(c.ltv) : '—')}${big('Bookings in sample', books.length)}</div>
      ${debt ? banner(debt.days > 90 ? 'bad' : 'warn', 'wallet', `Owes <b>${nu(debt.amt)}</b> to the ${ENT[debt.k].full}, ${debt.days} days old.`) : ''}
      <div><h3>Buys from</h3><div class="tagrow">${c.ks.map(k => entTag(k, true)).join('')}</div></div>
      <div><h3>Record</h3>${kv([['Segment', c.seg], ['Origin', c.from], ['Last activity', fullDate(c.last)], mem ? ['Golf membership', `${mem.cat}, ${mem.id}`] : null])}</div>
      <div><h3>Bookings and orders</h3>${books.length ? `<div class="list">${books.map(b => `<button class="li" data-a="open" data-k="booking" data-id="${b.id}"><div class="li-m"><b>${b.type}: ${esc(b.item)}</b><small>${b.id} · ${fullDate(b.d)} · ${entTag(b.k)}</small></div>${pill(b.st)}</button>`).join('')}</div>` : '<p class="note">None in this sample.</p>'}</div>`,
    foot: `${demoBtn('Edit', DEMO, 'o')}${demoBtn('Send a message', DEMO, '', 'send')}`,
  };
};
