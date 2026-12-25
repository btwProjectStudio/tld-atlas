from smoke import *
with sync_playwright() as pw:
 b=launch(pw)
 for width in [320,390,1366]:
  p=b.new_page(viewport=dict(width=width,height=799),is_mobile=width<600,has_touch=width<600)
  track(p)
  p.goto(Path(sys.argv[1]).resolve().as_uri()+'?region=ash-canyon&lang=ru')
  check_ready(p)
  p.evaluate("()=>{run().level=3;focusSearch()}")
  p.locator('#search').fill('l')
  for i in range(3):p.locator('[data-a="moreSearch:places"]').click()
  print(width,p.evaluate("""()=>{
    const el=$('list'), a=el.querySelectorAll('button')[105]
    el.scrollTop+=a.getBoundingClientRect().top-el.getBoundingClientRect().top-50
    const id=a.dataset.a
    const ys=[]
    for(let i=0;i<3;i++){
     let target=el.querySelector('[data-a="'+id+'"]')
     ys.push([id,target?.getBoundingClientRect().top-el.getBoundingClientRect().top,el.scrollWidth-el.clientWidth,document.body.scrollWidth-innerWidth,el.querySelectorAll('button').length])
     action('lang')
    }
    return ys
  }"""),flush=True)
  p.close()
 b.close()
 assert not errors
