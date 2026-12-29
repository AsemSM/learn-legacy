/* ICS 321 Chapter 9B: practice questions (docs/BRIEF-NEW-CHAPTER.md section 5.6). Part A: the printed activities, ids B9-*.
   Part B: extra questions, ids X9B-*. The book prints no answers: every key was worked out from the chapter's own definitions,
   and _verify/check.js runs the logs and the SQL scripts and compares.
   Sections, the same as on the slides:
     1 Three kinds of failure (9.4, first part)
     2 The recovery log, with rollback and checkpoint (9.4)
     3 Redo and undo: recovery from system failure (9.4)
     4 Backups: storage media failure, availability, cold and hot backup (9.4, last part)
     5 Transactions in SQL: isolation level, boundaries, autocommit, CHAIN (9.5, first half)
     6 Savepoints and checkpoints, FLUSH, dirty blocks, and the lab (9.5, second half, and 9.6)
   Figures are plain data for the db-tx system. */
var QB_INFO={title:'Book questions',chapter:'Chapter 9B',skipped:'Left out: levels 2 to 4 of challenge activity 9.4.1 and level 2 of challenge activity 9.5.1, which the printed book does not show.'};

/* '1 read X;save;crash' becomes the operations of T1 and T2, with save and crash for the whole system */
function ch9b_qops(s){return s.split(';').map(function(x){x=x.trim();return /^\d /.test(x)?'T'+x.charAt(0)+': '+x.slice(2):x})}
function ch9b_ql(init,s,parts){return {sys:'db-tx',kind:'log',init:init,ops:ch9b_qops(s),parts:parts||['log']}}
function ch9b_qset(lines){return {sys:'db-tx',kind:'settings',lines:lines}}
function ch9b_qbd(lines,auto){return {sys:'db-tx',kind:'bounds',lines:lines,autocommit:auto||'ON'}}
var ch9b_iso='SET TRANSACTION ISOLATION LEVEL ',ch9b_isoS='SET SESSION TRANSACTION ISOLATION LEVEL ',ch9b_isoG='SET GLOBAL TRANSACTION ISOLATION LEVEL ';
var ch9b_lv=['SERIALIZABLE','READ UNCOMMITTED','REPEATABLE READ','READ COMMITTED'],ch9b_fail=['Transaction failure','System failure','Storage media failure'];

var TB9B={
 set1:ch9b_qset(['session begins',ch9b_isoG+'READ UNCOMMITTED;','session ends','session begins',ch9b_iso+'SERIALIZABLE;','transaction 1','transaction 2',ch9b_isoS+'REPEATABLE READ;','transaction 3','transaction 4',ch9b_iso+'READ COMMITTED;','transaction 5','session ends']),
 set2:ch9b_qset(['session begins',ch9b_isoG+'READ UNCOMMITTED;','session ends','session begins',ch9b_iso+'SERIALIZABLE;','transaction 1',ch9b_isoS+'READ COMMITTED;','transaction 2','transaction 3',ch9b_iso+'REPEATABLE READ;','transaction 4','transaction 5','session ends']),
 bounds:ch9b_qbd(['statement 1','statement 2','statement 3','START TRANSACTION;','statement 4','COMMIT AND CHAIN;','statement 5','statement 6','statement 7','ROLLBACK;','statement 8'],'OFF'),
 chal:ch9b_ql({X:10,Y:5},'2 read Y;1 read X;1 X = X - 7;2 Y = Y + 3;2 write Y;save;2 rollback;1 write X;1 commit',['schedule'])
};

