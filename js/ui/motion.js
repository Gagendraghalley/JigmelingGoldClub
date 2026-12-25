/* Motion: brand intro, page entrances and scroll reveals, count-ups, rolling totals, filter swaps,
   header reading progress and hero parallax. Styles are in css/components/motion.css.

   The views are re-rendered whole on most clicks and inputs (refresh() in js/app/router.js), so nothing
   here relies on CSS that would replay on every render. Instead:
   - enter()  runs once per page visit. It marks blocks data-rv="0" (hidden) and reveals each one,
              data-rv="1", as it scrolls into view, then removes the mark.
   - snap() / restore() wrap refresh(): blocks still waiting keep waiting in the new render, and totals
              that changed roll from the old figure to the new one.
   - swap()   gives a light entrance to what a filter, tab or choice just replaced.
   With reduced motion every function returns at once and the page renders as it always did. */
const Motion=(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)'),off=()=>RM.matches,EO='cubic-bezier(.16,1,.3,1)',root=document.documentElement;
// Containers whose children reveal one by one; any other element reveals as one block.
const BOX='.in:not(.figs),.grid,.hgrid,.hcopy,.igrid,.kpi,.head,.stack0:not(.card):not([data-p])';
// Figures that count up, and totals that roll when they change.
const CU='.figs b,.kpi b',TOT='.est b,[data-p] .rows b,.kpi b';
let io=null,list=[],busy=0,open=false;

/* ---------- brand intro: shown on every page load; index.html <head> adds .ni to skip it with reduced motion ---------- */
const intro=$('#splash');
const gate=new Promise(res=>{
 if(!intro||root.classList.contains('ni')||off()){intro?.remove();return res()}
 let done=0;const go=()=>{if(!done){done=1;res()}},t=setTimeout(go,1450);
 const skip=()=>{if(!intro.isConnected||intro.classList.contains('skip'))return;intro.classList.add('skip');clearTimeout(t);setTimeout(go,120)};
 intro.addEventListener('click',skip);addEventListener('keydown',skip,{once:true});
 intro.addEventListener('animationend',e=>{if(e.target===intro)intro.remove()});setTimeout(()=>intro.remove(),4500)});
gate.then(()=>open=true);
const whenOpen=f=>open?f():gate.then(f);

