# Brief: write one new chapter for the lesson platform

This is the only brief a chapter agent needs. It replaces `ch3/BRIEF.md`, `design/INTERACTIVES-BRIEF.md` and `design/INTERACTIVES-BRIEF-CH3.md` for new work. Those stay on disk as history; where they disagree with this file, this file wins.

Paths are relative to `04-source/`. The lead session fills in the blanks below before handing this over.

```
COURSE      <course id, e.g. ics343>            folder courses/<course>/
CHAPTER     <chapter id, e.g. ch7>              folder courses/<course>/<ch>/
SLIDES      <path to the professor's slides for this chapter>
BOOK        <path to the book's practice questions (+ figures)>, SOLUTIONS <path or "none">
PAST EXAMS  <paths or "none">
EXAM        <date and format, if known>
MODULE      <only for a big chapter split between agents: your module number and file, else "whole chapter">
```

---

## 1. Who you are teaching

Asim, a software engineering student at KFUPM. He learns this chapter **from scratch** from what you build, on a laptop and a phone, often the night before a quiz. He will not report bugs; he will just study. He is the only user.

How he learns, and so how every slide works:
- **Purpose before mechanism.** First the problem the idea solves, then how it works.
- **Analogy before formalism.** A real-world picture, then the formal rule.
- **Concrete numbers before variables.** Real bits, bytes, rows, microseconds, then the general formula.
- **Layer by layer.** One idea per slide. Say where he is when a procedure has several steps.
- **Socratic, but only where questions belong** (section 2). Teaching slides show and let him manipulate; they do not quiz.
- **Never shorten teaching.** Give each concept the space it needs. A missing step is worse than a long slide. Clear beats short.

## 2. Teaching rules (binding, from Asim)

1. **Teaching slides carry figures, never questions.** On any slide that is not a quick check, a `Practice ·` slide or the Finish slide: no `predict()`, no `typeCheck()`, no fill-in, no sort / tag / match / order quiz, no drill that only asks and marks. Build a figure in the binding style of `design/visuals/VISUAL-LANGUAGE.md`, with the figure kit `design/figures.js`, in this order of choice:
   - an annotated static figure on the professor's drawing, or 2 to 6 small multiples for discrete states (most ideas end here);
   - a static figure plus optional motion ("Play it") when the idea is a change over time;
   - a static figure plus one handle on the drawing when doing the change is the lesson.
   **Complete first:** the first state is the finished, labelled figure from the slide; stepping and motion are optional and end on it. **Two kinds of control at most**, on the figure (a 44 px hit area); no `.ctl` button rows, presets or "your own input" (those go to Practice). Class activities appear as labelled worked solutions, with the activity itself in Practice. **First-time user:** the figure opens on the professor's example (no "Slide example", "Preset", "Load" or "Try" buttons, no empty or instruction-first opening), with plain labels (no middle dots or pipes joining phrases); `tests/test_figures.py` fails on these. The test for each figure: with no clicks, does the first screen show the idea? `tests/test_figures.py` checks controls, complete-first and height.
