# Practice as real pages: home, section, question

Asim, 2026-12-11: "The questions form is bad. I prefer them in a real style: boxes with an outer line. I can open pages
that have boxes and many easy navigation ways." Reference: his older practice app (structure taken, look not taken).

## What was wrong with the flat list

- One long list of borderless rows. A row and the page had the same surface, so nothing read as "a thing you open".
- A question opened in place (accordion). The list jumped, the question had no page of its own, and there was no
  previous / next, only one "Next question" button at the very top.
- No overview. With 46 questions in Chapter 3 the first screen was already a wall.
- The "Practice from the book" slide showed a second copy of the same questions inline, in a different layout.

## Structure

Practice keeps its place in the Learn | Practice switch and its equal standing (see PROPOSAL.md). Top bar and rail stay.
The reading column becomes one of three pages:

```
Practice home ──> Section page ──> Question page
 section cards     question cards    one question, one outlined card
 start / continue  start section     strip of numbered boxes, previous / next
 filters           filters           go-to boxes
```

1. **Home.** Title, totals and one meter segment per question. One loud box: **Start here / Continue / Review a missed
   one** (the next question not tried, after the one last opened). One row of filters. Then one outlined card per
   section: question count, key count, name, meter, done / total, "n to review". Chapter 3 shows five cards, not 46 rows.
   With a filter on (Not tried, To review, Marked, Key, or a type) home becomes a queue: the matching question cards from
   every section, grouped under section names.
2. **Section.** Back link (All sections), name, totals, meter. **Start this section** (it turns into Continue with P4-3,
   Retry P4-3, Go through it again), a Lesson slides link, the same filters, then a grid of outlined question cards:
   id, KEY badge, state (Not tried / Right / Partly / Wrong, in words and colour, plus a tinted outline), first lines of
   the question, kind, Original or Converted, Marked. Previous and next section at the foot.
3. **Question.** Back link to the section, "3 of 12", a strip of numbered boxes coloured by result (tap any box), the
   question in its own outlined card with the unchanged answer UI, the book's wording, Ask the tutor and Mark. Under it
   four go-to boxes: Next not tried, This section, Practice home, Lesson slides. The frosted bottom bar carries
   Previous and Next; Next becomes the filled primary button once the question has an answer, so there is one primary
   action at a time (Check first, then Next). At the end of a section Next reads "Next section".

## Navigation routes (one tap from any practice page)

| To | How |
|---|---|
| Practice home | rail "All sections", back link, go-to box, Practice tab pressed again, Esc |
| The section | back link on the question, go-to box, rail section row |
| Another question | strip box, Previous / Next, arrow keys, swipe, rail question row, rail search |
| Next not tried | go-to box, N key, the Start / Continue buttons |
| The lesson | "Lesson slides" on the section and the question, "Back to the lesson" in the rail, Learn tab |

- **The rail belongs to the mode.** In Practice it lists sections with done / total and, under the open section, its
  questions with a state dot. Slide rows are not shown in Practice, so tapping the rail never flips to Learn by
  surprise. The only way to Learn from the rail is the row that says so. Collapsed, the rail keeps the numbered rings
  (ring = questions done, dot = something to review). On the phone the contents sheet does the same and is titled Practice.
- **The Practice tab remembers.** From Learn it returns to the practice page you left. Pressed again it goes home.
- **Lesson slides link** goes to the slide you were on if it is in that section, otherwise to the section's first slide.
- **The "Practice from the book" slide** is now a launcher: the section's key questions as the same cards, a Start
  button, and a link to the whole section. No second copy of the answer UI.
- **Browser / hardware back** steps question -> section -> home -> lesson through the History API (push on a change of
  level, replace between sibling questions so 46 questions do not make 46 back presses). It is wrapped in try / catch
  and nothing depends on it: every step also has a visible control.
- **Keys:** arrows previous / next, N next not tried, 1 to 8 pick a multiple-choice option, Esc up one level.
  **Swipe** left / right on a question page, ignored when the touch starts on a button, input, option, drawing or the strip.

## Look

Unchanged palette, type, glass bars, marker KEY badge. The change he asked for is the outline: cards, chips, strip boxes,
options and inputs inside a question get a real 1 px border (`--qline`, mixed from `--muted` and `--line`), on a card
surface one step brighter than the page. State colour comes from `--good`, `--bad`, `--amber-*` only.

