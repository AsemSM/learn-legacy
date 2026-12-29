# Quick check layout: decision

Explored 2026-12-13. Real check used: Ch4, check 1 of 13 ("The IEEE 802 standards for LANs are defined in which layers?", answer B).
Every prototype embeds the build's own stylesheet, font link, top bar, sidebar and bottom nav (copied by
`snapshot_shell.py`), so only the check itself differs. Teaching text (question, options, why, why-not, hint, source) is unchanged.

## Variants (open in a browser; add `?state=before|retry|right|wrong`, `&a=3` = test copy with the answer moved to D)

| File | Idea |
|---|---|
| `v0-current.html` | Baseline: current `renderCheck` markup. Amber eyebrow with dot string, 13 progress dots, options left, feedback in a right column on desktop, in-slide Continue + nav Next. |
| `v1-inline.html` | One column. "Check 1 of 13" plain text (section name muted beside it), Notes + Mark in that row. Hint as a quiet underlined disclosure. Feedback card directly under the options. Nav "Next" becomes "Continue"; no in-slide Continue. |
| `v2-grid.html` | Same header and hint as v1. Desktop: options in a 2x2 grid, feedback as a full-width band under the grid (why on the left, why-not on the right, Continue + Ask the tutor in a footer row). Phone: options stack, band stacks, the band's Continue is hidden and the nav button reads "Continue". |
| `v3-answer-list.html` | After answering, each option carries its own explanation (why inside the right option, each why-not inside its option). Status line sits above the options. Nav "Continue". |

## Measurements (`measure.py`, results in `measurements.json`; dark scheme)

Pointer path: starts on the nav Next button, taps the answer, then the primary Continue. "Scroll" = page movement needed to see the full explanation (why + why-not) and reach Continue.

| | v0 current | v1 inline | v2 grid | v3 answer list |
|---|---|---|---|---|
| (a) desktop, right first try: clicks / travel | 2 / 1020 px | 2 / 1144 px | 2 / 1132 px | 2 / 1144 px |
| (a) desktop, wrong then right | 3 / 1045 px | 3 / 1170 px | 3 / 1834 px (1)| 3 / 1107 px |
| (a) phone, right first try: taps / travel / scroll | 2 / 631 / **291 px** | 2 / 643 / 220 px | 2 / 632 / 203 px | 2 / 643 / 112 px |
| (b) 1280x860: why visible with no scroll | yes | yes | yes | yes |
| (b) 1280x860: why-not + Continue visible | yes / yes | **no** (72 px cut) / yes | yes / yes | yes / yes |
| (b) 390x844: why fully visible (answer B) | **no** | yes | yes | yes |
| (b) 390x844: why fully visible (answer D, test copy) | **no** | yes | yes | **no** |
| (b) 390x844: Continue reachable without scroll | no | yes (nav) | yes (nav) | yes (nav) |
| (c) visible elements in the slide before answering, desktop / phone | 28 / 27 | 18 / 18 | 18 / 18 | 18 / 18 |
| (d) explanation chars per line, desktop (full line) | 41 (3 lines, 324 px column) | **79** (623 px) | 51 (385 px) | 69 (527 px) |
| (d) explanation chars per line, phone | 37 | 37 | 37 | 32 |
| (e) phone touch targets under 44 px | 2 of 12: Ask the tutor why 143x42, Mark 44x42 | 0 of 15 | 0 of 15 | 0 of 15 |

(1) v2 wrong-then-right is long only because C (bottom left) and B (top right) sit diagonally in the grid and the
band's Continue is bottom left; the nav Continue is also there, which gives 2 / ~1110 px for the right-first path.
v0 has the shortest desktop travel because its Continue sits right next to the options; the differences on desktop are
within ~10% except that diagonal case, so pointer travel does not decide this.
Element count drop (28 to 18) comes almost entirely from replacing the 13 dots with "Check 1 of 13" text.

## Screenshots (`shots/`)

- Side by side, before answering: `compare-desk-dark-before.png`, `compare-desk-light-before.png`, `compare-phone-dark-before.png`, `compare-phone-light-before.png`
- Side by side, after answering (right on second try): `compare-desk-dark-right.png`, `compare-desk-light-right.png`, `compare-phone-dark-right.png`, `compare-phone-light-right.png`
- Every variant x state: `<variant>-<desk|phone>-<dark|light>-<before|retry|right|wrong>.png`
- Live build for reference: `current-<desk|phone>-<dark|light>-<before|retry|after>.png` (from `look_current.py`)

