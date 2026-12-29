# net343 chapter agents: start here (2026-12-19 night build)

You own one lane: an engine, then chapters. Asim is asleep: never ask, decide, and note decisions in your report. Working folder for every command: `C:\Users\Asems\OneDrive\Desktop\University\ICS343-Claude-Handover\ICS343-Claude-Handover\04-source`. Use `python -P` and set `PYTHONIOENCODING=utf-8`. **No em dashes anywhere, not even in comments.**

**Read first:** `../../ICS343-BRIEF.md` (the whole standard: story, figures, practice, "Done means"), `../../ICS343-CONVENTIONS.md`, your chapter in `../../ICS343-IDEAS-REPLY.md` (grep), your rows in `../../ICS343-PLAN.md` (sections 3 and 4), `../../ICS343-NOTES.md` (scope). Then your sources. The deck must beat SWE 326: look at `courses/swe326/ch7/content.js` and `widgets.js` for the shape of the code.

## Time and tokens
The whole deck must be finished tonight within one usage limit. Quality first, but: read by grep and offset, never print a whole built file, look at slide images as contact sheets (make one with Pillow, about 12 per sheet), make screenshots as contact sheets too, no long reports. Target per chapter about 60 to 75 minutes of wall time. Slide count follows content (typically 16 to 30 per heavy chapter, 8 to 16 for a light one). Don't polish past the "Done means" list.

## Files you may touch
Only `courses/net343/<your ch>/`, `courses/net343/booklets/<your sets>/`, and your `systems/net-*/`. Other agents work in parallel.
- Shared JSON (course.json, glossary.json, symbols.json, synonyms.json): never edit. Write `<ch>/gloss.json` and run `python -P courses/net343/_tools/reg.py` (its header has the shape). `reg.py system net-x` adds your engine once it loads cleanly; `reg.py notation <ch>` turns findings into errors.
- Lessons: write `<ch>/LESSONS.txt` (1 to 3 lines), the lead merges them into RECIPE.md.
- Shared platform bug: put it in your report, or work around it in your own files.
- Build only your chapter: `python -P tools/build.py net343 --only ch7` gives `_build/net343/only-ch7.html`. A full build: `--out _build/full-<ch>.html` (another lane may have a half-written file: if the failure is not yours, wait a minute and retry).
- `test_layout.py` and `test_course.py` read the full build at the shared path, so do not run them: the lead runs them at ship time. Run `test_figures.py` on your only-build, `prose_audit.py`, `opt_audit.js`, your engine tests, and look at your slides at 1600x900 and 390 px.

## Chapter numbering and voice
Chapters in course order: 7, 8, 3A, 3B, 3C, 4, 6, 2, 13, revision. A chapter may lean only on earlier ones in this order (and on plain knowledge of binary, hexadecimal and powers of two, recalled in one line). What the student knows at the start of 7: programming, and from the midterm part of the course: the Internet, hosts and routers, the five layers, TCP/UDP and HTTP in broad terms.

## Practice: three layers
1. **Bank questions.** `courses/net343/_tools/bank.py` (the lead is finishing it now) reads the extracted bank and your `<ch>/bank_map.json`, and writes `<ch>/bank.js`, loaded by your chapter (add `"bank.js"` to `files` in chapter.json after `questions.js`). A readable draft of your questions, with keys and explanations, is in `courses/net343/_bank/<ch>.md`. You supply only the map: section, drops, fixes, figures, miss reasons. Every calculation key is checked by your engine, every concept key against the slides or the book. Log wrong keys in `<ch>/BANK-ERRATA.md`.
2. **Your own items** in `questions.js`: `from:'new'` for generated items, no `from` for book questions (`src:'Book, Ch. 7, P7-12'`, `ansFrom:'sol'` when the published answer agrees, else `'ours'`). Item shapes: `docs/BRIEF-NEW-CHAPTER.md` section 5.6 and `courses/swe326/ch7/questions.js` (`miss:{index:{why,tag}}`). Ids: bank `Q7-12`, book `P7-12`, generated `G7-1` (use 3A, 3B, 3C for those chapters).
3. **Problem sets** in `courses/net343/booklets/<name>/` (`systems/test-practice/README.md` section 1; `key:'here'`, `chip:'Problem set'`). Parts use `np-grid`, `tp-steps`, or a kind of your own engine. Group them per chapter with `chapter:'<ch>'`. Folder names start with the chapter, like `ch7-vlsm-1`.

