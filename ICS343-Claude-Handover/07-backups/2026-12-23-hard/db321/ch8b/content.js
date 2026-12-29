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
  'The last chapter ended with a binary search that reads 15 index blocks to find one row. Each of those blocks holds 400 entries, and the search used every block for one small question: before or after?',
  'Think of a large dictionary. Nobody opens it in the middle and halves it. You look at the letters on the edge of the pages, which take you to the right part at once. Those letters are a second, much smaller index that points into the first.',
  'We will put such an index on top of our index, and another on top of that, until the highest one fits in a single block. Then a search simply walks down. <b>The 15 reads become 3.</b>'),
 b:ch8b_f('start'),after:'ch8b_start'},

{id:'multi-level',s:1,t:'Levels of an index',h:'Walk down from the top block',
 idea:ch8b_p(
  'In the figure, Flight is sorted by airport, and the bottom level of the index has one entry for each table block. It is the sparse index you already know. The level above has one entry for each <b>block of the bottom level</b>, and it fits in one block. Together they form a '+ch8b_t('multi-level index')+'.',
  'Look for FRA. The database reads the '+ch8b_l('top block','lv:1')+' first. It holds ATL, MIN and SEA. FRA comes after ATL and before MIN, so we follow the pointer next to ATL. In the bottom block FRA comes after FLL and before GRB, so the pointer next to FLL leads to the table block. One block on each level, and then the table block.',
  'Must the levels be sparse? Above the bottom, always. An index level is itself a sorted list, so one entry for each block of it is enough. The bottom level is different, because it points into the table. If the table is sorted on this column, it can be sparse. If not, <b>the bottom level must be dense</b>.',
  'Levels are counted from the top, so level 1 is the single top block. The table is not a level.'),
 b:ch8b_f('multi'),after:'ch8b_multi',
 key:'Above the bottom every level is sparse. The bottom is sparse for a primary index and dense for a secondary one.'},

{id:'fan-out',s:1,t:'Levels of an index',h:'Each level is hundreds of times smaller',
 idea:ch8b_p(
  'How many levels does a large table need? Fewer than most people guess. The number that decides is the '+ch8b_t('fan-out')+', the number of index entries in one block. With blocks of 4,000 bytes and entries of 10 bytes, the fan-out is 400.',
  'A fan-out of 400 means that one index block can point to 400 blocks below it. So <b>each level is 400 times smaller</b> than the level under it. Take 10 million rows and a dense bottom level. Its 10 million entries fill 25,000 blocks. The level above needs one entry for each of these blocks, and 63 blocks are enough. The next needs 63 entries, and they fit in one block. That is the top, so there are <b>3 levels</b>.',
  'The book writes this walk to the top as a logarithm. A logarithm answers the question “how many times can I divide by this number until one is left?”, and here each division is one level:',
  '<b>dense: levels = log<sub>fan-out</sub> (rows)</b>',
  '<b>sparse: levels = log<sub>fan-out</sub> (rows ÷ rows per block)</b>',
  'The small number is the fan-out in both, because it says how much smaller each level gets. The number in brackets is <b>what the bottom level must list</b>: every row in a dense index, every table block in a sparse one. Both results are rounded up. Here the logarithm is 2.69, and since two levels are not enough, a third one is built.'),
 b:ch8b_f('levels'),after:'ch8b_levels',
 key:'Fan-out: the entries in one index block. The logarithm counts levels, starting from what the bottom level lists: rows if dense, table blocks if sparse.'},

{id:'few-levels',s:1,t:'Levels of an index',h:'A thousand times more rows, one or two more levels',
 idea:ch8b_p(
  'A logarithm grows very slowly, and here it works for us. With a fan-out of 400, a dense index on 1 million rows has 3 levels. On 1 billion rows it has 4. A table a thousand times larger costs one more read.',
  'A smaller fan-out means more levels. If an entry is long and only 100 fit in a block, the same two tables need 3 and 5 levels. So a short indexed column gives a flatter index.',
  'A sparse index has less to list, so it is sometimes one level lower, but not always. With a fan-out of 100 and 20 rows in a table block, both kinds have 3 levels at 1 million rows. <b>Rounding up hides the difference.</b> So a sparse index can have fewer levels than a dense one or the same number, and never more.',
  'Since a fan-out of some hundreds covers a billion rows in four levels, dense indexes usually have four levels or less, and sparse ones three or less.'),
 b:ch8b_f('few'),after:'ch8b_few',
 key:'More rows add levels very slowly. Longer entries lower the fan-out and can add a level.'},

