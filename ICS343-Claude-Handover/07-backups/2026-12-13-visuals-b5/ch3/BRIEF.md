> History. For figures, the binding style is now `04-source/design/visuals/VISUAL-LANGUAGE.md` (complete first, two controls at most, sandboxes to Practice). Where this file says every concept needs a control, follow VISUAL-LANGUAGE.md instead.

> Superseded: use docs/BRIEF-NEW-CHAPTER.md. The build_all.py and .tpl.html route named below was retired on 2026-12-13 (07-backups/2026-12-13-legacy-build/); build with `python -P tools/build.py ics343` (or `--only <ch>`).

# Ch3 module brief (shared by all module agents)

You are writing ONE module (section) of an interactive lesson for ICS 343 (Fundamentals of Computer Networks, KFUPM), Chapter 3: The Data-Link Layer. Textbook: Forouzan, Data Communications and Networking with TCP/IP Protocol Suite, 6th ed. The student (Asim, SWE) is **learning this from scratch from these slides**, partly as groundwork for Chapter 4 (Ethernet LANs: CSMA/CD, min frame length, CRC-32) and Chapter 6 (switches). It is NOT a quick revision tool: never shorten an explanation so much that a step goes missing. Give each concept the space it deserves, be clear rather than long.

## Two finished decks to learn the voice and format from (read them first)
- /home/claude/ch4/content.js and /home/claude/ch6/content.js (slides), their widgets*.js (interactives), /home/claude/ch4/questions.js and /home/claude/ch6/questions.js (book questions).
- The engine is in /home/claude/ch6/ch6.tpl.html (functions stepPlayer, predict, typeCheck with `hints:[{match,msg}]`, plain, esc, store, title). Read how slides render (renderSlide, renderCheck).

## Teaching rules (the student's own rules, follow them)
- Concept first. Purpose before mechanism: what problem does this solve, then how. Real-world analogy before formalism. A concrete example with real values (actual bits, bytes, microseconds) before the abstract rule.
- `idea` is the concept, `ex` is the example, kept separate. `key` is the "Remember" line: one or two plain sentences that name the concrete items (say "framing, flow control and error control", never "the jobs"). Test: can he picture it and say it back? Highlight (`<mark>`) at most ONE phrase per slide body: the single fact to memorise. Bold key terms.
- Plain human language, short sentences, talk to the student as "you". No filler, no praise, no em dashes anywhere (use commas, periods or a new sentence; no colon shorthand). Not salesman-y, not AI-sounding.
- Cover EVERY concept in your module's slides, in the slides' order. Nothing skipped or merged away. If a slide is an image (diagram, table), render it (`pdftoppm -r 60 -png -f N -l N`) and look at it. Never guess a value, formula or bit pattern you can't read; note it in your report instead.
- If the slides and the book disagree, follow the slides and say so on the slide in one muted line.

## Interactives are the backbone
Every concept should make the student DO something: trace, compute, predict, build, spot the error. Use:
- `stepPlayer` step-throughs for procedures (stuffing, CRC long division, Hamming, a collision timeline). For diagram steppers add the class `only-last` to the host so only the current step shows (see ch6 AFTER.stpsteps).
- `predict(host,{q,options,a,why,reveal})` before surprising results.
- `typeCheck(host,{prompt,answers,norm,why,hints})` for "you compute it" moments, with hints for the common wrong answers.
- Custom widgets (simulators, builders) and a **drill** with freshly generated problems for each computational skill (see /home/claude/ch4/widgets3.js for the drill pattern). Assign drills/widgets you call from AFTER to plain functions; inside the strict-mode IIFE a function declaration is fine to call from AFTER in the same file.
- One **centerpiece** per module: an interactive built specifically for this material that would make the student say "oh, that's how it works".
- SVG: use classes `bx`, `ln`, `hl`, `lb`, text inherits the theme. Never hard-code colours; use CSS variables (var(--accent), var(--good), var(--bad), var(--amber), var(--muted), var(--soft), var(--ink), var(--card), var(--line)) in inline styles if needed. Keep SVG labels readable at 390 px (viewBox width about 560 to 680, font 13 to 15). Respect `MOTION` (prefers-reduced-motion) if you animate: define `var mN_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)`.
- Existing CSS classes you can use: .box .box.hi .def .grid2 .grid3 .steps .tbl table.plain .dg .ctl .note .choice .in (input/select) .ok-t .no-t .muted .lbl .chips .chip pre.code mark. Do NOT edit any CSS file (another agent owns it).
- Quick checks: one every 3 to 5 slides, `t:'Check · <topic>'`, 4 options, `a`, `why`, `whyNot` for EVERY wrong option, and a `hint`. Write them like KFUPM exam MCQs (traps: off-by-one, swapped conventions, true-but-irrelevant). Every key must be verified.

