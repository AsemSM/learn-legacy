# UX backlog (standing UX agent)

## Activities shape (agreed 2026-12-13; for the content agent writing class activities into ch3/ch4/ch6 questions.js)
Class-activity practice items go in the same `QB` array as the book questions of that chapter, with two extra fields.
Practice gathers every item with `act` into one section per chapter, **Class activities**, after the chapter's own sections.
They do not appear on the "Practice from the book" slides.

```js
{id:'CA4-SW1',            // unique, letters, digits and dashes only (it is used in #q-<id> links): CA<chapter>-<activity code><n>
 label:'Switch 1',         // what the card and the strip show, at most 10 characters: the professor's code ('A2', 'C1') or a short name
 act:'Be the switch',      // the activity's name as on the slide ('A2', 'Class activity C1', 'Be the switch'); shown on the card
 src:'Ch4 slides (261-Ch04-LANs.pdf), slide 31, class activity "Be the switch"',  // same style as book sources; Practice shortens it
 sec:7,                    // chapter-local section of the slide the activity is on (the "Lesson slides" link goes there)
 kind:'mcq',               // any existing kind: mcq, tf, multi, fill, type, order, written, or a system kind (ports)
 form:'Class activity: compute',  // shown under "From the book" on the question page
 prompt:'<p>...</p>', /* the kind's own fields: o + a, parts, items, ... */ why:'<p>...</p>',
 imp:true, keyWhy:'...'    // optional, as for book questions
}
```
- One activity can be several items (one per step or per figure): same `act`, labels 'A2 a', 'A2 b' or 'Switch 1', 'Switch 2'.
- Keep the professor's figures, labels and values (exam questions come from them). No new kinds needed.
- Order inside the section = order in the array, so list them in slide order.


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

## Done in batch 3 (2026-12-13, qbank.js, course.css, lesson.css, tests), grouped by root cause
- Root cause "one mark per item, no limit": the Practice meter drew one segment per question (465 px with 90 questions,
  phone overflow). System fix: segments up to 40, a proportional bar above (qbank meter, RULES 9).
- Root cause "controls sized per screen": .ctl buttons were 42 px in lesson.css; now 44 px at the source (RULES 11).
- Root cause "no global motion rule": a course-page fade ran under reduced motion. One global reduced-motion rule (RULES 14).
- Root cause "fixed bars cover scrolled-to content": html scroll-padding equals the bar heights (RULES 18); fixed a phone
  case where the question card's Lesson slides button sat under the bottom bar.
- Class activities in Practice: one section per chapter after its own sections, from items with act and QB_INFO.acts refs;
  borrowed book items stay on their own section and on their book slide; each question counted once in totals and filters;
  activity name on cards (only when the label does not already say it); per-item hint as a quiet disclosure; ansFrom
  'slides' text; "The activity slide" link via slideId (qbank.js, RULES 16).
- Checks added: tests/test_ux.py (R1 contrast, R2 targets, R3 lint, R4 focus and keyboard, R5 motion, R6 names, R7
  activities, --perf). RULES.md written. Perceived performance at 4x CPU on a phone: first paint 0.3 to 0.7 s, DOM ready 0.9
  to 2.2 s, long tasks 0.6 to 2.0 s (first load slowest).

## Next, engine.js / build.py (after the notes agent)
- Adopt the quick-check v2 layout (explore/quick-check/DECISION.md): 2x2 options on desktop, feedback band under them,
  hint as a disclosure, "Check 1 of 13" text instead of the dots. renderCheck + lesson.css.
- Slide titles "Check · name" and "Practice · name" render with a middle dot (rail, course page hero). Render as two
  elements or "Check: name" in the engine; then drop the allowlist in test_ux R3.
- Performance: the boot long task (0.6 to 2 s at 4x CPU) is the chapter packages and the outline. Build the rail lazily
  (only the open chapter), defer qbank's slide splicing work, and lazy-load MathJax. engine.js, build.py.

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
