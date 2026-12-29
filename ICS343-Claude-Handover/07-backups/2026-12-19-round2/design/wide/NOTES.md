# Wide teaching-slide layout: demo notes

Open `demo.html`. It starts on a short index of 8 slides. The top bar has "Demo slides" (reopens the index) and a "Wide layout on/off" switch, so you can flip a slide between the two layouts. Nothing in engine/, design/lesson.css or the chapters was changed.

## Files

- `base.html`: the course as built on 12 Dec (`python -P tools/build.py ics343`), copied unchanged.
- `demo.css`, `demo.js`: everything the demo adds.
- `make_demo.py`: writes `demo.html` = base.html + demo.css + demo.js. To refresh, copy a new build over base.html and run it again.
- `shots/`: before and after screenshots. Names are `<n>-<chapter>-<before|after>-<width>.png`. `0-index-1440.png` shows the index. `toggle-off-1440.png` shows the switch turned off, `5-ch4-after-1440-step3.png` shows the stepper after two steps, and `2-ch4-after-1440-sidebar-hidden.png` shows the outline hidden.
- `shots.py`, `checks.py`: the Playwright scripts that took the screenshots and ran the checks.

## The rule

The quick-check slide has one flat grid, `.qwrap`, with columns `minmax(0,1.2fr) minmax(0,1fr)` inside a `.slide` capped at 1040 px. Teaching slides use the same idea, with a single rule for which block goes where:

- **Left column: what you read and keep.** The idea, then the Remember line under a hairline.
- **Right column: what you look at or work through.** The model, figure, table, step-through, or worked example.
- The eyebrow and the title run across both columns, so most titles fit on one line.

The slide grows to 1280 px. Columns are `1fr / 1.15fr` for models and `1fr / 1fr` for figures, tables and examples. Paragraphs keep the existing 35em cap. On the main content box at 1920 px the left column is about 610 px (around 62 characters per line of Literata at 19 px). At 1440 px with the outline open it is about 470 px (around 48 characters). That is a little under the 60 to 75 target. It is the price of keeping the model readable beside the text (see Risks).

The wide layout only starts when the slide area is at least 1040 px wide: from a 1340 px window with the outline open, or 1100 px with it hidden. It switches off when the tutor panel takes the space, in Practice, and below 1100 px. Phones and tablets are unchanged. The 390x844 before and after screenshots match pixel for pixel.

## Layout per slide type

| Type (how the demo detects it) | Demo slide | Layout | Why |
|---|---|---|---|
| Model: idea + `.panel` | Ch4 "Change the data size, watch the padding", Ch4 "Who gets how much bandwidth", Ch3 "From Alice to Bob, link by link" | Text and Remember left, model right. The left column is sticky while you scroll a taller model, if it fits on screen. | The model's controls, the figure and its readout are on screen together with the sentence that explains them. At 1440x900 the padding slide went from 1155 px of slide to 798 px and now fits in one screen. Alice to Bob went from 1432 px to 956 px. |
| Model that is too wide for half the width | Ch4 ARP stepper at 1440, and 2 Ch6 slides | Fallback: the idea, with Remember in a rail beside it, then the model full width below. | Each diagram has a min-width (`fitDiagrams` keeps labels at 11 px or more). If the right column would need a sideways scroll, the layout falls back to stacking. No figure is ever squeezed into a horizontal scroll. |
| Step-through: panel with `.sp-ctl` | Ch4 "Finding a MAC address from an IP" | Same as a model. At 1920 the steps sit on the right. At 1440 the topology needs about 640 px, so it uses the stacked fallback. | The steps grow as you press Step, so they need the larger area. Remember moves up beside the idea, so it is still on the first screen. |
| Static figure: `.dg` | Ch4 "The seven fields" | A figure much wider than tall (aspect 3:1 or more) becomes a band under the title, up to 780 px wide. The idea and the example then sit side by side. A squarer figure goes in the right column. | A frame strip squeezed into half the width shrank its labels to about 10 px. As a band it is larger than before and costs only about 130 px of height. |
| Worked example: idea + `.ex-card`, no figure | Ch4 "How much of the time is useful" | Idea left, worked calculation right, Remember under the calculation. | The explanation and the numbers are side by side, so you can check each line of the calculation against the formula in the text. |
| Table: idea + `table` | Ch6 "The receptionist who knows every desk" | Text and Remember left, table and its example right. A table that would overflow uses the stacked fallback. | The MAC table and the example that walks through it stay together, beside the idea that explains filtering. |
| Long text: idea + Remember only | Ch4 "Why a frame can't be too short" | One reading column at full measure (665 px, about 70 characters), with Remember in a 300 px rail at the top right. | Splitting prose into two columns makes you scroll back up to read the second column. A single column at the right measure, with the takeaway visible the whole time, reads better. |
| Hero, quick check, finish, panel-only slides | not changed | as now | Quick checks and finish slides already have their own wide grids. A slide that is only a panel has no text to pair with it. |

