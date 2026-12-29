# Booklet sets: the format (for content agents)

Part 1 of the final is one unfamiliar web app (screen, sequence diagram, file structure, code), 15 minutes to study
it, then 50 MCQ that all refer to it with the booklet open. A booklet set trains exactly that: one app and 8 to 15
questions on it. Practice shows the booklet on the left (on top on phones) and the questions on the right.

## Files
One folder per set: `courses/swe363/booklets/<set-id>/` (lowercase words joined by hyphens). The build packs every
folder that has a `booklet.js` when course.json has `"qb": {"booklets": true}`. Demo: `booklets/job-portal/`.

- `booklet.js` sets `BOOKLET = {title, intro, booklet: {...}}`.
  - `intro`: one or two sentences shown under the title (HTML allowed).
  - `booklet`: the options of `WL.booklet` (systems/web-live/README.md): `files` (`{'client/src/App.jsx': code, ...}`),
    `server`, `seed` (`{Job: [{_id: 7, ...}]}`), `views`, `hosts`, `path`, `variants`, `open`, `db`, `lanes`.
  - `trace: true` adds "Trace the data": after an action it follows the request's value through every layer
    (React props or state, URL, `req.params` with its type, `Number()`, the query, the result, the response, the
    state set afterwards), each row linked to its line. Use it whenever the questions turn on values and types.
  - Variants that change one line: build them from the base file with `.replace(...)` (see the demo) so they never drift.
- `questions.js` holds `QB.push({...}, ...)` in the chapter item format (kinds mcq, multi, tf, fill, order, ...;
  `o`, `a`, `why`, `whyNot`, `imp` + `keyWhy`, `from:'new'`, `form`, `src`, `ansFrom`). No `sec`.
  Ids are `B-<set-id>-1`, `B-<set-id>-2`, ... and never change once shipped (progress is saved by id).

## Pointing into the booklet
In a prompt, option or why, `<span data-wl="line:server/routes/jobs.js:13">line 13 of routes/jobs.js</span>` shows
and highlights that line (hover previews, click keeps it; on a phone it scrolls up to the booklet).
Also `lines:client/src/JobCard.jsx:9-12` and `msg:2` (the second request in the sequence diagram). The file may be
its tail (`routes/jobs.js`); the build fails on a file the booklet does not have.
Line numbers count from the first code line (a leading blank line in a template string is dropped).

## Writing the questions
- Spread over the exam families: exact value and type, status codes and what `fetch` does with them, a failure
  traced through the layers, the fix, "what if this line is removed", "which of these run".
- Vary the key's position; give every wrong option a `whyNot`.
- Every key is checked by running the set's real code: Node 24, `npm i express@5 mongoose mongodb-memory-server` in
  `<set>/_verify/`, a `verify.js` that loads `booklet.js` and logs results to `_verify/KEYS.md` (copy the demo's).
  Delete `_verify/node_modules` and the MongoDB binary cache (`~/.cache/mongodb-binaries`) afterwards.
- Plain English, no em dashes, no slide numbers.

## Checking
`python -P tools/build.py swe363 --only ch4,ch5,ch6,ch7` prints `booklet sets: <id> (<n> questions)` and warns when a
set has fewer than 8 or more than 15. Open Practice: the set is a card under "Booklet sets" and a row on the home card.

## Mock finals
A mock final is a booklet set with `mock: true` in `BOOKLET` (`BOOKLET = {mock: true, title, intro, booklet: {...}}`), shown
only when course.json has `"qb": {"booklets": true, "mocks": true}`. It runs like the real final (design/mockexam.js): a start
screen, 15 minutes with the booklet alone, then all the questions on one page for 120 minutes with the booklet beside them and
an answer sheet (numbers, A to D bubbles, flags). Nothing is marked until the student submits or the time runs out; then the
page shows the score out of the number of questions, the right answer, why, and why not the others. A mock is a card under
"Mock finals" in Practice and a row on the home card; it never counts in Practice. Demo: `booklets/mock-demo/` (5 questions).

- A paper with no booklet and no reading part: `booklet: {system: 'net-practice', exam: {minutes: 120, note: '...'}}`. It may mix `mcq`
  (marks per question in `mk`, 1 by default) with written tables (`np-grid`, one mark per blank, part marks), each with a `fig` and
  a `topic` for the result. Generator and example: `courses/net343/_tools/mocks.js`.
- About 50 questions (the build warns outside 40 to 60), every one `kind:'mcq'` with a single key `a` (an option index);
  the build stops on anything else. Spread the key over A to D.
- Ids, `why`, `whyNot`, data-wl links and the key check by running the code are exactly as for a booklet set above.
- `slideId:'<chapter>:<slide id>'` (for example `'ch6:params'`, the `id` of a slide in that chapter's content.js) links a missed
  question to its home slide in the review. The build stops on a slideId that is not a slide of the course. Give one to every question.
- Results are saved per device under `<course key>:mock`; changing a shipped mock's questions does not break them.
