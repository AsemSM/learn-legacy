# ICS 343 redo: continue from here

**Latest state (2026-12-22): build r60 is live on the students link and both private links, tests clean. The course is finished; the newest entries are at the end of `ICS343-NOTES.md`. The next course starts from `NEXT-COURSE-PROMPT.md`.**

For any Claude account opened on this folder. This file, with the files it names, holds everything the previous session knew. You do not need its chat.

## The job in three lines
Asim is a KFUPM software engineering student. He wants a complete interactive study deck for ICS 343 (Computer Networks), built new on the lesson platform in this folder, better than the SWE 326 and SWE 363 decks. The measure of every choice: does it raise his final exam score?

## Status (update at every ship and every stop)
| Step | State |
|---|---|
| 1. Read the material, write the ideas prompt | done 2026-12-19 |
| 2. Plan | done; Asim said go 2026-12-19 (build night) |
| 3. Build | **done 2026-12-19, first complete version.** All ten chapters, the problem sets, the drills and the two mock finals are live |

| Chapter | Slides | Practice | Cold reader | Shipped |
|---|---|---|---|---|
| ch7 | done | done | PASS | yes |
| ch8 | done | done | PASS | yes |
| ch3a | done | done | PASS | yes |
| ch3b | done | done | PASS | yes |
| ch3c | done | done | PASS | yes |
| ch4 | done | done | PASS | yes |
| ch6 | done | done | PASS | yes |
| ch2 | done | done | PASS | yes |
| ch13 | done | done | PASS | yes |
| rev | done | done | PASS | yes |
| exam room | two timed mocks (`booklets/mock-final-1`, `-2`, from `_tools/mocks.js`) | | | yes |
| drills | 18 generators (`np-drill` in `systems/net-practice`), sets `booklets/<ch>-drill` | | | yes |

**Round 2 (2026-12-19, after his first feedback): done.** Invisible and chopped diagrams fixed, two teaching passes over all nine final chapters with a fact check after each, Workbench theme redesigned, Ch4 and Ch6 drills, a mock with a new paper every time, missed questions that come back by themselves. Details: `ICS343-NOTES.md` "Round 2", method and bar: `04-source/courses/net343/ROUND2.md`.

Live pages (same build on both):
- **Public, the link students use:** https://claude.ai/artifact/2b1shxMsXB2HQNYxBrqmbC , slug `0cd8f732-51c3-4352-b98f-7a5bf0c1b9ff`. Asim said yes to replacing the old deck here. Republish needs `shared_live:"public"` and `artifact_title`.
- **Private working copy:** https://claude.ai/artifact/CjTkPkyuTDUGaDYKZzxGjy , slug `5f023f6b-35d8-4583-878c-88185aa33a00`.
Both declare `sample`. Built copy: `08-publish/net343/index.html`. The old deck's last file: `08-publish/ics343-course.html` (course `ics343` still builds).
More checks before shipping: `courses/net343/_tools/fig_all.py`, `edge_all.py`, `open_all.py`, `test_fresh.py` (each header has the command).
Ship with `bash courses/net343/_tools/ship.sh <chapters>` (from `04-source/`), then republish to the same slug. Lessons: `courses/net343/RECIPE.md`.

**Next action:** round 3's P0 items and the hover fix are done; see `ICS343-NOTES.md` "Round 3, P0 and hover" for what is left. Wait for Asim before starting the rest.

## Read, in this order
1. `claude-memory/MEMORY.md` and its 9 short files: how Asim works and what he expects. (If your own memory already holds the same files, skip this.)
2. `ICS343-NOTES.md`: course facts, scope, exam format, decisions, unknowns.
3. `ICS343-PLAN.md`: chapters, engines, questions, waves.
4. `ICS343-CONVENTIONS.md`: the rule for every figure and key.
5. `ICS343-BRIEF.md`: what a chapter must be and the checks before it ships.
6. `ICS343-REDO-PROMPT.md`: Asim's own words for this project, including how to work while he sleeps. It wins over the plan where they differ. Its steps 1 (ideas prompt) and 2 (plan) are done: begin at its step 3. `tools/r3_shoot.py` in it means `design/redesign-2026-12/v3/tools/r3_shoot.py`.
7. As needed: `ICS343-IDEAS-REPLY.md` (raw ideas), `SWE326-NOTES.md` (lessons from the last course; grep FIX LADDER, NOTATION, BEATS, DESIGN, AUTONOMY).

**Ignore for this project:** the inner folder's `STATUS.md`, `TASKS.md`, `HANDOVER.md` and `LESSONS.md` (the old deck, old stop rules), and the 68-72% usage rule in `SWE326-NOTES.md`. Here the stop is about 90%.

## Where things are
Outer folder = this one. Platform = `ICS343-Claude-Handover/04-source/`.

