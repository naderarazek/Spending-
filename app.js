{
'use strict';
/* ================= categories and smart grouping ================= */
const GROUPS=[
 {id:'home',name:'Home',color:'#6f9fe0',kw:'home house flat rent mortgage utility utilities cleaning garden repair maintenance council energy water furniture bin bins waste rubbish recycling'},
 {id:'food',name:'Food & drink',color:'#ef8f73',kw:'food eat eating meal drink drinks grocery groceries restaurant snack coffee lunch breakfast dinner takeaway bakery alcohol wine beer pub'},
 {id:'transport',name:'Transport',color:'#eeb54f',kw:'transport travel bike cycling train bus taxi flight flights commute'},
 {id:'car',name:'Car',color:'#b98b5e',kw:'car cars vehicle motor driving fuel petrol diesel parking toll tolls nct garage tyre tyres repair service valet wash licence'},
 {id:'health',name:'Health & body',color:'#4fc39b',kw:'health medical doctor dentist dental gym fitness sport sports training coach club pharmacy therapy physio physiotherapy chiropractor wellbeing haircut hair barber spa beauty climbing yoga swimming'},
 {id:'fun',name:'Fun & leisure',color:'#a89ce8',kw:'fun entertainment hobby hobbies game games gaming movie movies cinema music concert holiday trip vacation streaming books party festival'},
 {id:'shopping',name:'Shopping',color:'#ec8fb3',kw:'shop shopping clothes clothing fashion shoes electronics gadget gadgets gift gifts cosmetics jewellery homeware'},
 {id:'bills',name:'Bills & money',color:'#93a3b5',kw:'bill bills phone mobile insurance bank fee fees tax loan debt interest charity donation'},
 {id:'family',name:'Family & pets',color:'#5ec0d1',kw:'family kids kid child children school childcare pet pets dog cat vet baby toys'},
 {id:'edu',name:'Education',color:'#b5bf4a',kw:'education school college university course exam tuition student study learning lesson tutor'},
 {id:'other',name:'Other',color:'#bdbdbd',kw:''}];
const DEF=[
 ['ins','Home & other insurance','bills','insurance home contents life'],
 ['rent','Rent or mortgage','home','rent mortgage landlord'],['util','Utilities','home','electric electricity gas water energy octopus council electric ireland bord gais airtricity sse flogas'],['bins','Bin collection','home','bin bins waste rubbish recycling skip panda greystar citybin city thorntons barna'],['net','Internet','home','broadband wifi internet virgin eir pure telecom'],
 ['groc','Groceries','food','tesco sainsbury sainsburys aldi lidl asda waitrose morrisons co-op ocado dunnes dunne supervalu supervalue super valu value lidle tescos aldis centra spar londis eurospar mace costcutter supermarket grocer'],['eat','Eating out','food','restaurant pizza burger nandos dinner lunch takeaway deliveroo justeat ubereats sushi kebab'],['cafe','Coffee & snacks','food','coffee costa starbucks pret cafe greggs snack'],
 ['fuel','Fuel','car','petrol diesel fuel shell esso applegreen circle circlek maxol texaco oil emo inver amber topaz statoil'],['pt','Public transport','transport','tfl oyster tube bus train rail trainline metro leap luas dart irish rail dublin bus buseireann'],['taxi','Taxi','transport','uber bolt taxi cab'],
 ['pharm','Pharmacy','health','boots pharmacy superdrug medicine'],['gym','Gym & sport','health','gym puregym fitness yoga swim'],['sport','Sports training','health','training coach club lessons academy classes fees'],['hins','Health insurance','health','health medical insurance vhi laya irish life'],['doc','Doctor & dental','health','doctor dentist clinic optician hospital physio physiotherapy gp'],
 ['ent','Going out','fun','cinema odeon concert ticket theatre bar gig'],['subs','Subscriptions','fun','netflix spotify disney prime youtube icloud subscription playstation_plus ps_plus xbox_live xbox_game_pass game_pass gamepass nintendo_online nintendo_switch_online ea_play'],['game','Games','fun','game games gaming playstation xbox nintendo steam roblox robux fortnite v_bucks vbucks minecraft psn epic_games gamestop console controller'],['hob','Hobbies & books','fun','book books waterstones craft hobby'],
 ['clo','Clothes','shopping','zara primark uniqlo asos clothes shoes jacket'],['elec','Electronics','shopping','currys argos laptop headphones charger electronics'],['gift','Gifts','shopping','gift present birthday flowers'],
 ['phone','Phone','bills','phone mobile o2 vodafone giffgaff three'],['bank','Bank & fees','bills','fee bank interest charge'],
 ['carins','Car insurance','car','car motor insurance axa aviva fbd allianz liberty admiral'],['carsvc','Car service & repairs','car','car service repair repairs garage tyre tyres mechanic parts valet wash'],
 ['nct','NCT test','car','nct'],['rtax','Road tax','car','road motor tax'],['park','Parking & tolls','car','parking toll tolls eflow'],
 ['kids','Childcare','family','nursery childcare creche babysitter childminder montessori'],['pets','Pets','family','vet pet dog cat'],
 ['esch','School fees','edu','school school_fees voluntary_contribution'],['ecol','College and courses','edu','college university tuition course courses exam exams degree udemy coursera ucd dcu'],['ebook','Books and stationery','edu','school_book school_books schoolbook schoolbooks textbook textbooks workbook copybook copybooks stationery pens pencils easons eason'],['eles','Private lessons','edu','grinds tutor tutoring private_lesson maths arabic piano guitar violin'],['euni','Uniforms','edu','uniform uniforms school_uniform school_shoes'],['etrip','School trips','edu','school_trip school_tour field_trip'],
 ['other','Other','other','']].map(([id,name,group,kw])=>({id,name,group,kw,def:true}));
/* code: sign, name, decimals. Letter signs get a space after them */
const CUR={EUR:['€','Euro',2],GBP:['£','Pound',2],USD:['$','US dollar',2],
 CHF:['CHF','Swiss franc',2],PLN:['zł','Polish zloty',2],SEK:['kr','Swedish krona',2],NOK:['kr','Norwegian krone',2],DKK:['kr','Danish krone',2],CZK:['Kč','Czech koruna',2],HUF:['Ft','Hungarian forint',0],RON:['lei','Romanian leu',2],
 EGP:['EGP','Egyptian pound',2],SAR:['SAR','Saudi riyal',2],AED:['AED','Emirati dirham',2],MAD:['MAD','Moroccan dirham',2],DZD:['DZD','Algerian dinar',2],TND:['TND','Tunisian dinar',3],
 INR:['₹','Indian rupee',2],PKR:['Rs','Pakistani rupee',2],CNY:['¥','Chinese yuan',2],JPY:['¥','Japanese yen',0]};
const CURG=[['Most used',['EUR','GBP','USD']],['Arab countries',['EGP','SAR','AED','MAD','DZD','TND']],['Asia',['INR','PKR','CNY','JPY']],['Rest of Europe',['CHF','PLN','SEK','NOK','DKK','CZK','HUF','RON']]];
const curOf=()=>CUR[(typeof S!=='undefined'&&S&&S.currency)||'EUR']||CUR.EUR;
const symOf=()=>{const x=curOf()[0];return x.length>1?x+'\u00a0':x};
const cdp=()=>curOf()[2];
const amtR=v=>{const k=10**cdp();return Math.round(v*k)/k};
const short=v=>{const a=Math.abs(v),y=curOf()[0],p=y.length>1?'':y;return(v<0?'-':'')+p+(a>=999500?(a/1e6).toFixed(1)+'m':a>=99950?Math.round(a/1000)+'k':a>=1000?(a/1000).toFixed(1)+'k':Math.round(a))};
const ICON={rent:'🏠',util:'💡',bins:'🗑️',net:'🌐',groc:'🛒',eat:'🍽️',cafe:'☕',fuel:'⛽',pt:'🚆',taxi:'🚕',pharm:'💊',gym:'🏋️',sport:'⚽',hins:'🏥',doc:'🩺',ent:'🎬',subs:'📺',game:'🎮',hob:'📚',clo:'👕',elec:'💻',gift:'🎁',phone:'📱',ins:'🛡️',bank:'🏦',kids:'👶',esch:'🏫',ecol:'🎓',ebook:'✏️',eles:'🧑‍🏫',euni:'👔',etrip:'🎒',pets:'🐾',carins:'🚗',carsvc:'🔧',nct:'📋',rtax:'🧾',park:'🅿️',other:'📦'};
const GICON={home:'🏠',food:'🍴',transport:'🚌',car:'🚗',health:'🩺',fun:'🎉',shopping:'🛍️',bills:'💳',family:'👪',edu:'🎓',other:'📦'};
const ICON_SET=['🛒','🍽️','☕','🍕','🍺','🥖','🍎','⛽','🚗','🔧','🅿️','🚆','🚌','🚕','✈️','🚲','🏠','💡','🔥','💧','🌐','📱','💊','🩺','🦷','🏥','🏋️','⚽','🏊','🧘','🎬','📺','🎮','📚','🎵','🎉','🎨','👕','👟','💻','🎁','💄','✂️','🐾','🎒','👶','🏦','🛡️','🧾','💳','📋','🌍','🏨','🕌','⛪','❤️','🎓','🧹','📦','⭐'];
const INCATS=[{id:'sal',name:'Salary',icon:'💼',kw:'salary wages wage payroll pay'},{id:'side',name:'Side work',icon:'🛠️',kw:'freelance invoice side job contract'},{id:'benef',name:'Benefits',icon:'🏛️',kw:'benefit benefits allowance welfare pension'},{id:'refund',name:'Refunds',icon:'↩️',kw:'refund return cashback rebate'},{id:'gin',name:'Gifts received',icon:'🎁',kw:'gift present'},{id:'oin',name:'Other income',icon:'💶',kw:''}];
const inById=id=>INCATS.find(c=>c.id===id)||INCATS[INCATS.length-1];
function guessInc(note){const n=' '+String(note||'').toLowerCase().replace(/[^a-z0-9]+/g,' ')+' ';for(const c of INCATS)for(const w of c.kw.split(' ').filter(Boolean))if(n.includes(' '+w+' '))return c.id;return null}
const payOf=id=>(S.pays||[]).find(p=>p.id===id);
/* calculator for the amount box: + − × ÷ and brackets, no eval */
function calc(str){const s=String(str||'').replace(/[€£$¥₹\s]/g,'').replace(/[\d.,]+/g,m=>cdp()!==3&&/^[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(m)?m.replace(/,/g,''):m).replace(/[×xX]/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/,/g,'.');if(!s)return NaN;let i=0;
  const num=()=>{const m=s.slice(i).match(/^\d*\.?\d+/);if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])};
  const fac=()=>{if(s[i]==='-'){i++;return-fac()}if(s[i]==='+'){i++;return fac()}if(s[i]==='('){i++;const v=ex();if(s[i]!==')')throw 0;i++;return v}return num()};
  const te=()=>{let v=fac();while(s[i]==='*'||s[i]==='/'){const o=s[i++],w=fac();v=o==='*'?v*w:v/w}return v};
  const ex=()=>{let v=te();while(s[i]==='+'||s[i]==='-'){const o=s[i++],w=te();v=o==='+'?v+w:v-w}return v};
  try{const v=ex();return i===s.length&&isFinite(v)?v:NaN}catch(e){return NaN}}
function mergeGoals(a,b,del){const m=new Map();for(const g of a||[])m.set(g.id,g);
  for(const g of b||[]){const o=m.get(g.id);if(!o){m.set(g.id,g);continue}const w=(g.u||0)>(o.u||0)?g:o,ad=new Map();for(const x of[...(o.adds||[]),...(g.adds||[])])ad.set(x.id,x);m.set(g.id,{...w,adds:[...ad.values()]})}
  return[...m.values()].filter(g=>!(del&&del[g.id]&&del[g.id]>=(g.u||0)))}
const PAL=['#e0a96d','#9cc46a','#e88aa8','#62c2c8','#a898dc','#c4a48c'];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const ymOf=s=>s.slice(0,7);
const mdiff=(a,b)=>{const[y1,m1]=a.split('-').map(Number),[y2,m2]=b.split('-').map(Number);return(y2-y1)*12+(m2-m1)};
const ord=n=>n+(n%100>=11&&n%100<=13?'th':['th','st','nd','rd'][n%10]||'th');
const addM=(ym,k)=>{let[y,m]=ym.split('-').map(Number);m+=k;while(m<1){m+=12;y--}while(m>12){m-=12;y++}return y+'-'+pad(m)};
const mName=(ym,long)=>new Date(ym+'-01T12:00').toLocaleDateString('en-GB',long?{month:'long',year:'numeric'}:{month:'short'});
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const TZ=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){return''}})();
const CUR0='EUR';
const blank=()=>({currency:CUR0,subs:{},plan:{},custom:[],groups:[],moves:{},icons:{},badges:{},rules:[],goals:[],debts:[],pays:[{id:'card',name:'Card',icon:'💳'},{id:'cash',name:'Cash',icon:'💵'}],payDef:'card',payBy:{},mstart:1,mstartW:null,imaps:{},deleted:{},limits:{},idle:10,lastBackup:0,su:0});
let dayF=null,hf='all';
let S=blank(),E=[],N=[],view=ymOf(today()),editing=null,catTouched=false,ncManual=false,lastDel=null;
const money=(v,dp)=>(v<0?'-':'')+symOf()+Math.abs(v||0).toLocaleString('en-GB',{minimumFractionDigits:dp??cdp(),maximumFractionDigits:dp??cdp()});
/* someone who had already made their own Education group: its categories join the built-in one */
function eduFix(){for(const g of(S.groups||[]).filter(g=>/^\s*education\s*$/i.test(g.name||''))){S.custom=(S.custom||[]).map(c=>c.group===g.id?{...c,group:'edu'}:c);S.moves=Object.fromEntries(Object.entries(S.moves||{}).map(([k,v])=>[k,v===g.id?'edu':v]));
  const p={...(S.plan||{})};if(p[g.id]){if(!p.edu)p.edu=p[g.id];delete p[g.id];S.plan=p}S.groups=S.groups.filter(x=>x.id!==g.id)}}
const groups=()=>GROUPS.concat((S.groups||[]).map(g=>({kw:'',...g})));
const cats=()=>DEF.concat(S.custom||[]).map(c=>({...c,group:(S.moves||{})[c.id]||c.group}));
const catIcon=c=>(S.icons||{})[c.id]||c.icon||ICON[c.id]||GICON[c.group]||'📁';
const gIcon=g=>g.icon||GICON[g.id]||'📁';
const gById=id=>groups().find(g=>g.id===id)||GROUPS[GROUPS.length-1];
const cById=id=>cats().find(c=>c.id===id)||cats().find(c=>c.id==='other');
const toks=s=>String(s).toLowerCase().split(/[^a-z0-9&]+/).filter(t=>t.length>=3).map(t=>t.length>4&&t.endsWith('s')?t.slice(0,-1):t);
function guessGroup(name){
  const t=toks(name);if(!t.length)return null;let best=null,bs=0;
  for(const g of groups()){if(g.id==='other')continue;
    const words=toks(g.kw+' '+g.name+' '+cats().filter(c=>c.group===g.id).map(c=>c.name+' '+(c.kw||'')).join(' '));
    let s=0;for(const a of t)for(const w of words){if(a===w)s+=2;else if(a.length>=4&&w.length>=4&&(a.startsWith(w)||w.startsWith(a)))s+=1}
    if(s>bs){bs=s;best=g.id}}
  return best;
}
function guessCat(note){
  const n=' '+String(note).toLowerCase().replace(/[^a-z0-9&]+/g,' ')+' ';if(n.trim().length<3)return null;let best=null,bs=0,hit='';
  // learn from your own history first: the same description used before
  const prev=E.filter(e=>e.note&&e.note.toLowerCase().trim()===String(note).toLowerCase().trim()).sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(prev)return{id:prev.cat,hit:'your earlier entries'};
  for(const c of cats()){
    const words=((c.kw||'')+' '+(c.def?'':c.name)).toLowerCase().split(/\s+/).filter(w=>w.length>=2).map(w=>w.replace(/_/g,' '));
    let sc=0,hw='';for(const w of new Set(words)){if(n.includes(' '+w+' ')||(w.length>=5&&n.includes(' '+w))){sc+=w.length;if(w.length>hw.length)hw=w}}
    const nm=' '+c.name.toLowerCase().replace(/[^a-z0-9&]+/g,' ').trim()+' ';if(nm.trim().length>=3&&n.includes(nm)){sc+=50;hw=c.name.toLowerCase()}  // the full category name wins
    if(sc>bs){bs=sc;best=c.id;hit='“'+hw+'”'}
  }
  return best?{id:best,hit}:null;
}

/* ================= encrypted local storage =================
   A random 256-bit data key encrypts everything. That key is stored only in
   wrapped form: once under your password (PBKDF2, 310,000 rounds) and, if you
   turn it on, once under your fingerprint/face (WebAuthn PRF). */
