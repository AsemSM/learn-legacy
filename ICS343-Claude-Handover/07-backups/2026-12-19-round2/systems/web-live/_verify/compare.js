// Differential check: the same Express code on real Express (4 and 5, real Node http) and on the web-live shims.
// usage: node compare.js            (needs e4/node_modules and e5/node_modules: npm i in each, see README)
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http');
const SH = path.join(__dirname, '..', 'shims');
const src = f => fs.readFileSync(path.join(SH, f), 'utf8');

function shimExpress(ver, logs) {
  const ctx = vm.createContext({ setTimeout, clearTimeout, console, Date, JSON, Object, Array, String, Number, RegExp, Error, TypeError, RangeError, SyntaxError, Promise, Math, encodeURI, decodeURIComponent, encodeURIComponent });
  vm.runInContext(src('http.js') + '\n' + src('express.js') + '\n' + src('misc.js'), ctx);
  const W = { expressVersion: ver, emit() {}, where() { return null }, listen() {}, unlisten() {},
    console: { log: (...a) => logs.push(a.join(' ')), error: (...a) => logs.push('ERR ' + String(a[0]).split('\n')[0]), warn: (...a) => logs.push(a.join(' ')) },
    crash: (e) => logs.push('CRASH ' + (e && e.message)), readFile: () => null };
  const H = ctx.WL_SHIM_http(W), ex = ctx.WL_SHIM_express(W, H), misc = ctx.WL_SHIM_misc(W);
  return { express: ex, H, misc };
}
const SCEN = [
  { name: 'middleware order + next()', code: `
const express = require('express'); const app = express();
app.use(function logRequest(req, res, next){ console.log('log', req.method, req.url); next(); });
app.get('/hello', (req, res) => res.send('<h1>Hello, Express!</h1>'));
app.use((req, res, next) => { console.log('after'); next(); });`,
    reqs: [['GET', '/hello'], ['GET', '/nope'], ['POST', '/hello']] },
  { name: 'middleware that forgets next() (request hangs)', code: `
const express = require('express'); const app = express();
app.use((req, res, next) => { console.log('stuck'); });
app.get('/hello', (req, res) => res.send('hi'));`, reqs: [['GET', '/hello']], hang: true },
  { name: 'params, query, json body, status codes', code: `
const express = require('express'); const app = express();
app.use(express.json());
app.get('/users/:username', (req, res) => res.send('<h1>Profile for ' + req.params.username + '</h1>'));
app.get('/q', (req, res) => res.json(req.query));
app.post('/echo', (req, res) => res.status(201).json({ got: req.body }));
app.get('/body', (req, res) => res.json({ body: req.body === undefined ? 'undefined' : req.body }));
app.delete('/x/:id', (req, res) => res.sendStatus(204));
app.get('/st', (req, res) => res.sendStatus(404));
app.get('/null', (req, res) => res.json(null));
app.get('/obj', (req, res) => res.send({ a: 1 }));
app.get('/num', (req, res) => res.send(200));`,
    reqs: [['GET', '/users/jblack'], ['GET', '/q?name=Bob&age=21&a=1&a=2&x[y]=3'], ['POST', '/echo', '{"text":"hi"}'], ['POST', '/echo', '{bad json}'],
      ['POST', '/echo', '"str"'], ['GET', '/body'], ['DELETE', '/x/5'], ['GET', '/st'], ['GET', '/null'], ['GET', '/obj'], ['GET', '/num'], ['GET', '/USERS/Ann/']] },
  { name: 'no express.json(): req.body', code: `
const express = require('express'); const app = express();
app.post('/echo', (req, res) => res.json({ type: typeof req.body }));`, reqs: [['POST', '/echo', '{"text":"hi"}']] },
  { name: 'urlencoded form post', code: `
const express = require('express'); const app = express();
app.use(express.urlencoded({ extended: false }));
app.post('/hello', (req, res) => res.send('Hello ' + req.body.name + ', age ' + req.body.age));`,
    reqs: [['POST', '/hello', 'name=Bob+Smith&age=21', 'application/x-www-form-urlencoded']] },
  { name: 'errors: throw, next(err), async throw, error handler, double send', code: `
const express = require('express'); const app = express();
app.get('/throw', (req, res) => { throw new Error('boom'); });
app.get('/next', (req, res, next) => next(new Error('nope')));
app.get('/st', (req, res, next) => { const e = new Error('teapot'); e.status = 418; next(e); });
app.get('/twice', (req, res) => { res.send('one'); res.send('two'); });
app.get('/async', async (req, res) => { throw new Error('async boom'); });`,
    reqs: [['GET', '/throw'], ['GET', '/next'], ['GET', '/st'], ['GET', '/twice']] },
  { name: 'async error (version difference)', code: `
const express = require('express'); const app = express();
app.get('/async', async (req, res) => { throw new Error('async boom'); });
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));`, reqs: [['GET', '/async']], v4hang: true },
  { name: 'custom error handler + router mount + redirect', code: `
const express = require('express'); const app = express();
const router = express.Router();
router.get('/', (req, res) => res.json({ base: req.baseUrl, url: req.url, orig: req.originalUrl }));
router.get('/:id', (req, res, next) => { if (req.params.id === 'bad') return next(new Error('bad id')); res.json({ id: req.params.id }); });
app.use('/api/messages', router);
app.get('/old', (req, res) => res.redirect('/api/messages'));
app.use((err, req, res, next) => { res.status(400).json({ error: err.message }); });`,
    reqs: [['GET', '/api/messages'], ['GET', '/api/messages/7'], ['GET', '/api/messages/bad'], ['GET', '/old'], ['GET', '/api/messagesX']] },
  { name: 'route chaining, next("route"), all', code: `
const express = require('express'); const app = express();
app.route('/book').get((req, res) => res.send('get book')).post((req, res) => res.send('add book'));
app.get('/u/:id', (req, res, next) => { if (req.params.id === '0') next('route'); else next(); }, (req, res) => res.send('regular'));
app.get('/u/:id', (req, res) => res.send('special'));
app.all('/any', (req, res) => res.send(req.method));`,
    reqs: [['GET', '/book'], ['POST', '/book'], ['PUT', '/book'], ['GET', '/u/0'], ['GET', '/u/1'], ['PATCH', '/any']] },
  { name: 'morgan dev + tiny, cors', code: `
const express = require('express'); const morgan = require('morgan'); const cors = require('cors'); const app = express();
const stream = { write: s => console.log(s.trim().replace(/\\d+\\.\\d+ ms/, 'T ms')) };
app.use(cors());
app.use(morgan('dev', { stream }));
app.use(morgan('tiny', { stream }));
app.get('/hello', (req, res) => res.send('hi'));
app.get('/h', (req, res) => res.json({ cors: res.get('Access-Control-Allow-Origin') }));`,
    reqs: [['GET', '/hello?x=1'], ['GET', '/missing'], ['GET', '/h']] },
];

