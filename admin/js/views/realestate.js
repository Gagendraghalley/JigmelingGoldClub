/* Real Estate Company: portfolio, leases, maintenance board and the Fairway Villas plots. */

const RC = ENT.re.c;
const PLOT_C = { Leased: RC, Reserved: '#e2b44f', Available: '#cfe6d8' };

function reKpis() {
  const o = sum(PORTFOLIO.map(p => p.occ)), u = sum(PORTFOLIO.map(p => p.units)), open = TICKETS.filter(t => t.st !== 'Done').length;
  return `<div class="tiles t6">
    ${tile({ l: 'Units let', icon: 'building', v: pct(o / u * 100), note: `${o} of ${u} units` })}
    ${tile({ l: 'Rental income, December', icon: 'coins', v: nuM(RE_INCOME[11] * 1e6), d: change(RE_INCOME[11], RE_INCOME[10]), trend: RE_INCOME, c: RC })}
    ${tile({ l: 'Lease renewals due', icon: 'doc', v: RE_KPI.renew, note: 'in the next 90 days' })}
    ${tile({ l: 'Property utilisation', icon: 'grid', v: pct(RE_KPI.util), note: `was ${pct(RE_KPI.utilPrev)}` })}
    ${tile({ l: 'Maintenance cost', icon: 'tool', v: nuM(RE_KPI.maint), d: change(RE_KPI.maint, RE_KPI.maintPrev), good: false })}
    ${tile({ l: 'Open repair tickets', icon: 'alert', v: open, note: `${TICKETS.filter(t => t.pri === 'High' && t.st !== 'Done').length} high priority` })}
  </div>`;
}

const RE_TABS = {
  port() {
    return `<div class="row r75">
      ${card('Portfolio', `${PORTFOLIO.length} developments · ${nuM(sum(PORTFOLIO.map(p => p.rent)))} rent a month`, table([
        { l: 'Development', f: p => `<b>${p.n}</b><small>${p.sub}</small>` },
        { l: 'Type', f: p => p.type },
        { l: 'Units', r: 1, f: p => p.units },
        { l: 'Let', w: '180px', f: p => `<div class="mt-row">${meter(p.occ, p.units, 'forest')}<b>${p.occ}/${p.units}</b></div>` },
        { l: 'Rent a month', r: 1, f: p => nu(p.rent) },
        { l: 'Status', f: p => pill(p.st) },
      ], PORTFOLIO), { cls: 'flush' })}
      ${card('Rental income', 'Nu. million a month, 2026', viz('reinc', { type: 'cols', h: 250, label: 'Rental income by month, 2026', series: [{ k: 'r', n: 'Rental income', c: RC }], rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: { r: RE_INCOME[i] } })), vf: revM, yf: v => v + 'M' }), { act: tvBtn('reinc') })}
    </div>`;
  },

  leases() {
    return card('Leases ending soon', 'The next five, earliest first', table([
      { l: 'Unit', f: l => `<b>${l.unit}</b><small>${l.id}</small>` },
      { l: 'Tenant', f: l => who(l.tenant, '', 1) },
      { l: 'Ends', f: l => `${fullDate(l.end)}<small>${rel(l.end)}</small>` },
      { l: 'Rent a month', r: 1, f: l => nu(l.rent) },
      { l: 'Renewal', f: l => pill(l.st) },
      { l: '', r: 1, f: l => demoBtn(l.st === 'Renewal due' ? 'Send renewal' : 'View', DEMO, 'o xs', l.st === 'Renewal due' ? 'send' : '') },
    ], LEASES), { cls: 'flush', act: demoBtn('New lease', DEMO, 'o s', 'plus') });
  },

  maint() {
    const cols = [['Open', 'bad'], ['In progress', 'info'], ['Done', 'ok']];
    return `<div class="kanban">${cols.map(([s]) => {
      const ts = TICKETS.filter(t => t.st === s);
      return `<section class="kb-col"><header><b>${s}</b><span class="n">${ts.length}</span></header>${ts.map(t =>
        `<article class="kb-card"><div class="kb-t"><span class="code">${t.id}</span>${pill(t.pri, { High: 'bad', Medium: 'warn', Low: 'mute' }[t.pri])}</div><b>${t.t}</b><small>${ic('building', 13)}${t.where}</small><small>${ic('clock', 13)}${s === 'Done' ? 'closed' : 'opened'} ${ago(t.h)}</small></article>`).join('')}</section>`;
    }).join('')}</div>`;
  },

  villas() {
    const c = countBy(PLOTS, 'st'), zones = [...new Set(PLOTS.map(p => p.t))];
    return `<div class="row r75">
      ${card('Fairway Villas', '12 villas around the lake, numbered as on the public site’s plan', `<div class="plots">${zones.map(z =>
        `<div class="pz"><span class="xs muted b">${z}</span><div class="pz-g">${PLOTS.filter(p => p.t === z).map(p =>
          `<div class="plot" style="--c:${PLOT_C[p.st]}"${p.st === 'Available' ? ' data-lt' : ''}><b>${p.n}</b><span>${p.st}</span></div>`).join('')}</div></div>`).join('')}</div>
        ${legend(Object.keys(PLOT_C).map(s => [`${s} · ${c[s] || 0}`, PLOT_C[s]]))}`)}
      ${card('Summary', 'Fairway Villas', kv([['Villas', 12], ['Leased', c.Leased], ['Reserved', c.Reserved], ['Available', c.Available || 0], ['Rent a month', nu(PORTFOLIO[0].rent)], ['Average rent', nu(Math.round(PORTFOLIO[0].rent / c.Leased))]]), { foot: `<span>The twelve villas are outside the golf course budget (section 11.3).</span>` })}
    </div>`;
  },
};

V.realestate = () => {
  const t = T('re', 'port');
  return `${pageHead({ eb: ENT.re.full, c: RC, title: 'Real estate', sub: 'Villas, homes, commercial units and staff housing: leases, rent and upkeep.', act: `<a class="btn o" href="../index.html#villas" target="_blank" rel="noopener">${ic('external', 15)}Villas page</a>${demoBtn('Log a repair', DEMO, '', 'tool')}` })}
    ${reKpis()}
    ${tabs('re', [['port', 'Portfolio'], ['leases', 'Leases', LEASES.length], ['maint', 'Maintenance', TICKETS.filter(x => x.st !== 'Done').length], ['villas', 'Fairway Villas']], t)}
    ${RE_TABS[t]()}`;
};