const KEY='my-spending-v2',ITER=310000;
const te=new TextEncoder(),td=new TextDecoder();
const b64=b=>{const u=new Uint8Array(b);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const cryptoOK=!!(window.crypto&&crypto.subtle&&window.isSecureContext);
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
let dek=null,pwWrap=null,bioWrap=null,recWrap=null,legacy=null,legacyData=null;
/* Spare key: 24 characters (120 random bits) that unlock the data key on their own. */
const RKA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rkNorm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
function rkMake(){let s='';for(const b of rnd(24))s+=RKA[b%32];return s.match(/.{4}/g).join('-')}
async function derive(pw,salt,iter){const base=await crypto.subtle.importKey('raw',te.encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter||ITER,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function aesEnc(k,bytes){const iv=rnd(12);return{iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,bytes))}}
function aesDec(k,o){return crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.iv)},k,unb64(o.ct))}
const rawDek=()=>crypto.subtle.exportKey('raw',dek);
const importDek=raw=>crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},true,['encrypt','decrypt']);
async function newVault(pw){dek=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt','decrypt']);bioWrap=null;await setPw(pw)}
async function setRec(code){const salt=rnd(16),k=await derive(rkNorm(code),salt,100000);recWrap={salt:b64(salt),iter:100000,...await aesEnc(k,await rawDek())}}
async function recOpen(env,code){if(!env||!env.rec)throw{code:'norec'};const k=await derive(rkNorm(code),unb64(env.rec.salt),env.rec.iter);return importDek(await aesDec(k,env.rec))}
async function setPw(pw){const salt=rnd(16),k=await derive(pw,salt,ITER);pwWrap={salt:b64(salt),iter:ITER,...await aesEnc(k,await rawDek())}}
async function seal(obj,forBackup){
  const body=await aesEnc(dek,te.encode(JSON.stringify(obj)));
  const env={app:'my-spending',v:2,enc:true,pw:pwWrap,...(recWrap?{rec:recWrap}:{}),...body};
  if(!forBackup&&bioWrap)env.bio=bioWrap;   // the fingerprint key only works on this device, so backups leave it out
  return env;
}
/* Opens this device's data or a backup with a password. Also reads backups made by the single-file version. */
async function unseal(env,pw){
  if(!env||env.app!=='my-spending')throw new Error('format');
  if(!env.enc)return{data:env.data};
  if(env.v===1){const k=await derive(pw,unb64(env.salt),env.iter);return{data:JSON.parse(td.decode(await aesDec(k,env)))}}
  let key,viaRec=false;
  try{const k=await derive(pw,unb64(env.pw.salt),env.pw.iter);key=await importDek(await aesDec(k,env.pw))}
  catch(e){if(env.rec&&rkNorm(pw).length===24){key=await recOpen(env,pw);viaRec=true}else throw e}   // the spare key also opens it
  return{data:JSON.parse(td.decode(await aesDec(key,env))),dek:key,pw:env.pw,rec:env.rec||null,viaRec};
}
/* The encrypted vault lives in IndexedDB (room for hundreds of MB). Older versions kept it in localStorage:
   it is copied across, read back and compared, and only then removed. If IndexedDB is unavailable, localStorage is used. */
let RAW=null,useLS=false;
const readRaw=()=>RAW;
function vdb(){return new Promise((res,rej)=>{const r=indexedDB.open('bic-vault',1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function vDo(mode,fn){const d=await vdb();return new Promise((res,rej)=>{const t=d.transaction('v',mode);const q=fn(t.objectStore('v'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
async function vaultLoad(){let ls=null;try{ls=localStorage.getItem(KEY)}catch(e){}
  try{const v=await vDo('readonly',st=>st.get('env'));
    if(v){RAW=JSON.parse(v);if(ls)try{localStorage.removeItem(KEY)}catch(e){}return}
    if(ls){await vDo('readwrite',st=>st.put(ls,'env'));const back=await vDo('readonly',st=>st.get('env'));
      if(back===ls){RAW=JSON.parse(ls);try{localStorage.removeItem(KEY)}catch(e){}return}
      throw new Error('copy check failed')}
    RAW=null}
  catch(e){useLS=true;try{RAW=JSON.parse(ls||'null')}catch(x){RAW=null}}}
async function vaultWrite(env){const txt=JSON.stringify(env);
  if(!useLS){try{await vDo('readwrite',st=>st.put(txt,'env'));RAW=env;return}catch(e){useLS=true}}
  localStorage.setItem(KEY,txt);RAW=env}
let persisted=null;
async function storeInfo(){const el=$('storeInfo');if(!el)return;const size=RAW?JSON.stringify(RAW).length:0,kb=size<1024*1024?Math.max(1,Math.round(size/1024))+' KB':(size/1048576).toFixed(1)+' MB';
  let free='',warn='';try{if(navigator.storage&&navigator.storage.estimate){const q=await navigator.storage.estimate();if(q&&q.quota){const left=q.quota-(q.usage||0);free=left>1073741824?(left/1073741824).toFixed(1)+' GB':Math.round(left/1048576)+' MB';if(useLS&&size>3.5e6)warn=' Storage is getting full: save a backup.';else if(q.usage/q.quota>.8)warn=' This device is low on space: save a backup.'}}}catch(e){}
  try{if(persisted===null&&navigator.storage&&navigator.storage.persisted)persisted=await navigator.storage.persisted()}catch(e){}
  el.innerHTML='Your data uses <b>'+esc(kb)+'</b>'+(free?' of about '+esc(free)+' free.':'.')+(warn?' <span class="warn">'+esc(warn)+'</span>':' Plenty of space left.')+
    (persisted===true?'<br>✅ Kept safe: the browser will not clear it to free up space.':persisted===false?'<br>Your browser may clear app data if the device runs very low on space. Installing the app usually prevents this. A backup file keeps you safe either way.':'')}
let saveP=Promise.resolve();
function persist(){if(dek)saveP=saveP.then(writeNow)}
async function writeNow(){
  if(!dek)return;
  try{await vaultWrite(await seal({S,E,N}));if(autoH&&autoOK)autoWrite(await seal({S,E,N},true))}
  catch(e){toast('Could not save on this device. Storage may be full: save a backup now.',false)}
}
function changed(){persist();render()}

/* ================= fingerprint / face unlock (WebAuthn PRF) ================= */
let bioAvail=false;
async function bioCheck(){try{bioAvail=!!(cryptoOK&&window.top===window.self&&(location.protocol==='https:'||location.hostname==='localhost')&&window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){bioAvail=false}}
async function prfKey(out){const hk=await crypto.subtle.importKey('raw',out,'HKDF',false,['deriveKey']);return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),info:te.encode('my-spending-unlock')},hk,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function prfGet(credId,salt){
  const a=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:credId}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
  const r=a.getClientExtensionResults();return r.prf&&r.prf.results&&r.prf.results.first;
}
async function bioEnable(){
  const salt=rnd(32);
  const cred=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Budget In Control'},user:{id:rnd(16),name:'Budget In Control',displayName:'Budget In Control'},
    pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
    authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
  const ext=cred.getClientExtensionResults();
  if(!ext.prf||ext.prf.enabled===false)throw{code:'noprf'};
  let out=ext.prf.results&&ext.prf.results.first;
  if(!out)out=await prfGet(cred.rawId,salt);
  if(!out)throw{code:'noprf'};
  bioWrap={id:b64(cred.rawId),salt:b64(salt),...await aesEnc(await prfKey(out),await rawDek())};
}
async function bioOpen(env){const out=await prfGet(unb64(env.bio.id),unb64(env.bio.salt));if(!out)throw{code:'noprf'};return importDek(await aesDec(await prfKey(out),env.bio))}
$('bioBtn').onclick=async()=>{
  if(bioWrap){bioWrap=null;changed();toast('Fingerprint unlock is off. Use your password.',false);return}
  try{await bioEnable();changed();toast('Fingerprint unlock is on for this device',false)}
  catch(e){toast(e&&e.code==='noprf'?'This browser cannot use fingerprint unlock for apps yet. Your password still protects everything.':e&&e.name==='NotAllowedError'?'Fingerprint set-up was cancelled.':'Fingerprint set-up did not work on this device.',false)}};

/* ================= automatic backup to a file (Chrome / Edge on computers) ================= */
const fsOK='showSaveFilePicker' in window;
let autoH=null,autoOK=false,autoLast=0,autoErr='';
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('my-spending-fs',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbDo(mode,fn){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('h',mode);const r=fn(t.objectStore('h'));t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})}
let autoT=null,autoEnv=null;
function autoWrite(env){if(!autoH||!autoOK)return;autoEnv=env;clearTimeout(autoT);autoT=setTimeout(async()=>{
  try{const w=await autoH.createWritable();await w.write(JSON.stringify({...autoEnv,created:new Date().toISOString()}));await w.close();autoLast=Date.now();autoErr=''}
  catch(e){autoOK=false;autoErr='The automatic backup stopped. Click the button to turn it back on.'}renderSafe()},1500)}
async function autoBoot(){if(!fsOK)return;try{autoH=await idbDo('readonly',s=>s.get('h'))||null;if(autoH){const p=await autoH.queryPermission({mode:'readwrite'});autoOK=p==='granted';if(autoOK)autoWrite(await seal({S,E,N},true))}}catch(e){autoH=null}renderSafe()}

/* ================= locking ================= */
let idleT=null;
function bumpIdle(){clearTimeout(idleT);const m=+S.idle;if(dek&&m>0)idleT=setTimeout(lock,m*60000)}
['pointerdown','keydown','scroll'].forEach(ev=>addEventListener(ev,bumpIdle,{passive:true}));
async function lock(){if(!dek)return;await saveP;await writeNow();dek=null;pwWrap=null;bioWrap=null;recWrap=null;E=[];N=[];S=blank();$('vRec').hidden=true;$('vAskPw').hidden=true;$('app').hidden=true;$('list').innerHTML='';findClear();suOff();closeSheets();for(const v of['vNews','vTour','vDel'])$(v).hidden=true;showLock()}
/* With fingerprint on, the app still asks for the password once every two weeks so it is not forgotten. */
const PWT='bic-pwt',PWDAYS=14;
function pwStamp(){try{localStorage.setItem(PWT,String(Date.now()))}catch(e){}}
function pwDue(){let t=0;try{t=+localStorage.getItem(PWT)||0}catch(e){}if(!t){pwStamp();return false}return Date.now()-t>PWDAYS*864e5}
let bioBusy=false;
function showLock(auto){const raw=readRaw(),bio=!!(raw&&raw.bio&&bioAvail),due=bio&&pwDue();
  $('vLock').hidden=false;$('lpw').value='';$('lErr').textContent='';$('lBio').hidden=!bio||due;$('lOr').hidden=!bio||due;
  $('lMsg').textContent=due?'It\'s been two weeks, so use your password this time. It helps you remember it.':bio?'Touch the fingerprint sensor to open your budget.':'Enter your password to open your budget.';
  if(bio&&!due){if(auto)setTimeout(()=>bioUnlock(true),250)}else setTimeout(()=>$('lpw').focus(),50)}
async function bioUnlock(quiet){if(bioBusy||dek)return;const raw=readRaw();if(!raw||!raw.bio)return;bioBusy=true;$('lErr').textContent='';
  try{const k=await bioOpen(raw);opened(JSON.parse(td.decode(await aesDec(k,raw))),k,raw.pw,raw.bio,raw.rec)}
  catch(e){$('lErr').textContent=quiet?'':'Fingerprint unlock did not work. Try again or use your password.'}
  bioBusy=false}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!dek&&!$('vLock').hidden&&!$('lBio').hidden)setTimeout(()=>bioUnlock(true),250)});
let fails=0,waitUntil=0;
function opened(data,key,pw,bio,rec){dek=key;pwWrap=pw;bioWrap=bio||null;recWrap=rec||null;load(data);if(runRules())persist();fails=0;$('vLock').hidden=true;$('app').hidden=false;$('lErr').textContent='';view=pOf(today());render();bumpIdle();autoBoot();ensureRec();setTimeout(newsCheck,500)}
async function unlockPw(){if(Date.now()<waitUntil){$('lErr').textContent='Too many tries. Wait '+Math.ceil((waitUntil-Date.now())/1000)+' seconds.';return}$('lGo').disabled=true;$('lErr').textContent='Checking…';
  try{const raw=readRaw(),pw=$('lpw').value;
    if(!raw&&legacy){const r=await unseal(legacy,pw);await newVault(pw);pwStamp();legacy=null;opened(r.data,dek,pwWrap,null,null);try{localStorage.removeItem('my-spending-v1')}catch(x){}toast('Your data has been moved to the new, safer format.',false)}
    else{const r=await unseal(raw,pw);if(!r.viaRec)pwStamp();opened(r.data,r.dek,r.pw,raw.bio,raw.rec);if(r.viaRec)openPw('new')}}
  catch(e){fails++;if(fails>=3){const s=Math.min(300,5*2**(fails-3));waitUntil=Date.now()+s*1000;$('lErr').textContent='That password is not right. Wait '+s+' seconds before trying again.'}else $('lErr').textContent='That password is not right.'}$('lGo').disabled=false}
$('lGo').onclick=unlockPw;$('lpw').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();unlockPw()}});$('lockForm').addEventListener('submit',e=>{e.preventDefault();unlockPw()});
$('lBio').onclick=()=>bioUnlock(false);
$('lockNow').onclick=lock;
function load(d){S={...blank(),...(d&&d.S||{})};E=Array.isArray(d&&d.E)?d.E:[];N=Array.isArray(d&&d.N)?d.N:[];eduFix()}

/* ================= welcome ================= */
$('wSet').onclick=async()=>{const a=$('w1').value,b=$('w2').value;
  if(a.length<6){$('wErr').textContent='Use at least 6 characters.';return}if(a!==b){$('wErr').textContent='The two passwords are different.';return}
  $('wSet').disabled=true;await newVault(a);pwStamp();$('wSet').disabled=false;$('vWelcome').hidden=true;
  if(legacyData){load(legacyData);legacyData=null;try{localStorage.removeItem('my-spending-v1')}catch(x){}}
  newsSeen();if(SUP.on){S.born=Date.now();changed();bumpIdle();suNext();return}
  changed();bumpIdle();await ensureRec();
  if(bioAvail)toast('You can also turn on fingerprint unlock: More, then Backup and security.',false)};
$('wRestore').onclick=()=>{$('vWelcome').hidden=true;openRestore(true)};

/* ================= password ================= */
function openPw(mode){$('vPw').dataset.mode=mode;$('pwErr').textContent='';['pw0','pw1','pw2'].forEach(i=>$(i).value='');
  $('pwTitle').textContent=mode==='set'?'Choose a password':mode==='new'?'Choose a new password':'Change password';
  $('pwText').textContent=mode==='new'?'You are in. Choose a new password now. Your data and your spare key stay the same.':'Your data is encrypted with it on this device and in every backup you save from now on. If you forget it, your spare key gets you back in.';
  $('pwOldF').hidden=mode!=='change';$('pwCancel').hidden=mode!=='change';$('vPw').hidden=false}
$('pwBtn').onclick=()=>openPw('change');$('pwCancel').onclick=()=>{$('vPw').hidden=true};
$('pwSave').onclick=async()=>{const mode=$('vPw').dataset.mode;
  if(mode==='change'){try{await unseal(readRaw(),$('pw0').value)}catch(e){$('pwErr').textContent='The current password is not right.';return}}
  const a=$('pw1').value;if(a.length<6){$('pwErr').textContent='Use at least 6 characters.';return}if(a!==$('pw2').value){$('pwErr').textContent='The two passwords are different.';return}
  if(dek)await setPw(a);else await newVault(a);pwStamp();
  $('vPw').hidden=true;changed();bumpIdle();toast('Password saved. Save a fresh backup so it uses the new password too.',false);ensureRec()};
$('idle').onchange=()=>{S.idle=+$('idle').value;changed();bumpIdle()};

/* ================= backup, restore, merge ================= */
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
const isPhone=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
async function saveFile(name,text,type){
  if(isPhone&&navigator.canShare){try{const f=new File([text],name,{type});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return true}}catch(e){if(e&&e.name==='AbortError')return false}}
  download(name,text,type);return true}
$('backup').onclick=async()=>{const prev=S.lastBackup;S.lastBackup=Date.now();const env=await seal({S,E,N},true);
  const ok=await saveFile('spending-backup-'+today()+'.json',JSON.stringify({...env,created:new Date().toISOString()}),'application/json');
  if(!ok){S.lastBackup=prev;return}changed();toast(isPhone?'Backup ready. Keep it somewhere other than this phone (for example Files, Drive or email to yourself).':'Backup saved to your Downloads folder (encrypted)',false)};
let rData=null,rEnv=null;
function openRestore(fromWelcome){rData=null;rEnv=null;$('rfile').value='';$('rpw').value='';$('rpwF').hidden=true;$('rErr').textContent='';$('rInfo').textContent='';$('rMerge').disabled=$('rReplace').disabled=true;$('vRestore').dataset.w=fromWelcome?'1':'';$('rMerge').hidden=!!fromWelcome;$('rReplace').textContent=fromWelcome?'Restore':'Replace everything';$('vRestore').hidden=false}
$('restore').onclick=()=>openRestore(false);
$('rCancel').onclick=()=>{$('vRestore').hidden=true;if($('vRestore').dataset.w){if(SUP.on)suGo('welcome');else $('vWelcome').hidden=false}};
$('rfile').onchange=async()=>{const f=$('rfile').files[0];if(!f)return;$('rErr').textContent='';
  try{rEnv=JSON.parse(await f.text());if(rEnv.app!=='my-spending')throw 0}catch(e){$('rErr').textContent='This is not a backup from this app.';return}
  if(rEnv.enc){$('rpwF').hidden=false;$('rpw').focus();$('rInfo').textContent='This backup is encrypted. Enter the password it was saved with.'}else tryRestore()};
$('rpw').addEventListener('keydown',e=>{if(e.key==='Enter')tryRestore()});$('rpw').addEventListener('change',tryRestore);
let rPass='';
async function tryRestore(){if(!rEnv)return;try{rPass=$('rpw').value;const r=await unseal(rEnv,rPass);rData=r.data;rData._dek=r.dek;rData._pw=r.pw;rData._rec=r.rec;
  const n=(rData.E||[]).length;$('rErr').textContent='';$('rInfo').textContent='Found '+n+' expense'+(n===1?'':'s')+(rEnv.created?' saved on '+new Date(rEnv.created).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'}):'')+'.';$('rMerge').disabled=$('rReplace').disabled=false}
  catch(e){rData=null;$('rErr').textContent=rEnv.enc?'That password (or spare key) does not open this backup.':'The backup could not be read.'}}
async function finishRestore(msg){const fromW=$('vRestore').dataset.w;$('vRestore').hidden=true;if(fromW){suEnd();newsSeen()}
  if(fromW&&!dek){  // a new device takes the backup's password
    if(rData._dek){dek=rData._dek;pwWrap=rData._pw;recWrap=rData._rec||null;if(rData._rec&&rkNorm(rPass).length===24)setTimeout(()=>openPw('new'),50)}else if(rPass.length>=6&&rkNorm(rPass).length!==24)await newVault(rPass);else{view=pOf(today());render();openPw('set');toast(msg,false);return}}
  view=pOf(today());runRules();changed();bumpIdle();toast(msg,false);ensureRec()}
$('rReplace').onclick=()=>{if(!rData)return;const keep=dek&&!$('vRestore').dataset.w?{rk:S.rk,rkOk:S.rkOk,rkAt:S.rkAt,rkSeen:S.rkSeen}:null;load(rData);if(keep){Object.assign(S,keep)}finishRestore('Restored '+E.length+' expenses')};
$('rMerge').onclick=()=>{if(!rData)return;const before=E.length;mergeIn(rData);eduFix();finishRestore('Merged: '+(E.length-before)+' new expense'+(E.length-before===1?'':'s')+' added')};
function mergeIn(d){
  const inS={...blank(),...(d.S||{})},del={...(S.deleted||{})};
  for(const[k,v]of Object.entries(inS.deleted||{}))del[k]=Math.max(del[k]||0,v);
  const map=new Map();for(const e of E)map.set(e.id,e);
  for(const e of(d.E||[])){const m=map.get(e.id);if(!m||(e.u||0)>(m.u||0))map.set(e.id,e)}
  E=[...map.values()].filter(e=>!(del[e.id]&&del[e.id]>=(e.u||0)));
  {const mm=new Map();for(const e of N)mm.set(e.id,e);for(const e of(d.N||[])){const m=mm.get(e.id);if(!m||(e.u||0)>(m.u||0))mm.set(e.id,e)}N=[...mm.values()].filter(e=>!(del[e.id]&&del[e.id]>=(e.u||0)))}
  const byId=(a,b)=>{const m=new Map();for(const x of a)m.set(x.id,x);for(const x of b)if(!m.has(x.id))m.set(x.id,x);return[...m.values()]};
  const newer=(inS.su||0)>(S.su||0);
  S={...S,custom:byId(newer?inS.custom:S.custom,newer?S.custom:inS.custom),groups:byId(newer?inS.groups:S.groups,newer?S.groups:inS.groups),
     moves:newer?{...S.moves,...inS.moves}:{...inS.moves,...S.moves},icons:newer?{...S.icons,...inS.icons}:{...inS.icons,...S.icons},badges:newer?{...S.badges,...inS.badges}:{...inS.badges,...S.badges},rules:mergeRules(S.rules,inS.rules),goals:mergeGoals(S.goals,inS.goals,del),debts:mergeDebts(S.debts,inS.debts,del),pays:byId(newer?inS.pays:S.pays,newer?S.pays:inS.pays),payDef:newer?inS.payDef:S.payDef,payBy:newer?{...S.payBy,...inS.payBy}:{...inS.payBy,...S.payBy},mstart:newer?inS.mstart:S.mstart,mstartW:(newer?inS:S).mstartW||null,imaps:{...inS.imaps,...S.imaps},limits:newer?{...S.limits,...inS.limits}:{...inS.limits,...S.limits},subs:newer?{...(S.subs||{}),...(inS.subs||{})}:{...(inS.subs||{}),...(S.subs||{})},currency:newer?inS.currency:S.currency,deleted:del,su:Math.max(S.su||0,inS.su||0)};
  pruneDeleted();
}
function pruneDeleted(){const ent=Object.entries(S.deleted||{});if(ent.length>3000)S.deleted=Object.fromEntries(ent.sort((a,b)=>b[1]-a[1]).slice(0,3000))}
$('export').onclick=()=>{const data=E.map(e=>{const c=cById(e.cat),p=payOf(e.pay);return[e.date,'expense',e.amount,S.currency,c.name,e.parts&&e.parts.length?e.parts.map(x=>subName(e.cat,x.s)+' '+x.a).join('; '):e.sub?subName(e.cat,e.sub):'',gById(c.group).name,p?p.name:'',e.note||'']}).concat(N.map(e=>[e.date,'income',e.amount,S.currency,inById(e.cat).name,'','Income','',e.note||''])).concat((S.debts||[]).flatMap(d=>[[d.date,d.dir==='lent'?'lent':'borrowed',d.amount,S.currency,'Who owes who','','','',d.name]].concat((d.pays||[]).map(x=>[x.d,d.dir==='lent'?'paid back to me':'I paid back',x.a,S.currency,'Who owes who','','','',d.name])))).sort((a,b)=>a[0].localeCompare(b[0]));const rows=[['date','type','amount','currency','category','sub-category','group','paid with','description']].concat(data);
  saveFile('spending-'+today()+'.csv',rows.map(r=>r.map(v=>{v=String(v);if(/^[=+\-@]/.test(v)&&isNaN(+v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'}).join(',')).join('\r\n'),'text/csv')};
$('autoBtn').onclick=async()=>{try{
  if(autoH&&!autoOK){const p=await autoH.requestPermission({mode:'readwrite'});autoOK=p==='granted'}
  else{autoH=await showSaveFilePicker({suggestedName:'spending-autobackup.json',types:[{description:'Spending backup',accept:{'application/json':['.json']}}]});await idbDo('readwrite',s=>s.put(autoH,'h'));autoOK=true}
  autoErr='';if(autoOK)autoWrite(await seal({S,E,N},true))}catch(e){}renderSafe()};
$('autoOff').onclick=async()=>{autoH=null;autoOK=false;try{await idbDo('readwrite',s=>s.delete('h'))}catch(e){}renderSafe()};

/* ================= spare key, forgot password ================= */
async function ensureRec(force){if(!dek)return;
  if(force||!recWrap||!S.rk){S.rk=rkMake();await setRec(S.rk);S.rkOk=false;S.rkSeen=false;persist();render()}
  if(!S.rkOk)showRec('confirm')}
function showRec(mode){const v=$('vRec');v.dataset.mode=mode;v.classList.remove('saved');$('rkCode').textContent=S.rk||'';$('rkErr').textContent='';$('rkCopy').textContent='📋 Copy';$('rkPic').textContent='🖼️ Save as picture';
  $('rkGo').textContent=mode==='view'?'Close':SUP.on?'Next':'Done';$('rkGo').disabled=mode!=='view';v.hidden=false;v.scrollTop=0}
/* saving or copying the key is enough to go on; Home asks once, a few days later, whether it was kept */
function rkSaved(msg){$('vRec').classList.add('saved');$('rkErr').textContent=msg;$('rkGo').disabled=false}
$('rkGo').onclick=()=>{$('vRec').hidden=true;if($('vRec').dataset.mode==='view'){if(!S.rkSeen){S.rkSeen=true;changed()}return}
  S.rkOk=true;S.rkAt=Date.now();S.rkSeen=false;changed();if(SUP.on)suNext();else{toast('Spare key saved. Keep it somewhere safe.',false);newsCheck()}};
$('rkCopy').onclick=async()=>{const b=$('rkCopy');let ok=false;
  try{await navigator.clipboard.writeText(S.rk||'');ok=true}catch(e){try{const r=document.createRange();r.selectNodeContents($('rkCode'));const g=getSelection();g.removeAllRanges();g.addRange(r);ok=document.execCommand('copy');g.removeAllRanges()}catch(x){}}
  rkSaved(ok?'✓ Copied. Paste it somewhere safe.':'Copy did not work. Press and hold the key to copy it.');b.textContent=ok?'✓ Copied':'📋 Copy';clearTimeout(b.t);b.t=setTimeout(()=>b.textContent='📋 Copy',3000)};
async function rkPicture(){const c=document.createElement('canvas'),W=1000,H=600,x=c.getContext('2d');c.width=W;c.height=H;
  const F='system-ui,"Segoe UI",Roboto,Arial,sans-serif';
  const draw=async withLogo=>{x.textAlign='left';x.fillStyle='#ffffff';x.fillRect(0,0,W,H);x.fillStyle='#e1f5ee';x.fillRect(0,0,W,150);
    let tx=44;if(withLogo){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(LOGO_TILE.replace('<svg ','<svg width="200" height="200" '));await im.decode();x.drawImage(im,40,24,104,104);tx=170}
    x.fillStyle='#085041';x.font='bold 42px '+F;x.fillText('Budget In Control',tx,92);
    x.fillStyle='#1f2a27';x.font='bold 34px '+F;x.fillText('Your spare key',44,222);
    x.fillStyle='#e1f5ee';x.fillRect(44,250,912,124);x.strokeStyle='#0f6e56';x.lineWidth=3;x.setLineDash([12,8]);x.strokeRect(44,250,912,124);x.setLineDash([]);
    x.fillStyle='#085041';x.font='bold 48px ui-monospace,Menlo,Consolas,"Courier New",monospace';x.textAlign='center';x.fillText(S.rk||'',W/2,330);x.textAlign='left';
    x.fillStyle='#5d6a66';x.font='26px '+F;x.fillText('Made on '+new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),44,430);
    x.fillStyle='#1f2a27';x.fillText('Keep it safe and private. It is the only way back in if you forget your password.',44,480,912);
    x.fillText('Anyone with this key and your device can open your data.',44,522,912)};
  const blob=()=>new Promise(r=>{try{c.toBlob(r,'image/png')}catch(e){r(null)}});
  let b=null;try{await draw(true);b=await blob()}catch(e){b=null}
  if(!b){await draw(false);b=await blob()}return b}
$('rkPic').onclick=async()=>{const btn=$('rkPic'),b=await rkPicture();if(!b){btn.textContent='Could not make the picture';return}
  const nm='budget-in-control-spare-key.png';let ok=true;if(/Android/i.test(navigator.userAgent))download(nm,b,'image/png');else ok=await saveFile(nm,b,'image/png');if(ok){rkSaved('✓ Saved. If your photos copy to the cloud, it goes there too.');btn.textContent='✓ Picture saved';clearTimeout(btn.t);btn.t=setTimeout(()=>btn.textContent='🖼️ Save as picture',3000)}};
let apCb=null;
function askPw(title,text,cb){$('apTitle').textContent=title;$('apText').textContent=text;$('apPw').value='';$('apErr').textContent='';apCb=cb;$('vAskPw').hidden=false;setTimeout(()=>$('apPw').focus(),50)}
async function apCheck(){try{await unseal(readRaw(),$('apPw').value)}catch(e){$('apErr').textContent='That password is not right.';return}pwStamp();$('vAskPw').hidden=true;const cb=apCb;apCb=null;cb&&cb()}
$('apGo').onclick=apCheck;$('apPw').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apCheck()}});$('apNo').onclick=()=>{$('vAskPw').hidden=true;apCb=null};
$('rkShow').onclick=()=>askPw('Show your spare key','Enter your password first, so nobody else can see the key.',()=>showRec(S.rkOk?'view':'confirm'));
$('rkNew').onclick=()=>askPw('Make a new spare key','Your old key will stop working, and you will need to write down the new one.',()=>ensureRec(true));
$('lForgot').onclick=()=>{const raw=readRaw()||legacy,canBio=!!(raw&&raw.bio&&bioAvail),canRec=!!(raw&&raw.rec);
  $('rvBioF').hidden=!canBio;$('rvKeyF').hidden=!canRec;$('rvKey').value='';
  $('rvErr').textContent=canBio||canRec?'':'This device has no spare key or fingerprint unlock set up yet, so only the password can open it.';$('vRecover').hidden=false};
$('rvCancel').onclick=()=>{$('vRecover').hidden=true};
$('rvBio').onclick=async()=>{const raw=readRaw();$('rvErr').textContent='';
  try{const k=await bioOpen(raw);$('vRecover').hidden=true;opened(JSON.parse(td.decode(await aesDec(k,raw))),k,raw.pw,raw.bio,raw.rec);openPw('new')}
  catch(e){$('rvErr').textContent='Fingerprint did not work. Try your spare key.'}};
async function rvTry(){const raw=readRaw();$('rvErr').textContent='Checking…';
  try{const k=await recOpen(raw,$('rvKey').value);$('vRecover').hidden=true;opened(JSON.parse(td.decode(await aesDec(k,raw))),k,raw.pw,raw.bio,raw.rec);openPw('new')}
  catch(e){$('rvErr').textContent='That spare key does not match. Check each group of 4 characters.'}}
$('rvGo').onclick=rvTry;$('rvKey').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();rvTry()}});

/* ================= confirm dialog ================= */
let cFn=null;function ask(title,text,yes,fn){$('cTitle').textContent=title;$('cText').textContent=text;$('cYes').textContent=yes;cFn=fn;$('vConfirm').hidden=false}
$('cYes').onclick=()=>{$('vConfirm').hidden=true;cFn&&cFn()};$('cNo').onclick=()=>$('vConfirm').hidden=true;
async function eraseAll(){dek=null;RAW=null;try{for(const k of[KEY,'my-spending-v1',PWT,'bic-tour','bic-news'])localStorage.removeItem(k)}catch(e){}try{await vDo('readwrite',st=>st.delete('env'))}catch(e){}try{await idbDo('readwrite',s=>s.delete('h'))}catch(e){}location.reload()}
function clearRecords(){E=[];N=[];S.goals=[];S.debts=[];S.rules=[];lastDel=null;dayF=null;S.su=Date.now();view=pOf(today());heroShown=null;changed();
  toast('Your records are cleared. Your password, categories and settings are kept.',false)}
const delGuard=(t,x,fn)=>{$('vDel').hidden=true;if(dek)askPw(t,x,fn);else fn()};
$('delBtn').onclick=()=>{$('vDel').hidden=false};$('delNo').onclick=()=>{$('vDel').hidden=true};
$('delBk').onclick=()=>{$('vDel').hidden=true;$('backup').click()};
$('delRec').onclick=()=>delGuard('Clear my records','Enter your password to delete all expenses, income, savings goals, regular payments, and who owes who. This can\'t be undone.',clearRecords);
$('delAll').onclick=()=>delGuard('Erase everything','Enter your password to remove everything from this device, including the password. This can\'t be undone.',eraseAll);

/* ================= install and updates ================= */
let installEvt=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;renderInstall()});
addEventListener('appinstalled',()=>{installEvt=null;renderInstall()});
function renderInstall(){
  $('instPanel').hidden=standalone()||window.top!==window.self||!(location.protocol==='https:'||location.hostname==='localhost');$('instBtn').hidden=!installEvt;
  $('inststatus').innerHTML=installEvt?'Install it so it opens like a normal app, works offline and keeps your data safely on this device.':isIOS?'On iPhone or iPad: in <b>Safari</b>, tap the <b>Share</b> button, then <b>Add to Home Screen</b>. Open it from the new icon from then on.':'In your browser menu, choose <b>Install app</b> or <b>Add to Home screen</b>. Open it from the new icon from then on.'}
$('instBtn').onclick=async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;renderInstall()};
if('serviceWorker' in navigator&&window.isSecureContext){
  navigator.serviceWorker.register('sw.js').then(reg=>{
    const show=()=>{if(navigator.serviceWorker.controller)$('upd').hidden=false};
    if(reg.waiting)show();
    reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed')show()})});
    setInterval(()=>reg.update().catch(()=>{}),6*3600e3);
  }).catch(()=>{});
  let reloading=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!reloading){reloading=true;location.reload()}});
  $('updGo').onclick=async()=>{await saveP;const reg=await navigator.serviceWorker.getRegistration();if(reg&&reg.waiting)reg.waiting.postMessage('skip');else location.reload()};
}


/* ================= example data ================= */
function sampleData(){
  let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;const out=[];const cur=ymOf(today());const now=Date.now();
  const plan=[['rent',1,950,'Rent'],['util',4,96,'Octopus energy'],['net',8,32,'Broadband'],['phone',12,18,'Giffgaff'],['subs',15,10.99,'Netflix'],['subs',16,11.99,'Spotify'],['gym',2,29.99,'PureGym']];
  const vary=[['groc','Tesco',22,70],['groc','Aldi',15,45],['eat','Pizza with friends',18,46],['cafe','Costa',3,7],['pt','TfL',2.8,9],['taxi','Uber',9,24],['clo','Uniqlo',20,60],['ent','Cinema',9,26],['pharm','Boots',4,18],['gift','Birthday present',15,40]];
  for(let k=5;k>=0;k--){const ym=addM(cur,-k);const last=k===0?new Date().getDate():28;
    for(const[c,d,a,n]of plan)if(d<=last)out.push({id:newId()+c+k,amount:a,date:ym+'-'+pad(d),cat:c,note:n,sample:true,u:now});
    const extra=k===0?16:12;for(let i=0;i<extra;i++){const v=k===0&&i>11?vary[2]:vary[Math.floor(r()*vary.length)];const d=1+Math.floor(r()*last);out.push({id:newId()+i+'k'+k,amount:Math.round((v[2]+r()*(v[3]-v[2]))*100)/100,date:ym+'-'+pad(d),cat:v[0],note:v[1],sample:true,u:now})}}
  return out;
}
$('clearsample').onclick=()=>{const now=Date.now();for(const e of E.concat(N).filter(e=>e.sample))S.deleted[e.id]=now;E=E.filter(e=>!e.sample);N=N.filter(e=>!e.sample);changed()};
function sampleInc(){const out=[],cur=ymOf(today()),now=Date.now();for(let k=5;k>=0;k--){const ym=addM(cur,-k);if(k>0||new Date().getDate()>=25)out.push({id:'sal'+newId()+k,amount:2800,date:ym+'-25',cat:'sal',note:'Salary',sample:true,u:now})}return out}

/* ================= smart statistics ================= */
const sum=a=>a.reduce((t,e)=>t+(+e.amount||0),0);
const monthRows=ym=>E.filter(e=>pOf(e.date)===ym);
const daysIn=ym=>{const[y,m]=ym.split('-').map(Number);return new Date(y,m,0).getDate()};
function addDay(d,n){const t=new Date(d+'T12:00');t.setDate(t.getDate()+n);return t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate())}
/* a month starts on a date (mstart) or on a weekday (mstartW {nth,wd}). MS(): 1 = calendar month, 0 = by weekday */
function msW(){const w=S.mstartW;return w&&[1,2,3,4,-1].includes(+w.nth)&&+w.wd>=0&&+w.wd<=6?{nth:+w.nth,wd:+w.wd}:null}
function MS(){return msW()?0:Math.min(28,Math.max(1,Math.round(+S.mstart||1)))}
function pStart(p){const w=msW();return w?nthDate(p,w.nth,w.wd):p+'-'+pad(MS())}
function pOf(d){const m=ymOf(d);return MS()===1||d>=pStart(m)?m:addM(m,-1)}
function pEnd(p){return addDay(pStart(addM(p,1)),-1)}
function msSay(){const w=msW();return w?NTHS[w.nth]+' '+WDS[w.wd]:ord(MS())}
function dnum(d){return Math.round(Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8))/864e5)}
function pLen(p){return dnum(pEnd(p))-dnum(pStart(p))+1}
function pDay(){return dnum(today())-dnum(pStart(pOf(today())))+1}
function pName(p,long){if(MS()===1)return mName(p,long);const f=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});return f(pStart(p))+' – '+f(pEnd(p))+(long&&pEnd(p).slice(0,4)!==today().slice(0,4)?' '+pEnd(p).slice(0,4):'')}
/* lending and borrowing. A debt: {id, dir:'lent'|'bor', name, amount, date, due, old, pays:[{id,a,d}], u}
   lendOut(p) = money that left your pocket in period p because of debts (negative: it came in). "old" is from an earlier version's tick: it skips the first step. Now the date decides. */
const debtLeft=d=>Math.max(0,amtR((+d.amount-(d.pays||[]).reduce((t,x)=>t+(+x.a||0),0))));
const lendMoves=p=>{let out=0,inn=0;for(const d of S.debts||[]){const L=d.dir==='lent';if(!d.old&&pOf(d.date)===p){if(L)out+=+d.amount;else inn+=+d.amount}for(const x of d.pays||[])if(pOf(x.d)===p){if(L)inn+=+x.a;else out+=+x.a}}return{out,inn}};
const lendOut=p=>{const m=lendMoves(p);return m.out-m.inn};
function mergeDebts(a,b,del){const m=new Map(),gone=(x,u)=>!!(del&&del[x]&&del[x]>=(u||0));for(const d of a||[])m.set(d.id,d);
  for(const d of b||[]){const o=m.get(d.id);if(!o){m.set(d.id,d);continue}const w=(d.u||0)>(o.u||0)?d:o,ps=new Map();for(const x of[...(o.pays||[]),...(d.pays||[])])ps.set(x.id,x);m.set(d.id,{...w,pays:[...ps.values()]})}
  return[...m.values()].filter(d=>!gone(d.id,d.u)).map(d=>({...d,pays:(d.pays||[]).filter(x=>!gone(x.id,0))}))}
const goalSaved=p=>(S.goals||[]).reduce((t,g)=>t+(g.adds||[]).filter(a=>pOf(a.d)===p).reduce((s,a)=>s+(+a.a||0),0),0);
/* ---------- repeating monthly payments ----------
   Each payment made from a rule gets the id <rule>_<YYYY-MM>, so two devices that both
   add it produce the same expense and a merge keeps just one. */
const ruleDate=(ym,day)=>ym+'-'+pad(Math.min(day,daysIn(ym)));
/* a rule repeats on a date (day) or on a weekday: nth 1–4 or -1 for the last, wd 0 = Sunday */
const nthDate=(ym,nth,wd)=>{const[y,m]=ym.split('-').map(Number),f=new Date(Date.UTC(y,m-1,1)).getUTCDay();let d=1+(wd-f+7)%7;if(nth>0)d+=7*(nth-1);else while(d+7<=daysIn(ym))d+=7;return ym+'-'+pad(d)};
const ruleOn=(r,ym)=>r.nth?nthDate(ym,r.nth,r.wd):ruleDate(ym,r.day);
const NTHS={1:'first',2:'second',3:'third',4:'fourth','-1':'last'},WDS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const ruleWhen=r=>r.nth?'on the '+NTHS[r.nth]+' '+WDS[r.wd]:'on the '+ord(r.day);
const wdOf=d=>{const day=+d.slice(8),[y,m]=d.split('-').map(Number);return{wd:new Date(Date.UTC(y,m-1,day)).getUTCDay(),nth:day+7>daysIn(ymOf(d))?-1:Math.ceil(day/7)}};
const ruleDone=r=>!!(r.count&&mdiff(ymOf(r.start),r.last)+1>=r.count);
function runRules(){const td=today(),now=Date.now();let n=0;
  for(const r of S.rules||[]){if(r.stopped)continue;let guard=0;
    while(guard++<600){const ym=addM(r.last,1);if(r.count&&mdiff(ymOf(r.start),ym)+1>r.count)break;const d=ruleOn(r,ym);if(d>td)break;
      const id=r.id+'_'+ym,L=r.type==='in'?N:E;if(!L.some(e=>e.id===id)&&!(S.deleted||{})[id])L.push({id,amount:r.amount,date:d,cat:r.cat,note:r.note,rule:r.id,u:now,...(r.pay?{pay:r.pay}:{})});
      r.last=ym;n++}}
  return n}
function upcoming(p){const td=today(),a=pStart(p),b=pEnd(p),out=[];
  for(const r of S.rules||[]){if(r.stopped)continue;
    for(const ym of[...new Set([ymOf(a),ymOf(b)])]){if(mdiff(r.last,ym)<1||mdiff(ymOf(r.start),ym)<0)continue;if(r.count&&mdiff(ymOf(r.start),ym)+1>r.count)continue;
      const d=ruleOn(r,ym);if(d>td&&d>=a&&d<=b)out.push({r,date:d})}}
  return out.sort((x,y)=>x.date.localeCompare(y.date))}
const upOut=p=>upcoming(p).filter(x=>x.r.type!=='in');
const rName=r=>r.note||(r.type==='in'?inById(r.cat).name:cById(r.cat).name);
function mergeRules(a,b){const m=new Map();for(const r of a||[])m.set(r.id,r);
  for(const r of b||[]){const o=m.get(r.id);if(!o){m.set(r.id,r);continue}const w=(r.u||0)>(o.u||0)?r:o;m.set(r.id,{...w,last:mdiff(o.last,r.last)>0?r.last:o.last})}
  return[...m.values()]}