Placing Remember: after layout, if Remember would sit below the fold under a long idea while the right column is shorter, it moves under the right column instead. The worked-example and seven-fields slides do this.

## Results at 1440x900 (bottom of the slide, in px from the top of the page)

| Slide | Before | After |
|---|---|---|
| Padding model | 1155 | 798 |
| Bandwidth model | 1054 | 774 |
| Seven fields | 1041 | 864 |
| Efficiency worked example | 968 | 760 |
| ARP step-through | 1126 | 933 (stacked) |
| Why a frame can't be too short | 829 | 760 |
| Receptionist table | 1077 | 771 |
| Alice to Bob | 1432 | 956 |

The visible area is about 760 px under the top bar, so most slides now fit, or nearly fit, in one screen. At 1920x1080 every demo slide fits in one screen above the bottom nav. The tallest, Alice to Bob, ends at 984 px.

## Checks run

- All slides in Ch4 and Ch6 at 1440 and 1920: no page overflow, no diagram or table needing a sideways scroll in the right column, and no page errors.
- The models still work after their blocks are moved: the padding buttons update the readout, and the ARP stepper steps.
- With the switch off, the slide goes back to the original order exactly. Opening the tutor drops back to one column, and closing it brings the wide layout back. Hiding the outline widens the slide.
- The impeccable detector and the avoid-ai-design scanner found nothing in demo.css or demo.js. There are no em dashes in the demo files.

## What adopting it for real would need

1. **engine `renderSlide`** (engine.js, and the copy in each chapter build): emit the two columns directly instead of using a script to move nodes after render: `<div class="sl-read">` for the idea and Remember, `<div class="sl-work">` for `s.b`, `dg` and `ex`, plus a `data-layout` on `.slide`. The type can come from the slide data (`s.after`, `s.dg`, `s.ex`, `s.b` containing a table) rather than from DOM sniffing. Phone order has to stay idea, model, example, Remember. So either render both orders and pick one with CSS, or (simpler) use one grid on `.slide` with `grid-area` per block, where the narrow layout keeps source order and only the wide layout places blocks into the areas.
2. **lesson.css**: replace `.slide{max-width:700px}` with a `@container` rule on `.main` (`container-type:inline-size`) at about 1040 px, so the outline and tutor widths count automatically and no ResizeObserver is needed. Copy the column, band, rail and sticky rules from demo.css. `.slide:has(.qwrap)` keeps 1040.
3. **The overflow fallback** needs to know a diagram's minimum width. Today that is only known after `fitDiagrams` runs. Either let each system or widget declare a `minW` (or a `wide:true` flag) in its slide data, or keep a post-render check like `settle()` in demo.js. Declaring it is cleaner and avoids the slide changing layout 80 ms after it appears.
4. **Wide figure band**: let a slide opt in with `s.band:true`, or keep the 3:1 aspect test.
5. **Steppers**: `stepPlayer.fit()` measures heights at the current width. The engine already calls `_fit` on window resize. A container-query layout change also has to call it (the demo dispatches a resize event).
6. **Content wording**: about 58 places in Ch3, Ch4 and Ch6 say "below" or "above" (for example, Ch6 "Below is the slide's figure, live"). With the model on the right these read wrong. Change them to neutral wording ("Here is the slide's figure, live") or "beside/below" in the content pass.
7. **Tests**: add 1440 and 1920 to the viewport loops in tests/test_ch*.py, with an assertion that no `.dg` in the right column has `scrollWidth > clientWidth`.

## Risks

- **Line length at 1440 with the outline open** is about 48 characters, under the 60 to 75 target. Options: make the text column wider and let more models fall back to stacking, or close the outline by default on 1340 to 1500 px screens. Text slides and stacked slides already keep the full 70-character measure.
- **Layout flip after render**: in the demo, the stacked fallback is decided after the diagrams are sized, so a slide can visibly change about 80 ms after it appears. Declaring min widths up front (point 3) removes this.
- **Models that get wider as you use them** (a stepper whose later steps hold a wider table) are checked only once, at render. A later step could need a sideways scroll in the right column.
- **Sticky left column**: it is turned on only when the left column fits on screen and is shorter than the right. If an idea grows in the content pass, the check still holds, but it is one more behaviour to test.
- **Ch3 has 229 slides with many bespoke widgets** (m1_, m2_ families). The demo walk covered all of Ch4 and Ch6 at 1440 and 1920, but only one Ch3 slide (Alice to Bob) was checked. Ch3 needs a full walk before adoption.
- **The rest of the copy**: "Try it" cues (`updCue`) still work because the panel's top is now on the first screen, so the cue simply does not appear.
- **Dark mode** uses the same tokens. Only the hairlines are new, and they use `--line` and `--line2`, but dark mode was not screenshotted.
