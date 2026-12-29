"""Scaffold a new chapter inside an existing course.

usage: python tools/new_chapter.py <course> <chapter-id> --num N --title "The Network Layer" [--short "Network layer"]
  run from 04-source/ (any folder works; paths are taken from this file's location)

Creates courses/<course>/<chapter-id>/ with:
  chapter.json   id, num, short, title, files, exports, tutor (no "legacy_ids": every slide needs an explicit id)
  content.js     LESSON and three starter slides with explicit ids: start (hero), first-idea, finish
  widgets.js     the place for models, hooks (AFTER), injected CSS and calculator ops (OPS); empty to start
  tutor.js       WIDGET_NOTE (one note per hook), OPDOC (op docs) and SCOPE
  questions.js   QB_INFO and an empty QB, with a commented example item
and adds the chapter to course.json ("chapters" at the end, "dirs": {"<chapter-id>": "<chapter-id>"}).

It refuses to overwrite: it stops if the folder exists, if course.json already lists the chapter, or if another chapter
of the course has the same number. The build writes ids.lock.json on the first full or --only build.
Next: python -P tools/build.py <course> --only <chapter-id>   (then write the chapter with docs/BRIEF-NEW-CHAPTER.md)
"""
import sys, os, re, json, argparse

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))          # 04-source
COURSE_RE = re.compile(r'^[a-z]+[0-9]+$')
CH_RE = re.compile(r'^[a-z][a-z0-9]*$')

def fail(msg):
    print('new_chapter: ' + msg); sys.exit(1)

def js(s): return json.dumps(s, ensure_ascii=False)

def course_json_text(C):
    """Same layout as courses/ics343/course.json: one top-level key per line, values on one line."""
    return '{\n' + ',\n'.join(f' {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in C.items()) + '\n}\n'

def chapter_json_text(ch):
    t = ch['tutor']
    return ('{\n'
            f' "id": {js(ch["id"])},\n "num": {ch["num"]},\n "short": {js(ch["short"])},\n "title": {js(ch["title"])},\n'
            f' "files": {js(ch["files"])},\n "exports": {js(ch["exports"])},\n'
            ' "tutor": {\n'
            f'  "focus": {js(t["focus"])},\n  "numbers": {js(t["numbers"])},\n  "calcTopics": {js(t["calcTopics"])}\n'
            ' }\n}\n')

CONTENT = """/* {code} Chapter {num}: {title}. Slides and LESSON (docs/BRIEF-NEW-CHAPTER.md sections 5.2 and 5.3).
   Every slide needs an explicit id: lowercase letters, digits and single hyphens, at most 48 characters, unique in this
   chapter, never renamed after the chapter ships (saved progress is keyed by it). practice-s<N> is reserved, and finish is
   only for the Finish slide. Section 0 is Start; the Finish slide sits in the last section. */
var LESSON={{name:{title_js},
  sections:['Start','First topic'],          /* rename 'First topic'; add sections, end with 'Mixed review' once there are checks */
  keyPoints:['<one short line per key point, shown on the Finish slide>'],
  reading:'<textbook, edition, chapter>'}};

S.push(
{{id:'start',s:0,t:{hero_t_js},h:{title_js},hero:true,
 idea:'<p>What this chapter is about, in one or two plain sentences: the problem it solves first, then what you will see.</p>'}},

{{id:'first-idea',s:1,t:'First topic',h:'The first idea',
 idea:'<p>Purpose first, then the mechanism, then the professor\\'s own example with real numbers.</p>',
 key:'One-line takeaway.'}},

{{id:'finish',s:1,t:'Finish',finish:true}}
);
"""

WIDGETS = """/* {code} Chapter {num}: models, hooks, injected CSS and calculator ops (docs/BRIEF-NEW-CHAPTER.md sections 5.4 and 5.5).
   Prefix every hook name, host id and CSS class with the chapter id ({ch}_hook, id="{ch}-host", .{ch}-box).
   Pattern for a model:
     Object.assign(AFTER,{{{ch}_demo:function(s){{ {ch}_demoModel(document.getElementById('{ch}-demo')) }}}});
   and give the hook a note in tutor.js WIDGET_NOTE.
   CSS, injected once:
     if(!document.getElementById('{ch}-css')){{var st=document.createElement('style');st.id='{ch}-css';st.textContent='.{ch}-box{{...}}';document.head.appendChild(st)}}
   Calculator ops: var OPS={{}}; OPS.name=function(a){{...return {{...}}}}; OPS.name.doc='{{args}} -> result, e.g. ...';
   When the first op exists, add "ops": "OPS" to "exports" in chapter.json (the build fails if exports names ops and there are none). */
var {ch}_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
"""

TUTOR = """/* {code} Chapter {num}: tutor data (docs/BRIEF-NEW-CHAPTER.md section 5.5).
   WIDGET_NOTE: one sentence per AFTER hook (key = hook name): what the interactive does, which slide figure it uses, and its
   correct values. A hook with no note is a build warning; treat it as an error.
   OPDOC: optional doc per calculator op (key = op name), read by the tutor through calc help; an op's own .doc works too.
   SCOPE: one or two sentences listing every topic the slides cover. */
var WIDGET_NOTE={{}};
var OPDOC={{}};
var SCOPE={scope_js};
"""

