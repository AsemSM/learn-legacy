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
  'A passenger asks for flight 803, and the database has to find that one row among millions on a slow disk.',
  'Main memory answers in about 0.1 microseconds, a magnetic disk in up to 10,000. If memory needed one second, the disk would need more than a day. So nearly all <b>the waiting happens before the row gets into memory</b>.',
  'This is why the rest of the course cares about how often the database must go to the disk. The order of the rows, the shape of the table and the indexes beside it are all ways to go there less.'),
 b:ch8a_f('start'),after:'ch8a_start'},

{id:'media',s:1,t:'Media and blocks',h:'Why not keep everything in fast memory?',
 idea:ch8a_p(
  'Main memory is the fastest place for data, but it costs more than 1 dollar for a gigabyte, while a disk costs about 2 cents. It is also '+ch8a_t('volatile')+', which means it loses everything when the power goes. So data lives on disk or flash, which are non-volatile, and visits main memory only while a program works on it.',
  'Flash memory, also called a solid-state drive, is in the middle in speed, cost and capacity. Magnetic disk is the slowest and cheapest, so it holds the largest amounts.',
  'Speed has two parts. '+ch8a_t('Access time','access time')+' is the wait for the first byte, 5,000 to 10,000 microseconds on a disk and 20 to 100 on flash. It is nearly all the time for a single row. The '+ch8a_t('transfer rate')+' is how fast the rest follows, and it matters for a gigabyte: about 1 second from flash, 5 to 20 from a disk.'),
 b:ch8a_f('media'),after:'ch8a_media',
 key:'One weakness belongs only to flash: its writes are much slower than its reads.'},

{id:'blocks',s:1,t:'Media and blocks',h:'You ask for one row and receive a whole block',
 idea:ch8a_p(
  'Waiting for the first byte is the slow part of reading a disk, so the database never takes only one row of 100 bytes. It always moves a piece of a fixed size, called a '+ch8a_t('block')+'. All blocks of a database have the same size, which the administrator can choose, usually 2 to 64 kilobytes.',
  'The devices have their own pieces. A magnetic disk has <b>sectors</b> of 512 bytes, or 4 kilobytes on newer disks, and flash has <b>pages</b> of 2 to 16 kilobytes. A controller inside the device translates between them and blocks, so the database never sees them. In the figure a query needs two flash pages of 2 kilobytes, and still one whole block of 8 kilobytes travels.',
  'Small blocks suit a booking system, which reads a few rows for each query, because a large block would mostly carry rows nobody asked for. Large blocks suit a yearly report, which reads very many rows and then needs fewer trips.'),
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
  'A trip to the disk brings one block, so a query gets faster when each block carries more of the rows it needs. '+ch8a_t('Row-oriented storage','row-oriented storage')+', which most relational databases use, stores each row in one piece and never cuts it between two blocks.',
  'In a block of 4 kilobytes, which is 4,096 bytes, 136 rows of 30 bytes fit. The last '+ch8a_l('16 bytes','unused')+' stay empty, because the next row needs 30. So <b>the empty part is always smaller than one row</b>. With rows of 1.5 kilobytes only two fit, and a quarter of the block stays empty.',
  'So this storage works best when rows are <b>small compared with the block</b>. If they must be large, the administrator can choose a larger block. If only one column makes them large, there is a better way.'),
 b:ch8a_f('row'),after:'ch8a_row',
 key:'Shorter rows mean more rows for each trip.'},

{id:'large-column',s:2,t:'Rows or columns',h:'Move the one large column out',
 idea:ch8a_p(
  'Suppose each row of a book table holds a title, an author and a piece of the text, 1.5 kilobytes in all. A search for titles would carry the text along for nothing.',
  'So the large column is stored somewhere else, and the row keeps a '+ch8a_l('link','c:link')+' to it. A row now takes 36 bytes, so 113 rows fit in a block of 4 kilobytes instead of two. But a query that needs the text must follow the link and read a second place.'),
 b:ch8a_f('link'),after:'ch8a_link',
 key:'The separate place can be files managed by the operating system, or a special storage area managed by the database. A photograph of 4 megabytes may be in either.'},

