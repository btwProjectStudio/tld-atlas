
'use strict';
// Presets and supply counts belong to a playthrough and travel with its backup.
function presets(){
 const r=run(),ids=Array.from(active);
 const options=r.presets.map((o,i)=>`<div class="split">
  ${row('usePreset:'+i,ico('filter',17),esc(o.title),`<small>${o.ids.length}</small>`)}
  ${tip('forgetPreset:'+i,'trash',t('Удалить набор','Remove preset'))}
 </div>`).join('');
 dialog(t('Наборы фильтров','Filter presets'),
  (options||note(t('Выберите типы меток на карте и сохраните их вместе. Наборы доступны во всех регионах этого прохождения.','Select pin types on the map and save them together. Presets work in every region of this playthrough.')))+
  (ids.length&&r.presets.length<25?`<form id="preset">
  ${title(t('Текущий выбор','Current selection'),ids.length)}
  ${note(ids.slice(0,8).map(typeOf).join(' · ')+(ids.length>8?' …':''))}
  <label class="field">${t('Название набора','Preset name')}<input name="title" maxlength="45" required></label>
  <button class="accent" type="submit">${t('Сохранить набор','Save preset')}</button></form>`:note(r.presets.length>=25?t('Сохранено 25 наборов.','25 presets saved.'):t('Сейчас фильтры не выбраны.','No active filters.'))));
 const form=$('preset');
 if(!form)return;
 form.onsubmit=e=>{
  e.preventDefault();const title=form.elements.title.value.trim();if(!title)return;
  r.presets.push({title,ids});commit();$('dialog').close();list(true);
  toast(t('Набор сохранён','Preset saved'));
 };
}
function supplies(){
 const r=run();
 const entries=r.stock.map((it,i)=>`<div class="split supply">
  ${btn('stock:'+i,null,`<span>${esc(it.title)}<small>${nameOf(it.k)} · ${esc(it.spot)}</small></span>${ico('edit',14)}`,'row')}
  <div class="split">${tip('dec:'+i,'minus',t('Уменьшить','Decrease'))}<strong>${it.total}</strong>${tip('inc:'+i,'plus',t('Увеличить','Increase'))}</div>
 </div>`).join('');
 dialog(t('Запасы по регионам','Regional supplies'),
  note(t('Записывайте, что и где осталось. Количество меняется вручную.','Track what you left and where. Adjust quantities manually.'))+
  (r.stock.length<500?btn('stock:new','plus',t('Добавить припасы','Add supplies'),'accent'):'')+entries);
}
function supplyForm(position){
 const target=run().stock[+position],k=target?.k||region;
 dialog(t('Запасы','Supplies'),`<form id="supply">
  <label class="field">${t('Предмет','Item')}<input name="title" required maxlength="70" value="${esc(target?.title)}"></label>
  <label class="field">${t('Регион','Region')}<select name="region">${K.map(n=>`<option value="${n}" ${n===k?'selected':''}>${nameOf(n)}</option>`).join('')}</select></label>
  <label class="field">${t('Где лежит','Storage location')}<input name="spot" maxlength="80" required value="${esc(target?.spot)}"></label>
  <label class="field">${t('Количество в штуках','Quantity')}<input name="total" type="number" min="0" max="9999" step="1" required value="${target?.total??1}"></label>
  <div class="split"><button type="submit" class="accent">${t('Сохранить','Save')}</button>${target?tip('clearStock:'+position,'trash',t('Удалить','Delete'),'secondary'):''}</div></form>`);
 const form=$('supply');form.elements.title.focus();
 form.onsubmit=e=>{
  e.preventDefault();const data=new FormData(form);
  const title=data.get('title').trim(),spot=data.get('spot').trim();if(!title||!spot)return;
  const entry={k:+data.get('region'),total:+data.get('total'),title,spot};
  if(target)Object.assign(target,entry);else run().stock.push(entry);
  commit();supplies();list(true);
 };
}
function confirmErase(text,remove){
 dialog(t('Удалить запись?','Delete record?'),note(esc(text))+btn('erase','trash',t('Удалить','Delete'),'accent'));
 $('dialog').querySelector('[data-a="erase"]').onclick=()=>{remove();commit();list(true)};
}

