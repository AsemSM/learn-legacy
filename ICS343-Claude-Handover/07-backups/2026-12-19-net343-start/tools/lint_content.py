"""Content lint for a course: checks the teaching text, not the code. Read only.

usage: python -P tools/lint_content.py ics343 [--json]
Loads every chapter the way tools/export_md.py does (node, read only) and checks:
  exam      a claim about exams, quizzes or midterms in any slide or book-question text, unless that item has
            examSrc naming a file that exists in 01-course-files (the course files hold no exams, so none is allowed today)
  emdash    an em dash in any text (the course writes none)
  errata    design/sources/ERRATA.md both ways: every row's "Flag starts with" text appears in that chapter, and every
            muted flag (<p class="muted"> starting "The slide", "Your slide", "The slides", "Two oddities",
            "The textbook figure" or "The solutions") matches a row
  facts     design/sources/FACTS.md: forbid / require patterns over teaching text (never options or why-not lines)
  srcquote  a src that says "same example / calculation / figure / network" needs srcQuote, and the quote must be on
            the cited PDF page (01-course-files/chapter-slides, text via pypdfium2)
Exit 1 if anything is found. Prints one line per finding: check, chapter, item id, detail.
Hook for the build (optional): in tools/build.py --check, run  subprocess.call([sys.executable, '-P', 'tools/lint_content.py', course])
"""
import sys, os, re, json, html

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))       # 04-source
ROOT = os.path.dirname(R)
FILES = os.path.join(ROOT, '01-course-files')
SLIDES = os.path.join(FILES, 'chapter-slides')
sys.path.insert(0, os.path.join(R, 'tools'))

EXAM = re.compile(r'\b(exams?|quiz(zes)?|midterms?|final exams?)\b', re.I)
FLAG_PREFIX = ('The slide', 'Your slide', 'The slides', 'Two oddities', 'The textbook figure', 'The solutions')
MUTED = re.compile(r'<p class="muted"[^>]*>(.*?)</p>', re.S)
SAME = re.compile(r'\bsame (example|calculation|figure|network)\b', re.I)
SKIP_TEACH = {'o', 'whyNot', 'opts', 'options', 'orig', 'src', 'srcQuote', 'examSrc', 'id', 'kind', 'form', 'ansFrom', 'answers', 'a', 'sel'}
TEXT_ALL_SKIP = {'srcQuote', 'examSrc'}

def plain(h):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'</?[A-Za-z][^<>]*>', '', str(h)))).strip()

def strings(v, skip, key=None):
    """(key, string) for every string inside v, skipping keys in skip."""
    if key in skip: return
    if isinstance(v, str): yield key, v
    elif isinstance(v, dict):
        for k, x in v.items(): yield from strings(x, skip, k)
    elif isinstance(v, list):
        for x in v: yield from strings(x, skip, key)

def item_id(chid, x, i, ids):
    if 'id' in x and isinstance(x['id'], str): return f'{chid}:{x["id"]}'
    if ids and i < len(ids): return f'{chid}:{ids[i]}'
    return f'{chid}:slide{i + 1}'

def md_rows(path):
    rows = []
    for line in open(path, encoding='utf-8'):
        if line.startswith('|') and not re.match(r'^\|\s*-', line) and not re.match(r'^\|\s*(Chapter|Id)\s*\|', line): rows.append(line.rstrip('\n'))
    return rows

_pdf = {}
def pdf_page(name, page):
    key = (name, page)
    if key not in _pdf:
        import pypdfium2 as pdfium
        doc = pdfium.PdfDocument(os.path.join(SLIDES, name))
        _pdf[key] = re.sub(r'\s+', ' ', doc[page - 1].get_textpage().get_text_range()) if 0 < page <= len(doc) else ''
    return _pdf[key]

def cited_pages(src):
    """[(pdf, page)] for every "(<file>.pdf), slide N" / "slides N and M" / "slides N to M" in a src."""
    out = []
    for m in re.finditer(r'\(([^()]+\.pdf)\),\s*slides?\s+([\d ,and to]+)', src):
        nums = [int(n) for n in re.findall(r'\d+', m.group(2))]
        if ' to ' in m.group(2) and len(nums) == 2: nums = list(range(nums[0], nums[1] + 1))
        out += [(m.group(1), n) for n in nums]
    return out

def load(course):
    import export_md as E
    C, cfgs, D, ids, frm = E.load_source(course)
    return C, D, ids

def lint(course): return lint_loaded(*load(course))

