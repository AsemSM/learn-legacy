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
  'Sam moves 100 dollars from one account to another. The database takes 100 from account B, and in that moment the power fails. When it comes back, B has 900 dollars and C has never received anything. The money is gone, although no statement was wrong.',
  'In the chapters before, each query was alone and nothing broke. A real database is never so lucky. Machines fail in the middle of the work, and thousands of people use the same rows at the same time.',
  'So this chapter answers two questions. How does a database keep <b>half-finished work</b> from doing harm? And how does it let many people work at once, while each of them gets a result <b>as if nobody else were there</b>?'),
 b:ch9a_f('start'),after:'ch9a_start'},

{id:'transaction',s:1,t:'Transactions and ACID',h:'Both steps or neither',
 idea:ch9a_p(
  'The two steps of the transfer make sense only together, so the database must be told that they belong together. A '+ch9a_t('transaction')+' is a sequence of database operations that is completed or rejected as a whole. It has at least one operation, and a single UPDATE can be a transaction too.',
  'If everything went well, the transaction ends with a '+ch9a_t('commit')+', and its results are saved. If something went wrong, it ends with a '+ch9a_t('rollback')+', which puts back all the old values. In the figure, let the transfer fail after the first step: B gets its 1,000 dollars back, and the second step never runs.',
  'Three kinds of trouble lead to a rollback. A device fails, two transactions get in each other’s way, or the program itself notices a problem, for example that account C no longer exists.',
  'After a rollback the database tries again if the problem may pass, such as a weak network. If it will not pass, as with the deleted account, the transaction is given up. After a commit there is no way back. <b>A committed transaction can never be rolled back.</b>'),
 b:ch9a_f('transaction'),after:'ch9a_transaction',
 key:'Commit saves the whole transaction, rollback restores the old values. After commit, no rollback.'},

{id:'acid',s:1,t:'Transactions and ACID',h:'Four promises, and how to tell them apart',
 idea:ch9a_p(
  'What exactly do we expect of a transaction? Four things, known by their first letters as ACID. They are easy to list and easy to mix up, so look at what goes wrong when each one is missing.',
  '<b>Atomic.</b> A raise for all employees is stopped by a failure, and only half of them have it. A part of the work was saved.',
  '<b>Consistent.</b> A row is saved whose foreign key matches no primary key. The work is complete, but it <i>breaks a rule</i>. The rule may hold for every relational database, like this one, or only for this business, such as “a transfer must not lose money”. In the middle of a transaction a rule may be broken for a moment. At the commit it must hold.',
  '<b>Isolated.</b> Two transactions run at the same time and give the same seat to two passengers. Each would have been fine <i>alone</i>.',
  '<b>Durable.</b> A transfer was committed, and then the disk failed and the result is lost. The work was complete and correct, and it <i>disappeared after the commit</i>.',
  'Atomic and durable both speak of failures, so ask when it happened. Before the commit, in the middle of the work: atomic. After the commit: durable.'),
 b:ch9a_f('acid'),after:'ch9a_acid',
 key:'Half done: atomic. Rule broken: consistent. Disturbed by another: isolated. Lost after commit: durable.'},

{id:'two-systems',s:1,t:'Transactions and ACID',h:'Two parts of the database keep the promises',
 idea:ch9a_p(
  'Who takes care of these four? Two parts of the database share the work, and the rest of this chapter follows them one after the other.',
  'The '+ch9a_t('concurrency system')+' looks after transactions that run at the same time, so it is mainly responsible for <b>isolated</b>. That is Chapter 9A. The '+ch9a_t('recovery system')+' looks after failures, so it is mainly responsible for <b>atomic</b> and <b>durable</b>. That is Chapter 9B.',
  'Consistent belongs to neither of them alone. Both help, together with other parts of the database, such as the one that checks primary and foreign keys.',
  'They also help each other. If the concurrency system keeps T2 away from unfinished data of T1, a rollback of T1 stays simple, and that supports atomic. The recovery system supports isolated in return, because it takes unfinished data away. Only durable gets nothing from the concurrency system, because being saved has nothing to do with who else is working.'),
 b:ch9a_f('systems'),after:'ch9a_systems',
 key:'Concurrency system: isolated. Recovery system: atomic and durable. Consistent: supported by both.'},

