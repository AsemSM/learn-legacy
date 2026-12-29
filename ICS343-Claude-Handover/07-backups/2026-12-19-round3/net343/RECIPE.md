# net343 recipe: how this deck was built and what we learned
- Agents start at `AGENT-START.md`. Shared JSON goes through `_tools/reg.py`; bank questions through `_tools/bank.py` (`bank_map.json` + `bank_miss.json`); mocks through `_tools/mocks.js`.
- Ship: `bash courses/net343/_tools/ship.sh ch7,ch8,...` builds, runs the layout and course tests side by side, and scans for leaks. Publish only after SHIP OK.
- Probes: cold reader (`tools/COLD-READER-NET.md`) asks "can I follow it?"; open book (`_tools/open_book.py`, `tools/OPEN-BOOK.md`) asks "can I answer every practice question from these slides alone?". The second one finds missing facts the first cannot.
- The public build empties every key named `src` and cuts plain text after the word "midterm" up to the next full stop: name data fields differently, and keep that word inside a tag.
- A chapter never styles `.fk`: put your own class on the host.
## ch7
- A figure with a row of choice buttons: put class "sm" on the group (and restyle it), or test_figures.py counts every button as its own control.
- np-grid tables wider than 4 columns clip in a problem set at 1600 px. Split sizes and places into two parts, or turn the table (steps down, cases across, order "col").
- Generate sets from the engines (ch7/_verify/gen_sets.js): keys, named slips and steps come from one run, and keys.js proves that no slip is accepted as right.

## ch8
- The public build strips every key named src from chapter and system code, so never call an option or a field "src" (it arrives empty).
- A quick check's after-hook does not run: put the picture in the question as a string (net-route's html(), or an inline SVG).
- Wide tables read better under their graph than beside it: side by side, the graph's labels fall to 10 px in the figure column at 1600 px.

## ch3a
A row of tappable cells (bits, bytes) needs class sm on the row, or test_figures counts every cell as a control.
Generate own items and sets from one _verify/make.js that calls the engine, then check them in keys.js with a method that is not the engine (a regular expression is enough for stuffing).

## ch3b
Write questions and problem sets from a script that calls the engine (ch3b/_verify/make.js), then check the keys with a second method that does not use the engine (keys.js). 117 items and 43 parts came out with no wrong key.
In a worked procedure show the same sub-steps on every round. The cold reader stopped at the one line that skipped "drop the first 0, bring down the next bit", although the two rounds before it had them.
On phones never hide a cell of an auto-placed CSS grid with display:none: every later cell moves. Give it zero width.

## ch4
The public build empties every src:'...' string, also in widget code: name a frame's sender 'from'.
Draw figures at the real host width (systems/net-switch stage()): positions stretch, text and devices keep their size, so labels stay 14 to 15 px on a phone.
A row of state buttons needs class 'sm' on its container, or test_figures counts every button as its own control.

## ch6
The cold-reader file lists a drawing's words but not its lines: say the wiring of a network once in the text (it helps students too), and give the reader the wiring of the rest.
A spanning tree has ties in almost every book figure: compute every valid tree (net-switch stp with all:true) and accept them all.
The public build renames class-activity ids (CA6-A3 becomes SW6-Qnn), so test those items by their source files, not by id in the built page.

## ch2
Draw SVG figures at the real width of their box (net-line NLF.box): one unit is one pixel, so labels keep their size on a phone and no second drawing is needed.
A formula and its average case must be reconciled on the slide that introduces it (S = N/r is the most, the average is half): the cold reader stopped exactly there.
Write powers with Unicode superscripts (10⁸), not <sup>, so exports and readers never see 108.

## ch13
(ch13) A list-like topic stays a story when one attacker move carries over: the digest figure has a button where Eve wins, and the next slide shows the same button failing once a key is added (`flow(id, mac)` in ch13/widgets.js).
(ch13) SVG boxes with a translucent role colour need a paper-coloured rect underneath, or arrows show through them; the helper `B()` does it. On phones raise `.s` text with a doubled class (`.ch13-fk.ch13-fk svg .s`), since the figure kit's own media rule has the same weight and loads later.
(ch13) Problem sets with many blanks: one generator (`ch13/_verify/gen_sets.js`) builds every np-grid and its steps from the engine and checks the calculation keys of questions.js in the same run.

## Round 2
- "It opens without errors" is not "the student sees it": `fig_all.py` measures every drawing in Practice. A figure with `container-type` needs a parent that gives it a width.
- Dark glass styles every table on a slide as a card; a table inside `.fk` is part of the drawing and is left out of that rule. `edge_all.py` finds text that touches the edge of its box.
- A procedure slide must not show its finished table from step 1: the student reads the reason only when the cell is still empty.
- After each teaching pass a second reader recomputes every number and diffs against the backup: it found 15 slips in the first pass.
- Chapter CSS classes start with the chapter id, also helper classes such as `why`: two chapters with the same name stop the full build.

