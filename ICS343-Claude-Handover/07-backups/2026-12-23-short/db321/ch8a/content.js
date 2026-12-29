/* ICS 321 Chapter 8A. Slide ids are stable, never rename them. Figures: systems/db-store, set up in widgets.js. Plan: TEACHING.md. */
var LESSON={name:'Storage and indexes',
  sections:['Start','Media and blocks','Rows or columns','Heap and sorted tables','Hash tables and clusters','Single-level indexes','Scans and binary search'],
  keyPoints:[
   'Data moves between disk and memory in whole blocks, so every design here tries to touch fewer blocks.',
   'Rows together suit queries that need whole rows. Columns together suit queries that need a few columns of many rows.',
   'Heap: fast loading. Sorted: ranges and order. Hash: one row by its key. Cluster: one particular join.',
   'An index is a small sorted list of values with pointers. It helps when a query keeps only a few rows.',
   'A dense index has an entry for each row. A sparse index has an entry for each block, and needs a table sorted on that column.',
   'A binary search halves the index blocks with each read, and log₂ counts the halvings.'],
  reading:'Chapter 8 of the course zyBook, sections 8.1 to 8.3'};
function ch8a_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch8a_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch8a_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch8a_f(id){return '<div class="ch8a-fig" id="ch8a-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Chapter 8A',h:'Why is one row so expensive?',hero:true,
 idea:ch8a_p(
  'The tables from Chapter 7 are clean, and every fact is written once. Now a passenger asks for flight 803, and the database has to find that one row among millions. The row lies on a disk, and a disk is slow in a way that is hard to imagine.',
  'Main memory answers in about 0.1 microseconds, a magnetic disk in up to 10,000. Stretch both until the memory needs one second. The disk then needs more than a day. A program can do almost anything with a row once it is in memory. <b>The waiting happens before it gets there.</b>',
  'This is why the rest of the course cares about one number, how often the database must go to the disk. The order of the rows, the shape of the table and the indexes beside it are all ways to go there less often.'),
 b:ch8a_f('start'),after:'ch8a_start'},

{id:'media',s:1,t:'Media and blocks',h:'Why not keep everything in fast memory?',
 idea:ch8a_p(
  'Main memory is the fastest place for data, so the obvious wish is to keep the whole database there. Two things stand against it. Memory costs more than 1 dollar for a gigabyte, while a disk costs about 2 cents. And main memory is '+ch8a_t('volatile')+', which means it loses everything when the power goes. A booking must survive a power cut.',
  'That leaves two storage media, both non-volatile. Flash memory, also called a solid-state drive, is the middle choice in speed, cost and capacity. Magnetic disk is the slowest and the cheapest, so the largest amounts of data end up there. One detail belongs only to flash: its writes are much slower than its reads.',
  'Speed itself has two parts. '+ch8a_t('Access time','access time')+' is the wait for the first byte, and '+ch8a_t('transfer rate')+' is how fast the rest follows. On a disk the first byte takes 5,000 to 10,000 microseconds, while flash needs 20 to 100. For a single row nearly all the time is that first wait. For a gigabyte the transfer rate matters: about 1 second from flash, and 5 to 20 from a disk.',
  'So data lives on disk or flash, and it visits main memory only while a program works on it.'),
 b:ch8a_f('media'),after:'ch8a_media',
 key:'Main memory: fast, costly, volatile. Flash: in between, slow writes. Magnetic disk: slow, cheap, large.'},

{id:'blocks',s:1,t:'Media and blocks',h:'You ask for one row and receive a whole block',
 idea:ch8a_p(
  'If the wait for the first byte is the expensive part, it would be wasteful to wait and then take only 100 bytes. So the database always moves a larger piece of a fixed size, called a '+ch8a_t('block')+'. All blocks of a database have the same size, which the administrator can choose, usually between 2 and 64 kilobytes.',
  'The devices have pieces of their own. A magnetic disk is divided into <b>sectors</b> of 512 bytes, or 4 kilobytes on newer disks. Flash memory is divided into <b>pages</b> of 2 to 16 kilobytes. A controller inside the device translates between them and blocks, so the database never sees a sector or a page.',
  'In the figure a query needs two flash pages of 2 kilobytes, and the block size is 8 kilobytes. How much travels? One whole block, because nothing smaller can.',
  'How large should a block be? A booking system reads a few rows for each query, and a large block would mostly carry rows nobody asked for, so small blocks suit it. A yearly report reads very many rows, and with large blocks it needs fewer trips.'),
 b:ch8a_f('units'),after:'ch8a_units',
 key:'Sectors belong to disks, pages to flash, blocks to the database. Only whole blocks reach main memory.'},