/* ================= Part A: the printed activities ================= */
/* ---------- 9.4.2 Failure scenarios ---------- */
QB.push(
{id:'B9-4-2-1',sec:1,from:'book',label:'9.4.2 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.2, question 1',ansFrom:'ours',
 prompt:`<p>Select the failure scenario that best describes the example.</p><p>Application programs run on a client machine. The database runs on a separate server machine. The network between client and server fails, and the database does not respond to any application requests.</p>`,
 o:ch9b_fail,a:2,
 miss:{0:{why:`This is about one transaction. Here no program can reach the database at all.`,tag:'failure-kinds'},1:{why:`A system failure loses main memory. The server is running and its memory is fine.`,tag:'failure-kinds'}},
 why:`<p>The book puts two events under storage media failure: the database is corrupted, or the connection to it is lost. In both cases the database is unavailable to the application.</p>`,
 note:`The name is surprising, because no disk is broken. The book includes a lost connection in this scenario in so many words, so follow its definition.`,
 idea:`<p>From outside, a locked door and an empty shop look the same: you cannot buy anything. The scenario is named after what the application loses, which is all access to the stored data.</p>`},
{id:'B9-4-2-2',sec:1,from:'book',label:'9.4.2 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.2, question 2',ansFrom:'ours',
 prompt:`<p>Select the failure scenario that best describes the example.</p><p>The database detects two deadlocked transactions. To break the deadlock, the database rolls back one of the transactions.</p>`,
 o:ch9b_fail,a:0,
 miss:{1:{why:`Main memory is not lost, and all the other transactions go on.`,tag:'failure-kinds'},2:{why:`The stored data and the connection are both in order.`,tag:'failure-kinds'}},
 why:`<p>A transaction failure is any event that ends in the rollback of a transaction. Who asks for it does not matter: it may be the program, the operating system, or, as here, the database itself.</p>`,
 idea:`<p>Failure is a hard word for something ordinary. If a customer presses "cancel" in the middle of an order, the rollback that follows belongs to the same scenario.</p>`},
{id:'B9-4-2-3',sec:1,from:'book',label:'9.4.2 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.2, question 3',ansFrom:'ours',
 prompt:`<p>Select the failure scenario that best describes the example.</p><p>Due to a security breach, computer memory is corrupted. After the security breach is resolved, the database administrator restarts the database.</p>`,
 o:ch9b_fail,a:1,
 miss:{0:{why:`Every transaction that was running is affected, and so are committed ones whose blocks were still in memory.`,tag:'failure-kinds'},2:{why:`The word "corrupted" also appears in that definition, but there it is about the stored database. Here it is main memory.`,tag:'memory-vs-storage'}},
 why:`<p>What is in main memory can no longer be used, while the storage media survive. That is a system failure, whatever caused it.</p>`,
 idea:`<p>Ask what is gone. If a cook forgets the orders in his head but the written slips are still there, he can work them out again from the slips, and the recovery log plays the part of the slips.</p>`}
);
/* ---------- 9.4.4 Recovery log, 9.4.6 transaction failure, challenge 9.4.1 ---------- */
QB.push(
{id:'B9-4-4-1',sec:2,from:'book',label:'9.4.4 (1)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.4.4, question 1',ansFrom:'ours',
 prompt:`<p>After all updates have been reversed in a rollback, a(n) __________ record is written in the log.</p>`,
 answers:['rollback','rollback transaction','transaction'],placeholder:'One word',
 hints:[{match:'undo|compens',msg:`That record is written for each single update. Which one comes after the last of them?`},{match:'commit',msg:`Commit ends a transaction that succeeded. This one was taken back.`}],
 why:`<p><b>Rollback.</b> It is a transaction record, and it marks the end of the transaction in the log. Later, recovery sees from it that nothing remains to be undone.</p>`,
 alt:`Transaction, because the rollback record is one of the three transaction records.`,
 idea:`<p>The log needs a sign for "finished", because a list of repairs alone could be incomplete. If the last line of a cleaning list says "all rooms done", nobody has to check the rooms again.</p>`},
{id:'B9-4-4-2',sec:2,from:'book',label:'9.4.4 (2)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.4.4, question 2',ansFrom:'ours',
 prompt:`<p>When a transaction deletes a table row, a(n) __________ record is written in the log.</p>`,
 answers:['update','update record'],placeholder:'One word',
 hints:[{match:'delet|insert',msg:`There is no separate kind of record for this. Which of the four kinds stands for every change of data?`},{match:'undo|compens',msg:`That one is written when a change is taken back.`}],
 why:`<p><b>Update.</b> In the log, the word means any change of data. Update records also track insert and delete operations.</p>`,
 idea:`<p>A deletion must be in the log for the same reason as a changed value: it may have to be reversed or repeated. For a new row, the original value is simply "no row".</p>`},
{id:'B9-4-4-3',sec:2,from:'book',label:'9.4.4 (3)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.4.4, question 3',ansFrom:'ours',
 prompt:`<p>A(n) __________ record indicates all data is saved from main memory to storage media.</p>`,
 answers:['checkpoint','checkpoint record'],placeholder:'One word',
 hints:[{match:'commit',msg:`A commit ends one transaction. Its blocks may still be only in main memory.`},{match:'save',msg:`A savepoint lives inside one transaction. The record asked for concerns the whole database.`}],
 why:`<p><b>Checkpoint.</b> At this point the storage media agree with main memory, so after a system failure the redo work can begin here and not at the first line of the log.</p>`,
 idea:`<p>A checkpoint limits how far back you must read. If the shop counts its stock every evening, a mistake at noon is found by going through one morning and not through the whole year.</p>`},
{id:'B9-4-4-4',sec:2,from:'book',label:'9.4.4 (4)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.4.4, question 4',ansFrom:'ours',
 prompt:`<p>A(n) __________ record always appears in the log at the beginning of a transaction.</p>`,
 answers:['start','start transaction','start record','transaction'],placeholder:'One word',
 hints:[{match:'updat',msg:`A transaction may read for a while before its first change. What is written even before that?`},{match:'begin',msg:`The meaning is right. Which word does the book print in this record?`}],
 why:`<p><b>Start.</b> It is one of the three transaction records, together with commit and rollback. When the log is read backwards, it tells that this transaction has no earlier changes.</p>`,
 alt:`Transaction, because the start record is one of the three transaction records.`,
 idea:`<p>Reading backwards needs a place to stop. If you look for all messages of one conversation from the newest to the oldest, the first greeting tells you that you are done.</p>`},
{id:'B9-4-4-5',sec:2,from:'book',label:'9.4.4 (5)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.4.4, question 5',ansFrom:'ours',
 prompt:`<p>A(n) __________ record is written in the log whenever an update is reversed during a rollback.</p>`,
 answers:['compensation','undo','compensation record','undo record'],placeholder:'One word',
 hints:[{match:'roll',msg:`That one is written once, at the end. The question asks for the record that belongs to each reversed update.`},{match:'updat',msg:`The change is taken back here, and such a change has its own kind of record.`}],
 why:`<p><b>Compensation</b>, also called undo. Taking a change back is a change as well, and the log must contain every change of the database.</p>`,
 idea:`<p>Nothing is wiped out of the log. A bookkeeper does the same: a wrong entry of 40 stays in the book, and a new line of minus 40 follows it.</p>`},
{id:'B9-4-4-6',sec:2,from:'book',label:'9.4.4 (6)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.4.4, question 6',ansFrom:'ours',
 prompt:`<p>A list of active transactions appears in a(n) __________ record.</p>`,
 answers:['checkpoint','checkpoint record'],placeholder:'One word',
 hints:[{match:'start|transaction',msg:`A transaction record names one transaction. Which record names several?`}],
 why:`<p><b>Checkpoint.</b> Recovery starts reading at this record, so it has to learn there which transactions were already running. Their start records stand earlier in the log.</p>`,
 idea:`<p>Whoever begins in the middle needs a summary. A nurse who takes over a shift gets a list of the patients who are still in the ward, and not of those who have gone home.</p>`},
{id:'B9-4-6-1',sec:2,from:'book',label:'9.4.6',kind:'order',form:'Original: put in order',src:'Book activity 9.4.6',ansFrom:'ours',
 prompt:`<p>Refer to the schedule below:</p><ul><li>T1 reads X</li><li>T2 reads Y</li><li>T2 writes Z</li><li>T1 writes Y</li><li>T2 writes X</li><li>deadlock</li></ul><p>Deadlock occurs because T1 is waiting for an exclusive lock on Y, and T2 is waiting for an exclusive lock on X. When deadlock occurs, the database rolls back T2 and completes T1.</p><p>Order the log records to match the schedule.</p>`,
 items:['start T1','start T2','update T2, Z . . .','undo T2, Z . . .','rollback T2','update T1, Y . . .','commit T1'],
 miss:{0:{why:`T1 performs the first operation, so its start record is the first line.`,tag:'log-order'},1:{why:`T2 begins with its read of Y, after T1 has read X and before any write.`,tag:'log-order'},2:{why:`The write of Z is the only write that takes place before the deadlock.`,tag:'waiting-write-logged'},3:{why:`The undo can come only after the update that it reverses.`,tag:'log-order'},4:{why:`The rollback record closes T2 when all its updates are reversed.`,tag:'log-order'},5:{why:`T1 has to wait for its lock on Y. It writes only after the rollback of T2 has released it.`,tag:'waiting-write-logged'},6:{why:`T1 commits when its write is done, so this is the last line.`,tag:'log-order'}},
 why:`<p>T1 asks to write Y before the deadlock, but it does not get the lock, so nothing is changed and nothing is logged. T2 has changed only Z. Its undo and its rollback come first, and then T1 can write Y and commit.</p>`,
 idea:`<p>The log records what happened and not what was requested. A guest who waits for a table does not appear in the list of served meals until he has eaten.</p>`},
{id:'B9-4-C1',sec:2,from:'book',label:'C 9.4.1',kind:'fill',form:'Converted: complete the log',src:'Book challenge activity 9.4.1, level 1',ansFrom:'ours',
 orig:'Given the schedule below, complete the recovery log to match the schedule. (Each blank is a pick list. The printed book does not show the lists.)',
 prompt:`<p>Given the schedule below, complete the recovery log to match the schedule.</p><p>Recovery log:</p><pre class="code" data-lang="plain">start T2
start T1
(A)
(B)
undo T2, Y ID, Y original
(C)
update T1, X ID, X original, X new
commit T1</pre>`,fig:TB9B.chal,
 parts:[
  {label:'(A)',sel:['update T2, Y ID, Y original, Y new','update T1, X ID, X original, X new','checkpoint T1, T2','undo T1, X ID, X original'],a:0,miss:{1:{why:`T1 has calculated a new X by now, but it writes it only at the end, and the log shows that line further down.`,tag:'calculation-logged'},2:{why:`Before main memory is saved, something has already been written.`,tag:'log-order'},3:{why:`T1 never rolls back.`,tag:'wrong-transaction'}}},
  {label:'(B)',sel:['checkpoint T2','commit T2','checkpoint T1, T2','rollback T2'],a:2,miss:{0:{why:`T1 has started too and has not finished. That it wrote nothing yet makes no difference.`,tag:'active-means-wrote'},1:{why:`T2 never commits. It is rolled back later.`,tag:'wrong-transaction'},3:{why:`The rollback record comes after the undo record, and here the undo is still to come.`,tag:'log-order'}}},
  {label:'(C)',sel:['commit T2','undo T1, X ID, X original','checkpoint T1','rollback T2'],a:3,miss:{0:{why:`The undo record in the line above shows that T2 is being taken back.`,tag:'wrong-transaction'},1:{why:`T1 never rolls back.`,tag:'wrong-transaction'},2:{why:`Main memory is saved only once in this schedule.`,tag:'log-order'}}}],
 why:`<p>Go through the schedule and stop at each step that the log records. T2 writes Y, main memory is saved while T1 and T2 are both active, and T2 rolls back, which gives the undo record and then the rollback record.</p>`,
 note:`The book's own pick lists are not printed, so the wrong options here are ours.`,
 idea:`<p>Reads after the start and calculations leave no line in the log. If a transaction reads three rows and changes one, you find a start, one update and an end.</p>`}
);
/* ---------- 9.4.8 System failure ---------- */
QB.push(
{id:'B9-4-8-1',sec:3,from:'book',label:'9.4.8 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.8, question 1',ansFrom:'ours',
 prompt:`<p>During the redo phase, what log records remove a transaction from the active transaction list?</p>`,
 o:['Commit records only','Rollback records only','Both commit and rollback records'],a:2,
 miss:{0:{why:`A transaction that was rolled back before the failure is finished as well. If it stayed on the list, it would be undone a second time.`,tag:'rollback-is-an-end'},1:{why:`Then every committed transaction would be left on the list and undone.`,tag:'rollback-is-an-end'}},
 why:`<p>The list holds the transactions that have no end yet. Commit and rollback are the two ways to end, so either of them takes a name off the list.</p>`,
 idea:`<p>Active means unfinished, and not unsuccessful. A visitor leaves the building whether his meeting went well or not, and the list at the door only counts who is still inside.</p>`},
{id:'B9-4-8-2',sec:3,from:'book',label:'9.4.8 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.8, question 2',ansFrom:'ours',
 prompt:`<p>During the redo phase, what log records generate a database write?</p>`,
 o:['Update records only','Compensation (undo) records only','Both update and compensation (undo) records'],a:2,
 miss:{0:{why:`Then the changes of a rolled-back transaction would be repeated and never taken back.`,tag:'redo-skips-undo-records'},1:{why:`Then the work of committed transactions would be missing.`,tag:'undo-belongs-to-undo-phase'}},
 why:`<p>Redo repeats everything that happened after the checkpoint. An update record sets the new value, and a compensation record sets the original value again, just as it was done before the failure.</p>`,
 idea:`<p>Do not let the name mislead you. An undo <b>record</b> is history that the redo <b>phase</b> repeats. If a film shows someone dropping a cup and picking it up, playing it again shows both.</p>`},
{id:'B9-4-8-3',sec:3,from:'book',label:'9.4.8 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.8, question 3',ansFrom:'ours',
 prompt:`<p>During the undo phase, the recovery system reads the log in reverse and stops at:</p>`,
 o:['The most recent checkpoint record','The start record for the last transaction in the active transaction list','The first start record after the most recent checkpoint'],a:1,
 miss:{0:{why:`This is where redo begins. An active transaction may have made changes before the checkpoint, and they were saved to storage media.`,tag:'undo-stops-at-checkpoint'},2:{why:`A transaction that is in the checkpoint's list started before it, so its start record is further back.`,tag:'undo-stops-at-checkpoint'}},
 why:`<p>A transaction is undone completely only when its start record is reached. The phase ends when the last name has left the list, wherever in the log that is.</p>`,
 note:`"Last" means the last one to be removed from the list, which is the one that started earliest.`,
 idea:`<p>Redo and undo have different limits. To repeat today's work you begin this morning, but to take back a project you must go to the day it began, even if that was last month.</p>`},
{id:'B9-4-8-4',sec:3,from:'book',label:'9.4.8 (4)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.8, question 4',ansFrom:'ours',
 prompt:`<p>During the undo phase, the recovery system writes compensation records for:</p>`,
 o:['Transactions that do not commit or roll back following the most recent checkpoint','All transactions listed in the most recent checkpoint','All transactions that roll back following the most recent checkpoint'],a:0,
 miss:{1:{why:`Some of these may have committed after the checkpoint. The list is only the starting point.`,tag:'checkpoint-list-is-final'},2:{why:`Their compensation records are already in the log, written when they rolled back.`,tag:'undone-twice'}},
 why:`<p>The undo phase deals with those who have no end in the log. Each of their updates is reversed, and each reversal is written to the log, so that the log stays complete.</p>`,
 idea:`<p>Three groups come out of a failure: committed, already rolled back, and still open. Only the third needs new undo records. In a restaurant that closes early, only the orders that are neither served nor cancelled have to be cancelled.</p>`}
);
/* ---------- 9.4.10 Storage media failure ---------- */
QB.push(
{id:'B9-4-10-1',sec:4,from:'book',label:'9.4.10 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.10, question 1',ansFrom:'ours',
 prompt:`<p>Database availability is:</p>`,
 o:['The percentage of time that a database is working properly.','The number of seconds per day that a database is responsive to application programs.','The percentage of time that a database is responsive to application programs.'],a:2,
 miss:{0:{why:`A database can work properly behind a broken network. For the user it is not available then.`,tag:'availability-user-view'},1:{why:`The point of view is right, but availability is a percentage and not a number of seconds.`,tag:'availability-unit'}},
 why:`<p>The book measures availability from the perspective of the system user. What counts is whether requests are answered, and not whether the machine feels healthy.</p>`,
 idea:`<p>A shop that is staffed but has a blocked entrance for one hour of ten was available for 90% of the time, although everybody inside was ready to sell.</p>`},
{id:'B9-4-10-2',sec:4,from:'book',label:'9.4.10 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.10, question 2',ansFrom:'ours',
 prompt:`<p>With a cold backup, recovery from storage media failure reads the log:</p>`,
 o:['From the beginning.','From the latest checkpoint.','From the latest commit record.'],a:1,
 miss:{0:{why:`This would work without any backup, but the whole history is far too long to repeat.`,tag:'backup-saves-log-reading'},2:{why:`Everything between the backup and that commit would be missing, because it is not in the copy.`,tag:'commit-vs-checkpoint'}},
 why:`<p>A checkpoint is made together with the backup, so the copy contains everything up to that record. After the copy is back in place, only the log from there on has to be processed, as after a system failure.</p>`,
 idea:`<p>A copy and a list of later changes together give the present. With a photo of a chessboard after move 30 and the notes from move 31 on, you can set up the current position without replaying the game.</p>`},
{id:'B9-4-10-3',sec:4,from:'book',label:'9.4.10 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.4.10, question 3',ansFrom:'ours',
 prompt:`<p>With a hot backup, as a transaction executes against the primary database:</p>`,
 o:['Log records are sent to the secondary database.','The secondary database is updated synchronously, when the transaction commits or rolls back.','The operating system synchronizes the secondary database.'],a:0,
 miss:{1:{why:`The secondary may be a moment behind. It is nearly synchronized and does not wait for the end of a transaction.`,tag:'hot-nearly-synchronized'},2:{why:`The work is done by the databases with the help of the log.`,tag:'who-synchronizes'}},
 why:`<p>The primary sends its log records while it works, and the secondary processes them. That is why the secondary always lags a little and still never needs a copy of the whole database.</p>`,
 idea:`<p>To keep two copies equal it is enough to send the changes. If your friend has the same shopping list as you, one message "add milk" keeps both lists alike.</p>`}
);
/* ---------- 9.5.2 SET TRANSACTION, 9.5.4 boundaries, challenge 9.5.1 ---------- */
QB.push(
{id:'B9-5-2-1',sec:5,from:'book',label:'9.5.2',kind:'fill',form:'Original: match',src:'Book activity 9.5.2',ansFrom:'ours',
 prompt:`<p>Refer to the following sequence. Match the isolation level to the transaction.</p>`,fig:TB9B.set1,
 parts:[
  {label:'Transaction 1',sel:ch9b_lv,a:0,miss:{1:{why:`This is the global level, but the statement just before transaction 1 overrides it once.`,tag:'isolation-scope'},2:{why:`This is set later in the session.`,tag:'isolation-scope'},3:{why:`This is set for transaction 5.`,tag:'isolation-scope'}}},
  {label:'Transaction 2',sel:ch9b_lv,a:1,miss:{0:{why:`Without GLOBAL or SESSION, the setting holds for the next transaction only, and that was transaction 1.`,tag:'next-transaction-only'},2:{why:`The session level is set after transaction 2.`,tag:'isolation-scope'},3:{why:`This is set for transaction 5.`,tag:'isolation-scope'}}},
  {label:'Transaction 4',sel:ch9b_lv,a:2,miss:{0:{why:`This was used up by transaction 1.`,tag:'next-transaction-only'},1:{why:`The session level has replaced the global one for this session.`,tag:'isolation-scope'},3:{why:`This statement comes after transaction 4.`,tag:'isolation-scope'}}},
  {label:'Transaction 5',sel:ch9b_lv,a:3,miss:{0:{why:`This was used up by transaction 1.`,tag:'next-transaction-only'},1:{why:`The session level has replaced the global one for this session.`,tag:'isolation-scope'},2:{why:`This is the session level, but a setting for the next transaction stands just before transaction 5.`,tag:'isolation-scope'}}}],
 why:`<p>The second session begins with the global level. For each transaction, look first for a setting without a scope word directly before it, then for a session setting, and only then at the global one.</p>`,
 idea:`<p>The narrowest rule wins and ends first. A school may start at 8, one class at 9, and tomorrow only that class at 10. The day after tomorrow the class is back at 9.</p>`},
{id:'B9-5-C1',sec:5,from:'book',label:'C 9.5.1',kind:'fill',form:'Original: match',src:'Book challenge activity 9.5.1, level 1',ansFrom:'ours',
 prompt:`<p>Select each transaction's isolation level.</p>`,fig:TB9B.set2,
 parts:[
  {label:'transaction 1',sel:ch9b_lv,a:0,miss:{1:{why:`The global level is overridden by the statement just before this transaction.`,tag:'isolation-scope'},2:{why:`This is set for transaction 4.`,tag:'isolation-scope'},3:{why:`The session level is set only after this transaction.`,tag:'isolation-scope'}}},
  {label:'transaction 2',sel:ch9b_lv,a:3,miss:{0:{why:`That setting was for one transaction and is used up.`,tag:'next-transaction-only'},1:{why:`The session level now replaces the global one.`,tag:'isolation-scope'},2:{why:`This is set for transaction 4.`,tag:'isolation-scope'}}},
  {label:'transaction 3',sel:ch9b_lv,a:3,miss:{0:{why:`That setting was for one transaction and is used up.`,tag:'next-transaction-only'},1:{why:`SESSION holds for all later transactions of the session, so this is not a return to the global level.`,tag:'session-means-once'},2:{why:`This statement stands after transaction 3.`,tag:'isolation-scope'}}},
  {label:'transaction 4',sel:ch9b_lv,a:2,miss:{0:{why:`That setting was for transaction 1.`,tag:'next-transaction-only'},1:{why:`Two narrower settings stand between the global level and this transaction.`,tag:'isolation-scope'},3:{why:`This is the session level, and it is overridden once here.`,tag:'isolation-scope'}}},
  {label:'transaction 5',sel:ch9b_lv,a:3,miss:{0:{why:`That setting was for transaction 1.`,tag:'next-transaction-only'},1:{why:`When a single setting is used up, the session level returns, and not the global one.`,tag:'session-means-once'},2:{why:`That setting was for transaction 4 only.`,tag:'next-transaction-only'}}}],
 why:`<p>READ COMMITTED is the session level from transaction 2 on. The two statements without a scope word each cover one transaction, number 1 and number 4, and after number 4 the session level is back.</p>`,
 idea:`<p>Mark the single settings first and cross out one transaction for each. All that remain follow the last session setting above them. With no session setting above, they follow the level with which the session began.</p>`},
{id:'B9-5-4-1',sec:5,from:'book',label:'9.5.4',kind:'fill',form:'Original: match',src:'Book activity 9.5.4',ansFrom:'ours',
 prompt:`<p>Refer to the following sequence. Match the transaction boundary to the statement.</p><p>An earlier session has executed <code>SET autocommit = OFF;</code>, and the session in the figure runs with autocommit OFF.</p>`,fig:TB9B.bounds,
 parts:[
  {label:'Statement 1',sel:['both start and end','neither start nor end','end','start'],a:3,miss:{0:{why:`This would be right with autocommit ON. With OFF, the transaction goes on after statement 1.`,tag:'autocommit-off'},1:{why:`With autocommit OFF, a transaction begins automatically, and this is its first statement.`,tag:'autocommit-off'},2:{why:`Nothing commits here, so statements 2 and 3 are in the same transaction.`,tag:'autocommit-off'}}},
  {label:'Statement 3',sel:['both start and end','neither start nor end','end','start'],a:2,miss:{0:{why:`Statements 1 and 2 are already in this transaction, so 3 is not its start.`,tag:'autocommit-off'},1:{why:`START TRANSACTION comes next and begins a new transaction, so the old one is over.`,tag:'start-ends-the-old'},3:{why:`The new transaction starts with START TRANSACTION and not with this statement.`,tag:'start-ends-the-old'}}},
  {label:'Statement 6',sel:['both start and end','neither start nor end','end','start'],a:1,miss:{0:{why:`AND CHAIN has started a transaction that holds statements 5, 6 and 7.`,tag:'chain-starts-new'},2:{why:`The transaction ends with ROLLBACK, after statement 7.`,tag:'chain-starts-new'},3:{why:`It began right after COMMIT AND CHAIN, before statement 6.`,tag:'chain-starts-new'}}},
  {label:'Statement 8',sel:['both start and end','neither start nor end','end','start'],a:0,miss:{1:{why:`After ROLLBACK a new transaction begins, and statement 8 is the only thing in it.`,tag:'autocommit-off'},2:{why:`It is the last statement, but also the first one after ROLLBACK.`,tag:'autocommit-off'},3:{why:`It is the first statement, but the session ends directly after it.`,tag:'autocommit-off'}}}],
 why:`<p>With autocommit OFF, a transaction begins when the program starts and again after each COMMIT and ROLLBACK. So 1, 2 and 3 are together, then comes the transaction with 4, then the chained one with 5, 6 and 7, and 8 is alone.</p>`,
 note:`The book writes the statement of the earlier session without GLOBAL. Taken strictly, it would then not reach the next session, autocommit would be ON, and statements 1, 3 and 8 would all be "both start and end". The four labels each fit once only with autocommit OFF, so that is what the book means.`,
 idea:`<p>Autocommit OFF does not mean that there are no transactions. It means that you are always inside one. It is like a shopping basket that is handed to you at the door and again after every payment.</p>`}
);
/* ---------- 9.5.6 Savepoints, 9.5.8 Checkpoints, lab ---------- */
QB.push(
{id:'B9-5-6-1',sec:6,from:'book',label:'9.5.6 (1)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.5.6, question 1',ansFrom:'ours',
 prompt:`<p>A __________ statement temporarily saves data read and written by a transaction.</p>`,
 answers:['savepoint'],placeholder:'SQL statement',
 hints:[{match:'commit',msg:`A commit saves for good, and it ends the transaction.`},{match:'check',msg:`A checkpoint saves the blocks of the whole database, for recovery.`},{match:'release',msg:`This one throws the saved data away.`}],
 why:`<p><b>SAVEPOINT.</b> It marks a place inside the transaction to which you can return. The word "temporarily" decides, because every savepoint is gone when the transaction ends.</p>`,
 idea:`<p>A savepoint is private and short-lived. A climber's hook in the rock holds him if he slips, but it does not mean that he has reached the top.</p>`},
{id:'B9-5-6-2',sec:6,from:'book',label:'9.5.6 (2)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.5.6, question 2',ansFrom:'ours',
 prompt:`<p>A ___________ statement erases saved data for zero, one, or many savepoints.</p>`,
 answers:['rollback to','rollback to savepoint','rollback to identifier'],placeholder:'SQL statement',
 hints:[{match:'release',msg:`That one erases exactly the savepoint you name. Which statement releases all that came later?`},{match:'^rollback$|commit',msg:`This ends the whole transaction. The question means one of the three statements that manage savepoints.`}],
 why:`<p><b>ROLLBACK TO.</b> It returns to the named savepoint and releases all savepoints that were set after it. There may be none of those, one, or many.</p>`,
 note:`COMMIT and ROLLBACK also release whatever savepoints exist. The question stands among the savepoint statements, and there ROLLBACK TO is the one that fits "zero, one, or many".`,
 idea:`<p>Going back to an earlier place makes the later places meaningless. If you return to page 10 of a draft and write anew, a bookmark on the old page 14 points to nothing.</p>`},
{id:'B9-5-6-3',sec:6,from:'book',label:'9.5.6 (3)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.5.6, question 3',ansFrom:'ours',
 prompt:`<p>A ___________ statement erases saved data for exactly one savepoint.</p>`,
 answers:['release savepoint'],placeholder:'SQL statement',
 hints:[{match:'rollback',msg:`Going back can release several savepoints at once. Which statement discards just the one that you name?`},{match:'^release$',msg:`Almost. RELEASE alone is an option of COMMIT that ends the session. Write the full statement.`}],
 why:`<p><b>RELEASE SAVEPOINT.</b> It discards the identifier and the data saved with it. The changes of the transaction itself are not touched.</p>`,
 idea:`<p>Removing a way back is not the same as going back. If you delete an old copy of your essay, the essay on the screen stays as it is.</p>`},
{id:'B9-5-6-4',sec:6,from:'book',label:'9.5.6 (4)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.5.6, question 4',ansFrom:'ours',
 prompt:`<p>A _________ statement reverses all changes made by a transaction.</p>`,
 answers:['rollback'],placeholder:'SQL statement',
 hints:[{match:'rollback to',msg:`This goes back only to a savepoint. The changes before the savepoint stay.`},{match:'release',msg:`This reverses nothing.`}],
 why:`<p><b>ROLLBACK.</b> The word "all" separates it from ROLLBACK TO. The whole transaction is taken back and is over, savepoints included.</p>`,
 idea:`<p>One small word changes the size of the step. ROLLBACK cancels the whole trip, while ROLLBACK TO brings you back to the last station and lets you travel on.</p>`},
{id:'B9-5-8-1',sec:6,from:'book',label:'9.5.8 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 9.5.8, question 1',ansFrom:'ours',
 prompt:`<p>Checkpoints.</p>`,
 st:[{t:`CHECKPOINT statement syntax is specified in the SQL standard.`,a:false,why:`Checkpoint syntax and procedures vary across databases.`,miss:{why:`The transaction statements such as COMMIT are standardized. How a database saves its blocks is its own affair.`,tag:'standard-or-not'}}],
 why:`<p>SQL Server and PostgreSQL have a CHECKPOINT statement, while MySQL has none and offers FLUSH statements that come close. A standard statement would be the same everywhere.</p>`,
 idea:`<p>A standard describes what users ask for, and less often how a machine keeps house. Every car has a steering wheel, but where you fill in the oil differs from model to model.</p>`},
{id:'B9-5-8-2',sec:6,from:'book',label:'9.5.8 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 9.5.8, question 2',ansFrom:'ours',
 prompt:`<p>Checkpoints.</p>`,
 st:[{t:`Checkpoints can be initiated either manually by the database administrator or automatically by the database.`,a:true,why:`Most databases do it automatically and also support manual checkpoints.`,miss:{why:`Automatic is the usual way, but the CHECKPOINT statement exists for doing it by hand.`,tag:'manual-or-automatic'}}],
 why:`<p>The database takes checkpoints regularly by itself, so that recovery never has to read too much of the log. An administrator can ask for an extra one, for example with CHECKPOINT in SQL Server.</p>`,
 idea:`<p>Doing something automatically does not forbid doing it by hand. Your editor saves every few minutes, and you still press Save before you pull the plug.</p>`},
{id:'B9-5-8-3',sec:6,from:'book',label:'9.5.8 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 9.5.8, question 3',ansFrom:'ours',
 prompt:`<p>Checkpoints.</p>`,
 st:[{t:`A dirty block is a block that has been corrupted and cannot be read.`,a:false,why:`It is a healthy block in main memory whose changes are not yet saved to storage media.`,miss:{why:`Dirty sounds like damaged, but it only means "changed and not yet saved".`,tag:'dirty-means-damaged'}}],
 why:`<p>When a transaction changes a block, it does so in main memory. Until the block is written to storage media, the two copies differ, and the one in memory is called dirty.</p>`,
 idea:`<p>Dirty describes a difference between two copies. A document with unsaved changes is in the same state, and saving it makes it clean again. A dirty read is something else: it is about data of an uncommitted transaction.</p>`},
{id:'B9-5-8-4',sec:6,from:'book',label:'9.5.8 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 9.5.8, question 4',ansFrom:'ours',
 prompt:`<p>Checkpoints.</p>`,
 st:[{t:`MySQL suspends processing during a checkpoint and restarts after a checkpoint record is written to the log.`,a:false,why:`MySQL uses fuzzy checkpoints, which go on processing while the blocks are saved.`,miss:{why:`This describes a normal checkpoint. MySQL saves dirty blocks in small batches while transactions keep running.`,tag:'fuzzy-vs-normal'}}],
 why:`<p>A normal checkpoint stops the transactions until all dirty blocks are saved. A fuzzy one does not, which keeps the database available, and MySQL takes this kind automatically.</p>`,
 idea:`<p>You can clean a shop after closing it or clean one shelf at a time while customers walk around. The second keeps the shop open, but if you are interrupted, it is harder to say what is done.</p>`},
{id:'B9-6-1-1',sec:6,from:'book',label:'Lab 9.6 a',kind:'written',code:true,form:'Original: written, SQL code',src:'Book lab 9.6.1',ansFrom:'ours',
 prompt:`<p>The lab uses the <code>actor</code> table of the Sakila database. Write the statements:</p><ol><li>Start a transaction.</li><li>Insert a new actor with first name 'VICTOR' and last name 'ROBERTS'.</li><li>Execute the following query:<pre class="code" data-lang="sql">SELECT first_name, last_name
FROM actor
WHERE last_name LIKE 'R%';</pre></li><li>Set a savepoint.</li><li>Delete the actor with last name 'ROBERTS'.</li><li>Execute the query of step 3.</li><li>Roll back to the savepoint.</li><li>Execute the query of step 3.</li><li>Commit the transaction.</li></ol><p>The actor Victor Roberts should appear in the result of steps 3 and 8 but not step 6.</p>`,
 model:`<pre class="code" data-lang="sql">START TRANSACTION;
INSERT INTO actor (first_name, last_name)
VALUES ('VICTOR', 'ROBERTS');
SELECT first_name, last_name FROM actor
WHERE last_name LIKE 'R%';
SAVEPOINT BeforeDelete;
DELETE FROM actor WHERE last_name = 'ROBERTS';
SELECT first_name, last_name FROM actor
WHERE last_name LIKE 'R%';
ROLLBACK TO BeforeDelete;
SELECT first_name, last_name FROM actor
WHERE last_name LIKE 'R%';
COMMIT;</pre>`,
 points:['START TRANSACTION comes first and COMMIT comes last','INSERT INTO actor names first_name and last_name with the values VICTOR and ROBERTS','SAVEPOINT with a name stands after the insert and the first query, and before the delete','DELETE FROM actor WHERE last_name = \'ROBERTS\'','ROLLBACK TO uses the same savepoint name, and it is not a plain ROLLBACK','The query runs three times: after the insert, after the delete, and after the rollback to the savepoint'],
 why:`<p>The savepoint is set after the insert, so going back to it cancels the delete and keeps the insert. A plain ROLLBACK in step 7 would remove Victor completely, and step 8 would not show him.</p>`,
 note:`The insert names only two columns, because in Sakila the other columns of <code>actor</code> receive their values by themselves. The savepoint name is free.`,
 idea:`<p>Where the savepoint stands decides what survives. If you add a room to a hotel plan, set the savepoint, and only then change its price, going back removes the new price and leaves the room.</p>`},
{id:'B9-6-1-2',sec:6,from:'book',label:'Lab 9.6 b',kind:'multi',form:'Converted: tick the boxes',src:'Book lab 9.6.1, the expected results',ansFrom:'ours',
 orig:'The actor Victor Roberts should appear in the result of steps 3 and 8 but not step 6.',
 prompt:`<p>In the lab, a transaction inserts Victor Roberts (step 2), queries (3), sets a savepoint (4), deletes him (5), queries (6), rolls back to the savepoint (7), queries (8) and commits (9). Tick every moment at which a query <b>of this session</b> shows him.</p>`,
 o:['Before step 2','After step 2','After step 5','After step 7','After step 9'],a:[1,3,4],
 miss:{0:{why:`He has not been inserted yet.`,tag:'savepoint-state'},1:{why:`A transaction sees its own changes, even before it commits.`,tag:'own-changes-visible'},2:{why:`The delete takes effect at once inside the transaction.`,tag:'own-changes-visible'},3:{why:`The savepoint was set while he was in the table, so going back brings him back.`,tag:'savepoint-state'},4:{why:`The commit saves what the transaction holds at the end, and the delete was cancelled.`,tag:'savepoint-state'}},
 why:`<p>The insert comes before the savepoint and the delete after it. Going back to the savepoint therefore cancels only the delete, and the commit makes the insert permanent.</p>`,
 idea:`<p>Visible in your session and saved for good are two different things. After step 2 you can see Victor, but a power failure at that moment would remove him.</p>`}
);

