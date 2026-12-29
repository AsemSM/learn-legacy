"""Export a course as Markdown for reading by another AI (or a person): every slide's text, worked examples, steps,
Remember lines, tables, figure labels, notes on the interactive models, quick checks with answers, and the book questions.

usage: python tools/export_md.py ics343 [--from-published <html>] [--out-dir <dir>]
  default: reads the chapters from source the same way tools/build.py does (chapter.json file lists, U1.chapter wrapper,
           node with a stub DOM via tools/export_dump.js, slide ids from build.assign_ids and ids.lock.json, read only)
  --from-published  read the chapter packages packed inside a built page (08-publish/ics343-course.html) instead;
           used automatically when the source does not load
  writes <out-dir>/<course>-course.md and <course>-<ch>.md per chapter (default out-dir: ../08-publish)
Nothing in the source tree is written: lock files are only read.
"""
import sys, os, re, json, tempfile, subprocess, html
from html.parser import HTMLParser

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # 04-source
sys.path.insert(0, os.path.join(R, 'tools'))
import build as B

# ---------------------------------------------------------------- HTML to Markdown
VOID = {'br', 'hr', 'img', 'input', 'meta', 'link', 'col', 'wbr'}
class Node:
    def __init__(self, tag, attrs=None, parent=None):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs or {}), parent, []
class TreeP(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.root = Node('root'); self.cur = self.root
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur); self.cur.kids.append(n)
        if tag not in VOID: self.cur = n
    def handle_startendtag(self, tag, attrs): self.cur.kids.append(Node(tag, attrs, self.cur))
    def handle_endtag(self, tag):
        c = self.cur
        while c is not self.root and c.tag != tag: c = c.parent
        if c is not self.root: self.cur = c.parent
    def handle_data(self, d): self.cur.kids.append(d)

def parse(h):
    p = TreeP(); p.feed(str(h or '')); p.close(); return p.root

def svg_labels(n):
    out = []
    def walk(x):
        if isinstance(x, str): return
        if x.tag == 'text' or x.tag == 'tspan':
            t = re.sub(r'\s+', ' ', ''.join(text_of(x))).strip()
            if t: out.append(t); return
        for k in x.kids: walk(k)
    walk(n)
    seen, uniq = set(), []
    for t in out:
        if t not in seen: seen.add(t); uniq.append(t)
    return uniq
def text_of(n):
    if isinstance(n, str): return [n]
    r = []
    for k in n.kids: r += text_of(k)
    return r