2. **Questions live in three places only:** quick checks (`q/o/a/why/whyNot/hint` slides), drills on slides whose label `t` starts with `Practice ·` (placed at the end of their section), and the Practice pages (book questions, section 6). The test suite fails a chapter that calls `predict` or `typeCheck` on any other slide.
3. **Build on the professor's own figures.** Exam questions come from the slides. Each model uses the slide figure for that idea: same layout and orientation, same labels, field names and symbols, same example values as the default state. Add interactivity on top of his figure; do not draw a different one. Render the slide page and compare your screenshot with it. Report which figure each model uses and every departure and why.
4. **Follow the slides over the book.** Where they differ, teach the slide's version and add one muted line: `<p class="muted">The book writes this as ...; the slides use ..., which is what this course follows.</p>`
5. **Check the professor's slides for errors.** Wrong arithmetic, a mislabelled figure, a typo in a code or bit pattern, a wrong term. Teach the correct thing and flag it in one muted line on that slide (`<p class="muted">The slide labels this "Producer"; it is the consumer.</p>`). Start the flag with "The slide", "Your slide", "The slides" or "The textbook figure", and add a row to `design/sources/ERRATA.md`; the content lint checks the two both ways. Read each PDF page twice: once for content, once for contradictions inside it (bullet vs figure, table vs flowchart, solution text vs its numbers).
6. **Cover every concept, in the slides' order.** Nothing skipped or merged away. If a slide is an image, render it and look. Never guess a value, formula, symbol or bit pattern you cannot read: put it in your report instead.
7. **One centerpiece per chapter** (or per module): a model built for this material that would make him say "oh, that's how it works". Usually on the hardest or most-examined idea.
8. **Every question carries `src`: where it comes from.** Every quick check, every `Practice ·` or class-activity slide and every book question gets a `src` string, shown under the question as a quiet Source line and given to the tutor, so Asim can trace it back and judge how exam-like it is. Keep it short and plain, and true:
   - from a class activity on the professor's slides, asked the same way: `'Ch7 slides (261-Ch07-Network_Layer.pdf), slide 24, class activity B4'` (add `(also book P7-3)` when the book has the same question);
   - an activity with changed numbers or form: `'Adapted from Ch7 slides (261-Ch07-Network_Layer.pdf), slide 24, class activity B4 (new numbers)'`;
   - written by you: `'Written for this deck from Ch7 slides (261-Ch07-Network_Layer.pdf), slide 19'` (name the slide it is based on; drills: `'Written for this deck (new problems each time) from ...'`);
   - a book question: `'Book (Forouzan 6e), Ch. 7, Q7-10'`, plus `'; also asked as class activity B4 on Ch7 slides (...), slide 24'` when the slides use it too;
   - an old exam or quiz in the course files: `'Old exam (<file name>), question 3'`.
   Use the PDF's exact file name and its page number (the number printed on the slide). Never invent a source: if you are not sure which slide, write the closest one and list it in your report as uncertain. The build warns, naming each question, when one has no `src`, and then no Source line is shown. `design/sources/SOURCES.md` holds the table for the chapters so far; add your rows. "Same example" means the same network and numbers; if only the method is shared, write `same method as slide N (a different network)`. A src that says same example, calculation, figure or network needs `srcQuote`: a few words that are on the cited PDF page (the lint checks them). KEY evidence must be the same item, not the same topic.
9. **No claims about exams without evidence.** Never write that exams test, love or ask something unless a past exam or quiz in `01-course-files` shows it; then give the item `examSrc:'<file in 01-course-files>'`. Without one, say why the idea matters instead. Facts that several chapters state (frame sizes, when collisions disappear, standard numbers) live once in `design/sources/FACTS.md`; add a row when you restate or introduce one.

## 3. Voice

- Plain human language, talk to him as "you". Each sentence has a real subject and a verb.
- **Name the things, do not point at them.** Short is fine; blurry is not. Replace placeholder words (*jobs, things, it, this, handles, deals with, sharing, part, both*) with the named items, actions or numbers. Test every line: *can he picture exactly what it means and say it back?* If not, rewrite it. Do not judge by length.
- No colon shorthand (`X: noun. Y: noun.`), no `=` or arrows used as words, no chains of fragments. Formulas may use `=` and arrows.
- **No em dashes anywhere**: slide text, labels, tutor notes, code comments. Use commas, periods or a new sentence.
- No praise, no filler, no salesman tone, nothing that sounds generated.
- `idea` is the concept, `ex` is the example; keep them separate, concept first. `key` is the Remember line: one or two natural sentences he could say aloud, naming the concrete items. Example. Blurry: `DLC: jobs common to both kinds of link. MAC: sharing the medium, needed only on broadcast links.` Clear: `DLC does framing, flow control and error control, on every link. MAC decides which station may send on a shared (broadcast) link, so a point-to-point link does not need MAC.`
- **At most one `<mark>` per slide body**: the single fact to memorise. Bold key terms.
- Keep the course's terms. If you add an example that is not from the slides, say so.

## 4. What a chapter is on disk, and what you may edit

New chapters keep content and config in one folder, `courses/<course>/<ch>/`. The lead session creates it with the scaffold before you start:
```
python tools/new_chapter.py <course> <ch> --num N --title "The Network Layer" [--short "Network layer"]
```
It writes `chapter.json`, `content.js` (LESSON and three starter slides with explicit ids: `start`, `first-idea`, `finish`), `widgets.js`, `tutor.js` and an empty `questions.js`, and adds the chapter to `course.json` (`chapters` and `dirs`). It refuses to overwrite anything that exists. Replace the starter slides with yours and keep the id rule (section 5.3).

