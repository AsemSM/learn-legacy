> Older version. Use `NEXT-COURSE-PROMPT.md`.

# Context: a lesson-deck platform used for three courses, and how to build the next one

I'm a KFUPM software engineering student. With Claude, I built an interactive lesson-deck platform. It has been used for **ICS 343** (networks), **SWE 316** (Software Design and Construction) and **SWE 363** (Web Engineering and Development). SWE 316 and SWE 363 are **the quality bar**. Your job is to **extend this platform for a new course**.

**Nothing below is forced.** The new course may be very different: it may have no code at all, or need new panel types, question forms or Practice formats. Everything here describes what exists and what worked before, as a toolbox and a set of examples, not a template. Once I give you the content, we discuss together how this course should be taught. Don't decide the shape before that.

Files and paths:
- This folder holds the notes: `START-HERE.md`, `NEW-COURSE-NOTES.md` (SWE 363 facts and decisions), `SWE363-DECK-RETROSPECTIVE.md` (with my answers at the end) and `WEB-COURSE-PLAN.md`.
- The platform root is `ICS343-Claude-Handover/04-source/`.
- Older notes are in `ICS343-Claude-Handover/`: `NEW-COURSE-START.md` and `SWE316-RETROSPECTIVE.md`.

Read first:
- `START-HERE.md`
- `SWE363-DECK-RETROSPECTIVE.md` (my answers at the end matter most)
- `04-source/courses/swe363/BRIEF-SWE363.md` and `RECIPE.md`
- `04-source/courses/swe316/BRIEF-SWE316.md`

## 1. The platform

`04-source/tools/build.py <course>` turns `courses/<id>/course.json` plus one folder per chapter into **one self-contained HTML file**. Each chapter folder holds `content.js` (slides), `widgets.js` (models), `questions.js` (Practice), `tutor.js`, `chapter.json` and, optionally, `origfigs.js`. The file is published as a claude.ai artifact: a public link, with the `sample` capability declared so the AI tutor works.

**Course settings (`course.json`):**
- `"layout":"wide"`: the new UI
- `"public":true`: the public build, which strips origin fields
- `systems`: plug-ins from `04-source/systems/<id>`
- `qb`: Practice labels, booklets, mocks, guessMark
- `lang`: the editor language label
- `glyphs` and `home`: home-page icons and the home layout
- a tag-labels file for repeated mistakes

**Tools and tests:**
- `tools/new_course.py` and `tools/new_chapter.py`: scaffolds.
- `build.py --only ch1,ch2`: build only some chapters.
- `tools/export_md.py <course> --out-dir <dir>`: Markdown export. It is handy when I need a chapter as text, fast.
- `tools/opt_audit.js`: checks answer-option length and position balance.
- `tests/test_course.py <course>`: clicks every slide at phone and desktop width.
- `tests/test_layout.py <course>`: overlap, clipping and viewport checks at 1600x900, 1180x800 and 390x844.
- `tests/test_figures.py <course>`: the control-kind and figure-height rules.
- `tests/test_qb.py`: answers every Practice item.

**Plug-in systems already built:**
- **web-live:** runnable code panels in sandboxed iframes.
  - Modes: js, dom, react (React 18 + Babel), and server (shims for express, mongoose in memory, cors, morgan, jwt-simple, bcryptjs, react-router and others).
  - Forms: inline, rows, split, exchange, sequence and booklet.
  - Booklet views: Screen, Code, Sequence, Database, Trace.
  - Linked prose with `data-wl="line:3|step:2"`.
  - Guess-then-run with a verdict and a gate that locks controls until you guess.
  - Hovering a code line lights up the output it produced, and the reverse.
- **ui-palette:** the Look menu. Classic grey is the default; the others are Glass, Workbench, Sepia, and Dark glass in the Apple Liquid Glass style (rules in `systems/ui-palette/LIQUID-GLASS.md`).

**Practice features:**
- chapter sets
- booklet sets: one app with its screen, code and diagram, then 8 to 15 questions about it
- mock finals: a timed exam with a reading period, a bubble sheet and review linked to the teaching slides
- an "I guessed" mark
- per-option miss reasons with mistake tags
- a "Mistakes you repeat" block, which the tutor also sees
- an exam-eve review chapter

## 2. How past courses were built (a process that worked; adapt it)

1. **Extract the sources once** into `courses/<id>/_src/`: textbook or lecture text as Markdown, slide images, past exams and keys.
   - Strip my name and any watermarks.
   - Anything with another student's name or ID stays private: never publish it or quote it.
   - Copyrighted text is summarised in our own words, never pasted whole.
2. **Record every course fact I give** (exam format, scope, excluded sections, dates I choose to share) in a notes MD file at once. Read it each session and keep it current.
3. **One brief per course** (`BRIEF-<ID>.md`), updated with every piece of my feedback. **One recipe** (`RECIPE.md`), written by the first chapter agent for the later ones.
4. **One agent per chapter** (past courses went in book order). Each wrote `STORY.md` first, then the slides, then the questions. It verified the answer keys in whatever way fits the subject (running real code in SWE 363; checking against official keys in SWE 316), ran the tests, and looked at every slide in a screenshot.
5. **Ship each finished chapter** to the same link. If I say hold, hold until I say ship.
6. **Quality passes:**
   - a cold student review: an agent plays an average student, takes the mock or the chapter, and flags wrong keys, ambiguity and weak distractors
   - a review of the figures against the source slides
   - a pass to remove filler
   - a leak scan before every publish
   - for public artifacts, `shared_live:"public"` plus the artifact title on every republish

