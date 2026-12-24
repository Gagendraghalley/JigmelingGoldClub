/* Finance and funding: Royal Project funding, the golf course development budget, revenue and cost,
   inter-company transactions and money owed to the group. */

const nu2 = v => 'Nu.\u00a0' + fmtN(v, 2);

/** Waterfall from funds received to the shortfall. Steps add or take away; totals start at zero. */
function bridge() {
  const F_ = FUNDS, steps = [
    { l: 'Funding received', a: 0, b: F_.received, k: 'up' },
    { l: 'Interest earned', a: F_.received, b: F_.available, k: 'up' },
    { l: 'Total available', a: 0, b: F_.available, k: 'tot' },
    { l: 'Cumulative expenditure', a: F_.balance, b: F_.available, k: 'down', neg: 1 },
    { l: 'Reported balance', a: 0, b: F_.balance, k: 'tot' },
    { l: 'Pending bills', a: -F_.shortfall, b: F_.balance, k: 'down', neg: 1 },
    { l: 'Shortfall', a: -F_.shortfall, b: 0, k: 'short', neg: 1 },
  ];
  const lo = -30e6, hi = 120e6, x = v => (v - lo) / (hi - lo) * 100, ticks = [-20e6, 0, 20e6, 40e6, 60e6, 80e6, 100e6];
  return `<div class="wf" role="table" aria-label="From funding received to the shortfall, Nu.">
    <div class="wf-r wf-ax" role="row" aria-hidden="true"><span></span><span class="wf-t">${ticks.map(t => `<i style="left:${x(t)}%">${fmtN(t / 1e6)}M</i>`).join('')}</span><span></span></div>
    ${steps.map(s => `<div class="wf-r ${s.k}" role="row"><span role="rowheader">${s.l}</span><span class="wf-t" role="cell"><s style="left:${x(0)}%"></s><i style="left:${x(Math.min(s.a, s.b))}%;width:${(Math.abs(s.b - s.a)) / (hi - lo) * 100}%"></i></span><b role="cell">${s.neg ? '−' : ''}${nuM(Math.abs(s.b - s.a))}</b></div>`).join('')}
  </div>${legend([['Adds funds', '#3d7a58'], ['Takes funds away', '#d27a68'], ['Running total', '#1e4331'], ['Shortfall', '#a8261b']])}`;
}

const FIN_TABS = [['funding', 'Royal Project funding'], ['budget', 'Golf course budget'], ['revenue', 'Revenue and cost'], ['interco', 'Inter-company'], ['recv', 'Money owed']];

