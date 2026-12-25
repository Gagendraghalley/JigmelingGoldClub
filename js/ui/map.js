/* Estate map: every place of the five companies on one drawn concept map, with company filters, pins and a side list.
   gmap(key, company, title, line, opts) returns the section. key is the page it sits on; its filter and chosen pin
   live in U.map[key]. On a company page the filter starts on that company. Positions come from js/data/map.js. */
const CON={Golf:'Golf company',Hotel:'Hospitality company',Nursery:'Nursery company',Mines:'Mining company','Real estate':'Real estate company'},CHIP={Golf:'Golf',Hotel:'Hotels',Nursery:'Nurseries',Mines:'Mines','Real estate':'Real estate'};
const GLYPH={golf:'<path d="M5 14V2l7 3-7 3"/>',sport:'<circle cx="8" cy="8" r="5.5"/><path d="M2.6 8h10.8M8 2.5v11"/>',hotel:'<path d="M2 13V4M2 10h12M14 13V8.6C14 7.6 13.3 7 12.5 7H7v3M4.6 8.4h.1"/>',nursery:'<path d="M3 13C3 7 6.5 3 13 3c0 6.5-4 10-10 10zM3 13l5.5-5.5"/>',mine:'<path d="M1.5 13 6 5.5l2.5 4 2-3 4 6.5z"/>',villa:'<path d="M2.5 7.5 8 3l5.5 4.5V13h-11zM6.5 13V9.5h3V13"/>'};
// Every place on the map: k picks the glyph, co the company and colour, h the page that opens it.
const SITES=()=>{const L=[{k:'golf',co:'Golf',...COURSE,h:'#golf',go:'See tee times',m:'18 holes · 192 acres'},
 ...HOTELS.map(x=>({k:'hotel',co:'Hotel',id:x.id,n:x.n,a:x.a,d:x.d,h:'#hotel/'+x.id,go:'See free rooms',m:PMETA.hotel(x)})),
 ...NURS.map(x=>({k:'nursery',co:'Nursery',id:x.id,n:x.n,a:x.a,d:x.d,h:'#nursery/'+x.id,go:'Shop plants',m:PMETA.nursery(x)})),
 ...DEVS.map(x=>({k:'villa',co:'Real estate',id:x.id,n:x.n,a:x.a,d:x.d,h:'#villas/'+x.id,go:'Open the site plan',m:PMETA.villas(x)})),
 ...VENUES.map(x=>({k:'sport',co:'Golf',id:x.id,n:x.n,a:x.a,d:x.d,h:'#sports/'+x.id,go:'Book a court',m:PMETA.sports(x)})),
 {k:'mine',co:'Mines',...MINE,h:'#mines',go:'Price materials',m:Object.keys(MATS).length+' materials, priced with haulage'}];
 const seen={};return L.map(s=>{s.key=s.k+'-'+s.id;if(s.x!=null)return s;const z=ZONES[s.a],i=seen[s.a]=(seen[s.a]??-1)+1,f=FAN[i%FAN.length];return{...s,x:(z?z.x:500)+f[0],y:(z?z.y:300)+f[1]}})};
