/* Development: the five implementation phases (section 13), golf course work packages, the 18 holes
   and the next milestones. */

const HOLE_ST = ['Open', 'Grow-in', 'Shaping', 'Earthworks'];

/** The 18 holes as a strip: number, par and yards, state as a word and a fill. */
const holeStrip = () => `<div class="holes">${['Front nine', 'Back nine'].map((h, j) =>
  `<div class="holes-n"><span class="xs muted b">${h}</span><div class="holes-g">${HOLES.slice(j * 9, j * 9 + 9).map(x =>
    `<div class="hole s-${x.st.toLowerCase().replace(/\W/g, '')}" data-tip="${tipOf(tipHTML(`Hole ${x.n} · par ${x.par} · ${x.yd} yd`, [['#16865a', x.st, pct(x.p) + ' complete']]))}"><b>${x.n}</b><span>Par ${x.par}</span><small>${x.st === 'Open' ? x.yd + ' yd' : pct(x.p)}</small><i style="height:${x.p}%"></i></div>`).join('')}</div></div>`).join('')}</div>
  ${legend(HOLE_ST.map(s => [`${s} · ${HOLES.filter(x => x.st === s).length}`, { Open: '#16865a', 'Grow-in': '#84bb9b', Shaping: '#c49a48', Earthworks: '#b9b19f' }[s]]))}`;

V.projects = () => {
  const ph = F('proj.ph', 'I'), cur = PHASES.find(p => p.n === ph);
  const y0 = 2025, y1 = 2031, pos = s => (D(s) - D(y0 + '-01-01')) / (D(y1 + '-01-01') - D(y0 + '-01-01')) * 100;
  const open = HOLES.filter(h => h.st === 'Open').length, next = MILESTONES.find(m => daysFrom(m.d) >= 0);
  const wp = sum(WORKPKG.map(w => w.v)) / WORKPKG.length;

  const gantt = `<div class="gantt" style="--today:${pos(TODAY)}%">
    <div class="g-r g-ax"><span></span><div class="g-t">${Array.from({ length: y1 - y0 }, (_, i) => `<i style="left:${i / (y1 - y0) * 100}%">${y0 + i}</i>`).join('')}<em>Today</em></div></div>
    ${PHASES.map(p => `<button class="g-r${p.n === ph ? ' on' : ''}" data-a="set" data-p="proj.ph" data-v="${p.n}" aria-pressed="${p.n === ph}">
      <span class="g-l"><b>Phase ${p.n}</b><small>${p.t}</small></span>
      <span class="g-t"><span class="g-b ${p.st === 'Planned' ? 'plan' : ''}" style="left:${pos(p.from)}%;width:${pos(p.to) - pos(p.from)}%" data-tip="${tipOf(tipHTML(`Phase ${p.n}: ${p.t}`, [['#1e4331', 'complete', pct(p.p)], ['#c6a35a', 'dates', `${fullDate(p.from)} – ${fullDate(p.to)}`]]))}"><i style="width:${p.p}%"></i><span>${p.p}%</span></span></span>
    </button>`).join('')}
  </div>`;

  const done = cur.items.filter(i => i[1]).length;
  return `${pageHead({ eb: 'Phased implementation', title: 'Development', sub: 'The five phases of the business plan, the golf course work packages and the next milestones. Dates and progress are sample values.', act: demoBtn('Update progress', DEMO, 'o', 'gantt') })}
    <div class="tiles">
      ${tile({ l: 'Holes ready for play', icon: 'flag', v: `${open} of 18`, note: 'front nine open · back nine in construction' })}
      ${tile({ l: 'Work packages, average', icon: 'tool', v: pct(wp), note: `${WORKPKG.length} packages on the golf course` })}
      ${tile({ l: 'Golf budget used', icon: 'wallet', v: pct(FUNDS.spent / BUDGET.total * 100, 1), note: `${nuM(FUNDS.spent)} of ${nuM(BUDGET.total)}` })}
      ${tile({ l: 'Next milestone', icon: 'calendar', v: dmy(next.d), note: `${rel(next.d)} · ${next.t}` })}
    </div>
    <div class="row r75">
      ${card('Implementation roadmap', 'Choose a phase to see its checklist', gantt, { foot: `<span>${legend([['Done', '#1e4331'], ['Still to do', '#dfe8e2'], ['Planned', '#efe9da'], ['Today', '#c6a35a', 'ln']])}</span>` })}
      ${card(`Phase ${cur.n} checklist`, `${cur.t} · ${done} of ${cur.items.length} done`, `<ul class="check">${cur.items.map(([t, d]) => `<li class="${d ? 'done' : ''}"><span>${ic(d ? 'check' : 'clock', 14, 2.2)}</span>${t}<span class="sr">${d ? ' (done)' : ' (to do)'}</span></li>`).join('')}</ul>`, { foot: `<span>${fullDate(cur.from)} to ${fullDate(cur.to)}</span>${pill(cur.st)}` })}
    </div>
    ${card('The 18 holes', 'Front nine open; back nine from grow-in to earthworks', holeStrip())}
    <div class="row r66 md2">
      ${card('Golf course work packages', 'Share complete', hbars(WORKPKG.map(w => ({ l: w.l, v: w.v })), { max: 100, track: 1, f: v => pct(v), lw: '130px', c: '#16865a' }))}
      ${card('Milestones', 'Next five', `<div class="list">${MILESTONES.map(m =>
        `<div class="li"><span class="dt"><b>${D(m.d).getDate()}</b>${MONTHS[D(m.d).getMonth()]}</span><div class="li-m"><b>${m.t}</b><small>${entTag(m.k)}<span>${rel(m.d)}</span></small></div>${pill(m.st)}</div>`).join('')}</div>`)}
    </div>`;
};
