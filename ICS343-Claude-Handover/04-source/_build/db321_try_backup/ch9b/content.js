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
  'A database works in main memory, because it is fast, and copies its blocks to the disk later. After a power failure the memory is empty and the disk shows a mixture. Some changes of a <b>committed</b> transaction never reached it and must be done again, since a commit was promised to last. Some changes of an <b>unfinished</b> transaction did reach it and must be undone, since half a transaction must not remain.',
  'The disk alone does not say which is which, so the database keeps a diary somewhere safe.'),
 b:ch9b_f('start'),after:'ch9b_start'},

{id:'failures',s:1,t:'Three kinds of failure',h:'What exactly was lost?',
 idea:ch9b_p(
  'To tell the three kinds of failure apart, do not ask what caused the trouble. Ask <b>what was lost</b>.',
  'In a '+ch9b_t('transaction failure')+' nothing is lost. One transaction is rolled back, because of a program error, a deadlock, or a device or full disk that stops it, and the database keeps running.',
  'In a '+ch9b_t('system failure')+' the <b>main memory</b> is lost, with everything not yet on the disk, but the disk normally survives. The application, the database or the operating system has crashed, or an attack has damaged the contents of memory.',
  'In a '+ch9b_t('storage media failure')+' the <b>database</b> itself is damaged or cannot be reached. So a broken network between application and database server belongs here, although the disk is healthy. But if the storage system switches to a second copy by itself, as many do, the database notices nothing and there is no failure.'),
 b:ch9b_f('failures'),after:'ch9b_failures',
 key:'Lost is nothing, the memory, or the database.'},

{id:'memory-disk',s:1,t:'Three kinds of failure',h:'Two mistakes on one disk',
 idea:ch9b_p(
  'Transaction T2 writes Y in main memory. The database may save memory to the disk at any time, without waiting for a commit, and it does so now. Then T2 rolls back, but the old Y returns <b>only in memory</b>. T1 writes X, also in memory, and commits. Then the system fails.',
  'On the disk '+ch9b_l('Y has the new value','v:Y')+', which was rolled back, and '+ch9b_l('X has the old value','v:X')+', although T1 has committed. So recovery must <b>bring in</b> what committed transactions wrote and the disk never received, and <b>take out</b> what the disk received from transactions that did not commit.'),
 b:ch9b_f('memdisk'),after:'ch9b_memdisk',
 key:'Committed does not mean on the disk, and on the disk does not mean committed.'},

{id:'q-failure',s:1,t:'Check · Three kinds of failure',h:'Which failure is it?',
 src:'Written for this deck',
 q:'The operating system of the database server crashes and is restarted a minute later. The disks are undamaged. Three transactions were running. Which failure is this?',
 o:['Transaction failure, because three transactions could not finish.','System failure, because main memory was lost.','Storage media failure, because the database could not be reached for a minute.','No failure, because the disks are undamaged.'],a:1,
 hint:'What is missing after the restart?',
 why:'The crash emptied main memory, and with it all changes that were not on the disk yet. That is the sign of a system failure.',
 whyNot:{0:'The three transactions must be rolled back, but that is a consequence. Committed changes in memory were lost too.',2:'The short break is only the restart. The stored database is healthy and its connection too.',3:'Changes that existed only in memory are gone.'}},

{id:'log',s:2,t:'The recovery log',h:'A diary of every change',
 idea:ch9b_p(
  'To repair the disk after a failure, the database must know who changed what, and who committed. It writes this, in order, into the '+ch9b_t('recovery log')+', which lies on a different storage medium, so that one accident does not destroy both. When a transaction commits, its log records are already there, even if its data blocks are not yet on the disk.',
  'An '+ch9b_l(ch9b_t('update record'),'rec:3')+' holds the transaction, the data, the <b>original value and the new value</b>, so a change can be repeated with the new one or reversed with the original one. Inserts and deletes are written as update records too.',
  'When a rollback puts an old value back, the log gets a '+ch9b_l(ch9b_t('compensation record'),'rec:5')+', also called an undo record. It holds only <b>one</b> value, the original one that was restored.',
  ch9b_t('Transaction records','transaction record')+' say start, commit or rollback. So an undo record reverses one change, while a rollback record says that the whole transaction has been reversed. The fourth kind, the checkpoint record, has its own slide.'),
 b:ch9b_f('log'),after:'ch9b_log',
 key:'Update record: two values. Undo record: one value.'},

