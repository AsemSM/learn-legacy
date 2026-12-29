# PROPOSAL v2: a calm course, a real Course page, sparse Practice

Written 2026-12-12 by the UI/UX design agent. Phase 1 only: audit and proposal. Nothing in engine/, design/qbank.js,
lesson.css or the course files was edited.

Asim's words: "the UX in the new pages, like the questions pages and the chapters page, isn't clean. It is crowded, has too
much unwanted information. The way I navigate to other chapters isn't smooth and feels strange; I thought it deserves its
own page. Also the design level, when adding new nav bars and pages, is slipping into a vibe-coding design."

Method: the `avoid-ai-design` skill (scanner `scripts/detect.mjs` plus its catalog, rendered audit) and the `impeccable`
skill (critique, craft floor, `impeccable detect`). No PRODUCT.md or DESIGN.md exists, so the brief and lesson.css are the
design contract. Mode: Operate (Practice, navigation) and Read (slides). Profile: inside-design-system.

Files:
- Current screenshots: `design/ux/audit-2026-12-12/` (46 PNGs, desktop 1280x860 and phone 390x844, dark and light, with 40
  seeded answers so the pages show real state). Script: scratchpad `shoot.py` (the build is `_build/ics343/index.html`).
- Mockups: `design/ux/mock-v2/*.html` (self-contained, CSS inlined from `mock-v2/v2.css`, built by `mock-v2/gen.py`),
  screenshots in `design/ux/mock-v2/shots/` (26 PNGs, `shoot.py` regenerates them).

Kept exactly as approved: frosted-glass bars, the rough marker highlighter (and the KEY marker), the collapsible rail with
progress rings and dots, the segmented progress bar, swipe, the resume toast, graphite + steel palette, dark first, Literata
+ Source Sans 3 + IBM Plex Mono. No new colours. No teaching content touched.

---

## 1. Audit

### 1.1 Top problems (in the order Asim feels them)

1. **Chapters have no home.** Switching chapter means opening a modal (`#course`, `engine/shell.html` `.u1-cp`,
   `engine.js courseHTML()`), reached three different ways: the crumb that looks like a title (`#crumbBtn`), the rail's
   "ICS 343 All chapters" row (`.u1-home`), and on phones a third button squeezed into the progress row (`#chSwitch`,
   `.u1-chsw`). The rail also lists every chapter as a row (`.u1-ch-h`) that jumps straight into slides, so a chapter
   row does two different things depending on where you tap it. `#home` uses replaceState, so the browser Back button does
   not close it: it is a dialog pretending to be a page. Screens: `02-home-course-panel-*`, `03-outline-all-chapters-*`,
   `05-*`.
2. **Every screen has several primary actions.** The course modal shows three filled "Start / Back to slide 9" buttons plus
   three "Practice" buttons plus "Copy my progress / Paste progress" (`05-crumb-switcher-open-desk-dark.png`). Practice
   home has the filled "Open", the button-weight "Start a mix", five filter chips, four chapter chips and a type select
   before the first section (`06-practice-home-*`).
3. **The same numbers are shown four times and disagree.** Practice home repeats done/total in the tab badge (`#qbN`
   "22/75"), the chapter chips, the header sentence, the header meter, each section card, each chapter heading and the rail.
   On `#practice-ch4-ch6` the tab says 22/75 while the rail's "Practice home" says 0/29 (`10-mixed-desk-light.png`).
4. **Practice is a grid of equal cards.** Seventeen 138 px cards with the same weight whether a section holds 1 question
   or 21; seven of them say "1 question / 0 of 1 done" with an empty meter (`06-practice-home-desk-dark.png`). Each card
   also carries "7 questions · 3 key" above the name and the count again below it.
5. **The question page is wrapped in chrome.** Above the question: back link, "1 of 1", a numbered strip (a single box
   "1" when the set has one question), then a card header with seven items: Book, Q4-2, Converted, "select all that apply",
   KEY, "Slide 12 figure and table", Ask the tutor, Mark. Under the card: four go-to boxes (Next not tried, This section,
   Practice home, Lesson slides). In the bar: Previous, "Q4-2 · 1 of 1 · Mixed practice", a keyboard hint line, "Next
   section →". On a phone the card header wraps to three lines with Mark alone on the third (`09-question-phone-dark.png`).
