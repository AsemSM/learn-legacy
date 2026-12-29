# test-practice: problem sets, paper mode, worked steps, the sketch pad and the answer kinds

The final is a paper exam of hand-worked problems from the book's exercises. This system turns one book exercise into
one **problem set**: the exercise on the left (code with the book's line numbers, a graph, a predicate, a use case, a
printed-page crop), its parts (a), (b), (c) ... on the right, one card each. Every part opens in **paper mode** (no
hints, no highlights, no checking while typing), has a **worked solution revealed one step at a time** (the last step
is the full answer), and, where typing is quick, an answer box checked by the engines (test-graph, test-logic), which
accept every correct answer and say "A different valid answer" when it is not the key's.

Template: `courses/tpdemo1/booklets/ex-7-4-3/` (exercise 7.4 Q3, the f1..f6 call graph). Copy it.
Generated follow-up template: `courses/tpdemo1/booklets/ex-7-4-3-more/`.

**Rule for every chapter:** a book set holds the book's exercise exactly as the book asks it, part for part. A generated
follow-up (a new part, a changed graph, "is it feasible?") never goes into a book set: it gets its own set, named
"<exercise>, one step further" (or similar), with `chip:'Generated set'`, `key:'here'`, `from:'new'` on its items and an
intro that says it is not in the book.

**Layout:** a problem set shows every part on one ruled page, like the paper exam (later parts lean on earlier ones);
the (a), (b), ... strip at the top is a sticky row of anchors that shows each part's status and scrolls to it. This is the
test-practice default; `booklet.layout:'pages'` would give the one-part-per-page booklet view instead.
All the kinds on one page: `courses/tpdemo1/booklets/kinds-check/` (demo only).

## 1. How a chapter writes a problem set (start here)

1. The course needs, in `course.json`:
   `"systems": ["test-graph", "test-logic", "test-practice", ...]` and `"qb": {"booklets": true, ...}`.
   Optional: `"home": {"practice": {"booklets": {"row": "Problem sets", "sub": "The book's exercises, worked on paper"}}}`
   names the row on the course home.
2. One folder per exercise: `courses/<course>/booklets/ex-<sec>-<q>/` (lowercase words and digits joined by hyphens,
   e.g. `ex-8-1-4`, `ex-7-4-3`). It holds `booklet.js` and `questions.js`. The build packs every folder with a `booklet.js`.
