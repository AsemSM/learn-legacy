# Context: an existing lesson-deck platform, and how the SWE 316 deck was built

I'm a KFUPM software engineering student. With Claude, I built an interactive lesson-deck platform and used it for two courses: **ICS 343** (networks) and **SWE 316** (Software Design and Construction, design patterns). SWE 316 is the most complete course and is **the quality bar**. Your job is to **extend this platform for a new course, not redesign it or start something different.** The files are uploaded. Paths: the top folder holds `START-HERE.md` and the notes; the platform root is `ICS343-Claude-Handover/04-source/` (one folder deeper), and the retrospective and new-course guide sit in `ICS343-Claude-Handover/`. Read `START-HERE.md` first, then `NEW-COURSE-START.md`, `SWE316-RETROSPECTIVE.md`, `04-source/courses/swe316/BRIEF-SWE316.md` and `04-source/courses/swe316/RECIPE.md`.

## 1. What the platform is

The build is `04-source/tools/build.py <course>`. It turns `courses/<id>/course.json` plus one folder per chapter (`content.js` slides, `widgets.js` models, `questions.js` Practice, `tutor.js` tutor notes, `chapter.json`, `origfigs.js` original slide images) into **one self-contained HTML file**. That file is published as a claude.ai artifact (public link, `sample` capability declared so the AI tutor works).

**Key tools**
- `tools/new_course.py` and `tools/new_chapter.py`: scaffolds.
- `build.py --only ch8,ch9 --out <file>`: ships only finished chapters.
- `course.json` settings:
  - `"layout":"wide"` turns on the new UI, gated by the `lay-wide` root class so older courses aren't touched.
  - `"public":true` turns on the public build.
  - `qb` holds the Practice labels.
- `tools/public_strip.js`: in public builds it removes comments and origin fields, renames IDs that reveal origin, and keeps only a neutral `ex:1` marker for exam questions.
- `tools/export_md.py`: exports a course or chapter as Markdown.
- `tests/test_course.py <course>`: clicks every slide at phone and desktop width.

## 2. What the SWE 316 deck has (all of this exists, so reuse it)

**Learn view**
- **Course home:** a compact card grid with a small line drawing of each pattern's structure, Learn and Practice progress, Continue and Practice buttons, and a distinct exam-eve review card.
- **16:9 layout:** title on top, text on the left (about 40%), one figure, model or code block on the right. Tall figures show in full and the page scrolls; wide code scrolls sideways.
- **Section route:** on section-start slides, labelled pills under the title show the chapter's route. The current section is highlighted, there are no "done" marks, and each pill is clickable. Section names are 1 to 3 words and readable by a first-timer ("Overview", "The problem", "Easy vs hard changes", "Review").
- **Chapter arc (a toolbox, not a sequence; use only the parts a chapter needs):**
  - a concrete opener: the problem, the finished design, how it's used, what you'll answer
  - the journey story, then a problem-and-fix chain
  - one home slide per concept
  - an "explain it in your own words" recap, then the chain and an honest link to the next chapter (builds on it, contrasts with it, or "a different problem")
  - a summary and a concept index
- **Models to manipulate, not quizzes:** step players, selects that rename the UML to different examples, sequence diagrams, live simulators (a gumball machine you can drive, Observer attach and detach).
- **Code:** IDE colours (IntelliJ in light mode, Darcula in dark), always in the course's language (Java).
- **UML:** drawn to look like the professor's slides, with the **original slide image under each redrawn diagram** for comparison.
- **Quick checks:** a "why not" for each wrong option, and letter or number keys to answer.
- **Exam-eve review chapter:** one screen per topic: the intent word for word, the diagram, the key code, the trade-off and the look-alike.

**Practice view**
- **Navigation:**
  - a revision-set panel (choose chapters, All or KEY only, size 10, 20 or All)
  - a chapter strip pinned at the top, and previous/next chapter cards
  - accordion sections that open into compact question bars
- **Questions:** only real past and practice exam questions, word for word, marked with a small **yellow dot**. All are currently multiple choice or true/false, but the platform also supports written answers, find-and-fix (`fixit`: type the line number, write the fix in a code editor) and an IDE code editor with live colouring.
- **KEY:** questions asked on more than one exam paper, plus core points, about 6 to 8 per chapter. Solving KEY alone revises the chapter.
- **Navigation keys and state:** arrow keys between questions, 1 to 8 and Enter, to-review and marked lists, saved progress, a reset button.
- **AI tutor grading:** lenient on syntax, judges the design point, shown as a structured card (verdict, key points, a "Careful" note, feedback).

**Public safety**
- Nothing reveals where a question came from: no tags, no source lines, no "slide N" references, no file names.
- The private origin record is a separate `swe316-sources.md` that's never published.
- A **leak scan** runs before every publish.

## 3. How it was built (the process that worked)

