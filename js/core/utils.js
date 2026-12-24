/* DOM shortcuts, formatting, deterministic random, and small HTML template helpers (tags, steppers, page band, pictures, totals). */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nu=n=>'Nu.\u00a0'+Math.round(n).toLocaleString('en-US');
const mil=n=>(n/1e6).toFixed(n<1e7?2:1)+'M';
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const day=(n,from)=>{const d=from?new Date(from+'T12:00'):new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return iso(d)};
const dn=s=>Math.round(new Date(s+'T12:00').getTime()/864e5);
const nice=(s,o={weekday:'short',day:'numeric',month:'short'})=>{const d=new Date(s+'T12:00');return isNaN(d)?'':d.toLocaleDateString('en-GB',o)};
// stable pseudo-random 0..1 from a string: gives every date the same demo availability on each visit
const rnd=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296};
const tag=(k,t)=>`<span class="tag t-${k}">${t||{prop:'Proposed facility',pend:'Approval pending',price:'Sample prices',sim:'Simulated transaction',live:'Live data'}[k]}</span>`;
const press=b=>`aria-pressed="${!!b}"`;
const seg=(path,opts,cur)=>`<div class="seg">${opts.map(([v,l])=>`<button data-a="set" data-p2="${path}" data-v="${v}" ${press(String(cur)===String(v))}>${l}</button>`).join('')}</div>`;
const step=(act,v,n,label)=>`<span class="step"><button data-a="${act}" data-v="${v}" data-d="-1" aria-label="Fewer ${label}">−</button><b>${n}</b><button data-a="${act}" data-v="${v}" data-d="1" aria-label="More ${label}">+</button></span>`;
const rows=(a,tot)=>`<div class="rows">${a.filter(Boolean).map(([k,v])=>`<div><span>${k}</span><span>${v}</span></div>`).join('')}${tot==null?'':`<div class="tot"><span>Total</span><span>${nu(tot)}</span></div>`}</div>`;
const ARR='<svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M0 5h16.5M12.5 1l4 4-4 4"/></svg>';
// Page top, as in the sample site: green band (company eyebrow, title, one line), then a notice strip with the status tags
const hero=(eb,h,p,note,tags='')=>`<section class="ph w"><div class="in"><span class="kick">${eb}</span><h1>${h}</h1><p>${p}</p></div></section><div class="w nw"><div class="in"><div class="notice"><p>${note}</p>${tags?`<div class="tags">${tags}</div>`:''}</div></div></div>`;
// Caption follows the status register: the valley scene and room pictures are AI concept images, the rest are stock photos
const pic=(k,alt='',cap=/^(valley|r\d)$/.test(k)?'Concept image':'Stock photo')=>`<figure class="pic"><img src="${IMG[k]}" alt="${esc(alt)}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
const est=(l,t)=>`<div class="est"><span>${l}</span><b>${nu(t)}</b></div>`;
const enq=(co,what,label='Enquire',site='')=>`<button class="btn o s" data-a="enq" data-co="${co}" data-v="${esc(what)}"${site?` data-site="${esc(site)}"`:''}>${label}</button>`;
