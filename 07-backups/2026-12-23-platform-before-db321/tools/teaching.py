"""Teaching-system checks (design: design/teaching/TEACHING-SYSTEM.md).

Objective, pattern-free checks only. They never look at how a slide is shaped.
  T1 coverage   every professor page of a module is taught on some slide or cut with a reason
  T2 extras     a teaching slide that carries no professor page needs extraWhy
  T3 order      slides take the professor's pages in his order, unless the plan gives a reason
  T4 pointing   student-facing text that explains by pointing at "the slide" instead of saying the thing
  T5 prereqs    a slide uses a concept before any earlier slide teaches it
  T6 exam items every class activity and book question of the module is mapped, and what it needs is taught
  T7 widgets    numbers stated only inside a widget note, never in the slide text (warning only)

Severity: a module whose plan says "method": "v2" gets ERRORS; everything else gets WARNINGS.
T4 and T7 also run on chapters without a plan, always as warnings.

Lesson plans live in courses/<course>/<ch>/plan/*.plan.json (schema: design/teaching/plan.schema.json).
A plan's "section" is the chapter's LESSON section index the module occupies; its slides are the slides of that section.
A plan for a whole chapter gives "sections": [i, j, ...] instead; its slides are the slides of all those sections.
Slide fields pages, teaches, uses, extraWhy may sit on the slide itself or in the plan's "slideInfo" (slide fields win).

usage (library): import teaching; res = teaching.run(course)   ->  {'errors': [...], 'warnings': [...], 'modules': {...}, 'links': {...}}
"""
import os, re, json, glob, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(R, 'tools')
if TOOLS not in sys.path: sys.path.insert(0, TOOLS)

POINT_RE = re.compile(r"\b(?:the|this|that) slide['’]s\b|\bon the slides?\b|\bas the slides? shows?\b|\bthe slides? (?:shows?|says?)\b|\bin the slide\b", re.I)
TEXT_FIELDS = ('h', 'idea', 'b', 'ex', 'key', 'q', 'why', 'hint')
NUM_RE = re.compile(r'(?<![\w.,])\d+(?:,\d{3})*(?:\.\d+)?(?![\w])')

def plain(h): return re.sub(r'\s+', ' ', re.sub(r'<[^>]*>', ' ', str(h or ''))).strip()

def slide_text(s):
    parts = [s.get(f) for f in TEXT_FIELDS]
    parts += list(s.get('o') or [])
    wn = s.get('whyNot') or {}
    parts += list(wn.values()) if isinstance(wn, dict) else []
    for st in s.get('steps') or []:
        if isinstance(st, dict): parts += [st.get('why'), st.get('show') if isinstance(st.get('show'), str) else '']
    return ' '.join(plain(p) for p in parts if isinstance(p, str))

def strip_flags(html):
    # errata and slides-over-book flags are muted lines that start "The slide(s) ..."; they are allowed to name the slide
    return re.sub(r'<p class="muted">.*?</p>', ' ', str(html or ''), flags=re.S)

def secs(P):
    """The LESSON section indexes a plan covers: "sections" (a whole-chapter plan) or ["section"]."""
    v = P.get('sections')
    return list(v) if isinstance(v, list) and v else [P.get('section')]

def is_check(s): return bool(s.get('q'))
def is_teaching(s): return not s.get('q') and not s.get('finish') and not s.get('hero') and not re.match(r'^qs\d+$', str(s.get('after') or ''))
def is_drill(s): return str(s.get('t') or '').startswith('Practice')

def load_plans(course):
    cdir = os.path.join(R, 'courses', course)
    C = json.load(open(os.path.join(cdir, 'course.json'), encoding='utf-8'))
    plans = {}
    for ch in C['chapters']:
        ps = []
        for p in sorted(glob.glob(os.path.join(cdir, ch, 'plan', '*.plan.json'))):
            try: P = json.load(open(p, encoding='utf-8'))
            except Exception as e: raise ValueError(f'{os.path.relpath(p, R)}: not valid JSON ({e})')
            P['_file'] = os.path.relpath(p, R).replace('\\', '/'); ps.append(P)
        plans[ch] = sorted(ps, key=lambda P: min(secs(P)) if secs(P)[0] is not None else 0)
    return C, plans

