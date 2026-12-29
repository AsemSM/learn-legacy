# ICS 343 lesson decks: handover to a new Claude account

Written 2026-12-11 by the Claude account that built this, for a new Claude account that has no context. Read this whole file before doing anything. It tells you who you're working for, what exists, where everything is, how to build and test it, what's unfinished, and how to recover anything this folder couldn't carry.

---

## 0. Read these first, in this order
1. This file.
2. `03-memory/MEMORY.md`: who Asim is, how he wants you to behave, and every decision he made about these decks. **His decisions there are binding.**
3. `02-skills/course-lesson-slides/SKILL.md`: the skill these decks were built with.
4. `02-skills/asim-learning-mode/SKILL.md`: how he learns.
5. `04-source/ch3/BRIEF.md`: the brief given to the agents that wrote Chapter 3. It's the best compact spec of the lesson format and teaching voice.
6. `04-source/design/ux/PROPOSAL.md`: the latest UX restructure, and why.

Ask Asim to add the three `.skill` files in `02-skills/` as skills on the new account, if the account allows it.

---

## 1. Who you're working for (short version; details in MEMORY.md)
Asim, a KFUPM software engineering student, taking ICS 343 (Fundamentals of Computer Networks) with Forouzan's 6th edition. **He has an upcoming quiz on Chapter 4 (LANs) and Chapter 6 (Connecting Devices and VLANs)**, and he's learning these chapters **from scratch** from interactive lesson decks we built. Chapter 3 (the data-link layer) is their prerequisite, so it was built too.

How to work with him, in a few lines:
- Be direct, honest and critical. No yes-man answers. Never present a guess as fact.
- No em dashes and no AI-sounding prose anywhere: chat, lessons or code comments.
- Act like a manager: decide, explain briefly, act. Ask only when a decision is genuinely his.
- He gives feedback in quick, informal English with typos. Read for intent.
- He often uploads files mid-task and adds requests while you work. Fold them in.
- **Design work goes to a dedicated UI/UX agent** (a subagent briefed as a senior product designer who must research real references), never your default taste.
- Never remove a design touch he approved without asking him (the list is in MEMORY.md).
- When you judge feedback, weigh more than one factor. A valid complaint isn't automatically a reason to delete the thing it's about. Look for the fix that keeps the value.

---

## 2. What exists right now

### Three published lesson decks (owned by the OLD account)
| Deck | Live link (old account) | Built file here |
|---|---|---|
| Ch4 LANs (56 slides incl. book-question slides, 12 book questions) | https://claude.ai/artifact/HWAJuGv8WPCNFfnknFgufF | `05-built-decks/ics343-ch4-lans.html` |
| Ch6 Devices and VLANs (50 slides, 17 book questions) | https://claude.ai/artifact/Q1UC41Gb4N9BRRBb2MEUC2 | `05-built-decks/ics343-ch6-devices-vlans.html` |
| Ch3 Data-Link Layer (225 slides, 46 book questions) | https://claude.ai/artifact/USi9hLiBizZ1EcgRL1paMH | `05-built-decks/ics343-ch3-datalink.html` |

**Important:** those links belong to the old account. The new account can't republish to them. To continue, publish the built files as **new** artifacts from the new account. Use the hand-built HTML artifact route, declare the `sample` capability so the in-page AI tutor works, and use icon "book". Then tell Asim the new links and that the old ones are frozen.

Every deck is a single self-contained HTML file. It works offline except for the AI tutor, which needs the Claude artifact runtime (`claude.use('sample')`).

### What a deck contains (engine features)
- **Learn | Practice switch** in the top bar (newest restructure):
  - **Learn** is the slides.
  - **Practice** is the book's practice questions, grouped by section, with:
    - one primary "Next question" button
    - filters: All, Not tried, To review, Marked, Key, plus a type select
    - a result meter
  - Key questions also appear as a "Practice from the book" slide at the end of their section. The rail shows a Practice row per section.