/* ================= Part B: extra questions ================= */
function ch9b_x(n,sec,o){return Object.assign({id:'X9B-'+n,sec:sec,from:'new',label:'X'+n,kind:'mcq',form:'Extra: multiple choice',src:'Written for this deck',ansFrom:'ours'},o)}

/* 1 Three kinds of failure */
QB.push(
ch9b_x(1,1,{
 prompt:`<p>T1 changes X from 5 to 8. All of main memory is then saved to storage media. T2 changes Y from 1 to 6 and commits. Now the operating system fails, and T1 has not committed. What must recovery do with the values on storage media?</p>`,
 o:['Leave X at 8 and set Y to 6','Set X back to 5 and leave Y at 1','Set X back to 5 and set Y to 6','Leave both, because the disk was not damaged'],a:2,
 miss:{0:{why:`Y is right. But the 8 belongs to a transaction that never committed, although it has reached the disk.`,tag:'on-disk-means-committed'},1:{why:`X is right. But T2 has committed, so its 6 must not be lost, even though it was only in memory.`,tag:'in-memory-means-uncommitted'},3:{why:`The disk is undamaged and still holds the wrong values, one too new and one too old.`,tag:'disk-is-right'}},
 why:`<p>At the failure the disk holds X = 8 and Y = 1. T1 is unfinished, so its change is taken back. T2 has committed, so its change is carried out again from the log. The disk is wrong in both directions.</p>`,
 idea:`<p>Whether a value has reached the disk and whether it is committed are two independent questions. A letter may be printed and still be a draft, and another may be approved but not printed yet.</p>`}),
ch9b_x(32,1,{
 prompt:`<p>Four accidents happen to four databases. Which one does the chapter call a storage media failure?</p>`,
 o:[`The network between the application and the database server breaks.`,`An attack on the server destroys the contents of its main memory.`,`One of two copies of a disk breaks, and the storage system uses the other.`,`The disk is full, and a transaction cannot store its new rows.`],a:0,
 miss:{1:{why:`What is lost is main memory, so this is a system failure, whoever caused it.`,tag:'failure-by-what-was-lost'},2:{why:`The database notices nothing, because the storage system switches by itself. There is no failure for the recovery system.`,tag:'redundant-copy-no-failure'},3:{why:`Only this one transaction has to be rolled back. The database itself is healthy, so it is a transaction failure.`,tag:'full-disk-transaction-failure'}},
 why:`<p>The disk of this server is healthy, but the database cannot be reached, and the chapter counts that as a storage media failure. In two of the other three a disk is involved, and still neither is one.</p>`,
 idea:`<p>The word disk in a question is a trap. Ask what was lost: one transaction, main memory, or the database itself.</p>`}),
ch9b_x(40,1,{
 prompt:`<p>T1 changes X and is then rolled back. Later the system fails. Before recovery begins, the disk still holds the value that T1 had written. How is this possible?</p>`,
 o:[`A rollback puts back only the values of transactions that have committed.`,`The changed block was saved before the rollback, and the old value was put back only in memory.`,`Blocks are saved only at a commit, so T1 must have committed before its rollback.`,`The rollback was not in the log, because a log holds only the changes of committed transactions.`],a:1,
 miss:{0:{why:`It is the other way round. A committed transaction can never be rolled back.`,tag:'rollback-after-commit'},2:{why:`The database may save main memory at any time, also in the middle of a transaction.`,tag:'save-without-commit'},3:{why:`The log holds every change and every rollback. It is needed to repair exactly this case.`,tag:'log-holds-everything'}},
 why:`<p>Saving a block and committing a transaction are independent. Here the block went to the disk too early, and the correction in memory was lost with the crash.</p>`,
 idea:`<p>A value on the disk does not prove a commit, and a commit does not prove that a value is on the disk. Recovery repairs this case by repeating the change and then its compensation record.</p>`}),
ch9b_x(33,1,{
 prompt:`<p>A storage system keeps two copies of all data. At 10:00 one copy breaks, and the system goes on with the other by itself. At 10:05 the operating system of the database server crashes. What does the recovery system have to do?</p>`,
 o:[`Handle a storage media failure first and a system failure afterwards`,`Handle one storage media failure, by bringing back a backup`,`Nothing, because the second copy holds all committed changes`,`Handle one system failure, with redo and then undo`],a:3,
 miss:{0:{why:`The first accident never reached the database. The storage system repaired it alone.`,tag:'redundant-copy-no-failure'},1:{why:`The database on the remaining copy can still be reached after the restart. Only main memory was lost.`,tag:'failure-by-what-was-lost'},2:{why:`Both copies receive only what was written to storage. Committed changes that were only in main memory are in neither of them.`,tag:'committed-vs-on-disk'}},
 why:`<p>The broken copy is no failure in the sense of the chapter, because the database noticed nothing. The crash empties main memory, so the log must be used to repeat the committed changes and to remove the unfinished ones.</p>`,
 idea:`<p>A second copy of the disk protects against a broken disk. It does not protect what had not reached the disk yet. For that there is only the recovery log.</p>`})
);

