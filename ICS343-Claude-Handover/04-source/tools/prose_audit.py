"""Prose audit: turns the recurring writing complaints into a check that runs, instead of a rule agents must remember.

usage: python tools/prose_audit.py <course> [ch5,ch7] [--md <export dir>] [--out report.md]

It reads the Markdown export (tools/export_md.py) and walks the slides in deck order, carrying what has been
defined from chapter to chapter. It reports four things a reader feels but a rule list does not catch:

  1. Used before introduced: a term (bold term, acronym, tech name, code identifier) appears in the prose on an
     earlier slide than the one that introduces it, or is never introduced at all.
  2. No kind: the introducing sentence never says what kind of thing it is (library, middleware, header, method...).
  3. Term dumps: one sentence that drops 4 or more not-yet-introduced terms at once.
  4. Low value: long slides with no number, no code, no example and nothing newly introduced; filler phrases.

It is a heuristic finder, not a judge: every hit is a place for a human or agent to look, ranked so the worst come
first. Introduction = the term is bold on that slide, or a sentence says "X is/are/means/stands for", "X, a ...",
"a ... called X" or "X (...)" followed by is. Proper names inside the running example count as terms too, because
a name the reader has never met ("Sue Black") is exactly the kind of thing that stops them.
"""
import os, re, subprocess, sys, tempfile, collections, json

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KIND = r"(library|package|module|framework|middleware|function|method|hook|component|object|class|array|string|number|" \
       r"header|format|language|protocol|tool|command|program|server|client|database|collection|document|field|" \
       r"variable|parameter|argument|property|attribute|key|value|token|file|folder|route|path|request|response|" \
       r"status code|code|operator|event|handler|callback|promise|query|schema|model|API|service|browser|stack|" \
       r"keyword|statement|expression|syntax|rule|graph|node|edge|criterion|set|table|test|requirement|technique|" \
       r"process|step|list|map|name|text|record|algorithm|signature|hash|engine|editor|shell|extension)"
FILLER = ["let's", "in this section", "as we saw", "it's worth noting", "it is worth noting", "now that we",
          "dive into", "journey", "in summary", "at the end of the day", "simply put", "basically", "of course,",
          "as mentioned", "we will now", "it is important to note", "keep in mind that"]
COMMON = set("""The This That These Those It Its A An In On At For From With Without When While If Then Else Each Every
All Some Any No Not Both Either Neither One Two Three Four Five First Second Third Next Last Here There What Which Who
Why How Where Your You We They He She Our Their Part Chapter Remember Example Note Try Watch Click Press Type Read
Before After Now Only Also But And Or So Because Since Until Once Add Make Open Close Run Send Use See Look Pick Change
Yes True False Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July
August September October November December Sure Imagine Suppose Picture Start Finish Back
Node Nodes Line Lines Step Steps Switch None Edge Edges Path Paths Row Rows Test Tests Table Graph Graphs Code Input Inputs
Output Data Call Calls Objects Object Coupling Rule Rules Section Factor Task Part Word Phase Relative Structure Value Values
Why Answer Question Correct Explanation Select Put List Name Say Check Find Draw Show Give Write Count Pick Meaning Serves
Can Does Is Are Do Has Needs Term""".split())
NOT_TERMS = {"OK", "ID", "AM", "PM", "UI", "I", "A", "US", "UK", "TV", "PC", "AI"}


def export(course, md_dir):
    if md_dir:
        return md_dir
    out = tempfile.mkdtemp(prefix="prose_audit_")
    subprocess.run([sys.executable, os.path.join(R, "tools", "export_md.py"), course, "--out-dir", out],
                   check=True, capture_output=True)
    return out