{id:'column-storage',s:2,t:'Rows or columns',h:'What if a query needs two columns of a million rows?',
 idea:ch8a_p(
  'A table stores the name, income and postal code of 1,000,000 people, in 20, 8 and 5 bytes, and a report wants the average income for each postal code. If each row lies in one piece, every block also carries names, which the report throws away. It reads 8,065 blocks.',
  'In '+ch8a_t('column-oriented storage')+', also called columnar storage, each block holds values of <b>one column only</b>. The report now reads 1,954 income blocks and 1,222 postal code blocks, together 3,176, because <b>a column that the query does not mention costs nothing</b>. The values in a block also have the same type, so they compress well and even more fit.',
  'But everything about one person now lies in three blocks instead of one. So column-oriented storage is good for <b>analytic</b> applications, which read a few columns of many rows, and poor for most <b>transactional</b> ones, which read and write whole rows.',
  'Be careful: “column-oriented” sometimes means a kind of NoSQL database instead, the wide column database.'),
 b:ch8a_f('layout'),after:'ch8a_layout',
 key:'Few columns of many rows: column-oriented. Whole rows: row-oriented.'},

{id:'q-layout',s:2,t:'Check · Rows or columns',h:'Which storage, for which reason?',
 src:'Written for this deck',
 q:'A clinic system adds one complete patient row at a time and later opens it by its number. A designer proposes column-oriented storage because it compresses better. What is the best reply?',
 o:['Agree, since fewer blocks always means faster queries.','Refuse, because column-oriented storage cannot be used in a relational database.','Refuse, because each of these operations would touch a block for every column.','Agree, but only if every column has the same data type.'],a:2,
 hint:'Follow one new patient to the disk. Where does each value go?',
 why:'The claim about compression is true, but this system works with whole rows. One insert or one lookup would touch as many blocks as the table has columns.',
 whyNot:{0:'The table may take fewer blocks in total, yet this query would read more of them.',1:'PostgreSQL and Vertica are relational and support it.',3:'Compression needs one type inside a block, which column-oriented storage always gives. Different columns may have different types.'}},

{id:'heap',s:3,t:'Heap and sorted tables',h:'A heap puts a new row in the first free space',
 idea:ch8a_p(
  'The '+ch8a_t('table structure')+' decides which block a new row goes to. There are four: heap, sorted, hash and cluster, and each makes some queries cheap and others expensive.',
  'A '+ch8a_t('heap table')+' keeps no order. The database remembers '+ch8a_l('one address, the next free space','fp')+', and writes the new row there. If no space is free, it adds a block at the end.',
  'The free spaces form a list, each pointing to the next, and at first it holds only the empty end of the table. When a row is deleted, its space goes to the <b>front</b> of the list. Delete flight 552 in the figure, and then 1107: the next insert goes into the space of 1107, the row deleted last.',
  'So no other structure takes in rows as easily, above all in large loads. But a range such as flights 500 to 600 is expensive, because they can lie in any block.'),
 b:ch8a_f('heap'),after:'ch8a_heap',
 key:'Heap: fast inserts and bulk loads, slow ranges.'},

{id:'sorted',s:3,t:'Heap and sorted tables',h:'A sorted table keeps neighbours together',
 idea:ch8a_p(
  'In a '+ch8a_t('sorted table')+' the order of the rows on the disk follows a '+ch8a_t('sort column')+', usually the primary key, although another column or a group of columns is possible. (With a group, the second column is in order only among rows that share the first.) Each block holds one range of values, so flights 500 to 600 lie side by side.',
  'But a new row has one correct place, and moving all later rows down would be very slow. So the database writes the row into free space and repairs the order with links, where each row points to the next. Insert the new flight in the figure: <b>two links change and no row moves</b>.',
  'Even so, a sorted table pays for each insert, and for an update of the sort value, because the row needs a new place. It is still very common, since many databases are read far more than they are changed.'),
 b:ch8a_f('sorted'),after:'ch8a_sorted',
 key:'Sorted: best for ranges, ORDER BY and joins on the sort column. Inserts are slower.'},

