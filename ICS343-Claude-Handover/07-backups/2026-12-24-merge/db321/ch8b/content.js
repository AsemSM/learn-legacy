/* ICS 321 Chapter 8B. Slide ids are stable, never rename them. Figures: systems/db-store, set up in widgets.js. */
var LESSON={name:'Multi-level indexes and tuning',
  sections:['Start','Levels of an index','Blocks a query reads','Splits and balance','B-tree and B+tree','Physical design','EXPLAIN and tuning'],
  keyPoints:[
   'A multi-level index is an index on an index, up to a top level of one block. A search reads one block on each level.',
   'Fan-out is the number of entries in an index block. Each level is that many times smaller than the one below, so a few levels are enough.',
   'Only the bottom level can be dense. All levels above it are sparse.',
   'Full blocks split upwards and new levels appear at the top, so every branch keeps the same length.',
   'B+tree: all values and table pointers at the bottom. B-tree: each value once, with table pointers at any level.',
   'Physical design changes how fast a result comes, never the result. EXPLAIN shows how a query will run.'],
  reading:'Chapter 8 of the course zyBook, sections 8.4 to 8.6'};
function ch8b_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch8b_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch8b_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch8b_f(id){return '<div class="ch8b-fig" id="ch8b-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Chapter 8B',h:'An index for the index',hero:true,
 idea:ch8b_p(
  'A binary search of a large index reads 15 index blocks to find one row, and it uses the 400 entries of each block only to ask: before or after?',
  'The letters on the edge of a dictionary are a much smaller index that takes you to the right part at once. We put such an index on top of our index, and another on top of that, until the highest one fits in a single block. Then a search walks down, and <b>the 15 reads become 3.</b>'),
 b:ch8b_f('start'),after:'ch8b_start'},

{id:'multi-level',s:1,t:'Levels of an index',h:'Walk down from the top block',
 idea:ch8b_p(
  'Flight is sorted by airport, so the bottom level of its index is sparse, with one entry for each table block. The level above has one entry for each <b>block of the bottom level</b>. Together they form a '+ch8b_t('multi-level index')+'.',
  'To find FRA, the database reads the '+ch8b_l('top block','lv:1')+' first. FRA comes after ATL and before MIN, so it follows the pointer next to ATL. It reads one block on each level like this, and then the table block.',
  'Above the bottom every level is sparse, because an index level is itself a sorted list and one entry for each of its blocks is enough. The bottom level can be sparse only if the table is sorted on this column, and otherwise <b>the bottom level must be dense</b>.',
  'Levels are counted from the top, so level 1 is the single top block. The table is not a level.'),
 b:ch8b_f('multi'),after:'ch8b_multi',
 key:'The bottom is sparse for a primary index and dense for a secondary one.'},

{id:'fan-out',s:1,t:'Levels of an index',h:'Each level is hundreds of times smaller',
 idea:ch8b_p(
  'How many levels an index needs depends on its '+ch8b_t('fan-out')+', the number of index entries in one block. With blocks of 4,000 bytes and entries of 10 bytes, it is 400.',
  'One index block can then point to 400 blocks below it, so <b>each level is 400 times smaller</b> than the level under it. For 10 million rows, a dense bottom level fills 25,000 blocks, the level above 63 blocks, and the next only one. That is the top, so there are <b>3 levels</b>.',
  'The book writes this as a logarithm, which tells how many times you can divide by a number until one is left. Each division is one level:',
  '<b>dense: levels = log<sub>fan-out</sub> (rows)</b>',
  '<b>sparse: levels = log<sub>fan-out</sub> (rows ÷ rows per block)</b>',
  'The brackets hold <b>what the bottom level must list</b>: every row if dense, every table block if sparse. Both results are rounded up, so 2.69 here means 3 levels.'),
 b:ch8b_f('levels'),after:'ch8b_levels',
 key:'A larger fan-out makes each level smaller, so fewer levels are needed.'},

{id:'few-levels',s:1,t:'Levels of an index',h:'A thousand times more rows, one or two more levels',
 idea:ch8b_p(
  'An index gets new levels very slowly. With 400 entries in each index block (a fan-out of 400), a dense index has 3 levels for 1 million rows and only 4 for 1 billion.',
  'If the entries are long and only 100 fit in a block, the same tables need 3 and 5 levels. So a short indexed column gives a flatter index.',
  'A sparse index lists less, but <b>rounding up can hide the difference.</b> With a fan-out of 100 and 20 rows in a table block, both kinds have 3 levels at 1 million rows. So a sparse index has fewer levels than a dense one or the same number, never more. Dense indexes usually have four levels or less, sparse ones three or less.'),
 b:ch8b_f('few'),after:'ch8b_few',
 key:'Longer entries lower the fan-out and can add a level.'},

