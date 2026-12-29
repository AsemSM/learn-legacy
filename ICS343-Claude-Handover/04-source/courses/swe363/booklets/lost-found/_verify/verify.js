/* Runs the Lost and Found booklet's real code (booklet.js) and checks every key in questions.js.
   Server: Node 24, Express 5, Mongoose, jwt-simple, MongoDB from mongodb-memory-server.
   Client: the booklet's React files, compiled by @babel/standalone and run on React 18.3.1 in Chromium (playwright-core),
   served by the same Express app (a harness route is added before the app's own routes).
   usage: npm i express@5 mongoose mongodb-memory-server jwt-simple playwright-core@1.66 && node verify.js
   (then delete node_modules and ~/.cache/mongodb-binaries) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { chromium } = require('playwright-core');

const ctx = { BOOKLET: null }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'booklet.js'), 'utf8'), ctx);
const B = ctx.BOOKLET.booklet, PORT = 3998, URL = 'http://localhost:' + PORT + '/__page';
const out = [];
function log(k, v) { out.push(k + ': ' + v); console.log(k + ':', v); }
const strip = c => String(c).replace(/^\n/, '');

const PAGE = `<!doctype html><html><body><div id="root"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.development.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.development.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.26.4/babel.min.js"></script>
<script>
fetch('/__files').then(r => r.json()).then(files => {
  const cache = {};
  function load(name) {
    if (name === 'react') return React;
    if (name === 'react-dom/client') return ReactDOM;
    if (cache[name]) return cache[name].exports;
    const m = cache[name] = { exports: {} };
    const code = Babel.transform(files[name], { presets: ['react'], plugins: ['transform-modules-commonjs'], filename: name }).code;
    new Function('require', 'module', 'exports', 'React', code)(function (p) {
      if (!p.startsWith('.')) return load(p);
      const base = 'client/src/' + p.replace('./', '');
      return load([base, base + '.jsx', base + '.js'].find(n => files[n]));
    }, m, m.exports, React);
    return m.exports;
  }
  load('client/src/main.jsx');
});
</script></body></html>`;

let server = null, mongod, mongoose;
const dir = path.join(__dirname, 'app');
global.__seen = [];
async function start(files) {
  if (global.__srv) { global.__srv.closeAllConnections(); global.__srv.close(); await mongoose.disconnect(); }
  for (const k of Object.keys(require.cache)) if (k.startsWith(dir)) delete require.cache[k];
  if (mongoose) mongoose.deleteModel(/.*/);
  fs.rmSync(dir, { recursive: true, force: true });
  const client = {};
  for (const [n, code] of Object.entries(files)) {
    let c = strip(code);
    if (n.startsWith('client/')) { client[n] = c; continue; }
    if (n === 'server/index.js') c = c.replace('mongodb://127.0.0.1:27017/lostfound', mongod.getUri('lostfound'))
      .replace('app.listen(8000);', 'global.__srv = app.listen(' + PORT + ');')
      .replace('const app = express();', 'const app = express();\nglobal.__harness(app);');
    if (n === 'server/api/items.js') c = c.replace('      const item = await Item.findById(req.params.id);',
      '      const item = await Item.findById(req.params.id);\n      global.__seen.push({ id: req.params.id, idType: typeof req.params.id, body: req.body, returnedType: typeof (req.body || {}).returned, username: req.username });');
    const p = path.join(dir, n); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c);
  }
  global.__harness = app => {
    app.get('/__page', (req, res) => res.type('html').send(PAGE));
    app.get('/__files', (req, res) => res.json(client));
  };
  global.__srv = null;
  require(path.join(dir, 'server/index.js'));
  mongoose = require('mongoose');
  while (!global.__srv || mongoose.connection.readyState !== 1) await new Promise(r => setTimeout(r, 50));
  return require(path.join(dir, 'server/models/item.js'));
}
const docs = async Item => JSON.stringify((await Item.find().sort({ name: 1 }).lean()).map(d => d.name + ':' + d.reporter + ':' + d.returned));

