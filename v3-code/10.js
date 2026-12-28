
'use strict';
// BPS controls. Coordinates are on a 24-unit sheet with round stroke ends.
// Open corners and clipped tips stay legible in the small toolbar.
const strokes={
 shelter:'M2 11.5 12 3l10 8.5M5 10v10h14V10M10 20v-6h4v6M16 6V3h3v6',
 signal:'M7 6H18Q20 6 20 8V20Q20 22 18 22H7Q5 22 5 20V8Q5 6 7 6Z M8 6L5 2 M8 10H17V13H8Z M8 16H11 M8 19H11 M15 18Q15 16 17 17Q18 19 16 19Z',
 map:'M2.5 3.5L12 6.5L21.5 3.5V17.5L12 21L2.5 18Z M12 6.5V21 M5.5 10L8.5 12.5 M15.5 14L18.5 10',
 world:'M12 2.5C17.5 2.5 21.5 6.5 21.5 12C21.5 17.5 17.5 21.5 12 21.5C6.5 21.5 2.5 17.5 2.5 12C2.5 6.5 6.5 2.5 12 2.5Z M9 3C6.5 11 10 18.5 15 21 M9 3C14 5.5 17.5 13 15 21 M3 15L21 9',
 list:'M3 5H5V7H3Z M9 6H21 M3 11H5V13H3Z M9 12H18 M3 17H5V19H3Z M9 18H20',
 book:'M5 5L7 3H20V21H5Z M3 8H7 M3 13H7 M3 18H7 M11 3V11L13.5 9L16 11V3 M11 16H16',
 route:'M7 18Q7 21 4.5 21Q2 21 2 18.5Q2 16 4.5 16Q7 16 7 18Z M7 18H16L19 15L16 12H6L4 10V8L6 6H13 M14 10V2.5L21.5 5.5L14 8',
 offline:'M6 17C1 16.5 1 9 6 8.5C7.5 1.5 17 2 18 9C23.5 10 22.5 16.5 18 17 M12 10V21 M8 17L12 21L16 17',
 check:'M3.5 12L8.5 17.5H10L20.5 5.5',
 i:'M8 2.5H16L21.5 8V16L16 21.5H8L2.5 16V8Z M10 11H12.5V17H15 M12.5 6.5V7',
 close:'M5.5 5.5L18.5 18.5 M5.5 18.5L18.5 5.5',
 search:'M17 10C17 14 14 17 10 17C6 17 3 14 3 10C3 6 6 3 10 3C14 3 17 6 17 10Z M6.5 10Q7 7 10 6.5 M15 15L21.5 21.5',
 next:'M8.5 5L15 11V13L8.5 19',
 up:'M5 15.5L11 9H13L19 15.5',
 down:'M5 8.5L11 15H13L19 8.5',
 back:'M15.5 5L9 11V13L15.5 19',
 switch:'M3 10V8L5 6H20L16.5 2.5 M20 6L16.5 9.5 M21 14V16L19 18H4L7.5 21.5 M4 18L7.5 14.5',
 layers:'M2.5 7.5L11 3H13L21.5 7.5L12 12Z M2.5 12L12 16.5L21.5 12 M3 16.5L12 21L21 16.5',
 tools:'M3 16.5L10 9.5L9.5 6L12 3.5L16 2.5L13.5 6.5L17.5 10.5L21.5 8L20.5 12L18 14.5L14.5 14L7.5 21H5L3 19Z M6.5 17.5L7 17',
 fire:'M11 21C5 20 2 13.5 6 8Q6.5 11 9 11.5C8 8 13 6 11.5 2C17 4.5 20.5 9.5 20 14Q19.5 19.5 14 21C16.5 17 14.5 14 12 12Q12 15 9.5 16Q8.5 18 11 21Z',
 paw:'M5.5 16.5C7 14 9 11 12 11C15 11 17 14 18.5 16.5C20.5 20 17 22 14.5 20.5Q12 19 9.5 20.5C7 22 3.5 20 5.5 16.5Z M2 8L4 11 M8 3L9 7 M16 3L15 7 M22 8L20 11',
 leaf:'M5 18Q2 12 7 7Q10 4 21 3L19 11L16 12L18 13Q15 21 5 18Z M3 21L14 10 M9 14V10',
 mountain:'M2 19.5L8 9L11 13L16 4L22 19.5Z M8 18L11 13 M12.5 10.5L15.5 11.5L17.5 9.5L19 11.5',
 bag:'M4 8L5.5 4.5H18.5L20 8L19 19L17 21H7L5 19Z M9 4.5V2H15V4.5 M4.5 9L10 11H14L19.5 9 M10 11V14H14V11 M9 17.5H15',
 pin:'M12 21.5L5.5 14.5C1.5 9 5.5 2.5 12 2.5C18.5 2.5 22.5 9 18.5 14.5Z M12 6.5L15.5 10L12 13.5L8.5 10Z',
 plus:'M3.5 12H20.5 M12 3.5V20.5',
 minus:'M3.5 12H20.5',
 fit:'M3 8V5L5 3H8 M16 3H19L21 5V8 M21 16V19L19 21H16 M8 21H5L3 19V16 M8 12L12 8L16 12L12 16Z',
 eye:'M2 12Q6 5.5 12 5.5Q18 5.5 22 12Q18 18.5 12 18.5Q6 18.5 2 12Z M15.5 12C15.5 17 8.5 17 8.5 12C8.5 7 15.5 7 15.5 12Z',
 sun:'M10 7.5H14L16.5 10V14L14 16.5H10L7.5 14V10Z M12 2V4.5 M12 19.5V22 M2 12H4.5 M19.5 12H22 M5 5L6 6 M18 6L19 5 M5 19L6 18 M18 18L19 19',
 moon:'M10 3C5 4 2.5 8 3 13Q4.5 21 12.5 21Q19.5 21 21.5 14C14 17.5 7 11 10 3Z M17 3.5V9.5 M14.5 6.5H19.5',
 star:'M12 2.5L15 8.5L21.5 9.5L17 14L18 21L12 18L6 21L7 14L2.5 9.5L9 8.5Z',
 share:'M3 8H12L16 12V21H3Z M12 8V12H16 M8 5V3H21V16H19',
 filter:'M2.5 4H21.5V6L14.5 13V19L9.5 21V13L2.5 6Z M9 8H15',
 clear:'M3 4.5V10H8.5 M3 10C5.5 2 16 1 20 8C24 16 15 24 7.5 19L5 16.5',
 edit:'M3 20.5L4 15L16.5 2.5L21 7L8.5 19.5Z M13.5 5.5L18 10 M4 15L8.5 19.5 M13 21H21',
 trash:'M3.5 6H20.5 M8 6L9.5 3H14.5L16 6 M5 6L6.5 19L8.5 21H15.5L17.5 19L19 6 M10 10V17 M14 10V17',
 target:'M4 9Q5 5 9 4 M15 4Q19 5 20 9 M20 15Q19 19 15 20 M9 20Q5 19 4 15 M2 12H7 M17 12H22 M12 2V7 M12 17V22 M12 11.5V12.5',
 menu:'M3.5 5.5H20.5 M3.5 12H16.5 M3.5 18.5H20.5',
 timing:'M12 5C17 5 20 8.5 20 13C20 18 16.5 21.5 12 21.5C7.5 21.5 4 18 4 13C4 8.5 7 5 12 5Z M10 2H14 M12 2V5 M18 7L20.5 4.5 M12 10V14L16 11',
 save:'M3 14V18L6 21H18L21 18V14 M12 2.5V16 M7 11L12 16L17 11',
 upload:'M3 14V18L6 21H18L21 18V14 M12 16V2.5 M7 7.5L12 2.5L17 7.5'
};
const ico=(id,n=19)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${strokes[id]}"/></svg>`;

