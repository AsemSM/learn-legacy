"""ONE-TIME DRAFT GENERATOR. questions.js is the source of truth now; do not rerun this (it would overwrite later edits).
Generates courses/swe363/booklets/mock2/questions.js from the item table below.
usage: python gen_mock2.py <path to booklets/mock2>"""
import json, re, sys, random, os

D = sys.argv[1]
src = open(os.path.join(D, 'booklet.js'), encoding='utf-8').read()
FILES = {}
for m in re.finditer(r"^'([^']+)': `\n(.*?)^`", src, re.S | re.M):
    FILES[m.group(1)] = m.group(2).split('\n')

def find(f, sub):
    full = [k for k in FILES if k.endswith(f)]
    assert len(full) == 1, f
    hits = [i + 1 for i, l in enumerate(FILES[full[0]]) if sub in l]
    assert len(hits) == 1, (f, sub, hits)
    return full[0], hits[0]

def mac(s):
    out, i = [], 0
    while True:
        j = s.find('{L:', i)
        jn = s.find('{N:', i)
        if jn != -1 and (j == -1 or jn < j): j = jn
        if j == -1:
            out.append(s[i:]); break
        out.append(s[i:j]); kind = s[j + 1]
        k = j + 3; done = False
        while True:
            k = s.find('}', k)
            assert k != -1, s[j:j + 60]
            body = s[j + 3:k]
            if '|' in body:
                f, sub = body.split('|', 1)
                full = [x for x in FILES if x.endswith(f)]
                if len(full) == 1:
                    hits = [n + 1 for n, l in enumerate(FILES[full[0]]) if sub in l]
                    if len(hits) == 1:
                        n = hits[0]
                        out.append(str(n) if kind == 'N' else '<span data-wl="line:%s:%d">line %d of %s</span>' % (full[0], n, n, full[0].split('/')[-1]))
                        i = k + 1; done = True; break
            k += 1
        assert done
    return ''.join(out)

Q = []
def q(ch, slide, family, srcs, prompt, key, why, wrongs):
    assert len(wrongs) == 3
    Q.append(dict(ch=ch, slide=slide, family=family, srcs=srcs, prompt=prompt, key=key, why=why, wrongs=wrongs))

# ---------------- ch4 ----------------
q('ch4', 'ch4:string-compare', 'reverse reasoning', 'S1, J1',
  '<p>The first screen lists <b>Tue 11:00</b> above <b>Tue 9:30</b>. Why?</p>',
  '<code>time</code> is a string, so <code>"11:00"</code> and <code>"9:30"</code> are compared character by character',
  'The route sorts with <code>{ day: 1, time: 1 }</code> ({L:routes/appointments.js|.sort({ day: 1, time: 1 })}), and <code>time</code> is a String in the schema. Text is compared one character at a time: <code>"1"</code> comes before <code>"9"</code>, so <code>"11:00"</code> sorts first.',
  [('<code>time: 1</code> sorts the latest time of each day first', 'A 1 in sort means ascending; the order comes from comparing text.', 'That reads 1 as descending; 1 is ascending, -1 is descending.', 'sort-direction'),
   ('Longer strings sort first, and <code>"11:00"</code> has five characters', 'Length plays no part; the first different character decides.', 'That expects strings to be ordered by length; the first different character decides.', 'string-compare-length'),
   ('The rows keep the order they were saved in', 'The query sorts, so insertion order no longer decides; ali\'s 9:30 was saved first.', 'That ignores the sort on the query; with sort, insertion order no longer decides.', 'filter-ignored')])

q('ch4', 'ch4:array-index', 'one-line modification', 'V12',
  '<p>In {L:AppointmentCard.jsx|const days =}, the array is changed to <code>const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];</code>. How does the first row of the first screen begin, and how does sami\'s row begin?</p>',
  '<b>Tue 10:00</b> and <b>Fri 8:45</b>',
  'The stored days stay 1 and 4, and an array index starts at 0. With the new array, <code>days[1]</code> is <code>"Tue"</code> and <code>days[4]</code> is <code>"Fri"</code>, so every row moves one day later.',
  [('<b>Mon 10:00</b> and <b>Thu 8:45</b>', 'That would need index 1 to be the first element; arrays start at 0.', 'That counts the array from 1; days[1] is the second element.', 'index-from-one'),
   ('<b>Tue 10:00</b> and <b>undefined 8:45</b>', 'A five-element array has indexes 0 to 4, so days[4] exists: "Fri".', 'That puts the last index of a five-element array at 3; it is 4.', 'index-off-by-one'),
   ('<b>Sun 10:00</b> and <b>Wed 8:45</b>', 'Nothing subtracts one from the day; days[1] is read as it is.', 'That shifts the index down by one; the code reads days[appt.day] as stored.', 'index-off-by-one')])

q('ch4', 'ch4:equality', 'one-line modification', 'V1, J3',
  '<p>In {L:App.jsx|const shown =} the call <code>Number(day)</code> is replaced by <code>day</code>. On the first screen the patient picks <b>Tue</b> in the day filter. What does the page show?</p>',
  'No rows, and <b>0 booked, fees 0 SAR</b>',
  'The select gives the string <code>"2"</code>, and the stored day is the number 2. <code>===</code> does not convert, so <code>2 === "2"</code> is false for every row and <code>shown</code> is empty. Summary gets <code>shown</code>, so it counts nothing.',
  [('The two Tuesday rows, and <b>2 booked, fees 300 SAR</b>', '=== compares type as well; "2" and 2 are not equal.', 'That expects === to convert the string first, the way == does.', 'strict-eq-converts'),
   ('No rows, but still <b>2 booked, fees 300 SAR</b>', 'Summary is given shown, not appointments, so it sums the same empty list.', 'That expects Summary to read the full list; it gets the filtered shown array.', 'edit-wrong-component'),
   ('All four rows: a string day turns the filter off', 'day is "2", not "", so the first test is false and the === test decides.', 'That expects a filter that cannot match to be skipped; it simply keeps nothing.', 'filter-ignored')])

q('ch4', 'ch4:declaring', 'data representation', 'S2, J4',
  '<p>The patient picks <b>Dr. Omar</b>. What happens on {L:routes/appointments.js|filter.doctor = req.query.doctor;}?</p>',
  '<code>filter</code> gains a <code>doctor</code> property; <code>const</code> only stops a new value for the name',
  '<code>const</code> fixes which object the name <code>filter</code> points to; it does not freeze the object. Adding a property is allowed, and the route ran <code>find({ doctor: "Dr. Omar" })</code>.',
  [('A TypeError, as <code>filter</code> was declared with <code>const</code>', 'Only "filter = something" would throw; changing a property of the object is fine.', 'That treats const as freezing the object; it only stops reassigning the name.', 'const-freezes-object'),
   ('Nothing: a property added to a <code>const</code> object is dropped', 'The property is added and the find uses it; the route saw { doctor: "Dr. Omar" }.', 'That treats const as freezing the object; it only stops reassigning the name.', 'const-freezes-object'),
   ('<code>filter</code> becomes the string <code>"Dr. Omar"</code>', 'Dot assignment sets one property; filter is still an object.', 'That reads the dot assignment as replacing the whole value of filter.', 'dot-vs-bracket')])

