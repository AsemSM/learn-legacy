# Brief: one SWE 326 chapter (Software Testing, final exam deck)

Paths are relative to `04-source/`. Read by grep and offset, never reread, short reports. Quality first.

## Read first (only these)
1. `../../SWE326-NOTES.md` (course facts, scope, decisions) and `../../SWE326-PLAN.md` (the plan; section 3 has the teaching ideas per chapter).
2. `courses/swe326/CONVENTIONS.md`: the rules every slide, figure and key follows. Don't invent a rule; ask the lead.
3. `courses/swe326/_src/MAP.md`: where everything is. Your deck text `_src/slides/Dnn.md`, the deck as images `_src/slides/img/Dnn/sNN.png`, the book `_src/book/<sec>.md`, the exercises `_src/exercises/<sec>-ex.md` and their page images `_src/book-ex-img/`, the authors' solutions `_src/solutions/sol-<sec>.md`.
4. Platform plumbing: `courses/swe316/RECIPE.md` and `courses/swe363/RECIPE.md` (file shapes, helpers, build, tests, gotchas). Copy helpers by grep.
5. The systems' READMEs: `systems/test-graph/README.md`, `systems/test-logic/README.md`, `systems/test-practice/README.md` (when present).

## The exam this deck serves
- **The final:** comprehensive. Its main written (non-MCQ) problems come from decks 7, 8, 9, 11 and 12, built from the book's exercises. Fuzz testing (deck 10) is MCQ only, and decks 1 to 6 are MCQ only.
- **It is a paper exam:** students draw graphs, list requirements and paths, build truth tables and give test inputs by hand.
- **Scope is the slides' content only.** A topic no deck introduces is out, even if the book has it. Inactive clause coverage (8.1.3) is out.

## The writing is the core (Asim, 2026-12-18: "the author writing is the most important thing in the system; do not just fill random content")
The prose on the left of each slide is what teaches, so write it the way a careful textbook author would.
- **Ground every slide in the sources.** The professor's slides decide what is taught and in which words: definitions are worded as the slides word them. The book (Ammann and Offutt) supplies the explanation, the examples, the reasoning and the order. Read the book section before writing its slides, and retell its explanation in your own words, faithfully. Never write a general paragraph that could sit in any testing course. If a sentence carries no fact, method or example from the sources, cut it.
- **Copyright:** the deck is public and the book is copyrighted. Keep the book's examples, names, values, code (with its line numbers) and short definitions, but explain in your own words; never paste paragraphs.
- **Book-like narrative,** Head First style: concrete before abstract, each slide picking up from the last, varied rhythm, prose and not bullets, no "Problem:/Fix:" labels, at most one dry line per chapter at a "bad design" moment. No em dashes anywhere.
- **Define before use.** Each new term says what kind of thing it is (a set of paths, a criterion, a graph, a condition) and what it does, at its first appearance, inside the story. This course is a wall of terms (TR, test path, tour, sidetrip, detour, du-pair, def-clear, last-def, first-use, major clause, determination): never let one appear before its line.
- **Practical.** The slide shows the method as it is done: what you are given, what you look at, what you compare, what you write down, on the professor's own example first. The method lives in the story, not in a "how to solve" box. A reader who learns the slides should find the book's exercises natural.
- **Quantifiers matter.** When a criterion is defined, the words every, at least one, each pair and all paths carry the meaning: the prose and the figure point at them.
- **Value per slide; count follows content.** One idea per slide, about one screen, about 120 words on the left. A small topic gets few slides and a big one many. No filler, no recap of what the previous slide just said, no summary layers (the exam-eve review is the only one).
- **Clean, readable slides (Asim, 2026-12-18: "every inch has text, it gives me a headache").** Short paragraphs, one idea each, with air between them. Notation such as def(1) = {X}, [1, 2, 4] and p = a ∧ b never sits buried in a long sentence: put it on its own short display line (math or code style), or in the figure. Mark the one key sentence or term of a slide with calm in-text emphasis (`<b>`). Don't repeat in a table what the prose already said; shorten one of them.
- **Big rewrites are fine.** Meeting these rules may change more than half of a slide's text (Asim, 2026-12-19). Keep the order of ideas, the professor's examples and the grounding; rewrite the prose freely.
- **Introduce before you name (FLOW).** Never drop code, a call, a formula or a guard into a sentence before saying what it is, where it is shown ("the if statement on the right") and what it does, in one plain line. Illustrations must read as illustrations, so the student knows not to memorise them; what to memorise lives only in the short Remember. A list of cases goes in a small figure or list, not one notation-packed sentence.
- **Symbols on a live example (SYMBOLS).** A symbol first appears next to the running example ("p, the predicate on the right"). When it comes back after a gap, its plain words come back with it ("TR, the list of things the tests must do"). Every formal definition (PC, CC, NC, EPC...) is followed at once by the same definition worked on the example ("here TR = {p true, p false}; row 1 makes p true, row 2 makes it false"), with those rows, nodes or clauses highlighted in the figure. Every step of the prose points at something visible.
- **Public readers.** No "slide N", "the lecture", "in class", "the book says" (except the calm errata line), no source tags in text students see.

