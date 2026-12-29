"""Notes phase 1 (design/notes.js) on the course build. Must print  ERRORS [].
usage: python -P tests/test_notes.py [--no-build] [--no-shots]
  - create, edit, delete (tombstone with del and u), persistence across a reload, no cap
  - the tutor check: a flag whose quote is not in his note is dropped, a real one is underlined and explained in a separate box;
    editing a checked note sets it back to Not checked
  - Correct my wording: the diff changes nothing until Accept; Reject leaves the note as it was
  - migration: old tutor-saved lines go to u1:<course>:notes-old (read only, "From the tutor (old)"), tutor2 record untouched;
    "Write my own note on this" opens an empty composer; the tutor's [[save:]] chip is now "Write a note on this" (empty note)
  - the Notebook: chapter > section > slide, titles only (no slide ids on screen), views, routes #notebook-ch4 / #notebook-old
  - Test me: the note is covered until Show my note; Not yet brings it back in the same session; Last look puts mistakes first,
    then formulas; history kept in rv
  - phone: the Notes button and the bottom sheet are reachable (44 px targets, Save inside the viewport after scrolling)
  - no em dashes in the notes sources or on screen; screenshots to design/notes/built/"""
import os, re, sys, json, subprocess
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(R, '_build', 'ics343', 'index.html')
URL = 'file:///' + OUT.replace('\\', '/')
SHOTS = os.path.join(R, 'design', 'notes', 'built'); SHOTS2 = os.path.join(R, 'design', 'notes', 'built-p2'); os.makedirs(SHOTS2, exist_ok=True); os.makedirs(SHOTS, exist_ok=True)
args = sys.argv[1:]
errs = []
def bad(*a): errs.append(a)
if '--no-build' not in args:
    r = subprocess.run([sys.executable, '-P', os.path.join(R, 'tools', 'build.py'), 'ics343'], capture_output=True, text=True, encoding='utf-8')
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-800:])
    if r.returncode: print(r.stdout[-3000:]); sys.exit(1)

for f in ('design/notes.js', 'design/notes.css'):
    if re.search('[—–]', open(os.path.join(R, f), encoding='utf-8').read()): bad('em or en dash in', f)

# mock sample: the check returns one real flag and one invented quote; Correct my wording returns one real change and one invented one
MOCK = r"""window.__prompts=[];window.claude={use:function(n){
 function reply(p){window.__prompts.push(p);
  var m=/<<<\n([\s\S]*?)\n>>>/.exec(p),note=m?m[1]:'';
  if(/Correct my wording/.test(p))return {changes:[{from:'counting the preamble',to:'without the preamble'},{from:'words he never wrote',to:'x'}],why:'The preamble is not counted.'};
  if(/looking for one of his own notes/.test(p))return {notes:[1]};
  if(/RIGHTNOTE/.test(note))return {verdict:'right',flags:[]};
  return {verdict:'fix',flags:[{quote:'counting the preamble',why:'The 18 bytes are the header and CRC only (slide: The seven fields).'},{quote:'a sentence the tutor made up',why:'invented'}]}}
 var s=function(turns,opts){var p=turns[turns.length-1].content;
  if(/^You check a student|Correct my wording/.test(p))return Promise.resolve({text:JSON.stringify(reply(p))});
  if(/STUDENT MESSAGE[\s\S]*preamble/i.test(p))return Promise.resolve({text:'>> The preamble and SFD only wake the receiver up, so the frame length never counts them.'});
  return Promise.resolve({text:'>> Here is why.\n[[save:note]]'})};
 s.json=function(p){return Promise.resolve(reply(p))};s.limits=function(){return Promise.resolve({tools:{maxCount:4}})};return Promise.resolve(s)}};"""

def page(b, W, H=None, scheme='dark', mock=True):
    H = H or (844 if W < 600 else 860)
    pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme=scheme, has_touch=(W < 900))
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    if mock: pg.add_init_script(MOCK)
    pg.on('pageerror', lambda e, W=W: errs.append(('pageerror', W, str(e)[:300])))
    return pg
def fresh(pg, h='', seed=None):
    pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()')
    if seed:
        for k, v in seed.items(): pg.evaluate('([k,v])=>localStorage.setItem(k,v)', [k, json.dumps(v)])
    pg.goto(URL + h); pg.reload(); pg.wait_for_timeout(600)
