
'use strict';
// A field guide made from the owner's survey. The five columns are rule checks, not spawn rates.
const BpsLexicon=(()=>{
 const words=new Map();
 function add(source){
  for(const entry of source.trim().split('|')){
   const [key,ru,es,en]=entry.trim().split('=');
   words.set(key.toLowerCase(),[ru,en,es]);
  }
 }
 add(`
 Hatchet=Топор=Hacha|HatchetImprovised=Самодельный топор=Hacha improvisada|Knife=Охотничий нож=Cuchillo de caza|KnifeImprovised=Самодельный нож=Cuchillo improvisado|Hacksaw=Ножовка=Sierra para metales|Hammer=Тяжёлый молот=Martillo pesado|Prybar=Монтировка=Palanca|MagnifyingLens=Лупа=Lupa|CanOpener=Консервный нож=Abrelatas|BoltCutters=Болторез=Cortapernos|HighQualityTools=Качественные инструменты=Herramientas de calidad|SimpleTools=Простые инструменты=Herramientas sencillas|WoodworkingTools=Столярные инструменты=Herramientas de carpintería|TechnicalBackpack=Технический рюкзак=Mochila técnica|BedRoll=Спальный мешок=Saco de dormir|BearSkinBedRoll=Спальный мешок из медвежьей шкуры=Saco de piel de oso|Rope=Альпинистский трос=Cuerda de escalada|Crampons=Кошки=Crampones|ToolBelt=Пояс для инструментов=Cinturón de herramientas|CarBattery=Автомобильный аккумулятор=Batería de coche|SharpeningStone=Точильный камень=Piedra de afilar|KeroseneLampB=Керосиновая лампа=Farol de queroseno|KeroseneLamp_Spelunkers=Лампа спелеолога=Farol de espeleólogo|Flashlight=Фонарик=Linterna|Flashlight_LongLasting=Долговечный фонарь=Linterna de larga duración|SewingKit=Набор для шитья=Kit de costura|Camera=Фотоаппарат=Cámara|Respirator=Респиратор=Respirador|WireBundle=Моток провода=Rollo de cable|Fuse=Предохранитель=Fusible|CampOffice=Администрация турбазы=Oficina del campamento|LampFuel=Топливо для лампы=Combustible para farol|LampFuelFull=Топливо для лампы=Combustible para farol|SprayPaintCan=Баллончик краски=Pintura en aerosol|JerrycanRusty=Канистра=Bidón
 `);
 add(`
 Rifle=Охотничье ружьё=Rifle de caza|Rifle_Curators=Винтовка куратора=Rifle del conservador|Rifle_Barbs=Винтовка Барб=Rifle de Barb|Rifle_Vaughns=Винтовка Вона=Rifle de Vaughn|Revolver=Револьвер=Revólver|RevolverFancy=Изысканный револьвер=Revólver elegante|RevolverGreen=Револьвер лесника=Revólver del guardabosques|RevolverStubNosed=Короткоствольный револьвер=Revólver de cañón corto|FlareGun=Сигнальный пистолет=Pistola de bengalas|Bow=Охотничий лук=Arco de caza|Bow_Woodwrights=Лук плотника=Arco de carpintero|Bow_Manufactured=Спортивный лук=Arco deportivo|RifleAmmoSingle=Патрон для ружья=Cartucho de rifle|RifleAmmoBox=Коробка патронов для ружья=Caja de cartuchos de rifle|RevolverAmmoSingle=Патрон для револьвера=Cartucho de revólver|RevolverAmmoBox=Коробка патронов для револьвера=Caja de cartuchos de revólver|FlareGunAmmoSingle=Сигнальный патрон=Cartucho de bengala|RifleAmmoCasing=Гильза для ружья=Casquillo de rifle|RevolverAmmoCasing=Гильза для револьвера=Casquillo de revólver|RifleCleaningKit=Набор для чистки оружия=Kit de limpieza de armas|Arrow=Стрела=Flecha|ArrowHead=Наконечник стрелы=Punta de flecha|ArrowShaft=Древко стрелы=Astil de flecha|BrokenArrow=Сломанная стрела=Flecha rota|ArrowHardened=Закалённая стрела=Flecha endurecida|GunpowderCan=Банка пороха=Bote de pólvora|NoiseMaker=Шумовая граната=Señuelo sonoro|Hook=Рыболовный крючок=Anzuelo|HookAndLine=Рыболовная снасть=Aparejo de pesca|Line=Леска=Sedal|Snare=Силок=Trampa
 `);
 add(`
 PackMatches=Картонные спички=Cerillas de cartón|WoodMatches=Деревянные спички=Cerillas de madera|Firestriker=Огниво=Pedernal|Accelerant=Ускоритель горения=Acelerante|Firelog=Топливный брикет=Tronco combustible|FlareA=Сигнальная ракета=Bengala|BlueFlare=Морская сигнальная ракета=Bengala marina|Torch=Факел=Antorcha|Stick=Палка=Palo|Stone=Камень=Piedra|Coal=Уголь=Carbón|Charcoal=Древесный уголь=Carbón vegetal|Tinder=Трут=Yesca|BarkTinder=Береста=Corteza de abedul|Softwood=Кедровые дрова=Leña de cedro|Hardwood=Пихтовые дрова=Leña de abeto|ReclaimedWoodB=Древесина=Madera recuperada|Newsprint=Газета=Periódico|NewsprintRoll=Стопка газет=Rollo de periódicos|PaperStack=Стопка бумаги=Pila de papel|Cloth=Ткань=Tela|ScrapMetal=Металлолом=Chatarra|ScrapLead=Свинцовый лом=Plomo|CrowFeather=Воронье перо=Pluma de cuervo|Leather=Кожа=Cuero|LeatherDried=Выделанная кожа=Cuero curtido|CookingPot=Кастрюля=Olla|Skillet=Сковорода=Sartén|RecycledCan=Пустая консервная банка=Lata vacía|BottleAntibiotics=Антибиотики=Antibióticos|BottlePainKillers=Обезболивающее=Analgésicos|BottleHydrogenPeroxide=Антисептик=Antiséptico|HeavyBandage=Повязка=Vendaje|EmergencyStim=Аварийный стимулятор=Estimulante de emergencia|WaterPurificationTablets=Таблетки для очистки воды=Pastillas potabilizadoras|Bandage=Бинт=Venda
 `);
 add(`
 OBJ_CatTailShrub=Рогоз=Enea|CattailStalk=Стебель рогоза=Tallo de enea|CattailTinder=Головка рогоза=Espiga de enea|RoseHipBush=Куст шиповника=Rosal silvestre|RoseHip=Плоды шиповника=Escaramujo|MapleSapling=Молодой клён=Brote de arce|BirchSapling=Молодая берёза=Brote de abedul|OldMansBeard=Лишайник «Борода старика»=Liquen barba de viejo|OldMansBeardHarvested=Лишайник «Борода старика»=Liquen barba de viejo|ReishiMushroom=Гриб рейши=Seta reishi|Burdock=Лопух=Bardana|OBJ_BurdockPlant=Лопух=Bardana|Acorn=Жёлудь=Bellota|PreHarvest=Ресурс у дерева=Recurso del árbol|Rabbit=Кролик=Conejo|Moose=Лось=Alce|Wolf=Волк=Lobo|Wolf_grey=Лесной волк=Lobo de bosque|Wolf_Starving=Голодный волк=Lobo hambriento|Bear=Медведь=Oso|Stag=Олень=Ciervo|Doe=Олениха=Cierva|Ptarmigan=Куропатка=Perdiz nival|CougarA=Пума=Puma|Deer=Олень=Ciervo|RabbitCarcass=Тушка кролика=Cadáver de conejo|Gut=Кишки=Tripas|RabbitPelt=Шкурка кролика=Piel de conejo|Water500ml=Вода · 0,5 л=Agua · 0,5 l|Water1000ml=Вода · 1 л=Agua · 1 l|CoffeeTin=Банка кофе=Lata de café|GreenTeaPackage=Травяной чай=Infusión|EnergyBar=Энергетический батончик=Barrita energética|GranolaBar=Батончик мюсли=Barrita de cereales|CandyBar=Шоколадка=Chocolatina|CannedBeans=Фасоль в банке=Judías en conserva|CannedSardines=Банка сардин=Sardinas en conserva|CannedCorn=Банка кукурузы=Maíz en conserva|CannedHam=Ветчина в банке=Jamón en conserva|TomatoSoupCan=Томатный суп=Sopa de tomate|KetchupChips=Чипсы=Patatas fritas|MRE=Сухой паёк=Ración militar|BeefJerky=Вяленая говядина=Cecina|PeanutButter=Арахисовая паста=Mantequilla de cacahuete|PinnacleCanPeaches=Банка персиков=Melocotones en conserva|Soda=Газировка=Refresco|SodaEnergy=Энергетик=Bebida energética|SodaGrape=Виноградная газировка=Refresco de uva|SodaOrange=Апельсиновая газировка=Refresco de naranja|CondensedMilk=Сгущённое молоко=Leche condensada|Crackers=Крекеры=Galletas saladas|DogFood=Собачий корм=Comida para perros|CookingOil=Растительное масло=Aceite de cocina|Potato=Картофель=Patata|Broth=Бульон=Caldo|Carrot=Морковь=Zanahoria|Salt=Соль=Sal|Flour=Мука=Harina|MapleSyrup=Кленовый сироп=Sirope de arce|OatsTin=Овсянка=Avena
 `);
 add(`
 BankA=Банк=Banco|PostOfficeA=Почтовое отделение=Oficina de correos|FarmHouseA=Фермерский дом=Casa de la granja|FarmHouseABasement=Подвал фермы=Sótano de la granja|GreyMothersHouseA=Дом Серой Матери=Casa de Madre Gris|HuntingLodgeA=Охотничий домик=Refugio de caza|LighthouseA=Маяк=Faro|MaintenanceShedA=Ремонтный цех=Taller de mantenimiento|AFTerminal=Аэровокзал=Terminal|AFHangar=Ангар=Hangar|QuonsetGasStation=Заправка «Квонсет»=Gasolinera Quonset|BlackrockPowerplantA=Электростанция=Central eléctrica|BlackrockInteriorASurvival=Тюрьма «Чёрный камень»=Prisión de Blackrock|BlackrockSteamTunnelsASurvival=Паровые туннели=Túneles de vapor|BlackrockMineA=Шахта Чёрного камня=Mina de Blackrock|RadioControlHut=Домик у вышки=Caseta de radio|Dam=ГЭС «Картер»=Presa Carter|DamTransitionZone=Нижняя плотина=Presa inferior|CommunityHallA=Общественный центр=Centro comunitario|Bank=Банк=Banco|PumpHouse=Насосная станция=Estación de bombeo|MiningRegionMine=Шахта=Mina|MineConcentratorBuilding=Обогатительная фабрика=Planta de concentración|ConvenienceStoreA=Магазин=Tienda|RuralStoreA=Сельский магазин=Tienda rural|MetalBox=Металлический ящик=Caja metálica|BackPack=Рюкзак=Mochila|PlasticBox=Пластиковый ящик=Caja de plástico|PotatoSack=Мешок картошки=Saco de patatas|FirstAidKit=Аптечка=Botiquín|FirstAidKitB=Аптечка=Botiquín|Cooler=Холодильник переносной=Nevera portátil|MedicalLocker=Медицинский шкаф=Armario médico|LockerA=Шкафчик=Taquilla|MetalLockerA=Металлический шкаф=Taquilla metálica|SteamerTrunk=Сундук=Baúl|ForestryCrate=Деревянный ящик=Cajón de madera|MetalDesk=Металлический стол=Escritorio metálico|InteriorDesk=Письменный стол=Escritorio|CarSedanGloveBox_Prefab=Бардачок седана=Guantera del coche|CarTruckGloveBox_Prefab=Бардачок пикапа=Guantera de la camioneta|CarRailwayTruckGloveBox_Prefab=Бардачок путевой машины=Guantera del vehículo ferroviario|CarSedanTrunkDoor_Prefab=Багажник седана=Maletero del coche|CoalBin=Бункер для угля=Depósito de carbón|BookArchery=Книга о стрельбе из лука=Manual de tiro con arco|BookCarcassHarvesting=Книга о разделке туш=Manual de despiece|BookIceFishing=Книга о рыбалке=Manual de pesca|BookCooking=Книга о кулинарии=Manual de cocina|BookFireStarting=Книга о разведении огня=Manual de fuego|BookMending=Книга о шитье=Manual de costura|BookGunsmithing=Оружейное дело=Armería|BookRevolverFirearm=Книга о револьвере=Manual de revólver|BookRifleFirearm=Книга о стрельбе из ружья=Manual de rifle|BookRifleFirearmAdvanced=Точные выстрелы=Tiro avanzado
 `);
 add(`
 BasicGloves=Перчатки=Guantes|BasicBoots=Ботинки=Botas|BasicShoes=Туфли=Zapatos|Balaclava=Балаклава=Pasamontañas|BallisticVest=Бронежилет=Chaleco antibalas|BaseballCap=Бейсболка=Gorra|BasicWoolHat=Шерстяная шапка=Gorro de lana|BasicWoolScarf=Шерстяной шарф=Bufanda de lana|CargoPants=Брюки карго=Pantalones cargo|CombatBoots=Армейские ботинки=Botas militares|CombatPants=Военные штаны=Pantalones militares|CottonHoodie=Толстовка=Sudadera|CottonShirt=Рубашка из хлопка=Camisa de algodón|CottonSocks=Хлопковые носки=Calcetines de algodón|Crampons=Кошки=Crampones|EarMuffs=Наушники=Orejeras|Gauntlets=Рукавицы=Manoplas|HeavyParka=Тяжёлая парка=Parka pesada|InsulatedBoots=Утеплённые ботинки=Botas forradas|InsulatedPants=Утеплённые штаны=Pantalones térmicos|InsulatedVest=Утеплённая жилетка=Chaleco térmico|Jeans=Джинсы=Vaqueros|Mittens=Варежки=Manoplas|MooseHideBag=Сумка из шкуры лося=Bolsa de piel de alce|SkiBoots=Лыжные ботинки=Botas de esquí|SkiGloves=Лыжные перчатки=Guantes de esquí|SkiJacket=Лыжная куртка=Chaqueta de esquí|Toque=Вязаная шапка=Gorro de punto|WorkBoots=Рабочие ботинки=Botas de trabajo|WorkGloves=Рабочие перчатки=Guantes de trabajo|WoolSocks=Шерстяные носки=Calcetines de lana|WoolSweater=Шерстяной свитер=Jersey de lana|WorkPants=Рабочие брюки=Pantalones de trabajo
 `);
 const patterns=[
  [/^VisorNote/,'Записка под козырьком','Visor note','Nota del parasol'],[/^Book[A-Z](?:open)?$/,'Книга','Book','Libro'],
  [/^Human/,'Останки человека','Human remains','Restos humanos'],[/^LakeCabin/,'Домик на озере','Lake cabin','Cabaña del lago'],
  [/^FishingCabin/,'Рыбацкий домик','Fishing cabin','Cabaña de pesca'],[/^MiltonHouse/,'Дом в Милтоне','Milton house','Casa de Milton'],[/^CoastalHouse/,'Прибрежный дом','Coastal house','Casa costera'],
  [/^PrepperCache/,'Тайник выживальщика','Prepper cache','Alijo de superviviente'],[/^Church/,'Церковь','Church','Iglesia'],[/^Bunker/,'Бункер','Bunker','Búnker'],[/^Cave/,'Пещера','Cave','Cueva'],
  [/^MetalLocker/,'Шкафчик','Locker','Taquilla'],[/^Drawer/,'Выдвижной ящик','Drawer','Cajón'],[/^Suitcase/,'Чемодан','Suitcase','Maleta'],
  [/^InsulatedFlask/,'Термос','Flask','Termo'],[/^(SpawnPrefab|PrefabSpawn)_?TruckLoot/i,'Предметы в машине','Items in vehicle','Objetos en vehículo']
 ];
 const trim=s=>String(s||'').trim().replace(/\s*(?:\(\d+\)|\(Clone\))$/i,'').replace(/^(?:GEAR|WILDLIFE|CONTAINER|CORPSE)_/,'');
 function name(raw,lang=0){
  const k=trim(raw).replace(/_aurora$/i,'');
  const word=words.get(k.toLowerCase())?.[lang]||patterns.find(r=>r[0].test(k))?.[1+lang];
  return word||k.replace(/_Prefab$/i,'').replace(/_/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2')||String(raw);
 }
 const fold=s=>String(s).toLowerCase().replaceAll('ё','е').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\d]+/gu,' ').trim();
 const index=s=>fold([s,name(s),name(s,1),name(s,2),/GEAR_Rifle/.test(s)?'винтовка ружье':'',/MagnifyingLens/.test(s)?'увеличительное стекло':'',/Hatchet/.test(s)?'топорик':'',/Hatchet|Knife|Hacksaw|Hammer|Prybar/.test(s)?'инструменты':'',/Ammo/.test(s)?'боеприпасы патроны':'',/Soda/.test(s)?'газировка напиток':'',/CampOffice/.test(s)?'турбаза офис':''].join(' '));
 return {name,index,fold};
})();