def validate_plan(P, ch):
    e = []
    f = P.get('_file', '?')
    if not (isinstance(P.get('section'), int) or (isinstance(P.get('sections'), list) and P['sections'] and all(isinstance(x, int) for x in P['sections']))):
        e.append(f'{f}: needs "section" (an integer) or "sections" (a list of integers)')
    for k, t in (('module', str), ('chain', list), ('concepts', list), ('pageMap', list), ('assessment', list)):
        if k not in P: e.append(f'{f}: needs "{k}"')
        elif not isinstance(P[k], t): e.append(f'{f}: "{k}" must be a {t.__name__}')
    if P.get('method', 'v1') not in ('v1', 'v2'): e.append(f'{f}: "method" must be "v1" or "v2"')
    src = P.get('source') or {}
    if not isinstance(src.get('pages'), int) or src.get('pages', 0) < 1: e.append(f'{f}: "source.pages" must be the number of pages of the professor\'s file')
    for c in P.get('concepts', []):
        if not isinstance(c, dict) or not re.match(r'^[a-z0-9-]+$', str(c.get('id', ''))): e.append(f'{f}: concept ids must be lowercase letters, digits and hyphens: {c}')
    for m in P.get('pageMap', []):
        if not isinstance(m.get('pages'), list) or not m['pages']: e.append(f'{f}: every pageMap entry needs "pages": [...]')
        if not m.get('slides') and not m.get('cut'): e.append(f'{f}: pageMap entry {m.get("pages")} needs "slides" or "cut" (a reason)')
    return e

def qualify(cid, ch): return cid if ':' in cid else f'{ch}:{cid}'

