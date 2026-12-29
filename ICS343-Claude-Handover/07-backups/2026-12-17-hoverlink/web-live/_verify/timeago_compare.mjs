// react-time-ago / javascript-time-ago: the web-live 'round' English formatter against javascript-time-ago 2.6 (npm).
// usage: node timeago_compare.mjs   (needs e5/node_modules/javascript-time-ago)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
import TimeAgo from './e5/node_modules/javascript-time-ago/index.js';
import en from './e5/node_modules/javascript-time-ago/locale/en.json' with { type: 'json' };
TimeAgo.addDefaultLocale(en); const real = new TimeAgo('en-US');
const dir = path.dirname(fileURLToPath(import.meta.url)); const ctx = vm.createContext({ Date, Math, window: {}, setTimeout });
vm.runInContext(fs.readFileSync(path.join(dir, '..', 'shims', 'weblibs.js'), 'utf8'), ctx);
const shim = ctx.WL_SHIM_weblibs({ post() {} });
const now = Date.now(); let n = 0, bad = 0;
for (let s = 0; s < 3 * 365 * 86400; s = s < 120 ? s + 1 : s < 7200 ? s + 30 : s < 40 * 86400 ? s + 1800 : s + 86400) for (const sign of [1, -1]) {
  const t = now - sign * s * 1000; const a = real.format(t, { now }), b = shim.roundAgo(t, now); n++;
  if (a !== b) { bad++; if (bad < 12) console.log('DIFF', sign * s, 's:', JSON.stringify(a), JSON.stringify(b)) } }
console.log(`time ago: ${n - bad}/${n} identical`);
