/* User actions: state setter, data-a click handlers, and form input/change/submit events. */
/* ---------- actions ---------- */
const setp=(p,v)=>{const k=p.split('.');if(k[1]==='p'&&PGU[k[0]]){pickP(PGU[k[0]],v);return}if(k[0]==='load'){U.mines.load[k[1]]=v;return}if(p==='mines.add'){if(MATS[v])U.mines.load[v]=50;return}
 if(['golf.cart','golf.caddie','golf.clubs'].includes(p)){U.golf[k[1]]=v===true||v==='1';return}
 if(p==='hotel.type'){U.hotel.room=null;U.hotel.none=!v;if(!v)return;const r=cur('hotel').rooms.find(r=>r.t===v&&RT[r.t].cap>=U.hotel.guests&&roomFree(r.n));if(r&&nights())U.hotel.room=r.n;else toast(`No ${v.toLowerCase()} room is free for these dates and guests.`);return}if(p==='mines.first'){const q=Object.values(U.mines.load)[0]||60;U.mines.load={[v]:q};return}if(p==='mines.firstq'){U.mines.load={[Object.keys(U.mines.load)[0]||'agg']:v};return}
 if(k.length===1)U[p]=v;else U[k[0]][k[1]]=v;
 if(p==='golf.date'){U.golf.time=null}if(p==='golf.hole'){U.golf.hole=+v;U.golf.shot=null}if(['golf.players','golf.holes','hotel.guests','mines.truck','ex.per','villa.max'].includes(p))U[k[0]][k[1]]=+v;if(p==='sport.k'||p==='sport.date')U.sport.h=null;if(p==='sport.k')U.sport.n=2;if(p==='villa.night')U.villa.night=!!v;
 if(p==='golf.players'&&U.golf.time&&4-teeTaken(U.golf.date,U.golf.time)<U.golf.players){U.golf.time=null;toast('That time is too full for the group. Choose another.')}
 if(p==='hotel.in'&&v&&U.hotel.out<=v)U.hotel.out=day(1,v);if(p==='mines.to'){const d=DEST.find(x=>x[0]===v);if(d)U.mines.km=d[1]}
 if(p.startsWith('villa.')&&['type','max'].includes(k[1])){const v2=U.villa,D=cur('villas'),c=D.plots.find(q=>q.id===v2.plot)||D.plots[0],m=q=>(v2.type==='any'||q.t===v2.type)&&D.vt[q.t].p<=v2.max*1e6;if(!m(c)){const f=D.plots.find(q=>m(q)&&!held(q,D));if(f)v2.plot=f.id}}
 if(['villa.dep','villa.yrs','villa.rate'].includes(p)){const[lo,hi]={dep:[0,100],yrs:[1,30],rate:[0,30]}[k[1]];U.villa[k[1]]=Math.min(hi,Math.max(lo,+v||0))}};
