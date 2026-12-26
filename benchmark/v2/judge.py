# Blinded pairwise judging: python judge.py <bench folder>. Needs pages' screenshots from check.mjs in shots/.
import sys,glob,json,subprocess,shutil,os
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
B=Path(sys.argv[1]).resolve()
FACTS={'flowpilot':'Flowpilot, software that uses AI agents to automate teams\' work in Slack, Notion and Gmail.','szamlakor':'Számlakör, an online invoicing app for small businesses (the page is in Hungarian).','clipnest':'Clipnest, a $9 one-time-purchase offline clipboard manager for Mac and Windows. Asked to feel friendly and trustworthy, not corporate.','kilnly':'Kilnly, software that helps shared pottery studios plan kiln firings and tells members when pieces are ready.'}
PROMPT="""Two landing pages were made for the same product: {f}
In this folder, one is A and the other is B. For each: *-first.jpg is the first screen on a laptop, *-page.jpg is the whole laptop page as numbered-in-order screens (left to right, top to bottom), *-phone.jpg is the phone version in order. Open all six images.
You are an experienced design director choosing which page to launch. Judge only what you see: how clearly it says what the product is, how well it shows the product, how specific it is to this product, craft, and the phone version. Do not reward a page for being longer, more colourful or more elaborate.
Reply with only JSON: {{"winner":"A" or "B" or "tie","margin":"slight" or "clear" or "strong","reason":"at most 30 words","loser_strength":"at most 20 words"}}"""
def sheet(src,out,w,h,cols,pat,n):
    F=sorted(glob.glob(str(src/pat)))[:n];rows=-(-len(F)//cols);Z=Image.new('RGB',(cols*(w+8),rows*(h+8)),'#888')
    for i,f in enumerate(F): Z.paste(Image.open(f).resize((w,h)),(i%cols*(w+8),i//cols*(h+8)))
    Z.save(out,quality=85)
def run(job):
    k,first=job;d=B/'judge'/f'{k}-{first}';d.mkdir(parents=True,exist_ok=True);order=['v1.4','v2'] if first=='v1.4' else ['v2','v1.4']
    for L,v in zip('AB',order):
        s=B/'shots'/f'{k}-{v}';shutil.copy(s/'1440-first.jpg',d/f'{L}-first.jpg')
        sheet(s,d/f'{L}-page.jpg',640,400,3,'1440-[0-9]*.jpg',15);sheet(s,d/f'{L}-phone.jpg',234,506,8,'390-[0-9]*.jpg',16)
    r=subprocess.run([shutil.which('claude'),'-p','--model','claude-opus-5-6','--setting-sources','project','--strict-mcp-config','--allowedTools','Read','--max-budget-usd','1','--output-format','json'],input=PROMPT.format(f=FACTS[k]),cwd=d,capture_output=True,text=True,encoding='utf8',timeout=240)
    o=json.loads(r.stdout);t=o['result'];j=json.loads(t[t.index('{'):t.rindex('}')+1]);w=j['winner']
    return dict(product=k,A=order[0],B=order[1],winner=w if w=='tie' else order['AB'.index(w)],margin=j['margin'],reason=j['reason'],loser_strength=j['loser_strength'],cost_usd=round(o['total_cost_usd'],3))
jobs=[(k,f) for k in FACTS for f in ('v1.4','v2')]
with ThreadPoolExecutor(4) as ex: R=list(ex.map(run,jobs))
json.dump(R,open(B/'judging.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
for r in R: print(r['product'],'A='+r['A'],'->',r['winner'],r['margin'],'|',r['reason'],'| loser:',r['loser_strength'],r['cost_usd'])