3. `booklet.js` sets `BOOKLET = {title, intro, booklet: {...}}`:
   ```js
   BOOKLET={
    title:'Exercise 7.4, question 3: a call graph',          // the page title and the Practice card
    intro:'One or two plain sentences: what the exercise is about.',
    booklet:{
     system:'test-practice',                                 // this shell draws the left side (required)
     group:'Problem sets', chapter:'ch7',                    // Practice lists sets under "Problem sets", by chapter
     chip:'Problem set', unit:'part', label:'The exercise', hint:'the code and the tests, kept open',
     groupLine:'One sentence under the "Problem sets" heading (the first set of the group gives it).',
     ex:'Book exercise 7.4, question 3',                     // the line at the top of the exercise
     key:'sol',                                              // 'sol' = authors' published solution, 'here' = worked out here,
                                                             // 'mixed'; or keyNote:'Key: ...' for your own words
     views:[ ... ],                                          // what the left side shows (tabs when more than one), below
     tests:{t1:{call:'f1 (0, 0)', path:['f1','f3','f5','f6']}, ...},   // optional: the exercise's tests (listed under the views)
     testsTitle:'Use the following test inputs',
     graph:{nodes:[...], edges:'f1-f2, f1-f3, ...', initial:['f1'], final:['f2','f6'], pos:{f1:[1,0], ...}}  // the worked graph
    }};
   ```
   Views (`kind`):
   - `{kind:'code', title:'Code', name:'trash.java', code:'...', start:1, nums:true, nodes:'line'}`: the book's code. `start`
     is the first printed line number; `nums:false` when the book prints none. `nodes` makes lines clickable while a
     sketch pad is open (a click adds that node): `'line'` = node id is the printed line number (the CONVENTIONS rule), or
     a map `{lineIndex: 'f1'}` (line index counted from 1 in this code). A part can point at lines with
     `<span data-wl="line:trash.java:6-8">lines 6 to 8</span>` (hover lights them, click pins them).
   - `{kind:'graph', title:'Graph', graph:{...}}` (or no `graph`: the set's `graph`), drawn by test-graph's figure.
   - `{kind:'text', title:'Predicate', html:'<p>p = a ∧ (b ∨ c)</p>'}` for a predicate, a use case or an FSM in words.
   - `{kind:'image', title:'As printed', alt:'...', src:/*page-image*/''/*end*/}`: a crop from `courses/swe326/_src/book-ex-img/`
     where the printed figure matters. Fill it with
     `python systems/test-practice/tools/page_img.py <booklet.js> <png> [<png> ...]` (stacks the crops, greyscale WebP,
     680 px wide, writes the data URI and its size between the markers). Keep it under about 80 KB; the build warns above.
   - `after:'<p>html</p>'` on the booklet adds a block under every view.
4. `questions.js` holds `QB.push({...}, {...})`, **one item per book part**, in order:
   ```js
   {id:'B-ex-7-4-3-3', part:'c', kind:'tp-tests', ansFrom:'sol',
    prompt:'<p>Find a minimal test set that achieves Node Coverage.</p>',   // the book's wording
    a:{crit:'NC', minimal:true, keys:[['t1','t2','t3'],['t1','t3','t4'],['t1','t5']]},   // the key, shape per kind (section 2)
    steps:[ 'Step 1 html', 'Step 2 html', {html:'Step with a figure', fig:{graph:'set', hl:{path:['f1','f2']}}}, 'The full answer' ],
    why:'Any of {t1, t5}, {t1, t2, t3}, {t1, t3, t4}.'}                   // the short key shown after the part is done
   ```
   - `id` is `B-<set>-<n>` and never changes once shipped (progress is saved by id). `part` is the book's letter; it
     labels the strip and the card. Split a part with two questions into two boxes of one kind (see 7.4 Q3 (e)), not two items.
   - `steps`: the worked solution, one idea per step, the last step = the full answer. Write them the way the tutor
     teaches the method (numbered moves a student repeats on paper). A step may carry a figure:
     `fig:{graph:'set' | {...}, hl:{path:[...]} | {nodes:[...], edges:[[a,b]]}}`.
   - `ansFrom`: `'sol'` (authors' solution), `'ours'` (worked out here); `from:'new'` marks a follow-up not in the book.
   - Optional `tip`: a hint shown only when paper mode is off.
   - Kinds without a quick typed check use `kind:'tp-steps'` with `a:'paper'`: steps and the self-mark only.
   - No `miss` maps are needed: every reason the checkers give carries a tag (section 3).
5. Build: `python -P tools/build.py <course>` prints `booklet sets: ex-7-4-3 (6 questions)`. It stops on a kind nothing
   registers, a bad id, a part with no key (`a`), or a `system` the course does not list.

What the student sees per part: a status word (On paper, Comparing step 2 of 4, Not right yet, Checked), the answer
box and Check, then the sunken "Worked solution" box with every step numbered and "Hidden until you ask", "Show step n",
"Show all". After the last step: "Mine matches" / "Mine had a mistake" (self-mark for paper work). Status: right at the
first check with no step shown is right; right later is "right with a retry"; "Mine had a mistake" is wrong.
Paper mode (switch on the exercise, on by default) hides `tip` and live checking.

## 2. The answer kinds (`q.a` per kind)

All graph keys default to the set's `graph` and `tests` (`graph:'set'`). Node ids are strings as written (`'f1'`, `'3'`).

| kind | for | `a` | checked by |
|---|---|---|---|
| `tp-sketch` | draw the graph | `{graph:'set', names:'set' or ['1','2',...], numbered:true, marks:true, finalWhy:'...'}` | test-graph compareGraphs semantics: missing and extra nodes and edges, wrong initial and final nodes, marked on the sketch |
| `tp-edges` | an edge list typed with given node numbers, `1-2, 2-3, 3-2` | `{graph:'set'}` or `{edges:'1-2, 2-3'}`, `numbered:true` | missing and extra edges |
| `tp-paths` | a set of paths or TRs; or one path per test | `{boxes:[{label, crit:'prime', paths?:[...], one?:true, uncovered?:true, ph, rows}]}`; short forms `{paths:[...], crit}` and `{tests:true, why:{t1:'...'}}` (one box per test, key = the test's path) | parsePaths; prime boxes with no `paths` take the engine's prime paths and test-graph checkPaths has the last word; `uncovered:true` says which tests tour a wrong pick |
| `tp-tests` | a test set that meets a criterion, minimal where asked | `{crit:'NC'|'EC'|'EPC'|'PPC', minimal:true, keys:[[...],...], tour:'direct'}` (tests from the set) | test-graph satisfies + minimal; any valid set passes, "A different valid answer" when not in `keys`; says "minimal but not minimum" |
| `tp-formula` | p_c or any formula | `{expr:'b or c', show:'b ∨ c', lhs:'p_a', of:'a and (b or c)', major:'a'}` | test-logic equiv: equivalent forms pass; names p itself, its negation, a p_c that still holds the major |
| `tp-pairs` | row pairs for GACC, CACC, RACC | `{pred:'a and (b or c)', clause:'a', crit:'CACC', all:true}` (or `all:false, pairs:[[1,5]]` for "give one pair") | test-logic pairs + pairCheck + parseRows; rows numbered all-true first |
| `tp-inputs` | concrete inputs | `{params:['x','y'], call:'f1', key:[-1,0], goal:{tours:[...]}, run:function(x,y){return {path, note}}}` or `{params, runner:'trash' (a test-logic twin) or a trace.define spec, goal:{lines, clauses, preds, ret, out}}` | `run` (a call path) or test-logic trace.check |
| `tp-steps` | worked on paper only | `'paper'` or `{note:'html'}` | self-mark |

The 7.4 Q3 set uses: (a) `tp-sketch`, (b) `tp-paths` with `tests:true`, (c) and (d) `tp-tests`, (e) `tp-paths` with two
boxes (prime paths, and the one not covered). Its generated set `ex-7-4-3-more` uses `tp-inputs` (inputs for the uncovered prime path).

### A figure on any Practice item: `fig` (design/qbank.js, 2026-12-19)
Any item kind (mcq, multi, tf, fill, order...) may carry `fig`. It is drawn under the prompt and above the options, so
an item that names a graph, FSM, truth table or listing shows it (standalone: the student has no slides or book).
```js
{id:'rev-pp-72', kind:'mcq', prompt:'<p>How many prime paths does the graph below have?</p>',
 fig:{sys:'test-graph', G:{nodes:[1,2,3], edges:[[1,2],[2,3],[3,2]], init:[1], final:[3]},
      layout:{1:[0,0],2:[70,0],3:[140,0]}, max:360},
 o:[...], a:1, why:'...', miss:{...}}
```
- Shape: `fig = {sys:'<system id>', ...opts}`. qbank calls `U1.K.use(sys).figure(host, opts)` with `opts` = `fig`
  minus `sys`, so the options are that system's own `figure` API (test-graph: `G`, `layout`, `highlight`, `walk`,
  `caption`, `notes`, `edgeLabels`, `initDir`, `max`, `maxH`; see `systems/test-graph/README.md`). The system must be
  in course.json `"systems"`. Keep `max` near 360 to 460 so the figure sits beside or above the options calmly.
- `fig` may be a list `[{sys..}, {sys..}]` for two figures side by side (e.g. two graphs to compare).
- Code and tables need no `fig`: put them inline in the prompt (`<pre class="code">` with the book's line numbers,
  or a small `<table>`).
- Write the prompt around the picture: "the graph below", never "Figure 7.2" or a bare `E = {...}` edge list.
- `QBK.figOf(host, q)` draws the same figure into any host (for a slide check that reuses an item).
- `tools/build.py` warns when a Practice prompt names a figure, a graph, an edge set or a truth table and the item has
  no `fig` and no inline `<pre>` or `<table>`.

## 3. Miss reasons and tags
Every wrong check shows one sentence per mistake and records its tag on the record (`r.mt`, counts in `r.mh`), so
"Mistakes you repeat" on Practice home works. The tags and their "That ..." reasons live in `kinds.js` (`TP_TAGS`), e.g.
`prime-subpath-kept`, `prime-missed`, `prime-cycle-missed`, `path-missing-edge`, `path-not-simple`, `trace-wrong-branch`,
`tour-misread`, `nc-node-missed`, `ec-edge-missed`, `nc-not-ec`, `not-minimal`, `graph-missing-edge`, `graph-extra-edge`,
`graph-initial-wrong`, `graph-final-wrong`, `graph-names`, `pc-is-p`, `pc-negated`, `pc-has-major`, `pc-not-equivalent`,
`pair-major-same`, `pair-not-determining`, `cacc-p-same`, `cacc-minors-fixed`, `racc-minors-differ`, `pairs-missed`,
`input-wrong-branch`. An item may override a box's tags with `tag`, `tagMiss`, `tagExtra`.

## 4. The sketch pad
Three tools in one segmented control: **Node** (click empty space for a node, named from `names` in order, else 1, 2, 3;
dragging from a node to another also draws an edge, to empty space draws a new node with the edge), **Edge** (click one
node, then the next; the same node twice is a self-loop), **Initial and final** (click a node: initial, final, both,
neither). Click a node or edge to select it: rename it in the row under the canvas, Delete (key or button), Escape
deselects, Ctrl+Z or Undo. For code exercises a click on a code line adds its node. "Or type the edges" builds the
sketch from `1-2, 2-3`. No layout or styling tools. "Check my graph" marks missing edges dashed and extra edges solid
in red with a label on the mark, flags wrong initial and final nodes on the node, and lists what is right and wrong.
"Show the worked graph" reveals the steps to the full answer, for students who drew on paper. Initial nodes get an arrow
in from nowhere, final nodes a heavy ring (as the slides and test-graph draw them). Mouse and touch (pointer events).

## 5. Inside
Files: `css.js` (styles, injected once; platform tokens only), `eng.js` (the door to test-graph and test-logic:
`tpSpec` converts a graph to test-graph's `{nodes, edges, init, final}`; small local fallbacks), `fig.js` (figures:
test-graph's `figure`, fallback SVG), `shell.js` (the exercise on the left, paper mode, the part frame and steps),
`sketch.js`, `kinds.js`, `main.js` (API). A system reaches another with `K.use(id)` at run time.
API: `use('test-practice')` gives `booklet(fig, opts)` (called by design/qbank.js), `figure`, `pad(host, o)`, `compare`,
`parsePaths`, `parseEdges`, `primes`, `satisfies`, `pred`, `equiv`, `pairs`.

Engine changes this needed (design/qbank.js, tools/build.py, design/lesson.css; backups in
`07-backups/2026-12-18-swe326-practice/`): the sheet layout (`booklet.layout:'sheet'`, or the shell's `layout` default);
a booklet may name its shell (`booklet.system`), its Practice group and
chapter, and its words (`chip`, `label`, `hint`, `unit`); `q.part` labels the strip; a kind may give default reasons
for its tags (`tags`); "Mistakes you repeat" opens a booklet item in its set; the build checks problem sets without
`files` and warns on large embedded images.

## 6. Verify
`python -P tools/build.py tpdemo1`, then open Practice, "Problem sets". The click-through used while building (wrong,
right and different valid answers, the sketch drawn with mouse events, 1600x900 and 390x844) lives outside the repo;
repeat it by hand on the template set after any change.
