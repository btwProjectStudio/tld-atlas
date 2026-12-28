
'use strict';

// The same projection and ink as the lake sheet. Airframes, rock faces
// and round parts are traced in the image plane after projection.
const mountainPrints=new Map();
function mountainArt(type){
 if(mountainPrints.has(type))return mountainPrints.get(type);
 const ink='#102631',iron='#28434a',snow='#fcf5dd',frost='#c0dfdb',blue='#71a6ac',
  steel='#54767d',fir='#245654',wood='#a36541',bark='#603e32',pine='#d69451',
  gold='#ffd36d',red='#c04e37',maroon='#793a33',signal='#ee6036';
 const layers=[];
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
 function project([x,y,z]){
  return z===undefined?[x,y]:[.87*x+.64*y,.36*x-.51*y-z];
 }
 function path(points,fill,stroke=ink,width=1.2){
  const d=new Path2D(),r=Math.max(fill?2:0,stroke?width/2:0);
  points.forEach((point,i)=>{
   const [u,v]=project(point);
   left=Math.min(left,u-r);right=Math.max(right,u+r);
   top=Math.min(top,v-r);bottom=Math.max(bottom,v+r);
   if(i)d.lineTo(u,v);else d.moveTo(u,v);
  });
  if(fill)d.closePath();
  layers.push([d,fill,stroke,width]);
 }
 function line(points,c=ink,w=1.35){path(points,null,c,w)}
 function beam(points,c,w=2){line(points,ink,w+2.2);line(points,c,w)}
 function oval(x,y,rx,ry,c,s=ink,w=1.3){
  const pts=[];
  for(let i=0;i<40;i++){
   const a=Math.PI*i/20;pts.push([x+rx*Math.cos(a),y+ry*Math.sin(a)]);
  }
  path(pts,c,s,w);
 }
 function front(x,y,z,a,h,c,s=ink,w=1){
  path([[x,y,z],[x+a,y,z],[x+a,y,z+h],[x,y,z+h]],c,s,w);
 }
 function side(x,y,z,b,h,c,s=ink,w=1){
  path([[x,y,z],[x,y+b,z],[x,y+b,z+h],[x,y,z+h]],c,s,w);
 }
 function lid(x,y,z,a,b,c,s=ink,w=1){
  path([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],c,s,w);
 }
 function block(x,y,z,a,b,h,c,d,r){
  front(x,y,z,a,h,c);side(x+a,y,z,b,h,d);lid(x,y,z+h,a,b,r);
 }
 function cap(x,y,z,a,b){
  block(x-1,y-1,z,a+2,b+2,2.6,frost,blue,snow);
 }
 function windowAt(x,y,z,a=8,h=8,c=gold){
  front(x,y,z,a,h,c,ink,1.8);
  line([[x+a*.5,y,z],[x+a*.5,y,z+h]],iron,1);
  line([[x,y,z+h*.52],[x+a,y,z+h*.52]],iron,.9);
  line([[x-.6,y,z],[x+a+.6,y,z]],snow,1.35);
 }
 function door(x,y,z){
  front(x,y,z,9,15,iron,ink,1.6);front(x+1.6,y,z+8,5.8,5,gold);
  line([[x+7,y,z+6],[x+7.5,y,z+6]],pine,1.7);
 }
 function steps(x,y,a,h=4){
  for(let i=0;i<3;i++)block(x,y-2.7*(i+1),0,a,2.75,h*(3-i)/3,bark,iron,i===1?pine:frost);
 }
 function flue(x,y,z,h){
  block(x,y,z,5,5,h,maroon,bark,iron);cap(x,y,z+h,5,5);
 }
 function ridge(x,y,z,a,b,h,wall,trim){
  const X=x+a,m=y+b/2,R=X+2,L=x-2,F=y-2,B=y+b+2;
  path([[X,y,z],[X,m,z+h],[X,y+b,z]],wall);
  path([[L,m,z+h],[R,m,z+h],[R,B,z-2],[L,B,z-2]],blue);
  path([[L,F,z-2],[R,F,z-2],[R,m,z+h],[L,m,z+h]],snow);
  path([[L,F,z-2],[R,F,z-2],[R,F+2,z],[R-7,F+4,z+2],[R-12,F+1,z],
   [L+9,F+3,z+1],[L,F+1,z]],frost,null);
  line([[L,F,z-2],[R,F,z-2],[R,m,z+h],[R,B,z-2]],trim,2.4);
  line([[L,m,z+h],[R,m,z+h],[R,B,z-1]],snow,1.5);
 }
 function radio(){
  // Three legs, alternating painted bays and the two antenna booms.
  const leg=(i,j)=>{
   const d=11-1.6*j;
   return [i===2?0:i===0?-d:d,i===2?d:-d,j*13];
  };
  for(let i=0;i<3;i++){
   const [x,y]=leg(i,0);
   block(x-3,y-3,0,6,6,3,steel,iron,snow);
  }
  for(const [a,b] of [[0,2],[2,1],[0,1]]){
   for(let j=0;j<5;j++){
    const c=j%2?snow:signal;
    const p=leg(a,j),q=leg(b,j),u=leg(a,j+1),v=leg(b,j+1);
    beam([p,v],c,1.35);beam([q,u],c,1.35);
    beam([p,q],c,1.8);beam([p,u],c,2.6);beam([q,v],c,2.6);
   }
  }
  block(-5,-5,65,10,10,2.5,red,maroon,snow);
  beam([[0,0,67],[0,0,81]],frost,1.7);
  for(const [x,z] of [[-13,55],[12,44]]){
   beam([[0,0,z],[x,0,z]],iron,1.5);
   block(x-2,-2,z-5,4,4,12,frost,steel,snow);
  }
  oval(0,-81,2.3,2.3,signal);
  block(-26,-13,0,18,14,12,fir,iron,frost);
  windowAt(-23,-13,4,6,5);front(-15,-13,0,5,9,ink);
  cap(-26,-13,12,18,14);
 }
 function station(){
  block(0,0,0,41,26,18,steel,iron,frost);
  front(0,0,11,41,4,red,null);
  for(const x of [4,14])windowAt(x,0,7,7,7);
  door(28,0,0);side(41,6,7,13,7,blue);
  cap(0,0,18,41,26);
  block(10,6,20,20,15,7,red,maroon,frost);
  const [u,v]=project([20,13,27]);
  // Faceted radome with a ring of triangular panels at its equator.
  const panels=(pts,c,s,w)=>path(pts.map(([x,y])=>[u+x,v+y]),c,s,w);
  panels([[-17,-8],[-17,-18],[-11,-27],[-4,-30],[6,-30],[14,-24],[18,-15],
   [16,-6],[10,0],[0,2],[-10,0]],snow);
  panels([[-17,-8],[-8,-10],[2,-9],[11,-13],[14,-24],[18,-15],[16,-6],
   [10,0],[0,2],[-10,0]],frost,null);
  panels([[11,-13],[18,-15],[16,-6],[10,0],[0,2]],blue,null);
  for(const pts of [
   [[-17,-18],[-8,-20],[2,-19],[14,-24]],
   [[-17,-8],[-8,-10],[2,-9],[11,-13],[18,-15]],
   [[-17,-8],[-8,-20],[-4,-30],[2,-19],[6,-30]],
   [[-10,0],[-8,-10],[2,-19],[11,-13],[14,-24]],
   [[-8,-20],[-8,-10],[0,2],[2,-9],[2,-19]],[[2,-9],[10,0],[11,-13]]
  ])panels(pts,null,'#48757e',.82);
  beam([[1,3,20],[1,3,43]],steel,1.6);
  line([[-5,3,41],[7,3,41]],ink,1.8);
  for(const x of [-5,7]){
   const [a,b]=project([x,3,41]);oval(a,b,2.4,1.6,red);
  }
 }
 function jet(){
  // A detached nacelle. The fan faces the viewer, offset from the cowling.
  oval(39,14,13,14,iron);
  path([[6,16],[29,2],[37,0],[45,3],[51,11],[52,20],[47,27],[24,43]],steel);
  path([[6,16],[29,2],[37,0],[45,3],[50,9],[26,25]],frost);
  path([[12,12],[29,2],[37,0],[43,2],[42,5],[31,8],[28,11],[21,10],[17,14]],snow,null);
  path([[26,4],[32,5],[39,10],[43,19],[42,30],[37,34],[38,22],[34,13],[27,8],[21,7]],signal);
  oval(17,30,16.5,16.5,frost);
  oval(17,30,13.4,13.4,ink);
  for(let j=0;j<11;j++){
   const a=2*Math.PI*j/11;
   const ray=(r,t)=>[17+r*Math.cos(a+t),30+r*Math.sin(a+t)];
   path([ray(3,0),ray(12,.15),ray(12,.46),ray(6,.36)],j%2?steel:blue,null);
  }
  oval(17,30,4.2,4.2,frost);
  oval(16,29,1.8,1.8,snow,null);
  path([[0,28],[3,19],[10,14],[18,12],[25,14],[29,18],[18,16],[10,19],[9,22],[5,22]],snow,null);
 }
 function airfoil(){
  path([[1,25],[46,1],[57,4],[62,9],[22,44],[14,42],[13,38],[7,39],[8,34],[0,34]],steel);
  path([[1,25],[46,1],[57,4],[60,8],[21,40],[14,37],[16,34],[7,35],[11,29]],frost);
  path([[37,6],[46,1],[57,4],[60,8],[51,16],[47,12]],signal);
  path([[40,4],[46,1],[57,4],[61,-5],[56,-7]],red);
  line([[13,31],[51,9],[58,8]],steel,1.5);
  for(const [x,y] of [[21,26],[31,20],[41,14]])line([[x,y],[x+5,y+9]],iron,.95);
  path([[3,24],[35,7],[37,10],[26,17],[24,21],[14,23],[11,27]],snow,null);
  beam([[7,31],[0,39]],pine,1.3);beam([[17,39],[13,45]],red,1.6);
 }
 function lightAircraft(){
  // High wing utility aircraft. The light upper surfaces and red tips
  // separate the silhouette from the torn fuselage of the crash symbol.
  const cream='#f7e9bc',glass='#214750',orange='#d65634';
  // Far strut, landing gear and tailwheel.
  beam([[15,18],[31,54]],steel,1.9);
  beam([[35,56],[20,65]],iron,2);
  oval(19,66,4,5,ink);oval(20,66,1.8,2.4,steel,iron,.7);
  beam([[101,25],[103,32]],steel,1.8);
  oval(103,33,2.4,3.2,iron);
  // Opposite half of stabiliser.
  path([[95,24],[80,9],[88,6],[110,15]],frost);
  path([[85,14],[80,9],[88,6],[94,9]],red);
  // Tapered hull and lower cowling.
  path([[10,56],[16,49],[24,46],[31,34],[49,26],[63,27],[104,15],
   [112,17],[111,22],[63,48],[51,56],[24,67],[15,66],[10,62]],cream,ink,1.7);
  path([[12,60],[24,63],[53,50],[106,21],[111,21],[63,48],[51,56],
   [24,67],[15,66],[11,62]],steel,null);
  path([[10,57],[17,53],[29,52],[64,39],[105,19],[109,20],[62,44],
   [28,59],[16,59],[11,61]],orange,null);
  line([[62,39],[99,22]],snow,1.5);
  // Cockpit glazing shown below the wing.
  path([[22,47],[30,35],[42,32],[50,35],[37,49],[30,51]],glass);
  path([[24,46],[31,36],[37,35],[30,47]],blue,null);
  line([[31,49],[38,35]],snow,1.5);
  path([[38,49],[41,37],[59,29],[64,37]],glass,ink,1.4);
  line([[50,34],[51,43]],cream,1.7);
  line([[40,46],[45,40]],blue,1.8);
  line([[55,40],[59,35]],blue,1.3);
  line([[38,49],[38,55],[49,50],[49,44]],iron,.8);
  // Rudder, near horizontal stabiliser and trim.
  path([[92,20],[103,0],[111,-2],[112,18],[100,24]],orange);
  path([[100,6],[103,0],[111,-2],[112,3]],snow,ink,.9);
  line([[107,5],[108,17]],maroon,1);
  path([[94,23],[106,18],[123,27],[123,30],[115,33]],steel);
  path([[94,22],[106,17],[123,26],[118,30],[113,30]],snow);
  path([[107,27],[115,22],[123,26],[118,30],[113,30]],orange);
  // Main wheel and near wing braces.
  beam([[35,60],[50,72],[53,51]],steel,2.3);
  oval(50,74,4.7,6,ink);oval(51,74,2.4,3.5,steel,iron,.85);
  beam([[43,56],[75,57],[57,46]],iron,2);
  beam([[43,56],[64,59]],frost,1.5);
  // A continuous high wing, with a small shadow under the leading edge.
  path([[-20,4],[-14,-3],[-3,-5],[102,54],[102,59],[95,65],[84,68],
   [-19,9]],steel,ink,1.5);
  path([[-20,4],[-14,-3],[-3,-5],[102,54],[99,58],[85,64]],snow,ink,1.5);
  path([[-8,4],[1,1],[94,54],[84,59]],cream,null);
  path([[-20,4],[-14,-3],[-3,-5],[10,2],[-7,11]],red);
  path([[68,54],[85,44],[102,54],[99,58],[85,64]],orange);
  line([[62,50],[79,41]],red,2.1);
  line([[1,15],[17,6]],red,2.1);
  line([[-9,-1],[17,13],[15,15]],iron,.9);
  line([[62,38],[91,54]],iron,.9);
  line([[20,24],[34,31],[42,34],[53,42]],snow,2.2);
  line([[72,58],[84,65],[95,62]],blue,1.4);
  // Propeller and spinner.
  oval(13,59,5.4,6.4,iron);
  oval(13,59,3.6,4.8,steel,null);
  path([[10,60],[0,48],[-2,42],[2,43],[12,57],[22,70],[22,76],[18,74]],ink);
  line([[0,44],[2,47]],gold,2.6);
  line([[19,71],[21,74]],gold,2.6);
  oval(10,59,3.1,3.2,snow);
 }
 function wreck(){
  // Torn fuselage with one remaining wing and a separate tail fin.
  path([[28,23],[26,1],[32,0],[49,21]],frost);
  path([[26,1],[32,0],[38,8],[27,10]],signal);
  path([[53,18],[66,10],[72,-10],[79,-12],[80,11],[66,26],[57,26]],red);
  path([[70,-4],[79,-7],[80,0],[69,4]],snow);
  path([[53,17],[66,10],[80,9],[91,12],[80,17],[64,17],[55,24]],frost);
  path([[58,16],[70,12],[78,11],[68,16]],snow,null);
  path([[1,38],[4,32],[12,24],[43,10],[51,11],[55,15],[50,17],[56,20],[51,24],
   [55,29],[21,45],[10,45],[4,43]],frost);
  path([[2,39],[12,41],[25,37],[53,23],[51,25],[55,29],[21,45],[10,45],[4,43]],steel,null);
  path([[5,31],[12,24],[22,22],[24,28],[13,31]],iron);
  line([[13,25],[15,30]],blue,1.7);
  line([[13,37],[49,21]],signal,3.8);
  for(let i=0;i<4;i++)oval(28+i*5.2,24-i*2.35,1.65,2.15,iron,ink,.9);
  path([[12,24],[43,10],[51,11],[48,14],[41,14],[39,16],[33,17],[23,22]],snow,null);
  path([[47,14],[55,15],[50,17],[56,20],[51,24],[55,29],[49,29],[46,21]],iron);
  beam([[51,20],[59,23]],pine,1.2);
  path([[27,38],[43,31],[78,47],[71,53],[51,51],[54,48],[44,49],[42,46],[32,46]],steel);
  path([[27,38],[43,31],[78,47],[71,51],[48,45],[40,45]],frost);
  path([[59,39],[78,47],[71,51],[55,47]],signal);
  path([[29,37],[43,31],[57,38],[54,40],[46,38],[41,41]],snow,null);
  line([[42,42],[70,49]],steel,1.2);
  path([[64,31],[72,24],[82,26],[76,29],[77,32]],blue);
 }
 function hangar(){
  const profile=[[0,0],[0,17],[3,25],[10,32],[17,35],[27,35],[34,32],[41,25],[44,17],[44,0]];
  path(profile.map(([x,z])=>[x,0,z]),steel);
  for(let i=4;i<9;i++){
   const [x,z]=profile[i],[a,h]=profile[i+1];
   path([[x,0,z],[x,38,z],[a,38,h],[a,0,h]],[snow,frost,blue,steel,iron][i-4]);
  }
  for(const y of [8,17,26,35])line(profile.slice(4).map(([x,z])=>[x,y,z]),iron,1);
  line(profile.slice(1,9).map(([x,z])=>[x,0,z]),ink,5);
  line(profile.slice(1,9).map(([x,z])=>[x,0,z]),snow,2.7);
  for(const x of [6,23])front(x,0,0,15,20,blue,ink,1.8);
  for(let x=9;x<38;x+=5)line([[x,0,1],[x,0,19]],steel,1);
  front(17,0,0,9,20,ink);
  for(const x of [8,28])front(x,0,11,8,5,gold);
  for(const x of [13,20,27])front(x,0,24,5,4,frost);
  side(44,8,0,8,12,red);side(44,10,7,4,4,gold);
  for(const y of [21,29])side(44,y,8,6,5,blue);
  lid(5,-3,.4,35,3,frost);
 }
 function control(){
  block(0,0,0,18,18,40,frost,steel,iron);
  for(const z of [14,27])front(0,0,z,18,5,red);
  for(const z of [14,27])side(18,0,z,18,5,maroon);
  for(const z of [7,20,33])side(18,6,z,6,4,blue);
  door(5,0,0);
  block(-7,-7,40,32,32,4,iron,ink,snow);
  const a=[[-4,-4,44],[22,-4,44],[22,22,44]],b=[[-7,-7,56],[25,-7,56],[25,25,56]];
  path([a[0],a[1],b[1],b[0]],blue);path([a[1],a[2],b[2],b[1]],fir);
  path([[-4,-4,44],[3,-4,44],[1,-7,56],[-7,-7,56]],gold);
  for(let i=1;i<4;i++){
   line([[-4+6.5*i,-4,44],[-7+8*i,-7,56]],ink,1.8);
   line([[22,-4+6.5*i,44],[25,-7+8*i,56]],ink,1.8);
  }
  block(-8,-8,56,34,34,3,red,maroon,snow);
  cap(-8,-8,59,34,34);
  beam([[7,9,61],[7,9,75]],steel,1.6);
  line([[3,9,71],[11,9,71]],ink,1.5);
  block(15,3,61,4,4,4,red,maroon,gold);
  // Wind sock at the foot of the tower.
  beam([[-17,-3,0],[-17,-3,24]],steel,1.6);
  const [u,v]=project([-17,-3,24]);
  path([[u,v-4],[u,v+4],[u-17,v+6],[u-17,v+2]],signal);
  path([[u-5,v-2],[u-5,v+4],[u-10,v+5],[u-10,v]],snow,null);
 }
 function jail(){
  block(0,0,0,61,29,30,'#8e7363','#544a47',steel);
  for(const z of [5,18]){
   for(let x=4;x<60;x+=10){
    front(x,0,z,6,8,ink);line([[x+2,0,z+1],[x+2,0,z+7]],blue,1.1);
    line([[x+4,0,z+1],[x+4,0,z+7]],blue,1.1);
   }
   for(let y=4;y<28;y+=9)side(61,y,z,4,8,iron);
  }
  line([[0,0,15],[61,0,15],[61,29,15]],iron,2.5);
  cap(0,0,30,61,29);
  for(const x of [9,26,43])block(x,9,33,8,10,3,iron,steel,frost);
  block(50,-10,0,17,17,37,steel,iron,frost);
  for(const z of [9,24])front(56,-10,z,4,8,ink);
  block(46,-14,37,25,25,3,iron,ink,frost);
  block(48,-12,40,21,21,11,maroon,bark,steel);
  for(const x of [50,56,62])front(x,-12,43,5,7,gold);
  side(69,-9,43,14,7,blue);
  cap(46,-14,51,25,25);
  beam([[60,-2,54],[60,-2,64]],steel,1.5);
  block(-3,-13,0,53,4,9,steel,iron,frost);
  for(const x of [-2,11,24,37,49])line([[x,-13,9],[x,-13,15],[x,-15,17]],ink,1.8);
  for(const z of [12,15])line([[-2,-13,z],[49,-13,z]],iron,1.25);
  block(13,-15,0,20,10,16,steel,iron,frost);
  front(17,-15,0,12,13,ink);
  for(let x=19;x<29;x+=3)line([[x,-15,0],[x,-15,13]],blue,1.3);
  cap(13,-15,16,20,10);
 }
 function hollow(mine){
  // Separate, broken rock planes frame the mouth, leaving the snow at
  // its base to pick up the direction of the rails or the footpath.
  path([[0,40],[5,26],[14,20],[19,9],[35,0],[47,5],[54,16],[63,22],[69,40],
   [56,50],[30,46],[14,45]],steel);
  path([[1,40],[5,26],[14,20],[19,23],[23,33],[14,45]],blue);
  path([[14,20],[19,9],[35,0],[30,15],[22,27]],steel);
  path([[30,15],[35,0],[47,5],[54,16],[47,27]],iron);
  path([[47,27],[54,16],[63,22],[69,40],[56,50],[48,44]],iron);
  path([[54,16],[63,22],[56,34],[47,27]],steel);
  path([[16,42],[20,27],[29,17],[41,18],[49,25],[54,44],[42,47]],ink);
  path([[19,9],[35,0],[47,5],[52,13],[43,10],[39,13],[32,10],[24,15],[16,16]],snow);
  path([[4,29],[5,26],[14,20],[20,23],[15,26],[10,26]],frost);
  path([[49,20],[54,16],[63,22],[60,26],[55,22]],frost);
  path([[0,40],[9,32],[16,34],[20,45],[8,46]],steel);
  path([[0,40],[9,32],[16,34],[17,38],[10,37],[7,40]],snow);
  path([[47,46],[52,36],[60,35],[66,45],[60,51]],steel);
  path([[49,41],[52,36],[60,35],[63,40],[56,39],[53,42]],snow);
  if(!mine){
   path([[14,44],[28,39],[40,41],[55,50],[38,54],[30,49]],blue);
   path([[15,44],[25,42],[30,44],[38,44],[52,50],[35,52],[29,48]],snow,null);
   path([[20,36],[26,22],[33,19],[27,29],[27,35]],iron,null);
   return;
  }
  for(const [x,dx] of [[17,4],[49,-4]]){
   beam([[x,43],[x+dx,19]],wood,5);
   beam([[x+dx,31],[x+dx*3,22]],pine,2.5);
   line([[x-2,39],[x+2,39]],iron,2.4);
  }
  beam([[15,18],[52,22]],wood,6);
  path([[11,16],[16,12],[31,14],[35,13],[54,17],[55,21],[38,19],[32,20],[20,17]],snow);
  path([[30,22],[36,23],[35,28],[30,27]],gold);
  path([[25,40],[39,42],[34,64],[4,56]],iron);
  for(let i=0;i<5;i++){
   const y=42+i*4;
   beam([[22-i*4.9,y],[40-i*.8,y+3+i]],wood,2.7);
  }
  for(const [x,end] of [[29,9],[36,29]])beam([[x,39],[end,end===9?58:64]],frost,1.8);
 }
 function hoist(){
  const wheel=(x,y,r)=>{
   oval(x,y,r,r,red);oval(x,y,r-3,r-3,iron);
   for(let i=0;i<4;i++){
    const a=i*Math.PI/4,b=(r-3)*Math.cos(a),c=(r-3)*Math.sin(a);
    line([[x-b,y-c],[x+b,y+c]],pine,1.8);
   }
   oval(x,y,3.8,3.8,frost);
  };
  for(const y of [17,0]){
   beam([[-23,y,0],[12,y,49],[22,y,0]],wood,3.8);
   beam([[1,y,0],[6,y,49]],pine,3.8);
   for(const z of [3,20])for(const direction of [0,1]){
    const a=direction?z:z+17,b=direction?z+17:z;
    beam([[1+a*.1,y,a],[22-b*.2,y,b]],wood,1.6);
   }
   beam([[-8,y,20],[18,y,20]],pine,2.7);
  }
  block(-3,-4,41,23,25,4,bark,iron,frost);
  for(const x of [-1,17])beam([[x,-2,45],[x,-2,61]],pine,2.5);
  const [x,y]=project([8,-3,54]);
  line([[-34,10,3],[x-8,y-7],[x+10,y-4],[17,1,1]],ink,2);
  wheel(x,y,11);
  ridge(-4,-5,65,25,20,5,maroon,bark);
  block(-39,1,0,22,19,14,red,maroon,frost);
  windowAt(-35,1,5,7,6);front(-25,1,0,6,10,iron);
  cap(-39,1,14,22,19);
  block(-1,-5,0,23,17,9,steel,iron,snow);
  front(4,-5,0,13,8,ink);
 }
 function barn(){
  // Steep lower pitches of the gambrel, with paired sliding doors.
  const g=[[0,23],[6,39],[22,47],[38,39],[44,23]];
  block(0,0,0,44,37,23,red,maroon,bark);
  path(g.map(([x,z])=>[x,0,z]),red);
  for(let y=2;y<37;y+=4)line([[44,y,0],[44,y,23]],bark,.95);
  for(let x=2;x<44;x+=4)line([[x,0,1],[x,0,23]],maroon,.9);
  for(const y of [5,17,29])side(44,y,10,6,7,gold,ink,1.5);
  for(const x of [1,43])line([[x,0,0],[x,0,23]],snow,2.4);
  for(const x of [8,22]){
   front(x,0,0,14,21,maroon,ink,2);
   line([[x+1,0,1],[x+13,0,20]],snow,2.1);
   line([[x+1,0,20],[x+13,0,1]],snow,2.1);
  }
  line([[22,0,0],[22,0,21]],frost,2);
  line([[2,0,23],[43,0,23]],snow,2.3);
  front(16,0,27,12,10,bark,snow,2);
  line([[16,0,27],[28,0,37],[16,0,37],[28,0,27]],pine,1.4);
  for(let i=0;i<4;i++){
   const [x,z]=g[i],[a,h]=g[i+1];
   path([[x,-2,z],[a,-2,h],[a,39,h],[x,39,z]],[snow,snow,frost,blue][i]);
  }
  line(g.map(([x,z])=>[x,-2,z]),ink,5);
  line(g.map(([x,z])=>[x,-2,z]),snow,2.8);
  line([[38,-2,39],[38,39,39]],snow,2.4);
  block(18,18,45,8,8,9,red,maroon,frost);
  front(20,18,48,4,4,iron);
  ridge(18,18,54,8,8,4,maroon,red);
 }
 function house(lodge){
  const w=lodge?64:52,d=32,c=lodge?wood:'#bca878',end=lodge?bark:'#78694e';
  block(-1,-1,0,w+2,d+2,4,steel,iron,frost);
  block(0,0,4,w,d,39,c,end,bark);
  for(let z=6;z<43;z+=3){
   line([[0,0,z],[w,0,z],[w,d,z]],lodge?'#422821aa':'#65523b66',lodge?1.3:.85);
  }
  for(const x of [1,w-1])line([[x,0,4],[x,0,43]],lodge?pine:snow,2);
  for(const z of [10,29]){
   for(const x of [5,w-14]){
    for(const a of [x-2,x+10])front(a,0,z,2,9,lodge?bark:fir,null);
    windowAt(x,0,z,9,9);
   }
   for(const y of [5,19])side(w,y,z,8,9,gold,ink,1.7);
  }
  const m=w/2;
  door(m-4.5,0,4);
  if(lodge)door(m-4.5,0,23);else windowAt(m-5,0,29,10,9);
  ridge(0,0,43,w,d,lodge?21:15,end,lodge?bark:fir);
  side(w,13,46,6,6,gold);
  flue(5,12,lodge?58:53,14);
  if(lodge){
   // A log gallery, stone end chimney and projecting timber truss.
   block(w,10,0,8,10,61,steel,iron,snow);
   for(let z=4;z<61;z+=5)line([[w,10,z],[w+8,10,z],[w+8,20,z]],iron,1);
   cap(w,10,61,8,10);
   block(1,-10,0,w-2,10,4,bark,iron,pine);
   for(const x of [3,20,44,61])beam([[x,-9,4],[x,-9,22]],wood,2.3);
   block(0,-11,21,w,11,2,bark,iron,frost);
   for(let x=1;x<w;x+=5)line([[x,-11,23],[x,-11,30]],bark,1.7);
   beam([[0,-11,30],[w,-11,30]],snow,1.5);
   for(const x of [21,43])beam([[x,-11,23],[x,-11,42]],wood,2.2);
   path([[19,-12,42],[32,-12,54],[45,-12,42]],bark);
   for(const s of [-1,1])path([[32,-12,54],[32,9,54],[32+s*15,2,41],[32+s*15,-12,41]],s>0?frost:snow);
   line([[19,-12,42],[32,-12,54],[45,-12,42]],pine,2.2);
   line([[32,-12,42],[32,-12,54]],pine,2);
   steps(25,-10,14);
  }else{
   block(13,-10,0,26,10,4,bark,iron,wood);
   for(const x of [14,38])beam([[x,-9,4],[x,-9,21]],snow,1.9);
   path([[11,-12,20],[41,-12,20],[41,0,25],[11,0,25]],snow);
   line([[11,-12,20],[41,-12,20]],fir,2.3);
   steps(20,-10,12);
   for(const x of [-4,6,16])beam([[x,-13,0],[x,-13,10]],pine,1.5);
   for(const z of [3,8])line([[-5,-13,z],[17,-13,z]],z===8?snow:wood,1.8);
  }
 }
 function camp(){
  const peak=[16,0,25],rear=[16,34,25];
  line([rear,[39,37,0]],iron,1.4);
  path([[0,0,0],[0,34,0],rear,peak],red);
  path([[0,0,0],peak,[32,0,0]],pine);
  path([peak,rear,[32,34,0],[32,0,0]],red);
  path([[6,0,0],[16,0,21],[26,0,0]],ink);
  path([[7,0,0],[16,0,21],[13,0,5]],signal);
  for(const y of [4,28])line([[16,y,25],[32,y,0]],maroon,1.4);
  line([[32,0,0],[32,34,0]],bark,3.8);
  path([[15,-1,25],[16,35,26],[20,35,19],[19,27,20],[22,20,16],[19,15,20],
   [20,10,19],[19,-1,21]],snow);
  line([[-7,-6,0],peak,[38,-5,0]],ink,1.2);
  for(const x of [-7,38])line([[x,-6,0],[x,-6,4]],bark,2.2);
  block(20,-6,0,4,4,6,gold,pine,iron);
 }
 // The hall faces the street on its short side. The two leaves, little
 // porch and noticeboard distinguish it from the two-storey Camp Office.
 function thomsonHall(){
  const plaster='#d5b78b',shadow='#937051',timber='#8e4c34';
  block(0,0,0,55,49,26,plaster,shadow,iron);
  front(0,0,0,55,3,steel);side(55,0,0,49,3,iron);
  for(const y of [6,21,36]){
   side(55,y,8,7.5,10,iron);
   side(55,y+1,9,5.5,8,blue);
   line([[55,y,8],[55,y+8.5,8]],frost,1.3);
   line([[55,y,12],[55,y+8,12]],iron,1);
  }
  path([[0,0,26],[27.5,0,45],[55,0,26]],timber);
  for(let i=1;i<=12;i++){
   const x=i*4.2;
   line([[x,0,26],[x,0,26+.66*Math.min(x,55-x)]],bark,.84);
  }
  line([[0,0,26],[55,0,26]],bark,2);
  front(25.3,0,34,4.4,6,iron);
  for(const z of [35.5,37,38.5])line([[26,0,z],[29,0,z]],steel,.6);
  for(const x of [6,41]){
   windowAt(x,0,8,8,10);
   line([[x-1,0,18.5],[x+9,0,18.5]],bark,1.5);
  }
  // Faceted snow on the long slopes, with a visible timber bargeboard.
  path([[-2,-2,25],[27.5,-2,46],[27.5,51,46],[-2,51,25]],snow);
  path([[27.5,-2,46],[57,-2,25],[57,51,25],[27.5,51,46]],frost);
  path([[27.5,-2,46],[51,-2,30],[48,9,32],[54,14,27.5],[50,29,30],
        [54,41,27.6],[52,51,29],[27.5,51,46]],snow,null);
  beam([[-2,-2,25],[27.5,-2,46],[57,-2,25],[57,51,25]],bark,1.7);
  line([[-2,-2,27],[27.5,-2,48],[57,-2,27]],snow,1.8);
  flue(35,33,36,9);
  block(17,-6,0,21,6,4,bark,iron,frost);
  steps(18,-6,19,4);
  front(18.5,0,4,18,17,bark);
  for(const x of [20,27.7]){
   front(x,0,4,7.3,16,fir,ink,1.5);
   for(const i of [1,4])front(x+i,0,11,2.25,8,gold,ink,.65);
   line([[x+2,0,9],[x+5,0,9]],pine,1);
  }
  for(const x of [17,36]){
   block(x,-5,4,2,2,18,wood,bark,bark);
   front(x-.4,-5,15,2.8,4,gold);
  }
  path([[15,-7,21],[40,-7,21],[40,0,25],[15,0,25]],snow);
  beam([[15,-7,20.5],[40,-7,20.5],[40,0,24]],bark,1.6);
  // A separate notice board, on the same ink plate as the hall.
  for(const x of [-3,11])block(x,-10,0,1.7,1.7,16,wood,bark,snow);
  front(-4,-10,5,18,8,frost);
  path([[-4,-10,13],[-4,-10,16],[0,-10,18],[8,-10,18],[14,-10,16],[14,-10,13]],maroon);
  line([[-4,-10,16],[0,-10,18],[8,-10,18],[14,-10,16]],snow,1.45);
  for(const z of [8,10.5])line([[-1,-10,z],[10,-10,z]],bark,.9);
 }
 // Low storefront, an open canopy on thin posts and a blue roadside sign.
 function orcaFuel(){
  const ocean='#285b83',panel='#967458';
  block(0,13,0,54,30,20,panel,bark,steel);
  for(let i=1;i<13;i++)line([[54,13+2.25*i,1],[54,13+2.25*i,18]],'#3f332d',.7);
  for(const x of [2,17,40]){
   front(x,13,4,12,11,iron);
   front(x+1,13,5,10,9,blue);
   line([[x+1,13,6],[x+10,13,14]],bark,2.1);
   line([[x,13,4],[x+12,13,4]],frost,1.4);
  }
  door(30,13,1);
  block(-1,12,17,56,32,5,ocean,iron,steel);
  front(0,12,17,54,1.5,frost);
  cap(-1,12,22,56,32);
  block(3,-18,0,31,9,2,steel,iron,frost);
  for(const x of [7,21]){
   block(x,-17,2,7,5,12,ocean,iron,snow);
   front(x,-17,9,7,5,'#eadfbf');
   for(let i=1;i<4;i++)line([[x+1,-17,9+i],[x+6,-17,9+i]],iron,.45);
   line([[x+7,-17,12],[x+9,-17,11],[x+9,-17,6],[x+7,-17,5]],ink,1.25);
  }
  for(const x of [2,34])for(const y of [5,-21])block(x,y,0,1.6,1.6,22,iron,ink,steel);
  block(-1,-24,21,40,33,5,steel,iron,blue);
  for(let i=0;i<15;i++)line([[i*2.6,-24,21],[i*2.6,-24,26]],iron,.55);
  cap(-1,-24,26,40,33);
  path([[-2,-25,26],[4,-25,24.5],[12,-25,26],[24,-25,25],[40,-25,26],[40,-25,28],[-2,-25,28]],snow,null);
  for(const x of [45,62])block(x,-19,0,1.75,2,31,wood,iron,frost);
  block(46,-19,7,16.5,2,24,ocean,iron,snow);
  front(47,-19,19,14,11,frost);
  path([[48,-19,22],[51,-19,26],[54,-19,26],[55,-19,29],[56,-19,26],
        [59,-19,24],[60,-19,21],[57,-19,23],[53,-19,22],[50,-19,20]],ocean,null);
  front(47,-19,9,14,5,frost);
  line([[48,-19,11.5],[60,-19,11.5]],steel,1);
  line([[51,-19,15],[57,-19,8]],signal,1.7);
  line([[51,-19,8],[57,-19,15]],signal,1.7);
  line([[48,-19,16.5],[60,-19,16.5]],snow,1.4);
 }
 // Sundered Pass emergency huts. The letter belongs to the physical sign.
 function passRefuge(letter){
  const face='#95623c',shade='#573e34';
  path([[0,0,1],[22,0,43],[44,0,1]],face);
  for(let i=1;i<=12;i++){
   const h=i*3;
   line([[h*.52,0,h],[44-h*.52,0,h]],shade,.84);
  }
  block(1,0,0,42,3,2,bark,iron,bark);
  path([[10,0,21],[22,0,42],[34,0,21]],shade);
  line([[11,0,21],[33,0,21]],bark,2);
  beam([[16,0,22],[22,0,34],[28,0,22]],wood,1.1);
  beam([[22,0,32],[22,0,22]],wood,1.15);
  path([[-1,-2,1],[22,-2,45],[22,31,45],[-1,31,1]],snow);
  path([[22,-2,45],[45,-2,1],[45,31,1],[22,31,45]],steel);
  for(const y of [2,7,12,17,22,27])line([[45,y,1],[22,y,45]],iron,1);
  path([[22,-2,45],[30,-2,30],[32,5,26],[29,8,32],[35,14,20],[31,21,28],
        [30,31,30],[22,31,45]],snow);
  path([[45,-2,1],[42,-2,7],[39,7,12],[42,13,7],[41,19,9],[43,31,5],[45,31,1]],frost);
  beam([[-1,-2,1],[22,-2,45],[45,-2,1]],bark,2.7);
  line([[-2,-2,2],[22,-2,47],[33,-2,26]],snow,2.3);
  front(17,0,2,11,16,bark,ink,1.6);
  for(const x of [19,22,25])line([[x,0,3],[x,0,17]],wood,1);
  line([[18,0,3],[27,0,10],[18,0,10],[27,0,17]],iron,1.35);
  block(15,-3,0,14,3,2,iron,shade,frost);
  front(9,0,9,6.6,7.4,frost);
  const mark={A:[[0,0],[2,5],[4,0],[3,2],[1,2]],B:[[0,0],[0,5],[3,5],[4,4],[3,2.5],[0,2.5],[3,2.5],[4,1],[3,0],[0,0]],C:[[4,4],[3,5],[1,5],[0,4],[0,1],[1,0],[3,0],[4,1]]};
  line(mark[letter].map(([x,z])=>[10.25+x,0,10+z]),ink,.88);
 }
 function canneryDoor(){
  // Weathered wooden frame and the access panel on the left jamb.
  block(0,0,0,48,9,38,'#855139',bark,iron);
  for(let i=1;i<12;i++){
   front(i*4,0,0,3.8,38,i%2?'#88553f':'#a35c3c',bark,.65);
  }
  block(16,-1,0,26,1,33,ink,iron,steel);
  front(17,-1,1,24,31,'#385051');
  for(let i=1;i<6;i++)line([[17+i*4,-1,1],[17+i*4,-1,32]],iron,1.2);
  for(const z of [3,26])front(17,-1,z,24,2.4,steel);
  for(const x of [14.5,41.5])beam([[x,-2,0],[x,-2,34]],pine,1.8);
  beam([[13,-2,34],[43,-2,34]],wood,2);
  beam([[19,-2,13],[22,-2,13]],gold,1.6);
  block(2,-3,9,11,3,16,iron,steel,blue);
  front(2.4,-3.3,9.3,10.2,15.2,ink);
  front(3.4,-3.5,20,8.2,3.8,'#87ffc1',fir,.7);
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)
   front(4+i*2.7,-3.5,10.5+j*2.4,1.7,1.45,j?frost:gold,null);
  block(-1,-3,36,50,13,2,bark,iron,blue);
  cap(-1,-3,38,50,13);
  block(13,-6,0,31,5,1.3,iron,steel,frost);
  path([[-1,-1,0],[3,-5,0],[16,-6,0],[11,-2,3],[6,0,4]],snow);
 }
 function spenceBarn(){
  const plank='#937455',timber='#604437',stain='#654636';
  lid(0,0,0,45,46,steel);
  lid(0,0,0,45,14,frost);
  front(0,46,0,45,23,iron);
  side(0,0,0,46,23,'#3b4844');
  for(let i=0;i<45;i+=6)line([[i,46,0],[i,46,23]],ink,1);
  // Open doorway, cross beam and supporting timbers visible through it.
  for(const x of [4,34])beam([[x,12,0],[x,12,24]],timber,1.6);
  beam([[0,23,19],[45,23,19]],wood,2);
  lid(0,25,17,45,21,stain);
  front(0,25,15,45,2,bark);
  path([[0,0,0],[9,0,0],[11,0,3],[19,0,2],[25,0,0],[45,0,0],[45,9,0],[0,9,0]],snow,null);
  for(let i=0;i<11;i++){
   let z=[0,0,0,0,2,20,22,18,1,0,1][i];
   side(45,i*4.2,z,4.2,24-z,i%2?stain:'#76563d',ink,.65);
  }
  for(const x of [0,31]){
   front(x,0,0,14,24,plank);
   for(let j=1;j<4;j++)line([[x+j*3.5,0,0],[x+j*3.5,0,24]],timber,.9);
  }
  for(const x of [0,14,31,45])beam([[x,0,0],[x,0,24]],wood,1.3);
  front(0,0,21,45,4,timber);
  front(0,0,0,14,1.6,frost,iron,.6);front(31,0,0,14,1.6,frost,iron,.6);
  path([[0,0,24],[22.5,0,40],[45,0,24]],plank);
  for(let i=1;i<9;i++)line([[i*5,0,24],[i*5,0,24+Math.min(i*5,45-i*5)*.68]],bark,1);
  beam([[22.5,0,24],[22.5,0,39]],timber,1.8);
  path([[-3,-3,22],[-3,49,22],[22.5,49,41],[22.5,-3,41]],snow);
  path([[22.5,-3,41],[22.5,49,41],[48,49,22],[48,-3,22]],frost);
  path([[23,-3,41],[23,49,41],[47,49,23],[44,41,25],[46,28,24],[41,19,28],[45,11,25],[45,-3,25]],snow,null);
  path([[25,7,39],[39,7,29],[38,11,30],[43,11,26],[43,14,26],[29,14,36],[29,12,36],[23,12,40]],ink);
  path([[30,27,35],[35,27,31],[39,31,28],[30,31,35]],iron);
  beam([[-3,-3,22],[22.5,-3,41],[48,-3,22],[48,49,22]],timber,2.6);
  line([[-3,-3,23.5],[22.5,-3,42.5],[48,-3,23.5],[48,49,23.5]],snow,1.55);
 }
 function summitStoneHut(){
  const stones=['#7b8681','#909285','#6a7d7a','#aa9e85'];
  block(0,0,0,35,43,23,iron,ink,iron);
  for(let i=0;i<6;i++){
   for(let j=-i%2;j<9;j+=2){
    const x=Math.max(j*4,0),x2=Math.min(35,(j+2)*4);
    if(x<x2)front(x,0,i*3.8,x2-x,3.8,stones[(i*3+j+4)%4],iron,.77);
   }
   for(let j=-i%2;j<11;j+=2){
    const y=Math.max(j*4,0),y2=Math.min(43,(j+2)*4);
    if(y<y2)side(35,y,i*3.8,y2-y,3.8,(i+j)%3?'#5c6e6c':'#495d60',iron,.8);
   }
  }
  path([[0,0,23],[17.5,0,36],[35,0,23]],'#77837d');
  for(const z of [23,27,31]){
   const w=(36-z)*1.32;
   line([[17.5-w,0,z],[17.5+w,0,z]],iron,.9);
  }
  front(11,-1,0,13,17,ink);front(12,-1,0,11,16,bark);
  for(const x of [15,18,21])line([[x,-1,0],[x,-1,16]],wood,1);
  for(const z of [3,13])front(12,-1,z,11,1.5,iron);
  line([[20,-1,8],[21,-1,8]],gold,1.7);
  block(10,-5,0,15,4,1.5,steel,iron,frost);
  path([[-3,-3,21],[-3,46,21],[17.5,46,37],[17.5,-3,37]],snow);
  path([[17.5,-3,37],[17.5,46,37],[38,46,21],[38,-3,21]],frost);
  path([[17.5,-3,37],[17.5,46,37],[36,46,23],[34,39,25],[37,32,22],[35,21,24],[37,11,22],[35,-3,24]],snow,null);
  // A break in the near roof slope and the stone stack above the fireplace.
  path([[21,10,34],[26,10,30],[26,7,30],[33,7,25],[33,16,25],[31,16,27],[31,20,27],[23,20,33],[23,16,33],[20,15,35]],ink);
  line([[21,10,34],[26,10,30],[26,7,30],[33,7,25]],bark,1.4);
  line([[20,14,35],[33,14,25]],wood,1.4);
  beam([[-3,-3,21],[17.5,-3,37],[38,-3,21],[38,46,21]],bark,2.5);
  line([[-3,-3,22.5],[17.5,-3,38.5],[38,-3,22.5],[38,46,22.5]],snow,1.6);
  block(23,33,31,8,7,16,'#807868',steel,ink);
  for(const z of [35,39,43])line([[23,33,z],[31,33,z],[31,40,z]],iron,1.1);
  cap(23,33,47,8,7);lid(24,34,49.8,6,5,ink);
 }
 function airportTerminal(){
  // Low terminal with the gable end facing the control tower.
  const cream='#e2d4b4',shade='#a79679';
  block(0,0,0,59,31,20,cream,shade,steel);
  front(0,0,0,59,2.5,steel);side(59,0,0,31,2.5,iron);
  for(const x of [3,20,38,56])front(x,0,2.5,1.3,17,wood,bark,.65);
  for(const x of [6,23,41]){
   front(x,0,5,12,10,iron);
   for(let j=0;j<2;j++)front(x+1+5.4*j,0,6,4.7,8,j?blue:'#b0d1cb',ink,.8);
   line([[x-.4,0,5],[x+12.4,0,5]],frost,1.1);
  }
  side(59,16,0,9,15,bark);
  side(59,17,1,7,12.5,iron);
  side(59,18,8,5,4,blue);
  side(59,9,4,4,9,iron);
  ridge(0,0,20,59,31,6,shade,iron);
  // Sheltered strip along the passenger side, distinct from the main hangar.
  for(const x of [1,20,39,58])beam([[x,-6,0],[x,-6,16]],iron,1.35);
  block(-1,-8,16,61,8,1.8,bark,maroon,frost);
  lid(-1,-8,18,61,8,snow);
  path([[58,-1,0],[60,-3,0],[59,9,0],[60,14,0],[58,8,2]],frost,ink,.6);
 }
 function langstonMill(){
  // Stepped concentrator built into the hillside, short metal roofs,
  // groups of dark windows, braced frame and enclosed sloping gallery.
  const rust='#ad623b',ore='#c5945c',shadow='#735138';
  for(let i=3;i>=0;i--){
   const y=i*16,h=25+i*14;
   block(0,y,0,52,16,h,ore,shadow,iron);
   front(0,y,h-12,52,1.8,rust,bark,.7);
   for(let j=0;j<4;j++){
    const x=3+j*12;
    front(x,y,h-9,9,6.6,iron,ink,.9);
    front(x+.9,y,h-8.3,3.3,5,steel,ink,.6);
    front(x+4.9,y,h-8.3,3.2,5,blue,ink,.6);
   }
   for(const a of [2,9])side(52,y+a,h-9,5,6.2,iron);
   for(const b of [0,14])side(52,y+b,0,1.8,h-12,rust,bark,.5);
   side(52,y,0,16,4,steel);
   block(-1,y-1,h-1,54,18,2,bark,iron,frost);
   cap(-1,y-1,h+1,54,18);
  }
  front(0,0,0,52,5,steel);
  for(const x of [4,18,32,46])front(x,0,0,2,13,rust);
  front(21,0,0,10,12,iron);
  line([[21,0,7],[31,0,7]],steel,1);
  for(const b of [0,15,30])line([[52,b+15,6],[52,b,18]],bark,1.4);
  // Open lattice on the tall outer bay.
  for(const y of [42,56])beam([[53,y,1],[53,y,60]],rust,2);
  for(let j=0;j<4;j++){
   const h=3+14*j;
   line([[53,42,h],[53,56,h+14]],pine,1.2);
   line([[53,56,h],[53,42,h+14]],pine,1.2);
   beam([[53,42,h],[53,56,h]],wood,1.3);
  }
  block(52,41,57,4,16,2,rust,bark,snow);
  for(const x of [68,83])beam([[x,36,0],[x,36,35-(x-52)*.69]],rust,1.75);
  path([[52,36,30],[84,36,8],[84,36,15],[52,36,37]],ore);
  path([[52,36,37],[84,36,15],[84,43,15],[52,43,37]],snow);
  side(84,36,8,7,7,shadow);
  for(let i=1;i<5;i++){
   const x=52+i*6,h=30-i*4.125;
   line([[x,36,h],[x,36,h+7]],bark,.9);
  }
 }
 function bitterMarshRuin(){
  // Same proportions, foundation, horizontal boards and palette as BPS
  // lake-buildings.cabin('ice'), drawn at 2x. Schematic, not a floor plan.
  const face='#bb6d43',shade='#664335',trim='#753e27';
  block(-2,-2,0,50,54,4,iron,ink,wood);
  block(-4,-6,0,54,6,3.6,ink,iron,frost);
  for(let i=0;i<8;i++)lid(0,i*6.25,4,46,6.25,i%2?pine:'#c18954',bark,.65);
  lid(0,39,4,46,10,frost);
  path([[0,0,4],[12,0,4],[7,4,4],[6,14,4],[3,15,4],[4,32,4],[12,44,4],[0,48,4]],snow,null);
  // Two broken back walls, horizontal siding, splintered edges.
  path([[0,50,4],[0,50,35],[16,50,35],[17,50,27],[21,50,29],[21,50,24],[36,50,24],[39,50,17],[46,50,17],[46,50,4]],face);
  path([[0,0,4],[0,0,12],[0,8,12],[0,13,16],[0,12,22],[0,29,22],[0,32,26],[0,30,30],[0,39,30],[0,40,35],[0,50,35],[0,50,4]],shade);
  for(const [z,x,y] of [[10,46,0],[16,46,13],[22,36,29],[28,16,31]]){
   line([[0,50,z],[x,50,z]],trim,1.15);line([[0,50,z],[0,y,z]],ink,1);
  }
  for(const [x,y,z] of [[1,49,37],[1,15,23],[45,49,20]])beam([[x,y,4],[x,y,z]],wood,2.4);
  line([[0,40,35],[0,50,35],[16,50,35]],snow,2.45);
  line([[0,12,22],[0,29,22]],frost,2.25);
  line([[22,50,24],[35,50,24]],frost,2);
  // Metal stove with cold flue. No fire, loot or active state is implied.
  for(const x of [25,38])beam([[x,29,4],[x,29,9]],iron,2);
  block(23,28,8,17,14,12,iron,ink,steel);
  front(25,27.7,10,12,7,ink,steel,1);
  line([[34,27.5,15],[37,27.5,15]],frost,1.15);
  block(22,27,19,19,16,2,steel,iron,steel);
  block(32,34,21,6,6,21,steel,iron,ink);
  block(31,33,40,8,8,2,iron,ink,steel);
  lid(32,34,42.5,6,6,ink);
  // Ice hole, on the same board deck as the normal hut.
  const [u,v]=project([16,16,4]);
  oval(u,v,10,5.25,frost,ink,1.65);
  oval(u+.6,v+.3,7.3,3.35,'#193d48',ink,.85);
  line([[u-4,v],[u-1,v-.9],[u+2,v-.6]],blue,1.05);
  // Low near wall keeps the interior visible at legend scale.
  path([[46,0,4],[46,0,12],[46,13,12],[46,17,9],[46,20,11],[46,30,11],[46,31,16],[46,46,16],[46,50,20],[46,50,4]],shade);
  front(29,0,4,17,7,face);front(0,0,4,6,9,face);
  line([[46,32,16],[46,46,16]],frost,2.1);
  line([[29,0,11],[46,0,11],[46,13,11]],snow,1.85);
  beam([[45,0,4],[45,0,15]],pine,1.8);
 }
 function miltonBank(){
  // Red brick, boarded windows and the broad, dark fascia of Milton Credit Union.
  block(0,0,0,59,32,24,'#ae5944','#763f37',iron);
  front(0,0,0,59,3,steel);side(59,0,0,32,3,iron);
  for(let i=1;i<7;i++){
   const h=3+3*i;
   line([[.6,0,h],[58.4,0,h]],'#803d30',.65);
   line([[59,.5,h],[59,31.5,h]],'#503536',.7);
   for(let j=i%2?4:8;j<31;j+=8)line([[59,j,h],[59,j,h-2.6]],'#553536',.6);
  }
  for(const x of [4,41]){
   front(x,0,4,14,16,iron,ink,1.8);
   front(x+.8,0,15,12.4,3,blue);
   for(const h of [5,10,14]){
    const tilt=h===10?-1.5:1;
    path([[x-1,0,h],[x+15,0,h+tilt],[x+15,0,h+tilt+3],[x-1,0,h+3]],h===10?wood:bark);
   }
   line([[x-1,0,4],[x+14,0,4]],frost,1.6);
  }
  front(21,0,3,17,18,iron,ink,1.8);
  for(const x of [22,30]){
   front(x,0,4,7,16,steel);front(x+1,0,10,5,8,ink);
   line([[x+2,0,16],[x+4,0,17]],blue,1);
   line([[x+2,0,8],[x+5,0,8]],gold,1.3);
  }
  steps(20,0,19,3);
  block(-1,-1,22,61,34,11,iron,ink,steel);
  front(-1,-1,22,61,2,ink);
  cap(-1,-1,33,61,34);
  front(13,-1,22,33,11,maroon);
  front(14,-1,23,31,9,red,null);
  // Letterforms drawn on the facade to keep their perspective at every zoom.
  const letters=[[[0,0],[0,4],[2,1.6],[4,4],[4,0]],[[6,0],[6,4]],
   [[8,4],[8,0],[11,0]],[[12,4],[16,4]],[[14,4],[14,0]],
   [[18,0],[18,4],[21,4],[21,0],[18,0]],[[23,0],[23,4],[26,0],[26,4]]];
  for(const glyph of letters)line(glyph.map(([x,z])=>[16.5+x,-1,z+27]),snow,1.05);
  for(const x of [18,31])line([[x,-1,24.8],[x+10,-1,24.8]],gold,1.2);
 }
 function miltonPost(){
  // Recessed left wing and a projecting stone clock tower on the right.
  block(0,0,0,61,33,24,'#a67854',bark,iron);
  front(0,0,0,34,4,steel);side(61,0,0,33,4,iron);
  for(let i=1;i<5;i++){
   line([[.6,0,4+i*4],[32,0,4+i*4]],'#785340',.75);
   line([[61,8,4+i*4],[61,32,4+i*4]],'#493130',.75);
  }
  for(const x of [4,13,22])windowAt(x,0,8,7.5,12,x===22?blue:iron);
  block(-1,-1,23,63,35,3.8,iron,steel,iron);cap(-1,-1,26.8,63,35);
  block(32,-6,0,30,19,41,'#beae8e',steel,iron);
  for(let i=1;i<8;i++){
   line([[33,-6,5*i],[61,-6,5*i]],'#887960',.65);
   line([[62,-5,5*i],[62,12,5*i]],iron,.7);
  }
  front(36,-6,4,22,33,'#887960',iron,1.5);
  for(const x of [32,58]){
   front(x,-6,0,4,40,'#d7c6a0');
   for(let j=1;j<8;j++)line([[x,-6,5*j],[x+4,-6,5*j]],'#887960',.65);
  }
  front(38,-6,4,18,16,iron,ink,1.6);
  for(const x of [39,47.5]){
   front(x,-6,5,7.5,14,steel);
   front(x+1,-6,10,5.5,8,ink);
   line([[x+2,-6,15],[x+5,-6,16]],blue,1);
  }
  front(37,-6,20,20,2.4,frost);
  const clock=[];
  for(let i=0;i<36;i++){
   const a=i*Math.PI/18;clock.push([47+6.6*Math.cos(a),-6,29.8+6.6*Math.sin(a)]);
  }
  path(clock,snow,iron,2.3);
  line([[44,-6,32],[47,-6,29.8],[48.5,-6,34]],ink,1.7);
  block(31,-7,38,32,21,4.2,steel,iron,frost);cap(31,-7,42.2,32,21);
  steps(36,-6,22,4);
 }

 function blackrockFort(){
  // A compact illustration of the prison, not a plan of its courtyards.
  const stone='#53636c',shade='#2f3d48',edge='#9babae',mist='#9cc2c8',glass='#8acbd5';
  function guardTower(x,y){
   block(x-5,y-5,0,10,10,28,stone,shade,iron);
   for(const z of [6,12,18,24]){
    front(x-5,y-5,z,10,.7,iron,null);
    side(x+5,y-5,z,10,1,iron,null);
   }
   for(const k of [-3,2])front(x+k,y-5,19,1.4,4,ink,null);
   block(x-9,y-9,27,18,18,2,iron,ink,snow);
   block(x-5.5,y-5.5,29,11,11,13,shade,iron,ink);
   front(x-5,y-5.5,33,10,6,glass);side(x+5.5,y-5,33,10,6,blue);
   line([[x,y-5.5,33],[x,y-5.5,39]],ink,1);
   line([[x+5.5,y,33],[x+5.5,y,39]],ink,1);
   for(const k of [-9,0,9]){
    line([[x+k,y-9,29],[x+k,y-9,33]],ink,1.15);
    if(k!==-9)line([[x+9,y+k,29],[x+9,y+k,33]],ink,1.15);
   }
   line([[x-9,y-9,33],[x+9,y-9,33],[x+9,y+9,33]],ink,1.3);
   block(x-9,y-9,41,18,18,1.4,iron,ink,steel);
   const peak=[x,y,50],corner=[x+10,y-10,42];
   path([[x-10,y-10,42],corner,peak],snow);
   path([corner,[x+10,y+10,42],peak],frost);
   line([[x-3,y+1,47],[x-3,y+1,50]],ink,1.5);
  }
  function wall(x,y,length,across){
   const point=(k,z)=>across?[x+k,y,z]:[x,y+k,z];
   path([point(0,0),point(length,0),point(length,15),point(0,15)],across?stone:shade);
   const count=Math.round(length/10);
   for(let i=1;i<count;i++){
    const k=length*i/count;
    line([point(k,0),point(k,15)],ink,3.8);
    line([point(k,0),point(k,15)],across?edge:steel,2.1);
    line([point(k,15),point(k-1,18)],ink,.9);
   }
   const turns=Math.ceil(length/5);
   for(let j=0;j<turns;j++){
    const k=length*j/turns;
    line([point(k,15),point(k+2.7,19),point(k+4.8,15)],ink,.95);
   }
   line([point(0,17),point(length,17)],iron,.85);
   beam([point(0,15),point(length,15)],across?snow:mist,1.8);
  }
  function cellBlock(x,y,w,d,h){
   block(x,y,0,w,d,h,stone,shade,iron);
   for(let z=6;z<h-3;z+=9){
    for(let i=3;i<w-3;i+=7){
     front(x+i,y,z,4,5,ink);
     line([[x+i+2,y,z+1],[x+i+2,y,z+4]],steel,1);
    }
    for(let i=3;i<d-3;i+=7)side(x+w,y+i,z,4,5,ink);
   }
   front(x,y,h-2,w,2,iron);cap(x,y,h,w,d);
  }
  // Stone perimeter and snow-covered exercise yard seen beyond the main gate.
  lid(0,0,0,96,63,frost);
  wall(0,0,63,false);wall(0,63,96,true);
  guardTower(0,63);
  cellBlock(12,38,65,18,24);
  block(16,43,26.6,6,6,5,stone,iron,steel);cap(16,43,31.6,6,6);
  cellBlock(11,16,19,23,15);

  path([[29,0,0],[61,0,0],[48,38,0],[34,38,0]],mist,null);
  for(const x of [33,59]){
   line([[x,3,11],[x,33,11]],ink,1.4);
   for(let y=3;y<=33;y+=5)line([[x,y,0],[x,y,13]],iron,1.3);
   for(const z of [4,8])line([[x,3,z],[x,33,z]],steel,.85);
  }
  wall(96,0,58,false);
  guardTower(96,63);
  wall(0,0,27,true);wall(68,0,28,true);
  // Twin barred leaves, cross bracing and a trussed header.
  for(const x of [30,45]){
   front(x,0,0,15,14,mist,ink,1.4);
   for(let i=3;i<15;i+=3)line([[x+i,0,0],[x+i,0,14]],iron,.9);
   line([[x,0,0],[x+15,0,14]],ink,1.4);
   line([[x,0,14],[x+15,0,0]],ink,1.4);
  }
  for(let x=30;x<60;x+=6)line([[x,0,14],[x+3,0,18],[x+6,0,14]],ink,1.35);
  beam([[30,0,18],[60,0,18]],frost,1.2);
  block(23,-2,0,7,8,21,stone,shade,steel);cap(23,-2,21,7,8);
  block(60,-4,0,18,13,21,stone,shade,steel);cap(60,-4,21,18,13);
  for(const x of [62,71])windowAt(x,-4,12,5,5,blue);
  front(65,-4,1,7,9,iron);front(66,-4,6,5,3,ink);
  line([[64,-4,10],[73,-4,10]],snow,1.5);
  for(const x of [60,67.5,75])block(x,-4,22,3,4,3,edge,steel,snow);
  // The flag is in the image plane, like the cloth in the wind.
  const [u,v]=project([63,1,44]);
  beam([[63,1,23],[63,1,44]],edge,1);
  path([[u,v+1],[u-7,v+2],[u-14,v],[u-21,v+1],[u-21,v+12],[u-14,v+11],[u-7,v+13],[u,v+12]],red,ink,1.3);
  path([[u-5,v+2],[u-10,v+1.5],[u-16,v+1],[u-16,v+10.7],[u-10,v+11.5],[u-5,v+12]],snow,null);
  path([[u-10.5,v+3],[u-9,v+6],[u-7,v+5],[u-8,v+8],[u-10,v+8],[u-10.5,v+10],[u-11,v+8],[u-13,v+8],[u-14,v+5],[u-12,v+6]],red,null);
  guardTower(0,0);guardTower(96,0);
 }

 function annaDepot(){
  // Schematic repair bay. The industrial glazing, wall ribs and hoist
  // follow the Iron Road workshop view. Exterior proportions are symbolic.
  const metal='#557781',dark='#344f5b',rust='#a45b40',trim='#e89554',glass='#92c6ce';
  block(0,0,0,50,68,34,metal,dark,iron);
  front(0,0,0,50,4,iron);side(50,0,0,68,4,ink);
  for(let y=2;y<68;y+=3)line([[50,y,4],[50,y,32]],iron,.7);
  for(let x=2;x<50;x+=3)line([[x,0,4],[x,0,33]],dark,.8);
  // High windows and the braced uprights between bays.
  for(let i=0;i<4;i++){
   const y=4+i*16;
   side(50,y,18,12,12,glass,ink,1.8);
   for(const d of [3,6,9]){
    line([[50,y+d,18],[50,y+d,30]],iron,.95);
    line([[50,y,18+d],[50,y+12,18+d]],iron,.95);
   }
   line([[50,y-.5,18],[50,y+12.5,18]],frost,1.4);
   if(i<3){
    side(50,y+12,3,4,30,bark);
    for(const z of [4,11,18,25]){
     line([[50,y+12,z],[50,y+16,z+6]],pine,.85);
     line([[50,y+16,z],[50,y+12,z+6]],pine,.85);
    }
   }
  }
  for(const y of [0,65])side(50,y,1,3,33,rust);
  // A single, tall train doorway, with the rails receding into the bay.
  front(9,0,0,32,31,ink);
  path([[9,0,0],[9,0,30],[17,0,28],[17,0,9]],iron,null);
  path([[9,0,0],[17,0,9],[41,0,9],[41,0,0]],dark,null);
  for(let y=-20;y<=7;y+=4)
   line([[14,y,0],[36,y,0]],ink,3.8);
  for(let y=-20;y<=7;y+=4)
   line([[14,y,0],[36,y,0]],y<0?wood:bark,2);
  for(const x of [18,32]){
   beam([[x,-22,0],[x,9,0]],'#a8c9cd',1.7);
   line([[x,-22,.5],[x,0,.5]],snow,.95);
  }
  for(const x of [6,41]){
   front(x,0,0,3,32,rust);
   line([[x+.7,0,1],[x+.7,0,31]],trim,1.15);
  }
  beam([[6,0,31],[44,0,31]],rust,2.4);
  line([[25,0,30],[25,0,22]],'#a8c9cd',1.25);
  path([[22,0,24],[28,0,24],[28,0,21],[25,0,18],[22,0,21]],trim);
  line([[25,0,19],[25,0,16.5],[23,0,15.8],[22,0,14.5],[22.5,0,12.8],[24.5,0,12],[26,0,12.5],[27.5,0,14.5]],pine,1.7);
  path([[0,0,34],[25,0,47],[50,0,34]],metal);
  line([[1,0,34],[49,0,34]],iron,2.5);
  // The gable runs along the track, perpendicular to a standard cabin roof.
  path([[-2,-2,34],[25,-2,48],[25,70,48],[-2,70,34]],snow);
  path([[25,-2,48],[52,-2,34],[52,70,34],[25,70,48]],frost);
  path([[25,-2,48],[47,-2,36.6],[43,14,38.7],[48,30,36.1],
   [45,42,37.6],[50,58,35],[50,70,35],[25,70,48]],snow,null);
  beam([[-2,-2,34],[25,-2,48],[52,-2,34],[52,70,34]],rust,1.9);
  line([[25,-2,48],[25,70,48]],frost,1.35);
 }

 function foresterRuin(){
  const cedar='#a05736',pitch='#503934',end='#e9ae6e',char='#372f2e';
  // Split sill, exposed floorboards and banks of drifted snow.
  block(-1,-1,0,70,44,4,pitch,iron,bark);
  for(let i=0;i<8;i++)lid(0,5.25*i,4,68,5.25,i%2?'#b07b50':'#bf8859',pitch,.66);
  path([[0,-1,4],[25,-1,4],[29,4,4],[22,4,4],[16,8,4],[7,7,4],[4,24,4],[0,23,4]],frost,null);
  path([[26,-1,4],[66,-1,4],[68,33,4],[60,26,4],[54,14,4],[47,12,4],[42,8,4],[35,9,4]],snow,null);
  // The surviving timber corner. The two sides have different break lines.
  path([[0,42,4],[0,42,36],[23,42,36],[28,42,31],[26,42,29],
        [37,42,29],[33,42,24],[46,42,24],[46,42,19],[58,42,19],
        [55,42,13],[68,42,13],[68,42,4]],cedar);
  path([[0,0,4],[0,0,10],[0,9,10],[0,7,15],[0,14,15],[0,11,21],
        [0,19,21],[0,19,26],[0,25,26],[0,23,31],[0,29,36],[0,42,36],[0,42,4]],pitch);
  for(const [z,x,y] of [[10,67,0],[15,56,8],[20,45,13],[25,32,19],[30,25,24]]){
   line([[0,42,z],[x,42,z]],pitch,1.15);
   line([[0,y,z],[0,42,z]],char,1.05);
  }
  for(const [x,y,z] of [[0,41,38],[1,17,26],[25,41,33],[67,41,17]]){
   beam([[x,y,4],[x,y,z]],wood,3.2);
   line([[x,y,z],[x+2,y,z]],snow,2.1);
  }
  line([[0,27,36],[0,42,36],[21,42,36]],snow,3.4);
  line([[0,9,15],[0,14,15]],frost,1.7);
  line([[27,42,29],[35,42,29]],frost,2.4);
  line([[38,42,24],[46,42,24]],snow,2.2);
  // A single broken rafter makes the open roof readable on the small key.
  beam([[0,39,35],[0,22,44],[0,15,40]],bark,3.4);
  line([[0,40,37],[0,22,46],[0,16,42]],snow,2.2);
  beam([[0,22,44],[15,22,44]],pitch,3);
  line([[0,22,46],[14,22,46]],frost,1.8);
  // A sheltered bed, with a folded blanket and a light pillow at the head.
  block(5,6,5,18,31,5,bark,iron,frost);
  block(5,6,10,18,31,2,frost,steel,snow);
  block(5,6,12,18,21,2,maroon,'#854232','#be5c38');
  lid(5,20,14,18,4,'#e5a060',maroon,.72);
  block(7,29,12,13,6,2,frost,blue,snow);
  beam([[5,6,6],[5,6,14]],pine,1.9);
  beam([[23,6,6],[23,6,14]],pine,1.9);
  beam([[5,6,11],[23,6,11]],wood,2.4);
  // Cold cast-iron stove. Two rings, a short pipe and a soot-black firebox.
  lid(36,14,4.2,27,25,iron);
  for(const x of [40,57])beam([[x,20,4],[x,20,10]],iron,2.8);
  block(38,19,8,22,16,13,iron,ink,steel);
  front(41,18.8,11,14,7,ink,steel,1.2);
  line([[52,18.4,16],[56,18.4,16]],end,1.45);
  block(37,18,21,24,18,2,steel,iron,'#749598');
  for(const x of [43.5,54.5]){
   const [u,v]=project([x,23.5,23]);
   oval(u,v,4.3,2.15,iron,ink,1.1);oval(u,v,2.35,1,ink,steel,.8);
  }
  block(50,29,23,5,5,26,steel,iron,ink);
  line([[51,29,26],[51,29,47]],'#a7c7c6',1);
  block(49,28,47,7,7,2,iron,ink,steel);
  lid(50,29,49,5,5,ink);
  // Projecting snapped ends, not a complete front or a closed doorway.
  path([[68,0,4],[68,0,8],[68,13,8],[68,10,13],[68,26,13],[68,32,18],
        [68,38,18],[68,38,13],[68,42,13],[68,42,4]],pitch);
  line([[68,10,13],[68,25,13]],snow,2.5);
  line([[68,30,18],[68,38,18]],frost,2);
  beam([[0,0,6],[11,0,6]],wood,3.8);
  beam([[47,0,5],[68,0,5]],cedar,3.7);
  line([[47,0,7],[66,0,7],[68,10,8]],snow,2.35);
  beam([[39,-5,1],[59,2,10]],bark,3.1);
  line([[41,-5,3],[59,2,12]],end,1.15);
 }

 switch(type){
  case 'annaDepot':annaDepot();break;
  case 'foresterRuin':foresterRuin();break;
  case 'thomsonHall':thomsonHall();break;
  case 'orcaFuel':orcaFuel();break;
  case 'passRefugeA':case 'passRefugeB':case 'passRefugeC':passRefuge(type.slice(-1));break;
  case 'canneryDoor':canneryDoor();break;
  case 'spenceBarn':spenceBarn();break;
  case 'summitStoneHut':summitStoneHut();break;
  case 'airportTerminal':airportTerminal();break;
  case 'langstonMill':langstonMill();break;
  case 'bitterMarshRuin':bitterMarshRuin();break;
  case 'miltonBank':miltonBank();break;
  case 'miltonPost':miltonPost();break;
  case 'comms':radio();break;
  case 'radar':station();break;
  case 'lightAircraft':lightAircraft();break;
  case 'plane':wreck();break;
  case 'wing':airfoil();break;
  case 'engine':jet();break;
  case 'hangar':hangar();break;
  case 'airport':control();break;
  case 'prison':blackrockFort();break;
  case 'mine':hollow(true);break;
  case 'headframe':hoist();break;
  case 'farm':house(false);break;
  case 'redBarn':barn();break;
  case 'lodge':house(true);break;
  case 'tent':camp();break;
  case 'cave':hollow(false);break;
  default:return null;
 }
 const scale=4,pad=1;
 const canvas=surface(Math.ceil((right-left+2*pad)*scale),Math.ceil((bottom-top+2*pad)*scale));
 const g=canvas.getContext('2d');
 g.scale(scale,scale);g.translate(pad-left,pad-top);g.lineJoin='round';g.lineCap='round';
 g.strokeStyle='#0a2328';g.lineWidth=4;
 for(const [d,c] of layers)if(c)g.stroke(d);
 for(const [d,c,s,w] of layers){
  if(c){g.fillStyle=c;g.fill(d)}
  if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(d)}
 }
 mountainPrints.set(type,canvas);
 return canvas;
}

