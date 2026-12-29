# ICS 321 (Database Systems): course notes

Status (2026-12-23): material read, teaching proposal given in chat, **nothing built**. Agree with Asim first.
The course code comes from the PDF headers. The name "Database Systems" is our reading of the content, Asim has not stated it.

## Facts from Asim (2026-12-23)
- The exam is all MCQ. The number of questions is unknown.
- Some questions will come from the material's challenge and participation activities.
- It will be "very very very hard", but on the content and not outside it.
- The ICS 343 deck is the old system. This one must be multiple times better and different, not a copy.
- Wants an ideas agent asked first (interactive diagrams, ways of teaching), then a chat, then building.

## Material (in Downloads, never publish)
| File | Chapter | Pages | Participation | Challenge |
|---|---|---|---|---|
| `zyBooks (1).pdf` | 6 Logical design to tables | 51 | 24 | 3 |
| `zyBooks7.pdf` | 7 Normal forms | 37 | 19 | 1 |
| `zyBooks8.pdf` | 8 Storage, indexes, physical design | 84 | 43 | 3 |
| `zyBooks9.pdf` | 9 Transactions | 95 | 41 | 5 |

- 127 participation activities: about 59 are animations, about 68 hold questions (about 200 numbered items, plus matching).
- **Privacy:** every page carries a student's name and an account number as a watermark. Never copy them into any file.
- **No answers are printed.** Every key must be worked out and checked by a second method.
- **Only the first level of each challenge is printed.** The level bars show 43 levels in total, so 31 are missing: 6.1.1 (1), 6.2.1 (3), 6.3.1 (3), 7.2.1 (2), 8.2.1 (4), 8.3.1 (5), 8.4.1 (5), 9.1.1 (1), 9.3.1 (3), 9.4.1 (3), 9.5.1 (1). Ask for screenshots.
- The lab model solutions are empty boxes in the PDFs.

## Places where the material disagrees with itself (check before writing a key)
- Kilobyte: 1,024 bytes in 8.1 (84 bytes unused, 3,176 and 8,065 blocks), but blocks are 4,000 bytes in the 8.3 and 8.4 arithmetic.
- Business class is boarding zone 3 in 7.1, but zone 2 in Figure 7.3.1.
- 7.2.4: the description gives TaskProject the key (TaskName, ProjectName), though TaskName alone is unique.
- 8.5.3: the description gives PostalCodeIndex Non_unique = 0, though the text says PostalCode is not unique (so 1).
- 8.5.7: the first EXPLAIN row lists key = PRIMARY, but the highlight and the text say NULL.
- 9.2.6: the description of the cascading schedule has the roles reversed. The captions are right: T1 rolls back, so T2 must.
- "Depends on" is "at most one" in the definition, and "exactly one" where first normal form is defined.
- Crow's foot and R/U/P notation is used in chapter 6 but was introduced in an earlier chapter we don't have.

## Checked by calculation
Column storage 1,954 + 1,222 = 3,176 blocks; row storage 8,065; binary search log2(25,000) up to 15; fan-out about 300 gives 3 dense levels and 2 sparse; 9.2.2 gives Z = 3, 3, 2; the 9.2.1 challenge gives Z = 24, 4, 4.

## Files
- `ICS321-IDEAS-PROMPT.md`: self-contained prompt for the ideas agent. Put its reply in `ICS321-IDEAS-REPLY.md`.

## Decisions
- 2026-12-23, Asim: **chapter 7 is built first.** This picks the order only. Building starts after the ideas reply (`ICS321-IDEAS-REPLY.md`) and a chat, or when Asim says to start without it.
- Proposed for chapter 7, not agreed yet: teach the cause of repeated facts first (a column decided by something that is not unique), then second, third and Boyce-Codd form as three places that cause can sit. Keep the book's names, tables and definitions.

