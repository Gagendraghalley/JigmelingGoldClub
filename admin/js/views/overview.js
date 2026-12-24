/* Group overview: the parent company's morning view of all five companies. */

const MI = 11; // December, the latest month in the sample data
const groupRev = i => sum(EK.map(k => REVENUE[k][i]));
const revM = v => 'Nu.\u00a0' + fmtN(v, 2) + 'M';
const lvlTag = l => `<span class="lvl${l === 'Board' ? ' board' : ''}">${l === 'PM' ? 'Project Manager' : l}</span>`;

/** The headline for each company card. */
const CO_CARD = {
  golf: () => ({ v: fmtN(GOLF.kpi.rounds), l: 'rounds in December', s: `${GOLF.kpi.members} members · green fees ${nuM(GOLF.kpi.greenFees)}`, trend: GOLF.rounds }),
  hotel: () => ({ v: pct(HOTEL.kpi.occ), l: 'occupancy in December', s: `Average rate ${nu(HOTEL.kpi.adr)} · guests ${HOTEL.kpi.csat} of 5`, trend: HOTEL.occ }),
  nursery: () => ({ v: fmtN(NURSERY.kpi.stock), l: 'plants and turf in stock', s: `Survival ${pct(NURSERY.kpi.survival, 1)} · ${CONTRACTS.filter(c => c.st === 'In progress').length} landscaping jobs`, trend: NURSERY.toGolf.map((v, i) => v + NURSERY.external[i]) }),
  mines: () => ({ v: fmtN(MINES.kpi.prod) + ' t', l: 'extracted in December', s: `${pct(MINES.kpi.prod / MINES.kpi.limit * 100)} of the approved limit · trial permit`, trend: MINES.prod }),
  re: () => { const o = sum(PORTFOLIO.map(p => p.occ)), u = sum(PORTFOLIO.map(p => p.units)); return { v: pct(o / u * 100), l: 'of units let', s: `${o} of ${u} units · ${RE_KPI.renew} renewals due`, trend: RE_INCOME }; },
};

function coCard(k) {
  const e = ENT[k], x = CO_CARD[k](), r = REVENUE[k], d = change(r[MI], r[MI - 1]);
  return `<a class="co" href="#${e.r}" style="--c:${e.c}">
    <div class="co-h"><span class="co-ic">${ic(e.icon, 19)}</span><div><b>${e.n}</b><small>${e.lead}</small></div>${ic('chevR', 16, 1.8)}</div>
    <div class="co-b"><div><div class="co-v">${x.v}</div><div class="co-l">${x.l}</div></div>${spark(x.trend, e.c, 84, 34)}</div>
    <p class="co-s">${x.s}</p>
    <div class="co-f"><span>December revenue</span><span class="co-fv"><b>${revM(r[MI])}</b><span class="delta ${Math.abs(d) < .05 ? 'flat' : d > 0 ? 'ok' : 'bad'}">${ic(d >= 0 ? 'up' : 'down', 13, 2)}<span class="sr">${d >= 0 ? 'up' : 'down'}</span>${fmtN(Math.abs(d), 1)}%</span></span></div>
  </a>`;
}

/** Royal Project funding: dark card shared with the finance page. */
function fundCard(o = {}) {
  const used = FUNDS.spent / FUNDS.available * 100;
  return card('Royal Project funding', `Financial report at ${FUNDS.asOf}`, `
    <div class="fund-big"><span>Reported balance</span><b>${nuM(FUNDS.balance)}</b><small>of ${nuM(FUNDS.available)} received with interest</small></div>
    ${segbar([{ n: 'Spent', v: FUNDS.spent, c: '#dcc28a', lt: 1, fv: nuM(FUNDS.spent) }, { n: 'Balance', v: FUNDS.balance, c: '#3d7a58', fv: nuM(FUNDS.balance) }], { minLabel: 10 })}
    ${legend([['Spent ' + pct(used), '#dcc28a'], ['Balance ' + pct(100 - used), '#3d7a58']])}
    ${kv([['Pending bills', nuM(FUNDS.pending)], ['Shortfall against pending bills', nuM(FUNDS.shortfall), 'bad']])}`,
    { cls: 'dark', foot: o.foot === false ? '' : `<span>Assured up to Nu. 100 crore</span>${linkTo('finance', 'Finance')}` });
}

