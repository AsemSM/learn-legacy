# PROPOSAL v3: clearer than a stack of rows

Written 2026-12-12 by the UI/UX design agent, round 2 after Asim saw mock-v2. Mockups only; nothing in engine/, qbank.js,
lesson.css or the course files was touched, nothing published.

## What Asim asked for, and the goal behind it

He said "cards or boxes" because rows felt less clear. The goal is not cards; it is that each page should let him see at a
glance where he is, what is next, and how much is left, with each thing he can open looking like a thing he can open.
So each page below gets the pattern that serves that best, and the reasons are written in plain words.

His earlier preferences (frosted bars, marker highlighter, rail rings, segmented bar, graphite + steel, dark first) are
treated as background, not rules. I kept them because they still serve the pages: the glass bars keep controls readable
over scrolling content, the segmented bar shows a chapter's position in one line, the rings let a collapsed rail still show
progress, the steel accent marks "you are here" without shouting, and the yellow marker stays the one loud colour for "this
is on the exam". Nothing new was added to the palette. The only hard rule is no em dashes; there are none.

## 1. Research notes

Fetched today (2026-12-12):
- **Apple HIG, Lists and tables** ([link](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)):
  "Prefer displaying text in a list or table", "Keep item text succinct", and for long content list titles only and let
  people open a detail view. The grouped style "uses headers, footers, and additional space to separate groups of data".
