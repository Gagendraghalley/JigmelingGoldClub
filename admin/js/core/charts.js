/* Charts: SVG plots drawn at the container's real width after each render and on resize.
   A view registers a spec with viz(id, spec) and puts the returned placeholder in a card; mountViz()
   then draws every placeholder on the page. Each chart has a table twin, shown with tvBtn(id).

   Spec: { type: 'cols' | 'lines', h, label, xl, series: [{k, n, c}], rows: [{l, full, v: {k: value}}],
           vf: value format, yf: axis format, line: {n} (overlay line on columns, rows carry .line),
           ref: {n, v} (dashed reference line), area (soft fill under a single line), endLabel, top, step } */

let VIZ = {};
let TIPS = {};
let tipSeq = 0;
const tipOf = html => { const k = 't' + ++tipSeq; TIPS[k] = html; return k; };
const resetViz = () => { VIZ = {}; TIPS = {}; tipSeq = 0; };
const GRIDC = '#ece7db', BASEC = '#cfc8b8', INK = '#1c2420', REFC = '#5b645e';
const SEQ = ['#e6f0e9', '#bcdac6', '#84bb9b', '#479770', '#1d6b46']; // one hue, light to dark

/** Tooltip body: the value leads, the series name follows. rows: [[colour, name, value]], foot: [name, value]. */
const tipHTML = (h, rows, foot) =>
  `<div class="tt-h">${esc(h)}</div>${rows.map(([c, n, v]) => `<div class="tt-r"><i style="--c:${c}"></i><b>${esc(v)}</b><span>${esc(n)}</span></div>`).join('')}${foot ? `<div class="tt-f"><b>${esc(foot[1])}</b><span>${esc(foot[0])}</span></div>` : ''}`;

function showTip(html, cx, cy) {
  const t = $('#tip'); if (!html) return;
  t.innerHTML = html; t.classList.add('on');
  const w = t.offsetWidth, h = t.offsetHeight;
  let x = cx + 14, y = cy - h - 12;
  if (x + w > innerWidth - 8) x = cx - w - 14;
  if (y < 8) y = cy + 18;
  t.style.left = Math.max(8, x) + 'px'; t.style.top = y + 'px';
}
const hideTip = () => $('#tip').classList.remove('on');

/** Placeholder for an SVG chart and its table twin. */
function viz(id, s) {
  VIZ[id] = s;
  return `<div class="viz" id="viz-${id}" data-viz="${id}" style="height:${s.h || 260}px" tabindex="0" role="img" aria-label="${esc(s.label || 'Chart')}. Arrow keys read each value; the table button shows every figure."></div><div class="viz-tv" id="tv-${id}" hidden>${vizTable(s)}</div>`;
}
/** Header button that swaps a chart for its table. */
const tvBtn = id => `<button class="ib" data-a="tv" data-id="${id}" aria-pressed="${!!(typeof A !== 'undefined' && A.tv[id])}" title="Show the figures as a table" aria-label="Show the figures as a table">${ic('table', 17)}</button>`;

function vizTable(s) {
  const vf = s.vf || fmtN;
  if (s.type === 'heat') return table([{ l: s.rl || '', f: r => `<b>${esc(r.full || r.l)}</b>` }, ...s.cols.map((c, j) => ({ l: esc(c), r: 1, f: r => vf(r.v[j]) }))], s.rows, { cls: 'compact' });
  const cols = [{ l: s.xl || 'Month', f: r => `<b>${esc(r.full || r.l)}</b>` }, ...s.series.map(x => ({ l: esc(x.n), r: 1, f: r => vf(r.v[x.k] || 0) }))];
  if (s.series.length > 1 && s.type !== 'lines') cols.push({ l: 'Total', r: 1, f: r => `<b>${vf(sum(s.series.map(x => r.v[x.k] || 0)))}</b>` });
  if (s.line) cols.push({ l: esc(s.line.n), r: 1, f: r => vf(r.line) });
  return table(cols, s.rows, { cls: 'compact' }) + (s.ref ? `<p class="note" style="padding:10px 0 0">${esc(s.ref.n)}: <b>${vf(s.ref.v)}</b></p>` : '');
}