| File | Holds | Who writes it |
|---|---|---|
| `chapter.json` | id, num, short, title, file list, exports, tutor text | you (lead may pre-fill) |
| `content.js` | `LESSON` and the slides `S` | you |
| `widgets.js` (more as `widgets2.js`...) | models, drills, injected CSS, calculator ops `OPS` | you |
| `tutor.js` | `WIDGET_NOTE` (one note per hook), `OPDOC` (op docs) and `SCOPE` | you |
| `questions.js` | `QB_INFO` and the book questions `QB` | you |
| `ids.lock.json` | stable slide ids | **written by the build; never edit by hand** |

A big chapter can split `content.js` into `parts/m1.js`, `parts/m2.js`... and list `"parts/m*.js"` in `files` (globs are allowed and sorted numerically). With module agents, each edits only its own `parts/mN.js`; prefix every top-level name with `mN_` because all files of a chapter share one scope.

You may edit **only** your chapter folder (with a module split: only your module file). Do not touch `engine/`, `design/` (lesson.css, qbank.js, tutor2.js), `tools/`, `course.json`, other chapters, or tests other than new files of your own. If you need an engine change, stop and say what and why in your report. `tools/new_chapter.py` has already added the chapter to `course.json` (`chapters` and `dirs`); without that the build refuses `--only <ch>`.

`chapter.json` as the scaffold writes it (content in the same folder, so `dirs` in course.json maps `"ch7": "ch7"`):
```json
{
 "id": "ch7", "num": 7, "short": "Network layer", "title": "The Network Layer",
 "files": ["content.js", "widgets.js", "tutor.js", "questions.js"],
 "exports": {"notes": "WIDGET_NOTE", "opdoc": "OPDOC", "scope": "SCOPE"},
 "tutor": {
  "focus": "Chapter 7: The Network Layer. The student is learning it from these slides for a quiz (multiple choice and short answers).",
  "numbers": "every computed value must come from the calc tool (ops ch7.*) when it is available. Never do arithmetic in your head.",
  "calcTopics": ""
 }
}
```
When you write the first calculator op, add `"ops": "OPS"` to `exports` (the build fails if `exports` names ops and none exist), fill `calcTopics` (for example `"subnetting, address blocks, fragmentation"`), name in `focus` the book chapter, and list in `numbers` what must come from the ops (for example "addresses, masks, ranges, delays").
Rules the build enforces: chapter id lowercase letters and digits starting with a letter, no hyphen; `files` must exist; `exports` names are the variables your files define. No `legacy` or `legacyKey` for new chapters. Keep `calcTopics` under about 60 characters (section 5.5).

## 5. The contract

### 5.1 What your code can see
The build wraps all your files, concatenated in `files` order, in one function: `U1.chapter('<ch>', meta, function(K){ ... })`. Inside it you have:
- **Kit (local names):** `esc`, `plain`, `lead(ok,label,text)`, `capFirst`, `typeset(el)`, `stepPlayer(host,steps)`, `predict(host,o)`, `typeCheck(host,o)`, `use(name)`. `predict` and `typeCheck` are recorded; calling them from a teaching slide fails `test_course.py`.
- **Pre-declared:** `LESSON={}`, `S=[]`, `AFTER={}`, `QB=[]`, `QB_INFO={}`. Fill them (`S.push(...)`, `Object.assign(AFTER,{...})`, or `var LESSON={...}`).
- **The DOM** (`document`, `window`, `matchMedia`, `requestAnimationFrame`) for your widgets.
- Your names are private to the chapter. Do not create globals (`window.x=`), do not call engine internals (`go`, `render`, `store`, `DB`), do not write to localStorage. Widgets keep no saved state.
- `use(name)` returns the api of a system listed in `course.json` `"systems"` (folders `systems/<id>/`, see `PLATFORM-PLAN.md`). Only call it for a system the course already lists; `net-stp` gives none yet (it only adds the `ports` kind).
- Motion: define `var MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)` and skip animation when false.

