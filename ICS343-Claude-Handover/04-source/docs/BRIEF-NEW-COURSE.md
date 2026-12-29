# Brief: add a new university subject (course) to the lesson platform

For the lead session, not for a chapter agent. A course is one artifact (one link) holding its chapters. Chapters are then written with `BRIEF-NEW-CHAPTER.md`. Read `PLATFORM-PLAN.md` for the design; this file says what to do and what is not built yet. Paths are relative to `04-source/`.

## 1. Read this first: what is NOT built yet

The plan describes more than the code has. As of 2026-12-12:

| Plan item | State in the code |
|---|---|
| `tools/new_course.py`, `tools/new_chapter.py`, `tools/new_system.py` scaffolds | **Built 2026-12-12.** Use them (sections 2 and 3). They refuse to overwrite anything that exists. |
| `systems/<domain>-<name>/` plug-ins | **Built 2026-12-12, question kinds only.** `tools/build.py` packs the systems listed in `course.json` `"systems"`. First system: `net-stp` (the `ports` kind). Calc ops, slide widgets, tutor visuals and system CSS have no hook yet (section 3). |
| Course home + study set (Phase 3) | Partly. There is a course panel (`#home`: chapter list, Copy / Paste progress) and course-wide Practice with chapter chips and `#mixed`. There is no study set. |
| Multi-file packing, lazy chapters (Phase 5) | **Not built.** One HTML file per course. Plan to split past about 2.5 MB (ICS 343 with 3 chapters is about 1.5 MB). |
| Phase 4 folder normalisation | Not done. ICS 343 content still lives in `ch3/ ch4/ ch6/` (reached through `dirs: "../../chN"`), The old `build_all.py` + `.tpl.html` standalone route was retired on 2026-12-13 (in `07-backups/2026-12-13-legacy-build/`); `tools/build.py` is the only build. New courses put content under `courses/<course>/<ch>/`. |
| Course-neutral shared code | **Not yet.** `design/qbank.js` and `design/tutor2.js` still carry ICS 343 text (section 4). Fix these before a second course ships. |
| Tests for any course but ICS 343 | `tests/test_course.py <course>` and `tests/test_migrate.py <course>` read chapters, counts and question ids from the build (checks that need two or three chapters are skipped with a note). A freshly scaffolded course with one or two chapters passes `test_course.py` with `ERRORS []`. |

Do not assume any of these exist. If the course needs one, build it as its own task (engine changes go to one agent at a time, with a backup in `07-backups/` first).

## 2. What a new course needs

Make it with the scaffold (from `04-source/`):
```
python tools/new_course.py <course-id> --title "Database Systems" [--code "ICS 321"] [--school KFUPM] [--systems a,b]
python tools/new_chapter.py <course-id> ch1 --num 1 --title "..." [--short "..."]
python -P tools/build.py <course-id>
python -P tests/test_course.py <course-id>
```
`new_course.py` writes the three course files below (`chapters` and `dirs` empty, `<...>` blanks in `tutor.md` and `search` to fill in); `--code` defaults to the id split as `ICS 321`. `new_chapter.py` writes a chapter folder that builds as it is (three starter slides) and adds it to `course.json`. Both stop with a plain message if a file, folder or chapter number already exists, or if a `--systems` id has no `systems/<id>/system.json`.

What the files hold:

```
courses/<course>/
  course.json        id, code, title, chapters, dirs, tutor, synonyms, search
  tutor.md           the tutor's persona for this subject (a short paragraph)
  synonyms.json      search synonyms for the subject's words
  <ch>/              one folder per chapter: chapter.json + content (BRIEF-NEW-CHAPTER.md)
```