6. **The crumb lies in Practice.** In Practice the top bar still reads "ICS 343 · Ch 4 / Local Area Networks" while the
   page is "All chapters" practice (`06-practice-home-desk-dark.png`). In light theme, hovering the crumb lights up a pale
   bar about 680 px wide because the title button stretches across the hidden progress area (`.top .u1-title`,
   `body.practice .top .prog{visibility:hidden}`, `10-mixed-desk-light.png`).
7. **The collapsed rail mixes two numbered glyph systems.** Chapter squares 3, 4, 6 sit above section rings 1 to 9, so "3"
   means a chapter and, eight rows lower, a section (`04-rail-collapsed-desk-dark.png`, `engine.js railHTML()`).
8. **The resume toast covers the model on desktop.** "Picked up where you left off" sits over the padding model's
   readout at 1280x860 (`01-lesson-slide-desk-dark.png`). Keep the toast; move it above the bottom bar's left side.
9. **Explaining the system inside the page.** "Not tried and to review first, taking turns across chapters and sections.",
   "It is saved in this browser. To carry it to another browser, device or copy of these lessons, copy it here and paste it
   there.", the skipped-questions paragraph always open at the foot of Practice home, the permanent kbd hint
   "← → to move · N next not tried · Esc list". All true, all noise on every visit.

### 1.2 Unwanted or repeated information (cut list)

| Where | What | Verdict |
|---|---|---|
| Course modal rows | "0 of 234 slides seen · 0 of 60 checks right first try · 22 of 46 book questions done" | Keep slides only; checks to review only when > 0 |
| Course modal | Copy / Paste progress block with paragraph | One quiet link at the foot; the panel opens on demand |
| Practice tab | "22/75" badge | Remove; counts live on the page |
| Practice home | eyebrow "Practice · ICS 343" | Remove (eyebrow is banned by the craft floor) |
| Practice home | "75 questions · 22 done · 14 right · 8 to review" | "22 of 46 done, 8 to review" (scope-local) |
| Practice home | chapter chips with counts (4 chips) | One "Chapter 3" picker button, popover with checkboxes |
| Practice home | status chips x5 + type select | Three rows in a "Lists" group under the sections; type filter dropped from home |
| Practice home | Mixed practice box with sentence | One text link "Or a mixed set of 10 from Chapter 3" |
| Section card | "7 questions · 3 key" line | Remove; "5 of 7" already says it |
| Section page | five filter chips + type select | Segmented All / To review / Key, only when the section has more than 8 questions |
| Question card | Book, Converted/Original, kind text, slide reference | Move into "The book's wording" disclosure under the question |
| Question page | go-to grid (4 boxes) | Remove; back link, rail and bottom bar already cover every route |
| Question page | strip when the set has 1 question | Hide the strip below 2 questions |
| Bottom bar | kbd hint line, "· Mixed practice" scope note, arrow glyphs | Remove; keys shown once in a help popover (the `?` key) |
| Practice home foot | skipped-questions paragraph | Closed `<details>` "Questions left out of this chapter" |

### 1.3 Vibe-coding tells (skill vocabulary, with pointers)

Scanner on the current code (`detect.mjs` over lesson.css, course.css, shell.html, qbank.js, engine.js): P0 0, P1 8, P2 3.

- **SD4 / T5 tracked all-caps chrome labels** (P1, code-certain): `.qp-cont-l` "CONTINUE", the mix label
  "MIXED PRACTICE", `.qb-fb .lbl` (lesson.css L989, L856, L1102). The KEY marker is the approved highlighter and stays.
- **Eyebrow above every heading** (craft floor ban; catalog K5/T5 family, rendered): "Practice · ICS 343",
  "Practice · Chapter 4 · LANs", "ICS 343 · all chapters" (`headHTML()` qbank.js L326, `courseHTML()` engine.js L340).
  "Try it" on teaching slides is a slide-kind label from the lesson system, not chrome; it stays.
- **SD4d middle-dot meta strings** (P2, code-certain, 26 hits): qbank.js L232, L249, L300, L326, L363 and on; engine.js
  L51, L127, L143, L343. Every line of status became "A · B · C".
- **CP3 arrow glyphs stapled to CTAs** (P1, code-certain): "Next →", "← Back", "Next section →" (shell.html L34,
  qbank.js L371/L373/L398, engine.js L227, L323), plus drawn chevrons after "Open" and "Start a mix".
