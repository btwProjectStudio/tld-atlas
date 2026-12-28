
'use strict';
// A separate explanatory plan for each documented room/zone.
// Coordinates are normalized for legibility, not measurements of the game.
const floorGuides={};
function floorGuide(ids,zone,bounds,partitions,props,stairs=''){
 for(const n of ids){
  const key=n+'.'+zone;
  floorGuides[key]={bounds,partitions,stairs,points:props.split(' ').map(item=>{
   const [id,x,y,angle=0]=item.split(',');
   return {id:isNaN(+id)?id:+id,x:+x,y:+y,angle:+angle};
  })};
 }
}
const square='M141 198H22V19H318V198H180',loft='M25 181V23H317V181H63',hut='M125 182H56V28H283V182H165';
const upstairs='M34 136h60v48H34Z M44 136v48m10 0v-48m10 0v48m10 0v-48m10 0v48';
floorGuide([181],'lower','M142 198H22V19H318V121M318 157V198H180','M99 18V83H67M99 111V132M124 90H243V126','counter,182,105 28,174,42 26,283,50',upstairs);
floorGuide([181],'upper',loft,'M98 22V65M98 101V135H176V23 M179 126H219','25,279,128 26,207,54 chest,131,157 locker,280,52 table,217,156',upstairs);
floorGuide([192,196],'main',hut,'M208 31V68 M201 94H279','28,110,51 shelves,168,51 29,242,58 26,93,135 25,239,139,90');
floorGuide([22],'main','M139 178H67L41 40H295L267 178H175','M190 41V78M189 105V175','26,93,77 shelves,233,62');
floorGuide([22],'yard','M44 195V27H270V163H223','M49 32H179V130H49 M92 140H178','28,231,96,90 26,185,173');
floorGuide([288],'main',hut,'M57 99H106M215 174V126','28,135,51 26,90,144 25,239,68,90');
floorGuide([174],'main','M154 189H83V33H259V189H192','M85 116H122','25,124,69,90 26,219,147');
floorGuide([398],'main','M128 178L80 130V75L135 21H210L260 75V130L212 178H166','M151 62H192V118H151Z','board,181,41 25,116,112,90 26,223,105');
floorGuide([118],'office',square,'M106 20V58M106 91V198M216 20V76H251M287 76H318','table,63,131 counter,185,116 shelves,164,43');
floorGuide([118],'vault','M151 163H79V43H257V163H190','M94 74H241 M105 78V145 M229 78V145','locker,127,99 locker,208,99');
floorGuide([130],'store',square,'M235 20V81H273M271 116H160V162','counter,224,142 shelves,144,43');
floorGuide([372],'store',square,'M144 29V93H245 M50 111H95M60 146H110','shelves,78,55 counter,239,119');
floorGuide([372],'garage',square,'M97 19V73M97 111V193 M130 90H264V144H130Z','25,59,76,90 28,199,45 26,283,164');
floorGuide([119],'lower',square,'M120 18V66H76M120 96V124M238 21V114H202M238 146V198','26,280,52 table,178,87',upstairs);
floorGuide([119],'upper',loft,'M130 23V74M130 104V180M130 115H204M236 115H316 M237 23V85','25,175,65,90 chest,273,143',upstairs);
floorGuide([126],'yard','M23 118V23H314V184H257','M27 27H138V113H27 M241 183V95H312','28,272,129,90');
floorGuide([324,329],'lower',square,'M110 19V66H69M110 91V120H170M214 120H263 M241 19V79 M176 20V48','26,280,52 table,154,83 counter,73,55',upstairs);
floorGuide([324,329],'upper',loft,'M115 23V58M115 94V181 M208 23V86H163 M208 86H259M292 86H317 M208 125V181','25,158,51,90 chest,263,116',upstairs);
floorGuide([324,329,325,93],'cellar',square,'M100 18V69M100 98V198M185 55V156','28,253,47 shelves,53,75,90 locker,285,150',upstairs);
floorGuide([93],'lower',square,'M107 20V88H58M180 63V137M214 137H317','26,110,117 table,243,92',upstairs);
floorGuide([93],'upper',loft,'M123 22V83M123 119V183M126 84H203M245 84H315','25,165,52 chest,269,137',upstairs);
floorGuide([96],'shop','M149 192H21V25H319V192H207','M23 116H104 M138 64H226V130H138Z M254 24V81','28,90,48 79,284,140');
floorGuide([394],'deck','M287 108V171H36V42H287V78','','25,76.3111,64.8000 steps,90.6667,146.0945 floor,178.3111,112.3200 galley,244.4222,65.1927');
floorGuide([394],'hold','M201 31H65Q20 31 20 106Q20 183 65 183H206Q272 180 323 106Q272 31 247 31','','79,96.3333,69.5127 steps,90.6667,146.0945 floor,184.3556,118.9964 breach,227.4222,52.6255 shelves,247.8222,110.3564');
floorGuide([394],'weatherdeck','M58 31H201Q267 31 323 106Q267 183 201 183H58Q20 183 20 106Q20 31 58 31Z','','wheelhouse,81.9778,95.8255 shipMast,194.9333,91.8982 harpoon,275.7778,107.2145');
floorGuide([71],'hangar',square,'M110 20V79H49M273 73V164 M134 70H206V156H134Z','28,82,45');
floorGuide([71,73],'cellar',square,'M121 23V135 M170 84H265V179','79,271,50',upstairs);
floorGuide([71],'upper',loft,'M141 23V77 M140 115V181 M161 103H312','shelves,225,47',upstairs);
floorGuide([68],'site','M146 182H93L47 143V65L94 25H246L292 65V143L247 182H184','M98 74L142 52H187L242 74','shelves,89,116,90 table,223,113');
floorGuide([229],'shop',square,'M119 19V81H72 M162 99H236V136H162Z','80,73,49 81,166,45 28,261,48 26,283,163 locker,66,139,90');
floorGuide([229],'lounge',hut,'M57 94H99 M231 31V82','table,176,112');
floorGuide([344],'hall',square,'M99 20V57M99 96V197 M225 20V109H266 M226 146V198','25,63,108,90');
floorGuide([344],'kitchen',hut,'M62 88H136 M181 141H273','26,100,54 counter,213,81');
floorGuide([344],'office',hut,'M56 128H135V180','table,207,74');
floorGuide([292],'mine','M139 191L54 179L27 98L82 39L147 19L231 30L314 94L291 161L245 191H182','M117 66L151 97L141 138 M229 35L215 70','28,218,122 25,78,118,90 26,155,52');
floorGuide([110],'forge','M146 185H49V28H286V178H213','M65 94H153 M188 34V104','79,238,79');
floorGuide([110],'upper',loft,'M128 22V128 M125 129H228','25,229,71',upstairs);
floorGuide([115],'main','M112 149H32V59H306V149H148','M177 59V108','28,244,84');
floorGuide([7,13,23,56,231,298,399,402,410,632],'main',hut,'M183 29V81 M177 139V182','25,233,70,90 26,91,61 29,228,147 chest,229,136 shelves,94,105 table,136,127');
floorGuide([404],'upper',loft,'M121 24V72 M124 112V183 M235 22V88','28,177,47 26,273,60 25,258,130',upstairs);
floorGuide([405],'site',square,'M94 18V105 M135 53H215V119H135Z','26,270,57');
floorGuide([126],'kitchen',square,'M113 20V76M113 116V197M207 116H319 M225 20V80','26,278,52 counter,62,47 table,169,74');
floorGuide([126],'cabin',hut,'M136 29V106H176M212 106H283','25,217,62 chest,92,139');
floorGuide([165,166],'entrance',square,'M104 20V64M104 96V198 M182 19V94H229M265 94H318 M228 136V198','29,275,52 locker,69,87 table,155,122',upstairs);
floorGuide([165,166],'machine','M139 197H22V19H316V197H188','M22 98H84 M121 98H316 M102 123H235V174H102Z M226 19V65','26,276,51 turbine,167,147',upstairs);
floorGuide([165,166],'bench',hut,'M58 103H106 M171 104H281','28,138,52 shelves,250,138,90');
floorGuide([166],'spillway','M77 198H23V19H319V198H260','M106 20V110H235V146 M106 149V198 M237 19V69 M33 125H72','door,69,163 window,279,163');
// Carter Hydro Dam, Survival mode. Directions are relative to the player.
for(const n of [165,166]){
 floorGuides[n+'.entrance'].tip=[
  'Во время сияния провода на полу в коридоре к машинному залу могут оказаться под напряжением. Переждите сияние вдали от проводов.',
  'During an aurora, wires on the floor of the corridor to the turbine hall can become live. Wait out the aurora away from the wires.'
 ];
 floorGuides[n+'.machine'].tip=[
  'В дальнем конце машинного зала пройдите через дверь в нижнюю часть ГЭС и спуститесь по лестнице. В первой комнате слева найдите дверь к Извилистой реке. Она открывается только изнутри.',
  'The door at the far end of the turbine hall leads to the Lower Dam. Go downstairs. The Winding River exit in the first room on the left opens only from inside.'
 ];
}
floorGuides['166.spillway'].tip=[
 'Снаружи встаньте лицом к запертой двери и поверните направо. Через пролом в ограде выйдите на узкий уступ. На другом конце поднимитесь по лестнице к разбитому окну. Через него можно только войти.',
 'Outside, face the locked door and turn right. Go through the gap in the fence and cross the narrow ledge. At the far end, climb the stairs to the broken window. The window is an entrance only.'
];
floorGuide([168],'site','M72 96H21V25H291V96H114 M206 192H51V124H319V192H245','M159 26V56 M148 191V156','locker,247,60 table,107,153');
floorGuide([116],'main','M147 196H66V52H133V21H207V52H274V196H193','M81 86H148M193 86H260 M81 111H148M193 111H260 M81 136H148M193 136H260','25,108,168');
floorGuide([617],'shop',square,'M117 20V71 M117 105V196 M207 119H317 M207 84V19','28,68,48 26,280,158 25,267,59');
floorGuide([390],'site',square,'M118 20V77H23 M201 85H280 M200 116V196 M247 20V85','locker,278,143',upstairs);
floorGuide([390],'upper',loft,'M124 23V65M124 98V182 M226 23V121H182 M226 121H315','shelves,284,64,90',upstairs);
floorGuide([390],'lower',square,'M102 20V84 M102 122V198 M191 61H260V141H191Z','chest,134,144',upstairs);
floorGuide([308],'main',hut,'M142 30V98M174 98H283','26,237,62');
floorGuide([353],'main','M154 189H83V33H259V189H192','M85 116H122','25,124,69,90 26,219,147');
floorGuide([628],'main','M141 189L70 154V60L141 22H198L271 60V154L198 189H176','M116 95H164 M164 95V139','25,105,114,90 26,231,123 table,181,54');
const overhead={
 turbine:'M-24-17H24V17H-24ZM-14 0A14 14 0 1 1 14 0A14 14 0 1 1-14 0M-14 0H14 M0-14V14',
 door:'M-18 15V-16H-13V15ZM-13 15Q16 15 16-16H-13',
 window:'M-20-8H20V8H-20ZM-20 0H20M0-8V8',
 25:'M-24-14H24V14H-24ZM-13-14V14M-21-9H-16V9H-21Z M13-13V13',
 26:'M-16-15H16V15H-16ZM-9-5a4 4 0 1 1 8 0a4 4 0 1 1-8 0M3 5a4 4 0 1 1 8 0a4 4 0 1 1-8 0M10-11h4M-16 9H16',
 28:'M-27-12H27V12H-27ZM-21-6H-5V3H-21ZM12-12V12M17 3H22M17-4H22',
 29:'M-13-13H13V13H-13ZM-10 10H10M-4 0a4 4 0 1 1 8 0a4 4 0 1 1-8 0',
 79:'M-18-14H18V14H-18ZM-12-8H12V8H-12Z M-17 0H-12M12 0H17',
 counter:'M-29-12H29V12H-29ZM-19-12V12M19-12V12',
 shelves:'M-29-10H29V10H-29ZM-15-10V10M0-10V10M15-10V10',
 table:'M-22-12H22V12H-22ZM-6 15H6V20H-6Z',
 locker:'M-15-13H15V13H-15ZM-10-8H10V8H-10Z',
 chest:'M-17-12H17V12H-17ZM-17-12L17 12M-17 12L17-12',
 board:'M-24-7H24V7H-24ZM-9-7V7 M9-7V7',
 80:'M-24-12H24V12H-24ZM-15-10V10M-3-7H16V7H-3Z',81:'M-24-14H24V14H-24ZM-10-8H10V8H-10ZM17 0H24'
};
const samplePlans={};
const guideOf=(p,zone)=>floorGuides[p.id.slice(1)+'.'+zone.key]||samplePlans[p.id];
function floorDrawing(p,zone,active,ids,checked=[]){
 const plan=guideOf(p,zone);
 if(!plan)return '';
 const places=plan.points.filter(q=>ids.includes(q.id));
 if(!places.length)return '';
 return `<figure class="floor"><div class="split"><b>${t('Вид сверху','Top view')}</b><small>${localized(zones[zone.key])}</small></div>
 ${plan.kind?`<div class="planScope">${localized(plan.kind)}</div>`:''}
 ${plan.tip?note(localized(plan.tip)):''}
 <div class="plan"><svg viewBox="0 0 340 216" preserveAspectRatio="none" aria-hidden="true">
 <defs><pattern id="boards" width="56" height="13" patternUnits="userSpaceOnUse"><rect width="56" height="13" fill="#263e48"/><path d="M56 0H0V13M27 0V6" fill="none" stroke="#688790" stroke-width=".6" opacity=".54"/></pattern></defs>
 <path d="${plan.bounds}" stroke="#09171f" stroke-width="12" stroke-linejoin="round" fill="url(#boards)"/>
 <path d="${plan.bounds}" stroke="#bed4d3" stroke-width="5.5" stroke-linejoin="round" fill="none"/>
 <path d="${plan.partitions}" stroke="#9cb1b8" stroke-width="4" fill="none"/>
 ${plan.detail?`<path d="${plan.detail}" stroke="#96bec2" stroke-width="1.5" fill="none"/>`:''}
 ${plan.stairs?`<path d="${plan.stairs}" fill="#142833" stroke="#8bacb1" stroke-width="1.5"/><path d="M40 157H88M77 150L89 157L77 164" stroke="#bce0e0" fill="none" stroke-width="1.5"/>`:''}
 ${places.map(({id,x,y,angle=0})=>`<path data-part="${ids.indexOf(id)}" transform="translate(${x},${y}) rotate(${angle})" d="${overhead[id]}" stroke="${id===active?'#85ffde':'#f3c27b'}" fill="${id===active?'#287562':'#7b5736'}" stroke-linejoin="round" stroke-width="2"/>`).join('')}</svg>
 ${places.map(({id,x,y})=>btn('fixture:'+ids.indexOf(id),null,String(ids.indexOf(id)+1),'node'+(id===active?' here':'')+(checked[ids.indexOf(id)]?' visitedStop':''),`aria-label="${localized(inspection[id])}" title="${localized(inspection[id])}" aria-pressed="${id===active}" style="left:${x/3.4}%;top:${y/2.16}%"`)).join('')}</div>
 <figcaption><button type="button" class="link planZoom" data-a="expandPlan"><span>${t('Увеличить','Enlarge')}</span><span>${t('Свернуть','Collapse')}</span></button>${t('Нажмите номер · схема без масштаба','Select a number · not to scale')}</figcaption></figure>`;
}


