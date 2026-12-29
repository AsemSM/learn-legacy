"""Content lint: runs tools/lint_content.py on the course and proves each check fires on bad input.
usage: python -P tests/test_content_lint.py [course]      (default ics343)
Must print  FAILED []  and  LINT 0 finding(s).
Part 1, unit cases on small fake chapters: exam claim with and without a valid examSrc, em dash, errata both ways,
every FACTS.md row fires on a sentence that breaks it (and a require row passes when its extra words are there),
srcQuote missing, wrong and right (against the real Ch4 PDF page 15).
Part 2, the real course: lint_content must report nothing."""
import os, sys, re
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import lint_content as L

failed = []
def check(name, cond):
    print(('ok   ' if cond else 'FAIL ') + name)
    if not cond: failed.append(name)

def run(S=None, QB=None, chid='ch9'):
    C = {'chapters': [chid]}
    D = {chid: {'S': S or [], 'QB': QB or []}}
    return L.lint_loaded(C, D, {chid: [f's{i}' for i in range(len(S or []))]})
def kinds(res): return [c for c, w, m in res]

# exam claims
check('exam claim is caught', 'exam' in kinds(run([{'idea': '<p>Exams love this table.</p>'}])))
check('quiz claim is caught', 'exam' in kinds(run(QB=[{'id': 'P9-1', 'note': 'If the quiz asks this'}])))
check('"example" is not an exam claim', 'exam' not in kinds(run([{'idea': '<p>For example, an exemplary case.</p>'}])))
check('exam claim in an option is ignored', 'exam' not in kinds(run([{'q': 'x', 'o': ['on the exam', 'b']}])))
check('examSrc naming a missing file is caught', 'exam' in kinds(run([{'idea': 'exams ask this', 'examSrc': 'no-such-exam.pdf'}])))
real = next((os.path.join(d, f)[len(L.FILES) + 1:] for d, _, fs in os.walk(L.FILES) for f in fs if f.endswith('.pdf')), None)
check('examSrc naming a real file allows the claim', real and 'exam' not in kinds(run([{'idea': 'exams ask this', 'examSrc': real}])))

# em dash
check('em dash is caught', 'emdash' in kinds(run([{'key': 'a — b'}])))
check('em dash in an option is caught too', 'emdash' in kinds(run([{'o': ['a — b']}])))

# errata both ways (real ERRATA.md rows name ch3/ch4/ch6, so a fake chapter has none)
res = run([{'idea': '<p class="muted">The slide says something wrong here.</p>'}])
check('muted flag with no ERRATA row is caught', any(c == 'errata' and 'no ERRATA row' in m for c, w, m in res))
check('ordinary muted text is not a flag', 'errata' not in kinds(run([{'idea': '<p class="muted">Tap Tutor at the top.</p>'}])))
C = {'chapters': ['ch4']}; D = {'ch4': {'S': [{'idea': 'nothing'}], 'QB': []}}
res = L.lint_loaded(C, D, {'ch4': ['a']})
check('ERRATA row with no flag in the chapter is caught', sum(1 for c, w, m in res if c == 'errata' and 'has no flag' in m) >= 3)

# facts: every row fires on its bad example
BAD = {'frame-max': 'The maximum frame is 1500 bytes.', 'frame-max-mix': 'a minimum of 64 bytes and a maximum of 1500 bytes of data',
       'frame-min-data': 'The minimum frame is 46 bytes.', 'switch-no-collisions': 'A switch gives each station no collisions.',
       'no-csma-cd': 'A switch means no need for CSMA/CD.', 'aloha-peaks': 'Slotted ALOHA peaks at 18.4%.',
       'ieee-8021': '802.1d defines VLAN tagging.', 'ethernet-errors': 'Ethernet resends bad frames.',
       'hdlc-codes': 'RNR is <b>01</b>.', 'min-frame-rule': 'CSMA/CD needs Tfr >= Tp to work.'}
rows = [r.strip('|').split('|')[0].strip() for r in L.md_rows(os.path.join(R, 'design', 'sources', 'FACTS.md'))]
check('every FACTS.md row has a bad example here', set(rows) == set(BAD))
for fid, txt in BAD.items():
    res = run([{'idea': f'<p>{txt}</p>'}])
    check(f'fact {fid} fires', any(c == 'facts' and m.startswith(fid) for c, w, m in res))
check('require row passes with its extra words', 'facts' not in kinds(run([{'idea': '<p>On full-duplex links a switch has no collisions.</p>'}])))
check('facts ignore why-not lines', 'facts' not in kinds(run([{'q': 'x', 'whyNot': {'1': 'Ethernet resends nothing; that option says Ethernet resends.'}}])))
check('correct numbers pass', 'facts' not in kinds(run([{'idea': '<p>The frame is 64 to 1518 bytes, 46 to 1500 bytes of data. RR 00, RNR 10, REJ 01, SREJ 11.</p>'}])))

# srcQuote
src = 'Book, P4-4; see Ch4 slides (261-Ch04-LANs.pdf), slide 15, the same calculation'
check('same example without srcQuote is caught', 'srcquote' in kinds(run(QB=[{'id': 'P9-2', 'src': src}])))
check('wrong srcQuote is caught', 'srcquote' in kinds(run(QB=[{'id': 'P9-3', 'src': src, 'srcQuote': 'four switches in a ring'}])))
check('right srcQuote passes', 'srcquote' not in kinds(run(QB=[{'id': 'P9-4', 'src': src, 'srcQuote': 'the length of the medium is 2500 m'}])))
check('cited_pages reads "slides 25 and 26"', L.cited_pages('x (Chapter6_Devices_VLANs.pdf), slides 25 and 26') == [('Chapter6_Devices_VLANs.pdf', 25), ('Chapter6_Devices_VLANs.pdf', 26)])

# the real course
course = sys.argv[1] if len(sys.argv) > 1 else 'ics343'
res = L.lint(course)
for c, w, m in res: print(f'  {c:9} {w:40} {m}')
print('FAILED', failed)
print(f'LINT {len(res)} finding(s)')
sys.exit(1 if failed or res else 0)
