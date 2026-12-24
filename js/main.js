/* Global listeners and app start-up (restores saved state, renders the route, loads weather). */
addEventListener('hashchange',()=>go());addEventListener('resize',()=>{chart();hh()});addEventListener('scroll',hdr,{passive:true});
function start(d){try{const s=d?.S||JSON.parse(localStorage.getItem(KEY));if(s?.recs&&s.user&&s.cart)S=s}catch{}for(const k of Object.keys(S.cart))if(!k.includes(':')){S.cart[ck('jig',k)]=(S.cart[ck('jig',k)]||0)+S.cart[k];delete S.cart[k]}$$('#nav .mc').forEach(e=>e.textContent=PG[e.dataset.k].L().length);if(d?.U)U={...U,...d.U};WX=demoWx();hh();document.fonts?.ready.then(hh);go(true);loadWx()}

start();
