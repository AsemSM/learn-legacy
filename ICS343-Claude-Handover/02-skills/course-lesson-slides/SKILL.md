---
name: "course-lesson-slides"
description: "Turn an uploaded lecture, chapter, textbook or zyBooks section, or lab into an interactive study lesson for exam prep: a chapter on Asim's lesson platform (one published course artifact per subject, with slides built around models he manipulates, verified quick checks, the book's questions as Practice pages and an AI tutor) plus a matching chat summary. Use when the user uploads a whole lecture, chapter, unit or lab and asks to study, revise, explain or summarize it, make it interactive, \"start chapter N\", add a chapter or a new subject to the platform, or \"do the same for\" another one. Not for a quick question about one slide, term or formula; answer those directly."
---

# Course Lesson Slides

The user uploads course material and gets two things back:

1. **An interactive lesson**: a chapter added to his lesson platform and republished to the course's artifact link. This is the main event. It should feel like the material came alive: models he can change and watch, walkthroughs he steps through, things he can break, with questions kept for the checks and the Practice pages.
2. **A chat summary** that misses no detail, explained rather than copied, in the material's own order.

He studies from both, on a laptop and a phone, usually for a specific quiz or exam, and **often learning the material from scratch**. Two things matter more than anything else: **nothing from the material is missing or wrong**, and **the interactives actually teach**. A beautiful page with thin content, or a wrong answer key, costs marks.

## Where to be strict and where to be free

Some parts of this job are a narrow bridge: reading every page, never guessing a formula, building on the professor's figures, verifying every answer and every widget. Follow those steps exactly; they protect his grade.

Everything else is open ground. Slide count, slide order inside a section, which models to build, how a concept is visualised, what the centerpiece is: decide these from the material each time. The pattern list below is a source of ideas, never a cage. If the best way to teach something needs a new kind of model or layout, build it inside the chapter. Two chapters from different courses should not look like the same lesson with the words swapped.

His saved preferences (memory, project instructions, `03-memory/MEMORY.md` in the handover folder) override the defaults here.

## Step 0: Settle what to make (one short message, only if needed)

Before building, if you don't already know, ask in **one** short message:
- When is the exam, and what format (MCQ, written, tracing, coding)?
- "If you have a past quiz or exam for this course, send it and I'll match its style."
- Whether he wants the lesson only, the summary only, or both (default: both).

If he doesn't answer, or the request already makes it clear, go ahead with the defaults. Never block on this.

**Big material:** a chapter of roughly 60+ dense slides, or several lectures, is split into modules written by **one agent per module**, all working from the same brief (`04-source/docs/BRIEF-NEW-CHAPTER.md`), each editing only its own module file. A module that runs out of room halfway is worse than two complete ones.

## Step 1: Read all of the material, and check it is the right file

Read everything before writing anything. Slide decks hide content in images: diagrams, tables, code screenshots and examples.

- **PDF:** run `pdftotext -layout`, and count words per page. Pages with few words but images must be rendered (`pdftoppm -r 55 -png`, or python with pypdfium2) and actually looked at; contact sheets of several pages are efficient. You will render the figure pages again later to build models on them.
- **PPTX:** python-pptx for text, tables, speaker notes and picture counts per slide; render if needed.
- **DOCX:** `pandoc -t plain`. **XLSX:** openpyxl.
- **Check that it is the file he meant.** The title page should match the requested chapter. Watch for an upload that is a copy of another chapter (compare checksums) and for truncated exports. If something is wrong, say exactly what you found and ask for the right file instead of improvising content.
- **Never guess** an unreadable formula, symbol, number or line of code. Ask for a clearer copy.
- **Check the professor's slides for errors**: wrong arithmetic, a mislabelled figure, a typo in a code or bit pattern, a term used wrongly. Ch3's slides had four (a mislabelled figure, a missing arrow, a code typo, a wrong term). Teach the correct version and flag it on that slide in one muted line, and add a row to `design/sources/ERRATA.md` (the content lint checks flags and rows both ways). Read each page a second time only for contradictions inside it: bullet vs figure, table vs flowchart, solution text vs its numbers.
- **Slides win over the book** where they differ; the exam follows the slides. Say so in one muted line.
- If a past exam was uploaded, study it like a spec: question types, wording ("BEST", "EXCEPT"), how much tracing or computing, typical traps. Write every quick check in that style, and use it as evidence for KEY questions.

