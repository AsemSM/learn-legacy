// jwt-simple and bcryptjs: the web-live shim / the CDN build of bcryptjs against the real npm packages.
// usage: node jwt_compare.js [path to the cdnjs bcryptjs index.min.js]   (needs e5/node_modules: npm i jwt-simple bcryptjs)
const fs = require('fs'), path = require('path'), vm = require('vm');
const real = require('./e5/node_modules/jwt-simple'), realB = require('./e5/node_modules/bcryptjs');
const ctx = vm.createContext({ Date, JSON, Math, String, Array, Object, Error, SyntaxError, TextDecoder, Uint8Array });
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'shims', 'jwt.js'), 'utf8'), ctx);
const shim = ctx.WL_SHIM_jwt({});
let n = 0, bad = 0;
const same = (label, a, b) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('DIFF', label, '\n  real:', a, '\n  shim:', b) } };
const run = f => { try { return { ok: f() } } catch (e) { return { err: e.name + ': ' + e.message } } };
const payloads = [{ username: 'jwhite' }, { id: 7, name: 'Zoë Ünïcode ✓ 😀', roles: ['admin'] }, 'plain string', 12345, { nested: { a: [1, { b: null }] } }, { exp: 1 }];
const keys = ['supersecret', 'k', 'a very long key '.repeat(10), 'ключ'];
for (const p of payloads) for (const k of keys) {
  const t1 = run(() => real.encode(p, k)), t2 = run(() => shim.encode(p, k)); same(`encode ${JSON.stringify(p)} ${k.slice(0, 8)}`, t1, t2);
  if (t1.ok) { same('decode', run(() => real.decode(t1.ok, k)), run(() => shim.decode(t1.ok, k))); same('decode wrong key', run(() => real.decode(t1.ok, 'nope')), run(() => shim.decode(t1.ok, 'nope')));
    same('decode noVerify', run(() => real.decode(t1.ok, null, true)), run(() => shim.decode(t1.ok, null, true))) }
}
const good = real.encode({ username: 'jwhite' }, 'supersecret');
const cases = [undefined, null, '', 'jwhite', 'null', 'a.b', 'a.b.c.d', good + 'x', good.replace(/\.[^.]+\./, '.eyJ1c2VybmFtZSI6ImFkbWluIn0.'), 'Bearer ' + good, good.split('.').slice(0, 2).join('.') + '.', '...'];
for (const c of cases) same(`decode ${String(c).slice(0, 20)}`, run(() => real.decode(c, 'supersecret')), run(() => shim.decode(c, 'supersecret')));
same('decode no key', run(() => real.decode(good)), run(() => shim.decode(good)));
same('encode no key', run(() => real.encode({ a: 1 })), run(() => shim.encode({ a: 1 })));
same('encode empty key', run(() => real.encode({ a: 1 }, '')), run(() => shim.encode({ a: 1 }, '')));
same('decode expired', run(() => real.decode(real.encode({ exp: 1000 }, 'k'), 'k')), run(() => shim.decode(real.encode({ exp: 1000 }, 'k'), 'k')));
same('decode future nbf', run(() => real.decode(real.encode({ nbf: 9999999999 }, 'k'), 'k')), run(() => shim.decode(real.encode({ nbf: 9999999999 }, 'k'), 'k')));
same('encode bad alg', run(() => real.encode({ a: 1 }, 'k', 'XX1')), run(() => shim.encode({ a: 1 }, 'k', 'XX1')));
console.log(`jwt-simple: ${n - bad}/${n} identical`);
// bcryptjs: the cdnjs build (what the frame loads) against the npm package
const cdn = process.argv[2];
if (cdn) {
  const bctx = vm.createContext({ crypto: globalThis.crypto, setTimeout, setImmediate, console });
  vm.runInContext(fs.readFileSync(cdn, 'utf8'), bctx); const B = bctx.bcrypt;
  let m = 0, mb = 0; const chk = (l, c) => { m++; if (!c) { mb++; console.log('BCRYPT FAIL', l) } };
  const h1 = B.hashSync('secret123', 10), h2 = realB.hashSync('secret123', 10);
  chk('format ' + h1, /^\$2b\$10\$[./A-Za-z0-9]{53}$/.test(h1) && h1.length === 60 && h1.slice(0, 7) === h2.slice(0, 7));
  chk('cdn hash verifies in npm', realB.compareSync('secret123', h1)); chk('npm hash verifies in cdn', B.compareSync('secret123', h2));
  chk('wrong password', !B.compareSync('secret124', h2) && !realB.compareSync('secret124', h1));
  const salt = realB.genSaltSync(4); chk('same salt, same hash', B.hashSync('pw', salt) === realB.hashSync('pw', salt));
  chk('$2a hash', B.compareSync('pw', realB.hashSync('pw', '$2a$04$' + salt.slice(7))));
  chk('rounds', B.getRounds(h1) === 10);
  B.hash('x', 8).then(h => { chk('async hash', realB.compareSync('x', h)); console.log(`bcryptjs (cdnjs build vs npm): ${m - mb}/${m} checks pass`); process.exit(bad || mb ? 1 : 0) });
} else process.exit(bad ? 1 : 0);