def store(pg, ch='ch4'): return pg.evaluate(f"JSON.parse(localStorage.getItem('u1:ics343:{ch}:notes')||'null')")
def live(pg, ch='ch4'):
    d = store(pg, ch) or {'items': {}}; return [n for n in d['items'].values() if not n.get('del')]
def slide_k(pg, ch, title_part):
    return pg.evaluate("([ch,t])=>{var o=-1;window.__u1.S.forEach(function(s,k){if(o<0&&s.ch===ch&&(s.h||'').indexOf(t)>=0&&!s.q)o=k});return o}", [ch, title_part])
def write(pg, text, cue='', kind=None):
    if kind: pg.click(f'#nComp [data-nkind="{kind}"]'); pg.wait_for_timeout(80)
    if kind == 'formula':
        for k, v in text.items(): pg.fill(f'#nF-{k}', v)
    else: pg.fill('#nF-text', text)
    if cue: pg.fill('#nF-cue', cue)
    pg.click('#nComp [data-nsave]'); pg.wait_for_timeout(150)
def open_panel(pg, k):
    pg.evaluate(f'window.__u1.go({k})'); pg.wait_for_timeout(150)
    if pg.is_hidden('#nPanel'): pg.click('#nPill'); pg.wait_for_timeout(200)
    if not pg.locator('#nComp').count() and pg.locator('#nPanel [data-nnew]').count(): pg.click('#nPanel [data-nnew]'); pg.wait_for_timeout(120)
def no_dash_on_screen(pg, tag):
    t = pg.evaluate("(document.getElementById('nPanel')||{innerText:''}).innerText+' '+((document.querySelector('.nbv')||{}).innerText||'')")
    if re.search('[—–]', t): bad('dash on screen', tag)

