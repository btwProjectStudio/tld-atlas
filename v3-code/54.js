
'use strict';
// Mystery Lake. Schematic cutaways for the existing inspection checklists.
// Furniture and entrances illustrate the rooms, not measured coordinates.
// The three trailers share one list. No item locations are generated here.
function campPlate(site,zone,floor){
 const camp=site?.id==='l167'&&zone?.key==='main';
 const office=site?.id==='l181'&&(zone?.key==='lower'||zone?.key==='upper');
 const whaler=site?.id==='l394';
 if(!camp&&!office&&!whaler)return null;
 const upper=zone.key==='upper',doors=[],centres={};
 let entry=null;
 const ink='#0b2028',trim='#d1dfcc',pine='#a8794e',wood='#82573c',edge='#dfb479',
       iron='#537378',pale='#b2cbc1',glass='#81d3d4',deep='#1c3740',linen='#e2d9b8';
 // Every piece is drawn in local coordinates. No external styles or SVG IDs.
 const art=['<g stroke-linecap="round" stroke-linejoin="round" pointer-events="none">'];
 const put=s=>art.push(s);
 const paint=(prop,c)=>prop+'="'+c.slice(0,7)+'"'+(c.length===9?' '+prop+'-opacity="'+(parseInt(c.slice(7),16)/255).toFixed(3)+'"':'');
 const path=(d,c=ink,n=1.6,f='none')=>put('<path d="'+d+'" '+paint('stroke',c)+' stroke-width="'+n+'" '+paint('fill',f)+'/>' );
 const rect=(x,y,w,h,f,c=ink,n=1.7,r=1.5)=>put('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" '+paint('fill',f)+' '+paint('stroke',c)+' stroke-width="'+n+'"/>');
 const dot=(x,y,r,f,c=ink,n=1.4)=>put('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+paint('fill',f)+' '+paint('stroke',c)+' stroke-width="'+n+'"/>');
 const begin=(x,y,a=0,s=1)=>put('<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">');
 const end=()=>put('</g>');
 const shade=(x,y,w,h)=>rect(x+3,y+5,w,h,'#07182080','none',0,3);
 function boards(x,y,w,h,metal=false){
  begin(x,y);
  rect(4,8,w,h,'#04181e90','none',0,4);
  rect(0,0,w,h,metal?'#31535a':'#345455',ink,3);
  const rows=Math.round(h/(metal?14:19));
  const pitch=h/rows;
  let grain='',seams='',moss='';
  for(let i=0;i<rows;i++){
   const top=+(i*pitch).toFixed(2),bot=+((i+1)*pitch).toFixed(2);
   if(i%3===0)rect(0,top,w,bot-top,'#bed2b308','none',0,0);
   if(i)seams+='M0 '+top+'H'+w;
   for(let u=28+(i*79)%159;u<w-5;u+=177){
    seams+='M'+u+' '+top+'V'+bot;
    if(u+25<w)grain+='M'+(u+6)+' '+(top+5)+'h14';
    if(u>65)moss+='M'+(u-51)+' '+(bot-5)+'h32m6 0h6';
   }
  }
  path(seams,'#16313978',1);path(grain,'#0e242749',1.2);path(moss,'#c7e7d923',1.1);
  rect(7,7,w-14,h-14,'none','#0c262952',9,0);
  end();
 }
 function wall(d,out=true){
  path(d,ink,out?16:11);path(d,out?trim:'#9db6a8',out?10:6);
  path(d,out?'#fff5cd85':'#dae4d05c',1.3);
 }
 function post(x,y){
  rect(x-8,y-8,16,16,'#304950',ink,2);
  rect(x-4,y-4,8,8,trim,'none',0,1);
 }
 function pane(x,y,w,a=0){
  begin(x,y,a);
  rect(0,-7,w,14,ink,ink,1,0);
  rect(2,-4,w-4,8,glass,'none',0,0);
  path('M2 -1H'+(w-2),'#d0fff2',1.7);
  for(const u of [0,w/2,w])path('M'+u+' -6v12',deep,3.8);
  path('M9 3l6 -6m1 6 6 -6M'+(w-14)+' 3l6 -6','#d5fced',1.3);
  end();
 }
 function leaf(x,y,len,a=0,outside=false){
  begin(x,y,a);
  if(outside){
   rect(-6,4,len+12,23,'#556763',ink,2);
   path('M-6 15H'+(len+6),ink,1.8);
   path('M-5 22H'+(len+5),pale,1);
   for(const v of [-5,len+5])rect(v-3,3,6,26,wood,ink,1.5);
  }
  put('<path d="M0 -'+len+'A'+len+' '+len+' 0 0 1 '+len+' 0" fill="#dfce9b" fill-opacity=".045" stroke="#efdaaf" stroke-width="1.5" stroke-dasharray="4 4"/>');
  rect(-3,-len,6,len,edge,ink,1.7);
  path('M0 0H'+len,'#e7c68e',2.4);dot(4,8-len,2.4,linen);
  end();
 }
 function rack(x,y,w,h,a=0){
  begin(x,y,a);shade(0,0,w,h);
  rect(0,0,w,h,wood,ink,2);
  rect(4,4,w-8,h-8,pine,'#5e3d2e',1.2);
  const bays=Math.max(2,Math.round(w/36));
  for(let i=1;i<bays;i++)path('M'+(i*w/bays)+' 3V'+(h-3),'#422f29',2.5);
  path('M3 '+(h-4)+'H'+(w-3),edge,2);end();
 }
 function locker(x,y,count=2,a=0){
  begin(x,y,a);shade(0,0,count*33,42);
  for(let i=0;i<count;i++){
   begin(i*33,0);rect(0,0,33,42,iron,ink,2);
   rect(4,4,25,32,'#637f80',deep,1);
   path('M9 9h15M9 13h15M9 17h15M24 24v6',deep,2);
   path('M3 38h26M8 3h18',pale,1.5);
   end();
  }
  end();
 }
 function table(x,y,w,h,a=0){
  begin(x,y,a);shade(0,0,w,h);
  rect(0,0,w,h,pine,ink,2.5,3);
  rect(4,4,w-8,h-8,'#b48455','#755032',1,1);
  for(let r=1;r<4;r++)path('M5 '+h*r/4+'H'+(w-5),'#65432e',1);
  path('M6 4H'+(w-6)+'M12 9h'+w*.29+'m6 0h8M'+(w*.47)+' '+(h-8)+'h'+w*.37,edge,1.3);
  for(const u of [7,w-7])for(const v of [7,h-7])dot(u,v,1.35,'#513629','none',0);
  end();
 }
 function chair(x,y,a=0){
  begin(x,y,a);shade(-16,-15,32,31);
  rect(-16,-16,32,34,wood,ink,2,4);
  rect(-12,-12,24,24,'#ae8057','#68452e',1.3,3);
  path('M-12 0H12','#7f5234',1.4);
  path('M-17 13Q0 21 17 13',ink,7);path('M-17 13Q0 21 17 13',edge,3.4);
  end();
 }
 function rug(x,y,w,h,a=0,light=false){
  begin(x,y,a);
  const tone=light?'#47736f':'#865349',stripe=light?'#9abfab':'#dda16c';
  let fringe='';
  for(let v=3;v<h;v+=5)fringe+='M-4 '+v+'h5M'+(w-1)+' '+v+'h5';
  path(fringe,'#d7c7a6a8',1.6);
  rect(0,0,w,h,tone,'#192e33',1.4);
  rect(5,5,w-10,h-10,'none',stripe,1,0);
  for(const u of [11,w-11]){
   path('M'+u+' 6V'+(h-6),deep,5);
   for(let v=14;v<h-9;v+=12)path('M'+u+' '+(v-4)+'l3 4-3 4-3-4Z',stripe,.8,stripe);
  }
  for(let v=10;v<h-5;v+=6)path('M17 '+v+'H'+(w-17),'#05151829',1);
  end();
 }
 function crate(x,y,a=0){
  begin(x,y,a);shade(0,0,44,44);
  rect(0,0,44,44,wood,ink,2);
  rect(4,4,36,36,'#9b6b46','#4f3627',1);
  path('M15 5V38M28 5V38','#725036',1.5);
  path('M5 5L39 39M5 39L39 5','#5d3d28',6);path('M5 5L39 39M5 39L39 5',edge,3.6);
  end();
 }
 function bunk(x,y,a=0,s=1,blue=false){
  begin(x,y,a,s);
  const cover=blue?'#497489':'#9b5644',fold=blue?'#7197a0':'#c27756';
  shade(0,0,72,148);rect(0,0,72,148,wood,ink,3,3);
  rect(5,6,62,136,'#c3c6aa',ink,1.8,5);
  rect(12,10,48,26,linen,'#766e59',1.5,7);
  path('M15 15q8 -3 19 -1m18 2 4 3M17 31h9','#a29a80',1.4);
  rect(5,41,62,99,cover,ink,1.7,3);
  for(let n=0;n<5;n++)path('M'+(11+12*n)+' 57V136','#202e3559',1.2);
  for(let n=0;n<6;n++)path('M6 '+(66+12*n)+'h60','#e9d7ac29',2);
  path('M5 38L29 37 52 41 67 37V55L47 53 24 55 5 53Z',ink,1.4,fold);
  path('M8 43L30 42 51 46 64 42M8 123H64M8 129H64',linen,1.6);
  for(const u of [0,72])for(const v of [0,148])dot(u,v,4.2,edge,ink,1.8);
  path('M6 144h60M6 4h60',edge,2.8);
  end();
 }
 function stove(x,y,double){
  begin(x,y);
  const w=double?94:80;
  rect(-w/2,-42,w,84,'#375055',ink,1.9,4);
  for(const u of [-w/2+6,w/2-6])for(const v of [-36,36])dot(u,v,1.6,pale,deep,1);
  if(double){
   rect(-37,-28,74,55,deep,ink,3,4);
   rect(-31,26,62,6,iron,ink,1.9);
   for(const u of [-16,16]){
    dot(u,2,14,'#5d7377',ink,2);dot(u,2,9,'#354950',ink,1.4);
    path('M'+(u-4)+' 2h8',pale,1.5);
   }
  }else{
   dot(0,1,29,deep,ink,2.7);dot(0,1,21,iron,ink,2);
   dot(0,1,15,'#354950',ink,1.7);
   path('M-6 1H6',pale,1.8);rect(-12,27,24,6,iron);
  }
  dot(0,-29,10,iron,ink,2);dot(0,-29,6,ink,'#8e9f96',1);
  path('M-15 35H13','#d6985d',2.5);end();
 }
 function stair(){
  // Aligned stairwell on both floors. Its separate stop and floor button
  // occupy opposite ends of the flight.
  begin(113,348);
  rect(-5,-5,166,100,'#112931',ink,3);
  for(let i=0;i<11;i++){
   const x=i*14;
   rect(x,0,14,90,i%2?'#9a7351':'#86664a',ink,1.3,0);
   path('M'+(x+2)+' 2v86','#d4ad78',1.8);
   path('M'+(x+9)+' 9v20m0 7v7m0 14v23','#452f254e',1.4);
  }
  for(const y of [0,90]){
   const landing=upper&&!y,rail='M'+(landing?77:-3)+' '+y+'H158';
   path(rail,ink,10);path(rail,edge,5);
   for(const x of (landing?[77,154]:[0,77,154]))rect(x-5,y-5,10,10,pine,ink,1.8);
  }
  path('M0 6V84',ink,9);path('M0 6V84',edge,4);
  end();
  centres.steps=upper?[234,393]:[146,393];
  doors.push(upper?[146,393,0]:[234,393,1]);
 }
 function officeShell(){
  boards(86,62,728,414);
  wall(upper?'M86 62H814V476H86Z':'M380 476H86V62H814V286M814 366V476H466');
  for(const x of [86,814])for(const y of [62,476])post(x,y);
  for(const x of [140,389,681])pane(x,62,83);
  pane(86,161,87,90);pane(814,140,87,90);
  pane(568,476,97);
  if(!upper){
   entry=[423,481];
  }else pane(371,476,92);
 }
 function ground(){
  officeShell();
  // Service desk, back work area and a separate aisle between the exits.
  wall('M273 70V209H188M273 279V325H91',false);
  rack(103,83,133,33);rack(103,286,136,28);
  locker(102,131,2);
  table(317,85,195,66);
  // Vice fixed to the front of the workbench.
  rect(332,125,32,28,iron,ink,2);
  rect(328,129,40,6,pale);rect(328,140,40,6,pale);
  path('M348 153v11m-10 -2h20',ink,4);path('M338 162h20',pale,1.5);
  rack(532,84,66,34);
  stove(732,131,false);
  chair(454,204,173);
  // L-shaped counter with a filing unit and a short shelf behind it.
  locker(553,171,1);
  table(333,235,284,52);
  table(568,286,49,56);
  path('M335 282H573V340',edge,3);
  path('M343 243h260M609 292v41','#5b3e31',2);
  rect(350,245,40,32,'#354f55',ink,2.1,3);
  rect(355,248,30,9,iron,ink,1);
  for(let i=0;i<4;i++)path('M'+(358+i*7)+' 262v8',pale,2.5);
  rack(718,202,76,31);
  rug(307,318,218,75,-3);
  rug(651,252,117,131,4,true);
  rack(784,392,64,28,90);
  rect(380,431,85,34,'#5e5341',ink,2);
  for(let i=0;i<8;i++)path('M'+(387+i*10)+' 436v24','#b29968',2);
  leaf(380,476,86,0,true);leaf(814,366,80,-90,true);
  stair();
  centres.counter=[475,262];centres[28]=[418,119];
  centres[26]=[692,147];centres.floor=[700,318];
 }
 function upstairs(){
  officeShell();
  wall('M273 71V159M273 251V326H454V70M455 304H549',false);
  // Landing, enclosed room and the shared upper sleeping area.
  rack(107,83,142,31);rack(294,85,139,32);
  table(361,137,68,124);chair(337,205,79);
  rack(293,278,132,31);locker(191,273,2);
  rug(126,149,106,99,-6,true);
  stove(526,133,true);locker(696,86,3);
  bunk(600,85,0,1,true);bunk(714,180,0,1);
  rug(620,256,77,181,-4);
  rack(762,456,111,31,-90);
  // Two crates at the table end of the landing.
  crate(335,399,-5);crate(387,396,4);
  table(450,384,128,66);
  chair(599,397,-83);
  stair();
  centres.chest=[383,419];centres[25]=[635,176];
  centres.table=[514,417];centres.locker=[747,109];centres[26]=[526,189];
 }
 function trailer(x,y,variant){
  begin(x,y);
  boards(0,0,356,167,true);
  wall('M106 167H0V0H356V167H166');
  for(const u of [0,356])for(const v of [0,167])post(u,v);
  pane(37,0,62);pane(247,0,64);pane(205,167,61);
  pane(356,48,59,90);
  leaf(106,167,60,0,true);
  // Light partition with an open passage to the end bay.
  wall('M199 7V64M199 127V159',false);
  if(variant===0){
   locker(16,19,2);rack(17,145,67,27,-90);
   table(101,20,78,43);chair(137,82,-8);
   bunk(276,21,0,.81,true);rack(214,17,47,24);
  }else if(variant===1){
   rack(18,18,56,30);table(86,17,94,49);chair(145,84,12);
   locker(219,18,3);
   rug(219,86,99,51,3,true);crate(21,101,5);
  }else{
   table(18,19,88,45);chair(57,85,-11);locker(120,18,2);
   bunk(274,23,0,.81);rack(216,18,42,24);
   rug(215,64,45,73,-4,true);
  }
  end();
 }

 // Original cutaway of the Riken. Stern at left, bow at right.
 // Spacing illustrates connections, not metre-accurate game positions.
 function riken(){
  const rust='#a86144',seal='#122e36',deck='#31505a',cold='#7fb9be';
  const cabin=zone.key==='deck',hold=zone.key==='hold';
  const shape='M167 83H502Q707 83 849 272Q707 460 502 460H167Q54 460 54 273Q54 83 167 83Z';
  function steps(x,y){
   begin(x,y);
   shade(0,0,180,76);rect(0,0,180,76,seal,ink,3);
   for(let j=0;j<10;j++){
    const u=j*18;
    rect(u,0,18,76,j%2?'#496871':'#55747b',ink,1,1);
    path('M'+(u+3)+' 5v66',pale,2);
   }
   for(const v of [0,76]){
    path('M-3 '+v+'H183',ink,9);path('M-3 '+v+'H183',edge,4);
    for(const u of [0,90,180])dot(u,v,4,iron);
   }
   end();
  }
  function hull(){
   path(shape,ink,22,deck);
   // Planking and riveted hull ribs, clipped by hand to avoid global SVG IDs.
   for(let i=0;i<19;i++){
    const y=100+i*19,offset=Math.abs(y-272)/184;
    const start=65+64*Math.pow(offset,4),last=830-206*Math.pow(offset,1.3);
    path('M'+start+' '+y+'H'+last,'#1b3842',2);
    path('M'+start+' '+(y+3)+'H'+last,'#6a959a70',1);
    for(let x=198+(i%3)*49;x<last-33;x+=153)
     path('M'+x+' '+(y+3)+'v14m6 -5h23','#15353d90',1.8);
   }
   path(shape,rust,11);path(shape,edge,2);
   for(const y of [86,457])for(let x=171;x<553;x+=26)dot(x,y,2.4,ink,ink,0);
   for(const x of [165,281,397,513])for(const y of [103,440])rect(x-9,y-7,18,14,iron,ink,2);
  }
  function metalRack(x,y,w){
   shade(x,y,w,42);rect(x,y,w,42,iron,ink,3);
   for(let u=8;u<w;u+=28)path('M'+(x+u)+' '+(y+5)+'v32',deep,1.5);
   for(const v of [5,36])path('M'+(x+4)+' '+(y+v)+'h'+(w-8),pale,2.3);
  }
  if(cabin){
   boards(91,83,670,378,true);
   wall('M761 227V83H91V461H761V319');wall('M91 265H324M409 265H474V83',false);
   pane(229,83,87);pane(601,83,80);
   // One lower berth can be used. The adjacent bunk is not a second bed marker.
   bunk(119,205,-90,1.03,true);bunk(340,107,0,.91);
   for(let i=0;i<5;i++)path('M316 '+(130+i*19)+'h19',trim,2.5);
   path('M316 116v105M335 116v105',iron,4);
   // Open companionway into the cabin, without a leaf through a berth.
   rect(320,259,93,13,iron,ink,2);
   for(let x=326;x<410;x+=10)path('M'+x+' 262l-4 7',pale,1.5);
   leaf(761,319,92,-90,true);
   table(551,113,177,71);chair(566,219,-8);
   rect(613,373,117,60,iron,ink,2,4);
   rect(622,380,73,43,deep,ink,1.5,9);dot(661,403,5,iron);
   path('M664 429v-17q0 -9 11 -9',pale,4);
   steps(154,334);
   doors.push([390,372,1,'↓'],[760,273,2,'→']);
  }else if(hold){
   // Ice through a jagged gap along the port side.
   path('M536 52L558 21 610 38 658 23 701 72 647 137 564 136Z',seal,3,cold);
   path('M560 30L580 49 620 46 649 30M610 54L579 93 578 121M609 62L632 90 669 70',pale,3);
   hull();
   path('M525 65L558 44 575 61 631 46 679 89 656 142 590 152 559 126Z','none',0,cold);
   path('M565 105L625 85 655 104 637 145 594 154 574 130Z',seal,2,'#345765');
   path('M567 91L589 101 609 90 650 94 632 66 616 72 589 63Z','none',0,'#a0cdd0');
   path('M549 77L566 103 548 130 578 135M677 88L653 95 644 125 660 138',ink,10);
   path('M549 77L566 103 548 130 578 135M677 88L653 95 644 125 660 138',rust,5);
   path('M555 61L589 91 609 81 632 66M632 81L655 72',trim,3);
   wall('M371 91V216M385 332V452',false);
   // Furnace mouth and flue. No freestanding stove in the sleeping quarters.
   shade(177,111,157,126);rect(177,111,157,126,'#734739',ink,4,6);
   for(let j=0;j<5;j++){
    path('M179 '+(132+j*20)+'H332','#462f2c',2);
    for(let x=198+j%2*20;x<331;x+=39)path('M'+x+' '+(113+j*20)+'v17','#472f2d',1.6);
   }
   rect(193,133,126,78,'#43565a',ink,3,7);
   dot(255,131,19,iron);dot(255,131,12,seal);
   rect(209,197,92,35,seal,ink,3,6);
   for(let x=219;x<299;x+=10)path('M'+x+' 203v22',rust,3);
   rect(209,232,92,9,'#ac7655',ink,2);
   metalRack(404,128,116);metalRack(560,260,184);metalRack(418,380,157);
   steps(154,334);doors.push([108,372,0,'↑']);
  }else{
   hull();
   path('M95 170Q113 107 169 107H498Q673 107 817 272Q670 435 500 435H175Q123 435 95 377',pale,2);
   // Short shelter above the stern, open to the outside.
   boards(130,145,231,247,true);
   wall('M361 227V145H130V392H361V316',false);
   pane(151,145,74);pane(361,162,52,90);pane(361,324,52,90);
   rect(277,174,49,187,wood,ink,3);dot(297,219,13,pale);dot(297,319,13,pale);
   for(let k=0;k<8;k++){
    begin(288,270,k*45);path('M0 0V-30',ink,6);path('M0 0V-30',edge,3);end();
   }
   dot(288,270,20,'none',edge,4);dot(288,270,6,iron,ink,2);
   // Mast, standing rigging, cargo boom and a fixed harpoon on the bow.
   for(const y of [112,430])path('M435 '+y+'L513 270 589 '+y,iron,3);
   dot(513,270,32,iron,ink,4);dot(513,270,19,rust,ink,3);
   path('M513 270L455 394',ink,12);path('M513 270L455 394',pine,7);
   path('M455 394v14q-1 13 13 4',pale,3);
   dot(715,272,46,'#523d36',ink,3);dot(715,272,34,iron,ink,3);
   rect(683,258,109,28,deep,ink,3);rect(730,267,95,10,iron,ink,2);
   path('M788 270L848 270 824 259M848 270L824 281',edge,3.8);
   doors.push([358,272,0,'←']);
  }
  for(const q of guideOf(site,zone).points)centres[q.id]=[q.x*900/340,q.y*550/216];
 }
 if(whaler)riken();
 else if(camp){
  trailer(272,41,0);trailer(58,288,1);trailer(486,288,2);
  centres.locker=[321,82];centres.table=[190,330];
  centres.floor=[326,404];centres[25]=[788,381];
  entry=[408,216];
 }else if(upper)upstairs();
 else ground();
 end();
 const points=stationList(site,zone).map(id=>centres[id]);
 return {art:art.join(''),points,doors,entry};
}

function whalerCard(site,zone,sheet,current,ids,checked){
 const levels=profiles[site.id].layout;
 const jump=sheet.doors.map(([x,y,j,arrow])=>{
  const label=esc(localized(zones[levels[j].key]));
  return btn('floor:'+j,null,arrow,'node',`style="${pinCSS([x,y])};border-radius:5px;background:#90e9d2;color:#12333c;border-color:#dbfff5;font-size:17px" title="${label}" aria-label="${label}"`);
 }).join('');
 const checks=sheet.points.map((xy,i)=>{
  const label=esc(localized(inspection[ids[i]]));
  return btn('fixture:'+i,null,String(i+1),'node'+(i===current?' here':'')+(checked[i]?' visitedStop':''),`style="${pinCSS(xy)}" title="${label}" aria-label="${label}" aria-pressed="${i===current}"`);
 }).join('');
 return `<figure class="floor"><div class="split"><b>${t('Вид сверху','Top view')}</b><small>${localized(zones[zone.key])}</small></div>
 <div class="plan campDetail"><svg viewBox="0 0 900 550" aria-hidden="true">${sheet.art}</svg>${checks}${jump}</div>
 <figcaption><button type="button" class="link planZoom" data-a="expandPlan"><span>${t('Увеличить','Enlarge')}</span><span>${t('Свернуть','Collapse')}</span></button>${localized(schematic)} · ${t('Без масштаба','Not to scale')}</figcaption></figure>`;
}

