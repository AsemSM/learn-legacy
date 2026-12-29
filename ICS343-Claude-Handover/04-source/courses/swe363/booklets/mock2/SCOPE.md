# Mock final 2, Clinic Appointments: the book section behind each construct

Only the theme is new. Every construct below is taught in a non-red book section (`courses/swe363/_src/book/`).

| Construct in the booklet | Book section |
|---|---|
| `const` object that gains a property (`filter.doctor = ...`) | 4.1, 4.9 |
| `===` without conversion, `Number(day)` | 4.3, 4.13 |
| Truthy and falsy (`""` is falsy, the text `"null"` is truthy) | 4.4 |
| String comparison character by character (`"11:00"` before `"9:30"`) | 4.3 |
| Template strings building a URL | 4.11 |
| Arrays: index from 0 (`days[appt.day]`), `push` | 4.8 |
| `for (let x of array)`, `++`, `+=` | 4.5, 4.8 |
| `try` / `catch` around an awaited call | 4.14, 5.17 |
| `JSON.parse` / `JSON.stringify`, `JSON.parse(null)` | 5.4 |
| `useState`, controlled `<input>` and `<select>`, `event.target.value` and `name`, computed key `[event.target.name]` | 5.12 |
| Props, passing setters and callbacks down (`onLogin={setUser}`, `onChanged`) | 5.7, 5.8, 8.6 |
| `&&` and the ternary in JSX | 5.10 |
| Spread copies `{ ...form }`, `[...appointments, appt]`; `map` with `key`, `filter` | 5.9, 5.11, 5.12, 8.6 |
| `useEffect(() => { async function load() {...} load(); }, [doctor])`; no array, `[]` (in questions) | 5.17 |
| `fetch` with `method`, `headers`, `body`; `response.ok`, `response.status`, `response.json()` in an API module | 5.17, 8.5 |
| `localStorage.setItem/getItem/removeItem` for the token and the user | 8.2 |
| `express.json()`, `express.Router()`, `app.use("/api/appointments", router)` | 7.3, 8.4 |
| A logging middleware with `req.method`, `req.path` and `next()`; middleware order | 6.4 |
| `req.query` (strings, case-sensitive names), `req.params` (strings), `req.body` | 6.5, 7.4 |
| Routes matched in order (`/mine` before `/:id`); Express's default 404 page | 6.4, 7.3 |
| `return res.status(401).json(...)`; one response per request (`headers already sent` in the log) | 8.2 (deck ch6) |
| `module.exports = fn`, `require("../...")`; `package.json` dependencies with the caret | 6.2, 6.3, 8.4 |
| Schema `required`, `min`, `max`, `enum`, `default`; `new Model(req.body)` + `save()`; casting `"4"` to 4; unknown fields dropped | 7.1 |
| `find(filter).sort({ day: 1, time: 1 })`, `findOne` with several conditions, `findById` (null vs CastError) | 7.1, 7.4 |
| `updateOne(filter, change)` without `runValidators`, `matchedCount`, `modifiedCount` | 7.1, 7.2, 8.4 |
| `deleteOne` with two conditions, `deletedCount` | 7.1, 7.4 |
| Status codes 200, 201, 204, 400, 401, 404, 500 | 6.4, 7.3, 7.4, 8.2, 8.4 |
| Express 5: a rejected async handler gets the default 500 page (stated in the booklet's intro and package.json) | 8.4 (deck ch7, ch8) |
| jwt-simple `encode` / `decode` with a secret; signed, not encrypted; `X-Auth` read as `req.headers["x-auth"]` | 8.2 |
| bcryptjs `compareSync` against a stored 60-character `hashSync` hash; salt inside the hash | 8.3 |

No PATCH, no 403 or 409, no libraries beyond express, mongoose, jwt-simple, bcryptjs, react.