q('ch4', 'ch4:plus-joins', 'exact value and type', 'S4, J5',
  '<p>The patient ali is logged in on the first screen and books <b>Dr. Omar, Thu, 8:45</b>. What does the summary line show right after?</p>',
  '<b>3 booked, fees 450 SAR</b>',
  'The POST answers 201 with the saved document: <code>fee</code> is the schema default, the number 150, and <code>status</code> is <code>"booked"</code>. {L:App.jsx|setAppointments([...appointments, appt]);} adds it, and {L:Summary.jsx|fees += appt.fee;} adds numbers: 150 + 150 + 150 = 450.',
  [('<b>3 booked, fees 300150 SAR</b>', 'The fee comes from the server as the number 150, so += adds.', 'That expects every value from a form or JSON to be a string; the fee is a JSON number.', 'json-all-strings'),
   ('<b>2 booked, fees 300 SAR</b> until the page is refreshed', 'addAppointment sets new state, so App and Summary render again at once.', 'That expects only a new GET to change the screen; setting state re-renders it.', 'fetch-rerenders'),
   ('<b>4 booked, fees 650 SAR</b>: sami\'s 8:45 is booked again', 'A new document is created; sami\'s cancelled one stays cancelled.', 'That expects the old cancelled document to be reused for the same slot.', 'id-replaced')])

q('ch4', 'ch4:truthy', 'boundary', 'S2',
  '<p>The patient picks <b>Dr. Omar</b> and then <b>All doctors</b> again. Which filter does the route build for this last request?</p>',
  '<code>{}</code>: the empty <code>doctor</code> value is falsy',
  'The URL ends in <code>?doctor=</code>, so <code>req.query.doctor</code> is <code>""</code>. The empty string is falsy, so the if on {L:routes/appointments.js|if (req.query.doctor) {} is skipped and the filter stays empty: all four appointments come back.',
  [('<code>{ doctor: "" }</code>, which matches nothing', 'The if is skipped because "" is falsy, so no doctor property is added.', 'That treats the empty string as truthy; "" is one of the falsy values.', 'falsy-list'),
   ('<code>{ doctor: undefined }</code>, as the value is missing', 'The key is present with an empty value, and the if skips the line anyway.', 'That expects a property set to undefined; the if leaves the object empty.', 'query-undefined'),
   ('<code>{ doctor: "All doctors" }</code>, the option text', 'The option has value="", and a select sends its value, not its text.', 'That reads an option\'s text as its value; value="" wins.', 'controlled-shows-own')])

q('ch4', 'ch4:string-pieces', 'exact value', 'S1',
  '<p>Which URL does the browser request when the page first opens?</p>',
  '<code>/api/appointments?doctor=</code>',
  '<code>doctor</code> starts as <code>""</code> ({L:App.jsx|const [doctor, setDoctor] = useState("");}). The template on {L:api.js|?doctor=} puts the empty string in its place, so the URL keeps <code>?doctor=</code> with nothing after it.',
  [('<code>/api/appointments</code>', 'A template keeps all its literal text; only ${doctor} becomes "".', 'That expects a template to drop the text around an empty value.', 'template-blank-undefined'),
   ('<code>/api/appointments?doctor=undefined</code>', 'doctor is "", not undefined, so nothing is written.', 'That expects the state to be undefined; it starts as the empty string.', 'undefined-joins-empty'),
   ('<code>/api/appointments?doctor=null</code>', 'Nothing in the state is null; useState("") gives "".', 'That mixes the starting state with a missing localStorage value, which is null.', 'null-vs-undefined')])

# ---------------- ch5 ----------------
q('ch5', 'ch5:deps', 'cross-file reasoning', 'S2',
  '<p>On the first screen the patient picks <b>Tue</b> in the day filter and then <b>Dr. Omar</b>. What does the list show?</p>',
  'No rows: Omar\'s list is fetched, and <b>Tue</b> still filters it',
  'Picking Dr. Omar changes <code>doctor</code>, so the effect fetches only Omar\'s appointments (Mon and Thu). <code>day</code> is still <code>"2"</code>, and {L:App.jsx|const shown =} keeps only Tuesday rows: none.',
  [('Omar\'s two rows: a new doctor resets the day filter', 'Nothing calls setDay, so day keeps "2".', 'That expects one setter to clear another piece of state; each keeps its value.', 'setter-clears'),
   ('Both Tuesday rows: the doctor select only filters what is on the page', 'The doctor select changes doctor, a dependency of the effect, so a new GET runs.', 'That swaps the two filters: day filters on the page, doctor sends a request.', 'request-not-sent'),
   ('Omar\'s rows and the Tuesday rows together', 'Both conditions apply to one list: the server picks Omar, then the page keeps Tuesday.', 'That combines two filters with or; each one narrows the list further.', 'or-narrows')])

q('ch5', 'ch5:deps', 'execution count', 'S1, S2',
  '<p>The page opens. The patient picks <b>Tue</b>, then <b>Dr. Huda</b>, then <b>Any day</b>. How many GET requests to <code>/api/appointments</code> are sent in total?</p>',
  'Two',
  'The effect runs after the first render (one GET) and again only when <code>doctor</code> changes ({L:App.jsx|}, [doctor]);}): picking Dr. Huda is the second GET. The day select changes <code>day</code>, which is not a dependency; it re-renders App without a request.',
  [('One', 'The dependency array lists doctor, so the effect runs again when it changes.', 'That reads the dependency array as "run once"; only [] means that.', 'deps-change'),
   ('Four', 'A render alone does not run the effect; one of its dependencies must change.', 'That expects every re-render to run the effect again; the dependency array stops that.', 'effect-runs-every-render'),
   ('Three', 'setAppointments re-renders App, but doctor is unchanged, so no new GET.', 'That expects the state set by a fetch to trigger another fetch; doctor did not change.', 'fetch-rerenders')])

q('ch5', 'ch5:effect', 'one-line modification', 'V2',
  '<p>The dependency array <code>[doctor]</code> is removed from {L:App.jsx|}, [doctor]);}. What happens after the page opens?</p>',
  'GET requests repeat without end',
  'Without a dependency array the effect runs after every render. Each load calls <code>setAppointments</code> with a new array, which renders App again, which runs the effect again. The run sent about 270 GETs in two seconds.',
  [('One GET: an effect with no array runs once', 'Only [] means once; no array means after every render.', 'That swaps the two forms: [] runs once, no array runs after every render.', 'deps-change'),
   ('Two GETs, then React stops as the list is the same', 'Every response is parsed into a new array, so React always sees a change.', 'That expects equal content to count as the same state; a new array is a new value.', 'same-value-rerun'),
   ('No GET until a select changes', 'An effect always runs after the first render.', 'That expects the effect to wait for a change; it runs after the first render too.', 'effect-before-render')])

q('ch5', 'ch5:deps', 'one-line modification', 'V3',
  '<p>The code on {L:App.jsx|}, [doctor]);} is changed to <code>}, []);</code>. After the page opens, the patient picks <b>Dr. Omar</b>. What does the list show?</p>',
  'All four appointments, as no new GET is sent',
  'With <code>[]</code> the effect runs only after the first render. Changing <code>doctor</code> re-renders App (the select shows Dr. Omar), but the list keeps the first response.',
  [('Omar\'s two appointments', 'A new GET would be needed, and [] stops the effect from running again.', 'That expects the effect to notice the new doctor; [] lists nothing to watch.', 'deps-change'),
   ('No rows: the old list is cleared while the new one loads', 'Nothing sets appointments to an empty list.', 'That expects React to empty a list on its own; only a setter changes it.', 'stale-state-kept'),
   ('All four, and a GET is sent that the page ignores', 'No GET is sent at all; the effect does not run.', 'That expects every render to send the request; with [] it runs once.', 'effect-runs-every-render')])

