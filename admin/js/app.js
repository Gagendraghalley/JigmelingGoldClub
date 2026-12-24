/* Console shell: navigation, routing, rendering, drawer, search palette, notifications, toast,
   and every click, key and input. Views live in js/views; each adds V.<route>. */

const openApprovals = () => APPROVALS.filter(a => a.st === 'Pending' || a.st === 'In review');

// Sidebar: [section, [[route, label, icon, badge(), colour]]]
const NAV = [
  ['Group', [
    ['overview', 'Overview', 'grid'],
    ['finance', 'Finance and funding', 'wallet'],
    ['approvals', 'Approvals', 'approve', () => openApprovals().length],
    ['projects', 'Development', 'gantt'],
  ]],
  ['Companies', EK.map(k => [ENT[k].r, ENT[k].n, ENT[k].icon, null, ENT[k].c])],
  ['Operations', [
    ['bookings', 'Bookings and orders', 'calendar', () => BOOKINGS.filter(b => b.st === 'Received').length],
    ['customers', 'Customers', 'users'],
    ['people', 'People', 'badge'],
  ]],
  ['Governance', [
    ['compliance', 'Compliance and risk', 'shield'],
    ['reports', 'Monthly reports', 'file'],
    ['settings', 'Settings', 'sliders'],
  ]],
];
const PAGES = Object.fromEntries(NAV.flatMap(([g, items]) => items.map(([r, n, icon, badge, c]) => [r, { r, n, icon, badge, c, g }])));
const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ---------- shell ---------- */

function renderSidebar() {
  const used = FUNDS.spent / FUNDS.available * 100;
  $('#sb').innerHTML =
    `<a class="sb-brand" href="#overview" aria-label="Royal Jigmeling Golf Club admin: overview">${CREST}<span class="lt"><b>Royal Jigmeling</b><small>Golf Club · Admin</small></span></a>
    <nav class="sb-nav">${NAV.map(([g, items]) => `<div class="sb-sec">${g}</div>` + items.map(([r, n, icon, badge, c]) => {
      const b = badge && badge();
      return `<a class="sb-link" href="#${r}" title="${n}"${r === A.route ? ' aria-current="page"' : ''}>${ic(icon, 19)}<span>${n}</span>${b ? `<span class="sb-badge">${b}<span class="sr"> waiting</span></span>` : c ? `<i class="sb-dot" style="--c:${c}"></i>` : ''}</a>`;
    }).join('')).join('')}</nav>
    <a class="sb-fund" href="#finance" aria-label="Royal Project balance ${nuM(FUNDS.balance)}; open finance">
      <div class="h"><span>Royal Project balance</span><b>${nuM(FUNDS.balance)}</b></div>
      ${meter(used, 100)}
      <small>${pct(used)} of ${nuM(FUNDS.available)} spent · bills waiting ${nuM(FUNDS.pending)}</small>
    </a>
    <div class="sb-user"><span class="av">KD</span><div class="meta"><b>Karma Dorji</b><small>Group administrator</small></div><button class="ib sb-out" data-a="signout" aria-label="Log out" title="Log out">${ic('logout', 19)}</button></div>`;
}

function renderTopbar() {
  const tb = $('#tb');
  $('.tb-burger', tb).innerHTML = ic('menu', 21);
  $('.tb-collapse', tb).innerHTML = ic('panel', 19);
  $('.tb-search', tb).innerHTML = `${ic('search', 17)}<span>Search pages, bookings, people…</span><kbd>${IS_MAC ? '⌘' : 'Ctrl'} K</kbd>`;
  $('.tb-site', tb).innerHTML = `${ic('external', 15)}View website`;
  $('.tb-out', tb).innerHTML = `${ic('logout', 16)}<span>Log out</span>`;
  renderBell();
}
function renderBell() {
  const n = NOTIFS.filter(x => x.unread).length, b = $('.tb-bell');
  b.innerHTML = ic('bell', 20);
  if (n) b.dataset.n = n; else delete b.dataset.n;
  b.setAttribute('aria-label', n ? `Notifications, ${n} unread` : 'Notifications');
}

/* ---------- routing and render ---------- */

function route() {
  const r = location.hash.slice(1).split('/')[0];
  A.route = V[r] ? r : 'overview';
  closeAll();
  render();
  scrollTo(0, 0);
  $('#view').focus({ preventScroll: true });
}

