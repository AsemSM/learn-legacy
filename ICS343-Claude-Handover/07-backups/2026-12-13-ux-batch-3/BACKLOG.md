# UX backlog (standing UX agent)

Ranked by impact for a student studying. Each item: what is wrong, where, the fix, the file it needs. Walkthrough script:
`design/ux/batches/walk.py <out> [dark|light|both]` (Course page, slides in all three chapters, a quick check, a Finish slide,
Practice home / section / question / mixed, tutor panel, search, collapsed rail, phone sheet; 1280x860 and 390x844).
Batch screenshots: `design/ux/batches/<n>/before` and `/after`.

Status: DONE (batch n), NEXT (ready, waiting on a file owner), LATER.

## Done in batch 1 (2026-12-13, course.css, shell.html only)
- B1-1 DONE. Phone touch targets under 44 px: top bar pills (40), Show hint (40), Finish slide buttons (42), tutor chips (36)
  and Close (40), sheet chips (36) and Close (40), sheet rows (38). All 44 now. course.css.
- B1-2 DONE. Practice rail: the state dot sat on top of the question number (Q4-3 read as "OQ4-3"). Two rules fought
  (course.css vs a later lesson.css rule); the course.css pair is removed. course.css.
- B1-3 DONE. Tutor panel on a laptop (900 to 1299 px) covered half the slide, cutting the title and the model. The outline
  steps aside and the reading column makes room while the tutor is open. course.css.
- B1-4 DONE. Quick checks in Chapter 3 (60 checks) drew two rows of dots on desktop and three on the phone above the
  question. Long rows shrink on desktop; on the phone they hide when there are more than 16 (the count is in the line above). course.css.
- B1-5 DONE. Phone sheet header: "Lesson contents" broke onto two lines next to a two-line "Dark theme" pill. The theme
  switch is now the same sun/moon icon as the top bar. shell.html, course.css.
- B1-6 DONE. Theme switch inside Claude's frame only showed the quick fade (no View Transitions API there). New circle
  reveal that needs no API: a disc in the new theme's page colour grows from the button, the theme swaps underneath with
  transitions off, then the disc fades out. Reduced motion stays instant; the pre-paint script is unchanged, so no flash.
  Covered by tests/test_theme.py (runs once with the API deleted). shell.html, course.css.

## Done in batch 2 (2026-12-13, qbank.js, course.css)
- B2-2 DONE (was Next 2). Show hint sat alone in an empty right column on desktop. Before an answer the check is one column
  and Show hint sits under the options; after an answer the feedback column returns beside them. course.css (:has).
- B2-4 DONE (was Next 4). Practice rail chapter rows drew a ring square and a number; now one numbered tile (filled for the
  open chapter). The question-row state dot no longer covers the number (a course.css rule had won over lesson.css). qbank.js, course.css.
- B2-6 DONE for Practice (was Next 6). Book and practice source lines drop slide file names and the edition
  ("Book, Ch. 4, Q4-3", "Written for this deck from Ch4 slides, slide 7"); the full text is the tooltip. qbank.js srcShort.
- B2-7 DONE (was Next 7). The theme disc is frosted (84% of the new page colour over a 14 px blur) instead of flat, so the
  page stays visible as a shape while the colours change. course.css.

## Next (needs engine.js, after the notes agent is done)
- 6b. Quick checks render their source line in engine.js srcLine(s): reuse the same short form (drop "(...pdf)" and
  "(Forouzan ...)", full text as title). Copy srcShort from qbank.js or expose QBK.srcShort.
1. Quick-check eyebrow and slide-kind labels still use middle dots ("Quick check 1 of 60 · Basics and framing",
   "Check · frame length" in the rail). Use a comma or two elements. engine.js renderCheck, rail item titles. test_course
   checks the eyebrow start, which stays the same.
3. Finish slide: "Up next" uses the old hollow square chapter icon; "Practice Chapter N" floats alone under the key points.
   Use the course page chapter tile (number in a square) and move Practice into the score card row. engine.js renderFinish.
5. Search: a one-word search shows every slide of a matching section, not just the hits; "collision" lists 15 rows of
   Random access. Show hits only, with the section as a small label. engine.js outline().

## Later
8. Tutor panel: the empty state repeats "The tutor works when this page is open inside the Claude app" every time outside
   Claude; show it once. tutor2.js (owner: tutor agent).
9. Course page: chapter cards say "1 of 234 slides seen"; add a "checks right first try" ring only if Asim asks; keep it calm.
10. Collapsed rail: the course button and the section rings have no labels on touch devices (tooltips are hover only).
    Long-press label or show numbers with names on the phone sheet only. engine.js.
11. Keyboard focus: the course page cards and the Practice list cards rely on the global ring; check contrast of the ring
    on the accent-soft hero card in light theme.
12. Light theme: the KEY marker and the amber Partly state are close in hue on the question cards; check side by side.
