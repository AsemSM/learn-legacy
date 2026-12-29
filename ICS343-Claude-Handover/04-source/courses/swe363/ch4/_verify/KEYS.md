# ch4 Practice keys, verified by running

Every item's code was run in a fresh Node 24.13.0 process by `node practice-keys.js` (full output in `keys-run.txt`,
time zone Asia/Riyadh). One line per item: id, what ran, output, key.

| id | what ran | output | key |
|---|---|---|---|
| W4-N1 | `"3" + 5 * 2`; `1 + 2 + "3"` | 310 / 33 | parts 310, 33 |
| W4-N2 | book findAverage on `["90","85","71","93"]` | Average = 22714298.25 | option 3 |
| W4-N3 | `3 == "3"`, `3 === "3"`, `null == undefined`, `"2" < "12"`, `NaN === NaN` | true false true false false | options 2 and 5 |
| W4-N4 | `parseFloat("3.2 C") + parseInt("   1.7")` | 4.2 | option 2 |
| W4-N5 | `!!v` for "false", 0, " ", [], NaN, null, "0" | true false true true false false true (NaN prints as null in JSON) | "false", " ", [], "0" |
| W4-N6 | `if (score = "50")` then score = 100 | 100 | option 4 |
| W4-N7 | else-if chain with >= 60 first, score 95 | D | option 1 |
| W4-N8 | `switch ("5")` with `case 5:` and default | other | option 3 |
| W4-N9 | grocery switch, item "milk" | drinks 1, dairy 1, others 0 | drinks, dairy |
| W4-N10 | `true \|\| 20 <= 18 ? 10 : 15` | 10 | option 2 |
| W4-N11 | `console.log(sayHello("Sam"))`, sayHello only logs | Hello, Sam! / undefined | option 4 |
| W4-N12 | A declaration above; B let expression above; C const arrow above; D expression below | A 5; B ReferenceError; C ReferenceError; D 5 | option 3 ("A and D") |
| W4-N13 | push(8) then pop() on [2,4,6] | 4 8 2,4,6 | option 1 |
| W4-N14 | `[90,4,21,34].sort()` then `sort((a,b) => b - a)` | 21,34,4,90 / 90,34,21,4 | parts 2, 3 |
| W4-N15 | each call on a fresh `[3,1,2]` | map, filter, slice, forEach unchanged; sort, splice changed | options 2, 4, 5, 6 |
| W4-N16 | book giveBonus on [79,85,60,93] | Average is 79.25 / New average is 84.25 | option 2 |
| W4-N17 | book changeMovie | The Avengers | option 3 |
| W4-N18 | game getter/setter: `winner()`, `winner`, `matchDate(d)`, `matchDate = d` | TypeError not a function; Serena Williams; TypeError not a function; date set (Thu Jun 09 2016) | F T F T |
| W4-N19 | Map contacts: get().email, ["Dave"].email, .Dave.email, get()["email"] | dave@yahoo.com; TypeError; TypeError; dave@yahoo.com | options 1 and 4 |
| W4-N20 | delete students["Braden"]; Object.keys length | 3 | option 3 |
| W4-N21 | "As you wish.": substr(3,3), substring(3,6), substring(3) | you / you / you wish. | parts 3, 2, 3 |
| W4-N22 | `new Date(2017,12,25).toDateString()`; getDay, getDate of (2016,0,30) | Thu Jan 25 2018 / 6 / 30 | parts 4, 3, 3 |
| W4-N23 | `Math.floor(Math.random() * 10) + 2`, 1,000,000 draws | min 2, max 11, all integers | option 1 |
| W4-N24 | test() whose catch throws "oops!!!", then "done" | try / catch / finally / uncaught oops!!! (exit 1; after and done absent) | order as listed |
| W4-N25 | displayValues(2.89, "hot dog") | 2.9% / error / ******** | option 1 |

Slide checks (same script): check-parse 3; check-compare only `"10" < "9"` true; check-calling undefined, Maria!;
check-splice 6,7,8,10; check-maps contacts[name].email works, name.email undefined, contacts.name.email TypeError;
check-strings I am Spartacus!; check-dates 6 30; check-errors TypeError; check-gradebook 987 Braden TypeError line then
checked BRADEN (full run: 123 Tiara: 84.8 B / checked TIARA / 444 Lee: Error: Must supply at least one score. /
checked LEE / 987 Braden: TypeError: Score 'cat' is not an integer. / checked BRADEN).

Wrong options were argued once each; none is defensible. W4-N10 was changed from the book's values (false, 20 gives 15
under both readings of the precedence) to true, 20, so the two readings give different answers (10 vs true).
No key rests on a disputed point (see BOOK-ERRATA.md).

## Option pass (2026-12-16)
Answer positions were spread (checks + single-answer Practice: A 5, B 6, C 7, D 5) and weak distractors replaced
with real misconceptions; all re-run with `node practice-keys.js` (see keys-run.txt):
- check-strings now `s.replace("am","was"); console.log(s.replace("a","@"))`: I @m Spartacus!
- check-maps new distractor `contacts.get(name).email` on a plain object: TypeError: contacts.get is not a function.
- check-splice distractor 8,7,10 = reading splice(0, 2) as "to index 2 inclusive"; check-errors distractor ReferenceError.
- W4-N13 distractor `4 8 2,4,6,8` (pop not removing); run shows n is 2,4,6 (length 3).
- W4-W1 (fixit): bug version prints Average = 22714298.25 and makes global i (typeof number); fixed version
  (`let i`, `parseInt(scores[i])`) prints Average = 84.75, no global i.
- W4-W2 (written): model try/catch/finally prints "Average = 84.75 / done" for [90,85,71,93] and
  "TypeError: Score 'cat' is not an integer. / done" for [60,"cat",70].