{id:'q-media',s:1,t:'Check · Media and blocks',h:'One small question to the disk',
 src:'Written for this deck',
 q:'A query needs 300 bytes that lie inside one block. The administrator changes the block size from 4 to 16 kilobytes. What happens to this query?',
 o:['It reads one block as before, but four times as many bytes travel.','It reads four blocks instead of one.','It reads a quarter of a block, because blocks are larger now.','Nothing changes, because the disk still stores sectors of 512 bytes.'],a:0,
 hint:'How many trips are needed, and how much does each trip carry?',
 why:'The 300 bytes still arrive with one block, and that block is now 16 kilobytes. This is why small blocks suit queries that read a few rows.',
 whyNot:{1:'More blocks would be needed only if the data did not fit into one.',2:'A part of a block never travels alone.',3:'The sectors stay the same, but the controller now collects 32 of them for each block.'}},

{id:'row-storage',s:2,t:'Rows or columns',h:'How many rows fit in a block?',
 idea:ch8a_p(
  'A trip to the disk brings one block, so a query gets faster when each block carries more of the rows it needs. The simplest arrangement stores each row in one piece and never cuts it between two blocks. This is '+ch8a_t('row-oriented storage')+', and most relational databases use it.',
  'The figure fills a block of 4 kilobytes, which is 4,096 bytes, with rows of 30 bytes. 136 of them fit, and '+ch8a_l('16 bytes','unused')+' at the end stay empty. Nothing is wrong there: the next row needs 30 bytes, and a row is never cut. For the same reason <b>the empty part is always smaller than one row</b>.',
  'Smaller than one row can still be a lot. Take a table of books whose rows hold a piece of the text, 1.5 kilobytes each. Only two fit, and a whole kilobyte stays empty, a quarter of the block. Each trip brings two rows instead of 136.',
  'So row-oriented storage works best when rows are <b>small compared with the block</b>. Then a block carries many rows and wastes little. If the rows must be large, the administrator can choose a larger block. But sometimes only one column makes the row large, and then there is a better way.'),
 b:ch8a_f('row'),after:'ch8a_row',
 key:'A block holds whole rows only, and the rest stays empty. Shorter rows mean more rows for each trip.'},

{id:'large-column',s:2,t:'Rows or columns',h:'Move the one large column out',
 idea:ch8a_p(
  'Why were those rows 1.5 kilobytes long? Each holds a title, an author and the beginning of the text, and the text takes nearly all the space. A search for all titles would carry the text along for nothing.',
  'The usual answer is to store the large column somewhere else and leave a '+ch8a_l('link','c:link')+' in the row. Title, author and link together take 36 bytes, so 113 rows fit in the same block instead of two, and only 28 bytes stay empty. A query about titles now reads far fewer blocks.',
  'A query that needs the text pays for this, since it must follow the link and read a second place.',
  'The separate place can be files managed by the operating system, or a special storage area that the database itself manages. A photograph of 4 megabytes may be in either of the two.'),
 b:ch8a_f('link'),after:'ch8a_link',
 key:'A very large column is stored elsewhere, in files or in a database area, and the row keeps a link.'},

