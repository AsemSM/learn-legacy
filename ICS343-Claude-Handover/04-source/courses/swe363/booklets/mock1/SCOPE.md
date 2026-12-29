# Mock final 1, Online Store: the book section behind each construct

Only the theme is new. Every construct below is taught in a non-red book section (`courses/swe363/_src/book/`).

| Construct in the booklet | Book section |
|---|---|
| `+` joining a string and a number, `*` converting, `toFixed(2)` | 4.2, 4.13, 4.14 |
| Truthy and falsy (`"0"` is truthy, `""` is falsy) | 4.4 |
| `for (let x of array)`; `for...in` (in a question) | 4.8, 4.10 |
| Objects as maps: `cart[product._id]`, assigning a new object vs adding a property | 4.9, 4.10 |
| Arrow functions, block body needs `return` (in a question) | 4.6 |
| `try` / `catch` around an awaited call | 4.14, 5.17 |
| `useState`, controlled `<input value onChange>` and `<select>`, `event.target.value` (always a string) | 5.12 |
| Props, passing a setter down (`onLogin={setRole}`) | 5.7, 5.8, 8.6 |
| `&&` and the ternary in JSX (a 0 is printed) | 5.10 |
| Spread copies `{ ...cart }`, `[...products, product]`, computed key `[event.target.name]` | 5.9, 5.12, 8.6 |
| `map` with `key`, `filter` with the updater form | 5.11 background, 8.6 (`deleteFromList`) |
| `useEffect(() => { async function load() {...} load(); }, [search])`, error message state | 5.17 |
| `fetch`, `method`, `headers`, `JSON.stringify`, `response.ok`, `response.json()` in an API module | 5.17, 8.5 |
| `localStorage.setItem/getItem/removeItem` for the token | 8.2 |
| `express.json()`, `express.Router()`, `app.use("/api/products", router)` | 6.4, 7.3, 8.4 |
| Middleware order and `next()`; two middleware functions before a handler | 6.4 |
| `req.query` (strings, empty values), `req.params`, `req.body` | 6.5, 7.4 |
| `return res.status(401).json(...)`; one response per request | 8.2 (deck ch6 for the "headers already sent" error) |
| `module.exports = fn`, `require("../...")` | 6.2, 8.4 |
| Schema `required`, `min`, `default`, `enum`; `new Model(req.body)` + `save()` | 7.1 |
| `find(query).sort({ price: "asc" })`, `findOne`, `$lte` | 7.1, 7.4 (search by a query string value) |
| `updateOne(filter, body, { runValidators: true })`, `matchedCount`, `modifiedCount` (in a question) | 7.1, 8.4 |
| `deleteOne`, `deletedCount` | 7.1, 7.4 |
| Status codes 200, 201, 204, 400, 401, 404, Express's default 404 and 500 pages | 6.4, 7.3, 7.4, 8.2, 8.4 |
| jwt-simple `encode` / `decode` with a secret, `X-Auth` header read as `req.headers["x-auth"]` | 8.2 |
| bcryptjs `compareSync` against a stored 60-character `hashSync` hash; "Bad username" / "Bad password" | 8.3 |

No PATCH, no 403 or 409, no libraries beyond express, mongoose, jwt-simple, bcryptjs, react.
