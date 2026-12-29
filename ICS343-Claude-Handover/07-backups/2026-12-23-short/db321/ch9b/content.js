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
  'A database works in main memory, because it is fast, and copies its blocks to the disk later. Now the power fails. The memory is empty, and the disk shows a mixture. Some changes of a <b>committed</b> transaction never reached it. Some changes of an <b>unfinished</b> transaction did.',
  'Both are wrong. The first must be done again, since a commit was promised to last. The second must be undone, since half a transaction must not remain. But the disk alone does not say which is which.',
  'The database can only repair this if it has kept a diary somewhere safe. This chapter is about that diary, and about the SQL statements with which you say where your own transactions begin and end.'),
 b:ch9b_f('start'),after:'ch9b_start'},

{id:'failures',s:1,t:'Three kinds of failure',h:'What exactly was lost?',
 idea:ch9b_p(
  'Many things can go wrong, but for the recovery system there are only three cases. To find the right one, do not ask what caused the trouble. Ask <b>what was lost</b>.',
  'In a '+ch9b_t('transaction failure')+' nothing is lost. One transaction has to be rolled back, and the database itself keeps running. The reason may be an error in the program, a deadlock, or a device or a full disk that stops this one transaction.',
  'In a '+ch9b_t('system failure')+' the <b>main memory</b> is lost. The application, the database or the operating system has crashed, and everything not yet written to the disk is gone. The disk normally survives.',
  'In a '+ch9b_t('storage media failure')+' the <b>database</b> itself is damaged or cannot be reached. This includes a case that surprises many: if the network between the application and the database server breaks, the database cannot be used, and this counts as a storage media failure although its disk is healthy. On the other hand, many storage systems keep a second copy and switch to it by themselves. Then the database notices nothing, and there is no failure.',
  'So if an attack on the server damages the contents of memory, that is a system failure too, because memory is what was lost.'),
 b:ch9b_f('failures'),after:'ch9b_failures',
 key:'Transaction failure: one rollback. System failure: memory lost. Storage media failure: database damaged or unreachable.'},

{id:'memory-disk',s:1,t:'Three kinds of failure',h:'Two mistakes on one disk',
 idea:ch9b_p(
  'Look at a system failure in detail. T2 writes Y in main memory. The database may save main memory to the disk at any time, without waiting for a commit. It does so now, and the new Y is stored although T2 has not committed. T2 rolls back, and the old Y returns, but <b>only in memory</b>.',
  'Next T1 writes X, also in memory, and commits. Then the system fails.',
  'What is on the disk? '+ch9b_l('Y has the new value','v:Y')+', which was rolled back and should not be there. '+ch9b_l('X has the old value','v:X')+', although T1 has committed. So recovery must do two opposite things. It has to <b>bring in</b> what committed transactions wrote and the disk never received. And it has to <b>take out</b> what the disk received from transactions that did not commit.',
  'A commit alone does not mean that the blocks are on the disk, and a value on the disk does not mean that it was committed. This is the reason for everything that follows.'),
 b:ch9b_f('memdisk'),after:'ch9b_memdisk',
 key:'Committed is not the same as on the disk. Recovery adds committed changes and removes the others.'},

{id:'q-failure',s:1,t:'Check · Three kinds of failure',h:'Which failure is it?',
 src:'Written for this deck',
 q:'The operating system of the database server crashes and is restarted a minute later. The disks are undamaged. Three transactions were running. Which failure is this?',
 o:['Transaction failure, because three transactions could not finish.','System failure, because main memory was lost.','Storage media failure, because the database could not be reached for a minute.','No failure, because the disks are undamaged.'],a:1,
 hint:'What is missing after the restart?',
 why:'The crash emptied main memory, and with it all changes that were not on the disk yet. That is the sign of a system failure.',
 whyNot:{0:'The three transactions must be rolled back, but that is a consequence. Committed changes in memory were lost too.',2:'The short break is only the restart. The stored database is healthy and its connection too.',3:'Changes that existed only in memory are gone.'}},