def desktop(b):
    pg = page(b, 1280); fresh(pg, '#ch4')
    k1 = slide_k(pg, 'ch4', 'seven fields') if slide_k(pg, 'ch4', 'seven fields') >= 0 else pg.evaluate("window.__u1.S.findIndex(function(s){return s.ch==='ch4'&&!s.q&&!s.hero&&!s.finish&&s.ls===1})")
    # create
    open_panel(pg, k1)
    if not pg.is_visible('#nComp'): bad('composer does not open on a slide with no notes')
    if pg.locator('#nPill').get_attribute('aria-expanded') != 'true': bad('pill not expanded')
    write(pg, 'Smallest frame is 64 bytes and the rest of the frame is 18 bytes counting the preamble, so 46 bytes of data.', 'Why is the smallest data field 46 bytes?')
    ns = live(pg)
    if len(ns) != 1: bad('create: store', ns)
    else:
        n = ns[0]
        for f in ('id', 'at', 'kind', 'text', 'cue', 'c', 'u'):
            if f not in n: bad('note field missing', f)
        if not re.match(r'^n-[a-z0-9]+-[a-z0-9]{2,4}$', n['id']): bad('note id', n['id'])
        if n['at']['ch'] != 'ch4' or not n['at'].get('sl') or not n['at'].get('t'): bad('note anchor', n['at'])
    if pg.locator('#nPill .n-cnt').text_content() != '1': bad('pill count', pg.locator('#nPill .n-cnt').text_content())
    # check: guard drops the invented quote
    pg.click('#nPanel [data-ncheck]'); pg.wait_for_timeout(500)
    n = live(pg)[0]; c = n.get('check') or {}
    if c.get('v') != 'fix' or [f['quote'] for f in c.get('flags', [])] != ['counting the preamble']: bad('check guard', c)
    if pg.locator('#nPanel .n-flag').count() != 1 or pg.locator('#nPanel .n-flag').text_content() != 'counting the preamble': bad('flag underline')
    if 'made up' in pg.locator('#nPanel').inner_text(): bad('invented flag shown')
    box = pg.locator('#nPanel .n-ai')
    if not box.count() or 'Tutor check' not in box.first.inner_text(): bad('tutor box')
    if n['text'] != 'Smallest frame is 64 bytes and the rest of the frame is 18 bytes counting the preamble, so 46 bytes of data.': bad('check changed his text')
    pg.screenshot(path=os.path.join(SHOTS, 'margin-desk-dark-check.png'))
    # guard unit cases
    g = pg.evaluate("""(()=>{var n={kind:'idea',text:'A hub repeats every bit.'};var G=window.__notes.guard;return [
      G({verdict:'fix',flags:[{quote:'not in it',why:'x'}]},n),G({verdict:'right',flags:[{quote:'hub',why:'x'}]},n),
      G({verdict:'fix',flags:[{quote:'hub',why:'a — b'},{quote:'repeats',why:'y'},{quote:'bit',why:'z'}]},n),G({verdict:'weird'},n)]})()""")
    if g[0] != {'v': 'unclear', 'flags': []}: bad('guard: fix with only invented quotes', g[0])
    if g[1]['flags']: bad('guard: right keeps no flags', g[1])
    if len(g[2]['flags']) != 2 or '—' in g[2]['flags'][0]['why']: bad('guard: max two, no dashes', g[2])
    if g[3]['v'] != 'unclear': bad('guard: unknown verdict', g[3])
    # Correct my wording: nothing changes until Accept
    before = live(pg)[0]['text']
    pg.click('#nPanel [data-nfix]'); pg.wait_for_timeout(400)
    if not pg.is_visible('#nPanel .n-diff'): bad('no diff shown')
    if pg.locator('#nPanel .n-diff s').count() != 1 or pg.locator('#nPanel .n-diff ins').text_content() != 'without the preamble': bad('diff content')
    pg.screenshot(path=os.path.join(SHOTS, 'margin-desk-dark-correction.png'))
    if live(pg)[0]['text'] != before: bad('correction applied without Accept')
    pg.click('#nPanel [data-nrej]'); pg.wait_for_timeout(150)
    if live(pg)[0]['text'] != before: bad('Reject changed the note')
    pg.click('#nPanel [data-nfix]'); pg.wait_for_timeout(400); pg.click('#nPanel [data-nacc]'); pg.wait_for_timeout(150)
    n = live(pg)[0]
    if 'without the preamble' not in n['text'] or 'counting the preamble' in n['text'] or n.get('fixes') != 1: bad('Accept', n['text'], n.get('fixes'))
    if pg.evaluate(f"window.__notes.status(window.__notes.get('{n['id']}'))") != 'none': bad('accepted correction should need a new check')
    # check again then edit resets it
    pg.click('#nPanel [data-ncheck]'); pg.wait_for_timeout(400)
    pg.click('#nPanel [data-nedit]'); pg.wait_for_timeout(100)
    pg.fill('#nF-text', 'Smallest frame 64 bytes; header and CRC are 18 bytes, so at least 46 bytes of data.'); pg.click('#nComp [data-nsave]'); pg.wait_for_timeout(150)
    n = live(pg)[0]
    if not n['text'].startswith('Smallest frame 64'): bad('edit did not save')
    if pg.evaluate(f"window.__notes.status(window.__notes.get('{n['id']}'))") != 'none': bad('edit did not reset the check')
    # more notes: a formula, a mistake, a second section, a RIGHT one
    write_new = lambda: (pg.click('#nPanel [data-nnew]'), pg.wait_for_timeout(100))
    write_new(); write(pg, {'expr': 'Efficiency = 1 / (1 + 6.4a)', 'syms': 'a: propagation time / transmission time, no unit', 'when': 'How much of the time Ethernet carries useful data', 'ex': 'a = 0.1 gives 0.61'}, 'Which formula when a cable gets longer?', kind='formula')
    k2 = pg.evaluate(f"window.__u1.S.findIndex(function(s){{return s.ch==='ch4'&&!s.q&&!s.hero&&!s.finish&&s.ls===window.__u1.S[{k1}].ls+1}})")
    open_panel(pg, k2)
    write(pg, 'I said the ARP reply is broadcast. RIGHTNOTE the reply goes only to the asker.', 'Who gets the ARP reply?', kind='mistake')
    pg.click('#nPanel [data-ncheck]'); pg.wait_for_timeout(400)
    if pg.evaluate("window.__notes.status(window.__notes.list('ch4').filter(function(n){return n.kind==='mistake'})[0])") != 'right': bad('right check')
    if len(live(pg)) != 3: bad('three notes', len(live(pg)))
    # delete (tombstone)
    pg.click('#nPanel [data-nnew]'); write(pg, 'temporary note to delete')
    tid = [x for x in live(pg) if x['text'] == 'temporary note to delete'][0]['id']
    pg.click(f'#nPanel [data-nid="{tid}"] [data-ndel]'); pg.wait_for_timeout(80); pg.click('#nPanel [data-ndelok]'); pg.wait_for_timeout(150)
    t = store(pg)['items'][tid]
    if not t.get('del') or not t.get('u') or 'text' in t: bad('tombstone', t)
    if len(live(pg)) != 3: bad('delete count')
    prompts = pg.evaluate('window.__prompts')
    if not any('<<<' in p and 'never rewrite it' in p and 'calc tool' in p for p in prompts): bad('check prompt')
    if not any('Correct my wording' in p for p in prompts): bad('correction prompt')
    no_dash_on_screen(pg, 'margin')
    # persistence across reload
    pg.reload(); pg.wait_for_timeout(600)
    if len(live(pg)) != 3: bad('reload lost notes')
    # notebook: grouping, titles only
    pg.click('#nbBtn'); pg.wait_for_timeout(300)
    if not pg.evaluate("document.body.classList.contains('notebook')") or pg.evaluate('location.hash') != '#notebook-ch4': bad('notebook route', pg.evaluate('location.hash'))
    secs = pg.eval_on_selector_all('.nbv .nb-sec', 'e=>e.map(x=>x.id)')
    if len(secs) != 2 or secs != sorted(secs, key=lambda s: int(s.split('-')[1])): bad('notebook sections', secs)
    pages = pg.eval_on_selector_all('.nbv .nb-ph span', 'e=>e.map(x=>x.textContent)')
    want = pg.evaluate(f"[{k1},{k2}].map(function(k){{var s=window.__u1.S[k];return (s.h||s.t||'').replace(/<[^>]*>/g,' ').trim()}})")
    if [p.strip() for p in pages] != [w.strip() for w in want]: bad('page titles', pages, want)
    txt = pg.locator('.nbv').inner_text()
    ids = [n['at']['sl'] for n in live(pg)]
    if any(i in txt for i in ids if '-' in i): bad('slide id on screen', ids)
    if re.search(r'\bslide \d+', txt, re.I): bad('slide number on screen')
    if pg.locator('.nbv .nb-row').count() != 3: bad('rows', pg.locator('.nbv .nb-row').count())
    pg.click('.nbv [data-nfil="formula"]'); pg.wait_for_timeout(120)
    if pg.locator('.nbv .nb-row').count() != 1: bad('formula view')
    pg.click('.nbv [data-nfil="all"]'); pg.wait_for_timeout(120)
    no_dash_on_screen(pg, 'notebook')
    pg.screenshot(path=os.path.join(SHOTS, 'notebook-desk-dark.png'), full_page=True)
    # Test me: only checked notes by default; Test anyway includes the rest
    ready = pg.locator('.nbv .nb-ready').inner_text()
    if not ready.startswith('1 note ready'): bad('ready count', ready)
    pg.check('.nbv [data-nany]'); pg.wait_for_timeout(120)
    pg.click('.nbv [data-nstart]'); pg.wait_for_timeout(250)
    x = pg.evaluate('window.__notes.session()')
    if not x or len(x['q']) != 3: bad('session queue', x and len(x['q']))
    if not pg.evaluate('location.hash').startswith('#test'): bad('test hash', pg.evaluate('location.hash'))
    first = pg.evaluate('window.__notes.get(window.__notes.session().q[0].id)')
    body = (first.get('text') or '') or first['f']['expr']
    card = pg.locator('.nbv .nt-card').inner_text()
    if first.get('text') and first['text'][:30] in card: bad('note not covered before Show')
    if pg.locator('.nbv .nt-rev').count(): bad('reveal shown too early')
    pg.screenshot(path=os.path.join(SHOTS, 'test-me-desk-dark.png'))
    pg.click('.nbv [data-nshow]'); pg.wait_for_timeout(120)
    if body[:20] not in pg.locator('.nbv .nt-rev').inner_text(): bad('reveal does not show his note')
    pg.screenshot(path=os.path.join(SHOTS, 'test-me-desk-dark-revealed.png'))
    pg.click('.nbv [data-ngrade="not"]'); pg.wait_for_timeout(120)
    x = pg.evaluate('window.__notes.session()')
    if len(x['q']) != 4 or x['q'][-1]['id'] != first['id']: bad('miss did not come back in the session', [q['id'] for q in x['q']])
    rv = pg.evaluate(f"window.__notes.get('{first['id']}').rv")
    if not rv or rv['n'] != 1 or rv['res'] != 'not': bad('rv', rv)
    for _ in range(3):
        pg.click('.nbv [data-nshow]'); pg.wait_for_timeout(60); pg.click('.nbv [data-ngrade="knew"]'); pg.wait_for_timeout(80)
    if 'Session done' not in pg.locator('.nbv').inner_text(): bad('no end screen')
    # Last look: mistakes first, then formulas
    pg.click('.nbv [data-nroute="book"]'); pg.wait_for_timeout(200)
    pg.check('.nbv [data-nany]'); pg.click('.nbv [data-nlast]'); pg.wait_for_timeout(200)
    kinds = pg.evaluate("window.__notes.session().q.map(function(it){return window.__notes.get(it.id).kind+':'+it.t})")
    if not kinds or not kinds[0].startswith('mistake') or kinds[1] != 'formula:which': bad('last look order', kinds)
    # back button leaves the notebook for Learn
    pg.go_back(); pg.wait_for_timeout(200); pg.go_back(); pg.wait_for_timeout(300)
    if pg.evaluate("document.body.classList.contains('notebook')") and pg.evaluate('location.hash').startswith('#test'): bad('back stuck in test')
    # Learn button and Practice button leave it
    pg.evaluate("location.hash='#notebook-ch4'"); pg.wait_for_timeout(300)
    if not pg.evaluate("document.body.classList.contains('notebook')"): bad('#notebook-ch4 hashchange')
    pg.click('#qbBtn'); pg.wait_for_timeout(300)
    if pg.evaluate("document.body.classList.contains('notebook')") or not pg.evaluate("document.body.classList.contains('practice')"): bad('practice from notebook')
    if pg.locator('#nbBtn').get_attribute('aria-pressed') != 'false': bad('notebook button still pressed')
    pg.click('#nbBtn'); pg.wait_for_timeout(250); pg.click('#learnBtn'); pg.wait_for_timeout(250)
    if pg.evaluate("document.body.classList.contains('notebook')") or not pg.is_visible('#slide'): bad('learn from notebook')
    # tutor chip: Write a note on this opens an empty composer, no tutor text in it
    pg.click('#tutorBtn'); pg.wait_for_timeout(200); pg.fill('#tAsk', 'why is it 46?'); pg.click('#tSend'); pg.wait_for_timeout(500)
    chip = pg.locator('#tThread .t-save')
    if not chip.count() or chip.last.text_content() != 'Write a note on this': bad('save chip', chip.count() and chip.last.text_content())
    else:
        chip.last.click(); pg.wait_for_timeout(250)
        if pg.is_hidden('#nPanel') or pg.input_value('#nF-text') != '': bad('chip did not open an empty composer')
        if not pg.is_hidden('#tutor'): bad('tutor still open over the margin')
    pg.close()

