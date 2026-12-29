# SWE 316 mastery test (deck only), 2026-12-14

Method: a student with no SWE 316 background learns only from the teaching text of ch4, ch8, ch9, ch11 to ch16 (slide titles, idea, example, Remember, step text, figure notes; checks skipped). The dump is in `_build/teaching-dump.txt`, made by `_build/dump.js`. The student then answers both practice papers and marks them against the answer keys.

## Score

| Paper | Score | Notes |
|---|---|---|
| Practice Final (70) | 70 / 70 | Every question has a home slide. Some answers were written in the deck's form, not the key's, and a strict marker could take marks for them (see the gaps below) |
| Practice Quiz O/F/C/T (27) | 27 / 27 | Same. Q5 got the right choice partly by ruling the others out |

No outright misses. The deck already uses the practice-final code (AreaCalculator, ReportService, RemoteControl, DataExporter, MacroCommand), so most answers are close copies. The gaps below are near-misses: places where reading the deck literally leads away from the key, or where the needed move is never shown. They are ordered by the exam marks at risk.

## Gaps by exam weight

### 1. Observer: the deck and the key name update(Subject) differently (Final Q9b 2 marks, Quiz Q3b 2 marks, plus T/F risk)
- **Gap:** the deck calls `update()` with no arguments plus a stored subject reference "pull", and calls `update(Subject source)` / `update(this)` "hybrid" (ch13/push-pull, ch13/srp-subject: "Note the hybrid here"). Both answer keys give `update(Subject s)` with `o.update(this)` as **the** pull model ("the subject sends itself"). A deck-only student writes a no-argument pull. That is probably accepted, but a T/F or MCQ that says "update(this) is the pull model" would be marked False using the deck's wording.
- **Fix at:** ch13 `push-pull` (and its `ch13_push` figure note), ch13 `srp-subject` ex.
- **Fix:** Say that passing the subject (`update(Subject s)`, called with `o.update(this)`) is still pull, because the observer fetches the data itself, and that this is the form the answer keys use. Show the SmsChannel / Stock rewrite in that form next to the no-argument form.

### 2. Composite: no operation that adds up its children's results (Final Q6b, 2 of 6 marks for getSalary)
- **Gap:** every composite operation in ch9 is a `void` print or Display that loops over the children. No slide shows a composite that combines what its children return (`total = own value; for each child total += child.op(); return total`). The Manager/Employee question gives 2 marks for exactly this step. A student without that model may write `return salary;` or forget to recurse into sub-managers.
- **Fix at:** ch9 `sample-code` (or a new step on `display-trace`), plus a row in ch9 `summary` ("Key method").
- **Fix:** Add a second key-method form for operations that return a value: start with the node's own value, add `child.op()` for each child, and return the sum. The example could be folder size or Manager.getSalary(). Note that it works for leaves and sub-composites alike.

### 3. Least Knowledge: the deck's rule does not match the Facade use the key expects (Quiz Q5 2 marks, Final Q10b 1 mark, Final Q2c 1 mark)
- **Gap:** ch14 `least-knowledge` teaches only the four-friends rule (the object itself, its parameters, objects it creates, its components) and the chained-call violation. Under that rule, ShopApp breaks nothing, because main creates Inventory, Payment and Shipping itself. The key says it breaks Least Knowledge because "the client talks to three subsystem classes". A student who applies the deck's rule exactly would reject the right answer, or reach it only by ruling out SRP and Hollywood, and then cannot write the justification that the marks depend on.
- **Fix at:** ch14 `least-knowledge` (and ch14 `problem-figure`).
- **Fix:** Add the professor's own lines from L14: "Clients should depend on as few classes as possible" and "Goal: few classes coupled together". Then state the exam reading: a client that calls many subsystem classes in sequence is the Least Knowledge answer, and a facade fixes it.

### 4. Facade written with a constructor (Final Q10a, about 1 of 3 marks)
- **Gap:** the only facade code (ch14 `facade-code`) creates its subsystem objects in field initializers and has no constructor. The question asks for "a constructor", and the key passes the four subsystem objects in. A student may leave the constructor out.
- **Fix at:** ch14 `facade-code`.
- **Fix:** Add one line or a variant showing the Head First form: a constructor that receives the subsystem objects and stores them. Mention that either form is a facade.

### Minor (no marks lost, worth one sentence)
- ch8 `double-locking`: the key's Q5b names "double-checked locking with a volatile field". The deck puts `volatile` under "Beyond this course". Say that writing `volatile` in an exam answer is fine.
- ch11 `easy-hard`: Final Q7b (archive) is a new action **and** a new state at once. One sentence saying that the State interface, every state class, the Context (method, field, getter) and the new state class all change would match the key word for word.
