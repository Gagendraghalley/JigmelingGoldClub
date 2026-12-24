/* Simulated availability shared by booking pages and the dashboard. */
/* ---------- availability, shared by booking pages and dashboard ---------- */
const teeTaken=(d,t)=>{const r=rnd(d+t);let b=r<.42?0:r<.55?1:r<.76?2:r<.84?3:4;live().forEach(x=>{if(x.type==='Tee time'&&x.date===d&&x.meta.time===t)b+=x.meta.players});return Math.min(4,b)};
const roomBusy=(hid,n,d)=>rnd((hid==='fairway'?'':hid)+n+'r'+Math.floor((dn(d)+n)/3))<.46||live().some(x=>x.type==='Room stay'&&(x.meta.hotel||'fairway')===hid&&x.meta.room===n&&d>=x.date&&d<x.meta.out);
const nights=()=>Math.max(0,dn(U.hotel.out)-dn(U.hotel.in));
const roomFree=n=>{const id=cur('hotel').id;for(let i=0;i<Math.min(nights(),60);i++)if(roomBusy(id,n,day(i,U.hotel.in)))return false;return true};
const occ=(h,d)=>h.rooms.filter(r=>roomBusy(h.id,r.n,d)).length;
const courtBusy=(vid,k,d,h)=>rnd((vid==='club'?'':vid)+k+d+h)<.34||live().some(x=>x.type==='Court time'&&(x.meta.venue||'club')===vid&&x.meta.k===k&&x.date===d&&x.meta.h===h);
const stock=(nid,p)=>Math.max(0,p.s-live().reduce((a,r)=>a+((r.meta?.nursery||'jig')===nid&&r.meta?.items?.[p.id]||0),0));
