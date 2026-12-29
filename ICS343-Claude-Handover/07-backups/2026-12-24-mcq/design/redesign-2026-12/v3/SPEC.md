# Design system v3: spec (for approval, nothing shipped)

Files: `v3.css` (tokens, theme engine, components), `v3.js` (mock shell), mockups `home.html reading.html truth.html practice.html sheet.html` (open with `?look=paper&theme=light|dark`, `?look=liquid`, `?look=work`), shots in `shots/`, `contact-sheet-2.png` (round 2, current), `darkglass-363-vs-v3.png`, `current-vs-v3-reading.png`; `contact-sheet.png` is round 1 and superseded, defects in `DEFECTS.md`. All copy is real rev and ch11 text; the reading slides already apply the readability writing rules (notation lifted into display lines, fewer words on screen), which the rev and ch11 passes own.

## Direction
A study page, not an app: one reading face on a quiet page, one step of the explanation on screen at a time, figures that carry the labels, and chrome that recedes. Four looks: **Paper** (light), **Paper at night**, **Dark liquid glass**, **Workbench**. Sepia is retired.

## Grounding (rule, source)
| Choice | Rule taken from |
|---|---|
| Prose 18/30.6 px (1.7), measure 34em (about 66 to 70 characters), paragraph gap 1em | Butterick, *Practical Typography* (45 to 90 chars, 120 to 145% leading); IBM Carbon "long-form" type set (body-long, 1.5+ leading) |
| Title 34/41, weight 600, tracking -0.01em; UI 15 to 17 px; captions 15; nothing under 13 | Apple HIG text styles and tracking by size (*The Details of UI Typography*, WWDC 2020) |
| Notation in IBM Plex Mono, ink-blue, 0.87em, never broken; math variables (l<sub>i</sub>, v, p<sub>a</sub>) in italic reading face | TeX and textbook convention (code in mono, variables in italic); fixes `l` vs `1` |
| One key line per slide as a low highlighter band; Remember as a soft yellow note with no torn edges | Same yellow family at two strengths (Material 3 "tonal" roles); craft floor bans coloured left borders, so no stripe |
| Neutrals, 3:1 control edges, AA text | Radix Colors roles (1-2 bg, 3-5 fills, 6-8 borders, 11-12 text); WCAG 2.2 1.4.3 and 1.4.11 |
| Spacing 4 8 12 16 24 32 40 48 64 | IBM Carbon spacing scale |
| Lists as one outlined box, rows divided by hairlines, the row is the link | GitHub Primer Box / ActionList |
| Figures without frames, labels on the marks, two inks also told apart by line style (solid def, dashed use) | Tufte, data ink and direct labelling; WCAG 1.4.1 (not colour alone) |
| Dark liquid glass: glass only on floating controls (capsules), content on one solid sheet, no glass bars, neutral glass, one prominent action | Apple HIG Materials and Liquid Glass (WWDC25 "Meet Liquid Glass"), Designing Fluid Interfaces; see the round 2 section |
| Motion: 160 ms, `cubic-bezier(.23,1,.32,1)`, colour and opacity only on content; press scale .97; peek scales from its term; nothing animates on keyboard paging | Emil Kowalski (frequency rule, ease-out, origin-aware popovers); HIG reduced motion |

## Tokens (light / dark; glass overrides listed in `v3.css`)
`--page #FCFCFB / #131416`, `--rail #F5F5F3 / #16171A`, `--sunken #F0F0EE / #1D1F22`, `--hair #E2E2DE / #2B2E32`, `--edge #8A8B86 / #6C7179` (3.3 and 3.8:1), `--ink #1A1C1F / #ECEDEF`, `--body #2A2D31 / #CDD0D4`, `--muted #5E626A / #A9AEB5`, `--faint #666A72 / #8C9199` (4.6:1 or better on tints), `--accent #2E4A66 / #A9C1DA` (8.0 and 8.4:1 on their tints), `--nt #23405E / #BFD0E3` on `--nt-bg`, `--use #9A4F00 / #E9A25B`, `--mark-key` band, `--remember-bg`. Dark body weight 370 (Literata variable) to cut halation. Radii: Paper 8 controls / 12 boxes; Dark liquid glass 999 controls / 18 boxes / 28 sheet; Workbench 5 / 6. Faces stay on the web link already used: Literata, Source Sans 3, IBM Plex Mono.

