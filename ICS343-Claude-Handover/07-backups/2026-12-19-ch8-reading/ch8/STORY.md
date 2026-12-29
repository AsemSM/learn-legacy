# STORY: ch8 (Graphs from specifications: sequencing constraints and state machines)

Sources: deck D08 (s02 to s32; s33 is a reading line), book 7.5.1 and 7.5.2 (whole section). Exercises 7.5 Q1 (BoundedQueue2, parts a to f) and Q2 (programmable thermostat, parts a to c); the authors' solutions are "Instructor Solution Only" for every part, so every key is worked out here. The authors' in-class exercise "Chapter 7 FSM Exercise" (draw an FSM for Watch with doTransition and changeTime) becomes one extra set.

## Guiding question
Until now every graph came from code. **Before the code exists, or when the code hides the rules, what graph do we test against, and how do we get it?** The chapter's answer: from the specification, in two ways. Rules on the order of method calls give a graph question ("is there a path that breaks a rule?"), checked statically on a client's control flow graph and dynamically by tests that try to break each rule. State behaviour gives a finite state machine, which is a graph we already know how to cover; the hard part is drawing it, and of four ways to draw one from code only two are any good.

## The chain of ideas (book order; each link answers the last one's limit)
1. **Design specifications.** A design specification describes what behaviour the software should show; it may not match the implementation; it is a model. Two kinds here: sequencing constraints on methods, and state behaviour.
2. **Sequencing constraints.** Classes like Stack (push, pop, isEmpty) have methods that never call each other, so a call graph is empty, yet tests are sequences of calls. A sequencing constraint is a rule on the order of method calls. Explicit (documentation), implicit (a precondition), or not written at all: then the tester derives them (design documents, requirements, developers, last of all the code).
3. **The queue precondition.** deQueue's "at least one element must be on the queue" implies enQueue before deQueue. Limit: a constraint says nothing about counts (one enQueue, two deQueues), which needs state behaviour (section 3 of the chapter).
4. **FileADT and its six constraints.** open, close, write; must (a violation is a fault) and should (a potential fault). The learner appends calls and watches which constraint breaks.
5. **Static checking.** A client's CFG with calls on its nodes. Each constraint becomes a path question. Graph (a): [1, 3, 4, 6] goes from open to close with no write: a violation of a should rule, not a failure. Graph (b): [7, 3, 4], close before write, a must rule. Limit: a path in the graph may not be executable.
6. **Why static is not enough.** [1, 3, 4, 6] may be infeasible if the loop body at 3 must run at least once; deciding that is undecidable. So dynamic checking: turn each constraint into test requirements whose goal is to violate it. The five TRs; if the program is correct, all are infeasible, and any test built from them is likely to reveal a fault if one exists. Limit: constraints never count; state behaviour does.
7. **Finite state machines.** An FSM is a graph of how variables change: nodes are states (sets of values of key variables), edges are transitions. The tropical depression (two variables). Where FSMs fit, the languages, the limit (too many states, a GUI or word processor).
8. **Annotations.** Actions on transitions, entry and exit actions; the two used here: preconditions (guards) and triggering events. The elevator door. Pre-state, post-state, before-values and after-values.
9. **Covering FSMs.** State, transition and transition-pair coverage are NC, EC and EPC. An FSM has no final node, so the tester picks initial and final nodes to get test paths. Data flow rarely applies (no defs on nodes, few variables modelled). Generating the FSM is the hard part.
10. **Watch, and four ways to derive an FSM.** The code (doTransition, changeTime). (1) Combining CFGs: nodes are not states, returns are nondeterministic, needs the code, does not scale. (2) Software structure: methods as states, subjective, needs detailed design. (3) Modelling state variables: identify, drop constants, replace objects by hour and minute, too many states, group values into ranges, 81 states, then 9 because the modes are independent; the 9-state model has nondeterministic next transitions that the 81-state model would not. (4) Implicit or explicit specifications: the Watch specification gives the same FSM as (3), usually cleaner. Trade-offs: two advantages, three disadvantages.

