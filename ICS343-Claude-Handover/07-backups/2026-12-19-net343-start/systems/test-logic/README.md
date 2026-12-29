# test-logic: logic coverage engine, figures and code trace kit

A system (plug-in) for the software testing course (SWE 326, Ammann and Offutt, 2nd ed., sections 8.1 and 8.3).
A course lists it in `course.json` `"systems": ["test-logic"]`; a chapter gets it with `var TL = K.use('test-logic')`.
Everything follows `courses/swe326/CONVENTIONS.md` (Logic and Code). Inactive clause coverage (GICC, RICC) is not
built and never shown.

Files: `engine.js` (pure, no DOM), `trace.js` (trace kit core, no DOM), `twins.js` (the book's Java examples as JS
twins), `css.js`, `figures.js` (truth table, comparator, pair matrix, flip, XOR stepper), `panel.js` (trace panel),
`main.js` (builds `API`). Tests: `node systems/test-logic/_verify/engine.test.js`.

## Engine

Every function takes a predicate as text or as the object `parse` returns. Errors are thrown as `Error` with a
plain message a student can read ("A "(" is not closed.").

### Predicates
- Operators: `¬ ∧ ∨ ⊕ → ↔` and the typed forms `not ! ~`, `and && &`, `or || |`, `xor ^`, `-> => implies`,
  `<-> <=> iff` (words in any case, whole words only). Precedence, high to low: ¬, ∧, ∨, ⊕ (book 8.1.5 sidebar),
  then →, ↔. → groups to the right (`a → b → c` is `a → (b → c)`); the others group to the left.
- Clauses (atoms) keep their text: names (`a`, `D`, `Override`), relational text (`a < b`, `m >= n*o`,
  `curTemp < dTemp - thresholdDiff`), calls (`f(z)`, `f (z)`). `!=` is relational, not negation. Parentheses around
  a single clause are dropped from its name: `(a < b)` gives the clause `a < b`, as in the slide's table header.
  The same text twice (spaces ignored) is the same clause. `true` and `false` are constants.
- Printing: binary parts in parentheses, as the slides print them; relational clauses get parentheses inside a
  formula: `((a < b) ∨ D) ∧ (m >= n*o)`.

```js
var P = TL.parse('((a < b) or D) and (m >= n*o)');
P.text                      // "((a < b) ∨ D) ∧ (m >= n*o)"
TL.clauses(P)               // ["a < b", "D", "m >= n*o"]
TL.show(P, {ascii: 'java'}) // "((a < b) || D) && (m >= n*o)"   (also ascii:'words')
```

### `table(P, opts?)`
Rows numbered from 1, all true first, counting down in binary (TTT, TTF, TFT, ...). Each row:
`{n, v: {clause: bool}, vals: [bool], p, det: {clause: bool}, infeasible}`; `det[c]` is true when c determines p in
that row (the p_c column of exercise 8.1 Q4 (c)). `opts.infeasible: [rows]` marks rows that cannot happen
(deck 11 s21: `(a > b ∧ b > c) ∨ c > a`, row 1); every check below skips them.

```js
TL.table('a ∧ (b ∨ c)').rows[3]  // {n: 4, v: {a: true, b: false, c: false}, p: false, det: {a: false, b: true, c: true}, ...}
```

### `det(P, c)`: p_c by XOR, with the slides' steps
`c` is a clause name (or its 0-based index). Returns
`{clause, head, steps: [{text, laws}], lines, final, expr, value, rows, always, never}`.
- `head` is `"p_a = p_{a=true} ⊕ p_{a=false}"` (render `_x` and `_{...}` as subscripts).
- `lines` are the slide-style lines, each starting `"= "`; `steps[i].laws` names the laws used on that line.
- `final` is the simplified p_c; `value` is `true` / `false` when p_c is a constant (`always`: c always determines p,
  `never`: c never does, so every active clause requirement for c is infeasible); `rows` are the rows where c
  determines p.
- Style (matches deck 11 s27 to s29 and book 8.1.5 line for line): one law family per line; identities with a
  constant that just appeared wait for the next line (`= b ⊕ false`, `= b`); `x ⊕ y` with no constants is expanded
  with `x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y)` as on s29. If the algebra stalls, the last line is the simplest equivalent form
  ("check it with a truth table"). Every line is checked equivalent to p_c by the tests.

```js
TL.det('a ∧ (b ∨ c)', 'b').lines
// ["= (a ∧ (true ∨ c)) ⊕ (a ∧ (false ∨ c))", "= (a ∧ true) ⊕ (a ∧ c)", "= a ⊕ (a ∧ c)",
//  "= (a ∧ ¬(a ∧ c)) ∨ (¬a ∧ (a ∧ c))", "= a ∧ (¬a ∨ ¬c)", "= a ∧ ¬c"]
TL.det('a ∧ (b ∨ c)', 'b').rows   // [2, 4]
```

### `pairs(P, c, crit, opts?)`
`crit` is `'GACC'`, `'CACC'` or `'RACC'`. Returns `[[rowTrue, rowFalse], ...]`, the major-true row first, sorted.
GACC: c true in one row, false in the other, c determines p in both. CACC: also p differs. RACC: also every minor
clause is the same. An empty list means the requirement is infeasible.

```js
TL.pairs('a ∧ (b ∨ c)', 'a', 'CACC').length  // 9 (GACC 9, RACC 3: [[1,5],[2,6],[3,7]])
TL.pairs('a ↔ (b ∧ c)', 'a', 'CACC').length  // 10 (GACC 16, RACC 4): the predicate that separates the three
```

`pairCheck(P, c, i, j)` explains one pair: `{majorDiffers, determinesA, determinesB, determinesBoth, pDiffers,
minorsEqual, minorDiff: [names], GACC, CACC, RACC}`.

### `criteria(P, rows, crit?, opts?)`
Checks a set of rows (numbers, pairs, or typed text) for `'PC' 'CC' 'CoC' 'GACC' 'CACC' 'RACC'` (one, an array, or
all when omitted). Returns `{crit, ok, trs: [{id, text, clause?, ok, by, infeasible, options?}], missing: [text],
infeasible: [text]}`. For the active clause criteria there is one requirement per clause (a pair); `options` lists the
pairs that would satisfy it. Infeasible requirements never count as missing.

```js
TL.criteria('a ∨ b', [2, 3], 'CC').ok    // true
TL.criteria('a ∨ b', [2, 3], 'PC').missing   // ["p is false"]  (deck 11 s10: CC without PC)
TL.criteria('a ↔ b', [1, 4], 'GACC').ok  // true, while PC is not met (deck 11 s17)
```

### `equiv(e1, e2)`
Logical equivalence by a truth table over the union of the clauses (for typed p_c answers):
`{equal, clauses, counter?: {clause: bool}, left?, right?}`. `TL.equiv('a and not c', '¬c ∧ a').equal === true`.

### `parseRows(text)` and `samePairs(expected, given)`
`parseRows('(2, 6), (3, 7)')` and `parseRows('2-6, 3-7')` give `{pairs: [[2,6],[3,7]], rows: [2,6,3,7], error: null}`;
`parseRows('1, 4')` gives `{pairs: [], rows: [1,4]}`. Brackets `[2,6]`, `{2,6}` and `2/6` work too; `error` is a short
message for text it cannot read. `samePairs(expected, given)` returns `{ok, missing, extra}` (order inside a pair is
ignored unless the third argument is true).

### `evalClauses(P, values)`
Concrete values for relational clauses (deck 11 s08, s09): `TL.evalClauses('((a < b) ∨ D) ∧ (m >= n*o)', {a: 5, b: 10,
D: true, m: 1, n: 1, o: 1})` gives `{clauses: {'a < b': true, D: true, 'm >= n*o': true}, p: true, row: 1, missing: []}`.
Arithmetic `+ - * / %`, comparisons `< <= > >= == != =`, names, numbers, true/false.

## Figures

Each figure takes `(host, options)`: `host` is an element or its id. It draws inside `FIGK.figure` (the calm figure
kit look, theme-aware through the `--fk-*` tokens), opens complete on the example it is given, and uses at most two
control kinds (a row of same-kind buttons is one kind). Every figure takes `caption` (HTML) and `src`. Open each on
the professor's example; there are no preset buttons. Hook them in `AFTER` like any model:

```js
var TL = K.use('test-logic');
Object.assign(AFTER, {ch11_tt: function(){ TL.truthTable('ch11-tt', {P: 'a ∧ (b ∨ c)', major: 'a'}) }});
```

| figure | what it shows | options | controls | returns |
|---|---|---|---|---|
| `truthTable` | the table in the slides' row order; choosing a major clause lights the rows where it determines p, adds the p_c column (T or blank, as in the solutions) and a note with p_c | `P`, `major` (or none), `choose` (default true), `pc` (default true), `infeasible`, `constraint`, `note` | clause buttons (press again to clear) | `{el, set(major), major()}` |
| `comparator` | two rows against the four checks (major clause differs, it determines p in both rows, p differs, minor clauses equal), then which of GACC, CACC, RACC the pair meets; differing minor cells outlined | `P`, `major`, `rows: [i, j]` | two row selects | `{el, set(i, j), rows()}` |
| `pairMatrix` | major-true rows against major-false rows; GACC, CACC or RACC keeps or removes cells; hatched rows and columns are where the major clause does not determine p; the note counts the pairs and says what the criterion drops | `P`, `major`, `crit` (default GACC), `alt: {P, major, label?}` for a second predicate | criterion buttons, predicate buttons (with `alt`) | `{el, crit(c), show(i), count()}` |
| `flip` | determination before the formula: the minor clauses are fixed by toggles, the two cards show p for major = true and major = false with the values written into p, and a line says whether the major clause made a difference | `P`, `major`, `minors: {b: true, ...}` (default: the first row where the major clause determines p) | minor toggles | `{el, set(values), values()}` |
| `xorStepper` | `det()` one line at a time with the law used on each line; opens on the last line (complete first), Back and Next step through | `P`, `c`, `choose` (adds a clause chooser, default false) | Back/Next (one kind), clause buttons with `choose` | `{el, step(n), clause(c)}` |

The pair matrix opens on `a ∧ (b ∨ c)`, which gives the same 9 pairs for GACC and CACC (3 for RACC); pass
`alt: {P: 'a ↔ (b ∧ c)', major: 'a'}` to show a split: 16, 10 and 4 pairs (checked in the tests).

## Trace kit (`TL.trace`)

Not a Java interpreter: each Java example gets a small JS twin that reports what runs, in the book's line numbers.

### `trace.define({name, title?, src, first?, numbered?, inputs, defaults?, clauses?, preds?, view?, source?, run})`
- `src`: the Java lines exactly as the book prints them; `first`: the book's number of `src[0]` (default 1);
  `numbered: false` when the book prints the code without numbers (the panel then says the numbers count its lines).
- `inputs`: `['x']` or `[{name, type: 'int' | 'boolean' | 'string', label?}]`; `defaults` gives the opening values.
- `clauses: {a: 'curTemp < dTemp - thresholdDiff'}` and `preds: {'28-30': '(a || (b && c)) && d'}` label what the
  twin reports; `view: [from, to]` limits the listing the panel shows.
- `run(inp, T)`: the twin. Call `T.at(line, {var: value})` on every executed line (variables set there),
  `T.clause(id, value, evaluated?)` for each clause (`evaluated: false` when Java's short circuit skips it; the value
  is still recorded), `T.pred(id, value)` for each decision, `T.out(text)` for printed output, `T.ret(value)` to return.
  `T.clause` and `T.pred` return the value, so they can sit inside the twin's own `if`.

```js
var R = TL.trace.define({name: 'checkIt', src: ['public static void checkIt (boolean a, boolean b, boolean c)', '{', ...],
  numbered: false, inputs: [{name: 'a', type: 'boolean'}, ...], preds: {'3': 'a && (b || c)'},
  run: function(inp, T){ T.at(3); if (T.pred('3', inp.a && (inp.b || inp.c))) { T.at(4); T.out('P is true') } else { T.at(6); T.out('P isn\u2019t true') } }});
```

### `trace.run(runner, inputs)`
`inputs` as an object or typed text (`'x = 6'`, `'6'` for one input, `'curTemp = 63, override = true'`; missing
inputs take the defaults). Returns `{inputs, lines: [executed line numbers in order], steps: [{line, vars, set}],
vars: {name: {value, line}}, clauses: {id: {value, evaluated, line, text}}, clauseLog, preds: {id: {value, line, text}},
predLog, out: [lines printed], ret, returned, error}`.

### `trace.check(runner, inputs, goal)`
Grades typed inputs. `goal`: `{clauses: {a: true, b: false}, preds: {'28-30': true}, lines: [9, 23], notLines: [11],
out: 'o is: 192' (or a RegExp), ret: true, vars: {m: 4}}`. Returns `{ok, fails: ['c (curTemp < overTemp -
thresholdDiff) is false, not true.', ...], result}`. `trace.parseInputs(runner, text)` returns `{values, error}` with
a plain error ("y is not an input of ...", "\"abc\" is not a whole number.").

### `trace.panel(host, {runner, inputs?, show?, view?, sets?, full?, caption?, onRun?})`
The Java listing with the executed lines lit, the inputs as a row of value chips (a chip flips a boolean or opens a
small field for a number; Enter keeps it, Escape cancels), and beside it (below it on a phone) the clause and
predicate values (with "not evaluated" for short-circuited clauses), the internal values at the end with the line that
set each, and the output. `show` picks parts: `['lines', 'vars', 'clauses']` (default). `sets: [{label, inputs}]`
adds a select of input sets (a second control kind). `full` (default true) puts the panel under the text at full width
on the wide layout. Returns `{el, run(inputs), result(), inputs()}`.

### Twins (`TL.twins`), checked by hand against the book in the tests
| twin | source | inputs | notes |
|---|---|---|---|
| `trash` | exercise 7.4 Q4, lines 1 to 25 | `x` | x = 0, 4, 6 give (m, n) = (0, 0), (4, 16), (4, 12); no x runs both line 9 and line 23 (the infeasible coupling pair) |
| `thermostat` | Figure 8.3, lines 6 to 61 (panel shows 23 to 45) | `setting` (dTemp, set through `setSetting`), `curTemp`, `thresholdDiff`, `override`, `overTemp`, `minLag`, `timeSinceLastRun` | opens on the PC-true test of Figure 8.4; clauses a to d with short-circuit flags; predicates `28-30` and `34` |
| `checkIt` | exercise 8.3 Q5 (unnumbered) | `a`, `b`, `c` | prints "P is true" / "P isn’t true" as in the solution's output |
| `twoPred` | exercise 8.3 Q6 (unnumbered) | `x`, `y` | z is the internal variable; clauses `z` and `x+y == 10` |
| `fragmentQ` | exercise 8.3 Q7 (unnumbered) | `A`, `B`, `C` | predicates on lines 1, 6, 11, for the edge coverage questions |

## Tests and demo
- `node systems/test-logic/_verify/engine.test.js` (add `-v` to print every 8.1 Q4 p_c): deck 11 s05 to s29, the book's
  8.1 worked examples (8.1.1, 8.1.2 with the valve constraints, 8.1.5 direct and tabular, the sidebar laws), exercises
  8.1 Q1 to Q5 against `sol-8_1.md`, Thermostat (8.3.1 to 8.3.3, Table 8.4) and exercises 8.3 Q5 to Q7 against
  `sol-8_3.md`, trash/takeOut. Disagreements with the book are in `courses/swe326/BOOK-ERRATA.md` (Logic coverage).
- Demo course `courses/tldemo1` (one slide per figure): `python -P tools/build.py tldemo1`, then
  `python -P tests/test_figures.py _build/tldemo1/index.html`, `python -P systems/test-logic/_verify/ui.py` (clicks
  every figure and checks what it shows) and `python -P systems/test-logic/_verify/shots.py <html> <out dir>`
  (screenshots at 1600x900 light and dark, and 390 px).
