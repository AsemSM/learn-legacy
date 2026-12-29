"""Scaffold a new system (subject plug-in) folder, matching the systems contract in docs/PLATFORM-PLAN.md.

usage: python tools/new_system.py <system-id> [--title "Live SQL table (databases)"]
  system id: lowercase words joined by hyphens, <domain>-<name>, like net-stp or db-table
  run from 04-source/ (any folder works; paths are taken from this file's location)

Creates systems/<system-id>/ with:
  system.json   {"id", "title", "files": ["main.js"], "registers": {"kinds": []}}
  main.js       the system code template: set API={...} for chapters (use('<id>')), and a commented K.kind example
It refuses to run if the folder already exists. It does not add the system to any course: list it in course.json
"systems" (or pass --systems to tools/new_course.py). Rule of two: promote code to a system only when a second chapter
needs it (docs/BRIEF-NEW-COURSE.md section 3).
"""
import sys, os, re, json, argparse

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # 04-source
SYS_RE = re.compile(r'^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$')

def fail(msg):
    print('new_system: ' + msg); sys.exit(1)

MAIN = """/* {sid}: {title}. Packed by tools/build.py inside U1.system('{sid}', meta, function(K){{ ... }}) before the chapters
   of every course that lists '{sid}' in course.json "systems". In scope: K, esc, plain, and API (undefined until you set it).
   Contract (docs/PLATFORM-PLAN.md, "Systems contract"):
   - API: what chapters get from use('{sid}'). Ops take one object and return a plain object; validate and throw Error.
   - Question kinds: K.kind(name, {{label, render(w,q,r,done,H), answerText(q,v,H)?, keyText(q,H)?}}). render works like a
     built-in kind in design/qbank.js: w is the work box, q the item, r the saved record, done('ok'|'half'|'no', extraHTML),
     H = {{esc, plain, save}}. Every kind registered here must be listed in system.json "registers.kinds", and the list
     must match exactly (the build fails otherwise). See systems/net-stp/ports.js for a full kind.
       K.kind('{kind}',{{label:'...',render:function(w,q,r,done,H){{ ... }},answerText:function(q,v,H){{return '...'}},keyText:function(q,H){{return '...'}}}});
   - CSS classes start with '{prefix}-'. No globals, no localStorage, works at 390 px.
   Not built yet: calc ops, slide widgets beyond use(), tutor reply visuals and CSS hooks for systems. */
API={{}};
"""

def main(argv):
    ap = argparse.ArgumentParser(prog='new_system.py', description='Scaffold systems/<system-id>/ (system.json, main.js).')
    ap.add_argument('system', help='system id, like db-table')
    ap.add_argument('--title', help='human title, like "Live SQL table (databases)" (default: the id)')
    a = ap.parse_args(argv)
    sid = a.system
    if not SYS_RE.match(sid): fail(f"system id '{sid}' must be lowercase letters and digits, words joined by single hyphens, like net-stp")
    title = (a.title or sid).strip()
    d = os.path.join(R, 'systems', sid)
    if os.path.exists(d): fail(f'{d} already exists; not overwriting it')
    os.makedirs(d)
    cfg = '{\n' + f' "id": {json.dumps(sid)},\n "title": {json.dumps(title, ensure_ascii=False)},\n "files": ["main.js"],\n "registers": {{"kinds": []}}\n' + '}\n'
    for name, text in (('system.json', cfg), ('main.js', MAIN.format(sid=sid, title=title, kind=sid.split('-')[-1], prefix=sid))):
        with open(os.path.join(d, name), 'x', encoding='utf-8', newline='\n') as f: f.write(text)
    print(f'created systems/{sid}/system.json and systems/{sid}/main.js')
    print(f'next: add "{sid}" to a course.json "systems" list, then python -P tools/build.py <course>')

if __name__ == '__main__':
    main(sys.argv[1:])
