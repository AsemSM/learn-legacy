# SWE 326: book and solution errata

Places where the textbook (Ammann and Offutt, 2nd ed.), the authors' student solutions or the slides disagree with the
book's own definitions. Each entry says what is printed, what is right, and how it was checked. Append; do not rewrite.

## Graph coverage (checked by systems/test-graph/_verify/engine.test.js, 2026-12-18)

1. **Book 7.2.1, Figure 7.10 table, length 4.** The book prints `32) [3, 4, 2, 6, 7]` with no mark, in the table and
   again in the list of prime paths. The path ends at node 7, which has no outgoing edge, so by the book's own rule it
   gets `!` (as `[1, 2, 6, 7] !` and `[4, 2, 6, 7] !` one row above). Deck 4 s24 marks every such path `!`. A
   printing slip; no answer changes (it is prime either way).
2. **Solutions 7.1 Q2.** "[5, 9, 5, 10] is not a test path because it does not start in an initial node." It is not a
   path at all: Figure 7.2 has no edge from 9 to 5 or from 5 to 10. A correct example: `[5, 9, 6, 10]` (starts at 5,
   which is not initial). The second example `[2, 5, 9, 5]` has the same problem (no edge 9 to 5); `[2, 5, 9, 6]` works
   (ends at 6, which is not final).
3. **Solutions 7.2.2 Q4(c).** "Note that the edge pair [3, 2, 3] is not toured by the single test path given." True, but
   `[1, 2, 4]` is not toured either: `[1, 2, 3, 2, 4]` never goes from 2 straight to 4 after 1. Edge-pair coverage
   misses two pairs, not one. The answer to (d) does tour both.
4. **CONVENTIONS.md (not the book), prime path marks.** The draft says `!` marks a path that "ends at a final node".
   The book and deck 4 mark `!` when the path cannot be extended (no successor of the last node keeps it simple). The
   two differ when a final node has outgoing edges (Figure 7.2: final node 9 goes to 6, so `[1, 5, 9]` is extended).
5. **Deck 6 s10 and s12 (slides, Stats).** s10 lists `use(8) = {varsum, length, var, mean, med, var, sd}` and s12 gives
   var and sd a du-pair `(8, 8)` "No path needed". s09 (and the book's rule that only global uses count, 7.3.2) has
   `use(8) = {varsum, length, mean, med}`: var and sd are defined and then used inside node 8 (local uses), so they
   have no du-pairs. The engine follows s09; every other du-pair and du-path on s11 to s13 matches (12 unique du-paths).

## Logic coverage (checked by systems/test-logic/_verify/engine.test.js, 2026-12-18)

1. **Book 8.1.5, tabular shortcut, a ∧ (b ∨ c).** "The same is true when b is true and c is false (rows 2 and 6) and
   when b is false and c is true (rows 2 and 6)." The second pair is rows 3 and 7 (TFT and FFT); rows 2 and 6 are
   TTF and FTF. The p_a column below the sentence is right (rows 1, 2, 3, 5, 6, 7).
2. **Book 8.3, Table 8.2 text, reachability of the else branch.** The book simplifies `!((a || (b && c)) && d)` to
   `!c || (!a && (!b || !d))`. That swaps c and d: by De Morgan it is `!d || (!a && (!b || !c))`. Counterexample:
   a = T, b = T, c = F, d = T makes the predicate true (the if branch runs), yet the printed form is true through `!c`,
   claiming the else branch runs. The text also says the else part goes "to line 42" while Table 8.2 lists it as
   line 40 (the `else` itself); line 42 is the first statement of the else block.
3. **Book 8.3.3, CACC test 4 for Thermostat.** Test 4 should be `f F t t` (b false, c true). It sets curTemp = 66,
   thresholdDiff = 5, override = false, overTemp = 70, and its note says "Setting thresholdDiff to 5 makes clause c
   true". But c is `curTemp < overTemp - thresholdDiff` = 66 < 65 = false, so the test is `f F f t`, where b does not
   determine the predicate (p_b = ¬a ∧ c ∧ d is false): the six tests do not satisfy CACC for b. Fix: overTemp = 72
   (as in test 3), which gives 66 < 67 = true. The other five tests give their printed truth assignments.
4. **Book 8.3, the predicate as listed at the start of the section.** The text writes clause d as
   `timeSinceLastRun.greaterThan (minLag)` and clause b as `Override`; Figure 8.3 (the code, lines 28 to 30) has
   `timeSinceLastRun > minLag` and `override`. The deck and the trace twin follow Figure 8.3.

## Graph coverage (lead, from the revision chapter, 2026-12-18)
- **Deck 6, computeStats "38 du-paths".** The count includes six pairs for i, such as (2,7), that have no def-clear path (node 5 redefines i). The table holds 32 du-paths, 12 distinct. The revision chapter teaches the rule and says this in one calm line; no key depends on 38.
- **Authors' solutions, 7.2.3 Graph I part (d).** Says "node 0" and "node 3" where it means nodes 1 and 4. No key depends on it.

## Logic coverage (ch11 author, 2026-12-18)
- **Deck 11 s13, "Only the first clause counts!"** For the CC test ((5 < 10) ∨ true) ∧ (1 >= 1*1) the line is true only as Java evaluates the ||: once a < b is true, D is skipped. By determination (flip one clause, watch p) neither a < b nor D decides p in that test; only m >= n*o does (p_{a<b} = ¬D ∧ (m >= n*o) is false there). ch11 teaches the flip and mentions the short-circuit reading in one sentence.
- **Book 8.1 intro vs the 8.1.5 sidebar, operator precedence.** The intro says the precedence follows the listed order ¬, ∧, ∨, →, ⊕, ↔ (so → above ⊕); the sidebar gives ∧, ∨, ⊕ and the test-logic engine uses ¬, ∧, ∨, ⊕, →, ↔. They differ only for an unparenthesised mix of → and ⊕, which no slide or exercise uses. ch11 states only "¬, then ∧, then ∨; parentheses settle the rest".

## 7.4 (deck 7, logged 2026-12-19 by the ch7 pass)
- Q1(b) solution prints line 70 twice; the third toString call is on line 71.
- Q1(d) rollover counts: with the book's code line 37 first runs on the 780th UP (720 with the solution's own listing); one DOWN from 0:00 runs line 48, not 42; line 46 first runs on the 61st DOWN.
- The authors place the first-use of each returned object at the call site (lines 82, 88, 94); the deck follows that and says so.

