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
{id:'start',s:0,t:'ICS 321 · Chapter 9B',h:'Why recovery is needed',hero:true,
 nostop:true,
 idea:'<ul class="d-l"><li>Memory is saved to the disk at any time, <b>not at the commit</b>.</li>'+
  '<li>After a crash the disk may hold '+ch9b_l('a value that was rolled back','v:Y')+' and lack '+ch9b_l('a committed value','v:X')+'.</li></ul>',
 b:ch9b_f('memdisk'),after:'ch9b_memdisk'},

{id:'failures',s:1,t:'Three kinds of failure',h:'What was lost?',
 nostop:true,
 idea:'<table class="d-t"><tr><th>Failure</th><th>Lost</th><th>Example</th></tr>'+
  '<tr><td>'+ch9b_t('Transaction','transaction failure')+'</td><td><b>nothing</b></td><td>deadlock, program error, full disk</td></tr>'+
  '<tr><td>'+ch9b_t('System','system failure')+'</td><td><b>main memory</b></td><td>database or operating system crash</td></tr>'+
  '<tr><td>'+ch9b_t('Storage media','storage media failure')+'</td><td><b>the database</b>, or the way to it</td><td>broken disk, broken network</td></tr></table>',
 b:ch9b_f('failures'),after:'ch9b_failures'},
{id:'log',s:2,t:'The recovery log',h:'The recovery log',
 nostop:true,
 idea:'<table class="d-t"><tr><th>Record</th><th>Holds</th></tr>'+
  '<tr><td>'+ch9b_l(''+ch9b_t('Update','update record')+'','rec:3')+'</td><td>original <b>and</b> new value, inserts and deletes too</td></tr>'+
  '<tr><td>'+ch9b_l(''+ch9b_t('Compensation','compensation record')+'','rec:5')+' (undo)</td><td><b>only the original</b> value</td></tr>'+
  '<tr><td>'+ch9b_t('Transaction','transaction record')+'</td><td>start, commit or rollback</td></tr>'+
  '<tr><td>'+ch9b_t('Checkpoint','checkpoint record')+'</td><td>list of <b>active</b> transactions</td></tr></table><ul class="d-l"><li>A rollback reads the '+ch9b_t('log','recovery log')+' <b>backwards</b> and writes the rollback record <b>last</b>.</li>'+
  '<li>A '+ch9b_t('checkpoint')+' saves all memory to the disk.</li></ul>',
 b:ch9b_f('log'),after:'ch9b_log'},

{id:'redo',s:3,t:'Redo and undo',h:'After a crash: redo, then undo',
 nostop:true,
 idea:'<table class="d-t"><tr><th>1. '+ch9b_t('Redo','redo phase')+'</th><th>2. '+ch9b_t('Undo','undo phase')+'</th></tr>'+
  '<tr><td><b>forward</b> from the last checkpoint</td><td><b>backwards</b> from the end</td></tr>'+
  '<tr><td>repeats all updates and compensations</td><td>reverses those still on the list, here '+ch9b_l('T1','t:T1')+'</td></tr>'+
  '<tr><td>start adds to the active list, <b>commit or rollback removes</b></td><td><b>goes past the checkpoint</b> to the last one’s start record</td></tr></table>',
 b:ch9b_f('undo'),after:'ch9b_undo'},
{id:'backups',s:4,t:'Backups',h:'Backups',
 nostop:true,
 idea:'<table class="d-t"><tr><th>'+ch9b_t('Cold','cold backup')+'</th><th>'+ch9b_t('Hot','hot backup')+'</th></tr>'+
  '<tr><td>copy made from time to time</td><td>second running database</td></tr>'+
  '<tr><td>then the log from the latest checkpoint</td><td>receives <b>log records</b> all the time</td></tr>'+
  '<tr><td><b>minutes or hours</b></td><td><b>seconds</b></td></tr></table><ul class="d-l"><li>'+ch9b_t('Availability','availability')+' = percent of time the system responds.</li></ul>',
 b:ch9b_f('backup'),after:'ch9b_backup'},

{id:'set-level',s:5,t:'Transactions in SQL',h:'Transactions in SQL',
 nostop:true,
 idea:'<table class="d-t"><tr><th>SET ... LEVEL</th><th>Counts for</th></tr>'+
  '<tr><td>SESSION</td><td>this connection ('+ch9b_t('session')+')</td></tr>'+
  '<tr><td>GLOBAL</td><td>only sessions that <b>begin later</b></td></tr>'+
  '<tr><td>no word</td><td>the <b>next transaction</b> only</td></tr></table><table class="d-t"><tr><th>'+ch9b_t('autocommit')+'</th><th></th></tr>'+
  '<tr><td>ON</td><td>each single statement commits at once</td></tr>'+
  '<tr><td>OFF</td><td>always in a transaction until COMMIT or ROLLBACK</td></tr></table><ul class="d-l"><li><b>AND CHAIN</b>: next transaction, same level. <b>RELEASE</b>: ends the session.</li>'+
  '<li><b>CREATE and DROP commit immediately</b>, with everything open before them.</li></ul>',
 b:ch9b_f('settings'),after:'ch9b_settings'},

{id:'savepoint',s:6,t:'Savepoints and checkpoints',h:'Savepoint or checkpoint',
 nostop:true,
 idea:'<p>A '+ch9b_t('savepoint')+' is <b>inside one transaction</b>:</p><table class="d-t"><tr><td>ROLLBACK TO</td><td>undoes what came after, removes later savepoints, <b>continues</b></td></tr>'+
  '<tr><td>RELEASE SAVEPOINT</td><td>removes one mark, <b>no data</b> changes</td></tr>'+
  '<tr><td>ROLLBACK</td><td>undoes everything</td></tr></table><p>A checkpoint is for the <b>whole database</b>:</p><ul class="d-l"><li>Saves the log and the '+ch9b_t('dirty blocks','dirty block')+' (changed in memory, not on disk).</li>'+
  '<li>'+ch9b_t('Fuzzy','fuzzy checkpoint')+': the database keeps working.</li>'+
  '<li>FLUSH LOGS saves the log, FLUSH TABLES the dirty blocks. <b>Neither writes a checkpoint record.</b></li></ul>',
 b:ch9b_f('savepoint'),after:'ch9b_savepoint'},

{id:'finish',s:6,t:'Finish',finish:true}
);
