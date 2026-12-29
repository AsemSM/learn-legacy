/* Runs the Clinic Appointments booklet's real code (booklet.js) and logs what every key in questions.js depends on.
   Server: Node 24, Express 5, Mongoose 9, jwt-simple, bcryptjs, MongoDB from mongodb-memory-server.
   Client: the booklet's React files, compiled by @babel/standalone and run on React 18.3.1 in Chromium (playwright-core),
   served by the same Express app (a harness route is added before the app's own routes).
   usage: npm i express@5 mongoose mongodb-memory-server jwt-simple bcryptjs playwright-core@1.66 && node verify.js
   (then delete node_modules and ~/.cache/mongodb-binaries) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { chromium } = require('playwright-core');

const ctx = { BOOKLET: null }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'booklet.js'), 'utf8'), ctx);
const B = ctx.BOOKLET.booklet, PORT = 3997, BASE = 'http://localhost:' + PORT, URL = BASE + '/__page';
const out = [];
function log(k, v) { out.push('- ' + k + ': ' + v); console.log(k + ':', v); }
const strip = c => String(c).replace(/^\n/, '');
const J = JSON.stringify;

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

function itemMap() {
  const c = { QB: [] }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'questions.js'), 'utf8'), c);
  return c.QB.map(q => '- ' + q.id + ' (key ' + 'ABCD'[q.a] + '): ' + q.src.replace('Clinic mock, ', '')).join('\n');
}
let mongod, mongoose;
const dir = path.join(__dirname, 'app');
global.__seen = []; global.__logs = [];
const procErr = [];
process.on('unhandledRejection', e => procErr.push('unhandledRejection: ' + String(e && e.message || e).slice(0, 120)));
const origErr = console.error; console.error = (...a) => procErr.push(a.map(String).join(' ').split('\n')[0].slice(0, 140));

function rep(s, a, b) { if (!s.includes(a)) throw new Error('replace target missing: ' + a.slice(0, 60)); return s.replace(a, b); }
let current = null;
async function start(files) {
  if (global.__srv) { global.__srv.closeAllConnections(); global.__srv.close(); await mongoose.disconnect(); }
  for (const k of Object.keys(require.cache)) if (k.startsWith(dir)) delete require.cache[k];
  if (mongoose) mongoose.deleteModel(/.*/);
  fs.rmSync(dir, { recursive: true, force: true });
  const client = {};
  for (const [n, code] of Object.entries(files)) {
    let c = strip(code);
    if (n.startsWith('client/')) { client[n] = c; continue; }
    if (n === 'server/server.js') {
      c = rep(c, 'mongodb://127.0.0.1:27017/clinic', mongod.getUri('clinic'));
      c = rep(c, 'app.listen(5000);', 'global.__srv = app.listen(' + PORT + ');');
      c = rep(c, 'const app = express();', 'const app = express();\nglobal.__harness(app);');
    }
    if (n === 'server/middleware/checkToken.js') c = c.replace(/( *const token = req\.headers\[[^\]]+\];)/, '$1\n   global.__seen.push({ xauth: token, type: typeof token });');
    if (n === 'server/server.js') c = c.replace('console.log(`', 'global.__logs.push(`');
    if (n === 'server/routes/appointments.js') c = c.replace('   const list = await Appointment.find(filter)', '   global.__seen.push({ filter: JSON.stringify(filter), reqQuery: JSON.stringify(req.query) });\n   const list = await Appointment.find(filter)')
      .replace('      const appointment = new Appointment(req.body);', '      global.__seen.push({ postBody: JSON.stringify(req.body), dayType: typeof req.body.day });\n      const appointment = new Appointment(req.body);')
      .replace('   const result = await Appointment.deleteOne(', '   global.__seen.push({ delId: req.params.id, idType: typeof req.params.id });\n   const result = await Appointment.deleteOne(');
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
  current = files;
  return { Appointment: require(path.join(dir, 'server/models/appointment.js')), User: require(path.join(dir, 'server/models/user.js')) };
}
let M;
async function reseed() {
  await M.Appointment.deleteMany({}); await M.User.deleteMany({});
  await M.Appointment.insertMany(B.seed.Appointment); await M.User.insertMany(B.seed.User);
}
const docs = async () => J((await M.Appointment.find().lean()).map(d => d.patient + ':' + d.doctor + ':' + d.day + '(' + typeof d.day + '):' + d.time + ':' + d.status));
const withFile = (name, a, b) => Object.assign({}, B.files, { [name]: rep(B.files[name], a, b) });

