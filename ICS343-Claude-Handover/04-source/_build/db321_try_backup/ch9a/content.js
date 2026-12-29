/* ICS 321 Chapter 9A. Slide ids are stable, never rename them. Figures: systems/db-tx, set up in widgets.js. */
var LESSON={name:'Transactions and locks',
  sections:['Start','Transactions and ACID','Three wrong reads','Schedules','Levels and recovery','Locks','Deadlock and snapshots'],
  keyPoints:[
   'A transaction is completed as a whole or not at all: commit saves it, rollback undoes it.',
   'Atomic: all or nothing. Consistent: rules hold. Isolated: as if alone. Durable: survives failures.',
   'Dirty: read uncommitted data. Nonrepeatable: the same data read twice, changed in between. Phantom: a row appears or disappears.',
   'Two operations conflict when they are in different transactions, use the same data, and at least one writes.',
   'Serializable means equivalent to some serial order. Strict means no access to uncommitted data.',
   'Two-phase locking prevents conflicts by waiting and can deadlock. Snapshot isolation never waits, but may restart.'],
  reading:'Chapter 9 of the course zyBook, sections 9.1 to 9.3'};
function ch9a_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch9a_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch9a_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch9a_f(id){return '<div class="ch9a-fig" id="ch9a-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Chapter 9A',h:'One hundred dollars disappear',hero:true,
 idea:ch9a_p(
  'Sam moves 100 dollars from account B to account C. The database takes 100 from B, and then the power fails. B has 900 dollars and C has received nothing, although no statement was wrong.',
  'Machines fail, and thousands of people use the same rows at once. So how does a database keep <b>half-finished work</b> from doing harm, and how does it give each user a result <b>as if nobody else were there</b>?'),
 b:ch9a_f('start'),after:'ch9a_start'},

{id:'transaction',s:1,t:'Transactions and ACID',h:'Both steps or neither',
 idea:ch9a_p(
  'A '+ch9a_t('transaction')+' is a sequence of database operations that is completed or rejected as a whole, like the two steps of a money transfer. One operation, such as a single UPDATE, is enough.',
  'It ends either with a '+ch9a_t('commit')+', which saves its results, or with a '+ch9a_t('rollback')+', which puts back all the old values. In the figure, B gets its 1,000 dollars back when the transfer fails after the first step.',
  'A rollback happens when a device fails, when two transactions get in each other’s way, or when the program itself notices a problem, such as a deleted account. The database then tries again if the problem may pass, like a weak network, and otherwise gives the transaction up. But <b>a committed transaction can never be rolled back.</b>'),
 b:ch9a_f('transaction'),after:'ch9a_transaction',
 key:'Commit saves everything, rollback restores the old values.'},

{id:'acid',s:1,t:'Transactions and ACID',h:'Four promises, and how to tell them apart',
 idea:ch9a_p(
  'We expect four things of a transaction, known by their first letters as ACID. Here is what goes wrong when each one is missing.',
  '<b>Atomic.</b> A raise for all employees is stopped by a failure, and only half have it.',
  '<b>Consistent.</b> A complete transaction saves a row whose foreign key matches no primary key, so it <i>breaks a rule</i>. Some rules hold for every relational database, like this one, and some only for one business, such as “a transfer must not lose money”. A rule may be broken for a moment during the transaction, but not at the commit.',
  '<b>Isolated.</b> Two transactions run at the same time and give the same seat to two passengers. Each would have been fine <i>alone</i>.',
  '<b>Durable.</b> A transfer was committed, and then the disk failed and the result is lost.',
  'Atomic and durable both speak of failures. Before the commit it is atomic, after the commit durable.'),
 b:ch9a_f('acid'),after:'ch9a_acid',
 key:'Half done: atomic. Rule broken: consistent. Disturbed: isolated. Lost after commit: durable.'},

{id:'two-systems',s:1,t:'Transactions and ACID',h:'Two parts of the database keep the promises',
 idea:ch9a_p(
  'Two parts of the database keep the ACID promises. The '+ch9a_t('concurrency system')+' (Chapter 9A) looks after transactions that run at the same time, so it is mainly responsible for <b>isolated</b>. The '+ch9a_t('recovery system')+' (Chapter 9B) looks after failures, so it is mainly responsible for <b>atomic</b> and <b>durable</b>. Both support consistent, together with other parts, such as the one that checks primary and foreign keys.',
  'The concurrency system also supports atomic, because a rollback stays simple if no other transaction saw the unfinished data. The recovery system also supports isolated, because it removes unfinished data. Only durable gets nothing from the concurrency system, because saving does not depend on who else is working.'),
 b:ch9a_f('systems'),after:'ch9a_systems',
 key:'Concurrency system: isolated. Recovery system: atomic and durable. Both: consistent.'},