{id:'q-levels',s:1,t:'Check · Levels of an index',h:'A short column or a long one?',
 src:'Written for this deck',
 q:'A table gets two dense multi-level indexes with the same block size. One is on a short code, the other on a long email address. What do you know about them?',
 o:['The email index has the smaller fan-out, and it may need more levels.','The email index has the smaller fan-out, so it must need more levels.','Both have the same number of levels, because both list every row.','The code index has the smaller fan-out, because its entries are shorter.'],a:0,
 hint:'How many entries fit in one block in each case? And what does rounding up do to a small difference?',
 why:'Long entries take more space, so fewer fit in a block and each level shrinks less. That can add a level. But levels are whole numbers, and a smaller fan-out often still ends at the same number.',
 whyNot:{1:'It can, but it need not. If three levels have enough room for both, both have three.',2:'They list the same number of rows, but the fan-out decides how fast the levels become smaller.',3:'It is the other way round. Shorter entries mean that more of them fit in a block, and that is a larger fan-out.'}},

{id:'reads',s:2,t:'Blocks a query reads',h:'Four ways to find one row',
 idea:ch8b_p(
  'A query looks for one value among 10 million rows of 100 bytes, in 250,000 blocks of 4,000 bytes. Index entries have 10 bytes. In the worst case, the ways of searching differ in <b>how much one read lets you skip</b>.',
  'A <b>table scan</b> skips nothing and may read all 250,000 table blocks. An <b>index scan</b> skips nothing either, but it reads only 25,000 index blocks. A <b>binary search</b> of the index skips half of what is left with each read, so it needs 15 index blocks. A <b>multi-level search</b> keeps only one part in 400 with each read, so it needs 3.',
  'You can recognise the book’s formulas by what they count. Rows divided by rows per block is the number of table blocks, so that alone is the table scan. A logarithm with the base 2 halves the index <b>blocks</b>, so it is the binary search. A logarithm with the base fan-out walks down the levels, and it holds the number of <b>rows</b> if the index is dense or the number of <b>table blocks</b> if it is sparse.'),
 b:ch8b_f('cost'),after:'ch8b_cost',
 key:'An index only tells you where the row is, so every formula that uses one ends with the table blocks still to be read.'},

{id:'top-in-memory',s:2,t:'Blocks a query reads',h:'Often only one index block comes from the disk',
 idea:ch8b_p(
  'Our index has levels of 1, 63 and 25,000 blocks. Every search passes through the two upper levels, and together they have only 64 blocks, a quarter of a megabyte, so the database keeps them in main memory.',
  'Only the bottom block and then the table block come from storage. <b>The search reads 3 index blocks, but only one of them from the disk</b>, and a question may ask for either number. This is why databases commonly use multi-level indexes and rarely single-level ones.',
  'If a query asks for THR or VAA, the database walks down once for each value, and blocks that both walks share are read once.'),
 b:ch8b_f('memory'),after:'ch8b_memory',
 key:'Upper levels stay in memory.'},

{id:'q-reads',s:2,t:'Check · Blocks a query reads',h:'The table grows',
 src:'Written for this deck',
 q:'A table and its dense single-level index become twice as large. A query looks for one value. How does the largest number of index blocks it reads change?',
 o:['It doubles for an index scan and for a binary search.','It grows by one for an index scan and for a binary search.','It doubles for an index scan and grows by one for a binary search.','It grows by one for an index scan and doubles for a binary search.'],a:2,
 hint:'How much of the index does one read let you skip in each case?',
 why:'An index scan may have to pass every block, so twice the blocks are twice the reads. In a binary search the first read already throws away half, and what is left is as large as the old index.',
 whyNot:{0:'A binary search does not pass the blocks one by one. One halving removes everything that was added.',1:'An index scan skips nothing, so all the new blocks may have to be read as well.',3:'This is the wrong way round. The scan goes through every block, and the binary search halves them.'}},