{id:'column-storage',s:2,t:'Rows or columns',h:'What if a query needs two columns of a million rows?',
 idea:ch8a_p(
  'A table stores the name, income and postal code of 1,000,000 people. A name takes 20 bytes, an income 8 and a postal code 5, so a row has 33 bytes. A report wants the average income for each postal code. With row-oriented storage every block it reads is partly filled with names, which it throws away. The report reads 8,065 blocks.',
  'Turn the arrangement round and let each block hold values of <b>one column only</b>. This is '+ch8a_t('column-oriented storage')+', also called columnar storage. The report now reads 1,954 income blocks and 1,222 postal code blocks, together 3,176, and the names are never touched. If it wanted only the average of all incomes, the postal codes would stay on the disk as well. An income takes just 8 bytes, so one block brings 512 of them, and <b>a column that the query does not mention costs nothing</b>.',
  'There is a second gain. All values in a block have the same type, and such data compresses well, so even more values fit.',
  'Now ask for everything about one person. The three values lie in three different blocks, where row-oriented storage needs one. That is why column-oriented storage is good for <b>analytic</b> applications, which read a few columns of many rows, and poor for most <b>transactional</b> ones, which read and write whole rows.',
  'Be careful with the word. “Column-oriented” sometimes means a kind of NoSQL database instead, the wide column database.'),
 b:ch8a_f('layout'),after:'ch8a_layout',
 key:'Few columns, many rows: store columns together. Whole rows, few at a time: store rows together.'},

{id:'q-layout',s:2,t:'Check · Rows or columns',h:'Which storage, for which reason?',
 src:'Written for this deck',
 q:'A clinic system adds one complete patient row at a time and later opens it by its number. A designer proposes column-oriented storage because it compresses better. What is the best reply?',
 o:['Agree, since fewer blocks always means faster queries.','Refuse, because column-oriented storage cannot be used in a relational database.','Refuse, because each of these operations would touch a block for every column.','Agree, but only if every column has the same data type.'],a:2,
 hint:'Follow one new patient to the disk. Where does each value go?',
 why:'The claim about compression is true, but this system works with whole rows. One insert or one lookup would touch as many blocks as the table has columns.',
 whyNot:{0:'The table may take fewer blocks in total, yet this query would read more of them.',1:'PostgreSQL and Vertica are relational and support it.',3:'Compression needs one type inside a block, which column-oriented storage always gives. Different columns may have different types.'}},

{id:'heap',s:3,t:'Heap and sorted tables',h:'A heap puts a new row in the first free space',
 idea:ch8a_p(
  'We stay with rows stored in one piece. A new flight arrives. Which block should it go to? The scheme that answers this is called the '+ch8a_t('table structure')+', and there are four: heap, sorted, hash and cluster. Each makes some queries cheap and others expensive.',
  'A '+ch8a_t('heap table')+' keeps no order at all. The database remembers '+ch8a_l('one address, the next free space','fp')+', writes the new row there and moves on. If no free space is left, it adds a new block at the end.',
  'Deleted rows leave holes, and the database wants to use them again. So the free spaces form a list, each pointing to the next, and at first the list holds only the empty end of the table. Press flight 552 in the figure to delete it, and then 1107. Each new hole goes to the <b>front</b> of the list and points to the space that was first before. So the next insert goes into the space of 1107, the row deleted last.',
  'No other structure takes in rows as easily, and loading a million rows at once is where a heap is at its best. The price comes when you ask for flights 500 to 600, because they can lie in any block.'),
 b:ch8a_f('heap'),after:'ch8a_heap',
 key:'Heap: no order, very fast inserts and bulk loads. The last deleted space is the first to be used again.'},

{id:'sorted',s:3,t:'Heap and sorted tables',h:'A sorted table keeps neighbours together',
 idea:ch8a_p(
  'To read flights 500 to 600 cheaply, they should lie side by side. In a '+ch8a_t('sorted table')+' the order of the rows on the disk follows a '+ch8a_t('sort column')+', usually the primary key, although another column or a group of columns can be used. (With a group, the second column is in order only among rows that share the first.) Each block holds one range of values.',
  'This helps every query that wants rows in that order: a range in the WHERE clause, an ORDER BY on the sort column, and a join on it.',
  'But where does a new row go? It has one correct place, and usually another row is already there. Moving all later rows down by one would be very slow. So the database writes the row into free space and repairs the order with links: each row points to the next one. Insert the new flight in the figure, and see that <b>two links change and no row moves</b>.',
  'So a sorted table is the opposite of a heap. It is good at reading and pays when a row is inserted, or when its sort value is updated and it needs a new place. Many databases are read far more than they are changed, and that is why sorted tables are so common.'),
 b:ch8a_f('sorted'),after:'ch8a_sorted',
 key:'Sorted: best for ranges, ORDER BY and joins on the sort column. Inserts are slower, but links avoid moving rows.'},

