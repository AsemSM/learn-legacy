/* Runs the Course Registration booklet's real code (booklet.js) and checks every key in questions.js.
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
const realLog = console.log, terminal = [];
function log(k, v) { out.push(k + ': ' + v); realLog(k + ':', v); }
console.log = (...a) => { terminal.push(a.map(String).join(' ')); };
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
    if (n === 'server/app.js') c = c.replace('mongodb://127.0.0.1:27017/registration', mongod.getUri('registration'))
      .replace('app.listen(8000);', 'global.__srv = app.listen(' + PORT + ');')
      .replace('const app = express();', 'const app = express();\nglobal.__harness(app);');
    if (n === 'server/routes/courses.js') c = c.replace('   let query = {};', '   let query = {};\n   global.__seen.push({ query: req.query, openType: typeof req.query.open });')
      .replace('   const course = await Course.findOne', '   global.__seen.push({ studentId: req.body.studentId, studentIdType: typeof req.body.studentId });\n   const course = await Course.findOne');
    const p = path.join(dir, n); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c);
  }
  global.__harness = app => {
    app.get('/__page', (req, res) => res.type('html').send(PAGE));
    app.get('/__files', (req, res) => res.json(client));
  };
  global.__srv = null;
  require(path.join(dir, 'server/app.js'));
  mongoose = require('mongoose');
  while (!global.__srv || mongoose.connection.readyState !== 1) await new Promise(r => setTimeout(r, 50));
  const Course = require(path.join(dir, 'server/models/course.js'));
  await Course.deleteMany({}); await Course.insertMany(B.seed.Course);
  return Course;
}
const docs = async C => JSON.stringify((await C.find().sort({ code: 1 }).lean()).map(d => d.code + ':' + d.enrolled + '/' + d.capacity + ':' + JSON.stringify(d.students)));
const patch = (file, a, b) => { const f = B.files[file]; if (!f.includes(a)) throw new Error('patch not found: ' + a); return Object.assign({}, B.files, { [file]: f.replace(a, b) }); };

(async () => {
  mongod = await MongoMemoryServer.create();
  let Course = await start(B.files);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const net = [], errs = [];
  page.on('response', r => { if (r.url().includes('/api/')) net.push(r.request().method() + ' ' + r.url().replace('http://localhost:' + PORT, '') + ' ' + r.status()); });
  page.on('pageerror', e => errs.push(e.message));
  const screen = async () => (await page.$eval('section', s => s.innerText)).replace(/\s+/g, ' ').trim();
  async function open(wait) { net.length = 0; errs.length = 0; await page.goto(URL); if (wait !== false) await page.waitForSelector('tbody', { timeout: 15000 }); await page.waitForTimeout(400); }
  const row = code => page.locator('tr', { hasText: code });

  // Q1: first screen, then untick Open sections only
  global.__seen = [];
  await open();
  log('first screen', await screen());
  await page.uncheck('input[type=checkbox]'); await page.waitForTimeout(500);
  log('unticked: network', JSON.stringify(net));
  log('unticked: route saw', JSON.stringify(global.__seen));
  log('unticked: screen', await screen());

  // Q2: replacements for if (req.query.open)
  for (const alt of ['req.query.open === "true"', 'req.query.open === true', 'req.query.open !== undefined', 'req.query.open.length > 0']) {
    Course = await start(patch('server/routes/courses.js', '      if (req.query.open) {', '      if (' + alt + ') {'));
    await open(); const ticked = await screen();
    await page.uncheck('input[type=checkbox]'); await page.waitForTimeout(500);
    log('if (' + alt + ')', 'ticked: ' + ticked.replace(/^.*Open sections only /, '') + ' | unticked: ' + (await screen()).replace(/^.*Open sections only /, ''));
  }

  // Q3, Q4, Q9: Sara types 202312340 and registers for SWE363 (last seat); terminal order; types; refresh
  Course = await start(B.files);
  await open(); global.__seen = []; terminal.length = 0;
  await page.fill('input[type=number]', '202312340');
  await row('SWE363').getByText('Register').click(); await page.waitForTimeout(600);
  log('register SWE363: network', JSON.stringify(net));
  log('register SWE363: server terminal, in order', JSON.stringify(terminal));
  log('register SWE363: route saw', JSON.stringify(global.__seen));
  log('register SWE363: row', JSON.stringify(await row('SWE363').innerText()) + ', button disabled ' + await row('SWE363').locator('button').isDisabled());
  log('register SWE363: database', await docs(Course));
  await open();
  log('register SWE363: after refresh', await screen() + ' | student ID box "' + await page.inputValue('input[type=number]') + '"');

  // Q5: the last seat was taken after the list loaded; then the written fix (Q12)
  // Q12 (MCQ): four else branches, each also run with an empty student ID on SWE206
  const q12 = (cond, act) => patch('client/src/CourseRow.jsx', '         setMessage(result.error);\n', '         setMessage(result.error);\n         if (' + cond + ') {\n            ' + act + '\n         }\n');
  for (const [label, files] of [['as written', B.files],
      ['Q12 A status 400', q12('response.status === 400', 'setSeatsLeft(0);')],
      ['Q12 B course.enrolled = capacity', q12('result.error === "Section is full"', 'course.enrolled = course.capacity;')],
      ['Q12 C result.seatsLeft === 0', q12('result.seatsLeft === 0', 'setSeatsLeft(0);')],
      ['Q12 D Section is full (key)', q12('result.error === "Section is full"', 'setSeatsLeft(0);')]]) {
    Course = await start(files);
    await open(); terminal.length = 0;
    await page.fill('input[type=number]', '202312340');
    await Course.updateOne({ code: 'SWE363' }, { enrolled: 40 });
    await row('SWE363').getByText('Register').click(); await page.waitForTimeout(600);
    log('stale SWE363, ' + label + ': network', JSON.stringify(net) + ', terminal ' + JSON.stringify(terminal));
    log('stale SWE363, ' + label + ': row', JSON.stringify(await row('SWE363').innerText()) + ', button disabled ' + await row('SWE363').locator('button').isDisabled());
    if (label.startsWith('Q12')) {
      await open(); await row('SWE206').getByText('Register').click(); await page.waitForTimeout(500);
      log('empty student ID, ' + label + ': row', JSON.stringify(await row('SWE206').innerText()) + ', button disabled ' + await row('SWE206').locator('button').isDisabled());
    }
  }

  // boundary: empty student ID
  Course = await start(B.files);
  await open();
  await row('SWE206').getByText('Register').click(); await page.waitForTimeout(500);
  log('empty student ID: network', JSON.stringify(net) + ', row ' + JSON.stringify(await row('SWE206').innerText()));

  // Q6: checkSeats with < 0 instead of <= 0, a direct POST to the full SWE316
  Course = await start(patch('server/checkSeats.js', 'if (seatsLeft <= 0)', 'if (seatsLeft < 0)'));
  const r316 = await fetch('http://localhost:' + PORT + '/api/courses/SWE316/students', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"studentId":"202399999"}' });
  log('< 0, POST SWE316', r316.status + ' ' + await r316.text() + ', database ' + await docs(Course));
  Course = await start(B.files);
  const r316b = await fetch('http://localhost:' + PORT + '/api/courses/SWE316/students', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"studentId":"202399999"}' });
  log('as written, POST SWE316', r316b.status + ' ' + await r316b.text());

  // Q7: the "Effect with []" variant, pick ICS
  Course = await start(Object.assign({}, B.files, B.variants[1].files));
  await open();
  await page.selectOption('select', 'ICS'); await page.waitForTimeout(500);
  log('effect with [], picked ICS: network', JSON.stringify(net) + ', select ' + await page.inputValue('select') + ', screen ' + await screen());

  // Q10: what the GET route asks the database for when Sara picks ICS
  Course = await start(B.files);
  const finds = []; const of = Course.find; Course.find = function (q) { finds.push(JSON.stringify(q)); return of.apply(this, arguments); };
  await open(); finds.length = 0; net.length = 0;
  await page.selectOption('select', 'ICS'); await page.waitForTimeout(500);
  log('picked ICS: network', JSON.stringify(net) + ', Course.find filter ' + JSON.stringify(finds) + ', screen ' + await screen());
  Course.find = of;

  // Q8: which changes leave the screen on Loading...
  const loadCases = {
    'server stopped, then pick ICS': null,
    'without setIsLoading(false)': patch('client/src/CourseList.jsx', '         setIsLoading(false);\n', ''),
    'GET route without res.json(courses)': patch('server/routes/courses.js', '      res.json(courses);\n', ''),
    'GET route sends res.status(500).json(courses)': patch('server/routes/courses.js', '      res.json(courses);', '      res.status(500).json(courses);') };
  for (const [k, files] of Object.entries(loadCases)) {
    Course = await start(files || B.files);
    await open(false); await page.waitForTimeout(1200);
    if (!files) { global.__srv.closeAllConnections(); global.__srv.close(); await new Promise(r => setTimeout(r, 300)); await page.selectOption('select', 'ICS'); }
    await page.waitForTimeout(3000);
    log('loading case: ' + k, await screen() + (errs.length ? ' | page error: ' + errs[0].slice(0, 80) : ''));
  }

  // Q11: replacements for disabled={seatsLeft === 0}, after registering for the last SWE363 seat
  for (const alt of ['!seatsLeft', 'seatsLeft <= 0', 'seatsLeft === "0"', 'seatsLeft.length === 0']) {
    Course = await start(patch('client/src/CourseRow.jsx', 'disabled={seatsLeft === 0}', 'disabled={' + alt + '}'));
    await open();
    await page.fill('input[type=number]', '202312340');
    const before = await row('SWE206').locator('button').isDisabled();
    await row('SWE363').getByText('Register').click(); await page.waitForTimeout(500);
    log('disabled={' + alt + '}', 'SWE206 (15 left) disabled ' + before + ', SWE363 after taking the last seat disabled ' + await row('SWE363').locator('button').isDisabled());
  }

  fs.writeFileSync(path.join(__dirname, 'KEYS.md'), '# Course Registration: keys checked on Node ' + process.version + ', Express ' + require('express/package.json').version +
    ', Mongoose ' + require('mongoose/package.json').version + ' (mongodb-memory-server), React 18.3.1 in Chromium (playwright-core ' +
    require('playwright-core/package.json').version + ')\n\n' + out.map(l => '- ' + l).join('\n') + '\n');
  await browser.close();
  if (global.__srv) { global.__srv.closeAllConnections(); global.__srv.close(); }
  await mongoose.disconnect(); await mongod.stop(); fs.rmSync(dir, { recursive: true, force: true });
  process.exit(0);
})().catch(e => { realLog(e); process.exit(1); });
