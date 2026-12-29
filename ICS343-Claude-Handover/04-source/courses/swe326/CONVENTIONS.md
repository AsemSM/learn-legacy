# SWE 326 conventions (one set of rules for slides, figures, keys and checkers)

Owner: the lead. Draft 2026-12-18 from the professor's slides and the textbook (Ammann and Offutt, 2nd ed.). Every rule below must match the slides first, then the book. An agent that finds a rule wrong, or a case not covered, reports it to the lead with the source (`_src/book/<sec>.md` or `_src/slides/img/Dnn/sNN.png`); it does not invent its own rule. Status per rule: [confirmed] = checked against the sources, [draft] = to confirm.

## Words
- Use the book's and slides' terms exactly: test requirement (TR), test path, test set, test case values, expected results; node coverage (NC), edge coverage (EC), edge-pair coverage (EPC), prime path coverage (PPC), complete path coverage (CPC), specified path coverage (SPC); all-defs (ADC), all-uses (AUC), all-du-paths (ADUPC); predicate coverage (PC), clause coverage (CC), combinatorial coverage (CoC), active clause coverage (ACC), GACC, CACC, RACC; major and minor clause; p_c (determination). [draft]
- Fault, error, failure as defined in the book's Definitions 2.x; RIPR = reachability, infection, propagation, revealability. [draft]
- **Minimal** test set: removing any one test breaks coverage (book 5.1). **Minimum** test set: no smaller test set satisfies the TRs. The exercises ask for "minimal". [confirmed, book 5.1]

## Graphs
- Final nodes are drawn with a heavy ring (as the slides and book do), initial nodes with an incoming arrow. [confirmed]
- Paths are written `[1, 2, 3]` (square brackets, comma separated). A test path starts at an initial node and ends at a final node. [draft]
- Nodes from code are numbered as the book's figure for that code numbers them; when an exercise gives line numbers or `// node n` comments, those numbers are the node ids. Never renumber the book's examples. [draft]
- Prime paths are found by the book's method: list simple paths by length, length 0 first; mark `!` for a path that cannot be extended (no extension stays simple; NOT the same as ending at a final node, since a final node may have outgoing edges, e.g. Figure 7.2 node 9) and `*` for a path that is a cycle (first node = last node); a simple path is prime if it is not a proper subpath of another simple path. [confirmed, 7.2.1 + deck 4 s24, test-graph engine]
- Touring: a test path p tours subpath q directly if q is a subpath of p; with sidetrips if every edge of q is also in p in the same order; with detours if every node of q is in p in the same order. [draft: confirm wording, 7.2.2]
- Data flow: defs and uses sit on nodes; uses in a decision sit on the edges leaving it (p-uses) where the book draws them so. A du-path is simple and def-clear for its variable from the def to the use. [draft: confirm against 7.2.3 and 7.3 Stats figures]
- Coupling (7.4): last-defs and first-uses; a coupling du-pair is written as two (method, variable, line) triples joined by an arrow `→` (the book uses a dash; we never print em dashes). [confirmed, sol-7_4, deck 7 s08]
- Du-pairs are keyed by where the use sits, a node or an edge, as deck 6 writes them: `(1, (3,4))`. A def and a use at the same node are NOT a du-pair (local use; deck 6 s09 and the book). Deck 6 s10 and s12 list a pair (8,8) for var and sd that contradicts s09: teach the rule, flag that line calmly, never base a key on it. [confirmed, BOOK-ERRATA]
- Feasibility: every TR in a key is feasible (with a test that tours it), infeasible (with the reason), or unknown. The engine never calls a TR infeasible only because a search failed. [confirmed, plan]

## Logic
- Operators shown as in the slides: ¬, ∧, ∨, ⊕, →, ↔. Typed answers also accept `not`, `and`, `or`, `xor`, `!`, `&&`, `||`, `^`. [draft]
- Truth table rows are numbered from 1, all-true first, counting down in binary (TTT, TTF, TFT, ...), as in deck 11 s11 and s20. [confirmed, deck 11]
- p_c = p_{c=true} ⊕ p_{c=false}, simplified step by step as the slides do (deck 11 s26 to s29). [confirmed, deck 11]
- Inactive clause coverage (GICC, RICC) is OUT of scope (deck 11 s30). Never teach or test it. [confirmed]
- CACC pairs and RACC pairs are written as row-number pairs `(1, 5)`, major-true row first. [draft: confirm against sol-8_1]

## Code
- Java is shown exactly as the book prints it, with the book's line numbers, because exercises refer to lines. [confirmed, exercise images]
- No code runs in the deck except the trace kit's JS twins, which must reproduce the Java's behaviour line for line.

## Keys
- Every Practice key is computed by an engine (graph-lab, logic-lab, trace kit) and checked against the authors' student solutions (`_src/solutions/sol-<sec>.md`, from the authors' site) where the exercise has one. A disagreement goes to `BOOK-ERRATA.md` and to the lead.
- Students see whether a key is "Authors' published solution" or "Worked out here".
