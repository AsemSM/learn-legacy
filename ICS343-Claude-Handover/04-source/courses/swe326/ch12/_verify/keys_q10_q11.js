/* ch12 keys for book exercises 8.3 Q10 and Q11 (TriTyp triang()), checked with the trace twin (twins.js, listing in
   triang.txt) and the test-logic engine. Run: node courses/swe326/ch12/_verify/keys_q10_q11.js [--write]
   Prints "ALL n CHECKS PASS"; with --write it also writes courses/swe326/booklets/ex-8-3-10 and ex-8-3-11. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../../..');
const { E, trace } = require(path.join(ROOT, 'systems/test-logic/_verify/load.js'));
const W = require('./twins.js')(trace);
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const TF = r => r.map(v => (v ? 'T' : 'F')).join('');
const run = (a, b, c) => { const R = trace.run(W.triang, { S1: a, S2: b, S3: c }); return { ret: R.ret, rows: JSON.parse(R.vars.rows.value), lines: R.lines }; };
const PREDS = ['5', '12', '14', '16', '18', '20', '28', '30', '32', '34'];
const OR = ['5', '20'], AND = ['30', '32', '34'];
const pval = (id, r) => OR.includes(id) ? r.some(Boolean) : AND.includes(id) ? r.every(Boolean) : r[0];

/* ---------- the listing matches the twin's line numbers ---------- */
const LIST = fs.readFileSync(path.join(__dirname, 'triang.txt'), 'utf8').split(/\r?\n/);
ok(LIST.length === 39 && JSON.stringify(W.triang.src) === JSON.stringify(LIST), 'twin src is the listing');
ok(/if \(Side1 <= 0/.test(LIST[4]) && /if \(Side1 == Side2\)/.test(LIST[11]) && /triOut == 0/.test(LIST[17]) && /Side1\+Side2 <= Side3/.test(LIST[19]) &&
  /triOut > 3/.test(LIST[27]) && /triOut == 1/.test(LIST[29]) && /triOut == 2/.test(LIST[31]) && /triOut == 3/.test(LIST[33]), 'predicates on lines 5, 12, 18, 20, 28, 30, 32, 34');

/* ---------- reachability (part b) and its input-only form (part d), by brute force ---------- */
const RNG = []; for (let i = -2; i <= 9; i++) RNG.push(i);
const seen = {};
const P = (a, b, c) => a > 0 && b > 0 && c > 0;
const tri = (a, b, c) => (a === b ? 1 : 0) + (a === c ? 2 : 0) + (b === c ? 3 : 0);
const E1 = (a, b, c) => a === b && a !== c, E2 = (a, b, c) => a === c && a !== b, E3 = (a, b, c) => b === c && a !== b;
const REACH_IN = {
  '5': () => true, '12': P, '14': P, '16': P, '18': P,
  '20': (a, b, c) => P(a, b, c) && a !== b && a !== c && b !== c,
  '28': (a, b, c) => P(a, b, c) && (a === b || a === c || b === c),
  '30': (a, b, c) => P(a, b, c) && (E1(a, b, c) || E2(a, b, c) || E3(a, b, c)),
  '32': (a, b, c) => P(a, b, c) && ((E1(a, b, c) && a + b <= c) || E2(a, b, c) || E3(a, b, c)),
  '34': (a, b, c) => P(a, b, c) && ((E1(a, b, c) && a + b <= c) || (E2(a, b, c) && a + c <= b) || E3(a, b, c)) };
const REACH_T = { /* with triOut, t = value after line 17 */
  '20': (a, b, c, t) => P(a, b, c) && t === 0, '28': (a, b, c, t) => P(a, b, c) && t !== 0,
  '30': (a, b, c, t) => P(a, b, c) && t !== 0 && !(t > 3),
  '32': (a, b, c, t) => P(a, b, c) && t !== 0 && !(t > 3) && !(t === 1 && a + b > c),
  '34': (a, b, c, t) => P(a, b, c) && t !== 0 && !(t > 3) && !(t === 1 && a + b > c) && !(t === 2 && a + c > b) };
for (const a of RNG) for (const b of RNG) for (const c of RNG) {
  const R = run(a, b, c), t = tri(a, b, c);
  PREDS.forEach(id => { const got = id in R.rows; ok(got === REACH_IN[id](a, b, c), 'reach ' + id + ' at ' + [a, b, c]);
    if (REACH_T[id]) ok(got === REACH_T[id](a, b, c, t), 'reach with triOut ' + id + ' at ' + [a, b, c]);
    if (got) seen[id + ':' + TF(R.rows[id])] = true; });
  if (P(a, b, c)) { ok([0, 1, 2, 3, 6].includes(t), 'triOut values ' + [a, b, c]);
    ok((t === 0) === (a !== b && a !== c && b !== c) && (t === 6) === (a === b && b === c) && (t === 1) === E1(a, b, c) && (t === 2) === E2(a, b, c) && (t === 3) === E3(a, b, c), 'triOut cases ' + [a, b, c]); }
}
/* infeasible rows (part f, g; Q11 c): never seen in the search, and the reasons in the text are algebra */
const INF = ['20:TTF', '20:TFT', '20:FTT', '20:TTT', '30:FF', '32:FF', '34:FF'];
INF.forEach(k => ok(!seen[k], 'expected infeasible ' + k));
const FEAS = { '5': ['TTT', 'TTF', 'TFT', 'TFF', 'FTT', 'FTF', 'FFT', 'FFF'], '20': ['TFF', 'FTF', 'FFT', 'FFF'], '30': ['TT', 'TF', 'FT'], '32': ['TT', 'TF', 'FT'], '34': ['TT', 'TF', 'FT'] };
['12', '14', '16', '18', '28'].forEach(id => (FEAS[id] = ['T', 'F']));
Object.keys(FEAS).forEach(id => FEAS[id].forEach(r => ok(seen[id + ':' + r], 'feasible ' + id + ':' + r)));
/* engine: p_c of the multi-clause shapes */
ok(E.equiv(E.det('a ∨ b ∨ c', 'a').final, '¬b ∧ ¬c').equal, 'p_a of a or b or c');
ok(E.equiv(E.det('a ∧ b', 'a').final, 'b').equal && E.equiv(E.det('a ∧ b', 'b').final, 'a').equal, 'p_c of a and b');
ok(JSON.stringify(E.pairs('a ∨ b ∨ c', 'a', 'CACC')) === '[[4,8]]', 'CACC pair for a in a or b or c');

/* ---------- per-predicate values (Q10 e, f, g): [line, row, S1, S2, S3, expected] ---------- */
const VAL = [
  ['5', 'TFF', 0, 4, 5, 4], ['5', 'FTF', 3, 0, 5, 4], ['5', 'FFT', 3, 4, 0, 4], ['5', 'FFF', 3, 4, 5, 1],
  ['12', 'T', 3, 3, 4, 2], ['12', 'F', 3, 4, 5, 1], ['14', 'T', 3, 4, 3, 2], ['14', 'F', 3, 4, 5, 1], ['16', 'T', 4, 3, 3, 2], ['16', 'F', 3, 4, 5, 1],
  ['18', 'T', 3, 4, 5, 1], ['18', 'F', 3, 3, 4, 2],
  ['20', 'TFF', 1, 2, 3, 4], ['20', 'FTF', 3, 1, 2, 4], ['20', 'FFT', 1, 3, 2, 4], ['20', 'FFF', 3, 4, 5, 1],
  ['28', 'T', 3, 3, 3, 3], ['28', 'F', 3, 3, 4, 2],
  ['30', 'TT', 3, 3, 4, 2], ['30', 'TF', 2, 2, 5, 4], ['30', 'FT', 3, 4, 3, 2],
  ['32', 'TT', 3, 4, 3, 2], ['32', 'TF', 2, 5, 2, 4], ['32', 'FT', 4, 3, 3, 2],
  ['34', 'TT', 4, 3, 3, 2], ['34', 'TF', 5, 2, 2, 4], ['34', 'FT', 2, 2, 5, 4],
  ['5', 'TTT', 0, 0, 0, 4], ['5', 'TTF', 0, 0, 5, 4], ['5', 'TFT', 0, 4, 0, 4], ['5', 'FTT', 3, 0, 0, 4]];
VAL.forEach(([id, r, a, b, c, out]) => { const R = run(a, b, c); ok(R.rows[id] && TF(R.rows[id]) === r && R.ret === out, 'value ' + id + ' ' + r + ' (' + [a, b, c] + ') got ' + (R.rows[id] ? TF(R.rows[id]) : 'unreached') + ' ' + R.ret); });

/* ---------- Q11 test sets: coverage computed from the runs ---------- */
const SETS = {
  PC: [[0, 4, 5], [3, 4, 5], [1, 2, 3], [3, 3, 3], [3, 3, 4], [2, 2, 5], [3, 4, 3], [4, 3, 3]],
  CC: [[0, 4, 5], [3, 0, 5], [3, 4, 0], [3, 4, 5], [1, 2, 3], [3, 1, 2], [1, 3, 2], [3, 3, 3], [3, 3, 4], [2, 2, 5], [3, 4, 3], [2, 5, 2], [4, 3, 3], [5, 2, 2]],
  CoC: [[0, 0, 0], [0, 0, 5], [0, 4, 0], [0, 4, 5], [3, 0, 0], [3, 0, 5], [3, 4, 0], [3, 4, 5], [1, 2, 3], [3, 1, 2], [1, 3, 2], [3, 3, 3], [3, 3, 4], [2, 2, 5], [3, 4, 3], [2, 5, 2], [4, 3, 3], [5, 2, 2]] };
SETS.CACC = SETS.CC;
const cov = set => { const s = {}; set.forEach(t => { const R = run(...t); Object.keys(R.rows).forEach(id => (s[id] = s[id] || new Set()).add(TF(R.rows[id]))); }); return s; };
const need = {
  PC: id => [true, false].map(v => rows => [...rows].some(r => pval(id, [...r].map(x => x === 'T')) === v)),
  CC: id => { const k = FEAS[id][0].length, f = []; for (let i = 0; i < k; i++) for (const v of 'TF') f.push(rows => [...rows].some(r => r[i] === v)); return f; },
  CoC: id => FEAS[id].map(r => rows => rows.has(r)),
  CACC: id => { const k = FEAS[id][0].length; if (k === 1) return ['T', 'F'].map(r => rows => rows.has(r));
    const R = OR.includes(id) ? ['TFF', 'FTF', 'FFT', 'FFF'] : ['TT', 'TF', 'FT']; return R.map(r => rows => rows.has(r)); } };
Object.keys(SETS).forEach(cr => { const s = cov(SETS[cr]); PREDS.forEach(id => need[cr](id).forEach((f, i) => ok(s[id] && f(s[id]), cr + ' set misses requirement ' + i + ' of line ' + id))); });
/* minimality of the PC set: dropping any test loses a requirement */
SETS.PC.forEach((t, k) => { const s = cov(SETS.PC.filter((_, j) => j !== k)); ok(PREDS.some(id => !(s[id] && need.PC(id).every(f => f(s[id])))), 'PC set not minimal without ' + t); });
const OUT = {}; SETS.CoC.forEach(t => (OUT[t.join()] = run(...t).ret));
const exp = { '0,0,0': 4, '0,0,5': 4, '0,4,0': 4, '0,4,5': 4, '3,0,0': 4, '3,0,5': 4, '3,4,0': 4, '3,4,5': 1, '1,2,3': 4, '3,1,2': 4, '1,3,2': 4, '3,3,3': 3, '3,3,4': 2, '2,2,5': 4, '3,4,3': 2, '2,5,2': 4, '4,3,3': 2, '5,2,2': 4 };
Object.keys(exp).forEach(k => ok(OUT[k] === exp[k], 'expected output ' + k));

console.log(fails.length ? 'FAILURES (' + fails.length + '):\n' + fails.slice(0, 30).join('\n') : 'ALL ' + n + ' CHECKS PASS');
if (fails.length || !process.argv.includes('--write')) process.exit(fails.length ? 1 : 0);

/* =================== write the two problem sets =================== */
const J = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
const tbl = (head, rows) => '<table class="plain"><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table>';
const eq = t => '<p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;margin:6px 0;padding-left:10px;border-left:3px solid var(--fk-hair,#ccc)">' + t + '</p>';
const NAME = { 1: '1 (scalene)', 2: '2 (isosceles)', 3: '3 (equilateral)', 4: '4 (not a triangle)' };
const CODE = LIST.join('\n');
const AFTER = '<p>S1, S2 and S3 stand for Side1, Side2 and Side3. triang returns 1 for scalene, 2 for isosceles, 3 for equilateral and 4 for not a triangle.</p>';
function writeSet(name, b, items) {
  const dir = path.join(ROOT, 'courses/swe326/booklets', name); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'booklet.js'),
    '/* Problem set: ' + b.ex + ' (generated by courses/swe326/ch12/_verify/keys_q10_q11.js --write; edit the generator, not this file). */\n' +
    'BOOKLET={\n title:' + J(b.title) + ',\n intro:' + J(b.intro) + ',\n booklet:{\n' +
    "  system:'test-practice', group:'Problem sets', chapter:'ch12', chip:'Problem set', unit:'part',\n" +
    "  label:'The exercise', hint:'the code, kept open',\n" +
    '  ex:' + J(b.ex) + ", key:'here',\n" +
    "  views:[{kind:'code', title:'Code', name:'triang.java', code:" + J(CODE) + ', start:1, nums:true}],\n' +
    '  after:' + J(AFTER) + '\n }};\n');
  const it = items.map((q, k) => '{' + ['id:' + J('B-' + name + '-' + (k + 1)), 'part:' + J(q.part), "kind:'tp-steps'", "ansFrom:'ours'", 'prompt:' + J(q.prompt), "a:'paper'",
    'steps:[\n  ' + q.steps.map(J).join(',\n  ') + ']', 'why:' + J(q.why)].join(',\n ') + '}').join(',\n\n');
  fs.writeFileSync(path.join(dir, 'questions.js'), '/* Parts of ' + b.ex + ', one item each (generated; see booklet.js). */\nQB.push(\n' + it + '\n);\n');
}
const vrow = (id, r) => { const v = VAL.find(x => x[0] === id && x[1] === r); return [id, r.split('').join(' '), v[2], v[3], v[4], NAME[v[5]]]; };
const VH = ['Line', 'Row', 'S1', 'S2', 'S3', 'Expected'];