QUESTIONS = """/* {code} Chapter {num}: book questions (docs/BRIEF-NEW-CHAPTER.md section 5.6). QB is pre-declared; push items into it.
   Example (delete it when you add real ones):
   QB.push({{id:'P{num}-1',sec:1,kind:'mcq',form:'Original: multiple choice',src:'Book, Ch. {num}, P{num}-1',ansFrom:'ours',prompt:'<p>...</p>',
     o:['...','...','...','...'],a:0,whyNot:{{1:'...',2:'...',3:'...'}},why:'...'}});
   Ids are unique across the whole course; sec is a section of this chapter. */
var QB_INFO={{title:'Book questions',chapter:{chap_js},skipped:''}};
"""

def write_new(path, text):
    with open(path, 'x', encoding='utf-8', newline='\n') as f: f.write(text)

def main(argv):
    ap = argparse.ArgumentParser(prog='new_chapter.py', description='Scaffold courses/<course>/<chapter-id>/ and add it to course.json.')
    ap.add_argument('course', help='an existing course id, like ics343')
    ap.add_argument('chapter', help='chapter id: lowercase letters and digits, starting with a letter, no hyphen, like ch7')
    ap.add_argument('--num', type=int, required=True, help='chapter number shown in the deck')
    ap.add_argument('--title', required=True, help='chapter title, like "The Network Layer"')
    ap.add_argument('--short', help='short name for the rail and chips (default: the title)')
    a = ap.parse_args(argv)
    course, ch = a.course, a.chapter
    if not COURSE_RE.match(course): fail(f"course id '{course}' must be lowercase letters then digits, like ics343")
    if not CH_RE.match(ch): fail(f"chapter id '{ch}' must be lowercase letters and digits, starting with a letter, no hyphen (like ch7)")
    title = a.title.strip(); short = (a.short or title).strip()
    if not title or not short: fail('--title and --short must not be empty')
    if a.num < 0: fail('--num must be 0 or more')
    cdir = os.path.join(R, 'courses', course)
    cjp = os.path.join(cdir, 'course.json')
    if not os.path.isfile(cjp): fail(f'there is no {cjp}; make the course first with tools/new_course.py')
    with open(cjp, encoding='utf-8') as f: C = json.load(f)
    chapters = C.setdefault('chapters', []); dirs = C.setdefault('dirs', {})
    if ch in chapters or ch in dirs: fail(f"course.json already lists chapter '{ch}'; not overwriting it")
    for other in chapters:
        p = os.path.join(cdir, other, 'chapter.json')
        if os.path.isfile(p):
            with open(p, encoding='utf-8') as f: n = json.load(f).get('num')
            if n == a.num: fail(f'chapter {other} already has num {a.num}')
    chdir = os.path.join(cdir, ch)
    if os.path.exists(chdir): fail(f'{chdir} already exists; not overwriting it')

    code = C.get('code', course.upper())
    cfg = {'id': ch, 'num': a.num, 'short': short, 'title': title,
           'files': ['content.js', 'widgets.js', 'tutor.js', 'questions.js'],
           'exports': {'notes': 'WIDGET_NOTE', 'opdoc': 'OPDOC', 'scope': 'SCOPE'},
           'tutor': {'focus': f'Chapter {a.num}: {title}. The student is learning it from these slides for a quiz (multiple choice and short answers).',
                     'numbers': f'every computed value must come from the calc tool (ops {ch}.*) when it is available. Never do arithmetic in your head.',
                     'calcTopics': ''}}
    fmt = dict(code=code, num=a.num, title=title, ch=ch, title_js=js(title), hero_t_js=js(f'{code} · Chapter {a.num}'),
               scope_js=js('<the slides cover ...: one or two sentences listing every topic>'), chap_js=js(f'Chapter {a.num}'))
    os.makedirs(chdir)
    write_new(os.path.join(chdir, 'chapter.json'), chapter_json_text(cfg))
    write_new(os.path.join(chdir, 'content.js'), CONTENT.format(**fmt))
    write_new(os.path.join(chdir, 'widgets.js'), WIDGETS.format(**fmt))
    write_new(os.path.join(chdir, 'tutor.js'), TUTOR.format(**fmt))
    write_new(os.path.join(chdir, 'questions.js'), QUESTIONS.format(**fmt))
    chapters.append(ch); dirs[ch] = ch
    with open(cjp, 'w', encoding='utf-8', newline='\n') as f: f.write(course_json_text(C))
    rel = os.path.relpath(chdir, R).replace('\\', '/')
    print(f'created {rel}/ (chapter.json, content.js, widgets.js, tutor.js, questions.js); course.json now lists {", ".join(chapters)}')
    print('fill in: tutor.calcTopics in chapter.json once there are ops (keep it under about 60 characters), SCOPE, LESSON, the slides')
    print(f'next: python -P tools/build.py {course} --only {ch}')

if __name__ == '__main__':
    main(sys.argv[1:])
