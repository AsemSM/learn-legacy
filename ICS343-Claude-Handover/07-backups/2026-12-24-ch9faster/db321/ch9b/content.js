/* ICS 321 Chapter 9B. Slide ids are stable, never rename them. Figures: systems/db-tx, set up in widgets.js. */
var LESSON={name:'Recovery and transactions in SQL',
  sections:['Start','Three kinds of failure','The recovery log','Redo and undo','Backups','Transactions in SQL','Savepoints and checkpoints'],
  keyPoints:[
   'Transaction failure: one transaction rolls back. System failure: main memory is lost. Storage media failure: the database itself is lost or unreachable.',
   'The log holds update, compensation (undo), transaction and checkpoint records.',
   'After a system failure: redo forward from the last checkpoint, then undo backwards for the transactions still active.',
   'Cold backup: copy from time to time, long recovery. Hot backup: a second database that follows the log, seconds.',
   'SET TRANSACTION alone counts for the next transaction, SESSION for this session, GLOBAL for sessions that begin later.',
   'A savepoint is a point inside one transaction. A checkpoint saves all of main memory for the recovery system.'],
  reading:'Chapter 9 of the course zyBook, sections 9.4 to 9.6'};
function ch9b_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch9b_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch9b_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch9b_f(id){return '<div class="ch9b-fig" id="ch9b-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Chapter 9B',h:'The power is back. What is true now?',hero:true,
 idea:ch9b_p(
  'The database works in main memory and saves blocks to the disk at any time, <b>without waiting for a commit</b>. So after a power failure the disk can hold '+ch9b_l('a value that was rolled back','v:Y')+' and lack '+ch9b_l('a value that was committed','v:X')+'.',
  'Recovery must bring in what was committed and take out what was not.'),
 b:ch9b_f('memdisk'),after:'ch9b_memdisk'},

{id:'failures',s:1,t:'Three kinds of failure',h:'What exactly was lost?',
 idea:ch9b_p(
  'Ask what was lost, not what caused it.',
  ch9b_t('Transaction failure','transaction failure')+': <b>nothing</b> is lost. One transaction rolls back, for example after a deadlock, a program error or a full disk.',
  ch9b_t('System failure','system failure')+': <b>main memory</b> is lost, because the application, the database or the operating system crashed, or an attack damaged memory.',
  ch9b_t('Storage media failure','storage media failure')+': the <b>database</b> is damaged or cannot be reached, so a broken network to the server counts too. If a second copy takes over by itself, there is no failure.'),
 b:ch9b_f('failures'),after:'ch9b_failures'},
{id:'log',s:2,t:'The recovery log',h:'A diary of every change',
 idea:ch9b_p(
  'The '+ch9b_t('recovery log')+' lists every change in order, on a different storage medium. The records of a transaction are there by the time it commits, so a commit can always be repeated. The log has four kinds of record:',
  ch9b_l(ch9b_t('Update','update record'),'rec:3')+': the original <b>and</b> the new value. Inserts and deletes are update records too.',
  ch9b_l(ch9b_t('Compensation','compensation record'),'rec:5')+', also called undo: written when a change is reversed, with <b>only the original</b> value.',
  ch9b_t('Transaction','transaction record')+': start, commit or rollback. '+ch9b_t('Checkpoint','checkpoint record')+': the data is saved, explained two slides on.'),
 b:ch9b_f('log'),after:'ch9b_log'},

{id:'rollback',s:2,t:'The recovery log',h:'A rollback reads the diary backwards',
 idea:ch9b_p(
  'To roll back T1, the log is read <b>backwards</b>. Each update of T1 gets its original value back and a compensation record at the end of the log. At “start T1” everything is undone, and “rollback T1” is written <b>last</b>.'),
 b:ch9b_f('rollback'),after:'ch9b_rollback'},

{id:'checkpoint',s:2,t:'The recovery log',h:'A point from which the past no longer matters',
 idea:ch9b_p(
  'At a '+ch9b_t('checkpoint')+' the database pauses, saves all unsaved data and log records to the disk, and writes a '+ch9b_l('checkpoint record','rec:4')+' with the list of <b>active transactions</b>. After a crash, <b>recovery starts reading at the last checkpoint</b>.',
  'It is not a commit: changes of unfinished transactions were saved too and may have to be removed.'),
 b:ch9b_f('checkpoint'),after:'ch9b_checkpoint'},

