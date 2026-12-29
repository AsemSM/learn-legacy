# db-store: blocks, table structures, indexes and query cost (chapter 8)

`var ST=K.use('db-store')`. `engine.js` is pure and computes every number; the `fig-*.js` files draw with `db-kit`, which must be listed before it in course.json. A figure and an engine rule may share a name: the figure is `ST.tree`, the rule is `ST.calc.tree`, the data is `ST.DATA`. A block is always drawn as one outlined box, so the reader counts boxes to count reads.

**Every figure works with no options**: it then draws the book's own example with the book's values. Pass options only to change something. In a slide: `ST.heap(host,{caption:'...'})`. In Practice: `fig:{sys:'db-store',kind:'heap',ask:true,...}` or `ST.figure(host,{kind:'heap',...})`.

**`ask:true` is for questions.** It keeps only what is given (data, blocks, pointers) and removes every count, sentence, highlight and control. The notes below say what else `ask` hides. Without `ask` a figure shows its result, except `heap`, `sorted`, `split` and `grow`, which open before the change because the slide tells the student to make it. The mouse alone changes nothing.

Shared options: `caption`, `ask`, `open` (which tab or step is shown first). A table is `{name, cols, rows, cap}` with `cap` = rows that fit in one block. `find` is one value, `finds:['LAX','HKG']` gives a button for each.

## Storage (ch8a)
| kind | shows | options (default = book example) |
|---|---|---|
| `wait` | the access times stretched so that memory takes 1 second, on a day that starts at 8:00 | none |
| `media` | access times of memory, flash and disk on one scale where each mark is ten times slower | none |
| `units` | one block cut into flash pages and disk sectors, to scale | `block:8192, page:2048, sector:512, need:2` (pages the query needs) |
| `block` | a block filled with rows to scale, with the bytes left over. Tabs: 30 byte rows (136 rows, 16 unused), 1.5 KB rows (2 rows, 1,024 unused), link instead of the text (113 rows, 28 unused). | `link:true` (text against link), `slide:true` (slider for the row size), `blockBytes:4096, cases:[{label,row,show,away}]` |
| `layout` | the same table stored by row and by column, and the blocks each query reads: 8,065 against 1,954 and 3,176 | `cols:[{name,bytes}], count:1000000, blockBytes, queries:[{label,cols,one}]` (`one:true` = one row). Own `cols` without `sample` are drawn as bars |
| `heap` | heap table with its free space list. Press a row to delete it, press Insert to fill the first space | `table, holes:[]` (deleted in this order; with `ask` 552 and 1107), `inserts:[rows]`, `names:true` (letters A, B on spaces), `list:false` hides the pointers |
| `sorted` | inserting into a sorted table: rows that move, against two links that change | `table, by, insert:row` |
| `split` | a full block splits and the new value goes in | `values, insert, cap, noun:'index block', show:{id:text}` (draws rows), `inserted:true` |
| `hash` | the key divided by the number of buckets, the remainder, and chains of blocks. Press a row or Insert | `table, key, buckets:[10,5], add:[rows], find` |
| `cluster` | two tables and the same rows interleaved in blocks, with the blocks read by three queries | `left, right, key, cap` |
| `compare` | the same rows as heap, sorted, hash and cluster, with the blocks each touches for one of five jobs | none |