**course.json** (the build checks it and fails with a plain message):
```json
{
 "id": "ics321",
 "code": "ICS 321",
 "title": "Database Systems",
 "school": "KFUPM",
 "chapters": ["ch1"],
 "dirs": {"ch1": "ch1"},
 "tutor": "tutor.md",
 "synonyms": "synonyms.json",
 "systems": [],
 "search": "One paragraph describing the whole course for search and the artifact."
}
```
- `id` must be lowercase letters then digits (`ics321`) and equal the folder name. Saved progress is stored under `u1:<id>:...`, so never change it after the first publish.
- `chapters` is the order in the rail. `dirs` maps each chapter to its content folder, relative to the course folder.
- `systems` lists the systems (`systems/<id>/`) the course uses, in load order. The build packs exactly these and fails on an unknown id.

**tutor.md**: one paragraph. Who the tutor is, the course code and name, the textbook and edition, and that each conversation belongs to one chapter. Copy the shape of `courses/ics343/tutor.md`. Chapter focus, scope and the numbers rule come from each `chapter.json` and the chapter's `SCOPE`.

**synonyms.json**: word -> extra words that should also match, for rail search ("Search must understand descriptions, not just exact words"). Write it from the vocabulary of the slides: abbreviations, everyday words for the formal terms, the professor's own names for things. Example lines for databases: `"join": "natural theta equi combine"`, `"key": "primary candidate superkey"`, `"fd": "functional dependency determines"`.

**First chapter**: scaffold it with `tools/new_chapter.py` (which adds it to `course.json`), then brief a chapter agent with `BRIEF-NEW-CHAPTER.md`, blanks filled. Build with `python -P tools/build.py <course>`; output goes to `_build/<course>/index.html`.

**Publish**: a new artifact (hand-built HTML route), icon `book`, declare the `sample` capability so the tutor works, owned by Asim, private. Record link, slug and version in `STATUS.md`. After that, republish to the same slug after every verified change.

## 3. Systems: subject plug-ins, and the rule of two

A system is a reusable piece a subject needs in more than one chapter: a simulator or model, calculator ops, a question kind, synonyms, its CSS. Example: a live SQL table is useful in the SQL chapters, the relational algebra chapter and the normalisation chapter.

**Rule of two.** Build it inside the first chapter that needs it (prefixed, private to that chapter). Promote it to a system only when a second chapter needs the same thing. Promoting means: scaffold the folder with `python tools/new_system.py <domain>-<name> --title "..."` (writes `system.json` with no kinds and a `main.js` template; it refuses an existing folder), move the code into it, add the id to `course.json` `"systems"`, and have both chapters call `use(name)` (or use the question kind it registers). Do not design a system before two real uses exist; the first chapter's version teaches what the API should be.

**The contract** (full text in `PLATFORM-PLAN.md`, "Systems contract"):
- `systems/<id>/system.json`: `{"id", "title", "files": [js, in order], "registers": {"kinds": [names]}}`. The id equals the folder name.
- The build wraps the files in `U1.system(id, meta, function(K){...})`. Inside, `K.kind(name, {label, render(w,q,r,done,H), answerText?, keyText?})` adds a Practice question kind (see `systems/net-stp/ports.js`); set `var API={...}` to give chapters an api through `use(id)`.
- The build checks that the code registers exactly the declared kinds, that no kind is built in or registered twice, and that every book question's kind exists.
- Not built yet: calc ops for systems (engine/calc.js already resolves `kind:'system'` namespaces; the build must add them to `CALC_NS`), slide widgets beyond `use(id)`, tutor reply visuals, system CSS (and its overlap check). Whoever promotes the first system that needs one adds that hook.

A system follows the same rules as a chapter: models not questions on teaching slides, numbers from its own ops, ops with `.doc`, CSS prefixed with the system name, no globals, works at 390 px.

## 4. Shared code that still assumes ICS 343 (fix before a second course ships)

