"""Chapter 4 -> per-slide content files.

Reads the old project's full Markdown export (08-publish/ics343-ch4.md) and the marker phrases from
04-source/ch4/content.js, writes content/ics343/ch4/<N-section>/<NN-slug>.md.
Front-matter: one key per line, value as JSON (valid YAML). Body: Markdown, with `## On the board`,
`## Worked example` and `## Step through` sections. Slide ids and order are kept.
Usage: python scripts/convert_ch4.py [path-to-old-project]
"""
import json, re, sys, pathlib, shutil

root = pathlib.Path(__file__).resolve().parent.parent
old = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent / 'ICS343-Claude-Handover'
src = (old / '08-publish' / 'ics343-ch4.md').read_text(encoding='utf8')
cjs = (old / '04-source' / 'ch4' / 'content.js').read_text(encoding='utf8')
out = root / 'content' / 'ics343' / 'ch4'

# marker phrases per slide id, in content.js order
marks, cur = {}, None
for m in re.finditer(r"\bid:'([^']*)'|<mark>(.*?)</mark>", cjs):
    if m.group(1): cur = m.group(1)
    elif cur: marks.setdefault(cur, []).append(re.sub(r'<[^>]+>', '', m.group(2)))

deck = src[src.index('### 4.0'):src.index('### 4.calc')]
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def take(lines, i):
    """Collect the block after a marker line until a blank line followed by a new bold marker or the end."""
    buf = []
    while i < len(lines) and not (lines[i].startswith('**') and lines[i].rstrip().endswith(':**')) and not re.match(r'^\*\*[A-Z][^*]*:\*\* ', lines[i]) and not lines[i].startswith('*Source'):
        buf.append(lines[i]); i += 1
    return '\n'.join(buf).strip(), i

def apply_marks(body, phrases):
    for p in phrases:
        if '|' in p or f'<mark>{p}' in body: continue
        for pat in (f'**{p}**', p):
            k = body.find(pat)
            # skip hits inside tables or headings
            while k >= 0 and (body.rfind('\n', 0, k) + 1 < len(body)) and body[body.rfind('\n', 0, k) + 1] in '|#':
                k = body.find(pat, k + 1)
            if k >= 0:
                body = body[:k] + f'<mark>{p}</mark>' + body[k + len(pat):]
                break
    return body

def parse_slide(title, text):
    lines = text.strip('\n').split('\n')
    meta = lines[0].strip('*')
    sid = re.search(r'id `ch4:([^`]+)`', meta).group(1)
    kind = re.search(r'· ([a-z ]+) · id', meta).group(1)
    label = re.search(r'Label: (.*?) · ', meta)
    fm = {'id': f'ch4:{sid}', 'type': {'teaching slide': 'teach', 'quick check': 'check', 'practice launcher': 'practice', 'title slide': 'title', 'finish slide': 'finish'}[kind],
          'title': title, 'label': label.group(1) if label and kind != 'title slide' else ''}
    body, figure, i = [], {}, 1
    check = {}
    while i < len(lines):
        ln = lines[i]
        if ln.startswith('**On the board:**'):
            body.append('## On the board'); i += 1
        elif ln.startswith('*Figure (drawn diagram). Labels: '):
            figure['labels'] = [x.strip() for x in ln[len('*Figure (drawn diagram). Labels: '):].rstrip('.*').split(';')]
            i += 1
        elif ln.startswith('**Interactive model (described, since it runs only in the app):**'):
            figure['desc'] = ln.split(':**', 1)[1].strip(); i += 1
        elif ln.startswith('**Worked example.**'):
            body.append('## Worked example'); i += 1
        elif re.match(r'^\*\*Step through\*\* \(\d+ steps\):', ln):
            body.append('## Step through'); i += 1
        elif ln.startswith('**Remember:**'):
            fm['remember'] = ln.split(':**', 1)[1].strip(); i += 1
        elif ln.startswith('**Hint:**'):
            check['hint'] = ln.split(':**', 1)[1].strip(); i += 1
        elif ln.startswith('**Question:**'):
            check['q'] = ln.split(':**', 1)[1].strip(); check['options'] = []; i += 1
        elif fm['type'] == 'check' and re.match(r'^- \*\*[A-D]\.\*\* ', ln) and 'q' in check and 'why' not in check:
            t = re.sub(r'^- \*\*[A-D]\.\*\* ', '', ln)
            if t.endswith('(correct)'): check['answer'] = len(check['options']); t = t[:-9].rstrip()
            check['options'].append(t); i += 1
        elif ln.startswith('**Answer:**'):
            i += 1
        elif ln.startswith('**Why:**'):
            check['why'] = ln.split(':**', 1)[1].strip(); i += 1
        elif ln.startswith('**Why not the others:**'):
            check['whyNot'] = [''] * len(check['options']); i += 1
            while i < len(lines) and re.match(r'^- [A-D]: ', lines[i]):
                check['whyNot']['ABCD'.index(lines[i][2])] = lines[i][5:].strip(); i += 1
        elif ln.startswith('*Source: '):
            fm['src'] = ln.strip('*')[len('Source: '):]; i += 1
        elif re.match(r'^\*\*[^*]+\*\*$', ln.strip()) and not ln.strip().endswith('.**'):
            body.append('### ' + ln.strip()[2:-2]); i += 1   # a bold line on its own is a small heading
        else:
            body.append(ln); i += 1
    if figure: fm['figure'] = {'name': slug(sid), **figure}
    if check.get('q'): fm['checks'] = [check]
    text = re.sub(r'\n{3,}', '\n\n', '\n'.join(body)).strip()
    text = text.replace('**Practice launcher**', '')
    return sid, fm, apply_marks(text, marks.get(sid, []))

if out.exists(): shutil.rmtree(out)
order, sections = 0, []
for sec in re.split(r'^### ', deck, flags=re.M)[1:]:
    head, rest = sec.split('\n', 1)
    num, name = re.match(r'4\.(\d+) (.*)', head).groups()
    folder = out / f'{num}-{slug(name)}'
    folder.mkdir(parents=True)
    sections.append({'id': f's{num}', 'title': name, 'folder': folder.name})
    for part in re.split(r'^#### ', rest, flags=re.M)[1:]:
        title, text = part.split('\n', 1)
        order += 1
        sid, fm, body = parse_slide(title.strip(), text)
        fm['order'] = order; fm['section'] = name
        head = '\n'.join(f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in fm.items())
        (folder / f'{order:02d}-{sid}.md').write_text(f'---\n{head}\n---\n\n{body}\n', encoding='utf8')

meta = {'id': 'ch4', 'num': 4, 'title': 'Local Area Networks', 'sections': sections}
(out / 'chapter.json').write_text(json.dumps(meta, indent=2), encoding='utf8')
print(order, 'slides,', len(sections), 'sections ->', out)
