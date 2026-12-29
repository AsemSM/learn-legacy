/* ICS 321 Chapter 8A: practice questions (docs/BRIEF-NEW-CHAPTER.md section 5.6). Part A: the printed activities, ids B8-*.
   Part B: extra questions, ids X8A-*. The book prints no answers: every key here was worked out from the chapter's own rules
   and checked again by _verify/check.js, which recomputes the numbers and rebuilds the heap, sorted, hash and index structures.
   Every calculation says which size it uses: 1 KB = 1,024 bytes as in 8.1, or blocks of 4,000 bytes as in 8.3.
   Figures are plain data for db-store (always with ask:true) and for the rows table of db-kit. */
var QB_INFO={title:'Book questions',chapter:'Chapter 8A',skipped:'Left out: levels 2 to 5 of challenge activity 8.2.1 and levels 2 to 6 of challenge activity 8.3.1, which the printed book does not show.'};

function ch8q_t(n,c,r,cap){return {name:n,cols:c.split(' '),rows:r.map(function(s){return s.split('|')}),cap:cap}}
function ch8q_st(kind,o){return Object.assign({sys:'db-store',kind:kind,ask:true},o||{})}
function ch8q_rows(n,c,pk,r){return {sys:'db-kit',kind:'rows',tables:[{name:n,cols:c.split(' '),pk:pk.split(' ').filter(Boolean),rows:r.map(function(s){return s.split('|')})}]}}

var TB8A={
 flight:ch8q_t('Flight','FlightNumber Airline Departure Airport Aircraft',['140|Aer Lingus|10:30|DUB|Boeing 737','552|Lufthansa|18:00|FRA|MD 111','666|United Airlines|6:00|ATL|Airbus 321','698|Air India|3:15|DXB|Boeing 747','702|American Airlines|5:05|ORD|Airbus 323','799|Air China|3:20|DME|Boeing 777','803|British Airways|13:50|PHL|Airbus 323','971|Air India|19:35|LAX|Boeing 747','1001|Southwest Airlines|5:05|SJC|Airbus 323','1107|Air China|3:20|HKG|Boeing 787','1154|American Airlines|13:50|ORD|MD 111','1222|Delta Airlines|8:25|SEA|Boeing 747'],4),
 person:ch8q_t('Person','ID FirstName State',['1266|Maite|OH','472|Yulia|NM','854|Leroy|CO','1337|Ming|MA','377|Ximena|MI','1514|Yuna|KS'],8),
 seats:ch8q_t('Seat','SeatNumber GuestName',['23|Huda','9|Omar','12|Lina','30|Sami','44|Noor','19|Badr','16|Reem','26|Fahd'],2)
};
var ch8q_col='<p>The animation shows the table Person with the columns Name (20 bytes), PostalCode (5 bytes) and Income (8 bytes). A block has 4 kilobytes, which is 4,096 bytes here. Assume the database contains 1,000,000 people.</p>';
var ch8q_hash='<p>Assume blocks are 8 kilobytes, rows are 200 bytes, and the hash function is modulo 13.</p>';
var ch8q_scan='<p>Refer to the following scenario:</p><ul><li>A table occupies 2,000 blocks.</li><li>FlightNumber is the primary key.</li><li>An index on FlightNumber occupies 200 blocks.</li><li>The WHERE clause of a SELECT specifies "FlightNumber = 3988".</li><li>The query is executed with an index scan.</li></ul>';
var ch8q_bin='<p>Refer to the following scenario:</p><ul><li>A table has 100 million rows.</li><li>Each row is 400 bytes.</li><li>Each block is 8 kilobytes.</li><li>Each index entry is 20 bytes.</li><li>Magnetic disk transfer rate is 0.1 gigabytes per second.</li></ul><p>Here a kilobyte is 1,000 bytes and a gigabyte is 1 billion bytes, as in the calculations of section 8.3.</p>';

/* ================= Part A: the printed activities ================= */
/* ---------- 8.1.1 Storage media, 8.1.3 Sectors, pages, and blocks ---------- */
QB.push(
{id:'B8-1-1-1',sec:1,from:'book',label:'8.1.1',kind:'fill',form:'Original: match',src:'Book activity 8.1.1',ansFrom:'ours',
 prompt:`<p>Match the media type to the descriptive phrase.</p>`,
 parts:[
  {label:'Reading one gigabyte takes about one second.',sel:['Main memory','Magnetic disk','Flash memory'],a:2,miss:{0:{why:`Main memory moves more than 10 gigabytes per second, so one gigabyte takes less than a tenth of a second.`,tag:'media-speed'},1:{why:`A disk moves at most 0.2 gigabytes per second, so it needs at least 5 seconds.`,tag:'media-speed'}}},
  {label:'Used to store petabytes (millions of gigabytes) of user data in the cloud.',sel:['Main memory','Magnetic disk','Flash memory'],a:1,miss:{0:{why:`One petabyte would cost more than a million dollars, and it would be gone after a power cut.`,tag:'media-cost'},2:{why:`Flash would work, but at about $0.25 per gigabyte it costs more than ten times as much as disk.`,tag:'media-cost'}}},
  {label:'Upgrading from 16 to 32 gigabytes costs an extra $400 for an Apple laptop computer.',sel:['Main memory','Magnetic disk','Flash memory'],a:0,miss:{1:{why:`For $400 you could buy about 20,000 gigabytes of disk.`,tag:'media-cost'},2:{why:`Flash costs about $0.25 per gigabyte, so 16 more gigabytes would cost about $4.`,tag:'media-cost'}}}],
 why:`<p>Turn each phrase into a number and compare it with the table. One gigabyte in one second lies inside the 0.5 to 3 gigabytes per second of <b>flash</b>. For petabytes the price decides, and <b>disk</b> is the cheapest. The laptop costs 400 / 16 = $25 for each gigabyte, and only <b>main memory</b> is above $1.</p>`,
 idea:`<p>A price or a time alone says little until you divide it by the amount. A 2,000 gigabyte drive for $50 costs $0.025 per gigabyte, so it must be a magnetic disk.</p>`},
{id:'B8-1-3-1',sec:1,from:'book',label:'8.1.3 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.1.3, question 1',ansFrom:'ours',
 prompt:`<p>Approximately how many sectors are required to store one megabyte of data?</p>`,
 o:['Always 8,000','Always 2,000','Either 250 or 2,000'],a:2,
 miss:{0:{why:`This would need sectors of 125 bytes. It looks like counting bits instead of bytes.`,tag:'bits-for-bytes'},1:{why:`2,000 fits the traditional sector of 512 bytes. Newer disks use sectors of 4 kilobytes.`,tag:'one-sector-size'}},
 why:`<p>There are two sector sizes. With 512 bytes, one megabyte needs about 1,000,000 / 512, close to 2,000 sectors. With 4 kilobytes it needs about 1,000,000 / 4,000 = 250.</p>`,
 idea:`<p>"How many pieces" cannot be answered before the size of a piece is known. On flash memory the same megabyte needs about 500 pages of 2 kilobytes, or about 60 pages of 16 kilobytes.</p>`},
{id:'B8-1-3-2',sec:1,from:'book',label:'8.1.3 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.1.3, question 2',ansFrom:'ours',
 prompt:`<p>The database administrator specifies an eight-kilobyte block size. Flash memory page size is two kilobytes. A user runs a query that reads two pages of flash memory. How many blocks are transferred to main memory?</p>`,
 o:['One-half','One','Four'],a:1,
 miss:{0:{why:`Two pages are half of a block, but a block is never cut. The other two pages of the block travel along.`,tag:'half-block'},2:{why:`Four is the number of pages in one block, 8 / 2.`,tag:'pages-for-blocks'}},
 why:`<p>One block holds 8 / 2 = 4 pages. The query needs only two of them, but the block is the unit between storage and main memory, so <b>one</b> whole block is transferred.</p>`,
 note:`This takes the two pages to be in the same block, as the options suggest. If they were in two different blocks, two blocks would travel.`,
 idea:`<p>The smallest thing you can order is one whole block. A query that needs a single row of 50 bytes from an 8 kilobyte block still brings all 8 kilobytes.</p>`},

/* ---------- 8.1.6 Row-oriented storage ---------- */
{id:'B8-1-6-1',sec:2,from:'book',label:'8.1.6 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.1.6, question 1',ansFrom:'ours',
 prompt:`<p>A database uses 16-kilobyte blocks. A table contains 18,200 rows of 100 bytes each. Ignoring space used by the system for overhead, how many bytes are unused on each block? Assume one kilobyte = 1,024 bytes.</p>`,
 o:['None','84','384'],a:1,
 miss:{0:{why:`That needs a block size that 100 divides evenly. 16,384 is not such a number.`,tag:'rows-cut'},2:{why:`With 384 bytes free, three more rows of 100 bytes would still fit.`,tag:'waste-above-row'}},
 why:`<p>The block has 16 × 1,024 = 16,384 bytes. Of these, 163 whole rows use 16,300, and <b>84</b> bytes remain. The number of rows in the table, 18,200, is not needed.</p>`,
 idea:`<p>The unused space is always smaller than one row, because otherwise another row would go in. If a block with 60 byte rows is said to waste 75 bytes, the count is wrong.</p>`},
{id:'B8-1-6-2',sec:2,from:'book',label:'8.1.6 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.1.6, question 2',ansFrom:'ours',
 prompt:`<p>4-megabyte photographs are usually stored ____.</p>`,
 o:['in the same blocks as other columns of the table','separate from other columns, managed by the file system','separate from other columns, managed either within the database or by the file system'],a:2,
 miss:{0:{why:`Blocks have at most about 64 kilobytes, so a photograph of 4 megabytes does not even fit into one.`,tag:'large-column-inside'},1:{why:`Files are one of the two ways. The database may also have its own area for large columns.`,tag:'one-way-only'}},
 why:`<p>The row keeps a short link, and the photograph is stored somewhere else. That other place may be files of the operating system or a special area that the database manages.</p>`,
 idea:`<p>An option can be true and still too narrow. "Books are borrowed on paper cards" describes some libraries, but the full answer also names the ones that use an app.</p>`},

/* ---------- 8.1.8 Column-oriented storage ---------- */
{id:'B8-1-8-1',sec:2,from:'book',label:'8.1.8 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.1.8, question 1',ansFrom:'ours',
 prompt:ch8q_col+`<p>Assume column-oriented storage. How many blocks are required to compute average income by postal code for all people?</p>`,fig:ch8q_st('layout'),
 o:['1954 blocks','3176 blocks','The number of blocks depends on row size.'],a:1,
 miss:{0:{why:`These are the blocks of Income alone. "By postal code" means that PostalCode has to be read too.`,tag:'group-column-forgotten'},2:{why:`This is true for row-oriented storage. Here a block holds one column, so the width of the other columns plays no role.`,tag:'row-size-in-columnar'}},
 why:`<p>The query needs two columns. Income has 4,096 / 8 = 512 values in a block, so 1,954 blocks. PostalCode has 819 whole values in a block, so 1,222 blocks. Together that is <b>3,176</b>, and Name is never touched.</p>`,
 idea:`<p>Count every column the query mentions, also the ones used only for grouping or in WHERE. The highest price in each city needs the price column and the city column.</p>`},
{id:'B8-1-8-2',sec:2,from:'book',label:'8.1.8 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.1.8, question 2',ansFrom:'ours',
 prompt:ch8q_col+`<p>Assume row-oriented storage. Each row contains Name, Income, and PostalCode only. How many blocks are required to compute average income by postal code for all people?</p>`,fig:ch8q_st('layout'),
 o:['3176 blocks','4033 blocks','8065 blocks'],a:2,
 miss:{0:{why:`This is the column-oriented count. In row-oriented storage the names travel along, although nobody asked for them.`,tag:'layouts-swapped'},1:{why:`This is half of the right number. It would need blocks of 8 kilobytes.`,tag:'wrong-block-size'}},
 why:`<p>A row has 20 + 8 + 5 = 33 bytes, so 124 whole rows fit into 4,096 bytes. Then 1,000,000 / 124 is a little above 8,064, which means <b>8,065</b> blocks.</p>`,
 idea:`<p>In row-oriented storage, adding a column makes every query slower, even the ones that do not use it. If each person also got a 67 byte address, only 40 rows would fit, and the same average would read 25,000 blocks.</p>`},
{id:'B8-1-8-3',sec:2,from:'book',label:'8.1.8 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.1.8, question 3',ansFrom:'ours',
 prompt:`<p>The term 'column-oriented' ____.</p>`,
 o:['always means a technique for organizing data on storage media','always means queries that specify multiple columns in the SELECT clause','means either a technique for organizing data on storage media or a type of NoSQL database'],a:2,
 miss:{0:{why:`This is how the chapter uses the term, but the word "always" is too strong. Some people use it for wide column databases.`,tag:'word-always'},1:{why:`The number of columns in a SELECT has nothing to do with the way blocks are filled.`,tag:'query-vs-storage'}},
 why:`<p>In this course the term describes how values are placed in blocks. Elsewhere it is sometimes used for a type of NoSQL database, which the book calls a wide column database.</p>`,
 idea:`<p>One word may name two things, so check which one a text means. "Block" is a unit of transfer in this chapter, while in a program it may be a group of lines between two brackets.</p>`}
);