/* 2 The recovery log */
QB.push(
ch9b_x(5,2,{
 prompt:`<p>X is 9 and Y is 4 at the start. An update record shows the original value and then the new value, and an undo record shows the restored value. In one line of this log a single number is wrong. Which line is it?</p><pre class="code" data-lang="plain">1  start T1
2  update T1, X, 9, 6
3  start T2
4  update T2, Y, 4, 8
5  update T1, X, 6, 2
6  undo T1, X, 9
7  undo T1, X, 9
8  rollback T1</pre>`,
 o:['Line 6','Line 7','Line 5','Line 2'],a:0,
 miss:{1:{why:`Line 7 reverses the first update of T1, which changed X from 9. The 9 is right here.`,tag:'undo-order'},2:{why:`T1 finds the 6 that it wrote in line 2 and changes it to 2, so both numbers fit.`,tag:'original-vs-new'},3:{why:`X is 9 at the start, and line 5 continues with the 6, so both numbers fit.`,tag:'original-vs-new'}},
 why:`<p>The rollback reads backwards, so the first undo record belongs to line 5, the last update of T1. That update changed X from 6 to 2, and the restored value has to be 6. Only the next undo brings back the 9.</p>`,
 idea:`<p>Pair the records from the inside out, like brackets: the first undo with the last update, the second with the one before. If a lamp went from off to dim to bright, taking it back shows dim once more before it is off.</p>`}),
ch9b_x(6,2,{
 prompt:`<p>A transaction reads a row, inserts another row, changes that new row, and then rolls back. How many records does the log contain for this transaction, from its start to its end?</p>`,
 o:['4','5','6','7'],a:2,
 miss:{0:{why:`This leaves out the two compensation records. A rollback changes data, and the log must contain that too.`,tag:'one-undo-per-update'},1:{why:`This has one compensation record. Two changes were made, so two are reversed.`,tag:'one-undo-per-update'},3:{why:`This also counts the read. A read changes nothing, so none of the four kinds of record is written for it.`,tag:'reads-logged'}},
 why:`<p>There is one start record, an update record for the insert, an update record for the change, two compensation records, and one rollback record. That makes six.</p>`,
 idea:`<p>For a rolled-back transaction, count the changes twice and add two. With one update the number is 4, and with a commit in place of the rollback it would be 3.</p>`}),
ch9b_x(7,2,{
 prompt:`<p>The log contains these records, and then a checkpoint is taken. Which transactions does the checkpoint record list?</p>`,
 fig:ch9b_ql({X:1,Y:1,Z:1},'1 write X = 2;2 read Y;1 commit;3 write Y = 5;3 rollback;4 write Z = 7'),
 o:['T1, T2, T3 and T4','T2 and T4','T2, T3 and T4','T4 only'],a:1,
 miss:{0:{why:`This is everybody who has started. The record lists only those who are still active.`,tag:'checkpoint-lists-active'},2:{why:`T3 has a rollback record, so it has ended. Rolled back is finished, too.`,tag:'rollback-is-an-end'},3:{why:`T2 has written nothing yet, but it has started and not ended. That is all that active means.`,tag:'active-means-wrote'}},
 why:`<p>Look for a start without an end. T1 has a commit and T3 a rollback. T2 and T4 have neither, so they are active at the checkpoint.</p>`,
 idea:`<p>Match beginnings with endings. A borrowed book that was not even opened is still on loan until it comes back.</p>`}),
ch9b_x(8,2,{
 prompt:`<p>X is 5. T1 changes it to 8 and later to 3, and then rolls back. By mistake, a program reads the log <b>forward</b> while it restores the original values. What is X at the end?</p>`,
 o:['3','5','0','8'],a:3,
 miss:{0:{why:`This is the value before the rollback. Restoring does change X, only not to the right value.`,tag:'original-vs-new'},1:{why:`This is what the backward reading gives. Forward, 5 is restored first and then replaced.`,tag:'undo-order'},2:{why:`Nothing in the log says 0. A rollback restores the values that the records contain.`,tag:'rollback-means-zero'}},
 why:`<p>The first update record holds the original value 5, and the second one holds 8. Read forward, X becomes 5 and then 8. Read backward, it becomes 8 and then 5, and that is the value T1 found.</p>`,
 idea:`<p>With a single change, the direction makes no difference, so a test with one update would not find the mistake. Shoes and socks show the same: with only socks on, any order of undressing works.</p>`})
);

