"""Tutor behaviour QA: the exact prompt the tutor sends for each student message, prompt checks, and reply grading.
usage (from 04-source, after  python -P tools/build.py ics343):
  python -P tests/tutor_behaviour/run.py prompts [--page PATH] [--out DIR]
      For every case in cases.json: opens the built course with a mock claude.use('sample'), goes to the slide, types the
      message (or presses the task button) and saves the first-turn content the model would receive, plus the tools it
      is offered and the model tier, to DIR/<id>.txt (default DIR: tests/tutor_behaviour/prompts/after).
  python -P tests/tutor_behaviour/run.py check [--page PATH]
      Prompt checks that must hold for every build (prints ERRORS [] when green): typed messages go in as STUDENT MESSAGE,
      small talk and a bare "?" get a REPLY SHAPE line and no tools, the reply-size rules lead the prompt, the quick check
      is marked as the student's own exercise, task buttons still send TASK.
  python -P tests/tutor_behaviour/run.py grade REPLIES.json [--page PATH] [--md OUT.md]
      Feeds each reply (the model's text, written by a person or a real run) through the real page renderer on its slide
      and grades the automatic part of RUBRIC.md: words, display blocks used against the case's allowed list, quick-check
      leaks, calc tool use, language, options on separate lines. REPLIES.json: {"<case id>": {"text": "...",
      "tools": ["calc"], "facts": "ok" | "wrong: ..."}}.
This is a proxy: the real tutor runs on the artifact model inside Claude, which a local test cannot call.
"""
import os, re, sys, json
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(os.path.dirname(HERE))
CASES = json.load(open(os.path.join(HERE, 'cases.json'), encoding='utf-8'))['cases']
args = sys.argv[1:]
def opt(name, default):
    if name in args:
        v = args[args.index(name) + 1]; del args[args.index(name):args.index(name) + 2]; return v
    return default
PAGE = opt('--page', os.path.join(SRC, '_build', 'ics343', 'index.html'))
OUT = opt('--out', os.path.join(HERE, 'prompts', 'after'))
MD = opt('--md', None)
mode = args[0] if args else 'check'
URL = 'file:///' + os.path.abspath(PAGE).replace('\\', '/')

MOCK = """window.__calls=[];window.__reply='>> ok';window.claude={use:function(n){var s=function(turns,opts){
  window.__calls.push({turns:turns.map(function(t){return {role:t.role,content:t.content}}),tools:(opts.tools||[]).map(function(t){return t.name}),tier:opts.modelTier||null});
  window.__live=opts.tools||[];return Promise.resolve({text:window.__reply})};
 s.json=function(){return Promise.resolve({})};s.limits=function(){return Promise.resolve({tools:{maxCount:4}})};return Promise.resolve(s)}};"""

def open_page(p):
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1180, 'height': 820})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort()); pg.add_init_script(MOCK)
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(500)
    return b, pg, errs

def send(pg, c, reply='>> ok'):
    """Fresh thread on the case's slide, then the message (or the task button). Returns the call the model would get."""
    pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
    pg.evaluate('(r)=>{window.__reply=r}', reply)
    k = pg.evaluate("""(c)=>{var u=window.__u1,ch=u.CH.filter(function(x){return x.id===c.ch})[0];var k=ch.first+c.slide-1;u.go(k);return k}""", c)
    pg.wait_for_timeout(150)
    if pg.is_hidden('#tutor'): pg.click('#tutorBtn'); pg.wait_for_timeout(200)
    n0 = pg.evaluate('window.__calls.length')
    if c.get('chip'): pg.locator('#tBtns button', has_text=c['chip']).first.click()
    else: pg.fill('#tAsk', c['msg']); pg.click('#tSend')
    pg.wait_for_timeout(350)
    calls = pg.evaluate('window.__calls')
    if len(calls) <= n0: return None
    return calls[-1]

def prompts():
    os.makedirs(OUT, exist_ok=True)
    with sync_playwright() as p:
        b, pg, errs = open_page(p)
        idx = {}
        for c in CASES:
            call = send(pg, c)
            if not call: print('NO CALL', c['id']); continue
            first = call['turns'][-1]['content']
            head = f"# case {c['id']} | {c['ch']} slide {c['slide']} | message: {c['msg']}\n# tools offered: {call['tools'] or 'none'} | model tier: {call['tier'] or 'default'}\n# ---- first-turn content sent to claude.use('sample') ----\n"
            open(os.path.join(OUT, c['id'] + '.txt'), 'w', encoding='utf-8').write(head + first)
            idx[c['id']] = {'tools': call['tools'], 'tier': call['tier'], 'chars': len(first), 'tail': first[-400:]}
        json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('saved', len(idx), 'prompts to', OUT, 'page errors', errs); b.close()

