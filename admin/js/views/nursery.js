/* Nursery and Landscaping Company: stock, propagation, landscaping contracts and the three nurseries. */

const NC = ENT.nursery.c;
// Plants with a photo on the public site (assets/images/plants).
const PLANT_IMG = ['periwinkle', 'daisy', 'rose', 'fern', 'palm', 'agave', 'frangipani', 'cactus', 'maple', 'treefern'];
const plantPic = (s, big) => PLANT_IMG.includes(s.id)
  ? `<img class="thumb${big ? ' big' : ''}" src="../assets/images/plants/${s.id}.jpg" alt="" loading="lazy">`
  : `<span class="thumb ph${big ? ' big' : ''}">${ic(s.cat === 'Turf' ? 'grid' : s.cat === 'Soil' ? 'drop' : 'leaf', big ? 30 : 17)}</span>`;
const STAGES = ['Germination', 'Hardening', 'Ready'];

function nurseryKpis() {
  const k = NURSERY.kpi;
  return `<div class="tiles t6">
    ${tile({ l: 'Plants and turf in stock', icon: 'leaf', v: fmtN(k.stock), note: `${STOCK.length} lines at 3 nurseries` })}
    ${tile({ l: 'Propagated this month', icon: 'spark', v: fmtN(k.propagated), d: change(k.propagated, k.propagatedPrev) })}
    ${tile({ l: 'Survival rate', icon: 'check', v: pct(k.survival, 1), note: `was ${pct(k.survivalPrev, 1)} in November` })}
    ${tile({ l: 'Sales outside the group', icon: 'coins', v: nuM(k.ext), d: change(k.ext, k.extPrev) })}
    ${tile({ l: 'Landscaping contracts', icon: 'tool', v: CONTRACTS.filter(c => c.st === 'In progress').length, note: `${nuM(sum(CONTRACTS.filter(c => c.st === 'In progress').map(c => c.val)))} in progress` })}
    ${tile({ l: 'Operating margin', icon: 'bars', v: pct(k.margin), note: `+${k.margin - k.marginPrev} points vs November` })}
  </div>`;
}

