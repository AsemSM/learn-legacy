"""Chapter 4 book questions -> content/ics343/ch4/practice/NN-<id>.json.

Reads the Practice part of the old project's 08-publish/ics343-ch4.md. Kinds: mcq, multi, match (choose per part),
numeric (one or more number parts with a relative tolerance), short (typed text, compared after normalising), written
(model answer points, self-marked). Usage: python scripts/convert_ch4_practice.py [path-to-old-project]
"""
import json, re, sys, pathlib, shutil

root = pathlib.Path(__file__).resolve().parent.parent
old = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent / 'ICS343-Claude-Handover'
src = (old / '08-publish' / 'ics343-ch4.md').read_text(encoding='utf8')
part = src[src.index('## Practice: book questions'):]
out = root / 'content' / 'ics343' / 'ch4' / 'practice'
if out.exists(): shutil.rmtree(out)
out.mkdir(parents=True)

MARK = re.compile(r'^\*\*([A-Z][A-Za-z ]+):\*\*\s?(.*)$')

def blocks(text):
    """Split a question body into {marker: text} plus the meta line."""
    lines = text.strip('\n').split('\n')
    meta, cur, data = lines[0].strip('*'), None, {}
    for ln in lines[1:]:
        m = MARK.match(ln)
        if m: cur = m.group(1); data[cur] = m.group(2); continue
        if ln.startswith('*Source: '): data['Source'] = ln.strip('*')[8:]; cur = None; continue
        if cur: data[cur] += '\n' + ln
    return meta, {k: v.strip() for k, v in data.items()}

n = 0
for sec in re.split(r'^#### ', part, flags=re.M)[1:]:
    head = sec.split('\n', 1)[0]
    num = re.match(r'4\.(\d+)', head).group(1)
    for q in re.split(r'^##### ', sec, flags=re.M)[1:]:
        qid, body = q.split('\n', 1)
        meta, d = blocks(body)
        kind0 = meta.split(' · ')[0]
        key = re.search(r'key question(?: \(([^)]*)\))?', meta)
        out_q = {'id': f'ch4:{qid.strip()}', 'num': qid.strip(), 'section': f's{num}', 'key': bool(key), 'keyNote': key.group(1) if key and key.group(1) else '',
                 'book': d.get('Book wording', ''), 'explanation': d.get('Explanation', ''), 'note': d.get('Note', ''), 'src': d.get('Source', '')}
        prompt = d['Question']
        opts = re.findall(r'^- \*\*([A-F])\.\*\* (.*?)(  \(correct\))?$', prompt, flags=re.M)
        prompt = re.sub(r'^- \*\*[A-F]\.\*\* .*$\n?', '', prompt, flags=re.M).strip()
        out_q['prompt'] = prompt
        if opts:
            out_q['options'] = [o[1] for o in opts]
            correct = [i for i, o in enumerate(opts) if o[2]]
            if kind0 == 'multi': out_q.update(kind='multi', answers=correct)
            else:
                out_q.update(kind='mcq', answer=correct[0])
                wn = dict(re.findall(r'^- ([A-F]): (.*)$', d.get('Why not the others', ''), flags=re.M))
                out_q['whyNot'] = [wn.get('ABCDEF'[i], '') for i in range(len(opts))]
        elif 'Parts and answers' in d:
            parts = re.findall(r'^- (.*?): \*\*(.*)\*\*$', d['Parts and answers'], flags=re.M)
            if all('(choices:' in a for _, a in parts):
                ans = [re.sub(r'\s*\(choices:.*\)$', '', a).strip() for _, a in parts]
                choices = list(dict.fromkeys(ans))
                out_q.update(kind='match', parts=[{'label': l, 'answer': a} for (l, _), a in zip(parts, ans)], choices=choices)
            else:
                ps = []
                for l, a in parts:
                    m = re.match(r'([-\d.,]+)(?:\s*\(tolerance ([\d.]+)\))?', a)
                    ps.append({'label': l, 'answer': float(m.group(1).replace(',', '')), 'tol': float(m.group(2) or 0)})
                out_q.update(kind='numeric', parts=ps)
        elif 'Model answer points' in d:
            out_q.update(kind='written', points=re.findall(r'^- (.*)$', d['Model answer points'], flags=re.M), model=d.get('Model answer', ''))
        else:
            a = d['Answer']
            m = re.match(r'^`([^`]*)`\s*(.*)$', a)
            val, unit = (m.group(1), m.group(2).strip()) if m else (a, '')
            if re.fullmatch(r'-?[\d.]+', val):
                out_q.update(kind='numeric', parts=[{'label': f'Answer{f" ({unit})" if unit else ""}', 'answer': float(val), 'tol': 0.01}])
            else:
                out_q.update(kind='short', answer=val)
        n += 1
        (out / f'{n:02d}-{qid.strip()}.json').write_text(json.dumps(out_q, ensure_ascii=False, indent=1), encoding='utf8')
print(n, 'questions ->', out)