{id:'q-acid',s:1,t:'Check · Transactions and ACID',h:'Which promise was broken?',
 src:'Written for this deck',
 q:'A shop never allows a negative stock. A transaction sells 5 of the last 3 items, saves everything completely and commits, and the stock becomes −2. Which property is violated?',
 o:['Atomic, because not all items could be sold.','Consistent, because a rule about the data does not hold after the commit.','Isolated, because the items belong to other customers.','Durable, because the wrong value should not be kept.'],a:1,
 hint:'Was the work cut off, disturbed, lost, or complete and wrong?',
 why:'The transaction ran alone, completely, and its result was saved. But “no negative stock” is a business rule, and a transaction that breaks a rule should have been rolled back.',
 whyNot:{0:'Atomic is about operations, and all of them were executed.',2:'No other transaction took part.',3:'The value was kept after the commit, so durable is satisfied.'}},

{id:'dirty',s:2,t:'Three wrong reads',h:'Reading something that never happened',
 idea:ch9a_p(
  'T1 and T2 are transactions, and time runs downwards in the figure. T1 upgrades a passenger to first class. Before it commits, T2 '+ch9a_l('reads the seat class','op:2')+' and calculates a first class price. Then T1 rolls back, so the passenger sits in economy and pays for first.',
  'This is a '+ch9a_t('dirty read')+': T2 read <b>data that another transaction has changed and not yet committed</b>. It is dirty even without a rollback, because T1 could change the seat a second time before it commits, and T2 would have the temporary value.'),
 b:ch9a_f('dirty'),after:'ch9a_dirty',
 key:'Dirty read: reading uncommitted data of another transaction.'},

{id:'nonrepeatable',s:2,t:'Three wrong reads',h:'The same question, two answers',
 idea:ch9a_p(
  'T2 reads a passenger’s seat class, economy, and calculates the price. Then T1 upgrades the seat. T2 reads the class again, to decide who boards first, and finds first class. The passenger pays for economy and boards with first class.',
  'This is a '+ch9a_t('nonrepeatable read')+'. <b>Neither value needs to be dirty.</b> Even if T1 commits at once, the two values do not fit together. So the sign is not who has committed, but that one transaction reads the <i>same</i> data <i>again</i> after another has updated it.'),
 b:ch9a_f('nonrepeatable'),after:'ch9a_nonrepeatable',
 key:'Nonrepeatable read: the same data read twice, updated in between.'},

{id:'phantom',s:2,t:'Three wrong reads',h:'A row that appears in the middle',
 idea:ch9a_p(
  'T1 counts the seats on a flight and has read all first class seats. Then T2 reserves another one, which adds a row. T1 continues with economy and writes a total without the new row. Protecting the rows already read would not help, because the new one was not among them.',
  'This is a '+ch9a_t('phantom read')+': <b>a row is inserted or deleted while another transaction is reading the set it belongs to</b>.',
  'If T2 changes a value in a row that T1 reads again, the read is nonrepeatable. If T2 changes <i>which rows</i> belong to the set, it is a phantom. An UPDATE can do that too: when Maria moves from Accounting to Development, a sum of the Accounting salaries sees one row more or less.'),
 b:ch9a_f('phantom'),after:'ch9a_phantom',
 key:'Phantom read: the set of rows changes during the reading.'},

{id:'outside',s:2,t:'Three wrong reads',h:'What a rollback cannot take back',
 idea:ch9a_p(
  'A program reserves a seat, emails the customer and then has to roll back. No database can call the email back. If it commits first and the internet then fails, the customer hears nothing.',
  'A <b>transaction</b> contains only database operations. An '+ch9a_t('action')+' may also touch external resources, such as email, other computers or files outside the database. It may break the ACID properties, because the software controls those resources only in part.',
  'A message server can help by sending the email until it is delivered. The customer knows less than the database for a while, but in the end both agree. This is <b>eventually consistent</b>, where the word means agreement, not that a rule holds.'),
 b:ch9a_f('outside'),after:'ch9a_outside',
 key:'ACID holds for transactions, not for actions with external resources.'},

