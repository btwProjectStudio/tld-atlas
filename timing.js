'use strict';
// An opt-in foreground sample. Only intervals and one timestamp per active
// frame are retained. Nothing is written to storage or sent to a server.
const frameCheck=(()=>{
 let session=null,result=null;
 const events=['pointerdown','pointermove','wheel','keydown'];
 const label=()=>t('Проверка плавности','Smoothness check');
 const issue=()=>'<a href="https://github.com/btwProjectStudio/tld-atlas/issues/1" target="_blank" rel="noopener noreferrer">'+t('Обсудить результат на GitHub','Discuss on GitHub')+' ↗</a>';
 function summary(values){
  if(!values.length)return null;
  const sorted=values.slice().sort((a,b)=>a-b);
  const at=q=>sorted[Math.ceil(q*sorted.length)-1];
  return {n:sorted.length,median:at(.5),p95:at(.95),max:at(1),long:sorted.filter(v=>v>50).length};
 }
 function report(){
  const {idle,frames,input,duration}=result;
  const ms=v=>v.toFixed(1)+(lang?' ms':' мс');
  return ['BPS Maps · r'+PACK.revision+' · '+PACK.tag,
   t('Покой','Idle')+' · '+ms(idle.median)+' · n='+idle.n,
   t('Кадры','Frames')+' · '+(duration/1000).toFixed(1)+t(' с',' s')+' · n='+frames.n+
    ' · p50 '+ms(frames.median)+' · p95 '+ms(frames.p95)+' · max '+ms(frames.max)+' · >50 '+t('мс','ms')+' × '+frames.long,
   input?t('Ввод → следующий rAF','Input → next rAF')+' · n='+input.n+' · p95 '+ms(input.p95):t('Ввод не зарегистрирован','No input recorded')].join('\n');
 }
 function open(){
  const meter=$('frameMeter');
  if(session){
   dialog(label(),note(t('Замер идёт. Закройте окно, чтобы продолжить, или отмените замер.','Sampling. Close this window to continue, or cancel the check.'))+
    btn('timingCancel','close',t('Отменить замер','Cancel check'),'secondary'));
   return;
  }
  meter.hidden=true;
  const intro=note(t('Сначала не трогайте карту 2 секунды. По сигналу 8 секунд двигайте карту, меняйте масштаб или прокручивайте список. В конце закройте открытое окно и нажмите «Показать результат».','Leave the map still for 2 seconds. When prompted, pan, zoom or scroll a list for 8 seconds. When done, close any open dialog and choose View result.'));
  const privacy=note(t('Результат останется в этой вкладке. В нём нет записей, координат или сведений об устройстве. Публикация только вручную.','The result stays in this tab. It contains no journal, coordinates or device details. You decide whether to share it.'));
  const again=btn('timingStart','timing',result?t('Повторить','Repeat'):t('Начать замер','Start check'),'accent');
  const explanation=note(t('p95 — интервал, в который уложились 95% кадров. Ввод измеряется от первого события в кадре до следующего вызова браузера. Частоту монитора и задержку экрана тест не определяет.','95% of frame intervals were at or below p95. Input timing runs from the first input in a frame to the next animation callback. Display refresh rate and physical latency are not measured.'));
  const output=result?'<textarea id="timingReport" readonly rows="6" aria-label="'+t('Результат замера','Check result')+'">'+esc(report())+'</textarea>'+
   '<div id="timingActions">'+btn('timingCopy','save',t('Скопировать','Copy result'),'secondary')+again+'</div><p id="timingFeedback" role="status"></p>'+explanation+issue():'';
  dialog(label(),btn('info','back',t('О карте','About the map'),'link')+output+intro+(result?'':again)+privacy);
 }
 function input(e){
  if(!session?.active||session.pending!==null||!e.isTrusted)return;
  if(e.type==='pointermove'&&!e.buttons&&e.pointerType!=='touch')return;
  const now=performance.now();
  if(e.timeStamp>0&&e.timeStamp<=now&&now-e.timeStamp<10000)session.pending=e.timeStamp;
 }
 function hidden(){if(document.hidden)cancel()}
 function cleanup(){
  if(!session)return;
  cancelAnimationFrame(session.id);
  document.removeEventListener('visibilitychange',hidden);
  window.removeEventListener('pagehide',cancel);
  for(const name of events)document.removeEventListener(name,input,true);
  session=null;
 }
 function cancel(){
  if(!session)return;
  cleanup();
  $('frameMeter').hidden=true;
  if($('dialog').querySelector('[data-a="timingCancel"]'))$('dialog').close();
  toast(t('Замер прерван','Check cancelled'));
 }
 function tick(ts){
  const s=session;
  if(!s)return;
  if(document.hidden)return cancel();
  if(s.start===null)s.start=ts;
  if(s.last!==null&&ts>s.last)(s.active?s.frames:s.idle).push(ts-s.last);
  s.last=ts;
  if(s.pending!==null){s.input.push(performance.now()-s.pending);s.pending=null}
  const elapsed=ts-s.start,meter=$('frameMeter');
  if(!s.active&&elapsed>=2000){
   s.active=true;s.start=ts;
   meter.textContent=t('Двигайте карту или прокручивайте список · 8 с','Pan, zoom or scroll · 8 s');
  }else if(s.active&&elapsed>=8000){
   cleanup();
   if(!s.frames.length||!s.idle.length){
    meter.hidden=true;toast(t('Недостаточно кадров. Повторите замер.','Too few frames. Try again.'));return;
   }
   result={idle:summary(s.idle),frames:summary(s.frames),input:summary(s.input),duration:elapsed};
   if($('dialog').querySelector('[data-a="timingCancel"]'))return open();
   meter.className='ready';
   meter.innerHTML=btn('timing','timing',t('Показать результат','View result'))+tip('timingHide','close',t('Скрыть','Dismiss'));
   return;
  }
  s.id=requestAnimationFrame(tick);
 }
 function start(){
  if(session||document.hidden)return;
  $('dialog').close();
  const meter=$('frameMeter');
  meter.className='';meter.hidden=false;
  meter.textContent=t('Пока не двигайте карту · 2 с','Keep the map still · 2 s');
  session={id:0,idle:[],frames:[],input:[],start:null,last:null,active:false,pending:null};
  document.addEventListener('visibilitychange',hidden);
  window.addEventListener('pagehide',cancel);
  for(const name of events)document.addEventListener(name,input,{capture:true,passive:true});
  session.id=requestAnimationFrame(tick);
 }
 async function copy(){
  const box=$('timingReport'),feedback=$('timingFeedback');
  if(!box||!feedback)return;
  try{
   await navigator.clipboard.writeText(box.value);
   feedback.textContent=t('Результат скопирован','Result copied');
  }catch{
   if(!box.isConnected)return;
   box.focus();box.select();
   feedback.textContent=t('Скопируйте выделенный текст вручную.','Copy the selected text manually.');
  }
 }
 return {open,start,cancel,copy};
})();
