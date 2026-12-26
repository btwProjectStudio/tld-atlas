// Interior landmarks in a → b order. Left and right refer to that direction.
// The last three routes share one cave system. No inferred distances or spawns.
const linkCaves=[
 {a:'l427',b:'l422',nodes:[
  ['Резкий изгиб вправо','Sharp right bend'],
  ['Левый ход к трём колоннам','Left passage to three pillars'],
  ['Второй изгиб вправо','Second right bend'],
  ['Зал со снегом и кострищем','Snowy chamber with a fire pit'],
  ['Вдоль правой стены','Follow the right wall'],
  ['Т-развилка направо','Right at the T-junction'],
  ['Изгибы и прямой ход','Bends, then a straight passage']
 ],notes:[
  'Вход у дома зверолова. Снаружи со стороны Милтона пройдите от водопадов по бревну, спуститесь по тросу и поднимитесь по второму к парку. В пещере от Милтона на развилках идите налево, затем направо.',
  'Enter near Trapper’s Homestead. Outside on the Milton side, go from the falls across the log, descend one rope and climb the next to the park. Inside the cave from Milton, take the left fork, then the right.'
 ]},
 {a:'l421',b:'l424',nodes:[
  ['Извилистый спуск','Winding descent'],
  ['Снег на полу','Snow on the floor'],
  ['Через зал с грудой камней','Across the room with a rock pile'],
  ['Прямо мимо левого хода','Straight past the left branch']
 ],notes:[
  'Из Милтона идите за церковь св. Кристофера, под поваленными стволами к тропе в гору. В долине ориентиром служит Облачный водопад.',
  'From Milton, pass St. Christopher’s Church and duck under the fallen trunks to reach the uphill trail. On the valley side, look for Cloudtop Falls.'
 ]},
 {a:'l420',b:'l430',nodes:[
  ['Подъём по корням','Climb the roots'],
  ['Развилка у выхода в бухту','Fork near the inlet exit']
 ],notes:[
  'От тоннеля Загадочного озера держитесь левого края топи, обходя тонкий лёд. Выход ведёт в нижнюю часть бухты. К радиовышке впервые заходят через Ущелье.',
  'From the Mystery Lake tunnel, follow the left edge of the muskeg to avoid weak ice. The cave reaches the lower inlet. Use the Ravine for first access to the radio tower.'
 ]},
 {a:'l433',b:'l444',nodes:[
  ['Правая развилка вверх','Uphill at the right fork'],
  ['Налево под проломом в своде','Left below the skylight'],
  ['Зал со сталагмитами','Stalagmite chamber'],
  ['Подъём вдоль стены','Uphill along the wall'],
  ['Доски над провалом','Planks over the gap'],
  ['Ход слева за настилом','Left passage beyond the planks']
 ],notes:[
  'От ГЭС идите по правому рукаву реки, обойдите тупик по снежной тропе и ищите вход слева на склоне. В долине выход на узком уступе.',
  'From the dam, follow the right branch of the river. Take the snowy path around the dead end and look uphill to the left. The valley exit opens onto a narrow ledge.'
 ]},
 {a:'l440',b:'l438',nodes:[],notes:[
  'На Волчьей горе ищите вход за двигателем самолёта к западу от хижины альпиниста. В Чёрном камне ближайший ориентир — вырубка бригадира.',
  'On Timberwolf Mountain, look past the aircraft engine west of the Mountaineer’s Hut. On the Blackrock side, use Foreman’s Clearcut as a landmark.'
 ]},
 {a:'l439',b:'l442',nodes:[],notes:[
  'От Оленьей поляны пещера ведёт к Подножию столпа. Ущелье Эхо ведёт в другую часть каньона по открытой тропе.',
  'The cave by Deer Clearing leads to Pillar’s Footrest. The open trail through Echo Ravine reaches a different part of the canyon.'
 ]},
 {a:'l652',b:'l651',nodes:[
  ['Нижние галереи','Lower passages'],
  ['Развилка у каменного моста','Fork by the rock bridge']
 ],notes:[
  'Со стороны аэродрома держитесь правой стены. Из Зоны заражения оставьте каменный мост справа и идите левее. Мост ведёт к перевалу.',
  'From the airfield, keep to the right wall. From the Zone of Contamination, stay left before the rock bridge. Crossing it leads towards the pass.'
 ]},
 {a:'l651',b:'l412',nodes:[
  ['Каменный мост','Rock bridge'],
  ['Второй каменный мост','Second rock bridge'],
  ['Зал с замёрзшим водопадом','Chamber with frozen falls'],
  ['Плоские камни через озеро','Stepping stones across the lake'],
  ['Подъём к перевалу','Ascent towards the pass']
 ],notes:[
  'От входа у водопада в Зоне заражения дойдите до первого каменного моста и перейдите его. Левое ответвление перед мостом уводит к аэродрому.',
  'From the entrance near the falls in the Zone of Contamination, cross the first rock bridge. The left branch before the bridge leads to the airfield.'
 ]},
 {a:'l412',b:'l652',nodes:[
  ['Средний из трёх ходов','Middle of three passages'],
  ['Вдоль левой стены','Follow the left wall'],
  ['Подъём по тросу','Rope climb'],
  ['Вдоль правой стены','Follow the right wall']
 ],notes:[
  'На пути от метеостанции к Последнему дому вход справа у последнего троса. Внутри отметьте обратный путь. Третий выход ведёт в Зону заражения.',
  'Coming from the Weather Station towards Last Lonely House, look right near the last rope. Mark the return route inside. The third exit leads to the Zone of Contamination.'
 ]}
];

