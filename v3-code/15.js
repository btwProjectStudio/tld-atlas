
'use strict';
// A single chart carries its own local height datum. No cross-region elevation differences.
const bpsText=(ru,en,es)=>[ru,en,es][lang]||en;
const topography=(()=>{
 const T=bpsText,units=()=>T('м','m','m');
 let current=null,level=read('contours')===null?1:clamp(parseInt(read('contours'))||0,0,2);
 let line=null;
 const modeName=()=>T('Рельеф','Terrain','Relieve');
 const regionGrid=k=>{
  const meta=reliefIndex[k];
  if(!meta?.grid)return null;
  if(current?.k===k)return current;
  const [nx,ny,floor,step,raw]=meta.grid,bytes=atob(raw),[X,Y,W,H]=A.boxes[k];
  const n=nx*ny,data=new Float32Array(n),woods=new Uint8Array(n);
  for(let i=0;i<n;i++){
   const h=bytes.charCodeAt(i);
   data[i]=h===255?NaN:floor+step*h;
   woods[i]=(bytes.charCodeAt(n+(i>>3))>>(i&7))&1;
  }
  return current={...meta,k,X,Y,W,H,nx,ny,dx:W/nx,dy:H/ny,data,woods,paths:new Map()};
 };
 function space(g,x,y){
  if(!g||x<0||y<0||x>g.W||y>g.H)return null;
  if(!g.frames)return {p:g.projection,range:g.range};
  const i=g.frames.findIndex(([u,v,w,h])=>x>=u&&x<=u+w&&y>=v&&y<=v+h);
  return i<0?null:{p:i===0?g.north:g.projection,range:g.range[i]};
 }
 // Metric offsets are computed from the independently fitted horizontal axes.
 function sample(g,x,y){
  if(!g||x<0||y<0||x>g.W||y>g.H)return NaN;
  const u=clamp(x/g.dx-.5,0,g.nx-1),v=clamp(y/g.dy-.5,0,g.ny-1);
  const x0=Math.min(u|0,g.nx-2),y0=Math.min(v|0,g.ny-2),j=y0*g.nx+x0;
  const fx=u-x0,fy=v-y0,dat=g.data;
  return (dat[j]*(1-fx)+dat[j+1]*fx)*(1-fy)+(dat[j+g.nx]*(1-fx)+dat[j+g.nx+1]*fx)*fy;
 }
 function water(k,x,y){
  const observed=waterReadout(k,x,y);
  if(observed)return observed;
  const probe=spruceCache.probeSurface??=surface(1,1).getContext('2d');
  return probe.isPointInPath(overviewWater(k),x,y,'evenodd')?T('Водоём','Water','Agua'):'';
 }
 function describe(k,x,y,wet=true){
  const g=regionGrid(k),s=space(g,x,y);
  if(!s)return null;
  const body=wet?water(k,x,y):'';
  if(body)return {name:body,water:true,p:s.p};
  const v=sample(g,x,y);
  if(!Number.isFinite(v))return {name:T('Нет замера','No reading','Sin datos'),p:s.p};
  const [r,sx,ox,oy,sy]=s.p,[lo,hi]=s.range;
  const near=(a,b)=>sample(g,x+a*sx,y+b*sy);
  const gradient=(a,b)=>Number.isFinite(a+b)?(a-b)/20:Number.isFinite(a)?(a-v)/10:Number.isFinite(b)?(v-b)/10:NaN;
  const gx=gradient(near(10,0),near(-10,0)),gy=gradient(near(0,10),near(0,-10));
  const slope=Math.round(Math.atan(Math.hypot(gx,gy))*180/Math.PI);
  const pos=(v-lo)/Math.max(1,hi-lo);
  let lower=0,higher=0,all=0;
  for(let i=0;i<8;i++){
   const val=near(48*Math.cos(i*Math.PI/4),48*Math.sin(i*Math.PI/4));
   if(!Number.isFinite(val))continue;
   if(val<v-5)lower++;if(val>v+5)higher++;all++;
  }
  const wooded=g.woods[clamp(Math.floor(y/g.dy),0,g.ny-1)*g.nx+clamp(Math.floor(x/g.dx),0,g.nx-1)]===1;
  const name=!Number.isFinite(slope)?modeName():
   slope>=38?T('Крутой склон','Steep slope','Ladera abrupta'):
   lower>=5&&!higher&&pos>.56?T('Вершина','Summit','Cumbre'):
   slope>=19?T('Склон','Slope','Ladera'):
   higher>=4&&!lower&&all>=5?T('Ложбина','Hollow','Vaguada'):
   lower>=4&&!higher?T('Холм','Hill','Colina'):
   pos>.76?T('Высокогорье','High ground','Tierras altas'):
   slope>=8?T('Пологий склон','Gentle slope','Pendiente suave'):
   wooded?T('Лес','Woodland','Bosque'):
   pos<.12&&higher>=2?T('Низина','Lowland','Tierras bajas'):
   T('Равнина','Level ground','Llanura');
  return {name,height:v,slope,p:s.p,wooded};
 }
 // Crossings are keyed by grid edge. Follow complete linear chains through
 // their shared nodes before drawing curves. Missing data always breaks a line.
 function traces(g,interval){
  if(g.paths.has(interval))return g.paths.get(interval);
  const fine=new Path2D(),major=new Path2D(),{nx,ny,dx,dy,data}=g,levels=new Map();
  for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){
   const i=y*nx+x,a=data[i],b=data[i+1],c=data[i+1+nx],d=data[i+nx];
   if(!Number.isFinite(a+b+c+d))continue;
   const lo=Math.min(a,b,c,d),hi=Math.max(a,b,c,d);
   for(let z=Math.floor(lo/interval)+1;z*interval<=hi;z++){
    const v=z*interval;
    let group=levels.get(z);
    if(!group)levels.set(z,group=new Map());
    const edges=[];
    const insert=(id,u,w)=>{
     let node=group.get(id);
     if(!node)group.set(id,node={x:(x+.5+u)*dx,y:(y+.5+w)*dy,f:null,b:null,used:false});
     edges.push(node);
    };
    if((a<v)!==(b<v))insert(i*2,(v-a)/(b-a),0);
    if((b<v)!==(c<v))insert(i*2+3,1,(v-b)/(c-b));
    if((d<v)!==(c<v))insert((i+nx)*2,(v-d)/(c-d),1);
    if((a<v)!==(d<v))insert(i*2+1,0,(v-a)/(d-a));
    if(edges.length===4&&(a<v)!==((a+b+c+d)*.25<v))edges.push(edges.shift());
    for(let n=0;n<edges.length;n+=2){
     const u=edges[n],t=edges[n+1];
     if(u.f)u.b=t;else u.f=t;
     if(t.f)t.b=u;else t.f=u;
    }
   }
  }
  for(const [alt,group] of levels){
   const path=alt%4===0?major:fine;
   function walk(start){
    let prev=null,p=start,arr=[];
    while(p&&!p.used){
     arr.push(p);p.used=true;
     const next=p.f===prev?p.b:p.f;prev=p;p=next;
    }
    const last=arr.length-1,loop=p===start;
    if(last<2||loop&&last<4)return;
    const mid=(q,s)=>[(q.x+s.x)/2,(q.y+s.y)/2];
    if(loop)path.moveTo(...mid(arr[last],start));else path.moveTo(start.x,start.y);
    for(let i=loop?0:1;i<last;i++){
     const a=arr[i],b=arr[i+1];
     path.quadraticCurveTo(a.x,a.y,...mid(a,b));
    }
    const end=arr[last];
    if(loop){path.quadraticCurveTo(end.x,end.y,...mid(end,start));path.closePath()}
    else path.lineTo(end.x,end.y);
   }
   for(const node of group.values())if(!node.used&&!node.b)walk(node);
   for(const node of group.values())if(!node.used)walk(node);
  }
  const mask=new Path2D();mask.rect(0,0,g.W,g.H);mask.addPath(overviewWater(g.k));
  const set={fine,major,mask};
  if(g.paths.size>=3)g.paths.delete(g.paths.keys().next().value);
  g.paths.set(interval,set);
  return set;
 }
 function spacing(g){
  const span=g.frames?95:g.range[1]-g.range[0],step=g.grid[3];
  const detail=z*g.units;
  const ideal=Math.max(step*2,Math.min(span/6+3,Math.max(4,8/detail))*(level===2?.62:1));
  return [5,10,15,20,25,40,50,75,100,150].find(n=>n>=ideal)||200;
 }
 function engrave(k){
  if(!level||mode!=='detail')return;
  const g=regionGrid(k);if(!g)return;
  const interval=spacing(g);
  if(moving&&!g.paths.has(interval)&&!g.paths.size)return;
  const q=moving&&!g.paths.has(interval)?[...g.paths.values()].at(-1):traces(g,interval);
  ctx.save();ctx.translate(g.X,g.Y);
  ctx.beginPath();ctx.rect(0,0,g.W,g.H);ctx.clip();ctx.clip(q.mask,'evenodd');
  ctx.lineJoin='round';ctx.lineCap='round';
  ctx.strokeStyle=day?'#5c391c':'#35261e';
  const power=clamp(.65+g.units*z*.85,.72,1.3)*(level===2?1.52:1);
  ctx.globalAlpha=.22*power;ctx.lineWidth=.68/z;ctx.stroke(q.fine);
  ctx.globalAlpha=.38*power;ctx.lineWidth=1.04/z;ctx.stroke(q.major);
  ctx.restore();
 }
 const mountain='<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7"><path d="M1 19 8 7l4 6 5-10 6 16Zm4-6 3-1 2 2 2-1m2-4 3 1 2-2"/></svg>';
 const lenses='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.65"><circle cx="6" cy="16" r="4.3"/><circle cx="18" cy="16" r="4.3"/><path d="m2 14 4-10h4v11m4 0V4h4l4 10M10 8h4m-4 4h4"/></svg>';
 function instrument(){
  const title=modeName(),measure=T('Замеры','Surveys','Mediciones');
  return `<aside id="instruments" class="float">
    <button type="button" data-a="relief" aria-label="${title}" title="${title}">${mountain}<b>${title}</b></button>
    <div class="topoDetail"><span class="topoGradient"></span><strong id="landform">—</strong><small id="elevation"></small>
     <div id="metricScale"><i></i><small></small></div>
    </div>
    <button type="button" data-a="measurements" class="${fieldPoints.enabled()?'surveyOn':''}" aria-label="${measure}" title="${measure}">${lenses}<b>${measure}</b></button>
    ${sourceGuide.control()}
   </aside>
   <div id="quickHeight" hidden></div>
   ${picking()?btn('stopProfile','close',line.a?T('Укажите конец','Select end point','Marca el fin'):T('Укажите начало','Select start point','Marca el inicio'),'choose'):''}`;
 }
 function metric(p){
  const box=$('metricScale');
  if(!box)return;
  box.hidden=!p;
  if(!p)return;
  const pxm=z*p[1],steps=[1,2,5,10,20,25,50,100,150,200,250,300,400,500,750,1000,1500,2000];
  const n=steps.filter(x=>pxm*x<=99).at(-1)||1;
  box.firstElementChild.style.width=(pxm*n).toFixed(2)+'px';
  const s='≈ '+n+' '+units();
  if(box.lastElementChild.textContent!==s)box.lastElementChild.textContent=s;
 }
 function readout(){
  const el=$('instruments');if(!el)return;
  const [X,Y,W,H]=A.boxes[region],g=regionGrid(region);
  const [u,v]=position?pointAt(...position):[cx,cy],x=u-X,y=v-Y;
  const r=describe(region,x,y);
  const [width,height]=rotatedSize(W,H);
  const room=!mobile()&&h>420&&((w-width*z)/2>201||((h-height*z)/2>265&&w>=680));
  const large=room&&w>672;
  if(large!==el.classList.contains('expanded'))el.classList.toggle('expanded',large);
  const noData=T('Вне сетки','Off grid','Fuera de la malla');
  const label=!g?T('Схема','Diagram','Esquema'):r?.name||noData;
  const text=r?.height!=null?'≈ '+Math.round(r.height)+' '+units()+(Number.isFinite(r.slope)?' · '+r.slope+'°':''):'';
  const show=(a,s)=>{if(a&&a.textContent!==s)a.textContent=s};
  show($('landform'),label);show($('elevation'),text);
  const q=$('quickHeight');
  const on=!!(g&&r&&!large&&!r.water&&(position||mobile())&&h>=405&&!selected&&!placing&&!picking());
  if(q.hidden===on)q.hidden=!on;
  if(on)show(q,label+(text?'   '+text:''));
  metric(r?.p||g&&!g.frames&&g.projection);
 }
 function legend(){
  const g=regionGrid(region);
  const bands=[
   ['#377c73',T('Низины и долины','Lowlands and valleys','Tierras bajas y valles')],
   ['#9dac67',T('Поляны и пологие участки','Clearings and gentle ground','Claros y llanuras')],
   ['#1a544b',T('Лес и рощи','Forest and groves','Bosques y arboledas')],
   ['#bd8e56',T('Холмы и возвышенности','Hills and uplands','Colinas y zonas altas')],
   ['#928273',T('Крутые склоны и скалы','Steep slopes and rock','Pendientes y rocas')],
   ['#e1e9e3',T('Верхние гребни','Upper ridges','Crestas altas')]
  ];
  const options=[T('Выкл.','Off','No'),T('Обычные','Standard','Normal'),T('Частые','Dense','Densas')];
  const msg=g?T('Проведите курсором по карте. Высота дана по местной шкале игры, угол склона усреднён на участке около 20 м. Цвет зависит от высоты внутри региона, растительности и освещения.',
    'Move across the map to read local game height and slope averaged over about 20 m. Colours depend on elevation within this region, cover and light.',
    'Pasa el cursor por el mapa. Se muestran la altura local del juego y la pendiente media en unos 20 m. El color depende de la altura en la región, la vegetación y la luz.'):
    T('Для этой схемы нет замеров высот. Цвета условные.','There are no measured heights for this diagram. Colours are illustrative.','Sin mediciones de altitud en este esquema. Los colores son orientativos.');
  dialog(modeName(),`<section class="surveyPanel"><h3>${esc(nameOf(region))}</h3>
   <div class="topoBands">${bands.map(([color,name])=>'<div><i style="background:'+color+'"></i>'+name+'</div>').join('')}</div>
   <p>${msg}</p>
   ${g?`<h3>${T('Горизонтали','Contour lines','Curvas de nivel')}</h3>
    <div class="surveyChoice">${options.map((s,i)=>btn('contour:'+i,null,s,i===level?'accent':'secondary','aria-pressed="'+(i===level)+'"')).join('')}</div>
    <p>${level?T('Шаг по высоте','Contour interval','Equidistancia')+' ≈ '+spacing(g)+' '+units()+'. ':''}${T('Чем ближе линии друг к другу, тем круче склон. При приближении шаг меняется.','The closer the lines, the steeper the slope. Spacing changes with zoom.','Cuanto más juntas están las curvas, mayor es la pendiente. El intervalo cambia con el zoom.')}</p>
    ${(region===24||region===25)?'<p>'+T('Высоты доступны лишь на части листа. Профиль строится внутри одной зоны.','Only part of this sheet is surveyed. Draw a profile inside one zone.','Solo hay alturas en parte del mapa. Traza el perfil en una sola zona.')+'</p>':''}
    <p>${T('Рельеф земли не учитывает отдельные камни, здания и мосты. Он не показывает, где можно пройти.','Ground height excludes separate rocks, buildings and bridges. It does not show passability.','El terreno no incluye rocas sueltas, edificios ni puentes. No indica si hay paso.')}</p>
    ${btn('profile','mountain',T('Профиль между двумя точками','Draw a two-point profile','Perfil entre dos puntos'),'accent')}`:''}
   </section>`);
 }
 function toggle(n){level=clamp(n|0,0,2);save('contours',String(level));legend();frame()}
 function picking(){return !!(line&&mode==='detail'&&region===line.k&&!placing)}
 function start(){
  if(!regionGrid(region))return;
  $('dialog').close();placing=false;closePopup();line={k:region};toolbar();
 }
 function stop(){line=null;toolbar()}
 function sync(){if(line&&!picking())line=null}
 function mark(){
  if(!picking()||!line.a)return;
  const [X,Y]=A.boxes[region],[sx,sy]=screen(X+line.a.x,Y+line.a.y);
  circle(sx,sy,7,'#ffd9a1','#0a1c24',3);circle(sx,sy,2,'#113038');
 }
 function pick(x,y){
  if(!picking())return;
  const g=regionGrid(region),[u,v]=pointAt(x,y);
  const a={x:u-g.X,y:v-g.Y},s=space(g,a.x,a.y);
  if(!s||!Number.isFinite(sample(g,a.x,a.y)))return toast(T('Выберите участок с измеренным рельефом','Choose surveyed ground','Elige una zona medida'));
  if(!line.a){line.a=a;line.p=s.p;toolbar();return}
  if(s.p!==line.p)return toast(T('Нужны точки в одной зоне','Choose both points in one zone','Elige puntos de la misma zona'));
  const d=Math.hypot((a.x-line.a.x)/s.p[1],(a.y-line.a.y)/s.p[4]);
  if(d<12)return toast(T('Выберите точку подальше','Choose a more distant point','Elige un punto más lejano'));
  const from=line.a;stop();profile(g,from,a,d);
 }
 function profile(g,a,b,d){
  const n=clamp(Math.ceil(d/5),4,760),val=[],wet=[];
  for(let i=0;i<=n;i++){
   const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;
   const body=!!water(g.k,x,y);
   val.push(body?NaN:sample(g,x,y));wet.push(body);
  }
  const known=val.filter(Number.isFinite);
  if(!known.length){toast(T('На отрезке нет измеренной суши','No surveyed land on this line','No hay superficie medida en este tramo'));return}
  const min=Math.floor(Math.min(...known)/5)*5-5,max=Math.ceil(Math.max(...known)/5)*5+5,unit=units();
  const sx=i=>+(55+432*i/n).toFixed(2),sy=x=>+(177-140*(x-min)/(max-min)).toFixed(2);
  const grid=Array.from({length:5},(_,i)=>{
   const v=min+(max-min)*i*.25,y=sy(v);
   return `<path d="M53 ${y}H490" stroke="#284553"/><text x="45" y="${y+4}" text-anchor="end">${Math.round(v)}</text>`;
  }).join('');
  let shape='',gaps='';
  for(let i=0;i<=n;){
   const start=i,solid=Number.isFinite(val[i]),water=wet[i];i++;
   while(i<=n&&Number.isFinite(val[i])===solid&&wet[i]===water)i++;
   const left=sx(Math.max(0,start-.5)),right=sx(Math.min(n,i-.5));
   if(!solid){
    gaps+=`<rect x="${left}" y="37" width="${right-left}" height="140" fill="${water?'#2a89b966':'#48586288'}"/>`;continue;
   }
   let path='M'+sx(start)+' '+sy(val[start]);
   for(let j=start+1;j<i;j++){
    path+='L'+sx(j)+' '+sy(val[j]);
   }
   shape+=`<path d="${path}L${sx(i-1)} 177H${sx(start)}Z" fill="url(#bpsTopoGradient)"/><path d="${path}" fill="none" stroke="#bcead3" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  const title=T('Профиль высот','Elevation profile','Perfil de elevación');
  const foot=T('Расстояние по прямой','Horizontal distance','Distancia en línea recta');
  const diff=val[n]-val[0];
  const info=T('Перепад от начала до конца','End minus start','Diferencia entre los extremos');
  dialog(title,`<section class="surveyPanel"><h3>${esc(nameOf(region))}</h3>
   <div class="topoStats"><div>${foot}<b>≈ ${Math.round(d)} ${unit}</b></div><div>${info}<b>${Number.isFinite(diff)?'≈ '+(Math.round(diff)>0?'+':'')+Math.round(diff)+' '+unit:'—'}</b></div></div>
   <svg class="profilePlot" role="img" aria-label="${title}" viewBox="0 0 530 215" fill="#abccd5" font-size="12">
    <defs><linearGradient id="bpsTopoGradient" x2="0" y2="1"><stop stop-color="#aac79d"/><stop offset="1" stop-color="#1b5649"/></linearGradient></defs>
    ${grid}${gaps}${shape}
    <text x="45" y="20" text-anchor="end">${unit}</text><text x="55" y="20">A</text><text x="487" y="20" text-anchor="end">B</text>
    <text x="55" y="198">0</text><text x="270" y="198" text-anchor="middle">${Math.round(d/2)} ${unit}</text><text x="487" y="198" text-anchor="end">${Math.round(d)} ${unit}</text>
   </svg>
   <p class="topoSites">A · X ${Math.round(a.x)} Y ${Math.round(a.y)}  →  B · X ${Math.round(b.x)} Y ${Math.round(b.y)}</p>
   <p>${T('Высоты показаны в отдельном масштабе. Синие промежутки обозначают воду и лёд, серые — участки без замеров. Отрезок не учитывает проходимость.','Vertical scale is independent. Blue gaps indicate water and ice. Grey gaps have no readings. The line does not indicate a passable route.','La escala vertical es independiente. Los huecos azules indican agua o hielo y los grises carecen de datos. El trazado no indica un camino transitable.')}</p>
   ${btn('profile','mountain',T('Построить ещё','New profile','Nuevo perfil'),'accent')}</section>`);
 }
 return {regionGrid,space,sample,describe,readout,instrument,engrave,legend,toggle,mark,picking,start,pick,stop,sync,
  state:()=>level+':'+(picking()?(line.a?[line.a.x,line.a.y].join(','):'wait'):'')};
})();
