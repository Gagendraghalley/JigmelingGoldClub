/* Compliance and risk: the licences and approvals register (section 18) and the risk register (section 15). */

const RISK_TONE = { Critical: 'bad', High: 'bad', Medium: 'warn', Low: 'ok' };
const RISK_BG = s => s >= 15 ? '#f3cbc5' : s >= 10 ? '#f8ddd8' : s >= 5 ? '#fcefd4' : '#e3f1e8';
const licDone = l => ['Approved', 'Completed'].includes(l.st);
const expSoon = l => l.exp && daysFrom(l.exp) <= 90;
const trendIc = t => t === 'up' ? `<span class="tr bad">${ic('up', 14, 2)}Rising</span>` : t === 'down' ? `<span class="tr ok">${ic('down', 14, 2)}Falling</span>` : '<span class="tr">Steady</span>';

const CMP_TABS = {
  lic() {
    const co = F('lic.co'), rows = LICENCES.filter(l => co === 'all' || l.k === co);
    const by = s => LICENCES.filter(l => l.st === s).length;
    return `<div class="tiles">
      ${tile({ l: 'Approved or completed', icon: 'check', v: LICENCES.filter(licDone).length, note: `of ${LICENCES.length} items in the register` })}
      ${tile({ l: 'With an authority', icon: 'clock', v: by('In review'), note: 'in review' })}
      ${tile({ l: 'Not started or draft', icon: 'doc', v: by('Not started') + by('Draft'), note: 'mostly hospitality, for later phases' })}
      ${tile({ l: 'Expiring in 90 days', icon: 'alert', v: LICENCES.filter(expSoon).length, note: LICENCES.filter(expSoon).map(l => l.n.split(',')[0]).join(', ') || 'none', alert: LICENCES.some(expSoon) })}
    </div>
    <section class="card flush">
      <header class="card-h"><div><h2>Licences and approvals</h2><p>Each item has a responsible officer, as the risk register asks</p></div><div class="card-a">${demoBtn('Add item', DEMO, 'o s', 'plus')}</div></header>
      <div class="fbar pad">${chips('lic.co', [['all', 'All', { n: LICENCES.length }], ['parent', 'Parent', { c: PARENT.c, n: LICENCES.filter(l => l.k === 'parent').length }], ...EK.map(k => [k, ENT[k].n, { c: ENT[k].c, n: LICENCES.filter(l => l.k === k).length }])], co)}</div>
      ${table([
        { l: 'Ref', f: l => `<span class="code">${l.id}</span>` },
        { l: 'Licence or approval', f: l => `<b>${l.n}</b><small>${l.auth}</small>` },
        { l: 'Company', f: l => entTag(l.k) },
        { l: 'Status', f: l => pill(l.st) },
        { l: 'Target date', f: l => `${fullDate(l.due)}<small${!licDone(l) && daysFrom(l.due) < 0 ? ' class="neg"' : ''}>${licDone(l) ? 'done' : rel(l.due)}</small>` },
        { l: 'Expires', f: l => l.exp ? `${fullDate(l.exp)}${expSoon(l) ? pill('Expiring') : `<small>${rel(l.exp)}</small>`}` : '<span class="muted">—</span>' },
      ], rows, { open: 'licence' })}
    </section>`;
  },

  risk() {
    const cells = [];
    for (let l = 5; l >= 1; l--) for (let i = 1; i <= 5; i++) {
      const rs = RISKS.filter(r => r.l === l && r.i === i);
      cells.push(`<div class="rm-c" style="--h:${RISK_BG(l * i)}"${rs.length ? '' : ' aria-hidden="true"'}>${rs.map(r => `<button class="rm-b" data-a="open" data-k="risk" data-id="${r.id}" title="${r.area}: ${r.exp}">${r.id}</button>`).join('')}</div>`);
    }
    const sorted = [...RISKS].sort((a, b) => riskScore(b) - riskScore(a));
    return `<div class="row r48">
      ${card('Risk matrix', 'Likelihood against impact, 1 to 5', `<div class="rmx"><span class="rm-y">Likelihood</span><div class="rm-yl">${[5, 4, 3, 2, 1].map(n => `<span>${n}</span>`).join('')}</div><div class="rm-g">${cells.join('')}</div><div class="rm-xl">${[1, 2, 3, 4, 5].map(n => `<span>${n}</span>`).join('')}</div><span class="rm-x">Impact</span></div>
        ${legend([['Critical, 15 and over', '#f3cbc5'], ['High, 10 to 14', '#f8ddd8'], ['Medium, 5 to 9', '#fcefd4'], ['Low, under 5', '#e3f1e8']])}`)}
      ${card('Risk register', `${RISKS.length} risks · ${RISKS.filter(r => riskScore(r) >= 15).length} critical`, table([
        { l: 'Risk', f: r => `<b>${r.id} · ${r.area}</b><small>${r.exp}</small>` },
        { l: 'Score', f: r => { const s = riskScore(r); return `${pill(`${riskLevel(s)} · ${s}`, RISK_TONE[riskLevel(s)])}<small>${r.l} × ${r.i}</small>`; } },
        { l: 'Trend', f: r => trendIc(r.tr) },
        { l: 'Owner', f: r => r.own },
      ], sorted, { open: 'risk' }), { cls: 'flush' })}
    </div>`;
  },
};

