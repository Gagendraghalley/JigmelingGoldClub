/* DOM shortcuts and number, money and date formatting. */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const sum = a => a.reduce((x, y) => x + y, 0);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Numbers
const fmtN = (n, d = 0) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (n, d = 0) => fmtN(n, d) + '%';
const nu = (n, d = 0) => 'Nu.\u00a0' + fmtN(n, d);
/** Nu. in millions: nuM(13986383.86) → "Nu. 13.99M" */
const nuM = (n, d = 2) => 'Nu.\u00a0' + fmtN(n / 1e6, d) + 'M';
/** Compact: 1,284 · 12.9K · 4.2M */
const compact = n => Math.abs(n) >= 1e6 ? fmtN(n / 1e6, n >= 1e7 ? 1 : 2) + 'M' : Math.abs(n) >= 1e4 ? fmtN(n / 1e3, 1) + 'K' : fmtN(n);

// Dates. The console is pinned to one "today" so the static sample data always lines up.
const TODAY = '2026-12-24';
const D = s => new Date(s + 'T12:00:00');
const dmy = (s, o = { day: 'numeric', month: 'short' }) => D(s).toLocaleDateString('en-GB', o);
const dFull = s => D(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const daysFrom = (s, from = TODAY) => Math.round((D(s) - D(from)) / 864e5);
const addDays = (n, from = TODAY) => { const d = D(from); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
/** "in 12 days" · "today" · "3 days ago" */
const rel = s => { const n = daysFrom(s); return n === 0 ? 'today' : n === 1 ? 'tomorrow' : n === -1 ? 'yesterday' : n > 0 ? `in ${n} days` : `${-n} days ago`; };
/** Hours ago, for activity: "25 min ago", "3 h ago", "2 days ago" */
const ago = h => h < 1 / 60 ? 'just now' : h < 1 ?Math.round(h * 60) + ' min ago' : h < 24 ? Math.round(h) + ' h ago' : Math.round(h / 24) + (Math.round(h / 24) === 1 ? ' day ago' : ' days ago');

const initials = n => String(n).split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
// Stable pseudo-random 0..1 from a string, so generated sample data is the same on every visit.
const rnd = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
