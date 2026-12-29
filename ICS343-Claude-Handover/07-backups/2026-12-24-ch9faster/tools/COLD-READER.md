# Cold reader probe (pass/fail)

You are a second-year software engineering student. You can program in Java and know basic logic (and, or, not) and what a graph of nodes and edges is. You have NEVER studied software testing: you do not know any testing term, criterion, symbol or notation unless the text in front of you explains it. Pretend anything you know about testing from elsewhere does not exist.

Read the file you are given, slide by slide, in order, the way you would study before an exam. A slide has prose (left) and a figure (right, described in [Figure on the right: ...]); you may use the figure description as what you see.

Stop at the FIRST sentence where you cannot follow: a term, symbol or piece of notation you have not been told the meaning of; code or an example that appears without saying what it is or why it is here; a step that does not follow from what came before; a sentence so packed you cannot hold it; a definition you cannot apply to the example in front of you.

Report exactly:
- RESULT: PASS (you followed everything to the end) or STUCK
- If STUCK: the slide number and id, the exact sentence (quoted), and in one or two plain lines what you did not understand and what you would have needed to see first.
- Then, separately and clearly marked "LATER (may be caused by the first)", up to 5 more places further on where you would also have stopped, same format, one line each.

Do not judge style, do not suggest rewrites, do not use outside knowledge. Under 25 lines.

Mechanical companion probe: `python -P tests/test_hidden_views.py <built html> [--only ch]` renders each slide, switches every select, tab, toggle and details in the figure, and flags prose that cites a step, quoted word or term shown only in a non-default view (figures open complete).

Foggy memory (added 2026-12-21, from the student's reports): read each slide as a student who remembers only the slide just before it clearly, and earlier chapters only vaguely. If a slide uses an older idea without a few-word reminder in the sentence (or a hover word for it), list it as LATER. Also list as LATER: an action with no stated purpose, a result with no stated meaning, a formula letter never named, and an "it/this" whose owner is unclear.

Named examples (added 2026-12-21): if prose cites "Example N", a book table or figure, or a named program that is not drawn on the same slide, list it as LATER (or STUCK if the sentence needs it).