BLOCK = {'p', 'div', 'section', 'table', 'ul', 'ol', 'pre', 'svg', 'li', 'tr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'figure', 'figcaption'}
def inline(n):
    """Inline Markdown for a node's children (used inside paragraphs and table cells)."""
    out = []
    for k in n.kids:
        if isinstance(k, str): out.append(re.sub(r'\s+', ' ', k)); continue
        t = k.tag
        if t == 'svg': lb = svg_labels(k); out.append(' [figure: ' + ', '.join(lb) + '] ' if lb else ''); continue
        if t == 'br': out.append('\n'); continue
        s = inline(k)
        if not s.strip(): out.append(s); continue
        lead, core, trail = re.match(r'^(\s*)(.*?)(\s*)$', s, re.S).groups()
        kc = (k.attrs.get('class') or '').split()
        if t == 'span' and 'tk-fm-l' in kc: out.append(f'{lead}{core}: '); continue      # formula row label, kept apart from its value
        if t == 'span' and kc == ['k']: out.append(f'{lead}**{core}.** '); continue       # box label (why box, class activity)
        if t in ('b', 'strong', 'mark'): out.append(f'{lead}**{core}**{trail}')
        elif t in ('i', 'em'): out.append(f'{lead}*{core}*{trail}')
        elif t == 'code': out.append(f'{lead}`{core}`{trail}')
        elif t == 'sub': out.append(f'_{core}' if len(core) == 1 or re.fullmatch(r'[\w]+', core) else f'_({core})')
        elif t == 'sup': out.append(f'^{core}' if re.fullmatch(r'\w+|[\-−]?\d+', core) else f'^({core})')   # r−1, −2G keep brackets
        elif t in ('p', 'div', 'li', 'tr', 'pre'): out.append(' ' + s + ' ')
        elif t in ('td', 'th'): out.append(' ' + s + ' |')
        else: out.append(s)
    return ''.join(out)
def tidy_inline(s): return re.sub(r'[ \t]+', ' ', re.sub(r'\*\*\*\*', '', s)).strip()

def table_md(n):
    rows = []
    def walk(x):
        if isinstance(x, str): return
        if x.tag == 'tr':
            cells = [k for k in x.kids if not isinstance(k, str) and k.tag in ('td', 'th')]
            row = []
            for c in cells:
                v = tidy_inline(inline(c)).replace('\n', ' ').replace('|', '\\|') or ' '
                row.append(v)
                for _ in range(int(c.attrs.get('colspan') or 1) - 1): row.append(' ')
            rows.append(row); return
        for k in x.kids: walk(k)
    walk(n)
    if not rows: return ''
    w = max(len(r) for r in rows)
    rows = [r + [' '] * (w - len(r)) for r in rows]
    out = ['| ' + ' | '.join(rows[0]) + ' |', '|' + '---|' * w]
    out += ['| ' + ' | '.join(r) + ' |' for r in rows[1:]]
    return '\n'.join(out)

def blocks(n, out, ctx):
    """Block-level walk: appends Markdown blocks (strings) to out."""
    buf = []
    def flush():
        s = tidy_inline(''.join(buf)); buf.clear()
        if s: out.append(s)
    for k in n.kids:
        if isinstance(k, str): buf.append(re.sub(r'\s+', ' ', k)); continue
        t = k.tag; cls = k.attrs.get('class') or ''
        if t not in BLOCK and not (t == 'span' and any(isinstance(x, Node) and x.tag in BLOCK for x in k.kids)):
            buf.append(inline(_wrap(k))); continue
        flush()
        if t == 'svg':
            lb = svg_labels(k)
            out.append('*Figure (drawn diagram). Labels: ' + '; '.join(lb) + '.*' if lb else '*Figure (drawn diagram).*')
        elif t == 'table':
            tm = table_md(k)
            if tm: out.append(tm)
        elif t == 'pre':
            code = ''.join(text_of(k)).strip('\n')
            out.append('```\n' + code + '\n```')
        elif t in ('ul', 'ol'):
            items = [x for x in k.kids if not isinstance(x, str) and x.tag == 'li']
            lines = []
            for j, li in enumerate(items):
                sub = []; blocks(li, sub, ctx)
                body = '\n   '.join(' '.join(sub).split('\n')) if sub else ''
                lines.append((f'{j + 1}. ' if t == 'ol' else '- ') + body)
            if lines: out.append('\n'.join(lines))
        elif t in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
            s = tidy_inline(inline(k))
            if s: out.append(f'**{s}**')
        elif t == 'div' and k.attrs.get('id') and not k.kids:
            ctx['hosts'].append(k.attrs['id'])            # an interactive model mounts here; described from its note
        else:
            if t == 'div' and k.attrs.get('id'): ctx['hosts'].append(k.attrs['id'])
            sub = []; blocks(k, sub, ctx)
            if 'formula' in cls and sub: sub = ['Formula: ' + ' '.join(sub)]
            out.extend(sub)
    flush()
def _wrap(k):
    w = Node('x'); w.kids = [k]; return w

def md(h, ctx=None):
    ctx = ctx if ctx is not None else {'hosts': []}
    out = []; blocks(parse(h), out, ctx)
    return fix('\n\n'.join(x for x in out if x.strip()))
def md_inline(h): return fix(tidy_inline(inline(parse(h))).replace('\n', ' '))

def fix(s):
    s = s.replace(' ', ' ')
    s = re.sub(r'\s*—\s*', ', ', s)                 # em dash: none in the export
    s = re.sub(r'(?<=\d)–(?=\d)', '-', s)          # en dash in a range
    s = re.sub(r'\s+–\s+', ', ', s)
    s = re.sub(r'[ \t]+\n', '\n', s)
    s = re.sub(r'\n{3,}', '\n\n', s)
    return s.strip()
# real HTML tags only: tutor notes hold literal comparisons such as L<=r ... L>r+1, which a bare <[^>]*> used to eat
TAG = re.compile(r'</?(?:p|b|i|u|em|strong|mark|code|sup|sub|br|hr|span|div|small|kbd|a|ul|ol|li|table|thead|tbody|tr|td|th|pre|h[1-6]|svg|img)(?:\s[^<>]*)?/?>', re.I)
def plainx(h): return fix(re.sub(r'\s+', ' ', html.unescape(TAG.sub(' ', str(h or ''))))).strip()

# ---------------------------------------------------------------- loading
def load_source(course):
    cdir = os.path.join(R, 'courses', course)
    C = B.jload(os.path.join(cdir, 'course.json'), 'course.json')
    pkgs, cfgs = {}, {}
    for chid in C['chapters']:
        cfgdir = os.path.join(cdir, chid)
        cfg = B.jload(os.path.join(cfgdir, 'chapter.json'), f'{chid}/chapter.json')
        files = B.chapter_files(os.path.normpath(os.path.join(cdir, C['dirs'][chid])), cfgdir, cfg['files'])
        cfgs[chid] = cfg; pkgs[chid] = B.wrap(chid, files, cfg.get('exports'), {})
    X = B.run_extract(pkgs)
    ids = {}
    for chid in C['chapters']:
        if 'error' in X[chid]: raise B.BuildError(f'{chid} failed to load: ' + X[chid]['error'])
        lockp = os.path.join(cdir, chid, 'ids.lock.json')
        lock = B.jload(lockp, 'ids.lock.json') if os.path.exists(lockp) else None
        legp = os.path.join(cdir, 'legacy', chid + '.order.json')
        cfg = cfgs[chid]
        legacy = B.jload(legp, 'legacy order') if (cfg.get('legacy') and os.path.exists(legp)) else None
        explicit = cfg.get('legacy_ids') is not True
        if explicit:
            errs = B.check_explicit_ids(chid, X[chid]['slides'])
            if errs: raise B.BuildError('; '.join(errs))
        ids[chid], _ = B.assign_ids(chid, X[chid]['slides'], lock, legacy, lambda m: None, explicit)
    D = dump(pkgs)
    return C, cfgs, D, ids, 'source (04-source, loaded the way tools/build.py loads it)'

def load_published(course, path):
    page = open(path, encoding='utf-8').read()
    m = re.search(r'var COURSE=(\{.*?\});\n', page)
    CJ = json.loads(m.group(1))
    a = page.index('/* ===================== chapters ===================== */')
    b = page.index('/* ===================== engine/flatten.js')
    chunk = page[a:b]
    starts = [x.start() for x in re.finditer(r"^U1\.chapter\('", chunk, re.M)]
    pkgs, cfgs, ids = {}, {}, {}
    for j, s in enumerate(starts):
        part = chunk[s: starts[j + 1] if j + 1 < len(starts) else len(chunk)]
        mm = re.match(r"U1\.chapter\('([a-z0-9]+)',", part)
        chid = mm.group(1)
        meta_txt = part[mm.end(): part.index(',function(K){')]
        meta = json.loads(meta_txt)
        pkgs[chid] = part; ids[chid] = meta['ids']
        cfgs[chid] = {'id': chid, 'num': meta['num'], 'short': meta['short'], 'title': meta['title'], 'tutor': meta.get('tutor', {})}
    cdir = os.path.join(R, 'courses', course)
    try: C = B.jload(os.path.join(cdir, 'course.json'), 'course.json')
    except B.BuildError: C = {}
    C = dict(C, id=CJ['id'], code=CJ['code'], title=CJ['title'], chapters=CJ['chapters'])
    return C, cfgs, dump(pkgs), ids, f'published page {os.path.relpath(path, os.path.dirname(R))}'

def dump(pkgs):
    tmp = tempfile.mkdtemp(prefix='u1md-'); lst = []
    for chid, text in pkgs.items():
        p = os.path.join(tmp, chid + '.js'); B.wr(p, text); lst.append({'id': chid, 'file': p})
    lp = os.path.join(tmp, 'list.json'); B.wr(lp, json.dumps(lst))
    r = subprocess.run(['node', os.path.join(R, 'tools', 'export_dump.js'), lp], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: raise B.BuildError('node could not run the chapters: ' + r.stderr.strip()[:800])
    D = json.loads(r.stdout)
    for chid, x in D.items():
        if 'error' in x: raise B.BuildError(f'{chid} failed to load: ' + x['error'][:500])
    return D

# ---------------------------------------------------------------- deck order (as design/qbank.js builds it)
def deck(chid, x, ids):
    """The chapter's slides in deck order, with the 'Practice from the book' launcher qbank.js inserts after the last
    non-Finish slide of every section that has book questions (key questions only when the section has some)."""
    S = [dict(s, _id=ids[k]) for k, s in enumerate(x['S'])]
    bysec = {}
    for q in x['QB']: bysec.setdefault(q['sec'], []).append(q)
    for si in sorted(bysec, reverse=True):
        last = max([k for k, s in enumerate(S) if s.get('s') == si and not s.get('finish') and not s.get('_practice')], default=-1)
        if last < 0: continue
        key = [q for q in bysec[si] if q.get('imp')]
        lst = key or bysec[si]
        S.insert(last + 1, {'s': si, '_practice': True, '_key': bool(key), '_id': f'practice-s{si}', 'h': 'Practice from the book',
                            't': 'Practice · ' + x['LESSON']['sections'][si], 'qset': [q['id'] for q in lst]})
    return S

# ---------------------------------------------------------------- rendering
L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
def anchor(s):
    s = re.sub(r'[^\w\- ]', '', s.lower()).strip().replace(' ', '-')
    return s
def opts_md(o, right):
    rs = right if isinstance(right, list) else [right]
    return '\n'.join(f'- **{L[j]}.** {md_inline(v)}' + ('  (correct)' if j in rs else '') for j, v in enumerate(o))

def slide_md(ch, x, s, pos, n, notes, opdoc):
    head = s.get('h') or s.get('t') or (s.get('q') or '')[:60] or 'Slide'
    isq = bool(s.get('q'))
    if isq: head = 'Quick check: ' + re.sub(r'^(Quick )?[Cc]heck\s*[·:\-]\s*', '', s.get('t') or 'check')
    out = [f"#### {md_inline(head)}"]
    kick = md_inline(s['t']) if s.get('t') and s.get('h') and s['t'] != s.get('h') else ''
    kind = 'quick check' if isq else 'practice launcher' if s.get('_practice') else 'title slide' if s.get('hero') else 'finish slide' if s.get('finish') else 'teaching slide'
    out.append(f"*{'Label: ' + kick + ' · ' if kick else ''}Chapter {ch['num']}, slide {pos} of {n} · {kind} · id `{ch['id']}:{s['_id']}`*")
    if s.get('_practice'):
        out.append(('Key book questions' if s.get('_key') else 'Book questions') + ' for this section (answered on their own pages in Practice; see the Practice part of this file): '
                   + ', '.join(s['qset']) + '.')
        return '\n\n'.join(out)
    ctx = {'hosts': []}
    # same order as the app draws a slide (engine renderSlide): idea, board and its model, worked example, Remember
    if s.get('idea'): out.append(md(s['idea'], ctx))
    if s.get('b'):
        bm = md(s['b'], ctx)
        if bm: out.append('**On the board:**\n\n' + bm)
    if s.get('steps'):
        st = ['**Step through** (' + str(len(s['steps'])) + ' steps):']
        for j, step in enumerate(s['steps']):
            parts = []
            if step.get('show'): parts.append('Shows: ' + md(step['show']).replace('\n\n', ' '))
            if step.get('why'): parts.append(md(step['why']).replace('\n\n', ' '))
            st.append(f'{j + 1}. ' + ' '.join(parts))
        out.append('\n'.join(st))
    note = notes.get(s.get('after') or '') if s.get('after') else None
    if note: out.append('**Interactive model (described, since it runs only in the app):** ' + fix(plainx(note)))
    elif s.get('after') and not isq: out.append('**Interactive model:** an interactive figure drawn by the app; it has no recorded description (hook `' + s['after'] + '`)')
    if s.get('ex'): out.append('**Worked example.**\n\n' + md(s['ex'], ctx))
    if isq:
        out.append('**Question:** ' + md(s['q']).replace('\n\n', ' '))
        out.append(opts_md(s.get('o') or [], s.get('a')))
        a = s.get('a')
        if isinstance(a, int) and s.get('o'): out.append(f"**Answer:** {L[a]}. {md_inline(s['o'][a])}")
        if s.get('why'): out.append('**Why:** ' + md(s['why']).replace('\n\n', ' '))
        wn = s.get('whyNot') or {}
        if wn:
            out.append('**Why not the others:**\n' + '\n'.join(f'- {L[int(k)]}: ' + md(v).replace('\n\n', ' ') for k, v in sorted(wn.items(), key=lambda kv: int(kv[0]))))
    if s.get('hint'): out.append('**Hint:** ' + md(s['hint']).replace('\n\n', ' '))
    if s.get('key'): out.append('**Remember:** ' + md(s['key']).replace('\n\n', ' '))
    if s.get('src'): out.append('*Source: ' + md_inline(s['src']) + '*')
    return '\n\n'.join(o for o in out if o.strip())

def qb_md(q):
    tag = [q.get('kind', '')]
    if q.get('imp'): tag.append('key question' + (' (' + md_inline(q['keyWhy']) + ')' if q.get('keyWhy') else ''))
    if q.get('form'): tag.append(md_inline(q['form']))
    out = [f"##### {q['id']}", '*' + ' · '.join(t for t in tag if t) + '*']
    if q.get('orig'): out.append('**Book wording:** ' + md(q['orig']).replace('\n\n', ' '))
    out.append('**Question:** ' + md(q.get('prompt', '')))
    k = q.get('kind')
    if q.get('o'):
        out.append(opts_md(q['o'], q.get('a')))
        a = q.get('a')
        if isinstance(a, list): out.append('**Answer:** ' + ', '.join(f"{L[j]}. {md_inline(q['o'][j])}" for j in a))
        elif isinstance(a, int): out.append(f"**Answer:** {L[a]}. {md_inline(q['o'][a])}")
    if q.get('st'):
        out.append('**True or false:**\n' + '\n'.join(f"{j + 1}. {md_inline(t.get('t', ''))} **{'True' if t.get('a') else 'False'}.** {md_inline(t.get('why', ''))}" for j, t in enumerate(q['st'])))
    if q.get('parts'):
        ls = []
        for p in q['parts']:
            lab = md_inline(p.get('label', ''))
            if 'sel' in p: ans = md_inline(p['sel'][p['a']]) + '  (choices: ' + ', '.join(md_inline(v) for v in p['sel']) + ')'
            elif 'num' in p: ans = str(p['num']) + (' ' + p['unit'] if p.get('unit') else '') + (f" (tolerance {p['tol']})" if p.get('tol') else '')
            elif 'ans' in p: ans = ' or '.join(str(v) for v in p['ans'])
            else: ans = md_inline(str(p.get('a', '')))
            ls.append(f'- {lab}: **{ans}**')
        out.append('**Parts and answers:**\n' + '\n'.join(ls))
    if q.get('answers') and k == 'type':
        out.append('**Answer:** ' + ' or '.join(f'`{v}`' for v in q['answers']) + (' ' + q['unit'] if q.get('unit') else ''))
    if q.get('items'):
        out.append('**Correct order:**\n' + '\n'.join(f'{j + 1}. {md_inline(v)}' for j, v in enumerate(q['items'])))
    if q.get('graph'):
        g = q['graph']
        e = '; '.join(f"{x['id']}: {x['sw']} to {x['lan']}" + (f" (port {x['p']})" if x.get('p') else '') for x in g.get('edges', []))
        out.append('**Figure (switch ports to tap):** ' + e + '.')
        if q.get('valid'): out.append('**Accepted answers (ports to block):** ' + ' or '.join('{' + ', '.join(v) + '}' for v in q['valid']))
    if q.get('points'):
        out.append('**Model answer points:**\n' + '\n'.join(f'- {md_inline(v)}' for v in q['points']))
    if q.get('model'): out.append('**Model answer:** ' + md(q['model']).replace('\n\n', ' '))
    if q.get('why'): out.append('**Explanation:** ' + md(q['why']).replace('\n\n', ' '))
    if q.get('whyNot'):
        out.append('**Why not the others:**\n' + '\n'.join(f'- {L[int(kk)]}: ' + md_inline(v) for kk, v in sorted(q['whyNot'].items(), key=lambda kv: int(kv[0]))))
    if q.get('alt'): out.append('**Also accepted:** ' + md(q['alt']).replace('\n\n', ' '))
    if q.get('note'): out.append('**Note:** ' + md(q['note']).replace('\n\n', ' '))
    if q.get('flag'): out.append('**Flag:** ' + md(q['flag']).replace('\n\n', ' '))
    if q.get('src'): out.append('*Source: ' + md_inline(q['src']) + '*')
    return '\n\n'.join(out)

def chapter_md(C, cfg, x, S, ids_check):
    secs = x['LESSON']['sections']
    num, title = cfg['num'], cfg['title']
    ch = {'id': cfg['id'], 'num': num}
    out = [f"## Chapter {num}: {title}"]
    scope = x.get('SCOPE') or ''
    out.append('**Scope:** ' + fix(plainx(scope)) if scope else '')
    meta = []
    if x['LESSON'].get('reading'): meta.append('Reading: ' + md_inline(x['LESSON']['reading']))
    nq = sum(1 for s in S if s.get('q'))
    meta.append(f"{len(S)} slides in the deck ({nq} quick checks), {len(x['QB'])} book questions, sections: " + ', '.join(f'{j}. {md_inline(n)}' for j, n in enumerate(secs)))
    out.append('*' + ' · '.join(meta) + '*')
    kp = x['LESSON'].get('keyPoints') or []
    if kp: out.append('**Key points of the chapter:**\n' + '\n'.join(f'- {md_inline(p)}' for p in kp))
    notes = x.get('NOTES') or {}
    for si, name in enumerate(secs):
        out.append(f'### {num}.{si} {md_inline(name)}')
        for pos, s in enumerate(S, 1):
            if s.get('s') == si: out.append(slide_md(ch, x, s, pos, len(S), notes, x.get('OPDOC')))
    ops = dict(x.get('OPS') or {}); ops.update(x.get('OPDOC') or {})
    if ops:
        out.append(f'### {num}.calc Calculator operations used by the in-app tutor')
        out.append('The app\'s tutor computes numbers with these operations (input -> output). Listed so you know what the deck can calculate.\n\n'
                   + '\n'.join(f'- `{k}`: {fix(plainx(v))}' for k, v in ops.items()))
    return '\n\n'.join(o for o in out if o)

def practice_md(cfg, x, level=3):
    secs = x['LESSON']['sections']
    h = '#' * level
    out = [f"{h} Chapter {cfg['num']}: {cfg['title']}, book questions"]
    info = x.get('QB_INFO') or {}
    if info.get('skipped'): out.append('*' + md_inline(info['skipped']) + '*')
    for si, name in enumerate(secs):
        qs = [q for q in x['QB'] if q.get('sec') == si]
        if not qs: continue
        out.append(f"{h}# {cfg['num']}.{si} {md_inline(name)} (book questions)")
        out += [qb_md(q) for q in qs]
    return '\n\n'.join(out)

HOW = ("How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. "
       "Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position "
       "(Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id "
       "(`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, "
       "what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description "
       "of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. "
       "Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. "
       "The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. "
       "Answers are included: when helping a student, guide before revealing.")

PRACTICE_INTRO = ('\n\n## Practice: book questions\n\nThe textbook practice questions as the app asks them (often converted to a choice, fill-in or '
                  'ordering form), with the answer and explanation. The book wording is given when the question was converted.\n\n')

def assemble(P, chid=None):
    """The whole course (chid None) or one chapter, from the pieces. engine/engine.js mdAssemble does the same in the page
    (tools/build.py embeds the pieces); tests/test_export_action.py checks both give the same bytes as the files here."""
    if chid is None:
        full = P['courseHead'] + '\n\n' + '\n\n'.join(P['ch'][c]['body'] for c in P['order']) + P['practiceIntro'] \
            + '\n\n'.join(P['ch'][c]['practice'] for c in P['order'])
    else:
        x = P['ch'][chid]
        full = x['head'] + '\n\n' + x['body'] + '\n\n## Practice: book questions\n\n' + x['practice']
    return fix(full) + '\n'

def md_pieces(course):
    """Pieces for the in-app export (tools/build.py): read from source only, nothing written."""
    files, P = build_all(course, None, False, fallback=False)
    return P

def build_all(course, src_pub=None, outdir=None, fallback=True):
    note = ''
    if src_pub:
        C, cfgs, D, ids, frm = load_published(course, src_pub)
    else:
        try: C, cfgs, D, ids, frm = load_source(course)
        except (B.BuildError, Exception) as e:
            if not fallback: raise
            pub = os.path.join(os.path.dirname(R), '08-publish', f'{course}-course.html')
            note = f'source did not load ({str(e)[:200]}); read the published page instead'
            print('note:', note)
            C, cfgs, D, ids, frm = load_published(course, pub)
    if outdir is not False: outdir = outdir or os.path.join(os.path.dirname(R), '08-publish')
    decks = {chid: deck(chid, D[chid], ids[chid]) for chid in C['chapters']}
    chmd = {chid: chapter_md(C, cfgs[chid], D[chid], decks[chid], None) for chid in C['chapters']}
    prmd = {chid: practice_md(cfgs[chid], D[chid]) for chid in C['chapters']}
    title = f"{C['code']} {C['title']}"
    covers = C.get('search') or ''
    toc = ['**Contents**', '']
    for chid in C['chapters']:
        cfg = cfgs[chid]; h = f"Chapter {cfg['num']}: {cfg['title']}"
        toc.append(f'- [{h}](#{anchor(h)})')
        for si, nm in enumerate(D[chid]['LESSON']['sections']):
            hh = f"{cfg['num']}.{si} {plainx(nm)}"; toc.append(f'  - [{hh}](#{anchor(hh)})')
    toc.append('- [Practice: book questions](#practice-book-questions)')
    for chid in C['chapters']:
        cfg = cfgs[chid]; h = f"Chapter {cfg['num']}: {cfg['title']}, book questions"; toc.append(f'  - [{h}](#{anchor(h)})')
    total_sl = sum(len(decks[c]) for c in C['chapters']); total_q = sum(1 for c in C['chapters'] for s in decks[c] if s.get('q'))
    total_b = sum(len(D[c]['QB']) for c in C['chapters'])
    head = [f'# {title}',
            f"*Exported from the course app; read from the {frm}. {len(C['chapters'])} chapters, {total_sl} slides, {total_q} quick checks, {total_b} book questions.*",
            fix(covers) if covers else '', HOW]
    P = {'course': course, 'order': list(C['chapters']),
         'courseHead': '\n\n'.join(x for x in head if x) + '\n\n' + '\n'.join(toc),
         'practiceIntro': PRACTICE_INTRO,
         'ch': {chid: {'num': cfgs[chid]['num'], 'title': cfgs[chid]['title'],
                       'head': '\n\n'.join(x for x in [f"# {title}: Chapter {cfgs[chid]['num']}, {cfgs[chid]['title']}",
                               f"*Part of the full export ({course}-course.md). Exported from the course app; read from the {frm}.*", HOW]),
                       'body': chmd[chid], 'practice': prmd[chid]} for chid in C['chapters']}}
    files = {f'{course}-course.md': assemble(P)}
    for chid in C['chapters']: files[f'{course}-{chid}.md'] = assemble(P, chid)
    if outdir is False: return files, P
    os.makedirs(outdir, exist_ok=True)
    for name, text in files.items():
        with open(os.path.join(outdir, name), 'w', encoding='utf-8', newline='\n') as f: f.write(text)
        n = len(text)
        print(f'wrote {os.path.join(outdir, name)}  {len(text.encode("utf-8")) / 1024:.0f} KB  ~{n // 4:,} tokens')
    for chid in C['chapters']:
        print(f"{chid}: {len(D[chid]['S'])} chapter slides + {len(decks[chid]) - len(D[chid]['S'])} practice launchers = {len(decks[chid])} in the deck, "
              f"{sum(1 for s in D[chid]['S'] if s.get('q'))} checks, {len(D[chid]['QB'])} book questions")
    return files, decks, ids, note

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0].startswith('-'): print(__doc__); sys.exit(2)
    course = a.pop(0); pub = out = None
    while a:
        f = a.pop(0)
        if f == '--from-published': pub = a.pop(0)
        elif f == '--out-dir': out = a.pop(0)
        else: print('unknown option', f); sys.exit(2)
    try: build_all(course, pub, out)
    except B.BuildError as e: print('EXPORT FAILED:', e); sys.exit(1)
