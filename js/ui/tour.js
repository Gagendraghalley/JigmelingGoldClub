/* Room walkthrough: clicking any window in the hotel picker opens this dialog. A sample "video" plays the room's scenes
   (TOUR and the hotel's window view in js/data/hotels.js) as slow pans with cross-fades, with play/pause, a scene bar,
   a timer and a strip of photos. It is made from concept images and stock photos, not footage of the hotels.
   With reduced motion it does not play by itself, does not pan, and changes scene without fading. */
const roomOk=r=>nights()>0&&RT[r.t].cap>=U.hotel.guests&&roomFree(r.n);
const IC_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',IC_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',IC_REPLAY='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5V9H9"/></svg>';
function roomTour(H,r,ok){const R=RT[r.t],h=U.hotel,sc=tourOf(H,r),n=nights(),why=!n?'Choose a check-out date after check-in to see whether it is free.':R.cap<h.guests?`It sleeps up to ${R.cap}, and your group is ${h.guests}.`:'It is taken on at least one night of your stay.';
show(`<div class="stack0" style="gap:6px;padding-right:40px"><span class="kick">${esc(H.n)}</span><h2>Room ${r.n}</h2><p class="muted">${r.t} · floor ${r.f} · about ${R.m} m²</p></div>
<div class="tour" id="tour"><div class="tv" data-a="tplay" role="img" aria-label="Sample walkthrough of room ${r.n}">${sc.map(s=>`<img class="tv-s" src="${IMG[s[0]]}" alt="">`).join('')}<span class="tv-tag">Sample walkthrough</span><span class="tv-big" aria-hidden="true">${IC_PLAY}</span><p class="tv-cap"></p></div>
<div class="tv-bar"><button class="tv-play" data-a="tplay"></button><div class="tv-segs">${sc.map((s,k)=>`<button class="tv-seg" data-a="tgo" data-v="${k}" aria-label="Scene ${k+1}: ${esc(s[1])}"><i></i></button>`).join('')}</div><span class="tv-time"></span></div></div>
<div class="tv-th" role="group" aria-label="Photos of room ${r.n}" style="--n:${sc.length}">${sc.map((s,k)=>`<button data-a="tgo" data-v="${k}" data-stop="1" aria-label="Photo ${k+1}: ${esc(s[1])}"><img src="${IMG[s[0]]}" alt="" style="object-position:${s[3][1]}% ${s[3][2]}%"></button>`).join('')}</div>
${rows([['Bed and outlook',R.d],['Sleeps',`Up to ${R.cap} guest${R.cap>1?'s':''}`],['Sample rate',`${nu(rate(H,r.t))} a night`]])}
${ok?`<p><b>Free for your stay</b>, ${nice(h.in)} to ${nice(h.out)}. Room ${r.n} is now your room.</p><div class="tags"><button class="btn" data-a="tkeep">Continue with room ${r.n}</button><button class="btn o" data-a="close">Keep looking</button></div>`:`<p><b>Not free for your stay.</b> ${why}</p><div class="tags"><button class="btn o" data-a="close">Choose another window</button></div>`}
<p class="sm muted">A sample walkthrough made from concept images and stock photos. It does not show the proposed hotel.</p>`);
Tour.start(sc)}
/* ---------- player: t runs from 0 to scenes × SD seconds; scene k fades in over the XF seconds before k × SD ---------- */
const Tour=(()=>{const SD=4.6,XF=.9,RM=matchMedia('(prefers-reduced-motion: reduce)');let el=null,sc=[],t=0,on=false,raf=0,last=0,ci=-1,st='';
const cl=p=>Math.min(1,Math.max(0,p)),ease=p=>.5-Math.cos(Math.PI*p)/2,mmss=s=>`${Math.floor(s/60)}:${pad(Math.floor(s%60))}`,end=()=>sc.length*SD;
function draw(){if(!el)return;const T=end(),rm=RM.matches,i=Math.max(0,Math.min(sc.length-1,Math.floor(t/SD)));
 $$('.tv-s',el).forEach((im,k)=>{const a=k?k*SD-XF:0,p=ease(cl((t-a)/(SD+(k?XF:0)))),f=sc[k][2],g=sc[k][3];im.style.opacity=k?(rm?+(t>=k*SD):cl((t-a)/XF)):1;if(rm){im.style.transform='none';return}im.style.transformOrigin=`${f[1]+(g[1]-f[1])*p}% ${f[2]+(g[2]-f[2])*p}%`;im.style.transform=`scale(${f[0]+(g[0]-f[0])*p})`});
 $$('.tv-seg i',el).forEach((b,k)=>b.style.width=cl((t-k*SD)/SD)*100+'%');
 if(i!==ci){ci=i;const c=$('.tv-cap',el);c.textContent=`${i+1} / ${sc.length} · ${sc[i][1]}`;if(!rm)c.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});$$('#dc .tv-seg,#dc .tv-th button').forEach(b=>+b.dataset.v===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
 $('.tv-time',el).textContent=`${mmss(t)} / ${mmss(T)}`;
 const s=on?'pause':t>=T-.01?'replay':'play';if(s!==st){st=s;const b=$('.tv-play',el);b.innerHTML={play:IC_PLAY,pause:IC_PAUSE,replay:IC_REPLAY}[s];b.setAttribute('aria-label',{play:'Play walkthrough',pause:'Pause walkthrough',replay:'Play walkthrough again'}[s]);el.classList.toggle('playing',on)}}
// The first frame's timestamp can be a little earlier than performance.now() at play(), so the step is never negative.
function tick(now){if(!on)return;if(!el?.isConnected||!dlg.open){on=false;return}t=Math.min(end(),t+Math.max(0,Math.min(.1,(now-last)/1e3)));last=now;if(t>=end())on=false;draw();if(on)raf=requestAnimationFrame(tick)}
function play(){if(t>=end()-.01)t=0;on=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);draw()}
function pause(){on=false;cancelAnimationFrame(raf);draw()}
// A photo shows its scene's final framing, just before the next scene starts to fade in.
return{start(s){cancelAnimationFrame(raf);el=$('#tour');sc=s;t=0;on=false;ci=-1;st='';draw();if(!RM.matches)play()},toggle(){on?pause():play()},go(i,still){i=Math.min(Math.max(0,i),sc.length-1);if(still){t=i*SD+SD-XF-.01;pause()}else{t=i*SD;play()}}}})();