def check():
    bad = []
    with sync_playwright() as p:
        b, pg, errs = open_page(p)
        for c in CASES:
            call = send(pg, c)
            if not call: bad.append((c['id'], 'no call')); continue
            t = call['turns'][-1]['content']
            if 'REPLY TO WHAT WAS SENT' not in t: bad.append((c['id'], 'reply-size rules missing'))
            elif t.index('REPLY TO WHAT WAS SENT') > t.index('TEACHING'): bad.append((c['id'], 'reply-size rules come after TEACHING'))
            if c.get('chip'):
                if '\nTASK: ' not in t or 'STUDENT MESSAGE' in t: bad.append((c['id'], 'task button not sent as TASK'))
                continue
            if c['type'] == 'visual':   # "show me / draw / animate ..." is the page's visual shortcut: a TASK naming the topic
                if '\nTASK: Show this as a visual' not in t: bad.append((c['id'], 'visual shortcut not sent as a visual TASK'))
                continue
            if 'STUDENT MESSAGE' not in t or '\nTASK: ' in t: bad.append((c['id'], 'typed message not sent as STUDENT MESSAGE'))
            if c['msg'] not in t: bad.append((c['id'], 'message text missing'))
            shaped = 'REPLY SHAPE:' in t
            want = c['type'] == 'blank' or (c['type'] == 'small' and c['id'] not in ('06-thanks-long-ch6-19', '16-offtopic-ch3-7'))
            if shaped != want: bad.append((c['id'], 'REPLY SHAPE line', shaped, 'expected', want))
            if want and call['tools']: bad.append((c['id'], 'small talk offered tools', call['tools']))
            if not want and c['type'] in ('calc', 'teach', 'short') and 'calc' not in call['tools']: bad.append((c['id'], 'calc tool not offered'))
            if 'QUICK CHECK' in t and "the student's own exercise" not in t: bad.append((c['id'], 'quick check not marked as the student exercise'))
            if 'REMEMBER LINE' in t: bad.append((c['id'], 'slide key line still labelled REMEMBER LINE'))
            if '\u2014' in t: bad.append((c['id'], 'em dash in the prompt'))
        # a second message in the same thread still goes in as STUDENT MESSAGE, with no repeated system prompt
        c = CASES[0]; send(pg, c); pg.fill('#tAsk', 'what is a broadcast link?'); pg.click('#tSend'); pg.wait_for_timeout(300)
        t = pg.evaluate('window.__calls[window.__calls.length-1].turns').pop()['content']
        if not t.startswith('STUDENT MESSAGE') or 'REPLY SHAPE' in t: bad.append(('second turn', t[:120]))
        bad += [('pageerror', e) for e in errs]; b.close()
    print('ERRORS', bad)
    return not bad

LEAD_WORDS = re.compile(r"[\w؀-ۿ'’-]+")
BUDGET = {'small': 45, 'blank': 35, 'short': 90, 'calc': 120, 'quiz': 400, 'teach': 300, 'visual': 80, 'task': 330}
def grade(path):
    R = json.load(open(path, encoding='utf-8'))
    rows = []; fails = 0
    with sync_playwright() as p:
        b, pg, errs = open_page(p)
        for c in CASES:
            r = R.get(c['id'])
            if not r: continue
            send(pg, c, r['text']); pg.wait_for_timeout(150)
            m = pg.locator('#tThread .msg.ai').last
            got = m.evaluate("""(m)=>{var b=m.querySelector('.mb');var cl=b.cloneNode(true);cl.querySelectorAll('.t-viz,.t-calc,.t-quiz,.t-asks,.t-acts').forEach(function(x){x.remove()});
              var opt=[].map.call(b.querySelectorAll('.t-quiz'),function(q){return q.querySelectorAll('button').length});
              return {words:cl.textContent,lead:b.querySelectorAll('.t-lead').length,rule:b.querySelectorAll('.t-rule').length,viz:b.querySelectorAll('.t-viz').length,
                quiz:b.querySelectorAll('.t-quiz').length,opts:opt,asks:b.querySelectorAll('.t-asks button').length,calc:b.querySelectorAll('.t-calc').length,
                steps:b.querySelectorAll('.t-steps').length,table:b.querySelectorAll('.t-tbl').length,list:b.querySelectorAll('ul,ol').length,
                bad:(b.textContent.match(/came back malformed|couldn.t be drawn|Unknown visual/g)||[]).length,
                runon:/[a-z]\\s*[B-D][.)]\\s+[A-Z]/.test([].map.call(b.querySelectorAll('p'),function(p){return p.textContent}).join('\\n')),all:b.textContent}}""")
            words = len(LEAD_WORDS.findall(got['words']))
            allow = set(c.get('allow', []))
            used = [k for k in ('lead', 'rule', 'viz', 'quiz', 'asks', 'calc', 'steps', 'table', 'list') if got[k]]
            extra = [k for k in used if k not in allow and not (k == 'list' and 'steps' in allow)]
            leak = [s for s in c.get('leak', []) if s.lower() in got['all'].lower()]
            calc_ok = (not c.get('calc')) or ('calc' in (r.get('tools') or []))
            ar = c.get('lang') != 'ar' or bool(re.search(r'[؀-ۿ]', got['all']))
            res = {'length': words <= BUDGET[c['type']], 'no extras': not extra, 'no leak': not leak, 'calc tool': calc_ok,
                   'language': ar, 'renders': not got['bad'] and not got['runon'] and all(n >= 2 for n in got['opts']),
                   'facts': r.get('facts', 'ok') == 'ok'}
            ok = all(res.values()); fails += not ok
            rows.append((c, words, used, extra, leak, res, ok, r))
        b.close()
    lines = ['| case | message | words | blocks used | verdict | failed checks |', '|---|---|---|---|---|---|']
    for c, words, used, extra, leak, res, ok, r in rows:
        why = [k + (f" ({', '.join(extra)})" if k == 'no extras' else f" ({', '.join(leak)})" if k == 'no leak' else f" ({r.get('facts')})" if k == 'facts' else '') for k, v in res.items() if not v]
        lines.append(f"| {c['id']} | {c['msg'][:60]}{'...' if len(c['msg']) > 60 else ''} | {words} (max {BUDGET[c['type']]}) | {', '.join(used) or 'text only'} | {'PASS' if ok else 'FAIL'} | {'; '.join(why)} |")
    lines.append(f"\n{len(rows) - fails} of {len(rows)} pass.")
    out = '\n'.join(lines); print(out)
    if MD: open(MD, 'w', encoding='utf-8').write(out + '\n')
    return fails

if mode == 'prompts': prompts()
elif mode == 'check': sys.exit(0 if check() else 1)
elif mode == 'grade': sys.exit(1 if grade(args[1]) else 0)
else: print(__doc__)