## Step 2: Act as the course professor and plan the lesson

Open your answer as if you were the professor of that course, using the course code and name if known.

Then plan before writing any slide:

1. **List every concept** in the material, in its order. Nothing gets skipped or merged away.
2. **For each concept, ask: what would he have to see or do to understand it?** Watch a value change, follow one concrete thing through the system, push a setting until it breaks. That is the model for the teaching slide. What he must be able to *answer* goes into a quick check or Practice.
3. **Find the professor's figure for each idea.** The model is built on it: same layout, labels, field names and example values as the default state. Exam questions come from those figures.
4. **Pick the centerpiece.** One model designed for this material that would make him say "oh, that's how it works". Usually on the hardest or most-examined idea.
5. **Let the slide count fall out of the content.** One idea per slide. Never pad, never squeeze. **Depth: he is learning from scratch.** Purpose before mechanism, analogy before formalism, concrete numbers before variables, each step shown. Never shorten an explanation so much that understanding suffers.

## Step 3: Make the figures the backbone

The binding figure style for every subject is `04-source/design/visuals/VISUAL-LANGUAGE.md`, drawn with the shared figure kit `04-source/design/figures.js` (global `FIGK`: figure and caption, space-time, ladder, bit rows, devices, small multiples). In short:

- **Order of choice:** an annotated static figure (or 2 to 6 small multiples) first; a static figure plus optional motion when the idea is change over time; a static figure plus one handle only when doing the change is the lesson. A complete static figure is a good result, not a failure.
- **Complete first:** every figure opens on its finished, labelled state, the one on the professor's slide. Stepping and motion ("Play it", "Step through it") are optional, run only when asked, and end back on the complete figure.
- **Control cap:** two kinds of input at most, on the figure itself (drag the bridge, drag the time line, tap a panel). No button rows above the figure, no presets, no "your own input".
- **Words on the figure:** labels next to things, short italic annotations, a caption whose first sentence is the idea and a source line naming the slide. No instruction paragraph.
- **Drawn real world:** computers, laptops, switches with ports, cables as line art; analogies drawn beside the mechanism. A photo only where it teaches better (ask before downloading).
- **Sandboxes go to Practice:** builders, presets, random inputs and class activities live in Practice; the teaching slide shows the activity as a labelled worked solution.
- **Comfortable for a first-time user, professional to look at:** the figure opens on the professor's example, never behind a "Slide example", "Preset", "Load" or "Try" button, and never on an empty or instruction-first state. Labels are plain words: no middle dots or pipes joining phrases ("Received · tap bits" is sloppy; write "Received" and put any hint in a short sentence). `tests/test_figures.py` fails on all three.

Figures are not decoration. The test for each one: *after a minute with it, does he understand the mechanism better than from the paragraph alone?* If not, cut it.

### Teaching slides carry figures, never questions

This is his rule, and it overrides the old habit of putting `predict()` and `typeCheck()` everywhere. On a teaching slide there is no predict, no type-the-answer, no fill-in, no sort/tag/match/order quiz, no drill that only asks and marks. He said they felt like questions rather than something he learns from, and that the questions already have their place.

Questions live in exactly three places:
- **Quick checks** every 3 to 5 slides: 4 options, `why`, a `whyNot` for every wrong option, a hint. The why-nots are what make a check teach.
- **`Practice ·` slides** at the end of a section, holding drills that generate fresh problems.
- **The Practice pages**: the book's questions (Step 5).

The platform's tests fail a chapter that calls `predict` or `typeCheck` on any other slide.

### Every question says where it comes from (`src`)

He wants to trace each question back and judge how exam-like it is. Every quick check, every `Practice ·` or class-activity slide and every book question carries a `src` string; the platform shows it under the question as a quiet **Source** line and gives it to the tutor. Write it short, plain and true:
- A class activity on the professor's slides, asked the same way: `Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 28, class activity B4` (add `(also book P3-10)` when the book has the same question).
- An activity with changed numbers or form: `Adapted from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4 (new IDs)`.
- Written by you: `Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19`, naming the slide it is based on; drills say `Written for this deck (new problems each time) from ...`.
- A book question: `Book (Forouzan 6e), Ch. 3, Q3-10`, plus `; also asked as class activity B7 on ...` when the slides ask it too.
- An old exam or quiz from the course files: the file name and the question number.