{id:'grow',s:3,t:'Splits and balance',h:'A split travels upwards',
 idea:ch8b_p(
  'Insert a flight from FSK into the figure. Its table block is full, so it splits, and a sparse index needs an entry for the new block. The bottom-level block for that entry is also full, so <b>this block splits too</b> and needs an entry one level higher.',
  'There the top block splits as well. But a search needs one place to start, so the database adds a new level with two entries above the two halves.',
  'Most inserts stop much earlier. If the table block has room, a sparse index does not change at all. A dense index gets a new entry with every insert, but its block may have room. A new level appears only when <b>every index block on the path is full</b>, and with a sparse index the table block as well.'),
 b:ch8b_f('grow'),after:'ch8b_grow',
 key:'A full block splits and sends one entry up.'},

{id:'balanced',s:3,t:'Splits and balance',h:'Why the new level is at the top',
 idea:ch8b_p(
  'A '+ch8b_t('branch')+' of an index is a path from the top block to a bottom block. If a full block got its new block below it, that branch would be longer than the others and some searches would read more blocks. Such an index is <b>imbalanced</b>, and nobody could say in advance how long a query takes.',
  'A level added at the top makes <b>all branches longer by one at the same time</b>, so the index stays '+ch8b_t('balanced')+'.',
  'After deletes, blocks that are too empty are merged, which removes an entry one level higher. If this reaches the top, the highest level can disappear, again for all branches.',
  'An update of an indexed value is a delete followed by an insert. The insert may use the space just left, so an update rarely adds a level.'),
 b:ch8b_f('balanced'),after:'ch8b_balanced',
 key:'Levels are added and removed only at the top.'},

{id:'q-split',s:3,t:'Check · Splits and balance',h:'An index without free space',
 src:'Written for this deck',
 q:'A sparse multi-level index has no free space in any of its blocks. A row is inserted into a table block that still has room for two rows. What happens to the index?',
 o:['Nothing changes in it.','The bottom block splits, and the split travels to the top.','A new entry is added to the bottom level only.','A new level is added at the top.'],a:0,
 hint:'What does one entry of a sparse index stand for?',
 why:'An entry stands for a table block, and no new table block was needed. So the index has nothing to add, however full it is.',
 whyNot:{1:'This would happen to a dense index, where each new row needs an entry.',2:'A new entry is needed only when a table block splits.',3:'That needs a new entry at the bottom first, and there is none.'}},

{id:'b-trees',s:4,t:'B-tree and B+tree',h:'Is a value stored once or twice?',
 idea:ch8b_p(
  'In the figure, MIN stands in the top level of the index and again in the bottom level. A '+ch8b_t('B-tree')+' does not keep this second copy. A value in a higher level has its table pointer right there, so the index is more compact, and a search for MIN can stop at the top. For other values, a pointer between two values leads down.',
  'In a '+ch8b_t('B+tree')+' every value appears in the bottom level, and <b>only the bottom level points to the table</b>. The higher levels just show the way. So the bottom level is a complete sorted index that can be scanned from left to right by itself. And a table pointer never has to move to another level when rows are inserted or deleted, which can happen in a B-tree and is hard to program.',
  'That is why most databases use B+trees. But people often say “B-tree” and <b>mean a B+tree</b>, and MySQL also writes BTREE for its B+trees.'),
 b:ch8b_f('btree'),after:'ch8b_btree',
 key:'B-tree: table pointers at any level. B+tree: only at the bottom.'},

{id:'q-btree',s:4,t:'Check · B-tree and B+tree',h:'All flights in airport order',
 src:'Written for this deck',
 q:'A report reads all airports in order by moving through the bottom level of the index only. For which index does this give a complete list?',
 o:['A B-tree, because its values are not repeated.','A B+tree, because every value is in the bottom level.','Both, because both are sorted and balanced.','Neither, because the top level is needed to find the order.'],a:1,
 hint:'Take a value that stands in the top level. Is it also at the bottom?',
 why:'In a B+tree the bottom level holds every indexed value. In a B-tree the values from the higher levels, such as MIN, would be missing.',
 whyNot:{0:'Exactly because they are not repeated, some values stand only in a higher level.',2:'Both are sorted and balanced, but only one is complete at the bottom.',3:'The bottom level is itself sorted, so its order needs no help.'}},

