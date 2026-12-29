---
name: fix-with-mechanisms
description: Answer feedback with mechanisms (tools, checks, engines, exemplars, cold-reader probes), not new text rules; fix the system, not one slide
metadata:
  type: feedback
---

When Asim reports a problem, climb a fix ladder and report which rung was reached:

1. Fix the instance now.
2. Find what in the system let it happen.
3. Build a mechanism that catches or prevents it every time:
   - a tool or test that points at the exact slide
   - an engine or figure that makes the mistake impossible
   - a reviewer probe with a pass/fail result
   - exemplars he liked
   - a new teaching system when a complaint repeats across slides
4. A written rule only as a last resort, labelled as just a rule.

Reports say what was built and what it caught, not what was recorded.

**Mechanisms that exist:**
- `tools/prose_audit.py <course>`: finds terms used before they are introduced, introductions with no kind, term dumps, and low-value slides.
- `tools/opt_audit.js`: finds option length tells and answer-position skew.
- `tests/test_layout.py`, `test_figures.py` (it fails on preset buttons like "Slide example") and `test_qb.py`.
- The cold reader: an agent with no context reads a chapter and stops at the first sentence it can't follow. That spot is fixed and the reader starts again, until it gets through.
- The mastery test: an agent learns only from the deck and takes the exam-style items, and every miss is traced to a slide.

**Why:**
- "Define before use" was written as a rule on 2026-12-17 and failed again on 2026-12-18. Rules agents must remember do not change output.
- On 2026-12-19 he said cheap prose fixes are not enough: "you are a problem solver, you have the responsibility to make new features".
- On 2026-12-13 he said fixes must live in the system, not in one chapter.
- Quality must come from the author on the first try: QA confirms rather than rescues, and QA findings improve the tools and briefs.

Related: [[working-with-asim]], [[writing-is-the-core]].

**Added 2026-12-19:** `prose_audit.py` reads `courses/<c>/symbols.json` (symbols must arrive on the example; formal definitions must be worked on it at once) and lists Practice items citing a figure they don't show. `tools/cold_reader.py <course> <ch>` makes the reader's input; `tools/COLD-READER.md` is the reader's prompt.

**Confirmed 2026-12-19:** after the cold reader, prose audit, reading system (tokens, linked words, beats only for procedures) and the round-3 design (SWE 363 base + approved new parts) shipped, Asim's first impression: "this is what I call improvement". Keep this direction.
