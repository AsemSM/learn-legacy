// Checks every count and path that ch8's slides, items and problem sets state (ex-7-5-1, ex-7-5-2, ex-7-5-client,
// ex-7-5-watch). Run: node courses/swe326/ch8/_verify/keys.js   (prints "ALL OK" or the failures)
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '../../../..');
const TG = new Function(fs.readFileSync(root + '/systems/test-graph/engine.js', 'utf8') + '\nreturn TGE;')();
let bad = 0; const eq = (name, got, want) => { const g = JSON.stringify(got), w = JSON.stringify(want); if (g !== w) { bad++; console.log('FAIL ' + name + '\n  got  ' + g + '\n  want ' + w) } else console.log('ok   ' + name) };
const edges = s => s.split(',').map(x => x.trim()).filter(Boolean).map(x => x.split('-'));
const sortP = L => L.map(p => p.join(',')).sort();

/* --- static checks: the same search as widgets.js ch8_find --- */
function find(cg, q) {
  const G = cg.G, c = cg.calls, succ = {}, out = []; G.nodes.forEach(n => succ[n] = []); G.edges.forEach(e => succ[e[0]].push(e[1]));
  const src = q.from === 'start' ? G.init : G.nodes.filter(n => c[n] === q.from), dst = n => c[n] === q.to, av = n => c[n] === q.avoid;
  src.forEach(s => { if (q.avoidAll && av(s)) return; (function go(p) { const last = p[p.length - 1]; succ[last].forEach(m => {
    if (m === p[0] && p.length > 1) { if (dst(m)) out.push(p.concat([m])); return }
    if (p.indexOf(m) >= 0) return; if (dst(m)) out.push(p.concat([m])); if (!av(m)) go(p.concat([m])) }) })([s]) });
  return out }
const SQ = { 1: { from: 'start', to: 'write', avoid: 'open', avoidAll: true }, 2: { from: 'start', to: 'close', avoid: 'open', avoidAll: true }, 3: { from: 'close', to: 'write', avoid: 'open' },
  4: { from: 'open', to: 'close', avoid: 'write' }, 5: { from: 'close', to: 'close', avoid: 'open' }, 6: { from: 'open', to: 'open', avoid: 'close' } };