/* 3 Redo and undo */
QB.push(
ch9b_x(9,3,{
 prompt:`<p>X is 7 on storage media, and the log below begins at the last checkpoint, where no transaction was active. Then the system fails. Which values are written to X during redo, and which during undo?</p>`,
 fig:ch9b_ql({X:7},'save;1 write X = 5;1 rollback;2 write X = 3;2 commit;3 write X = 8;3 write X = 6;crash'),
 o:['Redo 3, then undo nothing','Redo 5, 7, 3, 8, 6, then undo 3','Redo 3, 8, 6, then undo 8, 3','Redo 5, 7, 3, 8, 6, then undo 8, 3'],a:3,
 miss:{0:{why:`This repeats only the committed work. The end result would be the same, but redo reads and applies every record.`,tag:'redo-commits-only'},1:{why:`T3 changed X twice, so two values are restored, one after the other.`,tag:'one-undo-per-update'},2:{why:`This leaves out T1, which was rolled back. That would save work, but it is simpler to process all records, and that is what is done.`,tag:'redo-skips-rolled-back'}},
 why:`<p>Redo goes forward and repeats everything: 5, the restored 7, then 3, 8 and 6. Only T3 has no end, so undo goes backward through its two updates and writes 8 and then 3.</p>`,
 idea:`<p>Redo first brings back the exact moment of the failure, with all its unfinished work, and only then does undo clean up. A film of an accident is also played to the end before anybody decides who has to pay.</p>`}),
ch9b_x(10,3,{
 prompt:`<p>The system fails at the end of this log. During redo, the recovery system keeps a list of active transactions. How many names does the list hold when it is at its <b>longest</b>?</p>`,
 fig:ch9b_ql({X:1,Y:1,Z:1},'1 write X = 2;2 write Y = 3;save;3 write Z = 4;1 commit;3 rollback;4 write X = 9;crash'),
 o:['3','1','4','2'],a:0,
 miss:{1:{why:`This is the shortest it gets. After T1 has committed and T3 has rolled back, only T2 is left for a moment.`,tag:'list-at-one-moment'},2:{why:`This counts every transaction of the log. By the time T4 starts, T1 and T3 have left the list.`,tag:'rollback-is-an-end'},3:{why:`This is the list in the checkpoint record, and also the list at the end. In between, T3 joins before T1 leaves.`,tag:'checkpoint-list-is-final'}},
 why:`<p>The list begins with T1 and T2 from the checkpoint, and start T3 makes it three. The commit of T1 and the rollback of T3 shorten it to T2 alone. Then T4 joins, so T2 and T4 remain and are undone.</p>`,
 idea:`<p>The list describes one moment, so it can grow and shrink many times. With "checkpoint T5, commit T5, start T6, start T7", it holds one name, then none, then one, then two.</p>`}),
ch9b_x(11,3,{
 prompt:`<p>The log below ends with a system failure. What are X, Y and Z after recovery?</p>`,
 fig:ch9b_ql({X:2,Y:4,Z:6},'1 write X = 4;save;2 write Y = 9;2 commit;1 write Z = 7;crash'),
 o:['X = 4, Y = 9 and Z = 6','X = 2, Y = 4 and Z = 6','X = 2, Y = 9 and Z = 6','X = 4, Y = 9 and Z = 7'],a:2,
 miss:{0:{why:`This stops the undo phase at the checkpoint. T1 also changed X before it, and the checkpoint saved that change.`,tag:'undo-stops-at-checkpoint'},1:{why:`T2 has committed, so its Y = 9 has to stay.`,tag:'commit-lost'},3:{why:`This is the state after redo. T1 is still on the list then, and undo is still to come.`,tag:'redo-is-the-end'}},
 why:`<p>Redo starts at the checkpoint and gives Y = 9 and Z = 7. T1 remains on the list, so undo reads backward, restores Z to 6, passes the checkpoint, and restores X to 2. At start T1 it is finished.</p>`,
 idea:`<p>The checkpoint limits the redo and not the undo. If a builder abandons a house, you must take down the walls from last month as well, even though they were inspected and photographed.</p>`}),
ch9b_x(12,3,{
 prompt:`<p>The system fails at the end of this log. Where does the undo phase stop reading?</p>`,
 fig:ch9b_ql({W:1,X:1,Y:1,Z:1},'1 write W = 2;1 commit;2 write X = 2;3 write Y = 2;save;4 write Z = 2;3 commit;crash'),
 o:['At the checkpoint','At start T4','At start T1','At start T2'],a:3,
 miss:{0:{why:`This is where redo began. T2 has a change before the checkpoint, and it must be reversed.`,tag:'undo-stops-at-checkpoint'},1:{why:`T4 is finished there, but T2 is still on the list.`,tag:'undo-stops-too-early'},2:{why:`This is the first line of the log. T1 has committed long ago, so nobody needs to go back that far.`,tag:'undo-reads-everything'}},
 why:`<p>After redo, T2 and T4 are on the list. Reading backward, the system meets start T4 first and takes T4 off, then goes past the checkpoint to start T2. Now the list is empty, and recovery is complete.</p>`,
 idea:`<p>Undo goes back to the start of the oldest open transaction. One transaction that stays open for a whole day can therefore make recovery long, even with a checkpoint every five minutes.</p>`}),
ch9b_x(13,3,{
 prompt:`<p>T1 and T3 are both unfinished when the system fails. Which records does the undo phase add to the log, in this order?</p>`,
 fig:ch9b_ql({X:5,Y:1,Z:3},'save;1 write X = 6;3 write Y = 2;1 write Z = 4;crash'),
 o:['undo T1, Z / undo T1, X / rollback T1 / undo T3, Y / rollback T3','undo T1, Z / undo T3, Y / rollback T3 / undo T1, X / rollback T1','undo T1, X / undo T3, Y / undo T1, Z / rollback T1 / rollback T3','undo T1, Z / undo T3, Y / undo T1, X / rollback T1 / rollback T3'],a:1,
 miss:{0:{why:`This finishes one transaction and then begins the next. The log is read backward once for all transactions on the list.`,tag:'undo-one-by-one'},2:{why:`This reads the log forward. The last change has to be reversed first.`,tag:'undo-order'},3:{why:`The rollback record is written as soon as the start record of that transaction is met, and start T3 stands after T1's update of X.`,tag:'rollback-record-late'}},
 why:`<p>Read the log from the end: the update of Z by T1, the update of Y by T3, start T3, the update of X by T1, start T1. Each update gives an undo record, and each start gives a rollback record at once.</p>`,
 idea:`<p>One walk through the log serves everybody. A postman does not visit all houses of one family first. He walks down the street once and leaves each letter where he passes.</p>`}),
ch9b_x(14,3,{
 prompt:`<p>The system fails at the end of this log. How many times does the <b>redo</b> phase write a value into the database?</p>`,
 fig:ch9b_ql({X:1,Y:1},'save;1 write X = 5;1 write Y = 6;1 rollback;2 write X = 8;2 commit;crash'),
 o:['5 times','3 times','1 time','9 times'],a:0,
 miss:{1:{why:`This counts the update records only. The two compensation records also write a value.`,tag:'redo-skips-undo-records'},2:{why:`This counts only the committed T2. Ignoring rolled-back transactions would be possible in principle, but it is not commonly done.`,tag:'redo-skips-rolled-back'},3:{why:`This also counts the start, commit and rollback records after the checkpoint. They change the list of active transactions and no data.`,tag:'records-without-writes'}},
 why:`<p>T1 has two updates and two compensation records, and T2 has one update. Each of the five sets a value. The work on T1 cancels itself out, but doing it is simpler than finding out that it can be skipped.</p>`,
 idea:`<p>A longer way can be the simpler one. If you copy a page with crossed-out words, copying every word and crossing the same ones out needs no thinking, while leaving them out means reading ahead.</p>`})
);

