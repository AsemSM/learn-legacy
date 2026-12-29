# Prompt for an ideas agent (paste everything below the line)

---

I'm building an interactive study deck for a university **Software Testing** course and I want your best ideas before I build. Please think like a strong teacher and a strong interaction designer together. I don't want code, just ideas, with enough detail that a builder can act on them.

## The platform (what exists)

- It's one self-contained HTML file that works offline with no server. It's plain JavaScript, and it can use React from a CDN if needed. It runs on laptops and phones.
- **Learn view:** wide 16:9 slides. Each slide has a short prose column on the left (about 120 words, written like a good textbook, Head First style) and one figure, model or code panel on the right. Some slides also carry a quick check.
- **Practice view:** question sets.
  - Kinds: MCQ, multi-select, true/false, ordering, fill-in with selects, and written answers graded leniently by a built-in AI tutor.
  - Each wrong option carries a one-line "miss reason" and a misconception tag, and a "Mistakes you repeat" panel collects the tags.
  - There's an "I guessed" mark.
  - "Booklet sets" show one artifact on the left with 8 to 15 questions about it on the right.
  - Timed mock exams have a bubble sheet.
- **AI tutor:** built in. It sees the slide and the student's repeated mistakes.
- **Plug-in systems:** each topic area can have its own engine and figure kit. A previous web course had live, runnable code panels with step players, linked prose (a phrase in the text lights up a code line), and guess-then-run.

## Rules the student cares about

- **Teaching slides carry models to manipulate, not quizzes.** Questions belong in quick checks and Practice.
- **Diagrams should speed up learning.** One idea per figure, few controls, like a good textbook figure, never UI-styled clutter.
- **Stay close to the professor's examples, names, figures and values,** because the exam is built from them.
- **Define every term** (what kind of thing it is, and what it does) before using it.
- **Write in prose, not bullet points.** Slide count follows the content, with no filler.
- **Teaching is practical.** Learning a slide should make solving problems feel natural, because the slide shows what you're given, what to compare and where to look. It's not organised around the exam.
- **Toolbox, not template.** No device appears "in every chapter". Each is used only where the topic earns it.
- **Design is calm and professional,** never flashy.

## The course

- **Textbook:** Ammann and Offutt, *Introduction to Software Testing*, 2nd edition.
- **The final exam:**
  - It covers the whole course.
  - Its main written (non-MCQ) problems come from: graph coverage for design elements (7.4), for specifications (7.5) and for use cases (7.6), plus logic coverage (8.1, without inactive clause coverage) and logic coverage for source code (8.1.6 and 8.3).
  - Fuzz testing is MCQ only.
  - The instructor builds his questions from the book's exercises.

The topics, in teaching order:
1. **Why test, and test design:**
   - verification vs validation
   - Beizer's testing levels
   - fault, error and failure
   - the RIPR model (reachability, infection, propagation, revealability)
   - the components of a test case
   - model-driven test design
   - coverage criteria, test requirements and subsumption
2. **Software testability.**
3. **Input space partitioning:**
   - input domain models, interface-based vs functionality-based
   - characteristics and blocks (complete and disjoint)
   - the combination criteria: All Combinations, Each Choice, Pair-Wise, Base Choice and Multiple Base Choice, with their test counts
4. **Graph coverage, structural:**
   - paths and test paths
   - node, edge and edge-pair coverage
   - simple paths and prime paths, and prime path coverage
   - touring, sidetrips and detours
   - infeasible requirements and subsumption
5. **Data flow coverage:** defs, uses, du-pairs, def-clear paths, du-paths, All-Defs, All-Uses and All-DU-Paths.
6. **Graphs from source code:**
   - control flow graphs for if, loops and switch
   - the book's Stats example
   - def and use tables
7. **Graphs from design elements:**
   - call graphs and their limits
   - parameter, shared-data and external-device coupling
   - caller, callee, call site, actual and formal parameters
   - last-defs and first-uses
   - coupling du-pairs, using the book's f1 to f6 and trash/takeOut examples
8. **Graphs from specifications:**
   - sequencing constraints (the FileADT example with open, write and close), checked statically and dynamically
   - finite state machines, guards and triggers
   - four ways to derive an FSM from code, using the book's Watch class
9. **Graphs from use cases:** ATM withdraw elaborated into an activity graph, then node and edge coverage and scenario testing (specified path coverage).
10. **Fuzz testing:**
    - black-box, grey-box and white-box fuzzing
    - coverage instrumentation (a `cov[id]++` per basic block)
    - input mutation operators
    - the AFL-style feedback loop
11. **Logic coverage:**
    - predicates and clauses
    - Predicate, Clause and Combinatorial Coverage
    - active clauses and determination
    - GACC, CACC and RACC
    - infeasibility and subsumption
    - finding the condition for a clause to determine a predicate as p_c = p_{c=true} XOR p_{c=false}
12. **Logic coverage for source code:**
    - extracting predicates from programs (the book's Thermostat)
    - reachability conditions
    - finding satisfying values, including predicates on internal variables
    - predicate transformation issues and side effects

The skills the written problems test are procedures done by hand:
- Draw the CFG, call graph, FSM or activity graph.
- List the test requirements for a criterion.
- Enumerate prime paths.
- Find du-pairs and du-paths, or last-def and first-use pairs.
- Give test paths and a minimal test set.
- Say which tests tour which requirements.
- Build truth tables and find p_c.
- List the row pairs that satisfy GACC, CACC and RACC.
- Turn a requirement into concrete program inputs.

Most of these answers aren't unique: many different test sets are correct.

My current plan is three new plug-ins:
- **A graph engine and figure:** computes TRs, prime paths, touring and du-paths, draws graphs at the professor's coordinates, and runs steppers for the prime-path algorithm and the def-clear check. A code listing is linked to its CFG.
- **A logic engine and figure:** a truth table with major-clause selection, GACC, CACC and RACC pairs, and an XOR derivation stepper.
- **A "set-answer" question kind:** the student types paths, row pairs or test sets, and the engine checks whether the answer satisfies the criterion (what's missing, what's extra, what's invalid) instead of matching one key.

I'd also add **problem sets:** one artifact plus the book-style parts (a) to (h), graded by the engines.

## What I'd like from you

1. **Plug-ins:** improve, cut or replace my three. What other systems or question kinds would make these procedures click faster? For each, say what the learner sees and does, and why it teaches.
2. **Teaching ideas per topic:** for the hard topics above, how would you make each one click? I'm thinking of the best figure, model or concrete story, and the exact place students usually go wrong. Name the classic misconceptions. They become my wrong options and miss reasons.
3. **Practice for hand-done procedures:** how to practise "draw the graph" and "list all prime paths" well in a browser. Think input methods, partial credit, feedback that points at the first wrong step, and how to make problems feel like the exam without copying the book.
4. **Traps an examiner who writes from this book's exercises would use,** per topic.
5. **Anything I'm missing,** or would get wrong.

**Reply format:** one section per question above, short headings, concrete and specific. Mark each idea as **must**, **strong** or **nice**. Keep it under about 2,500 words.