/* ---------- 8.2.2 Heap table, 8.2.4 Sorted table ---------- */
QB.push(
{id:'B8-2-2-1',sec:3,from:'book',label:'8.2.2',kind:'fill',form:'Original: match',src:'Book activity 8.2.2',ansFrom:'ours',
 prompt:`<p>Refer to the heap table above. Four new rows are inserted into the table. Match the free space to the insert.</p><p>In the book's figure the block looks like this. The free space pointer points to A, A is linked to B, and B is linked to C.</p>`,
 fig:{sys:'db-kit',kind:'rows',tables:[{name:'Flight',cols:['Space','Content','Linked to'],rows:[['1','free space A','free space B'],['2','14 Lufthansa',''],['3','free space B','free space C'],['4','1107 Air China',''],['5','894 American Airlines',''],['6','552 Aer Lingus',''],['7','4991 Air India',''],['8','free space C','']]}]},
 parts:[
  {label:'First insert',sel:['Free space C','Free space B','Free space A','New block'],a:2,miss:{0:{why:`C stands at the end of the block and also at the end of the list. Inserts start at the head of the list.`,tag:'insert-at-end'},1:{why:`B is the second space in the list, so it is not yet its turn.`,tag:'list-order'},3:{why:`A new block is needed only when no free space is left.`,tag:'new-block-too-early'}}},
  {label:'Second insert',sel:['Free space C','Free space B','Free space A','New block'],a:1,miss:{0:{why:`After A is used, the pointer moves to the space A was linked to, and that is B.`,tag:'list-order'},2:{why:`A was filled by the first insert.`,tag:'space-used-twice'},3:{why:`B and C are still free.`,tag:'new-block-too-early'}}},
  {label:'Third insert',sel:['Free space C','Free space B','Free space A','New block'],a:0,miss:{1:{why:`B was filled by the second insert.`,tag:'space-used-twice'},2:{why:`A was filled by the first insert.`,tag:'space-used-twice'},3:{why:`One space is still in the list.`,tag:'new-block-too-early'}}},
  {label:'Fourth insert',sel:['Free space C','Free space B','Free space A','New block'],a:3,miss:{0:{why:`C took the third row, and the list is now empty.`,tag:'space-used-twice'},1:{why:`B took the second row.`,tag:'space-used-twice'},2:{why:`A took the first row.`,tag:'space-used-twice'}}}],
 why:`<p>Each insert takes the space at the head of the list, and then the pointer moves on to the linked space. That gives A, B and C. After three inserts the block is full, so the fourth row makes the database allocate a new block.</p>`,
 idea:`<p>Follow the links and not the picture from top to bottom. If the pointer went to space 7 and 7 were linked to 2, the first new row would stand below the second one.</p>`},
{id:'B8-2-4-1',sec:3,from:'book',label:'8.2.4 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.2.4, question 1',ansFrom:'ours',
 prompt:`<p>Assume 100 rows fit in each block of a sorted table. If a block is full and an insert causes the block to split, roughly what percentage of the new and old blocks is empty?</p>`,
 o:['33%','50%','90%'],a:1,
 miss:{0:{why:`This would be the result if the rows of two full blocks were spread over three blocks. Here one block becomes two.`,tag:'split-share'},2:{why:`This looks as if only a few rows moved. The database moves half of them.`,tag:'split-moves-one-row'}},
 why:`<p>The 100 rows are shared, about 50 in each block, and the new row makes 101. Two blocks could hold 200 rows, so about <b>half</b> of the space is empty.</p>`,
 idea:`<p>The empty half is useful, because the next inserts into these blocks find space at once. After a split of a block for 40 rows, about 20 more rows fit into each half before the next split.</p>`},
{id:'B8-2-4-2',sec:3,from:'book',label:'8.2.4 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.2.4, question 2',ansFrom:'ours',
 prompt:`<p>A database designer creates a new Employee table with primary key 'EmployeeNumber', loads 1 million rows into the table, then runs many queries that join other tables on the EmployeeNumber column. What is the best structure for Employee?</p>`,
 o:['Sorted table','Heap table','Heap table initially, then restructure to sorted table after bulk load is complete'],a:2,
 miss:{0:{why:`It is right for the joins, but a million inserts would each have to go to their place in the order.`,tag:'one-phase-only'},1:{why:`It is right for the load, but afterwards every join would find the rows scattered.`,tag:'one-phase-only'}},
 why:`<p>The table has two phases with different needs. A heap is fast for the bulk load, because rows are stored in the order they arrive. A sorted table is fast for the joins on EmployeeNumber, so the table is rebuilt between the two phases.</p>`,
 idea:`<p>A structure may change when the work changes. A table of exam seats could be loaded as a heap in August and sorted by seat number before the exam week, when it is only read.</p>`},
{id:'B8-2-4-3',sec:3,from:'book',label:'8.2.4 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 8.2.4, question 3',ansFrom:'ours',
 prompt:`<p>Sorted table.</p>`,
 st:[{t:`Sorted tables are always sorted on a single column.`,a:false,why:`The sort column may be a group of columns.`,miss:{why:`The table has only one sort order, but that order may use several columns, for example city first and then name.`,tag:'one-order-one-column'}}],
 why:`<p>The sort column is usually the primary key, and a primary key may consist of several columns. The order may also use columns that are not a key at all.</p>`,
 idea:`<p>A phone book is sorted by family name and, inside one family name, by first name. It still has one order only, because each person stands in one place.</p>`},

/* ---------- 8.2.6 Hash table ---------- */
{id:'B8-2-6-1',sec:4,from:'book',label:'8.2.6 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.2.6, question 1',ansFrom:'ours',
 prompt:ch8q_hash+`<p>If each bucket initially has one block, how many rows fit into a single bucket?</p>`,
 o:['13','40','520'],a:1,
 miss:{0:{why:`13 is the number of buckets, which comes from the modulo.`,tag:'buckets-for-rows'},2:{why:`520 rows fit into all 13 buckets together.`,tag:'one-bucket-vs-all'}},
 why:`<p>A bucket is one block at the start, so the question is how many rows fit into a block. 8 kilobytes divided by 200 bytes gives <b>40</b> whole rows, with 1,000 as well as with 1,024 bytes in a kilobyte.</p>`,
 idea:`<p>The hash function sets how many buckets there are, and the block size sets how much each one holds. Changing modulo 13 to modulo 26 gives twice as many buckets, still with 40 rows in each first block.</p>`},
{id:'B8-2-6-2',sec:4,from:'book',label:'8.2.6 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.2.6, question 2',ansFrom:'ours',
 prompt:ch8q_hash+`<p>In a best-case scenario, what is the maximum number of row inserts before some bucket overflows?</p>`,
 o:['40','520','Unlimited'],a:1,
 miss:{0:{why:`This is the worst case, where every row falls into the same bucket.`,tag:'best-worst-swapped'},2:{why:`Even with a perfect spread, all first blocks are full at some point.`,tag:'no-overflow'}},
 why:`<p>In the best case the rows are spread evenly, so no bucket overflows before all of them are full. That is 13 buckets × 40 rows = <b>520</b> rows, and row 521 needs a second block somewhere.</p>`,
 idea:`<p>Best and worst case differ only in the spread. With 5 buckets of 10 rows, an overflow comes at the earliest with row 11 and at the latest with row 51.</p>`},
{id:'B8-2-6-3',sec:4,from:'book',label:'8.2.6 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.2.6, question 3',ansFrom:'ours',
 prompt:ch8q_hash+`<p>1,000,000 rows are inserted. In a worst-case scenario, what is the maximum number of blocks chained together in a single bucket?</p>`,
 o:['25,000','100','40'],a:0,
 miss:{1:{why:`100 blocks hold only 4,000 rows. The other rows must also go somewhere, and in the worst case they are in the same bucket.`,tag:'chain-too-short'},2:{why:`40 is the number of rows in one block.`,tag:'rows-for-blocks'}},
 why:`<p>In the worst case all keys give the same remainder, so one bucket receives all 1,000,000 rows. At 40 rows in a block, that is a chain of <b>25,000</b> blocks, while the other 12 buckets stay empty.</p>`,
 idea:`<p>A bad spread turns a hash table into one long list. If all order numbers end in 0 and the function is modulo 10, every order stands in bucket 0.</p>`},
{id:'B8-2-6-4',sec:4,from:'book',label:'8.2.6 (4)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.2.6, question 4',ansFrom:'ours',
 prompt:ch8q_hash+`<p>What happens when a new row is inserted into a full bucket?</p>`,
 o:['The full bucket splits in two, and half of the rows are moved to the new bucket.','A new block is linked to the initial block, and half the rows are moved from the initial block to the new block.','A new block is linked to the initial block, and the new row is stored in the new block.'],a:2,
 miss:{0:{why:`A new bucket would change the hash function. With modulo 13 there are 13 buckets, whatever happens.`,tag:'split-in-hash'},1:{why:`Moving half of the rows belongs to a sorted table, where a gap is needed at one exact place. Inside a bucket the order does not matter.`,tag:'split-in-hash'}},
 why:`<p>The bucket becomes a chain. The old rows stay where they are, the new block is linked behind the first one, and the new row goes there.</p>`,
 idea:`<p>Rows have to move only when their order matters. A queue with numbered seats must shift people to let someone in, while a waiting room simply adds a chair.</p>`},

/* ---------- Challenge 8.2.1, level 1 ---------- */
{id:'B8-2-C1',sec:3,from:'book',label:'C 8.2.1',kind:'fill',form:'Converted: complete, our options',src:'Book challenge activity 8.2.1, level 1',ansFrom:'ours',
 orig:'Refer to the heap table below. Free space A can accommodate two rows. Where does the free space pointer point to? Row 472 is deleted and becomes free space B. What does the free space linked list look like?',
 prompt:`<p>Refer to the heap table below. Free space A can accommodate two rows. It stands at the end of the table, below row 1514.</p>`,fig:ch8q_st('heap',{table:TB8A.person,holes:[]}),
 parts:[
  {label:'Where does the free space pointer point to?',sel:['Row 1266','Free space A','Row 1514'],a:1,miss:{0:{why:`This is the first row of the table. The pointer shows where the next insert goes, and this place is taken.`,tag:'pointer-to-row'},2:{why:`This is the last row that is stored. The pointer goes to the free place behind it.`,tag:'pointer-to-row'}}},
  {label:'Row 472 is deleted and becomes free space B. What does the free space linked list look like?',sel:['pointer → A → B','pointer → B','pointer → B → A','pointer → A'],a:2,miss:{0:{why:`The newest free space goes to the front of the list and not to the end.`,tag:'list-order'},1:{why:`Free space A is still free. If B were not linked to it, the database would lose that space.`,tag:'link-lost'},3:{why:`The deleted row leaves a free space, and it joins the list.`,tag:'deleted-space-forgotten'}}}],
 why:`<p>Before the deletion the only free space is A, so the pointer goes there. When row 472 is deleted, the pointer moves to its space B, and B is linked to the space that was first until now, which is A.</p>`,
 note:`The printed book shows two closed menus, so the options here are ours. That the pointer moves to the space deleted last comes from the heap animation 8.2.1, steps 3 and 4.`,
 idea:`<p>The space that was freed last is used first, like the top plate of a pile. If two rows are deleted now, the next insert lands where the second one stood.</p>`},

/* ---------- 8.2.8 Table clusters ---------- */
{id:'B8-2-8-1',sec:4,from:'book',label:'8.2.8 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 8.2.8, question 1',ansFrom:'ours',
 prompt:`<p>Table clusters.</p>`,
 st:[{t:`The cluster key is normally the primary key of both tables in a cluster.`,a:false,why:`It is the primary key of one table and the matching foreign key of the other.`,miss:{why:`If it were the key of both, each airline could have only one flight beside it.`,tag:'key-of-both'}}],
 why:`<p>AirlineName is the primary key of Airline. In Flight it is a foreign key and repeats, because one airline has many flights. That is why one Airline row is followed by several Flight rows.</p>`,
 idea:`<p>Look for the column that links the two tables. For Customer and Order it is CustomerID, which is unique in Customer and repeats in Order.</p>`},
{id:'B8-2-8-2',sec:4,from:'book',label:'8.2.8 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 8.2.8, question 2',ansFrom:'ours',
 prompt:`<p>Table clusters.</p>`,
 st:[{t:`Table clusters are the most commonly used physical structure for tables.`,a:false,why:`They help one kind of join and slow down many other queries.`,miss:{why:`They are very good at the join on the cluster key, but that is one query among many.`,tag:'best-means-common'}}],
 why:`<p>Reading many rows of one table, joining on another column and changing the cluster key all become slow. For this reason clusters are rarely used, while sorted tables are common.</p>`,
 idea:`<p>A tool that is best at one job may still be rare. A bread knife cuts bread better than any other knife, and most kitchens use the ordinary knife far more.</p>`},
{id:'B8-2-8-3',sec:4,from:'book',label:'8.2.8 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 8.2.8, question 3',ansFrom:'ours',
 prompt:`<p>Table clusters.</p>`,
 st:[{t:`Cluster keys in a table cluster are similar to sort columns in a sorted table.`,a:true,why:`Both decide the order in which rows are stored.`,miss:{why:`There is a difference, because a cluster holds rows of several tables. But the key plays the same part: it fixes the place of each row.`,tag:'cluster-vs-sort'}}],
 why:`<p>In a sorted table the sort column decides which rows stand side by side. In a cluster the cluster key does that for the rows of two or more tables together.</p>`,
 idea:`<p>Ask of any structure which column fixes the place of a row. It is the sort column, the hash key or the cluster key, and in a heap there is none.</p>`},
{id:'B8-2-8-4',sec:4,from:'book',label:'8.2.8 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 8.2.8, question 4',ansFrom:'ours',
 prompt:`<p>Table clusters.</p>`,
 st:[{t:`Table clusters always contain exactly two tables.`,a:false,why:`They interleave two or more tables.`,miss:{why:`The example has two tables, but the definition says "two or more".`,tag:'example-as-rule'}}],
 why:`<p>Any number of tables can be interleaved as long as each of them has the cluster key column. Two is the smallest number that makes sense.</p>`,
 idea:`<p>An example shows one case and not the limit. Customer, Order and Complaint could share one cluster on CustomerID, because all three have that column.</p>`}
);

