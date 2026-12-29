# Recipe: building a SWE 363 chapter with web-live (from ch4, JavaScript)

Read with `BRIEF-SWE363.md` and `../swe316/RECIPE.md` (file shapes, build, tests). ch4 is the worked reference.

## Panels that worked
- One helper: `function chN_p(id,o){return chN_WL.panel(id,Object.assign({mode:'js'},o))}`; hooks in `Object.assign(AFTER,{...})`.
- Code strings as `chN_L('line','line',...)` (join with `'\n'`). Variants are `CODE.replace(oldLine,newLine)`: keep the
  replaced text unique and exact, and set `lines` on each variant so the changed line is marked.
- Control budget is 2 kinds: guess counts as 1, a variants select 1, the steps link 1, editable Run 1. Good pairs:
  guess + variants (switch, Map, displayValues), guess + steps (changeMovie), variants + steps (try/finally).
- `steps[].state` accepts an HTML string: ch4 draws a small SVG memory picture per step (`ch4_mem`, variables with
  arrows to objects; multi-line object boxes). Keep viewBox ~460 wide; it scales down on phones.
- js mode prints like Chrome: arrays as `(3) ['a', 'b']`. For outputs that must match the book or an exam paper,
  log `"" + arr` / `"label: " + arr`, and dates with `toDateString()` (raw Dates depend on the time zone).
- Uncaught errors show as `Uncaught TypeError: ...` plus `file.js:N`, exactly what a near-miss variant needs.
- A one-off model inside `FIGK.figure(host,{html:...,caption})` is measured like a panel: the ch4 operator lab
  (2 selects, rows evaluated live) and truthy bins (1 select) fit the limits and open on the book's example.

## Gotchas
- Vars in widgets.js are undefined while content.js runs: anything `S.push` calls at load (part map, recap HTML)
  must live in content.js (ch4 moved `ch4_PARTS`/`ch4_parts` there).
- An apostrophe inside a single-quoted slide string breaks the build ("question's"): write `\'`.
- Slide text never says "the textbook's X"; name the example instead. "Beyond the textbook:" and the errata calm line
  are the only places the book is named. Log every book error in `BOOK-ERRATA.md`.
- Practice keys: one `_verify/practice-keys.js` that runs every item in a fresh `node -e` process (catches uncaught
  throws and exit codes) and a `KEYS.md` table copied from its output. Change book values when both readings of a trap
  give the same answer (ch4 W4-N10: false/20 gives 15 either way; true/20 separates 10 from true).
- test_figures: 29 panels in ch4 all under 700 px; the 2-select lab was 582 px until its row padding went to 4px.
- Linked prose (text that highlights code lines) is not in web-live yet; ch4 uses `lines` marks and step notes instead.

## From ch6 (Express)
- Server panels: one request select plus file tabs (one kind since the lead's fix) plus at most one of guess, variants or steps. A form slide reads best with `act:type input[name=x] value` and `act:click input[type=submit]` spans instead of steps; the `sequence` form with variants (with/without a parser) shows the two requests and the 500.
- One-off models (pipeline, module demo) use `WL.guess(host,{prompt,choices,onPick})` and switch their own select in onPick; keep code `pre` highlights as `<span class="hl">` WITHOUT a trailing newline (a newline after the block span adds a blank line).
- Browser-only facts (ES module errors, form Content-Type) are verified with playwright-core + real Express static in `_verify/pw` (dialog, console and pageerror events); dom mode does not yet reproduce module link errors, so don't make live panels depend on them.

## From ch5 (React)
- A third-party API in a panel: one stand-in Express file plus `hosts:{'weather.example.com':'weather-api.js'}, hidden:['weather-api.js']` (one helper adds both); the code keeps an absolute https URL, the sequence lane shows the host, and file tabs disappear (a guess plus variants then fits the 2-kind limit). A rate limit in the stand-in (`count > 100` answers an error) turns an endless effect loop into a finite, countable demo.
- React keys: jsdom does not fire React's onChange from a value-setter + input event, and `form.zip` named access is missing; run React keys in Chromium instead (`_verify/run-keys.js`: esbuild bundle + playwright-core, results printed from the page console). Mock fetch must return fresh objects per call, or React's same-reference bail-out hides an effect loop.
- Full-page Playwright screenshots at 390 px leave off-screen iframes blank; scroll the panel into view before judging a "missing" React screen.

## From ch7 (MongoDB, Mongoose, REST, fetch)
- Shell-level MongoDB (first match vs all, empty result vs null, update operators) teaches best in a one-off "database view": a select of mongosh commands, documents as cards, matched cards lit, changed fields marked. Keep its engine pure JS between markers and check every command against real MongoDB with `_verify/dbcheck.js` (42/42 identical); commands are parsed from the shown text, so display and behaviour cannot drift.
- test_figures counts every plain button as its own control kind: put Back/Next of a one-off step player inside `<span class="sm">` (one kind). A routes file longer than the code window hides the route a slide is about: call `panel.mark(lines)` after creation (it scrolls) instead of relying on `lines`.
- Server panels with `db:true` are tall: use it where the stored data is the lesson (validation, empty-then-POST), and let a `GET` request show the state elsewhere to stay under 700 px.

## From ch8 (auth, MERN Message Board)
- Keep every code string in content.js (it runs first); widgets.js builds booklet file maps and variants from them with `.replace` of exact lines, and `_verify/practice-keys.js` evals content.js and writes the same strings to disk, so Practice keys run the deck's own code (Mongoose 9 for await routes, an aliased `mongoose6` for the book's callback routes).
- Step players need a `whole:` figure (one compact picture); without it the complete-first view stacks every step (a 6-step player was 4400 px). A guess on a booklet goes in the text column (`<div id="<host>-g">`) with its explanation revealed in `onPick`, so the figure stays at 2 control kinds and no result is stated before the guess.
- Rows form: no row whose result is one long unbroken string (a JWT, a bcrypt hash); show `.length`, `.slice(0, 7)` or a `===` comparison instead.

## From the exam-eve review (review/)
- A dense review screen (rules box + "Where marks go" + Go back to links + a right-hand table) fits 1600x900 only with about 75 words in the rules box and 50 in the traps line, and a one-line or two-line `key`; past that the Remember box slides under the footer. Screenshot every slide (`review/_verify/shots.js`), not just the test.
- In tables, `overflow-wrap:anywhere` on code breaks `X-Auth` mid-word everywhere: give it only to the one table that holds a long unbreakable value, and `white-space:nowrap` to short header names.
- A server panel whose lesson line sits below the code window: keep the panel return value and call `p.mark([line])` in the AFTER hook.
- Fast-read chapter (SWE 363 ch1, 2026-12-17): reading slides only, facts moved into right-side tables (ch1_tab), left prose kept near 150 words so each slide stays near one screen; no widgets, empty WIDGET_NOTE.
