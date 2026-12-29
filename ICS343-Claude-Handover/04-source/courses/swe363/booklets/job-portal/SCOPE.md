# Job Portal: the book section behind each construct

Only the theme is new. Every construct below is taught in a non-red book section (`courses/swe363/_src/book/`).

| Construct in the booklet | Book section | Questions |
|---|---|---|
| `createRoot(...).render(<App />)` | 5.5, 8.5 | all (the app) |
| `useState` with a first value from a prop (`useState(job.applied)`), props passed to a child | 5.9, 5.11, 5.13 | 2, 7, 8, 9 |
| `useEffect(() => { async function loadJobs() {...} loadJobs(); }, [])` | 5.17, 8.6 | 7, 11 |
| `map` with `key`, `jobs.length`, ternary label, `error.length > 0 && <p>` | 5.10, 5.11, 5.16, 5.17 | 7, 8, 11 |
| `onClick={apply}` with an `async` handler | 5.8, 8.6 | 2, 8 |
| `fetch` with `method`, `headers` (`Content-Type`, `X-Auth`), `JSON.stringify` body, `response.ok`, `response.json()` | 5.17, 8.2, 8.5 | 2, 3, 4, 6, 10 |
| Template literal URL (`` `/api/jobs/${job._id}` ``) | 4.11, 5.17 | 1 |
| `try` / `catch (ex)` around awaited calls; reading a property of `null` throws a TypeError | 4.14, 8.2 | 3, 4, 11 |
| `fetch` rejects only when no response arrives (server stopped) | 5.17, 8.5 (as in course-reg) | 2, 11 |
| `express.json()`, `express.Router()`, `app.use("/api/jobs", router)`, `app.listen(3000, function() {...})` | 6.4, 7.3, 8.4 | all |
| Middleware `function (req, res, next)`, `next()`, a route with middleware before the handler | 6.4, 8.2, 8.3 | 5, 6 |
| `req.headers["x-auth"]`, `return res.status(401).json({ error: ... })` | 8.2 | 2, 4, 6 |
| `req.params.id` is a string | 6.5, 7.4 | 1 |
| `async function (req, res)` routes, `try/catch`, `res.status(400).send(ex.message)` | 7.4, 8.4 | 12 |
| An id that is not a valid ObjectId makes the query throw (400 in the catch) | 7.4 (activity on `/api/songs/someid`) | 12 |
| `find().sort({ title: "asc" })`, `findById` (null when not found), `res.json(...)` | 7.1, 7.2, 7.4 | 3, 7 |
| `updateOne(filter, req.body)`; the first matching document; `{}` matches every document | 7.1, 7.4 | 9, 10 |
| `result.modifiedCount` printed with `console.log("Docs updated: " + ...)`; same-value update changes nothing | 7.1 (Table 7.1.2), 7.4 (same-title PUT activity) | 3, 8 |
| PUT for a partial update (no PATCH: the book uses PUT for this) | 7.4 | all |
| Schema `required`, `default`, `Boolean` type | 7.1 | 7 |

Status codes used: 200, 400, 401 (204 and 404 appear only as wrong options). No PATCH, no 403 or 409, no `disabled`,
no `findByIdAndUpdate`, no libraries beyond express, mongoose, react.