{id:'log',s:2,t:'The recovery log',h:'A diary of every change',
 idea:ch9b_p(
  'To repair the disk, the database must know who changed what, from which value to which value, and who committed. It writes all this, in order, into the '+ch9b_t('recovery log')+'. The log lies on a different storage medium, so that one accident does not destroy both. When a transaction commits, its log records are already there, even if its data blocks are not.',
  'Most lines tell of a change. An '+ch9b_l(ch9b_t('update record'),'rec:3')+' holds the transaction, the data, the <b>original value and the new value</b>. Inserts and deletes are written as update records too. Having both values is important: with the new one a change can be repeated, with the original one it can be reversed.',
  'A rollback also changes data, since it puts old values back. For this there is the '+ch9b_l(ch9b_t('compensation record'),'rec:5')+', also called an undo record. It holds only <b>one</b> value, the original one that was restored. An undo record reverses one change, while a rollback record says that the whole transaction has been reversed.',
  'The other lines mark moments. '+ch9b_t('Transaction records','transaction record')+' say start, commit or rollback. A checkpoint record is the fourth kind, and it has a slide of its own.'),
 b:ch9b_f('log'),after:'ch9b_log',
 key:'Update: original and new value. Compensation (undo): only the restored value. Transaction: start, commit, rollback.'},

{id:'rollback',s:2,t:'The recovery log',h:'A rollback reads the diary backwards',
 idea:ch9b_p(
  'The simplest use of the log is the rollback of one transaction, T1. The recovery system starts at the end of the log and reads <b>backwards</b>, looking for update records of T1. For each one it puts the original value back and writes a compensation record at the end of the log.',
  'When it reaches “start T1”, everything is undone, and it writes “rollback T1”. This record comes <b>last</b>, after all undo records, because it says that the rollback is finished.',
  'Why backwards? Suppose T1 changed X from 1 to 2 and later from 2 to 5. Backwards, X goes from 5 to 2 and then to 1, which is right. Forwards, X would first be set to 1 and then to 2, and a value that T1 itself had written would remain.',
  'In the figure T1 wrote X first and then Y. In the log, therefore, the undo of Y comes before the undo of X.'),
 b:ch9b_f('rollback'),after:'ch9b_rollback',
 key:'Read backwards, restore the original values, write an undo record for each, and “rollback T” at the end.'},

{id:'checkpoint',s:2,t:'The recovery log',h:'A point from which the past no longer matters',
 idea:ch9b_p(
  'The log grows with every change. After a crash, must the database read years of it? No, if it knows of a moment when the disk was up to date.',
  'Such a moment is a '+ch9b_t('checkpoint')+'. The database stops processing for a short time and writes all unsaved data and log records from main memory to the disk. Then the log gets a '+ch9b_l(ch9b_t('checkpoint record'),'rec:4')+'. Everything before it is on the disk, so <b>recovery begins to read at the last checkpoint</b>.',
  'The record also lists the transactions that are <b>active</b> at this moment, those that have started and not yet ended. This list is needed because the checkpoint saves everything, also the changes of transactions that have not committed. If one of these never commits, its changes must be removed from the disk.',
  'So a checkpoint is not a commit. It says where the data is. It does not say that the data is final.'),
 b:ch9b_f('checkpoint'),after:'ch9b_checkpoint',
 key:'Checkpoint: all of memory is on the disk. Its record lists the active transactions, and recovery starts there.'},