## Ideas reply (2026-12-23): `ICS321-IDEAS-REPLY.md`
Asim: take what is good, change what needs it, everything or nothing. My choices below are proposed in chat, building not started.
- **Take:** changes that do NOT alter the answer, mixed with ones that do. "Sure or unsure" on each answer. Predict before seeing the options (learning mode only). The student's wrong choice shown in a case where it would work, then the fact that defeats it.
- **Change:** Employee is not the opening of chapter 7, it comes after the two easier causes. "Changing the primary key never changes the answer" is true for third and Boyce-Codd form only, see below.
- **Later:** its chapter 8 and 9 models, decided when we reach those chapters. **Leave:** the mixed "exam desk" as the way in.
- Its 12 questions: all keys agree with my own check (4 to 7, 10 and 12 also run in code). They are extra questions, never marked as original.

## Chapter 7 facts found by `ICS321-checks.py` (keys and forms computed from the rules)
- **Employee has THREE candidate keys:** EmployeeID, (LicenseNumber, State), (LicenseNumber, PostalCode). The third works because PostalCode gives State. So Name is the only non-key column. Third form yes, Boyce-Codd no. (The first version of my prompt wrongly said two keys.)
- **EmployeeProjectTask** has two keys, (EmployeeID, ProjectName) and (EmployeeID, TaskName), so it has no non-key column at all.
- **Second form can depend on the chosen primary key**, because the book defines it with the primary key. Course with CourseCode is in second form automatically. With (DepartmentCode, CourseName) as primary key it is not. Same for Registration and Shipment. Third and Boyce-Codd verdicts do not change. Many other books define second form with candidate keys, so follow this book's wording.
- StudentCourse (lab) also has the key (StudentID, Term, ProfessorID).

## Asim's feedback on the plan
- 2026-12-23: **skip** the idea of one continuous lesson per topic with places to jump to, and its tap-only phone rule. The course stays as slides.
- 2026-12-23: Asim said **start, build the whole deck in one go (chapters 6 to 9)**, with agents, and a UI/UX agent working on the platform's look from start to finish (any size of change). Be token efficient.
- 2026-12-23, Asim, mid-build: **the content and the writing matter most and are the hardest to master, so find a way to mostly master them.** Method: the lead writes a real voice sample in chapter 7, then every chapter is tested by fresh readers who have only the slides and must answer hard questions, graded by key; where they fail, rewrite and retest with a new reader.
- 2026-12-23, Asim, mid-build: **go chapter by chapter: when chapter 6 is finished, publish it, then start 7, and so on.** (Order is now 6, 7, 8, 9.)
- Setup done: `04-source/courses/db321/` with ch6, ch7, ch8a, ch8b, ch9a, ch9b (8 and 9 split because each is twice as long). Watermark-free sources in `courses/db321/_src/` (private, never published). Platform backup: `07-backups/2026-12-23-platform-before-db321/`.