/* ---------- 8.3.2 Single-level indexes, 8.3.4 Query processing ---------- */
QB.push(
{id:'B8-3-2-1',sec:5,from:'book',label:'8.3.2 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.2, question 1',ansFrom:'ours',
 prompt:`<p>Refer to the index and table in the animation above.</p><p>Which index entry refers to Air China flight 1107?</p>`,fig:ch8q_st('index',{table:TB8A.flight,on:'Airport',views:['dense'],per:12}),
 o:['The first entry','The sixth entry','The eleventh entry'],a:1,
 miss:{0:{why:`The first entry is ATL, and it points to flight 666.`,tag:'pointer-not-followed'},2:{why:`The eleventh entry of the twelve is SEA, which points to flight 1222. The order of the entries has nothing to do with the order of the rows.`,tag:'same-order-as-table'}},
 why:`<p>Flight 1107 departs from HKG. The index is sorted by airport, and before HKG come ATL, DME, DUB, DXB and FRA, so HKG is the <b>sixth</b> entry.</p>`,
 idea:`<p>Go from the row to its indexed value first, and then look for that value in the sorted list. In an index on LastName, the row of Ali Badr is found under Badr, wherever the row is stored.</p>`},
{id:'B8-3-2-2',sec:5,from:'book',label:'8.3.2 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.2, question 2',ansFrom:'ours',
 prompt:`<p>Refer to the index and table in the animation above.</p><p>Lufthansa flight 44, departing from Munich, is inserted into the table. The code for Munich is MUC. Where does the new index entry go?</p>`,fig:ch8q_st('index',{table:TB8A.flight,on:'Airport',views:['dense'],per:12}),
 o:['At the end of the index.','At the first available free space in the index.','Between the LAX and ORD index entries.'],a:2,
 miss:{0:{why:`At the end stands SJC. MUC behind it would break the order of the index.`,tag:'insert-at-end'},1:{why:`This is how a heap table takes a new row. The index is sorted, whatever the structure of the table is.`,tag:'heap-rule-in-index'}},
 why:`<p>A single-level index stays sorted on its value. MUC comes after LAX and before ORD in the alphabet, so that is its only possible place.</p>`,
 idea:`<p>The row and its index entry follow different rules. In a heap with an index on price, a new product of $3 may be stored last, while its entry goes near the front of the index.</p>`},
{id:'B8-3-2-3',sec:5,from:'book',label:'8.3.2 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.2, question 3',ansFrom:'ours',
 prompt:`<p>An index entry requires 12 bytes. Pointers to table blocks require 8 bytes. Index blocks are 4 kilobytes. Approximately how many rows can be referenced in one index block?</p>`,
 o:['200','400','Unlimited'],a:0,
 miss:{1:{why:`4,000 / 8 = 500 and 4,000 / 12 is about 333, so even without one of the two parts you do not get 400. For 400 the value and the pointer would need 10 bytes together.`,tag:'entry-without-pointer'},2:{why:`Each row needs its own pointer, and a pointer takes 8 bytes.`,tag:'pointer-free'}},
 why:`<p>Each row needs a value of 12 bytes and a pointer of 8 bytes, which is 20 bytes. 4,000 / 20 = <b>200</b>. With 4,096 bytes it is 204, which is still about 200.</p>`,
 note:`The question calls the 12 bytes "an index entry". Elsewhere the book uses this word for the value and the pointer together. With that reading one block holds 4,000 / 12, about 333 rows, which is not among the options, so 12 + 8 must be meant.`,
 idea:`<p>Always ask whether the pointer is already included. A scenario that says "each entry is 10 bytes, including a 6-byte value and a 4-byte pointer" gives 400 entries in 4,000 bytes, and nothing has to be added.</p>`},
{id:'B8-3-2-4',sec:5,from:'book',label:'8.3.2 (4)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.2, question 4',ansFrom:'ours',
 prompt:`<p>An index on a non-unique column can either:</p><p>A) store multiple pointers after one value, or<br>B) store duplicate values with one pointer each.</p><p>What is the advantage of strategy A?</p>`,
 o:['Index is more compact.','Index has variable length entries.'],a:0,
 miss:{1:{why:`This is true for A, but it is the price of the strategy and not an advantage. Entries of different lengths are harder to manage.`,tag:'property-vs-advantage'}},
 why:`<p>Strategy A writes each value once, however many rows have it. A smaller index needs fewer blocks, and fewer blocks are read when it is scanned.</p>`,
 idea:`<p>The gain grows with the repeats. For 1,000 rows and 2 different values, strategy A writes 2 values and B writes 1,000. When all values are different, both write the same.</p>`},
{id:'B8-3-4-1',sec:6,from:'book',label:'8.3.4 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.4, question 1',ansFrom:'ours',
 prompt:ch8q_scan+`<p>What is the maximum number of blocks necessary to process the SELECT?</p>`,
 o:['2','201','2,000'],a:1,
 miss:{0:{why:`This is the luckiest case, where the entry is in the first index block.`,tag:'best-worst-swapped'},2:{why:`This is a scan of the whole table. The query is executed with an index scan.`,tag:'table-scan-instead'}},
 why:`<p>An index scan reads the index blocks one after another. In the worst case the entry is in the last of the 200 blocks. Then its pointer leads to one table block, which makes <b>201</b>.</p>`,
 idea:`<p>After the index, the row itself still has to be fetched. If the matching rows were in three different blocks of the table, the worst case here would be 203.</p>`},
{id:'B8-3-4-2',sec:6,from:'book',label:'8.3.4 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.4, question 2',ansFrom:'ours',
 prompt:ch8q_scan+`<p>What is the minimum number of blocks necessary to process the SELECT?</p>`,
 o:['1','2','201'],a:1,
 miss:{0:{why:`One block of the index gives only a pointer. The row stands in a block of the table.`,tag:'table-block-forgotten'},2:{why:`This is the maximum, when the entry is in the last index block.`,tag:'best-worst-swapped'}},
 why:`<p>With luck the entry for 3988 is in the first index block. FlightNumber is unique, so nothing else has to be searched. One index block and one table block make <b>2</b>.</p>`,
 idea:`<p>An index scan never needs fewer than two blocks for a row that exists and is not in memory yet. A table scan can be luckier: if the row is in the first table block, it reads one.</p>`},
{id:'B8-3-4-3',sec:6,from:'book',label:'8.3.4 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.4, question 3',ansFrom:'ours',
 prompt:ch8q_scan+`<p>Assume the table has no index. What is the maximum number of blocks necessary to process the SELECT?</p>`,
 o:['1','201','2,000'],a:2,
 miss:{0:{why:`This is the best case, with the row in the first block.`,tag:'best-worst-swapped'},1:{why:`This counts index blocks, and now there is no index.`,tag:'index-without-index'}},
 why:`<p>Without an index the database reads the table block by block. In the worst case the row is in the last block, so all <b>2,000</b> are read.</p>`,
 idea:`<p>Compare worst case with worst case. Here the index lowers it from 2,000 to 201, and for a table of 5 blocks with an index of 1 block it would go from 5 to 2.</p>`},

/* ---------- 8.3.6 Binary search ---------- */
{id:'B8-3-6-1',sec:6,from:'book',label:'8.3.6 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.6, question 1',ansFrom:'ours',
 prompt:ch8q_bin+`<p>Assuming no free space, a table scan requires approximately how many seconds?</p>`,
 o:['0.4','40','400'],a:2,
 miss:{0:{why:`This looks like the 40 gigabytes with the decimal point moved two places. Moving 40 gigabytes at 0.1 per second cannot take less than a second.`,tag:'units-slip'},1:{why:`40 is the size of the table in gigabytes, or the time at 1 gigabyte per second.`,tag:'size-for-time'}},
 why:`<p>The table has 100 million × 400 bytes = 40 billion bytes, which is 40 gigabytes. At 0.1 gigabytes per second that takes 40 / 0.1 = <b>400</b> seconds.</p>`,
 idea:`<p>Dividing by 0.1 makes a number ten times larger. If your time in seconds is smaller than the size in gigabytes, the division went the wrong way for this disk.</p>`},
{id:'B8-3-6-2',sec:6,from:'book',label:'8.3.6 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 8.3.6, question 2',ansFrom:'ours',
 prompt:ch8q_bin+`<p>Assuming the index is sorted, a binary search for one row reads approximately how many blocks?</p>`,
 o:['log<sub>2</sub> 250,000','log<sub>2</sub> 5,000,000','log<sub>10</sub> 250,000'],a:0,
 miss:{1:{why:`5,000,000 is the number of table blocks, 40 billion / 8,000. The search runs over the index.`,tag:'table-blocks-in-search'},2:{why:`The number of blocks is right. But each step leaves one half and not one tenth, so the base is 2.`,tag:'log-base'}},
 why:`<p>The index has 100 million × 20 bytes = 2 billion bytes. Divided by 8,000 bytes that is <b>250,000</b> blocks. Halving goes with base 2, and log<sub>2</sub> 250,000 is a little below 18.</p>`,
 idea:`<p>The logarithm answers "how often can I halve this until one is left". For 32 blocks it is 5, because 32, 16, 8, 4, 2, 1 takes five halvings.</p>`},

/* ---------- 8.3.8 Primary and secondary indexes, 8.3.10 Inserts, updates, and deletes ---------- */
{id:'B8-3-8-1',sec:5,from:'book',label:'8.3.8',kind:'fill',form:'Original: match',src:'Book activity 8.3.8',ansFrom:'ours',
 prompt:`<p>Match the term with the term's description.</p>`,
 parts:[
  {label:'Index with one entry for each table row.',sel:['Sparse index','Secondary index','Primary index','Dense index'],a:3,miss:{0:{why:`Sparse is the other one, with an entry for each block.`,tag:'dense-sparse-swapped'},1:{why:`A secondary index does have one, but the word itself says which column is indexed and not how many entries there are.`,tag:'two-questions-mixed'},2:{why:`A primary index is usually sparse, and the word describes the column.`,tag:'two-questions-mixed'}}},
  {label:'Index with one entry for each table block.',sel:['Sparse index','Secondary index','Primary index','Dense index'],a:0,miss:{1:{why:`A secondary index can never be like this, because its column is not sorted in the table.`,tag:'secondary-sparse'},2:{why:`This is common for a primary index, but it is not what the word means. A primary index may also be dense.`,tag:'two-questions-mixed'},3:{why:`Dense is the other one, with an entry for each row.`,tag:'dense-sparse-swapped'}}},
  {label:'An index on the table sort column.',sel:['Sparse index','Secondary index','Primary index','Dense index'],a:2,miss:{0:{why:`An index on the sort column may be sparse, but it does not have to be.`,tag:'two-questions-mixed'},1:{why:`Secondary means that the column is not the sort column.`,tag:'primary-secondary-swapped'},3:{why:`Dense counts entries. It does not say on which column the index is.`,tag:'two-questions-mixed'}}},
  {label:'An index that is not on the table sort column.',sel:['Sparse index','Secondary index','Primary index','Dense index'],a:1,miss:{0:{why:`Without the sort column an index cannot be sparse at all.`,tag:'secondary-sparse'},2:{why:`Primary means that it is on the sort column.`,tag:'primary-secondary-swapped'},3:{why:`Such an index is always dense, but the name for "not on the sort column" is secondary.`,tag:'two-questions-mixed'}}}],
 why:`<p>The four terms answer two different questions. Primary or secondary says <b>which column</b> is indexed, the sort column or another one. Dense or sparse says <b>how many entries</b> there are, one for each row or one for each block.</p>`,
 idea:`<p>Give each index two names, one from each pair. On a table sorted by date, an index on date is primary and may be sparse, and an index on price is secondary and must be dense.</p>`},
{id:'B8-3-10-1',sec:5,from:'book',label:'8.3.10 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 8.3.10, question 1',ansFrom:'ours',
 prompt:`<p>Inserts, updates, and deletes.</p>`,
 st:[{t:`Adding indexes to a table always slows down inserts.`,a:false,why:`In a sorted table, a primary index helps to find the block where the new row belongs.`,miss:{why:`Usually it does, because each index needs a new entry. The word "always" is the trap: a sorted table must first find the right block, and an index on the sort column speeds that up.`,tag:'word-always'}}],
 why:`<p>An insert into a sorted table has two parts, finding the right block and storing the row. A sparse primary index makes the first part much faster, and it needs a new entry only when a table block splits. A secondary index, on the other hand, gets a new entry with every row.</p>`,
 note:`The book does not discuss this case directly. The key follows from two of its points: rows of a sorted table have a fixed place, and sparse entries are added only when blocks split. A reader who thinks only of the extra entries would say True. The next question, which speaks of a heap table without secondary indexes, supports False here.`,
 idea:`<p>Extra work in one place may save more work in another. Labels on shelves take time to write, and still a new book is put away faster in a library that has them.</p>`},
{id:'B8-3-10-2',sec:5,from:'book',label:'8.3.10 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 8.3.10, question 2',ansFrom:'ours',
 prompt:`<p>Inserts, updates, and deletes.</p>`,
 st:[{t:`Inserts to a heap table are always faster when the table has no secondary indexes.`,a:true,why:`In a heap the place of a new row is already known, so an index only adds work.`,miss:{why:`You may be thinking of a sorted table, where an index helps to find the place. A heap takes the first free space and has nothing to search for.`,tag:'heap-needs-search'}}],
 why:`<p>The free space pointer tells at once where the row goes. All indexes on a heap table are secondary and dense, so each of them needs a new entry for each row, and sometimes a block split. Without them this work disappears.</p>`,
 note:`This stays inside the chapter, where an insert means storing the row and updating the indexes. Checking that a key is unique, for which a real system may use an index, is not part of this section.`,
 idea:`<p>For a bulk load, some designers drop the indexes first and create them again afterwards. Loading 1 million rows into a heap with three indexes would otherwise add 3 million entries, one at a time.</p>`},
{id:'B8-3-10-3',sec:5,from:'book',label:'8.3.10 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 8.3.10, question 3',ansFrom:'ours',
 prompt:`<p>Inserts, updates, and deletes.</p>`,
 st:[{t:`Most large tables have a primary index.`,a:true,why:`Designers usually create one on the primary key of large tables.`,miss:{why:`Heap and hash tables have no primary index, that is right. But large tables are usually sorted on the primary key, and then a small sparse index pays off.`,tag:'most-vs-all'}}],
 why:`<p>A primary index is usually sparse, so it is tiny compared with the table, and it finds rows by primary key quickly. The word is "most" and not "all", which leaves room for heap and hash tables.</p>`,
 note:`The key rests on the sentence that database designers usually create a primary index on the primary key of large tables.`,
 idea:`<p>The larger the table, the more a sparse index saves. In the book's example, 250,000 table blocks need only 625 index blocks, while a table of 3 blocks gains almost nothing.</p>`},
{id:'B8-3-10-4',sec:5,from:'book',label:'8.3.10 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 8.3.10, question 4',ansFrom:'ours',
 prompt:`<p>Inserts, updates, and deletes.</p>`,
 st:[{t:`A table update may cause an index block split.`,a:true,why:`An update of an indexed column inserts an entry for the new value, and that index block may be full.`,miss:{why:`The number of rows does not change, but the index entry moves. The new value may belong to a block that has no space left.`,tag:'update-moves-entry'}}],
 why:`<p>For the index, changing an indexed value is a delete followed by an insert. The old entry is marked as deleted in one block and the new one goes into another. If that block is full, it splits.</p>`,
 idea:`<p>If the update changes a column without an index, nothing happens in the index. Changing the color of a car leaves an index on its plate number exactly as it was.</p>`},

/* ---------- Challenge 8.3.1, level 1 ---------- */
{id:'B8-3-C1',sec:5,from:'book',label:'C 8.3.1',kind:'mcq',form:'Original: pick one',src:'Book challenge activity 8.3.1, level 1',ansFrom:'ours',
 prompt:`<p>Select the index entry that refers to the row for American Airlines flight 1154.</p>`,fig:ch8q_st('index',{table:TB8A.flight,on:'Airport',views:['dense'],per:12,letters:true}),
 o:['(a)','(b)','(c)','(d)','(e)','(f)','(g)','(h)','(i)','(j)','(k)','(l)'],a:8,
 miss:{0:{why:`(a) is ATL and points to flight 666.`,tag:'pointer-not-followed'},1:{why:`(b) is DME and points to flight 799.`,tag:'pointer-not-followed'},2:{why:`(c) is DUB and points to flight 140.`,tag:'pointer-not-followed'},3:{why:`(d) is DXB and points to flight 698.`,tag:'pointer-not-followed'},4:{why:`(e) is FRA and points to flight 552.`,tag:'pointer-not-followed'},5:{why:`(f) is HKG and points to flight 1107.`,tag:'pointer-not-followed'},6:{why:`(g) is LAX and points to flight 971.`,tag:'pointer-not-followed'},7:{why:`(h) is ORD too, but its pointer goes to flight 702. That is the other American Airlines flight from this airport.`,tag:'duplicate-value'},9:{why:`(j) is PHL and points to flight 803.`,tag:'pointer-not-followed'},10:{why:`(k) is SEA and points to flight 1222. Flight 1154 is row 11 of the table, but the index has an order of its own.`,tag:'same-order-as-table'},11:{why:`(l) is SJC and points to flight 1001.`,tag:'pointer-not-followed'}},
 why:`<p>Flight 1154 departs from ORD. Two entries have the value ORD, because two flights leave from there. Only the pointers tell them apart: <b>(i)</b> goes to flight 1154 and (h) goes to flight 702.</p>`,
 idea:`<p>When a value repeats, finding it once is not the end of the search. In an index on LastName with three entries Badr, all three pointers must be followed to find the right person.</p>`}
);

