/* ICS 321 Review: ideas that look alike, chapters 6 to 9. Slide ids are stable, never rename them. */
var LESSON={name:'Tell them apart',
  sections:['Start','Tables and keys','Normal forms','Disk and indexes','Transactions','Words and numbers'],
  keyPoints:[
   'A foreign key alone, with a column, with another foreign key, or as the whole key: four different situations.',
   'Second form asks about a part of the key, third about non-key columns, Boyce-Codd about every column.',
   'Primary or secondary, dense or sparse, one level or several: three separate questions about an index.',
   'Every count begins with how many things fit in a block.',
   'Conflicts, wrong reads, locks and rollback are four views of the same two transactions.',
   'Redo repeats, undo reverses, a savepoint is inside a transaction, a checkpoint is for the whole database.'],
  reading:'Chapters 6 to 9 of this course'};
function rev_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function rev_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function rev_f(id){return '<div class="rev-fig" id="rev-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Review',h:'You know the words. Can you keep them apart?',hero:true,
 idea:rev_p(
  'An exam with 50 or 75 questions rarely asks for something you have never seen. It takes two ideas that you do know and puts the one that is wrong in this case next to the one that is right.',
  'So this review does not repeat the chapters. It brings together ideas that you met on different days and shows where they part. Read the question at the top of a slide first and try to answer it. If you cannot, the text below is worth your time, and if you can, move on.',
  'When you are finished, the mixed exam in Practice puts all chapters in one paper, as the real one does.'),
 b:rev_f('start'),after:'rev_start'},

{id:'fk-in-key',s:1,t:'Tables and keys',h:'The foreign key is in the primary key. What does that tell you?',
 idea:rev_p(
  'A foreign key is usually an ordinary column. A booking stores the number of its passenger, and nothing more is said. But sometimes the foreign key is also in the primary key, and then the shape of the key tells you what kind of table you are looking at.',
  '<b>The foreign key is the whole primary key.</b> Then one row here belongs to one row there, and there can be no second. That is a subtype, such as RewardsPassenger with the key PassengerNumber, or a weak entity with at most one child for each parent.',
  '<b>The foreign key and an ordinary column.</b> One parent has several children, and the extra column tells them apart: a plural weak entity, or a plural attribute, where the extra column is the attribute itself.',
  '<b>Two foreign keys.</b> Each row joins one row of one table with one of another. This is a many-many relationship. Any further fact in such a table, a grade for example, depends on both and stays out of the key.',
  'How do you separate a subtype from a weak entity with one child? Not by the tables, because they look the same. The meaning decides. A rewards passenger <i>is</i> a passenger. A passport <i>belongs to</i> a passenger.'),
 b:rev_f('fkkey'),after:'rev_fkkey',
 key:'Whole key: subtype or single child. With a column: many children. With another foreign key: many-many.'},

{id:'four-marks',s:1,t:'Tables and keys',h:'Which of the four marks on a line changes the tables?',
 idea:rev_p(
  'Each line has a maximum and a minimum at both ends. People memorise a list of cases for them, but two short rules replace the list. Press the marks in the figure and test them.',
  '<b>The two maximums decide the place.</b> One “many” puts a foreign key in the table on the many side. Two “many” need a new table. Two “one” leave a choice, and the foreign key gets U, since otherwise it could repeat.',
  '<b>The minimums decide only about NULL.</b> If the entity that the foreign key points to is required, the column gets R. The other minimum, for example “each airport has at least one flight”, cannot be written in the tables at all.',
  'So U on a foreign key speaks of a maximum, and R speaks of a minimum. An option that explains R with “a flight has only one airport” has mixed the two.'),
 b:rev_f('marks'),after:'rev_marks',
 key:'Maximums decide where the relationship is stored and whether U appears. One minimum decides R. The other leaves no trace.'},

