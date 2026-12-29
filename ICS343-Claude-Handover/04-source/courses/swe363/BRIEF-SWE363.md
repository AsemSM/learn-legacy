# Brief: one SWE 363 chapter (Web Engineering and Development, final exam deck)

Asim studies from this deck for the final; each finished chapter ships at once. Quality first, then tokens: read by grep and offset, never reread, short reports. Paths are relative to `04-source/`.

## Read first (in this order, only these)
1. `../../NEW-COURSE-NOTES.md` (exam facts, red sections) and `../../WEB-COURSE-PLAN.md` section 0 (the judgment: booklet is the spine, rules before tricks, toolbox not template).
2. `courses/swe316/RECIPE.md` (platform plumbing: file shapes, helpers, build, tests, gotchas). Copy helpers from `courses/swe316/ch8/` by grep, not by reading whole files. Rename prefixes to your chapter id (`ch6_`, `ch6-`).
3. `systems/web-live/README.md` (the live code panel: how to show code running, the app booklet, guess-then-run).
4. Your sources: `courses/swe363/_src/book/<sec>.md` (the textbook, one file per section, figures as text; "Animation captions" lists are the book's step-by-step animations: good material for step players). Figures with real pictures are in `_src/img/<sec>-p<page>-<k>.jpg` (view only if the text says a screenshot matters). Exam style: `_src/OLD-MIDTERM-ANALYSIS.md`.

## The exam this chapter serves
Final: 50 MCQ in 120 min. Part 1 is a booklet with one sample web app (screen, sequence diagram, file structure, code); every question refers to it. Average last term about 50%: questions hinge on exact behaviour, near-miss syntax and edge cases, and examiners invent new forms. So the skill to build is: read unfamiliar app code and predict exactly what it does, across screen, files, sequence and code.
Red sections (never home slides, checks or Practice items; at most one background line where a tested topic needs them): 4.7, 4.15, 5.1, 5.2, 5.11, 5.13, 5.14, 5.15, 5.16 (and all of book Ch1 to Ch3). Red code still appears inside example apps; students must read it, not be quizzed on it.

## STORY.md first (the spine), then slides
Write `courses/swe363/<ch>/STORY.md`: the chapter's guiding question, the chain of problems and fixes in plain words, the example app(s), and a **Tools** list: every device you will use (opener, journey, live panel, step player, guess-then-run, near-miss model, sequence diagram, file tree, recap, summary, concept index...) with one line of why it fits THIS topic. A device with no reason is not used. Nothing is "on every slide" or "in every chapter" (Asim, 2026-12-16: toolbox, not template). Then build slides from the story.
- Rules before tricks: teach the small rule that produces a trap (e.g. how state updates re-render, how middleware order decides the response), then show its edge cases as consequences, where the topic really has them.
- Guess-then-run (quiet: no score, no right/wrong) only where the outcome surprises or prediction is the skill; never two in a row.
- Live panels where watching beats reading (events, state, requests, middleware, database calls); plain code + output for syntax.
- Stay close to the book's examples, names and values (the exam is built from them), but write in your own words: never copy book paragraphs or its participation-activity questions verbatim.

## Connected, not side by side (Asim, 2026-12-16)
Text, panels and diagrams should read as one thing that holds attention. Where it helps, the prose drives the panel and the panel points back at the prose ("linked prose" in `systems/web-live/README.md`, when available: a phrase highlights its code line, plays a step, triggers a click, lights a sequence message). Use it where the link teaches (pointing at the exact line that causes the surprise), not on every phrase. If a concept would be taught far better by something the system cannot do yet, describe it in your report as a request to the lead (one-off builds for one concept are welcome); don't work around it with a weaker form.

## Talking to the lead
The lead owns the content across chapters and the web-live system. Message the lead (SendMessage to the main session) mid-task when: a choice changes what students learn (cut a concept, add beyond-the-book material, a disputed key), you need a web-live feature or a one-off model, or you are blocked. Keep working on other parts while you wait. Don't message for small choices you can judge yourself; put those in the final report. One short message, with your recommendation.

## Voice and slides (from SWE 316, still direction)
Head First style textbook voice: concrete before abstract, each slide picks up from the last, varied rhythm, prose over bullets, a rare dry line at a "bad design" moment (at most once). Wide 16:9 layout: title, left text ~120 words max, one figure/panel/code on the right. One concept, one home slide. Self-contained: never "the book says", "zyBooks", "participation activity", "section 5.9", "the animation", "lecture", "slide N". No em dashes anywhere (lint fails). Code in JavaScript/JSX exactly as a working app would have it.
Quick checks (on slides): at most one per concept, only where it tests a real point, `whyNot` for every wrong option.

## Where the book is wrong
Exam keys may follow the book, so never silently correct it. Teach what really happens (verified by running), then one calm line: "Many references, including the course textbook, say X; running it shows Y. On an exam, answer from the question's own code." Never base a Practice key on a disputed point. Log every case in `courses/swe363/BOOK-ERRATA.md` (section, book claim, real behaviour, versions, how the deck handles it).

## Options that bite (Asim, 2026-12-16)
Students should leave saying "this department's MCQ is harder than written". The right answer stays clear and correct; the wrong options do the work:
- Every wrong option is a real misconception, an edge case, or near-miss syntax a careful student could believe (the result of a common mistake, the other branch, the old version's behaviour, the off-by-one, the value before the update). No filler options, no jokes, no obviously wrong ones.
- No length or detail tell: the right option is NOT the longest or most qualified. Keep options parallel in length and form; sometimes the shortest option is right. Vary the right answer's position across items. "All/None of the above" only when it is genuinely a trap.
- Guess rows and slide checks follow the same rule: every wrong choice is the result of a named misconception (listed in a comment or whyNot); never filler values.
- Multi-select ("zero, one or more") where several options are right is a strong form: use it.
- The platform does NOT shuffle options: you set the right answer's position. Run `node tools/opt_audit.js courses/swe363/<ch>` (from 04-source) before finishing; fix any length tell or position skew; put its output line in your report.
- Written answers are welcome here and there (about 1 or 2 per chapter, plus maybe one in checks): short code to write or fix (`kind:'written'` or `'fixit'`, model answer + key points; the AI tutor grades leniently on syntax, strictly on the point). Mostly MCQ, since the final is MCQ.

## Miss reasons: wrong answers that teach (2026-12-17)
Every wrong option in a quick check and a Practice item gets a `miss` entry: `{why:'one line', tag:'short-id'}`. A missed quick check shows the picked option's `why` under the choices and lets the student try again; Practice shows it above the explanation. Tags are stored with the answer for a later "your repeated mistakes" view.
- Where it goes: checks, mcq and multi `miss:{optionIndex:{why,tag}}` (in multi, an entry on a right option explains leaving it out); tf `st[k].miss={why,tag}`; fill select parts `parts[k].miss={selIndex:{why,tag}}`; order `miss:{itemIndex:{why,tag}}` (said when that item is put in the wrong place). Written and fixit items have none. `whyNot` stays as it is: it is the after-answer list.
- The `why` names the belief behind the pick, then the one fact that breaks it: "That expects === to convert the string first, the way == does." Start with "That..." ("Leaving this out..." for a missed right option). One sentence or two short ones, under about 25 words.
- On a quick check the answer must stay hidden: name the wrong belief, never the right option or the final value. Practice reasons show after the answer, but still teach the belief rather than restate the key.
- Real misconceptions of THIS chapter's code, not "you misread it". Never quote another item's code or key.
- Tags: lowercase kebab-case naming the misconception, not the item (`strict-eq-converts`, `setter-immediate`, `index-from-one`). Reuse a tag whenever the same belief returns, across items and chapters; grep `tag:'` in ch4 and ch5 first. That reuse is what makes "repeated mistakes" work.
- Check: every wrong option has one (a quick node script over QB, as in the ch4/ch5 wave), no em dashes, `opt_audit.js` unchanged.

## Question families (use a spread; cross-chapter ones are worth most)
Exact output incl. order; missing statement (which line fills blank III); one-line modification (remove line 18: what changes); reverse reasoning (which change gives this screen); execution order (which sequence is right); data representation (exact value AND type, e.g. req.params.id is a string); failure propagation (what still runs after auth fails); cross-file reasoning (which component gets this route's value); persistence (what survives a refresh); boundary (no documents, empty input); equivalent code (which replacement keeps behaviour); diagram inconsistency (which sequence message contradicts the code); two statements each true alone but in conflict in one app. Best items make the intuitive answer wrong across chapters (a 401 still resolves fetch; 200 + null then null.x throws in the client).

## Practice (`questions.js`)
- **Seed from the book's activities.** The book's PARTICIPATION and CHALLENGE activities (in your `_src/book/<sec>.md` files) are the closest thing to the department's style (the old midterm's quiz screenshots came from the same platform). Every point they test must be covered by a slide and, where testable, a Practice item. Write each as your own question that keeps the same trick (judge how close: the book's example names, short code and values are fine to keep where the exam may reuse them; whole activity texts are not pasted, because the deck is public and the book is copyrighted). Asim's view: no fixed formula here, judge per item. Put the matching activity number in the item's private `src` field (e.g. `src:'book activity 6.4.3'`; stripped from the public build).
- No past-exam items exist for these chapters yet. Write generated items (`from:'new'`; shown tagged "Generated"), built from the exam's trap families: output prediction, near-miss syntax, "zero, one or more" multi-select (`kind:'multi'`), ordering, which-file / which-line / which-message questions on a small app. 15 to 25 per chapter, mostly MCQ-style kinds (mcq, tf, multi, order, fill with selects), plus 1 or 2 written items (see Options that bite).
- Every key is verified by RUNNING the code (Node 24 is installed; use a scratch folder under `courses/swe363/<ch>/_verify/`, React via a quick render where needed). Record the run in `_verify/KEYS.md` (one line per item: id, what ran, output). Then argue for each wrong option once: if any could be defended, rewrite the item.
- KEY flag (`imp:1`): the 6 to 8 core points a revision cannot skip, with `keyWhy`.
- No origin text in fields students see (public build strips `src`, but keep prompts clean).

## Done means
- Lesson from ch4/ch6 (2026-12-16): tests passed but Asim saw a layout problem every 1 or 2 slides. Before reporting done, screenshot EVERY slide at 1600x900 (low scale, in batches) and at 390 px, and look: overlapping blocks, double frames, odd corners, clipped first lines, lonely strips, cramped text. Run the layout test when it exists. Fix at the root; report shared-layout problems to the lead.
- Edit only `courses/swe363/<ch>/`. Shared bugs: report, don't fix.
- `python -P tools/build.py swe363 --only <ch>` clean; `python -P tests/test_figures.py _build/swe363/only-<ch>.html` if you drew figures; then ONE `PYTHONIOENCODING=utf-8 python -P tests/test_course.py swe363` (if it cannot handle --only, say so).
- Leak grep on content.js, widgets.js, questions.js: `zyBook|Participation|PARTICIPATION|ACTIVITY|section [0-9]|\b[4-8]\.[0-9]+\b|lecture|slide [0-9]|Asim|exam gave` : justify or fix each hit.
- Append 1 to 3 lines of reusable lessons to `courses/swe363/RECIPE.md` (create it if missing).
- Report under 15 lines: slides, checks, questions, which tools STORY.md chose and why, anything unsure.
