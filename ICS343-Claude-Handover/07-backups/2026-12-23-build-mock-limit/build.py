"""Build one course into a single HTML file.

usage: python tools/build.py ics343 [--only ch4] [--out path] [--check]
  default output: _build/<course>/index.html   (--only ch4: _build/<course>/only-ch4.html)
  --check   run every check and print the report, but write nothing (lock files are not touched either)

What it does, in order:
  1. reads courses/<course>/course.json and each chapter.json, and checks them (plain-English errors)
  2. reads the systems listed in course.json "systems" (systems/<id>/system.json), in that order, and wraps each one's files in
     U1.system(id, meta, function(K){...}); wraps each chapter's files in U1.chapter(id, meta, function(K){...}) so chapters cannot see each other
  3. runs every system and chapter in node with a stub DOM (tools/extract.js) to read its slides, hooks, ops and questions
  4. gives every slide a stable id, kept in courses/<course>/<ch>/ids.lock.json. Chapters marked "legacy_ids": true in
     chapter.json get derived ids (matched by fingerprint, then by position in its section plus text similarity).
     Every other chapter must write id:'slug' on every slide (^[a-z0-9-]{1,48}$, unique in the chapter, not practice-s<N>;
     the Finish slide may leave it out and gets 'finish') or the build fails naming the slide; an explicit id that differs
     from the slide's lock entry wins and the change is printed. Vanished ids are reported and kept as retired.
  5. checks: slide fields, book question ids unique across the course, hooks, widget CSS class overlap across
     chapters (fails for new chapters, reported for legacy ones), the untrimmed calc tool description of every chapter
     (engine/calc.js) <= 1000 bytes UTF-8, else the build fails
     systems: each must register exactly the question kinds its system.json lists, no built-in kind and no kind twice;
     every book question's kind must be built in or registered by an included system
     every quick check, Practice or activity slide and book question should carry src (where it comes from); the ones without are listed as a warning
     teaching checks T1 to T7 (tools/teaching.py) on --check: warnings, errors only for lesson plans marked "method": "v2"
  6. packs shell + fonts + lesson.css + course.css + notes.css + one script (registry, figure kit, systems, chapters, engine, notes,
     the course Markdown export) into one file
"""
import sys, os, json, re, glob, subprocess, tempfile, difflib, datetime, hashlib

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # 04-source
ENG = os.path.join(R, 'engine')
DESIGN = os.path.join(R, 'design')
TODAY = datetime.date.today().isoformat()

class BuildError(Exception): pass
def rd(p):
    with open(p, encoding='utf-8', newline='') as f: return f.read()
