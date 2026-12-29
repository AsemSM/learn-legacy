# Every element: SWE 363 final vs v3, and the decision (round 3)

The baseline is the final live SWE 363 build (`python -P tools/build.py swe363`, rebuilt 2026-12-19), compared in the same look. "SWE 326 today" is the bare base style, which lacks SWE 363's `course.css`. It is listed only where it explains a defect. The default is **KEEP 363**: restyled neutral where the look asks, course-agnostic, and improved only where clearly better. **TAKE V3** is limited to what the owner approved: the diagrams, the stepped reading slide, notation set apart, and the calmer prose measure. **BLEND** says which part comes from where.
Side by side: `elements-old-vs-new.png`. Round 3 shots: `shots/r3/`, made by `tools/r3_shoot.py`, which loads the live SWE 326 deck with SWE 363's look and `r3.css` and changes no runtime file.

| Element | SWE 363 final | v3 (rounds 1 and 2) | Better and why | Decision |
|---|---|---|---|---|
| Top bar | 66 px: crumb, section-dash progress, Learn/Practice/Notebook pill, Look select, theme, tutor; glass capsules in Dark glass | 56 px, plain tabs, one Aa button | 363: one tap to each control; its pill and capsules are part of the look he likes | KEEP 363 |
| Progress | dashes per section, filled as read | one thin bar | 363: shows the sections, which is the "sectioning" he liked | KEEP 363 |
| Learn/Practice/Notebook | segmented pill (glass in Dark glass) | text tabs | 363 | KEEP 363 |
| Look menu | select in the top bar | inside an Aa sheet | 363: visible, one step. Options become Classic grey, Paper at night (Classic grey + theme), Dark glass, Workbench; Sepia removed | KEEP 363 |
| Rail | chapter title, search, sections with progress circles and counts, slides with Check tags; floating glass panel in Dark glass | plainer list | 363: status at a glance. Fix only: header cut when scrolled, the "•" dots next to counts | KEEP 363 |
| Section chain (first slide of a section) | pills joined by lines, wraps to two rows | removed | Keep the orientation it gives (rail hidden on phones). A one-line version clipped its pills (test_layout), so it stays as in 363 for now | KEEP 363 |
| Section label above title, Notes, bookmark | small label, Notes and bookmark buttons (glass in Dark glass) | label removed, buttons missing | 363 (v3 dropped Notes: rushed) | KEEP 363 |
| Slide title | Literata 600 | same | equal | KEEP 363 |
| Prose | 17 px / 1.5, about 50 characters, 13 px paragraph gap | 18 px / 1.7, 34em measure, 1 em gap, a short lede | v3: the owner's "condensed, headache" complaint is about exactly this | TAKE V3 |
| In-text key line | none | soft highlighter band on one sentence | v3: he asked for in-text highlighting; it uses the Remember yellow, so it is the same family | TAKE V3 |
| Notation | same serif as prose | IBM Plex Mono in ink colour, display lines, italic math variables | v3 (approved) | TAKE V3 |
| Explanation structure | one long column | steps: done steps fold, the current one opens, later ones show their name; a step counter | v3 (approved: "steps instead of teaching text") | TAKE V3 |
| Linked terms, peek card | hover feature in web-live figures | dotted terms light the figure; definition card on hover, a bottom sheet on phones | v3, built on 363's hover idea | BLEND |
| Remember | yellow marker band with ragged edges, dark ink, in every look | soft yellow box | 363: the owner's standing preference (notebook feel). On a stepped slide it sits under the figure, where there is room | KEEP 363 |
| Figure panel | 363 panel (glass card in Dark glass) | unframed | 363 frame keeps the look | KEEP 363 |
| Diagram inside it | engine figure, small labels | labels on the marks at 14 to 16 px, def ink solid, use ink dashed, lit node | v3 (approved) | TAKE V3 |
| Caption | centred serif line | left, UI face, says how to read the marks | v3: part of the approved diagram style | TAKE V3 |
| Tables | full-width rules | hairlines, T/F in mono, F faint, tinted rows | v3 for truth tables (part of the diagram set); other tables keep 363 | BLEND |
| Quick check | question card, A to D options, quiet "Not this one", glass rows on hover | not redesigned | 363 | KEEP 363 |
| Back / Next | Back left, "Next:" centre, Next right; capsules in Dark glass | same, flatter | 363. Fix: on phones the two share the width (not yet working in the mock; rollout item) | KEEP 363 |
| "Try it" pill (phone) | floats over the text | none | Keep the cue, move it off the text | BLEND (rollout) |
| Home: header and lead | title, exam line | same | equal | KEEP 363 |
| Home: Continue card | where, title, Next line, section segments, Continue | similar, plus an exam panel | 363: the one he liked | KEEP 363 |
| Home: Practice card | "Exam practice" rows (title, line, count) from 363 `course.css` | two cards | 363. SWE 326's broken "meh" box was only the missing `course.css`; with it the rows lay out as in 363 | KEEP 363 |
| Home: chapter cards | label, serif title, line glyph, tagline, Learn and Practice columns with bars, time left, Next line, Continue and Practice capsules, "Reading now" dot | number tile, two numbers | 363 ("much much better"). New SWE 326 glyphs in 363's line style: a flow graph (ch1) and a truth table (ch11) | KEEP 363 |
| Practice view | chapter strip, title, done count, Key questions, section cards, Revision set box | list rows (round 1), compact cards (round 2) | 363 ("the old view is better"). Fix: chapter numbers on the label's line in lining figures | KEEP 363 |
| Problem-set cards | 363 card grid | rows | 363 | KEEP 363 |
| Problem-set sheet | (SWE 326 only) exercise card left, parts right, part chips `b-a b-b`, author ids shown | sticky predicate panel, part tabs `a b c`, ids hidden, status words, steps "Hidden until you ask" | Keep the live layout in 363 styling, take v3's part tabs and id hiding (clear defects) | BLEND |
| Sketch pad | (SWE 326 only) dotted pad, tools | unchanged | live | KEEP |
| Tutor panel | right sheet, chips, input; glass in Dark glass | not redesigned | 363 | KEEP 363 |
| Notebook | 363 | not redesigned | 363 | KEEP 363 |
| Buttons | primary filled (blue in Dark glass), secondary outlined, capsules in glass | flat set | 363. In Dark glass the primary becomes white glass with a dark label instead of blue | KEEP 363 |
| Dark glass material | lit backdrop (blue, teal), glass bars and sidebar, glass cards with sheen and rim, capsules with specular and refracted edges, lensing, pointer highlight, press swell, springs, fallbacks | neutral capsules only, no bars (rejected) | 363 in full, every material value untouched; only the single blue is replaced. The backdrop keeps 363's lights and adds amber, violet and rose shades | KEEP 363 (shades widened) |
| Workbench | charcoal, brighter blue, in the same 363 shell | separate sans tool look | 363 Workbench, plus mono-green notation from v3 | BLEND |
| Classic grey (Paper) and its dark | 363 Classic grey | v3 Paper tokens | 363. v3 adds only the reading parts above | KEEP 363 |
| Sepia | 363 look | none | owner: skip | RETIRE |

## Where v3 replaces 363 (8 elements)
1. Prose measure, leading and paragraph gap: answers "too condensed, every inch has text".
2. In-text key line: answers "no highlighting in the text".
3. Notation set apart, with display lines and italic variables: answers "numbers mixed with chars"; approved.
4. Stepped explanation: approved.
5. Linked terms and peek card: approved direction; BLEND with 363's hover idea.
6. Diagram style inside the 363 panel: approved.
7. Figure captions: part of the diagram style.
8. Truth tables, problem-set part tabs and hidden author ids: BLEND; clear defects.