/* ================= Part B: extra questions on new small cases ================= */
function ch8q_x(n,sec,o){return Object.assign({id:'X8A-'+n,sec:sec,from:'new',label:'X'+n,kind:'mcq',form:'Extra: multiple choice',src:'Written for this deck',ansFrom:'ours'},o)}
/* 1 Storage media and blocks */
QB.push(
ch8q_x(1,1,{
 prompt:`<p>A magnetic disk has an access time of 10,000 microseconds and a transfer rate of 0.1 gigabytes per second. The database reads <b>one</b> block of 4,000 bytes (1 gigabyte = 1 billion bytes). Which change shortens this read the most?</p>`,
 o:['The transfer rate rises to 0.2 gigabytes per second','The block size falls to 2,000 bytes','The access time falls to 9,900 microseconds','The rate rises to 0.2 and the block falls to 2,000 bytes'],a:2,
 miss:{0:{why:`The transfer takes only 40 microseconds, so a rate twice as high saves 20 of about 10,000.`,tag:'transfer-overrated'},1:{why:`Half a block saves half of the transfer, which is 20 microseconds.`,tag:'transfer-overrated'},3:{why:`Both together bring the transfer from 40 down to 10 microseconds. That saves 30, still less than the 100 of the right answer.`,tag:'transfer-overrated'}},
 why:`<p>The read takes 10,000 microseconds until the first byte arrives and then 4,000 / 0.1 billion = 0.00004 seconds, or 40 microseconds, for the transfer. A change of only 1% in the access time saves 100 microseconds, which is more than the whole transfer.</p>`,
 idea:`<p>For small reads the waiting before the first byte is almost everything. On a disk like this, bringing one block or ten neighbouring blocks takes nearly the same time, 10,040 against 10,400 microseconds.</p>`}),
ch8q_x(2,1,{
 prompt:`<p>Disk: access time 10,000 microseconds, transfer rate 0.1 gigabytes per second. Flash: access time 100 microseconds, transfer rate 1 gigabyte per second. About how many times faster is flash for reading one block of 8,000 bytes, and for reading one file of 2 gigabytes in a single run? (1 gigabyte = 1 billion bytes.)</p>`,
 o:['93 times for the block and 10 times for the file','10 times for the block and 93 times for the file','10 times for the block and 10 times for the file','100 times for the block and 100 times for the file'],a:0,
 miss:{1:{why:`The two are swapped. A long run hides the access time, so there only the rates are compared.`,tag:'cases-swapped'},2:{why:`This compares only the transfer rates. For one small block the transfer is a tiny part of the time.`,tag:'access-time-ignored'},3:{why:`This compares only the access times. During a file of 2 gigabytes the first byte is waited for once.`,tag:'access-time-only'}},
 why:`<p>For the block the disk needs 10,000 + 80 microseconds and flash needs 100 + 8, which is about 93 times less. For the file the disk needs 20 seconds of transfer and flash 2 seconds, and the access times disappear beside that.</p>`,
 idea:`<p>"Faster" depends on how much is read at once. A car beats a bicycle clearly on a long road, but for a visit to the next house most of the time goes into finding the keys.</p>`}),
ch8q_x(3,1,{
 prompt:`<p>A database uses blocks of 16 kilobytes. It is moved from a disk with sectors of 4 kilobytes to a flash drive with pages of 2 kilobytes. What changes for the database system?</p>`,
 o:['It must use blocks of 2 kilobytes, because a block cannot be larger than a page.','It sends the same blocks, and the controller now cuts each one into 8 pages.','It sends eight small blocks instead of one, so that each block fills one page.','It sends the same blocks, and each one fills 4 pages as it filled 4 sectors.'],a:1,
 miss:{0:{why:`Blocks are usually larger than pages. The block size does not depend on the medium.`,tag:'block-tied-to-media'},2:{why:`The cutting happens inside the storage device. The database still works with one block of 16 kilobytes.`,tag:'database-sees-pages'},3:{why:`The first half is right. But a page here has 2 kilobytes, so 4 pages would hold only half of the block.`,tag:'unit-count'}},
 why:`<p>For the database nothing changes, because it does not know the size of sectors and pages. The controller of the disk cut a block into 16 / 4 = 4 sectors, and the controller of the flash drive cuts it into 16 / 2 = 8 pages.</p>`,
 idea:`<p>Each layer speaks its own unit and somebody in the middle translates. You order one carton of milk bottles, and whether the driver loads it as 6 or as 12 is not your concern.</p>`}),
ch8q_x(4,1,{
 prompt:`<p>Blocks have 8 kilobytes and flash pages have 4 kilobytes (1 kilobyte = 1,024 bytes). A query needs three rows of 100 bytes. Two of them stand in block 5 and one stands in block 9. How many bytes are transferred to main memory?</p>`,
 o:['300','8,192','24,576','16,384'],a:3,
 miss:{0:{why:`These are the bytes of the three rows. Storage never sends single rows.`,tag:'rows-travel'},1:{why:`This is two pages, one for each place. The unit that goes to main memory is the block and not the page.`,tag:'pages-for-blocks'},2:{why:`This is one block for each row. Two of the rows share block 5, and it is read once.`,tag:'block-per-row'}},
 why:`<p>The rows stand in two different blocks, so two whole blocks travel: 2 × 8,192 = 16,384 bytes. Of these, the query uses 300.</p>`,
 idea:`<p>Count different blocks, not rows. Fifty rows that stand together in one block cost one transfer, and two rows in two blocks cost two.</p>`}),
ch8q_x(48,1,{
 prompt:`<p>A booking system lies on flash memory with pages of 4 kilobytes. Most queries open one row by its key, and once a year a report reads whole tables. The administrator lowers the block size from 16 to 4 kilobytes. What is the effect?</p>`,
 o:[`Each booking carries fewer useless bytes, and the report needs fewer trips.`,`Each booking carries fewer useless bytes, and the report needs more trips.`,`Each booking needs four trips instead of one, and the report needs fewer trips.`,`Nothing changes for a booking, because the controller sent only the needed page before.`],a:1,
 miss:{0:{why:`The report must bring the same data in smaller pieces, so it needs more pieces.`,tag:'block-size-both-ways'},2:{why:`One row still lies in one block, whatever the size. So it is still one trip.`,tag:'one-row-one-block'},3:{why:`A page is a matter of the device. The database always receives a whole block, so before the change four pages travelled for one row.`,tag:'page-vs-block'}},
 why:`<p>One row costs one block before and after, and the smaller block brings fewer rows that nobody asked for. The report wants everything, and it now gets a quarter of the old amount with each trip.</p>`,
 idea:`<p>The same change helps one kind of query and hurts the other. All blocks of a database have one size, so the administrator must decide which of the two matters more.</p>`})
);