def wr(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8', newline='\n') as f: f.write(s)
def jload(p, what):
    try: return json.loads(rd(p))
    except FileNotFoundError: raise BuildError(f'{what} is missing: {p}')
    except json.JSONDecodeError as e: raise BuildError(f'{what} is not valid JSON ({p}, line {e.lineno}): {e.msg}')

COURSE_RE = re.compile(r'^[a-z]+[0-9]+$')
CH_RE = re.compile(r'^[a-z][a-z0-9]*$')
ID_RE = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*$')
SYS_RE = re.compile(r'^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$')
BUILTIN_KINDS = {'mcq', 'tf', 'multi', 'fill', 'type', 'order', 'written', 'fixit'}   # design/qbank.js KINDS

# ---------------------------------------------------------------- slide ids
def jshash(s):
    """Same hash as the engine and tools/legacy_order.py: x = x*31 + code unit of each code point, 32-bit, hex."""
    x = 0
    for ch in str(s):
        c = ord(ch)
        if c > 0xFFFF: c = 0xD800 + ((c - 0x10000) >> 10)       # charCodeAt(0) of an astral char is its high surrogate
        x = (x * 31 + c) & 0xFFFFFFFF
    return format(x, 'x')
def slug(s, n=44):
    s = re.sub(r'<[^>]*>', ' ', str(s or ''))
    s = re.sub(r'&[a-z]+;|&#\d+;', ' ', s).replace('&', ' and ')
    s = s.lower().replace("'", '').replace('’', '')
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    if len(s) > n: s = s[:n].rsplit('-', 1)[0] or s[:n]
    return s
def fp(sl): return f"{sl['s']}|{sl['t']}|{sl['h']}|{sl['q']}"
def derive(sl):
    if sl.get('finish'): return 'finish'
    if sl.get('q'): return (slug(sl['t']) or 'check') + '-' + jshash(sl['q']).rjust(8, '0')[:4]
    return slug(sl['h'] or sl['t']) or 'slide'
def dedupe(base, taken):
    if base not in taken: return base
    k = 2
    while f'{base}-{k}' in taken: k += 1
    return f'{base}-{k}'
def norm_text(sl): return re.sub(r'\s+', ' ', re.sub(r'<[^>]*>', ' ', f"{sl['t']} | {sl['h']} | {sl['q']}")).strip().lower()
QUESTION_T_RE = re.compile(r'^(Practice|Activity|Class question|Warm-up|D\d)\b')
def is_question_slide(sl):
    """A slide that asks the student something without being a quick check: Practice drills, class activities, warm-ups."""
    return bool(QUESTION_T_RE.match(sl.get('t') or ''))
def is_practice(sl): return bool(re.match(r'^qs\d+$', sl.get('after') or ''))

EXPLICIT_ID_RE = re.compile(r'^[a-z0-9-]{1,48}$')
def check_explicit_ids(chid, slides):
    """A chapter without "legacy_ids": true must give every slide an explicit id (the Finish slide may leave it out: it
    gets 'finish'). Returns plain-English errors, one per problem slide."""
    errs, seen = [], {}
    for k, sl in enumerate(slides):
        where = f"{chid} slide {k + 1} (\"{(sl['h'] or sl['t'] or sl['q'])[:50]}\")"
        i = sl.get('id') or ''
        if not i:
            if sl.get('finish'): i = 'finish'
            else:
                errs.append(f"{where} has no id. Every slide of a new chapter needs id:'some-slug' (lowercase letters, digits and "
                            f"hyphens, at most 48 characters, unique in the chapter); only chapters marked \"legacy_ids\": true in chapter.json get derived ids")
                continue
        elif not EXPLICIT_ID_RE.match(i):
            errs.append(f"{where} has id '{i}', which is not a valid slide id (lowercase letters, digits and hyphens, 1 to 48 characters)"); continue
        elif re.match(r'^practice-s\d+$', i):
            errs.append(f"{where} has id '{i}'; practice-s<N> ids are reserved for the Practice launcher slides"); continue
        elif i == 'finish' and not sl.get('finish'):
            errs.append(f"{where} has id 'finish', which is reserved for the Finish slide"); continue
        if i in seen: errs.append(f"{where} has id '{i}', already used by slide {seen[i] + 1}; ids must be unique in the chapter")
        else: seen[i] = k
    return errs

def assign_ids(chid, slides, lock, legacy, warn, explicit=False):
    """slides: current slides (from extract). lock: dict or None. Returns (ids list, new lock).
    explicit=True (chapters without "legacy_ids"): every slide's own id is used (check_explicit_ids ran first); the lock is
    still matched so an id that differs from the slide's lock entry is reported as a change."""
    if lock is None:
        lock = {'chapter': chid, 'note': 'Stable slide ids. Written by tools/build.py; do not edit by hand.', 'slides': [], 'retired': []}
        if legacy:   # seed from the live decks' slide order so saved progress can be moved onto these ids
            taken = set(); lids = []; per_s = {}
            for x in legacy['slides']:
                if is_practice(x): lids.append(f"practice-s{x['s']}"); continue
                sl = {'s': x['s'], 't': x['t'], 'h': x['h'], 'q': x['q'], 'finish': x.get('finish')}
                i = dedupe(derive(sl), taken); taken.add(i); lids.append(i)
                lock['slides'].append({'id': i, 'fp': x['fp'], 's': x['s'], 't': x['t'], 'h': x['h'], 'q': x['q']})
            lock['legacy'] = {'key': legacy['key'], 'source': legacy.get('source'), 'sha1': legacy.get('sha1'), 'ids': lids,
                              'oh': [x.get('oh') for x in legacy['slides']], 'a': [x.get('a') for x in legacy['slides']]}
    active = lock.get('slides', []); retired = lock.get('retired', [])
    n = len(slides); got = [None] * n; used = set()
    # 1. exact fingerprint (active first, then retired: a slide that comes back gets its old id back)
    pool = [('a', k, e) for k, e in enumerate(active)] + [('r', k, e) for k, e in enumerate(retired)]
    byfp = {}
    for p in pool: byfp.setdefault(p[2]['fp'], []).append(p)
    for k, sl in enumerate(slides):
        for p in byfp.get(fp(sl), []):
            if (p[0], p[1]) in used: continue
            got[k] = p; used.add((p[0], p[1])); break
    # 2. same section, similar text, close position
    left = [k for k in range(n) if got[k] is None]
    cand = [(p[1], p[2]) for p in pool if p[0] == 'a' and ('a', p[1]) not in used]
    def pos_in_sec(lst, idx, key):
        s = key(lst[idx]); return sum(1 for j in range(idx) if key(lst[j]) == s)
    pairs = []
    for k in left:
        sl = slides[k]; pk = pos_in_sec(slides, k, lambda x: x['s'])
        for ak, e in cand:
            if e['s'] != sl['s'] or bool(e.get('q')) != bool(sl['q']): continue
            r = difflib.SequenceMatcher(None, norm_text(sl), norm_text(e)).ratio()
            if r < 0.6: continue
            pe = pos_in_sec(active, ak, lambda x: x['s'])
            pairs.append((r - 0.02 * abs(pe - pk), k, ak, e))
    pairs.sort(key=lambda x: -x[0])
    for sc, k, ak, e in pairs:
        if got[k] is not None or ('a', ak) in used: continue
        got[k] = ('a', ak, e); used.add(('a', ak))
        warn(f"{chid}: slide {k + 1} \"{slides[k]['h'] or slides[k]['t'] or slides[k]['q'][:50]}\" kept id {e['id']} by text similarity")
    if explicit:
        ids, renamed = [], set()
        for k, sl in enumerate(slides):
            i = sl.get('id') or 'finish'
            old = got[k][2]['id'] if got[k] is not None else None
            if old is not None and old != i:
                renamed.add(old)
                warn(f"{chid}: slide {k + 1} \"{sl['h'] or sl['t'] or sl['q'][:50]}\" id changed from {old} (ids.lock.json) to {i} (the explicit id wins; "
                     f"progress saved under {old} is not moved; {old} is kept as retired)")
            elif old is None and (lock.get('slides') or lock.get('retired')): warn(f"{chid}: new slide id {i}")
            ids.append(i)
        if len(set(ids)) != len(ids): raise BuildError(f'{chid}: duplicate slide ids: ' + ', '.join(sorted({x for x in ids if ids.count(x) > 1})))
        now = set(ids)
        gone = [e for e in active if e['id'] not in now]
        for e in gone:
            if e['id'] not in renamed: warn(f"{chid}: slide id {e['id']} vanished (\"{e['h'] or e['t'] or e['q'][:50]}\"); kept as retired, its saved progress stays in storage")
        new_retired = [e for e in retired if e['id'] not in now] + [dict(e, retired=TODAY) for e in gone]
        new_lock = {k: v for k, v in lock.items() if k not in ('slides', 'retired')}
        new_lock['slides'] = [{'id': ids[k], 'fp': fp(sl), 's': sl['s'], 't': sl['t'], 'h': sl['h'], 'q': sl['q']} for k, sl in enumerate(slides)]
        new_lock['retired'] = new_retired
        return ids, new_lock
    # 3. new ids
    taken = {e['id'] for e in active} | {e['id'] for e in retired} | {f'practice-s{s}' for s in range(64)}
    ids = []
    for k, sl in enumerate(slides):
        if got[k] is not None: ids.append(got[k][2]['id']); continue
        i = sl.get('id') or ''
        if i:
            if not ID_RE.match(i): raise BuildError(f"{chid}: slide {k + 1} has id '{i}', which is not a valid slide id (lowercase letters, digits and single hyphens)")
            if i in ids: raise BuildError(f"{chid}: two slides use the id '{i}'")
        else: i = dedupe(derive(sl), taken | set(ids))
        taken.add(i); ids.append(i)
        if lock.get('slides') or lock.get('retired'): warn(f"{chid}: new slide id {i}")
    if len(set(ids)) != len(ids): raise BuildError(f'{chid}: duplicate slide ids after matching: ' + ', '.join(sorted({x for x in ids if ids.count(x) > 1})))
    # vanished
    gone = [e for k, e in enumerate(active) if ('a', k) not in used]
    for e in gone: warn(f"{chid}: slide id {e['id']} vanished (\"{e['h'] or e['t'] or e['q'][:50]}\"); kept as retired, its saved progress stays in storage")
    back = {p[2]['id'] for p in [got[k] for k in range(n) if got[k]] if p[0] == 'r'}
    new_retired = [e for e in retired if e['id'] not in back] + [dict(e, retired=TODAY) for e in gone]
    new_lock = {k: v for k, v in lock.items() if k not in ('slides', 'retired')}
    new_lock['slides'] = [{'id': ids[k], 'fp': fp(sl), 's': sl['s'], 't': sl['t'], 'h': sl['h'], 'q': sl['q']} for k, sl in enumerate(slides)]
    new_lock['retired'] = new_retired
    return ids, new_lock

def legacy_map(lock, cur_ids):
    """Old slide index -> id for the migration, plus options hash and answer of each old check."""
    L = lock.get('legacy')
    if not L: return None
    return {'key': L['key'], 'ids': L['ids'], 'oh': L['oh'], 'a': L['a']}

# ---------------------------------------------------------------- chapter packages
def chapter_files(chdir, cfgdir, spec):
    out = []
    for f in spec:
        base = cfgdir if f.startswith('@') else chdir
        pat = os.path.join(base, f.lstrip('@'))
        hits = sorted(glob.glob(pat), key=lambda p: [int(t) if t.isdigit() else t for t in re.split(r'(\d+)', p)])
        if not hits: raise BuildError(f'chapter file not found: {pat}')
        out += hits
    return out

EMPTY_STR = "''"
def wrap(chid, files, exports, meta):
    ex = exports or {}
    def pick(name, dflt):
        return f"(typeof {name}!=='undefined'?{name}:{dflt})" if name else dflt
    body = []
    for p in files:
        body.append(f'/* ---- {os.path.relpath(p, R)} ---- */\n' + rd(p))
    return (f"U1.chapter('{chid}',{json.dumps(meta, ensure_ascii=False, separators=(',', ':'))},function(K){{'use strict';\n"
            "var esc=K.esc,lead=K.lead,plain=K.plain,predict=K.predict,typeCheck=K.typeCheck,stepPlayer=K.stepPlayer,typeset=K.typeset,capFirst=K.capFirst,use=K.use;\n"
            "var LESSON={},S=[],AFTER={},QB=[],QB_INFO={};\n"
            + '\n'.join(body) +
            f"\nreturn {{LESSON:LESSON,S:S,AFTER:AFTER,QB:QB,QB_INFO:QB_INFO,NOTES:{pick(ex.get('notes'), '{}')},OPS:{pick(ex.get('ops'), '{}')},"
            f"OPDOC:{pick(ex.get('opdoc'), '{}')},SCOPE:{pick(ex.get('scope'), EMPTY_STR)}}};\n}});\n")

# ---------------------------------------------------------------- systems (subject plug-ins)
SYSDIR = os.path.join(R, 'systems')
def load_system(sid):
    """systems/<sid>/system.json: {"id", "title", "files": [js files in order, globs allowed], "registers": {"kinds": [names]}}"""
    if not isinstance(sid, str) or not SYS_RE.match(sid):
        raise BuildError(f"course.json \"systems\" has '{sid}', which is not a system id (lowercase letters and digits, words joined by hyphens, like net-stp)")
    d = os.path.join(SYSDIR, sid)
    if not os.path.isdir(d):
        have = sorted(x for x in os.listdir(SYSDIR) if os.path.isfile(os.path.join(SYSDIR, x, 'system.json'))) if os.path.isdir(SYSDIR) else []
        raise BuildError(f"unknown system '{sid}' in course.json: there is no folder systems/{sid}/ (available: {', '.join(have) or 'none'})")
    cfg = jload(os.path.join(d, 'system.json'), f'systems/{sid}/system.json')
    for k in ('id', 'title', 'files', 'registers'):
        if k not in cfg: raise BuildError(f'systems/{sid}/system.json needs "{k}"')
    if cfg['id'] != sid: raise BuildError(f"systems/{sid}/system.json says id '{cfg['id']}'; it must equal the folder name")
    if not isinstance(cfg['files'], list) or not cfg['files']: raise BuildError(f'systems/{sid}/system.json: "files" must be a non-empty list of .js files')
    reg = cfg['registers']
    if not isinstance(reg, dict): raise BuildError(f'systems/{sid}/system.json: "registers" must be an object like {{"kinds": ["ports"]}}')
    unknown = sorted(set(reg) - {'kinds'})
    if unknown: raise BuildError(f"systems/{sid}/system.json registers {', '.join(unknown)}; only \"kinds\" (question kinds) is supported so far")
    kinds = reg.get('kinds', [])
    if not isinstance(kinds, list) or not all(isinstance(k, str) for k in kinds): raise BuildError(f'systems/{sid}/system.json: "registers.kinds" must be a list of names')
    files = []
    for f in cfg['files']:
        hits = sorted(glob.glob(os.path.join(d, f)))
        if not hits: raise BuildError(f'systems/{sid}: file listed in system.json not found: systems/{sid}/{f}')
        files += hits
    return dict(cfg, _files=files, _dir=d)

def wrap_system(sid, cfg):
    meta = {'title': cfg['title'], 'registers': cfg['registers']}
    body = [f'/* ---- {os.path.relpath(p, R)} ---- */\n' + rd(p) for p in cfg['_files']]
    return (f"U1.system('{sid}',{json.dumps(meta, ensure_ascii=False, separators=(',', ':'))},function(K){{'use strict';\n"
            "var esc=K.esc,plain=K.plain;var API;\n" + '\n'.join(body) + "\nreturn API||{};\n});\n")

def run_extract(pkgs, sys_pkgs=None):
    tmp = tempfile.mkdtemp(prefix='u1x-')
    lst = []
    for chid, text in pkgs.items():
        p = os.path.join(tmp, chid + '.js'); wr(p, text); lst.append({'id': chid, 'file': p})
    for sid, text in (sys_pkgs or {}).items():
        p = os.path.join(tmp, 'system-' + sid + '.js'); wr(p, text); lst.append({'id': 'system:' + sid, 'file': p, 'system': True})
    lp = os.path.join(tmp, 'list.json'); wr(lp, json.dumps(lst))
    r = subprocess.run(['node', os.path.join(R, 'tools', 'extract.js'), lp], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: raise BuildError('node could not run the chapters and systems: ' + r.stderr.strip()[:800])
    return json.loads(r.stdout)

def pack_booklets(cdir, kinds, errors, warn, sys_ids=(), chapters=None):
    """booklet sets (course.json qb.booklets): courses/<id>/booklets/<set>/booklet.js (sets BOOKLET) + questions.js (QB.push),
    packed into the global QBOOK = [{id, title, intro, booklet, items}]; format: courses/swe363/BOOKLETS.md"""
    bdir, parts = os.path.join(cdir, 'booklets'), ['var QBOOK=[];']
    for sid in sorted(os.listdir(bdir)) if os.path.isdir(bdir) else []:
        d = os.path.join(bdir, sid)
        if not os.path.isfile(os.path.join(d, 'booklet.js')): continue
        if not re.match(r'^[a-z][a-z0-9]*(-[a-z0-9]+)*$', sid): errors.append(f"booklet set '{sid}': the folder name must be lowercase words joined by hyphens"); continue
        bjs = rd(os.path.join(d, 'booklet.js'))
        mch = re.search(r"\bchapter\s*:\s*['\"]([^'\"]+)['\"]", bjs)
        if chapters is not None and mch and mch.group(1) not in chapters: continue  # --only: sets of chapters left out stay out
        qs = rd(os.path.join(d, 'questions.js')) if os.path.isfile(os.path.join(d, 'questions.js')) else ''
        parts.append(f"/* ---- booklets/{sid} ---- */\n(function(){{var BOOKLET=null,QB=[];\n{rd(os.path.join(d, 'booklet.js'))}\n{qs}\n"
                     f"if(BOOKLET)QBOOK.push({{id:'{sid}',title:BOOKLET.title||'{sid}',intro:BOOKLET.intro||'',mock:!!BOOKLET.mock,booklet:BOOKLET.booklet,items:QB.map(function(q){{q.bk='{sid}';return q}})}});}})();")
    text = '\n'.join(parts) + '\n'
    if len(parts) == 1: return text, []
    p = os.path.join(tempfile.mkdtemp(), 'bk.js'); wr(p, text)
    probe = r"""const vm = require('vm'), fs = require('fs'); const c = {}; vm.createContext(c);
vm.runInContext(fs.readFileSync(process.argv[2], 'utf8'), c);
const out = c.QBOOK.map(s => ({id: s.id, mock: s.mock, files: s.booklet && s.booklet.files ? Object.keys(s.booklet.files) : null,
  system: (s.booklet && s.booklet.system) || 'web-live', imgs: (JSON.stringify(s.booklet || {}).match(/data:image\/[a-z]+;base64,[A-Za-z0-9+\/=]+/g) || []).map(x => x.length),
  items: s.items.map(q => ({id: q.id, kind: q.kind, a: q.a !== undefined || !!q.parts || !!q.model, key: q.a, no: (q.o || []).length, slideId: q.slideId || null,
    links: ((q.prompt || '') + (q.why || '') + JSON.stringify(q.o || [])).match(/data-wl=\\?"[^"\\]*\\?"/g) || []}))}));
console.log(JSON.stringify(out));
"""
    pp = os.path.join(os.path.dirname(p), 'probe.js'); wr(pp, probe)
    r = subprocess.run(['node', pp, p], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: errors.append('a booklet set failed to load: ' + r.stderr.strip()[-600:]); return text, []
    sets = json.loads(r.stdout)
    for s in sets:
        # booklet.system names the shell that draws the left side (systems/test-practice: problem sets); web-live (the default) needs files
        for n in s.get('imgs', []):
            if n > 110000: warn(f"booklet set {s['id']}: an embedded image is {n // 1024} KB as base64; keep images under about 80 KB (WebP or JPEG)")
        if s.get('system', 'web-live') != 'web-live':
            if not s['items']: errors.append(f"booklet set {s['id']}: no questions")
            for q in s['items']:
                if not re.match(rf"^B-{re.escape(s['id'])}-\d+$", q['id']): errors.append(f"booklet set {s['id']}: question id '{q['id']}' must be B-{s['id']}-<number>")
                if q['kind'] not in kinds: errors.append(f"booklet set {s['id']}: {q['id']} has kind '{q['kind']}', which nothing registers")
                if not q['a']: errors.append(f"booklet set {s['id']}: {q['id']} has no key")
            if s['system'] not in sys_ids: errors.append(f"booklet set {s['id']}: booklet.system is '{s['system']}', which is not in course.json \"systems\"")
            continue
        if not s['files']: errors.append(f"booklet set {s['id']}: BOOKLET.booklet.files is missing"); continue
        if s.get('mock'):  # a mock final (BOOKLET.mock): about 50 single-answer MCQ, graded at the end (design/mockexam.js)
            if not 40 <= len(s['items']) <= 60: warn(f"mock final {s['id']}: {len(s['items'])} questions (the real final has 50)")
            for q in s['items']:
                if q['kind'] != 'mcq' or not isinstance(q['key'], int) or not 0 <= q['key'] < q['no']: errors.append(f"mock final {s['id']}: {q['id']} must be a single-answer mcq with a key that is one of its options")
        elif not 8 <= len(s['items']) <= 15: warn(f"booklet set {s['id']}: {len(s['items'])} questions (a set has 8 to 15)")
        for q in s['items']:
            sl = q.get('slideId')
            if sl:
                m = re.match(r'^([a-z0-9]+):([a-z0-9-]+)$', sl); cf = os.path.join(cdir, m.group(1), 'content.js') if m else ''
                if not (m and os.path.isfile(cf) and re.search(r"\bid:\s*'" + re.escape(m.group(2)) + "'", rd(cf))): errors.append(f"booklet set {s['id']}: {q['id']} has slideId '{sl}', which is not '<chapter>:<slide id>' of a slide in this course")
        for n, q in enumerate(s['items']):
            if not re.match(rf"^B-{re.escape(s['id'])}-\d+$", q['id']): errors.append(f"booklet set {s['id']}: question id '{q['id']}' must be B-{s['id']}-<number>")
            if q['kind'] not in kinds: errors.append(f"booklet set {s['id']}: {q['id']} has kind '{q['kind']}', which nothing registers")
            if not q['a']: errors.append(f"booklet set {s['id']}: {q['id']} has no key")
            for ln in q['links']:
                m = re.search(r'(?:line|lines):(.+):[\d,\s-]+\\?"$', ln)
                if m and not any(f == m.group(1) or f.endswith('/' + m.group(1)) for f in s['files']): errors.append(f"booklet set {s['id']}: {q['id']} links to {m.group(1)}, which is not a booklet file")
    ids = [q['id'] for s in sets for q in s['items']]
    for dup in sorted({i for i in ids if ids.count(i) > 1}): errors.append(f'booklet question id {dup} is used twice')
    return text, sets

def calc_descriptions(code, chapters_ns):
    """Ask engine/calc.js for the calc tool description each chapter would get, so the byte limit is checked at build time."""
    js = rd(os.path.join(ENG, 'calc.js')) + "\nvar NS=" + json.dumps(chapters_ns) + ";var out={};Object.keys(NS).forEach(function(c){out[c]=calcDescription(" + json.dumps(code) + ",c,NS)});process.stdout.write(JSON.stringify(out));"
    tmp = tempfile.mkdtemp(prefix='u1c-'); p = os.path.join(tmp, 'c.js'); wr(p, js)
    r = subprocess.run(['node', p], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: raise BuildError('engine/calc.js failed in node: ' + r.stderr.strip()[:600])
    return json.loads(r.stdout)

# ---------------------------------------------------------------- CSS overlap
def css_classes(text):
    """Scope classes of the widget CSS a chapter injects: for each selector, the first class in it. A rule like
    .m2-grid .box only touches .box inside .m2-grid, so it counts as .m2-grid; two chapters sharing a scope class collide."""
    cls = set()
    for m in re.finditer(r"createElement\(['\"]style['\"]\)", text):
        win = text[m.end(): m.end() + 60000]
        e = re.search(r'appendChild\(', win)
        win = win[: e.start()] if e else win[:20000]
        t = re.search(r'textContent\s*=', win)
        if t: win = win[t.end():]
        win = re.sub(r"'\s*\+\s*'|\"\s*\+\s*\"", '', win)
        for sel in re.findall(r'([^{}]+)\{[^{}]*\}', win):
            for one in sel.split(','):
                c = re.search(r'\.([a-zA-Z][\w-]*)', one)
                if c: cls.add(c.group(1))
    return cls

# ---------------------------------------------------------------- main
def node_strip(text, mode):
    d = tempfile.mkdtemp(); a, b = os.path.join(d, 'in.js'), os.path.join(d, 'out.js')
    wr(a, text)
    r = subprocess.run(['node', os.path.join(R, 'tools', 'public_strip.js'), a, b, mode], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: raise BuildError('public strip failed: ' + (r.stderr or r.stdout)[-600:])
    return rd(b)

def public_chapters(text):
    """public course: blank origin fields (src, from, keyWhy, form, ansFrom, orig, origin), drop comments, drop original-slide captions and alts"""
    t = node_strip(text, 'chapters')
    t = re.sub(r'<div style="font-size:11\.5px;[^"]*">Original: Lecture \'\+d\.lec\+\', slide \'\+d\.slide\+\' \(for comparison\)</div>', '', t)
    return t.replace("""alt="'+d.alt+'" loading""", """alt="" aria-hidden="true" loading""")

SCRUB = [  # (pattern, replacement) on the final page text: prose that says where a question came from
 (r"\s*\((?:my reading|ours|My reading;[^)]*)\)", ''), (r"\bMy reading: ", ''), (r"\s*This (?:printer )?example is ours\.", ''),
 (r"\s*(?:Midterm|Quiz \d|Practice (?:quiz|final|exam)|Old (?:quiz|exam)|Past (?:quiz|exam)|Final Term)\b[^.<\"'\\]*\.", ''),
 (r"\s*\((?:past|practice) (?:quiz|exam|final)[^)]*(?:\([^)]*\)[^)]*)*\)", ''),
 (r"\bthe past exam questions\b", 'the practice questions'), (r"\bpast exams? and quizzes\b", 'the practice questions'),
 (r"\s*My reading of an unmarked, blurry photo[^.<\"']*\.", ''), (r"\bThis matches the graded Term \d+ quiz, where", 'Note that'),
 (r"\bthe past-final\b", 'the'), (r"\bpast-exam names\b", 'exam names'), (r"\b(?:A|Another) past exam\b", 'An exercise'), (r"\bon past exams\b", 'in exercises'),
 (r"\ban old exam answers\b", 'an answer gives'), (r"\b(Threads|Timers) handout\b", r'\1 lecture notes'), (r"\bthe activity sheet\b", 'the lecture'),
 (r",? written for this deck", ''), (r"\bwritten for this deck\b", ''),
]
def public_scrub(h):
    for a, b in SCRUB: h = re.sub(a, b, h, flags=re.I)
    return h

def public_finish(html, bdir):
    """rename every id that encodes where a question came from to a neutral one, as whole tokens; keep the map"""
    qs = re.findall(r"""['"]?\bid['"]?:\s*['"]((?:SW|CA)\d+-[A-Za-z0-9]+)['"]""", html)
    cs = re.findall(r"""['"](check-(?:past|practice|gen|mixed|fc\d|pf\d|pq\d|tm\d|p\d\d|ca\d|s\d|o\d)[A-Za-z0-9-]*)['"]""", html)
    m, cnt = {}, {}
    for t in qs:
        if t in m: continue
        ch = re.match(r'(SW|CA)(\d+)-', t); k = 'SW' + ch.group(2); cnt[k] = cnt.get(k, 0) + 1
        m[t] = '%s-Q%02d' % (k, cnt[k])
    html = public_scrub(html)
    n = 0
    for t in cs:
        if t not in m: n += 1; m[t] = 'check-q%d' % n
    if m:
        rx = re.compile(r'(?<![A-Za-z0-9_])(' + '|'.join(re.escape(k) for k in sorted(m, key=len, reverse=True)) + r')(?![A-Za-z0-9_-])')
        html = rx.sub(lambda g: m[g.group(1)], html)
    wr(os.path.join(bdir, 'public-idmap.json'), json.dumps(m, indent=1))
    return html

def build(course, only=None, out=None, check_only=False):
    warns, errors = [], []
    warn = warns.append
    if not COURSE_RE.match(course): raise BuildError(f"course id '{course}' must be lowercase letters then digits, like ics343")
    cdir = os.path.join(R, 'courses', course)
    C = jload(os.path.join(cdir, 'course.json'), 'course.json')
    for k in ('id', 'code', 'title', 'chapters', 'dirs'):
        if k not in C: raise BuildError(f'course.json needs "{k}"')
    if C['id'] != course: raise BuildError(f"course.json says id '{C['id']}' but the folder is '{course}'")
    sys_ids = C.get('systems', [])
    if not isinstance(sys_ids, list): raise BuildError('course.json "systems" must be a list of system ids, like ["net-stp"]')
    if len(set(map(str, sys_ids))) != len(sys_ids): raise BuildError('course.json "systems" lists a system twice')
    syss = {sid: load_system(sid) for sid in sys_ids}
    sys_pkgs = {sid: wrap_system(sid, syss[sid]) for sid in sys_ids}
    chs = C['chapters']
    if only:
        want = only.split(',')  # --only ch8,ch9 builds those chapters in course order (ship finished chapters only)
        for w in want:
            if w not in chs: raise BuildError(f"--only {w}: the course has no chapter '{w}' (it has {', '.join(chs)})")
        chs = [c for c in chs if c in want]
    pkgs, cfgs = {}, {}
    for chid in chs:
        if not CH_RE.match(chid): raise BuildError(f"chapter id '{chid}' must be lowercase letters and digits, starting with a letter, no hyphen")
        if chid not in C['dirs']: raise BuildError(f"course.json lists chapter '{chid}' but \"dirs\" has no folder for it")
        chdir = os.path.normpath(os.path.join(cdir, C['dirs'][chid]))
        cfgdir = os.path.join(cdir, chid)
        cfg = jload(os.path.join(cfgdir, 'chapter.json'), f'{chid}/chapter.json')
        for k in ('id', 'num', 'short', 'title', 'files'):
            if k not in cfg: raise BuildError(f'{chid}/chapter.json needs "{k}"')
        if cfg['id'] != chid: raise BuildError(f"{chid}/chapter.json says id '{cfg['id']}'")
        if not os.path.isdir(chdir): raise BuildError(f'{chid}: content folder not found: {chdir}')
        files = chapter_files(chdir, cfgdir, cfg['files'])
        cfgs[chid] = dict(cfg, _files=files, _dir=chdir, _cfgdir=cfgdir)
        pkgs[chid] = wrap(chid, files, cfg.get('exports'), {})
    X = run_extract(pkgs, sys_pkgs)
    kind_of = {k: 'built in' for k in BUILTIN_KINDS}
    for sid in sys_ids:
        x = X['system:' + sid]
        if 'error' in x: raise BuildError(f'system {sid} failed to load: ' + x['error'])
        got = [k['name'] for k in x['kinds']]
        for k in x['kinds']:
            if not k['render']: raise BuildError(f"system {sid}: kind '{k['name']}' has no render function")
            if k['name'] in kind_of: raise BuildError(f"system {sid}: kind '{k['name']}' is already {'built in' if kind_of[k['name']] == 'built in' else 'registered by system ' + kind_of[k['name']]}")
            kind_of[k['name']] = sid
        want = syss[sid]['registers'].get('kinds', [])
        if sorted(got) != sorted(want):
            raise BuildError(f"system {sid}: system.json says it registers kinds {want} but its code registers {got}")
    for chid in chs:
        if 'error' in X[chid]: raise BuildError(f'{chid} failed to load: ' + X[chid]['error'])
        for q in X[chid]['qb']:
            if q['kind'] not in kind_of:
                errors.append(f"{chid}: book question {q['id']} has kind '{q['kind']}', which is not built in ({', '.join(sorted(BUILTIN_KINDS))}) and no system in course.json \"systems\" registers it")

    bk_js, bk_sets = pack_booklets(cdir, kind_of, errors, warn, sys_ids, set(chs) if only else None) if (C.get('qb') or {}).get('booklets') else ('var QBOOK=[];\n', [])

    # ids, legacy maps, checks
    metas, ns = {}, {}
    allq = {}
    for chid in chs:
        x, cfg = X[chid], cfgs[chid]
        secs = x['lesson']['sections']
        if not secs: errors.append(f'{chid}: LESSON.sections is empty')
        for k, sl in enumerate(x['slides']):
            where = f"{chid} slide {k + 1} (\"{(sl['h'] or sl['t'] or sl['q'])[:50]}\")"
            if not isinstance(sl['s'], int) or not (0 <= sl['s'] < len(secs)): errors.append(f'{where}: section s={sl["s"]} is not one of the {len(secs)} sections')
            if sl['q'] and sl.get('kind') and sl['kind'] != 'mcq':
                # a write-in quick check (s.kind: fixit, written, fill, type) is drawn by design/qbank.js; it needs a Practice kind
                if sl['kind'] not in BUILTIN_KINDS and sl['kind'] not in kind_of: errors.append(f"{where}: quick check kind '{sl['kind']}' is neither a built-in Practice kind nor registered by a system of the course")
            elif sl['q']:
                if not sl['no']: errors.append(f'{where}: a quick check needs options o')
                elif not isinstance(sl['a'], int) or not (0 <= sl['a'] < sl['no']): errors.append(f'{where}: answer a={sl["a"]} is not an option index')
            if sl['after'] and sl['after'] not in x['after']: warn(f"{where}: hook '{sl['after']}' has no AFTER function")
            if sl['after'] and sl['after'] not in x['notes'] and not cfg.get('legacy'): warn(f"{where}: hook '{sl['after']}' has no tutor note")
        if not any(s['finish'] for s in x['slides']): warn(f'{chid}: no Finish slide')
        # every question carries src: where it comes from (slide file and number, book number, or written for this deck)
        nosrc = [f"slide {k + 1} \"{(sl['h'] or sl['t'] or sl['q'])[:40]}\"" for k, sl in enumerate(x['slides'])
                 if (sl['q'] or is_question_slide(sl)) and not str(sl.get('src') or '').strip()]
        nosrc += [f"book question {q['id']}" for q in x['qb'] if not str(q.get('src') or '').strip()]
        if nosrc: warn(f"{chid}: {len(nosrc)} question(s) have no src (where the question comes from), so no Source line is shown: " + '; '.join(nosrc))
        for q in x['qb']:
            if q['id'] in allq: errors.append(f"book question id {q['id']} is used by {allq[q['id']]} and {chid}; ids must be unique in the course")
            allq[q['id']] = chid
            if not re.match(r'^[A-Za-z0-9-]+$', str(q['id'])): errors.append(f"{chid}: book question id '{q['id']}' must use only letters, digits and hyphens (it goes in #q-<id> links)")
            if not isinstance(q['sec'], int) or not (0 <= q['sec'] < len(secs)): errors.append(f"{chid}: book question {q['id']} has sec={q['sec']}, not a section of this chapter")
        lockp = os.path.join(cfg['_cfgdir'], 'ids.lock.json')
        lock = jload(lockp, 'ids.lock.json') if os.path.exists(lockp) else None
        legp = os.path.join(cdir, 'legacy', chid + '.order.json')
        legacy = jload(legp, 'legacy order') if (cfg.get('legacy') and os.path.exists(legp)) else None
        if legacy and cfg.get('legacyKey') and legacy['key'] != cfg['legacyKey']: errors.append(f"{chid}: legacy snapshot key {legacy['key']} differs from chapter.json legacyKey {cfg['legacyKey']}")
        ns[chid] = {'title': cfg['title'], 'topics': cfg.get('tutor', {}).get('calcTopics', ''), 'ops': x['ops']}
        explicit = cfg.get('legacy_ids') is not True
        if explicit:
            id_errs = check_explicit_ids(chid, x['slides'])
            if id_errs: errors.extend(id_errs); continue
        ids, newlock = assign_ids(chid, x['slides'], lock, legacy, warn, explicit)
        cfg['_lock'], cfg['_lockp'] = newlock, lockp
        # notation lint (2026-12-19, systems/reading; tools/notation_lint.py): unmarked notation in prose and glossary gaps.
        # In a course that uses the reading system it is an ERROR for chapters listed in course.json "notation" (converted
        # chapters must stay clean) and a warning for the others (their work list).
        if 'reading' in sys_ids:
            TOOLS = os.path.join(R, 'tools')
            if TOOLS not in sys.path: sys.path.insert(0, TOOLS)
            import notation_lint
            strict = chid in C.get('notation', [])
            notation_lint.lint(cdir, C, {chid: x}, [chid], (lambda m: errors.append('notation: ' + m)) if strict else warn,
                               check_syms=(chid == chs[0]))
            nb, nt = notation_lint.beats_check(chid, x['slides'], warn)
            cfgs[chid]['_beats'] = f'{nb} of {nt} teaching slides'
        # standalone lint (2026-12-19): a prompt that names a figure, graph, edge set or truth table must show it (q.fig, or inline <pre>/<table>)
        for q in x['qb']:
            pr = str(q.get('prompt') or '')
            if q.get('fig') or re.search(r'<(pre|table|svg)\b', pr): continue
            m = re.search(r'\bFigure\s*\d|\bgraph\b|\bFSM\b|E\s*=\s*\{|\btruth table\b', re.sub(r'<[^>]+>', ' ', pr), flags=re.I)
            if m: warn(f"{chid}: practice item {q.get('id')} mentions '{m.group(0)}' but shows no figure (add fig:{{sys:..}} or inline code/table)")
        practice_secs = sorted({q['sec'] for q in x['qb']})   # qbank.js adds a 'Practice from the book' slide to every section with questions
        metas[chid] = {'id': chid, 'num': cfg['num'], 'short': cfg['short'], 'title': cfg['title'], 'exam': cfg.get('exam', ''), 'ids': ids,
                       'tutor': cfg.get('tutor', {}), 'legacy': legacy_map(newlock, ids), 'practiceSecs': practice_secs,
                       'files': [os.path.relpath(p, R).replace('\\', '/') for p in cfg['_files']]}
        if cfg.get('exports', {}).get('ops') and not x['ops']: errors.append(f"{chid}: chapter.json exports ops '{cfg['exports']['ops']}' but no ops were found")

    # CSS overlap across chapters
    css = {chid: css_classes('\n'.join(rd(p) for p in cfgs[chid]['_files'])) for chid in chs}
    shared = set()
    for sel in re.findall(r'([^{}]+)\{[^{}]*\}', re.sub(r'/\*.*?\*/', '', rd(os.path.join(DESIGN, 'lesson.css')), flags=re.S)):
        for one in sel.split(','):
            c = re.search(r'\.([a-zA-Z][\w-]*)', one)
            if c: shared.add(c.group(1))
    overlap = {}
    for a in chs:
        for b in chs:
            if a < b:
                for c in sorted(css[a] & css[b]): overlap.setdefault(c, []).extend([a, b])
    for c, who in sorted(overlap.items()):
        who = sorted(set(who)); msg = f"widget CSS class .{c} is styled by {' and '.join(who)}"
        if all(cfgs[w].get('legacy') for w in who): warn(msg + ' (legacy chapters: reported only)')
        else: errors.append(msg + '; prefix it with the chapter id')
    restyle = {chid: sorted(css[chid] & shared) for chid in chs}

    # tutor: calc description per chapter must fit the sample tool limit
    desc = calc_descriptions(C['code'], ns)
    for chid, d in desc.items():
        n = len(d.encode('utf-8'))
        if n > 1000: errors.append(f"calc tool description for {chid} is {n} bytes UTF-8; the limit is 1000 (it is never trimmed). "
                                   f"Shorten {chid}'s title or tutor.calcTopics in chapter.json, or the course code")

    # teaching system (tools/teaching.py, design/teaching/TEACHING-SYSTEM.md): lesson plans in courses/<course>/<ch>/plan/*.plan.json.
    # --check runs the teaching checks (errors only for modules whose plan says "method": "v2"); a normal build runs them only
    # when a plan asks for student-facing links ("links": true), and then packs the links into that chapter's meta.
    teach = None
    try:
        TOOLS = os.path.join(R, 'tools')
        if TOOLS not in sys.path: sys.path.insert(0, TOOLS)
        import teaching
        _, tplans = teaching.load_plans(course)
        if check_only or any(P.get('links') for ch in chs for P in tplans.get(ch, [])):
            teach = teaching.run(course)
    except Exception as e:
        warn(f'teaching checks did not run: {str(e)[:300]}')
    if teach:
        errors.extend('teaching: ' + e for e in teach['errors'] if any(e.startswith(c) or c in e for c in chs))
        if check_only:
            for w in teach['warnings']:
                if any(w.startswith(c) for c in chs): warn('teaching: ' + w)
        for chid in chs:
            if chid in metas:
                L = {g.split(':', 1)[1]: v for g, v in teach['links'].items() if g.startswith(chid + ':')}
                if L: metas[chid]['teach'] = {'links': L}
    report = {'chapters': {c: {'slides': len(X[c]['slides']), 'sections': len(X[c]['lesson']['sections']), 'checks': sum(1 for s in X[c]['slides'] if s['q']),
                               'book': len(X[c]['qb']), 'ops': len(X[c]['ops']), 'notes': len(X[c]['notes']),
                               'calc_desc_bytes': len(desc[c].encode('utf-8')), 'css_classes': len(css[c]), 'restyles_shared': restyle[c][:12]} for c in chs},
              'systems': {sid: {'title': syss[sid]['title'], 'files': [os.path.relpath(p, R).replace('\\', '/') for p in syss[sid]['_files']],
                                'kinds': [k['name'] for k in X['system:' + sid]['kinds']]} for sid in sys_ids},
              'warnings': warns, 'errors': errors}
    for c in chs:
        if cfgs[c].get('_beats'): report['chapters'][c]['beats'] = cfgs[c]['_beats']   # systems/reading: share of slides with beats
    if errors:
        raise BuildError('the build found problems:\n  - ' + '\n  - '.join(errors) + ('\nwarnings:\n  - ' + '\n  - '.join(warns) if warns else ''))
    if check_only: return None, report

    for chid in chs: wr(cfgs[chid]['_lockp'], json.dumps(cfgs[chid]['_lock'], ensure_ascii=False, indent=1) + '\n')

    # pack
    syn = jload(os.path.join(cdir, C.get('synonyms', 'synonyms.json')), 'synonyms') if C.get('synonyms') else {}
    persona = rd(os.path.join(cdir, C['tutor'])).strip() if C.get('tutor') else ''
    # course glossary (systems/reading term peeks): courses/<id>/glossary.json, {term: {name, def, home?, see?}}
    gloss = jload(os.path.join(cdir, C['glossary']), 'glossary') if C.get('glossary') else None
    course_js = 'var COURSE=' + json.dumps({'id': C['id'], 'code': C['code'], 'title': C['title'], 'key': 'u1:' + C['id'], 'chapters': chs,
                                           'persona': persona, 'synonyms': syn, 'built': TODAY, **({'glossary': gloss} if gloss else {}), **({'ui': C['ui']} if C.get('ui') else {}), **({'qb': ({k: v for k, v in C['qb'].items() if k not in ('words', 'srcNotes')} if C.get('public') else C['qb'])} if C.get('qb') else {}), **({'public': True} if C.get('public') else {}), **({'glyphs': C['glyphs']} if isinstance(C.get('glyphs'), dict) else {}), **({'home': C['home']} if isinstance(C.get('home'), dict) else {}), **({'lang': C['lang']} if isinstance(C.get('lang'), str) else {}), **({'tagLabels': {k: v for k, v in jload(os.path.join(cdir, C['tagLabels']), 'tag labels').items() if not k.startswith('_')}} if isinstance(C.get('tagLabels'), str) else {})}, ensure_ascii=False) + ';\n' + ("document.documentElement.classList.add('lay-%s');\n" % C['layout'] if C.get('layout') else '') + ("document.documentElement.classList.add('course-%s');\n" % C['id'] if re.fullmatch(r'[a-z0-9-]+', str(C['id'])) else '') + ("document.documentElement.classList.add('look-%s');\n" % C['look'] if re.fullmatch(r'[a-z0-9-]+', str(C.get('look', ''))) else '')
    pk = []
    for chid in chs:
        pk.append(wrap(chid, cfgs[chid]['_files'], cfgs[chid].get('exports'), metas[chid]))
    # the course as Markdown, for the in-app "Copy / Download as Markdown" links (engine.js mdGet): tools/export_md.py's pieces,
    # gzip + base64 (~470 KB of text becomes ~110 KB), unpacked in the page only when a link is pressed (DecompressionStream)
    mdx = 'var MDX=null;\n'
    try:
        if C.get('public'): raise RuntimeError('public build: the Markdown export carries the private origin record, so it is left out')
        TOOLS = os.path.join(R, 'tools')
        if TOOLS not in sys.path: sys.path.insert(0, TOOLS)
        import export_md, gzip, base64
        P = export_md.md_pieces(course)
        raw = json.dumps(P, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        sizes = {'course': len(export_md.assemble(P).encode('utf-8'))}
        for chid in P['order']: sizes[chid] = len(export_md.assemble(P, chid).encode('utf-8'))
        mdx = 'var MDX=' + json.dumps({'gz': base64.b64encode(gzip.compress(raw, 9, mtime=0)).decode('ascii'), 'bytes': sizes}) + ';\n'
        report['md_export_kb'] = round(len(mdx) / 1024)
    except Exception as e:
        warn_msg = f'Markdown export not embedded (the Copy / Download links stay hidden): {str(e)[:300]}'
        warn(warn_msg)
    # the shared figure kit (design/figures.js, global FIGK, owned by the visuals agent) goes in before systems and chapters:
    # its header asks for "once, before the chapters", and chapter AFTER hooks call FIGK.* when a slide renders
    figkit = [('design/figures.js', None)] if os.path.isfile(os.path.join(DESIGN, 'figures.js')) else []
    order = [('engine/registry.js', None)] + figkit + [('systems', '\n'.join(sys_pkgs[sid] for sid in sys_ids)), ('chapters', '\n'.join(pk)), ('booklets', bk_js), ('engine/flatten.js', None), ('engine/migrate.js', None),
             ] + ([('design/mockexam.js', None)] if (C.get('qb') or {}).get('mocks') else []) + [('design/qbank.js', None), ('course Markdown export (tools/export_md.py)', mdx), ('engine/engine.js', None), ('engine/calc.js', None), ('engine/tutorcfg.js', None),
             ('design/tutor2.js', None), ('design/notes.js', None), ('design/hl.js', None), ('engine/boot.js', None)]
    js = [course_js]
    if C.get('public'): order = [(n, (public_chapters(t) if n in ('chapters', 'booklets') and len(t) > 20 else t)) for n, t in order]
    for name, text in order:
        js.append(f'/* ===================== {name} ===================== */\n' + (text if text is not None else rd(os.path.join(R, name))))
    shell = rd(os.path.join(ENG, 'shell.html'))
    title = f"{C['code']} {cfgs[only]['title']}" if only and ',' not in only else f"{C['code']} {C['title']}"
    css_all = (rd(os.path.join(DESIGN, 'lesson.css')) + '\n/* ===== engine/course.css ===== */\n' + rd(os.path.join(ENG, 'course.css'))
               + '\n/* ===== design/notes.css ===== */\n' + rd(os.path.join(DESIGN, 'notes.css')))
    # optional per-course look (courses/<id>/course.css), loaded last; its rules start with html.course-<id> so no other course changes
    # optional design look (course.json "look": "desk" = design/looks/desk.css, the SWE 363 look; "ink" = design/tokens.css), gated by html.look-<name>, before the course's own css
    LOOK = C.get('look') if re.fullmatch(r'[a-z0-9-]+', str(C.get('look', ''))) else None
    if LOOK == 'ink': css_all += '\n/* ===== design/tokens.css ===== */\n' + rd(os.path.join(DESIGN, 'tokens.css'))
    elif LOOK and os.path.isfile(os.path.join(DESIGN, 'looks', LOOK + '.css')): css_all += f'\n/* ===== design/looks/{LOOK}.css ===== */\n' + rd(os.path.join(DESIGN, 'looks', LOOK + '.css'))
    if os.path.isfile(os.path.join(cdir, 'course.css')): css_all += '\n/* ===== courses/' + C['id'] + '/course.css ===== */\n' + rd(os.path.join(cdir, 'course.css'))
    if C.get('public'): css_all = re.sub(r'/\*.*?\*/', '', css_all, flags=re.S)
    html = (shell.replace('<!--TITLE-->', title).replace('<!--SEARCH-->', C.get('search', '').replace('"', '&quot;'))
            .replace('<!--FONTS-->', rd(os.path.join(DESIGN, f'fonts-{LOOK}.html' if LOOK and os.path.isfile(os.path.join(DESIGN, f'fonts-{LOOK}.html')) else 'fonts.html')))
            .replace('<!--STYLE-->', '<style>' + css_all + '</style>'))
    script = '\n'.join(js)
    if C.get('public'):
        script = node_strip(script, 'all')
    if '</script' in script.lower(): raise BuildError('a source file contains "</script", which would end the page script early')
    a = html.index('/*@@JS@@*/'); html = html[:a] + script + html[a + len('/*@@JS@@*/'):]
    if out is None: out = os.path.join(R, '_build', course, 'index.html' if not only else f'only-{only}.html')
    if C.get('public'): html = public_finish(html, os.path.join(R, '_build', course))
    wr(out, html)
    if bk_sets: report['booklets'] = {x['id']: len(x['items']) for x in bk_sets}
    report['out'] = os.path.abspath(out); report['bytes'] = len(html.encode('utf-8'))
    return out, report

if __name__ == '__main__':
    try: sys.stdout.reconfigure(encoding='utf-8', errors='replace')   # warnings quote notation (∧ ∨ ⊕) on a cp1252 console
    except Exception: pass
    a = sys.argv[1:]
    if not a or a[0].startswith('-'): print(__doc__); sys.exit(2)
    course = a.pop(0); only = out = None; chk = False
    while a:
        f = a.pop(0)
        if f == '--only': only = a.pop(0)
        elif f == '--out': out = a.pop(0)
        elif f == '--check': chk = True
        else: print('unknown option', f); sys.exit(2)
    try:
        o, rep = build(course, only, out, chk)
    except BuildError as e:
        print('BUILD FAILED:', e); sys.exit(1)
    for w in rep['warnings']: print('warning:', w)
    if not rep['systems']: print('systems: none (course.json "systems" is empty)')
    for sid, v in rep['systems'].items(): print(f"system {sid} ({v['title']}): kinds {', '.join(v['kinds']) or 'none'}; files {', '.join(v['files'])}")
    if rep.get('booklets'): print('booklet sets: ' + ', '.join(f'{k} ({n} questions)' for k, n in rep['booklets'].items()))
    for c, v in rep['chapters'].items(): print(c, json.dumps(v))
    if o: print('built', rep['out'], f"{rep['bytes'] / 1024:.0f} KB")
    else: print('check only: OK')