q('ch5', 'ch5:json-parse', 'boundary', 'S1, J2',
  '<p>On the very first visit, localStorage is empty. What is the first value of <code>user</code> from {L:App.jsx|const [user, setUser] = useState(JSON.parse(}?</p>',
  '<code>null</code>',
  '<code>localStorage.getItem("user")</code> gives <code>null</code> for a missing key, and <code>JSON.parse(null)</code> reads it as the text <code>"null"</code>, which is JSON for null. So <code>user</code> is null and the login form shows.',
  [('<code>undefined</code>', 'getItem returns null, not undefined, for a missing key.', 'That expects a missing key to give undefined; getItem gives null.', 'null-vs-undefined'),
   ('A SyntaxError, so the page stays blank', 'null converts to the text "null", which is valid JSON.', 'That expects JSON.parse to reject null; "null" is valid JSON text.', 'json-on-error'),
   ('<code>{}</code>', 'JSON.parse returns exactly what the text says: null.', 'That expects JSON.parse to fill in an empty object for missing data.', 'json-parse-loses')])

q('ch5', 'ch5:json-parse', 'persistence', 'V4, J2',
  '<p>The code on {L:Login.jsx|localStorage.setItem("user", JSON.stringify(result.user));} is changed to <code>localStorage.setItem("user", result.user);</code>. The patient ali logs in, then refreshes the page. What happens after the refresh?</p>',
  'The page stays blank: <code>JSON.parse</code> throws',
  'localStorage keeps strings only, so the object is stored as <code>"[object Object]"</code>. After the refresh, <code>JSON.parse("[object Object]")</code> throws a SyntaxError while App renders, and React shows nothing.',
  [('<b>Hello, ali</b>, as the object is kept as it is', 'localStorage turns the object into the string "[object Object]".', 'That expects localStorage to keep objects; it stores only strings.', 'storage-keeps-objects'),
   ('The login form, as setItem refused the object', 'setItem accepts it, converting it to a string.', 'That expects setItem to reject an object; it converts it with String().', 'storage-keeps-objects'),
   ('<b>Hello, undefined</b>: the text has no username', 'JSON.parse never returns; it throws first.', 'That expects String() of an object to be its JSON; it is "[object Object]", which is not JSON.', 'tostring-json')])

q('ch5', 'ch5:setters', 'cross-file reasoning', 'S6',
  '<p>The staff user nurse is logged in on the first screen and clicks <b>Mark done</b> on <b>Tue 9:30</b>. What do that row and the summary line show?</p>',
  'The row ends in <b>(done)</b>; the summary shows <b>1 booked, fees 150 SAR</b>',
  'The PUT answers 200, so {L:AppointmentCard.jsx|onChanged({ ...appt, status: "done" });} passes a copy with the new status up. App replaces that one row, re-renders, and Summary counts the new <code>shown</code> list: only Tue 11:00 is still booked.',
  [('The row is unchanged until the page is refreshed', 'onChanged sets new state in App right away.', 'That expects only a new GET to change the screen; setting state re-renders it.', 'page-before-fetch'),
   ('The row ends in <b>(done)</b>; the summary still shows <b>2 booked, fees 300 SAR</b>', 'Summary has no state of its own; it renders from shown each time.', 'That expects a child to keep its old numbers; it recomputes from its new props.', 'edit-wrong-component'),
   ('The row disappears, and the summary shows <b>1 booked</b>', 'shown filters only by day; done rows stay in the list.', 'That reads the status test as part of the list filter; it only adds "(done)".', 'misread-branch')])

q('ch5', 'ch5:setters', 'one-line modification', 'V13',
  '<p>In <code>addAppointment</code> ({L:App.jsx|setAppointments([...appointments, appt]);}) the line is replaced by two: <code>appointments.push(appt);</code> and <code>setAppointments(appointments);</code>. The patient ali books a free slot. What does the page show right after the 201?</p>',
  'Still four rows and <b>2 booked</b>',
  'push changes the existing array and the setter gets the same array back. React compares the old and new state, sees the same array, and skips the render. The new appointment shows only after something else re-renders App.',
  [('Five rows and <b>3 booked</b>', 'The setter is given the same array, so React skips the render.', 'That expects changing the array in place to re-render; React needs a new array.', 'plain-var-rerenders'),
   ('Five rows, but still <b>2 booked</b>', 'There is no render at all, so the list does not change either.', 'That expects the list and the summary to update at different times; both wait for one render.', 'edit-wrong-component'),
   ('An error: state arrays cannot be pushed to', 'push works on the array; React just does not see it.', 'That expects React to lock its state; it only compares the old and new value.', 'state-frozen')])

q('ch5', 'ch5:many-inputs', 'exact value', 'S4',
  '<p>The patient ali picks <b>Dr. Omar</b> and <b>Thu</b>, types <b>8:45</b> and clicks <b>Book</b>; the server answers 201. What do the three booking fields show next?</p>',
  'Dr. Omar, Thu and an empty time box',
  '{L:BookingForm.jsx|setForm({ ...form, time: "" });} copies the form and replaces only <code>time</code>. The selects keep <code>"Dr. Omar"</code> and <code>"4"</code>.',
  [('Dr. Huda, Mon and an empty time box', 'The spread copies the current doctor and day; useState\'s first value is not used again.', 'That expects the form to go back to its useState value; that is read only once.', 'usestate-initial'),
   ('Dr. Omar, Thu and 8:45', 'setForm sets time to "" after the 201.', 'That expects the form to keep what was typed; the success branch clears time.', 'state-on-submit'),
   ('All three empty', 'The spread keeps doctor and day; only time is replaced.', 'That expects the setter to replace the whole object with { time: "" }; the spread keeps the rest.', 'spread-order')])

# ---------------- ch6 ----------------
q('ch6', 'ch6:middleware', 'exact output', 'S2',
  '<p>The patient picks <b>Dr. Omar</b>. What does the middleware in {L:server.js|console.log(} print, and where?</p>',
  '<code>GET /api/appointments</code>, in the server\'s terminal',
  'The middleware runs in Node, so <code>console.log</code> prints in the terminal that runs server.js. <code>req.path</code> is the path only: the query string <code>?doctor=Dr.%20Omar</code> is not part of it.',
  [('<code>GET /api/appointments?doctor=Dr. Omar</code>, in the terminal', 'req.path leaves out the query string.', 'That expects the query string to be part of the path; it is kept apart in req.query.', 'query-in-path'),
   ('<code>GET /</code>, in the terminal', 'This middleware is on app, not on the router, so the mount prefix is still in the path.', 'That strips the mount prefix; only a router mounted at a path sees "/" here.', 'mount-prefix-place'),
   ('<code>GET /api/appointments</code>, in the browser console', 'Server code runs in Node; the browser never sees its console.', 'That puts server output in the browser; Node prints in its own terminal.', 'server-log-in-browser')])