/* ---------- letter badges ---------- */
const BPAL=['#1b7f4c','#c62828','#1565c0','#e65100','#6a1b9a','#00838f','#ad1457','#5d4037','#455a64','#7c6f00'];
const placeKey=n=>String(n||'').toLowerCase().replace(/[^a-z0-9&]+/g,' ').trim().split(' ')[0]||'';
const badgeCol=k=>(S.badges||{})[k]||BPAL[[...k].reduce((h,ch)=>(h*31+ch.charCodeAt(0))>>>0,7)%BPAL.length];
function badge(note,plain){const k=placeKey(note);if(!k)return'';const L=esc(String(note).trim().charAt(0).toUpperCase());
  return plain?'<span class="bdg" style="background:'+badgeCol(k)+'">'+L+'</span>'
   :'<button type="button" class="bdg" data-bdg="'+esc(k)+'" data-bn="'+esc(note)+'" style="background:'+badgeCol(k)+'" title="Change colour" aria-label="Change colour for '+esc(note)+'">'+L+'</button>'}
function recurring(){
  // the same description in at least 2 of the last 3 months, at a similar amount
  const ms=[0,1,2].map(k=>addM(ymOf(today()),-k)),by={};
  for(const e of E){if(!e.note||!ms.includes(ymOf(e.date)))continue;const k=e.note.toLowerCase().trim();(by[k]=by[k]||[]).push(e)}
  const out=[];for(const[k,xs]of Object.entries(by)){const months=new Set(xs.map(x=>ymOf(x.date)));if(months.size<2)continue;
    const per=[...months].map(m=>sum(xs.filter(x=>ymOf(x.date)===m)));const mn=Math.min(...per),mx=Math.max(...per);
    if(xs.length<=months.size+1&&mx<=mn*1.15+0.5){const latest=xs.sort((a,b)=>b.date.localeCompare(a.date))[0];out.push({name:latest.note,amount:+latest.amount})}}
  return out.sort((a,b)=>b.amount-a.amount);
}
function insights(){
  const out=[],rows=monthRows(view),tot=sum(rows),isCur=view===pOf(today());
  const prevMs=[1,2,3,4,5,6].map(k=>addM(view,-k)).filter(m=>monthRows(m).length);
  const avg=prevMs.length?sum(prevMs.map(m=>({amount:sum(monthRows(m))})))/prevMs.length:0;
  if(isCur&&rows.length){const day=pDay(),dim=pLen(view),recN0=new Set(recurring().map(r=>r.name.toLowerCase().trim())),fixed=sum(rows.filter(e=>e.rule||recN0.has((e.note||'').toLowerCase().trim()))),upc=upOut(view).reduce((t,x)=>t+(+x.r.amount||0),0);
    if(day>=3&&day<dim){const proj=(tot-fixed)/day*dim+fixed+upc;const d=avg?Math.round((proj-avg)/avg*100):null;
      out.push({k:d>10?'bad':d<-10?'good':'',t:'On track for '+money(proj,0),s:'At this pace, by the end of '+(MS()===1?mName(view):'this pay month')+'.'+(d!==null?' That is '+Math.abs(d)+'% '+(d>=0?'above':'below')+' your average month ('+money(avg,0)+').':'')})}}
  else if(avg&&tot){const d=Math.round((tot-avg)/avg*100);out.push({k:d>10?'bad':d<-10?'good':'',t:(d>=0?'+':'')+d+'% vs your average',s:money(tot,0)+' compared with an average month of '+money(avg,0)+'.'})}
  if(isCur){const up=upOut(view);if(up.length){const t=up.reduce((a,x)=>a+(+x.r.amount||0),0);out.push({k:'',t:'Still to come: '+money(t,0),s:up.slice(0,4).map(x=>(x.r.note||cById(x.r.cat).name)+' on the '+ord(+x.date.slice(8))).join(', ')+(up.length>4?' and '+(up.length-4)+' more':'')+'.'})}}
  {const tin=sum(N.filter(e=>pOf(e.date)===view)),sav=goalSaved(view),lo=lendOut(view),left=tin-tot-sav-lo;
   if(tin>0){if(isCur){const dl=pLen(view)-pDay()+1;
       if(left<0)out.push({k:'bad',t:'More went out than came in',s:money(-left,0)+' more than came in this month'+(sav>0||lo>0?' (counting '+[sav>0?money(sav,0)+' put into goals':'',lo>0?money(lo,0)+' lent or paid back':''].filter(Boolean).join(' and ')+')':'')+'.'});
       else out.push({k:left<tin*.05?'bad':'good',t:money(left,0)+' left to spend',s:'About '+money(left/dl,0)+' a day for the next '+dl+' day'+(dl===1?'':'s')+'.'})}
     else{const rate=Math.round((tin-tot)/tin*100);out.push({k:rate>=10?'good':rate<0?'bad':'',t:rate>=0?'You kept '+rate+'% of your income':'You spent more than you earned',s:money(tin,0)+' came in and '+money(tot,0)+' went out.'})}}}
  // category spikes and drops vs the previous 3 months that have data
  const base=prevMs.slice(0,3);
  if(base.length){const cur={},hist={};
    for(const e of rows)cur[e.cat]=(cur[e.cat]||0)+(+e.amount);
    for(const m of base)for(const e of monthRows(m))hist[e.cat]=(hist[e.cat]||0)+(+e.amount)/base.length;
    const scale=isCur?Math.min(1,pDay()/pLen(view)):1;
    const spikes=[],drops=[];
    for(const id of new Set([...Object.keys(cur),...Object.keys(hist)])){const v=cur[id]||0,a=hist[id]||0,c=cById(id);
      if(a>0&&v>=a*1.5&&v-a>=20)spikes.push({c,v,a,r:v/a});else if(!a&&v>=50)spikes.push({c,v,a:0,r:99});
      else if(!isCur&&a>=30&&v<=a*.6)drops.push({c,v,a,r:v/a});else if(isCur&&a>=30&&scale>.8&&v<=a*.6)drops.push({c,v,a,r:v/a})}
    spikes.sort((x,y)=>y.v-y.a-(x.v-x.a)).slice(0,2).forEach(x=>out.push({k:'bad',t:x.c.name+(x.a?' is '+(x.r).toFixed(1).replace('.0','')+'× usual':' is new'),s:money(x.v,0)+(x.a?' this month against a usual '+money(x.a,0)+'.':' this month, with nothing in the 3 months before.')}));
    drops.sort((x,y)=>(y.a-y.v)-(x.a-x.v)).slice(0,1).forEach(x=>out.push({k:'good',t:'Less on '+x.c.name,s:money(x.v,0)+' against a usual '+money(x.a,0)+': '+money(x.a-x.v,0)+' saved.'}))}
  // monthly limits
  const lim=S.limits||{},byCat={};for(const e of rows)byCat[e.cat]=(byCat[e.cat]||0)+(+e.amount);
  const lw=Object.entries(lim).filter(([id,l])=>l>0).map(([id,l])=>({c:cById(id),v:byCat[id]||0,l})).filter(x=>x.v>=x.l*.9).sort((a,b)=>b.v/b.l-a.v/a.l);
  lw.slice(0,2).forEach(x=>out.push({k:'bad',t:(x.v>x.l?'Over your ':'Close to your ')+x.c.name+' limit',s:money(x.v,0)+' of '+money(x.l,0)+(x.v>x.l?': '+money(x.v-x.l,0)+' over.':': '+money(x.l-x.v,0)+' left.')}));
  const rec=recurring();if(rec.length){const t=sum(rec);out.push({k:'',t:money(t,0)+' a month is regular payments',s:rec.length+' repeating: '+rec.slice(0,4).map(r=>r.name).join(', ')+(rec.length>4?' and more':'')+'.'})}
  // weekday habit over the last 90 days, without regular payments
  const recN=new Set(rec.map(r=>r.name.toLowerCase().trim())),cut=new Date(Date.now()-90*864e5).toISOString().slice(0,10);
  const wd=[0,0,0,0,0,0,0];let wt=0;for(const e of E)if(e.date>=cut&&!recN.has((e.note||'').toLowerCase().trim())){const d=new Date(e.date+'T12:00').getDay();wd[d]+=+e.amount;wt+=+e.amount}
  if(wt>0){const i=wd.indexOf(Math.max(...wd)),share=wd[i]/wt;if(share>=.2){const nm=['Sundays','Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays'][i];out.push({k:'',t:'You spend most on '+nm,s:Math.round(share*100)+'% of day-to-day spending in the last 90 days falls on '+nm+'.'})}}
  const big=rows.filter(e=>!recN.has((e.note||'').toLowerCase().trim())).sort((a,b)=>b.amount-a.amount)[0];
  if(big)out.push({k:'',t:'Biggest one-off: '+money(+big.amount,0),s:(big.note||cById(big.cat).name)+' on '+new Date(big.date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'})+'.'});
  if(dek&&S.rk&&!S.rkOk)out.push({k:'bad',t:'Save your spare key',s:'Without it, a forgotten password means your data is lost for good. Open More, then Backup and security.'});
  const lb=S.lastBackup?Math.floor((Date.now()-S.lastBackup)/864e5):null;
  if((E.length||N.length)&&!autoOK&&(lb===null||lb>=7))out.push({k:'bad',t:lb===null?'No backup yet':'Last backup '+lb+' days ago',s:'Save a backup file so a broken or lost device does not cost you your records.'});
  return out;
}

/* ================= rendering ================= */
function arc(cx,cy,r0,r1,a0,a1){const p=(r,a)=>[cx+r*Math.sin(a),cy-r*Math.cos(a)];const L=a1-a0>Math.PI?1:0;
  const[x0,y0]=p(r1,a0),[x1,y1]=p(r1,a1),[x2,y2]=p(r0,a1),[x3,y3]=p(r0,a0);
  return'M'+x0+' '+y0+'A'+r1+' '+r1+' 0 '+L+' 1 '+x1+' '+y1+'L'+x2+' '+y2+'A'+r0+' '+r0+' 0 '+L+' 0 '+x3+' '+y3+'Z'}
/* "December 2026" when it fits beside the name, "Dec 2026" when it does not */
function fitMonth(){const el=$('mon'),hd=document.querySelector('header .top');hd.classList.toggle('tight',MS()!==1&&narrow()&&!$('monnav').hidden);if(MS()!==1){el.textContent=pName(view,!narrow());return}el.textContent=mName(view,true);if(!narrow())return;
  const b=document.querySelector('.brand'),t=document.querySelector('header .top');if(!$('monnav').hidden&&b.clientWidth&&(b.scrollWidth>b.clientWidth+1||t.scrollWidth>t.clientWidth+1))el.textContent=new Date(view+'-01T12:00').toLocaleDateString('en-GB',{month:'short',year:'numeric'})}
addEventListener('resize',()=>requestAnimationFrame(fitMonth));
function render(){
  fitMonth();requestAnimationFrame(fitMonth);$('cur').value=S.currency;$('idle').value=String(S.idle??10);
  const rows=monthRows(view),tot=sum(rows),prev=sum(monthRows(addM(view,-1)));
  $('total').textContent=money(tot);
  if(prev>0&&tot>0){const p=Math.round((tot-prev)/prev*100);$('chg').innerHTML='<span class="'+(p>0?'up':'down')+'" style="font-weight:700">'+(p>0?'▲ ':'▼ ')+Math.abs(p)+'%</span> <span style="color:var(--mute)">vs '+esc(MS()===1?mName(addM(view,-1)):'last month')+' ('+esc(money(prev,0))+')</span>'}
  else $('chg').textContent=rows.length?'':'Nothing recorded this month yet';
  const isCur=view===pOf(today()),days=isCur?pDay():pLen(view);
  const byG={},byC={};for(const e of rows){const c=cById(e.cat);byG[c.group]=(byG[c.group]||0)+(+e.amount);byC[c.id]=(byC[c.id]||0)+(+e.amount)}
  const gs=groups().map(g=>({...g,v:byG[g.id]||0})).filter(g=>g.v>0).sort((a,b)=>b.v-a.v);
  const bigC=Object.entries(byC).sort((a,b)=>b[1]-a[1])[0];
  $('figs').innerHTML=[[money(tot/Math.max(days,1)),'per day on average'],[String(rows.length),rows.length===1?'expense':'expenses'],[gs[0]?esc(gs[0].name):'–','biggest group'],[bigC?esc(cById(bigC[0]).name):'–','top category']].map(([b,s])=>'<div class="fig"><b>'+b+'</b><span>'+s+'</span></div>').join('');
  // donut
  let a=0;const segs=gs.map(g=>{const a0=a,a1=a+g.v/tot*Math.PI*2;a=a1;return'<path d="'+arc(100,100,62,96,a0,Math.max(a0+.0001,a1-(gs.length>1?.012:0)))+'" fill="'+g.color+'"><title>'+esc(g.name)+' '+esc(money(g.v,0))+'</title></path>'}).join('');
  $('donut').innerHTML='<svg viewBox="0 0 200 200" role="img" aria-label="Share of spending by group">'+(gs.length===1?'<circle cx="100" cy="100" r="79" fill="none" stroke="'+gs[0].color+'" stroke-width="34"><title>'+esc(gs[0].name)+'</title></circle>':gs.length?segs:'<circle cx="100" cy="100" r="79" fill="none" stroke="var(--soft)" stroke-width="34"/>')+'</svg><div class="c"><b>'+(gs[0]?Math.round(gs[0].v/tot*100)+'%':'–')+'</b><span>'+(gs[0]?'goes on '+esc(gs[0].name):'no spending yet')+'</span></div>';
  $('rows').onclick=ev=>{const r=ev.target.closest('.row');if(r)r.classList.toggle('open')};
  $('rows').innerHTML=gs.map(g=>{const sub=cats().filter(c=>c.group===g.id&&byC[c.id]).sort((a,b)=>byC[b.id]-byC[a.id]).map(c=>esc(catIcon(c))+' '+esc(c.name)+' '+esc(money(byC[c.id],0))).join(' · ');
    return'<div class="row"><i class="dot" style="background:'+g.color+'"></i><span class="nm">'+esc(gIcon(g))+' '+esc(g.name)+'</span><span class="pc">'+Math.round(g.v/tot*100)+'%</span><span class="amt">'+esc(money(g.v))+'</span><span class="sub">'+sub+'</span></div>'}).join('')||'<p class="note" style="margin:0">Add an expense and the breakdown by group appears here.</p>';
  renderSubStats(rows);renderIO();renderStiles(rows,tot,gs);
  // insights
  const ins=insights();lastIns=ins.length;
  $('ins').innerHTML=ins.length?ins.map(i=>'<div class="in '+i.k+'"><b>'+esc(i.t)+'</b>'+esc(i.s)+'</div>').join(''):'<div class="in">Once you have a few weeks of expenses, patterns and warnings show up here.</div>';
  // list
  if(dayF&&pOf(dayF)!==view)dayF=null;
  const q=$('q').value.trim().toLowerCase(),qr=$('qr').value,searching=!!q||qr!=='p';
  const inS=new Set(N);let L=searching?searchRows(q,qr):dayF?rows.filter(e=>e.date===dayF):rows.concat(N.filter(e=>pOf(e.date)===view));
  if(!dayF||searching)L=L.filter(e=>hf==='all'||(hf==='in')===inS.has(e));
  L.sort((a,b)=>b.date.localeCompare(a.date)||(b.u||0)-(a.u||0));
  document.querySelectorAll('#hf button').forEach(b=>b.classList.toggle('on',b.dataset.hf===(dayF&&!searching?'out':hf)));
  $('listh').innerHTML=searching?'Search results':dayF?'Expenses on '+esc(new Date(dayF+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'}))+' <button type="button" class="link" data-allm="1" style="font-size:15px">show whole month</button>':(hf==='in'?'Money in, ':hf==='out'?'Spent in ':'History, ')+esc(pName(view,true));
  {const Li=L.filter(e=>inS.has(e)),Lo=L.filter(e=>!inS.has(e)),bits=[];if(Lo.length)bits.push('Spent <b>'+esc(money(sum(Lo)))+'</b>');if(Li.length)bits.push('Money in <b class="down">'+esc(money(sum(Li)))+'</b>');
  $('qsum').hidden=!searching&&!L.length;$('qsum').innerHTML=(searching?L.length+' found'+(bits.length?' · ':''):'')+bits.join(' · ')+(searching?' <button type="button" class="link" id="qclear">Clear search</button>':'')}
  const yNow=today().slice(0,4);
  $('list').innerHTML=L.map(e=>{const isI=inS.has(e),c=isI?inById(e.cat):cById(e.cat);return'<tr class="er'+(e.id===editing?' on':'')+'" data-row="'+esc(e.id)+'" tabindex="0" title="Tap to change"><td class="d">'+esc(new Date(e.date+'T12:00').toLocaleDateString('en-GB',e.date.slice(0,4)===yNow?{day:'numeric',month:'short'}:{day:'numeric',month:'short',year:'2-digit'}))+'</td><td>'+(e.note?badge(e.note):'')+esc(e.note||'–')+(e.rule?' <span title="Repeats every month">🔁</span>':'')+'<small class="lc">'+esc(isI?c.icon:catIcon(c))+' '+esc(c.name)+esc(subLbl(e,isI))+'</small></td><td class="tc"><span class="chip"><span class="ic">'+esc(isI?c.icon:catIcon(c))+'</span>'+esc(c.name)+esc(subLbl(e,isI))+'</span></td><td class="n'+(isI?' down':'')+'">'+(isI?'+ ':'')+(payOf(e.pay)&&!isI?'<span class="pm" title="'+esc(payOf(e.pay).name)+'">'+esc(payOf(e.pay).icon)+'</span> ':'')+esc(money(+e.amount))+'</td><td class="act" style="white-space:nowrap"><button class="link" data-ed="'+esc(e.id)+'">Edit</button><button class="link" data-del="'+esc(e.id)+'">Delete</button></td></tr>'}).join('');
  $('empty').innerHTML=L.length?'':searching?'<div class="empty">Nothing matches your search.</div>':'<div class="empty">'+(hf==='in'?'No money in for ':'Nothing in ')+esc(pName(view,true))+' yet.'+(E.length?'':'<br><br><button type="button" id="seed">Try it with example entries</button>')+'</div>';
  if($('seed'))$('seed').onclick=()=>{E=E.concat(sampleData());N=N.concat(sampleInc());changed()};
  // trend
  const ms=Array.from({length:12},(_,i)=>addM(view,i-11)),vals=ms.map(x=>sum(monthRows(x))),mx=Math.max(...vals,1);
  const nz=vals.filter(v=>v>0),av=nz.length?sum(nz.map(v=>({amount:v})))/nz.length:0;
  $('trend').innerHTML=ms.map((x,i)=>'<button type="button" class="col'+(x===view?' on':'')+'" data-m="'+x+'" title="'+esc(pName(x,true))+': '+esc(money(vals[i],0))+'"><small>'+(vals[i]?esc(short(vals[i])):'')+'</small><i style="height:'+(vals[i]/mx*85)+'%"></i></button>').join('')+(av?'<div class="avg" style="bottom:'+(av/mx*85*0.01*100)+'%"><span>avg '+esc(money(av,0))+'</span></div>':'');
  $('tlab').innerHTML=ms.map(x=>'<span>'+esc(mName(x).slice(0,3))+'</span>').join('');
  $('clearsample').hidden=!E.concat(N).some(e=>e.sample);
  seenDay=today();freshDay();fillCats();renderGroups();renderRules();renderMore();renderGoals();renderDebts();renderMoney(rows);renderLimits(rows);renderHome(rows,tot,gs);renderPrefs();renderPay();renderCal(rows);renderYear();if(tab==='more'&&sub==='find')renderFind();renderSafe();
}
function renderCal(rows){
  const a0=pStart(view),b0=pEnd(view),first=(new Date(a0+'T12:00').getDay()+6)%7,byD={};
  for(const e of rows)byD[e.date]=(byD[e.date]||0)+(+e.amount);
  // scale on day-to-day spending so one rent day does not wash out the rest
  const vals=Object.values(byD).sort((a,b)=>a-b),cap=vals.length?vals[Math.floor((vals.length-1)*.9)]:1,td=today();
  let h=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>'<span class="wd">'+d+'</span>').join('')+'<span class="pad"></span>'.repeat(first);
  for(let k=a0,g=0;k<=b0&&g<40;k=addDay(k,1),g++){const d=+k.slice(8),v=byD[k]||0,x=v?Math.round(12+Math.min(1,v/cap)*78):0;
    h+='<button type="button" data-day="'+k+'" class="'+(x>55?'hot ':'')+(k===dayF?'sel ':'')+(k===td?'today':'')+'" style="background:'+(v?'color-mix(in srgb,var(--acc2) '+x+'%,var(--bg))':'var(--bg)')+'" title="'+esc(money(v))+'"><span>'+(d===1&&k!==a0?esc(mName(ymOf(k)))+' 1':d)+'</span><small>'+(v?esc(v>=10000||symOf().length>1?short(v):money(v,0)):'')+'</small></button>'}
  $('cal').innerHTML=h;$('calh').textContent='Spending by day in '+(MS()===1?mName(view):pName(view));
}
function renderLimits(rows){
  const lim=S.limits||{},byC={};for(const e of rows)byC[e.cat]=(byC[e.cat]||0)+(+e.amount);
  const isCur=view===pOf(today()),frac=isCur?pDay()/pLen(view):1;
  const xs=Object.entries(lim).filter(([id,l])=>l>0&&cats().some(c=>c.id===id)).map(([id,l])=>({c:cById(id),v:byC[id]||0,l})).sort((a,b)=>b.v/b.l-a.v/a.l);
  limRows=xs;$('limits').previousElementSibling.hidden=!xs.length;
  $('limits').innerHTML=xs.length?xs.map(x=>slimRow('data-le="'+esc(x.c.id)+'"',catIcon(x.c)+' '+x.c.name,x.v,x.l,isCur&&x.v<=x.l&&x.v/frac>x.l*1.05?'fast':'')).join(''):'<div class="empty">No limits yet. Set how much you want to spend on something each month, for example eating out, and the app tells you when you get close.</div>';
}
let limRows=[];
/* one slim line with its bar: used by Monthly limits and Budget plan. Tap it to change it. */
function slimRow(attr,name,v,l,extra){const r=l>0?v/l:0,col=r>1?'var(--red)':r>=.8?'var(--amber)':'var(--acc2)';
  return'<button type="button" class="srw" '+attr+'><span class="sn">'+esc(name)+'</span><span class="sv'+(r>1?' warn':'')+'">'+(r>1?esc(money(v-l,0))+' over':esc(money(v,0))+' of '+esc(money(l,0)))+'</span><span class="se" aria-label="Change">✏️</span><span class="sb"><i style="width:'+Math.min(100,r*100).toFixed(1)+'%;background:'+col+'"></i></span>'+(extra==='fast'?'<small>At this pace you will go over</small>':'')+'</button>'}
function renderYear(){
  const y=+view.slice(0,4),mm=+view.slice(5,7),lastM=view===ymOf(today())?mm:mm;
  const inP=(e,yr)=>e.date.slice(0,4)===String(yr)&&+e.date.slice(5,7)<=lastM;
  const per=yr=>{const o={};for(const e of E)if(inP(e,yr)){const g=cById(e.cat).group;o[g]=(o[g]||0)+(+e.amount)}return o};
  const a=per(y-1),b=per(y),ta=Object.values(a).reduce((s,v)=>s+v,0),tb=Object.values(b).reduce((s,v)=>s+v,0);
  const span=lastM===1?mName(y+'-01'):mName(y+'-01')+'–'+mName(view);
  $('yrh').textContent=span+' '+y+' against '+span+' '+(y-1);$('yk0').textContent=String(y-1);$('yk1').textContent=String(y);
  if(!tb&&!ta){$('yrsum').textContent='No expenses recorded for these months yet.';$('year').innerHTML='';return}
  const d=ta?Math.round((tb-ta)/ta*100):null;
  $('yrsum').innerHTML='<b>'+esc(money(tb,0))+'</b> so far this year'+(ta?', against '+esc(money(ta,0))+' in the same months of '+(y-1)+': <span class="'+(d>0?'up':'down')+'" style="font-weight:700">'+(d>0?'+':'')+d+'%</span>.':'. Nothing is recorded for '+(y-1)+' yet, so the comparison fills in as older entries are added.');
  const gs=groups().filter(g=>a[g.id]||b[g.id]).sort((p,q)=>(b[q.id]||0)-(b[p.id]||0)),mx=Math.max(1,...gs.map(g=>Math.max(a[g.id]||0,b[g.id]||0)));
  const wd=symOf().length>1||mx>=10000,yv=v=>wd&&v>=1000?short(v):money(v,0);
  $('year').innerHTML=gs.map(g=>{const va=a[g.id]||0,vb=b[g.id]||0,ch=va?Math.round((vb-va)/va*100):null;
    return'<div class="yr"><span class="nm">'+esc(gIcon(g))+' '+esc(g.name)+'</span><div class="bars"><div><i style="width:'+(va/mx*(wd?66:80))+'%;background:var(--mute)"></i>'+esc(yv(va))+'</div><div><i style="width:'+(vb/mx*(wd?66:80))+'%;background:var(--acc2)"></i>'+esc(yv(vb))+'</div></div><span class="ch '+(ch===null?'':ch>0?'up':'down')+'">'+(ch===null?'new':(ch>0?'+':'')+ch+'%')+'</span></div>'}).join('');
}
function renderSafe(){
  const lb=S.lastBackup;$('bkstatus').innerHTML=lb?'Last backup: <span class="'+(Date.now()-lb>7*864e5?'warn':'ok')+'">'+esc(new Date(lb).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}))+'</span>. Copy the file to a USB stick or your other device.':'<span class="warn">No backup yet.</span> A backup file goes to your Downloads folder. Keep a copy somewhere other than this device.';
  if(!fsOK){$('autostatus').textContent='Works in Chrome or Edge: it keeps a backup file updated after every change. Your current browser does not support this, so save backups by hand.';$('autoBtn').hidden=true;$('autoOff').hidden=true}
  else{$('autoBtn').hidden=false;$('autoOff').hidden=!autoH;
    $('autostatus').innerHTML=autoErr?'<span class="warn">'+esc(autoErr)+'</span>':autoH&&autoOK?'<span class="ok">On.</span> Your backup file is updated after every change'+(autoLast?' (last at '+esc(new Date(autoLast).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))+')':'')+'. Put it on a USB stick or a second drive for real safety.':autoH?'<span class="warn">Paused.</span> Your browser needs your OK again after it restarts.':'Pick a file once and it is kept up to date after every change. Choose a USB stick or second drive if you can.';
    $('autoBtn').textContent=autoH&&!autoOK?'Resume automatic backup':autoH?'Choose a different file':'Choose backup file'}
  $('secstatus').innerHTML=cryptoOK?'<span class="ok">On.</span> Everything on this device and in your backups is encrypted (AES-256) with your password.':'<span class="warn">Encryption is not available here.</span>';
  $('lockNow').hidden=!dek;$('idle').disabled=!dek;
  $('biostatus').innerHTML=!bioAvail?'This device has no fingerprint or face unlock that the browser can use. Your password protects everything.':bioWrap?'<span class="ok">On for this device.</span> Your password still works too. Turn it on separately on each device.':'Unlock with your fingerprint or face instead of typing the password. Your fingerprint never leaves this device.';
  $('bioBtn').hidden=!bioAvail;$('bioBtn').textContent=bioWrap?'Turn off fingerprint unlock':'Turn on fingerprint unlock';
  $('rkstatus').innerHTML=!S.rk?'Made when you set your password. It is the only way back in if you forget your password.':S.rkOk?'<span class="ok">Saved.</span> Keep it somewhere safe, away from this device. It is the only way back in if you forget your password.':'<span class="warn">Not saved yet.</span> Without it, a forgotten password means your data is lost for good.';
  $('rkShow').hidden=!S.rk;$('rkNew').hidden=!S.rk;
}
function fillCats(){
  const keep=$('cat').value;
  $('cat').innerHTML=groups().map(g=>{const cs=cats().filter(c=>c.group===g.id);return cs.length?'<optgroup label="'+esc(g.name)+'">'+cs.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>').join('')+'</optgroup>':''}).join('')+'<option value="__new">+ New category…</option>';
  if(keep&&[...$('cat').options].some(o=>o.value===keep))$('cat').value=keep;

  const kg=$('ncgroup').value;$('ncgroup').innerHTML=groups().map(g=>'<option value="'+esc(g.id)+'">'+esc(gIcon(g))+' '+esc(g.name)+'</option>').join('');if(kg)$('ncgroup').value=kg;
  renderTiles();
}
/* category picker: icon tiles, most-used first */
function renderTiles(){
  if(inc){$('tiles').innerHTML=INCATS.map(c=>'<button type="button" class="tile'+(c.id===incCat?' sel':'')+'" data-it="'+c.id+'" aria-pressed="'+(c.id===incCat)+'"><span class="ic">'+c.icon+'</span>'+esc(c.name)+'</button>').join('');return}
  const v=$('cat').value,cnt={};for(const e of E)cnt[e.cat]=(cnt[e.cat]||0)+1;
  const tile=c=>'<button type="button" class="tile'+(c.id===v?' sel':'')+'" data-ct="'+esc(c.id)+'" aria-pressed="'+(c.id===v)+'"><span class="ic">'+esc(catIcon(c))+'</span>'+esc(c.name)+'</button>';
  $('allTiles').innerHTML=groups().map(g=>{const cs=cats().filter(c=>c.group===g.id);return cs.length?'<div class="tgh">'+esc(gIcon(g))+' '+esc(g.name)+'</div>'+cs.map(tile).join(''):''}).join('')+'<div class="tgh"></div><button type="button" class="tile more'+(v==='__new'?' sel':'')+'" data-ct="__new"><span class="ic">➕</span>New category</button>';
  const all=cats();let ids=Object.keys(cnt).filter(id=>all.some(c=>c.id===id)).sort((a,b)=>cnt[b]-cnt[a]).slice(0,8);
  for(const d of['groc','eat','cafe','fuel','pt','util','clo','other'])if(ids.length<8&&!ids.includes(d))ids.push(d);
  if(v&&v!=='__new'&&!ids.includes(v)){ids.pop();ids.unshift(v)}
  $('tiles').innerHTML=ids.map(id=>tile(cById(id))).join('')+(v==='__new'?'<button type="button" class="tile sel" data-ct="__new"><span class="ic">➕</span>New</button>':'')+'<button type="button" class="tile more allt" data-ct="__more"><span class="ic">⋯</span>All</button>';
  showSel($('tiles'));
}
/* swipe rows: bring the chosen one into view */
function showSel(row){const x=row.querySelector('.sel');if(!x||!row.clientWidth)return;const pad=row.id==='tiles'?82:10,l=x.offsetLeft-row.offsetLeft,r=l+x.offsetWidth;
  if(l<row.scrollLeft)row.scrollLeft=l-10;else if(r>row.scrollLeft+row.clientWidth-pad)row.scrollLeft=r-row.clientWidth+pad}
function chooseCat(id){if(id==='__more'){$('vCats').hidden=false;$('vCats').scrollTop=0;return}$('vCats').hidden=true;
  $('cat').value=id;$('cat').dispatchEvent(new Event('change'));renderTiles();if(id==='__new')setTimeout(()=>{try{$('ncname').focus();$('newbox').scrollIntoView({block:'center'})}catch(e){}},40)}
/* icon chooser */
let icCb=null;
function pickIcon(cb){icCb=cb;$('icgrid').innerHTML=ICON_SET.map(i=>'<button type="button" data-ic="'+i+'">'+i+'</button>').join('');$('vIcon').hidden=false}
$('icCancel').onclick=()=>{$('vIcon').hidden=true;icCb=null};
/* general dialog: an optional list to choose from and an optional number */
let mvCb=null;
function dlg(o,cb){$('mvTitle').textContent=o.title;$('mvText').textContent=o.text||'';$('mvErr').textContent='';
  $('mvSelF').hidden=!o.options;if(o.options){$('mvLbl').textContent=o.label||'';$('mvSel').innerHTML=o.options.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('');$('mvSel').value=o.value||o.options[0][0]}
  $('mvNumF').hidden=o.num===undefined;if(o.num!==undefined){$('mvNumLbl').textContent=o.numLabel||'';$('mvNum').value=o.num}
  $('mvYes').textContent=o.yes||'OK';mvCb=cb;$('vMove').hidden=false}
$('mvYes').onclick=()=>{const r=mvCb&&mvCb({sel:$('mvSel').value,num:$('mvNum').value});if(r===false)return;$('vMove').hidden=true;mvCb=null};
$('mvNo').onclick=()=>{$('vMove').hidden=true;mvCb=null};
function deleteCat(id){const c=cById(id),n=E.filter(e=>e.cat===id).length,rs=(S.rules||[]).filter(r=>r.cat===id).length;
  const opts=groups().flatMap(g=>cats().filter(x=>x.group===g.id&&x.id!==id).map(x=>[x.id,catIcon(x)+' '+x.name+'  ('+g.name+')']));
  dlg({title:'Delete “'+c.name+'”?',text:n||rs?'It has '+n+' expense'+(n===1?'':'s')+(rs?' and '+rs+' regular payment'+(rs===1?'':'s'):'')+'. Nothing is lost: they move to the category you choose.':'It has no expenses.',
       options:n||rs?opts:null,label:'Move them to',value:'other',yes:'Delete category'},o=>{
    const to=n||rs?o.sel:'other',now=Date.now();
    E=E.map(e=>e.cat===id?{...e,cat:to,u:now}:e);S.rules=(S.rules||[]).map(r=>r.cat===id?{...r,cat:to,u:now}:r);
    S.custom=S.custom.filter(x=>x.id!==id);if(S.limits)delete S.limits[id];if(S.icons)delete S.icons[id];S.su=now;changed();
    toast('Deleted '+c.name+(n?': '+n+' expense'+(n===1?'':'s')+' moved to '+cById(to).name:''),false)})}
function deleteGroup(gid){const g=gById(gid),cs=cats().filter(c=>c.group===gid);
  dlg({title:'Delete the group “'+g.name+'”?',text:cs.length?'Its '+cs.length+' categor'+(cs.length===1?'y':'ies')+' ('+cs.map(c=>c.name).join(', ')+') and their expenses are kept: they move to the group you choose.':'It has no categories.',
       options:cs.length?groups().filter(x=>x.id!==gid).map(x=>[x.id,gIcon(x)+' '+x.name]):null,label:'Move its categories to',value:'other',yes:'Delete group'},o=>{
    const to=cs.length?o.sel:'other';
    for(const c of cs){if(c.def)S.moves={...(S.moves||{}),[c.id]:to};else S.custom=S.custom.map(x=>x.id===c.id?{...x,group:to}:x)}
    S.groups=S.groups.filter(x=>x.id!==gid);S.su=Date.now();changed();toast('Deleted the group '+g.name+(cs.length?': categories moved to '+gById(to).name:''),false)})}
function changeRuleAmount(id){const r=(S.rules||[]).find(x=>x.id===id);if(!r)return;
  dlg({title:'Change “'+rName(r)+'”',text:'The new amount is used from the next payment on. Payments already added keep their amount.',num:r.amount,numLabel:'New amount',yes:'Save'},o=>{
    const v=amtR(parseFloat(String(o.num).replace(',','.')));if(!(v>0)){$('mvErr').textContent='Enter an amount above zero.';return false}
    r.amount=v;r.u=Date.now();changed();toast('From now on: '+money(v)+' '+ruleWhen(r),false)})}
let colKey='';
function pickColour(k,note){colKey=k;const cur=badgeCol(k),L=esc(String(note||k).trim().charAt(0).toUpperCase());
  $('colText').textContent='For “'+note+'” and other entries that start with the same word.';
  $('swatch').innerHTML=BPAL.map(c=>'<button type="button" data-col="'+c+'" class="'+(c===cur?'sel':'')+'" style="background:'+c+'" aria-label="Colour '+c+'">'+L+'</button>').join('');$('vColor').hidden=false}
$('colAuto').onclick=()=>{$('vColor').hidden=true;if(S.badges)delete S.badges[colKey];S.su=Date.now();changed()};
$('colCancel').onclick=()=>{$('vColor').hidden=true};
function renderRules(){const rs=S.rules||[];
  $('rules').innerHTML=rs.length?rs.slice().sort((a,b)=>(a.stopped||ruleDone(a))-(b.stopped||ruleDone(b))||ruleOn(a,addM(a.last,1)).localeCompare(ruleOn(b,addM(b.last,1)))).map(r=>{const rin=r.type==='in',c=rin?inById(r.cat):cById(r.cat),done=ruleDone(r),off=r.stopped||done;
    const paid=mdiff(ymOf(r.start),r.last)+1,next=ruleOn(r,addM(r.last,1));
    const st=r.stopped?'Stopped':done?'Finished: all '+r.count+' paid':'Next on '+new Date(next+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:next.slice(0,4)!==today().slice(0,4)?'numeric':undefined});
    return'<div class="rule'+(off?' off':'')+'"><span class="ic">'+esc(rin?c.icon:catIcon(c))+'</span><div><b>'+esc(r.note||c.name)+' · '+esc(money(r.amount))+'</b><span class="rs">'+(rin?'Money in':esc(c.name))+' · '+ruleWhen(r)+' · '+(r.count?paid+' of '+r.count+' added':'every month')+' · '+esc(st)+'</span></div><div class="ctl">'+
      (off?'<button type="button" class="link" data-rdel="'+esc(r.id)+'">Remove from list</button>':'<button type="button" class="link" data-ramt="'+esc(r.id)+'">✏️ Amount</button><button type="button" class="link" data-rday="'+esc(r.id)+'">📅 Day</button><button type="button" class="link" style="color:var(--red)" data-rstop="'+esc(r.id)+'">Stop</button>')+'</div></div>'}).join('')
   :'<p class="note" style="margin:0">None yet. Rent, a course or a subscription are good ones to set up.</p>'}
/* ================= bank statement import (read on this device only) ================= */
const IMA={date:['completed date','date','transaction date','posted transactions date','posted transaction date','booking date','posting date','value date','trans date','txn date','date posted','posted date','started date'],
  desc:['description','description1','description 1','details','transaction details','narrative','merchant','payee','name','transaction description','particulars','reference','memo','description2','description 2','description3','description 3'],
  amt:['amount','transaction amount','value','amount eur','amount (eur)','amount(eur)'],
  out:['debit','debit amount','paid out','money out','withdrawals','withdrawal','out','debits'],
  inn:['credit','credit amount','paid in','money in','deposits','deposit','in','lodgements','credits'],
  state:['state','status'],fee:['fee','fees']};
const imNorm=h=>String(h||'').toLowerCase().replace(/[._:]/g,' ').replace(/\s+/g,' ').trim();
function parseCSV(text){text=String(text).replace(/^﻿/,'');const first=text.split(/\r?\n/).find(l=>l.trim())||'';
  const delim=[',',';','\t','|'].map(c=>[c,first.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0];
  const rows=[];let row=[],f='',q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
    else if(ch==='"')q=true;else if(ch===delim){row.push(f);f=''}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=ch}
  if(f||row.length){row.push(f);rows.push(row)}
  return rows.filter(r=>r.some(c=>String(c).trim()))}
function autoMap(names){const n=names.map(imNorm),find=list=>{for(const a of list){const i=n.indexOf(a);if(i>=0)return i}return-1};
  const m={date:find(IMA.date),amt:find(IMA.amt),out:find(IMA.out),inn:find(IMA.inn),state:find(IMA.state),fee:find(IMA.fee),date2:-1,desc:[]};
  const d1=n.indexOf('completed date'),d2=n.indexOf('started date');if(d1>=0&&d2>=0)m.date2=d2;
  const dn=n.map((h,i)=>/^description ?\d$/.test(h)?i:-1).filter(i=>i>=0);
  if(dn.length)m.desc=dn;else{const i=find(IMA.desc);if(i>=0)m.desc=[i]}
  return m}
const okMap=m=>m&&m.date>=0&&m.desc&&m.desc.length&&(m.amt>=0||m.out>=0||m.inn>=0);
function findHeader(rows){for(let i=0;i<Math.min(15,rows.length);i++){const n=rows[i].map(imNorm),all=[].concat(...Object.values(IMA));
    if(n.filter(h=>all.includes(h)||/^description ?\d$/.test(h)).length>=2)return{i,names:rows[i],sig:n.join('|'),map:autoMap(rows[i])}}
  const w=Math.max(...rows.slice(0,5).map(r=>r.length)),r0=rows[0],named=r0.every(c=>!/\d{2}/.test(c));
  return named?{i:0,names:r0,sig:r0.map(imNorm).join('|'),map:null}:{i:-1,names:Array.from({length:w},(_,j)=>'Column '+(j+1)),sig:'cols'+w,map:null}}
function pAmt(v){let s=String(v==null?'':v).trim();if(!s)return NaN;const neg=/^\(.*\)$/.test(s)||/^-|-$|^[^0-9]*-/.test(s)||/\bdr\b/i.test(s);
  s=s.replace(/[^0-9.,]/g,'');if(!s)return NaN;const lc=s.lastIndexOf(','),ld=s.lastIndexOf('.');
  if(lc>-1&&ld>-1){s=lc>ld?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'')}else if(lc>-1){const dec=s.length-lc-1;s=dec===1||dec===2?s.replace(',','.'):s.replace(/,/g,'')}
  const x=parseFloat(s);return isNaN(x)?NaN:neg?-x:x}
const MONS={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
function ymd(y,m,d){if(!(y>1990&&y<2100&&m>=1&&m<=12&&d>=1&&d<=31))return null;return y+'-'+pad(m)+'-'+pad(d)}
function dayFirstOf(list){let df=true;for(const v of list){const m=String(v||'').trim().match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.]\d{2,4}/);if(m){if(+m[1]>12)return true;if(+m[2]>12)df=false}}return df}
function pDate(v,df){const s=String(v||'').trim();let m;
  if(m=s.match(/^(\d{4})(\d{2})(\d{2})(?:\d{0,9}(?:\.\d+)?(?:\[.*\])?)?$/))return ymd(+m[1],+m[2],+m[3]);
  if(m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))return ymd(+m[1],+m[2],+m[3]);
  if(m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.'](\d{2,4})/)){let a=+m[1],b=+m[2],y=+m[3];if(y<100)y+=2000;return df?ymd(y,b,a):ymd(y,a,b)}
  if(m=s.match(/^(\d{1,2})[\s-]+([A-Za-z]{3,4})[A-Za-z]*[\s,-]+(\d{2,4})/)){let y=+m[3];if(y<100)y+=2000;return ymd(y,MONS[m[2].toLowerCase()],+m[1])}
  if(m=s.match(/^([A-Za-z]{3,4})[A-Za-z]*\s+(\d{1,2}),?\s+(\d{4})/))return ymd(+m[3],MONS[m[1].toLowerCase()],+m[2]);
  return null}