function render() {
  resetViz();
  const p = PAGES[A.route];
  $('#view').innerHTML = V[A.route]();
  $('#crumb').innerHTML = `<span class="grp">${p.g}</span>${ic('chevR', 14)}<b>${p.n}</b>`;
  document.title = `${p.n} · Admin · Royal Jigmeling Golf Club`;
  renderSidebar();
  Object.keys(A.tv).forEach(id => A.tv[id] && setTv(id, true));
  mountViz();
}

/** Re-render, then put focus back on the control that was used. */
function rerender(el) {
  const sel = el && el.dataset ? ['a', 'k', 'v', 'p', 'id', 'f'].filter(k => el.dataset[k] != null).map(k => `[data-${k}="${CSS.escape(el.dataset[k])}"]`).join('') : '';
  const caret = el && el.selectionStart;
  render();
  const back = sel && $(sel, $('#view'));
  if (back) { back.focus({ preventScroll: true }); if (caret != null && back.setSelectionRange) back.setSelectionRange(caret, caret); }
}

function setTv(id, on) {
  const v = $('#viz-' + id), t = $('#tv-' + id), b = $(`[data-a=tv][data-id="${id}"]`);
  if (!v || !t) return;
  v.hidden = on; t.hidden = !on;
  if (b) b.setAttribute('aria-pressed', on);
}

/* ---------- overlays ---------- */

let lastFocus = null, toastT = 0;

function toast(msg, icon = 'info') {
  const t = $('#toast');
  t.innerHTML = ic(icon, 18) + `<span>${esc(msg)}</span>`;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 3800);
}

function openDrawer(k, id) {
  const d = DR[k] && DR[k](id);
  if (!d) return;
  const dr = $('#drawer'), wasOpen = !dr.hidden;
  if (!wasOpen) lastFocus = document.activeElement;
  dr.dataset.k = k; dr.dataset.id = id;
  dr.innerHTML = `<header class="dr-h"><div>${d.eb ? `<span class="eb">${d.eb}</span>` : ''}<h2 id="drawer-title">${d.title}</h2>${d.meta ? `<div class="dr-meta">${d.meta}</div>` : ''}</div><button class="ib" data-a="close" aria-label="Close">${ic('x', 20)}</button></header><div class="dr-b">${d.body}</div>${d.foot ? `<footer class="dr-f">${d.foot}</footer>` : ''}`;
  dr.hidden = false;
  $('#scrim').classList.add('on');
  document.body.classList.add('locked');
  requestAnimationFrame(() => requestAnimationFrame(() => dr.classList.add('on')));
  if (!wasOpen) setTimeout(() => $('.dr-h .ib', dr).focus(), 60);
}
/** Redraw the open drawer after its record changed. */
const refreshDrawer = () => { const dr = $('#drawer'); if (!dr.hidden) openDrawer(dr.dataset.k, dr.dataset.id); };

function closeDrawer() {
  const dr = $('#drawer');
  if (dr.hidden) return;
  dr.classList.remove('on');
  setTimeout(() => { if (!dr.classList.contains('on')) dr.hidden = true; }, 320);
  // A decision re-renders the page, so the opener may be gone: fall back to the row for the same record.
  const back = lastFocus && document.contains(lastFocus) ? lastFocus : $(`#view [data-a=open][data-id="${CSS.escape(dr.dataset.id || '')}"]:is(button, [tabindex])`);
  if (back) back.focus({ preventScroll: true });
}

function setMenu(open) {
  $('#app').classList.toggle('menu-open', open);
  $('.tb-burger').setAttribute('aria-expanded', open);
  if (open) setTimeout(() => $('.sb-link[aria-current]')?.focus(), 80);
}

function setNotif(open) {
  const p = $('#notif'), b = $('.tb-bell');
  if (open) {
    p.innerHTML = `<div class="pop-h"><b>Notifications</b><button class="link" data-a="readall">Mark all as read</button></div><ul>${[...NOTIFS].sort((x, y) => x.h - y.h).map(n =>
      `<li class="${n.unread ? 'unread' : ''}"><a href="#${n.r}"><span class="li-ic ${n.tone}">${ic(n.icon, 17)}</span><div><p>${n.t}</p><time>${ago(n.h)}</time></div></a></li>`).join('')}</ul>`;
  }
  p.hidden = !open;
  b.setAttribute('aria-expanded', open);
}

function closeAll() {
  closeDrawer();
  closeCmdk();
  setMenu(false);
  setNotif(false);
  $('#scrim').classList.remove('on');
  document.body.classList.remove('locked');
}

/* ---------- search palette ---------- */

