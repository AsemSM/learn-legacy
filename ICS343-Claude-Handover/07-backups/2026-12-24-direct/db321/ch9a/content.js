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
 nostop:true,
 idea:ch9a_p(
  'A '+ch9a_t('transaction')+' is one or more operations that are completed or rejected <b>as a whole</b>, like both steps of a money transfer.',
  ch9a_t('Commit','commit')+' saves the results. '+ch9a_t('Rollback','rollback')+' puts the old values back. <b>After a commit, no rollback is possible.</b>'),
 b:ch9a_f('start'),after:'ch9a_start'},

{id:'acid',s:1,t:'Transactions and ACID',h:'Four promises: ACID',
 nostop:true,
 idea:ch9a_p(
  '<b>Atomic:</b> all or nothing.<br><b>Consistent:</b> all rules hold at the commit.<br><b>Isolated:</b> as if it ran alone.<br><b>Durable:</b> once committed, never lost.',
  'The '+ch9a_t('concurrency system')+' is mainly responsible for isolated, the '+ch9a_t('recovery system')+' for atomic and durable. Both support consistent. Only durable gets nothing from the concurrency system.',
  'An '+ch9a_t('action')+' also touches things outside the database, such as an email, so it may break ACID.'),
 b:ch9a_f('acid'),after:'ch9a_acid'},

{id:'levels',s:2,t:'Three wrong reads',h:'Three wrong reads, four levels',
 nostop:true,
 idea:ch9a_p(
  ch9a_t('Dirty read','dirty read')+': reads data that is <b>not committed yet</b>.<br>'+ch9a_t('Nonrepeatable read','nonrepeatable read')+': reads the same data twice and <b>its value has changed</b>.<br>'+ch9a_t('Phantom read','phantom read')+': a <b>row enters or leaves</b> the set being read, by an insert, a delete or even an update.',
  'Each transaction picks its '+ch9a_t('isolation level')+'. <b>SERIALIZABLE</b> allows none of them, <b>REPEATABLE READ</b> allows phantoms, <b>READ COMMITTED</b> also nonrepeatable reads, and <b>READ UNCOMMITTED</b> also dirty reads.'),
 b:ch9a_f('levels'),after:'ch9a_levels'},

{id:'serializable',s:3,t:'Schedules',h:'Is a mixed order still safe?',
 nostop:true,
 idea:ch9a_p(
  'A '+ch9a_t('schedule')+' is the order of the operations. Two of them '+ch9a_t('conflict')+' if they are in <b>different transactions, use the same data, and at least one writes</b>.',
  ch9a_t('Equivalent schedules','equivalent schedules')+' have all conflicts in the same order, so they give the same result. Otherwise they are '+ch9a_t('conflicting schedules')+'.',
  ch9a_t('Serial','serial schedule')+': one transaction after the other. '+ch9a_t('Serializable','serializable schedule')+': mixed, but <b>equivalent to a serial one</b>. If one conflict puts T1 first and another puts T2 first, it is not serializable.'),
 b:ch9a_f('serializable'),after:'ch9a_serializable'},

{id:'recoverable',s:4,t:'Levels and recovery',h:'What if T1 rolls back after T2 read its data?',
 nostop:true,
 idea:ch9a_p(
  ch9a_t('Cascading','cascading schedule')+': T2 is still running, so it <b>rolls back too</b>.<br>'+ch9a_t('Nonrecoverable','nonrecoverable schedule')+': T2 <b>has already committed</b>, so the wrong result stays.<br>'+ch9a_t('Strict','strict schedule')+': T2 <b>could not touch</b> the data before T1 ended. Most databases permit only this.',
  'Serializable is about the result, strict is about rollback. A schedule can be one without the other.'),
 b:ch9a_f('recoverable'),after:'ch9a_recoverable'},

{id:'two-phase',s:5,t:'Locks',h:'Locks, and when to release them',
 nostop:true,
 idea:ch9a_p(
  'A '+ch9a_t('shared lock')+' is for reading, and many can stand together. An '+ch9a_t('exclusive lock')+' is for writing and <b>stands alone</b>. The '+ch9a_t('lock scope')+' is what a '+ch9a_t('lock')+' covers, such as a row, a block or a table: larger means fewer locks but more waiting. The '+ch9a_t('lock manager')+' grants and releases them.',
  ch9a_t('Two-phase locking','two-phase locking')+' first only takes locks (expand), then only releases them (contract). This makes schedules serializable.',
  '<b>Basic:</b> may release before the commit, so rollbacks can cascade.<br><b>'+ch9a_t('Strict','strict two-phase locking')+':</b> keeps <b>exclusive</b> locks to the end.<br><b>'+ch9a_t('Rigorous','Rigorous two-phase locking')+':</b> keeps <b>all</b> locks to the end, so it waits longest.'),
 b:ch9a_f('strict'),after:'ch9a_strict'},
{id:'deadlock-cures',s:6,t:'Deadlock and snapshots',h:'Deadlock: each waits for the other',
 nostop:true,
 idea:ch9a_p(
  'A '+ch9a_t('deadlock')+' is a <b>cycle of waiting</b>. Rolling back one transaction breaks it. It can happen even at SERIALIZABLE.',
  '<b>Prevent it:</b> aggressive locking takes all locks at the start, and data ordering makes everybody lock in the same order.',
  '<b>Repair it:</b> timeout rolls back whoever waits too long, even if it was only slow. Cycle detection acts only on a real cycle, so it delays the fewest.'),
 b:ch9a_f('cures'),after:'ch9a_cures'},

{id:'snapshot',s:6,t:'Deadlock and snapshots',h:'Snapshots: no locks, no waiting',
 nostop:true,
 idea:ch9a_p(
  'In '+ch9a_t('snapshot isolation')+' each transaction works on a private copy. Before the commit the database checks whether another one <b>wrote the same data</b>. If so, the transaction restarts. This is an '+ch9a_t('optimistic technique')+', good for many reads and few updates.',
  'It checks only writes. If T1 copies X to Y while T2 copies Y to X, both commit, and the result is <b>not serializable</b>. '+ch9a_t('Serializable snapshot isolation','serializable snapshot isolation')+' fixes this.'),
 b:ch9a_f('snapshot'),after:'ch9a_snapshot'},

{id:'finish',s:6,t:'Finish',finish:true}
);
