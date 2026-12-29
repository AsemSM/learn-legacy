"""Complete-first step players (design/visuals/VISUAL-LANGUAGE.md section 1, task 7 phase 1). Must print  ERRORS [].
usage: python -P tests/test_complete_first.py [course.html]      (default _build/ics343/index.html; build first)

Every slide in every chapter is opened cold. Every step player (engine stepPlayer, host._sp) must:
  - open in 'whole' mode on its last step, with "Step through it" and "Play it" and no step counter;
  - show every step's drawing at once (cumulative hosts) or the last step's drawing (.only-last hosts);
  - "Step through it" -> step 1 of n; Step to the end; Step back; Escape -> the whole figure again;
  - nothing moves on load (no .sp-new, no timer).
Then: Play on one figure runs by itself and ends on the whole figure; with prefers-reduced-motion there is no Play and
no entrance animation; keyboard (Enter on the focused link) enters stepping and focus lands on Step.
The 32 figures marked "keep, complete first" in design/visuals/AUDIT.md are listed by hook: each must be a complete-first
step player, or is reported as a custom widget that the chapter still has to convert (WARN, not an error).
Warnings also list .only-last players whose whole view lacks words drawn in earlier steps (candidates for the
stepPlayer(host, steps, {whole: ...}) option)."""
import os, sys, re, time
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = next((a for a in sys.argv[1:] if a.lower().endswith('.html')), os.path.join(R, '_build', 'ics343', 'index.html'))
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
AUDIT = ['ch3:m1_hop', 'ch3:m1_bitsteps', 'ch3:m1_sw', 'ch3:m2_p2ds', 'ch3:m2_enc', 'ch3:m2_dec', 'ch3:m2_c32', 'ch3:m2_ck4', 'ch3:m2_flow',
         'ch3:m2_hsend', 'ch3:m2_hrecv', 'ch3:m3_h1', 'ch3:m3_h2', 'ch3:m3_phases', 'ch3:m3_p1', 'ch3:m3_p2', 'ch3:m4_aflow', 'ch3:m4_why',
         'ch3:m4_first', 'ch3:m4_cdflow', 'ch3:m5_resfig', 'ch3:m5_poll', 'ch3:m5_tok', 'ch3:m5_enc', 'ch4:crc', 'ch4:hop', 'ch4:arp',
         'ch6:learn', 'ch6:stpsteps', 'ch6:bigstp', 'ch6:router', 'ch6:tag']
errs, warns = [], []
def bad(*a): errs.append(' '.join(str(x) for x in a))

PLAYERS = """(()=>{var out=[];document.querySelectorAll('#slide [data-sp-mode]').forEach(function(h,j){var s=h._sp?h._sp():null;
  var vis=[].filter.call(h.querySelectorAll('[data-body]>div'),function(d){return d.offsetParent!==null||getComputedStyle(d).display!=='none'}).length;
  out.push({j:j,s:s,mode:h.dataset.spMode,onlyLast:h.classList.contains('only-last'),kids:h.querySelectorAll('[data-body]>div').length,vis:vis,
    links:[].map.call(h.querySelectorAll('[data-bar] button'),function(b){return b.textContent.trim()}),n:!!h.querySelector('[data-bar] [data-n]'),
    anim:h.querySelectorAll('.sp-new').length,text:(h.querySelector('[data-body]').innerText||'')})});return out})()"""

