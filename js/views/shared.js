/* View registry V (filled by js/views/*.js) and shared record table helpers. */
/* ---------- views ---------- */
const recRow=(r,ex)=>`<tr><td><b>${esc(r.title)}</b><br><span class="muted sm">${esc(siteOf(r)||r.co)}, ${r.type.toLowerCase()} ${r.sample?'(sample record)':''}</span></td><td>${nice(r.date)}</td><td class="num">${r.type==='Enquiry'?'<span class="muted">No charge</span>':nu(r.total)}</td><td><span class="st" data-s="${r.status}">${r.status}</span></td><td><button class="btn s o" data-a="view" data-v="${r.ref}">View</button> ${ex?(r.status==='Received'||r.status==='Confirmed'?`<button class="btn s" data-a="adv" data-v="${r.ref}">${r.status==='Received'?'Confirm':'Complete'}</button>`:''):r.status==='Received'||r.status==='Confirmed'?`<button class="btn s o" data-a="cancel" data-v="${r.ref}">Cancel</button>`:''}</td></tr>`;
const recTable=(a,ex)=>a.length?`<div class="scroll"><table class="stack"><thead><tr><th>Request</th><th>Date</th><th class="num">Value</th><th>Status</th><th>Actions</th></tr></thead><tbody>${a.map(r=>recRow(r,ex)).join('')}</tbody></table></div>`:'<p class="muted">Nothing here yet. Make a booking or request and it appears in this list.</p>';

// Each file in js/views/ adds one page: V.<route> = function () { return html }
const V = {};