| What | Where |
|---|---|
| Slides as text and images, full textbook, solutions, homework | `04-source/courses/ics343/_src/`, start with `MAP.md` |
| 677 MCQ, the book's questions, T252 midterm | `ICS343-question-bank/`, start with `INDEX.md` |
| Build, checks, scaffolds | `04-source/tools/`, `04-source/tests/` |
| Reusable systems | `04-source/systems/` (reading, test-practice, test-graph, net-stp, code-panel, web-live, ui-palette) |
| Reference courses | `04-source/courses/swe326/`, `swe363/`, `swe316/` (each has a RECIPE.md) |
| Old ICS 343 deck (keep, don't port) | `04-source/ch3`, `ch4`, `ch6`, `courses/ics343/` |
| Backups | `07-backups/<date>-<topic>/` inside the inner folder |
| Built pages | `08-publish/` |

## Commands (run from `04-source/`)
```
python -P tools/new_course.py net343 --title "Fundamentals of Computer Networks" --code "ICS 343"
python -P tools/new_system.py <id> ...        (read its header first)
python -P tools/new_chapter.py net343 ch7 --num 7 --title "..."
python -P tools/build.py net343 --only ch7
python -P tools/build.py net343 --only ch7,ch8 --out ../08-publish/net343-course.html
```
- `build.py --out` needs a Windows path (`C:/...`) or a relative one; `/tmp` style paths fail inside Python.
- Set `PYTHONIOENCODING=utf-8` for the tests. Use `python -P`, not `python -I` (the packages are in the user folder).
- Needed and present on this PC: Python 3.11 with playwright, pypdfium2 and Pillow; Node 24. `pdftotext` works, `pdfinfo` does not.
- Baseline on 2026-12-19: swe316, swe363 and swe326 all build without errors.

## Publishing
- Publish with your account's artifact tool. An artifact belongs to the account that made it, so **you cannot republish links made by another account**. Make a new one for `net343`, private, with the `sample` capability declared (the tutor needs it), and write its link, slug and version above.
- Later republishes go to the same slug with `base_version`. If Asim has made it public, also pass `shared_live:"public"` and the title.
- If the app has no artifact tool, build to `08-publish/net343-course.html` and tell him: it opens in a browser, but the tutor won't answer there.
- The old public ICS 343 link now holds the new deck (see the status section).

## Wave 0 details
- **Back up first** (to `07-backups/<date>-net343-start/`): `engine/`, `design/*.js`, `design/*.css`, `design/looks/`, `tools/`, `systems/`, `tests/`.
- **course.json:** the scaffold writes only the basics. Add `layout`, `look`, `public`, `glossary`, `notation`, `qb`, `home` by hand from `courses/swe326/course.json`. Create `glossary.json` and `symbols.json` in the same shape as swe326's (the format is in `systems/reading/README.md` and the header of `tools/prose_audit.py`). In `tutor.md` fill the textbook line; model the rest on swe326's.
- **Chapters ch3a, ch3b, ch3c:** `--num 31`, `32`, `33`. No tool shows a label such as 3A, so use plain titles unless you add a small label field.
- **Question items:** the shape is in `docs/BRIEF-NEW-CHAPTER.md` section 5.6, `systems/test-practice/README.md` (`fig`) and `courses/swe326/ch7/questions.js`. Source tags come from `qb.words` in `course.json`, chosen by each item's `from`.
- **Bank converter:** none exists yet; write `courses/net343/_tools/bank.py`. Input: `ICS343-question-bank/text/*.txt` (questions by number, then a key table at the end with the letter and explanation) and `ch7-practice-quiz.json` (`q`, `o`, `a`, `e`, `p` = topic; 1 to 4 in scope, 5 to 7 out; n 179 has only three options). Output: one draft `bank.json` per chapter, plus a list of the items that need a figure cropped from the PDF in `original/`.
- **net-practice kinds:** register with `K.kind('np-grid', {...})` and list them in its `system.json` `"registers"`, as `systems/test-practice/kinds.js` does. Suggested key: `a:{rows:[[cell,...]], blanks:[[row,col]], order:'the order a student fills them', slips:{'r,c':{value:{why,tag}}}}`. The builder may improve it; document it in the README.
- **Original slide PDFs**, if one must be read again: `../KFUPM Term 261/ICS 343 Computer Networks/Course Content/` (next to this folder, inside `University`).
- **Tool names in the desktop app:** usage is `get_usage`, publishing is `publish_files`, capabilities are `declare_capabilities`. Some load only after a tool search. If one is missing, work without it.

## Rules that never bend
- **No em dashes anywhere.** It is his one hard rule.
- Never publish: his name, any student ID, the T252 written scan, other students' work, `_src`, solutions.
- Never delete anything you did not create in your session. Back up shared files before editing. swe316, swe363 and swe326 must keep building and passing.
- Summarise the textbook in your own words.
- Don't tie scope or quality to the exam date. He may keep the date to himself on purpose.

## Working rhythm
- After the go-ahead, decide alone and write decisions in `ICS343-NOTES.md` under "Decided while Asim slept". Don't ask, don't wait.
- 3 to 4 agents on separate files, cheaper models for readers and small fixes, resume an agent that holds context. Schedule a wake-up as a heartbeat if you have that tool.
- Check the usage limit at each agent report. At about 90% of the 5-hour limit: ship what is verified, update this file, write `ICS343-MORNING-REPORT.md`, stop.
- **Before you stop for any reason, update the status table above and the notes.** The next account sees only these files.
- If you change a principle in your own memory, copy the file to `claude-memory/` too.