function csvRecs(rows,hd,m){const data=rows.slice(hd.i+1),df=dayFirstOf(data.map(r=>r[m.date]));
  return data.map(r=>{if(m.state>=0&&r[m.state]&&!/complet|posted|booked|cleared/i.test(r[m.state]))return{skip:true};
    let v;if(m.amt>=0&&m.out<0&&m.inn<0){v=pAmt(r[m.amt]);if(m.fee>=0){const f=pAmt(r[m.fee]);if(f)v-=Math.abs(f)}}
    else{const o=Math.abs(pAmt(r[m.out])||0),i=Math.abs(pAmt(r[m.inn])||0);v=i?i:-o}
    let ds=r[m.date];if(!String(ds||'').trim()&&m.date2>=0)ds=r[m.date2];
    return{date:pDate(ds,df),amount:v,desc:m.desc.map(j=>String(r[j]||'').trim()).filter(Boolean).join(' ')}})}
function parseOFX(t){return t.split(/<STMTTRN>/i).slice(1).map(b=>{const g=tag=>{const m=b.match(new RegExp('<'+tag+'>([^<\\r\\n]*)','i'));return m?m[1].trim():''};
  const nm=g('NAME'),me=g('MEMO');return{date:pDate(g('DTPOSTED'),true),amount:pAmt(g('TRNAMT')),desc:nm&&me&&me!==nm?nm+' '+me:nm||me}})}
function parseQIF(t){const out=[];let cur={};for(const l of t.split(/\r?\n/)){const c=l[0],v=l.slice(1).trim();
    if(c==='D')cur.d=v;else if(c==='T'||c==='U')cur.t=v;else if(c==='P')cur.p=v;else if(c==='M')cur.m=v;else if(c==='^'){if(cur.d)out.push(cur);cur={}}}
  const df=dayFirstOf(out.map(r=>r.d.replace(/'/g,'/')));return out.map(r=>({date:pDate(r.d.replace(/'/g,'/'),df),amount:pAmt(r.t),desc:[r.p,r.m].filter(Boolean).join(' ')}))}
function cleanDesc(s){let t=String(s||'').replace(/\s+/g,' ').trim();
  t=t.replace(/^(VDP|VDC|VDA|POS|D\/D|DD|SO|BP|TFR|CHQ|CARD|CONTACTLESS|DEBIT CARD|PURCHASE)[-\s:*]*(\d{2}[A-Z]{3}\d{0,2}\s+)?/i,'');
  t=t.replace(/\s+\d{4,}$/,'').replace(/\s*\*+\d+$/,'').trim();
  if(t&&t===t.toUpperCase())t=t.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase());
  return t.slice(0,80)||'Bank transaction'}
const hashS=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
let imItems=[],imCtx=null;
function openImport(){imItems=[];imCtx=null;$('imFile').value='';$('imStep1').hidden=false;$('imMap').hidden=true;$('imPrev').hidden=true;$('imAdd').hidden=true;$('imErr').textContent='';$('vImp').hidden=false}
$('impBtn').onclick=openImport;$('imCancel').onclick=()=>{$('vImp').hidden=true;imItems=[];imCtx=null};
$('imFile').onchange=async()=>{const f=$('imFile').files[0];if(!f)return;$('imErr').textContent='';let text;
  try{text=await f.text()}catch(e){$('imErr').textContent='The file could not be read.';return}
  try{const name=f.name.toLowerCase();
    if(/<STMTTRN>/i.test(text)||/\.(ofx|qfx)$/.test(name)){showPreview(parseOFX(text));return}
    if(/^\s*!Type:/im.test(text)||/\.qif$/.test(name)){showPreview(parseQIF(text));return}
    const rows=parseCSV(text);if(rows.length<2)throw 0;const hd=findHeader(rows),saved=(S.imaps||{})[hd.sig],m=okMap(hd.map)?hd.map:saved;
    imCtx={rows,hd};if(okMap(m)){showPreview(csvRecs(rows,hd,m));return}showMap(rows,hd)}
  catch(e){$('imErr').textContent='This does not look like a statement the app can read. Try the CSV download from your online banking.'}};
function showMap(rows,hd){const sample=rows[hd.i+1]||rows[0]||[],opt=(sel)=>'<option value="-1">–</option>'+hd.names.map((n,j)=>'<option value="'+j+'"'+(j===sel?' selected':'')+'>'+esc(String(n).slice(0,30))+(sample[j]?' (e.g. '+esc(String(sample[j]).slice(0,24))+')':'')+'</option>').join('');
  const m=hd.map||{date:-1,desc:[],amt:-1,out:-1,inn:-1};
  $('imD').innerHTML=opt(m.date);$('imT').innerHTML=opt(m.desc[0]??-1);$('imA').innerHTML=opt(m.amt);$('imO').innerHTML=opt(m.out);$('imI').innerHTML=opt(m.inn);
  $('imStep1').hidden=true;$('imMap').hidden=false}
$('imMapGo').onclick=()=>{if(!imCtx)return;const g=id=>+$(id).value,m={date:g('imD'),desc:g('imT')>=0?[g('imT')]:[],amt:g('imA'),out:g('imO'),inn:g('imI'),state:-1,fee:-1,date2:-1};
  if(!okMap(m)){$('imErr').textContent='Choose the date, the description, and either the amount or the money out / money in columns.';return}
  $('imErr').textContent='';imCtx.map=m;showPreview(csvRecs(imCtx.rows,imCtx.hd,m))};
let imSkipped=0;
function showPreview(recs){imItems=[];imSkipped=0;const seen=new Set();
  for(const r of recs){if(r.skip||!r.date||!isFinite(r.amount)||!r.amount){imSkipped++;continue}
    const type=r.amount<0?'out':'in',amt=amtR(Math.abs(r.amount)),note=cleanDesc(r.desc),base='imp_'+hashS(r.date+'|'+r.amount+'|'+r.desc);
    let id=base,k=0;while(seen.has(id))id=base+'_'+(++k);seen.add(id);
    const list=type==='out'?E:N,dup=!!(S.deleted||{})[id]||list.some(e=>e.id===id||(e.date===r.date&&Math.abs(+e.amount-amt)<0.005));
    const atm=type==='out'&&/\b(atm|cash ?withdrawal|cashpoint|cash wdl)\b/i.test(r.desc);
    const g=type==='out'?guessCat(note):null;
    imItems.push({id,type,amt,date:r.date,note,cat:type==='out'?(g?g.id:'other'):(guessInc(note)||'oin'),on:!dup&&!atm,dup,atm})}
  if(!imItems.length){$('imErr').textContent='No transactions were found in this file.';return}
  imItems.sort((a,b)=>b.date.localeCompare(a.date));$('imStep1').hidden=true;$('imMap').hidden=true;$('imPrev').hidden=false;$('imAdd').hidden=false;renderImp()}
function renderImp(){const showIn=$('imIn').checked;
  const outOpts=groups().flatMap(g=>cats().filter(c=>c.group===g.id).map(c=>[c.id,catIcon(c)+' '+c.name])),inOpts=INCATS.map(c=>[c.id,c.icon+' '+c.name]);
  const sel=(list,v)=>list.map(([id,t])=>'<option value="'+esc(id)+'"'+(id===v?' selected':'')+'>'+esc(t)+'</option>').join('');
  $('imRows').innerHTML=imItems.map((x,i)=>(x.type==='in'&&!showIn)?'':'<tr class="'+(x.dup?'dup':'')+'"><td><input type="checkbox" data-imk="'+i+'"'+(x.on?' checked':'')+' aria-label="Include"></td><td class="d">'+esc(new Date(x.date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}))+'</td><td>'+esc(x.note)+'<span class="am '+(x.type==='in'?'down':'')+'">'+(x.type==='in'?'+':'')+esc(money(x.amt))+'</span>'+(x.dup?'<br><small class="warn">Already in your list</small>':x.atm?'<br><small>Cash withdrawal: unticked so it is not counted twice</small>':'')+'</td><td><select data-imc="'+i+'" aria-label="Category">'+sel(x.type==='out'?outOpts:inOpts,x.cat)+'</select></td><td class="n '+(x.type==='in'?'down':'')+'">'+(x.type==='in'?'+':'')+esc(money(x.amt))+'</td></tr>').join('');
  const out=imItems.filter(x=>x.type==='out'),inn=imItems.filter(x=>x.type==='in'),dups=imItems.filter(x=>x.dup).length;
  $('imSum').textContent='Found '+imItems.length+' transaction'+(imItems.length===1?'':'s')+': '+out.length+' money out ('+money(out.reduce((t,x)=>t+x.amt,0))+') and '+inn.length+' money in.'+(dups?' '+dups+' already in your list, so unticked.':'')+(imSkipped?' '+imSkipped+' skipped (pending or unreadable).':'')+' Check the categories, untick anything you do not want, then add.';
  updImpBtn()}
function updImpBtn(){const n=imItems.filter(x=>x.on&&(x.type==='out'||$('imIn').checked)).length;$('imAdd').textContent='Add '+n+' selected';$('imAdd').disabled=!n}
$('imRows').addEventListener('change',e=>{const t=e.target;if(t.dataset.imk){imItems[+t.dataset.imk].on=t.checked;updImpBtn()}if(t.dataset.imc)imItems[+t.dataset.imc].cat=t.value});
$('imIn').addEventListener('change',renderImp);
$('imAll').addEventListener('change',()=>{for(const x of imItems)x.on=$('imAll').checked&&!x.dup;renderImp()});
$('imAdd').onclick=()=>{const now=Date.now(),pay=payOf('card')?'card':S.payDef;let no=0,ni=0,last='';
  for(const x of imItems){if(!x.on||(x.type==='in'&&!$('imIn').checked))continue;
    const e={id:x.id,amount:x.amt,date:x.date,cat:x.cat,note:x.note,imp:true,u:now};
    if(x.type==='out'){E.push({...e,...(pay?{pay}:{})});no++}else{N.push(e);ni++}if(x.date>last)last=x.date}
  if(imCtx&&imCtx.map&&imCtx.hd)S.imaps={...(S.imaps||{}),[imCtx.hd.sig]:imCtx.map};
  $('vImp').hidden=true;imItems=[];if(last)view=pOf(last);changed();
  toast('Added '+no+' expense'+(no===1?'':'s')+(ni?' and '+ni+' income'+(ni===1?'':'s'):'')+'. Now delete the statement file: it is not encrypted.',false)};
/* add a category straight into a group */
let acIconManual=false;
function acIconGuess(){if(acIconManual)return;const n=$('acName').value.trim(),g=n?guessCat(n):null;$('acIcon').textContent=g&&g.id!=='other'?catIcon(cById(g.id)):(GICON[$('acGroup').value]||'📦')}
function openAddCat(gid){$('acGroup').innerHTML=groups().map(g=>'<option value="'+esc(g.id)+'">'+esc(gIcon(g))+' '+esc(g.name)+'</option>').join('');$('acGroup').value=gid;
  $('acName').value='';$('acErr').textContent='';acIconManual=false;acIconGuess();$('vCat').hidden=false;setTimeout(()=>$('acName').focus(),50)}
function saveAddCat(){const name=$('acName').value.trim().slice(0,40);if(!name){$('acErr').textContent='Type a name for the category.';return}
  const ex=cats().find(c=>c.name.toLowerCase()===name.toLowerCase());if(ex){$('acErr').textContent='“'+ex.name+'” already exists under '+gById(ex.group).name+'.';return}
  const g=$('acGroup').value||'other';S.custom=(S.custom||[]).concat({id:'c_'+newId(),name,group:g,kw:'',icon:$('acIcon').textContent||'📦'});S.su=Date.now();
  $('vCat').hidden=true;changed();toast('Added '+name+' to '+gById(g).name,false)}
$('acName').addEventListener('input',acIconGuess);$('acGroup').addEventListener('change',acIconGuess);
$('acName').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();saveAddCat()}});
$('acIcon').onclick=()=>pickIcon(ic=>{$('acIcon').textContent=ic;acIconManual=true});
$('acSave').onclick=saveAddCat;$('acCancel').onclick=()=>{$('vCat').hidden=true};
function renderGroups(){
  $('groups').innerHTML=groups().map(g=>{const n=cats().filter(c=>c.group===g.id).length;return'<button type="button" class="gtile" data-og="'+esc(g.id)+'" style="border-left-color:'+g.color+'"><span class="ic" aria-hidden="true">'+esc(gIcon(g))+'</span><span><b>'+esc(g.name)+'</b><small>'+n+' categor'+(n===1?'y':'ies')+'</small></span></button>'}).join('');
  if(!$('wGroup').hidden)paintGroup();
}
let gOpen=null;
function openGroup(id){gOpen=id;$('wGroup').hidden=false;$('wGroup').scrollTop=0;paintGroup()}
function paintGroup(){const g=groups().find(x=>x.id===gOpen);if(!g){$('wGroup').hidden=true;return}
  const opts='<option value="" selected disabled>Move</option>'+groups().filter(x=>x.id!==gOpen).map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join(''),cs=cats().filter(c=>c.group===g.id);
  $('wgT').textContent=gIcon(g)+' '+g.name;
  $('wgBody').innerHTML='<p class="note" style="margin:0 0 6px">Tap an icon to change it. Tap Move to put a category in another group.</p><ul class="gl">'+(cs.map(c=>'<li><button type="button" class="icb" data-ci="'+esc(c.id)+'" title="Change icon" aria-label="Change icon for '+esc(c.name)+'">'+esc(catIcon(c))+'</button><span>'+esc(c.name)+'</span><select data-mv="'+esc(c.id)+'" aria-label="Move '+esc(c.name)+'">'+opts+'</select>'+(c.def?'':'<button type="button" class="link" style="color:var(--red)" data-dc="'+esc(c.id)+'" aria-label="Delete '+esc(c.name)+'" title="Delete">🗑️</button>')+'</li>').join('')||'<li style="color:var(--mute)">No categories yet</li>')+'</ul><div class="ctl"><button type="button" class="go" data-addcat="'+esc(g.id)+'">+ Add category</button>'+(g.custom?'<button type="button" class="link" style="color:var(--red)" data-dg="'+esc(g.id)+'">Delete group</button>':'')+'</div>';}

/* ================= form and actions ================= */
function updHint(){updHint0();renderSub()}
function updHint0(){if(inc){$('newbox').hidden=true;renderTiles();$('hint').innerHTML='Money in: <b>'+esc(inById(incCat).name)+'</b>';return}const v=$('cat').value;$('newbox').hidden=v!=='__new';renderTiles();if(v==='__new'){$('hint').textContent='';return}const c=cById(v);$('hint').innerHTML=c?'Goes under <b>'+esc(gById(c.group).name)+'</b>':''}
/* suggestions from what you have entered before */
let sugList=[];
function pastNotes(){const m=new Map();
  for(const e of(inc?N:E)){const n=(e.note||'').trim();if(!n)continue;const k=n.toLowerCase();const o=m.get(k)||{note:n,count:0,date:'',amount:0,cat:e.cat};
    o.count++;if(e.date>=o.date){o.date=e.date;o.note=n;o.amount=+e.amount;o.cat=e.cat;o.pay=e.pay}m.set(k,o)}
  return[...m.values()]}
function showSugg(){
  if(editing){$('sugg').hidden=true;return}
  const q=$('note').value.trim().toLowerCase(),all=pastNotes();
  let xs=q?all.filter(o=>{const k=o.note.toLowerCase();return k!==q&&(k.startsWith(q)||k.includes(' '+q))}):all;
  xs.sort((a,b)=>q?(b.note.toLowerCase().startsWith(q)-a.note.toLowerCase().startsWith(q))||b.count-a.count||b.date.localeCompare(a.date):b.count-a.count||b.date.localeCompare(a.date));
  sugList=xs.slice(0,q?6:8);
  if(!sugList.length){$('sugg').hidden=true;return}
  $('sugg').innerHTML='<span class="sl">'+(q?'Tap to use an earlier entry':'Your usual ones')+'</span>'+sugList.map((o,i)=>'<button type="button" data-sg="'+i+'">'+badge(o.note,true)+esc(o.note)+'<small>'+esc(money(o.amount,o.amount%1?2:0))+'</small></button>').join('');
  $('sugg').hidden=false}
function useSugg(i){const o=sugList[i];if(!o)return;
  $('note').value=o.note;if(inc)incCat=o.cat;else $('cat').value=cById(o.cat).id;if(!payTouched&&o.pay&&payOf(o.pay)){curPay=o.pay;renderPay()}catTouched=true;updHint();
  const filled=!$('amt').value;if(filled)$('amt').value=o.amount;
  $('hint').innerHTML+=' · '+(filled?'amount and category':'category')+' from your last “'+esc(o.note)+'” ('+esc(money(o.amount))+' on '+esc(new Date(o.date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}))+')';
  $('sugg').hidden=true;try{$('amt').focus();$('amt').select()}catch(e){}}
$('note').addEventListener('focus',showSugg);
$('note').addEventListener('input',showSugg);
$('sugg').addEventListener('pointerdown',e=>e.preventDefault());   // keep the keyboard open while tapping a suggestion
$('note').addEventListener('input',()=>{if(!inc&&!payTouched&&!editing){const pk=(S.payBy||{})[placeKey($('note').value)];if(pk&&payOf(pk)&&pk!==curPay){curPay=pk;renderPay()}}
  if(catTouched||editing)return;if(inc){const gi=guessInc($('note').value);if(gi){incCat=gi;updHint()}return}const g=guessCat($('note').value);if(g){$('cat').value=g.id;updHint();$('hint').innerHTML+=' · guessed from '+esc(g.hit)}});
