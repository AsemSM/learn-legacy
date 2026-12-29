const dir = process.argv[2];
const express = require('./' + dir + '/node_modules/express');
const morgan = require('./' + dir + '/node_modules/morgan');
const log = [];
async function run(name, build, reqs) {
  const app = express();
  build(app);
  const srv = await new Promise(r => { const s = app.listen(0, () => r(s)); });
  const port = srv.address().port;
  console.log('## ' + name);
  for (const [m, p, body, ct] of reqs) {
    const ac = new AbortController(); const to = setTimeout(() => ac.abort(), 800);
    try {
      const r = await fetch('http://localhost:' + port + p, { method: m, body, headers: ct ? { 'Content-Type': ct } : {}, signal: ac.signal });
      const t = await r.text();
      console.log(`${m} ${p} -> ${r.status} [${r.headers.get('content-type')}] ${JSON.stringify(t.slice(0, 120))}`);
    } catch (e) { console.log(`${m} ${p} -> NO RESPONSE (${e.name})`); }
    clearTimeout(to);
  }
  srv.closeAllConnections(); srv.close();
}
(async () => {
  console.log('express', require('./' + dir + '/node_modules/express/package.json').version);
  const hello = (req, res) => res.send('<h1>Hello, Express!</h1>');
  await run('routes + no match', app => { app.get('/hello', hello); app.post('/goodbye', (q, s) => s.send('<h1>Goodbye, Express!</h1>')); },
    [['GET', '/hello'], ['POST', '/hello'], ['GET', '/goodbye'], ['GET', '/Hello'], ['GET', '/hello/'], ['GET', '/hellooo'], ['GET', '/hello?x=1']]);
  await run('logRequest before', app => { app.use((q, s, n) => { console.log(`  LOG Request: ${q.method} for ${q.path}`); n(); }); app.get('/hello', hello); },
    [['GET', '/hello'], ['GET', '/'], ['GET', '/hello?name=Bob']]);
  await run('logRequest after get', app => { app.get('/hello', hello); app.use((q, s, n) => { console.log(`  LOG Request: ${q.method} for ${q.path}`); n(); }); },
    [['GET', '/hello'], ['GET', '/other']]);
  await run('logRequest no next', app => { app.use((q, s, n) => { console.log(`  LOG Request: ${q.method} for ${q.path}`); }); app.get('/hello', hello); },
    [['GET', '/hello']]);
  await run('static', app => { app.use(express.static('public')); app.get('/hello.html', (q, s) => s.send('route')); },
    [['GET', '/hello.html'], ['GET', '/'], ['GET', '/bye.html'], ['GET', '/HELLO.HTML']]);
  await run('query', app => { app.get('/hello', (req, res) => res.send(`<h1>Hello, ${req.query.name}!</h1><p>You are ${req.query.age} years old.</p>|${typeof req.query.age}|${req.query.age + 1}`)); },
    [['GET', '/hello?name=Bob&age=21'], ['GET', '/hello'], ['GET', '/hello?name=Doctor+Who'], ['GET', '/hello?name=Doctor%20Who'], ['GET', '/hello?name=a&name=b'], ['GET', '/hello?name='], ['GET', '/hello?Name=Bob']]);
  await run('form urlencoded', app => { app.use(express.urlencoded({ extended: false })); app.post('/hello', (req, res) => res.send(`Hello, ${req.body.name}! age ${req.body.age} ${typeof req.body.age}`)); },
    [['POST', '/hello', 'name=Tamika&age=24', 'application/x-www-form-urlencoded'], ['POST', '/hello', 'name=&age=', 'application/x-www-form-urlencoded'], ['POST', '/hello', '{"name":"Tamika"}', 'application/json'], ['GET', '/hello?name=Bob']]);
  await run('no body parser', app => { app.post('/hello', (req, res) => res.send(`body=${JSON.stringify(req.body)}`)); },
    [['POST', '/hello', 'name=Tamika', 'application/x-www-form-urlencoded']]);
  await run('no body parser, read name', app => { app.post('/hello', (req, res) => res.send(`Hello, ${req.body.name}`)); },
    [['POST', '/hello', 'name=Tamika', 'application/x-www-form-urlencoded']]);
  await run('json parser', app => { app.use(express.json()); app.post('/api', (req, res) => res.json({ got: req.body, t: typeof req.body })); },
    [['POST', '/api', '{"name":"Tamika","age":24}', 'application/json'], ['POST', '/api', 'name=Tamika', 'application/x-www-form-urlencoded'], ['POST', '/api', '{bad json', 'application/json']]);
  await run('params', app => { app.get('/users/:username', (req, res) => res.send('<h1>Profile for ' + req.params.username + '</h1>')); app.get('/city/:cityName', (req, res) => res.send('city=' + req.params.city + ' cityName=' + req.params.cityName)); },
    [['GET', '/users/jblack'], ['GET', '/user/jblack'], ['GET', '/users/'], ['GET', '/users'], ['GET', '/users/a/b'], ['GET', '/users/Doctor%20Who'], ['GET', '/city/Denver'], ['GET', '/users/jblack?x=1']]);
  await run('app.param weather', app => {
    app.param('zip', (req, res, next, zip) => { console.log('  PARAM ' + zip + ' ' + typeof zip); if (zip === '80015') req.forecast = { high: 95, low: 72 }; next(); });
    app.get('/weather/:zip', (req, res) => { if (req.forecast) res.json(req.forecast); else res.status(404).json({ error: 'Unknown ZIP code' }); });
    app.get('/other/:id', (q, s) => s.send('other'));
  }, [['GET', '/weather/80015'], ['GET', '/weather/12345'], ['GET', '/other/5']]);
  await run('app.param no next', app => { app.param('zip', (req, res, next, zip) => { if (zip === '80015') req.forecast = { high: 95, low: 72 }; }); app.get('/weather/:zip', (req, res) => res.json(req.forecast || {})); },
    [['GET', '/weather/80015']]);
  await run('send types', app => {
    app.get('/s', (q, s) => s.send('hi')); app.get('/o', (q, s) => s.send({ a: 1 })); app.get('/a', (q, s) => s.send([1, 2])); app.get('/j', (q, s) => s.json('hi'));
    app.get('/n', (q, s) => s.json(null)); app.get('/st', (q, s) => s.status(201).send('made')); app.get('/two', (q, s) => { s.send('one'); try { s.send('two'); } catch (e) { console.log('  ERR ' + e.code + ' ' + e.message); } });
    app.get('/num', (q, s) => s.json(42)); app.get('/ss', (q, s) => s.sendStatus(404));
  }, [['GET', '/s'], ['GET', '/o'], ['GET', '/a'], ['GET', '/j'], ['GET', '/n'], ['GET', '/st'], ['GET', '/two'], ['GET', '/num'], ['GET', '/ss']]);
  await run('two routes same path', app => { app.get('/hello', (q, s) => s.send('first')); app.get('/hello', (q, s) => s.send('second')); }, [['GET', '/hello']]);
  await run('route next', app => { app.get('/hello', (q, s, n) => { console.log('  first'); n(); }); app.get('/hello', (q, s) => s.send('second')); }, [['GET', '/hello']]);
  await run('use path prefix', app => { app.use('/api', (q, s, n) => { console.log('  USE /api saw ' + q.path); n(); }); app.get('/api/x', (q, s) => s.send('x')); }, [['GET', '/api/x'], ['GET', '/apix']]);
  await run('morgan dev', app => { app.use(morgan('dev')); app.use(express.static('public')); app.post('/hello', (q, s) => s.send('<h1>Hello</h1>')); }, [['GET', '/hello.html'], ['POST', '/hello'], ['GET', '/blah']]);
  await new Promise(r => setTimeout(r, 300));
})();