Use the PDF's exact file name and its page number (search the PDFs with pdftotext or pypdfium2). Never invent a source: when unsure, name the closest slide and list it in the report as uncertain. The build warns about any question without `src`. The full table for the course is `04-source/design/sources/SOURCES.md`; add rows for new chapters. "Same example" means the same network and numbers; otherwise write "same method as slide N (a different network)", and give any same-example src a `srcQuote` that is on the cited page.

**No exam claims without evidence.** Never write that exams test, love or ask something unless a past exam in the course files shows it (`examSrc`). Shared facts go once in `design/sources/FACTS.md`. `tests/test_content_lint.py` enforces all of this, and `tests/test_export.py` checks the Markdown export.

### Principles that make models teach

- **Guide attention, don't hand over a sandbox.** Each model points at one thing to notice ("drag the station further and watch when the collision arrives too late").
- **Start from the slide, complete.** The first state is the professor's finished figure with his values. Anything interactive sits on top of it and is optional.
- **Change one thing at a time.** In a walkthrough each step changes exactly one thing on the diagram, so the eye knows where to look.
- **Let him go too far and fail.** Push the cable past the limit, overflow the node, pick the bad pivot, and show why it breaks.
- **Show the consequence, computed live.** Numbers on screen come from the same calculator op the tutor uses, so the model and the tutor never disagree.
- **Prefer the plain figure.** Repeat a static figure that works rather than inventing a new control type per section.
- **Mix it up near the end.** A mixed review section of quick checks across the whole chapter (interleaving) prepares him for the real exam better than blocks of one type.

### Pattern ideas by subject

A menu to spark ideas, not a checklist. Each is a model on a teaching slide; the "you do it" version of the same idea goes to a check or a `Practice ·` drill.

**Data structures and algorithms:** code-tracing player that highlights the current line and shows variables; animated insert/delete on trees, heaps, hash tables; sorting where he drags the pivot and watches the partitions; recursion call stack that grows and unwinds; a complexity race where he sets n and watches O(n) and O(n²) diverge; "break it" inputs (worst case for quicksort).

**Databases:** a live table of the slide's own rows where he edits a condition and sees which rows survive; relational algebra stepper showing each intermediate table; join visualiser drawing which rows match; normalisation split with the lost dependencies shown; ER-to-tables mapping one entity at a time; B+ tree insert with node splits; transaction schedule where he moves an operation and watches the precedence graph gain a cycle.

**Networks:** encapsulation adding a header per layer; frame fields that grow and shrink with the data size; a complete space-time diagram with the slide's values and an optional Play; the frame strip with byte counts; the switch table states as small multiples; a bridge he drags onto the cable; spanning tree with a link he can cut; Dijkstra or distance vector step-through.

**Digital logic and computer organisation:** clickable truth table and K-map that build the expression; gate circuit with toggled inputs; datapath that lights the active path per instruction; pipeline diagram where he inserts a stall and watches the hazard clear; cache simulator with addresses, hits, misses and evictions.

**Software design and engineering:** refactor before/after toggle; a design pattern's objects passing one request through, step by step; UML diagram that highlights the code it maps to.

**Testing and QA:** boundary values he moves until the bug shows; coverage highlighter for the lines and branches his inputs hit; mutant shown beside the original with the test that would catch it.

**Math:** sliders that change parameters and redraw the graph; step-by-step solution player with a "why this step" note; calculators for the exact method (Euclid, mod, row reduction).

**Theory-heavy courses:** compare switchers for related ideas; story walkthroughs of a case; timelines he scrubs.

**Labs:** every task solved with complete code that fits the given signatures, plus a type-values-and-run tool for each data structure or algorithm the lab uses.

### Writing the words: clear and concrete, not short and vague

He learns every sentence from scratch, so the slide text has to be easy to picture and to repeat. This covers everything he reads: headings, `idea`, `ex`, step text, model instructions and notes, quick-check feedback, Practice explanations, the Remember line (`key`) and the Finish key points.

- **Name the things, do not point at them.** Short is fine; blurry is not. Replace placeholder words (*jobs, things, it, this, handles, deals with, sharing, part, both*) with the named items, actions or numbers.
- **Write sentences, not shorthand.** A real subject and a verb in each sentence. No `X: noun. Y: noun.`, no `=` or arrows used as words, no chains of fragments. Formulas may use `=` and arrows.
- **Keep the professor's exact terms** next to the plain words; exam questions use them.
- **The Remember line** is one or two natural sentences he could say aloud, and it names the concrete items. It is not a compressed label, and it is not padded either.
- **The test for every line:** *can he picture exactly what it means and say it back?* If not, rewrite it. Judge by that, never by length.

