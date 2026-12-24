/* HTML building blocks shared by every view: page head, cards, stat tiles, status pills, company tags,
   avatars, meters, tables, tabs, filters, bars and legends. Each returns an HTML string. */

// Status words and the tone they are shown in. A status always shows its word, never colour alone.
const TONE = {
  ok: ['Approved', 'Confirmed', 'Checked in', 'Checked out', 'Completed', 'Paid', 'Submitted', 'On track', 'Healthy', 'Pass', 'Active', 'Ready', 'Done', 'Compliant', 'Connected', 'Within limit', 'Grassed', 'Signed', 'Available', 'Hired', 'On time', 'Open', 'Settled', 'Good'],
  mute: ['Not started', 'Not connected', 'Cancelled', 'Earthworks', 'Closed', 'Normal'],
  warn: ['Pending', 'Watch', 'Low', 'In review', 'Expiring', 'Late', 'Hardening', 'Reserved', 'Awaiting funds', 'Grow-in', 'Renewal due', 'Near limit', 'Received', 'Draft', 'Awaiting reply', 'Charging', 'Medium', 'Invoiced', 'Due soon', 'Fair'],
  bad: ['Rejected', 'Overdue', 'At risk', 'Critical', 'Fail', 'Out of order', 'Shortfall', 'Missing', 'Not submitted', 'Above limit', 'High', 'Urgent', 'Flagged'],
  info: ['Booked', 'Arriving', 'Scheduled', 'In progress', 'Germination', 'Leased', 'New', 'On course', 'Planned', 'Shaping', 'In use', 'Due', 'Registered', 'Feasibility', 'Waiting list', 'Dispatched', 'Loading', 'Departing', 'Sent'],
  gold: ['Board', 'Member', 'VIP'],
};
const TONE_OF = Object.fromEntries(Object.entries(TONE).flatMap(([t, a]) => a.map(l => [l, t])));
const pill = (label, tone) => `<span class="pill ${tone || TONE_OF[label] || ''}">${esc(label)}</span>`;

/** Page title block: eyebrow (with an optional company colour), title, one line, actions. */
const pageHead = ({ eb, c, title, sub, act = '' }) =>
  `<header class="ph"><div><span class="eb">${c ? `<i style="--c:${c}"></i>` : ''}${eb}</span><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${act ? `<div class="ph-act">${act}</div>` : ''}</header>`;

/** Card with a serif title, a quiet sub-line, optional header actions and footer. */
const card = (title, sub, body, o = {}) =>
  `<section class="card${o.cls ? ' ' + o.cls : ''}"${o.id ? ` id="${o.id}"` : ''}><header class="card-h"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${o.act ? `<div class="card-a">${o.act}</div>` : ''}</header>${body}${o.foot ? `<footer class="card-f">${o.foot}</footer>` : ''}</section>`;

/** A button that only explains itself: actions that would need a server. */
const demoBtn = (label, msg, cls = 'o', icon = '') =>
  `<button class="btn ${cls}" data-a="toast" data-msg="${esc(msg)}">${icon ? ic(icon, 16) : ''}${label}</button>`;
const linkTo = (route, label = 'Open') => `<a class="link" href="#${route}">${label}${ic('arrowR', 14, 1.8)}</a>`;

/** Sparkline: the trend in a quiet grey, the latest period in the accent colour. */
function spark(vals, c = 'var(--forest)', w = 92, h = 34) {
  if (!vals || vals.length < 2) return '';
  const mn = Math.min(...vals), mx = Math.max(...vals), r = mx - mn || 1, p = 4;
  const pts = vals.map((v, i) => [p + (w - 2 * p) * i / (vals.length - 1), p + (h - 2 * p) * (1 - (v - mn) / r)]);
  const d = pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('');
  const [ax, ay] = pts[pts.length - 2], [lx, ly] = pts[pts.length - 1];
  return `<svg class="spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="#cbc4b4" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${lx.toFixed(1)} ${ly.toFixed(1)}" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.5" fill="${c}" stroke="#fff" stroke-width="2"/></svg>`;
}

