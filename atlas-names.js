'use strict';
// A language pack can override full names and short printed forms separately.
// Keys are stable location and region IDs. Only RU and EN ship in the picker.
// A future UI can select a letterpress locale without changing the map data.
const atlasWords={
 "ru": {
  "l352": "Заброшенная шахта · верхний вход",
  "l358": "Заброшенная шахта · нижний вход",
  "print.l352": "Шахта · верхний вход",
  "print.l358": "Шахта · нижний вход",
  "l620": "Логово рыболова",
  "l150": "Водопад «Две сестры»",
  "l143": "Озеро у монолита",
  "l105": "Лагерь браконьеров",
  "l110": "Семейная ферма старого Спенса",
  "l130": "АЗС «Касатка»",
  "l168": "Лесозаготовительная стоянка",
  "l170": "Грузовая железнодорожная платформа",
  "l171": "Лесосека",
  "l173": "Заброшенный наблюдательный пункт",
  "l174": "Дом лесника",
  "l176": "Вагоны, сошедшие с рельсов",
  "l181": "Администрация турбазы",
  "l185": "Тропа у озера",
  "l187": "Зона ловушек",
  "l188": "Рыбацкий барак",
  "l191": "Тихая поляна Дейва",
  "l193": "Железнодорожный туннель",
  "l198": "Последняя стоянка Макса",
  "l296": "Прихоть шахтёра",
  "l305": "Вид на пламя",
  "l309": "Топкое болото",
  "l310": "Расколотая бухта",
  "l318": "Усадьба «Три броска»",
  "l336": "Холм радиовышки",
  "l342": "Перепутье Томсона",
  "l370": "Стоянка рыбаков",
  "l373": "Остров рогатого зайца",
  "l375": "Дом мизантропа",
  "l618": "На Перевал смотрителя (север и юг) и в Отрадную долину",
  "l619": "Длинный водопад",
  "l647": "На Перевал смотрителя (юг и север) и в Чёрный камень",
  "l648": "На Разбитое шоссе",
  "l676": "Перевал смотрителя (север)",
  "l677": "Перевал смотрителя (юг)",
  "l747": "Угольная шахта № 3 → Зона запустения",
  "l748": "Угольная шахта № 3 → Разбитое шоссе",
  "region.23": "Разбитое шоссе",
  "region.24": "Перевал смотрителя",
  "l179": "Замёрзший ручей",
  "l175": "Река (северный берег)",
  "l183": "Река (южный берег)",
  "print.l676": "Перевал смотрителя · север",
  "print.l677": "Перевал смотрителя · юг",
  "print.l747": "Угольная шахта № 3",
  "print.l748": "Угольная шахта № 3",
  "print.l32": "Шахта Лэнгстон",
  "print.l33": "Копёр и конвейер",
  "print.l437": "Тюрьма «Чёрный камень»",
  "print.l454": "Радар",
  "print.l654": "Нижняя ГЭС"
 },
 "en": {
  "l352": "Abandoned Mine · upper entrance",
  "l358": "Abandoned Mine · lower entrance",
  "print.l352": "Mine · upper entrance",
  "print.l358": "Mine · lower entrance",
  "l620": "Angler’s Den",
  "l150": "Twin Sisters Falls",
  "l143": "Monolith Lake",
  "l105": "Poacher’s Camp",
  "l110": "Old Spence Family Homestead",
  "l130": "Orca Gas Station",
  "l168": "Logging Camp",
  "l170": "Train Loading Area",
  "l171": "Clearcut",
  "l173": "Destroyed Lookout",
  "l174": "Forestry Lookout",
  "l176": "Derailment",
  "l181": "Camp Office",
  "l185": "Lake Trail",
  "l187": "Deadfall Area",
  "l188": "Ice Fishing Huts",
  "l191": "Dave’s Quiet Clearing",
  "l193": "Rail Tunnel",
  "l198": "Max’s Last Stand",
  "l296": "Miner’s Folly",
  "l305": "Fire Overlook",
  "l309": "Bitter Marsh",
  "l310": "Shattered Cove",
  "l318": "Three Strikes Farmstead",
  "l336": "Signal Hill",
  "l342": "Thomson’s Crossing",
  "l370": "Fishing Camp",
  "l373": "Jackrabbit Island",
  "l375": "Misanthrope’s Homestead",
  "l618": "To Keeper’s Pass (north and south) and Pleasant Valley",
  "l619": "Long Falls",
  "l647": "To Keeper’s Pass (south and north) and Blackrock",
  "l648": "To Crumbling Highway",
  "l676": "Keeper’s Pass North",
  "l677": "Keeper’s Pass South",
  "l747": "No. 3 Coal Mine → Desolation Point",
  "l748": "No. 3 Coal Mine → Crumbling Highway",
  "region.23": "Crumbling Highway",
  "region.24": "Keeper’s Pass",
  "l179": "Frozen Creek",
  "l175": "River (North Bank)",
  "l183": "River (South Bank)",
  "print.l676": "Keeper’s Pass North",
  "print.l677": "Keeper’s Pass South",
  "print.l747": "No. 3 Coal Mine",
  "print.l748": "No. 3 Coal Mine",
  "print.l32": "Langston Mine",
  "print.l33": "Headframe and Conveyor",
  "print.l437": "Blackrock Prison",
  "print.l454": "Radar building",
  "print.l654": "Lower Dam"
 }
};
atlasWords.es=Object.fromEntries(Object.entries(atlasWords.en).map(([id,en])=>[id,intoES(en)]));
let plateLocale='';
function atlasLocale(){return plateLocale||(languageCode())}
function atlasLookup(id,locale){
 const table=atlasWords[locale],parent=atlasWords[locale.split('-')[0]];
 return table?.[id]||parent?.[id];
}
function atlasTerm(id,pair){
 if(!id||id[0]==='m')return localized(pair);
 return atlasLookup(id,atlasLocale())||atlasWords[languageCode()][id]||localized(pair);
}
function mapCaption(id,pair){
 const locale=atlasLocale(),base=languageCode();
 const display=atlasLookup('print.'+id,locale)||atlasLookup(id,locale)||
  atlasWords[base]['print.'+id]||atlasWords[base][id]||localized(pair);
 const out=pair.slice();
 if(lang===2||display!==localized(pair).replaceAll('|',' '))out[lang===2?1:lang]=display;
 return out;
}
// Add alternative search terms without losing legacy deep links and aliases.
for(const table of Object.values(atlasWords)){
 for(const [id,text] of Object.entries(table)){
  if(id.startsWith('region.'))regions[id.slice(7)]+=' '+normalize(text);
  else{
   const item=items.get(id.startsWith('print.')?id.slice(6):id);
   if(item)item.terms+=' '+normalize(text);
  }
 }
}
regions[19]+=' порт былой былой порт';
regions[24]+=' перевал хранителя перевал смотрителя';
regions[23]+=' разрушенное шоссе разбитое шоссе';
