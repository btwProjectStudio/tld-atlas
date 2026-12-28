
'use strict';
const density=[
 [1,1,1,1,4,4,3,0,1],[2,2,2,2,3,3,3,1,2],[4,4,4,4,2,2,3,2,3],[3,3,3,3,1,1,2,3,3]
];
const animalName=()=>[t('Волки','Wolves'),t('Лесные волки','Timberwolves'),t('Медведи','Bears'),t('Лоси','Moose'),t('Олени','Deer'),t('Кролики','Rabbits'),t('Рыба','Fish'),t('Убыль со временем','Population decline'),t('Чутьё животных','Sense of smell')];
function densityName(n){
 return lang===2?['Nula','Baja','Media','Alta','Muy alta'][n]:lang?['None','Low','Medium','High','Very high'][n]:['Нет','Низкая','Средняя','Высокая','Очень высокая'][n];
}
function behavior(l){
 return [
  t('Животные обычно избегают человека. Раненый зверь может ответить на нападение. Во время сна хищники не нападают.','Wildlife usually avoids you. A wounded animal can retaliate. Predators do not attack during sleep.'),
  t('Хищники преследуют и атакуют. В начале есть отсрочка их появления. Сырое мясо и кровь привлекают зверей.','Predators stalk and attack. A short grace period applies at the start. Raw meat and blood attract wildlife.'),
  t('Больше всего волков. Хищники чуют добычу издалека. Лесные волки атакуют стаей. Сон под открытым небом опасен.','Wolves are most plentiful. Predators can pick up scent at long range. Timberwolves attack in packs. Sleeping outside is risky.'),
  t('Волков меньше, чем на «Сталкере». Оленей и кроликов мало. Голодные хищники опасны с самого начала. Популяция заметно убывает.','Fewer wolves than on Stalker. Deer and rabbits are scarce. Predators are dangerous from the start. Wildlife declines sharply.'),
  t('Хищники опасны с первых минут. Недуги осложняют бегство и восстановление. Отдельная шкала численности для этого режима не подтверждена.','Predators are dangerous from the start. Afflictions hinder escape and recovery. No verified separate population scale.')
 ][l];
}
function wildlife(l){
 const rows=density[l];
 if(!rows)return title(t('Дикие животные','Wildlife'))+note(behavior(l));
 return title(t('Дикие животные','Wildlife'))+note(behavior(l))+
 `<div class="densities">${rows.map((n,i)=>`<div><span>${animalName()[i]}</span><i aria-hidden="true">${[1,2,3,4].map(v=>`<b class="${v<=n?'lit':''}"></b>`).join('')}</i><strong>${densityName(n)}</strong></div>`).join('')}</div>`+
 note(t('Шкала показывает частоту появления в обычных настройках. Число животных в конкретной зоне зависит от дня и мира. У пумы свои территории, если она включена.','The bars compare standard settings. Actual numbers vary with the day and the save. Cougars have their own territories if enabled.'));
}
function cacheNote(l){
 return t(l<3?'Полные тайники выживальщиков · 3 из 9':'Полные тайники выживальщиков · 0 из 9',l<3?'Stocked prepper caches · 3 of 9':'Stocked prepper caches · 0 of 9');
}
function insights(l,k=0){
 const hard=l>=3;

 return title(t('Шансы и добыча','Loot chances'))+
 (!k?`<div class="split intel"><b>${cacheNote(l)}</b><strong>${hard?'0%':'≈ 33%'}</strong></div>`+
 note(t('Доля среди девяти обычных бункеров при старте. Заброшенный тайник в Отрадной долине в расчёт не входит.','Share of the nine regular bunkers at the start. The abandoned cache in Pleasant Valley is separate.'))+
 `<div class="split intel"><b>${t('Готовые ножи, топоры, винтовки и револьверы','Standard knives, hatchets, rifles and revolvers')}</b><strong>${hard?'0%':t('Возможны','Possible')}</strong></div>`+
 note(t('Ракетница доступна на всех пяти сложностях. Технический рюкзак и кошки в Золотой шахте имеют фиксированное место.','The distress pistol is available on all five presets. The technical backpack and crampons have fixed spawns in the Gold Mine.')):'')+
 inspectionDirectory(k);
}
function levels(returnTo=false){
 returnSite=returnTo;
 const l=run().level;
 dialog(t('Сложность','Difficulty'),(viewingAllModes()?note([
   'Карта объединяет метки всех режимов. Текущая сложность журнала и статистики',
   'The map combines pins from all modes. Difficulty for the journal and statistics',
   'El mapa reúne marcadores de todos los modos. Dificultad del diario y las estadísticas'
  ][lang]+' · '+levelName()):'')+note(t('Режим сохраняется для текущего прохождения. Выберите строку, чтобы сравнить добычу и животных.','The setting is saved per run. Pick a row to compare loot and wildlife.'))+
 experience.map((x,i)=>row('level:'+i,'<em>'+('I II III IV V'.split(' ')[i])+'</em>',`<b>${localized(x)}</b><small>${localized(x,2)}</small>`,l===i?ico('check'):'',l===i?'current':'')).join('')+
 (returnTo?btn('returnfloor','back',label(viewing),'link'):'')+
 oddsButton(returnTo?'site':'')+insights(l)+commonChances(l)+regionalSurvey()+wildlife(l)+btn('close','check',t('Готово','Done'),'accent'));
}
function pointFacts(o){
 if(o.id==='m24-50')return note([
  'Путь в Милтон перекрыт. Под камнями видна часть перевёрнутой машины.',
  'The route to Milton is blocked. Part of an overturned vehicle is visible beneath the rocks.',
  'El paso a Milton está bloqueado. Bajo las rocas se ve parte de un vehículo volcado.'
 ][lang]);
 if(isTrack(o.k)&&o.rank!==3){
  if(o.anchor)return (o.detail?note(localized(o.detail)):'')+
   note(t('Метка указывает на ориентир. Точная позиция в игре не измерена.','This pin uses a landmark. The exact in-game position is unmeasured.'))+
   btn('select:'+o.anchor,'target',esc(label(get(o.anchor))),'link');
  const symbol=annaPoint[o.id]?.art;
  if(symbol==='lift')return note(t('Закрытый подъёмный мост. Будка охраны стоит на стороне Анны. Переход на соседний остров здесь недоступен.','Closed lift bridge. Look for the guard hut on the Anna Island side. This crossing does not lead to another playable area.'));
  if(symbol==='cascade')return note(t('У каскада ищите трос к участку 6. Для поездки по рельсам выберите маршрут через участок 4.','Look near the falls for the rope to Section 6. By rail, take the branch in Section 4.'));
  if(symbol==='board')return note(t('Мостки ведут от троса между скалами к железной дороге. Ориентируйтесь по воротам и укрытию поезда.','From the rope, follow the walkways between the cliffs towards the tracks. Look for the gate and the train shelter.'));
  if(symbol==='depot')return note(t('Депо для ремонта поезда. Уточните состояние пути и стрелок перед поездкой.','Train repair depot. Check the track condition and switches before setting out.'));
  return note(t('Ориентир на схеме. Положение приблизительное, игровые координаты пока не подтверждены.','This is a schematic landmark. The position is approximate and its game coordinates are unverified.'));
 }
 const stories={
 187:t('Бурелом — участок с поваленными деревьями и сгоревшей хижиной на пути от железной дороги к дому зверолова. Это ориентир.','Deadfall Area is a landmark with fallen trees and a burned-out cabin between the railway and Trapper’s Homestead.'),
 198:t('Именной ориентир у дома зверолова. Ищите останки Макса на снегу. Содержимое карманов зависит от прохождения.','A named landmark near Trapper’s Homestead. Look for Max’s body in the snow. Loot varies by playthrough.'),
 171:t('Вырубка у лесозаготовительного лагеря. Пни и открытая местность помогают узнать её в игре.','Open ground and stumps mark this clearing near the logging camp.')
 };
 if(stories[o.id.slice(1)]&&o.kind==='place')return note(stories[o.id.slice(1)]);
 if(o.id==='l654')return '';
 if(destinations(o).length)return '';
 if(o.rank===3)return note(t('Переход. Проверьте направление и снаряжение перед выходом.','Passage. Check direction and supplies before leaving.'));
 if(o.j===67)return note(levelName()+' · '+factFor(67,run().level));
 if(o.j===50)return note(t('Короткий сигнальный пистолет со вспышкой. Заряжается сигнальными ракетами. Возможен на всех сложностях.','Short distress pistol with a flare burst. Uses flare shells. Available on all difficulties.'));
 if([61,62,64,65,66].includes(o.j)){
  const l=run().level;
  if(l===4)return note(levelName()+' · '+behavior(l));
  return note(levelName()+' · '+t('частота появления','spawn frequency')+' — '+densityName(density[l][({61:5,62:4,64:0,65:2,66:3})[o.j]])+'. '+behavior(l));
 }
 if(cacheAt(o))return note(cacheNote(run().level)+' · '+(run().level>=3?'0%':'≈ 33%'));
 if(o.j===19||o.id==='l314')return note(t('Заброшенный бункер у подъёма на Волчью гору. В число девяти случайных тайников не входит.','The abandoned bunker below the Timberwolf climb is separate from the nine random caches.'));
 if(o.j)return note(t('Возможное место появления. Наличие зависит от прохождения.','Candidate spawn. Availability varies between runs.'));
 return note(siteFor(o)?t('Место для осмотра','Searchable site'):t('Ориентир на местности','Navigation landmark'));
}