/* ---------- numbers ---------- */
const num=s=>{const m=/\d[\d,]*(\.\d+)?/.exec(s);return m&&{s,m,v:parseFloat(m[0].replace(/,/g,'')),dec:(m[1]||'.').length-1,com:m[0].includes(',')}};
const fmt=(n,v)=>n.s.slice(0,n.m.index)+(n.com?v.toLocaleString('en-US',{minimumFractionDigits:n.dec,maximumFractionDigits:n.dec}):v.toFixed(n.dec))+n.s.slice(n.m.index+n.m[0].length);
// Tween an element's text from one value to another; the final text is always the exact original.
function tween(e,n,from,ms,wait=0){const t0=performance.now()+wait;const f=now=>{if(!e.isConnected)return;const k=Math.min(1,Math.max(0,(now-t0)/ms)),q=k===1?1:1-2**(-10*k);e.textContent=k===1?n.s:fmt(n,from+(n.v-from)*q);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- reveal ---------- */
function collect(el,out=[],top=true){for(const c of el.children){if(c.matches('script,template,dialog')||!c.getClientRects().length)continue;if(top||c.matches(BOX))collect(c,out,false);else out.push(c)}return out}
function split(h){const ws=h.textContent.trim().split(/\s+/);h.textContent='';ws.forEach((w,i)=>{const s=document.createElement('span');s.className='wd';s.style.setProperty('--wi',i);s.textContent=w;h.append(s,i<ws.length-1?' ':'')});h.classList.add('wsplit');h.dataset.n=ws.length}
function watch(img){if(img.complete||img.dataset.ld!=null)return;img.dataset.ld='';const ok=()=>delete img.dataset.ld;img.addEventListener('load',ok,{once:true});img.addEventListener('error',ok,{once:true})}
function prep(el){
 el.dataset.rv='0';
 if(el.matches('h1')&&!el.children.length)split(el);
 el.querySelectorAll('.bar i').forEach((b,i)=>b.style.setProperty('--bi',Math.min(i,14)));
 [el,...el.querySelectorAll('b')].filter(b=>b.matches(CU)).forEach(b=>{const n=num(b.textContent);if(n){b.dataset.cu=b.textContent;b.textContent=fmt(n,0)}});
 el.querySelectorAll('img').forEach(watch)}
function reveal(el,ms){
 el.style.setProperty('--rd',ms+'ms');el.dataset.rv='1';
 el.querySelectorAll('[data-cu]').forEach((b,i)=>{const n=num(b.dataset.cu);delete b.dataset.cu;tween(b,n,0,1700,ms+250+i*110)});
 const c=el.querySelector('#chart');if(c)grow(c,ms);
 const hold=ms+2600+(+el.dataset.n||0)*60;busy=Math.max(busy,performance.now()+hold);
 setTimeout(()=>{if(el.dataset.rv==='1'){delete el.dataset.rv;el.style.removeProperty('--rd')}},hold)}
function seen(es){
 const S=es.filter(e=>e.isIntersecting).map(e=>e.target).sort((a,b)=>a.compareDocumentPosition(b)&4?-1:1);
 // the home hero photo opens with the title rather than after the whole text column
 S.forEach((el,i)=>{io.unobserve(el);reveal(el,Math.min(i,el.matches('.hpic')?2:10)*70)})}
function observe(L){io??=new IntersectionObserver(seen,{rootMargin:'0px 0px -8% 0px'});L.forEach(e=>{if(e.isConnected&&e.dataset.rv==='0')io.observe(e)})}
function grow(c,ms=0){c.style.setProperty('--cd',ms+'ms');c.classList.add('grow');clearTimeout(c._g);c._g=setTimeout(()=>c.classList.remove('grow'),ms+2500)}

// A new page is in #v: hide its blocks, then reveal them as they come into view.
function enter(first){
 if(off())return;io?.disconnect();io=null;
 list=collect($('#v'));list.forEach(prep);$$('#v img').forEach(watch);
 if(first)$$('footer .ftop>div:first-child>*,footer .fcta,footer .fcols>div,footer .fbot').forEach(prep);
 busy=performance.now()+2600;
 whenOpen(()=>{observe(list);observe($$('footer [data-rv="0"]'));scrolled()})}

// Called by refresh() before and after it re-renders the same page.
function snap(){return off()?null:{rv:list.map(e=>e.isConnected&&e.dataset.rv==='0'),tot:$$(TOT,$('#v')).map(e=>e.textContent)}}
function restore(s){
 if(!s)return;
 if(s.rv.some(Boolean)){io?.disconnect();io=null;
  const L=collect($('#v')),P=L.length===s.rv.length?L.filter((e,i)=>s.rv[i]):[];list=L;
  P.forEach(prep);whenOpen(()=>{observe(P);observe($$('footer [data-rv="0"]'))})}
 roll(s.tot);scrolled()}
function roll(before){
 if(off()||!before)return;const now=$$(TOT,$('#v'));if(now.length!==before.length)return;
 now.forEach((e,i)=>{const a=num(before[i]),b=num(e.textContent);if(a&&b&&a.v!==b.v&&e.dataset.cu==null)tween(e,b,a.v,650)})}
// Run fn once no entrance is playing (used to hold back the weather re-render at start-up).
function idle(fn){const w=()=>{const t=busy-performance.now();if(!off()&&(!open||t>0))setTimeout(w,Math.max(150,t+80));else fn()};w()}

/* ---------- swaps: a light entrance for what a choice just replaced ---------- */
const SW={quick:['#qf>*',45],'golf.part':['.slots .slot',10],'golf.date':['.slots .slot',10],'golf.hole':['.holes svg',0,'fade'],'golf.time':['.slot[aria-pressed=true]',0,'pulse'],
 'sport.k':['.slots .slot',14],'sport.date':['.slots .slot',14],'sport.h':['.slot[aria-pressed=true]',0,'pulse'],
 'shop.cat':['.prod',45],'shop.sort':['.prod',45],'shop.mode':['.prod',45],'hire.kind':['#quote .mach',40],'hire.m':['.mach[aria-pressed=true]',0,'pulse'],'hire.land':['.mach[aria-pressed=true]',0,'pulse'],'hire.other':['.mach[aria-pressed=true]',0,'pulse'],
 acc:['#v tbody tr',35],'villa.night':['.side svg',0,'fade'],plot:['.side>*',50],prop:['.prail~section .in>*',70],room:['.win[aria-pressed=true]',0,'pulse'],type:['.win[aria-pressed=true]',0,'pulse'],
 map:['.mpin',18],pin:['.gm-d>*',45]};
const KF={rise:[{opacity:0,transform:'translate3d(0,12px,0)'},{opacity:1,transform:'none'}],fade:[{opacity:0,transform:'scale(1.015)'},{opacity:1,transform:'none'}],pulse:[{transform:'scale(1)'},{transform:'scale(.92)'},{transform:'scale(1.04)'},{transform:'none'}]};
function swap(p){
 if(off())return;
 if(p==='ex.co'||p==='ex.per'){const c=$('#chart');if(c)grow(c);return}
 if(p==='quick'&&'pseudoElement'in KeyframeEffect.prototype)$('#quick .seg [aria-pressed=true]')?.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:600,easing:EO,pseudoElement:'::after'});
 const s=SW[p];if(!s)return;const[sel,step,k='rise']=s;
 $$(sel,$('#v')).filter(e=>!e.closest('[data-rv="0"]')).forEach((e,i)=>e.animate(KF[k],{duration:k==='pulse'?420:650,delay:Math.min(i,24)*step,easing:k==='pulse'?'ease-out':EO,fill:'backwards'}))}
const pop=e=>{if(!off()&&open)e.animate([{transform:'scale(1)'},{transform:'scale(1.4)'},{transform:'none'}],{duration:520,easing:EO})};

/* ---------- header reading progress and hero parallax ---------- */
let tick=0,ft=0;
function scrolled(){if(tick)return;tick=requestAnimationFrame(()=>{tick=0;const max=root.scrollHeight-innerHeight;$('#top').style.setProperty('--sp',max>0?Math.min(1,scrollY/max).toFixed(4):0);const h=!off()&&scrollY<1200&&$('#hero .pic img');if(h)h.style.setProperty('--py',Math.min(scrollY*.06,22).toFixed(1)+'px');
 // At the very bottom (or on a page too short to scroll) the last blocks can sit inside the strip the
 // observer leaves out at the foot of the screen; reveal whatever is still waiting on screen.
 if(open&&io&&scrollY>=max-4){clearTimeout(ft);ft=setTimeout(flush,220)}})}
function flush(){if(!io)return;$$('#v [data-rv="0"],footer [data-rv="0"]').filter(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}).forEach((el,i)=>{io.unobserve(el);reveal(el,Math.min(i,10)*70)})}
addEventListener('scroll',scrolled,{passive:true});addEventListener('resize',scrolled);

return{enter,snap,restore,idle,swap,pop,totals:()=>off()?null:$$(TOT,$('#v')).map(e=>e.textContent),roll}})();
