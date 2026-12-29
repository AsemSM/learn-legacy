const express = require('./e5/node_modules/express');
async function run(name, build, paths) { const app = express(); build(app); const s = await new Promise(r => { const x = app.listen(0, () => r(x)); }); console.log('## ' + name);
  for (const p of paths) { const r = await fetch('http://localhost:' + s.address().port + p); console.log(p, r.status, JSON.stringify((await r.text()).slice(0, 40))); } s.close(); }
(async () => {
  await run('route before static', a => { a.get('/hello.html', (q, s) => s.send('route wins')); a.use(express.static('public')); }, ['/hello.html']);
  await run('logger after static', a => { a.use(express.static('public')); a.use((q, s, n) => { console.log('  LOG ' + q.path); n(); }); a.get('/hello', (q, s) => s.send('hi')); }, ['/hello.html', '/hello', '/nope']);
  await run('param used by two handlers', a => { a.param('id', (q, s, n, id) => { console.log('  PARAM ' + id); n(); }); a.get('/u/:id', (q, s, n) => n()); a.get('/u/:id', (q, s) => s.send('done')); }, ['/u/7']);
  await run('middleware sends early', a => { a.use((q, s, n) => { if (q.query.key !== 'ok') return s.status(403).send('Forbidden'); n(); }); a.get('/hello', (q, s) => s.send('hi')); }, ['/hello', '/hello?key=ok']);
  const app = express(); console.log('express() returns', typeof app, 'listening?', typeof app.listen);
})();
