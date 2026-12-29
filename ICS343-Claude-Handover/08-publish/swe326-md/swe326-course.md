# SWE 326 Software Testing

*Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it). 4 chapters, 105 slides, 13 quick checks, 62 book questions.*

An interactive course on Software Testing (SWE 326, KFUPM): test design and the RIPR model, testability, input space partitioning, graph coverage (structural and data flow) for source code, design elements, specifications and use cases, fuzz testing, and logic coverage for predicates and source code, with step-by-step models, the book's exercises as worked problem sets, and a built-in AI tutor.

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

**Contents**

- [Chapter 1: Revision: from test design to data flow](#chapter-1-revision-from-test-design-to-data-flow)
  - [1.0 Start](#10-start)
  - [1.1 Why we test](#11-why-we-test)
  - [1.2 Faults and RIPR](#12-faults-and-ripr)
  - [1.3 Test cases and MDTD](#13-test-cases-and-mdtd)
  - [1.4 Criteria and subsumption](#14-criteria-and-subsumption)
  - [1.5 Testability](#15-testability)
  - [1.6 Input space partitioning](#16-input-space-partitioning)
  - [1.7 Graphs and paths](#17-graphs-and-paths)
  - [1.8 Structural coverage](#18-structural-coverage)
  - [1.9 Prime paths and touring](#19-prime-paths-and-touring)
  - [1.10 Data flow](#110-data-flow)
  - [1.11 Graphs for source code](#111-graphs-for-source-code)
- [Chapter 7: Graph coverage for design elements: call graphs and the data that crosses between units](#chapter-7-graph-coverage-for-design-elements-call-graphs-and-the-data-that-crosses-between-units)
  - [7.0 Start](#70-start)
  - [7.1 First topic](#71-first-topic)
- [Chapter 8: Graphs from specifications: sequencing constraints and state machines](#chapter-8-graphs-from-specifications-sequencing-constraints-and-state-machines)
  - [8.0 Start](#80-start)
  - [8.1 First topic](#81-first-topic)
- [Chapter 11: Logic coverage: when does each clause decide the predicate](#chapter-11-logic-coverage-when-does-each-clause-decide-the-predicate)
  - [11.0 Start](#110-start)
  - [11.1 Predicates and clauses](#111-predicates-and-clauses)
  - [11.2 Predicate and clause coverage](#112-predicate-and-clause-coverage)
  - [11.3 Active clauses](#113-active-clauses)
  - [11.4 GACC, CACC and RACC](#114-gacc-cacc-and-racc)
  - [11.5 Infeasibility and subsumption](#115-infeasibility-and-subsumption)
  - [11.6 Determination by XOR](#116-determination-by-xor)
  - [11.7 Row pairs](#117-row-pairs)
- [Practice: book questions](#practice-book-questions)
  - [Chapter 1: Revision: from test design to data flow, book questions](#chapter-1-revision-from-test-design-to-data-flow-book-questions)
  - [Chapter 7: Graph coverage for design elements: call graphs and the data that crosses between units, book questions](#chapter-7-graph-coverage-for-design-elements-call-graphs-and-the-data-that-crosses-between-units-book-questions)
  - [Chapter 8: Graphs from specifications: sequencing constraints and state machines, book questions](#chapter-8-graphs-from-specifications-sequencing-constraints-and-state-machines-book-questions)
  - [Chapter 11: Logic coverage: when does each clause decide the predicate, book questions](#chapter-11-logic-coverage-when-does-each-clause-decide-the-predicate-book-questions)

## Chapter 1: Revision: from test design to data flow

**Scope:** Revision of decks 1 to 6: why test (Therac-25, Ariane 5, cost of late faults), the V model, validation vs verification, Beizer levels 1 to 5, testing shows presence not absence, undecidability; fault, error, failure, program state, debugging; the RIPR model on the square/add example; test case parts (test case values, expected results, oracle, prefix, postfix, verification and exit values), test set, executable test script; white, black, grey box; MDTD tasks (criteria-based and human-based design, automation, execution, evaluation) and flow; test requirements, criteria, four structures, coverage, coverage level, infeasible requirements, subsumption, minimal and minimum; testability, observability, controllability, decomposability, stability, understandability, dependency injection, separation of concerns, interfaces, coupling and cohesion, trade-offs; input space partitioning: characteristics, partitions, complete and disjoint blocks, IDM steps, interface-based and functionality-based, triang and other IDMs, ACoC, EC, PW, TW, BC, MBC and their counts, subsumption, constraints; graphs (N, N0, Nf, E), paths, length, subpaths, reach, test paths, SESE, visit, tour, NC, EC, EPC, CPC, SPC, simple and prime paths, the prime path method, PPC, touring with sidetrips and detours, best effort touring, infeasible TRs, subsumption; data flow: defs, uses, du-pairs, def-clear, du-paths, du sets, ADC, AUC, ADUPC, subsumption; CFGs for if, while, switch, computeStats with its defs, uses, du-pairs and du-paths, and the w/x fragment.

*Reading: Introduction to Software Testing, 2nd edition: chapters 1 and 2, sections 3.1 and 3.2, chapter 5, chapter 6, sections 7.1 to 7.3 · 60 slides in the deck (6 quick checks), 45 book questions, sections: 0. Start, 1. Why we test, 2. Faults and RIPR, 3. Test cases and MDTD, 4. Criteria and subsumption, 5. Testability, 6. Input space partitioning, 7. Graphs and paths, 8. Structural coverage, 9. Prime paths and touring, 10. Data flow, 11. Graphs for source code*

**Key points of the chapter:**
- Validation: are we building the right product? Verification: are we building the product right? Testing shows the presence of failures, never their absence.
- Fault: a flaw in code, design or requirements. Error: an incorrect internal state. Failure: observable incorrect behavior. A failure is seen only after reachability, infection, propagation and revealability (RIPR).
- A test case is test case values, prefix values, postfix values (verification and exit values) and expected results. A test set is a set of test cases.
- A criterion yields test requirements; T satisfies C when every tr in TR is met by at least one test. C1 subsumes C2 when every test set that satisfies C1 also satisfies C2.
- Input space partitioning: blocks must be complete and disjoint. Tests needed: ACoC the product of block counts, EC the largest, PW at least the two largest multiplied, BC 1 + sum(B - 1).
- NC: each reachable node. EC: each path of length up to 1. EPC: up to 2. PPC: each prime path, the simple paths that are not proper subparts of another simple path.
- Sidetrip: every edge of q in p in order. Detour: every node of q in p in order. PPC subsumes EC but not EPC when the graph has a self-loop.
- A du-path is simple and def-clear. ADC: at least one du-path per def. AUC: at least one per def-use pair. ADUPC: every du-path. PPC subsumes ADUPC, AUC subsumes EC.

### 1.0 Start

#### Revision: how a tester chooses tests and knows when to stop

*Label: SWE 326 · Chapter 1 · Chapter 1, slide 1 of 60 · title slide · id `rev:start`*

Even a method that averages three integers has more possible inputs than anyone could run. Every tester therefore faces two questions: **which inputs do I choose**, and **when do I have enough?** This chapter retells the first half of the course as one answer.

It runs at two speeds. The first six sections are fast: why we test, how a fault becomes a failure, what a test case holds, criteria and subsumption, testability, and input space partitioning. Their facts sit in tables, ready for multiple-choice questions.

The last five slow down. Graphs, prime paths, touring, data flow and control flow graphs come back in later chapters on call graphs, state machines and activity graphs, so each one is done in full.

**On the board:**

| Section | What you will be able to do |
|---|---|
| Why we test | Name the test level for each development activity; tell validation from verification |
| Faults and RIPR | Say whether a test reaches, infects, propagates and reveals |
| Test cases and MDTD | Name every part of a test case and every test task |
| Criteria and subsumption | Read a coverage definition; tell minimal from minimum |
| Testability | Name the factors and the designs that help |
| Input space partitioning | Check a partition; count tests for each criterion |
| Graphs to source code | List TRs, prime paths and du-paths; build a CFG and tour it |

**Remember:** Two questions run through everything: which tests, and how many are enough.

### 1.1 Why we test

#### Software failures cost lives and money, and late faults cost most

*Label: Why we test · Chapter 1, slide 2 of 60 · teaching slide · id `rev:why-test`*

Faulty software kills people. The **Therac-25** radiation therapy machine (1982) had a race condition that sometimes gave doses up to 250 times higher than normal; at least three patients died. The **Ariane 5** rocket (1996) exploded 37 seconds after liftoff because of an unhandled floating-point conversion. Its guidance system had worked on Ariane 4, whose flight plan never triggered the bug, so it was reused without testing.

Faults also cost more the longer they hide. Most **appear** in design and implementation, yet many are only **detected** in system testing, where a fix costs ten times as much (right). The cost of not testing is far higher than the cost of testing.

**On the board:**

| Phase where a fault is found and fixed | Relative cost |
|---|---|
| Requirements, design, unit testing | 1 unit |
| Integration testing | 5 units |
| System testing | 10 units |
| After deployment | 50 units |

Faults appeared: about 10% in requirements, 40% in design, 50% in implementation. Detected: only about 5% in requirements, over 35% in system testing.

**Remember:** Therac-25: race condition. Ariane 5: unhandled conversion, reused untested. Late faults cost most.

#### What should be tested: a test level for every development activity

*Label: Why we test · Chapter 1, slide 3 of 60 · teaching slide · id `rev:v-model`*

Tests can be designed from requirements, design documents or code, so testing is not one step at the end. The **V model** pairs each development activity with the test level that checks its product; test design information flows across the V as soon as each activity ends.

**Acceptance testing** checks the software against the requirements (the users' needs) and **system testing** against the architectural design. **Integration testing** checks that the modules of a subsystem communicate correctly, **module testing** checks one class or file in isolation, and **unit testing** checks single methods. Each level hunts a different kind of fault. So what should be tested? Everything.

**Interactive model (described, since it runs only in the app):** Static V model: requirements analysis to acceptance test, architectural design to system test, subsystem design to integration test, detailed design to module test, implementation to unit test.

**Remember:** Requirements: acceptance. Architecture: system. Subsystem design: integration. Detailed design: module. Implementation: unit.

#### Validation, verification, and five levels of thinking about testing

*Label: Why we test · Chapter 1, slide 4 of 60 · teaching slide · id `rev:vv-beizer`*

**Validation**: are we building the right product? The software should do what the user really requires. **Verification**: are we building the product right? It should conform to its specification. If a spec forgets that users want the front lights controlled on their own, the lights pass verification yet fail validation: validation exposes flaws in specifications.

Beizer ranked ways of thinking about testing in five levels (right). Level 2 has no stopping rule, because correctness cannot be shown: testing shows only the **presence** of failures, not their absence, and finding all failures is **undecidable**. Level 3 sets testers against developers; level 4 accepts that some risk always remains and works to reduce it.

**On the board:**

| Level | Testing is ... |
|---|---|
| 1 | no different from debugging |
| 2 | to show correctness |
| 3 | to show that the software does not work |
| 4 | not to prove anything specific, but to reduce the risk of using the software |
| 5 | a mental discipline that helps all IT professionals develop higher quality software |

Some texts number the same levels 0 to 4; the order is what matters.

**Remember:** Validation: the right product. Verification: the product right. Testing shows the presence of failures, never their absence.

#### Practice from the book

*Label: Practice · Why we test · Chapter 1, slide 5 of 60 · practice launcher · id `rev:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-N3.

### 1.2 Faults and RIPR

#### Fault, error, failure

*Label: Faults and RIPR · Chapter 1, slide 6 of 60 · teaching slide · id `rev:fault-error-failure`*

A **fault** (defect, bug) is a flaw in the software's code, design or requirements that may cause incorrect behavior. It is static: it sits in the text whether or not anything runs. A **software error** is an incorrect internal state that is the manifestation of some fault. A **failure** is the observable incorrect behavior of the software when a fault is executed.

The **state** is the value of every live variable plus the **program counter**, the next statement to run. A state is in error once it differs from what a correct program would hold.

Does every input that runs a fault cause a failure? And from a failure, how do we find the fault? That search is **debugging**; testing only runs the software and watches.

**On the board:**

| Word | Where it lives | In the example on the next screen |
|---|---|---|
| Fault | In the text of the program | `return x*2;` where `x*x` was meant |
| Error | In the running state | `square` returns 6 for x = 3; the correct state holds 9 |
| Failure | In what the outside world sees | The program reports 6 instead of 9 |

**Remember:** Fault: a static flaw. Error: an incorrect internal state. Failure: observable incorrect behavior.

#### Four inputs, four places a fault can hide: the RIPR model

*Label: Faults and RIPR · Chapter 1, slide 7 of 60 · teaching slide · id `rev:ripr-walk`*

The program on the right adds a and b, squares x, and uses the larger result. `square` has a fault: `x*2` instead of `x*x`. Try each input.

With x = 0 the faulty line never runs. With x = 2 it runs, but x*2 and x*x are both 4, so the state stays correct. With x = 3, a = b = 10, the state is wrong (6, not 9), but r1 = 20 is larger either way, so the output is right. With x = 3, a = b = 2, the wrong 6 beats r1 = 4 and the output is wrong.

Each input stops at one condition of the **RIPR model**. A failure is observed only if a test **reaches** the fault, the state is **infected**, the error **propagates** to the output, and the tester **reveals** it by checking that part of the output.

**Interactive model (described, since it runs only in the app):** RIPR walk on square/add (square returns x*2 instead of x*x; program uses the larger of r1 = a+b and r2 = square(x)). Select: x = 0 (not reached), x = 2 (reached, no infection), x = 3, a = b = 10 (infected, r2 = 6 vs 9, output 20 either way: no propagation), x = 3, a = b = 2 (output 6 vs 9: failure revealed), and the same input with a test that never checks the output (not revealed). Opens on x = 3, a = b = 2.

**Remember:** Reachability, Infection, Propagation, Revealability: all four before a fault shows as a failure.

#### Quick check: RIPR

*Label: Check · RIPR · Chapter 1, slide 8 of 60 · quick check · id `rev:check-ripr`*

**Question:** For the square/add program, a test uses x = 5, a = 20, b = 10. `square` returns 10 where 25 is correct, and the program prints 30, which is the right answer. Which RIPR condition does this test fail?

- **A.** Reachability: the faulty line never runs for this input
- **B.** Infection: the state stays correct after the faulty line
- **C.** Propagation: the wrong value never reaches the output  (correct)
- **D.** Revealability: the tester checks the wrong part of the output

**Answer:** C. Propagation: the wrong value never reaches the output

**Why:** The faulty line runs (reached) and returns 10 instead of 25 (infected). But r1 = 30 is larger than both 10 and 25, so the output is 30 either way: the error does not propagate.

**Why not the others:**
- A: x is not 0, so the faulty line runs.
- B: r2 holds 10 where the correct program holds 25: that is an error state.
- D: The output is correct, so there is nothing to reveal.

**Hint:** Compare what the correct program would print with what this one prints.

#### Practice from the book

*Label: Practice · Faults and RIPR · Chapter 1, slide 9 of 60 · practice launcher · id `rev:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-B1.

### 1.3 Test cases and MDTD

#### A test case is more than input values

*Label: Test cases and MDTD · Chapter 1, slide 10 of 60 · teaching slide · id `rev:test-case-parts`*

A **test case** is a multipart artifact. Its core is the **test case values**, the inputs the test is designed around, and the **expected results**, what a correct program produces. A **test oracle** uses the expected results to decide pass or fail.

**Prefix values** put the software into the right state to receive the test case values. **Postfix values** are sent afterwards: **verification values** to see the results, and **exit values** to terminate the program or return it to a stable state.

Each part serves one RIPR condition. To test a cart's shipping estimate, the prefix builds a cart for a preferred customer, the values pick overnight shipping, the postfix asks for the total, and the expected result reveals any difference.

**On the board:**

| Part | What it is | Serves |
|---|---|---|
| Prefix values | Inputs that put the software in the right state | Reachability |
| Test case values | The inputs the test is designed around | Infection |
| Postfix values | Verification values, then exit values | Propagation |
| Expected results | What a correct program produces | Revealability |

| Term | Meaning |
|---|---|
| Test case | Test case values, prefix values, postfix values and expected results for one complete run and evaluation |
| Test set | A set of test cases |
| Executable test script | A test case prepared to run automatically and produce a report |

**Remember:** Prefix: reach. Test case values: infect. Postfix (verification, exit): propagate. Expected results: reveal.

#### Who designs the tests: four tasks and two ways to design

*Label: Test cases and MDTD · Chapter 1, slide 11 of 60 · teaching slide · id `rev:mdtd-tasks`*

Tests can be designed from the inside or the outside. **White-box testing** uses knowledge of the program's internals: branches, loops, internal state. **Black-box testing** treats the program as a box and works from its specification and requirements. **Grey-box testing** sits between, for example designing from design documents.

Building tests splits into four tasks, each needing different skills. **Test design** creates the input values, either **criteria-based** (values that satisfy a coverage criterion; technical and mathematical) or **human-based** (values from domain knowledge and testing experience). **Test automation** embeds the values into executable scripts. **Test execution** runs them and records the results. **Test evaluation** judges the results and reports to developers.

One criteria-based designer can supply many automators, executors and evaluators, which is why the tasks are kept apart.

**On the board:**

| Task | What it produces | Needs |
|---|---|---|
| Test design (criteria-based) | Values that meet a criterion | Discrete math, programming, testing |
| Test design (human-based) | Values from domain knowledge | Knowledge of the domain and of users |
| Test automation | Executable test scripts | Programming |
| Test execution | Recorded test results | Care; little technical background |
| Test evaluation | Pass or fail, reports to developers | Domain, testing, psychology |

**Remember:** Four test tasks: design (criteria-based or human-based), automation, execution, evaluation.

#### Model-driven test design: from a software artifact to pass or fail

*Label: Test cases and MDTD · Chapter 1, slide 12 of 60 · teaching slide · id `rev:mdtd-flow`*

**Model-driven test design** (MDTD) moves test design up to a mathematical model. Follow the figure: **analysis** turns an artifact into a model; a **criterion** yields test requirements; they are **refined** into test specs; we **generate** input values and add prefix, postfix and expected values to get test cases; then we **automate**, **execute** and **evaluate**.

The top half is the **design abstraction level**, the bottom the **implementation abstraction level**. Human-based design reaches the requirements without a model.

For `indexOf` the model is a control flow graph, with a node per group of statements and an edge per branch: edges (1,2), (2,3), (3,2), (3,4), (2,5), initial node 1, final nodes 4 and 5. Test paths [1, 2, 3, 2, 5] and [1, 2, 3, 2, 3, 4] cover every edge; values come last.

**Interactive model (described, since it runs only in the app):** Static MDTD flow: software artifact, analysis, model/structure, criterion, test requirements, refine, refined requirements/test specs, generate, input values, prefix/postfix/expected, test cases, automate, test scripts, execute, test results, evaluate, pass/fail; human-based design goes from artifact to test requirements; design abstraction level above, implementation below.

**Remember:** Artifact, model, requirements, specs, values, test cases, scripts, results, pass or fail.

#### Practice from the book

*Label: Practice · Test cases and MDTD · Chapter 1, slide 13 of 60 · practice launcher · id `rev:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-N5.

### 1.4 Criteria and subsumption

#### Test requirements, criteria, and the four structures

*Label: Criteria and subsumption · Chapter 1, slide 14 of 60 · teaching slide · id `rev:criteria-structures`*

How do we measure whether tests covered a program? The whole input space is too big. Covering every node or edge of a control flow graph, every logical expression, or every rule of an input grammar are all possible measures, each with blind spots.

Two words make any measure precise. A **test requirement** is a specific thing that must be satisfied or covered during testing, such as "execute statement 42". A **test criterion** is a collection of rules and a process that define test requirements; TR is the set a criterion produces on one artifact.

Researchers have defined dozens of criteria, but they all sit on four kinds of structure (right).

**On the board:**

| Structure | An example from the slides |
|---|---|
| Input domain characterization | A: {0, 1, >1}, B: {600, 700, 800}, C: {swe, cs, isa, infs} |
| Graphs | Nodes and edges of a control flow graph |
| Logical expressions | (not X or not Y) and A and B |
| Syntactic structures | Stream ::= action*, action ::= actG \| actB |

**Remember:** Test requirement: what must be covered. Criterion: the rules that define TR.

#### Coverage, infeasible requirements, subsumption, minimal and minimum

*Label: Criteria and subsumption · Chapter 1, slide 15 of 60 · teaching slide · id `rev:coverage-subsumption`*

**Coverage**: given the TR of criterion C, a test set T satisfies C if and only if for every test requirement tr in TR, at least one test t in T satisfies tr. The **coverage level** is the number of satisfied requirements over the size of TR. Some requirements are **infeasible** (dead code); deciding feasibility is undecidable for most criteria, so 100% coverage is impossible in practice.

C1 **subsumes** C2 if and only if every set of test cases that satisfies C1 also satisfies C2. Covering every branch covers every statement, so branch coverage subsumes statement coverage.

A satisfying test set is **minimal** if removing any single test breaks coverage, and **minimum** if no smaller test set satisfies TR at all.

**On the board:**

| If C1 subsumes C2 and ... | Then |
|---|---|
| T1 satisfies C1 | T1 also satisfies C2 (that is the definition) |
| T2 satisfies C2 | T2 need not satisfy C1 |
| T2 reveals a fault | T1 need not reveal it: subsumption compares requirements, not fault finding |

**Remember:** Satisfy C: every tr met by at least one test. Minimal: no test can go. Minimum: no smaller set exists.

#### Quick check: Minimal or minimum

*Label: Check · Minimal or minimum · Chapter 1, slide 16 of 60 · quick check · id `rev:check-minimal`*

**Question:** TR = {a, b, c}. T = {t1, t2} where t1 meets a and b, and t2 meets b and c. Some other single test t3 would meet a, b and c. Which statement is true?

- **A.** T is minimal and minimum, since dropping either test breaks coverage
- **B.** T is minimal but not minimum, since a one-test set exists  (correct)
- **C.** T is minimum but not minimal, since t3 shows T is too big
- **D.** T is neither, since b is met by both of its tests

**Answer:** B. T is minimal but not minimum, since a one-test set exists

**Why:** Dropping t1 loses a and dropping t2 loses c, so no single test can go: T is minimal. But {t3} satisfies TR with one test, so T is not minimum.

**Why not the others:**
- A: {t3} is smaller and satisfies TR, so T is not minimum.
- C: A minimum set is always minimal, so this combination cannot happen.
- D: No single test can be removed, so T is minimal.

**Hint:** Minimal: can a test be dropped? Minimum: is there any smaller set?

#### Practice from the book

*Label: Practice · Criteria and subsumption · Chapter 1, slide 17 of 60 · practice launcher · id `rev:practice-s4`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-B5, R1-N7, R1-N8.

### 1.5 Testability

#### Testability: how easily testing can reveal a fault

*Label: Testability · Chapter 1, slide 18 of 60 · teaching slide · id `rev:testability`*

**Testability** is the degree to which a system or component makes it easy to set test criteria and to run tests that check them. "If it's hard to test, it's probably hard to maintain." Two problems decide most of it.

**Observability**: how easy it is to observe a program's behavior, its outputs and its effects on the environment and other components. **Controllability**: how easy it is to give it the inputs it needs, in values, operations and behaviors. Embedded software scores low on both: no human-readable output, and inputs from sensors that may be hard or dangerous to drive. Simulation software that bypasses the hardware is the usual fix.

The table adds three more factors.

**On the board:**

| Factor | The question it asks | Example |
|---|---|---|
| Observability | Can you see what the system is doing internally? | Logging, metrics, meaningful error messages |
| Controllability | Can you control the state of the system easily? | APIs for setup and teardown, mockable dependencies |
| Decomposability | Can you isolate components for testing? | Modular design, separation of concerns |
| Stability | Does the software change often in ways that break tests? | Brittle tests vs resilient tests |
| Understandability | Can testers understand how the system works? | Documentation, clear code, consistent naming |

**Remember:** Testability factors: observability, controllability, decomposability, stability, understandability.

#### Designing testable software, and what it costs

*Label: Testability · Chapter 1, slide 19 of 60 · teaching slide · id `rev:testable-design`*

Four design habits raise testability. **Dependency injection** passes a class its dependencies instead of hardcoding them: a class that creates its own database connection is hard to test, while one that receives it can be given a mock database. **Separation of concerns** divides the system into parts with clear jobs (GUI, logic, data layer), each testable alone. **Interfaces and contracts**: program to `IPaymentGateway`, not `StripePaymentGateway`, so a stub can stand in. **Low coupling** (few dependencies, so changes do not cascade) with **high cohesion** (each module does one thing well): split a `UserService` that handles auth, profile, logging and the database into `AuthService`, `ProfileService` and `AuditLogger`.

None of this is free. The table lists the challenges and the trade-offs.

**On the board:**

| Challenge | Why |
|---|---|
| Cost vs benefit | Extra effort up front; the return is not visible in the short term |
| Existing codebases | Often lack modularity; refactoring may cost more than it returns |
| Time pressure | Testability may be sacrificed for speed to market |

| Trade-off | The tension |
|---|---|
| Testability vs performance | Extra logging or instrumentation can slow the system |
| Testability vs security | Exposing internal state for tests may widen the attack surface |
| Testability vs complexity | Too many testing hooks or layers overcomplicate the design |
| Granularity of tests | Fine-grained tests find more defects but cost more to maintain |

**Remember:** Dependency injection, separation of concerns, interfaces, low coupling with high cohesion. Trade-offs: performance, security, complexity, granularity.

#### Practice from the book

*Label: Practice · Testability · Chapter 1, slide 20 of 60 · practice launcher · id `rev:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-N9.

### 1.6 Input space partitioning

#### Characteristics, partitions and blocks

*Label: Input space partitioning · Chapter 1, slide 21 of 60 · teaching slide · id `rev:isp-partitions`*

All testing chooses elements from the input space. **Input space partitioning**, the first criterion family, uses no knowledge of the implementation. A **characteristic** is a property of the input that matters for testing: x for `sqrt(x)`, or a username's length for a login form.

Each **partition** is based on one characteristic and splits the domain into **blocks** that must be **complete** (they cover the domain) and **disjoint** (no input sits in two blocks). A test picks one value per block.

For a program that reports whether a file is sorted ascending, descending or arbitrarily, those three blocks fail: a file of length 0 or 1 is in all three. The fix gives each characteristic one property (right).

**On the board:**

| Partition | Blocks | Problem |
|---|---|---|
| Order of the file | Ascending; descending; arbitrary | A file of length 0 or 1 is in all three blocks |
| Sorted ascending | True (includes length 0 or 1); false | Complete and disjoint |
| Sorted descending | True (includes length 0 or 1); false | Complete and disjoint |

Disjoint: b_i ∩ b_j = ∅ for i ≠ j. Complete: the union of all blocks in B_q is the domain D.

**Remember:** One characteristic per partition; blocks complete and disjoint; one value per block.

#### The input domain model in five steps, two ways

*Label: Input space partitioning · Chapter 1, slide 22 of 60 · teaching slide · id `rev:idm-steps`*

An **input domain model** (IDM) groups inputs that should behave the same way for a chosen functionality. Building one takes five steps: (1) identify the testable functions; (2) find all the parameters, including state variables, files and databases; (3) model the domain as characteristics, each partitioned into blocks of values; (4) apply a criterion to choose combinations of blocks; (5) refine the combinations into test inputs.

Step 3 can be done two ways. The **interface-based** approach takes characteristics straight from each parameter: simple, partly automatable, but blind to relationships among parameters. The **functionality-based** approach takes them from the behavior: harder to design, but it can use relationships such as transferAmount ≤ balance, may give better or fewer tests, and can start from the requirements. Either way, characteristics come from the input domain, not the source code.

**On the board:**

| findElement (list, element) | Characteristics and blocks |
|---|---|
| Interface-based | element is null (true, false); list is empty (true, false) |
| Functionality-based | occurrences of element in list (0, 1, >1); element first in list (true, false); element last in list (true, false) |

| Ways to find blocks |
|---|
| Valid and invalid values (a string for an integer input) |
| Sub-partition a block (negative and positive) |
| Boundaries (array sizes) |
| Normal use values |
| Enumerated types (student, staff, faculty) |
| Then check completeness and disjointness |

**Remember:** Five steps: functions, parameters, model (characteristics and blocks), criterion, refine to inputs. Interface-based: per parameter. Functionality-based: per behavior.

#### Checking an IDM: the triangle classifier

*Label: Input space partitioning · Chapter 1, slide 23 of 60 · teaching slide · id `rev:idm-triang`*

`triang (Side1, Side2, Side3)` returns Scalene, Isosceles, Equilateral or Invalid. An interface-based IDM takes each side's relation to 0: less than, equal to, greater than. That partitions the integers soundly, and all combinations give 3 × 3 × 3 = 27 tests. A four-block version (< 0, = 0, = 1, > 1) breaks once the sides are doubles: 0.5 fits no block.

A functionality-based IDM uses the geometric class. Every equilateral triangle is also isosceles, so the blocks overlap until the second becomes "isosceles, not equilateral". Values (4, 5, 6), (3, 3, 4), (3, 3, 3), (3, 4, 8) then cover the four blocks.

Big programs often use several small IDMs, which may overlap.

**On the board:**

| IDM | Blocks per characteristic | Verdict |
|---|---|---|
| Relation of each side to 0 (int) | < 0, = 0, > 0 | Complete and disjoint; ACoC 27 tests |
| Each side, four blocks (double) | < 0, = 0, = 1, > 1 | Incomplete: values between 0 and 1 |
| Geometric classification | scalene, isosceles, equilateral, invalid | Not disjoint: equilateral is isosceles |
| Fixed classification | scalene, isosceles not equilateral, equilateral, invalid | Values (4,5,6), (3,3,4), (3,3,3), (3,4,8) |
| Four characteristics | Scalene, Isosceles, Equilateral, Valid: each true or false | Another valid design |

**Remember:** Check every IDM: doubles between 0 and 1, and equilateral inside isosceles, are the classic slips.

#### Three IDMs with mistakes, and their fixes

*Label: Input space partitioning · Chapter 1, slide 24 of 60 · teaching slide · id `rev:idm-fixes`*

Practice spotting the two failures on three specifications. `setTemperature (Mode mode, int targetTemp, boolean humidityOverride)` accepts targetTemp between 45 and 90 and modes HEAT, COOL, OFF. A first IDM forgot OFF, let 70 sit in two blocks, and had no block for invalid temperatures.

`calculateFare (basePrice, age, travelDate)` gives students aged 16 to 25 a 20% discount, never on BLACKOUT dates. A timing characteristic with blocks "any date" and "blackout dates" overlaps, since a blackout date is also any date.

`validateParking (permitCode, currentHour)` takes hours 0 to 23; the RED zone is closed 16:00 to 18:00. Blocks 0 ≤ hour < 16, 16 < hour ≤ 18, 18 < hour ≤ 23 leave out hour 16 and every invalid hour.

**On the board:**

| Function | Mistake | Fixed blocks |
|---|---|---|
| setTemperature | OFF missing; 70 in two blocks; no invalid temperatures | mode: HEAT, COOL, OFF; targetTemp: <45, [45, 90], >90; humidity: true, false |
| calculateFare | "Any date" overlaps "blackout dates" | age: 0-15, 16-25, 26+; timing: non-blackout, blackout |
| validateParking | Hour 16 and invalid hours fit no block | zone: RED-, BLUE-, anything else; hour: <0, 0≤h<16, 16≤h≤18, 18<h≤23, >23 |

**Remember:** Missing values break completeness; shared values break disjointness. Include invalid blocks and check each boundary lands in exactly one block.

#### Step 4: choosing combinations of blocks

*Label: Input space partitioning · Chapter 1, slide 25 of 60 · teaching slide · id `rev:isp-criteria`*

A criterion decides which combinations of blocks become tests. Write B_i for the number of blocks of characteristic i.

**All Combinations (ACoC)**: all combinations of blocks from all characteristics must be used; tests = the product of the B_i. **Each Choice (EC)**: one value from each block for each characteristic must be used in at least one test case; at least max B_i tests, cheap but blind to interactions. **Pair-Wise (PW)**: a value from each block for each characteristic must be combined with a value from every block for each other characteristic; at least the two largest B_i multiplied.

For [A, B], [J, K], [Y, Z]: ACoC needs 8 tests, EC 2. There are C(3, 2) × 2² = 12 pairs and a test covers 3, so PW needs 4.

**On the board:**

For 61 parameters (29 with 2 values, 17 with 3, 15 with 4), all combinations are 7.4 × 10^25 tests and pair-wise at least 4 × 4 = 16; choosing a minimum pair-wise set is NP-hard. Each Choice is also written ECC: it is not Edge Coverage.

**Interactive model (described, since it runs only in the app):** Pair-wise grid for [A,B], [J,K], [Y,Z]: 8 configurations as toggle buttons, 12 pairs in three groups. Opens on AJY, AKZ, BJZ, BKY covering 12/12 = 100%. EC alone (AJY, BKZ) covers 6/12.

**Remember:** ACoC: the product. EC: at least the largest. PW: at least the two largest multiplied.

#### t-wise, base choice, and counting on one IDM

*Label: Input space partitioning · Chapter 1, slide 26 of 60 · teaching slide · id `rev:isp-base-choice`*

**t-Wise (TW)** combines a value from each block for each group of t characteristics: at least (max B_i)^t tests when all characteristics have the same size. With t = Q, the number of characteristics, it is all combinations; it is expensive and its benefits are unclear.

**Base Choice (BC)** uses domain knowledge: a base choice block is chosen for each characteristic, and the base test uses them all. Each further test holds all but one base choice constant and uses a non-base choice of the remaining characteristic: 1 + Σ(B_i − 1) tests. **Multiple Base Choice (MBC)** allows several base choices: M + Σ M(B_i − m_i), an upper bound, since tests can repeat.

Switch the criterion on the right and watch the count.

**Interactive model (described, since it runs only in the app):** ISP counting table on the file-upload IDM (size 3 blocks, extension 3, source 2). Select: ACoC 18, EC 3, PW 9 (21 pairs), BC 6 with base (1-10 MB, pdf, local), MBC formula 10 with bases pdf and jpg, 9 distinct. Opens on BC.

**Remember:** BC: 1 + Σ(B − 1). MBC: M + Σ M(B − m). TW with t = Q is ACoC.

#### Which criterion subsumes which, and step 5: constraints

*Label: Input space partitioning · Chapter 1, slide 27 of 60 · teaching slide · id `rev:isp-constraints`*

The figure shows subsumption among the combination criteria: All Combinations subsumes t-Wise and Multiple Base Choice; t-Wise subsumes Pair-Wise; Multiple Base Choice subsumes Base Choice; Pair-Wise and Base Choice both subsume Each Choice. Pair-Wise and Base Choice do not subsume each other.

Step 5 turns block combinations into inputs, and some combinations are infeasible: "less than zero" and "scalene" cannot hold together. These **constraints** are of two kinds: a block of one characteristic **cannot** be combined with a specific block of another, or it can **only** be combined with a specific block of another.

How to handle them depends on the criterion. For ACoC, PW and TW, drop the infeasible combinations. For BC and MBC, change a value to another non-base choice until the combination is feasible.

**Interactive model (described, since it runs only in the app):** Static ISP subsumption: AC above TW and MBC; TW above PW; MBC above BC; PW and BC above EC.

**Remember:** Constraints: ACoC, PW and TW drop infeasible combinations; BC and MBC change a non-base value.

#### Quick check: Counting tests

*Label: Check · Counting tests · Chapter 1, slide 28 of 60 · quick check · id `rev:check-isp`*

**Question:** An IDM has three characteristics with 4, 3 and 2 blocks. How many tests does Base Choice need?

- **A.** 7 tests: the base test plus one per non-base block  (correct)
- **B.** 24 tests, one for each combination of blocks
- **C.** 12 tests: the two largest block counts multiplied
- **D.** 4 tests: one per block of the largest characteristic

**Answer:** A. 7 tests: the base test plus one per non-base block

**Why:** 1 + (4 − 1) + (3 − 1) + (2 − 1) = 1 + 3 + 2 + 1 = 7.

**Why not the others:**
- B: 24 is the All Combinations count.
- C: 12 is the Pair-Wise lower bound.
- D: 4 is the Each Choice minimum.

**Hint:** One base test, then one test for each block that is not a base choice.

#### Practice from the book

*Label: Practice · Input space partitioning · Chapter 1, slide 29 of 60 · practice launcher · id `rev:practice-s6`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-B8.

### 1.7 Graphs and paths

#### What a graph is, and when it is not a valid one

*Label: Graphs and paths · Chapter 1, slide 30 of 60 · teaching slide · id `rev:graph-def`*

Graphs are the most commonly used abstraction for testing. They come from control flow graphs of code, from design structure, from finite state machines and statecharts, and from use cases, and tests usually aim to cover the graph in some way.

A graph has four parts: a set N of nodes, not empty; a set N_0 of **initial nodes**, not empty; a set N_f of **final nodes**, not empty; and a set E of edges, each from one node to another, written (n_i, n_j), where n_i is the **predecessor** and n_j the **successor**. An initial node has an arrow coming in from nowhere; a final node has a heavy border.

On the right, the first graph has one initial node and the second has three. The third has N_0 = { }: a test has nowhere to start, so it is not a valid graph for testing.

**Interactive model (described, since it runs only in the app):** Three graphs (deck 4 s06): one initial node, three initial nodes, and one with N0 = {} which is not valid.

**Remember:** A graph: N, N0, Nf (none empty) and E. No initial node means no test can start.

#### Paths, length, subpaths and reach

*Label: Graphs and paths · Chapter 1, slide 31 of 60 · teaching slide · id `rev:paths-reach`*

A **path** is a sequence of nodes [n_1, n_2, ..., n_M] in which each pair of neighbours is an edge. Its **length** is the number of edges, so a single node is a path of length 0. A **subpath** of p is a run of consecutive nodes taken from p.

In this graph, [0, 3, 7], [1, 4, 8, 5, 1] and [2, 6, 9] are paths. [0, 7] is not: no edge joins 0 to 7.

**Reach(n)** is the part of the graph that can be reached from n. Reach(0) = {0, 3, 4, 7, 8, 5, 1, 9}; Reach({0, 2}) is the whole graph G; Reach([2, 6]) = {2, 6, 9}. This is **syntactic reach**: a path exists in the graph. **Semantic reach** is stronger: some test can actually execute that path.

**Interactive model (described, since it runs only in the app):** 10-node graph (deck 4 s07, edges (0,3),(0,4),(1,4),(2,5),(2,6),(3,7),(4,7),(4,8),(5,1),(5,9),(6,9),(8,5)); select lights paths [0,3,7], [1,4,8,5,1], [2,6,9] or Reach(0) = {0,3,4,7,8,5,1,9}, Reach({0,2}) = G, Reach([2,6]) = {2,6,9}.

**Remember:** Length = number of edges; one node is a path of length 0. Syntactic reach: a path exists. Semantic reach: a test runs it.

#### Test paths, SESE graphs, visits and tours

*Label: Graphs and paths · Chapter 1, slide 32 of 60 · teaching slide · id `rev:test-paths`*

A **test path** is a path that starts at an initial node and ends at a final node. It stands for the execution of test cases: some test paths can be executed by many tests, and some by no test at all. When N_0 and N_f each hold exactly one node, the graph is **SESE** (single-entry, single-exit), like the double diamond with its four test paths.

A test path p **visits** a node or edge that is in p, and **tours** a subpath q that is a subpath of p. [0, 1, 3, 4, 6] visits nodes 0, 1, 3, 4, 6 and edges (0, 1), (1, 3), (3, 4), (4, 6), and tours [0, 1, 3], [1, 3, 4, 6] and more.

**path(t)** is the test path executed by test t, and **path(T)** the set for test set T. In deterministic software each test executes one and only one test path.

**Interactive model (described, since it runs only in the app):** Double diamond, SESE, four test paths [0,1,3,4,6], [0,1,3,5,6], [0,2,3,4,6], [0,2,3,5,6]; select one to see the nodes it visits and subpaths it tours.

**Remember:** Test path: initial node to final node. Visit: a node or edge in p. Tour: q is a subpath of p.

#### Practice from the book

*Label: Practice · Graphs and paths · Chapter 1, slide 33 of 60 · practice launcher · id `rev:practice-s7`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-B11, R1-B12, R1-N13.

### 1.8 Structural coverage

#### Node coverage and edge coverage

*Label: Structural coverage · Chapter 1, slide 34 of 60 · teaching slide · id `rev:nc-ec`*

Graph criteria state their **test requirements** as properties of test paths. A set of tests T **satisfies** criterion C on a graph if and only if for every test requirement tr in TR, some test path in path(T) meets tr. **Structural** criteria use only nodes and edges; **data flow** criteria also need variables.

**Node Coverage (NC)**: TR contains each reachable node in G. **Edge Coverage (EC)**: TR contains each reachable path of length up to 1, inclusive, in G.

On this graph, [0, 1, 2] visits every node, so it meets NC. It never takes the edge (0, 2), so EC also needs [0, 2]. Why "up to 1"? A graph with a single node has no edges; including length 0 makes EC still visit that node, so EC subsumes NC.

**Interactive model (described, since it runs only in the app):** Coverage matrix on graph (0,1),(0,2),(1,2): NC met by [0,1,2]; EC needs [0,1,2] and [0,2]. Select criterion; toggling a test shows what drops.

**Remember:** NC: each reachable node. EC: each reachable path of length up to 1, so nodes and edges.

#### Edge pairs, complete paths, specified paths

*Label: Structural coverage · Chapter 1, slide 35 of 60 · teaching slide · id `rev:structural-example`*

**Edge-Pair Coverage (EPC)**: TR contains each reachable path of length up to 2, inclusive, in G; "up to 2" covers graphs with fewer than two edges. **Complete Path Coverage (CPC)**: TR contains all paths in G. **Specified Path Coverage (SPC)**: TR contains a set S of test paths, where S is supplied as a parameter, such as usage scenarios from a customer.

The matrix lists each criterion's TR on this graph against test paths that meet it. NC has 7 TRs, EC 9 edges, EPC 11 edge pairs; EPC needs a test path that goes round the 4-5 loop twice to tour [5, 4, 5].

CPC would list [0, 1, 2, 4, 5, 4, 6], then [0, 1, 2, 4, 5, 4, 5, 4, 6], and so on without end: a loop gives infinitely many paths.

**Interactive model (described, since it runs only in the app):** Coverage matrix on the 7-node deck 4 s18 graph: NC 7 TRs with 2 test paths, EC 9 TRs with 2, EPC 11 TRs with 4 (the last loops twice for [5,4,5]). Opens on EPC.

**Remember:** EPC: paths of length up to 2. CPC: all paths, impossible with a loop. SPC: a set of paths given as a parameter.

#### Loops, simple paths and prime paths

*Label: Structural coverage · Chapter 1, slide 36 of 60 · teaching slide · id `rev:loops-prime`*

A loop makes CPC infeasible and SPC subjective, since its results vary with the tester. The fixes came in decades: execute cycles once (1970s), each loop exactly once (1980s), loops 0 times, once and more than once (1990s), and since the 2000s, prime paths.

A path from n_i to n_j is **simple** if no node appears more than once, except that the first and last nodes may be the same. It has no internal loops, though the whole path may be a loop. A **prime path** is a simple path that does not appear as a proper subpath of any other simple path.

This graph has 23 simple paths but only 8 prime paths. Six are the two loops through 3 and 0, each read from each of its three nodes; the other two, [1, 3, 0, 2] and [2, 3, 0, 1], cross from one loop to the other.

**Interactive model (described, since it runs only in the app):** Graph with two loops through 3 and 0: 23 simple paths, 8 prime paths (six loop rotations, [1,3,0,2] and [2,3,0,1]); click a prime path to light it.

**Remember:** Simple: no node repeats, except first = last. Prime: a simple path that is not a proper subpath of another simple path.

#### Practice from the book

*Label: Practice · Structural coverage · Chapter 1, slide 37 of 60 · practice launcher · id `rev:practice-s8`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-B13, R1-B14, R1-N14.

### 1.9 Prime paths and touring

#### Finding prime paths: grow, mark, keep the maximal ones

*Label: Prime paths and touring · Chapter 1, slide 38 of 60 · teaching slide · id `rev:prime-method`*

List the simple paths by length. Length 0 is every node, length 1 every edge. Each later length extends every unmarked path by each successor of its last node, unless that node is already in the path and is not the first.

Two marks stop a path. **!** means it cannot be extended: no successor of its last node can be added, like [6] or [2, 4, 5]. * means it is already a cycle, like [4, 5, 4]. A path with neither mark always grows, so it is never prime.

Step through the table. When nothing can grow, a marked path is prime if it cannot be extended at its start either: [2, 3, 6] ! is not, because [0, 2, 3, 6] contains it. This graph has 38 simple paths and 9 prime paths, which read as the 4-5 loop taken 0 times, once, and more than once.

**Interactive model (described, since it runs only in the app):** Prime-path stepper on the deck 4 s24 graph: lengths 0 to 4, ! = cannot extend, * = cycle; 38 simple paths, 9 prime. Opens on the finished table.

**Remember:** Grow by length; ! = cannot extend, * = cycle; prime = marked and not extendable at the start either.

#### Prime path coverage, and test paths to tour it

*Label: Prime paths and touring · Chapter 1, slide 39 of 60 · teaching slide · id `rev:prime-test-paths`*

**Prime Path Coverage (PPC)**: TR contains each prime path in G. It is simple, elegant and finite, and it requires loops to be executed as well as skipped.

To build test paths by hand, take the longest prime path not yet toured and extend it back to an initial node and on to a final node. [0, 1, 2, 4, 5] becomes [0, 1, 2, 4, 5, 4, 6], which also tours [4, 5, 4] and [5, 4, 6]. Going round twice, [0, 2, 4, 5, 4, 5, 4, 6] adds [0, 2, 4, 5] and [5, 4, 5]. Each prime path left gets its own test path.

Six of the nine prime paths start at node 0, which has no incoming edge, so one test path can tour only one of them: six test paths is the minimum here. Remove any one in the matrix and a prime path drops.

**Interactive model (described, since it runs only in the app):** PPC matrix on the deck 4 s18 graph with six test paths; six prime paths start at node 0, which has no incoming edge, so six is the minimum.

**Remember:** PPC: each prime path. Extend the longest untoured prime path to an initial and a final node; repeat.

#### Touring with sidetrips and detours

*Label: Prime paths and touring · Chapter 1, slide 40 of 60 · teaching slide · id `rev:touring`*

Prime paths have no internal loops, but a test path may be forced through one, for example a loop body that cannot be skipped. So touring is relaxed in two steps.

Test path p **tours** subpath q if q is a subpath of p. p tours q **with sidetrips** if and only if every edge in q is also in p in the same order: the tour may leave q, as long as it comes back to the same node. p tours q **with detours** if and only if every node in q is also in p in the same order: it may leave from n_i and come back at a successor of n_i, skipping an edge of q.

Take q = [0, 1, 2, 4, 5]. [0, 1, 2, 4, 5] tours it directly. [0, 1, 2, 3, 2, 4, 5] leaves at 2 and returns to 2: a sidetrip. [0, 1, 2, 3, 4, 5] never takes edge (2, 4): only a detour.

**Interactive model (described, since it runs only in the app):** Three panels on the touring graph for q = [0,1,2,4,5]: direct [0,1,2,4,5], sidetrip [0,1,2,3,2,4,5], detour [0,1,2,3,4,5] (skips edge (2,4)).

**Remember:** Sidetrip: every edge of q, in order (return to the same node). Detour: every node of q, in order (an edge is skipped).

#### Why PPC does not subsume EPC, and infeasible prime paths

*Label: Prime paths and touring · Chapter 1, slide 41 of 60 · teaching slide · id `rev:ppc-epc`*

PPC tours every path of length 0 and 1, so it subsumes NC and EC. It does not always subsume EPC. Node 1 here has a self-loop, which creates the edge pairs [0, 1, 1], [1, 1, 1] and [1, 1, 2]. None of them is even a simple path, since node 1 repeats, so none is part of any prime path, and PPC can be met without touring them. If a graph has no self-loops, PPC subsumes EPC.

An infeasible prime path can also hide feasible simple paths inside it. The fix is to replace the infeasible prime path with the relevant feasible simple subpaths.

**Interactive model (described, since it runs only in the app):** Self-loop graph 0-1-1-2: EPC TRs [0,1,1], [0,1,2], [1,1,1], [1,1,2]; PPC TRs [1,1] and [0,1,2]; three edge pairs are not simple, so PPC does not subsume EPC.

**Remember:** PPC subsumes NC and EC; it subsumes EPC only when there are no self-loops.

#### Infeasible requirements, best effort touring, subsumption

*Label: Prime paths and touring · Chapter 1, slide 42 of 60 · teaching slide · id `rev:infeasible-touring`*

An **infeasible** test requirement cannot be satisfied: an unreachable statement (dead code), or a subpath that runs only if a contradiction holds, such as X > 0 and X < 0. Most criteria have some, and it is usually undecidable whether all TRs are feasible.

Without sidetrips, structural criteria have many more infeasible TRs; always allowing sidetrips weakens the criteria. The practical answer is **best effort touring**: satisfy as many TRs as possible without sidetrips, then allow sidetrips to try to satisfy the rest.

The chart collects the structural subsumptions. CPC subsumes PPC and EPC; PPC and EPC each subsume EC; EC subsumes NC.

**Interactive model (described, since it runs only in the app):** Static structural subsumption: CPC above PPC and EPC, both above EC, EC above NC.

**Remember:** Best effort touring: tour directly where possible, sidetrips only for what is left. CPC over PPC and EPC, both over EC, EC over NC.

#### Quick check: Touring

*Label: Check · Touring · Chapter 1, slide 43 of 60 · quick check · id `rev:check-tour`*

**Question:** In the touring graph (edges (0,1), (1,2), (2,3), (3,2), (2,4), (3,4), (4,5)), how does the test path [0, 1, 2, 3, 2, 3, 4, 5] tour the prime path [0, 1, 2, 4, 5]?

- **A.** Directly, because it starts at 0 and ends at 5
- **B.** With a sidetrip, because it leaves at 2 and comes back to 2
- **C.** With a detour, because it never takes the edge (2, 4)  (correct)
- **D.** It does not tour it, because node 3 is not in the prime path

**Answer:** C. With a detour, because it never takes the edge (2, 4)

**Why:** Nodes 0, 1, 2, 4, 5 appear in order, so it is a detour. The edge (2, 4) never appears: the path reaches 4 from 3. The trip 2, 3, 2 does come back to 2, but then 3, 4 skips the edge, so a sidetrip is not enough.

**Why not the others:**
- A: [0, 1, 2, 4, 5] is not a subpath of it.
- B: Every edge of q must appear; (2, 4) does not.
- D: Detours allow extra nodes as long as q's nodes appear in order.

**Hint:** Look for the edge (2, 4) in the test path.

#### Practice from the book

*Label: Practice · Prime paths and touring · Chapter 1, slide 44 of 60 · practice launcher · id `rev:practice-s9`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-N15.

### 1.10 Data flow

#### Definitions, uses and du-pairs

*Label: Data flow · Chapter 1, slide 45 of 60 · teaching slide · id `rev:defs-uses`*

Structural criteria ignore what the code computes. **Data flow** criteria check that values are created and then used correctly. A **definition** (def) is a location where a value for a variable is stored into memory; a **use** is a location where a variable's value is accessed. def(n) and use(n) are the sets of variables defined and used at node n; def(e) and use(e) do the same for an edge e.

Here node 1 runs X = 42, node 5 runs Z = X*2 and node 6 runs Z = X-8. So def(1) = {X}, def(5) = def(6) = {Z}, and use(5) = use(6) = {X}.

A **du-pair** is a pair of locations (l_i, l_j) such that a variable v is defined at l_i and used at l_j. X has two: (1, 5) and (1, 6).

**Interactive model (described, since it runs only in the app):** Graph 1-7 with X = 42 at 1, Z = X*2 at 5, Z = X-8 at 6; def(1) = {X}, def(5) = def(6) = {Z}, use(5) = use(6) = {X}.

**Remember:** Def: a value stored. Use: a value read. du-pair: a def of v at li and a use of v at lj.

#### Def-clear paths and du-paths, on patternIndex

*Label: Data flow · Chapter 1, slide 46 of 60 · teaching slide · id `rev:def-clear`*

A def does not always reach a use: another def may overwrite the value first. A path from l_i to l_j is **def-clear** with respect to v if v is not given another value on any node or edge in between. If a def-clear path exists, the def of v at l_i **reaches** the use at l_j.

A **du-path** is a simple subpath that is def-clear with respect to v, from a def of v to a use of v. **du(n_i, n_j, v)**, a **def-pair set**, is the set of du-paths from n_i to n_j; **du(n_i, v)**, a **def-path set**, is the set of du-paths that start at n_i.

patternIndex searches a subject string for a pattern. isPat is set at node 5; [5, 6, 10, 3] is def-clear for it. [5, 6, 7, 8, 10, 3] is not, because node 8 sets isPat again.

**Interactive model (described, since it runs only in the app):** Data-flow walker on patternIndex for isPat along [1,2,3,4,5,6,7,8,10,3,11]: def at 2 used on (3,4); def at 5 overwritten at 8; edge (3,11) uses the def from 8.

**Remember:** Def-clear: no redefinition of v in between. du-path: simple and def-clear, from a def of v to a use of v.

#### du(10, iSub): one def, eight du-paths

*Label: Data flow · Chapter 1, slide 47 of 60 · teaching slide · id `rev:du-sets`*

iSub is defined at node 10 by `iSub++`. That statement reads iSub before writing it, so iSub is in both def(10) and use(10). The constant NOTFOUND, by contrast, is used in node 2 right after its def in the same node: a **local** use that no def elsewhere can reach, so it is left out of use(2).

The def-path set du(10, iSub) holds eight du-paths, ending at every use the def reaches: [10, 3, 4], [10, 3, 4, 5], [10, 3, 4, 5, 6, 7, 8], [10, 3, 4, 5, 6, 7, 9], [10, 3, 4, 5, 6, 10], [10, 3, 4, 5, 6, 7, 8, 10], [10, 3, 4, 10] and [10, 3, 11]. All are simple.

Grouped by use they form def-pair sets: du(10, 4, iSub) = {[10, 3, 4]}, while du(10, 10, iSub) has three paths, one for each way back round the loop.

**Interactive model (described, since it runs only in the app):** patternIndex graph; buttons for the eight du-paths of du(10, iSub); du(10, 10, iSub) has three.

**Remember:** iSub++ is a use and a def. A use right after a def in the same node is local and not counted.

#### All-defs, all-uses, all-du-paths

*Label: Data flow · Chapter 1, slide 48 of 60 · teaching slide · id `rev:df-criteria`*

A test path p **du-tours** subpath d with respect to v if p tours d and the part taken is def-clear for v; sidetrips may be used, as with earlier touring. Three criteria follow.

**All-defs coverage (ADC)**: for each set of du-paths S = du(n, v), TR contains **at least one** path d in S: every def reaches some use. **All-uses coverage (AUC)**: for each set of du-paths to uses S = du(n_i, n_j, v), TR contains **at least one** path d in S: every def reaches every use. **All-du-paths coverage (ADUPC)**: for each set S = du(n_i, n_j, v), TR contains **every** path d in S.

For X here: one def, so ADC needs one path, [1, 2, 4, 5]. Two uses, so AUC needs two. Two du-paths reach each use, so ADUPC needs four.

**Interactive model (described, since it runs only in the app):** Matrix for X on the same graph: ADC 1 path [1,2,4,5]; AUC 2 pairs (1,5), (1,6); ADUPC 4 du-paths. Opens on AUC.

**Remember:** ADC: one du-path per def. AUC: one du-path per def-use pair. ADUPC: every du-path.

#### Where data flow fits in subsumption

*Label: Data flow · Chapter 1, slide 49 of 60 · teaching slide · id `rev:df-subsumption`*

AUC subsumes ADC: reaching every use reaches at least one. ADUPC subsumes AUC: taking every du-path to a use takes at least one. AUC also subsumes EC: each edge leaving a decision uses the decision's variables, so reaching every use takes every edge.

And PPC subsumes ADUPC, because every du-path is a simple path and so lies inside some prime path. Prime paths are also much easier to compute than data flow relations, which is why PPC is usually preferred over ADUPC.

These results assume that every use is preceded by a def, every def reaches at least one use, and each decision uses the same variables on every out-edge.

**Interactive model (described, since it runs only in the app):** Static full subsumption: CPC above PPC and EPC; PPC above ADUPC and EC; ADUPC above AUC; AUC above ADC and EC; EC above NC.

**Remember:** ADUPC over AUC over ADC; AUC over EC; PPC over ADUPC.

#### Quick check: Data flow

*Label: Check · Data flow · Chapter 1, slide 50 of 60 · quick check · id `rev:check-df`*

**Question:** Variable y is defined only at node 1 and used at nodes 4 and 7. There are two du-paths from 1 to 4 and three from 1 to 7. How many du-paths must the TR of each criterion name?

- **A.** ADC 2, AUC 2, ADUPC 5
- **B.** ADC 1, AUC 2, ADUPC 2
- **C.** ADC 1, AUC 5, ADUPC 5
- **D.** ADC 1, AUC 2, ADUPC 5  (correct)

**Answer:** D. ADC 1, AUC 2, ADUPC 5

**Why:** One def: ADC needs one du-path from it. Two def-use pairs, (1, 4) and (1, 7): AUC needs one path for each. ADUPC needs all 2 + 3 = 5.

**Why not the others:**
- A: ADC counts defs, and there is one def.
- B: ADUPC counts every du-path: five.
- C: AUC counts pairs: two.

**Hint:** ADC counts defs, AUC counts def-use pairs, ADUPC counts du-paths.

#### Practice from the book

*Label: Practice · Data flow · Chapter 1, slide 51 of 60 · practice launcher · id `rev:practice-s10`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-N17.

### 1.11 Graphs for source code

#### Control flow graphs for if, while and switch

*Label: Graphs for source code · Chapter 1, slide 52 of 60 · teaching slide · id `rev:cfg-basics`*

A **control flow graph** (CFG) models all executions of a method by describing its control structures. Nodes are statements or sequences of statements (basic blocks); edges are transfers of control. A **basic block** is a sequence of statements such that if the first one is executed, all of them are: no branches inside.

An if without an else has three nodes: the decision, the then block, and the node after. A test with x < y visits all three, yet skips the edge from 1 to 3. A while loop gets its own decision node (2): the body returns to it, never to the initialization x = 0, which runs once. A switch is one node with an edge per case; each break jumps to the node after the switch, and a missing break adds an edge into the next case instead.

**Interactive model (described, since it runs only in the app):** Select if, while or switch: code beside its CFG (if: 3 nodes; while: x = 0 at 1, test at 2, body at 3 back to 2, exit 4; switch: node 1 to cases 2, 3, 4, all to 5). Opens on while.

**Remember:** CFG nodes are basic blocks, edges transfers of control. A loop edge goes back to the test node, not the initialization.

#### Building the CFG for computeStats

*Label: Graphs for source code · Chapter 1, slide 53 of 60 · teaching slide · id `rev:stats-cfg`*

computeStats prints the length, mean, median, variance and standard deviation of an array. Build its graph one group of statements at a time.

Node 1 holds everything before the first loop: the parameter numbers, length = numbers.length and sum = 0. The for header splits three ways: i = 0 is node 2, the test i < length is node 3, and the body with i++ is node 4, which goes back to 3. When the test fails, node 5 holds med, mean, varsum = 0 and the second i = 0, which always run together. The second loop repeats the pattern with test 6 and body 7. Node 8 computes var and sd and prints.

The result: 8 nodes and 9 edges, with two loops, [3, 4, 3] and [6, 7, 6].

**Interactive model (described, since it runs only in the app):** computeStats code beside its 8-node CFG; select a node to highlight its statements. Edges (1,2),(2,3),(3,4),(4,3),(3,5),(5,6),(6,7),(7,6),(6,8).

**Remember:** computeStats: 8 nodes, 9 edges. A for loop splits into init, test and body-with-increment nodes.

#### Edge, edge-pair and prime path TRs for computeStats

*Label: Graphs for source code · Chapter 1, slide 54 of 60 · teaching slide · id `rev:stats-structural`*

With the CFG drawn, the structural TRs are mechanical. EC has the 9 edges, and one test path meets them all: [1, 2, 3, 4, 3, 5, 6, 7, 6, 8], each loop once. EPC has 12 edge pairs and needs three test paths: each loop once, both loops skipped, and each loop twice for [4, 3, 4] and [7, 6, 7].

PPC has 10 prime paths, toured by five test paths. Look at what they ask of the loops, though. Both loops run length times, so a path that enters one loop and skips the other, like [1, 2, 3, 4, 3, 5, 6, 8], cannot happen, and skipping both needs an empty array, where numbers[length / 2] fails. The TRs are mechanical; feasibility is not.

**Interactive model (described, since it runs only in the app):** computeStats matrix: EC 9 TRs, 1 test path; EPC 12 TRs, 3 test paths; PPC 10 TRs, 5 test paths (iii and iv are infeasible: both loops run length times). Opens on PPC.

**Remember:** computeStats: EC 9 TRs (1 test path), EPC 12 (3), PPC 10 (5). Both loops run the same number of times.

#### Defs, uses and du-pairs for computeStats

*Label: Graphs for source code · Chapter 1, slide 55 of 60 · teaching slide · id `rev:stats-defs-uses`*

For data flow, write on each node what it defines and uses, and on each decision edge the variables its test reads. Node 4, `sum += numbers[i]; i++`, uses and defines both sum and i. Node 5 uses numbers, length and sum, and defines med, mean, varsum and i. The test i < length puts uses of {i, length} on the edges (3, 4), (3, 5), (6, 7) and (6, 8).

Node 8 defines var and sd and uses them in the same node, in the print. That use is local, so var and sd have no du-pair and no du-path to cover.

Some tables list (8, 8) for var and sd with "no path needed"; by the local-use rule it is not a du-pair at all.

Pairs follow per variable. length, defined at 1, pairs with nodes 5 and 8 and with the four decision edges: six du-pairs, written like (1, (3, 4)). Pick a variable on the right to see its pairs and du-paths.

**Interactive model (described, since it runs only in the app):** computeStats: select a variable to see its defs, uses (nodes and decision edges) and du-pairs with du-paths; var and sd have none (local use in node 8). Opens on length (six pairs).

**Remember:** Uses in a decision sit on its out-edges: (3,4), (3,5), (6,7), (6,8) use i and length.

#### Twelve distinct du-paths, sorted by what the loops must do

*Label: Graphs for source code · Chapter 1, slide 56 of 60 · teaching slide · id `rev:stats-du`*

Each du-pair contributes its du-paths. sum, redefined in the loop, has the pair (4, 4) with du-path [4, 3, 4]: the def at 4 reaches its own use only by going round the loop once more.

Many variables share paths: [1, 2, 3, 4] serves numbers, sum and length alike. The table lists 32 du-paths, but only **12 are distinct**. They sort by what the loops must do: 4 expect a loop not to be entered, like [2, 3, 5]; 6 require at least one iteration, like [2, 3, 4]; and 2 require at least two, [4, 3, 4] and [7, 6, 7].

The figure of 38 sometimes given counts six pairs for i, such as (2, 7), that have no def-clear path, because node 5 sets i again.

**Interactive model (described, since it runs only in the app):** computeStats 12 distinct du-paths: 4 expect a loop not entered, 6 need at least one iteration, 2 need two ([4,3,4], [7,6,7]); click to light one.

**Remember:** 12 distinct du-paths: 4 skip a loop, 6 need one iteration, 2 need two.

#### Worked example: from a code fragment to every du-path

*Label: Graphs for source code · Chapter 1, slide 57 of 60 · teaching slide · id `rev:worked-wx`*

Here is the whole procedure on a fragment with two decisions, numbered by its comments.

The CFG: node 1 branches on m > 0 to 2 or 3; both reach the empty join node 4; 4 branches on y <= 10 to 5 or 6; both reach 7. **Defs of w**: 1, 2 and 3 (`w++` and `w = 2*w` both write w). **Uses of w**: 2, 3 and 7.

Is there a du-path for w from 1 to 7? No. Every path from 1 to 7 passes through 2 or 3, and both redefine w, so no path from 1 to 7 is def-clear.

The du-paths for w are [1, 2], [1, 3], [2, 4, 5, 7], [2, 4, 6, 7], [3, 4, 5, 7] and [3, 4, 6, 7]. x is defined at 5 and 6 and used at 7, giving [5, 7] and [6, 7]; its use at 1 comes from outside the fragment.

**Interactive model (described, since it runs only in the app):** 7.3 Q1 fragment: select the code, or follow w along [1,2,4,5,7] (def at 1 used and replaced at 2, use at 7 from 2), or x along [1,3,4,6,7].

**Remember:** Draw the CFG, list defs and uses per node, then follow each def forward until v is redefined.

#### Quick check: CFG

*Label: Check · CFG · Chapter 1, slide 58 of 60 · quick check · id `rev:check-cfg`*

**Question:** A student draws the CFG for `x = 0; while (x < y) { y = f(x, y); x = x + 1; }` with node 1 for x = 0, node 2 for the test, node 3 for the body and node 4 after the loop. Which edge leaves node 3?

- **A.** (3, 1), so that x = 0 runs again before each test
- **B.** (3, 2), back to the test of the loop  (correct)
- **C.** (3, 4), straight out of the loop after one pass
- **D.** (3, 3), a self-loop for each extra iteration

**Answer:** B. (3, 2), back to the test of the loop

**Why:** After the body, control goes back to the loop test at node 2. Going back to 1 would rerun x = 0 on every iteration.

**Why not the others:**
- A: x = 0 runs only once.
- C: The exit edge leaves from the test node 2, not from the body.
- D: The body never repeats without the test.

**Hint:** Which node decides whether the loop runs again?

#### Practice from the book

*Label: Practice · Graphs for source code · Chapter 1, slide 59 of 60 · practice launcher · id `rev:practice-s11`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R1-B22.

#### Finish

*Chapter 1, slide 60 of 60 · finish slide · id `rev:finish`*

## Chapter 7: Graph coverage for design elements: call graphs and the data that crosses between units

**Scope:** <the slides cover ...: one or two sentences listing every topic>

*Reading:  · 3 slides in the deck (0 quick checks), 0 book questions, sections: 0. Start, 1. First topic*

**Key points of the chapter:**
-

### 7.0 Start

#### Graph coverage for design elements: call graphs and the data that crosses between units

*Label: SWE 326 · Chapter 7 · Chapter 7, slide 1 of 3 · title slide · id `ch7:start`*

What this chapter is about, in one or two plain sentences: the problem it solves first, then what you will see.

### 7.1 First topic

#### The first idea

*Label: First topic · Chapter 7, slide 2 of 3 · teaching slide · id `ch7:first-idea`*

Purpose first, then the mechanism, then the professor's own example with real numbers.

**Remember:** One-line takeaway.

#### Finish

*Chapter 7, slide 3 of 3 · finish slide · id `ch7:finish`*

## Chapter 8: Graphs from specifications: sequencing constraints and state machines

**Scope:** <the slides cover ...: one or two sentences listing every topic>

*Reading:  · 3 slides in the deck (0 quick checks), 0 book questions, sections: 0. Start, 1. First topic*

**Key points of the chapter:**
-

### 8.0 Start

#### Graphs from specifications: sequencing constraints and state machines

*Label: SWE 326 · Chapter 8 · Chapter 8, slide 1 of 3 · title slide · id `ch8:start`*

What this chapter is about, in one or two plain sentences: the problem it solves first, then what you will see.

### 8.1 First topic

#### The first idea

*Label: First topic · Chapter 8, slide 2 of 3 · teaching slide · id `ch8:first-idea`*

Purpose first, then the mechanism, then the professor's own example with real numbers.

**Remember:** One-line takeaway.

#### Finish

*Chapter 8, slide 3 of 3 · finish slide · id `ch8:finish`*

## Chapter 11: Logic coverage: when does each clause decide the predicate

**Scope:** Logic coverage (book 8.1 without inactive clause coverage): predicates and clauses, predicate coverage, clause coverage, combinatorial coverage, determination with major and minor clauses, active clause coverage and its three flavors GACC, CACC and RACC with row pairs, infeasibility (valve constraints, a > b > c > a), the subsumption graph, and p_c = p_{c=true} xor p_{c=false} with the tabular shortcut. GICC and RICC are not taught.

*Reading: Introduction to Software Testing, 2nd edition: section 8.1 (without 8.1.3) · 39 slides in the deck (7 quick checks), 17 book questions, sections: 0. Start, 1. Predicates and clauses, 2. Predicate and clause coverage, 3. Active clauses, 4. GACC, CACC and RACC, 5. Infeasibility and subsumption, 6. Determination by XOR, 7. Row pairs*

**Key points of the chapter:**
- A predicate is an expression that evaluates to a boolean value; a clause is a predicate with no logical operators.
- PC: each predicate true and false. CC: each clause true and false. Neither subsumes the other (p = a ∨ b: {2, 3} meets CC only, {2, 4} meets PC only). CoC: every row, 2^N tests.
- The major clause c_i determines p when the minor clauses are set so that flipping c_i flips p. ACC: for each clause, two tests with it active, one true and one false.
- GACC: minor clauses may differ (does not subsume PC: a ↔ b with {TT, FF}). CACC: p must differ between the two tests. RACC: minor clauses identical.
- a ∧ (b ∨ c), clause a: GACC 9 pairs, CACC 9, RACC 3 ((1, 5), (2, 6), (3, 7)).
- Subsumption: CoC, then RACC, CACC, GACC, CC in a chain; CACC also subsumes PC. Infeasible requirements are recognised and set aside (best effort).
- p_c = p_(c=true) ⊕ p_(c=false); c determines p exactly where p_c is true. p_c = false means c is redundant.
- Procedure: clauses, p_c per clause, truth table with p_c columns, then GACC pairs (c true and false, p_c true in both), CACC (p differs), RACC (minors equal).

### 11.0 Start

#### Logic coverage: testing each clause where it decides the outcome

*Label: SWE 326 · Chapter 11 · Chapter 11, slide 1 of 39 · title slide · id `ch11:start`*

Every `if` in a program, every guard on a state machine transition and many requirements hold a logical expression such as ((a < b) ∨ D) ∧ (m >= n*o). Each part of it can be wrong: a < where <= was meant, a missing negation, an and that should be an or. With N parts there are 2^N ways to set them true or false, far too many once N grows.

This chapter answers one question: **which few tests show that every part really does its job?** It moves from the simplest criteria (make the whole expression true and false) to three that test each part exactly where it alone decides the result, and then to two hand methods for finding those places: a formula built with exclusive or, and the truth table.

The written exam asks for these procedures by hand, so each one is done in full on the slides' own predicates.

**On the board:**

| Section | What you will be able to do |
|---|---|
| Predicates and clauses | Find the clauses of any predicate |
| Predicate and clause coverage | Give tests for PC, CC and CoC; show neither PC nor CC subsumes the other |
| Active clauses | Say when a clause determines a predicate |
| GACC, CACC and RACC | Decide which criteria a pair of rows meets; count the pairs |
| Infeasibility and subsumption | Spot impossible rows; read the subsumption graph |
| Determination by XOR | Derive and simplify p_c line by line |
| Row pairs | Write the truth table with p_c columns and list every pair |

**Remember:** Test each clause where it alone decides the predicate, and find those places by XOR or by truth table.

### 11.1 Predicates and clauses

#### Logical expressions come from code, state machines and requirements

*Label: Predicates and clauses · Chapter 11, slide 2 of 39 · teaching slide · id `ch11:where-logic`*

Logical expressions appear wherever software makes a decision. The most familiar source is a program: the statement on the right, which calls `o.m()` or `o.n()`, decides with the expression ((a > b) ∨ C) ∧ (x < y). A guard on a finite state machine transition is another source: the transition "button2 = true (when gear = park)" fires on gear = park ∧ button2 = true. A precondition in a specification is a third, and so are decisions in UML activity graphs, informal requirements and SQL queries.

Because these expressions steer what the software does, the US Federal Aviation Administration requires them to be covered by tests in safety-critical software. A test gives each part of the expression a truth value, so testing an expression means choosing **some subset** of all its possible truth assignments. The whole chapter is about choosing that subset well.

**On the board:**

| Where it comes from | The logical expression |
|---|---|
| Program decision `if (((a > b) \|\| C) && (x < y))`  `o.m(); else o.n();` | ((a > b) ∨ C) ∧ (x < y) |
| State machine transition button2 = true (when gear = park) | gear = park ∧ button2 = true |
| Precondition "stack not full AND object reference parameter not null" | ¬stackFull() ∧ newObj ≠ null |
| Also | decisions in UML activity graphs, requirements, SQL queries |

**Remember:** Logic expressions come from program decisions, FSM guards, activity graph decisions, requirements and SQL queries.

#### A predicate is built from clauses joined by logical operators

*Label: Predicates and clauses · Chapter 11, slide 3 of 39 · teaching slide · id `ch11:predicate-clause`*

Two words carry the whole chapter. A **predicate** is an expression that evaluates to a boolean value. It may contain boolean variables, non-boolean variables compared with >, <, ==, >=, <= or !=, and boolean function calls. Its internal structure comes from the six logical operators on the right. ¬ binds tightest, then ∧, then ∨; parentheses settle anything less obvious.

A **clause** is a predicate with no logical operators: the smallest piece that is true or false on its own. So (a < b) ∨ f (z) ∧ D ∧ (m >= n*o) has four clauses. The * inside n*o is arithmetic, not logic, so m >= n*o stays one clause, and != is a comparison, not a negation.

We write **P** for the set of predicates under test, p for one of them, **C** for the set of all their clauses, C_p for the clauses of p, and c for a single clause. Coverage follows meaning, not spelling: logically equivalent ways of writing p give the same test requirements.

**On the board:**

| Operator | Name |
|---|---|
| ¬ | negation |
| ∧ | and |
| ∨ | or |
| → | implication |
| ⊕ | exclusive or |
| ↔ | equivalence |

| Clause of (a < b) ∨ f (z) ∧ D ∧ (m >= n*o) | Kind |
|---|---|
| a < b | relational expression |
| f (z) | boolean-valued function |
| D | boolean variable |
| m >= n*o | relational expression |

**Remember:** A clause is a predicate with no logical operators; (a < b) ∨ f (z) ∧ D ∧ (m >= n*o) has four.

#### Quick check: Clauses

*Label: Check · Clauses · Chapter 11, slide 4 of 39 · quick check · id `ch11:check-clauses`*

**Question:** How many clauses does this predicate have? (isOpen ∨ (count >= limit * 2)) ∧ ¬valid (id) ∧ (s != t)

- **A.** 3
- **B.** 4  (correct)
- **C.** 5
- **D.** 7

**Answer:** B. 4

**Why:** The clauses are isOpen, count >= limit * 2, valid (id) and s != t. The ¬ is an operator applied to the clause valid (id); * is arithmetic inside one relational clause; != is one comparison.

**Why not the others:**
- A: valid (id) is still a clause; ¬ is applied to it.
- C: s != t is one comparison, not a negation.
- D: Variables are not clauses; each relational expression is one clause.

**Hint:** A clause is a piece with no ¬, ∧, ∨, →, ⊕ or ↔ inside it.

#### Practice from the book

*Label: Practice · Predicates and clauses · Chapter 11, slide 5 of 39 · practice launcher · id `ch11:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W11-N1.

### 11.2 Predicate and clause coverage

#### Predicate coverage: make each predicate true and false

*Label: Predicate and clause coverage · Chapter 11, slide 6 of 39 · teaching slide · id `ch11:pc`*

The simplest criterion looks only at the whole predicate. As in graph coverage, TR is the set of test requirements a criterion produces.

**Predicate Coverage (PC):** For each p in P, TR contains two requirements: p evaluates to true, and p evaluates to false.

Two tests always suffice: for ((a < b) ∨ D) ∧ (m >= n*o), rows 1 and 2 on the right make p true and then false. When the predicates are a program's decisions, PC is exactly edge coverage of its control flow graph.

PC has an obvious failing: it never looks at the clauses. Rows 1 and 3 also satisfy PC, yet a < b and D are true in both. If a < b were coded wrongly, these tests could not tell.

**On the board:**

| Test | a < b | D | m >= n*o | p |
|---|---|---|---|---|
| a = 5, b = 10, D = true, m = 1, n = 1, o = 1 | 5 < 10: T | T | 1 >= 1: T | **T** |
| a = 10, b = 5, D = false, m = 1, n = 1, o = 1 | 10 < 5: F | F | 1 >= 1: T | **F** |
| a = 5, b = 10, D = true, m = 1, n = 2, o = 2 | 5 < 10: T | T | 1 >= 4: F | **F** |

p = ((a < b) ∨ D) ∧ (m >= n*o). Rows 1 and 2 satisfy PC; so do rows 1 and 3, without ever making a < b or D false.

**Remember:** PC: each predicate true once and false once; two tests, but the clauses may never vary.

#### Clause coverage: make each clause true and false

*Label: Predicate and clause coverage · Chapter 11, slide 7 of 39 · teaching slide · id `ch11:cc`*

To reach the clauses, move the requirements down one level.

**Clause Coverage (CC):** For each c in C, TR contains two requirements: c evaluates to true, and c evaluates to false.

For ((a < b) ∨ D) ∧ (m >= n*o) that is six requirements, two per clause. Work clause by clause, as the table on the right does. a = 5, b = 10 make a < b true and a = 10, b = 5 make it false. D is simply set. m = 1, n = 1, o = 1 make m >= n*o true, and m = 1, n = 2, o = 2 make it false.

Then gather the true cases into one test and the false cases into another. Two tests cover all six requirements here, because nothing ties the three clauses to each other. CC therefore needs at least two tests. Notice what the gathering ignored: the value of p. Both tests happen to give different values of p here, but nothing in CC asks for that.

**On the board:**

| Requirement | Values that meet it |
|---|---|
| a < b = true | a = 5, b = 10 |
| a < b = false | a = 10, b = 5 |
| D = true | D = true |
| D = false | D = false |
| m >= n*o = true | m = 1, n = 1, o = 1 |
| m >= n*o = false | m = 1, n = 2, o = 2 |

| Two tests | p |
|---|---|
| 1) a = 5, b = 10, D = true, m = 1, n = 1, o = 1 | T |
| 2) a = 10, b = 5, D = false, m = 1, n = 2, o = 2 | F |

**Remember:** CC: each clause true once and false once; gather the true cases and the false cases into two tests.

#### Neither predicate nor clause coverage subsumes the other

*Label: Predicate and clause coverage · Chapter 11, slide 8 of 39 · teaching slide · id `ch11:pc-vs-cc`*

It is tempting to think CC is the stronger criterion, since it looks inside the predicate. It is not. Recall that criterion C1 **subsumes** C2 when every test set that satisfies C1 also satisfies C2. Take p = a ∨ b, whose four possible tests are the rows of the table on the right.

The test set {2, 3} makes a true then false and b false then true, so it satisfies CC. Yet p is true in both rows: PC fails. The set {2, 4} makes p true and then false, so it satisfies PC, but b is never true: CC fails. One counterexample in each direction proves that **neither criterion subsumes the other**.

Pick rows on the right to check both sets. Rows 1 and 4 satisfy both criteria at once, which looks like a cure but is not, as the next section shows.

**Interactive model (described, since it runs only in the app):** Row picker for p = a ∨ b (rows 1 TT, 2 TF, 3 FT, 4 FF). Opens on {2, 3}: CC met, PC not met (p never false). {2, 4}: PC met, CC not met (b never true). {1, 4} meets both.

**Remember:** p = a ∨ b: {2, 3} satisfies CC but not PC; {2, 4} satisfies PC but not CC.

#### Combinatorial coverage: every combination, at a price

*Label: Predicate and clause coverage · Chapter 11, slide 9 of 39 · teaching slide · id `ch11:coc`*

The direct cure for the gaps in PC and CC is to try everything.

**Combinatorial Coverage (CoC):** For each p in P, TR has test requirements for the clauses in C_p to evaluate to each possible combination of truth values.

CoC, also called multiple condition coverage, asks for every row of the **truth table**, the list of all combinations in a fixed order: row 1 has every clause true, and the rows count down as in binary, the last clause changing fastest.

CoC is thorough but expensive: N independent clauses give 2^N rows, 8 for three clauses and 1024 for ten, so it is impractical beyond 3 or 4 clauses. We want to test each clause **independently** of the others, in about N tests. Saying exactly what "independently" means is the hard part; the next section does it by making clauses active.

**Interactive model (described, since it runs only in the app):** Truth table of ((a < b) ∨ D) ∧ (m >= n*o), 8 rows, p true in rows 1, 3, 5: the 8 CoC requirements.

**Remember:** CoC: all 2^N rows of the truth table; thorough but impractical past 3 or 4 clauses.

#### Quick check: PC and CC

*Label: Check · PC and CC · Chapter 11, slide 10 of 39 · quick check · id `ch11:check-pc-cc`*

**Question:** p = a ∧ b, with rows 1 (TT), 2 (TF), 3 (FT) and 4 (FF). Which test set satisfies clause coverage but not predicate coverage?

- **A.** Rows 1 and 4
- **B.** Rows 1 and 2
- **C.** Rows 2 and 3  (correct)
- **D.** Rows 2 and 4

**Answer:** C. Rows 2 and 3

**Why:** Rows 2 and 3 make a true then false and b false then true, so CC holds. p = a ∧ b is false in both, so p is never true: PC fails.

**Why not the others:**
- A: Rows 1 and 4 satisfy both criteria.
- B: a is true in both rows, so CC fails, while PC holds.
- D: b is never true, and p is never true.

**Hint:** For CC each clause needs a T and an F; then check whether p ever becomes true.

#### Practice from the book

*Label: Practice · Predicate and clause coverage · Chapter 11, slide 11 of 39 · practice launcher · id `ch11:practice-s2`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W11-N2, W11-N3, W11-N4.

### 11.3 Active clauses

#### Clause values do not always make a difference

*Label: Active clauses · Chapter 11, slide 12 of 39 · teaching slide · id `ch11:values-matter`*

Clause coverage has a weakness: the values it asks for do not always matter. Look again at the first CC test, where every clause is true: ((5 < 10) ∨ true) ∧ (1 >= 1*1). A Java program would not even evaluate D here, because once a < b is true the || is settled. Yet a < b does not decide p either. Flip it to false on the right and p stays true, since D still holds up the or. In this test only m >= n*o decides p.

So the test exercises a < b without testing it: if a < b were wrongly coded as a > b, p would come out the same and the fault would go unseen. Set D to false and a < b takes charge: flipping it now flips p. Likewise the set {1, 4} for a ∨ b met both PC and CC, but in row 1 neither clause decides p alone.

To really test a clause, choose the other values so that the clause is the deciding factor of the predicate. Such a clause is called **active**.

**Interactive model (described, since it runs only in the app):** Flip figure on ((a < b) ∨ D) ∧ (m >= n*o), major clause a < b, opening with D = true and m >= n*o = true (the all-true CC test): p is T either way, so a < b does not determine p. With D = false and m >= n*o = true, a < b determines p (rows 3 and 7).

**Remember:** In the all-true CC test only m >= n*o decides p. A clause is tested only when it is active.

#### A clause determines p when flipping it flips p

*Label: Active clauses · Chapter 11, slide 13 of 39 · teaching slide · id `ch11:determination`*

To make "deciding factor" precise, focus on one clause at a time. The clause in focus is the **major clause**, c_i; every other clause of the predicate is a **minor clause**, c_j with j ≠ i. Each clause takes its turn as the major clause.

**Determination:** Given a major clause c_i in predicate p, c_i determines p if the minor clauses c_j have values so that changing the truth value of c_i changes the truth value of p.

For p = A ∨ B: if B is true, p is always true, so A determines p only when B is false (and B only when A is false). For p = A ∧ B: if B is false, p is always false, so A determines p only when B is true. On the right, p = a ∨ (b ∧ c) with major clause a: with b false and c true, flipping a flips p. Make b and c both true and a stops mattering.

Determination does not ask the major clause to equal p. In p = ¬a, clause a determines p in every test, yet the two always differ.

**Interactive model (described, since it runs only in the app):** Flip figure on a ∨ (b ∧ c), major a, opening with b = false, c = true (rows 3 and 7): a determines p. a determines p whenever b ∧ c is false (p_a = ¬b ∨ ¬c).

**Remember:** c_i determines p when the minor clauses are set so that flipping c_i flips p.

#### Active clause coverage: each clause true and false while it determines p

*Label: Active clauses · Chapter 11, slide 14 of 39 · teaching slide · id `ch11:acc`*

**Active Clause Coverage (ACC):** For each p in P and each major clause c_i in C_p, choose minor clauses c_j, j ≠ i, so that c_i determines p. TR has two requirements for each c_i: c_i evaluates to true and c_i evaluates to false.

Read the quantifiers. **Each** clause takes a turn as the major clause, and **each** gets two requirements, both with the clause active. For p = a ∨ b, a determines p exactly when b is false, so clause a needs (a = true, b = false) and (a = false, b = false). Clause b needs (a = false, b = true) and (a = false, b = false). That is four requirements, but two are the same test, so three distinct tests satisfy ACC (right).

Such overlap is common: a predicate with n clauses needs at least n tests and at most 2n. ACC is close to how early papers described MCDC (modified condition decision coverage), a technique long used in aviation. It also hides an ambiguity that confused testers for years.

**On the board:**

| Major clause | a | b |
|---|---|---|
| c_i = a | **T** | f |
|   | **F** | f |
| c_i = b | f | **T** |
|   | f | **F** |

Major clause values in bold capitals, minor clause values in lower case. The rows (F, f) and (f, F) are the same test, a = false, b = false, so three tests satisfy ACC: TF, FT and FF.

**Remember:** ACC: for each clause, one test with it true and one with it false, both with it determining p.

#### Must the minor clauses keep their values?

*Label: Active clauses · Chapter 11, slide 15 of 39 · teaching slide · id `ch11:ambiguity`*

ACC says to choose minor values so that the major clause determines p, once with it true and once with it false. It does not say whether the minor clauses must be the **same** in those two tests.

Take p = a ∨ (b ∧ c) with major clause a. The test a = true, b = false, c = true is row 3 of the truth table, and a determines p there because b ∧ c is false. The test a = false, b = false, c = false is row 8, and a determines p there too. p is true in the first and false in the second. But c changed between them. Is this pair allowed?

The comparator on the right runs the four checks that matter for any pair: does the major clause differ, does it determine p in both rows, does p differ, are the minor clauses equal. This pair passes the first three and fails the last. Thinking the question through gives three separate answers, and each becomes a criterion: the minor clauses do not need to be the same; they must force the predicate to be both true and false; they must be the same.

**Interactive model (described, since it runs only in the app):** Comparator on a ∨ (b ∧ c), major a, rows 3 (TFT) and 8 (FFF): major differs, a determines p in both, p differs (T, F), minor c differs. So GACC and CACC, not RACC.

**Remember:** The ambiguity: may the minor clauses change between the two tests of a clause? Three answers, three criteria.

#### Quick check: Determination

*Label: Check · Determination · Chapter 11, slide 16 of 39 · quick check · id `ch11:check-determines`*

**Question:** p = a ∧ (b ∨ c). In which test does clause b determine p?

- **A.** a = T, b = T, c = T
- **B.** a = F, b = T, c = F
- **C.** a = T, b = F, c = T
- **D.** a = T, b = T, c = F  (correct)

**Answer:** D. a = T, b = T, c = F

**Why:** With a = T and c = F, p has the value of b: b = T gives p = T, b = F gives p = F. Flipping b flips p.

**Why not the others:**
- A: c = T holds b ∨ c up, so b does not matter.
- B: a = F forces p = F.
- C: c = T holds b ∨ c up, so b does not matter.

**Hint:** Flip b in each option and see whether p changes.

#### Practice from the book

*Label: Practice · Active clauses · Chapter 11, slide 17 of 39 · practice launcher · id `ch11:practice-s3`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W11-N5, W11-N6, W11-N17.

### 11.4 GACC, CACC and RACC

#### GACC: the minor clauses may change

*Label: GACC, CACC and RACC · Chapter 11, slide 18 of 39 · teaching slide · id `ch11:gacc`*

**General Active Clause Coverage (GACC):** For each p in P and each major clause c_i in C_p, choose minor clauses c_j, j ≠ i, so that c_i determines p. TR has two requirements for each c_i: c_i evaluates to true and c_i evaluates to false. The values chosen for the minor clauses c_j do not need to be the same when c_i is true as when c_i is false.

The pair of rows 3 and 8 for a ∨ (b ∧ c) is fine under GACC. But the freedom has a cost: **GACC does not subsume predicate coverage**. In p = a ↔ b, clause a determines p whatever b is, so a may be served by TT and FF. So may b. Those two tests meet every GACC requirement, yet p is true in both (right).

**Interactive model (described, since it runs only in the app):** Comparator on a ↔ b, major a, rows 1 (TT) and 4 (FF): a determines p in both (p_a = true) but p is T in both, so GACC only. {TT, FF} meets GACC for a and b without PC.

**Remember:** GACC: minor clauses may differ. On a ↔ b, {TT, FF} meets GACC but p is never false.

#### CACC: the predicate must come out true once and false once

*Label: GACC, CACC and RACC · Chapter 11, slide 19 of 39 · teaching slide · id `ch11:cacc`*

**Correlated Active Clause Coverage (CACC):** For each p in P and each major clause c_i in C_p, choose minor clauses c_j, j ≠ i, so that c_i determines p. TR has two requirements for each c_i: c_i evaluates to true and c_i evaluates to false. The values chosen for the minor clauses c_j must cause p to be true for one value of the major clause c_i and false for the other, that is, p(c_i = true) ≠ p(c_i = false).

The minor clauses may still change, but p must differ, so **CACC subsumes PC**. For a ↔ b: TT and FT for a, TT and TF for b, giving {TT, TF, FT}.

For the slides' a ∧ (b ∨ c) (right), a determines p when b ∨ c is true: rows 1, 2, 3 (p = T) and 5, 6, 7 (p = F). All **nine** cross pairs satisfy CACC for a.

**Interactive model (described, since it runs only in the app):** Truth table of a ∧ (b ∨ c) with major a: p_a = b ∨ c, rows 1, 2, 3, 5, 6, 7. CACC pairs for a: {1, 2, 3} × {5, 6, 7}, nine pairs. p_b = a ∧ ¬c (rows 2, 4); p_c = a ∧ ¬b (rows 3, 4).

**Remember:** CACC: p must differ between the two tests. a ∧ (b ∨ c), clause a: rows 1, 2, 3 against 5, 6, 7, nine pairs.

#### RACC: only the major clause may change

*Label: GACC, CACC and RACC · Chapter 11, slide 20 of 39 · teaching slide · id `ch11:racc`*

**Restricted Active Clause Coverage (RACC):** For each p in P and each major clause c_i in C_p, choose minor clauses c_j, j ≠ i, so that c_i determines p. TR has two requirements for each c_i: c_i evaluates to true and c_i evaluates to false. The values chosen for the minor clauses c_j must be the same when c_i is true as when c_i is false, that is, c_j(c_i = true) = c_j(c_i = false) for all c_j.

A common reading among aviation developers: the two tests differ in the major clause only. For a ∧ (b ∨ c), clause a, just (1, 5), (2, 6) and (3, 7) qualify: **three** of the nine CACC pairs. The definition does not demand that p change, and need not: with the minors fixed, flipping an active a flips p anyway, so RACC subsumes PC too. Yet there is no logical reason for the restriction, and it often makes requirements infeasible.

**Interactive model (described, since it runs only in the app):** Comparator on a ∧ (b ∨ c), major a, rows 2 and 6: all four checks hold, GACC, CACC and RACC. Rows 2 and 7 differ in minors: CACC, not RACC. RACC pairs for a: (1, 5), (2, 6), (3, 7).

**Remember:** RACC: minor clauses identical. a ∧ (b ∨ c), clause a: (1, 5), (2, 6), (3, 7).

#### Every pair at once: what each criterion keeps

*Label: GACC, CACC and RACC · Chapter 11, slide 21 of 39 · teaching slide · id `ch11:pair-matrix`*

The matrix on the right lists every candidate pair for one major clause: rows where a is true down the side, rows where a is false across the top. Hatched rows and columns are where a does not determine p, so no active clause criterion can use them. Switch between GACC, CACC and RACC and watch which cells stay.

For the slides' a ∧ (b ∨ c), GACC and CACC keep the same nine cells, because whenever a determines p in both rows here, p already differs. RACC keeps three, the matching rows.

The second predicate, a ↔ (b ∧ c), is our own example, chosen because it pulls the three apart. Clause a determines p in every row, so GACC keeps all 4 × 4 = 16 cells. CACC drops the six cells where p is the same in both rows, such as rows 1 and 6 (p is true in both), leaving 10. RACC keeps the four matching pairs. Each criterion keeps a subset of the cells of the one before it.

**Interactive model (described, since it runs only in the app):** Pair matrix, major a. a ∧ (b ∨ c): GACC 9, CACC 9, RACC 3. a ↔ (b ∧ c) (our own example): GACC 16, CACC 10 (drops (1,6), (1,7), (1,8), (2,5), (3,5), (4,5)), RACC 4 ((1,5), (2,6), (3,7), (4,8)).

**Remember:** Clause a: a ∧ (b ∨ c) has 9, 9, 3 pairs; a ↔ (b ∧ c) has 16, 10, 4.

#### When RACC is infeasible but CACC is not

*Label: GACC, CACC and RACC · Chapter 11, slide 22 of 39 · teaching slide · id `ch11:valve`*

CACC and RACC part ways in practice when clauses depend on each other, as program variables often do. Picture a system with a valve and several modes, two of them Operational and Standby, under two constraints: the valve must be open in Operational and closed in every other mode, and the system cannot be in Operational and Standby at once.

Let a = "the valve is closed", b = "the status is Operational" and c = "the status is Standby". An action is allowed when p = a ∧ (b ∨ c), the slides' predicate again. The constraints become ¬a ↔ b and ¬(b ∧ c). The first strikes the rows where a and b are equal (1, 2, 7, 8), the second the rows where b and c are both true (1, 5). Only rows 3, 4 and 6 can happen.

CACC for a needs one row from 1, 2, 3 and one from 5, 6, 7: the pair (3, 6) survives. RACC needs (1, 5), (2, 6) or (3, 7), and each contains a struck row. **RACC is infeasible for a; CACC is not.**

**Interactive model (described, since it runs only in the app):** Valve example: a ∧ (b ∨ c) with constraints ¬a ↔ b and ¬(b ∧ c); rows 1, 2, 5, 7, 8 infeasible, rows 3, 4, 6 feasible. CACC for a: (3, 6). RACC for a: infeasible.

**Remember:** Valve: only rows 3, 4, 6 are possible; CACC for a uses (3, 6), RACC for a is infeasible.

#### Quick check: GACC, CACC, RACC

*Label: Check · GACC, CACC, RACC · Chapter 11, slide 23 of 39 · quick check · id `ch11:check-flavors`*

**Question:** p = a ∧ (b ∨ c), major clause a. Rows 1 (a = T, b = T, c = T) and 7 (a = F, b = F, c = T). Which criteria does the pair (1, 7) satisfy for a?

- **A.** GACC, CACC and RACC
- **B.** GACC and CACC, but not RACC  (correct)
- **C.** GACC only
- **D.** None: a does not determine p in row 7

**Answer:** B. GACC and CACC, but not RACC

**Why:** a differs, and a determines p in both rows (b ∨ c is true in each), so GACC holds. p is T in row 1 and F in row 7, so CACC holds. b changes from T to F, so the minor clauses differ: not RACC.

**Why not the others:**
- A: b differs between the rows, so not RACC.
- C: p does differ (T, then F), so CACC holds too.
- D: c = T keeps b ∨ c true, so a determines p in row 7.

**Hint:** Run the comparator's four checks: major differs, determines in both, p differs, minors equal.

#### Practice from the book

*Label: Practice · GACC, CACC and RACC · Chapter 11, slide 24 of 39 · practice launcher · id `ch11:practice-s4`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W11-N7, W11-N8, W11-N9, W11-N10.

### 11.5 Infeasibility and subsumption

#### Some requirements cannot be met at all

*Label: Infeasibility and subsumption · Chapter 11, slide 25 of 39 · teaching slide · id `ch11:infeasible`*

A test requirement is **infeasible** when no input can satisfy it. Logic makes this common, because clauses are related: the value of one can force another. In (a > b ∧ b > c) ∨ c > a, all three clauses true would need a > b > c > a, so row 1 is impossible. In `while (i < n && a[i] != 0)`, short-circuit evaluation never reaches a[i] != 0 once i < n is false.

As with graph criteria, recognise infeasible requirements and set them aside, though recognising them is hard and in general undecidable: testing is engineering, not exact science. Better still, fall back to the subsumed criterion: if RACC is infeasible for a clause but CACC is not, use the CACC pair, as best-effort touring does for graphs.

**Interactive model (described, since it runs only in the app):** Truth table of ((a > b) ∧ (b > c)) ∨ (c > a) with row 1 infeasible (a > b > c > a). p_{a>b} = (b > c) ∧ ¬(c > a): pair (2, 6); p_{b>c} = (a > b) ∧ ¬(c > a): pair (2, 4); p_{c>a} = ¬(a > b) ∨ ¬(b > c).

**Remember:** Infeasible: no input meets it (a > b > c > a). Recognise and set aside, or fall back to the subsumed criterion.

#### How the logic criteria subsume one another

*Label: Infeasibility and subsumption · Chapter 11, slide 26 of 39 · teaching slide · id `ch11:subsumption`*

The graph on the right shows how the criteria relate. An arrow from one criterion to another means the first subsumes the second: every test set that satisfies the first also satisfies the second. CACC is lit at first, with everything it subsumes; click any other criterion to light its own.

Read it from the top. CoC subsumes everything, since it runs every row. RACC subsumes CACC, because a pair of matching rows is a CACC pair, and CACC subsumes GACC, because a CACC pair is a GACC pair with one condition more. GACC subsumes clause coverage, since each clause is made true and false. Only CACC, and so everything above it, reaches predicate coverage: a ↔ b showed GACC without PC. There is no arrow between CC and PC, because a ∨ b showed each without the other.

The graph assumes infeasible requirements are handled best effort, and ignored where nothing feasible is left.

**Interactive model (described, since it runs only in the app):** Subsumption graph: CoC → RACC → CACC → GACC → CC, and CACC → PC. Clicking a box lights everything it subsumes (CACC: GACC, CC, PC). GACC does not subsume PC; CC and PC do not subsume each other.

**Remember:** CoC → RACC → CACC → GACC → CC, and CACC → PC. GACC does not subsume PC; CC and PC are unrelated.

#### Quick check: Subsumption

*Label: Check · Subsumption · Chapter 11, slide 27 of 39 · quick check · id `ch11:check-subsume`*

**Question:** Which statement is true?

- **A.** Every test set that satisfies GACC also satisfies PC
- **B.** Every test set that satisfies CACC also satisfies CC  (correct)
- **C.** Every test set that satisfies CC also satisfies PC
- **D.** Every test set that satisfies RACC also satisfies CoC

**Answer:** B. Every test set that satisfies CACC also satisfies CC

**Why:** CACC subsumes GACC, and GACC subsumes CC: each clause is made true and false in its pair. So a CACC test set always satisfies CC.

**Why not the others:**
- A: GACC does not subsume PC (a ↔ b).
- C: CC does not subsume PC (a ∨ b, rows 2 and 3).
- D: The arrow runs from CoC to RACC, not the other way.

**Hint:** Follow the arrows down from the criterion named first.

#### Practice from the book

*Label: Practice · Infeasibility and subsumption · Chapter 11, slide 28 of 39 · practice launcher · id `ch11:practice-s5`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W11-N11, W11-N12.

### 11.6 Determination by XOR

#### Turning determination into a formula

*Label: Determination by XOR · Chapter 11, slide 29 of 39 · teaching slide · id `ch11:pc-formula`*

Larger predicates need a method. Determination demands that c = true and c = false give two different values of p.

Write p_(c=true) for the predicate p with every occurrence of c replaced by true, and p_(c=false) for p with every occurrence replaced by false. Both depend on the minor clauses only. Connect them with **exclusive or** (xor, ⊕), true when one side is true but not both, that is, exactly when the sides differ:

p_c = p_(c=true) ⊕ p_(c=false)

Simplified, p_c describes exactly the minor values for which c determines p: where it is true, flipping c flips p. The method assumes c appears only once in p.

**Interactive model (described, since it runs only in the app):** Static reference: xor truth table and the identities false ⊕ x = x, true ⊕ x = ¬x, x ⊕ x = false, x ⊕ ¬x = true, x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y), plus and/or identities and De Morgan.

**Remember:** p_c = p_(c=true) ⊕ p_(c=false): true exactly for the minor values where c determines p.

#### First derivations: or, and, and an equivalence

*Label: Determination by XOR · Chapter 11, slide 30 of 39 · teaching slide · id `ch11:xor-examples`*

Every derivation makes the same three moves. Write the two copies of p, with the clause replaced by true and by false. Simplify each copy with the identities for true and false. Then simplify the exclusive or. Choose an example on the right and step through it.

For p = a ∨ b the result is p_a = ¬b: a determines p exactly when b is false, the rule for A ∨ B in words. By symmetry p_b = ¬a. For p = a ∧ b, p_a = b and p_b = a. For p = a ∨ (b ∧ c), p_a = ¬b ∨ ¬c after De Morgan: a determines p when b or c (or both) is false.

The last example, p = a ↔ b, ends in the constant true: a determines p for every value of b. That is why GACC could serve clause a with TT and FF, both of which make p true.

**Interactive model (described, since it runs only in the app):** XOR stepper with a select of examples: a ∨ b gives p_a = ¬b; a ∧ b gives p_a = b; a ∨ (b ∧ c) gives p_a = ¬b ∨ ¬c; a ↔ b gives p_a = true.

**Remember:** a ∨ b: p_a = ¬b. a ∧ b: p_a = b. a ∨ (b ∧ c): p_a = ¬b ∨ ¬c. a ↔ b: p_a = true.

#### A more subtle example: a clause that never matters

*Label: Determination by XOR · Chapter 11, slide 31 of 39 · teaching slide · id `ch11:xor-subtle`*

The predicate p = (a ∧ b) ∨ (a ∧ ¬b) seems to use two clauses. Compute p_a: replacing a by true leaves b ∨ ¬b, which is true, and replacing a by false leaves false. So p_a = true ⊕ false = true: a determines p in every test.

Now p_b (shown on the right): both copies simplify to a, and a ⊕ a = false. Clause b **never** determines p. Whatever the other values, flipping b leaves p alone: b is irrelevant, and the predicate is really just p = a.

When p_c is the constant false, every active clause requirement for c is infeasible. That is more than a curiosity. A clause that cannot affect its predicate is redundant, and a redundant clause is a strong signal that something is wrong with the predicate; perhaps a different clause was meant. The XOR method exposes it in four lines.

**Interactive model (described, since it runs only in the app):** XOR stepper on (a ∧ b) ∨ (a ∧ ¬b): p_b = a ⊕ a = false (b never determines p, redundant); p_a = true ⊕ false = true.

**Remember:** (a ∧ b) ∨ (a ∧ ¬b): p_a = true, p_b = false. p_c = false means c is redundant and ACC is infeasible for it.

#### An extra subtle example: a ∧ (b ∨ c)

*Label: Determination by XOR · Chapter 11, slide 32 of 39 · teaching slide · id `ch11:xor-extra`*

For p = a ∧ (b ∨ c), p_a comes quickly: the copies are b ∨ c and false, so p_a = b ∨ c. The answer is not one assignment but three (both true, only b, only c), and that freedom is exactly where CACC and RACC part ways: CACC may pick one for a = true and another for a = false, RACC must pick the same.

p_b needs one more tool. The copies simplify to a and a ∧ c, leaving a ⊕ (a ∧ c), where no identity for true or false applies. Expand the exclusive or with x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y). De Morgan turns ¬(a ∧ c) into ¬a ∨ ¬c, and the right half, ¬a ∧ a ∧ c, is false. What is left, a ∧ (¬a ∨ ¬c), reduces to a ∧ ¬c. If that last move is not obvious, check it with the four-row truth table of a ⊕ (a ∧ c).

Try the same steps for c: they give p_c = a ∧ ¬b.

**Interactive model (described, since it runs only in the app):** XOR stepper on a ∧ (b ∨ c): p_b = a ⊕ (a ∧ c), expanded with x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y), = a ∧ (¬a ∨ ¬c) = a ∧ ¬c. p_a = b ∨ c. p_c = a ∧ ¬b.

**Remember:** a ∧ (b ∨ c): p_a = b ∨ c, p_b = a ∧ ¬c, p_c = a ∧ ¬b.

#### Quick check: Determination by XOR

*Label: Check · Determination by XOR · Chapter 11, slide 33 of 39 · quick check · id `ch11:check-pc`*

**Question:** p = a ∨ (b ∧ c). Which expression is p_b?

- **A.** c
- **B.** ¬a ∨ c
- **C.** a ∧ c
- **D.** ¬a ∧ c  (correct)

**Answer:** D. ¬a ∧ c

**Why:** p_(b=true) = a ∨ c and p_(b=false) = a. (a ∨ c) ⊕ a expands to ((a ∨ c) ∧ ¬a) ∨ (¬(a ∨ c) ∧ a); the right half is false and the left reduces to ¬a ∧ c. So b decides p when a is false and c is true.

**Why not the others:**
- A: a true settles the or, so a must be false too.
- B: Both conditions are needed at once: ∧, not ∨.
- C: a must be false, not true.

**Hint:** Replace b by true and by false, simplify each copy, then simplify their ⊕.

#### Practice from the book

*Label: Practice · Determination by XOR · Chapter 11, slide 34 of 39 · practice launcher · id `ch11:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W11-N13, W11-N14, W11-N15.

### 11.7 Row pairs

#### The tabular shortcut: read determination off the truth table

*Label: Row pairs · Chapter 11, slide 35 of 39 · teaching slide · id `ch11:tabular`*

The XOR method works for every predicate, but the truth table offers a shortcut. Write the complete table with a column for p. For a major clause, pair the rows whose minor clauses are identical and whose major clause differs. If p differs between the two rows, the major clause determines p in both.

For a ∧ (b ∨ c) and clause a, the pairs are (1, 5), (2, 6), (3, 7) and (4, 8). p differs in the first three and not in the last, where b and c are both false. So a determines p in rows 1, 2, 3, 5, 6 and 7, matching p_a = b ∨ c. For b, of (1, 3), (2, 4), (5, 7) and (6, 8) only (2, 4) changes p; for c only (3, 4). Choose each clause on the right to see its p_c column, marked T where the clause determines p.

Some printings name rows 2 and 6 twice in this walk-through; the pair with b false and c true is rows 3 and 7.

**Interactive model (described, since it runs only in the app):** Tabular shortcut on a ∧ (b ∨ c): p_a column T in rows 1, 2, 3, 5, 6, 7; p_b in 2, 4; p_c in 3, 4.

**Remember:** Pair rows with equal minor clauses and a different major clause; where p differs, the major clause determines p.

#### The whole written procedure, done once

*Label: Row pairs · Chapter 11, slide 36 of 39 · teaching slide · id `ch11:whole-procedure`*

A typical written question gives a predicate and asks, in order, for the clauses, p_c for each clause, the truth table with p_c columns, and the GACC, CACC and RACC pairs for each clause. Here is the full answer for p = a ∧ (b ∨ c), step by step on the right. The method:

1. List the clauses: the pieces with no logical operator inside.
2. For each clause c, write p_(c=true) ⊕ p_(c=false) and simplify.
3. Write the truth table, row 1 all true, with a p_c column per clause, T where p_c is true.
4. GACC for c: pair every row with c true and p_c T with every row with c false and p_c T.
5. CACC: keep the GACC pairs where p differs. RACC: keep the pairs whose minor clauses are identical.

Pairs are written as row numbers, the row with the major clause true first. An empty list means the requirement is infeasible.

**Interactive model (described, since it runs only in the app):** Whole procedure on a ∧ (b ∨ c): clauses a, b, c; p_a = b ∨ c, p_b = a ∧ ¬c, p_c = a ∧ ¬b; GACC a {1,2,3} × {5,6,7}, b (2,4), c (3,4); CACC the same; RACC a (1,5), (2,6), (3,7), b (2,4), c (3,4).

**Remember:** Clauses, p_c, truth table with p_c columns, GACC (cross product), CACC (p differs), RACC (minors equal).

#### Quick check: Row pairs

*Label: Check · Row pairs · Chapter 11, slide 37 of 39 · quick check · id `ch11:check-pairs`*

**Question:** p = a ∧ (b ∨ c), major clause b. Which pairs of rows satisfy CACC?

- **A.** (2, 4) only  (correct)
- **B.** (1, 3), (2, 4), (5, 7) and (6, 8)
- **C.** (2, 4) and (6, 8)
- **D.** (1, 3) and (2, 4)

**Answer:** A. (2, 4) only

**Why:** p_b = a ∧ ¬c, true only in rows 2 (TTF) and 4 (TFF). Row 2 has b true, row 4 has b false, and p goes from T to F: one pair, (2, 4).

**Why not the others:**
- B: Only (2, 4) changes p.
- C: a = F in rows 6 and 8, so p is F in both.
- D: c = T in rows 1 and 3, so p is T in both.

**Hint:** Find the rows where p_b = a ∧ ¬c is true.

#### Practice from the book

*Label: Practice · Row pairs · Chapter 11, slide 38 of 39 · practice launcher · id `ch11:practice-s7`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W11-N16.

#### Finish

*Chapter 11, slide 39 of 39 · finish slide · id `ch11:finish`*

## Practice: book questions

The textbook practice questions as the app asks them (often converted to a choice, fill-in or ordering form), with the answer and explanation. The book wording is given when the question was converted.

### Chapter 1: Revision: from test design to data flow, book questions

*Written problem sets for these exercises (drawing graphs, listing every path) come later.*

#### 1.1 Why we test (book questions)

##### R1-N1

*mcq · Generated: validation or verification*

**Question:** Users need the lights in front of a projector screen to be controlled on their own. The written specification never says so, and the installed lights cannot be controlled on their own. Which statement is right?

- **A.** It fails verification and passes validation, since the installation breaks a need
- **B.** It fails both, since the users are unhappy with the result
- **C.** It passes verification and fails validation, since the spec itself is wrong  (correct)
- **D.** It passes both, since nothing written down was broken

**Answer:** C. It passes verification and fails validation, since the spec itself is wrong

**Explanation:** Verification: is the product built right, that is, does it conform to its spec? Yes. Validation: is it the right product for the users? No. Validation exposes flaws in specifications.

**Why not the others:**
- A: The spec was met, so verification passes.
- B: Verification passes because the spec was met.
- D: Validation fails: the users' need is not met.

*Source: deck 1 V&V; book 1.2 light switch*

##### R1-N2

*order · Generated: ordering*

**Question:** Put Beizer's levels of testing thinking in order, from level 1 (worst) to level 5 (best).

**Correct order:**
1. There is no difference between testing and debugging
2. The purpose of testing is to show correctness
3. The purpose of testing is to show that the software does not work
4. The purpose of testing is to reduce the risk of using the software
5. Testing is a mental discipline that helps all IT professionals develop higher quality software

**Explanation:** 1 testing = debugging; 2 show correctness; 3 show it does not work; 4 reduce risk; 5 a mental discipline for quality.

*Source: deck 1 Beizer levels*

##### R1-N3

*fill · key question (The V model pairs are a definition-level MCQ.) · Generated: match the level*

**Question:** In the V model, which test level checks the product of each development activity?

**Parts and answers:**
- Requirements analysis: **Acceptance test  (choices: System test, Acceptance test, Integration test)**
- Architectural design: **System test  (choices: Module test, Acceptance test, System test)**
- Subsystem design: **Integration test  (choices: Integration test, Unit test, System test)**
- Detailed design: **Module test  (choices: Unit test, Module test, Integration test)**

**Explanation:** Requirements: acceptance. Architectural design: system. Subsystem design: integration. Detailed design: module. Implementation: unit.

*Source: deck 1 s06 V model; book 2.3*

#### 1.2 Faults and RIPR (book questions)

##### R1-N4

*tf · Generated: true or false*

**Question:** True or false?

**True or false:**
1. A fault can sit in a program that never fails on any test you run. **True.** A test must reach the fault, infect the state, propagate and reveal; many inputs stop earlier.
2. An error state that does not reach the output is still an error. **True.** An error is an incorrect internal state, whether or not it propagates.
3. Testing is the process of finding the fault once a failure is seen. **False.** That is debugging. Testing evaluates software by observing its execution.
4. A large enough test set can show that a program has no failures. **False.** Testing shows only the presence of failures, never their absence; finding all failures is undecidable.

*Source: deck 1 s14 to s17; book 1.1, 2.1*

##### R1-B1

*mcq · key question (The four faulty methods are the standard RIPR exercise.) · Book exercise as multiple choice*

**Question:** `findLast` should return the last index of y in x, or -1.

```
public int findLast (int[] x, int y)
{
  for (int i=x.length-1; i > 0; i--)
  {
    if (x[i] == y)
    {
      return i;
    }
  }
  return -1;
}
```

The fault is `i > 0` (it should be `i >= 0`). Which test reaches an error state but no failure?

- **A.** x = [2, 3, 5], y = 2
- **B.** x = [2, 3, 5], y = 7  (correct)
- **C.** x = [2, 3, 5], y = 5
- **D.** x = null, y = 2

**Answer:** B. x = [2, 3, 5], y = 7

**Explanation:** With y = 7 the loop runs down to i = 0 and stops without checking x[0], where the correct loop would check it: an error state (the program counter is wrong). x[0] is 2, not 7, so both versions return -1: no failure.

**Why not the others:**
- A: It returns -1 instead of 0: a failure.
- C: It returns 2 before i reaches 0: no error.
- D: The fault is never reached.

*Source: Ch 1 Ex 5 (findLast), parts c and d; instructor-only solution, worked out here*

##### R1-B2

*mcq · Book exercise as multiple choice*

**Question:** `countPositive` counts the positive elements of x, but its test is `if (x[i] >= 0) count++;`. Which input executes the fault and gives an error state but no failure?

- **A.** x = [-4, 2, 0, 2], which holds a zero
- **B.** x = [1, 2, 3], all positive
- **C.** x = [ ], an empty array
- **D.** None: every error here fails  (correct)

**Answer:** D. None: every error here fails

**Explanation:** The only wrong state is a count that went up for a 0. count is only ever increased and is returned, so once it is wrong the output is wrong: every error propagates.

**Why not the others:**
- A: It fails: 3 instead of 2.
- B: No error state: no zeros.
- C: The fault never executes.

*Source: Ch 1 Ex 5 (countPositive), part d; instructor-only solution, worked out here*

##### R1-B3

*mcq · Book exercise as multiple choice*

**Question:** `oddOrPos` counts the values of x that are odd or positive. Its test is `if (x[i]%2 == 1 || x[i] > 0)`, which misses negative odd numbers (for them x[i]%2 is -1). Which test does not execute the fault?

- **A.** x = [1, 2, 3]
- **B.** x = [-3, -2, 0, 1, 4]
- **C.** x = [ ]  (correct)
- **D.** x = [-2, 4]

**Answer:** C. x = [ ]

**Explanation:** With an empty array the loop body never runs, so the faulty if is never evaluated (null also works). Every non-empty array executes it.

**Why not the others:**
- A: The condition runs for each element.
- B: The condition runs, and the result is wrong.
- D: The condition runs for both elements.

*Source: Ch 1 Ex 5 (oddOrPos), part b; authors' solution*

##### R1-B4

*tf · Book exercise as true or false*

**Question:** `lastZero` should return the last index of 0 in x, but its loop runs `for (int i = 0; i < x.length; i++)` and returns the first 0 it finds. Take the repair that counts down from the end. True or false?

**True or false:**
1. x = [0, 1, 0] gives a failure: the method returns 0 instead of 2. **True.** It returns the first zero, at index 0.
2. x = [1, 0, 3] runs into an error state yet returns the right answer. **True.** i starts at 0 instead of x.length - 1, an error state, but the only zero is at 1, so 1 is returned either way.
3. Some non-null input never executes the fault. **False.** Every input starts the loop, so every input executes the faulty for statement.

*Source: Ch 1 Ex 5 (lastZero), parts a to d; authors' solution, version v1*

#### 1.3 Test cases and MDTD (book questions)

##### R1-N5

*fill · key question (Test case parts and their RIPR roles are core definitions.) · Generated: match the part*

**Question:** Which part of a test case does each job?

**Parts and answers:**
- Puts the software into the right state to receive the test inputs: **Prefix values  (choices: Postfix values, Prefix values, Exit values)**
- Needed to see the results of the test case values: **Verification values  (choices: Verification values, Expected results, Prefix values)**
- Used by the test oracle to decide pass or fail: **Expected results  (choices: Test case values, Verification values, Expected results)**
- Serves propagation in the RIPR model: **Postfix values  (choices: Prefix values, Postfix values, Test case values)**

**Explanation:** Prefix: reach. Test case values: infect. Postfix (verification and exit values): propagate. Expected results: reveal.

*Source: deck 1 s27 to s29; book 3.2*

##### R1-N6

*mcq · Generated: name the task*

**Question:** A tester takes input values already chosen to satisfy edge coverage and writes them into JUnit scripts that run unattended. Which MDTD task is this?

- **A.** Test design, because the values come from a criterion
- **B.** Test execution, because the scripts will run the tests
- **C.** Test evaluation, because each script has an assertion
- **D.** Test automation: embedding test values into executable scripts  (correct)

**Answer:** D. Test automation: embedding test values into executable scripts

**Explanation:** Test automation is embedding test values into executable scripts. Design chooses the values; execution runs them; evaluation judges the results.

**Why not the others:**
- A: The values were already designed.
- B: Nothing runs yet.
- C: There are no results yet.

*Source: deck 1 s31 to s33; book 2.5*

#### 1.4 Criteria and subsumption (book questions)

##### R1-B5

*tf · Book exercise as true or false*

**Question:** Criterion C1 subsumes C2. Test set T1 satisfies C1 and test set T2 satisfies C2, on the same program P. True or false?

**True or false:**
1. T1 necessarily satisfies C2. **True.** That is the definition of subsumption.
2. T2 necessarily satisfies C1. **False.** Nothing makes the weaker criterion's tests meet the stronger criterion's requirements.
3. If T2 reveals a fault in P, T1 must reveal it too. **False.** Subsumption compares test requirements, not faults found; T1 may use different inputs that miss it.

*Source: Ch 5 Ex 1 a to c; authors' solution for a and b*

##### R1-N7

*mcq · Generated: coverage level*

**Question:** A flavor criterion gives one TR per flavor: six TRs. Tangerine beans are too rare to find, so a test set tastes the other five flavors. What is its coverage level?

- **A.** 100%, since every feasible requirement is met
- **B.** 5 out of 6, about 83%  (correct)
- **C.** 0%, since the criterion is not satisfied
- **D.** 6 out of 5, since one requirement is unmet

**Answer:** B. 5 out of 6, about 83%

**Explanation:** Coverage level = requirements satisfied / size of TR = 5/6.

**Why not the others:**
- A: Tangerine is still in TR.
- C: Five of six are met.
- D: The ratio is satisfied over total.

*Source: deck 1 s42; book 5.1 jelly beans*

##### R1-N8

*multi · Generated: select all (zero, one or more)*

**Question:** Which of these are among the four structures that test criteria are defined on? Select all that apply.

- **A.** Input domain characterizations  (correct)
- **B.** Graphs  (correct)
- **C.** Execution time profiles
- **D.** Logical expressions  (correct)
- **E.** Syntactic structures (grammars)  (correct)

**Answer:** A. Input domain characterizations, B. Graphs, D. Logical expressions, E. Syntactic structures (grammars)

**Explanation:** Input domains, graphs, logical expressions and syntactic structures.

*Source: deck 1 s41, deck 4 s03*

#### 1.5 Testability (book questions)

##### R1-N9

*fill · key question (The five factors and their examples are a definition list.) · Generated: match the factor*

**Question:** Which testability factor does each example improve?

**Parts and answers:**
- Meaningful error messages and metrics: **Observability  (choices: Controllability, Observability, Stability)**
- APIs for setup and teardown, mockable dependencies: **Controllability  (choices: Controllability, Understandability, Decomposability)**
- Modular design, separation of concerns: **Decomposability  (choices: Observability, Stability, Decomposability)**
- Consistent naming and documentation: **Understandability  (choices: Understandability, Observability, Controllability)**

**Explanation:** Observability: see inside. Controllability: set the state. Decomposability: isolate parts. Stability: few test-breaking changes. Understandability: testers understand the system.

*Source: deck 2 s06 to s10*

##### R1-N10

*mcq · Generated: design for testability*

**Question:** A `ReportService` creates its own database connection inside its constructor. Which change makes it easiest to test with a mock database?

- **A.** Add logging of every query so failures can be seen
- **B.** Pass the connection in through the constructor  (correct)
- **C.** Split the class into many fine-grained helper classes
- **D.** Expose the connection as a public field for tests

**Answer:** B. Pass the connection in through the constructor

**Explanation:** Dependency injection: pass dependencies in instead of hardcoding them, so a mock can be substituted.

**Why not the others:**
- A: Observability, not control.
- C: Still hardcoded.
- D: The real connection is still created.

*Source: deck 2 s11 to s16*

#### 1.6 Input space partitioning (book questions)

##### R1-B6

*multi · Book exercise as select all*

**Question:** Characteristics of a car: Where Made {North America, Europe, Asia}; Energy Source {gas, electric, hybrid}; Size {2-door, 4-door, hatch-back}. Which partitions break a rule? Select all that apply.

- **A.** Where Made: it is not complete  (correct)
- **B.** Energy Source: it is not disjoint
- **C.** Size: it is not disjoint  (correct)
- **D.** Size: it is not complete

**Answer:** A. Where Made: it is not complete, C. Size: it is not disjoint

**Explanation:** Where Made is incomplete (add other). Size overlaps (a hatch-back has 2 or 4 doors); split it into Side Doors {2, 4} and Hatch-back {yes, no}.

*Source: 6.1 Ex 2 (car characteristics); authors' solution*

##### R1-B7

*mcq · Book exercise as multiple choice*

**Question:** For `search (List list, Object element)`, the characteristic "Location of element in list" has blocks: element is first; element is last; element is in some other position. Which input shows that the blocks are not disjoint?

- **A.** list = [3, 1, 7], element = 1
- **B.** list = [1, 7, 5], element = 2
- **C.** list = [3], element = 3  (correct)
- **D.** list = null, element = 3

**Answer:** C. list = [3], element = 3

**Explanation:** In a one-element list the element is both first and last, so it sits in two blocks.

**Why not the others:**
- A: One block only.
- B: No block: incompleteness.
- D: No block: incompleteness.

*Source: 6.1 Ex 3 a (search, location of element); instructor-only, worked out here*

##### R1-B8

*fill · key question (Counting tests per criterion is the classic ISP question.) · Book exercise as fill in*

**Question:** Characteristics: Value 1 {< 0, 0, > 0}; Value 2 {< 0, 0, > 0}; Operation {+, −, ×, ÷}. How many tests does each criterion need?

**Parts and answers:**
- Each Choice: **4  (choices: 3, 4, 10)**
- Base Choice: **8  (choices: 8, 7, 12)**
- All Combinations: **36  (choices: 10, 24, 36)**
- Pair-Wise (at least): **12  (choices: 12, 9, 16)**

**Explanation:** EC: max = 4. BC: 1 + (3−1) + (3−1) + (4−1) = 8. ACoC: 3 × 3 × 4 = 36. PW: at least 4 × 3 = 12, and 12 tests do it.

*Source: 6.2 Ex 5 a to d (calculator); authors' solution*

##### R1-B9

*mcq · Book exercise as multiple choice*

**Question:** Each side of `triang` has four blocks (> 1, = 1, = 0, < 0). Side 1 gets two base choices (> 1 and = 1), the other sides one (> 1). How many tests does Multiple Base Choice give?

- **A.** 18 by the formula, 16 once two duplicates are removed  (correct)
- **B.** 10 by the formula: 1 + 3 + 3 + 3
- **C.** 16 by the formula, the same as Pair-Wise
- **D.** 64, the same as All Combinations

**Answer:** A. 18 by the formula, 16 once two duplicates are removed

**Explanation:** M + Σ M(B_i − m_i) = 2 + 2(4−2) + 2(4−1) + 2(4−1) = 18. (0, 2, 2) and (−1, 2, 2) come from both base tests, so 16 distinct tests remain: the formula is an upper bound.

**Why not the others:**
- B: That is BC with one base test.
- C: The formula gives 18.
- D: That is ACoC.

*Source: 6.2 Ex 1 to 3 (triang, Table 6.2 second categorization); authors' solution*

##### R1-B10

*multi · Book exercise as select all*

**Question:** For `intersection (Set s1, Set s2)`: Validity of s1 {s1 = null; s1 = {}; s1 has at least one element}. Relation between s1 and s2 {same set; s1 subset of s2; s2 subset of s1; no elements in common}. Which statements are true? Select all that apply.

- **A.** Validity of s1 is complete and disjoint  (correct)
- **B.** The relation partition is not complete: s1 = {1, 2}, s2 = {2, 3} fits no block  (correct)
- **C.** The relation partition is disjoint
- **D.** Base Choice on the two partitions as written gives 6 tests  (correct)

**Answer:** A. Validity of s1 is complete and disjoint, B. The relation partition is not complete: s1 = {1, 2}, s2 = {2, 3} fits no block, D. Base Choice on the two partitions as written gives 6 tests

**Explanation:** Validity is fine. Relation is incomplete (partial overlap) and not disjoint (equal sets are subsets too). BC: 1 + 2 + 3 = 6.

*Source: 6.2 Ex 4 a to e (intersection); instructor-only, worked out here*

##### R1-N11

*mcq · Generated: constraints*

**Question:** A Base Choice test combines "less than zero" for one side with "scalene" for the classification, which cannot happen together. What does the tester do?

- **A.** Drop the test, as every criterion does
- **B.** Keep it; infeasible tests still count
- **C.** Change one value to another non-base choice  (correct)
- **D.** Switch to All Combinations instead

**Answer:** C. Change one value to another non-base choice

**Explanation:** For BC and MBC, change a value to another non-base choice to find a feasible combination; for ACoC, PW and TW, drop the infeasible pairs.

**Why not the others:**
- A: Dropping is for AC, PW, TW.
- B: It cannot run.
- D: The constraint stays.

*Source: deck 3 s72; book 6.3*

##### R1-N12

*tf · Generated: true or false*

**Question:** Subsumption among the input space criteria. True or false?

**True or false:**
1. Pair-Wise subsumes Base Choice. **False.** Neither subsumes the other; both subsume Each Choice.
2. Multiple Base Choice subsumes Base Choice. **True.** MBC with one base choice per characteristic is BC.
3. t-Wise with t equal to the number of characteristics is All Combinations. **True.** Combining every group of Q characteristics is every combination.
4. Each Choice subsumes Pair-Wise. **False.** Reversed: Pair-Wise subsumes Each Choice.

*Source: deck 3 s71; book Figure 6.2*

#### 1.7 Graphs and paths (book questions)

##### R1-B11

*multi · Book exercise as select all*

**Question:** N = {1, 2, 3}, N_0 = {1}, N_f = {3}, E = {(1, 2), (1, 3), (2, 1), (2, 3), (3, 1)}. Which are test paths? Select all that apply.

- **A.** [1, 2, 3, 1]
- **B.** [1, 3, 1, 2, 3]  (correct)
- **C.** [1, 2, 3, 1, 2, 1, 3]  (correct)
- **D.** [2, 3, 1, 3]
- **E.** [1, 2, 3, 2, 3]

**Answer:** B. [1, 3, 1, 2, 3], C. [1, 2, 3, 1, 2, 1, 3]

**Explanation:** p2 and p3. p1 does not end at a final node, p4 does not start at an initial node, and p5 uses the missing edge (3, 2).

*Source: 7.2.2 Ex 7 a; authors' solution*

##### R1-B12

*mcq · Book exercise as multiple choice*

**Question:** A graph for adding two integers: node 1 goes to 2 when a < b, to 4 when a = b, and to 3 when a > b; node 2 goes to 4; node 4 goes to 3, the final node. Which input gives a test path that visits the edge (2, 4)?

- **A.** a = 1, b = 1
- **B.** a = 2, b = 1
- **C.** a = 0, b = 1  (correct)
- **D.** Any input, since every path reaches 4

**Answer:** C. a = 0, b = 1

**Explanation:** Only a < b leads to node 2, and from 2 the only edge is (2, 4): path [1, 2, 4, 3].

**Why not the others:**
- A: Path [1, 4, 3].
- B: Path [1, 3].
- D: Two of three branches avoid (2, 4).

*Source: 7.1 Ex 4 (Figure 7.5); authors' solution*

##### R1-N13

*mcq · Generated: definitions*

**Question:** Which statement about paths is correct?

- **A.** A single node is a path of length 1, since it holds one node
- **B.** In a SESE graph, N_0 and N_f each hold exactly one node  (correct)
- **C.** A test path must visit every node of the graph
- **D.** In deterministic software one test can execute several test paths

**Answer:** B. In a SESE graph, N_0 and N_f each hold exactly one node

**Explanation:** SESE: single entry, single exit, so N0 and Nf each have exactly one node.

**Why not the others:**
- A: Length is edges: 0.
- C: Not required.
- D: One test, one test path.

*Source: deck 4 s05 to s10*

#### 1.8 Structural coverage (book questions)

##### R1-B13

*mcq · Book exercise as multiple choice*

**Question:** N = {1, 2, 3, 4}, N_0 = {1}, N_f = {4}, E = {(1, 2), (2, 3), (3, 2), (2, 4)}. Which statement is correct?

- **A.** [1, 2, 3, 2, 4] alone meets edge-pair coverage
- **B.** Some test set meets node coverage without edge coverage
- **C.** [1, 2, 4] and [1, 2, 3, 2, 3, 2, 4] together meet edge-pair coverage  (correct)
- **D.** [1, 2, 4] alone meets edge coverage

**Answer:** C. [1, 2, 4] and [1, 2, 3, 2, 3, 2, 4] together meet edge-pair coverage

**Explanation:** Edge pairs: [1, 2, 3], [1, 2, 4], [2, 3, 2], [3, 2, 3], [3, 2, 4]. The two paths tour them all.

**Why not the others:**
- A: Misses [1, 2, 4] and [3, 2, 3].
- B: Visiting 3 forces both its edges.
- D: Misses node 3.

*Source: 7.2.2 Ex 4 b to d; authors' solution*

##### R1-B14

*multi · Book exercise as select all*

**Question:** N = {1, ..., 7}, N_0 = {1}, N_f = {7}, E = {(1,2), (1,7), (2,3), (2,4), (3,2), (4,5), (4,6), (5,6), (6,1)}. Test paths: p1 = [1, 2, 4, 5, 6, 1, 7], p2 = [1, 2, 3, 2, 4, 6, 1, 7], p3 = [1, 2, 3, 2, 4, 5, 6, 1, 7]. Which edge-pair requirements are NOT toured? Select all that apply.

- **A.** [3, 2, 3]  (correct)
- **B.** [2, 4, 6]
- **C.** [6, 1, 2]  (correct)
- **D.** [6, 1, 7]
- **E.** [4, 6, 1]

**Answer:** A. [3, 2, 3], C. [6, 1, 2]

**Explanation:** Of the 12 edge pairs, only [3, 2, 3] and [6, 1, 2] are missing: each needs a loop taken twice.

*Source: 7.2.2 Ex 5 b, c; instructor-only, worked out here (engine)*

##### R1-N14

*mcq · Generated: why the definition says it*

**Question:** Edge Coverage is defined as "each reachable path of length **up to** 1, inclusive" rather than "of length 1". Why?

- **A.** So a node with no edges is still covered  (correct)
- **B.** So loops run both zero times and once
- **C.** So infeasible edges can be dropped from TR
- **D.** So that every edge is toured twice

**Answer:** A. So a node with no edges is still covered

**Explanation:** Length 0 paths are the nodes. Including them makes EC require every node too, so EC subsumes NC even on a graph with an isolated node.

**Why not the others:**
- B: That is PPC's job.
- C: Unrelated.
- D: Unrelated.

*Source: deck 4 s14, s15; book 7.2.1*

#### 1.9 Prime paths and touring (book questions)

##### R1-B15

*mcq · Book exercise as multiple choice*

**Question:** Figure 7.2: N_0 = {1, 2, 3}, N_f = {8, 9, 10}, E = {(1,4), (1,5), (2,5), (3,6), (3,7), (4,8), (5,8), (5,9), (6,2), (6,10), (7,10), (9,6)}. How many prime paths does it have?

- **A.** 10, one per node
- **B.** 12, one per edge
- **C.** 14  (correct)
- **D.** 8, one per test path

**Answer:** C. 14

**Explanation:** 14: [1,4,8], [1,5,8], [1,5,9,6,2], [1,5,9,6,10], [2,5,9,6,2], [2,5,9,6,10], [3,6,2,5,8], [3,6,2,5,9], [3,6,10], [3,7,10], [5,9,6,2,5], [6,2,5,9,6], [9,6,2,5,8], [9,6,2,5,9].

**Why not the others:**
- A: Not per node.
- B: Not per edge.
- D: Not per test path.

*Source: 7.2.2 Ex 6 a (Figure 7.2); authors' solution*

##### R1-B16

*mcq · Book exercise as multiple choice*

**Question:** Same graph as the edge-pair question: E = {(1,2), (1,7), (2,3), (2,4), (3,2), (4,5), (4,6), (5,6), (6,1)}. Does the test path [1, 2, 3, 2, 4, 6, 1, 2, 4, 5, 6, 1, 7] tour the simple path [3, 2, 4, 5, 6]?

- **A.** Directly: all five nodes appear in it
- **B.** Only with a detour, since 4 goes to 6 first
- **C.** No: after 3, 2, 4 it goes to 6, so it never tours it
- **D.** With the sidetrip [4, 6, 1, 2, 4]  (correct)

**Answer:** D. With the sidetrip [4, 6, 1, 2, 4]

**Explanation:** It takes (3, 2) and (2, 4), leaves at 4 through 6, 1, 2 and returns to 4, then takes (4, 5) and (5, 6): every edge of q in order. The sidetrip is [4, 6, 1, 2, 4].

**Why not the others:**
- A: Not consecutive.
- B: Every edge appears, so sidetrip.
- C: It does tour it, with a sidetrip.

*Source: 7.2.2 Ex 5 d; instructor-only, worked out here (engine)*

##### R1-B17

*mcq · Book exercise as multiple choice*

**Question:** E = {(1, 2), (1, 3), (2, 1), (2, 3), (3, 1)}. How does p3 = [1, 2, 3, 1, 2, 1, 3] tour the prime path [3, 1, 3]?

- **A.** Directly
- **B.** With the sidetrip [1, 2, 1]  (correct)
- **C.** With a detour through 2
- **D.** It does not tour it

**Answer:** B. With the sidetrip [1, 2, 1]

**Explanation:** p3 takes (3, 1), leaves 1 for 2 and returns to 1, then takes (1, 3): the sidetrip is [1, 2, 1].

**Why not the others:**
- A: Not consecutive.
- C: No edge skipped.
- D: It tours it with a sidetrip.

*Source: 7.2.2 Ex 7 d; authors' solution*

##### R1-N15

*multi · key question (This graph is the worked prime path example.) · Generated: select all (zero, one or more)*

**Question:** Graph: N_0 = {0}, N_f = {6}, E = {(0,1), (0,2), (1,2), (2,3), (2,4), (3,6), (4,6), (4,5), (5,4)}. Which of these are prime paths? Select all that apply.

- **A.** [0, 2, 4, 5]  (correct)
- **B.** [2, 4, 5, 4]
- **C.** [5, 4, 5]  (correct)
- **D.** [1, 2, 4, 6]
- **E.** [0, 1, 2, 3, 6]  (correct)

**Answer:** A. [0, 2, 4, 5], C. [5, 4, 5], E. [0, 1, 2, 3, 6]

**Explanation:** The nine prime paths: [0,1,2,3,6], [0,1,2,4,5], [0,1,2,4,6], [0,2,3,6], [0,2,4,5], [0,2,4,6], [5,4,6], [4,5,4], [5,4,5].

*Source: deck 4 s24, s25*

##### R1-N16

*tf · Generated: true or false*

**Question:** True or false?

**True or false:**
1. PPC subsumes EC. **True.** Every path of length 0 and 1 lies inside some prime path.
2. PPC subsumes EPC on every graph. **False.** Not with a self-loop: [m, n, n], [n, n, n] and [n, n, o] are not simple, so no prime path contains them.
3. Best effort touring first satisfies TRs without sidetrips, then allows sidetrips for the rest. **True.** That is its definition.
4. Always allowing sidetrips makes a criterion stronger. **False.** It weakens the criterion; disallowing them creates more infeasible TRs.

*Source: deck 4 s21, s22, s28*

##### R1-B18

*mcq · Book exercise as multiple choice*

**Question:** Same graph and test paths p1, p2, p3 as the edge-pair question. Which set achieves node coverage but not edge coverage?

- **A.** {p1}
- **B.** {p1, p2}
- **C.** {p3}  (correct)
- **D.** {p1, p2, p3}

**Answer:** C. {p3}

**Explanation:** p3 visits all seven nodes but never takes (4, 6). {p1, p2} achieves EC but not PPC.

**Why not the others:**
- A: Misses node 3.
- B: That meets EC.
- D: That meets EC.

*Source: 7.2.2 Ex 5 f, g; instructor-only, worked out here (engine)*

#### 1.10 Data flow (book questions)

##### R1-B19

*mcq · Book exercise as multiple choice*

**Question:** Graph I: E = {(1,2), (2,3), (2,8), (3,4), (3,5), (4,3), (5,6), (5,7), (6,7), (7,2)}, N_0 = {1}, N_f = {8}; def(1) = def(4) = use(6) = use(8) = {x}. How many du-paths does x have?

- **A.** 4: one per def-use pair
- **B.** 5  (correct)
- **C.** 6: every simple path from 1 or 4 to 6 or 8
- **D.** 3: one per use plus one

**Answer:** B. 5

**Explanation:** [1, 2, 8], [1, 2, 3, 5, 6], [4, 3, 5, 6], [4, 3, 5, 7, 2, 8], [4, 3, 5, 6, 7, 2, 8].

**Why not the others:**
- A: (4, 8) has two.
- C: Paths through 4 are not def-clear from 1.
- D: Count paths.

*Source: 7.2.3 Ex 1 Graph I b; authors' solution*

##### R1-B20

*mcq · Book exercise as multiple choice*

**Question:** Graph I again, with t1 = [1, 2, 8], t3 = [1, 2, 3, 5, 6, 7, 2, 8], t4 = [1, 2, 3, 4, 3, 5, 7, 2, 8], t5 = [1, 2, 3, 4, 3, 4, 3, 5, 6, 7, 2, 8]. Which is a minimal test set for all-uses coverage (direct tours)?

- **A.** {t1, t4}
- **B.** {t1, t3, t4, t5}
- **C.** {t3, t5}
- **D.** {t1, t3, t5}  (correct)

**Answer:** D. {t1, t3, t5}

**Explanation:** Pairs (1, 8): t1. (1, 6): t3. (4, 6) and (4, 8): t5. Drop any one and a pair is lost.

**Why not the others:**
- A: Misses (1, 6) and (4, 6).
- B: Not minimal for AUC.
- C: Misses (1, 8).

*Source: 7.2.3 Ex 1 Graph I e; authors' solution*

##### R1-B21

*mcq · Book exercise as multiple choice*

**Question:** Graph III: E = {(1,2), (2,3), (3,4), (3,5), (4,5), (5,2), (2,6)}; def(1) = def(4) = use(3) = use(5) = use(6) = {x}. Why does t2 = [1, 2, 3, 4, 5, 2, 6] not tour the du-path [1, 2, 6], not even with a sidetrip?

- **A.** Because [1, 2, 6] is not a simple path
- **B.** Because the sidetrip passes node 4, which redefines x  (correct)
- **C.** Because sidetrips are never allowed for data flow
- **D.** Because 6 is the final node

**Answer:** B. Because the sidetrip passes node 4, which redefines x

**Explanation:** For data flow a sidetrip must be def-clear for x. t2 leaves 2 through 3, 4, 5 and back to 2, but node 4 defines x on the way.

**Why not the others:**
- A: It is simple.
- C: Def-clear sidetrips are allowed.
- D: Irrelevant.

*Source: 7.2.3 Ex 1 Graph III c; authors' solution*

##### R1-N17

*fill · key question (The quantifier is the whole difference between AUC and ADUPC.) · Generated: match the criterion*

**Question:** Complete each definition.

**Parts and answers:**
- ADC: for each S = du(n, v), TR contains: **at least one path d in S  (choices: every path d in S, at least one path d in S, one path per use in S)**
- AUC: for each S = du(ni, nj, v), TR contains: **at least one path d in S  (choices: at least one path d in S, every path d in S, the shortest path in S only)**
- ADUPC: for each S = du(ni, nj, v), TR contains: **every path d in S  (choices: at least one path d in S, every prime path in S, every path d in S)**

**Explanation:** ADC: one per def-path set du(n, v). AUC: one per def-pair set du(ni, nj, v). ADUPC: every path of every def-pair set.

*Source: deck 5 s12 to s14; book 7.2.3*

##### R1-N18

*mcq · Generated: why it holds*

**Question:** Why does all-uses coverage subsume edge coverage?

- **A.** Because every du-path is also a prime path of the graph
- **B.** Because each decision edge carries a use, and AUC reaches every use  (correct)
- **C.** Because all-uses always needs more tests than edge coverage
- **D.** Because every node of a CFG defines at least one variable

**Answer:** B. Because each decision edge carries a use, and AUC reaches every use

**Explanation:** Each edge out of a decision carries a use; AUC must reach that use, so it takes the edge.

**Why not the others:**
- A: That is PPC over ADUPC.
- C: Count is irrelevant.
- D: Defs are not the reason.

*Source: deck 5 s17; book 7.2.4*

#### 1.11 Graphs for source code (book questions)

##### R1-B22

*mcq · key question (This fragment is the worked example for CFGs and du-paths.) · Book exercise as multiple choice*

**Question:** ```
w = x;            // node 1
if (m > 0) { w++; }          // node 2
else { w = 2*w; }           // node 3
// node 4 (no executable statement)
if (y <= 10) { x = 5*y; }    // node 5
else { x = 3*y+5; }         // node 6
z = w + x;        // node 7
```

Is there a du-path with respect to w from node 1 to node 7?

- **A.** Yes: [1, 2, 4, 5, 7] is one
- **B.** Yes: [1, 3, 4, 6, 7] is one
- **C.** No: node 1 does not define w
- **D.** No: nodes 2 and 3 both redefine w  (correct)

**Answer:** D. No: nodes 2 and 3 both redefine w

**Explanation:** Defs of w: 1, 2, 3. Uses: 2, 3, 7. Both branches redefine w, so the def at 1 reaches only the uses at 2 and 3.

**Why not the others:**
- A: Not def-clear.
- B: Not def-clear.
- C: It does.

*Source: 7.3 Ex 1 b to d (w, x fragment); instructor-only, worked out here (engine)*

##### R1-B23

*multi · Book exercise as select all*

**Question:** Same fragment. Which are du-paths with respect to w? Select all that apply.

- **A.** [1, 2]  (correct)
- **B.** [1, 2, 4, 5, 7]
- **C.** [2, 4, 6, 7]  (correct)
- **D.** [3, 4, 5, 7]  (correct)
- **E.** [2, 4, 3]

**Answer:** A. [1, 2], C. [2, 4, 6, 7], D. [3, 4, 5, 7]

**Explanation:** w: [1, 2], [1, 3], [2, 4, 5, 7], [2, 4, 6, 7], [3, 4, 5, 7], [3, 4, 6, 7]. x: [5, 7], [6, 7].

*Source: 7.3 Ex 1 e; instructor-only, worked out here (engine)*

##### R1-N19

*mcq · Generated: CFG facts*

**Question:** In the CFG for computeStats, why are i = 0 (node 2) and the test i < length (node 3) separate nodes, when they sit on one line of code?

- **A.** So the loop edge can skip i = 0  (correct)
- **B.** Because each line of code becomes a node
- **C.** Because i = 0 is a def and the test a use
- **D.** Because node 3 is a final node

**Answer:** A. So the loop edge can skip i = 0

**Explanation:** The body (4) goes back to the test (3). If i = 0 shared the node, every iteration would reset i.

**Why not the others:**
- B: Blocks, not lines.
- C: Control flow decides.
- D: 8 is final.

*Source: deck 6 s04 to s08*

##### R1-N20

*mcq · Generated: defs and uses*

**Question:** In patternIndex, NOTFOUND is set to -1 in node 2 and then used in the same node to set rtnIndex. Why is NOTFOUND not in use(2)?

- **A.** Constants are never treated as variables
- **B.** It is a local use: no other def reaches it  (correct)
- **C.** Uses are only ever placed on edges
- **D.** Node 2 is the initial node of the graph

**Answer:** B. It is a local use: no other def reaches it

**Explanation:** Data flow counts only global uses. A use right after a def in the same block always sees that def, so it is local. The same holds for var and sd in node 8 of computeStats.

**Why not the others:**
- A: It is in def(2).
- C: Nodes have uses too.
- D: Not the reason.

*Source: deck 5 s06, s07; book 7.3.2*

##### R1-N21

*mcq · Generated: du-paths and loops*

**Question:** Which computeStats du-path requires a loop to run at least twice?

- **A.** [2, 3, 4]
- **B.** [1, 2, 3, 5]
- **C.** [4, 3, 5]
- **D.** [7, 6, 7]  (correct)

**Answer:** D. [7, 6, 7]

**Explanation:** [7, 6, 7] goes from the body back to the body: a def in one iteration used in the next. [4, 3, 4] is the other one.

**Why not the others:**
- A: One iteration.
- B: Zero iterations.
- C: One iteration.

*Source: deck 6 s13*

##### R1-N22

*mcq · Generated: switch CFG*

**Question:** In the switch CFG (node 1 switch, 2 case 'N', 3 case 'Y', 4 default, 5 print), the programmer forgets the break in case 'N'. How does the graph change?

- **A.** Node 2 loses its edge to 5 and gets an edge to 3  (correct)
- **B.** Node 2 gets a self-loop
- **C.** Nothing changes; breaks are not drawn
- **D.** Node 1 gets a second edge to 5

**Answer:** A. Node 2 loses its edge to 5 and gets an edge to 3

**Explanation:** Java falls through to the next case, so the edge (2, 5) becomes (2, 3).

**Why not the others:**
- B: Falls through.
- C: Edges change.
- D: Not at node 1.

*Source: deck 6 s03; book 7.3.1*

### Chapter 7: Graph coverage for design elements: call graphs and the data that crosses between units, book questions

### Chapter 8: Graphs from specifications: sequencing constraints and state machines, book questions

### Chapter 11: Logic coverage: when does each clause decide the predicate, book questions

*Inactive clause coverage (GICC and RICC) is not part of this course.*

#### 11.1 Predicates and clauses (book questions)

##### W11-N1

*mcq · Generated: definitions*

**Question:** Which of these is a **clause**?

- **A.** a < b ∨ c
- **B.** x >= y * 2  (correct)
- **C.** ¬done
- **D.** p → q

**Answer:** B. x >= y * 2

**Explanation:** A clause is a predicate with no logical operators. x >= y * 2 is one relational expression; * is arithmetic.

**Why not the others:**
- A: ∨ is a logical operator.
- C: ¬ is a logical operator.
- D: → is a logical operator.

*Source: deck 11 s04, s05*

#### 11.2 Predicate and clause coverage (book questions)

##### W11-N2

*mcq · Generated: definitions*

**Question:** When P is the set of predicates on the branches of a control flow graph, predicate coverage is the same as which graph criterion?

- **A.** Node coverage
- **B.** Edge-pair coverage
- **C.** Prime path coverage
- **D.** Edge coverage  (correct)

**Answer:** D. Edge coverage

**Explanation:** Each branch predicate true and false means each outgoing edge of each decision is taken: edge coverage.

**Why not the others:**
- A: Nodes can all be reached without taking every branch.
- B: EPC asks for every pair of consecutive edges.
- C: PPC asks for every prime path.

*Source: book 8.1.1 (PC and edge coverage)*

##### W11-N3

*mcq · Generated: counting*

**Question:** A predicate has 5 independent clauses. How many tests does combinatorial coverage (CoC) require?

- **A.** 32  (correct)
- **B.** 10
- **C.** 25
- **D.** 6

**Answer:** A. 32

**Explanation:** CoC asks for every row of the truth table: 2^5 = 32.

**Why not the others:**
- B: 2N counts two values per clause, not their combinations.
- C: N^2 is not how combinations grow.
- D: N + 1 is about what active clause coverage may need.

*Source: deck 11 s12*

##### W11-N4

*mcq · Generated: reading a test set*

**Question:** p = ((a > b) ∨ C) ∧ p (x). Two tests: (a = 5, b = 4, C = true, p (x) = true) and (a = 5, b = 4, C = true, p (x) = false). Which statement is true?

- **A.** Both PC and CC, since every clause is evaluated
- **B.** CC but not PC, since p never becomes false
- **C.** PC, but a > b and C are never false  (correct)
- **D.** Neither, since only p (x) changes value

**Answer:** C. PC, but a > b and C are never false

**Explanation:** p is true, then false: PC holds. a > b (5 > 4) and C stay true in both tests: CC fails. This is the obvious failing of PC.

**Why not the others:**
- A: a > b and C are never false, so CC fails.
- B: PC holds and CC fails, not the other way round.
- D: p is true once and false once, so PC holds.

*Source: book 8.1.1, second PC test set*

#### 11.3 Active clauses (book questions)

##### W11-N5

*mcq · Generated: definitions*

**Question:** Given a major clause c_i in predicate p, when does c_i **determine** p?

- **A.** When c_i and p have the same truth value
- **B.** When the minor clauses are set so that changing c_i changes p  (correct)
- **C.** When p is true for every value of the minor clauses
- **D.** When every minor clause is set to false

**Answer:** B. When the minor clauses are set so that changing c_i changes p

**Explanation:** The definition: the minor clauses have values so that changing the truth value of c_i changes the truth value of p.

**Why not the others:**
- A: c_i need not equal p (p = ¬a).
- C: A constant p cannot be changed by any clause.
- D: For a ∧ b, a determines p only when b is true.

*Source: deck 11 s14; book Definition 8.41*

##### W11-N6

*mcq · Generated: counting*

**Question:** p = a ∨ b. How many **distinct** tests are needed to satisfy active clause coverage?

- **A.** 2
- **B.** 4
- **C.** 3  (correct)
- **D.** 6

**Answer:** C. 3

**Explanation:** Clause a: (T, f) and (F, f). Clause b: (f, T) and (f, F). (F, f) and (f, F) are the same test, so 3 distinct tests: TF, FT, FF.

**Why not the others:**
- A: Each clause needs an active true and an active false test.
- B: Two of the four requirements are the same test.
- D: Two clauses give four requirements, three of them distinct.

*Source: book 8.1.2, ACC on a ∨ b*

##### W11-N17

*mcq · Generated: concepts*

**Question:** Which question about active clause coverage leads to the three criteria GACC, CACC and RACC?

- **A.** Must the minor clauses keep their values in the two tests of a clause?  (correct)
- **B.** Must every clause be made both true and false in the test set?
- **C.** Must the predicate be evaluated with short-circuit operators?
- **D.** Must the major clause have the same value as the predicate?

**Answer:** A. Must the minor clauses keep their values in the two tests of a clause?

**Explanation:** ACC leaves open whether the minor clauses c_j must be the same when c_i is true as when it is false. Not needed: GACC. p must differ: CACC. Must be the same: RACC.

**Why not the others:**
- B: That is clause coverage.
- C: Not the ambiguity that splits ACC.
- D: Determination never requires c_i = p.

*Source: deck 11 s15, s16*

#### 11.4 GACC, CACC and RACC (book questions)

##### W11-N7

*mcq · Generated: definitions*

**Question:** Which criterion requires the minor clauses to cause p to be true for one value of the major clause and false for the other?

- **A.** GACC
- **B.** RACC
- **C.** CoC
- **D.** CACC  (correct)

**Answer:** D. CACC

**Explanation:** Correlated Active Clause Coverage: p(c_i = true) ≠ p(c_i = false).

**Why not the others:**
- A: GACC does not ask p to change.
- B: RACC is about identical minor clauses.
- C: CoC is every combination.

*Source: deck 11 s17 to s19*

##### W11-N8

*mcq · Generated: counting*

**Question:** p = a ∧ (b ∨ c), major clause a. How many pairs of rows satisfy RACC?

- **A.** 3  (correct)
- **B.** 9
- **C.** 1
- **D.** 6

**Answer:** A. 3

**Explanation:** a determines p when b ∨ c is true: rows 1, 2, 3 and 5, 6, 7. RACC needs b and c unchanged: (1, 5), (2, 6), (3, 7).

**Why not the others:**
- B: That is the CACC count.
- C: b ∨ c is true in three ways.
- D: Count the matching pairs: three.

*Source: deck 11 s20*

##### W11-N9

*mcq · Generated: reading a pair*

**Question:** p = a ↔ (b ∧ c), major clause a. Row 1 is (a, b, c) = (T, T, T) and row 6 is (F, T, F). Which criteria does the pair (1, 6) satisfy for a?

- **A.** GACC only  (correct)
- **B.** GACC and CACC
- **C.** GACC, CACC and RACC
- **D.** None of them

**Answer:** A. GACC only

**Explanation:** a differs and determines p in both rows (p_a = true): GACC. But p is T in row 1 (T ↔ T) and T in row 6 (F ↔ F): not CACC, so not RACC.

**Why not the others:**
- B: p is true in both rows.
- C: c changes and p does not.
- D: a determines p in both rows.

*Source: own example a ↔ (b ∧ c)*

##### W11-N10

*mcq · Generated: concepts*

**Question:** In the valve example, p = a ∧ (b ∨ c) with constraints ¬a ↔ b and ¬(b ∧ c) leaves only rows 3, 4 and 6 possible. Why is RACC infeasible for a while CACC is not?

- **A.** a never determines p in rows 3, 4 or 6
- **B.** No feasible row has a set to false
- **C.** p is false in every feasible row
- **D.** Every matching pair needs an excluded row  (correct)

**Answer:** D. Every matching pair needs an excluded row

**Explanation:** CACC for a can use (3, 6): a determines p in both and p goes from T to F. RACC needs b and c unchanged, so one of (1, 5), (2, 6), (3, 7), and each of them contains row 1, 2, 5 or 7, all excluded.

**Why not the others:**
- A: a determines p in rows 3 and 6.
- B: Row 6 has a false.
- C: p is true in row 3.

*Source: book 8.1.2 valve example*

#### 11.5 Infeasibility and subsumption (book questions)

##### W11-N11

*mcq · Generated: subsumption*

**Question:** Which of these criteria subsumes predicate coverage?

- **A.** GACC
- **B.** Clause coverage
- **C.** CACC  (correct)
- **D.** None of the active clause criteria

**Answer:** C. CACC

**Explanation:** CACC requires p(c_i = true) ≠ p(c_i = false), so each pair makes p true once and false once.

**Why not the others:**
- A: a ↔ b with {TT, FF}.
- B: a ∨ b with rows 2 and 3.
- D: CACC (and RACC above it) subsumes PC.

*Source: deck 11 s17, s18, s22*

##### W11-N12

*mcq · Generated: infeasibility*

**Question:** p = (a > b ∧ b > c) ∨ c > a, with the clauses in that order. Which row of the truth table is infeasible?

- **A.** Row 8: all three clauses false
- **B.** Row 1: all three clauses true  (correct)
- **C.** Row 4: only a > b true
- **D.** None: every row can occur

**Answer:** B. Row 1: all three clauses true

**Explanation:** Row 1 needs a > b, b > c and c > a at once: a > b > c > a, impossible.

**Why not the others:**
- A: a = b = c makes all three false.
- C: a = 3, b = 1, c = 2 works.
- D: Row 1 cannot occur.

*Source: deck 11 s21*

#### 11.6 Determination by XOR (book questions)

##### W11-N13

*mcq · Generated: concepts*

**Question:** For a clause c of predicate p, the simplified p_c is the constant **false**. What does that mean?

- **A.** c determines p for every value of the other clauses
- **B.** p is false for every input
- **C.** c must be false in every test
- **D.** c never determines p: it is redundant, and ACC for c is infeasible  (correct)

**Answer:** D. c never determines p: it is redundant, and ACC for c is infeasible

**Explanation:** p_c = false: no values of the other clauses let c decide p. c is redundant (p can be written without it), a strong sign of a fault, and every ACC requirement for c is infeasible.

**Why not the others:**
- A: That is p_c = true.
- B: p_c is not p.
- C: p_c does not mention c.

*Source: deck 11 s28; book 8.1.5*

##### W11-N14

*mcq · Generated: derivation*

**Question:** p = a ∧ b. What is p_a?

- **A.** b  (correct)
- **B.** ¬b
- **C.** a
- **D.** true

**Answer:** A. b

**Explanation:** p_a = (true ∧ b) ⊕ (false ∧ b) = b ⊕ false = b: a determines p when b is true.

**Why not the others:**
- B: That is for a ∨ b.
- C: p_a never contains a.
- D: With b false, a does not matter.

*Source: deck 11 s27*

##### W11-N15

*mcq · Generated: derivation*

**Question:** p = a ↔ b. What is p_a?

- **A.** b
- **B.** false
- **C.** true  (correct)
- **D.** ¬b

**Answer:** C. true

**Explanation:** p_a = (true ↔ b) ⊕ (false ↔ b) = b ⊕ ¬b = true: a determines p whatever b is.

**Why not the others:**
- A: Finish the xor: b ⊕ ¬b.
- B: Flipping a always flips p.
- D: b ⊕ ¬b is true.

*Source: deck 11 s27 question; book 8.1.5*

#### 11.7 Row pairs (book questions)

##### W11-N16

*mcq · Generated: method*

**Question:** In the tabular shortcut for p = a ∧ (b ∨ c), which rows are compared to find where **b** determines p?

- **A.** (1, 2), (3, 4), (5, 6), (7, 8)
- **B.** (1, 3), (2, 4), (5, 7), (6, 8)  (correct)
- **C.** (1, 5), (2, 6), (3, 7), (4, 8)
- **D.** (1, 4), (2, 3), (5, 8), (6, 7)

**Answer:** B. (1, 3), (2, 4), (5, 7), (6, 8)

**Explanation:** Pair rows where a and c are equal and b differs: two rows apart. Only (2, 4) changes p, so p_b holds in rows 2 and 4.

**Why not the others:**
- A: Those pairs flip c.
- C: Those pairs flip a.
- D: Those pairs flip b and c.

*Source: book 8.1.5 tabular shortcut*