q('ch6', 'ch6:order-rule', 'one-line modification', 'V6',
  '<p>The logging middleware ({L:server.js|app.use(function (req, res, next) {} to its closing <code>});</code>) is moved below the two <code>app.use("/api/...")</code> lines. The page opens, and a request goes to <code>/api/appointment</code> (a typo). What does the terminal show?</p>',
  'Only <code>GET /api/appointment</code>',
  'Express runs handlers in the order they were added. The page\'s GET is answered by the router, which sends a response and never calls <code>next()</code>, so the logger is not reached. The typo matches no route, falls through, and reaches the logger before Express\'s own 404.',
  [('Both requests, as before', 'A route that sends a response does not call next, so the later logger never runs for it.', 'That expects app.use to run for every request wherever it sits; order decides.', 'middleware-order'),
   ('Nothing: middleware below the routes never runs', 'It runs for requests that no route answered, like the typo.', 'That treats late middleware as dead; unmatched requests still reach it.', 'middleware-after-routes-dead'),
   ('Both, each logged after its response is sent', 'A finished response does not go on to the next handler.', 'That expects Express to continue after a response; it stops unless next() is called.', 'middleware-after-send')])

q('ch6', 'ch6:forgetting-next', 'failure propagation', 'V5',
  '<p>The line <code>next();</code> in the logging middleware ({L:server.js|   next();}) is removed. What does the page show a few seconds after it opens?</p>',
  'No rows, no message, and <b>0 booked, fees 0 SAR</b>',
  'The logger prints and then neither responds nor calls <code>next()</code>, so the GET waits with no answer. The fetch neither resolves nor rejects, so the catch never sets the message; the list stays empty.',
  [('No rows, and <b>Cannot load appointments.</b> above the list', 'The fetch never rejects; it is still waiting.', 'That expects a missing next() to fail the request; it just leaves it waiting.', 'next-missing-500'),
   ('The four appointments, the same as before', 'Express does not call next on its own.', 'That expects Express to move on by itself; only next() passes the request on.', 'next-automatic'),
   ('Express\'s 404 page, as no handler ran', 'No response is sent at all; Express only sends 404 when every handler called next.', 'That expects a 404 when the chain stops; a stopped chain sends nothing.', 'next-missing-404')])

q('ch6', 'ch6:no-parser', 'failure propagation', 'V7',
  '<p>The code on {L:server.js|app.use(express.json());} is removed. The patient ali types his name and password and clicks <b>Log in</b>. What happens?</p>',
  'A 500 answer, and the form shows no message',
  'Without the parser <code>req.body</code> is undefined, so <code>req.body.username</code> throws a TypeError. Express 5 catches the rejected handler and sends its 500 HTML page. In Login.jsx, <code>response.json()</code> then throws on that HTML, so <code>setError</code> is never reached.',
  [('A 401, and the form shows <b>Wrong username or password</b>', 'req.body is undefined, not {}, so reading username throws before findOne.', 'That expects an empty body object without the parser; req.body is undefined.', 'body-without-parser'),
   ('The login works, since fetch already sent JSON', 'Sending JSON is half of it; the server needs express.json() to read it.', 'That expects the Content-Type header alone to fill req.body; the parser does that.', 'json-content-type'),
   ('A 500 answer, and the form shows <b>Internal Server Error</b>', 'The HTML page cannot be parsed as JSON, so the code never reaches setError.', 'That expects every error to reach the screen; here response.json() throws first.', 'error-shown')])

q('ch6', 'ch6:routes', 'one-line modification', 'V8',
  '<p>The <code>/mine</code> route ({L:routes/appointments.js|router.get("/mine"} to its <code>});</code>) is moved below the <code>router.get("/:id", ...)</code> route. ali, logged in, clicks <b>My appointments</b>. What happens?</p>',
  'A 400, and the page shows <b>Log in first.</b>',
  'Routes are tried in order, and <code>/:id</code> matches any one segment, so <code>/mine</code> reaches it with <code>req.params.id</code> = <code>"mine"</code>. <code>findById("mine")</code> throws a CastError, the catch answers 400, and <code>showMine</code> sees <code>response.ok</code> false.',
  [('Nothing changes: Express picks the most specific route', 'Express takes the first route that matches, in the order written.', 'That expects Express to pick the best match; it takes the first one in order.', 'handler-place'),
   ('A 404, since no appointment has the id <code>mine</code>', '"mine" is not a valid ObjectId, so the cast fails before any search.', 'That expects a bad id to be "not found"; an invalid ObjectId throws a CastError.', 'assume-404'),
   ('A 401 <b>Missing token</b>, as <code>/:id</code> checks the token', 'The /:id route has no checkToken; anyone may call it.', 'That expects every route to check the token; only those listing checkToken do.', 'token-guards-get')])

q('ch6', 'ch6:routes', 'status code', 'S2',
  '<p>A request is sent to <code>GET /api/appointment</code> (no <b>s</b>). What comes back?</p>',
  'A 404 with Express\'s own HTML page, <b>Cannot GET /api/appointment</b>',
  'No <code>app.use</code> path matches <code>/api/appointment</code>, since a mount path must match whole segments. Every handler is passed, so Express answers with its built-in 404 page.',
  [('A 200 with all appointments, as the start of the path matches', 'Mount paths match whole segments; appointment is not appointments.', 'That expects a mount path to match the start of any word; it matches whole segments.', 'route-prefix-match'),
   ('A 404 with <code>{ "error": "Not your appointment" }</code>', 'That JSON comes from the DELETE route, which never runs here.', 'That expects the app\'s own 404 message; no route of the app ran.', 'custom-vs-default-404'),
   ('A 500, since no route handled it', 'A request no handler answers gets 404, not 500.', 'That reads "no route" as a server error; Express answers it with 404.', 'next-missing-500')])

q('ch6', 'ch6:query', 'data representation', 'S2',
  '<p>The patient picks <b>Dr. Omar</b>, and fetch sends <code>?doctor=Dr.%20Omar</code>. What is <code>req.query.doctor</code> on {L:routes/appointments.js|filter.doctor = req.query.doctor;}?</p>',
  'The string <code>"Dr. Omar"</code>',
  'The browser encodes the space as <code>%20</code>, and Express decodes the query string: the route saw <code>{ doctor: "Dr. Omar" }</code>, so the find matches Omar\'s appointments.',
  [('The string <code>"Dr.%20Omar"</code>', 'Express decodes %20 back into a space.', 'That expects the query value to arrive still encoded; Express decodes it.', 'query-not-decoded'),
   ('The string <code>"Dr."</code>', 'A space (sent as %20) does not end a query value; only & does.', 'That expects the value to stop at the space; only & separates values.', 'query-plus-ends'),
   ('The object <code>{ doctor: "Dr. Omar" }</code>', 'That object is req.query; req.query.doctor is the string inside.', 'That reads the whole req.query one level too high.', 'typeof-wrong-level')])

q('ch6', 'ch6:query', 'boundary', 'S2',
  '<p>A request is sent to <code>/api/appointments?Doctor=Dr.%20Omar</code> (capital <b>D</b>). What comes back?</p>',
  'All four appointments',
  'Query names are case-sensitive: <code>req.query</code> is <code>{ Doctor: "Dr. Omar" }</code>, so <code>req.query.doctor</code> is undefined. The if is skipped and the filter stays <code>{}</code>.',
  [('Omar\'s two appointments', 'req.query.doctor and req.query.Doctor are different properties.', 'That expects query names to ignore case; they are case-sensitive.', 'query-key-case'),
   ('An empty list, as the filter is <code>{ Doctor: "Dr. Omar" }</code>', 'The route builds the filter itself and only copies doctor.', 'That expects the whole query to become the filter; the route copies only one key.', 'filter-bare-value'),
   ('A 400, as Doctor is not in the schema', 'The filter never contains Doctor, so Mongoose never sees it.', 'That expects an unknown name to be rejected; here it never reaches the query.', 'strict-unknown-field')])

