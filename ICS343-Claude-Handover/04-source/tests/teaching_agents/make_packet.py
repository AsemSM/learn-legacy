"""Build the packets for the teaching agent gates of ONE module (never the whole course).

usage: python -P tests/teaching_agents/make_packet.py <course> <ch> <module> [a1|a2|a3|all]
  e.g. python -P tests/teaching_agents/make_packet.py ics343 ch3 m2 a1

Reads the module's lesson plan (courses/<course>/<ch>/plan/<module>.plan.json) for its section and chain, takes the module's text
from tools/export_md.py (the same Markdown the student-facing export uses), and writes to 06-verify/teaching/<ch>-<module>/:
  A1-packet.md  prompt A1-readthrough.md + the module text (book question answers are not included)
  A2-packet.md  prompt A2-mastery.md + module text + the section's book questions with every key field removed
  A2-keys.json  the private keys for the grader (never give this to the examinee), with the option shuffle of each item
  (choice options are shuffled in the packet with a fixed seed per item; true/false statements keep their text, not their value)
  A3-packet.md  prompt A3-flow.md + the plan's chain + the spine (titles, first and last sentences) + the module text
Give each packet, as the whole prompt, to a separate fresh agent with no other context, and save its reply next to the packet
as A1-report.md, A2-answers.md, A3-report.md.
Exam-style items (EX:... in the plan's assessment map) come from the item writer: when some are missing, a2 writes
A2-item-writer-packet.md (prompt A2-item-writer.md + the items to write) and warns; the writer's reply is saved as
A2-extra-items.json and the next run folds those items into A2-packet.md (keys only in A2-keys.json).
The item-writer step is part of the pipeline: while EX items are unwritten the script exits with code 3 ("A2 IS INCOMPLETE").
Items that repeat a class activity (or the take-home activity) solved on its slide, and book items whose values and key are
printed together on one teaching slide, are listed for the grader in A2-packet.md and A2-keys.json. Every QB item the plan
maps is included, also when it belongs to another section.
"""
import os, sys, re, json
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(R, 'tools'))
import export_md, teaching

KEY_FIELDS = {'a', 'ans', 'why', 'whyNot', 'hint', 'hints', 'answers', 'num', 'tol', 'model', 'points', 'alt', 'note', 'flag', 'answer', 'keyWhy', 'ansFrom'}
import random

def module_text(course, ch, section):
    if isinstance(section, list):   # a whole-chapter plan: join its sections
        got = [module_text(course, ch, x) for x in section]
        return got[0][0], '\n\n'.join(t for _, t in got)
    P = export_md.md_pieces(course)
    md = export_md.assemble(P, ch)
    # the module is the chapter's ### section with this index; the Practice part (book questions with answers) is cut off
    heads = [(m.start(), m.group(0)) for m in re.finditer(r'^### .*$', md, re.M)]
    teach = [h for h in heads if not re.match(r'^### \d+\.(calc|\w*book)', h[1]) and 'book questions' not in h[1]]
    start, title = teach[section]
    nxt = [p for p, _ in heads if p > start]
    end = nxt[0] if nxt else len(md)
    return title, md[start:end].strip()

def strip_keys(x):
    """Remove every answer-bearing field. True/false statements ("st") keep their text "t" (the statement is the question);
    their truth value "a" and "why" are keys and go."""
    if isinstance(x, dict): return {k: strip_keys(v) for k, v in x.items() if k not in KEY_FIELDS}
    if isinstance(x, list): return [strip_keys(v) for v in x]
    return x

def shuffle_options(q, seed):
    """Shuffle the options of a choice item (and of choice parts, "sel") so the examinee cannot lean on the authored order
    (the right answer is often first). Returns (item, map): map[new index] = original index, kept in the private keys."""
    rnd = random.Random(seed); maps = {}
    def perm(opts, where):
        idx = list(range(len(opts))); rnd.shuffle(idx); maps[where] = idx
        return [opts[i] for i in idx]
    q = dict(q)
    if isinstance(q.get('o'), list) and len(q['o']) > 1: q['o'] = perm(q['o'], 'o')
    if isinstance(q.get('parts'), list):
        parts = []
        for j, pt in enumerate(q['parts']):
            pt = dict(pt) if isinstance(pt, dict) else pt
            if isinstance(pt, dict) and isinstance(pt.get('sel'), list) and len(pt['sel']) > 1: pt['sel'] = perm(pt['sel'], f'parts[{j}].sel')
            parts.append(pt)
        q['parts'] = parts
    return q, maps

