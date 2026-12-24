/* Monthly reporting to the parent company (section 17.1), Board reviews (17.2) and the indicators
   tracked for each company (section 17). */

const REP_ST = { s: ['On time', 'ok', 'check'], l: ['Late', 'warn', 'clock'], d: ['Due', 'info', 'dots'], m: ['Missing', 'bad', 'x'] };
const KPI_SET = {
  golf: 'Membership numbers, rounds played, green fee revenue, driving range revenue, academy enrolment and maintenance costs',
  nursery: 'Plant production, survival rate, external sales, landscaping contracts and operating margin',
  hotel: 'Occupancy rate, average room rate, revenue per available room, food and beverage revenue and guest satisfaction',
  mines: 'Approved production volume, sales volume, material quality, unit production cost, revenue and environmental compliance',
  re: 'Occupancy rate, rental income, lease renewals, property utilisation and maintenance costs',
  parent: 'Consolidated revenue, operating performance, budget utilisation, cash flow, compliance and subsidiary performance',
};

V.reports = () => {
  const cells = REPORT_ENT.flatMap(k => REPORTS[k].slice(0, 11).split(''));
  const onTime = cells.filter(c => c === 's').length, due = '2027-01-05';
  const sub = REPORT_ENT.filter(k => DEC_PROGRESS[k] === REPORT_SECTIONS.length).length;
  const nextRev = BOARD_REVIEWS.find(r => daysFrom(r.d) >= 0);

  const matrix = `<div class="rep" role="table" aria-label="Monthly reports by company, 2026">
    <div class="rep-r rep-h" role="row"><span role="columnheader">Company</span>${MONTHS.map(m => `<span role="columnheader">${m}</span>`).join('')}</div>
    ${REPORT_ENT.map(k => `<div class="rep-r" role="row"><span role="rowheader">${entTag(k)}</span>${REPORTS[k].split('').map((c, i) => {
      const [n, tone, icon] = REP_ST[c];
      return `<span role="cell" class="rep-c ${tone}" title="${MONTHS_FULL[i]}: ${n}">${ic(icon, 13, 2.2)}<span class="sr">${n}</span></span>`;
    }).join('')}</div>`).join('')}
  </div>${legend(Object.values(REP_ST).map(([n, t]) => [n, { ok: '#1b6e44', warn: '#c98a16', info: '#225a8c', bad: '#a8261b' }[t]]))}`;

  return `${pageHead({ eb: 'Governance', title: 'Monthly reports', sub: 'Every company reports to RJGC each month. The parent company consolidates them for the Board, which reviews performance each quarter and once a year.', act: `${demoBtn('Send reminder to all', DEMO, 'o', 'send')}${demoBtn('Build board pack', DEMO, '', 'download')}` })}
    <div class="tiles">
      ${tile({ l: 'December reports submitted', icon: 'file', v: `${sub} of ${REPORT_ENT.length}`, note: `due ${fullDate(due)} · ${rel(due)}` })}
      ${tile({ l: 'On time this year', icon: 'check', v: pct(onTime / cells.length * 100), note: `${cells.length - onTime} late of ${cells.length}, January to November` })}
      ${tile({ l: 'Most late reports', icon: 'clock', v: ENT.mines.n, note: `${REPORTS.mines.split('').filter(c => c === 'l').length} late this year` })}
      ${tile({ l: 'Next Board review', icon: 'calendar', v: dmy(nextRev.d), note: `${nextRev.t.split(' performance')[0]} · ${rel(nextRev.d)}` })}
    </div>
    ${card('Reports received in 2026', 'By company and month', matrix, { act: demoBtn('Open archive', DEMO, 'o s') })}
    <div class="row r75">
      ${card('December reports in progress', `${REPORT_SECTIONS.length} sections each · due ${fullDate(due)}`, `<div class="list">${REPORT_ENT.map(k => {
        const n = DEC_PROGRESS[k];
        return `<div class="li"><div class="li-m"><b>${entOf(k).full}</b><small>${n ? `${n} of ${REPORT_SECTIONS.length} sections drafted` : 'Not started'}</small></div><div class="dp">${meterRow(n, REPORT_SECTIONS.length, n === 0 ? 'bad' : n < 5 ? 'warn' : 'forest')}</div>${demoBtn('Remind', `Reminder sent to the ${entOf(k).full}. ${DEMO}`, 'o xs', 'send')}</div>`;
      }).join('')}</div>`)}
      ${card('What each report covers', 'Section 17.1 of the business plan', `<ol class="steps tight">${REPORT_SECTIONS.map((s, i) => `<li><span class="num">${i + 1}</span><div><b>${s}</b></div></li>`).join('')}</ol>`)}
    </div>
    <div class="row r57">
      ${card('Board reviews', 'Quarterly and annual', `<div class="list">${BOARD_REVIEWS.map(r => `<div class="li"><span class="dt"><b>${D(r.d).getDate()}</b>${MONTHS[D(r.d).getMonth()]}</span><div class="li-m"><b>${r.t}</b><small>${r.who} · ${rel(r.d)}</small></div>${pill(r.st)}</div>`).join('')}</div>`)}
      ${card('Indicators tracked', 'Section 17 of the business plan', `<div class="list">${[...EK, 'parent'].map(k => `<a class="li" href="#${ENT[k] ? ENT[k].r : 'overview'}"><span class="ent"><i style="--c:${entOf(k).c}"></i></span><div class="li-m"><b>${entOf(k).full}</b><small>${KPI_SET[k]}</small></div>${ic('chevR', 16, 1.8)}</a>`).join('')}</div>`)}
    </div>`;
};