/* 2 Row and column storage */
QB.push(
ch8q_x(6,2,{
 prompt:`<p>A table has 10,000 rows of 150 bytes. Blocks have 8 kilobytes (1 kilobyte = 1,024 bytes), a row never crosses into another block, and nothing else uses space. How many blocks does the table need?</p>`,
 o:['184','185','186','189'],a:2,
 miss:{0:{why:`This divides all bytes, 1,500,000 / 8,192. It fills the last 92 bytes of each block with a piece of a row.`,tag:'rows-cut'},1:{why:`185 blocks hold 185 × 54 = 9,990 rows. The last 10 rows still need a block.`,tag:'rounded-down'},3:{why:`This uses blocks of 8,000 bytes, where only 53 rows fit.`,tag:'kilobyte-mixed'}},
 why:`<p>Round twice, in two directions. A block has 8,192 bytes, so 54 whole rows fit (8,100 bytes). Then 10,000 / 54 is a little more than 185, so 186 blocks are needed.</p>`,
 idea:`<p>What must fit inside is rounded down, and what must hold everything is rounded up. If 4 people fit into a car and 9 people travel, you need 3 cars.</p>`}),
ch8q_x(7,2,{
 prompt:`<p>Blocks have 4 kilobytes (1 kilobyte = 1,024 bytes), and a row never crosses into another block. A table has 6,000 rows of 1,365 bytes and uses 2,000 blocks. Then a new column makes every row 1 byte longer. How many blocks does the table use now?</p>`,
 o:['3,000','2,000','2,002','6,000'],a:0,
 miss:{1:{why:`Three rows used 4,095 bytes, so one byte was free in each block. Three rows now need three bytes more.`,tag:'spare-space'},2:{why:`This adds the 6,000 new bytes as if they could stand alone in two extra blocks.`,tag:'rows-cut'},3:{why:`This puts one row in each block. Two rows of 1,366 bytes still fit easily.`,tag:'one-row-per-block'}},
 why:`<p>Before, 3 × 1,365 = 4,095 bytes fitted into 4,096. Now three rows would need 4,098 bytes, so only two fit. 6,000 / 2 = 3,000 blocks, and each block wastes 1,364 bytes.</p>`,
 idea:`<p>With large rows, the number of rows in a block jumps in whole steps. A shelf of 100 cm holds three boxes of 33 cm but only two boxes of 34 cm, and then 32 cm stay empty.</p>`}),
ch8q_x(56,2,{
 prompt:`<p>In Book the long column Description is moved to a separate area, and each row keeps a link to it. Before, only one row fitted in a block, and now many do. The block of a wanted row is always known. How does the number of blocks change for three queries: the average price of all books, the title of one book, and the title and description of one book?</p>`,
 o:[`Fewer for the average, fewer for the title, more with the description`,`The same for the average, fewer for the title, more with the description`,`Fewer for the average, the same for the title, more with the description`,`Fewer for the average, the same for the title, the same with the description`],a:2,
 miss:{0:{why:`One row lay in one block before, and it still does. A trip never brings less than one block.`,tag:'one-row-one-block'},1:{why:`The average reads the price of every book. The rows are now short, so all of them lie in fewer blocks.`,tag:'short-rows-fewer-blocks'},3:{why:`The description lies in another place now. The link must be followed, and that is a second read.`,tag:'link-second-read'}},
 why:`<p>Shorter rows help whoever reads many of them. One row costs one block before and after. Whoever needs the long column pays with an extra read.</p>`,
 idea:`<p>A smaller table is not faster for every query. Ask for each one how many rows it touches and whether it needs the column that was moved out.</p>`}),
ch8q_x(9,2,{
 prompt:`<p>Sale has 1,000,000 rows, and a block has 4,096 bytes. Values and rows never cross into another block. How many blocks does this query read in column-oriented and in row-oriented storage?</p><pre class="code" data-lang="plain">SELECT ShopCode, SUM(Amount)
FROM Sale
GROUP BY ShopCode;</pre>`,
 fig:ch8q_st('layout',{cols:[{name:'SaleID',bytes:8},{name:'ShopCode',bytes:4},{name:'Amount',bytes:8},{name:'SaleNote',bytes:60}],count:1000000,blockBytes:4096,queries:[{label:'Total amount of each shop',cols:['ShopCode','Amount']}]}),
 o:['1,954 by column and 19,608 by row','2,931 by column and 19,608 by row','2,931 by column and 2,933 by row','19,591 by column and 19,608 by row'],a:1,
 miss:{0:{why:`These are the blocks of Amount only. The database also has to know the shop of each amount.`,tag:'group-column-forgotten'},2:{why:`The second number packs only the 12 needed bytes of each row. In row-oriented storage the note and the ID travel along.`,tag:'rows-without-other-columns'},3:{why:`The first number counts all four columns. The blocks of SaleID and SaleNote are never opened.`,tag:'all-columns-read'}},
 why:`<p>By column, ShopCode has 1,024 values in a block and needs 977 blocks, and Amount has 512 and needs 1,954, together 2,931. By row, 80 bytes give 51 rows in a block, so 19,608 blocks.</p>`,
 idea:`<p>A wide column that nobody asks for costs nothing in columnar storage and a lot in row storage. If SaleNote had 600 bytes instead of 60, the first number would stay at 2,931 and the second would grow to 166,667.</p>`}),
ch8q_x(10,2,{
 prompt:`<p>A table has 5 columns. A yearly report reads 10,000 blocks in row-oriented storage and 2,000 blocks in column-oriented storage. Reading one single row takes 1 block in row-oriented and 5 blocks in column-oriented storage. For how many single-row reads per report do both kinds of storage read the same number of blocks?</p>`,
 o:['8,000','1,600','2,500','2,000'],a:3,
 miss:{0:{why:`8,000 is what one report saves. Each single-row read gives back 4 of these blocks.`,tag:'saving-not-divided'},1:{why:`This divides the saving by 5. The row-oriented storage also needs 1 block, so the difference for each read is only 4.`,tag:'difference-forgotten'},2:{why:`This divides 10,000 by 4 and forgets the 2,000 blocks that the report needs in column-oriented storage.`,tag:'difference-forgotten'}},
 why:`<p>Column-oriented storage saves 8,000 blocks on the report and loses 5 - 1 = 4 blocks on each single row. The two are equal at 8,000 / 4 = 2,000 reads. Check: 10,000 + 2,000 = 2,000 + 5 × 2,000 = 12,000.</p>`,
 idea:`<p>Neither storage is better in itself, the mix of queries decides. A shop with one report and 50,000 single orders in the same time belongs to row-oriented storage.</p>`}),
ch8q_x(11,2,{
 prompt:`<p>Person has 1,000,000 rows, and a block has 4,096 bytes. A query reads <b>all three columns of all rows</b>. How many blocks does it read in each kind of storage, without compression?</p>`,
 fig:ch8q_st('layout'),
 o:['3,176 by column and 8,065 by row','8,078 by column and 8,065 by row','8,078 by column and 24,195 by row','24,195 by column and 8,065 by row'],a:1,
 miss:{0:{why:`3,176 covers Income and PostalCode. This query needs Name too, and with 20 bytes it is the widest column.`,tag:'column-forgotten'},2:{why:`This reads the rows once for each column. One pass over the rows already brings all three.`,tag:'pass-per-column'},3:{why:`Each column has its own blocks, but they are smaller. Three columns do not make three copies of the table.`,tag:'pass-per-column'}},
 why:`<p>By column, Name needs 4,902 blocks, PostalCode 1,222 and Income 1,954, which gives 8,078. By row it is 8,065. The same bytes are read either way, so the difference is only in how well they fill the blocks.</p>`,
 idea:`<p>Columnar storage wins by leaving columns out. Reading one whole row is where it loses: 3 blocks here against 1. Reading everything is close to a draw.</p>`})
);

/* 3 Heap and sorted tables */
QB.push(
ch8q_x(12,3,{
 prompt:`<p>A heap table has six rows in spaces 1 to 6, and the free space behind them is the end of the table. The rows in space 3, then in space 6, then in space 2 are deleted. After that two rows are inserted. What does the free space list look like now?</p>`,
 fig:ch8q_st('heap',{table:ch8q_t('Guest','Space GuestName',['1|Huda','2|Omar','3|Lina','4|Sami','5|Noor','6|Badr'],8),holes:[]}),
 o:['Space 3, then the end of the table','Space 6, then the end of the table','Space 2, then the end of the table','Only the end of the table'],a:0,
 miss:{1:{why:`This fills the spaces from top to bottom, 2 and then 3. The list follows the order of the deletions and not the position.`,tag:'position-order'},2:{why:`This fills the space that was freed first. A new free space goes to the front of the list, so the last one is used first.`,tag:'list-order'},3:{why:`This keeps only the newest free space and forgets the others. Each new free space is linked to the one before, so none is lost.`,tag:'link-lost'}},
 why:`<p>After the three deletions the list is 2, 6, 3, end, because each deleted space is put in front. The two inserts take 2 and 6. Space 3 was freed first, so it is still waiting.</p>`,
 idea:`<p>Write the list down after each step and always work at its front. With the deletions 4, 1 and then one insert, the row lands in space 1, and 4 is next.</p>`}),
ch8q_x(13,3,{
 prompt:`<p>The heap table below is full except for the free space at its end. These steps follow one after another: delete Dana, insert Pia, delete Ali, delete Esra, insert Qays, insert Rana. Then the table is read from the first space to the last. In which order do the names appear?</p>`,
 fig:ch8q_st('heap',{table:ch8q_t('Guest','Space GuestName',['1|Ali','2|Bana','3|Cem','4|Dana','5|Esra'],8),holes:[]}),
 o:['Bana, Cem, Pia, Qays, Rana','Qays, Bana, Cem, Pia, Rana','Rana, Bana, Cem, Pia, Qays','Rana, Bana, Cem, Qays, Pia'],a:2,
 miss:{0:{why:`This stores each new row at the end. The free spaces inside the table come first in the list.`,tag:'insert-at-end'},1:{why:`This gives Qays the space of Ali, which was freed first. Esra was deleted later, so her space is at the front.`,tag:'list-order'},3:{why:`Here Pia went to the end of the table. But Dana was already deleted, so the pointer was at her space.`,tag:'insert-at-end'}},
 why:`<p>Pia takes the space of Dana. Then Ali and Esra are deleted, and the list starts with the space of Esra. Qays goes there, and Rana goes to the space of Ali at the top of the table.</p>`,
 idea:`<p>The position in a heap says nothing about the age of a row. The newest order may stand first, so a query that wants the orders by date must sort them.</p>`}),
ch8q_x(57,3,{
 prompt:`<p>Person is sorted on the pair (CityName, LastName). Query A asks for the people of Taif in the order of LastName. Query B asks for everybody with the last name Zaki. Query C asks for all people in the order of LastName. For which queries do the wanted rows already stand together in the needed order?</p>`,
 o:[`For A and B`,`Only for A`,`For A and C`,`For all three`],a:1,
 miss:{0:{why:`A Zaki can live in any city, so these rows are spread over the whole table.`,tag:'second-sort-column'},2:{why:`The table is ordered by city first. Last names begin again from the front in every city.`,tag:'second-sort-column'},3:{why:`Only A names the first column of the pair. The second column alone gives no order.`,tag:'second-sort-column'}},
 why:`<p>The people of one city stand side by side, and among them the last names are in order. Across cities the last names are mixed.</p>`,
 idea:`<p>A telephone book for a whole country works like this. If you know the city, you find the name at once, and without the city you must look in every part.</p>`}),
ch8q_x(15,3,{
 prompt:`<p>A block of a sorted table holds at most 6 rows, and this one is full. Rows with the values 33, 31, 32 and 35 are inserted, one after another. A full block splits in two, with half of its rows in each part, before the new row goes in. How many rows are in each block at the end?</p>`,
 fig:ch8q_st('split',{values:[12,15,21,30,34,40],insert:33,cap:6,noun:'table block'}),
 o:['6 and 4 rows','3, 3 and 4 rows','3 and 7 rows','5 and 5 rows'],a:1,
 miss:{0:{why:`This leaves the full block alone and collects the new rows in a second one. That is what a chain in a hash table does.`,tag:'chain-in-sorted'},2:{why:`This stops after the first split. The second block reaches 6 rows, so the last insert finds it full.`,tag:'second-split-missed'},3:{why:`This shares all rows evenly at the end. A split moves rows only once, and the new values all fall into the upper half.`,tag:'even-sharing'}},
 why:`<p>The insert of 33 splits the block into 12, 15, 21 and 30, 34, 40. The values 33, 31 and 32 all belong to the second part, which then has 6 rows. The insert of 35 finds it full, so it splits again into 30, 31, 32 and 33, 34, 40, and 35 joins the last one.</p>`,
 idea:`<p>Inserts that fall close together keep splitting the same region, while other blocks stay half empty. If values only ever grow, like order numbers, the left half of each split never gets another row.</p>`}),
ch8q_x(16,3,{
 prompt:`<p>A table is sorted on TicketNumber and has the numbers 1 to 50,000 without gaps. Each block is full with 100 rows. The block with the first wanted row is already known. How many table blocks does this query read?</p><pre class="code" data-lang="plain">SELECT * FROM Ticket
WHERE TicketNumber >= 4951
AND TicketNumber <= 5150;</pre>`,
 o:['200','2','500','3'],a:3,
 miss:{0:{why:`This is one block for each of the 200 rows, which could happen in a heap. Here the rows stand side by side.`,tag:'block-per-row'},1:{why:`200 / 100 = 2 would be right if the range started at the beginning of a block. It starts in the middle.`,tag:'range-crosses-blocks'},2:{why:`This is the whole table. In a sorted table the database can stop after the end of the range.`,tag:'whole-table'}},
 why:`<p>Block 50 holds the numbers 4,901 to 5,000, block 51 holds 5,001 to 5,100, and block 52 holds 5,101 to 5,200. The range touches all three, and it uses only half of the first and half of the last.</p>`,
 idea:`<p>A range of rows can touch one block more than the division says. Two weeks are 14 days, but 14 days that start on a Wednesday touch three calendar weeks.</p>`}),
ch8q_x(49,3,{
 prompt:`<p>A heap table and a table sorted on FlightNumber hold the same rows, with some free space in every block of the sorted one. In both, flight 640 is deleted, and then flight 205 is inserted. Where is flight 205 written?</p>`,
 o:[`In the heap into the space of 640. In the sorted table into free space of the block for its range, and links are changed.`,`In both into the space of 640, because it is the space that was freed last.`,`In the heap at the end. In the sorted table between its neighbours, after the later rows have moved down.`,`In the heap into the space of 640. In the sorted table between its neighbours, after the later rows have moved down.`],a:0,
 miss:{1:{why:`That is the rule of a heap. In the sorted table 205 belongs to a different range than 640.`,tag:'heap-rule-in-sorted-table'},2:{why:`The space of 640 stands at the front of the free space list, before the end of the table. And a sorted table does not move its rows down.`,tag:'free-space-list-order'},3:{why:`The heap part is right. But moving all later rows would be very slow, so the sorted table changes two links instead.`,tag:'sorted-moves-rows'}},
 why:`<p>A heap uses the space that was freed last, whatever row comes. A sorted table must keep 205 in the block of its range, but inside the block any free space will do, because the order is kept by links.</p>`,
 idea:`<p>"Sorted" does not mean that every row stands physically behind the one before it. The blocks hold ranges, and inside a block the links tell the order.</p>`})
);

