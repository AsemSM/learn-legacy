import re
D='courses/db321/'
def ed(f,pairs):
    t=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert t.count(a)==1,(f,t.count(a),a[:70]); t=t.replace(a,b)
    open(D+f,'w',encoding='utf-8',newline='').write(t)
def block(f,start,end,new):
    t=open(D+f,encoding='utf-8').read(); i=t.index(start); j=t.index(end,i); t=t[:i]+new+t[j:]
    open(D+f,'w',encoding='utf-8',newline='').write(t)
ed('ch8a/content.js',[
("'Fill a block of 4 kilobytes, which is 4,096 bytes, with rows of 30 bytes. 4,096 / 30 is 136 and a little more, so 136 rows fit. They take 4,080 bytes, and '+ch8a_l('16 bytes','unused')+' at the end stay empty because the next row does not fit there.',",
 "'The figure fills a block of 4 kilobytes, which is 4,096 bytes, with rows of 30 bytes. 136 of them fit, and '+ch8a_l('16 bytes','unused')+' at the end stay empty. Nothing is wrong there: the next row needs 30 bytes, and a row is never cut. For the same reason <b>the empty part is always smaller than one row</b>.',"),
("'Now take a table of books whose rows hold a piece of the text, 1.5 kilobytes each. Only two fit, and a whole kilobyte stays empty, a quarter of the block. Each trip brings two rows instead of 136.',",
 "'Smaller than one row can still be a lot. Take a table of books whose rows hold a piece of the text, 1.5 kilobytes each. Only two fit, and a whole kilobyte stays empty, a quarter of the block. Each trip brings two rows instead of 136.',"),
("key:'Rows per block = block size ÷ row size, rounded down. The rest of the block stays empty.'","key:'A block holds whole rows only, and the rest stays empty. Shorter rows mean more rows for each trip.'"),
("The report now reads the income blocks and the postal code blocks, 3,176 in total. The average of all incomes alone needs only the income blocks: 512 values of 8 bytes fit in a block, so 1,954 are enough. The postal codes take the other 1,222.'",
 "The report now reads 1,954 income blocks and 1,222 postal code blocks, together 3,176, and the names are never touched. If it wanted only the average of all incomes, the postal codes would stay on the disk as well. An income takes just 8 bytes, so one block brings 512 of them, and <b>a column that the query does not mention costs nothing</b>.'"),
("With 10 buckets, flight 1107 goes to bucket 7, because 1107 = 110 × 10 + 7.'","With 10 buckets the remainder is the last digit, so flight 1107 goes to bucket 7. The number 7 means nothing by itself. What counts is that <b>the same key always leads to the same bucket</b>.'"),
("key:'Hash: bucket = key mod number of buckets. Best for one row by its key, poor for ranges.'","key:'Hash: the function turns a key into a bucket number, always the same one. Best for one row by its key, poor for ranges.'"),
("One block holds 40 rows. If the keys spread perfectly, 13 × 40 = 520 rows fit before any chain begins.'","One block holds 40 rows. If the keys spread perfectly, all buckets fill at the same speed, and 520 rows fit before any chain begins.'"),
("A million rows then land in one bucket, and 1,000,000 / 40 makes a chain of 25,000 blocks. To find one row, the database may have to read them all.'","A million rows then land in one bucket, in a chain of 25,000 blocks, while the other 12 buckets stay empty. To find one row, the database may have to read the whole chain, and nothing is left of the direct way. So a hash table is only as fast as its function is <b>fair</b>.'"),
("'The size difference is large. For 10 million rows in 250,000 blocks, with entries of 10 bytes and blocks of 4,000, 400 entries fit in a block. The dense index has 10 million entries and takes 25,000 blocks. The sparse one has 250,000 entries and takes 625. That is why most large tables get a primary index.'",
 "'The size difference is large, because a dense index lists rows and a sparse one lists blocks, and each block holds many rows. With entries of 10 bytes and blocks of 4,000, the dense index on 10 million rows takes 25,000 blocks. The table itself lies in 250,000 blocks, so the sparse index has only 250,000 entries, and they take 625. That is why most large tables get a primary index.'"),
("'Each read removes half of what is left. So for N blocks at most <b>log₂ N</b> reads are needed, rounded up. That is the number of times you can halve N until one block remains. For the 25,000 index blocks of the last slide it is 15, and instead of one second the search takes about 0.0006 seconds.',",
 "'Each read removes half of what is left, and the formula in the book says nothing more than that. <b>log₂ N</b> is the number of times you can halve N blocks until one remains. It is rounded up, since a step that has begun is still a read. For the 25,000 index blocks of the last slide it is 15, and instead of one second the search takes about 0.0006 seconds. This is the worst case, because with luck the value is already in the first block that is opened.',"),
("'Take the logarithm of the number of index <b>blocks</b>, not of rows or entries. A dense index on 100 million rows, with entries of 20 bytes and blocks of 8,000 bytes, has 250,000 blocks, so the answer is log₂ 250,000, which is 18.'",
 "'Why is N the number of index <b>blocks</b>, and not of rows or entries? Because the disk brings whole blocks, and the search throws away whole blocks. A dense index on 100 million rows, with entries of 20 bytes and blocks of 8,000 bytes, lies in 250,000 blocks, so the book writes log₂ 250,000, which is 18. The 100 million never enter the logarithm.'"),
("key:'Binary search needs a sorted index and reads at most log₂ (index blocks), rounded up.'","key:'Binary search needs a sorted index. log₂ counts the halvings, and what is halved is the index blocks.'"),
])
block('ch8a/content.js',"{id:'count-scan'","{id:'binary'","""{id:'count-scan',s:6,t:'Scans and binary search',h:'Why is reading the index faster than reading the table?',
 idea:ch8a_p(
  'An index scan also reads a file from the beginning towards the end. Why should that be quicker than reading the table? Because <b>an index entry is much shorter than a row</b>. It holds one value and one pointer, while a row holds every column. So a block carries many more entries than rows, and the whole index lies in fewer blocks.',
  'The figure shows this for 10 million rows. A row takes 100 bytes and an entry 10. (In this part the book counts a kilobyte as 1,000 bytes, so a block of 4 kilobytes has 4,000.) The table is 1 gigabyte in 250,000 blocks, and the dense index is 0.1 gigabytes in 25,000 blocks. A disk that transfers 0.1 gigabytes in a second needs <b>10 seconds</b> for the table and <b>1 second</b> for the index.',
  'Ask what would change this result. A faster disk shortens both scans equally, so the index stays ten times faster. Longer rows make the table larger and leave the index as it is, so the index helps even more. The advantage comes from the difference between the two lengths and from nothing else.',
  'After the index come the table blocks with the matching rows. For one row that is a single block, so it hardly counts. How much of the index is read depends on luck. The wanted value may be in the first index block, and then one index block and one table block are enough. It may also be in the last, and then <b>the whole index and one table block</b> are read. With 200 index blocks these are 2 and 201 blocks. Without the index, a table of 2,000 blocks can take all 2,000.'),
 b:ch8a_f('count'),after:'ch8a_count',
 key:'Entries are shorter than rows, so an index lies in fewer blocks. Worst case for one row: all index blocks and one table block.'},

""")
t=open(D+'ch8a/content.js',encoding='utf-8').read()
t=t.replace("'A binary search reads about log₂ of the number of index blocks.'","'A binary search halves the index blocks with each read, and log₂ counts the halvings.'");open(D+'ch8a/content.js','w',encoding='utf-8',newline='').write(t)