{id:'redo',s:3,t:'Redo and undo',h:'First repeat everything, then remove what never finished',
 idea:ch9b_p(
  'After a system failure, '+ch9b_t('redo','redo phase')+' comes first. It reads <b>forward from the last checkpoint</b> and repeats every update and compensation record, even of transactions that were rolled back. It also keeps the list of active transactions: a start adds one, and <b>a commit or a rollback removes one</b>.',
  'Then '+ch9b_t('undo','undo phase')+' reads <b>backwards from the end</b>, reverses the transactions still on the list, here '+ch9b_l('T1','t:T1')+', and writes compensation records and a rollback record for each. It does <b>not stop at the checkpoint</b>, but at the start of the last transaction on the list.'),
 b:ch9b_f('undo'),after:'ch9b_undo'},
{id:'read-log',s:3,t:'Redo and undo',h:'Read a log like the recovery system',
 idea:ch9b_p(
  'The checkpoint lists T1 and T2. T1 commits and leaves, T3 starts and joins, T2 is rolled back and leaves. <b>Only T3 is left, so only T3 is undone.</b> Redo repeats all changes after the checkpoint, also those of T2 and T3.'),
 b:ch9b_f('readlog'),after:'ch9b_readlog'},

{id:'backups',s:4,t:'Backups',h:'When the disk itself is gone',
 idea:ch9b_p(
  ch9b_t('Availability','availability')+' is the <b>percentage of time</b> the system works for its users. If the disk is destroyed, a backup decides how long it stops.',
  'A '+ch9b_t('cold backup')+' is a copy made from time to time. The copy is brought back and the log is processed from the latest checkpoint, which takes <b>minutes or hours</b>.',
  'A '+ch9b_t('hot backup')+' is a second running database that receives <b>log records</b> all the time and takes over in <b>seconds</b>.'),
 b:ch9b_f('backup'),after:'ch9b_backup'},

{id:'set-level',s:5,t:'Transactions in SQL',h:'For whom does the isolation level count?',
 idea:ch9b_p(
  '<pre class="code" data-lang="sql">SET SESSION TRANSACTION\nISOLATION LEVEL SERIALIZABLE;</pre>',
  'The word after SET decides for whom the level counts. <b>SESSION</b>: all following transactions of this '+ch9b_t('session')+', meaning this connection. <b>GLOBAL</b>: only sessions that <b>begin later</b>, not even this one, and only an administrator may use it. <b>No word</b>: the next transaction only.'),
 b:ch9b_f('settings'),after:'ch9b_settings'},

{id:'boundaries',s:5,t:'Transactions in SQL',h:'Where does a transaction begin?',
 idea:ch9b_p(
  'START TRANSACTION, or BEGIN, begins a transaction, and COMMIT or ROLLBACK ends it. If one is still open, START TRANSACTION ends that one first.',
  'With '+ch9b_t('autocommit')+' <b>ON</b>, the normal setting, every statement outside such a pair is committed at once. With it <b>OFF</b>, a transaction is always open: a new one begins with the session and after each COMMIT or ROLLBACK.'),
 b:ch9b_f('bounds'),after:'ch9b_bounds'},

{id:'chain',s:5,t:'Transactions in SQL',h:'Two extra words, and statements that commit by themselves',
 idea:ch9b_p(
  'COMMIT <b>AND CHAIN</b> starts the next transaction at once with the same isolation level. COMMIT <b>RELEASE</b> ends the session. Both words work after ROLLBACK too.',
  'Statements that change the structure, such as <b>CREATE TABLE and DROP INDEX</b>, and administrative ones such as ANALYZE TABLE <b>commit immediately</b>, together with the open work before them. A later ROLLBACK cannot reverse it.'),
 b:ch9b_f('chain'),after:'ch9b_chain'},

{id:'savepoint',s:6,t:'Savepoints and checkpoints',h:'Go back a part of the way',
 idea:ch9b_p(
  'A '+ch9b_t('savepoint')+' marks a point inside a transaction. <b>ROLLBACK TO First</b> undoes everything after the mark and removes the savepoints made later, and the transaction <b>goes on</b>. <b>RELEASE SAVEPOINT First</b> removes one mark and changes no data. A plain ROLLBACK still undoes everything.',
  'In the figure, Sam and Jiho come back, but Lisa was deleted before the mark and does not.',
  'A transaction sees its own changes before the commit. Another session with READ COMMITTED or stricter does not.'),
 b:ch9b_f('savepoint'),after:'ch9b_savepoint'},

{id:'flush',s:6,t:'Savepoints and checkpoints',h:'A checkpoint in SQL, and what MySQL does instead',
 idea:ch9b_p(
  'A checkpoint in SQL saves the log records and all '+ch9b_t('dirty blocks','dirty block')+', which are blocks <b>changed in memory but not yet on the disk</b>. Normally the database pauses. A '+ch9b_t('fuzzy checkpoint')+' lets it continue, but recovery is harder if a crash comes in the middle.',
  'MySQL makes fuzzy checkpoints by itself. By hand it has <b>FLUSH LOGS</b> for the log records and <b>FLUSH TABLES</b> for the dirty blocks, and neither writes a checkpoint record.'),
 b:ch9b_f('flush'),after:'ch9b_flush'},

{id:'finish',s:6,t:'Finish',finish:true}
);
