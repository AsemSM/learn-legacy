# Task inbox (PM board)

Rule (Asim 2026-12-13): work is not only bug fixing; every system (UX, tutor, notes, Practice, diagrams) gets an exploration track that tries and tests alternatives, and new systems get scouted. Fixes go to the system level.

Every task Asim gives goes here the moment he gives it. Status: RUNNING (agent working), QUEUED (waiting on a file lock or another task), WAITING ON ASIM, PARKED (his call: later), DONE.
Last updated: 2026-12-13.

## Running
| # | Task | Owner | Notes |
|---|---|---|---|
| 3 | Standing UX improvement: batch 2 DONE (rail tile, short Practice source line, frosted theme disc, Show hint under options), waiting to publish with notes; next batch needs engine.js (batch 1 done 2026-12-13: touch targets, rail dot, tutor beside slide on laptops, quick-check dots, phone sheet header, circle theme reveal without View Transitions) | UX agent | Never stops: batch after batch. BACKLOG.md in design/ux/. |

| 7a | Diagram rollout: top 10 offenders then replace/static/simplify list, in chapter widget files; figure kit in design/figures.js | visuals rollout agent | Asim 2026-12-13: diagrams open complete, Play runs motion; class activities stay on slides as labelled solutions; photos when they teach better (candidates listed, download needs Asim's OK). |
| 3b | UX batch 3: accessibility (contrast, keyboard, labels), perceived performance, Practice section "From class activities" (qbank side) | UX agent | |
| 22a | Class activities in Practice: 29 found (Ch3 22, Ch4 0, Ch6 7); 15 new items + 26 refs to book questions; now integrating into questions.js | activities content agent | qbank side (refs, hint, ansFrom slides, slide link) with UX agent batch 3. |
| 25 | UX exploration track: alternative directions for elements and whole pages, prototyped and tested (design/ux/explore/, EXPLORE.md); whole-page winners go to Asim | UX agent (+ its sub-agents) | Asim 2026-12-13: not only bug fixes. |
| 26 | Product scout: research new systems (exam simulator, formula trainer, concept map, glossary, etc.), prototype and test top 3 | scout agent | design/scout/PROPOSAL.md |
| 24 | Fact-check DONE (0 wrong keys, 0 wrong facts; 5 misleading, 2 source mismatches, 7 minor; exporter bugs). Now: system fixes (export test, content lint: exam claims, errata registry, facts registry, srcQuote) + the 14 fixes | content QA agent | 06-verify/factcheck-2026-12-13.md |
| 7b | Engine: complete-first step player (32 figures), figures.js include, UX engine backlog, in-app Markdown download | engine agent | Owns engine.js, shell.html, build.py include lines. |
| 11 | Notes phase 2: measure the check, resurfacing on related slides and after misses, search, "From your notebook" in tutor, formula situations, Test me card | notes agent | Owns notes.js, notes.css, tutor2.js. |
| 27 | Publish notes phase 1 + UX batch 2 | me | Clean build excluding in-progress work; tests running. |

## Queued (starts when its files are free)
| # | Task | Starts after | Notes |
|---|---|---|---|
| 8 | Gap 4: remove ICS 343-only bits from shared code (grader prompt, "Book" label, networking-only tutor visuals) | task 5 | |
| 10 | Move the ports (STP) CSS from lesson.css into systems/net-stp with a system CSS hook | task 3 batch | |

| 22 | Practice section "From class activities": content items in questions.js | UX agent's "Activities shape" in BACKLOG.md | Asim 2026-12-13. |
| 23 | Photos for slides where a photo teaches better | task 7a candidates + Asim's OK to download each | |
| 19 | Move ICS 343 content from 04-source/ch3, ch4, ch6 into courses/ics343/<ch>/ | tasks 5, 7 | Structure step noted in PLATFORM-PLAN. |

## Waiting on Asim
| # | What | Why |
|---|---|---|
| 14 | Re-add 02-skills/course-lesson-slides.skill to his account | Skill now has the writing and source rules |

Answered 2026-12-13: tutor "Hi" now gives a short greeting (fix confirmed on the real model); theme switch shows the quick fade (the circle reveal does not run inside Claude's frame, see task 17); notes: pick chapters each time, no exam dates.

## Parked (Asim: later)
- Wide full-width slide layout (demo: https://claude.ai/artifact/XjbHjKezhb8u2vV8oPiaei). Revisit after better diagrams. Needs "below/above" wording fixes (58 places).
- Stack evolution (multi-file artifact, TypeScript + esbuild, Preact, db sync, Markdown content). See STATUS.md.
- New chapters (Ch1/7/9/10) and a second course.

## Done (this session)
- Course Markdown export (tools/export_md.py; 08-publish/ics343-course.md + per chapter) delivered to Asim 2026-12-13. DONE 2026-12-13: Markdown export for another AI: `04-source/tools/export_md.py` (+ `tools/export_dump.js`) writes `08-publish/ics343-course.md` (469 KB, ~119k tokens) and `ics343-ch3/ch4/ch6.md`; all 326 slide ids + 18 Practice launchers once each, 86 checks, 75 book questions, deck positions match the published page. Not published.
- 5 DONE 2026-12-13: Notes phase 1. New design/notes.js + design/notes.css (packed by tools/build.py; TAB switch in notes.js drops the Notebook tab). Notes button on every slide opens the margin (desktop) / bottom sheet (phone): Idea / Formula (formula, symbols with units, use it when, tiny example, don't confuse with) / Mistake I made, his own question. Store u1:ics343:<ch>:notes, no cap, u + del tombstones. Tutor check with the exact-quote guard (max 2 flags, separate "Tutor check" box), Correct my wording only on tap with a diff and Accept/Reject, "I am sure it is right". Notebook tab: chapter > section > slide titles, views, search, Check the not checked. Test me on demand (chapters each time, formulas only, 12/24/All, misses come back in the session) and Last look (mistakes, formulas, missed, rest). Old tutor lines -> u1:ics343:notes-old, read only "From the tutor (old)"; the [[save:]] chip is now "Write a note on this" (empty note). engine.js and shell.html untouched (hooks wrap engine functions from notes.js). Tests: tests/test_notes.py; test_migrate expects meta.migrated notes-old. Shots: 04-source/design/notes/built/. Not published. Backup: 07-backups/2026-12-13-before-notes/.
- 9 DONE 2026-12-13: Ch4/Ch6 chapter.json tutor focus lines no longer say "for a quiz"; Ch3 was already neutral.
- Published 2026-12-13 (v1797111085-5856): question sources, UX batch 1, circle theme reveal, legacy build retired. Diagram research done (161 figures audited, 4 prototypes). Question sources on all 208 questions (not yet published); Ch4 waveform drill no longer claims "how exams ask it" (no exam backs it); 4 DONE 2026-12-13: Legacy cleanup (Phase 4). build_all.py, the three .tpl.html templates and the older template routes moved to 07-backups/2026-12-13-legacy-build/; every test runs on the course build; course build unchanged by the move. Standalone Ch4/Ch6 links stay as published.
- Ch4 fairness and bandwidth models; tutor reply fix + behaviour suite; plug-in systems; scaffolds; Course page + calmer Practice; 342 wording fixes + skill fix; dark/light toggle; wide demo; notes plan.