const Q10 = [
 { part: 'a', prompt: '<p>List all predicates in the triang() method. Index them by the line numbers in the program listing.</p>',
   steps: [
    'Scan the listing for decisions: every <code>if</code> and every <code>else if</code>. The two plain <code>else</code> lines (23 and 36) hold no predicate of their own.',
    'Copy each condition exactly, with its line number. The condition that starts on line 20 runs on to line 21; index it by its first line, 20.',
    'There are ten predicates:' + tbl(['Line', 'Predicate'], [['5', 'Side1 &lt;= 0 || Side2 &lt;= 0 || Side3 &lt;= 0'], ['12', 'Side1 == Side2'], ['14', 'Side1 == Side3'], ['16', 'Side2 == Side3'], ['18', 'triOut == 0'],
      ['20', 'Side1+Side2 &lt;= Side3 || Side2+Side3 &lt;= Side1 || Side1+Side3 &lt;= Side2'], ['28', 'triOut &gt; 3'], ['30', 'triOut == 1 &amp;&amp; Side1+Side2 &gt; Side3'], ['32', 'triOut == 2 &amp;&amp; Side1+Side3 &gt; Side2'], ['34', 'triOut == 3 &amp;&amp; Side2+Side3 &gt; Side1']])],
   why: 'Ten predicates, on lines 5, 12, 14, 16, 18, 20, 28, 30, 32 and 34.' },
 { part: 'b', prompt: '<p>Compute reachability for each of triang()\'s predicates. You may abbreviate the input variables as S1, S2, and S3.</p>',
   steps: [
    'A reachability condition is what a run must satisfy to arrive at a line. Line 5 is the first decision, so every run reaches it: its condition is True.',
    'Line 8 returns when the predicate on line 5 is true, so lines 12 to 18 are reached only when it is false. Call that condition P, all three sides positive:' + eq('P:  S1 &gt; 0 ∧ S2 &gt; 0 ∧ S3 &gt; 0'),
    'Line 20 is inside the block of the if on line 18, so it also needs that predicate true. Line 25 returns from that block, so line 28 needs it false:' + eq('20:  P ∧ triOut = 0\n28:  P ∧ triOut ≠ 0'),
    'Lines 30, 32 and 34 are an else-if chain: each is reached only when every earlier condition in the chain was false.',
    'The full answer, with triOut the value after line 17:' + tbl(['Line', 'Reachability condition'], [['5', 'True'], ['12, 14, 16, 18', 'P'], ['20', 'P ∧ triOut = 0'], ['28', 'P ∧ triOut ≠ 0'], ['30', 'P ∧ triOut ≠ 0 ∧ ¬(triOut &gt; 3)'],
      ['32', 'P ∧ triOut ≠ 0 ∧ ¬(triOut &gt; 3) ∧ ¬(triOut = 1 ∧ S1 + S2 &gt; S3)'], ['34', 'P ∧ triOut ≠ 0 ∧ ¬(triOut &gt; 3) ∧ ¬(triOut = 1 ∧ S1 + S2 &gt; S3) ∧ ¬(triOut = 2 ∧ S1 + S3 &gt; S2)']])],
   why: '5: True; 12 to 18: P (all sides positive); 20: P ∧ triOut = 0; 28: P ∧ triOut ≠ 0; 30, 32, 34 add the negations of the earlier conditions in the else-if chain.' },
 { part: 'c', prompt: '<p>Many of the reachability predicates contain an internal variable (triOut). Resolve the internal variable in terms of input variables. That is, determine what values the input variables need to have to give triOut each possible value.</p>',
   steps: [
    'Read how triOut is built: line 11 sets it to 0, then line 13 adds 1 when S1 = S2, line 15 adds 2 when S1 = S3, and line 17 adds 3 when S2 = S3.',
    'Two equal pairs force the third: S1 = S2 and S1 = S3 give S2 = S3. So either no pair is equal, exactly one pair is, or all three are.',
    'Add up each case: no pair gives 0; only S1 = S2 gives 1; only S1 = S3 gives 2; only S2 = S3 gives 3; all three give 1 + 2 + 3 = 6. The values 4 and 5 can never occur.',
    'triOut after line 17 (all sides positive):' + tbl(['triOut', 'Inputs'], [['0', 'S1 ≠ S2 ∧ S1 ≠ S3 ∧ S2 ≠ S3'], ['1', 'S1 = S2 ∧ S1 ≠ S3'], ['2', 'S1 = S3 ∧ S1 ≠ S2'], ['3', 'S2 = S3 ∧ S1 ≠ S2'], ['6', 'S1 = S2 = S3']]) +
    '<p>Lines 22 to 37 then overwrite it with the answer: 4 on line 7 when a side is not positive, and otherwise 1, 2, 3 or 4 as decided on lines 20 to 37.</p>'],
   why: 'After line 17: 0 all different; 1 only S1 = S2; 2 only S1 = S3; 3 only S2 = S3; 6 all equal. 4 and 5 never occur, so triOut &gt; 3 means all three sides equal.' },
 { part: 'd', prompt: '<p>Rewrite the reachability predicates by solving for triOut. That is, the reachability predicates should be completely in terms of the input variables.</p>',
   steps: [
    'Replace each triOut test by its input condition from part (c). triOut = 0 means all sides different; triOut ≠ 0 means some pair is equal; triOut &gt; 3 means all three are equal.',
    'Name the three "exactly one pair equal" cases:' + eq('E1:  S1 = S2 ∧ S1 ≠ S3     (triOut = 1)\nE2:  S1 = S3 ∧ S1 ≠ S2     (triOut = 2)\nE3:  S2 = S3 ∧ S1 ≠ S2     (triOut = 3)'),
    'Line 30: some pair equal but not all three, so exactly one pair: P ∧ (E1 ∨ E2 ∨ E3).',
    'Line 32 also needs ¬(E1 ∧ S1 + S2 &gt; S3). Distribute it over E1 ∨ E2 ∨ E3: E1 survives only with S1 + S2 ≤ S3, while E2 and E3 are untouched. Line 34 does the same for E2.',
    'The full answer, with P = S1 &gt; 0 ∧ S2 &gt; 0 ∧ S3 &gt; 0:' + tbl(['Line', 'Reachability in inputs only'], [['5', 'True'], ['12, 14, 16, 18', 'P'], ['20', 'P ∧ S1 ≠ S2 ∧ S1 ≠ S3 ∧ S2 ≠ S3'], ['28', 'P ∧ (S1 = S2 ∨ S1 = S3 ∨ S2 = S3)'], ['30', 'P ∧ (E1 ∨ E2 ∨ E3)'],
      ['32', 'P ∧ ((E1 ∧ S1 + S2 ≤ S3) ∨ E2 ∨ E3)'], ['34', 'P ∧ ((E1 ∧ S1 + S2 ≤ S3) ∨ (E2 ∧ S1 + S3 ≤ S2) ∨ E3)']])],
   why: '20: all positive and all different; 28: all positive, some pair equal; 30: exactly one pair equal; 32 and 34 drop the pairs already caught by 30 and 32.' },
 { part: 'e', prompt: '<p>Find values for each predicate to satisfy predicate coverage (PC).</p>',
   steps: [
    'For each predicate: first meet its reachability from part (d), then choose values that make the predicate true, then false. Give the expected return value too.',
    'Line 5 is reached by everything: a zero side makes it true, (3, 4, 5) makes it false. Lines 12, 14, 16 need positive sides and one chosen pair equal or not.',
    'Line 20 needs all sides positive and different. (1, 2, 3) makes 1 + 2 ≤ 3 true; (3, 4, 5) makes all three sums too large, so false.',
    'Lines 30 to 34 need exactly one pair equal. Pick the pair the line tests and make the sum either exceed the third side (true) or not (false); a run with a different pair reaches the line with triOut wrong, which also makes it false.',
    tbl(VH.concat([]), [].concat(...['5', '12', '14', '16', '18', '20', '28', '30', '32', '34'].map(id => {
      const T = { '5': 'TFF', '20': 'TFF', '30': 'TT', '32': 'TT', '34': 'TT' }[id] || 'T', F = { '5': 'FFF', '20': 'FFF', '30': 'TF', '32': 'TF', '34': 'TF' }[id] || 'F';
      return [vrow(id, T), vrow(id, F)]; })))],
   why: 'Each predicate true and false while reached, for example line 20: (1, 2, 3) true, (3, 4, 5) false; line 30: (3, 3, 4) true, (2, 2, 5) false.' },
 { part: 'f', prompt: '<p>Find values for each predicate to satisfy clause coverage (CC).</p>',
   steps: [
    'For a one-clause predicate, CC is PC, so lines 12, 14, 16, 18 and 28 reuse part (e). The work is on lines 5, 20, 30, 32 and 34.',
    'Line 5, clauses S1 ≤ 0, S2 ≤ 0, S3 ≤ 0: make one side 0 at a time. Each clause is then true once and false twice.',
    'Line 20, clauses S1 + S2 ≤ S3, S2 + S3 ≤ S1, S1 + S3 ≤ S2: make one sum fail at a time with all sides different. Two cannot hold at once: adding S1 + S2 ≤ S3 and S2 + S3 ≤ S1 gives 2·S2 ≤ 0, but S2 &gt; 0 here (the same for any two). So rows TTF, TFT, FTT and TTT are infeasible.',
    'Lines 30, 32, 34, clauses triOut = k and a sum: rows T F and F T cover both clauses. Row F F is infeasible: at line 30 triOut is 2 or 3 when not 1, and S1 = S3 with S1 + S2 ≤ S3 forces S2 ≤ 0 (or S2 = S3 forces S1 ≤ 0). The same argument closes F F on lines 32 and 34.',
    tbl(VH, [vrow('5', 'TFF'), vrow('5', 'FTF'), vrow('5', 'FFT'), vrow('20', 'TFF'), vrow('20', 'FTF'), vrow('20', 'FFT'), vrow('30', 'TF'), vrow('30', 'FT'), vrow('32', 'TF'), vrow('32', 'FT'), vrow('34', 'TF'), vrow('34', 'FT')]) +
    '<p>Lines 12, 14, 16, 18, 28: as in part (e).</p>'],
   why: 'Line 5: (0, 4, 5), (3, 0, 5), (3, 4, 0); line 20: (1, 2, 3), (3, 1, 2), (1, 3, 2); lines 30, 32, 34: the T F and F T rows. F F and two true sums are infeasible.' },
 { part: 'g', prompt: '<p>Find values for each predicate to satisfy correlated active clause coverage (CACC).</p>',
   steps: [
    'One-clause predicates: CACC is PC, so lines 12, 14, 16, 18 and 28 reuse part (e).',
    'Lines 5 and 20 have the shape a ∨ b ∨ c. By the XOR method p<sub>a</sub> = ¬b ∧ ¬c, and likewise for b and c: a clause decides p only when the other two are false. Each pair is a single-true row against F F F.',
    'Lines 30, 32 and 34 have the shape a ∧ b, so p<sub>a</sub> = b and p<sub>b</sub> = a. The pairs are T T with F T (for a) and T T with T F (for b): three rows per predicate.',
    'Check the pairs flip p: on line 5, (0, 4, 5) gives p true and (3, 4, 5) gives p false; on line 30, (3, 3, 4) gives p true and both (3, 4, 3) and (2, 2, 5) give p false there.',
    tbl(VH, [vrow('5', 'TFF'), vrow('5', 'FTF'), vrow('5', 'FFT'), vrow('5', 'FFF'), vrow('20', 'TFF'), vrow('20', 'FTF'), vrow('20', 'FFT'), vrow('20', 'FFF'),
      vrow('30', 'TT'), vrow('30', 'TF'), vrow('30', 'FT'), vrow('32', 'TT'), vrow('32', 'TF'), vrow('32', 'FT'), vrow('34', 'TT'), vrow('34', 'TF'), vrow('34', 'FT')]) +
    '<p>Pairs: lines 5 and 20, each single-true row with F F F; lines 30 to 34, T T with F T and T T with T F. Lines 12, 14, 16, 18, 28: as in part (e).</p>'],
   why: 'Lines 5, 20: the three single-true rows and F F F; lines 30, 32, 34: T T, T F, F T; one-clause lines as PC.' }];

