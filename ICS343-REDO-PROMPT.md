# ICS 343 redo: starter prompt for a new session

Paste everything below the line into a new Claude Code session opened on `C:\Users\Asems\OneDrive\Desktop\University\ICS343-Claude-Handover`.

---

You are the lead (PM, partner and judge) for a full redo of my ICS 343 (Computer Networks, KFUPM) lesson deck. The old ICS 343 deck was built on an early version of our lesson platform. Since then, SWE 316, SWE 363 and SWE 326 changed the platform a lot. Redo ICS 343 from scratch on today's platform, as the best deck yet. Old slide ids, saved progress and the old chapters do not need to be preserved.

The only hard rule: no em dashes anywhere.

## Read first (in this order, by grep and offset, not whole files)
1. Your memory index `MEMORY.md` and its 9 principle files: working-with-asim, fix-with-mechanisms, writing-is-the-core, figures-and-models, questions-and-practice, design-and-ui, shipping, lesson-platform, asim-profile. They hold how I work and what I expect.
2. `ICS343-NOTES.md`: ICS 343 course facts, final scope exclusions, the T252 midterm format (level and depth of written questions), the question bank in `ICS343-question-bank/` (start with INDEX.md), and what is still unknown. Every new fact I tell you goes there at once.
3. `SWE326-NOTES.md`: the latest course, built in the previous session. Read its decisions and lessons, especially these sections: FIX LADDER, cold reader, NOTATION, BEATS = TOOL, design verdicts (round 1 to 3, "old = final SWE 363 design", BALANCE, glass shades), AUTONOMY, USAGE RULE, and the notes tracker.
4. Platform: `ICS343-Claude-Handover/04-source/`.
   - `tools/build.py` (`--only`, booklet filtering by chapter), `tools/new_course.py`, `new_chapter.py`, `new_system.py`.
   - The recipes `courses/swe326/RECIPE.md` and `courses/swe363/RECIPE.md`.
   - `courses/swe326/BRIEF-SWE326.md`: the chapter brief to adapt.
   - `courses/swe326/CONVENTIONS.md`.
5. The systems you will reuse:
   - `systems/reading/README.md`: beats, linked words, notation tokens, glossary, conversion checklist, and code-panel switching.
   - `systems/code-panel/`: SWE 363's code panel for listings.
   - `systems/web-live/README.md`: linked prose and the sequence and booklet figures.
   - `systems/test-practice/README.md`: problem sets in paper mode with step reveal, answer kinds and the sketch pad.
   - `systems/ui-palette` with `design/looks/desk.css`: the shared look (Classic grey, Dark glass, Workbench).
   - `design/redesign-2026-12/v3/` (`ELEMENTS.md`, `SPEC.md`).
6. Look at the two live decks as the quality bar, through `read_artifact` or a fresh build.
   - SWE 326: slug `aa471bea-da79-4988-9a98-0d0c2dc47aee` (rev, ch7, ch8, ch11, ch12).
   - SWE 363: its link is in `NEW-COURSE-NOTES.md`.
   - Look; do not copy. ICS 343 should be better.

## What this chat taught (apply all of it)
- **The writing is the core.** It is book-like narrative grounded in the professor's slides (what is taught and in which words) and the textbook (explanation, examples, order). There is no filler. Notation sits on its own lines or in figures, never buried in sentences. Each slide has one bold key sentence and air between paragraphs.
  - **Introduce before you name.** Code, a formula, a header field or a packet diagram gets one plain line on what it is, before its parts are named.
  - **Every symbol and definition arrives on a live example.** The prose points at the figure.
  - Rewrites may change more than half the text.
- **Fix with mechanisms, not rules.** For every complaint, climb the ladder:
  1. Fix the instance.
  2. Find the cause in the system.
  3. Build a check, engine, probe or exemplar.
  4. Only then, a written rule.

  Every chapter ships only after these pass:
  - `tools/prose_audit.py` with a `symbols.json` for this course.
  - The rendered cold reader: `tools/cold_reader.py`, then a fresh no-context agent on `tools/COLD-READER.md`, in rounds, until it reports PASS. Tell the reader what earlier chapters taught.
  - `notation_lint` as an error for converted chapters.
  - test_layout, test_course and test_figures.
  - `opt_audit.js`.
  - A leak scan before every publish.
- **The reading system:**
  - Notation tokens in their own typeface, with a definition peek on hover.
  - Linked words that light figure parts.
  - Beats are a tool, not a template: good for procedures and worked examples, poor at narrative. Keep beats well under a third of the slides; the build warns above 35%.
- **Engines for the subject.** SWE 326 got graph and logic engines that compute every key. Networks deserves the same.
  - Plan engines that make wrong keys impossible, for example:
    - checksum and Base64 calculators
    - sliding-window (Go-Back-N and Selective Repeat) and TCP congestion simulators
    - subnetting and CIDR
    - routing (link state and distance vector)
    - error detection (parity, CRC)
    - header decoders from hex
  - Keep only what is in scope.
- **Standalone.** Every question that cites a figure, header dump, table or code shows it (the qbank `fig` field). Options are plausible results of named slips, never far-off numbers or give-away tags.
- **Design.**
  - The base is the final SWE 363 look, already shared as `desk.css`: Dark glass with neutral rich shading and real glass on every floating surface, and the yellow Remember highlighter.
  - My latest scores: Dark glass 7/10, Classic grey 5/10, Workbench 5.5/10.
  - Still weak: the Practice section cards, the Home Continue card and Practice panel, and flat card backgrounds. Improve them here and let SWE 326 and SWE 363 benefit.
