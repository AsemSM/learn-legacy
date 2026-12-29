# Guess rows and slide checks: right answer and the misconception behind each wrong choice

Audit of 2026-12-17. JS items re-run in Node 24 (scratch scripts run.js/load.js, deleted after the run; outputs below).
Server, Mongo and React items: right answers come from each chapter's `_verify/KEYS.md` runs (row named) and the
built deck's guess verdicts (Playwright). Full misconception text sits in the source: a comment above each guess,
`whyNot` on each check. `*` = choice rewritten in this audit.

## Guess rows (23)
| Slide | Right (run) | Wrong choices: misconception |
|---|---|---|
| ch4 opener | Average = 22714298.25 | 84.75: text treated as numbers; 090857193: thinks / cannot touch text; NaN: thinks dividing text fails |
| ch4 plus | 310, 33, 123 | *70, 33, 123: left to right, ("3"+5)*2 = 70; 310, 123, 123: joins every + once a string appears; *310, 33, 15: adds 2+3 first (run: "1"+(2+3) = 15). Removed 352 (no mistake gives it) and 13, 6, 6 |
| ch4 switch | Price: 0 | 1.5: switch compares loosely; undefined: misses default; *1.50: loose match plus literal keeps its zero. Removed 2.5 (no mistake gives it) |
| ch4 sort | sort(): 21,34,4,90 | 4,21,34,90: numeric compare; 90,4,21,34: sort() returns a copy; *TypeError: "numbers need a compare function" as a rule. Removed 90,34,21,4 |
| ch4 movie | The Avengers | Infinity War: object copied in; Endgame: reassigning the parameter rebinds the caller |
| ch4 map | 2, undefined, false | 3, Austin, true: brackets act like set(); 3, undefined, false: size counts the property; error: brackets rejected |
| ch4 dates | Thu Jan 25 2018 | Mon Dec 25 2017: months from 1; *Wed Jan 25 2017: wraps month, forgets the year (run: weekday checked); Invalid Date: month 12 rejected. Removed Fri Nov 25 2017 (wrong weekday, no mistake gives it) |
| ch4 display | error, ******** | 5.4%, $123.00, stars: "5.44" converts for toFixed; error, $123.00, stars: try resumes after catch; *5.4%, $123.00: conversion plus finally only on failure. Removed 5.4%, error, stars |
| ch5 count | Count: 1, logs count is 0 | 3/3: setter reads newest value, variable changes at once; 3/0: three calls add three; 1/1: variable changes before the log |
| ch5 acct | The digit 0 | Nothing: every falsy value renders nothing; You owe $0.: && read as "if defined"; error: numbers not allowed in JSX |
| ch5 deps | keeps sending | One: no array confused with []; Two: development double run |
| ch6 middleware order | only /other line | both: app.use runs wherever it sits; nothing: middleware after a route never runs |
| ch6 export removed | None: the page stops first | Hello! then error: imports checked when the line runs; Hello! and Goodbye!: only that call skipped; all three: export list ignored |
| ch6 nonext | keeps waiting | page: Express moves on by itself; 404: stalled chain falls through; 500: missing next() is an error |
| ch6 query | Hello, Doctor Who! | Doctor+Who: + not decoded; Doctor: + ends the value; undefined: value not read |
| ch7 update | Only 100 | all four: updateOne updates every match; only 400: last match; none: $set cannot add a field |
| ch7 three | 200 body null (KEYS W7-N16) | 404: findById signals not found; 400: confused with a bad id; []: confused with find |
| ch7 fok | ok: false status: 404 (KEYS W7-N21) | caught: fetch rejects on 404; ok true 204: successful delete; waits: no body, no response |
| ch7 cursor | Dana, Sue | Greg, Sue: desc read as oldest first; Dana, Sue, Greg: limit(2) forgotten; *Nothing: .in read as needing every value (no student has both fishing and biking). Removed Sue, Dana |
| ch8 weather key | 500 error page | empty values: route renders whatever came back; API's 401: Express passes it through; waits: mixes with no connection |
| ch8 adde | POST, list, no new card (KEYS W8-N19) | no request: something blocks empty fields; form error: 400 reaches the screen; blank page: null crashes render |
| ch8 login | 401 Invalid JWT (KEYS W8-N6) | 201: POST not guarded; Missing X-Auth: null token drops the header; 400: body checked first |
| ch8 delete absent | 204 (KEYS W8-W2) | 404: delete of nothing says not found; 400: malformed id; 500: deleteOne throws on no match |

## Slide checks (42)
All 42 already had a whyNot per wrong option naming a misconception; each was re-read against the rule. Node re-runs:
check-parse 3; check-compare only "10"<"9" true; check-calling "undefined, Maria!"; check-splice 6,7,8,10;
check-strings "I @m Spartacus!"; check-dates "6 30"; check-maps contacts[name].email (A and D throw TypeError, C undefined);
check-errors TypeError; check-json {"a":1,"c":[null]}. Server/DB checks: ch6, ch7, ch8 `_verify/KEYS.md`.
Rewritten (filler options):
- ch5 check-api: "always faster" (no rule behind it) -> *"POST instead of GET would hide the key" (POST bodies thought private).
- ch6 check-http: require("http") (nobody thinks it listens) -> *"None: running node server.js starts it" (running the file = listening).
- ch6 check-npm: "Next to package.json" -> *"node_modules in your home folder" (global read as home folder).

Verdict bug found by the Playwright spot-check: the ch4 sort guess was judged wrong even when right (its choice holds commas, so the panel compared it with the first four console lines). Fixed with `line:1`. Spot-checked right and wrong verdicts: ch4 plus, switch, sort, map, dates, display; ch7 cursor.

## Practice items (questions.js), second pass
- W4-N1: line 1 352 and "3 10" -> 70 (left to right) and "310" (console prints quotes); line 2 15 -> NaN (thinks mixing fails). Node: ("3"+5)*2 = 70, 1+2+3 = 6.
- ch5 key multi-select: "only XML" -> "key can be left out once seen" (API thought to remember callers). W5-N21: "page reloads" -> "React throws" (warning mistaken for error).
- W7-N11: "Sue, Dana" -> "Greg, Sue, Dana" (limit forgotten). ch8 login status: 418 (joke) -> 403 (forbidden vs unauthorized).