const FIN = {
  funding() {
    const F_ = FUNDS;
    return `<div class="tiles t6">
      ${tile({ l: 'Funding received', icon: 'coins', v: nuM(F_.received), note: `of up to Nu. 1,000M assured` })}
      ${tile({ l: 'Interest earned', icon: 'up', v: nuM(F_.interest), note: 'on funds held' })}
      ${tile({ l: 'Cumulative expenditure', icon: 'wallet', v: nuM(F_.spent), note: `${pct(F_.spent / F_.available * 100, 1)} of funds available` })}
      ${tile({ l: 'Reported balance', icon: 'wallet', v: nuM(F_.balance), note: `at ${F_.asOf}` })}
      ${tile({ l: 'Pending bills', icon: 'file', v: nuM(F_.pending), note: `${PENDING_BILLS.length} certified bills` })}
      ${tile({ l: 'Shortfall against bills', icon: 'alert', v: nuM(F_.shortfall), note: 'Board decision needed', alert: true })}
    </div>
    ${banner('warn', 'info', `These are historical project figures from the report of <b>${F_.asOf}</b>. Update them against the latest bank statements, expenditure records and certified bills before using them as the current position.`)}
    <div class="row r75">
      ${card('From funds received to the shortfall', 'Nu. million, financial report at 31 October 2026', bridge(), { foot: `<span>No loans or conventional borrowing: funding comes from the Royal Project.</span>` })}
      <div class="stack">
        ${card('Pending bills', 'Certified and waiting for funds', `<div class="list">${PENDING_BILLS.map(b =>
          `<div class="li"><span class="li-ic warn">${ic('file', 17)}</span><div class="li-m"><b>${b.to}</b><small>${b.what} · ${fullDate(b.date)}</small></div><div class="li-r"><b>${nu(b.amt)}</b>${pill(b.st)}</div></div>`).join('')}</div>
          ${kv([['Total pending', nu2(FUNDS.pending), 'tot'], ['Reported balance', nu2(FUNDS.balance)], ['Shortfall', nu2(FUNDS.shortfall), 'bad']])}
          <p class="note">All outstanding liabilities should be reconciled and verified before payment.</p>`,
          { foot: `${demoBtn('Reconcile bills', DEMO, 'o s', 'check')}${linkTo('approvals', 'In approvals')}` })}
        ${card('Royal Project commitment', 'Released so far against the amount assured', `${big('Released', pct(F_.received / F_.assured * 100) + ' of Nu. 100 crore', `${nuM(F_.received)} received · ${nuM(F_.assured - F_.received)} still to be released`)}${meter(F_.received, F_.assured, 'forest')}`)}
      </div>
    </div>
    ${card('Reconciliation', 'As recorded in the financial report, Nu.', table([{ l: 'Particulars', f: r => r.b ? `<b>${r.l}</b>` : r.l }, { l: 'Amount (Nu.)', r: 1, f: r => r.bad ? `<b class="neg">${fmtN(r.v, 2)}</b>` : r.b ? `<b>${fmtN(r.v, 2)}</b>` : fmtN(r.v, 2) }],
      [{ l: 'Funding received', v: F_.received }, { l: 'Interest earned', v: F_.interest }, { l: 'Total available funds', v: F_.available, b: 1 }, { l: 'Cumulative expenditure', v: F_.spent }, { l: 'Reported available balance', v: F_.balance, b: 1 }, { l: 'Pending bills', v: F_.pending }, { l: 'Funding shortfall against pending bills', v: F_.shortfall, b: 1, bad: 1 }]), { cls: 'flush', act: demoBtn('Export', DEMO, 'o s', 'download') })}`;
  },

  budget() {
    const L = [...BUDGET.lines].sort((a, b) => b.b - a.b), spent = sum(L.map(l => l.s));
    return `<div class="tiles">
      ${tile({ l: 'Golf course budget', icon: 'flag', v: nuM(BUDGET.total), note: `Revised ${BUDGET.date}` })}
      ${tile({ l: 'Spent so far', icon: 'wallet', v: nuM(spent), note: `${pct(spent / BUDGET.total * 100, 1)} of the budget` })}
      ${tile({ l: 'Still to spend', icon: 'coins', v: nuM(BUDGET.total - spent), note: `${L.filter(l => !l.s).length} lines not started` })}
      ${tile({ l: 'Funds in hand', icon: 'alert', v: nuM(FUNDS.balance), note: `${pct(FUNDS.balance / (BUDGET.total - spent) * 100, 1)} of what is left to spend`, alert: true })}
    </div>
    <div class="row r75">
      ${card('Budget lines', `Nu. ${fmtN(BUDGET.total, 2)}, revised ${BUDGET.date} · the split by line is sample data`, table([
        { l: 'Line', f: l => `<b>${l.n}</b>` },
        { l: 'Budget', r: 1, f: l => nuM(l.b) },
        { l: 'Spent', r: 1, f: l => l.s ? nuM(l.s) : '<span class="muted">—</span>' },
        { l: 'Remaining', r: 1, f: l => nuM(l.b - l.s) },
        { l: 'Used', w: '170px', f: l => meterRow(l.s, l.b, 'forest') },
      ], L, { foot: `<td>Total</td><td class="r">${nuM(BUDGET.total)}</td><td class="r">${nuM(spent)}</td><td class="r">${nuM(BUDGET.total - spent)}</td><td>${meterRow(spent, BUDGET.total, 'forest')}</td>` }), { cls: 'flush', act: demoBtn('Export', DEMO, 'o s', 'download') })}
      <div class="stack">
        ${card('Recommended order of investment', 'Section 11.2 of the business plan; progress is sample', `<ol class="steps">${ALLOCATION.map((a, i) =>
          `<li><span class="num">${i + 1}</span><div><b>${a.n}</b><small>${entTag(a.k)}${pill(a.st)}</small>${a.p ? meterRow(a.p, 100, 'forest') : ''}</div></li>`).join('')}</ol>`)}
        ${card('Not in this budget', 'To be budgeted under the company that will run each one', `<ul class="ticks">${EXCLUDED.map(x => `<li>${ic('x', 14, 2)}${x}</li>`).join('')}</ul>`)}
      </div>
    </div>`;
  },

  revenue() {
    const ytd = k => sum(REVENUE[k]), all = sum(EK.map(ytd));
    const rows = EK.map(k => ({ id: k, k, dec: REVENUE[k][MI], nov: REVENUE[k][MI - 1], ytd: ytd(k) }));
    return `<div class="row r66 md2">
      ${card('Monthly revenue by company', 'Nu. million, January to December 2026', `${entLegend(EK)}${viz('revl', { type: 'lines', h: 280, endLabel: 1, label: 'Monthly revenue by company, 2026', series: EK.map(k => ({ k, n: ENT[k].n, c: ENT[k].c })), rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: Object.fromEntries(EK.map(k => [k, REVENUE[k][i]])) })), vf: revM, yf: v => v + 'M' })}`, { act: tvBtn('revl') })}
      ${card('Revenue and operating cost', 'Group total, Nu. million a month', `${legend([['Group revenue', '#1e4331'], ['Operating cost', '#c6a35a', 'ln']])}${viz('rvc', { type: 'cols', h: 280, label: 'Group revenue and operating cost by month, 2026', series: [{ k: 'r', n: 'Group revenue', c: '#1e4331' }], rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: { r: groupRev(i) }, line: OPEX[i] })), line: { n: 'Operating cost' }, vf: revM, yf: v => v + 'M' })}`, { act: tvBtn('rvc') })}
    </div>
    ${card('By company', 'Revenue in Nu. million; the five companies keep separate accounts', table([
      { l: 'Company', f: r => entTag(r.k, true) },
      { l: 'November', r: 1, f: r => revM(r.nov) },
      { l: 'December', r: 1, f: r => `<b>${revM(r.dec)}</b>` },
      { l: 'Change', r: 1, f: r => { const d = change(r.dec, r.nov); return `<span class="delta ${Math.abs(d) < .05 ? 'flat' : d > 0 ? 'ok' : 'bad'}">${d >= 0 ? '+' : '−'}${fmtN(Math.abs(d), 1)}%</span>`; } },
      { l: 'Year to date', r: 1, f: r => revM(r.ytd) },
      { l: 'Share of group', w: '200px', f: r => `<div class="mt-row">${meter(r.ytd, all, 'forest')}<b>${pct(r.ytd / all * 100)}</b></div>` },
    ], rows, { foot: `<td>Group</td><td class="r">${revM(groupRev(MI - 1))}</td><td class="r">${revM(groupRev(MI))}</td><td class="r">${fmtN(change(groupRev(MI), groupRev(MI - 1)), 1)}%</td><td class="r">${revM(all)}</td><td></td>` }), { cls: 'flush' })}`;
  },

  interco() {
    const tot = sum(INTERCO.map(x => x.amt)), done = sum(INTERCO.filter(x => x.st === 'Settled').map(x => x.amt));
    const ops = EK.map(k => ({ k, v: HEADCOUNT[k] })), hc = sum(ops.map(o => o.v)), shared = INTERCO.find(x => x.from === 'parent');
    const side = k => k === 'all' ? '<span class="ent"><i style="--c:#c6a35a"></i>All companies</span>' : entTag(k);
    return `<div class="tiles">
      ${tile({ l: 'Inter-company, this quarter', icon: 'swap', v: nuM(tot), note: `${INTERCO.length} transactions` })}
      ${tile({ l: 'Settled', icon: 'check', v: nuM(done), note: `${pct(done / tot * 100)} of the value` })}
      ${tile({ l: 'Invoiced or pending', icon: 'clock', v: nuM(tot - done), note: 'to clear before consolidation' })}
    </div>
    <div class="row r75">
      ${card('Transactions between group companies', 'Kept apart in each ledger so the group accounts consolidate cleanly', table([
        { l: 'Ref', f: x => `<span class="code">${x.id}</span>` },
        { l: 'From', f: x => side(x.from) },
        { l: 'To', f: x => side(x.to) },
        { l: 'What', f: x => x.what },
        { l: 'Amount', r: 1, f: x => `<b>${nu(x.amt)}</b>` },
        { l: 'Status', f: x => pill(x.st) },
      ], INTERCO), { cls: 'flush' })}
      ${card('Shared services, Q4', `${nuM(shared.amt)} for finance, HR, IT and legal, split by headcount`, `${segbar(ops.map(o => ({ n: ENT[o.k].n, v: o.v, c: ENT[o.k].c, fv: nu(Math.round(shared.amt * o.v / hc)) })), { minLabel: 12 })}
        ${kv(ops.map(o => [entTag(o.k), nu(Math.round(shared.amt * o.v / hc))]))}
        <p class="note">Written service arrangements set how shared costs are charged (section 10.4). Headcount is the sample basis.</p>`)}
    </div>`;
  },

  recv() {
    const tot = sum(RECEIVABLES.map(r => r.v)), old = sum(RECEIVABLES.slice(2).map(r => r.v));
    const ageC = ['#84bb9b', '#e2b44f', '#d27a68', '#a8261b'];
    return `<div class="tiles">
      ${tile({ l: 'Owed to the group', icon: 'coins', v: nuM(tot), note: 'all companies' })}
      ${tile({ l: 'Over 60 days', icon: 'clock', v: nuM(old), note: `${pct(old / tot * 100, 1)} of the total`, alert: true })}
      ${tile({ l: 'Largest debtor', icon: 'users', v: nuM(DEBTORS[0].amt), note: DEBTORS[0].n })}
    </div>
    <div class="row r57">
      ${card('By age', 'Nu., all companies', hbars(RECEIVABLES.map((r, i) => ({ l: r.l, v: r.v, c: ageC[i] })), { f: v => nuM(v), lw: '110px' }))}
      ${card('Largest debtors', 'Follow up from the oldest', table([
        { l: 'Customer', f: d => `<b>${d.n}</b>` },
        { l: 'Company', f: d => entTag(d.k) },
        { l: 'Owed', r: 1, f: d => nu(d.amt) },
        { l: 'Days', r: 1, f: d => d.days },
        { l: 'Status', f: d => pill(d.days > 90 ? 'Overdue' : d.days > 60 ? 'Late' : 'Due soon') },
        { l: '', r: 1, f: d => demoBtn('Remind', `Reminder to ${d.n}: ${DEMO}`, 'o xs', 'send') },
      ], [...DEBTORS].sort((a, b) => b.days - a.days)), { cls: 'flush' })}
    </div>`;
  },
};

V.finance = () => {
  const t = T('fin', 'funding');
  return `${pageHead({ eb: 'Parent company', title: 'Finance and funding', sub: 'Royal Project funding, the golf course development budget, revenue by company, inter-company charges and money owed.', act: `${demoBtn('Record a payment', DEMO, 'o', 'plus')}${demoBtn('Export to Excel', DEMO, 'o', 'download')}` })}
    ${tabs('fin', FIN_TABS, t)}
    ${FIN[t]()}`;
};