{id:'q-log',s:2,t:'Check · The recovery log',h:'Which line is missing?',
 qfig:ch9b_f('qlog'),qafter:'ch9b_qlog',src:'Written for this deck',
 q:'T1 changes A from 10 to 20 and B from 5 to 6, and is then rolled back. The last three lines of the log are missing in the figure. What are they, in order?',
 o:['undo T1, A, 10; undo T1, B, 5; rollback T1','rollback T1; undo T1, B, 5; undo T1, A, 10','undo T1, B, 5; undo T1, A, 10; rollback T1','undo T1, B, 6; undo T1, A, 20; rollback T1'],a:2,
 hint:'In which direction is the log read? Which value does an undo record hold? What is written when all is done?',
 why:'Reading backwards, the update of B is found first. Each undo record holds the restored original value, and “rollback T1” closes the work.',
 whyNot:{0:'This is the order of reading forwards.',1:'“rollback T1” is written only when everything is undone.',3:'6 and 20 are the new values. A rollback restores the original ones.'}},

{id:'redo',s:3,t:'Redo and undo',h:'First repeat everything',
 idea:ch9b_p(
  'Now the whole system has failed, and main memory is empty. Remember the two mistakes on the disk: committed changes that are missing, and changes that should not be there. Recovery has one phase for each. The first is called '+ch9b_t('redo','redo phase')+'. It reads the log <b>forward from the last checkpoint</b> and simply repeats what it finds. An update record sets the new value again. A compensation record sets the original value again.',
  'While reading, it keeps a list of active transactions. The list begins with the transactions in the checkpoint record. A start record adds one. <b>A commit and a rollback record both remove one</b>, because both mean that the transaction is finished.',
  'It even repeats transactions that were rolled back. First their changes are made again, and then the compensation records reverse them again. This is wasted work, but one simple rule for all records is easier than an exception.',
  'At the end of the log, look at the list. Whoever is still on it never finished. In the figure this is '+ch9b_l('T1','t:T1')+', while T2 was removed by its commit.'),
 b:ch9b_f('redo'),after:'ch9b_redo',
 key:'Redo: forward from the last checkpoint. Updates and undo records are repeated. Commit and rollback take a transaction off the list.'},

{id:'undo',s:3,t:'Redo and undo',h:'Then remove what was never finished',
 idea:ch9b_p(
  'The transactions left on the list are neither committed nor rolled back. The second phase, '+ch9b_t('undo','undo phase')+', rolls them back exactly as you have seen it for one transaction. It reads the log <b>backwards from the end</b>, restores original values, and writes compensation records.',
  'When it meets the start record of a transaction on the list, that one is finished. It is removed from the list, and a rollback record is written.',
  'Where does undo stop? <b>Not at the checkpoint.</b> A transaction may have started long before it, and its early changes were saved to the disk by that very checkpoint. So undo goes on until the list is empty, that is, to the start record of the last transaction on it.',
  'The two phases are easy to tell apart by their question. Redo asks: what has happened? Undo asks: what should not have happened?'),
 b:ch9b_f('undo'),after:'ch9b_undo',
 key:'Undo: backwards from the end, only for transactions still on the list, until each start record is found.'},

{id:'read-log',s:3,t:'Redo and undo',h:'Read a log like the recovery system',
 idea:ch9b_p(
  'With these rules you can work out the state after a crash on paper. The figure shows a new log with three transactions. Its checkpoint names T1 and T2, and T3 starts later.',
  'Go through it line by line and keep the list. At the checkpoint it is T1, T2. T1 commits and leaves the list. T3 starts and joins it. T2 is rolled back, and its rollback record removes it. Then comes the crash, and <b>only T3 is left</b>.',
  'In the redo phase all changes after the checkpoint are made again, also those of T2 and T3. In the undo phase only the changes of T3 are reversed.',
  'Two typical mistakes are now easy to see. T2 needs nothing in the undo phase. Its own rollback had written compensation records, and redo has repeated them, so its changes are already gone. And a transaction that committed <i>before</i> the checkpoint does not appear at all, since everything it wrote is on the disk.'),
 b:ch9b_f('readlog'),after:'ch9b_readlog',
 key:'Keep the list while you read: start adds, commit and rollback remove. Those left at the end are undone.'},