V.compliance = () => {
  const t = T('cmp', 'lic');
  return `${pageHead({ eb: 'Governance', title: 'Compliance and risk', sub: 'Registration, land, mining, hospitality, environmental and tax approvals, and the group risk register. Authorities are named generically; dates and scores are sample values.', act: demoBtn('Export register', DEMO, 'o', 'download') })}
    ${tabs('cmp', [['lic', 'Licences and approvals', LICENCES.length], ['risk', 'Risk register', RISKS.length]], t)}
    ${CMP_TABS[t]()}`;
};

DR.risk = id => {
  const r = RISKS.find(x => x.id === id);
  if (!r) return null;
  const s = riskScore(r);
  return {
    eb: `Risk ${r.id}`,
    title: r.area,
    meta: `${pill(`${riskLevel(s)} · ${s}`, RISK_TONE[riskLevel(s)])}${trendIc(r.tr)}`,
    body: `<div class="dr-tiles">${big('Likelihood', `${r.l} of 5`)}${big('Impact', `${r.i} of 5`)}</div>
      <div><h3>Exposure</h3><p>${r.exp}.</p></div>
      <div><h3>Mitigation</h3><p>${r.mit}.</p></div>
      <div><h3>Ownership</h3>${kv([['Risk owner', r.own], ['Last reviewed', '16 Dec 2026'], ['Next review', '14 Jan 2027, with the Q4 Board review']])}</div>`,
    foot: `${demoBtn('Edit', DEMO, 'o')}${demoBtn('Log an action', DEMO, '', 'plus')}`,
  };
};

DR.licence = id => {
  const l = LICENCES.find(x => x.id === id);
  if (!l) return null;
  const st = licDone(l) ? 'done' : l.st === 'In review' ? 'wait' : 'todo';
  return {
    eb: `Register · ${l.id}`,
    title: esc(l.n),
    meta: `${pill(l.st)}${entTag(l.k)}${expSoon(l) ? pill('Expiring') : ''}`,
    body: `<div><h3>Details</h3>${kv([['Authority', l.auth], ['Company', entOf(l.k).full], ['Target date', `${fullDate(l.due)}${licDone(l) ? '' : ` (${rel(l.due)})`}`], l.exp ? ['Expires', `${fullDate(l.exp)} (${rel(l.exp)})`, expSoon(l) ? 'bad' : ''] : null, ['Responsible officer', l.k === 'mines' ? 'Sangay Tenzin' : l.k === 'golf' ? 'Tandin Wangdi' : l.k === 'hotel' ? 'Dechen Yangzom' : l.k === 'nursery' ? 'Pema Wangmo' : l.k === 're' ? 'Kinley Penjor' : 'Yeshi Zangmo']])}</div>
      <div><h3>Progress</h3>${trail([[l.st === 'Not started' ? 'todo' : 'done', 'Application prepared', ''], [l.st === 'Not started' || l.st === 'Draft' ? 'todo' : 'done', `Submitted to the ${l.auth}`, ''], [st, licDone(l) ? `${l.st}` : 'Decision', licDone(l) ? '' : `target ${fullDate(l.due)}`]])}</div>
      <div><h3>Documents</h3>${files([['Application.pdf', '820 KB'], ['Correspondence.pdf', '240 KB']])}</div>`,
    foot: `${demoBtn('Upload document', DEMO, 'o', 'plus')}${demoBtn('Update status', DEMO, '', 'check')}`,
  };
};
