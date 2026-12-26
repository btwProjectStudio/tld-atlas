'use strict';
// An opt-in foreground sample. Only intervals, anonymous long-task durations and
// one timestamp per active frame are retained. Nothing is stored or transmitted.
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
  const {idle,frames,input,duration,relative,longTasks}=result;
  const ms=v=>v.toFixed(1)+(lang?' ms':' мс');
  return ['BPS Maps · r'+PACK.revision+' · '+PACK.tag,
   t('Покой','Idle')+' · '+ms(idle.median)+' · n='+idle.n,
   t('Кадры','Frames')+' · '+(duration/1000).toFixed(1)+t(' с',' s')+' · n='+frames.n+
    ' · p50 '+ms(frames.median)+' · p95 '+ms(frames.p95)+' · max '+ms(frames.max)+' · >50 '+t('мс','ms')+' × '+frames.long,
   t('Относительно покоя','Relative to idle')+' · >1.5×: '+relative.one+'/'+frames.n+' · >2×: '+relative.two+'/'+frames.n+' · >20 '+t('мс','ms')+': '+relative.abs20,
   input?t('Ввод → следующий rAF','Input → next rAF')+' · n='+input.n+' · p95 '+ms(input.p95)+' · p50 '+ms(input.median)+' · max '+ms(input.max):t('Ввод не зарегистрирован','No input recorded'),
   longTasks===null?t('Длинные задачи: недоступно','Long tasks: unavailable'):t('Длинные задачи ≥50 мс','Long tasks ≥50 ms')+' · n='+longTasks.n+(longTasks.n?' · '+t('сумма','total')+' '+ms(longTasks.total)+' · max '+ms(longTasks.max):'')].join('\n');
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
  const explanation=note(t('p95 — интервал, в который уложились 95% интервалов rAF. Пороги 1,5× и 2× сравниваются с медианой покоя. Длинные задачи — работа главного потока от 50 мс, если браузер поддерживает измерение. Ввод — от первого события в кадре до следующего вызова браузера. Это не частота монитора, задержка экрана или загрузка CPU/GPU.','95% of rAF intervals were at or below p95. The 1.5× and 2× thresholds use the idle median. Long tasks are main-thread tasks of at least 50 ms, if supported. Input timing runs from the first event in a frame to the next animation callback. This is not display refresh, physical latency or CPU/GPU utilization.'));
  const output=result?'<textarea id="timingReport" readonly rows="8" aria-label="'+t('Результат замера','Check result')+'">'+esc(report())+'</textarea>'+
   '<div id="timingActions">'+btn('timingCopy','save',t('Скопировать','Copy result'),'secondary')+again+'</div><p id="timingFeedback" role="status"></p>'+explanation+issue():'';
  dialog(label(),btn('info','back',t('О карте','About the map'),'link')+output+intro+(result?'':again)+privacy);
 }
 function input(e){
  if(!session?.active||session.pending!==null||!e.isTrusted)return;
  if(e.type==='pointermove'&&!e.buttons&&e.pointerType!=='touch')return;
  const now=performance.now();
  if(e.timeStamp>0&&e.timeStamp<=now&&now-e.timeStamp<10000)session.pending=e.timeStamp;
 }
 function observeTasks(s){
  if(typeof PerformanceObserver==='undefined'||!PerformanceObserver.supportedEntryTypes?.includes('longtask'))return;
  try{
   const record=entries=>{if(!s.active)return;for(const e of entries)if(e.startTime>=s.start&&e.duration>=50)s.tasks.push(e.duration)};
   const observer=new PerformanceObserver(list=>record(list.getEntries()));
   observer.observe({entryTypes:['longtask']});
   s.observer=observer;s.tasks=[];s.recordTasks=record;
  }catch{ /* Unsupported or restricted browser. Report unavailable, not zero. */ }
 }
 function hidden(){if(document.hidden)cancel()}
 function cleanup(){
  if(!session)return;
  cancelAnimationFrame(session.id);
  session.observer?.disconnect();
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
   if(s.observer)s.recordTasks(s.observer.takeRecords());
   cleanup();
   if(!s.frames.length||!s.idle.length){
    meter.hidden=true;toast(t('Недостаточно кадров. Повторите замер.','Too few frames. Try again.'));return;
   }
   const idle=summary(s.idle),frames=summary(s.frames);
   const relative={one:s.frames.filter(v=>v>1.5*idle.median).length,two:s.frames.filter(v=>v>2*idle.median).length,abs20:s.frames.filter(v=>v>20).length};
   const longTasks=s.tasks&&{n:s.tasks.length,total:s.tasks.reduce((a,b)=>a+b,0),max:Math.max(0,...s.tasks)};
   result={idle,frames,input:summary(s.input),duration:elapsed,relative,longTasks};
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
  session={id:0,idle:[],frames:[],input:[],start:null,last:null,active:false,pending:null,observer:null,tasks:null};
  observeTasks(session);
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