{id:'q-undo',s:3,t:'Check · Redo and undo',h:'Who is undone?',
 qfig:ch9b_f('qundo'),qafter:'ch9b_qundo',src:'Written for this deck',
 q:'The system fails after the last line of this log. Which transactions are rolled back in the undo phase?',
 o:['T1 only','T3 only','T1 and T3','T1, T2 and T3'],a:2,
 hint:'Begin the list with the names in the checkpoint record and change it at every start, commit and rollback.',
 why:'The checkpoint gives T1 and T2. T3 starts, T2 commits. T1 and T3 are left without an end, so both are undone.',
 whyNot:{0:'T3 started after the checkpoint and has no commit either.',1:'T1 was active at the checkpoint and never ended.',3:'T2 has committed, so its changes must stay.'}},

{id:'backups',s:4,t:'Backups',h:'When the disk itself is gone',
 idea:ch9b_p(
  'So far the disk survived. If it does not, the log, which lies on another medium, could rebuild everything in principle, since it records every change from the first day. But reading years of log would take far too long.',
  'How long is too long? That depends on the '+ch9b_t('availability')+' that is needed, the <b>percentage of time</b> in which the system works from the point of view of its users. A stock exchange needs nearly 100 percent.',
  'A '+ch9b_t('cold backup')+' copies the whole database to another medium from time to time, at a checkpoint and while processing is paused. After a failure, the copy is brought back, and the log is processed from the latest checkpoint. This takes minutes or hours, and the database cannot be used meanwhile, so it suits only systems that may stop for that long.',
  'A '+ch9b_t('hot backup')+' keeps a <b>second database running</b>. The first sends its log records to it, and the second applies them, a moment later. If the first fails, the second handles the last records and takes over in seconds.',
  'Note what is sent: log records, not a copy of the database, and not only at the commit.'),
 b:ch9b_f('backup'),after:'ch9b_backup',
 key:'Cold: a copy from time to time, minutes or hours without a database. Hot: a second database fed by the log, seconds.'},

{id:'q-backup',s:4,t:'Check · Backups',h:'Last night’s copy',
 src:'Written for this deck',
 q:'A company makes a cold backup every night at 2:00. At 15:00 the disk of the database is destroyed. The recovery log is on another disk and is intact. What happens to the transactions committed between 2:00 and 15:00?',
 o:['They are lost, because they are not in the copy.','They are restored from the log after the copy has been brought back.','They are not affected, because committed data is always on the disk.','They are taken from the second database.'],a:1,
 hint:'The copy is the first step of recovery. What is the second?',
 why:'After the copy, the recovery system processes the log from the latest checkpoint on. All later commits are in the log, so they are done again.',
 whyNot:{0:'The copy lacks them, but the log has them.',2:'The disk that held them has been destroyed.',3:'A running second database belongs to a hot backup.'}},

{id:'set-level',s:5,t:'Transactions in SQL',h:'For whom does the isolation level count?',
 idea:ch9b_p(
  'You know the four isolation levels. In MySQL a statement chooses one of them:',
  '<pre class="code" data-lang="sql">SET SESSION TRANSACTION\nISOLATION LEVEL SERIALIZABLE;</pre>',
  'The difficult part is the word SESSION, because it decides <b>how long</b> the level counts. GLOBAL can stand in its place, or nothing. A '+ch9b_t('session')+' lasts from the moment a user or program connects to the server until it disconnects.',
  'With <b>SESSION</b> the level counts for all following transactions of this session. With <b>GLOBAL</b> it counts for all sessions that <b>begin later</b>, and only an administrator may do it. Sessions that are already open do not change, not even the one in which the statement was written.',
  'With <b>no word at all</b> it counts for the next transaction only. After that, the level of the session returns. Many readers expect the opposite, that the short form is the general one.',
  'In the figure follow transactions 3, 4 and 5: SERIALIZABLE, then READ COMMITTED once, then SERIALIZABLE again.'),
 b:ch9b_f('settings'),after:'ch9b_settings',
 key:'No word: next transaction only. SESSION: rest of this session. GLOBAL: sessions that begin later.'},