{id:'delete-parent',s:1,t:'Tables and keys',h:'The parent row is deleted. Who disappears?',
 idea:rev_p(
  'Airport DMM is deleted, and three flights still name it. Three actions are possible, and they differ in who pays.',
  'With <b>restrict</b> nobody pays, because the deletion is refused. With <b>cascade</b> the flights are deleted too. With <b>set null</b> the flights stay without an airport, which works only if the column may be NULL.',
  'Now turn it round and insert a flight that names an airport which does not exist. Here cascade makes no sense, since there is nothing to pass on. The usual answer is to refuse.',
  'And deleting a flight? Nothing happens at all, whatever the action is. <b>A child may always go.</b> Only its parent is protected, because only the parent is pointed at.'),
 b:rev_f('delete'),after:'rev_delete',
 key:'Restrict refuses. Cascade deletes the children. Set null keeps them with an empty foreign key. Deleting a child is always allowed.'},

{id:'three-questions',s:2,t:'Normal forms',h:'One arrow breaks the table. Which form does it break?',
 idea:rev_p(
  'You see an arrow B → A, and B is not unique. Something is stored twice, that much is clear. But the name of the broken form depends on where the two columns sit, and the arrow itself tells you, if you ask in the right order.',
  'First look at the end of the arrow. Is A part of some candidate key? Then second and third form do not care, and the arrow breaks only <b>Boyce-Codd</b>.',
  'If A is a non-key column, look at the beginning. If B is a part of the primary key, the arrow breaks <b>second</b> form. If B is anything else, second form is satisfied, and the arrow breaks <b>third</b>.',
  'A table fails every form above the first one it breaks, so with several arrows the lowest one decides. In the figure, switch the arrows on one at a time and watch the highest form that is left.',
  'And if B is unique? Then the arrow is harmless, wherever it points.'),
 b:rev_f('arrow'),after:'rev_arrow',
 key:'Ends in a key: only Boyce-Codd. From a part of the key to a non-key column: second. From anything else not unique: third.'},

{id:'unique-minimal',s:2,t:'Normal forms',h:'Unique, candidate, primary, non-key: how strict is each word?',
 idea:rev_p(
  'These words describe the same columns with more and more conditions. Take Employee from Chapter 7.',
  'The set (EmployeeID, Name) is <b>unique</b>, because EmployeeID alone already is. It is not a <b>candidate key</b>, since Name can be left out. (LicenseNumber, State) is one: neither column can go. The designer picks one candidate key as the <b>primary key</b>, here EmployeeID. This choice adds nothing to the data. It is only a decision.',
  '<b>Non-key</b> then means: in no candidate key at all. PostalCode is not in the primary key, but it is in the candidate key (LicenseNumber, PostalCode), so it is not a non-key column. Only Name is.',
  'This last step decides many questions about third form, because third form protects non-key columns only. If you miss a candidate key, you call a column non-key that is not, and you name the wrong form.'),
 b:rev_f('keys'),after:'rev_keys',
 key:'Unique, then minimal (candidate), then chosen (primary). Non-key: in none of the candidate keys.'},

{id:'three-axes',s:3,t:'Disk and indexes',h:'Is this index primary, sparse, or multi-level?',
 idea:rev_p(
  'It can be all three. The words do not compete, because each answers a different question about the same index.',
  '<b>Is it on the sort column of the table?</b> Yes makes it primary, no makes it secondary. <b>Does it have an entry for each row or for each block?</b> That is dense or sparse. <b>Is there an index above it?</b> That is multi-level or single-level.',
  'Only one of the combinations is impossible: <b>secondary and sparse</b>. A sparse index says “look in this block”, and that helps only if the values between two entries lie together. In a table sorted by something else, they do not.',
  'A primary index may be dense, although it need not be. And in a multi-level index the question of dense or sparse concerns only the bottom level, because all levels above it are sparse.'),
 b:rev_f('axes'),after:'rev_axes',
 key:'Sort column or not, row or block, one level or more: three separate questions. Only secondary with sparse cannot be.'},

