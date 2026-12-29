# test-graph: graph coverage engine and figures (SWE 326)

A system (plug-in) for the software testing course. A course lists it in `course.json` `"systems": ["test-graph"]`; a
chapter gets it with `var TG = K.use('test-graph')`. Everything follows the book (Ammann and Offutt, 2nd ed., ch 7)
and the professor's decks 4 to 7; `_verify/engine.test.js` checks every function against them (run `node
systems/test-graph/_verify/engine.test.js`).

Files: `engine.js` (pure engine, no DOM, `TGE`), `figures.js` (SVG figures on the figure kit, `TGF`), `main.js` (API).
The engine also runs alone in node: `new Function(fs.readFileSync('engine.js','utf8')+'\nreturn TGE;')()`.

## Conventions the engine follows
- Paths are arrays of node ids: `[1, 2, 3]`. Node ids are numbers or strings (`'S1'`, `'f1'`). `TG.fmt(p)` writes `[1, 2, 3]`.
- Simple paths are listed by length, length 0 first. Each path of one length is extended in table order, with successors
  in the order the edges are given (give edges in the slide's order to get the slide's table).
- Marks, exactly as deck 4 s24 prints them: `*` = the path is a cycle (first node = last node); `!` = the path cannot be
  extended (the last node has no successor, or every successor is already in the path and is not its first node).
  CONVENTIONS.md says "`!` = ends at a final node"; that is wrong when a final node has outgoing edges (Figure 7.2:
  9 is final and goes to 6). The book's Figure 7.10 table prints `[3, 4, 2, 6, 7]` with no mark; the rule and the
  deck give `!` (logged in BOOK-ERRATA.md).
- Prime path = a marked path that cannot be extended at its start either (= not a proper subpath of another simple path).
- Every rotation of a loop is its own prime path (the book lists `[2,3,4,2]`, `[3,4,2,3]`, `[4,2,3,4]`).
- TR labels: NC `'4'`, EC `'(1, 2)'`, EPC/PPC `'[1, 2, 3]'`, AUC `'(1, 4)'` or `'(1, (3,4))'` (a use on an edge, as deck 6),
  ADC `'du(1, x)'`. With several variables the label starts with `x: `.
- Data flow: defs and uses sit on nodes; uses in a decision sit on the edges leaving it (`edgeUses: {'3,4': ['i']}`).
  A use listed at a node that also defines the variable is a use BEFORE the def (`i++`): the book counts only global
  uses, so a node never pairs with itself except around a loop (`[10, 3, 4, 10]`).
- Touring: `'direct'` (q is a subpath of p), `'sidetrip'` (every edge of q in p in order; a loop leaves and comes back
  to the same node), `'detour'` (every node of q in p in order). For data flow a sidetrip must be def-clear and
  detours are not used.

## Engine API (all pure; throw `Error` with a plain sentence on bad input)

### `TG.graph(o)` -> G
`o = {nodes, edges:[[a,b],...], init:[...], final:[...], defs:{node:[vars]}, uses:{node:[vars]}, edgeDefs?, edgeUses:{'a,b':[vars]}, labels?:{node:'text'}, edgeLabels?:{'a,b':'text'}, title?}`.
`nodes` may be left out (taken from edges). `init` defaults to nodes with no predecessor, `final` to nodes with no
successor. Every function below also accepts the plain object `o` in place of G.
```js
var G = TG.graph({nodes:[0,1,2,3,4,5,6], edges:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,6],[4,6],[4,5],[5,4]], init:[0], final:[6]});
```

### Paths
- `TG.isPath(G, p)`, `TG.whyNotPath(G, p)` -> `null` or `'There is no edge from 4 to 2.'`
- `TG.isTestPath(G, p)`, `TG.whyNotTestPath(G, p)` -> `null` or `'A test path ends at a final node; 1 is not final.'`
- `TG.simplePaths(G)` -> all simple paths in table order. `TG.primePaths(G)` -> the prime paths in table order.
- `TG.primeSteps(G)` -> the book's table:
  `{count, primes, levels:[{len, rows:[{n, path, mark:'!'|'*'|'', prime, why:'end'|'start'|'', by}]}]}`.
  `why:'end'` = can still be extended at its end (no mark); `'start'` = marked, but extends at its start; `by` = the
  first prime path (table order) that contains the row.
```js
TG.primeSteps(G).count            // 38 (deck 4 s23)
TG.primePaths(G).map(TG.fmt)      // 9 prime paths (deck 4 s25)
```

### Test requirements and satisfaction
- `TG.tr(G, crit, {v, paths})` -> `[{label, path, paths}]`. `crit`: `'NC'`, `'EC'`, `'EPC'`, `'PPC'`, `'SPC'` (with
  `paths`), `'CPC'` (throws on a graph with a loop), `'ADC'`, `'AUC'`, `'ADUPC'` (data flow: `v` = one name or a list;
  without `v`, every variable). Data-flow TRs are `{label, v, def, use?, paths}`: met when any one of `paths` is toured.
  EC and EPC follow "length up to 1/2": an edge only appears in EPC if no edge pair contains it (so normal graphs give
  the slides' lists exactly).
- `TG.tours(testPath, req, {G, v}?)` -> `'direct' | 'sidetrip' | 'detour' | null`, the strictest way p tours q.
```js
TG.tours([1,2,3,2,4,6,1,2,4,5,6,1,7], [3,2,4,5,6])   // 'sidetrip' (7.2.2 Q5d)
TG.tours([1,2,3,4,5,2,6], [1,2,6], {G:GIII, v:'x'})  // null: the sidetrip redefines x at 4 (7.2.3 Graph III)
```
- `TG.satisfies(G, tests, crit, {tour:'direct'|'sidetrip'|'detour', v})` ->
  `{ok, tr, met:[bool], missing:[labels], perTest:[[labels]], cover:[[how per TR per test]], bad:[{i, why}], tests}`.
  `tests` is a list of paths or typed text. `crit` may also be a TR list (from `tr`, filtered, e.g. without an
  infeasible TR). Tests that are not test paths are listed in `bad` and ignored. Default tour is `'direct'`.
```js
TG.satisfies(G, '[0,1,2,3,6] [0,2,4,5,4,6]', 'EPC').missing   // ['[0, 2, 3]','[1, 2, 4]','[2, 4, 6]','[5, 4, 5]']
```
- `TG.minimal(G, tests, crit, o)` -> `{minimal, ok, removable:[test indexes that can go], missing}`.
- `TG.minimumSize(G, crit, {tour, maxLen})` -> `{size, tests, untourable, maxLen}`: the fewest test paths, searching
  every test path up to `maxLen` edges (default 2 x nodes + 2). For small graphs only.

### Data flow
- `TG.duPairs(G, v)` -> `[{v, def, use, at:'node'|'edge', label:'(1, (3,4))', paths}]`, one per def location and use
  location (deck 6 s11 lists them this way). `use` is a node id or an edge `[a,b]`.
- `TG.duPaths(G, v)` -> the distinct du-paths of v (simple, def-clear).
- `TG.vars(G)` -> every variable named in defs and uses.
```js
TG.duPaths(stats, 'i')     // [2,3,4] [2,3,5] [4,3,4] [4,3,5] [5,6,7] [5,6,8] [7,6,7] [7,6,8] (deck 6 s12)
```

### Coupling (7.4)
`TG.coupling({units:{name: graph}, calls:[{caller, node, callee, actuals:[...], formals:[...], returns?:{from, to}, returnNodes?}], globals?:[names]})`
-> `{lastDefs:[{unit, v, node, call, kind}], firstUses:[...], pairs:[{from:{unit,v,node}, to:{unit,v,node}, call, kind:'param'|'return'|'global', label}]}`.
Units are graphs whose nodes are the book's line numbers. The callee's entry is its initial node (where the formals
are defined); its returns are its final nodes unless `returnNodes` is given. The call site node defines the variable
that receives the return value (the transfer, not a use). A decision's edge uses count as a use at the decision node.
Labels are `(trash(), m, 5) → (takeOut(), a, 19)` (the book prints a dash between the triples; we use an arrow).
The engine lists structural pairs only: feasibility (like trash's n at 9 to b at 23) is for the key to state.
```js
TG.coupling({units:{trash:T, takeOut:O}, calls:[{caller:'trash', node:12, callee:'takeOut', actuals:['m','n'], formals:['a','b'], returns:{from:'e', to:'o'}}]})
```

### Checking typed answers
- `TG.parsePaths(text, G?)` accepts `[1,2,3]`, `1 2 3`, `1-2-3`, `1,2,3`, `(1,2)`, arrows, one per line or separated
  by `;`; several bracketed paths on one line; a leading `t1 =` or `t1:` is dropped. With G, tokens map to node ids.
- `TG.checkPaths(G, listOrText, crit, {v})` grades a typed list against the key. `crit`: `'NC'`, `'EC'`, `'EPC'`,
  `'PPC'`, `'SIMPLE'`, `'DU'` (du-paths of `v`). Order never matters; every loop rotation is its own path (as the book).
  Returns `{ok, correct, missing, extra, invalid, messages:[{index, path, msg}], first, text}`; `text` is the first
  mistake in plain words, e.g. `'[4, 2]: There is no edge from 4 to 2.'`, `'Node 3 repeats inside the path.'`,
  `'This path can still be extended at its start: [3, 4, 2, 6, 7] is still a simple path.'`,
  `'[2, 6, 7] is a subpath of [1, 2, 6, 7], so it is not prime.'`, `'A prime path starting at 1 is missing.'`,
  `'[4, 2, 3, 4] is missing: a loop is listed once from every node on it.'`,
  `'x is defined again at node 4, so the path is not def-clear.'`. For NC a single typed line `1 2 3` counts as nodes.
- `TG.compareGraphs(key, answer, {numbered})` compares a drawn graph with the key's structure.
  `numbered` (default true): nodes match by id; `numbered:false`: the best matching by structure (labels must agree
  where both have them). Returns `{ok, map:{keyId: answerId|null}, missingNodes, extraNodes, missingEdges (key ids),
  extraEdges (answer ids), init:{missing, extra}, final:{missing, extra}, messages}`. Grouping mistakes are named:
  `'Node 3 is missing: in the key, 2 goes to 3 and then to 4. Its statements may be merged into 2 or 4.'`.

## Figures (SVG on the figure kit; theme-aware; each opens complete)
Graphs are drawn like deck 4 and the book: circles with the node id, a short arrow into each initial node, a heavy
ring on each final node (the slides and the book both use a heavy ring, not a double circle), open arrowheads,
two-way edges bent apart, self-loops on the free side, edges that would cross a node bent around it (to the outside).
Colours: the requirement or current item in `--fk-a` (blue), a test path in `--fk-b` (amber), a miss in `--fk-hit`.
All figures stay under 700 px at 1180 to 1600 px wide (test_figures) and stack at 390 px. Hosts are an element or its id.

`layout` is `{node: [x, y]}` in any units (slide pixels work: read them off `_src/slides/img/Dnn/sNN.png`); the
figure keeps the proportions and scales so the closest two nodes sit about 70 units apart. Without `layout`, nodes
are layered top to bottom from the initial nodes (back edges ignored for the layers).
Shared options: `caption` (html), `src` (the slide or book figure), `notes:{node:'text'}` (small text beside a node;
`\n` for lines; `noteSide:{node:'left'}`), `edgeLabels:{'a,b':'text'}` (or `G.edgeLabels`), `initDir:{node:'left'}`,
`max` (figure width in px), `maxH` (graph height in px).

| call | shows | controls |
|---|---|---|
| `TG.figure(host, {G, layout, highlight, walk})` | the graph; `highlight` = `{path, nodes, edges, role:'a'|'b'|'hit'|'ok', dimRest}` or a list; `walk` = a test path drawn dashed and numbered beside the edges | none. Returns `{set(highlight), walk(path)}` |
| `TG.primeStepper(host, {G, layout})` | the graph beside the simple-path table by length (deck 4 s24 columns) with `!` and `*`; opens on the last step: non-prime paths struck out, prime paths bold. Clicking a path lights it on the graph and says why it is marked, struck (with the prime path that contains it lit) or prime | Back/Next (one kind), rows. Returns `{go(step), select(path)}` |
| `TG.matrix(host, {G, layout, tests, crit, v, tour, names})` | TRs down, tests across: `+` direct, `+!` sidetrip, `+d` detour, `#` = tests counted; a sentence under it says whether every TR is toured and whether the set is minimal. Clicking a cell lights the test path (amber) and the TR inside it (blue). The test buttons leave a test out: TRs that lose their last test turn red | test buttons (one kind), cells. Returns `{toggle(i), select(r, t)}` |
| `TG.tourFigure(host, {G, layout, req, paths, names, v})` | one copy of the graph per test path (deck 4 s27): the requirement heavy, the test path dashed and numbered, the verdict as the heading | none |
| `TG.dataflow(host, {G, layout, v, path})` | the graph with def/use notes for v (defs named `x1, x2` in node order), a strip of the path with the current def under each node, the du-pairs toured so far and a sentence for the current node. Opens at the end of the path | Back/Next (one kind), strip cells |