- **Slides**: concept (`idea`), separate example (`ex`), a Remember line (`key`), interactives (step players, predict-then-reveal, type-and-check with targeted hints, custom simulators, drills that generate fresh problems), and quick checks with "why not" for every wrong option plus a hint.
- **Rail and outline**: collapsible to a progress rail (button top-left or the `\` key). It has section progress rings and check dots. Search understands descriptions, with a synonym map, ranking, and an AI "Find by meaning" button.
- **Navigation**: segmented progress bar, swipe, arrow and number keys, resume toast.
- **AI tutor** (shared `tutor2.js`):
  - **Modes**: this slide / whole chapter / one book question, plus saved Notes.
  - **Tools**: the chapter calculator (Ch4 `lancalc`, Ch6 `netcalc`, Ch3 `dlcalc`), `lesson` (search, open slide, outline) and `student` (progress, notes, book questions with the private answer key).
  - **Reply language** the page renders: steps, calc blocks, tables, one-tap quiz blocks, follow-up chips, save-to-notes, open-slide and open-book-question buttons, verdicts, and visuals (frame fields, bits, sequence diagram, network, animated network with switch tables).
  - It also offers "Ask the tutor why" after a quick-check answer, and "Ask the tutor" on each book question.
- **Book questions** (shared `qbank.js`):
  - **Kinds**: mcq, tf, multi, fill (select, number or text parts), type, order, written (graded by the AI against a hidden model answer and key points, with a self-mark fallback), and ports (build a spanning tree by blocking ports).
  - Each question is labelled original or converted and shows the book's original wording.

### Answer-key verification status
- **Ch4 and Ch6 (29 questions)**: blind-verified by a separate agent against the PDFs and the official solutions. All correct. Two errors in the official solutions are flagged on the questions themselves:
  - P4-5's total is 5.39 Mbps, not 2.89 (an arithmetic slip).
  - The P6-3 figure doesn't update the switch table to port 2.
- **Ch3**: no official solutions exist, so the module agents solved every answer with code.
  - Modules 1, 3 and 5 finished and self-verified (drill generators and calculator ops cross-checked against independent implementations).
  - **Modules 2 (error detection and correction) and 4 (random access) were stopped before their final report.** Their files build and pass the click-through test, but their answer keys have NOT been independently checked. **This is your first job** (section 5).

### Known errors in Asim's slides (each already flagged on the slide in one muted line)
- Ch3 M1, slide 21: the figure labels the receiver "Producer". The book says consumer.
- Ch3 M3: the PPP phase diagram has no arrow for a failed login, but activity C2's solution uses one. It's drawn dotted.
- Ch3 M5, slide 20: a CDMA code typo for C2. The figure's own maths uses the correct [+1 −1 +1 −1].
- Ch3 M5, slide 23: calls channelization "controlled access".
- Ch4 slides have no Bluetooth, 802.11 or 10G implementations, so those book questions were left out.

---

## 3. Folder map
```
01-course-files/
  project-files/        the claude.ai project's files: syllabus, Ch1, Ch7 part 1, Ch9 (services, UDP), Ch10 decks, and the zip of ALL book questions
  chapter-slides/       slides Asim uploaded in chat: Ch3 modules 1-5, Ch4 LANs, Ch6 Devices & VLANs
  book-questions/       Forouzan Ch3/Ch4/Ch6 practice sets (markdown) + figures
  solutions/            official solutions for Ch4 and Ch6 (odd numbers only), .docx + text
  ICS_343_practice.html his older practice app (its AI tutor was the inspiration; its look was NOT wanted)
02-skills/              course-lesson-slides, asim-learning-mode, scrimba-prompt-builder (folders + .skill zips)
03-memory/MEMORY.md     everything the old account's memory knew that matters here
04-source/
  ch4/ ch6/             per deck: <deck>.tpl.html (engine + chapter config), content.js, widgets*.js, questions.js
  ch3/                  head.js + parts/m0..m5.js + tail.js (assembled into content.js), ch3.tpl.html, build3.sh, BRIEF.md
  design/               lesson.css (shared styles), fonts.html, qbank.js, tutor2.js, merge.py, build.py, r5tools/build.sh, ux/ (PROPOSAL.md + audit tools), screenshots/
  tests/                Playwright tests (test_ch3/4/6.py, test_qb.py, test_tutor2.py)
05-built-decks/         the three finished single-file decks, as published
```
Not included: the project doc "ch9 part 3" (an 81-page TCP slide conversion), most screenshots, and design snapshots. See section 7 to fetch anything missing.

---

## 4. How to build and test
The scripts use absolute paths under `/home/claude/`. The easiest route is to recreate that layout in your workspace:
```bash
mkdir -p /home/claude && cd /home/claude
cp -r <this folder>/04-source/ch3 <this folder>/04-source/ch4 <this folder>/04-source/ch6 <this folder>/04-source/design .
cp <this folder>/04-source/tests/*.py .
pip install playwright --break-system-packages && python3 -m playwright install chromium   # if not present
```
If you can't use `/home/claude`, search and replace that path in `design/merge.py`, `design/r5tools/build.sh`, `ch3/build3.sh` and the tests.

How a deck is built:
- `design/merge.py <template> <deckdir> <out>` inserts the deck's `content.js`, `widgets.js`, `widgets2.js`, `widgets3.js` (if present), and then `questions.js` + `design/qbank.js` (if `questions.js` exists), into the template's content region. It also replaces `/*@@TUTOR2@@*/` with `design/tutor2.js`.
- `design/build.py <in> <out>` injects `lesson.css` and fonts.
- Ch4 + Ch6: `bash design/r5tools/build.sh`. Ch3: `bash ch3/build3.sh` for the full deck, or `bash ch3/build3.sh N` for a test deck of module N only, written to `/tmp/ch3-mN.html`.
- Ch3's `content.js` is generated from `head.js` + `parts/m0..m5.js` + `tail.js`. Edit the parts, never content.js.

Tests (each must print `ERRORS []`):
- `python3 test_ch4.py`, `python3 test_ch6.py`, and `python3 test_ch3.py [path]`: click every slide at 390 and 1180 px, use interactives, and check there are no page errors and no horizontal overflow.
- `python3 test_qb.py`: answers every Ch4/Ch6 book question correctly through the UI, at both sizes. It must print `NOT OK {}`.
- `python3 test_tutor2.py`: injects a mock AI that returns every reply feature and checks the tools, modes and rendering.

Engine code is **duplicated** in the three templates (`ch4.tpl.html`, `ch6.tpl.html`, `ch3.tpl.html`). Any engine change must go into all three: `design/ux/tools/patch_engine.py` shows how the last restructure did it. Only the chapter config block differs (TUTOR_SYS, WIDGET_NOTE, CALC). Shared pieces live in `design/` and are injected at build.

Conventions:
- The script is strict mode inside an IIFE. Functions called from AFTER hooks in another file must be top-level in the merged script. Ch3 module names are prefixed `m1_` to `m5_`.
- SVG uses the theme classes `bx`, `ln`, `hl`, `lb`. Never hard-code colours; use the CSS variables.
- Step players that should show only the current step get the class `only-last` on the host. That rule is now in `lesson.css`.

---

## 5. What to do next (in priority order)

1. **Blind-verify the Ch3 answer keys**, especially modules 2 and 4.
   - Spawn a separate agent that solves every quick check, typeCheck answer, drill sample, `DL.*` calculator op and QB item in `parts/m2.js` and `parts/m4.js` (and spot-check m1, m3, m5). It should work from the slides in `01-course-files/chapter-slides/` and the book questions, before it reads the keys.
   - It reports a table of OK/FIX items, and you apply the fixes.
   - Also confirm that the m2 and m4 widgets work when used, not just that they render.
   - Then rebuild, run the tests and republish.
2. **Republish all three decks from the new account** (section 2), with the `sample` capability declared, and give Asim the links.
3. **Get Asim's reaction to the Learn | Practice restructure.**
   - His last complaint was too much on screen and questions feeling like a side feature. The design agent reported the control counts didn't drop; the gain was hierarchy.
   - Next candidate cuts from its report: the always-open rail search and the per-section check dots.
   - Known weak spots:
     - tapping a slide row in the rail while in Practice jumps back to Learn
     - tutor diagrams have fixed heights with empty space
     - the icon-only tutor and bookmark are less discoverable
     - iPad portrait (820 px) hasn't been checked
   - Use a UI/UX agent for any change, and give it the approved-touches list.
4. **A Ch3 mixed-review check**: `tail.js` holds six interleaved review checks plus the Finish slide. Optionally add more.
5. **The combined deck** (Asim's idea): one big deck with Ch3, Ch4 and Ch6 as chapter groups in the rail.
   - Plan agreed in chat:
     - add a chapter level to the outline
     - one Practice page with a chapter filter, plus mixed practice across chapters
     - one tutor that knows the current chapter, with the three calculators merged into one `calc` tool because the tutor gets about 4 tools at most
     - migrate localStorage progress from the old deck keys (`ics343-ch4-lans-v1`, `ics343-ch6-devices-vlans-v1`, `ics343-ch3-datalink-v1`, each with suffixes `:seen`, `:ans`, `:qb`, `:tutor2`, etc.)
   - Do this only after items 1 to 3. Ask him whether "all chapters" means only 3, 4 and 6 (assumed) or also 1, 7, 9 and 10. Those have no decks yet; their slides are in `01-course-files/project-files/`.
6. **Fold the lessons learned back into the `course-lesson-slides` skill.** Use the propose-skills route, or send him an updated `.skill`. What to add:
   - optional questions file → bank + section practice, with conversion rules
   - the tutor v2 architecture
   - the Learn | Practice structure
   - a UI/UX agent for design
   - blind answer verification
   - "learning from scratch" depth
   - per-module agents for big chapters, with a shared brief and per-module test builds
   - check the user's slides for errors and flag them in one muted line

---

## 6. Hard-won lessons (don't repeat these mistakes)
- **Colours he rejected**:
  - forest green
  - warm off-white
  - Georgia monochrome
  - the "hand-drawn" theme taken too far (the highlighter should be one accent in 30+, not the core feature)
  - glossy enamel gradients ("default AI slop")
  - plain purple ("feminine")
  - generic blue
  - matte dead colours

  Accepted: graphite + steel ink, frosted glass bars, solid rough marker highlighter.
- A reviewer agent once made the glass bottom bar solid to fix a minor complaint. Asim noticed and was unhappy. Never let a reviewer delete an approved touch.
- Don't shorten teaching. He said explicitly that these are for learning from scratch.
- Agents hit the 5-hour usage limit several times. Their work is saved; resume them after the reset instead of starting over.
- Verify every answer key with code and with a blind second agent. The official solutions themselves had errors.
- On phone, wide SVGs either get a portrait variant or scroll sideways with the swipe cue. Test at 390 px.
- Headless Chromium doesn't render `backdrop-filter` at device scale 2, so take glass screenshots at scale 1.
- The tutor's `sample` call: pass `tools` only when `limits().tools` exists, slice to `maxCount`, and fall back on `tools_unavailable`. Hints use `modelTier:'quick'`.

---

## 7. Getting anything this folder couldn't carry (computer use on Asim's laptop)
The old account stays signed in on Asim's laptop (ASUS Vivobook), in **Chrome** at claude.ai. The new account runs in the **Claude desktop app** on that same laptop, and can use **computer use** to drive Chrome and read the old account's pages. Use it for:
- this whole conversation (in the old account's project "ICS343 - Computer Networks", the chat about the Ch4/Ch6/Ch3 lesson decks), to read any exchange in full
- the project doc "ch9 part 3" and project files, the project instructions, and the old account's memory (Settings)
- the three live artifacts, to compare behaviour or copy anything missing

Rules for that:
- Only read. Don't send messages, change settings or publish anything in the old account unless Asim says so.
- Don't type passwords. If a page asks for a sign-in, stop and ask Asim.
- Prefer downloading or copying text into the new workspace over retyping.

### Prompt Asim can paste into the new account
> I'm Asim. Read `HANDOVER.md` in my Desktop/University/ICS343-Claude-Handover folder completely, then `03-memory/MEMORY.md`, then the skills in `02-skills/`. That folder is everything from my old Claude account, which built my ICS 343 lesson decks (Chapters 3, 4 and 6). You're continuing that work. If anything you need isn't in the folder, use computer use on this laptop: open Chrome, where my old Claude account is signed in at claude.ai, and read what you need from the project "ICS343 - Computer Networks" (the chat about the lesson decks, its files, and its artifacts). Only read there; don't change or send anything in the old account. When you've read everything, tell me in a few lines what state things are in, then start with step 1 of "What to do next" (blind-verify the Chapter 3 answer keys).

---

## 8. Things that are uncertain
- The real AI tutor's reply quality hasn't been tested with the real model; it was only tested with a mock. The first real use will show whether the reply-language prompt (FMT in `tutor2.js`) needs tuning.
- Whether the new account's plan allows artifacts with the `sample` capability, and how many tools `sample` accepts there.
- Ch3 modules 2 and 4, as above.
- The quiz date isn't recorded. Ask Asim, and check his Todoist if it's connected (the project instructions ask for that).