const illustrations={
 church:'M-6 7V0L0-4L6 0V7Z M0-4V-10M-3-8H3M-1 7V3H1V7',
 beacon:'M-5 7L-3-3H3L5 7ZM-5-3H5M-3-4V-7H3V-4M-4-7L0-9L4-7M-2 2H2',
 depot:'M-7 6V-3L0-7L7-3V6Z M-4 6V-2H4V6 M-4 1H4 M-4 4H4',
 trailer:'M-8 4V-5H8V4ZM-4 4V6M4 4V6M-5-2H-1V0H-5ZM2 4V-2H5V4',
 bunker:'M-8 5H8M-5 5V-2H5V5M-5-2L2-7L7-4M-3 1H3',
 fishHut:'M-5 2V-4H5V2M-7-4L0-7L7-4M-1 2V-1H1V2M-7 5Q-4 3-2 5T2 5T7 5',
 ruins:'M-7 6H7M-6 6V-2L-2-6M6 6V0L3-3M-3 6L1 0M-7-2L-4 1',
 cross:'M-2-7H2V-3H6V0H2V7H-2V0H-6V-3H-2Z',
 flag:'M-4 7V-7Q-1-9 1-7T7-7V0Q4 2 1 0T-4 0M-7 7H-1',
 tower:'M-5 6-2-2H2L5 6M-4 3H4M-5-2H5V-6H-5ZM-6-6 0-9 6-6',
 cabin:'M-7 0 0-6 7 0M-5-1V5H5V-1M-1 5V1H1V5',
 cave:'M-7 5-6-2-2-6 4-5 7 5H3Q2-5-2 0L-3 5Z',
 water:'M-6 1Q-4-1-2 1T2 1T6 1M-6 5Q-4 3-2 5T2 5T6 5M0-7V-4',
 power:'M1-7-5 1H0L-1 7 5-1H0Z',
 tree:'M0-7-5 0H-2L-6 4H6L2 0H5ZM0 4V7',
 rail:'M-4-6V6M4-6V6M-6-4H6M-6 0H6M-6 4H6',
 bridge:'M-8-3H8M-8 0H8M-6 0V6M6 0V6M-6 0L0 5 6 0M-5-3V-6M5-3V-6',
 blind:'M-7-3L6-7 8-4-7 0ZM-5 0V6H6V-3M-5 2H6M-3 6V3M3 6V3',
 steps:'M-8 5H-4V1H0V-3H4V-7H8M-7-2V-7H-2M-7-7L-3-3',
 cellar:'M-8-4H-4V0H0V4H4V7H8M2-6 7-1M7-6V-1H2M-8 7H-1',
 ship:'M-8 0H8L4 5H-4L-8 0ZM-4 0V-4H3V0M-1-4V-8M-6 7H6',
 firepit:'M0 5Q-7 3-4-3L-2 0Q1-3 0-8Q10 1 1 5ZM-6 7H6',
 crash:'M-7 3L-3-1-7-6-4-7 2-4 6-7 8-5 4-1 6 6 4 7 0 2-4 6-7 7Z',
 peak:'M-9 5-2-7 2 0 5-4 9 5ZM-6 0-3-1-1 1 1-1',
 overlook:'M-8 0Q0-10 8 0Q0 10-8 0ZM3 0A3 3 0 1 1-3 0A3 3 0 1 1 3 0',
 path:'M-5 7C-6 2 5 3 4-1S-5-1-3-5M-6-5H0M-3-8V-2',
 camp:'M-8 5 0-6 8 5ZM-3 5 0 0 3 5M-2-8 1-5M2-8-1-5',
 group:'M-9 0-3-5 3 0M-7-1V5H1V-1M-4 5V2H-2V5M1-4 4-7 9-3M7-4V3H4',
 factory:'M-8 6V-2L-3-5V-2L2-5V-2H4V-7H7V6ZM-5 2H-3M0 2H2',
 pier:'M-7-6H7M-7-3H7M-5-2V4M5-2V4M-8 6Q-6 4-4 6T0 6T4 6T8 6',
 sign:'M-1 7V-7M-7-5H5L8-2 5 1H-7ZM2 4H6',
 vehicle:'M-8-1-6-5H4L8-1V4H-8ZM-8-1H8M-6 4V6M6 4V6M-5 1H-3M3 1H5',
 room:'M-6 7V-7H5V7M-8 7H8M0 0H2',
 office:'M-7 6V-6H7V6ZM-4-3H-2M2-3H4M-4 0H-2M2 0H4M-1 6V3H1V6',
};

