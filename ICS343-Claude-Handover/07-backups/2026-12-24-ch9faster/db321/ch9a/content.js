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
  'The database takes 100 dollars from account B, and the power fails before C receives them. The money is gone, although no statement was wrong. This chapter is about preventing that, and about users who disturb each other.'),
 b:ch9a_f('start'),after:'ch9a_start'},

{id:'transaction',s:1,t:'Transactions and ACID',h:'Both steps or neither',
 idea:ch9a_p(
  'A '+ch9a_t('transaction')+' is one or more database operations that are completed or rejected <b>as a whole</b>. It ends with a '+ch9a_t('commit')+', which saves the results, or a '+ch9a_t('rollback')+', which puts the old values back, for example after a failure, a clash with another transaction, or a problem the program notices.',
  '<b>A committed transaction can never be rolled back.</b>'),
 b:ch9a_f('transaction'),after:'ch9a_transaction'},

{id:'acid',s:1,t:'Transactions and ACID',h:'Four promises, and how to tell them apart',
 idea:ch9a_p(
  '<b>Atomic:</b> all or nothing. Broken when a failure leaves only half of the raises done.',
  '<b>Consistent:</b> all rules hold at the commit. Broken when a complete transaction saves a foreign key that matches nothing.',
  '<b>Isolated:</b> as if it ran alone. Broken when two transactions sell the same seat.',
  '<b>Durable:</b> once committed, never lost. Broken when a disk failure loses a committed transfer.',
  'Atomic and durable both concern failures: atomic before the commit, durable after it.'),
 b:ch9a_f('acid'),after:'ch9a_acid'},

{id:'two-systems',s:1,t:'Transactions and ACID',h:'Two parts of the database keep the promises',
 idea:ch9a_p(
  'The '+ch9a_t('concurrency system')+' handles transactions that run at the same time, so it is mainly responsible for <b>isolated</b>. The '+ch9a_t('recovery system')+' handles failures, so it is mainly responsible for <b>atomic and durable</b>. Both support consistent.',
  'Each also helps the other, with one exception: durable gets nothing from the concurrency system.'),
 b:ch9a_f('systems'),after:'ch9a_systems'},

{id:'dirty',s:2,t:'Three wrong reads',h:'Reading something that never happened',
 idea:ch9a_p(
  'T1 upgrades a seat, T2 '+ch9a_l('reads the seat class','op:2')+' and charges for first class, and then T1 rolls back.',
  'A '+ch9a_t('dirty read')+' is reading data that another transaction has <b>changed and not yet committed</b>. It is dirty even if no rollback follows.'),
 b:ch9a_f('dirty'),after:'ch9a_dirty'},

{id:'nonrepeatable',s:2,t:'Three wrong reads',h:'The same question, two answers',
 idea:ch9a_p(
  'T2 reads the seat class, T1 upgrades the seat, and T2 reads it again and finds another value.',
  'A '+ch9a_t('nonrepeatable read')+' is reading the <b>same data twice</b> with an update by another transaction in between. Both values may be committed, so nothing needs to be dirty.'),
 b:ch9a_f('nonrepeatable'),after:'ch9a_nonrepeatable'},

{id:'phantom',s:2,t:'Three wrong reads',h:'A row that appears in the middle',
 idea:ch9a_p(
  'T1 is counting seats when T2 reserves one, so a new row is missing from the total.',
  'In a '+ch9a_t('phantom read')+' a row <b>enters or leaves the set</b> that another transaction is reading. An UPDATE can cause it too, when it moves an employee into the department being added up. If only a value in the same row changes, the read is nonrepeatable.'),
 b:ch9a_f('phantom'),after:'ch9a_phantom'},

