/* Runs the Job Portal booklet's real code (booklet.js) and checks every key in questions.js.
   Server: Node 24, Express 5, Mongoose, MongoDB from mongodb-memory-server.
   Client: the booklet's React files, compiled by @babel/standalone and run on React 18.3.1 in Chromium (playwright-core),
   served by the same Express app (a harness route is added before the app's own routes).
   usage: npm i express@5 mongoose mongodb-memory-server playwright-core@1.66 && node verify.js
   (then delete node_modules and ~/.cache/mongodb-binaries) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { chromium } = require('playwright-core');

const ctx = { BOOKLET: null }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'booklet.js'), 'utf8'), ctx);
const B = ctx.BOOKLET.booklet, PORT = 3997, URL = 'http://localhost:' + PORT + '/__page';
const out = [];
function log(k, v) { out.push(k + ': ' + v); origLog(k + ':', v); }
const strip = c => String(c).replace(/^\n/, '');
const origLog = console.log; const serverLog = [];
console.log = (...a) => serverLog.push(a.map(String).join(' '));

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

let mongod, mongoose;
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
    if (n === 'server/server.js') c = c.replace('mongodb://127.0.0.1:27017/portal', mongod.getUri('portal'))
      .replace('app.listen(3000,', 'global.__srv = app.listen(' + PORT + ',')
      .replace('const app = express();', 'const app = express();\nglobal.__harness(app);');
    if (n === 'server/routes/jobs.js') c = c.replace('    const result = await Job.updateOne(',
      '    global.__seen.push({ id: req.params.id, idType: typeof req.params.id, body: req.body === undefined ? "undefined" : req.body });\n    const result = await Job.updateOne(');
    const p = path.join(dir, n); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c);
  }
  global.__harness = app => {
    app.get('/__page', (req, res) => res.type('html').send(PAGE));
    app.get('/__files', (req, res) => res.json(client));
  };
  global.__srv = null;
  require(path.join(dir, 'server/server.js'));
  mongoose = require('mongoose');
  while (!global.__srv || mongoose.connection.readyState !== 1) await new Promise(r => setTimeout(r, 50));
  const Job = require(path.join(dir, 'server/models/job.js'));
  await Job.deleteMany({}); await Job.insertMany(B.seed.Job);
  return Job;
}
const docs = async Job => JSON.stringify((await Job.find().sort({ title: 1 }).lean()).map(d => d.title + ':' + d.applied));
function spyDb(Job) {
  const calls = [];
  for (const m of ['updateOne', 'findById', 'find']) { const o = Job[m]; Job[m] = function () { calls.push(m); return o.apply(this, arguments); }; }
  return calls;
}

(async () => {
  mongod = await MongoMemoryServer.create();
  let Job = await start(B.files);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const net = [], errs = [];
  page.on('response', async r => { if (r.url().includes('/api/')) { let t = ''; try { t = (await r.text()).slice(0, 80); } catch (e) {} net.push(r.request().method() + ' ' + r.url().replace('http://localhost:' + PORT, '').replace(/[0-9a-f]{24}/, '<id>') + ' ' + r.status() + ' ' + t); } });
  page.on('requestfailed', r => { if (r.url().includes('/api/')) net.push(r.request ? r.method() + ' ' + r.url().replace('http://localhost:' + PORT, '') + ' FAILED ' + (r.failure() || {}).errorText : 'failed'); });
  page.on('pageerror', e => errs.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
  const screen = () => page.$eval('main', m => m.innerText.replace(/\n+/g, ' | ').trim()).catch(() => '(no main) ' + 'body: ' + JSON.stringify(''));
  async function open(wait = 'div.card') { net.length = 0; errs.length = 0; serverLog.length = 0; await page.goto(URL); await page.waitForSelector(wait, { timeout: 15000 }); await page.waitForTimeout(300); }
  const card = title => page.locator('div.card', { hasText: title });
  const click = async (title, ms = 600) => { serverLog.length = 0; net.length = 0; await card(title).locator('button').click(); await page.waitForTimeout(ms); };

  // first screen
  await open();
  log('first screen', await screen());

  // Q1, Q10: signed in, Apply on Junior Web Developer: values the route saw, the DB call order, the screen; Q7: refresh
  global.__seen = []; let calls = spyDb(Job);
  await click('Junior Web Developer');
  log('Apply Junior (signed in): route saw', JSON.stringify(global.__seen));
  log('Apply Junior: database calls in order', JSON.stringify(calls));
  log('Apply Junior: network', JSON.stringify(net));
  log('Apply Junior: server console', JSON.stringify(serverLog));
  log('Apply Junior: screen', await screen());
  log('Apply Junior: database', await docs(Job));
  await open();
  log('Q7 after refresh', await screen());

  // Q8: click the Applied button on Node.js Trainee (stored applied: true)
  await click('Node.js Trainee');
  log('Q8 click Applied on Node.js Trainee: network', JSON.stringify(net));
  log('Q8 server console', JSON.stringify(serverLog));
  log('Q8 screen', await screen());

  // Q3: React Intern deleted after the list loaded
  Job = await start(B.files); await open();
  await Job.deleteOne({ title: 'React Intern' });
  await click('React Intern');
  log('Q3 Apply on deleted React Intern: network', JSON.stringify(net));
  log('Q3 server console', JSON.stringify(serverLog));
  log('Q3 screen', await screen());
  log('Q3 page errors', JSON.stringify(errs));
  log('Q3 database after the click', await docs(Job));

  // Q12: PUT /api/jobs/7 from a REST client with the right token
  serverLog.length = 0;
  const r7 = await fetch('http://localhost:' + PORT + '/api/jobs/7', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Auth': 'abc123' }, body: '{"applied":true}' });
  log('Q12 PUT /api/jobs/7 raw', r7.status + ' ' + r7.headers.get('content-type') + ' ' + JSON.stringify(await r7.text()));
  log('Q12 server console', JSON.stringify(serverLog));

  // Q2, Q6: signed out
  Job = await start(Object.assign({}, B.files, B.variants[1].files)); await open();
  global.__seen = []; calls = spyDb(Job);
  await click('Junior Web Developer');
  log('Q2 signed out, Apply Junior: network', JSON.stringify(net));
  log('Q2 route handler ran', String(global.__seen.length > 0) + ', database calls ' + JSON.stringify(calls));
  log('Q2 screen', await screen() + ', error elements ' + await page.locator('.error').count());
  log('Q2 database', await docs(Job));

  // Q4: four rewrites of apply(), each run signed out and signed in
  const src = B.files['client/src/JobCard.jsx'];
  const fixes = {
    'A check response.ok (key)': ['      const data = await response.json();', '      if (!response.ok) { setError("Please sign in"); return; }\n      const data = await response.json();'],
    'B check !data': ['      setApplied(data.applied);', '      if (!data) { setError("Please sign in"); return; }\n      setApplied(data.applied);'],
    'C err.status in catch': ['      setError("Could not apply");', '      setError(ex.status === 401 ? "Please sign in" : "Could not apply");'],
    'D data.applied === true': ['      setApplied(data.applied);', '      setApplied(data.applied === true);'] };
  for (const [k, [from, to]] of Object.entries(fixes)) {
    if (!src.includes(from)) throw new Error('not found: ' + from);
    const jc = src.replace(from, to);
    for (const [who, app] of [['signed out', B.variants[1].files['client/src/App.jsx']], ['signed in', B.files['client/src/App.jsx']]]) {
      await start(Object.assign({}, B.files, { 'client/src/JobCard.jsx': jc, 'client/src/App.jsx': app })); await open();
      await click('Junior Web Developer');
      log('Q4 ' + k + ', ' + who, (await card('Junior Web Developer').innerText()).replace(/\n+/g, ' | '));
    }
  }

  // Q5: without next(), signed in, then signed out
  Job = await start(Object.assign({}, B.files, B.variants[2].files)); await open();
  global.__seen = [];
  await click('Junior Web Developer', 3000);
  log('Q5 without next(), signed in: network after 3 s', JSON.stringify(net) + ', route handler ran ' + (global.__seen.length > 0));
  log('Q5 screen', await screen());
  log('Q5 database', await docs(Job));

  // Q9: line 14 changed to Job.updateOne({}, req.body); Apply on React Intern
  const routes = B.files['server/routes/jobs.js'], from9 = 'await Job.updateOne({ _id: req.params.id }, req.body);';
  if (!routes.includes(from9)) throw new Error('line 14 not found');
  Job = await start(Object.assign({}, B.files, { 'server/routes/jobs.js': routes.replace(from9, 'await Job.updateOne({}, req.body);') })); await open();
  await click('React Intern');
  log('Q9 updateOne({}, req.body), Apply React Intern: network', JSON.stringify(net));
  log('Q9 server console', JSON.stringify(serverLog));
  log('Q9 screen', await screen());
  log('Q9 database', await docs(Job));

  // Q11: server stopped (every /api request fails at the network level)
  Job = await start(B.files);
  await page.route('**/api/**', r => r.abort('connectionrefused'));
  net.length = 0; errs.length = 0;
  await page.goto(URL); await page.waitForSelector('main', { timeout: 15000 }); await page.waitForTimeout(800);
  log('Q11 server stopped: screen', await screen());
  log('Q11 network', JSON.stringify(net));
  log('Q11 page errors', JSON.stringify(errs));
  await page.unroute('**/api/**');

  fs.writeFileSync(path.join(__dirname, 'KEYS.md'), '# Job Portal: keys checked on Node ' + process.version + ', Express ' + require('express/package.json').version +
    ', Mongoose ' + require('mongoose/package.json').version + ' (mongodb-memory-server), React 18.3.1 in Chromium (playwright-core ' +
    require('playwright-core/package.json').version + ')\n\n' + out.map(l => '- ' + l).join('\n') + '\n');
  await browser.close();
  global.__srv.closeAllConnections(); global.__srv.close();
  await mongoose.disconnect(); await mongod.stop(); fs.rmSync(dir, { recursive: true, force: true });
  process.exit(0);
})().catch(e => { origLog(e); process.exit(1); });