{id:'q-acid',s:1,t:'Check · Transactions and ACID',h:'Which promise was broken?',
 src:'Written for this deck',
 q:'A shop never allows a negative stock. A transaction sells 5 of the last 3 items, saves everything completely and commits, and the stock becomes −2. Which property is violated?',
 o:['Atomic, because not all items could be sold.','Consistent, because a rule about the data does not hold after the commit.','Isolated, because the items belong to other customers.','Durable, because the wrong value should not be kept.'],a:1,
 hint:'Was the work cut off, disturbed, lost, or complete and wrong?',
 why:'The transaction ran alone, completely, and its result was saved. But “no negative stock” is a business rule, and a transaction that breaks a rule should have been rolled back.',
 whyNot:{0:'Atomic is about operations, and all of them were executed.',2:'No other transaction took part.',3:'The value was kept after the commit, so durable is satisfied.'}},

{id:'dirty',s:2,t:'Three wrong reads',h:'Reading something that never happened',
 idea:ch9a_p(
  'Isolation fails in a few typical ways, and each has a name. The transactions are called T1 and T2, and time runs downwards in the figure.',
  'T1 upgrades a passenger from economy to first class. Before it commits, T2 '+ch9a_l('reads the seat class','op:2')+' and calculates the price of a first class ticket. Then T1 rolls back. The passenger sits in economy and pays for first.',
  'T2 worked with a value that was never committed, and so, for the database, never existed. This is a '+ch9a_t('dirty read')+'. A read is dirty when it takes <b>data that another transaction has changed and not yet committed</b>.',
  'A rollback is the clearest case, but not the only one. T1 could also change the seat a second time before it commits, and T2 would have the first, temporary value.'),
 b:ch9a_f('dirty'),after:'ch9a_dirty',
 key:'Dirty read: T2 reads what T1 has written but not committed.'},

{id:'nonrepeatable',s:2,t:'Three wrong reads',h:'The same question, two answers',
 idea:ch9a_p(
  'Suppose we forbid dirty reads, so that everybody reads only committed data. Is T2 safe now?',
  'T2 reads the seat class, economy, and calculates the price. Then T1 upgrades the seat. T2 needs the class again, to decide who boards first, and now it finds first class. The passenger pays for economy and boards with first class.',
  'T2 read the same data twice and got two different values. This is a '+ch9a_t('nonrepeatable read')+'. <b>Neither value needs to be dirty.</b> Even if T1 commits at once and both values are correct in their moment, they do not fit together inside one transaction.',
  'So the sign is not who has committed. The sign is that one transaction reads the <i>same</i> data <i>again</i>, and another has updated it in between. If T2 had read the class only once, there would be no such problem.'),
 b:ch9a_f('nonrepeatable'),after:'ch9a_nonrepeatable',
 key:'Nonrepeatable read: one transaction reads the same data twice, and another updates it in between.'},

{id:'phantom',s:2,t:'Three wrong reads',h:'A row that appears in the middle',
 idea:ch9a_p(
  'Now protect every row that T1 has read, so that nobody can change it. Something can still go wrong, because the protection covers the rows that T1 has seen, and a new row was not among them.',
  'T1 counts the seats on a flight. It reads all first class seats. Then T2 reserves another first class seat, which adds a row. T1 continues with economy, adds the two numbers and writes a total. The new row is missing from it, although it was in the table before T1 finished.',
  'This is a '+ch9a_t('phantom read')+': <b>a row is inserted or deleted while another transaction is reading the set it belongs to</b>.',
  'To tell the last two apart, look at what T2 did. If it changed a value in a row that T1 reads again, the read is nonrepeatable. If it changed <i>which rows</i> belong to the set, it is a phantom. An UPDATE can do that too. When Maria moves from Accounting to Development, a transaction that adds up the salaries of Accounting sees one row more or less.'),
 b:ch9a_f('phantom'),after:'ch9a_phantom',
 key:'Phantom read: the set of rows changes while a transaction is reading it.'},