let cmdSel = 0, cmdItems = [];
const searchIndex = () => [
  ...Object.values(PAGES).map(p => ({ g: 'Pages', icon: p.icon, t: p.n, s: p.g, r: p.r })),
  ...APPROVALS.map(a => ({ g: 'Approvals', icon: a.icon, t: a.t, s: `${a.id} · ${nuM(a.amt)}`, k: 'approval', id: a.id })),
  ...BOOKINGS.map(b => ({ g: 'Bookings and orders', icon: 'calendar', t: `${b.who}: ${b.type.toLowerCase()}`, s: b.id, k: 'booking', id: b.id })),
  ...CUSTOMERS.map(c => ({ g: 'Customers', icon: 'users', t: c.n, s: c.seg, k: 'customer', id: c.id })),
  ...MEMBERS.map(m => ({ g: 'Golf members', icon: 'flag', t: m.n, s: `${m.id} · ${m.cat}`, k: 'member', id: m.id })),
  ...STOCK.map(s => ({ g: 'Nursery stock', icon: 'leaf', t: s.n, s: `${fmtN(s.qty)} ${s.unit}`, k: 'plant', id: s.id })),
  ...RISKS.map(r => ({ g: 'Risks', icon: 'shield', t: `${r.area}: ${r.exp}`, s: r.id, k: 'risk', id: r.id })),
  ...LICENCES.map(l => ({ g: 'Licences and approvals', icon: 'doc', t: l.n, s: l.id, k: 'licence', id: l.id })),
];

function openCmdk() {
  const c = $('#cmdk');
  if (!c.hidden) return;
  lastFocus = document.activeElement;
  setNotif(false); setMenu(false);
  c.innerHTML = `<div class="cmdk-box"><label class="cmdk-in">${ic('search', 19)}<span class="sr">Search the console</span><input id="cmdk-q" type="search" placeholder="Search pages, bookings, customers, approvals…" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-autocomplete="list"><kbd>Esc</kbd></label><div class="cmdk-list" id="cmdk-list" role="listbox" aria-label="Results"></div></div>`;
  c.hidden = false;
  document.body.classList.add('locked');
  cmdkList('');
  $('#cmdk-q').focus();
}
function closeCmdk() {
  const c = $('#cmdk');
  if (c.hidden) return;
  c.hidden = true;
  if ($('#drawer').hidden) document.body.classList.remove('locked');
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}
function cmdkList(q) {
  const all = searchIndex();
  cmdItems = q.trim() ? all.filter(x => match(q, x.t, x.s, x.g)) : all.filter(x => x.g === 'Pages' || (x.g === 'Approvals' && openApprovals().some(a => a.id === x.id)));
  const groups = [...new Set(cmdItems.map(x => x.g))];
  if (q.trim()) cmdItems = groups.flatMap(g => cmdItems.filter(x => x.g === g).slice(0, 6));
  cmdSel = 0;
  $('#cmdk-list').innerHTML = cmdItems.length ? groups.map(g => `<div class="cmdk-g" role="presentation">${g}</div>` + cmdItems.map((x, i) => x.g !== g ? '' :
    `<button class="cmdk-it" id="cmd-${i}" role="option" aria-selected="${i === 0}" data-a="go" data-i="${i}"><span class="li-ic">${ic(x.icon, 16)}</span><span>${esc(x.t)}</span><small>${esc(x.s)}</small></button>`).join('')).join('')
    : `<div class="cmdk-empty"><b>Nothing found for “${esc(q)}”</b><br><span class="sm">Try a name, a booking reference such as RJ-24117, or a page.</span></div>`;
  $('#cmdk-q').setAttribute('aria-activedescendant', cmdItems.length ? 'cmd-0' : '');
}
function cmdkMove(d) {
  if (!cmdItems.length) return;
  cmdSel = (cmdSel + d + cmdItems.length) % cmdItems.length;
  $$('.cmdk-it').forEach(b => b.setAttribute('aria-selected', +b.dataset.i === cmdSel));
  const el = $('#cmd-' + cmdSel);
  el.scrollIntoView({ block: 'nearest' });
  $('#cmdk-q').setAttribute('aria-activedescendant', el.id);
}
function cmdkGo(i) {
  const x = cmdItems[i];
  if (!x) return;
  closeCmdk();
  if (x.r) location.hash = x.r; else openDrawer(x.k, x.id);
}

/* ---------- actions ---------- */