TOK = re.compile(r'(?<![\w.])(?:0x[0-9A-Fa-f]+|\d[\d,.]*\d|\d)(?![\w])')
def _plain(x):
    if isinstance(x, dict): return ' '.join(_plain(v) for v in x.values())
    if isinstance(x, list): return ' '.join(_plain(v) for v in x)
    return re.sub(r'<[^>]*>', ' ', str(x))
def solved_on(q, blocks):
    """A book item counts as solved on a teaching slide when that slide prints every value the item asks about and every value
    of its key (all of them), or, for a written item, most of the
    content words of its model answer. Returns that slide id or None. A hint for the grader, not a verdict."""
    ask = {t for t in TOK.findall(_plain([q.get('prompt'), q.get('orig'), [p.get('label') for p in q.get('parts') or [] if isinstance(p, dict)]])) if len(t) >= 2}
    keys = [q.get('answer'), q.get('answers'), q.get('num'), q.get('ans'), [p.get('ans') or p.get('num') for p in q.get('parts') or [] if isinstance(p, dict)]]
    if isinstance(q.get('a'), int) and isinstance(q.get('o'), list) and q['a'] < len(q['o']): keys.append(q['o'][q['a']])
    key = set(TOK.findall(_plain(keys)))
    words = {w.lower() for w in re.findall(r'[A-Za-z]{6,}', _plain([q.get('model'), q.get('answer')]))}
    for sid, b in blocks.items():
        if '· quick check ·' in b: continue
        if ask and key:
            bt = set(TOK.findall(b))
            need = len(ask)
            if len(ask & bt) >= need and key <= bt: return sid
        elif not key and len(words) >= 6:
            bw = {w.lower() for w in re.findall(r'[A-Za-z]{6,}', b)}
            if len(words & bw) >= 0.7 * len(words): return sid
    return None

def resolve_slide(course, ch, sid, text):
    """An item's slideId may name a retired slide. Resolve it through ids.lock.json "aliases" {old: new}, else through the
    class activity it carried (D1 -> the slide labelled "Class activity D1"). Returns (id, how) or (None, why)."""
    lock = json.load(open(os.path.join(R, 'courses', course, ch, 'ids.lock.json'), encoding='utf-8'))
    active = {e['id'] for e in lock.get('slides', [])}
    if sid in active: return sid, 'active'
    al = (lock.get('aliases') or {}).get(sid)
    if al and al in active: return al, 'alias in ids.lock.json'
    ret = next((e for e in lock.get('retired', []) if e['id'] == sid), None)
    if ret:
        m = re.match(r'\s*([A-Z]\d+)\b', re.sub(r'<[^>]*>', '', (ret.get('t') or '') + ' ' + (ret.get('q') or '')))
        if m:
            hit = re.search(r'\*Label: Class activity ' + m.group(1) + r'\b.*? id `[^:]+:([^`]+)`', text)
            if hit: return hit.group(1), f'retired; class activity {m.group(1)} is now taught on this slide'
        return None, 'retired, no alias (add one under "aliases" in ids.lock.json or fix the item\'s slideId)'
    return None, 'not a slide of this chapter'

