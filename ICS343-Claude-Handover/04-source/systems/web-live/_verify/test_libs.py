"""Book libraries in a react frame: react-router-dom 6 (memory-backed BrowserRouter + address bar), react-bootstrap with
the book's Bootstrap <link>, react-router-bootstrap LinkContainer, react-time-ago, StrictMode double effects, and a booklet
with a start path and a server:false variant. usage: python -P systems/web-live/_verify/test_libs.py [webdemo1.html]"""
import os, sys, time
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
PATH = next((a for a in sys.argv[1:] if a.endswith('.html')), os.path.join(R, '..', '08-publish', 'webdemo1.html'))
APP = r"""import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate, useParams, Navigate } from 'react-router-dom';
import { LinkContainer } from 'react-router-bootstrap';
import { Container, Button, Card, Navbar, Nav, Spinner, Alert } from 'react-bootstrap';
import ReactTimeAgo from 'react-time-ago';
import TimeAgo from 'javascript-time-ago';
import en from 'javascript-time-ago/locale/en';
TimeAgo.addDefaultLocale(en);
function Home() { const nav = useNavigate(); return <Card><Card.Body>Home page <ReactTimeAgo date={new Date(Date.now() - 5 * 60000)} locale="en-US" />
  <Button id="go" onClick={() => nav('/user/42')}>Open user</Button></Card.Body></Card>; }
function User() { const { id } = useParams(); return <p id="u">User {id}</p>; }
export default function App() {
  return <BrowserRouter><Navbar><Nav><LinkContainer to="/"><Nav.Link id="homeLink">Home</Nav.Link></LinkContainer>
    <NavLink id="about" to="/about">About</NavLink></Nav></Navbar>
    <Container><Routes><Route path="/" element={<Home />} /><Route path="/user/:id" element={<User />} />
      <Route path="/about" element={<Alert variant="info">About us</Alert>} /><Route path="/old" element={<Navigate to="/about" />} /></Routes></Container></BrowserRouter>;
}"""
INDEX = '<!DOCTYPE html><html><head><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"></head><body><div id="root"></div><script type="module" src="index.js"></script></body></html>'
MAIN = "import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App';\ncreateRoot(document.getElementById('root')).render(<App />);"
STRICT = "import React, { useEffect } from 'react';\nimport { createRoot } from 'react-dom/client';\nfunction App() { useEffect(() => { console.log('effect'); return () => console.log('cleanup'); }, []); return <p>hi</p>; }\ncreateRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);"
fails = 0
def ok(c, m):
    global fails
    fails += not c; print(('ok   ' if c else 'FAIL ') + m, flush=True)
def until(fn, t=20):
    s = time.time()
    while time.time() - s < t:
        try:
            v = fn()
            if v: return v
        except Exception: pass
        time.sleep(0.25)
    return None
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1400, 'height': 900})
    pg.goto('file:///' + os.path.abspath(PATH).replace('\\', '/')); pg.wait_for_timeout(400)
    pg.evaluate("""f=>{var d=document.createElement('div');d.id='lib';d.style.width='900px';document.body.prepend(d);window.P=U1.systems['web-live'].api.panel(d,{mode:'react',files:f})}""",
                {'src/index.html': INDEX, 'src/index.js': MAIN, 'src/App.js': APP})
    fr = until(lambda: pg.query_selector('#lib iframe.wl-frame:not(.wl-old)').content_frame())
    txt = until(lambda: 'Home page' in fr.evaluate('document.body.innerText') and fr.evaluate('document.body.innerText'))
    ok(bool(txt) and '5 minutes ago' in txt, f'router + react-bootstrap + time-ago render: {txt!r}')
    ok(fr.evaluate("getComputedStyle(document.querySelector('.btn')).backgroundColor") not in ('rgba(0, 0, 0, 0)', 'rgb(239, 239, 239)'), 'Bootstrap CSS from the book\'s <link> applies (.btn styled)')
    fr.click('#go'); pg.wait_for_timeout(400)
    ok('User 42' in fr.evaluate('document.body.innerText') and pg.inner_text('#lib .wl-path') == '/user/42', f"useNavigate + useParams, address bar {pg.inner_text('#lib .wl-path')!r}")
    fr.click('#about'); pg.wait_for_timeout(300)
    ok('About us' in fr.evaluate('document.body.innerText') and 'active' in (fr.get_attribute('#about', 'class') or ''), 'NavLink navigates and is active')
    fr.click('#homeLink'); pg.wait_for_timeout(300)
    ok('Home page' in fr.evaluate('document.body.innerText') and pg.inner_text('#lib .wl-path') == '/', 'LinkContainer navigates home')
    con = pg.inner_text('#lib .wl-con') if pg.query_selector('#lib .wl-con') else ''
    ok('404' not in con and 'Error' not in con, f'no errors in the console: {con[:200]!r}')
    pg.evaluate("""f=>{var d=document.createElement('div');d.id='sm';document.body.prepend(d);U1.systems['web-live'].api.panel(d,{mode:'react',files:f})}""", {'src/index.js': STRICT})
    con = until(lambda: pg.evaluate("[...document.querySelectorAll('#sm .wl-cl pre')].map(x=>x.innerText).join(',')").count('effect') == 2 and pg.evaluate("[...document.querySelectorAll('#sm .wl-cl pre')].map(x=>x.innerText).join(',')"))
    ok(con == 'effect,cleanup,effect', f'StrictMode in development runs effect, cleanup, effect (React 18): {con!r}')
    BOOK = {'client/src/App.js': "import { useEffect, useState } from 'react';\nexport default function App() { const [m, setM] = useState('...');\n  useEffect(() => { fetch('/api/hi').then(r => r.text()).then(setM).catch(e => setM(e.name + ': ' + e.message)); }, []);\n  return <p id='m'>{m}</p>; }",
            'client/src/index.js': MAIN.replace("./App", "./App"), 'client/index.html': '<div id="root"></div>',
            'server/server.js': "const express = require('express');\nconst app = express();\napp.get('/api/hi', (req, res) => res.send('hello'));\napp.listen(5000);"}
    pg.evaluate("""f=>{var d=document.createElement('div');d.id='bk';d.style.width='900px';document.body.prepend(d);U1.systems['web-live'].api.booklet(d,{files:f,server:'server/server.js',path:'/edit/3',
      variants:[{label:'server running'},{label:'server down',server:false,note:'Nothing listens on port 5000.'}]})}""", BOOK)
    fr = until(lambda: pg.query_selector('#bk iframe.wl-frame:not(.wl-old)').content_frame())
    t1 = until(lambda: fr.evaluate("(document.getElementById('m')||{}).textContent") not in (None, '...') and fr.evaluate("document.getElementById('m').textContent"))
    ok(t1 == 'hello' and pg.inner_text('#bk .wl-path') == '/edit/3', f'booklet start path shown, server answers: {t1!r} {pg.inner_text("#bk .wl-path")!r}')
    pg.select_option('#bk .wlb-var', '1')
    t2 = until(lambda: (lambda f: f and f.evaluate("(document.getElementById('m')||{}).textContent"))(pg.query_selector('#bk iframe.wl-frame:not(.wl-old)').content_frame()) not in (None, '...', 'hello') and pg.query_selector('#bk iframe.wl-frame:not(.wl-old)').content_frame().evaluate("document.getElementById('m').textContent"))
    ok(t2 == 'TypeError: Failed to fetch', f'server:false variant: fetch is refused like a stopped server: {t2!r}')
    b.close()
print('FAILED' if fails else 'all ok'); sys.exit(1 if fails else 0)