{id:'q-levels',s:1,t:'Check · Levels of an index',h:'A short column or a long one?',
 src:'Written for this deck',
 q:'A table gets two dense multi-level indexes with the same block size. One is on a short code, the other on a long email address. What do you know about them?',
 o:['The email index has the smaller fan-out, and it may need more levels.','The email index has the smaller fan-out, so it must need more levels.','Both have the same number of levels, because both list every row.','The code index has the smaller fan-out, because its entries are shorter.'],a:0,
 hint:'How many entries fit in one block in each case? And what does rounding up do to a small difference?',
 why:'Long entries take more space, so fewer fit in a block and each level shrinks less. That can add a level. But levels are whole numbers, and a smaller fan-out often still ends at the same number.',
 whyNot:{1:'It can, but it need not. If three levels have enough room for both, both have three.',2:'They list the same number of rows, but the fan-out decides how fast the levels become smaller.',3:'It is the other way round. Shorter entries mean that more of them fit in a block, and that is a larger fan-out.'}},

{id:'reads',s:2,t:'Blocks a query reads',h:'Four ways to find one row',
 idea:ch8b_p(
  'We can now put all the ways of searching side by side. The table is the same as before: 10 million rows of 100 bytes in 250,000 blocks, with index entries of 10 bytes and blocks of 4,000 bytes. A query looks for one value, and we ask for the worst case.',
  'They differ in <b>how much one read lets you skip</b>. A <b>table scan</b> skips nothing and may read all 250,000 table blocks. An <b>index scan</b> skips nothing either, but its file is smaller, 25,000 index blocks. A <b>binary search</b> of the same index skips half of what is left with each read, so 15 index blocks are enough. A <b>multi-level search</b> keeps only one part in 400 with each read, and 3 index blocks are enough.',
  'The book gives a formula for each way, and you can recognise it by what it counts. Rows divided by rows per block is just the number of table blocks, so that is the table scan. A logarithm with the base 2 means halving, and what is halved are the index <b>blocks</b>, so that is the binary search. A logarithm with the base fan-out means walking down the levels. If the number of <b>rows</b> stands inside it, the index is dense. If the number of <b>table blocks</b> stands inside it, which is rows divided by rows per block, the index is sparse.',
  'An index only tells you where the row is. So every way that uses one still has to read the table blocks at the end, and each of these formulas ends with them.'),
 b:ch8b_f('cost'),after:'ch8b_cost',
 key:'Base 2: halving index blocks. Base fan-out: walking down levels, with rows inside if dense and table blocks if sparse. Then the table blocks.'},

{id:'top-in-memory',s:2,t:'Blocks a query reads',h:'Often only one index block comes from the disk',
 idea:ch8b_p(
  'Three reads are already few, but look at the sizes of the levels again: 1 block, 63 blocks and 25,000 blocks. The two upper levels together take 64 blocks, about a quarter of a megabyte, and every search passes through them.',
  'So the database keeps them in main memory. Then only the bottom block has to come from storage, and after it the table block. <b>The search reads 3 index blocks, but only one of them from the disk.</b> Read the question carefully, because it may ask for either number.',
  'This is why databases commonly use multi-level indexes and rarely single-level ones.',
  'Until now the query wanted one value. If it asks for THR or VAA, the database walks down once for each of them, and blocks that both walks share are read once.'),
 b:ch8b_f('memory'),after:'ch8b_memory',
 key:'The upper levels are small and stay in memory. A three-level search then reads one index block from storage.'},

