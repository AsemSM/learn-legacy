---
name: "course-lesson-slides"
description: "Turn an uploaded lecture, chapter, textbook or zyBooks section, or lab into an interactive study lesson (a slide-by-slide artifact built around simulations, step-through traces, hands-on practice and verified quick checks) plus a matching chat summary, for exam prep. Use when the user uploads a whole lecture, chapter, unit or lab and asks to study, revise, explain or summarize it, make it interactive, \"start chapter N\" or \"do the same for\" another one. Not for a quick question about one slide, term or formula; answer those directly."
---

# Course Lesson Slides

The user uploads course material and gets two things back:

1. **An interactive lesson**, published as an artifact. This is the main event. It should feel like the material came alive: things they can poke, step through, break and predict, not slides with a quiz stapled on.
2. **A chat summary** that misses no detail, explained rather than copied, in the material's own order.

The user studies from both, often on an iPad or phone, usually for a specific quiz or exam. Two things matter more than anything else: **nothing from the material is missing or wrong**, and **the interactives actually teach**. A beautiful page with thin content, or a wrong answer key, costs marks.

## Where to be strict and where to be free

Some parts of this job are a narrow bridge: reading every page, never guessing a formula, verifying every answer. Follow those steps exactly; they protect the user's grade.

Everything else is open ground. Slide count, slide order inside a section, which interactives to build, how a concept is visualized, what the centerpiece is: decide these from the material each time. The template and the pattern list below are a starting point and a source of ideas, never a cage. If the best way to teach something needs a new slide type, a full-width simulation, a mini game or a layout the template doesn't have, build it. Two lessons from different courses should not look like the same lesson with the words swapped.

If the user has saved preferences for a course (memory or project instructions), they override the defaults here.

## Step 0: Settle what to make (one short message, only if needed)

Before building, if you don't already know, ask in **one** short message:
- When is the exam, and what format (MCQ, written, tracing, coding)?
- "If you have a past quiz or exam for this course, send it and I'll match its style."
- Whether they want the lesson only, the summary only, or both (default: both).

If they don't answer, or the request already makes it clear, go ahead with the defaults. Never block on this.

**Long material:** if the upload is large (roughly 60+ dense slides, or several lectures at once), say so and split it into one lesson per section or lecture, built one at a time. A lesson that runs out of room halfway is worse than two complete ones.

## Step 1: Read all of the material, and check it is the right file

Read everything before writing anything. Slide decks hide content in images: diagrams, tables, code screenshots, and examples.

- **PDF:** run `pdftotext -layout`, and also count words per page (`pdftotext -f N -l N`). Pages with few words but images need to be rendered (`pdftoppm -r 55 -png`) and actually looked at; contact sheets of several pages are efficient.
- **PPTX:** use python-pptx for text, tables, speaker notes and picture counts per slide, and render if needed.
- **DOCX:** use `pandoc -t plain`. **XLSX:** use openpyxl.
- **Check that it is the file the user meant.** The title page should match the requested chapter. Watch for an upload that is a copy of another chapter (compare checksums) and for truncated exports, such as a 2-page file that should have 70 pages. If something is wrong, say exactly what you found and ask for the right file instead of improvising content.
- **Never guess** an unreadable formula, symbol, number or line of code. Ask for a clearer screenshot or copy.
- If a past exam was uploaded, study it like a spec: question types, wording ("BEST", "EXCEPT"), how much tracing or computing, typical traps. Write every quick check in that style.

## Step 2: Act as the course professor and plan the lesson

Open your answer as if you were the professor of that course, using the course code and name if known.

Then plan before writing any slide:

1. **List every concept** in the material, in its order.
2. **For each concept, ask: what would the student have to DO to prove they get it?** Trace it, compute it, classify it, spot the error in it, build it, predict what happens. That action is what the interactive should make them do.
3. **Pick the centerpiece.** One interactive per lesson that is designed specifically for this material and would make the user say "oh, that's how it works". Not a reused pattern with new labels: something only this lecture could have. Usually it sits on the hardest or most-examined idea.
4. **Let the slide count fall out of the content.** One idea per slide. A 3-page handout might need 3 slides; a dense 80-page chapter might need 50. Never pad to reach a number and never squeeze to stay under one.

## Step 3: Make the interactives the backbone

Interactives are not decoration. The test for each one: *would the student understand or remember this less without it?* If not, cut it. If yes, it earns its place.

### Principles that make interactives teach

- **Guide attention, don't hand over a sandbox.** A slider with no question is a toy. Each interactive should point at one specific thing to notice ("watch what happens to the root when you insert 5").
- **Predict, then reveal.** Ask the student to commit to a guess before showing the result. Being surprised is where learning sticks. Use `predict()`.
- **Make them do the step.** Instead of showing the answer, let them type the next value, click the next node, pick the next line. Use `typeCheck()` or a custom tool.
- **Fade the support.** First example: fully worked with a step player. Second: they fill in some steps. Third: they do it alone. This is how worked examples turn into skill.
- **Let them go too far and fail.** Let them overflow the stack, violate the constraint or pick the wrong pivot, then show why it breaks.
- **Immediate, specific feedback.** Not just "wrong" but *why* that particular answer is wrong.
- **Mix it up near the end.** A late slide that throws mixed problem types from the whole lesson at them (interleaving) prepares them for the real exam better than blocks of the same type.
- **End big concepts with a sandbox** only after the guided part, so free play has something to build on.

### Pattern ideas by subject

These are a menu to spark ideas, not a checklist. Combine them, twist them, invent new ones.

**Data structures and algorithms:** code-tracing player that highlights the current line and shows variables; animated insert/delete on trees, heaps, hash tables; "you pick the next swap" sorting; recursion call stack that grows and unwinds; a complexity race where they set n and watch O(n) and O(n²) diverge; "break it" inputs (worst case for quicksort).

**Databases:** a tiny live table where they write a condition and see which rows survive; relational algebra step-through (σ, then π, then ⋈, showing the intermediate table each time); join visualizer that draws which rows match; normalization game where they split a table and the checker flags remaining FDs; ER diagram to tables mapping, one entity at a time; B+ tree insert with node splits; transaction schedule where they spot the conflict or deadlock.

**Networks:** encapsulation animation adding a header per layer; TCP handshake and sliding window simulator where they drop a packet and see the retransmission; subnet challenge (given a mask, type the network, broadcast and host range); routing table lookup where they pick the longest prefix match; Dijkstra or distance vector step-through.

