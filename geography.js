'use strict';
// Local sheet units, 0 to 100. Only streams, railways and roads.
// Coastlines, lakes and relief come from the separate contour layers.
const survey={
 3:["M17 52C24 50 25 47 30 47S36 45 39 42 M90 16L86 21 85 27Q78 29 81 35L81 39C65 45 88 47 83 51L78 57 80 66","M47 95L56 45Q57 37 65 33L77 24Q80 22 91 23L98 21",""],
 4:["M14 5L13 16 6 22Q1 25 10 32L8 45 12 49 19 52","","M18 61L22 40 31 33 37 27 41 19 49 22 53 20 65 24 72 28 77 29 86 40Q94 54 88 70L82 81 81 94"],
 5:["M12 25L24 22 32 17Q39 15 46 26T62 39L73 36 90 4 M72 37Q83 36 85 51Q83 60 75 58T64 64L58 69 44 70 38 73 M84 53L82 66 77 81 76 96 M48 32L42 49 40 60 42 68 32 98 M15 25Q10 32 15 44T5 51","","M2 51L13 56 22 58 39 60 55 61 62 67 68 78 80 82 88 62 97 60"],
 6:["","","M7 59L26 57Q42 69 50 62L57 53 57 33Q52 19 67 9"],
 7:["M18 8L19 15 13 26 21 38 12 51 20 61 31 63 43 75","",""],
 8:["M32 5Q33 15 41 35 M19 52L37 39 69 56 76 48","M4 48Q26 43 39 44L48 46Q56 47 69 44L96 36",""],
 9:["M4 61L12 82","M14 90L33 94Q44 95 55 79L95 79","M24 10L36 24 39 41 24 57 32 92"],
 10:["M19 16L22 19Q28 21 31 19L35 25Q29 28 31 33T27 44L24 48 28 55 25 61 29 67 25 74 M29 57Q31 61 39 63L45 70 48 73 M37 26Q39 23 45 21 M82 18L81 12 79 11 83 21 80 25 75 29 M70 70Q75 65 84 63","","M18 10L20 14Q23 19 29 17L35 15 38 18 50 18 56 18Q70 19 72 21L76 23 80 20 84 20 88 19 93 18 M37 17Q43 19 43 23L44 33 45 40 43 45 48 47 53 49Q57 54 62 55 M43 32L49 31 53 34 52 40 46 40 M44 36L37 35 33 38 24 39 19 40 8 39 M49 47L42 52 40 54 34 56"],
 11:["M8 51Q26 39 26 48L34 37 51 48 59 45 74 51 89 45 M50 6L58 17 56 39 60 47 M52 10L43 18 44 30 50 47 M10 95L12 83 9 74 20 74","",""],
 12:["M10 59L16 40 30 33 31 20 40 19 44 34 M29 24L36 30 32 45 M40 18L40 12 54 19 65 10 M31 60L28 32 19 48 M48 43L46 29 40 18 M73 80L70 68 83 48 80 33 96 23","","M14 62Q41 75 62 58L77 52 89 60"],
 13:["M30 12L33 22 48 38 57 39 61 37 66 42 65 54 77 64 84 70 82 79 92 83","",""],
 14:["M10 93L16 81 25 50 35 39 34 19 21 13 M42 50L55 43 64 32 73 25 76 8 M24 82L36 85 43 90 51 89","","M22 29L33 29 24 34 20 47 11 65 18 73 39 80 46 63 42 53 55 42 73 19 75 8 87 9 93 42 78 45 77 60 72 64 63 54 60 70"],
 15:["M85 33L84 29","M54 8L44 24 M58 31L73 26 84 7 M68 37L80 25 M70 49L71 63 M83 13Q93 10 93 5 M69 55L75 81 87 96",""],
 16:["M25 3L35 6 M59 39L51 56 46 59 44 69 38 76 35 68 27 73 M10 74L14 76","","M7 79L21 80 33 69 46 50 42 43 21 33 18 18 26 7 M14 88L37 79 49 70"],
 17:["M8 14L11 29 8 43 16 54 19 69 33 77 44 82 M51 11L43 14 39 23 M65 25L71 35 85 45","","M28 34L44 30 62 27 73 34 78 44 75 63 83 76 93 86 M43 32L47 42 45 60 35 71"],
 18:["M15 13Q20 9 25 19 M58 29L62 26 M36 65L35 68 38 70 36 73 38 79 34 81 M61 70L69 70Q79 67 82 66L86 67 M3 32L7 35 10 35 12 41","","M36 99Q39 91 35 86L38 80 38 75 34 72Q33 68 36 64L43 58Q48 56 52 49L54 44 61 40 68 39 68 33 67 27 69 20 75 15Q79 13 85 13 M26 25L31 28 30 31 27 34 M28 71L32 72 34 72"],
 19:["M22 59L26 66 M59 70L70 70","M18 45Q37 45 37 55L53 64 67 76 M23 44L51 44",""],
 21:["M3 12L13 38 21 54 30 51 38 60","M3 54L7 42Q13 23 17 38S27 44 32 46M34 46L45 29 51 27 60 14 M70 24Q74 37 80 18T96 38L94 54",""],
 22:["M22 14L29 19 35 13 42 14 M52 13Q67 34 91 26","","M26 96L32 89 37 92 55 87"],
 23:["","","M4 34Q8 31 9 22L20 19 33 15Q43 15 46 31L51 44Q59 50 69 36L74 28 79 27 86 34"],
 24:["M66 0L62 10 65 13 59 19 59 30 M46 73L57 75 59 91","","M60 28Q63 15 78 19 M80 33L87 41 77 53 58 70 53 84 55 93 M46 61L53 65 61 61 71 65"],
 25:["M42 9L40 27 42 47 37 87","M7 91Q15 72 10 61L9 39 29 38 41 38 50 58 66 63 77 67Q89 62 92 31",""]
};
// An independent path per level. Survey positions stay in original regional coordinates.
const ridgesByRegion={}, shell={}, tinyAreas={};
function roundedSurvey(s,scale=0.28){
 if(!s)return null;
 const shape=new Path2D();
 for(const path of s.split('M').slice(1)){
  const a=path.split('Z')[0].trim().split(' ').map(Number),n=a.length;
  shape.moveTo((a[0]+a[n-2])/2,(a[1]+a[n-1])/2);
  for(let i=0;i<n;i+=2){
   const u=a[i],v=a[i+1],x=a[(i+2)%n],y=a[(i+3)%n];
   shape.lineTo(u+scale*(a[(i+n-2)%n]-u),v+scale*(a[(i+n-1)%n]-v));
   shape.quadraticCurveTo(u,v,u+scale*(x-u),v+scale*(y-v));
  }
  shape.closePath();
 }
 return shape;
}
function buildSurvey(){
 const rows={};
 for(const k of K){
  const [,,width,height]=A.boxes[k],mx=new DOMMatrix().scale(width/100,height/100);
  const local=d=>{if(!d)return null;const p=new Path2D();p.addPath(new Path2D(d),mx);return p};
  const [base,lake,shelf,high,deep,cliff]=landforms[k];
  const major=d=>d.split('M').filter(t=>t.length>140).map(t=>'M'+t).join('');
  const hull=base.split('M').sort((a,b)=>b.length-a.length)[0];
  const main=roundedSurvey(base),water=roundedSurvey(lake);
  shell[k]=roundedSurvey('M'+hull);
  tinyAreas[k]=[roundedSurvey(major(base))||main,roundedSurvey(major(lake))];
  ridgesByRegion[k]=[roundedSurvey(shelf),roundedSurvey(high),roundedSurvey(deep),roundedSurvey(cliff)];
  rows[k]=[main,water,...survey[k].map(local)];
 }
 return rows;
}
const terrain=buildSurvey();
function shadeCliffs(k,overview){
 const [first,second,,steep]=ridgesByRegion[k];
 if(steep&&!overview){
  fill(steep,day?'#849893':'#3e535c');
  ctx.save();ctx.clip(steep,'evenodd');
  line(steep,day?'#4562565c':'#182c3882',62);
  line(steep,day?'#415851':'#112b36',Math.max(3,1.6/z));
  ctx.restore();
 }
 for(const [d,shade] of [[first,day?'#aac2a6':'#41685c'],[second,day?'#93aba7':'#4c7474']]){
  if(!d)continue;
  fill(d,shade);line(d,day?'#638579':'#86b4a9',Math.max(1.5,.9/z));
  if(!overview){
   ctx.save();ctx.clip(d,'evenodd');line(d,day?'#2435373d':'#032f394f',30,[1/z,4/z]);ctx.restore();
  }
 }
}

