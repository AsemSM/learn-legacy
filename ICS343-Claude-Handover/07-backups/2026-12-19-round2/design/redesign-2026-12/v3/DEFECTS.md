# SWE 326 deck: defects found, 2026-12-19

Build: `python -P tools/build.py swe326 --only rev,ch11 --out _build/swe326-audit.html` (sketch pad from `--only ch7`, because rev and ch7 both style `.fk` and the combined build fails). SWE 363 for comparison: `_build/swe363/index.html`. Shots at 1600x900 and 390x844, light and dark; the ones cited are in `shots/current/`. Numbers come from computed styles in Playwright.

## The "weird elements" (my reading of what Asim and his friend saw)

1. **The Practice box on Home** (`home-d-light.png`, `home-m-dark.png`). "By chapter" and "Problem sets" render as raw grey buttons with a dark 1 px border; title, description and count run together with no space ("By chapterQuestions written for each chapter0 of 62"), the count is in italic serif. It looks like an unstyled HTML form. This is very likely "the form that looks meh".
2. **Part chips on the problem set** (`sheet-d-light.png`). Fourteen small boxes labelled `a b-a b-b b-c c d-a ...`: internal part ids shown as navigation. Under them the author id `B-ex-8-1-4-01-1` in mono, and "On paper" twice.
3. **The Remember highlighter** in dark (`s45-d-dark.png`, `s94-d-dark.png`): a saturated mustard brush with torn edges, broken into one strip per line, loud on graphite. In light it is the only marked text on the slide.
4. **Section pill chain** at the top of the first slide of a section (`s44-d-light.png`, `s94-d-dark.png`): eleven pills joined by lines, a second copy of the rail.
5. **Chapter strip on Practice** (`practice-d-light.png`): the chapter numbers float as tiny old-style serif numerals above sans labels ("1" over "Midterm revision"), inside a grey tray with a fade.
6. **"Try it" floating pill** on phone (`s45-m-light.png`) sits over the reading text.
7. **The Look menu does nothing** on SWE 326 (`look0-d-dark.png` = `look4-d-dark.png`, pixel-identical): every look is scoped to `html.course-swe363`; the select is still shown.

## Per view

### Reading slide (rev "Definitions, uses and du-pairs", "Def-clear paths")
- **Measure and leading.** Prose is 17.2 px on 25.7 px (1.5), column 471 px, about 47 to 55 characters, while the figure column next to it is half empty. Paragraph gap 13 px, less than half a line, so paragraphs read as one block. Cause of "every inch has text".
- **Notation buried in prose.** `def(1) = {X}`, `Z = X*2`, `(l_i, l_j)`, `[5, 6, 10, 3]` are set in the same Literata as the sentence. In Literata `l` and `1` are near twins, so `l_i` and `1` blur. This is "numbers mixed with chars".
- **Emphasis is bold only, and too much of it.** Five to seven bold terms per slide in heavy serif bold; no mark for the key sentence; the one highlight is the Remember strip.
- **Figure too small to read.** patternIndex graph labels render 7 px tall (`s45-d-dark.png`); the graph sits in a 260 px column while 400 px of the panel is empty.
- **Table competes with prose.** Node/def/use table under the figure repeats what paragraph 2 already said, with full-width rules.
- **Kicker** ("Data flow") above every title duplicates the rail and the top crumb.
- **Rail scroll is off**: on slides in a late section the rail header is cut ("predicate" with the title above it scrolled away, `s94-d-light.png`).
- **Section dots** beside counts in the rail ("• 0/4") are noise.

### Truth-table slide (ch11 "The tabular shortcut")
- Table is 26 px rows in a 220 px block centred in a 700 px column; picked rows get a heavy brown fill in dark that drowns the T/F letters; the major column gets a second fill on top. F and T are both serif capitals.
- The legend sentence under it is centred serif; the "Major clause" segmented control has three styles of border.

### Quick check (`s49-d-light.png`)
- The question is 22 px sans while slides use serif prose: two voices for the same reading task. Option rows are fine. "Show hint" is a bare link with no affordance.

### Practice list (`practice-d-light.png`, `practice-home-d-light.png`)
- Chapter list appears three times (rail, chapter strip, chapter cards); on "All" it is four with the Revision set chips.
- Section cards are 180 px tall for one title and "0 of 3 done": nine big empty boxes; a chevron that opens nothing visible; KEY chip in bright yellow capitals beside a bare "1".
- Revision-set box nests segmented controls inside a card inside the page; "62 questions match The set starts with 62 not tried" runs two sentences together; the primary button has a drop shadow nothing else has.

### Problem set sheet (`sheet-d-light.png`, `sheet-m-light.png`)
- See weird element 2. Also the exercise card on the left uses three different box styles (card, inner card, toggle row); "Key: worked out here" is a green pill that reads like a success state.
- Paper mode toggle is an iOS switch in a web form, next to text at 12 px.
- Phone: the exercise card and its back link take the first screen; the part chips wrap into two rows.

### Sketch pad (`sketchset-d-light.png`)
- The best-finished view: dotted page, code with line numbers. Defects: the code panel and the pad are two cards with different radii; tool row "Node Edge Initial and final" uses a segmented control while "Undo Clear" are bare text; the 12 px helper line sits on the far right.

### Tutor (`tutor-d-dark.png`)
- Panel squeezes the slide to a 270 px prose column (prose becomes 30 characters wide); seven chip buttons of equal weight; "Close" and "Notebook" in the panel header compete.

### Home (`home-d-light.png`)
- Apart from item 1: the "Reading now" yellow tag repeats the highlighter for a status; the Continue card has a tinted fill, a border and a shadowed button; chapter cards each carry two progress bars, two counts and a "Next" line (three numbers per card).

### Phone (`s45-m-light.png`, `practice-m-light.png`, `home-m-dark.png`)
- Back and Next sit on the left half; "Try it" covers text; the top bar holds a three-way switch, a menu and a tutor icon at 44 px each, with the progress strip under it.

### Dark theme and looks
- Dark is graphite with body text #D3D5D9 at the same weight as light: halation on Literata 400 at 17 px.
- SWE 363's Dark glass (`363-look4-d-dark.png`) puts the rail and content on glass-on-glass (rule 12 of HIG Materials says never stack translucent layers), cyan buttons, a 0/2 ring, and a bright blue Next button. It is not the target; it is the reason "Dark glass did not work" when ported.

## Root causes (system, not slide)
1. Looks are scoped to one course id (`systems/ui-palette/palette.js`, 48 rules; storage key `u1:swe363:pal`).
2. No reading spec: measure, paragraph gap, notation face and emphasis are left to each chapter's HTML.
3. Components grew per feature (home practice box, part chips, pill chain) without a shared list/row/button set; author-facing ids leak into student views.
