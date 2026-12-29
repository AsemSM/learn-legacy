"""Runs test_qb.py and test_tutor2.py on the combined course (kept so the old command still works).
usage: python -P tests/run_legacy_on_course.py [qb] [tutor2]     (default: both; build first with tools/build.py ics343)
Since 2026-12-13 (Phase 4) both tests target _build/ics343/index.html themselves, so this only runs them in turn; it no
longer patches their source. test_qb must print  NOT OK {}  and both must print  ERRORS []."""
import os, sys, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
which = sys.argv[1:] or ['qb', 'tutor2']
code = 0
for name in ('qb', 'tutor2'):
    if name not in which: continue
    print(f'===== test_{name}.py on the combined course =====', flush=True)
    code |= subprocess.call([sys.executable, '-P', os.path.join(R, 'tests', f'test_{name}.py')])
sys.exit(code)
