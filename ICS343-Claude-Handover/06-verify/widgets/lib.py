import os, sys, json, re, math
from playwright.sync_api import sync_playwright
BASE = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
DECK = {2: os.path.join(BASE, '04-source', '_build', 'ch3-m2.html'), 4: os.path.join(BASE, '04-source', '_build', 'ch3-m4.html')}
OUT = os.path.dirname(os.path.abspath(__file__))

class Deck:
    def __init__(self, pw, mod, w=1180, h=820):
        self.mod, self.w, self.h = mod, w, h
        self.b = pw.chromium.launch()
        self.ctx = self.b.new_context(viewport={'width': w, 'height': h})
        self.pg = self.ctx.new_page()
        self.errs = []
        self.pg.route('**/*', lambda r: r.abort() if r.request.url.startswith('http') else r.continue_())
        self.pg.on('pageerror', lambda e: self.errs.append('pageerror: %s' % e))
        self.pg.on('console', lambda m: self.errs.append('console.%s: %s' % (m.type, m.text)) if m.type == 'error' and 'net::ERR' not in m.text and 'Failed to load resource' not in m.text else None)
        self.pg.goto('file:///' + DECK[mod].replace('\\', '/'))
        self.pg.evaluate('localStorage.clear()')
        self.pg.reload()
        self.pg.wait_for_selector('#slide')
    def goto(self, deck_slide):
        """deck_slide = 1-based number in the test deck (= list number + 1)."""
        cur = int(self.pg.inner_text('#pnum').split('/')[0])
        d = deck_slide - cur
        if d:
            self.pg.evaluate("""(d)=>{var b=document.getElementById(d>0?'next':'prev');for(var i=0;i<Math.abs(d);i++)b.click()}""", d)
        assert int(self.pg.inner_text('#pnum').split('/')[0]) == deck_slide
        self.pg.wait_for_timeout(150)
    def L(self, n):
        self.goto(n + 1)
    def reload_slide(self):
        self.pg.evaluate("""()=>{document.getElementById('prev').click();document.getElementById('next').click()}""")
        self.pg.wait_for_timeout(80)
    def overflow(self):
        return self.pg.evaluate('document.documentElement.scrollWidth') - self.w
    def close(self):
        self.b.close()

def txt(loc):
    try: v = loc.inner_text()
    except Exception as e:
        if 'not an HTMLElement' not in str(e): raise
        v = loc.evaluate("e=>[].map.call(e.querySelectorAll('text'),t=>t.textContent).join(' ')")
    return re.sub(r'\s+', ' ', v).strip()

class Rec:
    def __init__(self, name):
        self.name = name; self.rows = []
    def add(self, mod, slide, hook, vp, what, ok, details=''):
        self.rows.append(dict(mod=mod, slide=slide, hook=hook, vp=vp, what=what, ok=bool(ok), details=details))
        print(('PASS' if ok else 'FAIL'), 'M%d s%d %s @%s %s' % (mod, slide, hook, vp, ('-- ' + details[:1800]) if (details and not ok) else ''))
    def save(self):
        json.dump(self.rows, open(os.path.join(OUT, 'res_' + self.name + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