def run(course, D=None, ids=None):
    """D, ids: export_md.load_source output (loaded here when not given)."""
    if D is None or ids is None:
        import export_md
        _, _, D, ids, _ = export_md.load_source(course)
    C, plans = load_plans(course)
    errors, warns, modules, links = [], [], {}, {}
    taught = {}          # qualified concept id -> (chapter, slide index) of the first slide that teaches it
    concept_ch = {}      # qualified concept id -> plan file
    def out(v2, msg): (errors if v2 else warns).append(msg)

    for ch in C['chapters']:
        S = D[ch]['S']; sid = ids[ch]; NOTES = D[ch].get('NOTES') or {}
        planned_secs = {x for P in plans[ch] for x in secs(P)}
        # T4 and T7 on every chapter (warnings); counted per chapter so the build output stays short
        point_hits, widget_hits = [], []
        for k, s in enumerate(S):
            txt = ' '.join(plain(strip_flags(s.get(f))) for f in TEXT_FIELDS if isinstance(s.get(f), str))
            txt += ' ' + ' '.join(plain(o) for o in (s.get('o') or []) if isinstance(o, str))
            for st in s.get('steps') or []:
                if isinstance(st, dict) and isinstance(st.get('why'), str): txt += ' ' + plain(st['why'])
            for m in POINT_RE.finditer(txt):
                a = max(0, m.start() - 50); point_hits.append((k, txt[a:m.end() + 40].strip()))
            note = NOTES.get(s.get('after') or '')
            if is_teaching(s) and isinstance(note, str):
                full = slide_text(s)
                hidden = sorted({n for n in NUM_RE.findall(note) if len(n.replace(',', '')) >= 2 and n not in full})
                if hidden: widget_hits.append((k, hidden[:8]))
        for P in plans[ch]:
            P['_point'] = [(k, t) for k, t in point_hits if S[k].get('s') in secs(P)]
            P['_widget'] = [(k, h) for k, h in widget_hits if S[k].get('s') in secs(P)]
        unplanned_point = [(k, t) for k, t in point_hits if S[k].get('s') not in planned_secs]
        unplanned_widget = [(k, h) for k, h in widget_hits if S[k].get('s') not in planned_secs]
        if unplanned_point:
            warns.append(f'{ch}: T4 {len(unplanned_point)} place(s) explain by pointing at "the slide" (no plan yet), e.g. slide {sid[unplanned_point[0][0]]}: "...{unplanned_point[0][1]}..."')
        if unplanned_widget:
            warns.append(f'{ch}: T7 {len(unplanned_widget)} teaching slide(s) have numbers only in the widget note (no plan yet), e.g. {sid[unplanned_widget[0][0]]}: {", ".join(unplanned_widget[0][1][:4])}')

        for P in plans[ch]:
            v2 = P.get('method') == 'v2'
            name = f"{ch} {P.get('module')}"
            ve = validate_plan(P, ch)
            if ve: errors.extend(ve); continue
            sec = secs(P); sec = sec[0] if len(sec) == 1 else sec
            mod = [k for k, s in enumerate(S) if s.get('s') in secs(P)]
            if not mod: errors.append(f'{P["_file"]}: section {sec} has no slides'); continue
            byid = {sid[k]: k for k in mod}
            info = P.get('slideInfo') or {}
            for x in info:
                if x not in byid: out(v2, f'{name}: slideInfo names slide "{x}", which is not in section {sec}')
            def F(k, f):
                v = S[k].get(f)
                return v if v not in (None, '', []) else (info.get(sid[k]) or {}).get(f)
            cons = {qualify(c['id'], ch): c for c in P['concepts']}
            for q in cons: concept_ch[q] = P['_file']
            # pages per slide: slide field, then slideInfo, then the plan's pageMap
            pages_of = {k: list(F(k, 'pages') or []) for k in mod}
            pm_slides = {}
            for m in P['pageMap']:
                for x in m.get('slides') or []:
                    if x not in byid: out(v2, f'{name}: pageMap pages {m["pages"]} name slide "{x}", which is not in section {sec}'); continue
                    pm_slides.setdefault(byid[x], set()).update(m['pages'])
            for k, pg in pm_slides.items():
                if not pages_of[k]: pages_of[k] = sorted(pg)
                elif set(pages_of[k]) != pg: out(v2, f'{name}: slide {sid[k]} says pages {pages_of[k]} but the pageMap gives {sorted(pg)}')
            # T1 coverage
            covered = set()
            for m in P['pageMap']: covered.update(m['pages'])
            missing = [p for p in range(1, P['source']['pages'] + 1) if p not in covered]
            if missing: out(v2, f'{name}: T1 professor page(s) {missing} are taught on no slide and not cut with a reason')
            # T2 extras
            extras = [sid[k] for k in mod if is_teaching(S[k]) and not pages_of[k] and not F(k, 'extraWhy')]
            if extras: out(v2, f'{name}: T2 {len(extras)} slide(s) carry no professor page and give no extraWhy: {", ".join(extras)}')
            # T3 order
            reorder = {p for m in P['pageMap'] if m.get('reorder') for p in m['pages']}
            last, bad = 0, []
            for k in mod:
                pg = [p for p in pages_of[k] if p not in reorder]
                if not pg: continue
                if min(pg) < last: bad.append(f'{sid[k]} (page {min(pg)} after page {last})')
                last = max(last, max(pg))
            if bad: out(v2, f'{name}: T3 {len(bad)} slide(s) take pages out of the professor\'s order without a reason: {"; ".join(bad[:6])}')
            # T4, T7 for this module
            if P['_point']:
                out(v2, f'{name}: T4 {len(P["_point"])} place(s) explain by pointing at "the slide": ' + ' | '.join(f'{sid[k]}: "...{t}..."' for k, t in P['_point'][:5]))
            if P['_widget']:
                warns.append(f'{name}: T7 {len(P["_widget"])} teaching slide(s) state numbers only in the widget note: ' + '; '.join(f'{sid[k]} ({", ".join(h[:5])})' for k, h in P['_widget'][:6]))
            # T5 prerequisites (course order; earlier chapters and modules count)
            later_teach = {}
            for k in mod:
                for c in F(k, 'uses') or []:
                    q = qualify(c, ch)
                    if q not in taught and q not in later_teach:
                        out(v2, f'{name}: T5 slide {sid[k]} uses "{q}" before any slide teaches it')
                for c in F(k, 'teaches') or []:
                    q = qualify(c, ch)
                    if q not in cons and q not in concept_ch: out(v2, f'{name}: slide {sid[k]} teaches "{q}", which is not in the plan\'s concepts')
                    taught.setdefault(q, (ch, k))
            for q, c in cons.items():
                for n in c.get('needs') or []:
                    if qualify(n, ch) not in taught and qualify(n, ch) not in cons and qualify(n, ch) not in concept_ch:
                        out(v2, f'{name}: concept {q} needs "{qualify(n, ch)}", which no plan defines')
            untaught = [q for q in cons if q not in taught]
            if untaught: out(v2, f'{name}: {len(untaught)} concept(s) in the plan are taught on no slide: {", ".join(untaught)}')
            # T6 exam items
            qb_ids = [q['id'] for q in D[ch]['QB'] if q.get('sec') in secs(P)]
            mapped = {}
            for a in P['assessment']:
                mapped[str(a.get('item', ''))] = a
                for n in a.get('needs') or []:
                    if qualify(n, ch) not in taught: out(v2, f'{name}: T6 item {a.get("item")} needs "{qualify(n, ch)}", which no slide teaches')
                for x in a.get('taughtOn') or []:
                    if x not in byid: out(v2, f'{name}: T6 item {a.get("item")} says it is taught on "{x}", which is not in section {sec}')
            unmapped = [q for q in qb_ids if f'QB:{q}' not in mapped]
            if unmapped: out(v2, f'{name}: T6 {len(unmapped)} book question(s) of this section have no assessment entry: {", ".join(unmapped)}')
            # links shown to the student (opt-in: "links": true)
            if P.get('links'):
                first_teacher = {q: k for q, (c2, k) in taught.items() if c2 == ch}
                for k in mod:
                    on = [first_teacher[qualify(c, ch)] for c in (F(k, 'uses') or []) if qualify(c, ch) in first_teacher and first_teacher[qualify(c, ch)] < k]
                    later = []
                    for c in F(k, 'teaches') or []:
                        for u in (cons.get(qualify(c, ch)) or {}).get('usedLater') or []:
                            later.append(u if ':' in u else f'{ch}:{u}')
                    if on or later:
                        links[f'{ch}:{sid[k]}'] = {'on': sorted({f'{ch}:{sid[j]}' for j in on}), 'later': sorted(set(later))}
            modules[name] = {'plan': P['_file'], 'method': P.get('method', 'v1'), 'slides': len(mod), 'pages': P['source']['pages'],
                             'teaching': sum(1 for k in mod if is_teaching(S[k]) and not is_drill(S[k])), 'checks': sum(1 for k in mod if is_check(S[k])),
                             'drills': sum(1 for k in mod if is_drill(S[k])), 'extras_without_reason': len(extras), 'out_of_order': len(bad),
                             'pointing': len(P['_point']), 'widget_only_numbers': len(P['_widget']), 'unmapped_items': len(unmapped)}
    # used-later targets may name concepts: resolve to the first slide that teaches them
    for g, L in links.items():
        res = []
        for u in L['later']:
            if u in taught: c2, k = taught[u]; res.append(f'{c2}:{ids[c2][k]}')
            elif re.match(r'^[a-z0-9]+:[a-z0-9-]+$', u) and u.split(':')[1] in ids.get(u.split(':')[0], []): res.append(u)
        L['later'] = sorted(set(res) - {g})
    return {'errors': errors, 'warnings': warns, 'modules': modules, 'links': {g: L for g, L in links.items() if L['on'] or L['later']}}