function BpsSearch(root,options={}){
 const lang=options.language||0;
 const T=(ru,en,es)=>[ru,en,es][lang]||en;
 const label=n=>BpsLexicon.name(n,lang);
 const clean=s=>String(s??'').replace(/[<>"'&]/g,t=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[t]));
 const fold=BpsLexicon.fold,collator=new Intl.Collator(['ru','en','es'][lang],{numeric:true});
 const source=document.getElementById('bps-possibilities');
 const d=options.data||JSON.parse(source.textContent);
 if(d?.schema!=='bps.possible/1'||d.modes.length!==5)throw new Error('BPS compatibility');
 const {names,marks,groups,facts,doors,scenes,pools}=d,buildId=d.build;
 const titles=names.map(label),keys=names.map(BpsLexicon.index);
 const fmt=n=>new Intl.NumberFormat(['ru','en','es'][lang],{maximumFractionDigits:2}).format(n);
 const modeNames=T(['Пилигрим','Скиталец','Сталкер','Незваный гость','Страдания'],['Pilgrim','Voyageur','Stalker','Interloper','Misery'],['Peregrino','Viajero','Acechador','Intruso','Miseria']);
 const modes=T(['Пил.','Скит.','Стал.','Незв.','Страд.'],['Pil.','Voy.','Sta.','Int.','Mis.'],['Per.','Via.','Ace.','Int.','Mis.']);
 const typeNames=T(['Предмет','Растение','Контейнер','Набор вариантов','Зона животных','Туша','Зона разброса','Вариант снаряжения'],['Item','Plant','Container','Choice of items','Wildlife zone','Carcass','Scatter area','Gear variant'],['Objeto','Planta','Contenedor','Selección','Zona de fauna','Cadáver','Área de aparición','Variante']);
 const desc=T(['Возможное место','Есть неопределённость','Исключено правилом'],['Candidate','Needs verification','Excluded by rule'],['Posible','Por verificar','Excluido por regla']);
 const regionTitles=[
  [3,'Загадочное озеро','Mystery Lake','Lago del Misterio'],[4,'Прибрежное шоссе','Coastal Highway','Autopista costera'],[5,'Отрадная долина','Pleasant Valley','Valle apacible'],[6,'Зона запустения','Desolation Point','Punta desolación'],[7,'Волчья гора','Timberwolf Mountain','Montaña del Lobo'],[8,'Одинокая топь','Forlorn Muskeg','Ciénaga inhóspita'],[9,'Разбитая железная дорога','Broken Railroad','Ferrocarril roto'],[10,'Милтон','Mountain Town','Pueblo de montaña'],[11,'Долина Тихой реки','Hushed River Valley','Valle del Río Silencioso'],[12,'Бледная бухта','Bleak Inlet','Ensenada lúgubre'],[13,'Пепельный каньон','Ash Canyon','Cañón de cenizas'],[14,'Чёрный камень','Blackrock','Blackrock'],[15,'Перевал странствий','Transfer Pass','Paso de transbordo'],[16,'Брошенный аэродром','Forsaken Airfield','Aeródromo abandonado'],[17,'Зона заражения','Zone of Contamination','Zona de contaminación'],[18,'Отрезанный перевал','Sundered Pass','Paso dividido'],[21,'Ущелье','Ravine','Barranco'],[22,'Извилистая река','Winding River','Río sinuoso'],[23,'Разбитое шоссе','Crumbling Highway','Autopista derruida'],[24,'Перевал смотрителя','Keeper’s Pass','Paso del guarda'],[25,'Дальняя ж/д ветка','Far Range Branch Line','Ramal de la Cordillera Lejana']
 ];
 const region=k=>regionTitles.find(r=>r[0]===k)?.[1+lang]||'';
 const outside=new Map(),enter=new Map(),members=new Map(),inRoom=new Map(),areas=new Map();
 function push(m,k,v){if(!m.has(k))m.set(k,[]);m.get(k).push(v)}
 for(const [scene,base,k,area,scope] of scenes){if(k)outside.set(base,k);if(!areas.has(base))areas.set(base,{k,scope,rooms:new Set(k?[k]:[])})}
 for(const [l,to,x,y,z,n,b,inst] of doors){
  const [layer,from,k]=scenes[l],dest=areas.get(to);
  if(k&&dest&&!dest.k){
   dest.rooms.add(k);push(enter,to,{layer,from,k,x,y,z,n,b,inst});
  }
  if(outside.get(to)&&!k)areas.get(from).rooms.add(outside.get(to));
 }
 const resolved=scenes.map(([layer,base,k,area,scope])=>{
  const loc=areas.get(base),rooms=[...loc.rooms];
  const title=k?region(k):label(base);
  const sceneName=title===base?base:title+' · '+base;
  return {layer,base,k,area,scope,rooms,title,sceneName,match:fold(layer+' '+BpsLexicon.index(base)+' '+rooms.map(region).join(' '))};
 });
 const choices=f=>{
  const a=f.items||[],list=a.map(e=>({id:e[0],slot:e,src:e[4]}));
  for(const [key,code] of [['table',2],['locked',9]]){
   const t=pools[f[key]];
   if(t)for(const e of t[1])list.push({id:e[0],slot:e,src:code});
  }
  return list;
 };
 const indexed=facts.map(f=>({data:f,extra:choices(f)}));
 for(let id=0;id<marks.length;id++){
  const [l,t]=marks[id];const loc=resolved[l];
  push(inRoom,loc.base,id);for(const k of loc.rooms)push(members,k,id);
 }
 const entry=(id,specific=null)=>{
  const p=marks[id],f=indexed[p[8]],loc=resolved[p[0]],v=specific?.slot;
  const xyz=v?.[6]||p.slice(3,6);
  const blocked=p[6]|(v?.[1]||0),unknown=(p[7]|(v?.[2]||0))&~blocked;
  return {id,p,f,loc,xyz,t:p[1],name:specific?.id??p[2],specific,blocked,unknown};
 };
 const check=(e,m)=>e.blocked&(1<<m)?2:e.unknown&(1<<m)?1:0;
 const checkRow=(e,m,short=false)=>{
  const status=check(e,m),txt=desc[status],sym=['●','?','×'][status];
  return `<span class="bp-sign bp-s${status}${m===mode?' bp-lit':''}" title="${modeNames[m]} · ${txt}" aria-label="${modeNames[m]} · ${txt}">${short?sym:`<small>${modeNames[m]}</small><b>${sym}</b>${txt}`}</span>`;
 };
 const option=(value,title)=>`<option value="${clean(value)}">${clean(title)}</option>`;
 const select=(key,title,values)=>`<label class="bp-opt"><span>${title}</span><select data-k="${key}">${values.map(v=>option(...v)).join('')}</select></label>`;
 const allPanels=T('Все регионы','All regions','Todas las regiones');
 const allModes=T('Все сложности','All difficulties','Todas las dificultades');
 const any=T('Все','All','Todos'),find=T('Предмет, дом или животное','Item, building or animal','Objeto, edificio o animal');
 const menu=()=>`<header class="bp-top"><div><div class="bp-pre">BPS MAPS <i>/</i> ${T('ФАЙЛЫ ИГРЫ','GAME FILES','ARCHIVOS DEL JUEGO')} <i>/</i> ${clean(d.build)}</div><h1>${T('Где искать','Where to look','Dónde buscar')}</h1></div>
 <div class="bp-kpi"><div><b>${fmt(marks.length)}</b>${T('источников','sources','fuentes')}</div><div><b>${d.stats.templates}</b>${T('шаблона интерьеров','interior templates','tipos de interior')}</div><button data-bp="guide">${T('Как читать','How to read','Cómo leer')}</button>${options.close?`<button data-bp="close" class="bp-x" aria-label="${T('Закрыть','Close','Cerrar')}">×</button>`:''}</div></header>
 <section class="bp-filter">
 <label class="bp-opt bp-search"><span>${find}</span><input type="search" data-k="find" autocomplete="off" placeholder="${T('Лупа, топор, волк, CampOffice…','Magnifying lens, wolf, CampOffice…','Lupa, lobo, CampOffice…')}"></label>
 ${select('region',T('Регион','Region','Región'),[[0,allPanels],...regionTitles.map(r=>[r[0],r[lang+1]]),[-1,T('Без привязки','Unlinked','Sin vincular')]])}
 ${select('scene',T('Сцена или помещение','Scene or interior','Escena o interior'),[['',any]])}
 ${select('kind',T('Источник','Source','Fuente'),[[-1,any],...typeNames.map((x,i)=>[i,x]),[8,T('Транспорт','Vehicles','Vehículos')]])}
 ${select('mode',T('Сложность','Difficulty','Dificultad'),[[-1,allModes],...modeNames.map((x,i)=>[i,x])])}
 </section>
 <div class="bp-sub"><div data-k="count" role="status"></div><div class="bp-tags">
 ${desc.map((t,i)=>`<label><input data-k="s${i}" type="checkbox" ${i<2?'checked':''}><i class="bp-s${i}">${['●','?','×'][i]}</i> ${t}</label>`).join('')}
 </div><button data-bp="clear">${T('Сбросить','Reset','Limpiar')}</button></div>
 <div class="bp-grid">
 <div class="bp-left"><div class="bp-columns"><div>${T('Объект и место','Object and place','Objeto y lugar')}</div>${modes.map((n,i)=>`<span title="${modeNames[i]}">${n}</span>`).join('')}</div>
 <div class="bp-list" data-k="list"></div></div>
 <div data-k="detail" class="bp-card"></div></div>`;
 root.setAttribute('class','bp-guide');
 root.innerHTML=menu();
 const el=k=>root.querySelector('[data-k="'+k+'"]');
 let mode=Number.isInteger(options.mode)?options.mode:-1,active=null,shown=[],rendered=0,refreshTask;
 el('mode').value=mode;
 const initialRegion=members.has(+options.region)?+options.region:0;
 el('region').value=initialRegion;
 function sceneMenu(){
  const k=+el('region').value,was=el('scene').value;
  const values=[...areas].filter(([key,a])=>inRoom.has(key)&&(!k||(k<0?!a.rooms.size:a.rooms.has(k))));
  values.sort((a,b)=>+!!b[1].k-+!!a[1].k||collator.compare(label(a[0]),label(b[0])));
  el('scene').innerHTML=option('',T('Все места','All locations','Todos los lugares'))+values.map(([key,a])=>{
   const title=a.k?region(a.k):label(key);
   return option(key,title+(title===key?'':' · '+key));
  }).join('');
  el('scene').value=values.some(v=>v[0]===was)?was:'';
 }
 sceneMenu();
 if(inRoom.has(options.scene)&&[...el('scene').options].some(o=>o.value===options.scene))el('scene').value=options.scene;
 el('find').value=options.query||'';
 const vehicle=/sedan|glovebox|cartruck|trunkdoor|visor|truckloot|railwaytruck|pickup|carbattery/i;
 const searchBody=(index,terms)=>terms.every(q=>index.includes(q));
 const resolveTitle=e=>{
  const opts=e.f.extra,choices=new Set(opts.map(q=>q.id));
  if(!e.specific&&[1,3,4,6,7].includes(e.t)&&opts.length&&(choices.size===1||e.t===1||e.t===4))return titles[opts[0].id];
  return titles[e.name];
 };
 const path=e=>{
  const {loc}=e;
  if(loc.k)return loc.title;
  return [loc.title,loc.rooms.map(region).join(' / ')].filter(Boolean).join(' · ');
 };
 const detailTitle=T('Разбор источника','Source details','Detalles de la fuente');
 function run(){
  clearTimeout(refreshTask);
  const a=el('scene').value,k=+el('region').value,t=+el('kind').value,q=fold(el('find').value),qs=q?q.split(' '):[];
  mode=+el('mode').value;
  const states=[0,1,2].map(n=>el('s'+n).checked);
  const results=[],checkGroups=new Map();
  function add(row){
   const state=mode<0?(row.blocked===31?2:((row.blocked|row.unknown)===31?1:0)):check(row,mode);
   if(states[state])results.push(row);
  }
  for(const id of (a?inRoom.get(a):k>0?members.get(k):marks.keys())||[]){
   const p=marks[id],loc=resolved[p[0]],f=indexed[p[8]];
   if(k===-1&&loc.rooms.length||t>=0&&t<8&&p[1]!==t)continue;
   if(t===8&&!vehicle.test(names[p[2]]+' '+(names[f.data.holder]||'')))continue;
   if(!q||searchBody(keys[p[2]],qs)||searchBody(loc.match,qs)||f.data.holder&&searchBody(keys[f.data.holder],qs)){
    add(entry(id));continue;
   }
   let terms=qs.filter(x=>!loc.match.includes(x));
   // Reuse a single list of per-choice matches across identical source descriptions.
   const cacheKey=p[8]+'#'+terms.join(' ');
   if(!checkGroups.has(cacheKey))checkGroups.set(cacheKey,f.extra.filter(v=>searchBody(keys[v.id],terms)));
   const seen=new Set();
   for(const v of checkGroups.get(cacheKey)){
    const token=[v.id,v.src,...(v.slot[6]||[])].join('/');
    if(!seen.has(token)){seen.add(token);add(entry(id,v))}
   }
  }
  const scores=results.map((r,i)=>{
   const grade=mode<0?(r.blocked===31?2:(r.blocked|r.unknown)===31?1:0):check(r,mode);
   const main=(q&&(fold(titles[r.name])===q||fold(names[r.name])===q))?0:1;
   const rank=([0,1,2,3,4,5,6,7].indexOf(r.t));
   return [i,grade*1e7+main*1e6+(r.specific?.src===2||r.specific?.src===9?1e5:0)+rank*5000+(r.loc.k||r.loc.rooms[0]||45)*10+(r.loc.k?0:1)];
  });
  scores.sort((a,b)=>a[1]-b[1]);
  shown=scores.map(([id])=>results[id]);
  el('list').replaceChildren();el('list').scrollTop=0;rendered=0;
  el('count').textContent=T('Найдено','Results','Resultados')+' · '+fmt(shown.length);
  root.querySelectorAll('.bp-columns span').forEach((v,i)=>v.classList.toggle('bp-hi',mode===i));
  if(!shown.length){
   const message=T('Ничего не найдено. Проверьте фильтры или включите исключённые позиции.','No results. Try other filters or include excluded records.','No hay resultados. Cambia los filtros o incluye los registros excluidos.');
   el('list').innerHTML=`<p class="bp-empty">${message}</p>`;
   active=null;guide();return;
  }
  const wanted=options.pin;
  if(Number.isInteger(wanted)){
   const i=shown.findIndex(e=>e.id===wanted);
   if(i>0)shown.unshift(shown.splice(i,1)[0]);
   options.pin=null;
  }
  more();selectRow(0,false);
 }
 function more(){
  el('list').querySelector('.bp-more')?.remove();
  const frag=document.createDocumentFragment(),limit=Math.min(rendered+60,shown.length);
  for(;rendered<limit;rendered++){
   const r=shown[rendered],btn=document.createElement('button');
   btn.className='bp-row';btn.type='button';btn.dataset.row=rendered;
   const floor=r.loc.base==='CampOffice'?(T('Этаж','Floor','Planta')+' '+(r.xyz[1]>=3?2:1)+' · '):'';
   const sub=floor+'X '+fmt(r.xyz[0])+'   Z '+fmt(r.xyz[2])+' · '+(r.specific?titles[r.p[2]]+' / ':'')+path(r);
   btn.innerHTML=`<span class="bp-label"><b>${clean(resolveTitle(r))}</b><small>${clean(sub)}</small></span>${modes.map((n,j)=>checkRow(r,j,true)).join('')}`;
   btn.title=resolveTitle(r)+' · '+sub+' · '+r.xyz.join(' / ');
   frag.append(btn);
  }
  if(limit<shown.length){
   const b=document.createElement('button');b.type='button';b.className='bp-more';b.dataset.bp='more';
   b.textContent=T('Показать ещё','Load more','Ver más')+' · '+Math.min(60,shown.length-limit);
   frag.append(b);
  }
  el('list').append(frag);
 }
 const first=T('Файлы показывают возможные места. Состав конкретного мира зависит от выбора игры.','Files show possible locations. The game determines the outcome for each world.','Los archivos indican ubicaciones posibles. El juego decide el resultado de cada mundo.');
 const meta=(label,value)=>`<div class="bp-pair"><span>${label}</span><b>${clean(value)}</b></div>`;
 function guide(){
  const content=T([
   'Кандидат проходит известные проверки режима. Может не появиться, оказаться частью случайного выбора, закрытого контейнера или недоступной сцены.',
   'Часть условий не установлена. Так отмечены отключённые объекты, расхождения в таблицах выбора и режимы без собственного значения в группе.',
   'На этой сложности известное условие исключает вариант. Может существовать другой источник той же вещи.',
   'При показе всех сложностей выводятся места, которые возможны хотя бы в одном режиме. Включите исключённые, чтобы увидеть остальные. Центр зоны животных или разброса ресурсов не задаёт точку появления.',
   'Фильтры собраны из локальных файлов игры. Здания с общими интерьерами могут использовать один шаблон. Координаты помещения локальные. Внешняя дверь и предмет внутри находятся в разных системах координат.'
  ],[
   'A candidate passed the known rules. The game can still omit it, choose an alternative, lock a container or leave a scene inactive.',
   'Needs verification. Includes inactive objects, conflicting selection tables or groups with no separate value for a difficulty.',
   'A rule excludes this source for that difficulty. There may be another source of the same item.',
   'All difficulties includes locations possible in at least one mode. Enable excluded records to see the rest. A scatter or wildlife centre is not an exact spawn point.',
   'Rules come from local files. Shared rooms may be used in several buildings. Inside positions and outdoor doors use different coordinate frames.'
  ],[
   'El candidato cumple las reglas conocidas. El juego puede omitirlo, elegir otro objeto o dejar un contenedor o zona inaccesible.',
   'Por verificar. Incluye objetos inactivos, tablas contradictorias o grupos sin valor independiente para una dificultad.',
   'Una regla excluye esta opción en esta dificultad. Puede existir otra fuente del mismo objeto.',
   'Todas las dificultades muestra los lugares posibles en al menos un modo. Activa los excluidos para ver el resto. El centro de una zona es orientativo.',
   'Se usan los archivos locales. Varias casas pueden compartir un interior. La puerta y los objetos del interior usan coordenadas diferentes.'
  ]);
 
  el('detail').innerHTML=`<h2>${T('Как читать таблицу','Reading the table','Cómo leer la tabla')}</h2><p>${first}</p>
   ${content.slice(0,3).map((v,i)=>`<p><b class="bp-s${i}">${['●','?','×'][i]} ${desc[i]}</b><br>${v}</p>`).join('')}<p>${content[3]}</p><p>${content[4]}</p>
   <h3>${T('Стартовые регионы','Starting areas','Regiones de inicio')}</h3>
   ${d.modes.map((m,i)=>meta(modeNames[i],m.locked?m.starts.map(s=>region(outside.get(s))||s).join(', ')||'—':T('Выбор региона','Region selection','A elegir'))).join('')}
   <p>${T('Для Порт-Ремнанта и шести участков острова Анна данных сцен в этой сборке нет.','This build has no linked data for Port Remnant and the six Anna routes.','Esta versión no contiene datos para Port Remnant ni para las seis rutas de Anna.')}</p>`;
  el('detail').scrollTop=0;
 }
 function selectRow(i,focus=true){
  active=shown[i];if(!active)return;
  el('list').querySelector('[aria-current=true]')?.removeAttribute('aria-current');
  el('list').querySelector('[data-row="'+i+'"]')?.setAttribute('aria-current','true');
  showDetail(active);
  if(focus&&innerWidth<=820)el('detail').scrollIntoView({block:'start'});
 }
 const sourceText=T(['','Задано в контейнере','Таблица добычи','Случайный выбор','Вариант','Зона разброса','При сборе','Обычные условия','Сияние','При запирании'],['','Container list','Loot table','Random choice','Variant','Scatter area','Harvest','Normal','Aurora','Locked'],['','Lista del contenedor','Tabla de botín','Selección','Variante','Área','Recolección','Normal','Aurora','Cerrado']);
 const coords=xyz=>xyz.map((q,j)=>'XYZ'[j]+' '+fmt(q)).join('     ');
 const axis=q=>Number.isFinite(q)?q.toFixed(2):0;
 function plot(e){
  const scene=e.loc.base,level=scene==='CampOffice'?(e.xyz[1]>=3?2:1):0;
  const alt=y=>!level||level===(y>=3?2:1);
  const pts=[],gates=[];
  for(const id of inRoom.get(scene)||[]){
   const p=marks[id];if(!alt(p[4])||(mode>=0&&p[6]&(1<<mode))||p[6]===31)continue;
   if(p[1]===6)continue;
   pts.push([p[3],p[5],p[1]===2?3:2,titles[p[2]],id]);
  }
  for(const [l,to,x,y,z,n] of doors)if(resolved[l].base===scene&&alt(y))gates.push([x,z,n||to]);
  const x=e.xyz[0],y=e.xyz[2];
  const arr=[...pts,...gates,[x,y]],xs=arr.map(q=>q[0]),ys=arr.map(q=>q[1]);
  const ax=Math.min(...xs),bx=Math.max(...xs),ay=Math.min(...ys),by=Math.max(...ys);
  const scale=Math.min(370/Math.max(4,bx-ax),145/Math.max(4,by-ay),32);
  const X=u=>axis(212+(u-(ax+bx)/2)*scale),Y=u=>axis(96-(u-(ay+by)/2)*scale);
  const bar=[.5,1,2,5,10,20,50,100,200,500,1000].filter(q=>q*scale<=66).at(-1)||1;
  const title=level?T('Этаж ','Floor ','Planta ')+level:T('Все высоты','All elevations','Todas las alturas');
  const foot=T('Точки объектов сверху. Квадраты обозначают двери.','Objects from above. Squares mark doors.','Vista superior. Los cuadrados son puertas.');
  return `<figure class="bp-plot"><figcaption>${title}<span>${clean(scene)} · X / Z</span></figcaption>
   <svg role="img" aria-label="${foot}" viewBox="0 0 424 208">
    <defs><pattern id="bp-graph" width="${axis(Math.max(8,bar*scale/2))}" height="${axis(Math.max(8,bar*scale/2))}" patternUnits="userSpaceOnUse"><path d="M0 0H120 M0 0V120" stroke="#48737a" stroke-width=".75"/></pattern></defs>
    <rect width="424" height="208" fill="url(#bp-graph)" opacity=".55"/>
    ${pts.map(([u,v,r,t,id])=>`<circle cx="${X(u)}" cy="${Y(v)}" r="${r}" fill="${r===3?'#88d0ca':'#629197'}" stroke="#0a222c" stroke-width=".6" data-pick="${id}"><title>${clean(t)}</title></circle>`).join('')}
    ${gates.map(([u,v,t])=>`<rect x="${X(u)}" y="${Y(v)}" transform="translate(-3.5 -3.5)" width="7" height="7" fill="#e1fff6"><title>${clean(t)}</title></rect>`).join('')}
    <g transform="translate(${X(x)},${Y(y)})" fill="#ffbf61" stroke="#081e2b"><circle r="12" opacity=".23"/><circle r="8" fill="none" stroke="#ffc96b" stroke-width="1.7"/><circle r="4.3"/></g>
    <g transform="translate(17,193)" fill="#b9d1da"><path d="M0 -4V0H${axis(scale*bar)}v-4" stroke="#b9d1da" stroke-width="1.6" fill="none"/><text x="${axis(scale*bar+5)}" y="3" font-size="11">${bar} ${T('м','m','m')}</text></g>
   </svg><small>${foot}</small></figure>`;
 }
 let targets=[];
 function showDetail(e){
  const {p,f,loc,t}=e,d=f.data,sel=e.specific;
  const name=resolveTitle(e),raw=names[e.name];
  let info='';
  if(sel)info+=meta(T('Источник','Source','Fuente'),sourceText[sel.src]+' · '+titles[p[2]]);
  if(d.holder!=null)info+=meta(T('Рядом','Nearby','Cerca'),titles[d.holder]);
  const ranged=t===4||t===6;
  if(ranged)info+=meta(T('Радиус, м','Radius, m','Radio, m'),(d.minr?fmt(d.minr)+' – ':'')+fmt(d.r||0));
  if(d.n&&d.n[0]!=null)info+=meta(t===2?T('Случайных предметов','Random items','Objetos aleatorios'):T('Количество','Count','Cantidad'),d.n[0]+' – '+d.n[1]);
  if(d.max)info+=meta(T('Лимит днём / ночью','Day / night cap','Límite día / noche'),mode<0?d.max.map((j,i)=>modes[i]+' '+j.map(n=>n??'?').join('/')).join(' · '):d.max[mode].map(n=>n??'?').join(' / '));
  if(d.base!=null)info+=meta(T('Базовый параметр появления','Base spawn parameter','Parámetro de aparición'),fmt(d.base));
  if(d.empty!=null)info+=meta(T('Параметр пустого результата','Empty result parameter','Parámetro de resultado vacío'),fmt(d.empty));
  if(d.active!=null)info+=meta(T('Параметр активности','Activity parameter','Parámetro de actividad'),fmt(d.active));
  let warnings=[];
  for(const [g,w] of d.groups||[]){
   const [counts,byLevel,n,b,u]=groups[g];
   info+=meta(T('Случайная группа','Random group','Grupo aleatorio'),n+' '+T('вариантов','options','opciones')+' · '+T('вес','weight','peso')+' '+(w??'—'));
   if(mode>=0)info+=meta(T('По режиму / по уровню','Mode / level','Modo / nivel'),(counts[mode]??'?')+' / '+(byLevel[mode]??'?'));
   if((mode>=0?u&1<<mode:u&15))warnings.push(T('Нет единого значения группы. Игровой выбор не определён.','The group has no single confirmed value. The selection is unresolved.','El grupo no tiene un valor confirmado. La selección queda pendiente.'));
  }
  if(d.inactive)warnings.push(T('Изначально выключено. Активация зависит от игры.','Initially disabled. Activation depends on the game.','Inactivo al inicio. La activación depende del juego.'));
  if((mode>=0?e.unknown&(1<<mode):e.unknown&16)&&d.groups&&mode===4)warnings.push(T('Отдельное значение группы для «Страданий» отсутствует.','No explicit Misery value for this group.','No hay valor propio para Miseria en este grupo.'));
  if(t===2)warnings.push(T('Перечислены варианты содержимого. Контейнер может быть пустым.','Possible contents only. The container may be empty.','Contenido posible. El contenedor puede estar vacío.'));
  if(ranged)warnings.push(T('Указан центр зоны. Положение внутри неё меняется.','The position inside the marked area varies.','La ubicación dentro del área puede variar.'));
  if(t===3&&!sel)warnings.push(T('Координаты центра набора. Выберите вариант ниже, чтобы увидеть его положение.','Source centre. Select an option below to see its position.','Centro de la selección. Elige un objeto para ver su posición.'));
  if(loc.layer.includes('_DLC'))warnings.push(T('Слой дополнения должен быть загружен.','The add-on layer must be loaded.','Debe cargarse la expansión.'));
  const extra=f.extra;
  const table=extra.map((item,i)=>{
   const q=entry(e.id,item),v=item.slot;
   return `<button type="button" class="bp-part ${item===sel?'chosen':''}" data-choice="${i}"><span>${clean(titles[item.id])}<small>${sourceText[item.src]}${Number.isFinite(v[3])?' · '+T('вес','weight','peso')+' '+fmt(v[3]):''}${v[6]?' · '+clean(coords(v[6])):''}</small></span><i>${(mode<0?modes.map((n,j)=>j):[mode]).map(j=>checkRow(q,j,true)).join('')}</i></button>`;
  }).join('');
  targets=loc.k?[{k:loc.k,from:loc.base,layer:loc.layer,x:e.xyz[0],y:e.xyz[1],z:e.xyz[2],r:d.r||0}]:enter.get(loc.base)||[];
  const enabled=targets.map((view,i)=>{
   const direction=/BackEnter/i.test(view.n)?T('Задний вход','Rear door','Entrada trasera'):/FrontEnter/i.test(view.n)?T('Главный вход','Front door','Entrada principal'):'';
   const where=loc.k?T('Показать на карте','Show on map','Ver en el mapa'):direction?direction+' · '+region(view.k):T('Ко входу','Entrance','Entrada')+' · '+region(view.k)+(targets.length>1?' '+(i+1):'');
   if(!options.locate||!options.project(view))return '';
   return `<button class="bp-route" type="button" data-place="${i}" title="${clean(coords([view.x,view.y,view.z]))}">${where} ↗</button>`;
  }).join('');
  const because=d.xp?T('Есть прямое ограничение режима.','Includes an explicit mode restriction.','Hay una restricción de modo explícita.'):'';
  const baseNote=T('Базовые числа и веса не равны итоговому шансу.','Base values and weights are not final chances.','Los valores base y pesos no son probabilidades finales.');
  el('detail').innerHTML=`<div class="bp-pre">${typeNames[t]} <i>/</i> ${clean(loc.layer)} <i>№ ${p[9]}</i></div>
    <h2>${clean(name)}</h2><p class="bp-origin">${clean(path(e))}</p>
    <div class="bp-code"><code>${clean(raw)}</code><code>${clean(coords(e.xyz))}</code></div>
    ${enabled?`<div class="bp-place">${enabled}</div>`:''}
    <div class="bp-matrix">${modes.map((n,i)=>checkRow(e,i)).join('')}</div>
    <p>${first} ${because}</p>
    ${loc.scope==='interior'?plot(e):''}
    ${warnings.length?`<aside class="bp-notice">${[...new Set(warnings)].join(' ')}</aside>`:''}
    ${info?`<h3>${detailTitle}</h3>${info}<p>${baseNote}</p>`:''}
    ${extra.length?`<h3>${T('Связанные варианты','Associated options','Opciones asociadas')} · ${extra.length}</h3>${table}`:''}
    <p class="bp-foot">${clean(loc.layer)} · ${clean(buildId)}${e.id>=0?' #'+e.id:''}</p>`;
  el('detail').scrollTop=0;
 }
 function go(state){
  el('region').value=members.has(+state.region)?+state.region:0;
  sceneMenu();
  el('scene').value=[...el('scene').options].some(o=>o.value===state.scene)?state.scene:'';
  el('kind').value=state.kind??-1;el('mode').value=state.mode??-1;
  el('find').value=state.query||'';
  for(let i=0;i<3;i++)el('s'+i).checked=i<2||!!state.include;
  options.pin=state.pin;
  run();
 }
 root.oninput=ev=>{
  const k=ev.target.dataset.k;if(!k)return;
  if(k==='region'){el('scene').value='';sceneMenu()}
  if(k==='find'){clearTimeout(refreshTask);refreshTask=setTimeout(run,100)}
  else run();
 };
 root.onclick=ev=>{
  const target=ev.target.closest('button,[data-pick]');if(!target)return;
  const attr=target.dataset;
  if(attr.row!==undefined){selectRow(+attr.row);return}
  if(attr.place!==undefined&&active){
   const t=targets[+attr.place];
   options.locate(t,active.loc.k?resolveTitle(active):label(active.loc.base),active.id,mode,active.xyz);
   return;
  }
  if(attr.pick!==undefined){
   const id=+attr.pick,index=shown.findIndex(row=>row.id===id);
   if(index>=0&&index<rendered)selectRow(index,false);
   else{active=entry(id);showDetail(active)}
   return;
  }
  if(attr.choice!==undefined&&active){
   active=entry(active.id,active.f.extra[+attr.choice]);showDetail(active);return;
  }
  switch(attr.bp){
   case 'close':options.close?.();break;
   case 'guide':guide();if(innerWidth<=820)el('detail').scrollIntoView();break;
   case 'more':more();break;
   case 'clear':go({});break;
  }
 };
 run();
 return {go,records:()=>shown.length,active:()=>active,focus:()=>el('find').focus(),cleanup:()=>clearTimeout(refreshTask)};
}

