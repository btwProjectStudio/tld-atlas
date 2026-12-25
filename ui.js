'use strict';
const btn=(a,ic,text='',classes='',attr='')=>`<button type="button" class="${classes}" data-a="${a}" ${attr}>${ic?ico(ic):''}${text}</button>`;
const tip=(a,ic,title,cls='')=>btn(a,ic,'',cls,`title="${esc(title)}" aria-label="${esc(title)}"`);
const row=(a,icon,text,meta='',cls='')=>btn(a,null,`${icon}<span>${text}</span>${meta}`,'row '+cls);
const note=s=>`<p class="note">${s}</p>`;
const title=(s,side='')=>`<div class="sect"><h3>${s}</h3>${side}</div>`;
const chips=(a,s,on)=>btn(a,null,s,on?'active':'',`aria-pressed="${on}"`);
const toolsTitle=()=>t('Фильтры','Filters');
const area=()=>mode==='world'?t('Остров Большого Медведя','Great Bear Island'):nameOf(region);
const sections=()=>[['map','map',t('Карта','Map')],['route','route',t('Маршрут','Route')],['book','book',t('Журнал','Journal')]];
function header(){
 const buttonSet=sections().map(([tab,ic,str])=>btn('page:'+tab,ic,str,page===tab?'active':'')).join('');
 const status=offlineStatus();
 $('head').innerHTML=`<div class="brand"><img width="42" height="42" alt="" src="assets/mark.svg"><strong>BPS <b>MAPS</b></strong><span>THE LONG DARK</span></div>
  <nav>${buttonSet}</nav><div class="actions">
  ${levelButton()}
  ${btn('offline',status[0],`<span>${status[1]}</span>`,'cloud '+(offlineReady?'ready':''),`aria-label="${status[1]}"`)}
  ${flags()}
  ${tip('info','i',t('О карте','About this map'))}</div>`;
 $('mobile').innerHTML=btn('regions','layers',t('Регионы','Regions'),page==='regions'&&mobileOpen?'active':'')+
  btn('page:map','filter',toolsTitle(),page==='map'&&mobileOpen?'active':'')+
  sections().slice(1).map(([tab,ic,str])=>btn('page:'+tab,ic,str,page===tab&&mobileOpen?'active':'')).join('')+
  btn('place','pin',t('Метка','Pin'),placing?'active':'');
}
function toolbar(){
 const world=mode==='world';
 const switcher=[['map','map',t('Схема','Terrain')],['detail','layers',t('Подробно','Detailed')],['world','world',t('Остров','Island')]];
 $('tools').innerHTML=`<div class="maptop">
  ${tip('collapse',collapsed?'next':'back',t('Боковая панель','Side panel'),'float sidebtn')}
  ${btn('regions',null,esc(area())+ico('down',15),'float mregion')}
  <div class="segments float">${switcher.map(([m,icon,s])=>btn('mode:'+m,icon,s,m===mode?'active':'',`aria-pressed="${m===mode}"`)).join('')}</div>
  ${tip('search','search',t('Поиск','Search'),'float msearch')}
 </div>
 <div class="rail">${compass()}
  <div class="float">${tip('in','plus',t('Приблизить','Zoom in'))}<output id="zoom"></output>${tip('out','minus',t('Отдалить','Zoom out'))}${tip('fit','fit',t('Показать целиком','Fit map'))}</div>
  <div class="float">${tip('theme',day?'moon':'sun',t('Переключить тему','Switch theme'))}${tip('legend','list',t('Условные обозначения','Legend'))}${tip('copy','share',t('Скопировать ссылку','Copy link'))}</div>
 </div>
 <div class="corner">${world?'':sitesButton()}${world?btn('regions','layers',t('Все регионы','All regions'),'float'):(active.size?btn('results','target',t('Метки','Pins')+' · '+mapItems().length,'float'):btn('names','eye',mode==='detail'?t('Скрыть спойлеры','Hide spoilers'):namesOn?t('Названия','Labels'):t('Показать названия','Show labels'),'float '+(namesOn&&mode==='map'?'enabled':'')))}
 </div>
 ${placing?btn('cancel','close',t('Укажите точку на карте','Pick a spot on the map'),'choose'):''}`;
 $('map').setAttribute('aria-label',area());
 $('mini').setAttribute('aria-label',t('Обзор региона','Overview'));
 document.title=area()+' · BPS MAPS · The Long Dark';
 document.body.classList.toggle('day',day);
 document.body.dataset.view=mode;
 frame();
}
function cover(){
 const ptitle=page==='route'?t('Маршрут','Route'):page==='book'?t('Журнал','Journal'):page==='regions'?t('Регионы','Regions'):area();
 $('cover').innerHTML=`<button type="button" data-a="${page==='map'?'regions':'page:map'}">
  <small>${page==='map'?t('Большой Медведь','Great Bear Island'):'THE LONG DARK'}</small>
  <span>${ptitle} ${ico(page==='map'?'down':'back',21)}</span></button>${tip('hide','close',t('Закрыть','Close'),'hide')}`;
 $('query').innerHTML=['map','regions'].includes(page)?`<label class="input">${ico('search',18)}<input type="search" autocomplete="off" id="search" value="${esc(search)}" placeholder="${page==='regions'?t('Найти регион','Find a region'):t('Поиск по острову','Search the island')}" aria-label="${t('Поиск','Search')}"><kbd>/</kbd></label>`:'';
}
function regionRow(k){
 const n=K.indexOf(k)+1;
 const cnt=active.size?mapItems(k).length:A.hits[k].filter(p=>allowed(p[0])).length;
 return row('region:'+k,`<em>${String(n).padStart(2,'0')}</em>`,nameOf(k),`<small>${cnt}</small>`+ico('next',15),region===k&&mode!=='world'?'current':'');
}
function count(j,all=mode==='world'){
 if(!allowed(j))return 0;
 let n=0;for(const k of all?K:[region])for(const p of byRegion[k])if(p.j===j&&!(hideDone&&run().done.includes(p.id)))n++;
 return n;
}
function filterRow(j,all=false){
 if(!allowed(j))return row('levels',glyph(j),typeOf(j),'<small>0%</small>','excluded');
 const on=active.has(j),local=count(j),total=count(j,true);
 return row('toggle:'+j,glyph(j),typeOf(j),`<small>${all&&mode!=='world'?local+' / '+total:local}</small><i class="check">${on?ico('check',14):''}</i>`,on?'marked':'');
}
const objIcon=o=>isCustom(o)?`<i style="color:${personalColors[o.tint]}">${ico('pin')}</i>`:o.j?glyph(o.j):ico('target',17);
function itemRow(o,label2=nameOf(o.k)){
 return row('select:'+o.id,objIcon(o),`${esc(label(o))}<small>${esc(label2)}</small>`,run().done.includes(o.id)?ico('check',16):ico('next',15));
}
function filters(){
 let s=title(toolsTitle(),btn('clear','clear',t('Сбросить','Reset'),'link',active.size?'':'disabled'));
 s+=`<div class="segments filterActions">${chips('none',t('Без спойлеров','Spoiler-free'),!active.size&&mode!=='detail')}${chips('all',t('Все метки','All pins'),active.size===visibleTypes().length||(!active.size&&mode==='detail'))}</div>`;
 if(mode==='detail')s+=note(t('Без фильтра видны все доступные метки. Выберите тип, чтобы оставить только его.','All eligible pins appear by default. Choose a type to isolate it.'));
 for(const [i,[names,ids]] of A.groups.entries()){
  const enabled=ids.filter(j=>active.has(j)).length,n=ids.reduce((sum,id)=>sum+count(id),0),open=openGroup===i;
  s+=`<div class="group" style="--swatch:${color[i]}">${btn('group:'+i,null,`<i>${ico(symbols[i],20)}</i><span>${names[lang]}</span>${enabled?`<b>${enabled}</b>`:''}<small>${n}</small>${ico(open?'down':'next',16)}`,'row major',`aria-expanded="${open}"`)}
  ${open?`<div class="types">${btn('bulk:'+i,null,enabled===ids.filter(allowed).length?t('Снять группу','Clear category'):t('Выбрать группу','Select category'),'link')}${ids.map(j=>filterRow(j)).join('')}</div>`:''}</div>`;
 }
 s+=row('presets',ico('filter',17),t('Наборы фильтров','Filter presets'),(run().presets.length?'<small>'+run().presets.length+'</small>':'')+ico('next',16),'presets');
 s+=row('visited',ico('check',17),t('Скрывать проверенные','Hide checked pins'),`<i class="switch ${hideDone?'on':''}"></i>`,'visited');
 return s;
}
function searchPanel(){
 const result=searchFor(search,region);
 const gear=normalize(search);
 const matchingSites=gear.length<2?[]:Object.entries(profiles).filter(([id,pr])=>{
  const n=+id.slice(1);
  const likelihood=[...(run().level===3?pr.poss:[]),...(n===292?[88,89]:[]),...(variants[n]&&run().level<3?[variants[n]]:[])];
  const matches=ns=>normalize(ns.join(' ')).includes(gear);
  return likelihood.some(j=>matches(extNames[j]||A.legend[j]))||recipeSites[n]&&matches([...recipeSites[n],...extNames[103]]);
 }).map(([id])=>get(id));
 const localNotes=run().notes.filter(n=>normalize(n.title+' '+n.body).includes(normalize(search)));
 let s='';
 if(result.regions.length)s+=title(t('Регионы','Regions'),result.regions.length)+result.regions.map(regionRow).join('');
 if(localNotes.length)s+=title(t('Свои метки','My pins'))+localNotes.map(n=>itemRow(n)).join('');
 if(result.types.length){
  s+=title(t('Типы меток','Pin types'))+note(mode==='world'?t('Количество по острову','Island totals'):t('В регионе / на острове','In region / on island'))+result.types.map(j=>filterRow(j,true)).join('');
  const matching=K.filter(k=>result.types.some(j=>active.has(j)&&byRegion[k].some(p=>p.j===j)));
  if(matching.length)s+=btn('mode:world','world',t('Показать на острове','Show island totals'),'accent');
 }
 if(matchingSites.length)s+=title(t('Находки в зданиях','Site finds'),matchingSites.length)+matchingSites.map(p=>row('enter:'+p.id,glyph(14),esc(label(p))+'<small>'+nameOf(p.k)+'</small>',ico('next',16))).join('');
 if(result.places.length)s+=title(t('Места','Places'),result.places.length)+result.places.map(p=>itemRow(p)).join('');
 return s||note(t('Ничего не найдено. Проверьте название на русском или английском.','Nothing found. Try a Russian or English place name.'));
}
function regionsPanel(){
 const result=search?searchFor(search,region).regions:K;
 return btn('mode:world','world',t('Весь остров','Island overview'),'accent')+title(t('Регионы и переходы','Regions and passages'),result.length)+result.map(regionRow).join('');
}
function resultsPanel(){
 const entries=mapItems(),pages=Math.max(1,Math.ceil(entries.length/60));
 resultPage=clamp(resultPage,0,pages-1);
 return btn('page:map','back',toolsTitle(),'link')+title(nameOf(region),entries.length)+(entries.length?entries.slice(resultPage*60,resultPage*60+60).map((o,i)=>itemRow(o,'№ '+(1+i+resultPage*60)+' · '+coords(o))).join(''):note(t('Здесь нет таких меток. Проверьте другие регионы.','No such pins here. Try another region.')))+
 (pages>1?`<div class="split">${tip('prev','back',t('Назад','Back'))}${resultPage+1} / ${pages}${tip('next','next',t('Далее','Next'))}</div>`:'');
}
function coords(p){const [x,y]=A.boxes[p.k];return 'X '+Math.round(p.x-x)+'   Y '+Math.round(p.y-y)}
function estimate(){
 return +pace>=1&&+pace<=1440?t('≈ ','≈ ')+Math.round((shortest(meridian,destination).length-1)*pace)+t(' мин',' min'):'';
}
function routePanel(){
 const choose=(id,s,v)=>`<label class="field">${s}<select id="${id}">${[...K].sort((a,b)=>nameOf(a).localeCompare(nameOf(b),t('ru','en'))).map(k=>`<option value="${k}" ${v===k?'selected':''}>${nameOf(k)}</option>`).join('')}</select></label>`;
 const trail=shortest(meridian,destination);
 return choose('from',t('Откуда','From'),meridian)+choose('to',t('Куда','To'),destination)+btn('swap','switch',t('Поменять местами','Swap endpoints'),'link')+
 (trail.length>1?btn('trace','route',t('Показать маршрут','Show route'),'accent')+
 title(t('Переходы','Transitions'),trail.length-1)+trail.map((k,i)=>{
  const segment=i?crossings(trail[i-1],k).map(j=>[t('Пешком','On foot'),t('Железная дорога','Railway'),t('Пещера или шахта','Cave or mine'),t('Катер «Фулмар»','Fulmar boat')][j]).join(' / '):t('Старт','Start');
  return row('step:'+k,`<em>${i+1}</em>`,`<small>${segment}</small>${nameOf(k)}`,ico('next',16));
 }).join('')+
 `<label class="field">${t('Ваш темп в минутах за переход','Your average minutes per link')}<input id="pace" value="${pace||''}" type="number" min="1" max="1440" placeholder="${t('По желанию','Optional')}"></label><strong id="eta">${estimate()}</strong>`+
 note(t('Путь с минимумом переходов. Время оценочное. Проверяйте направление, снаряжение и препятствия в игре.','Fewest connections. Times are estimates. Check direction, equipment and obstacles in game.')):note(t('Выберите два разных региона.','Pick two different regions.')))+
 (route.length?btn('untrace','close',t('Убрать маршрут','Clear route'),'link'):'');
}
function bookPanel(){
 const r=run(),groups=[['notes',t('Метки','Pins')],['stars',t('Избранное','Saved')],['done',t('Проверено','Checked')]];
 const list=journalTab==='notes'?r.notes:r[journalTab].map(get).filter(Boolean);
 const name=(item,i)=>item.title||t('Выживание ','Survival ')+(i+1);
 return title(t('Прохождение','Playthrough'),tip('newrun','plus',t('Новое прохождение','New playthrough')))+
 `<div class="split"><select id="run" aria-label="${t('Прохождение','Playthrough')}">${book.runs.map((r,i)=>`<option value="${i}" ${book.current===i?'selected':''}>${esc(name(r,i))}</option>`).join('')}</select>${tip('rename','edit',t('Переименовать','Rename'))}</div>
 ${btn('supplies','bag',t('Запасы','Supplies')+' · '+r.stock.length,'stockBtn secondary')}
 <label class="field">${t('Записи','Field notes')}<textarea id="log" maxlength="20000" rows="3" placeholder="${t('Где оставлены припасы, что взять с собой…','Where you left supplies, what to bring…')}">${esc(r.journal)}</textarea></label>
 <div class="segments records">${groups.map(([id,n])=>chips('tab:'+id,n,journalTab===id)).join('')}</div>`+
 title(groups.find(g=>g[0]===journalTab)[1],list.length)+(list.length?list.slice().reverse().map(o=>itemRow(o,nameOf(o.k)+' · '+coords(o))).join(''):note(t('Выберите место на карте или поставьте свою метку.','Select a place on the map or add a pin.')))+
 btn('place','pin',t('Добавить метку','Add pin'),'accent')+note(t('Записи хранятся в этом браузере. Для переноса на другое устройство сохраните копию.','Stored in this browser. Export a copy to move your journal to another device.'))+
 `<div class="split">${btn('export','save',t('Экспорт','Export'),'secondary')}${btn('import','upload',t('Импорт','Import'),'secondary')}</div>`;
}
function list(keep=false){
 const el=$('list'),old=el.scrollTop;
 el.innerHTML=page==='book'?bookPanel():page==='regions'?regionsPanel():page==='route'?routePanel():page==='results'?resultsPanel():search?searchPanel():filters();
 el.scrollTop=keep?old:0;
 const countHere=mode==='world'?K.reduce((n,k)=>n+mapItems(k).length,0):mapItems().length;
 $('foot').innerHTML=page==='map'?(active.size?btn('results','target',t('Показать метки','Browse pins')+' · '+countHere,'accent')+tip('clear','clear',t('Сбросить','Reset'),'secondary'):btn('place','pin',t('Добавить метку','Add a pin'),'accent')):(mobile()?btn('hide','map',t('Вернуться к карте','Back to map'),'secondary'):'');
 $('foot').hidden=!$('foot').innerHTML;
}
function render(keep=false){
 for(const j of active)if(!allowed(j))active.delete(j);
 document.documentElement.lang=t('ru','en');
 document.body.classList.toggle('opened',mobileOpen);
 document.body.classList.toggle('collapsed',collapsed);
 header();cover();list(keep);toolbar();syncURL();
 if(selected&&get(selected))popup();
}
function closePopup(){
 selected=null;$('popup').hidden=true;syncURL();frame();
}
function selectItem(id,move=true){
 const p=get(id);if(!p)return;
 if(p.j&&!allowed(p.j))return levels();
 const jump=region!==p.k||mode==='world';
 region=p.k;
 if(mode==='world')mode='map';
 if(jump)resetCamera();
 if(p.j)active.add(p.j);
 if(hideDone&&run().done.includes(p.id)){hideDone=false;save('hide','0')}
 selected=id;mobileOpen=placing=false;
 if(move||jump){z=Math.max(z,fit*2,.68);cx=p.x;cy=p.y+(mobile()?85:25)/z;constrain()}
 render(true);
}
function adjacent(p){
 if(p.rank!==3)return 0;
 return links(p.k).find(k=>p.name[1].toLowerCase().includes(A.names[k][1].toLowerCase()))||0;
}
function popup(){
 const o=get(selected),starred=run().stars.includes(o.id),checked=run().done.includes(o.id),next=adjacent(o);
 $('popup').innerHTML=`<div class="split"><small>${nameOf(o.k)} · ${coords(o)}</small>${tip('dismiss','close',t('Закрыть','Close'))}</div>
 <h2>${objIcon(o)} ${esc(label(o))}</h2>
 ${isCustom(o)?`<p>${esc(o.body)}</p>`:o.j?note(t('Возможная точка. Наличие зависит от прохождения.','Candidate location. Availability varies between runs.')):''}
 ${siteFor(o)?btn('enter:'+o.id,'next',t('Осмотреть здание','Explore site'),'accent'):''}
 ${next?btn('region:'+next,'route',nameOf(next),'accent'):''}
 <div class="split">
 ${btn('done','check',checked?t('Проверено','Checked'):t('Отметить','Mark checked'),checked?'secondary marked':'secondary')}
 ${tip('star','star',starred?t('Убрать из избранного','Unsave'):t('В избранное','Save place'),starred?'secondary marked':'secondary')}
 ${isCustom(o)?tip('edit','edit',t('Изменить','Edit'),'secondary'):tip('note','pin',t('Добавить заметку','Attach note'),'secondary')}
 ${isCustom(o)?tip('remove','trash',t('Удалить','Delete'),'secondary'):tip('copy','share',t('Скопировать ссылку','Copy link'),'secondary')}
 </div>`;
 $('popup').hidden=false;
}
function dialog(title,content){
 const d=$('dialog');
 d.innerHTML=`<div class="split dialogTitle"><h2>${title}</h2>${tip('close','close',t('Закрыть','Close'))}</div><div class="body">${content}</div>`;
 if(!d.open)d.showModal();
 d.querySelector('.body').scrollTop=0;
}
function editNote(prev,x,y,defaultTitle=''){
 if(!prev&&run().notes.length>=3000)return toast(t('Достигнут лимит меток.','Pin limit reached.'));
 dialog(prev?t('Изменить метку','Edit pin'):t('Своя метка','New pin'),`<form id="editNote">
 <small>${nameOf(region)} · ${coords({k:region,x,y})}</small>
 <label class="field">${t('Название','Title')}<input required maxlength="80" name="title" value="${esc(prev?.title||defaultTitle)}"></label>
 <label class="field">${t('Заметка','Note')}<textarea maxlength="2000" rows="4" name="body">${esc(prev?.body)}</textarea></label>
 <div class="colors">${personalColors.map((c,i)=>`<label style="--co:${c}"><input type="radio" name="color" value="${i}" ${i===(prev?.tint||0)?'checked':''} aria-label="${[t('Оранжевый','Orange'),t('Мятный','Mint'),t('Красный','Red'),t('Фиолетовый','Purple')][i]}"></label>`).join('')}</div>
 <button class="accent" type="submit">${t('Сохранить','Save')}</button></form>`);
 const form=$('editNote');form.elements.title.focus();
 form.onsubmit=e=>{
  e.preventDefault();const title=form.elements.title.value.trim();if(!title)return;
  const obj=prev||{id:'n'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7),k:region,x,y};
  Object.assign(obj,{title,body:form.elements.body.value.trim(),tint:+form.elements.color.value});
  if(!prev)run().notes.push(obj);
  $('dialog').close();commit();selectItem(obj.id,false);
 };
}
function showPack(pack){
 dialog(t('Метки рядом','Nearby pins'),pack.map(o=>itemRow(o,coords(o))).join(''));
}
function about(){
 const link=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
 dialog('BPS MAPS · The Long Dark',
 note(t('Сборка 02 · Большой Медведь. 22 региона и переходные зоны. Покрытие Железной дороги частичное.','Preview 02 · Great Bear Island. 22 regions and connecting zones. Iron Road coverage is partial.'))+
 title(t('Сложность и здания','Difficulty and buildings'))+
 note(t('Кнопка вверху меняет сложность для выбранного прохождения. В зданиях с янтарным значком есть карточки осмотра. Данные по остальным местам можно вести в журнале.','The top control sets difficulty for this playthrough. Amber icons have site dossiers. Other sites are available for personal records.'))+
  title(t('Навигация','Controls'))+
 `<div class="split">${btn('legend','list',t('Обозначения','Legend'),'secondary')}${btn('theme',day?'moon':'sun',t('Тема','Theme'),'secondary')}</div>`+
 note(t('Перетащите карту. Колесо мыши, двойное нажатие или жест двумя пальцами меняют масштаб. Клавиша / открывает поиск, стрелки перемещают карту, 0 возвращает весь лист. В режиме «Остров» номера соответствуют списку регионов.','Drag to pan. Zoom with the wheel, a double tap or a pinch. Press / to search, the arrow keys to pan and 0 to fit the sheet. Numbers in island view match the region list.'))+
 note(t('Схема упрощена. Контуры и группы деревьев декоративные. Координаты в пикселях листа. Индекс может содержать ошибки и пропуски. Метки указывают возможные места находок. Приложение не читает сохранения игры.','Simplified terrain with decorative outlines and tree clusters. Coordinates are sheet pixels. The index may contain errors and omissions. Pins indicate possible spawns. The app never reads your game saves.'))+
 title(t('Авторство','Credits'))+link('https://steamcommunity.com/sharedfiles/filedetails/?id=3861265813','fatalist_btw / btw Project Studio')+
 note(t('Векторные схемы, символы, интерфейс и локализация.','Vector diagrams, symbols, interface and localization.'))+
 sources()+
 note(t('Неофициальный фанатский проект. The Long Dark — игра Hinterland Studio.','Unofficial fan project. The Long Dark is a game by Hinterland Studio.'))+
 title(t('Поддержать BPS MAPS','Support BPS MAPS'))+
 note(t('Буду благодарен за финансовую поддержку BPS MAPS. Моя цель — сохранить все карты бесплатными, без подписок, рекламы и платных функций. Поддержка добровольная.','I’d be grateful for your support. My goal is to keep every map free for everyone, with no subscriptions, ads or paid features. Donations are optional.'))+
 link('https://www.donationalerts.com/r/fatalist_btw','DonationAlerts')+link('https://www.twitch.tv/fatalist_btw','Twitch')+link('https://www.youtube.com/@fatalist_btw','YouTube'));
}
function legend(){
 dialog(t('Условные обозначения','Legend'),note(t('Штриховая линия обозначает тропу, светлая — дорогу, оранжевая с поперечинами — железнодорожный путь. Контуры вокруг границ декоративные. В скобках и счётчиках указано число меток.','Dashes mark trails, pale lines show roads and orange lines with sleepers indicate rail. Border contours are decorative. Counts give the number of indexed pins.'))+
 A.groups.map(([n,ids])=>title(n[lang]||n[0])+ids.map(j=>`<div class="row">${glyph(j,22)}${typeOf(j)}</div>`).join('')).join(''));
}
let clock;
function toast(message,time=2800){
 const el=$('status');el.textContent=message;el.hidden=false;clearTimeout(clock);clock=setTimeout(()=>el.hidden=true,time);
}