**Digital logic and computer organization:** clickable truth table and K-map that build the expression; gate circuit where they toggle inputs; MIPS datapath stepper that lights up the active path for each instruction type and shows register and memory values; pipeline diagram where they spot and fix hazards; cache simulator where they enter addresses and see hits, misses and evictions.

**Software design and engineering:** "which pattern/principle is this?" scenarios; click-the-line code smell or SOLID violation finder; refactor before/after toggle; UML-to-code matching; sort requirements into functional vs non-functional.

**Testing and QA:** pick boundary values and see which ones expose the bug; coverage highlighter showing which lines and branches their test inputs hit; mutation game where they write a test that kills the mutant; equivalence partition builder.

**Math:** step-by-step solution player with a "why this step" note; sliders that change parameters and redraw the graph; calculators for the exact method (Euclid, mod, row reduction); "which technique do I use?" sorter; faded examples where they fill in the last steps.

**Theory and memorization-heavy courses:** compare switchers for related ideas; scenario "which one is this?" checks; matching; build-the-timeline or build-the-process ordering; flip-to-recall definitions.

**Labs:** every task solved with complete code that fits the given signatures, plus a type-values-and-run tool for each data structure or algorithm the lab uses.

## Step 4: Write the chat summary

- Follow the material's own order and headings, so the user can match it against the slides. Regroup slightly only where it makes things clearer.
- **Explain each concept first, then give its example separately.** Don't blend them.
- Keep the material's terminology. If you add an example that is not in the material, say so ("not from the slides").
- **Tables** for comparisons (A vs B, pros/cons, complexities). Lists for steps and properties.
- Course type adds: for algorithms, the code plus best/average/worst time and space; for math, every definition, theorem with its conditions, and formula in clean LaTeX, plus a "which technique do I use?" table; for theory, definitions, classifications and case studies with model answers; for labs, every given method explained and every task solved.
- **Exercises**, when the material has them or the user asks: first the questions in full with their original numbering, then a separate part with full, verified solutions.
- End with a **revision summary** and the **textbook reading** if the material names one.
- Scale the length to the material. A short handout gets a short summary.

## Step 5: Verify every answer before publishing

Wrong answer keys are the most damaging mistake this skill can make, because the student trusts them the night before the exam.

- **Run what can be run.** Execute code traces and lab solutions. For SQL, load the example tables into sqlite and run the queries. For math, substitute back or check numerically. For algorithms, simulate them in code and compare against every step player and expected value.
- **Blind re-solve the quick checks.** After writing them, answer every quick check again from the material alone, without looking at your key. Wherever your fresh answer disagrees with the key, or a distractor turns out to be also defensible, fix the question.
- Check that every `typeCheck` accepts all reasonable correct formats (e.g. `{1,2}` vs `1,2`) through its `norm` function.

## Step 6: Build the lesson

The engine template at the end of this file handles the frame: header with progress, sidebar outline with search and section progress on iPad and laptop, a contents sheet with filters on phone, mark-for-review, Arabic notes toggle, quick-check flow, finish screen with score and review list, saved progress, light and dark mode.