/** Clean axis: top value and step for about four gridlines. */
function niceTop(max, n = 4) {
  if (!(max > 0)) return { top: 1, step: .25 };
  const raw = max / n, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  return { top: Math.ceil(max / step - 1e-9) * step, step };
}
const topRound = (x, y, w, h) => { const r = Math.min(4, h, w / 2); return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`; };
const pathOf = pts => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');

function axisY(g, s, top, step, y, L, W, R) {
  const yf = s.yf || fmtN, n = Math.round(top / step);
  for (let i = 0; i <= n; i++) {
    const yy = y(i * step).toFixed(1);
    g.push(`<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="${i ? GRIDC : BASEC}"/><text class="ax" x="${L - 8}" y="${+yy + 4}" text-anchor="end">${yf(+(i * step).toFixed(6))}</text>`);
  }
}
function refLine(g, s, y, L, W, R) {
  if (!s.ref) return;
  const yy = y(s.ref.v).toFixed(1);
  g.push(`<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="${REFC}" stroke-width="1.5" stroke-dasharray="6 4" pointer-events="none"/><text class="rl" x="${L + 6}" y="${yy - 7}">${esc(s.ref.n)} · ${(s.vf || fmtN)(s.ref.v)}</text>`);
}
/** Arrow keys walk the data positions; the same readout as hover. */
function bindKeys(el, n, show, clear) {
  el.onkeydown = e => {
    const k = e.key; if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(k)) return;
    e.preventDefault();
    el._i = k === 'Home' ? 0 : k === 'End' ? n - 1 : clamp((el._i ?? (k === 'ArrowLeft' ? n : -1)) + (k === 'ArrowLeft' ? -1 : 1), 0, n - 1);
    show(el._i);
  };
  el.onblur = () => { el._i = null; clear(); hideTip(); };
}

/** Columns: single or stacked series, optional overlay line and reference line. */
function drawCols(el, s) {
  const W = Math.max(260, el.clientWidth), H = s.h || 260, L = s.yw || 40, R = 6, T = 18, B = 26;
  const rows = s.rows, ser = s.series, vf = s.vf || fmtN;
  const tot = rows.map(r => sum(ser.map(x => r.v[x.k] || 0)));
  const { top, step } = s.top ? s : niceTop(Math.max(...tot, ...(s.line ? rows.map(r => r.line) : [0]), s.ref ? s.ref.v * 1.08 : 0));
  const y = v => T + (H - T - B) * (1 - v / top), bw = (W - L - R) / rows.length, w = Math.min(24, Math.max(5, bw * .58));
  const g = [];
  axisY(g, s, top, step, y, L, W, R);
  const every = Math.max(1, Math.ceil(46 / bw));
  rows.forEach((r, i) => {
    const x = +(L + bw * i + (bw - w) / 2).toFixed(1), segs = ser.filter(sr => (r.v[sr.k] || 0) > 0);
    let acc = 0, m = '';
    segs.forEach((sr, j) => {
      const v = r.v[sr.k], y1 = y(acc + v), y0 = y(acc) - (j ? 2 : 0), h = y0 - y1; // 2px surface gap between stacked parts
      if (h > .4) m += j === segs.length - 1 ? `<path class="m" d="${topRound(x, y1, w, h)}" fill="${sr.c}"/>` : `<rect class="m" x="${x}" y="${y1.toFixed(1)}" width="${w}" height="${h.toFixed(1)}" fill="${sr.c}"/>`;
      acc += v;
    });
    const tr = ser.map(sr => [sr.c, sr.n, vf(r.v[sr.k] || 0)]);
    if (s.line) tr.push([INK, s.line.n, vf(r.line)]);
    const tk = tipOf(tipHTML(r.full || r.l, tr, ser.length > 1 ? ['Total', vf(tot[i])] : null));
    g.push(`<g class="col" data-i="${i}" data-tip="${tk}">${m}<rect x="${(L + bw * i).toFixed(1)}" y="${T}" width="${bw.toFixed(1)}" height="${H - T - B}" fill="transparent"/></g>`);
    if (i % every === 0) g.push(`<text class="ax" x="${(x + w / 2).toFixed(1)}" y="${H - 7}" text-anchor="middle">${esc(r.l)}</text>`);
  });
  refLine(g, s, y, L, W, R);
  if (s.line) {
    const pts = rows.map((r, i) => [L + bw * i + bw / 2, y(r.line)]);
    g.push(`<path d="${pathOf(pts)}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"/>`);
    g.push(pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${INK}" stroke="#fff" stroke-width="2" pointer-events="none"/>`).join(''));
  }
  el.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true">${g.join('')}</svg>`;
  const svg = el.firstChild;
  bindKeys(el, rows.length, i => {
    const c = svg.querySelector(`.col[data-i="${i}"]`);
    $$('.col', svg).forEach(x => x.classList.toggle('on', x === c)); svg.classList.add('kb');
    const b = c.getBoundingClientRect(); showTip(TIPS[c.dataset.tip], b.left + b.width / 2, b.top + 40);
  }, () => svg.classList.remove('kb'));
}

