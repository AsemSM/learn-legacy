# Why the figures came out controls-heavy and UI-styled

Short answer: **yes, the instructions pushed there.** Every brief told agents to make the student *do* something on every concept, listed controls (sliders, presets, toggles, steppers) as the shapes to use, measured success as "use every control", and fixed the drawing vocabulary to the app's own UI classes and colours. Nothing in any of them described what a good *figure* looks like, said that a static figure is allowed, or capped the number of controls. Agents did what they were asked, 161 times.

Line numbers are as of 2026-12-13 (another agent is editing some of these files).

## 1. "Interactive" is the product, from the first line

`02-skills/course-lesson-slides/SKILL.md`

- Line 3 (description): "slides built around models he manipulates".
- Line 10: "It should feel like the material came alive: models he can change and watch, walkthroughs he steps through, things he can break".
- Line 13: "Two things matter more than anything else: nothing from the material is missing or wrong, and **the interactives actually teach**."
- Line 59: "## Step 3: Make the models the backbone".

Effect: a static figure reads as a failure to deliver. No line anywhere says a still, annotated figure is a valid or preferred outcome.

## 2. "Every concept should make the student DO something"

`04-source/ch3/BRIEF.md` (the brief the five Ch3 module agents worked from; Ch3 holds 123 of the 161 figures)

- Line 18: "## Interactives are the backbone"
- Line 19: "**Every concept should make the student DO something**: trace, compute, predict, build, spot the error."
- Line 23: "Custom widgets (simulators, builders) and a **drill** with freshly generated problems for each computational skill"
- Line 24: "One **centerpiece** per module: an interactive built specifically for this material"

`02-skills/course-lesson-slides/SKILL.v1.md` (the older skill these decks grew from)

- Line 56: "## Step 3: Make the interactives the backbone"
- Line 62: "A slider with no question is a toy." (So agents added a question, or a preset, or a readout, to every slider.)
- Line 63 and 64: "Predict, then reveal" and "Make them do the step", with `predict()` and `typeCheck()`.
- Line 69: "End big concepts with a sandbox".

Effect: every concept got a model, and "doing" was read as "pressing". When Asim objected to question-style widgets (2026-12-11), the fix replaced questions with **more controls**, not with figures. The memory note from that day says: "build something he changes and watches respond (simulator, manipulable diagram, step-through of a mechanism)".

## 3. The shapes on offer are all control-driven

`04-source/design/INTERACTIVES-BRIEF.md`, line 17 and 18: "Something he changes and watches respond ... a live model with one or two controls and a visible consequence (drag a station, stretch a cable, change a rate, flip a bit, unplug a link)". Then: story walkthrough, "break it" model, side-by-side toggle, build-it model.

`04-source/docs/BRIEF-NEW-CHAPTER.md`, lines 33 to 39 repeat the same five shapes; line 45 asks for a centerpiece.

`SKILL.md` line 103, the networking pattern menu: "a space-time collision diagram **with distance and rate sliders**; switch tables filling as frames cross; spanning tree with a link he can cut; **subnet mask slider**".

Note the one good constraint, "**one or two controls**", is there, but it sits inside a list where every option is a control, and nothing checks it. The audit's median teaching figure has 4 controls, and 37 have 8 or more. "Vary the form" (SKILL.md line 92; "Vary the shapes", chapter brief line 39) then pushed agents to invent more control types per section rather than to repeat a plain figure that works.

The "space-time collision diagram with distance and rate sliders" line is almost a specification of the two worst offenders (Ch3 "Who hears the collision?" and Ch4 "Can A hear the collision?").

## 4. Success was measured by controls, not by the idea

- `SKILL.md` line 163: "A Playwright script per model at 390 and 1180 px: **press every control**, try edge and junk inputs, compare every number shown".
- `BRIEF-NEW-CHAPTER.md` line 206: same.
- `ch3/BRIEF.md` line 41: "Use every interactive at least once yourself".
- The tests count question-style widgets (must be 0) and check overflow; nothing counts controls, height, or whether the first screen shows the point.

Effect: an agent is rewarded for a widget that survives junk input, and nothing measures how long it takes to get the idea. The audit's time-to-idea column has never been a criterion.

## 5. The drawing vocabulary *is* the UI

- `INTERACTIVES-BRIEF.md` line 38 and `BRIEF-NEW-CHAPTER.md` line 150: "SVG uses classes `bx`, `ln`, `hl`, `lb`" and "Use only `var(--accent) var(--good) var(--bad) var(--amber) var(--muted) var(--soft) var(--ink) var(--card) var(--line)`".
- `design/lesson.css` line 188: `svg .bx{fill:var(--card);stroke:var(--muted);stroke-width:1.2}`, the same card fill as the UI panels.
- `design/lesson.css` lines 195 and 196: `.ctl button{min-height:44px;padding:6px 18px;border-radius:22px; ... font:600 15px/1.25 var(--f-ui)}`, the shared button row every model uses.
- `INTERACTIVES-BRIEF.md` line 42 and `BRIEF-NEW-CHAPTER.md` line 153: "touch targets at least 44 px". Correct for controls, but with no rule about where controls go, the easiest compliant control is a 44 px pill in a `.ctl` row above the figure.

Effect: a station, a byte, a port and a button are all the same rounded `--card` box in the same UI font, so the figure looks like a form. There was never a separate figure palette, line weight, label style or icon set; agents could not have drawn a switch with ports or a computer on a cable without breaking "use only these variables and classes".

## 6. "Start from the slide" was read as "start from step 1"

`SKILL.md` line 88 and the chapter brief line 41: "The default state is the professor's figure with his values. Interactivity sits on top of it." Good rule, but step players (`stepPlayer`) always open on step 1, and labs open on a neutral default. The professor's figure usually shows the **finished** state; the app shows the first. Asim's Stop-and-Wait comment (show step 3 of 3 first, stepping optional) is exactly this gap.

## 7. Nothing about real-world pictures

The briefs ask for "analogy before formalism" in the **writing** (ch3/BRIEF.md line 12, SKILL.md line 57) but say nothing about drawing it. So analogies (receptionist, post office, hotel, phone call, assembly) live in paragraphs, and the figures stay abstract boxes.

## What was not the cause

- The "no question-style interactives on teaching slides" rule is right and should stay. It did not cause the clutter; the replacement shapes did.
- "Stay close to the professor's figures" is right and the new language keeps it. Most professor figures are clean textbook figures; the app added the chrome around them.

## Fix in one line each (detail in PROPOSAL.md)

1. Say a complete static figure is the default and a good result; motion and interaction must earn their place.
2. Cap controls at two per teaching figure, on the figure, and test the cap.
3. Complete first: every step-through and animation opens on the finished figure; stepping is optional.
4. Give figures their own visual language (tokens, line weights, icons, labels, captions) separate from `.ctl`, `.bx` and `--card`.
5. Replace "press every control" with "first screen shows the idea" checks: controls, height, time to idea.
6. Move presets, builders, "your own input" and class activities to Practice.
