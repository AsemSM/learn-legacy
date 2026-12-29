/* ICS 321 Chapter 8B: practice questions (docs/BRIEF-NEW-CHAPTER.md section 5.6).
   The six sections, in book order, so the slides can match:
     1 Levels of an index       (8.4: dense or sparse bottom, sparse levels above, fan-out, number of levels)
     2 Blocks a query reads     (8.4: tree search beside table scan, index scan and binary search)
     3 Splits and balance       (8.4: inserts, deletes and updates, new levels at the top)
     4 B-tree and B+tree        (8.4)
     5 Physical design and INDEX statements (8.5: storage engines, CREATE, DROP and SHOW INDEX)
     6 EXPLAIN and tuning       (8.5 and lab 8.6)
   Part A: the printed activities, ids B8-4-*, B8-5-*, B8-6-*. Part B: extra questions, ids X8B-*. The book prints no answers: the keys
   were worked out here and checked by _verify/check.js. Block sizes follow sections 8.3 and 8.4, where 1 kilobyte counts as 1,000 bytes. */
var QB_INFO={title:'Book questions',chapter:'Chapter 8B',skipped:'Left out: levels 2 to 6 of challenge activity 8.4.1, which the printed book does not show.'};

/* an EXPLAIN result, drawn by db-store without its explanations: 'select_type|table|type|possible_keys|key|ref|rows|filtered' */
function ch8bq_ex(rows){var c='select_type table type possible_keys key ref rows filtered'.split(' ');return {sys:'db-store',kind:'explain',ask:true,rows:rows.map(function(r){var o={};r.split('|').forEach(function(v,i){o[c[i]]=v});return o})}}
function ch8bq_sql(s){return '<pre class="code" data-lang="plain">'+s+'</pre>'}
/* index trees as data: top, bottom blocks, table blocks (first number of a table block = its index entry) */
var TB8B={
 flight:{top:['ABQ','MAA','SJC'],bottom:[['ABQ','DTW'],['MAA','ONT'],['SJC','VAA']],table:[['ABQ','ALF','BLR'],['DTW','HAV','JNB'],['MAA','MAD','NKG'],['ONT','PMO','QRO'],['SJC','SVQ','THR'],['VAA','WGA','(cut off)']]},
 plus:{top:[10,40,70],bottom:[[10,20,30],[40,50,60],[70,80,90]]},
 btree:{top:[40,70],bottom:[[10,20,30],[50,60],[80,90]]}
};
/* the tree of X8B-12 and X8B-13: 27 order numbers, 3 rows in a table block, 3 entries in an index block, sparse */
function ch8bq_orders(){return {sys:'db-store',kind:'tree',ask:true,unique:true,per:3,cap:3,keys:[105,118,126,140,155,172,180,183,231,260,268,281,300,322,347,365,371,402,410,433,466,480,495,512,530,548,560]}}
function ch8bq_b(a){return '['+a.join(', ')+']'}
function ch8bq_tree(t){var s='Top level:     '+ch8bq_b(t.top)+'\nBottom level:  '+t.bottom.map(ch8bq_b).join('  ');if(t.table)s+='\nTable blocks:  '+t.table.map(ch8bq_b).join('\n               ');return ch8bq_sql(s)}

/* ================= Part A: the printed activities ================= */
/* ---------- 8.4.2 Multi-level indexes, 8.4.3 Number of levels ---------- */
QB.push(
{id:'B8-4-2-1',sec:1,from:'book',label:'8.4.2 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 8.4.2, question 1',ansFrom:'ours',
 prompt:`<p>Multi-level indexes.</p>`,
 st:[{t:`The bottom level of a multi-level index is always sparse.`,a:false,why:`A secondary index needs a dense bottom level.`,miss:{why:`"Always sparse" is true for the levels above. The bottom is sparse only when the table is sorted on the indexed column.`,tag:'bottom-always-sparse'}}],
 why:`<p>The bottom level is an ordinary single-level index. If the table is sorted on another column, neighbouring values lie in different table blocks, so every row needs an entry of its own and the bottom is <b>dense</b>.</p>`,
 idea:`<p>Whether an index may skip rows depends on the order of the table. In a class list sorted by student number, an index on the number can jump from page to page, but an index on birthdays must mention every student.</p>`},
{id:'B8-4-2-2',sec:1,from:'book',label:'8.4.2 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 8.4.2, question 2',ansFrom:'ours',
 prompt:`<p>Multi-level indexes.</p>`,
 st:[{t:`Levels above the bottom of a multi-level index are always sparse.`,a:true,why:`The level below is sorted, so one entry per block is enough.`,miss:{why:`A dense index is dense at its bottom only. Its higher levels point to index blocks, and those are sorted.`,tag:'dense-everywhere'}}],
 why:`<p>Every index level is kept in sorted order. The level above it therefore needs only the first value of each block, and this holds for dense and sparse indexes alike.</p>`,
 idea:`<p>This is why a tree stays low. With 100 entries per block, a level of 5,000 blocks has 50 blocks above it, and those 50 have a single block above them.</p>`},
{id:'B8-4-2-3',sec:4,from:'book',label:'8.4.2 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 8.4.2, question 3',ansFrom:'ours',
 prompt:`<p>Multi-level indexes.</p>`,
 st:[{t:`Each column value appears at most once in a multi-level index.`,a:false,why:`The first value of a lower block is written again one level up.`,miss:{why:`This would describe a B-tree on a unique column. The index of this section repeats values in its higher levels.`,tag:'values-never-repeat'}}],
 why:`<p>In the airport example ATL stands in the top level and again in the bottom level, because the top entry is a copy that leads the way. A dense index can also hold one value for several rows.</p>`,
 idea:`<p>A copy in a higher level costs little. In an index with 25,000 bottom blocks, 25,000 values are written a second time, which is small beside 10 million entries.</p>`},
{id:'B8-4-2-4',sec:1,from:'book',label:'8.4.2 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 8.4.2, question 4',ansFrom:'ours',
 prompt:`<p>Multi-level indexes.</p>`,
 st:[{t:`In a sparse multi-level index, each table block pointer appears exactly once.`,a:true,why:`The bottom has one entry per table block, and higher levels point to index blocks.`,miss:{why:`You may be thinking of the values. They are repeated higher up, but there they come with pointers to index blocks.`,tag:'value-vs-pointer'}}],
 why:`<p>Sparse means one entry for each table block, so the bottom level holds each table pointer once. The repeated value above it carries another kind of pointer, one that leads to an index block.</p>`,
 idea:`<p>Ask separately what happens to the values and to the pointers. In a dense index the same table block is pointed at many times, once for each of its rows.</p>`},
{id:'B8-4-3-1',sec:1,from:'book',label:'8.4.3 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.4.3, question 1',ansFrom:'ours',
 prompt:`<p>Assume a table has 1,000,000 rows. Index entries are 26 bytes, and index blocks are 8 kilobytes. Use a calculator to compute logs.</p><p>What is the fan-out for a multi-level index?</p>`,
 o:['Approximately 200','Approximately 300','Approximately 400'],a:1,
 miss:{0:{why:`200 entries of 26 bytes fill only 5,200 bytes, so a third of the block would stay empty.`,tag:'fanout-division'},2:{why:`400 is the fan-out of the section's example, with 10-byte entries in 4,000-byte blocks. Here 400 entries would need 10,400 bytes.`,tag:'example-number-reused'}},
 why:`<p>Fan-out is the number of index entries in one index block. With 8,000-byte blocks, 8,000 / 26 is about 307. The number of rows plays no part.</p>`,
 idea:`<p>Only two sizes matter, the index block and the index entry. For 4,000-byte blocks and 50-byte entries the fan-out is 80, whether the table has a thousand rows or a billion.</p>`},
{id:'B8-4-3-2',sec:1,from:'book',label:'8.4.3 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.4.3, question 2',ansFrom:'ours',
 prompt:`<p>Assume a table has 1,000,000 rows. Index entries are 26 bytes, and index blocks are 8 kilobytes. Use a calculator to compute logs.</p><p>How many levels does a dense multi-level index have?</p>`,
 o:['2','3','4'],a:1,
 miss:{0:{why:`Two levels reach at most 300 × 300 = 90,000 entries. The logarithm is 2.4, and it must be rounded up.`,tag:'log-rounded-down'},2:{why:`Three levels already reach 27 million entries. A fourth would be needed only beyond that.`,tag:'table-counted-as-level'}},
 why:`<p>A dense index has 1,000,000 bottom entries. With 300 per block (8,000-byte blocks) they need about 3,334 blocks, then 12 blocks, then 1. The formula agrees: log<sub>300</sub> 1,000,000 is about 2.4, so <b>3</b>.</p>`,
 idea:`<p>You can always divide instead of using a logarithm. With 100 entries per block, 30,000 entries need 300 blocks, then 3, then 1, which makes three levels.</p>`},
{id:'B8-4-3-3',sec:1,from:'book',label:'8.4.3 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.4.3, question 3',ansFrom:'ours',
 prompt:`<p>Assume a table has 1,000,000 rows. Index entries are 26 bytes, and index blocks are 8 kilobytes. Use a calculator to compute logs.</p><p>If table blocks are 2 kilobytes and rows are 100 bytes, how many levels does a sparse multi-level index have?</p>`,
 o:['2','3','4'],a:0,
 miss:{1:{why:`This is the dense index, with one entry per row. A sparse one starts from table blocks.`,tag:'rows-used-for-sparse'},2:{why:`Four levels are not needed for either index here. Perhaps the 2-kilobyte table block was used for the index as well.`,tag:'wrong-block-size'}},
 why:`<p>A 2,000-byte table block holds 20 rows, so the table has 50,000 blocks and the index as many entries. With 8,000-byte index blocks and 300 entries in each, that is 167 blocks and then 1. So there are <b>2</b> levels.</p>`,
 idea:`<p>Table blocks and index blocks may differ in size, and each has its own job. The table block tells how many entries are needed, and the index block tells how many fit together. With 500 table blocks and 100 entries per block you get 5 blocks and one above.</p>`},

/* ---------- 8.4.5 Query processing ---------- */
(function(){var S=['Table scan','Single-level index binary search','Single-level index scan','Multi-level dense index search','Multi-level sparse index search'],
 W=['A table scan does not touch an index. It reads the blocks of the table one after another.','A binary search halves the remaining index at each step, so its logarithm has base 2.','An index scan reads the index from start to end, so its cost is the full number of index blocks.','A dense tree has one bottom entry per row, so its formula contains the plain number of rows.','A sparse tree has one bottom entry per table block, so the rows are first divided by the rows per block.'],
 G=['table-scan-cost','binary-search-cost','index-scan-cost','dense-tree-cost','sparse-tree-cost'];
 function p(label,a){var m={};S.forEach(function(_,i){if(i!==a)m[i]={why:W[i],tag:G[i]}});return {label:label,sel:S,a:a,miss:m}}
 return {id:'B8-4-5-1',sec:2,from:'book',label:'8.4.5',kind:'fill',form:'Original: match',src:'Book activity 8.4.5',ansFrom:'ours',
 prompt:`<p>Match the search type to the maximum number of blocks read.</p>`,
 parts:[p('Number of rows / rows per table block',0),p('Number of index blocks plus referenced table blocks.',2),p('log base 2 (number of index blocks) plus referenced table blocks.',1),p('log base fan-out (number of rows), rounded up, plus referenced table blocks.',3),p('log base fan-out (number of rows / rows per table block), rounded up, plus referenced table blocks.',4)],
 why:`<p>Rows divided by rows per block is the size of the table, which a <b>table scan</b> reads. All index blocks belong to the <b>index scan</b>, and base 2 to the <b>binary search</b>. Base fan-out means a tree: with all rows it is <b>dense</b>, with table blocks it is <b>sparse</b>.</p>`,
 idea:`<p>The base of the logarithm tells how many ways the search splits at each block. Halving 1,000 blocks takes 10 steps, while a tree with fan-out 100 reaches a million entries in 3.</p>`}})(),

/* ---------- 8.4.7 Balanced indexes ---------- */
{id:'B8-4-7-1',sec:3,from:'book',label:'8.4.7 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 8.4.7, question 1',ansFrom:'ours',
 prompt:`<p>A table has a multi-level index with no free space in any index blocks.</p>`,
 st:[{t:`If the index is sparse, an insert to the table always generates a new index level.`,a:false,why:`Only an insert that splits a table block adds an index entry.`,miss:{why:`The index blocks are full, but a sparse index changes only when a new table block appears. The table block may still have room.`,tag:'sparse-insert-always'}}],
 why:`<p>A sparse index has one entry per table block. If the row fits into its table block, no block is added, so the full index is not touched at all.</p>`,
 idea:`<p>First ask whether the index receives an entry, and only then whether there is room for it. With 40 rows per table block, most inserts into a sorted table leave its sparse index as it was.</p>`},
{id:'B8-4-7-2',sec:3,from:'book',label:'8.4.7 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 8.4.7, question 2',ansFrom:'ours',
 prompt:`<p>A table has a multi-level index with no free space in any index blocks.</p>`,
 st:[{t:`If the index is dense, an insert to the table always generates a new index level.`,a:true,why:`Every row needs an entry, and every block on the way up is full.`,miss:{why:`Look at the condition again: no index block has free space. So the split cannot stop on its way to the top.`,tag:'split-stops-early'}}],
 why:`<p>The new row needs a bottom entry, and that block is full, so it splits. The split sends an entry to the next level, which is full too. This goes on until the top block splits and a new level stands above it.</p>`,
 idea:`<p>One free place anywhere on the path would stop the chain. If only the top block had room, the lower blocks would split and the number of levels would stay the same.</p>`},
{id:'B8-4-7-3',sec:3,from:'book',label:'8.4.7 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 8.4.7, question 3',ansFrom:'ours',
 prompt:`<p>A table has a multi-level index with no free space in any index blocks.</p>`,
 st:[{t:`If the index is dense, an update to the indexed column always generates a new index level.`,a:false,why:`The old entry is deleted first, and the new one may fit into that place.`,miss:{why:`An update also inserts an entry, but only after a delete. That delete frees one place, and it may be the right one.`,tag:'update-is-only-insert'}}],
 why:`<p>An update behaves like a delete followed by an insert. If the new value belongs in the same index block as the old one, it takes the free place and nothing splits. A new level can appear when the value moves to another block, but not always.</p>`,
 note:`This key counts a deleted entry as free space. Section 8.3 says that entries are often only marked as deleted. A reader who thinks the place stays occupied would say True.`,
 idea:`<p>The word "always" asks you to look for one quiet case. Changing a price from 41 to 42 usually stays inside one index block, while changing it from 41 to 9,000 does not.</p>`},

/* ---------- 8.4.9 B-tree and B+tree ---------- */
{id:'B8-4-9-1',sec:4,from:'book',label:'8.4.9 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.4.9, question 1',ansFrom:'ours',
 prompt:`<p>Which type of index can have table block pointers at any level?</p>`,
 o:['B-tree','B+tree','Both B-tree and B+tree'],a:0,
 miss:{1:{why:`A B+tree keeps all table pointers in the bottom level. Its higher levels point to index blocks only.`,tag:'bplus-pointer-place'},2:{why:`Both have table pointers in the bottom level. Only one of them also has some above it.`,tag:'bplus-pointer-place'}},
 why:`<p>In a B-tree a value in a higher level is not written again below, so its table pointer must stand beside it, wherever it is. A B+tree repeats the value at the bottom and keeps the pointer there.</p>`,
 idea:`<p>Follow one value that stands in the top block. If its pointer leads into the table, you are looking at a B-tree. If it leads to another index block, it is a B+tree.</p>`},
{id:'B8-4-9-2',sec:4,from:'book',label:'8.4.9 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.4.9, question 2',ansFrom:'ours',
 prompt:`<p>In informal use, the term 'B-tree' commonly means:</p>`,
 o:['B-tree index','B+tree index','Either a B-tree or a B+tree index'],a:1,
 miss:{0:{why:`This is the exact meaning of the word. In daily use people say it about the structure that databases really build.`,tag:'btree-word'},2:{why:`The word is loose, but real multi-level indexes are nearly all B+trees, so that is what is meant.`,tag:'btree-word'}},
 why:`<p>Most multi-level indexes are built as B+trees, and people still call them B-trees. MySQL does the same when it prints BTREE for an index that is a B+tree.</p>`,
 note:`The book says that the term "often refers to a B+tree structure". The word "often" leaves some room for the third option.`,
 idea:`<p>When the difference matters, look at where the table pointers are and not at the name. A manual that says "B-tree index" and shows all pointers in the lowest level describes a B+tree.</p>`},
{id:'B8-4-9-3',sec:4,from:'book',label:'8.4.9 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.4.9, question 3',ansFrom:'ours',
 prompt:`<p>Which index structure enables an index scan using the bottom level only?</p>`,
 o:['B-tree','B+tree','Both B-tree and B+tree'],a:1,
 miss:{0:{why:`Here some values stand only in higher levels, so a scan of the bottom would miss them.`,tag:'btree-bottom-complete'},2:{why:`Both have a sorted bottom level, but in only one of them is that level complete.`,tag:'btree-bottom-complete'}},
 why:`<p>All indexed values of a B+tree stand in its bottom level, together with the table pointers. The bottom alone is therefore a full single-level index, and it can be scanned from start to end.</p>`,
 idea:`<p>A scan is only useful if nothing is missing. If the values 40 and 70 have moved up in a B-tree, reading its bottom gives 10, 20, 30, 50, 60, 80, 90, and two values are lost.</p>`},

/* ---------- Challenge 8.4.1, level 1 ---------- */
{id:'B8-4-C1',sec:2,from:'book',label:'C 8.4.1',kind:'multi',form:'Original: tick the boxes',src:'Book challenge activity 8.4.1, level 1',ansFrom:'ours',
 prompt:`<p>The table is sorted on Airport. The index on Airport is sparse. Each bracket below is one block, and the table blocks show only their Airport values.</p>${ch8bq_tree(TB8B.flight)}<p>Check any blocks read by the following query:</p>${ch8bq_sql(`SELECT Flight, Airport
FROM FlightTable
WHERE Airport = 'THR' OR Airport = 'VAA';`)}`,
 o:['Top level: ABQ, MAA, SJC','Bottom level: ABQ, DTW','Bottom level: MAA, ONT','Bottom level: SJC, VAA','Table block ABQ','Table block DTW','Table block MAA','Table block ONT','Table block SJC','Table block VAA'],a:[0,3,8,9],
 miss:{0:{why:`Every search in the index starts in its top block.`,tag:'top-forgotten'},1:{why:`This block covers the codes from ABQ up to MAA. Both THR and VAA come later.`,tag:'wrong-branch'},2:{why:`Its codes end where SJC begins, and THR comes after SJC.`,tag:'wrong-branch'},3:{why:`THR and VAA both come after SJC, the last entry of the top block, so this bottom block is needed.`,tag:'wrong-branch'},4:{why:`No entry that the search follows leads here.`,tag:'extra-table-block'},5:{why:`DTW, HAV and JNB all come before THR.`,tag:'extra-table-block'},6:{why:`MAA, MAD and NKG all come before THR.`,tag:'extra-table-block'},7:{why:`This block ends before SJC, so THR cannot be in it.`,tag:'extra-table-block'},8:{why:`THR is not in the index, but it lies between SJC and VAA, so it can only be in the block that starts with SJC.`,tag:'missing-from-sparse'},9:{why:`VAA has an entry of its own, and that entry points to this block.`,tag:'extra-table-block'}},
 why:`<p>In the top block both codes come after SJC, so one bottom block is enough. There THR lies between SJC and VAA and leads to the table block SJC, while VAA leads to its own block. Four blocks are read.</p>`,
 note:`The last row of the last table block is cut off in print. It does not matter for the answer.`,
 idea:`<p>In a sparse index, take the last entry that is not greater than the value. With the entries 10, 50 and 90, the value 75 is looked for in the block of 50, although 75 is written nowhere in the index.</p>`}
);