def migration(b):
    seed = {'u1:ics343:tutor2': {'threads': {}, 'hint': {}, 'notes': [
        {'x': 'Unknown destination: flood to all other ports.', 't': 5, 'from': 'ch6:chapter', 'ch': 'ch6'},
        {'x': 'Frame length never counts the preamble.', 't': 7, 'from': 'q:P4-5', 'ch': 'ch4'}] + [
        {'x': f'old line {j}', 't': 100 + j, 'from': 'ch4:chapter', 'ch': 'ch4'} for j in range(70)]}}
    pg = page(b, 1280); fresh(pg, '#notebook-old', seed)
    old = pg.evaluate("JSON.parse(localStorage.getItem('u1:ics343:notes-old')||'[]')")
    if len(old) != 72: bad('notes-old count (no cap)', len(old))
    t2 = pg.evaluate("JSON.parse(localStorage.getItem('u1:ics343:tutor2'))")
    if len(t2['notes']) != 72: bad('tutor2 record changed', len(t2['notes']))
    if pg.evaluate("JSON.parse(localStorage.getItem('u1:meta')).migrated['notes-old']") is None: bad('meta flag')
    pg.reload(); pg.wait_for_timeout(500)
    if len(pg.evaluate("JSON.parse(localStorage.getItem('u1:ics343:notes-old')||'[]')")) != 72: bad('migration not idempotent')
    if pg.evaluate('location.hash') != '#notebook-old' or 'From the tutor (old)' not in pg.locator('.nbv').inner_text(): bad('old view')
    if pg.evaluate("window.__notes.list().length") != 0: bad('old lines leaked into his notebook')
    if pg.locator('.nbv .nb-old').count() != 72: bad('old rows')
    pg.locator('.nbv [data-noldw]').nth(1).click(); pg.wait_for_timeout(250)
    if pg.is_hidden('#nPanel') or pg.input_value('#nF-text') != '': bad('write my own note: empty composer')
    if 'Frame length never counts' in pg.locator('#nPanel').inner_text(): bad('old tutor text copied into the composer')
    pg.screenshot(path=os.path.join(SHOTS, 'notebook-old-desk-dark.png'))
    pg.close()

