# Three directions, each an improvement on the SWE 363 baseline

Baseline = what ships today: Classic grey by default, the Look menu (Glass, Workbench, Sepia, Dark glass per `systems/ui-palette/LIQUID-GLASS.md`), the booklet and mock views. Every direction says what it keeps, what it corrects and what it changes. Contrast figures come from `tools/contrast.py` (WCAG 2 ratio and APCA Lc, SAPC 0.0.98G); results in `tools/contrast-results.txt`.

**Recommendation: A, "Paper and ink".** It is Classic grey with the drift taken out and a written system behind it. It changes little that the student would call a new look, fixes every S1 in `AUDIT.md`, works offline, and carries to SWE 363 and SWE 316 by tokens alone. A calm tool opened in bursts before an exam should not ask him to relearn anything; the 363 retrospective (item 5, design churn) says the same. B and C are written up so the choice is a real one.

Side by side, same content: `shots/compare/<page>-<size>-<theme>.png`, left the baseline values (`baseline.css`, `?look=baseline`), right Direction A.

---

## A. Paper and ink (recommended)

**Keeps:** white page and graphite dark page, the blue-black ink `#2E4A66` as the one accent, serif prose with sans chrome, the yellow highlighter, the wide slide, A to D option chips, the Look menu as an option.
**Corrects:** offline type, the navy leak in dark, control borders, dark muted contrast, radius and shadow sprawl, focus rings, tracked capitals, phone strips and figures.
**Changes:** a 56 px top bar, lists as one outlined box with rows instead of floating cards, figures without frames.

### Grounding (named rules, not taste)
| Area | Source and the rule taken |
|---|---|
| Neutrals | **Radix Colors** slate, light and dark. Steps keep their documented roles: 1 to 2 backgrounds, 3 to 5 component fills (hover, pressed), 6 to 8 borders (8 for controls that must be seen), 11 low-contrast text, 12 high-contrast text. |
| Spacing | **IBM Carbon** spacing scale: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64. Nothing in between. |
| Type sizes | **Apple HIG** text styles as the anchor: Body 17, Callout 16, Subheadline 15, Footnote 13; titles 22, 28 to 34. Prose stays at 18 because it is long reading. |
| Line length | **Butterick, Practical Typography**: 45 to 90 characters; prose column capped at 62ch. |
| Controls | **WCAG 2.2** 1.4.11 (3:1 for control boundaries) and 2.5.8; **HIG** 44 pt targets on touch. |
| Focus | **GitHub Primer** focus: one 2 px solid ring in the accent, 2 px offset, `:focus-visible` only. |
| Lists | **Primer Box** pattern: one bordered container, rows divided by hairlines, the whole row is the link. |
| Figures | **Tufte**, *The Visual Display of Quantitative Information*: maximise data ink, label directly, no frames, no legend boxes when a label can sit on the mark, small multiples for comparisons. |

### Fonts (offline-safe: no download, no bundle)
- Reading: `Charter, "Bitstream Charter", Cambria, "Sitka Text", "Noto Serif", ui-serif, serif`. Charter on Apple devices, Cambria on Windows (lining numerals by default; Sitka and Georgia set old-style numerals, checked in the shots), Noto Serif on Android.
- UI: `system-ui, "Segoe UI Variable Text", "Segoe UI", -apple-system, "SF Pro Text", Roboto, "Noto Sans", sans-serif`.
- Code: `ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", monospace`.
- Formulas: `"Cambria Math", Cambria, "STIX Two Math", ...` so ¬ ∧ ∨ ⊕ come from one face.
- Numbers that carry meaning (node ids, row numbers, counts) are set in the UI face with `tabular-nums lining-nums`. The `font` shorthand resets numerals, so the rule is repeated after it (see `tokens.css`, last block).
- Option if the lead wants Literata back: subset it to Latin and inline it as woff2 in the build (about 60 to 90 KB per style). Then the deck looks the same online and offline. Not needed for A.

