/* Keys for problem sets ex-8-3-8 (patternIndex) and ex-8-3-9 (Quadratic): every test input, the rows it covers and its
   expected output, run on the twins. run: node courses/swe326/ch12/_verify/keys_q8_q9.js */
const path = require('path');
const { trace } = require(path.resolve(__dirname, '../../../../systems/test-logic/_verify/load.js'));
const W = require('./twins.js')(trace);
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const TF = r => r.map(v => (v ? 'T' : 'F')).join('');
/* patternIndex: rows seen per predicate line in one run */
const PI = (s, p) => { const R = trace.run(W.patternIndex, { subject: s, pattern: p }); const by = {};
  JSON.parse(R.vars.rows.value).forEach(r => { (by[r[0]] = by[r[0]] || new Set()).add(TF(r.slice(1))); }); return { ret: R.ret, by }; };
const cover = (tests, want) => want.every(k => { const [id, r] = k.split(':'); return tests.some(t => t.by[id] && t.by[id].has(r)); });
const t1 = PI('brown owl', 'wl'), t2 = PI('brown fox', 'dog'), t3 = PI('abab', 'ab'), t4 = PI('aabc', 'ab');
ok(t1.ret === 7, 't1 returns 7'); ok(t2.ret === -1, 't2 returns -1'); ok(t3.ret === 0, 't3 returns 0'); ok(t4.ret === 1, 't4 returns 1');
const PC = ['9:TT', '9:FF', '11:T', '11:F', '15:T', '15:F', '17:T', '17:F'];
ok(cover([t1], PC), 'PC by t1 alone');
ok(['9:TT', '9:FF', '11:T', '11:F', '15:T', '15:F', '17:T', '17:F'].every(k => cover([t1], [k])), 't1 rows');
ok(!cover([t1], ['9:TF']), 't1 never reads b false');
ok(cover([t2], ['9:TT', '9:TF', '11:F']) && !cover([t2], ['11:T']), 't2 rows');
ok(cover([t3], ['9:TT', '9:FT', '11:T', '15:T', '15:F', '17:F']) && !cover([t3], ['17:T']), 't3 rows');
ok(cover([t4], ['9:TT', '9:FT', '11:T', '15:T', '15:F', '17:T', '17:F']) && !cover([t4], ['11:F']), 't4 rows');
ok(cover([t1, t2], PC.concat(['9:TF'])), 'CC by t1, t2');
ok(cover([t1, t2, t3], PC.concat(['9:TF', '9:FT'])), 'CoC by t1, t2, t3');
ok(cover([t2, t4], ['9:TT', '9:TF', '9:FT', '11:T', '11:F', '15:T', '15:F', '17:T', '17:F']), 'CACC by t2, t4');
/* an empty pattern throws at line 11 */
let threw = false; try { const R = trace.run(W.patternIndex, { subject: 'abc', pattern: '' }); threw = !!R.error; } catch (e) { threw = true; } ok(threw, 'empty pattern throws');
/* Quadratic */
const Q = a => trace.run(W.quadratic, { argv: a });
const pv = (R, id) => R.preds[id] ? (R.preds[id].value ? 'T' : 'F') : '-';
const q = { '1 1 1': ['T', 'T', 'F', 'No solution.'], '': ['F', 'F', 'T', 'Quadratic: Root 1 = 1.5, Root 2 = -2.75'], '1 2 1': ['T', 'F', 'T', 'Quadratic: Root 1 = -1.0, Root 2 = -1.0'],
  'a b c': ['T', 'F', 'T', 'Quadratic: Root 1 = 1.5, Root 2 = -2.75'] };
Object.keys(q).forEach(a => { const R = Q(a), w = q[a]; ok(pv(R, '12') === w[0] && pv(R, '48') === w[1] && pv(R, '35') === w[2], 'quad rows ' + JSON.stringify(a) + ' got ' + pv(R, '12') + pv(R, '48') + pv(R, '35'));
  ok(R.out[R.out.length - 1] === w[3], 'quad out ' + JSON.stringify(a) + ': ' + R.out.join(' / ')); });
ok(Q('1 1 1').vars.D.value === -3, 'D = -3'); ok(Q('').vars.D.value === 1156, 'D = 1156');
console.log(fails.length ? 'FAILURES (' + fails.length + '):\n' + fails.join('\n') : 'ALL ' + n + ' CHECKS PASS');
