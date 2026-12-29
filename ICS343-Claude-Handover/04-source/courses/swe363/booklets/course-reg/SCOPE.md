# Course Registration: the book section behind each construct

Only the theme is new. Every construct below is taught in a non-red book section (`courses/swe363/_src/book/`).

| Construct in the booklet | Book section |
|---|---|
| `useState`, controlled `<select value onChange>`, checkbox with `checked` and `event.target.checked` | 5.12 |
| `<input type="number">` whose value is read from `e.target.value` | 5.12 (value), 5.17 (number input for the ZIP) |
| `useEffect(() => { async function f() {...} f(); }, [dep1, dep2])` with a dependency array | 5.17 (weather example, `[zip]`), 8.6 (`[]`) |
| `isLoading` and `errorMessage` state, `Loading...`, `errorMessage.length > 0 && ...` | 5.17 (Figure 5.17.2) |
| `fetch(url)`, `response.ok`, `response.json()`, no try/catch around fetch in the client | 5.17, 8.5 |
| Template literal URL with a query string (`?dept=${dept}&open=${openOnly}`) | 5.17 (`?zip=${zip}`) |
| `map` with `key`, props passed to a child component | 5.11, 5.13 |
| `POST` with `headers` and `JSON.stringify` body | 5.17, 8.5 |
| `require("express").Router()`, `app.use("/api/courses", router)`, `express.json()` | 7.3, 8.4 |
| `req.query` and `if (req.query.genre) { query = { genre: req.query.genre }; }` | 6.5, 7.4 (Figure 7.4.1) |
| `Model.find(query).sort({ code: "asc" })`, `findOne`, `save()` | 7.1, 7.4 |
| Array `filter`, `push`, `includes` | 4.8, 4.10, 5.13 |
| `async function (req, res)` routes, `res.status(201).json(...)`, `res.status(400)`, `res.sendStatus(404)` | 7.1, 7.4, 8.4 |
| Error-first callback `function (err, value)` | 7.1, 8.4 (Mongoose callbacks in the book's code), 6.4 (route callbacks) |
| `await` inside a function, code after it waits | 7.1 (async routes), 5.17 |
| Schema `required`, `enum`, `min`, `default`, an array of `String` | 7.1 |

Status codes used: 200, 201, 400, 404 (a full section is a 400, not a 409). No PATCH, no libraries beyond express, mongoose, react.
