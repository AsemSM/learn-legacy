# STORY: ch12 (Logic coverage for source code)

Sources: deck D12 (s02 is the whole procedure; s03, s04 say the topic was taught from the book), book 8.1.6 and all of 8.3 (8.3.1 to 8.3.5). Exercises 8.3 Q1 to Q12 (Q6 (b) RICC and Q12 (c) MUMCUT are out of scope) and 8.1 Q6. Authors' solutions `sol-8_3.md` (Q5 (c) output, Q7 published; the rest instructor-only), `sol-8_1.md` (Q6 instructor-only). Errata used: BOOK-ERRATA Logic 2, 3, 4.

## Guiding question
Chapter 11 ends with truth values: "this clause true, that one false, p must flip". A test, though, is a list of values typed into a program. **How do you get from the row a criterion needs to inputs that make the program produce that row, and what stands in the way?** The book's answer: the criteria are the easy part; what makes it hard is getting to the decision (reachability) and controlling variables the test cannot set (internal variables). You work backward from the row.

## The chain of ideas (book order; each link answers the last one's limit)
1. **The procedure (deck s02).** Extract the predicates, abbreviate the clauses, apply the criterion to get the needed truth values, find inputs that give each row, and drop rows that contradict reachability. Limit: the last step is the new one; how is it done?
2. **Satisfying values (8.1.6).** p = (a ∨ b) ∧ c with a = x < y, b = done, c = list.contains(str). PC rows become program values; the same clause value can come from different variables. GACC rows from p_a = ¬b ∧ c, p_b = ¬a ∧ c, p_c = a ∨ b: six requirements, four tests. CACC equals GACC here; RACC keeps only three pairs for c. If the program rules out rows 2, 3 and 6, RACC for c is infeasible and CACC is not: CACC is usually the practical flavour. Limit: here every variable is a direct input and every decision is reached; in a real method neither holds.
3. **Predicates from programs (8.3 intro).** Predicates come from if, switch, for, while and do-until. Most have one clause, where all criteria collapse to PC. The hard part is getting there: reachability (values that reach the decision, the prefix values) and the internal variable problem (variables local to the method must be expressed through inputs; undecidable in general; why logic coverage of programs is mostly unit-level). Limit: shown on a real method.
4. **Thermostat: extract and abbreviate.** Figure 8.3 with its line numbers; predicates on lines 28 to 30 and 34; the else on line 40 has none. Four clauses, seven variables; a, b, c, d. Limit: before choosing values, where can each predicate be reached, and what controls dTemp?
5. **Reachability and the internal variable.** Table 8.2 (28 to 30: True; 34: the predicate; else: its negation, simplified correctly as ¬d ∨ (¬a ∧ (¬b ∨ ¬c)), one calm erratum line). dTemp comes from getSetting(period, day): not an input; replacing the call is wrong (recompile, different method); set the state with setSetting(MORNING, WEEKDAY, 69), setPeriod, setDay. Limit: now pick values.
6. **PC, worked backward (8.3.1).** Row TTTT to inequalities with dTemp = 69: a gives curTemp < 69 − thresholdDiff, so thresholdDiff = 5, curTemp = 63; b override = true; c gives overTemp > 68, so 70; d: minLag 10, timeSinceLastRun 12. Expected true. PC on programs is edge coverage; don't-care values wait until reachability is known. Limit: PC leaves clauses untested.
7. **CC (8.3.2) and short circuit.** Figure 8.5's values for each clause false. Two tests (all true, all false) meet CC, but PC = CC then and short-circuit evaluation skips b, c (first test) and c, d (second). Limit: we want each clause to decide p.
8. **CACC (8.3.3).** p_a = (¬b ∨ ¬c) ∧ d by XOR, p_b = ¬a ∧ c ∧ d, p_c = ¬a ∧ b ∧ d, p_d = a ∨ (b ∧ c). Table 8.4: eight rows, two duplicates, six tests. Each row worked backward to inputs; clauses a and c share curTemp and thresholdDiff, so setting a false (curTemp 66) breaks c, which then needs overTemp 72. One calm line: the printed test 4 keeps overTemp 70, which makes c false; 72 is needed.
9. **Predicate transformation (8.3.4).** Rewriting multi-clause predicates into nested single-clause ifs to get ACC from branch testing fails: a && b nested, PC picks (t,t), (t,f), (f,f), not CACC; ((a && b) || c) gives five S1 and two S2, simplified to the nested form; the table shows CACC rows 2, 3, 4, 6 and the predicate rows 1, 3, 4, 5, 8: neither subsumes the other.
10. **Side effects (8.3.5).** A && (B || A) where B = changeVar(A) changes A: a controllability problem with no technical answer; ask the programmer; A && (B || A) is equivalent to A.

## Examples used
- D12 s02 (the procedure, clause a's text curTemp < dTemp − thresholdDiff).
- Book 8.1.6 (p = (a ∨ b) ∧ c and its program-variable values), 8.3 Figure 8.3, Table 8.2, Table 8.3, Figures 8.4 and 8.5, Table 8.4, the six CACC tests, the 8.3.4 fragments and table, the 8.3.5 predicate.

## Tools (each earns its place; revised in the 2026-12-19 rewrite)
- **Trace panel** (test-logic `trace.panel`, twin `thermostat`): the centrepiece, three uses with the book's own input sets (PC true and false; CC all-true and all-false, short circuit visible; the six CACC tests). It answers "do my values really give this row?". Full width under the prose, so those three slides scroll a little.
- **Rows refined into values** (one-off, 8.1.6): two tests, each clause worked out (x < y → 3 < 5 → true). Replaced the one-line trace panel, which was cramped and clipped.
- **Duplicate-row table** (one tool, two uses): 8.1.6 GACC requirements and Table 8.4. Pressing a requirement lights its twin, gives its truth-table row, its test number and its inputs. Why 8 becomes 6 is an exam counting question.
- **Code pointer** (turnHeaterOn): line 26, 28 to 30, 34, 40 buttons light lines with one note each; step 1 of the procedure done on the code.
- **Clause-labelled predicate**: lines 28 to 30 with each clause underlined and lettered; step 2 done on the code.
- **Reachability toggles**: clause values in, reachability condition and "reached" per line out.
- **Step players** (row to inequalities to values): PC true, and CACC test 3 where fixing a breaks c.
- **XOR stepper** with clause chooser: p_a, p_b, p_c, p_d derived in full.
- **Rows against a nested rewrite** (one tool, two uses): a && b and ((a && b) || c); the chosen row lights its branch.
- Quick checks: reachability of line 35, overTemp for c false, what nested branch coverage misses.

## Practice
- MCQ items on reachability, internal variables, controllability, short circuit, transformation and side effects (options that bite, tags reused from ch11 where they fit).
- Problem sets: 8.1 Q6; 8.3 Q1, Q2, Q3 (typed inputs checked by the Thermostat twin), Q4 (p_c typed), Q5, Q6 (a) (typed inputs, twoPred twin), Q7 (authors' key), Q8 (patternIndex), Q9 (Quadratic), Q10 and Q11 (TriTyp, the listing written out here because the book only links it), Q12 (a) and (b). "Complete and run the tests" becomes "give the inputs and the expected result".
