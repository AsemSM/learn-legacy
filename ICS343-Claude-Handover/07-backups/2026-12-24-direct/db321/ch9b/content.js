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
 nostop:true,
 idea:ch9b_p(
  'Data is changed in memory and reaches the disk at any time, <b>not at the commit</b>. So after a crash the disk may hold '+ch9b_l('a value that was rolled back','v:Y')+' and lack '+ch9b_l('a committed one','v:X')+'. Recovery repairs both.'),
 b:ch9b_f('memdisk'),after:'ch9b_memdisk'},

{id:'failures',s:1,t:'Three kinds of failure',h:'What was lost?',
 nostop:true,
 idea:ch9b_p(
  ch9b_t('Transaction failure','transaction failure')+': <b>nothing</b>. One transaction rolls back, for example after a deadlock or a full disk.<br>'+ch9b_t('System failure','system failure')+': <b>main memory</b>, because the database, the application or the operating system crashed.<br>'+ch9b_t('Storage media failure','storage media failure')+': <b>the database</b> is damaged or cannot be reached, even if only the network is broken.'),
 b:ch9b_f('failures'),after:'ch9b_failures'},
{id:'log',s:2,t:'The recovery log',h:'The log: four kinds of record',
 nostop:true,
 idea:ch9b_p(
  'The '+ch9b_t('recovery log')+' lies on a different medium.',
  ch9b_l(ch9b_t('Update','update record'),'rec:3')+': original <b>and</b> new value, also for inserts and deletes.<br>'+ch9b_l(ch9b_t('Compensation','compensation record'),'rec:5')+' (undo): <b>only the original</b> value, written when a change is reversed.<br>'+ch9b_t('Transaction','transaction record')+': start, commit, rollback.<br>'+ch9b_t('Checkpoint','checkpoint record')+': the list of <b>active transactions</b>.',
  'A rollback reads the log <b>backwards</b> and writes the rollback record <b>last</b>. At a '+ch9b_t('checkpoint')+' the database pauses and saves all memory to the disk.'),
 b:ch9b_f('log'),after:'ch9b_log'},

{id:'redo',s:3,t:'Redo and undo',h:'After a crash: redo, then undo',
 nostop:true,
 idea:ch9b_p(
  ch9b_t('Redo','redo phase')+' reads <b>forward from the last checkpoint</b> and repeats every update and compensation record. It keeps the list of active transactions: a start adds one, <b>a commit or a rollback removes one</b>.',
  ch9b_t('Undo','undo phase')+' reads <b>backwards from the end</b> and reverses those still on the list, here '+ch9b_l('T1','t:T1')+'. It writes compensation records, and it goes <b>past the checkpoint</b> to the start of the last one on the list.'),
 b:ch9b_f('undo'),after:'ch9b_undo'},
{id:'backups',s:4,t:'Backups',h:'If the disk is destroyed',
 nostop:true,
 idea:ch9b_p(
  ch9b_t('Cold backup','cold backup')+': a copy made from time to time. Restore it, then process the log from the latest checkpoint. <b>Minutes or hours.</b>',
  ch9b_t('Hot backup','hot backup')+': a second running database that receives the <b>log records</b> all the time. <b>Seconds.</b>',
  ch9b_t('Availability','availability')+' is the percentage of time the system works for its users.'),
 b:ch9b_f('backup'),after:'ch9b_backup'},

{id:'set-level',s:5,t:'Transactions in SQL',h:'Transactions in SQL',
 nostop:true,
 idea:ch9b_p(
  '<b>SET SESSION TRANSACTION ISOLATION LEVEL</b> counts for this '+ch9b_t('session')+' (connection). With <b>GLOBAL</b> it counts only for sessions that begin later. With <b>neither word</b>, only for the next transaction.',
  ch9b_t('Autocommit','autocommit')+' <b>ON</b> (normal): each statement outside START TRANSACTION and COMMIT is committed at once. <b>OFF</b>: a transaction is always open until COMMIT or ROLLBACK.',
  '<b>AND CHAIN</b> starts the next transaction at once with the same level. <b>RELEASE</b> ends the session. <b>CREATE and DROP commit immediately</b>, with everything open before them.'),
 b:ch9b_f('settings'),after:'ch9b_settings'},

{id:'savepoint',s:6,t:'Savepoints and checkpoints',h:'Savepoint or checkpoint?',
 nostop:true,
 idea:ch9b_p(
  'A '+ch9b_t('savepoint')+' is a mark <b>inside one transaction</b>. <b>ROLLBACK TO</b> it undoes what came after, removes later savepoints, and the transaction goes on. <b>RELEASE SAVEPOINT</b> removes one mark and no data.',
  'A checkpoint concerns the <b>whole database</b>. It saves the log and all '+ch9b_t('dirty blocks','dirty block')+', changed in memory but not on the disk yet. A '+ch9b_t('fuzzy checkpoint')+' does not stop the work.',
  'MySQL makes fuzzy checkpoints by itself. <b>FLUSH LOGS</b> saves the log, <b>FLUSH TABLES</b> the dirty blocks, and neither writes a checkpoint record.'),
 b:ch9b_f('savepoint'),after:'ch9b_savepoint'},

{id:'finish',s:6,t:'Finish',finish:true}
);