// One vocabulary for the map, the directory, search and selected place.
// A checklist alone says nothing about the shape of the landmark.
const landmarkTypes=new Map();
for(const [type,ids] of Object.entries({
 cabin:[93,110,192,196,256,296,298,308,375,399,620],
 group:[111,189,195,197,222,331,360,369,378,379],
 factory:[33,38,96,224,229,390],vehicle:[132,395,596],ship:[394],
 rail:[99,170,176,354,547,568],pier:[228,591],
 room:[567,612,613],steps:[36,37],cellar:[10,73,319,325,382],
 office:[5,69,118,123,130,181,343,344,454,577,658],
 firepit:[144,157],ruins:[122,327,584],cross:[117,198],
 tree:[171,187,191,258,593,594,595,625],path:[45,185,214],
 camp:[105,133,168,293,346,370,450,451,659,660],
 sign:[335,404,405,544,545,589,605],peak:[201,272,280,284,285,320,365],
 flag:[43,95,124,126,131,250,260,304,318,321,329,336,342,373],
 tower:[549,550,551,552],crash:[129,275,278,281,286,455,456,457,672],
 blind:[67,602,603,604,664,665,666,667,668,669,670,671],
 water:[58,211],cave:[409]
}))for(const n of ids)landmarkTypes.set('l'+n,type);
function picture(p){
 if(annaPoint[p.id])return annaPoint[p.id].icon;
 const explicit=landmarkTypes.get(p.id);
 if(explicit)return explicit;
 const name=p.name[1].toLowerCase();
 if(/\b(bridge|trestle)\b/.test(name))return 'bridge';
 if(/\b(overlook|vista|viewpoint)\b/.test(name))return 'overlook';
 if(/\b(destroyed|derelict|washed out|fallen lighthouse)\b/.test(name))return 'ruins';
 if(/\bchurch\b/.test(name))return 'church';
 if(/\blighthouse\b/.test(name))return 'beacon';
 if(/\bice fishing huts?\b/.test(name))return 'fishHut';
 if(/\btrailers?\b/.test(name))return 'trailer';
 if(/\b(bunker|prepper cache)\b/.test(name))return 'bunker';
 if(/\b(hangar|warehouses?|garage|barns?|depot|shed)\b/.test(name))return 'depot';
 if(/\b(lookout|tower)\b/.test(name))return 'tower';
 if(under(p))return 'cave';
 if(/\b(rail|train|derailment|track)\b/.test(name))return 'rail';
 if(/\b(dam|power|generator|substation)\b/.test(name))return 'power';
 if(/\b(cabins|houses|huts|cottages)\b/.test(name))return 'group';
 if(/\b(hut|house|cabin|office|home|shop|lodge|trailer|farmhouse|mill|workshop|building|prison|factory|cottage|residence|bunkhouse|shelter|homestead|hovel)\b/.test(name))return 'cabin';
 if(/\b(lake|river|creek|pond|falls|waterfall|inlet|ocean|marsh|bay)\b/.test(name))return 'water';
 if(/\b(camp|campsite|campground)\b/.test(name))return 'camp';
 if(/\b(forest|grove|tree|wood|clearing|meadow)\b/.test(name))return 'tree';
 return 'flag';
}
const placeSymbol=(p,n)=>mapPrint.placeIcon(p,n)||mapPrint.legendIcon(picture(p),n)||landmarkSymbol(picture(p),n);
function landmarkSymbol(key,n=20){
 return `<svg width="${n}" height="${n}" viewBox="-11 -11 22 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${illustrations[key]}"/></svg>`;
}