/* 4 Backups */
QB.push(
ch9b_x(15,4,{
 prompt:`<p>In a month of 720 hours, a database server runs without any fault. For 3.6 hours the network was down, and no program could reach the server. What was the availability of the database?</p>`,
 o:['100%','96.4%','99.5%','88%'],a:2,
 miss:{0:{why:`This is the view of the server. Availability is measured from the perspective of the user.`,tag:'availability-user-view'},1:{why:`This subtracts 3.6 from 100, as if hours were percent.`,tag:'availability-unit'},3:{why:`This divides 3.6 hours by 30 days. Both numbers must be in hours.`,tag:'availability-unit'}},
 why:`<p>The database could be used for 720 - 3.6 = 716.4 hours, and 716.4 / 720 = 0.995.</p>`,
 idea:`<p>High percentages hide real hours. With 99% you still lose 7.2 hours in such a month, and that is why a stock exchange asks for something close to 100%.</p>`}),
ch9b_x(34,4,{
 prompt:`<p>A company makes a cold backup every night and keeps the recovery log on the same disk as the database. It can accept some hours without the database, but no committed transaction may be lost if this disk is destroyed. Which single change is enough?</p>`,
 o:[`Make the cold backup every hour and not every night`,`Keep the recovery log on another storage medium`,`Take a checkpoint after every commit`,`Keep the nightly backup on the database disk as well`],a:1,
 miss:{0:{why:`Then less is lost, but everything that was committed after the last copy is still gone together with the log.`,tag:'backup-without-log'},2:{why:`A checkpoint brings memory to the disk of the database, and this is the disk that is destroyed.`,tag:'checkpoint-same-disk'},3:{why:`Then one accident would destroy the database, the log and the copy.`,tag:'one-accident-destroys-both'}},
 why:`<p>After the accident the last copy is brought back, and the log brings it up to date with everything that was committed later. This works only if the log has survived. The hours it takes are acceptable here.</p>`,
 idea:`<p>The backup gives an old state, and the log gives the way from there to the last commit. A hot backup would shorten the interruption, but this company did not ask for that.</p>`}),
ch9b_x(17,4,{
 prompt:`<p>A cold backup is made at 00:00, 06:00, 12:00 and 18:00. Copying a backup into place takes 20 minutes, and processing the log takes 5 minutes for each hour of work. The storage media fail at 17:00. How long is the database unavailable? Ignore everything else.</p>`,
 o:['45 minutes','25 minutes','105 minutes','50 minutes'],a:0,
 miss:{1:{why:`This is the log alone. The backup has to be copied first.`,tag:'copy-time-forgotten'},2:{why:`This processes the log from 00:00. The latest backup is the one from 12:00.`,tag:'latest-backup'},3:{why:`This takes six hours of log, the distance between two backups. Only five hours have passed since 12:00.`,tag:'latest-backup'}},
 why:`<p>The latest backup is from 12:00, so five hours of log follow it. The copy takes 20 minutes and the log 5 x 5 = 25 minutes, together 45.</p>`,
 idea:`<p>Making backups more often shortens the second part and leaves the first as it is. With a backup every hour the wait would be 25 minutes at most, but each backup pauses the transactions.</p>`}),
ch9b_x(35,4,{
 prompt:`<p>A database has a hot backup. By mistake an employee deletes 500 correct rows and commits. An hour later the mistake is noticed. How does the second database help?</p>`,
 o:[`It takes over, because the 500 rows are still in it.`,`It rolls the delete back, because it still has the original values.`,`It starts the undo phase, which removes changes that should not have happened.`,`Not at all, because it has applied the same delete from the log.`],a:3,
 miss:{0:{why:`It is only a moment behind the first one, not an hour.`,tag:'hot-follows-everything'},1:{why:`The delete has been committed, and a committed transaction can never be rolled back.`,tag:'rollback-after-commit'},2:{why:`The undo phase removes changes of transactions that never ended. This one has committed, and the database cannot know that it was a mistake.`,tag:'undo-only-unfinished'}},
 why:`<p>The first database sends all its log records, and the second applies them a moment later, the wrong ones like the right ones. After an hour both have lost the rows.</p>`,
 idea:`<p>A hot backup protects against the loss of a database, not against a wrong command. Last night's cold copy would still contain the 500 rows.</p>`}),
ch9b_x(36,4,{
 prompt:`<p>Three companies lose the disk with their database. The first has a storage system with two copies, the second a cold backup, and the third a hot backup. All three were busy with transactions at that moment, and the recovery logs are safe on other media. Where must log records be processed before the work can go on?</p>`,
 o:[`Only with the cold backup, because the second database of a hot backup is complete`,`Only with the hot backup, because a cold backup is a copy of the whole database`,`With the cold and with the hot backup`,`With all three, because each of them lost a disk`],a:2,
 miss:{0:{why:`The second database is a moment behind. It handles the last few records before it takes over.`,tag:'cold-vs-hot'},1:{why:`The copy is whole, but it is old. The log brings it up to date.`,tag:'cold-vs-hot'},3:{why:`The storage system switches to its good copy by itself, and the database does not even notice.`,tag:'redundant-copy-no-failure'}},
 why:`<p>A cold copy needs the log for everything that came after it, and a hot second database needs it for the last moment. The second copy of a storage system is always as new as the first, so nothing is missing.</p>`,
 idea:`<p>Both backup techniques use the log, and what separates them is how much of it is still waiting. That is the difference between hours and seconds.</p>`})
);