{id:'one-calculation',s:3,t:'Disk and indexes',h:'Five formulas, or one idea used five times?',
 idea:rev_p(
  'The formulas of Chapter 8 are hard to learn as a list and easy to understand as one story. It begins with a single question: <b>how many of these things fit in a block?</b>',
  'Rows are long, so few of them fit. Index entries are short, so many fit. With rows of 200 bytes, entries of 20 bytes and blocks of 8,000 bytes, a block holds 40 rows or 400 entries. That is why 2,000,000 rows fill 50,000 table blocks, while a dense index on them fills 5,000. A sparse index lists only the table blocks and fills 125.',
  'The rest of the story is what one read achieves. A table scan or an index scan goes from block to block and skips nothing. A binary search halves the index blocks each time, here with 13 reads, and <b>log₂ is only the name for counting halvings</b>. A multi-level index keeps one part in 400 each time. It is built as 5,000 blocks, then 13, then 1, so a search reads 3.',
  'Then comes the table: one more block for one row. For several rows in a table that is <b>not</b> sorted on the column, expect one block for each row in the worst case.',
  'If you mix up two formulas, ask what each one counts. The base tells you how much a read removes, half or all but one part in the fan-out. The number inside tells you what is being searched or listed.'),
 b:rev_f('calc'),after:'rev_calc',
 key:'Short entries make an index small. Base 2 counts halvings, base fan-out counts levels, and the table blocks come last.'},

{id:'primary-word',s:3,t:'Disk and indexes',h:'PRIMARY appears three times. Is it the same thing?',
 idea:rev_p(
  'In a <b>table design</b>, the primary key is the column that says which row is meant. In the column <b>key</b> of EXPLAIN, PRIMARY is the name of the index on that key, and it tells you that this index is used. In the column <b>select_type</b>, PRIMARY means the outer query of a nested one, and no key is involved.',
  'SHOW INDEX and EXPLAIN are easy to swap too. SHOW INDEX describes what <b>exists</b>, with one row for each column of each index. EXPLAIN describes what <b>one query will do</b>, with one row for each table in the query.',
  'Their numbers differ in the same way. Cardinality, in SHOW INDEX, counts the different values in a column. The number under rows, in EXPLAIN, estimates how many rows will be read. And possible_keys names what could help, while key names what does.'),
 b:rev_f('primary'),after:'rev_primary',
 key:'SHOW INDEX: what exists. EXPLAIN: what this query does. PRIMARY under key is an index, under select_type an outer query.'},

{id:'one-timeline',s:4,t:'Transactions',h:'Move one line, and the problem gets a new name',
 idea:rev_p(
  'T1 changes the price of a phone from 900 to 800, and T2 reads it. Everything depends on the moment.',
  'T2 reads 800, and T1 has not committed: a <b>dirty read</b>. Let T1 commit before T2 reads, and it is no longer dirty. But if T2 had already read 900 earlier, it now has two values: a <b>nonrepeatable read</b>. And if T1 adds a new phone while T2 is counting phones, the row is a <b>phantom</b>.',
  'Now look at the dirty read again and ask what a rollback of T1 would do. If T2 is still open, it must roll back too: <b>cascading</b>. If T2 has committed, it cannot: <b>nonrecoverable</b>. If T2 had been made to wait for the end of T1, there would be no problem: <b>strict</b>.',
  'So every dirty read also makes the schedule not strict. The two names look at the same event with different questions. One asks whether the value was right, the other who must go back.'),
 b:rev_f('timeline'),after:'rev_timeline',
 key:'Before the commit: dirty. Read twice: nonrepeatable. New row: phantom. After a dirty read, the order of the commits decides about recovery.'},

{id:'levels-locks',s:4,t:'Transactions',h:'Who waits, and who has to start again?',
 idea:rev_p(
  'All methods against conflicts make somebody pay, and they differ in when and how.',
  'With <b>locks</b> you wait, and you pay before the work is done. Basic two-phase locking gives locks back before the end, so others wait less, but a rollback can still pull others with it. Strict keeps the exclusive locks to the end and stops that. Rigorous keeps all of them and makes others wait longest.',
  'Waiting can go in a circle, and then it is a deadlock. Somebody must now start again after all.',
  'With <b>snapshots</b> nobody waits, so there is no deadlock. You pay at the end: if another transaction wrote the same data, all your work is thrown away. That is a good bargain when there are many reads and few writes, and a bad one when everybody writes the same rows.',
  'And their promises are not equal. Every kind of two-phase locking gives serializable schedules. Plain snapshot isolation does not, because it does not look at reads.'),
 b:rev_f('pay'),after:'rev_pay',
 key:'Locks wait first and may deadlock. Snapshots never wait and may restart. Only the locks guarantee a serializable result.'},