/** Stat tile: label · value · change against a named period · optional sparkline. */
function tile({ l, v, unit, icon, d, good = true, vs = 'vs last month', note, trend, c, alert }) {
  let f = '';
  if (d != null) {
    const tone = Math.abs(d) < .05 ? 'flat' : (d > 0) === good ? 'ok' : 'bad';
    f += `<span class="delta ${tone}">${ic(d >= 0 ? 'up' : 'down', 13, 2)}<span class="sr">${d >= 0 ? 'up' : 'down'}</span>${fmtN(Math.abs(d), 1)}%</span><span>${vs}</span>`;
  }
  if (note) f += `<span>${note}</span>`;
  return `<div class="tile${alert ? ' alert' : ''}"><div class="tile-l">${icon ? `<span class="ic">${ic(icon, 16)}</span>` : ''}<span>${l}</span></div><div class="tile-b"><div class="tile-v">${v}${unit ? `<small>${unit}</small>` : ''}</div>${trend ? spark(trend, c) : ''}</div>${f ? `<div class="tile-f">${f}</div>` : ''}</div>`;
}
const change = (now, before) => before ? (now - before) / before * 100 : 0;

/** Company tag: colour square plus name. k is a company key, or anything else for the parent company. */
const entTag = (k, full) => { const e = entOf(k); return `<span class="ent" style="--c:${e.c}"><i></i>${full ? e.full : e.n}</span>`; };

const AVC = ['#2b5a43', '#8a6a2c', '#3d6f9e', '#8a4a35', '#5d4a8a', '#3f6b5e', '#7c5d2e', '#4b5d6b'];
const avatar = (name, small) => `<span class="av${small ? ' s' : ''}" style="--avc:${AVC[Math.floor(rnd(name) * AVC.length)]}" aria-hidden="true">${esc(initials(name))}</span>`;
const who = (name, sub, small) => `<div class="who">${avatar(name, small)}<div><b>${esc(name)}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>`;

/** Progress meter. tone: '' (green), forest, warn, bad, info. */
const meter = (v, max = 100, tone = '', thin = false) =>
  `<span class="mt${tone ? ' ' + tone : ''}${thin ? ' thin' : ''}" role="img" aria-label="${fmtN(v / max * 100)}%"><i style="width:${clamp(v / max * 100, 0, 100)}%"></i></span>`;
const meterRow = (v, max = 100, tone = '') => `<div class="mt-row">${meter(v, max, tone)}<b>${pct(v / max * 100)}</b></div>`;
const toneFor = (p, warnAt = 80, badAt = 95) => p >= badAt ? 'bad' : p >= warnAt ? 'warn' : '';

/** Table. cols: [{l: heading, k: key | f: row => html, r: right-aligned, c: centred, w: width}].
    o.open: a drawer kind; each row then opens that drawer with its id. */
function table(cols, rows, o = {}) {
  if (!rows.length) return `<div class="empty">${ic('search', 28)}<b>No matching records</b><span class="sm">Try another filter or search.</span></div>`;
  const cl = c => c.r ? ' class="r"' : c.c ? ' class="c"' : '';
  return `<div class="tw"><table class="t${o.cls ? ' ' + o.cls : ''}"><thead><tr>${cols.map(c => `<th${cl(c)}${c.w ? ` style="width:${c.w}"` : ''}>${c.l}</th>`).join('')}</tr></thead><tbody>${rows.map(r =>
    `<tr${o.open ? ` class="click" tabindex="0" data-a="open" data-k="${o.open}" data-id="${esc(r.id)}"` : ''}>${cols.map(c => `<td${cl(c)}>${c.f ? c.f(r) : esc(r[c.k])}</td>`).join('')}</tr>`).join('')}</tbody>${o.foot ? `<tfoot><tr>${o.foot}</tr></tfoot>` : ''}</table></div>`;
}