def slides_of(md_text):
    """[(title, id, body)] for teaching content only (stops at the Practice part)."""
    md_text = md_text.split("\n## Practice", 1)[0]
    out = []
    for blk in re.split(r"\n#### ", md_text)[1:]:
        title, _, rest = blk.partition("\n")
        m = re.search(r"id `([^`]+)`", rest)
        sid = m.group(1) if m else title
        keep = []
        for ln in rest.split("\n"):
            s = ln.strip()
            if s.startswith("*Label:") or s.startswith("**Interactive model") or s.startswith("*Part of"):
                continue
            keep.append(ln)
        out.append((title.strip(), sid, "\n".join(keep)))
    return out


def sentences(text):
    text = re.sub(r"\s+", " ", text)
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+(?=[A-Z`*\"(])", text) if s.strip()]


def terms_in(sentence):
    """Candidate terms in one sentence: bold phrases, acronyms, code identifiers, mid-sentence capitalised names."""
    found = []
    for b in re.findall(r"\*\*([^*]{2,40}?)\*\*", sentence):
        if not b.endswith((":", ".")) and not re.match(r"(Remember|Part [A-Z]|The |Note|Example|Try|After)", b):
            found.append(b.strip())
    for a in re.findall(r"\b([A-Z][A-Z0-9]{1,6})s?\b", re.sub(r"`[^`]*`", " ", sentence)):
        if a not in NOT_TERMS and not a.isdigit() and not re.fullmatch(r"[A-Z]\d+|W\d+", a):
            found.append(a)
    for c in re.findall(r"`([A-Za-z_$][\w$.]*[\w$])(?:\(\))?`", sentence):
        if len(c) > 2 and not c.isupper():
            found.append(c)
    if '|' in sentence:
        return found
    plain = re.sub(r"`[^`]*`|\*\*[^*]*\*\*", " ", sentence)
    words = plain.split()
    for i, w in enumerate(words[1:], 1):
        w2 = w.strip(".,;:!?()\"'")
        if re.fullmatch(r"[A-Z][a-z]+(?:[A-Z][a-z]+)*", w2) and w2 not in COMMON and not words[i - 1].endswith((".", ":")):
            found.append(w2)
    return found


def introduces(term, sentence):
    t = re.escape(term)
    if re.search(r"\*\*" + t + r"\*\*", sentence, re.I):
        return True
    pats = [t + r"`?\s*\((the|a|an)\s", t + r"`?\)?\s*(\([^)]*\)\s*)?(is|are|means|stands for|refers to|names|holds)\b",
            t + r"`?,\s*(a|an|the)\s", r"\b(a|an|the)\s[\w\s-]{0,40}\s(called|named)\s`?" + t,
            r"\bcalled\s`?" + t]
    pats += [r"\*\*[^*]*\(" + t + r"\)[^*]*\*\*", r"\*\*[^*]+\*\*\s*\(" + t + r"\)", r"\*\*" + t + r"\*\*\s*\("]
    return any(re.search(p, sentence, re.I) for p in pats)


def audit(course, chapters, md_dir):
    d = export(course, md_dir)
    files = sorted(f for f in os.listdir(d) if f.startswith(course + "-ch") or f.startswith(course + "-review"))
    order = {f: i for i, f in enumerate(files)}
    import json
    cj = json.load(open(os.path.join(R, "courses", course, "course.json"), encoding="utf-8"))
    seq = [course + "-" + c + ".md" for c in cj.get("chapters", []) if os.path.exists(os.path.join(d, course + "-" + c + ".md"))]
    known = {}          # term(lower) -> where introduced
    report = []
    for f in seq:
        ch = f[len(course) + 1:-3]
        sl = slides_of(open(os.path.join(d, f), encoding="utf-8").read())
        first_use = collections.OrderedDict()   # term -> (slide index, title, sentence)
        intro = {}                              # term -> (slide index, title, sentence)
        dumps, low, fill = [], [], []
        for i, (title, sid, body) in enumerate(sl):
            new_here = 0
            if title.startswith("Practice from the book") or "Jump to the slide" in title or "What you will be able to do" in body:
                continue
            for s in sentences(body):
                ts = terms_in(s)
                undefined_now = []
                for t in ts:
                    k = t.lower()
                    if k in known or k in intro:
                        continue
                    if introduces(t, s):
                        intro[k] = (i, title, s)
                        new_here += 1
                    else:
                        first_use.setdefault(k, (i, title, s, t))
                        undefined_now.append(t)
                if len(set(undefined_now)) >= 4:
                    dumps.append((i, title, s, sorted(set(undefined_now))))
                low_s = s.lower()
                for ph in FILLER:
                    if ph in low_s:
                        fill.append((i, title, ph, s))
            words = len(re.findall(r"\w+", body))
            has_num = bool(re.search(r"\b\d", body))
            has_code = "`" in body or "```" in body
            has_eg = bool(re.search(r"\b(for example|e\.g\.|such as|here is|imagine|suppose)\b", body, re.I))
            if words > 110 and not (has_num or has_code or has_eg) and new_here == 0:
                low.append((i, title, words))
        late, never, nokind = [], [], []
        for k, (i, title, s, t) in first_use.items():
            if k in intro:
                j, jt, js = intro[k]
                if j > i:
                    late.append((j - i, t, i, title, jt, s))
            else:
                uses = sum(1 for (_, _, b) in sl if re.search(r"\b" + re.escape(t) + r"\b", b))
                never.append((uses, t, i, title, s))
        for k, (j, jt, js) in intro.items():
            if not re.search(KIND, js, re.I):
                nokind.append((j, jt, k, js))
            known[k] = ch + ":" + jt
        for k in first_use:
            known.setdefault(k, ch + ":(used)")
        if chapters and ch not in chapters:
            continue
        report.append((ch, len(sl), sorted(late, reverse=True), sorted(never, reverse=True), nokind, dumps, low, fill))
    return report


CONCRETE = re.compile(r"\d|\[|\{|\b[TF]{2,}\b|\btrue\b|\bfalse\b|\bhere\b|\bon the (example|right|left)\b|\bin the (figure|table|graph)\b", re.I)
DEFN = re.compile(r"^\*\*[^*]{3,60}?\*\*:?|^[A-Z][\w -]{2,40}(Coverage|coverage)\s*\([A-Z]+\)\s*:")


def symbol_audit(course, md_dir):
    """Symbols (courses/<c>/symbols.json) in deck order: (1) first appearance with no gloss or concrete example on that slide;
    (2) a formal definition using symbols that is not followed, on the same slide, by a sentence using one of those symbols
    with concrete values (the definition worked on the example); (3) a symbol back after 10+ slides with no plain words."""
    sp = os.path.join(R, "courses", course, "symbols.json")
    if not os.path.exists(sp):
        return []
    syms = [(x["sym"], re.compile(x["re"]), x["plain"]) for x in json.load(open(sp, encoding="utf-8"))["symbols"]]
    d = export(course, md_dir)
    cj = json.load(open(os.path.join(R, "courses", course, "course.json"), encoding="utf-8"))
    hits, seen, last, n = [], {}, {}, 0
    for c in cj.get("chapters", []):
        f = os.path.join(d, course + "-" + c + ".md")
        if not os.path.exists(f):
            continue
        for title, sid, body in slides_of(open(f, encoding="utf-8").read()):
            if title.startswith("Practice from the book") or "What you will be able to do" in body or title.startswith("Quick check"):
                continue
            n += 1
            ss = sentences(re.sub(r"\*\*Interactive model.*", "", body))
            for k, s in enumerate(ss):
                here = [sym for sym, rx, _ in syms if rx.search(s)]
                for sym in here:
                    plain = next(p for y, _, p in syms if y == sym)
                    gloss = bool(re.search(re.escape(sym) + r"\s*(\(|,\s*(the|a|an)\b|:|=)", s)) or any(re.search(r"\b" + re.escape(w) + r"\b", " ".join(ss[max(0, k - 1):k + 2]), re.I) for w in plain.split()[-1:]) \
                        or "**" + sym + "**" in body.replace(" ", "")
                    if sym not in seen:
                        seen[sym] = (c, title)
                        near = " ".join(ss[max(0, k - 1):k + 2])
                        if not (gloss and CONCRETE.search(re.sub(re.escape(sym), " ", near))):
                            hits.append(("first use without its example", c, title, sym, s))
                    elif n - last.get(sym, n) >= 10 and not gloss:
                        hits.append((f"back after {n - last[sym]} slides with no plain words", c, title, sym, s))
                    last[sym] = n
                if here and DEFN.search(s) and not s.startswith("**Remember") and re.search(r"\b(each|every|all|at least one|contains|for)\b", s, re.I):
                    rest = ss[k + 1:]
                    worked = any(CONCRETE.search(t) and any(rx.search(t) or sym.lower() in t.lower() for sym, rx, _ in syms if sym in here) for t in rest)
                    if not worked:
                        hits.append(("definition not worked on the example", c, title, ", ".join(here), s))
    return hits


def clip(s, n=150):
    s = re.sub(r"\s+", " ", s)
    return s if len(s) <= n else s[:n - 1] + "..."


def render(course, report):
    L = [f"# Prose audit: {course}", "",
         "Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.", ""]
    for ch, n, late, never, nokind, dumps, low, fill in report:
        L += [f"## {ch} ({n} slides)", "",
              f"- used before introduced: {len(late)}  |  never introduced (used 2+ slides): {sum(1 for x in never if x[0] >= 2)}"
              f"  |  introduced without saying what kind of thing: {len(nokind)}  |  term dumps: {len(dumps)}"
              f"  |  long slides with nothing concrete: {len(low)}  |  filler phrases: {len(fill)}", ""]
        if late:
            L.append("**Used before it is introduced** (slides early, term, first use -> introduced on)")
            for gap, t, i, title, jt, s in late[:15]:
                L.append(f"- {gap} slides early: `{t}` on \"{title}\" -> introduced on \"{jt}\". First use: {clip(s)}")
            L.append("")
        nv = [x for x in never if x[0] >= 2]
        if nv:
            L.append("**Never introduced** (slides it appears on, term, first use)")
            for uses, t, i, title, s in nv[:15]:
                L.append(f"- {uses}: `{t}` first on \"{title}\": {clip(s)}")
            L.append("")
        if dumps:
            L.append("**Term dumps** (4+ new terms in one sentence)")
            for i, title, s, ts in dumps[:8]:
                L.append(f"- \"{title}\": {', '.join(ts)}. {clip(s, 120)}")
            L.append("")
        if nokind:
            L.append("**Introduced without its kind** (the sentence never says what kind of thing it is)")
            for j, jt, k, js in nokind[:10]:
                L.append(f"- `{k}` on \"{jt}\": {clip(js, 120)}")
            L.append("")
        if low:
            L.append("**Long slides with no number, code, example or new term** (possible filler)")
            for i, title, w in low:
                L.append(f"- \"{title}\" ({w} words)")
            L.append("")
        if fill:
            L.append("**Filler phrases**")
            for i, title, ph, s in fill[:10]:
                L.append(f"- \"{ph}\" on \"{title}\": {clip(s, 110)}")
            L.append("")
    return "\n".join(L)


def render_symbols(hits):
    if not hits:
        return ""
    L = ["", "## Symbols (courses/<course>/symbols.json)", "",
         "A symbol must arrive on the running example, and each formal definition must be worked on it right away.", ""]
    for kind in ("definition not worked on the example", "first use without its example"):
        hs = [h for h in hits if h[0] == kind]
        if hs:
            L.append(f"**{kind[0].upper() + kind[1:]}** ({len(hs)})")
            L += [f"- {c} \"{t}\": `{sym}`: {clip(s, 130)}" for _, c, t, sym, s in hs]
            L.append("")
    back = [h for h in hits if h[0].startswith("back after")]
    if back:
        L.append(f"**Back after a long gap with no plain words** ({len(back)}, first 12)")
        L += [f"- {c} \"{t}\": `{sym}` ({k}): {clip(s, 100)}" for k, c, t, sym, s in back[:12]]
    return "\n".join(L)


# Placement words: layouts stack on phones, so "the graph on the right" is often false. Name the thing instead.
PLACE = re.compile(
    r"\b(?:on|at|to)\s+the\s+(?:far\s+|top\s+|bottom\s+)?(?:right|left)(?:[- ]hand)?(?:\s+side)?\b"
    r"|\b(?:the|a|an)\s+(?:right|left)(?:[- ]hand)?\s+(?:panel|column|pane|figure|graph|diagram|table|code)\b"
    r"|\b(?:table|figure|graph|diagram|code|snippet|listing|picture|model|widget|list|boxes|box|above|slide|example|sketch|chart|tree|machine|screenshot|call graph)\s+(?:above|below)\b"
    r"|\b(?:shown|drawn|given|listed|written|see|seen|pictured)\s+(?:above|below)\b"
    r"|\b(?:the|this)\s+(?:code|table|figure|graph|diagram|list|model|picture|text)\s+(?:above|below)\b"
    r"|\b(?:above|below)\s+(?:code|table|figure|graph|diagram|picture)\b", re.I)
# fine: positions inside a notation ("x on the left of =", "left side of the assignment", "left-hand side of ->")
PLACE_OK = re.compile(r"(?:left|right)(?:[- ]hand)?\s+(?:side\s+)?of\s+(?:the\s+)?(?:=|->|:=|assignment|arrow|equals|colon|operator|comparison|production|rule|<-|\u2192)"
                      r"|\bon\s+the\s+(?:left|right)\s+of\s+(?:the\s+)?(?:=|->|:=|assignment|arrow|equals|colon|operator)", re.I)


def placement_audit(course, md_dir):
    """Slide prose that says where a figure sits on the page. Returns [(chapter, slide id, sentence)]."""
    d = export(course, md_dir)
    cj = json.load(open(os.path.join(R, "courses", course, "course.json"), encoding="utf-8"))
    hits = []
    for c in cj.get("chapters", []):
        f = os.path.join(d, course + "-" + c + ".md")
        if not os.path.exists(f):
            continue
        for title, sid, body in slides_of(open(f, encoding="utf-8").read()):
            for s in sentences(body):
                if PLACE.search(s) and not PLACE_OK.search(s):
                    hits.append((c, sid, s))
    return hits


def render_placement(hits):
    if not hits:
        return ""
    L = ["", "## Placement words (the layout stacks on phones, so say what the thing is, not where it sits)", ""]
    L += [f"- {c} `{sid}`: {clip(s, 160)}" for c, sid, s in hits]
    return "\n".join(L) + "\n"


def standalone(course):
    r = subprocess.run([sys.executable, "-P", os.path.join(R, "tools", "build.py"), course, "--check"], capture_output=True, text=True, encoding="utf-8")
    ws = [ln.strip() for ln in (r.stdout + r.stderr).splitlines() if "shows no figure" in ln]
    return ("\n## Standalone (items that cite a figure, code or table they do not show)\n\n" + "\n".join("- " + w.replace("warning: ", "") for w in ws) + "\n") if ws else ""


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        print(__doc__); sys.exit(1)
    course = a[0]
    md = a[a.index("--md") + 1] if "--md" in a else None
    out = a[a.index("--out") + 1] if "--out" in a else None
    chs = [x for x in a[1:] if not x.startswith("--") and x not in (md, out)]
    chs = set(chs[0].split(",")) if chs else None
    md = export(course, md)
    text = render(course, audit(course, chs, md)) + render_symbols([h for h in symbol_audit(course, md) if not chs or h[1] in chs]) + render_placement([h for h in placement_audit(course, md) if not chs or h[0] in chs]) + standalone(course)
    if out:
        open(out, "w", encoding="utf-8").write(text); print("wrote", out)
    else:
        sys.stdout.reconfigure(encoding="utf-8"); print(text)