const setTable = set => tbl(['Test', 'S1', 'S2', 'S3', 'Expected', 'Rows it gives'], set.map((t, k) => { const R = run(...t);
  return ['t' + (k + 1), t[0], t[1], t[2], NAME[R.ret], Object.keys(R.rows).sort((x, y) => x - y).map(id => id + ': ' + TF(R.rows[id]).split('').join(' ')).join('; ')]; }));
const Q11 = [
 { part: 'a', prompt: '<p>Complete the test set for predicate coverage (PC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
   steps: [
    'List the requirements: each of the ten predicates true and false, each while reached.',
    'Start with tests that cover many lines at once. (3, 4, 5) makes lines 5, 12, 14, 16 and 20 false and line 18 true. (3, 3, 3) makes 12, 14, 16 and 28 true and 18 false.',
    'Add one test per requirement still open: a zero side for line 5; (1, 2, 3) for line 20 true; (3, 3, 4) for 28 false and 30 true; (2, 2, 5) for 30, 32 and 34 false; (3, 4, 3) for 32 true; (4, 3, 3) for 34 true.',
    'Every value is set, so no "don\'t care" values remain; each test meets the reachability of the lines it is used for. Expected outputs come from following the code.',
    'The full answer, eight tests (removing any one loses a requirement):' + setTable(SETS.PC)],
   why: '(0, 4, 5) 4, (3, 4, 5) 1, (1, 2, 3) 4, (3, 3, 3) 3, (3, 3, 4) 2, (2, 2, 5) 4, (3, 4, 3) 2, (4, 3, 3) 2.' },
 { part: 'b', prompt: '<p>Complete the test set for clause coverage (CC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
   steps: [
    'Start from the PC set: it already gives every one-clause predicate both values.',
    'Line 5 needs S2 ≤ 0 and S3 ≤ 0 true: add (3, 0, 5) and (3, 4, 0).',
    'Line 20 needs S2 + S3 ≤ S1 and S1 + S3 ≤ S2 true, with all sides different: add (3, 1, 2) and (1, 3, 2).',
    'Lines 32 and 34 need their sum clause false while reached: add (2, 5, 2) and (5, 2, 2). Line 30 already has T T, T F and F T.',
    'The full answer, fourteen tests:' + setTable(SETS.CC)],
   why: 'The PC set plus (3, 0, 5), (3, 4, 0), (3, 1, 2), (1, 3, 2), (2, 5, 2), (5, 2, 2).' },
 { part: 'c', prompt: '<p>Complete the test set for combinatorial coverage (CoC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
   steps: [
    'CoC needs every feasible row of every predicate. One-clause lines need T and F; lines 30, 32, 34 need T T, T F, F T (F F is infeasible, part (f) of question 10).',
    'Line 20 needs T F F, F T F, F F T and F F F; the rows with two or three true sums are infeasible, since two of them together force a side ≤ 0.',
    'Line 5 needs all eight rows, and all are feasible: each side can be 0 or positive on its own. Add (0, 0, 0), (0, 0, 5), (0, 4, 0) and (3, 0, 0) to the CC set.',
    'The full answer, eighteen tests:' + setTable(SETS.CoC)],
   why: 'The CC set plus (0, 0, 0), (0, 0, 5), (0, 4, 0), (3, 0, 0); infeasible: line 20 with two or more true sums, and F F on lines 30, 32, 34.' },
 { part: 'd', prompt: '<p>Complete the test set for correlated active clause coverage (CACC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
   steps: [
    'Take the rows from question 10 (g): one-clause lines T and F; lines 5 and 20 the three single-true rows and F F F; lines 30, 32, 34 the rows T T, T F and F T.',
    'Check which tests already give them: the CC set has every one of these rows, so no test is added.',
    'Check the pairs flip each predicate: on line 32, (3, 4, 3) gives T T and p true, (4, 3, 3) gives F T and (2, 5, 2) gives T F, both p false.',
    'The full answer, the same fourteen tests as CC:' + setTable(SETS.CACC)],
   why: 'The fourteen CC tests also satisfy CACC here.' }];
writeSet('ex-8-3-10', { ex: 'Book exercise 8.3, question 10', title: 'Exercise 8.3, question 10: TriTyp, from reachability to CACC values',
  intro: 'triang() classifies a triangle from its three sides. The listing is written out here, numbered from the method header. The authors keep this answer for instructors, so it is worked out here.' }, Q10);
writeSet('ex-8-3-11', { ex: 'Book exercise 8.3, question 11', title: 'Exercise 8.3, question 11: TriTyp, complete test sets',
  intro: 'Complete test sets for triang(): every value filled in, every test reaching the lines it is for, and the expected output. Running the tests is replaced here by stating the expected output. Worked out here.' }, Q11);
console.log('wrote ex-8-3-10 (' + Q10.length + ' parts), ex-8-3-11 (' + Q11.length + ' parts)');