/* 5 Transactions in SQL */
QB.push(
ch9b_x(20,5,{
 prompt:`<p>Sessions P and Q are both open, with the level READ COMMITTED. In session Q, the administrator runs the statement below. Then Q runs a transaction, P runs a transaction, and P disconnects, connects again and runs another one. Which levels do these three transactions have, in this order?</p><pre class="code" data-lang="sql">SET GLOBAL TRANSACTION
ISOLATION LEVEL SERIALIZABLE;</pre>`,
 o:['SERIALIZABLE, READ COMMITTED, SERIALIZABLE','READ COMMITTED, READ COMMITTED, SERIALIZABLE','SERIALIZABLE, SERIALIZABLE, SERIALIZABLE','READ COMMITTED, READ COMMITTED, READ COMMITTED'],a:1,
 miss:{0:{why:`Q ran the statement, but Q is an existing session as well, and GLOBAL does not touch those.`,tag:'global-changes-own-session'},2:{why:`Global sounds as if it reached everybody at once. It holds only for sessions that begin later.`,tag:'global-reaches-open-sessions'},3:{why:`When P connects again, a new session begins, and it takes the new global level.`,tag:'reconnect-is-new-session'}},
 why:`<p>GLOBAL sets the level for subsequent sessions and leaves existing ones alone, including the one that ran it. So only P's transaction after the new connection is SERIALIZABLE.</p>`,
 idea:`<p>A new house rule may hold for new guests only. If the hotel raises the price at noon, those who are already in their rooms pay the old one, and so does the manager who lives there.</p>`}),
ch9b_x(21,5,{
 prompt:`<p>One session runs these statements. Which isolation levels do transactions A, B and C have?</p><pre class="code" data-lang="sql">SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
START TRANSACTION;
...                -- transaction A
COMMIT AND CHAIN;
...                -- transaction B
COMMIT;
START TRANSACTION;
...                -- transaction C
COMMIT;</pre>`,
 o:['A: SERIALIZABLE, B: REPEATABLE READ, C: REPEATABLE READ','A: SERIALIZABLE, B: SERIALIZABLE, C: SERIALIZABLE','A: REPEATABLE READ, B: SERIALIZABLE, C: REPEATABLE READ','A: SERIALIZABLE, B: SERIALIZABLE, C: REPEATABLE READ'],a:3,
 miss:{0:{why:`A setting without a scope word is for one transaction, that is true. But AND CHAIN gives the new transaction the level of the one before.`,tag:'chain-keeps-level'},1:{why:`C is not chained to B, so it goes back to the session level.`,tag:'next-transaction-only'},2:{why:`The setting without a scope word counts for the next transaction, and that is A.`,tag:'next-transaction-only'}},
 why:`<p>A gets the single setting. B is started by AND CHAIN, and its level is the same as that of the prior transaction. After the plain COMMIT the chain is broken, so C takes the session level.</p>`,
 idea:`<p>AND CHAIN hands on two things, an open transaction and its level. If every COMMIT of a session said AND CHAIN, one single setting at the top would last to the end.</p>`}),
ch9b_x(37,5,{
 prompt:`<p>Autocommit is ON, and the table is empty. Which rows are stored at the end?</p><pre class="code" data-lang="sql">START TRANSACTION;
INSERT row 1;
COMMIT AND CHAIN;
INSERT row 2;
INSERT row 3;
ROLLBACK;
INSERT row 4;
ROLLBACK;</pre>`,
 o:[`1, 2, 3 and 4`,`1 only`,`1 and 4`,`1, 3 and 4`],a:2,
 miss:{0:{why:`This lets autocommit save rows 2 and 3. But AND CHAIN has opened a transaction, and in it nothing is committed by itself.`,tag:'chain-opens-transaction'},1:{why:`Row 4 comes after the end of the second transaction. Autocommit counts again and saves it at once, before the last ROLLBACK.`,tag:'autocommit-on'},3:{why:`Rows 2 and 3 belong to the same transaction. The rollback takes both or neither.`,tag:'chain-opens-transaction'}},
 why:`<p>Row 1 is committed, and AND CHAIN starts the next transaction at once. It holds rows 2 and 3, and the first ROLLBACK removes them. No transaction is open after that, so row 4 is committed alone, and the last ROLLBACK finds nothing to take back.</p>`,
 idea:`<p>The same word ROLLBACK stands here twice, and only one of them does something. What it can take back depends on whether a transaction is open, and AND CHAIN opens one without writing START.</p>`}),
ch9b_x(23,5,{
 prompt:`<p>The table is empty at the start. Which rows are stored at the end, with autocommit OFF and with autocommit ON?</p><pre class="code" data-lang="sql">INSERT row a;
INSERT row b;
COMMIT;
INSERT row c;
ROLLBACK;
INSERT row d;
COMMIT;</pre>`,
 o:['OFF: a, b and d. ON: a, b, c and d.','OFF: a, b, c and d. ON: a, b and d.','OFF: a, b and d. ON: a, b and d.','OFF: d. ON: a, b, c and d.'],a:0,
 miss:{1:{why:`The two are swapped. With ON, each INSERT commits immediately, so the ROLLBACK comes too late.`,tag:'autocommit-swapped'},2:{why:`This is right for OFF. With ON, row c has been committed before the ROLLBACK is reached.`,tag:'rollback-after-autocommit'},3:{why:`The first COMMIT has saved a and b. A later ROLLBACK does not reach behind a commit.`,tag:'rollback-too-far'}},
 why:`<p>With OFF, a and b are one transaction that commits, c is rolled back, and d is committed. With ON, all four commit at once, and the ROLLBACK finds no open transaction with changes.</p>`,
 idea:`<p>A ROLLBACK can take back only what is still open. Under autocommit ON, a person who types DELETE without START TRANSACTION and then ROLLBACK is left without the rows.</p>`}),
ch9b_x(24,5,{
 prompt:`<p>Autocommit is ON, and the table <code>Guest</code> is empty. What exists after these statements?</p><pre class="code" data-lang="sql">START TRANSACTION;
INSERT row a INTO Guest;
CREATE TABLE Room (...);
INSERT row b INTO Guest;
ROLLBACK;</pre>`,
 o:['The table Room, and no row in Guest','Row a and the table Room','Row a, row b and the table Room','Neither of the rows, and no table Room'],a:2,
 miss:{0:{why:`CREATE TABLE acts as if a COMMIT were executed <b>before</b> it as well, and that saves row a.`,tag:'ddl-commits-before'},1:{why:`The transaction ended at CREATE TABLE. Row b is a separate statement after that, so it autocommits.`,tag:'ddl-ends-transaction'},3:{why:`This would be right if everything were still one transaction. CREATE TABLE always commits immediately.`,tag:'ddl-can-roll-back'}},
 why:`<p>CREATE TABLE behaves as if a COMMIT stood before and after it. The first one saves row a and ends the transaction that START TRANSACTION began. Row b then stands outside any transaction and commits by itself, so the ROLLBACK has nothing left to undo.</p>`,
 idea:`<p>A data definition statement in the middle of a transaction cuts it in two. DROP INDEX does it, and so does ANALYZE TABLE, although it looks harmless. Run such statements before the transaction begins.</p>`}),
ch9b_x(25,5,{
 prompt:`<p>Which changes are stored at the end?</p>`,
 fig:ch9b_qbd(['START TRANSACTION;','UPDATE 1;','COMMIT AND CHAIN;','UPDATE 2;','ROLLBACK;','UPDATE 3;','ROLLBACK;'],'ON'),
 o:['UPDATE 1 only','UPDATE 1 and UPDATE 3','UPDATE 1, UPDATE 2 and UPDATE 3','None of them'],a:1,
 miss:{0:{why:`The first ROLLBACK has no AND CHAIN, so no transaction is open when UPDATE 3 runs. It commits at once.`,tag:'chain-lasts-for-ever'},2:{why:`AND CHAIN has opened a transaction for UPDATE 2, and the ROLLBACK takes it back.`,tag:'chain-starts-new'},3:{why:`UPDATE 1 is committed by COMMIT AND CHAIN, and a rollback cannot reach it any more.`,tag:'rollback-too-far'}},
 why:`<p>UPDATE 1 is committed. UPDATE 2 is in the chained transaction and is rolled back. After that autocommit is in charge again, so UPDATE 3 is saved immediately, and the last ROLLBACK comes too late.</p>`,
 idea:`<p>AND CHAIN works once, for the statement it stands in. If you wanted a new transaction after the ROLLBACK as well, you would write ROLLBACK AND CHAIN.</p>`})
);