$('cat').addEventListener('change',()=>{catTouched=true;updHint();if($('cat').value==='__new'){ncManual=false;$('ncname').value=$('note').value;ncGuess();$('ncname').focus()}});
let ncIconManual=false;
function ncIconGuess(){if(ncIconManual)return;const n=$('ncname').value.trim();const g=n?guessCat(n):null;$('ncicon').textContent=g&&g.id!=='other'?catIcon(cById(g.id)):(GICON[$('ncgroup').value]||'📦')}
$('ncicon').onclick=()=>pickIcon(ic=>{$('ncicon').textContent=ic;ncIconManual=true});
function ncGuess(){if(ncManual){ncIconGuess();return}const g=guessGroup($('ncname').value);$('ncgroup').value=g||'other';$('nchint').innerHTML=g?'Suggested group: <b>'+esc(gById(g).name)+'</b>':($('ncname').value.trim()?'No close match, so it goes in Other. Pick a group if you like.':'');ncIconGuess()}
$('ncname').addEventListener('input',ncGuess);$('ncgroup').addEventListener('change',()=>{ncManual=true;$('nchint').textContent='';ncIconGuess()});
/* the app can stay open past midnight: an untouched date moves on to the new day */
let formDay=null;
function freshDay(){const t=today();if(!editing&&formDay&&formDay!==t&&$('date').value===formDay){$('date').value=formDay=t;if(!repDayManual)$('repday').value=+t.slice(8);repWd();repHint();renderQuick()}}
let seenDay=today();
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;freshDay();const t=today();if(t===seenDay||$('app').hidden)return;if(view===pOf(seenDay))view=pOf(t);seenDay=t;if(runRules())changed();else render()});
function resetForm(){curSub=null;splitOn=false;splitVals={};if(editFrom){const b=editFrom;editFrom=null;show(b,editSub)}editing=null;catTouched=false;ncManual=false;ncIconManual=false;closeSheets();repDayManual=false;repWdManual=false;repMode='d';pickMode('rp','d');$('repwrap').hidden=false;$('repbox').hidden=true;$('repnF').hidden=true;$('form').reset();$('date').value=formDay=today();$('ftitle').textContent='Add an expense';$('save').textContent='Add expense';$('cancel').hidden=true;$('fdel').hidden=true;$('newbox').hidden=true;document.querySelectorAll('tr.er.on').forEach(r=>r.classList.remove('on'));$('cat').value='groc';setMode('out');curPay=payOf(S.payDef)?S.payDef:((S.pays||[])[0]||{}).id;payTouched=false;renderPay();$('calcv').textContent='';$('hint').textContent='Type what it was and the category is picked for you.';$('sugg').hidden=true}
function saveExpense(){
  const amount=amtR(calc($('amt').value));
  if(!(amount>0)||amount>1e9){$('hint').innerHTML='<span class="warn">Enter an amount above zero first.</span>';$('amt').focus();return}
  if(!$('date').value)$('date').value=today();
  if(inc){const old=editing&&N.find(e=>e.id===editing),x={id:editing||newId(),amount,date:$('date').value||today(),cat:incCat,note:$('note').value.trim().slice(0,80),u:Date.now()};
    {const sb=subsOf('in:'+incCat);if(splitLive()&&sb.length>1){const pr=splitRead(amount,sb);if(!pr){openSplit();return}if(pr.length>1)x.parts=pr;else if(pr.length===1)x.sub=pr[0].s}else if(curSub&&sb.some(z=>z.id===curSub))x.sub=curSub}
    const rr=repRead();if(rr===null)return;let rule=null;
    if(!editing&&rr.day){rule={id:'r_'+newId(),type:'in',amount,note:x.note,cat:incCat,day:rr.day,...(rr.nth?{nth:rr.nth,wd:rr.wd}:{}),start:x.date,count:rr.count,last:ymOf(x.date),stopped:false,u:x.u};x.rule=rule.id}
    if(old&&old.sample)x.sample=true;if(old&&old.rule)x.rule=old.rule;
    N=N.filter(e=>e.id!==x.id).concat(x);if(rule){S.rules=(S.rules||[]).concat(rule);runRules()}
    view=pOf(x.date);resetForm();changed();celebrate();toast((old?'Saved ':'Added ')+'income: '+money(amount)+(x.note?' from '+x.note:'')+(rule?' · repeats '+ruleWhen(rule):''),false);return}
  let cat=$('cat').value;
  if(cat==='__new'){const name=$('ncname').value.trim().slice(0,40);if(!name){$('nchint').innerHTML='<span class="warn">Type a name for the new category.</span>';$('ncname').focus();return}
    const ex=cats().find(c=>c.name.toLowerCase()===name.toLowerCase());
    if(ex)cat=ex.id;else{cat='c_'+newId();S.custom=(S.custom||[]).concat({id:cat,name,group:$('ncgroup').value||'other',kw:'',icon:$('ncicon').textContent||'📦'});S.su=Date.now()}}
  const old=editing&&E.find(e=>e.id===editing),wasEdit=!!old;
  const x={id:editing||newId(),amount,date:$('date').value||today(),cat,note:$('note').value.trim().slice(0,80),u:Date.now(),...(curPay?{pay:curPay}:{})};
  {const sb=subsOf(cat);
   if(splitLive()&&sb.length>1){const pr=splitRead(amount,sb);if(!pr){openSplit();return}if(pr.length>1)x.parts=pr;else if(pr.length===1)x.sub=pr[0].s}
   else if(curSub&&sb.some(z=>z.id===curSub))x.sub=curSub}
  let rule=null;
  if(!editing&&$('rep').checked){const rr=repRead();if(rr===null){$('vRep').hidden=false;return}
    rule={id:'r_'+newId(),amount,note:x.note,cat,day:rr.day,...(rr.nth?{nth:rr.nth,wd:rr.wd}:{}),start:x.date,count:rr.count,last:ymOf(x.date),stopped:false,u:x.u,...(curPay?{pay:curPay}:{})};x.rule=rule.id}
  if(old&&old.rule)x.rule=old.rule;
  if(old&&old.sample)x.sample=true;
  E=E.filter(e=>e.id!==x.id).concat(x);if(x.note&&curPay)S.payBy={...(S.payBy||{}),[placeKey(x.note)]:curPay};let extra=0;if(rule){S.rules=(S.rules||[]).concat(rule);extra=runRules()}
  let lm='';{const l=+(S.limits||{})[x.cat]||0,p=pOf(x.date);if(l>0&&p===pOf(today())){const now=sum(monthRows(p).filter(e=>e.cat===x.cat)),was=now-x.amount+(old&&old.cat===x.cat&&pOf(old.date)===p?+old.amount:0);if(now>l&&was<=l)lm='. That\'s '+money(now-l,0)+' over your '+cById(x.cat).name+' limit'}}
  view=pOf(x.date);resetForm();changed();celebrate();
  const stk=!wasEdit&&S.friendly!==false&&x.date===today()?streak():0;
  toast((wasEdit?'Saved ':'Added ')+money(amount)+(x.note?' for '+x.note:'')+lm+(lm?'':[7,14,21,30,60,100,200,365].includes(stk)?' · 🔥 '+stk+' days in a row!':'')+(rule?' · repeats '+ruleWhen(rule)+(extra?' (also added the '+extra+' payment'+(extra===1?'':'s')+' due since then)':''):''),false)}
let repDayManual=false;
let repMode='d',repWdManual=false;
function pickMode(p,m){$(p+'D').hidden=m==='w';$(p+'W').hidden=m!=='w';$(p+'seg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.rm===m))}
function repRead(){if(!$('rep').checked)return{};const wk=repMode==='w',day=wk?+($('date').value||today()).slice(8):Math.round(+$('repday').value);if(!(day>=1&&day<=31)){$('rephint').innerHTML='<span class="warn">Choose a day between 1 and 31.</span>';$('repday').focus();return null}
  let count=null;if($('replen').value==='n'){count=Math.round(+$('repn').value);if(!(count>=2&&count<=600)){$('rephint').innerHTML='<span class="warn">Enter how many payments, 2 or more.</span>';$('repn').focus();return null}}return wk?{day,count,nth:+$('rpnth').value,wd:+$('rpwd').value}:{day,count}}
/* money in / money out */
let inc=false,incCat='sal',curPay='card',payTouched=false;
function setMode(m){inc=m==='in';document.querySelectorAll('#mode button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));
  $('ftitle').textContent=inc?'Add income':'Add an expense';$('save').textContent=inc?'Add income':'Add expense';$('payF').hidden=inc;renderQuick();
  $('note').placeholder=inc?'e.g. Salary, Refund':'e.g. Tesco, Uber, Netflix';$('rep').parentNode.lastChild.textContent=inc?' 🔁 Repeat every month (e.g. salary)':' 🔁 Repeat every month';
  if(inc){$('newbox').hidden=true;if(!catTouched)incCat=guessInc($('note').value)||'sal'}renderTiles();updHint();$('sugg').hidden=true}
function renderPay(){const ps=S.pays||[];$('pchips').innerHTML=ps.map(p=>'<button type="button" class="pchip'+(p.id===curPay?' sel':'')+'" data-pay="'+esc(p.id)+'" aria-pressed="'+(p.id===curPay)+'">'+esc(p.icon)+' '+esc(p.name)+'</button>').join('');renderQuick()}
$('amt').addEventListener('input',()=>{const v=$('amt').value;$('calcv').textContent=/[+*/×÷−]|.-/.test(v.trim())?(isNaN(calc(v))?'…':'= '+money(calc(v))):''});
$('ops').addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
/* calculator keys: shown while typing the amount; they fold away a moment later so a tap never misses its button */
{let ot=0;const fold=()=>{clearTimeout(ot);ot=setTimeout(()=>$('ops').classList.toggle('shut',document.activeElement!==$('amt')&&!$('calcv').textContent),260)};
$('amt').addEventListener('focus',()=>{clearTimeout(ot);$('ops').classList.remove('shut')});$('amt').addEventListener('blur',fold);fold()}
/* date, paid with and repeat as three small buttons; details open in a small window */
function closeSheets(){document.querySelectorAll('.sheet').forEach(v=>v.hidden=true)}
function renderQuick(){const d=$('date').value||today(),t=today();$('amtSym').textContent=cSym();$('amtSym').className=cSym().length>1?'let':'';$('amt').placeholder=(0).toFixed(cdp());
  $('qDateT').textContent='📅 '+(d===t?'Today':d===addDay(t,-1)?'Yesterday':new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',...(d.slice(0,4)!==t.slice(0,4)?{year:'2-digit'}:{})}));
  const p=payOf(curPay);$('qPay').textContent=p?p.icon+' '+p.name:'💳 Paid with';$('qPay').hidden=inc||!(S.pays||[]).length;
  $('qRep').hidden=!!editing;$('qRep').textContent=$('rep').checked?(repMode==='w'?'🔁 '+NTHS[$('rpnth').value].replace(/^./,c=>c.toUpperCase())+' '+WDS[$('rpwd').value].slice(0,3):'🔁 On the '+ord(Math.round(+$('repday').value)||1)):'🔁 Repeat';$('qRep').classList.toggle('sel',$('rep').checked);
  $('ftitle').classList.toggle('ft0',!editing)}
$('date').addEventListener('change',()=>setTimeout(renderQuick,0));
$('date').addEventListener('click',()=>{try{$('date').showPicker()}catch(e){}});
$('qPay').onclick=()=>{const ps=S.pays||[];if(ps.length===2){curPay=(ps.find(p=>p.id!==curPay)||ps[0]).id;payTouched=true;renderPay()}else $('vPay').hidden=false};
$('pchips').addEventListener('click',()=>setTimeout(()=>{$('vPay').hidden=true;renderQuick()},0));
$('qRep').onclick=()=>{if(!$('rep').checked){$('rep').checked=true;$('rep').dispatchEvent(new Event('change'))}$('vRep').hidden=false};
$('repDone').onclick=()=>{if(repRead()===null)return;$('vRep').hidden=true;renderQuick()};
$('repOff').onclick=()=>{$('rep').checked=false;$('repbox').hidden=true;$('vRep').hidden=true;renderQuick()};
$('form').addEventListener('click',ev=>{const b=ev.target.closest('[data-shut]');if(b)$(b.dataset.shut).hidden=true});
/* money left this month */
function renderMoney(rows){const inl=N.filter(e=>pOf(e.date)===view).sort((a,b)=>a.date.localeCompare(b.date)),tin=sum(inl),tout=sum(rows),sav=goalSaved(view),lm=lendMoves(view),left=tin-tout-sav-lm.out+lm.inn,isCur=view===pOf(today());
  const byP={};for(const e of rows){const p=payOf(e.pay);if(p)byP[p.id]=(byP[p.id]||0)+(+e.amount)}
  const pl=(S.pays||[]).filter(p=>byP[p.id]).map(p=>esc(p.icon)+' '+esc(p.name)+' <b>'+esc(money(byP[p.id],0))+'</b>').join(' · ');
  if(!tin){$('money').innerHTML='<div class="mrow"><span>Money in this month</span><b>–</b></div><p class="note" style="margin:0">Add your salary or other income to see how much you have left.</p>'+(pl?'<div class="ilist">'+pl+'</div>':'');return}
  const dl=isCur?pLen(view)-pDay()+1:0;
  const isb={};for(const e of inl){const k='in:'+e.cat;if(e.parts&&e.parts.length)for(const p of e.parts){const n=subName(k,p.s);isb[n]=(isb[n]||0)+(+p.a)}else if(e.sub){const n=subName(k,e.sub);isb[n]=(isb[n]||0)+(+e.amount)}}
  const isl=Object.entries(isb).sort((a,b)=>b[1]-a[1]).map(([n,v])=>esc(n)+' <b>'+esc(money(v,0))+'</b>').join(' · ');
  $('money').innerHTML='<div class="mrow"><span>💶 Money in</span><b>'+esc(money(tin))+'</b></div>'+(isl?'<div class="ilist isub">'+isl+'</div>':'')+inl.map(e=>'<button type="button" class="mi" data-erow="'+esc(e.id)+'"><span>'+esc(inById(e.cat).icon)+' '+esc(e.note||inById(e.cat).name)+(e.rule?' 🔁':'')+'</span><b>'+esc(money(+e.amount,0))+'</b><span aria-label="Change">✏️</span></button>').join('')+
    '<div class="mrow"><span>Spent</span><b>− '+esc(money(tout))+'</b></div>'+(sav?'<div class="mrow"><span>🎯 Put into goals</span><b>− '+esc(money(sav))+'</b></div>':'')+[[lm.out,'Lent or paid back','− '],[lm.inn,'Borrowed or got back','+ ']].map(([v,t,g])=>v?'<button type="button" class="mi" data-tab="more" data-sub="debts"><span>🤝 '+t+'</span><b>'+g+esc(money(v))+'</b><span aria-label="Open">›</span></button>':'').join('')+
    '<div class="mrow mleft"><span>Left</span><b class="'+(left<0?'up':'')+'">'+esc(money(left))+'</b></div>'+(isCur&&left>0&&dl>0?'<p class="note" style="margin:0">About '+esc(money(left/dl,0))+' a day for the next '+dl+' day'+(dl===1?'':'s')+'.</p>':'')+(pl?'<div class="ilist" style="margin-top:4px">'+pl+'</div>':'')}
/* search */
function searchRows(q,qr){const cp=pOf(today()),y=today().slice(0,4),from3=pStart(addM(cp,-2)),tk=q.split(/\s+/).filter(Boolean);
  const inR=e=>qr==='p'?pOf(e.date)===view:qr==='3'?e.date>=from3:qr==='y'?e.date.slice(0,4)===y:true;
  const nS=new Set(N);return E.concat(N).filter(e=>{if(!inR(e))return false;if(!tk.length)return true;const nI=nS.has(e),c=nI?inById(e.cat):cById(e.cat),g=nI?{name:'income money in'}:gById(c.group),p=nI?null:payOf(e.pay);
    const h=((e.note||'')+' '+c.name+' '+g.name+' '+(p?p.name:'')+' '+e.amount).toLowerCase();return tk.every(t=>h.includes(t))})}
$('q').addEventListener('input',render);$('qr').addEventListener('change',render);
/* savings goals */
function renderGoals(){const gs=S.goals||[],ym=ymOf(today());
  $('goals').innerHTML=gs.length?gs.map(g=>{const saved=(g.adds||[]).reduce((t,a)=>t+(+a.a||0),0),pc=g.target>0?Math.max(0,Math.min(100,saved/g.target*100)):0,rem=Math.max(0,g.target-saved);
    let line;if(saved>=g.target)line='🎉 Reached! Well done.';else if(g.by){const ml=mdiff(ym,g.by)+1;line=ml>0?'Save '+money(rem/ml,0)+' a month to reach it by '+mName(g.by,true)+' ('+ml+' month'+(ml===1?'':'s')+' including this one).':'The target date has passed: '+money(rem,0)+' still to go.'}else line=money(rem,0)+' still to go.';
    return'<div class="goal"><div class="gt"><span class="ic">'+esc(g.icon||'🎯')+'</span><b>'+esc(g.name)+'</b><span class="ga">'+esc(money(saved,0))+' of '+esc(money(g.target,0))+'</span></div><div class="bar"><i style="width:'+pc+'%"></i></div><p class="note" style="margin:8px 0">'+esc(line)+'</p>'+
      '<div class="ctl"><button type="button" class="go" data-gadd="'+esc(g.id)+'">+ Add money</button><button type="button" data-gedit="'+esc(g.id)+'">✏️ Change or delete</button></div></div>'}).join('')
   :'<p class="note" style="margin:0">No goals yet. Start one for a holiday, a car or a rainy-day fund.</p>'}
let gEdit=null,gIconPick='🎯';
function openGoal(id){const g=id&&(S.goals||[]).find(x=>x.id===id);gEdit=g?g.id:null;$('gTitle').textContent=g?'Change goal':'New savings goal';$('gDel').hidden=!g;if(g)$('gDel').dataset.gdel=g.id;
  $('gName').value=g?g.name:'';$('gTarget').value=g?g.target:'';$('gBy').value=g&&g.by||'';gIconPick=g&&g.icon||'🎯';$('gIcon').textContent=gIconPick;$('gErr').textContent='';$('vGoal').hidden=false;setTimeout(()=>$('gName').focus(),50)}
$('newGoal').onclick=()=>openGoal(null);$('gCancel').onclick=()=>{$('vGoal').hidden=true};
$('gIcon').onclick=()=>pickIcon(ic=>{gIconPick=ic;$('gIcon').textContent=ic});
$('gSave').onclick=()=>{const name=$('gName').value.trim().slice(0,40),target=amtR(calc($('gTarget').value)),by=$('gBy').value||'';
  if(!name){$('gErr').textContent='Give the goal a name.';return}if(!(target>0)){$('gErr').textContent='Enter a target amount above zero.';return}
  if(by&&!/^\d{4}-\d{2}$/.test(by)){$('gErr').textContent='Choose the month, or leave it empty.';return}
  const now=Date.now();if(gEdit)S.goals=S.goals.map(g=>g.id===gEdit?{...g,name,target,by,icon:gIconPick,u:now}:g);else S.goals=(S.goals||[]).concat({id:'g_'+newId(),name,target,by,icon:gIconPick,adds:[],u:now});
  $('vGoal').hidden=true;changed();toast(gEdit?'Goal saved':'Goal added: '+name,false)};
function addToGoal(id){const g=(S.goals||[]).find(x=>x.id===id);if(!g)return;
  dlg({title:'Add to “'+g.name+'”',text:'Money you have put aside for this goal. Use a minus, like -50, to take money out.',num:'',numLabel:'Amount',yes:'Add'},o=>{
    const v=amtR(calc(o.num));if(!v){$('mvErr').textContent='Enter an amount.';return false}
    g.adds=(g.adds||[]).concat({id:newId(),a:v,d:today()});g.u=Date.now();changed();toast((v>0?'Added ':'Took out ')+money(Math.abs(v))+(v>0?' to ':' from ')+g.name,false)})}
/* preferences: month start, payment methods */
function renderPrefs(){$('theme').value=themeOf();$('friendOn').checked=S.friendly!==false;const ms=$('mstart');if(!ms.options.length)ms.innerHTML=Array.from({length:28},(_,i)=>'<option value="'+(i+1)+'">'+(i===0?'1st (calendar month)':ord(i+1))+'</option>').join('');ms.value=String(MS()||1);
  $('paylist').innerHTML=(S.pays||[]).map(p=>'<li><span><button type="button" class="icb" data-pic="'+esc(p.id)+'" aria-label="Change icon for '+esc(p.name)+'">'+esc(p.icon)+'</button> '+esc(p.name)+'</span><span class="ctl">'+(p.id===S.payDef?'<b style="font-size:14px">Default</b>':'<button type="button" class="link" data-pdef="'+esc(p.id)+'">Make default</button>')+((S.pays||[]).length>1?'<button type="button" class="link" style="color:var(--red)" data-pdel="'+esc(p.id)+'">Delete</button>':'')+'</span></li>').join('')}
let msMode='d';
function msPick(){return msMode==='w'?{mstart:1,mstartW:{nth:+$('msnth').value,wd:+$('mswd').value}}:{mstart:+$('mstart').value,mstartW:null}}
function msHint(){const k={mstart:S.mstart,mstartW:S.mstartW},f=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});Object.assign(S,msPick());const p=pOf(today()),a=pStart(p),b=pEnd(p);Object.assign(S,k);$('msHint').innerHTML='This month: <b>'+esc(f(a))+'</b> to <b>'+esc(f(b))+'</b>'}
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('[data-open="wMonth"]'))return;const w=msW();msMode=w?'w':'d';$('mstart').value=String(MS()||1);$('msnth').value=w?w.nth:-1;$('mswd').value=w?w.wd:4;pickMode('ms',msMode);msHint()});
$('msseg').addEventListener('click',e=>{const m=e.target.dataset&&e.target.dataset.rm;if(!m)return;msMode=m;pickMode('ms',m);msHint()});
for(const i of['mstart','msnth','mswd'])$(i).addEventListener('change',msHint);
$('msSave').onclick=()=>{Object.assign(S,msPick());S.su=Date.now();$('wMonth').hidden=true;view=pOf(today());dayF=null;changed();toast(MS()===1?'Months now follow the calendar':'Months now start on the '+msSay(),false)};
$('addpay').onclick=()=>{const n=$('newpay').value.trim().slice(0,20);if(!n)return;if((S.pays||[]).some(p=>p.name.toLowerCase()===n.toLowerCase())){toast(n+' is already in the list',false);return}
  S.pays=(S.pays||[]).concat({id:'p_'+newId(),name:n,icon:/revolut|bank|account/i.test(n)?'🏦':/credit/i.test(n)?'💳':'👛'});S.su=Date.now();$('newpay').value='';changed()};

const longD=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',...(d.slice(0,4)!==today().slice(0,4)?{year:'numeric'}:{})});
function nextOf(r,from){let ym=addM(from,1),g=0;while(ruleOn(r,ym)<=today()&&g++<600)ym=addM(ym,1);return ruleOn(r,ym)}
function repWd(){if(repWdManual)return;const w=wdOf($('date').value||today());$('rpnth').value=w.nth;$('rpwd').value=w.wd}
function repHint(){if(!$('rep').checked)return;const wk=repMode==='w',day=wk?1:Math.round(+$('repday').value),n=$('replen').value==='n'?Math.round(+$('repn').value):0;if(!(day>=1&&day<=31)){$('rephint').textContent='';return}
  const r=wk?{nth:+$('rpnth').value,wd:+$('rpwd').value}:{day};
  $('rephint').innerHTML='Next: <b>'+esc(longD(nextOf(r,ymOf($('date').value||today()))))+'</b>'+(!wk&&day>28?' (the last day in shorter months)':'')+(n>=2?'. '+n+' payments in all.':'. Every month until you stop it.')}
$('rpseg').addEventListener('click',e=>{const m=e.target.dataset&&e.target.dataset.rm;if(!m)return;repMode=m;pickMode('rp',m);if(m==='w')repWd();repHint()});
for(const i of['rpnth','rpwd'])$(i).addEventListener('change',()=>{repWdManual=true;repHint()});
/* change the day of a payment that is already set up */
let rdId=null,rdMode='d';
function rdRule(){return rdMode==='w'?{nth:+$('rdnth').value,wd:+$('rdwd').value}:{day:Math.round(+$('rdday').value)}}
function rdHint(){const r=(S.rules||[]).find(x=>x.id===rdId),n=rdRule();if(!r)return;$('rdHint').innerHTML=n.nth||(n.day>=1&&n.day<=31)?'Next: <b>'+esc(longD(ruleOn(n,addM(r.last,1))))+'</b>':'<span class="warn">Choose a day between 1 and 31.</span>'}
function openRuleDay(id){const r=(S.rules||[]).find(x=>x.id===id);if(!r)return;rdId=id;rdMode=r.nth?'w':'d';const w=r.nth?r:wdOf(ruleDate(r.last,r.day));$('rdT').textContent='When is “'+rName(r)+'”?';$('rdday').value=r.day;$('rdnth').value=w.nth;$('rdwd').value=w.wd;pickMode('rd',rdMode);rdHint();$('wRday').hidden=false}
$('rdseg').addEventListener('click',e=>{const m=e.target.dataset&&e.target.dataset.rm;if(!m)return;rdMode=m;pickMode('rd',m);rdHint()});
$('rdday').addEventListener('input',rdHint);for(const i of['rdnth','rdwd'])$(i).addEventListener('change',rdHint);
$('rdSave').onclick=()=>{const r=(S.rules||[]).find(x=>x.id===rdId),n=rdRule();if(!r)return;if(!n.nth&&!(n.day>=1&&n.day<=31)){rdHint();return}
  if(n.nth){r.nth=n.nth;r.wd=n.wd}else{delete r.nth;delete r.wd;r.day=n.day}r.u=Date.now();$('wRday').hidden=true;const k=runRules();changed();toast(rName(r)+' now repeats '+ruleWhen(r)+(k?' (added the payment already due)':''),false)};
$('rep').addEventListener('change',()=>{$('repbox').hidden=!$('rep').checked;if(!repDayManual)$('repday').value=+($('date').value||today()).slice(8);repWd();repHint()});
$('date').addEventListener('change',()=>{if(!repDayManual&&$('date').value)$('repday').value=+$('date').value.slice(8);repWd();repHint()});
$('repday').addEventListener('input',()=>{repDayManual=true;repHint()});
$('replen').addEventListener('change',()=>{$('repnF').hidden=$('replen').value!=='n';repHint()});
$('repn').addEventListener('input',repHint);
addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&dek&&runRules())changed()});
setInterval(()=>{if(dek&&runRules())changed()},3600e3);
$('save').onclick=saveExpense;
$('form').addEventListener('submit',e=>{e.preventDefault();saveExpense()});
$('form').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();const v=e.target.closest('.sheet');if(v)v.querySelector('.go').click();else saveExpense()}});
$('cancel').onclick=resetForm;
function startEdit(id){let e=E.find(x=>x.id===id),isIn=false;if(!e){e=N.find(x=>x.id===id);isIn=!!e}if(!e)return;curSub=e.sub||null;splitOn=!!(e.parts&&e.parts.length);splitVals={};(e.parts||[]).forEach(p=>splitVals[p.s]=String(p.a));splitKey=(isIn?'in:':'')+e.cat;catTouched=false;setMode(isIn?'in':'out');editing=e.id;catTouched=true;ncManual=false;$('newbox').hidden=true;$('repwrap').hidden=true;$('rep').checked=false;
  $('amt').value=e.amount;$('date').value=e.date;$('note').value=e.note||'';if(isIn)incCat=e.cat;else $('cat').value=cById(e.cat).id;curPay=e.pay&&payOf(e.pay)?e.pay:curPay;payTouched=true;renderPay();$('calcv').textContent='';updHint();if(e.rule)$('hint').innerHTML+=' · 🔁 one month of a regular '+(isIn?'income':'payment')+': changes here affect this month only';
  $('ftitle').textContent=isIn?'Change income':'Change expense';$('save').textContent='Save changes';$('cancel').hidden=false;$('fdel').hidden=false;
  document.querySelectorAll('tr.er').forEach(r=>r.classList.toggle('on',r.dataset.row===id));
  renderQuick();if(tab!=='add'){editFrom=tab;editSub=sub}show('add')}