Example. Blurry: `DLC: jobs common to both kinds of link. MAC: sharing the medium, needed only on broadcast links.` Clear: `DLC does framing, flow control and error control, on every link. MAC decides which station may send on a shared (broadcast) link, so a point-to-point link does not need MAC.`

## Step 4: Write the chat summary

- Follow the material's own order and headings, so he can match it against the slides. Regroup slightly only where it makes things clearer.
- **Explain each concept first, then give its example separately.** Don't blend them.
- Keep the material's terminology. If you add an example that is not in the material, say so ("not from the slides").
- **Tables** for comparisons (A vs B, pros/cons, complexities). Lists for steps and properties. Prose for reasoning.
- Course type adds: for algorithms, the code plus best/average/worst time and space; for math, every definition, theorem with its conditions, and formula in clean LaTeX, plus a "which technique do I use?" table; for theory, definitions, classifications and case studies with model answers; for labs, every given method explained and every task solved.
- **Exercises**, when the material has them or he asks: first the questions in full with their original numbering, then a separate part with full, verified solutions.
- End with a **revision summary** and the **textbook reading** if the material names one.
- Scale the length to the material.
- Plain language, no em dashes, no filler.

## Step 5: The book's questions become Practice pages

If he gives the book's practice questions (or the course has a questions file), they become the chapter's question bank `QB`. The platform shows them as **Practice**, one side of the **Learn | Practice** switch:
- Practice is real pages with outlined card boxes and many ways to move: a home with a card per section (count, key count, progress), a section page with a grid of question cards, and one question per page with a numbered strip coloured by result, previous/next, and go-to boxes. Chapter chips choose which chapters to practise; **Mixed practice** builds a saved 10-question queue across them, untried and wrong first, interleaved.
- Each section that has questions also ends with a "Practice from the book" slide that launches them.

Conversion rules (his):
- Keep MCQ and true/false in their original form.
- Mix written questions: some stay **written**, graded by the tutor against a hidden model answer and key points (self-mark fallback); others become tricky but unambiguous MCQ, complete-the-sentence, match, order, compute, or label/build the diagram.
- **Label every item** `Original: <type>` or `Converted: <type>`, and give converted ones the book's exact wording (`orig`), shown under "The book's wording".
- Include a question only if the slides teach enough to answer it; list skipped ones with the reason.
- If official solutions exist, check every key against them (`ansFrom:'sol'`; `src` is where the question comes from, see Step 3), and flag errors in the official solutions on the item (`flag`). They had errors before.
- **KEY by evidence.** Mark a question KEY only with evidence, and show the reason on the card (`keyWhy`): it matches a slide example or figure, a calculation worked on the slides, or a past exam question. Roughly a third of a section at most; fewer is fine. No evidence, no KEY.

Item format and every kind (mcq, tf, multi, fill, type, order, written, ports): `04-source/docs/BRIEF-NEW-CHAPTER.md` section 5.6.

### Every class activity gets a solved slide and a Practice item

Every class activity on the professor's slides (his labelled activities, polls, think-pair-share, exit tickets, take-home problems: `A2`, `B4`, `Activity 3`, "Be the switch") gets a **labelled worked solution on its teaching slide** and a **Practice item** the student can attempt alone. Practice collects them in a **Class activities** section per chapter, in slide order. The item carries `act` (the name as on his slide), `label` (short, for the card), `src` (his PDF, page and label), a `hint`, the worked `why`, and `ansFrom:'slides'` when his answer slide confirms it. Use his wording, figure and values. If a book question already asks it, reference that item instead of duplicating it, and write new items only for the parts it misses. Fields and the reference format: `04-source/docs/BRIEF-NEW-CHAPTER.md` section 5.7.

## Step 6: Verify every answer and every widget before publishing

Wrong answer keys are the most damaging mistake this skill can make, because he trusts them the night before the exam. A widget that renders but breaks when used is the next worst.