## Recommendation

**Adopt v2 (grid + band on desktop, stacked with nav Continue on phone).** It is the only variant that shows the
whole explanation, why-not and Continue with no scroll at 1280x860, keeps the why paragraph fully on screen at
390x844 wherever the answer sits (v3 fails when the answer is D), brings the explanation line to ~51 characters
(v0's side column is a cramped 41, v1 runs to 79), cuts the visible clutter from 28 to 18 elements, and fixes both
undersized phone targets. Do not adopt v1 (too-long lines, why-not cut on desktop) or v3 (depends on where the
answer is; status jumps above the options). Keep from all three: plain "Check 1 of 13" text instead of dots, hint as a
disclosure, a single Continue on phone in the nav bar.

Trade-off to accept: the progress dots (which also show right/wrong per check) go away from the slide; the sidebar
and the Finish slide already show per-check results.

## Changes for the main UX agent

`engine/engine.js`, `renderCheck(s)`:
1. Replace the `slide-top` contents: drop the amber `eyebrow` string and `dotsHTML()`; emit
   `<div class="slide-top qtop"><p class="qcount"><span class="qn">Check n of N</span><span class="qs">section</span></p>` + notes tools + `markBtn()` + `</div>`.
   (`dotsHTML` can stay for other callers; check before deleting.) Move `markBtn()` out of `.ctl`.
2. Replace `.qwrap`'s two-column grid with one column `<div class="qwrap qg">`: `h1`, `srcLine(s)`, hint, `.opts`, then the band.
   Remove the "Pick an answer to see the explanation." line (the options say it).
3. Hint: render `<details class="qhint"><summary>Show a hint</summary><p>hint</p></details>` before `.opts` while unanswered; keep `hintOpen[i]` in sync via the `toggle` event instead of `#hintBtn` + `render()`.
4. After answering: `<div class="fb ok|no qband" aria-live="polite"><div class="col">` status (`.h` with `.fi`) + `<p>why</p></div><div class="col">` "Why not the others" `.lbl` + lines `</div><div class="row"><button id="cont" class="go">Continue</button><button id="askWhy" class="qask">Ask the tutor why</button></div></div>`. Keep `arHTML(s.ar)` inside the first `.col`.
5. Under 900px the nav button `#next` reads "Continue" once `i in answers` (set its text in `renderCheck`, reset in `render()` for other slides); the band's `#cont` is hidden by CSS. Retry flow (`pend`, `.retry-msg`) unchanged; put `.retry-msg` right after `.opts`.

`design/lesson.css` (replace lines 222-247 and 485-492 area; prototype CSS is in `build_protos.py`, `COMMON_CSS` + `V2_CSS`):
- `.slide:has(.qwrap){max-width:960px}`; `.qwrap{display:flex;flex-direction:column;gap:16px}` (delete the `grid-template-columns` rule and its 899px override).
- `.qwrap h1{max-width:24em}`; `.opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}` with `@media (max-width:760px){.opts{grid-template-columns:1fr}}`; `.opt{min-height:64px}`.
- `.qband{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px 32px}` on top of the existing `.fb` look (keep `.fb.ok/.no` borders, but use `background:var(--card)` instead of the tinted fill so the band is quieter than the right option); `.qband .row{grid-column:1/-1;border-top:1px solid var(--line);padding-top:14px}`; `@media (max-width:760px){.qband{grid-template-columns:1fr}}`; `@media (max-width:899px){.qband #cont{display:none}}`.
- `.qcount`, `.qtop .pill` (44x44, transparent border), `.qhint summary` (min-height 44px, muted underlined text), `.qhint p` (soft panel, amber left rule), `.qask` (min-height 44px): copy from `COMMON_CSS`.
- Remove `.dots` rules only if nothing else uses them; `.hint-btn` becomes unused.
- Touch targets: `.ctl button{min-height:44px}` (currently 42 at line 444) fixes the two phone misses even if the layout is not adopted.

## Files

`look_current.py` (live build shots + `check.json`), `snapshot_shell.py` (`shell.json`), `build_protos.py` (4 prototypes),
`shots.py` (screenshots + comparison sheets, needs Pillow), `measure.py` (`measurements.json`).
