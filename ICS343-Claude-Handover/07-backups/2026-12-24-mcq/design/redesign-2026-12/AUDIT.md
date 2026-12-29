# Audit of the current look (SWE 363 build, Classic grey), 2026-12-18

What was looked at: `_build/swe363/index.html` (built today) at 1600x900, 1180x800 and 390x844, light and dark, with web fonts allowed and once with the network blocked. Shots: `shots/before/` (name pattern `NN-view-width-theme.png`), contact sheets `shots/sheet-phone-light.png` and `shots/sheet-phone-dark.png`. The live artifact link was not opened (it needs a signed-in browser); the local build is the same code. Code scan: the avoid-ai-design scanner over `design/lesson.css`, `engine/course.css`, `systems/ui-palette/*`, `design/qbank.js`, `design/mockexam.js` (6 P1, 2 P2, no P0).

Verdict first: the base is sound. Classic grey is calm, the reading type is good, the yellow highlighter is a real signature, and nothing reads as a generic template (no gradients, no icon tiles, no hero). The problems are drift and finish: the dark theme has a second colour family leaking in, the rules in `design/ux/RULES.md` are broken in Practice, the deck is not the same offline, and radius, focus and label styles have multiplied. Fix those and SWE 363 gets better as well as SWE 326.

Severity: **S1** harms study or accessibility, **S2** visible inconsistency a careful student notices, **S3** polish.

## S1

1. **The deck changes face offline.** `design/fonts.html` is a link to Google Fonts. With no network (the deck is meant to be self-contained) Literata becomes Georgia and Source Sans becomes Segoe UI. Georgia sets old-style numerals, so "650000", "2.5", node numbers and row numbers bounce on the baseline. For SWE 326 (node ids, path lists, truth-table rows in prose) this is a real reading cost. Shot: `before/11-offline-fonts-1600-light.png` against `before/02-reading-1600-light.png`.
2. **Dark Classic grey shows a navy bar over a graphite page.** The top bar and the bottom bar compute to `#0F1626` at 78%. Cause found: `courses/swe363/course.css` lines 62 to 71 give the course a navy dark theme with `--glass:color-mix(in srgb,#0F1626 78%,transparent)`; the Classic grey look in `systems/ui-palette/palette.js` overrides `--bg`, `--card` and the rest but not `--glass`, so the bars keep the navy. Shots: `before/02-reading-1600-dark.png`, `before/03-live-1600-dark.png`, `sheet-phone-dark.png` (bars and cards in two different darks).
3. **Form controls are nearly invisible.** `input.in, select.in` use `border:1px solid var(--line)`: `#DDE1E6` on white is 1.3:1 (APCA Lc 15). WCAG 1.4.11 asks 3:1 for the boundary of a control. Shots: the booklet "Version" select in `before/08-booklet-1600-light.png`; answer inputs in checks.
4. **Dark muted text is too faint for its size.** `--muted:#8F949B` on `#141518` passes WCAG (6.0:1) but is APCA Lc 43.5, below the Lc 60 that APCA asks for 13 px text; the rail counts ("0/3"), "Next:" line and captions are all 12 to 13 px. Shot: `before/03-live-1600-dark.png` (rail).
5. **Strips clip with no cue.** Question number strip on phone stops at "7" with half a button (`before/07-question-390-light.png`, `before/08-booklet-390-light.png`); the Practice chapter strip clips "Ex" at 1600 (`before/06-practice-1600-light.png`). A student cannot tell more exists.
6. **Programmatic focus draws a keyboard ring.** Opening the mock final moves focus to the title and paints a 2.5 px ring tight around it, colliding with the label above (`before/09-mock-1600-light.png`). `design/mockexam.js` lines 114 to 144 call `.focus()` on headings; the ring rule is `:focus-visible` at `lesson.css:50`, which matches this script focus (opened here by calling the mock from script; a mouse click may not show it, keyboard and script opening do). Fix pattern: headings focused by script get `tabindex="-1"` and `outline:none` for `:focus:not(:focus-visible)`, or `focus({focusVisible:false})`.