{id:'split',s:3,t:'Heap and sorted tables',h:'When the right block is already full',
 idea:ch8a_p(
  'The links of the last slide need some free space in the right block. What if there is none? A heap would simply add a block at the end. A sorted table cannot do that, because the new row belongs in the middle.',
  'So the block '+ch8a_t('splits','block split')+'. The database takes a new block, moves half of the rows into it and then inserts the row into the half where it belongs. The order is kept, and both blocks now have room.',
  'Suppose 100 rows fit in a block. After the split, 101 rows share two blocks with 200 places, so <b>each block is about half empty</b>. That space is not lost, since the next inserts in this range will use it.',
  'This also answers a practical question. You must load a million employees, and afterwards run many joins on EmployeeNumber. Loading into a sorted table in no particular order would cause splits again and again. It is better to load into a heap first and restructure it into a sorted table when the loading is done.'),
 b:ch8a_f('split'),after:'ch8a_split',
 key:'A full block of a sorted table splits, and half its rows move. Load many rows into a heap first, then sort.'},

{id:'q-heap',s:3,t:'Check · Heap and sorted tables',h:'Two empty spaces',
 src:'Written for this deck',
 q:'A heap table is full except for free space at its end. Row P is deleted, then row Q. Three rows R1, R2 and R3 are inserted in this order. Where does R2 go?',
 o:['At the end of the table.','In the space of Q.','In the space of P.','In the space where it keeps the rows in order.'],a:2,
 hint:'Which space stands at the front of the list after both deletions?',
 why:'Q was deleted last, so its space is first in the list and R1 takes it. P is next, and R2 goes there. R3 goes to the end.',
 whyNot:{0:'The end was first in the list before the deletions. Both new spaces were put in front of it.',1:'That space is already taken by R1.',3:'A heap keeps no order. That would be a sorted table.'}},

{id:'hash',s:4,t:'Hash tables and clusters',h:'Compute the place instead of searching for it',
 idea:ch8a_p(
  'In a sorted table the database still has to look for the block. If a query names one exact flight, could it go straight there?',
  'A '+ch8a_t('hash table')+' does this by calculation. It has a fixed number of '+ch8a_t('buckets','bucket')+', each starting with one block. A '+ch8a_t('hash function')+' turns the '+ch8a_t('hash key')+', usually the primary key, into a bucket number. The simplest function is modulo: divide the key by the number of buckets and keep the remainder. With 10 buckets the remainder is the last digit, so flight 1107 goes to bucket 7. The number 7 means nothing by itself. What counts is that <b>the same key always leads to the same bucket</b>.',
  'To find flight 1107 later, the database repeats the calculation and reads that bucket. Nothing else is searched. For the same reason a single row is quickly inserted or deleted.',
  'The calculation also scatters neighbours on purpose. Flights 1107 and 1108 land in different buckets, so the rows spread evenly. A range such as 1100 to 1200 is then spread over all of them, and <b>a hash table is slow for ranges</b>, as a heap is.'),
 b:ch8a_f('hash'),after:'ch8a_hash',
 key:'Hash: the function turns a key into a bucket number, always the same one. Best for one row by its key, poor for ranges.'},

{id:'deep',s:4,t:'Hash tables and clusters',h:'A bucket can grow into a long chain',
 idea:ch8a_p(
  'What happens when a bucket is full? A sorted table would split the block, but a row cannot move to another bucket here, because the calculation always leads to the same one. So the database links a new block to the bucket and puts the new row there. <b>Nothing is moved.</b> The bucket is now a chain of blocks.',
  'How bad can this get? Take blocks of 8 kilobytes, rows of 200 bytes and 13 buckets. One block holds 40 rows. If the keys spread perfectly, all buckets fill at the same speed, and 520 rows fit before any chain begins.',
  'In the worst case every key gives the same remainder. A million rows then land in one bucket, in a chain of 25,000 blocks, while the other 12 buckets stay empty. To find one row, the database may have to read the whole chain, and nothing is left of the direct way. So a hash table is only as fast as its function is <b>fair</b>.',
  'Even with a fair spread, a table that keeps growing with a fixed number of buckets gets longer and longer chains, called <b>deep buckets</b>. A '+ch8a_t('dynamic hash function')+' avoids this. It adds buckets as the table grows, which changes the calculation, and spreads the rows again over all of them.'),
 b:ch8a_f('deep'),after:'ch8a_deep',
 key:'A full bucket gets a linked block and no rows move. A dynamic hash function adds buckets, so chains stay short.'},

