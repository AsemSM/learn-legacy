# Plan: how the web course deck will work (draft, 2026-12-16)

Status: proposal, waiting for Asim's OK and the course material. Facts about the course live in `NEW-COURSE-NOTES.md`; this file is the how.

## 0a. Toolbox, not template (Asim, 2026-12-16: binding direction)
Nothing in this plan is a fixed per-chapter or per-slide item. Every element is a tool, used only where the topic earns it:
- **Edge cases, "looks right, isn't" panels, Traps cards:** only where the topic really has a trap. A chapter with no real near-miss gets none.
- **The SWE 316 chapter arc** (concrete opener, journey, problem-fix chain, home slides, own-words recap, summary, index) is a toolbox, not a sequence. Pick what this chapter's material needs; a short chapter may need two of them, a deep one most.
- **"Guess, then run":** only where predicting the result teaches something surprising (async order, re-render, event flow, cascade). Most panels just run. Never on every panel.
- **Live panels, booklet views, step players:** where watching beats reading; plain code + output elsewhere.
- Each chapter's shape comes from its own story (STORY.md), not from a checklist. If two chapters look structurally identical, treat that as a warning sign and justify it.

## 0. My judgment (Claude's position, revised as we learn; Asim can overrule)

1. **The booklet is the exam, so the booklet is the product's spine.** Every question points at one app. The winning skill is reading an unfamiliar app's screen, sequence diagram, files and code fast and predicting exactly what it does. A slide deck alone does not train that. Priority: booklet trainer first, then lean chapters that feed it.
2. **Red does not mean ignore.** HTML, CSS and the DOM are red, but the booklet's code will be full of them. They get no home slides or questions of their own, but students must read them fluently inside booklet code. Reading fluency, not definitions.
3. **Teach the few rules that generate the tricks, then the tricks.** Examiners invent new forms, so a trick catalogue will always be one step behind. Each trap comes from a small rule (the cascade, how events reach handlers, what a React re-render keeps, how a request travels). Rule first, then its traps as consequences.
4. **One app that grows across the course.** A single app (the professor's example if one exists) goes from plain JS to React to server to database. By the final its files and sequence diagram feel familiar, and the booklet format feels like home.
5. **Practice will be mostly generated, so question quality is the risk.** One old midterm, mostly red topics, means few real items. Tricky exams punish ambiguous questions, so every generated item gets: key checked by running the code, plus a second agent trying to argue for another option. If it can, the item is rewritten.
6. **Live panels only where watching beats reading.** Not every slide needs a running app. Use them for behaviour (events, state, re-render, requests); use plain code + output for syntax.
7. **One disagreement to raise:** research on learning code says predicting before running ("what will this print?") is one of the strongest methods. That clashes with the no-questions-on-teaching-slides rule. DECIDED 2026-12-16 (Asim: "Yes, try it"): a quiet "guess, then run" on live panels (no score, no right/wrong banner, the run just shows the truth). Trial in the first chapter; keep it if it reads well.
8. **No date logic (Asim, 2026-12-16).** The date is not given on purpose: full quality for every chapter, order by exam weight (post-midterm first, then Ch4), ship each chapter as it finishes.

9. **Toolbox, not template (Asim, 2026-12-16; I agree).** Nothing is "in every chapter" or "on every slide". Edge cases, the near-miss model, guess-then-run, the SWE 316 arc parts (opener, journey, chain, home slides, recap, summary, index): each is a tool a chapter uses only where its topic earns it. How this is enforced:
   - `STORY.md` for each chapter names the tools it uses AND one line of why each fits this topic. A tool with no reason is cut before writing.
   - The review pass asks of every element: "if I delete this, does the student lose something?" If not, delete.
   - Guess-then-run only where the outcome surprises or the prediction is the skill; plain code + output otherwise. Rough guide: a few per chapter, never two in a row.
   - Traps live where a topic really has one, and are gathered ONCE in the exam-eve review chapter (built from what the chapters actually found), not a fixed card per chapter.
   - Kept consistent on purpose (navigation, not teaching): section pills, the course home, Practice layout. Students should not relearn the UI per chapter.

## 1. What is different about this course

SWE 316 was about class diagrams and reasoning. ICS 343 was about protocols and calculations. This course is about **code that runs and produces a screen**. And the exam itself is built around one running app: a booklet with its **screen, sequence diagram, file structure and code**, then 50 MCQ that all point back to it.

So the deck should:
- teach with real, running code you can watch and change
- train the exact exam skill: reading one app's four views (screen, sequence, files, code) together, fast
- end with a mock exam that has the real exam's shape: 15 minutes to study a booklet, then MCQ about it, with a time limit and a bubble sheet

## 2. The core building block: the "app booklet" model

One reusable model, built once as a platform plug-in (`systems/web-live/`, the same way `net-stp` plugs into ICS 343). Every chapter uses it, in Learn and in Practice. It has the exam booklet's four views:

| View | What it shows | What you can do |
|---|---|---|
| **Screen** | The app actually running (real HTML, CSS, JS, React) inside the slide | Click, type, submit, like a real user |
| **Sequence** | The sequence diagram (browser, React component, server, route, database) | It lights up the messages as you act on the screen, step by step |
| **Files** | The file tree (`index.html`, `App.jsx`, `routes/users.js`...) | Click a file to open it |
| **Code** | The code with IDE colours and line numbers | Lines that just ran are highlighted; a small "state" box shows variables and React state |

Clicking a button on the screen highlights the code line that handles it and the sequence message it sends. That link between the four views is the thing the exam tests, so the model makes it visible.

On a phone the four views become tabs; on a wide screen, screen and code sit side by side with the sequence diagram and file tree in a collapsible strip.

## 3. Learn view (the slides)

Same SWE 316 arc and voice (concrete opener, story, problem-and-fix chain, one home slide per concept, recap, summary, index). What changes is the right-hand column:

- **Code and what it does.** A code block beside its live result. A step player runs it one line at a time: the highlighted line, the changed variables, and the screen updating. For async code (promises, `fetch`, `await`) the steps show what waits and what runs, in order.
- **Variants without quizzing.** One select swaps between versions of the same code ("with `key`" / "without `key`", "state" / "plain variable", "GET" / "POST") and the result updates. This is the "toggle a variant" model from SWE 316, now with a live screen.
- **Edit and run.** Where it helps, the code is editable with a Run button and a Reset. Calm, not a playground: one file, a small change suggested in the text ("change 5 to 50 and press Run").
- **A running example app where a chapter's topic is about behaviour**, ideally the professor's, and ideally one app that grows across chapters (see 0.4). A chapter that is mostly concepts or syntax does not get an app just to have one.
- **Server-side code** (if Ch6 to Ch8 are Node/Express or similar, to be checked in the material): it cannot run inside a public web page for real, so the model includes a small in-page simulation of the server (routes, request, response, an in-memory database). The sequence diagram shows the request leaving the browser, the route that handles it, and the response coming back. Every simulated result is first checked by running the real code on your laptop (see 5).
- **Red sections** (Ch2, Ch3, 4.7, 4.15, 5.1, 5.2, 5.11, 5.13 to 5.16): no home slides, checks or Practice items. Where a tested topic needs them (React needs a little DOM), one short background line, marked as background.
- **Weighting:** post-midterm chapters get the full treatment first; pre-midterm tested chapters get a tighter deck.

## 4. Practice view

The exam is 50 MCQ, all about one reference app. Practice gets three layers:

1. **Chapter sections (as in SWE 316):** past and practice exam MCQ, word for word, with the exam dot, the KEY rule (6 to 8 per chapter), "why not" for each wrong option, and the AI tutor. Any write-in items from old papers are converted to MCQ (the exam is MCQ only).
2. **Booklet sets (new, "Final form").** A set opens with a reference app in the booklet model (screen, sequence, files, code), then 8 to 15 MCQ that point into it ("After clicking Add, what does the list show?", "Which file handles `POST /tasks`?", "Line 14 runs when...?", "Which message in the sequence diagram returns the data?"). The booklet stays open beside the questions, exactly like Part 1 sitting next to Part 2.
3. **Mock final (new).** One booklet, a 15-minute study screen, then 50 MCQ in 120 minutes with a bubble sheet (A to D per number, jump to any number), graded only at the end, with a review screen that links each miss to its home slide. Two or three mocks, each on a different app.

Practice today has no timer or mock mode, so 2 and 3 are new platform features: built once, gated per course (like `lay-wide`), so SWE 316 and ICS 343 are untouched.

## 4b. Built for tricky exams (from the old midterm, see `SWE 363/_src/exams/OLD-MIDTERM-ANALYSIS.md`)

Average last term was about 50%, and the examiners invent new forms. So:
- Where a concept has an edge case the examiner could use, its home slide shows it, proved by the live panel. Where it has none, nothing is added.
- A **"looks right, isn't" model**, only where a topic has a real near-miss trap (not per chapter): near-miss versions of one line in a select (`getElementsByTagName("ol")` with and without `[0]`, `.purple` vs `#purple`), and the live screen shows which ones work.
- Practice copies the old forms too: "zero, one or more" multi-select, fill-the-blank by index from a choice list over a long program with a screenshot, ordering, output prediction, near-miss options.
- Generated (tagged) items come from the trap families in the analysis, so students meet new forms. Every key run for real.
- A **"Traps" card** only for chapters that actually have several exam traps; otherwise the traps live on the slides where they occur and in the exam-eve review.

## 5. Using your laptop (Node 24 is installed)

The published deck must work for 120 students in a browser, so nothing in it depends on your laptop. The laptop is for **truth**:
- run every example app and every booklet for real (Node, and a real browser through Playwright) and record what the screen and responses actually are
- check every answer key by running the code, not by reasoning about it. This is stronger than the SWE 316 blind check: a wrong key gets caught by the computer
- screenshot the real running app for the booklet's Screen view where a live one is not needed

## 6. How it fits the sandbox (checked against the artifact rules)

- The page may load scripts from cdnjs and unpkg, so React (and Babel for JSX) can load on demand, only when a live panel opens. The JSX is also compiled at build time on the laptop, so a panel still shows its result if the CDN is slow.
- The live screen runs in an inner frame, so the app's CSS and errors stay out of the deck. Publishing the course "from files" (the platform already builds one HTML; this adds a small `runner.html` beside it) is the safe way, because an inline frame document can block the public review. A first spike tests which way works on the live link before anything else depends on it.
- No outside network calls are allowed, so `fetch` inside an example goes to the simulated server, never the internet.

## 7. Build order

0. Read the material: syllabus, schedule sheet, lectures, past and practice exams. Pull out the professor's example apps and how past exams phrase booklet questions. Then propose the chapter list.
1. Spike (half a day of agent work): the `web-live` plug-in with Screen + Code + step player, one React example, published to a test link and opened on phone and desktop.
2. First chapter: the most-weighted post-midterm chapter, end to end, published.
3. Booklet model (sequence + files views) and booklet sets in Practice.
4. Remaining chapters, 3 to 4 agents per wave, most-tested first.
5. Mock final mode, then mocks.
6. Exam-eve review chapter, quality passes (run-the-code key check, mastery test, leak scan, layout scan).

## 8. Token use (Asim, 2026-12-16: the account is shared; quality comes first)

- Extract every source **once** into small files: `_src/L<nn>.md` per lecture (text + `[fig: sNN]` markers), `_src/code/L<nn>/` with each code listing as its own file, `_src/exams/<paper>.md` split by chapter, slide images only where a figure exists. Agents read the slice they need by grep and offset, never the pptx or PDF again.
- One `BRIEF` and one `RECIPE` (written by the first chapter agent) so later agents do not relearn the platform.
- Chapter files split by job (slides, models, questions, booklet apps), so a fix opens one small file.
- Only affected tests while working; the full suite once before a publish.
- Never save tokens on verification: slide-image checks, run-the-code key checks, the mastery test and the leak scan always run. Save on reading and rereading instead.

## 9. Open questions for Asim

- Do the past and practice exams use booklets like the final? Their wording decides how booklet questions are phrased.
- DECIDED 2026-12-16 (Asim: "yes but tag them"): generated questions are allowed in booklet sets and mocks, each visibly tagged "Generated" (real exam items keep the yellow exam dot), every key checked by running the code. Chapter sections stay exam questions first.
- Which row did the midterm end at?