- **K12 status-chip soup** (P2, rendered): chapter chips, status chips, type select and per-card state chips on one screen;
  the question header row of seven tokens.
- **L3 / K9 grid of identical cards as the page structure** (P1, rendered): `.qp-secs` three-column grid, equal 138 px
  cards regardless of content (lesson.css L941-L955).
- **K11 boxes inside boxes** (P2, rendered): Continue box + Mix box + chip boxes + cards on Practice home; option boxes
  inside the question card plus four go-to boxes under it; chapter cards inside the course modal card.
- **X1 design-system drift** (P0 by the catalog, rendered): one idea, "a chapter", is drawn four ways: a rounded-square
  ring glyph (`chIcon`), a "Ch 4" chip (`.u1-chn`), a numbered square in the modal (`.u1-cp-top svg`) and a heading
  "Chapter 4" with eyebrow on Practice. Radii also drift: 16 (modal), 14 (practice cards), 12 (buttons), 10 (strip), 8
  (rail rows), 6 (chips).
- **A modal for a task that needs no interruption** (craft floor): the course panel (`.u1-cp`).
- **K3 glassmorphism** (flagged by the scanner): approved for the top and bottom bars; keep. The modal's blur backdrop
  (course.css L45) goes away with the modal.
- **K7 no :focus-visible** in shell.html: false positive, lesson.css sets a global `:focus-visible` ring.
- Not tells, judged fine: the graphite + steel palette (no SD1/SD2), Literata + Source Sans 3 (not T1/T2), the marker.

### 1.4 Browser history and keys (`11-practice-key-filter-*`)

Back steps question > section > home > lesson through `history.pushState` (qbank.js `hist()`), but `#home` uses
replaceState, so Back from the course panel leaves the course panel open and goes to the previous practice page. Keys work
(arrows, N, Esc, 1 to 8) but are advertised on every bar. The Key filter turns Practice home into a long grouped queue with
every section heading and an "Open section" link per group, which is a third layout for the same page.

---

## 2. Information architecture

```
Library (later: every subject)            same row pattern as the Course page
  Course page   #course                   ONE primary: Continue where you left off
    Chapter row  -> that chapter, at its resume slide   #ch4-<slide>
      Learn  (slides)  <->  Practice (this chapter)     the Learn | Practice switch
                                Practice home   #practice-ch4
                                  Section       #practice-sec-<id>
                                    Question    #q-P4-5
    "Practice across chapters" -> Practice home with the picker on All   #practice
```

Rules:
1. **Three levels, each a real page with a URL and a Back.** Course > Chapter (Learn or Practice) > slide or question.
   The Course page is a page in the main column (no rail, no modal). It replaces the course panel and the dropdown.
2. **The crumb is a path, not a menu.** Top bar left: "ICS 343 / Local Area Networks" (Learn) or "ICS 343 / Practice".
   "ICS 343" is a link to the Course page. No chevron, no dialog. The chapter part is plain text.
3. **The rail belongs to one chapter.** It opens with "‹ All chapters" (to the Course page), then the chapter as a heading
   ("Local Area Networks", "Chapter 4, 9 of 56 slides"), search, sections. Other chapters are not listed in the rail.
   Collapsed: a course glyph at the top (to the Course page), a hairline, the chapter's section rings; no chapter squares.
4. **Switching and coming back.** Slide > "ICS 343" (crumb or rail) > Course page > tap Chapter 3 > lands on Chapter 3's
   resume slide. The resume toast (approved) reads "Chapter 3, where you left off" with one button "Back to Chapter 4"
   that returns to the exact slide you left. Browser Back does the same. The Finish slide keeps "Next chapter".
5. **Practice scope follows the chapter.** Practice opens on the chapter in the crumb. A single picker button
   ("Chapter 3 ▾") opens a popover with a checkbox per chapter and "All chapters"; choosing two gives "Chapters 4 and 6".
   The Course page's "Practice across chapters" opens it on All. Mixed set is a link under Continue, scoped the same way.
6. **One primary action per screen.** Course: Continue. Practice home: Open (the Continue question). Section: Continue with
   Q3-9 (or Start, Retry). Question: Check, then Next becomes the filled button. Slide: Next.