## 7.5 (deck 8, logged 2026-12-19 by the ch8 pass)
- No published keys to compare: every part of 7.5 Q1 and Q2 is "Instructor Solution Only". All keys are worked out here and checked by `ch8/_verify/keys.js` (queue simulation, thermostat transitions, test-graph coverage).
- Deck 8 s21 rolls the Watch hour over with `if (hour >= 12) hour = 0;`, which would show 0:xx on a 12-hour watch and contradicts the 12:00 / 01:00..11:59 groups of s28 and the book's specification ("hours from 1 to 12"). The deck shows the book's `if (hour > 12) hour = 1;` with one calm caption.
- Deck 8 s06 prints `write(f)` in rule 3 and `close(f)` in rule 5 (the methods are `write(t)` and `close()`); the book's own list prints `close (String fName)`. The deck uses `open(f)`, `write(t)`, `close()` throughout.
- The exercise text differs between printings: Q1(d) "Show the reachable states in a drawing" vs "Draw the reachable states in a graph ... indicate size, front, and back"; Q1(f) "Define a small test set ... Implement and execute" vs "Define, implement in JUnit, and execute". The problem set follows the printed book page shown in its "As printed" tab.
- Deck 7 Example 1 writes the def as X = 14 but the call as G (x); the deck uses lowercase x throughout so it reads as one variable (cold reader snag, 2026-12-19).

## 8.3 exercises (ch12 problem sets, 2026-12-19)
- Checked against `sol-8_3.md`: Q5 (c) output and Q7 (a) to (c) agree with the engine and the twins; no key disagrees. Q1 to Q4, Q6, Q8 to Q11 and Q12 (b) are instructor-only, so worked out here; Q6 (b) RICC and Q12 (c) MUMCUT are out of scope and left out.
- Q8 calls the Chapter 7 program "index()"; the program (and the authors' solutions) is patternIndex(). Q9 says Quadratic is "in Chapter 7"; the solutions say Chapter 6; the listing is Figure 7.32. The sets name the programs and show the code, so neither matters to a key.
- Q10 and Q11 refer to a numbered TriTyp on the book website that the sources do not hold. The sets write triang() out (comments removed) and number it from the method header; line numbers will differ from the authors' file.
- Q12: the original isSatisfactory() is only on the book website; the set writes it as `return (good && fast) || (good && cheap) || (fast && cheap);` ("pick any two").
- **Book 8.3.4, the mechanical rewrite of ((a && b) || c).** The text says it has "five occurrences of S1 and two of S2"; the printed fragment has eight leaves, five S1 and three S2 (rows a¬b¬c, ¬ab¬c, ¬a¬b¬c). The deck says five and three.
