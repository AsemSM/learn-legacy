# db-kit: ER diagrams, table diagrams, data tables and SQL

`var DB=K.use('db-kit')`. Chapter 6 rules in `engine.js` (pure, runs in node), drawings in `figures.js`, colours only from the figure kit roles `--fk-*`. Nothing is scaled down: a drawing that does not fit as a row is laid out as a column, and a data table first breaks its heads between words, then uses smaller gaps and 13 px text, and only then scrolls with a faded edge.

## ER data (plain JSON)
```js
{entities:[{name:'Flight',attrs:['FlightNumber R','AirlineCode R','DepartureTime'],uniq:[['FlightNumber','AirlineCode']],pk:['FlightNumber','AirlineCode'],types:{DepartureTime:'TIME'}}],
 rels:[{a:'Flight',b:'Airport',name:'ArrivesAt',am:'many',ar:false,bm:'one',br:true,prefix:'Arrival'}], subs:[{sub:'RewardsPassenger',sup:'Passenger'}]}
```
- Attribute letters: `R` required, `U` unique, `P` plural. `pk` naming no attribute = artificial key; `pk:[]` = no key drawn.
- Entity extras: `names:{MealType:'FlightMeal'}` (table of a plural attribute; default Entity + Attribute), `fixed:{MealType:3}` (at most three values, so three columns).
- Relation: `am/bm` maximum and `ar/br` required, of a and b. `id:'a'` = a identifies b. Also `prefix`, `qualifier`, `attrs` (many-many), `fkIn:'a'|'b'` (one-one), `extraKey`, `table`, `types`, `onDelete/onUpdate`. A key of several columns is copied whole, also down a chain of weak entities.
- Tables: `{name,cols:[{name,pk,r,u,type,fk}],uniq}` or short strings: `cols:['*FlightNumber','ArrivalAirportCode R >Airport.AirportCode']` (`*` = primary key).

## Engine
- `implement(er)` -> `{tables,notes}`; `sql(tables|er,{actions,only:'types',fks:false,order:'given'})` (the referenced table comes first).
- `toggle(er,'ArrivesAt.br')`, `explain(before,after,key)` (the sentence after a press), `diff(t0,t1)`, `reads(er,'Flight')`.
- `twins(cols,rows,keep)` -> groups of rows that look the same; `act({parent,child,try,rules})` -> rows after a referential action, or the refusal.

## Figures, `DB.<name>(host,opts)`
All take `caption` and `lit:[keys]`. A practice item uses `fig:{sys:'db-kit',kind:'...',...}`.
- `er {er, read:true|'Flight'}`: with `read`, choosing a box says what one of it has on the other side.
- `tables {tables|er, actions}`; `sql {text|er|tables, hit}`: `hit` holds strings or line numbers, `__A__` in the text is a blank.
- `rows {tables:[{name,cols,pk,rows,hit,bad,off,cut,fresh,right,old,title}], say, flow, vary:[{label,tables,say}]}`: `hit`, `bad` are `[row,col]`; `off`, `cut`, `fresh` are rows; `right` numeric columns. The value `'NULL'` is drawn quietly.
- `bridge {er, edit:['ArrivesAt.am','ArrivesAt.br'], show:['tables','sql'], actions, vary:[{label,er,say}], why:{'ArrivesAt.br=optional':'...'}, say, level}`: marks named in `edit` are pressed on the drawing. `am/bm` maximum, `ar/br` minimum. `why` replaces a generated sentence. `level:true` puts the two tables level, which is shorter.
- `steps {frames:[{er|tables|rows|sql, t}]}`: opens on the last frame. Left and right arrow keys work on the buttons.
- `keytest {name,cols,pk,rows,keep}`: pressing a column head covers it, and rows that then look the same are marked.
- `actions {parent:{name,cols,pk,rows},child:{...,fk},rules:{pkUpdate,pkDelete},tries:[{label,op,...}]}`: one button for each try, with the result or the refusal. Examples: `ch6_cascade` in `courses/db321/ch6/widgets.js`.
- `stack(host,[{kind,...},...])`: several figures in one panel, side by side when two fit.

Never name an option `src`: the public build strips it.

## Link keys for `<span class="lk" data-ln="KEY">`
`e:Flight`, `at:Flight.FlightNumber`, `r:ArrivesAt`, `m:ArrivesAt.a` (marks beside a), `m:ArrivesAt.am` (one mark), `t:Flight`, `c:Flight.ArrivalAirportCode`, `fk:Flight.ArrivalAirportCode`, `r:Flight.0` (data row).
Mark and try buttons carry no `aria-pressed`, because `systems/reading` presses such buttons when it looks for a linked part; only the `vary` tabs have it.

## Checks
```
node systems/db-kit/_verify/test.js [x]                 rules, 16 mark combinations, sentences (x prints them)
python -P tools/build.py db321 --only ch6 --out _build/db321/kit-test.html
python -P systems/db-kit/_verify/shots.py _build/db321/kit-test.html OUT 390 844 dark [slide ids | q | q:ID]
python -P systems/db-kit/_verify/ui.py _build/db321/kit-test.html OUT 390 844 dark
```
`shots.py` reports parts off screen, text under 13 px, targets under 44 px, broken words, scrolling tables and link keys that match nothing. `ui.py` presses the controls. `_verify/demo.html` shows every figure without a build.

`DB.kit` holds the table, fitting and tab helpers for other systems of this course; `systems/db-nf` uses it, so rerun its checks after changing them.