function delExpense(id){let e=E.find(x=>x.id===id),isIn=false;if(!e){e=N.find(x=>x.id===id);isIn=!!e}if(!e)return;lastDel={...e,_in:isIn};if(isIn)N=N.filter(x=>x.id!==e.id);else E=E.filter(x=>x.id!==e.id);S.deleted[e.id]=Date.now();pruneDeleted();if(editing===id)resetForm();changed();toast('Deleted '+(e.note||'expense'),true)}
$('fdel').onclick=()=>{if(editing)delExpense(editing)};
document.addEventListener('keydown',ev=>{const r=ev.target.closest&&ev.target.closest('tr[data-row]');if(r&&ev.key==='Enter'){ev.preventDefault();startEdit(r.dataset.row)}});
document.addEventListener('click',ev=>{const row=ev.target.closest('tr[data-row]');if(row&&!ev.target.closest('button')){startEdit(row.dataset.row);return}
  const t=ev.target.closest('button');if(!t)return;
  if(t.dataset.tour){openTour(false);return}
  if(t.dataset.open){$(t.dataset.open).hidden=false;$(t.dataset.open).scrollTop=0;if(t.dataset.open==='wStore')storeInfo();if(t.dataset.open==='wShare')$('shMsg').textContent='';return}
  if(t.dataset.shut){$(t.dataset.shut).hidden=true;return}
  if(t.dataset.og){openGroup(t.dataset.og);return}
  if(t.dataset.le){openLimit(t.dataset.le);return}
  if(t.dataset.pe){openPlan(t.dataset.pe);return}
  if(t.dataset.hf){hf=t.dataset.hf;dayF=null;render();return}
  if(t.dataset.hist){hf=t.dataset.hist;dayF=null;$('q').value='';$('qr').value='p';render();show('list');return}
  if(t.dataset.tab){if(t.dataset.tab==='list'&&hf!=='all'){hf='all';render()}if(editing&&t.dataset.tab!=='add')resetForm();show(t.dataset.tab,t.dataset.sub||'');return}
  if(t.dataset.sg){useSugg(+t.dataset.sg);return}
  if(t.dataset.mode){if(t.dataset.go)resetForm();catTouched=false;setMode(t.dataset.mode);if(t.dataset.go)show('add');return}
  if(t.dataset.it){incCat=t.dataset.it;catTouched=true;updHint();return}
  if(t.dataset.pay){curPay=t.dataset.pay;payTouched=true;renderPay();return}
  if(t.dataset.op){const a=$('amt');a.value=a.value.trim()+t.dataset.op;a.dispatchEvent(new Event('input'));try{a.focus()}catch(x){}return}
  if(t.dataset.erow){startEdit(t.dataset.erow);return}
  if(t.id==='qclear'){$('q').value='';$('qr').value='p';render();return}
  if(t.dataset.gadd){addToGoal(t.dataset.gadd);return}
  if(t.dataset.gedit){openGoal(t.dataset.gedit);return}
  if(t.dataset.gdel){const g=(S.goals||[]).find(x=>x.id===t.dataset.gdel);if(g)ask('Delete the goal “'+g.name+'”?','Its progress is removed. Your expenses and income are not affected.','Delete',()=>{S.deleted[g.id]=Date.now();S.goals=S.goals.filter(x=>x.id!==g.id);$('vGoal').hidden=true;changed()});return}
  if(t.dataset.pdef){S.payDef=t.dataset.pdef;S.su=Date.now();if(!payTouched&&!editing)curPay=S.payDef;changed();return}
  if(t.dataset.pdel){const pid=t.dataset.pdel,pp=payOf(pid),n=E.filter(e=>e.pay===pid).length;if(pp)ask('Delete “'+pp.name+'”?',n?n+' expense'+(n===1?'':'s')+' paid this way will show no payment method.':'Nothing was paid this way yet.','Delete',()=>{S.pays=S.pays.filter(x=>x.id!==pid);if(S.payDef===pid)S.payDef=(S.pays[0]||{}).id;if(curPay===pid)curPay=S.payDef;S.su=Date.now();changed()});return}
  if(t.dataset.pic){const pid=t.dataset.pic;pickIcon(ic=>{S.pays=S.pays.map(x=>x.id===pid?{...x,icon:ic}:x);S.su=Date.now();changed()});return}
  if(t.dataset.ct){chooseCat(t.dataset.ct);return}
  if(t.dataset.addcat){openAddCat(t.dataset.addcat);return}
  if(t.dataset.ic){$('vIcon').hidden=true;const cb=icCb;icCb=null;cb&&cb(t.dataset.ic);return}
  if(t.dataset.ci){const id=t.dataset.ci;pickIcon(ic=>{S.icons={...(S.icons||{}),[id]:ic};S.su=Date.now();changed()});return}
  if(t.dataset.m){view=t.dataset.m;dayF=null;render();return}
  if(t.dataset.day){dayF=dayF===t.dataset.day?null:t.dataset.day;render();show('list');return}
  if(t.dataset.allm){dayF=null;render();return}
  if(t.dataset.del)delExpense(t.dataset.del);
  if(t.dataset.ed)startEdit(t.dataset.ed);
  if(t.dataset.dc)deleteCat(t.dataset.dc);
  if(t.dataset.dg)deleteGroup(t.dataset.dg);
  if(t.dataset.bdg)pickColour(t.dataset.bdg,t.dataset.bn);
  if(t.dataset.col){$('vColor').hidden=true;S.badges={...(S.badges||{}),[colKey]:t.dataset.col};S.su=Date.now();changed()}
  if(t.dataset.ramt)changeRuleAmount(t.dataset.ramt);
  if(t.dataset.rday)openRuleDay(t.dataset.rday);
  if(t.dataset.dn){const d=dGet(t.dataset.dn);if(d){d.seen=dueKey(d);changed();show('more','debts');openDebt(d.id)}return}
  if(t.dataset.debt){openDebt(t.dataset.debt);return}
  if(t.dataset.dpdel){const d=dGet(dbId);if(d){S.deleted[t.dataset.dpdel]=Date.now();d.pays=d.pays.filter(x=>x.id!==t.dataset.dpdel);d.u=Date.now();$('dbAmt').value=String(debtLeft(d));changed()}return}
  if(t.dataset.rstop){const r=S.rules.find(x=>x.id===t.dataset.rstop);if(r)ask('Stop “'+rName(r)+'”?','No more payments will be added. The ones already added stay in your list.','Stop',()=>{r.stopped=true;r.u=Date.now();changed()})}
  if(t.dataset.rdel){S.rules=S.rules.filter(x=>x.id!==t.dataset.rdel);changed()}
});
document.addEventListener('change',ev=>{const s=ev.target;if(!s.dataset||!s.dataset.mv)return;const c=cats().find(c=>c.id===s.dataset.mv);if(!c)return;
  if(c.def)S.moves={...(S.moves||{}),[c.id]:s.value};else S.custom=S.custom.map(x=>x.id===c.id?{...x,group:s.value}:x);S.su=Date.now();changed()});
let tt;function toast(m,undo){$('tmsg').textContent=m;$('undo').hidden=!undo;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,6000)}
$('undo').onclick=()=>{$('toast').hidden=true;if(lastDel){const e={...lastDel,u:Date.now()},isIn=e._in;delete e._in;lastDel=null;delete S.deleted[e.id];if(isIn)N=N.concat(e);else E=E.concat(e);view=pOf(e.date);changed()}};
$('prev').onclick=()=>{view=addM(view,-1);render()};$('next').onclick=()=>{view=addM(view,1);render()};
$('cur').innerHTML=CURG.map(([n,a])=>'<optgroup label="'+n+'">'+a.map(k=>'<option value="'+k+'">'+(CUR[k][0]===k?'':CUR[k][0]+' ')+CUR[k][1]+' ('+k+')</option>').join('')+'</optgroup>').join('');
$('cur').onchange=()=>{S.currency=$('cur').value;S.su=Date.now();$('wCur').hidden=true;changed()};
$('addg').onclick=()=>{const n=$('ngname').value.trim().slice(0,30);$('ngErr').textContent='';if(!n||groups().some(g=>g.name.toLowerCase()===n.toLowerCase())){$('ngErr').textContent=n?'You already have a group with that name.':'Type a name first.';return}S.groups=(S.groups||[]).concat({id:'g_'+newId(),name:n,color:PAL[(S.groups||[]).length%PAL.length],custom:true});S.su=Date.now();$('ngname').value='';$('wNewG').hidden=true;changed();toast('Group added: '+n,false)};

/* ================= look and feel: logo, colours, home, friendly messages, tour ================= */
const LOGO='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(16,2) scale(0.84)"><path d="M66 86C28 106 26 162 52 176C72 188 128 188 148 176C174 162 172 106 134 86Z" fill="#C98A2B" stroke="#633806" stroke-width="5"/><path d="M60 120C54 140 58 160 70 170" fill="none" stroke="#E0A84A" stroke-width="6" opacity=".7"/><path d="M84 86L116 86L112 74L88 74Z" fill="#C98A2B" stroke="#633806" stroke-width="5"/><path d="M88 75C80 66 70 56 66 46L134 46C130 56 120 66 112 75Z" fill="#C98A2B" stroke="#633806" stroke-width="5"/><path d="M84 51C88 60 92 68 94 74M116 51C112 60 108 68 106 74" stroke="#8A5A12" stroke-width="3" fill="none"/><ellipse cx="100" cy="46" rx="34" ry="9" fill="#C98A2B" stroke="#633806" stroke-width="5"/><ellipse cx="100" cy="46" rx="26" ry="5" fill="#4A2A05"/><ellipse cx="90" cy="44" rx="7" ry="3.2" fill="#F5C04A" stroke="#8A5A12" stroke-width="2"/><ellipse cx="106" cy="43" rx="7" ry="3.2" fill="#FAD27A" stroke="#8A5A12" stroke-width="2"/><g fill="none" stroke="#8A5A12" stroke-width="3.5"><path d="M50 152a15 15 0 0 1 30 0"/><path d="M84 160a16 16 0 0 1 32 0"/><path d="M120 150a15 15 0 0 1 30 0"/><path d="M66 124a14 14 0 0 1 28 0"/><path d="M104 120a14 14 0 0 1 28 0"/></g><rect x="80" y="76" width="40" height="10" rx="5" fill="#633806"/><ellipse cx="70" cy="76" rx="13" ry="7" transform="rotate(-25 70 76)" fill="none" stroke="#633806" stroke-width="5.5"/><ellipse cx="130" cy="76" rx="13" ry="7" transform="rotate(25 130 76)" fill="none" stroke="#633806" stroke-width="5.5"/><path d="M84 84C80 94 74 100 70 104M116 84C120 94 126 100 130 104" stroke="#633806" stroke-width="5.5" fill="none"/></g><g stroke="#8A5A12" stroke-width="3"><ellipse cx="30" cy="184" rx="15" ry="6" fill="#FAD27A"/><ellipse cx="54" cy="190" rx="15" ry="6" fill="#F5B83A"/><circle cx="26" cy="160" r="12" fill="#FAD27A"/><circle cx="26" cy="160" r="6" fill="none" stroke-width="2"/><ellipse cx="140" cy="190" rx="16" ry="6" fill="#F5B83A"/><ellipse cx="170" cy="182" rx="16" ry="6" fill="#FAD27A"/><circle cx="174" cy="152" r="14" fill="#FAD27A"/><circle cx="174" cy="152" r="7.5" fill="none" stroke-width="2"/><circle cx="168" cy="118" r="10" fill="#FAD27A"/></g></g></svg>';
const LOGO_TILE='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="44" fill="#E1F5EE"/><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(16,2) scale(0.84)"><path d="M66 86C28 106 26 162 52 176C72 188 128 188 148 176C174 162 172 106 134 86Z" fill="#C98A2B" stroke="#633806" stroke-width="5"/><path d="M60 120C54 140 58 160 70 170" fill="none" stroke="#E0A84A" stroke-width="6" opacity=".7"/><path d="M84 86L116 86L112 74L88 74Z" fill="#C98A2B" stroke="#633806" stroke-width="5"/><path d="M88 75C80 66 70 56 66 46L134 46C130 56 120 66 112 75Z" fill="#C98A2B" stroke="#633806" stroke-width="5"/><path d="M84 51C88 60 92 68 94 74M116 51C112 60 108 68 106 74" stroke="#8A5A12" stroke-width="3" fill="none"/><ellipse cx="100" cy="46" rx="34" ry="9" fill="#C98A2B" stroke="#633806" stroke-width="5"/><ellipse cx="100" cy="46" rx="26" ry="5" fill="#4A2A05"/><ellipse cx="90" cy="44" rx="7" ry="3.2" fill="#F5C04A" stroke="#8A5A12" stroke-width="2"/><ellipse cx="106" cy="43" rx="7" ry="3.2" fill="#FAD27A" stroke="#8A5A12" stroke-width="2"/><g fill="none" stroke="#8A5A12" stroke-width="3.5"><path d="M50 152a15 15 0 0 1 30 0"/><path d="M84 160a16 16 0 0 1 32 0"/><path d="M120 150a15 15 0 0 1 30 0"/><path d="M66 124a14 14 0 0 1 28 0"/><path d="M104 120a14 14 0 0 1 28 0"/></g><rect x="80" y="76" width="40" height="10" rx="5" fill="#633806"/><ellipse cx="70" cy="76" rx="13" ry="7" transform="rotate(-25 70 76)" fill="none" stroke="#633806" stroke-width="5.5"/><ellipse cx="130" cy="76" rx="13" ry="7" transform="rotate(25 130 76)" fill="none" stroke="#633806" stroke-width="5.5"/><path d="M84 84C80 94 74 100 70 104M116 84C120 94 126 100 130 104" stroke="#633806" stroke-width="5.5" fill="none"/></g><g stroke="#8A5A12" stroke-width="3"><ellipse cx="30" cy="184" rx="15" ry="6" fill="#FAD27A"/><ellipse cx="54" cy="190" rx="15" ry="6" fill="#F5B83A"/><circle cx="26" cy="160" r="12" fill="#FAD27A"/><circle cx="26" cy="160" r="6" fill="none" stroke-width="2"/><ellipse cx="140" cy="190" rx="16" ry="6" fill="#F5B83A"/><ellipse cx="170" cy="182" rx="16" ry="6" fill="#FAD27A"/><circle cx="174" cy="152" r="14" fill="#FAD27A"/><circle cx="174" cy="152" r="7.5" fill="none" stroke-width="2"/><circle cx="168" cy="118" r="10" fill="#FAD27A"/></g></g></svg>';
const narrow=()=>{try{return matchMedia('(max-width: 600px)').matches}catch(e){return false}};
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* light and green unless the person chose otherwise; "auto" follows the device */
function themeOf(){try{return localStorage.getItem('bic-theme')||'light'}catch(e){return'light'}}
const ACCENTS={green:['#e1f5ee','Green'],blue:['#e3effc','Blue'],purple:['#eee8fd','Purple'],pink:['#fce7f0','Pink']};
function accentOf(){let a='';try{a=localStorage.getItem('bic-accent')||''}catch(e){}return Object.hasOwn(ACCENTS,a)?a:'green'}
function applyTheme(){const t=themeOf();if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
  const ac=accentOf();if(ac==='green')delete document.documentElement.dataset.accent;else document.documentElement.dataset.accent=ac;
  document.querySelectorAll('#cols button').forEach(b=>{const on=b.dataset.ac===ac;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});
  document.querySelectorAll('meta[name=theme-color]').forEach(m=>{m.content=(t==='auto'?/dark/.test(m.media):t==='dark')?'#0f1513':ACCENTS[ac][0]})}
applyTheme();
document.querySelectorAll('.logo').forEach(el=>el.innerHTML=LOGO);
$('theme').onchange=()=>{try{localStorage.setItem('bic-theme',$('theme').value)}catch(e){}applyTheme();renderParts()};
$('cols').onclick=e=>{const b=e.target.closest('[data-ac]');if(!b)return;try{localStorage.setItem('bic-accent',b.dataset.ac)}catch(x){}applyTheme();renderParts()};
$('friendOn').onchange=()=>{S.friendly=$('friendOn').checked;S.su=Date.now();changed()};
function replay(el,cls){if(!el)return;el.classList.remove(cls);if(RM())return;void el.offsetWidth;el.classList.add(cls)}
function celebrate(){jigPending=true;if(coachOn){coachEnd();setTimeout(()=>{show('home');toast('That\'s it, you\'re all set! Add what you spend as you go.',false)},1000)}const t=$('tick');if(RM())return;t.hidden=false;replay(t,'pop');clearTimeout(celebrate.t);celebrate.t=setTimeout(()=>{t.hidden=true;t.classList.remove('pop')},950)}
let jigPending=false,lastIns=0;
function jiggle(){replay($('heroCoin'),'drop');setTimeout(()=>replay($('heroLogo'),'jig'),330)}
/* the big number on Home rolls to its new value */
let heroShown=null,heroTarget=0,heroKey='',heroRaf=0;
const NUMS={};
function rollTo(id,to,anim){const el=$(id),st0=NUMS[id]||(NUMS[id]={shown:null,raf:0}),from=st0.shown;cancelAnimationFrame(st0.raf);st0.shown=to;
  if(!anim||from===null||Math.abs(from-to)<0.5||RM()){el.textContent=money(to,0);return}
  const st=performance.now(),f=n=>{const p=Math.min((n-st)/550,1),k=1-Math.pow(1-p,3);el.textContent=money(from+(to-from)*k,0);if(p<1)st0.raf=requestAnimationFrame(f)};st0.raf=requestAnimationFrame(f)}
let heroSpentT=0,heroDuoOn=false;
function heroPaint(anim){if(heroShown===null){for(const k in NUMS)NUMS[k].shown=null}heroShown=heroTarget;
  if(heroDuoOn){rollTo('heroSpent',heroSpentT,anim);rollTo('heroLeft',heroTarget,anim)}else rollTo('heroBig',heroTarget,anim)}
function streak(){const ds=new Set(E.map(e=>e.date));let d=today(),n=0;if(!ds.has(d))d=addDay(d,-1);while(ds.has(d)&&n<4000){n++;d=addDay(d,-1)}return n}
function friendly(rows,tot,gs){if(S.friendly===false)return null;
  if(!E.length&&!N.length)return null;
  const isCur=view===pOf(today()),out=[];
  for(const g of S.goals||[]){const sv=(g.adds||[]).reduce((t,a)=>t+(+a.a||0),0);if(!(g.target>0))continue;
    if(sv>=g.target)out.push([9,'🎉','You reached your '+g.name+' goal. Well done!']);else if(sv>=g.target/2)out.push([4,'🎯','Halfway to your '+g.name+' goal. Keep going!'])}
  if(isCur){const day=pDay(),len=pLen(view),st=streak();
    if(st>=7)out.push([8,'🔥','You\'ve kept track '+st+' days in a row. Great habit!']);else if(st>=3)out.push([3,'🔥',st+' days in a row of keeping track. Nice!']);
    if(day>=5){const pv=addM(view,-1),cut=addDay(pStart(pv),day-1),pg={};for(const e of monthRows(pv))if(e.date<=cut){const g=cById(e.cat).group;pg[g]=(pg[g]||0)+(+e.amount)}
      let best=null;for(const g of groups()){const p=pg[g.id]||0;if(p<30)continue;const c=(gs.find(x=>x.id===g.id)||{v:0}).v,r=1-c/p;if(r>=.15&&(!best||r>best.r))best={g,r}}
      if(best)out.push([7,'👏','Nice! You\'ve spent '+Math.round(best.r*100)+'% less on '+best.g.name+' than at this point last month.'])}
    const dl=len-day;
    for(const z of planUse()){if(!(z.a>0))continue;const r=z.s/z.a;if(r>1){out.push([6,'🧭','You\'ve gone '+money(z.s-z.a,0)+' over your '+z.g.name+' plan this month.']);break}if(r>=.85&&dl>0){out.push([6,'👀','You\'ve used '+Math.round(r*100)+'% of your '+z.g.name+' plan, with '+dl+' day'+(dl===1?'':'s')+' to go.']);break}}
    const tin=sum(N.filter(e=>pOf(e.date)===view)),left=tin-tot-goalSaved(view)-lendOut(view),dleft=len-day+1;
    if(tin>0&&left>0&&dleft<=3&&tot/tin<=day/len+.05)out.push([5,'📅',(MS()===1?'Only '+dleft+' day'+(dleft===1?'':'s')+' left this month':'Payday in '+dleft+' day'+(dleft===1?'':'s'))+'. You\'re on track!'])}
  const lb=S.lastBackup?Math.floor((Date.now()-S.lastBackup)/864e5):null;
  if(lb!==null&&lb>=14)out.push([2,'💾','It\'s been '+lb+' days since your last backup. Save one from More, then Backup and security.']);
  // new users hear about one extra at a time
  if(S.born){const d=Math.floor((Date.now()-S.born)/864e5);
    if(d>=3&&d<=6&&!(S.goals||[]).length)out.push([1,'🎯','Saving for something? You can set a savings goal in More.']);
    if(d>=8&&d<=11&&!planCount())out.push([1,'📊','Want to plan your month? Try the Budget plan in More.']);
    if(d>=13&&d<=16&&!Object.keys(S.limits||{}).length)out.push([1,'🚦','You can set a monthly limit, for example for eating out. Look in Stats.'])}
  out.sort((a,b)=>b[0]-a[0]);return out[0]?{ic:out[0][1],t:out[0][2]}:null}
function renderHome(rows,tot,gs){{const ti=sum(N.filter(e=>pOf(e.date)===view));$('hero').classList.toggle('wide',Math.max(money(tot,0).length,money(Math.abs(ti-tot),0).length)>8)}
  const isCur=view===pOf(today()),tin=sum(N.filter(e=>pOf(e.date)===view)),sav=goalSaved(view)+lendOut(view),left=tin-tot-sav,when=isCur?'this month':'in '+pName(view,true);
  let key,val,sub,s2,bar=null,amber=false;
  heroDuoOn=tin>0;$('heroDuo').hidden=!heroDuoOn;$('heroBig').hidden=heroDuoOn;
  if(tin>0){key='left'+view;val=Math.abs(left);heroSpentT=tot;$('heroL').textContent=(isCur?'This month':pName(view,true));
    $('heroL2').textContent=left<0?'Over':'Left';$('heroDuo').classList.toggle('over',left<0);
    {const L=Math.max(money(tot,0).length,money(Math.abs(left),0).length);$('heroDuo').dataset.len=L<=5?'s':L<=7?'m':L<=8?'l':L<=11?'xl':'xxl'}
    const dl=isCur?pLen(view)-pDay()+1:0,used=Math.min(1,Math.max(0,(tot+sav)/tin));bar=used;
    sub='of '+money(tin,0)+' coming in'+(isCur?' · '+dl+' day'+(dl===1?'':'s')+(MS()===1?' left':' to payday'):'');
    if(isCur){amber=left<0||used>pDay()/pLen(view)+.05;s2=left<0?money(-left,0)+' more than came in':(amber?'Spending a bit fast':'On track')+' · about '+money(left/dl,0)+' a day to spend'}
    else{amber=left<0;s2=left>=0?'You kept '+Math.min(100,Math.round(left/tin*100))+'% of what came in':'You spent '+money(-left,0)+' more than came in'}
    $('heroS2').textContent=s2}
  else{key='spent'+view;val=tot;$('heroL').textContent='Spent '+when;const prev=sum(monthRows(addM(view,-1)));
    sub=prev>0&&tot>0?(tot>prev?'▲ ':'▼ ')+Math.abs(Math.round((tot-prev)/prev*100))+'% compared with last month':rows.length?rows.length+' expense'+(rows.length===1?'':'s'):'Nothing recorded yet';
    $('heroS2').innerHTML='<button type="button" class="link hlink" data-mode="in" data-go="1">+ Add your income to see what\'s left</button>'}
  $('heroS').textContent=sub;$('heroBarW').hidden=bar===null;if(bar!==null){$('heroBar').style.width=(bar*100).toFixed(1)+'%';$('heroBarW').classList.toggle('amber',amber)}
  if(key!==heroKey){heroKey=key;heroShown=null}heroTarget=val;if(tab==='home'||heroShown===null)heroPaint(tab==='home');
  const f=friendly(rows,tot,gs);$('friend').hidden=!f;if(f)$('friend').innerHTML='<span class="fi">'+esc(f.ic)+'</span><span>'+esc(f.t)+'</span>';
  const wl=isCur?limRows.filter(x=>x.v>=x.l*.8)[0]:null;$('friend').classList.toggle('flim',!!wl);
  if(wl){const o=wl.v>wl.l;$('friend').hidden=false;$('friend').innerHTML='<button type="button" class="hlim" data-tab="stats" data-sub="limits"><span class="sn">'+esc(catIcon(wl.c)+' '+wl.c.name)+' limit</span><span class="sv'+(o?' warn':'')+'">'+(o?esc(money(wl.v-wl.l,0))+' over':esc(money(wl.v,0))+' of '+esc(money(wl.l,0)))+'</span><span class="sb"><i style="width:'+Math.min(100,wl.v/wl.l*100).toFixed(1)+'%;background:var(--'+(o?'red':'amber')+')"></i></span></button>'}
  if(S.rkOk&&S.rkAt&&!S.rkSeen&&E.length&&Date.now()-S.rkAt>3*864e5){$('friend').classList.remove('flim');$('friend').hidden=false;$('friend').innerHTML='<span class="fi">🔑</span><span>Did you keep your spare key somewhere safe?<span class="ctl" style="margin-top:8px"><button type="button" id="rkYes">Yes, I did</button><button type="button" id="rkAgain">Save it again</button></span></span>';
    $('rkYes').onclick=()=>{S.rkSeen=true;changed()};$('rkAgain').onclick=()=>$('rkShow').click()}
  {const un=d=>d.seen!==dueKey(d),ds=(isCur?debtsDue():[]).sort((a,b)=>un(b)-un(a)),d=ds[0];$('dnote').hidden=!d;
   if(d){if(!wl&&!$('rkYes'))$('friend').hidden=true;$('dnote').className='friend flim bell'+(d.due<today()?' late':'')+(un(d)?' glow':'');
     $('dnote').innerHTML='<button type="button" class="hlim dn" data-dn="'+esc(d.id)+'"><span class="sn">🔔 '+esc(debtSay(d))+(ds.length>1?' <small>and '+(ds.length-1)+' more</small>':'')+'</span><span class="sv">'+esc(money(debtLeft(d),0))+'</span></button>'}}
  const mx=gs[0]?gs[0].v:1;
  $('top3').innerHTML=gs.slice(0,3).map(g=>'<div class="t3"><span>'+esc(gIcon(g))+' '+esc(g.name)+'</span><div class="b"><i style="width:'+Math.max(3,g.v/mx*100).toFixed(1)+'%;background:'+g.color+'"></i></div><b>'+esc(money(g.v,0))+'</b></div>').join('')||'<p class="note" style="margin:0">Your top spending groups show here once you add expenses.</p>';
  const td=today(),yd=addDay(td,-1),rec=E.map(e=>({e,inc:false})).concat(N.map(e=>({e,inc:true}))).sort((a,b)=>b.e.date.localeCompare(a.e.date)||(b.e.u||0)-(a.e.u||0)).slice(0,3);
  $('recent').innerHTML=rec.map(({e,inc})=>{const c=inc?inById(e.cat):cById(e.cat),col=inc?'#1d9e75':gById(c.group).color,d=e.date===td?'Today':e.date===yd?'Yesterday':new Date(e.date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
    return'<button type="button" class="rc" data-erow="'+esc(e.id)+'"><span class="ci" style="background:color-mix(in srgb,'+col+' 24%,var(--bg))">'+esc(inc?c.icon:catIcon(c))+'</span><span>'+esc(e.note||c.name)+'<small>'+esc(d)+' · '+esc(c.name)+esc(subLbl(e,inc))+'</small></span><b'+(inc?' class="down"':'')+'>'+(inc?'+ ':'')+esc(money(+e.amount))+'</b></button>'}).join('')||'<div class="empty">No expenses yet. Tap 🧾 Add to add your first one.</div>';
  $('calm').hidden=!!E.length;$('homeMore').hidden=!E.length;$('topH').hidden=$('top3').hidden=E.length<3;const few=!lastIns||E.length<5;$('hbTips').hidden=few;if(few)$('hpTips').hidden=true;
  $('tipsSum').textContent=lastIns?lastIns+' tip'+(lastIns===1?'':'s')+' for you':'Tips';requestAnimationFrame(fitHome)}
/* keep Home on one screen: drop recent rows (down to 1) until the buttons sit above the bottom bar */
/* numbers that are too long for their box get smaller letters */
function fitN(){for(const el of document.querySelectorAll('#total,.fig b')){el.style.fontSize='';if(el.clientWidth&&el.scrollWidth>el.clientWidth+1)el.style.fontSize=Math.max(11,Math.floor(parseFloat(getComputedStyle(el).fontSize)*el.clientWidth/el.scrollWidth))+'px'}}
function fitHome(){fitN();if(tab!=='home')return;const rs=[...document.querySelectorAll('#recent .rc')];rs.forEach(r=>r.style.display='');
  if(!$('hpTips').hidden)return;const bar=$('tabbar').getBoundingClientRect(),lim=innerWidth>=900?innerHeight:bar.top;
  for(let i=rs.length-1;i>0&&$('hbMoney').getBoundingClientRect().bottom>lim-4;i--)rs[i].style.display='none'}
addEventListener('resize',()=>requestAnimationFrame(fitHome));
function hpToggle(){const o=$('hpTips').hidden;$('hpTips').hidden=!o;$('hbTips').classList.toggle('on',o);$('hbTips').setAttribute('aria-expanded',String(o));
  fitHome();if(o)setTimeout(()=>{try{$('hpTips').scrollIntoView({behavior:RM()?'auto':'smooth',block:'nearest'})}catch(e){}},30)}
$('hbTips').onclick=hpToggle;$('hbMoney').onclick=$('heroLeftB').onclick=()=>{$('vMoney').hidden=false;$('vMoney').scrollTop=0};$('moneyOk').onclick=()=>{$('vMoney').hidden=true};
/* welcome tour */
const TOUR=[[null,'Welcome to Budget In Control','See where your money goes and keep more of it.'],
  ['🔒','Private by design','No account, no internet, no ads. Everything is locked with your password and stays on this device.'],
  ['🧾','Add in seconds','Tap 🧾 Add, then type the amount and where. Dunnes, Circle K or Lidl: the category is picked for you.'],
  ['🔑','One important thing','Keep your spare key safe. It\'s the only way back in if you forget your password. Nobody, not even us, can reset it for you.']];
let tI=0,tFirst=false;
function openTour(first){tFirst=!!first;tI=0;$('vTour').hidden=false;tPaint()}
function tPaint(){const[ic,h,p]=TOUR[tI],last=tI===TOUR.length-1;
  $('tSlide').innerHTML='<div class="tic">'+(ic?'<span aria-hidden="true">'+esc(ic)+'</span>':'<span class="logo">'+LOGO+'</span>')+'</div><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>';
  replay($('tSlide'),'fade');$('tDots').innerHTML=TOUR.map((_,i)=>'<i'+(i===tI?' class="on"':'')+'></i>').join('');
  $('tSkip').style.visibility=last?'hidden':'visible';$('tBack').style.visibility=tI?'visible':'hidden';
  $('tNext').textContent=last?(tFirst?'Set my password':'Done'):'Next'}
function tEnd(){$('vTour').hidden=true;try{localStorage.setItem('bic-tour','1')}catch(e){}if(tFirst){$('vWelcome').hidden=false;setTimeout(()=>{try{$('w1').focus()}catch(e){}},60)}}
$('tNext').onclick=()=>{if(tI<TOUR.length-1){tI++;tPaint()}else tEnd()};
$('tBack').onclick=()=>{if(tI>0){tI--;tPaint()}};
$('tSkip').onclick=()=>{tI=TOUR.length-1;tPaint()};   // skipping still shows the spare key screen
{let x0=null;$('tBox').addEventListener('pointerdown',e=>{x0=e.clientX});$('tBox').addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)<60)return;if(dx<0&&tI<TOUR.length-1){tI++;tPaint()}else if(dx>0&&tI>0){tI--;tPaint()}})}

