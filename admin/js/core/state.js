/* Console state and the registries that views fill in. Loaded before the views.

   V[route]()        returns a page's HTML. js/app.js puts it into #view.
   DR[kind](id)      returns a drawer: { eb, title, meta, body, foot }. Rows open one with data-a="open" data-k data-id.
   ACT[name](el, e)  handles clicks on elements with data-a="name".

   A holds what is on screen only. Nothing is saved: a reload starts again from the sample data. */

const V = {};
const DR = {};
const ACT = {};

const A = {
  route: 'overview',
  tab: {}, // tab group → selected tab
  f: {},   // filter path, e.g. "bookings.co" → value
  tv: {},  // chart id → true while its table is shown
};

/** Current tab of a tab group, or the default. */
const T = (key, def) => A.tab[key] ?? def;
/** Current value of a filter, or the default. */
const F = (path, def = 'all') => A.f[path] ?? def;

const countBy = (rows, key) => rows.reduce((m, r) => (m[r[key]] = (m[r[key]] || 0) + 1, m), {});

/** A banner across a page: tone, icon, message html, optional link. */
const banner = (tone, icon, html, act = '') =>
  `<div class="banner ${tone}" role="note"><span class="li-ic ${tone}">${ic(icon, 18)}</span><p>${html}</p>${act}</div>`;

// What a button says when the action would need a server.
const DEMO = 'Design preview: the live system would save this.';

/** Label and value rows. rows: [[label, value html, class]]; falsy rows are skipped. */
const kv = rows => `<div class="kv">${rows.filter(Boolean).map(([l, v, c]) => `<div${c ? ` class="${c}"` : ''}><span>${l}</span><b>${v}</b></div>`).join('')}</div>`;

/** One large figure with its label, for drawers. */
const big = (l, v, s) => `<div class="big"><span>${l}</span><b>${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;

/** Steps of a process. steps: [[state 'done' | 'wait' | 'todo' | 'no', title, sub]]. */
const trail = steps => `<ol class="trail">${steps.map(([s, t, sub]) =>
  `<li><span class="tk${s === 'done' ? '' : ' ' + s}">${ic(s === 'done' ? 'check' : s === 'wait' ? 'clock' : s === 'no' ? 'x' : 'dots', 13, 2.2)}</span><div><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</div></li>`).join('')}</ol>`;

/** Attached documents. Opening one needs document storage, so it only explains itself. */
const files = list => `<div class="files">${list.map(([n, size]) =>
  `<button data-a="toast" data-msg="Documents open from storage in the live system. This is a design preview.">${ic('doc', 17)}<span>${esc(n)}</span><small>${size}</small></button>`).join('')}</div>`;

const stars = r => `<span class="stars" role="img" aria-label="${r} out of 5">${'★'.repeat(r)}<s>${'★'.repeat(5 - r)}</s></span>`;
const fullDate = s => dmy(s, { day: 'numeric', month: 'short', year: 'numeric' });
/** Date with how far away it is: "14 Jan 2027 · in 21 days". */
const when = s => `${fullDate(s)}<small>${rel(s)}</small>`;
