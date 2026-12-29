# Student review, 2026-12-17: Mock final 1 and Exam-eve review (ch 9)

Score on Mock final 1: 50/50. I answered all 50 from the booklet before opening the key. I checked the tricky ones in node: Headers turns a null value into "null", += joins string quantities, and map with braces and no return gives undefined. Caveat: I reason more like a strong student than a 50% one.

All line references in the keys and explanations match the booklet's line numbers (I spot-checked about 40). I found no wrong keys under Express 5.

## Mock final 1

- Q44 | wrong | The key (500) holds only for Express 5, and the booklet shows no package.json or Express version. Under Express 4 the async throw is never answered, so no option is right. (Correction: Express 4 gives {} only when a parser is installed but skips the request.) FIXED 2026-12-17: the intro now names Express 5. Fix: state "Express 5" in the booklet intro or add server/package.json, as the deck's own advice ("check which Express version the booklet's package.json lists") expects.
- Q45, Q49 | confusing | Same Express-version dependence. The Q45 miss reasons say "login gets 500". In Q49, Express 4 would leave the async throw as an unhandled rejection, which crashes the Node process, so "logged by the server" is wrong there. Fix: the same version note as Q44.
- Q34 | minor | The stem says "Yet she cannot change any product", which rules out option A before you reason. Fix: drop that sentence.
- Q33 | minor | Option C ("adminOnly sends 401 ... and the handler still saves") is weak: anyone who knows next() rules it out. Fix: change it to "checkToken sends 401 Missing X-Auth header, as a REST client sends no localStorage".
- Q20 | minor | Option C ("the cost part, which records the time") is a giveaway. Fix: change it to "equal, as the salt is derived from the password".
- Booklet (live) | confusing | In the reading and question phases the booklet is a running app: typing a quantity shows "Items: 02", and the "Server stopped" variant shows Q15's answer. About 10 questions (Q2 to Q4, Q7, Q12, Q15, Q21...) can be answered by running the app instead of reading the code, and the paper final has no such option. Fix: in mock mode, keep the Screen tab on its first render (no typing) and hide the Version picker and Network panel until submit. FIXED: freeze() in design/mockexam.js.
- Practice page, Mock finals card | minor | Mock finals sits under the chapter 5 (React) tab. The "Booklet sets" heading is half hidden under the sticky chapter tab bar at 1600x900. Fix: give the mock its own section or tab, and add top scroll padding.

## Exam-eve review (chapter 9)

- Textbook and code (slide 24) | wrong | The slide says "None of the practice keys in this deck depends on a disputed point", yet Mock final Q44, Q45 and Q49 depend on Express 5. The table also leaves out Express 4 vs 5 (req.body undefined vs {}, and async throws becoming 500 vs an unhandled rejection), even though the textbook is Express 4. Fix: add that row and soften the sentence. FIXED.
- Middleware order and next() | confusing | "with no body parser req.body is undefined ... client gets 500" is Express 5 behaviour, stated as universal. Only async errors are tagged "in Express 5". Fix: tag both and give the Express 4 result (req.body {}, async throw hangs or crashes). FIXED.
- Mongoose: what each call gives back | missing | It never says that Mongoose casts filter values to the schema type ({ price: { $lte: "20" } } becomes numeric; "abc" throws a CastError and lands in the 400). The mock final leans on this (Q9, Q10, Q12, Q40). Fix: add one "Where marks go" clause and a table row: find({ price: "abc" }) throws CastError.
- Mongoose: what each call gives back | missing | Enum and required are not checked on find. A missing non-required enum field is fine, and default fills a missing field (Q32, Q40). Fix: add one line.
- REST verbs table | confusing | "POST /api/user ... 418 if username or password is missing" appears with no explanation, so a student may think 418 is a standard code. Fix: add "(the book's code picks 418; most APIs use 400)".
- The MERN app when something fails | confusing | "The client's API module returns parsed data when response.ok and null otherwise" is the course MessageApi, but it reads as a general rule. The mock final's api.js returns the Response or response.ok instead. Fix: start with "In the course's MessageApi..." and add "check what the booklet's api.js returns".
- Routes and where request data lives | minor | The live code panel opens scrolled so that lines 1 to 4 are hidden and line 5 is clipped under the file name. It highlights line 10 while the selected request is GET /hello. Fix: scroll to the top, or to the matched route's line.
- Conversions, equality and truthy (slide 3) | minor | The "Where marks go" sentence is a dense run-on ("form values summed with += (["90","85"] gives 4542.5 after / 2)"). Fix: write "["90","85"] summed with += is "09085"; / 2 gives 4542.5".
- Practice-questions slides | minor | Some are labelled "KEY" and "One key question", others not ("2 questions"). The term is never explained. Fix: either explain "key" once or drop the label.
- Tokens: JWT slide | minor | The two tables (Client sends / localStorage) have different column splits, so the columns do not line up. The sidebar's last item "Mixed review" is clipped by the bottom fade. Fix: use one column grid, and add bottom padding to the outline.
- Finish slide | minor | With 2 of 3 checks unanswered it says "Nothing left to review." Fix: say "2 checks not answered yet" with a link.
- Overall length | minor | 28 slides, about 5,000 words: fine for an evening but long for "the last hour" that the intro promises. Fix: say "an evening" in the intro, or mark the Remember lines as the last-hour pass.
