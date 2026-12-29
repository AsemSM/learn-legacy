/* ch12 keys: every value the slides and the problem sets state, recomputed with the test-logic engine and the twins.
   run: node courses/swe326/ch12/_verify/keys.js   (prints "ALL n CHECKS PASS" or the failures) */
const path = require('path');
const { E, trace, twins } = require(path.resolve(__dirname, '../../../../systems/test-logic/_verify/load.js'));
const W = require('./twins.js')(trace);
let n = 0; const fails = [];
const eq = (a, b, m) => { n++; const A = JSON.stringify(a), B = JSON.stringify(b); if (A !== B) fails.push(m + '\n   got ' + A + '\n   want ' + B); };
const same = (x, y, m) => { n++; if (!E.equiv(x, y).equal) fails.push(m + ': ' + x + ' vs ' + y); };
const TF = r => r.map(v => (v ? 'T' : 'F')).join('');

/* ---------- 8.1.6 ---------- */
const P6 = '(a ∨ b) ∧ c';
same(E.det(P6, 'a').final, '¬b ∧ c', '8.1.6 p_a'); same(E.det(P6, 'b').final, '¬a ∧ c', '8.1.6 p_b'); same(E.det(P6, 'c').final, 'a ∨ b', '8.1.6 p_c');
eq(E.pairs(P6, 'a', 'GACC'), [[3, 7]], '8.1.6 GACC a'); eq(E.pairs(P6, 'b', 'GACC'), [[5, 7]], '8.1.6 GACC b');
eq(E.pairs(P6, 'c', 'GACC').length, 9, '8.1.6 GACC c'); eq(E.pairs(P6, 'c', 'CACC').length, 9, '8.1.6 CACC c');
eq(E.pairs(P6, 'c', 'RACC'), [[1, 2], [3, 4], [5, 6]], '8.1.6 RACC c');
eq(E.pairs(P6, 'c', 'RACC', { infeasible: [2, 3, 6] }).length, 0, '8.1.6 RACC c infeasible without rows 2, 3, 6');
eq(E.pairs(P6, 'c', 'CACC', { infeasible: [2, 3, 6] }), [[1, 4], [5, 4]], '8.1.6 CACC c still feasible');
const run816 = i => trace.run(W.p816, i);
eq(run816({ x: 3, y: 5, done: true, list: 'Rat Cat Dog', str: 'Cat' }).preds['1'].value, true, '8.1.6 PC true');
eq(run816({ x: 0, y: 7, done: true, list: 'Red White', str: 'Blue' }).preds['1'].value, false, '8.1.6 PC false');
/* 8.1 Q6: CC with two tests */
const q6a = run816({ x: 3, y: 5, done: true, list: 'Rat Cat Dog', str: 'Cat' }), q6b = run816({ x: 5, y: 3, done: false, list: 'Red White', str: 'Blue' });
eq(['a', 'b', 'c'].map(k => q6a.clauses[k].value), [true, true, true], 'Q6 test 1'); eq(['a', 'b', 'c'].map(k => q6b.clauses[k].value), [false, false, false], 'Q6 test 2');