{id:'cluster',s:4,t:'Hash tables and clusters',h:'Two tables in the same blocks',
 idea:ch8a_p(
  'So far each block held rows of one table. But suppose a query always reads an airline together with its flights. The two tables lie in different places, and the join goes back and forth between them.',
  'A '+ch8a_t('table cluster')+' mixes the rows of two or more tables. After the row of Lufthansa come the flights of Lufthansa, then the next airline and its flights. The column that brings them together is the '+ch8a_t('cluster key')+'. It must exist in every table of the cluster, and it is usually the primary key of one table and the matching foreign key of the other. Here it is AirlineName.',
  'A join on AirlineName now finds the matching rows already side by side. Almost everything else gets worse. Reading only the airlines means passing over all the flights between them. A join on another column gains nothing. And if a flight changes its airline, its row may have to move to another block.',
  'One good query and many bad ones is a poor bargain, so <b>clusters are not commonly used</b>.'),
 b:ch8a_f('cluster'),after:'ch8a_cluster',
 key:'Cluster: rows of several tables interleaved by a shared key. Best for a join on that key, poor for most other queries.'},

{id:'choose',s:4,t:'Hash tables and clusters',h:'Which structure would you give this table?',
 idea:ch8a_p(
  'You can now choose, and the queries decide, not the data. Ask what the table is mostly used for.',
  '<b>Rows arrive in large loads.</b> A heap, since each row goes to the next free space. A hash table is also good at inserts, but it is good at them one by one, when each row must be found again by its key.',
  '<b>Someone asks for one row by its key.</b> A hash table computes the bucket. A sorted table also finds the row, but it has to search.',
  '<b>Someone asks for a range, or for rows in order.</b> Only the sorted table keeps neighbours together. This is where hash and sorted tables are easiest to confuse: WHERE FlightNumber = 803 suits both, and WHERE FlightNumber BETWEEN 800 AND 900 suits only the sorted one.',
  '<b>Two tables are always joined on the same column.</b> Two tables sorted on that column do this well, because the matching rows come in the same order in both, and a cluster does it best, as long as they are rarely read alone.'),
 b:ch8a_f('choose'),after:'ch8a_choose',
 key:'Bulk load: heap. One key value: hash. Range or order: sorted. One fixed join: cluster.'},

{id:'q-structure',s:4,t:'Check · Hash tables and clusters',h:'The full bucket',
 src:'Written for this deck',
 q:'Two tables hold the same rows, one sorted and one a hash table with a fixed function. In each, a row is inserted into a place that is full. What is the difference?',
 o:['The sorted table links a new block. The hash table splits its bucket in two.','Both split, and half of the rows move to a new block.','The sorted table splits its block and moves half the rows. The hash table links a new block and moves none.','Both put the row in the first free space of another block.'],a:2,
 hint:'Could a row in a bucket move somewhere else and still be found by the calculation?',
 why:'Order can be kept across two half-full blocks, so the sorted table splits. The hash function still gives the same bucket for every old row, so nothing may leave it.',
 whyNot:{0:'This is exactly the wrong way round.',1:'If half the rows of a bucket moved to another bucket, the calculation would no longer find them.',3:'That is how a heap works.'}},