/** Lines: one or more series over the same x, crosshair readout of every series at the nearest x. */
function drawLines(el, s) {
  const W = Math.max(260, el.clientWidth), H = s.h || 260, L = s.yw || 40, R = s.endLabel ? 54 : 14, T = 18, B = 26;
  const rows = s.rows, ser = s.series, vf = s.vf || fmtN;
  const all = rows.flatMap(r => ser.map(x => r.v[x.k])).concat(s.ref ? [s.ref.v * 1.08] : []);
  const { top, step } = s.top ? s : niceTop(Math.max(...all));
  const y = v => T + (H - T - B) * (1 - v / top), x = i => L + 10 + (W - L - R - 20) * i / Math.max(1, rows.length - 1);
  const g = [];
  axisY(g, s, top, step, y, L, W, R);
  const every = Math.max(1, Math.ceil(46 / ((W - L - R) / rows.length)));
  rows.forEach((r, i) => { if (i % every === 0) g.push(`<text class="ax" x="${x(i).toFixed(1)}" y="${H - 7}" text-anchor="middle">${esc(r.l)}</text>`); });
  refLine(g, s, y, L, W, R);
  ser.forEach(sr => {
    const pts = rows.map((r, i) => [x(i), y(r.v[sr.k])]), d = pathOf(pts), [lx, ly] = pts[pts.length - 1];
    if (s.area) g.push(`<path d="${d}L${lx.toFixed(1)} ${y(0).toFixed(1)}L${x(0).toFixed(1)} ${y(0).toFixed(1)}Z" fill="${sr.c}" opacity=".1"/>`);
    g.push(`<path d="${d}" fill="none" stroke="${sr.c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4" fill="${sr.c}" stroke="#fff" stroke-width="2"/>`);
    if (s.endLabel) g.push(`<text class="vl" x="${(lx + 9).toFixed(1)}" y="${(ly + 4).toFixed(1)}">${vf(rows[rows.length - 1].v[sr.k])}</text>`);
  });
  g.push(`<line class="xh" x1="0" x2="0" y1="${T}" y2="${H - B}"/>` + ser.map(sr => `<circle class="hd" r="4.5" fill="${sr.c}" stroke="#fff" stroke-width="2"/>`).join(''));
  el.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true">${g.join('')}</svg>`;
  el.dataset.kind = 'lines';
  const svg = el.firstChild, xh = $('.xh', svg), hds = $$('.hd', svg);
  const show = (i, cx, cy) => {
    const X = x(i).toFixed(1); xh.setAttribute('x1', X); xh.setAttribute('x2', X);
    hds.forEach((h, j) => { h.setAttribute('cx', X); h.setAttribute('cy', y(rows[i].v[ser[j].k]).toFixed(1)); });
    el.classList.add('hov');
    showTip(tipHTML(rows[i].full || rows[i].l, ser.map(sr => [sr.c, sr.n, vf(rows[i].v[sr.k])]), s.ref ? [s.ref.n, vf(s.ref.v)] : null), cx, cy);
  };
  el.onpointermove = e => { const b = svg.getBoundingClientRect(), i = clamp(Math.round((e.clientX - b.left - x(0)) / (x(1) - x(0) || 1)), 0, rows.length - 1); show(i, e.clientX, e.clientY); };
  el.onpointerleave = () => { el.classList.remove('hov'); hideTip(); };
  bindKeys(el, rows.length, i => { const b = svg.getBoundingClientRect(); show(i, b.left + x(i), b.top + Math.min(...ser.map(sr => y(rows[i].v[sr.k])))); }, () => el.classList.remove('hov'));
}

/** Heat grid (HTML): one hue, light to dark, in five steps; scale legend and table twin. */
function heatViz(id, s) {
  VIZ[id] = { ...s, type: 'heat' };
  const ramp = s.ramp || SEQ, max = s.max || 100, vf = s.vf || (v => v + '%');
  const bin = v => ramp[Math.min(ramp.length - 1, Math.floor(v / max * ramp.length))];
  let h = `<div class="heat" style="--n:${s.cols.length}" role="img" aria-label="${esc(s.label || '')}"><span></span>${s.cols.map((c, j) => `<span class="hh">${j % (s.every || 1) === 0 ? esc(c) : ''}</span>`).join('')}`;
  s.rows.forEach(r => {
    h += `<span class="hl">${esc(r.l)}</span>` + r.v.map((v, j) => `<span class="hc" style="--h:${bin(v)}" data-tip="${tipOf(tipHTML(`${r.full || r.l}, ${s.cols[j]}`, [[bin(v), s.vn || 'Value', vf(v)]]))}"></span>`).join('');
  });
  const steps = ramp.map((c, i) => `<i style="--h:${c}" title="${vf(Math.round(max / ramp.length * i))}–${vf(Math.round(max / ramp.length * (i + 1)))}"></i>`).join('');
  return `<div id="viz-${id}">${h}</div></div><div class="viz-tv" id="tv-${id}" hidden>${vizTable(VIZ[id])}</div><div class="scale"><span>${vf(0)}</span><span class="sw">${steps}</span><span>${vf(max)}</span>${s.scaleNote ? `<span class="muted">· ${s.scaleNote}</span>` : ''}</div>`;
}

function mountViz() {
  $$('[data-viz]').forEach(el => {
    const s = VIZ[el.dataset.viz];
    if (!s || el.offsetParent === null) return;
    (s.type === 'lines' ? drawLines : drawCols)(el, s);
  });
}

// One tooltip for every mark that carries data-tip (line charts run their own crosshair).
document.addEventListener('pointermove', e => {
  const t = e.target;
  if (!t.closest) return;
  if (t.closest('[data-kind=lines]')) return;
  const m = t.closest('[data-tip]');
  if (m && TIPS[m.dataset.tip]) showTip(TIPS[m.dataset.tip], e.clientX, e.clientY); else hideTip();
}, { passive: true });
addEventListener('scroll', hideTip, { passive: true });
