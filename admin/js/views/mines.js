/* Mining Company: production against the approved limit, stockpiles, dispatches, quality tests,
   environmental monitoring and equipment. */

const MC = ENT.mines.c;
const envOk = e => e.min ? e.v >= e.lim : e.v <= e.lim;

function minesKpis() {
  const k = MINES.kpi, ok = MENV.filter(envOk).length;
  return `<div class="tiles t6">
    ${tile({ l: 'Extracted in December', icon: 'mountain', v: fmtN(k.prod), unit: 't', note: `${pct(k.prod / k.limit * 100)} of the ${fmtN(k.limit)} t limit`, trend: MINES.prod, c: MC })}
    ${tile({ l: 'Sold', icon: 'truck', v: fmtN(k.sales), unit: 't', d: change(k.sales, k.salesPrev) })}
    ${tile({ l: 'Production cost', icon: 'coins', v: nu(k.unitCost), unit: '/ t', d: change(k.unitCost, k.unitCostPrev), good: false })}
    ${tile({ l: 'Revenue', icon: 'wallet', v: nuM(k.rev), note: 'sand, aggregates, gravel and stone' })}
    ${tile({ l: 'Quality tests passed', icon: 'check', v: pct(k.quality, 1), note: `was ${pct(k.qualityPrev, 1)} · 1 batch held` })}
    ${tile({ l: 'Environmental limits', icon: 'drop', v: `${ok} of ${MENV.length}`, note: 'readings within permit', alert: ok < MENV.length })}
  </div>`;
}

