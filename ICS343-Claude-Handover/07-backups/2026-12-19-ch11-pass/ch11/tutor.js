/* SWE 326 Chapter 11: tutor data. One note per AFTER hook: what the figure does, the example it opens on, and its correct values. */
var WIDGET_NOTE={
 ch11_pick:'Row picker for p = a ∨ b (rows 1 TT, 2 TF, 3 FT, 4 FF). Opens on {2, 3}: CC met, PC not met (p never false). {2, 4}: PC met, CC not met (b never true). {1, 4} meets both.',
 ch11_coc:'Truth table of ((a < b) ∨ D) ∧ (m >= n*o), 8 rows, p true in rows 1, 3, 5: the 8 CoC requirements.',
 ch11_flip8:'Flip figure on ((a < b) ∨ D) ∧ (m >= n*o), major clause a < b, opening with D = true and m >= n*o = true (the all-true CC test): p is T either way, so a < b does not determine p. With D = false and m >= n*o = true, a < b determines p (rows 3 and 7).',
 ch11_flip:'Flip figure on a ∨ (b ∧ c), major a, opening with b = false, c = true (rows 3 and 7): a determines p. a determines p whenever b ∧ c is false (p_a = ¬b ∨ ¬c).',
 ch11_amb:'Comparator on a ∨ (b ∧ c), major a, rows 3 (TFT) and 8 (FFF): major differs, a determines p in both, p differs (T, F), minor c differs. So GACC and CACC, not RACC.',
 ch11_gacc:'Comparator on a ↔ b, major a, rows 1 (TT) and 4 (FF): a determines p in both (p_a = true) but p is T in both, so GACC only. {TT, FF} meets GACC for a and b without PC.',
 ch11_cacc:'Truth table of a ∧ (b ∨ c) with major a: p_a = b ∨ c, rows 1, 2, 3, 5, 6, 7. CACC pairs for a: {1, 2, 3} × {5, 6, 7}, nine pairs. p_b = a ∧ ¬c (rows 2, 4); p_c = a ∧ ¬b (rows 3, 4).',
 ch11_racc:'Comparator on a ∧ (b ∨ c), major a, rows 2 and 6: all four checks hold, GACC, CACC and RACC. Rows 2 and 7 differ in minors: CACC, not RACC. RACC pairs for a: (1, 5), (2, 6), (3, 7).',
 ch11_pm:'Pair matrix, major a. a ∧ (b ∨ c): GACC 9, CACC 9, RACC 3. a ↔ (b ∧ c) (our own example): GACC 16, CACC 10 (drops (1,6), (1,7), (1,8), (2,5), (3,5), (4,5)), RACC 4 ((1,5), (2,6), (3,7), (4,8)).',
 ch11_valve:'Valve example: a ∧ (b ∨ c) with constraints ¬a ↔ b and ¬(b ∧ c); rows 1, 2, 5, 7, 8 infeasible, rows 3, 4, 6 feasible. CACC for a: (3, 6). RACC for a: infeasible.',
 ch11_inf:'Truth table of ((a > b) ∧ (b > c)) ∨ (c > a) with row 1 infeasible (a > b > c > a). p_{a>b} = (b > c) ∧ ¬(c > a): pair (2, 6); p_{b>c} = (a > b) ∧ ¬(c > a): pair (2, 4); p_{c>a} = ¬(a > b) ∨ ¬(b > c).',
 ch11_subs:'Subsumption graph: CoC → RACC → CACC → GACC → CC, and CACC → PC. Clicking a box lights everything it subsumes (CACC: GACC, CC, PC). GACC does not subsume PC; CC and PC do not subsume each other.',
 ch11_xref:'Static reference: xor truth table and the identities false ⊕ x = x, true ⊕ x = ¬x, x ⊕ x = false, x ⊕ ¬x = true, x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y), plus and/or identities and De Morgan.',
 ch11_xpick:'XOR stepper with a select of examples: a ∨ b gives p_a = ¬b; a ∧ b gives p_a = b; a ∨ (b ∧ c) gives p_a = ¬b ∨ ¬c; a ↔ b gives p_a = true.',
 ch11_xsub:'XOR stepper on (a ∧ b) ∨ (a ∧ ¬b): p_b = a ⊕ a = false (b never determines p, redundant); p_a = true ⊕ false = true.',
 ch11_xext:'XOR stepper on a ∧ (b ∨ c): p_b = a ⊕ (a ∧ c), expanded with x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y), = a ∧ (¬a ∨ ¬c) = a ∧ ¬c. p_a = b ∨ c. p_c = a ∧ ¬b.',
 ch11_tab:'Tabular shortcut on a ∧ (b ∨ c): p_a column T in rows 1, 2, 3, 5, 6, 7; p_b in 2, 4; p_c in 3, 4.',
 ch11_steps:'Whole procedure on a ∧ (b ∨ c): clauses a, b, c; p_a = b ∨ c, p_b = a ∧ ¬c, p_c = a ∧ ¬b; GACC a {1,2,3} × {5,6,7}, b (2,4), c (3,4); CACC the same; RACC a (1,5), (2,6), (3,7), b (2,4), c (3,4).'
};
var OPDOC={};
var SCOPE="Logic coverage (book 8.1 without inactive clause coverage): predicates and clauses, predicate coverage, clause coverage, combinatorial coverage, determination with major and minor clauses, active clause coverage and its three flavors GACC, CACC and RACC with row pairs, infeasibility (valve constraints, a > b > c > a), the subsumption graph, and p_c = p_{c=true} xor p_{c=false} with the tabular shortcut. GICC and RICC are not taught.";
