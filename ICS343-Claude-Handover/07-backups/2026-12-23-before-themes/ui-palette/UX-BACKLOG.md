# UX backlog: SWE 363 deck (standing UX agent)

Walk: home, chapter, slides with live panels (JS, React, server), quick check wrong then right, Practice home with
"Mistakes you repeat" (seeded), a Practice question, Booklet sets, Mock final first screen, chapter 9 Exam-eve review.
Classic grey and Dark glass, 1600x900 and 390x844. Script: scratch `walk.py`, shots in 08-publish/design/ux1/before and /after.
Top bar shots: 08-publish/design/ux1/bar-pre (pre round 3), bar-r3 (black band), bar-after; bar-zoom-compare.png.
Backups: 07-backups/2026-12-17-ux/.

## Done (batch 1, 2026-12-17), ranked by harm to a studying student
1. Dark glass top bar was a solid black band on desktop once content ran under it. Cause: the round 3 blur layer
   (header.top::before) was filled with the scroll-edge colour, rgb(2,2,3) at .86. It now has its own tint (--tb-glass: blue-grey .5
   dark, white .6 light) under the same 24 px blur, no mask, so the backdrop shows through and text under it is one soft blur (no ghost).
   Phones and Reduce Transparency get a fully opaque tint: at 95% the slide text still read through the phone bar. (aglass.css.js)
2. Phone top bar took 156 px on every slide (three rows). The Look select now lives in the Lesson contents sheet beside the theme
   button on phones; the bar is one row of controls plus the progress line (99 px). The course page keeps its own select. (palette.js)
3. Dark glass "Try it" cue was see-through, so slide text ran through its label. It now uses the thick material. (aglass.css.js)
4. Dark glass Practice: the sticky chapter strip was clear, so cards and lines scrolled visibly through it. It takes the bar's glass
   once the page scrolls. (aglass.css.js)
5. Home and Practice "Booklet sets" jump landed with the heading under the sticky chapter strip. Sections Practice scrolls to now
   keep clear of it (scroll-margin-top). (lesson.css)
6. "Mistakes you repeat" printed "You ha parseInt keep the decimals". The verb rewrite now maps has/does to have/do. (qbank.js, one
   expression, backed up)
7. Chapter cards on the home page: a wrapped title pushed that card's description and numbers below its neighbours. The title block
   keeps room for two lines in the multi-column grid. (course.css)
8. Phone tap targets: term links in prose (.tk-link, 20 px) and code links in live panels (.wl-link, 21 px) get a 44 px tall hit
   area on touch, line height unchanged. (lesson.css)

9. Remember lines in Dark glass are back to the messy yellow highlighter with dark ink (owner request); the blue band is gone.

## Remaining, ranked
1. Home chapter cards, second row: a title that wraps to three lines (ch8) still sits about one line lower than its neighbour.
   A real fix is a subgrid card (fixed child rows); needs the card markup in engine.js to have the same children in every card.
2. Phone Booklet sets and Practice chapter strip: the strip scrolls sideways with no cue that more chapters are off screen
   (a soft end fade would do it).
3. Phone bottom bar in Dark glass: Back and Next sit left, over content; on the Practice question page the "Ask the tutor" and
   "Lesson slides" links show through behind them until the page end.
4. Quick check feedback: the bookmark button beside "Ask the tutor why" floats alone, with no label; reads as unfinished.
5. Phone: Run (30 px tall) and "Step through it" (30 px) in live panels are below 44 px; they live in systems/web-live/css.js
   (owned by the web-live system), so a hit-area rule there is the clean place.
6. Cross-chapter jumps show a "Chapter 5, where you left off / Back to Chapter 4" toast that stays over the slide footer area;
   check whether it should time out.