7. **Counts once.** Each number appears in one place per screen, scoped to what the page is about. The rail's counts are
   section-level only.
8. **Phone.** Top row: contents, Learn | Practice, tutor. The progress row carries only the segmented bar and "9 / 56"
   (the `#chSwitch` button goes). The contents sheet opens with "‹ All chapters" and the chapter heading, matching the rail.

Scaling: a course is a list of chapter rows; a library is a list of course rows with the same row component, so a second
subject (ICS 321) needs no new UI. A course with 12 chapters is a 12-row list; the rail never grows with the course.

---

## 3. Before / after

| Screen | Before | After (mock) |
|---|---|---|
| Chapters | `audit-2026-12-12/05-crumb-switcher-open-desk-dark.png`, `05-phone-chswitch-open-phone-dark.png`, `03-outline-all-chapters-desk-dark.png` | `mock-v2/course.html`, `shots/course-desk-dark.png`, `course-phone-light.png` |
| Chapter switch | `02-home-course-panel-*`, `03-phone-progress-row-switcher-phone-dark.png`, `04-rail-collapsed-desk-dark.png` | `mock-v2/chapter-switch.html`, `phone-sheet.html`, `shots/chapter-switch-*`, `phone-sheet-phone-*` |
| Practice home | `06-practice-home-desk-dark.png`, `07-practice-ch4-ch6-*`, `06-practice-home-phone-dark.png` | `mock-v2/practice-home.html`, `practice-home-chapters.html`, `shots/practice-home-*`, `practice-home-chapters-*` |
| Section | `08-practice-section-desk-dark.png` | `mock-v2/practice-section.html`, `shots/practice-section-*` |
| Question | `09-question-desk-dark.png`, `09-question-phone-dark.png`, `10-mixed-desk-light.png` | `mock-v2/question.html`, `shots/question-*` |

What each mock does:
- **Course page.** Title, one Continue box (where, which slide, one filled button), "Chapters" as one outlined list:
  the professor's chapter number large (it is real information: 3, 4, 6), name, "41 of 234 slides", red "2 checks to review"
  only when true, a thin progress line, a chevron. Foot: "Practice across chapters", "Move your progress to another device".
- **Chapter switch.** New crumb, rail headed by "‹ All chapters" and the chapter name, and the reused resume toast as the
  way back. The toast sits above the bottom bar, clear of the model.
- **Practice home.** "Practice" + chapter picker; one line "22 of 46 done, 8 to review"; the segmented meter; Continue;
  the mixed-set link; "Sections" as a two-column grid of compact outlined cards (name, meter, "5 of 7", "2 to review");
  "Lists" (To review, Key questions, Marked) as one outlined group; skipped questions in a closed disclosure.
- **Section.** Back "‹ Practice", title, one line, meter, "Continue with Q3-9" + "Lesson slides", a three-way segmented
  filter, then one outlined row per question: id, first line, KEY marker, state in colour and word (nothing when not tried).
- **Question.** Back to the section and "6 of 21", the strip (32 px squares, hidden for single questions), the question
  card with only the id and a Mark icon above the text, the answer and Check, then "Ask the tutor" and "The book's wording"
  as quiet links. Bottom bar: Previous, "Q3-10, 6 of 21", Next (filled after an answer).

Mock checks: avoid-ai-design scanner on the mocks reports only K3 (the approved glass bars) and K2 on controls that share
the lesson.css elevation tokens; no SD, CP3, SD4 or T5 hits. `impeccable detect` reports cramped padding on list rows and
the question footer; both are 44 to 54 px tall rows with centred text, a false positive. No em dashes in any written text.

---

## 4. Implementation list (Phase 2, for the engineering agent)

Order matters: 1 to 4 fix navigation, 5 to 9 calm Practice, 10 to 12 polish. Each item names the files.

1. **Course page as a route.** `engine/engine.js`: replace `courseHTML()/openCourse()/closeCourse()` (modal) with a
   `drawCourse()` that renders into `.main` like a slide page and hides the rail (`body.course` class). Route `#course`
   (keep `#home` as an alias) with pushState so Back works. `engine/shell.html`: remove `#course` dialog markup and
   `#chSwitch`. `engine/course.css`: delete `.u1-cp*`, `.u1-chsw*`, `.u1-ch*` chip styles; add `.c-cont`, `.c-chlist`,
   `.c-chrow` from `mock-v2/v2.css` (`.cont`, `.chlist`, `.chrow`). Copy/Paste progress moves to a small sheet opened from
   the foot link (same code, `cpCopy/cpPaste`).