## Build log
- 2026-12-23: chapter 6 has 39 slides (6 quick checks with diagrams), `systems/db-kit` figures, look `petrol`, 100 Practice questions (55 printed, 45 new). A blind solver with only the slides got 95 of 97 scored; both misses (6.1.4 (3), 6.1.7 (4)) are judgement keys, and the slides now teach what they need. Not published yet.
- Quick checks can show a figure: slide fields `qfig` (html) and `qafter` (hook name), added to `engine/engine.js` and `engine/flatten.js`.
- Tools: `_tools/blind.js` (questions without keys, then grading), `_tools/shots.py` (contact sheets and overflow list).
- 2026-12-23: chapter 7 has 27 slides and 93 questions (49 printed, 44 new), blind solver 92 of 92, its remarks fixed. Figures (`systems/db-nf`) still being built, not published.
- 2026-12-23: **chapter 6 is live as a private page, r1**: https://claude.ai/artifact/VfQCJzgKycVr5zYz5HgXuT (slug `e81c70ae-ea07-4dcc-a5aa-348f1c1a3872`, version `1798030340-cee0`, `sample` declared). File: `08-publish/db321/index.html`. Later chapters go to this same link: read the live version first, publish with `publish_files`, build with `ship.sh ch6,ch7,...`, and update `search` in `course.json` to name the chapters included.
- Not checked for r1: the tutor on the live page (browser pane is not signed in), Notebook, search, Practice "Mix", slide motion.
- Shared files edited by the design work: `engine/engine.js`, `engine/flatten.js`, `design/qbank.js`, font line in `tools/build.py`, `tests/test_course.py`. Copies in `07-backups/2026-12-23-before-petrol` and `2026-12-23-platform-before-db321`. net343 and swe363 build and pass test_course (designer's report).

## Asim's feedback on r1 (2026-12-23)
- The design is a step DOWN from ICS 343: "u have lowered the bar soo much". Adding things is fine, lowering the level is not.
- **The student must be able to choose between themes**, never one theme only. The dark glass theme of 343 was good: bring it, improvements welcome.
- 2026-12-23: **reuse code from the other decks and improve from where they ended** (Asim). So db321 goes back to the `desk` base with the `ui-palette` picker and dark glass; improvements are built on top, never a fresh look from zero.
- 2026-12-23: chapter 7 figures (`systems/db-nf`) done. Slide `ladder` corrected: an arrow into a key column creates a second key, so every combination with D → B stops at third (proved by code). Arrows removed from the Booking question figure, they gave five answers away. Build check file: `_build/db321/l7.html`.
- 2026-12-23, Asim: **teaching is P0, Practice is P1.** What matters inside teaching: the reasoning, the links between topics and between sub-topics, and choosing how each specific topic is presented. "At the end I am going to read and interact, that is the most important thing": judge every slide by reading it and using its figure.
- 2026-12-23, Asim asked why only the UI agent was working. Work now runs in parallel: figures, questions, slides and design at the same time.
- 2026-12-23, Asim: **the exam will have 50 to 75 questions**, so they must memorise, compare and distinguish many concepts. Contrast confusable ideas inside the slides where they meet (form chosen per pair, no fixed compare box), distinguishing questions in Practice, a review with a mixed 50 to 75 question mock.
- 2026-12-23, Asim: take the diagrams to the next level. Meaning, in their words: "in terms of the design and interractions i mean they sound a bit cheap and the hover mechanic is meh i hover and many random things get highlighted". Cause found: `systems/reading` main.js 130 to 133 lights words and parts whenever the mouse crosses any table cell or linked part.
- 2026-12-23, Asim: "maybe the reading must get better maybe u need to search for skill and articles to know how to get it better and learn from them then judge what u see is better". So: research first, then judge.
- 2026-12-23: fresh reader report on ch6 and ch7 (language, 24 items; reasoning and links, 28 items). Biggest: ch7 `ladder`, `lab`, `third-formal`; ch6 `read-back` stands before `plural`.
- 2026-12-23, after reading on teaching (Distill, Victor, Case, NN/g; McNamara and Kintsch, interleaving and signaling studies seen only as search summaries, not checked in full). Judged worth using: a slide teaches fully without touching the figure; open with a question or a case that fails, then the rule; tell the reader one precise thing to try and what to expect; link words only to the exact part named; readers new to a topic need the links between sentences written out; put confusable ideas next to each other; hover needs a short rest before it acts, a click for anything bigger. Not adopted: scroll driven stories, free sandboxes.
- 2026-12-23: calm pointing in `systems/reading` for courses with "ui": 2 (figure hover off, 415 of 708 cells reacted before, 0 of 169 sampled after). Backup `07-backups/2026-12-23-before-hover`.
- 2026-12-23: second fresh reader on the rewritten ch6 and ch7: all 8 "tell apart" tasks right, 20 smaller findings, 14 fixed. Chapter 8A: 21 teaching slides and 6 checks written (`ch8a/content.js`), 74 questions; 8B: 69 questions written, slides not yet. Key 8.3.10 (1) "indexes always slow inserts" = False (primary index finds the block), noted as a judgement.
- 2026-12-23: slides written for 8B (18 teaching, 7 checks), 9A (22 teaching, 8 checks) and 9B; tutor notes and word lists for 8A to 9B. Blind solvers (read only the slide text): 8A 74/74, 8B 68/68, 9A 70/72 (one format miss, one missing sentence about deadlock and serializable schedules, added). Their sentence notes were applied where they helped. Figures for 8 (`db-store`) and 9 (`db-tx`) are still being built, so none of 8A to 9B has been built or seen yet.
- 2026-12-23: 8A built and every slide seen in dark glass at 1600x900, no page errors, figures of `db-store` match the text. Open: the bottom fade hides the Remember line until you scroll (designer is on it). Review chapter `rev` written (14 slides, `rev/content.js`, `widgets.js`, `tutor.js`), not in course.json yet because `db-tx` is not registered. Mock paper 1 (60 questions) is being written in `booklets/mock-1`. SET DEFAULT is not in the course's material, keep it out.


## Builds after r1 (logged 2026-12-23)
- **r2** (live version 1798034066-2476): chapters 6 and 7 in the new design, theme picker on the home page.
- **r3**: the whole course. Chapters 6, 7, 8A, 8B, 9A, 9B (214 slides, 470 practice questions), the review "Tell them apart" (rev, 15 slides) and one mixed mock exam (booklets/mock-1, 60 questions, 120 minutes is our guess).

### What Asim said on r2 (2026-12-23), with a screenshot
- "the code isnt clear": the slide highlighter pen (`mark` with !important, design/lesson.css:341) was painted over highlighted SQL in db-kit. Now a quiet tint with syntax colours kept. Tables stand side by side only if no line has to break. RULE: test text inside figures for contrast too.
- "why the next and back are trabbed on the right side?": the dock is now centred under the reading column, always 600 px wide, so Next does not move between slides. Never put it at the right again.
- "optemization glichis and llagging": measured with Playwright on the real GPU (`_build/perf3.py`). Causes: live blur (backdrop-filter) on every card, and rules of all five themes tested on every slide change. Fix: blur only on overlays (course.css section 20) and system `ui-lean`, which switches off the rules of themes not in use. Glitch: a card's glass edge was drawn round the whole page when the figure was taller than the window (44 slides), fixed in course.css section 21, check with `_build/rim.py`.
- "use playright for screen testing": screen tests are done with Playwright.

### Blind solving
8A 74/74, 8B 68/68, 9A 70/72, 9B 60/61, mock exam 60/60 (readers had only the slides). The 9B miss led to a new sentence on `boundaries`.

### Open
- Second normal form is defined by the primary key, as in the book. Some textbooks use all candidate keys (mock question 41). Ask which one the professor uses.
- Asim did not say which exam this is, so the paper is called "Mock exam" (`qb.mockWord`, new optional setting in design/qbank.js, backup 07-backups/2026-12-23-mock-word).

### r3 is live (version 1798040425-8576, same private link)
Tests on the exact file: test_course and test_layout ERRORS [] at 1180 and 390, leak scan clean. Text contrast scanned on all slides in five looks, but text standing on gradient cards in the glass themes is not covered by that script (`_build/contrast.py`); three words are slightly under 4.5 (Workbench "allowed" 4.0 and "NULL" 4.4, Classic light "CHAR(3)" 4.4).
Speed on Asim's GPU, before and after: slowest frame after Next about 283 ms, now 83 ms. The first scroll of the home page in a fresh browser still has a short stutter (200 to 250 ms), later scrolls run at 60 frames.
Shared files changed for r3: design/qbank.js and design/mockexam.js (mock label). 343, 363, 326 and 316 build after the qbank change, 343 and 363 also after the mockexam change. No pixel comparison was made.
Not tested: the AI tutor on the live page. The designer and both figure agents stopped when the network dropped, so the last look of the db-store and db-tx figures (thinner lines like db-kit) is not finished.

### r4: the finish on the chapter 8 and 9 figures (Asim: "Polish the diagrams")
- db-store: row tables have the header band and frame of chapter 6 and 7, EXPLAIN and SHOW INDEX code is coloured and lies in a recess (kit().sqlHTML), the list of choices lies in a trough, unused space is a quieter red, two choices are tabs. The time axis no longer prints 1,000 over 10,000. The pointers of `balanced` were drawn before the taller tree had moved the other one, so one started in empty space; both trees now stand before any line is drawn.
- db-tx: recovery log and SQL scripts lie in a recess, one kind of arrowhead everywhere.
- Text inside drawings uses the label font of the slide (the rule of rd-nt-figs gave it Atkinson). Overridden for this course only, course.css 23.
- Back and Next are centred in Workbench and Classic too (24); until r3 only the glass themes had it.
- ui-lean trap: never put two themes in one `:is([data-pal=..],[data-pal=..])`. It reads that as both at once and switches the rule off. Write one rule for each theme.
- Workbench always runs with data-theme dark (picker.js). Testing it with light gives false faults.
- Backup before this work: 07-backups/2026-12-23-finish.
- r4 is live, version 1798042414-3ec0, same private link. test_course and test_layout ERRORS [], contrast 0 in all five looks (work with dark), 343, 363, 326 and 316 still build.

### r5: no calculation on the exam (Asim, 2026-12-23)
- NEW FACT from Asim: "we have just been told the exam wont feature clculation quistions". So: Practice questions that need a calculation are TAGGED as not in scope (kept, not deleted), and the teaching moves "more towards the ocncepts of what the calculations do rather than calculate".
- Backup before this work: 07-backups/2026-12-23-nocalc (courses/db321 and systems).
- **r5 is live**, version 1798048111-fa97, same private link. 487 practice questions: 57 tagged "Not in scope", 430 in scope.
- Where the line is: a question is a calculation if you must divide, multiply, take a logarithm, a remainder or a percentage. Tracing (rows that disappear, what a log restores, counting tables) and "all index blocks plus one table block" stay in scope. When unsure, left in scope.
- The list of tagged ids is `qb.out` in courses/db321/course.json ({word, why, ids}); add or remove an id there. New optional setting in design/qbank.js: tag on rows and questions, filters "In scope" and "Not in scope", and Continue, Next to review, due list and mixed sets pass over tagged questions. design/tutor2.js tells the tutor about the tag. Off in the other courses.
- Slides rewritten toward meaning: 8A row-storage, column-storage, hash, deep, dense-sparse, count-scan, binary; 8B fan-out, few-levels, reads, checks q-levels and q-reads; rev one-calculation. The book's numbers and formulas stay as examples. Figures: levels say what each level lists instead of a division.
- Mock: 7 questions replaced (refs 8f, 8g, 8j, 8k, 8e, 8b, 6a) and one option of 8l. Six old ones and the two old quick checks moved to Practice with the tag (X8A-44 to 47, X8B-43 to 46). 9 new concept questions (X8A-39 to 43, X8B-39 to 42).
- Tests: test_course and test_layout ERRORS []; contrast 0 in five looks (before the last phone rule); 343, 363, 326, 316 build. No blind solver has tried the new questions.

### r6: generated questions tagged and hard (Asim, 2026-12-23)
- "make sure the quistions u generate are both tagged and hard not easy and need thinking and memorization from me". RULE for every question we write: a visible tag that says it is ours and not from the book, and it must need BOTH a remembered fact and a step of thinking. One-fact recall and options that fall by common sense are too easy.
- Backup before this work: 07-backups/2026-12-23-hard.
- **r6 is live**, version 1798050393-0848, same private link. 487 practice questions: 240 from the book, 247 generated (44 of those are also "Not in scope").
- Cause of the missing label: tools/public_strip.js removes q.from. The tag goes by the id prefix instead: course.json `qb.gen` = {word, pre:"X", why}. Optional setting in design/qbank.js, off in other courses. Filters "From the book" and "Generated".
- 59 easy generated questions replaced with new ids (old ones are in the backup). Maps: _build/hard_map.txt, hard_map3.txt.
- Difficulty test used: a blind solver without the key answers every in-scope generated question and marks E (one fact, or guessable) or H (facts plus reasoning). All 203 were tested, keys agreed. Left on purpose although marked E: X9A-3. Rewritten after its last E and not blind solved again: X8B-57.
- Mock exam and quick checks: read again, not replaced. The mock page says that its questions are generated.

### r7: shorter chapters (Asim, 2026-12-23)
- NEW FACT from Asim: "work to  shorten the chapters a bit pls i have no very long time". So reading time counts now: cut repetition, warm-ups and arithmetic, keep every fact, example and figure.
- Backup before this work: 07-backups/2026-12-23-short/db321. Brief: courses/db321/_tools/SHORTEN.md. Gate: courses/db321/_tools/short_gate.js (lost numbers, terms, figure links, SQL; words before and after).
- **r7 is live**, version 1798059357-02d4, same private link. Lesson text of the six chapters went from 25,889 to 18,808 words (27% less): ch6 28%, ch7 28%, ch8a 27%, ch8b 25%, ch9a 28%, ch9b 28%. Same slides, figures, quick checks and Practice. The revision chapter (rev) was not shortened.
- The lead compared old and new text of all slides by eye. `key` lines now often add a contrast instead of repeating the prose, so read them as part of the slide.

### r8: 11 pairs of slides merged (Asim, 2026-12-24)
- From Asim: "try to makr it a bit more short maybe merge some slides if and only if possibale".
- Backup before this work: 07-backups/2026-12-24-merge (db321 and db-store).
- **r8 is live**, version 1798078221-d00c, same private link. Teaching slides 123 to 112, lesson text 18,808 to 18,298 words.
- Merged (first id kept): ch6 part-key+artificial, weak-idea+weak-one, many-many+pair-facts, plural+plural-max; ch8a row-storage+large-column, binary+halve; ch8b fan-out+few-levels, grow+balanced; ch9a two-phase+strict-rigorous; ch9b start+memory-disk, redo+undo. Dropped figure: the halving bars of `halve` (arithmetic only).
- Tried and undone, because the slides became too full: create-index+show-index, explain+explain-type. Chapter 7 has no merges, each slide is its own hard idea.
- Gates: _tools/merge_gate.js (merged slide against both old ones) and _tools/link_gate.js (every "chX:slide" link must exist). Merging broke 21 links in the glossary and the mock exam, and only the mock check noticed, so always run link_gate after removing a slide.

### r9: faster pace (Asim, 2026-12-24)
- From Asim: "if u can merge more or delete some txt since my feedback is that some condcepts are teached in a really slow pace". So deleting text is allowed now, and the problem is pace: get to the rule early, no slow build-up.
- Backup before this work: 07-backups/2026-12-24-pace/db321.
- Asim was offered a Fast/Full reading switch first and said "Keep it as is", then asked for this cut instead. Do not offer the switch again.
- **r9 is live**, version 1798105368-5cf8, same private link. Teaching slides 112 to 110, lesson text 18,298 to 17,246 words (33% less than r6). Cut: build-up before a rule, second explanations, prose that repeats its figure.
- Merged: ch6 many-one+fk-required (one figure, both minimum marks can be pressed), ch7 depends+rows-cannot-prove (one figure with four arrows and the Mary Hutcher row).
- Difficulty order given to Asim (own judgement): 7, 9A, 6, 8B, 9B, 8A.

### r10: one hour for Chapters 8 and 9 (Asim, 2026-12-24)
- From Asim: "i have 1 hour to study ch8 and 9 so shorten them a bit". Backup: 07-backups/2026-12-24-hour/db321. Chapters 8 and 9: 10,188 to 9,511 words, same slides.
- **r10 is live**, version 1798119925-f015, same link. The page is now PUBLIC (it was private at r9). Asim approved this update; ask again before later changes while it is public. An update needs shared_live "public" and artifact_title.

### r11: deeper cut of Chapters 8 and 9 (Asim, 2026-12-24)
- From Asim: "any more cutting i would say yes to it since i am learning not just reading". So a standing yes to more cutting, including updating the page with it.
- Backup: 07-backups/2026-12-24-deep/db321. **r11 is live**, version 1798120412-dc03 (page still public). Chapters 8 and 9: 9,511 to 8,766 words, teaching slides 110 to 106.
- Slides removed, main point moved: ch8b top-in-memory to reads, ch8b lab to tuning, ch9a scope to locks, ch9b lab to savepoint.

### r12: the Short set in Practice (Asim, 2026-12-24)
- From Asim: "make a new tag for the practice that have the quistions of al types and cocer all the concepts sincce i think i have no time to complete the full quistions / priatorise the zybook quistions".
- Backup: 07-backups/2026-12-24-quick. **r12 is live**, version 1798122255-aacc (page still public).
- 112 questions, 87 from the book, 25 generated only where no book question fitted. Every teaching slide (except the chapter openers) has a question, every question type is in, nothing "Not in scope". Per chapter: 6 20, 7 22, 8A 16, 8B 17, 9A 20, 9B 17.
- The map from slide to question is in courses/db321/_tools/short_set.js. Run it after removing a slide or a question; `write` puts the ids in course.json qb.pick (optional setting, so other courses are unchanged).

### r13: Chapter 9 in 15 minutes (Asim, 2026-12-24)
- From Asim: "make ch 9 in 15m only i am too short on time / even less if u can but do not skip main informations u may brake the way of teaching a bit". So for exam-day reading, facts with little build-up are fine in Chapter 9.
- Backup: 07-backups/2026-12-24-ch9fast (full r12 course). **r13 is live**, version 1798122810-5b86 (page still public).
- Lesson text of 9A and 9B about 4,000 to 2,000 words. All 33 teaching slides and figures stay. The `key` lines and the 12 check slides were taken out, Practice and its Short set cover the same ideas. The fuller version is in the backup.

### r14 to r16: exam-day changes (Asim, 2026-12-24)
- From Asim: Chapter 9 "should be even less"; wanted 8B and 9 as a Markdown file ("i said in MD md for markdown"); then "make the slides the same level of direct thing just add digrams"; a last chapter of "tables and things to fast memorize and revise"; "all the quistions to be only mcq ... make them tricky".
- Lesson: right before an exam Asim wants short tables and bullets, not slides with prose, and wants them at once. Files for Asim must be inside the session folder, or they do not open.
- r14: 8B (9 slides), 9A (8), 9B (7) are tables and bullets with one diagram each, no check slides, no practice stop between sections (`nostop:true` on a section's last slide, optional in design/qbank.js).
- r15: chapter rev is "Fast revision", 13 table slides with a Hide the answers button (rev/widgets.js, course.css part 28).
- r16, live as version in the artifact history: Practice is multiple choice only. courses/db321/_tools/mcq_only.js makes 152 questions from the other kinds; originals stay in questions.js above the generated block. Run short_set.js write first, then mcq_only.js. 11 lab and calculation questions are hidden. Short set is 124.
- Backups: 07-backups/2026-12-24-ch9faster, -direct, -mcq. Short read: ICS321-8B-and-9.md and .html (04-source).
