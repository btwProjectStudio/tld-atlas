'use strict';
const density=[
 [1,1,1,1,4,4,3,0,1],[2,2,2,2,3,3,3,1,2],[4,4,4,4,2,2,3,2,3],[3,3,3,3,1,1,2,3,3]
];
const animalName=()=>[t('Волки','Wolves'),t('Лесные волки','Timberwolves'),t('Медведи','Bears'),t('Лоси','Moose'),t('Олени','Deer'),t('Кролики','Rabbits'),t('Рыба','Fish'),t('Убыль со временем','Population decline'),t('Чутьё животных','Sense of smell')];
function densityName(n){
 return lang?['None','Low','Medium','High','Very high'][n]:['Нет','Низкая','Средняя','Высокая','Очень высокая'][n];
}
function behavior(l){
 return [
  t('Животные обычно избегают человека. Раненый зверь может ответить на нападение. Во время сна хищники не нападают.','Wildlife usually avoids you. A wounded animal can retaliate. Predators do not attack during sleep.'),
  t('Хищники преследуют и атакуют. В начале есть отсрочка их появления. Сырое мясо и кровь привлекают зверей.','Predators stalk and attack. A short grace period applies at the start. Raw meat and blood attract wildlife.'),
  t('Больше всего волков. Хищники чуют добычу издалека. Лесные волки атакуют стаей. Сон под открытым небом опасен.','Wolves are most plentiful. Predators can pick up scent at long range. Timberwolves attack in packs. Sleeping outside is risky.'),
  t('Волков меньше, чем на «Сталкере». Оленей и кроликов мало. Голодные хищники опасны с самого начала. Популяция заметно убывает.','Fewer wolves than on Stalker. Deer and rabbits are scarce. Predators are dangerous from the start. Wildlife declines sharply.'),
  t('Хищники опасны с первых минут. Недуги осложняют бегство и восстановление. Отдельная шкала численности для этого режима не подтверждена. Ниже дан ориентир по «Незваному гостю».','Predators are dangerous from the start. Afflictions hinder escape and recovery. No verified separate population scale. The table uses Interloper as a reference.')
 ][l];
}
function wildlife(l){
 const rows=density[Math.min(3,l)];
 return title(t('Дикие животные','Wildlife'))+note(behavior(l))+
 `<div class="densities">${rows.map((n,i)=>`<div><span>${animalName()[i]}</span><i aria-hidden="true">${[1,2,3,4].map(v=>`<b class="${v<=n?'lit':''}"></b>`).join('')}</i><strong>${densityName(n)}</strong></div>`).join('')}</div>`+
 note(t('Шкала показывает частоту появления в обычных настройках. Число животных в конкретной зоне зависит от дня и мира. У пумы свои территории, если она включена.','The bars compare standard settings. Actual numbers vary with the day and the save. Cougars have their own territories if enabled.'));
}
const bedArea={
 655:['У моста через Еловый водопад','Spruce Falls vicinity'],131:['Офис в парке Милтона','Milton Park office'],170:['Вагон у погрузочной площадки','Railcar by Train Loading Area'],602:['Засидка у пещеры Алана','Blind near Alan’s Cave'],654:['Снаружи у выхода с плотины','Outside the dam exit'],659:['Площадка и пещера у Туманного водопада','Misty Falls picnic area and cave'],385:['Пещера Скраффи','Scruffy’s cave'],224:['Территория завода «Последнее пристанище»','Last Resort Cannery grounds']
};
const extraRates=[
 [14,47,'Внутренний блок тюрьмы','Prison interior'],[12,24,'Пещера на острове','Island cave'],[11,100,'Ледяная пещера с волком','Ice cave with the wolf'],[3,9,'Пещера у тайника выживальщика','Cave near the prepper cache'],[5,7,'Засидка у места крушения','Hunter’s blind near the crash']
];
function bedTable(k){
 const data=Object.entries(profiles).filter(([id,s])=>s.pct&&(!k||get(id).k===k)).map(([id,s])=>{
  const p=get(id);return [p.k,s.pct,bedArea[+id.slice(1)]?.[lang]||label(p),id];
 });
 for(const [kn,p,ru,en] of extraRates)if(!k||k===kn)data.push([kn,p,t(ru,en)]);
 return data.sort((a,b)=>(b[0]===region)-(a[0]===region)||a[0]-b[0]||b[1]-a[1]).map(([kn,rate,name,id])=>
 row(id?'enter:'+id:'region:'+kn,ico(id?'target':'map',15),`<b>${name}</b><small>${nameOf(kn)}</small>`,`<strong>≈ ${rate}%</strong>`,'rate')).join('');
}
function cacheNote(l){
 return t(l<3?'Полные тайники выживальщиков · 3 из 9':'Полные тайники выживальщиков · 0 из 9',l<3?'Stocked prepper caches · 3 of 9':'Stocked prepper caches · 0 of 9');
}
function insights(l,k=0){
 const hard=l>=3;
 const beds=l===3?bedTable(k):'';
 return title(t('Шансы и добыча','Loot chances'))+
 (!k?`<div class="split intel"><b>${cacheNote(l)}</b><strong>${hard?'0%':'≈ 33%'}</strong></div>`+
 note(t('Доля среди девяти обычных бункеров при старте. Заброшенный тайник в Отрадной долине в расчёт не входит.','Share of the nine regular bunkers at the start. The abandoned cache in Pleasant Valley is separate.'))+
 `<div class="split intel"><b>${t('Готовые ножи, топоры, винтовки и револьверы','Standard knives, hatchets, rifles and revolvers')}</b><strong>${hard?'0%':t('Возможны','Possible')}</strong></div>`+
 note(t('Ракетница доступна на всех пяти сложностях. Технический рюкзак и кошки в Золотой шахте имеют фиксированное место.','The distress pistol is available on all five presets. The technical backpack and crampons have fixed spawns in the Gold Mine.')):'')+
 (l===3&&beds?`<details><summary>${t('Спальник · оценки для «Незваного гостя»','Bedroll · Interloper estimates')}</summary>${note(t('Оценки игроков для места целиком. Таблицы взаимосвязаны, проценты складывать нельзя. Для остальных сложностей эти числа не проверены.','Community estimates for a whole location. Loot tables are linked. Do not add these percentages or apply them to other modes.'))}${beds}</details>`:'');
}
function levels(returnTo=false){
 returnSite=returnTo;
 const l=run().level;
 dialog(t('Сложность','Difficulty'),note(t('Режим сохраняется для текущего прохождения. Выберите строку, чтобы сравнить добычу и животных.','The setting is saved per run. Pick a row to compare loot and wildlife.'))+
 experience.map((x,i)=>row('level:'+i,'<em>'+('I II III IV V'.split(' ')[i])+'</em>',`<b>${x[lang]}</b><small>${x[lang+2]}</small>`,l===i?ico('check'):'',l===i?'current':'')).join('')+
 (returnTo?btn('enter:'+viewing.id,'back',label(viewing),'link'):'')+
 oddsButton(returnTo?'site':'')+(l===3?regionSample(region):'')+insights(l)+commonChances(l)+regionalSurvey()+wildlife(l)+btn('close','check',t('Готово','Done'),'accent'));
}
function pointFacts(o){
 const stories={
 187:t('Бурелом — участок с поваленными деревьями и сгоревшей хижиной на пути от железной дороги к дому зверолова. Это ориентир.','Deadfall Area is a landmark with fallen trees and a burned-out cabin between the railway and Trapper’s Homestead.'),
 198:t('Именной ориентир у дома зверолова. Ищите останки Макса на снегу. Содержимое карманов зависит от прохождения.','A named landmark near Trapper’s Homestead. Look for Max’s body in the snow. Loot varies by playthrough.'),
 171:t('Вырубка у лесозаготовительного лагеря. Пни и открытая местность помогают узнать её в игре.','Open ground and stumps mark this clearing near the logging camp.')
 };
 if(stories[o.id.slice(1)]&&o.kind==='place')return note(stories[o.id.slice(1)]);
 if(o.id==='l654')return '';
 if(o.id==='l448'||o.id==='l449')return note(t('Откройте схему, чтобы выбрать участок.','Open the diagram to select a track section.'));
 if(destinations(o).length)return '';
 if(o.rank===3)return note(t('Переход. Проверьте направление и снаряжение перед выходом.','Passage. Check direction and supplies before leaving.'));
 if(o.j===50)return note(t('Короткий сигнальный пистолет со вспышкой. Заряжается сигнальными ракетами. Возможен на всех сложностях.','Short distress pistol with a flare burst. Uses flare shells. Available on all difficulties.'));
 if([61,62,64,65,66].includes(o.j)){
  const l=run().level;
  if(l===4)return note(behavior(l));
  return note(levelName()+' · '+t('частота появления','spawn frequency')+' — '+densityName(density[Math.min(l,3)][({61:5,62:4,64:0,65:2,66:3})[o.j]])+'. '+behavior(l));
 }
 if(cacheAt(o))return note(cacheNote(run().level)+' · '+(run().level>=3?'0%':'≈ 33%'));
 if(o.j===19||o.id==='l314')return note(t('Заброшенный бункер у подъёма на Волчью гору. В число девяти случайных тайников не входит.','The abandoned bunker below the Timberwolf climb is separate from the nine random caches.'));
 if(o.j)return note(t('Возможное место появления. Наличие зависит от прохождения.','Candidate spawn. Availability varies between runs.'));
 return note(siteFor(o)?t('Место для осмотра','Searchable site'):t('Ориентир на местности','Navigation landmark'));
}

