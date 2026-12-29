"""Runs the per-deck tests test_qb.py and test_tutor2.py, unedited, against the combined course file.
usage: python -P tests/run_legacy_on_course.py [qb] [tutor2]     (default: both; build first with tools/build.py ics343)
It reads each test's source and swaps only the list of decks for _build/ics343/index.html, then runs it.
test_tutor2's mock calls the first calc op it is given; the combined calc tool takes 'help'.
Practice opens on the chapter being read (chapter chips, Phase 2). These single-deck tests expect every section on Practice
home, so after the first Practice tap they press the "All" chapter chip (the choice is saved, so it holds for the rest).
test_tutor2 visits the Ch4 question from Chapter 3, so it presses All there too."""
import os, sys, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = '/' + os.path.join(R, '_build', 'ics343', 'index.html').replace('\\', '/')
which = sys.argv[1:] or ['qb', 'tutor2']

def run(name, src):
    print(f'===== {name} on the combined course =====', flush=True)
    g = {'__file__': os.path.join(R, 'tests', name), '__name__': '__main__'}
    old = sys.argv; sys.argv = [name]
    try: exec(compile(src, name, 'exec'), g)
    finally: sys.argv = old

if 'qb' in which:
    src = open(os.path.join(R, 'tests', 'test_qb.py'), encoding='utf-8').read()
    a = "deck={'ch4':_B+'/ics343-ch4-lans.html','ch6':_B+'/ics343-ch6-devices-vlans.html'}"
    assert a in src, 'test_qb.py changed: deck line not found'
    b = "  pg.click('#qbBtn');want('home')\n  secs="
    assert b in src, 'test_qb.py changed: first Practice tap not found'
    src = src.replace(b, "  pg.click('#qbBtn');want('home');pg.click('.qp-chs [data-chs=\"all\"]');pg.wait_for_timeout(100)\n  secs=")
    run('test_qb.py', src.replace(a, "deck={'ics343':%r}" % PATH))
if 'tutor2' in which:
    src = open(os.path.join(R, 'tests', 'test_tutor2.py'), encoding='utf-8').read()
    a = "[('ch4',_B+'/ics343-ch4-lans.html','{mac:1}','\"P4-3\"'),('ch6',_B+'/ics343-ch6-devices-vlans.html','{learn:1}','\"P6-6\"')]"
    assert a in src, 'test_tutor2.py changed: deck list not found'
    b = "pg.click('#qbBtn');pg.wait_for_timeout(150);pg.click('#qbBtn');pg.wait_for_timeout(150)"
    assert b in src, 'test_tutor2.py changed: Practice taps not found'
    src = src.replace(b, b + ";pg.click('.qp-chs [data-chs=\"all\"]');pg.wait_for_timeout(100)")
    run('test_tutor2.py', src.replace(a, "[('ics343',%r,'{help:1}','\"P4-3\"')]" % PATH))