## Components
- **Shell:** 56 px top bar: contents toggle, crumb (`Course / Chapter / Section n of m`), progress, Learn Practice Notebook as plain tabs, one **Aa** button (look, theme, text size; replaces the select and the theme button), tutor. No kicker above titles (craft-floor ban): the section lives in the crumb. Rail: chapter title, search, sections with muted tabular counts, current section opened, current slide tinted. Bottom bar: Back left, "Next: title" centre, Next right; on phones Back and Next split the width.
- **Reading slide:** lede (one or two sentences, one key line), then **beats**: the current beat is open, done beats fold to one line, later beats show only their name; a stepper under them; Remember last. The figure column is wide; labels 14 to 16 px.
- **Reading-system hooks** (for `systems/reading/`): `.lk[data-ref]` dotted term that lights the figure part with the same id (`.lit` plus `.halo`); `.beats > .beat.done|now|later` with `.stepper`; `.peek` card anchored to its term on desktop, a bottom sheet on phones. All token-based; the system owns behaviour, v3 owns looks. Phone: the figure should dock as a small sticky strip above the beats so a lit node is visible (not mocked).
- **Truth table:** row numbers in the UI face, T and F in mono, F in faint, rule after row 4, vertical rules before p and p<sub>c</sub>, the rows where the major clause determines p tinted, a "pairs with" column in words. No filled cells over letters.
- **Practice (owner: keep the live structure):** chapter tabs (All, `1 Midterm revision`, `11 Logic coverage`: number and name on one line in the UI face, no tray or fade), chapter title, one meta line (meter, "12 of 45 done", a "Key questions only 8" button), then sections as a 3-column card grid. Fixes only: cards 132 px not 180, no dead chevron, "1 key" in accent text instead of the yellow KEY chip, one segment per question (missed ones in the second ink), counts in tabular UI numerals, no primary-button shadow. Phones: one column.
- **Problem set sheet:** the predicate (or code, or graph) in a sunken panel on the left, sticky; parts as text tabs `Part a b c d e f` with a check on finished parts (sub-parts live inside a part, never as tabs); each part says its status in words; answers are fields with the left-hand side printed (`p_b =`) and a Check; the worked solution shows step numbers and "Hidden until you ask". Author ids never shown. Phones: the predicate panel collapses to the predicate and paper mode.
- **Home (redesigned):** title and the exam paragraph; a wide Continue card (where, slide title, what comes next, section segments, Continue reading) beside a quiet "The final" facts panel; Practice as two proper cards (title, one-line description, meter with count, Open button), which replaces the broken "meh" Practice box; Chapters as two-column cards (number tile, title, one line, "45 of 60 slides" and "12 of 45 questions"). No status chips, one primary action.
- **Buttons and fields:** one button (outlined by `--edge`), one primary (accent fill), one quiet (accent text); segmented control for 2 to 4 choices; checkbox not a switch.

## Deeper changes proposed (owner allows big changes)
1. Beats replace long slides: a slide shows one beat at a time and Next advances beats before slides (keyboard right arrow too); the rail and progress count slides, not beats.
2. Look menu leaves the top bar for the Aa sheet with four looks: Paper, Paper at night (Paper plus the theme button), Dark liquid glass, Workbench. Sepia retires.
3. The section pill chain on reading slides is removed (the rail already shows sections). Practice keeps its tabs and cards.

## Theme engine plan (files that change at rollout)
- `design/tokens.css`: becomes the v3 token file: `:root` = Paper light, `[data-theme=dark]` = Paper at night, `html.look-liquid` and `html.look-work` (both dark; the theme button is hidden for them); the alias layer to old names (`--bg --card --line --fill ...`) stays so chapters keep working. Course-agnostic, no `course-*` selectors.
- `systems/ui-palette/palette.js`: rewritten small: LOOKS = paper, liquid, work; key `u1:<course id>:look` from `COURSE.id` (migrate old `u1:swe363:pal`: aglass to liquid, work to work, the rest to paper); sets `html.look-<name>`; UI is the Aa sheet. `aglass.css.js` is replaced by a much smaller `liquid.css` (v3.css section 10, about 40 rules) plus the pointer highlight and press response in palette.js.
- `design/lesson.css`: shell, slide, beats, Remember, notation, tables, lists, sheet and button rules from `v3.css` sections 3 to 9, replacing the old ones in passes (one view per pass).
- `tools/build.py`: `look` key in course.json becomes the default look (`paper` if absent) instead of a gate; the build always loads tokens.css; per-course `course.css` may only set accent and figure inks.
- `design/qbank.js`, `systems/test-practice/shell.js`: hide author ids, part tabs by letter, Home practice rows.
- **swe363:** drop the 48 scoped rules, keep its course.css only for its accent; users on Dark glass land on Dark liquid glass, Workbench users on the new Workbench. **swe316:** gets Paper by default with no content edits.

