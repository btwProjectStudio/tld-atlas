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
 switch(type){
  case 'comms':radio();break;
  case 'radar':station();break;
  case 'plane':wreck();break;
  case 'wing':airfoil();break;
  case 'engine':jet();break;
  case 'hangar':hangar();break;
  case 'airport':control();break;
  case 'prison':jail();break;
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