def words(t): return set(w for w in re.findall(r'[A-Za-z][A-Za-z0-9]{2,}', t))

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1180, 'height': 860})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e: bad('pageerror', str(e)[:300]))
    pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
    S = pg.evaluate('window.__u1.S.map(function(s){return {ch:s.ch,id:s.id,after:s.after||""}})')
    found, total = {}, 0
    for k, s in enumerate(S):
        if not s['after']: continue
        pg.evaluate(f'window.__u1.go({k})'); pg.wait_for_timeout(60)
        P = pg.evaluate(PLAYERS)
        if P: found[s['after']] = len(P)
        for pl in P:
            total += 1; tag = f"{s['ch']}:{s['id']} player {pl['j']}"; st = pl['s']
            if not st: bad(tag, 'no host._sp'); continue
            n = st['n']
            if pl['mode'] != 'whole' or st['k'] != n - 1: bad(tag, 'did not open complete', pl['mode'], st)
            if pl['anim']: bad(tag, 'entrance animation on load')
            if n < 2:
                if pl['links']: bad(tag, 'one-step player shows step links', pl['links'])
                continue
            if pl['links'][:2] != ['Step through it', 'Play it'] or pl['n']: bad(tag, 'whole-mode bar', pl['links'], pl['n'])
            if not st['whole']:
                want = 1 if pl['onlyLast'] else n
                if pl['vis'] != want: bad(tag, f"whole view shows {pl['vis']} step drawings, expected {want}")
            whole_words = words(pl['text'])
            H = pg.locator('#slide [data-sp-mode]').nth(pl['j'])
            H.locator('[data-bar] button[data-a=step]').click()
            st2 = pg.evaluate(f"document.querySelectorAll('#slide [data-sp-mode]')[{pl['j']}]._sp()")
            if st2['mode'] != 'step' or st2['k'] != 0: bad(tag, 'Step through it did not start at step 1', st2)
            missing = set()
            for step in range(n - 1):
                if pl['onlyLast'] and not st['whole']:
                    missing |= words(H.locator('[data-body]').inner_text()) - whole_words
                H.locator('[data-bar] button[data-a=step]').click()
            st3 = pg.evaluate(f"document.querySelectorAll('#slide [data-sp-mode]')[{pl['j']}]._sp()")
            if st3['k'] != n - 1: bad(tag, 'stepping did not reach the last step', st3)
            if not H.locator('[data-bar] button[data-a=step]').is_disabled(): bad(tag, 'Step still enabled on the last step')
            H.locator('[data-bar] button[data-a=back]').click()
            if pg.evaluate(f"document.querySelectorAll('#slide [data-sp-mode]')[{pl['j']}]._sp()")['k'] != n - 2: bad(tag, 'Step back')
            H.locator('[data-bar] button[data-a=whole]').focus(); pg.keyboard.press('Escape')
            st4 = pg.evaluate(f"document.querySelectorAll('#slide [data-sp-mode]')[{pl['j']}]._sp()")
            if st4['mode'] != 'whole' or st4['k'] != n - 1: bad(tag, 'Escape did not return to the whole figure', st4)
            if missing and len(missing) > 1: warns.append(f"{tag} (.only-last): whole view lacks words from earlier steps: {', '.join(sorted(missing)[:8])}")
    for a in AUDIT:
        if a not in found: warns.append(f'{a}: in the audit list but no engine step player renders on its slide (custom widget; convert it in the chapter, or the hook was renamed)')
    print('step players checked', total, 'on', len(found), 'slides;', sum(1 for a in AUDIT if a in found), 'of', len(AUDIT), 'audit figures are engine step players')

    # slide-level whole:'all' (content can ask for every step's drawing in the complete view)
    ka = next(k for k, s in enumerate(S) if s['after'] == 'ch4:arp')
    r = pg.evaluate(f"(()=>{{var u=window.__u1;u.S[{ka}].whole='all';u.go({ka});var h=document.querySelector('#slide [data-sp-mode]');var n=h._sp().n;var v=h.querySelectorAll('.sp-all>div');var vis=[].filter.call(v,function(d){{return d.offsetParent!==null}}).length;delete u.S[{ka}].whole;return [n,v.length,vis]}})()")
    if not (r[0] == r[1] == r[2]): bad("whole:'all' did not show every step", r)
    # Play: runs by itself, ends complete; keyboard enters stepping
    k = next(k for k, s in enumerate(S) if s['after'] == 'ch3:m1_sw')
    pg.evaluate(f'window.__u1.go({k})'); pg.wait_for_timeout(100)
    H = pg.locator('#slide [data-sp-mode]').first
    H.locator('[data-a=play]').click(); pg.wait_for_timeout(150)
    st = pg.evaluate("document.querySelector('#slide [data-sp-mode]')._sp()")
    if st['mode'] != 'play' or st['k'] != 0: bad('Play did not start at step 1', st)
    seen_k = set()
    t0 = time.time()
    while time.time() - t0 < 12:
        st = pg.evaluate("document.querySelector('#slide [data-sp-mode]')._sp()"); seen_k.add(st['k'])
        if st['mode'] == 'whole': break
        pg.wait_for_timeout(200)
    if st['mode'] != 'whole' or st['k'] != st['n'] - 1: bad('Play did not end on the whole figure', st)
    if len(seen_k) < st['n']: bad('Play skipped steps', sorted(seen_k))
    H.locator('[data-a=step]').focus(); pg.keyboard.press('Enter'); pg.wait_for_timeout(80)
    st = pg.evaluate("document.querySelector('#slide [data-sp-mode]')._sp()")
    foc = pg.evaluate("(()=>{var a=document.activeElement;return a&&a.dataset?a.dataset.a:null})()")
    if st['mode'] != 'step' or foc != 'step': bad('keyboard: Enter on Step through it', st, foc)
    pg.keyboard.press('Enter'); pg.wait_for_timeout(80)
    if pg.evaluate("document.querySelector('#slide [data-sp-mode]')._sp()")['k'] != 1: bad('keyboard: Enter on Step did not advance')
    # Play, then the slide is left: no timer error, nothing left running
    H.locator('[data-a=whole]').click(); H.locator('[data-a=play]').click(); pg.evaluate(f'window.__u1.go({k + 1})'); pg.wait_for_timeout(3000)
    pg.close()

    # reduced motion: no Play, no entrance animation when stepping
    pg = b.new_page(viewport={'width': 390, 'height': 844}, reduced_motion='reduce')
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e: bad('pageerror (reduced motion)', str(e)[:300]))
    pg.goto(URL); pg.wait_for_timeout(400)
    pg.evaluate(f'window.__u1.go({k})'); pg.wait_for_timeout(100)
    H = pg.locator('#slide [data-sp-mode]').first
    links = [x.strip() for x in H.locator('[data-bar] button').all_inner_texts()]
    if links != ['Step through it']: bad('reduced motion: bar should hold only Step through it', links)
    H.locator('[data-a=step]').click(); H.locator('[data-a=step]').click()
    if pg.evaluate("document.querySelectorAll('#slide .sp-new').length"): bad('reduced motion: entrance animation while stepping')
    sw = pg.evaluate('document.documentElement.scrollWidth')
    if sw > 390: bad('390 overflow in step mode', sw)
    pg.close(); b.close()
for w in warns: print('WARN', w)
print('ERRORS', errs)