## Rollout order
1. Owner approves the looks (this sheet). 2. tokens.css + palette.js engine, tested on swe326 (test_layout, test_ink, test_course). 3. Shell and reading slide (with the reading-system agent's beats and peek). 4. Truth tables and figures kit tokens. 5. Practice and problem sets. 6. Home. 7. swe363, then swe316, each after a shot review. Republish after each verified step.

## Round 2 (owner verdict 2026-12-19)
Kept: the reading slide direction (steps, dotted linked terms, display lines, figure styling). Changed: Home redesigned; blurred bars gone; Practice keeps its live structure; glass is neutral dark; Workbench added, Sepia retired.

### What SWE 363 Dark glass does beyond colour (from `aglass.css.js`, `LIQUID-GLASS.md`, shots of `_build/swe363/index.html` with `data-pal="aglass"`)
1. Backdrop: near-black with large fixed blue and teal ambient light, eased stops and faint grain.
2. Blurred bars: top bar, floating inset sidebar and bottom bar are glass panels (24 px blur, 190% saturation) with a scroll-edge fade under the top bar.
3. Content cards on a "standard material" (tint, hairline, 16 to 20 px radius, top-lit gradient).
4. Capsule controls as a second glass layer: specular top edge, fainter refracted bottom edge, conic rim that follows the shape, inner light, layered shadows, a highlight that follows the pointer.
5. Lensing: SVG displacement maps bend what passes under control rims (Chromium, desktop).
6. Adaptive shadows: deeper when content runs under a bar.
7. Light response: capsules swell to 1.04 and brighten from the press point; rows give .97.
8. One prominent blue (#0A84FF) primary; selection as a neutral fill with a white label; option rows take the glass edge on hover.
9. Spring morphs (about 250 ms); Reduce Motion, Reduce Transparency and Increase Contrast honoured; no blur at 600 px and below.

### Dark liquid glass: what it keeps, drops and improves
- **Keeps** (what he liked): deep black depth, capsule controls with a rim that catches light, layered shadow, the light response on press, the floating feel, reduced-transparency and phone fallbacks.
- **Drops:** the blue hue everywhere (backdrop light is white at 7.5% and 4%, glass has no tint; HIG: glass has no colour of its own); the blurred bars and the glass sidebar (the source of the ghost-title and black-band bugs and the glass-on-glass layering HIG warns against); lensing via SVG maps (cost, Chromium only, no reading gain); the blue primary.
- **Improves:** controls float as separate capsules over the black (iOS 26 toolbars), the rail is plain text on black with the current item as a capsule, and the content is one solid sheet with a 28 px radius, a 1 px specular top edge and a deep soft shadow, so text never sits on glass. The one prominent action is a white glass capsule with a dark label (monochrome prominence, 16:1). The rim is one masked gradient border (bright top-left, catch light bottom-right). Peek cards are the only blurred surface, because they float over content briefly. About 40 rules against roughly 350.

### Workbench (redesigned under the engine)
A tool bench for long problem sessions: charcoal panes, one sans face for prose and titles (Source Sans 3 at 18/1.65), notation in mono green, square 5 to 6 px edges, tabs underlined in the accent, a flat bar and rail with hairlines, the SWE 363 Workbench blue (#7FB0FF accent, #2F6AD0 primary). Dark only.

## Round 3 (supersedes rounds 1 and 2 where they differ): SWE 363 final as the base
Decisions per element are in `ELEMENTS.md` (mostly KEEP 363 or BLEND). Mockups are the live SWE 326 deck in SWE 363's final look plus `r3.css`, made by `tools/r3_shoot.py` (shots in `shots/r3/`, `contact-sheet-3.png`, `darkglass-363-vs-r3.png`, `elements-old-vs-new.png`).
- **Engine (rollout):** generalise SWE 363's look instead of replacing it. Move the 48 `html.course-swe363` rules in `palette.js` and the one in `aglass.css.js` to `html[data-pal=...]` with no course id. Move SWE 363's `course.css` home, practice and card rules into shared `design/lesson.css` (they are not course-specific; they are why SWE 326's Home Practice box looked broken). The storage key comes from the course id. Looks: classic (with the theme button: Paper / Paper at night), aglass (Dark liquid glass), work (Workbench); sepia removed.
- **Dark liquid glass:** `aglass.css.js` stays as it is, with the blue variables replaced by those in `r3.css` section 1. The backdrop has five lights: blue, teal, amber, violet and rose. Accents and selection are neutral, and the primary is white glass with a dark label.
- **Reading parts:** `r3.css` section 3 becomes the shared style for `systems/reading/` (steps, linked terms, peek, notation, display lines, diagram marks). The notation face (IBM Plex Mono) must be inlined or fall back to the system mono offline.
- **Glyphs:** add `graph` and `logic` to the engine's chapter-card glyph set (drawn in `tools/r3_shoot.py`) and set them in SWE 326's `course.json` `glyphs`.
- **Rollout order:** (1) un-scope the looks and move SWE 363's card rules into shared CSS, checked on SWE 363 for pixel parity; (2) SWE 326 picks it up; (3) reading parts with the reading system; (4) phone Back/Next split and the "Try it" pill; (5) SWE 316.

## Rollout done (2026-12-19; backups in `../07-backups/2026-12-19-r3-rollout/`)
- `design/looks/desk.css` (new): SWE 363's final look, moved from `courses/swe363/course.css` with `html.course-swe363` renamed to `html.look-desk` (same specificity), plus the notation face token and lining figures in the Practice chapter strip. `tools/build.py` loads `design/looks/<look>.css` for any `"look"` in course.json (`"ink"` still means `tokens.css`). swe363 and swe326 have `"look": "desk"`; swe316 is unchanged.
- `systems/ui-palette/palette.js`: 48 rules unscoped to `html.look-desk`. The storage key is `u1:<course>:pal`, so swe363 keeps its saved choice. The looks are Classic grey, Dark glass and Workbench; Glass and Sepia are retired, and a saved retired look falls back to Classic grey. The select only shows on desk courses.
- `systems/ui-palette/aglass.css.js`: the scope is `html.look-desk`. The dark blue is replaced with neutral accents and selection. The primary is white glass with a dark label (`--pr-ink`). The backdrop has five lights (blue, teal, amber, violet, rose). One glass material covers every floating surface (`.peek`, `.rd-peek`, toasts, tips, the try cue and tooltips; the tutor and dialogs get a denser fill); Reduce Transparency gets opaque fills.
- `engine/engine.js`: chapter-card glyphs `graph` and `logic`; swe326 `course.json` sets `glyphs` to rev graph and ch11 logic.
- Notation: the face is the reading system's (Atkinson Hyperlegible Next with Noto Sans Math, `--f-nt`). v3 mockups now use `.ntx`, so they no longer clash with `.nt` in `design/notes.css` and the reading system.
- Not rolled out yet: the one-line section chain (it clipped in test_layout, so it was reverted), the phone Back/Next split, moving the phone "Try it" pill, and problem-set part tabs with hidden author ids.

## Round 4 (2026-12-20): Practice cards, Home Continue and Practice, card material
Owner scores before: Dark glass 7/10, Classic grey 5/10, Workbench 5.5/10. His notes: the Practice section cards, the Home Continue card and Practice panel, and flat card backgrounds fail a UI/UX check. Baseline is SWE 363 final (default KEEP 363). Contact sheet: `../v4/contact.png` (rows: SWE 326 before, SWE 326 round 4, SWE 363 round 4; columns: the three looks). Backups: `07-backups/2026-12-20-design-r4/` (outer handover folder).

| Element | Before | Decision and why | Files |
|---|---|---|---|
| Practice section card | kicker, title, a bare truncated question, a red/green dash bar, count, "3 key" text | BLEND: 363 card frame and kicker kept. The question gets a label ("Next" or "Review"), so it reads as the next step, not stray text. The bar becomes a 20 px ring (right, then missed), matching the rail's progress circles; "4 of 6 done" and the one signal sit on a footer line under a hairline, the same footer as 363's problem-set cards. Title no longer reserves two lines (less dead space). Key count has a key mark | `design/qbank.js` (`secCardV2`, `scRing`), `design/looks/desk.css` |
| Key lens on Practice | yellow KEY chip, then "Key questions 8" | TAKE NEW: a key mark in the lens's ink, like the To review and Marked lenses (one chip style, no second label) | `design/qbank.js` (`IC.key`, `lensHTML`) |
| Home Continue bar | one dash per section (13 dashes on rev) | BLEND: 363 segments kept for chapters with up to 8 sections; with 9 or more, one continuous bar with the current section as a lighter band | `desk.css` (`:has(.seg:nth-child(9))`) |
| Home Continue footer | Next line wrapped under the button | KEEP 363 layout, button fixed width, Next line clamped to two lines beside it | `desk.css` |
| Home Practice panel rows | count beside the name, bar between name and description, "217 parts" with an empty bar | BLEND: 363 rows kept. Order is name and count, description and "to review", then the bar last; counts always "d of n" ("0 of 217 parts"); a row with nothing to review gives its description the full width (no orphan word in 363's three-column panel) | `engine/engine.js` (`hRow`), `desk.css` |
| Card material, Dark glass | flat translucent grey (fill .50, no blur), blue wash on Continue | TAKE NEW within 363's material: fill .36 with real backdrop blur 30 px and saturate 175% (desktop; phones and Reduce Transparency keep solid fills), a top-left specular sheen plus a bottom-right refracted catch light, and the capsules' conic rim on every Home and Practice card. Continue's wash is warm white. Backdrop lights shifted to neutral slate, sea, amber, lilac (less blue) | `systems/ui-palette/aglass.css.js` |
| Card material, Classic grey | white on grey, hairline, almost no drop | KEEP 363 white cards, add light from above: a faint lower tone, a heavier lower edge, a two-layer drop | `desk.css` |
| Card material, Workbench | trays let into the mat | KEEP (its doctrine forbids light gradients); it gains the new section footer and ring | none |

Checks: test_layout swe326 and swe363 ERRORS [], test_course swe326 (scratch build) ERRORS [], r3_shoot FLOATING GLASS ERRORS [], swe316 and net343 build.

## Round 5 (2026-12-20): problem-set cards, part tabs, phone bar, author ids
Baseline SWE 363 final (default KEEP 363). Contact sheet: `../v5/contact.png` (desktop before and after, phone before and after; the three looks). Shots tool: `../v5/shoot.py` (seeds the first problem set too). Backups: `07-backups/2026-12-20-design-r5/`.

| Element | Before | Decision and why | Files |
|---|---|---|---|
| Problem-set card (326 "Problem sets", 363 "Booklet sets") | chip, title with two reserved lines, a big "0 of 4 done", a full-width meter, footer "4 parts"; on phones the footer hidden | BLEND: the round 4 section card anatomy. Kicker = the set's kind with the part count right; title takes only the lines it needs; the part to do next with a label ("Next Part d." or "Review" once all are answered); footer under a hairline with the 20 px ring, "3 of 4 done", the one signal, the chevron. Footer kept on phones (it carries the count). Card material from round 4 per look. Mock-final cards unchanged | `design/qbank.js` (`bkCard`), `design/looks/desk.css` |
| Part tabs (326 sheet tabs, 363 booklet strip) | done states a pale tint only; current a thin ring; glass made untried tabs brighter than done ones | TAKE NEW (v3 SPEC "a check on finished parts"): a mark beside the letter (check right, cross missed, dot half or guessed) in the state's ink, so state never rests on tint alone; current = 2 px ring and ink letter; untried tabs muted in every look; 44 px targets on phones | `desk.css` |
| Phone Back/Next bar and "Try it" | already split by `engine/course.css` (equal Back and Next, Try it between them in the bar) | KEEP: measured at 390x844 on every 6th slide of 326 and 363: Back and Next equal width within 4 px, both on screen, Try it never overlaps a button or content | none |
| Author ids | | KEEP: a rendered-UI scan (visible text and tooltips on Home, Practice, every part of every set, one question per chapter, sample slides, desktop and phone) finds no internal ids in 326 or 363 | none |
