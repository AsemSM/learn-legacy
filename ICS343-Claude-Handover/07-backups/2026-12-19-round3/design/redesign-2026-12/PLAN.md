# Corrections that can ship now, and the plan for Direction A

Timing first: the SWE 326 final is on 21 December (deck 11's announcement), three days from now. Before it, only corrections that cannot break a page should ship, and the SWE 326 views should be built straight on Direction A's component rules so nothing is restyled twice. The token switch for SWE 363 and SWE 316 can follow at any quiet moment; neither course has an exam pending.

## 1. Corrections (small, safe, no redesign)

Each is one rule or one value, owned by one file, and testable. Back up the file to `07-backups/<date>-ux/` first (START-HERE rule).

| # | Fix | File | Audit | Risk |
|---|---|---|---|---|
| C1 | Classic grey dark: also set `--glass:color-mix(in srgb,#141518 76%,transparent)` in the classic dark blocks, so the bars stop being navy | `systems/ui-palette/palette.js` | 2 | none; one token |
| C2 | Control boundaries: `input.in, select.in` border from `var(--line)` to a new `--line-ctl` (#8B8D98 light, #696E77 dark, 3.3:1 and 3.7:1) | `design/lesson.css` (token in both theme blocks) | 3 | none |
| C3 | Dark muted: `--muted` #8F949B to #A9AEB5 (keeps the graphite hue; Lc about 55 at minimum) or #B0B4BA (Lc 61); then re-run `test_ux.py` R1 | `design/lesson.css`, palette classic dark | 4 | low; check the highlighter and chips still read |
| C4 | Script focus: `[tabindex="-1"]:focus:not(:focus-visible){outline:none}` and pass `{focusVisible:false}` where `mockexam.js` and `qbank.js` focus headings | `design/lesson.css`, `design/mockexam.js` (4 calls), `design/qbank.js` (1 call) | 6 | low |
| C5 | Tracked capitals off in Practice and booklet labels: drop `text-transform` and `letter-spacing` at the scanner lines, keep weight 600 and 13 px | `design/lesson.css` L705, L1168, L1398, L1531; `engine/course.css` L260, L276, L288, L337 | 7 | none |
| C6 | "Tutor · this slide" to two elements ("Tutor", then "This slide" muted) | `design/tutor2.js` | 7 | none |
| C7 | Strip overflow cue: soft end fade (`mask-image`) on the Practice chapter strip and the question number strip, plus `scroll-snap` | `design/lesson.css` | 5 | none; already UX-BACKLOG remaining 2 |
| C8 | Code on phones: `pre.code{white-space:pre;overflow-x:auto}` inside questions and checks, with the same end fade | `design/lesson.css` | 10 | low; run test_layout at 390 |
| C9 | Lining figures: `font-variant-numeric:lining-nums` after every `font:` shorthand on prose and titles, so Georgia offline stops bouncing numbers | `design/lesson.css` | 1 (part) | none |
| C10 | Phone bottom bar: Back and Next each `flex:1`, Next on the right | `design/lesson.css` (.nav at max-width 600) | 14 | low |
| C11 | Hide author ids ("W5-N1") from the question header and rail for students; keep them in the find box and tooltips | `design/qbank.js` render | 12 | low |
| C12 | Booklet screen frame: show the first screen on open (or a one-line "Pick a version to load the screen") | booklet renderer in `design/qbank.js` | 13 | check first: may be a load-order bug |

C1 to C9 are the "ship tonight" set. C10 to C12 touch behaviour and go with the next UX batch.

## 2. Direction A, token first

### Files
1. **New `design/tokens.css`**, loaded first by `tools/build.py` (line 605, before `lesson.css`). It defines the Direction A names (`--canvas --subtle --sunken --border --border-strong --text --body --muted --accent ...`, spacing `--s1..--s10`, radii `--r-ctl --r-box`, type roles) under `html.look-ink`, from `redesign-2026-12/tokens.css`.
2. **Alias layer, not a rename.** In the same file, under `html.look-ink`, map the old names to the new ones: `--bg:var(--canvas); --side:var(--subtle); --soft:var(--sunken); --line:var(--border); --ink:var(--text); --text:var(--body); --muted:var(--muted); --fill:var(--accent) ...`. Every existing rule in `lesson.css`, `course.css`, systems and chapters keeps working, and only courses with the class change.
3. **`design/lesson.css`**, in passes, each its own commit: radii to `var(--r-ctl)` and `var(--r-box)`; shadows off content; one focus ring; spacing literals to the Carbon steps (a codemod: 10 to 12, 14 to 16, 18 to 16, 20 to 24, 28 to 32). Literal-to-token replacement only, no layout changes.
4. **`design/fonts.html`**: for `look-ink` courses the build skips the Google Fonts link (offline-safe); other courses keep it until they opt in.
5. **`design/figures.js`** (figure kit) and the new systems (`systems/test-graph`, `systems/test-logic`, `systems/test-practice`, owned by their agents): read colours and strokes from the tokens only (`--text`, `--muted`, `--accent`, `--use`, `--bad`), labels in the UI face at 13 px minimum, no frames. Send their owners the component rules in `DIRECTIONS.md` (figures, truth tables, code listings, problem sets, sketch pad) rather than editing their files.
6. **`systems/ui-palette/palette.js`**: looks become token sets for any course (`html[data-pal="sepia"].look-ink` instead of `html.course-swe363[...]`), the select moves from the top bar into the contents sheet and the course page, Classic grey stays the default. Dark glass keeps its own file.

### Gating
- `course.json` gets `"look": "ink"`; the build adds `look-ink` to `<html>` next to `course-<id>` and `lay-wide`.
- Order: SWE 326 first (new, nothing to regress), then SWE 363, then SWE 316, each after its own walk. ICS 343 last or never.
- Backward compatible: a course without the key builds byte for byte as today, which `tests/test_course.py` on swe316 and swe363 confirms.

### Tests
- `python -P tools/build.py <course>` then `python -P tests/test_layout.py <course>` at the three sizes (`ERRORS []` required) and `python -P tests/test_course.py <course>`, for swe326, swe363 and swe316 after each pass.
- `tests/test_ux.py` (RULES R1 to R7) on each course; extend it with:
  - R8 offline: block `http*` in Playwright, assert the prose `font-family` resolves without a web font and that no `fonts.googleapis.com` link exists in `look-ink` builds.
  - R9 control boundary: every visible `input`, `select`, `textarea` border at 3:1 or better against its background.
  - R10 radii: computed `border-radius` of visible chrome in {0, 2, 4, 6, 10, 999}.
  - R11 APCA: muted text under 14 px at Lc 60 or better in both themes (port `tools/contrast.py`'s `apca()`).
- Before and after walk with the existing scratch `walk.py` pattern (home, reading slide, live panel, quick check, Practice, question, booklet, mock, tutor), shots into `08-publish/design/`, compared side by side like `shots/compare/`.

### What SWE 363 gains
C1 to C12 fix its dark bars, controls, contrast, capitals, strips, phone code and focus; Direction A then gives it the offline face, one radius and focus system and the calmer Practice home (the chapter list once, rows instead of three card styles), with no content edits.