/* 6 Savepoints and checkpoints */
QB.push(
ch9b_x(26,6,{
 prompt:`<p>Autocommit is ON, and the table holds rows 1 and 2. Which rows does it hold at the end?</p><pre class="code" data-lang="sql">START TRANSACTION;
INSERT row 3;
SAVEPOINT P;
INSERT row 4;
ROLLBACK TO P;
INSERT row 5;
ROLLBACK;
INSERT row 6;</pre>`,
 o:['1, 2, 3 and 6','1, 2, 3, 5 and 6','1 and 2','1, 2 and 6'],a:3,
 miss:{0:{why:`This lets the plain ROLLBACK stop at savepoint P. It goes back to the start of the transaction and takes row 3 as well.`,tag:'rollback-stops-at-savepoint'},1:{why:`This lets ROLLBACK TO P end the transaction. It goes on, so row 5 is in it and is taken back too.`,tag:'rollback-to-ends'},2:{why:`Row 6 comes after the end of the transaction. It commits by itself.`,tag:'autocommit-on'}},
 why:`<p>ROLLBACK TO P removes row 4 and leaves the transaction open with row 3 in it. Row 5 joins, and then the plain ROLLBACK cancels the whole transaction. Row 6 stands alone and is saved at once.</p>`,
 idea:`<p>Until the commit, a savepoint protects nothing. If you mark a good place in a draft and then throw the whole draft away, the marked part goes with it.</p>`}),
ch9b_x(38,6,{
 prompt:`<p>The table is empty. Which rows are stored at the end?</p><pre class="code" data-lang="sql">START TRANSACTION;
INSERT row 1;
SAVEPOINT A;
INSERT row 2;
SAVEPOINT B;
INSERT row 3;
RELEASE SAVEPOINT A;
ROLLBACK TO B;
COMMIT;</pre>`,
 o:[`1 and 2`,`1 only`,`1, 2 and 3`,`None`],a:0,
 miss:{1:{why:`This lets RELEASE go back to A. It only deletes the mark and changes no data.`,tag:'release-goes-back'},2:{why:`This assumes that B disappeared together with A. RELEASE deletes one mark, and B is still there.`,tag:'release-deletes-one'},3:{why:`ROLLBACK TO does not end the transaction and does not undo all of it. The COMMIT saves what is left.`,tag:'rollback-to-vs-rollback'}},
 why:`<p>RELEASE SAVEPOINT A forgets the mark A and nothing else. ROLLBACK TO B then takes back what came after B, which is row 3. Rows 1 and 2 are still in the transaction, and the COMMIT saves them.</p>`,
 idea:`<p>The two statements treat the later marks differently. ROLLBACK TO A would have released B as well, and RELEASE SAVEPOINT A leaves it alone.</p>`}),
ch9b_x(28,6,{
 prompt:`<p>Autocommit is ON, and the table is empty. Which actors are stored at the end?</p><pre class="code" data-lang="sql">INSERT actor A;
START TRANSACTION;
INSERT actor B;
SAVEPOINT S;
DELETE actor A;
ROLLBACK TO S;
COMMIT AND CHAIN;
DELETE actor B;
ROLLBACK;</pre>`,
 o:['Only A','Only B','A and B','Neither'],a:2,
 miss:{0:{why:`The last ROLLBACK takes back only the chained transaction. B was committed before that.`,tag:'rollback-too-far'},1:{why:`The delete of A came after savepoint S, so ROLLBACK TO S brought A back.`,tag:'savepoint-vs-start'},3:{why:`Both deletes were made inside open transactions, and both were taken back.`,tag:'chain-starts-new'}},
 why:`<p>A is committed by autocommit. In the transaction, the delete of A is cancelled by ROLLBACK TO S, and COMMIT AND CHAIN saves B. The new transaction deletes B and rolls back, so both remain.</p>`,
 idea:`<p>For each delete, look for the statement that decides about it. If the words AND CHAIN were missing here, the delete of B would commit at once and only A would be left.</p>`}),
ch9b_x(29,6,{
 prompt:`<p>In MySQL, a transaction runs these statements, and nothing else is saved in between. Then the power fails. What had reached the storage media?</p><pre class="code" data-lang="sql">START TRANSACTION;
UPDATE A ...;
FLUSH TABLES;
UPDATE B ...;
FLUSH LOGS;</pre>`,
 o:['The new A and the new B, and the log records of both','The new A, and the log records of A and B','The new A, and the log record of B only','The log records of A and B, and a checkpoint record'],a:1,
 miss:{0:{why:`FLUSH TABLES ran before B was changed, so the block of B was still dirty in main memory.`,tag:'flush-order'},2:{why:`The log record of A was also still unsaved. FLUSH LOGS writes all unsaved log records.`,tag:'flush-logs-all'},3:{why:`The block of A was saved by FLUSH TABLES. And FLUSH statements write no checkpoint record.`,tag:'flush-vs-checkpoint'}},
 why:`<p>FLUSH TABLES writes the dirty blocks that exist at that moment, and this is only A. FLUSH LOGS then writes every log record that is still in memory, which are the records of A and of B.</p>`,
 idea:`<p>Blocks and log records are saved separately, each by its own statement, and only as they are at that moment. If FLUSH TABLES came last, both blocks would be saved, and still there would be no checkpoint record.</p>`}),
ch9b_x(39,6,{
 prompt:`<p>In MySQL an administrator runs FLUSH LOGS and then FLUSH TABLES, and nobody else is working in the meantime. How does the result differ from a checkpoint?</p>`,
 o:[`There is no difference, because the two statements are the two halves of a checkpoint.`,`The dirty blocks are still only in memory, because FLUSH saves only log records.`,`The open transactions are committed, which a checkpoint would not do.`,`The same data is on the disk, but the log has no record that says so.`],a:3,
 miss:{0:{why:`They save the same things, but a checkpoint does a third thing as well. It writes a checkpoint record into the log.`,tag:'flush-no-record'},1:{why:`FLUSH LOGS saves the log records, and FLUSH TABLES saves the dirty blocks.`,tag:'flush-logs-vs-tables'},2:{why:`Bringing data to the disk is not a commit. This holds for FLUSH as it does for a checkpoint.`,tag:'checkpoint-is-not-commit'}},
 why:`<p>A checkpoint saves the log records, saves the dirty blocks, and writes a checkpoint record. The two statements do the first two. Without the record, recovery does not learn from the log that it could begin here.</p>`,
 idea:`<p>The record is what makes a checkpoint useful after a crash. It tells recovery where to start reading, and it names the transactions that were active at that moment.</p>`}),
ch9b_x(41,6,{
 prompt:`<p>A transaction changes row 1, sets savepoint S and changes row 2. Then the database takes a checkpoint. After that the transaction runs ROLLBACK TO S, changes row 3 and commits. The power fails immediately after the commit. Which of its changes are there after recovery?</p>`,
 o:[`Rows 1 and 3`,`Rows 1, 2 and 3`,`Row 1 only`,`None of them`],a:0,
 miss:{1:{why:`The checkpoint did bring the change of row 2 to the disk, but the later ROLLBACK TO took it back. A checkpoint does not make a change final.`,tag:'checkpoint-is-not-commit'},2:{why:`ROLLBACK TO does not end the transaction. Row 3 belongs to it and was committed.`,tag:'rollback-to-vs-rollback'},3:{why:`The commit came before the failure. Its log records are safe, so redo repeats the changes even if the disk never received them.`,tag:'committed-vs-on-disk'}},
 why:`<p>What came after S was taken back, so row 2 is out. Rows 1 and 3 belong to a transaction that committed. Redo brings the data on the disk to this state.</p>`,
 idea:`<p>Three points in time look alike here. The savepoint decides what the transaction takes back, the commit decides what is final, and the checkpoint decides only where recovery begins to read.</p>`})
);
