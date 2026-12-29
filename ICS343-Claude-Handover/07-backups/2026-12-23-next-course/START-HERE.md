# START HERE: map of this folder

**Continuing the ICS 343 redo? Read `ICS343-HANDOFF.md` and nothing else first.**

**Starting a new course?** Paste `NEW-COURSE-PROMPT.md` (in this folder) into the new chat, filling in section 7.


**New course in progress: read `NEW-COURSE-NOTES.md` (this folder) first.** It holds every fact Asim has given about the new course (scope, exam format, decisions).

This folder holds a lesson-deck platform and two courses built on it: ICS 343 (networks) and SWE 316 (design patterns). To build a new course, read `ICS343-Claude-Handover/NEW-COURSE-START.md` first.

## Read, in this order
1. `ICS343-Claude-Handover/NEW-COURSE-START.md`: what to send, the first prompt, what the system does, lessons.
2. `ICS343-Claude-Handover/SWE316-RETROSPECTIVE.md`: how the decks were made, the voice, the problems, the improvements.
3. `ICS343-Claude-Handover/04-source/courses/swe316/BRIEF-SWE316.md` and `RECIPE.md`: the chapter brief and the platform how-to (the reference course).
4. `ICS343-Claude-Handover/03-memory/MEMORY.md`: the student's preferences.
5. `ICS343-Claude-Handover/04-source/docs/` (`BRIEF-NEW-COURSE.md`, `BRIEF-NEW-CHAPTER.md`, `PLATFORM-PLAN.md`, `STANDARDS.md`): platform reference, read as needed.
6. `ICS343-Claude-Handover/STATUS.md` and `HANDOVER.md`: history and live links (long; skim).

## Work in (the live platform)
`ICS343-Claude-Handover/04-source/`
- `tools/`: build (`build.py`), scaffolds (`new_course.py`, `new_chapter.py`), `public_strip.js`, `export_md.py`
- `engine/`, `design/`: shared runtime (Learn view, Practice, tutor, code colours, CSS)
- `courses/swe316/`: **reference course** (chapters `ch4 ch8 ch9 ch11-ch16 review`, `_src/` sources, logs)
- `courses/ics343/` plus `ch3/ ch4/ ch6/`: the older ICS 343 course (content folders live at the `04-source` root)
- `tests/`: `test_course.py <course>` (run after layout changes)
- `systems/`: plug-ins (net-stp)
Outputs go to `ICS343-Claude-Handover/08-publish/` (built pages, md exports, `swe316-sources.md` = private question origins, never publish).

## Leave alone unless needed
- `04-source/_build/`: build and test output, safe to ignore
- `04-source/app/`, `/lesson-platform/`: an older experimental Vite app, not used by the build
- `01-course-files/`: ICS 343 source material
- `02-skills/`: old skill packages (reference only)
- `05-built-decks/`: old standalone ICS decks (frozen)
- `06-verify/`: old verification work
- `07-backups/`: backups before risky edits (restore from here if needed)
- `TASKS.md`, `LESSONS.md`: old task log and notes
- `/scratch_ch4_backup/`: a scratch backup
- `/SWE 316 Software Design and Construction/`: the SWE 316 raw course material (already extracted into `courses/swe316/_src/`)
- The two PDFs at the top: student revision files (practice final and quiz solved)

## Rules of thumb
- Don't redesign the platform; extend it. SWE 316 is the quality bar.
- Back up a shared file to `07-backups/<date>-<topic>/` before editing it.
- Before publishing a public course: build, test, and run the leak scan (see `NEW-COURSE-START.md`).
