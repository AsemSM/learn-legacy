"""Teaching checks T1 to T7 (tools/teaching.py) on a course, plus self-tests of the checker.

usage: python -P tests/test_teaching.py [course] [--only ch3]
Prints every warning and error, a per-module summary, then 'TEACHING <n errors>' and 'ERRORS [...]'.
Errors come only from modules whose plan says "method": "v2" (and from invalid plan files); everything else is a warning.
"""
import os, sys, json, copy
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'tools'))
import teaching, export_md

def selftest(D, ids):
    """Mutations on a copy of the loaded course must trip the right checks (so a silent checker cannot pass)."""
    bad = []
    C, plans = teaching.load_plans('ics343')
    if not plans.get('ch3'): return ['selftest: ch3 has no plan to test with']
    orig_load = teaching.load_plans
    def with_plan(P):
        def lp(course):
            c, p = orig_load(course); p = dict(p); p['ch3'] = [P]; return c, p
        return lp
    base = copy.deepcopy(plans['ch3'][0]); base['method'] = 'v2'
    cases = []
    P = copy.deepcopy(base); P['pageMap'] = [m for m in P['pageMap'] if 20 not in m['pages']]; cases.append(('T1', P, D))
    P = copy.deepcopy(base); P['slideInfo']['one-bit-or-a-burst']['uses'] = ['crc-encode']; cases.append(('T5', P, D))
    P = copy.deepcopy(base); P['assessment'] = P['assessment'][1:]; cases.append(('T6', P, D))
    D2 = copy.deepcopy(D); k = ids['ch3'].index('one-bit-or-a-burst'); D2['ch3']['S'][k]['idea'] = '<p>As the slide shows, bits flip.</p>'
    cases.append(('T4', copy.deepcopy(base), D2))
    for tag, P, DD in cases:
        teaching.load_plans = with_plan(P)
        try: res = teaching.run('ics343', DD, ids)
        finally: teaching.load_plans = orig_load
        if not any(f' {tag} ' in e for e in res['errors']): bad.append(f'selftest: a {tag} problem in a v2 plan did not raise an error')
    res = teaching.run('ics343', D, ids)
    if res['errors']: bad.append('selftest: the v1 baseline plan must give warnings only, got errors')
    return bad

def main():
    a = sys.argv[1:]; course = 'ics343'; only = None
    if a and not a[0].startswith('-'): course = a.pop(0)
    if '--only' in a: only = a[a.index('--only') + 1]
    _, _, D, ids, _ = export_md.load_source(course)
    res = teaching.run(course, D, ids)
    for w in res['warnings']:
        if not only or w.startswith(only): print('warning:', w)
    for e in res['errors']: print('ERROR:', e)
    for m, v in res['modules'].items(): print('module', m, json.dumps(v))
    print('links', len(res['links']))
    errs = list(res['errors'])
    if course == 'ics343': errs += selftest(D, ids)
    print('TEACHING', len(res['errors']))
    print('ERRORS', errs)
    sys.exit(1 if errs else 0)

if __name__ == '__main__': main()
