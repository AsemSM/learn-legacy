# Status, 2026-12-11 (written by the new account before a usage limit)

Read HANDOVER.md first, then this. This file says what changed since the handover and how to resume.

## Live decks (new account, owned by Asim, private), updated 2026-12-12
| Deck | Link | Slug | Version |
|---|---|---|---|
| Ch4 LANs | https://claude.ai/artifact/Y4PwfkjCSUbx7xwWG9Ljv4 | fb84ab2a-c4bd-4a18-a015-ece89365ad05 | 1797031602-5f72 |
| Ch6 Devices and VLANs | https://claude.ai/artifact/RHxVqT58eS9Z6YhHjiLyyp | c4b96df3-bcb0-4084-93d3-2ebba3391a87 | 1797031605-cfd5 |
| **ICS 343 combined course (Ch3+Ch4+Ch6)**, was the Ch3 deck | https://claude.ai/artifact/2b1shxMsXB2HQNYxBrqmbC | 0cd8f732-51c3-4352-b98f-7a5bf0c1b9ff | 1797036377-e8b8 |

All three are built from the live `04-source` (no more clean-build workaround) and include: Ch4/Ch6 interactive rebuilds (models on the professor's figures, drills on `Practice ·` slides), the Practice card pages in all decks (design/qbank.js, lesson.css, PROPOSAL-practice-pages.md), the numOf grader fix, and every Ch3 fix (m1, m5, m4 ALOHA, the 21 m2/m4 widget and verifier items). All declare `sample`. Full test run before publishing: test_ch3 (225 slides), test_ch4, test_ch6, test_qb ch3 (150 items), test_tutor2 all `ERRORS []` / `NOT OK {}`. Real tutor: Asim saw `invalid_request` in Ch3 on 2026-12-12. Cause found: the dlcalc tool description was built from every DL op doc (7,252 chars; sample tools allow 1 KB). Fixed in ch3.tpl.html (short description + op "help" returning the docs), republished as 1797030261-9502. Ch4/Ch6 descriptions were already under 1 KB. Waiting for Asim to confirm the real tutor answers now.
Build (since 2026-12-13 the only build): `cd 04-source; python -P tools/build.py ics343` -> `_build/ics343/index.html`, copy to `08-publish/`, publish_files to the course slug with base_version from get_artifact. The standalone Ch4/Ch6 links stay as published and are not rebuilt (their `build_all.py` route is retired, see below).

## Phase 4 DONE 2026-12-13: old standalone build retired
- Moved (not deleted) to `07-backups/2026-12-13-legacy-build/04-source/`, same relative paths: `build_all.py`, `ch3/ch3.tpl.html`, `ch4/ch4.tpl.html`, `ch6/ch6.tpl.html`, and the older routes that read the templates: `design/merge.py`, `design/build.py`, `ch3/build3.sh`, `design/r5tools/build.sh`, `design/ux/tools/patch_practice_pages.py`, plus the empty `ch3/widgets.js` and `ch3/widgets2.js` that only build_all.py read. The same folder holds `index.before.html` / `index.after.html` (course builds before and after the move).
- Nothing needed moving into sources: the templates held only the old page shell (now engine/shell.html), their own copy of the engine (engine/engine.js was cut from it; no chapter uses a name defined only in a template) and the tutor config, already moved (persona -> courses/ics343/tutor.md + chapter.json `tutor`; Ch4/Ch6 WIDGET_NOTE, op docs, SCOPE -> courses/ics343/<ch>/tutor.js, byte-identical to the template copies; Ch3 WN3 / DL / CH3_SCOPE live in ch3/head.js and parts). CSS was always injected from design/lesson.css. chapter.json `exports` all resolve to chapter sources.
- Tests now all run on `_build/ics343/index.html`: test_ch3.py (`[ch] [page.html]`, any chapter), test_ch4.py and test_ch6.py (open `#ch4` / `#ch6`, same controls, model checks and screenshots), test_qb.py and test_tutor2.py (target the course directly, pick All chapters in Practice; test_tutor2's Open-book-question chip check now runs), run_legacy_on_course.py is a thin runner of those two, test_systems.py no longer compares with a standalone Ch6 deck. 06-verify/wn46.js reads WIDGET_NOTE from courses/ics343/<ch>/tutor.js.
- Course build before vs after the move: identical except 18 added lines, all from engine/shell.html and engine/course.css (another agent's concurrent theme-disc and touch-target edits).
- Ch3 module test decks (`build_all.py ch3 N`) are gone; use `tools/build.py ics343 --only ch3` and `#ch3-<slide id>`.

## New rules from Asim today (also in Claude Code memory)
1. Teaching slides must not have question-style interactives (predict, type-the-answer, fill-in, sort/tag/match quizzes). They get models he manipulates and watches. Questions belong only in quick checks, `Practice ·` drill slides and the Practice tab.
2. Models stay close to the professor's slide figures: same layout, labels, field names and example values, because exam questions come from them.
3. Practice should be real pages with outlined card boxes and many navigation routes, like his old app `C:\Users\Asems\Downloads\ICS 343 practice.html` (structure only, not its look).
4. Republish to the same link after every verified change.
5. He throws tasks in any order; the assistant arranges them, assigns agents and checks results.

## Tooling added
- (retired 2026-12-13, now in 07-backups/2026-12-13-legacy-build/) `04-source/build_all.py`: path-independent build. `python build_all.py ch4|ch6|ch3 [out]`, `python build_all.py ch3 N` for a module test deck. Reproduces the published Ch3 byte for byte.
- Tests in `04-source/tests/` now write to `04-source/_build/` (no /home/claude). Playwright + Chromium installed. Run with `PYTHONIOENCODING=utf-8 python tests/test_ch4.py` etc.
- Baseline before the rebuilds: test_ch4, test_ch6, test_qb all clean (`NOT OK {}`, `ERRORS []`). test_ch3: no page errors, one overflow at 390 px on slide 94 (398 px), not yet looked at.
- `07-backups/2026-12-11-before-interactive-rebuild/` holds ch3, ch4, ch6 and design as they were before today's agent edits.

## Work in progress when this was written (agents may have stopped mid-way)
Each agent edits only its area. Check `git`-less by diffing against 07-backups.
1. **Ch4 interactive rebuild: DONE and published 2026-12-12.** 14 question-style interactives on teaching slides became models or moved to `Practice ·` slides; 54 slides. Was: (edits `04-source/ch4/` and `tests/test_ch4.py`; brief `04-source/design/INTERACTIVES-BRIEF.md` + rule 2 above).
2. **Ch6 interactive rebuild: DONE and published 2026-12-12.** 9 question-style interactives replaced or moved; 54 slides. Was: (edits `04-source/ch6/` and `tests/test_ch6.py`; same brief).
3. **Practice redesign as card pages** (edits `design/qbank.js`, `design/lesson.css`, the three `.tpl.html` engines outside WIDGET_NOTE, tests test_qb/test_tutor2; proposal goes to `design/ux/PROPOSAL-practice-pages.md`). Also fixes `numOf` in qbank.js (reads only the first number: "200 000", "51 200", "31/32" marked wrong, "1-(1/2)^6" read as 1).
4. **Hands-on widget test: DONE** (69/77 pass; report in 06-verify/report-widgets.md). All m2/m4 fixes (21 items) handed to a fix agent editing only parts/m2.js and m4.js. Was: (writes only `06-verify/widgets/` and `06-verify/report-widgets.md`).
If an agent stopped, resume it (its edits are on disk) or re-brief a new one from the same brief; do not start over.

## Ch3 verification results (06-verify/)
Blind re-solve of every quick check and book question in all five modules plus mixed review: **no answer key is wrong.**
Applied: 4 fixes in m1.js/m5.js (CDMA hint that never fired, tutor note naming the wrong reservation stations, ATM hint order, FDMA float display).
**Applied and republished:** m4 ALOHA (slide method S x frames offered; typeChecks m4_thq/m4_slq now ask for S; drill accepts both readings; DL.aloha adds survive_slide_method_frames_per_s), m4 lines 139, 208, 308, 324 and the max-drill working.
**Not yet applied (do these next, after the widget-test report is in):**
- ~~m4 ALOHA~~ done. Original note: **ALOHA "frames that survive".** The professor's slide 18 uses S x frames offered (500 x 0.184 = 92). The lesson's slide text says "0.184 x 1000 = 92" (wrong arithmetic), states the rule as S/Tfr, keys typeChecks `m4_thq` (37) and `m4_slq` (271) and the ALOHA drill `thru` by S/Tfr, and `DL.aloha` returns S/Tfr. Decision taken: teach and mark the slide method (S x frames offered), one muted line noting the strict S/Tfr reading. Update WN3 lines for m4_thq and m4_slq. Exact replacements are in the module 4 verifier's report (pasted into the conversation; it could not write report-m4.md).
- m4: line 208 says 0.1-persistent "keeps climbing toward 1"; it peaks near 0.9 at G about 2.5 and falls to about 0.67 at G = 9. Still open in m4: F10 boundary tolerance in m4_cdCalc, F11 input validation in DL.backoff/csma/bits_in_medium.
- m2: `m2_wrapLines` line 666 prints false intermediate wrap arithmetic when the wrap overflows again; `m2_burstRow` line 447 sent bits should be '0100010001000011'; `m2_par5` scenario 2 should flip index [2]; DL.crc_perf burst rules must not apply to generators whose rightmost bit is 0; duplicate codewords should throw; Hamming "two errors" wording (lines 328, 346); Q3-9 why needs floor; "1 ones" grammar.
The verifier reports for m2 and m4 were returned as messages, not files. If they are lost, re-run a verifier on that module with the blind packets in 06-verify/ (export.js regenerates them).

## Done 2026-12-12 (later)
- KEY re-marked by slide evidence with a `keyWhy` reason on each card: Ch4 5/12, Ch6 6/17 (was 9/12, 13/17). No Ch4/Ch6 past-exam material exists (old practice app midterms cover Ch1/7/9/10).
- qbank.js: every section with book questions keeps its "Practice from the book" slide (key questions if any, else all). Losing those slides had shifted saved progress (slide-index based); order is back to the previous live order (54/54).
- Platform plan saved to `04-source/docs/PLATFORM-PLAN.md`; Phase 0 legacy snapshot in `04-source/courses/ics343/legacy/` (tools/legacy_order.py; env LO_PUB/LO_OUT to point elsewhere). Phase 1 (combined ICS 343 deck, new files only) is being built by an agent.
- RULE learned: any change that adds or removes slides shifts saved progress until the platform's id-based store ships. Check slide order against the snapshot before republishing.

## Where this session stopped (2026-12-12, ~76% of the 5-hour limit, Asim's 85% rule)
Live: combined ICS 343 course at the old Ch3 slug (version 1797097296-7d8a); standalone Ch4/Ch6 links still live and unchanged since KEY.
CONFIRMED by Asim 2026-12-12: (1) the real tutor answers in the combined deck; (2) his Ch4/Ch6 progress appears in the combined deck, so artifacts on his account share localStorage and no Copy-progress button is needed.
Quiz: not soon; Asim says the goal is the learning system, not quiz prep (do not ask again).
Ch4 removed slides: Asim said restore them. padq and effq duplicated existing models (frame builder, efficiency model with the slide example), so instead two new models fill real gaps from the slides: fairModel (slide 19, max frame = fairness, id why-a-maximum-taking-turns, s6) and bwModel (slides 20-23, bridging raises bandwidth, id who-gets-how-much-bandwidth, s7), in ch4/widgets2.js. Shipped in the combined course 1797097296-7d8a. The standalone Ch4 deck was NOT republished on purpose: it stores progress by slide index and the combined deck migrates from its frozen 54-slide order.
Next engineering, in order: platform gaps 4 and 6 below (2, 3, 5, 7 done); then a second course or Ch1/7/9/10 decks via docs/BRIEF-NEW-COURSE.md and BRIEF-NEW-CHAPTER.md.

## Docs written 2026-12-12
- 04-source/docs/BRIEF-NEW-CHAPTER.md (the one brief for chapter agents; supersedes ch3/BRIEF.md and the INTERACTIVES briefs) and BRIEF-NEW-COURSE.md (new subject, with an ICS 321 example sketch).
- 02-skills/course-lesson-slides/SKILL.md rewritten for the platform (old one kept as SKILL.v1.md); .skill zip rebuilt. Asim should re-add the .skill to his account.

## Platform gaps found while writing the docs (next engineering work, in order)
1. DONE 2026-12-12: build.py enforces explicit slide ids for chapters without `"legacy_ids": true` (ch3/4/6 have it), refuses reserved ids, prints id changes; calc description no longer trimmed, fails over 1000 bytes, now lists only the current chapter summary + help/find (ch3 510 bytes); `help` returns every namespace.
2. DONE 2026-12-12: systems layer. `04-source/systems/<id>/system.json` + JS wrapped by the build in `U1.system(id, meta, function(K){...})`; hook `K.kind(name,{label,render,answerText,keyText})` adds a Practice question kind (`U1.kinds`, looked up by qbank.js and tutor2.js). course.json `"systems": ["net-stp"]`; build.py packs listed systems before the chapters, validates system.json, fails on unknown ids, missing files, declared vs registered kind mismatch, and question kinds nobody registers. The `ports` kind moved to `systems/net-stp/ports.js` unchanged (its CSS stays in lesson.css). build_all.py standalone decks get the registry + systems too. New test `tests/test_systems.py` (ports P6-6/P6-7 identical to the pre-change build at 1180 and 390). Contract in docs/PLATFORM-PLAN.md. Not built yet: system calc ops, widgets, tutor visuals, system CSS. Backup: 07-backups/2026-12-12-before-systems/ (includes index.before.html). Not republished.
3. DONE 2026-12-12: scaffolds. `python tools/new_course.py <id> --title "..." [--code "ICS 321"] [--systems a,b]` (course.json, tutor.md, synonyms.json), `python tools/new_chapter.py <course> <ch> --num N --title "..." [--short ...]` (chapter.json without legacy_ids, content.js with 3 starter slides start / first-idea / finish, widgets.js, tutor.js with WIDGET_NOTE / OPDOC / SCOPE, empty questions.js; adds the chapter to course.json), `python tools/new_system.py <id> [--title ...]` (system.json + main.js template). All refuse to overwrite (existing folder, chapter already listed, duplicate chapter number, unknown system). Proved on a throwaway course with 1 and then 2 chapters and a throwaway system: build OK, test_course ERRORS [] (test_course.py now skips the chapter-chip check for a one-chapter course, where qbank.js shows no chips); throwaway files deleted. Both briefs updated. Ch3 `.only-last` duplicates removed (m1 CSS string, m3 injected style); lesson.css holds the only rule, ch3 `restyles_shared` is now []; screenshots _build/shots/onlylast/. Backup: 07-backups/2026-12-12-before-scaffolds/.
4. De-ICS343 the shared code: qbank grader prompt hard-codes the course, `ours` label text, 'Book' label; tutor2 reply visuals are networking-only (move to a course/system package).
5. DONE 2026-12-12: test_course.py and test_migrate.py take `[course]` and read everything from the build; kit rule fails for every chapter.
6. Course home + study set (a chapter panel #home exists already; synonyms already come from the course).
7. DONE 2026-12-12: HANDOVER section 4 rewritten for the current build (tools/build.py, tests, where courses and systems live, build_all.py for the old standalone decks).

## Phase 2 SHIPPED 2026-12-12 (version 1797035095-aee6)
Practice chapter chips (multi-select, saved), section cards grouped by chapter, real #mixed 10-question queue across chapters (saved in :qbnav.mix), routes #practice-ch4 / #practice-ch4-ch6, Practice rail chapter > section > questions; qb/qbnav/tutor2 storage through DB; tutor2 natively chapter-aware (engine/tutorshim.js deleted; chapter-local slide numbers in [[go:N]]); phone/tablet chapter switcher in the progress row; Ch3 KEY 31/46 -> 19/46 (one per slide class activity). Tests: test_course, test_migrate (219/225, 54/54, 54/54), run_legacy_on_course (150 items NOT OK {}), test_phase2 all ERRORS []. Backup before Phase 2: 07-backups/2026-12-12-before-phase2/.
Open: real tutor in the artifact ([[go:N]] uses chapter-local numbers now); localStorage-sharing probe + Copy-progress button on old Ch4/Ch6 decks if needed; crumb in Practice shows Learn chapter; .only-last duplicates in the legacy templates (ch3 m1/m3 fixed 2026-12-12); Phase 3 (course home + study set, first system net-stp moving the ports kind out of qbank, synonyms to course), Phase 4 (retire build_all.py and .tpl.html), skill update with all lessons learned.

## (done) Running now (2026-12-12, after Phase 1 shipped, usage 65%)
- Phase 2 agent: qbank chapter level + #mixed, DB adapter for qb/qbnav/tutor2, tutor2 chapter-aware (delete engine/tutorshim.js), phone chapter switcher. Edits design/qbank.js, tutor2.js, lesson.css, engine/*.
- Ch3 KEY agent: only imp/keyWhy in QB items of ch3/parts/m1..m5.js.
When both land: build tools/build.py ics343, run test_course, test_migrate, run_legacy_on_course, check no slide ids changed, republish to slug 0cd8f732-51c3-4352-b98f-7a5bf0c1b9ff. Stop at 85% of the 5-hour limit (Asim's rule).

## Phase 1 SHIPPED 2026-12-12
Combined deck built by `cd 04-source; python tools/build.py ics343` -> `_build/ics343/index.html` (1.49 MB), published to the old Ch3 slug, renamed "ICS 343 Fundamentals of Computer Networks". Includes the rebuilt Ch3 (234 slides), Ch4 54, Ch6 54. Tests: test_course, test_migrate, run_legacy_on_course (test_qb 150 items NOT OK {}, test_tutor2) all ERRORS []. Migration: Ch3 219/225 old slides map (6 orphans = slides turned into D-checks, only 'seen' lost), Ch4/Ch6 54/54. Ch4 and Ch6 standalone links stay live (their progress lives under those artifacts unless localStorage is shared; probe pending).
Phase 2 follow-ups (from the Phase 1 agent): qbank chapter chips + real #mixed queue + chapter level in Practice rail, drop 'Ch N ·' shim, route qb/qbnav/tutor2 through DB; tutor2 chapter-aware natively then delete engine/tutorshim.js; Copy-progress button on old Ch4/Ch6 decks if storage is not shared; phone chapter switcher (UI/UX agent); remove duplicate .only-last CSS; real tutor + fonts + back button checks in the artifact; Phase 4 retire build_all.py and .tpl.html. From now on build Ch4/Ch6 standalone only if needed; the course deck is the main product.

## Ch3 rebuild results so far (2026-12-12)
- m1 DONE (12 question-style -> 0; 34-slide module deck; ERRORS []).
- m2 DONE (14 on teaching slides + 12 mid-teaching drills/B-practice -> 0; practice block of 13 slides at module end; 64-slide module deck; ERRORS []).
- m5 DONE (20 -> 0; 38-slide module deck; ERRORS [], test_qb NOT OK {}).
- m4 DONE (29 question-style on 23 hooks -> 0; D1-D7 became 7 quick checks (9 -> 16 checks); drills to the module end; 57-slide module deck; 2468 independent number checks, 0 bad; ERRORS []). Lab prediction step kept on purpose (centerpiece). Original backup: _build/m3agent/m4.orig.js.
- m3 DONE (13 -> 0; 2 new quick checks C1c, C2; 42-slide module deck; ERRORS []).
- Full rebuilt Ch3 deck: 234 slides (was 225), test_ch3 ERRORS [] at 390 and 1180 (build: _build/ch3full/). Not republished on its own link; ships in the combined deck.
- Decision: do NOT republish the rebuilt Ch3 on its own deck. It adds/removes many slides and would scramble saved progress (stored by slide index). Ship it inside the combined deck, whose id-based store migrates progress via courses/ics343/legacy/ch3.order.json.
- Asim is away; budget rule from him: keep working until the 5-hour usage reaches 85%, then stop (check with get_usage).

## In progress (2026-12-12, started after the tutor fix)
- Ch3 interactive rebuild: 5 agents, one per module, each editing only `04-source/ch3/parts/mN.js`; brief `design/INTERACTIVES-BRIEF.md` + `design/INTERACTIVES-BRIEF-CH3.md`; module decks build to `_build/m3agent/`. Backup before: `07-backups/2026-12-12-before-ch3-rebuild/`.
- KEY re-marking for Ch4/Ch6: 1 agent, edits `imp`/new `keyWhy` in ch4/ch6 questions.js and displays `keyWhy` via design/qbank.js + lesson.css. Rule: evidence from slide examples/figures, slide-worked calculations, or past exams; about a third per section. Ch3 KEY to be redone after its rebuild.
If a session is cut off: resume each agent (its edits are on disk) or re-brief from the same files.

## Next (as of 2026-12-12)
1. Rebuild Ch3's question-style interactives as models (same INTERACTIVES-BRIEF.md + slide-fidelity rule); per-module agents.
2. Test the real tutor once in the published page.
3. Combined deck, skill update (HANDOVER section 5 items 5 and 6).
4. Open notes from the Practice agent: History API back button untested inside the real artifact frame; phone meta row wraps; top-bar crumb shows the Learn section in Practice.

## (old) Order of work after the agents report
1. Review each rebuild (read report, look at screenshots), have a separate agent recompute every number in the new models, run all tests.
2. Apply the Ch3 m2/m4 fixes, rebuild, test.
3. Republish all three to the slugs above; test the real tutor once in the browser.
4. Rebuild Ch3's question-style interactives the same way (about 41 of 77 in m2+m4 alone are question-style).
5. Later: combined deck, skill update (HANDOVER section 5 items 5 and 6).
Still unknown: the Ch4/Ch6 quiz date. Ask Asim.

## Future stack evolution (agreed 2026-12-12: NOT now, only when Asim says)
Stay on Claude artifacts; evolve in steps, no rewrite. Order: (1) split the single file into a shell + per-chapter/per-course files in one multi-file artifact, loaded on demand (first verify an artifact page can fetch its own files); (2) TypeScript + esbuild for engine and systems, Preact or Svelte for app chrome only (slides and SVG models stay hand-built); (3) cross-device progress via the artifact db capability; (4) Markdown content with named components, when the second course starts. Leave artifacts for a hosted app (Next.js + database + own API key) only if other users, accounts or an app store are wanted.

## Wide (full-width) slide layout: parked 2026-12-12
Asim liked the demo (https://claude.ai/artifact/XjbHjKezhb8u2vV8oPiaei, files in 04-source/design/wide/, NOTES.md lists what adoption needs) but parked it: too many risks for now. Revisit after the diagram redesign (04-source/design/visuals/), because a wide layout pays off only when the right-hand column holds genuinely helpful images or diagrams.

## SWE 316 course (2026-12-14)
Link: https://claude.ai/artifact/AJsDkyhbYMcvauRop94iib  slug 4b60d757-f391-4232-a51e-cc6b26d42908 (private, declares sample).
Ship build: `python -P tools/build.py swe316 --only ch8,ch9,... --out ../08-publish/swe316-course.html` (--only now takes a comma list of finished chapters), then publish_files to the slug. Chapter brief: courses/swe316/BRIEF-SWE316.md, recipe: courses/swe316/RECIPE.md.
Live at version 1797265433-b087: ch8, ch9, ch11, ch12, ch13. NOT built yet: ch14 Facade, ch15 Command, ch16 Template Method, ch4 OCP+coupling/cohesion (scaffold starters only). Next: one chapter agent at a time with BRIEF-SWE316.md, then build with --only <finished list> and republish. Open: the test_qb run was flaky (crash, then timeout) while other agents were running; rerun it once when nothing else is running.
Asim feedback 2026-12-14 (linked learning: guiding question, problem-fix chain, frame at start/turns/end, STORY.md first) is in BRIEF-SWE316.md. It is not yet applied to the five live chapters; a later pass can add an end slide per chapter (explain in own words, problem-fix chain, link to next).
New source 2026-12-14: practice final exam + key and practice quiz (Observer, Facade, Command, Template Method) + key, as PDFs and extracted text in 04-source/courses/swe316/_src/practice/. Not yet added to any chapter. Plan: chapter agents use these as extra questions (from: new, or a "practice" source) and as a check on their answer keys; ch13 Observer can take its share in a short pass.
Live 1797270682-0510 (2026-12-14): all 9 chapters built; ch14/15/16/ch4 are one placeholder slide + full Practice sets. Every slide check src is tagged Past exam / Practice exam / Generated. Not done: rewriting off-style generated checks in the instructor style; moving the 9 new exam checks from mixed review to right after their concept slides; slides for ch14, ch15, ch16, ch4. Question notes: 08-publish/swe316-course.md (+ per-chapter md).
Live 1797270943-3561: ch14 Facade has 20 teaching slides (compact, figures not reviewed by eye, 2 slides overflow at 390px). Still placeholder: ch15 Command, ch16 Template, ch4 OCP/coupling.
Asim 2026-12-14: Practice panel is too confusing. Done: cards now show a source tag (Past exam . id / Practice exam . id / Generated), green/blue/grey. Open for next session: a simpler Practice layout (cards whose prompts all read "Mark each statement as true or false" look identical: show the first statement or topic as the card text; filter chips for Past / Practice / Generated; fewer layers between the panel and the questions). Send it through the design agent.
Live 1797272844-2aa1 (artifact is now PUBLIC: republish with shared_live public + artifact_title). Pattern structure diagrams ch8, ch9, ch11-ch14 now show the original lecture slide below (origfigs.js per chapter) and were corrected against it. Left: ch14 lines between subsystem boxes; ch13 0..* label position; ch14 overflow at 390px on violation, check-demeter, finish; Strategy Border/Weapon figures have no original.
Live 1797276568 approx (2026-12-14 night): ALL 9 chapters have teaching slides (ch4 first: OCP/coupling/cohesion; ch8 9 11 12 13 14 15 16). Full test_course swe316: only 3 ch14 phone overflows, fixed after (wrap rule in engine/course.css). ch4 agent choices to confirm with Asim: 50% vs 5% biography discount, coincidental cohesion, own examples (Teller, Addressee). ch16 build notes restyles_shared fk.
Live 1797277819-2cad (2026-12-14 ~20:00): full test_course swe316 ERRORS []. Added: Facade 46 slides/15 checks, exam-eve review chapter (last), practice v2 UI (SWE-only, gated lay-wide), ch8/ch9 real exam checks, mastery fixes, key audit (KEY-AUDIT.md: no wrong keys), all source lines hidden for SWE (sources in 08-publish/swe316-sources.md). Open: KEY flag inconsistent (proposed rule: KEY = repeats across exams); ch4 choices (50% vs 5%, coincidental cohesion, own examples); SW4-P06bc debatable.
Live 1797279053-1a07: KEY rule applied (58 KEY, KEY-RULE.md), redesigned chapter cards + Practice revision-set panel (SWE-only, design/ux/CARDS-AUDIT.md). test_course swe316 ERRORS [] after updating its card selectors to accept the new u1-cc cards.
Live 1797282380-970f (PUBLIC, shared with 200+ students): course.json "public": true makes build.py strip comments, origin fields, captions/alt, rename origin ids (public-idmap.json) and scrub origin prose. Private origin record stays in source files and 08-publish/swe316-sources.md. Leak scan zero. Write-in questions (45, WRITE-IN.md) and fixit kind live. Run the leak scan in this note before every publish.
