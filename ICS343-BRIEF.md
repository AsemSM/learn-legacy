# Brief: one ICS 343 chapter

For the agent that writes a chapter of `net343`. Paths are relative to `ICS343-Claude-Handover/04-source/`; files starting with `ICS343-` are in the outer folder, two levels up. Read by grep and offset, never reread, report short. Quality first.

## Read first (only these)
1. `ICS343-NOTES.md` (scope, exam style), then your chapter's rows in `ICS343-PLAN.md`.
2. Your chapter in `ICS343-IDEAS-REPLY.md`: sections 2 (story), 3 (figures), 4 (mistakes), 5 (paper questions). Raw material, not text to paste.
3. `ICS343-CONVENTIONS.md`.
4. Your sources, from `courses/ics343/_src/MAP.md`: `slides/<deck>.md`, the slide **images** in `slides/img/<deck>/` (look at every one once, as a small contact sheet; many examples exist only as pictures), and `book/chNN.md` for your sections.
5. `systems/reading/README.md` ("How a chapter agent writes a slide"), `systems/test-practice/README.md`, and your engines' READMEs.
6. Platform how-to, by grep: `courses/swe316/RECIPE.md`, `courses/swe326/RECIPE.md`.
7. One live chapter as the quality bar: `courses/swe326/ch7/content.js`. Look, don't copy. This deck should be better.

## The writing is the core
- **A story, not notes.** Each chapter answers one guiding question. Each idea arrives because the last one failed or ran out. The reader always knows where they are.
- **Ground it.** The slides decide what is taught and in which words. The book supplies the explanation and examples, retold in your own words. A sentence with no fact, method or example from the sources is cut.
- **Name it after it is needed.** Show the problem on a real case, then give the name. A new term says what kind of thing it is and what it does.
- **Symbols on a live example.** T_fr, T_p, D_x(y) and r first appear beside a number or a mark in the figure. Plain words come back with them after a gap.
- **Introduce before you name parts.** A header, table, formula or bit string gets one plain line on what it is before its parts are discussed.
- **The prose points at the figure**, with linked words.
- **Clean slides.** About 120 words at most, short paragraphs with air, one bold key sentence. Notation sits on its own line or in the figure.
- **No filler**, no "Problem:/Fix:" labels, no summary of the previous slide, no vague titles. No em dashes.
- **Lists are a warning sign.** Ethernet generations, line codes, OSPF messages and security protocols are taught by one example that changes, and a comparison the student can rebuild.
- **Beats** (step-by-step slides) are for procedures only, well under a third of the slides.
- Work already checked for the old Ch3, Ch4 and Ch6 may help with facts (`ch3/`, `ch4/`, `ch6/`, `design/sources/FACTS.md`, `ERRATA.md`, `design/figures.js`). Never port old slides: their writing is what failed.

## STORY.md first
In `courses/net343/<ch>/STORY.md`, before any slide:
- the guiding question
- the chain of ideas in plain words
- the professors' examples you will use, with slide numbers
- a list of every in-scope slide idea and where it is taught, so nothing is lost
- the tools you chose, each with one line on why this topic earns it

## Figures
- Open complete, at the moment that explains the idea. One thing to change. Readable faster than the text.
- Stay close to the professors' figure, names and numbers.
- Teaching slides carry models, not quizzes. Questions go in checks and Practice.
- Every procedure the exam can ask is shown once in full, laid out as a student writes it on paper.
- Colour always comes with a label or pattern. On a phone the figure still reads.

## Practice
- Bank questions: converted, verified, with their source tag. Drop anything out of scope.
- Book problems as paper sets, reworded, with the solution revealed step by step.
- Written sets in the exam's forms: fill the stages, read the bytes, order the steps, match the pictures. One mark per blank.
- Help fades: full steps, then some, then none.
- **Standalone:** an item that names a figure, table or dump shows it.
- **Options bite:** every wrong option is what one named slip produces, with a miss reason and tag. No far-off numbers, no length tells, varied answer positions.
- Generated items are tagged Generated. Every key comes from an engine or a checked source.
- Feedback names the first wrong cell and the question to ask there. It never invents a cause it cannot see.

## Done means
Run from `04-source/`, with `python -P`:
1. `tools/build.py net343 --only <ch>` is clean, with your chapter in `course.json` `"notation"` (so notation findings are errors).
2. `tools/prose_audit.py net343 <ch> --out _build/pa-<ch>.md`: every real hit fixed.
3. Cold reader: `tools/cold_reader.py net343 <ch> --out _build/cold-net-<ch>.txt`, then a fresh agent with no context follows `tools/COLD-READER.md` on that file. Tell it what the earlier chapters taught. Fix and repeat until PASS.
4. `tests/test_figures.py _build/net343/only-<ch>.html`.
5. A full build, then `tests/test_layout.py net343` and `PYTHONIOENCODING=utf-8 python -P tests/test_course.py net343`. The output must name net343.
6. `node tools/opt_audit.js courses/net343/<ch>`.
7. Keys: your engine's `_verify` run, and published odd-numbered answers compared.
8. You looked at every slide at 1600x900 and at 390 px wide.
9. Leak scan on the built HTML: the student's name, ID numbers, professors' names, "Forouzan", "lecture", "slide N", file paths, `_src`, the T252 scan. Nothing but allowed source tags.

Then report in under 15 lines: slides, checks, sets, items, what the probes caught, anything unsure. Add 1 to 3 reusable lessons to `courses/net343/RECIPE.md`.

Edit only your chapter's folder and your engine's folder. Report shared bugs to the lead.

## For the UI/UX agent
- Read `SWE326-NOTES.md` (grep "DESIGN", "ROUND", "GLASS", "BALANCE", "HOME CARDS"), `design/redesign-2026-12/v3/` (`DEFECTS.md`, `ELEMENTS.md`, `SPEC.md`), `design/looks/desk.css`, `systems/reading/README.md`.
- Method that worked: compare each element with the **final SWE 363 design** (Asim's "old design"). Default is to keep it; BLEND or TAKE NEW needs a reason. Real glass on every floating surface (check with `design/redesign-2026-12/v3/tools/r3_shoot.py`). Side-by-side screenshots.
- His latest scores: Dark glass 7/10, Classic grey 5/10, Workbench 5.5/10. The job is to raise them.
- The yellow Remember highlighter stays.
- Back up shared files to `07-backups/<date>-<topic>/` first. After each batch, rebuild swe316, swe363 and swe326 and run their layout and course tests.