{id:'q-reads',s:2,t:'Check · Blocks a query reads',h:'The table grows',
 src:'Written for this deck',
 q:'A table and its dense single-level index become twice as large. A query looks for one value. How does the largest number of index blocks it reads change?',
 o:['It doubles for an index scan and for a binary search.','It grows by one for an index scan and for a binary search.','It doubles for an index scan and grows by one for a binary search.','It grows by one for an index scan and doubles for a binary search.'],a:2,
 hint:'How much of the index does one read let you skip in each case?',
 why:'An index scan may have to pass every block, so twice the blocks are twice the reads. In a binary search the first read already throws away half, and what is left is as large as the old index.',
 whyNot:{0:'A binary search does not pass the blocks one by one. One halving removes everything that was added.',1:'An index scan skips nothing, so all the new blocks may have to be read as well.',3:'This is the wrong way round. The scan goes through every block, and the binary search halves them.'}},

{id:'grow',s:3,t:'Splits and balance',h:'A split travels upwards',
 idea:ch8b_p(
  'A table does not stay as it is. Insert a flight from FSK into the figure and follow what happens, step by step.',
  'Its place is in a table block that is full, so the block splits, as in every sorted table. The table now has one more block, and a sparse index needs an entry for it. That entry belongs in a bottom-level block which is also full, so <b>this block splits too</b>. Its new half needs an entry one level higher.',
  'There the same thing happens. The top block is full and splits, and now two blocks stand at the top. But a search needs one place to start, so the database adds a new level above them with two entries.',
  'Most inserts stop much earlier. If the table block has room, a sparse index does not change at all. A dense index gets a new entry with every insert, but it splits a block only when that block is full. So a new level appears only when <b>every index block on the path is full</b>, and with a sparse index the table block as well.'),
 b:ch8b_f('grow'),after:'ch8b_grow',
 key:'A full block splits and sends one entry up. Only if all levels are full does a new top level appear.'},

{id:'balanced',s:3,t:'Splits and balance',h:'Why the new level is at the top',
 idea:ch8b_p(
  'It may seem simpler to hang a new block under the full one, at the bottom. Then that branch would be longer than the others. (A '+ch8b_t('branch')+' is a path from the top block to a bottom block.) A search for FSK would read more blocks than a search for SEA, and nobody could say in advance how long a query takes. Such an index is <b>imbalanced</b>.',
  'A level added at the top makes <b>all branches longer by one at the same time</b>. They stay equal, and the index stays '+ch8b_t('balanced')+'.',
  'Deletes work in the other direction. Blocks that become too empty are merged, and a merge removes an entry one level higher. If it goes on to the top, the highest level can disappear, again for all branches at once.',
  'An update of an indexed value is a delete of the old value followed by an insert of the new one. The insert may use the space that the delete has just left, so an update rarely adds a level.'),
 b:ch8b_f('balanced'),after:'ch8b_balanced',
 key:'Levels are added and removed only at the top, so all branches keep the same length.'},

{id:'q-split',s:3,t:'Check · Splits and balance',h:'An index without free space',
 src:'Written for this deck',
 q:'A sparse multi-level index has no free space in any of its blocks. A row is inserted into a table block that still has room for two rows. What happens to the index?',
 o:['Nothing changes in it.','The bottom block splits, and the split travels to the top.','A new entry is added to the bottom level only.','A new level is added at the top.'],a:0,
 hint:'What does one entry of a sparse index stand for?',
 why:'An entry stands for a table block, and no new table block was needed. So the index has nothing to add, however full it is.',
 whyNot:{1:'This would happen to a dense index, where each new row needs an entry.',2:'A new entry is needed only when a table block splits.',3:'That needs a new entry at the bottom first, and there is none.'}},

