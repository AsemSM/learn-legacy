# PROPOSAL: new systems that raise learning per hour and exam marks

Written 2026-12-13 by the product scout (TASKS.md #26). Research, three standalone prototypes and scripted tests only:
no file outside `04-source/design/scout/` was edited, nothing was published.

Files:
- `exam-room/index.html`, `formula-trainer/index.html`, `method-ladder/index.html`: the three prototypes (open directly in a browser; `?theme=dark` or `?theme=light`).
- `scout.css`: the app's own tokens from `design/lesson.css`, so the prototypes look like the course.
- `data/ics343.js`: real content (258 slides, 86 quick checks, 33 book questions) pulled from `08-publish/ics343-course.md` by `tools/extract.py`.
- `data/formulas.js`: a 25-formula catalogue written from the slides, every entry tied to a slide id.
- `tools/test_scout.py`: scripted student tasks (Playwright, Chromium), desktop 1280x860 and phone 390x844, light and dark. Output in `shots/` (68 screenshots, `report.json`).

## The short version

Asim already has the parts that teach (Learn slides and models), let him practise item by item (Practice), explain (tutor)
and hold his own words (Notes). What is missing is everything between "I studied it" and "I can do it in the exam hall":

1. **Exam room**: timed, mixed exams from his slides and book with no feedback until he hands in, a "how sure?" tap on
   every answer, a review that puts confident mistakes first and says why each wrong option is tempting, and a
   readiness view per section that remembers for him. A warm-up mode (6 questions before a chapter) uses the same engine.
2. **Formula trainer**: every formula on his slides with what it is for, trained the way the exam asks without a formula
   sheet: which formula fits this situation, complete it, what a symbol means, use it with new numbers. Mixed across
   chapters, misses come back inside the session.
3. **Method ladder**: faded worked examples for the calculations (CRC, efficiency, later Hamming, checksum, stuffing,
   CDMA...). Study the slide's example in full, then fill the last steps, then more, then do it alone twice, with
   targeted hints for the classic slips.

Build the Exam room first.

## 1. Research

### What the evidence says (and what it means here)
| Finding | Source | Consequence for the platform |
|---|---|---|
| Practice tests beat restudying and every other comparison; large average effect; benefit holds with and without feedback; biggest with a 1 to 6 day gap before the final test | Adesope, Trevisan and Sundararajan 2017, Review of Educational Research 87(3) 659 to 701, [WSU PDF](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/) | A full mock exam a few days before the real one is the single highest-value session he can do. |
| Retrieval practice produced more meaningful learning than building concept maps, even when the final test was building a concept map; students predicted the opposite | Karpicke and Blunt 2011, Science 331, [PubMed](https://pubmed.ncbi.nlm.nih.gov/21252317/), [WWC review](https://ies.ed.gov/ncee/wwc/Study/67306) | Concept maps rank low. Spend the build on retrieval. |
| Transfer-appropriate processing: memory works best when the test asks for the same kind of processing as the practice | Morris, Bransford and Franks 1977, JVLVB 16, [doi](https://doi.org/10.1016/s0022-5371(77)80016-9), [notes](https://notes.andymatuschak.org/Transfer-appropriate_processing) | Practise under exam conditions: no hints, no instant answers, a clock, mixed topics. Practice (instant feedback, one section) is a different kind of processing from the exam. |
| Interleaving forces the learner to choose the method and improves test scores | Rohrer, Dedrick and Stershic 2015 (already cited in `design/notes/PROPOSAL-notes.md`) | Exams and formula sessions mix sections and chapters. |
| Hypercorrection: high-confidence errors are the ones most often corrected after feedback; replicated with multiple choice and delayed tests | Butterfield and Metcalfe 2001; overview in [PMC3604148](https://pmc.ncbi.nlm.nih.gov/articles/PMC3604148) and [PMC3079415](https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415) | Ask "how sure?" and review confident mistakes first. |
| Pretesting: unsuccessful retrieval attempts before study improve later learning | Kornell, Hays and Bjork 2009, [PubMed](https://pubmed.ncbi.nlm.nih.gov/19586265/); Richland, Kornell and Kao 2009, [PubMed](https://pubmed.ncbi.nlm.nih.gov/19751074/); the benefit needs the study to follow soon (Grimaldi and Karpicke 2012, [PDF](https://learninglab.psych.purdue.edu/downloads/2012/2012_Grimaldi_Karpicke_MC.pdf)) | A short warm-up right before he opens a new chapter (same engine as the Exam room). |
| Worked examples help novices; fading worked steps one by one, backward (last steps first), beats example-problem pairs; adding "which principle?" prompts helps more | Renkl, Atkinson, Maier and Staley 2002 (J. Exp. Education); Atkinson, Renkl and Merrill 2003, J. Ed. Psych. 95, [record](https://asu.elsevierpure.com/en/publications/transitioning-from-studying-examples-to-solving-problems-effects-/); [Worked-example principle](https://www.cambridge.org/core/books/cambridge-handbook-of-multimedia-learning/workedout-examples-principle-in-multimedia-learning/5A8A07C14A2911C49982D19950EF5307) | Method ladder: full example, then backward fading, one principle prompt on the study rung. |
| Expertise reversal: full guidance that helps beginners becomes a burden once they know the material | Kalyuga, Ayres, Chandler and Sweller 2003, Educational Psychologist, [UOW](https://ro.uow.edu.au/edupapers/136), [Kalyuga 2007](https://www.doi.org/10.1007/S10648-007-9054-3) | The ladder must remove help as he succeeds and step back only one rung after slips. |
| Distractor-driven multiple choice: wrong options built from known misconceptions make a wrong answer diagnostic | Sadler 1998, JRST 35(3), [PDF](https://users.nber.org/~sewp/events/2004.05.28/Sadler_PsychometricModels.pdf) | The course's "why not the others" text (every quick check has it) is exactly this; show the one for the option he chose. |
| Learning by teaching: expecting to teach helped on an immediate test but not a delayed one, and replications are split | Fiorella and Mayer 2013; [review in Springer 2021](https://link.springer.com/article/10.1007/s10648-021-09643-4); [Fiorella summary](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-learning-by-teaching-fiorella.pdf) | "Explain it back" is promising but weaker and costlier than testing; ranked below the top 3. |
| Expanding vs equal spacing: no reliable difference; best gap is a share of the time left to the test | Latimier et al. 2021; Cepeda et al. 2008 (both in the notes proposal) | No daily scheduler (he studies in windows). Readiness says what to do, never what is "due". |

### What strong products do (and what transfers)
- **Khan Academy**: skill levels Familiar, Proficient, Mastered; Mastered is only reachable on a mixed Unit Test or Course Challenge; Course Challenge samples the whole course ([Help Center](https://support.khanacademy.org/hc/en-us/sections/18411186533517-Understanding-the-Khan-Academy-Mastery-system), [levels](https://support.khanacademy.org/hc/en-us/articles/115002552631)). Transfers: readiness should be earned on mixed exam-condition questions, per section. Does not transfer: points and gates.
- **Duolingo**: half-life regression predicts forgetting per item and picks what to practise ([Settles and Meeder 2016](https://preview.aclanthology.org/fix_video/P16-1174.pdf)); streaks drive engagement. Transfers: the machine picks items by weakness. Does not transfer: daily streaks (he studies in windows; counters were already rejected).
- **Anki / RemNote**: spaced scheduling of atomic cards. Transfers: atomic items (one formula, one symbol), misses return. Does not transfer: daily due queues.
- **Quizlet Learn and Test**: a "Test" mode generated from the same set, separate from learning mode. Transfers: one item bank, two modes (Practice = learn, Exam room = test).
- **Brilliant**: problem first, explanation after, interactive. Already in the deck (models); the warm-up is the "problem first" part at chapter level.
- **Coursera graded quizzes, exam-prep tools (UWorld, Magoosh)**: timed blocks, flag for review, a question navigator, review with explanations of every option, performance by topic. The Exam room copies this exam furniture because it is what the hall feels like.
- **Notion / Obsidian graph view**: concept graphs look good and are rarely used for learning; evidence above says retrieval beats mapping.
- **Apple education apps (Swift Playgrounds, Schoolwork)**: progress shown as plain, calm states, no grading theatre. Transfers: readiness as words ("Shaky: 2 of 5 right") rather than scores and badges.

## 2. Candidates scored

Scores 1 to 5 (5 is best; for effort 5 means cheapest, for risk 5 means safest). Total = 2 x gain + 2 x fit + effort + reuse + risk (max 35). Gain and fit are doubled because the brief is learning per hour and exam marks for this student.

| Rank | Candidate | Gain (evidence) | Fit to his habits | Effort | Reuse | Risk | Total | Verdict |
|---|---|---|---|---|---|---|---|---|
| 1 | **Exam room**: timed mixed mock exam, confidence, review by confident mistakes, readiness per section | 5 testing effect, TAP, hypercorrection | 5 exam windows, exams follow slides, remembers for him | 3 | 5 any subject with questions | 4 | **32** | Top 3, prototyped |
| 2 | **Formula trainer**: which formula, complete it, symbols, use it, interleaved | 4 retrieval + interleaving on the exact gap (no formula sheet) | 5 his stated need | 4 | 4 any subject with formulas | 4 | **30** | Top 3, prototyped |
| 3 | **Method ladder**: faded worked examples with fresh numbers and slip hints | 4 worked-example and fading effects for novices | 4 learns from scratch; numericals in exams | 3 | 5 any procedure (normalisation, K-maps, proofs) | 4 | **28** | Top 3, prototyped |
| 4 | Warm-up before a chapter (pretest) | 3 pretesting effect, short-lived | 4 he starts each chapter from zero | 5 (a mode of #1) | 5 | 4 | 28 | Built into the Exam room prototype |
| 5 | Professor's terms with recall (glossary) | 3 retrieval of definitions; terms are a large share of Ch4/Ch6 | 4 | 4 (same engine as #2) | 5 | 4 | 27 | Next: extend #2 with "terms" items |
| 6 | Study-window planner ("what next for 45 minutes") from readiness, Practice, Notes | 3 indirect (better choice of what to study) | 5 never rely on his memory | 3 | 5 | 3 | 27 | After #1, on top of its readiness data |
| 7 | Last-look sheet on the phone | 2 mostly rereading unless active | 4 | 4 | 5 | 5 | 26 | Mostly covered by Notes "Last look" |
| 8 | Misconception detection across his wrong answers | 3 diagnostic distractors | 4 | 3 | 4 | 3 | 24 | Its useful core ("why that answer is tempting") is in #1 |
| 9 | Explain it back (he teaches the tutor, rubric-graded) | 4 self-explanation; teaching effect mixed | 3 slow, needs typing | 3 | 5 | 2 AI grading errors | 24 | Later, after Notes phase 3 "Chapter from memory" |
| 10 | Spaced daily scheduler (Anki style) | 4 | 1 he does not study daily | 3 | 5 | 4 | 22 | No |
| 11 | Mastery gating (Khan style) | 3 | 2 | 2 | 4 | 3 | 19 | No; readiness without gates |
| 12 | Audio review | 2 | 2 | 3 | 4 | 3 | 18 | No |
| 13 | Concept map across chapters | 2 Karpicke and Blunt | 2 | 2 | 4 | 3 | 17 | No; cross-chapter links already come from synonyms and Notes links |
| 14 | Sharing / collaboration | 1 | 1 only user | 3 | 3 | 4 | 14 | No |

## 3. The top 3: prototypes and test results

All three use real ICS 343 content, store progress in localStorage under `u1:ics343:*` keys (as the platform will), work at
390 px, follow the app's colours, and keep his words separate (none of them writes into Notes).

### 3.1 Exam room (`exam-room/index.html`)
**What it does**
- Setup: Exam (10, 20 or 30 questions, 90 s each, timer on or off) or Warm-up before a chapter (6 questions, untimed). Chapters picked as chips.
- Item bank: 135 items from the course: the 86 quick checks, 16 book multiple choice, 7 true/false sets split into 23 statements, 10 numeric book questions (tolerant number check).
- Picking: every section in scope gets a turn, weighted towards never-seen items, items missed last time, items he was sure of and got wrong, and the course's KEY items; then interleaved so no two neighbours share a section.
- During the exam: navigator grid (answered, current, flagged), "How sure are you? Sure / I think so / Guessing" after each answer, Flag for later, Hand in with a count of blanks and flags, a calm clock that turns amber in the last 2 minutes and hands in at zero. **The exam survives closing the tab**: it resumes exactly where he stopped (he is a human, not a database).
- Results: right count, time, "right when sure"; then review groups in priority order: **Sure, but wrong** (fix first), Wrong, Right but guessed, Right (collapsed). Each card shows his answer, the right one, **"why that answer is tempting, and wrong"** (the course's why-not text for the option he chose), the explanation, and Open the slide / Open in Practice (deep links `#ch4-<slide id>`, `#q-<id>`). "Try the ones I missed again". By-section table at the end.
- How ready am I?: per chapter and section, from the last answer to each question: Not tried yet / Tried k of n / Shaky / Getting there / Ready, the bar = share of the section's questions right last time (unseen count as not shown yet), "sure-but-wrong to fix" counts, and "Exam on the weakest sections".

**Scripted student test** (`tools/test_scout.py`, 4 runs: desktop and phone, light and dark)
| Task | Result |
|---|---|
| Start a 10-question timed exam on Ch4 + Ch6, answer all, half right on purpose, flag one | Score recorded 5/10 every run; 34 taps for 10 questions (10 answers, 10 confidence, 9 Next, flag, hand in) |
| Reload the page mid-exam, then continue | Resume card shown, all answers kept (4/4 runs) |
| Read the review | Sure-but-wrong group first with the chosen option's why-not text |
| Open readiness | Rendered for all 19 sections |
| Warm-up for Ch6 | 6 untimed questions, results framed as "missing most is normal" |
| Grader over the whole bank | 135/135 keyed answers accepted, a wrong option never accepted; a 30-question exam across all chapters touched 20 sections |
| Page errors / sideways overflow | none / none at 390 and 1280 |

**Heuristic review, and what was fixed in the prototype**
- Fixed: the readiness bar filled completely after one right answer (overclaiming); now it is the share of the whole section, and labels need 3 seen items before saying Shaky or Ready.
- Fixed: confident mistakes were below the section table; they now come first (the hypercorrection payoff).
- Fixed: the results heading repeated the score twice.
- Open: confidence adds 10 taps per 10 questions. Keep it (it powers the review order) but allow skipping (defaults to "I think so"), which the prototype already does.
- Open: quick checks are questions he has seen on the slides, so scores can flatter him. In the build, prefer book items and the Activities items (task 22a) and show "seen on a slide" in the review; say plainly the exam is built from his slides and book, not the professor's papers (no Ch4/Ch6 past exams exist, STATUS.md).
- Open: the exam runs in a full page; on the phone the navigator wraps to two rows for 20+ questions. Collapse it into "Question 7 of 20, 3 flagged" with a sheet.

Screenshots: `shots/exam-1-setup-*`, `exam-2-question-*`, `exam-3-results-*`, `exam-4-review-*`, `exam-5-readiness-*`, `exam-6-warmup-*` (each `desk|phone`-`light|dark`).

### 3.2 Formula trainer (`formula-trainer/index.html`)
**What it does**
- Catalogue: 25 formulas (21 Ch3, 4 Ch4; Ch6 slides have none), each with the slide's expression, symbols with meanings, "use it when", last three tries as dots, Open the slide, Practise this one.
- A session: 12 items, weakest formulas first, mixed across chapters, four item kinds built only from the catalogue (no AI text): **Which formula?** (a real situation: slide examples and book stems such as Q3-20, P3-16, P3-17, P3-19, P3-24, with 4 formula options including its look-alikes, e.g. pure vs slotted ALOHA, detect vs correct), **Complete it** (one piece missing: `S = G·e^(□)`), **What does it mean?** (a symbol), **Use it** (new numbers, checked with a tolerance, working shown). A miss comes back about 4 items later as a different kind.
- Feedback always shows the whole formula card, Open the slide, and **Write my formula note** (in the app: opens his Notes margin on that slide with the Formula kind; the trainer never writes the note).

**Scripted student test**
| Task | Result |
|---|---|
| Start 12, answer right except one deliberate miss | 13 items answered in every run: the miss came back inside the session; all four kinds appeared; 27 taps |
| Generated numbers | 840 generated problems, 0 non-finite answers; slide anchors reproduced: efficiency 39% (2500 m, 512 bits, 10 Mbps), Fmin 512 bits, S = 0.184 at G = 1/2, 0.368 at G = 1 |
| Page errors / overflow | none / none |

**Heuristic review**
- The "Which formula?" item is the one that matters most (no formula sheet, interleaving); it should be at least a third of every session. The prototype rotates kinds evenly; weight it up in the build.
- Formula options without a left-hand side (FDMA's `(B − (k − 1)·g) ÷ k`) are harder to recognise than ones with a name; keep expressions exactly as the slides write them anyway (exam fidelity).
- Coming back from Open the slide re-renders the current item unanswered (prototype limitation; the build should keep the answered state).
- The catalogue's "use it when" lines and situations were written by this agent from the slides; they must pass the content QA agent (task 24) before shipping, like every other deck text.

Screenshots: `shots/formula-1-catalogue-*`, `formula-2-whichformula-*`, `formula-2-completeit-*`, `formula-2-whatdoesitmean-*`, `formula-2-useit-*`, `formula-3-summary-*`.

### 3.3 Method ladder (`method-ladder/index.html`)
**What it does**
- Two procedures as proof: **CRC at the sender** (slide 57's 1001 / 1011 first) and **Ethernet efficiency** (Ch4 slide 30's 2500 m / 512 bits / 10 Mbps first).
- Five rungs: Study the example (all steps shown, one "which principle?" prompt before going on), Finish the last steps (2 blanks), Do more of it (about 60% blank), On your own, Once more on your own. Fading is backward (last steps first). New numbers on every rung. Blank steps show only a generic instruction, so the shown steps never give away the answer of a blank one.
- Targeted hints for the classic slips: forgot to append the zeros, wrong number of zeros, XOR with the divisor when the leftmost bit is 0 (or the reverse), ordinary subtraction instead of XOR, remainder with dropped leading zeros, remainder written in front; seconds instead of microseconds, a upside down, the 6.4 left out. "Show me" fills one step and repeats the rung with new numbers; two slips on a rung step back one rung, never to the start.

**Scripted student test**
| Task | Result |
|---|---|
| Study the slide example, answer the principle prompt, climb all rungs with two deliberate slips | Reached "Done" in all 4 runs; 36 to 39 taps |
| Slip "forgot the zeros" on the solo rung | Hint "You have not appended the zeros yet." |
| Correctness | Slide example gives remainder 110, codeword 1001110; book P3-10 gives 0101, 1010011110101 (matches the slide's B4); 300 random CRC codewords all divide to a zero syndrome; efficiency steps 12.5 µs, 51.2 µs, a = 0.2441, 39% |
| Page errors / overflow | none / none |

**Heuristic review, and what was fixed**
- Fixed: on faded rungs the next step's "Window 11100" text revealed the answer of the blank step before it. Blank steps now show only "decide: divisor or zeros, and XOR".
- Open: a 6-bit dataword is 9 fields on the solo rung; long on a phone but it is the paper working the exam wants. Keep data words at 4 to 6 bits.
- Open: hint quality is the product. Each procedure needs its slip list written from the deck's existing drill hints (the checksum drill already names "forgot to wrap", "forgot to complement").

Screenshots: `shots/ladder-1-home-*`, `ladder-2-study-*`, `ladder-3-slip-*`, `ladder-4-solo-*`, `ladder-5-done-*`.

### Limits of this testing
The tests are a scripted student, not Asim. They prove the flows work, the numbers are right and the layouts hold at
390 and 1280 px; they do not prove he will learn more. Cheap real check: he tries each prototype for 5 minutes and says
which one he would open the week before an exam. The prototypes are local files; nothing was published (the brief).

## 4. How each plugs into the platform

### 4.1 One platform change all three need: system pages
Today a system can only register a Practice question kind (`K.kind`). These three are pages with routes. Add one hook to
the systems contract (PLATFORM-PLAN.md), built once:

```
K.view(name, {label, routes:[/^#exam(-ch\d+)*$/, ...], render(el, route, H), home?:{title, line(H), order}})
system.json  "registers": {"kinds": [...], "views": ["exam-room"]}
H = {esc, plain, DB, course, chapters, slides(ch), items(filter), go(hash), tutor(prompt), notes?}
```
- `engine/engine.js` `routeTo` / `slideFromHash` hand unknown hashes to `U1.views` before falling back; the Course page
  (#home) lists each view's `home` card. `tools/build.py` validates declared vs registered views and route collisions.
- `H.items(filter)` is a new engine function returning every question in the course in one shape (quick checks from
  chapter `S`, book questions from `QB`, plus system kinds through their `answerText`/`keyText`), so the Exam room never
  parses chapter files. This is the same data `tools/export_md.py` already walks.
- These systems are subject-neutral, so their ids use a `study-` domain: `systems/study-exam-room`,
  `systems/study-formulas`, `systems/study-methods`. Subject content stays with the course.

### 4.2 Exam room: `systems/study-exam-room/`
- Files: `system.json`, `examroom.js`, `examroom.css` (needs the system CSS hook already listed as "not built yet").
- Routes: `#exam`, `#exam-ch4-ch6` (scope in the hash, like `#practice-ch4-ch6`), `#exam-run` (the exam in progress), `#exam-results`, `#readiness`, `#warmup-ch6`.
- Storage (through the engine `DB` adapter): `u1:<course>:examroom` = `{v:1, cur, runs:[{t,mode,scope,n,k,dur}] (last 50), items:{<item uid>:{n,k,last,conf,t}}}`; item uids `c:<ch>:<slide id>` and `b:<question id>[:<statement>]` survive slide reordering because slide ids are stable.
- Reuses: qbank.js renderers in a "deferred" mode (no instant feedback; new flag in the kind spec: `render(w,q,r,done,H,{defer:true})`), the Practice review list (`:qbnav` "Add to review"), tutor2 ("Explain this one": sends the item with `answerText`/`keyText` and his chosen option), Notes phase 2 ("Write what I got wrong" on a wrong card).
- Readiness feeds the Course page (one line per chapter) and later the study-window planner (rank 6).
- Tests: `tests/test_examroom.py` from `tools/test_scout.py` (grader over every item, resume after reload, review order, readiness, timer hand-in with a mocked clock).

### 4.3 Formula trainer: `systems/study-formulas/` + content per chapter
- Content: `courses/ics343/<ch>/formulas.js` (`FORMULAS=[{id, sl, name, expr, syms, when, sit:[{t,src}], cloze, gen?, conf}]`), declared in `chapter.json` `"exports"`. The build fails when `sl` is not a slide id of that chapter, a cloze has no correct option, `conf` names an unknown formula, or `gen` throws or returns a non-finite answer in 50 runs.
- `gen` should call the chapter calculator (`engine/calc.js` ops such as `DL.aloha`, `efficiency`, `fdma`) instead of its own arithmetic, so the trainer, the drills and the tutor share one source of truth.
- Routes: `#formulas`, `#formulas-ch3`, `#formulas-train`, `#formula-<id>`. Storage: `u1:<course>:formulas` = `{<id>:{h:[last 6 results], t}}`.
- Notes link: "Write my formula note" calls the Notes composer on `#<ch>-<sl>` with kind Formula and empty fields. Notes Test me "Formulas only" can add the catalogue's Which formula? items for formulas he has not written a note on yet (his notes stay his words; catalogue items are labelled "from your slides").
- Extension (rank 5): the same engine with `kind:'term'` entries (HDLC frame names, PPP protocol values, IEEE 802 numbers) gives the professor's-terms glossary with recall at almost no extra code.

### 4.4 Method ladder: `systems/study-methods/` + procedures per subject system
- Engine: the ladder (rungs, backward fading, slip handling) in `systems/study-methods/ladder.js`; it registers a view and exposes `K.use('study-methods').proc(id, spec)`.
- Procedures live with the subject: `systems/net-dl/` (a new networks data-link system) registers `crc`, `checksum`, `hamming`, `bitstuff`, `cdma` procedures whose steps come straight from the existing calc ops (`crc` already returns `steps:[{window, quotientBit, xorWith, result, bringDown, next}]`); Ch4 registers `efficiency` and `fmin`. Each spec: `{title, slide, example(), fresh(), steps(p) -> [{t, tb, a, ck, hint}], principle}`.
- Routes: `#methods`, `#method-crc`. Storage: `u1:<course>:methods` = `{<proc>:{rung, fails, seen, done, t}}`.
- The Practice-slide drills (CRC drill, checksum drill, efficiency drill) gain a "Learn it step by step" link into the ladder; the drill stays as the solo test.

### 4.5 Rules these systems keep
- Teaching slides stay free of questions: all three live outside the deck (own pages), reached from the Course page, Practice and the Practice slides.
- Exam fidelity: expressions, values and examples are the professor's; every item and formula names its slide.
- His words only in Notes: nothing here writes a note; links open his empty composer.
- Never rely on his memory: the exam resumes, readiness and formula dots remember, misses come back by themselves.
- No streaks, no due counters, no em dashes.

## 5. Build plan

| Step | What | Who / files | Size | Depends on |
|---|---|---|---|---|
| 1 | Platform: `K.view` hook, `U1.views` routing, Course page cards, system CSS hook, `H.items()` | engine agent: `engine/engine.js`, `engine/registry.js`, `tools/build.py`, PLATFORM-PLAN.md | 1 day | engine.js free (tasks 6, 7 queue on it) |
| 2 | **Exam room** MVP: exam, resume, review, readiness, warm-up; qbank deferred mode | new system agent: `systems/study-exam-room/`, small change in `design/qbank.js` | 2 to 3 days | 1 |
| 3 | Formula catalogue for Ch3 and Ch4, fact-checked against the slides; gen via calc ops | content agent: `courses/ics343/ch3|ch4/formulas.js` (or `04-source/ch3|ch4/` until task 19 moves content) | 1 day | content QA (task 24) reviews |
| 4 | Formula trainer system + Notes link | `systems/study-formulas/`, one hook in `design/notes.js` | 1.5 days | 1, 3 |
| 5 | Method ladder engine + CRC, checksum, Hamming, efficiency, Fmin procedures from calc ops | `systems/study-methods/`, new `systems/net-dl/` | 2 to 3 days | 1 |
| 6 | Terms (glossary) items in the formula engine; study-window planner on readiness | follow-ups | 1 to 2 days each | 2, 4 |

Each step ships on its own: build, tests (`test_course`, `test_migrate`, the new system test, the legacy runners), check
that no slide id changed, republish to the course link (Asim's rule). Adding these systems adds no slides, so saved
progress is not shifted.

**Recommendation: build the Exam room first** (steps 1 and 2). It has the strongest evidence (testing effect under
exam-like conditions, hypercorrection), it targets the exact moment he studies (the days before an exam), it reuses the
208 questions that already exist with no new content to fact-check, and its readiness view is the base for the planner.
Run step 3 (formula catalogue) in parallel because it is content work in other files; the trainer (step 4) follows as
soon as the view hook exists.

## 6. Open questions for Asim
1. Would you sit a 15-minute mock exam the week before a quiz, with no answers until the end? (If not, the Exam room's
   untimed "Practice set" mode would need to come first.)
2. Is 90 seconds a question the right pace for your professor's exams, or should the timer follow a per-exam setting
   (for example 20 questions in 30 minutes)?
3. For the formula trainer, do you want only the formulas on the slides, or also the book's (P3 problems use a few the
   slides do not show)?
