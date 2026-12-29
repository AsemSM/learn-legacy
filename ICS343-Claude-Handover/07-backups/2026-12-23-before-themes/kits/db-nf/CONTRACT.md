# db-nf: functional dependence and normal forms. Called from `courses/db321/ch7/widgets.js` as `K.use('db-nf').<name>(host,opts)`
`table` = `{name,cols,pk,rows,deps:['A,B -> C'],facts:{name:[cols]}}`. Column names wrap, never cut. The pure engine computes everything (closure, candidate keys, non-key columns, verdict per form with the arrow that breaks it, decomposition with rows). Second form uses the PRIMARY key as the book words it; third and Boyce-Codd use every key.
- `table {table,facts,arrows}`: the data table; each listed fact's repeated cells share one tint; `arrows` draws the dependencies above the heads.
- `change {table,cell:[r,col],to,button,say}`: opens on the full table; the button changes one cell and the disagreeing cells light up; undo.
- `test {table,arrows,open,add:{row,button}}`: choose an arrow; the rows are grouped by the left value and shown to agree or disagree ("222: always Elvira Yin", "3: Economy and Business"). `add` inserts a row and the verdict changes.
- `cause {table,arrows,open}`: the same rows for two arrows: left side unique, fact written once; left side repeats, fact copied.
- `keys {table,pick,mode}`: press column heads to pick a set. `unique`: do any rows share the picked values, and can a column be removed (words: "in these rows"). `closure`: follow the arrows step by step from the picked columns, then verdict: unique, minimal, or which column can go.
- `keyparts {tables,open}`: all candidate keys drawn as brackets over the heads, non-key columns left plain.
- `verdict {table,pks,forms,without}`: every arrow judged for the chosen form in the order of the definition (right side a non-key column? left side unique?), then yes or no. `pks` lets the reader switch the primary key. `without`: a switch that removes that column.
- `split {table,moves:[{dep,to}],labels,rename,newPk,keys}`: opens on the finished split; steps back and forward through the moves with rows; the moved column travels, the deciding column stays and becomes a foreign key. `keys` shows the unique sets first.
- `ladder {cols,pk,toggles,on}`: switches for arrows, a ladder first, second, third, Boyce-Codd, that shows where the table stops and why.
- `merge {parts,into}`: three tables become one wide table, repeated cells lit, and back.
Link keys: `c:Column`, `fact:name`, `val:Column=value`.