/* ================= sub-categories and split receipts ================= */
const DEF_SUBS={game:[['gbuy','Games bought'],['gin','In-game spending'],['gkit','Consoles and accessories']],ebook:[['book','Books'],['stat','Stationery'],['ostat','Other supplies']],groc:[['meat','Meat and fish'],['veg','Fruit and veg'],['clean','Cleaning items'],['ogroc','Other groceries']],'in:sal':[['basic','Basic salary'],['allow','Allowance'],['bonus','Bonus'],['ot','Overtime']]};
function subsOf(cat){const m=S.subs||{};if(Array.isArray(m[cat]))return m[cat];return(DEF_SUBS[cat]||[]).map(([id,name])=>({id,name}))}
function subName(cat,id){const x=subsOf(cat).find(z=>z.id===id);return x?x.name:'Not sorted'}
const subKey=(e,isIn)=>(isIn?'in:':'')+e.cat;
function subLbl(e,isIn){if(isIn===undefined)isIn=N.includes(e);if(e.parts&&e.parts.length)return' · split';return e.sub?' · '+subName(subKey(e,isIn),e.sub):''}
const curKey=()=>inc?'in:'+incCat:$('cat').value;
const keyName=k=>k.startsWith('in:')?inById(k.slice(3)).icon+' '+inById(k.slice(3)).name:catIcon(cById(k))+' '+cById(k).name;
let curSub=null,splitOn=false,splitKey='',splitVals={},sbCat=null,sbDraft=[];
function renderSub(){const v=$('cat').value,ok=inc||(v&&v!=='__new'&&cById(v)),sb=ok?subsOf(curKey()):[];
  $('subF').hidden=!ok||!sb.length;$('subAdd').hidden=!ok||!!sb.length;if(!ok||!sb.length)return;
  const on=splitLive()&&sb.length>1,n=on?Object.values(splitVals).filter(x=>calc(x)>0).length:0;
  $('subchips').innerHTML=(sb.length>1?'<button type="button" class="pchip'+(on?' sel':'')+'" id="splitBtn" aria-pressed="'+on+'">✂️ Split'+(on?' ✓':'')+'</button>':'')+
    sb.map(z=>'<button type="button" class="pchip'+(!on&&curSub===z.id?' sel':'')+'" data-sub="'+esc(z.id)+'" aria-pressed="'+(!on&&curSub===z.id)+'">'+esc(z.name)+'</button>').join('')+'<button type="button" class="pchip" id="subEdit">✏️ Edit</button>';
  showSel($('subchips'))}
const splitLive=()=>splitOn&&splitKey===curKey();
function openSplit(){if(!(calc($('amt').value)>0)){$('hint').innerHTML='<span class="warn">Type the total amount first, then split it.</span>';$('amt').focus();return}
  if(splitKey!==curKey())splitVals={};splitKey=curKey();renderSplit(subsOf(curKey()));$('vSplit').hidden=false;const i=$('splitrows').querySelector('input');if(i)i.focus()}
$('splitDone').onclick=()=>{const pr=splitRead(amtR(calc($('amt').value)),subsOf(curKey()));if(!pr)return;splitOn=pr.length>1;if(!splitOn){curSub=Object.values(splitVals).some(x=>calc(x)>0)?pr[0].s:curSub;splitVals={}}else curSub=null;$('vSplit').hidden=true;renderSub()};
$('splitOff').onclick=()=>{splitOn=false;splitVals={};$('vSplit').hidden=true;renderSub()};
function renderSplit(sb){const last=sb[sb.length-1];
  $('splitrows').innerHTML=sb.map(z=>'<div class="srow"><span>'+esc(z.name)+'</span>'+(z.id===last.id?'<b id="splitRest">–</b>':'<input type="text" inputmode="decimal" autocomplete="off" data-split="'+esc(z.id)+'" value="'+esc(splitVals[z.id]||'')+'" placeholder="0.00" aria-label="'+esc(z.name)+' amount">')+'</div>').join('');splitCalc()}
function splitCalc(){const tot=amtR(calc($('amt').value)),sb=subsOf(curKey());let used=0,bad=false;
  for(const z of sb.slice(0,-1)){const t=String(splitVals[z.id]||'').trim();if(!t)continue;const v=calc(t);if(!(v>=0)){bad=true;continue}used+=v}
  used=amtR(used);const rest=tot>0?amtR((tot-used)):null,r=$('splitRest');if(r)r.textContent=rest===null?'–':money(Math.max(0,rest));
  $('splithint').innerHTML=bad?'<span class="warn">Check the amounts: use numbers only.</span>':!(tot>0)?'Type the total amount at the top first.':rest<0?'<span class="warn">The parts add up to '+esc(money(used))+', more than the total of '+esc(money(tot))+'.</span>':'Total '+esc(money(tot))+' · shared out '+esc(money(used))+' · rest '+esc(money(rest))+' to '+esc(sb[sb.length-1].name);
  return{tot,used,rest,bad}}
function splitRead(amount,sb){const r=splitCalc();if(r.bad||r.rest<0){return null}const out=[];
  for(const z of sb.slice(0,-1)){const t=String(splitVals[z.id]||'').trim();if(!t)continue;const v=amtR(calc(t));if(v>0)out.push({s:z.id,a:v})}
  if(r.rest>0)out.push({s:sb[sb.length-1].id,a:r.rest});return out}
$('subchips').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='splitBtn'){openSplit();return}
  if(b.id==='subEdit'){openSubs(curKey());return}
  if(b.dataset.sub){splitOn=false;curSub=curSub===b.dataset.sub?null:b.dataset.sub;renderSub()}});
$('splitrows').addEventListener('input',ev=>{const i=ev.target.closest('input[data-split]');if(!i)return;splitVals[i.dataset.split]=i.value;splitCalc()});
$('amt').addEventListener('input',()=>{if(splitLive())splitCalc()});
$('subAddBtn').onclick=()=>openSubs(curKey());
function openSubs(cat){if(!cat||(!cat.startsWith('in:')&&!cById(cat)))return;sbCat=cat;sbDraft=subsOf(cat).map(z=>({...z}));$('sbTitle').textContent='Sub-categories of '+keyName(cat);$('sbErr').textContent='';$('sbNew').value='';sbPaint();$('vSubs').hidden=false;if(!sbDraft.length)setTimeout(()=>$('sbNew').focus(),50)}
function sbPaint(){$('sbRows').innerHTML=sbDraft.map((z,i)=>'<div class="ctl sbrow"><input value="'+esc(z.name)+'" maxlength="30" data-sbi="'+i+'" aria-label="Name"><button type="button" class="link" data-sbx="'+i+'" aria-label="Remove '+esc(z.name)+'">Remove</button></div>').join('')||'<p class="note">None yet. Add the first one below.</p>'}
$('sbRows').addEventListener('input',ev=>{const i=ev.target.closest('input[data-sbi]');if(i)sbDraft[+i.dataset.sbi].name=i.value});
$('sbRows').addEventListener('click',ev=>{const b=ev.target.closest('button[data-sbx]');if(!b)return;sbDraft.splice(+b.dataset.sbx,1);sbPaint()});
function sbAdd(){const n=$('sbNew').value.trim().slice(0,30);$('sbErr').textContent='';if(!n){$('sbErr').textContent='Type a name first.';return}
  if(sbDraft.some(z=>z.name.trim().toLowerCase()===n.toLowerCase())){$('sbErr').textContent='That one is already there.';return}
  if(sbDraft.length>=12){$('sbErr').textContent='Up to 12 sub-categories per category.';return}
  sbDraft.push({id:'s_'+newId(),name:n});$('sbNew').value='';sbPaint();$('sbNew').focus()}
$('sbAdd').onclick=sbAdd;$('sbNew').addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();sbAdd()}});
$('sbCancel').onclick=()=>{$('vSubs').hidden=true};
$('sbDone').onclick=()=>{if($('sbNew').value.trim()){sbAdd();if($('sbErr').textContent)return}
  const clean=sbDraft.map(z=>({id:z.id,name:z.name.trim().slice(0,30)})).filter(z=>z.name);
  S.subs={...(S.subs||{}),[sbCat]:clean};S.su=Date.now();$('vSubs').hidden=true;changed();renderSub();toast('Sub-categories saved',false)};
function renderSubStats(rows){const out={};
  for(const e of rows){const sb=subsOf(e.cat);if(!sb.length&&!e.sub&&!e.parts)continue;const o=out[e.cat]||(out[e.cat]={});
    if(e.parts&&e.parts.length)for(const p of e.parts){const k=sb.some(z=>z.id===p.s)?p.s:'_';o[k]=(o[k]||0)+(+p.a)}
    else{const k=e.sub&&sb.some(z=>z.id===e.sub)?e.sub:'_';o[k]=(o[k]||0)+(+e.amount)}}
  const blocks=Object.entries(out).filter(([c,o])=>Object.keys(o).some(k=>k!=='_')).map(([c,o])=>{const cc=cById(c),tt=Object.values(o).reduce((a,b)=>a+b,0),ent=Object.entries(o).sort((a,b)=>a[0]==='_'?1:b[0]==='_'?-1:b[1]-a[1]),mx=Math.max(...ent.map(x=>x[1])),col=gById(cc.group).color;
    return'<div class="subc"><h3><span>'+esc(catIcon(cc))+' '+esc(cc.name)+'</span><span>'+esc(money(tt,0))+'</span></h3>'+ent.map(([k,v])=>'<div class="t3"><span>'+esc(k==='_'?'Not sorted':subName(c,k))+'</span><div class="b"><i style="width:'+Math.max(3,v/mx*100).toFixed(1)+'%;background:'+(k==='_'?'var(--line)':col)+'"></i></div><b>'+esc(money(v,0))+'</b></div>').join('')+'</div>'});
  $('subStats').innerHTML=blocks.length?blocks.join(''):'<div class="empty">Nothing here for this month yet. When you add an expense, pick a sub-category such as Meat and fish, and the totals show here.</div>'}

/* ================= Stats: the icon buttons ================= */
function renderStiles(rows,tot,gs){const cur=view===pOf(today()),tin=sum(N.filter(e=>pOf(e.date)===view)),kept=tin-tot-(cur?goalSaved(view)+lendOut(view):0),lim=Object.entries(S.limits||{}).filter(([id,l])=>l>0&&cats().some(c=>c.id===id)),bc={};for(const e of rows)bc[e.cat]=(bc[e.cat]||0)+(+e.amount);
  const over=lim.filter(([id,l])=>(bc[id]||0)>l).length,past=Array.from({length:12},(_,i)=>sum(monthRows(addM(view,i-11)))).filter(v=>v>0),av=past.length?past.reduce((a,b)=>a+b,0)/past.length:0,ns=rows.filter(e=>e.sub||e.parts).length;
  const T=[['where','🛒','Where it went',gs[0]?money(tot,0)+' spent, most on '+gs[0].name:'Nothing spent yet'],['inside','🔎','Inside categories',ns?ns+' expense'+(ns===1?'':'s')+' sorted':'Meat, cleaning…'],['io','💶','Money in and spent',tin>0?(kept<0?money(-kept,0)+' over'+(cur?' so far':''):cur?money(kept,0)+' left so far':'Kept '+money(kept,0)):'Month by month'],
    ['trend','📈','Last 12 months',past.length>1?'Average '+money(av,0):'Fills up month by month'],['year','⚖️','Year against year','This year and last'],['cal','📅','Day by day','Tap a day to see it'],['limits','🚦','Monthly limits',lim.length?(over?over+' over the limit':lim.length+' set, all fine'):'None set yet']];
  $('stiles').innerHTML=T.map(([id,ic,t,d],i)=>'<button type="button" class="stile'+(i?'':' wide')+'" data-tab="stats" data-sub="'+id+'"><span class="ic" aria-hidden="true">'+ic+'</span><span><b>'+esc(t)+'</b><small'+((id==='limits'&&over)||(id==='io'&&tin>0&&kept<0)?' class="warn"':'')+'>'+esc(d)+'</small></span></button>').join('')}
/* ================= Stats: money in and spent, month by month ================= */
let ioEnd=null;
function renderIO(){const n=narrow()?6:12,cur=pOf(today());let end=ioEnd||view;if(end>cur)end=cur;
  const ms=[];for(let i=n-1;i>=0;i--)ms.push(addM(end,-i));
  const d=ms.map(p=>{const tin=sum(N.filter(e=>pOf(e.date)===p)),out=sum(monthRows(p));return{p,tin,out,kept:tin>0?tin-out:null}});
  const mx=Math.max(1,...d.map(x=>Math.max(x.tin,x.out)));
  $('ioChart').innerHTML='<div class="io" style="grid-template-columns:repeat('+n+',minmax(0,1fr))">'+d.map(x=>'<button type="button" class="m'+(x.p===view?' on':'')+'" data-iop="'+x.p+'" aria-label="'+esc(pName(x.p,true)+': money in '+money(x.tin,0)+', spent '+money(x.out,0))+'"><i style="height:'+(x.tin/mx*100).toFixed(1)+'%;background:var(--acc2)"></i><i style="height:'+(x.out/mx*100).toFixed(1)+'%;background:#f0997b"></i></button>').join('')+'</div>'+
    '<div class="iol" style="grid-template-columns:repeat('+n+',minmax(0,1fr))">'+d.map(x=>'<div><span>'+esc(mName(x.p,false).split(' ')[0])+'</span><b class="'+(x.kept===null?'':x.kept<0?'neg':'pos')+'">'+(x.kept===null?'–':(x.kept<0?'−':'')+esc(Math.abs(x.kept)>=10000||symOf().length>1?short(Math.abs(x.kept)):money(Math.abs(x.kept),0)))+'</b></div>').join('')+'</div>';
  $('ioNext').disabled=end>=cur;
  const y=cur.slice(0,4),yr=[];for(let p=y+'-01';p<=cur;p=addM(p,1)){const tin=sum(N.filter(e=>pOf(e.date)===p));if(tin>0)yr.push({p,k:tin-sum(monthRows(p))})}
  if(!yr.length){$('ioSum').innerHTML='<p class="note" style="margin:8px 0 0">Add your income with + Money in to see what you keep each month.</p>';return}
  const tk=yr.reduce((a,b)=>a+b.k,0),best=yr.reduce((a,b)=>b.k>a.k?b:a);
  $('ioSum').innerHTML=[[money(tk,0),'Kept in '+y,tk<0],[money(tk/yr.length,0),'Kept per month',tk<0],[mName(best.p,false).split(' ')[0],'Best month',false]].map(([b,t,neg])=>'<div class="fig"><b'+(neg?' class="neg"':'')+'>'+esc(b)+'</b><span>'+esc(t)+'</span></div>').join('')}
$('ioChart').addEventListener('click',ev=>{const b=ev.target.closest('[data-iop]');if(!b)return;view=b.dataset.iop;ioEnd=ioEnd;render()});
$('ioPrev').onclick=()=>{ioEnd=addM(ioEnd||view,narrow()?-6:-12);renderIO()};
$('ioNext').onclick=()=>{const cur=pOf(today());ioEnd=addM(ioEnd||view,narrow()?6:12);if(ioEnd>cur)ioEnd=cur;renderIO()};

/* ================= budget plan ================= */
const planCount=()=>planUse().filter(z=>z.x&&z.x.v>0).length;
function planBase(){const cur=pOf(today());let tin=sum(N.filter(e=>pOf(e.date)===cur)),from=cur;if(!tin){const pv=addM(cur,-1),t2=sum(N.filter(e=>pOf(e.date)===pv));if(t2){tin=t2;from=pv}}return{tin,from,cur}}
const planAmt=(x,tin)=>!x||!(x.v>0)?0:x.t==='p'?tin*x.v/100:x.v;
function planUse(){const{tin,cur}=planBase(),sg={},sc={},P=S.plan||{},out=[];for(const e of monthRows(cur)){const g=cById(e.cat).group;sg[g]=(sg[g]||0)+(+e.amount);sc[e.cat]=(sc[e.cat]||0)+(+e.amount)}
  for(const g of groups()){const x=P[g.id],on=!!(x&&x.v>0);out.push({id:g.id,g,ic:gIcon(g),x,a:planAmt(x,tin),s:sg[g.id]||0});
    for(const c of cats())if(c.group===g.id){const y=P['c:'+c.id];if(y&&y.v>0)out.push({id:'c:'+c.id,g:{id:g.id,name:c.name},ic:catIcon(c),x:y,a:planAmt(y,tin),s:sc[c.id]||0,cat:true,inside:on})}}
  return out}
/* a category inside a planned group is part of that group's share, so it is not added a second time */
function planTotal(u){let t=0;for(const g of groups()){const own=u.find(z=>!z.cat&&z.id===g.id),kids=u.filter(z=>z.cat&&z.g.id===g.id).reduce((n,z)=>n+z.a,0);t+=Math.max(own?own.a:0,kids)}return t}
function renderPlan(){const{tin,from,cur}=planBase(),u=planUse();
  const set=u.filter(z=>z.a>0||(z.x&&z.x.v>0)),planned=planTotal(u),un=tin-planned;
  $('planSum').innerHTML=tin?'<div class="p3"><div><small>Money in</small><b>'+esc(money(tin,0))+'</b></div><div><small>Planned</small><b>'+esc(money(planned,0))+'</b></div><div><small>'+(un<0?'Too much':'Not planned')+'</small><b class="'+(un<0?'warn':'ok')+'">'+esc(money(Math.abs(un),0))+'</b></div></div>'+(from!==cur?'<p class="note">Nothing in yet this month, so this uses '+esc(pName(from,true))+'.</p>':''):'<p style="margin:0">Add your income with + Money in first, so percentages can be worked out. Fixed amounts work anyway.</p>';
  $('planRows').innerHTML=set.length?set.map(({id,ic,g,x,a,s,inside})=>slimRow('data-pe="'+esc(id)+'"'+(inside?' data-in="1"':''),ic+' '+g.name+(x.t==='p'?' · '+x.v+'%':''),s,a)).join(''):'<div class="empty">Share out your income, for example 10% for food or €200 for groceries. You will see how much of each share is used.</div>';
  $('pAdd').hidden=!planOpts()}
/* the small window for one limit or one plan */
let edId=null;
function openLimit(id){edId=id;const free=cats().filter(c=>!((S.limits||{})[c.id]>0));$('wlT').textContent=id?catIcon(cById(id))+' '+cById(id).name+' limit':'Add a limit';$('wlCat').hidden=!!id;$('wlDel').hidden=!id;$('wlErr').textContent='';
  if(!id)$('lcat').innerHTML=groups().map(g=>{const cs=free.filter(c=>c.group===g.id);return cs.length?'<optgroup label="'+esc(g.name)+'">'+cs.map(c=>'<option value="'+esc(c.id)+'">'+esc(catIcon(c))+' '+esc(c.name)+'</option>').join('')+'</optgroup>':''}).join('');
  $('lamt').value=id?S.limits[id]:'';$('wLimit').hidden=false;if(id)$('lamt').focus()}
$('lAdd').onclick=()=>openLimit(null);
$('lset').onclick=()=>{const id=edId||$('lcat').value,v=amtR(calc($('lamt').value));if(!id||!(v>0)||v>1e9){$('wlErr').textContent='Type an amount above zero.';return}
  S.limits={...(S.limits||{}),[id]:v};S.su=Date.now();$('wLimit').hidden=true;changed();toast('Limit saved',false)};
$('wlDel').onclick=()=>{S.limits={...(S.limits||{}),[edId]:0};S.su=Date.now();$('wLimit').hidden=true;changed();toast('Limit removed',false)};
function planOpts(){const P=S.plan||{},free=k=>!(P[k]&&P[k].v>0),o=(v,t)=>'<option value="'+esc(v)+'">'+esc(t)+'</option>';
  return groups().map(g=>{const cs=cats().filter(c=>c.group===g.id),h=(free(g.id)?o(g.id,gIcon(g)+' '+(cs.length?'All of ':'')+g.name):'')+cs.filter(c=>free('c:'+c.id)).map(c=>o('c:'+c.id,catIcon(c)+' '+c.name)).join('');return h?'<optgroup label="'+esc(g.name)+'">'+h+'</optgroup>':''}).join('')}
function openPlan(id){edId=id;const x=(S.plan||{})[id],z=id&&planUse().find(q=>q.id===id);$('wpT').textContent=z?z.ic+' '+z.g.name:'Add to the plan';$('wpG').hidden=!!id;$('wpDel').hidden=!id;$('wpErr').textContent='';
  if(!id)$('wpSel').innerHTML=planOpts();
  $('wpVal').value=x?x.v:'';$('wpType').options[1].textContent=cSym()+' a month';$('wpType').value=x?x.t:'p';wpHint();$('wPlan').hidden=false;if(id)$('wpVal').focus()}
function wpHint(){const v=calc($('wpVal').value),{tin}=planBase(),id=edId||$('wpSel').value||'',t=$('wpType').value;let h=t==='p'&&v>0&&tin?'That is '+money(tin*v/100,0)+' a month.':t==='a'&&v>0&&tin?'That is '+Math.round(v/tin*100)+'% of your money in.':'';
  if(id.slice(0,2)==='c:'){const c=cById(id.slice(2)),g=gById(c.group),p=(S.plan||{})[g.id];if(p&&p.v>0){const kids=planUse().filter(z=>z.cat&&z.g.id===g.id&&z.id!==id).reduce((n,z)=>n+z.a,0)+(v>0?planAmt({t,v},tin):0),over=kids>planAmt(p,tin)+.005;
    h+=(h?' ':'')+(over?'Your '+g.name+' categories now come to '+money(kids,0)+', more than the '+money(planAmt(p,tin),0)+' for the whole group.':'It is part of your '+g.name+' share, so it is not counted twice.')}}
  $('wpHint').textContent=h}
$('wpSel').addEventListener('change',wpHint);
$('wpVal').addEventListener('input',wpHint);$('wpType').addEventListener('change',wpHint);
$('pAdd').onclick=()=>openPlan(null);
$('wpSave').onclick=()=>{const id=edId||$('wpSel').value,v=calc($('wpVal').value);if(!id||!(v>0)||v>1e9){$('wpErr').textContent='Type a number above zero.';return}if($('wpType').value==='p'&&v>100){$('wpErr').textContent='A percentage can be 100 at most.';return}planSet(id,$('wpVal').value,$('wpType').value);$('wPlan').hidden=true;toast('Plan saved',false)};
$('wpDel').onclick=()=>{planSet(edId,'','p');$('wPlan').hidden=true;toast('Removed from the plan',false)};
for(const[i,b]of[['lamt','lset'],['wpVal','wpSave'],['ngname','addg'],['newpay','addpay']])$(i).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$(b).click()}});
function cSym(){return curOf()[0]}
function planSet(gid,v,t){const p={...(S.plan||{})};const n=calc(v);if(!String(v).trim()||!(n>0))delete p[gid];else p[gid]={t:t||((p[gid]||{}).t)||'p',v:Math.round(n*100)/100};S.plan=p;S.su=Date.now();changed();renderPlan()}
/* ================= first setup: one small thing per screen, each with its reason ================= */
const SUP={on:false,at:'',steps:[]};
const why=t=>'<p class="why"><b>Why?</b> '+esc(t)+'</p>';
function suBar(){const n=SUP.steps.length,i=SUP.steps.indexOf(SUP.at)+1;document.querySelectorAll('.sulab').forEach(x=>{x.hidden=!SUP.on;x.innerHTML='<span>Step '+i+' of '+n+'</span><div class="subar"><i style="width:'+Math.round(i/n*100)+'%"></i></div>'})}
function setupStart(){SUP.on=true;SUP.steps=['welcome','pw',...(bioAvail?['bio']:[]),'key','income','first'];suGo('welcome')}
function suOff(){SUP.on=false;coachOn=false;$('coach').hidden=true;document.body.classList.remove('coaching');$('vSet').hidden=true;suBar()}
function suEnd(){suOff();try{localStorage.setItem('bic-tour','1')}catch(e){}}
function suNext(){const s=SUP.steps[SUP.steps.indexOf(SUP.at)+1];if(s)suGo(s);else suEnd()}
function suGo(st){SUP.at=st;suBar();$('vSet').hidden=true;$('vWelcome').hidden=true;$('wRestoreP').hidden=true;const B=$('suBody'),open=h=>{B.innerHTML=h;$('vSet').hidden=false;$('vSet').scrollTop=0;replay(B,'fade')};
  if(st==='welcome'){open('<div class="tic"><span class="logo">'+LOGO+'</span></div><h2>See where your money goes</h2><p>Setting up takes about a minute. Everything stays on this device: no account and no ads.</p><div class="seg suth" id="suTh"><button type="button" data-th="dark">🌙 Dark</button><button type="button" data-th="light">☀️ Light</button></div><p class="note" style="margin:6px 0 16px;font-size:13.5px">You can change this later in More.</p><button type="button" class="go wide" id="suA">Start</button><p style="margin:16px 0 0;font-size:14px">Already use this on another device? <button type="button" class="link" id="suB" style="padding:0">Open a backup file</button></p>');
    const thP=()=>{const d=themeOf(),k=d==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):d;$('suTh').querySelectorAll('button').forEach(b=>{const on=b.dataset.th===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))})};thP();
    $('suTh').onclick=e=>{const k=e.target.dataset&&e.target.dataset.th;if(!k)return;try{localStorage.setItem('bic-theme',k)}catch(x){}applyTheme();thP()};
    $('suA').onclick=suNext;$('suB').onclick=()=>{$('vSet').hidden=true;openRestore(true)}}
  else if(st==='pw'){$('vWelcome').hidden=false;setTimeout(()=>{try{$('w1').focus()}catch(e){}},60)}
  else if(st==='bio'){open('<div class="tic sm">👆</div><h2>Open it with your fingerprint</h2>'+why('So you don\'t have to type your password every time.')+'<p class="err" id="suE" role="status"></p><button type="button" class="go wide" id="suA">Turn on fingerprint</button><button type="button" class="wide" id="suB">Not now</button>');
    $('suB').onclick=suNext;$('suA').onclick=async()=>{$('suA').disabled=true;$('suE').textContent='';try{await bioEnable();changed();suNext()}catch(e){$('suA').disabled=false;$('suE').textContent=e&&e.code==='noprf'?'This phone can\'t do it for this app. Tap Not now to carry on with your password.':'That didn\'t work. Try again, or tap Not now. You can turn it on later in More.'}}}
  else if(st==='key')ensureRec();
  else if(st==='income'){open('<div class="tic sm">💶</div><h2>How much did you get paid this month?</h2>'+why('So the app can show how much you have left.')+'<div class="amtbox"><span aria-hidden="true" class="'+(cSym().length>1?'let':'')+'">'+esc(cSym())+'</span><input id="suAmt" type="text" inputmode="decimal" autocomplete="off" placeholder="'+(0).toFixed(cdp())+'" aria-label="Money in this month"></div><p class="err" id="suE" role="status"></p><button type="button" class="go wide" id="suA">Next</button><button type="button" class="wide" id="suB">Skip for now</button>');
    $('suB').onclick=suNext;$('suA').onclick=()=>{const v=amtR(calc($('suAmt').value));if(!(v>0)||v>1e9){$('suE').textContent='Type an amount, or tap Skip for now.';return}
      N=N.concat({id:newId(),amount:v,date:today(),cat:'sal',note:'Salary',u:Date.now()});view=pOf(today());changed();suNext()};
    $('suAmt').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('suA').click()}})}
  else if(st==='first'){resetForm();coachOn=true;document.body.classList.add('coaching');show('add');$('coach').hidden=false;coachPaint()}}
/* the last step: point at each box in turn on the real Add screen */
let coachOn=false,coachT=0;
function coachPaint(){if(!coachOn)return;const a=calc($('amt').value)>0,n=!!$('note').value.trim(),k=!a?0:!n?1:2;
  const t=['How much did you spend? Type the amount.','Where was it? Type the shop, for example Tesco.','The category is picked for you. Now tap Add expense.'][k];if($('coachT').textContent!==t){$('coachT').textContent=t;replay($('coachT'),'fade')}
  [document.querySelector('#form .amtbox'),$('note'),$('save')].forEach((x,i)=>x.classList.toggle('cring',i===k))}
function coachEnd(){coachOn=false;document.querySelectorAll('.cring').forEach(x=>x.classList.remove('cring'));suEnd()}
for(const id of['amt','note'])$(id).addEventListener('input',()=>{if(coachOn){clearTimeout(coachT);coachT=setTimeout(coachPaint,700)}});
$('coachX').onclick=()=>{coachEnd();show('home')};

/* ================= what's new: one small card after an update ================= */
const NEWS={v:'19',items:['<b>My month starts</b> can now be a weekday, such as the last Thursday. More, Import and preferences.','More <b>currencies</b>: Arab countries, Asia and more of Europe. More, Import and preferences, Currency.','New <b>Games</b> category in Fun & leisure: games, in-game spending and consoles.','<b>Who owes who</b> in More: money you lent or borrowed. A <b>🔔 note</b> glows on Home when it is time to pay back.','Choose your <b>colour</b>: green, blue, purple or pink, in light or dark. More, Import and preferences, Colours.']};
function newsSeen(){try{localStorage.setItem('bic-news',NEWS.v)}catch(e){}}
function newsOpen(){$('newsList').innerHTML=NEWS.items.map(x=>'<li>'+x+'</li>').join('');$('vNews').hidden=false}
function newsCheck(){let v='';try{v=localStorage.getItem('bic-news')||''}catch(e){return}if(v===NEWS.v||SUP.on||!dek||!$('vRec').hidden||!$('vPw').hidden)return;newsOpen()}
$('newsOk').onclick=()=>{newsSeen();$('vNews').hidden=true};$('newsShow').onclick=newsOpen;