const NUR_TABS = {
  stock() {
    const st = F('nur.st'), cat = F('nur.cat'), q = F('nur.q', '');
    const need = s => stockState(s) !== 'Healthy';
    const rows = STOCK.filter(s => (st === 'all' || (st === 'reorder') === need(s)) && (cat === 'all' || s.cat === cat) && match(q, s.n, s.site, s.cat));
    return `<section class="card flush">
      <header class="card-h"><div><h2>Stock</h2><p>Reorder when a line falls to its reorder level</p></div><div class="card-a">${demoBtn('Stock count', DEMO, 'o s')}${demoBtn('Add stock', DEMO, 's', 'plus')}</div></header>
      <div class="fbar pad">${searchBox('nur.q', q, 'Search plants')}${chips('nur.st', [['all', 'All', { n: STOCK.length }], ['reorder', 'Needs reorder', { n: STOCK.filter(need).length }], ['healthy', 'Healthy', { n: STOCK.filter(s => !need(s)).length }]], st)}${selectBox('nur.cat', [['all', 'All categories'], ...[...new Set(STOCK.map(s => s.cat))].map(c => [c, c])], cat, 'Category')}</div>
      ${table([
        { l: 'Plant', f: s => `<div class="who">${plantPic(s)}<div><b>${s.n}</b><small>${s.cat}</small></div></div>` },
        { l: 'Nursery', f: s => s.site },
        { l: 'In stock', r: 1, f: s => `<b>${fmtN(s.qty)}</b> <span class="muted">${s.unit}</span>` },
        { l: 'Against reorder level', w: '190px', f: s => { const p = s.qty / s.re; return `<div class="mt-row">${meter(Math.min(p, 3), 3, stockState(s) === 'Critical' ? 'bad' : stockState(s) === 'Low' ? 'warn' : '')}<b>${fmtN(p, 1)}×</b></div>`; } },
        { l: 'Price', r: 1, f: s => nu(s.price) },
        { l: 'Value', r: 1, f: s => nuM(s.qty * s.price) },
        { l: 'Status', f: s => pill(stockState(s)) },
      ], rows, { open: 'plant', foot: rows.length ? `<td colspan="5">${rows.length} lines</td><td class="r">${nuM(sum(rows.map(s => s.qty * s.price)))}</td><td></td>` : '' })}
    </section>`;
  },

  prop() {
    return `<div class="batches">${BATCHES.map(b => {
      const at = STAGES.indexOf(b.stage);
      return `<section class="card batch"><header class="card-h"><div><span class="code">${b.id}</span><h2>${b.n}</h2><p>Sown ${fullDate(b.sown)} · ${fmtN(b.qty)} plants</p></div>${pill(b.stage === 'Ready' ? 'Ready' : b.stage)}</header>
        <ol class="stepper" aria-label="Stage: ${b.stage}">${STAGES.map((s, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"><i></i><span>${s}</span></li>`).join('')}</ol>
        ${kv([['Germination', b.germ ? pct(b.germ) : 'Not yet counted'], ['Ready for sale', `${fullDate(b.ready)} · ${rel(b.ready)}`]])}
        ${b.germ ? meterRow(b.germ, 100, b.germ < 70 ? 'warn' : '') : ''}
      </section>`;
    }).join('')}</div>`;
  },

  land() {
    const live = CONTRACTS.filter(c => c.st === 'In progress');
    return `${card('Landscaping contracts', `${live.length} in progress · ${nuM(sum(live.map(c => c.val)))}`, table([
        { l: 'Contract', f: c => `<b>${c.site}</b><small>${c.id}</small>` },
        { l: 'Client', f: c => c.k === 'ext' ? `${entTag('ext')}<small>${c.client}</small>` : entTag(c.k) },
        { l: 'Value', r: 1, f: c => nu(c.val) },
        { l: 'Progress', w: '170px', f: c => meterRow(c.p, 100, c.p === 100 ? '' : 'forest') },
        { l: 'Due', f: c => `${fullDate(c.due)}<small>${rel(c.due)}</small>` },
        { l: 'Status', f: c => pill(c.st) },
      ], CONTRACTS), { cls: 'flush', act: demoBtn('New contract', DEMO, 'o s', 'plus') })}
      ${card('Sales by customer', 'Nu. million a month in 2026: turf and plants for the golf course, and sales outside the group', `${legend([['Golf course', ENT.golf.c], ['Outside the group', NC]])}${viz('nsales', { type: 'cols', h: 250, label: 'Nursery sales by month, golf course and outside customers', series: [{ k: 'g', n: 'Golf course', c: ENT.golf.c }, { k: 'x', n: 'Outside the group', c: NC }], rows: MONTHS.map((l, i) => ({ l, full: MONTHS_FULL[i], v: { g: NURSERY.toGolf[i], x: NURSERY.external[i] } })), vf: revM, yf: v => v + 'M' })}`, { act: tvBtn('nsales') })}`;
  },

  sites() {
    return `<div class="row r444">${NSITES.map(s => card(s.n, s.at, `${big('Plants in stock', fmtN(s.stock), `of ${fmtN(s.cap)} capacity`)}${meterRow(s.stock, s.cap, toneFor(s.stock / s.cap * 100, 90, 98) || 'forest')}${kv([['Beds', s.beds], ['Shade houses', s.shade], ['Staff', s.staff]])}`)).join('')}</div>`;
  },
};

V.nursery = () => {
  const t = T('nur', 'stock'), low = STOCK.filter(s => stockState(s) !== 'Healthy');
  return `${pageHead({ eb: ENT.nursery.full, c: NC, title: 'Nursery and landscaping', sub: 'Jigmeling Nursery, Riverfront Garden Centre and Foothill Dryland Nursery: stock, propagation and landscaping work for the group and outside clients.', act: `<a class="btn o" href="../index.html#nursery" target="_blank" rel="noopener">${ic('external', 15)}Plant shop</a>${demoBtn('New order', DEMO, '', 'plus')}` })}
    ${nurseryKpis()}
    ${low.length ? banner('warn', 'leaf', `<b>${low.length} lines at or below reorder level:</b> ${low.map(s => s.n.toLowerCase()).join(', ')}.`, `<button class="btn o s" data-a="nurlow">Show them</button>`) : ''}
    ${tabs('nur', [['stock', 'Stock', STOCK.length], ['prop', 'Propagation', BATCHES.length], ['land', 'Landscaping', CONTRACTS.length], ['sites', 'Nurseries', NSITES.length]], t)}
    ${NUR_TABS[t]()}`;
};

ACT.nurlow = () => { A.tab.nur = 'stock'; A.f['nur.st'] = 'reorder'; rerender(); $('#f-nur-q')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); };

DR.plant = id => {
  const s = STOCK.find(x => x.id === id);
  if (!s) return null;
  const st = stockState(s);
  return {
    eb: `${s.cat} · ${s.site}`,
    title: esc(s.n),
    meta: pill(st),
    body: `<div class="dr-pic">${plantPic(s, 1)}<div class="dr-tiles">${big('In stock', `${fmtN(s.qty)} ${s.unit}`)}${big('Reorder at', `${fmtN(s.re)} ${s.unit}`)}</div></div>
      ${st !== 'Healthy' ? banner(st === 'Critical' ? 'bad' : 'warn', 'alert', `Below ${st === 'Critical' ? 'half of ' : ''}the reorder level. Suggested order: <b>${fmtN(s.re * 3 - s.qty)} ${s.unit}</b>.`) : ''}
      <div><h3>Stock</h3>${kv([['Nursery', s.site], ['Price', `${nu(s.price)} per ${s.unit.replace(/s$/, '')}`], ['Stock value', nu(s.qty * s.price)], ['Last counted', '20 Dec 2026']])}</div>`,
    foot: `${demoBtn('Adjust stock', DEMO, 'o')}${demoBtn(st === 'Healthy' ? 'Move stock' : 'Raise purchase request', DEMO, '', st === 'Healthy' ? 'swap' : 'plus')}`,
  };
};