{id:'rollback',s:2,t:'The recovery log',h:'A rollback reads the diary backwards',
 idea:ch9b_p(
  'To roll back T1, the recovery system reads the log <b>backwards</b> from the end. For each update record of T1 it puts the original value back and writes a compensation record (undo record) at the end of the log. When it reaches “start T1”, everything is undone, so “rollback T1” is written <b>last</b>.',
  'Why backwards? Suppose T1 changed X from 1 to 2 and later from 2 to 5. Backwards, X goes to 2 and then to 1, which is right. Forwards, X would end at 2, a value that T1 itself had written.'),
 b:ch9b_f('rollback'),after:'ch9b_rollback',
 key:'Whatever T1 wrote last is undone first: here Y, then X.'},

{id:'checkpoint',s:2,t:'The recovery log',h:'A point from which the past no longer matters',
 idea:ch9b_p(
  'After a crash the database cannot read years of log, so it needs a moment when the disk was up to date. Such a moment is a '+ch9b_t('checkpoint')+'. The database stops processing for a short time and writes all unsaved data and log records from main memory to the disk. Then the log gets a '+ch9b_l(ch9b_t('checkpoint record'),'rec:4')+', and <b>recovery begins to read at the last checkpoint</b>.',
  'The record also lists the <b>active</b> transactions, those that have started and not yet ended. Their changes were saved too, and if one of them never commits, its changes must be removed from the disk.'),
 b:ch9b_f('checkpoint'),after:'ch9b_checkpoint',
 key:'A checkpoint is not a commit. It says that the data is on the disk, not that it is final.'},

{id:'q-log',s:2,t:'Check · The recovery log',h:'Which line is missing?',
 qfig:ch9b_f('qlog'),qafter:'ch9b_qlog',src:'Written for this deck',
 q:'T1 changes A from 10 to 20 and B from 5 to 6, and is then rolled back. The last three lines of the log are missing in the figure. What are they, in order?',
 o:['undo T1, A, 10; undo T1, B, 5; rollback T1','rollback T1; undo T1, B, 5; undo T1, A, 10','undo T1, B, 5; undo T1, A, 10; rollback T1','undo T1, B, 6; undo T1, A, 20; rollback T1'],a:2,
 hint:'In which direction is the log read? Which value does an undo record hold? What is written when all is done?',
 why:'Reading backwards, the update of B is found first. Each undo record holds the restored original value, and “rollback T1” closes the work.',
 whyNot:{0:'This is the order of reading forwards.',1:'“rollback T1” is written only when everything is undone.',3:'6 and 20 are the new values. A rollback restores the original ones.'}},

{id:'redo',s:3,t:'Redo and undo',h:'First repeat everything',
 idea:ch9b_p(
  'After a system failure, recovery repairs the disk in two phases. The first, '+ch9b_t('redo','redo phase')+', reads the log <b>forward from the last checkpoint</b> and repeats what it finds. An update record sets the new value again, and a compensation record the original value.',
  'Meanwhile it keeps a list of active transactions. The list begins with those in the checkpoint record, and a start record adds one. <b>A commit and a rollback record both remove one</b>, because both mean that the transaction is finished. Whoever is left at the end of the log never finished, in the figure '+ch9b_l('T1','t:T1')+'.',
  'Redo repeats even transactions that were rolled back, and their compensation records then reverse them again. This wastes work, but one rule for all records is simpler.'),
 b:ch9b_f('redo'),after:'ch9b_redo',
 key:'Redo repeats everything and finds out who never finished.'},