{id:'split',s:3,t:'Heap and sorted tables',h:'When the right block is already full',
 idea:ch8a_p(
  'In a sorted table a new row belongs in one block, and that block may be full. Adding a block at the end, as a heap does, would break the order.',
  'So the block '+ch8a_t('splits','block split')+': half of its rows move to a new block, and the new row goes into the half where it belongs. If 100 rows fit in a block, 101 rows now share 200 places, so <b>each block is about half empty</b>. Later inserts in this range will use that space.',
  'Loading a million employees in no particular order into a sorted table would cause splits again and again. So if you need it sorted, for example for many joins on EmployeeNumber, load into a heap first and restructure it into a sorted table afterwards.'),
 b:ch8a_f('split'),after:'ch8a_split',
 key:'A full block of a sorted table splits, and half its rows move.'},

{id:'q-heap',s:3,t:'Check · Heap and sorted tables',h:'Two empty spaces',
 src:'Written for this deck',
 q:'A heap table is full except for free space at its end. Row P is deleted, then row Q. Three rows R1, R2 and R3 are inserted in this order. Where does R2 go?',
 o:['At the end of the table.','In the space of Q.','In the space of P.','In the space where it keeps the rows in order.'],a:2,
 hint:'Which space stands at the front of the list after both deletions?',
 why:'Q was deleted last, so its space is first in the list and R1 takes it. P is next, and R2 goes there. R3 goes to the end.',
 whyNot:{0:'The end was first in the list before the deletions. Both new spaces were put in front of it.',1:'That space is already taken by R1.',3:'A heap keeps no order. That would be a sorted table.'}},

{id:'hash',s:4,t:'Hash tables and clusters',h:'Compute the place instead of searching for it',
 idea:ch8a_p(
  'A sorted table has to be searched for the right block, but a '+ch8a_t('hash table')+' calculates the place. It has a fixed number of '+ch8a_t('buckets','bucket')+', each starting with one block. A '+ch8a_t('hash function')+' turns the '+ch8a_t('hash key')+', usually the primary key, into a bucket number. The simplest is modulo: divide the key by the number of buckets and keep the remainder. With 10 buckets, flight 1107 goes to bucket 7.',
  'Because <b>the same key always leads to the same bucket</b>, the database can repeat the calculation later and read only that bucket. So one row is quickly found, inserted or deleted.',
  'The function scatters neighbours on purpose, so that the rows spread evenly. A range such as 1100 to 1200 is then spread over all buckets, and <b>a hash table is slow for ranges</b>, as a heap is.'),
 b:ch8a_f('hash'),after:'ch8a_hash',
 key:'Hash: one row by its key, not ranges.'},

{id:'deep',s:4,t:'Hash tables and clusters',h:'A bucket can grow into a long chain',
 idea:ch8a_p(
  'When a bucket of a hash table is full, no row can move to another bucket, because the calculation would still lead to the old one. So the database links a new block to the bucket and puts the new row there. <b>Nothing is moved.</b> The bucket becomes a chain of blocks.',
  'Take 13 buckets, blocks of 8 kilobytes and rows of 200 bytes, so 40 rows fit in a block. If the keys spread perfectly, 520 rows fit before any chain begins. In the worst case every key gives the same remainder, and a million rows form one chain of 25,000 blocks that may be read for a single row. So a hash table is only as fast as its function is <b>fair</b>.',
  'Even a fair function gives long chains, called <b>deep buckets</b>, when the table grows and the number of buckets is fixed. A '+ch8a_t('dynamic hash function')+' avoids this: it adds buckets as the table grows, and spreads the rows again over all of them.'),
 b:ch8a_f('deep'),after:'ch8a_deep',
 key:'A full block splits in a sorted table, but a full bucket gets a linked block.'},

