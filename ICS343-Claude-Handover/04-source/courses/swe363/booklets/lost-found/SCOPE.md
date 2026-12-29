# Lost and Found: the book section behind each construct

Only the theme is new. Every construct below is taught in a non-red book section (`courses/swe363/_src/book/`).

| Construct in the booklet | Book section |
|---|---|
| `useState`, controlled `<input value onChange>` and `<select value onChange>` | 5.12 (forms, select, `event.target.value`) |
| `event.preventDefault()` in a form submit handler | 5.12, 5.17 |
| `useEffect(() => { async function load() {...} load(); }, [])` | 5.17, 8.6 (MessageList) |
| Spread to copy an array or object (`[...items, item]`, `{ ...item, returned: true }`) | 5.9, 5.13 (state objects and arrays) |
| Updater form `setItems(prevItems => prevItems.filter(...))` | 8.6 (`deleteFromList`) |
| `map` with `key`, `filter` | 5.11, 5.13, 5.14, 8.6 |
| API module (`itemApi.js`) with `fetch`, `method`, `headers`, `JSON.stringify`, `response.ok`, `response.json()` | 5.17, 8.5 (MessageApi.js) |
| Delete from the list without checking the result | 8.6 (`deleteFromList` calls `deleteMessage` and filters at once) |
| `X-Auth` header carrying a JWT; `jwt.encode` / `jwt.decode` with jwt-simple | 8.2, 8.3 |
| `checkToken` middleware: `req.headers["x-auth"]`, 401 `{ error: ... }`, `try { jwt.decode ... next() } catch` | 8.2, 8.3 |
| Ownership by comparing a stored username with the decoded one | 8.3 (decoded `username`), 8.4 (`username` field in the model) |
| `express.Router()`, `app.use("/api/items", router)`, `express.json()` | 7.3, 8.2, 8.4 |
| `async function (req, res)` routes with `try/catch`, `res.status(400).send(err)` | 7.1, 7.4, 8.4 |
| Status codes 201, 204, 400, 401, 404 (`res.sendStatus`) | 7.4, 8.2, 8.4 |
| PUT for a partial update (no PATCH: the book uses PUT for this) | 7.4 |
| `new Model(req.body)` + `save()`, `findById`, `find(filter).sort({ name: "asc" })` | 7.1, 7.4 |
| `updateOne({ _id }, req.body, { runValidators: true })` | 7.4, 8.4 |
| `deleteOne(filter)` and its result (`deletedCount`; the book prints `matchedCount`, see BOOK-ERRATA.md) | 7.1, 8.4 |
| Schema `required`, `enum`, `default` | 7.1 |
| "Cannot set headers after they are sent" when code runs on after a response | not in the book text; taught in the deck's ch6 (one response per request); the book writes `return res.status(401)...` in 8.2 |

Status codes used: 201, 204, 400, 401, 404. No PATCH, no 403 or 409, no libraries beyond express, mongoose, jwt-simple, react.