def spine(text):
    out = []
    for blk in re.split(r'^#### ', text, flags=re.M)[1:]:
        title, _, body = blk.partition('\n')
        if '· quick check ·' in body:
            q = re.search(r'^\*\*Question:\*\* (.*)$', body, re.M)
            out.append(f'- **{title.strip()}** (quick check)\n  - asks: {q.group(1).strip() if q else "(no question)"}'); continue
        body = re.sub(r'^(?:- \*\*[A-H]\.\*\*.*|\*\*(?:Question|Answer|Why|Why not the others|Hint):\*\*.*|- [A-H]: .*)$', ' ', body, flags=re.M)
        clean = re.sub(r'```.*?```', ' ', body, flags=re.S)
        clean = re.sub(r'^(?:\*[^*].*[^*]\*|\*\*Interactive model.*|\*\*Remember:\*\*.*|\*\*(?:On the board|Worked example|Step through)\b.*?\*\*:?|\|.*)$', ' ', clean, flags=re.M)
        sent = [s for s in re.split(r'(?<=[.!?])\s+', re.sub(r'\s+', ' ', clean).strip()) if len(s) > 3]
        out.append(f'- **{title.strip()}**\n  - first: {sent[0] if sent else "(no prose)"}\n  - last: {sent[-1] if sent else "(no prose)"}')
    return '\n'.join(out)