{id:'undo',s:3,t:'Redo and undo',h:'Then remove what was never finished',
 idea:ch9b_p(
  'After redo, some transactions are left on the list of active ones, neither committed nor rolled back. The second phase, '+ch9b_t('undo','undo phase')+', reads the log <b>backwards from the end</b>, restores their original values, and writes compensation records. When it meets the start record of one of them, it writes a rollback record and takes it off the list.',
  'Undo does <b>not stop at the checkpoint</b>. A transaction may have started long before it, and that very checkpoint saved its early changes to the disk. So undo goes on until the list is empty, at the start record of the last transaction on it.'),
 b:ch9b_f('undo'),after:'ch9b_undo',
 key:'Redo asks what has happened. Undo asks what should not have happened.'},

{id:'read-log',s:3,t:'Redo and undo',h:'Read a log like the recovery system',
 idea:ch9b_p(
  'In this log the checkpoint names T1 and T2 as active, so the list begins with them. T1 commits and leaves the list, T3 starts and joins it, and T2 is rolled back and leaves. At the crash <b>only T3 is left</b>.',
  'Redo makes all changes after the checkpoint again, also those of T2 and T3. Undo reverses only those of T3. T2 needs nothing in the undo phase, because its own rollback had written compensation records and redo has repeated them.',
  'A transaction that committed <i>before</i> the checkpoint does not appear at all, since everything it wrote is on the disk.'),
 b:ch9b_f('readlog'),after:'ch9b_readlog',
 key:'Those left on the list at the end are undone.'},

{id:'q-undo',s:3,t:'Check · Redo and undo',h:'Who is undone?',
 qfig:ch9b_f('qundo'),qafter:'ch9b_qundo',src:'Written for this deck',
 q:'The system fails after the last line of this log. Which transactions are rolled back in the undo phase?',
 o:['T1 only','T3 only','T1 and T3','T1, T2 and T3'],a:2,
 hint:'Begin the list with the names in the checkpoint record and change it at every start, commit and rollback.',
 why:'The checkpoint gives T1 and T2. T3 starts, T2 commits. T1 and T3 are left without an end, so both are undone.',
 whyNot:{0:'T3 started after the checkpoint and has no commit either.',1:'T1 was active at the checkpoint and never ended.',3:'T2 has committed, so its changes must stay.'}},

{id:'backups',s:4,t:'Backups',h:'When the disk itself is gone',
 idea:ch9b_p(
  'If the disk itself is destroyed, the log on its other medium could in principle rebuild everything, but reading years of log takes too long. How long a system may stop depends on the '+ch9b_t('availability')+' that is needed, the <b>percentage of time</b> in which the system works from the point of view of its users. A stock exchange needs nearly 100 percent.',
  'A '+ch9b_t('cold backup')+' copies the whole database to another medium from time to time, at a checkpoint and while processing is paused. After a failure the copy is brought back, and the log is processed from the latest checkpoint. This takes minutes or hours, so it suits only systems that may stop for that long.',
  'A '+ch9b_t('hot backup')+' keeps a <b>second database running</b>. The first sends it log records all the time, not a copy of the database and not only at the commit, and the second applies them a moment later. If the first fails, the second handles the last records and takes over in seconds.'),
 b:ch9b_f('backup'),after:'ch9b_backup',
 key:'Cold: a stored copy. Hot: a running second database.'},

{id:'q-backup',s:4,t:'Check · Backups',h:'Last night’s copy',
 src:'Written for this deck',
 q:'A company makes a cold backup every night at 2:00. At 15:00 the disk of the database is destroyed. The recovery log is on another disk and is intact. What happens to the transactions committed between 2:00 and 15:00?',
 o:['They are lost, because they are not in the copy.','They are restored from the log after the copy has been brought back.','They are not affected, because committed data is always on the disk.','They are taken from the second database.'],a:1,
 hint:'The copy is the first step of recovery. What is the second?',
 why:'After the copy, the recovery system processes the log from the latest checkpoint on. All later commits are in the log, so they are done again.',
 whyNot:{0:'The copy lacks them, but the log has them.',2:'The disk that held them has been destroyed.',3:'A running second database belongs to a hot backup.'}},

