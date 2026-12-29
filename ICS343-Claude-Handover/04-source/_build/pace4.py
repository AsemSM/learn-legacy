s=open('_build/pace.py',encoding='utf-8').read();i=s.index('TG=r"')
import re
E={'ch8a':[
("it costs more than 1 dollar for a gigabyte, while a disk costs about 2 cents.","it costs far more than a disk."),
(", 5,000 to 10,000 microseconds on a disk and 20 to 100 on flash. It is nearly",". It is nearly"),
("and it matters for a gigabyte: about 1 second from flash, 5 to 20 from a disk.","and it matters for a gigabyte."),
("With book rows of 1.5 kilobytes, a title, an author and a piece of the text, only two fit, and a quarter of the block stays empty.",""),
("A book row then takes 36 bytes, and 113 fit instead of two.","Book rows with a long text then shrink from 1.5 kilobytes to 36 bytes, and 113 fit in a block instead of two."),
("of 1,000,000 people, in 20, 8 and 5 bytes, and a report","of 1,000,000 people, and a report"),
("It reads 8,065 blocks.",""),
("The report now reads 1,954 income blocks and 1,222 postal code blocks, together 3,176, because a column that the query does not mention costs nothing.","The report now reads only the income and postal code blocks."),
("The free spaces form a list, each pointing to the next, and at first it holds only the empty end of the table.","The free spaces form a list."),
("Delete flight 552 in the figure, and then 1107: the next insert goes into the space of 1107, the row deleted last.","So the next insert goes into the space of the row deleted last."),
("(With a group, the second column is in order only among rows that share the first.)",""),
("If 100 rows fit in a block, 101 rows now share 200 places, so each block is about half empty. Later inserts in this range will use that space.",""),
("Take 13 buckets, blocks of 8 kilobytes and rows of 200 bytes, so 40 rows fit in a block. In the worst case every key gives the same remainder, and a million rows form one chain of 25,000 blocks that may be read for a single row.","In the worst case every key gives the same remainder, and all rows form one chain that may be read for a single row."),
("For 10 million rows in 250,000 blocks, with entries of 10 bytes and blocks of 4,000, the dense index takes 25,000 blocks and the sparse one 625.",""),
("It resembles a sort column, which decides the order in a sorted table, because both decide where rows lie.",""),
("It can still end early, in the second block, because the table is sorted by this number and the number is unique.",""),
("With 10 million rows of 100 bytes and entries of 10, the table takes 250,000 blocks and the dense index 25,000. A disk needs 10 seconds for the table and 1 second for the index.","When entries are ten times shorter than rows, a scan of the index takes 1 second instead of 10."),
("With 200 index blocks that is 2 blocks at best, and at worst the whole index and one table block, 201.","At worst that is <b>the whole index and one table block</b>."),
("For 25,000 index blocks it is 15, about 0.0006 seconds instead of one second for reading the whole index. This is the worst case, because with luck the first block already holds the value.","For 25,000 index blocks it is 15 in the worst case."),
],'ch8b':[
("With a fan-out of 400, a dense index has 3 levels for 1 million rows and only 4 for 1 billion. If the entries are long and only 100 fit in a block, it has 3 and 5. So a short indexed column gives a flatter index.","With a fan-out of 400, even 1 billion rows need only 4. A short indexed column gives a flatter index."),
("among 10 million rows of 100 bytes, in 250,000 blocks of 4,000 bytes. Index entries have 10 bytes. In the worst case,","among 10 million rows. In the worst case,"),
("If a query asks for THR or VAA, the database walks down once for each value, and blocks that both walks share are read once.",""),
("If the table block has room, a sparse index does not change at all. A dense index gets a new entry with every insert, but its block may have room.",""),
("An update of an indexed value is a delete followed by an insert, which may use the space just left, so an update rarely adds a level.",""),
("Still, most databases write it in a similar way.",""),
("But check the fast queries too, because the index may be why they are fast.",""),
],'ch9a':[
("The database then tries again if the problem may pass, like a weak network, and otherwise gives the transaction up.",""),
("Some rules hold for every relational database, like this one, and some only for one business, such as “a transfer must not lose money”.",""),
("The concurrency system also supports atomic, because a rollback stays simple if no other transaction saw the unfinished data. The recovery system also supports isolated, because it removes unfinished data. Only durable gets nothing from the concurrency system, because saving does not depend on who else is working.","The concurrency system also helps atomic, and the recovery system also helps isolated. Only durable gets nothing from the concurrency system."),
("Even if T1 commits at once, the two values do not fit together.",""),
("SERIALIZABLE does not fix which transaction goes first: the result is that of one serial order, and it may be either.",""),
("Both phases belong to one transaction, not to two.",""),
("Rigorous is less efficient, because writers wait longer for readers, but easier to program, because the database need not find out when the last lock has been taken.","Rigorous is less efficient but easier to program."),
("But a serializable schedule contains no deadlock, because there all operations were carried out, and in a deadlock they never are.",""),
(", such as the one with the fewest locked rows or the latest start.","."),
],'ch9b':[
("The fourth kind, the checkpoint record, has its own slide.",""),
("So even transactions that were rolled back are repeated and then reversed again, which wastes work, but one rule for all records is simpler.","So even transactions that were rolled back are repeated and then reversed again."),
("A transaction may have started long before it, and that very checkpoint saved its early changes to the disk. So undo goes on until the list is empty, at the start record of the last transaction on it.","A transaction on the list may have started long before it, so undo goes on until the list is empty."),
("A stock exchange needs nearly 100 percent.",""),
(", because it looks like the BEGIN and END of a program block.","."),
("If that one holds a single statement, the statement is both its start and its end.",""),
]}
exec(s[i:])
for c in E:
    f=f'courses/db321/{c}/content.js';t=open(f,encoding='utf-8',newline='').read();t=re.sub(r",\s*'\s*'(?=\)?,)","",t);open(f,'w',encoding='utf-8',newline='').write(t)
