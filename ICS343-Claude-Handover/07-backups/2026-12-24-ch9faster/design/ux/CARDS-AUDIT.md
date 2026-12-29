# Chapter cards audit and redesign (SWE 316, 2026-12-14)

Scope: course home chapter cards (`courseHTML` / `ccHTML` in `engine/engine.js`, styles `html.lay-wide .u1-cc*` in `engine/course.css`) and Practice home (`design/qbank.js` `mxHTML`, `chhV2`, styles `html.lay-wide .qp-mx*`, `.qp-chh`, `.qp-sc` in `design/lesson.css`). Everything is gated on the `lay-wide` root class; ICS 343 renders as before. Backups: `../07-backups/2026-12-14-cards/`.

## What was wrong (before)

What a student wants at a glance on the course home: where am I, what is next, what is weak, how much is left before the exam.

1. Density. Ten full-width cards, each about 150px tall, for three facts (number, title, slide count). Nine chapters need four screens of scrolling on a laptop.
2. Nothing says what a chapter is about. "Singleton Pattern" is only a name; a student revising across chapters cannot tell which one holds the idea they are missing.
3. The big number tile is the loudest thing on the card and carries the least information (the number is already in the order).
4. No sense of time. "Not started, 45 slides" does not tell a student whether a chapter fits in the evening before the exam.
5. "What is next" is missing. The card opens the resume slide, but the student cannot see what that slide is.
6. Weak spots are buried. "To review" appears as small red text after the count, on a separate Practice row that looks like a table footer.
7. Learn and Practice look like two different products: home uses a 64px tile and a thin bar, Practice uses rings, per-question dashes and a 44px tile.
8. Affordance. The whole upper box is one button with a chevron, the Practice row is a second button styled as plain text: two click targets with no visible button shape.
9. The review chapter looks like any other chapter, though it has a different job (read in the last hour).
10. Practice home led with "Start here" (one arbitrary question) and a text link "Or a mixed set of 10". Neither helps a student revise across chapters on purpose.

## Ideas considered

| Idea | Source of the idea | Decision |
|---|---|---|
| Responsive grid of compact cards (3 / 2 / 1 columns) | Linear, Khan Academy course grid | Chosen. Nine chapters fit on one laptop screen. |
| One line "what this chapter answers" under the title | Brilliant course cards (a promise, not a name) | Chosen. Pulled from the chapter's start slide heading (`S[c.first].h`), the "Pattern:" prefix stripped. No new data to maintain. |
| Small structure glyph per chapter in the deck's UML style | Brilliant's per-course illustrations, textbook margin figures | Chosen. A 64x44 line drawing of the pattern's shape (Composite tree, Observer fan-out, Facade front, Command chain, State cycle, Template steps). It doubles as a memory hook for the structure, which is exam material. Picked by a word in the title; a chapter with no match shows none. Replaces the number tile. |
| Two stat columns, Learn and Practice, same shape | Duolingo / Khan progress pairs | Chosen. Big number, "of N", 4px bar, one foot line. Same treatment on both sides makes Learn and Practice read as one product. |
| Progress rings | Apple Fitness, the old Practice rings | Rejected for the home cards: two rings per card read as a dashboard. Bars line up across a grid and compare better. Rings stay in Practice section cards (existing motion kept). |
| Ticket-stub footer: two halves, "Continue >" and "Practice >" | Linear issue footers, boarding passes | Chosen. Two clear 48px targets without two heavy buttons per card. Only the current chapter's Continue is filled, so the page has one primary action. |
| Highlighted current chapter | Duolingo path "you are here" | Chosen, calm: "Reading now" tag drawn with the deck's yellow highlighter, steel border, filled Continue. |
| Exam-eve review as a distinct full-row card | Exam-prep apps' "final review" block | Chosen. Full row, soft paper, stacked-sheets glyph, "Before the exam" kicker, one Start. |
| Streaks, XP, badges, confetti | Duolingo | Rejected. Studies in bursts before exams; gamification is noise here. |
| Per-chapter percentage badge | Common dashboards | Rejected. Duplicates the bar and the count. |

## Small details kept (each one a student acts on)

- **About N min left** (Learn foot). From unseen slides x 0.9 min, rounded to 5. Lets a student plan the session: "Facade, about 45 min, fits before dinner." Shown as "about 40 min" for unstarted chapters.
- **Next: slide title** (only on started, unfinished chapters). Says exactly what Continue opens, so the student knows where they will land.
- **N to review** (Practice foot, red) and a red dot on the Practice half of the footer. The one weakness signal, pointing at the action that fixes it.
- **N checks to redo** (Learn foot, red, only when a quick check was missed). Same reason, on the Learn side.
- **All right / All read** when a side is complete: closes the loop so the student can skip it.
- **Start / Continue / Read again** as the action word, so the button says what happens.

## Details rejected as filler (per Asim's correction)

- **Last visited time.** Not actionable; the student knows when they studied.
- **KEY questions left.** Already one tap away in Practice (Key filter); on the card it is another number that does not change what the student does next.
- **Weakest section name.** Considered; the to-review count plus the dot already send the student to Practice, where sections show their own red counts. Two weakness signals on one small card is clutter.
- **Source mix (past / practice / generated) on home cards.** Useful only when choosing questions, so it lives in the Practice revision-set panel.
- **Quick-check counts.** Only shown when one needs redoing.

## Practice home: "Start here" replaced by a revision-set panel

Decision: in SWE 316 the "Start here" card and the "Or a mixed set of 10" link are replaced by one panel, **Revision set: Mix questions across chapters**:

- **Chapters**: number chips (with short names on wide screens, numbers only on phones), All by default; a red dot marks chapters with questions to review. Opening Practice from a chapter card preselects that chapter until the student picks their own.
- **Questions**: All / Past exams / Practice exams / Key only (only the sources that exist are shown).
- **Size**: 10 / 20 / All.
- A live line: "N questions match. The set starts with 4 to review, then 174 not tried", which explains the order before the student commits.
- **Start N questions** builds the set with the existing `buildMix` (to review and not tried first, taking turns across chapters and sections), now taking the panel's options, and opens it in the existing `#mixed` route.
- A set in progress shows as "Set in progress, 3 of 10 done >" in the panel header.
- Choices persist in `NAV.mixo`.

Why: it is the one thing a student revising the night before actually does: "give me 20 past-exam questions from 11 to 16, wrong ones first". The single "Start here" question was arbitrary.

## Practice cards aligned with home

- Chapter accordion bars: kicker "CHAPTER 8", the same structure glyph, title, and a 4px right/review bar under the done count. Accordion and motion kept. On phones the count and bar drop under the title.
- Section cards: 16px radius, same border and 2px hover lift, 4px meters.
- Shared tokens on `html.lay-wide`: `--cc-r`, `--cc-pad`, `--cc-lift`.

## Checks

- 1400 and 390, light and dark: no page errors, no horizontal overflow; all card buttons at least 44px; focus-visible outlines on every control; hover lift uses transform only (no layout shift), off under reduced motion.
- Panel: chip, source and size toggles keep focus after redraw; Start opens `#mixed` with the chosen size and chapters.
- ICS 343 build: old cards, old Practice home, no `u1-cc` or `qp-mx` markup.

## Inside a chapter, chapter switching, exam-eve card (2026-12-14, student feedback round)

Backups: `../07-backups/2026-12-14-practice-polish/`. All gated on `lay-wide` (qbank `V2()`, `drawHomeV2`; CSS `html.lay-wide`, `.qp-v2`); ICS 343 renders as before (checked: no `qp-v2`, `qp-rail`, `u1-ex` markup).

What was wrong: the only way between chapter panels was a small "Chapters" popover at the top right; section cards had three anatomies (ring card, wide `w2` card, bare one-question card "The problem / 1 question"), titles wrapped beside the ring, rows had uneven heights, "Class activities" looked like a leftover; Practice home listed chapters as full-width accordion rows; the exam card had a huge right half holding one "Continue" and a "Next" line squeezed bottom-left.

Changes and why:
- **Chapter rail** (`chRailHTML`): a segmented strip, All plus every chapter (number over short name), sticky right under the top bar (its top is set from the bar's real height, which differs on phones), the current chapter raised, a red dot for to-review, a 2px green line for progress. Phones scroll it sideways with the current chapter centred. It replaces the popover in SWE 316; mixing chapters stays in the revision-set panel. Rejected: the sidebar alone (hidden on phones, and students did not find it), a dropdown (one more tap, hides the options).
- **Previous / next chapter cards** at the end of a chapter panel (`chPN`), the last one leading to All chapters, so moving on never needs the top of the page.
- **Chapter header** in the card language: kicker "Chapter 9", title, the chapter's structure glyph in accent, done line, a 4px right/partly/review bar instead of 28 dashes, then lens pills (To review, Key, Marked) only when they hold something. The old full-width "Key questions" card is gone in SWE 316.
- **One section-card anatomy** (`secCardV2`) for every section, one-question ones too: kicker "Section N" (or "Class activity", which explains that card) with a KEY count when the section has key questions; chevron down (opens the list) or right (one question, opens it); title held to two lines; done count with the single signal that matters (to review red, All right green); the per-question meter; the source mix. No rings (they repeated the meter and the count, and squeezed titles). Equal heights in a 3 / 2 / 1-column grid; no wide cards.
- **Opened section** spans the whole row under its card (dense grid, so the cards around it do not move), with a header (name, Open section) and the questions in columns.
- **Practice home chapters** as a card grid (`pcCard`): kicker, title (up to 3 lines), glyph, big done number, 4px bar, to-review signal, foot "N sections >" (foot hidden on phones to keep cards short). Each card opens that chapter's panel. On a chapter panel the revision set moves below the sections, the sections being what the student came for.
- **Empty state**: a chapter with no questions says so and points at the rail; filter empties keep their own messages, restyled on soft paper.
- **Exam-eve review card** (`examCC` in engine.js): the review is one route through the course, so the card shows it. Left: kicker, title, promise, "5 of 16 read, about 10 min left" with a bar, and one real button (Start the review / Continue the review / Read it again) at the bottom. Right, on white: "The route, 7 stops", the chapter's sections on a vertical line, ticked green when read, the next stop ringed and labelled Next (this replaces the squeezed Next line), each stop a link to its first slide. Phones stack the two halves.

Checks: 1400 and 390, light and dark: Practice home, ch9 panel, rail click (hash `#practice-ch9`), next-chapter card (`#practice-ch11`), All (`#practice`), opened section, sticky rail top equals the bar height after scrolling, exam card with progress; no page errors, no horizontal overflow, no button under 40px in the panel. Critique rounds: (1) a name clash with the sidebar's `railHTML` drew the collapsed sidebar in the page, renamed; (2) the rail overflowed at 880px, so names went under the numbers and "Template Method" shortened to "Template"; (3) the rail stuck 30px low on phones, now measured; (4) "1 slides", clipped chapter titles, and the exam button floating mid-card fixed; phone chapter cards shortened.
- **"From the book" disclosure** (`details.qb-orig`, the "Original: ..." line and the original wording) is no longer rendered on SWE 316 question pages (`!V2()` in qbank `itemHTML`), per Asim; ICS 343 keeps it (checked: 0 on 28 SWE questions, 30 of 30 on ICS).