{id:'set-level',s:5,t:'Transactions in SQL',h:'For whom does the isolation level count?',
 idea:ch9b_p(
  'In MySQL this statement chooses one of the four isolation levels:',
  '<pre class="code" data-lang="sql">SET SESSION TRANSACTION\nISOLATION LEVEL SERIALIZABLE;</pre>',
  'The word SESSION decides <b>how long</b> the level counts. A '+ch9b_t('session')+' lasts from the moment a user or program connects to the server until it disconnects, and with <b>SESSION</b> the level counts for all its following transactions.',
  'With <b>GLOBAL</b> instead, it counts for all sessions that <b>begin later</b>, and only an administrator may do it. Sessions already open do not change, not even the one in which the statement was written.',
  'With <b>no word at all</b> it counts for the next transaction only, and then the level of the session returns, as transactions 3, 4 and 5 in the figure show. Many expect the short form to be the general one, but it is not.'),
 b:ch9b_f('settings'),after:'ch9b_settings',
 key:'No word: one transaction. SESSION: this session. GLOBAL: later sessions.'},

{id:'boundaries',s:5,t:'Transactions in SQL',h:'Where does a transaction begin?',
 idea:ch9b_p(
  'START TRANSACTION begins a transaction, and COMMIT or ROLLBACK ends it. BEGIN means the same as START TRANSACTION, but it is not recommended, because it looks like the BEGIN and END of a program block.',
  'Whether an UPDATE that stands alone is committed depends on a system variable, '+ch9b_t('autocommit')+'. It is <b>ON</b> unless somebody changes it, and then every single statement is a transaction of its own and is committed at once.',
  'With autocommit <b>OFF</b> nothing is committed by itself. A transaction begins when the session starts, and a new one after each COMMIT and ROLLBACK. The end of the session ends the open one too. If that one holds a single statement, the statement is both its start and its end.',
  'START TRANSACTION works even when autocommit is ON: the statements after it belong together until COMMIT or ROLLBACK. If a transaction is still open, START TRANSACTION ends it and begins the next.'),
 b:ch9b_f('bounds'),after:'ch9b_bounds',
 key:'Switch autocommit in the figure and see which brackets change.'},

{id:'chain',s:5,t:'Transactions in SQL',h:'Two extra words, and statements that commit by themselves',
 idea:ch9b_p(
  'COMMIT and ROLLBACK can carry two additions. <b>AND CHAIN</b> starts a new transaction immediately, with the same isolation level, as if START TRANSACTION followed, even when autocommit is ON. So the two UPDATE statements after it in the figure form one transaction. <b>RELEASE</b> ends the session and disconnects from the server.',
  'Some statements <b>commit immediately</b>, as if a COMMIT stood before and after them. These are the ones that change the structure, such as CREATE TABLE and DROP INDEX, and administrative ones such as ANALYZE TABLE. If you create a table in the middle of a transaction, the work before it is committed, and a later ROLLBACK cannot reverse it.'),
 b:ch9b_f('chain'),after:'ch9b_chain',
 key:'CREATE and DROP commit whatever is open.'},

{id:'q-sql',s:5,t:'Check · Transactions in SQL',h:'What survives the rollback?',
 qfig:ch9b_f('qsql'),qafter:'ch9b_qsql',src:'Written for this deck',
 q:'autocommit is ON. Which changes remain in the database after these lines?',
 o:['A only','A and B','C only','None'],a:0,
 hint:'Which statement stands alone? Which belong to the transaction that is rolled back?',
 why:'Statement A stands alone and is committed at once. START TRANSACTION then holds B and C together, and ROLLBACK undoes both.',
 whyNot:{1:'B comes after START TRANSACTION, so autocommit no longer applies to it.',2:'C is the last statement before the ROLLBACK and is undone with B.',3:'A was committed before the transaction began, and a commit cannot be undone.'}},