{id:'physical',s:5,t:'Physical design',h:'Same answers, different speed',
 idea:ch8b_p(
  'Choosing table structures and indexes is '+ch8b_t('physical design')+'. It comes after logical design, which decided the tables, columns and keys in Chapters 6 and 7.',
  'To separate the two, ask whether the choice can change the <b>result</b> of a query. UNIQUE can, because it refuses certain rows, so it is logical design, like primary and foreign keys. An index or a table structure only changes the speed, so it is physical design.',
  'What you may choose depends on the '+ch8b_t('storage engine')+', the part of a database system that reads and writes the storage. MySQL lets you choose one. <b>InnoDB</b> is the default, with full support for transactions, foreign keys and locking. <b>MyISAM</b> supports these only in a limited way and is common for analytic databases with few updates. <b>MEMORY</b> keeps all data in main memory and also has hash indexes.',
  'InnoDB has heap and sorted tables but no hash tables or clusters, and only B+tree indexes. Oracle Database has all four table structures.'),
 b:ch8b_f('physical'),after:'ch8b_physical',
 key:'Physical design changes only the speed, never the result.'},

{id:'create-index',s:5,t:'Physical design',h:'Which indexes already exist?',
 idea:ch8b_p(
  'In MySQL with InnoDB, some indexes exist before you create any. A table with a primary key is stored as a sorted table and gets a <b>primary index</b> on that key. Each foreign key gets a <b>secondary index</b>, because joins search on it. A table without a primary key is a heap.',
  'You create other secondary indexes yourself:',
  '<pre class="code" data-lang="sql">CREATE INDEX PostalCodeIndex\nON Address (PostalCode);</pre>',
  'DROP INDEX PostalCodeIndex ON Address removes it, and SHOW INDEX FROM Address lists what exists. An index over several columns is a '+ch8b_t('composite index')+', and its columns stand in one pair of brackets, separated by commas.',
  'CREATE TABLE is part of the SQL standard, but CREATE INDEX is not, since it is physical design. Still, most databases write it in a similar way.'),
 b:ch8b_f('create'),after:'ch8b_create',
 key:'InnoDB indexes primary and foreign keys by itself.'},

{id:'show-index',s:5,t:'Physical design',h:'Reading the result of SHOW INDEX',
 idea:ch8b_p(
  'SHOW INDEX returns <b>one row for each column of each index</b>. An index on (FlightNumber, AirlineName) therefore takes two rows with the same '+ch8b_l('Key_name','c:Key_name')+'. Column_name tells which column a row is about, and '+ch8b_l('Seq_in_index','c:Seq_in_index')+' gives its position in the index, 1 or 2.',
  ch8b_l('Cardinality','c:Cardinality')+' is the number of different values in the column, not the cardinality of Chapter 6. Address has 603 rows, so the unique AddressID has cardinality 603, but CityID has only 99.',
  ch8b_l('Non_unique','c:Non_unique')+' is worded as a negative, so read it slowly. <b>0 means unique</b>, as for the primary key, and 1 means that values may repeat.',
  'The Null column says YES if the column may hold NULL and is empty if not. Index_type is always BTREE with InnoDB.'),
 b:ch8b_f('show'),after:'ch8b_show',
 key:'An index over two columns takes two rows. Non_unique 0 means unique.'},

{id:'q-show',s:5,t:'Check · Physical design',h:'Counting rows of SHOW INDEX',
 src:'Written for this deck',
 q:'With InnoDB, Loan has the primary key LoanID and one foreign key, MemberID. Somebody runs CREATE INDEX DateIndex ON Loan (LoanDate, BranchCode). How many rows does SHOW INDEX FROM Loan return?',
 o:['1','2','3','4'],a:3,
 hint:'Which indexes exist without anybody creating them? And what does one row stand for?',
 why:'The primary key and the foreign key each have an automatic index with one column, which gives two rows. DateIndex has two columns and gives two more.',
 whyNot:{0:'That counts only the index created by hand, and as one row.',1:'Those are the two rows of DateIndex. The automatic indexes are missing.',2:'There are three indexes, but the result has a row for each column.'}},

{id:'explain',s:6,t:'EXPLAIN and tuning',h:'Ask the database how it will run a query',
 idea:ch8b_p(
  'Put EXPLAIN in front of a query, and the database shows its plan, one row for each table. It tells you whether an index is used.',
  ch8b_l('key','c:key')+' names the index the database has chosen, and <b>NULL means a table scan</b>. '+ch8b_l('possible_keys','c:possible_keys')+' lists all the indexes that could be used. Address has two, but key is NULL, so the database refused both.',
  'The reason is that '+ch8b_l('rows','c:rows')+' estimates 603 rows to read, and '+ch8b_l('filtered','c:filtered')+' says that 33.3 percent of them pass the WHERE clause, a postal code above 40000. This is a high hit ratio, because those rows are spread over nearly all blocks, so a scan is cheaper than an index.',
  'For City, the column ref shows that it is searched with the value of Address.CityID. The primary index finds the one city of each address, so rows is 1 and filtered is 100.'),
 b:ch8b_f('explain'),after:'ch8b_explain',
 key:'possible_keys could be used, key is used. filtered is the percent of the read rows that pass.'},

