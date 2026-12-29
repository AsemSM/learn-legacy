"""Notation lint for courses that use systems/reading (run by tools/build.py; also alone: python tools/notation_lint.py <course>).

Two checks, reported as build warnings with the chapter and slide id:
  1. Unmarked notation: prose (idea, ex, key) that holds notation outside a notation token <span class="nt" data-k="...">:
     logic operators (∧ ∨ ¬ ⊕ ↔ →), comparisons (a < b, m >= n*o), set braces {...}, path brackets [1, 2, 4],
     def( / use( / du(, a subscripted symbol (p<sub>c</sub>), and every symbol in the course's symbols.json
     (tools/prose_audit.py's list: TR, P, p, C, C_p, c_i, p_c, ...). Code (<code>, <pre>) is not notation.
  2. Glossary: every token kind, every symbol token, every term peek (.tm data-t) and every symbols.json symbol needs an
     entry in the course glossary (course.json "glossary": kinds and terms), or the reader's peek would be empty.
"""
import os, re, json, html as H

OPS = re.compile(r'[∧∨¬⊕↔→]')
CMP = re.compile(r'(?<![\w.])[A-Za-z]\w*(?:\s*\(\s*\w*\s*\))?\s*(?:<=|>=|!=|==|<|>|≠|≥|≤)\s*[\w*]+')
SETB = re.compile(r'\{[^{}]{1,60}\}')
PATH = re.compile(r'\[\s*\w+(?:\s*,\s*\w+)+\s*\]')
DEFU = re.compile(r'\b(?:def|use|du)\s*\(')
SUBH = re.compile(r'(?<![\w>])[A-Za-z]<sub>')
NT = re.compile(r'<span class="nt"[^>]*>(?:(?!<span class="nt").)*?</span>', re.S)
CODE = re.compile(r'<(code|pre)\b[^>]*>.*?</\1>', re.S)
TM = re.compile(r'<span class="(?:lk )?tm"[^>]*>.*?</span>', re.S)   # a glossary term peek is marked already


def strip(h):
    h = TM.sub(' ', CODE.sub(' ', h))
    while True:
        n = NT.sub(' ', h)
        if n == h: break
        h = n
    return h


def sym_key(inner):
    k = re.sub(r'<sub>(.*?)</sub>', r'_\1', inner)
    return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]*>', '', k))).strip()


def term_of(G, key):
    if key in G: return G[key]
    n = re.sub(r'\s+', '', key)
    if n in G: return G[n]
    for v in G.values():
        m = v.get('match') if isinstance(v, dict) else None
        if m:
            try:
                if re.search(m, key): return v
            except re.error: pass
    return None