/* ---------- Thermostat ---------- */
const PT = '(a ∨ (b ∧ c)) ∧ d';
const det = { a: '(¬b ∨ ¬c) ∧ d', b: '¬a ∧ c ∧ d', c: '¬a ∧ b ∧ d', d: 'a ∨ (b ∧ c)' };
Object.keys(det).forEach(k => same(E.det(PT, k).final, det[k], 'p_' + k));
console.log('p_a lines', E.det(PT, 'a').lines.join(' | '));
/* else reachability: the negation, and the book's printed form is not equivalent */
same('¬((a ∨ (b ∧ c)) ∧ d)', '¬d ∨ (¬a ∧ (¬b ∨ ¬c))', 'else reachability');
n++; if (E.equiv('¬((a ∨ (b ∧ c)) ∧ d)', '¬c ∨ (¬a ∧ (¬b ∨ ¬d))').equal) fails.push('book form should differ');
const th = (o) => trace.run(twins.thermostat, Object.assign({ setting: 69, thresholdDiff: 5, minLag: 10 }, o));
const row = r => ['a', 'b', 'c', 'd'].map(k => r.clauses[k].value);
const TESTS = {
  pcT: [{ curTemp: 63, override: true, overTemp: 70, timeSinceLastRun: 12 }, 'TTTT', true],
  pcF: [{ curTemp: 63, override: true, overTemp: 70, timeSinceLastRun: 8 }, 'TTTF', false],
  ccF: [{ curTemp: 66, override: false, overTemp: 67, timeSinceLastRun: 8 }, 'FFFF', false],
  c1: [{ curTemp: 63, override: true, overTemp: 65, timeSinceLastRun: 12 }, 'TTFT', true],
  c2: [{ curTemp: 66, override: true, overTemp: 65, timeSinceLastRun: 12 }, 'FTFT', false],
  c3: [{ curTemp: 66, override: true, overTemp: 72, timeSinceLastRun: 12 }, 'FTTT', true],
  c4: [{ curTemp: 66, override: false, overTemp: 72, timeSinceLastRun: 12 }, 'FFTT', false],
  c4book: [{ curTemp: 66, override: false, overTemp: 70, timeSinceLastRun: 12 }, 'FFFT', false],
  c5: [{ curTemp: 63, override: true, overTemp: 70, timeSinceLastRun: 12 }, 'TTTT', true],
  c6: [{ curTemp: 63, override: true, overTemp: 70, timeSinceLastRun: 8 }, 'TTTF', false] };
Object.keys(TESTS).forEach(k => { const [i, r, p] = TESTS[k]; const R = th(i); eq(TF(row(R)), r, 'thermostat ' + k); eq(R.ret, p, 'thermostat ' + k + ' result'); });
/* Table 8.4 rows and duplicates: 8 rows, 6 distinct */
const t84 = ['TTFT', 'FTFT', 'FTTT', 'FFTT', 'FTTT', 'FTFT', 'TTTT', 'TTTF'];
eq(new Set(t84).size, 6, 'Table 8.4 distinct');
t84.forEach((r, i) => { const k = 'abcd'[i >> 1]; const v = {}; 'abcd'.split('').forEach((c, j) => (v[c] = r[j] === 'T'));
  const row = E.table(PT).rows.find(x => 'abcd'.split('').every(c => x.v[c] === v[c])); eq(row.det[k], true, 'Table 8.4 row ' + (i + 1) + ' has ' + k + ' determining'); });
/* the short circuit in the CC tests */
const ccT = th(TESTS.pcT[0]); eq(['b', 'c'].map(k => ccT.clauses[k].evaluated), [false, false], 'all true: b, c skipped');
const ccFR = th(TESTS.ccF[0]); eq(['c', 'd'].map(k => ccFR.clauses[k].evaluated), [false, false], 'all false: c, d skipped');

/* ---------- 8.3.4 ---------- */
const P34 = '(a ∧ b) ∨ c';
['a', 'b', 'c'].forEach(k => console.log('8.3.4 CACC', k, JSON.stringify(E.pairs(P34, k, 'CACC'))));
eq(E.criteria(P34, [2, 3, 4, 6], 'CACC').ok, true, '8.3.4 CACC rows 2,3,4,6');
eq(E.criteria(P34, [1, 3, 4, 5, 8], 'CACC').ok, false, '8.3.4 predicate rows fail CACC');
eq(E.criteria('a ∧ b', [1, 2, 4], 'CACC').ok, false, 'a && b nested PC set fails CACC');
same('a ∧ (b ∨ a)', 'a', '8.3.5 equivalent to A');