{id:'outside',s:2,t:'Three wrong reads',h:'What a rollback cannot take back',
 idea:ch9a_p(
  'An '+ch9a_t('action')+' may also touch things outside the database, such as an email or a file. A rollback cannot take an email back, so ACID holds for transactions but <b>not always for actions</b>.',
  'A message server that repeats the email until it arrives makes both sides agree in the end. This is called <b>eventually consistent</b>.'),
 b:ch9a_f('outside'),after:'ch9a_outside'},

{id:'conflict',s:3,t:'Schedules',h:'When does the order matter?',
 idea:ch9a_p(
  'A '+ch9a_t('schedule')+' is the order in which the operations of several transactions run. Inside one transaction the order never changes.',
  'Two operations '+ch9a_t('conflict')+' when they are in <b>different transactions, use the same data, and at least one writes</b>. Only then can swapping them change the result. Two reads never conflict.'),
 b:ch9a_f('conflict'),after:'ch9a_conflict'},

{id:'equivalent',s:3,t:'Schedules',h:'Look only at the pairs that conflict',
 idea:ch9a_p(
  'Two schedules of the same operations are '+ch9a_t('equivalent','equivalent schedules')+' when <b>every conflicting pair is in the same order</b> in both, and then they always give the same result. Otherwise they are '+ch9a_t('conflicting schedules')+', which can still give equal numbers by chance.'),
 b:ch9a_f('equivalent'),after:'ch9a_equivalent'},

{id:'serializable',s:3,t:'Schedules',h:'As good as one after the other',
 idea:ch9a_p(
  'In a '+ch9a_t('serial schedule')+' transactions run one after the other, which is safe but slow. A '+ch9a_t('serializable schedule')+' is mixed but <b>equivalent to some serial one</b>, so it is just as safe.',
  'To test one, look at the conflicts. If all of them put the same transaction first, it is serializable. If T1 and T2 both read X and then both write X, each must come before the other, so it is not.'),
 b:ch9a_f('serializable'),after:'ch9a_serializable'},

{id:'levels',s:4,t:'Levels and recovery',h:'How much isolation do you want to pay for?',
 idea:ch9a_p(
  'Isolation costs waiting, so each transaction chooses one of four '+ch9a_t('isolation levels','isolation level')+', and different levels can run together. Each looser level lets in one more problem:',
  '<b>SERIALIZABLE</b> allows none. <b>REPEATABLE READ</b> allows phantoms. <b>READ COMMITTED</b> also allows nonrepeatable reads. <b>READ UNCOMMITTED</b> also allows dirty reads.'),
 b:ch9a_f('levels'),after:'ch9a_levels'},

{id:'recoverable',s:4,t:'Levels and recovery',h:'What if the other transaction rolls back?',
 idea:ch9a_p(
  'T2 reads an X that T1 has written but not committed. What a rollback of T1 would do gives the schedule its name:',
  ch9a_t('Cascading','cascading schedule')+': T2 is still running, so it <b>must roll back too</b>.',
  ch9a_t('Nonrecoverable','nonrecoverable schedule')+': T2 <b>has already committed</b>, so its wrong result stays.',
  ch9a_t('Strict','strict schedule')+': this cannot happen, because T2 may not touch X until T1 has ended. Most databases permit only strict schedules.'),
 b:ch9a_f('recoverable'),after:'ch9a_recoverable'},

{id:'two-questions',s:4,t:'Levels and recovery',h:'Serializable and strict are different promises',
 idea:ch9a_p(
  '<b>Serializable</b> asks whether the result is as if they ran alone. <b>Strict</b> asks what a rollback would do. One can hold without the other.',
  'T1 writes X, T2 reads X, then T1 and T2 commit: serializable, but not strict, because T2 read uncommitted data.',
  'T1 reads X, T2 writes X and commits, T1 reads X again: strict, but not serializable, because T1 saw two values.'),
 b:ch9a_f('twoq'),after:'ch9a_twoq'},