2. **Crumb as a path.** `shell.html`: `#crumbBtn` becomes `<nav class="crumbs"><a href="#course">ICS 343</a> / <span>`.
   `engine.js` `render()`: text is the chapter title in Learn and "Practice" in Practice (qbank `setMode` calls a
   `setCrumb()` hook). `course.css`: `.crumbs` from the mock; the title no longer stretches (`flex:0 1 auto`).
3. **Rail per chapter.** `engine.js outline()`: drop the `.u1-home` row and the other chapters' `.u1-ch` rows; render
   "‹ All chapters" + `.r-ch` heading + search + the current chapter's sections. `railHTML()`: course glyph, hairline,
   section rings; delete the chapter squares loop. Search keeps searching every chapter (results show "Ch 3" prefix as now).
4. **Way back after a switch.** `engine/boot.js` + `engine.js go()`: when the chapter changes because of a Course page tap,
   store `{from: chapterId, slideId}` in session state and show the approved toast with "Back to Chapter N". Move the
   toast to `bottom: nav height + 12px` (lesson.css `.toast`).
5. **Practice header.** `design/qbank.js headHTML()`: no eyebrow, title "Practice" (home) or the section name, one line
   "22 of 46 done, 8 to review" (no middle dots), meter. Remove `#qbN` badge text (`badge()`), keep the element for later.
6. **Chapter picker.** `qbank.js chipsHTML()/pickCh()`: replace the chip row with one `.scope` button + popover of
   checkboxes (same `setChs()` logic; "All chapters" as the last option). Label from `chLabel(chs)`.
7. **Practice home body.** `qbank.js drawHome()/contHTML()/mixHTML()`: Continue box without the uppercase label, mixed
   set as a text link, sections under one "Sections" h2 (chapter headings only when more than one chapter is picked),
   compact `secCard()` (drop the `qp-sc-n` line), then a "Lists" group (To review, Key questions, Marked) that opens the
   filtered queue; move `filtersHTML()` off home; skipped note in `<details>`.
8. **Section page.** `qbank.js drawSec()/qCard()`: list rows instead of a grid of cards; filter becomes a 3-way segmented
   control shown only when the section has more than 8 questions; type select removed; kind / Original / Converted move
   to the question page disclosure.
9. **Question page.** `qbank.js drawQ()/gotoHTML()/navHTML()/itemHTML()` header: id + KEY + Mark icon only; tutor and
   book's wording as two quiet links under the answer; delete `gotoHTML()` output; hide the strip when `seq.length < 2`;
   strip squares 32 px on desktop (44 px hit area kept on phones with padding); bar text "Q3-10, 6 of 21"; no kbd hint.
10. **Words and glyphs.** Remove "→ ←" from "Next", "Back", "Previous", "Next section" (shell.html, engine.js, qbank.js);
   replace " · " meta joins with commas or separate elements; sentence-case `.qp-cont-l`, `.qb-fb .lbl`.
11. **One chapter glyph.** Everywhere a chapter is named, use the number in Literata plus the title (Course rows) or the
   title alone (rail heading, crumb). Delete `chIcon()` squares and `.u1-chn` chips.
12. **Radius scale.** Settle on 16 (page-level boxes), 12 (cards, rows, buttons), 8 (rail rows, strip squares) in
   lesson.css tokens (`--r-box`, `--r`, `--r-s`) and use them in qbank/course CSS.

Tests to update with these: `tests/test_course.py` (course route, crumb, no `#course` dialog), `tests/test_phase2.py`
(chips become a picker; `#practice-ch4-ch6` still routes), `tests/test_qb*` selectors (`.qp-sc`, `.qp-go`, `[data-f]`).
Slide ids and saved progress are untouched by every item above.

## 5. Open questions for Asim

- Chapter row tap: straight to the resume slide (proposed, fastest), or to a per-chapter overview page first?
- Practice home with All chapters: group sections under chapter headings (proposed) or one flat list?
- Keep the numbered strip on the question page, or show it only after the first answer in a set?