/* ---------- 8.5.2 Logical and physical design ---------- */
(function(){var o=['Logical design','Physical design'],P='<p>Indicate whether each task is a logical or physical design activity.</p>';
function q(n,t,a,miss,why,idea){var m={};m[1-a]=miss;return {id:'B8-5-2-'+n,sec:5,from:'book',label:'8.5.2 ('+n+')',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.5.2, question '+n,ansFrom:'ours',prompt:P+'<p>'+t+'</p>',o:o,a:a,miss:m,why:why,idea:idea}}
QB.push(
q(1,'Select a storage engine for MySQL.',1,{why:`Logical design ends with tables, columns and keys. It says nothing about the program that stores them.`,tag:'logical-physical'},
 `<p>The storage engine decides which table structures and index types are available. It works on blocks, so choosing it changes speed and storage, not the meaning of the data.</p>`,
 `<p>Test a task by asking whether a user could notice it in the result of a query. Moving a table from one engine to another returns the same rows, perhaps faster.</p>`),
q(2,'Specify a column is UNIQUE.',0,{why:`A database may use an index to check it, but the rule itself is about the data: no value may appear twice.`,tag:'unique-is-an-index'},
 `<p>UNIQUE is a rule about which data is allowed, and it belongs to columns and keys. An insert that was accepted before may now be refused, which physical design never causes.</p>`,
 `<p>Rules about the data are logical, even if the database checks them with the help of an index. "Each email address belongs to one member" would be true on paper as well.</p>`),
q(3,'Specify an index is CLUSTERED.',1,{why:`An index is not part of the tables, columns and keys that logical design describes.`,tag:'logical-physical'},
 `<p>A clustered index is an index on the sort column, so this task decides how the rows lie on the storage media. All indexes and table structures belong to physical design.</p>`,
 `<p>The word "index" is already enough to decide. Whether it is clustered, dense, sparse or on three columns, it changes how rows are found and not which rows exist.</p>`),
q(4,'Determine foreign keys.',0,{why:`InnoDB does create an index on every foreign key, and that index is physical. Finding out which column refers to which table is not.`,tag:'fk-is-an-index'},
 `<p>A foreign key says that a value must exist in another table, which is a fact about the data. The index that MySQL adds to it by itself comes later and only makes it quicker.</p>`,
 `<p>One decision can lead to work on both sides. "Each loan belongs to a member" is logical, and the index on Loan.MemberID that follows from it is physical.</p>`))})();

/* ---------- 8.5.4 INDEX statements, 8.5.6 EXPLAIN ---------- */
var ch8bq_ix=`<p>Indexes are created on the Flight table as follows:</p>${ch8bq_sql(`CREATE INDEX FirstIndex
ON Flight (FlightNumber, AirlineName);

CREATE INDEX SecondIndex
ON Flight (DepartureAirportCode);`)}<p>The questions below refer to the result table of the following statement:</p>${ch8bq_sql('SHOW INDEX FROM Flight;')}`,
 ch8bq_cuba=`<p>The Flight table has 90 rows and primary key FlightNumber. No CREATE INDEX statements are executed on Flight. The questions below refer to the result table of the following statement:</p>${ch8bq_sql(`EXPLAIN
  SELECT FlightNumber
  FROM Flight
  WHERE AirportCode IN
    (SELECT AirportCode
     FROM Airport
     WHERE Country = "Cuba");`)}`;
QB.push(
{id:'B8-5-4-1',sec:5,from:'book',label:'8.5.4 (1)',kind:'type',form:'Original: short answer',src:'Book activity 8.5.4, question 1',ansFrom:'ours',
 prompt:ch8bq_ix+`<p>How many result table rows have 'FirstIndex' in the Key_name column?</p>`,answers:['2','two'],placeholder:'a number',
 hints:[{match:'^1$',msg:'SHOW INDEX prints one row for each column of an index, not one row for the whole index.'},{match:'^(3|4)$',msg:'Count only the rows named FirstIndex, not SecondIndex or the primary key.'}],
 why:`<p>SHOW INDEX gives one row for each column of each index. FirstIndex is built on FlightNumber and AirlineName, so its name stands in <b>2</b> rows.</p>`,
 idea:`<p>Count columns and not indexes. A table with one index on three columns and two indexes on one column each shows five rows, if there is nothing else.</p>`},
{id:'B8-5-4-2',sec:5,from:'book',label:'8.5.4 (2)',kind:'type',form:'Original: short answer',src:'Book activity 8.5.4, question 2',ansFrom:'ours',
 prompt:ch8bq_ix+`<p>FlightNumber is the primary key of Flight. Flight has 90 rows. In the row with Column_name = "FlightNumber", what is the value of Cardinality?</p>`,answers:['90','ninety'],placeholder:'a number',
 hints:[{match:'^[012]$',msg:'Cardinality is not a yes or no mark and not a position. It counts different values in the column.'}],
 why:`<p>Cardinality is the number of distinct values in the indexed column. A primary key never repeats, so the 90 rows have <b>90</b> different flight numbers.</p>`,
 idea:`<p>For a unique column without NULL the cardinality equals the number of rows. For the column that says which of 7 days a flight leaves, it would be at most 7, even with a million flights.</p>`},
{id:'B8-5-4-3',sec:5,from:'book',label:'8.5.4 (3)',kind:'type',form:'Original: short answer',src:'Book activity 8.5.4, question 3',ansFrom:'ours',
 prompt:ch8bq_ix+`<p>In the row with Column_name = "AirlineName", what is the value of Seq_in_index?</p>`,answers:['2','two'],placeholder:'a number',
 hints:[{match:'^1$',msg:'1 belongs to the first column of the index, which is FlightNumber.'},{match:'^0$',msg:'The counting starts at 1.'}],
 why:`<p>Seq_in_index is the place of the column inside its index. In (FlightNumber, AirlineName) the airline comes second, so the value is <b>2</b>.</p>`,
 idea:`<p>The order comes from the CREATE INDEX statement and not from the table. An index on (CityName, StreetName) gives CityName the number 1, even if the street stands first in the table.</p>`},
{id:'B8-5-6-1',sec:6,from:'book',label:'8.5.6 (1)',kind:'type',form:'Original: short answer',src:'Book activity 8.5.6, question 1',ansFrom:'ours',
 prompt:ch8bq_cuba+`<p>In the row with table = "Airport", what is the value of select_type?</p>`,answers:['SUBQUERY'],placeholder:'one word',
 hints:[{match:'^primary$',msg:'PRIMARY marks the outer SELECT. Airport is read by the inner one.'},{match:'^simple$',msg:'SIMPLE is for a statement without a nested query or a union.'}],
 why:`<p>Airport is read by the SELECT inside the parentheses, and an inner SELECT has the type <b>SUBQUERY</b>. The row of Flight shows PRIMARY, because Flight belongs to the outer SELECT.</p>`,
 note:`The key follows the chapter's table of query types. A real MySQL may rewrite such a query as a join before it runs it, and then prints SIMPLE.`,
 idea:`<p>The word PRIMARY has two meanings in these tables. Under select_type it is the outer query, and under key it is the index on the primary key.</p>`},
{id:'B8-5-6-2',sec:6,from:'book',label:'8.5.6 (2)',kind:'type',form:'Original: fill in the blank',src:'Book activity 8.5.6, question 2',ansFrom:'ours',
 prompt:ch8bq_cuba+`<p>In the row with table = "Flight", the _____ column contains NULL because no indexes exist that might be used to process the query.</p>`,answers:['possible_keys','possible keys','possible_key'],placeholder:'a column name',
 hints:[{match:'^key$',msg:'key is NULL here as well, but it only says that no index was chosen. Which column lists the indexes that might be used?'},{match:'^ref$',msg:'ref says what the chosen index is compared with.'}],
 why:`<p>The column <b>possible_keys</b> lists every index that might help. The WHERE clause uses AirportCode, and Flight has an index on FlightNumber only, so the list is empty and NULL is shown.</p>`,
 note:`The column key is NULL too, but for a different reason: no index was selected. The words "exist that might be used" point to possible_keys.`,
 idea:`<p>Compare the two columns. If possible_keys lists an index and key is NULL, the database had a choice and refused it. If both are NULL, there was nothing to choose.</p>`},
{id:'B8-5-6-3',sec:6,from:'book',label:'8.5.6 (3)',kind:'type',form:'Original: short answer',src:'Book activity 8.5.6, question 3',ansFrom:'ours',
 prompt:ch8bq_cuba+`<p>Assume the Airport table contains an AirportCode for Cuba. In the row with table = "Flight", what is the value of rows?</p>`,answers:['90','ninety'],placeholder:'a number',
 hints:[{match:'^1$',msg:'rows counts what is read from the table, not what is found. Can the database find the Cuban flights without reading the others?'}],
 why:`<p>No index on AirportCode exists, so the database reads the whole Flight table. The column rows estimates the rows that are <b>read</b>, which is all <b>90</b>, however few of them go to Cuba.</p>`,
 idea:`<p>Rows read and rows returned are two numbers. Looking for one name in an unsorted list of 500 names means reading up to 500 lines to return one.</p>`},

/* ---------- 8.5.8 Physical design process ---------- */
{id:'B8-5-8-1',sec:6,from:'book',label:'8.5.8 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.5.8, question 1',ansFrom:'ours',
 prompt:`<p>An index never appears in the key column of the EXPLAIN result table for any slow query. Should this index always be dropped?</p>`,
 o:['Yes','No'],a:1,miss:{0:{why:`You have looked at slow queries only. The index may be the reason why other queries are fast and never reach the log.`,tag:'only-slow-queries-seen'}},
 why:`<p>The slow query log contains only slow queries. A query that uses the index well is fast, so it is missing from the log, and dropping the index would make it slow.</p>`,
 idea:`<p>Be careful with evidence that was collected from one side only. If no patient in a hospital mentions a medicine, it may be useless, or it may keep its users out of the hospital.</p>`},
{id:'B8-5-8-2',sec:6,from:'book',label:'8.5.8 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.5.8, question 2',ansFrom:'ours',
 prompt:`<p>In the EXPLAIN result table for one slow query, the key column is NULL, the filtered column is 1%, and the rows column is 10 million. Should an index be created?</p>`,
 o:['Yes','No'],a:0,miss:{1:{why:`"No" fits a high value of filtered, where most rows are needed anyway. Here 99 of 100 rows are read for nothing.`,tag:'filtered-read-backwards'}},
 why:`<p>The query reads 10 million rows and keeps about 100,000 of them. No index is used, so a table scan does all this work. High rows with low filtered is the sign that an index should be considered.</p>`,
 idea:`<p>Look at rows and filtered together. A query that reads 20 rows and keeps 1% is not worth an index, because the whole table is read in a moment.</p>`},
{id:'B8-5-8-3',sec:6,from:'book',label:'8.5.8 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 8.5.8, question 3',ansFrom:'ours',
 prompt:`<p>Physical design process for MySQL.</p>`,
 st:[{t:`Additional indexes never slow performance of SELECT queries.`,a:true,why:`A SELECT may ignore an index that does not help it.`,miss:{why:`The cost of an extra index falls on inserts, updates and deletes, which must keep it up to date. A SELECT changes nothing.`,tag:'index-slows-select'}}],
 why:`<p>For each SELECT the database chooses between the indexes and a table scan. An extra index is only one more choice, and an unhelpful one is left alone. Statements that change rows are the ones that pay for it.</p>`,
 note:`This follows the chapter's model, where the database picks the better plan. In a real system a wrong estimate can make it pick a poor index, and a reader who thinks of that would say False.`,
 idea:`<p>Ask who reads the index and who must repair it. In a table that receives a thousand new rows per second and is searched once a day, five indexes are a burden.</p>`},
{id:'B8-5-8-4',sec:6,from:'book',label:'8.5.8 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 8.5.8, question 4',ansFrom:'ours',
 prompt:`<p>Physical design process for MySQL.</p>`,
 st:[{t:`In step 1 of physical design for MySQL with InnoDB, the database administrator determines table structures.`,a:false,why:`InnoDB settles the structure by itself, from the primary key.`,miss:{why:`In some other databases there is such a choice, for example a hash table in Oracle. InnoDB leaves none.`,tag:'innodb-structure-choice'}}],
 why:`<p>A table with a primary key is sorted, and a table without one is a heap. The first indexes, on primary and foreign keys, are created automatically too, so in InnoDB step 1 needs no decision about structures.</p>`,
 idea:`<p>What must be decided depends on the system. In Oracle an administrator can choose heap, sorted, hash or cluster for a table, while in InnoDB the primary key has already answered the question.</p>`},

/* ---------- Lab 8.6.1 ---------- */
(function(){var S=['key idx_title, rows 1','key NULL, rows 1','key NULL, rows 1000','key idx_rating, rows 1000'];
 function p(label,a,m){return {label:label,sel:S,a:a,miss:m}}
 var none={why:`Without an index the database cannot know where the row is, so it reads all 1000 rows even if one matches.`,tag:'rows-read-vs-found'};
 return {id:'B8-6-1-1',sec:6,from:'book',label:'Lab 8.6-1',kind:'fill',form:'Converted: match the results',src:'Book lab 8.6.1, steps 1 to 6',ansFrom:'book',
 orig:'Write and run six statements, using the Sakila film table: explain the title query, drop idx_title, explain the title query again, explain the rating query, create idx_rating, explain the rating query again.',
 prompt:`<p>The film table has 1000 rows. The lab runs these six steps in order. What do the columns key and rows show in each EXPLAIN result?</p>${ch8bq_sql(`1  EXPLAIN SELECT * FROM film WHERE title = 'ALONE TRIP';
2  drop the index idx_title
3  the same EXPLAIN as in step 1
4  EXPLAIN SELECT rating, count(*) FROM film GROUP BY rating;
5  create the index idx_rating on the rating column
6  the same EXPLAIN as in step 4`)}`,
 parts:[
  p('Step 1',0,{1:none,2:{why:`This is the result after the index has been dropped. In step 1 it still exists.`,tag:'step-order'},3:{why:`An index on rating cannot help to find a title, and it does not exist yet.`,tag:'wrong-index-column'}}),
  p('Step 3',2,{0:{why:`The index was dropped in step 2, so it cannot be used any more.`,tag:'step-order'},1:none,3:{why:`This index is created only in step 5, and it is on another column.`,tag:'step-order'}}),
  p('Step 4',2,{0:{why:`This index is gone, and it was on title, not on rating.`,tag:'wrong-index-column'},1:{why:`The query counts the films of every rating, so it needs every row.`,tag:'rows-read-vs-found'},3:{why:`This is what the same query shows two steps later, when the index on rating exists.`,tag:'step-order'}}),
  p('Step 6',3,{0:{why:`That index was on title and has been dropped.`,tag:'wrong-index-column'},1:{why:`There is an index on rating now, and the query still needs all films.`,tag:'rows-read-vs-found'},2:{why:`This was the result before step 5. The query now reads the rows through the new index.`,tag:'step-order'}})],
 why:`<p>With idx_title the title is found by reading <b>1</b> row, and without it all <b>1000</b> are read. The rating query counts every film, so it reads 1000 rows before and after. The new index still helps, because the rows now come in the order of their rating.</p>`,
 idea:`<p>An index can help in two ways: it can lead to a few rows, or it can deliver all rows in a useful order. Finding one member by email needs the first, counting members per city needs the second.</p>`}})(),
{id:'B8-6-1-2',sec:6,from:'book',label:'Lab 8.6-2',kind:'written',code:true,form:'Original: written, SQL code',src:'Book lab 8.6.1',ansFrom:'ours',
 prompt:`<p>Write and run six statements, using the Sakila film table. The statements must appear in the following order:</p><ul><li>Step 1. Explain the query <code>SELECT * FROM film WHERE title = 'ALONE TRIP';</code>.</li><li>Step 2. Drop the index idx_title on the film table.</li><li>Step 3. Explain the query of step 1 again.</li><li>Step 4. Explain the query <code>SELECT rating, count(*) FROM film GROUP BY rating;</code></li><li>Step 5. Create an index idx_rating on the rating column.</li><li>Step 6. Explain the query of step 4 again.</li></ul>`,
 model:`<pre class="code" data-lang="plain">EXPLAIN SELECT * FROM film WHERE title = 'ALONE TRIP';
DROP INDEX idx_title ON film;
EXPLAIN SELECT * FROM film WHERE title = 'ALONE TRIP';
EXPLAIN SELECT rating, count(*) FROM film GROUP BY rating;
CREATE INDEX idx_rating ON film (rating);
EXPLAIN SELECT rating, count(*) FROM film GROUP BY rating;</pre>`,
 points:['EXPLAIN stands directly before the complete SELECT','DROP INDEX names the index and then the table: DROP INDEX idx_title ON film','CREATE INDEX gives the name, then ON film, then the column in parentheses','the same two queries are explained again after the change','the six statements stand in the order of the steps'],
 why:`<p>EXPLAIN is written in front of a normal statement and changes nothing in it. Both index statements need the table name after ON, because an index belongs to a table. Only CREATE INDEX also needs the column.</p>`,
 idea:`<p>Measure, change one thing, and measure the same query again. If you change an index and the query together, you cannot tell which of the two made the difference.</p>`}
);

/* ================= Part B: extra questions on new small cases ================= */
function ch8bq_x(n,sec,o){return Object.assign({id:'X8B-'+n,sec:sec,from:'new',label:'X'+n,kind:'mcq',form:'Extra: multiple choice',src:'Written for this deck',ansFrom:'ours'},o)}
/* 1 Levels of an index */
QB.push(
ch8bq_x(1,1,{
 prompt:`<p>A table has 2,000,000 rows. A dense multi-level index has entries of 16 bytes in index blocks of 4,000 bytes, and the blocks are packed as full as possible. How many blocks does the <b>whole</b> index have?</p>`,
 o:['8,000','8,032','8,033','62,751'],a:2,
 miss:{0:{why:`This is the bottom level alone. The levels above it are blocks of the index too.`,tag:'bottom-only'},1:{why:`Here the two lower levels are counted, 8,000 and 32. The 32 blocks still need one block above them.`,tag:'top-forgotten'},3:{why:`This is 1 + 250 + 62,500, a tree in which every level is full. Such a tree would serve 15,625,000 rows.`,tag:'every-level-full'}},
 why:`<p>One block holds 4,000 / 16 = 250 entries. The bottom has 2,000,000 entries in 8,000 blocks. Above it stand 8,000 entries in 32 blocks, and above those 32 entries in 1 block. Together that is 8,033.</p>`,
 idea:`<p>Go upward from the rows, and at each step the blocks of one level become the entries of the next. With 50 entries per block, 10,000 rows give 200 blocks, then 4, then 1, so 205 in all.</p>`}),
ch8bq_x(2,1,{
 prompt:`<p>A sorted table has exactly 8,000,000 rows, 20 in each table block. An index block of 4,000 bytes holds 200 entries, and all blocks are packed as full as possible. The table then grows by <b>one</b> row, and both indexes are built again, packed in the same way. How many levels do a dense and a sparse index have now?</p>`,
 o:['Dense 4, sparse 3','Dense 3, sparse 3','Dense 4, sparse 4','Dense 3, sparse 4'],a:0,
 miss:{1:{why:`This was true before the new row. Three levels with 200 entries per block reach exactly 200 × 200 × 200 = 8,000,000 entries, and the dense index was at that limit.`,tag:'limit-overlooked'},2:{why:`The sparse index gets one entry more as well, but it goes from 400,000 to 400,001, and three levels reach 8,000,000.`,tag:'sparse-follows-dense'},3:{why:`The names are exchanged. The index with one entry per row is the larger one.`,tag:'dense-sparse-swapped'}},
 why:`<p>Dense means 8,000,001 entries, which need 40,001 blocks, then 201, then 2, then 1. Sparse means one entry for each of 400,001 table blocks, which need 2,001 blocks, then 11, then 1.</p>`,
 idea:`<p>The number of levels stays the same for a long time and then jumps. With 100 entries per block, a dense index has two levels from 101 up to 10,000 rows, and row 10,001 brings the third.</p>`}),
ch8bq_x(3,1,{
 prompt:`<p>A table is sorted on OrderID and has 100,000,000 rows of 160 bytes. Table blocks have 8,000 bytes. Index blocks have 4,000 bytes, and an index entry takes 20 bytes. All blocks are full. One index is sparse on OrderID, the other is on CustomerID. How many levels do they have?</p>`,
 o:['OrderID 3, CustomerID 3','OrderID 4, CustomerID 4','OrderID 2, CustomerID 3','OrderID 3, CustomerID 4'],a:3,
 miss:{0:{why:`The logarithm for CustomerID is about 3.48. Rounding to the nearest number gives 3, but a level that is started must be counted, so always round up.`,tag:'log-rounded-nearest'},1:{why:`Both were computed from the rows. The index on the sort column needs one entry per table block only.`,tag:'rows-used-for-sparse'},2:{why:`Both logarithms, 2.74 and 3.48, were rounded down. The top level is then missing.`,tag:'log-rounded-down'}},
 why:`<p>The fan-out is 4,000 / 20 = 200. A table block holds 50 rows, so OrderID needs 2,000,000 entries: 10,000 blocks, 50, 1. CustomerID is not the sort column, so its index is dense: 500,000 blocks, 2,500, 13, 1.</p>`,
 idea:`<p>Decide first which index must be dense, and compute afterwards. If a list of 90,000 books is sorted by title with 30 on a page, an index on titles has 3,000 entries and an index on authors 90,000.</p>`}),
ch8bq_x(4,1,{
 prompt:`<p>A dense multi-level index on a table of 1,000,000 rows uses index blocks of 4,000 bytes, packed as full as possible. The indexed column becomes longer, and an entry grows from 20 to 40 bytes. What happens to the index?</p>`,
 o:['It keeps its size, because the number of entries is the same.','It has about twice as many blocks and the same number of levels.','It has about twice as many blocks and one more level.','It loses a level, because the fan-out is doubled.'],a:1,
 miss:{0:{why:`The number of entries is the same, 1,000,000, but each takes twice the space. Only half as many fit in a block.`,tag:'entry-size-ignored'},2:{why:`More blocks do not always mean another level. Three levels with 100 entries per block reach exactly 1,000,000 entries, which is just enough here.`,tag:'more-blocks-more-levels'},3:{why:`Longer entries make the fan-out smaller, from 200 to 100.`,tag:'fanout-direction'}},
 why:`<p>Before, 200 entries fit in a block and the levels had 5,000, 25 and 1 blocks. After, 100 fit and the levels have 10,000, 100 and 1 blocks. The size doubles and the height stays 3.</p>`,
 idea:`<p>Size and height answer to different things. A phone book with letters twice as large has twice the pages, yet you may still find a name in the same number of steps.</p>`}),
ch8bq_x(5,1,{
 prompt:`<p>A table has 90,000 rows, 30 in each table block, and is sorted on EventDate. Index A is sparse on EventDate, index B is on UserID. An index block of 4,000 bytes holds 100 entries, and all blocks are full. How many <b>entries</b> stand in the level directly above the bottom level?</p>`,
 o:['A 1, B 9','A 3,000, B 3,000','A 30, B 900','A 30, B 3,000'],a:2,
 miss:{0:{why:`These are the blocks of that level. 30 entries need one block and 900 entries need nine.`,tag:'entries-vs-blocks'},1:{why:`3,000 is the number of table blocks. Only a sparse bottom level has one entry for each of them.`,tag:'upper-level-points-to-table'},3:{why:`B is right to be larger, but its upper level points to the blocks of its own bottom level, and there are 900 of those, not 3,000.`,tag:'upper-level-points-to-table'}},
 why:`<p>Index A has 3,000 bottom entries, one per table block, in 30 blocks. The bottom of B has 90,000 entries, one per row, in 900 blocks. The level above has one entry for each of these index blocks.</p>`,
 idea:`<p>Each entry above the bottom stands for one block directly below it. If the bottom level has 46 blocks, the next level has 46 entries, whatever the table looks like.</p>`}),
ch8bq_x(6,1,{
 prompt:`<p>Table blocks and index blocks both have 8,000 bytes. A row takes 400 bytes and an index entry 40 bytes. What is the largest number of rows a table can have if its <b>sparse</b> index may have at most two levels?</p>`,
 o:['4,000','800,000','40,000','160,000,000'],a:1,
 miss:{0:{why:`This is 200 × 20, which is what a single index block can lead to.`,tag:'one-level-short'},2:{why:`40,000 is the number of table blocks that two levels reach. Each of those blocks holds 20 rows.`,tag:'blocks-vs-rows'},3:{why:`This needs 200 × 200 × 200 table blocks, so three index levels. The table itself is not a level of the index.`,tag:'table-counted-as-level'}},
 why:`<p>An index block holds 200 entries, so the top leads to 200 bottom blocks with 200 entries each, which makes 40,000 entries. Each entry of a sparse index leads to a table block with 20 rows, and 40,000 × 20 = 800,000.</p>`,
 idea:`<p>Going down a tree you multiply, and the rows per block come in at the very end. For a dense index you would stop earlier, because there each bottom entry stands for one row only.</p>`}),
ch8bq_x(7,1,{
 prompt:`<p>A table with 5,000 rows in 250 full blocks is sorted on CityName, which has 40 different values. The table gets a <b>sparse</b> index on CityName. How many entries does its bottom level have?</p>`,
 o:['250','40','5,000','20'],a:0,
 miss:{1:{why:`One entry per different value sounds natural, but a sparse index has one for every table block, even if ten blocks hold the same city.`,tag:'one-entry-per-value'},2:{why:`This is a dense index, with one entry per row. A repeating column does not force it, because the table is sorted on that column.`,tag:'nonunique-means-dense'},3:{why:`This is the number of rows in one table block, 5,000 / 250.`,tag:'rows-per-block-mixed-up'}},
 why:`<p>Sparse means one entry for each table block, so there are 250. It is allowed because the table is sorted on the indexed column. The book's own example does this with DepartureAirport, which repeats as well.</p>`,
 idea:`<p>Unique or not is one question, sorted or not is another. The second decides whether the index may be sparse. A guest list sorted by family name can have an index by page, although many guests share a name.</p>`}),
ch8bq_x(8,1,{
 prompt:`<p>A dense index has four levels. An index block of 8,000 bytes holds 100 entries, all levels are packed as full as possible, and the top block holds 7 entries. How many rows can the table have?</p>`,
 o:['65,000','7,500,000','650,000,000','6,500,000'],a:3,
 miss:{0:{why:`65,000 rows need 650 blocks, then 7, then a top block with 7 entries. The top is right, but this index has only three levels.`,tag:'one-level-short'},1:{why:`This gives 75,000 bottom blocks, then 750, then 8. The top block would hold 8 entries.`,tag:'top-entries-off'},2:{why:`A tree for this many rows also ends with 7 entries at the top, but it needs five levels.`,tag:'one-level-extra'}},
 why:`<p>Go up from 6,500,000 rows: 65,000 blocks, then 650, then 7, and the top block holds one entry for each of these 7. That makes four levels. Every number of rows from 6,000,001 to 7,000,000 would give the same tree at the top.</p>`,
 idea:`<p>The top block tells you the size only roughly. If it holds 3 entries in a three-level dense index with fan-out 100, the table has more than 20,000 and at most 30,000 rows.</p>`})
);

/* 2 Blocks a query reads */
QB.push(
ch8bq_x(9,2,{
 prompt:`<p>A table has 6,000,000 rows. It has a dense multi-level index on the unique column Email, with entries of 20 bytes in blocks of 4,000 bytes. The top two levels are kept in memory. How many blocks are read from storage media to find the row of one email address?</p>`,
 o:['1','16','4','2'],a:3,
 miss:{0:{why:`This is the index block alone. It gives only a pointer, and the row still has to be read from its table block.`,tag:'table-block-forgotten'},1:{why:`This is the binary search of a single-level index: 15 of its 30,000 blocks and one table block.`,tag:'binary-search-cost'},2:{why:`All three index levels and the table block are counted here, but two of the levels are already in memory.`,tag:'memory-ignored'}},
 why:`<p>A block holds 200 entries, so the levels have 30,000, 150 and 1 blocks. Two of the three index reads happen in memory. What is left is one bottom block and one table block.</p>`,
 idea:`<p>Keeping the upper levels in memory is cheap, because nearly all blocks are at the bottom. In an index with 5,000, 25 and 1 blocks, 26 blocks in memory save two reads for every search.</p>`}),
ch8bq_x(10,2,{
 prompt:`<p>Member is a heap table with a dense index of three levels on CityCode. A query asks for one city, and 12 members live there. Their 12 index entries stand together in one bottom block. No block is in memory. What is the largest number of blocks the query reads?</p>`,
 o:['4','15','13','48'],a:1,
 miss:{0:{why:`This would be right if all 12 rows were in one table block. A heap is not sorted on the city, so they may be spread.`,tag:'one-table-block'},2:{why:`Only the bottom index block was counted. The search has to read the two levels above it first.`,tag:'upper-levels-forgotten'},3:{why:`This walks down the tree again for each row, 12 × 4. The 12 pointers are already in the block that was read.`,tag:'search-repeated'}},
 why:`<p>The tree is walked down once, one block in each of the 3 levels. The 12 pointers found there may lead to 12 different table blocks. So the query reads at most 3 + 12 = 15.</p>`,
 idea:`<p>The formula says "plus referenced table blocks", and that part can be the larger one. For 500 matching rows in a heap, the three index reads hardly matter beside up to 500 table blocks.</p>`}),
ch8bq_x(11,2,{
 prompt:`<p>A dense index has 400 entries in each block of 4,000 bytes. The table grows from 4,000,000 to 16,000,000 rows, and all index blocks stay packed. How do the largest numbers of index blocks read for one value change?</p>`,
 o:['Binary search and tree search each read 2 more.','Binary search reads 4 times as many, tree search 1 more.','Binary search reads 2 more, tree search reads the same.','Both read 4 times as many, as the table is 4 times as large.'],a:2,
 miss:{0:{why:`Two more is right for halving, because 4 is 2 × 2. A tree divides by 400 at each block, so 4 times the rows hardly touches it.`,tag:'log-base-ignored'},1:{why:`Four times as many blocks is the cost of an index scan. A logarithm grows by adding, not by multiplying.`,tag:'log-grows-linearly'},3:{why:`This describes a table scan or an index scan, which reads everything.`,tag:'log-grows-linearly'}},
 why:`<p>The bottom level grows from 10,000 to 40,000 blocks. Halving takes 14 reads before and 16 after. The tree has 10,000, 25 and 1 blocks before and 40,000, 100 and 1 after, so it stays at 3.</p>`,
 idea:`<p>A larger base means a flatter curve. If a list becomes a thousand times longer, halving needs about 10 more steps, while a tree with fan-out 1,000 needs one more level.</p>`}),
ch8bq_x(12,2,{
 prompt:`<p>Orders is sorted on OrderID, which is unique, and the index on OrderID is sparse. The figure shows all blocks. What happens when a query asks for OrderID 275?</p>`,fig:ch8bq_orders(),
 o:['One block is read. 275 is not in the top level, so the order does not exist.','Three blocks are read. Only the table block shows that the order does not exist.','Two blocks are read. 275 is not in the bottom level, so the order does not exist.','Four blocks are read. The order may be in the table block of 260 or of 300.'],a:1,
 miss:{0:{why:`The top level holds only the first value of each bottom block. Most orders that exist are not in it either.`,tag:'missing-from-sparse'},2:{why:`This would be right for a dense index. Order 268 is missing from this bottom level too, and it does exist.`,tag:'missing-from-sparse'},3:{why:`The block that starts with 300 cannot hold a smaller number, because the table is sorted.`,tag:'extra-table-block'}},
 why:`<p>275 lies between 260 and 410 in the top level and between 260 and 300 in the bottom level. The search therefore ends in the table block of 260. It holds 260, 268 and 281, so now it is certain that there is no order 275.</p>`,
 idea:`<p>A sparse index says where a value would be, and a dense one also says whether it is there. A shelf sign "K to M" leads you to the right shelf, but you must look at the books to know if yours exists.</p>`}),
ch8bq_x(13,2,{
 prompt:`<p>Orders is sorted on OrderID, which is unique, and the index on OrderID is sparse. The figure shows all blocks. A query has the condition <code>OrderID = 172 OR OrderID = 183</code>. A block that has been read once is not read again. How many blocks are read, index and table together?</p>`,fig:ch8bq_orders(),
 o:['4','6','3','5'],a:0,
 miss:{1:{why:`This is two searches with three blocks each. Both go through the same top block and the same bottom block.`,tag:'search-repeated'},2:{why:`It would be 3 if both orders were in one table block. The block of 140 ends with 172, and 183 is in the next one.`,tag:'one-table-block'},3:{why:`You may have read two bottom blocks. Both numbers lie before 260, so the first bottom block serves both.`,tag:'wrong-branch'}},
 why:`<p>Both numbers lead from 105 in the top level to the first bottom block. There 172 follows the entry 140, and 183 follows the entry 180. So the query reads 1 + 1 + 2 = 4 blocks.</p>`,
 idea:`<p>Mark the blocks on the figure and count each mark once. Two values that lie near each other often share the whole path in the index and differ only at the table.</p>`}),
ch8bq_x(14,2,{
 prompt:`<p>Sale is a heap table with 200,000 rows in 10,000 blocks of 4,000 bytes. It has a dense index of three levels on PaymentType. A query on one payment type selects 30% of the rows, and they are spread over the whole table. How does the database most likely run it?</p>`,
 o:['A tree search, which reads 3 index blocks and 1 table block','An index scan, because PaymentType is in the WHERE clause and indexed','A binary search, because the bottom level of the index is sorted','A table scan, which reads at most 10,000 blocks'],a:3,
 miss:{0:{why:`These 4 blocks are enough for a single row. Here 60,000 rows are wanted.`,tag:'one-table-block'},1:{why:`An index in the WHERE clause makes an index scan possible, not better. The hit ratio decides.`,tag:'index-always-used'},2:{why:`This would find the first entry quickly. The costly part is still to come, the table blocks of 60,000 entries.`,tag:'only-index-cost-seen'}},
 why:`<p>The hit ratio is high: 60,000 rows in 10,000 blocks means about 6 wanted rows per block. Nearly every table block has to be read anyway, so the way through the index would only add reads.</p>`,
 idea:`<p>An index pays when it lets you skip most of the table. To find the one red page in a book you use the index, but to read every third page you simply turn the pages.</p>`})
);

/* 3 Splits and balance */
QB.push(
ch8bq_x(15,3,{
 prompt:`<p>A sorted table has a sparse index with two levels. All index blocks are full. One table block has room for exactly one more row. Two rows are inserted one after the other, and both belong in this block. How many levels does the index have after the first and after the second insert?</p>`,
 o:['3, then 3','2, then 3','2, then 2','3, then 4'],a:1,
 miss:{0:{why:`This is the dense index, where the first row already needs an entry in a full block.`,tag:'sparse-insert-always'},2:{why:`The second row splits the table block, and the new table block needs an index entry. No index block has room for it.`,tag:'split-stops-early'},3:{why:`Not every insert adds a level. After a split, the new blocks are half empty and can take many entries.`,tag:'every-insert-new-level'}},
 why:`<p>The first row fits into the table block, so a sparse index does not change. The second row splits that block. The new table block sends an entry to a full bottom block, which splits, then the full top splits, and a third level stands above.</p>`,
 idea:`<p>In a sparse index two things must come together before anything moves: a full table block and a full index block. If the bottom index block had one free place, the second insert would end there.</p>`}),
ch8bq_x(16,3,{
 prompt:`<p>A dense index has three levels. Two bottom blocks, P and Q, are full and stand under the same middle block. That middle block has room for one more entry, and the top block has plenty of room. One insert goes to P, the next one to Q. How many new index blocks are created in total?</p>`,
 o:['2','4','3','5'],a:2,
 miss:{0:{why:`P and Q each split, that is right. But the second split sends an entry to a middle block that has just become full.`,tag:'parent-became-full'},1:{why:`This splits the middle block both times. The first new entry still fits into it.`,tag:'full-vs-overflowing'},3:{why:`This also splits the top block and adds a new level. The top has room, so the chain ends there.`,tag:'split-goes-too-far'}},
 why:`<p>The insert into P creates one block, and its entry takes the last free place in the middle block. The insert into Q creates another block, and now the middle block must split as well. The top takes the last entry. So 1 + 2 = 3, and the index still has three levels.</p>`,
 idea:`<p>A block that is full does not split yet. It splits when one more entry arrives. A bus with 50 seats is full with 50 people, and only passenger 51 needs a second bus.</p>`}),
ch8bq_x(17,3,{
 prompt:`<p>A dense index has three levels, and every index block is full. One row is inserted. How long are the branches afterwards, counted in blocks from the top to the bottom?</p>`,
 o:['The branch of the new entry has 4 blocks, the others have 3.','All have 3 until the index is reorganized.','The branches under the split blocks have 4, the others have 3.','All have 4, also those far from the new entry.'],a:3,
 miss:{0:{why:`This would happen if a block were hung below one bottom block. An index does not grow at that end.`,tag:'grows-at-bottom'},1:{why:`Nothing waits for a reorganization. The splits happen during the insert and reach the top at once.`,tag:'balance-is-later'},2:{why:`A split puts the new block beside the old one, on the same level, so it does not make a branch longer.`,tag:'split-goes-down'}},
 why:`<p>The splits climb from the bottom to the top, and the top block splits too. A new top block is placed over everything, so each branch gets one block more at its beginning. That is why the index stays balanced.</p>`,
 idea:`<p>Growth at the top is shared by all. If a company puts a new director above its managers, every employee is one step further from the head, not only those of one department.</p>`}),
ch8bq_x(18,3,{
 prompt:`<p>A sorted table has the full block [20, 24, 30, 37]. The full bottom block of its sparse index is [5, 12, 20, 41]. When a full block splits, its last two values first move to a new block, and then the new value is put in its place. A row with the value 22 is inserted. Which new entries does the index get?</p>`,
 o:['22 in the bottom level and 20 one level up','30 in the bottom level and 30 one level up','30 in the bottom level and 20 one level up','22 in the bottom level and 22 one level up'],a:2,
 miss:{0:{why:`20 is right for the upper level. In the bottom level the new entry stands for the new table block, and that block begins with 30, not with the inserted row.`,tag:'inserted-value-in-index'},1:{why:`30 is right below. One level up the entry must be the first value of the new index block, and 30 stands behind 20 there.`,tag:'same-value-goes-up'},3:{why:`The inserted value 22 goes into the middle of the old table block. A sparse index holds only the first value of a block.`,tag:'inserted-value-in-index'}},
 why:`<p>The table block becomes [20, 22, 24] and [30, 37], so the index needs an entry 30. Its bottom block is full and splits into [5, 12] and [20, 41], and 30 goes between 20 and 41. The new index block begins with 20, so 20 goes up.</p>`,
 idea:`<p>Each new block announces itself upward with its own first value. The value that started the whole thing may never appear in the index, as FSK does not appear in the book's example.</p>`}),
ch8bq_x(19,3,{
 prompt:`<p>An index has three levels, and its top block has two entries. After many deletes, the two middle blocks merge into one. Which result agrees with the way indexes stay balanced?</p>`,
 o:['The merged block becomes the top, and all branches are one block shorter.','The branches that lost entries become shorter, the others keep their length.','The bottom level disappears, because deletes remove bottom entries.','The table pointers move up into the merged block to fill it.'],a:0,
 miss:{1:{why:`Then the branches would have different lengths, which is exactly what block mergers avoid.`,tag:'grows-at-bottom'},2:{why:`The bottom level holds the pointers to the table, so the index could not work without it. Levels are added and removed at the other end.`,tag:'grows-at-bottom'},3:{why:`In a balanced index of this kind, table pointers stay in the bottom level. Pointers higher up are a feature of the B-tree.`,tag:'bplus-pointer-place'}},
 why:`<p>A merger is the reverse of a split. When only one middle block is left, a top block above it has nothing to choose between, so it can go. It stood on every branch, so every branch loses one block.</p>`,
 idea:`<p>Compare the two directions. An insert can split the top and add a level for all branches, and a delete can empty the top and remove a level from all branches. In both cases no branch changes alone.</p>`}),
ch8bq_x(20,3,{
 prompt:`<p>Booking has a dense index on SeatCode, and all index blocks are full. Which statement can make this index deeper?</p>`,
 o:[`<code>UPDATE Booking SET Price = 90 WHERE SeatCode = 'C17';</code>`,`<code>UPDATE Booking SET SeatCode = 'C17' WHERE BookingID = 5;</code>`,`<code>DELETE FROM Booking WHERE SeatCode = 'C17' AND Price = 90;</code>`,`<code>SELECT Price FROM Booking WHERE SeatCode = 'C17';</code>`],a:1,
 miss:{0:{why:`SeatCode is used here to find the row, but its value does not change. Price is not in the index.`,tag:'where-vs-set'},2:{why:`A delete takes an entry out. It can lead to a merger of blocks, never to a split.`,tag:'delete-splits'},3:{why:`A SELECT reads the index and changes nothing in it.`,tag:'reading-changes-index'}},
 why:`<p>Changing SeatCode works like a delete of the old entry and an insert of C17. If C17 belongs in another block than the old seat, that block is full and splits, and the split can climb to the top.</p>`,
 idea:`<p>For an index, only the changed column matters. Correcting the phone number of a member leaves an index on names alone, even if you found the member through that index.</p>`})
);

/* 4 B-tree and B+tree */
var ch8bq_two=`<p>Two dense indexes are on the same column, which is unique. Each bracket is one index block.</p><p><b>B+tree</b></p>${ch8bq_tree(TB8B.plus)}<p><b>B-tree</b> (between its values, the top block also has pointers to the bottom blocks)</p>${ch8bq_tree(TB8B.btree)}`;
QB.push(
ch8bq_x(21,4,{
 prompt:ch8bq_two+`<p>A query looks for the row with the value 40. No block is in memory. How many blocks are read, index and table together?</p>`,
 o:['B+tree 3, B-tree 3','B+tree 2, B-tree 3','B+tree 2, B-tree 2','B+tree 3, B-tree 2'],a:3,
 miss:{0:{why:`This is right for a value such as 50, which stands at the bottom of both trees. 40 is in the top block of the B-tree.`,tag:'btree-early-stop'},1:{why:`The trees are exchanged. Finding 40 in the top block helps only where the table pointer stands beside it.`,tag:'bplus-pointer-place'},2:{why:`40 is in the top block of the B+tree as well, but the pointer beside it leads to the bottom block [40, 50, 60].`,tag:'bplus-pointer-place'}},
 why:`<p>In the B-tree, 40 stands in the top block together with its table pointer, so one index block and one table block are read. In the B+tree the table pointer of 40 is in the bottom level, so there are two index blocks and one table block.</p>`,
 idea:`<p>A B-tree saves a read only for values that sit high up, and in a large tree these are few. With 100 entries per block, about one value in a hundred is above the bottom.</p>`}),
ch8bq_x(22,4,{
 prompt:`<p>A unique column has 1,200 values. An index block of 4,000 bytes holds 100 entries. A dense B+tree on this column has two levels, with full bottom blocks. A dense B-tree is built on the same column. How many column values are written in each index, counting repeated ones?</p>`,
 o:['B+tree 1,212, B-tree 1,200','B+tree 1,200, B-tree 1,212','B+tree 1,212, B-tree 1,212','B+tree 1,200, B-tree 1,200'],a:0,
 miss:{1:{why:`The B-tree is the compact one. It moves a value up and does not write it again below.`,tag:'btree-bplus-swapped'},2:{why:`Both have values in the top level, but in a B-tree these are missing from the bottom, so nothing is counted twice.`,tag:'values-never-repeat'},3:{why:`This forgets the top level of the B+tree, where 12 values are written a second time.`,tag:'top-forgotten'}},
 why:`<p>The bottom of the B+tree holds all 1,200 values in 12 blocks, and the top repeats the first value of each block, which gives 1,212. A B-tree writes every value once, at one level or another.</p>`,
 idea:`<p>The extra space of a B+tree is small and buys a simple rule: look at the bottom, everything is there. In an index with 5,000 bottom blocks, about 5,000 of a million values are written twice.</p>`}),
ch8bq_x(55,4,{
 prompt:`<p>An index on a unique column could be built as a B+tree or as a B-tree. A team chooses the B-tree. What gets better by this choice?</p>`,
 o:[`The space of the index, and a list of all values in order`,`A search for a value in the bottom level, and the work of an insert`,`The space of the index, and a search for a value in the top block`,`A list of all values in order, and the work of an insert`],a:2,
 miss:{0:{why:`The space is right. But some values now stand only in higher levels, so the bottom level alone is no longer a complete list.`,tag:'btree-bottom-incomplete'},1:{why:`Such a search still walks down to the bottom, as before. And in a B-tree a table pointer may have to move between levels.`,tag:'btree-insert-harder'},3:{why:`Both are advantages of the B+tree, whose bottom level holds every value and every table pointer.`,tag:'btree-bplus-swapped'}},
 why:`<p>A B-tree writes no value twice, so it is more compact. A value in the top block has its table pointer there, and the search can stop at once. The other two are reasons for the B+tree.</p>`,
 idea:`<p>Both trees are fast, so the choice is about the other work. Databases read ranges and insert rows all day long, and that is why most of them accept the repetition.</p>`}),
ch8bq_x(47,4,{
 prompt:`<p>A multi-level index has three levels. Where can a pointer that stands in the middle level lead?</p>`,
 o:[`In a B+tree to an index block or to a table block, in a B-tree only to an index block`,`In a B+tree only to an index block, in a B-tree to an index block or to a table block`,`In both only to an index block, because the table is reached from the bottom level`,`In both to an index block or to a table block, depending on whether the index is dense`],a:1,
 miss:{0:{why:`The two are exchanged. The B-tree is the one that keeps table pointers in higher levels.`,tag:'btree-bplus-swapped'},2:{why:`This is the rule of the B+tree. In a B-tree a value of the middle level is not repeated below, so its table pointer must stand there.`,tag:'table-pointers-at-bottom'},3:{why:`Dense and sparse describe what the bottom level lists. They do not move table pointers to other levels.`,tag:'dense-vs-tree-kind'}},
 why:`<p>In a B+tree the higher levels only show the way, and all table pointers stand at the bottom. A B-tree writes each value once. A value in the middle level therefore has its table pointer beside it, next to the pointers that lead down.</p>`,
 idea:`<p>Everything that separates the two trees follows from one sentence: is a value of a higher level repeated below? If not, its table pointer has to be up there with it.</p>`})
);

/* 5 Physical design and INDEX statements */
QB.push(
ch8bq_x(48,5,{
 prompt:`<p>For an InnoDB table SHOW INDEX prints BTREE in the column Index_type. The index has three levels, and a query asks for a value that also stands in the top block. How does the search go on?</p>`,
 o:[`It ends at the top, since a B-tree has the table pointer of this value there.`,`It ends at the top only if the index is primary, since a secondary one is dense.`,`It goes on in the bottom level only if the value appears in several rows.`,`It goes down to the bottom level, since the word stands for a B+tree here.`],a:3,
 miss:{0:{why:`This would be right for a real B-tree. MySQL writes BTREE, but the indexes of InnoDB are B+trees.`,tag:'btree-name-in-mysql'},1:{why:`Primary and secondary say whether the index is on the sort column. In both cases the table pointers of a B+tree stand at the bottom.`,tag:'dense-vs-tree-kind'},2:{why:`The top block has no table pointer for any value, whether it appears once or often.`,tag:'table-pointers-at-bottom'}},
 why:`<p>InnoDB has only B+trees, although MySQL prints BTREE. In a B+tree the value at the top is a signpost. It is repeated on the bottom level, and only there is the pointer to the table.</p>`,
 idea:`<p>Two things have to be remembered here, what a B+tree does with a value in a higher level, and that the printed name is misleading. With only one of them you choose the wrong answer.</p>`}),
ch8bq_x(26,5,{
 prompt:`<p>Rental is an InnoDB table with the primary key RentalID and two foreign keys, CarPlate and CustomerID. No index has been created by hand. Then this statement runs:</p>${ch8bq_sql(`CREATE INDEX PeriodIndex
ON Rental (StartDate, CarPlate);`)}<p>How many rows does <code>SHOW INDEX FROM Rental;</code> return?</p>`,
 o:['2','4','5','3'],a:2,
 miss:{0:{why:`These are the rows of PeriodIndex. SHOW INDEX also lists the indexes that MySQL created by itself.`,tag:'automatic-indexes-forgotten'},1:{why:`There are four indexes, but the result has one row for each <b>column</b> of an index.`,tag:'one-row-per-index'},3:{why:`These are the automatic indexes alone, one on the primary key and two on the foreign keys.`,tag:'created-index-forgotten'}},
 why:`<p>InnoDB creates an index on the primary key and one on each foreign key, which gives three rows. PeriodIndex has two columns and adds two rows. CarPlate appears twice, because it belongs to two indexes.</p>`,
 idea:`<p>Make the list index by index and write down the columns of each. A table with a primary key of two columns and one foreign key of one column already shows three rows before anybody creates an index.</p>`}),
ch8bq_x(27,5,{
 prompt:`<p>Member is an InnoDB table with 800 rows. CityCode is a foreign key and may be NULL. The members live in 25 different cities, and some members have no city. What does SHOW INDEX print in the row of CityCode?</p>`,
 o:['Non_unique 1, Cardinality 25, Null YES','Non_unique 0, Cardinality 25, Null YES','Non_unique 1, Cardinality 800, Null YES','Non_unique 1, Cardinality 25, Null blank'],a:0,
 miss:{1:{why:`0 means that the column is unique. The name Non_unique turns the answer around, and 800 members share 25 cities.`,tag:'non-unique-flag'},2:{why:`Cardinality counts different values, not rows or index entries.`,tag:'cardinality-is-rows'},3:{why:`Blank means that NULL is not allowed. A foreign key may allow it, and this one does.`,tag:'fk-never-null'}},
 why:`<p>City codes repeat, so Non_unique is 1. There are 25 distinct values, and NULL is allowed, so Null shows YES. MySQL created this index by itself, but that does not change how it is described.</p>`,
 idea:`<p>Read Non_unique as a question: "can values repeat?" 1 is yes and 0 is no. A national ID number gives 0, and a birth year gives 1.</p>`}),
ch8bq_x(49,5,{
 prompt:`<p>Loan is an InnoDB table with a primary key. One change can make a later insert into Loan fail, and it also gives the table a new index. Which one?</p>`,
 o:[`<code>CREATE INDEX MemberIndex ON Loan (MemberID);</code> is run.`,`MemberID becomes a foreign key that refers to Member.`,`LoanDate, which allowed NULL before, becomes NOT NULL.`,`Loan is divided into partitions by ranges of LoanDate.`],a:1,
 miss:{0:{why:`The table gets an index, but an index refuses no row. It changes only the speed.`,tag:'index-changes-only-speed'},2:{why:`An insert without a date now fails, but InnoDB makes no index for NOT NULL.`,tag:'automatic-indexes'},3:{why:`Partitions decide where the rows are stored. They refuse no row and are no index.`,tag:'partition-is-physical'}},
 why:`<p>A foreign key refuses a loan whose member does not exist, so it is a rule about the data. InnoDB also makes a secondary index for each foreign key by itself, because joins search on it.</p>`,
 idea:`<p>Logical and physical design meet here. The key is logical, and the index that comes with it is physical. The other changes do one of the two things or neither.</p>`}),
ch8bq_x(50,5,{
 prompt:`<p>A team needs a hash index, because its queries always name one exact code. It moves a table from InnoDB to the storage engine MEMORY. What does the team win, and what does it lose?</p>`,
 o:[`It wins faster searches for a range of codes, and it loses the rows when the power fails.`,`It wins nothing, because InnoDB offers hash indexes too, and it loses the foreign keys.`,`It wins a direct way to one code, and it loses nothing, because an engine changes only the speed.`,`It wins a direct way to one code, and it loses the rows when the power fails.`],a:3,
 miss:{0:{why:`A hash function scatters neighbouring codes, so a range gains nothing from it.`,tag:'hash-and-ranges'},1:{why:`InnoDB has only B+tree indexes. That is the reason for the move.`,tag:'innodb-only-bplus'},2:{why:`Here the engine also decides where the data lives. This one keeps everything in main memory, which is volatile.`,tag:'memory-is-volatile'}},
 why:`<p>MEMORY has hash indexes, and a hash function leads directly to one exact value. But the engine keeps all data in main memory, and main memory loses everything without power.</p>`,
 idea:`<p>The name of the engine already tells you its price, if you remember from the beginning of the chapter that main memory is volatile. A booking could not be kept there, but a table that can be filled again could.</p>`}),
ch8bq_x(30,5,{
 prompt:`<p>EventLog is an InnoDB table <b>without</b> a primary key. Its first index is made with <code>CREATE INDEX TimeIndex ON EventLog (EventTime);</code>. What kind of index is this in the words of the chapter?</p>`,
 o:['Primary, with a sparse bottom level','Secondary, with a sparse bottom level','Secondary, with a dense bottom level','Primary, with a dense bottom level'],a:2,
 miss:{0:{why:`This needs a table that is sorted on EventTime. Being the first index does not sort the table.`,tag:'first-index-is-primary'},1:{why:`Secondary is right. But neighbouring times are not in the same table block, so an entry per block could not lead to them.`,tag:'secondary-may-be-sparse'},3:{why:`Dense is right. A primary index is an index on the sort column, and a heap has no sort column.`,tag:'first-index-is-primary'}},
 why:`<p>In InnoDB a table without a primary key is a heap. A heap has no sort column, so all its indexes are secondary, and a secondary index needs one entry for every row.</p>`,
 idea:`<p>Go from the table to the index: is there a primary key, is the table sorted, and is the index on the sort column? For receipts thrown into a box, an index by date must list every single receipt.</p>`}),
ch8bq_x(51,5,{
 prompt:`<p>Rental is an InnoDB table with the primary key RentalID. Many queries ask for a period of StartDate. A developer runs <code>CREATE INDEX DateIndex ON Rental (StartDate);</code>. What does the table have afterwards?</p>`,
 o:[`A secondary index with a dense bottom level, while the rows stay in the order of RentalID`,`A primary index with a sparse bottom level, while the rows move into the order of StartDate`,`A secondary index with a sparse bottom level, since a period needs only the first date of each block`,`A primary index with a dense bottom level, since dates can repeat`],a:0,
 miss:{1:{why:`CREATE INDEX never moves the rows. An InnoDB table with a primary key is sorted on that key.`,tag:'create-index-sorts-table'},2:{why:`The first date of a block helps only if the table is sorted on the date. Here the dates of a block are mixed.`,tag:'secondary-must-be-dense'},3:{why:`Primary would mean that the table is sorted on StartDate. Whether dates repeat has nothing to do with it.`,tag:'primary-means-sort-column'}},
 why:`<p>InnoDB stores the table sorted on its primary key. StartDate is another column, so an index on it is secondary. The rows are in no order of date, and so each row needs its own entry.</p>`,
 idea:`<p>Three facts form a chain here: InnoDB sorts on the primary key, an index on any other column is secondary, and a secondary index is dense. If you know the first, the other two follow.</p>`})
);

/* 6 EXPLAIN and tuning */
QB.push(
ch8bq_x(32,6,{
 prompt:`<p>This is the EXPLAIN result of a query with the condition <code>StatusCode = 'open'</code>. What does it say?</p>`,fig:ch8bq_ex(['SIMPLE|Ticket|ALL|StatusIndex|NULL|NULL|900|40.00']),
 o:['There is no index that could help with StatusCode.','StatusIndex was used, and 40% of its entries were read.','About 40 rows of the table have the status open.','StatusIndex could be used, but a table scan was chosen.'],a:3,
 miss:{0:{why:`Then possible_keys would be NULL. Here it names an index, and only key is NULL.`,tag:'possible-keys-vs-key'},1:{why:`The index that is used stands under key. The type ALL also says that the table was scanned.`,tag:'possible-keys-vs-key'},2:{why:`filtered is a percentage. 40% of 900 rows is about 360.`,tag:'filtered-is-percent'}},
 why:`<p>possible_keys lists what might be used, and key shows what was selected. NULL under key together with ALL means a table scan. The reason is in the last column: about 40% of the rows pass, so the hit ratio is high.</p>`,
 idea:`<p>An index that is not used is not always a mistake. If two of five students are in the evening group, reading the whole class list is quicker than following a pointer for each of them.</p>`}),
ch8bq_x(33,6,{
 prompt:`<p>A slow query has this EXPLAIN result. What do the numbers suggest?</p>`,fig:ch8bq_ex(['SIMPLE|Visit|ALL|NULL|NULL|NULL|5000000|2.00']),
 o:['About 4,900,000 rows pass, so the table scan is the right plan.','About 100,000 rows pass, so an index is worth considering.','About 2 rows pass, so an index would lead straight to them.','About 2,500,000 rows pass, so an index would not help much.'],a:1,
 miss:{0:{why:`filtered was read as the part that is thrown away. It is the part that passes the WHERE clause.`,tag:'filtered-read-backwards'},2:{why:`The value 2.00 is a percentage and not a number of rows.`,tag:'filtered-is-percent'},3:{why:`Here 5,000,000 was divided by 2. Two percent means 2 out of every 100.`,tag:'filtered-is-percent'}},
 why:`<p>filtered is the number of selected rows divided by the number of rows read. 2% of 5,000,000 is 100,000, so 98 of 100 rows are read for nothing. High rows, low filtered and no key together point to a missing index.</p>`,
 idea:`<p>Multiply rows by filtered to see what the query really needs, and compare it with what it reads. For rows 400 and filtered 25.00, it needs 100 rows, and there is little to gain.</p>`}),
ch8bq_x(34,6,{
 prompt:`<p>How many rows does the result of this EXPLAIN have, and what stands under select_type? Use the chapter's description of the result table.</p>${ch8bq_sql(`EXPLAIN SELECT Title, DueDate
FROM Loan, Book
WHERE Loan.BookID = Book.BookID
  AND Loan.MemberID IN
    (SELECT MemberID
     FROM Member, City
     WHERE Member.CityID = City.CityID
       AND CityName = 'Taif');`)}`,
 o:['4 rows: PRIMARY twice, SUBQUERY twice','2 rows: PRIMARY once, SUBQUERY once','4 rows: SIMPLE twice, SUBQUERY twice','4 rows: PRIMARY once, SUBQUERY three times'],a:0,
 miss:{1:{why:`This counts one row per SELECT. The result has one row for each table in each of them.`,tag:'row-per-query'},2:{why:`SIMPLE is for a statement that has no nested query at all. Here the outer SELECT has one inside.`,tag:'simple-vs-primary'},3:{why:`Book is joined to Loan in the outer FROM clause. A second table in a join is not a subquery.`,tag:'join-is-subquery'}},
 why:`<p>The outer SELECT reads Loan and Book, so these two rows have the type PRIMARY. The inner SELECT reads Member and City, and these two rows have the type SUBQUERY.</p>`,
 note:`A real MySQL may rewrite an IN subquery as a join and then print SIMPLE. The question asks for the chapter's description.`,
 idea:`<p>Count the table names in all FROM clauses, then label each by the SELECT it belongs to. A query without nesting that joins three tables gives three rows, all SIMPLE.</p>`}),
ch8bq_x(35,6,{
 prompt:`<p>Trip and Driver are InnoDB tables. DriverID is the primary key of Driver and a foreign key in Trip. This query is slow:</p>${ch8bq_sql(`SELECT DriverName
FROM Trip, Driver
WHERE Trip.DriverID = Driver.DriverID
  AND Trip.TripDate = '2026-05-04';`)}<p>Below is its EXPLAIN result. Which statement is most likely to help?</p>`,fig:ch8bq_ex(['SIMPLE|Trip|ALL|DriverID|NULL|NULL|40000|0.50','SIMPLE|Driver|eq_ref|PRIMARY|PRIMARY|Trip.DriverID|1|100.00']),
 o:['<code>CREATE INDEX I1 ON Driver (DriverID);</code>','<code>CREATE INDEX I1 ON Trip (DriverID);</code>','<code>CREATE INDEX I1 ON Trip (TripDate);</code>','<code>CREATE INDEX I1 ON Driver (DriverName);</code>'],a:2,
 miss:{0:{why:`This index exists already as the primary index, and the second row shows that it is used and reads one row.`,tag:'index-exists-already'},1:{why:`InnoDB created this index with the foreign key. It is listed under possible_keys, and it does not narrow the trips to one day.`,tag:'index-exists-already'},3:{why:`DriverName is only printed. No condition searches for it.`,tag:'select-list-index'}},
 why:`<p>The work is in the first row: 40,000 trips are read and about 200 pass. The condition that removes the others is on TripDate, and no index exists on that column. The Driver table is already read through its primary key, one row for each trip.</p>`,
 idea:`<p>Find the row of the result with many rows and low filtered, and then the condition on that table. If a query reads all invoices to find those of one shop, the shop column of the invoices needs the index.</p>`}),
ch8bq_x(56,6,{
 prompt:`<p>In the slow query log every query with a condition on PostalCode shows PostalIndex under possible_keys and NULL under key. The table gets many inserts. The administrator wants to drop the index. What follows from EXPLAIN so far?</p>`,
 o:[`It can be dropped safely, because it was considered each time and never used.`,`It is not certain yet that nobody needs it, because fast queries may have it under key.`,`It must stay, because possible_keys shows that these queries need it.`,`It can be dropped, and the slow queries will then be faster, because less is read.`],a:1,
 miss:{0:{why:`This is known only for the queries in the log, and they are the slow ones. A query that uses the index is perhaps fast for this reason.`,tag:'check-fast-queries'},2:{why:`possible_keys names what could be used. These queries run as table scans with the index and without it.`,tag:'possible-keys-vs-key'},3:{why:`An index that is not used is not read either. Dropping it helps the inserts, not a SELECT.`,tag:'unused-index-and-select'}},
 why:`<p>The log contains only slow queries. In them the index is refused, probably because too many rows match. A query for a rare postal code may use it and never appear in the log.</p>`,
 idea:`<p>An unused index costs time with every insert, so the wish to drop it is reasonable. The step before it is to run EXPLAIN on the fast queries too.</p>`}),
ch8bq_x(57,6,{
 prompt:`<p>Reading has 900 million rows from 40,000 stations. It is divided into partitions by ranges of ReadingDate, and it has one index by hand, on StationCode. Which query still has to read the whole table?</p>`,
 o:[`The highest temperature of station 7 in all years`,`The highest temperature of all stations in March 2025`,`The highest temperature of station 7 in March 2025`,`The highest temperature that any station has ever measured`],a:3,
 miss:{0:{why:`The condition names StationCode, and few rows belong to one of 40,000 stations. The index leads straight to them.`,tag:'index-low-hit-ratio'},1:{why:`The condition names ReadingDate, so the database reads one partition and leaves the others alone.`,tag:'partition-condition'},2:{why:`This query can use either of the two, the station by the index and the month by the partition.`,tag:'partition-condition'}},
 why:`<p>This query has no condition, so every row could hold the highest value. No partition can be left out, and the index on StationCode knows nothing about temperatures.</p>`,
 idea:`<p>An index and a partition help in the same way: they let the database leave something out. Both need a WHERE clause that names their column. Here only an index on Temperature would help, since the highest value stands at its end.</p>`}),
ch8bq_x(38,6,{
 prompt:`<p>Member has 800 rows. A query counts the members of each city with <code>GROUP BY CityCode</code>. Before an index was created, EXPLAIN showed key NULL and rows 800. After <code>CREATE INDEX CityIndex ON Member (CityCode);</code> it shows key CityIndex and rows 800. How do you read the new result?</p>`,
 o:['The rows are read through the index, in the order of the cities.','The index is useless, because rows is as high as before.','It is still a table scan, because all 800 rows are read.','The query returns 800 rows, one for each index entry.'],a:0,
 miss:{1:{why:`This query counts everybody, so no index can lower the number. What changed is the order in which the rows arrive.`,tag:'rows-must-fall'},2:{why:`A table scan has NULL under key. Here key names CityIndex.`,tag:'possible-keys-vs-key'},3:{why:`rows is the number of rows read. The result has one row for each city.`,tag:'rows-read-vs-found'}},
 why:`<p>key shows that CityIndex was selected. All 800 rows are still needed for the count, but the members of one city now come one after another, so each group is found quickly. The lab shows the same with the rating of films.</p>`,
 idea:`<p>Fewer rows are not the only gain. To count coins by value you must touch every coin in any case, and it is still much easier if they lie sorted.</p>`})
);
/* after the news that the exam has no calculations (2026-12-23): what the formulas mean. The last four are calculation questions that stood in the mock exam and the quick checks. */
QB.push(
ch8bq_x(52,1,{
 prompt:`<p>A dense index has a fan-out of 400 and three levels, and its top block holds only a few entries. The table doubles. What happens to the number of levels, and what happens to a binary search of the bottom level?</p>`,
 o:[`There are four levels, and the binary search may need one more read.`,`There are still three levels, and the binary search needs twice as many reads.`,`There are still three levels, and the binary search may need one more read.`,`There are six levels, and the binary search needs twice as many reads.`],a:2,
 miss:{0:{why:`One more for each doubling is the rule of halving. A new level comes only when the top block is full, and it has room for hundreds of entries.`,tag:'level-per-doubling'},1:{why:`The bottom level has twice the blocks, but the first read throws one half away.`,tag:'halving-vs-scan'},3:{why:`Neither grows in step with the table. That would be a scan.`,tag:'halving-vs-scan'}},
 why:`<p>Twice the rows need about twice the entries on each level, and the top block has plenty of room for a few more. In a binary search each read removes one half, so the added half costs one read.</p>`,
 idea:`<p>Both numbers are logarithms, but with different bases. Base 2 adds one for each doubling. With a fan-out of 400 the table must become hundreds of times larger before one more level is certain.</p>`}),
ch8bq_x(53,1,{
 prompt:`<p>Two tables are sorted on their key and have the same number of rows, but the rows of the second are ten times as long. Each table has two multi-level indexes on the key, one dense and one sparse. All entries have the same length. Which index has a larger bottom level for the second table than for the first?</p>`,
 o:[`Only the dense one, because it has an entry for every row`,`Only the sparse one, because there are more table blocks to list`,`Both, because a larger table needs a larger index`,`Neither, because both tables have the same number of rows`],a:1,
 miss:{0:{why:`It does, and the number of rows is the same in both tables. So its size does not change.`,tag:'dense-lists-rows'},2:{why:`An index does not store the rows. Its size depends on how many things it lists, and for the dense one that is the rows.`,tag:'entry-independent-of-row'},3:{why:`This is right for the dense index. The sparse one lists blocks, and longer rows fill more of them.`,tag:'sparse-lists-blocks'}},
 why:`<p>A dense bottom level lists rows, and their number is equal. A sparse one lists table blocks. Fewer long rows fit in a block, so the second table has more blocks and its sparse index more entries.</p>`,
 idea:`<p>The two formulas say the same thing. The number of rows alone stands in one of them, and rows divided by rows per block in the other. The length of a row matters only in the second.</p>`}),
ch8bq_x(54,2,{
 prompt:`<p>An index on a unique column has three levels, and the upper two are in main memory. A query asks for a value that does not exist in the table. How many blocks come from storage if the bottom level is dense, and how many if it is sparse?</p>`,
 o:[`2 if it is dense, 1 if it is sparse`,`2 in both cases`,`1 in both cases`,`1 if it is dense, 2 if it is sparse`],a:3,
 miss:{0:{why:`It is the other way round. The dense level lists every value, so it can say no by itself.`,tag:'dense-sparse-swapped'},1:{why:`This is the count for a value that exists. In a dense bottom level a missing value is noticed before the table is read.`,tag:'missing-value-dense'},2:{why:`A sparse level lists only the first value of each block. Whether the value exists can be seen only in the table block.`,tag:'missing-value-sparse'}},
 why:`<p>In both cases the bottom block must be fetched. If it is dense and the value is not in it, no row has this value, and the search is over. If it is sparse, it only names the block where the value would be, and that block has to be read.</p>`,
 idea:`<p>A dense index can answer whether a value exists without touching the table. A sparse index is smaller, and this is one of the things it gives up.</p>`}),
ch8bq_x(42,2,{
 prompt:`<p>A table grows until it is a hundred times as large, and its indexes grow with it. For which ways of finding one row does the largest number of blocks also grow about a hundred times?</p>`,
 o:[`Table scan and index scan`,`Table scan only`,`Binary search and multi-level search`,`All four ways`],a:0,
 miss:{1:{why:`A dense index grows with the table, and an index scan may have to read all of it.`,tag:'index-scan-constant'},
  2:{why:`These two skip most of the blocks. A hundred times more data costs them only a few more reads.`,tag:'log-grows-slowly'},
  3:{why:`This would be true if every way passed all the blocks. A logarithm counts steps, and steps grow slowly.`,tag:'log-grows-slowly'}},
 why:`<p>Both scans pass the blocks one after another, so their work grows as fast as the data. The other two throw away a large part with each read, and a few more reads are enough for the new data.</p>`,
 idea:`<p>For a small table all ways are fast. The question is which one is still fast after some years of growth.</p>`}),
ch8bq_x(43,1,{
 prompt:`<p>An index block holds 100 entries and a table block holds 20 rows. All blocks are full. For which number of rows does a dense multi-level index have four levels and a sparse one only three?</p>`,
 o:[`40,000,000`,`15,000,000`,`900,000`,`150,000`],a:1,
 miss:{0:{why:`The sparse index must list 2,000,000 table blocks. That is more than 1,000,000, so it needs four levels too.`,tag:'dense-for-sparse'},
  2:{why:`Three levels of 100 can list 1,000,000 rows, so the dense index needs only three here.`,tag:'level-count'},
  3:{why:`The dense index has three levels, and the sparse one lists 7,500 blocks in two.`,tag:'level-count'}},
 why:`<p>Three levels can list 100 × 100 × 100 = 1,000,000 things. The dense index lists 15,000,000 rows and needs a fourth level. The sparse one lists 15,000,000 / 20 = 750,000 blocks, and three levels are enough.</p>`,
 idea:`<p>Compare what each bottom level lists with the powers of the fan-out.</p>`}),
ch8bq_x(44,1,{
 prompt:`<p>A table has 30,000,000 rows and is sorted on OrderID, with 40 rows in each table block. An index block holds 250 entries. Which expression, rounded up, gives the number of levels of a <b>sparse</b> multi-level index on OrderID?</p>`,
 o:[`log<sub>250</sub> 750,000`,`log<sub>250</sub> 30,000,000`,`log<sub>2</sub> 120,000`,`log<sub>250</sub> 3,000`],a:0,
 miss:{1:{why:`This lists every row, which is the dense index.`,tag:'dense-for-sparse'},
  2:{why:`This is a binary search of a dense single-level index, which has 120,000 blocks. It counts halvings, not levels.`,tag:'binary-for-tree'},
  3:{why:`3,000 is the number of blocks in the bottom level. The formula needs what this level lists, so one level would be missing.`,tag:'blocks-for-entries'}},
 why:`<p>A sparse bottom level has one entry for each table block, and 30,000,000 / 40 is 750,000. Every level divides by the fan-out of 250. The result is 2.5, so three levels.</p>`,
 idea:`<p>Base: the fan-out. Number: what the bottom level lists.</p>`}),
ch8bq_x(45,1,{
 prompt:`<p>A table has 4 million rows with 50 rows in each block. An index block holds 200 entries. How many levels does a dense index have, and how many does a sparse one have?</p>`,
 o:[`Dense 3, sparse 3`,`Dense 3, sparse 2`,`Dense 2, sparse 3`,`Dense 4, sparse 3`],a:0,
 miss:{1:{why:`400 bottom blocks need 400 entries above them, and one block holds only 200. So there are 2 blocks on that level and one more above.`,tag:'blocks-above-forgotten'},
  2:{why:`A sparse index lists fewer things, so it can never need more levels than a dense one.`,tag:'dense-for-sparse'},
  3:{why:`log to the base 200 of 4,000,000 is 2.87, which rounds up to 3.`,tag:'log-round-up'}},
 why:`<p>Dense: 4,000,000 entries fill 20,000 blocks, then 100, then 1, so 3 levels. Sparse: 80,000 table blocks give 80,000 entries in 400 blocks, then 2 blocks, then 1. That is also 3 levels.</p>`,
 idea:`<p>Decide first what the bottom level lists, rows or table blocks. Only then does the fan-out matter.</p>`}),
ch8bq_x(46,2,{
 prompt:`<p>A dense single-level index has 1,024 blocks with 100 entries in each. What is the largest number of blocks a binary search reads to fetch one row, counting the table block?</p>`,
 o:[`4`,`10`,`11`,`18`],a:2,
 miss:{0:{why:`That is a multi-level search: log to the base 100 of 102,400 rows is 3 after rounding, plus the table block.`,tag:'tree-for-binary'},
  1:{why:`The table block is missing.`,tag:'table-block-forgotten'},
  3:{why:`That is log₂ of the 102,400 entries with a table block added. The search halves blocks, not entries.`,tag:'entries-for-blocks'}},
 why:`<p>1,024 blocks can be halved 10 times, so 10 index blocks. The pointer then leads to one table block, which makes 11.</p>`,
 idea:`<p>A binary search halves blocks, because a block is the smallest thing that is read. The row itself lies in the table, so one more block always follows.</p>`})
);
