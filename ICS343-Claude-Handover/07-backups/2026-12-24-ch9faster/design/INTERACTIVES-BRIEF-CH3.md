> History. For figures, the binding style is now `04-source/design/visuals/VISUAL-LANGUAGE.md` (complete first, two controls at most, sandboxes to Practice). Where this file says every concept needs a control, follow VISUAL-LANGUAGE.md instead.

> Superseded: use docs/BRIEF-NEW-CHAPTER.md. The build_all.py and .tpl.html route named below was retired on 2026-12-13 (07-backups/2026-12-13-legacy-build/); build with `python -P tools/build.py ics343` (or `--only <ch>`).

# Chapter 3 addendum to INTERACTIVES-BRIEF.md

Read `04-source/design/INTERACTIVES-BRIEF.md` first; everything there applies. This file only says what differs for Chapter 3, which is split into five module files.

## Two extra rules from Asim (2026-12-11)
1. **Stay close to the professor's slides.** "In diagrams or labellings on the slides the doctor may give questions like them, so try to not go very away from the slides." Every model is built on the professor's own figure for that idea: same layout and orientation, same labels, field names and symbols, same example values as the default state. Interactivity is added on top of his figure, not a different drawing. Render the slide page (python with pypdfium2; `pip install pypdfium2` if missing) and compare your screenshot with it. Report which slide figure each model uses and every place you departed from it and why.
2. Where the slides and book differ, follow the slides (one muted line saying so). Example already applied in module 4: ALOHA "frames that survive" = S x frames offered, as the slides print 92 for 500 frames/s at G = 1/2.

## Your files
- You edit ONLY `04-source/ch3/parts/mN.js` (N = your module). Four other agents are editing the other module files at the same time. Do not touch `head.js`, `tail.js`, `ch3.tpl.html`, `design/*`, other decks, or tests other than through new files of your own.
- Inside your file: slides are in `S.push(...)`, widgets are top-level functions prefixed `mN_`, hooks are in `Object.assign(AFTER,{...})`, and the tutor notes are in `Object.assign(WN3,{...})` (one sentence per hook, what the interactive does and its correct values; keep it in sync). `DL.*` ops are the tutor's calculators: you may reuse them, do not change their outputs.
- Keep the book questions (`QB.push`) and every quick check (`q/o/a/why/whyNot/hint` slides) as they are. Do not change any answer key.
- Inject any CSS from your module's own CSS function or one `<style>` element added once; prefix classes with `mN-`.

## Build and test (from `04-source/`, Windows Git Bash, PYTHONIOENCODING=utf-8)
- Module test deck: `python build_all.py ch3 N _build/m3agent/ch3-mN.html` (make the folder first; use your own output path so you do not collide with other agents).
- Click-through: `python tests/test_ch3.py /C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/_build/m3agent/ch3-mN.html`, must print `ERRORS []`.
- Then drive every model you built with your own Playwright script at 390x844 and 1180x820, screenshots into `_build/shots/ch3-mN-*.png`, and look at them with the Read tool.
- Recompute every number your models show with independent code (Python), across parameter sweeps.

## Already verified, keep working
Module 2 and 4 widgets were tested hands-on and fixed (CRC machine alignment on phones, drill give-away, CRC burst rules, snake labels). Do not regress them; if you rebuild one of them, keep its fixed behaviour. Report from that test: `06-verify/report-widgets.md`.

## Report (final message, not a file)
Table: slide number and title, hook, what was there (kind), what you did, professor figure it is built on. Then counts of question-style interactives on teaching slides before and after (after must be 0), departures from the slide figures, references used, anything wrong or unreadable in the professor's slides, and the test output.
