# SWE 326 Software Testing: the plan (v2, 2026-12-18)

The ideas agent's reply has been judged against the course material and how Asim studies. This is the plan to build from. Course facts are in `SWE326-NOTES.md`, and the source map is in `04-source/courses/swe326/_src/MAP.md`.

## 0. The judgment in one paragraph

The final is a **paper** exam, and its main marks are worked problems on decks 7, 8, 9, 11 and 12, written from the book's exercises. So the deck has two jobs:
- **Learn:** make each hand procedure visible on the professor's own example, one step at a time, so the steps feel natural.
- **Practice:** have him work every in-scope book exercise **on paper**, then check his answer step by step against a fully worked solution, with a fast machine check where typing the answer is quick (a list of paths, row pairs, a formula).

Drawing graphs is an exam task, so Practice has a quick sketch pad that checks a drawn graph's structure (section 2).

## 1. Chapters (shipped in this order; slide count follows content)

| Order | Chapter | Source | Exam role | Weight of effort |
|---|---|---|---|---|
| 1 | **Midterm revision** (decks 1 to 6 in one chapter, in sections) | D01 to D06, book ch 1, 2, 3.1, 5, 6, 7.1 to 7.3 | MCQ, plus the graph skills the written problems reuse (prime paths, du-paths, CFGs) | medium: concepts fast, graph skills properly |
| 2 | ch7 Graphs from design elements | D07, 7.4 | written | heavy |
| 3 | ch8 Graphs from specifications | D08, 7.5 | written | heavy |
| 4 | ch9 Graphs from use cases | D09, 7.6 | written | light (the topic is small) |
| 5 | ch10 Fuzz testing | D10 only | MCQ | light |
| 6 | ch11 Logic coverage | D11, 8.1 without 8.1.3 | written | heavy |
| 7 | ch12 Logic coverage for source code | D12, 8.1.6, 8.3 | written | heavy |
| 8 | Exam-eve review | all | | short |

The revision is not a skim of definitions. Every written problem on 7.4 to 7.6 asks for prime paths, edge coverage or du-pairs again (7.4 Q3 asks for prime paths of a call graph). So its graph sections teach those procedures properly, and its concept sections (RIPR, V&V, Beizer, testability, ISP counts) move fast.

## 2. Systems to build (taken, changed, cut)