def lint_loaded(C, D, ids, errata_path=None, facts_path=None):
    """C: {'chapters': [...]}; D[chid]: {'S': [...], 'QB': [...], 'NOTES'?, 'OPDOC'?, 'LESSON'?}; ids: {chid: [slide ids]}."""
    out = []
    def add(check, where, msg): out.append((check, where, msg))
    errata = md_rows(errata_path or os.path.join(R, 'design', 'sources', 'ERRATA.md'))
    erows = []
    for r in errata:
        c = [x.strip() for x in r.strip('|').split('|')]
        if len(c) >= 6: erows.append({'ch': c[0], 'pdf': c[1], 'page': c[2], 'flag': html.unescape(c[5])})
    frows = []
    for r in md_rows(facts_path or os.path.join(R, 'design', 'sources', 'FACTS.md')):
        kind = re.search(r'\|\s*(forbid|require)\s*\|', r)
        pats = re.findall(r'`([^`]*)`', r)
        if kind and pats: frows.append({'id': r.strip('|').split('|')[0].strip(), 'kind': kind.group(1), 'pat': re.compile(pats[0], re.I),
                                       'need': re.compile(pats[1], re.I) if len(pats) > 1 else None})
    for e in erows:
        if not os.path.exists(os.path.join(SLIDES, e['pdf'])): add('errata', e['ch'], f'ERRATA row names a missing PDF: {e["pdf"]}')
    for chid in C['chapters']:
        S, QB = D[chid]['S'], D[chid]['QB']
        items = [(item_id(chid, x, i, ids.get(chid) if isinstance(ids, dict) else None), x) for i, x in enumerate(S)] + [(f'{chid}:{q.get("id")}', q) for q in QB]
        alltext = []
        for where, x in items:
            es = x.get('examSrc')
            es_ok = bool(es) and os.path.exists(os.path.join(FILES, es))
            if es and not es_ok: add('exam', where, f'examSrc names a file that is not in 01-course-files: {es}')
            for k, s in strings(x, TEXT_ALL_SKIP):
                p = plain(s); alltext.append(p)
                if '—' in s: add('emdash', where, f'em dash in {k}: ' + p[max(0, p.find('—') - 40):p.find('—') + 40])
            for k, s in strings(x, SKIP_TEACH):
                p = plain(s)
                m = EXAM.search(p)
                if m and not es_ok: add('exam', where, f'{k}: "...{p[max(0, m.start() - 50):m.end() + 50]}..." (no examSrc)')
                for f in frows:
                    hit = f['pat'].search(p)
                    if not hit: continue
                    if f['kind'] == 'forbid' or (f['need'] and not f['need'].search(p)):
                        add('facts', where, f'{f["id"]} in {k}: "...{p[max(0, hit.start() - 40):hit.end() + 40]}..."')
                for m2 in MUTED.finditer(s):
                    t = plain(m2.group(1))
                    if t.startswith(FLAG_PREFIX) and not any(r['ch'] == chid and t.startswith(r['flag']) for r in erows):
                        add('errata', where, f'muted flag with no ERRATA row: "{t[:90]}"')
            src = x.get('src') or ''
            if SAME.search(src):
                q = x.get('srcQuote')
                if not q: add('srcquote', where, f'src says "{SAME.search(src).group(0)}" but there is no srcQuote')
                else:
                    pages = cited_pages(src)
                    if not pages: add('srcquote', where, 'srcQuote given but the src names no PDF page')
                    elif not any(re.sub(r'\s+', ' ', q).lower() in pdf_page(pdf, pg).lower() for pdf, pg in pages):
                        add('srcquote', where, f'srcQuote "{q}" is not on {pages}')
        for k, v in (('NOTES', D[chid].get('NOTES')), ('OPDOC', D[chid].get('OPDOC')), ('LESSON', D[chid].get('LESSON'))):
            for kk, s in strings(v or {}, set()):
                if '—' in s: add('emdash', f'{chid}:{k}', plain(s)[:80])
        blob = '\n'.join(alltext)
        for r in erows:
            if r['ch'] == chid and r['flag'] not in blob: add('errata', chid, f'ERRATA row has no flag in the content: "{r["flag"]}"')
    return out

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(2)
    res = lint(a[0])
    if '--json' in a: print(json.dumps(res, ensure_ascii=False, indent=1))
    else:
        for c, w, m in res: print(f'{c:9} {w:45} {m}')
        print(f'LINT {len(res)} finding(s)')
    sys.exit(1 if res else 0)
