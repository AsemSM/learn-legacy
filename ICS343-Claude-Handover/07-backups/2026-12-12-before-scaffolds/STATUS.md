# Status, 2026-12-11 (written by the new account before a usage limit)

Read HANDOVER.md first, then this. This file says what changed since the handover and how to resume.

## Live decks (new account, owned by Asim, private), updated 2026-12-12
| Deck | Link | Slug | Version |
|---|---|---|---|
| Ch4 LANs | https://claude.ai/artifact/Y4PwfkjCSUbx7xwWG9Ljv4 | fb84ab2a-c4bd-4a18-a015-ece89365ad05 | 1797031602-5f72 |
| Ch6 Devices and VLANs | https://claude.ai/artifact/RHxVqT58eS9Z6YhHjiLyyp | c4b96df3-bcb0-4084-93d3-2ebba3391a87 | 1797031605-cfd5 |
| **ICS 343 combined course (Ch3+Ch4+Ch6)**, was the Ch3 deck | https://claude.ai/artifact/2b1shxMsXB2HQNYxBrqmbC | 0cd8f732-51c3-4352-b98f-7a5bf0c1b9ff | 1797036377-e8b8 |

All three are built from the live `04-source` (no more clean-build workaround) and include: Ch4/Ch6 interactive rebuilds (models on the professor's figures, drills on `Practice ·` slides), the Practice card pages in all decks (design/qbank.js, lesson.css, PROPOSAL-practice-pages.md), the numOf grader fix, and every Ch3 fix (m1, m5, m4 ALOHA, the 21 m2/m4 widget and verifier items). All declare `sample`. Full test run before publishing: test_ch3 (225 slides), test_ch4, test_ch6, test_qb ch3 (150 items), test_tutor2 all `ERRORS []` / `NOT OK {}`. Real tutor: Asim saw `invalid_request` in Ch3 on 2026-12-12. Cause found: the dlcalc tool description was built from every DL op doc (7,252 chars; sample tools allow 1 KB). Fixed in ch3.tpl.html (short description + op "help" returning the docs), republished as 1797030261-9502. Ch4/Ch6 descriptions were already under 1 KB. Waiting for Asim to confirm the real tutor answers now.
Build: `cd 04-source; python build_all.py ch3|ch4|ch6 _build/<name>.html`, copy to `08-publish/`, publish_files to the slug with base_version from get_artifact.

## New rules from Asim today (also in Claude Code memory)
1. Teaching slides must not have question-style interactives (predict, type-the-answer, fill-in, sort/tag/match quizzes). They get models he manipulates and watches. Questions belong only in quick checks, `Practice ·` drill slides and the Practice tab.
2. Models stay close to the professor's slide figures: same layout, labels, field names and example values, because exam questions come from them.
3. Practice should be real pages with outlined card boxes and many navigation routes, like his old app `C:\Users\Asems\Downloads\ICS 343 practice.html` (structure only, not its look).
4. Republish to the same link after every verified change.
5. He throws tasks in any order; the assistant arranges them, assigns agents and checks results.

## Tooling added
- `04-source/build_all.py`: path-independent build. `python build_all.py ch4|ch6|ch3 [out]`, `python build_all.py ch3 N` for a module test deck. Reproduces the published Ch3 byte for byte.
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
Next engineering, in order: platform gaps 2, 3, 4, 6 below; then a second course or Ch1/7/9/10 decks via docs/BRIEF-NEW-COURSE.md and BRIEF-NEW-CHAPTER.md.

## Docs written 2026-12-12
- 04-source/docs/BRIEF-NEW-CHAPTER.md (the one brief for chapter agents; supersedes ch3/BRIEF.md and the INTERACTIVES briefs) and BRIEF-NEW-COURSE.md (new subject, with an ICS 321 example sketch).
- 02-skills/course-lesson-slides/SKILL.md rewritten for the platform (old one kept as SKILL.v1.md); .skill zip rebuilt. Asim should re-add the .skill to his account.

## Platform gaps found while writing the docs (next engineering work, in order)
1. DONE 2026-12-12: build.py enforces explicit slide ids for chapters without `"legacy_ids": true` (ch3/4/6 have it), refuses reserved ids, prints id changes; calc description no longer trimmed, fails over 1000 bytes, now lists only the current chapter summary + help/find (ch3 510 bytes); `help` returns every namespace.
2. DONE 2026-12-12: systems layer. `04-source/systems/<id>/system.json` + JS wrapped by the build in `U1.system(id, meta, function(K){...})`; hook `K.kind(name,{label,render,answerText,keyText})` adds a Practice question kind (`U1.kinds`, looked up by qbank.js and tutor2.js). course.json `"systems": ["net-stp"]`; build.py packs listed systems before the chapters, validates system.json, fails on unknown ids, missing files, declared vs registered kind mismatch, and question kinds nobody registers. The `ports` kind moved to `systems/net-stp/ports.js` unchanged (its CSS stays in lesson.css). build_all.py standalone decks get the registry + systems too. New test `tests/test_systems.py` (ports P6-6/P6-7 identical to the pre-change build at 1180 and 390). Contract in docs/PLATFORM-PLAN.md. Not built yet: system calc ops, widgets, tutor visuals, system CSS. Backup: 07-backups/2026-12-12-before-systems/ (includes index.before.html). Not republished.
3. Scaffolds tools/new_chapter.py and new_course.py.
4. De-ICS343 the shared code: qbank grader prompt hard-codes the course, `ours` label text, 'Book' label; tutor2 reply visuals are networking-only (move to a course/system package).
5. DONE 2026-12-12: test_course.py and test_migrate.py take `[course]` and read everything from the build; kit rule fails for every chapter.
6. Course home + study set (a chapter panel #home exists already; synonyms already come from the course).
7. HANDOVER section 4 build notes are stale: the main product is built with `python tools/build.py ics343`.

## Phase 2 SHIPPED 2026-12-12 (version 1797035095-aee6)
Practice chapter chips (multi-select, saved), section cards grouped by chapter, real #mixed 10-question queue across chapters (saved in :qbnav.mix), routes #practice-ch4 / #practice-ch4-ch6, Practice rail chapter > section > questions; qb/qbnav/tutor2 storage through DB; tutor2 natively chapter-aware (engine/tutorshim.js deleted; chapter-local slide numbers in [[go:N]]); phone/tablet chapter switcher in the progress row; Ch3 KEY 31/46 -> 19/46 (one per slide class activity). Tests: test_course, test_migrate (219/225, 54/54, 54/54), run_legacy_on_course (150 items NOT OK {}), test_phase2 all ERRORS []. Backup before Phase 2: 07-backups/2026-12-12-before-phase2/.
Open: real tutor in the artifact ([[go:N]] uses chapter-local numbers now); localStorage-sharing probe + Copy-progress button on old Ch4/Ch6 decks if needed; crumb in Practice shows Learn chapter; .only-last duplicates in ch3 m1/m3 and the legacy templates; Phase 3 (course home + study set, first system net-stp moving the ports kind out of qbank, synonyms to course), Phase 4 (retire build_all.py and .tpl.html), skill update with all lessons learned.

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