{id:'going-back',s:4,t:'Transactions',h:'Six ways to speak of going back',
 idea:rev_p(
  '<b>ROLLBACK</b> ends a transaction and removes everything it did. <b>ROLLBACK TO</b> a savepoint removes a part and leaves the transaction open. Both are statements that you write.',
  'The rest happens inside the database. While a rollback runs, each restored value is written to the log as an <b>undo record</b>. When all is restored, a <b>rollback record</b> closes it. After a crash the <b>undo phase</b> does the same work for transactions that nobody had ended.',
  'The <b>redo phase</b> goes the other way. It repeats, forward, what the log contains, and it does not ask who was right. Even a transaction that was rolled back is repeated together with its undo records.',
  'Two points in time complete the picture. A <b>savepoint</b> is yours, lies inside one transaction, and vanishes with it. A <b>checkpoint</b> belongs to the database, covers all transactions, and tells redo where to begin. It does not tell undo where to stop.'),
 b:rev_f('back'),after:'rev_back',
 key:'Redo: forward from the checkpoint, everything. Undo: backwards to the start records, only the unfinished.'},

{id:'two-meanings',s:5,t:'Words and numbers',h:'The same word on two different days',
 idea:rev_p(
  'Some words had one meaning in one chapter and another meaning later. If an option seems to make no sense, check whether it uses the other one.',
  '<b>Cardinality</b> was the pair of marks at the end of a line, and in SHOW INDEX it is the number of different values. A <b>dirty</b> read uses uncommitted data, but a dirty block is only a changed block that is not on the disk yet. <b>Strict</b> two-phase locking is a rule about keeping locks, and a strict schedule is what it leads to.',
  'A <b>clustering index</b> is a primary index. A <b>cluster key</b> mixes the rows of two tables. A <b>hash key</b> chooses a bucket. None of these has to be the primary key, though it often is.',
  '<b>Consistent</b> in ACID means that all rules hold. In “eventually consistent” it means that two systems will agree after a while. And two operations <b>conflict</b> when their order may matter, which is quite normal. It does not mean that anything has gone wrong.'),
 b:rev_f('words'),after:'rev_words',
 key:'Dirty read: not committed. Dirty block: not on the disk. Cardinality: marks on a line, or different values in a column.'},

{id:'numbers',s:5,t:'Words and numbers',h:'The few numbers worth knowing by heart',
 idea:rev_p(
  'Most numbers in a question are given. These are not always, and it helps to tie each to something.',
  'A <b>sector</b> of a magnetic disk has 512 bytes, or 4 kilobytes on newer disks. A <b>page</b> of flash has 2 to 16 kilobytes. A database <b>block</b> has 2 to 64. The order sector, page, block is also the order of their largest sizes.',
  'The first byte takes 5,000 to 10,000 microseconds from a disk and 20 to 100 from flash. A gigabyte takes 5 to 20 seconds from a disk and about 1 from flash.',
  'Dense multi-level indexes usually have four levels or less, sparse ones three or less.',
  'Four isolation levels, three wrong reads, and one staircase: each level down allows one more. Three kinds of failure, four kinds of log records, two phases of recovery. If you count your list and one is missing, you know what to look for.'),
 b:rev_f('numbers'),after:'rev_numbers',
 key:'Sector 512 bytes or 4 KB, page 2 to 16 KB, block 2 to 64 KB. Four log records: update, undo, transaction, checkpoint.'},

{id:'finish',s:5,t:'Finish',finish:true}
);