q('ch6', 'ch6:params', 'data representation', 'S4',
  '<p>The patient ali clicks <b>Cancel</b> on his appointment. On {L:routes/appointments.js|const result = await Appointment.deleteOne(}, what is <code>req.params.id</code>?</p>',
  'A string of 24 hex characters',
  'Everything in a URL is text, so route parameters are always strings (the run logged <code>typeof</code> as <code>"string"</code>). Mongoose casts the string to an ObjectId when it runs the query.',
  [('An ObjectId, converted by Express', 'Express knows nothing about ObjectIds; Mongoose casts later, inside the query.', 'That expects Express to convert parameters; they always arrive as strings.', 'params-typed'),
   ('A number', 'An id is not a number, and parameters are strings anyway.', 'That expects parameters to arrive typed; every part of a URL is text.', 'params-typed'),
   ('<code>undefined</code>: DELETE sends its id in the body', 'The id is in the path, /api/appointments/&lt;id&gt;, so it is in req.params.', 'That looks for the id in the wrong part of the request; it is in the path.', 'query-vs-params')])

q('ch6', 'ch6:sending', 'failure propagation', 'V10',
  '<p>The word <code>return</code> is removed from {L:routes/appointments.js|return res.status(401).json({ error: "Staff only" });}. The patient ali (a patient) sends a PUT with <code>{"status": "done"}</code> for his Tue 9:30. What happens?</p>',
  'ali gets 401 <b>Staff only</b>, yet the appointment is changed to done',
  'Sending a response does not end the function. Without <code>return</code> the handler goes on, <code>updateOne</code> changes the document, and the second response fails with "Cannot set headers after they are sent", which only reaches the server log.',
  [('ali gets 401 and nothing changes: sending ends the handler', 'res.json sends the answer but the function keeps running.', 'That expects sending a response to stop the function; only return does.', 'end-automatic'),
   ('ali gets 200 <code>{ "changed": 1 }</code>, the last response', 'Only the first response reaches the browser.', 'That expects a later response to replace an earlier one; the first one already went out.', 'write-lost'),
   ('ali gets a 500, as two responses crash the request', 'The 401 already went out; the error happens after it.', 'That expects the second response to change what the browser got; it was already sent.', 'passthrough-error')])

q('ch6', 'ch7:router', 'cross-file reasoning', 'S4',
  '<p>Which URL reaches the handler of {L:routes/appointments.js|router.get("/mine"}?</p>',
  '<code>/api/appointments/mine</code>',
  'The router is mounted with <code>app.use("/api/appointments", appointments)</code> ({L:server.js|app.use("/api/appointments", appointments);}), so each router path is added after that prefix.',
  [('<code>/mine</code>', 'A router path is added after its mount path.', 'That forgets the mount path; the router adds its paths after it.', 'mount-prefix-place'),
   ('<code>/api/mine</code>', 'The whole mount path, /api/appointments, comes first.', 'That keeps only part of the mount path; all of it comes first.', 'global-prefix-path'),
   ('<code>/api/appointments/:id/mine</code>', 'The routes are siblings; /mine does not hang under /:id.', 'That nests one route under another; routes in one router are siblings.', 'param-multi-segment')])

# ---------------- ch7 ----------------
q('ch7', 'ch7:validation', 'data representation', 'S4',
  '<p>The patient ali books <b>Thu</b> in the booking form. What is <code>req.body.day</code> in the POST route, and what is stored in the document?</p>',
  'The string <code>"4"</code> arrives; the number 4 is stored',
  'A select\'s value is always a string, and <code>JSON.stringify</code> keeps it a string: the route saw <code>"day":"4"</code>. The schema says <code>day: Number</code>, so Mongoose casts <code>"4"</code> to 4 before saving.',
  [('The number 4 arrives and is stored', 'An option\'s value is text, so the JSON carries "4".', 'That expects a select of digits to give numbers; form values are strings.', 'text-always-numeric'),
   ('The string <code>"4"</code> arrives and is stored', 'Mongoose casts to the schema type before saving.', 'That expects Mongoose to store what it receives; it casts to the schema type.', 'schema-no-cast'),
   ('The string <code>"4"</code> arrives, and save fails as day must be a Number', '"4" can be cast to a number, so it passes.', 'That expects a string to fail a Number field; Mongoose casts it first.', 'cast-vs-validation')])

q('ch7', 'ch7:find-findone', 'cross-file reasoning', 'S4',
  '<p>The patient ali picks <b>Dr. Huda</b> and <b>Tue</b>, types <b>9:30</b> and clicks <b>Book</b>. What happens?</p>',
  '<b>Slot taken</b> shows, and the time box still holds 9:30',
  'The findOne on {L:routes/appointments.js|const taken = await Appointment.findOne(} casts <code>day: "2"</code> to 2, finds ali\'s own booked Tue 9:30, and the route answers 400. BookingForm sets the error and leaves <code>form</code> as it is.',
  [('A 201: day is the string "2", so findOne finds no match', 'Mongoose casts query values to the schema types too, so "2" matches 2.', 'That expects a query to compare raw types; Mongoose casts the filter values first.', 'schema-no-cast'),
   ('<b>Slot taken</b> shows, and the form is cleared', 'Only the 201 branch clears time.', 'That expects the form to clear after any answer; only success clears it.', 'state-on-submit'),
   ('A validation message about a duplicate time', 'The schema has no rule against duplicates; the route checks with findOne.', 'That expects the schema to reject duplicates; nothing in it does.', 'cast-vs-validation')])

q('ch7', 'ch7:find-findone', 'boundary', 'S4',
  '<p>The patient ali books <b>Dr. Omar, Thu, 8:45</b>, the time of sami\'s cancelled appointment. What happens?</p>',
  'A 201, and the list gains a second Thu 8:45 row',
  'The findOne also asks for <code>status: "booked"</code>, and sami\'s document is cancelled, so <code>taken</code> is null. A new document is saved and added at the end of the list; sami\'s row stays.',
  [('<b>Slot taken</b>, as sami\'s appointment holds that time', 'The filter also needs status "booked"; every condition must hold.', 'That drops one condition of the filter; a document must match all of them.', 'and-per-document'),
   ('A 201, and sami\'s row is replaced by ali\'s', 'save creates a new document with a new _id; nothing is replaced.', 'That expects saving to overwrite a matching document; it inserts a new one.', 'id-replaced'),
   ('<b>Slot taken</b>, as findOne gives the first document for the doctor', 'findOne returns the first document matching the whole filter, or null.', 'That expects findOne to fall back to a partial match; it returns null.', 'find-vs-findone-null')])

q('ch7', 'ch7:validation', 'exact output', 'S4',
  '<p>The patient ali leaves the time box empty and clicks <b>Book</b>. What does the form show?</p>',
  '<b>Appointment validation failed: time: Path `time` is required.</b>',
  'No booked appointment has an empty time, so findOne gives null. <code>save()</code> then fails the <code>required</code> rule (an empty string does not count), and the catch sends 400 with <code>err.message</code>.',
  [('No message: the appointment is booked with an empty time', 'required rejects an empty string.', 'That expects an empty string to satisfy required; it does not.', 'empty-satisfies-required'),
   ('<b>Slot taken</b>', 'No booked document has time "", so taken is null.', 'That expects the slot check to fail first; nothing matches an empty time.', 'error-order-of-checks'),
   ('<b>Internal Server Error</b>', 'save is inside try, so the catch answers 400 with JSON.', 'That expects the error to escape to Express; the catch handles it.', 'caught-reaches-express')])