// The drawing: foothills, river, fields, golf estate, roads, towns and labels. Built once.
let MAPART='';
const mapArt=()=>MAPART||(MAPART=(()=>{const zl=Object.entries(ZONES).map(([a,z])=>{const n=SITES().filter(s=>s.a===a).length,dy=Math.max(...FAN.slice(0,Math.max(1,n)).map(f=>f[1]));return`<text class="gm-z" x="${z.x}" y="${z.y+dy+26}">${z.l}</text>`}).join('');
return`<svg class="gm-art" viewBox="0 0 1000 600" aria-hidden="true"><rect width="1000" height="600" fill="#e9ebd8"/>
<g fill="#dfe4c6" stroke="#d1d8b4">${[[30,190,96,52,-6],[140,222,70,60,-6],[48,290,118,50,-4],[60,370,90,56,-4],[840,262,86,52,8],[930,236,60,74,8],[860,340,110,58,6],[730,560,80,40,-4],[600,540,90,46,-2]].map(([x,y,w,h,r])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" transform="rotate(${r} ${x+w/2} ${y+h/2})"/>`).join('')}</g>
<path d="M0 0H1000V200C960 196 930 170 880 176S800 150 750 156 670 128 620 132 540 108 490 112 410 92 360 96 280 78 230 84 150 70 100 76 30 66 0 70Z" fill="#c5d0ac"/>
<path d="M0 0H1000V130C950 136 920 110 870 116S790 92 740 98 660 74 610 78 530 56 480 60 400 42 350 46 270 32 220 36 140 24 90 30 25 22 0 26Z" fill="#adbd92"/>
<path d="M0 0H1000V64C960 70 930 50 880 54S800 36 750 40 670 22 620 26 540 12 490 16 410 4 360 8 280 0 230 4 150 0 100 4 30 0 0 2Z" fill="#93a67b"/>
<g fill="#97ab7d">${[[60,52,9],[74,58,7],[300,70,8],[316,64,6],[430,84,9],[446,90,7],[560,96,8],[690,112,9],[706,118,7],[900,140,9],[916,132,7],[960,160,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
<text class="gm-ridge" x="560" y="58">Gelephu foothills</text>
<path d="M478 262C500 222 560 206 630 210S748 236 760 290 748 392 690 420 560 436 512 410 456 300 478 262Z" fill="#d6e5bb" stroke="#c6a35a" stroke-width="2" stroke-dasharray="7 6"/>
<g fill="#bcd79f">${[[548,258,-18],[690,250,14],[728,326,72],[536,352,-30],[634,406,6]].map(([x,y,r])=>`<rect x="-58" y="-12" width="116" height="24" rx="12" transform="translate(${x} ${y}) rotate(${r})"/>`).join('')}</g>
<g fill="#9fcb84">${[[598,242],[742,262],[732,372],[500,370],[684,410]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
<ellipse cx="716" cy="392" rx="24" ry="11" fill="#9cc3d3"/><ellipse cx="574" cy="298" rx="9" ry="5" fill="#efe3c0"/><ellipse cx="664" cy="276" rx="8" ry="4" fill="#efe3c0"/>
<path d="M118 0C140 50 160 90 190 130S250 210 280 260 300 330 320 380 370 470 400 520 430 580 440 600" fill="none" stroke="#dcd8c3" stroke-width="40" stroke-linecap="round"/>
<path d="M118 0C140 50 160 90 190 130S250 210 280 260 300 330 320 380 370 470 400 520 430 580 440 600" fill="none" stroke="#8db6c9" stroke-width="14"/>
<path d="M118 0C140 50 160 90 190 130S250 210 280 260 300 330 320 380 370 470 400 520 430 580 440 600" fill="none" stroke="#b6d3df" stroke-width="3" stroke-dasharray="16 30"/>
<text class="gm-river" x="262" y="196" transform="rotate(56 262 196)">River</text>
<g fill="none" stroke-linecap="round">${['M0 512C70 508 120 500 170 502S300 512 390 500 500 484 560 486 700 492 790 500 920 520 1000 514','M602 487C604 462 606 440 608 418','M692 300C730 262 768 232 798 204','M452 494C430 440 396 390 362 334'].map(d=>`<path d="${d}" stroke="#cdc5a9" stroke-width="12"/><path d="${d}" stroke="#fbfaf5" stroke-width="8"/>`).join('')}<path d="M300 268C270 220 232 180 200 150" stroke="#b39a6e" stroke-width="3" stroke-dasharray="6 6"/></g>
<path d="M376 490h30v20h-30z" fill="#cdc5a9"/>
<g fill="#d8d2c1" stroke="#c6bea8">${[[104,470,22,16],[132,464,18,22],[156,472,26,14],[188,478,18,18],[96,496,14,14],[118,522,20,18],[144,524,28,14],[178,518,18,20],[510,446,18,14],[534,440,22,12],[562,448,16,16],[582,500,18,14],[500,508,16,14]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1"/>`).join('')}</g>
<text class="gm-l" x="150" y="568">Gelephu town</text><text class="gm-s" x="58" y="492">← To Sarpang</text>
<g transform="rotate(-6 880 548)"><rect x="790" y="540" width="180" height="16" rx="2" fill="#c4c0b2"/><path d="M800 548h160" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/></g><text class="gm-l" x="880" y="590">Gelephu airport</text>
<g transform="translate(956 266)"><circle r="18" fill="#ffffffb3" stroke="#cbc4b4"/><path d="M0-12 5 3H-5z" fill="#1e4331"/><path d="M0 12-5 3H5z" fill="#cbc4b4"/><text class="gm-s" y="-24">N</text></g>
${zl}<text class="gm-z" x="${MINE.x}" y="${MINE.y+26}">${MINE.l}</text></svg>`})());
function gmap(key,co='All',title='Five companies across GMC',line='',o={}){const m=U.map[key]??={co,pick:null},all=SITES(),L=all.filter(s=>m.co==='All'||s.co===m.co),p=L.find(s=>s.key===m.pick),n=c=>all.filter(s=>c==='All'||s.co===c).length;
 const here=p&&(p.h===location.hash||p.h==='#'+route),cta=!p?'':here?`<button class="btn s o" data-a="to" data-v="#v">You are here · back to the top</button>`:`<a class="btn s" href="${p.h}">${p.go} ${ARR}</a>`;
 return`<section class="band w gm"${o.sand?' style="background:var(--sand)"':o.pt0?' style="padding-top:0"':''}><div class="in stack0"><div class="head" style="margin:0"><div class="stack0" style="gap:12px"><span class="kick">Where to find us</span><h2>${title}</h2>${line?`<p class="muted" style="max-width:58ch">${line}</p>`:''}</div>${tag('prop','Concept map, sample locations')}</div>
<div class="seg gm-f" role="group" aria-label="Show places of">${['All',...Object.keys(CO)].map(c=>`<button data-a="mco" data-k="${key}" data-v="${c}" ${press(m.co===c)}>${c==='All'?'All companies':`<i style="--c:${CO[c]}"></i>${CHIP[c]}`} <small>${n(c)}</small></button>`).join('')}</div>
<div class="gm-grid"><div class="card gm-card"><div class="gmap"><div class="gm-in">${mapArt()}${L.map(s=>`<button class="mpin" id="gp-${s.key}" data-a="pin" data-k="${key}" data-v="${s.key}" ${press(s===p)} style="left:${s.x/10}%;top:${s.y/6}%;--c:${CO[s.co]}${s.co==='Hotel'?';--g:#2b2008':''}" aria-label="${esc(s.n)}, ${CON[s.co].toLowerCase()}"><svg viewBox="0 0 16 16" aria-hidden="true">${GLYPH[s.k]}</svg><b aria-hidden="true">${esc(s.n)}</b></button>`).join('')}</div></div><p class="sm muted">A drawn concept map, not to scale. Every place and position is a sample until the club confirms it.</p></div>
<div class="card gm-side"><div class="gm-d">${p?`<span class="gm-co"><i style="--c:${CO[p.co]}"></i>${CON[p.co]}${p.k==='sport'?' · sports venue':''}</span><h3>${esc(p.n)}</h3><span class="sm muted">${esc(p.a)}</span><p class="sm">${esc(p.d)}</p><span class="sm"><b>${p.m}</b></span>${cta}`:`<h3>${Cap(W(L.length))} place${L.length===1?'':'s'}</h3><p class="sm muted">Choose a pin or a name to see what is there and open it.</p>`}</div>
<ul class="gm-list">${L.map(s=>`<li><button id="gl-${s.key}" data-a="pin" data-k="${key}" data-v="${s.key}" ${press(s===p)}><i style="--c:${CO[s.co]}"></i><span><b>${esc(s.n)}</b><small>${esc(s.a)}</small></span></button></li>`).join('')}</ul></div></div></div></section>`}
