# STORY: ch9 (Graphs from use cases: activity graphs and scenarios)

Sources: deck D09 (s02 to s12; s13 is a reading line), book 7.6 and 7.6.1 (whole section). Exercise 7.6 Q1 (two ATM use cases, their scenarios, test cases); the authors' solution is "Instructor Solution Only", so its key is worked out here.

## Guiding question
Requirements are written before design and code. **Can a tester start from the requirements, and what graph is there to cover?** The chapter's answer: the use case's text hides a graph. Turn each step into an action node and each alternative into a branch, and the criteria we know (node coverage, edge coverage, specified paths) apply. The 3-PIN loop shows the graph allows paths the software never runs.

## The chain of ideas (book order; each link answers the last one's limit)
1. **Use cases.** UML use cases express requirements as the workflow of an application. Actors (people or other software) and use cases (ovals). The ATM diagram: one actor, three use cases. It is a graph, but the best it gives is node coverage: try each use case once. Not useful for testing.
2. **Elaboration.** Use cases are elaborated in text: name, summary, actor, precondition, a numbered description (steps), alternatives (choices and conditions during execution), postcondition. Withdraw Funds: 14 steps, the first 8 shared by all three use cases; the alternatives.
3. **Find a graph, then cover it.** The text has a graph in it. Activity diagrams show flow among activities, modelled as user-level steps. Two kinds of nodes: action states (from the description's steps) and sequential branches (from the alternatives); edges are the flow between steps.
4. **Building the ATM activity graph.** Sentence by sentence, the text becomes the graph of s10. Several steps merge into one node (steps 7 and 8 become Prompt for Transaction); one alternative can give several branches (step 10's four checks); Cancel is not drawn.
5. **What such graphs look like.** Few loops, and those tightly bounded (the 3-try loop), so complete path coverage is often feasible; simple predicates (one clause, so logic coverage adds little); no du-pairs (so data flow does not apply). Node and edge coverage are the obvious criteria.
6. **Node and edge coverage.** NC: four final nodes, so four tests; the PIN loop node 11 needs a wrong PIN. EC: nine edges end in final nodes, so nine tests, which are the main success path plus one test per alternative. Then **from a test path to a test case** (slide test-values): walk the path, each node and guard gives an input, the use case text gives the expected result (illustrative amounts, marked).
7. **The 3-PIN limit (feasibility).** The path [1, 2, 4, 5, 6, 7, 9, 10, 11, 8] is a test path in the graph but cannot run: the try count lives in the software, not in the graph. The feasible version goes round the loop three times. Same lesson as before: a graph path is not an execution.
8. **Scenarios.** A scenario is a complete path through the use case graph that makes sense to users. With the loop bounded, the paths are finite: 23 complete paths with the limit (worked out here), 19 once domain knowledge drops the card turning expired or lost between tries. Specified path coverage with S = the scenarios; all paths as scenarios is CPC. SPC does not necessarily subsume EC (people choose scenarios), but scenarios should be chosen so it does.
9. **Design levels.** Where each graph of the course sits: activity diagrams for acceptance tests, FSMs for system tests, specifications for integration, call graphs for module tests, CFGs for unit tests.

## Examples used (all the professor's)
- s03 ATM use case diagram (book Figure 7.43), redrawn.
- s05 to s07 Withdraw Funds text (book 7.6). The book has a tenth alternative (funds in the account) that the slides drop; the activity graph has its branch ([insufficient funds]), so we keep it, worded from the book.
- s10 activity graph (book Figure 7.44), redrawn at the slide's layout. Node numbers 1 to 23 added in reading order (worked out here) so paths can be written; the slide has none.
- s12 design levels figure (a V), redrawn as a table.
- Worked out here (marked): the numbering, NC and EC test sets, the infeasible path, the counts 23 and 19, the three-scenario set that misses seven edges. All checked in `_verify/keys.js`.

## Tools (each earns its place)
- **Sentence-to-graph stepper** (Back/Next, 10 steps): the central procedure of the chapter and the written exam task ("draw the activity graph"). Each step shows the sentence(s) of the use case and the nodes and edges they add, in the slide's layout. One idea per step.
- **Coverage builder on the activity graph** (test chips on and off; one kind of control): NC and EC on this graph are about which tests end where; turning a test off shows the edges that lose cover (red), which teaches "one test per edge into a final node" faster than a 28-row matrix (too tall for the slide). Reused for scenarios (SPC): three favourite scenarios leave seven edges red.
- **Try counter on the PIN loop** (one select: graph path vs the run): the feasibility lesson needs the hidden variable made visible next to the path.
- **Quick checks** after building the graph, coverage, feasibility and scenarios.
- Not used: coverage matrix (28 rows, and the lesson is about final nodes, not tours), prime-path stepper (no prime paths here), trace kit (no code), data-flow figure (no du-pairs, which is the point).

## Practice (as built, 2026-12-20)
- 14 MCQs D9-N1..N14; the ATM graph is drawn inline with the chapter's kit (ch9_svg, now in content.js so questions.js can call it).
- Sets: ex-7-6-1 (book, parts a use cases, b scenarios with the two graphs, c test cases), ex-7-6-atm (NC/EC tp-tests, feasible 3-PIN path, 23/19 count, a test case), ex-7-6-draw (library kiosk: sketch pad, EC tp-tests, unbounded loop and scenarios, a test case). Graph figures pre-rendered by _verify/fill.js from _verify/graphs.js; keys in _verify/keys.js.
- Beats only on edge-cov and scenarios (2 of 12).

## Practice (plan)
- MCQ items (options that bite; tags `uc-` new, reuse `test-path-ends`, `fsm-cover-count` style where they fit).
- Problem set ex-7-6-1 (book): two use cases for two ATM users (a balance check, a transfer), their activity graphs and scenarios, test cases. Key worked out here.
- Generated set ex-7-6-atm (not in the book): the professor's Withdraw graph: NC and EC test sets, the infeasible path, counting scenarios.
- Generated set ex-7-6-draw (not in the book): a short new use case to turn into an activity graph and cover, the exam's drawing task.