{id:'index',s:5,t:'Single-level indexes',h:'A small sorted list beside the table',
 idea:ch8a_p(
  'A table can be sorted in one way only. Flight is sorted by flight number, but passengers search by departure airport, and for them the rows are in no useful order. We cannot sort the table a second time. We can sort a small copy of one column.',
  'A '+ch8a_t('single-level index')+' is a file with the values of a column in sorted order. Beside each value stands a pointer to the block where its row lies, and the two together are called an entry. To find the flights from HKG, look up '+ch8a_l('HKG in the index','k:HKG')+' and follow the pointer to '+ch8a_l('flight 1107','r:1107')+'.',
  'Two flights leave from ORD. A column that is not unique can be indexed in two ways: ORD appears twice with one pointer each, or once with two pointers. The second way is more compact, because the value is written once.',
  'Two sentences sound alike here. <b>A sorted index is not the same as an index on a sorted table.</b> The index is sorted in both cases, but the table may be a heap. If queries always name two columns, an index can also cover both, and then each entry holds one value from each of them.'),
 b:ch8a_f('index'),after:'ch8a_index',
 key:'An index holds the values of a column, sorted, each with a pointer. The table itself can be in any order.'},

{id:'dense-sparse',s:5,t:'Single-level indexes',h:'Must every row have an entry?',
 idea:ch8a_p(
  'An index saves time because it is small, so let us make it smaller. Suppose the table is sorted on the airport and the index has one entry for each <b>block</b>, holding the first airport in it. LAX is not in this index. Can you still find it? The entries say that one block starts at FRA and the next at ORD. LAX comes between them, so it must be in the FRA block, if there is such a flight at all. Only reading the block tells you.',
  'An index with one entry for each block is called '+ch8a_t('sparse','sparse index')+'. One with an entry for each row is called '+ch8a_t('dense','dense index')+'. The trick worked only because the table was sorted on the same column. If the rows were in another order, LAX could be anywhere, and <b>the index would have to be dense</b>.',
  'The two other names describe the column. A '+ch8a_t('primary index')+', or clustering index, is on the sort column of the table. A '+ch8a_t('secondary index')+', or nonclustering index, is on any other column. So a primary index is usually sparse, and a secondary index is always dense. A table has at most one primary index, because it has one order. A heap or a hash table has none, so all its indexes are secondary.',
  'The size difference is large, because a dense index lists rows and a sparse one lists blocks, and each block holds many rows. With entries of 10 bytes and blocks of 4,000, the dense index on 10 million rows takes 25,000 blocks. The table itself lies in 250,000 blocks, so the sparse index has only 250,000 entries, and they take 625. That is why most large tables get a primary index.'),
 b:ch8a_f('dense'),after:'ch8a_dense',
 key:'Primary means on the sort column, so it can be sparse. Secondary means on another column, so it must be dense.'},

{id:'names',s:5,t:'Single-level indexes',h:'Four names that sound almost the same',
 idea:ch8a_p(
  'This chapter has several terms that an exam can swap for one another, so it is worth taking them one by one with the same Flight table.',
  'The <b>primary key</b> is FlightNumber. It is a column, and it says which row is meant. A <b>primary index</b> is a file, and it is called primary because it is on the column the table is <i>sorted</i> by. Usually that is the primary key, and then the two go together. But sort Flight by airport, and the primary index is on DepartureAirport, while the primary key is still FlightNumber. An index on FlightNumber would then be secondary.',
  '“Clustering index” is simply another name for a primary index. A <b>cluster key</b> is something else: the shared column that mixes the rows of two tables in a table cluster. It is not an index at all.',
  'A <b>hash key</b> chooses the bucket in a hash table, and a <b>sort column</b> decides the order in a sorted table. A cluster key resembles a sort column, because both decide where rows lie.',
  'Some database systems use “primary index” only for a unique sort column and “clustering index” for one that is not unique. In this course they mean the same.'),
 b:ch8a_f('names'),after:'ch8a_names',
 key:'A primary index follows the sort column, not the primary key. A cluster key is not a clustering index.'},

