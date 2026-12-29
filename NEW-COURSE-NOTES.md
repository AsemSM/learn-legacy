# New course: running notes (read this first, every session)

Everything Asim says about the new course goes here, as soon as he says it. Read before any work; update while working. When a fact changes, edit it in place and note the date.

## Course
- SWE 363 Web Engineering and Development, KFUPM. Course id `swe363` (`04-source/courses/swe363/`).
- Material received 2026-12-16: zyBooks Ch4 to Ch8 PDFs only (`SWE 363/zyBooks*.pdf`), extracted once to `courses/swe363/_src/book/<sec>.md` (watermarks and Asim's name stripped) + `_src/img/`. No lecture slides, no Ch1 to Ch3 (mostly red anyway), no practice exams yet.

## Chapters (Claude's decision 2026-12-16; book numbering kept so it matches the syllabus)
- ch4 JavaScript: 4.1 to 4.6, 4.8 to 4.14 (likely pre-midterm; built after the post-midterm chapters)
- ch5 React (with web APIs and JSON): 5.3, 5.4, 5.5 to 5.10, 5.12, 5.17
- ch6 Node.js and Express: 6.1 to 6.5
- ch7 MongoDB and REST APIs: 7.1 to 7.5
- ch8 Authentication and a full MERN app: 8.1 to 8.6 (the Message Board app is exactly the booklet's shape: likely the backbone app for booklet practice)
- later: booklet sets, mock finals, exam-eve review
- Build order (Asim, 2026-12-16, final): book order. web-live first, then ch4, ch5, ch6, ch7, ch8. His skill level and the midterm cutoff must not change the order or the depth. Each ships when done.
- Midterm covered up to Ch5 (Asim, 2026-12-16, correcting "ended at Ch4"). Post-midterm = Ch6, Ch7, Ch8: most final questions. The final is still comprehensive, so Ch5 and Ch4 get full quality too, built after.
- Asim: good at JS, slightly good at React. Order stays book order. Depth: Ch4 may be slightly lighter on plain basics (Asim, 2026-12-16): move fast through what any JS programmer knows, spend the space on exact behaviour and traps.
- Platform: extend the existing lesson-deck platform (`ICS343-Claude-Handover/04-source/`), SWE 316 is the quality bar. See `START-HERE.md`.

## Final exam (from Asim, 2026-12-16)
**Scope**
- Comprehensive: Ch1 to Ch8.
- Most questions come from material **after the midterm**. Weight the deck and Practice toward post-midterm chapters.
- No questions directly from the book sections labelled **red** on the tentative schedule topics sheet. Red sections are listed below: never build tested content (checks, Practice) on them. They may appear only as brief background a later topic needs (e.g. DOM basics before React), labelled as background.

**Red sections (not tested directly), from Asim 2026-12-16, by schedule row**
- Row 2 (Lectures 01-02): 1.4 Introduction to HTML, 1.5 Introduction to CSS, 1.6 Introduction to JavaScript
- Row 3 (Lectures 03-04): 2.1 HTML document structure, 2.2 Basic HTML elements, 2.3 Lists, 2.4 Tables, 2.5 Images, 2.6 Links, 2.7 HTML containers, 2.8 Forms, 2.9 Common form widgets (so all of Ch2 is red)
- Row 4 (Lectures 05-06): 3.1 Using CSS in HTML, 3.2 Basic selectors, 3.3 Advanced selectors, 3.4 Common properties, 3.5 Font and text properties, 3.6 Box model, 3.7 Flexbox, 3.8 Positioning elements (all of Ch3 listed is red)
- Row 5 (Lectures 07-08): 4.7 Scope and the global object, 4.15 Regular expressions
- Row 7 (Lectures 11-12): 5.1 Using JavaScript with HTML, 5.2 Document Object Model (DOM)
- Row 8 (Lectures 13-14): 5.11 Lists (React)
- Row 9 (Lectures 15-16): 5.13 Example: Todo List, 5.14 Router, 5.15 Styling, 5.16 React Bootstrap

**Reading (mine, to confirm with the full schedule sheet):** the tested core is the rest of Ch1, Ch4 (JavaScript, except 4.7 and 4.15), Ch5 (React, except 5.1, 5.2, 5.11, 5.13 to 5.16), and Ch6 to Ch8 (no red lines given). Rows 1, 6, 10+ have no red lines. Ch2 and Ch3 (HTML, CSS) look entirely red. Need the full schedule sheet to know the chapter titles and every section, not just the red ones.

**Format** (sent twice by Asim, 2026-12-16: confirmed)
- 50 MCQ, 1 point each, 120 minutes total.
- Part 1 (Reference): a booklet with a sample web application: its screen, sequence diagram, file structure and code. 15 minutes to study it; kept for the whole exam.
- Part 2 (Questions): every question refers to the Part 1 material. Answers on the bubble sheet only (that is what is graded).
- Return Part 1, Part 2 and the bubble sheet together at the end.

**What this means for the build (my reading, to confirm)**
- Practice should be MCQ, and many items should be tied to one reference app (screen + sequence diagram + file structure + code), like the exam. Worth a "reference booklet" style practice mode: study an app, then answer questions about it.
- Students must get fast at reading a web app's sequence diagram, file tree and code together. Teaching slides should keep using one running example app across chapters where the lectures allow.

## Exam difficulty (Asim, 2026-12-16)
- Last term's average on the test was about 50%. Questions are tricky: edge cases, near-miss syntax, details you must memorise.
- This year's form is different (booklet + 50 MCQ) but the same kind of tricks will be there, and the examiners are creative: they invent new forms and tricks. So train the underlying skill (predict exactly what code does), not memorised items.
- Old midterm (2024/03/20, scanned, private: contains another student's name and ID) is in `SWE 363/_src/exams/`; trap patterns are in `SWE 363/_src/exams/OLD-MIDTERM-ANALYSIS.md`.

## Live deck
- Course artifact: slug `92fb5415-1eb0-4069-8b69-69f2d4c93fe9`, https://claude.ai/artifact/K9hNnr2LW7xvMVK6i5YAat (private to Asim until he shares it; `sample` declared for the tutor). Build: `python -P tools/build.py swe363 --only <shipped chapters> --out ../08-publish/swe363-course.html`, then publish_files to that slug. If Asim makes it public: republish with shared_live "public" + artifact_title.
- Shipped (2026-12-16): ch4 (50 slides, 27 Practice), ch6 (38, 25), ch5 (49, 27); new home; layout fixes in progress.
- Test link for panels: https://claude.ai/artifact/F7vKuXcnVtHr2886XUnF6w (webdemo1).
- Follow-ups for ch4: add linked prose at the finally-throw line and the opener `+=` line once web-live has it; stacked phone layout for memory pictures (web-live request).

## How the deck will be built
See `WEB-COURSE-PLAN.md` (live app-booklet model, Learn with running code, Practice with booklet sets and a mock final, laptop used to verify keys by running code). Asim asked for this (2026-12-16): web course needs interactive panels that run code and simulate a real app, and Practice shaped like the final.

## Still waiting for
- Full tentative schedule topics sheet (red sections received; need every row's sections and chapter titles, and which row the midterm falls after).
- Lectures, syllabus, past exams, practice exams with keys, activities.

## Decisions log
- 2026-12-16: notes file created; all course facts live here.
- 2026-12-16: generated questions allowed (booklet sets, mocks), but every one visibly tagged "Generated"; real exam items keep the yellow dot; keys checked by running the code.
- 2026-12-16: teaching panels may use a quiet "guess, then run" (no score, no right/wrong); trial in chapter 1. Exception to the no-questions-on-teaching-slides rule, for this course.

- 2026-12-16 (Asim): TOOLBOX, NOT TEMPLATE. No element is fixed per chapter or per slide (edge-case panels, traps cards, the SWE 316 arc, guess-then-run). Use each only where the topic earns it. See WEB-COURSE-PLAN.md section 0a.
- 2026-12-16: the exam date is deliberately NOT given. Never let time left drive scope or quality; no time-based logic anywhere (no countdowns, no cutting depth). Build every chapter to full quality; ship each as it finishes.
- 2026-12-16 (Claude's judgment): where the book is wrong (verified by running code, e.g. book says find() returns null), the deck teaches what really happens AND flags the book's claim in one calm line, because exam keys may follow the book. Practice avoids items whose key depends on the disputed point. All book errors go to `courses/swe363/BOOK-ERRATA.md`.
- 2026-12-16 (Asim's note, Claude agrees): the book's participation and challenge activities may match the department's style; the old midterm's quiz screenshots were from the same platform. They seed Practice: every tested point covered, rewritten with new names and values, never pasted (copyright, public deck).
- 2026-12-16: Asim says exams sometimes reuse zyBooks activity wording word for word. Claude will not paste activity texts into the public deck (copyright); instead a private checklist of all 290 activities by section is at `SWE 363/ZYBOOKS-CHECKLIST.md` (never published) so he does them in zyBooks itself. Practice items record their matching activity number in the private `src` field (stripped from the public build).
- 2026-12-16: Asim opened UI/UX for improvement ("nothing is fixed"). Claude's plan: a design pass on the web-live panels, booklet and SWE 363 course home once Ch4 is built (design against real content, not the demo), gated to swe363 so SWE 316 and ICS 343 stay untouched unless a change is clearly better for all, then retested.
- 2026-12-16: live check passed (Asim opened the test artifact; React booklet rendered). Claude (the lead) owns web-live decisions and all feature changes, since it holds the content and the chapter agents; the web-live agent builds and advises; panels take the shape each concept needs (smallest form that teaches it), no fixed format. Design pass started now (not after Ch4), backward compatible with Ch4.

## Task queue (lead keeps this current)
- [running] web-live redesign: adaptive forms, linked prose, console/code look, hosts mapping, real ES module semantics, guess() helper, phone layout for step state.
- [running] ch5 slides; ch6 slides; ch4 options pass (position spread, tricky distractors, 1-2 written items).
- [next, when a slot frees] WHOLE-SYSTEM UI/UX pass for the SWE 363 deck (Asim, 2026-12-16: "do not forget"): course home, slide layout and reading flow, section route, checks, Practice view (incl. a booklet-set / mock-exam mode later), tutor entry, phone. Gated to swe363; anything clearly better for all courses gets applied and retested everywhere. Design agent proposes, lead decides.
- [later] ch7, ch8 slides; booklet sets + mock final; exam-eve review; rebuild ch4 on the redesigned panels + linked prose.


## Status at pause (2026-12-16 ~19:15, 5-hour limit at 85%, Asim: stop at 90% and ship)
- LIVE on the course link (version 1797448357-6919): ch4, ch5, ch6, ch7 with the layout pass, new palette, new home, review fixes. Tests: test_figures, test_layout green; leak scan clean.
- NOT shipped: ch8 (in progress; see courses/swe363/ch8/HANDOFF.md). It waits on web-live batch 3 (react-router-dom memory router, react-bootstrap + bootstrap link, react-time-ago, booklet path + variants); see systems/web-live/HANDOFF.md.
- web-live queued: `.b-multi>.panel` full-width rule; split panels stack under ~560 px (long code cut at 1180).
- Reviewer for ch5/ch7 (+ guess slides revealing answers in ch4 to ch6) was stopped early; rerun if its report is thin.
- Then: booklet sets + mock final (design proposal in the design agent's report: split view booklet left / questions right; mock = 15 min booklet, 120 min bubble strip), exam-eve review chapter, ch4 linked prose at two key lines, swe316 ch8 activity-id-generator overlap (found by test_layout).
- Tools added: tools/opt_audit.js, tests/test_layout.py; test_figures counts tab lists and guess rows as one control.
- Reviewer findings to fix first after the pause (2026-12-16):
  1) Guess slides reveal answers: in ch4, ch5, ch6 the Remember box (and Example/"Beyond the textbook" card) is visible before guessing. System fix: hide Remember/example until a guess or "Just run it" on any slide with a guess row (ch7 already does this per slide: make it engine/web-live-level). Also reword answer-bearing titles/lead-in prose: ch4 "Finding and sorting", "Dates count months from 0", "An error in the middle of try", "The Map object", "Ternary and switch", "When + joins", "Copy or share"; ch5 "A setter asks, it does not assign", "The && that prints 0" (title), "The dependency array"; ch6 "When the module demo breaks", "The order rule", "Forgetting next()", "Data in the URL: req.query"; ch7 prose hints on "Changing documents", "Three answers from one route", "When fetch does not fail", "Chaining a query".
  2) ch7 contradiction: "Verbs, CRUD and status codes" says GET /:id gives 404 if missing, but the route used sends 200 + null for a valid unstored id: footnote the table.
  3) ch5 quick check 5 (onclick vs onClick): feedback should call out the lowercase difference. W5-N13 option shape "1 days remain." may be guessable.
- web-live at pause: batch 1+2+3 all done (router, react-bootstrap, time-ago, booklet path/variants/bootstrap link, .b-multi rule, split stacks under 720 px). Artifact CSP allows cdnjs and cdn.jsdelivr.net/npm scripts + stylesheets (per the artifact pages guide), but still confirm the ch8 booklets live once shipped.
- ch8 at pause: see ch8/HANDOFF.md. 48 slides built, Practice empty, no visual pass yet; test_figures fails on 9 too-tall ch8 slides (up to 4352 px) + token-storage with 3 control kinds.
- DONE 2026-12-16: "Look" button beside the theme button cycles Mix (default), Glass (with blur), Workbench; plug-in systems/ui-palette (palette.js), choice kept per device. Old grey look not included.
- 2026-12-16 ~20:09: the course artifact is now PUBLIC (Asim shared it). Every republish needs shared_live "public" + artifact_title "SWE 363 Web Engineering". Default look = Classic grey (Asim); dropdown also has Mix, Glass, Workbench, Sepia, Night.

## Suggestions from another AI (Asim, 2026-12-16; noted, NOT implemented until after the reset) + Claude's judgment
- "Trace the data" (follow one value across the stack: React state -> request URL -> req.params (string!) -> Number() -> DB query -> response -> screen; change one line, see where it breaks). JUDGMENT: yes, strong; build it as a booklet feature (a value inspector across Screen/Network/Server/DB) and use it in booklet sets and the review chapter, not as a fixed part of every chapter.
- Titles that give away answers: reword (e.g. "Dates count months from 0" -> "Which month is this?", "Forgetting next()" -> "Why is the browser still waiting?"). JUDGMENT: yes for every guess slide; question titles only where they fit; open those slides with a short scene ("You click Save... then nothing happens"), rule after the model.
- Question families to add to the brief: exact output incl. order; missing statement (blank III); one-line modification; reverse reasoning (which change gives this screen); execution order; data representation (exact value AND type of req.params.id); failure propagation (what still runs after auth fails); cross-file reasoning; persistence (what survives a refresh); boundary (no documents); equivalent code; diagram inconsistency (which sequence message contradicts the code); two-true-statements-that-conflict-in-one-app. JUDGMENT: yes, especially cross-chapter booklet items.
- His sample job-portal items: Q2 (401 resolves fetch; job.applied undefined -> "Apply") and Q3 (200 + null -> null.applied throws -> "Error") are correct by reasoning; verify by running before reuse. These cross-chapter "intuitive answer is wrong" items are the target for booklet sets.
- Misconception tracking: tag each wrong option with the misunderstanding it reveals; after several answers the tutor names the pattern ("you treat HTTP errors as exceptions") and offers 2 fresh scenarios. Add an "I guessed" mark that sends a correct answer back to review. JUDGMENT: yes; "I guessed" is cheap and first; misconception tags next (qbank + tutor).
- Several unfamiliar apps for Practice (Job Portal, Lost & Found, Course Registration, Online Store), and mocks on apps never seen before; Message Board stays the Learn app. JUDGMENT: yes; different file names, endpoints, styles.
- ch7 404 vs 200+null: turn into a deliberate lesson ("what REST says" vs "what this code does"). JUDGMENT: yes.
- Ch1 1.1 to 1.3 (web basics: DNS, HTTP, URLs, request lifecycle) are NOT red and the old midterm tested them; we have no Ch1 PDF. ACTION: ask Asim for zyBooks Ch1 (and check what else of Ch1 to Ch3 is not red).
- Overall: keep the teaching style; make Practice harder than Learn; end goal: read an unfamiliar app in 15 minutes and predict it across front end, back end and database without running it.
- 2026-12-17: "I guessed" mark DONE (qb.guessMark, G key, guessed answers stay in To review). tests/test_qb.py is broken from before (looks for .qp-sc[data-osec]; cards now use data-tsec/data-open): fix when touching Practice next.
- 2026-12-17: Asim: stop at 50% of the 5-hour limit this window (was 25% at ~22:57 UTC). Priority before the stop: ship ch8, the guess verdict, Dark glass; booklet sets + panel polish/animations may roll to the next window (agents write HANDOFF notes).
- 2026-12-17 (Asim): booklet apps may have unfamiliar THEMES, but every construct, status code, library and pattern must be book-taught (non-red ch4 to ch8); no 409 etc. Each set keeps a SCOPE.md mapping constructs to book sections. Questions test course concepts, not app trivia.

## Status at pause 2 (2026-12-16 23:40 UTC, 5-hour window at 42%, Asim's stop at 50%)
- LIVE (public, version 1797464442-1854): ch4 to ch8; booklet sets job-portal (6), lost-found (12), course-reg (12) with Trace the data; guess verdicts everywhere; "I guessed" mark; panel polish + motion; Looks: Classic grey (default), Glass, Workbench, Sepia, Dark glass (Liquid Glass per systems/ui-palette/LIQUID-GLASS.md + DARK-GLASS-COMPARE.md). Tests: test_course swe363 ERRORS [] (before the final polish), test_layout ERRORS [], leak scan clean.
- Open: ch8:hash-api 702 px (limit 700) in test_figures; tests/test_qb.py broken from before; swe316 ch8 activity-id-generator overlap.
- Next: mock final mode (15 min booklet then 50 MCQ bubble sheet, 120 min, apps never seen); more booklet sets; misconception tags per wrong option + tutor pattern; exam-eve review chapter; Chapter 1 (1.1 to 1.3) once Asim sends the PDF; ch4 linked prose at its two key lines; student-reviewer pass on ch8 and the booklet sets.
- Queue (after mock agent finishes qbank/engine): quick-check misses should show a one-line reason on the first miss (today "Not quite, one more try" teaches nothing); qbank editor label says "Java editor" for JS: use the course language (course.json). Owner: design agent.

## Status 3 (2026-12-17 00:52 UTC, 5-hour window at 66%)
- LIVE (public, version 1797468743-6da6): ch4 to ch8; booklet sets job-portal (6), lost-found (12), course-reg (12); Mock final 1 "Online Store" (50 Q, mock mode: 15 min reading, 120 min, bubble sheet, review linked to slides); guess gate (controls locked until a guess); booklet tabs layout; tricky choices pass (all guesses/checks/practice); review fixes. test_figures + test_layout ERRORS [], leak scan clean. mock-demo moved to 07-backups.
- Queue: quick-check misses show a one-line reason on first miss; editor label "Java" -> course language; job-portal to 8+ questions; misconception tags + tutor pattern; more mocks (unseen apps); exam-eve review chapter; Chapter 1 (needs PDF); ch4 linked prose; test_qb.py repair.

## Wave 4 (2026-12-17, after reset)
- Asim: Dark glass "much better, can get even more perfect, mimic Apple Liquid Glass more". Slide title under crumb bar renders ghosted (React "The rules of JSX"). Design agent on it.
- Asim: build an exam-eve review chapter like swe316/review. Agent building courses/swe363/review.
- Running: wrong-option reasons + misconception tags (ch4, ch5 first; ch6-8 next wave), editor label from course language, job-portal to 10-12 Qs.
- Asim 2026-12-17: "do not update nor ship till i say". HOLD all publishing until he says go. Wave 4 is built locally, not shipped.
- 2026-12-17 Asim said "ship now": wave 4 shipped as v1797509404-9d18 (snapshot 08-publish/wave4). Hold again after this: ship only when he says.
- Student review (REVIEW-STUDENT-2026-12-17.md): mock1 Q44/45/49 are Express-5-only; the live booklet answers about 10 Qs during the mock. Fixes running. Mock2, hygiene and UX resumed after a network drop.

## Asim note 2026-12-17 (BIG, do NOT start until he says)
- Slide prose (left column) sometimes uses a concept before introducing it: no clear definition first, the term just appears. Example: React "Click" slide ("event handlers", camelCase "on" prefix, calling vs passing the function). He LIKES the narrative: revise, do not remake. Future pass per chapter: each new term gets a one-line plain definition where it first appears, before it is used; keep the story.
- 2026-12-17 shipped wave 5 as v1797511516-3f4f (Mock 2, hover linking, black bar fix, Mock 1 fixes, test fixes). UX agent stopped mid-batch; highlighter revert and the phone touch-target/sec-7 overflow fixes may be unfinished; check 07-backups/2026-12-17-ux/ and UX-BACKLOG.md.
- 2026-12-17 shipped Chapter 1 (1.1-1.3 fast read) as v1797515884-1cf0. Open: ch1 home icon, tag labels for new ch1 tags, highlighter revert + phone qb fixes (UX agent stopped), define-before-use prose pass (waits for go).

## Post-final feedback (Asim, 2026-12-17 artifact comment; DO NOT change now, discuss after the final)
- On the slide about "the third place is the path itself" (route params), and "way too much" across the deck: terms appear with no introduction. How is a student expected to know if X is middleware, a new stack, a language, or what? Every new name needs its KIND stated first (library / middleware / language / tool) plus one plain line. Content needs redesign for other courses too. See memory define-before-use.
- Asim 2026-12-17 (noted, no change yet): the TUTOR gave a good answer that the slides did not. A Practice question about `app.get("/users/:username")` requested with `/users/`. He asked "how can I see the files?", and the tutor said: no files are given, work it out from the rules, then gave numbered steps (read the pattern, read the URL, does it match? if not, the callback never runs, default 404 "Cannot GET /users/") plus "where your answer went wrong" and the one-line rule. Lesson: slides and explanations should teach the METHOD (numbered steps to work out a question type) and say plainly what the question gives you, not only the fact.
- Correction (Asim): the method belongs ON THE TEACHING SLIDE, not in Practice. It must tell the reader explicitly what to compare with what, and where, written for someone with no context on the concept.
- Asim: "do not make decisions now". The notes above are his raw feedback only; NO design decisions are made. Decide together after the final.
- 2026-12-20 SWE 363 PUBLIC v1797787276-3347 (Asim: yes publish everything): ch1, ch4 to ch8 rebuilt on desk look + design r4/r5 + code panel wrap. Leak 0, em dash 0. test_finish flags 'undefined' on ch5/ch7 endings: false positive (the questions are about JS undefined); test should ignore text inside question stems. Session CLOSED.