### `np-grid` (system `net-practice`, the lead is building it now; write items against this contract)
A table with blanks, checked cell by cell, for "one mark per blank". Works in `questions.js` and in a problem set.
```js
{id:'G7-3', kind:'np-grid', from:'new', sec:2, prompt:'<p>...</p>', fig:{...optional...},
 a:{head:['Subnet','Size','Prefix','First address'],            // optional header row
    rows:[['S1', 128, {a:'/25',w:4}, {a:'14.24.74.0',norm:'ip',slips:{'14.24.74.1':{why:'That is the first usable host, not the first address.',tag:'first-host'}}}],
          ...],
    order:'row'},                                                // or 'col': the order a student fills them; feedback points at the FIRST wrong blank in this order
 steps:['step 1 html', ..., 'the full answer'], why:'one line shown after answering'}
```
A cell is given text (string or number, HTML allowed) or a blank object: `a` (string, or a list of accepted strings, first one shown), `norm` `'text'` (default, case and spaces ignored) | `'num'` | `'ip'` | `'hex'` | `'bin'` (spaces ignored) | `'set'` (commas, any order), `sel:[options]` for a dropdown, `w` width in characters, `ph` placeholder, `slips:{wrongValue:{why,tag}}`, `ask:'the question to ask yourself at this cell'`. A cell may also be `{head:'text'}` for a row header. Put several blanks in one cell with `{parts:[...]}`.

A static matching task is a `fill` item with `sel`, ordering is the built-in `order` kind.

### Figures on questions
`fig:{sys:'net-route', ...}` calls your system's `figure(host, opts)`. An item that names a figure, table, dump or graph must show it. Bank items that point at a printed figure: redraw it with your engine or a small inline SVG or table in the map's `prompt`; only if that is hard, drop the item and log it.

## Engines
Pure `engine.js` (runs in node, no DOM), `figures.js`, `main.js` (API), README (short: API and one example per figure), `_verify/`. Every op returns the steps. Tests: the slides' worked examples, homework numbers, published odd answers, 200 random cases against a second method. Model: `systems/test-graph/`. CSS classes start with the system id; platform tokens only, works in light, dark and at 390 px. Figures open complete, with one control. Labels at least 13 px as rendered.

## Writing, the points that failed most often before
- Book-like story, plain words, short paragraphs; one bold key sentence per slide; about 95 to 120 words; the Remember line must stay above the footer at 1600x900.
- Introduce a thing before naming its parts; every symbol first appears beside a number in the figure.
- Notation is marked with `.nt` tokens (kinds here: `addr`, `bits`, `hex`, `sym`, `val`, `node`, `path`, `set`, `pred`), see `systems/reading/README.md` section 4.
- A slide that reads like a list or a summary is rewritten as one example that changes.
- Quick checks on slides (`q`, `o`, `a`, `miss`) carry misconceptions, about one per 3 to 4 teaching slides.

## Cold reader
Spawn it yourself if you have the Agent tool: `model:'sonnet'`, fresh, prompt = "Follow tools/COLD-READER-NET.md on `_build/cold-net-<ch>.txt`. Earlier chapters taught: <one paragraph>". Fix, rebuild, repeat with a fresh agent until PASS (three rounds at most, then fix the last finding and go on). Without the Agent tool, reread the rendered text yourself against that file.

## Ship order inside a chapter
Report to the lead as soon as the slides and checks pass and Practice holds the bank plus your sets. Then start the next chapter in your lane only when told.