Object.assign(ACT, {
  menu: () => { const open = !$('#app').classList.contains('menu-open'); setMenu(open); $('#scrim').classList.toggle('on', open); },
  collapse: el => {
    const on = $('#app').classList.toggle('collapsed');
    el.setAttribute('aria-label', on ? 'Expand sidebar' : 'Collapse sidebar');
    el.title = on ? 'Expand sidebar' : 'Collapse sidebar';
    try { localStorage.setItem('rjgc-admin-collapsed', on ? '1' : ''); } catch (e) { /* private mode */ }
    setTimeout(mountViz, 300);
  },
  cmdk: openCmdk,
  notif: () => setNotif($('#notif').hidden),
  readall: () => { NOTIFS.forEach(n => { n.unread = 0; }); renderBell(); setNotif(true); },
  close: closeAll,
  toast: el => toast(el.dataset.msg),
  open: el => openDrawer(el.dataset.k, el.dataset.id),
  tab: el => { A.tab[el.dataset.k] = el.dataset.v; rerender(el); },
  set: el => { A.f[el.dataset.p] = el.dataset.v; rerender(el); },
  tv: el => { const id = el.dataset.id; A.tv[id] = !A.tv[id]; setTv(id, A.tv[id]); if (!A.tv[id]) mountViz(); },
  go: el => cmdkGo(+el.dataset.i),
  // Top bar and sidebar both log out; the login page then says so.
  signout: () => { AUTH.signOut(); location.replace('login.html?logged-out'); },
  sw: el => { const on = el.getAttribute('aria-checked') !== 'true'; el.setAttribute('aria-checked', on); toast(`${el.dataset.msg || 'Setting'} ${on ? 'on' : 'off'}. Design only: nothing is saved.`); },
});

document.addEventListener('click', e => {
  if (!e.target.closest('.pop-wrap')) setNotif(false);
  if (e.target.id === 'cmdk') return closeCmdk();
  const el = e.target.closest('[data-a]');
  if (!el || el.disabled) return;
  const f = ACT[el.dataset.a];
  if (f) { if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault(); f(el, e); }
});

document.addEventListener('keydown', e => {
  const k = e.key, cmdkOpen = !$('#cmdk').hidden;
  if ((k === 'k' || k === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); return cmdkOpen ? closeCmdk() : openCmdk(); }
  if (k === '/' && !cmdkOpen && !e.target.closest('input, textarea, select')) { e.preventDefault(); return openCmdk(); }
  if (k === 'Escape') {
    if (cmdkOpen) return closeCmdk();
    if (!$('#notif').hidden) { setNotif(false); return $('.tb-bell').focus(); }
    return closeAll();
  }
  if (cmdkOpen) {
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); cmdkMove(k === 'ArrowDown' ? 1 : -1); }
    if (k === 'Enter' && e.target.id === 'cmdk-q') { e.preventDefault(); cmdkGo(cmdSel); }
    if (k === 'Tab') e.preventDefault();
    return;
  }
  // Rows and tiles that open a drawer act like buttons.
  if ((k === 'Enter' || k === ' ') && e.target.matches('[data-a][tabindex]:not(button):not(a)')) { e.preventDefault(); e.target.click(); }
  // Keep Tab inside the open drawer.
  const dr = $('#drawer');
  if (k === 'Tab' && !dr.hidden) {
    const f = $$('button, a[href], input, select, textarea, [tabindex="0"]', dr).filter(x => !x.disabled && x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    else if (!dr.contains(document.activeElement)) { e.preventDefault(); f[0].focus(); }
  }
});

// Search boxes and selects write straight into A.f and redraw the page.
document.addEventListener('input', e => {
  if (e.target.id === 'cmdk-q') return cmdkList(e.target.value);
  const p = e.target.dataset.f;
  if (p) { A.f[p] = e.target.value; rerender(e.target); }
});

let rzT = 0, wasNarrow = innerWidth < 1024;
addEventListener('resize', () => {
  clearTimeout(rzT);
  rzT = setTimeout(() => {
    mountViz();
    const narrow = innerWidth < 1024;
    if (narrow !== wasNarrow && !narrow) { setMenu(false); if ($('#drawer').hidden) $('#scrim').classList.remove('on'); }
    wasNarrow = narrow;
  }, 120);
});
addEventListener('hashchange', route);

/* ---------- start ---------- */

try { if (localStorage.getItem('rjgc-admin-collapsed') && innerWidth >= 1024) { $('#app').classList.add('collapsed'); $('.tb-collapse').setAttribute('aria-label', 'Expand sidebar'); } } catch (e) { /* private mode */ }
renderTopbar();
A.route = V[location.hash.slice(1).split('/')[0]] ? location.hash.slice(1).split('/')[0] : 'overview';
render();