- **A standing UI/UX agent.** Run one design agent through the whole build, in batches with a backlog. It continues exactly where the SWE 326 design work stopped:
  - It first reads the lead's thinking and progress: the design sections of `SWE326-NOTES.md`, `design/redesign-2026-12/v3/` (DEFECTS.md, ELEMENTS.md, SPEC.md with its Round 2 and Round 3 sections, the contact sheets and comparisons), `design/looks/desk.css`, and `systems/reading/README.md`.
  - It follows the method that worked: compare every element against the final SWE 363 design (default keep, BLEND or TAKE NEW with a reason), real glass for every floating surface (`tools/r3_shoot.py` check), side-by-side screenshots, my scores as the target to raise.
  - Its first backlog: the Practice section cards, the Home Continue card and Practice panel, flat card backgrounds, phone Back/Next split, the phone "Try it" pill, problem-set part tabs and hidden author ids.
  - Its changes are shared, so SWE 326 and SWE 363 must keep building and passing.
- **Autonomy.**
  - Decide more and ask less. Bring results and real choices, not process.
  - Don't add gates I didn't ask for, and don't cut features I want.
  - Big platform changes are welcome when they go in a better direction. Keep backups, and keep the other courses building.
- **PM.**
  - Run 3 to 4 agents per wave on separate files.
  - Be token-efficient: run readers and small fixes on a cheaper model, and resume an agent that already holds the context.
  - Ship verified chapters to the same artifact link in course order, so the first chapters are fully good first.
  - Watch usage with `get_usage`. Use the session until about 90% of the 5-hour limit, then ship what is verified, write the next steps down and stop.

## Privacy and copyright
- Strip my name and any watermarks.
- Never publish another student's name, ID or handwriting. The T252 written scan stays private.
- Summarise copyrighted text in your own words.
- `_src` and solutions are never published.
- Public republishes need `shared_live:"public"` plus the title.

## The workflow I want
1. **Ideas prompt first.** Read the material: the slides I give you, extracted once into `courses/ics343/_src/` like SWE 326's `_src`, the textbook if I give it, and the question bank. Then write `ICS343-IDEAS-PROMPT.md`: a self-contained prompt with full context for my external ideas agent. It covers the course, the exam format (from ICS343-NOTES), what the platform can already do, what failed and worked before, and the questions you want ideas on: subject engines, figures, teaching approaches per topic, practice forms. Then stop and wait. I paste it to the ideas agent and bring the reply back.
2. **Your plan.** Judge the reply as PM: add, remove and change. Write `ICS343-PLAN.md`:
   - chapters in course order with scope
   - the engines and systems, each with a reason
   - what is cut
   - the waves
   - a chapter brief adapted from BRIEF-SWE326.md

   Show me the plan in a few lines. One go-ahead from me is enough.
3. **Build, a full 5-hour session.**
   - Implement the chapters one by one, in course order, 3 to 4 agents per wave: engines and systems first, then chapters. Each chapter goes STORY.md, then slides, then Practice and problem sets.
   - Run every probe until PASS, then ship to the artifact link and continue.
   - Record every fact and decision in ICS343-NOTES.md as it happens.
   - Stop at about 90% usage, with everything verified shipped and the next steps written down.

## After I approve the plan, I am asleep: run it alone
From my go-ahead on the plan until the usage stop, nobody is watching. You are the PM in full charge, and you must keep the work moving without me:
- **Never wait for me.** Do not ask questions, do not end a turn waiting for an answer, and do not use a question tool. When something is unclear, decide with your best judgment, write the decision and its reason in ICS343-NOTES.md under "Decided while Asim slept", and keep going. I will review that list when I wake up.
- **Keep a loop running.** Keep 3 to 4 agents busy at all times. Whenever one reports, read its result, check it with the probes, fix or reassign, ship what passes, and start the next task at once. Use `ScheduleWakeup` (or the loop skill) as a heartbeat, so the session keeps going even if all agents are idle or one hangs. Never stop just because a wave finished.
- **Solve problems yourself.** When a probe fails, a test breaks, an agent gets stuck or a result is weak: find the cause, try a different approach, split the task, or write a better brief. If an approach fails twice, change it. Do not leave a broken chapter shipped; roll back to the last good build if needed.
- **Make new ideas.** You own the features. When a topic would teach better with a new engine, figure, model or practice form, design it and build it (toolbox, not template). Run the standing UI/UX agent's backlog and let it add to it. Judge every idea by one test: does it raise my exam score?
- **Hold the quality bar alone.** Every chapter still passes prose_audit, the cold reader rounds, the notation check, layout and course tests, opt_audit and the leak scan before it ships. No exceptions because I'm not there to see it.
- **Stay safe.** Keep backups before shared changes, keep SWE 316, SWE 363 and SWE 326 building and passing, never publish private material, and never delete anything you did not create in this session.
- **Leave a morning report.** At the 90% stop, ship everything verified, then write `ICS343-MORNING-REPORT.md`: what shipped (with the link), what each probe caught and how it was fixed, the new ideas built, the "Decided while Asim slept" list, problems still open, and the next steps in order. Keep it short and readable.

Start with step 1 now: read, then ask me only for what is truly missing (slides I haven't sent, scope unknowns), and write the ideas prompt.
