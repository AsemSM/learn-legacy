# ch5 Practice and check keys, verified by running

Runs: `node practice-keys.js` (Node 24.13, real fetch and http, esbuild for JSX compile checks; log in `practice.log`) and
`node run-keys.js` (bundles `keys.jsx` with React 19.3.1 and runs it in Chromium 1259; log in `keys.log`). The slides'
panels run React 18.3.1 in web-live; every behaviour below was also seen there (scratch Playwright run, 2026-12-16).

| id | what ran | output | key |
|---|---|---|---|
| W5-N1 | getWeather URL lines | `zip=90210&units=imperial&appid=APIKEY`; metric only changes queryString | queryString |
| W5-N2 | URL the browser sends | key is in the URL (visible); other statements are the book's definitions | 0,1,2 |
| W5-N3 | http server with and without the header, fetch with Origin | ACAO `*` vs `null` (absent) | no header |
| W5-N4 | responseReceivedHandler with status 404 | `"Weather data unavailable."`, no throw | A |
| W5-N5 | JSON.parse on six strings | trailing comma, single quotes, unquoted name throw; `{"name":"Joe"}`, `5`, `"hi"` parse | 1,3,5 |
| W5-N6 | candy JSON paths | number, "caramel", 3, false (boolean) | as keyed |
| W5-N7 | stringify object | `{"id":7,"on":"2001-01-01T00:00:00.000Z"}` | D |
| W5-N8 | stringify with spacer | `{\n  "a": {\n    "b": 1,\n    "c": 3\n  }\n}` | C |
| W5-N9 | web-live project panel; book file roles | root div only in src/index.html | B |
| W5-N10 | esbuild JSX transform of four statements | siblings and parens fail, unclosed fragment fails, div compiles | D |
| W5-N11 | render `<a href="{url}">` | `<a href="{url}">Videos</a>` | A |
| W5-N12 | five buttons, click each | `{helloClick}` and arrow run only on click; `{helloClick()}` runs at render; `onclick` warns, nothing; string: error on click | 0,2 |
| W5-N13 | DaysRemaining with "1", 1, "0", 0, false, none | "1 days remain.", "One day remains.", "0 days remain.", "No days remaining!", " days remain." x2 | B |
| W5-N14 | book module figure | Rating edits stars; all export; App and Review import | as keyed |
| W5-N15 | plain-variable Greeting, two clicks | `<p>Hi!</p>` | C |
| W5-N16 | three setCount(count+1) / updaters | screen 1, log 0 / screen 3, log 0 | 0, 1, 3 |
| W5-N17 | four setMovie calls | no spread ", PG, 1982"; spread last "Inception, PG-13, 2010"; Tron; spread first "Inception, PG, 1982" | D |
| W5-N18 | Account 0, none, 10.55, "0", -5 | heading only except 10.55 | 0,1,3,4 |
| W5-N19 | `{props.count && <p>}` count 0 | `<div>0</div>` | A |
| W5-N20 | multi-input form, type snoopy, submit (Chromium) | `{}` then `{"username":"snoopy"}`; alert `Username: snoopy\nEmail: undefined` | {}, {username}, undefined |
| W5-N21 | value without onChange, type abc | value stays "", warning "read-only field" | C |
| W5-N22 | Effect with [] and logging | render 0, effect runs, fetch resolved, json done, setForecast, render 82 | order as listed |
| W5-N23 | real fetch to a 404 URL | status 404, ok false, nothing logged, no throw; network failure rejects TypeError | B |
| W5-N24 | full app, fetch counter | start 1; typing 1; submit 10001 2; same again 2; 90210 3; again 3; empty 4 | 1,3 |
| W5-N25 | full app, submit empty | heading "For " (no ZIP), `<p>Invalid ZIP code.</p>`, empty list | D |
| W5-W1 | model answer | "Titanic, PG-13, 2010" | model |
| W5-W2 | effect without array (fresh JSON each fetch) | 51 fetches in 300 ms (capped); with [] one (web-live: 101 then the stand-in API's rate limit) | model |
| check-api | book definition | key sent every request | B |
| check-json | stringify | `{"a":1,"c":[null]}` | D |
| check-jsx | render fragment in ol | `<ol><li>Bananas</li><li>Corn</li></ol>` | B |
| check-modules | book import form; esbuild resolves "./Comment.js" | | C |
| check-events | arrow without argument | alert "undefined, Jose!"; others as W5-N12 | D |
| check-state | setMovie({title}) | "Captain Marvel, , " | A |
| check-conditional | DaysRemaining | only days={0} gives "No days remaining!" | C |
| check-forms | as W5-N20 | `{"username":"snoopy"}` | B |
| check-effect | as W5-N22 | setForecast triggers render 82 | D |
