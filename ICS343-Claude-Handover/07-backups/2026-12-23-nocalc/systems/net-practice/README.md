# net-practice: `np-grid`, a table with blanks, one mark per blank

The exam's written part is short tables filled by hand. `np-grid` checks each blank, stops at the **first wrong one in the order a student fills the table**, names the slip when the typed value is a known one (`slips`), else asks the cell's own question (`ask`). It never guesses a cause. It runs in test-practice's part frame (paper mode, worked steps, self-mark), so it works in `questions.js` and in a problem set. The filled table is added as the last worked step by itself.

Item shape: `courses/net343/AGENT-START.md`, section "np-grid". Extra fields on `a`: `chain:false` when the blanks don't lean on each other (then every wrong blank is marked at once). Extra on a blank: `tol` (absolute, with `norm:'num'`).
Norms: `text` (case, spaces ignored; inf = ∞), `num` (units after the number and thousands commas ignored, `1/3` allowed), `ip`, `hex` (0x, spaces, colons, leading zeros ignored), `bin`, `set`.
Other honest forms pass by themselves (tests in `_verify/engine.test.js`): powers (`2^16`, `2 × 10^5`), `25k`, `16 million`, `port 2`, `ACK 3`, number words to ten, a value rounded to 3 or more digits when the key is not whole; an address with its `/n` (with `a:[first, first/n]` a wrong `/n` is refused); hex with colons, dots or dashes; sets with `and`, ranges `2-5`, cables either way round (`S3-S1`); paths with arrows, commas, dashes or spaces; `none` = `-` = empty.
API: `use('net-practice').filled(a)` gives the finished table as HTML for a slide. Test: `node systems/net-practice/_verify/engine.test.js`.

## `np-drill`, the same table with new numbers every time
`{id, kind:'np-drill', from:'new', ansFrom:'ours', prompt:'<p>What to do.</p>', a:{gen:'vlsm'}, why:'One line.'}`. The card shows the generated problem, its table and its worked steps; "New numbers" makes the next one at any time. The seed is saved on the record (`r.ds`), so a reload brings back the same problem and the typed values. Right at the first check adds 1 to "solved in a row". Needs `test-practice` and the engine of the generator.
Generators: `block vlsm aggregate` (drill-addr.js), `dijkstra dvround` (drill-route.js), `crcsend crcrecv checksum hamming bitstuff cdma minframe` (drill-code.js), `linedraw lineread tdm limits rsa autokey` (drill-line.js), `ethframe wireorder learntable sptree domains vlanports` (drill-switch.js). Add one with `NPG.add(name, {title, gen(R, seed)})`; the shape is at the top of drill-kit.js, and it needs a second method in `_verify/drill.test.js`.
`use('net-practice').drill(gen, seed)` returns one problem. Test: `node systems/net-practice/_verify/drill.test.js [gen seed]` (300 seeds each, and prints one problem when asked).

## Drawing kinds (draw.js)

`np-wave` draws line codes and `np-tree` draws a shortest path tree, with optional tables. The item shapes are in the comment at the top of `draw.js`.
