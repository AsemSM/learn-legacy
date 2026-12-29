# Recipe: one SWE 316 chapter (from ch8, Singleton)

Read this plus `BRIEF-SWE316.md`. ch8 is the worked reference: copy from it, don't reread `docs/BRIEF-NEW-CHAPTER.md` or ICS 343 chapters.

## Files (only edit your `courses/swe316/<ch>/`)
`chapter.json` (scaffold is fine; set `short`, `title`, `tutor.focus`, `tutor.numbers`; no `ops` export if nothing to compute),
`content.js` (LESSON + S), `widgets.js` (CSS + hooks), `tutor.js` (WIDGET_NOTE one per hook, OPDOC={}, SCOPE), `questions.js` (QB_INFO + QB).
All files share one scope, concatenated in `files` order; function declarations hoist, so content.js may call helpers from widgets.js.
Prefix every top-level name, host id, hook and CSS class with your chapter id (`ch9_`, `ch9-`).

## Sources worth reading
- `_src/L<nn>.md` gives slide text; "[picture]" is usually CODE. Get it from the pptx: `SWE 316 Software Design and Construction/Lectures/*.pptx`.
  Unzip to the scratchpad, map `ppt/slides/_rels/slideN.xml.rels` to `media/imageK.png`, paste the key images into 2 or 3 contact sheets with PIL, and Read those (cheap).
  Slide text boxes the md missed: regex `<a:t>` in `ppt/slides/slideN.xml` (ch8's intent text was only there).
- Activity folders `SWE 316 .../Activity - <Pattern> - ...` (PDF + .java): include as a teaching slide with worked solution + a QB item with `act`.
- Self-contained slides: readers never saw the sheet, the posted files or the lecture. Open an activity slide with the situation (who needs what and why), let the requirements follow, then "Here is one way to build it"; no "Task (class activity)", "posted X.java", "the lecture lists" (see BRIEF "Self-contained slides").
- `_src/swe316-past-questions.md`: `grep -n "Covers:.*<nn>"` finds your items; also grep the pattern name.

## Slides (content.js); see ch8 content.js lines 24-270
```js
{id:'intent',s:1,t:'Why only one object',h:'The intent, word for word',idea:'<p>..</p>',b:'<div id="ch8-uml"></div>',after:'ch8_uml',ex:'..',key:'One plain sentence.'},
{id:'check-intent',s:1,t:'Check · Intent',h:'..',q:'..',o:['a','b','c','d'],a:0,why:'..',whyNot:{1:'..',2:'..',3:'..'},hint:'..',src:'Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 4'},
{id:'finish',s:7,t:'Finish',finish:true}
```
- First slide `hero:true`, `s:0`. Section list in `LESSON.sections`, last one 'Mixed review'. ids: lowercase-hyphen, never rename after the first build (build writes `ids.lock.json`; "new slide id" warnings on the first build are normal).
- ch8 shape that worked: start, journey (story + one figure), concept-index (table idea -> home slide title), sections, summary table, mixed checks, finish. 30 slides, 8 checks.
- Checks: `whyNot` for every wrong index. Keep option text short: long `<code>` options overflow at 390 px (test_course fails `overflow`). Put shared code in `q`, not in options.
- Steps: put `steps:[{show:html,why:html}]` on the slide and call `stepPlayer(host, s.steps)` from the hook; the player opens on the whole figure (complete-first passes automatically).

## Helpers to copy
- content.js 15-18: `ch8_code(lines, hlIdx)` makes `pre.code` with highlighted lines (`.hl`); `ch8_jrow/ch8_JHEAD` two-thread table row (Thread 1, Thread 2, value column); `ch8_tr(a,b)` two-column trace row. Their CSS is widgets.js lines 6-27 (`.ch8-row`, `.ch8-trace`, `.ch8-t1/.ch8-t2` thread colours).
- widgets.js 30-37: `ch8_fig(id,{vb,title,desc,caption,src,svg})` = static kit figure from an SVG string; `ch8_box`, `ch8_t`, `ch8_ARROW` (arrowhead + UML aggregation diamond markers), `ch8_line(d,dashed)`.
- widgets.js 74-104: UML class box (3 compartments, underline = static, self-association) with ONE `<select>` that renames members to each slide's naming (roles mapping without a quiz). Reuse for any class diagram.
- widgets.js 106: `ch8_steps(id,s)` generic step-player hook. widgets.js 109-119: tiny mock UI (two buttons, one window) for "same object" demos.
- Sequence/interleaving model = step player of `ch8_jrow` rows (be-the-jvm, fix-synchronized, double-locking slides). Works for call flows (Observer notify, Command invoke) too: one column per object.

## Questions (questions.js); see ch8 questions.js
Every item: `from:'past'` (past exam/quiz, shown "Past exam") or `from:'new'`. ids unique across the course (`SW8-P16`, `SW8-N3`, `CA8-IDG1`).
```js
{id:'SW8-P17',from:'past',sec:3,kind:'written',form:'Original: code repair',src:'Old quiz (Quiz 3, Term 232, in swe316-past-questions.md), question P17',ansFrom:'ours',imp:1,keyWhy:'Quiz 3, Term 232',
 prompt:'<p>..</p><pre class="code">..</pre>',model:'<p>..</p>',points:['..','..'],why:'..'},
{id:'SW8-P16',from:'past',sec:2,kind:'tf',...,st:[{t:'..',a:true,why:'..'}]},
{id:'SW8-N7',from:'new',sec:2,kind:'fill',...,parts:[{label:'..',sel:['x','y'],a:0}]},   // a = index
{id:'SW8-N6',from:'new',kind:'order',items:['first','second',...]},                      // correct order
{id:'CA8-IDG1',from:'new',act:'Unique ID Generator',label:'ID Gen',slideId:'activity-id-generator',hint:'..',form:'Class activity: code writing',...}
```
`QB_INFO={title:'Practice questions',chapter:'Chapter 8',skipped:'',acts:[{id:'CA8-IDG1'}]}`. `imp:1` only with `keyWhy` evidence (past exam or slide example).

## Build and test (from 04-source)
`python -P tools/build.py swe316 --only <ch>` then `python -P tools/build.py swe316`, then once `PYTHONIOENCODING=utf-8 python -P tests/test_course.py swe316` (~2 min).
Optional cheap: `python -P tests/test_figures.py _build/swe316/only-<ch>.html` (limit 2 kinds of control per figure: a `<select>` counts 1, each button counts 1).
Gotchas: em dashes anywhere fail lint; a muted line starting "The slide..." needs an ERRATA.md row (shared file, so phrase notes another way, e.g. "Beyond this course: ..."); SVG text is 18 px on phones, so give mono labels ~9.5 px per character of box width.

## Don't bother reading
`docs/BRIEF-NEW-CHAPTER.md` (this file covers it), `design/qbank.js`, `engine/`, ICS 343 chapters, `design/figures.js` beyond `FIGK.figure` (ch8 wraps it).

## Code and diagrams look (shared, automatic)
- Code: any `<pre class="code">` is coloured like an IDE by `design/hl.js` (IntelliJ light / Darcula dark, tokens `--hl-*` in `design/lesson.css`, contrast >= 4.5:1), including blocks rendered later by step players, question cards and the tutor. Write plain text in the `pre`; keep `.hl` spans for highlighted lines. Opt out with `data-lang="plain"` (console output with no `;{}` is skipped automatically). Don't set your own code colours.
- UML class diagrams: add `f.svg.classList.add('uml')` after `FIGK.figure(...)` and draw with the shared classes (`cls` box, `cmp` compartment line, `u-ln`/`u-dash` lines, `mk-hollow/mk-solid/mk-open` marker shapes, text classes `cn` name, `abs` italic, `stat` underline, `st` stereotype, `u-lbl` label, `note`). Colours are fixed slide-like (white boxes, thin black lines) with a dark equivalent; never use `var(--fk-*)` inside a UML figure.
- Copy from `ch8/widgets.js`: `ch8_UDEFS` (markers: open arrow, hollow triangle, hollow and filled diamond), `ch8_ucls(x,y,w,{name,abs,iface,attrs,ops})` (3-compartment box, `iface` adds <<interface>>), `ch8_uline(d,kind)` with kind `assoc|dep|inh|real|agg|comp` (real/dep are dashed), `ch8_utx`. Rename the `ch8` prefix (also the marker ids). Example: `ch8_uml`.
- (ch9) stepPlayer stacks every step, and test_figures measures the panel on the LAST step: 7 trace rows + a figure broke the 700 px limit. Merge steps (5 max with a figure above) or, for long code per class, use a one-select switcher (`ch9_switch` in ch9/widgets.js) that shows one block at a time.
- (ch9) To sync a static FIGK figure with a stepPlayer below it (highlight the running node), read `.pips i.c` index on host click (`ch9_display`).
- (ch11) Check options: the "Correct answer" tag sits beside the option text, so a long unbreakable `<code>` option overflows 390 px even with `<wbr>`. Split long calls with `<br>` (`gumballMachine<br>.setState(...)`). To find any overflowing element: go to the slide with `window.__u1.go(k)`, click `.opt`, list `#slide *` whose right edge > 392.
- (ch11) A live model fits the 2-control limit as one `<select>` of actions (plus a "start over" option) and one "Call it" button (`ch11_run`).
- (ch12) The `start` slide MUST keep `hero:true`; without it test_course fails "chapter edge did not land on the next hero" (build gives no warning).
- (ch12) One UML helper can serve several namings: `ch12_umlFig(id, startIdx, withSelect)` reuses one diagram for borders/GoF/weapons and sets the viewBox height per naming; `ch12_bar(f,id,label,opts,btn)` adds the select(+button) bar to any FIGK figure.
- (ch13) Opening per the updated brief: hero = problem + finished design + what he will answer; journey; then a "final product in use" slide (client code). Concept index goes at the END after the summary. `ch13_seqSvg(L,M,X,h)` draws any sequence diagram (self-calls, right-to-left arrows) and is reused for a push/pull select; a figure plus a 3-step player above ~250 viewBox height trips the 560 px "aim" warning (not an error).
- (ch16) A UML note shape: draw the folded-corner path with class `cls` (class `note` rendered invisible in FIGK figures). `ch16_switch(id,label,items)` = one select showing one code block at a time (file switcher, highlight sets, run-for-student).
- (ch15) A UML note shape drawn as `<path class="note"/>` is invisible: the global `.note:empty{display:none}` hides empty elements. Draw the note path with `class="cls"`. A sequence "found message" (filled dot + arrow, no sender) works with `ch15_seqSvg` (sender index -1).
- (ch4) `ch4_switch(id,{label,vars:[{k,code,hl,note}],orig})` in ch4/widgets.js = one-select code variant switcher inside a FIGK figure (html mode), so `ch4_orig` can hang the slide image under it. A portrait slide crop (two stacked figures) makes a very tall orig image: recompose it side by side with PIL. Long dotted calls in prose/keyPoints need `<wbr>` or the 390 px check overflows; 3-column tables overflow 390 px, fold the third column into the second.
- (ch14) Vars in widgets.js are undefined while content.js runs (files run in order; only function declarations hoist): code arrays used inside `S.push` must live in content.js. Red "violation" arrows in a UML figure: chapter CSS `svg.uml .ch14-bad` + its own marker (`ch14_UDEFS`), with dark-theme overrides; `ch14_chainSvg` draws caller-left, chain-down detailed diagrams (Law of Demeter) with a Violation/Fix select that also swaps the original slide image.
