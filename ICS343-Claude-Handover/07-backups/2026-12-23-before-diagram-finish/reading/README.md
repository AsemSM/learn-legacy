# reading: the slide's words and its figure work as one instrument

A system (plug-in) for every course. A course lists it in `course.json` `"systems": [..., "reading"]` and, for term
peeks, adds `"glossary": "glossary.json"`. It is switched on per slide by plain HTML in the slide's `idea` and figure,
so search, notes, the Markdown export and screen readers still get every word. A slide without `.lk`, `.tm` or
`.beats` is untouched.

Shipped on: SWE 326 ch11 (the whole chapter: beats, notation tokens, glossary). Demo course: `courses/rddemo1`
(early copies of three slides, also `rev:loops-prime` on the graph kit). Screenshots: `python -P
systems/reading/_verify/shots_ch11.py [before.html]` writes `_shots/ch11/` and `_shots/contact-ch11.png`;
`_verify/shots.py` does the demo course.

## The problem it solves

A slide used to be two columns of reading at once: three paragraphs on the left, and on the right a figure that was a
second text column (cards with four-line descriptions, a two-line caption), plus "symbol: plain words" lists and a
Remember line. The reader had to hold everything and find, alone, which words belonged to which part of the figure.

The system does what a professor at a board does: one idea at a time, the board drawn as she talks, and her hand
pointing at the thing she names.

## The three pieces

### 1. Linked words (point at the figure)
`<span class="lk" data-ln="KEYS">words</span>` in the prose. Hover, keyboard focus or a tap lights the parts of the
figure the keys name; pointing at a figure part lights the words that name it. Two figure parts with the same
`data-ln` key light each other (a clause in the code and in the predicate).

Keys (several per span, space-separated; spaces inside a key are ignored, so `col:a<b` matches a header `a < b`):

| key | lights | works on |
|---|---|---|
| any word, e.g. `cl:x<y`, `card:code` | every element with that word in its `data-ln` | custom figures, cards, code |
| `node:4`, `edge:1,2`, `path:1,3,0,2` | nodes, edges, every node and edge of the path | SVG graphs that mark `<g data-n>` / `<g data-e>` (test-graph) |
| `row:1`, `rows:1,3`, `col:p`, `cell:1,p` | a row by its first cell, a column by its header text, one cell | any `<table>` in the figure (test-logic, chapter tables) |

A figure kit that wants other keys registers a resolver: `K.use('reading').resolver('msg', function(F, arg){ return F.q('...') })`.

### 2. Beats (one idea at a time; the board builds)
The slide's `idea` is a list of beats. Each beat is a short name and one or two sentences, plus the figure state it
needs:

```html
<ol class="beats">
  <li class="beat" data-build="card:fsm" data-show="fsm:guard pred:fsm" data-press="p is true">
    <p class="bt">In a state machine</p>
    <div class="bb"><p>The <span class="tm" data-t="guard">guard</span> on a transition ...</p></div>
  </li>
  ...
</ol>
```
- `data-show`: keys lit while this beat is current.
- `data-build`: parts this beat draws. A part some later beat builds stays faint until then, so the figure fills in
  as the reader steps.