### 5.2 LESSON
```js
var LESSON={name:'The Network Layer',
  sections:['Start','IPv4 addresses','Subnetting', /* ... */ 'Mixed review'],
  keyPoints:['one plain sentence that names the items, may use <mark>', '...'],   // shown on the Finish slide
  reading:'Forouzan, TCP/IP Protocol Suite 6e, Chapter 7'};
```
`key` and `crumb` are ignored (the course sets them). Section 0 is Start; end with a Mixed review section when there are enough checks to interleave.

### 5.3 Slides
Every slide is an object in `S`. Fields the engine reads:

| Field | Meaning |
|---|---|
| `id` | **Required for new chapters.** Stable id: lowercase letters, digits and hyphens (1 to 48 characters; the build enforces it), use single hyphens, unique in the chapter, e.g. `'subnet-mask-model'`. Saved progress is keyed by it. Never rename one after the chapter ships. Do not use `practice-s<N>` (reserved for the Practice launcher slides) or `finish`. |
| `s` | section index into `LESSON.sections` (chapter-local) |
| `t` | small label above the title. Checks: `'Check · <topic>'`. Drills: `'Practice · <name>'` (the middle dot is U+00B7, exactly as written). |
| `h` | title |
| `hero:true` | first slide only (section 0) |
| `idea` | concept HTML ("The idea" card) |
| `b` | extra HTML: tables, SVG, the host element for a model |
| `ex` | example HTML (separate card, after `b`) |
| `key` | Remember line: one or two plain sentences that name the concrete items (section 3) |
| `after` | name of a hook in `AFTER`, run after the slide renders, called with your own slide object |
| `steps` | data for `stepPlayer` (`[{show:'html' or function(j), why:'html'}]`) |
| `ar` | optional Arabic note `{h,t}`, only if Asim asks for bilingual notes |
| `src` | **Required on every quick check and `Practice ·` or activity slide** (rule 8 in section 2): where the question comes from, shown under it as its Source line |
| `q`, `o`, `a`, `why`, `whyNot`, `hint` | quick check: question, 4 options, answer index, why it is right, `whyNot:{index:'reason'}` for **every** wrong option, a hint that does not give it away |
| `finish:true` | last slide: `{id:'finish',s:<last>,t:'Finish',finish:true}` |

Do not use `dg` (static templates); a chapter has nowhere to put them. Put SVG in `b`.

Quick checks: one every 3 to 5 teaching slides, written like the course's real exams (traps: off-by-one, swapped conventions, true-but-irrelevant). Drills that generate fresh problems are good exam practice: put them on `Practice ·` slides at the end of their section, never mid-teaching.

