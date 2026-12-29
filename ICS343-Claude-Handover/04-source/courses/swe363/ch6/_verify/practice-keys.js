// Runs the code behind every ch6 Practice key on real Node/Express. Usage: node practice-keys.js e5|e4
// Module-demo keys run in Chromium: pw/modules.js (output in pw/modules.out.txt); the form's Content-Type: pw/form.js.
const dir = process.argv[2] || 'e5';
const express = require('./' + dir + '/node_modules/express');
const http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const PUB = path.join(__dirname, 'public');
async function req(port, m, p, body, ct) {
  const ac = new AbortController(); const to = setTimeout(() => ac.abort(), 700);
  try { const r = await fetch('http://localhost:' + port + p, { method: m, body, headers: ct ? { 'Content-Type': ct } : {}, signal: ac.signal });
    const t = await r.text(); return `${r.status} [${r.headers.get('content-type')}] ${JSON.stringify(t.replace(/\s+/g, ' ').slice(0, 90))}`;
  } catch (e) { return 'NO RESPONSE'; } finally { clearTimeout(to); }
}
async function run(id, build, reqs, isHttp) {
  const logs = []; const orig = console.log; console.log = (...a) => logs.push(a.join(' '));
  const srv = isHttp ? http.createServer(build) : (() => { const app = express(); build(app); return http.createServer(app); })();
  await new Promise(r => srv.listen(0, r)); const port = srv.address().port; const out = [];
  for (const [m, p, b, ct] of reqs) { out.push(`${m} ${p} -> ` + await req(port, m, p, b, ct)); out.push('   terminal: ' + (logs.splice(0).join(' | ').replace(/\n\s+at [^|]*/g, '') || '(nothing)')); }
  console.log = orig; srv.closeAllConnections(); srv.close();
  console.log(`${id}\n  ` + out.join('\n  '));
}
const hello = (q, s) => s.send('<h1>Hello, Express!</h1>');
const log = (q, s, n) => { console.log(`Request: ${q.method} for ${q.path}`); n(); };
const logNoNext = (q, s, n) => { console.log(`Request: ${q.method} for ${q.path}`); };
(async () => {
  console.log('express', require('./' + dir + '/node_modules/express/package.json').version, 'node', process.version);
  await run('W6-N1 http server, /about', (q, s) => { s.writeHead(200, { 'Content-Type': 'text/html' }); s.write('<h1>Hello, Node.js!</h1>'); s.end(); }, [['GET', '/about']], true);
  await run('W6-N3 http server without end()', (q, s) => { console.log('callback ran'); s.writeHead(200, { 'Content-Type': 'text/html' }); s.write('<h1>Hello, Node.js!</h1>'); }, [['GET', '/']], true);
  await run('W6-N9 static: hello.html, bye.html', app => { app.use(express.static(PUB)); }, [['GET', '/hello.html'], ['GET', '/bye.html']]);
  await run('W6-N12 routes', app => { app.get('/hello', hello); app.post('/goodbye', (q, s) => s.send('<h1>Goodbye, Express!</h1>')); },
    [['POST', '/hello'], ['GET', '/Hello'], ['GET', '/hello/'], ['GET', '/hellooo'], ['GET', '/hello?x=1']]);
  await run('W6-N13 logRequest after the route', app => { app.get('/hello', hello); app.use(log); }, [['GET', '/hello'], ['GET', '/other']]);
  await run('W6-N14 logRequest without next()', app => { app.use(logNoNext); app.get('/hello', hello); }, [['GET', '/hello']]);
  await run('W6-N24 written: fixed logRequest', app => { app.use(log); app.get('/hello', hello); }, [['GET', '/hello']]);
  const formRoute = (q, s) => s.send(`<h1>Hello, ${q.body.name}!</h1><p>You are ${q.body.age} years old.</p>`);
  await run('W6-N16 form POST with urlencoded (type of age)', app => { app.use(express.urlencoded({ extended: false })); app.post('/hello', (q, s) => { console.log('typeof req.body.age:', typeof q.body.age); formRoute(q, s); }); },
    [['POST', '/hello', 'name=Tamika&age=24', 'application/x-www-form-urlencoded'], ['POST', '/hello', 'name=&age=24', 'application/x-www-form-urlencoded']]);
  await run('W6-N17 form POST without urlencoded', app => { app.post('/hello', formRoute); }, [['POST', '/hello', 'name=Tamika&age=24', 'application/x-www-form-urlencoded']]);
  await run('W6-N19 query', app => { app.get('/hello', (q, s) => s.send(`<h1>Hello, ${q.query.name}!</h1><p>You are ${q.query.age} years old.</p>`)); },
    [['GET', '/hello?name=Doctor+Who&age=21'], ['GET', '/hello'], ['GET', '/hello?name=Bob&age=21']]);
  await run('W6-N20 route parameters', app => { app.get('/users/:username', (q, s) => s.send('<h1>Profile for ' + q.params.username + '</h1>')); },
    [['GET', '/users/abc'], ['GET', '/users/jblack?x=1'], ['GET', '/users/'], ['GET', '/user/jblack'], ['GET', '/users/a/b']]);
  const weather = (next) => app => { app.param('zip', (q, s, n, zip) => { if (zip === '80015') q.forecast = { high: 95, low: 72 }; if (next) n(); });
    app.get('/weather/:zip', (q, s) => { if (q.forecast) s.json(q.forecast); else s.status(404).json({ error: 'Unknown ZIP code' }); }); };
  await run('W6-N21 weather', weather(true), [['GET', '/weather/12345'], ['GET', '/weather/80015']]);
  await run('W6-N21 weather without next()', weather(false), [['GET', '/weather/80015']]);
  const semver = require(path.join(path.dirname(process.execPath), 'node_modules/npm/node_modules/semver'));
  console.log('W6-N5 npm semver, ^1.9.1 satisfies: ' + ['1.9.1', '1.9.2', '1.10.0', '2.0.0', '1.8.9'].map(v => v + '=' + semver.satisfies(v, '^1.9.1')).join(' '));
  const tmp = path.join(__dirname, 'esm', 'tmp'); fs.mkdirSync(tmp, { recursive: true }); fs.writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}');
  const lines = ['export const name = "Alex";', 'const export name = "Alex";', 'function sayHi() {}\nexport sayHi;', 'export function item1() {}', 'function sayHello() {}\nfunction sayHi() {}\nexport { sayHello, sayHi };',
    'function sayGoodbye() {}\nexport default sayGoodbye;\nfunction sayAdios() {}', 'function sayGoodbye() {}\nexport default sayGoodbye;\nexport default function sayAdios() {}'];
  lines.forEach((l, k) => { const f = path.join(tmp, 'l' + k + '.js'); fs.writeFileSync(f, l);
    const r = cp.spawnSync(process.execPath, [f], { encoding: 'utf8' }); const err = (r.stderr.match(/SyntaxError[^\n]*/) || [''])[0];
    console.log(`W6-N25 ${JSON.stringify(l)} -> ${r.status === 0 ? 'ok' : err}`); });
})();
