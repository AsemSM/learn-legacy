> History. For figures, the binding style is now `04-source/design/visuals/VISUAL-LANGUAGE.md` (complete first, two controls at most, sandboxes to Practice). Where this file says every concept needs a control, follow VISUAL-LANGUAGE.md instead.

> Superseded: use docs/BRIEF-NEW-CHAPTER.md. The build_all.py and .tpl.html route named below was retired on 2026-12-13 (07-backups/2026-12-13-legacy-build/); build with `python -P tools/build.py ics343` (or `--only <ch>`).

# Interactive rebuild brief (shared by the per-deck agents)

## Who this is for
Asim, a software engineering student at KFUPM, is learning ICS 343 (computer networks, Forouzan 6th ed.) **from scratch** from these lesson decks, mostly on a laptop and a phone. He will not test the decks; he will just use them to study for a quiz. He is the only user.

## His complaint (2026-12-11), which this job fixes
> "Most of the interactives were following a boring same style approach. I did not get why many of them will help. Some seemed like questions more than something I really learn from."
> "In the skill there are questions for confirming the concepts, but on the slides in the teaching they shouldn't be question style."

So the rule is:
- **Teaching slides** (anything that is not a quick check, a practice slide or the finish slide) must not carry question-style interactives: no `predict()` multiple choice, no `typeCheck()` type-the-answer, no fill-in-the-blank, no "tag each item / sort / match / order" quizzes, no drill that only asks and marks.
- **Questions are welcome where they belong**: the quick checks (`q/o/a/why/whyNot/hint` slides), drills placed on clearly labelled practice slides, and the book-question Practice tab.

## What a teaching interactive should be instead
Something he changes and watches respond, so the idea is seen, not asked about. The test for each one: "after one minute with this, would he understand the mechanism better than from the paragraph alone?" Good shapes (vary them, do not reuse one shape everywhere):
- a live model with one or two controls and a visible consequence (drag a station, stretch a cable, change a rate, flip a bit, unplug a link) with a line that tells him what to look at;
- a story walkthrough that follows one concrete frame or packet through the system, where each step changes exactly one thing on a diagram;
- a "break it" model where he pushes a setting past the limit and sees what fails and why;
- a side-by-side comparison he can toggle or scrub;
- a build-it model where the result is computed and drawn as he builds (not marked right or wrong).
A worked number is fine as the model's default state. If the old question asked "what is the padding for 20 bytes?", the new model shows a frame whose padding visibly grows and shrinks as he changes the data size, starting at 20.

Before designing, look at how the best explorable explanations do it (search the web: Bret Victor "Explorable Explanations" and "Up and Down the Ladder of Abstraction", Nicky Case's explorables, Bartosz Ciechanowski's articles, Brilliant.org lessons, Sam Rose's "Load Balancing" and "Queueing" posts on samwho.dev, any good interactive networking visualisations). Take the principles, not the look.

## How to handle each existing question-style interactive on a teaching slide
1. If the idea has a mechanism you can show, replace it with a model as above.
2. If it is a plain fact with no mechanism, remove the widget from the teaching slide. Only if no existing quick check already covers it, turn it into a proper quick check (4 options, `a`, `why`, `whyNot` for every wrong option, `hint`) placed after the slide.
3. Drills that generate fresh problems are real exam practice. Keep them, but move them to a slide whose label `t` starts with `Practice ·`, placed at the end of the section, not in the middle of teaching.
Do not delete teaching content. Do not shorten explanations. Keep every concept from the professor's slides, in their order.

## Things already good: keep them
Interactives that are already models or walkthroughs stay, unless you can clearly improve them. Step players are fine for procedures, but they should not be the only form in a section.

## Hard constraints
- Edit ONLY your own deck's folder (`04-source/<deck>/`): `content.js`, `widgets*.js`, and in `<deck>.tpl.html` ONLY the `WIDGET_NOTE={...}` object (one sentence per `after` hook telling the AI tutor what the interactive does and its correct values; keep it in sync with what you build). Do not touch the engine code, `design/lesson.css`, `design/*.js`, or any other deck. Another agent is working on the other deck at the same time.
- If a new widget needs CSS, inject it from your widgets file (one `<style>` element appended once) or use inline styles. Use the existing CSS variables only (var(--accent), var(--good), var(--bad), var(--amber), var(--muted), var(--soft), var(--ink), var(--card), var(--line)). Never hard-code colours. SVG uses classes `bx`, `ln`, `hl`, `lb`.
- Approved design touches, never remove or restyle: frosted-glass top and bottom bars, the solid rough marker highlighter (a rare accent), heavier bold, the collapsible rail with progress rings and dots, segmented progress, swipe navigation, the resume toast, the graphite + steel palette, dark mode first. Colours he rejected: forest green, purple/lavender, generic blue, glossy gradients, dead matte.
- Writing: plain human language, short sentences, "you". No em dashes anywhere (text, labels, code comments). No praise, no filler. At most one `<mark>` per slide body.
- The page script is strict mode inside one IIFE. Functions called from `AFTER` hooks must be top-level in the merged script. Respect reduced motion (`matchMedia('(prefers-reduced-motion: reduce)')`).
- Phone first: everything must work at 390 px wide with no horizontal page overflow, touch targets at least 44 px, SVG labels readable (viewBox width about 560 to 680, font 13 to 15), and also at 1180 px.
- Keep the hooks named `mac` (Ch4) and `learn` (Ch6) present under those names; a shared test refers to them.
- Every number a model shows must be right. Recompute with independent code. Follow the professor's slides where slides and book differ, and say so in one muted line.

## Build and test (Windows, Git Bash; python 3.11 with Playwright, node 24)
From `04-source/`:
- `python build_all.py ch4 _build/ics343-ch4-lans.html` or `python build_all.py ch6 _build/ics343-ch6-devices-vlans.html`
- `PYTHONIOENCODING=utf-8 python tests/test_ch4.py` or `tests/test_ch6.py`: must end with `ERRORS []`. You may update your own deck's test file when a widget it pokes has changed.
- `PYTHONIOENCODING=utf-8 python tests/test_qb.py`: must still print `NOT OK {}` and `ERRORS []`.
- Then use every interactive you built or changed with your own Playwright script, at 390x844 and 1180x820, take screenshots into `_build/shots/<deck>-*.png`, and LOOK at them (Read tool). Fix what looks cramped, clipped, overlapping or confusing.

## Report back (as your final message, not a file)
A table: slide number and title, what was there (kind), what you did (replaced with model X / moved to quick check / moved to practice slide / kept and why). Then: counts before and after of question-style interactives on teaching slides (must be 0 after), the references you looked at and what you took from each, anything from the professor's slides you found wrong or could not read, and the final test output.