### Taken
- **graph-lab** (system): an engine for paths, simple paths, prime paths (the book's extend-and-mark method), test paths, NC, EC, EPC, PPC, touring with sidetrips and detours, defs and uses, du-pairs, du-paths, ADC, AUC and ADUPC, plus coupling du-pairs (last-def to first-use) for 7.4.
  - Figures are drawn at the professor's coordinates.
  - A **coverage matrix** (from the reply, taken): requirements down the side, test paths across the top. Click a cell to light the matching part of the path, and remove a test to see what drops out. This is the figure that teaches "minimal" and makes subsumption counterexamples concrete (node coverage without edge coverage, and so on).
- **logic-lab** (system): an engine for predicates (and, or, not, xor, implies, equivalence), truth tables in the slides' row order (TTT first), p_c by XOR with every simplification step, and the PC, CC, CoC, GACC, CACC and RACC pairs, infeasible ones included.
  - The **pair comparator** (taken): pick a major clause and two rows, and a 4-line check says what holds (major flips, determines in both, p flips, minors equal) and which criteria the pair meets.
  - The **pair matrix** (taken, changed): major-true rows against major-false rows, with switching GACC, CACC and RACC removing cells. It opens on the slides' a and (b or c). That predicate doesn't separate GACC from CACC (both give 9 pairs, RACC gives 3), so a second, generated and tagged example shows a split: for a iff (b and c) I checked by hand 16, 10 and 4 pairs. The book's a iff b shows GACC without predicate coverage.
  - **Determination first** (taken): fix the minors, flip the major, and watch p. The XOR formula then names what he just saw.
- **Code trace kit** (changed from the reply's "concrete input engine"): not a general engine. Each Java example gets a small JS twin with the book's line numbers, which records the lines run and the variable values. One panel shows inputs, internal state and clause values side by side. It's used for trash/takeOut (7.4: last-defs, first-uses, the infeasible pair), Thermostat (8.3: working backward from a truth-table row to inputs), Stats (revision) and a FileADT client (7.5). It also checks typed input answers ("give inputs that satisfy all-coupling-uses") by running them.
- **Worked solutions that fade** (taken): Learn shows a full demonstration. Practice shows the problem with one "next step" button that reveals the worked solution a step at a time. That button is the hint ladder.
- **Minimal vs minimum** (taken; the exercises say "minimal test set"): the checker tests minimality (no test can be dropped), and the slides define both words.
- **Feasibility** (taken): every key marks each requirement feasible (with an input), infeasible (with the reason) or unknown. The engine never calls something infeasible just because it found no input.
- **Quantifiers** (taken as a writing rule): when a criterion is defined, the words every, at least one, each pair and all paths are what the slide's prose and figure point at.
- **Conventions sheet** (taken, must): `courses/swe326/CONVENTIONS.md`, written from the slides and the book before any chapter starts. It covers row order, node numbering by the book's line numbers, how loops and switch are drawn, where predicate uses sit, path notation `[1,2,3]`, and touring words. Every agent, figure and checker follows it.

### Practice formats
- **Problem sets** (a new view on the booklet-set shell):
  - The exercise's artifact is on the left: code with the book's line numbers, a graph, a use case, an FSM or a predicate.
  - Its parts (a), (b), (c) and so on are on the right, opening in **paper mode**: no hints or highlights until he asks.
  - Each part has "Check against the worked solution" (step reveal) and, where typing is quick, an answer box checked by the engines, which accept every correct answer:
    - a set of paths or requirements (missing, extra, invalid)
    - a test set that must satisfy the criterion, minimal where asked
    - row pairs
    - a formula for p_c, checked by equivalence, so `a and not c` and `not c and a` both pass
    - concrete inputs, checked by running the trace kit
- **Drawing practice** (Asim, 2026-12-18: "we will draw in the exam"; taken, must). Drawing the graph is the first step of every written problem, and a wrong graph spoils every later part, so it gets its own practice.
  - **Learn teaches the drawing method** on each example, step by step: the code (or the use case, FSM or sequencing constraints) becomes nodes, then edges, then initial and final nodes, with the same rules every time (from CONVENTIONS.md).
  - **A light sketch pad** in Practice. Click to place a node (numbered or labelled the way the book does), drag from node to node for an edge, and mark initial and final nodes; for code, clicking a line can create its node. It has no layout tools and no styling: it is as quick as paper.
  - **The check compares structure, not looks.** Missing and extra edges, wrong grouping of statements into nodes, and wrong initial or final nodes are drawn right on his own sketch. Layout never matters, and node numbers only matter where the book's numbering is given.
  - **Paper-first still works.** He can draw on paper and press "show the graph" to compare against the worked one, or sketch in the pad for the automatic check. Both routes end at the same worked solution.
- **The prime-path checker** (taken, reduced): a typed list of prime paths gets the reply's first-mistake messages ("no edge from 4 to 2", "node 3 repeats", "can still be extended at the start", "a cycle from node 5 is missing"). These come free from the engine.
- **Content of the problem sets:** every book exercise in 7.4, 7.5, 7.6, 8.1 (without the inactive-clause parts) and 8.3, using the page images in `_src/book-ex-img` for exact figures. Each key is computed by the engines **and** cross-checked against the authors' published student solutions, where an exercise has one. The source of each key is shown to him (official solution vs worked out here).
- **MCQ sets** (existing platform): the revision, fuzz, and the concept side of every final chapter, with options that bite. The reply's trap table and misconception tags are taken as raw material for wrong options and miss reasons.
- **A few generated variants** (taken, reduced): after the book exercises are done, one or two per heavy chapter that change one structural feature so a memorised key fails. Tagged "Generated". The book exercises come first, because the professor writes from them.

### Cut, and why
- (Graph drawing editor: moved back in, see "Drawing practice" above. Asim, 2026-12-18: the exam asks students to draw graphs.)
- **Follow-through grading with partial-credit weights:** costly, and in self-study the step-by-step worked solution shows exactly where his work went off.
- **A new procedural-weakness panel:** the existing "Mistakes you repeat" tags and the tutor already do this.
- **A full fuzzing simulator:** fuzz is MCQ only. One small figure covers it: the feedback loop with `cov[id]++` counters on a 3-block graph, answering the deck's own question of which coverage block counters measure.
- **A testability "machine," "compare two valid solutions" and printable booklets:** low value for the time. A different valid answer is shown in the feedback when his own differs from the key but still passes.
- **New original problem families (Watch to alarm controller, and so on):** only as the few tagged variants above.

## 3. Teaching ideas per chapter (best of both; professor's examples first)

- **Revision:**
  - RIPR on the professor's own example from deck 1 (`square` and the RIPR code file): one figure stepping through four inputs, one that fails each of reach, infect, propagate and reveal, then one that reveals.
  - The ISP counting table: fixed characteristics, switch the criterion, watch the count.
  - Prime paths: the grow-and-eliminate stepper on the professor's graph.
  - Touring: direct, sidetrip and detour on one requirement.
  - Data flow: follow one variable's current definition (x1, x2) along a path.
  - CFG: Stats built up from code.
- **ch7:**
  - f1 to f6: the call graph and what it loses.
  - trash/takeOut: the polished trace panel for the caller-to-callee value, last-defs and first-uses, and the infeasible pair (n defined at line 9 can't reach b's use at line 23, because x > 5 forces a > 0). I checked that chain by hand against the code.
  - The return value as coupling back into the caller.
- **ch8:**
  - FileADT: append calls and watch the constraints, then a client CFG where a bad-looking path can't run (static vs dynamic checking).
  - Watch through the four derivations, ending with one comparison of what each treats as a state.
- **ch9:** the ATM text turning into the activity graph sentence by sentence, then node coverage, edge coverage and scenarios laid over it, with the 3-PIN limit as a feasibility lesson.
- **ch10:** the slides' black, grey and white box, instrumentation, mutation operators and the loop, as one figure plus MCQ.
- **ch11:** determination first, then GACC, CACC and RACC on the slides' tables, the pair matrix, p_c by XOR on every slide example ("subtle" and "extra subtle" included), infeasibility and subsumption.
- **ch12:** Thermostat worked **backward** from the row he needs to inputs (the book's own walk), reachability, internal variables, predicate transformation and side effects, all from 8.3.

## 4. How the work runs (waves of 3 to 4 agents; I own the shared parts)

- **Me, first:**
  - CONVENTIONS.md
  - BRIEF-SWE326.md (the SWE 363 lessons: define before use, practical, no filler, prose)
  - the course scaffold
  - fetching the authors' student-solutions file to check keys
- **Wave 1 (parallel, separate folders):**
  1. graph-lab engine, figures and coverage matrix, with engine tests against book examples
  2. logic-lab engine, figures, comparator and matrix
  3. the Practice side: the problem-set view, paper mode, step reveal, the sketch pad with structural graph checking, and the answer kinds (set, coverage set, minimal, pairs, formula, inputs, edge list)
  4. the revision chapter: STORY.md, then the concept sections that don't need graph-lab; the graph sections plug in when wave 1 item 1 lands
- **Wave 2:** ch7 and ch11 built together (they use different engines), shipped in deck order: revision, then ch7, then ch8 and so on.
- **Wave 3:** ch8 and ch12. **Wave 4:** ch9, ch10 and the review.
- **For every chapter:** STORY.md, slides, a screenshot of every slide, the cold-student review, keys verified twice (engine and official solution), then ship to one public link.

## 5. Answers from Asim (2026-12-18)
- Exam format: not known beyond the announcement (comprehensive; written problems from decks 7, 8, 9, 11, 12; fuzz in MCQ only; book problems recommended). So no mock final with an invented format; the exam-eve review may hold one mixed set (MCQ and written parts) labelled as practice, not as the real format.
- No midterm, quizzes or assignments: no past-paper calibration. Keys come from the engines and the authors' published student solutions.
- Exercises worked in class: unknown ("some randoms from the book"), apart from 7.4 Q3 named on a slide. So every in-scope book exercise gets the same full treatment.