{id:'q-reads',s:2,t:'Check · Three wrong reads',h:'Name the wrong read',
 src:'Written for this deck',
 q:'T1 reads the price of a phone, 900. T2 changes it to 800 and commits. T1 reads the price again, finds 800, and commits. What happened?',
 o:['A dirty read, because T1 used a value written by T2.','A nonrepeatable read, because T1 read the same data twice and it had changed.','A phantom read, because the price appeared during T1.','Nothing wrong, because both values had been committed.'],a:1,
 hint:'Had T2 committed when T1 read 800? And did a row appear, or did a value change?',
 why:'Both values were committed, so nothing was dirty. The set of rows is the same as before. What changed is a value that T1 read twice.',
 whyNot:{0:'T2 had already committed when T1 read 800.',2:'The row was there all the time. Only its value changed.',3:'Committed values can still disagree inside one transaction, and that is a violation of isolation.'}},

{id:'conflict',s:3,t:'Schedules',h:'When does the order matter?',
 idea:ch9a_p(
  'An order of the operations of several transactions is a '+ch9a_t('schedule')+'. The transactions may be mixed, but inside one transaction the order never changes.',
  'Two reads from different transactions can always change places, because reading changes nothing, and so can operations on different data. But if both use the <b>same data and at least one of them writes</b>, the swap may change the result. Such operations '+ch9a_t('conflict')+'.',
  'In the figure T1 computes Z = X / 3 and T2 writes X = Y + 2, starting from X = 9, Y = 4, Z = 0. '+ch9a_l('Read X in T1 and write X in T2','conf:1')+' are the only conflict: Z is 3 if the read comes first, and 2 if the write does, because X is then 6. Read Y conflicts with nothing.'),
 b:ch9a_f('conflict'),after:'ch9a_conflict',
 key:'Conflict: different transactions, same data, at least one write.'},

{id:'equivalent',s:3,t:'Schedules',h:'Look only at the pairs that conflict',
 idea:ch9a_p(
  'To compare two schedules, two orders of the same operations, we check only the conflicts, because all other operations may move freely.',
  'If <b>every conflicting pair stands in the same order</b> in both, they are '+ch9a_t('equivalent','equivalent schedules')+' and always give the same result. If some pair stands in a different order, they are '+ch9a_t('conflicting schedules')+', and the results can differ. So conflicting operations are two steps, and conflicting schedules are two complete orders.',
  'A conflicting schedule may still give the same number by chance, so equal results in one example do not prove equivalence.',
  'In the figure Z is 3 in the two schedules where T1 reads X before T2 writes it, and 2 in the third, where the write comes first.'),
 b:ch9a_f('equivalent'),after:'ch9a_equivalent',
 key:'Equivalent: all conflicting pairs in the same order.'},

{id:'serializable',s:3,t:'Schedules',h:'As good as one after the other',
 idea:ch9a_p(
  'In a '+ch9a_t('serial schedule')+' one transaction runs completely and then the next. All are isolated, but it is slow, because everybody waits.',
  'A mixed schedule that is <b>equivalent to some serial schedule</b> always gives the same result as that one, so it is just as safe. This '+ch9a_t('serializable schedule')+' is what a database aims for.',
  'To test a schedule, swap neighbours from different transactions that do not conflict, until one transaction stands completely before the other. If conflicts stop you in both directions, it is not serializable. For example, T1 reads X, T2 reads X, and then both write X. Each reads X before the other writes it, so each must come first, and no serial order fits.'),
 b:ch9a_f('serializable'),after:'ch9a_serializable',
 key:'Serial: one after the other. Serializable: equivalent to a serial schedule, so still isolated.'},

{id:'q-schedule',s:3,t:'Check · Schedules',h:'Can they be pulled apart?',
 qfig:ch9a_f('qschedule'),qafter:'ch9a_qschedule',src:'Written for this deck',
 q:'The figure shows a schedule of T1 and T2. Which statement is true?',
 o:['It is serial, because each transaction commits once.','It is serializable, and equivalent to T1 before T2.','It is serializable, and equivalent to T2 before T1.','It is not serializable, because the operations are mixed.'],a:2,
 hint:'Find the operations on the same data with at least one write. Which transaction comes first in that pair?',
 why:'The only conflict is on A: T2 reads it before T1 writes it. So T2 must come first, and nothing else speaks against it.',
 whyNot:{0:'T1 starts before T2 has finished, so it is not serial.',1:'Then T1 would write A before T2 reads it, and the conflicting pair would be turned round.',3:'Mixed operations are allowed. What counts is the order of the conflicting pairs.'}},