{id:'outside',s:2,t:'Three wrong reads',h:'What a rollback cannot take back',
 idea:ch9a_p(
  'One more thing can go wrong when the work also reaches outside the database. A program reserves a seat, sends an email to the customer and then has to roll back. The seat is free again, but the email has arrived. No database can call it back.',
  'The other order is no better. The seat is committed, the internet fails, and the customer hears nothing.',
  'For this reason the book uses two words. A <b>transaction</b> contains only database operations. An '+ch9a_t('action')+' may also touch external resources, such as email, other computers or files that the database does not manage. An action may break the ACID properties, because the software controls those resources only in part.',
  'One improvement is a message server that sends the email again and again until it is delivered. For a while the customer knows less than the database, but in the end both agree. This is called <b>eventually consistent</b>. Here the word means that the two agree, not that a rule holds.'),
 b:ch9a_f('outside'),after:'ch9a_outside',
 key:'ACID holds for transactions, not for actions with email, files or other external resources.'},

{id:'q-reads',s:2,t:'Check · Three wrong reads',h:'Name the wrong read',
 src:'Written for this deck',
 q:'T1 reads the price of a phone, 900. T2 changes it to 800 and commits. T1 reads the price again, finds 800, and commits. What happened?',
 o:['A dirty read, because T1 used a value written by T2.','A nonrepeatable read, because T1 read the same data twice and it had changed.','A phantom read, because the price appeared during T1.','Nothing wrong, because both values had been committed.'],a:1,
 hint:'Had T2 committed when T1 read 800? And did a row appear, or did a value change?',
 why:'Both values were committed, so nothing was dirty. The set of rows is the same as before. What changed is a value that T1 read twice.',
 whyNot:{0:'T2 had already committed when T1 read 800.',2:'The row was there all the time. Only its value changed.',3:'Committed values can still disagree inside one transaction, and that is a violation of isolation.'}},

{id:'conflict',s:3,t:'Schedules',h:'When does the order matter?',
 idea:ch9a_p(
  'All three wrong reads came from an unlucky order of operations. To prevent them, the database must know which orders are harmless. An order of the operations of several transactions is a '+ch9a_t('schedule')+'. Inside one transaction the order never changes, but the transactions may be mixed.',
  'Take two operations from different transactions and swap them. Two reads can always change places, because reading changes nothing. Operations on different data can change places too. But if both use the <b>same data and at least one of them writes</b>, the swap may change the result. Such operations '+ch9a_t('conflict')+'.',
  'In the figure T1 computes Z = X / 3 and T2 writes X = Y + 2. The start is X = 9, Y = 4, Z = 0. '+ch9a_l('Read X in T1 and write X in T2','conf:1')+' are the only conflict. If the read comes first, Z is 9 / 3 = 3. If the write comes first, X is 6 and Z is 2.',
  'Read Y in T2 conflicts with nothing. You may move it anywhere before the calculation of X, and Z does not notice.'),
 b:ch9a_f('conflict'),after:'ch9a_conflict',
 key:'Conflict: different transactions, same data, at least one write.'},

{id:'equivalent',s:3,t:'Schedules',h:'Look only at the pairs that conflict',
 idea:ch9a_p(
  'Two schedules can look very different and still do the same. How can we compare them without calculating everything? We check only the conflicts, because all other operations may move freely.',
  'If two schedules have the same transactions and <b>every conflicting pair stands in the same order</b>, they are '+ch9a_t('equivalent','equivalent schedules')+', and they always give the same result. If some pair stands in a different order, they are '+ch9a_t('conflicting schedules')+', and the results can differ. So conflicting operations are two single steps, and conflicting schedules are two complete orders.',
  'Read the word “can” carefully. With other start values a conflicting schedule may give the same number by chance. So equal results in one example do not prove that two schedules are equivalent. The order of the pairs does.',
  'Compare the three schedules in the figure. In two of them T1 reads X before T2 writes it, and Z is 3 in both. In the third the write comes first, and Z is 2.'),
 b:ch9a_f('equivalent'),after:'ch9a_equivalent',
 key:'Equivalent: all conflicting pairs in the same order, so always the same result.'},

{id:'serializable',s:3,t:'Schedules',h:'As good as one after the other',
 idea:ch9a_p(
  'We now need a schedule that is certainly right, to compare the others with. The safest is to run one transaction completely and then the next. This is a '+ch9a_t('serial schedule')+'. Nobody can disturb anybody, so all its transactions are isolated. It is also slow, because everybody waits.',
  'But if a mixed schedule is <b>equivalent to some serial schedule</b>, it gives the same result, and it is just as safe. It is called a '+ch9a_t('serializable schedule')+'. This is what a database aims for: transactions that run together, with the result of a queue.',
  'To test it, try to pull the operations apart. Swap neighbours from different transactions that do not conflict, until one transaction stands completely before the other. If a conflict stops you in both directions, the schedule is not serializable.',
  'Here is such a case. T1 reads X, T2 reads X, and then both write X. T1 must come before T2, because its read stands before the write of T2. And T2 must come before T1, because the read of T2 stands before the write of T1. No serial order fits both.'),
 b:ch9a_f('serializable'),after:'ch9a_serializable',
 key:'Serial: one after the other. Serializable: mixed, but equivalent to a serial schedule, so still isolated.'},