q('ch7', 'ch7:mongoose-update', 'boundary', 'S6, V9',
  '<p>The staff user nurse sends <code>PUT /api/appointments/&lt;id of Tue 9:30&gt;</code> with <code>{"status": "finished"}</code>. What happens?</p>',
  '200 <code>{"changed":1}</code>, and the row then reads <b>(finished)</b>',
  '<code>"finished"</code> is not in the enum, but <code>updateOne</code> does not run schema validators unless <code>{ runValidators: true }</code> is passed. The value is stored. (With <code>runValidators</code>, the run gave a 400.)',
  [('400 with an enum validation message', 'updateOne skips validators unless runValidators is set.', 'That expects updates to check the schema like save; they skip validators by default.', 'update-runs-validators'),
   ('200 <code>{"changed":0}</code>, as the bad value is ignored', 'The value is stored, so one document is modified.', 'That expects Mongoose to drop a value outside the enum; without validators it keeps it.', 'update-runs-validators'),
   ('404, as no document has the status "finished"', 'The filter is the _id only; the body is the change, not the search.', 'That reads the update as part of the filter; only the first argument filters.', 'filter-bare-value')])

q('ch7', 'ch7:mongoose-update', 'boundary', 'S6',
  '<p>Tue 9:30 is already done. The staff user nurse sends the same PUT with <code>{"status": "done"}</code> again. What comes back?</p>',
  '200 <code>{"changed":0}</code>',
  'The document is found, so <code>matchedCount</code> is 1 and the route takes the else branch. Its status is already done, so nothing changes and <code>modifiedCount</code> is 0.',
  [('404, as nothing was modified', 'The 404 depends on matchedCount, which is 1.', 'That confuses matched with modified; the document is still found.', 'matched-vs-modified'),
   ('200 <code>{"changed":1}</code>', 'An update that writes the same value modifies nothing.', 'That counts a match as a change; the value was already there.', 'matched-vs-modified'),
   ('400, as the status is already done', 'Nothing rejects a repeated value; the update simply changes nothing.', 'That expects a repeated value to be an error; it is a no-op.', 'cast-vs-validation')])

q('ch7', 'ch7:three-answers', 'status code', 'S7',
  '<p>Two GET requests: one to <code>/api/appointments/&lt;a valid id nobody has&gt;</code>, one to <code>/api/appointments/abc</code>. Which status codes come back, in that order?</p>',
  '404, then 400',
  '<code>findById</code> with a valid but unused id gives <code>null</code>, so the route sends 404. <code>"abc"</code> cannot become an ObjectId, so findById throws a CastError and the catch answers 400.',
  [('404, then 404', '"abc" is not a valid ObjectId, so the query throws.', 'That treats an invalid id as a missing one; it throws a CastError instead.', 'cast-vs-null'),
   ('200 with null, then 400', 'The route checks the result and sends 404 for null.', 'That expects the route to send null as it is; it tests it first.', 'find-vs-findone-null'),
   ('400, then 500', 'A valid id never throws; and the CastError is caught here.', 'That swaps the cases: only an invalid id throws, and this route catches it.', 'cast-vs-null')])

q('ch7', 'ch7:three-answers', 'failure propagation', 'S7',
  '<p>The patient ali sends <code>DELETE /api/appointments/abc</code> with his token. What comes back?</p>',
  'A 500 HTML page from Express',
  'The DELETE route has no try/catch. <code>deleteOne({ _id: "abc", ... })</code> throws a CastError, the async handler rejects, and Express 5 passes the error to its default handler, which sends 500. (Express 4 would leave the request waiting.)',
  [('404 <b>Not your appointment</b>, since nothing was deleted', 'The query throws before any deletedCount exists.', 'That treats an invalid id as a missing one; the cast throws first.', 'cast-vs-null'),
   ('400 with the CastError message', 'This route has no catch; only the other routes send 400.', 'That expects the catch of another route to help; each handler has its own.', 'caught-reaches-express'),
   ('No answer: the request waits', 'Express 5 catches a rejected async handler and answers 500.', 'That is Express 4 behaviour; Express 5 handles rejected promises.', 'rejection-hangs')])

q('ch7', 'ch7:delete-song', 'status code', 'S7',
  '<p>The patient mona, logged in, sends <code>DELETE /api/appointments/&lt;id of ali\'s Tue 9:30&gt;</code>. What comes back?</p>',
  '404 <code>{"error":"Not your appointment"}</code>',
  'The filter on {L:routes/appointments.js|const result = await Appointment.deleteOne(} needs both the id and <code>patient: "mona"</code>. No document matches both, so <code>deletedCount</code> is 0. ali\'s appointment stays.',
  [('204, and ali\'s appointment is deleted', 'The filter also needs the patient from the token.', 'That drops one condition of the filter; a document must match all of them.', 'and-per-document'),
   ('401, as she is not the owner', 'The route does not check ownership separately; it just deletes nothing.', 'That expects a 401 for a wrong owner; this route answers with deletedCount.', 'owner-check-401'),
   ('500, as there is nothing to delete', 'deleteOne with no match is not an error; it reports 0.', 'That expects deleting nothing to throw; it returns deletedCount 0.', 'delete-missing-throws')])

q('ch7', 'ch7:saving', 'data representation', 'S8',
  '<p>The patient ali (logged in) sends a POST with <code>{"doctor":"Dr. Huda","day":"3","time":"9:00","patient":"mona","fee":0,"room":5}</code>. What is saved?</p>',
  'patient <b>ali</b>, fee <b>0</b>, and no <code>room</code> field',
  '{L:routes/appointments.js|appointment.patient = req.user.username;} overwrites the patient from the body with the one in the token. <code>fee: 0</code> was given, so the default is not used. <code>room</code> is not in the schema, so Mongoose leaves it out.',
  [('patient <b>mona</b>, fee <b>0</b>, and no <code>room</code> field', 'The patient is set from the token after the body is read.', 'That expects the body to win; the later assignment replaces it.', 'spread-order'),
   ('patient <b>ali</b>, fee <b>150</b>, and no <code>room</code> field', 'A default fills only a missing value; 0 was sent.', 'That expects a default to replace a falsy value; it fills only a missing one.', 'default-vs-required'),
   ('Nothing: a 400, as room is not in the schema', 'Unknown fields are dropped, not rejected.', 'That expects unknown fields to fail validation; Mongoose drops them.', 'strict-unknown-field')])

q('ch7', 'ch7:operators', 'boundary', 'S8',
  '<p>Wed 9:00 with Dr. Huda is booked. The patient mona now books <b>Dr. Huda, Wed, 09:00</b>. What happens?</p>',
  'A 201: <code>"09:00"</code> and <code>"9:00"</code> are different strings',
  'The findOne compares <code>time</code> as text, and <code>"09:00"</code> is not <code>"9:00"</code>, so <code>taken</code> is null and a second appointment at the same moment is saved.',
  [('<b>Slot taken</b>: both mean nine o\'clock', 'time is a String; MongoDB does not read it as a clock time.', 'That compares the times as numbers; they are strings, compared as text.', 'strings-compare-as-numbers'),
   ('A 400: the time must be written like 9:00', 'The schema only says required; it does not check the format.', 'That expects the schema to check the format; only required is set.', 'form-validates'),
   ('A 201, and ali\'s 9:00 appointment is replaced', 'save inserts a new document; nothing is replaced.', 'That expects saving to overwrite a similar document; it inserts a new one.', 'id-replaced')])