## Your output: exactly one file, /home/claude/ch3/parts/mN.js (N = your module number)
It is concatenated after a shared head that already declares: `LESSON` (sections index: 0 Start, 1 Basics and framing, 2 Error detection and correction, 3 HDLC and PPP, 4 Random access, 5 Controlled access and channelization, 6 Mixed review), `S=[]`, `AFTER={}`, `WN3={}`, `DL={}`, `CH3_SCOPE=''`, `QB=[]`. The file must contain, in this order:
1. `S.push( {s:N,...}, {s:N,...}, ... );` all your slides with `s:N`. First slide of the module is a section opener (what this module is for and how it connects to the rest of the chapter and to Ch4).
2. Your widget/drill functions. **Prefix every top-level name with `mN_`** (functions and vars) so modules never collide.
3. `Object.assign(AFTER,{ mN_hook:function(s){...}, ... });` hook names also prefixed `mN_`.
4. `Object.assign(WN3,{ mN_hook:'one sentence telling the AI tutor what the interactive on that slide does and its correct answers', ... });` for every hook.
5. Exact calculators for the AI tutor, for every computation in your module: `DL.opname=function(a){...return {…}}; DL.opname.doc='{args} -> what it returns';` (op names without prefix but unique to your topic, e.g. bitstuff, crc, aloha). Validate inputs and throw Error with a clear message.
6. `CH3_SCOPE+='Module N covers ...; ';` one or two sentences listing every topic your slides cover.
7. `LESSON.keyPoints.push('...','...');` two or three key points (short, may use <mark>).
8. `QB.push({...},...)` the book practice questions assigned to you, using EXACTLY the item format of /home/claude/ch4/questions.js and /home/claude/ch6/questions.js (fields id, sec:N, imp, kind, form, src:'ours', orig, prompt, o/a/whyNot, st, multi a:[..], parts (sel/a, num/tol (relative), ans, ph), answers/norm ('hex','bin','num','text')/num/tol, items (order), model/points (written), why, alt, note, flag). The book's questions are in /home/claude/qzip/x/Chapter-03-data-link-layer.md (figures in /home/claude/qzip/x/figures/, table-3.3.png, table-3.4.png). There is NO solutions file for Chapter 3, so every answer is yours: solve each with code, double-check, and set src:'ours'. Keep MCQ/TF items in their original form; turn written ones into a good mix: some stay written (graded by the tutor against `model` and `points`), others become MCQ with tricky but unambiguous distractors, complete the sentence, match, order, or compute. Label each `form` ('Original: …' or 'Converted: …') and give converted ones `orig` with the book's exact wording. Mark the most exam-relevant ones `imp:1` (they also appear on a "Practice from the book" slide after your section). If a book question is beyond your slides, still include it only if the slides give enough to answer it, otherwise skip it and say why in your report. Note: QB items render through /home/claude/design/qbank.js; read it to see how each kind behaves.

## Test before you report
- Build your module alone: `bash /home/claude/ch3/build3.sh N` (writes /tmp/ch3-mN.html), then `python3 /home/claude/test_ch3.py /tmp/ch3-mN.html`. It must print `ERRORS []` (no page errors, no horizontal overflow at 390 and 1180). Use every interactive at least once yourself with a small Playwright script and take screenshots of your centerpiece at 390 and 1180 (save under /home/claude/ch3/shots/mN-*.png) and LOOK at them.
- Verify every answer key, calculator op and drill generator with code (e.g. compare your DL ops against an independent implementation on random inputs).

## Report back (short)
Slide count, the centerpiece, the drills, which book questions you included/skipped and why, any slide content you couldn't read, anything in the slides that looked wrong, and the test output. Do not publish anything. Do not edit any file outside /home/claude/ch3/parts/mN.js (and /home/claude/ch3/shots/).
