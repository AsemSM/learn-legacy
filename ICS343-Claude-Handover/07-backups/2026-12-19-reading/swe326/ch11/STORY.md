# STORY: ch11 (Logic coverage: when does each clause decide the predicate)

Sources: deck D11 (s03 to s29; s02, s23 are announcements, s30 excludes 8.1.3), book 8.1.1, 8.1.2, 8.1.4, 8.1.5 (8.1.3 inactive clauses OUT; 8.1.6 belongs to ch12). Exercises 8.1 Q1 to Q5, Q7, Q8 (Q4 parts (a) to (f) only, Q7 without GICC/RICC; Q6 uses 8.1.6, so it goes to ch12). Authors' solutions `sol-8_1.md`.

## Guiding question
A predicate with N clauses has 2^N combinations of truth values. **Which few tests show that every clause really does its job in the predicate?** The answer the chapter builds: test each clause while it alone decides the predicate (it is "active"), in one of three precisely worded ways, and find those situations by a formula (p_c by XOR) or by a truth table.

## The chain of ideas (book order; each link answers the last one's limit)
1. **Predicates and clauses.** Logic expressions come from program decisions, FSM guards, UML activity graph decisions, requirements and SQL queries; the FAA requires logic coverage for safety-critical software. A predicate is an expression that evaluates to a boolean value; a clause is a predicate with no logical operators. Six operators with their precedence. The slides' predicate `(a < b) ∨ f (z) ∧ D ∧ (m >= n*o)` has four clauses of three kinds. Notation P, p, C, C_p, c. The book's sources become predicates: an if statement, an FSM transition, a precondition. Limit: which truth values should tests give them?
2. **Predicate coverage (PC).** Each predicate true and false; two tests. On `((a < b) ∨ D) ∧ (m >= n*o)` with the slides' values. Equals edge coverage on a CFG's branch predicates. Limit: two PC tests can leave a < b and D true in both, so a wrong clause goes untested.
3. **Clause coverage (CC).** Each clause true and false; the slides' two tests (a = 5, b = 10, D = true, m = n = o = 1; a = 10, b = 5, D = false, m = 1, n = 2, o = 2). Limit: the book's p = a ∨ b shows CC without PC ({2, 3}) and PC without CC ({2, 4}): neither subsumes the other.
4. **Combinatorial coverage (CoC).** Every combination: the slides' 8-row table. Limit: 2^N tests, impractical past 3 or 4 clauses. The idea to keep: test each clause independently, which needs a precise meaning of "independently".
5. **Values do not always make a difference.** The first CC test makes every clause true, yet flipping a < b (or D) leaves p true: only m >= n*o decides p in that test. A clause is really tested only when it is the determining factor: active.
6. **Determination.** Major clause, minor clauses, the definition (changing the major flips p), not the same as c = p (p = ¬a). The slides' rules for A ∨ B and A ∧ B. Limit: we have the idea, now a criterion.
7. **Active clause coverage (ACC).** Definition with its quantifiers; p = a ∨ b gives four requirements, three distinct; n to 2n tests; the early name MCDC. Limit: the ambiguity of the slides' a ∨ (b ∧ c) pair (a = T, b = F, c = T against a = F, b = F, c = F): must the minor clauses keep their values?
8. **Three answers, three criteria.** GACC (minors may differ; fails PC on a ↔ b: {TT, FF}). CACC (p must differ; a ↔ b fixed with {TT, TF, FT}; the slides' a ∧ (b ∨ c): rows 1, 2, 3 against 5, 6, 7, nine pairs). RACC (minors identical; (1, 5), (2, 6), (3, 7), only three). Pair matrix: same 9, 9, 3 on the slides' predicate; a ↔ (b ∧ c) (our own example) splits them 16, 10, 4. The book's valve: constraints leave rows 3, 4, 6, so CACC for a is feasible (3, 6) and RACC is not. Limit: some requirements cannot be met at all.
9. **Infeasibility and subsumption.** The slides' (a > b ∧ b > c) ∨ c > a, row 1 impossible; the book's `while (i < n && a[i] != 0)`. Recognise and ignore; undecidable in general; best effort (replace RACC by CACC). The subsumption graph of the slides, redrawn: CoC, RACC, CACC, GACC, CC; CACC also to PC.
10. **Finding p_c by XOR.** The slides' condition (c = true and c = false must give different p), p_{c=true}, p_{c=false}, p_c = p_{c=true} ⊕ p_{c=false}; the XOR table as a reference with the identities used. The slides' examples in order: a ∨ b, a ∧ b, a ∨ (b ∧ c), and the slides' question a ↔ b (p_a = true); the "more subtle" (a ∧ b) ∨ (a ∧ ¬b) (p_a = true, p_b = false: b is redundant, a strong sign of a fault); the "extra subtle" a ∧ (b ∨ c) (p_a = b ∨ c, p_b = a ∧ ¬c with the expansion identity, p_c = a ∧ ¬b).
11. **From p_c to row pairs.** The book's tabular shortcut (rows with equal minors and a different p), then the whole written procedure once on a ∧ (b ∨ c): clauses, p_c for each, the truth table with p_c columns, GACC, CACC, RACC pairs. One calm line where the book prints "rows 2 and 6" twice.

## Examples used
- D11 s05 (four clauses), s08, s09, s11 (PC, CC, CoC on `((a < b) ∨ D) ∧ (m >= n*o)`), s10 (a ∨ b; book 8.1.1 T23, T24), s13 (the CC test), s14 (A ∨ B, A ∧ B), s15, s16 (a ∨ (b ∧ c) pair), s17 (A ↔ B; book 8.1.2), s18, s19, s20 (a ∧ (b ∨ c) tables), s21 (infeasible predicate; book 8.1.4 while loop), s22 (subsumption), s24 (XOR), s25 to s29 (p_c).
- Book only: if/FSM/precondition sources (8.1 intro), ACC on a ∨ b (8.1.2), valve constraints (8.1.2), tabular shortcut (8.1.5).
- Our own (tagged in the caption): a ↔ (b ∧ c) as the predicate that separates GACC, CACC and RACC.

## Tools (each earns its place)
- **Flip** (test-logic `flip`): determination is "flip the major, watch p". Used twice: on the CC test of the s08 predicate (a < b makes no difference while D is true) and on the s16 predicate a ∨ (b ∧ c). Seeing p stay put is the fastest proof that CC is weak.
- **Row picker for a ∨ b** (one-off): pick rows, see which PC and CC requirements are met. "Neither subsumes the other" is a pair of counterexamples; picking them is quicker than reading them.
- **Truth table with a major clause** (test-logic `truthTable`): the s11 CoC table, the s20 table with p_a lit, the valve rows struck out, the s21 impossible row, and the tabular shortcut. One device for every table the exam asks for.
- **Comparator** (test-logic `comparator`): why one pair qualifies for some criteria and not others (s16's pair, a ↔ b's {TT, FF}, s20's matching rows). The four checks are exactly the three definitions.
- **Pair matrix** (test-logic `pairMatrix` with `alt`): all pairs at once, 9/9/3 then 16/10/4; it answers "how many pairs" questions and shows the GACC-only cells.
- **XOR stepper** (test-logic `xorStepper`): one line at a time with the law named, on every slide derivation; a select of the s27 examples (with the slides' a ↔ b question) feeds one stepper.
- **XOR reference** (static): the s24 table plus the identities the derivations use, since the student must memorise them.
- **Subsumption graph** (one-off, s22 redrawn): click a criterion to light everything it subsumes; MCQs on subsumption ask exactly that.
- **Step player** (platform) for the whole procedure on a ∧ (b ∨ c): the written exam problem done once in order.
- **Quick checks** at the end of each section where a confusion is common (clause count with relational clauses, CC vs PC, minors in GACC/CACC/RACC, reading p_c as rows).
- Not used: the trace kit (code comes in ch12), calculators.

## Practice
- MCQ items on definitions and traps (options that bite, miss reasons with tags).
- Problem sets: Q1, Q2, Q3, Q4 (i) to (x) parts (a) to (f), Q5, Q7 (ACC part), Q8. Keys from test-logic, checked against sol-8_1.md; source shown as "Authors' published solution" or "Worked out here".