## Indexes (ch8a and ch8b)
| kind | shows | options |
|---|---|---|
| `index` | index beside table blocks with pointers; choosing a value lights the entry, the pointer and the blocks read, and counts them | `table, on:'Airport', density:'dense'` or `'sparse'` (sorts the table), `views:['dense','sparse']`, `per` (entries in an index block), `finds, find, group:true` (one entry with several pointers), `letters:true` (a, b, c beside entries), `links:false`, `unique` |
| `names` | one table with an index on each column; press a column name to sort by it: primary or secondary, sparse or dense | `cols, rows, cap` |
| `plan` | three queries: table scan, scan that ends early, index scan | `table, on, queries:[{label,col,v,index,say}]` |
| `binary` | binary search over 9 index blocks: first, middle, last for each read | `blocks:[[...entries]], find` |
| `halve` | 25,000 blocks halved until one is left, 15 reads | `n:25000` |
| `tree` | multi-level index, top level on the left, table on the right. Choosing a value lights the path and counts the reads | `keys, per` (rows in a table block), `cap` (entries in an index block), `dense:true, finds, find, type:'b+'` or `'b'`, `views:['b+','b'], unique, memory:true` (upper levels in main memory). A find such as `'THR or VAA'` walks twice |
| `grow` | an insert into a B+ tree, one step for each block that fills or splits | `keys, per, cap, insert:'FSK', dense` |
| `balanced` | a new block hung below the full one against a new level on top | `keys, per, cap, insert, other` |
| `levels` | blocks on each level, worked from rows and fan-out, dense beside sparse | `rows:1e7, rowBytes:100, entry:10, blockBytes:4000, tryRows:[1e6,1e7,1e9]` or `fanout, perTable` |
| `cost` | most blocks read by table scan, index scan, binary search and multi-level search | `rows, rowBytes, entry, blockBytes, show:['table','index','binary','multi'], row:false` (index blocks only), `rate:1e8` (adds seconds) |
| `scan` | slider for hit ratio, with table scan against index scan and the point where they cross | `rows, rowBytes, entry, blockBytes, hits` (rows matched at the start), `index:'tree'` or `'single'` |
| `bitmap` | bitmap index: one row of bits for each value, combined with AND or OR. The book's chapter 8 does not cover it, so the example is ours | `table, on:['Airline','Airport'], pick:[value,value], op:'AND'` |

## Physical design (ch8b)
| kind | shows | options |
|---|---|---|
| `physical` | the same query with and without an index | as `plan` |
| `explain` | an EXPLAIN result; press a cell to read it in words, and a verdict for each table | `example:'book'`, `'type'`, `'tuning'` or `'lab'`, `cell:[0,'key']`, or own `sql, rows:[{select_type,table,type,possible_keys,key,ref,rows,filtered}]`, `views:[{label,sql,rows}]` (before and after an index) |
| `showindex` | the same reader for SHOW INDEX | `example:'create'`, `rows:[{Table,Non_unique,Key_name,Seq_in_index,Column_name,Cardinality,Null,Index_type}]` |

With `ask`: `block` hides the row count and unused bytes; `layout` keeps the columns and widths only; `heap` hides the list (add `list:true` to keep it); `hash` shows the rows and empty buckets; `split` and `grow` show the state before the insert; `binary`, `tree`, `index` show the blocks with no path; `scan`, `cost`, `levels` show only the given sizes; `explain` shows the table without the reading.

## Engine (use these for answers)
- `fit(block,row)` -> `{rows,unused}`; `blocks(count,rowBytes,blockBytes)` (whole rows only, 4,096 byte blocks in 8.1); `flat(count,rowBytes,blockBytes)` (bytes divided by block size, the 8.3 and 8.4 arithmetic with 4,000).
- `layout(o)` -> `{row,cols:[{name,per,blocks}],queries:[{label,byRow,byCol}]}`
- `heap(table,ops)` with ops `{del:'552'}` or `{add:row}` -> `{slots,list}`; `hash(rows,n,cap,at)` -> `{chains}`; `mod(key,n)` -> `{q,r}`; `halves(n)` -> list of sizes; `binary(blocks,v)` -> steps `{first,mid,last,move}`
- `tree({keys,per,cap,dense})`, `search(tree,value)` -> `{levels:[[block numbers]],table:[...],found,count}` (`levels[0]` is the top), `insert(tree,value)` -> stages `{tree,say,step}`
- `levels(entries,fanout)` -> block counts, bottom first; `cost(o)` -> `{table,index,binary,multi,...}`; `scan(o,hits)` -> `{table,index,better,cross}`; `explain(row)` -> `{how,reads,keeps}`

A search on a column that is not unique also reads the block before an equal entry, because rows with that value may start there. `unique:true` turns this off.

## Link keys for `<span class="lk" data-ln="KEY">`
`free` (free space), `fp` (free pointer), `r:552` (table row by its first column), `k:LAX` (index entry), `b:1` (table block 1), `ix:0` (index block 0), `lv:1` (level 1 = top), `bk:9` (hash bucket), `m:table`, `m:index`, `m:binary`, `m:multi` (bars), `c:type` (column of an EXPLAIN result), `unused` (unused bytes).

Never name an option `src`: the public build strips it.

## Checks
`node systems/db-store/_verify/test.js` and `python -P systems/db-store/_verify/ui.py ch8a|ch8b html [width height look]`.