- **Recompute every number independently.** Every value on a slide, in a model, check, drill, calculator op or book answer gets compared with a separate implementation (Python), across parameter sweeps and edge cases. Run code traces and lab solutions; load SQL example tables into sqlite; substitute maths back.
- **Blind re-solve by a second agent.** Export a blind packet (every quick check and book question with the keys stripped; `06-verify/export.js` shows how) and give it to an agent that has not seen the keys. It solves from the slides and the book; then compare. Settle every disagreement against the slides, and rewrite any distractor that turns out to be defensible. Writing your own key and checking it yourself is not verification.
- **Open every teaching slide cold, then use every widget.** At 390 and 1180 px, with no clicks, the first screen must show the idea; at most two kinds of control; figure height under about 560 px at 1180 (700 is the limit). `tests/test_figures.py` checks controls, complete-first and height on every build. Then a Playwright script per model: use every control, try edge and junk inputs, compare every number shown with the independent code, and look at the screenshots next to the slide figure. Fix anything cramped, clipped, overlapping or confusing.
- Check that every typed answer accepts all reasonable correct formats (`200 000`, `200,000`, `31/32`, units).

## Step 7: Build on the platform

**The platform is the engine.** There is no HTML template to copy any more. It lives in the ICS 343 handover folder (`ICS343-Claude-Handover/04-source/`):
- `engine/`: shell, engine, rail and outline, router, storage with stable slide ids, migration, the tutor's calc dispatcher.
- `design/`: `lesson.css` (the approved look), `qbank.js` (Practice pages and question kinds), `tutor2.js` (the AI tutor).
- `courses/<course>/`: `course.json`, `tutor.md` (persona), `synonyms.json`, one folder per chapter.
- `tools/build.py`: `python tools/build.py <course> [--only <ch>] [--check]` packs one course into one HTML file at `_build/<course>/index.html`, checks everything, and keeps slide ids in `ids.lock.json`.
- `tests/`: `test_course.py`, `test_migrate.py`, `test_qb.py` + `test_tutor2.py` (or `run_legacy_on_course.py`, which runs both), plus the one-chapter click-through `test_ch3.py [ch] [page.html]`. All run on the course build; the old standalone build (`build_all.py` + `.tpl.html`) is retired.

To add a chapter, follow **`04-source/docs/BRIEF-NEW-CHAPTER.md`**: it is the full contract (files, slide fields with explicit `id:`, hooks with a tutor note each, calculator ops, the question format, CSS prefix, verification, build and test commands, report format). Give it to each chapter or module agent, blanks filled. To add a new subject, follow **`04-source/docs/BRIEF-NEW-COURSE.md`**, which also lists which planned platform pieces are not built yet. If the platform folder is not reachable from this session, ask for it; do not rebuild an engine from memory.

