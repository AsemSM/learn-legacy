# web-live handoff (2026-12-16)

Build is clean; all edits are complete (no half-edited files). README.md is current.

Done and verified:
- Forms (inline, rows, split, exchange, sequence, booklet views), design pass, linked prose, hosts/hidden, dom-mode ES modules, `WL.guess`.
- Mongoose query builder and update counts; Database view (`db`); never-ended responses (`_verify/test_noend.py`).
- Batch 1+2: `jwt-simple` (114/114 vs npm), `bcryptjs` cdnjs build (8/8), localStorage/sessionStorage (+ `storage` line), `requests[].headers`.
- `.b-multi` full-width rule; split stacking (side by side only at 720 px or more). `test_layout` for ch4-6 is green.
- Batch 3: react-router-dom 6 (memory-backed, address bar), react-bootstrap plus the book's Bootstrap link, LinkContainer, time-ago (6654/6654 vs npm), StrictMode check.
- Booklet `path`, `variants` (including `server:false`); a react page's own entry `<script>` is not fetched.
- Test results: browser 74/74, edge cases 19/19, libraries (`test_libs.py`) all ok, test_figures green on the demo.

Open (not started):
- The full swe363 `test_figures` run lists 10 ch8 slides: 9 too tall (up to 4352 px) and token-storage with 3 control kinds. They are new ch8 content. Not yet checked whether a web-live cause is involved (for example stacked split panels or the step strip).
- Router back/forward buttons: the API exists (frame message `{wl:'hist', dir}`), but there is no UI because it would add control kinds.
- Lead to confirm on the live artifact: the CSP allows stylesheets from cdnjs (Bootstrap) and scripts from jsdelivr (the @remix-run/router build, the bcryptjs fallback).
- To rerun the npm comparisons, reinstall `_verify/e5`: `npm i express@5 morgan cors mongoose mongodb-memory-server jwt-simple bcryptjs javascript-time-ago@2`.
