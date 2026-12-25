from smoke import *
with sync_playwright() as pw:
 b=launch(pw)
 for width in [390,1366]:
  c=b.new_context(viewport=dict(width=width,height=844),is_mobile=width<600,has_touch=width<600,device_scale_factor=2 if width<600 else 1)
  p=c.new_page();track(p)
  p.goto(Path(sys.argv[1]).resolve().as_uri()+'?region=ash-canyon&lang=en')
  check_ready(p)
  d=c.new_cdp_session(p)
  p.evaluate("focusSearch()")
  def sample():
   d.send('HeapProfiler.collectGarbage')
   print(width,round(d.send('Runtime.getHeapUsage')['usedSize']/1048576,3),d.send('Memory.getDOMCounters'),p.evaluate('[searchParts.size,searchDepth.size,termIndex.size]'),flush=True)
  for n in range(5):
   p.evaluate("""async n=>{
    for(let i=0;i<n;i++){
     for(const q of ['l','la','lak','lake','prybar','']) {
       const el=$('search');el.value=q;el.dispatchEvent(new Event('input',{bubbles:true}))
       if(q==='l')document.querySelector('[data-a="moreSearch:places"]').click()
       await new Promise(requestAnimationFrame)
     }
    }
   }""",2 if n==0 else 10)
   sample()
  c.close()
 b.close()
 assert not errors