q('ch7', 'ch7:chaining', 'persistence', 'S4',
  '<p>The patient ali books <b>Dr. Omar, Mon, 7:00</b>. Where is that row right after the 201, and where after a refresh?</p>',
  'Last in the list; after a refresh, right after <b>Mon 10:00</b>',
  '<code>addAppointment</code> appends to the end of the array. After the refresh the server sorts by day, then by time as text: <code>"10:00"</code> comes before <code>"7:00"</code>, so the new row is the second Monday row.',
  [('First in the list, both before and after the refresh', 'The page appends it; and "7:00" sorts after "10:00" as text.', 'That compares the times as numbers; as text "1" comes before "7".', 'strings-compare-as-numbers'),
   ('Last in the list; after a refresh, first, above Mon 10:00', 'As text "10:00" sorts before "7:00".', 'That compares the times as numbers; as text "1" comes before "7".', 'strings-compare-as-numbers'),
   ('Right after Mon 10:00 at once: the server sorts the answer', 'The POST answers one document; the page puts it at the end itself.', 'That expects the new state to come from a fresh GET; the page adds the row itself.', 'fetch-rerenders')])

# ---------------- ch8 ----------------
q('ch8', 'ch8:token-storage', 'persistence', 'S3',
  '<p>The patient ali logs in. What does localStorage hold afterwards?</p>',
  '<code>token</code>: the JWT; <code>user</code>: the text <code>{"username":"ali","role":"patient"}</code>',
  'Login.jsx stores the token string and <code>JSON.stringify(result.user)</code>. localStorage keeps strings, so <code>user</code> is JSON text that App parses back after a refresh.',
  [('<code>token</code>: the JWT; <code>user</code>: an object with username and role', 'localStorage keeps only strings; the object was turned into JSON text.', 'That expects localStorage to keep objects; it stores only strings.', 'storage-keeps-objects'),
   ('<code>token</code>: the JWT; <code>password</code>: ali\'s password, to log in again', 'Nothing stores the password; the token is what proves who he is.', 'That expects the browser to keep the password; the token replaces it.', 'store-password'),
   ('Only <code>token</code>; the user is read back from it later', 'Line by line, Login.jsx stores two items.', 'That expects the page to decode the token; it stores the user separately.', 'decode-at-login')])

q('ch8', 'ch8:jwt-signed', 'data representation', 'S3',
  '<p>Someone copies ali\'s token from localStorage. What can they read from it without the secret?</p>',
  'His username and role, by base64-decoding the middle part',
  'A JWT is signed, not encrypted. The payload, <code>{"username":"ali","role":"patient"}</code>, is plain base64. The secret is needed only to make or check the signature.',
  [('Nothing: the payload is encrypted with <code>clinic-secret</code>', 'jwt-simple signs the payload; it does not encrypt it.', 'That expects a JWT to be encrypted; it is only signed.', 'jwt-encrypted'),
   ('His username, role and password hash', 'The route encodes only username and role.', 'That expects the token to carry the password; it holds what encode was given.', 'jwt-has-password'),
   ('Only the role; the username is hashed', 'Both values sit in the payload as plain text.', 'That expects part of the payload to be hidden; all of it is readable.', 'jwt-encrypted')])

q('ch8', 'ch8:check-login', 'failure propagation', 'S9',
  '<p>The patient ali edits the middle part of his token so the role reads <code>"staff"</code>, keeps the signature, and sends a PUT to mark an appointment done. What comes back?</p>',
  '401 <code>{"error":"Invalid token"}</code>',
  '<code>jwt.decode</code> recomputes the signature with the secret; the changed payload no longer matches, so it throws and checkToken answers 401 Invalid token. The handler never runs.',
  [('200 <code>{"changed":1}</code>', 'The signature no longer matches the changed payload.', 'That expects an edited payload to be trusted; the signature check rejects it.', 'jwt-editable'),
   ('401 <code>{"error":"Staff only"}</code>', 'decode throws first, so the role check never runs.', 'That expects decode to return the old payload; it throws on a bad signature.', 'jwt-editable'),
   ('500, as decode throws', 'The throw is inside checkToken\'s try, so it answers 401.', 'That expects the decode error to escape; checkToken catches it.', 'caught-reaches-express')])

q('ch8', 'ch8:hash-login', 'failure propagation', 'S3',
  '<p>The patient ali types his password as <b>ALI2025</b> and clicks <b>Log in</b>. What happens?</p>',
  '<b>Wrong username or password</b> shows, and localStorage stays empty',
  '<code>bcrypt.compareSync("ALI2025", hash)</code> is false (passwords are case-sensitive), so the route sends 401. Login.jsx stores nothing unless <code>response.ok</code>, and shows <code>result.error</code>.',
  [('He is logged in: bcrypt ignores letter case', 'The hash of ALI2025 differs from the hash of ali2025.', 'That expects passwords to ignore case; any changed character fails.', 'password-case'),
   ('The message shows, but the token is stored anyway', 'Nothing is stored unless response.ok.', 'That expects the page to store whatever comes back; it checks ok first.', 'store-on-failure'),
   ('<b>Bad password</b> shows, as bcrypt reports what failed', 'This route sends one message for both cases.', 'That expects separate messages; this route joins both checks in one if.', 'login-near-match')])

q('ch8', 'ch8:one-card', 'cross-file reasoning', 'S3',
  '<p>The patient ali logs in on the first screen. Which buttons appear in the list?</p>',
  'One <b>Cancel</b>, on <b>Tue 9:30</b> only, and no <b>Mark done</b>',
  'Mark done needs <code>user.role === "staff"</code>. Cancel needs <code>user.username === appt.patient</code>, and ali owns only Tue 9:30.',
  [('<b>Cancel</b> on both booked rows', 'Cancel is shown by owner, not by status; mona owns Tue 11:00.', 'That reads the owner test as a role test; Cancel shows only on his own row.', 'middleware-roles'),
   ('<b>Mark done</b> and <b>Cancel</b> on Tue 9:30', 'Mark done needs the staff role.', 'That expects every logged-in user to see staff buttons; the role decides.', 'middleware-roles'),
   ('No buttons: patients can only book', 'The Cancel test is about the owner, and ali owns Tue 9:30.', 'That skips the second test in the card; owners get Cancel.', 'misread-branch')])

q('ch8', 'ch8:token-line', 'data representation', 'S9',
  '<p>The token is missing from localStorage, and <code>authHeaders()</code> builds the headers for a GET to <code>/mine</code>. What does the server answer?</p>',
  '401 <code>{"error":"Invalid token"}</code>',
  '<code>getItem("token")</code> is null, and a header value is always text, so the browser sends <code>X-Auth: null</code>. In checkToken, <code>token</code> is the string <code>"null"</code>, which is truthy, so decode runs, throws, and the route answers Invalid token.',
  [('401 <code>{"error":"Missing token"}</code>', 'The header is sent as the text "null", which is truthy.', 'That expects a null header to be left out; it is sent as the text "null".', 'null-header-dropped'),
   ('200 with an empty list', 'checkToken stops the request before the handler.', 'That expects the route to work without a user; checkToken answers first.', 'token-ignored'),
   ('500, as decode cannot read null', 'decode throws inside checkToken\'s try, which answers 401.', 'That expects the decode error to escape; checkToken catches it.', 'decode-returns-null')])