{id:'boundaries',s:5,t:'Transactions in SQL',h:'Where does a transaction begin?',
 idea:ch9b_p(
  'START TRANSACTION begins a transaction, and COMMIT or ROLLBACK ends it. The word BEGIN means the same as START TRANSACTION, but it looks like the BEGIN and END of a program block, so it is not recommended.',
  'But what about an UPDATE that stands alone, without any of these? That depends on a variable of the system, '+ch9b_t('autocommit')+'. It is <b>ON</b> unless somebody changes it. Then every single statement is a transaction of its own and is committed at once.',
  'With autocommit <b>OFF</b> nothing is committed by itself. A transaction begins when the session starts, and a new one begins after each COMMIT and ROLLBACK. So a statement belongs to the open transaction until you end it. The end of the session ends it too, and if only one statement had been run since the last COMMIT, that statement was both the start and the end.',
  'START TRANSACTION holds even when autocommit is ON. From there on, the statements belong together until COMMIT or ROLLBACK. And if a transaction is still open at that point, START TRANSACTION ends it, because the next one begins here. Switch the variable in the figure and see which brackets change.'),
 b:ch9b_f('bounds'),after:'ch9b_bounds',
 key:'autocommit ON: each lone statement is a transaction. OFF: a transaction runs until COMMIT or ROLLBACK, then the next begins.'},

{id:'chain',s:5,t:'Transactions in SQL',h:'Two extra words, and statements that commit by themselves',
 idea:ch9b_p(
  'COMMIT and ROLLBACK can carry two additions. <b>AND CHAIN</b> starts a new transaction immediately, as if START TRANSACTION followed, and with the same isolation level. It does so even when autocommit is ON. <b>RELEASE</b> does something quite different: it ends the session and disconnects from the server.',
  'Look at the figure, where autocommit is ON. After COMMIT AND CHAIN the two UPDATE statements form one transaction, although nobody wrote START TRANSACTION. After the plain ROLLBACK, the DELETE is alone again and commits by itself.',
  'A transaction can also end although you wrote neither COMMIT nor ROLLBACK, because some statements never wait for you. Those that change the structure, such as CREATE TABLE and DROP INDEX, and administrative ones such as ANALYZE TABLE, <b>commit immediately</b>. They behave as if a COMMIT stood before and after them. If you create a table in the middle of a transaction, the work before it is committed, and a later ROLLBACK cannot bring it back.'),
 b:ch9b_f('chain'),after:'ch9b_chain',
 key:'AND CHAIN opens the next transaction. RELEASE ends the session. CREATE and DROP commit whatever is open.'},

{id:'q-sql',s:5,t:'Check · Transactions in SQL',h:'What survives the rollback?',
 qfig:ch9b_f('qsql'),qafter:'ch9b_qsql',src:'Written for this deck',
 q:'autocommit is ON. Which changes remain in the database after these lines?',
 o:['A only','A and B','C only','None'],a:0,
 hint:'Which statement stands alone? Which belong to the transaction that is rolled back?',
 why:'Statement A stands alone and is committed at once. START TRANSACTION then holds B and C together, and ROLLBACK undoes both.',
 whyNot:{1:'B comes after START TRANSACTION, so autocommit no longer applies to it.',2:'C is the last statement before the ROLLBACK and is undone with B.',3:'A was committed before the transaction began, and a commit cannot be undone.'}},

