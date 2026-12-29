# Brief: one SWE 316 chapter (final exam deck)

The final exam is Tuesday 2026-12-15, 7 PM. Asim needs this chapter working, correct and shipped today. Be token-efficient: read with grep/offset, don't reread files, short final report.

## FAST PATH: if `courses/swe316/RECIPE.md` exists, read it and `courses/swe316/ch8/` (reference chapter) INSTEAD of items 1 and 2 below. Reuse ch8's plumbing (formats, build fixes) instead of rediscovering it, but nothing here is a hard rule: the recipe and ch8 are a starting point, not a template. Each pattern deserves its own best way to teach it (its own story, model or visual); be creative where it helps him learn faster. If you learn a new reusable trick or gotcha, append 1-3 lines to RECIPE.md.

## Read first (paths relative to 04-source/)
1. `docs/BRIEF-NEW-CHAPTER.md` (the chapter format, conventions, build and tests). `docs/STANDARDS.md`.
2. Look at ONE existing chapter for the file shape only (e.g. `courses/swe316/<your ch>/` scaffold, then skim `../ch4/content.js` head and `../ch4/questions.js` head). Don't read whole ICS 343 chapters.
3. Your sources in `courses/swe316/_src/`: the lecture text `L<nn>.md` (professor's slides; "[picture]" marks a figure, usually a class diagram you must redraw as SVG from the slide text and the standard Head First / GoF version the course follows) and `swe316-past-questions.md` (past exam bank with answers and notes; diagrams described in words), and `practice/` (a practice final and a practice quiz on Observer/Facade/Command/Template Method, each with its answer key, as .md text and the original PDFs): include the items for your chapter.

## Slide images (the professor's real diagrams)
`courses/swe316/_src/slides/L<nn>/sNN.png` is every lecture slide rendered as an image (1280x720); `_src/img/L<nn>/` holds the raw pictures embedded in the slides. Look at the slides whose text shows "[picture]" or a diagram (view only the ones you need, not all). Redraw diagrams as theme-aware SVG faithful to the original (same names, layout, arrows). If a picture is genuinely better shown as is (a photo, a dense figure), you may embed it (compress to WebP/JPEG, keep each under ~60 KB, a few per chapter at most).

## Linked learning (Asim, 2026-12-14; direction, not rules)
All of Asim's suggestions in this brief stand together: this section adds to the older ones, it does not replace them. Where two pull in different directions, do what helps a learner get the information best, and say what you chose in your report.
Facts alone did not stick; a frame did. Before writing slides, write the chapter's story in plain words (a few paragraphs, like a good tutor) and keep it as `courses/swe316/<ch>/STORY.md`; it is the spine.
- One guiding question: the real problem this pattern exists to solve.
- A chain of problems and fixes: each new idea answers the previous idea's limitation. Plain words first, then the formal definition, rule or code as the answer.
- Frame only at the right moments: once at the start (journey slide: story, one diagram, one plain line per key term); one sentence at each turning point naming the problem the new idea solves; at the end, first "explain the pattern in your own words" (tutor can check it), then the short problem-and-fix chain with key facts, and one line on how the next chapter connects. Never repeat the frame on every slide.

## Content rules (Asim's direction; use judgment, they are direction not rigid law)
- Open like a good professor (Asim's feedback): the first slides are concrete, never a table of contents. Show the problem (a real failing scenario from the slides), the final product (the finished design: its class diagram or code in the professor's names), and how it is used (the client call), plus what he will be able to answer on the exam. No "map of the chapter" / "where each idea is explained" slide at the start: the concept index goes at the END, next to the summary, as a revision tool.
- Journey first: open the chapter with the whole pattern as one short story with characters and one flow diagram, each term in one plain line when it appears. Then "now let's dive deep", going part by part in the journey's order. A small "you are here" map opens each deep-dive section; a short journey recap closes it.
- Few new terms per slide, each when needed. If a term shows before its slide: one line "just the name for now, its own slide comes later". No term-dump slides.
- One idea per slide, about one screen, no long scrolling. The course uses a wide 16:9 layout (screens >= 1000px): title on top, text parts (idea, example, Remember) in a left column ~40%, the one figure/model/code in a right column ~60%. Keep the left text short enough to fit a 1600x900 screen (about 120 words total across idea + example + Remember). Slide titles say what the slide teaches.
- Every concept has ONE home slide that explains it fully. Add a concept index slide linking to the home slides, and a short summary slide for quick revision. Group the rail into small sub-topics (sections).
- Stay close to the professor's slides: same participant names, method names, examples (Gumball machine, coffee, File/Folder, Logger, RemoteControl, etc.) and values, because exam questions come from them. Exact definitions as worded on the slides.
- Teaching slides get models he manipulates (step through the code, toggle a variant, watch calls flow in a sequence diagram, wrap/unwrap objects), not quiz-style interactives. Questions go in quick checks, `Practice ·` slides and the Practice tab.
- No em dashes anywhere. Plain, human prose.

## What the instructor tests (cover each for this pattern where it applies)
Roles (map slide participant names onto given code) · the key method (write/complete it) · the wrong version (spot misuse, fix it) · variants and trade-offs (eager/lazy, transparent/safe, push/pull) · which principle it supports/breaks and its weakness · extending (new type = one new class, no edits) · look-alikes (Strategy/State, Template/Strategy, Decorator/Composite, Facade/Command) · exact definitions.
Question styles: T/F with one swapped term or over-general words ("only", "never", "always", "must"); 4-option MCQ (often All/None of the above) on given code or a diagram; small details (final, private constructor, missing static, protected vs public); written: code completion, whole class from a diagram, find-two-mistakes repair, one-line construction, 2-3 line "why" answers, draw/fix a class diagram.

## Practice questions (`questions.js`)
- Every past question in `swe316-past-questions.md` that belongs to this chapter, wording as is (keep the original text, choices and the answer note as the explanation). Diagram descriptions become SVG or a clear text figure.
- Then add new questions in the same styles for this chapter's tested points that the bank doesn't cover (aim for a total of roughly 15 to 25 items). Mark them as new (not past-exam). Code-writing questions use the `written` kind with a model answer and key points.
- Every answer must be right: check each against the lecture text. Where the bank's note says "my reading", keep the answer but don't present it as an official key.

## Done means
- Only edit `courses/swe316/<your ch>/` (and its `chapter.json`). Do not touch shared files (`design/`, `engine/`, `tools/`, other chapters). If a shared bug blocks you, report it instead.
- Tests are mandatory-only (token budget is tight): `python -P tools/build.py swe316 --only <ch>` until clean, then the full `python -P tools/build.py swe316`, then ONE run of `PYTHONIOENCODING=utf-8 python -P tests/test_course.py swe316` ending `ERRORS []`. Skip other tests. Don't rerun for cosmetic fixes.
- Report in under 15 lines: slide count, question count (past/new), tests result, anything unsure.

## Writing for readers (Asim, 2026-12-14)
The deck is public, read by 120+ students cold. Never reference source material they cannot see ("Slide 7 lists", "the slide asks", "Ch9 slides, slide 12"); state the content directly. No mechanical "Problem: ... Fix: ..." labels at slide starts; turning points are natural sentences. Prefer prose; use lists only for truly parallel items.
Write like a good textbook author (Head First style): narrative that holds attention, each slide picks up from the last, concrete before abstract, varied rhythm, a human voice; never a fixed template.

## Self-contained slides (student feedback, 2026-12-14)
Most readers never saw the class activity sheets, the posted .java files, the handouts or the lectures, so a slide must make sense to someone who has only this deck. Do not open with "Task (class activity)", "Worked solution (the posted X.java)", "as the activity sheet asks", "from the handout", "the lecture lists", "in class", "a past exam gave", or bare exam codes like "exam P10". Instead open with the situation: who needs what and why, in one or two concrete sentences ("A company program gives every employee and every task an ID, and no two may share one"). Then let the requirements arise from that story, and bring in the solution as the natural answer ("Here is one way to build it"). Keep the code and the exam wording the questions test; just drop the references to sheets, posts and files. Headings name the idea ("Building it: a unique ID generator"), not the source ("Class activity: ..."). Citations belong only in a figure's or check's `src` line, phrased so a stranger can read them ("Course example: the unique ID generator", not a date or a file name). Before shipping, grep content.js and widgets.js for `activity|posted|handout|lecture|sheet|\.java|exam gave|Discussion [0-9]` and justify each hit.
