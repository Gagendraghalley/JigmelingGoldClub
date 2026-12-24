/* Weather: live forecast from Open-Meteo with a demonstration fallback. */
/* ---------- weather ---------- */
let WX=null;
const demoWx=()=>{const out=[];for(let i=0;i<7;i++){const d=day(i),[h,l]=WXM[+d.slice(5,7)-1],r=rnd('wx'+d),wet=+d.slice(5,7)>=6&&+d.slice(5,7)<=9;out.push({d,hi:h+Math.round(r*3-1.5),lo:l+Math.round(rnd('l'+d)*3-1.5),rain:Math.round(wet?40+r*50:r*18),wind:Math.round(5+rnd('w'+d)*9)})}return{live:false,now:out[0].hi-2,days:out}};
const sky=r=>r>60?'Rain likely':r>30?'Showers possible':r>12?'Partly cloudy':'Clear';
const play=x=>x.rain>60?'Poor for golf':x.rain>30?'Playable, pack a jacket':x.hi>32?'Best before 10:00':'Good golf weather';
const wxTag=()=>WX.live?tag('live','Live, Open-Meteo'):tag('price','Demonstration weather');
async function loadWx(){const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=26.90&longitude=90.45&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FThimphu',{signal:c.signal});const j=await r.json(),q=j.daily;const n={live:true,now:Math.round(+j.current.temperature_2m),days:q.time.map((d,i)=>({d:String(d).slice(0,10),hi:Math.round(+q.temperature_2m_max[i]),lo:Math.round(+q.temperature_2m_min[i]),rain:Math.round(+q.precipitation_probability_max[i]||0),wind:Math.round(+q.wind_speed_10m_max[i]||0)}))};if(isFinite(n.now)&&n.days.length){WX=n;Motion.idle(refresh)}}catch{}finally{clearTimeout(t)}}