function realRun(ver, sc) {
  return new Promise(resolve => {
    const dir = path.join(__dirname, ver === 4 ? 'e4' : 'e5');
    const realExpress = require(path.join(dir, 'node_modules', 'express'));
    let app; const logs = [];
    const wrapped = Object.assign(function () { app = realExpress(); return app }, realExpress);
    const con = { log: (...a) => logs.push(a.join(' ')), error: (...a) => logs.push('ERR ' + String(a[0]).split('\n')[0]) };
    const req = n => n === 'express' ? wrapped : require(path.join(dir, 'node_modules', n));
    const oldErr = console.error; console.error = con.error;
    const onRej = e => logs.push('CRASH ' + (e && e.message));
    process.on('unhandledRejection', onRej);
    new Function('require', 'console', sc.code)(req, con);
    const srv = http.createServer(app).listen(0, async () => {
      const port = srv.address().port, out = [];
      for (const [m, u, body, ct] of sc.reqs) {
        const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 400);
        try {
          const r = await fetch('http://localhost:' + port + u, { method: m, body, headers: body ? { 'content-type': ct || 'application/json' } : {}, signal: ac.signal, redirect: 'manual' });
          const txt = await r.text();
          out.push({ req: m + ' ' + u, status: r.status, type: r.headers.get('content-type'), loc: r.headers.get('location'), body: txt.replace(/<br>.*<\/pre>/s, '</pre>').replace(/\s*at .*$/gm, '') });
        } catch (e) { out.push({ req: m + ' ' + u, status: 'pending (no response)' }) }
        clearTimeout(t);
      }
      await new Promise(r => setTimeout(r, 50));
      console.error = oldErr; process.off('unhandledRejection', onRej);
      srv.closeAllConnections && srv.closeAllConnections(); srv.close();
      resolve({ out, logs: logs.filter(l => !/^ERR\s+at /.test(l)) });
    });
  });
}
function shimRun(ver, sc) {
  return new Promise(async resolve => {
    const logs = [], S = shimExpress(ver, logs);
    let app;
    const wrapped = Object.assign(function () { app = S.express(); return app }, S.express);
    const req = n => n === 'express' ? wrapped : S.misc[n];
    new Function('require', 'console', sc.code)(req, { log: (...a) => logs.push(a.join(' ')), error: (...a) => logs.push('ERR ' + a[0]) });
    const out = [];
    for (const [m, u, body, ct] of sc.reqs) {
      const r = await new Promise(res => { const t = setTimeout(() => res(null), 400);
        S.H.dispatch(app, { method: m, url: u, body: body == null ? null : body, headers: body ? { 'content-type': ct || 'application/json' } : {} }, x => { clearTimeout(t); res(x) }) });
      if (!r) { out.push({ req: m + ' ' + u, status: 'pending (no response)' }); continue }
      out.push({ req: m + ' ' + u, status: r.status, type: r.headers['content-type'] || null, loc: r.headers.location || null, body: r.body.replace(/<br>.*<\/pre>/s, '</pre>').replace(/\s*at .*$/gm, '') });
    }
    await new Promise(r => setTimeout(r, 50));
    resolve({ out, logs: logs.filter(l => !/^ERR\s+at /.test(l)) });
  });
}
(async () => {
  let bad = 0, n = 0;
  for (const ver of [4, 5]) for (const sc of SCEN) {
    const a = await realRun(ver, sc), b = await shimRun(ver, sc);
    a.out.forEach((x, i) => { n++; const y = b.out[i]; const ok = JSON.stringify(x) === JSON.stringify(y);
      if (!ok) { bad++; console.log(`DIFF express ${ver} [${sc.name}] ${x.req}\n  real: ${JSON.stringify(x)}\n  shim: ${JSON.stringify(y)}`) } });
    const la = a.logs.join(' | '), lb = b.logs.join(' | ');
    if (la !== lb) { console.log(`LOG DIFF express ${ver} [${sc.name}]\n  real: ${la}\n  shim: ${lb}`) }
  }
  console.log(`${n - bad}/${n} responses identical`);
  process.exit(0);
})();
