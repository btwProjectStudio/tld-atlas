
'use strict';
// A separate focus reticle leaves map filters, consent and the field journal alone.
const sourceGuide=(()=>{
 let target=null,edition=null,previous=-1,seq=0;
 const T=bpsText;
 const title=()=>T('Где искать','Where to look','Dónde buscar');
 const symbol='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22S4.5 14.3 4.5 9.5a7.5 7.5 0 0 1 15 0C19.5 14.3 12 22 12 22Z"/><circle cx="12" cy="9.5" r="2.8"/></svg>';
 const project=p=>fieldPoints.project(p.k,p.from,p.layer,p.x,p.z);
 const control=(world=false)=>`<button type="button" class="${world?'float bp-world':'bp-tool'}" data-a="opportunities" title="${title()}" aria-label="${title()}">${symbol}<b>${title()}</b></button>`;
 const matching=()=>target&&target.k===region&&mode==='detail';
 function bar(){
  if(!matching())return '';
  const label=target.mode<0?T('Все сложности','All modes','Todas las dificultades'):localized(experience[target.mode]);
  const close=T('Убрать указатель','Clear focus','Quitar ubicación');
  return `<div class="bp-return float"><button type="button" data-a="returnSource">${symbol}<span>${esc(target.caption)}<small>${title()} · ${esc(label)}</small></span></button><button type="button" data-a="dropSource" aria-label="${close}" title="${close}">×</button></div>`;
 }
 function clear(){target=null;seq++;toolbar();frame()}
 function redraw(){
  if(!matching())return;
  const [x,y]=screen(...target.point);
  const a=reliefIndex[region],units=target.from==='BlackrockTransitionZone'?a.north[1]:a.units;
  const rad=(target.r||0)*units*z;
  ctx.save();
  if(rad>6){ctx.setLineDash([6,4]);circle(x,y,rad,'#ffb35522','#733a1c',3);circle(x,y,rad,'transparent','#ffe4a0',1.7);ctx.setLineDash([])}
  circle(x,y,15,'#ffb43440','#0d2630',5);
  circle(x,y,15,'#ffbd5528','#ffe6a5',2.5);
  circle(x,y,5,'#ffb549','#1e282c',2);
  ctx.strokeStyle='#091e26';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();
  for(const [u,v] of [[1,0],[0,1],[-1,0],[0,-1]]){ctx.moveTo(x+u*12,y+v*12);ctx.lineTo(x+u*21,y+v*21)}
  ctx.stroke();ctx.strokeStyle='#ffcb6b';ctx.lineWidth=1.6;ctx.stroke();ctx.restore();
 }
 function locate(p,caption,id,level){
  const at=project(p);if(!at)return;
  $('bps-guide').close();$('dialog').close();placing=false;
  if(topography.picking())topography.stop();
  if(mode==='world'||region!==p.k)changeRegion(p.k);
  else closePopup();
  target={...p,point:at,caption,id,mode:level};seq++;
  measure();cancelWheel();moving=false;clearTimeout(stopTimer);
  [cx,cy]=at;
  const units=p.from==='BlackrockTransitionZone'?reliefIndex[region].north[1]:reliefIndex[region].units;
  const wide=p.r?Math.min(w,h)*.275/(units*p.r):2.25/units;
  z=clamp(Math.max(wide,fit*2.7),fit,8);constrain();toolbar();frame();
 }
 function open(detail={}){
  const box=$('bps-guide'),root=$('bps-guide-content');
  if(!box.open)box.showModal();
  const state={region:mode==='detail'?region:0,mode:mapDifficulty(),...detail};
  if(!edition||previous!==lang){
   edition?.cleanup();previous=lang;
   edition=BpsSearch(root,{language:lang,close:()=>box.close(),locate,project,confirmed:fieldPoints.confirmed(),...state});
  }else if(!detail.resume)edition.go(state);
  if(!mobile())edition.focus();
 }
 const back=()=>open({resume:true,pin:target?.id,mode:target?.mode??-1});
 return {control,bar,open,back,clear,paint:redraw,version:()=>seq,focus:()=>target};
})();