## What came from which reference

- **His practice app** (explored headless, network blocked): the three-level page model, "Start here", "0 of 124 done"
  on section cards, "Start this section", the status filters, question cards with number, first words and type.
  Not taken: the green accent, the tutor box under every question (the deck has its side panel), "Mark as done".
- **UWorld / AMBOSS question navigator:** the numbered strip where every question is a box coloured by result with a
  flag mark, always visible while answering; previous / next fixed at the edge of the screen.
- **Khan Academy unit page:** one card per skill with its own progress, and a single "up next" call to action above
  them; practice and lessons as two sides of one unit (already the basis of PROPOSAL.md).
- **LeetCode problem list and problem page:** status as the first thing on every list item, status and tag filters in
  one row above the list, the list still reachable from a problem (their side drawer; here the rail), previous / next
  problem within the current filtered list rather than the whole set.
- **Anki deck list:** counts on the deck row itself (new / due), which is why "n to review" sits on the section card.

These four are from working knowledge of the products, not re-checked online today.

## Not changed

Question content, answer checking for every kind (except the number parser fix), the tutor's one-question mode, saved
answers (`<LESSON.key>:qb`, same record format). One new key, `<LESSON.key>:qbnav`, remembers the last opened question.

## Phase 2 (2026-12-12): practice across chapters

- **Chapter level on Practice home.** Chapter chips under the title: All, Ch 3, Ch 4, Ch 6, each with done / total. The
  chosen chips are filled (they choose what the page is about); the status chips below keep an outline only. From All, a
  chapter chip narrows to that chapter; after that each chip adds or removes its chapter, so "Ch 4 + Ch 6" (the quiz) is two
  taps. The choice is saved (`:qbnav` `chs`). Practice opens on the chapter being read; a set of chapters stays as chosen.
  Section cards sit under chapter headings, so section names no longer carry "Ch N ·" (the flatten.js shim is gone).
  Deep links: `#practice` (every chapter), `#practice-ch4`, `#practice-ch4-ch6`.
- **Mixed practice (`#mixed`).** A box under Continue: 10 questions from the chosen chapters. Not tried and to-review first,
  taking turns chapter by chapter and, inside a chapter, section by section; topped up with the questions answered
  longest ago. It plays in the normal question page, the strip showing this mix's results (a red underline marks a
  question that was wrong before and is not redone yet), with "From Ch 4 · section" above the card. The queue is saved
  (`:qbnav` `mix`), so it survives a reload; the box turns into "Continue the mix" with its own meter, plus "New mix".
- **Rail and phone sheet:** chapter > section > questions. Chapter rows use the Learn outline's rounded squares; a
  chapter row opens that chapter's Practice home. The collapsed rail shows chapter squares, a hairline, then the open
  chapter's section rings numbered within the chapter.
- **Phone / tablet chapter switcher:** "Ch 4 · LANs" at the start of the progress row in Learn, opening the chapter panel.
  The first row (outline, Learn | Practice, tutor) is unchanged; the button is 44 px tall but uses negative margins.

What came from where (Khan Academy and Anki checked online on 2026-12-12; Duolingo, Brilliant and Coursera from working
knowledge, not re-checked):
- **Anki filtered decks:** a temporary queue built from a search across decks with a card limit and an order, which can be
  rebuilt or emptied while the cards keep living in their home decks. Taken: the mix is a saved, rebuildable 10-question
  queue over the chosen chapters; questions keep their home section and their saved answers.
- **Khan Academy unit test / course challenge:** one assessment that samples skills across the whole unit or course,
  next to per-unit practice. Taken: Mixed practice sits beside the per-section work on the same home, scoped by the same
  chapter choice. Not taken: mastery levels going down on a miss.
- **Duolingo practice hub:** a personalised session built from your mistakes plus new material. Taken: to-review
  questions first, alternating with untried ones.
- **Interleaving** (the reason for round-robin across chapters and sections rather than chapter blocks) is the standard
  study-skills finding; the queue alternates on purpose.
- **Coursera mobile week selector, Kindle / Apple Books chapter line:** the chapter name lives next to the reading
  progress and opens a list. Taken for the phone switcher.