(async () => {
  mongod = await MongoMemoryServer.create();
  let Item = await start(B.files);
  await Item.insertMany(B.seed.Item);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const net = [], errs = [];
  page.on('response', r => { if (r.url().includes('/api/')) net.push(r.request().method() + ' ' + r.url().replace('http://localhost:' + PORT, '') + ' ' + r.status()); });
  page.on('pageerror', e => errs.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
  const rows = () => page.$$eval('li', ls => ls.map(l => l.innerText.replace(/\s+/g, ' ').trim()));
  async function open() { net.length = 0; await page.goto(URL); await page.waitForSelector('li', { timeout: 15000 }); await page.waitForTimeout(300); }
  const row = name => page.locator('li', { hasText: name });

  // first screen
  await open();
  log('first screen', JSON.stringify(await rows()));

  // Q1, Q10: Sara marks her Calculator returned: values and types the PUT route sees, then the screen; Q4 refresh
  global.__seen = [];
  await row('Calculator').getByText('Mark returned').click(); await page.waitForTimeout(500);
  log('PUT Calculator: route saw', JSON.stringify(global.__seen));
  log('PUT Calculator: network', JSON.stringify(net));
  log('PUT Calculator: screen', JSON.stringify(await rows()));
  await open();
  log('after refresh', JSON.stringify(await rows()));
  log('database', await docs(Item));
  await Item.updateOne({ name: 'Calculator' }, { returned: false });

  // Q2: Mark returned on Omar's Black wallet
  await open();
  const spy = { updateOne: 0 }; const origU = Item.updateOne; Item.updateOne = function () { spy.updateOne++; return origU.apply(this, arguments); };
  await row('Black wallet').getByText('Mark returned').click(); await page.waitForTimeout(500);
  log('PUT Black wallet (omar): network', JSON.stringify(net) + ', updateOne calls ' + spy.updateOne);
  log('PUT Black wallet (omar): screen row', JSON.stringify(await row('Black wallet').innerText()));
  Item.updateOne = origU;
  const raw401 = await fetch('http://localhost:' + PORT + '/api/items/' + (await Item.findOne({ name: 'Black wallet' }))._id, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Auth': B.files['client/src/itemApi.js'].match(/const token = "([^"]+)"/)[1] }, body: '{"returned":true}' });
  log('PUT Black wallet raw', raw401.status + ' ' + await raw401.text());
  log('database', await docs(Item));

  // Q5: Delete on Omar's Black wallet
  await open();
  await row('Black wallet').getByText('Delete').click(); await page.waitForTimeout(500);
  log('DELETE Black wallet (omar): network', JSON.stringify(net));
  log('DELETE Black wallet (omar): screen', JSON.stringify(await rows()));
  await open();
  log('DELETE Black wallet: after refresh', JSON.stringify(await rows()));

  // Q7 boundary: Report with the name box empty; Q9, Q11: report Umbrella at Gym
  await open();
  await page.click('button[type=submit]'); await page.waitForTimeout(500);
  log('Report empty name: network', JSON.stringify(net));
  log('Report empty name: form error', JSON.stringify(await page.locator('.error').innerText()) + ', place select ' + await page.locator('select').inputValue());
  net.length = 0;
  await page.fill('input', 'Umbrella'); await page.selectOption('select', 'Gym');
  await page.click('button[type=submit]'); await page.waitForTimeout(500);
  log('Report Umbrella: network (all /api requests after the click)', JSON.stringify(net));
  log('Report Umbrella: screen', JSON.stringify(await rows()) + ', name box "' + await page.locator('input').inputValue() + '", select ' + await page.locator('select').inputValue() + ', error shown ' + await page.locator('.error').count());
  await open();
  log('Report Umbrella: after refresh', JSON.stringify(await rows()));
  const raw400 = await fetch('http://localhost:' + PORT + '/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Auth': B.files['client/src/itemApi.js'].match(/const token = "([^"]+)"/)[1] }, body: '{"name":"","place":"Gym"}' });
  log('POST empty name raw', raw400.status + ' ' + (await raw400.text()).slice(0, 300));

  // Q11 cross-file: the body says reporter "omar", Sara's token
  const tok = B.files['client/src/itemApi.js'].match(/const token = "([^"]+)"/)[1];
  const forged = await fetch('http://localhost:' + PORT + '/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Auth': tok }, body: JSON.stringify({ name: 'Keys', place: 'Library', reporter: 'omar' }) });
  log('POST with reporter "omar" in the body', forged.status + ' stored reporter ' + (await forged.json()).reporter);
  await Item.deleteMany({ name: { $in: ['Keys', 'Umbrella'] } });

  // Q3: the "Without return" variant: Mark returned on Omar's Black wallet
  const procErr = []; const onRej = e => procErr.push(String(e && e.message || e).slice(0, 120)); process.on('unhandledRejection', onRej);
  const origErr = console.error; console.error = (...a) => procErr.push(a.map(String).join(' ').split('\n')[0].slice(0, 140));
  Item = await start(Object.assign({}, B.files, B.variants[1].files));
  await open();
  await row('Black wallet').getByText('Mark returned').click(); await page.waitForTimeout(800);
  log('Without return, Black wallet: network', JSON.stringify(net));
  log('Without return, Black wallet: screen row', JSON.stringify(await row('Black wallet').innerText()));
  log('Without return: server errors', JSON.stringify(procErr));
  log('Without return: database', await docs(Item));
  await open();
  log('Without return: after refresh', JSON.stringify(await rows()));
  console.error = origErr; process.off('unhandledRejection', onRej);
  await Item.updateOne({ name: 'Black wallet' }, { returned: false });

  // Q6 equivalent code for removeFromList, and Q12 the written answer for handleDelete
  const app = B.files['client/src/App.jsx'], body = '      setItems(prevItems => prevItems.filter(item => item._id !== itemId));';
  const alts = {
    'A setItems(items.filter(...!==))': '      setItems(items.filter(item => item._id !== itemId));',
    'B splice then setItems(items)': '      items.splice(items.findIndex(item => item._id === itemId), 1);\n      setItems(items);',
    'C prev.filter(=== itemId)': '      setItems(prevItems => prevItems.filter(item => item._id === itemId));',
    'D updater with braces, no return': '      setItems(prevItems => { prevItems.filter(item => item._id !== itemId); });' };
  for (const [k, v] of Object.entries(alts)) {
    Item = await start(Object.assign({}, B.files, { 'client/src/App.jsx': app.replace(body, v) }));
    errs.length = 0; await open();
    await row('Water bottle').getByText('Delete').click(); await page.waitForTimeout(500);
    log('removeFromList ' + k + ': screen', JSON.stringify(await rows()) + (errs.length ? ', page error: ' + errs[0].slice(0, 90) : ''));
    await Item.deleteMany({}); await Item.insertMany(B.seed.Item);
  }
  // Q12 (MCQ): four rewrites of handleDelete, each run on Black wallet (omar's: 404) then Water bottle (204)
  const row2 = B.files['client/src/ItemRow.jsx'];
  const orig = '   function handleDelete() {\n      deleteItem(item._id);\n      onDelete(item._id);\n   }';
  if (!row2.includes(orig)) throw new Error('handleDelete not found');
  const NOTE = 'setNote("Only the reporter can delete this item");';
  const q12 = {
    'A try await, catch note': '   async function handleDelete() {\n      try {\n         await deleteItem(item._id);\n         onDelete(item._id);\n      } catch {\n         ' + NOTE + '\n      }\n   }',
    'B if (deleteItem(...)) without await': '   function handleDelete() {\n      if (deleteItem(item._id)) {\n         onDelete(item._id);\n      } else {\n         ' + NOTE + '\n      }\n   }',
    'C if (await deleteItem(...)) (key)': '   async function handleDelete() {\n      if (await deleteItem(item._id)) {\n         onDelete(item._id);\n      } else {\n         ' + NOTE + '\n      }\n   }',
    'D if (deleteItem(...).ok)': '   function handleDelete() {\n      if (deleteItem(item._id).ok) {\n         onDelete(item._id);\n      } else {\n         ' + NOTE + '\n      }\n   }' };
  for (const [k, v] of Object.entries(q12)) {
    Item = await start(Object.assign({}, B.files, { 'client/src/ItemRow.jsx': row2.replace(orig, v) }));
    errs.length = 0; await open();
    await row('Black wallet').getByText('Delete').click(); await page.waitForTimeout(500);
    await row('Water bottle').getByText('Delete').click(); await page.waitForTimeout(500);
    log('Q12 ' + k + ': Delete Black wallet then Water bottle', JSON.stringify(await rows()) + ' ' + JSON.stringify(net) + (errs.length ? ', page error: ' + errs[0].slice(0, 90) : ''));
    await Item.deleteMany({}); await Item.insertMany(B.seed.Item);
  }

  log('page errors in the base runs', '(see the lines above; none unless listed)');
  fs.writeFileSync(path.join(__dirname, 'KEYS.md'), '# Lost and Found: keys checked on Node ' + process.version + ', Express ' + require('express/package.json').version +
    ', Mongoose ' + require('mongoose/package.json').version + ', jwt-simple ' + require('jwt-simple/package.json').version +
    ' (mongodb-memory-server), React 18.3.1 in Chromium (playwright-core ' + require('playwright-core/package.json').version + ')\n\n' + out.map(l => '- ' + l).join('\n') + '\n');
  await browser.close();
  server = global.__srv; server.closeAllConnections(); server.close();
  await mongoose.disconnect(); await mongod.stop(); fs.rmSync(dir, { recursive: true, force: true });
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