/* 4 Hash tables and clusters */
QB.push(
ch8q_x(18,4,{
 prompt:`<p>Seat is a hash table on SeatNumber with the function modulo 7. A block holds 2 rows. The eight rows were inserted in the order shown, from top to bottom. How many blocks are read to find SeatNumber 16?</p>`,
 fig:ch8q_st('hash',{table:TB8A.seats,key:'SeatNumber',buckets:[7],find:'16'}),
 o:['5','1','4','3'],a:3,
 miss:{0:{why:`5 rows of this bucket are looked at, but two of them come with each block.`,tag:'rows-for-blocks'},1:{why:`The function leads directly to the bucket. This bucket has several blocks, and they are read along the chain.`,tag:'hash-always-one'},2:{why:`Seat 16 is the seventh row, and with 2 rows in a block that would be block 4 of a heap. A hash table does not store rows in load order.`,tag:'load-order-in-hash'}},
 why:`<p>16 divided by 7 leaves 2. The seats 23, 9, 30, 44 and 16 all leave 2, so they share bucket 2 in the blocks (23, 9), (30, 44) and (16). The search starts at the first block and finds 16 in the third.</p>`,
 idea:`<p>"The place is computed" is true for the bucket and not for the row. If seat 37 is asked for, which also leaves 2 and does not exist, the same three blocks are read before the answer is no.</p>`}),
ch8q_x(19,4,{
 prompt:`<p>Seat is a hash table on SeatNumber with the function modulo 7. A block holds 2 rows, and each bucket has one block from the start. After the eight rows are inserted, how many blocks belong to the table?</p>`,
 fig:ch8q_st('hash',{table:TB8A.seats,key:'SeatNumber',buckets:[7]}),
 o:['7','5','4','10'],a:3,
 miss:{0:{why:`These are the first blocks of the 7 buckets. Two buckets have more than 2 rows and need further blocks.`,tag:'overflow-forgotten'},1:{why:`These are the blocks that contain rows. The five empty buckets have their block as well.`,tag:'empty-buckets-forgotten'},2:{why:`8 rows / 2 would be a heap without gaps. Here most of the rows crowd into bucket 2.`,tag:'load-order-in-hash'}},
 why:`<p>Bucket 2 gets five rows and needs three blocks. Bucket 5 gets 12, 19 and 26 and needs two. The other five buckets keep their one empty block. 3 + 2 + 5 = 10 blocks for eight rows.</p>`,
 idea:`<p>A hash table pays for speed with space that stays empty. A hotel that gives each family name a corridor of its own needs corridors for names that never come.</p>`}),
ch8q_x(20,4,{
 prompt:`<p>A hash table has 1,200,000 rows, evenly spread over 1,000 buckets, and 40 rows fit into a block. A dynamic hash function then raises the number of buckets to 10,000, and the rows are spread evenly again. How many blocks are read at most to find one row by its hash key, before and after?</p>`,
 o:['30 and 3','1,200 and 120','1 and 1','30 and 30'],a:0,
 miss:{1:{why:`These are the rows in one bucket. They come in blocks of 40.`,tag:'rows-for-blocks'},2:{why:`This is true only while each bucket has a single block. With 1,200 rows in a bucket there are many.`,tag:'hash-always-one'},3:{why:`The rows do not stay in their old buckets. A dynamic hash function distributes them over all the buckets.`,tag:'rows-not-moved'}},
 why:`<p>With 1,000 buckets each has 1,200 rows, which is a chain of 1,200 / 40 = 30 blocks. With 10,000 buckets each has 120 rows, which is 3 blocks. The total number of rows stays the same, only the chains get shorter.</p>`,
 idea:`<p>The length of the chain is what a search pays for. If this table grew to 12,000,000 rows and the buckets stayed at 10,000, the chains would be back at 30 blocks.</p>`}),
ch8q_x(21,4,{
 prompt:`<p>The hash keys of a table are 5, 10, 15 and so on up to 10,000, so there are 2,000 rows. A block holds 50 rows. Which hash function gives the <b>shortest</b> longest chain?</p>`,
 o:['modulo 20','modulo 25','modulo 11','modulo 15'],a:2,
 miss:{0:{why:`Multiples of 5 leave only 0, 5, 10 or 15 here. So 4 of the 20 buckets are used, with 500 rows and 10 blocks each.`,tag:'more-buckets-always-better'},1:{why:`This has the most buckets, but only 0, 5, 10, 15 and 20 can occur. Those 5 buckets have 400 rows and 8 blocks each.`,tag:'more-buckets-always-better'},3:{why:`Only the remainders 0, 5 and 10 occur, so 3 buckets take all rows, with about 14 blocks each.`,tag:'more-buckets-always-better'}},
 why:`<p>11 has no factor in common with 5, so the keys leave every remainder from 0 to 10. Each bucket gets about 182 rows, which is 4 blocks. The other functions have more buckets, but most of them stay empty.</p>`,
 idea:`<p>Do not count the buckets that exist, count the ones that are used. If all room numbers end in 00, then modulo 100 sends every room to bucket 0, although there are 100 buckets.</p>`}),
ch8q_x(22,4,{
 prompt:`<p>Student is a hash table on StudentID with 900 blocks, and no bucket has more than one block. There is no index. StudentID and EmailAddress are both unique. How many blocks are read <b>at most</b> for each query?</p><pre class="code" data-lang="plain">Query 1: SELECT * FROM Student WHERE StudentID = 4471;
Query 2: SELECT * FROM Student WHERE EmailAddress = 'a@x.org';</pre>`,
 o:['1 and 1','1 and 900','900 and 900','900 and 1'],a:1,
 miss:{0:{why:`EmailAddress is unique, but the hash function works on StudentID. From an address no bucket can be computed.`,tag:'unique-means-fast'},2:{why:`For query 1 the bucket is computed from 4471, so one block is enough.`,tag:'hash-ignored'},3:{why:`The two are swapped. The hash key of this table is StudentID.`,tag:'cases-swapped'}},
 why:`<p>A hash table is fast for one question only, the value of its hash key. Query 1 gives this value. Query 2 does not, so the blocks are read one after another, and the address may be in the last one.</p>`,
 idea:`<p>Check the column in WHERE against the column that places the rows. A table sorted by date does not help to find a price, and a shelf ordered by author does not help to find a red book.</p>`}),
ch8q_x(23,4,{
 prompt:`<p>There are 100 departments with rows of 100 bytes, and each department has 50 employees with rows of 200 bytes. A block has 4,000 bytes, and rows never cross blocks. In a table cluster, each department row is followed by its employees. How many blocks contain department rows, with separate tables and with the cluster?</p>`,
 o:['3 and 3','100 and 100','3 and 255','3 and 100'],a:3,
 miss:{0:{why:`The department rows no longer stand next to each other. Fifty employees lie between one department and the next.`,tag:'cluster-as-separate'},1:{why:`In a table of their own, 40 department rows fit into one block.`,tag:'block-per-row'},2:{why:`These are all the blocks of the cluster. Many of them hold employees only.`,tag:'all-blocks-counted'}},
 why:`<p>Separately, 4,000 / 100 = 40 rows fit into a block, so 100 departments need 3 blocks. In the cluster, one group takes 100 + 50 × 200 = 10,100 bytes, which is more than two blocks. Two departments never share a block, and so 100 blocks contain one.</p>`,
 idea:`<p>What stands together for one query is torn apart for another. Books shelved with all their translations are perfect for a reader of one title, while someone who wants a list of the originals walks along every shelf.</p>`}),
ch8q_x(50,4,{
 prompt:`<p>Every Friday a table receives five million rows, in no particular order. During the week it only answers queries for a period, from one date to another. Which plan follows the advice of the chapter?</p>`,
 o:[`Load into a heap, then restructure it into a table sorted on the date.`,`Load straight into a table sorted on the date, since the queries decide the structure.`,`Load into a heap and leave it, since loading is the heaviest work of the week.`,`Load into a heap, then restructure it into a hash table with the date as hash key.`],a:0,
 miss:{1:{why:`The final structure is right, but rows in no order would split full blocks again and again while they are loaded.`,tag:'load-into-sorted'},2:{why:`Then every query of the week has to read the whole table, because the days of a period can lie in any block.`,tag:'heap-and-ranges'},3:{why:`The hash function scatters neighbouring dates over the buckets, so a period would be spread over all of them.`,tag:'hash-and-ranges'}},
 why:`<p>A heap takes in many rows fastest, and a sorted table answers ranges best. The two jobs come one after the other, so the table can have one structure for the loading and another for the week.</p>`,
 idea:`<p>A period is a range, even when the question speaks of dates. Whenever a query says from and to, a hash table is out.</p>`})
);