V.overview = () => {
  const rev = groupRev(MI), revP = groupRev(MI - 1), cost = OPEX[MI], costP = OPEX[MI - 1];
  const mg = (rev - cost) / rev * 100, mgP = (revP - costP) / revP * 100;
  const pend = openApprovals(), urgent = pend.filter(a => a.pri === 'Urgent');

  const tiles = `<div class="tiles t6">
    ${tile({ l: 'Group revenue, December', icon: 'coins', v: revM(rev), d: change(rev, revP), vs: 'vs November', trend: MONTHS.map((_, i) => groupRev(i)), c: '#1e4331' })}
    ${tile({ l: 'Operating cost, December', icon: 'wallet', v: revM(cost), d: change(cost, costP), good: false, vs: 'vs November', trend: OPEX, c: '#1e4331' })}
    ${tile({ l: 'Operating margin', icon: 'bars', v: fmtN(mg, 1), unit: '%', note: `${mg >= mgP ? '+' : '−'}${fmtN(Math.abs(mg - mgP), 1)} points vs November` })}
    ${tile({ l: 'Golf budget used', icon: 'flag', v: pct(FUNDS.spent / BUDGET.total * 100, 1), note: `${nuM(FUNDS.spent)} of ${nuM(BUDGET.total)}` })}
    ${tile({ l: 'Funding shortfall', icon: 'alert', v: nuM(FUNDS.shortfall), note: `Bills ${nuM(FUNDS.pending)} · balance ${nuM(FUNDS.balance)}`, alert: true })}
    ${tile({ l: 'Approvals waiting', icon: 'approve', v: pend.length, note: `${urgent.length} urgent · ${nuM(sum(pend.map(a => a.amt)))}` })}
  </div>`;

  const revChart = card('Revenue by company', 'Nu. million a month in 2026, with the group’s operating cost as a line', `
    ${legend([...EK.map(k => [ENT[k].n, ENT[k].c]), ['Operating cost', INK, 'ln']])}
    ${viz('rev', { type: 'cols', h: 290, label: 'Monthly revenue by company, January to December 2026, with operating cost', series: EK.map(k => ({ k, n: ENT[k].n, c: ENT[k].c })), rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: Object.fromEntries(EK.map(k => [k, REVENUE[k][i]])), line: OPEX[i] })), line: { n: 'Operating cost' }, vf: revM, yf: v => v + 'M' })}`,
    { act: tvBtn('rev'), foot: `<span>Year to date: <b>${revM(sum(MONTHS.map((_, i) => groupRev(i))))}</b> revenue · <b>${revM(sum(OPEX))}</b> operating cost</span>${linkTo('finance', 'Finance')}` });

  const attention = card('Needs attention', `${ALERTS.length} items across the group`, `<div class="list">${ALERTS.map(a =>
    `<a class="li" href="#${a.r}"><span class="li-ic ${a.tone}">${ic(a.icon, 18)}</span><div class="li-m"><b>${a.t}</b><small>${a.s}</small></div>${ic('chevR', 16, 1.8)}</a>`).join('')}</div>`, { cls: 'att' });

  const apv = card('Waiting for a decision', `${pend.length} open · routed by amount under the delegation of authority`, `<div class="list">${pend.slice(0, 5).map(a =>
    `<button class="li" data-a="open" data-k="approval" data-id="${a.id}"><span class="li-ic${a.pri === 'Urgent' ? ' bad' : ''}">${ic(a.icon, 17)}</span><div class="li-m"><b class="clip">${esc(a.t)}</b><small>${entTag(a.k)}<span>${a.type}</span><span>${ago(a.h)}</span></small></div><div class="li-r"><b>${nuM(a.amt)}</b>${lvlTag(a.lvl)}</div></button>`).join('')}</div>`,
    { foot: `<span>${urgent.length} marked urgent</span>${linkTo('approvals', 'All approvals')}` });

  const feed = card('Recent activity', 'Across the parent company and the five companies', `<ol class="feed">${ACTIVITY.map(x =>
    `<li><span class="d" style="--c:${entOf(x.k).c}"></span><p>${x.t}<br><span class="xs muted">${entOf(x.k).n}</span></p><time>${ago(x.h)}</time></li>`).join('')}</ol>`);

  return `${pageHead({ eb: dFull(TODAY), title: 'Good morning, Karma', sub: 'Royal Jigmeling Golf Club and its five companies at a glance. Funding figures come from the financial report of 31 October 2026; everything else is sample data.', act: `${demoBtn('Board pack', 'Exporting the board pack needs the reporting server. ' + DEMO, 'o', 'download')}<a class="btn" href="#approvals">${ic('approve', 16)}Review ${pend.length} approvals</a>` })}
    ${tiles}
    <section class="cos" aria-label="The five companies">${EK.map(coCard).join('')}</section>
    <div class="row r84">${revChart}${attention}</div>
    <div class="row r444">${fundCard()}${apv}${feed}</div>`;
};