q('ch8', 'ch8:jwt-simple', 'one-line modification', 'V14',
  '<p>In {L:checkToken.js|const secret = "clinic-secret";} the secret is changed to <code>"clinic-key"</code>; routes/auth.js is unchanged. The patient ali logs in and books a free slot. What happens?</p>',
  'The login works, but booking shows <b>Invalid token</b>',
  'auth.js still signs with <code>"clinic-secret"</code>, so the login answers 200. checkToken decodes with another secret, the signature does not match, and every protected request gets 401 Invalid token, which BookingForm shows.',
  [('Both work: the secret matters only at login', 'checkToken needs the same secret to check the signature.', 'That expects the token to be checked only when made; every decode needs the secret.', 'decode-at-login'),
   ('The login fails with Invalid token', 'Login runs no checkToken; auth.js uses its own secret.', 'That expects login to pass through checkToken; it does not.', 'token-guards-get'),
   ('Booking works, but the patient is saved as undefined', 'decode throws, so the handler never runs.', 'That expects decode to give an empty payload; it throws on a bad signature.', 'decode-returns-null')])

q('ch8', 'ch8:token-storage', 'persistence', 'S5',
  '<p>The patient ali logs in, clicks <b>Log out</b>, and then refreshes the page. What does he see?</p>',
  'The login form; localStorage no longer has the token or the user',
  '<code>logout</code> removes both items and sets <code>user</code> to null. After the refresh, <code>getItem("user")</code> is null, so the login form shows again.',
  [('<b>Hello, ali</b>: localStorage comes back after a refresh', 'removeItem deletes the item for good.', 'That expects removed items to return; removeItem deletes them.', 'stale-state-kept'),
   ('The login form, but the token stays until the tab closes', 'logout removes the token too.', 'That mixes localStorage with a session; removeItem deletes it now.', 'cookie-vs-session'),
   ('<b>Hello, ali</b>: the server remembers who logged in', 'The server keeps no login; the page reads localStorage.', 'That expects the server to hold the login; the token in the browser does that.', 'server-remembers-login')])

q('ch8', 'ch8:salt', 'data representation', 'S9',
  '<p>The clinic runs <code>bcrypt.hashSync("ali2025", 10)</code> twice. What is true of the two results?</p>',
  'They are different 60-character strings, and <code>compareSync</code> accepts both',
  'Each call makes a new random salt and stores it inside the hash, so the two strings differ. <code>compareSync</code> reads the salt from the stored hash and gets a match for either.',
  [('They are the same string: equal passwords give equal hashes', 'A new salt each time makes the hashes differ.', 'That expects the same hash each time; the random salt changes it.', 'hash-same-each-time'),
   ('They differ, so only the newer one can log in', 'Each hash holds its own salt, so either one can be checked.', 'That expects the salt to be thrown away; it is kept inside the hash.', 'salt-discarded'),
   ('They differ in length, as the salt is added to the end', 'Both are 60 characters; the salt has a fixed place inside.', 'That expects the hash length to vary; a bcrypt hash is always 60 characters.', 'bcrypt-length')])

q('ch8', 'ch8:deleting', 'one-line modification', 'V11',
  '<p>The code on {L:AppointmentCard.jsx|if (status === 204) {} is changed to <code>if (status === 200) {</code>. The patient ali clicks <b>Cancel</b> on Tue 9:30. What happens on the page, and after a refresh?</p>',
  'The row stays; after a refresh it is gone',
  'The DELETE still runs and answers 204, so the document is deleted. The card now waits for 200, so <code>onCancelled</code> is not called and the row stays until a new GET.',
  [('The row disappears at once', 'The check now fails on 204, so onCancelled is not called.', 'That expects the page to follow the server on its own; it only follows the status check.', 'status-ignored'),
   ('The row stays, even after a refresh', 'The server deleted it; the check only runs after the response.', 'That expects the page check to stop the request; the DELETE was already done.', 'request-not-sent'),
   ('The row disappears, and comes back after a refresh', 'The document really is deleted, and the row does not disappear first.', 'That expects the page to remove it first and the server to refuse; it is the other way round.', 'optimistic-update')])

q('ch8', 'ch8:app-breaks', 'failure propagation', 'S10',
  '<p>The server is stopped, and the page is opened. What does it show?</p>',
  '<b>Cannot load appointments.</b>, no rows, and <b>0 booked, fees 0 SAR</b>',
  'With nothing listening, <code>fetch</code> rejects. The await in <code>load</code> throws, and the catch sets the message. The list keeps its first value, the empty array.',
  [('A blank page: the rejected fetch crashes React', 'The rejection is caught in load, so React keeps rendering.', 'That expects a failed fetch to break the page; the try/catch handles it.', 'effect-error-unmounts'),
   ('No message and no rows: fetch fails only on a 404 or 500', 'It is the other way round: fetch rejects when there is no answer at all.', 'That swaps the cases: a 404 or 500 resolves; no server at all rejects.', 'fetch-null'),
   ('<b>Log in first.</b>, from the error branch', 'That message belongs to showMine, which does not run on load.', 'That expects the other error message; this one comes from load\'s catch.', 'error-shown')])

assert len(Q) == 50, len(Q)
from collections import Counter
print(Counter(x['ch'] for x in Q))

rnd = random.Random(363)
pos = [0, 1, 2, 3] * 13
rnd.shuffle(pos)
pos = pos[:50]
out = ['/* Mock final 2 (Clinic Appointments): 50 single-answer questions, ids B-mock2-1 to B-mock2-50.',
       '   Spread: ' + ', '.join('%s %d' % kv for kv in sorted(Counter(x['ch'] for x in Q).items())) + ' (JavaScript and React through the app\'s code; most from Node, MongoDB, auth).',
       '   Every key was run on the real stack (Express 5, Mongoose 9 on mongodb-memory-server, jwt-simple, bcryptjs, React 18 in',
       '   Chromium): _verify/verify.js, results in _verify/KEYS.md (scenario ids in the src field). Constructs per book section: SCOPE.md.',
       '   slideId points a miss at its home slide; every wrong option has a miss reason and tag. Generated by a table script; edit here directly. */',
       'QB.push(']
items = []
for i, x in enumerate(Q):
    a = pos[i]
    wr = x['wrongs']
    opts = [w[0] for w in wr]
    opts.insert(a, x['key'])
    whyNot, miss = {}, {}
    k = 0
    for j in range(4):
        if j == a:
            continue
        whyNot[str(j)] = mac(wr[k][1]); miss[str(j)] = {'why': mac(wr[k][2]), 'tag': wr[k][3]}; k += 1
    it = {'id': 'B-mock2-%d' % (i + 1), 'slideId': x['slide'], 'from': 'new', 'kind': 'mcq', 'form': 'Generated: ' + x['family'],
          'src': 'Clinic mock, ' + x['srcs'], 'ansFrom': 'ours', 'prompt': mac(x['prompt']), 'o': [mac(o) for o in opts], 'a': a,
          'why': mac(x['why']), 'whyNot': whyNot, 'miss': miss}
    items.append(json.dumps(it, ensure_ascii=False))
out.append(',\n\n'.join(items))
out.append(');\n')
txt = '\n'.join(out)
assert '—' not in txt and '–' not in txt
open(os.path.join(D, 'questions.js'), 'w', encoding='utf-8').write(txt)
print('positions', Counter(pos))
