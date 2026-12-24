/* People: headcount against planned positions (section 14), recruitment and the management team. */

V.people = () => {
  const hc = sum(Object.values(HEADCOUNT)), plan = sum(POSITIONS.map(p => p.plan)), live = OPENINGS.filter(o => o.st !== 'Draft');
  return `${pageHead({ eb: 'Operations', title: 'People', sub: 'Staff in the parent company and the five companies against the planned positions, open roles and the management team.', act: `${demoBtn('Org chart', DEMO, 'o', 'users')}${demoBtn('New position', DEMO, '', 'plus')}` })}
    <div class="tiles">
      ${tile({ l: 'Staff', icon: 'users', v: hc, note: 'parent company and five companies' })}
      ${tile({ l: 'Planned positions', icon: 'grid', v: plan, note: `${pct(hc / plan * 100)} filled` })}
      ${tile({ l: 'Vacancies', icon: 'alert', v: plan - hc, note: `${live.length} being recruited` })}
      ${tile({ l: 'Hired this month', icon: 'check', v: PIPELINE[PIPELINE.length - 1].v, note: `from ${PIPELINE[0].v} applications` })}
    </div>
    <div class="row r57">
      ${card('Staff by company', 'Filled against planned positions; the dashed mark is the plan', hbars(POSITIONS.map(p => ({ l: entTag(p.k), v: p.filled, mark: p.plan, c: entOf(p.k).c })), { max: Math.max(...POSITIONS.map(p => p.plan)), track: 1, lw: '120px', f: (v, x) => `${v} of ${x.mark}` }))}
      ${card('Recruitment this month', 'From application to hire, all open roles', `<div class="funnel">${PIPELINE.map((p, i) => `<div class="fn-r"><span>${p.l}</span><span class="fn-b"><i style="width:${p.v / PIPELINE[0].v * 100}%"></i></span><b>${p.v}</b><small>${i ? pct(p.v / PIPELINE[i - 1].v * 100) + ' of the step before' : ''}</small></div>`).join('')}</div>`)}
    </div>
    ${card('Open positions', `${live.length} live · ${OPENINGS.length - live.length} draft`, table([
      { l: 'Role', f: o => `<b>${o.role}</b><small>${o.id}</small>` },
      { l: 'Company', f: o => entTag(o.k) },
      { l: 'Type', f: o => o.type },
      { l: 'Applicants', r: 1, f: o => o.apps },
      { l: 'Open for', r: 1, f: o => `${o.d} ${o.d === 1 ? 'day' : 'days'}` },
      { l: 'Status', f: o => pill(o.st) },
    ], OPENINGS), { cls: 'flush', act: demoBtn('Post a role', DEMO, 'o s', 'plus') })}
    <div class="row r57">
      ${card('Management team', 'Who to contact in each company', `<div class="team">${LEADS.map(l => `<div class="tm">${avatar(l.n)}<div><b>${l.n}</b><small>${l.role}</small>${entTag(l.k)}</div></div>`).join('')}</div>`)}
      ${card('Key positions', 'From section 14 of the business plan', `<div class="list">${POSITIONS.map(p => `<div class="li"><div class="li-m"><b>${entOf(p.k).full}</b><small>${p.roles}</small></div><div class="li-r"><b>${p.filled}/${p.plan}</b></div></div>`).join('')}</div>`)}
    </div>`;
};