def main():
    a = sys.argv[1:]
    if len(a) < 3: print(__doc__); sys.exit(2)
    course, ch, mod = a[:3]; which = (a[3] if len(a) > 3 else 'all').lower()
    plan = os.path.join(R, 'courses', course, ch, 'plan', mod + '.plan.json')
    P = json.load(open(plan, encoding='utf-8'))
    title, text = module_text(course, ch, P.get('sections') or P['section'])
    outd = os.path.join(os.path.dirname(R), '06-verify', 'teaching', f'{ch}-{mod}'); os.makedirs(outd, exist_ok=True)
    rd = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()
    wrote = []; incomplete = 0
    if which in ('a1', 'all'):
        p = os.path.join(outd, 'A1-packet.md')
        open(p, 'w', encoding='utf-8').write(rd('A1-readthrough.md') + f'\n\n---\n\n# MODULE: {title[4:]}\n\n' + text + '\n'); wrote.append(p)
    if which in ('a2', 'all'):
        _, _, D, ids, _ = export_md.load_source(course)
        mapped = {str(x.get('item'))[3:] for x in P['assessment'] if str(x.get('item', '')).startswith('QB:')}
        items = [q for q in D[ch]['QB'] if q.get('sec') in (P.get('sections') or [P.get('section')]) or q.get('id') in mapped]
        lost = sorted(mapped - {q.get('id') for q in items})
        if lost: print(f"WARNING: the plan maps book item(s) that the chapter does not have: {', '.join(lost)}")
        # exam-style items (EX:...) named in the plan's assessment map: written by the item writer into
        # 06-verify/teaching/<ch>-<module>/A2-extra-items.json (see A2-item-writer.md); folded in here, keys kept apart
        ex_ids = [str(x.get('item')) for x in P['assessment'] if str(x.get('item', '')).startswith('EX:')]
        exf = os.path.join(outd, 'A2-extra-items.json')
        extra = json.load(open(exf, encoding='utf-8')) if os.path.exists(exf) else []
        have = {str(e.get('id')) for e in extra}
        missing = [e for e in ex_ids if e not in have]
        if missing:
            wp = os.path.join(outd, 'A2-item-writer-packet.md')
            need = {str(x.get('item')): x for x in P['assessment']}
            cons = {c['id']: c for c in P['concepts']}
            lines = [f"- `{e}`: tests {', '.join((cons.get(n) or {}).get('name', n) for n in need[e].get('needs') or [])}" for e in missing]
            open(wp, 'w', encoding='utf-8').write(rd('A2-item-writer.md') + f"\n\n---\n\n# SOURCE\n\nProfessor's file: {P.get('source', {}).get('file', '?')}\n\n# ITEMS TO WRITE\n\n" + '\n'.join(lines) + '\n')
            wrote.append(wp); incomplete = len(missing)
            print('!' * 78 + f"\nA2 IS INCOMPLETE. {len(missing)} EX item(s) in the plan have no written item yet and are NOT tested: {', '.join(missing)}. "
                  f"Give {os.path.relpath(wp, os.path.dirname(R))} to the item writer, save its JSON as {os.path.relpath(exf, os.path.dirname(R))}, and run this again.")
        items = items + [dict(e, sec=(P.get('sections') or [P.get('section')])[0]) for e in extra if str(e.get('id')) in ex_ids or not ex_ids]
        if not ex_ids:
            print(f"WARNING: the plan lists no exam-style (EX:...) items, so A2 tests only the book and the class activities, much of it "
                  f"solved on the slides; add EX items to the assessment map and have the item writer write them.")
        slide_ids = {}
        for q in items:
            sid = str(q.get('slideId') or '')
            if not sid: continue
            got, how = resolve_slide(course, ch, sid.split(':', 1)[-1], text)
            slide_ids[q.get('id')] = {'slideId': sid, 'resolved': f'{ch}:{got}' if got else None, 'how': how}
            if not got: print(f"WARNING: item {q.get('id')} names slide {sid}: {how}")
        # class activities whose worked solution is printed on the slide that asks them: a right answer there shows the
        # solution was readable, not that the method transferred; the grader weighs them apart
        act_slides = {}
        for m in re.finditer(r'\*Label: (?:Class activity (\w+)|(Take-home activity)) .*? id `[^:]+:([^`]+)`\*', text):
            act_slides[m.group(1) or m.group(2)] = m.group(3)
        printed = []
        blocks = {m.group(1): m.group(0) for m in re.finditer(r'^#### .*?id `[^:]+:([^`]+)`.*?(?=^#### |\Z)', text, re.M | re.S)}
        for q in items:
            act = q.get('act') or (re.search(r'class activity (\w+)', str(q.get('src') or ''), re.I) or [None, None])[1]
            if act and act.lower().startswith('take-home'): act = 'Take-home activity'
            elif not act and re.search(r'take-home activity', str(q.get('src') or ''), re.I): act = 'Take-home activity'
            if act and act in act_slides: printed.append(f"{q.get('id')} ({'class activity ' + act if act[0].isupper() and len(act) < 4 else act.lower()}, solved on `{act_slides[act]}`)"); continue
            on = solved_on(q, blocks)
            if on: printed.append(f"{q.get('id')} (its values and key are printed together on `{on}`)")
        blind, perms = [], {}
        for q in items:
            sq, mp = shuffle_options(q, f"{ch}:{mod}:{q.get('id')}")
            blind.append(strip_keys(sq))
            if mp: perms[q.get('id')] = mp
        p = os.path.join(outd, 'A2-packet.md')
        note = ('\n\n**Note for the grader (not a hint):** these items repeat a class activity or book item whose worked solution is printed on a slide '
                'of the module, so a correct answer shows the solution is readable, not that the method transfers; report their score apart '
                'and lean on the book and EX items for mastery: ' + '; '.join(printed) + '.') if printed else ''
        open(p, 'w', encoding='utf-8').write(rd('A2-mastery.md') + note + f'\n\n---\n\n# MODULE: {title[4:]}\n\n' + text + '\n\n---\n\n# ITEMS\n\n```json\n'
                                             + json.dumps(blind, ensure_ascii=False, indent=1) + '\n```\n'); wrote.append(p)
        k = os.path.join(outd, 'A2-keys.json')
        open(k, 'w', encoding='utf-8').write(json.dumps({'assessment': P['assessment'], 'items': items,
            'shuffled': {'note': 'packet option order: map[new index] = original index', 'maps': perms},
            'exItems': {'planned': ex_ids, 'missing': missing}, 'printedSolutions': printed, 'slideIds': slide_ids}, ensure_ascii=False, indent=1)); wrote.append(k)
    if which in ('a3', 'all'):
        p = os.path.join(outd, 'A3-packet.md')
        open(p, 'w', encoding='utf-8').write(rd('A3-flow.md') + '\n\n---\n\n# CHAIN\n\n' + '\n'.join(f'{i + 1}. {s}' for i, s in enumerate(P['chain']))
                                             + '\n\n# SPINE\n\n' + spine(text) + f'\n\n---\n\n# MODULE: {title[4:]}\n\n' + text + '\n'); wrote.append(p)
    for w in wrote: print('wrote', os.path.relpath(w, os.path.dirname(R)), f'{os.path.getsize(w) / 1024:.0f} KB')
    if incomplete:
        print(f'EXIT 3: A2 is incomplete ({incomplete} EX item(s) unwritten). Run the item writer, then this script again, before giving A2 to the examinee.')
        sys.exit(3)

if __name__ == '__main__': main()