{id:'levels',s:4,t:'Levels and recovery',h:'How much isolation do you want to pay for?',
 idea:ch9a_p(
  'Full isolation makes transactions wait, but a report with rough numbers may prefer to be fast. So SQL lets you choose one of four '+ch9a_t('isolation levels','isolation level')+'.',
  '<b>SERIALIZABLE</b> allows no dirty, nonrepeatable or phantom reads. <b>REPEATABLE READ</b> protects the data you have read, so reading it again gives the same value, but new rows may appear as phantoms. <b>READ COMMITTED</b> only promises that what you read was committed. Others may change it afterwards, so nonrepeatable reads are possible as well. <b>READ UNCOMMITTED</b> promises nothing, so even dirty reads are possible.',
  'The level belongs to one transaction, not to the whole database, so different levels can run together. SERIALIZABLE does not fix which transaction goes first: the result is that of <i>one</i> serial order, and it may be either.'),
 b:ch9a_f('levels'),after:'ch9a_levels',
 key:'Each looser level allows one more: phantom, then nonrepeatable, then dirty reads.'},

{id:'recoverable',s:4,t:'Levels and recovery',h:'What if the other transaction rolls back?',
 idea:ch9a_p(
  'T1 writes X, and T2 reads this X before T1 has committed. If T1 rolls back, T2 has worked with a value that must disappear.',
  'If T2 is still running, it must be rolled back too. This is a '+ch9a_t('cascading schedule')+', even if T1 commits in the end, because a rollback <i>would</i> pull T2 along. It is slow, but the result is right.',
  'If T2 has <b>already committed</b>, it cannot be rolled back, and its wrong result stays. This '+ch9a_t('nonrecoverable schedule')+' can break the ACID properties.',
  'Most databases therefore permit only a '+ch9a_t('strict schedule')+', where neither can happen, because T2 may not touch X until T1 has finished.',
  'So ask first whether T2 read or overwrote uncommitted data of T1. If not, the schedule is strict. If it did, it is nonrecoverable when T2 committed while T1 was still open, and otherwise cascading.'),
 b:ch9a_f('recoverable'),after:'ch9a_recoverable',
 key:'Strict: no uncommitted data used. Cascading: the reader rolls back too. Nonrecoverable: the reader has already committed.'},

{id:'two-questions',s:4,t:'Levels and recovery',h:'Serializable and strict are different promises',
 idea:ch9a_p(
  'The words for schedules answer two different questions.',
  '<b>Is the result as if they ran alone?</b> Serial, serializable and not serializable answer this. It concerns isolated and the concurrency system.',
  '<b>What happens after a rollback?</b> Strict, cascading and nonrecoverable answer this. It concerns atomic, durable and the recovery system.',
  'One can hold without the other. If T1 writes X, T2 reads X, and then T1 and T2 commit in this order, the result is that of T1 before T2, so the schedule is serializable. But it is not strict, because T2 read uncommitted data.',
  'If T1 reads X, T2 writes X and commits, and T1 reads X again, it is strict, because no uncommitted data was used. But T1 has two different values, which no serial order gives, so it is not serializable.'),
 b:ch9a_f('twoq'),after:'ch9a_twoq',
 key:'Serializable is about the result, strict is about rollback.'},

{id:'q-recover',s:4,t:'Check · Levels and recovery',h:'The early commit',
 src:'Written for this deck',
 q:'T1 writes A. T2 reads A, writes B and commits. T1 is still running. Which description fits, and what if T1 now fails?',
 o:['Strict. T1 rolls back and T2 is not affected.','Cascading. T1 and T2 both roll back.','Nonrecoverable. T2 would have to roll back, but it has committed.','Serial. T1 rolls back before T2 begins.'],a:2,
 hint:'Did T2 read uncommitted data? And can T2 still be rolled back?',
 why:'T2 used the uncommitted A and then committed. If T1 fails, A returns to its old value, but B keeps a result that was based on the wrong one.',
 whyNot:{0:'In a strict schedule T2 could not have read A before the end of T1.',1:'It would be cascading if T2 had not committed yet.',3:'T2 ran in the middle of T1, so the schedule is not serial.'}},