{id:'q-schedule',s:3,t:'Check · Schedules',h:'Can they be pulled apart?',
 qfig:ch9a_f('qschedule'),qafter:'ch9a_qschedule',src:'Written for this deck',
 q:'The figure shows a schedule of T1 and T2. Which statement is true?',
 o:['It is serial, because each transaction commits once.','It is serializable, and equivalent to T1 before T2.','It is serializable, and equivalent to T2 before T1.','It is not serializable, because the operations are mixed.'],a:2,
 hint:'Find the operations on the same data with at least one write. Which transaction comes first in that pair?',
 why:'The only conflict is on A: T2 reads it before T1 writes it. So T2 must come first, and nothing else speaks against it.',
 whyNot:{0:'T1 starts before T2 has finished, so it is not serial.',1:'Then T1 would write A before T2 reads it, and the conflicting pair would be turned round.',3:'Mixed operations are allowed. What counts is the order of the conflicting pairs.'}},

{id:'levels',s:4,t:'Levels and recovery',h:'How much isolation do you want to pay for?',
 idea:ch9a_p(
  'Full isolation makes transactions wait for each other. A report that needs only a rough number may prefer to be fast. So SQL lets you choose one of four '+ch9a_t('isolation levels','isolation level')+' for each transaction.',
  'Remember them as a staircase, where each step gives up one more protection. <b>SERIALIZABLE</b> allows none of the three wrong reads. <b>REPEATABLE READ</b> protects the data you have read, so nobody can update it, but new rows may appear: phantoms are possible. <b>READ COMMITTED</b> only promises that what you read was committed. Others may change it afterwards, so nonrepeatable reads are possible as well. <b>READ UNCOMMITTED</b> promises nothing, and even dirty reads are possible.',
  'The names help if you read them as promises. Repeatable read means that a repeated read gives the same value. Read committed means that you read committed values.',
  'The level belongs to one transaction, not to the whole database, so transactions with different levels can run together. And SERIALIZABLE does not fix which transaction goes first. If two of them run at once, the result is that of <i>one</i> serial order, and it may be either.'),
 b:ch9a_f('levels'),after:'ch9a_levels',
 key:'From strict to loose: SERIALIZABLE, then phantom, then nonrepeatable, then dirty reads are allowed.'},

{id:'recoverable',s:4,t:'Levels and recovery',h:'What if the other transaction rolls back?',
 idea:ch9a_p(
  'So far we asked whether results are right when all transactions commit. Now let one of them fail. T1 writes X, and T2 reads this X before T1 has committed. Then T1 has to roll back, and T2 has worked with a value that must disappear.',
  'If T2 is still running, it must be rolled back too. One rollback pulls the next behind it, and this is a '+ch9a_t('cascading schedule')+'. It has this name whenever a rollback of T1 <i>would</i> pull T2 along, even if T1 commits in the end. It is slow, but nothing is wrong at the end.',
  'If T2 has <b>already committed</b>, it cannot be rolled back any more. The database is stuck with a result that came from a value which never existed. This is a '+ch9a_t('nonrecoverable schedule')+'. It can break the ACID properties, so most databases do not permit it.',
  'Both disappear if T2 is not allowed to touch X until T1 has finished. This is a '+ch9a_t('strict schedule')+', and most databases permit only this kind.',
  'So ask first whether T2 read or overwrote data that T1 had written and not yet committed. If not, the schedule is strict. If it did, look at who committed first. If T2 committed while T1 was still open, the schedule is nonrecoverable, and otherwise it is cascading.'),
 b:ch9a_f('recoverable'),after:'ch9a_recoverable',
 key:'Strict: no uncommitted data is used. Cascading: the reader must roll back too. Nonrecoverable: the reader has already committed.'},