{id:'b-trees',s:4,t:'B-tree and B+tree',h:'Is a value stored once or twice?',
 idea:ch8b_p(
  'Look at MIN in the index of this chapter. It stands in the top level and again in the bottom level. Is the second copy necessary?',
  'In a '+ch8b_t('B-tree')+' it is not kept. A value that appears in a higher level has its table pointer right there and is not repeated below. The index is more compact, and a search for MIN can stop at the top. For any other value, a pointer between two values of the top block leads down. In a '+ch8b_t('B+tree')+' every value appears in the bottom level, and <b>only the bottom level points to the table</b>. The higher levels just show the way.',
  'The repetition buys two things. The bottom level of a B+tree is a complete sorted index by itself, so it can be scanned from left to right without the levels above. And a table pointer never has to move from one level to another when rows are inserted or deleted, which in a B-tree can happen and is hard to program.',
  'That is why most databases use B+trees. One warning about names: people often say “B-tree” and <b>mean a B+tree</b>. MySQL does it too and writes BTREE for indexes that are B+trees.'),
 b:ch8b_f('btree'),after:'ch8b_btree',
 key:'B-tree: no repeats, table pointers at any level. B+tree: all values and all table pointers at the bottom.'},

{id:'q-btree',s:4,t:'Check · B-tree and B+tree',h:'All flights in airport order',
 src:'Written for this deck',
 q:'A report reads all airports in order by moving through the bottom level of the index only. For which index does this give a complete list?',
 o:['A B-tree, because its values are not repeated.','A B+tree, because every value is in the bottom level.','Both, because both are sorted and balanced.','Neither, because the top level is needed to find the order.'],a:1,
 hint:'Take a value that stands in the top level. Is it also at the bottom?',
 why:'In a B+tree the bottom level holds every indexed value. In a B-tree the values from the higher levels, such as MIN, would be missing.',
 whyNot:{0:'Exactly because they are not repeated, some values stand only in a higher level.',2:'Both are sorted and balanced, but only one is complete at the bottom.',3:'The bottom level is itself sorted, so its order needs no help.'}},

{id:'physical',s:5,t:'Physical design',h:'Same answers, different speed',
 idea:ch8b_p(
  'You now know table structures and indexes. Choosing them for a real database is '+ch8b_t('physical design')+'. It comes after logical design, which decided the tables, columns and keys in Chapters 6 and 7.',
  'One test separates the two. Ask whether the choice can change the <b>result</b> of a query. UNIQUE on a column can, because it refuses certain rows, so it belongs to logical design, as primary and foreign keys do. An index cannot. It only changes how fast the result comes, so it belongs to physical design, together with table structures.',
  'Which structures and indexes you may choose depends on the '+ch8b_t('storage engine')+', the part of a database system that reads and writes the storage. MySQL lets you choose one. <b>InnoDB</b> is the default, with full support for transactions, foreign keys and locking. <b>MyISAM</b> supports these only in a limited way and is common for analytic databases with few updates. <b>MEMORY</b> keeps all data in main memory.',
  'The engine sets the limits. InnoDB has heap and sorted tables but no hash tables or clusters, and only B+tree indexes. MEMORY also has hash indexes. Oracle Database has all four table structures.'),
 b:ch8b_f('physical'),after:'ch8b_physical',
 key:'Logical design can change what a query returns. Physical design changes only how fast.'},

{id:'create-index',s:5,t:'Physical design',h:'Which indexes already exist?',
 idea:ch8b_p(
  'Before you create an index in MySQL with InnoDB, know what is already there. A table with a primary key is stored as a sorted table, and it gets a <b>primary index</b> on that key by itself. Each foreign key gets a <b>secondary index</b>, because joins search on it. A table without a primary key is a heap.',
  'You create the others yourself. The name comes first, then the table and its columns:',
  '<pre class="code" data-lang="sql">CREATE INDEX PostalCodeIndex\nON Address (PostalCode);</pre>',
  'DROP INDEX PostalCodeIndex ON Address removes it again, and SHOW INDEX FROM Address lists what exists. An index over several columns is a '+ch8b_t('composite index')+', and its columns stand in one pair of brackets, separated by commas.',
  'CREATE TABLE is part of the SQL standard, but CREATE INDEX is not, since it is physical design. Most databases write it in much the same way all the same.'),
 b:ch8b_f('create'),after:'ch8b_create',
 key:'InnoDB indexes primary and foreign keys by itself. CREATE INDEX name ON table (columns) adds a secondary index.'},