/* 5 Single-level indexes */
QB.push(
ch8q_x(51,5,{
 prompt:`<p>Flight is sorted on DepartureAirport, and many flights leave from the same airport. A sparse index holds the first airport of each block: ATL, FRA, ORD, SEA. A query wants all flights from ORD, and none may be missed. Which table blocks must be read?</p>`,
 o:[`Only the ORD block, because the index names it.`,`The ORD block and the SEA block, because flights from ORD may go on behind the entry.`,`The FRA block and the ORD block, because flights from ORD may begin before the entry.`,`All four, because a sparse index cannot be used when values repeat.`],a:2,
 miss:{0:{why:`The entry says only which value stands first in the block. The block before it can end with the same value.`,tag:'sparse-entry-is-first-value'},1:{why:`The SEA block starts with SEA, and the table is sorted. No ORD can come after it.`,tag:'sparse-entry-is-first-value'},3:{why:`A sparse index needs a table that is sorted on the column. The values may repeat.`,tag:'sparse-needs-unique'}},
 why:`<p>The FRA block begins with FRA and ends somewhere before the second block border. Its last rows may already be flights from ORD. The ORD block follows, and the SEA block can hold none, because everything in it is SEA or later.</p>`,
 idea:`<p>An entry of a sparse index marks where a block begins, not where a value begins. For a unique column this makes no difference, and for a repeated one it does.</p>`}),
ch8q_x(26,5,{
 prompt:`<p>A sorted table has 6,400,000 rows. A table block holds 40 rows and an index block holds 400 entries, and all blocks are full. Now one row is added at the end. How many blocks do a dense index and a sparse index on the sort column need then?</p>`,
 o:['16,001 and 400','16,001 and 401','160,001 and 4,001','16,000 and 400'],a:1,
 miss:{0:{why:`One row more usually does not change a sparse index. Here all table blocks were full, so the row opens a new block, and that block needs an entry.`,tag:'new-table-block'},2:{why:`This puts 40 entries into an index block. 40 is the number of rows in a table block.`,tag:'capacities-mixed'},3:{why:`These are the numbers before the insert. Every block was full, so nothing is left for another entry.`,tag:'full-blocks-forgotten'}},
 why:`<p>The dense index gets entry 6,400,001, and 6,400,001 / 400 rounds up to 16,001 blocks. The table now has 160,001 blocks, so the sparse index has 160,001 entries, and that rounds up to 401 blocks.</p>`,
 idea:`<p>A sparse index grows with the blocks and not with the rows. The next 39 rows fit into the new table block, so they add 39 dense entries and no sparse entry.</p>`}),
ch8q_x(27,5,{
 prompt:`<p>Flight is sorted on FlightCode. Index I is on FlightCode and has one entry for each row. Index J is on FareClass and also has one entry for each row. Which description is right?</p>`,
 o:['Both are primary, because each has an entry for every row','Both are secondary, because a primary index is sparse','I is primary and sparse, and J is secondary and dense','I is primary, J is secondary, and both are dense'],a:3,
 miss:{0:{why:`The number of entries decides between dense and sparse. For primary or secondary, only the column counts, and a table has one primary index at most.`,tag:'two-questions-mixed'},1:{why:`A primary index is <b>usually</b> sparse. I is on the sort column, and that alone makes it primary.`,tag:'usually-means-always'},2:{why:`The names primary and secondary are right. But I has one entry for each row, so it is dense.`,tag:'usually-means-always'}},
 why:`<p>Answer two separate questions for each index. Is it on the sort column? I is, J is not. How many entries does it have? Both have one for each row, so both are dense. For J there is no other way, while I could have been sparse.</p>`,
 idea:`<p>Only one of the four combinations is impossible, a secondary index that is sparse. In a table sorted by date, an index with the first price of each block would say nothing about the prices behind it.</p>`}),
ch8q_x(28,5,{
 prompt:`<p>Customer has 1,000,000 rows and 500 different cities. An index on CityName uses 12 bytes for a value and 8 bytes for a pointer, in blocks of 4,000 bytes. With one entry for each row it needs 5,000 blocks. How many does it need if each city is written once, followed by all its pointers? Assume that the blocks are filled completely.</p>`,
 o:['3,000','5,000','2,002','3'],a:2,
 miss:{0:{why:`This drops the pointers and keeps the repeated values. It should be the other way round.`,tag:'wrong-part-saved'},1:{why:`This is the size with one value in each row. The repeated values take 12 of every 20 bytes, and most of them now disappear.`,tag:'values-free'},3:{why:`This gives each city one pointer. All 1,000,000 rows still need a pointer of their own.`,tag:'one-pointer-per-value'}},
 why:`<p>The values take 500 × 12 = 6,000 bytes and the pointers take 1,000,000 × 8 = 8,000,000 bytes. Together that is 8,006,000 / 4,000, so 2,002 blocks. The index still refers to every row, so it is still large.</p>`,
 idea:`<p>Ask what repeats and what does not. In a list of 300 students in 3 classes, the class names can be written 3 times instead of 300, but 300 student names remain.</p>`}),
ch8q_x(29,5,{
 prompt:`<p>An index block holds 4 entries. A sorted dense index has the two full blocks (ATL, DUB, FRA, HKG) and (LAX, ORD, PHL, SEA). A row with the airport GVA is inserted into the table. What does the index look like afterwards?</p>`,
 o:['(ATL, DUB) (FRA, GVA, HKG) (LAX, ORD, PHL, SEA)','(ATL, DUB, FRA, GVA) (HKG, LAX, ORD, PHL) (SEA)','(ATL, DUB, FRA, HKG) (GVA) (LAX, ORD, PHL, SEA)','(ATL, DUB, FRA, HKG) (LAX, ORD) (PHL, SEA, GVA)'],a:0,
 miss:{1:{why:`The order is right, but every block was rewritten to push the entries along. A split touches only the full block and one new block.`,tag:'entries-shifted'},2:{why:`This links an extra block as a hash table does. HKG now comes before GVA, so the index is no longer sorted.`,tag:'chain-in-index'},3:{why:`GVA was put at the end. A sorted index has one right place for it, between FRA and HKG.`,tag:'insert-at-end'}},
 why:`<p>GVA belongs between FRA and HKG, and that block is full. The block splits, half of its entries move to a new block, and then GVA has space beside FRA and HKG. The block with LAX is not touched.</p>`,
 idea:`<p>A split repairs the problem where it happens. If you need space for one more book on a full shelf, you put half of that shelf on a new one and leave the rest of the library alone.</p>`}),
ch8q_x(30,5,{
 prompt:`<p>Order is sorted on OrderID. It has a sparse index on OrderID and a dense index on CustomerID. One row is deleted. It is not the first row of its block, and no table blocks are merged. In which index is an entry removed or marked as deleted?</p>`,
 o:['In both indexes','Only in the index on CustomerID','Only in the index on OrderID','In neither index'],a:1,
 miss:{0:{why:`The sparse index has no entry for this row. Its entry belongs to the block, and the block still exists.`,tag:'sparse-entry-per-row'},2:{why:`It is the other way round. OrderID is the sort column, but its index has one entry for each block only.`,tag:'dense-sparse-swapped'},3:{why:`The dense index has an entry for each row. If it stayed as it was, its pointer would lead to a row that is gone.`,tag:'dense-entry-kept'}},
 why:`<p>In a dense index each row has its own entry, so the entry goes with the row. In a sparse index an entry goes only when a whole table block disappears, for example when two blocks merge.</p>`,
 idea:`<p>Count what an entry stands for before you decide whether it changes. If one student leaves a class, the list of students gets shorter, but the list of classes does not.</p>`}),
ch8q_x(31,5,{
 prompt:`<p>Product is a heap table with 3 indexes, on ProductCode, Price and CityName. It has a fourth column, Color, without an index. These four statements each touch one row: insert a row, change a price, delete a row, change a color. How many times is an index entry inserted or marked as deleted?</p>`,
 o:['4','7','8','10'],a:2,
 miss:{0:{why:`This counts one entry for each statement. An insert needs a new entry in all three indexes.`,tag:'one-entry-per-statement'},1:{why:`Changing the price was counted once. The old entry is marked and a new entry is inserted, because the value belongs to another place.`,tag:'update-counted-once'},3:{why:`This also gives two to the change of the color. No index contains that column, so no index changes.`,tag:'unindexed-update'}},
 why:`<p>The insert adds 3 entries, one in each index. The new price marks one entry as deleted and inserts one, which is 2. The deletion marks 3. The color costs nothing, so the sum is 3 + 2 + 3 + 0 = 8.</p>`,
 idea:`<p>Inserts and deletes touch every dense index, and an update touches only the indexes of the changed columns. With 6 such indexes, one new row would mean 6 new entries, while a new price would still mean 2 changes.</p>`})
);