/* ================= help: short answers, five with a small moving guide ================= */
const dB=(t,f,c)=>'<span class="db '+(c||'')+'"'+(f?' data-f="1"':'')+'>'+t+'</span>',dR=(...x)=>'<div class="dr">'+x.join('')+'</div>',dDone=t=>'<div class="dok">✓</div><div class="dcap">'+t+'</div>';
const dTabs=k=>'<div class="dr dtabs">'+['🏠','🧾','📋','📊','☰'].map((x,i)=>dB(x,i===k,'tb'+(i===k?' on':''))).join('')+'</div>';
const DEMO={
 add:[[dTabs(1),'Tap 🧾 Add'],[dR(dB('€ 42.30',1,'amt1')),'Type the amount'],[dR(dB('€ 42.30',0,'amt1'))+dR(dB('Dunnes',1,'w'))+dR(dB('🛒 Groceries',0,'on'),dB('🍽️ Eating out')),'Type the shop. The category is picked for you'],[dR(dB('€ 42.30',0,'amt1'))+dR(dB('Dunnes',0,'w'))+dR(dB('Add expense',1,'gob w')),'Tap Add expense'],[dDone('Saved'),'Done']],
 split:[[dR(dB('€ 80.00',0,'amt1'))+dR(dB('Dunnes',0,'w'))+dR(dB('✂️ Split',1),dB('Meat'),dB('Fruit')),'Type the total and the shop, then tap ✂️ Split'],[dR('<i>Meat and fish</i>',dB('30',1))+dR('<i>Fruit and veg</i>',dB('20'))+dR('<i>Other groceries</i>','<b>€30</b>'),'Type how much each part was. The rest goes to the last one'],[dR('<i>Meat and fish</i>',dB('30'))+dR('<i>Fruit and veg</i>',dB('20'))+dR(dB('Done',1,'gob w')),'Tap Done'],[dR(dB('€ 80.00',0,'amt1'))+dR(dB('✂️ Split ✓',0,'on'))+dR(dB('Add expense',1,'gob w')),'Tap Add expense'],[dDone('One receipt, three parts'),'Stats shows each part on its own']],
 key:[[dTabs(4),'Tap ☰ More'],[dR(dB('🔒 Backup and security',1,'w')),'Open Backup and security'],[dR(dB('🔑 Spare key',1,'w')),'Tap Spare key, then Show my spare key. Type your password'],[dR(dB('AB2C-9XKD-…',0,'key w'))+dR(dB('🖼️ Save as picture',1,'gob w'))+dR(dB('📋 Copy',0,'w')),'Save it as a picture, or copy it'],[dDone('Keep it somewhere other than this phone'),'Done']],
 forgot:[[dR(dB('Password',0,'w'))+dR(dB('Unlock',0,'gob w'))+dR(dB('Forgot your password?',1,'ln')),'Tap Forgot your password?'],[dR(dB('AB2C-9XKD-…',1,'key w')),'Type or paste your spare key'],[dR(dB('AB2C-9XKD-…',0,'key w'))+dR(dB('Unlock with spare key',1,'gob w')),'Tap Unlock with spare key'],[dR(dB('••••••••',1,'w'))+dR(dB('••••••••',0,'w')),'Choose a new password'],[dDone('You\'re back in'),'Nothing was lost']],
 move:[[dR('<b>Old phone</b>')+dR(dB('Save a backup file',1,'gob w')),'On the old phone, save a backup file'],[dR('<span class="dph">📱</span>','<span class="dfile">📄</span>','<span class="dph">📱</span>'),'Send the file to the new phone, for example by email'],[dR('<b>New phone</b>')+dR(dB('Start',0,'gob w'))+dR(dB('Open a backup file',1,'ln')),'Install the app there and tap Open a backup file'],[dR(dB('📄 spending-backup',0,'w'))+dR(dB('Password ••••••',1,'w')),'Choose the file and type the password you used before'],[dDone('Everything is on the new phone'),'Done']]};
const HELP=[
 ['How do I add an expense?',['Tap 🧾 Add at the bottom.','Type the amount and the shop. The category is picked for you.','Tap Add expense.'],'add',['Add one now','data-tab="add"']],
 ['How do I add my salary?',['Tap 🧾 Add, then + Money in at the top.','Type the amount and tap Add income.','If it comes every month, tap Repeat first. It can be a date, or a day like the last Thursday.'],'',['Add money in','data-mode="in" data-go="1"']],
 ['How do I change or delete something?',['Tap 📋 History.','Tap the line you want.','Change it and tap Save changes, or tap Delete.'],'',['Open History','data-tab="list"']],
 ['How do I split a receipt?',['Type the total and the shop, then tap ✂️ Split.','Type how much each part was. What is left goes to the last one.','Tap Done, then Add expense.'],'split',['Try it','data-tab="add"']],
 ['What is the spare key for?',['It gets you back in if you forget your password. Nobody else can do that for you.','To see it again: More, Backup and security, Spare key.','Save it as a picture or copy it, and keep it somewhere other than this phone.'],'key',['Open Backup and security','data-tab="more" data-sub="data"']],
 ['I forgot my password. What now?',['On the lock screen, tap Forgot your password?','Use your fingerprint if it is turned on, or type your spare key.','Choose a new password. Your data stays as it is.'],'forgot',null],
 ['How do I save a backup?',['Open More, then Backup and security.','Tap Save a backup, then Save a backup file.','Keep it somewhere other than this phone, for example in your email.'],'',['Open Backup and security','data-tab="more" data-sub="data"']],
 ['How do I move to a new phone?',['On the old phone, save a backup file and send it to yourself.','On the new phone, install the app and tap Open a backup file.','Choose the file and type the password you used before.'],'move',['Open Backup and security','data-tab="more" data-sub="data"']],
 ['Who can see my data?',['Only you. It stays on this device, locked with your password.','There is no account, no ads and no tracking.'],'',['Read the privacy policy','data-tab="more" data-sub="privacy"']]];
let dTimer=0,dTap=0;
function demoStop(){clearTimeout(dTimer);clearTimeout(dTap)}
$('newRule').onclick=()=>{resetForm();show('add');$('qRep').click()};
function renderHelp(){demoStop();$('helpList').innerHTML=HELP.map(([q,a,d,g],i)=>'<details class="hq" data-hq="'+i+'"><summary>'+esc(q)+'</summary><div>'+(d?'<div class="demo" aria-hidden="true"><div class="dst"></div><div class="dcp"></div><div class="dfg">👆</div></div><button type="button" class="link dag" hidden>↻ Play again</button>':'')+'<ol>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'+(g?'<button type="button" class="go" '+g[1]+'>'+esc(g[0])+'</button>':'')+'</div></details>').join('');
  $('helpList').querySelectorAll('details').forEach(el=>{el.addEventListener('toggle',()=>{if(!el.open){if(!$('helpList').querySelector('details[open]'))demoStop();return}
    $('helpList').querySelectorAll('details[open]').forEach(o=>{if(o!==el)o.open=false});demoStop();const d=HELP[+el.dataset.hq][2];if(d)demoPlay(el,DEMO[d]);try{el.scrollIntoView({block:'nearest'})}catch(e){}});
    const ag=el.querySelector('.dag');if(ag)ag.onclick=()=>demoPlay(el,DEMO[HELP[+el.dataset.hq][2]])})}
function demoPlay(el,F){demoStop();const st=el.querySelector('.dst'),cp=el.querySelector('.dcp'),fg=el.querySelector('.dfg'),ag=el.querySelector('.dag'),box=el.querySelector('.demo');ag.hidden=true;let i=0;
  if(RM()){box.hidden=true;return}
  const step=()=>{const[h,c]=F[i];st.innerHTML=h;cp.textContent=c;replay(st,'fade');const t=st.querySelector('[data-f]');fg.style.opacity=t?1:0;
    if(t){const a=t.getBoundingClientRect(),b=box.getBoundingClientRect();fg.style.left=(a.left-b.left+Math.min(a.width*.6,a.width-14))+'px';fg.style.top=(a.top-b.top+a.height*.55)+'px';dTap=setTimeout(()=>{replay(fg,'tap');t.classList.add('hit')},750)}
    i++;if(i<F.length)dTimer=setTimeout(step,1900);else dTimer=setTimeout(()=>{ag.hidden=false},700)};step()}

/* ================= lending and borrowing ================= */
const dayD=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',...(d.slice(0,4)!==today().slice(0,4)?{year:'numeric'}:{})});
const isDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d);
/* due tomorrow, today or already late, earliest first */
function debtsDue(){const t=dnum(today());return(S.debts||[]).filter(d=>d.due&&debtLeft(d)>0&&dnum(d.due)-t<=1).sort((a,b)=>a.due.localeCompare(b.due))}
/* the stage a pressed note was pressed at: it glows again only on the day itself and when it first turns late */
const dueKey=d=>{const n=dnum(d.due)-dnum(today());return d.due+(n>0?':eve':n===0?':day':':late')};
function debtSay(d){const n=dnum(d.due)-dnum(today()),late=-n+' day'+(n===-1?'':'s')+' late',L=d.dir==='lent';
  return n<0?(L?d.name+' is '+late+' paying you back':'You are '+late+' paying '+d.name+' back'):(L?d.name+' should pay you back ':'Pay '+d.name+' back ')+(n?'tomorrow':'today')}
function renderDebts(){const ds=S.debts||[],open=ds.filter(d=>debtLeft(d)>0).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||b.date.localeCompare(a.date)),done=ds.filter(d=>!(debtLeft(d)>0)).sort((a,b)=>b.date.localeCompare(a.date));
  const s=k=>open.filter(d=>d.dir===k).reduce((t,d)=>t+debtLeft(d),0),a=s('lent'),b=s('bor');
  $('dsum').innerHTML=open.length?'<div class="planbase p2"><div><small>Owed to you</small><b class="ok">'+esc(money(a,0))+'</b></div><div><small>You owe</small><b'+(b?' class="warn"':'')+'>'+esc(money(b,0))+'</b></div></div>':'';
  const row=d=>{const l=debtLeft(d),pc=Math.min(100,(1-l/d.amount)*100),late=l>0&&d.due&&d.due<today();
    return'<button type="button" class="srw" data-debt="'+esc(d.id)+'"><span class="sn">'+esc(d.dir==='lent'?d.name+' owes you':'You owe '+d.name)+'</span><span class="sv">'+(l>0?esc(money(l)):'✓ Settled')+'</span><span class="se" aria-hidden="true">›</span>'+(l>0?'<span class="sb"><i style="width:'+pc.toFixed(1)+'%;background:var(--acc2)"></i></span><small'+(late?' class="up"':'')+'>'+(d.pays&&d.pays.length?esc(money(d.amount-l,0)+' of '+money(d.amount,0)+' paid back')+(d.due?' · ':''):'')+(d.due?esc(late?(k=>k+' day'+(k===1?'':'s')+' late')(dnum(today())-dnum(d.due)):'by '+dayD(d.due)):d.pays&&d.pays.length?'':'since '+esc(dayD(d.date)))+'</small>':'')+'</button>'};
  $('debts').innerHTML=ds.length?open.map(row).join('')+(done.length?'<details class="dset"><summary>Settled ('+done.length+')</summary>'+done.map(d=>row(d).replace(/owes you|You owe /,m=>m==='owes you'?'paid you back':'You paid back ')).join('')+'</details>':''):'<div class="empty">Lent money to a friend, or borrowed some? Tap + New to keep track of it. Left on Home changes, but your spending does not.</div>';
  if(!$('wDebt').hidden)paintDebt()}
let dbId=null,dnId=null,dnDir='lent';
const dGet=id=>(S.debts||[]).find(d=>d.id===id);
function openDebt(id){dbId=id;const d=dGet(id);if(!d)return;$('dbErr').textContent='';$('dbAmt').value=String(debtLeft(d));$('dbDate').value=today();$('wDebt').hidden=false;$('wDebt').scrollTop=0;paintDebt()}
function paintDebt(){const d=dGet(dbId);if(!d){$('wDebt').hidden=true;return}const l=debtLeft(d),L=d.dir==='lent',ps=(d.pays||[]).slice().sort((a,b)=>b.d.localeCompare(a.d));
  $('dbT').textContent=l>0?(L?d.name+' owes you ':'You owe '+d.name+' ')+money(l):(L?d.name+' paid you back':'You paid '+d.name+' back')+' ✓';
  $('dbInfo').textContent=(L?'You lent ':'You borrowed ')+money(+d.amount)+' on '+dayD(d.date)+(d.due?', to pay back by '+dayD(d.due):'')+'.';
  $('dbPayF').hidden=!(l>0);$('dbList').innerHTML=ps.map(x=>'<li><span>'+esc(dayD(x.d))+'</span><span class="ctl"><b>'+esc(money(+x.a))+'</b><button type="button" class="link" style="color:var(--red)" data-dpdel="'+esc(x.id)+'" aria-label="Remove this repayment">🗑️</button></span></li>').join('')}
$('dbAdd').onclick=()=>{const d=dGet(dbId),v=amtR(calc($('dbAmt').value)),w=$('dbDate').value,er=t=>{$('dbErr').textContent=t};if(!d)return;const l=debtLeft(d);
  if(!(v>0))return er('Type an amount above zero.');if(v>l+.001)return er('That is more than the '+money(l)+' still to pay.');if(!isDate(w)||w>today())return er('Choose today or an earlier day.');if(w<d.date)return er('That is before the money was '+(d.dir==='lent'?'lent':'borrowed')+'.');
  d.pays=(d.pays||[]).concat({id:'q_'+newId(),a:v,d:w});d.u=Date.now();const r=debtLeft(d);$('dbErr').textContent='';$('dbAmt').value=String(r);if(!(r>0))$('wDebt').hidden=true;changed();toast(r>0?money(v)+' paid back, '+money(r)+' to go':d.name+': all settled 🎉',false)};
$('dbEdit').onclick=()=>{$('wDebt').hidden=true;openDnew(dbId)};
function dnPaint(){$('dnseg').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.dir===dnDir));$('dnNameL').textContent=dnDir==='lent'?'To whom':'From whom';
  const o=dnId&&dGet(dnId),w=$('dnDate').value,past=isDate(w)&&(pOf(w)<pOf(today())||!!(o&&o.old&&o.date===w));
  $('dnHint').textContent=past?'This won\'t change this month\'s Left. '+(dnDir==='lent'?'Left goes up when you are paid back.':'Left goes down when you pay it back.'):dnDir==='lent'?'Left goes down now, and back up when you are paid.':'Left goes up now, and back down when you pay it back.'}
function openDnew(id){const d=id&&dGet(id);dnId=d?d.id:null;dnDir=d?d.dir:'lent';$('dnT').textContent=d?'Change':'New';$('dnName').value=d?d.name:'';$('dnAmt').value=d?d.amount:'';$('dnDate').value=d?d.date:today();$('dnDue').value=d&&d.due||'';$('dnErr').textContent='';$('dnDel').hidden=!d;dnPaint();$('wDnew').hidden=false;$('wDnew').scrollTop=0}
$('newDebt').onclick=()=>openDnew(null);$('wDnew').addEventListener('input',()=>{$('dnErr').textContent=''});$('wDebt').addEventListener('input',()=>{$('dbErr').textContent=''});for(const k of['input','change'])$('dnDate').addEventListener(k,dnPaint);
$('dnseg').addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.dir;if(k){dnDir=k;dnPaint()}});
$('dnSave').onclick=()=>{const name=$('dnName').value.trim().slice(0,40),v=amtR(calc($('dnAmt').value)),w=$('dnDate').value,due=$('dnDue').value,er=t=>{$('dnErr').textContent=t},o=dnId&&dGet(dnId);
  if(!name)return er('Type a name.');if(!(v>0)||v>1e9)return er('Type an amount above zero.');if(!isDate(w)||w>today())return er('Choose today or an earlier day.');if(due&&(!isDate(due)||due<w))return er('The pay-back date is before the money changed hands.');
  if(o){const paid=(o.pays||[]).reduce((t,x)=>t+(+x.a),0);if(v<paid-.001)return er(money(paid)+' is already paid back, so it can\'t be less than that.');if((o.pays||[]).some(x=>x.d<w))return er('A repayment is dated before that day.')}
  const x={dir:dnDir,name,amount:v,date:w,due:due||'',old:!!(o&&o.old&&o.date===w),u:Date.now()};
  if(o)Object.assign(o,x);else S.debts=(S.debts||[]).concat({id:'d_'+newId(),...x,pays:[]});
  $('wDnew').hidden=true;changed();toast(o?'Saved':(dnDir==='lent'?'Lent '+money(v)+' to ':'Borrowed '+money(v)+' from ')+name,false)};
$('dnDel').onclick=()=>{const d=dGet(dnId);if(d)ask('Delete “'+d.name+'”?','It is removed with its repayments, and Left changes back.','Delete',()=>{S.deleted[d.id]=Date.now();S.debts=S.debts.filter(x=>x.id!==d.id);$('wDnew').hidden=true;changed();toast('Deleted',false)})};
for(const[i,b]of[['dnName','dnSave'],['dnAmt','dnSave'],['dbAmt','dbAdd']])$(i).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$(b).click()}});

/* ================= find and filter: tap choices, see the total and the list ================= */
let fAll=false;
function fillFind(){const o=(v,t)=>'<option value="'+esc(v)+'">'+esc(t)+'</option>',keep=(id,h)=>{const v=$(id).value;$(id).innerHTML=h;if([...$(id).options].some(x=>x.value===v))$(id).value=v};
  keep('fWhat',o('','All spending')+groups().map(g=>{const cs=cats().filter(c=>c.group===g.id);return'<optgroup label="'+esc(g.name)+'">'+o('g:'+g.id,gIcon(g)+' All of '+g.name)+cs.map(c=>o('c:'+c.id,catIcon(c)+' '+c.name)+subsOf(c.id).map(z=>o('s:'+c.id+':'+z.id,'   – '+z.name)).join('')).join('')+'</optgroup>'}).join(''));
  keep('fPay',o('','Any way')+(S.pays||[]).map(p=>o(p.id,p.icon+' '+p.name)).join(''))}
function findRange(){const w=$('fWhen').value,cp=pOf(today()),m=k=>[pStart(addM(cp,k)),pEnd(cp)];
  if(w==='m')return m(0);if(w==='l')return[pStart(addM(cp,-1)),pEnd(addM(cp,-1))];if(w==='y')return[today().slice(0,4)+'-01-01',today().slice(0,4)+'-12-31'];if(w==='all')return['0000-01-01','9999-12-31'];
  if(w==='own'){let a=$('fFrom').value||'0000-01-01',b=$('fTo').value||'9999-12-31';return a>b?[b,a]:[a,b]}return m(1-(+w))}
function renderFind(){fillFind();document.querySelectorAll('.fd').forEach(x=>x.hidden=$('fWhen').value!=='own');
  const w=$('fWhat').value,[a,b]=findRange(),pay=$('fPay').value,tk=$('fWord').value.trim().toLowerCase().split(/\s+/).filter(Boolean),k=w.slice(0,1),[,id,sb]=w.split(':');
  const L=[];for(const e of E){if(e.date<a||e.date>b||(pay&&e.pay!==pay))continue;const c=cById(e.cat);let v=+e.amount;
    if(k==='g'&&c.group!==id)continue;if((k==='c'||k==='s')&&c.id!==id)continue;
    if(k==='s'){const p=(e.parts||[]).filter(x=>x.s===sb);if(p.length)v=p.reduce((t,x)=>t+(+x.a),0);else if(e.sub!==sb)continue}
    if(tk.length){const h=((e.note||'')+' '+c.name+' '+gById(c.group).name).toLowerCase();if(!tk.every(t=>h.includes(t)))continue}
    L.push({e,c,v})}
  L.sort((x,y)=>y.e.date.localeCompare(x.e.date)||(y.e.u||0)-(x.e.u||0));
  const tot=L.reduce((t,x)=>t+x.v,0),n=L.length,name=!w?'All spending':k==='g'?gById(id).name:k==='c'?cById(id).name:cById(id).name+', '+subName(id,sb),wh=$('fWhen').value==='own'?'your dates':$('fWhen').selectedOptions[0].textContent.toLowerCase();
  // average: only over months the app was in use, up to this month
  let mn=0;{const first=E.reduce((t,e)=>e.date<t?e.date:t,'9999-12-31'),lo=first>a?first:a,hi=b<today()?b:today();if(lo<=hi)mn=mdiff(pOf(lo),pOf(hi))+1}
  $('fSum').innerHTML='<span class="ft">'+esc(name)+', '+esc(wh)+'</span><b>'+esc(money(tot))+'</b><span class="fs">'+n+' expense'+(n===1?'':'s')+(n&&mn>1?' · about '+esc(money(tot/mn,0))+' a month':'')+'</span>';
  const yN=today().slice(0,4),show=fAll?L:L.slice(0,60);
  $('fList').innerHTML=show.map(({e,c,v})=>'<tr class="er" data-row="'+esc(e.id)+'" tabindex="0" title="Tap to change"><td class="d">'+esc(new Date(e.date+'T12:00').toLocaleDateString('en-GB',e.date.slice(0,4)===yN?{day:'numeric',month:'short'}:{day:'numeric',month:'short',year:'2-digit'}))+'</td><td>'+(e.note?badge(e.note):'')+esc(e.note||'–')+'<small class="lc" style="display:block">'+esc(catIcon(c))+' '+esc(c.name)+esc(subLbl(e,false))+'</small></td><td class="n">'+esc(money(v))+'</td></tr>').join('');
  $('fMore').hidden=show.length===L.length;$('fMore').textContent='Show all '+L.length}
for(const i of['fWhat','fWhen','fPay','fFrom','fTo'])$(i).addEventListener('change',()=>{fAll=false;renderFind()});
$('fWord').addEventListener('input',()=>{fAll=false;renderFind()});$('fMore').onclick=()=>{fAll=true;renderFind()};
function findClear(){for(const i of['fWhat','fPay','fList','fSum','debts','dsum','dnote','dbList','dbT','dbInfo'])$(i).innerHTML='';for(const i of['fWord','fFrom','fTo'])$(i).value='';$('fWhen').value='3';fAll=false}

/* ================= share the app: the link only, sent by the phone's own share menu ================= */
const APP_LINK='https://naderarazek.github.io/Spending-/';
$('shLink').textContent=APP_LINK;$('shGo').hidden=!navigator.share;
$('shGo').onclick=async()=>{$('shMsg').textContent='';try{await navigator.share({title:'Budget In Control',text:'I use this app to see where my money goes. It is private and works offline.',url:APP_LINK});$('wShare').hidden=true}catch(e){if(!e||e.name!=='AbortError')$('shMsg').textContent='That did not open. Copy the link instead.'}};
$('shCopy').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(APP_LINK);ok=true}catch(e){try{const r=document.createRange();r.selectNodeContents($('shLink'));const g=getSelection();g.removeAllRanges();g.addRange(r);ok=document.execCommand('copy');g.removeAllRanges()}catch(x){}}
  $('shMsg').textContent=ok?'✓ Copied. Paste it in a message.':'Press and hold the link to copy it.'};

/* ================= screens and the bottom bar ================= */
let tab='home',sub='',editFrom=null,editSub='';
function show(t,s2,noHist){tab=t;sub=s2||'';if(sub&&!document.querySelector('[data-scr="'+t+'"][data-sub="'+CSS.escape(sub)+'"]'))sub='';document.body.dataset.tab=t;closeSheets();
  document.querySelectorAll('[data-scr]').forEach(el=>{el.hidden=el.dataset.scr!==t||('sub' in el.dataset&&el.dataset.sub!==sub)});
  document.querySelectorAll('#tabbar button').forEach(b=>{const on=b.dataset.tab===t;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('monnav').hidden=t==='add'||t==='more';fitMonth();
  if(!noHist){const h='#'+t+(sub?'-'+sub:'');if(location.hash!==h){try{history.pushState(null,'',h)}catch(e){try{location.hash=h}catch(x){}}}}
  try{window.scrollTo(0,0)}catch(e){}
  document.querySelectorAll('[data-scr]').forEach(el=>{if(!el.hidden){replay(el,'fade');if(t==='stats'||t==='home')replay(el,'grow')}});
  requestAnimationFrame(fitN);if(t==='home'){heroPaint(true);requestAnimationFrame(fitHome);if(jigPending){jigPending=false;setTimeout(jiggle,280)}}
  if(t==='add'){freshDay();renderQuick();showSel($('tiles'));showSel($('subchips'))}
  if(t==='more')renderMore();if(t==='more'&&sub==='plan')renderPlan();if(t==='more'&&sub==='find')renderFind();if(t==='more'&&sub==='help')renderHelp();else demoStop();if(coachOn&&t!=='add')coachEnd();
  if(t==='add'&&!editing)setTimeout(()=>{try{$('amt').focus({preventScroll:true})}catch(e){}},60)}
function fromHash(){const top=[...document.querySelectorAll('.sheet:not([hidden]),#vGoal:not([hidden]),#vCat:not([hidden])')].pop();
  if(top){top.hidden=true;try{history.pushState(null,'','#'+tab+(sub?'-'+sub:''))}catch(e){}return}
  const m=(location.hash||'').slice(1).split('-'),t=['home','add','list','stats','more'].includes(m[0])?m[0]:'home';if(editing&&t!=='add'){editFrom=null;resetForm()}show(t,t==='more'||t==='stats'?m[1]||'':'',true)}
let hashSkip=0;addEventListener('popstate',()=>{const w=document.querySelector('.sheet:not([hidden]),#vGoal:not([hidden]),#vCat:not([hidden])');if(w)hashSkip=Date.now();fromHash()});addEventListener('hashchange',()=>{if(Date.now()-hashSkip<400)return;fromHash()});
/* tapping beside a small window closes it */
document.addEventListener('click',e=>{const t=e.target;if(t.classList&&t.classList.contains('sheet')&&t.id[0]==='w')t.hidden=true});
function renderMore(){const g=(S.goals||[]).length,r=(S.rules||[]).filter(x=>!x.stopped&&!ruleDone(x)).length,c=(S.custom||[]).length,lb=S.lastBackup;
  const nb=!lb,ks=dek&&S.rk&&!S.rkOk;
  const items=[['data','🔒','Backup and security',ks?'⚠️ Save your spare key':lb?'Last backup '+shortD(lb):'⚠️ No backup yet'],['goals','🎯','Savings goals',g?g+' goal'+(g===1?'':'s'):'Holiday, a car…'],['plan','📊','Budget plan',planCount()?planCount()+' planned':'Share out your income'],['rules','🔁','Regular payments',r?r+' active':'Rent, subscriptions…'],['groups','🗂️','Groups and categories',c?c+' of your own':'Icons and names'],
    ['prefs','🏦','Import and preferences','Bank, payday, colours'],['debts','🤝','Who owes who',(n=>n?n+' open':'Lent or borrowed')((S.debts||[]).filter(d=>debtLeft(d)>0).length)]];
  $('mtiles').innerHTML=items.map(([id,ic,t,d],i)=>stile('data-tab="more" data-sub="'+id+'"',ic,t,d,i?'mtile':'mtile wide',!i&&(nb||ks))).join('')+'<div class="tri">'+stile('data-tab="more" data-sub="find"','🔍','Find and filter','','t3b')+stile('data-tab="more" data-sub="help"','❓','Help','','t3b mtile')+stile('data-open="wShare"','💌','Share the app','','t3b')+'</div>';renderParts()}
const shortD=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const stile=(attr,ic,t,d,cls,warn)=>'<button type="button" class="stile '+(cls||'')+'" '+attr+'><span class="ic" aria-hidden="true">'+ic+'</span><span><b>'+esc(t)+'</b><small'+(warn?' class="warn"':'')+'>'+esc(d)+'</small></span></button>';
/* Backup and Preferences: buttons that open one small window each */
function renderParts(){const lb=S.lastBackup,set=(id,t,w)=>{const el=$(id);if(el){el.textContent=t;el.classList.toggle('warn',!!w)}};
  set('stBackup',lb?'Last one '+shortD(lb):'No backup yet',!lb||Date.now()-lb>30*864e5);set('stKey',S.rk&&!S.rkOk?'Not saved yet':'Your way back in',S.rk&&!S.rkOk);
  set('stLock',!dek?'Off':bioWrap?'Fingerprint is on':'Password is on',!dek);
  set('stCur',(curOf()[0]===S.currency?'':curOf()[0]+' ')+curOf()[1]);const th=themeOf();set('stTheme',ACCENTS[accentOf()][1]+', '+(th==='light'?'light':th==='dark'?'dark':'like my device'));
  set('stMonth','On the '+msSay());const dp=payOf(S.payDef);set('stPay',dp?'Usually '+dp.name:'Card, cash…');set('stFriend',S.friendly!==false?'On':'Off')}

/* ================= start ================= */
async function boot(){
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(v=>{persisted=v}).catch(()=>{})}catch(e){}
  await vaultLoad();
  render();resetForm();renderInstall();
  let storageOK=true;try{localStorage.setItem('__t','1');localStorage.removeItem('__t')}catch(e){storageOK=false}
  if(!storageOK)toast('This browser is blocking storage. Turn off private browsing, or use Chrome, Edge, Safari or Firefox.',false);
  if(!cryptoOK){$('w1').disabled=$('w2').disabled=$('wSet').disabled=true;$('wErr').textContent='Encryption is not available here. Open the app from its https:// address.'}
  await bioCheck();
  fromHash();
  const raw=readRaw();
  if(!raw){let old=null;try{old=JSON.parse(localStorage.getItem('my-spending-v1')||'null')}catch(e){}
    if(old&&old.app==='my-spending'){if(old.enc){legacy=old;$('app').hidden=true;showLock(false);$('lErr').textContent='New version: enter your password once to move your data to the safer format.';return}legacyData=old.data}
    let toured=false;try{toured=!!localStorage.getItem('bic-tour')}catch(e){}
    if(legacyData||toured)$('vWelcome').hidden=false;else setupStart();return}
  $('app').hidden=true;showLock(true);
}
boot();
}