/** Tabs inside a page; state lives in A.tab[key]. */
const tabs = (key, items, cur) =>
  `<div class="tabs" role="tablist">${items.map(([v, l, n]) => `<button role="tab" aria-selected="${v === cur}" data-a="tab" data-k="${key}" data-v="${v}">${l}${n != null ? `<span class="n">${n}</span>` : ''}</button>`).join('')}</div>`;

/** Filter chips and segmented controls set A.f at the given path, e.g. "bookings.co". */
const chips = (path, items, cur) =>
  `<div class="chips" role="group">${items.map(([v, l, o = {}]) => `<button class="chip" data-a="set" data-p="${path}" data-v="${esc(v)}" aria-pressed="${String(v) === String(cur)}">${o.c ? `<i style="--c:${o.c}"></i>` : ''}${l}${o.n != null ? `<span class="n">${o.n}</span>` : ''}</button>`).join('')}</div>`;
const segc = (path, items, cur) =>
  `<div class="segc" role="group">${items.map(([v, l]) => `<button data-a="set" data-p="${path}" data-v="${esc(v)}" aria-pressed="${String(v) === String(cur)}">${l}</button>`).join('')}</div>`;
const fid = path => 'f-' + path.replace(/\W/g, '-');
const searchBox = (path, val, ph) =>
  `<label class="inp">${ic('search', 16)}<span class="sr">${ph}</span><input id="${fid(path)}" type="search" data-f="${path}" value="${esc(val)}" placeholder="${ph}" autocomplete="off"></label>`;
const selectBox = (path, items, cur, label) =>
  `<label class="inp">${ic('filter', 15)}<span class="sr">${label}</span><select id="${fid(path)}" data-f="${path}">${items.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${l}</option>`).join('')}</select></label>`;
const match = (q, ...fields) => !q || fields.join(' ').toLowerCase().includes(q.trim().toLowerCase());

/** Horizontal bars, value printed at the end. items: [{l: label html, s: sub, v, c, mark}]. */
function hbars(items, o = {}) {
  const m = o.max || Math.max(...items.map(x => x.v)) || 1, f = o.f || (v => fmtN(v));
  return `<div class="hb${o.track ? ' track' : ''}" style="--lw:${o.lw || '150px'}">${items.map(x =>
    `<div class="hb-r"><span class="hb-l">${x.l}${x.s ? `<small>${x.s}</small>` : ''}</span><span class="hb-t"><i style="width:${clamp(x.v / m * 100, 0, 100)}%;--c:${x.c || o.c || 'var(--forest)'}"></i>${x.mark != null ? `<s style="left:${clamp(x.mark / m * 100, 0, 100)}%" title="Limit"></s>` : ''}</span><b>${f(x.v, x)}</b></div>`).join('')}</div>`;
}

/** Segmented bar: one whole split into parts. Shares print inside the parts wide enough to hold them. */
function segbar(parts, o = {}) {
  const tot = sum(parts.map(p => p.v)) || 1;
  return `<div class="segbar${o.thin ? ' thin' : ''}" role="img" aria-label="${esc(parts.map(p => `${p.n}: ${pct(p.v / tot * 100)}`).join(', '))}">${parts.filter(p => p.v > 0).map(p => {
    const s = p.v / tot * 100;
    return `<span style="flex:${p.v} 1 0;--c:${p.c}"${p.lt ? ' class="lt"' : ''} data-tip="${tipOf(tipHTML(p.n, [[p.c, pct(s, 1) + ' of total', p.fv || fmtN(p.v)]]))}">${!o.thin && s >= (o.minLabel || 14) ? (p.label || pct(s)) : ''}</span>`;
  }).join('')}</div>`;
}

/** Legend: [[name, colour, kind]] where kind is '' (square), 'ln' (line), 'dash' (reference), 'dot'. */
const legend = items => `<div class="legend">${items.map(([n, c, k = '']) => `<span><i class="${k}" style="--c:${c}"></i>${n}</span>`).join('')}</div>`;
const entLegend = keys => legend(keys.map(k => [ENT[k].n, ENT[k].c]));