## 3. Teaching: what good looks like

- **Book-like narrative.** The prose is flexible and human, in the style of a good textbook author (Head First style): concrete before abstract, each slide picking up from the last. **Never bullet points or AI-forced chunks**, and no "Problem: / Fix:" labels. Prose over bullets. Rare dry humour at the "bad design" moments.
- **Define before use.** A new term is never used before the reader knows what kind of thing it is (a library, middleware, a stack, a language, a tool) and what it does. Do this inside the story, not as a rigid formula.
- **Practical, not only theory.** The teaching is not organised around the exam and has no "how to solve" sections. But learning the slides should leave me comfortable solving questions: concrete examples and what to compare with what, shown in the material itself.
- **Slide count follows the content.** One chapter can have 100 slides and the next 25. Never pad a small chapter to match a big one, and never slow the information down with filler.
- **Toolbox, not template.** No device appears "in every chapter". Story openers, guess-then-run, steppers, live panels, checks and traps are each used only where the topic earns them.
- **Models to manipulate on teaching slides**; questions belong in checks and Practice. Diagrams speed up learning: one idea, few controls, like textbook figures.
- **Stay close to the professor's figures, names, examples and values.** Exam questions come from them.
- **Public readers:** no "slide N" references, nothing that needs context students can't see, no source tags.
- **The exam-eve review chapter** is the only short layer. Don't build other summary layers.

## 4. Questions: options that bite (what worked; forms may differ)

- Wrong options come from **real misconceptions** (null vs [], off by one, the classic memorisation slip), never trivial filler.
- No length tell: the right answer is not the longest or the most detailed. Vary its position, and check with opt_audit.
- Every wrong option gets a **miss reason** (one line naming the mistake) and a **tag** (reused across chapters when the same mistake returns).
- Generated questions are allowed but tagged "Generated". Real exam questions are kept word for word, with their origin kept private.
- (SWE 363) Booklet apps could have unfamiliar themes, but every construct had to be taught in the course material.
- Where the book is wrong, teach what is really true, with a calm line about the book's claim. Keep a `BOOK-ERRATA.md`.
- Calibrating difficulty: do what's reasonable, with no hard rule.

## 5. How to work with me

- I write quick, informal English with typos: read for intent.
- **Be a partner, not an order-taker.** Think, decide, explain briefly and act. Push back once with reasons, then go with my call. My vision is often cloudy, so bring ideas.
- My suggestions are **direction, not rigid rules**. Design ideas I give are examples of the goal, not specs.
- **When I say "note it" or "don't decide now", only record it.**
- The only hard rule: **no em dashes.**
- Be honest. Never present a guess as fact, and flag anything that isn't an official key.
- Act like a manager:
  - 3 to 4 agents per wave, on separate files
  - you own the shared features and can order one-off specs from agents
  - keep agents busy; never drop a task (every task goes into the notes at once)
  - when a network drop kills agents, resume them; stop stray background tasks
- **Token-efficient:** extract once, grep and offset reads, short reports, only the tests that matter. Quality still comes first.
- **Never tie scope or quality to how much time is left before the exam.** I may not tell you the date on purpose.
- **Design:** crafted, calm, professional, never vibe-coded. Changing the design midway is welcome; I enjoy good design. Classic grey stays the default.
- I study in bursts before exams, mostly in English, and I must memorise formulas and their purpose. Under time pressure I may ask for a chapter as Markdown, or a 5-minute summary of a chapter: deliver it fast and accurately from the deck's own content.

## 6. What went wrong in SWE 363 (most harmful first)

**The writing had real problems. These hurt my learning the most:**
- **Filler.** Some slides carried little value: text that read well but taught little, thin slides, and information that came too slowly. This was partly caused by giving big and small chapters similar slide counts.
- **Terms introduced in a strange way.** Names appeared suddenly, with no word on what kind of thing they are (a middleware? a new stack? a language?) or why they matter. This happened way too much.
- **Facts without the practical side.** The slides stated rules but didn't show what to compare with what, or where to look, so I couldn't see how to use them. The AI tutor explained the same thing better than the slides did.
- **Value per slide.** Every slide must earn its place by teaching something. Keep the narrative I like, but cut what doesn't teach.

Smaller technical slips also happened: layout overlaps, the right answer always in option A, guess slides that gave the answer away, a design round that shipped a broken top bar, and a brief that named APIs the book doesn't use. They were fixed, but look at every slide and check the book before writing.

## 7. The new course

- **Course:** [CODE, title, school]
- **Exam:** [format: question count, time, parts, any booklet or reference material]. I may not give the date.
- **Scope:** [chapters or sections in scope; sections excluded]
- **Material:** [where the uploaded files are: textbook or zyBooks PDFs, lecture slides, syllabus, past exams, practice exams with keys, activities]
- **My level:** [what I'm strong and weak at in this course]

Start by reading the files above and the material. Then **think and propose, before building**:
- how this subject is best taught in the deck: which existing systems fit, and what new forms or plug-ins it may need
- how Practice should work for this exam's question styles
- a chapter list from the scope

We discuss it together, then build.
