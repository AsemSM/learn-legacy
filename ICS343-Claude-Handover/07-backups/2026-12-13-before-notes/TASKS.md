# Task inbox (PM board)

Every task Asim gives goes here the moment he gives it. Status: RUNNING (agent working), QUEUED (waiting on a file lock or another task), WAITING ON ASIM, PARKED (his call: later), DONE.
Last updated: 2026-12-13.

## Running
| # | Task | Owner | Notes |
|---|---|---|---|
| 2 | Research + audit diagrams; visual language; 4 prototypes | visuals research agent | design/visuals/ only. Asim's 3 problems: UI-styled, too complex, slow to grasp. |
| 3 | Standing UX improvement, batch 1 (backlog + CSS/shell fixes) | UX agent | Never stops: batch after batch. BACKLOG.md in design/ux/. |
| 4 | Legacy cleanup: retire build_all.py and the .tpl.html decks | cleanup agent | Only legacy files. |
| 5 | Notes phase 1 (+ task 9: neutral tutor focus lines) | notes agent | Holds engine.js, shell.html, migrate.js, tutor2.js; new design/notes.js. Pick chapters each time. |

## Queued (starts when its files are free)
| # | Task | Starts after | Notes |
|---|---|---|---|
| 6 | UX backlog items that need engine.js / qbank.js | task 5 | Plus: Practice rail old icon; tutor button icon-only on desktop; tapped tutor quiz option not highlighted. |
| 7 | Diagram rollout (rebuild worst diagrams first) | task 2 + Asim's OK on prototypes | Encode rules in skill and briefs. Asim 2026-12-13: not every diagram is bad (Ch3 Stop-and-Wait is good); rule for all step-throughs/animations: show the complete figure from the start, stepping/simulate as an optional mode. |
| 8 | Gap 4: remove ICS 343-only bits from shared code (grader prompt, "Book" label, networking-only tutor visuals) | task 5 | |
| 10 | Move the ports (STP) CSS from lesson.css into systems/net-stp with a system CSS hook | task 3 batch | |
| 11 | Notes phase 2 (resurfacing, related links, search by meaning, correct-my-wording) | task 5 | No exam plan: Asim picks chapters each time. |
| 17 | Theme switch: circle reveal does not run in Claude's frame (he sees the fade). Try a circle reveal that does not need the View Transitions API, or improve the fade | UX agent, next batch | |

## Waiting on Asim
| # | What | Why |
|---|---|---|
| 14 | Re-add 02-skills/course-lesson-slides.skill to his account | Skill now has the writing and source rules |
| 16 | Review diagram prototypes when task 2 reports | Decides task 7 |

Answered 2026-12-13: tutor "Hi" now gives a short greeting (fix confirmed on the real model); theme switch shows the quick fade (the circle reveal does not run inside Claude's frame, see task 17); notes: pick chapters each time, no exam dates.

## Parked (Asim: later)
- Wide full-width slide layout (demo: https://claude.ai/artifact/XjbHjKezhb8u2vV8oPiaei). Revisit after better diagrams. Needs "below/above" wording fixes (58 places).
- Stack evolution (multi-file artifact, TypeScript + esbuild, Preact, db sync, Markdown content). See STATUS.md.
- New chapters (Ch1/7/9/10) and a second course.

## Done (this session)
- Question sources on all 208 questions (not yet published); Ch4 waveform drill no longer claims "how exams ask it" (no exam backs it); 4 DONE 2026-12-13: Legacy cleanup (Phase 4). build_all.py, the three .tpl.html templates and the older template routes moved to 07-backups/2026-12-13-legacy-build/; every test runs on the course build; course build unchanged by the move. Standalone Ch4/Ch6 links stay as published.
- Ch4 fairness and bandwidth models; tutor reply fix + behaviour suite; plug-in systems; scaffolds; Course page + calmer Practice; 342 wording fixes + skill fix; dark/light toggle; wide demo; notes plan.