/* ---------- exercises ---------- */
const PC5 = 'a ∧ (b ∨ c)';
['a', 'b', 'c'].forEach(k => console.log('Q5 GACC', k, JSON.stringify(E.pairs(PC5, k, 'GACC'))));
eq(E.criteria(PC5, [2, 3, 4, 6], 'GACC').ok, true, 'Q5 T1'); eq(E.criteria(PC5, [1, 3, 4, 8], 'GACC').ok, false, 'Q5 T2 not GACC');
/* Q6 twoPred RACC: z ∧ e */
['z', 'e'].forEach(k => console.log('Q6 RACC', k, JSON.stringify(E.pairs('z ∧ e', k, 'RACC'))));
[[4, 6, 'A', true, true], [6, 4, 'B', false, true], [1, 2, 'B', true, false]].forEach(([x, y, r, z, e]) => { const R = trace.run(twins.twoPred, { x, y }); eq([R.ret, R.clauses.z.value, R.clauses['x+y == 10'].value], [r, z, e], 'twoPred ' + x + ',' + y); });
/* Q7 */
eq(E.criteria('A ∨ B ∨ C', [4, 6, 7, 8], 'GACC').ok, true, 'Q7 GACC set'); eq(E.pairs('A ∨ B ∨ C', 'A', 'RACC'), [[4, 8]], 'Q7 RACC A');
/* Q12 */
const PG = '(g ∧ f) ∨ (g ∧ c) ∨ (f ∧ c)';
['g', 'f', 'c'].forEach(k => console.log('Q12 RACC', k, JSON.stringify(E.pairs(PG, k, 'RACC'))));
eq(E.criteria(PG, [2, 3, 4, 6], 'RACC').ok, true, 'Q12 RACC set {2,3,4,6}');
const gf = (g, f, c) => trace.run(W.gfc, { good: g, fast: f, cheap: c });
[[1, 1, 0], [1, 0, 1], [1, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]].forEach(v => { const R = gf(...v.map(Boolean)); console.log('Q12b', TF(v.map(Boolean)), 'reached', Object.keys(R.preds).map(k => k + ':' + (R.preds[k].value ? 'T' : 'F')).join(' '), 'ret', R.ret); });

/* Q8 patternIndex */
[['brown owl', 'wl'], ['abc', 'a'], ['brown fox', 'dog'], ['ab', 'b'], ['abc', 'abc'], ['abc', 'bc'], ['abab', 'ab']].forEach(([s, p]) => { const R = trace.run(W.patternIndex, { subject: s, pattern: p });
  const rows = JSON.parse(R.vars.rows.value); const by = {}; rows.forEach(r => { const k = r[0]; by[k] = by[k] || new Set(); by[k].add(TF(r.slice(1))); });
  console.log('patternIndex', JSON.stringify(s), JSON.stringify(p), '->', R.ret, Object.keys(by).map(k => k + ':' + [...by[k]].join('/')).join(' ')); });
/* Q9 Quadratic */
['1 2 1', '1 1 1', '', '1 2', 'a b c', '0 0 0', '2 5 2'].forEach(a => { const R = trace.run(W.quadratic, { argv: a }); console.log('quadratic', JSON.stringify(a), R.vars.D && R.vars.D.value, R.out.join(' / '), R.error || ''); });
/* Q10, Q11 TriTyp: search small inputs for every reachable row of every predicate */
const seen = {}; const rng = [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8];
for (const a of rng) for (const b of rng) for (const c of rng) { const R = trace.run(W.triang, { S1: a, S2: b, S3: c }); const rows = JSON.parse(R.vars.rows.value);
  Object.keys(rows).forEach(id => { const k = id + ':' + TF(rows[id]); if (!seen[k]) seen[k] = [a, b, c, R.ret]; }); }
console.log('triang rows', Object.keys(seen).sort((x, y) => parseInt(x) - parseInt(y) || (x < y ? -1 : 1)).map(k => k + '=' + seen[k].join(',')).join('  '));