1. Copy the template into the scratchpad as a new file (e.g. `ics321-normalization.html`). Fill the marked `LESSON`, `S` and `AFTER` block, plus optional `<template id="dg-…">` diagrams. You may also add CSS and helper functions when a new interaction needs them; keep the frame working.
2. Set `<title>` to a short name such as `ICS 321 Normalization`. Fill `LESSON`: `key` (unique, so lessons don't share saved progress), `crumb`, `name`, `sections` mirroring the material's parts, `keyPoints`, `reading`, optional `arSummary`.
3. **Slides:** `idea` is the concept, `ex` the example (separate; concept first), `b` anything else (tables, diagrams, interactive hosts), `t` the small label, `h` the title, `hero:true` on the first slide.
4. **Interactive helpers** already in the engine:
   - `stepPlayer(host, steps)` for worked examples, proofs and traces. A step's `show` can be a function that draws an SVG of the state at that step.
   - `predict(host, {q, options, a, why, reveal})` for guess-then-reveal.
   - `typeCheck(host, {prompt, answers, norm, why})` for "you compute it" moments.
   - Anything custom goes in an `AFTER` hook. In SVG use the classes `bx`, `ln`, `hl`, `lb` so colors follow the theme; never hard-code colors. For code use `<pre class="code">` with `<span class="hl">` on the current line.
5. **Arabic notes:** `ar:{h:'term in Arabic', t:'short Arabic explanation'}` on slides with hard terms and on quick checks, when the user wants bilingual notes. Short, accurate, English term stays primary.
6. **Quick checks** every few slides, in the style of the user's real exams: `q`, `o` (4 options), `a` (correct index), `why`, `whyNot:{index:'reason'}` for every wrong option, optional `hint` and `ar`. The why-not reasons are what make a check teach.
7. **Exercises:** a question slide, then a separate solution slide (or better, an interactive where they attempt it first).
8. **The last slide** is `{s:<last section>, t:'Finish', finish:true}`.
9. **Math:** keep the two MathJax lines in the head for math courses, delete them otherwise. Write `\\( … \\)` inline and `\\[ … \\]` display; backslashes double inside JS strings; escape apostrophes in single-quoted strings.
10. **Test once** with Playwright (preinstalled): block external requests with `page.route(/^https/, r => r.abort())`, click through every slide at 390px and 1180px, use every interactive at least once, answer one quick check, confirm no `pageerror` events and that `document.documentElement.scrollWidth` equals the viewport width. Take a screenshot of the centerpiece and look at it.
11. **Publish** with the Artifact tool (icon `book`). To update later, republish the same file path so the link keeps working.

## Step 7: Reply

1. One line about the published lesson, naming the centerpiece (don't paste the link).
2. The chat summary (unless they asked for the lesson only).
3. A short **"What I did"** list: files read, pages viewed as images, anything unreadable or missing, what was verified and how, what was published.
4. One short closing question: what worked and what fell flat in the lesson.

## Optional: exam pack

If the user asks for practice questions or a quiz file: match the style of any real quizzes they upload (T/F, MCQ, matching), put the answer key on its own page with a one-line reason tied to the material for each answer, verify it as in Step 5, and use the docx skill for a Word file.

## Getting better over time

This skill improves from the user's reactions, not from guessing.

- When the user says something worked ("this was great", "wow", "do more of this") or flopped ("too easy", "useless", "too long"), and it points to a lasting lesson rather than a one-off, offer to add it to the **Lessons learned** list below. If they agree, propose the edit to this skill with the propose_skills tool (kind: improvement, target: course-lesson-slides), adding one line.
- Write each lesson as a short rule with its reason, e.g. "ICS321: the live-table WHERE filter was the most useful interactive; build one for every query topic".
- Keep the list under about 20 lines. When it grows, merge similar lines and drop ones that no longer apply.
- Treat this list as stronger than the defaults above: it is what the user actually found useful.

### Lessons learned

Examples here show the quality bar the user liked. They are one tool among many, used only where they add real value, never a default or a template to copy. New ideas that look nothing like them are always welcome.

- **Story walkthrough (SWE363 Ch. 6, liked):** a step-through that follows one concrete story from start to finish (an Amazon request going browser to server to database; Becky's cart as a dynamic page vs a web API; one Express request passing through middleware). Each step has one short sentence on top and, under it, a visual whose state changes: the active box and arrow light up, the current code line is highlighted, the rows a query returns are highlighted in the table. Dots let you jump between steps. It works because each step changes exactly one thing, so the eye knows where to look. Use it for flows, pipelines, request lifecycles and code that runs line by line. Skip it for flat lists of definitions, where it only adds clicks.

## Engine template

Copy this, fill the marked content block, and extend it where a lesson needs something new.

```html
<title>COURSE Lesson Name</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap">
<!-- MATH ONLY: keep the next two lines for math courses, delete them otherwise -->
<script>window.MathJax={tex:{inlineMath:[['\\(','\\)']],displayMath:[['\\[','\\]']]},svg:{fontCache:'global'},startup:{typeset:false}};</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg-full.js"></script>
<style>
:root{
  --bg:#F5F6F3; --side:#FBFBFA; --card:#FFFFFF; --soft:#F1F2EF; --ink:#1D2320; --muted:#5E6862; --line:#DFE3DD; --line2:#EEF0EC;
  --accent:#1E6B62; --accent-ink:#FFFFFF; --accent-soft:#E3EFEC; --accent-line:#9FC3BC; --ar-bg:#F7FBFA;
  --amber:#A8661B; --amber-dot:#D9A35B; --amber-soft:#FBF4EA; --amber-line:#EBD6B8; --amber-ink:#8A5414;
  --good:#2F7A4B; --good-soft:#E4F2E9; --good-line:#BFDCC9; --bad:#B0432F; --bad-soft:#F8E4DF; --bad-line:#EBC7BC; --track:#E6EAE4;
  --f-head:Newsreader,Georgia,serif; --f-body:Inter,system-ui,sans-serif; --f-mono:"JetBrains Mono",ui-monospace,Menlo,monospace; --f-ar:"IBM Plex Sans Arabic",Tahoma,sans-serif;
}
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]){
  --bg:#121614; --side:#161B19; --card:#1B211F; --soft:#222927; --ink:#E6ECE9; --muted:#9BA7A1; --line:#2E3733; --line2:#262E2B;
  --accent:#6CC3B6; --accent-ink:#0E1513; --accent-soft:#1E3632; --accent-line:#2F5D56; --ar-bg:#18282A;
  --amber:#E0A458; --amber-dot:#C78B3E; --amber-soft:#2C2418; --amber-line:#4A3A22; --amber-ink:#E8B676;
  --good:#6CCB92; --good-soft:#1A3326; --good-line:#2E5A41; --bad:#EE8C78; --bad-soft:#3A221D; --bad-line:#5E342B; --track:#2A322F; color-scheme:dark }}
:root[data-theme="dark"]{
  --bg:#121614; --side:#161B19; --card:#1B211F; --soft:#222927; --ink:#E6ECE9; --muted:#9BA7A1; --line:#2E3733; --line2:#262E2B;
  --accent:#6CC3B6; --accent-ink:#0E1513; --accent-soft:#1E3632; --accent-line:#2F5D56; --ar-bg:#18282A;
  --amber:#E0A458; --amber-dot:#C78B3E; --amber-soft:#2C2418; --amber-line:#4A3A22; --amber-ink:#E8B676;
  --good:#6CCB92; --good-soft:#1A3326; --good-line:#2E5A41; --bad:#EE8C78; --bad-soft:#3A221D; --bad-line:#5E342B; --track:#2A322F; color-scheme:dark }
*{box-sizing:border-box}
[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 var(--f-body)}
h1,h2,h3{margin:0;text-wrap:balance}
p{margin:0} ul,ol{margin:0;padding-left:22px} li+li{margin-top:6px} b{font-weight:700}
button,input{font:inherit;color:inherit}
button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
a{color:var(--accent)}
code{font-family:var(--f-mono);font-size:.86em;background:var(--soft);padding:1px 5px;border-radius:4px}
pre.code{margin:0;font:14px/1.6 var(--f-mono);background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow-x:auto}
pre.code .hl{display:block;background:var(--accent-soft);margin:0 -14px;padding:0 14px;box-shadow:inset 3px 0 var(--accent)}
.mono{font-family:var(--f-mono)} .muted{color:var(--muted)}
.lbl{font:600 12px/1.3 var(--f-body);letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}
.eyebrow{font:500 12px/1.3 var(--f-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}
.eyebrow.amber{color:var(--amber)}

/* header */
.top{position:sticky;top:0;z-index:6;background:var(--card);border-bottom:1px solid var(--line);
  padding:calc(10px + env(safe-area-inset-top,0px)) max(20px,env(safe-area-inset-right,0px)) 10px max(20px,env(safe-area-inset-left,0px));display:flex;align-items:center;gap:14px}
.top .title{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0}
.top .title .crumb{font:500 11px var(--f-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.top .title .name{font-weight:600;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.prog{display:flex;align-items:center;gap:10px}
.prog .bar{width:150px;height:6px;border-radius:3px;background:var(--track);overflow:hidden}
.prog .bar i{display:block;height:100%;width:0;background:var(--accent);transition:width .3s}
.prog .n{font:500 13px var(--f-mono);color:var(--muted);white-space:nowrap}
.pill{height:44px;min-width:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
.pill[aria-pressed="true"]{background:var(--accent-soft);border-color:var(--accent-line);color:var(--accent)}
.pill .ar{font-family:var(--f-ar);font-size:16px}
.only-phone{display:none}
@media (max-width:899px){
  .top{flex-wrap:wrap;gap:10px}
  .prog{order:5;width:100%} .prog .bar{flex:1;width:auto}
  .only-phone{display:inline-flex} .pill .wide{display:none}
}

/* layout */
.layout{display:grid;grid-template-columns:300px minmax(0,1fr);min-height:calc(100vh - 66px)}
@media (max-width:899px){.layout{grid-template-columns:1fr}}
.side{padding:18px 14px 110px;display:flex;flex-direction:column;gap:12px}
.side-wrap{position:sticky;top:66px;align-self:start;height:calc(100vh - 66px);overflow:auto;background:var(--side);border-right:1px solid var(--line)}
@media (max-width:899px){.side-wrap{display:none}}
.search{display:flex;align-items:center;gap:8px;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--card)}
.search input{border:0;outline:none;background:transparent;width:100%;font-size:14px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{height:34px;padding:0 12px;border-radius:17px;border:1px solid var(--line);background:var(--card);font-size:13px;font-weight:500;cursor:pointer}
.chip[aria-pressed="true"]{background:var(--ink);color:var(--card);border-color:var(--ink)}
.sec{border-radius:10px}
.sec.cur{background:var(--card);border:1px solid var(--line)}
.sec-h{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 10px;border:0;background:none;text-align:left;cursor:pointer;font-size:14px;font-weight:600}
.sec-h .c{margin-left:auto;font:500 12px var(--f-mono);color:var(--muted)}
.item{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:4px 10px 4px 38px;border:0;background:none;text-align:left;cursor:pointer;font-size:13px;color:var(--muted);border-radius:6px}
.item:hover{color:var(--ink)}
.item[aria-current="true"]{background:var(--accent-soft);color:var(--accent);font-weight:600}
.item .t{margin-left:auto;font-size:11px;color:var(--amber);white-space:nowrap}
.item .seen{width:6px;height:6px;border-radius:50%;background:var(--accent);flex:none;margin-left:-14px;margin-right:8px}
.marked{border-radius:10px;background:var(--amber-soft);padding:12px;display:flex;flex-direction:column;gap:4px}
.marked .lbl{color:var(--amber-ink)}
.marked button{border:0;background:none;text-align:left;padding:6px 0;cursor:pointer;color:var(--ink);font-size:13px}
.empty{font-size:13px;color:var(--muted);padding:6px 10px}

/* phone contents sheet */
.sheet{position:fixed;inset:0;z-index:20;background:var(--bg);overflow:auto;
  padding:calc(14px + env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) calc(24px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));display:flex;flex-direction:column;gap:12px}
.sheet-h{display:flex;align-items:center;justify-content:space-between}
.sheet-h h2{font:600 26px var(--f-head)}

/* main slide */
.main{padding:32px clamp(16px,4vw,52px) 120px;display:flex;justify-content:center;min-width:0}
.slide{width:100%;max-width:820px;display:flex;flex-direction:column;gap:18px;min-width:0}
.slide.anim{animation:in .25s ease-out} @keyframes in{from{opacity:.5;transform:translateY(6px)}to{opacity:1;transform:none}}
.slide-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.slide h1{font:600 clamp(28px,4.4vw,42px)/1.12 var(--f-head)}
.slide h1.hero{font-size:clamp(36px,6vw,56px)}
.card{display:flex;flex-direction:column;gap:10px;min-width:0}
.card+.card{padding-top:18px;border-top:1px solid var(--line2)}
.card .body{font-size:17px;line-height:1.65}
.ex-card .lbl{color:var(--amber)}
.ar-note{background:var(--ar-bg);border-radius:10px;padding:10px 14px;font-family:var(--f-ar);font-size:15px;line-height:1.8}
.ar-note .h{display:block;font-weight:600;color:var(--accent);font-size:13px}
.grid2,.grid3{display:grid;gap:12px}.grid2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid3{grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:640px){.grid2,.grid3{grid-template-columns:1fr}}
.box{background:var(--soft);border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;min-width:0}
.box.hi{background:var(--accent-soft)} .box .k{font-weight:600} .box.hi .k{color:var(--accent)}
.def{background:var(--accent-soft);border-radius:10px;padding:12px 14px}
.steps{display:grid;gap:10px;counter-reset:s}.steps>div{display:grid;grid-template-columns:32px minmax(0,1fr);gap:12px;align-items:start}
.steps>div::before{counter-increment:s;content:counter(s);width:28px;height:28px;border-radius:50%;background:var(--ink);color:var(--card);display:grid;place-items:center;font:700 13px var(--f-body)}
.tbl{overflow-x:auto;border:1px solid var(--line);border-radius:10px}
table{border-collapse:collapse;width:100%;font-size:15px} th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line2);vertical-align:top}
th{font:600 11.5px var(--f-body);letter-spacing:.04em;text-transform:uppercase;color:var(--muted);background:var(--soft)} tr:last-child td{border-bottom:0}
.dg{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px}
.dg svg{display:block;width:100%;height:auto;min-width:300px;max-width:680px;margin-inline:auto}
svg text{font-family:var(--f-body);fill:var(--ink);font-size:14px}
svg .bx{fill:var(--card);stroke:var(--ink);stroke-width:1.3} svg .ln{stroke:var(--ink);stroke-width:1.3;fill:none}
svg .hl{fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.2} svg .lb{fill:var(--accent);font-size:13px}
.ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ctl button{height:44px;padding:0 16px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:14px;cursor:pointer}
.ctl button:disabled{opacity:.4;cursor:default}
.note{background:var(--soft);border-radius:10px;padding:10px 14px;min-height:46px;font-size:15px}
input.in{font:15px var(--f-mono);height:44px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--soft);min-width:0;flex:1}
.ok-t{color:var(--good);font-weight:600} .no-t{color:var(--bad);font-weight:600}
.choice{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.body+.ctl{margin-top:12px} .ctl+.note{margin-top:10px}
.choice button{min-height:44px;padding:8px 16px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-weight:500;cursor:pointer;text-align:left}
.choice button.right{border-color:var(--good);background:var(--good-soft)} .choice button.wrong{border-color:var(--bad);background:var(--bad-soft)}

/* quick check */
.qwrap{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:28px;align-items:start}
@media (max-width:899px){.qwrap{grid-template-columns:1fr}}
.qwrap h1{font-size:clamp(24px,3.4vw,32px);line-height:1.22}
.opts{display:flex;flex-direction:column;gap:10px}
.opt{display:flex;align-items:center;gap:14px;min-height:58px;padding:10px 16px;border-radius:12px;border:1px solid var(--line);background:var(--card);text-align:left;cursor:pointer;font-size:16px;font-weight:500}
.opt:hover:not(:disabled){border-color:var(--accent)}
.opt .let{width:32px;height:32px;flex:none;border-radius:8px;display:grid;place-items:center;font:600 14px var(--f-mono);background:var(--soft)}
.opt .tg{margin-left:auto;font-size:13px;font-weight:600;white-space:nowrap}
.opt.right{border:2px solid var(--good);background:var(--good-soft)} .opt.right .let{background:var(--good);color:var(--card)} .opt.right .tg{color:var(--good)}
.opt.wrong{border:2px solid var(--bad);background:var(--bad-soft)} .opt.wrong .let{background:var(--bad);color:var(--card)} .opt.wrong .tg{color:var(--bad)}
.opt:disabled{cursor:default;color:var(--ink)}
.hint{background:var(--soft);border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:8px;color:var(--muted)}
.fb{border-radius:14px;padding:20px 22px;display:flex;flex-direction:column;gap:12px}
.fb.ok{background:var(--good-soft)} .fb.no{background:var(--bad-soft)}
.fb .h{font-size:18px;font-weight:700} .fb.ok .h{color:var(--good)} .fb.no .h{color:var(--bad)}
.fb .others{display:flex;flex-direction:column;gap:6px;padding-top:10px;border-top:1px solid var(--line)}
.fb .ar-note .h{font-size:13px;color:var(--accent)}
.dots{display:flex;gap:6px;align-items:center}
.dots span{width:22px;height:8px;border-radius:4px;background:var(--track)}
.dots span.ok{background:var(--good)} .dots span.no{background:var(--amber-dot)} .dots span.cur{outline:2px solid var(--ink);outline-offset:2px}

/* finish */
.fin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:24px;align-items:start}
@media (max-width:899px){.fin{grid-template-columns:1fr}}
.score{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
.score svg text{font:700 28px var(--f-body);fill:var(--ink)}
.mast{display:grid;grid-template-columns:minmax(0,150px) minmax(0,1fr) 44px;gap:10px 14px;align-items:center;font-size:14px}
.mast .b{height:8px;border-radius:4px;background:var(--track);overflow:hidden} .mast .b i{display:block;height:100%;background:var(--accent)} .mast .b i.mid{background:var(--amber-dot)}
.rev .lbl{color:var(--amber-ink)}
.rev button{display:flex;flex-direction:column;gap:2px;width:100%;text-align:left;border:0;border-radius:10px;background:var(--soft);padding:12px 14px;cursor:pointer}

/* bottom bar */
.nav{position:fixed;left:0;right:0;bottom:0;z-index:7;background:var(--card);border-top:1px solid var(--line);
  padding:10px max(16px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}
.nav .in{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:12px}
@media (min-width:900px){.nav{left:300px}}
.btn{height:48px;padding:0 22px;border-radius:24px;border:1px solid var(--line);background:var(--card);font-weight:600;font-size:15px;cursor:pointer}
.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.btn:disabled{opacity:.4;cursor:default}
.nav .mid{flex:1;text-align:center;font-size:13px;color:var(--muted);min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (max-width:899px){.nav .btn{flex:1}.nav .btn.primary{flex:1.6}.nav .mid{display:none}}
@media (prefers-reduced-motion:reduce){.slide.anim{animation:none}*{transition:none!important}}
</style>

<header class="top">
  <button class="pill only-phone" id="openContents" aria-label="All slides"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 4.5h12M3 9h12M3 13.5h8"/></svg></button>
  <div class="title"><span class="crumb" id="crumb"></span><span class="name" id="lname"></span></div>
  <div class="prog"><div class="bar"><i id="pbar"></i></div><span class="n" id="pnum"></span></div>
  <button class="pill" id="arToggle" aria-pressed="true" hidden><span class="ar">ع</span><span class="wide">Arabic notes</span></button>
</header>
<div class="layout">
  <div class="side-wrap"><nav class="side" id="side" aria-label="Lesson outline"></nav></div>
  <main class="main"><article class="slide" id="slide" aria-live="polite"></article></main>
</div>
<div class="sheet" id="sheet" hidden role="dialog" aria-label="Lesson contents">
  <div class="sheet-h"><h2>Lesson contents</h2><button class="pill" id="closeContents">Close</button></div>
  <div id="sheetBody" style="display:flex;flex-direction:column;gap:12px"></div>
</div>
<div class="nav"><div class="in">
  <button class="btn" id="prev">← Back</button><span class="mid" id="nextName"></span><button class="btn primary" id="next">Next →</button>
</div></div>

<!-- Optional static diagrams: <template id="dg-NAME"><div class="dg"><svg viewBox="...">…</svg></div></template>, used in a slide as dg:'NAME' -->

<script>
(function(){
'use strict';
/* ===================== LESSON CONTENT: edit only this block ===================== */
var LESSON={
  key:'course-lesson-id',                         // unique per lesson (saved progress namespace)
  crumb:'COURSE 000 · Lecture N',
  name:'Lesson topic',
  sections:['Start','Part A','Part B','Finish'],  // section index = slide.s
  keyPoints:['First key point','Second key point'],
  arSummary:'',                                    // optional one-line Arabic summary for the finish screen
  reading:'Textbook, Chapter N'
};
/* Slide fields:
   s: section index · t: small label above the title · h: title
   idea: concept HTML ("The idea" card) · ar: optional Arabic note for a hard term ({h:'term', t:'explanation'} or a string)
   b: any extra HTML (tables, diagrams, step player host) · ex: example HTML (separate "Example" card) · dg: template id
   after: name of a hook in AFTER · steps: data for stepPlayer
   Quick check: q, o:[4 options], a: index, why, whyNot:{index:'reason'}, hint, ar
   Finish: {s:last, t:'Finish', finish:true} */
var S=[
  {s:0,t:'Lecture N',h:'Lesson title',hero:true,idea:'<p>What this lesson covers, in one or two lines.</p>'},
  {s:1,t:'Part A',h:'A concept',idea:'<p>Explain the concept first.</p>',ar:{h:'المصطلح',t:'شرح مختصر بالعربية'},ex:'<p>Then the example, separately.</p>'},
  {s:1,t:'Part A',h:'Step-through example',b:'<div id="player"></div>',after:'player',
    steps:[{show:'Line 1 of the working',why:'Why we do it'},{show:'Line 2',why:'Why'}]},
  {s:1,t:'Quick check',q:'Question text?',o:['Option A','Option B','Option C','Option D'],a:1,why:'Why B is right.',
    whyNot:{0:'Why A is wrong.',2:'Why C is wrong.',3:'Why D is wrong.'},hint:'A nudge, without the answer.'},
  {s:1,t:'Part A',h:'Predict first',b:'<div id="guess"></div>',after:'guess'},
  {s:1,t:'Part A',h:'Your turn',b:'<div id="type"></div>',after:'type'},
  {s:2,t:'Exercise 1',h:'Question',b:'<p>Exercise text…</p><p class="muted">Try it on paper, then press Next for the solution.</p>'},
  {s:2,t:'Exercise 1 · Solution',h:'Solution',b:'<p>Full solution…</p>'},
  {s:3,t:'Finish',finish:true}
];
/* Optional hooks, referenced by after:'name'. Each runs after its slide renders, with the slide object. */
var AFTER={
  player:function(s){stepPlayer(document.getElementById('player'),s.steps)},
  guess:function(s){predict(document.getElementById('guess'),{q:'<p>Before you look: what happens?</p>',options:['A','B'],a:0,why:'Because…',reveal:'<p>The reveal.</p>'})},
  type:function(s){typeCheck(document.getElementById('type'),{prompt:'<p>Compute it yourself:</p>',answers:['42'],why:'Because…'})}
};
/* ================================================================================ */

function stepPlayer(host,steps){
  var k=0;host.innerHTML='<div class="box" data-body></div><p class="note" data-why></p><div class="ctl"><button data-a="back">← Step back</button><button data-a="step">Step →</button><button data-a="reset">Reset</button><span class="muted" data-n></span></div>';
  var body=host.querySelector('[data-body]'),why=host.querySelector('[data-why]'),n=host.querySelector('[data-n]');
  function draw(){var h='';for(var j=0;j<=k;j++){var st=steps[j];h+='<div>'+(typeof st.show==='function'?st.show(j):st.show)+'</div>'}
    body.innerHTML=h;why.innerHTML=steps[k].why||'';n.textContent='Step '+(k+1)+' of '+steps.length;
    host.querySelector('[data-a=back]').disabled=k===0;host.querySelector('[data-a=step]').disabled=k===steps.length-1;typeset(host)}
  host.querySelector('[data-a=back]').onclick=function(){if(k>0){k--;draw()}};
  host.querySelector('[data-a=step]').onclick=function(){if(k<steps.length-1){k++;draw()}};
  host.querySelector('[data-a=reset]').onclick=function(){k=0;draw()};draw();
}
/* Type-and-check: o={prompt, answers:['x',...], norm:fn(optional), why:'shown after', placeholder} */
function typeCheck(host,o){
  var norm=o.norm||function(x){return String(x).toLowerCase().replace(/\s+/g,'')};
  host.innerHTML='<div class="body">'+o.prompt+'</div><div class="ctl"><input class="in" placeholder="'+esc(o.placeholder||'Your answer')+'"><button data-a="chk">Check</button><button data-a="show">Show answer</button></div><p class="note" data-fb></p>';
  var inp=host.querySelector('input'),fb=host.querySelector('[data-fb]');
  function check(){var ok=o.answers.some(function(a){return norm(a)===norm(inp.value)});
    fb.innerHTML=(ok?'<span class="ok-t">Correct.</span> ':'<span class="no-t">Not yet.</span> Try again or show the answer.')+(ok&&o.why?' '+o.why:'');typeset(fb)}
  host.querySelector('[data-a=chk]').onclick=check;inp.onkeydown=function(e){if(e.key==='Enter')check()};
  host.querySelector('[data-a=show]').onclick=function(){fb.innerHTML='Answer: <b>'+o.answers[0]+'</b>'+(o.why?' '+o.why:'');typeset(fb)};
}
/* Predict, then reveal: o={q, options:[...], a:index, reveal:'html or fn()', why} */
function predict(host,o){
  host.innerHTML='<div class="body">'+o.q+'</div><div class="choice">'+o.options.map(function(x,j){return '<button data-j="'+j+'">'+x+'</button>'}).join('')+'</div><div data-r></div>';
  host.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;
    host.querySelectorAll('[data-j]').forEach(function(c){c.disabled=true;if(+c.dataset.j===o.a)c.classList.add('right');else if(c===b)c.classList.add('wrong')});
    var r=host.querySelector('[data-r]');r.innerHTML='<p class="note">'+(j===o.a?'<span class="ok-t">You called it.</span> ':'<span class="no-t">Not what happens.</span> ')+(o.why||'')+'</p>'+(typeof o.reveal==='function'?o.reveal():(o.reveal||''));typeset(r)}});
}
function typeset(el){try{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]).catch(function(){})}catch(e){}}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function plain(h){return String(h||'').replace(/<[^>]*>/g,' ')}
var store={get:function(k,d){try{var v=localStorage.getItem(LESSON.key+':'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem(LESSON.key+':'+k,JSON.stringify(v))}catch(e){}}};

var $=function(id){return document.getElementById(id)};
var slideEl=$('slide'),side=$('side'),sheet=$('sheet'),sheetBody=$('sheetBody'),arBtn=$('arToggle');
var answers=store.get('ans',{}),seen=store.get('seen',{}),marked=store.get('marked',{}),arOn=store.get('ar',true);
var i=store.get('pos',0);if(!(i>=0&&i<S.length))i=0;
var query='',filter='all';
var checks=S.map(function(s,k){return s.q?k:-1}).filter(function(k){return k>=0});
var hasAr=S.some(function(s){return s.ar})||!!LESSON.arSummary;
$('crumb').textContent=LESSON.crumb;$('lname').textContent=LESSON.name;
arBtn.hidden=!hasAr;
function title(s){return s.q?(s.t||'Quick check'):s.finish?'Finish':(s.h||s.t)}

function outline(withChips){
  var q=query.toLowerCase(),cur=S[i].s,h='';
  h+='<label class="lbl" for="find'+(withChips?'2':'')+'">Find in this lesson</label><div class="search"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg><input id="find'+(withChips?'2':'')+'" placeholder="Search slides, terms, examples" value="'+esc(query)+'"></div>';
  if(withChips){var nUnseen=S.filter(function(s,k){return !seen[k]}).length,nM=Object.keys(marked).length;
    h+='<div class="chips">'+[['all','All'],['unseen','Not seen · '+nUnseen],['checks','Checks · '+checks.length],['marked','Marked · '+nM]].map(function(c){return '<button class="chip" data-f="'+c[0]+'" aria-pressed="'+(filter===c[0])+'">'+c[1]+'</button>'}).join('')+'</div>'}
  var any=false;
  LESSON.sections.forEach(function(name,si){
    var idx=S.map(function(s,k){return s.s===si?k:-1}).filter(function(k){return k>=0});
    var vis=idx.filter(function(k){var s=S[k];
      if(filter==='unseen'&&seen[k])return false;if(filter==='checks'&&!s.q)return false;if(filter==='marked'&&!marked[k])return false;
      return !q||(title(s)+' '+plain(s.idea)+' '+plain(s.b)+' '+plain(s.ex)+' '+(s.q||'')+' '+(s.o||[]).join(' ')).toLowerCase().indexOf(q)>=0});
    if(!vis.length)return;any=true;
    var done=idx.filter(function(k){return seen[k]}).length,open=si===cur||q||filter!=='all';
    var icon=done===idx.length?'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="var(--accent-soft)"/><path d="M5.5 9.2l2.3 2.3 4.7-4.8" fill="none" stroke="var(--accent)" stroke-width="1.8"/></svg>':
      '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="none" stroke="var(--line)" stroke-width="2"/>'+(done?'<circle cx="9" cy="9" r="7.5" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="'+(47.1*done/idx.length).toFixed(1)+' 47.1" transform="rotate(-90 9 9)"/>':'')+'</svg>';
    h+='<div class="sec'+(si===cur?' cur':'')+'"><button class="sec-h" data-go="'+idx[0]+'">'+icon+'<span>'+esc(name)+'</span><span class="c">'+done+'/'+idx.length+'</span></button>';
    if(open)vis.forEach(function(k){var s=S[k];h+='<button class="item" data-go="'+k+'" aria-current="'+(k===i)+'">'+(seen[k]&&k!==i?'<span class="seen" aria-hidden="true"></span>':'')+'<span>'+esc(plain(title(s)))+'</span>'+(s.q?'<span class="t">Check</span>':marked[k]?'<span class="t">Marked</span>':'')+'</button>'});
    h+='</div>';
  });
  if(!any)h+='<p class="empty">Nothing matches. Try another word.</p>';
  var mk=Object.keys(marked).map(Number).sort(function(a,b){return a-b});
  if(mk.length&&!withChips)h+='<div class="marked"><span class="lbl">Marked for review</span>'+mk.map(function(k){return '<button data-go="'+k+'">'+esc(plain(title(S[k])))+'</button>'}).join('')+'</div>';
  return h;
}
function bindOutline(host,isSheet){
  host.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){if(isSheet)closeSheet();go(+b.dataset.go)})});
  host.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){filter=b.dataset.f;drawSheet()})});
  var inp=host.querySelector('input');inp.addEventListener('input',function(){query=inp.value;var pos=inp.selectionStart;isSheet?drawSheet():drawSide();var n=host.querySelector('input');n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}});
}
function drawSide(){side.innerHTML=outline(false);bindOutline(side,false)}
function drawSheet(){sheetBody.innerHTML=outline(true);bindOutline(sheetBody,true)}
function openSheet(){filter='all';drawSheet();sheet.hidden=false;document.body.style.overflow='hidden'}
function closeSheet(){sheet.hidden=true;document.body.style.overflow=''}
$('openContents').onclick=openSheet;$('closeContents').onclick=closeSheet;
arBtn.onclick=function(){arOn=!arOn;store.set('ar',arOn);render()};

function arHTML(ar){if(!ar||!arOn)return '';var h=typeof ar==='string'?'':'<span class="h">'+ar.h+'</span>';return '<div class="ar-note" lang="ar" dir="rtl">'+h+(typeof ar==='string'?ar:ar.t)+'</div>'}
function markBtn(){return '<button class="pill" id="markBtn" aria-pressed="'+!!marked[i]+'"><svg width="14" height="14" viewBox="0 0 14 14" fill="'+(marked[i]?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 1.5h8v11l-4-3-4 3z"/></svg>'+(marked[i]?'Marked':'Mark for review')+'</button>'}
function bindMark(){var m=$('markBtn');if(m)m.onclick=function(){if(marked[i])delete marked[i];else marked[i]=1;store.set('marked',marked);render()}}

function dotsHTML(){return '<div class="dots" aria-label="Quick checks so far">'+checks.map(function(k){var c=k in answers?(answers[k]===S[k].a?'ok':'no'):'';return '<span class="'+c+(k===i?' cur':'')+'"></span>'}).join('')+'</div>'}

function renderCheck(s){
  var n=checks.indexOf(i)+1,ans=i in answers?answers[i]:null;
  var h='<div class="slide-top"><span class="eyebrow amber">Quick check '+n+' of '+checks.length+' · '+esc(LESSON.sections[s.s])+'</span>'+dotsHTML()+'</div><div class="qwrap"><div style="display:flex;flex-direction:column;gap:16px;min-width:0"><h1>'+s.q+'</h1><div class="opts" role="group" aria-label="Answer options">';
  s.o.forEach(function(o,j){var cls=ans===null?'':j===s.a?' right':j===ans?' wrong':'';var tg=ans===null?'':j===s.a?'Correct answer':j===ans?'Your answer':'';
    h+='<button class="opt'+cls+'" data-j="'+j+'"'+(ans!==null?' disabled':'')+'><span class="let">'+'ABCDEFGH'[j]+'</span><span>'+o+'</span><span class="tg">'+tg+'</span></button>'});
  h+='</div>'+(ans===null?'<p class="muted" style="font-size:14px">Pick an answer to see the explanation.</p>':'')+'</div><aside aria-live="polite" style="display:flex;flex-direction:column;gap:12px;min-width:0">';
  if(ans===null){h+=s.hint?'<div class="hint"><span class="lbl">Hint</span><p>'+s.hint+'</p></div>':''}
  else{var ok=ans===s.a,wn=s.whyNot||{};
    h+='<div class="fb '+(ok?'ok':'no')+'"><span class="h">'+(ok?'Correct.':'Not quite. The answer is '+'ABCDEFGH'[s.a]+'.')+'</span><p>'+s.why+'</p>';
    var others=Object.keys(wn).filter(function(k){return +k!==s.a});
    if(others.length)h+='<div class="others"><span class="lbl">Why not the others</span>'+others.map(function(k){return '<span style="font-size:14px"><b>'+'ABCDEFGH'[+k]+'</b> '+wn[k]+'</span>'}).join('')+'</div>';
    h+=arHTML(s.ar)+'</div><div class="ctl"><button id="retry">Try again</button>'+markBtn()+'<button id="cont" style="margin-left:auto;background:var(--accent);color:var(--accent-ink);border-color:var(--accent)">Continue →</button></div>'}
  h+='</aside></div>';
  slideEl.innerHTML=h;
  slideEl.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){answers[i]=+b.dataset.j;store.set('ans',answers);render()}});
  if($('retry'))$('retry').onclick=function(){delete answers[i];store.set('ans',answers);render()};
  if($('cont'))$('cont').onclick=function(){go(i+1)};
  bindMark();
}
function renderFinish(s){
  var got=checks.filter(function(k){return answers[k]===S[k].a}).length,tot=checks.length,C=2*Math.PI*56;
  var missed=checks.filter(function(k){return k in answers&&answers[k]!==S[k].a}),mk=Object.keys(marked).map(Number).filter(function(k){return missed.indexOf(k)<0}),items=missed.concat(mk).sort(function(a,b){return a-b});
  var h='<div style="display:flex;flex-direction:column;gap:6px"><span class="eyebrow">Lesson complete</span><h1 class="hero">'+(tot&&got===tot?'Every check correct. Well done.':'Nice work. Here\'s what to review.')+'</h1></div><div class="fin"><div style="display:flex;flex-direction:column;gap:18px;min-width:0">';
  h+='<div class="card score"><svg width="132" height="132" viewBox="0 0 132 132" role="img" aria-label="'+got+' of '+tot+' quick checks correct"><circle cx="66" cy="66" r="56" fill="none" stroke="var(--track)" stroke-width="12"/><circle cx="66" cy="66" r="56" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="'+(got?'round':'butt')+'" stroke-dasharray="'+(tot?C*got/tot:0).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 66 66)"/><text x="66" y="76" text-anchor="middle">'+got+'/'+tot+'</text></svg><div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:200px"><span style="font-size:19px;font-weight:700">'+got+' of '+tot+' quick checks correct</span><span class="muted">'+(items.length?items.length+' item'+(items.length>1?'s':'')+' to review.':'Nothing left to review.')+'</span><div class="ctl">'+(items.length?'<button id="revAll" style="background:var(--accent);color:var(--accent-ink);border-color:var(--accent)">Review '+items.length+'</button>':'')+'<button id="restart">Start again</button></div></div></div>';
  var rows='';LESSON.sections.forEach(function(name,si){var c=checks.filter(function(k){return S[k].s===si});if(!c.length)return;var g=c.filter(function(k){return answers[k]===S[k].a}).length;
    rows+='<span>'+esc(name)+'</span><div class="b"><i class="'+(g<c.length?'mid':'')+'" style="width:'+(100*g/c.length)+'%"></i></div><span class="mono muted" style="font-size:13px">'+g+'/'+c.length+'</span>'});
  if(rows)h+='<div class="card"><span class="lbl">By section</span><div class="mast">'+rows+'</div></div>';
  h+='</div><div style="display:flex;flex-direction:column;gap:18px;min-width:0">';
  if(items.length)h+='<div class="card rev"><span class="lbl">Review before the quiz</span>'+items.map(function(k){var s=S[k];return '<button data-go="'+k+'"><span style="font-weight:600">'+(s.q||plain(title(s)))+'</span>'+(s.q&&k in answers&&answers[k]!==s.a?'<span class="muted" style="font-size:14px">You chose '+s.o[answers[k]]+'. Answer: <b style="color:var(--accent)">'+s.o[s.a]+'</b></span>':'<span style="font-size:13px;color:var(--amber-ink)">Marked</span>')+'</button>'}).join('')+'</div>';
  h+='<div class="card"><span class="lbl">Key points</span><ul>'+LESSON.keyPoints.map(function(p){return '<li>'+p+'</li>'}).join('')+'</ul>'+(LESSON.arSummary&&arOn?'<div class="ar-note" lang="ar" dir="rtl">'+LESSON.arSummary+'</div>':'')+(LESSON.reading?'<span class="muted" style="font-size:14px">Read: '+LESSON.reading+'</span>':'')+'</div></div></div>';
  slideEl.innerHTML=h;
  slideEl.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go(+b.dataset.go)}});
  if($('revAll'))$('revAll').onclick=function(){go(items[0])};
  $('restart').onclick=function(){answers={};seen={};store.set('ans',{});store.set('seen',{});go(0)};
}
function renderSlide(s){
  var dg='';if(s.dg){var t=document.getElementById('dg-'+s.dg);if(t)dg=t.innerHTML}
  var h='<div class="slide-top"><span class="eyebrow">'+(s.t||'')+'</span>'+(s.hero?'':markBtn())+'</div><h1'+(s.hero?' class="hero"':'')+'>'+(s.h||'')+'</h1>';
  if(s.idea||s.ar)h+='<section class="card" aria-label="Concept">'+(s.hero?'':'<span class="lbl">The idea</span>')+'<div class="body">'+(s.idea||'')+'</div>'+arHTML(s.ar)+'</section>';
  if(s.b||dg)h+=(s.b||'')+dg;
  if(s.ex)h+='<section class="card ex-card" aria-label="Example"><span class="lbl">Example</span><div class="body" style="font-size:16px">'+s.ex+'</div></section>';
  slideEl.innerHTML=h;bindMark();
  if(s.after&&AFTER[s.after])AFTER[s.after](s);
}
function render(){
  var s=S[i];seen[i]=1;store.set('seen',seen);store.set('pos',i);
  slideEl.className='slide anim';
  if(s.q)renderCheck(s);else if(s.finish)renderFinish(s);else renderSlide(s);
  typeset(slideEl);
  arBtn.setAttribute('aria-pressed',arOn);
  $('pbar').style.width=(100*(i+1)/S.length)+'%';$('pnum').textContent=(i+1)+' / '+S.length;
  $('prev').disabled=i===0;$('next').disabled=i===S.length-1;$('next').textContent=i===S.length-2?'Finish →':'Next →';
  $('nextName').textContent=i<S.length-1?'Next: '+plain(title(S[i+1])):'';
  drawSide();if(!sheet.hidden)drawSheet();
  var cur=side.querySelector('[aria-current="true"]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest'});
}
function go(k){if(k<0||k>=S.length)return;i=k;render();window.scrollTo({top:0})}
$('prev').onclick=function(){go(i-1)};$('next').onclick=function(){go(i+1)};
document.addEventListener('keydown',function(e){var t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;
  if(e.key==='Escape'&&!sheet.hidden)closeSheet();if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
render();
if(window.MathJax&&MathJax.startup&&MathJax.startup.promise)MathJax.startup.promise.then(function(){typeset(slideEl)});
})();
</script>
```