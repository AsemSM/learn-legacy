# The petrol look (db321)

Files: `design/looks/petrol.css`, `design/fonts-petrol.html` (Google Fonts link), `courses/db321/course.css` (only the home drawing).
Turned on by `"look": "petrol"` in course.json. Demo course for trying things: `courses/pddemo1`.

The idea: a flat drafting sheet, deep petrol ink and one yellow marker. The marker means "this is the point" or "you are here".
Do not use it for decoration. No boxes round text, no shadows, no labels on parts that read well without one.

## Tokens
Both themes are defined at the top of petrol.css. Take colours only from these.
- Text `--ink --text --muted`, surfaces `--bg --side --card --soft`, lines `--line --line2 --line-ctl` (controls).
- `--accent` links and marks, `--fill` with `--fill-ink` the one filled button, `--mark` with `--mark-ink` the marker, `--good --bad`.
- Figures: `--fk-ink ink2 hair paper a b ok hit mark domain` (each colour also has `-fill`), `--fk-f-label --fk-f-note --fk-f-mono`.

## What a chapter may use
- `key`: the whole sentence is marked. Put `<mark>` round a few words and only those are marked.
- `<div class="fig-wide">` round a slide's figure: it goes under the text at full width instead of beside it.
- `table.plain`, and `tr.hit` for the row the text talks about.
- Quick check: `qfig` + `qafter` for a figure (beside the options on a wide screen, between question and options on a phone),
  `idea` for the general idea after the answer.
- A figure shorter than the window stays in view while longer text scrolls (the engine adds `.fig-stick` by itself).

## Flags in course.json
- `home.layout: "split"`: the home page with the petrol panel and chapter rows.
- `qb.sure`: Sure / Not sure before the result (keys S and U) for multiple choice, pick all, and true or false with one statement.
  Right but not sure stays in To review. Records: `cf` is `s` or `u`, `gs` is 1 for not sure.
- `qb.think`: the "Think first" switch, off until the student turns it on (key O shows the options).
- `qb.flow`: feedback as one explanation: your pick (`miss[i].why`, else `whyNot[i]`), the right one (`why`), then `idea`.
- `qb.pages`: Practice as pages: chapters, sections, questions, with one filter box.
- Question field `idea` (HTML, optional): the general idea with a different small example.
- Keys: A to F pick, T and F for true or false, S, U, O, arrows, Esc goes up one page.

## Good to know
- The outline starts folded below 1480 px so the text gets its width; the student's own choice is remembered.
- Any look may ship its own `design/fonts-<look>.html`; the build uses it when it exists.