{id:'cluster',s:4,t:'Hash tables and clusters',h:'Two tables in the same blocks',
 idea:ch8a_p(
  'If a query always reads an airline together with its flights, the join goes back and forth between two tables. A '+ch8a_t('table cluster')+' mixes the rows of two or more tables in the same blocks: after the row of Lufthansa come its flights, then the next airline.',
  'The column that brings them together is the '+ch8a_t('cluster key')+', here AirlineName. It must exist in every table of the cluster, and is usually the primary key of one and the matching foreign key of the other.',
  'A join on the cluster key is very fast, but almost everything else gets worse. Reading only the airlines means passing over all the flights, a join on another column gains nothing, and a flight that changes its airline may have to move to another block. So <b>clusters are not commonly used</b>.'),
 b:ch8a_f('cluster'),after:'ch8a_cluster',
 key:'Cluster: best for one join, poor for most other queries.'},

{id:'choose',s:4,t:'Hash tables and clusters',h:'Which structure would you give this table?',
 idea:ch8a_p(
  'The queries decide which structure fits, not the data.',
  '<b>Rows arrive in large loads.</b> A heap, since each row goes to the next free space. A hash table is good at inserts one by one, when each row must be found again by its key.',
  '<b>Someone asks for one row by its key.</b> A hash table computes the bucket, while a sorted table has to search.',
  '<b>Someone asks for a range, or for rows in order.</b> Only a sorted table keeps neighbours together. So WHERE FlightNumber = 803 suits both hash and sorted, but WHERE FlightNumber BETWEEN 800 AND 900 suits only sorted.',
  '<b>Two tables are always joined on the same column.</b> Two tables sorted on it do this well, because matching rows come in the same order. A cluster does it best, if the tables are rarely read alone.'),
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
  'A table can be sorted in one way only. Flight is sorted by flight number, but passengers search by departure airport, so we sort a small copy of that column.',
  'A '+ch8a_t('single-level index')+' is a file with the values of a column in sorted order. Each value has a pointer to the block where its row lies, and the two together are called an entry. To find the flights from HKG, look up '+ch8a_l('HKG in the index','k:HKG')+' and follow the pointer to '+ch8a_l('flight 1107','r:1107')+'.',
  'A value that repeats, like ORD, can appear twice with one pointer each, or once with two pointers, which is more compact. An index can also cover two columns that queries always name together, and then each entry holds a value from both.'),
 b:ch8a_f('index'),after:'ch8a_index',
 key:'<b>A sorted index is not the same as an index on a sorted table.</b> The index is always sorted, but the table may be a heap.'},

{id:'dense-sparse',s:5,t:'Single-level indexes',h:'Must every row have an entry?',
 idea:ch8a_p(
  'Suppose the table is sorted on the airport, and the index has one entry for each <b>block</b>, holding the first airport in it. One block starts at FRA and the next at ORD. LAX is not in the index, but it comes between them, so it must be in the FRA block, if it exists at all. Only reading the block tells you.',
  'Such an index is called '+ch8a_t('sparse','sparse index')+'. One with an entry for each row is '+ch8a_t('dense','dense index')+'. If the table were in another order, LAX could be anywhere, and <b>the index would have to be dense</b>.',
  'A '+ch8a_t('primary index')+', or clustering index, is on the sort column of the table. A '+ch8a_t('secondary index')+', or nonclustering index, is on any other column. So a primary index is usually sparse, and a secondary index is always dense. A table has one order, so it has at most one primary index. A heap or a hash table has none, so all its indexes are secondary.',
  'Sparse is much smaller, because each block holds many rows. For 10 million rows in 250,000 blocks, with entries of 10 bytes and blocks of 4,000, the dense index takes 25,000 blocks and the sparse one 625. That is why most large tables get a primary index.'),
 b:ch8a_f('dense'),after:'ch8a_dense',
 key:'Primary: on the sort column, so it can be sparse. Secondary: on another column, so it must be dense.'},

