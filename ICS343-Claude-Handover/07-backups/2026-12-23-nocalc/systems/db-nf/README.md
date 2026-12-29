# db-nf: functional dependence, candidate keys and normal forms

`var NF=K.use('db-nf')`. `engine.js` is pure and computes every answer; `figures.js` draws with the tables of `db-kit` (`K.use('db-kit').kit`), so list `db-kit` before `db-nf` in course.json.

`table`: `{name, cols, pk, rows, deps:['A,B -> C'], facts:{name:[cols]}}`. The arrow starts at the column that decides. `deps:[]` and `pk:[]` are allowed in `table`: nothing is drawn or said about keys or arrows, so a question gives nothing away. `arrows:true` draws the listed `deps`, which can answer a question about dependence.

## Engine
- `keys(t)`, `nonkey(t)`, `unique(t,cols)`, `removable(t,cols)`, `closure(cols,deps)`, `follow(cols,deps)` (with steps), `project(t,cols)` (arrows that still hold among some columns).
- `groups(t,dep)`, `holds(t,dep)`, `twins(t,cols)`: what the rows say. `promised(t,dep)`: what the rules say.
- `judge(t,'1'|'2'|'3'|'bc',pk)` -> `{ok,items:[{l,r,state:'ok'|'break'|'skip',why}],note}`; `highest(t,pk)`. As the book words it, second form uses the primary key, and third and Boyce-Codd use every key.
- `split(t,{dep,to},{pk,name})`, `stages({table,moves,rename,newPk})`, `joinAll(tables)`, `links(tables)` (foreign keys), `lossy(t,left,right)`.

## Figures, `NF.<name>(host,opts)`, or `fig:{sys:'db-nf',kind:'...',...}` in a question
- `table {table, facts:['name'], arrows}`; `change {table, cell:[row,'Column'], to, button, say}`
- `test {table, arrows, open, add:{row,button}}`; `cause {table, arrows, open}`
- `keys {table, pick, mode:'unique'|'closure'}`; `keyparts {tables, open}`
- `verdict {table, pks, forms:['2','3','bc'], open, without:'Column'}`: `open` is the index of the form shown first.
- `split {table, moves:[{dep,to}], labels, rename, newPk, keys}`: opens finished; one tab for each stage. With more than two stages the tabs drop the words "normal form".
- `merge {parts, into}`; `lossy {table, left:[cols], right:[cols]}`; `ladder {cols, pk, toggles, on}`

Wrong data stops with an error: an unknown column, a move that is not a rule, a new primary key that is not a candidate key, parts that do not join to `into`.

Link keys: `c:Column`, `val:Column=value` (without spaces), `fact:name` (only while the fact is repeated, so a link in a `split` slide opens the stage before the split), `fact:false` (false rows of `lossy`).

## Checks
```
node systems/db-nf/_verify/test.js [x]        chapter facts against the data in ch7/widgets.js; x prints sentences and ladder combinations
python -P tools/build.py db321 --only ch7 --out _build/db321/c7.html
python -P systems/db-nf/_verify/ui.py _build/db321/c7.html OUT 390 844 dark
CH=ch7 python -P systems/db-kit/_verify/shots.py _build/db321/c7.html OUT 1600 900 light [slide ids | q]
```