- **Apple HIG, Collections** ([link](https://developer.apple.com/design/human-interface-guidelines/collections)):
  "collections are ideal for showing image-based content"; for text use a table. "Use the standard row or grid layout
  whenever possible."
- **Apple HIG, Layout** ([link](https://developer.apple.com/design/human-interface-guidelines/layout)): order content by
  importance, top and leading side first; "Group related items ... use negative space, container shapes, or separator
  lines"; use progressive disclosure to reduce what shows at first.
- **IBM Carbon, Tile** ([link](https://carbondesignsystem.com/components/tile/usage/)): a clickable tile is one navigation
  target with no inner buttons; tiles in a group stay one variant; besides equal tiles there is "horizontal masonry" where
  widths vary by content; no drop shadows on tiles.
- **Microsoft Fluent 2, Card** ([link](https://fluent2.microsoft.design/components/web/react/core/card/usage)): a card is
  "a container that holds information and actions related to a single concept"; with one clear action the whole card is
  the button; show the information people need first; use cards consistently for the same use case.
- **GitHub Primer, Layout** ([link](https://primer.style/product/getting-started/foundations/layout/)): split pages put
  navigation in a left pane; on narrow screens a list-detail pair becomes two pages with a parent link back; the context
  region shows location, not a dropdown.
- **Material** (official M3 page did not render; secondary sources via search, e.g.
  [Android Compose card](https://developer.android.com/develop/ui/compose/components/card),
  [Material 1 cards](https://m1.material.io/components/cards.html)): outlined cards are the most separated from the
  background, filled the least; homogeneous, action-light content scans faster as a list, and cards suit items with more
  than about three lines or mixed content.
- **Khan Academy** ([support: course progress](https://support.khanacademy.org/hc/en-us/articles/48487691680653-Update-See-your-course-progress-at-a-glance-in-Khan-Academy-Reimagined)):
  the reimagined course page drops a single course percentage for per-unit progress you expand, plus a course challenge
  that samples the whole course.
- **Duolingo** ([new home screen](https://blog.duolingo.com/new-duolingo-home-screen-design)): moved from a tree to one
  path, grouped into units and sections "so that you can more easily track your progress"; the next lesson is always obvious.
- **Brilliant via ustwo** ([case study](https://ustwo.com/work/brilliant)): a path page that "showed clear direction and
  progression while maintaining the user's freedom of choice", with a level gameboard and lesson tiles.

From working knowledge, not re-checked today: Apple Fitness and Health summary (one hero card, then grouped cards with a
single number each), App Store Today (one large story card per day, size equals importance), Apple Books (Continue
reading on top, then shelves of covers), Swift Playgrounds (chapter pages as large tiles with a completion mark), Things 3
(areas as quiet headers, projects with a small progress pie), Linear (dense rows, status first, no decoration), Atlassian
and Shopify Polaris (one primary action per card, section headers inside cards), Radix/shadcn (card = header, content,
footer slots), Coursera (week list with a Resume button pinned on top).

### What this means for a study app

1. **One big resume card on top** (Books, Coursera, Fitness, Duolingo). The most important thing gets the most space.
2. **Size by importance, not one grid** (App Store Today, Carbon masonry). A 21-question section should not look like a
   1-question section.
3. **Whole card is the target, one action per card** (Carbon, Fluent). No inner buttons on chapter or section cards.
4. **Progress inside the object** (Things, Swift Playgrounds, Khan): each chapter carries its own progress mark.
5. **Text-heavy items read best as short items with the first lines only** (Apple lists); a question card shows 3 lines.
6. **Location in the top bar, never a dropdown** (Primer).

## 2. Directions

Three directions for the Course page, two for Practice home. The section page has one design that works with all of them.

### Course page

| | A. Grouped cards | B. Dashboard (bento) | C. Course map |
|---|---|---|---|
| Mock | `mock-v3/course-a.html` | `mock-v3/course-b.html` | `mock-v3/course-c.html` |
| Shots | `shots/course-a-{desk,phone}-{dark,light}.png` | `shots/course-b-*` | `shots/course-c-*` |
| What it is | Resume card; one card per chapter with a number tile, slides seen, a progress line and a Practice footer | Resume card and a Practice card side by side; three chapter tiles with a big number and a progress ring | Resume card; each chapter is a card whose sections are blocks sized by their slides and filled by progress; "You are in The Ethernet frame" |
| Problem it solves for you | Each chapter is one clear box with Learn and Practice progress in one place | See what to do next and what is waiting for review the moment you open the course | See the whole course at once: what is done, where you are, how much of each chapter is left, and which part is big |
| Weak spot | Calm but plain; the practice footer adds a second number per chapter | Few numbers, but the ring is less exact than a count; tiles get small past 6 chapters | Section names show only on hover or tap; on phones the blocks are small |

### Practice home

| | A. Grouped cards, one chapter | B. Dashboard, all chapters |
|---|---|---|
| Mock | `mock-v3/practice-a.html` | `mock-v3/practice-b.html` |
| Shots | `shots/practice-a-*` | `shots/practice-b-*` |
| What it is | Continue card; mixed-set link; three list cards (To review, Key, Marked) with the first ids; one card per section, full width, meter, "2 to review: Q3-2, Q3-3"; single-question sections as slim cards | Continue card beside a Mixed set card; the three list cards; then sections grouped under each chapter as tiles whose width follows their size (10+ questions take two columns, single questions are small) |
| Problem it solves for you | Says exactly which questions are waiting, inside the section they belong to | One screen for revising across chapters before a quiz; big sections stand out, tiny ones stay out of the way |

### Section page (`mock-v3/section.html`, `shots/section-*`)

A "Next not tried" card with the full question and one button (Open Q3-9), then "All 21 questions" as a grid of question
cards (id, KEY marker, state in word and colour, first three lines). The filter is a three-way switch (All, To review, Key).
Why: you can read the question before opening it, and the state of the whole section is visible as coloured outlines.

The question page stays as in mock-v2 (`mock-v2/question.html`): one card, the strip only with 2 or more questions.

Defaults kept: tapping a chapter resumes where you left off; Practice with all chapters groups sections by chapter.

## 3. Recommendation

**Course page: C, the course map**, with A's small Practice and Move progress cards under it (already in the mock).
It is the one design that answers a question rows and plain cards cannot: how big each part of a chapter is and where you
stand in it. It also scales: a 10-chapter course is 10 map cards, and a library of subjects can use the same card with one
block per chapter. Tapping a block jumps to that section; tapping the card resumes.

**Practice home: B when the picker is on All chapters, A when it is on one chapter.** They share every component (Continue
card, list cards, section cards), so this is one design with two arrangements, not two designs.

**Section page: as mocked.**

If Asim prefers fewer ideas, the safe single choice is A everywhere: it is the calmest and the easiest to build.

## 4. What changed from mock-v2 and why

- Rows became cards on the Course page, the Practice lists and the section's questions, because each of them is a thing
  you open and he found rows less clear.
- Sizes now follow importance: a bigger resume card, bigger tiles for bigger sections, slim cards for one-question sections.
- The list cards preview the actual question ids, so "To review 8" tells you which 8.
- Kept from v2: Course as a real page, one primary button per screen, counts once, no eyebrows, no all-caps labels, no
  middle-dot strings, no arrow glyphs on buttons.

## 5. Build notes (for later, when a direction is chosen)

Same file map as PROPOSAL-v2 section 4. New pieces: `.card` base, `.hero`, `.map/.mbar/.mb` (course map),
`.tile` and `.ptile.w2` (bento), `.lcard` (list cards), `.qc` (question cards), all in `mock-v3/v3.css` on top of
`mock-v2/v2.css`, ready to move into `engine/course.css` and `design/lesson.css`. Section blocks in the map need
per-section slide counts and seen counts, which `engine.js` already computes (`chIdx`, `seen`).

## 6. Built 2026-12-12 (after Asim's answer)

Asim chose between A and B for the Course page and asked for fewer things in Practice, smooth movement across sections and
folding sections. What shipped in the build (not published):

- **Course page (`#home`, alias `#course`)**: a real page with its own history entry. B's top row (Continue with the chapter's
  segmented bar, and a Practice card that leads with "N to review") over A's chapter cards (number tile, title, slides seen,
  progress line, a Practice footer per chapter). Why the merge: B answers "what now" at a glance, A makes each chapter one clear
  box. One filled button on the page (Continue). Moving progress is one quiet link that unfolds Copy and Paste.
- **Chapter switch**: tapping a chapter card resumes it; a toast says "Chapter N, where you left off" with "Back to Chapter M".
  Browser Back and Esc leave the course page.
- **Top bar**: a path, "ICS 343 / Local Area Networks" (or "/ Practice"); the first part opens the course page. The phone
  chapter switcher in the progress row is gone; the contents sheet starts with "All chapters".
- **Rail**: "All chapters", the chapter's name and seen count, search, then this chapter's sections only. A search still runs
  over every chapter and names the chapter above its hits. Collapsed: the course button and the section rings (no chapter squares).
- **Practice home**: title (the chapter, "Chapters 4 and 6" or "All chapters") with one Chapters picker; one line of progress;
  Continue; a mixed-set link; list cards (To review, Key, Marked) only when they have something; section cards sized by
  question count. With several chapters, each chapter is a folding group: open for the chapter being read and the one last
  practised, every other one folded, and the student's own choice remembered (`:qbnav` `open`). Skipped questions sit in a
  closed "Questions left out".
- **Section page**: the next question in full with one button (Start this section / Continue with / Retry), Lesson slides
  next to it, then every question as a card. The filter switch appears only on sections with more than 8 questions.
- **Question page**: id, Key, Mark above the question; Ask the tutor, Lesson slides and "From the book" (the conversion note
  and the book's wording) under the answer; the strip only with 2 or more questions; the four go-to boxes are gone.
  **Next at the end of a section carries straight on into the next section's first not-tried question** (the bar names it).
- Removed tells: eyebrows on Practice, tracked capitals on Continue and the feedback labels, arrow glyphs on Next, Back,
  Previous, Continue and Try it, middle-dot strings in the new chrome, the tab's count badge.
- Kept as they were: slide content, slide ids, saved progress keys and records, the teaching widgets (their step controls
  still use arrows), the "Practice ·" slide titles and the quick-check eyebrow (tests and the lesson's own naming use them).