def phone(b, scheme):
    pg = page(b, 390, scheme=scheme); fresh(pg, '#ch4')
    k = pg.evaluate("window.__u1.S.findIndex(function(s){return s.ch==='ch4'&&!s.q&&!s.hero&&!s.finish&&s.ls===1})")
    pg.evaluate(f'window.__u1.go({k})'); pg.wait_for_timeout(200)
    r = pg.locator('#nPill').bounding_box()
    if not r or r['width'] < 43.5 or r['height'] < 43.5: bad('phone pill size', r)
    pg.click('#nPill'); pg.wait_for_timeout(300)
    p = pg.locator('#nPanel').bounding_box()
    if not p or p['y'] + p['height'] > 845 or p['y'] < 100: bad('sheet position', p)
    if pg.evaluate('document.documentElement.scrollWidth') > 390: bad('phone overflow')
    pg.screenshot(path=os.path.join(SHOTS, f'margin-phone-{scheme}.png'))
    pg.fill('#nF-text', 'A hub repeats every bit to every port; it does not read addresses.'); pg.fill('#nF-cue', 'What does a hub do with a frame?')
    sv = pg.locator('#nComp [data-nsave]'); sv.scroll_into_view_if_needed(); bb = sv.bounding_box()
    if not bb or bb['y'] + bb['height'] > 844 or bb['height'] < 43.5: bad('phone Save not reachable', bb)
    small = pg.evaluate("""[...document.querySelectorAll('#nPanel button')].filter(e=>e.offsetParent).map(e=>{var r=e.getBoundingClientRect();return [e.textContent.trim().slice(0,20),Math.round(r.height)]}).filter(x=>x[1]<43.5)""")
    if small: bad('phone small targets in the sheet', small)
    sv.click(); pg.wait_for_timeout(200)
    if len(live(pg)) != 1: bad('phone save')
    pg.screenshot(path=os.path.join(SHOTS, f'margin-phone-{scheme}-saved.png'))
    pg.click('#nClose'); pg.wait_for_timeout(150)
    if not pg.is_hidden('#nPanel'): bad('phone close')
    pg.click('#nbBtn'); pg.wait_for_timeout(300)
    if pg.evaluate('document.documentElement.scrollWidth') > 390: bad('phone notebook overflow')
    pg.screenshot(path=os.path.join(SHOTS, f'notebook-phone-{scheme}.png'), full_page=True)
    pg.check('.nbv [data-nany]'); pg.click('.nbv [data-nstart]'); pg.wait_for_timeout(200); pg.click('.nbv [data-nshow]'); pg.wait_for_timeout(150)
    for sel in ('[data-ngrade="not"]', '[data-ngrade="knew"]'):
        bb = pg.locator('.nbv ' + sel).bounding_box()
        if not bb or bb['height'] < 43.5: bad('phone grade button', sel, bb)
    pg.screenshot(path=os.path.join(SHOTS, f'test-me-phone-{scheme}.png'))
    pg.close()