{id:'show-index',s:5,t:'Physical design',h:'Reading the result of SHOW INDEX',
 idea:ch8b_p(
  'SHOW INDEX returns a table, and an exam can ask for any cell of it. It has <b>one row for each column of each index</b>, not one row for each index. An index on (FlightNumber, AirlineName) therefore takes two rows with the same name in '+ch8b_l('Key_name','c:Key_name')+', and Column_name tells which column each row is about. '+ch8b_l('Seq_in_index','c:Seq_in_index')+' is 1 for the first column and 2 for the second.',
  ch8b_l('Cardinality','c:Cardinality')+' is the number of different values in the column. It is not the cardinality of Chapter 6. The Address table has 603 rows, so AddressID, which is unique, has cardinality 603, and CityID has only 99.',
  ch8b_l('Non_unique','c:Non_unique')+' is worded as a negative, so read it slowly. <b>0 means unique</b>, and 1 means that values may repeat. The primary key has 0.',
  'The Null column says YES if the column may hold NULL and is empty if it may not. Index_type is always BTREE with InnoDB.'),
 b:ch8b_f('show'),after:'ch8b_show',
 key:'One row for each column of each index. Non_unique 0 means unique. Cardinality counts different values.'},

{id:'q-show',s:5,t:'Check · Physical design',h:'Counting rows of SHOW INDEX',
 src:'Written for this deck',
 q:'With InnoDB, Loan has the primary key LoanID and one foreign key, MemberID. Somebody runs CREATE INDEX DateIndex ON Loan (LoanDate, BranchCode). How many rows does SHOW INDEX FROM Loan return?',
 o:['1','2','3','4'],a:3,
 hint:'Which indexes exist without anybody creating them? And what does one row stand for?',
 why:'The primary key and the foreign key each have an automatic index with one column, which gives two rows. DateIndex has two columns and gives two more.',
 whyNot:{0:'That counts only the index created by hand, and as one row.',1:'Those are the two rows of DateIndex. The automatic indexes are missing.',2:'There are three indexes, but the result has a row for each column.'}},

{id:'explain',s:6,t:'EXPLAIN and tuning',h:'Ask the database how it will run a query',
 idea:ch8b_p(
  'You have an index and a slow query. Is the index used at all? Put the word EXPLAIN in front of the statement, and the database answers with its plan, one row for each table in the query.',
  'Read '+ch8b_l('key','c:key')+' first. It names the index the database has chosen, and <b>NULL means a table scan</b>. Its neighbour '+ch8b_l('possible_keys','c:possible_keys')+' lists all the indexes that could be used. In the figure Address has two possible indexes, but key is NULL. The database looked at them and refused both.',
  'Why? The query keeps the addresses with a postal code above 40000. '+ch8b_l('rows','c:rows')+' estimates how many rows are read, 603, and '+ch8b_l('filtered','c:filtered')+' says that 33.3 percent of them pass the WHERE clause. A third of the table is a high hit ratio, because those rows are spread over nearly all blocks, so a scan is cheaper than an index.',
  'For City the plan is quite different, and the column ref shows why: City is searched with the value of Address.CityID. For each address one city is needed, and the primary index finds it, so rows is 1 and filtered is 100.'),
 b:ch8b_f('explain'),after:'ch8b_explain',
 key:'possible_keys: could be used. key: is used, NULL for a table scan. rows: read. filtered: percent of them that pass.'},

{id:'explain-type',s:6,t:'EXPLAIN and tuning',h:'The columns type and select_type',
 idea:ch8b_p(
  'Two more columns of EXPLAIN are filled with short words that must be known. '+ch8b_l('type','c:type')+' says how the rows of a table are found. Think of them from the best to the worst.',
  '<b>const</b>: one row at most, once for the whole query, as in a search by primary key. <b>eq_ref</b>: one row again for <i>every</i> row that comes from the other table, which is typical when a join uses a primary key. <b>range</b>: the column is compared with constants by BETWEEN, LIKE or IN. <b>ALL</b>: the whole table is scanned, so this is the worst.',
  ch8b_l('select_type','c:select_type')+' says which part of the statement the row belongs to. A query without another query inside it is <b>SIMPLE</b>, also when it joins several tables. In a nested query the outer SELECT is <b>PRIMARY</b> and the inner one is <b>SUBQUERY</b>. This PRIMARY has nothing to do with a primary key. In the column key, however, PRIMARY is the name of the index on the primary key.'),
 b:ch8b_f('type'),after:'ch8b_type',
 key:'type ALL is a table scan. select_type PRIMARY is an outer query, while key PRIMARY is the primary index.'},