{id:'locks',s:5,t:'Locks',h:'Ask before you touch the data',
 idea:ch9a_p(
  'A '+ch9a_t('shared lock')+' allows reading, and many transactions can hold one on the same row. An '+ch9a_t('exclusive lock')+' allows writing too and <b>tolerates no other '+ch9a_t('lock')+' beside it</b>, not even a shared one. The '+ch9a_t('lock manager')+' grants and releases them.',
  'The '+ch9a_t('lock scope')+' is how much one lock covers: a row, a block, a table or part of an index. A larger scope means fewer locks but more waiting.'),
 b:ch9a_f('locks'),after:'ch9a_locks'},

{id:'two-phase',s:5,t:'Locks',h:'Why locks alone are not enough',
 idea:ch9a_p(
  'If a transaction releases a lock and then takes a new one, others can slip in between. '+ch9a_t('Two-phase locking','two-phase locking')+' forbids this: first an <b>expand phase</b> that only takes locks, then a <b>contract phase</b> that only releases them. All three kinds give serializable schedules.',
  '<b>Basic</b> may release any lock before the commit, so cascading rollbacks are possible.',
  ch9a_t('Strict','strict two-phase locking')+' keeps the <b>exclusive</b> locks until the commit or rollback and may release shared ones earlier. Most databases use it.',
  ch9a_t('Rigorous','Rigorous two-phase locking')+' keeps <b>all</b> locks to the end, so it has in effect one phase and the longest waits. Strict and rigorous both prevent cascading rollbacks.'),
 b:ch9a_f('phases')+ch9a_f('strict'),after:'ch9a_phases'},
{id:'deadlock',s:6,t:'Deadlock and snapshots',h:'Each waits for the other, forever',
 idea:ch9a_p(
  'T1 holds X and wants Y, while T2 holds Y and wants X, so both wait forever. A '+ch9a_t('deadlock')+' is always <b>a cycle of waiting</b>, and rolling back one transaction in the cycle breaks it.',
  'It can happen on a single row, when two transactions hold shared locks and both ask for the exclusive one. Even SERIALIZABLE transactions can deadlock.'),
 b:ch9a_f('deadlock'),after:'ch9a_deadlock'},

{id:'deadlock-cures',s:6,t:'Deadlock and snapshots',h:'Prevent the cycle or repair it',
 idea:ch9a_p(
  'Two techniques <b>prevent</b> it. <b>Aggressive locking</b> takes all locks at the start, so nobody holds one while waiting. <b>Data ordering</b> makes everybody lock in the same order.',
  'Two <b>repair</b> it. <b>Timeout</b> rolls back whoever has waited too long, even if it was only slow. <b>Cycle detection</b> finds a real cycle and rolls back the cheapest transaction in it, so it delays the fewest.'),
 b:ch9a_f('cures'),after:'ch9a_cures'},

{id:'snapshot',s:6,t:'Deadlock and snapshots',h:'Work on a private copy instead of waiting',
 idea:ch9a_p(
  ch9a_t('Snapshot isolation','snapshot isolation')+' uses no locks. Each transaction works on a private copy, and before the commit the database checks whether another one running at the same time has <b>written the same data</b>. If so, the transaction starts again, otherwise its updates are saved.',
  'This is an '+ch9a_t('optimistic technique')+': nobody waits, but finished work may be lost. It suits many reads and few updates.'),
 b:ch9a_f('snapshot'),after:'ch9a_snapshot'},

{id:'swap',s:6,t:'Deadlock and snapshots',h:'What snapshot isolation does not see',
 idea:ch9a_p(
  'Snapshot isolation checks only the writes. T1 copies X into Y while T2 copies Y into X. They write <b>different data</b>, so both commit and the values change places, which no serial order gives.',
  'So snapshot isolation <b>can commit a schedule that is not serializable</b>. Two-phase locking would end in a deadlock and one rollback instead, and '+ch9a_t('serializable snapshot isolation')+', as in Postgres, closes the gap.'),
 b:ch9a_f('swap'),after:'ch9a_swap'},

{id:'finish',s:6,t:'Finish',finish:true}
);
