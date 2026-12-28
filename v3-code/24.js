
'use strict';
// Regional pictograms, in the same oblique projection as the Lake sheet.
// The dimensions below belong to the drawings, not to the underlying map.
const coastArtCache=new Map();
function coastArt(type){
 if(coastArtCache.has(type))return coastArtCache.get(type);
 const edge='#102631',iron='#28434a',slate='#48636c',snow='#fcf5dd',frost='#c0dfdb',
  blue='#71a6ac',glass='#9dd8d8',fir='#245654',wood='#a36541',dark='#603e32',
  pine='#d69451',gold='#ffd36d',red='#bc5034',wine='#793932',cream='#e9cf96';
 const layers=[];
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
 function draw(pts,fill,ink=edge,w=1.2){
  const path=new Path2D();
  for(let i=0;i<pts.length;i++){
   const [x,y,z=0]=pts[i],u=.87*x+.64*y,v=.36*x-.51*y-z;
   left=Math.min(left,u);right=Math.max(right,u);top=Math.min(top,v);bottom=Math.max(bottom,v);
   if(i)path.lineTo(u,v);else path.moveTo(u,v);
  }
  if(fill)path.closePath();
  layers.push([path,fill,ink,w]);
 }
 const line=(pts,c=edge,w=1.4)=>draw(pts,null,c,w);
 function rail(pts,c=pine,w=2){
  line(pts,edge,w+2.2);line(pts,c,w);
 }
 function front(x,y,z,a,h,c,s=edge,w=1.1){
  draw([[x,y,z],[x+a,y,z],[x+a,y,z+h],[x,y,z+h]],c,s,w);
 }
 function side(x,y,z,b,h,c,s=edge,w=1.1){
  draw([[x,y,z],[x,y+b,z],[x,y+b,z+h],[x,y,z+h]],c,s,w);
 }
 function topFace(x,y,z,a,b,c,s=edge,w=1.1){
  draw([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],c,s,w);
 }
 function box(x,y,z,a,b,h,c,d,r){
  front(x,y,z,a,h,c);side(x+a,y,z,b,h,d);topFace(x,y,z+h,a,b,r);
 }
 function windowAt(x,y,z,a=7,h=8,c=gold){
  front(x,y,z,a,h,c,edge,1.8);
  line([[x+a/2,y,z],[x+a/2,y,z+h]],iron,1);
  line([[x,y,z+.55*h],[x+a,y,z+.55*h]],iron,.9);
  line([[x-.6,y,z],[x+a+.6,y,z]],snow,1.3);
 }
 function roof(x,y,z,a,b,h,trim=dark,end=wood){
  const X=x+a,m=y+b/2,l=y-2,r=y+b+2;
  draw([[X,y,z],[X,m,z+h],[X,y+b,z]],end);
  draw([[x-2,m,z+h],[X+2,m,z+h],[X+2,r,z-1],[x-2,r,z-1]],blue);
  draw([[x-2,l,z-1],[X+2,l,z-1],[X+2,m,z+h],[x-2,m,z+h]],snow);
  draw([[x-2,l,z-1],[X+2,l,z-1],[X+2,l+1,z],[X-5,l+2,z+1],[X-11,l+1,z],
   [x+5,l+3,z+2],[x-2,l+1,z]],frost,null);
  line([[x-2,l,z-1],[X+2,l,z-1],[X+2,m,z+h],[X+2,r,z-1]],trim,2.4);
  line([[x-2,m,z+h],[X+2,m,z+h],[X+2,r,z-1]],snow,1.4);
 }
 function loop(n,point){
  return Array.from({length:n},(_,i)=>point(Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)));
 }
 function disk(x,y,z,r,c,s=edge){
  draw(loop(20,(a,b)=>[x+a*r,y+b*r,z]),c,s);
 }
 // Carry the shadow down the right-hand facets of a round tower.
 function taper(x,y,z,r,R,h,c,d,cap){
  const ring=(radius,height)=>loop(16,(a,b)=>[x+a*radius,y+b*radius,height]);
  const lo=ring(r,z),hi=ring(R,z+h);
  for(let i=10;i<18;i++){
   const j=i%16,k=(i+1)%16,tone=i<15?c:d;
   draw([lo[j],lo[k],hi[k],hi[j]],tone,tone,.65);
  }
  line([hi[10],...lo.slice(10),...lo.slice(0,3),hi[2]]);
  if(R)draw(hi,cap);
 }
 function steps(x,y,z,a,count=3){
  for(let i=0;i<count;i++)box(x,y-(i+1)*2.6,0,a,2.6,z*(count-i)/count,dark,iron,i%2?pine:frost);
 }
 function beacon(broken){
  // Dark outcrop, white drifts, and a short stair cut into the rock.
  const rock=[[-20,-2,1],[-14,-15,2],[5,-18,1],[19,-13,1],[22,4,0],[12,17,2],[-12,14,2]];
  const shelf=rock.map(([x,y],i)=>[x*.86,y*.86,i===3?4:7]);
  for(let i=0;i<4;i++)draw([rock[i],rock[i+1],shelf[i+1],shelf[i]],i%2?iron:slate);
  draw(shelf,frost);
  if(!broken){
   // The lit gallery is wider than the shaft. Paint the shaded facets
   // continuously through the two stripes, without heavy seams between them.
   const wall=(z,h,r,R,paint)=>{
    const ring=(d,t)=>loop(24,(a,b)=>[a*d,b*d,t]),b=ring(r,z),u=ring(R,z+h);
    for(let i=14;i<26;i++){
     const j=i%24,k=(i+1)%24;
     const c=paint[i<16?0:i<20?1:i<22?2:i<24?3:4];
     draw([b[j],b[k],u[k],u[j]],c,c,.55);
    }
    for(const j of [14,2])line([b[j],u[j]],edge,1);
   };
   const lime=['#b5ccc6','#fff6da','#e5e6d1','#98b6b7','#557a85'];
   const oxide=['#ac4930','#d4603f','#b9472e','#913a2d','#612e32'];
   taper(0,0,5,16,15,4,iron,slate,frost);
   wall(9,17,14.4,13.2,lime);wall(26,9,13.2,12.6,oxide);
   wall(35,12,12.6,11.8,lime);wall(47,8,11.8,11.2,oxide);
   wall(55,3,11.2,11,lime);
   // Masonry, recessed windows, arched doorway and snow-covered landing.
   for(const [x,y,z] of [[-4,-12,39],[10,-5,18],[8,-6,39],[-8,-10,21]]){
    const c=z>25?'#a6cdd0':gold;
    if(x>0)side(x,y,z,3.8,5.3,c,iron,1.3);
    else {front(x,y,z,3.9,5.5,c,iron,1.25);line([[x-1,y,z],[x+5,y,z]],snow,1)}
   }
   for(const [x,z] of [[-5,24],[3,15],[0,36],[2,44],[-5,46],[4,21]])line([[x,-12,z],[x+2.6,-12,z]],'#70888799',.65);
   draw([[-6,-13,9],[-6,-13,18],[-4,-13,20],[0,-13,20],[2,-13,18],[2,-13,9]],red,iron,1);
   front(-4.3,-13,9,4.7,8,iron);front(-3.9,-13,14,3.7,2.4,gold);
   box(-6,-17,6,9,4,3,iron,slate,snow);steps(-6,-17,6,9,3);
   for(let j=0;j<7;j++){
    const a=3.72+j*.49,x=Math.cos(a),y=Math.sin(a);
    line([[x*11.4,y*11.4,51],[x*15.3,y*15.3,58]],iron,1.45);
   }
   taper(0,0,57.5,15,15,2.5,iron,edge,frost);
   wall(60,12,9.7,9.7,['#bc743a','#ffcb64','#ffedb2','#eb9d45','#945434']);
   disk(0,0,72,10,iron);
   for(let j=0;j<6;j++){
    const a=3.74+j*.62,x=Math.cos(a)*10,y=Math.sin(a)*10;
    line([[x,y,60],[x,y,72]],iron,1.45);
   }
   const gallery=z=>loop(24,(a,b)=>[a*14.75,b*14.75,z]).slice(14).concat(loop(24,(a,b)=>[a*14.75,b*14.75,z]).slice(0,3));
   for(const [x,y] of gallery(60).filter((_,j)=>!(j%2)))line([[x,y,60],[x,y,66]],iron,.96);
   line(gallery(63),iron,.7);line(gallery(66),edge,1.6);line(gallery(66.5),frost,.72);
   taper(0,0,72,12,1.2,6,'#914333','#623439',red);
   line([[-9,-4,74],[0,0,79],[7,2,74]],snow,1.9);rail([[0,0,78],[0,0,82]],iron,.82);
   // Low flagpole stands on the rock, clear of the upper gallery.
   rail([[17,5,4],[17,5,36]],frost,.85);
   draw([[17,5,35],[23,5,36],[28,5,35],[33,5,37],[33,5,29],[28,5,27],[23,5,28],[17,5,27]],red,edge,.62);
   draw([[21,5,35.6],[27,5,35],[29,5,35.4],[29,5,27.5],[21,5,27.7]],snow,null);
   draw([[22,5,32],[24,5,32],[25,5,34],[26,5,32],[28,5,32],[25,5,29]],red,null);
   return;
  }
  taper(0,0,6,14,13,5,slate,iron,frost);
  taper(0,0,11,12,10,17,snow,blue,frost);
  front(-6,-11,11,7,12,red,edge,1.8);front(-5,-11,18,5,4,gold);
  box(-7,-16,6,10,5,5,iron,slate,snow);
  if(broken){
   taper(0,0,28,10,10,4,red,wine,dark);
   draw([[-10,0,32],[-8,6,45],[-2,9,38],[1,10,40],[5,8,35],[9,4,37],[10,0,32]],wine);
   line([[-8,6,45],[-2,9,38],[1,10,40],[5,8,35],[9,4,37]],snow,2.4);
   disk(0,0,32,8,edge);
   draw([[-9,-4,32],[-8,-5,40],[-4,-9,36],[-1,-10,38],[4,-9,32],[8,-6,36],[10,0,32],[5,-9,28],[-5,-9,28]],red);
   line([[-8,-5,40],[-4,-9,36],[-1,-10,38],[4,-9,32]],snow,2);
   // Fallen lantern lying across the edge of the old foundation.
   draw([[8,-11,7],[28,-11,4],[32,-11,20],[13,-11,26],[14,-11,21],[9,-11,20]],snow);
   draw([[13,-11,26],[32,-11,20],[32,0,19],[15,1,25]],frost);
   draw([[24,-11,5],[29,-11,4],[33,-11,20],[28,-11,21]],red);
   rail([[29,-12,2],[34,-12,23],[34,0,22]],iron,3);
   draw([[30,-11,5],[40,-11,3],[43,-11,15],[33,-11,18]],blue);
   line([[35,-11,4],[38,-11,16]],iron,2);
   draw([[40,-12,1],[50,-8,7],[43,-12,18]],wine);
   draw([[43,-12,18],[50,-8,7],[44,-2,16]],red);
   line([[43,-12,18],[44,-2,16]],snow,1.8);
   return;
  }
 }
 function riken(){
  // Stern lifted out of the ice. Only the Riken carries the gun and davit.
  // Local coordinates are relative to the list of the deck, in profile.
  const path=(pts,c,s=edge,w=1.2)=>{
   const p=new Path2D();
   pts.forEach(([u,v],i)=>{
    left=Math.min(left,u);right=Math.max(right,u);top=Math.min(top,v);bottom=Math.max(bottom,v);
    if(i)p.lineTo(u,v);else p.moveTo(u,v);
   });
   if(c)p.closePath();
   layers.push([p,c,s,w]);
  };
  const beam=(pts,c=edge,w=1.2)=>path(pts,null,c,w);
  const old='#985443',rust='#c0734d',steel='#3e5458',chalk='#f3e8c9';
  // Shallow ridge and wake of ice rather than a round shadow.
  path([[0,79],[25,70],[94,87],[113,93],[81,96],[28,87]],'#478495','#377687',1);
  path([[1,78],[16,71],[31,69],[44,76],[58,85],[27,83]],'#98c9d2','#346174');
  path([[2,78],[20,70],[31,69],[36,73],[17,76]],snow,null);
  path([[6,47],[10,56],[17,60],[15,66],[12,64],[11,59],[7,57]],steel);
  path([[9,61],[7,64],[12,65],[14,69],[16,65],[15,62],[12,61]],rust);
  // Weathered iron flank, narrow cap rail and exposed keel.
  path([[3,38],[81,60],[109,65],[103,91],[42,73],[18,62],[6,55]],wine);
  path([[3,38],[85,61],[109,65],[105,82],[57,70],[21,59],[6,52]],steel);
  path([[4,43],[85,65],[108,68],[107,73],[86,69],[5,48]],iron,null);
  beam([[6,51],[51,64],[105,78]],old,2.4);
  beam([[9,53],[88,75],[105,80]],chalk,1.3);
  for(const [a,b,l] of [[11,48,5],[21,51,4],[25,52,7],[32,54,4],[60,62,7],[93,71,7],[98,72,5]]){
   beam([[a,b],[a-1,b+l]],old,1.9);beam([[a,b],[a,b+l*.5]],rust,.85);
  }
  path([[17,60],[28,63],[48,70],[43,73],[36,71]],old,edge,.9);
  path([[3,38],[13,33],[103,57],[109,65],[85,60]],slate);
  path([[5,38],[14,35],[96,57],[83,58],[67,54],[55,52]],frost,null);
  // Open length of deck with gaps in the rusted rail.
  for(let i=0;i<6;i++)beam([[42+i*7,49+i*1.94],[44+i*7,43+i*1.94]],edge,1);
  beam([[42,43],[79,53]],old,1.55);
  path([[5,37],[11,21],[38,29],[46,27],[41,49]],old);
  path([[38,29],[46,27],[49,30],[44,45],[41,49]],dark);
  path([[10,21],[18,18],[45,24],[48,28],[38,30]],snow);
  for(const [x,y] of [[11,28],[18,30],[25,32],[32,34]])
   path([[x,y],[x+4,y+1],[x+3,y+5],[x-1,y+4]],glass);
  path([[13,22],[18,8],[23,9],[19,24]],old);
  path([[16,11],[18,7],[24,9],[22,13]],iron);
  path([[21,25],[25,13],[44,18],[40,31]],steel);
  path([[44,18],[52,16],[49,27],[40,31]],dark);
  path([[26,16],[41,20],[39,25],[24,21]],glass);
  beam([[32,17],[30,25]],edge,1.6);
  path([[45,20],[50,19],[48,24],[43,26]],iron);
  path([[22,13],[31,10],[54,16],[45,19]],chalk);
  beam([[7,39],[39,48]],frost,1.5);
  for(let i=0;i<3;i++)beam([[5+4*i,38+i],[7+4*i,32+i]],edge,.9);
  beam([[7,32],[14,34]],edge,1.25);
  // Mast, stays, inclined cargo boom, block and suspended hook.
  beam([[47,45],[78,6],[91,58]],iron,1);
  beam([[52,45],[70,23],[66,51]],iron,.9);
  beam([[64,51],[79,2]],edge,3.8);beam([[64,51],[79,2]],rust,1.5);
  beam([[73,5],[83,9]],edge,2);beam([[67,19],[80,23]],edge,1.7);
  beam([[77,8],[56,13],[54,28]],edge,1.4);
  beam([[70,32],[56,13]],edge,2.7);beam([[70,32],[56,13]],wood,1.1);
  path([[54,24],[56,24],[55,29],[53,29]],old,edge,1);
  beam([[54,29],[53,32],[55,34],[57,32]],edge,1.5);
  path([[91,59],[95,54],[101,55],[100,61]],iron);
  beam([[94,54],[111,58]],edge,3.6);beam([[95,53],[108,56]],slate,1.5);
  // Ice in front of the hull and the buried bow.
  path([[17,82],[23,73],[34,68],[42,70],[55,81],[63,88],[35,85]],blue,'#366171');
  path([[20,80],[24,73],[32,70],[41,70],[49,76],[34,73]],snow,null);
  path([[33,85],[45,78],[56,83],[71,90],[52,88]],frost,null);
  path([[69,90],[84,85],[90,87],[98,82],[104,82],[113,91],[91,94]],'#83bec8','#427485');
  path([[76,89],[85,85],[88,88],[97,83],[104,82],[109,87],[99,86],[89,91]],snow,null);
 }
 function vessel(){
  // High prow, exposed keel, two decks and a single raked funnel.
  draw([[-5,-2,1],[58,-4,0],[76,8,0],[53,20,1],[4,18,1]],frost,blue);
  draw([[0,0,18],[49,0,18],[72,10,27],[60,8,3],[48,4,1],[6,4,2]],wine);
  draw([[0,0,18],[49,0,18],[72,10,27],[66,9,14],[49,1,9],[3,1,9]],iron);
  draw([[0,0,18],[49,0,18],[72,10,27],[50,20,18],[0,20,18]],snow);
  line([[1,0,17],[49,0,17],[71,10,26]],cream,2.3);
  for(const x of [7,15,23,31,39,47])front(x,0,12,3,2.8,gold);
  line([[56,4,17],[60,6,19]],edge,3.8);
  rail([[50,11,19],[50,11,46]],pine,1.7);
  rail([[44,11,40],[56,11,40]],iron,1.2);
  line([[31,10,31],[50,11,45],[68,10,26]],iron,.95);
  box(7,3,18,30,14,10,cream,wood,snow);
  for(const x of [10,17,24,31])front(x,3,21,4,4,iron);
  box(5,2,28,34,16,2,red,wine,snow);
  box(21,4,30,15,12,9,snow,blue,snow);
  for(const x of [22,29])front(x,4,33,5,5,fir);
  side(36,5,33,10,5,iron);
  box(20,3,39,17,14,2,wine,iron,snow);
  draw([[10,6,30],[17,6,30],[14,6,46],[7,6,46]],red);
  draw([[8,6,41],[15,6,41],[14,6,46],[7,6,46]],iron);
  line([[7,6,46],[14,6,46]],frost,1.6);
  draw([[6,1,3],[17,0,6],[24,0,4],[39,-1,7],[46,0,1],[34,-4,1]],snow,blue);
 }
 function arch(x,y,z,a,h,end,c){
  const pt=(u,v)=>end?[x,y+u,z+v]:[x+u,y,z+v];
  draw([pt(0,0),pt(0,h*.72),pt(a*.5,h),pt(a,h*.72),pt(a,0)],c,edge,1.8);
  line([pt(a/2,0),pt(a/2,h-1)],iron,1.1);
  line([pt(0,h*.6),pt(a,h*.6)],iron,1.1);
 }
 function cross(x,y,z){
  rail([[x,y,z],[x,y,z+11]],cream,1.6);
  rail([[x-4,y,z+7],[x+4,y,z+7]],cream,1.6);
 }
 function church(){
  box(-1,-1,0,43,26,4,slate,iron,frost);
  box(0,0,4,40,24,20,cream,wood,snow);
  for(const x of [4,16,28])arch(x,0,7,7,14,false,gold);
  roof(0,0,24,40,24,16,wine,wood);
  box(35,4,3,15,16,37,snow,blue,frost);
  for(const x of [36,49])line([[x,4,3],[x,4,40]],wine,1.8);
  arch(39,4,4,7,14,false,red);arch(50,8,5,8,13,true,wine);
  steps(38,4,4,9);
  box(34,3,25,17,18,2,wine,dark,snow);
  arch(39,4,29,7,10,false,iron);arch(50,8,29,8,10,true,iron);
  box(33,2,40,19,20,2,wine,dark,snow);
  draw([[33,2,42],[52,2,42],[42.5,12,63]],red);
  draw([[52,2,42],[52,22,42],[42.5,12,63]],wine);
  line([[34,2,43],[42.5,12,63],[49,2,48]],snow,2);
  cross(42.5,12,62);
 }
 function ruin(){
  box(0,0,0,41,26,3,slate,iron,snow);
  front(0,25,3,41,16,slate);
  const gable=[[0,0,3],[0,0,24],[0,13,39],[0,26,24],[0,26,3]];
  draw(gable,iron);
  line(gable.slice(1,4),snow,2.6);
  arch(0,9,10,8,17,true,blue);cross(0,13,38);
  for(const x of [9,20,31])arch(x,25,5,6,12,false,edge);
  line([[0,25,20],[41,25,20]],snow,2.4);
  for(const [x,y,a] of [[6,13,12],[14,7,18],[28,16,11]])box(x,y,3,a,3,2,dark,iron,pine);
  const lip=[[0,0,24],[7,0,24],[7,0,17],[11,0,17],[11,0,12],[16,0,12],[16,0,7],[24,0,7],[24,0,10],[31,0,10],[31,0,16],[35,0,16],[35,0,23],[41,0,23]];
  draw([[0,0,3],...lip,[41,0,3]],'#938879');
  line(lip,snow,2.7);
  for(const z of [6,10,14,18])for(const x of [1,35])line([[x,0,z],[x+5,0,z]],dark,.9);
  const remnant=[[41,0,23],[41,6,28],[41,8,23],[41,7,14],[41,10,11],[41,10,3],[41,0,3]];
  draw(remnant,slate);line(remnant.slice(0,3),snow,2.5);
  side(41,18,3,8,20,slate);
  line([[41,18,23],[41,26,23]],snow,2.5);
  for(const [x,y] of [[15,-3],[25,-5],[41,11]])box(x,y,0,6,4,4,slate,iron,snow);
 }
 function garage(){
  box(0,0,0,43,32,8,red,wine,iron);
  // A ribbed half-cylinder, with the opening in the end wall.
  const arc=(x,i)=>[x,16-16*Math.cos(i*Math.PI/12),8+20*Math.sin(i*Math.PI/12)];
  const rib=x=>Array.from({length:13},(_,i)=>arc(x,i));
  draw([...rib(0),...rib(43).reverse()],slate);
  for(const x of [3,9,15,21,27,33,39])line(rib(x).slice(0,7),iron,1.1);
  draw([...rib(-1).slice(3,10),...rib(44).slice(3,10).reverse()],snow);
  line([arc(-1,3),arc(44,3)],frost,2.4);
  draw([[43,0,0],...rib(43),[43,32,0]],wine);
  line(rib(43).slice(2,11),snow,2.6);
  side(43,5,0,22,17,cream,edge,2);
  for(const z of [4,8,13])line([[43,5,z],[43,27,z]],wood,1);
  for(const y of [7,14,21])side(43,y,9,5,4,iron);
  // Red enamel sign with a stylised white open-ended spanner.
  box(3,-2,14,32,3,12,red,wine,snow);
  line([[11,-2,19],[24,-2,21]],snow,3.8);
  line([[13,-2,19],[10,-2,16.5],[7,-2,18]],snow,2);
  line([[13,-2,19],[10,-2,22],[7,-2,21]],snow,2);
  line([[23,-2,21],[26,-2,23.5],[30,-2,22]],snow,2.5);
  line([[23,-2,21],[27,-2,18],[30,-2,19]],snow,2.5);
  windowAt(19,0,4,11,7);
  front(33,0,0,7,13,iron);front(34,0,7,5,4,gold);
  box(0,-11,0,18,6,2,slate,iron,frost);
  for(const x of [2,11]){
   box(x,-10,2,5,4,10,red,wine,snow);
   front(x,-10,8,5,4,cream);
   line([[x+5,-10,10],[x+7,-10,7],[x+7,-10,4],[x+5,-10,4]],edge,1);
  }
 }
 function jetty(x,y,z,a,b){
  for(const X of [x+1,x+a-2])for(const Y of [y+1,y+b-2])
   box(X,Y,0,2.5,2.5,z,dark,iron,frost);
  box(x,y,z-2,a,b,2,wood,dark,pine);
  for(let i=1;i<a;i+=4)line([[x+i,y,z],[x+i,y+b,z]],dark,.9);
  draw([[x,y+b,z],[x+a,y+b,z],[x+a,y+b*.6,z],[x+a*.7,y+b*.75,z],
   [x+a*.55,y+b*.38,z],[x+4,y+b*.55,z],[x,y+1,z]],snow,null);
  line([[x,y,z],[x+a,y,z],[x+a,y+b,z]],cream,1.1);
 }
 function pier(){
  jetty(42,-8,8,16,36);
  jetty(0,2,8,42,15);
  for(const [x,y] of [[43,26],[56,26],[43,-8],[56,-8],[1,2],[1,15],[22,2],[22,15]]){
   box(x,y,0,3,3,14,wood,dark,snow);
   front(x,y,10,3,2,cream);
  }
  for(const x of [6,17])box(x,6,8,9,8,8,wood,dark,frost);
  line([[6,6,8],[15,6,16]],pine,1.3);
  rail([[44,11,8],[44,11,32]],wood,2.4);
  rail([[44,11,32],[50,11,32]],pine,1.5);
  box(48,9,25,4,4,6,gold,red,snow);
  for(const x of [29,35])rail([[x,1,1],[x,1,11]],frost,1.1);
  for(const z of [2,5,8])line([[29,1,z],[35,1,z]],iron,1.4);
 }
 function stack(x,y,r,h){
  taper(x,y,0,r,r*.75,h-10,red,wine,iron);
  taper(x,y,h-10,r*.75,r*.75,6,cream,wood,iron);
  taper(x,y,h-4,r*.9,r*.9,4,slate,iron,snow);
  disk(x,y,h,r*.58,edge,null);
 }
 function cannery(){
  // Linked sheds built on a timber wharf.
  stack(5,32,5,46);
  jetty(-2,10,8,64,25);
  box(5,14,8,49,19,21,fir,iron,slate);
  roof(5,14,29,49,19,10,fir,slate);
  side(54,19,12,9,10,gold);
  jetty(-5,-9,8,68,21);
  for(const x of [0,32]){
   box(x,-3,8,26,17,17,red,wine,dark);
   for(const u of [2,23])line([[x+u,-3,8],[x+u,-3,25]],cream,1.7);
   windowAt(x+5,-3,14,6,7,glass);
   front(x+14,-3,8,7,13,iron);front(x+15,-3,15,5,5,gold);
   side(x+26,1,11,9,10,dark);
   roof(x,-3,25,26,17,8,wine,wine);
  }
  for(const x of [1,26,47])box(x,-10,0,3,3,12,wood,iron,snow);
  box(5,-9,8,8,5,6,wood,dark,frost);
  box(56,-8,8,6,5,7,blue,iron,snow);
 }
 function factory(){
  stack(7,25,6,55);stack(21,27,5,48);
  box(0,0,0,46,24,26,'#9b6250',dark,frost);
  for(const x of [3,13,23,33])windowAt(x,0,8,7,14,glass);
  box(-1,-1,26,48,26,3,iron,slate,snow);
  box(13,6,29,29,12,6,slate,iron,snow);
  for(const x of [15,22,29,36])front(x,6,30,5,4,gold);
  box(12,5,35,31,14,2,iron,edge,snow);
  box(41,1,0,17,23,19,fir,iron,snow);
  side(58,5,0,14,14,slate);side(58,6,8,12,4,glass);
  roof(41,1,19,17,23,8,iron,slate);
  // Hoist at the end of the slipway.
  jetty(7,-14,5,54,13);
  for(const x of [43,54])rail([[x,-6,5],[49,-6,32]],pine,2.1);
  rail([[47,-6,31],[67,-6,45]],pine,2.8);
  line([[43,-6,7],[43,-6,37],[67,-6,45],[67,-6,25],[65,-6,22],[63,-6,24]],edge,1.7);
  box(43,-8,25,10,6,7,pine,wood,snow);
  front(45,-8,27,6,4,iron);
  for(const x of [9,16,23])taper(x,-8,5,3.3,3.3,7,red,wine,frost);
 }
 function wheel(x,y,z,r){
  for(const [f,c] of [[1,edge],[.57,slate],[.32,cream]])
   draw(loop(20,(a,b)=>[x+a*r*f,y,z+b*r*f]),c,edge,.85);
 }
 function truck(){
  box(2,0,5,44,16,4,iron,edge,slate);
  box(0,0,9,20,16,7,red,wine,snow);
  topFace(2,2,16,16,12,dark);
  topFace(3,3,16,14,8,frost,null);
  box(20,0,7,26,16,8,red,wine,snow);
  draw([[20,0,15],[21,0,26],[31,0,26],[36,0,15]],red);
  draw([[22,0,17],[23,0,24],[30,0,24],[33,0,17]],glass);
  draw([[36,0,15],[31,0,26],[31,16,26],[36,16,15]],iron);
  draw([[36,2,16],[32,2,24],[32,14,24],[36,14,16]],blue);
  line([[36,8,16],[32,8,24]],iron,1.2);
  box(20,-1,26,12,18,2,cream,blue,snow);
  front(21,0,8,12,7,red);line([[23,0,13],[25,0,13]],cream,1.4);
  side(46,3,8,10,6,iron);
  for(const y of [0,12])side(46,y,10,4,4,gold);
  box(45,-1,5,3,18,3,slate,iron,frost);
  for(const x of [9,38]){
   wheel(x,-.5,6,6);
   line([[x-7,-1,8],[x-4,-1,12],[x+4,-1,12],[x+7,-1,8]],wine,2);
  }
 }
 function tracks(a){
  for(let x=0;x<a;x+=5)topFace(x,-4,0,3,25,wood);
  for(const y of [1,15])rail([[-1,y,1],[a+1,y,1]],blue,1.6);
 }
 function depot(){
  tracks(66);
  box(0,20,0,66,29,4,wood,dark,snow);
  box(6,27,4,54,20,18,'#518476',fir,slate);
  for(const x of [10,23,46])windowAt(x,27,9,8,9);
  side(60,33,4,8,14,dark);
  for(const x of [4,18,45,61])rail([[x,21,4],[x,21,19]],wood,1.6);
  roof(2,20,21,61,28,12,fir,wood);
  box(24,18,4,18,14,22,red,wine,frost);
  front(29,18,4,8,14,iron);front(30,18,10,6,6,gold);
  front(26,18,19,14,5,cream);
  line([[29,18,21.5],[37,18,21.5]],wine,1.4);
  roof(24,18,26,18,14,9,wine,wood);
  steps(28,18,4,10,2);
  rail([[4,13,0],[4,13,29]],iron,1.6);
  rail([[4,13,26],[15,13,28]],red,3);
  front(2,13,24,4,4,gold);
 }
 function wagons(){
  tracks(78);
  for(const [x,c,d] of [[1,wood,dark],[41,red,wine]]){
   for(const u of [5,11,25,31])wheel(x+u,0,4,3.4);
   box(x,0,6,36,16,3,iron,edge,slate);
   box(x,0,9,36,16,17,c,d,slate);
   for(const u of [2,9,27,34])line([[x+u,0,9],[x+u,0,26]],dark,1.4);
   front(x+11,0,9,14,15,d);
   line([[x+12,0,10],[x+24,0,23]],pine,1.4);
   line([[x+12,0,23],[x+24,0,10]],pine,1.4);
   line([[x+8,0,24],[x+29,0,24]],cream,1.6);
   for(const z of [11,14,17,20,23])line([[x+36,2,z],[x+36,8,z]],iron,1.2);
   roof(x,0,26,36,16,3,iron,dark);
  }
 }
 function mill(){
  stack(46,24,4,44);
  box(0,0,0,54,27,23,'#57787a',iron,slate);
  for(let x=2;x<54;x+=4)line([[x,0,1],[x,0,22]],'#17343d77',1);
  for(const x of [4,16,39])windowAt(x,0,9,9,10,glass);
  front(28,0,0,8,15,wine);front(29,0,8,6,5,gold);
  side(54,3,0,21,18,wood);
  for(const y of [4,14]){
   side(54,y,1,9,16,dark);
   line([[54,y,1],[54,y+9,13],[54,y,13],[54,y+9,1]],pine,1.3);
   side(54,y,13,9,4,gold);
  }
  roof(0,0,23,54,27,10,iron,fir);
  box(5,8,29,34,11,9,red,wine,frost);
  for(const x of [7,15,23,31])front(x,8,31,6,5,gold);
  roof(5,8,38,34,11,5,wine,dark);
  // Broad metal awning over the service entrance.
  for(const x of [2,24])rail([[x,-8,0],[x,-8,14]],iron,1.6);
  draw([[0,0,18],[26,0,18],[26,-10,14],[0,-10,14]],snow);
  line([[0,-10,14],[26,-10,14]],wine,2.2);
  box(5,-7,0,10,6,7,wood,dark,frost);
 }
 function trailer(){
  box(3,1,0,36,14,3,edge,edge,iron);
  box(0,0,3,42,17,15,'#2d80a0','#1b475d',blue);
  for(let x=1;x<42;x+=3)line([[x,0,3],[x,0,17]],'#9ac4b646',.8);
  front(24,0,3,7,13,iron);front(25,0,10,5,4,gold);
  for(const x of [4,14,34])windowAt(x,0,9,5.4,5.4,'#c8eceb');
  front(0,0,16,42,1.6,dark,dark,.5);
  box(-1,-1,18,44,19,2.8,snow,frost,snow);
  steps(23,0,3,9,2);
 }
 switch(type){
  case 'lighthouse':beacon(false);break;
  case 'wreckLight':beacon(true);break;
  case 'riken':riken();break;
  case 'ship':vessel();break;
  case 'church':church();break;
  case 'chapelRuin':ruin();break;
  case 'garage':garage();break;
  case 'pier':pier();break;
  case 'cannery':cannery();break;
  case 'fishPlant':factory();break;
  case 'truck':truck();break;
  case 'depot':depot();break;
  case 'wagons':wagons();break;
  case 'mill':mill();break;
  case 'trailer':trailer();break;
  default:return null;
 }
 const pad=3.25,m=5;
 const canvas=surface(Math.ceil((right-left+2*pad)*m),Math.ceil((bottom-top+2*pad)*m));
 const g=canvas.getContext('2d');
 g.scale(m,m);g.translate(pad-left,pad-top);g.lineCap='round';g.lineJoin='round';
 g.strokeStyle='#0a2328';g.lineWidth=4;
 for(const [path,c] of layers)if(c)g.stroke(path);
 for(const [path,c,s,w] of layers){
  if(c){g.fillStyle=c;g.fill(path)}
  if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(path)}
 }
 coastArtCache.set(type,canvas);
 return canvas;
}

