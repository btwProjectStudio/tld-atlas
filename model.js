'use strict';
// A playthrough only references the stable IDs in this edition of the index.
const A=atlas, K=A.keys, items=new Map(), types=A.groups.flatMap(g=>g[1]);
const normalize=s=>s.normalize('NFC').toLowerCase().replace(/[áéíóúüñ]/g,c=>c.normalize('NFD')[0]).replace(/ё/g,'е').replace(/[^\p{L}\p{M}\p{N}]/gu,' ').replace(/\s+/g,' ').trim();
const byRegion={}, regions={}, categories={}, typeIndex={};
const color=['#f5b66e','#6ad9c4','#f0847b','#8bce86','#7dbafe','#be9af2'];
const symbols=['tools','fire','paw','leaf','mountain','bag'];
for(const [g,[,ids]] of A.groups.entries()) for(const id of ids) {
  categories[id]=g;
  typeIndex[id]=normalize(A.legend[id].join(' ')+' '+(A.extra[id]||''));
}
typeIndex[34]+=' восковые цилиндры wax cylinders';
typeIndex[39]+=' special places points of interest';
function register(o){
  items.set(o.id,o);byRegion[o.k].push(o);return o;
}
A.alias[18]+=' перевал отсеченный отрезанный отрезаный sundered pass перевал отрезанный';
A.alias[10]=(A.alias[10]||'')+' горный город город милтон mountain town milton';
for(const k of K){
  regions[k]=normalize(A.names[k].join(' ')+' '+(A.alias[k]||''));
  byRegion[k]=[];
  A.hits[k].forEach(([j,x,y],i)=>{
    const id='m'+k+'-'+i;
    register({id,k,j,x,y,name:A.legend[j],kind:'item',...annaPinInfo.get(id)});
  });
}
const landmarks=A.places.map(([k,x,y,name,rank,show],i)=>register({
  id:'l'+i,k,x,y,name,rank,show,kind:'place',terms:normalize(name.join(' '))
}));
// A sheet symbol can be offset for print legibility. Keep the index and
// journal IDs intact. Only these indoor symbols use a shared building anchor.
function anchorSymbol(id,j,anchor,site=null){
 const p=items.get(id),target=items.get(anchor);
 if(!p||!target||p.k!==target.k||p.j!==j)return;
 p.indexXY=[p.x,p.y];p.x=target.x;p.y=target.y;
 if(site)p.fixtureSite=site;
}
// Trapper’s Homestead uses the main landmark rather than its equipment inset.
// The second cabin caption was in an equipment callout on the old sheet.
// Preserve its legacy journal key, but use one destination in both locales.
{
 const home=items.get('l192'),old=items.get('l196');
 anchorSymbol(old.id,undefined,home.id);
 old.aliasOf=home.id;old.show=0;
 home.terms=old.terms=home.terms+' '+old.terms+' trappers homestead trappers cabin';
 home.name=old.name=['Хижина зверолова','Trapper’s Homestead'];
}
if(items.get('m13-273')?.j===14)anchorSymbol('l620',undefined,'m13-273');
for(const [site,fixtures] of Object.entries({
 l620:[['m13-213',28],['m13-226',25],['m13-235',26]],
 l181:[['m3-63',25],['m3-188',28],['m3-228',26]],
 l398:[['m6-91',25],['m6-119',26]],
 // Rows of fixed equipment beside an unambiguous building on the sheet.
 // No random loot, wildlife or shared structures are moved by proximity.
 l174:[['m3-72',25],['m3-235',26]],
 l192:[['m3-74',25],['m3-239',26],['m3-189',28],['m3-261',29]],
 l56:[['m16-261',25],['m16-317',26]],
 l93:[['m9-89',25],['m9-123',26],['m9-100',28]],
 l353:[['m4-215',25],['m4-286',26]],
 l288:[['m7-245',25],['m7-285',26],['m7-260',28]]
}))for(const [id,j] of fixtures)anchorSymbol(id,j,site,site);
const inside=(k,x,y)=>{
  const b=A.boxes[k];return !!b&&x>=b[0]&&y>=b[1]&&x<=b[0]+b[2]&&y<=b[1]+b[3];
};
const links=k=>[...new Set(A.edges.flatMap(([a,b])=>k===a?[b]:k===b?[a]:[]))];
const crossings=(k,n)=>A.edges.filter(([a,b])=>(a===k&&b===n)||(b===k&&a===n)).map(e=>e[2]);
// Steam guide links can forward a literal &amp; before each map parameter.
// Leave escaped data inside parameter values (including %26) untouched.
const params=new URLSearchParams(location.search.replace(/&amp;(?=(?:lang|region|site|point|floor|stop|view|pins|types|route|rope|rail|journey)=)/g,'&'));
let useRope=params.get('rope')!=='0';
function shortest(start,end,allowRope=useRope){
  const paths=[[start]],seen=new Set([start]);
  for(const path of paths){
    const u=path.at(-1);
    if(u===end)return path;
    for(const n of links(u)) if(!seen.has(n)&&(allowRope||!crossings(u,n).includes(4))){paths.push([...path,n]);seen.add(n)}
  }
  return [];
}
const runId=()=>Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16).padStart(8,'0')).join('');
const blank=()=>({uid:runId(),tallies:{},stops:[],surveys:[],title:'',done:[],stars:[],notes:[],stock:[],presets:[],journal:'',level:1,probes:{},finds:[]});
const fresh=()=>({schema:'bps-tld-1',current:0,runs:[blank()]});
function validate(v){
  const check=x=>{if(!x)throw Error('Invalid BPS data')};
  const text=(s,n)=>typeof s==='string'&&s.length<=n;
  check(v?.schema==='bps-tld-1'&&Array.isArray(v.runs)&&v.runs.length>0&&v.runs.length<=30&&Number.isInteger(v.current)&&!!v.runs[v.current]);
  let runs=v.runs.map(r=>{
    check(text(r.title,50)&&text(r.journal,20000)&&Array.isArray(r.notes)&&r.notes.length<=3000);
    let known=new Set();
    const notes=r.notes.map(n=>{
      check(text(n.id,55)&&/^n[a-z0-9_-]+$/.test(n.id)&&!known.has(n.id)&&K.includes(n.k)&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&inside(n.k,n.x,n.y));
      check(text(n.title,80)&&n.title.trim()&&text(n.body,2000)&&[0,1,2,3].includes(n.tint));
      known.add(n.id);
      return {id:n.id,k:n.k,x:n.x,y:n.y,title:n.title,body:n.body,tint:n.tint};
    });
    function refs(a){
      check(Array.isArray(a)&&a.every(x=>typeof x==='string'&&(items.has(x)||known.has(x))));
      return [...new Set(a)];
    }
    const supplies=r.stock??[],sets=r.presets??[];
    check(Array.isArray(supplies)&&supplies.length<=500&&Array.isArray(sets)&&sets.length<=25);
    const stock=supplies.map(s=>{
      check(K.includes(s.k)&&text(s.title,70)&&text(s.spot,80)&&Number.isInteger(s.total)&&s.total>=0&&s.total<=9999);
      return {k:s.k,title:s.title,spot:s.spot,total:s.total};
    });
    const presets=sets.map(s=>{
      check(text(s.title,45)&&Array.isArray(s.ids)&&s.ids.every(id=>types.includes(id))&&s.ids.length<=types.length);
      return {title:s.title,ids:[...new Set(s.ids)]};
    });
    const level=r.level??1, probes=r.probes??{};
    check(Number.isInteger(level)&&level>=0&&level<=4);
    check(typeof probes==='object'&&!Array.isArray(probes)&&Object.keys(probes).length<=12000);
    for(const [key,value] of Object.entries(probes)){
      const [lv,site,area,j]=key.split(':');
      check(/^[0-4]:(?:l\d+|m\d+-\d+):[0-9]:\d{1,3}$/.test(key)&&items.has(site)&&[true,false].includes(value)&&+j>=10&&+j<=110);
    }
    const records=r.finds??[];
    check(Array.isArray(records)&&records.length<=6000);
    const finds=records.map(f=>{
      check(f&&text(f.site,25)&&items.has(f.site)&&Number.isInteger(f.zone)&&f.zone>=0&&f.zone<=9&&Number.isInteger(f.level)&&f.level>=0&&f.level<=4);
      check(text(f.title,80)&&f.title.trim()&&Number.isInteger(f.qty)&&f.qty>=1&&f.qty<=9999);
      return {site:f.site,zone:f.zone,level:f.level,title:f.title.trim(),qty:f.qty};
    });
    const uid=typeof r.uid==='string'&&/^[a-f0-9]{32}$/.test(r.uid)?r.uid:runId();
    const stops=r.stops??[];
    check(Array.isArray(stops)&&stops.length<=18000);
    check(stops.every(k=>typeof k==='string'&&/^[0-4]:(?:l\d+|m\d+-\d+):[a-zA-Z0-9_-]{1,28}:[a-zA-Z0-9_-]{1,28}$/.test(k)&&items.has(k.split(':')[1])));
    const surveys=r.surveys??[];
    check(Array.isArray(surveys)&&surveys.length<=12000);
    check(surveys.every(k=>typeof k==='string'&&/^[0-4]:(?:l\d+|m\d+-\d+):[0-9]$/.test(k)&&items.has(k.split(':')[1])));
    const tallies=r.tallies??{};
    check(typeof tallies==='object'&&!Array.isArray(tallies)&&Object.keys(tallies).length<=items.size*5);
    for(const [key,n] of Object.entries(tallies))check(/^[0-4]:m\d+-\d+$/.test(key)&&items.get(key.slice(2))?.j&&Number.isInteger(n)&&n>=0&&n<=9999);
    return {uid,stops:[...new Set(stops)],tallies:{...tallies},surveys:[...new Set(surveys)],title:r.title,level,finds,probes:{...probes},notes,stock,presets,done:refs(r.done),stars:refs(r.stars),journal:r.journal};
  });
  return {schema:v.schema,current:v.current,runs};
}
function searchFor(query,k){
  const q=normalize(query).split(' ').filter(Boolean);
  if(!q.length)return {regions:[],types:[],places:[]};
  const match=term=>q.every(word=>term.includes(word));
  return {
    regions:K.filter(r=>match(regions[r])),
    types:types.filter(j=>match(typeIndex[j])),
    places:landmarks.filter(p=>!p.aliasOf&&match(p.terms)).sort((a,b)=>(b.k===k)-(a.k===k))
  };
}
const $=id=>document.getElementById(id);
const esc=val=>String(val??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const prefix='bps.tld.edition1.';
function read(key){
  try{return localStorage.getItem(prefix+key)}catch{return null}
}
function save(key,value){
  try{localStorage.setItem(prefix+key,value);return true}catch{return false}
}
function loadBook(){
  const raw=read('book');
  if(raw)try{return validate(JSON.parse(raw))}catch{locked=true}
  return fresh();
}
let locked=false, book=loadBook();
const run=()=>book.runs[book.current], done=()=>new Set(run().done);
const get=id=>items.get(id)||run().notes.find(n=>n.id===id);
const label=o=>o.name?(typeof atlasTerm==='function'?atlasTerm(o.id,o.name):localized(o.name)):o.title;
function commit(){
  if(locked||!save('book',JSON.stringify(book))){
    toast(t('Журнал хранится только до закрытия. Экспортируйте копию.','Session only. Export your journal before closing.'),6000);
    return false;
  }
  return true;
}
const requestedLang=params.get('lang')||read('lang')||navigator.language;
let lang=/^ru/i.test(requestedLang)?0:/^es/i.test(requestedLang)?2:1;
const t=(ru,en)=>lang===2?intoES(en):lang===1?en:ru, nameOf=k=>typeof atlasTerm==='function'?atlasTerm('region.'+k,A.names[k]):localized(A.names[k]), typeOf=j=>localized(A.legend[j]);
const idOf=slug=>K.find(n=>A.slugs[n]===slug);
const islandRequest=params.get('region')==='anna-island';
let islandFocus=false;
function leaveAnna(){islandFocus=false}
const linkedRegion=(islandRequest?19:null)||idOf(params.get('region'))||items.get(params.get('point'))?.k||items.get(params.get('site'))?.k;
let region=linkedRegion||idOf(read('region'))||3;
// Remembering the last region never counts as selecting one on the world map.
let mode=!islandRequest&&linkedRegion&&params.get('view')!=='world'?'detail':'world';
// The all-pins choice belongs to the current visit only. Legacy view=detail
// links describe the map viewport, never consent to reveal its contents.
let revealedRegion=null,pinsHidden=false;
const hasPinConsent=()=>mode==='detail'&&revealedRegion===region;
const allPinsShown=()=>hasPinConsent()&&!pinsHidden;
const spoilerFree=()=>!active.size&&!allPinsShown();
let page='map', openGroup=-1, search='', mobileOpen=false, collapsed=mode==='world'&&!params.has('types')&&!params.has('route');
let selected=null, placing=false, hideDone=read('hide')==='1', namesOn=true;
let day=read('palette')==='day', meridian=region, destination=region===4?3:4, route=[], pace=+read('pace')||'';
let journalTab='notes', resultPage=0;
const mobile=()=>window.matchMedia('(max-width: 800px), (max-height: 510px)').matches;
const hardExclusions=new Set([46,47,48,49,52,53,102]);
const itemAllowedAt=(j,level)=>level<3||!hardExclusions.has(j);
const allowed=j=>itemAllowedAt(j,run().level);
// The hammer can spawn on every preset. Its mapped locations cover only the first three.
const pinAllowedAt=(j,level)=>itemAllowedAt(j,level)&&(j!==54||level<3);
const pinAllowed=j=>pinAllowedAt(j,run().level);
const visibleTypes=()=>types.filter(pinAllowed);
let active=new Set((params.get('types')||'').split(',').map(Number).filter(x=>types.includes(x)&&pinAllowed(x)));
if(params.get('pins')==='none'||active.size===visibleTypes().length)active.clear();
function mapItems(k=region){
 if(!active.size&&(!allPinsShown()||k!==region))return [];
 const checks=hideDone?done():null;
 return byRegion[k].filter(p=>p.j&&pinAllowed(p.j)&&(!active.size||active.has(p.j))&&!checks?.has(p.id));
}

const isCustom=o=>o?.id?.startsWith('n');
const personalColors=['#ffaf58','#61dfc7','#ff8583','#b39bff'];
function linkURL(includePoint=false){
  let url=new URL(location.href);
  url.hash='';url.search='';
  const q=url.searchParams;
  q.set('region',mode==='world'&&islandFocus?'anna-island':A.slugs[region]);q.set('lang',languageCode());
  if(route.length&&!useRope&&route.some(isTrack))q.set('rope','0');
  q.set('view',mode);
  if(active.size&&active.size<visibleTypes().length)q.set('types',[...active].join(','));
  else q.set('pins','none');
  if(route.length)q.set('route',[route[0],route.at(-1)].map(k=>A.slugs[k]).join(','));
  if(includePoint&&$('dialog').open){
    const train=$('dialog').querySelector('[data-rail]');
    if(train){q.set('rail',train.dataset.rail);return url.href}
    if(viewing&&$('findSlot')){
      q.set('region',A.slugs[viewing.k]);q.delete('journey');q.delete('view');q.set('site',viewing.id);
      q.set('floor',String(floorIndex));q.set('point',viewing.id);
      if($('roomSlot')?.dataset.stop)q.set('stop',$('roomSlot').dataset.stop);
      return url.href;
    }
  }
  if(includePoint&&selected&&items.has(selected)&&pinAllowed(items.get(selected).j))q.set('point',selected);
  return url.href;
}
function syncURL(){
  save('region',A.slugs[region]);
  if(location.protocol.startsWith('http'))history.replaceState(null,'',linkURL(true));
}