{id:'two-questions',s:4,t:'Levels and recovery',h:'Serializable and strict are different promises',
 idea:ch9a_p(
  'The words for schedules form two groups, and each group answers its own question. That is where many exam options try to catch you.',
  '<b>Is the result as if they ran alone?</b> Serial, serializable and not serializable answer this. It is a matter of isolation, and the concurrency system takes care of it.',
  '<b>What happens after a rollback?</b> Strict, cascading and nonrecoverable answer this. It is a matter of atomic and durable, and the recovery system needs it.',
  'One can hold without the other. T1 writes X, T2 reads X, then both commit, T1 first. This is serializable, since T1 simply comes before T2. But it is not strict, because T2 read X before the commit.',
  'It also works the other way. T1 reads X. T2 writes X and commits. T1 reads X again and commits. No uncommitted data was used, so it is strict. But T1 has two different values, and no serial order gives that. It is not serializable.'),
 b:ch9a_f('twoq'),after:'ch9a_twoq',
 key:'Serializable is about the result. Strict is about rollback. A schedule can be one without the other.'},

{id:'q-recover',s:4,t:'Check · Levels and recovery',h:'The early commit',
 src:'Written for this deck',
 q:'T1 writes A. T2 reads A, writes B and commits. T1 is still running. Which description fits, and what if T1 now fails?',
 o:['Strict. T1 rolls back and T2 is not affected.','Cascading. T1 and T2 both roll back.','Nonrecoverable. T2 would have to roll back, but it has committed.','Serial. T1 rolls back before T2 begins.'],a:2,
 hint:'Did T2 read uncommitted data? And can T2 still be rolled back?',
 why:'T2 used the uncommitted A and then committed. If T1 fails, A returns to its old value, but B keeps a result that was based on the wrong one.',
 whyNot:{0:'In a strict schedule T2 could not have read A before the end of T1.',1:'It would be cascading if T2 had not committed yet.',3:'T2 ran in the middle of T1, so the schedule is not serial.'}},

{id:'locks',s:5,t:'Locks',h:'Ask before you touch the data',
 idea:ch9a_p(
  'We know which schedules are good. But operations arrive one at a time, and nobody knows what comes next. How can the database make sure that the schedule turns out well? The most common answer is to let transactions <b>wait</b>.',
  'A '+ch9a_t('lock')+' is a permission for one transaction to read or write certain data. There are two kinds. A '+ch9a_t('shared lock')+' allows reading. An '+ch9a_t('exclusive lock')+' allows reading and writing.',
  'Which locks can exist together follows from what you know about conflicts. Two reads never conflict, so many transactions can hold shared locks on the same row. A write conflicts with everything, so <b>an exclusive lock tolerates no other lock beside it</b>, not even a shared one. Whoever asks for it must wait.',
  'The part of the concurrency system that grants, records and releases locks is the '+ch9a_t('lock manager')+'. You normally never ask for a lock yourself. The database does it, depending on the isolation level of your transaction.'),
 b:ch9a_f('locks'),after:'ch9a_locks',
 key:'Shared with shared: allowed. Exclusive with anything: wait.'},

{id:'scope',s:5,t:'Locks',h:'You can be locked out of a row nobody uses',
 idea:ch9a_p(
  'How much does a lock cover? That is its '+ch9a_t('lock scope')+'. It is often one row, but it can also be a block or the whole table.',
  'In the figure T1 updates flight 803. With an exclusive lock on the <b>row</b>, T2 can read any other flight. With an exclusive lock on the <b>block</b>, T2 must wait even for flight 1222, only because it lies in the same block. T1 does not use that row at all.',
  'So why would anybody lock more than a row? A transaction that reads ten thousand rows would need ten thousand locks, and one lock on the table is less work. A small scope lets others continue, and a large scope is easier to manage.',
  'Indexes are read and written too, so an index entry, an index block or a whole index can also be locked.'),
 b:ch9a_f('scope'),after:'ch9a_scope',
 key:'Lock scope: row, block, table or a part of an index. A larger scope means fewer locks and more waiting.'},

