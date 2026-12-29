# db-tx: transactions, schedules, locks and recovery

`var TX=K.use('db-tx')`. `engine.js` is pure and computes every value and verdict; `figures.js` draws with the kit of `db-kit`, so list `db-kit` before `db-tx` in course.json. Every figure opens complete (all steps done, the result in the last line). Pressing a row, Back, Next or the left and right arrow keys moves the point in time.

## A schedule: `{init, ops}`
```js
{init:{X:9,Y:4,Z:0}, ops:['T1: read X','T1: Z = X / 3','T1: write Z','T1: commit','T2: read Y','T2: X = Y + 2','T2: write X','T2: commit']}
```
- One string for each operation, in the order of time. `read X`, `write X`, `Z = X / 3` (`+ - * /`, brackets), `commit`, `rollback`. The transaction names are the lanes, in number order.
- `write Seat = first` writes a word or a number directly. `init` may hold words: `{Seat:'economy'}`.
- Rows that can appear: `init:{Seats:['first','first','economy']}` is a table of three rows; `read Seats first` counts the matching rows into `first`, `insert Seats first`, `delete Seats first`. Then `Total = first + economy`, `write Total`.
- Other words on screen: `'T1: write Seat = first | upgrade seat'`. The part after `|` is what the reader sees.
- `save` (checkpoint), `flush logs`, `flush tables` and `crash` stand without a transaction name and are for `log`.

## Figures, `TX.<name>(host,opts)`
All take `caption`. `vary:[{label,...opts}]` makes tabs of `schedule`, `recoverable`, `locks` and `log`.
- `transaction {table:{name,cols,pk,rows}, moves:[{t:'subtract $100 from account B',row:1,col:'BalanceAmount',add:-100},...], open:'commit'|1}`: one transaction between the first and the last state. Buttons: it commits, or it fails after step 1, 2... (9.1.1) `open:1, bare:'power fails'` shows the failure without a transaction: the half-done change stays, and the sums show what is gone.
- `schedule {init, ops, conflicts:true, reads:true, values:false}`: the operations in time, with each value worked out. `conflicts` joins every conflicting pair. `reads` joins a write to the read that used it before the writer ended. `verdict:true` adds the sentence serial, serializable or neither.
- `compare {init, schedules:[{label,ops},...], base:0}`: the same transactions in several orders, side by side, with the conflicting pairs, the final values and the verdict against `base`: serial, equivalent (serializable when a serial order gives it) or conflicting. (9.2.1, 9.2.3)
- `order {init, ops}`: the reader chooses an operation and moves it up or down. Order inside a transaction is kept. It says which conflicts turned round, the new values and which serial orders are still possible. `vary` for several schedules.
- `reads {show:'dirty'|'nonrepeatable'|'phantom', level}`: the three stories of 9.1.4 with the seat class, the cost and the seat count computed. Without `show`: tabs for all three. `level` runs it under an isolation level.
- `levels {open:['READ COMMITTED','nonrepeatable']}`: table 9.2.1 as buttons. A cell shows that story running under that level.
- `recoverable {vary:[{label,ops}]}`: who used data of an uncommitted transaction, and what a rollback forces: strict, cascading or nonrecoverable. Without options: the three schedules of 9.2.6.
- `locks {init, ops, ways:['free','strict'], open:0, graph:true}`: the same requests handled in different ways, one tab each. Hollow bar = shared lock, solid bar = exclusive, dashed = waiting. `graph` draws who waits for whom. Ways:
  `free` no locks; `basic`, `strict`, `rigorous` two-phase locking; `detect` rigorous, and a wait cycle rolls back the cheapest transaction, which restarts; `ordered` data ordering; `all` aggressive locking; `timeout` (with `wait:2`, operations); `snapshot`; `serial` one after another. A way may be `{way:'strict',label:'...'}`.