def lint(cdir, C, X, chapters, warn, check_syms=True):
    """X: the build's extract output {chid: {slides: [{id, prose, q, ...}]}}"""
    gp = os.path.join(cdir, C['glossary']) if C.get('glossary') else None
    G0 = json.load(open(gp, encoding='utf-8')) if gp and os.path.isfile(gp) else {}
    terms, kinds = (G0.get('terms') or ({} if 'kinds' in G0 else G0)), G0.get('kinds') or {}
    sp = os.path.join(cdir, 'symbols.json')
    syms = json.load(open(sp, encoding='utf-8')).get('symbols', []) if os.path.isfile(sp) else []
    sym_res = [(s['sym'], re.compile(s['re'])) for s in syms if s.get('re')]
    n_unmarked = 0
    for s in (syms if check_syms else []):
        if not term_of(terms, s['sym']): warn(f"glossary: symbol {s['sym']} ({s.get('plain', '')}) from symbols.json has no glossary entry")
    for chid in chapters:
        for sl in X[chid]['slides']:
            raw = sl.get('prose') or ''
            if not raw.strip() or sl.get('q'): continue
            where = f"{chid}:{sl.get('id') or sl['k'] + 1}"
            # glossary: tokens and term peeks
            for m in re.finditer(r'<span class="nt" data-k="(\w+)"[^>]*>(.*?)</span>', raw, re.S):
                k, inner = m.group(1), m.group(2)
                if k not in kinds: warn(f'{where}: notation kind "{k}" has no glossary kinds entry')
                if k == 'sym':
                    t = re.search(r'data-t="([^"]+)"', m.group(0))
                    key = t.group(1) if t else sym_key(inner)
                    if not term_of(terms, key): warn(f'{where}: symbol {key} has no glossary entry')
            for t in re.findall(r'class="[^"]*\btm\b[^"]*"[^>]*data-t="([^"]+)"', raw):
                if not term_of(terms, H.unescape(t)): warn(f'{where}: term "{t}" has no glossary entry')
            # unmarked notation
            h = strip(raw)
            hits = []
            for m in SUBH.finditer(h): hits.append(h[m.start():m.start() + 14])
            txt = H.unescape(re.sub(r'<[^>]*>', ' ', h))
            for rx in (OPS, CMP, SETB, PATH, DEFU):
                for m in rx.finditer(txt): hits.append(m.group(0))
            for name, rx in sym_res:
                for m in rx.finditer(txt): hits.append(name)
            if hits:
                seen = []
                for x in hits:
                    x = re.sub(r'\s+', ' ', x).strip()
                    if x not in seen: seen.append(x)
                n_unmarked += len(seen)
                warn(f"{where}: unmarked notation ({len(seen)}): " + ' | '.join(seen[:8]) + (' ...' if len(seen) > 8 else ''))
    return n_unmarked


BEAT = re.compile(r'<li class="beat"([^>]*)>(.*?)</li>', re.S)


def beats_check(chid, slides, warn, limit=0.35):
    """Beats are a tool for procedures and multi-step worked examples, not a slide template. Warns when more than
    `limit` of a chapter's teaching slides use beats, and on a beat slide whose beats are mostly one or two sentences of
    exposition that change nothing in the figure (no data-show, data-build or data-press) and show no worked step
    (no displayed line of notation, no numbered list). Returns (beat slides, teaching)."""
    teach = [sl for sl in slides if not sl.get('q') and not sl.get('hero') and not sl.get('finish') and (sl.get('prose') or '').strip()]
    with_beats = [sl for sl in teach if 'class="beats"' in (sl.get('prose') or '')]
    if teach and len(with_beats) / len(teach) > limit:
        warn(f"{chid}: {len(with_beats)} of {len(teach)} teaching slides ({round(100 * len(with_beats) / len(teach))}%) use beats, over {round(100 * limit)}%: "
             "beats are a tool for procedures and worked examples, not a slide template; write the others as prose")
    for sl in with_beats:
        bs = BEAT.findall(sl['prose'])
        plain = 0
        for attrs, body in bs:
            changes = re.search(r'data-(show|build|press)="[^"]+"', attrs) or re.search(r'class="nt-disp"|<ol\b', body)   # a figure change or a worked step on display
            txt = re.sub(r'<[^>]*>', ' ', re.sub(r'<p class="bt">.*?</p>', ' ', body, flags=re.S))
            sentences = len([x for x in re.split(r'(?<=[.!?])\s+', txt.strip()) if x.strip()])
            if not changes and sentences <= 2: plain += 1
        if bs and plain * 2 > len(bs):
            warn(f"{chid}:{sl.get('id')}: {plain} of {len(bs)} beats are short exposition with no figure change; this slide reads better as prose")
    return len(with_beats), len(teach)


if __name__ == '__main__':
    import sys
    R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sys.path.insert(0, os.path.join(R, 'tools'))
    import build as B
    _, rep = B.build(sys.argv[1], check_only=True)
    ws = [w for w in rep.get('warnings', []) if 'notation' in w or 'glossary' in w]
    print('\n'.join(ws)); print(len(ws), 'notation warnings')