## S2

7. **RULES.md broken in Practice.** Tracked capitals ("REVISION SET", "CHAPTERS", "QUESTIONS", "SIZE", "BOOKLET SET", "MOCK FINAL", "CHAPTER 1") break rule 3; scanner SD4 at `lesson.css` L705, L1168, L1398, L1531 and `course.css` L260, L276, L288, L337. "Tutor · this slide" breaks rule 2 (`before/10-tutor-1600-dark.png`). Shots: `before/06-practice-1600-light.png`, `before/08-booklet-1600-light.png`.
8. **The chapter list appears four times on Practice home**: rail, top strip, "Chapters" filter pills, chapter cards (`before/06-practice-1600-light.png`). RULES.md rule 6 says each number once per screen.
9. **Radius and shadow sprawl.** `lesson.css` uses 2, 3, 8, 9, 10, 12, 14, 16, 18 and 999 px radii (26 rules at 12, 29 at 10, 16 at 14); pills at 999 sit next to 12 px cards and 10 px inputs; `.panel` and cards carry soft shadows (scanner K2). It reads as assembled over time rather than one system.
10. **Phone code wraps inside strings.** The URL in the weather question breaks across three lines mid-token (`before/07-question-390-light.png`); code listings should scroll sideways with a fade cue, and keep their own line breaks.
11. **Tutor open clips the slide.** With the tutor sheet open at 1600 the code panel is cut at the right ("Assignment to c") with no scroll cue (`before/10-tutor-1600-dark.png`).
12. **Internal ids shown to the student.** "W5-N1", "B-job-portal-1" in the question header and the rail (`before/07-question-1600-light.png`, `before/08-booklet-1600-light.png`). Useful to authors, noise to a student; the find box already searches by number.
13. **Booklet screen frame empty on first open** at both sizes (`before/08-booklet-1600-light.png`, `before/08-booklet-390-light.png`): a large white box under "localhost:5173 / Job Portal". It may fill after a choice, but a first-time reader sees a broken panel. Needs a first state.
14. **Phone bottom bar**: Back and Next sit side by side on the left half; Next is not under the right thumb and the right half is empty (`sheet-phone-light.png`, panels 2 and 3).
15. **Numbers in the reading serif inside UI** (chapter numbers and scores on Practice, `before/06-practice-1600-light.png`) next to sans labels: two number styles in one row.
16. **The Look menu costs more than it gives.** Five looks of uneven finish; the select sits in the top bar at about 130 px wide; every look is gated to `html.course-swe363`, so none carries to SWE 326 without copying; Dark glass alone is 350 lines (`aglass.css.js`) and took four rounds plus a regression (retrospective, item 5).

## S3

17. Three focus-ring variants (2.5 px with radius 6, 2 px with offset 3 and radius 12, 2 px offset 2). One is enough.
18. Two "active" treatments in the rail: a filled pill for the section, an inset bar plus fill for the slide (`before/02-reading-1600-light.png`). Fine, but the section dots ("..", ".") beside counts are hard to read.
19. The 66 px top bar holds a progress meter, a three-way switch, a select, a theme button and the tutor button; at 1180 it is full. A 56 px bar with the Look moved out gives the slide back a line.
20. Middle dots in metadata strings in `qbank.js` L441, L450 (scanner SD4d); "Get started"-style generic label in `mockexam.js` L57 (scanner CP6).

## Kept on purpose (not problems)

- The yellow highlighter on "Remember" lines with ragged edges: it is the one loud thing and it means "this is on the exam". Keep.
- Literata-style serif for prose and titles, sans for chrome: the right split for a reading tool.
- The blue-black ink accent `#2E4A66` and its dark twin: calm, AA everywhere, not a stock blue.
- Option rows with A to D chips and a quiet "Not this one" state in checks (`before/04b-check-answered-1600-light.png`).
- The wide 16:9 slide, prose left and figure right.
