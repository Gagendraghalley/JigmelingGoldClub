/* Settings: console users, roles and permissions, the companies, connections and notifications. */

const PREFS = [
  ['Approvals', 'Email me when an approval has waited more than two days', true],
  ['Funding', 'Warn when pending bills exceed the available balance', true],
  ['Reports', 'Remind companies three days before the monthly report is due', true],
  ['Stock', 'Alert the nursery manager when a line falls to its reorder level', true],
  ['Mining', 'Alert the mining manager when a reading passes a permit limit', true],
  ['Daily summary', 'Send the group summary at 07:00 each working day', false],
];

const SET_TABS = {
  users() {
    return card('Console users', `${USERS.length} people · ${USERS.filter(u => u.st === 'Pending').length} invitation waiting`, table([
      { l: 'Name', f: u => who(u.n, u.mail, 1) },
      { l: 'Role', f: u => u.role },
      { l: 'Can see', f: u => u.scope },
      { l: 'Last active', f: u => u.last },
      { l: 'Status', f: u => pill(u.st) },
      { l: '', r: 1, f: u => demoBtn(u.st === 'Pending' ? 'Resend' : 'Edit', DEMO, 'o xs') },
    ], USERS), { cls: 'flush', act: demoBtn('Invite user', DEMO, 's', 'plus') });
  },

  roles() {
    return card('Roles and permissions', 'What each role can do. Approval limits follow the sample delegation of authority.', `<div class="tw"><table class="t perm"><thead><tr><th>Permission</th>${ROLES.map(r => `<th class="c">${r}</th>`).join('')}</tr></thead><tbody>${PERMS.map(([p, v]) =>
      `<tr><td><b>${p}</b></td>${v.map((x, i) => `<td class="c">${x ? `<span class="yes" aria-label="Yes">${ic('check', 15, 2.4)}</span>` : `<span class="no" aria-label="No">—</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
      { cls: 'flush', act: demoBtn('Edit roles', DEMO, 'o s') });
  },

  cos() {
    return `<div class="cos-set">${[...EK.map(k => [k, ENT[k]]), ['parent', PARENT]].map(([k, e]) => `<section class="card co-set" style="--c:${e.c}">
      <header class="card-h"><div class="who"><span class="co-ic">${ic(e.icon, 19)}</span><div><b>${e.full}</b><small>${k === 'parent' ? 'Strategy, governance, finance and shared services' : e.does}</small></div></div></header>
      ${kv([['Lead', k === 'parent' ? 'Karma Dorji, Group administrator' : `${e.lead}, ${e.role}`], ['Staff', HEADCOUNT[k]], ['Chart colour', `<span class="ent"><i></i>${e.c}</span>`], ['Accounts', 'Separate ledger']])}
    </section>`).join('')}</div>`;
  },

  int() {
    return `<div class="ints">${INTEGRATIONS.map(i => `<section class="card int"><header class="card-h"><div class="who"><span class="li-ic">${ic(i.icon, 19)}</span><div><b>${i.n}</b><small>${i.d}</small></div></div>${pill(i.st)}</header>
      <footer class="card-f"><span>${i.st === 'Connected' ? 'Working' : 'Needs a server and credentials'}</span>${demoBtn(i.st === 'Connected' ? 'Configure' : 'Connect', DEMO, i.st === 'Connected' ? 'o xs' : 'xs')}</footer></section>`).join('')}</div>`;
  },

  prefs() {
    return card('Notifications', 'For you, Karma Dorji', `<div class="list">${PREFS.map(([t, d, on], i) =>
      `<div class="li"><div class="li-m"><b id="pref-${i}">${t}</b><small>${d}</small></div><button class="switch" role="switch" aria-checked="${on}" aria-labelledby="pref-${i}" data-a="sw" data-msg="${t} alerts"></button></div>`).join('')}</div>`);
  },
};

V.settings = () => {
  const t = T('set', 'users');
  return `${pageHead({ eb: 'Governance', title: 'Settings', sub: 'Who can use the console and what they can do, the group companies, connections to other systems and your notifications.' })}
    ${tabs('set', [['users', 'Users', USERS.length], ['roles', 'Roles and permissions'], ['cos', 'Companies', 6], ['int', 'Connections', INTEGRATIONS.length], ['prefs', 'Notifications']], t)}
    ${SET_TABS[t]()}`;
};
