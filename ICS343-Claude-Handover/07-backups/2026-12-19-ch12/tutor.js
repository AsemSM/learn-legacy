/* SWE 326 Chapter 12: tutor data. One note per AFTER hook: what the figure does, the example it opens on, and its correct values. */
var WIDGET_NOTE={
 ch12_p816:'Trace panel for p = (x < y || done) && list.contains(str) (book 8.1.6). Sets: PC true x 3, y 5, done true, list [Rat Cat Dog], str Cat (a, b, c true, p true); PC false x 0, y 7, done true, list [Red White], str Blue (c false, p false).',
 ch12_inf:'Truth table of (a ∨ b) ∧ c with rows 2, 3, 6 struck as infeasible, major c. p_c = a ∨ b. RACC pairs for c were (1,2), (3,4), (5,6), all now infeasible; CACC pairs (1,4) and (5,4) remain.',
 ch12_chain:'Static chain: program inputs → complex function → table[index] → internal variable X → decision. The tester works right to left.',
 ch12_reach:'Reachability toggles for Thermostat clauses a, b, c, d. 28-30 always reached; 34 when (a || (b && c)) && d; 35 when that and b; else (42) when ¬d ∨ (¬a ∧ (¬b ∨ ¬c)). Opens all true.',
 ch12_dt:'Static: setSetting(MORNING, WEEKDAY, 69), setPeriod(MORNING), setDay(WEEKDAY) before turnHeaterOn; line 26 reads dTemp = 69 for clause a.',
 ch12_pcb:'Step player, PC true worked backward: dTemp 69; a: thresholdDiff 5, curTemp 63 (63 < 64); b: override true; c: overTemp > 68, 70; d: minLag 10, timeSinceLastRun 12; expected true.',
 ch12_pct:'Thermostat trace panel opening on the PC true test (setting 69, curTemp 63, thresholdDiff 5, override true, overTemp 70, minLag 10, timeSinceLastRun 12): a, b, c, d true, returns true. timeSinceLastRun 8 makes d false and the result false.',
 ch12_ccs:'Thermostat panel with two sets: all true (63, 5, true, 70, 10, 12): b and c not evaluated (short circuit). All false (66, 5, false, 67, 10, 8): c and d not evaluated; returns false.',
 ch12_det:'Truth table of (a ∨ (b ∧ c)) ∧ d with a p_c column; p_a = (¬b ∨ ¬c) ∧ d, p_b = ¬a ∧ c ∧ d, p_c = ¬a ∧ b ∧ d, p_d = a ∨ (b ∧ c).',
 ch12_t84:'Table 8.4: CACC rows for Thermostat. a: T t f t, F t f t; b: f T t t, f F t t; c: f t T t, f t F t; d: t t t T, t t t F. Duplicates: a-false = c-false (test 2), b-true = c-true (test 3). Six tests numbered 1 to 6. Opens on row 5 (c true).',
 ch12_cb:'Step player for CACC test 3 (f T t t): curTemp 66 makes a false, overTemp 70 would make c false (66 < 65), so overTemp 72; override true; timeSinceLastRun 12; expected true. Test 4 (f F t t) same with override false, expected false.',
 ch12_ct:'Thermostat panel with the six CACC tests (setting 69, thresholdDiff 5, minLag 10): 1 curTemp 63, override T, overTemp 65, tslr 12 → true; 2 curTemp 66, T, 65, 12 → false; 3 66, T, 72, 12 → true; 4 66, F, 72, 12 → false (the book prints overTemp 70, which makes c false); 5 63, T, 70, 12 → true; 6 63, T, 70, 8 → false.',
 ch12_tx:'Transformation figure for ((a && b) || c): CACC rows 2, 3, 4, 6; PC on the simplified nested rewrite rows 1, 3, 4, 5, 8. Choosing a row lights its branch through the nested code. Opens on row 1.',
 ch12_se:'Static: truth table showing A && (B || A) equals A, and a three-line trace where B = changeVar(A) changes A between its two reads.'
};
var OPDOC={};
var SCOPE="Logic coverage for source code (book 8.1.6 and 8.3): refining truth assignments into program values, extracting predicates and abbreviating clauses, reachability conditions, internal variables and controllability (dTemp in Thermostat), PC, CC and CACC tests for Thermostat worked backward to inputs with expected results, short-circuit evaluation, duplicate CACC rows, predicate transformation (nested ifs do not give ACC), and side effects in predicates. GICC, RICC and MUMCUT are not taught.";