- `keep {init, ops, ways:['basic','strict','rigorous']}`: one transaction, and beside it which locks each kind of two-phase locking keeps, and how long.
- `phases {steps:['lock X','write X','lock Y','release X','release Y','commit']}` or `vary`: the locks held after every step, with the expand and the contract phase; a new lock after a release is marked.
- `judge {init, schedules:[{label,ops},...]}`: for each schedule the two answers, serializable or not and strict or not, each with its reason.
- `acid {}`: the four promises, each broken once, with the commit at the same place in all four. `systems {}`: concurrency and recovery system, press one to see its promises. `failures {}`: one moment, three kinds of failure, what is lost. These three are for slides only.
- `scope {blocks, cols, name, lock:{row:107,mode:'exclusive',scope:'row'}, ask:{row:702,mode:'shared'}}`: T1 holds a lock on a row, a block or the table; pressing a row lets T2 ask for it, and the verdict is granted or waits. Without `blocks`: the 12 flights of 9.3.1.
- `log {init, ops, parts:['schedule','log','memory','storage'], symbols:true}`: schedule, recovery log, main memory and storage in step. A rollback reads the log backwards. After `crash` come redo and undo with the active list. `symbols` prints `Y original, Y new` like the book instead of numbers. `blank:[4]` turns log records into blanks A, B, C (counted from 0). `until:'crash'` stops before recovery, `until:'redo'` after the redo phase. `list:true` prints the active transactions beside every record from the last checkpoint on. `truth:true` (with `until:'crash'`) marks what is wrong on storage and what it should be. `names:{L:'Lisa'}` gives data items a longer name.
- `backup {}`: cold and hot backup. The reader moves the moment of failure and sees what is copied, what is replayed from the log and what the user waits for.
- `settings {lines:[...], start:'REPEATABLE READ'}`: `session begins`, `SET GLOBAL TRANSACTION ISOLATION LEVEL ...`, `transaction 1`, `session ends`: the level of every transaction, and which statement gave it. Several connections: put `A: `, `B: ` in front of the lines.
- `bounds {lines:[...], autocommit:'ON', toggle:true}`: brackets around each transaction, start and end. `toggle` lets the reader switch autocommit. `carry:true`: a plain `SET autocommit` lasts after its session, as exercise 9.5.4 intends.
- `savepoint {table, lines}`: SQL run line by line: what the session sees, what is already committed, and the savepoints that exist. Understands `START TRANSACTION`, `INSERT INTO T VALUES (...)`, `DELETE FROM T WHERE c = v`, `UPDATE T SET c = v WHERE c = v`, `SELECT`, `SAVEPOINT s`, `ROLLBACK TO s`, `RELEASE SAVEPOINT s`, `COMMIT [AND CHAIN]`, `ROLLBACK [AND CHAIN]`. Without options: the Employee table of 9.5.5.
- `outside {ops:['reserve','send','rollback']}`: the database and the customer's mailbox, which a rollback cannot reach (9.1.6). Also `fail` (the internet fails) and `commit`. Tabs with `vary`.

## In Practice: `fig:{sys:'db-tx',kind:'schedule',...}`
`figure(host,opts)` sets `quiz:true` unless the item says `quiz:false`. With `quiz` a figure shows only what the question gives: the operations, the first values, the SQL lines, the log up to the crash. No result, verdict, conflict line, lock, tab or step button. `reads` and `levels` have no quiz form and stop with an error, because the drawing is the answer. Use `quiz:false` for a figure in an explanation.

## Engine
`run(s)`, `conflicts(ops)`, `relation(a,b)` ('equivalent' | 'conflicting' | 'different'), `isSerial(ops)`, `serialOrders(ops)`, `anomalies(s)`, `recovery(ops)`, `lock(s,way)`, `log(s)`, `scope(lock,ask,blocks)`, `settings(lines)`, `bounds(lines,auto)`, `savepoint(table,lines)`, `level(case,level)`.

## Link keys for `<span class="lk" data-ln="KEY">`
`op:3` (operation, from 1), `t:T1` (lane), `v:X` (value column), `conf:1` (conflict pair), `rec:4` (log record, from 1), `lock:T1.X`, `line:2` (SQL line, from 1).

## Checks
- `node systems/db-tx/_verify/test.js` (engine against the book), `node systems/db-tx/_verify/more.js` (what the slides of 9A and 9B say).
- `python -P systems/db-tx/_verify/shots.py OUT 649 dark|light [aglass|work] [ids]`: every figure of `demo.html`, with overlaps, small text and small targets. `CH=ch9a` takes the figures of that chapter without a build.
- `python -P systems/db-tx/_verify/ui.py built.html [width height]`: every press, step, link key, arrow key, a resting mouse, reduced motion.
