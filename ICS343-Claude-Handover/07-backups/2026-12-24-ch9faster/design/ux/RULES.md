# Design rules (ICS 343 course platform)

Short, testable rules for every chapter, system and page. `tests/test_ux.py` checks the ones marked [test]; a failure there
is a regression. Point chapter briefs and the course-lesson-slides skill here. Only hard rule from Asim: no em dashes.

## Words and chrome
1. No em dashes anywhere. [lint in review]
2. No middle-dot strings (" · ") and no arrow glyphs on controls or labels in the chrome (top bar, rail, sheet, course page,
   Practice, tutor). Join with a comma or use two elements. Slide titles written by chapters ("Check · name") are rendered
   by the engine and are being moved to the same rule (BACKLOG). [test R3]
3. No tracked capitals (uppercase with letter spacing) except the KEY highlighter marker. Sentence case labels. [test R3]
4. No eyebrow line above a page heading in the chrome. A slide's kind label ("Try it") is lesson content and may stay.
5. One filled (primary) button per screen. Everything else is a quiet button or a link.
6. Each number once per screen, scoped to what the page is about.

## Colour, type, layout
7. Colours come from the tokens in design/lesson.css (both themes); no hard-coded colours in chrome CSS. New tokens go there,
   with a dark value and a light value, and a `:root[data-theme]` twin for every `prefers-color-scheme` block.
8. Text contrast at least 4.5:1, or 3:1 for text 24 px and up (18.7 px bold), in both themes. [test R1]
9. Meters and progress strips scale to any count: segments up to 40, one proportional bar above that. Never one fixed-size
   mark per item without a limit. [qbank meter, test via test_qb overflow at 390 px]
10. Size follows importance: a big section card for a big section, a slim card for one question.

## Interaction
11. Touch targets at least 44 x 44 px on the phone, for every control in the chrome. [test R2]
12. Keyboard: every control is reachable by Tab, shows a focus ring, works with Enter and Space; Esc steps up one level. [test R4]
13. Every button has an accessible name (text, aria-label or title); icon buttons use aria-label, toggles aria-pressed. [test R6]
14. Reduced motion: one global rule in engine/course.css shortens every animation and transition; the theme switch is
    instant. [test R5]
15. Navigation is a path (ICS 343 / chapter), never a dropdown; every page has a URL and Back works.

## Content structures
16. Class activities: items with `act` (and QB_INFO.acts refs) make one "Class activities" Practice section per chapter,
    after the chapter's own sections; book items they borrow stay on their own section and slide too. Shape: BACKLOG.md
    "Activities shape". [test R7]
17. Sources: one quiet line under a question; the shown form drops file names and the edition (full text in the tooltip).
18. Fixed bars never cover what was scrolled to: html scroll-padding equals the bar heights (engine/course.css), so focus,
    find-in-page and scrollIntoView land clear of them.
