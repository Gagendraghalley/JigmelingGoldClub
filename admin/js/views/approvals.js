/* Approvals under the delegation of authority. The signed-in group administrator approves up to Nu. 1M;
   larger items go on to the Chairman or the Board. Decisions change the sample data until the page reloads. */

const LVL_NEXT = { Chairman: 'the Chairman', Board: 'the Board' };
const ME_LIMIT = DOA[0].up;

function apvActions(a, big) {
  const cls = big ? '' : ' xs';
  if (a.st === 'Pending' && a.lvl === 'PM') return `<button class="btn no${cls}" data-a="decide" data-v="reject" data-id="${a.id}">${ic('x', 15, 2)}Reject</button><button class="btn${cls}" data-a="decide" data-v="approve" data-id="${a.id}">${ic('check', 15, 2)}Approve</button>`;
  if (a.st === 'Pending') return `${big ? `<button class="btn no" data-a="decide" data-v="return" data-id="${a.id}">Return to ${a.by.split(' ')[0]}</button>` : ''}<button class="btn o${cls}" data-a="decide" data-v="forward" data-id="${a.id}">${ic('send', 15)}Send to ${a.lvl === 'Board' ? 'Board' : 'Chairman'}</button>`;
  if (a.st === 'In review') return `<span class="xs muted">With ${LVL_NEXT[a.lvl]}</span>`;
  return a.dec ? `<span class="xs muted">${esc(a.dec)}</span>` : '';
}

ACT.decide = el => {
  const a = APPROVALS.find(x => x.id === el.dataset.id), v = el.dataset.v;
  if (!a) return;
  if (v === 'approve') { a.st = 'Approved'; a.dec = 'You, just now'; toast(`${a.id} approved. ${a.by} would be told by email.`, 'check'); }
  if (v === 'reject') { a.st = 'Rejected'; a.dec = 'You, just now'; toast(`${a.id} rejected and returned to ${a.by}.`, 'x'); }
  if (v === 'return') { a.st = 'Rejected'; a.dec = 'Returned for more information, just now'; toast(`${a.id} returned to ${a.by} for more information.`, 'swap'); }
  if (v === 'forward') { a.st = 'In review'; a.dec = `Sent to ${LVL_NEXT[a.lvl]} by you, just now`; toast(`${a.id} sent to ${LVL_NEXT[a.lvl]} with your recommendation.`, 'send'); }
  rerender();
  refreshDrawer();
};

V.approvals = () => {
  const t = T('apv', 'open'), q = F('apv.q', ''), ty = F('apv.type'), co = F('apv.co');
  const inTab = a => t === 'all' || (t === 'open' ? ['Pending', 'In review'].includes(a.st) : a.st.toLowerCase() === t);
  const rows = APPROVALS.filter(a => inTab(a) && (ty === 'all' || a.type === ty) && (co === 'all' || a.k === co) && match(q, a.t, a.id, a.by, a.type));
  const open = openApprovals(), n = s => APPROVALS.filter(a => a.st === s).length;

  const doa = `<section class="doa" aria-label="Delegation of authority">${DOA.map((d, i) => {
    const mine = open.filter(a => a.lvl === d.lvl);
    return `<div class="doa-c${i === 0 ? ' me' : ''}"><div class="doa-h"><span class="lvl${d.lvl === 'Board' ? ' board' : ''}">${d.n}</span>${i === 0 ? '<span class="pill gold plain">You</span>' : ''}</div><b>${d.up === Infinity ? 'Above Nu. 10M' : 'Up to ' + nuM(d.up, 0)}</b><p>${d.d}</p><div class="doa-f"><span><b>${mine.length}</b> waiting</span><span>${nuM(sum(mine.map(a => a.amt)))}</span></div></div>`;
  }).join('')}</section>`;

  const list = rows.length ? `<div class="apv">${rows.map(a =>
    `<div class="apv-r" data-a="open" data-k="approval" data-id="${a.id}">
      <span class="li-ic${a.pri === 'Urgent' && a.st === 'Pending' ? ' bad' : ''}">${ic(a.icon, 18)}</span>
      <div class="apv-m"><button class="apv-t" data-a="open" data-k="approval" data-id="${a.id}">${esc(a.t)}</button><small><span class="code">${a.id}</span><span>${a.type}</span>${entTag(a.k)}<span>${a.by} · ${ago(a.h)}</span></small></div>
      <div class="apv-amt"><b>${nu(a.amt)}</b>${lvlTag(a.lvl)}</div>
      <div class="apv-st">${pill(a.st)}${a.pri === 'Urgent' && a.st === 'Pending' ? pill('Urgent') : ''}</div>
      <div class="apv-act">${apvActions(a)}</div>
    </div>`).join('')}</div>` : table([], []);

  return `${pageHead({ eb: 'Delegation of authority', title: 'Approvals', sub: 'Payments, procurement, contracts, recruitment, leases and budget variations, routed by amount. The thresholds are sample values until the formal DoA is adopted.', act: demoBtn('New request', DEMO, 'o', 'plus') })}
    ${doa}
    <section class="card flush">
      ${tabs('apv', [['open', 'Open', open.length], ['approved', 'Approved', n('Approved')], ['rejected', 'Rejected', n('Rejected')], ['all', 'All', APPROVALS.length]], t)}
      <div class="fbar pad">${searchBox('apv.q', q, 'Search approvals')}${selectBox('apv.type', [['all', 'All types'], ...[...new Set(APPROVALS.map(a => a.type))].map(x => [x, x])], ty, 'Type')}${selectBox('apv.co', [['all', 'All companies'], ...EK.map(k => [k, ENT[k].n])], co, 'Company')}<span class="sp"></span><span class="xs muted">${rows.length} shown · ${nu(sum(rows.map(a => a.amt)))}</span></div>
      ${list}
    </section>`;
};