/* ---------- asserted problem-set values ---------- */
const PI = (s, p) => { const R = trace.run(W.patternIndex, { subject: s, pattern: p }); const rows = JSON.parse(R.vars.rows.value); const by = {}; rows.forEach(r => { (by[r[0]] = by[r[0]] || new Set()).add(TF(r.slice(1))); }); return { ret: R.ret, by }; };
const has = (o, id, r) => !!(o.by[id] && o.by[id].has(r));
let pi = PI('brown owl', 'wl'); eq(pi.ret, 7, 'pi t1'); eq(['9:TT', '9:FF', '11:T', '11:F', '15:T', '15:F', '17:T', '17:F'].every(k => has(pi, ...k.split(':'))), true, 'pi t1 covers PC and CC');
pi = PI('brown fox', 'dog'); eq(pi.ret, -1, 'pi t2'); eq(has(pi, '9', 'TF'), true, 'pi t2 TF');
pi = PI('abab', 'ab'); eq(pi.ret, 0, 'pi abab'); eq(has(pi, '9', 'FT'), true, 'pi abab FT');
pi = PI('aabc', 'ab'); eq(pi.ret, 1, 'pi aabc'); eq(['9:TT', '9:FT', '11:T', '15:T', '15:F', '17:T', '17:F'].every(k => has(pi, ...k.split(':'))), true, 'pi aabc rows');
const Q = a => trace.run(W.quadratic, { argv: a });
eq(Q('1 2 1').out, ['Quadratic: Root 1 = -1.0, Root 2 = -1.0'], 'quad 1 2 1'); eq(Q('1 1 1').out, ['No solution.'], 'quad 1 1 1'); eq(Q('').out, ['Quadratic: Root 1 = 1.5, Root 2 = -2.75'], 'quad none');
const TT = (a, b, c) => { const R = trace.run(W.triang, { S1: a, S2: b, S3: c }); return { ret: R.ret, rows: JSON.parse(R.vars.rows.value) }; };
const TRI = [
 ['5', 'TFF', 0, 4, 5, 4], ['5', 'FFF', 3, 4, 5, 1], ['5', 'TTT', 0, 0, 0, 4], ['5', 'TTF', 0, 0, 5, 4], ['5', 'TFT', 0, 4, 0, 4], ['5', 'FTT', 3, 0, 0, 4], ['5', 'FTF', 3, 0, 5, 4], ['5', 'FFT', 3, 4, 0, 4],
 ['12', 'T', 3, 3, 4, 2], ['12', 'F', 3, 4, 5, 1], ['14', 'T', 3, 4, 3, 2], ['14', 'F', 3, 4, 5, 1], ['16', 'T', 4, 3, 3, 2], ['16', 'F', 3, 4, 5, 1],
 ['18', 'T', 3, 4, 5, 1], ['18', 'F', 3, 3, 4, 2],
 ['20', 'TFF', 1, 2, 3, 4], ['20', 'FTF', 3, 1, 2, 4], ['20', 'FFT', 1, 3, 2, 4], ['20', 'FFF', 3, 4, 5, 1],
 ['28', 'T', 3, 3, 3, 3], ['28', 'F', 3, 3, 4, 2],
 ['30', 'TT', 3, 3, 4, 2], ['30', 'TF', 2, 2, 5, 4], ['30', 'FT', 3, 4, 3, 2],
 ['32', 'TT', 3, 4, 3, 2], ['32', 'TF', 2, 5, 2, 4], ['32', 'FT', 4, 3, 3, 2],
 ['34', 'TT', 4, 3, 3, 2], ['34', 'TF', 5, 2, 2, 4], ['34', 'FT', 2, 2, 5, 4]];
TRI.forEach(([id, r, a, b, c, out]) => { const R = TT(a, b, c); eq([R.rows[id] ? TF(R.rows[id]) : 'unreached', R.ret], [r, out], 'triang ' + id + ' ' + r + ' (' + [a, b, c] + ')'); });
['20:TTF', '20:TFT', '20:FTT', '20:TTT', '30:FF', '32:FF', '34:FF'].forEach(k => { n++; if (seen[k]) fails.push('expected infeasible ' + k); });

console.log(fails.length ? 'FAILURES (' + fails.length + '):\n' + fails.join('\n') : 'ALL ' + n + ' CHECKS PASS');