const MIN_TABS = {
  prod() {
    return `<div class="row r75">
      ${card('Production against the approved limit', 'Thousand tonnes a month, 2026; the monsoon stops river extraction from June to August', `${legend([['Extracted', MC], ['Monthly limit, 25,000 t', REFC, 'dash']])}${viz('mprod', { type: 'cols', h: 270, label: 'Tonnes extracted by month against the monthly limit', series: [{ k: 'p', n: 'Extracted', c: MC }], rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: { p: MINES.prod[i] } })), ref: { n: 'Limit', v: 25 }, vf: v => fmtN(v, 1) + 'k t', yf: v => v + 'k' })}`, { act: tvBtn('mprod') })}
      ${card('Stockpiles', `${fmtN(sum(MSTOCK.map(s => s.t)))} t at the yard · how full each bay is`, hbars(MSTOCK.map(s => ({ l: s.l, s: `${fmtN(s.t)} of ${fmtN(s.cap)} t`, v: s.t / s.cap * 100, c: MC })), { max: 100, track: 1, f: v => pct(v), lw: '140px' }))}
    </div>`;
  },

  disp() {
    const t = sum(DISPATCH.map(d => d.tn)), trucks = new Set(DISPATCH.map(d => d.truck)).size;
    return `<div class="tiles">
      ${tile({ l: 'Loads today', icon: 'truck', v: DISPATCH.length, note: `${trucks} trucks` })}
      ${tile({ l: 'Tonnes dispatched', icon: 'mountain', v: fmtN(t), unit: 't', note: `${fmtN(sum(DISPATCH.filter(d => d.k !== 'ext').map(d => d.tn)))} t to group companies` })}
      ${tile({ l: 'Weighbridge', icon: 'check', v: 'Calibrated', note: 'certificate valid to Dec 2027' })}
    </div>
    ${card('Dispatch log, today', dFull(TODAY), table([
      { l: 'Note', f: d => `<span class="code">${d.id}</span>` },
      { l: 'Time', f: d => `<b class="tnum">${d.t}</b>` },
      { l: 'Truck', f: d => `<span class="code">${d.truck}</span>` },
      { l: 'Material', f: d => d.mat },
      { l: 'Tonnes', r: 1, f: d => d.tn },
      { l: 'Delivered to', f: d => `${d.to}<small>${d.cust}</small>` },
      { l: 'Customer', f: d => entTag(d.k) },
      { l: 'Status', f: d => pill(d.st) },
    ], DISPATCH), { cls: 'flush', act: demoBtn('New dispatch', DEMO, 's', 'plus') })}`;
  },

  qual() {
    return `<div class="row r66">
      ${card('Quality tests', 'Latest results against the specification', table([
        { l: 'Test', f: q => `<b>${q.test}</b><small>${q.mat} · ${q.id}</small>` },
        { l: 'Result', r: 1, f: q => `<b>${q.res}</b>` },
        { l: 'Limit', r: 1, f: q => q.lim },
        { l: 'Status', f: q => pill(q.st) },
      ], MTESTS), { cls: 'flush', foot: '<span>MQ-1187 failed: the washed sand batch is held for re-washing.</span>' })}
      ${card('Environmental monitoring', 'Readings this week against permit limits', `<div class="env">${MENV.map(e => {
        const max = Math.max(e.v, e.lim) * 1.25, ok = envOk(e);
        return `<div class="env-r"><div class="env-l"><b>${e.l}</b><small>${e.min ? 'Target at least' : 'Limit'} ${fmtN(e.lim, e.lim % 1 ? 1 : 0)} ${e.u}</small></div><span class="hb-t"><i style="width:${e.v / max * 100}%;--c:${ok ? '#3d7a58' : '#c98a16'}"></i><s style="left:${e.lim / max * 100}%" title="${e.min ? 'Target' : 'Limit'}"></s></span><b>${fmtN(e.v, e.v % 1 ? 1 : 0)} ${e.u}</b>${pill(ok ? 'Within limit' : 'Below target', ok ? 'ok' : 'warn')}</div>`;
      }).join('')}</div>${legend([['Reading', '#3d7a58'], ['Limit or target', REFC, 'dash']])}`)}
    </div>`;
  },

  fleet() {
    const lic = LICENCES.filter(l => l.k === 'mines');
    return `<div class="row r66">
      ${card('Equipment', `${MFLEET.filter(m => m.st === 'In use').length} of ${MFLEET.length} in use`, `<div class="list">${MFLEET.map(m =>
        `<div class="li"><span class="li-ic${m.st === 'Out of order' ? ' bad' : ''}">${ic(m.n.startsWith('Tipper') ? 'truck' : 'tool', 17)}</span><div class="li-m"><b>${m.n}</b><small><span class="code">${m.id}</span>${m.hrs ? `<span>${fmtN(m.hrs)} engine hours</span>` : ''}${m.note ? `<span>${m.note}</span>` : ''}</small></div>${pill(m.st)}</div>`).join('')}</div>`)}
      ${card('Licences for mining', 'Extraction is limited to the trial permit until the lease is granted', `<div class="list">${lic.map(l =>
        `<button class="li" data-a="open" data-k="licence" data-id="${l.id}"><span class="li-ic">${ic('doc', 17)}</span><div class="li-m"><b>${l.n}</b><small>${l.auth} · target ${fullDate(l.due)}</small></div>${pill(l.st)}</button>`).join('')}</div>`, { foot: `<span>All licences and approvals</span>${linkTo('compliance', 'Compliance')}` })}
    </div>`;
  },
};

V.mines = () => {
  const t = T('min', 'prod'), lic = LICENCES.find(l => l.id === 'REG-07');
  return `${pageHead({ eb: ENT.mines.full, c: MC, title: 'Mining', sub: 'Approved extraction, processing and supply of sand, aggregates, gravel and stone to the group and to contractors.', act: `<a class="btn o" href="../index.html#mines" target="_blank" rel="noopener">${ic('external', 15)}Materials page</a>${demoBtn('New quotation', DEMO, '', 'plus')}` })}
    ${banner('warn', 'shield', `<b>Mining lease and extraction licence: ${lic.st.toLowerCase()}</b> with the ${lic.auth}, target ${fullDate(lic.due)}. Until it is granted, extraction stays within the trial permit.`, `<button class="btn o s" data-a="open" data-k="licence" data-id="REG-07">Details</button>`)}
    ${minesKpis()}
    ${tabs('min', [['prod', 'Production'], ['disp', 'Dispatch', DISPATCH.length], ['qual', 'Quality and environment'], ['fleet', 'Equipment and licences']], t)}
    ${MIN_TABS[t]()}`;
};