### 5.4 Hooks, models and CSS
- `Object.assign(AFTER,{ch7_mask:function(s){maskModel(document.getElementById('ch7-mask'))}, ...})`. Give host ids and hook names a chapter prefix.
- Step players that should show only the current step: add class `only-last` to the host.
- Figures use the figure kit (`FIGK.figure`, `FIGK.spaceTime`, `FIGK.ladder`, `FIGK.bitRow`, `FIGK.multiples`, device drawings) and the `--fk-*` colour roles (VISUAL-LANGUAGE.md section 3); never the app's `.panel`/`.ctl`/`.bx` look inside a figure, never hard-coded colours. viewBox about 440 to 520 wide so labels stay 12 px or more on a 390 px phone. A control is a handle on the drawing with at least a 44 px hit area, `role=slider` and `aria-valuetext` when it moves.
- Existing classes you may use: `.box .box.hi .def .grid2 .grid3 .steps .tbl table.plain .dg .ctl .note .choice .in .ok-t .no-t .muted .lbl .chips .chip pre.code mark`.
- New CSS: inject one `<style>` once from your widgets file (`if(!document.getElementById('ch7-css')){var st=document.createElement('style');st.id='ch7-css';st.textContent='...';document.head.appendChild(st)}`). **Every class you style starts with your chapter id (`ch7-...`)**; with modules, `ch7-mN-...`. The build fails a new chapter whose widget CSS shares a class with another chapter.
- Phone first: works at 390 px with no sideways page overflow, touch targets at least 44 px; also at 1180 px. Wide SVGs either get a portrait variant or scroll sideways.
- Let a model call your calculator op for its numbers (Ch4's frame model calls `LAN.frame`), so the model and the tutor can never disagree.

### 5.5 Tutor data: WIDGET_NOTE, OPS, OPDOC, SCOPE
In `tutor.js` (calculator ops go in your widgets file):
```js
var WIDGET_NOTE={ch7_mask:'Model built on slide 9 figure (IP address over the mask, network and host parts shaded). The student drags the prefix from /8 to /30; default /24 on 200.23.16.0 gives 256 addresses, 254 hosts.'};
var SCOPE='the slides cover ...; one or two sentences listing every topic';
```
- **One `WIDGET_NOTE` sentence per hook:** what the interactive does, which slide figure it uses, and its correct values. Keep it in sync with what you build. A hook with no note is a build warning; treat it as an error.
- **Calculator ops** for every computation in the chapter, so the tutor never does arithmetic:
```js
var OPS={};
OPS.block=function(a){ /* validate, throw Error('Need an address like 200.23.16.0/24') on bad input */ return {first:..., last:..., count:...}};
OPS.block.doc='{cidr} -> {first, last, count, hosts}. e.g. {cidr:"200.23.16.0/24"} -> first 200.23.16.0, last 200.23.16.255, count 256';
OPS.block.examples=[{args:{cidr:'200.23.16.0/24'},out:{first:'200.23.16.0',last:'200.23.16.255',count:256}}];
```
  - `.doc` is what the tutor reads (through `calc` op `help`); an entry in `OPDOC` (`OPDOC.block='...'`, key = op name) wins over it. Format: `{args} -> what it returns`, plus one worked example from the slides. Docs can be long; they are not in the tool description.
  - `.examples` is **our convention, not read by the platform**: slide-sourced cases the verifier replays (section 7). Include at least the slide's own worked values.
  - Ops take one object and return a plain object. Validate inputs and throw `Error` with a clear message. Op names are short and unique in the chapter; the tutor calls them `ch7.block` (bare `block` works inside the chapter).
  - The tool description the tutor gets is built by the engine and must fit **1000 bytes UTF-8** (the sample tool limit; going over broke the real tutor once with `invalid_request`). It holds every chapter's title and `calcTopics`, so keep `calcTopics` short.

### 5.6 Book questions (`questions.js`)
```js
var QB_INFO={title:'Book questions',chapter:'Chapter 7',skipped:'Left out: Q7-3 (IPv6 headers), which your slides do not teach.'};
QB.push({id:'P7-4',sec:2,kind:'type',form:'Original: compute',src:'Book (Forouzan 6e), Ch. 7, P7-4',ansFrom:'ours',prompt:'<p>...</p>',answers:['...'],norm:'num', ...});
```
Common fields: `id` (book number like `Q7-2`, `P7-4`; letters, digits and hyphens only; unique across the whole course), `sec` (chapter-local section), `kind`, `form` (`'Original: <type>'` or `'Converted: <type>'`, shown as a label), `src` (where the question comes from, rule 8 in section 2: the book number, plus the slide that asks it too), `ansFrom` (`'sol'` answer checked against an official solutions file, `'ours'` worked out here; this field was called `src` until December 2026), `orig` (the book's exact wording, required on converted items), `prompt`, `why` (shown after answering), optional `imp`, `keyWhy`, `note`, `alt` (other accepted answers in words), `flag` (an error in the official solutions), `label`.

| kind | Fields |
|---|---|
| `mcq` | `o:[...]`, `a` index, `whyNot:{index:'reason'}` for every wrong option |
| `tf` | `st:[{t:'statement',a:true/false,why:'...'}]` |
| `multi` | `o:[...]`, `a:[indexes]` (select all that apply) |
| `fill` | `parts:[{label, sel:[options],a}]` (match), `{label,num,tol,unit,ph}` (number; `tol` is relative), `{label,ans:[...],norm,hints,ph}` (text) |
| `type` | one answer: `answers:[...]` with `norm` (`'hex'`, `'bin'`, `'num'`, `'text'` default) or `num`/`tol`/`unit`; `hints:[{match:'regex',msg}]` for common wrong answers; `placeholder` |
| `order` | `items:[...]` in the correct order (shuffled for display) |
| `written` | `model` (HTML model answer), `points:[...]` (key points the tutor grades against; self-mark fallback without the tutor) |
| `ports` | from the `net-stp` system (`systems/net-stp/`), only in courses that list it: spanning-tree builder (`graph`, `valid`) |

Built-in kinds are the first seven. Other kinds come from systems: a book question may use one only if `course.json` lists the system that registers it (the build fails otherwise). Need a new kind? Do not add it to `design/qbank.js`; say so in your report, and the lead session adds it to a system.

Conversion rules (Asim's): keep MCQ and true/false in their original form. Mix written questions: some stay `written`, others become tricky but unambiguous MCQ, complete-the-sentence, match, order, compute, or label/build. Label each `Original` or `Converted`, and give converted ones `orig`. Include a book question only if the slides give enough to answer it; list the rest in `QB_INFO.skipped` with the reason.

**KEY by evidence.** `imp:1` marks a key question; it also appears on the section's "Practice from the book" slide. Mark one only with evidence and say it in `keyWhy` (shown on the card): `'Slide 12 worked example'`, `'Slide 20 figure'`, `'Midterm 2025 Q4'`. Evidence means a slide example or figure it matches, a calculation worked on the slides, or a past exam. Aim near a third of a section at most; fewer is fine. No evidence, no KEY.

### 5.7 Class activities (any course, any chapter)
Every class activity on the professor's slides (anything he labels as an activity, poll, think-pair-share or exit ticket: `A2`, `B4`, `Activity 3`, "Be the switch", a take-home problem) gets two things:
1. **On its teaching slide**, the activity with its labelled worked solution (the label as on his slide, his figure and values).
2. **A Practice item** in the same `QB` array, so the student can attempt it alone. Practice gathers every item with `act` into one **Class activities** section per chapter, in array order (slide order), after the chapter's own sections. These items are not on the "Practice from the book" slides.

Fields on top of section 5.6 (shape agreed in `design/ux/BACKLOG.md`, "Activities shape"):
- `id`: `CA<chapter>-<code><n>`, e.g. `CA3-B7`, `CA6-SW1`.
- `act`: the activity's name as on the slide (`'B7'`, `'Activity 3: Be the switch'`). Its presence is what marks the item as a class activity.
- `label`: what the card and the strip show, at most 10 characters (`'B7 b'`, `'Act 3'`). One activity may be several items, one per part.
- `src`: `'<ChN> slides (<file>.pdf), slide <page>, class activity <label>'`, plus `(also book P7-3)` when it matches.
- `form`: `'Class activity: <type>'`; `orig`: the professor's exact wording when the item is converted.
- `ansFrom`: `'slides'` (checked against his answer slide) or `'ours'` (no answer slide; worked out here and checked).
- `hint`: one general hint, shown before answering. `slideId` (optional): the deck slide id of the teaching slide with the solution.
- Any existing kind. Keep his figures, labels and values: exam questions come from them.

**No duplicates.** When a book question already asks the activity, do not write a second item: list it as a reference in `QB_INFO.acts`, the section's running order in slide order (`QB_INFO.acts=[{id:'CA7-B4'}, {ref:'P7-3', act:'B4', label:'B4', covers:'full'}, ...]`), so the Class activities section shows the book item there too, and add `; also asked as class activity B4 on ...` to the book item's `src`. Write a new item only for the parts the book item does not ask. Drafts and the worked example for ICS 343: `design/activities/ACTIVITIES.md` and `items.json`.

## 6. Practice pages: what the platform already does
Do not build question UIs. `design/qbank.js` turns `QB` into the Practice side of the Learn | Practice switch: home with section cards, section pages with question cards, one question per page with a numbered strip, filters, mixed practice across chapters, and a "Practice from the book" launcher slide after every section that has questions. Your job is correct, well-converted items.

## 7. Verification (all three, before you report)

1. **Recompute every number independently.** Every value a slide, model default, quick check, drill, op or book answer shows. Write an independent implementation (Python) and compare: the slide's own values, parameter sweeps, edge cases, and each op's `.examples`. Drill generators: generate many problems and solve each independently. Report counts (e.g. "2468 checks, 0 bad").
2. **Blind re-solve of every answer key by a second agent.** Export a blind packet: every quick check (`q`, `o`) and every book item with the key fields removed (`a`, `why`, `whyNot`, `hint`, `answers`, `num`, `tol`, `st` truth values, `model`, `points`, `alt`, `note`, `flag`; `order` items sorted alphabetically). `06-verify/export.js` does this for Ch3 and shows the pattern. A separate agent that has not seen your keys solves it from the slides and the book, then the two are compared. Every disagreement is settled against the slides, and every distractor that turns out defensible is rewritten. If you cannot spawn agents, hand the packet back with your report and say verification is pending.
3. **Open every teaching slide cold, then use every widget.** First screen with no clicks must show the idea (run `tests/test_figures.py`). Then a Playwright script per model at 390x844 and 1180x820: use every control, try edge and junk inputs, compare every number shown with your independent code, check nothing overflows or clips. Screenshots to `_build/shots/<ch>-*.png`, and **look at them** with the Read tool; compare each with the rendered slide figure it is built on. Fix what is cramped, clipped, overlapping or confusing. Headless Chromium does not render `backdrop-filter` at device scale 2; take glass screenshots at scale 1.

## 8. Build and test (Windows, from `04-source/`, Python 3.11 + Playwright + Chromium, node)

```
python tools/build.py <course> --check                 # all checks, writes nothing
python -P tests/test_content_lint.py <course>          # exam claims, em dashes, ERRATA both ways, FACTS, srcQuote: LINT 0
python -P tests/test_export.py <course>                # Markdown export keeps <, >, exponent brackets, ids, counts
python tools/build.py <course> --only <ch>             # -> _build/<course>/only-<ch>.html (also writes <ch>/ids.lock.json)
python tools/build.py <course> --only <ch> --out _build/<ch>-mN.html   # module agents: own output path
PYTHONIOENCODING=utf-8 python tests/test_ch3.py /C:/.../04-source/_build/<course>/only-<ch>.html
```
- The build must end with `built ...` and no `warning:` lines about your chapter (missing hook functions, missing notes, no Finish slide). Errors print as `BUILD FAILED:` with a plain reason.
- `tests/test_ch3.py <path>` is a generic click-through of any single deck (390 and 1180, first control on every slide, no page errors, no sideways overflow). It must print `ERRORS []`. It was written for the old Ch3 decks; it should work on an `--only` build but has not been run on one yet, so check its slide count matches yours.
- The lead then runs the full course: `python tools/build.py <course>`, `PYTHONIOENCODING=utf-8 python -P tests/test_course.py` (must print `ERRORS []`; it enforces the model rule and the 1000-byte tool limit, and reads chapters, counts and question ids from the built course, so pass the course id: `tests/test_course.py <course>`), `python -P tests/test_migrate.py <course>`, `python -P tests/test_qb.py` (answers every book question in the course through the UI with its own key: this proves the UI accepts each key, not that the key is right), `python -P tests/test_tutor2.py` (the tutor's question chips and quiz on the course), and `python -P tests/test_complete_first.py` (every step player opens on its complete figure and steps correctly). `tests/run_legacy_on_course.py` is only a thin runner of test_qb.py and test_tutor2.py.
- Do not publish. The lead republishes after verification.

## 9. Report (your final message, not a file)
1. Slide count, sections, quick checks, book questions included / skipped (and why).
   Sources: count of questions per source type (from the slides, adapted, written for this deck, book), and every `src` you were unsure of.
2. Table: slide id and title, hook, the figure's single idea (its caption), its kind (static / small multiples / static + motion / static + one handle / drill / none), its control count, professor figure it is built on, departures from that figure and why.
3. Count of question-style interactives on teaching slides (must be 0).
4. The centerpiece and why.
5. Calculator ops with their docs; tool description bytes from the build report (`calc_desc_bytes`).
6. KEY items with their evidence; KEY count per section.
7. Errors found in the professor's slides and how each is flagged; anything unreadable.
8. Verification: independent-check counts, blind re-solve result (or packet path if pending), widget test table (PASS/FAIL per hook), screenshots looked at.
9. Final output of the build, of `test_ch3.py` and of `test_figures.py`.