// Read the same sketch from the opposite portal, without interchanging
// the words left and right in arbitrary descriptions.
const miltonReturn=[
 ['От входа к первым изгибам','From the entrance to the bends'],
 ['На первой развилке налево','Left at the first intersection'],
 ['Пройти вдоль стены','Follow the wall'],
 ['Зал со снегом','Chamber with snow'],
 ['Изгиб перед колоннами','Bend before the pillars'],
 ['На следующей развилке направо','Right at the next intersection'],
 ['К выходу у дома зверолова','Exit by Trapper’s Homestead']
];
// The clickable portals are the existing exits of each sheet. Do not
// connect any surface markers or assume a second opening in a local cave.
linkCaves[0].back=miltonReturn;
// Keep the elevator and lower coastal mine separate. These are through routes.
linkCaves.push(
 {a:'l445',b:'l443',mine:true,nodes:[
  ['Пересеките первый зал, на развилке направо','Cross the entrance hall and turn right at the fork'],
  ['За решёткой направо, на развилке налево','Right past the gate, then left at the fork'],
  ['Зал с верстаком','Workbench room'],
  ['Дважды направо, вверх по деревянной лестнице','Two right turns, then up the wooden stairs'],
  ['Наверху налево и ещё раз налево','Take two left turns from the landing']
 ],back:[
  ['На первой развилке направо','Right at the first fork'],
  ['С настила по лестнице вниз, затем дважды налево','Down the stairs from the planks, then two left turns'],
  ['Зал с верстаком','Workbench room'],
  ['Налево, на Т-развилке направо вверх','Left, then right uphill at the T-junction'],
  ['За решёткой направо, затем налево к выходу','Right around the gate, then left to the exit']
 ],notes:['Со стороны шоссе нужен верхний вход. Нижняя штольня с лифтом не ведёт в долину.','Use the upper entrance on the highway side. The lower shaft with the elevator does not lead to the valley.']},
 {a:'l747',b:'l748',mine:true,nodes:[
  ['Пригнитесь у завала','Crouch under the rockfall'],
  ['За завалом налево','Turn left past the rubble'],
  ['Верстак слева в зале','Workbench on the left in the chamber'],
  ['Вниз под низкой балкой','Downhill under the low beam'],
  ['На развилке направо к выходу','Right at the fork to the exit']
 ],back:[
  ['На развилке налево','Left at the fork'],
  ['Вверх под балкой, на Т-развилке направо','Uphill under the beam, then right at the T-junction'],
  ['Зал с верстаком','Workbench room'],
  ['Правый проход, затем обогните завал слева','Take the right tunnel, then skirt the blockage to the left'],
  ['Направо и ползком под завалом','Right, then crouch through the gap']
 ],notes:['Шахта № 3. С двух сторон есть низкие участки. Перед входом приготовьте источник света.','Mine No. 3 has low clearances near both ends. Have a light ready before you enter.']}
);
const caveDoors=new Map();
for(const id of new Set(linkCaves.flatMap(q=>[q.a,q.b]))){
 const p=transitRoot(get(id))||get(id);
 if(!caveDoors.has(p.k))caveDoors.set(p.k,[]);
 caveDoors.get(p.k).push(p);
}
function entranceMark(p,x,y,pack){
 const door=entranceSymbols.get(p.id);
 const checked=door&&run().done.includes(door.id);
 if(p.id==='l199'&&z>.5){
  const a=clamp(43*z,36,90);
  ctx.drawImage(regionalImage('cave'),x-a/2,y-a*.47,a,a*.77);
 }
 ctx.drawImage(signStamp(39,'passage'),x-17,y-17,34,34);
 if(checked){
  box(x+6,y-16,13,12,3,'#79e5bb','#0e252e');
  ctx.beginPath();ctx.moveTo(x+9,y-10);ctx.lineTo(x+11.5,y-7.5);ctx.lineTo(x+16,y-13);
  ctx.strokeStyle='#0a252d';ctx.lineWidth=1.8;ctx.stroke();
 }
 const target=pack?.length>1?{pack}:pack?.[0]||p;
 hits.push([x,y,17,17,target]);occupied.push([x,y,32,32]);
}
function caveEngravings(){
 if(mobile())return;
 for(const p of caveDoors.get(region)||[]){
  // Draw only one symbol, including in the terrain worker and in the
  // selected state. In a crowd the normal group owns these records.
  if(!spoilerFree()&&readablePins(p).length)continue;
  const [x,y]=screen(p.x,p.y);
  if(x<12-overscan||y<12-overscan||x>w-12+overscan||y>h-12+overscan)continue;
  if(!fits(x,y,21,21)&&region!==3)continue;
  entranceMark(p,x,y);
 }
}
// Route graphic in reading order. Its axes do not represent compass
// bearings or metres. Unconfirmed underground layouts use a link diagram.
function cavePlate(c){
 const i=linkCaves.indexOf(c),n=c.nodes.length;
 const forms=[
  [[68,229],[213,228],[257,323],[371,325],[436,401],[589,412],[646,222],[739,187],[836,103]],
  [[68,193],[226,198],[348,312],[479,323],[640,254],[831,257]],
  [[68,371],[344,365],[610,148],[828,141]],
  [[68,381],[185,322],[242,201],[381,180],[490,313],[637,288],[717,161],[830,143]]
 ];
 let points=i===0||forms[i]?.length===n+2?forms[i]:null;
 const detailed=i===0;
 if(c.mine){
  points=c.a==='l445'?[[76,327],[188,327],[300,221],[449,221],[593,351],[711,197],[824,197]]:
    [[76,183],[191,183],[293,277],[459,277],[600,385],[735,314],[824,314]];
  const track=points.map(([x,y],j)=>(j?'L':'M')+x+' '+y).join(' ');
  let art='';
  for(const [width,ink] of [[56,'#091c27'],[50,'#82aaa7'],[46,'#294650'],[34,'#35535a']]){
   art+='<path d="'+track+'" fill="none" stroke="'+ink+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  }
  for(const [x,y] of [points[3]]){
   art+='<rect x="'+(x-66)+'" y="'+(y-53)+'" width="132" height="106" rx="8" fill="#35535a" stroke="#82aaa7" stroke-width="2"/>';
   art+='<path d="M'+(x-66)+' '+(y-22)+'v44 M'+(x+45)+' '+(y+28)+'l24 18" stroke="#35535a" stroke-width="6"/>';
   art+='<path d="M'+(x-37)+' '+(y-44)+'h74v14h-74Z" fill="#b6936b" stroke="#182f39" stroke-width="3"/>';
  }
  for(let n=1;n<points.length;n++){
   const [x,y]=points[n-1],[u,v]=points[n],angle=Math.atan2(v-y,u-x)*180/Math.PI;
   art+='<path transform="translate('+((x+u)/2)+' '+((y+v)/2)+') rotate('+angle+')" d="M-5 -24v48 M5 -24v48" stroke="#bd9b73" stroke-width="3" />';
  }
  art+='<path d="'+track+'" fill="none" stroke="#fdd79c" stroke-dasharray="2 9" stroke-linecap="round" stroke-width="3"/>';
  return {art,points,detailed:false};
 }
 if(!points)points=Array.from({length:n+2},(_,s)=>[82+s*736/(n+1),n?265+Math.sin(s*Math.PI*2/(n+1))*70:265]);
 const d=points.map(([x,y],j)=>(j?'L':'M')+x+' '+y).join(' ');
 // The larger Mystery Lake gallery is an original interpretive drawing.
 const main='M68 229 Q90 213 126 222 L161 217 Q218 201 213 228 Q213 273 252 278 L257 323 Q292 337 319 323 L369 324 Q393 324 390 362 Q388 402 436 401 L483 398 Q519 418 553 413 L589 412 Q616 412 607 373 L623 304 Q648 293 646 222 L697 237 Q748 253 739 187 L760 129 L795 119 L810 128 L836 103';
 const branches='M256 319 L254 375 L267 404 L263 436 M646 222 L654 165 L635 135 L644 109';
 const draw=detailed?main+' '+branches:d;
 let ink='';
 if(detailed){
  const stroke=(color,width,dash='')=>'<path d="'+draw+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
  ink=stroke('#274349',85)+stroke('#17333d',81)+stroke('#37595c',67,'1 6 2 4')+stroke('#112b34',58)+stroke('#7ea89e',49)+stroke('#426664',44)+stroke('#61837a',32,'3 6 1 11')+stroke('#537770',29);
  // Give the gallery a broken stone edge, deterministic across redraws.
  const trail=document.createElementNS('http://www.w3.org/2000/svg','path');
  const noise=rng(4113);let banks='',grit='';
  for(const path of [main,...branches.slice(1).split('M').map(d=>'M'+d)]){
   trail.setAttribute('d',path);
   const len=trail.getTotalLength(),at=u=>trail.getPointAtLength(clamp(u,0,len));
   for(const side of [-1,1]){
    for(let i=3;i<len;i+=4+noise()*4){
     const p=at(i),q=at(i+2),d=Math.hypot(q.x-p.x,q.y-p.y)||1;
     const u=(p.y-q.y)*side/d,v=(q.x-p.x)*side/d;
     const r=18+noise()*7,k=30+noise()*10;
     const pt=(length,offset=0)=>Math.round(p.x+length*u-v*offset)+' '+Math.round(p.y+length*v+u*offset);
     banks+='<path d="M'+pt(r,-4)+' L'+pt(k,-3)+' '+pt(k-2,3)+' '+pt(r+noise()*4,5)+'Z" fill="'+(noise()>.45?'#344e53':'#2a464a')+'" stroke="#537175" stroke-width=".75"/>';
     if(noise()>.58)grit+='<path d="M'+pt(r-6)+'l2 -1 2 2 -1 1Z" fill="#aec3a8" opacity=".56"/>';
    }
   }
  }
  ink+=banks+grit;
  ink+='<path d="M398 370Q414 350 437 364L471 359L494 396L457 440L397 432L378 412Z M235 301L269 291L292 302L290 338L256 348L229 342Z" fill="#537770"/>';
  ink+='<path d="M405 417L420 384L440 390L455 375L479 390L456 404L449 427Z" fill="#b3deda" opacity=".62"/><path d="M405 417L420 384L440 390" stroke="#d1efeb" stroke-width="2.5" fill="none"/>';
  for(const [x,y,r] of [[238,310,7],[272,304,6],[277,335,8],[423,375,5],[471,421,5],[484,413,3],[625,211,4],[627,226,5],[301,333,4],[106,233,4]]){
   ink+='<path transform="translate('+x+' '+y+') scale('+r+')" d="M-1 0L-.5 -1L.56 -.81L1 .28L.23 1L-.81 .69Z" fill="#203d43" stroke="#92b1a1" stroke-width=".28"/>';
  }
  ink+='<path d="'+main+'" fill="none" stroke="#ffe0a6" stroke-dasharray="2 9" stroke-width="3" stroke-linecap="round"/>';
 }else{
  ink='<path d="'+d+'" stroke="#25434d" stroke-linejoin="round" stroke-width="26" fill="none"/><path d="'+d+'" stroke="#739f9b" stroke-width="2" fill="none" stroke-dasharray="6 6"/>';
  if(n===0)ink+='<path d="M423 253L441 265L423 277M477 253L459 265L477 277" fill="none" stroke="#8fead8" stroke-width="4"/>';
 }
 return {art:ink,points,detailed};
}
function previewCave(p,c){
 const plan=cavePlate(c),other=get(c.a===portalKey(p)?c.b:c.a);
 const group=plan.points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i===0||i===plan.points.length-1?28:14)+'" fill="'+(i===0||i===plan.points.length-1?'#8af1d1':'#ffd699')+'"/>').join('');
 const mini='<svg viewBox="0 0 900 550" aria-hidden="true">'+plan.art+group+'</svg>';
 return btn('cavern:'+p.id+':'+linkCaves.indexOf(c),null,mini+'<span><b>'+(c.mine?t('Внутрь шахты','Explore mine'):t('Внутрь пещеры','Explore cave'))+'</b><small>'+esc(nameOf(other.k))+'</small></span>'+ico('next',16),'portalCard');
}