## Examples used (all the professor's)
- s03 Stack, s05 Queue (book 7.5.1), s06 FileADT constraints (book list, six rules; the book prints `close (String fName)`, the slides `close()`: we follow the slides).
- s08 graph (a) and s10 graph (b) (book Figure 7.36), redrawn at the slides' layout with the calls beside the nodes. s11 the loop that must run, s12 the five TRs.
- s14 tropical depression FSM, s17 elevator door (book Figure 7.37).
- s20, s21 Watch code; s23 CFGs combined (book Figure 7.40), s25 software structure (Figure 7.41), s28 the state variables and ranges, s29 the 9-state model (Figure 7.42), s31 the specification (book text), s32 trade-offs.
- Code: the book's changeTime rolls over with `if (hour > 12) hour = 1;`; the slides print `if (hour >= 12) hour = 0;`, which would show hour 0 on a 12-hour watch. We show the book's line and one calm note.
- Worked out here (marked): which paths answer each static question on graph (b) beyond the slides' [7, 3, 4] (also [7, 3, 5], and close-to-close [7, 3, 4, 8], [7, 3, 5, 7]); test paths covering the tropical FSM (initial and final states chosen, said so).

## Tools (each earns its place)
- **Call sequence model** (one-off; one select of calls plus "Call it"): the six FileADT rules are abstract until a sequence breaks one; appending calls and seeing "broken at call 3, a must rule, so a fault" teaches must vs should and "between" faster than the list. Opens on open(f), close() (the [1, 3, 4, 6] story).
- **Static check figure** (test-graph `figure` with highlight; one select of the slides' questions): static checking is literally "find a path in the graph"; lighting the path for each question on graph (a) and (b) is the exam task (list the violating paths). Paths computed by a small search in widgets.js, checked in `_verify/keys.js`.
- **Feasibility toggle on graph (a)** (one select): what the program allows at node 3 decides whether TR [1, 3, 4, 6] can run. This is the whole static-vs-dynamic argument in one switch.
- **Reading to state** (one select on the tropical FSM): "a state is a set of values" becomes concrete when a reading lights exactly one state.
- **Coverage matrix** (test-graph `matrix`, criterion select): state, transition and transition-pair coverage on the tropical FSM, with chosen initial and final states; shows why four edges into the final state force four tests.
- **Return-edge model** (one select on the combined CFGs): pick the call site and see that the graph alone cannot say which of node 12's three return edges is taken: the built-in nondeterminism.
- **State count reduction** (one select): 8,957,952,000 to 81 to 9, each step with its reason; the counting is an MCQ and a written step.
- **Row stepper** (Back/Next, added in the 2026-12-19 pass): the exam's "apply each method to each state" procedure done in full on the Watch TIME row, six steps, each running changeTime on the state's edge value. The book's exercises (7.5 Q1(e), Q2(b)) ask exactly this.
- **9-state model** (click a state): up and down transitions always drawn; next transitions for the chosen state only (three of them: the nondeterminism). Reproduces s29 without the tangle.
- **Quick checks** after constraints, static/dynamic, FSM coverage and the derivations.
- Not used: the trace kit (no executable client code in the sources), prime-path stepper (no prime paths in this deck), step player (each procedure is short enough to show on its figure).

## Practice
- MCQ items (options that bite, tags reused where they fit, new tags prefixed `seq-`, `fsm-`).
- Problem sets: ex-7-5-1 (BoundedQueue2, a to f) and ex-7-5-2 (thermostat, a to c), book only, keys worked out here.
- Extra sets (tagged, not in the book): ex-7-5-watch (the authors' classroom Watch FSM exercise, five parts: state variables, counts, the TIME row sketch, next transitions, mapping a test to 60 UP calls) and ex-7-5-client (a generated FileADT client graph: static violations and dynamic TRs, since the slides' graphs teach it but no book exercise asks it).
