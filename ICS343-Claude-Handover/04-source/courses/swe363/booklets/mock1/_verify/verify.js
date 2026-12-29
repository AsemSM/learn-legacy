/* Runs the Online Store booklet's real code (booklet.js) and logs what every key in questions.js depends on.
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
  return c.QB.map(q => '- ' + q.id + ' (key ' + 'ABCD'[q.a] + '): ' + q.src.replace('Online Store mock, ', '')).join('\n');
}
let mongod, mongoose;
const dir = path.join(__dirname, 'app');
global.__seen = [];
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
      c = rep(c, 'mongodb://127.0.0.1:27017/store', mongod.getUri('store'));
      c = rep(c, 'app.listen(5000);', 'global.__srv = app.listen(' + PORT + ');');
      c = rep(c, 'const app = express();', 'const app = express();\nglobal.__harness(app);');
    }
    if (n === 'server/middleware/checkToken.js') c = c.replace(/( *const token = req\.headers\[[^\]]+\];)/, '$1\n   global.__seen.push({ xauth: token, type: typeof token });');
    if (n === 'server/routes/products.js') c = c.replace('   try {\n      const products = await Product.find(query)',
      '   global.__seen.push({ query: JSON.stringify(query), reqQuery: JSON.stringify(req.query), maxPriceType: typeof req.query.maxPrice });\n   try {\n      const products = await Product.find(query)');
    if (n === 'server/routes/products.js') c = c.replace('      const result = await Product.updateOne(', '      global.__seen.push({ putId: req.params.id, idType: typeof req.params.id, body: JSON.stringify(req.body) });\n      const result = await Product.updateOne(')
      .replace('      const product = new Product(req.body);', '      global.__seen.push({ postBody: JSON.stringify(req.body), priceType: typeof req.body.price });\n      const product = new Product(req.body);');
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
  return { Product: require(path.join(dir, 'server/models/product.js')), User: require(path.join(dir, 'server/models/user.js')) };
}
let M;
async function reseed() {
  await M.Product.deleteMany({}); await M.User.deleteMany({});
  await M.Product.insertMany(B.seed.Product); await M.User.insertMany(B.seed.User);
}
const docs = async () => J((await M.Product.find().sort({ price: 1 }).lean()).map(d => d.name + ':' + d.price + ':' + d.stock + '(' + (d.stock === null ? 'null' : typeof d.stock) + ')'));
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
  const cartText = () => page.locator('.cart').innerText();
  const errText = async () => (await page.locator('.error').count()) ? J(await page.locator('.error').allInnerTexts()) : 'none';
  const row = name => page.locator('li', { hasText: name });
  async function open(clear) {
    if (clear) { await page.goto(BASE + '/__files'); await page.evaluate(() => localStorage.clear()); }
    net.length = 0; errs.length = 0; await page.goto(URL); await page.waitForSelector('h1', { timeout: 20000 }); await page.waitForTimeout(500);
  }
  const wait = ms => page.waitForTimeout(ms || 500);
  async function loginAs(u, p) { await page.fill('input[placeholder=Username]', u); await page.fill('input[placeholder=Password]', p); await page.click('text=Log in'); await wait(); }
  const storage = async () => { const o = await page.evaluate(() => ({ token: localStorage.getItem('token'), role: localStorage.getItem('role') })); if (o.token && o.token.length > 30) o.token = o.token.slice(0, 20) + '...'; return J(o); };
  const J2 = x => JSON.stringify(x);
  global.J = J;

  // S1 first screen
  await open(true);
  log('S1 first screen rows', J(await rows()));
  log('S1 cart', J(await cartText()) + ', network ' + J(net) + ', login form ' + await page.locator('input[placeholder=Username]').count() + ', add form ' + await page.locator('text=Add product').count());
  log('S1 Desk lamp row innerText', J(await row('Desk lamp').innerText()) + ', Notebook row ' + J(await row('Notebook').innerText()));

  // S2 cart
  await row('Notebook').locator('input').fill('2'); await wait(200);
  log('S2 Notebook 2', J(await cartText()));
  await row('JS Guide').locator('input').fill('1'); await wait(200);
  log('S2 then JS Guide 1', J(await cartText()));
  await row('Notebook').locator('input').fill(''); await wait(200);
  log('S2 then Notebook cleared', J(await cartText()));
  await open(); await row('Headphones').locator('input').fill('3'); await wait(200);
  log('S2 fresh, Headphones 3', J(await cartText()));
  await open(); await row('Notebook').locator('input').fill('0'); await wait(200);
  log('S2 fresh, Notebook 0', J(await cartText()));
  await open(); await row('Desk lamp').locator('input').fill('2'); await row('Notebook').locator('input').fill('1'); await wait(200);
  log('S2 fresh, Desk lamp 2 then Notebook 1', J(await cartText()));

  // S4 search
  await open(); global.__seen = [];
  await page.click('text=Search'); await wait();
  log('S4 Search with defaults: network', J(net) + ', route saw ' + J(global.__seen.filter(s => s.query)));
  await page.click('text=Search'); await wait();
  log('S4 Search again: network', J(net));
  global.__seen = [];
  await page.selectOption('select', 'Electronics'); await page.fill('input[placeholder="Max price"]', '20'); await page.click('text=Search'); await wait();
  log('S4 Electronics, 20: rows', J(await rows()) + ', route saw ' + J(global.__seen.filter(s => s.query)) + ', network ' + J(net));
  await page.fill('input[placeholder="Max price"]', 'abc'); await page.click('text=Search'); await wait();
  log('S4 then maxPrice abc: rows', J(await rows()) + ', error ' + await errText() + ', network ' + J(net.slice(-1)));
  await page.selectOption('select', ''); await page.fill('input[placeholder="Max price"]', '20'); global.__seen = []; await page.click('text=Search'); await wait();
  log('S4 then All, 20: rows', J(await rows()) + ', error ' + await errText() + ', route saw ' + J(global.__seen.filter(s => s.query)));
  await open(); await page.selectOption('select', 'Books'); await page.click('text=Search'); await wait();
  log('S4 fresh Books, empty max: rows', J(await rows()) + ', network ' + J(net));
  let r = await fetch(BASE + '/api/products?category=Toys'); log('S4 raw GET ?category=Toys', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/products?maxPrice=abc'); log('S4 raw GET ?maxPrice=abc', r.status + ' ' + (await r.text()).slice(0, 200));
  r = await fetch(BASE + '/api/products?maxprice=5'); log('S4 raw GET ?maxprice=5 (lowercase p)', r.status + ' ' + J((await r.json()).map(p => p.name)));

  // S6 login
  await open(true);
  await loginAs('Admin', 'store123'); log('S6 username Admin', 'error ' + await errText() + ', network ' + J(net.slice(-1)));
  await page.fill('input[placeholder=Username]', 'admin'); await page.fill('input[placeholder=Password]', 'Store123'); await page.click('text=Log in'); await wait();
  log('S6 admin / Store123', 'error ' + await errText() + ', storage ' + await storage());
  await page.fill('input[placeholder=Password]', 'store123'); await page.click('text=Log in'); await wait();
  log('S6 admin / store123: screen', J(await page.locator('main').innerText()).slice(0, 400));
  log('S6 storage', await storage());
  const adminTok = await page.evaluate(() => localStorage.getItem('token'));
  log('S6 token payload (base64 decoded)', Buffer.from(adminTok.split('.')[1], 'base64').toString() + ', segments ' + adminTok.split('.').length);
  r = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"admin","password":"store123"}' });
  log('S6 raw login body keys', r.status + ' ' + Object.keys(await r.json()).join(','));
  // after login: buttons
  log('S6 admin buttons', 'Restock ' + await page.locator('text=Restock').count() + ', Delete ' + await page.locator('button', { hasText: 'Delete' }).count() + ', Add product ' + await page.locator('text=Add product').count());

  // S7 refresh with quantities
  await row('Notebook').locator('input').fill('2'); await wait(200);
  await open();
  log('S7 refresh after login + quantity', J(await page.locator('main').innerText()).slice(0, 300) + ' | storage ' + await storage());

  // S8 restock
  global.__seen = []; net.length = 0;
  await row('JS Guide').getByText('Restock').click(); await wait();
  log('S8 restock JS Guide: network', J(net) + ', row ' + J(await row('JS Guide').innerText()) + ', db ' + await docs());
  await row('Desk lamp').getByText('Restock').click(); await wait();
  log('S8 restock Desk lamp: row', J(await row('Desk lamp').innerText()) + ', db ' + await docs());
  await reseed();
  // S35 double click restock with a slow server
  await open();
  await page.route('**/api/products/*', async rt => { await new Promise(x => setTimeout(x, 400)); await rt.continue(); });
  net.length = 0;
  await row('JS Guide').getByText('Restock').click(); await row('JS Guide').getByText('Restock').click(); await wait(1200);
  log('S35 two quick Restock clicks: network', J(net) + ', row ' + J(await row('JS Guide').innerText()) + ', db ' + await docs());
  await page.unroute('**/api/products/*');
  await open(); log('S35 after refresh', J(await row('JS Guide').innerText()));
  await reseed();

  // S9 add product
  await open();
  const add = async (o) => { for (const [k, v] of Object.entries(o)) { if (k === 'category') await page.selectOption('select[name=category]', v); else await page.fill(`input[name=${k}]`, v); } net.length = 0; await page.click('text=Add product'); await wait(); };
  let bodyCap = null; page.on('response', async rr => { if (rr.url().endsWith('/api/products') && rr.request().method() === 'POST') { try { bodyCap = await rr.text(); } catch (e) {} } });
  await add({ name: 'Pencil', price: '1.25', stock: '', category: 'Stationery' });
  log('S9 add Pencil 1.25 stock empty: network', J(net) + ', body ' + bodyCap + ', rows ' + J(await rows()) + ', form after ' + J(await page.$$eval('input[name]', is => is.map(i => i.value))));
  log('S9 db', await docs());
  await row('Pencil').getByText('Restock').click(); await wait();
  log('S9 restock Pencil', J(await row('Pencil').innerText()) + ', db ' + await docs());
  await open(); log('S9 after refresh rows', J(await rows()));
  await reseed(); await open();
  await add({ name: '', price: '5', stock: '1', category: 'Books' });
  log('S10 add empty name', 'network ' + J(net) + ', error ' + await errText());
  await add({ name: 'Mug', price: 'abc', stock: '1', category: 'Books' });
  log('S11 add price abc', 'network ' + J(net) + ', error ' + await errText());
  await add({ name: 'Mug', price: '6', stock: '2', category: 'Books' });
  log('S11b add Mug after errors', 'network ' + J(net) + ', error ' + await errText() + ', last row ' + J((await rows()).slice(-1)) + ', body ' + bodyCap);
  await reseed();

  // S12 delete, then a stale second tab
  await open();
  const page2 = await context.newPage(); await page2.goto(URL); await page2.waitForSelector('li'); await page2.waitForTimeout(400);
  net.length = 0;
  await row('JS Guide').getByText('Delete').click(); await wait();
  log('S12 delete JS Guide: network', J(net) + ', rows ' + J(await rows()));
  const net2 = []; page2.on('response', rr => { if (rr.url().includes('/api/')) net2.push(rr.request().method() + ' ' + rr.status()); });
  await page2.locator('li', { hasText: 'JS Guide' }).getByText('Delete').click(); await page2.waitForTimeout(500);
  log('S12 second tab deletes JS Guide again', J(net2) + ', rows ' + J(await page2.$$eval('li', ls => ls.map(l => l.innerText.replace(/\s+/g, ' ').trim()))) + ', errors shown ' + await page2.locator('.error').count());
  await page2.close();
  await reseed();

  // S31 logout then login form state
  await open();
  await page.click('text=Log out'); await wait(200);
  log('S31 after Log out', J(await page.locator('main').innerText()).slice(0, 200) + ', storage ' + await storage() + ', login inputs ' + J(await page.$$eval('form input', is => is.map(i => i.value))));
  await loginAs('admin', 'wrong'); log('S31 wrong password', await errText());
  await page.fill('input[placeholder=Password]', 'store123'); await page.click('text=Log in'); await wait();
  await page.click('text=Log out'); await wait(200);
  log('S31 bad password, good login, Log out again: login form', J(await page.$$eval('form input', is => is.map(i => i.value))) + ', error ' + await errText());

  // S13 Sara, then role edited to admin
  await open(true); await loginAs('sara', 'sara2024');
  log('S13 sara screen', J(await page.locator('main').innerText()).slice(0, 300) + ', Restock buttons ' + await page.locator('text=Restock').count());
  await page.evaluate(() => localStorage.setItem('role', 'admin')); await open();
  log('S13 role edited, refresh', 'Restock ' + await page.locator('text=Restock').count() + ', add form ' + await page.locator('text=Add product').count() + ', text ' + J((await page.locator('main').innerText()).slice(0, 60)));
  net.length = 0; await row('JS Guide').getByText('Restock').click(); await wait();
  log('S13 Restock as edited role', J(net) + ', row ' + J(await row('JS Guide').innerText()) + ', error ' + await errText() + ', db ' + await docs());
  await add({ name: 'Mug', price: '6', stock: '2', category: 'Books' });
  log('S13 Add as edited role', J(net) + ', body ' + bodyCap + ', error ' + await errText());
  net.length = 0; await row('JS Guide').getByText('Delete').click(); await wait();
  log('S13 Delete as edited role', J(net) + ', rows ' + J(await rows()));
  const saraTok = await page.evaluate(() => localStorage.getItem('token'));
  log('S13 sara payload', Buffer.from(saraTok.split('.')[1], 'base64').toString());
  // S15 tampered payload
  const fake = saraTok.split('.'); fake[1] = Buffer.from(JSON.stringify({ username: 'sara', role: 'admin' })).toString('base64url');
  r = await fetch(BASE + '/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Auth': fake.join('.') }, body: '{"name":"Mug","price":6}' });
  log('S15 tampered token (role admin, old signature)', r.status + ' ' + await r.text());
  // S14 no token, role admin
  await page.evaluate(() => { localStorage.removeItem('token'); localStorage.setItem('role', 'admin'); }); await open();
  global.__seen = [];
  await add({ name: 'Mug', price: '6', stock: '2', category: 'Books' });
  log('S14 no token, role admin: Add', J(net) + ', server saw X-Auth ' + J(global.__seen.filter(s => 'xauth' in s)) + ', error ' + await errText());
  r = await fetch(BASE + '/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"name":"Mug","price":6}' });
  log('S14 raw POST without the header', r.status + ' ' + await r.text());
  await reseed();

  // S25 bcrypt
  const bcrypt = require('bcryptjs');
  const stored = B.seed.User[0].password, again = bcrypt.hashSync('store123', 10);
  log('S25 bcrypt', 'stored length ' + stored.length + ', new hash equal to stored ' + (again === stored) + ', compareSync(store123) ' + bcrypt.compareSync('store123', stored) + ', compareSync(Store123) ' + bcrypt.compareSync('Store123', stored) + ', new hash starts ' + again.slice(0, 7) + ', compareSync(store123, new hash) ' + bcrypt.compareSync('store123', again));

  // S21 server restart keeps the token working
  await open(true); await loginAs('admin', 'store123');
  M = await start(B.files); await open();
  net.length = 0; await row('Notebook').getByText('Restock').click(); await wait();
  log('S21 after a server restart', 'signed-in text ' + J((await page.locator('main').innerText()).slice(0, 50)) + ', restock ' + J(net));
  await reseed();

  // S23, S24 raw PUT / DELETE with the admin token
  const H = { 'Content-Type': 'application/json', 'X-Auth': adminTok };
  const jsId = String((await M.Product.findOne({ name: 'JS Guide' }))._id);
  r = await fetch(BASE + '/api/products/' + jsId, { method: 'PUT', headers: H, body: '{"stock":-5}' }); log('S23 PUT stock -5', r.status + ' ' + (await r.text()).slice(0, 160) + ', db ' + await docs());
  r = await fetch(BASE + '/api/products/' + jsId, { method: 'PUT', headers: H, body: '{"stock":"8"}' }); log('S23 PUT stock "8"', r.status + ' ' + (await r.text()) + ', db ' + await docs());
  r = await fetch(BASE + '/api/products/' + jsId, { method: 'PUT', headers: H, body: '{"stock":3}' }); log('S23 PUT same value 3', r.status + ' ' + (await r.text()) + ' length ' + r.headers.get('content-length'));
  r = await fetch(BASE + '/api/products/6650a1b2c3d4e5f6a7b8c9d0', { method: 'PUT', headers: H, body: '{"stock":3}' }); log('S24 PUT unknown valid id', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/products/abc', { method: 'PUT', headers: H, body: '{"stock":3}' }); log('S24 PUT id abc', r.status + ' ' + (await r.text()).slice(0, 120));
  r = await fetch(BASE + '/api/products/abc', { method: 'DELETE', headers: H }); log('S24 DELETE id abc', r.status + ' ' + (await r.text()).slice(0, 120));
  r = await fetch(BASE + '/api/products', { method: 'DELETE', headers: H }); log('S24 DELETE without id', r.status + ' ' + (await r.text()).slice(0, 120));
  r = await fetch(BASE + '/api/products/' + jsId, { method: 'PUT', headers: H, body: '{"category":"Toys"}' }); log('S23 PUT category Toys', r.status + ' ' + (await r.text()).slice(0, 160));
  r = await fetch(BASE + '/api/products', { method: 'POST', headers: H, body: '{"name":"Cable","price":3,"color":"red"}' }); log('S23 POST extra field color, no stock, no category', r.status + ' ' + await r.text());
  r = await fetch(BASE + '/api/products', { method: 'POST', headers: H, body: '{"name":"Ruler","price":2,"stock":""}' }); log('S23 POST stock ""', r.status + ' ' + await r.text());
  await reseed();

  // S22 server unreachable: every /api request aborted, like a stopped server
  await page.route('**/api/**', rt => rt.abort());
  await open(true);
  log('S22 page loads with the server down', 'rows ' + J(await rows()) + ', error ' + await errText() + ', cart ' + J(await cartText()) + ', page errors ' + J(errs.filter(e => !/Failed to load resource/.test(e))));
  await page.unroute('**/api/**');
  await open(); await page.route('**/api/**', rt => rt.abort());
  await page.click('text=Search'); await wait();
  log('S22 list loaded, then server down, Search', 'rows ' + J(await rows()) + ', error ' + await errText());
  await loginAs('admin', 'store123'); log('S22 login with the server down', 'error ' + await errText() + ', page errors ' + J(errs.filter(e => !/Failed to load resource/.test(e))));
  await page.unroute('**/api/**');

  // ---------- one-line modifications ----------
  const variant = async (label, files, fn) => { procErr.length = 0; M = await start(files); await reseed(); await fn(); M = await start(B.files); await reseed(); };

  await variant('S5 effect without [search]', withFile('client/src/App.jsx', '   }, [search]);', '   });'), async () => {
    await open(true); await wait(1500); const n = net.filter(x => x.startsWith('GET')).length; log('S5 no dependency array: GET requests in about 2 s', n + ', first ' + J(net.slice(0, 3)));
  });
  await variant('S5 effect with []', withFile('client/src/App.jsx', '   }, [search]);', '   }, []);'), async () => {
    await open(true); await page.selectOption('select', 'Books'); await page.click('text=Search'); await wait();
    log('S5 [] then Books + Search', 'network ' + J(net) + ', rows ' + J(await rows()));
  });
  await variant('S26 changeQuantity mutates cart', withFile('client/src/App.jsx', '      const newCart = { ...cart };', '      const newCart = cart;'), async () => {
    await open(true); await row('Notebook').locator('input').fill('2'); await wait(300);
    log('S26 newCart = cart, type 2 in Notebook', 'cart ' + J(await cartText()) + ', box ' + J(await row('Notebook').locator('input').inputValue()));
    await page.click('text=Search'); await wait();
    log('S26 then Search (re-render)', 'cart ' + J(await cartText()) + ', box ' + J(await row('Notebook').locator('input').inputValue()));
  });
  await variant('S27 for...in', withFile('client/src/CartSummary.jsx', '   for (let product of products) {', '   for (let product in products) {'), async () => {
    await open(true); await row('Notebook').locator('input').fill('2'); await wait(300);
    log('S27 for...in, Notebook 2', 'cart ' + J(await cartText()) + ', page errors ' + J(errs));
  });
  await variant('S27b Number(quantity)', withFile('client/src/App.jsx', '      newCart[productId] = quantity;', '      newCart[productId] = Number(quantity);'), async () => {
    await open(true); await row('Notebook').locator('input').fill('2'); await row('JS Guide').locator('input').fill('1'); await wait(300);
    log('S27b Number(quantity) on line 35: Notebook 2, JS Guide 1', 'cart ' + J(await cartText()));
    await row('Notebook').locator('input').fill(''); await wait(300);
    log('S27b then Notebook cleared', 'cart ' + J(await cartText()) + ', box ' + J(await row('Notebook').locator('input').inputValue()));
  });
  await variant('S3b stock ternary', withFile('client/src/ProductRow.jsx', '         {product.stock && <span> ({product.stock} left)</span>}', '         {product.stock > 0 && <span> ({product.stock} left)</span>}'), async () => {
    await open(true); log('S3b stock > 0 &&: Desk lamp row', J(await row('Desk lamp').innerText()));
  });
  await variant('S28 swapped ifs', withFile('server/routes/products.js', '   if (req.query.category) {\n      query = { category: req.query.category };\n   }\n   if (req.query.maxPrice) {\n      query.price = { $lte: req.query.maxPrice };\n   }',
    '   if (req.query.maxPrice) {\n      query.price = { $lte: req.query.maxPrice };\n   }\n   if (req.query.category) {\n      query = { category: req.query.category };\n   }'), async () => {
    const x = await fetch(BASE + '/api/products?category=Electronics&maxPrice=20'); log('S28 swapped ifs: ?category=Electronics&maxPrice=20', x.status + ' ' + J((await x.json()).map(p => p.name)));
    const y = await fetch(BASE + '/api/products?maxPrice=20'); log('S28 swapped ifs: ?maxPrice=20', J((await y.json()).map(p => p.name)));
  });
  { const x = await fetch(BASE + '/api/products?category=Electronics&maxPrice=20'); log('S28 base: ?category=Electronics&maxPrice=20', x.status + ' ' + J((await x.json()).map(p => p.name))); }
  await variant('S16 middleware swapped', withFile('server/routes/products.js', 'router.post("/", checkToken, adminOnly,', 'router.post("/", adminOnly, checkToken,'), async () => {
    await open(true); await loginAs('admin', 'store123'); global.__seen = [];
    await add({ name: 'Mug', price: '6', stock: '2', category: 'Books' });
    log('S16 adminOnly before checkToken: Add as admin', J(net) + ', body ' + J(String(bodyCap).slice(0, 120)) + ', error ' + await errText() + ', page errors ' + J(errs.filter(e => !/Failed to load/.test(e))) + ', server ' + J(procErr.slice(0, 2)) + ', checkToken ran ' + global.__seen.filter(s => 'xauth' in s).length + ', db ' + await docs());
  });
  await variant('S17 no express.json()', withFile('server/server.js', 'app.use(express.json());\n', ''), async () => {
    await open(true); await loginAs('admin', 'store123');
    log('S17 no express.json(): login', J(net.slice(-1)) + ', error ' + await errText() + ', page errors ' + J(errs.filter(e => !/Failed to load/.test(e))) + ', server ' + J(procErr.slice(0, 2)) + ', storage ' + await storage());
  });
  await variant('S17b express.json() after the routers', withFile('server/server.js', 'app.use(express.json());\napp.use("/api/products", products);\napp.use("/api/auth", auth);', 'app.use("/api/products", products);\napp.use("/api/auth", auth);\napp.use(express.json());'), async () => {
    const x = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"admin","password":"store123"}' });
    log('S17b json() after routers: login', x.status + ' ' + (await x.text()).slice(0, 100) + ', server ' + J(procErr.slice(0, 1)));
  });
  await variant('S18 no return in checkToken', withFile('server/middleware/checkToken.js', '      return res.status(401).json({ error: "Missing X-Auth header" });', '      res.status(401).json({ error: "Missing X-Auth header" });'), async () => {
    const x = await fetch(BASE + '/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"name":"Mug","price":6}' });
    await new Promise(z => setTimeout(z, 300));
    log('S18 no return: POST without X-Auth', x.status + ' ' + await x.text() + ', server ' + J(procErr.slice(0, 3)) + ', db ' + await docs());
  });
  await variant('S19 X-Auth spelled as sent', withFile('server/middleware/checkToken.js', 'const token = req.headers["x-auth"];', 'const token = req.headers["X-Auth"];'), async () => {
    const x = await fetch(BASE + '/api/products/' + String((await M.Product.findOne({ name: 'JS Guide' }))._id), { method: 'PUT', headers: H, body: '{"stock":8}' });
    log('S19 req.headers["X-Auth"]: admin PUT', x.status + ' ' + await x.text());
  });
  await variant('S20 secret changed only in routes/auth.js', withFile('server/routes/auth.js', 'const secret = "store-secret";', 'const secret = "new-secret";'), async () => {
    await open(true); await loginAs('admin', 'store123');
    log('S20 login', J((await page.locator('main').innerText()).slice(0, 50)) + ', network ' + J(net.slice(-1)));
    net.length = 0; await row('JS Guide').getByText('Restock').click(); await wait();
    log('S20 restock', J(net) + ', row ' + J(await row('JS Guide').innerText()));
    const t = await page.evaluate(() => localStorage.getItem('token'));
    const x = await fetch(BASE + '/api/products/' + String((await M.Product.findOne({ name: 'JS Guide' }))._id), { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Auth': t }, body: '{"stock":8}' });
    log('S20 raw PUT with that token', x.status + ' ' + await x.text());
  });
  await variant('S29 no runValidators', withFile('server/routes/products.js', 'req.body, { runValidators: true });', 'req.body);'), async () => {
    const x = await fetch(BASE + '/api/products/' + String((await M.Product.findOne({ name: 'JS Guide' }))._id), { method: 'PUT', headers: H, body: '{"stock":-5}' });
    log('S29 without runValidators: PUT stock -5', x.status + ' ' + await x.text() + ', db ' + await docs());
  });
  await variant('S30 login without return on Bad username', withFile('server/routes/auth.js', '      return res.status(401).json({ error: "Bad username" });', '      res.status(401).json({ error: "Bad username" });'), async () => {
    const x = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"omar","password":"x"}' });
    await new Promise(z => setTimeout(z, 300));
    log('S30 no return, unknown user', x.status + ' ' + await x.text() + ', server ' + J(procErr.slice(0, 2)));
  });
  await variant('S32 login checks result.role instead of token', withFile('client/src/Login.jsx', '      if (result.token) {', '      if (response.ok) {'), async () => {
    await open(true); await loginAs('admin', 'store123');
    log('S32 Login.jsx uses response.ok', 'screen ' + J((await page.locator('main').innerText()).slice(0, 60)) + ', page errors ' + J(errs));
  });


  // added scenarios
  await open(true); await loginAs('admin', 'store123'); global.__seen = []; net.length = 0;
  await row('JS Guide').getByText('Restock').click(); await wait();
  log('S40 Restock JS Guide: PUT route saw', J(global.__seen.filter(x => x.putId)) + ', network ' + J(net));
  global.__seen = [];
  await add({ name: 'Mug', price: '6', stock: '2', category: 'Books' });
  log('S38 Add Mug: POST route saw', J(global.__seen.filter(x => x.postBody)) + ', response ' + bodyCap);
  await reseed(); await open(); global.__seen = [];
  await page.selectOption('select', 'Books'); await page.click('text=Search'); await wait();
  log('S41 Books, empty max: route saw', J(global.__seen.filter(x => x.query)));
  await variant('S36 replaceInList with braces', withFile('client/src/App.jsx', '      setProducts(products.map(p => p._id === changed._id ? changed : p));', '      setProducts(products.map(p => { p._id === changed._id ? changed : p; }));'), async () => {
    await open(true); await loginAs('admin', 'store123'); net.length = 0; errs.length = 0;
    await row('JS Guide').getByText('Restock').click(); await wait();
    log('S36 braces in map: Restock JS Guide', 'network ' + J(net) + ', li count ' + await page.locator('li').count() + ', h1 count ' + await page.locator('h1').count() + ', page errors ' + J(errs.slice(0, 2)) + ', db ' + await docs());
  });
  await variant('S37a json order 7,9,8', withFile('server/server.js', 'app.use(express.json());\napp.use("/api/products", products);\napp.use("/api/auth", auth);', 'app.use(express.json());\napp.use("/api/auth", auth);\napp.use("/api/products", products);'), async () => {
    const x = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"admin","password":"store123"}' });
    log('S37a order 7, 9, 8: login', x.status);
  });
  await variant('S37b json order 9,7,8', withFile('server/server.js', 'app.use(express.json());\napp.use("/api/products", products);\napp.use("/api/auth", auth);', 'app.use("/api/auth", auth);\napp.use(express.json());\napp.use("/api/products", products);'), async () => {
    const x = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"admin","password":"store123"}' });
    log('S37b order 9, 7, 8: login', x.status);
  });
  await variant('S37c json order 8,7,9', withFile('server/server.js', 'app.use(express.json());\napp.use("/api/products", products);\napp.use("/api/auth", auth);', 'app.use("/api/products", products);\napp.use(express.json());\napp.use("/api/auth", auth);'), async () => {
    const x = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"admin","password":"store123"}' });
    log('S37c order 8, 7, 9: login', x.status);
  });
  await variant('S37d json order 9,8,7', withFile('server/server.js', 'app.use(express.json());\napp.use("/api/products", products);\napp.use("/api/auth", auth);', 'app.use("/api/auth", auth);\napp.use("/api/products", products);\napp.use(express.json());'), async () => {
    const x = await fetch(BASE + '/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"username":"admin","password":"store123"}' });
    log('S37d order 9, 8, 7: login', x.status);
  });
  await variant('S39 modifiedCount', withFile('server/routes/products.js', '      if (result.matchedCount === 0) {', '      if (result.modifiedCount === 0) {'), async () => {
    const id = String((await M.Product.findOne({ name: 'JS Guide' }))._id);
    let x = await fetch(BASE + '/api/products/' + id, { method: 'PUT', headers: H, body: '{"stock":3}' }); const a = x.status;
    x = await fetch(BASE + '/api/products/' + id, { method: 'PUT', headers: H, body: '{"stock":8}' });
    log('S39 modifiedCount on line 36: PUT stock 3 (same), then 8', a + ', ' + x.status);
  });
  { const id = String((await M.Product.findOne({ name: 'JS Guide' }))._id);
    const x = await fetch(BASE + '/api/products/' + id, { method: 'PUT', headers: H, body: '{"stock":3}' }); log('S39 base: PUT stock 3 (same)', x.status); }
  await variant('S32b Login.jsx response.ok, then refresh', withFile('client/src/Login.jsx', '      if (result.token) {', '      if (response.ok) {'), async () => {
    await open(true); await loginAs('admin', 'store123');
    log('S32b before refresh', J((await page.locator('main').innerText()).slice(0, 30)) + ', error ' + await errText() + ', storage ' + await storage());
    await open(); log('S32b after refresh', J((await page.locator('main').innerText()).slice(0, 40)));
  });
  await variant('S42 GET route without try/catch, maxPrice abc', withFile('server/routes/products.js', '   try {\n      const products = await Product.find(query).sort({ price: "asc" });\n      res.json(products);\n   } catch (err) {\n      res.status(400).send(err);\n   }', '   const products = await Product.find(query).sort({ price: "asc" });\n   res.json(products);'), async () => {
    const x = await fetch(BASE + '/api/products?maxPrice=abc'); log('S42 no try/catch: GET ?maxPrice=abc', x.status + ' ' + (await x.text()).slice(0, 60).replace(/\n/g, ' '));
  });

  // S33 pure JS alternatives for line 7 of CartSummary.jsx (quantities arrive as strings "2" then "1")
  const alts = { 'count = count + quantity': (c, q) => c + q, 'count += Number(quantity)': (c, q) => c + Number(q), 'count = quantity + count': (c, q) => q + c, 'count += Number(count + quantity)': (c, q) => c + Number(c + q), 'count += parseInt(quantity)': (c, q) => c + parseInt(q) };
  for (const [k, f] of Object.entries(alts)) { let c = 0; for (const q of ['2', '1']) c = f(c, q); log('S33 ' + k + ' with "2" then "1"', J(c) + ' (' + typeof c + ')'); }
  log('S33 45.99 * "3"', J(45.99 * '3') + ', toFixed(2) ' + J((0 + 45.99 * '3').toFixed(2)) + ', typeof toFixed ' + typeof (1).toFixed(2));
  log('S33 null + 5', J(null + 5) + ', undefined + 5 ' + J(undefined + 5));

  fs.writeFileSync(path.join(__dirname, 'KEYS.md'), '# Online Store (mock 1): keys checked on Node ' + process.version + ', Express ' + require('express/package.json').version +
    ', Mongoose ' + require('mongoose/package.json').version + ', jwt-simple 0.6, bcryptjs 3, React 18.3.1 in Chromium (playwright-core 1.66)\n\n' + out.join('\n') + '\n\n## Items and the runs behind their keys\n' + itemMap() + '\n');
  console.error = origErr;
  await browser.close(); await mongoose.disconnect(); global.__srv.close(); await mongod.stop();
  process.exit(0);
})().catch(e => { console.error = origErr; console.error(e); process.exit(1); });