1. **Extract sources once** into `courses/<id>/_src/`: lecture text (from the pptx files), every slide rendered as an image (using PowerPoint), the raw pictures from the slides, and the past and practice questions with their keys.
2. **One brief for every chapter agent** (`BRIEF-<ID>.md`), updated with every piece of my feedback. **One recipe** (`RECIPE.md`) written by the first chapter agent, which later agents read instead of relearning the platform.
3. **One agent per chapter**, writing `STORY.md` first, then the slides. The chapter was built, checked and **published immediately**, chapter by chapter, so something was always shipped.
4. **Quality passes after the first draft:**
   - a blind answer-key check: re-solve every item and compare with the official keys
   - a mastery test: an agent learns only from the deck, takes the practice final, and every miss gets fixed
   - diagram review against the original slide images
   - removing anything a reader can't see the source of, making slides self-contained, a prose pass in the book voice
   - trimming filler and duplicate checks, and removing out-of-scope topics
5. **Before every publish:**
   - the build
   - the course test (when anything shared changed)
   - the leak scan
   - after any layout change, a scan of every slide for overlapping or clipped content

## 4. The writing: what good looked like

Write like a good textbook author (Head First style): a narrative that holds attention, where each slide picks up from the last, concrete before abstract, varied rhythm, a human voice. Prose over bullets, no fixed formulas, and definitions and exam wording kept exact. Real lines from the deck:

- **Opening a scene:** "Imagine a poll with three vote counts (a = 50, b = 30, c = 20) shown three ways at once: a table, a bar chart and a pie chart."
- **Guiding question:** "How can one switch trigger any action without knowing what it acts on?" / "How do we write the order of the steps once and still let some steps differ?"
- **Pulling the reader forward:** "Who decides which border a component wears?" / "One design decision is still open: where do add and remove live?"
- **Tension and twist:** "The lazy version hides a catch: two threads can both pass the null check and each build an object."
- **Watching a model:** "Watch the tag on each row: which class's code is running?"
- **Payoff:** "What do we get for all this? One hierarchy, a client that stays simple, and new kinds of components that fit in without changes."
- **Concrete opener:** "**The problem.** A gumball machine answers 'turn the crank' differently depending on its state… Adding one new state means editing all of them. **The finished design.** Each state is its own class…"

What the voice lacked: humour. Add a rare light or dry line at the "bad design" moments, at most once per chapter. For example: "Sure, add another else-if. What could go wrong?" or "Two generators, two employees, one ID. Payroll will not be happy."

## 5. Problems I hit (avoid these from the start)

- **Filler:** a "map of the chapter" opener, stacked ending slides, thin bridge slides, Remember lines that repeat the slide. Openers must be concrete, and the concept index goes at the end.
- **Context students can't see:** "Slide 7 lists…", "the activity sheet", "posted X.java", "the exam gave". Slides must stand on their own.
- **Template writing:** "Problem: … Fix: …" on every slide, and too many bullets.
- **Diagrams:**
  - redrawn from text instead of the slide image, so a tree had the wrong shape
  - figures written in words, like "[Figure 1: …]" or text arrows (`-->`), instead of drawn
  - a diagram that gave the answer away

  Always view the slide image, draw every figure as SVG, and scan every code block at the end.
- **Too many checks:** three "Roles" checks in a row. Keep at most one per concept.
- **Generated questions mixed with exam questions, and sources visible to students.** Practice holds exam questions only, and origin stays private from day one.
- **Scope:** a topic outside the exam (Decorator) and the wrong language (C#) slipped in. The exam scope list must drive what gets included.
- **Shared layout changes had side effects:** overlapping right columns, clipped figures, code that wouldn't scroll. Rescan every slide after a change.
- **Guessing the output format under time pressure:** a "solved PDF" built twice the wrong way. Ask one short question, and offer what already exists first.

## 6. How to work with me

- I give feedback in quick, informal English with typos; read for intent.
- My suggestions are **direction, not rigid rules**. They all apply together, and where they conflict, judge what helps a learner most.
- The only hard rule: **no em dashes.**
- Be direct and honest. Never present a guess as fact, and flag anything that isn't the official key.
- Act like a manager:
  - decide, explain briefly, act
  - 3 to 4 agents per wave on separate files
  - token-efficient: grep and offset reads, short reports, only the tests that matter
  - publish to the same link after every verified change
- Design must look crafted, calm and professional. No filler stats, no "vibe-coded" features. Every detail should be something a student acts on or that helps understanding.
- Teaching slides get **models to manipulate**; questions belong in checks and Practice.
- Stay close to the professor's figures, names and examples, because exam questions come from them.
- I study in bursts before exams, so ship usable chapters early.

## 7. Known gaps

- **ICS 343** doesn't have most of the new features. If you touch it, enable them per course and retest it fully. Its Practice test currently checks zero questions, so fix that first.
- In SWE 316, the multiple-choice options converted from write-in questions were written fast and haven't been reviewed one by one.

## 8. The new course

Course: [CODE, title, school]. Exam: [date and time]. Exam scope: [lectures or topics, full or partial]. Material: [where the uploaded files are: syllabus, scope sheet, lectures, past exams, practice exams with keys, activities].

Start by reading the files above, then propose the chapter list from the exam scope, then build chapter by chapter as in section 3.