def light_desk(b):
    pg = page(b, 1280, scheme='light'); fresh(pg, '#ch4')
    k = pg.evaluate("window.__u1.S.findIndex(function(s){return s.ch==='ch4'&&!s.q&&!s.hero&&!s.finish&&s.ls===1})")
    open_panel(pg, k); write(pg, 'Smallest frame is 64 bytes and the rest is 18 bytes counting the preamble.', 'Why 46 bytes of data?')
    pg.click('#nPanel [data-ncheck]'); pg.wait_for_timeout(400)
    pg.screenshot(path=os.path.join(SHOTS, 'margin-desk-light.png'))
    pg.click('#nbBtn'); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(SHOTS, 'notebook-desk-light.png'), full_page=True)
    pg.check('.nbv [data-nany]'); pg.click('.nbv [data-nstart]'); pg.wait_for_timeout(200); pg.click('.nbv [data-nshow]'); pg.wait_for_timeout(150)
    pg.screenshot(path=os.path.join(SHOTS, 'test-me-desk-light.png'))
    pg.close()

PRE = 'The preamble and the SFD only wake the receiver up and sync it, so the frame length never counts them.'
SEED_JS = """([pre])=>{var S=window.__u1.S,Q=window.__notes.qa,f=function(ch,id){return S.findIndex(function(s){return s.ch===ch&&s.id===id})};
  var a=Q.atFor(f('ch4','the-seven-fields')),b=Q.atFor(f('ch6','how-a-switch-teaches-itself'));
  var n1={id:'n-p2a-aa',at:a,kind:'idea',text:pre,cue:'Why is the preamble not counted?',c:1,u:1,check:null,fixes:0,links:[],rv:null};
  var n2={id:'n-p2b-bb',at:b,kind:'idea',text:'Unknown destination: the switch floods the frame out of every port except the one it came in on.',cue:'Unknown destination?',c:2,u:2,check:null,fixes:0,links:[],rv:null};
  localStorage.setItem('u1:ics343:ch4:notes',JSON.stringify({v:1,items:{'n-p2a-aa':n1},summary:null}));
  localStorage.setItem('u1:ics343:ch6:notes',JSON.stringify({v:1,items:{'n-p2b-bb':n2},summary:null}))}"""
