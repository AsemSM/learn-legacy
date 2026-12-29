"""Path-independent build (replaces design/merge.py + build.py + build3.sh + r5tools/build.sh).
usage: python build_all.py ch4|ch6|ch3 [out.html]     full deck
       python build_all.py ch3 N [out.html]           test deck with only Ch3 module N
Default output: ../05-built-decks/<name>.html (full) or ./_build/ch3-mN.html (module)."""
import sys, os
R = os.path.dirname(os.path.abspath(__file__))
def rd(*p):
    with open(os.path.join(R, *p), encoding='utf-8', newline='') as f: return f.read()
def ex(*p): return os.path.exists(os.path.join(R, *p))
NAMES = {'ch3': 'ics343-ch3-datalink', 'ch4': 'ics343-ch4-lans', 'ch6': 'ics343-ch6-devices-vlans'}
def ch3_content(mod=None):
    s = rd('ch3', 'head.js')
    for k in ([mod] if mod is not None else range(7)):
        if ex('ch3', 'parts', f'm{k}.js'): s += rd('ch3', 'parts', f'm{k}.js')
    if mod is not None:
        s += f"S.unshift({{s:0,t:'Test',h:'Module {mod} test deck',hero:true,idea:'<p>test</p>'}});S.push({{s:6,t:'Finish',finish:true}});\n"
    elif ex('ch3', 'tail.js'): s += rd('ch3', 'tail.js')
    return s
def legacy_systems():
    """Question kinds such as ports live in systems/ (see docs/PLATFORM-PLAN.md). The standalone decks get the U1 registry
    and every system listed in courses/ics343/course.json, packed exactly as tools/build.py packs them."""
    sys.path.insert(0, os.path.join(R, 'tools')); import build as B
    ids = B.jload(os.path.join(R, 'courses', 'ics343', 'course.json'), 'course.json').get('systems', [])
    return rd('engine', 'registry.js') + '\n' + '\n'.join(B.wrap_system(i, B.load_system(i)) for i in ids)
def build(deck, mod=None):
    tpl = rd(deck, f'{deck}.tpl.html')
    a = tpl.find('/* ===================== LESSON CONTENT'); k = tpl.find('function stepPlayer(host,steps)')
    assert 0 < a < k
    parts = [ch3_content(mod) if deck == 'ch3' else rd(deck, 'content.js'), rd(deck, 'widgets.js'), rd(deck, 'widgets2.js')]
    if ex(deck, 'widgets3.js'): parts.append(rd(deck, 'widgets3.js'))
    if ex(deck, 'questions.js'): parts += [legacy_systems(), rd(deck, 'questions.js'), rd('design', 'qbank.js')]
    s = tpl[:a] + '\n'.join(parts) + '\n' + tpl[k:]
    s = s.replace('/*@@TUTOR2@@*/', rd('design', 'tutor2.js'))
    return s.replace('<!--STYLE-->', '<style>' + rd('design', 'lesson.css') + '</style>').replace('<!--FONTS-->', rd('design', 'fonts.html'))
if __name__ == '__main__':
    args = sys.argv[1:]; deck = args.pop(0)
    mod = int(args.pop(0)) if args and args[0].isdigit() else None
    if args: out = args[0]
    elif mod is None: out = os.path.join(R, '..', '05-built-decks', NAMES[deck] + '.html')
    else:
        os.makedirs(os.path.join(R, '_build'), exist_ok=True); out = os.path.join(R, '_build', f'ch3-m{mod}.html')
    with open(out, 'w', encoding='utf-8', newline='') as f: f.write(build(deck, mod))
    print('built', os.path.abspath(out))
