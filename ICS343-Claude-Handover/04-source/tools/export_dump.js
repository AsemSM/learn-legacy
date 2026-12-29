/* Helper for tools/export_md.py: runs packed chapters (same stub DOM as tools/extract.js) and prints their full
   data as JSON: LESSON, every slide with all its plain fields, QB, QB_INFO, NOTES (widget notes), OPDOC, SCOPE.
   usage: node tools/export_dump.js <packages.json>   where packages.json = [{id, file}] */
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
function esc(x) { return String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function plain(h) { return String(h || '').replace(/<[^>]*>/g, ' '); }
function clean(v, depth) {          // keep strings, numbers, booleans, arrays and plain objects; drop functions
  if (depth > 8) return null;
  if (v == null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return v;
  if (typeof v === 'function') return undefined;
  if (Array.isArray(v)) return v.map(x => { const c = clean(x, depth + 1); return c === undefined ? null : c; });
  if (typeof v === 'object') { const o = {}; for (const k of Object.keys(v)) { const c = clean(v[k], depth + 1); if (c !== undefined) o[k] = c; } return o; }
  return undefined;
}
const out = {};
for (const { id, file } of list) {
  const P = stub(), store = {};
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
  try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file, timeout: 20000 }); } catch (e) { err = e; }
  if (err || !got) { out[id] = { error: String(err && err.stack || err || 'no chapter returned') }; continue; }
  out[id] = { LESSON: clean(got.LESSON, 0), S: clean(got.S || [], 0), QB: clean(got.QB || [], 0), QB_INFO: clean(got.QB_INFO, 0),
    NOTES: clean(got.NOTES || {}, 0), OPDOC: clean(got.OPDOC || {}, 0),
    OPS: Object.keys(got.OPS || {}).filter(k => typeof got.OPS[k] === 'function').reduce((o, k) => (o[k] = got.OPS[k].doc || '', o), {}),
    SCOPE: typeof got.SCOPE === 'string' ? got.SCOPE : '' };
}
process.stdout.write(JSON.stringify(out));