def phase2(b, W=1280):
    """phase 2: related notes on other slides, notes in the course search (local and by meaning), after a wrong Practice
    answer, and "From your notebook" in a tutor reply. His words are always shown unchanged."""
    pg = page(b, W); fresh(pg, '#ch4'); pg.evaluate(SEED_JS, [PRE]); pg.reload(); pg.wait_for_timeout(600)
    n1 = pg.evaluate("window.__notes.get('n-p2a-aa')")
    rel = pg.evaluate("window.__notes.rel.slides(window.__notes.get('n-p2a-aa')).map(function(x){return x[0]})")
    if not rel: bad('p2: no related slide for the preamble note'); pg.close(); return
    home = pg.evaluate("window.__u1.S.findIndex(function(s){return s.ch==='ch4'&&s.id==='the-seven-fields'})")
    if home in rel: bad('p2: related list holds its own slide')
    pg.evaluate(f'window.__u1.go({rel[0]})'); pg.wait_for_timeout(250)
    if not pg.is_visible('#nRelRow'): bad('p2: no "You have a note on this idea" on a related slide', rel)
    else:
        if 'note on this idea' not in pg.locator('#nRelRow').inner_text(): bad('p2: row text', pg.locator('#nRelRow').inner_text())
        pg.click('#nRelRow [data-nrelopen]'); pg.wait_for_timeout(250)
        if not pg.is_visible('#nPanel .n-rels') or PRE not in pg.locator('#nPanel .n-rels').inner_text(): bad('p2: related section missing or his words changed')
        if pg.locator('#nComp').count(): bad('p2: related view opened a composer')
        if W >= 900: pg.screenshot(path=os.path.join(SHOTS2, 'related-desk.png'))
        pg.click('#nPanel [data-nrelgo="n-p2a-aa"]'); pg.wait_for_timeout(300)
        if pg.evaluate('window.__u1.cur()') != home: bad('p2: Open where I wrote it', pg.evaluate('window.__u1.cur()'), home)
    pg.evaluate(f'window.__u1.go({home})'); pg.wait_for_timeout(150)
    if pg.locator('#nRelRow').count(): bad('p2: own slide shows the related row')
    # the course search: local hits first; by meaning only when tapped
    if W >= 900:
        if pg.is_visible('#nPanel'): pg.click('#nClose'); pg.wait_for_timeout(100)
        pg.fill('#side input', 'preamble counted'); pg.wait_for_timeout(250)
        hits = pg.locator('#side .n-hits')
        if not hits.count() or 'preamble' not in hits.first.inner_text(): bad('p2: note not in the course search')
        if pg.evaluate('window.__prompts.filter(function(p){return /looking for one of his own notes/.test(p)}).length'): bad('p2: meaning search ran without a tap')
        pg.click('#side [data-nhit="n-p2a-aa"]'); pg.wait_for_timeout(300)
        if pg.evaluate('window.__u1.cur()') != home or not pg.is_visible('#nPanel [data-nid="n-p2a-aa"].n-hl'): bad('p2: search hit does not open his note')
        pg.fill('#side input', 'switch sends everywhere'); pg.wait_for_timeout(250)
        pg.click('#side [data-nmean]'); pg.wait_for_timeout(400)
        if 'by meaning' not in pg.locator('#side').inner_text(): bad('p2: find my notes by meaning')
        pg.fill('#side input', ''); pg.wait_for_timeout(150)
    # Practice: a wrong answer shows his related note and an empty "Write what I got wrong"
    pg.evaluate("localStorage.setItem('u1:ics343:qb',JSON.stringify({'P4-4':{r:'no',v:['5'],t:1}}))"); pg.reload(); pg.wait_for_timeout(500)
    pg.evaluate("window.QBK.openItem('P4-4')"); pg.wait_for_timeout(500)
    box = pg.locator('.qb-item[data-qid="P4-4"] .n-qbx')
    if not box.count(): bad('p2: no box after a wrong Practice answer')
    else:
        if W >= 900: pg.screenshot(path=os.path.join(SHOTS2, 'practice-wrong-desk.png'))
        box.locator('[data-nqmis]').click(); pg.wait_for_timeout(300)
        if pg.is_hidden('#nPanel') or pg.input_value('#nF-text') != '': bad('p2: Write what I got wrong is not an empty note')
        if pg.locator('#nComp [data-nkind="mistake"]').get_attribute('aria-checked') != 'true': bad('p2: not a mistake note')
        pg.fill('#nF-text', 'I used the wrong speed.'); pg.click('#nComp [data-nsave]'); pg.wait_for_timeout(200)
        m = [n for n in live(pg) if n['kind'] == 'mistake']
        if not m or m[0]['at'].get('q') != 'P4-4': bad('p2: mistake note not filed with the question', m)
    pg.evaluate('window.QBK.close(true,true)')
    # tutor: "From your notebook" quotes his note unchanged
    if pg.is_visible('#nPanel'): pg.click('#nClose'); pg.wait_for_timeout(100)
    pg.evaluate(f'window.__u1.go({home})'); pg.wait_for_timeout(150)
    pg.click('#tutorBtn'); pg.wait_for_timeout(200); pg.fill('#tAsk', 'why is the preamble not counted?'); pg.click('#tSend'); pg.wait_for_timeout(500)
    nb = pg.locator('#tThread .t-nb')
    if not nb.count() or PRE not in nb.last.inner_text() or 'From your notebook' not in nb.last.inner_text(): bad('p2: From your notebook block')
    elif W >= 900: pg.screenshot(path=os.path.join(SHOTS2, 'tutor-from-notebook-desk.png'))
    pg.fill('#tAsk', 'thanks'); pg.click('#tSend'); pg.wait_for_timeout(400)
    if pg.locator('#tThread .msg.ai').last.locator('.t-nb').count(): bad('p2: notebook block on small talk')
    no_dash_on_screen(pg, 'phase 2')
    pg.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    desktop(b); migration(b); phone(b, 'dark'); phone(b, 'light'); light_desk(b); phase2(b); phase2(b, 390)
    b.close()
print('screenshots', SHOTS)
print('ERRORS', errs)