- `design/qbank.js`, written-answer grader prompt: says "a university computer networks course (ICS 343, ...)". It should take the course code and title from `COURSE`.
- `design/qbank.js`, source labels `SRC`: `ours` says the solutions file "only answers odd numbers" (true for Forouzan only) and `mixed` names P6-5 and P6-4. Make the text per course or per item.
- `design/qbank.js` labels every item "Book <id>". Fine for textbook questions; a course whose questions come from past exams or the lab needs another label.
- `design/tutor2.js`, `FMT`: the reply visuals are networking ones (`frame`, `bits`, `sequence`, `net`, `animate`). A databases tutor needs at least a table visual (rows, highlighted rows, before and after). Add new visual types as system-provided renderers (a new hook in `U1.system`) rather than growing FMT for every subject.
- `engine/calc.js`: the tool description lists every chapter's title and `calcTopics` and must stay within 1000 bytes UTF-8. With three ICS 343 chapters the fixed part is already about 590 bytes. A course with more than about five chapters will push the op list out and then cut the namespace list silently (`calcDescription` trims to 1000 bytes, so the build's 1000-byte error never fires). Before a course passes five chapters, change the description to name only the current chapter and say `help` lists the rest.

## 5. Worked example (EXAMPLE ONLY, nothing below exists)

ICS 321 Database Systems, sketched to show the shape. The real chapter list, figures and values come from the professor's slides when Asim uploads them.

```
courses/ics321/course.json      chapters ["ch1","ch2",...], code "ICS 321", title "Database Systems"
courses/ics321/tutor.md         "You are the tutor inside an interactive course for ICS 321 (Database Systems, KFUPM). Textbook: <from the syllabus>. ..."
courses/ics321/synonyms.json    join, key, fd, nf, index, tree, txn, lock ...
```

Systems this course would likely grow (each starts inside one chapter, promoted on the second use):

| System (planned name) | What he manipulates | Calc ops | Question kind it could add | First / second chapter likely to need it |
|---|---|---|---|---|
| `db-table` live SQL table | The slide's example tables (same table names, columns and rows). He edits a WHERE condition or picks columns and watches which rows survive, highlighted. Runs a real query engine on the slide data (e.g. a small SQL subset, or sql.js only if it can be inlined; no network). | `db.query {sql, tables}` -> rows, row count, which rows matched | `sql`: type a query, graded by comparing result sets on hidden test data, not by text | SQL basics / SQL joins and aggregates |
| `db-ra` relational algebra stepper | A σ, π, ⋈ expression tree from the slide. Each step shows the intermediate table, one operator at a time; he can reorder selection and projection and see the row counts change. | `db.ra {expr, tables}` -> each intermediate table | `ra`: build the expression from operator tiles; graded by result | Relational algebra / query processing |
| `db-bptree` B+ tree | The slide's tree with its order and keys. He inserts or deletes a key and watches the leaf fill, split, and the separator copy up (or merge and borrow). A "break it" control fills a leaf past its order. | `db.bptree {order, keys, op, key}` -> tree after each step, splits | `bptree`: tap where the new key lands and which node splits | Indexing / B+ tree insertion and deletion |
| `db-fd` functional dependency tools (likely) | A relation with its FDs from the slide. He splits it and the checker shows which FDs are lost or which normal form is violated, as a model, not a quiz. | `db.closure {attrs, fds}`, `db.keys {...}`, `db.nf {...}` | none at first | Normalisation / design theory |
| `db-sched` transaction schedules (likely) | Two or three transactions as columns. He drags an operation and watches the precedence graph gain a cycle (not conflict-serialisable) or a wait-for cycle (deadlock). | `db.precedence {schedule}` -> edges, cycle | `schedule`: mark conflicts | Concurrency control / recovery |

Notes that come from this project's lessons, not from guesses about ICS 321:
- Every model's default state is the professor's own example (same table, same keys, same order), because the exams come from the slides.
- On teaching slides these are models. "Write the query" belongs on `Practice ·` slides and in Practice.
- Graders for new kinds (`sql`, `ra`, `bptree`) compare results, never text, and are verified with an independent implementation (for SQL: load the slide tables into sqlite and run both queries).
- New question kinds go in a system with `K.kind` (like `systems/net-stp/ports.js`), never in `design/qbank.js`. Run `test_qb` / `run_legacy_on_course` and `tests/test_systems.py` for ICS 343 after touching the registry.