- `data-press`: the label of a button in the figure (a kit's own control) to press when the beat opens, so the
  figure's own state follows the story.

The reader steps with Next, Back or the arrow keys (the engine asks the system first, `U1.onNav`); the Next button says
"Next step" and the line beside it names the next beat. Earlier beats fold to their name (a click reopens one), later
ones show only their name, so the whole route is in view. The Remember line appears with the last beat. "Read all"
opens every beat at once and is remembered (`u1:reading`). Coming back from the next slide opens on the last beat.
Folded text stays in the page for screen readers and find-in-page.

Phone: the figure moves above the prose and the current beat docks above the nav bar like a caption under the
board. When a beat or a tapped word lights a part that is out of view, the page scrolls so the part sits between the
top bar and the caption.

### 3. Term peeks (define before use, without symbol lists)
`<span class="tm" data-t="TR" data-v="{p is true, p is false}">TR</span>`. Hover (after a short pause), focus or tap
opens a small card: the glossary's name and plain definition, the value on this slide (`data-v`, optional) and a link to
the slide that defines it (hidden on that slide). Escape, a tap elsewhere or scrolling closes it. A word can be a term
and a link at once: `<span class="lk tm" data-t="p" data-ln="col:p">p</span>`.

The glossary is one file per course, `courses/<id>/glossary.json`, packed by `tools/build.py` as `COURSE.glossary`:
```json
{"TR": {"name": "TR, the test requirements", "def": "What a coverage criterion says the tests must make happen. ...", "home": "rev:criteria-structures"}}
```
`home` is `chapter:slide-id`. A `.tm` whose term has no entry is shown as plain text (so a missing entry never shows a
broken card).

### 4. Notation tokens (every symbol is typed, set apart and live)
Every piece of notation in prose is a token: `<span class="nt" data-k="KIND">...</span>`. Kinds:

| kind | for | looks like | lights in the figure (unless data-ln is given) |
|---|---|---|---|
| `pred` | a predicate or any formula: `((a < b) ∨ D) ∧ (m >= n*o)`, `x ⊕ y = ...` | a cool wash | `pred:<text>` |
| `cl` | one clause: `a < b`, `D` | a hairline tile | its truth-table column `col:<text>` and `cl:<text>` |
| `sym` | a named symbol or operator: `p`, `TR`, `C_p`, `p_c`, `∧` | semibold ink-blue | `col:<text>` (so `p_a` lights the p_a column) |
| `rows` | a row pair `(2, 6)` | quiet brackets | `rows:2,6` |
| `path` | `[1, 2, 4]` | quiet brackets | `path:1,2,4` |
| `set` | `{X}`, `{1, 2}` | quiet braces | `set:<text>` |
| `node` | a node id | a ring, like the graph's nodes | `node:N` |
| `val` | a concrete value: `a = 5`, `TT` | plain figures | none |

Optional attributes: `data-v` (its value on this slide, shown in the peek), `data-ln` (figure keys, replacing the
default), `data-t` (glossary key, when the text is not the key). Tokens use their own face, Atkinson Hyperlegible
Next with Noto Sans Math for the operators (slashed zero, tailed l, serifed I), loaded by the system; the same face
is applied to test-logic figures, SVG labels and any figure table with class `nt-tab`. Hover, focus or tap shows a
peek: the token, its kind, the glossary meaning (the symbol's entry, else the kind's), the value on this slide and a
link to the slide that defines it.

In a chapter, keep small helpers next to the content (export tools run chapter files without systems), as
`courses/swe326/ch11/content.js` does: `ch11_pr(h)`, `ch11_c(h)`, `ch11_s(h)`, `ch11_rw(a, b)`, `ch11_set(h)`,
`ch11_v(h)`, `ch11_tm(h, term)`, `ch11_lk(h, keys)`, `ch11_disp(h)` (a displayed line) and `ch11_beats([...])`.

### Glossary (`courses/<id>/glossary.json`)
```json
{"kinds": {"cl": {"name": "clause", "def": "A predicate with no logical operators ...", "home": "ch11:predicate-clause"}},
 "terms": {"TR": {"name": "TR, the test requirements", "def": "...", "home": "rev:criteria-structures"},
           "p_c": {"name": "p_c, where c determines p", "def": "...", "home": "ch11:pc-formula", "match": "^p_[a-z]$"}}}
```
A symbol token's key is its text with a subscript written `_x` (`p<sub>a</sub>` is `p_a`); `match` covers a family.
Add an entry the first time a chapter uses a symbol, kind or term; the build tells you when one is missing.

### The build checks it (tools/notation_lint.py)
For a course that lists `reading` in `systems`, the build warns, per slide id:
- `unmarked notation`: logic operators, comparisons, `{...}`, `[1, 2]`, `def(`/`use(`/`du(`, a subscripted letter, or
  any symbol in `courses/<id>/symbols.json` (the prose_audit list) outside a token or term (code is ignored);
- glossary gaps: a token kind, symbol token, term or symbols.json symbol with no entry.
For chapters listed in `course.json "notation"` (converted chapters, e.g. `["ch11"]`) every finding is a build ERROR, so a
converted chapter cannot regress; for the other chapters they are warnings (the conversion work list). Add a chapter
to the list when its lint is silent.
Run alone: `python tools/notation_lint.py swe326`. Goal for a converted chapter: zero warnings.

## Converting a chapter (checklist for chapter agents)
**Beats are a tool for procedures, not a slide template.** Use them only where the slide is a real procedure or a
multi-step worked example (a derivation, a step-by-step method applied to a figure). Every other slide is prose with
tokens and linked words. The owner's reason: beats "are good at explaining in sections and steps, but poor at
narrative book-writing teaching". So narrative slides (motivation, the story of why a criterion exists, comparing
ideas, a definition explained in flowing prose) stay continuous prose. The build reports each chapter's share of teaching slides with beats and warns above 35%,
and warns on a beat slide whose beats are mostly short exposition with no figure change and no worked step shown.
SWE 326 ch11 keeps beats on 4 of 24 teaching slides (valve, pc-formula, xor-extra, tabular).

