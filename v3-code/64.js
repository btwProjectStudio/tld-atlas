
'use strict';
// The painted key, filter thumbnails and map use the very same canvases.
// Never infer that two records belong to one building by distance.
// Resolve attachment keys after the original fittings have been joined.
// Retired IDs remain readable in old personal journals only.
for(const k of K){
 const info=shelterSurvey[k];if(!info)continue;
 const [X,Y,W,H]=A.boxes[k],review=plateReview[k];
 Object.assign(review.pos,info.labels);
 if(k===13)review.hide.push('l301');
 if(k===10){
  review.hide=review.hide.filter(n=>n!=='l658');review.hide.push('l130');
  review.pos.l658=review.pos.l130;
 }
 Object.assign(review.lintel??={},info.lintel);
 const links=info.alias;
 for(const [id,title] of Object.entries(info.rename)){
  // Some older lists only receive the English-Russian name pair.
  // Make their Spanish fallback consistent with the region and search.
  if(title[1]&&title[2]&&!Object.hasOwn(atlasES,title[1]))atlasES[title[1]]=title[2];
  const p=items.get(id);p.localTitle=title;p.name=title.slice(0,2);p.terms=normalize(title.join(' '));
 }
 for(const [id,x,y] of info.move){
  const p=items.get(id);
  if(p?.k!==k||x<0||x>W||y<0||y>H)throw Error('Survey frame '+id);
  p.indexXY??=[p.x,p.y];p.x=X+x;p.y=Y+y;
 }
 for(const p of byRegion[k]){
  if(p.j&&(p.surveyed||info.rename[p.id])&&!namedRecords.includes(p))namedRecords.push(p);
  if(p.retired){
   p.show=0;p.terms='';p.aliasOf=links[p.id]||null;
   if(p.id.startsWith('l')&&!review.hide.includes(p.id))review.hide.push(p.id);
   continue;
  }
  if(info.release.includes(p.id)){
   for(const name of ['sheetSite','fixtureSite','entrySite','drawingSite','anchor','scope'])delete p[name];
   continue;
  }
  for(const name of ['sheetSite','fixtureSite','entrySite','drawingSite','anchor']){
   if(!p[name])continue;
   if(links[p[name]])p[name]=links[p[name]];
   const anchor=items.get(p[name]);
    if(anchor?.retired){p.unverifiedSite=true;delete p[name];continue}
   if(anchor&&(Object.values(links).includes(anchor.id)||info.move.some(([id])=>id===anchor.id))){p.x=anchor.x;p.y=anchor.y}
  }
 }
 for(const [id,rows] of callouts){
  if(get(id)?.k!==k)continue;
  const kept=rows.filter(p=>!p.retired&&!info.release.includes(p.id));
  if(get(id)?.retired){
   if(links[id])callouts.set(links[id],[...new Set([...(callouts.get(links[id])||[]),...kept])]);
   callouts.delete(id);
  }else if(kept.length!==rows.length)callouts.set(id,kept);
 }
 byRegion[k]=byRegion[k].filter(p=>!p.retired);
 sites[k]=sites[k].filter(siteFor);
 if(caveDoors.has(k))caveDoors.set(k,caveDoors.get(k).filter(p=>!p.retired));
}
for(let i=namedRecords.length-1;i>=0;i--)if(namedRecords[i].retired)namedRecords.splice(i,1);
// The pins, directories and journal share a fixed ID. The display coordinate can be
// registered to the new paper without rewriting the original list or any user note.
for(const [key,edits] of Object.entries(paperRegistration)){
 const k=+key,[X,Y,W,H]=A.boxes[k];
 for(const [index,x,y,method,radius] of edits){
  const p=get('m'+key+'-'+index);
  if(p?.k!==k||p.retired||x<0||y<0||x>W||y>H)throw Error('Registered pin '+key+'-'+index);
  p.indexXY??=[p.x,p.y];p.x=X+x;p.y=Y+y;
  p.fieldSource=method;p.fieldRadius=radius;
  if(p.reviewBank){delete p.reviewBank;if(p.sign==='unlocated')delete p.sign}
 }
}
for(const p of legendById.values()){
 const base=items.get(p.id);
 if(base&&base!==p){
  p.x=base.x;p.y=base.y;p.name=base.name;
  if(base.localTitle)p.localTitle=base.localTitle;
 }
}
const mapPrint=(()=>{
 // Widths on a sheet with a 900-unit long edge. Vehicles, ice huts,
 // cabins, ruins and trailers have a common scale across regions.
 const widthsOnPaper={
  sedan:8,handcar:10,tractor:9,truck:10,bus:13,blind:12,ice:13,cottage:13,woodland:15,lone:16,homestead:17,
  trailer:14,barn:16,ashes:13,wreck:17,tower:18,hatch:11,post:10,bivouac:9,snow:10,rescue:10,tent:11,
  cabins:24,camp:25,pair:23,church:21,chapelRuin:20,farm:22,office:22,power:25,
  lighthouse:25,wreckLight:23,airfield:32,lodge:21,fishPlant:26,cannery:28,ship:32,
  radar:28,prison:35,airport:26,hangar:28,depot:21,headframe:19,locomotive:17,wagons:17
 };
 // A sheet fits a common page, but the same building must also look
 // consistent at matching map scales. Dimensions are illustration units,
 // not metre estimates. Fit to both axes before the collision pass.
 const landmarks={
  l398:[144,244],l181:[164,138],l166:[211,149],l174:[106,150],
  l192:[106,114],l324:[135,146],l71:[202,152],l334:[105,191]
 };
 const comparable={
  trailer:[46,44],ice:[42,44],blind:[38,51],cottage:[53,56],ashes:[57,51],
  lone:[74,82],woodland:[67,72],barn:[72,71],homestead:[82,86],
  tower:[97,135],comms:[98,192],redBarn:[94,108],farm:[111,131],
  church:[90,117],cabins:[102,78],garage:[98,83],power:[126,119]
 };
 function buildingWidth(q,nominal,ratio,unit){
  const big=landmarks[q.id],target=big||comparable[q.type];
  if(!target||q.staticOnly||q.optional||q.id==='l328'||q.id==='l333')return nominal;
  const scale=unit*Math.min(target[0],target[1]/ratio);
  // Preserve special tight groups, e.g. the barns next to the tractors.
  if(big)return scale;
  return Math.min(scale,nominal*1.14);
 }
 const principal={
  l181:49,l174:37,l173:25,l192:32,l166:39,l398:45,l389:33,l394:53,l71:53,l68:29,
  l224:38,l437:48,l454:35,l324:35,l328:11.2,l333:9.5,l372:33,l623:26
 };
 function symbolWidth(k,q){
  if(k===18){
   // The radar loop is smaller than the default roof artwork.
   const trim={l454:12.5,l516:7.5,l7:9,l542:14,l453:15,'m18-272':6.5}[q.id];
   if(trim)return trim;
  }
  if(principal[q.id])return principal[q.id];
  const base=widthsOnPaper[q.type]??Math.min(25,q.width*.74);
  if(!shelterSurvey[k]?.hero.includes(q.id)||['sedan','truck','trailer','ashes','ice','blind','cottage'].includes(q.type))return base;
  return Math.min(37,Math.max(21,base*1.27));
 }

 const kinds={11:'cave',12:'cave',14:'woodland',15:'cottage',16:'ashes',17:'ice',18:'portal',19:'hatch',
  30:'sedan',31:'wagons',40:'tent',41:'bivouac'};
 const symbols={cabin:'homestead',cave:'cave',church:'church',beacon:'lighthouse',depot:'barn',
  trailer:'trailer',bunker:'hatch',fishHut:'ice',ruins:'ashes',tower:'tower',power:'power',
  bridge:'steelBridge',blind:'blind',ship:'ship',crash:'plane'};
 const special=new Set(['handcar','snow','rescue','bivouac','sedan','tractor','post']);
 const thumbs=new WeakMap(),stamps=new WeakMap(),sheets=new Map(),plans=new Map();
 let hatch;
 function bunker(){
  if(hatch)return hatch;
  hatch=surface(152,115);
  const g=hatch.getContext('2d');
  g.lineJoin='round';g.lineCap='round';
  function paint(d,fill,ink='#091f29',width=4){
   const path=new Path2D(d);
   if(fill){g.fillStyle=fill;g.fill(path)}
   g.strokeStyle=ink;g.lineWidth=width;g.stroke(path);
  }
  paint('M5 80L20 60L59 49L110 48L140 66L148 81L119 94L78 108L23 92Z','#779599');
  paint('M6 80L22 60L37 58L54 44L119 48L145 72L127 71L116 84L83 101L44 88L28 89Z','#f4f4dc');
  paint('M31 70L82 44L123 61V72L73 97L31 79Z','#284553');
  paint('M31 70L80 44L123 61L72 87Z','#81a5af');
  paint('M45 70L82 52L109 62L72 80Z','#0a212b');
  paint('M33 69L22 30L72 6L84 44Z','#476e7a');
  paint('M22 30L72 6L74 14L27 37Z','#f6f1dc');
  paint('M40 43L46 58M64 31L69 46M45 45L66 34',null,'#94b8bd',4);
  paint('M60 75L68 62L76 59L77 73M65 68L76 65',null,'#f3aa56',3);
  return hatch;
 }
 // Local survey coordinates. The drawing runs from the open way (negative
 // local y) into rock. A socket belongs to the paper, never to the journal.
 // Offsets and tangents are from the ends of the drawn centre lines.
 // A broken approach or service passage receives no invented length of rail.
 const sockets={
  'm10-9000':[2141.4,1795.6,-9.99,'road'],
  'm4-9000':[931.3,48.7,151.29,'rail'],
  'm3-347':[1834,3817,-76.94,'rail'],
  'm4-222':[236.7,168.9,-3.35,'rail'],
  "m8-147":[46,1386,6,"rail"],
  "m8-347":[3022,992,-174,"rail"],
  "m9-52":[98.7,1133.5,0,"rail"],
  "m9-156":[2259.6,995,180,"rail"],
  l448:[53*2680/852,428*2640/852,0,'rail'],
  "l249":[1278.9,1034.7,90,"steam"],
  "m14-297":[1241.4,3180.1,-130.4,"road"],
  "m15-26":[603.3,29.1,112,"road"],
  "m15-51":[848.5,1886.1,-96,"rail"],
  "m21-46":[1450.3,203.2,49.1,"rail"],
  "m21-49":[1258.3,176.8,157.2,"rail"],
  'm21-50':[1976.1,340.5,-68.04,'rail'],
  "l434":[1566.4,632.2,161.6,"road"],
  "m24-50":[102.0,783.1,30.4,"road"],
  "m25-27":[576.0,372.0,33,"rail"],
  "m25-35":[2132.1,591.1,-175,"rail"],
  l749:[4490,972,-54,'rail'], l757:[122.5,618,-18,'rail'], l765:[70,640,-35,'rail'],

  l777:[3489,340,113,'rail']
 };
 // Match the lookup and click coordinates to the same rail or road endpoint.
 // Keep raw source coordinates in indexXY, as for named bridges. Never touch
 // personal records or re-key a journal entry. The island list is projected
 // earlier, when the new local frames are established.
 for(const [id,[u,v]] of Object.entries(sockets)){
  const p=items.get(id);
  if(!p||p.j!==18)continue;
  const [left,top]=A.boxes[p.k],x=left+u,y=top+v;
  if(p.x===x&&p.y===y)continue;
  p.indexXY??=[p.x,p.y];p.x=x;p.y=y;
 }
 // The name found by text search belongs to the same entrance as the record.
 anchorSymbol('l193',undefined,'m3-347');
 // Stylised spans already painted on their real deck. Retain the catalogue
 // and hit region, without printing a second, differently angled bridge.
 const wagonBounds={...{"m26-9200": [33, 18], "m26-9202": [34, 16], "m26-9203": [19, 18], "m28-9200": [33, 18], "m28-9201": [17, 17], "m28-9202": [20, 13], "m28-9203": [28, 14], "m28-9204": [34, 16]},l354:[84,60],l573:[60,51],l574:[136,164]};
 const paintedSpans={l169:[195,46],l407:[187,132],l232:[206,116],l236:[131,81],l92:[108,44]};
 const rockTiles=new Map();
 function doorFinish(type,id){
  if(type==='road'&&id==='m24-50')return 'rockfall';
  if(type==='cave'){
   if(/^l1010[0-5]$/.test(id))return 'ice';
   if(id&&transitRoot(get(id)))return 'through';
   return '';
  }
  if(type!=='mine')return '';
  return ({l783:'closed',l292:'gold',l388:'coal5',l9601:'coal5',l747:'coal3',l748:'coal3',
   l32:'level1',l413:'level1',l414:'level3',l415:'level3',l352:'upper',l358:'lower'})[id]||'pit';
 }
// Small painted details only inside the recorded rock opening.
// The same stamp is applied to the catalogue vignette and the recessed face.
 function rockTile(type,id,preview=''){
  const cut=type==='portal',mine=type==='mine',variation=cut?0:mine?Number(id==='l748'):Number(String(id||'').split(/\D/).pop()||0)%4;
  const finish=preview||doorFinish(type,id),key=type+variation+'/'+finish+(preview?'/key':'');
  if(rockTiles.has(key))return rockTiles.get(key);
  const tile=surface(310,210),g=tile.getContext('2d');
  g.translate(155,105);g.scale(2.5,2.5);
  g.lineJoin='round';g.lineCap='round';
  const ink='#0e242c',ice='#b9dbda',snow='#fff6df',shadow='#081b23';
  function paint(d,tone,edge,weight=1.35){
   const path=new Path2D(d);
   if(tone){g.fillStyle=tone;g.fill(path)}
   if(edge){g.lineWidth=weight;g.strokeStyle=edge;g.stroke(path)}
  }
  function seam(d,tone=ink,width=.88){paint(d,null,tone,width)}
  function fade(x,y,u,v,...tones){
   const f=g.createLinearGradient(x,y,u,v);
   tones.forEach((v,i)=>f.addColorStop(i/(tones.length-1),v));return f;
  }
  // The cut has an irregular skirt of scree. Keep the edges transparent so
  // nearby contours and the grain of the terrain run right up to the face.
  const penumbra=g.createRadialGradient(0,0,9,0,0,61);
  penumbra.addColorStop(0,'#061b25ad');penumbra.addColorStop(.64,'#09242d70');penumbra.addColorStop(1,'#0c182100');
  g.save();g.scale(1,.68);g.fillStyle=penumbra;g.fillRect(-62,-62,124,124);g.restore();
  if(!cut&&(variation&1))g.scale(-1,1);
  function ridge(){
   paint('M-60 13L-52 8L-48 -4L-42 -9L-43 -17L-34 -21L-19 -31L7 -31L39 -20L47 -8L50 4L57 11L48 21L26 26L-38 25Z','#1d3740b3');
   paint('M-57 13L-47 -4L-40 -8L-33 -23L-14 -28L15 -26L32 -24L43 -15L48 4L56 10L45 20L30 19L-37 23Z','#3c5a62',ink,1.4);
   paint('M-56 12L-48 1L-43 -3L-39 -8L-31 -19L-23 -19L-35 5L-43 10Z','#73969a');
   paint('M34 -22L42 -14L47 4L54 10L45 19L33 17L25 7Z','#203f49');
   paint('M-52 7L-46 -3L-40 -7L-37 -14L-35 -5L-42 -2Z M41 -10L45 4L49 7L44 8Z',ice);
   seam('M-58 6L-51 -5M-50 -9L-45 -13L-46 -6M51 -2L53 5L59 7M-53 20L-45 20M50 20L42 25','#18343d9e',1.25);
  }
  ridge();
  if(cut){
   // A blasted notch in the rock, retaining walls first, deep bore last.
   // The stone bands run back into the cliff, leaving an open approach.
   paint('M-54 15L-50 -2L-46 -7L-42 -19L-31 -26L-25 -14L25 -14L30 -22L42 -19L50 2L55 7L49 22L37 29L24 28L13 34L-7 32L-23 37L-44 27Z','#284450',ink,1.65);
   paint('M-53 15L-49 -1L-41 -17L-34 -21L-32 6L-27 21L-39 24Z','#52737c');
   paint('M43 -13L53 8L44 20L40 19L34 23L32 9L40 -8Z','#395966');
   paint('M-49 14L-41 -9L-36 -14L-44 11L-42 17Z M41 0L45 6L43 14L39 18Z','#82a4a8');
   paint('M-44 26L-29 17L-7 19L14 17L33 13L46 19L42 26L24 28L16 32L7 31L-8 35L-25 34Z',fade(-35,14,12,35,'#19323c','#4f7079','#698b92'));
   paint('M-51 8L-45 -8L-43 -17L-37 -21L-40 -9L-45 -4Z M40 -16L44 -13L47 1L41 -4Z',snow,ink,1.1);
   paint('M-37 18L-38 -11L-34 -21L-28 -23L-24 -17L24 -17L28 -20L35 -17L39 -7L35 17L21 23L-24 23Z','#0a1c24',ink,1.85);
   paint('M-28 -17L28 -17L23 10L17 16L-19 16L-25 12Z',fade(0,-17,0,15,'#2d4346','#0e252d','#030d14'));
   for(const s of [-1,1]){
    g.save();g.scale(s,1);
    paint('M24 -15L30 -24L37 -21L39 -6L37 14L30 19L23 15Z',fade(28,-19,34,17,'#b1aa8f','#75776f','#42565c'),ink,1.6);
    paint('M22 -12L28 -17L28 12L22 15Z',s<0?'#364449':'#546368',ink);
    paint('M30 -20L35 -17L34 10L29 14Z',s<0?'#d0c8ab':'#969e92',ink);
    seam('M30 -11L35 -8M30 -3L35 0M30 5L34 7','#46545a',1.25);
    paint('M26 -16L27 -23L32 -27L40 -24L39 -18L34 -15Z','#706959',ink,1.6);
    paint('M26 -20L27 -24L33 -27L40 -24L37 -21L30 -22Z',snow,ink,1.1);
    paint('M22 18L30 8L38 10L42 16L39 21L32 20Z','#3c5a62',ink);
    paint('M26 16L31 8L38 10L39 13L34 12Z',ice);
    g.restore();
   }
   paint('M-41 21L-31 13L-24 18L-3 20L11 17L20 17L29 11L34 19L23 23L7 24L-1 27L-16 25L-28 29Z','#344e5b',ink,1.4);
   paint('M-32 18L-26 15L-19 20L-6 22L-15 24L-25 20Z M3 22L16 17L24 19L15 20L10 23Z','#809fa1');
   seam('M-38 23L-28 31L-19 30L-14 28M-10 34L1 29L14 28M22 23L27 27L39 23','#183640',1.2);
   paint('M-39 25L-32 28L-26 29L-22 33L-33 30Z M-18 29L-11 27L2 28L-4 30L-9 29L-16 32Z M30 19L40 19L46 16L40 23L31 23Z',ice);
   paint('M-33 28L-27 29L-24 32L-30 30Z M-16 29L-8 27L-2 28L-9 29L-16 31Z M31 19L40 19L43 18L38 21Z',snow);
   seam('M-43 31L-34 34L-28 38M-16 38L-8 37M16 36L24 32L31 33M42 29L49 24','#17313caa',1.15);
  }else{
   // Snow, shoulders and clefts are varied independently of the exit point.
   const peaks=[
    'M-42 -5L-35 -19L-22 -26L-12 -36L3 -32L13 -33L26 -25L33 -13L43 -3',
    'M-42 -5L-37 -15L-26 -19L-19 -29L-12 -30L0 -37L16 -31L21 -25L33 -19L43 -3'
   ];
   paint(peaks[variation>>1]+'L44 13L36 20L-39 19L-46 6Z','#395966',ink,2.3);
   paint('M-40 -7L-32 -19L-15 -28L-3 -28L-12 -11L-26 -1L-30 12L-42 11Z','#71959a');
   paint('M9 -28L22 -23L33 -13L41 4L35 11L26 1L9 1Z','#203c47');
   paint('M-36 -14L-24 -20L-16 -23L-21 -10L-32 -5Z M4 -24L21 -19L28 -11L14 -15L8 -14Z','#486a72');
   paint('M-29 16L-24 -4L-17 -12L-7 -18L12 -14L20 -9L30 15L11 21L-8 20Z',shadow,ink,2);
   paint('M-27 15L-23 -3L-13 -13L-8 -14L-15 -5L-16 2L-19 10Z','#223e47');
   paint('M-19 17L-8 9L6 10L16 7L25 12L33 21L22 26L7 31L-3 27L-23 28L-37 23Z',fade(0,9,0,30,'#10252d','#57757a','#9bb9b8'));
   paint('M-26 20L-14 18L-6 21L3 20L18 17L31 23L18 25L11 24L3 29L-7 25L-20 27Z','#b7d6d3');
   paint('M-34 22L-17 19L-11 21L4 22L-4 24L-18 25Z M-1 27L14 22L24 23L17 26L9 27L4 31Z',snow);
   paint('M-50 13L-42 -3L-30 -8L-24 -5L-29 9L-25 17L-33 24L-43 23Z','#48686d',ink,1.8);
   paint('M-48 11L-40 -2L-30 -7L-27 -4L-31 8L-38 6Z','#72989e');
   paint('M-46 6L-41 -2L-30 -7L-27 -4L-37 -1Z M-48 13L-39 7L-29 9L-27 13L-35 12L-41 16Z',snow,ink);
   paint('M23 -11L32 -14L43 -6L49 11L40 23L29 20L23 16L28 5Z','#345461',ink,2);
   paint('M25 -9L31 -12L39 -6L41 -1L34 5L28 2Z','#72979a');
   paint('M24 -10L32 -15L42 -6L39 -3L32 -8Z M28 10L30 5L37 5L43 10L34 8Z',ice,ink,1.15);
   seam('M-20 -17L-23 -9L-28 -8M17 -22L18 -17L23 -14M43 2L45 11L39 20M-31 14L-37 19M-16 13L-9 12M-1 14L6 13','#173138',1);
   const cap=variation<2?'M-33 -20L-22 -26L-12 -36L3 -32L13 -33L25 -25L29 -16L17 -21L11 -19L-3 -24L-12 -21L-19 -22L-26 -17L-37 -15Z':
    'M-36 -15L-26 -19L-19 -29L-11 -30L0 -37L16 -31L21 -25L32 -19L34 -14L24 -18L16 -18L7 -25L-3 -24L-10 -20L-22 -21L-28 -15Z';
   paint(cap,snow,ink,1.85);
   seam('M-13 -19L-3 -23L10 -18','#7ca4a7',1.75);
   if(mine){
    // Pit props are part of the mouth. The little mine track ends on the apron.
    paint('M-23 17V-15H23V17H17V-10H-17V17Z','#b87345',ink,2);
    paint('M-18 3L-7 -10L-11 -13L-20 -4Z M18 3L7 -10L11 -13L20 -4Z','#d89654',ink);
    paint('M-26 -17L25 -16L26 -10L-26 -11Z','#a25d36',ink,1.9);
    paint('M-27 -16L-23 -20L-14 -19L-3 -22L6 -19L14 -19L23 -17L26 -14L8 -14L-4 -16L-18 -14Z',snow,ink,1.2);
    seam('M-21 -8L-21 12M20 -8V11','#f1be79',1.3);
    seam('M-22 10H-16M17 10H22M-23 -5H-17M17 -5H23',ink,2.1);
    paint('M-15 13L14 13L10 36L-29 34Z','#20363d');
    for(let i=0;i<5;i++){
     const y=13+i*5,d='M'+(-11-3.6*i)+' '+y+' L'+(12-.6*i)+' '+(y+2);
     seam(d,ink,5);seam(d,'#b37a50',2.9);
    }
    const rails='M-6 9L-22 34M6 9L2 36';
    seam(rails,ink,4.7);seam(rails,ice,2.1);
    paint('M-2 -10H3V-5H-2Z','#ffc666',ink);
   }
  }
  if(finish){
   g.save();g.scale(!cut&&(variation&1)?-1.05:1.05,-1.15);doorInlay(g,finish);g.restore();
  }
  // The key has less than 10 px for the recess. The distant snowy opening
  // and a band of reflected daylight distinguish it from a dark shelter.
  if(preview==='through'){
   paint('M-16 8L-14 -3L-5 -11L6 -11L14 -4L17 8L5 6L-7 7Z',fade(0,-11,0,9,'#469891','#abf9e3','#e9ffed'),shadow,1.7);
   paint('M-16 8L-6 1L0 5L8 -1L17 8L3 10Z','#46757c');
   paint('M-20 19L-5 5L8 5L1 11L17 17L10 22L-7 20Z',fade(0,5,0,22,'#f3ffe2','#73cec2','#5f9095'));
  }
  // Loose stones break up the outline at the foot of the wall.
  for(const [x,y,size] of [[-54,16,1.1],[-45,24,.87],[-53,26,.46],[-38,30,.46],[47,18,1.02],[51,23,.7],[56,16,.5]]){
   g.save();g.translate(x,y);g.scale(size,size);
   paint('M-5 2L-3 -2L1 -3L5 1L3 3L-2 4Z','#324d55',ink,1.15);
   paint('M-5 2L-3 -2L1 -3L4 0L1 -1L-1 1Z',ice);g.restore();
  }
  if(cut){
   // Leave the actual incoming path visible right to the portal mouth.
   g.globalCompositeOperation='destination-out';
   paint('M-27 -43H27L24 -16H-24Z',ink);
  }
  rockTiles.set(key,tile);return tile;
 }
 // The paper and the left-hand directory share the same lining. A directory
 // thumbnail uses a representative gauge, the map takes its gauge from the bed.
 function lining(g,way,track,lane,light){
  g.lineCap='butt';
  if(way==='rail'){
   const t=Math.min(19,track);
   const depth=g.createLinearGradient(0,-11,0,15);
   depth.addColorStop(0,'#1d3035');depth.addColorStop(1,'#0b171c');
   g.fillStyle=depth;g.fillRect(-t*.73,-17,t*1.46,31);
   g.strokeStyle='#89694d';g.lineWidth=2.8;
   for(const y of [-10,-2,5,10]){
    const w=t*(.97-.012*y);
    g.beginPath();g.moveTo(-w,y);g.lineTo(w,y);g.stroke();
   }
   const steel=g.createLinearGradient(0,-12,0,15);
   steel.addColorStop(0,light?'#e4be8b':'#ffd09b');steel.addColorStop(.58,'#b68256');steel.addColorStop(1,'#433936');
   for(const side of [-1,1]){
    g.beginPath();g.moveTo(t*.36*side,-17);g.lineTo(t*.21*side,14);
    g.strokeStyle='#11252d';g.lineWidth=t*.49;g.stroke();
    g.strokeStyle=steel;g.lineWidth=t*.235;g.stroke();
   }
  }else if(way==='road'){
   const t=Math.min(26,lane);
   const shade=g.createLinearGradient(0,-13,0,15);
   shade.addColorStop(0,light?'#6c7776':'#445b61');shade.addColorStop(1,'#0a1a21');
   g.fillStyle=shade;g.beginPath();
   g.moveTo(-t*.52,-17);g.lineTo(t*.52,-17);g.lineTo(t*.27,14);g.lineTo(-t*.27,14);g.fill();
   for(const sign of [-1,1]){
    g.beginPath();g.moveTo(sign*t*.52,-17);g.lineTo(sign*t*.26,11);
    g.strokeStyle='#d2cfaa';g.lineWidth=t*.076;g.stroke();
   }
  }else if(way==='steam'){
   for(let i=-1;i<=1;i++){
    g.beginPath();g.moveTo(i*9,-9);g.lineTo(i*8,13);
    g.strokeStyle='#ab7748';g.lineWidth=5;g.stroke();
    g.strokeStyle='#f9c88e';g.lineWidth=1.1;g.stroke();
   }
  }
  const shade=g.createLinearGradient(0,-16,0,16);
  shade.addColorStop(0,'#05131c00');shade.addColorStop(.4,'#06131c39');shade.addColorStop(1,'#041219ff');
  g.fillStyle=shade;g.fillRect(-21,-16,42,32);
  // Upper lip of the stone arch and a narrow beam below the cap.
  const lip=new Path2D('M-27 -14L-18 -21L17 -21L27 -14L24 -9L16 -15L-17 -15L-25 -9Z');
  g.fillStyle='#567076';g.fill(lip);g.strokeStyle='#0c2430';g.lineWidth=1.6;g.stroke(lip);
  g.strokeStyle='#ddcba2';g.lineWidth=2.2;
  g.stroke(new Path2D('M-24 -13L-17 -18L16 -18L24 -13'));
 }
 function portalTile(id){
  const way=sockets[id]?.[3]||'rock',finish=doorFinish(way,id),key='lining/'+way+'/'+finish;
  if(rockTiles.has(key))return rockTiles.get(key);
  const c=surface(310,210),g=c.getContext('2d');
  g.drawImage(rockTile('portal'),0,0);g.translate(155,105);g.scale(2.5,2.5);
  lining(g,way,14,23,false);
  if(finish){g.save();g.translate(0,10);g.scale(1.16,1.1);doorInlay(g,finish);g.restore()}
  rockTiles.set(key,c);return c;
 }
 // The map carries relief on its terrain canvas. Catalogue thumbnails never draw there.
 const reliefData=new Map();
 function cuts(k){
  if(reliefData.has(k))return reliefData.get(k);
  const [X,Y,W,H]=A.boxes[k],unit=900/Math.max(W,H);
  const {rows}=sheet(k);
  const extra=islandInk(k,rows,p=>p,unit).faces;
  const result=[];
  for(const q of [...rows,...extra]){
   if(!q.cut)continue;
   const {x,y}=q.at,dx=x-X,dy=y-Y,mouth=q.socket;
   const seed=(dx*909+dy*733+k)|0;
   // Only track or road portals inherit a bearing. The top plane of a
   // recess follows the upright paper, not the nearest distant bank.
   const angle=mouth?(mouth[2]+90)*Math.PI/180:Math.PI-sheetAxis(k).rad;
   const type=mouth?mouth[3]:q.type;
   const width=mouth?(k===3?96:k===19?96:k>=26?82:98):(q.type==='mine'?105:Math.max(71,Math.min(153,Math.max(W,H)*.037)));
   const length=civilPlates[k]?.survey?.sizes?.[q.id];
   const span=typeof length==='number'?length:k===24?32:width;
   // Reserve enough dry land for the drawing. The navigation point stays on the shore.
   const [u,v]=plateReview[k].lintel?.[q.id]||[0,0];
   result.push([dx+u,dy+v,angle,span,type,seed,doorFinish(type,q.id||q.target?.id)]);
  }
  reliefData.set(k,result);return result;
 }
 // Small aircraft crash site. The gap between the tail and the fuselage
 // belongs to the silhouette, not a second clickable site.
 function shelteredPickup(){
  if(shelteredPickup.tile)return shelteredPickup.tile;
  const tile=surface(360,278),g=tile.getContext('2d');
  g.lineJoin='round';g.lineCap='round';
  function poly(d,color,w=6){
   const path=new Path2D(d);g.fillStyle=color;g.fill(path);
   if(w){g.lineWidth=w;g.strokeStyle='#102330';g.stroke(path)}
  }
  const dark='#513e35',timber='#a57349',cream='#fff0ce';
  poly('M21 191L161 157L341 207L254 272L12 211Z','#0a1c24a6',0);
  poly('M100 48H116V185H100ZM309 87H326V222H309Z',dark);
  poly('M23 60L322 104V132L23 80Z',dark);
  const car=fleetArt('truck','l578');
  g.drawImage(car,42,90,265,265*car.height/car.width);
  poly('M23 66L41 69V215L23 212ZM225 106L242 109V267L225 263Z',timber);
  poly('M28 119L30 95L68 62L80 72ZM239 150L228 129L276 87L286 99Z',timber);
  poly('M8 49L110 8L349 60L247 124L8 75Z',dark);
  poly('M8 52L110 8L349 60L247 104Z',cream);
  poly('M8 52L110 8L142 16L60 46L236 94L349 60L247 104Z','#b3d2cb',0);
  return shelteredPickup.tile=tile;
 }
 function coastalWreck(){
  if(coastalWreck.tile)return coastalWreck.tile;
  const tile=surface(480,312),g=tile.getContext('2d');
  g.scale(2,2);g.lineJoin=g.lineCap='round';
  const ink='#0b222d',steel='#3e5a62',salt='#fdf2d4',ice='#9cc7ca',red='#c55332',windowBlue='#265468';
  function draw(d,fill,w=3,stroke=ink){
   const path=new Path2D(d);
   if(fill){g.fillStyle=fill;g.fill(path)}
   if(w){g.lineWidth=w;g.strokeStyle=stroke;g.stroke(path)}
  }
  draw('M12 103L33 79L80 60L130 64L183 61L235 73L210 88L157 84L139 91L207 127L190 145L115 130L76 109L28 114Z','#0a212b96',0);
  // Distant wing, cracked stabilizer, deep shadow in the broken tail cone.
  draw('M72 71L41 17L51 11L82 14L124 66Z',ice);
  draw('M50 33L41 17L51 11L82 14L91 26Z',red);
  draw('M57 34L75 64L103 51L85 30Z',salt,0);
  draw('M157 47L186 42L203 8L219 5L213 56L179 67L165 58L154 61Z',salt);
  draw('M195 24L203 8L219 5L216 19Z',red);
  draw('M183 44L213 32L212 48L164 62L161 55Z',red,0);
  draw('M179 54L216 47L235 56L222 62L195 64L182 70Z',ice);
  draw('M151 51L166 47L176 70L164 76L152 70L156 61Z',steel);
  draw('M151 58L158 55L164 68L155 65Z',ink,0);
  draw('M175 69L204 84L202 91L180 88L167 77Z',salt);
  draw('M189 76L204 84L202 91L190 89Z',red,1.8);
  // Short nose, two front panes, side windows and torn rear longerons.
  draw('M13 95L30 77L61 70L79 48L122 42L144 51L139 63L148 69L138 80L57 110L20 109Z',ice);
  draw('M20 95L32 80L67 71L76 57L119 46L139 54L133 64L139 71L51 100Z',salt,0);
  draw('M19 93L65 86L136 61L139 67L54 96L20 101Z',red,0);
  draw('M60 71L79 48L95 55L83 75Z',windowBlue);
  draw('M78 53L70 68L80 71L90 57Z',ice,0);
  draw('M85 74L97 55L110 52L114 66ZM117 51L127 51L130 60L120 64Z',windowBlue,2.4);
  draw('M17 93L36 91L41 106L21 109L10 101Z',steel);
  draw('M18 98L8 83M18 99L31 122',null,4,ink);draw('M8 83L5 78M31 122L34 127',null,4,red);
  draw('M139 53L149 56M141 67L156 73M132 78L149 78',null,2.8,ink);
  draw('M72 91L103 77L137 84L162 103L155 107L173 113L199 124L181 140L115 116Z',ice);
  draw('M78 91L104 81L132 86L155 101L146 102L173 117L162 123L122 109Z',salt,0);
  draw('M158 114L172 111L199 124L181 140L149 126Z',red,2);
  draw('M91 96L131 112L181 132L190 126',null,1.8,steel);
  draw('M85 117L101 113L112 122L99 127ZM48 121L61 115L71 120L60 126Z',steel,2);
  draw('M23 110L56 103L69 105L51 111L34 113ZM95 118L101 115L106 119L100 122Z',salt,0);
  return coastalWreck.tile=tile;
 }
 function art(type,id){
  if(id==='m4-9002')return coastalWreck();
  if(id==='l573'||id==='l571')return lakeSpeeder();
  if(id==='l578')return shelteredPickup();
  if(id==='l235')return mountainArt('foresterRuin');
  if(id==='l394')return coastArt('riken');
  if(id==='l166')return lakeMiniature('carter');
  if(id==='l621'&&type==='ice')return mountainArt('bitterMarshRuin');
  if(id==='l69'&&type==='office')return mountainArt('airportTerminal');
  if(id==='l38'&&type==='mill')return mountainArt('langstonMill');
  if(type==='plane'&&(id==='l10600'||id==='l10601'))return mountainArt('lightAircraft');
  if(id==='l613'&&type==='office')return mountainArt('canneryDoor');
  if(id==='l110'&&type==='redBarn')return mountainArt('spenceBarn');
  if(id==='l288'&&type==='lone')return mountainArt('summitStoneHut');
  // The drawing follows the registered place, including the directory thumbnail.
  if(id==='l344'&&type==='office')return mountainArt('thomsonHall');
  if(id==='l658'&&type==='garage')return mountainArt('orcaFuel');
  if(type==='woodland'){
   if(id==='l542')return mountainArt('passRefugeA');
   if(id==='l535')return mountainArt('passRefugeB');
   if(id==='l453')return mountainArt('passRefugeC');
  }
  const vehicle=fleetArt(type,id);
  if(vehicle)return vehicle;
  if(id==='l759'||id==='l778'||id==='l769')return mountainArt('annaDepot');
  if(type==='portal')return portalTile(id);
  if(type==='mine'||type==='cave')return rockTile(type,id);
  if(type==='hatch')return bunker();
  return special.has(type)?regionalObjectArt(type):regionalObjectSymbol(id,regionalImage(type));
 }
 function thumbnail(img,n){
  if(!thumbs.has(img)){
   const tile=surface(136,116),g=tile.getContext('2d');
   const scale=Math.min(134/img.width,114/img.height),a=img.width*scale,b=img.height*scale;
   g.imageSmoothingQuality='high';g.drawImage(img,(136-a)/2,(116-b)/2,a,b);
   thumbs.set(img,tile.toDataURL('image/png'));
  }
  return '<img class="atlasThumb" alt="" aria-hidden="true" draggable="false" width="'+n+'" height="'+n+'" src="'+thumbs.get(img)+'">';
 }
 function signArt(j,sign){
  if(j>=20&&j<=23&&(sign==null||sign===j))return climbingSymbol(j);
  if(sign==='passage'||(j===11&&(sign==null||sign===j)))return rockTile('cave',undefined,'through');
  if(j===1024&&(sign==null||sign===j))return regionalImage('cave');
  const extra={1001:'snow',1002:'rescue',1003:'mine',1020:'handcar',1021:'steelBridge',1025:'homestead',1026:'power',1027:'plane',1028:'blind',1029:'trailer'};
  const type=(sign===j||sign==null)?kinds[j]||extra[j]:null;
  return type?art(type):null;
 }
 function stamp(img){
  if(!stamps.has(img)){
   const t=surface(112,112),ratio=110/Math.max(img.width,img.height);
   const a=ratio*img.width,b=ratio*img.height;
   t.getContext('2d').drawImage(img,(112-a)/2,(112-b)/2,a,b);stamps.set(img,t);
  }
  return stamps.get(img);
 }
 const trackSymbols=new Map();
 function trackThumb(type){
  if(trackSymbols.has(type))return trackSymbols.get(type);
  const c=surface(360,360),previous=ctx;
  let tile;
  try{
   ctx=c.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';
   ctx.scale(2,2);annaFeature(type,90,90);
   // Trim the transparent margins. Each feature has its own bounds.
   const pixels=ctx.getImageData(0,0,360,360).data;
   let left=360,top=360,right=0,bottom=0;
   for(let i=3;i<pixels.length;i+=4)if(pixels[i]){
    const x=(i>>2)%360,y=Math.floor(i/1440);
    left=Math.min(x,left);right=Math.max(x,right);top=Math.min(y,top);bottom=Math.max(y,bottom);
   }
   tile=surface(right-left+1,bottom-top+1);
   tile.getContext('2d').drawImage(c,-left,-top);
  }finally{ctx=previous}
  trackSymbols.set(type,tile);return tile;
 }
 function sheet(k){
  if(sheets.has(k))return sheets.get(k);
  const rows=[],index=new Map(),locations=new Map();
  function add(id,pos,type,width,pin,detail=false){
   if(k===6&&id==='m6-177')type='truck';
   if(k===5){
    if(id==='l327')type='ashes';
    if(id==='m5-559')type='barn';
    if(['m5-527','m5-413','m5-357'].includes(id))type='truck';
   }
   if(k===13&&id==='l621')type='ice';
   if(k===16&&id==='l63')type='cave';
   if(k===17&&id==='l41')type='barn';
   if(k===17&&id==='l43')return;
   const site=get(id),at=get(pos);
   if(site?.retired||at?.retired)return;
   type=shelterSurvey[k]?.types[id]||surveyEntries.get(id)?.type||type;
   if(id==='m3-9003'||id==='m4-9002')type='plane';
   if(id==='l118')type='miltonBank'; if(id==='l123')type='miltonPost';
   if(!site||!at||at.k!==k||site.k!==k)return;
   const key=at.x+'/'+at.y;
   let q=index.get(id)||index.get(pos)||locations.get(key);
   if(!q){
    const target=k===3&&type==='cottage'?get(['m3-21','m3-414','m3-27'].includes(id)?'l189':'l197'):site;
    // Indexing the world is a metadata operation. Do not rasterise every
    // region when the player opens the directory or searches by name.
    let img;
    q={id,pos,target,at,type,width,get img(){return img??=art(type,id)},detail};
    const registered=civilPlates[k]?.survey;
    if(id==='l770'){q.embedded=true;q.span=[34,24]}else if(id==='l437'){q.embedded=true;q.span=[305,177]}else if(id==='l11200'){
     q.embedded=true;q.span=[55,52];
    }else if(id==='l779'){
     q.embedded=true;q.span=[68,55];
    }else if(surveyEntries.has(id)&&[5,6].includes(k)&&!['cave','sedan','truck','tractor'].includes(type)&&[...(registered?.barns||[]),...(registered?.guard||[])].some(([x,y])=>Math.hypot(at.x-A.boxes[k][0]-x,at.y-A.boxes[k][1]-y)<1)){
     q.embedded=true;q.span=type==='sedan'?[27,19]:type==='cottage'?[23,25]:[52,42];
    }else if(registered?.embedded?.[id]&&!(k===9&&['m9-208','l571'].includes(id))){
     q.embedded=true;q.span=registered.embedded[id];
    }else if(type==='falls'&&registered?.registered&&plateReview[k].falls.some(([x,y])=>Math.hypot(at.x-A.boxes[k][0]-x,at.y-A.boxes[k][1]-y)<30)){
     q.embedded=true;q.span=[66,48];
    }else if(k===7&&type==='falls'){
     q.embedded=true;q.span=[68,44];
    }else if(k===6&&type==='gap'){
     q.embedded=true;q.span=[147,87];
    }else if(k===6&&type==='falls'){
     q.embedded=true;q.span=[65,45];
    }else if(k===5&&id==='m5-1'){
     q.embedded=true;q.span=[43,40];
    }else if(k===5&&type==='falls'){
     // The river plate already carries these cataracts. Retain the pointer
     // target and directory thumbnail without a second floating image.
     q.embedded=true;q.span=[114,64];
    }else if(wagonBounds[id]){
     q.embedded=true;q.span=wagonBounds[id];
    }else if(at.deck&&paintedSpans[id]){
     q.embedded=true;q.span=paintedSpans[id];
    }else if(type==='portal'||type==='cave'||type==='mine'){
     q.cut=true;
     // Register the carved mouth at the end of the trail independently
     // of the journal and the pending interior/loot survey.
     if(k===3&&type==='cave'){
      const point=({l474:[2902,2145],'m3-169':[2967,3745],l199:[520,3681]})[id];
      if(point)q.at={...at,x:A.boxes[3][0]+point[0],y:A.boxes[3][1]+point[1]};
     }
     if(type==='portal'&&sockets[id])q.socket=sockets[id];
    }
    if((registered?.unconfirmed?.includes(id)&&id!=='l455')||surveyEntries.get(id)?.optional||type==='snow'||type==='rescue')q.optional=true;
    rows.push(q);locations.set(key,q);
   }
   for(const name of [id,pos,pin])if(name)index.set(name,q);
  }
  if(k===3){
   for(const [id,type,width,pin] of lakeWorks)add(id,id,type,width,pin);
   add('l169','l169','steelBridge',38);
   add('l520','l520','truck',21);
   add('l573','l573','speeder',25);add('l574','l574','wagons',25);
   add('l194','m3-58','hatch',21);index.get('l194').optional=true;
   index.set('l168',index.get('l167'));
   // These caves have their own site cards. No additional pin at the door.
   for(const id of ['l474','l475','l476'])add(id,id,'cave',22);
  }else{
   for(const [id,pos,type] of regionalSheets[k].anchors){
    if(k===5&&id==='l334')continue;
    add(id,pos,type,id==='l793'?39:printWidths[type]||38);
   }
   if(k===6){
    const hall=index.get('l390');
    if(hall){hall.id='l389';hall.target=get('l389')}
   }
   if(k===5){
    // One mast with a hut at its foot. The roof opens the radio hut,
    // the cartographic name remains a separate landmark on the hill.
    const mast=index.get('l336');
    if(mast){index.set('l334',mast);mast.id='l334';mast.target=get('l334')}
   }
  }
  if(k===17){
   for(const id of ['l414','l415'])add(id,id,'mine',30);
   index.set('l413',index.get('l32'));index.set('l43',index.get('l461'));
  }
  if(k===19)add('l448','l448','portal',39);if(k===26)add('l757','l757','portal',18);
  if(k===27)add('l765','l765','portal',19);
  for(const p of caveDoors.get(k)||[])add(p.id,p.id,'cave',29);
  if(isTrack(k))for(const point of annaGrid[k].points){
   if(index.has(point.key)||['ice','reeds'].includes(point.art)||items.get(point.key)?.retired)continue;
   const override=shelterSurvey[k]?.types[point.key];
   if(override){add(point.key,point.key,override,22);continue}
   if(sockets[point.key]&&islandSurveys[k]){
    add(point.key,point.key,'portal',point.key==='l749'?22:19);
    continue;
   }
   const at=get(point.key);
   const r={id:at.id,pos:at.id,at,target:at,get img(){return trackThumb(point.art)},type:point.art,embedded:true};
   rows.push(r);index.set(at.id,r);locations.set(at.x+'/'+at.y,r);
  }
  for(const {k:n,p,type} of surveyEntries.values())if(n===k&&!['fixed','empty','start','bed','rope'].includes(type))add(p.id,p.id,type,22,null,true);
  if(k===10)add('m10-210','m10-210','sedan',10);
  if(k===14)add('m14-111','m14-111','truck',10);
  // Both possible signal fires have their own journal IDs and coordinates.
  // Reveal these hearths only through the campfire filter or direct selection.
  if(k===11)for(const id of ['l144','l157']){
   add(id,id,'bivouac',16,null,true);
   const face=index.get(id);
   if(face?.id===id)face.optional=true;
  }
  if(k===12)for(const id of ['l521','l223','l609','l612','l229'])add(id,id,shelterSurvey[k].types[id],15);
  if(k===18)add('l10','l10','ashes',13);
  if(k===8){add('l106','l106','snow',10);index.get('l106').optional=true}
  if(k===24)add('l434','l434','portal',20);
  if(k===23)add('l382','l382','hatch',15);
  const widths={sedan:23,tractor:29,portal:26,truck:26,cave:20,ashes:18,tent:19,bivouac:16};
  for(const {p,type} of regionalObjectRoster(k))add(p.id,p.id,type,widths[type]||22,null,true);
  // Only permanent physical features. Loot, caches and animal locations
  // are always controlled by filters, even when they have painted icons.
  for(const p of byRegion[k]){
   if(!p.j||index.has(p.id))continue;
   const owner=placeAt(p),linked=index.get(owner)||locations.get(p.x+'/'+p.y);
   if(linked){index.set(p.id,linked);continue}
   if(k===3&&[12,18,40].includes(p.j)&&!p.sheetSite&&!p.anchor)
    add(p.id,p.id,kinds[p.j],widths[kinds[p.j]]||22,null,true);
  }
  for(const p of byRegion[k]){
   const q=index.get(placeAt(p))||index.get(p.id);
   if(q)index.set(p.id,q);
  }
  if(k===3){
   index.set('l189',index.get('m3-414'));index.set('l197',index.get('m3-383'));
   index.set('l188',index.get('l501'));
   index.set('l193',index.get('m3-347'));
  }
  // Single-site records not present in the curated drawing register.
  // Optional caches and camps stay hidden until the player requests them.
  for(const p of byRegion[k]){
   if(!p.j||index.has(p.id)||insideSite(p)||!kinds[p.j])continue;
   const type=kinds[p.j];
   add(p.id,p.id,type,widths[type]||21,null,true);
   const q=index.get(p.id);
   if(q?.id===p.id&&(p.j===19||p.j===41))q.optional=true;
  }
  for(const p of byRegion[k]){
   const owner=index.get(placeAt(p));
   if(owner)index.set(p.id,owner);
  }
  for(const [id,owner] of Object.entries(shelterSurvey[k]?.alias||{})){
   if(index.has(owner))index.set(id,index.get(owner));
  }
  if(k===5){
   const id='m5-312',target=get(id),parent=get('l328');
   index.set(id,{id,target,at:parent,type:'truck',indoor:true,get img(){return art('truck',id)}});
  }
  const value={rows,index};
  sheets.set(k,value);return value;
 }
 function placeIcon(p,n=22){
  const entry=p&&K.includes(p.k)?sheet(p.k).index.get(p.legendSource||p.id):null;
  return entry?thumbnail(entry.img,n):null;
 }
 function legendIcon(type,n=24){
  return symbols[type]?thumbnail(art(symbols[type]),n):null;
 }
 function directory(k){
  const {rows,index}=sheet(k),entries=[],seen=new Set();
  function include(id,text,q){
   if(!q||seen.has(q))return;
   entries.push({id,text,get img(){return q.img},q});seen.add(q);
  }
  if(k===3){
   for(const [id,,ru,en] of lakeKeyRows){
    if(id==='l188'||id==='l189')continue;
    const heading=id==='l172'?label(get(id)):t(ru,en),alternate=['l173','l174'].includes(id)?label(get(id)):null;
    include(id,alternate||heading,index.get(id));
    if(alternate&&alternate!==heading)entries.at(-1).detail=heading;
   }
   // Keep the group's caption on paper. In the directory use the four
   // individual hut records and the six separate cabin doors, once each.
   for(const q of rows)if(!q.optional&&(q.type==='ice'||q.type==='cottage')){
    const cabin=['Домик у озера','Lake cabin','Cabaña del lago'][lang];
    include(q.id,q.type==='ice'?label(q.target):cabin,q);
   }
  }
  for(const q of rows){
   if(seen.has(q)||q.optional)continue;
   const p=q.target;
   let name=p.localTitle?label(p):p.kind==='place'?localName(p.id)[lang?1:0]:label(p);
   if(p.j===15&&!p.localTitle&&name===typeOf(15)&&q.type==='cottage')
    name=['Домик','Cabin','Cabaña'][lang]+' · '+name;
   if(q.id==='m3-347')name=label(get('l193'));
   name=name.replaceAll('|',' ').replace(/\*$/,'');
   const to=transitExits[p.id]&&get(transitExits[p.id]);
   if(to&&to!==p)name+=' · '+label(to);
   include(p.id,name,q);
  }
  if(k===5)include('m5-312',label(get('m5-312')),index.get('m5-312'));
  const numbers=new Map();
  for(const r of entries)numbers.set(r.text,(numbers.get(r.text)||0)+1);
  for(const r of entries)if(numbers.get(r.text)>1)r.detail=coords(r.q.at);
  return entries;
 }
 function listRows(entries){
  return entries.map(r=>row((r.cabin?'inspectVehicle:':'select:')+r.id,thumbnail(r.img,53),
   esc(r.text)+(r.detail?'<small>'+esc(r.detail)+'</small>':''),ico(r.cabin?'book':'next',15),
   'atlasPlace'+(selected===r.id?' chosen':''),selected===r.id?'aria-current="true"':'')).join('');
 }
 // A directory entry is one fixed drawing, not a second map pin. In
 // particular, cars, falls and camps never contribute to a building count.
 const directoryGroups=[
  ['Строения','Buildings','Edificios','miltonBank miltonPost office tower trailer pair cottage woodland lone homestead lodge church farm cabins barn redBarn garage mill power comms lighthouse airfield airport hangar depot yard headframe fishPlant cannery prison radar hatch tank'],
  ['Рыбацкие домики','Fishing huts','Cabañas de pesca','ice'],
  ['Засидки','Hunting blinds','Puestos de caza','blind'],
  ['Руины','Ruins','Ruinas','ashes wreck chapelRuin wreckLight'],
  ['Пещеры','Caves','Cuevas','cave'],
  ['Шахты','Mines','Minas','mine'],
  ['Тоннели','Tunnels','Túneles','portal'],
  ['Мосты и настилы','Bridges and walkways','Puentes y pasarelas','gap steelBridge span lift pier bridge board'],
  ['Железная дорога','Railway','Ferrocarril','switch'],
  ['Лагеря','Camps','Campamentos','bivouac tent camp'],
  ['Легковые автомобили','Cars','Turismos','sedan'],
  ['Водопады','Waterfalls','Cascadas','falls'],
  ['Ориентиры','Landmarks','Puntos de referencia','arch whale barrier bench'],
  ['Грузовики и пикапы','Trucks and pickups','Camiones y camionetas','truck railTruck'],
  ['Автобусы','Buses','Autobuses','bus'],
  ['Тракторы','Tractors','Tractores','tractor'],
  ['Железнодорожный транспорт','Trains and trolleys','Trenes y vagonetas','handcar speeder locomotive wagons'],
  ['Авиация','Aircraft','Aeronaves','heli plane'],
  ['Суда','Ships','Barcos','ship'],
  ['Обломки самолёта','Aircraft wreckage','Restos de avión','engine wing nose tail gear']
 ];
 const groupOfArt=new Map(directoryGroups.flatMap((row,i)=>row[3].split(' ').map(key=>[key,i])));
 // Same art can represent a depot or a turning loop, an arch or a rail portal.
 const groupOfEntry={l758:8,l763:6,l781:9,l799:8};
 const drawingTerms={trailer:'вагончики trailers barracones',pair:'вагончики trailers barracones',
  tower:'вышки вышка lookout towers torres',ice:'рыбацкий домик fishing hut cabaña de pesca',
  tractor:'трактор тракторы ферма фермер farmhouse farm tractor tractores granja',
  truck:'грузовики пикапы машины trucks pickups camiones',sedan:'седан легковые автомобили машины sedans cars coches',wagons:'вагоны wagons vagones',
  cottage:'домики cabins cabañas',barn:'амбары сараи barns graneros'};
 const vehicleByLandmark={
  l573:shelterSurvey[3].rename.l573,l574:shelterSurvey[3].rename.l574,
  ...pointVehicles,
  'm10-420':['Седан у АЗС «Косатка»','Sedan at Orca Gas Station','Sedán de la gasolinera Orca'],
  'm10-245':['Грузовик в лесу к юго-западу от АЗС','Truck in the woods southwest of the gas station','Camión en el bosque al suroeste de la gasolinera'],
  'm10-469':['Седан у банка','Sedan by the bank','Sedán junto al banco'],
  'm10-431':['Грузовик у банка','Truck by the bank','Camión junto al banco'],
  l596:['Трактор у фермы','Tractor at the farm','Tractor de la granja'],
  ...passVehicles,
  ...highwayVehicles,...valleyVehicles,...railVehicles,...townVehicles,...inletVehicles,
  'm4-9102':['Трактор перед гаражом «Квонсет»','Tractor in front of Quonset Garage','Tractor frente al taller Quonset'],
  'm4-9101':['Пикап у западной стены «Квонсета»','Pickup at Quonset’s west wall','Camioneta junto al muro oeste de Quonset'],
  'm4-9006':['Пикап у восточной стены «Квонсета»','Pickup at Quonset’s east wall','Camioneta junto al muro este de Quonset']
 };
 const vehicleLabel=id=>vehicleByLandmark[id]?.[lang];
 const pages=new Map();
 function placePage(k){
  if(pages.get(k)?.lang===lang)return pages.get(k);
  const rows=directory(k),title=nameOf(k),scope=regions[k]+' '+normalize(title);
  for(const entry of rows){
   const p=get(entry.id);
   entry.cabin=vehicleCabin.has(p);
   if(vehicleLabel(entry.id)){
    entry.text=vehicleLabel(entry.id);
    entry.detail=coords(entry.q.at);
   }
   entry.group=groupOfEntry[entry.id]??groupOfArt.get(entry.q.type)??12;
   if(entry.cabin&&entry.q.type==='engine')entry.group=16;
   entry.transport=entry.cabin||entry.group===10||entry.group>=13;
   entry.terms=scope+' '+normalize([entry.text,entry.detail,...directoryGroups[entry.group].slice(0,3),
    ...(p.localTitle||p.name||[]),drawingTerms[entry.q.type],...(vehicleByLandmark[entry.id]||[]),p.terms].join(' '));
  }
  // Display the individually named vehicles first within each group.
  rows.sort((a,b)=>Number(!!vehicleLabel(b.id))-Number(!!vehicleLabel(a.id)));
  const page={k,lang,title,rows};
  pages.set(k,page);
  return page;
 }
 let browsing=null;
 function directoryBody(){
  const {sections,query,group}=browsing;
  const words=normalize(query).split(' ').filter(Boolean);
  const found=[];
  let total=0;
  for(const {k,title,rows} of sections){
   const matches=rows.filter(r=>(group===-1||group===r.group)&&words.every(w=>r.terms.includes(w)));
   if(matches.length){found.push({k,title,matches});total+=matches.length}
  }
  if(!total)return note(t('Нет совпадений','No matches'));
  function parts(rows){
   if(group>=0)return listRows(rows);
   const groups=directoryGroups.map(()=>[]);
   for(const r of rows)groups[r.group].push(r);
   return groups.map((rs,i)=>rs.length?
    '<section class="atlasCategory" data-kind="'+i+'"><h4>'+directoryGroups[i][lang]+'<small>'+rs.length+'</small></h4>'+listRows(rs)+'</section>':'').join('');
  }
  // In world view a closed region costs a single line. Render the actual
  // illustrations only for expanded regions or a small set of search hits.
  if(mode==='detail')return parts(found[0].matches);
  browsing.groups=new Map(found.map(o=>[o.k,()=>parts(o.matches)]));
  const expand=total<=18||found.length===1;
  return found.map(({k,title,matches})=>'<details class="atlasRegion" data-sheet="'+k+'"'+(expand?' open':'')+'>'+
   '<summary><span>'+esc(title)+'</span><small>'+matches.length+'</small>'+ico('next',15)+'</summary>'+
   '<div>'+(expand?parts(matches):'')+'</div></details>').join('');
 }
 function sidebar(){
  const world=mode==='world',scope=world?0:region;
  const page=world?null:placePage(region);
  const items=page?.rows.filter(r=>!r.transport);
  const buildings=items?.find(r=>r.group<=3)?.img||art('office','l181');
  const current=expandedSheet===region?'structures':vehicleSheet===region?'vehicles':'';
  if(!current||browsing?.scope!==scope||browsing.lang!==lang||browsing.current!==current)browsing=null;
  if(current&&!browsing){
   const transport=current==='vehicles';
   const sheets=world?K.map(placePage).sort((a,b)=>a.title.localeCompare(b.title,languageCode())):[page];
   const quantities=directoryGroups.map(()=>0);
   const sections=sheets.map(({k,title,rows})=>({k,title,rows:rows.filter(r=>r.transport===transport)}));
   for(const {rows} of sections)for(const r of rows)quantities[r.group]++;
   browsing={scope,lang,current,sections,quantities,query:'',group:-1};
  }
  function tab(a,img,label,subtitle){
   const open=current===a,transport=a==='vehicles',pane=transport?'atlasVehicles':'atlasPlaces';
   const quantity=page?(transport?page.rows.length-items.length:items.length):open?browsing.quantities.reduce((a,b)=>a+b,0):null;
   const button=btn(a,null,thumbnail(img,44)+'<strong>'+label+'<small>'+subtitle+'</small></strong>'+
    (quantity===null?'':'<small>'+quantity+'</small>')+ico(open?'down':'next',16),'atlasToggle atlasBrowse','aria-expanded="'+open+'" aria-controls="'+pane+'"');
   let body='';
   if(open&&!quantity)body=note(['На этом листе транспорт пока не отмечен.','No vehicles have been mapped here yet.','Aún no se han registrado vehículos en esta zona.'][lang]);
   else if(open){
    const {quantities,query,group}=browsing;
    const options=directoryGroups.map((row,i)=>quantities[i]?'<option value="'+i+'"'+(i===group?' selected':'')+'>'+row[lang]+' · '+quantities[i]+'</option>':'').join('');
    const hint=transport?(world?['Найти транспорт или регион','Find a vehicle or region','Buscar vehículo o región']:['Найти транспорт','Find a vehicle','Buscar vehículo'])[lang]:world?['Найти объект или регион','Find a site or region','Buscar lugar o región'][lang]:['Поиск в регионе','Search this region','Buscar en la región'][lang];
    const selectedLabel=group<0?t('Все','All')+' · '+quantity:directoryGroups[group][lang]+' · '+quantities[group];
    body='<div class="atlasLookup"><label class="input">'+ico('search',16)+
     '<input type="search" autocomplete="off" id="atlasQuery" value="'+esc(query)+'" placeholder="'+hint+'" aria-label="'+hint+'" aria-controls="atlasMatches"></label>'+
     '<label class="atlasKinds"><span id="atlasGroupName" aria-hidden="true">'+selectedLabel+'</span>'+ico('down',14)+
      '<select aria-label="'+t('Фильтры','Filters')+'" id="atlasGroup" aria-controls="atlasMatches">'+
      '<option value="-1">'+t('Все','All')+' · '+quantity+'</option>'+options+'</select></label>'+
     (transport?'':btn('buildings','book',t('Планы и фото','Plans and photos'),'link','aria-haspopup="dialog"'))+
     '</div><div id="atlasMatches">'+directoryBody()+'</div>';
   }
   return '<section class="atlasDirectory">'+button+'<div id="'+pane+'"'+(open?'':' hidden')+'>'+body+'</div></section>';
  }
  return tab('structures',buildings,t('Строения','Buildings'),t('Ориентиры','Landmarks'))+
   tab('vehicles',art('truck','m10-431'),['Транспорт','Vehicles','Vehículos'][lang],['Осмотр и находки','Interiors and finds','Interior y hallazgos'][lang]);
 }
 if(typeof document!=='undefined'){
  function refreshDirectory(){
   if(!browsing||!$('atlasQuery'))return;
   browsing.query=$('atlasQuery').value;
   browsing.group=+$('atlasGroup').value;
   $('atlasGroupName').textContent=$('atlasGroup').selectedOptions[0].textContent;
   $('atlasMatches').innerHTML=directoryBody();
  }
  document.addEventListener('input',e=>{if(e.target.id==='atlasQuery')refreshDirectory()});
  document.addEventListener('change',e=>{if(e.target.id==='atlasGroup')refreshDirectory()});
  document.addEventListener('toggle',e=>{
   const el=e.target;
   if(!el.open||!el.isConnected||!el.matches('details.atlasRegion'))return;
   const body=el.lastElementChild;
   if(!body.childElementCount)body.innerHTML=browsing?.groups?.get(+el.dataset.sheet)?.()||'';
  },true);
  document.addEventListener('keydown',e=>{
   if(e.target.id!=='atlasQuery'||e.isComposing)return;
   if(e.key==='Escape'&&e.target.value){
    e.preventDefault();e.stopImmediatePropagation();e.target.value='';refreshDirectory();
   }else if(e.key==='Enter'&&!e.repeat){
    e.preventDefault();
    const results=$('atlasMatches').querySelectorAll('summary,.atlasPlace');
    const single=[...results].filter(el=>el.classList.contains('atlasPlace'));
    if(single.length===1&&results.length<=2)single[0].click();
    else results[0]?.focus();
   }
  });
 }
 // A cut may have two visible mouths and just one entry in the journal.
 // Reuse the named face if present, with its partner focusing the same site.
 // Unnamed faces are only ink. They never add notes, directory rows or pins.
 function islandInk(k,rows,project,unit){
  const faces=[],decks=[],survey=isTrack(k)&&islandSurveys[k];
  if(k===5){
   const [X,Y]=A.boxes[k],local=civilPlates[k].survey;
   for(const [u,v] of local.faces){
    const at={x:X+u,y:Y+v,k};
    faces.push({at,type:'cave',cut:true,img:rockTile('cave'),width:20});
   }
   for(const [type,d] of [...civilPlates[k].deck,...infrastructure[k][2].map(a=>['bridge',a[2]])]){
    const [u,v,a,b]=d.match(/-?(?:\d*\.)?\d+/g).map(Number);
    const p=project({x:X+u,y:Y+v}),q=project({x:X+a,y:Y+b});
    const pad=(type==='foot'?28:49)*unit;
    decks.push({x:(p.x+q.x)/2,y:(p.y+q.y)/2,a:Math.abs(q.x-p.x)+pad,b:Math.abs(q.y-p.y)+pad});
   }
   for(const [u,v] of [...local.barns,...local.picnic,...local.falls.slice(0,1)]){
    decks.push({...project({x:X+u,y:Y+v}),a:10,b:9});
   }
  }
  if(k===6){
   const [X,Y]=A.boxes[k];
   for(const [type,d] of civilPlates[k].deck){
    const [u,v,a,b]=d.match(/-?(?:\d*\.)?\d+/g).map(Number);
    const p=project({x:X+u,y:Y+v}),q=project({x:X+a,y:Y+b});
    const pad=(type==='foot'?15:34)*unit;
    decks.push({x:(p.x+q.x)/2,y:(p.y+q.y)/2,a:Math.abs(q.x-p.x)+pad,b:Math.abs(q.y-p.y)+pad});
   }
   for(const [u,v,sw,sh] of [[149,1028,44,41],[1789,789,59,25],[1804,625,88,44],[1887,681,87,20],[1647,645,86,26],[1532,634,26,34],[1048,1267,18,53],[279,970,70,95]]){
    const p=project({x:X+u,y:Y+v});
    decks.push({...p,a:(sw*Math.abs(sheetAxis(k).c)+sh*Math.abs(sheetAxis(k).s))*unit,b:(sw*Math.abs(sheetAxis(k).s)+sh*Math.abs(sheetAxis(k).c))*unit});
   }
   for(const [u,v] of civilPlates[k].survey.extraMines||[]){
    const at={x:X+u,y:Y+v,k};
    faces.push({at,target:get('l388'),type:'mine',cut:true,img:rockTile('mine'),width:25});
   }
  }
  if(k===7){
   const [X,Y]=A.boxes[k];
   for(const [u,v] of civilPlates[k].survey.faces){
    const at={x:X+u,y:Y+v,k};
    faces.push({at,type:'cave',cut:true,img:rockTile('cave'),width:k===24?13:25});
   }
   const pier=project({x:X+1273,y:Y+2215});
   decks.push({...pier,a:52*unit,b:52*unit});
  }
  if(civilPlates[k]?.survey?.registered){
   const [X,Y]=A.boxes[k];
   for(const [u,v] of civilPlates[k].survey.faces){
    const at={x:X+u,y:Y+v,k},gate=k===24&&get('l435');
    const target=gate&&Math.hypot(gate.x-at.x,gate.y-at.y)<.2?gate:undefined;
    faces.push({at,target,type:'cave',cut:true,img:rockTile('cave'),width:25});
   }
   for(const {x,y,s} of civilPlates[k].survey.falls){
    decks.push({...project({x:X+x,y:Y+y}),a:61*unit*(s||1),b:44*unit*(s||1)});
   }
   // The wagon at 3289,754 belongs to the interactive print register.
   if(k!==14)for(const [u,v,type,size] of civilPlates[k].survey.structures){
    const at={x:X+u,y:Y+v,k};
    // A survey paint and a named vehicle can refer to one car. Resolve
    // using the original survey anchor even if the car was nudged onto a lane.
    if(['sedan','truck','plane','tractor'].includes(type)&&rows.some(r=>{
     const src=r.at.indexXY;
     return src&&['sedan','truck','plane','tractor'].includes(r.type)&&
       Math.hypot(src[0]-at.x,src[1]-at.y)<.2;
    }))continue;
    faces.push({at,type,detail:true,staticOnly:true,img:art(type==='shed'?'barn':type==='hangar'?'airfield':type,'survey'),width:size*unit});
   }
   for(const [type,d] of civilPlates[k].deck){
    const nums=d.match(/-?(?:\d*\.)?\d+/g).map(Number);
    let u=Infinity,v=Infinity,r=-Infinity,b=-Infinity;
    for(let i=0;i<nums.length;i+=2){
     const p=project({x:X+nums[i],y:Y+nums[i+1]});
     u=Math.min(u,p.x);v=Math.min(v,p.y);r=Math.max(r,p.x);b=Math.max(b,p.y);
    }
    const pad=(type==='foot'?13:28)*unit;
    decks.push({x:(u+r)/2,y:(v+b)/2,a:r-u+pad,b:b-v+pad});
   }
  }
  for(let i=faces.length-1;i>=0;i--){
   const f=faces[i];
   if(rows.some(r=>(r.type===f.type||f.staticOnly)&&Math.hypot(r.at.x-f.at.x,r.at.y-f.at.y)<2))faces.splice(i,1);
  }
  if(!survey)return {faces,decks};
  for(const [u,v,a,w,h,b] of survey.cuts||[]){
   const points=[[...islandXY(k,u,v),a],[...islandXY(k,w,h),b]];
   const primary=rows.find(q=>q.socket&&points.some(([x,y])=>Math.hypot(q.at.x-x,q.at.y-y)<.5));
   for(const [x,y,angle] of points){
    if(primary&&Math.hypot(primary.at.x-x,primary.at.y-y)<.5)continue;
    const at={x,y,k},socket=[0,0,angle*180/Math.PI,'rail'];
    faces.push({at,target:primary?.target,cut:true,socket,img:rockTile('portal'),width:19});
   }
  }
  // Deck outlines are on the terrain. Use the actual path and its controls as
  // a conservative exclusion zone for names, also for the unnamed footways.
  for(const [type,d,id] of survey.spans||[]){
   const nums=d.match(/-?(?:\d*\.)?\d+/g).map(Number),pad=(type==='foot'?14:26)*unit;
   let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
   for(let i=0;i<nums.length;i+=2){
    const [u,v]=islandXY(k,nums[i],nums[i+1]),{x,y}=project({x:u,y:v});
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
   }
   decks.push({x:(left+right)/2,y:(top+bottom)/2,a:right-left+2*pad,b:bottom-top+2*pad,at:id!=null?get('l'+id):null});
  }
  return {faces,decks};
 }
 // A layout is a sheet in its own coordinate system. Never feed screen
 // borders, user pins, filters, camera position or zoom into the typesetter.
 function plan(k){
  const {c,s,deg}=sheetAxis(k),key=[k,lang,atlasLocale(),deg].join('/');
  if(plans.has(key))return plans.get(key);
  const [X,Y,sw,sh]=A.boxes[k],mx=X+sw/2,my=Y+sh/2;
  const metricY=mapAspect(k),unit=900/Math.max(sw,sh),W=sw*unit,H=sh*unit*metricY;
  function project(p){
   const u=(p.x-mx)*unit,v=(p.y-my)*unit*metricY;
   return {x:c*u-s*v,y:s*u+c*v};
  }
  const {rows,index}=sheet(k);
  const {faces,decks}=islandInk(k,rows,project,unit);
  // The forecourt is already laid out on the printed sheet. Keep the two
  // pickups either side of the door when surrounding labels are resolved.
  const forecourt=k===4?quonsetBays:highwayBays[k]||{};
  function footprint(q){
   // Project the entrance near the edge of the lone cabin. The roof must
   // extend inland from its surveyed door, leaving the T pier visible.
   const measured=shelterSurvey[k]?.move.some(([id])=>id===q.id)?null:plateReview[k].footprint?.[q.id]||(k===3&&q.id==='l603'?[42,0,-13]:civilPlates[k]?.survey?.sizes?.[q.id]);
   const tweaks=measured?(Array.isArray(measured)?measured:[measured,0,0]):k===7?{
    l288:[102,0,9],l672:[149,0,0],l278:[70,0,0],l281:[70,0,0],l505:[39,0,0],
    l275:[92,0,0],l286:[104,0,0],l289:[54,0,0],'m7-335':[36,0,0]
   }[q.id]:k===6?{
    l398:[85,13,-13],l391:[75,0,-12],l389:[84,0,18],l394:[130,0,0],
    l395:[35,0,0],l387:[38,-2,-4],l392:[48,0,6],
    'm6-124':[38,0,0],'m6-175':[27,6,6],'m6-177':[37,0,0]
   }[q.id]:k===5?{
    l324:[115,0,-1],l333:[94,1,-1],l328:[113,0,-2],l588:[111,0,9],
    l338:[66,6,-5],l344:[58,-5,2],l343:[46,0,3],l552:[37,0,-2],
    l623:[108,0,-6],l322:[103,0,-5],l318:[44,0,1],l506:[65,0,0],
    l327:[39,0,5],l326:[30,0,8],l563:[17,0,-4],l622:[36,0,0],
    'm5-154':[30,-3,1],'m5-141':[37,2,2],'m5-345':[20,4,0],
    'm5-479':[17,-4,0],'m5-509':[16,1,-3],'m5-559':[45,0,4]
   }[q.id]:null;
   // Keep the agricultural vehicles on the approach side. Both old barns
   // were larger than the distance to the field and the highway combined.
   const pv=k===5?{l333:[-10,12],l328:[-24,-10]}[q.id]:null;
   const drift=({ 'm24-9005':[6.2,-.4],l398:[-4,-83],l166:[39,-13]})[q.id]||pv|| (q.id==='m5-9000'?[42,14]:q.id==='l759'?[1,-19]:q.id==='l751'?[9,-5]:q.id==='l778'?[9,25]:q.id==='l780'?[60,-18]:q.id==='l12001'?[18,-2]:plateReview[k].lintel?.[q.id]);
   const bay=forecourt[q.id];
   const at=bay?{...q.at,x:X+bay[0],y:Y+bay[1]}:drift?{...q.at,x:q.at.x+drift[0],y:q.at.y+drift[1]}:tweaks?{...q.at,x:q.at.x+tweaks[1],y:q.at.y+tweaks[2]}:q.id==='l186'?{...q.at,x:q.at.x+39,y:q.at.y-9}:q.at;
   const {x,y}=project(at),r=q.img.height/q.img.width;
   // A journal alias reserves no second house-sized area. Preserve the
   // tiny index target independently of the visible face at that address.
   if(q.embedded&&q.span?.[0]===1&&q.span[1]===1)return {...q,source:q,x,y,a:unit,b:unit};
   if(q.embedded&&!q.span){
    const a=unit*Math.max(108,Math.hypot(q.img.width,q.img.height)+4);
    return {...q,source:q,x,y,a,b:a};
   }
   const ex=Math.min(q.at.x-X,X+sw-q.at.x)*unit;
   const ey=Math.min(q.at.y-Y,Y+sh-q.at.y)*unit*metricY;
   if(q.cut||q.span){
    // Use the rotated visible footprint for lettering, pins and pointer hits.
    const angle=q.cut&&!q.socket?0:Math.atan2(s,c)+(q.socket?(q.socket[2]+90)*Math.PI/180:0);
    const ca=Math.abs(Math.cos(angle)),sa=Math.abs(Math.sin(angle));
    const aspect=q.span?q.span[1]/q.span[0]:r,projected=ca+aspect*sa,high=sa+aspect*ca;
    const requested=q.staticOnly?q.width:k===24&&q.cut&&!measured?unit*32:measured&&!q.span?tweaks[0]*unit:q.type==='cave'?Math.max(q.width*1.03,unit*Math.max(71,Math.min(153,Math.max(sw,sh)*.037))*.9):q.span?unit*q.span[0]:q.socket?Math.max(unit*88,q.width*.96):q.width*1.03;
    const size=Math.min(requested,2*ex/(Math.abs(c)*projected+Math.abs(s)*high),2*ey/(Math.abs(s)*projected+Math.abs(c)*high));
    return {...q,source:q,at,x,y,angle,projected,a:size*projected,b:size*high};
   }
   const apron=k===16&&Math.hypot(q.at.x-X-2430,q.at.y-Y-3000)<300;
   const tight=apron?({plane:9,heli:8,truck:5,sedan:4.8,hangar:10,office:14,airport:22})[q.type]:0;
   const desired=k===5&&q.type==='tractor'?4.42:q.id==='m26-9201'?32*unit:({l780:10.1,l12001:5.7,l788:6.5,'l-3002':6.2,l753:10.2,l754:9.5,l751:8.5,l759:14,l778:13.6,l769:8.1,l770:8})[q.id]|| (q.staticOnly?q.width:tight||symbolWidth(k,q));
   const scaled=bay?bay[2]*unit:q.id===trailerVehicles[0]?10:buildingWidth(q,desired,r,unit);
   const a=Math.max(2,Math.min(scaled,2*ex/(Math.abs(c)+r*Math.abs(s)),2*ey/(Math.abs(s)+r*Math.abs(c))));
   return {...q,source:q,at,x,y,a,b:a*r};
  }
  // One physical bay, two possible inspection diagrams. Reserve the larger
  // footprint once, including for label placement, on every map rotation.
  const artRows=rows.filter(q=>q.id!==trailerVehicles[1]).map(footprint),paired=faces.map(footprint),surfaces=artRows.concat(paired);
  // On dense sheets keep the geographic point untouched. Optimise ONLY
  // the visual offset in paper units, then reuse it for drawing and hit tests.
  const compact=new Set(['sedan','truck','tractor','bus','tent','rescue','snow','bivouac','heli','plane']);
  const pinned=q=>!!forecourt[q.id]||q.cut||q.embedded||q.staticOnly||k===5&&q.type==='tractor';
  const rank=q=>pinned(q)?0:q.optional?6:principal[q.id]?1:compact.has(q.type)?5:q.type==='hatch'?4:2;
  const nodes=surfaces.map(p=>{
   const loose=compact.has(p.type)||p.optional;
   const range=pinned(p)?0:loose?Math.min(11,Math.max(6,p.a*1.24)):principal[p.id]?Math.min(5,p.a*.18):Math.min(6,p.a*.43);
   return {p,x:p.x,y:p.y,range};
  });
  // A car belongs on the surviving deck. The footprint of the drawn bridge
  // is a hit area, not an obstacle for that car. Keep other conflicts intact.
  const onDeck=(p,q)=>k===6&&((p.id==='m6-9003'&&q.id==='l386')||(q.id==='m6-9003'&&p.id==='l386'));
  const neighbours=nodes.map(({p,x,y,range},i)=>nodes.filter(({p:q,x:u,y:v,range:d},j)=>i!==j&&!onDeck(p,q)&&Math.abs(u-x)<(p.a+q.a)*.55+d+range&&Math.abs(v-y)<(p.b+q.b)*.55+d+range));
  const order=nodes.map((n,i)=>i).sort((a,b)=>rank(nodes[a].p)-rank(nodes[b].p)||nodes[b].p.a-nodes[a].p.a||a-b);
  for(const round of [0,1,2,3,4]){
   for(const i of order){
    const {p,x,y,range}=nodes[i],near=neighbours[i];
    if(!range||!near.length)continue;
    const {a,b}=p;
    const stiffness=rank(p)===1?.26:rank(p)>=5?.24:.35;
    let best=-1e9,choice;
    for(let f=0;f<=8;f++){
     const n=f?24:1,d=f*.125*range;
     for(let j=0;j<n;j++){
      const u=x+d*Math.cos(2*Math.PI*j/n),v=y+d*Math.sin(2*Math.PI*j/n);
      const limitX=(W-2*Math.abs(u*c+v*s))/(Math.abs(c)*a+Math.abs(s)*b);
      const limitY=(H-2*Math.abs(v*c-u*s))/(Math.abs(s)*a+Math.abs(c)*b);
      if(limitX<.99999||limitY<.99999)continue;
      let loss=0,worst=0;
      for(const {p:q} of near){
       const ratio=Math.max(1.95*Math.abs(q.x-u)/(a+q.a),1.95*Math.abs(q.y-v)/(b+q.b));
       const impact=Math.max(0,1-ratio);
       const pressure=impact*(pinned(q)?1.8:1);
       worst=Math.max(worst,pressure);loss+=pressure*pressure;
      }
      const score=-worst-.39*loss-stiffness*(d/range)**2;
      if(score>best){best=score;choice={u,v}}
     }
     if(best>=-stiffness*((f+1)*.125)**2)break;
    }
    if(choice){
     const {u,v}=choice;p.x=u;p.y=v;
     p.at={...p.at,x:mx+(c*u+s*v)/unit,y:my+(c*v-s*u)/unit};
    }
   }
  }
  // Fit a crowded group once, using the original drawing sizes.
  // Never shrink a neighbour a second time because of insertion order.
  const factors=surfaces.map(()=>1),groups=surfaces.map((_,i)=>i);
  function root(i){while(groups[i]!==i)i=groups[i];return i}
  function tight(p,q){
   return Math.max(1.95*Math.abs(q.x-p.x)/(p.a+q.a),1.95*Math.abs(q.y-p.y)/(p.b+q.b));
  }
  for(let i=0;i<surfaces.length;i++){
   const p=surfaces[i];
   for(let j=0;j<i;j++){
    const q=surfaces[j];if(onDeck(p,q))continue;
    const ratio=tight(p,q);
    if(ratio>=1)continue;
    if(ratio<=0)throw Error('Coincident drawings '+k+'/'+p.id+'/'+q.id);
    if(p.type===q.type&&!p.cut&&!p.embedded&&ratio>.34)groups[root(i)]=root(j);
    const rigid=t=>t.cut||t.embedded||principal[t.id];
    const priority=rigid(p)&&!rigid(q)?1:rigid(q)&&!rigid(p)?-1:0;
    const fav=priority>0?p:q,other=priority>0?q:p;
    const fa=priority?Math.min(1,ratio*1.15):ratio;
    const fb=priority?Math.max((1.95*Math.abs(q.x-p.x)-fa*fav.a)/other.a,(1.95*Math.abs(q.y-p.y)-fa*fav.b)/other.b):ratio;
    const pair=fb<ratio*.64?[ratio,ratio]:priority>0?[fa,fb]:[fb,fa];
    factors[i]=Math.min(factors[i],pair[0]);factors[j]=Math.min(factors[j],pair[1]);
   }
  }
  factors.forEach((v,i)=>{const j=root(i);factors[j]=Math.min(factors[j],v)});
  surfaces.forEach((p,i)=>{const f=factors[root(i)];p.a*=f;p.b*=f});
  const fixed=paired.concat(decks);
  if(isTrack(k)){
   const island=annaGrid[k];
   for(const x of [...island.points,...island.exits]){
    if(index.has(x.key))continue;
    const at=get(x.key),a=unit*(x.to?92:136);
    fixed.push({...project(at),a,b:a,at,id:x.key});
   }
  }
  const extra=k===3?lakeExtraNames.map(id=>{
   const p=get(id);return [Number(id.slice(1)),p.x-X,p.y-Y,...p.name];
  }):regionalLayout(k).extra;
  const core=k===3?lakeType:regionalLayout(k).rows;
  const result={k,unit,mx,my,W,H,c,s,project,artRows,fixed,index};
  const register=plateReview[k],secondary=extra.filter(([id])=>!register.hide.includes('l'+id));
  for(const [i,[u,v,ru,en,es]] of register.add.entries()){
   const water=/river|lake|creek|pond|bay|cove|inlet|falls/i.test(en)&&!/(bridge|road|camp|trail|cave)/i.test(en);
   secondary.push([-(100*k+i+1),u,v,ru,lang===2?es:en,water]);
  }
  if(k===3){
   // The lake is a waterbody, typeset with the other main names.
   const i=secondary.findIndex(q=>q[0]===-302);
   if(i>=0){result.text=sheetLettering(result,core.concat(secondary.splice(i,1)),secondary)}
  }
  if(!result.text)result.text=sheetLettering(result,core,secondary);
  result.exits=regionalExitPlan(result);
  if(plans.size>=42)plans.delete(plans.keys().next().value);
  plans.set(key,result);return result;
 }
 const face='px Georgia, "Liberation Serif", "Times New Roman", serif';
 function visible(p){
  if(paperView&&!paperView.fitted){
   const {c,s,scale}=paperView,dx=p.x-w/2,dy=p.y-h/2,C=Math.abs(c),S=Math.abs(s);
   return (2*Math.abs(c*dx-s*dy)-C*p.a-S*p.b)*scale<=w+2*overscan&&
          (2*Math.abs(s*dx+c*dy)-S*p.a-C*p.b)*scale<=h+2*overscan;
  }
  return p.x+p.a/2>=-overscan&&p.y+p.b/2>=-overscan&&p.x-p.a/2<=w+overscan&&p.y-p.b/2<=h+overscan;
 }
 function focus(p,ink='#ffc075',heavy=true){
  const a=p.a/2+2,b=p.b/2+2,l=Math.min(9,a*.52,b*.52);
  ctx.save();ctx.translate(p.x,p.y);ctx.beginPath();
  for(const u of [-1,1])for(const v of [-1,1]){
   ctx.moveTo(u*(a-l),v*b);ctx.lineTo(u*a,v*b);ctx.lineTo(u*a,v*(b-l));
  }
  ctx.strokeStyle='#071d28';ctx.lineWidth=heavy?4:2.8;ctx.stroke();
  ctx.strokeStyle=ink;ctx.lineWidth=heavy?2.1:1.55;ctx.stroke();ctx.restore();
 }
 // A caption has one measured block and one permanent baseline. Cache the
 // actual ink too, so font hinting cannot change spacing during pan or zoom.
 const lettering=new Map();
 let letterPixels=0;
 function printTile(q,ratio){
  const key=q.exit?[q.exit,q.a,q.b,q.bearing].join('|'):q.form;
  const old=lettering.get(key);
  
  if(old&&old.day===day&&old.ratio>=ratio)return old.tile;
  if(old){letterPixels-=old.area;lettering.delete(key)}
  const a=q.exit?q.a:q.form.a,b=q.exit?q.b:q.form.b;
  const tile=surface(a*ratio,b*ratio),g=tile.getContext('2d');
  g.translate(tile.width/2,tile.height/2);g.scale(ratio,ratio);
  g.lineJoin='round';g.textAlign='center';
  if(q.exit){
   g.beginPath();g.roundRect(.5-a/2,.5-b/2,a-1,b-1,3.3);
   g.fillStyle='#eca562';g.fill();g.lineWidth=.85;g.strokeStyle='#ffdab3';g.stroke();
   g.font='700 10.5px Inter,sans-serif';g.textBaseline='middle';g.fillStyle='#172a30';
   g.save();g.translate(a===b?0:8.6-a/2,0);g.rotate(q.bearing*Math.PI/180);
   g.lineCap='round';g.lineJoin='round';g.lineWidth=1.58;g.strokeStyle='#142a30';
   g.stroke(new Path2D('M0 4V-4 M-3.5 -.5L0 -4 3.5 -.5'));g.restore();
   if(a>b)g.fillText(q.exit,5.2,.7,a-19);
  }else{
   const {form,size,water}=q;
   g.textBaseline='alphabetic';g.direction=form.direction;
   g.font='italic 700 '+size+face;g.lineWidth=Math.max(3.1,size*.26);
   g.strokeStyle=day?'#f2f4dff5':'#0a222af5';
   g.fillStyle=day?(water?'#12485d':'#19342e'):(water?'#c5eff5':'#fff1d2');
   form.lines.forEach((text,i)=>{
    const [u,v]=form.offsets[i];g.strokeText(text,u,v);g.fillText(text,u,v);
   });
  }
  const area=tile.width*tile.height;
  while(lettering.size&&letterPixels+area>3200000){
   const first=lettering.keys().next().value;
   letterPixels-=lettering.get(first).area;lettering.delete(first);
  }
  lettering.set(key,{tile,area,day,ratio});letterPixels+=area;
  return tile;
 }
 // Rolling stock is painted in the terrain pass. Its clickable footprint
 // must follow the actual carriage, independent of caption collision fitting.
 const carriageGroups={
  26:[null,'m26-9200','m26-9200','m26-9202','m26-9202','m26-9203'],
  28:['l770','l770','m28-9200','m28-9200',null,'m28-9201','m28-9202','m28-9203','m28-9204','m28-9204',null]
 };
 function addCarriageHits(k){
  const ids=carriageGroups[k];if(!ids)return;
  const {frame:[,,sx,sy],consists}=islandSurveys[k],[X,Y]=A.boxes[k];
  for(let i=0;i<ids.length;i++){
   if(!ids[i])continue;
   const [u,v,a,l]=consists[i],[x,y]=screen(X+sx*u,Y+sy*v);
   const [c,s]=rotate(Math.cos(a),Math.sin(a));
   hits.push([x,y,z*(l*sx/2+.5),z*5.2,get(ids[i]),'paper',c,s]);
  }
 }
 function draw(){
  const layout=plan(region),[mx,my]=screen(layout.mx,layout.my),zoom=z/layout.unit;
  const project=q=>({...q,x:mx+q.x*zoom,y:my+q.y*zoom,a:q.a*zoom,b:q.b*zoom});
  const panel=[],printed=[],bound=new Map(),plates=[],targets=[];
  const o=get(selected),chosen=o?.k===region?layout.index.get(o.legendSource||o.id):null;
  if(o?.k===region&&o.fieldRadius>1){
   const [x,y]=screen(o.x,o.y),g=topography.regionGrid(region);
   const p=topography.space(g,o.x-g.X,o.y-g.Y)?.p;
   if(p){
    const r=o.fieldRadius*p[1]*z;
    ctx.save();ctx.setLineDash([6,4]);circle(x,y,r,'#ffd9a22b','#142731',3);
    circle(x,y,r,null,'#ffdea6',1.45);ctx.restore();
   }
  }
  const exits=allPinsShown()||active.has(1000);
  const pins=mapItems(),matches=new Set(pins.map(p=>layout.index.get(p.legendSource||p.id)).filter(Boolean));
  if(region===3&&pins.some(p=>p.sheetSite==='l195'))for(const q of layout.artRows)if(q.type==='cottage')matches.add(q.source);
  function reserve(q,tag,target){
   if(tag==='ink'||tag==='exit'){
    const height=zoom*(q.exit?10.5:q.size);
    if(height>16){
     // Keep the label centre on the registered paper. Only cap its footprint.
     const extra=height-16,factor=(16+extra/(1+extra/10))/height;
     q={...q,a:q.a*factor,b:q.b*factor,original:q};
    }
   }
   const r=project(q);
   if(!visible(r))return;
   const {x,y,a,b}=r;
   occupied.push([x,y,a,b,tag]);
   if(target)targets.push([x,y,a/2,b/2,target,'paper']);
   if(!q.embedded&&!q.cut)plates.push(q);
   return r;
  }
  for(const p of byRegion[region]){
   if(p.rank!==3||!p.show||layout.index.has(p.id))continue;
   const [x,y]=screen(p.x,p.y);
   if(x>=-overscan&&y>=-overscan&&x<w+overscan&&y<h+overscan)hits.push([x,y,9,9,p]);
  }
  for(const q of layout.fixed){
   if(q.staticOnly)plates.push(q);
   else if(q.cut)reserve(q,'roof',q.target);
   else reserve({...q,embedded:true},'roof',q.at);
  }
  for(const q of layout.artRows){
   if(q.optional&&!matches.has(q.source)&&chosen!==q.source)continue;
   if(q.id===trailerVehicles[0]){
    const face=chosen?.id===trailerVehicles[1]?chosen:q.source;
    const a=face===q.source?q.a*.81:q.a;
    const r=reserve({...q,...face,source:face,at:q.at,a,b:a*face.img.height/face.img.width},'roof',face.target);
    if(r){panel.push(r);bound.set(face,r)}
    continue;
   }
   const r=reserve(q,'roof',get(portalKey(q.target))||q.target);
   if(r){panel.push(r);bound.set(r.source,r)}
  }
  for(const q of layout.text){
   const id=q.id<0?plateReview[region].links[-q.id-100*region-1]:region===6&&q.id===390?389:q.id;
   const r=reserve(q,'ink',id?get('l'+id):null);
   if(r)printed.push(r);
  }
  if(exits)for(const q of layout.exits)if(!hideDone||!run().done.includes(q.at.id))reserve(q,'exit',q.at);
  if(region===3){lakePanel=panel;if(!overscan){lakeDrawn=panel;lakePrinted=printed}}
  else{regionalPanel=panel;if(!overscan){regionalDrawn=panel;regionalObjectDrawn=panel.filter(q=>q.detail);regionalPrinted=printed}}
  if(!spoilerFree()||isCustom(o))drawNotes(panel,printed);
  // Markers are a separate layer. Reserve ink first, draw the pins below
  // the plate, then put the roof itself at the top of the hit stack.
  const pointed=drawOverlay(layout,pins,o);
  ctx.save();ctx.translate(mx,my);ctx.scale(zoom,zoom);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const quality=zoom*px>3?6:3;
  for(const q of plates){
   const {x,y,a,b,img}=q;
   if(img&&q.id!=='l398'&&q.id!=='l166'&&q.id!=='l395'&&q.id!=='l394'){
    const office=q.id==='l181';
    ctx.beginPath();ctx.ellipse(x+(office?a*.06:0),y+b*.31,a*(office?.399:.49),b*.173,0,0,Math.PI*2);
    ctx.fillStyle=day?'#1a383b51':'#03172192';ctx.fill();
   }
   ctx.drawImage(img||printTile(q.original||q,quality),x-a/2,y-b/2,a,b);
  }
  ctx.restore();hits.push(...targets);addCarriageHits(region);
  if(active.size)for(const q of matches){
   const r=bound.get(q);
   if(r&&q!==chosen)focus(r,'#89ead0',false);
  }
  if(origin()){
   const at=bound.get(layout.index.get(origin().legendSource||origin().id));
   if(at)focus(at,'#76ffe1');else drawOrigin();
  }
  if(o&&o.k===region&&!isCustom(o)){
   const shared=region===3&&(o.id==='l195'||o.sheetSite==='l195');
   const group=shared||region===3&&['l188','l189','l197'].includes(o.id);
   const onPaper=bound.get(chosen)||pointed||printed.find(q=>'l'+q.id===o.id);
   if(group){
    for(const q of panel)if(shared?q.type==='cottage':o.id==='l188'?q.type==='ice':q.target===o)focus(q);
   }else if(onPaper)focus(onPaper);
   else if(!chosen){
    const [x,y]=screen(o.x,o.y);
    if(o.j&&!o.legendSource&&!insideSite(o)&&pinAllowed(o.j)&&fits(x,y,34,34))drawPin(x,y,[o],null,done());
    if(fits(x,y,30,30))focus({x,y,a:30,b:30});
   }
  }
 }
 function insideSite(p){
  if(p.j===69&&(p.anchor==='l782'||p.anchor==='l789'))return false;
  return p.entrySite||p.drawingSite||p.fixtureSite||p.anchor||transitRoot(p)||
    (p.sheetSite&&siteFor(get(p.sheetSite)));
 }
 function drawOverlay(layout,pins,selectedPoint){
  if(spoilerFree())return;
  const small=z<fit*2.15,progress=done(),size=small?27:33;
  const C=Math.abs(layout.c),S=Math.abs(layout.s),[X,Y,W,H]=A.boxes[region];
  const within=(x,y,a,b)=>{
   const [u,v]=pointAt(x,y);
   return 2*z*Math.min(u-X,X+W-u)>=a*C+b*S+4&&2*z*mapAspect(region)*Math.min(v-Y,Y+H-v)>=a*S+b*C+4;
  };
  const cells=[],rest=[];
  for(const p of pins){
   // A registered entrance, interior record or fixture never enters a
   // loose cluster, including when its building is outside the viewport.
   if(p.legendSource||layout.index.has(p.id)||insideSite(p))continue;
   const [x,y]=screen(p.x,p.y);
   if(visible({x,y,a:76,b:76}))rest.push({x,y,p});
  }
  // Prefer a real unobscured point as each cluster centre. Combine records
  // hidden behind text with nearby clusters instead of moving a label.
  const overlaps=(x,y,n)=>!fits(x,y,n,n);
  const loose=[];
  rest.sort((a,b)=>Number(b.p===selectedPoint)-Number(a.p===selectedPoint));
  for(const {p,x,y} of rest){
   if(!within(x,y,size,size)||overlaps(x,y,size)){loose.push({x,y,p});continue}
   cells.push({x,y,pack:[p],a:size,b:size});
   occupied.push([x,y,size,size,'pin']);
  }
  for(const {p,x,y} of loose){
   let best=Infinity,cell;
   for(const q of cells){
    const d=(q.x-x)**2+(q.y-y)**2;
    if(d<best){best=d;cell=q}
   }
   if(best<(size*1.52)**2){cell.pack.push(p);continue}
   // A compact count beside obstructing ink is not a new location.
   // Isolated items keep their original coordinates in the card.
   const n=19;
   let found=false;
   for(let r=0;r<=60&&!found;r+=6){
    const count=r?16:1;
    for(let i=0;i<count;i++){
     const u=x+Math.sin(i*Math.PI/8)*r,v=y-Math.cos(i*Math.PI/8)*r;
     if(!within(u,v,n,n)||overlaps(u,v,n))continue;
     cells.push({x:u,y:v,pack:[p],a:n,b:n,compact:true,offset:r});
     occupied.push([u,v,n,n,'pin']);found=true;break;
    }
   }
   if(!found&&cell)cell.pack.push(p);
  }
  let pointed;
  for(const q of cells){
   const {x,y,pack,compact}=q,p=pack[0];
   if(pack.includes(selectedPoint))pointed=q;
   if(compact&&pack.length===1){
    const size=18;
    ctx.drawImage(signStamp(p.j,p.sign),x-size/2,y-size/2,size,size);
    hits.push([x,y,9,9,p]);
   }else if(compact){
    const n=pack.length;
    box(x-9,y-9,18,18,4,'#102937',pinColor(p.j));
    font(10);words(String(n),x,y+.5,'#fff5dc');
    hits.push([x,y,9,9,{pack}]);
   }else{
    const palette=pack.some(t=>t.j!==p.j||t.sign!==p.sign)?[...new Set(pack.map(t=>pinColor(t.j)))]:null;
    drawPin(x,y,pack,palette,progress,small);
   }
  }
  return pointed;
 }
 return {draw:()=>placeInk(draw),plan,cuts,sheet,sidebar,directory,vehicleLabel,listRows,placeIcon,legendIcon,signArt,thumbnail,stamp};
})();
let expandedSheet=null,vehicleSheet=null,pausedPins=null;
function legendTools(){
 const button=(a,text,on)=>btn(a,null,text,on?'active':'','aria-pressed="'+on+'"');
 return title(t('Легенда','Legend'),'<div class="segments inkSwitch">'+
  button('all',t('Все','All'),allPinsShown()&&!hideDone)+button('none',t('Ничего','None'),spoilerFree())+'</div>');
}
function setOverlay(which){
 if($('dialog').open)$('dialog').close();
 if(which==='all'){pausedPins=null;showAllPins()}
 else if(which==='none'){
  pausedPins=null;setPinTopic(null);pinsHidden=true;
 }else if(!spoilerFree()){
  pausedPins={region,topic:pinTopic,ids:[...active],all:allPinsShown()};
  setPinTopic(null);pinsHidden=true;
 }else if(pausedPins&&pausedPins.region===region){
  const prev=pausedPins;pausedPins=null;
  if(prev.all){revealedRegion=region;pinsHidden=false}
  else if(prev.topic)setPinTopic(prev.topic);
  else active=new Set(prev.ids.filter(pinAllowed));
 }else showAllPins();
 if(spoilerFree()){
  originPin=null;placing=false;
  if(page==='results'){page='map';resultPage=0;closePopup();render();return}
 }
 filterChanged();
}

