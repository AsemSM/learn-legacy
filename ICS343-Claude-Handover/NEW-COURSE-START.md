# Start a new course deck on the existing lesson platform (for a new Claude account)

## A. What to send the new account

Zip and upload these, keeping the folder paths:
1. `ICS343-Claude-Handover/04-source/` (the whole platform). Skip `_build/` and any `node_modules/`.
   - `tools/`: `build.py` (the build, `--only`, `"public"` strip, leak-safe id renaming), `public_strip.js`, `new_course.py`, `new_chapter.py`, `export_md.py`
   - `engine/`: shell, slide engine, `course.css` (wide 16:9 layout, section route, stepper, scrollbars)
   - `design/`: `qbank.js` (Practice v2, fixit/written kinds, code editor, revision sets, KEY), `tutor2.js` (AI tutor), `hl.js` (IDE code colours), `lesson.css`, `figures.js`
   - `courses/swe316/`: **the reference course**, with every chapter, `BRIEF-SWE316.md`, `RECIPE.md`, `KEY-RULE.md`, the logs (`CONTEXT-AUDIT.md`, `WRITE-IN.md`, `CHECKS-TRIM.md`, `DEDUP.md` and others), `course.json` (`"layout":"wide"`, `"public":true`, `qb`)
   - `courses/ics343/`: the older course, for comparison only
   - `tests/`: `test_course.py` (run it after every layout change)
   - `docs/`: `BRIEF-NEW-COURSE.md`, `BRIEF-NEW-CHAPTER.md`, `PLATFORM-PLAN.md`, `STANDARDS.md`
2. `ICS343-Claude-Handover/SWE316-RETROSPECTIVE.md`: how it was made, the voice, the problems, the improvements, the ICS 343 gaps.
3. `ICS343-Claude-Handover/HANDOVER.md` and `STATUS.md`: history and conventions.
4. `ICS343-Claude-Handover/03-memory/MEMORY.md`, plus the memory files from this account (`C:\Users\Asems\.claude\projects\...\memory\*.md`): your working preferences.
5. The new course's material: the syllabus, the exam-scope sheet, the lecture pptx or PDF files, past exams and quizzes, practice exams and keys, and class activities.

## B. The first message to paste (edit the bracketed parts)

> You are continuing an existing lesson-deck platform, not starting a new one. Do not redesign or rebuild it. Read, in order: `SWE316-RETROSPECTIVE.md`, `04-source/courses/swe316/BRIEF-SWE316.md`, `04-source/courses/swe316/RECIPE.md`, `04-source/docs/BRIEF-NEW-COURSE.md`, and my memory files. SWE 316 is the reference: every new course must match its quality and features.
>
> New course: [CODE, title, school]. Exam: [date]. Exam scope: [list of lectures/topics, full or partial]. Material: [where the uploaded files are].
>
> Do this:
> 1. Extract the sources once into `courses/<id>/_src/`: lecture text, every slide rendered as an image, past and practice questions with their keys.
> 2. Scaffold with `tools/new_course.py` and `tools/new_chapter.py`. Copy `course.json` settings from swe316 (`"layout":"wide"`, `"public":true`, `qb`). Turn the exam-scope list into the chapter list, and do not include out-of-scope lectures.
> 3. Copy `BRIEF-SWE316.md` to `BRIEF-<ID>.md`, adapted to this subject. Keep every rule and direction in it; they are suggestions to apply with judgment, all together.
> 4. Build chapter by chapter, one agent per chapter. Write `STORY.md` first, then the slides. Publish each finished chapter immediately to one link.
> 5. Practice: past and practice exam questions only, word for word, marked with the exam dot. Apply the KEY rule (repeated across papers plus core points, about 6 to 8 per chapter). Slide checks: at most one per concept.
> 6. Before every publish: build, `tests/test_course.py <id>`, the leak scan, and the full-slide overlap/clip scan after any layout change.
> Work token-efficiently: 3 to 4 agents per wave, grep and offset reads, short reports, publish after each verified change.

## C. What the system already does (do not rebuild)

**Learn view**
- Course home with a compact card grid (pattern glyph, progress, Continue/Practice) and an exam-eve review chapter.
- A 16:9 two-column layout: text left, figure or model right. Tall figures show in full; wide code scrolls.
- Section route pills under the title on section-start slides, and short section names (1 to 3 words).
- Concrete opener, journey story, problem-and-fix chain, own-words recap, summary, concept index.
- Interactive models: step players, selects, sequence diagrams, live simulators.
- IDE-coloured code, slide-style UML, and originals under redrawn diagrams.
- Quick checks with "why not" for each wrong option; letter and number keys pick an answer.

**Practice view**
- Revision-set panel (chapters, KEY only, size), chapter strip, accordion sections with compact question bars.
- Question types: multiple choice, true/false, multi-select, fill-in, written answers, find-and-fix (`fixit`) and a code editor. These can be converted to multiple choice when wanted.
- AI tutor grading that is lenient on syntax and judges the design point, shown as a structured grade card.
- A yellow exam dot, KEY questions, to-review, marks, arrow-key navigation, saved progress, and a reset.

**Tutor:** a slide, chapter or question tutor with tools (lesson search, open slide, student progress). It needs the `sample` capability declared on the artifact.

**Public build:** origin fields, comments and origin-coded ids are stripped; the private record goes to a sources markdown file.

**Exports:** `tools/export_md.py` (the whole course or one chapter as Markdown).

## D. Lessons to carry over (from the retrospective)

- Scope first. Out-of-scope topics (like Decorator in SWE 316) must never enter.
- Self-contained slides: no "slide 7 says", no "the activity sheet", no "posted X.java".
- Book-author voice: prose over bullets, no fixed formulas like "Problem: ... Fix: ...". Occasional humour or sarcasm, at most once per chapter.
- Draw every figure as SVG from the slide image. Never describe a figure in words or as text art. Scan every `<pre>` block at the end.
- Write in the course's language (Java, not C#, for SWE 316).
- Ask one short question when the output format is unclear, especially under time pressure. Offer what already exists before building something new.
- The ICS 343 decks lack most of these features. If you update ICS 343, enable them per course and retest it fully.

## E. Publishing notes

- Build with `python -P tools/build.py <id> --out ../08-publish/<id>-course.html`, then `publish_files` to the course's slug.
- A public artifact needs `shared_live:"public"` and `artifact_title` on every republish.
- Declare the `sample` capability once, so the tutor works.
- Keep the private sources file out of the published page.