{id:'names',s:5,t:'Single-level indexes',h:'Four names that sound almost the same',
 idea:ch8a_p(
  'The <b>primary key</b> of Flight is FlightNumber, the column that says which row is meant. A <b>primary index</b> is a file, an index on the column the table is <i>sorted</i> by. Usually that is the primary key. But if Flight is sorted by airport, the primary index is on DepartureAirport, and an index on FlightNumber is secondary, although FlightNumber is still the primary key.',
  '“Clustering index” is another name for a primary index. A <b>cluster key</b> is not an index at all, but the shared column that mixes the rows of two tables in a table cluster. It resembles a <b>sort column</b>, which decides the order in a sorted table, because both decide where rows lie. A <b>hash key</b> chooses the bucket in a hash table.',
  'Some database systems use “primary index” only for a unique sort column and “clustering index” for one that is not unique. In this course they mean the same.'),
 b:ch8a_f('names'),after:'ch8a_names',
 key:'A primary index follows the sort column, not the primary key.'},

{id:'index-change',s:5,t:'Single-level indexes',h:'Every index must be kept up to date',
 idea:ch8a_p(
  'An index is a copy of a column, so it must change when the table changes. Insert a flight from PIT, and the dense index needs a new entry in its sorted place. If that index block is full, <b>it splits</b>, and half of the entries move to a new block. So even an insert into a heap becomes slower with each index on it.',
  'But “indexes <i>always</i> slow inserts” is too strong. An insert into a sorted table must first find its block, and the primary index, the one on the sort column, finds it quickly.',
  'When a flight is deleted, removing its entry would mean moving all later entries. So the database only marks the entry as deleted, and cleans the index from time to time.',
  'An update touches the index only if the column is indexed. Then the old entry is deleted and a new one inserted elsewhere, which can also split a block.',
  'A sparse index has less work. Its entries stand for blocks, so it changes only when a table block splits or two of them merge.'),
 b:ch8a_f('change'),after:'ch8a_change',
 key:'Secondary indexes slow every insert.'},

{id:'q-index',s:5,t:'Check · Single-level indexes',h:'An employee table sorted by department',
 src:'Written for this deck',
 q:'Employee has the primary key EmployeeID, and its rows are sorted by DepartmentCode. Two indexes exist, one on each of these columns. Which description is right?',
 o:['The index on EmployeeID is primary and sparse, because EmployeeID is the primary key.','The index on DepartmentCode is primary and may be sparse. The index on EmployeeID is secondary and dense.','Both are primary, because the table is sorted.','The index on DepartmentCode must be dense, because department codes repeat.'],a:1,
 hint:'Which column decides where the rows lie on the disk?',
 why:'Primary and secondary look at the sort column. The table follows DepartmentCode, so that index is primary, and one entry for each block is enough. EmployeeIDs are in no order, so each row needs its entry.',
 whyNot:{0:'A primary key does not make an index primary. The rows are not in the order of EmployeeID, so a sparse index could not find them.',2:'A table has one physical order, so at most one of its indexes is primary.',3:'Repeated values do not matter here. What a sparse index needs is a table sorted on the column.'}},

{id:'scan-or-index',s:6,t:'Scans and binary search',h:'The database does not always use the index',
 idea:ch8a_p(
  'Even when an index exists, the database decides for each query whether to use it. A '+ch8a_t('table scan')+' reads the table blocks directly. An '+ch8a_t('index scan')+' reads the index blocks one after another, and then the table blocks that the matching entries point to.',
  'The choice depends on the '+ch8a_t('hit ratio')+', also called <b>filter factor</b> or <b>selectivity</b>: the percentage of rows that the query selects. Without WHERE it is 100 percent. The index would lead to every block anyway, so the table is scanned. WHERE DepartureAirport = \'HKG\' selects one row of twelve, a low hit ratio, so the index is used. No fixed limit separates low from high. The database estimates which way reads fewer blocks.',
  'The WHERE clause must also name an indexed column. WHERE FlightNumber = 803 matches one row, but there is <b>no index on FlightNumber</b>, so it is a table scan. It can still end early, in the second block, because the table is sorted by this number and the number is unique.'),
 b:ch8a_f('scan'),after:'ch8a_scan',
 key:'Index scan: low hit ratio and an indexed column in WHERE. Otherwise a table scan. A “high” selectivity means many rows are kept.'},