const rec=ref=>S.recs.find(r=>r.ref===ref);
const toSum=()=>{if(innerWidth<=960)$('.sum')?.scrollIntoView({behavior:'smooth',block:'center'})};
const A={
 set:(e,d)=>{setp(d.p2,d.v);if(!e.closest('a')){refresh();Motion.swap(d.p2);if(['golf.time','sport.h'].includes(d.p2))toSum()}},
 menu:()=>menu(!$('#nav').classList.contains('open')),close:()=>dlg.close(),cart:()=>{menu(false);cartView()},to:(e,d)=>$(d.v)?.scrollIntoView({behavior:'smooth'}),
 bookshop:()=>{menu(false);show(`<h2 style="padding-right:36px">Book &amp; shop</h2><p class="muted">Choose what to book, order or price. Everything is simulated: no payment is taken.</p><nav class="bs" aria-label="Book and shop">${[['golf','Book a tee time','Golf · tee times every fifteen minutes'],['hotel','Reserve a room',`Hotels · ${W(HOTELS.length)} proposed hotels`],['sports','Book a court or lane',`Sports · ${W(VENUES.length)} proposed venues`],['nursery','Shop plants','Nurseries · retail and wholesale'],['mines','Price materials','Mines · delivered quotation'],['hire','Request a service quote','Services · machinery, landscaping and events'],['villas','Visit a villa plot','Real estate · concept site plans']].map(([h,t,s])=>`<a href="#${h}" data-a="close"><b>${t}</b><span class="sm muted">${s}</span>${ARR}</a>`).join('')}</nav>`)},
 enq:(e,d)=>book(d.co,'Enquiry',d.v,{site:d.site,date:day(0),total:0,lines:[['Enquiry',d.v],...(d.site?[['Property',d.site]]:[]),['Reply','The team replies within two working days (simulated)']]}),
 svc:(e,d)=>{const[k,o]=d.v.split(':');U.hire.kind=k;U.hire[{machine:'m',land:'land',other:'other'}[k]]=o;refresh();$('#quote')?.scrollIntoView({behavior:'smooth',block:'start'})},
 sport:(e,d)=>{pickP('sports','club');U.sport.k=d.v;U.sport.h=null;location.hash='#sports/club'},
 search:()=>{menu(false);U.find='';show(`<h2>Search</h2><label>Pages, properties, plants, rooms, materials and machines<input id="find" data-m="find" type="search" autocomplete="off"></label>${part('found')}`);$('#find').focus()},
 players:(e,d)=>{U.golf.players=Math.min(4,Math.max(1,U.golf.players+ +d.d));if(U.golf.time&&4-teeTaken(U.golf.date,U.golf.time)<U.golf.players){U.golf.time=null;toast('That time is too full for the group. Choose another.')}refresh()},
 splayers:(e,d)=>{U.sport.n=Math.min(SPORT[U.sport.k].c,Math.max(1,U.sport.n+ +d.d));refresh()},
 shot:(e,d,ev)=>{const s=e.closest('svg'),p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(s.getScreenCTM().inverse());U.golf.shot=[p.x,p.y];refresh()},unshot:()=>{U.golf.shot=null;refresh()},
 bookGolf:()=>{const g=U.golf,c=golfCalc();if(!g.time||4-teeTaken(g.date,g.time)<g.players)return toast('That time just filled. Choose another.');const t=g.time;g.time=null;book('Golf','Tee time',`${g.holes} holes, ${g.players} player${g.players>1?'s':''} at ${t}`,{date:g.date,total:c.t,lines:[['Tee time',t],...c.l],meta:{time:t,players:g.players}})},
 // A window opens the room's walkthrough; a free room is also selected (js/ui/tour.js)
 room:(e,d)=>{const H=cur('hotel'),r=H.rooms.find(x=>x.n===+d.v);if(!r)return;const ok=roomOk(r);if(ok){U.hotel.room=r.n;U.hotel.none=false;refresh();Motion.swap('room')}roomTour(H,r,ok)},
 tplay:()=>Tour.toggle(),tgo:(e,d)=>Tour.go(+d.v,!!d.stop),tkeep:()=>{dlg.close();$('.sum')?.scrollIntoView({behavior:'smooth',block:'center'})},
 // Estate map (js/ui/map.js): d.k is the page the map sits on
 mco:(e,d)=>{const m=U.map[d.k];if(!m)return;m.co=d.v;const s=SITES().find(x=>x.key===m.pick);if(s&&d.v!=='All'&&s.co!==d.v)m.pick=null;refresh();Motion.swap('map')},
 pin:(e,d)=>{const m=U.map[d.k];if(!m)return;m.pick=m.pick===d.v?null:d.v;refresh();Motion.swap('pin')},type:(e,d)=>{U.hotel.none=false;const r=cur('hotel').rooms.find(r=>r.t===d.v&&RT[r.t].cap>=U.hotel.guests&&roomFree(r.n));if(r){U.hotel.room=r.n;refresh();Motion.swap('type');toSum();toast('Room '+r.n+' selected')}},
 bookRoom:()=>{const h=U.hotel,H=cur('hotel'),c=hotelCalc();if(!c||!nights()||!roomFree(h.room))return toast('Choose a free room and valid dates.');const n=h.room;h.room=null;book('Hotel','Room stay',`Room ${n}, ${c.r.t}`,{site:H.n,date:h.in,total:c.t,lines:[['Check out',nice(h.out)],['Guests',h.guests],...c.l],meta:{hotel:H.id,room:n,out:h.out}})},
 bookCourt:()=>{const s=U.sport,V=cur('sports'),f=SPORT[s.k],h=+s.h,st=sst(V,s.k);if(s.h==null)return;s.h=null;book('Golf','Court time',`${f.n}, ${pad(h)}:00`,{site:V.n,date:s.date,total:f.fee,lines:[['Players',s.n],[st==='pend'?'Approval pending':'Proposed facility','Preview only'],[`One ${f.u}, one hour`,nu(f.fee)]],meta:{venue:V.id,k:s.k,h}})},
 add:(e,d)=>{const[n,id]=d.v.split(':'),p=INV[n].find(x=>x.id===id);S.cart[d.v]=Math.min(stock(n,p),U.shop.mode==='wholesale'?10:1);save();refresh();toast(p.n+' added to your bag')},
 qty:(e,d)=>{const[n,id]=d.v.split(':'),p=INV[n].find(x=>x.id===id),q=Math.min(stock(n,p),(S.cart[d.v]||0)+d.d*(U.shop.mode==='wholesale'?10:1));if(q>0)S.cart[d.v]=q;else delete S.cart[d.v];save();refresh();if(dlg.open)cartView()},
 checkout:(e,d)=>{const N=NURS.find(x=>x.id===d.v)||cur('nursery'),c=cartCalc(N.id);if(!c.q)return;const items=Object.fromEntries(c.it.map(x=>[x.p.id,x.q])),w=U.shop.mode==='wholesale';c.it.forEach(x=>delete S.cart[ck(N.id,x.p.id)]);book('Nursery',w?'Wholesale order':'Plant order',c.it.length===1?`${c.q} ${c.it[0].p.n.toLowerCase()}`:`${c.q} plants, ${c.it.length} kinds`,{site:N.n,date:day(2),total:c.t,lines:c.l,meta:{nursery:N.id,items}})},
 mat:(e,d)=>{const l=U.mines.load;if(d.v in l)delete l[d.v];else{l[d.v]=50;if(e.closest('.mats'))toast(MATS[d.v].n+' added to your quotation')}refresh()},
 quote:()=>{const c=minesCalc();if(!c.q)return;book('Mines','Quotation',c.it.filter(x=>x.q).map(x=>`${x.m.n} ${x.q} t`).join(', '),{date:day(3),total:c.t,lines:[...c.it.filter(x=>x.q).map(x=>[`${x.m.n}, ${x.q} t`,nu(x.q*x.m.p)]),[`Haulage, ${c.km} km, ${c.trips} trips`,nu(c.tr)]]})},
 plot:(e,d)=>{U.villa.plot=+d.v;refresh();Motion.swap('plot')},prop:(e,d)=>{pickP(d.p2,d.v);try{history.replaceState(null,'','#'+d.p2+'/'+d.v)}catch{}refresh();Motion.swap('prop')},
 bookVilla:()=>{const v=U.villa,D=cur('villas'),p=D.plots.find(x=>x.id===v.plot)||D.plots[0],t=D.vt[p.t];if(held(p,D))return;if(!v.visit)return toast('Choose a visit date.');book('Real estate','Villa visit',`Plot ${p.id}, ${t.n}`,{site:D.n,date:v.visit,total:0,lines:[['Concept price, not charged',nu(t.p)],['Site visit','Free']],meta:{dev:D.id,plot:p.id}})},
 bookHire:()=>{const h=U.hire,c=hireCalc();if(!h.loc.trim()){toast('Enter the site location first.');$('#hire-loc')?.focus();return}if(!h.date)return toast('Choose a start date.');book(c.co,'Service request',c.n,{date:h.date,total:c.t,lines:[['Location',h.loc],...c.l]})},
 view:(e,d)=>receipt(rec(d.v)),cancel:(e,d)=>{rec(d.v).status='Cancelled';save();refresh();toast('Cancelled. The place is free again.')},
 adv:(e,d)=>{const r=rec(d.v);r.status=r.status==='Received'?'Confirmed':'Completed';save();refresh();toast(r.title+': '+r.status.toLowerCase())},
 reset:()=>{S=fresh();U=freshU();save();refresh();toast('Demo reset')}
};
document.addEventListener('click',ev=>{const e=ev.target.closest('[data-a]');if(e&&!e.disabled)A[e.dataset.a]?.(e,e.dataset,ev);else if(ev.target===dlg)dlg.close()});
document.addEventListener('keydown',ev=>{const e=ev.target.closest?.('.plot');if(e&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();A.plot(e,e.dataset)}});
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.dataset.f==='profile'){const f=new FormData(ev.target);S.user={name:f.get('name'),email:f.get('email'),phone:f.get('phone')};save();refresh();toast('Profile saved')}});
const typed=e=>/number|text|search|range/.test(e.type);
document.addEventListener('input',ev=>{const e=ev.target,m=e.dataset.m;if(!m||!typed(e))return;setp(m,e.value);if(e.dataset.r||e.dataset.c)return refresh();const t=Motion.totals();$$('[data-p]').forEach(p=>{if(!p.contains(e))p.innerHTML=parts[p.dataset.p]()});Motion.roll(t)});
document.addEventListener('change',ev=>{const e=ev.target,m=e.dataset.m;if(!m||typed(e))return;if(e.type==='date'&&(!e.value||(e.min&&e.value<e.min)))return;setp(m,e.type==='checkbox'?e.checked:e.value);refresh();Motion.swap(m);if(dlg.open&&m==='shop.del')cartView()});
