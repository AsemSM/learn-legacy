"""Markdown export (tools/export_md.py) keeps the text intact.
usage: python -P tests/test_export.py [course]       (default ics343; exports to a temp folder, never to 08-publish)
Must print  FAILED [].
Checks: literal comparisons in tutor notes and op docs (L<=r, 2^r < m + r + 1, n>1) survive, which the old
<[^>]*> stripping ate; superscripts with an operator keep brackets (r−1, −2G) and single tokens stay bare (x^6, 10^−12);
every slide id is written once; the counts in the header and per chapter match the loaded course; one file per chapter."""
import os, sys, re, tempfile
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import export_md as E

failed = []
def check(name, cond, extra=''):
    print(('ok   ' if cond else 'FAIL ') + name + (f'  ({extra})' if extra and not cond else ''))
    if not cond: failed.append(name)

# unit cases
check('sup r−1 keeps brackets', E.md_inline('1 − (½)<sup>r−1</sup>') == '1 − (½)^(r−1)', E.md_inline('1 − (½)<sup>r−1</sup>'))
check('sup −2G keeps brackets', E.md_inline('e<sup>−2G</sup>') == 'e^(−2G)', E.md_inline('e<sup>−2G</sup>'))
check('sup single token bare', E.md_inline('x<sup>6</sup> + x<sup>K</sup>') == 'x^6 + x^K')
check('sup negative number bare', E.md_inline('10<sup>−12</sup>') == '10^−12')
check('plainx keeps L<=r ... L>r+1', E.plainx('burst: L<=r all, L=r+1 prob 1-(1/2)^(r-1), L>r+1 prob 1-(1/2)^r.') == 'burst: L<=r all, L=r+1 prob 1-(1/2)^(r-1), L>r+1 prob 1-(1/2)^r.')
check('plainx keeps 2^r < m + r + 1 -> 3', '2^r < m + r + 1. Smallest r: m=1 -> 2' in E.plainx('when 2^r < m + r + 1. Smallest r: m=1 -> 2'))
check('plainx still strips real tags', E.plainx('<p>a <b>b</b> <sup>2</sup><br/>c</p>') == 'a b 2 c')

# the real course
course = sys.argv[1] if len(sys.argv) > 1 else 'ics343'
out = tempfile.mkdtemp(prefix='export-test-')
files, decks, ids, note = E.build_all(course, None, out)
check('source loaded (not the published fallback)', not note, note)
full = files[f'{course}-course.md']
C, cfgs, D, ids2, frm = E.load_source(course)
chs = C['chapters']
check('one file per chapter', all(f'{course}-{c}.md' in files for c in chs))

CMP = re.compile(r'\S*(?:<=|>=|(?<![-=])>(?!\s*$)|<)\S*')
for c in chs:
    text = files[f'{course}-{c}.md']
    srcs = list((D[c].get('NOTES') or {}).values()) + list((D[c].get('OPDOC') or {}).values())
    for op in (D[c].get('OPS') or {}).values():
        if isinstance(op, dict) and isinstance(op.get('doc'), str): srcs.append(op['doc'])
    lost = []
    for s in srcs:
        if not isinstance(s, str): continue
        body = E.TAG.sub(' ', s)
        for m in re.finditer(r'[^\s<>]{0,12}(<=|>=|<|>)[^\s<>]{0,12}', body):
            tok = m.group(0)
            if tok in ('->', '<-') or tok.endswith('->'): continue
            if tok not in text and tok.replace('&lt;', '<').replace('&gt;', '>') not in text: lost.append(tok)
    check(f'{c}: every < and > in notes and op docs survives', not lost, ', '.join(sorted(set(lost))[:8]))
    # the typeset minus (U+2212) only reaches the export from <sup> in slide text; plain-ASCII notes such as 2^K-1 are the authors' own
    bad = [b for b in re.findall(r'\^[\w]*−[\w]+', text) if not re.fullmatch(r'\^−\d+', b)]
    check(f'{c}: no bare exponent with an operator', not bad, ', '.join(sorted(set(bad))[:8]))

idl = re.findall(r'id `([a-z0-9]+:[^`]+)`', full)
check('every slide id written once', len(idl) == len(set(idl)), str([i for i in set(idl) if idl.count(i) > 1][:5]))
nsl = sum(len(decks[c]) for c in chs); nq = sum(1 for c in chs for s in decks[c] if s.get('q')); nb = sum(len(D[c]['QB']) for c in chs)
check('slide ids match the deck', len(idl) == nsl, f'{len(idl)} ids, {nsl} slides')
m = re.search(r'(\d+) chapters, (\d+) slides, (\d+) quick checks, (\d+) book questions', full)
check('header counts match the course', m and [int(x) for x in m.groups()] == [len(chs), nsl, nq, nb], m.group(0) if m else 'no header')
for c in chs:
    one = files[f'{course}-{c}.md']
    qn = len(re.findall(r'^\*Chapter \d+, slide \d+ of \d+ · quick check', one, re.M))
    check(f'{c}: quick checks in the file match the deck', qn == sum(1 for s in decks[c] if s.get('q')), f'{qn}')
    bq = len(re.findall(r'^##### ', one, re.M))
    check(f'{c}: book questions in the file match', bq == len(D[c]['QB']), f'{bq} vs {len(D[c]["QB"])}')
check('no em dash in the export', '—' not in full)
print('FAILED', failed)
sys.exit(1 if failed else 0)