{id:'locks',s:5,t:'Locks',h:'Ask before you touch the data',
 idea:ch9a_p(
  'Nobody knows which operation comes next, so to get a good schedule most databases let transactions <b>wait</b> for locks.',
  'A '+ch9a_t('lock')+' is a permission for one transaction to read or write certain data. A '+ch9a_t('shared lock')+' allows reading, and an '+ch9a_t('exclusive lock')+' allows reading and writing. Many transactions can hold shared locks on the same row, because reads never conflict. But a write conflicts with every other access, so <b>an exclusive lock tolerates no other lock beside it</b>, not even a shared one.',
  'The '+ch9a_t('lock manager')+' is the part of the concurrency system that grants, records and releases locks. The database asks for locks by itself, depending on your isolation level.'),
 b:ch9a_f('locks'),after:'ch9a_locks',
 key:'Shared with shared: allowed. Exclusive with anything: wait.'},

{id:'scope',s:5,t:'Locks',h:'You can be locked out of a row nobody uses',
 idea:ch9a_p(
  'The '+ch9a_t('lock scope')+' is how much data a lock covers: often one row, but also a block or the whole table. An index entry, an index block or a whole index can be locked too, because indexes are also read and written.',
  'In the figure T1 updates flight 803. With an exclusive lock on the <b>row</b>, T2 can read any other flight. With one on the <b>block</b>, T2 must wait even for flight 1222, which T1 does not use but which lies in the same block.',
  'A large scope is still useful, because one lock on the table is easier to manage than ten thousand locks on its rows.'),
 b:ch9a_f('scope'),after:'ch9a_scope',
 key:'A larger scope means fewer locks and more waiting.'},

{id:'two-phase',s:5,t:'Locks',h:'Why locks alone are not enough',
 idea:ch9a_p(
  'T1 locks X, writes it, releases it, and later locks Y. In between, another transaction can use the new X with the old Y. Every access was locked, and still the schedule may not be serializable.',
  'The mistake was to take a new lock after giving one back, and '+ch9a_t('two-phase locking')+' forbids this. In the <b>expand phase</b> a transaction takes locks and releases none, and in the <b>contract phase</b> it releases locks and takes none. This guarantees serializable schedules. Both phases belong to one transaction, not to two.',
  'But if T1 releases X before it commits, T2 reads X, and T1 rolls back, then T2 must roll back too, a cascading rollback.'),
 b:ch9a_f('phases'),after:'ch9a_phases',
 key:'First only take locks, then only release them. Serializable, but rollbacks can still cascade.'},

{id:'strict-rigorous',s:5,t:'Locks',h:'Basic, strict, rigorous: which locks are kept to the end?',
 idea:ch9a_p(
  'Basic two-phase locking may release a lock before the commit, so others can read uncommitted data and must roll back with the writer. '+ch9a_t('Strict two-phase locking','strict two-phase locking')+' prevents this by keeping <b>exclusive locks until the commit or rollback</b>. Shared locks may be released earlier, as soon as the transaction needs no further lock.',
  ch9a_t('Rigorous two-phase locking')+' keeps <b>all</b> locks to the end, so there is no contract phase.',
  'All three kinds give serializable schedules, and strict and rigorous also prevent cascading rollbacks. Rigorous is less efficient, because writers wait longer for readers, but easier to program, because the database need not find out when the last lock has been taken.',
  'Most relational databases use strict, which produces strict schedules.'),
 b:ch9a_f('strict'),after:'ch9a_strict',
 key:'Kept to the end: basic none, strict the exclusive locks, rigorous all.'},

{id:'q-locks',s:5,t:'Check · Locks',h:'When may B read?',
 src:'Written for this deck',
 q:'A holds a shared lock on X and has taken all its other locks. B asks for an exclusive lock on X. Under which kind of two-phase locking may B get it before A commits?',
 o:['Only basic','Basic and strict','Strict and rigorous','None of them'],a:1,
 hint:'Which kind of lock does A hold on X? Which techniques must keep this kind to the end?',
 why:'A holds a shared lock. Basic and strict may release shared locks in the contract phase. Rigorous keeps them until the commit.',
 whyNot:{0:'Strict keeps only the exclusive locks. This one is shared.',2:'Rigorous releases nothing before the end.',3:'This would be true if all techniques were rigorous.'}},

{id:'deadlock',s:6,t:'Deadlock and snapshots',h:'Each waits for the other, forever',
 idea:ch9a_p(
  'T1 locks X and T2 locks Y. Then T1 asks for Y and T2 asks for X. Each waits for the other, and neither can reach the end, where it would release its locks. This is a '+ch9a_t('deadlock')+'. One row is enough, if both hold a shared lock on it and then ask for the exclusive one.',
  'In the figure three transactions each hold a shared lock on X, Y or Z, and each asks to write the item that the next one holds. With an arrow for each wait, <b>a cycle in this drawing means deadlock</b>, and every deadlock has one. One rollback is enough, because its locks are released and the others can continue.',
  'Even a transaction with the level SERIALIZABLE can end in a deadlock, because the level promises only a correct result. But a serializable <i>schedule</i> contains no deadlock, because there all operations were carried out, and in a deadlock they never are.'),
 b:ch9a_f('deadlock'),after:'ch9a_deadlock',
 key:'Deadlock: a cycle of waiting. Rolling back one transaction breaks it.'},

