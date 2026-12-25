from smoke import *
with sync_playwright() as pw:
 b=launch(pw)
 for width,h,dpr in [(1366,824,1),(390,844,2),(1920,1080,1.5)]:
  c=b.new_context(viewport=dict(width=width,height=h),is_mobile=width<600,has_touch=width<600,device_scale_factor=dpr)
  p=c.new_page();track(p)
  p.goto(Path(sys.argv[1]).resolve().as_uri()+'?region=mystery-lake&lang=ru')
  check_ready(p)
  p.evaluate("()=>{northOffset(0);resetCamera();zoom(2.6)}")
  p.wait_for_function('!dirty&&!moving&&!painting',timeout=20000)
  print(width,p.evaluate("""async()=>{
  const ready=()=>new Promise(requestAnimationFrame),metrics=[]
  for(const angle of [43,0,43,0]){
   await ready()
   const start=performance.now()
   northOffset(angle)
   const sync=performance.now()-start
   await ready()
   const first=performance.now()-start,worker=painting
   let count=0
   do{
    await ready()
    if(++count>1200)throw Error('timeout')
   }while(painting||moving||dirty)
   const [vw,vh]=viewSize()
   if(orientation().deg!==angle)throw Error('orientation')
   if(z*px/basemap.resolution>1.17&&!coversView(sharp,basemap.key,vw,vh))throw Error('sharp')
   metrics.push([angle,Math.round(sync),Math.round(first),Math.round(performance.now()-start),worker])
  }
  return metrics
 }"""),flush=True)
  c.close()
 b.close()
 assert not errors