DR.approval = id => {
  const a = APPROVALS.find(x => x.id === id);
  if (!a) return null;
  const d = DOA.find(x => x.lvl === a.lvl), lines = a.line.split('; ').map(n => BUDGET.lines.find(l => l.n === n)).filter(Boolean);
  const gap = a.type === 'Payment' && a.amt > FUNDS.balance;
  const decided = ['Approved', 'Rejected'].includes(a.st);
  return {
    eb: `${a.type} · ${a.id}`,
    title: esc(a.t),
    meta: `${pill(a.st)}${a.pri === 'Urgent' ? pill('Urgent') : ''}${entTag(a.k)}`,
    body: `${big('Amount', nu2(a.amt), `Needs ${d.n} approval${a.lvl === 'PM' ? ': you can decide this one' : ''}`)}
      ${gap ? banner('bad', 'alert', `Paying this in full needs <b>${nuM(a.amt - FUNDS.balance)}</b> more than the reported balance of ${nuM(FUNDS.balance)}.`) : ''}
      <div><h3>Why it is needed</h3><p>${esc(a.why)}</p></div>
      <div><h3>Details</h3>${kv([['Requested by', a.by], ['Submitted', ago(a.h)], ['Company', entOf(a.k).full], ['Budget line', a.line], ['Approval level', `${d.n} (${d.up === Infinity ? 'above Nu. 10M' : 'up to ' + nuM(d.up, 0)})`], ['Priority', a.pri]])}</div>
      ${lines.length ? `<div><h3>Golf course budget</h3>${lines.map(l => `<div class="bl"><div><b>${l.n}</b><span>${nuM(l.s)} of ${nuM(l.b)} spent</span></div>${meterRow(l.s, l.b, 'forest')}</div>`).join('')}</div>` : ''}
      <div><h3>Route</h3>${trail([
        ['done', `Submitted by ${a.by}`, ago(a.h)],
        ['done', 'Checked by Finance', 'Budget line and documents verified'],
        ...(a.lvl !== 'PM' ? [[a.st === 'Pending' ? 'wait' : 'done', 'Group administrator', a.st === 'Pending' ? 'Recommend and send on' : 'Sent on with a recommendation']] : []),
        [decided ? (a.st === 'Approved' ? 'done' : 'no') : a.st === 'In review' || a.lvl === 'PM' ? 'wait' : 'todo', `${d.n} decision`, a.dec || 'Waiting'],
        [a.st === 'Approved' ? 'wait' : 'todo', a.type === 'Payment' ? 'Payment released' : a.type === 'Recruitment' ? 'Offer sent' : 'Order or contract issued', ''],
      ])}</div>
      <div><h3>Documents</h3>${files(a.type === 'Payment' ? [['Certified bill.pdf', '1.2 MB'], ['Measurement sheet.xlsx', '86 KB'], ['Engineer’s certificate.pdf', '340 KB']] : [['Request and justification.pdf', '410 KB'], ['Quotations compared.xlsx', '64 KB']])}</div>`,
    foot: decided || a.st === 'In review' ? `<button class="btn o" data-a="close">Close</button>` : apvActions(a, true),
  };
};