### Type scale (px size / line height)
| Role | Desktop | Phone (under 760 px) | Face |
|---|---|---|---|
| Course title (home) | 40 / 48 | 30 / 36 | reading, 600 |
| Slide and page title | 32 / 40 | 26 / 32 | reading, 600 |
| Section heading | 22 / 28 | 22 / 28 | reading, 600 |
| Card title, part label | 17 / 24 | 17 / 24 | UI, 600 |
| Prose | 18 / 30 | 17 / 28 | reading |
| UI text, lists | 15 / 22 | 15 / 22 | UI |
| Captions, counts | 13 / 18 | 13 / 18 | UI |
| Code | 14.5 / 23 | 14 / 22 | mono |

### Colour tokens (light / dark) and contrast on the page
| Token | Light | Dark | WCAG light / dark | APCA Lc light / dark |
|---|---|---|---|---|
| `--canvas` page | #FFFFFF | #111113 | | |
| `--subtle` rail, artifact panel | #F9F9FB | #18191B | | |
| `--sunken` code, worked steps | #F0F0F3 | #212225 | | |
| `--border` hairlines | #D9D9E0 | #363A3F | | |
| `--border-strong` control edges | #8B8D98 | #696E77 | 3.30 / 3.68 | 60 / -26 |
| `--text` headings | #1C2024 | #EDEEF0 | 16.4 / 16.3 | 103 / -96 |
| `--body` prose | #2B2F35 | #D3D5D9 | 13.5 / 12.8 | 100 / -81 |
| `--muted` captions, counts | #60646C | #B0B4BA | 5.9 / 9.1 | 80 / -61 |
| `--accent` ink | #2E4A66 | #AFC2D6 | 9.2 / 10.3 | 91 / -68 |
| fill for primary button | #2E4A66, white text | #3E576F, #F1F4F7 text | 9.2 / 6.8 | | 
| `--good` | #2A7E3B | #71D083 | 5.1 / 9.9 | 75 / -66 |
| `--bad` | #CE2C31 | #FF9592 | 5.2 / 9.0 | 74 / -61 |
| `--use` second figure ink | #A35200 | #F1A45B | 5.6 / 9.2 | 77 / -62 |
| `--mark` highlighter, ink text | #FFE36E / #1C2024 | #DCC04F / #111113 | 12.9 / 10.5 | 87 / 70 |
Every text pair passes WCAG AA at its size and APCA Lc 60 or better for 13 px and up (dark muted moved from #8F949B, Lc 43.5, to #B0B4BA, Lc 61). Two figure inks (accent and `--use`) differ in hue and in line style (solid vs dashed), so they survive greyscale printing and colour blindness.

### Shape and motion
- Two radii: 6 px for controls, 10 px for boxes. Pills (999 px) only for tags. No shadow on content; one shadow token for popovers and the tutor sheet.
- One duration (160 ms) and one curve (`cubic-bezier(.2,0,0,1)`), opacity and colour only on content; reduced motion sets it to 0.

### Component rules
- **Slide:** kicker in the UI face at 13 px (no capitals), title 32 px, prose column max 62ch, figure column the rest, 48 px gap. Remember line keeps the highlighter.
- **Figures, graphs:** nodes as plain boxes or circles with a 1.25 px ink stroke, node ids outside the box in the UI face, edges in muted ink with small solid arrowheads, labels sit on the mark ("last-def" beside node 2), never in a legend. Highlight by stroke weight and the two inks, never by fills that hide the label. A figure keeps 12 px labels on phones: it scrolls sideways inside its own box with an edge fade, or (better, for two-unit figures) the figure kit stacks the units. Mockup: `01-reading-slide.html`.
- **Truth tables:** rows numbered from 1 as the slides do, T and F as letters in mono, F in muted ink (not blank, unlike the book's solutions, because blanks are ambiguous on screen), a rule every four rows, a vertical rule before p and before the p_c columns, a picked row tinted with `--accent-subtle`. Mockup: part (c) of `02-problem-set.html`.
- **Code listings:** the book's numbers in a muted gutter that does not copy (`user-select:none`), one highlighted line as an inset bar plus tint, horizontal scroll and never wrap on phones. Mockup: `03-sketch-pad.html`.
- **Problem sets and paper mode:** the artifact (predicate, code, graph) sticks on the left; parts (a), (b) and on run down the right as rows on a ruled sheet, like an exam paper. Paper mode is a visible switch that says what it hides. Each part shows a plain status word ("On paper", "Comparing, step 2 of 4", "Checked"). The worked solution sits in a sunken box; unrevealed steps show their number and "Hidden until you ask", so he sees how long the solution is without seeing it. One step per press, plus "Show all". Typed answers are checked by equivalence and the reply says so. The key's source is a tag ("Key: authors' published solution"). Mockup: `02-problem-set.html`.
- **Sketch pad:** a dotted grid (the only texture in the product, because it is paper), three tools in one segmented control, Undo, then "Check my graph" (primary) and "Show the worked graph". The check draws on his own sketch: missing edges dashed in `--bad` with a label, extra edges solid in `--bad`, then a short list with one sentence of why. A line under it says layout never counts. Mockup: `03-sketch-pad.html`.
- **Practice:** one "Where you left off" block, then sections (Written problems, Drawing practice, Questions by chapter), each one outlined box of rows with title, one-line description, count and a thin meter. The chapter list appears once (the rail). Mockup: `04-practice.html`.
- **Home:** course title, one paragraph on what the exam is, "Where you left off", chapters as rows with their number, and a small facts box about the final. No chapter illustrations needed; SWE 363's can stay. Mockup: `05-home.html`.

---

## B. Primer docs (one sans face, denser, tool-like)

**Grounding:** GitHub Primer (typography: body 16/24, headings 20, 24, 32; functional colour tokens `fgColor-default`, `fgColor-muted`, `bgColor-muted`, `borderColor-default`; Box and ActionList), with the documentation pattern Stripe and Linear use: prose in the same sans at 16 to 17 px, code as the visual weight.
- Fonts: the UI stack for everything, mono as in A. Offline-safe.
- Scale: 32/40, 24/32, 20/28, 16/24 body, 14/20 UI, 12/18 caption.
- Spacing: Primer 4 px base (4, 8, 12, 16, 24, 32, 40, 48).
- Colours: light `#1F2328` text (15.8:1, Lc 103), `#59636E` muted (6.1:1, Lc 80), `#0969DA` accent (5.2:1, Lc 75); dark on `#0D1117`: `#E6EDF3` (16.0:1), `#9198A1` muted (6.5:1 but Lc -46, too faint for 12 px), `#4493F8` accent (6.1:1, Lc -44).
- Fit: very good for code, tables and the trace kit; Practice and problem sets read like a well-made tool. Cost: SWE 363 and SWE 316 lose their book feel, the blue becomes GitHub's blue (a borrowed brand, P1 tell), and dark muted and accent need lifting anyway. A bigger change than A for less gain in a reading tool.

## C. Liquid Glass made the default (Apple HIG Materials)

**Grounding:** HIG Materials and Color ("Liquid Glass color"), WWDC25 "Meet Liquid Glass": glass only on the navigation layer, content on standard materials, one tinted primary action, capsule controls, concentric radii, 44 pt targets. This is the existing Dark glass look promoted to default in dark and given a light twin.
- Fonts: system-ui (SF on Apple, Segoe UI Variable on Windows); HIG text styles (Large Title 34, Title 1 28, Title 2 22, Title 3 20, Headline 17 semibold, Body 17, Callout 16, Subheadline 15, Footnote 13, Caption 12).
- Colours: HIG system colours fail on a web page: `secondaryLabel` over white is about `#8A8A8E` (3.4:1), system blue `#007AFF` on white is 4.0:1, white on system blue 4.0:1. They pass on Apple's own vibrancy, not on a plain page, so every one needs a darker web value.
- Fit: the most striking; the student liked building Dark glass. Cost: blur on phones (LIQUID-GLASS.md rule 12 already turns it off there), text over moving content (the ghost-title and black-band bugs, rounds 3 and UX batch 1), and every new view (problem sets, sketch pad, truth tables) needs its own material decisions. Keep it as a Look, not the default.

---

## Why A fits a calm study tool used in bursts
- He opens the deck days before an exam and must find his place in seconds: A keeps every landmark where it is and adds "Where you left off" to Practice.
- The final is on paper: A's problem sets look like a ruled exam sheet, the sketch pad is a dotted page, and figures are drawn like the book's, so what he sees on screen is what he writes in the hall.
- One accent, one highlighter, two figure inks: the colour budget says where to look and nothing else competes.
- Offline and on any device it looks the same, which B also gives but C does not.
- It is tokens first, so SWE 363 and SWE 316 inherit the corrections without content changes (see `PLAN.md`).