(async () => {
  mongod = await MongoMemoryServer.create();
  M = await start(B.files); await reseed();
  const browser = await chromium.launch();
  const context = await browser.newContext();
  let page = await context.newPage();
  const net = [], errs = [];
  function watch(p) {
    p.on('response', r => { if (r.url().includes('/api/')) net.push(r.request().method() + ' ' + r.url().replace(BASE, '') + ' ' + r.status()); });
    p.on('pageerror', e => errs.push(e.message.slice(0, 140)));
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 140)); });
  }
  watch(page);
  const rows = () => page.$$eval('li', ls => ls.map(l => l.innerText.replace(/\s+/g, ' ').trim()));
  const cartText = () => page.locator('.summary').innerText();
  const errText = async () => (await page.locator('.error').count()) ? J(await page.locator('.error').allInnerTexts()) : 'none';
  const row = name => page.locator('li', { hasText: name });
  async function open(clear) {
    if (clear) { await page.goto(BASE + '/__files'); await page.evaluate(() => localStorage.clear()); }
    net.length = 0; errs.length = 0; await page.goto(URL); await page.waitForSelector('h1', { timeout: 20000 }); await page.waitForTimeout(500);
  }
  const wait = ms => page.waitForTimeout(ms || 500);
  async function loginAs(u, p) { await page.fill('input[placeholder=Username]', u); await page.fill('input[placeholder=Password]', p); await page.click('button:has-text("Log in")'); await wait(); }
  const storage = async () => { const o = await page.evaluate(() => ({ token: localStorage.getItem('token'), user: localStorage.getItem('user') })); if (o.token && o.token.length > 30) o.token = o.token.slice(0, 20) + '...'; return J(o); };
  const J2 = x => JSON.stringify(x);
  global.J = J;

  const main = async () => J((await page.locator('body').innerText()).replace(/\n+/g, ' | '));
  const docSel = 'main > div select:nth-of-type(1)', daySel = 'main > div select:nth-of-type(2)';
  const H = tok => ({ 'Content-Type': 'application/json', 'X-Auth': tok });
  const tokenOf = async (u, p) => (await (await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: J({ username: u, password: p }) })).json()).token;
  const idOf = async q => String((await M.Appointment.findOne(q))._id);
  let r;

  // S1 first screen
  await open(true); global.__logs = [];
  log('S1 rows', J(await rows()));
  log('S1 summary', J(await cartText()) + ', network ' + J(net) + ', login form ' + await page.locator('input[placeholder=Username]').count() + ', booking form ' + await page.locator('text=Book').count() + ', My appointments ' + await page.locator('text=My appointments').count());

  // S2 filters
  global.__seen = []; global.__logs = []; net.length = 0;
  await page.selectOption(daySel, '2'); await wait();
  log('S2 day Tue: rows', J(await rows()) + ', summary ' + J(await cartText()) + ', network ' + J(net));
  await page.selectOption(docSel, 'Dr. Omar'); await wait();
  log('S2 then doctor Omar: rows', J(await rows()) + ', network ' + J(net) + ', route saw ' + J(global.__seen) + ', server log ' + J(global.__logs));
  await page.selectOption(daySel, ''); await wait();
  log('S2 then any day: rows', J(await rows()) + ', summary ' + J(await cartText()) + ', network count ' + net.length);
  global.__seen = []; await page.selectOption(docSel, ''); await wait();
  log('S2 then all doctors: route saw', J(global.__seen) + ', rows ' + (await rows()).length);
  r = await fetch(BASE + '/api/appointments?doctor=Dr.%20Ali'); log('S2 raw GET ?doctor=Dr. Ali', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/appointments?Doctor=Dr.%20Omar'); log('S2 raw GET ?Doctor= (capital D)', r.status + ' ' + (await r.json()).length + ' items');
  r = await fetch(BASE + '/api/appointment'); log('S2 raw GET /api/appointment (typo)', r.status + ' ' + (await r.text()).replace(/\s+/g, ' ').slice(0, 120));

  // S3 login
  await open(true); global.__logs = [];
  await loginAs('Ali', 'ali2025'); log('S3 username Ali', 'error ' + await errText() + ', network ' + J(net.slice(-1)));
  await page.fill('input[placeholder=Password]', 'ALI2025'); await page.fill('input[placeholder=Username]', 'ali'); await page.click('button:has-text("Log in")'); await wait();
  log('S3 ali / ALI2025', 'error ' + await errText() + ', network ' + J(net.slice(-1)) + ', storage ' + await storage());
  await page.fill('input[placeholder=Password]', 'ali2025'); await page.click('button:has-text("Log in")'); await wait();
  log('S3 ali / ali2025 screen', await main());
  log('S3 storage', await storage() + ', server log ' + J(global.__logs));
  const aliTok = await page.evaluate(() => localStorage.getItem('token'));
  log('S3 token payload', Buffer.from(aliTok.split('.')[1], 'base64').toString() + ', segments ' + aliTok.split('.').length);
  r = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"ali","password":"ali2025"}' });
  log('S3 raw login body', r.status + ' keys ' + Object.keys(await r.json()).join(','));
  r = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"zaid","password":"x"}' });
  log('S3 raw login unknown user', r.status + ' ' + await r.text());
  await open(); log('S3 after refresh', await main());

  // S4 booking as ali
  net.length = 0; global.__seen = [];
  await page.fill('input[name=time]', '9:30'); await page.selectOption('select[name=day]', '2'); await page.click('button:has-text("Book")'); await wait();
  log('S4 book Huda Tue 9:30 (taken)', 'error ' + await errText() + ', network ' + J(net) + ', time box ' + J(await page.inputValue('input[name=time]')));
  net.length = 0;
  await page.fill('input[name=time]', ''); await page.click('button:has-text("Book")'); await wait();
  log('S4 book with empty time', 'error ' + await errText() + ', network ' + J(net));
  net.length = 0; global.__seen = [];
  await page.selectOption('select[name=doctor]', 'Dr. Omar'); await page.selectOption('select[name=day]', '4'); await page.fill('input[name=time]', '8:45'); await page.click('button:has-text("Book")'); await wait();
  log('S4 book Omar Thu 8:45 (the cancelled slot)', 'error ' + await errText() + ', network ' + J(net) + ', route saw ' + J(global.__seen) + ', rows ' + J(await rows()) + ', summary ' + J(await cartText()));
  log('S4 form after', J([await page.inputValue('select[name=doctor]'), await page.inputValue('select[name=day]'), await page.inputValue('input[name=time]')]) + ', db ' + await docs());
  net.length = 0;
  await page.selectOption('select[name=day]', '1'); await page.fill('input[name=time]', '7:00'); await page.click('button:has-text("Book")'); await wait();
  log('S4 book Omar Mon 7:00', 'network ' + J(net) + ', rows ' + J(await rows()));
  await open(); log('S4 after refresh rows', J(await rows()));
  net.length = 0; await page.click('text=My appointments'); await wait();
  log('S4 My appointments', 'rows ' + J(await rows()) + ', network ' + J(net) + ', summary ' + J(await cartText()));
  await page.selectOption(daySel, '4'); await wait();
  log('S4 then day Thu', 'rows ' + J(await rows()) + ', network ' + J(net));
  // cancel own
  net.length = 0; global.__seen = [];
  await row('Thu 8:45, Dr. Omar: ali').getByText('Cancel').click(); await wait();
  log('S4 cancel Thu 8:45', 'network ' + J(net) + ', route saw ' + J(global.__seen) + ', rows ' + J(await rows()));
  await reseed();

  // S5 logout
  await open(); await page.click('text=Log out'); await wait();
  log('S5 logout', await main() + ', storage ' + await storage());
  await open(); log('S5 logout then refresh', (await main()).slice(0, 60) + ', storage ' + await storage());

  // S6 staff
  await open(true); await loginAs('nurse', 'clinic1');
  log('S6 nurse screen', await main() + ', Mark done ' + await page.locator('text=Mark done').count() + ', Cancel ' + await page.locator('text=Cancel').count());
  net.length = 0;
  await row('9:30').getByText('Mark done').click(); await wait();
  log('S6 mark done 9:30', 'network ' + J(net) + ', row ' + J(await row('9:30').innerText()) + ', summary ' + J(await cartText()));
  const nurseTok = await tokenOf('nurse', 'clinic1');
  const id930 = await idOf({ time: '9:30' });
  r = await fetch(BASE + '/api/appointments/' + id930, { method: 'PUT', headers: H(nurseTok), body: '{"status":"done"}' }); log('S6 raw PUT done again', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/appointments/' + id930, { method: 'PUT', headers: H(nurseTok), body: '{"status":"finished"}' }); log('S6 raw PUT status finished', r.status + ' ' + await r.text() + ', db ' + await docs());
  await open(); log('S6 after finished, row', J(await row('9:30').innerText()) + ', summary ' + J(await cartText()));
  r = await fetch(BASE + '/api/appointments/' + id930, { method: 'PUT', headers: H(nurseTok), body: '{}' }); log('S6 raw PUT empty body', r.status + ' ' + await r.text() + ', db ' + await docs());
  r = await fetch(BASE + '/api/appointments/6b0000000000000000000000', { method: 'PUT', headers: H(nurseTok), body: '{"status":"done"}' }); log('S6 raw PUT missing valid id', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/appointments/abc', { method: 'PUT', headers: H(nurseTok), body: '{"status":"done"}' }); log('S6 raw PUT id abc', r.status + ' ' + (await r.text()).slice(0, 120));
  const aliT = await tokenOf('ali', 'ali2025'), monaT = await tokenOf('mona', 'mona77');
  r = await fetch(BASE + '/api/appointments/' + id930, { method: 'PUT', headers: H(aliT), body: '{"status":"done"}' }); log('S6 raw PUT as ali', r.status + ' ' + await r.text());
  await reseed();

  // S7 delete and ids
  const ida = await idOf({ time: '9:30' });
  r = await fetch(BASE + '/api/appointments/' + ida, { method: 'DELETE', headers: H(monaT) }); log('S7 mona DELETE ali 9:30', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/appointments/' + ida, { method: 'DELETE', headers: H(nurseTok) }); log('S7 nurse DELETE ali 9:30', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/appointments/' + ida, { method: 'DELETE', headers: H(aliT) }); log('S7 ali DELETE 9:30', r.status + ' [' + await r.text() + ']');
  r = await fetch(BASE + '/api/appointments/' + ida, { method: 'DELETE', headers: H(aliT) }); log('S7 ali DELETE 9:30 again', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/appointments/abc', { method: 'DELETE', headers: H(aliT) }); log('S7 DELETE id abc', r.status + ' ' + (await r.text()).replace(/\s+/g, ' ').slice(0, 140) + ' | procErr ' + J(procErr.slice(-2)));
  r = await fetch(BASE + '/api/appointments/' + ida); log('S7 GET by id after delete', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/appointments/abc'); log('S7 GET by id abc', r.status + ' ' + (await r.text()).slice(0, 140));
  r = await fetch(BASE + '/api/appointments/' + (await idOf({ time: '11:00' }))); log('S7 GET by id 11:00', r.status + ' ' + (await r.text()).slice(0, 160));
  r = await fetch(BASE + '/api/appointments/mine', { headers: H(monaT) }); log('S7 GET /mine as mona', r.status + ' ' + J((await r.json()).map(a => a.time)));
  r = await fetch(BASE + '/api/appointments/mine'); log('S7 GET /mine no header', r.status + ' ' + await r.text());
  await reseed();

  // S8 POST edge cases (raw)
  const post = async (body, tok) => { const x = await fetch(BASE + '/api/appointments', { method: 'POST', headers: H(tok || aliT), body: J(body) }); return x.status + ' ' + (await x.text()).slice(0, 200); };
  log('S8 POST day 6', await post({ doctor: 'Dr. Huda', day: '6', time: '9:00' }));
  log('S8 POST day "Tue"', await post({ doctor: 'Dr. Huda', day: 'Tue', time: '9:00' }) + ' | procErr ' + J(procErr.slice(-1)));
  log('S8 POST doctor Dr. Ali', await post({ doctor: 'Dr. Ali', day: '3', time: '9:00' }));
  log('S8 POST with patient mona, fee 0, room 5', await post({ doctor: 'Dr. Huda', day: '3', time: '9:00', patient: 'mona', fee: 0, room: 5 }));
  log('S8 POST same slot again as mona', await post({ doctor: 'Dr. Huda', day: 3, time: '9:00' }, monaT));
  log('S8 POST same slot time 09:00', await post({ doctor: 'Dr. Huda', day: 3, time: '09:00' }, monaT));
  log('S8 POST as nurse', await post({ doctor: 'Dr. Omar', day: '5', time: '12:00' }, nurseTok));
  log('S8 POST no token', await post({ doctor: 'Dr. Omar', day: '5', time: '13:00' }, ''));
  log('S8 db', await docs());
  await reseed();

  // S9 tokens
  const parts = aliT.split('.'); const pl = JSON.parse(Buffer.from(parts[1], 'base64').toString()); pl.role = 'staff';
  const forged = parts[0] + '.' + Buffer.from(J(pl)).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_') + '.' + parts[2];
  r = await fetch(BASE + '/api/appointments/' + await idOf({ time: '9:30' }), { method: 'PUT', headers: H(forged), body: '{"status":"done"}' }); log('S9 PUT with role edited to staff', r.status + ' ' + await r.text());
  const jwt = require('jwt-simple');
  const other = jwt.encode({ username: 'nurse', role: 'staff' }, 'other-secret');
  r = await fetch(BASE + '/api/appointments/mine', { headers: H(other) }); log('S9 token signed with another secret', r.status + ' ' + await r.text());
  await open(true);
  log('S9 X-Auth with empty localStorage, from the page', await page.evaluate(async () => { const x = await fetch('/api/appointments/mine', { headers: { 'X-Auth': localStorage.getItem('token') } }); return x.status + ' ' + await x.text(); }) + ', checkToken saw ' + J(global.__seen.filter(s => 'xauth' in s).slice(-1)));
  const bc = require('bcryptjs'); const h1 = bc.hashSync('ali2025', 10), h2 = bc.hashSync('ali2025', 10);
  log('S9 bcrypt', 'length ' + h1.length + ', two hashes equal ' + (h1 === h2) + ', compareSync ' + bc.compareSync('ali2025', h2) + ', compareSync ALI2025 ' + bc.compareSync('ALI2025', h1) + ', stored ali hash starts ' + B.seed.User[1].password.slice(0, 7));

  // S10 server down
  await page.route('**/api/**', rt => rt.abort());
  await open(true);
  log('S10 page with the server down', await main() + ', page errors ' + J(errs.filter(e => !/Failed to load resource/.test(e))));
  await page.unroute('**/api/**');

  // S11 the logger
  await open(true); global.__logs = [];
  await loginAs('ali', 'ali2025'); await page.selectOption(docSel, 'Dr. Huda'); await wait(); await page.click('text=My appointments'); await wait();
  log('S11 server log: login, doctor Huda, My appointments', J(global.__logs));

  // variants
  const variant = async (label, files, fn) => { procErr.length = 0; M = await start(files); await reseed(); try { await fn(); } catch (e) { log(label + ' FAILED', String(e.message).split('\n')[0]); } M = await start(B.files); await reseed(); };
  const APP = 'client/src/App.jsx', ROUTES = 'server/routes/appointments.js', SRV = 'server/server.js';
  await variant('V1 Number removed', withFile(APP, 'a.day === Number(day)', 'a.day === day'), async () => {
    await open(true); await page.selectOption(daySel, '2'); await wait(); log('V1 day Tue without Number()', J(await rows()) + ', summary ' + J(await cartText()));
  });
  await variant('V2 deps removed', withFile(APP, '   }, [doctor]);', '   });'), async () => {
    await open(true); await wait(1500); log('V2 no dependency array: GETs in 2 s', net.filter(x => x.startsWith('GET')).length);
  });
  await variant('V3 deps []', withFile(APP, '   }, [doctor]);', '   }, []);'), async () => {
    await open(true); await page.selectOption(docSel, 'Dr. Omar'); await wait(); log('V3 [] then doctor Omar', 'network ' + J(net) + ', rows ' + J(await rows()));
  });
  await variant('V4 setItem without stringify', withFile('client/src/Login.jsx', 'localStorage.setItem("user", JSON.stringify(result.user));', 'localStorage.setItem("user", result.user);'), async () => {
    await open(true); await loginAs('ali', 'ali2025'); log('V4 after login', await main() + ', storage ' + await storage());
    errs.length = 0; await page.goto(URL); await wait(1500);
    log('V4 after refresh', 'h1 count ' + await page.locator('h1').count() + ', errors ' + J(errs.slice(0, 2)));
  });
  await variant('V5 next() removed from logger', withFile(SRV, '   next();\n});', '});'), async () => {
    await page.goto(BASE + '/__files'); await page.evaluate(() => localStorage.clear()); net.length = 0; errs.length = 0;
    await page.goto(URL); await page.waitForSelector('h1'); await wait(2500);
    log('V5 no next(): after 2.5 s', await main() + ', responses ' + J(net) + ', server log ' + J(global.__logs.slice(-2)));
  });
  await variant('V6 logger after the routes', withFile(SRV, 'app.use(function (req, res, next) {\n   console.log(`${req.method} ${req.path}`);\n   next();\n});\napp.use("/api/appointments", appointments);\napp.use("/api/auth", auth);', 'app.use("/api/appointments", appointments);\napp.use("/api/auth", auth);\napp.use(function (req, res, next) {\n   console.log(`${req.method} ${req.path}`);\n   next();\n});'), async () => {
    global.__logs = []; await open(true); await fetch(BASE + '/api/appointment');
    log('V6 logger last: server log after page load and GET /api/appointment', J(global.__logs));
  });
  await variant('V7 express.json removed', withFile(SRV, 'app.use(express.json());\n', ''), async () => {
    await open(true); await loginAs('ali', 'ali2025');
    log('V7 login without express.json', 'network ' + J(net.slice(-1)) + ', screen ' + await main() + ', page errors ' + J(errs.slice(0, 2)));
  });
  await variant('V8 /mine below /:id', Object.assign({}, B.files, { [ROUTES]: (() => { const m = 'router.get("/mine", checkToken, async function (req, res) {\n   const list = await Appointment.find({ patient: req.user.username });\n   res.json(list);\n});\n\n'; let s = rep(B.files[ROUTES], m, ''); return rep(s, '// A patient books', m + '// A patient books'); })() }), async () => {
    await open(true); await loginAs('ali', 'ali2025'); net.length = 0; await page.click('text=My appointments'); await wait();
    log('V8 /mine below /:id, My appointments', 'network ' + J(net) + ', error ' + await errText() + ', rows ' + (await rows()).length);
  });
  await variant('V9 runValidators', withFile(ROUTES, '{ status: req.body.status });', '{ status: req.body.status }, { runValidators: true });'), async () => {
    const t = await tokenOf('nurse', 'clinic1'); const x = await fetch(BASE + '/api/appointments/' + await idOf({ time: '9:30' }), { method: 'PUT', headers: H(t), body: '{"status":"finished"}' });
    log('V9 runValidators: PUT finished', x.status + ' ' + (await x.text()).slice(0, 160));
  });
  await variant('V10 return removed before 401 Staff only', withFile(ROUTES, '      return res.status(401).json({ error: "Staff only" });', '      res.status(401).json({ error: "Staff only" });'), async () => {
    const t = await tokenOf('ali', 'ali2025'); const x = await fetch(BASE + '/api/appointments/' + await idOf({ time: '9:30' }), { method: 'PUT', headers: H(t), body: '{"status":"done"}' });
    await new Promise(r => setTimeout(r, 300));
    log('V10 no return, ali PUT done', x.status + ' ' + await x.text() + ', db ' + await docs() + ', procErr ' + J(procErr.slice(-1)));
  });
  await variant('V11 cancel checks status === 200', withFile('client/src/AppointmentCard.jsx', 'if (status === 204) {', 'if (status === 200) {'), async () => {
    await open(true); await loginAs('ali', 'ali2025'); net.length = 0; await row('9:30').getByText('Cancel').click(); await wait();
    log('V11 Cancel with === 200', 'network ' + J(net) + ', rows ' + J(await rows())); await open(); log('V11 after refresh', J(await rows()));
  });
  await variant('V12 days array starts at Mon', withFile('client/src/AppointmentCard.jsx', '["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]', '["Mon", "Tue", "Wed", "Thu", "Fri"]'), async () => {
    await open(true); log('V12 rows', J(await rows()));
  });
  await variant('V13 add without spread (push)', withFile(APP, '      setAppointments([...appointments, appt]);', '      appointments.push(appt);\n      setAppointments(appointments);'), async () => {
    await open(true); await loginAs('ali', 'ali2025'); await page.selectOption('select[name=day]', '3'); await page.fill('input[name=time]', '9:00'); await page.click('button:has-text("Book")'); await wait();
    log('V13 push then same array', 'network ' + J(net.slice(-1)) + ', rows ' + (await rows()).length + ', summary ' + J(await cartText()));
  });

  await variant('V14 checkToken secret changed', withFile('server/middleware/checkToken.js', 'const secret = "clinic-secret";', 'const secret = "clinic-key";'), async () => {
    await open(true); await loginAs('ali', 'ali2025'); log('V14 after login', (await main()).slice(0, 40));
    net.length = 0; await page.selectOption('select[name=day]', '3'); await page.fill('input[name=time]', '9:00'); await page.click('button:has-text("Book")'); await wait();
    log('V14 book Wed 9:00', 'network ' + J(net) + ', error ' + await errText() + ', rows ' + (await rows()).length);
  });

  // pure JS
  log('J1 string compare', J(['9:30', '11:00', '10:00', '8:45'].sort()) + ', "11:00" < "9:30" ' + ('11:00' < '9:30'));
  log('J2 JSON.parse(null)', J(JSON.parse(null)) + ', String(obj) ' + J(String({ username: 'ali' })));
  log('J3 "2" === 2', ('2' === 2) + ', 2 === Number("2") ' + (2 === Number('2')) + ', Number("") ' + Number(''));
  { const filter = {}; filter.doctor = 'x'; log('J4 const object gets a property', J(filter)); }
  log('J5 fees as strings', J(0 + '150' + '150') + ', numbers ' + (0 + 150 + 150));

  fs.writeFileSync(path.join(__dirname, 'KEYS.md'), '# Clinic Appointments (mock 2): keys checked on Node ' + process.version + ', Express ' + require('express/package.json').version +
    ', Mongoose ' + require('mongoose/package.json').version + ', jwt-simple 0.6, bcryptjs 3, React 18.3.1 in Chromium (playwright-core 1.66)\n\n' + out.join('\n') + (fs.existsSync(path.join(__dirname, '..', 'questions.js')) ? '\n\n## Items and the runs behind their keys\n' + itemMap() : '') + '\n');
  console.error = origErr;
  await browser.close(); await mongoose.disconnect(); global.__srv.close(); await mongod.stop();
  process.exit(0);
})().catch(e => { console.error = origErr; console.error(e); process.exit(1); });