{id:'explain-type',s:6,t:'EXPLAIN and tuning',h:'The columns type and select_type',
 idea:ch8b_p(
  'In EXPLAIN, '+ch8b_l('type','c:type')+' says how the rows of a table are found. From the best to the worst, <b>const</b> is one row at most, once for the whole query, as in a search by primary key. <b>eq_ref</b> is one row for <i>every</i> row from the other table, typical when a join uses a primary key. <b>range</b> compares the column with constants by BETWEEN, LIKE or IN. <b>ALL</b> scans the whole table.',
  ch8b_l('select_type','c:select_type')+' says which part of the statement the row belongs to. A query without another query inside it is <b>SIMPLE</b>, also when it joins several tables. In a nested query the outer SELECT is <b>PRIMARY</b> and the inner one is <b>SUBQUERY</b>.'),
 b:ch8b_f('type'),after:'ch8b_type',
 key:'select_type PRIMARY is an outer query and has nothing to do with a primary key. In the column key, PRIMARY is the index on the primary key.'},

{id:'tuning',s:6,t:'EXPLAIN and tuning',h:'From a slow query to a new index',
 idea:ch8b_p(
  'Physical design with InnoDB goes in five steps. First come the indexes on primary and foreign keys, which InnoDB creates by itself. Second, look in the <b>slow query log</b>, a file where MySQL records the queries that take long. Third, run EXPLAIN on them.',
  'For a slow query on the city Aurora, EXPLAIN shows key NULL, rows 600, filtered 10. Most of the rows read are thrown away. <b>A high rows value with a low filtered value is the sign of a missing index.</b> So the fourth step is an index on the column in the WHERE clause. After CREATE INDEX CityNameIndex ON City (CityName), key shows the new index and rows is 1.',
  'Drop an index that no query uses, because it slows every insert. It never slows a SELECT, since the database can ignore it. But check the fast queries too, because the index may be why they are fast.',
  'The fifth step is for very large tables. If a query is still slow, split the table into '+ch8b_t('partitions','partition')+', parts that are stored separately, often by ranges of a column. This helps when the slow queries need only a small part of the rows and their WHERE clause names that column.'),
 b:ch8b_f('tuning'),after:'ch8b_tuning',
 key:'Slow query log, EXPLAIN, then an index, and partitions last.'},

{id:'lab',s:6,t:'EXPLAIN and tuning',h:'An index can help without reading fewer rows',
 idea:ch8b_p(
  'In a table of 1,000 films, one query looks for the title ALONE TRIP. With an index on title, EXPLAIN gives key idx_title and rows 1. Without it, key is NULL and rows is 1,000, but the result is the same film.',
  'Another query counts the films of each rating, SELECT rating, count(*) FROM film GROUP BY rating. Again rows is 1,000 without an index. With idx_rating, key shows the index, but <b>rows is still 1,000</b>, because every film must be counted.',
  'The index still helps, because through it the rows arrive in the order of their rating, and each group can be counted as it passes. A table scan is usually better when most rows are needed, but this index is used for its order.'),
 b:ch8b_f('lab'),after:'ch8b_lab',
 key:'For WHERE an index can lower rows, for GROUP BY it gives the order.'},

{id:'q-explain',s:6,t:'Check · EXPLAIN and tuning',h:'What does this plan say?',
 qfig:ch8b_f('qexplain'),qafter:'ch8b_qexplain',src:'Written for this deck',
 q:'The figure shows EXPLAIN for a query on Orders. What is the best conclusion?',
 o:['An index on the WHERE column is missing, since key is NULL.','The index exists, but the database prefers a table scan because most rows are needed.','The index is used, because it appears in possible_keys.','The query is slow because 85 percent of the rows are thrown away.'],a:1,
 hint:'Compare the two columns with index names, then look at filtered.',
 why:'possible_keys names an index and key is NULL, so it was considered and refused. With 85 percent of the rows kept, the hit ratio is high, and a table scan is the better plan.',
 whyNot:{0:'possible_keys shows that an index is there.',2:'possible_keys lists candidates. Only key says what is used.',3:'filtered gives the share that is kept, not the share thrown away.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