{id:'two-phase',s:5,t:'Locks',h:'Why locks alone are not enough',
 idea:ch9a_p(
  'Suppose T1 locks X, writes it, releases it at once, and later locks Y. Between the two, another transaction can read the new X and the old Y, and write something based on both. Every single access was protected by a lock, and still the schedule may not be serializable.',
  'The mistake was to take a new lock after giving one back. '+ch9a_t('Two-phase locking','two-phase locking')+' forbids exactly this. In the <b>expand phase</b> a transaction takes locks and releases none. In the <b>contract phase</b> it releases locks and takes none. This rule is enough to guarantee serializable schedules.',
  'It does not yet help with rollback. In the contract phase T1 may release X before it commits. T2 reads X, T1 rolls back, and T2 must roll back too, a cascading rollback.',
  'Keep in mind that the two phases divide the life of one transaction. They have nothing to do with two transactions or two kinds of locks.'),
 b:ch9a_f('phases'),after:'ch9a_phases',
 key:'Expand: only take locks. Contract: only release them. The result is serializable, but rollbacks can still cascade.'},

{id:'strict-rigorous',s:5,t:'Locks',h:'Basic, strict, rigorous: which locks are kept to the end?',
 idea:ch9a_p(
  'A cascading rollback starts when somebody reads data that was written and not yet committed. The writer holds an exclusive lock on this data. So the cure is to keep <b>exclusive locks until the commit or rollback</b>. This is '+ch9a_t('strict two-phase locking')+'. Shared locks may still be released earlier, as soon as the transaction needs no further lock.',
  ch9a_t('Rigorous two-phase locking')+' keeps <b>all</b> locks to the end, the shared ones too. Then no contract phase is left, and in effect there is only one phase.',
  'All three kinds give serializable schedules. Strict and rigorous also prevent cascading rollbacks. The difference between these two is waiting: with rigorous locking a transaction that wants to write must wait longer for the readers, and that makes it less efficient. In return it is easier to program, because the database need not find out when the last lock has been taken.',
  'Most relational databases use the one in the middle, strict. The word is well chosen, since strict two-phase locking produces strict schedules, in which nobody uses uncommitted data.'),
 b:ch9a_f('strict'),after:'ch9a_strict',
 key:'Kept until the end: basic nothing, strict the exclusive locks, rigorous all locks.'},

{id:'q-locks',s:5,t:'Check · Locks',h:'When may B read?',
 src:'Written for this deck',
 q:'A holds a shared lock on X and has taken all its other locks. B asks for an exclusive lock on X. Under which kind of two-phase locking may B get it before A commits?',
 o:['Only basic','Basic and strict','Strict and rigorous','None of them'],a:1,
 hint:'Which kind of lock does A hold on X? Which techniques must keep this kind to the end?',
 why:'A holds a shared lock. Basic and strict may release shared locks in the contract phase. Rigorous keeps them until the commit.',
 whyNot:{0:'Strict keeps only the exclusive locks. This one is shared.',2:'Rigorous releases nothing before the end.',3:'This would be true if all techniques were rigorous.'}},

{id:'deadlock',s:6,t:'Deadlock and snapshots',h:'Each waits for the other, forever',
 idea:ch9a_p(
  'Waiting made the schedules safe, and it creates a new problem. T1 locks X and T2 locks Y. Then T1 asks for Y and waits for T2, and T2 asks for X and waits for T1. Both would release their locks at the end, and neither can reach the end. This is a '+ch9a_t('deadlock')+'. It can even happen with a single row: both hold a shared lock on it, and then both ask for the exclusive one.',
  'More than two can be involved. In the figure each of three transactions holds a shared lock on what it has read, X, Y or Z. Then each asks to write the item that the next one holds. T1 waits for T2, T2 for T3, and T3 for T1. Draw an arrow for each wait. <b>A cycle in this drawing means deadlock</b>, and every deadlock has such a cycle.',
  'How many must roll back? One is enough. Its locks are released, the cycle is broken, and the others continue one after the other.',
  'Even a transaction with the level SERIALIZABLE can end in a deadlock. The level promises a correct result. It does not promise that nobody has to start again. A serializable <i>schedule</i> is something else: it is an order in which all operations were carried out, and with a deadlock they never are, so it contains none.'),
 b:ch9a_f('deadlock'),after:'ch9a_deadlock',
 key:'Deadlock: a cycle of transactions, each waiting for the next. Rolling back one of them breaks it.'},