{id:'tuning',s:6,t:'EXPLAIN and tuning',h:'From a slow query to a new index',
 idea:ch8b_p(
  'Physical design with InnoDB goes in five steps. The first design has indexes on the primary and foreign keys, and InnoDB creates them without being asked. Second, look for slow queries. Open the <b>slow query log</b>, a file where MySQL records the queries that take long. Third, run EXPLAIN on them. One of them looks for the districts of the city Aurora.',
  'EXPLAIN shows for City: key NULL, rows 600, filtered 10. The database reads 600 rows and throws most of them away. <b>A high rows value with a low filtered value is the sign of a missing index.</b> The fourth step is the index, and since the WHERE clause names CityName, that is its column. After CREATE INDEX CityNameIndex ON City (CityName), EXPLAIN shows the new index in key, and rows has fallen to 1.',
  'An index that no query uses should be dropped, because it slows every insert. It never slows a SELECT, since the database is free to ignore it. But check the fast queries too. An index that no slow query uses may be the reason why other queries are fast.',
  'The last step is for very large tables. If a query is still slow, the table can be split into '+ch8b_t('partitions','partition')+', parts that are stored separately, often by ranges of a column. This helps when the slow queries need only a small part of the rows and their WHERE clause names that column.'),
 b:ch8b_f('tuning'),after:'ch8b_tuning',
 key:'Slow query log, EXPLAIN, then an index where rows is high and filtered is low. Partition very large tables last.'},

{id:'lab',s:6,t:'EXPLAIN and tuning',h:'An index can help without reading fewer rows',
 idea:ch8b_p(
  'The lab works with a table of 1,000 films and shows two very different ways in which an index helps.',
  'The first query looks for the title ALONE TRIP. With an index on title, EXPLAIN gives key idx_title and rows 1. Drop the index and ask again: key is NULL and rows is 1,000. Nothing in the query changed, and it still returns the same film.',
  'The second query counts the films of each rating, SELECT rating, count(*) FROM film GROUP BY rating. Without an index, key is NULL and rows is 1,000. Now create idx_rating. The key column shows it, but <b>rows is still 1,000</b>. Was the index useless?',
  'No. Every film must be counted, so nothing can be skipped. But through the index the rows arrive in the order of their rating, all films with one rating together, and each group can be counted as it passes. The last chapter said that a table scan is better when most rows are needed. Here the index is used for its order, not to skip rows.'),
 b:ch8b_f('lab'),after:'ch8b_lab',
 key:'For WHERE an index can lower rows. For GROUP BY it delivers the rows in order, even if all must be read.'},

{id:'q-explain',s:6,t:'Check · EXPLAIN and tuning',h:'What does this plan say?',
 qfig:ch8b_f('qexplain'),qafter:'ch8b_qexplain',src:'Written for this deck',
 q:'The figure shows EXPLAIN for a query on Orders. What is the best conclusion?',
 o:['An index on the WHERE column is missing, since key is NULL.','The index exists, but the database prefers a table scan because most rows are needed.','The index is used, because it appears in possible_keys.','The query is slow because 85 percent of the rows are thrown away.'],a:1,
 hint:'Compare the two columns with index names, then look at filtered.',
 why:'possible_keys names an index and key is NULL, so it was considered and refused. With 85 percent of the rows kept, the hit ratio is high, and a table scan is the better plan.',
 whyNot:{0:'possible_keys shows that an index is there.',2:'possible_keys lists candidates. Only key says what is used.',3:'filtered gives the share that is kept, not the share thrown away.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
