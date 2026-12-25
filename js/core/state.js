/* App state: S (saved records and cart, persisted to localStorage) and U (UI selections). */
/* ---------- state ---------- */
const T1=day(1),sample=(co,type,title,o,ago,status)=>({ref:'SAMPLE-'+ago,co,type,title,at:Date.now()-ago*36e5,status,sample:1,...o});
const fresh=()=>({seq:1001,cart:{},user:{name:'Gagen Ghalley',email:'',phone:''},recs:[
 sample('Golf','Tee time','18 holes, 4 players',{date:day(3),total:19000,lines:[['Tee time','07:30'],['Green fees',nu(16000)],['2 golf carts',nu(3000)]],meta:{time:'07:30',players:4}},5,'Confirmed'),
 sample('Nursery','Wholesale order','60 periwinkle',{site:'Jigmeling Nursery',date:day(2),total:10824,lines:[['60 × Periwinkle',nu(13200)],['Wholesale 18%','−'+nu(2376)]],meta:{nursery:'jig',items:{periwinkle:60}}},26,'Received'),
 sample('Mines','Quotation','Gravel, 100 tonnes to Gelephu town',{date:day(4),total:135000,lines:[['Gravel, 100 t',nu(120000)],['Haulage, 10 km',nu(15000)]],meta:{}},50,'Received')]});
let S=fresh();
const freshU=()=>({golf:{date:T1,part:'all',time:null,players:2,holes:18,cart:false,caddie:false,clubs:false,hole:0,shot:null},hotel:{p:'fairway',in:T1,out:day(3),guests:2,room:null,bf:true,car:false},sport:{p:'club',k:'tennis',date:T1,h:null,n:2},shop:{p:'jig',mode:'retail',cat:'All',q:'',sort:'name',del:'Collect at nursery'},mines:{load:{agg:60},km:10,to:'Gelephu town',truck:12},villa:{p:'fairway',plot:11,type:'any',max:50,night:false,dep:30,yrs:15,rate:8.5,visit:day(5)},hire:{kind:'machine',m:'excavator',days:3,qty:1,op:true,fuel:false,land:'garden',area:400,other:'events',on:120,date:day(4),loc:''},acc:'All',ex:{per:12,co:'All'},quick:'golf',map:{}});
let U=freshU();
const KEY='rjgc-demo-1';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const live=()=>S.recs.filter(r=>r.status!=='Cancelled');