{id:'count-scan',s:6,t:'Scans and binary search',h:'Why is reading the index faster than reading the table?',
 idea:ch8a_p(
  'An index scan is faster than a table scan because <b>an index entry is much shorter than a row</b>. It holds one value and one pointer, while a row holds every column. So more entries fit in a block, and the index lies in fewer blocks.',
  'Take 10 million rows of 100 bytes, and entries of 10. (Here the book counts a kilobyte as 1,000 bytes, so a block of 4 kilobytes has 4,000.) The table is 1 gigabyte in 250,000 blocks, the dense index 0.1 gigabytes in 25,000. At 0.1 gigabytes in a second, a disk needs <b>10 seconds</b> for the table and <b>1 second</b> for the index.',
  'A faster disk shortens both scans equally, so the index stays ten times faster. Longer rows make only the table larger, so the index helps even more.',
  'To find one row, the scan reads the index until it meets the value, and then one table block. With 200 index blocks that is 2 blocks at best, and at worst <b>the whole index and one table block</b>, 201. Without the index, a table of 2,000 blocks can take all 2,000.'),
 b:ch8a_f('count'),after:'ch8a_count',
 key:'The index is faster only because entries are shorter than rows.'},

{id:'binary',s:6,t:'Scans and binary search',h:'Open the index in the middle',
 idea:ch8a_p(
  'An index is sorted, so it need not be read from the beginning. A '+ch8a_t('binary search')+' opens the middle block. In the figure we look for DUB in blocks 0 to 8. Block 4 begins with ORD, and DUB comes before it, so blocks 4 to 8 are out. The middle of the rest is block 1, which begins with BWI. DUB comes later, so the search moves to block 2 and finds it. That is three index blocks, and one table block follows.',
  'Each read removes half of what is left, and <b>log₂ N</b> is the number of times you can halve N blocks until one remains, rounded up. For 25,000 index blocks it is 15, about 0.0006 seconds instead of one second for reading the whole index. This is the worst case, because with luck the first block already holds the value.',
  'N counts index <b>blocks</b>, not rows or entries, because the disk brings whole blocks and the search throws away whole blocks. A dense index on 100 million rows, with entries of 20 bytes and blocks of 8,000, lies in 250,000 blocks, so the book writes log₂ 250,000, which is 18.'),
 b:ch8a_f('binary'),after:'ch8a_binary',
 key:'Binary search needs a sorted index.'},

{id:'halve',s:6,t:'Scans and binary search',h:'What fifteen reads still cost',
 idea:ch8a_p(
  'A binary search halves an index of 25,000 blocks until one is left, which takes 15 steps. If the table doubles, only one more read is needed.',
  'But each read brings a block with 400 entries, and the search uses it for one yes or no question: before or after? The entries could divide the rest into 400 parts instead of two. That needs an index on top of the index, and <b>Chapter 8B starts with that idea</b>. The 15 reads will become 3.'),
 b:ch8a_f('halve'),after:'ch8a_halve',
 key:'Even a table a thousand times larger needs only ten more reads.'},

{id:'q-scan',s:6,t:'Check · Scans and binary search',h:'The report that ignores the index',
 src:'Written for this deck',
 q:'Orders has a dense index on CityName. A query with WHERE CityName = \'Riyadh\' keeps 85 percent of the rows. How will the database most likely process it, and why?',
 o:['With an index scan, because the WHERE clause names an indexed column.','With a table scan, because a dense index cannot be used with WHERE.','With a table scan, because the matching rows lie in nearly every table block anyway.','With a binary search, because the index is sorted.'],a:2,
 hint:'How many table blocks would the index send you to?',
 why:'An index helps by letting the database skip table blocks. With 85 percent of the rows selected there is almost nothing to skip, so reading the index first only adds work.',
 whyNot:{0:'An indexed column in WHERE is necessary, but the hit ratio must also be low.',1:'Dense indexes are used with WHERE all the time, for example when one row is wanted.',3:'A binary search finds the first Riyadh entry quickly, but the rows behind the entries still fill nearly all blocks.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