{id:'savepoint',s:6,t:'Savepoints and checkpoints',h:'Go back a part of the way',
 idea:ch9b_p(
  'ROLLBACK throws away the whole transaction. A '+ch9b_t('savepoint')+' lets you return to a point in the middle.',
  'SAVEPOINT First marks the point and names it. <b>ROLLBACK TO First</b> restores the data as it was there and releases every savepoint that came after it, whether none, one or many, and the transaction <b>goes on</b>. RELEASE SAVEPOINT First deletes exactly one mark and changes no data, while RELEASE after COMMIT ends the session.',
  'In the figure Lisa is deleted before First, Sam and Jiho after it. So ROLLBACK TO First brings back Sam and Jiho but not Lisa, and three of the four rows remain.'),
 b:ch9b_f('savepoint'),after:'ch9b_savepoint',
 key:'A savepoint is not a small commit. Until COMMIT a plain ROLLBACK still undoes everything, and at the end of the transaction all savepoints disappear.'},

{id:'flush',s:6,t:'Savepoints and checkpoints',h:'A checkpoint in SQL, and what MySQL does instead',
 idea:ch9b_p(
  'You set a savepoint <b>inside one transaction</b>, to go back to it. A checkpoint concerns <b>the whole database</b> and prepares it for a crash. It writes a checkpoint record and saves all unsaved log records and all '+ch9b_t('dirty blocks','dirty block')+'. A dirty block is not damaged, it was only changed in memory and is not on the disk yet.',
  'During this time the database normally stops. A '+ch9b_t('fuzzy checkpoint')+' lets it continue, which is better for availability but makes recovery harder if the crash comes in the middle, when only some blocks have been saved.',
  'Most databases do checkpoints by themselves. Many also let you ask for one, as SQL Server and PostgreSQL do with CHECKPOINT, but this is not in the SQL standard. MySQL makes fuzzy checkpoints automatically, and by hand it offers only two halves: <b>FLUSH LOGS</b> saves the log records, and <b>FLUSH TABLES</b> saves the dirty blocks.'),
 b:ch9b_f('flush'),after:'ch9b_flush',
 key:'Neither FLUSH LOGS nor FLUSH TABLES writes a checkpoint record.'},

{id:'lab',s:6,t:'Savepoints and checkpoints',h:'Victor disappears and comes back',
 idea:ch9b_p(
  'One transaction runs the same SELECT three times, for actors whose last name begins with R. It inserts Victor Roberts, and the first SELECT shows him although nothing is committed, because a transaction always sees its own changes. Another session with the level READ COMMITTED or stricter would not find him.',
  'Then a savepoint is set and Victor is deleted, so the second SELECT does not show him. After ROLLBACK TO the savepoint, the third shows him again, because only the deletion came after the savepoint.'),
 b:ch9b_f('lab'),after:'ch9b_lab',
 key:'Only COMMIT makes the insertion final. With ROLLBACK as the last line, Victor would be gone.'},

{id:'q-save',s:6,t:'Check · Savepoints and checkpoints',h:'How many rows?',
 qfig:ch9b_f('qsave'),qafter:'ch9b_qsave',src:'Written for this deck',
 q:'Item has 2 rows at the beginning. How many rows does it have after these lines?',
 o:['2','3','4','5'],a:1,
 hint:'Which inserts stand before savepoint P, and which after it? Does ROLLBACK TO end the transaction?',
 why:'Row 3 is inserted before the savepoint, row 4 after it. ROLLBACK TO P removes row 4 only, and COMMIT saves row 3.',
 whyNot:{0:'That would be the result of a plain ROLLBACK.',2:'Row 4 was inserted after the savepoint and was taken back.',3:'Only two rows were inserted.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