1. Back up the chapter folder.
2. Build; the lint warnings list every slide with unmarked notation. That is your work list.
3. For each teaching slide: keep `idea` as prose (`ch11_prose([...])` or plain HTML); use `ch11_beats([...])` only for a
   procedure or worked example (3 to 5 beats, each with a figure change or a worked step). Mark every piece of notation as a token, link the words that name figure parts, mark first uses
   of defined words with `.tm`, and add missing glossary entries. Mark the Remember line's notation too.
4. Remove figure captions that only repeated the prose; give figure tables of notation the class `nt-tab`.
5. Build until the lint is silent, then add the chapter to `course.json "notation"` (from then on a finding fails the build); step each slide at 1600x900 and 390x844, and run the cold reader
   (`tools/cold_reader.py`, which opens every beat so it reads whole slides).

## How a chapter agent writes a slide

1. Write the story as 3 to 5 beats. Each beat: a name of 2 to 5 words and one or two sentences. Everything the slide
   says is in a beat: no paragraph before or after the list (on the phone only the current beat shows).
2. Put the figure on the diet: labels and the thing itself (code, graph, table). No description paragraphs and
   usually no caption: what a caption said goes into a beat.
3. Give the figure's parts keys. Kit figures already have them (nodes, edges, rows, columns, cells); in a custom figure
   add `data-ln="..."` to each part a sentence names, with the same key wherever the same thing appears twice.
4. Link the words that name a part (`.lk`), and set each beat's `data-show`, `data-build` and `data-press`.
5. Mark the first use of each defined word or symbol on the slide with `.tm` and add it to the glossary once. Use
   `data-v` for its value on this slide's example. Drop "symbol: plain words" lists.
6. Keep `key` (Remember) as before; it shows with the last beat.
7. Check: `python -P tools/build.py <course>`, then step the slide at 1600x900 and 390x844 (the `_verify/shots.py`
   pattern), hovering one link and opening one peek.

Authors who build HTML in JS can use `K.use('reading').lk(html, keys, term?)` and `.tm(name, value?, html?)`.

## Before and after: `ch11:pc`

Before (backup in `../07-backups/2026-12-19-reading/swe326/ch11/content.js`): prose with a symbol list, a definition box, instructions to press buttons
and the conclusion, all on screen at once beside the table; the figure had a two-line caption.
```js
idea:'<p>This section\'s running example is the predicate on the right, with three tests that give its variables values:</p>'+
  '<p class="ch11-eq">p = ((a &lt; b) ∨ D) ∧ (m &gt;= n*o)</p>'+
  ch11_sym([['P','the set of predicates under test; here just this p'],['TR','the test requirements: what the tests must make happen']])+
  ch11_def('Predicate Coverage (PC)','For each p in P, TR contains two requirements: p evaluates to true, and p evaluates to false.')+
  '<p>On the example, TR = {p is true, p is false}. Press each requirement on the right: test 1 meets the first, test 2 the second.</p>'+
  '<p>But tests 1 and 3 meet PC too, and a &lt; b and D are true in both. <b>PC never looks at the clauses.</b></p>',
```
After (`courses/swe326/ch11/content.js`, shipped): four beats; P and TR are peeks carrying their values on this
example; every piece of notation is a token; each sentence lights the columns, rows or cells it talks about; the
figure's caption is gone.
```js
{id:'pc',s:2,t:'Predicate and clause coverage',h:'Predicate coverage: make each predicate true and false',
 idea:ch11_beats([
  {t:'The running example',show:'col:a col:b col:m col:n col:o',p:'This section tests one predicate, '+ch11_s('p','','col:p')+', written above the table: '+ch11_pr('((a &lt; b) ∨ D) ∧ (m &gt;= n*o)')+'. Each row on the right is a test: '+ch11_lk('its input values','col:a col:b col:m col:n col:o')+', then '+ch11_lk('the clauses','col:a<b col:D col:m>=n*o')+' and '+ch11_s('p','','col:p')+' they produce.'},
  {t:'The criterion',show:'col:p',p:ch11_def('Predicate Coverage (PC)','For each '+ch11_p+' in '+ch11_s('P','{p}, just this one predicate')+', '+ch11_tm('TR','TR','{p is true, p is false}')+' contains two requirements: '+ch11_p+' evaluates to true, and '+ch11_p+' evaluates to false.')},
  {t:'Two tests meet it',press:'p is true',show:'cell:1,p cell:2,p',p:ch11_lk('Test 1','row:1')+' makes '+ch11_p+' true and '+ch11_lk('test 2','row:2')+' makes it false, so '+ch11_set('{1, 2}','','rows:1,2')+' meets PC. Press a requirement on the right to see which tests meet it.'},
  {t:'What PC never sees',press:'p is false',show:'cell:1,a<b cell:3,a<b cell:1,D cell:3,D',p:'But '+ch11_lk('tests 1 and 3','rows:1,3')+' meet PC too, and '+ch11_c('a &lt; b','','cell:1,a<b cell:3,a<b')+' and '+ch11_c('D','','cell:1,D cell:3,D')+' are true in both. <b>PC never looks at the clauses.</b>'}]),
 b:'<div id="ch11-wpc"></div>',after:'ch11_wpc',
 key:'PC: '+ch11_p+' true once and false once, two tests. On a program\'s branch predicates, PC is edge coverage.'}
```