{id:'index-change',s:5,t:'Single-level indexes',h:'Every index must be kept up to date',
 idea:ch8a_p(
  'An index is a copy of a column, and a copy must follow the original. That is what you pay for the faster search.',
  'Insert a flight from PIT. The table gets a row, and the dense index needs a new entry in its sorted place. If that index block is full, <b>it splits</b>, just like a block of a sorted table: half of the entries move to a new block, and PIT finds room. So even an insert into a heap, which is fast in itself, becomes slower with each index on it. A primary index can do the opposite. An insert into a sorted table must first find its block, and the primary index finds it quickly. So “indexes <i>always</i> slow inserts” is too strong.',
  'Delete a flight, and its entry must go too. Removing it would mean moving all later entries, so the database only marks the entry as deleted, and cleans the index from time to time.',
  'An update depends on the column. If the column has no index, the index is not touched. If it has one, the old entry is deleted and a new one is inserted at another place, and that insert can split a block as well.',
  'A sparse index has less work. Its entries stand for blocks, so it changes only when a table block splits or two of them merge.'),
 b:ch8a_f('change'),after:'ch8a_change',
 key:'Secondary indexes slow every insert. An update of an indexed column is a delete and an insert in the index.'},

{id:'q-index',s:5,t:'Check · Single-level indexes',h:'An employee table sorted by department',
 src:'Written for this deck',
 q:'Employee has the primary key EmployeeID, and its rows are sorted by DepartmentCode. Two indexes exist, one on each of these columns. Which description is right?',
 o:['The index on EmployeeID is primary and sparse, because EmployeeID is the primary key.','The index on DepartmentCode is primary and may be sparse. The index on EmployeeID is secondary and dense.','Both are primary, because the table is sorted.','The index on DepartmentCode must be dense, because department codes repeat.'],a:1,
 hint:'Which column decides where the rows lie on the disk?',
 why:'Primary and secondary look at the sort column. The table follows DepartmentCode, so that index is primary, and one entry for each block is enough. EmployeeIDs are in no order, so each row needs its entry.',
 whyNot:{0:'A primary key does not make an index primary. The rows are not in the order of EmployeeID, so a sparse index could not find them.',2:'A table has one physical order, so at most one of its indexes is primary.',3:'Repeated values do not matter here. What a sparse index needs is a table sorted on the column.'}},

{id:'scan-or-index',s:6,t:'Scans and binary search',h:'The database does not always use the index',
 idea:ch8a_p(
  'You have built an index on DepartureAirport. Will every query use it? The database decides for each query, and it has two ways to work. A '+ch8a_t('table scan')+' reads the blocks of the table directly. An '+ch8a_t('index scan')+' reads the index blocks one after another, and then the table blocks that the matching entries point to.',
  'The choice depends on the '+ch8a_t('hit ratio')+', the percentage of rows that the query selects. SELECT without WHERE takes every row, so the hit ratio is 100 percent. The index would lead to every block anyway, and reading it would be extra work, so the database scans the table. WHERE DepartureAirport = \'HKG\' selects one row of twelve. The hit ratio is low, and the index is used. There is no fixed limit between low and high. The database estimates which way reads fewer blocks.',
  'Now WHERE FlightNumber = 803. Only one row matches, but there is <b>no index on FlightNumber</b>, so it must be a table scan. It can still end early: the table is sorted by flight number, 803 is found in the second block, and since the number is unique, the rest is not read.',
  'So a low hit ratio alone is not enough. The WHERE clause must also name an indexed column. Hit ratio has two other names, <b>filter factor</b> and <b>selectivity</b>. A “high” value means that many rows are kept.'),
 b:ch8a_f('scan'),after:'ch8a_scan',
 key:'Index scan: low hit ratio and an indexed column in WHERE. Otherwise a table scan.'},

{id:'count-scan',s:6,t:'Scans and binary search',h:'Why is reading the index faster than reading the table?',
 idea:ch8a_p(
  'An index scan also reads a file from the beginning towards the end. Why should that be quicker than reading the table? Because <b>an index entry is much shorter than a row</b>. It holds one value and one pointer, while a row holds every column. So a block carries many more entries than rows, and the whole index lies in fewer blocks.',
  'The figure shows this for 10 million rows. A row takes 100 bytes and an entry 10. (In this part the book counts a kilobyte as 1,000 bytes, so a block of 4 kilobytes has 4,000.) The table is 1 gigabyte in 250,000 blocks, and the dense index is 0.1 gigabytes in 25,000 blocks. A disk that transfers 0.1 gigabytes in a second needs <b>10 seconds</b> for the table and <b>1 second</b> for the index.',
  'Ask what would change this result. A faster disk shortens both scans equally, so the index stays ten times faster. Longer rows make the table larger and leave the index as it is, so the index helps even more. The advantage comes from the difference between the two lengths and from nothing else.',
  'After the index come the table blocks with the matching rows. For one row that is a single block, so it hardly counts. How much of the index is read depends on luck. The wanted value may be in the first index block, and then one index block and one table block are enough. It may also be in the last, and then <b>the whole index and one table block</b> are read. With 200 index blocks these are 2 and 201 blocks. Without the index, a table of 2,000 blocks can take all 2,000.'),
 b:ch8a_f('count'),after:'ch8a_count',
 key:'Entries are shorter than rows, so an index lies in fewer blocks. Worst case for one row: all index blocks and one table block.'},

