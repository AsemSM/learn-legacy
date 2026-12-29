# Redesign, December 2026: directions and corrections (phase 1, no shared files edited)

Read in this order:
1. `AUDIT.md`: every problem found in the SWE 363 build, with shots and severity, and what to keep.
2. `DIRECTIONS.md`: three directions grounded in named systems; A ("Paper and ink") is recommended.
3. `PLAN.md`: corrections that can ship now (C1 to C12) and the token-first plan for A.

Mockups of Direction A (static HTML, real SWE 326 content, open directly in a browser, work offline):
- `01-reading-slide.html`: deck 7's last-defs and first-uses (Example 2), with a Show control on the graph.
- `02-problem-set.html`: book exercise 8.1 Q4 (ii), paper mode, step reveal (the button works), the truth table.
- `03-sketch-pad.html`: book exercise 7.3 Q1 (a), a sketch after the structural check.
- `04-practice.html`: the Practice list.
- `05-home.html`: the course home.
Add `?theme=dark` for dark, `?look=baseline` for the same page in today's Classic grey values.

Shared mockup files: `tokens.css` (Direction A tokens), `shell.css`, `practice.css`, `lists.css`, `shell.js`, `baseline.css`.

Shots: `shots/before/` (the live product), `shots/after/` (mockups, offline, three sizes), `shots/compare/` (baseline left, proposed right), contact sheets in `shots/`.
Tools: `tools/shoot.py` (mockup shots), `tools/compare.py` (side by side), `tools/contrast.py` (WCAG and APCA for the tokens).

## Phase 2 (2026-12-18): shipped
- C1 to C9 in `design/lesson.css`, `engine/course.css`, `systems/ui-palette/palette.js`, `design/tutor2.js`, `engine/shell.html` (C4 done in CSS only: no `qbank.js` or `mockexam.js` edits while the test-practice agent works there). Control boundaries go through `--line-ctl` on the ring shadow, the real edge of `.search`, `input.in`, `select.in`, textarea and the Look select.
- Bare figure panels: the themed `.panel` rules in `lesson.css` and the glass look skip any `.panel` with a `*-bare` class (`:not(:where([class*="-bare"]))`, no specificity change), so `figures.js`'s `.fk-bare` works in light theme; web-live's own `.wl-bare` rule still applies.
- Token switch: `design/tokens.css` (Direction A as an alias layer under `html.look-ink`), `design/fonts-ink.html`, `tools/build.py` (course.json `"look"` adds `look-<name>` and loads the tokens and fonts). On for swe326 only.
- New check: `tests/test_ink.py <course>` (R8 lining numerals and inline Literata, R9 control boundaries 3:1, R11 small text APCA Lc 55, R12 tracked capitals).
- Literata inline: `tools/inline_fonts.py` writes `design/fonts-ink.html` once the two Latin WOFF2 files are in `design/fonts/`. Until then swe326 loads Literata from the web like the other courses.
- Before and after, one SWE 363 slide: `shots/phase2/363-order-rule-<theme>-before-after.png`.
Backups: `../07-backups/2026-12-18-redesign/`.
- Later in phase 2: control rings use `--line-ctl` (lesson.css ring shadow, `.search`, the Look select, web-live selects); journey pill uses `--fill` (course.css); problem-set sheet anchors land 12 px under the sticky strip at every width (`qbank.js` bkSheetTo, the bar height is read at jump time). Tests green: test_layout and test_course for swe363, swe316, swe326; test_ink green for swe316, 6 known R11 items left in swe363 and 1 in swe326 (see PLAN follow-ups in the report).