{id:'savepoint',s:6,t:'Savepoints and checkpoints',h:'Go back a part of the way',
 idea:ch9b_p(
  'A long transaction makes a mistake near its end. A ROLLBACK would throw away everything. A '+ch9b_t('savepoint')+' lets you return to a point in the middle.',
  'SAVEPOINT First marks the point and gives it a name. <b>ROLLBACK TO First</b> restores the data as it was at this point, releases every savepoint that came after it, whether that is none, one or many, and the transaction <b>goes on</b>. RELEASE SAVEPOINT First deletes exactly one mark and changes no data. (RELEASE after COMMIT is something else, it ends the session.)',
  'In the figure Employee has four rows. Lisa is deleted, and First is set. Then Sam and Jiho are deleted, and Second is set. After ROLLBACK TO First, Sam and Jiho are back, but Lisa is not, because she was deleted before the savepoint. Second no longer exists. After COMMIT the table keeps three rows.',
  'A savepoint is not a small commit. Nothing is safe until COMMIT, and a plain ROLLBACK still undoes everything. At the end of the transaction all savepoints disappear.'),
 b:ch9b_f('savepoint'),after:'ch9b_savepoint',
 key:'ROLLBACK undoes all and ends the transaction. ROLLBACK TO s undoes what came after s, and the transaction continues.'},

{id:'flush',s:6,t:'Savepoints and checkpoints',h:'A checkpoint in SQL, and what MySQL does instead',
 idea:ch9b_p(
  'Savepoint and checkpoint sound alike and share almost nothing. You set a savepoint <b>inside one transaction</b>, to go back to it. A checkpoint concerns <b>the whole database</b> and prepares it for a crash.',
  'A checkpoint writes a checkpoint record, saves all unsaved log records, and saves all '+ch9b_t('dirty blocks','dirty block')+'. A dirty block is a healthy block that was changed in memory and is not on the disk yet. The word has nothing to do with damage.',
  'During this time the database normally stops. A '+ch9b_t('fuzzy checkpoint')+' lets it continue, which is better for availability but makes recovery harder if the crash comes in the middle, when only some of the blocks have been saved.',
  'Most databases do checkpoints by themselves, and many also let you ask for one. The statement is not in the SQL standard. SQL Server and PostgreSQL have CHECKPOINT. MySQL makes fuzzy checkpoints automatically, and by hand it offers only two halves: <b>FLUSH LOGS</b> saves the log records, and <b>FLUSH TABLES</b> saves the dirty blocks. Neither writes a checkpoint record.'),
 b:ch9b_f('flush'),after:'ch9b_flush',
 key:'Savepoint: inside a transaction. Checkpoint: whole database. FLUSH LOGS and FLUSH TABLES write no checkpoint record.'},

{id:'lab',s:6,t:'Savepoints and checkpoints',h:'Victor disappears and comes back',
 idea:ch9b_p(
  'The lab puts the statements together in one short transaction on a table of actors. Follow what the same SELECT, which lists the last names beginning with R, shows at three moments.',
  'A transaction starts and inserts Victor Roberts. The first SELECT shows him, although nothing is committed. A transaction always sees its own changes. Another session with the level READ COMMITTED or stricter would not find him.',
  'Then a savepoint is set and Victor is deleted. The second SELECT does not show him. After ROLLBACK TO the savepoint, the third SELECT shows him again, because the deletion came after the savepoint and the insertion before it.',
  'COMMIT makes the insertion final. If the last line were ROLLBACK, Victor would be gone, since the insertion belongs to the same transaction.'),
 b:ch9b_f('lab'),after:'ch9b_lab',
 key:'ROLLBACK TO takes back only what came after the savepoint. Everything before it still waits for COMMIT.'},

{id:'q-save',s:6,t:'Check · Savepoints and checkpoints',h:'How many rows?',
 qfig:ch9b_f('qsave'),qafter:'ch9b_qsave',src:'Written for this deck',
 q:'Item has 2 rows at the beginning. How many rows does it have after these lines?',
 o:['2','3','4','5'],a:1,
 hint:'Which inserts stand before savepoint P, and which after it? Does ROLLBACK TO end the transaction?',
 why:'Row 3 is inserted before the savepoint, row 4 after it. ROLLBACK TO P removes row 4 only, and COMMIT saves row 3.',
 whyNot:{0:'That would be the result of a plain ROLLBACK.',2:'Row 4 was inserted after the savepoint and was taken back.',3:'Only two rows were inserted.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