{id:'binary',s:6,t:'Scans and binary search',h:'Open the index in the middle',
 idea:ch8a_p(
  'One second is still long when thousands of people are waiting, and an index scan makes no use of the best thing about an index: it is sorted. Nobody reads a dictionary from the first page to find one word.',
  'A '+ch8a_t('binary search')+' opens the middle block. In the figure we look for DUB in nine blocks, numbered 0 to 8. Block 4 begins with ORD, and DUB comes before it, so blocks 4 to 8 are out. The middle of what is left is block 1, which begins with BWI. DUB comes later, so the search moves to block 2, and there it is. Three blocks were read, and one table block follows.',
  'Each read removes half of what is left, and the formula in the book says nothing more than that. <b>log₂ N</b> is the number of times you can halve N blocks until one remains. It is rounded up, since a step that has begun is still a read. For the 25,000 index blocks of the last slide it is 15, and instead of one second the search takes about 0.0006 seconds. This is the worst case, because with luck the value is already in the first block that is opened.',
  'Why is N the number of index <b>blocks</b>, and not of rows or entries? Because the disk brings whole blocks, and the search throws away whole blocks. A dense index on 100 million rows, with entries of 20 bytes and blocks of 8,000 bytes, lies in 250,000 blocks, so the book writes log₂ 250,000, which is 18. The 100 million never enter the logarithm.'),
 b:ch8a_f('binary'),after:'ch8a_binary',
 key:'Binary search needs a sorted index. log₂ counts the halvings, and what is halved is the index blocks.'},

{id:'halve',s:6,t:'Scans and binary search',h:'What fifteen reads still cost',
 idea:ch8a_p(
  'Follow the 25,000 blocks as they shrink: 12,500, then 6,250, and so on, until one is left after 15 steps. If the table doubles, only one more read is needed. If it becomes a thousand times larger, ten more are enough.',
  'This is a very good result, and it is where single-level indexes end. But look at what each read achieves. It brings a block with 400 entries into memory, and the search uses it for one yes or no question: before or after?',
  'A block with 400 entries could divide the rest into 400 parts instead of two. That needs an index on top of the index, and <b>Chapter 8B starts with that idea</b>. The 15 reads will become 3.'),
 b:ch8a_f('halve'),after:'ch8a_halve',
 key:'Doubling the index adds one read. A binary search gets only one yes or no from each block.'},

{id:'q-scan',s:6,t:'Check · Scans and binary search',h:'The report that ignores the index',
 src:'Written for this deck',
 q:'Orders has a dense index on CityName. A query with WHERE CityName = \'Riyadh\' keeps 85 percent of the rows. How will the database most likely process it, and why?',
 o:['With an index scan, because the WHERE clause names an indexed column.','With a table scan, because a dense index cannot be used with WHERE.','With a table scan, because the matching rows lie in nearly every table block anyway.','With a binary search, because the index is sorted.'],a:2,
 hint:'How many table blocks would the index send you to?',
 why:'An index helps by letting the database skip table blocks. With 85 percent of the rows selected there is almost nothing to skip, so reading the index first only adds work.',
 whyNot:{0:'An indexed column in WHERE is necessary, but the hit ratio must also be low.',1:'Dense indexes are used with WHERE all the time, for example when one row is wanted.',3:'A binary search finds the first Riyadh entry quickly, but the rows behind the entries still fill nearly all blocks.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