**The tutor (v2), in short.** One tutor for the whole course that knows the current chapter and slide. Modes: this slide, whole chapter, one book question, plus saved notes. Three tools: `calc` (every chapter's exact calculator ops, named `ch4.frame`, with `help` and `find`), `lesson` (search and open slides) and `student` (progress, notes, book questions with the private key). It offers "Ask why" after a check and "Ask the tutor" on every question, and grades written answers. Hard limits: the `sample` call takes at most about 4 tools, and **each tool description must fit 1000 bytes UTF-8**: a 7 KB calculator description once made every real tutor call fail with `invalid_request`. Op docs go in `help`, never in the description. Pass `tools` only when `limits().tools` exists, slice to `maxCount`, fall back on `tools_unavailable`; hints use `modelTier:'quick'`.

**Design** goes to a dedicated UI/UX agent briefed as a senior product designer who researches real references, never your own default taste (he calls that "default AI slop"). Give it the approved-touches list and tell it never to remove one without asking him: frosted-glass top and bottom bars, the solid rough marker highlighter as a rare accent, heavier bold, the collapsible rail with progress rings and dots, segmented progress, swipe navigation, the resume toast, the graphite + steel palette, dark mode first, outlined cards on the Practice pages. Rejected: forest green, purple or lavender, generic blue, glossy gradients, dead matte colours, warm off-white. A reviewer agent once made the glass bar solid to fix a minor complaint; he noticed.

**Publish** with the platform build, one artifact per course, icon `book`, the `sample` capability declared for the tutor. **Republish to the same link after every verified change**; he studies from the live link. Record slug and version in the course's `STATUS.md`.

**Slide order and saved progress.** Old single-file decks saved progress by slide index, so adding or removing a slide shifted every later slide's progress. The platform stores progress by slide id (`ids.lock.json`, explicit `id:` on new slides), which fixes it. Never rename an id after shipping. If a legacy deck is still live on its own link, compare its slide order with the snapshot before republishing it.

## Step 8: Reply

1. One line about the published lesson, naming the centerpiece (don't paste the link if the page already shows it).
2. The chat summary (unless he asked for the lesson only).
3. A short **"What I did"** list: files read, pages viewed as images, errors found in the slides, anything unreadable or missing, what was verified and how (counts), what was published.
4. One short closing question: what worked and what fell flat.

## Optional: exam pack

If he asks for practice questions or a quiz file: match the style of any real quizzes he uploads (T/F, MCQ, matching), put the answer key on its own page with a one-line reason tied to the material for each answer, verify it as in Step 6, and use the docx skill for a Word file.

## Working with agents on a big job

- Act as the manager: split the work, write one shared brief, give each agent one file or area it alone may edit, and check every result (read the report, look at the screenshots, re-run the tests) before shipping.
- He throws tasks in any order; arrange them, decide what runs in parallel, and say briefly what you decided.
- Back up the files an agent will touch (`07-backups/<date>-before-<job>/`) before it starts.
- Agents hit usage limits. Their edits stay on disk; resume them or re-brief from the same brief, never start over. Keep `STATUS.md` current so a cut-off session can resume.
- Stop at 85% of the 5-hour usage limit when he is away (his rule), after saving state.

## Getting better over time

This skill improves from his reactions, not from guessing.

- When he says something worked or flopped, and it points to a lasting lesson rather than a one-off, offer to add it to **Lessons learned** below. If he agrees, propose the edit (propose_skills, kind improvement, target course-lesson-slides) or hand him an updated `.skill` file.
- Write each lesson as a short rule with its reason.
- Keep the list under about 20 lines. Merge similar lines; drop ones that no longer apply.
- Treat this list as stronger than the defaults above.

### Lessons learned

- **Figures, not panels (ICS 343, 2026-12-13).** 144 of 161 teaching figures were driven by app button rows; Asim said they looked like UI, did too much and slowed learning. Complete figure first, stepping optional (his Stop-and-Wait comment); class activities stay on the slide as labelled worked solutions with a Practice version; photos wherever they teach better. See `04-source/design/visuals/`.

Examples show the bar he liked. They are tools used where they add value, never templates to copy.

- **Story walkthrough (SWE363 Ch. 6, liked):** follow one concrete story from start to finish (an Amazon request going browser to server to database). Each step has one short sentence on top and a visual whose state changes underneath; each step changes exactly one thing. Use it for flows and pipelines; skip it for flat lists of definitions.
- **Models, not questions, on teaching slides (ICS 343, 2026-12-11):** over half the interactives in two Ch3 modules were predict/type/fill-in/drill, and he found them boring and quiz-like. Rebuilt as models; questions moved to checks, `Practice ·` slides and Practice.
- **Stay close to the professor's figures (ICS 343):** "the doctor may give questions like them". Same layout, labels and values; interactivity on top.
- **From scratch means depth (ICS 343):** he explicitly said these are for learning from scratch, not revision. Never cut teaching to save space.
- **Practice as card pages (ICS 343):** a flat list of borderless rows felt like a side feature. Outlined cards on real pages, many navigation routes, Learn | Practice as equals.
- **Verify with a second agent and by hand (ICS 343):** the official solutions had two errors, the professor's slides had four, and a hands-on test failed 8 of 77 widgets that all rendered fine.
- **KEY needs evidence (ICS 343):** KEY marks without evidence were too many (9 of 12). Re-marked by slide examples and past exams, with the reason on the card.
- **Tool description limit (ICS 343):** the tutor died with `invalid_request` because one tool description was 7 KB. Keep each under 1000 bytes; docs behind `help`.
- **Progress by id (ICS 343):** adding slides to an index-based deck scrambled saved progress. Stable slide ids fixed it; new slides carry `id:`.
- **Weigh more than one factor (his rule):** a valid complaint about a feature is not by itself a reason to delete it. Find the fix that keeps the value.
- **Name the things (ICS 343, his comment on Ch3 "DLC and MAC"):** Remember lines and feedback written as compressed shorthand ("DLC: jobs common to both kinds of link") were hard to learn from. 342 places across Ch3, 4 and 6 were rewritten to name the concrete items. See "Writing the words" in Step 3.