```js
TG.figure('ch-g', {G:D4, layout:{0:[147,287],1:[82,355],2:[147,430],3:[80,505],4:[208,505],5:[245,573],6:[147,600]},
  highlight:{path:[0,1,2,4,5,4,6]}, caption:'...', src:'Deck 4, Finding Prime Test Paths Example'});
TG.primeStepper('ch-pp', {G:D4, layout:L});
TG.matrix('ch-m', {G:F710, crit:'PPC', tests:'[1,2,3,4,2,6,7] [1,2,3,4,2,3,4,2,6,7] [1,2,6,7] [1,5,7] [1,5,5,7]'});
TG.tourFigure('ch-t', {G:S27, layout:L27, req:[0,1,2,4,5], paths:'[0,1,2,4,5] [0,1,2,3,2,4,5] [0,1,2,3,4,5]'});
TG.dataflow('ch-df', {G:STATS, layout:LS, v:'i', path:[1,2,3,4,3,4,3,5,6,7,6,8]});
```
Every example above runs in the private demo course `courses/tgdemo1` (build `python -P tools/build.py tgdemo1`;
screenshots: `python -P systems/test-graph/_verify/shots.py <out-dir>`).

## Verify
- `node systems/test-graph/_verify/engine.test.js`: 126 checks against deck 4 (s18, s20, s22, s24, s25), deck 6
  (Stats s11 to s13), deck 7 s08, book Figures 7.2 and 7.10, Tables 7.3 and 7.4 (patternIndex), the Quadratic
  coupling list, and the authors' solutions for 7.1, 7.2.2, 7.2.3, 7.3 and 7.4 Q3. Keys marked "worked here" are
  instructor-only in the solutions (7.2.3 Graph II, 7.3 Q1, 7.4 Q4).
- Disagreements found are in `courses/swe326/BOOK-ERRATA.md`.
