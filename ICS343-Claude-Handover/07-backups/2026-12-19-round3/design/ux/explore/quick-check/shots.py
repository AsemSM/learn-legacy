# Screenshots every prototype: before / retry / after (right on second try) / after (wrong), desktop 1280x860 and phone 390x844, dark and light.
# Then stitches side-by-side comparison sheets (shots/compare-*.png) with Pillow.
import pathlib, sys
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).parent; OUT=HERE/'shots'; OUT.mkdir(exist_ok=True)
VS=['v0-current','v1-inline','v2-grid','v3-answer-list']
STATES=['before','retry','right','wrong']
only=sys.argv[1:] or None
with sync_playwright() as p:
  b=p.chromium.launch()
  for W,H,tag in ((1280,860,'desk'),(390,844,'phone')):
    for cs in ('dark','light'):
      ctx=b.new_context(viewport={'width':W,'height':H},color_scheme=cs,device_scale_factor=1)
      pg=ctx.new_page()
      for v in VS:
        if only and v not in only: continue
        for s in STATES:
          pg.goto((HERE/f'{v}.html').as_uri()+f'?state={s}');pg.wait_for_timeout(250);pg.evaluate('document.fonts.ready')
          pg.screenshot(path=str(OUT/f'{v}-{tag}-{cs}-{s}.png'))
      ctx.close()
  b.close()
try:
  from PIL import Image, ImageDraw
  for tag in ('desk','phone'):
    for cs in ('dark','light'):
      for s in ('before','right'):
        ims=[Image.open(OUT/f'{v}-{tag}-{cs}-{s}.png') for v in VS]
        w,h=ims[0].size; g=16
        sheet=Image.new('RGB',(w*len(ims)+g*(len(ims)-1),h+34),(40,40,40) if cs=='dark' else (225,225,225))
        d=ImageDraw.Draw(sheet)
        for n,(v,im) in enumerate(zip(VS,ims)):
          sheet.paste(im,(n*(w+g),34)); d.text((n*(w+g)+8,10),v,fill=(240,240,240) if cs=='dark' else (20,20,20))
        if tag=='desk': sheet=sheet.resize((sheet.width//2,sheet.height//2))
        sheet.save(OUT/f'compare-{tag}-{cs}-{s}.png')
  print('sheets ok')
except ImportError: print('no Pillow, skipped sheets')
