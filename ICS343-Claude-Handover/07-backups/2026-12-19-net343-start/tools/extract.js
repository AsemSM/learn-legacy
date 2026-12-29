/* Runs chapter packages in node with a stub DOM and prints what the build needs: the slides (as data),
   the AFTER hook names, the widget-note keys, the calculator ops with their docs, the book questions and the
   tutor scope. usage: node tools/extract.js <packages.json>   where packages.json = [{id, file}]
   Each file holds one `U1.chapter(id, meta, function(K){...})` call, exactly as it is packed.
   An entry {id, file, system:true} holds one packed `U1.system(id, meta, function(K){...})` call instead; for it the
   output is {kinds:[{name, label, render, answerText, keyText}]}: what the system registered with K.kind. */
'use strict';
const fs = require('fs'), vm = require('vm');
const list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));

function stub() {
  const P = new Proxy(function () {}, {
    get: (t, k) => k === Symbol.toPrimitive ? (() => '') : k === 'then' ? undefined : k === 'length' ? 0 : P,
    apply: () => P, construct: () => P, set: () => true, has: () => true
  });
  return P;
}
function hash(s) { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) | 0; return (x >>> 0).toString(16); }
function esc(x) { return String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function plain(h) { return String(h || '').replace(/<[^>]*>/g, ' '); }

const out = {};
for (const { id, file, system } of list) {
  const P = stub();
  const store = {};
  const sandbox = {
    console, Math, JSON, Date, Object, Array, String, Number, RegExp, Error, TypeError, isNaN, isFinite, parseInt, parseFloat, Promise, Symbol, Map, Set,
    document: P, navigator: P, location: P, history: P, MathJax: undefined,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
    requestAnimationFrame: () => 0, cancelAnimationFrame: () => 0, setTimeout: () => 0, clearTimeout: () => 0, setInterval: () => 0, clearInterval: () => 0,
    getComputedStyle: () => P, MutationObserver: function () { return { observe() {}, disconnect() {} }; }, ResizeObserver: function () { return { observe() {}, disconnect() {} }; },
    Element: function () {}, HTMLElement: function () {}, Node: function () {}, CSS: { supports: () => false }
  };
  sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
  let got = null, err = null;
  const K = { esc, plain, lead: (ok, l, t) => l + ' ' + (t || ''), predict() {}, typeCheck() {}, stepPlayer() {}, typeset() {}, use: () => ({}) };
  sandbox.U1 = { chapter: (cid, meta, fn) => { try { got = fn(K); } catch (e) { err = e; } } };
  if (system) {
    const kinds = [];
    const SK = Object.assign({}, K, { kind: (name, spec) => { kinds.push({ name: String(name), label: spec && spec.label || '', render: !!(spec && typeof spec.render === 'function'),
      answerText: !!(spec && typeof spec.answerText === 'function'), keyText: !!(spec && typeof spec.keyText === 'function') }); } });
    let ran = false;
    sandbox.U1 = { system: (sid, meta, fn) => { ran = true; try { fn(SK); } catch (e) { err = e; } }, chapter: () => { err = new Error('a system file called U1.chapter'); } };
    try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file, timeout: 20000 }); }
    catch (e) { err = e; }
    if (!err && !ran) err = 'U1.system was never called';
    out[id] = err ? { error: String(err && err.stack || err).split('\n').slice(0, 4).join(' | ') } : { kinds };
    continue;
  }
  try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file, timeout: 20000 }); }
  catch (e) { err = e; }
  if (err || !got) { out[id] = { error: String(err && err.stack || err || 'the chapter function returned nothing').split('\n').slice(0, 4).join(' | ') }; continue; }
  const S = got.S || [];
  const slides = S.map((s, k) => ({
    k, s: s.s, t: s.t || '', h: s.h || '', q: s.q || '', a: ('a' in s) ? s.a : null,
    kind: s.kind || '', oh: s.o ? hash(s.o.join('|')) : null, no: s.o ? s.o.length : 0, after: s.after || '', finish: !!s.finish, hero: !!s.hero,
    id: s.id || '', src: typeof s.src === 'string' ? s.src : '', fields: Object.keys(s),
    prose: ['idea', 'ex', 'key'].map(f => typeof s[f] === 'string' ? s[f] : '').join('\n')
  }));
  const ops = {};
  Object.keys(got.OPS || {}).forEach(k => { const f = got.OPS[k]; if (typeof f === 'function') ops[k] = (got.OPDOC && got.OPDOC[k]) || f.doc || ''; });
  out[id] = {
    lesson: { name: got.LESSON && got.LESSON.name, crumb: got.LESSON && got.LESSON.crumb, key: got.LESSON && got.LESSON.key, sections: (got.LESSON && got.LESSON.sections) || [],
      keyPoints: ((got.LESSON && got.LESSON.keyPoints) || []).length },
    slides, after: Object.keys(got.AFTER || {}), notes: Object.keys(got.NOTES || {}), ops,
    qb: (got.QB || []).map(q => ({ id: q.id, sec: q.sec, kind: q.kind, imp: !!q.imp, src: typeof q.src === 'string' ? q.src : '', prompt: typeof q.prompt === 'string' ? q.prompt : '', fig: !!q.fig })),
    qbInfo: got.QB_INFO || null, scope: typeof got.SCOPE === 'string' ? got.SCOPE.length : 0
  };
}
process.stdout.write(JSON.stringify(out));
