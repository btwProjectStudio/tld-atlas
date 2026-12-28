
'use strict';
// A survey is session-local. Only known outdoor scenes can be projected.
// A filename, layer, or item coming from the JSON never becomes markup.
const fieldPoints=(()=>{
 const T=bpsText;
 const modes=['Pilgrim','Voyageur','Stalker','Interloper','Misery'];
 const sceneIds={LakeRegion:3,CoastalRegion:4,RuralRegion:5,WhalingStationRegion:6,CrashMountainRegion:7,
  MarshRegion:8,TracksRegion:9,MountainTownRegion:10,RiverValleyRegion:11,CanneryRegion:12,AshCanyonRegion:13,
  BlackrockRegion:14,BlackrockPrisonSurvivalZone:14,HubRegion:15,AirfieldRegion:16,MiningRegion:17,
  MountainPassRegion:18,RavineTransitionZone:21,DamRiverTransitionZone:22,DamRiverTransitionZoneB:22,
  HighwayTransitionZone:23,CanyonRoadTransitionZone:24,BlackrockTransitionZone:24,LongRailTransitionZone:25,LongRailTransitionZoneB:25};
 const columns='build difficulty scene instance layer kind name region x y z seen worlds';
 const outdoor=/^([A-Za-z0-9]+)(?:_(?:SANDBOX|DLC01|WILDLIFE|SANDBOX_WILDLIFE|PRISONBUILDINGS|CentralPeak|EastRidge|LowerValley|MineEntrance|NorthRidge|UpperValley|WestPassage|WestRidge))?$/;
 let rows=[],groups=new Map(),sequence=0,on=false,hoverFrame=[],currentBuild='',selection=null,atMap=null,searchTerm='',scope='region',kind='all',loaded=false;
 let importId=0,localLinks;
 function project(k,scene,layer,x,z){
  const root=scene.match(outdoor)?.[1],layerKey=layer.match(outdoor)?.[1],g=reliefIndex[k];
  if(!root||root!==layerKey||!Object.hasOwn(sceneIds,root)||sceneIds[root]!==k||!g?.projection)return null;
  const north=root==='BlackrockTransitionZone';
  const [deg,sx,ox,oy,sy]=north?g.north:g.projection;
  const c=Math.round(Math.cos(deg*Math.PI/180)),s=Math.round(Math.sin(deg*Math.PI/180));
  const u=ox+sx*(x*c+z*s),v=oy+sy*(x*s-z*c);
  const [X,Y,W,H]=A.boxes[k];
  if(u<0||u>W||v<0||v>H)return null;
  if(g.frames){
   const [a,b,w,h]=g.frames[north?0:1];
   if(u<a||u>a+w||v<b||v>b+h)return null;
  }
  return [u+X,v+Y];
 }
 function decode(value){
  const check=cond=>{if(!cond)throw Error('survey format')};
  check(value?.schema==='bps.observations/1'&&value.cell_m===3&&value.method==='confirmed_first_loaded_sample');
  check(Array.isArray(value.columns)&&value.columns.length===13&&value.columns.join(' ')===columns);
  check(Array.isArray(value.rows)&&value.rows.length<=250000);
  const marks=[],bins=new Map(),seenKeys=new Set();
  for(const a of value.rows){
   check(Array.isArray(a)&&a.length===13);
   const [build,difficulty,scene,instance,layer,type,name,k,x,y,z,seen,n]=a;
   const level=modes.indexOf(difficulty);
   check(a.slice(0,7).every(s=>typeof s==='string'&&s.length<=240&&!/[\x00-\x1f\u202a-\u202e\u2066-\u2069]/.test(s)));
   check(build&&scene&&layer&&name&&level>=0&&(type==='gear'||type==='plant'));
   check(Number.isSafeInteger(k)&&k>=0&&k<=999&&[x,y,z].every(f=>Number.isFinite(f)&&Math.abs(f)<1e6));
   check(Number.isSafeInteger(seen)&&Number.isSafeInteger(n)&&n>=seen&&seen>0&&n<=1e7);
   const token=JSON.stringify(a.slice(0,11));check(!seenKeys.has(token));seenKeys.add(token);
   const point=instance?null:project(k,scene,layer,x,z);
   const record={id:marks.length,build,level,scene,instance,layer,type,name,k,x,y,z,seen,n,point};
   marks.push(record);
   if(!bins.has(build))bins.set(build,new Map());
   const set=bins.get(build);
   if(!set.has(k))set.set(k,[]);
   if(point)set.get(k).push(record);
  }
  return {marks,bins};
 }
 function loadData(value){
  const {marks,bins}=decode(value);
  rows=marks;groups=bins;currentBuild=bins.keys().next().value||'';
  on=marks.length>0;loaded=true;kind='all';selection=null;searchTerm='';scope='region';refresh();
 }
 function refresh(){sequence++;atMap=null;hoverFrame=[];toolbar();frame()}
 const layerName=()=>T('Мои замеры','My surveys','Mis mediciones');
 const layers=()=>T('Все режимы','All modes','Todos los modos');
 const legend=p=>p.type==='gear'?T('Предмет','Item','Objeto'):T('Растение','Plant','Planta');
 const count=p=>T('Встречено в '+p.seen+' из '+p.n+' миров', 'Seen in '+p.seen+' of '+p.n+' worlds','Presente en '+p.seen+' de '+p.n+' mundos');
 const valid=p=>p.build===currentBuild&&(mapDifficulty()===-1||mapDifficulty()===p.level)&&(kind==='all'||p.type===kind);
 function active(){
  const key=[sequence,region,mapDifficulty(),kind].join('/');
  if(atMap?.key!==key)atMap={key,list:(groups.get(currentBuild)?.get(region)||[]).filter(valid)};
  return atMap.list;
 }
 function paint(){
  hoverFrame=[];
  if(!on||mode!=='detail')return;
  const bins=new Map(),keySpan=z/fit>4?15:21;
  for(const q of active()){
   const [x,y]=screen(...q.point);
   if(x<-overscan-10||x>w+overscan+10||y<-overscan-10||y>h+overscan+10)continue;
   const key=Math.floor(x/keySpan)+'/'+Math.floor(y/keySpan);
   let bin=bins.get(key);
   if(!bin)bins.set(key,bin={x,y,items:[],focus:false});
   bin.items.push(q);
   if(q===selection){bin.focus=true;bin.x=x;bin.y=y}
  }
  ctx.save();ctx.font='bold 10px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  for(const bin of [...bins.values()].sort((a,b)=>a.focus-b.focus)){
   const {x,y,items,focus}=bin,n=items.length;
   const r=n===1?6:n>9?10:8;
   if(focus){circle(x,y,r+8,'#00ffda34','#10232e',3.5);circle(x,y,r+8,'#00ffda12','#f3fff5',1.8)}
   circle(x,y,r,n>1?'#092c35':items[0].type==='gear'?'#ffbf6a':'#5affca',n>1?'#64ffe6':'#0a1c24',2);
   if(n>1){ctx.fillStyle='#edfff9';ctx.fillText(n>99?'99+':n,x,y+.5)}
   else circle(x,y,1.8,'#0e3337','#0e3337',.5);
   hoverFrame.push({...bin,hit:r+5});
  }
  ctx.restore();
 }
 function at(x,y){
  if(!on||moving||mode!=='detail')return;
  for(let i=hoverFrame.length-1;i>=0;i--){
   const bin=hoverFrame[i];
   if((bin.x-x)**2+(bin.y-y)**2<bin.hit*bin.hit)return bin;
  }
 }
 function hover(bin,x,y){
  const tip=$('hover'),p=bin.items[0];
  tip.textContent=bin.items.length>1?layerName()+' · '+bin.items.length:BpsLexicon.name(p.name,lang)+' · '+localized(experience[p.level])+' · '+p.seen+'/'+p.n;
  tip.hidden=false;
  tip.style.left=clamp(x-tip.offsetWidth/2,4,w-tip.offsetWidth-5)+'px';
  tip.style.top=(y<tip.offsetHeight+25?y+24:y-tip.offsetHeight-20)+'px';
 }
 function openAt(x,y){
  const group=at(x,y);
  if(!group)return false;
  $('hover').hidden=true;show(group.items);return true;
 }
 function locate(p){
  if(!p?.point)return;
  $('dialog').close();placing=false;selection=p;on=true;
  if(topography.picking())topography.stop();
  if(p.k!==region||mode!=='detail')changeRegion(p.k);
  else closePopup();
  [cx,cy]=p.point;z=clamp(Math.max(z,fit*3.1,.85),fit,8);constrain();refresh();
  toast(p.name+' · '+localized(experience[p.level])+' · '+p.seen+'/'+p.n,3800);
 }
 function drawRows(only){
  const q=searchTerm.toLowerCase().trim();
  const candidates=(only||rows).filter(p=>valid(p)&&(only||scope==='all'||(scope==='other'?!p.point:p.point&&p.k===region))&&
   (!q||BpsLexicon.index(p.name).includes(BpsLexicon.fold(q))||BpsLexicon.index(p.scene).includes(BpsLexicon.fold(q))||p.layer.toLowerCase().includes(q)));
  const list=$('surveyResults');
  list.replaceChildren();let visible=0;
  $('surveyCount').textContent=T('Записей','Records','Registros')+' · '+candidates.length;
  const more=()=>{
   list.querySelector('.surveyMore')?.remove();
   const part=document.createDocumentFragment();
   for(const p of candidates.slice(visible,visible+65)){
    const row=document.createElement(p.point?'button':'div');
    if(p.point){row.type='button';row.onclick=()=>locate(p)}
    row.className='surveyRow '+p.type;
    const a=document.createElement('b'),b=document.createElement('small'),c=document.createElement('small');
    a.textContent=BpsLexicon.name(p.name,lang)+' · '+p.name;
    b.textContent=[legend(p),localized(experience[p.level]),count(p)].join(' · ');
    c.textContent=(p.point?nameOf(p.k)+' · ':'')+p.scene+(p.instance?' · '+p.instance:'')+' · '+p.layer+' · X '+p.x+' Y '+p.y+' Z '+p.z;
    row.append(a,b,c);part.append(row);visible++;
   }
   if(visible<candidates.length){
    const button=document.createElement('button');button.className='secondary surveyMore';button.type='button';
    button.textContent=T('Ещё','More','Más')+' · '+(candidates.length-visible);button.onclick=more;part.append(button);
   }
   list.append(part);
  };
  more();
 }
 function show(only=null){
  if(only)searchTerm='';
  const pick=T('Открыть файл замеров','Open survey file','Abrir mediciones');
  const current=mapDifficulty()<0?layers():localized(experience[mapDifficulty()]);
  const set=T('Версия игры','Game version','Versión del juego');
  const prompt=T('Сначала сделайте замер в игре с BPS FieldLog. В Survey Studio выберите «Мои замеры» и нажмите «Собрать замеры». Откройте в последней папке Field файл','Take a reading using BPS FieldLog. In Survey Studio, collect your surveys and open this file from the latest Field folder','Toma una muestra con BPS FieldLog. Reúnelas en Survey Studio y abre este archivo en la última carpeta Field');
  const desc=T('Файл останется в этой вкладке до перезагрузки. Новый файл заменит предыдущий слой. Журнал и обычные метки не меняются.','The file stays in this tab until reload. Loading another file replaces the layer. The journal and standard pins are unchanged.','Los datos se guardan en la pestaña hasta recargar. Otro archivo sustituye la capa. El diario y los marcadores no cambian.');
  const sel=(id,caption,entries,v)=>`<label class="surveyFilter">${caption}<select id="${id}">${entries.map(([value,name])=>'<option value="'+esc(value)+'"'+(v===value?' selected':'')+'>'+esc(name)+'</option>').join('')}</select></label>`;
  const found=rows.length>0;
  const find=T('Название объекта или сцены','Object or scene name','Nombre del objeto o escena');
  const menu=`<div class="surveyChoice">
    <button type="button" class="accent" id="surveyFile">${pick}</button>
    <input type="file" id="surveyInput" accept="application/json,.json" hidden>
    ${found?`<button type="button" class="secondary" id="surveyOn" aria-pressed="${on}">${on?T('Скрыть слой','Hide layer','Ocultar capa'):T('Показать слой','Show layer','Mostrar capa')}</button>
      <button type="button" class="secondary" id="surveyClear">${T('Выгрузить из вкладки','Unload from tab','Quitar de la pestaña')}</button>`:''}
   </div><p id="surveyError" role="alert" hidden></p>`;
  const explain=T('Числа показывают, в скольких мирах на этой сложности предмет был активен при первом подтверждённом замере загруженного слоя. Координаты округлены до ячеек 3 м. Это наблюдения, точный шанс по ним неизвестен.',
   'Counts show worlds with an active object at the first confirmed reading of the loaded layer on each difficulty. Positions use 3 m cells. The exact chance is unknown.',
   'Los recuentos indican mundos con el objeto activo en la primera lectura confirmada de la capa para cada dificultad. Las celdas miden 3 m. Se desconoce la probabilidad exacta.');
  const details=only?`<button class="secondary" id="surveyBack">${T('Все замеры','All surveys','Todas las mediciones')}</button>`:
    sel('surveyBuild',set,[...groups.keys()].map(x=>[x,x]),currentBuild)+`<div class="surveyChoice">
     ${sel('surveyScope',T('Область списка','List scope','Lista'),[['region',nameOf(region)],['all',T('Все записи','All records','Todos los registros')],['other',T('Помещения и вне листа','Interiors and off sheet','Interiores y fuera del mapa')]],scope)}
     ${sel('surveyType',T('Слой','Layer','Capa'),[['all',T('Всё','All','Todo')],['gear',T('Предметы','Items','Objetos')],['plant',T('Растения','Plants','Plantas')]],kind)}
    </div>`;
  const filters=`<p>${explain}</p><h3>${esc(current)} · <span id="surveyCount"></span></h3>
   ${details}
   <input type="search" autocomplete="off" id="surveyQuery" maxlength="160" placeholder="${find}" aria-label="${find}" value="${esc(searchTerm)}">
   <div id="surveyResults"></div>`;
  const empty=loaded?`<p role="status">${T('Файл прочитан. Подтверждённых находок пока нет. Для первого замера в новом мире нажмите Shift + F8 до сбора предметов.','File loaded. No confirmed sightings yet. In a new world press Shift + F8 before collecting items.','Archivo leído. Aún no hay hallazgos confirmados. Pulsa Shift + F8 en un mundo nuevo antes de recoger objetos.')}</p>`:'';
  dialog(layerName(),`<section class="surveyPanel">${found?'':'<p>'+prompt+' <b>BPS-Measurements.json</b>.</p>'}${only?'':menu}${found?filters:empty}${only?'':'<p>'+desc+'</p>'}</section>`);
  if(!only){
   $('surveyFile').onclick=()=>$('surveyInput').click();
   $('surveyInput').onchange=async e=>{
    const f=e.target.files?.[0];if(!f)return;
    const token=++importId;
    try{
     if(f.size>64*1024*1024)throw Error('size');
     const value=JSON.parse((await f.text()).replace(/^\uFEFF/,''));
     if(importId!==token||!e.target.isConnected||!$('dialog').open)return;
     loadData(value);
     if(!active().length)scope='all';
     show();
    }catch(error){
     if(importId!==token||!e.target.isConnected)return;
     const hint=$('surveyError');hint.hidden=false;
     hint.textContent=error.message==='size'?T('Файл больше 64 МБ','File exceeds 64 MB','Archivo mayor de 64 MB'):
      T('Не удалось прочитать замеры. Выберите BPS-Measurements.json из Survey Studio.','Cannot read the surveys. Choose BPS-Measurements.json from Survey Studio.','Error al leer. Selecciona BPS-Measurements.json de Survey Studio.');
     e.target.value='';
    }
   };
  }
  if(!found)return;
  $('surveyQuery').oninput=e=>{searchTerm=e.target.value;drawRows(only)};
  if(only)$('surveyBack').onclick=()=>show();
  else{
   $('surveyBuild').onchange=e=>{currentBuild=e.target.value;selection=null;refresh();drawRows()};
   $('surveyType').onchange=e=>{kind=e.target.value;refresh();drawRows()};
   $('surveyScope').onchange=e=>{scope=e.target.value;drawRows()};
   $('surveyOn').onclick=()=>{on=!on;refresh();$('dialog').close()};
   $('surveyClear').onclick=()=>{importId++;on=loaded=false;rows=[];groups.clear();selection=null;searchTerm='';refresh();show()};
  }
  drawRows(only);
 }
 function start(){
  const file=document.getElementById('bps-local-survey');
  if(file?.textContent.trim())try{
   const data=JSON.parse(file.textContent);
   if(data.links?.schema==='bps.matches/1')localLinks=data.links;
   loadData(data);
  }
  catch(e){console.warn('BPS survey',e.message)}
 }
 return {show,paint,hover,at,openAt,project,decode,start,confirmed:()=>localLinks,enabled:()=>on,version:()=>sequence};
})();