ed('ch8b/content.js',[
("'Fan-out is the number of entries in an index block. Levels = log to the base fan-out, rounded up.'","'Fan-out is the number of entries in an index block. Each level is that many times smaller than the one below, so a few levels are enough.'"),
("'Take 10 million rows and a dense bottom level. It has 10 million entries, which fill 25,000 blocks. The level above needs one entry for each of these blocks, 25,000 entries in 63 blocks. The next has 63 entries, and they fit in one block. That is the top, so there are <b>3 levels</b>.',",
 "'A fan-out of 400 means that one index block can point to 400 blocks below it. So <b>each level is 400 times smaller</b> than the level under it. Take 10 million rows and a dense bottom level. Its 10 million entries fill 25,000 blocks. The level above needs one entry for each of these blocks, and 63 blocks are enough. The next needs 63 entries, and they fit in one block. That is the top, so there are <b>3 levels</b>.',"),
("'We divided by 400 again and again until one block was left. A logarithm counts exactly these divisions:',","'The book writes this walk to the top as a logarithm. A logarithm answers the question “how many times can I divide by this number until one is left?”, and here each division is one level:',"),
("'Both are rounded up. The only difference is what the bottom level must list, all rows or all table blocks. Here log<sub>400</sub> 10,000,000 is 2.69, so 3 levels.'",
 "'The small number is the fan-out in both, because it says how much smaller each level gets. The number in brackets is <b>what the bottom level must list</b>: every row in a dense index, every table block in a sparse one. Both results are rounded up. Here the logarithm is 2.69, and since two levels are not enough, a third one is built.'"),
("key:'Fan-out = index block size ÷ entry size. Take the log to that base of what the bottom level lists, and round up.'","key:'Fan-out: the entries in one index block. The logarithm counts levels, starting from what the bottom level lists: rows if dense, table blocks if sparse.'"),
("<b>Rounding up hides the difference</b>, so calculate instead of guessing.'","<b>Rounding up hides the difference.</b> So a sparse index can have fewer levels than a dense one or the same number, and never more.'"),
])
block('ch8b/content.js',"{id:'q-levels'","{id:'reads'","""{id:'q-levels',s:1,t:'Check · Levels of an index',h:'A short column or a long one?',
 src:'Written for this deck',
 q:'A table gets two dense multi-level indexes with the same block size. One is on a short code, the other on a long email address. What do you know about them?',
 o:['The email index has the smaller fan-out, and it may need more levels.','The email index has the smaller fan-out, so it must need more levels.','Both have the same number of levels, because both list every row.','The code index has the smaller fan-out, because its entries are shorter.'],a:0,
 hint:'How many entries fit in one block in each case? And what does rounding up do to a small difference?',
 why:'Long entries take more space, so fewer fit in a block and each level shrinks less. That can add a level. But levels are whole numbers, and a smaller fan-out often still ends at the same number.',
 whyNot:{1:'It can, but it need not. If three levels have enough room for both, both have three.',2:'They list the same number of rows, but the fan-out decides how fast the levels become smaller.',3:'It is the other way round. Shorter entries mean that more of them fit in a block, and that is a larger fan-out.'}},

""")
block('ch8b/content.js',"{id:'reads'","{id:'top-in-memory'","""{id:'reads',s:2,t:'Blocks a query reads',h:'Four ways to find one row',
 idea:ch8b_p(
  'We can now put all the ways of searching side by side. The table is the same as before: 10 million rows of 100 bytes in 250,000 blocks, with index entries of 10 bytes and blocks of 4,000 bytes. A query looks for one value, and we ask for the worst case.',
  'They differ in <b>how much one read lets you skip</b>. A <b>table scan</b> skips nothing and may read all 250,000 table blocks. An <b>index scan</b> skips nothing either, but its file is smaller, 25,000 index blocks. A <b>binary search</b> of the same index skips half of what is left with each read, so 15 index blocks are enough. A <b>multi-level search</b> keeps only one part in 400 with each read, and 3 index blocks are enough.',
  'The book gives a formula for each way, and you can recognise it by what it counts. Rows divided by rows per block is just the number of table blocks, so that is the table scan. A logarithm with the base 2 means halving, and what is halved are the index <b>blocks</b>, so that is the binary search. A logarithm with the base fan-out means walking down the levels. If the number of <b>rows</b> stands inside it, the index is dense. If the number of <b>table blocks</b> stands inside it, which is rows divided by rows per block, the index is sparse.',
  'An index only tells you where the row is. So every way that uses one still has to read the table blocks at the end, and each of these formulas ends with them.'),
 b:ch8b_f('cost'),after:'ch8b_cost',
 key:'Base 2: halving index blocks. Base fan-out: walking down levels, with rows inside if dense and table blocks if sparse. Then the table blocks.'},

""")
block('ch8b/content.js',"{id:'q-reads'","{id:'grow'","""{id:'q-reads',s:2,t:'Check · Blocks a query reads',h:'The table grows',
 src:'Written for this deck',
 q:'A table and its dense single-level index become twice as large. A query looks for one value. How does the largest number of index blocks it reads change?',
 o:['It doubles for an index scan and for a binary search.','It grows by one for an index scan and for a binary search.','It doubles for an index scan and grows by one for a binary search.','It grows by one for an index scan and doubles for a binary search.'],a:2,
 hint:'How much of the index does one read let you skip in each case?',
 why:'An index scan may have to pass every block, so twice the blocks are twice the reads. In a binary search the first read already throws away half, and what is left is as large as the old index.',
 whyNot:{0:'A binary search does not pass the blocks one by one. One halving removes everything that was added.',1:'An index scan skips nothing, so all the new blocks may have to be read as well.',3:'This is the wrong way round. The scan goes through every block, and the binary search halves them.'}},

""")
block('rev/content.js',"{id:'one-calculation'","{id:'primary-word'","""{id:'one-calculation',s:3,t:'Disk and indexes',h:'Five formulas, or one idea used five times?',
 idea:rev_p(
  'The formulas of Chapter 8 are hard to learn as a list and easy to understand as one story. It begins with a single question: <b>how many of these things fit in a block?</b>',
  'Rows are long, so few of them fit. Index entries are short, so many fit. With rows of 200 bytes, entries of 20 bytes and blocks of 8,000 bytes, a block holds 40 rows or 400 entries. That is why 2,000,000 rows fill 50,000 table blocks, while a dense index on them fills 5,000. A sparse index lists only the table blocks and fills 125.',
  'The rest of the story is what one read achieves. A table scan or an index scan goes from block to block and skips nothing. A binary search halves the index blocks each time, here with 13 reads, and <b>log₂ is only the name for counting halvings</b>. A multi-level index keeps one part in 400 each time. It is built as 5,000 blocks, then 13, then 1, so a search reads 3.',
  'Then comes the table: one more block for one row. For several rows in a table that is <b>not</b> sorted on the column, expect one block for each row in the worst case.',
  'If you mix up two formulas, ask what each one counts. The base tells you how much a read removes, half or all but one part in the fan-out. The number inside tells you what is being searched or listed.'),
 b:rev_f('calc'),after:'rev_calc',
 key:'Short entries make an index small. Base 2 counts halvings, base fan-out counts levels, and the table blocks come last.'},

""")
P='systems/db-store/fig-cost.js';s=open(P,encoding='utf-8').read()
a="'</i>level '+(i+1)+': '+from+' ÷ '+num(s.fan)+(up%s.fan?', rounded up':'')+'</div>'";assert s.count(a)==1
s=s.replace(a,"'</i>level '+(i+1)+': lists '+from+(k?' blocks':'')+'</div>'")
a=",s,num(s.table));say.innerHTML";assert s.count(a)==1;s=s.replace(a,",s,num(s.table)+' table blocks');say.innerHTML");open(P,'w',encoding='utf-8',newline='').write(s)
t=open(D+'tutor.md',encoding='utf-8').read().rstrip();t+=" The exam has no calculation questions. So when a slide or a question contains numbers, explain what the calculation counts, why it has that form, and what makes the result larger or smaller, and compare the cases. Do not set sums for the student to work out, unless they ask for one. Questions marked as not in scope are the calculation questions of Practice: help with them gladly if asked, and say in one sentence which idea in them is still worth knowing.\n";open(D+'tutor.md','w',encoding='utf-8',newline='').write(t)