## Platform hooks this system added (2026-12-19; backups in `../07-backups/2026-12-19-reading/`)
- `engine/registry.js`: `U1.onSlide(fn)` (runs after every slide renders, with `{el, s, dir, next, nextName}`) and
  `U1.onNav(fn)` (asked before Back/Next and the arrow keys change slide; returns true when it used the press).
- `engine/engine.js`: calls them (`slideHooks`, `stepNav`); `go()` records the direction.
- `tools/build.py`: packs `course.json` `"glossary"` into `COURSE.glossary`; runs `tools/notation_lint.py`; prints warnings as UTF-8.
- `tools/extract.js`: passes each slide's prose (idea, ex, key) to the build for the lint.
- `tools/cold_reader.py`: sets Read all before walking a chapter.

## Styling
Token-based: lighting uses `--rd-lit` / `--rd-fill` (default: the figure kit's current-item blue, `--fk-a`), so a lit
word and a lit part read as one mark; everything else uses theme tokens, with the v3 names first
(`--accent-tint`, `--hair`, `--faint`, `--raised`, `--body`). The classes `.lk .tm .beats .beat .bt .bb .stepper .peek`
are the hooks the v3 theme reserves (`design/redesign-2026-12/v3/v3.css` section 9); `rd-` classes are states.
Keyboard: every link, term and beat name is focusable with a visible ring; reduced motion turns off every transition
and the smooth scroll.

## Code listings in the code panel (systems/code-panel, 2026-12-19)
Book listings use web-live's code panel look through `systems/code-panel` (web-live's css.js plus a 20-line `list.js`, no runtime): add `"code-panel"` to course.json `systems`, then `var CP = K.use('code-panel')` and `el.innerHTML = CP.list(lines, {start, on, ld, fu, tags: {12: 'call site'}, show, nums})`.
Each line keeps its book number in the gutter and carries `data-ln="ln:N"`, so prose links `data-ln="ln:12"` light it as before; Java colour comes from design/hl.js. SWE 326 ch7 (`ch7_list`) is the first user.
To switch a chapter, make its own listing helper return `CP.list(...)` (see courses/swe326/ch7/widgets.js `ch7_list`); a static `<pre class="code">` in a question card can stay as is.
2026-12-20: SWE 326 rev, ch8, ch11 and ch12 switched too (their helpers `rev_code`, `ch8_code`, `ch12_code` now return `CP.list`; in content.js they fall back to a plain `<pre>` because the build's text extractor stubs `K.use`). New options: `key:'line:'` (data-ln prefix, `false` for none), `keys:{n:'calls'}` (extra keys on a line), `html:true` (lines already HTML, e.g. linked clause spans), `gut:{n:'7'}` (gutter label in place of the number), `cls` (a chapter class; put it first in the chapter's CSS selector, e.g. `.rev-pre.wl-cv.cp`).
Long lines now wrap instead of scrolling sideways: the number stays on the first visual line in its own gutter, and the rest hangs 4ch past the line's own indent (capped at 20ch).
