"""Scaffold a new course (subject) for the lesson platform.

usage: python tools/new_course.py <course-id> --title "Database Systems" [--code "ICS 321"] [--school KFUPM] [--systems a,b]
  run from 04-source/ (any folder works; paths are taken from this file's location)

Creates courses/<course-id>/ with:
  course.json     id, code, title, school, chapters [] and dirs {} (filled by tools/new_chapter.py), tutor, synonyms, systems, search
  tutor.md        the tutor persona paragraph, with <...> blanks to fill in (textbook, edition)
  synonyms.json   {} (fill with the subject's words: "join": "natural theta equi combine")

It refuses to run if courses/<course-id>/ already exists, and checks every --systems id has systems/<id>/system.json.
Next steps it prints: add a chapter with tools/new_chapter.py, then build with tools/build.py <course-id>.
"""
import sys, os, re, json, argparse

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # 04-source
COURSE_RE = re.compile(r'^[a-z]+[0-9]+$')
SYS_RE = re.compile(r'^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$')

def fail(msg):
    print('new_course: ' + msg); sys.exit(1)

def course_json_text(C):
    """Same layout as courses/ics343/course.json: one top-level key per line, values on one line."""
    return '{\n' + ',\n'.join(f' {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in C.items()) + '\n}\n'

def write_new(path, text):
    if os.path.exists(path): fail(f'{path} already exists; not overwriting it')
    with open(path, 'x', encoding='utf-8', newline='\n') as f: f.write(text)

TUTOR_MD = """You are the tutor inside an interactive course for {code} ({title}, {school}). Textbook: <author, title, edition, from the syllabus>. The course holds several chapters; each conversation belongs to one chapter, named below, and you stay inside it unless the student asks to connect it to another chapter of this course.
"""

def main(argv):
    ap = argparse.ArgumentParser(prog='new_course.py', description='Scaffold courses/<course-id>/ (course.json, tutor.md, synonyms.json).')
    ap.add_argument('course', help='course id: lowercase letters then digits, like ics321')
    ap.add_argument('--title', required=True, help='course title, like "Database Systems"')
    ap.add_argument('--code', help='course code shown in the deck (default: letters upper-cased, a space, the digits: ics321 -> "ICS 321")')
    ap.add_argument('--school', default='KFUPM')
    ap.add_argument('--systems', default='', help='comma-separated system ids from systems/, in load order (default: none)')
    a = ap.parse_args(argv)
    cid = a.course
    if not COURSE_RE.match(cid): fail(f"course id '{cid}' must be lowercase letters then digits, like ics321")
    if not a.title.strip(): fail('--title must not be empty')
    m = re.match(r'^([a-z]+)([0-9]+)$', cid)
    code = a.code or f'{m.group(1).upper()} {m.group(2)}'
    systems = [s.strip() for s in a.systems.split(',') if s.strip()]
    if len(set(systems)) != len(systems): fail('--systems lists a system twice')
    for s in systems:
        if not SYS_RE.match(s): fail(f"system id '{s}' is not valid (lowercase words joined by hyphens, like net-stp)")
        if not os.path.isfile(os.path.join(R, 'systems', s, 'system.json')):
            fail(f"there is no systems/{s}/system.json (make one with: python tools/new_system.py {s} --title \"...\")")
    cdir = os.path.join(R, 'courses', cid)
    if os.path.exists(cdir): fail(f'{cdir} already exists; not overwriting it')

    C = {'id': cid, 'code': code, 'title': a.title.strip(), 'school': a.school, 'chapters': [], 'dirs': {},
         'tutor': 'tutor.md', 'synonyms': 'synonyms.json', 'systems': systems,
         'search': f'An interactive course on {a.title.strip()} ({code}): <one paragraph listing the topics of every chapter, for search and the artifact>.'}
    os.makedirs(cdir)
    write_new(os.path.join(cdir, 'course.json'), course_json_text(C))
    write_new(os.path.join(cdir, 'tutor.md'), TUTOR_MD.format(code=code, title=a.title.strip(), school=a.school))
    write_new(os.path.join(cdir, 'synonyms.json'), '{}\n')
    rel = os.path.relpath(cdir, R).replace('\\', '/')
    print(f'created {rel}/course.json, {rel}/tutor.md, {rel}/synonyms.json')
    print('fill in: the <...> blanks in tutor.md and course.json "search", and the synonyms (docs/BRIEF-NEW-COURSE.md section 2)')
    print(f'next: python tools/new_chapter.py {cid} ch1 --num 1 --title "..."   then   python -P tools/build.py {cid}')

if __name__ == '__main__':
    main(sys.argv[1:])