{id:'deadlock-cures',s:6,t:'Deadlock and snapshots',h:'Prevent the cycle or repair it',
 idea:ch9a_p(
  'What can a database do about it? A cycle needs two things: transactions that hold one lock while they wait for another, and different orders of locking. Each of the first two techniques takes one of them away.',
  '<b>Aggressive locking</b> asks for all locks at the start. A transaction gets all of them and runs to the end, or it waits and holds nothing. <b>Data ordering</b> gives all data a fixed order, for example X before Y, and everybody locks in that order. Two transactions that both begin with X cannot catch each other.',
  'The other two let a deadlock happen and then break it. <b>Timeout</b> rolls back a transaction that has waited too long. It is simple, but it can also hit a transaction that was only slow. <b>Cycle detection</b> looks for cycles from time to time and rolls back the cheapest transaction in one, perhaps the one with the fewest locked rows or the latest start.',
  'Cycle detection delays the fewest transactions, because it acts only when there really is a deadlock.'),
 b:ch9a_f('cures'),after:'ch9a_cures',
 key:'Aggressive locking and data ordering prevent deadlock. Timeout and cycle detection roll a transaction back.'},

{id:'snapshot',s:6,t:'Deadlock and snapshots',h:'Work on a private copy instead of waiting',
 idea:ch9a_p(
  'Locks expect trouble and make everybody wait in advance. In a database with many reads and few updates, trouble is rare, and most of that waiting is for nothing. An '+ch9a_t('optimistic technique')+' does the opposite: work without locks, and check only at the end whether anything went wrong.',
  'The best known is '+ch9a_t('snapshot isolation')+'. When a transaction starts, it gets a private copy of the data it uses, the snapshot. It writes only into this copy. Before the commit the database checks whether another transaction that ran at the same time has <b>written the same data</b>. If not, the updates go to the database. If so, the snapshot is thrown away and the transaction starts again.',
  'In the figure T1 writes Y while T2 has only read it. With two-phase locking T1 must wait for T2. With snapshots neither waits, since only <i>two writes</i> of the same data count here, and T1 and T2 write different things.',
  'So the cost has moved. With locks you wait before the work, and with snapshots you may lose the work after it is done.'),
 b:ch9a_f('snapshot'),after:'ch9a_snapshot',
 key:'Snapshot: copy, write into the copy, check for write conflicts, then commit or restart. Nobody waits.'},

{id:'swap',s:6,t:'Deadlock and snapshots',h:'What snapshot isolation does not see',
 idea:ch9a_p(
  'Snapshot isolation looks only at writes. Is that enough? Take X = 1 and Y = 2. T1 copies X into Y, and T2 copies Y into X. One after the other, X and Y are equal at the end: both 1 if T1 goes first, both 2 if T2 does.',
  'Now run them together on snapshots. T1 sees X = 1 and writes Y = 1. T2 sees the old Y = 2 and writes X = 2. They wrote <b>different data</b>, so no conflict is reported, and both commit. The values have changed places. No serial order can give this result, so the schedule is not serializable.',
  'Two-phase locking would not have allowed it. T1 needs to write Y, which T2 has read, and T2 needs to write X, which T1 has read. That is a deadlock, one of them is rolled back, and the result stays correct.',
  'For this reason some databases, such as Postgres, offer '+ch9a_t('serializable snapshot isolation')+', which closes this gap. Ordinary snapshot isolation is available in Oracle and SQL Server, while two-phase locking is still the most common technique.'),
 b:ch9a_f('swap'),after:'ch9a_swap',
 key:'Snapshot isolation can commit a schedule that is not serializable. Two-phase locking turns the same case into a deadlock.'},

{id:'q-snapshot',s:6,t:'Check · Deadlock and snapshots',h:'Two raises at once',
 src:'Written for this deck',
 q:'T1 and T2 start together under snapshot isolation. Both read the salary of employee 7, and both write a new salary for employee 7. T1 commits first. What happens to T2?',
 o:['It waits until T1 releases its lock.','It commits, because each works on its own copy.','It is discarded and restarted, because both wrote the same data.','Both are rolled back, because they are deadlocked.'],a:2,
 hint:'When does snapshot isolation look for conflicts, and which kind does it look for?',
 why:'Before T2 commits, the database checks for other writes of the same data and finds the one of T1. The snapshot of T2 is thrown away and T2 starts again.',
 whyNot:{0:'Snapshot isolation takes no locks, so nobody waits.',1:'The copy protects the work, not the commit. If T2 committed, the raise of T1 would be lost.',3:'Without locks there is no waiting, and without waiting there is no deadlock.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