{id:'deadlock-cures',s:6,t:'Deadlock and snapshots',h:'Prevent the cycle or repair it',
 idea:ch9a_p(
  'A deadlock, a cycle of transactions that wait for each other, needs two things: holding one lock while waiting for another, and different orders of locking. The first two techniques each take one away.',
  '<b>Aggressive locking</b> asks for all locks at the start, so a transaction that waits holds nothing. <b>Data ordering</b> gives all data a fixed order, for example X before Y, and everybody locks in that order, so two transactions that both begin with X cannot catch each other.',
  'The other two break a deadlock after it happens. <b>Timeout</b> rolls back a transaction that has waited too long, which is simple but can hit one that was only slow. <b>Cycle detection</b> looks for cycles from time to time and rolls back the cheapest transaction in one, such as the one with the fewest locked rows or the latest start. It delays the fewest transactions, because it acts only on a real deadlock.'),
 b:ch9a_f('cures'),after:'ch9a_cures',
 key:'Aggressive locking and data ordering prevent deadlock, timeout and cycle detection repair it.'},

{id:'snapshot',s:6,t:'Deadlock and snapshots',h:'Work on a private copy instead of waiting',
 idea:ch9a_p(
  'Locks make everybody wait in advance, mostly for nothing if there are many reads and few updates. An '+ch9a_t('optimistic technique')+' works without locks and checks only at the end whether anything went wrong.',
  'The best known is '+ch9a_t('snapshot isolation')+'. Each transaction starts with a private copy of the data it uses, the snapshot, and writes only into it. Before the commit the database checks whether another transaction that ran at the same time has <b>written the same data</b>. If so, the snapshot is thrown away and the transaction starts again. Otherwise the updates go to the database.',
  'In the figure T1 writes Y, which T2 has only read. With two-phase locking T1 must wait. With snapshots it need not, since only <i>two writes</i> of the same data count.'),
 b:ch9a_f('snapshot'),after:'ch9a_snapshot',
 key:'Locks: wait before the work. Snapshots: nobody waits, but finished work may be lost.'},

{id:'swap',s:6,t:'Deadlock and snapshots',h:'What snapshot isolation does not see',
 idea:ch9a_p(
  'Snapshot isolation, where each transaction works on its own copy, checks only the writes. With X = 1 and Y = 2, T1 copies X into Y, and T2 copies Y into X. In a serial order both end equal: 1 if T1 goes first, 2 if T2 does.',
  'Together on snapshots, T1 writes Y = 1 and T2, which sees the old Y, writes X = 2. They wrote <b>different data</b>, so no conflict is reported, and both commit. The values have changed places, which no serial order gives, so the schedule is not serializable.',
  'With two-phase locking each needs to write what the other has read. That is a deadlock, so one is rolled back, and the result stays correct.',
  'Some databases, such as Postgres, offer '+ch9a_t('serializable snapshot isolation')+', which closes this gap. Oracle and SQL Server have ordinary snapshot isolation, but two-phase locking is still most common.'),
 b:ch9a_f('swap'),after:'ch9a_swap',
 key:'Snapshot isolation can commit a schedule that is not serializable.'},

{id:'q-snapshot',s:6,t:'Check · Deadlock and snapshots',h:'Two raises at once',
 src:'Written for this deck',
 q:'T1 and T2 start together under snapshot isolation. Both read the salary of employee 7, and both write a new salary for employee 7. T1 commits first. What happens to T2?',
 o:['It waits until T1 releases its lock.','It commits, because each works on its own copy.','It is discarded and restarted, because both wrote the same data.','Both are rolled back, because they are deadlocked.'],a:2,
 hint:'When does snapshot isolation look for conflicts, and which kind does it look for?',
 why:'Before T2 commits, the database checks for other writes of the same data and finds the one of T1. The snapshot of T2 is thrown away and T2 starts again.',
 whyNot:{0:'Snapshot isolation takes no locks, so nobody waits.',1:'The copy protects the work, not the commit. If T2 committed, the raise of T1 would be lost.',3:'Without locks there is no waiting, and without waiting there is no deadlock.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
