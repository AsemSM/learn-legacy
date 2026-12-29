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
import os, re, subprocess, sys, tempfile, collections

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
August September October November December Sure Imagine Suppose Picture Start Finish Back""".split())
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
            if title.startswith("Practice from the book") or "Jump to the slide" in title:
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


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        print(__doc__); sys.exit(1)
    course = a[0]
    md = a[a.index("--md") + 1] if "--md" in a else None
    out = a[a.index("--out") + 1] if "--out" in a else None
    chs = [x for x in a[1:] if not x.startswith("--") and x not in (md, out)]
    chs = set(chs[0].split(",")) if chs else None
    text = render(course, audit(course, chs, md))
    if out:
        open(out, "w", encoding="utf-8").write(text); print("wrote", out)
    else:
        sys.stdout.reconfigure(encoding="utf-8"); print(text)