/* 6 Scans and binary search */
QB.push(
ch8q_x(32,6,{
 prompt:`<p>A table has 10,000 blocks with 20 rows each, and a single-level index on CityName has 100 blocks. A query selects 10% of the rows by CityName, and these rows are spread evenly over the whole table. Each block is read once at most. How many blocks does an index scan with its table blocks read, and how many does a table scan read?</p>`,
 o:['1,100 and 10,000','100 and 10,000','20,100 and 10,000','10,100 and 10,000'],a:3,
 miss:{0:{why:`10% of the rows are not 10% of the blocks. The rows are spread out, so about two of them stand in every block.`,tag:'rows-share-as-blocks'},1:{why:`The index gives only pointers. The rows still have to be fetched.`,tag:'table-block-forgotten'},2:{why:`This is one table block for each of the 20,000 rows. The table has only 10,000 blocks, and each is read once.`,tag:'block-per-row'}},
 why:`<p>10% of 200,000 rows are 20,000 rows, which is two in each of the 10,000 blocks. So the index scan reads its 100 blocks and then the whole table. A table scan reads the 10,000 blocks at once and is better here.</p>`,
 idea:`<p>A hit ratio that sounds low may already be too high for an index. If you need two words from every page of a book, the index at the back only adds pages to read.</p>`}),
ch8q_x(33,6,{
 prompt:`<p>A heap table has 40 million rows of 250 bytes. An index on CustomerID has entries of 10 bytes, and blocks have 4,000 bytes. The disk transfers 0.2 gigabytes per second (1 gigabyte = 1 billion bytes). How many seconds do a complete table scan and a complete index scan take, counting only the transfer?</p>`,
 o:['50 and 2','50 and 5','25 and 1','50 and 0.125'],a:0,
 miss:{1:{why:`This takes over the factor 10 from the book's example. The factor comes from the sizes, and here it is 250 / 10 = 25.`,tag:'factor-copied'},2:{why:`This is half of each, as if the scan stopped in the middle on average. The question asks for complete scans.`,tag:'average-for-complete'},3:{why:`This gives the index one entry for each table block. A heap table has no sort column, so all its indexes are dense.`,tag:'sparse-on-heap'}},
 why:`<p>All rows together have 40 million × 250 bytes = 10 gigabytes, and 10 / 0.2 = 50 seconds. The index has 40 million × 10 bytes = 0.4 gigabytes, and 0.4 / 0.2 = 2 seconds.</p>`,
 idea:`<p>For a dense index, the gain of a scan is the size of a row divided by the size of an entry. With rows of 30 bytes and entries of 15 bytes, the index scan would be only twice as fast.</p>`}),
ch8q_x(34,6,{
 prompt:`<p>A sorted single-level index has 3,000 blocks. A binary search reads at most log<sub>2</sub> 3,000, rounded up, which is 12 blocks. The table grows until the index has eight times as many blocks. How many index blocks does the search read at most now?</p>`,
 o:['96','15','13','20'],a:1,
 miss:{0:{why:`This multiplies the reads by eight, as a scan of the whole index would. A binary search throws half away with each read.`,tag:'linear-growth'},2:{why:`One read more is enough for twice as many blocks. Eight times as many means doubling three times.`,tag:'one-more-always'},3:{why:`This adds eight reads. Each extra read covers a doubling, and eight times is only three doublings.`,tag:'linear-growth'}},
 why:`<p>Eight times is 2 × 2 × 2, so three more halvings are needed, and 12 becomes 15. Direct check: the index has 24,000 blocks, and 2<sup>14</sup> = 16,384 is too small while 2<sup>15</sup> = 32,768 is enough.</p>`,
 idea:`<p>In a binary search, doubling the data costs one step. From 1,000 to 1,000,000 blocks is about ten doublings, so the search grows from 10 reads to 20.</p>`}),
ch8q_x(35,6,{
 prompt:`<p>A sorted index has 11 blocks, numbered 0 to 10. A binary search always reads the middle block of the part that is left. When two blocks are in the middle, it takes the one with the lower number. Which blocks does it read to find the value 99?</p>`,
 fig:ch8q_st('binary',{blocks:[[5,11,16],[20,26,30],[33,39,45],[47,52,58],[60,66,71],[78,83,88],[91,95,99],[104,110,117],[120,126,130],[133,139,147],[150,158,163]],find:99}),
 o:['5, then 8, then 6','5, then 6','5, then 8, then 7, then 6','5, then 7, then 6'],a:0,
 miss:{1:{why:`This goes to the neighbour of block 5, because the picture shows that 99 is close. The search does not know that and jumps to the middle.`,tag:'neighbour-step'},2:{why:`After block 8 the blocks 6 and 7 are left. The lower one is taken, so 6 is read first and 7 not at all.`,tag:'middle-rule'},3:{why:`After block 5 the blocks 6 to 10 are left, and the middle of these is 8. Block 7 is the middle of 5 to 10, but 5 was already read.`,tag:'middle-rule'}},
 why:`<p>The middle of 0 to 10 is 5, and block 5 ends with 88, so 99 is to the right. The middle of 6 to 10 is 8, and it starts with 120, so 99 is to the left. Of the blocks 6 and 7 the lower one is read, and 99 is its last value.</p>`,
 idea:`<p>A block that was read never belongs to the part that is left. Searching 0 to 6 starts at 3, and then either 0 to 2 or 4 to 6 remains, with the middle 1 or 5.</p>`}),
ch8q_x(36,6,{
 prompt:`<p>A table is sorted on TicketNumber and has 2,000,000 rows of 200 bytes. All blocks have 4,000 bytes, and an index entry has 10 bytes. TicketNumber has a sparse primary index, which is searched with a binary search. How many blocks are read at most to get one ticket, including the table block?</p>`,
 o:['8','251','9','14'],a:2,
 miss:{0:{why:`These are the index blocks only. The ticket itself is in one more block, in the table.`,tag:'table-block-forgotten'},1:{why:`This reads all 250 index blocks and one table block. That is an index scan and not a binary search.`,tag:'scan-for-binary'},3:{why:`This uses a dense index, with 5,000 blocks and 13 reads. The sparse index has one entry for each table block.`,tag:'dense-for-sparse'}},
 why:`<p>A block holds 20 rows, so the table has 100,000 blocks. The sparse index has 100,000 entries, and with 400 entries in a block that makes 250 blocks. Halving 250 takes at most 8 reads, because 2<sup>8</sup> = 256. The table block makes 9.</p>`,
 idea:`<p>Work from the rows upwards: rows, table blocks, entries, index blocks, reads. Skipping one of these steps gives a number that looks good and is wrong, for example a search over 100,000 "blocks" that are really entries.</p>`}),
ch8q_x(37,6,{
 prompt:`<p>Person is a heap table with 4,000 blocks. It has one index, on LastName, with 60 blocks. FirstName is not indexed and not unique. How many blocks are read for this query, which returns one row?</p><pre class="code" data-lang="plain">SELECT LastName FROM Person
WHERE FirstName = 'Omar';</pre>`,
 o:['7','61','4,060','4,000'],a:3,
 miss:{0:{why:`This is a binary search in the index and one table block. The index is sorted by last name, so it cannot be searched for Omar.`,tag:'wrong-column-index'},1:{why:`This scans the index and reads one table block. Its entries hold last names and pointers, and no first names.`,tag:'wrong-column-index'},2:{why:`The index is not read at all. It does not help to find Omar, and reading it would only add blocks.`,tag:'index-read-anyway'}},
 why:`<p>What matters is the column in WHERE and not the column after SELECT. FirstName has no index, so the database has to scan the table. Another Omar could stand in any block, so it reads all 4,000.</p>`,
 idea:`<p>A query with one result can be as slow as a query with thousands. If you look for the one green car in a car park and have a list by plate number, the list is of no use and you walk along every row.</p>`}),
ch8q_x(38,6,{
 prompt:`<p>Flight has 500 blocks and is sorted on FlightNumber, which is unique. There is no index. Flight 803 is in block 120, counting from 1, and it is the only flight of the airline Omni. AirlineName is not unique. How many blocks does a table scan read for each query?</p><pre class="code" data-lang="plain">Query 1: SELECT * FROM Flight WHERE FlightNumber = 803;
Query 2: SELECT * FROM Flight WHERE AirlineName = 'Omni';</pre>`,
 o:['120 and 120','120 and 500','1 and 500','500 and 500'],a:1,
 miss:{0:{why:`Both queries return the same row, but the database does not know that Omni has only one flight. A second one could stand in block 500.`,tag:'stop-too-early'},2:{why:`A table that is sorted on FlightNumber still has no pointer to block 120. A scan starts at the first block.`,tag:'sorted-means-direct'},3:{why:`Query 1 can stop in block 120, because no other row can have the number 803.`,tag:'scan-never-stops'}},
 why:`<p>A scan may stop as soon as no further match is possible. FlightNumber is unique, so query 1 ends in block 120. For the airline any later block could contain another match, so query 2 reads all 500.</p>`,
 idea:`<p>Whether a scan can stop depends on what the database knows and not on what the result turns out to be. Looking for your own bag, you stop when you find it. Looking for all black bags, you check every one.</p>`})
);
/* after the news that the exam has no calculations (2026-12-23): what the formulas mean. The last four are calculation questions that stood in the mock exam and the quick checks. */
QB.push(
ch8q_x(39,2,{
 prompt:`<p>In row-oriented storage, a new column makes every row longer. The number of rows and the block size stay the same. What is certain about a complete table scan?</p>`,
 o:[`It must read more blocks than before.`,`It cannot read fewer blocks than before.`,`It reads the same blocks, because it uses only the old columns.`,`It leaves more unused space at the end of each block.`],a:1,
 miss:{0:{why:`Usually it does, but the old blocks may have had enough unused space for the longer rows. Then nothing changes.`,tag:'always-more-blocks'},
  2:{why:`In row-oriented storage a row is stored in one piece, so the new column travels along even if nobody asks for it.`,tag:'layouts-swapped'},
  3:{why:`The unused space can also become smaller, because the longer rows may fill the end of the block better.`,tag:'waste-follows-row'}},
 why:`<p>Longer rows never let more rows fit in a block, so the table cannot need fewer blocks. Whether it needs more depends on the space that was free at the end of each block.</p>`,
 idea:`<p>A whole number changes in steps. If you put slightly thicker books on a shelf, the same number may still fit, until one of them suddenly does not.</p>`}),
ch8q_x(52,4,{
 prompt:`<p>Two hash tables with a fixed number of buckets have long chains. In the first the rows are spread evenly, but the table has grown very large. In the second nearly all keys fall into two of the buckets. The administrator gives both tables more buckets and spreads the rows again. For which table does this surely help?</p>`,
 o:[`Both, because more buckets always mean shorter chains.`,`The second. In the first all buckets were equally full already.`,`The first. In the second the same keys may fall together again.`,`Neither, because a row can never leave its bucket.`],a:2,
 miss:{0:{why:`This is true only if the rows really use the new buckets. The function may still send most keys to a few of them.`,tag:'more-buckets-vs-fair-function'},1:{why:`Equally full is not the same as short. All the chains of the first table were long, and with more buckets each gets fewer rows.`,tag:'deep-buckets-two-causes'},3:{why:`This holds as long as the function stays the same. Here the rows are spread again with a new calculation.`,tag:'rehash'}},
 why:`<p>Deep buckets have two causes. If there are too many rows for the buckets, more buckets are the cure. If the function treats the keys unfairly, the new buckets may simply stay empty.</p>`,
 idea:`<p>This is why the chapter names two different things: a function that spreads the keys fairly, and a dynamic function that adds buckets as the table grows. One does not replace the other.</p>`}),
ch8q_x(53,5,{
 prompt:`<p>Customer has a dense index on CityName. Three long columns that nobody uses are removed from the table, and the number of rows stays the same. What happens to the advantage that a scan of the whole index has over a table scan?</p>`,
 o:[`It becomes larger, because the index shrinks together with the table.`,`It stays the same, because both files still list the same rows.`,`It disappears, because a dense index now has as many blocks as the table.`,`It becomes smaller, because the table shrinks and the index does not.`],a:3,
 miss:{0:{why:`An entry holds a CityName and a pointer. Neither of them has become shorter.`,tag:'entry-independent-of-row'},1:{why:`The number of rows is the same, but the scan reads blocks, and shorter rows fill fewer of them.`,tag:'rows-vs-blocks'},2:{why:`Dense means one entry for each row, not one block for each block. An entry is still shorter than a row with several columns.`,tag:'dense-means-rows'}},
 why:`<p>The advantage comes from the difference between the length of a row and the length of an entry. The rows are now shorter, the entries are as long as before, and so the two files are closer in size.</p>`,
 idea:`<p>Everything that makes rows longer makes an index more valuable, and everything that makes them shorter does the opposite. The index itself notices neither.</p>`}),
ch8q_x(54,6,{
 prompt:`<p>City is a heap table. It has a sorted dense index of many blocks on CityName. A query asks for one name that does not exist, and it would come before all others in the alphabet. How much must be read until this is certain?</p>`,
 o:[`An index scan can stop after the first index block, a binary search reads several, and a table scan reads the whole table.`,`An index scan reads the whole index, a binary search reads several blocks, and a table scan reads the whole table.`,`An index scan and a binary search can both stop after the first index block, and a table scan reads the whole table.`,`An index scan and a table scan can both stop after the first block, and a binary search reads several.`],a:0,
 miss:{1:{why:`The index is sorted. If its first value already comes after the wanted name, nothing behind it can match.`,tag:'sorted-early-stop'},2:{why:`A binary search does not begin at the first block. It opens the middle and halves its way to the left.`,tag:'binary-starts-in-middle'},3:{why:`A heap has no order, so the name could stand in any block, up to the last one.`,tag:'heap-no-early-stop'}},
 why:`<p>The scan of the index sees at once that all names come later. The binary search needs its halvings, wherever the value would be. In the heap no block tells anything about the others, so all of them must be read.</p>`,
 idea:`<p>Order is what allows a search to say no early. The index has it and the heap does not. The formulas for the worst case hide this, because here the usual winner reads more than the simple scan.</p>`}),
ch8q_x(55,6,{
 prompt:`<p>A table has a sorted dense single-level index on one column. A binary search of this index has a certain worst case, counted in index blocks. After which change is this worst case surely the same as before?</p>`,
 o:[`The table grows until it has many times more rows.`,`The rows of the table become longer through a new column.`,`The values in the indexed column become much longer.`,`The table is sorted on the column, and the index becomes sparse.`],a:1,
 miss:{0:{why:`Each row has an entry, so the index gets more blocks, and more halvings may be needed.`,tag:'what-n-counts'},2:{why:`Longer values make longer entries. Fewer of them fit in a block, and the index gets more blocks.`,tag:'what-n-counts'},3:{why:`Then there is one entry for each block instead of each row. The index shrinks, and fewer halvings may be enough.`,tag:'what-n-counts'}},
 why:`<p>The search halves the blocks of the index. A new column in the table changes neither the number of entries nor their length, so the index stays the same file. The table gets more blocks, but the search does not halve those.</p>`,
 idea:`<p>N in the logarithm is the number of index blocks. To judge a change, ask whether it touches the number of entries or the length of an entry. If it touches neither, N stays.</p>`}),
ch8q_x(44,6,{
 prompt:`<p>A dense single-level index is packed full, with 250 entries in each block. A binary search on it never needs more than 12 index blocks. What is the largest number of rows the table can have?</p>`,
 o:[`4,096`,`2,048,000`,`3,000`,`1,024,000`],a:3,
 miss:{0:{why:`That is the number of index blocks that 12 halvings can handle. Each of them holds 250 entries.`,tag:'entries-for-blocks'},
  1:{why:`That needs 8,192 index blocks, and halving them down to one takes 13 reads.`,tag:'binary-size'},
  2:{why:`Here 12 was multiplied by 250. That is what 12 blocks contain, but each read also removes half of the rest.`,tag:'multiply-for-halve'}},
 why:`<p>12 halvings bring 2<sup>12</sup> = 4,096 blocks down to one. With 250 entries in each block the index has 1,024,000 entries, and a dense index has one entry for each row.</p>`,
 idea:`<p>The logarithm speaks about index blocks. Multiply by the entries per block to get rows.</p>`}),
ch8q_x(45,2,{
 prompt:`<p>A table has 10,000 rows of 1,500 bytes. No row is ever cut between two blocks, and nothing else uses space. The administrator changes the block size from 4,096 to 8,192 bytes. How many blocks does the table need before and after?</p>`,
 o:[`5,000 and 2,000`,`2,500 and 1,250`,`3,663 and 1,832`,`5,000 and 2,500`],a:0,
 miss:{1:{why:`That would be 4 rows in a small block, but 4 rows need 6,000 bytes.`,tag:'rows-cut'},
  2:{why:`This divides all the bytes by the block size, as if rows could be cut. The empty end of each block is forgotten.`,tag:'rows-cut'},
  3:{why:`A block twice as large does not hold only twice as many rows here. The wasted ends of two small blocks make room for a fifth row.`,tag:'rounding-order'}},
 why:`<p>4,096 / 1,500 is 2.7, so 2 rows fit and 5,000 blocks are needed. 8,192 / 1,500 is 5.5, so 5 rows fit and 2,000 blocks are enough.</p>`,
 idea:`<p>Round down to whole rows for each block first, and only then divide the rows.</p>`}),
ch8q_x(46,6,{
 prompt:`<p>City names in a heap table are indexed in a sorted single-level index. The table has 5,000 blocks and the index has 300. A query asks for one city, and 6 rows match. Their index entries stand together in one index block, and the rows lie in 6 different table blocks. How many blocks are read at most with an index scan, and how many with a binary search of the index?</p>`,
 o:[`301 and 10`,`306 and 9`,`306 and 15`,`306 and 19`],a:2,
 miss:{0:{why:`One table block is enough for one matching row. Here 6 rows lie in 6 blocks.`,tag:'table-block-forgotten'},
  1:{why:`A binary search reads 9 index blocks, but the 6 table blocks come after them here as well.`,tag:'table-block-forgotten'},
  3:{why:`This halves the 5,000 table blocks. The search halves the index, which has 300 blocks.`,tag:'table-for-index'}},
 why:`<p>An index scan may read all 300 index blocks. A binary search halves them: log<sub>2</sub> 300 is about 8.2, so 9 reads. After either way the 6 table blocks follow, which gives 306 and 15.</p>`,
 idea:`<p>Both methods differ only in the index part. The table blocks are added to both.</p>`}),
ch8q_x(47,4,{
 prompt:`<p>A hash table uses modulo 10, and every bucket starts with one block. A block holds 20 rows. The table has 600 rows, and their keys are 5, 10, 15 and so on up to 3,000. How many blocks are read at most to find one row by its key?</p>`,
 o:[`3`,`30`,`1`,`15`],a:3,
 miss:{0:{why:`That would need 600 rows spread evenly over 10 buckets. Multiples of 5 leave only the remainders 0 and 5.`,tag:'fair-spread-assumed'},
  1:{why:`All rows together fill 30 blocks, but the calculation leads to one of two buckets, so half of them are never touched.`,tag:'chain-not-bucket'},
  2:{why:`The bucket is found by calculation at once, but its rows do not fit in one block, so there is a chain to follow.`,tag:'chain-forgotten'}},
 why:`<p>A multiple of 5 divided by 10 leaves 0 or 5, so two buckets take 300 rows each and eight stay empty. 300 rows in blocks of 20 make a chain of 15 blocks, and the wanted row may be in the last.</p>`,
 idea:`<p>Before dividing by the number of buckets, check which remainders can occur.</p>`})
);