const A = { G: { nodes: [1, 2, 3, 4, 5, 6], edges: [[1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [5, 3], [4, 6]], init: [1], final: [6] }, calls: { 1: 'open', 2: 'write', 5: 'write', 6: 'close' } };
const B = { G: { nodes: [1, 2, 3, 4, 5, 6, 7, 8], edges: [[1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 8], [5, 6], [5, 7], [6, 3], [7, 3]], init: [1], final: [8] }, calls: { 1: 'open', 4: 'write', 5: 'write', 7: 'close', 8: 'close' } };
eq('graph (a) static, rules 1..6', [1, 2, 3, 4, 5, 6].map(r => sortP(find(A, SQ[r]))), [[], [], [], ['1,3,4,6'], [], []]);
eq('graph (b) static, rules 1..6', [1, 2, 3, 4, 5, 6].map(r => sortP(find(B, SQ[r]))), [[], [], ['7,3,4', '7,3,5'], [], ['7,3,4,8', '7,3,5,7'], []]);
const CL = { G: { nodes: ['1', '2', '3', '4', '5', '6', '7'], edges: edges('1-2, 2-3, 2-4, 3-4, 4-5, 5-6, 6-5, 5-7'), init: ['1'], final: ['7'] }, calls: { 1: 'open', 3: 'write', 4: 'close', 6: 'write', 7: 'close' } };
eq('client static, must rules', [1, 2, 3, 5, 6].map(r => sortP(find(CL, SQ[r]))), [[], [], ['4,5,6'], ['4,5,7'], []]);
eq('client static, rule 4', sortP(find(CL, SQ[4])), ['1,2,4', '1,2,4,5,7']);

/* --- tropical FSM coverage (slide cover-fsm, check-cover, items) --- */
const T = { nodes: ['TD', 'TS', 'SE', 'MH', 'H'], edges: [['TD', 'TS'], ['TS', 'TD'], ['TD', 'SE'], ['TS', 'SE'], ['TS', 'H'], ['H', 'TS'], ['H', 'SE'], ['MH', 'SE'], ['MH', 'H'], ['H', 'MH']], init: ['TD'], final: ['SE'] };
const TT = { NC: [['TD', 'TS', 'H', 'MH', 'SE']], EC: [['TD', 'TS', 'TD', 'SE'], ['TD', 'TS', 'H', 'MH', 'H', 'TS', 'SE'], ['TD', 'TS', 'H', 'SE'], ['TD', 'TS', 'H', 'MH', 'SE']],
  EPC: [['TD', 'TS', 'TD', 'SE'], ['TD', 'TS', 'SE'], ['TD', 'TS', 'H', 'TS', 'TD', 'TS', 'H', 'SE'], ['TD', 'TS', 'H', 'MH', 'H', 'MH', 'SE'], ['TD', 'TS', 'H', 'MH', 'H', 'SE'], ['TD', 'TS', 'H', 'MH', 'H', 'TS', 'H', 'TS', 'SE']] };
for (const c of ['NC', 'EC', 'EPC']) { const s = TG.satisfies(T, TT[c], c), m = TG.minimal(T, TT[c], c); eq('storm ' + c + ' set covers and is minimal', [s.ok, m.minimal, TG.tr(T, c).length], [true, true, { NC: 5, EC: 10, EPC: 16 }[c]]) }
eq('storm minimum tests EC, EPC', [TG.minimumSize(T, 'EC', { maxLen: 12 }).size, TG.minimumSize(T, 'EPC', { maxLen: 12 }).size], [4, 6]);

/* --- 7.5 Q1 BoundedQueue2, capacity 2: simulate the queue --- */
function enq(s) { if (s.size === 2) return null; const e = s.el.slice(); e[s.back] = 'obj'; return { el: e, size: s.size + 1, front: s.front, back: (s.back + 1) % 2 } }
function deq(s) { if (s.size === 0) return null; const e = s.el.slice(); e[s.front] = null; return { el: e, size: s.size - 1, front: (s.front + 1) % 2, back: s.back } }
const id = s => '' + s.size + s.front + s.back, seen = {}, qE = [], todo = [{ el: [null, null], size: 0, front: 0, back: 0 }];
while (todo.length) { const s = todo.shift(); if (seen[id(s)]) continue; seen[id(s)] = s;
  [[enq, 'enQueue'], [deq, 'deQueue']].forEach(([f, n]) => { const t = f(s); if (t) { qE.push(id(s) + '-' + id(t)); todo.push(t) } }) }
eq('7.5 Q1 (b) all states 4*3*2*2', 4 * 3 * 2 * 2, 48);
eq('7.5 Q1 (c) reachable', Object.keys(seen).sort(), ['000', '011', '101', '110', '200', '211']);
eq('7.5 Q1 (c) size/front/back fix elements', Object.keys(seen).sort().map(k => JSON.stringify(seen[k].el)), ['[null,null]', '[null,null]', '["obj",null]', '[null,"obj"]', '["obj","obj"]', '["obj","obj"]']);
const Q1 = { nodes: ['000', '101', '200', '110', '011', '211'], edges: edges('000-101, 101-200, 101-011, 200-110, 011-110, 110-211, 110-000, 211-101'), init: ['000'], final: [] };
eq('7.5 Q1 (e) edges = simulation', Q1.edges.map(e => e.join('-')).sort(), qE.slice().sort());
const q1walk = ['000', '101', '200', '110', '211', '101', '011', '110', '000'];
eq('7.5 Q1 (f) one walk takes all 8 transitions', new Set(q1walk.slice(1).map((n, i) => q1walk[i] + '-' + n)).size, 8);
eq('7.5 Q1 (f) every step is an edge', q1walk.slice(1).every((n, i) => qE.indexOf(q1walk[i] + '-' + n) >= 0), true);

/* --- 7.5 Q2 thermostat --- */
const th = {}; ['W', 'S'].forEach(d => ['L', 'H'].forEach(t => { const k = d + t; th[k] = { advance: (d === 'W' ? 'S' : 'W') + t, up: d + 'H', down: d + 'L' } }));
const thE = []; Object.keys(th).forEach(k => ['advance', 'up', 'down'].forEach(m => thE.push(k + '-' + th[k][m])));
eq('7.5 Q2 (b) 12 transitions match the set graph', thE.slice().sort(), edges('WL-WH, WH-WL, SL-SH, SH-SL, WL-SL, SL-WL, WH-SH, SH-WH, WL-WL, WH-WH, SL-SL, SH-SH').map(e => e.join('-')).sort());
const calls = ['down', 'up', 'up', 'advance', 'up', 'down', 'down', 'advance', 'advance', 'up', 'advance', 'down']; let st = 'WL'; const took = new Set();
calls.forEach(m => { const n = th[st][m]; took.add(st + '-' + n + ':' + m); st = n });
eq('7.5 Q2 (c) the 12-call test takes 12 different transitions', took.size, 12);

/* --- Watch: changeTime on groups (slide watch-row, set ex-7-5-watch) --- */
function ct(h, m, b) { if (b === 'up') { m++; if (m >= 60) { m = 0; h++; if (h > 12) h = 1 } } else { m--; if (m < 0) { m = 59; h--; if (h <= 0) h = 12 } } return [h, m] }
const grp = (h, m) => h === 12 && m === 0 ? 'G0' : h === 12 ? 'G1' : 'G2';
const wE = new Set(); for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m++) ['up', 'down'].forEach(b => { const r = ct(h, m, b); const a = grp(h, m), z = grp(r[0], r[1]); if (a !== z) wE.add(a + '-' + z + ':' + b) });
eq('Watch row: six edges between groups', [...wE].sort(), ['G0-G1:up', 'G0-G2:down', 'G1-G0:down', 'G1-G2:up', 'G2-G0:up', 'G2-G1:down']);
eq('Watch counts', [1440 * 1440 * 1440 * 3, 3 * 3 * 3 * 3, 3 + 3 + 3, 9 * 2 + 9 * 3], [8957952000, 81, 9, 45]);

console.log(bad ? bad + ' FAILED' : 'ALL OK');