## STORY.md first, then slides
Write `courses/swe326/<ch>/STORY.md` before any slide. It holds:
- the guiding question
- the chain of ideas in plain words, each answering the last one's limit, taken from the book's own order and reasoning
- the professor's examples you will use, and the book sections they come from
- a **Tools** list: each device with one line on why this topic earns it (a model, a stepper, the coverage matrix, the pair comparator, the trace kit, a quick check). A device without a reason is not used. Nothing appears "in every chapter".

The lead reads STORY.md before you write slides when the lead asks for it.

## Figures
- **Follow the approved design rules** in `design/redesign-2026-12/DIRECTIONS.md` ("Component rules": figures, truth tables, code listings, problem sets).
- **Redraw the professor's figures** (graphs, FSMs, activity graphs, truth tables) from `_src/slides/img`, with the same node numbers, labels and layout, using the systems' figure kits. Book figures come from `_src/book-ex-img` (where an exercise refers to one) or from the book text.
- **Teaching slides carry models to manipulate** (step, toggle, pick a row, remove a test), not quizzes. Few controls, one idea, like a textbook figure. Questions go in quick checks and Practice.
- **Every procedure the written exam asks for is shown done in full at least once,** on the professor's or the book's example, step by step: drawing the graph, listing TRs, prime paths, du-paths, coupling pairs, p_c, the pairs, and test inputs.

## Practice (`questions.js`)
- **Every in-scope book exercise** for the chapter becomes a problem set (artifact plus parts) with a fully worked solution revealed step by step, and a typed answer check where typing is quick (see `systems/test-practice/README.md`).
- **Keys** are computed by the engines and checked against `_src/solutions/sol-<sec>.md` where the exercise has a published solution. Show "Authors' published solution" or "Worked out here". Log disagreements in `courses/swe326/BOOK-ERRATA.md` and tell the lead.
- **MCQ items for the concepts** follow options that bite:
  - every wrong option comes from a real misconception, with a `miss:{i:{why,tag}}` per wrong option
  - no length tell, and the right answer's position is varied
  - run `node tools/opt_audit.js courses/swe326/<ch>`
  - reuse tags across chapters (grep `tag:'` first)
- **Standalone (Asim: "this system is standalone, we have no slides nor book").** Every item, check or problem set that refers to a graph, FSM, table or code SHOWS it: draw the graph with test-graph's figure kit inside the item, put the code or table inline. Never "Figure 7.2", never a book reference without the thing, never a bare edge list where a student would get a picture.
- **Options make sense.** Every wrong option is what a student gets after one specific slip (for counts: forgot the cycles, kept a non-maximal path, counted simple paths, missed a path that extends backward) and its `miss` reason names that slip. No far-off numbers, no give-away tags in the option text ("one per node").
- **Generated items** are tagged `from:'new'`. Book-derived items keep their exercise number in the private `src` field.

## Done means
- **Edit only `courses/swe326/<ch>/`.** Report shared bugs to the lead.
- **Build and tests:**
  - `python -P tools/build.py swe326 --only <ch>` must be clean
  - `python -P tests/test_figures.py _build/swe326/only-<ch>.html`
  - `python -P tests/test_layout.py swe326`
  - one `PYTHONIOENCODING=utf-8 python -P tests/test_course.py swe326`
  - each test must name swe326 in its output
- **Screenshot every slide** at 1600x900 and 390 px and look at each one for overlaps, clipping, cramped text and lonely strips. Read every slide's prose once as a student who has never seen the topic: does each term arrive defined, and does each slide teach something?
- **Mechanical probes (run, fix every real hit, rerun):**
  - `python -P tools/prose_audit.py swe326 <ch> --out _build/pa-<ch>.md`: terms and symbols used before the example shows them, definitions not worked on the example, items citing a figure they do not show (symbols list: `courses/swe326/symbols.json`).
  - Cold reader: `python -P tools/cold_reader.py swe326 <ch> --out _build/cold-<ch>.txt`, then a fresh no-context agent follows `tools/COLD-READER.md` on that file. Fix the first stuck sentence, rerun from the top, until it reports PASS.
- **Leak grep** on content.js, widgets.js and questions.js: `Ammann|Offutt|textbook|exercise [0-9]|Section [0-9]|lecture|slides?\b|in class|Asim|Mansour`. Justify or fix each hit.
- **Append 1 to 3 reusable lessons** to `courses/swe326/RECIPE.md`.
- **Report in under 15 lines:** slides, checks, problem sets, items, the tools STORY.md chose and why, anything unsure.
