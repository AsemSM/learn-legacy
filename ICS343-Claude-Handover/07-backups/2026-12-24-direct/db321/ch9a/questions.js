/* ICS 321 Chapter 9A: practice questions (docs/BRIEF-NEW-CHAPTER.md section 5.6). Part A: the printed activities, ids B9-*.
   Part B: extra questions, ids X9A-*. The book prints no answers: every key was worked out from the chapter's own definitions,
   and _verify/check.js runs the schedules and locks and compares.
   Sections, in book order:
     1 Transactions and ACID (9.1, up to the ACID properties)
     2 Dirty, nonrepeatable and phantom reads, and actions outside the database (rest of 9.1)
     3 Conflicts, equivalent and serializable schedules (9.2, first half)
     4 Isolation levels, and strict, cascading and nonrecoverable schedules (9.2, second half)
     5 Locks and two-phase locking (9.3, first half)
     6 Deadlock and snapshot isolation (9.3, second half)
   Figures are plain data for the db-tx system. The blocks of a table are drawn with db-kit, because the scope figure of db-tx would show the lock. */
var QB_INFO={title:'Book questions',chapter:'Chapter 9A',skipped:'Left out: level 2 of challenge activity 9.1.1 and levels 2 to 4 of challenge activity 9.3.1, which the printed book does not show.'};

/* '1 read X;2 write X' becomes the operations of T1 and T2 */
function ch9a_ops(s){return s.split(';').map(function(x){x=x.trim();return 'T'+x.charAt(0)+': '+x.slice(2)})}
function ch9a_s(init,s,x){return Object.assign({sys:'db-tx',kind:'schedule',init:init||{},ops:ch9a_ops(s)},x||{})}
function ch9a_c(init,list){return {sys:'db-tx',kind:'compare',init:init,schedules:list.map(function(p){return {label:p[0],ops:ch9a_ops(p[1])}})}}
/* the blocks of a table, one data table for each block */
function ch9a_b(cols,blocks){return {sys:'db-kit',kind:'rows',tables:blocks.map(function(b,i){return {name:'Block '+(i+1),cols:cols,pk:[cols[0]],rows:b}})}}

var TB9A={
 anim:ch9a_c({X:9,Y:4,Z:0},[
  ['Conflicting Schedule','2 read Y;2 X = Y + 2;2 write X;1 read X;1 Z = X / 3;1 write Z;1 commit;2 commit'],
  ['Schedule','1 read X;1 Z = X / 3;1 write Z;1 commit;2 read Y;2 X = Y + 2;2 write X;2 commit'],
  ['Equivalent Schedule','2 read Y;1 read X;1 Z = X / 3;1 write Z;1 commit;2 X = Y + 2;2 write X;2 commit']]),
 types:ch9a_c({X:16,Y:0},[
  ['First','1 read X;1 Y = X + 4;1 write Y;1 commit;2 read X;2 X = X / 8;2 write X;2 commit'],
  ['Second','1 read X;1 Y = X + 4;2 read X;2 X = X / 8;2 write X;1 write Y;1 commit;2 commit'],
  ['Third','1 read X;1 X = X + 4;2 read X;2 X = X / 8;2 write X;1 write X;1 commit;2 commit']]),
 chal:ch9a_c({X:2,Y:8,Z:0},[
  ['Schedule A','1 read Y;1 X = Y + 4;1 write X;2 read X;2 Z = X * 2;2 write Z;1 commit;2 commit'],
  ['Schedule B','2 read X;2 Z = X * 2;2 write Z;2 commit;1 read Y;1 X = Y + 4;1 write X;1 commit'],
  ['Schedule C','1 read Y;2 read X;2 Z = X * 2;1 X = Y + 4;2 write Z;2 commit;1 write X;1 commit']]),
 cycle:ch9a_s({X:1,Y:100,Z:1},'1 read X;2 read Y;3 read Z;1 Y = X + 2;1 write Y;2 Z = Y / 100;2 write Z;3 X = Z * 89;3 write X;1 commit;2 commit;3 commit'),
 country:ch9a_b(['CountryID','CountryName','Capital','IndepYear','Continent'],[[[300,'Greece','Athens',1821,'Europe'],[222,'El Salvador','San Salvador',1821,'NAmerica'],[4,'Afghanistan','Kabul',1919,'Asia']],
   [[566,'Nigeria','Abuja',1960,'Africa'],[348,'Hungary','Budapest',1989,'Europe'],[795,'Turkmenistan','Ashgabat',1991,'Asia']],
   [[414,'Kuwait','Kuwait City',1961,'Asia'],[430,'Liberia','Monrovia',1847,'Africa'],[44,'Bahamas','Nassau',1973,'NAmerica']]])
};
var ch9a_acid=['Isolated','Atomic','Consistent','Durable'],ch9a_kinds=['Serializable schedule','Serial schedule','Non-serializable schedule'];

/* compare accepts only schedules of the same transactions. In 9.2.4 the third one writes X and not Y, so judge draws them side by side. */
TB9A.types.kind='judge';

/* ================= Part A: the printed activities ================= */
/* ---------- 9.1.2 Transactions, 9.1.3 ACID ---------- */
QB.push(
{id:'B9-1-2-1',sec:1,from:'book',label:'9.1.2 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.1.2, question 1',ansFrom:'ours',
 prompt:`<p>How many SQL statements must be in one transaction?</p>`,
 o:['Exactly one','At least one','At least two'],a:1,
 miss:{0:{why:`One statement can be a whole transaction, but many transactions need more. The transfer of money needs two.`,tag:'one-statement-only'},2:{why:`The transfer example has two steps, but that is only an example. A single UPDATE can also be a transaction.`,tag:'example-as-rule'}},
 why:`<p>A transaction is a sequence of operations that is completed or rejected as a whole. A sequence of one still fits, so there is a minimum of one and no maximum.</p>`,
 idea:`<p>The number of statements comes from the job. Raising one price is one statement, while moving a book from one library branch to another is two, and both jobs are single transactions.</p>`},
{id:'B9-1-2-2',sec:1,from:'book',label:'9.1.2 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.1.2, question 2',ansFrom:'ours',
 prompt:`<p>After a transaction commits, the transaction can be rolled back:</p>`,
 o:['Always','Sometimes','Never'],a:2,
 miss:{0:{why:`This is true before the commit. Until then, every change can still be reversed.`,tag:'before-vs-after-commit'},1:{why:`There is no special case. If a committed transaction could be reversed now and then, nobody could rely on a commit.`,tag:'commit-is-final'}},
 why:`<p>Commit means that the complete results are saved for good. The database has given its promise, and durability is the name of that promise.</p>`,
 idea:`<p>A wrong commit is repaired by a new transaction and not by a rollback. If a shop charged 80 instead of 60 and committed, it writes a second transaction that pays back 20.</p>`},
{id:'B9-1-2-3',sec:1,from:'book',label:'9.1.2 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.1.2, question 3',ansFrom:'ours',
 prompt:`<p>After a rollback, the database restarts a transaction:</p>`,
 o:['Always','Sometimes','Never'],a:1,
 miss:{0:{why:`A transaction that pays into a deleted account would fail again at every new try, so it is not repeated for ever.`,tag:'temporary-vs-persistent'},2:{why:`Some failures pass quickly, for example a network that is lost for a second. Then a new try makes sense.`,tag:'temporary-vs-persistent'}},
 why:`<p>It depends on the failure. If the cause is temporary, the database tries the transaction again. If the cause will stay, it kills the transaction permanently.</p>`,
 idea:`<p>Ask whether a second try could end differently. A busy phone line is worth another call, but a number that no longer exists is not.</p>`},
{id:'B9-1-3-1',sec:1,from:'book',label:'9.1.3',kind:'fill',form:'Original: match',src:'Book activity 9.1.3',ansFrom:'ours',
 prompt:`<p>Each example violates an ACID property. Match the property with the violation.</p>`,
 parts:[
  {label:'A transaction increases all employee salaries by 10%. Due to a system failure, increases for only half of the employees are written to the database.',sel:ch9a_acid,a:1,miss:{0:{why:`No second transaction is mentioned, and isolation is always about at least two.`,tag:'acid-isolated'},2:{why:`The trouble starts earlier. The work was stopped in the middle, and no particular rule about salaries is named.`,tag:'acid-atomic-consistent'},3:{why:`Durable protects work that was committed. This transaction never got that far.`,tag:'acid-durable-needs-commit'}}},
  {label:'A transaction saves a row with a foreign key. The foreign key is not NULL and does not match any values of the corresponding primary key.',sel:ch9a_acid,a:2,miss:{0:{why:`One transaction does this alone, without anybody disturbing it.`,tag:'acid-isolated'},1:{why:`The transaction did everything it wanted to do. What it did is against a rule.`,tag:'acid-atomic-consistent'},3:{why:`The row is saved and stays saved. The problem is what it contains.`,tag:'acid-durable-needs-commit'}}},
  {label:'Two transactions running in parallel reserve the same seat for different passengers.',sel:ch9a_acid,a:0,miss:{1:{why:`Each of the two transactions was completed as a whole.`,tag:'acid-atomic-consistent'},2:{why:`A rule about seats is broken in the end, but it happened because the two ran at the same time and did not see each other.`,tag:'cause-vs-result'},3:{why:`Nothing that was committed has disappeared.`,tag:'acid-durable-needs-commit'}}},
  {label:'A transaction withdraws $500 from account A and deposits $500 in account B. The withdrawal and deposit are written in the database, but due to a disk drive failure, the information is permanently lost.',sel:ch9a_acid,a:3,miss:{0:{why:`Only one transaction is in the story.`,tag:'acid-isolated'},1:{why:`Both halves were written, so nothing was left half done. They were lost afterwards.`,tag:'acid-atomic-durable'},2:{why:`The two amounts agree, so no rule was broken when the transaction ended.`,tag:'acid-atomic-consistent'}}}],
 why:`<p>Look at what went wrong in each story: work that stopped halfway is about atomic, a broken rule is about consistent, two transactions in each other's way are about isolated, and finished work that is lost is about durable.</p>`,
 idea:`<p>The moment of the failure separates two of them. If the power fails while a hotel booking is half written, atomic is in danger. If it fails after the booking was confirmed, durable is.</p>`},
{id:'B9-1-C1',sec:1,from:'book',label:'C 9.1.1',kind:'fill',form:'Original: match',src:'Book challenge activity 9.1.1, level 1',ansFrom:'ours',
 prompt:`<p>Select the ACID property violated in each example.</p>`,
 parts:[
  {label:'(a) A transaction updates all accounts with a BalanceAmount of NULL to 0. The updates are written in the database, but due to a drive failure, the information is permanently lost.',sel:ch9a_acid,a:3,miss:{0:{why:`There is no other transaction here.`,tag:'acid-isolated'},1:{why:`All the updates were written, so the transaction was not cut in half.`,tag:'acid-atomic-durable'},2:{why:`Changing NULL to 0 breaks no rule.`,tag:'acid-atomic-consistent'}}},
  {label:'(b) A transaction updates an account with a foreign key. The foreign key does not match any values of the corresponding primary key and is not NULL.',sel:ch9a_acid,a:2,miss:{0:{why:`A single transaction makes this mistake by itself.`,tag:'acid-isolated'},1:{why:`The update was carried out completely.`,tag:'acid-atomic-consistent'},3:{why:`The wrong value is stored safely. Durable does not ask whether a value is right.`,tag:'acid-durable-needs-commit'}}},
  {label:'(c) A transaction removes expired subscriptions. Removes for only half of the subscriptions are written to the database due to a system failure.',sel:ch9a_acid,a:1,miss:{0:{why:`The system failed. No second transaction came in between.`,tag:'acid-isolated'},2:{why:`The word that decides is "half". The transaction should have done all of it or nothing.`,tag:'acid-atomic-consistent'},3:{why:`Durable speaks about committed work, and this work was still going on.`,tag:'acid-atomic-durable'}}},
  {label:"(d) Transaction 1 slowly updates account A's balance by a complex algorithm that reads the balance. Transaction 2 quickly withdraws 5 from account A's balance. Transaction 2 starts before 1 finishes.",sel:ch9a_acid,a:0,miss:{1:{why:`Both transactions run to their end.`,tag:'acid-atomic-consistent'},2:{why:`The balance may well come out wrong, but the reason is that transaction 2 worked in the middle of transaction 1.`,tag:'cause-vs-result'},3:{why:`The withdrawal of 5 may disappear, but another transaction overwrites it, and no failure is involved.`,tag:'overwritten-vs-lost'}}}],
 why:`<p>In (d), transaction 1 calculates with a balance that is no longer true once 5 has been taken out, so the two disturb each other. In (a) the work is lost after it was finished, in (c) it was never finished, and in (b) it was finished and against a rule.</p>`,
 idea:`<p>One transaction alone can break atomic, consistent or durable, but never isolated. If a story about a cinema names two customers at the same moment, look at isolated first.</p>`}
);
/* ---------- 9.1.5 Conflicting transactions, 9.1.7 external resources ---------- */
QB.push(
{id:'B9-1-5-1',sec:2,from:'book',label:'9.1.5',kind:'fill',form:'Original: match',src:'Book activity 9.1.5',ansFrom:'ours',
 prompt:`<p>Match the conflict type with the corresponding transactions.</p>`,
 parts:[
  {label:'T1 reads salaries of some Accounting department employees. T2 transfers Maria Rodriguez from Accounting to Development. T2 commits. T1 reads salaries of remaining Accounting employees. T1 computes and writes total salary of Accounting employees. T1 commits.',sel:['Dirty read','Nonrepeatable read','Phantom read'],a:2,miss:{0:{why:`T2 commits before T1 goes on reading, so T1 never sees unfinished work.`,tag:'dirty-needs-uncommitted'},1:{why:`T1 reads each employee once. What changes is which employees belong to Accounting.`,tag:'phantom-vs-nonrepeatable'}}},
  {label:"T1 increases Sam Snead's salary by 20%. T2 reads Sam Snead's salary. T1 rolls back. T2 computes and writes Sam Snead's bonus based on his salary. T2 commits.",sel:['Dirty read','Nonrepeatable read','Phantom read'],a:0,miss:{1:{why:`T2 reads the salary once and never comes back to it.`,tag:'nonrepeatable-needs-two-reads'},2:{why:`Sam's row is there the whole time. Only a value in it changes.`,tag:'phantom-vs-nonrepeatable'}}},
  {label:"T1 computes total salary for the entire company. T2 increases Sam Snead's salary by 20%. T2 commits. T1 computes total salary by department. T1 writes (department total / company total) for each department. T1 commits.",sel:['Dirty read','Nonrepeatable read','Phantom read'],a:1,miss:{0:{why:`T2 has committed before the second calculation, so the new salary is not dirty.`,tag:'dirty-needs-uncommitted'},2:{why:`No employee comes or goes. An existing salary has another value the second time.`,tag:'phantom-vs-nonrepeatable'}}}],
 why:`<p>In the first story Maria's row leaves the set that T1 is reading. In the second, T2 uses a salary that is taken back later. In the third, T1 needs Sam's salary for both totals and finds two different values.</p>`,
 note:`In the first story Maria is moved by an update of her department and not by deleting her row. The book counts it as a phantom, because for T1 the row disappears from the set of Accounting employees.`,
 idea:`<p>Two questions settle most stories. Was the data committed when it was read? If not, it is dirty. If yes, did a value change or did a row come or go? A price that changes between two looks is nonrepeatable, and a new product on the shelf is a phantom.</p>`},
{id:'B9-1-7-1',sec:2,from:'book',label:'9.1.7 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 9.1.7, question 1',ansFrom:'ours',
 prompt:`<p>A bank stores checking account data in a database. The bank stores account owner data in a file on a different computer. An action creates a new owner in the file and assigns the owner to a checking account in the database.</p>`,
 st:[{t:`The action is always atomic.`,a:false,why:`The database part can roll back while the new owner stays in the file.`,miss:{why:`Only the part inside the database is all or nothing. The database cannot take a line out of a file on another computer.`,tag:'rollback-stops-at-database'}}],
 why:`<p>An action is wider than a transaction. Here one step is in a file and one is in the database, so a failure between them can leave an owner without an account.</p>`,
 idea:`<p>A rollback reaches only what the database manages. If a program prints a ticket and then the transaction rolls back, the paper is still in your hand.</p>`},
{id:'B9-1-7-2',sec:2,from:'book',label:'9.1.7 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 9.1.7, question 2',ansFrom:'ours',
 prompt:`<p>A bank stores checking account data in a database. The bank stores account owner data in a file on a different computer. An action creates a new owner in the file and assigns the owner to a checking account in the database.</p>`,
 st:[{t:`The action is always consistent.`,a:false,why:`The file and the database can say different things.`,miss:{why:`The database checks its own rules, but it cannot check that an owner really exists in a file it does not manage.`,tag:'rules-stop-at-database'}}],
 why:`<p>Suppose the other computer fails while the file is being written, and the database commits. The account then names an owner that the file does not contain, and no foreign key can guard a connection to a file.</p>`,
 idea:`<p>Two places that hold parts of one fact can disagree whenever only one of them is updated. A shop's website and its warehouse list are a familiar pair, because the site may offer a chair that was sold an hour ago.</p>`},
{id:'B9-1-7-3',sec:2,from:'book',label:'9.1.7 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 9.1.7, question 3',ansFrom:'ours',
 prompt:`<p>A bank stores checking account data in a database. The bank stores account owner data in a file on a different computer. An action creates a new owner in the file and assigns the owner to a checking account in the database.</p>`,
 st:[{t:`The action is always isolated.`,a:false,why:`Another program can open the file while the action is still running.`,miss:{why:`The concurrency system keeps transactions apart inside the database. It has no control over who reads the file.`,tag:'isolation-stops-at-database'}}],
 why:`<p>Between the two steps, somebody can read the file and find an owner who has no account yet. In the database this half-finished state would be hidden, but the file is open to other programs.</p>`,
 idea:`<p>Isolation is a service of the system that holds the data. Two people who edit the same shared text file at once can disturb each other, even if each of them also uses a perfect database.</p>`},
{id:'B9-1-7-4',sec:2,from:'book',label:'9.1.7 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 9.1.7, question 4',ansFrom:'ours',
 prompt:`<p>A bank stores checking account data in a database. The bank stores account owner data in a file on a different computer. An action creates a new owner in the file and assigns the owner to a checking account in the database.</p>`,
 st:[{t:`The action is always durable.`,a:false,why:`The recovery system does not restore the file when its computer fails.`,miss:{why:`The account is safe after the commit. The new owner is only as safe as an ordinary file on another computer.`,tag:'durability-stops-at-database'}}],
 why:`<p>Durability of the database part is kept by the recovery system. The file gets no such help, so half of the finished action can be lost for good.</p>`,
 note:`The database half of the action is durable. The statement is about the whole action and says "always", which is why it is false.`,
 idea:`<p>For every step, ask who would bring it back after a failure. A photo that a program stores beside the database needs its own backup, because the database knows nothing about it.</p>`}
);

/* ---------- 9.2.2 Equivalent and conflicting, 9.2.4 Serializable, challenge ---------- */
QB.push(
{id:'B9-2-2-1',sec:3,from:'book',label:'9.2.2 (1)',kind:'type',form:'Original: compute',src:'Book activity 9.2.2, question 1',ansFrom:'ours',
 prompt:`<p>Refer to the schedules in the animation. Use the initial values X = 9, Y = 4, Z = 0.</p><p>After <b>Schedule</b> executes, what is the value of Z?</p>`,fig:TB9A.anim,
 num:3,tol:0,placeholder:'A number',hints:[{match:'^2$',msg:`This uses the new X, which is 6. In Schedule, T1 reads X before T2 writes it.`},{match:'^0$',msg:`Zero is the value before the start. T1 writes Z.`}],
 why:`<p>T1 reads X while it is still 9 and writes Z = 9 / 3 = <b>3</b>. T2 changes X to 6 afterwards, but T1 has finished by then.</p>`,
 idea:`<p>A transaction calculates with the value it read, whatever happens to the data later. If you read a price of 20 and it rises to 25 a minute later, your calculation still says 20.</p>`},
{id:'B9-2-2-2',sec:3,from:'book',label:'9.2.2 (2)',kind:'type',form:'Original: compute',src:'Book activity 9.2.2, question 2',ansFrom:'ours',
 prompt:`<p>Refer to the schedules in the animation. Use the initial values X = 9, Y = 4, Z = 0.</p><p>After <b>Equivalent Schedule</b> executes, what is the value of Z?</p>`,fig:TB9A.anim,
 num:3,tol:0,placeholder:'A number',hints:[{match:'^2$',msg:`T2 starts first here, but it only reads Y. When does it write X?`},{match:'^0$',msg:`Zero is the value before the start. T1 writes Z.`}],
 why:`<p>T2 begins, yet its first step only reads Y. X is still 9 when T1 reads it, so Z is <b>3</b> as before. The one pair that matters, T1's read of X and T2's write of X, has kept its order.</p>`,
 idea:`<p>Who starts first is not important. If I open my notebook before you but write in it after you have copied the page, your copy is the same.</p>`},
{id:'B9-2-2-3',sec:3,from:'book',label:'9.2.2 (3)',kind:'type',form:'Original: compute',src:'Book activity 9.2.2, question 3',ansFrom:'ours',
 prompt:`<p>Refer to the schedules in the animation. Use the initial values X = 9, Y = 4, Z = 0.</p><p>After <b>Conflicting Schedule</b> executes, what is the value of Z?</p>`,fig:TB9A.anim,
 num:2,tol:0,placeholder:'A number',hints:[{match:'^3$',msg:`This uses the old X, 9. Here T2 writes X before T1 reads it.`},{match:'^0$',msg:`Zero is the value before the start. T1 writes Z.`}],
 why:`<p>Now T2 writes X = 4 + 2 = 6 first, and T1 reads that 6. So Z = 6 / 3 = <b>2</b>. The read and the write of X have changed places, and the result changed with them.</p>`,
 idea:`<p>Follow the value into the read. Whether a discount is entered before or after the bill is printed decides what stands on the bill.</p>`},
{id:'B9-2-2-4',sec:3,from:'book',label:'9.2.2 (4)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.2.2, question 4',ansFrom:'ours',
 prompt:`<p>Refer to the schedules in the animation.</p><p>The __________ Schedule has the same result as Schedule.</p>`,fig:TB9A.anim,
 answers:['equivalent','equivalent schedule'],placeholder:'One word',hints:[{match:'confl',msg:`In that one, T2 writes X before T1 reads it, so Z becomes 2.`},{match:'serial',msg:`The question asks for the name of one of the three schedules in the figure.`}],
 why:`<p><b>Equivalent.</b> All conflicting operations stand in the same order as in Schedule, and that is why the result is always the same, whatever the first values are.</p>`,
 idea:`<p>Equivalent is a promise for every starting value. Two schedules that agree for X = 9 only by luck are not called equivalent. An addition of 0 and a multiplication by 1 also look alike until you change the numbers.</p>`},
{id:'B9-2-2-5',sec:3,from:'book',label:'9.2.2 (5)',kind:'type',form:'Original: fill in the blank',src:'Book activity 9.2.2, question 5',ansFrom:'ours',
 prompt:`<p>Refer to the schedules in the animation.</p><p>The ___________ Schedule has a different result than Schedule.</p>`,fig:TB9A.anim,
 answers:['conflicting','conflicting schedule'],placeholder:'One word',hints:[{match:'equiv',msg:`That one keeps the read of X before the write of X, so Z is 3 in both.`}],
 why:`<p><b>Conflicting.</b> The write of X now comes before the read of X, so T1 works with 6 in place of 9, and Z is 2 in place of 3.</p>`,
 idea:`<p>A conflicting schedule can have a different result, but it does not have to. If T2 happened to write the same X that was there before, nobody would notice the change of order.</p>`},
{id:'B9-2-4-1',sec:3,from:'book',label:'9.2.4',kind:'fill',form:'Original: match',src:'Book activity 9.2.4',ansFrom:'ours',
 prompt:`<p>Match the schedule type to the example schedule.</p>`,fig:TB9A.types,
 parts:[
  {label:'First schedule',sel:ch9a_kinds,a:1,miss:{0:{why:`It is serializable too, but there is a stronger name for it, because nothing is mixed at all.`,tag:'serial-vs-serializable'},2:{why:`T1 commits before T2 begins, so no order could be disturbed.`,tag:'serial-vs-serializable'}}},
  {label:'Second schedule',sel:ch9a_kinds,a:0,miss:{1:{why:`T2 begins before T1 commits, so the two overlap.`,tag:'serial-vs-serializable'},2:{why:`The only conflict is T1's read of X and T2's write of X. T1 comes first there, so running T1 and then T2 gives the same.`,tag:'interleaved-means-bad'}}},
  {label:'Third schedule',sel:ch9a_kinds,a:2,miss:{0:{why:`Look at both conflicts with T1's operations on X. T1 reads before T2 writes, but T2 reads before T1 writes.`,tag:'one-conflict-checked'},1:{why:`T2 begins before T1 commits, so the two overlap.`,tag:'serial-vs-serializable'}}}],
 why:`<p>The second and the third schedule have the same steps in the same places. The difference is what T1 writes. When it writes Y, T2 does not care. When it writes X, it does so with an old value and covers T2's work, and no serial order would do that.</p>`,
 idea:`<p>Mixed is not the same as wrong. Two cooks can work at the same time without trouble if one makes the soup and the other the salad. The trouble begins when both season the same pot.</p>`},
{id:'B9-2-C1',sec:3,from:'book',label:'C 9.2.1',kind:'fill',form:'Original: compute and match',src:'Book challenge activity 9.2.1',ansFrom:'ours',
 prompt:`<p>Enter the value of Z after each schedule executes. Initial values: X = 2, Y = 8, Z = 0.</p>`,fig:TB9A.chal,
 parts:[
  {label:'Schedule A: Z =',num:24,tol:0,ph:'Z',hints:[{match:'^4$',msg:`This uses the first X, 2. In A, T1 has already written a new X when T2 reads it.`},{match:'^12$',msg:`This is the new X. T2 doubles it.`}]},
  {label:'Schedule B: Z =',num:4,tol:0,ph:'Z',hints:[{match:'^24$',msg:`In B, T2 is finished before T1 writes X.`}]},
  {label:'Schedule C: Z =',num:4,tol:0,ph:'Z',hints:[{match:'^24$',msg:`T1 has worked out X = 12 early, but it writes X only near the end. T2 read the 2 before that.`}]},
  {label:'A and B are ... schedules.',sel:['equivalent','conflicting'],a:1,miss:{0:{why:`In A the write of X comes before the read, and in B after it.`,tag:'conflict-order-missed'}}},
  {label:'A and C are ... schedules.',sel:['equivalent','conflicting'],a:1,miss:{0:{why:`Both begin with T1's read of Y, but the read and the write of X stand in opposite order.`,tag:'conflict-order-missed'}}},
  {label:'B and C are ... schedules.',sel:['equivalent','conflicting'],a:0,miss:{1:{why:`They look different, but in both of them T2 reads X before T1 writes X, and that is the only conflict.`,tag:'different-means-conflicting'}}}],
 why:`<p>There is one conflict, between T1's write of X and T2's read of X. In A the write is first, so T2 reads 12 and writes 24. In B and C the read is first, so T2 reads 2 and writes 4.</p>`,
 note:`Schedule C has the calculation X = Y + 4 before T2 writes Z. The calculation happens inside T1 and changes nothing in the database until the write.`,
 idea:`<p>Look for the write and not for the calculation. When you work out a new timetable on paper, your friends still follow the old one until you put the new one on the wall.</p>`}
);
/* ---------- 9.2.5 Isolation levels, 9.2.7 Schedules and recovery ---------- */
QB.push(
{id:'B9-2-5-1',sec:4,from:'book',label:'9.2.5 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 9.2.5, question 1',ansFrom:'ours',
 prompt:`<p>Isolation levels.</p>`,
 st:[{t:`A SERIALIZABLE transaction can run concurrently with a READ COMMITTED transaction.`,a:true,why:`The level is chosen for each transaction, and different levels may run side by side.`,miss:{why:`SERIALIZABLE does not mean that the transaction runs alone. It means that the result is as if it did.`,tag:'serializable-runs-alone'}}],
 why:`<p>An isolation level belongs to one transaction and describes what that transaction may see. Another transaction beside it can choose a more relaxed level for itself.</p>`,
 idea:`<p>In one database, a payment may ask for the strictest level while a counter of page visits runs at the most relaxed one. Neither has to wait for the other to change its setting.</p>`},
{id:'B9-2-5-2',sec:4,from:'book',label:'9.2.5 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 9.2.5, question 2',ansFrom:'ours',
 prompt:`<p>Isolation levels.</p>`,
 st:[{t:`When two READ UNCOMMITTED transactions run concurrently, the result may vary.`,a:true,why:`They can see each other's unfinished changes, so the exact timing decides.`,miss:{why:`At this level all three read problems are allowed, so nothing makes the result the same every time.`,tag:'relaxed-is-predictable'}}],
 why:`<p>READ UNCOMMITTED lets a transaction read values that are not committed yet. If one writes a moment earlier or later, the other reads something else.</p>`,
 idea:`<p>"May vary" is weaker than "is wrong". Two such transactions that touch different tables always end the same way. The level only takes away the guarantee.</p>`},
{id:'B9-2-5-3',sec:4,from:'book',label:'9.2.5 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 9.2.5, question 3',ansFrom:'ours',
 prompt:`<p>Isolation levels.</p>`,
 st:[{t:`Transactions A and B are both SERIALIZABLE, and A always starts before B. The result may vary.`,a:true,why:`The result is that of A then B, or of B then A. Starting first does not settle which.`,miss:{why:`SERIALIZABLE promises that the result fits some serial order. It does not promise the order in which the transactions started.`,tag:'start-order-is-serial-order'}}],
 why:`<p>A may read its first row and then B may overtake it at the data that both need. The schedule is then equivalent to B followed by A, although A started earlier. Another day A is faster, and the result is that of A followed by B.</p>`,
 note:`If "A always starts before B" is read as "A is finished before B starts", the result could not vary. The statement speaks only of the start.`,
 idea:`<p>Two people enter a shop one after the other, and the second may still reach the last loaf first. Either ending is a proper one, and you cannot tell which it will be from the order at the door.</p>`},
{id:'B9-2-7-1',sec:4,from:'book',label:'9.2.7',kind:'fill',form:'Original: match',src:'Book activity 9.2.7',ansFrom:'ours',
 prompt:`<p>Match the schedule type to the description.</p>`,
 parts:[
  {label:'Transaction A writes data and rolls back before transaction B reads the data.',sel:['Cascading','Nonrecoverable','Strict'],a:2,miss:{0:{why:`B reads after the rollback, so it gets the restored value and has nothing to take back.`,tag:'read-before-or-after-end'},1:{why:`A rolls back without any difficulty here, because nobody has used its value.`,tag:'read-before-or-after-end'}}},
  {label:'Transaction A writes data. Transaction B reads the data and commits before transaction A commits.',sel:['Cascading','Nonrecoverable','Strict'],a:1,miss:{0:{why:`In a cascading schedule B could still be rolled back. Here B has committed already.`,tag:'reader-committed'},2:{why:`B reads while A is still open, and a strict schedule never allows that.`,tag:'read-before-or-after-end'}}},
  {label:'Transaction A writes data. Transaction B reads the data. Transaction A rolls back before B commits.',sel:['Cascading','Nonrecoverable','Strict'],a:0,miss:{1:{why:`B has not committed yet, so it can still be taken back together with A.`,tag:'reader-committed'},2:{why:`B read the value while A was open. That is why the rollback of A reaches B.`,tag:'read-before-or-after-end'}}}],
 why:`<p>First ask whether B read before A had ended. If not, the schedule is strict. If it did, ask whether B has committed. A reader that is still open can be rolled back too, which is cascading, and a reader that has committed cannot, which is nonrecoverable.</p>`,
 idea:`<p>It is like copying homework from a friend who may still correct it. If you wait until it is handed in, you are safe. If you copy early, you must correct yours as well, and if you have already handed yours in, it is too late.</p>`}
);

/* ---------- 9.3.2 Locking, 9.3.4 Two-phase locking, challenge ---------- */
QB.push(
{id:'B9-3-2-1',sec:5,from:'book',label:'9.3.2 (1)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.2, question 1',ansFrom:'ours',
 prompt:`<p>Locking.</p>`,
 st:[{t:`Several transactions can hold concurrent shared locks on the same row.`,a:true,why:`A shared lock is for reading, and reads never conflict.`,miss:{why:`Only an exclusive lock keeps everybody else away.`,tag:'shared-excludes'}}],
 why:`<p>With a shared lock a transaction may read but not write. Since no reader changes the row, any number of them can hold such a lock together.</p>`,
 idea:`<p>Many people can read one notice on the wall at the same time. The notice becomes a problem only when somebody wants to rewrite it while the others read.</p>`},
{id:'B9-3-2-2',sec:5,from:'book',label:'9.3.2 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.2, question 2',ansFrom:'ours',
 prompt:`<p>Locking.</p>`,
 st:[{t:`Several transactions can hold concurrent exclusive locks on the same row.`,a:false,why:`One transaction holds it, and all the others wait.`,miss:{why:`This is right for shared locks. Two writers of the same row are exactly what an exclusive lock prevents.`,tag:'lock-kinds-swapped'}}],
 why:`<p>Two writes of the same data conflict, because the later one decides the result. The lock therefore belongs to one transaction at a time.</p>`,
 idea:`<p>The word itself helps: exclusive shuts others out. A rehearsal room that is booked for one band cannot be booked for a second one at the same hour.</p>`},
{id:'B9-3-2-3',sec:5,from:'book',label:'9.3.2 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.2, question 3',ansFrom:'ours',
 prompt:`<p>Locking.</p>`,
 st:[{t:`One transaction can hold an exclusive lock while other transactions hold shared locks on the same row.`,a:false,why:`An exclusive lock allows no other lock beside it, not even a shared one.`,miss:{why:`The readers would see a row that is just being changed. A read and a write of the same data conflict.`,tag:'readers-beside-writer'}}],
 why:`<p>It works in both directions. While somebody writes, nobody else may start to read, and while others read, the writer has to wait until the last of them has released the lock.</p>`,
 idea:`<p>Of the four combinations of two locks, only shared with shared fits. If three transactions read a row and a fourth wants to update it, the fourth waits for all three.</p>`},
{id:'B9-3-2-4',sec:5,from:'book',label:'9.3.2 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.2, question 4',ansFrom:'ours',
 prompt:`<p>Locking.</p>`,
 st:[{t:`Several transactions can hold concurrent exclusive locks on the same block, as long as the transactions access different rows in the block.`,a:false,why:`The lock covers the whole block, whatever rows the transactions need.`,miss:{why:`This would be right if each lock covered one row. Here the lock scope is the block.`,tag:'lock-scope-ignored'}}],
 why:`<p>A lock protects everything in its scope. The lock manager compares locks on the block and does not ask which rows each transaction will use.</p>`,
 idea:`<p>A larger scope means fewer locks to manage but more waiting. If you lock a whole library to correct one book, nobody can read any of the others.</p>`},
{id:'B9-3-2-5',sec:5,from:'book',label:'9.3.2 (5)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.2, question 5',ansFrom:'ours',
 prompt:`<p>Locking.</p>`,
 st:[{t:`When a transaction takes a shared lock on a block, other transactions may be delayed.`,a:true,why:`A transaction that wants to write in the block has to wait.`,miss:{why:`Readers are not delayed, but writers are. The statement says "may".`,tag:'shared-blocks-nobody'}}],
 why:`<p>A shared lock lets other readers in and keeps writers out. Whether somebody is delayed depends on what the others want to do.</p>`,
 idea:`<p>Reading is not free for the rest of the system. A long report that holds shared locks on many blocks can stop every update in them until it is done.</p>`},
{id:'B9-3-C1-1',sec:5,from:'book',label:'C 9.3.1 a',kind:'mcq',form:'Converted: multiple choice',src:'Book challenge activity 9.3.1, level 1, first question',ansFrom:'ours',
 orig:'If lock scope is a single row, and T1 takes an exclusive lock on CountryID 414, what happens to T2? (Pick from a list. The printed book does not show the list.)',
 prompt:`<p>T1 runs</p><pre class="code" data-lang="sql">SELECT IndepYear FROM Country
WHERE CountryID = 414;</pre><p>and T2 then runs</p><pre class="code" data-lang="sql">UPDATE Country SET IndepYear = 1865
WHERE CountryID = 430;</pre><p>If lock scope is a single row, and T1 takes an exclusive lock on CountryID 414, what happens to T2?</p>`,fig:TB9A.country,
 o:['T2 waits until T1 releases its lock.','T2 may read row 430 but not update it.','T2 updates row 430 without waiting.','T2 is rolled back at once.'],a:2,
 miss:{0:{why:`This would happen if the lock covered the block, because 414 and 430 are in the same one.`,tag:'lock-scope-ignored'},1:{why:`Row 430 has no lock at all, so both are possible. A lock that allows only reading would be a shared lock on 430.`,tag:'lock-kinds-swapped'},3:{why:`A transaction that meets a lock waits. And here it does not even meet one.`,tag:'wait-vs-rollback'}},
 why:`<p>The lock covers row 414 and nothing else. T2 needs an exclusive lock on row 430, which is free, so it gets the lock and goes on.</p>`,
 note:`The book's own list of answers is not printed, so the four options here are ours. A SELECT needs only a shared lock. The question gives T1 an exclusive one.`,
 idea:`<p>Compare the locked data with the needed data first, and only then the kinds of lock. Two people who write in different notebooks never wait for each other.</p>`},
{id:'B9-3-C1-2',sec:5,from:'book',label:'C 9.3.1 b',kind:'multi',form:'Original: tick the boxes',src:'Book challenge activity 9.3.1, level 1, second question',ansFrom:'ours',
 prompt:`<p>If lock scope is a block, and T1 takes an exclusive lock on CountryID 414, select the row(s) that are locked.</p>`,fig:TB9A.country,
 o:['300 Greece','222 El Salvador','4 Afghanistan','566 Nigeria','348 Hungary','795 Turkmenistan','414 Kuwait','430 Liberia','44 Bahamas'],a:[6,7,8],
 miss:{0:{why:`This row is in the first block, and the lock is on the third.`,tag:'lock-scope-too-wide'},1:{why:`This row is in the first block, and the lock is on the third.`,tag:'lock-scope-too-wide'},2:{why:`This row is in the first block, and the lock is on the third.`,tag:'lock-scope-too-wide'},3:{why:`This row is in the second block. A lock on the whole table would include it.`,tag:'lock-scope-too-wide'},4:{why:`This row is in the second block. A lock on the whole table would include it.`,tag:'lock-scope-too-wide'},5:{why:`This row is in the second block. A lock on the whole table would include it.`,tag:'lock-scope-too-wide'},6:{why:`This is the row that T1 needs, so its block is the locked one.`,tag:'lock-scope-ignored'},7:{why:`T1 does not need this row, but it shares the block with 414.`,tag:'lock-scope-ignored'},8:{why:`T1 does not need this row, but it shares the block with 414.`,tag:'lock-scope-ignored'}},
 why:`<p>The rows 414, 430 and 44 are stored in the same block, so all three are locked together. The rows of the other two blocks stay free.</p>`,
 idea:`<p>With block scope, neighbors are locked by accident, and the storage decides who the neighbors are. If one drawer is locked because of one letter, every other letter in that drawer is locked too.</p>`},
{id:'B9-3-4-1',sec:5,from:'book',label:'9.3.4 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.3.4, question 1',ansFrom:'ours',
 prompt:`<p>Which two-phase locking technique results in the longest wait times for concurrent transactions?</p>`,
 o:['Basic','Strict','Rigorous'],a:2,
 miss:{0:{why:`Basic may release every lock before the end, so the others wait the least.`,tag:'two-phase-names'},1:{why:`Strict keeps the exclusive locks to the end but may give back shared locks earlier.`,tag:'two-phase-names'}},
 why:`<p>The longer a lock is held, the longer somebody may wait for it. Rigorous holds the shared and the exclusive locks until the transaction commits or rolls back, so nothing is given back early.</p>`,
 idea:`<p>The strictness of the name shows how much is kept to the end: nothing in particular, the exclusive locks, or all locks. A writer who waits for a reader notices the difference between the last two.</p>`},
{id:'B9-3-4-2',sec:5,from:'book',label:'9.3.4 (2)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.3.4, question 2',ansFrom:'ours',
 prompt:`<p>Which two-phase locking technique has, in effect, just one phase?</p>`,
 o:['Basic','Strict','Rigorous'],a:2,
 miss:{0:{why:`Basic shows both phases clearly: first it only takes locks, then it only releases them.`,tag:'two-phase-names'},1:{why:`Strict still has a contract phase, in which the shared locks are released.`,tag:'two-phase-names'}},
 why:`<p>Since rigorous releases nothing before the end, there is no stretch of time in which locks are given back one by one. Only the expand phase is left.</p>`,
 idea:`<p>This is also why it is easier to build. The system does not have to decide when a shared lock is no longer needed, because at the end it simply releases everything.</p>`},
{id:'B9-3-4-3',sec:5,from:'book',label:'9.3.4 (3)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.3.4, question 3',ansFrom:'ours',
 prompt:`<p>A database uses basic two-phase locking. Transaction A takes an exclusive lock on X. Transaction B requests a shared lock on X. When is the shared lock granted?</p>`,
 o:['During the contract phase of A','Immediately, when B requests the shared lock','After A commits or rolls back'],a:0,
 miss:{1:{why:`This would need A to hold a shared lock. An exclusive one lets nobody else in.`,tag:'readers-beside-writer'},2:{why:`This is the answer for strict and for rigorous. Basic may release an exclusive lock before the end.`,tag:'two-phase-names'}},
 why:`<p>In basic two-phase locking, A may give back any lock once it has stopped taking new ones. As soon as X is released in this contract phase, B gets its shared lock, although A is still working.</p>`,
 idea:`<p>An early release helps B and brings a risk. If A rolls back afterwards, B has used a value that never became true, and it has to be rolled back too.</p>`},
{id:'B9-3-4-4',sec:5,from:'book',label:'9.3.4 (4)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.3.4, question 4',ansFrom:'ours',
 prompt:`<p>A database uses strict two-phase locking. Transaction A takes an exclusive lock on X. Transaction B requests a shared lock on X. When is the shared lock granted?</p>`,
 o:['During the contract phase of A','Immediately, when B requests the shared lock','After A commits or rolls back'],a:2,
 miss:{0:{why:`This is the answer for basic. In strict, the contract phase releases only shared locks, and A's lock is exclusive.`,tag:'two-phase-names'},1:{why:`This would need A to hold a shared lock. An exclusive one lets nobody else in.`,tag:'readers-beside-writer'}},
 why:`<p>Strict keeps every exclusive lock until the end of the transaction. B therefore reads X only when the value is final, or when it has been restored.</p>`,
 idea:`<p>The kind of lock that A holds decides the answer. Had A only read X with a shared lock, B could read it at once under all three techniques.</p>`}
);

/* ---------- 9.3.6 Deadlock, 9.3.9 Snapshot isolation ---------- */
QB.push(
{id:'B9-3-6-1',sec:6,from:'book',label:'9.3.6 (1)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.3.6, question 1',ansFrom:'ours',
 prompt:`<p>Refer to the animation with three transactions. How many transactions must roll back to break the deadlock?</p>`,fig:TB9A.cycle,
 o:['One','Two','Three'],a:0,
 miss:{1:{why:`After the first rollback there is no circle any more. The remaining two wait in a line, and a line dissolves by itself.`,tag:'chain-vs-cycle'},2:{why:`If all of them were rolled back, nobody would profit from the free locks.`,tag:'chain-vs-cycle'}},
 why:`<p>The three wait in a circle. If T3 is rolled back, its lock on Z is free, so T2 can write Z and commit. That frees Y, and T1 goes on.</p>`,
 idea:`<p>Taking one link out opens a circle of any size. Four cars that block each other at a crossing need only one driver who goes back.</p>`},
{id:'B9-3-6-2',sec:6,from:'book',label:'9.3.6 (2)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.6, question 2',ansFrom:'ours',
 prompt:`<p>Deadlock.</p>`,
 st:[{t:`Whenever deadlock occurs, a cycle of dependent transactions always exists.`,a:true,why:`If the waiting had an end, the last transaction could run and the others would follow.`,miss:{why:`Follow the waiting from one transaction to the next. If nobody in the group can move, you must come back to one you have already met.`,tag:'chain-vs-cycle'}}],
 why:`<p>In a deadlock every transaction waits for another one in the same group. The group is limited, so following "waits for" again and again leads back to a transaction you passed before, and that is a cycle.</p>`,
 idea:`<p>This is why cycle detection works, since it searches for the exact sign of a deadlock. A queue at a ticket desk has waiting people but no cycle, so it moves.</p>`},
{id:'B9-3-6-3',sec:6,from:'book',label:'9.3.6 (3)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.6, question 3',ansFrom:'ours',
 prompt:`<p>Deadlock.</p>`,
 st:[{t:`Deadlock can occur in a serializable schedule.`,a:false,why:`Every wait comes from a conflict, so a cycle of waits is a cycle of conflicts, and then no serial order fits.`,miss:{why:`Perhaps you thought of the isolation level SERIALIZABLE. A transaction at that level can be in a deadlock, but the schedule it was trying to run is not serializable.`,tag:'level-vs-schedule'}}],
 why:`<p>T1 waits for T2 only if T2 used the same data first and one of them writes. In a serial order T2 would have to come before T1. When the waiting closes to a cycle, each transaction would have to come before itself, so the schedule has no equivalent serial order.</p>`,
 note:`This is worked out for locks on the data itself. With a lock scope of a whole block, two transactions can wait for each other although they need different rows, and then the order of the row operations could still be serializable.`,
 idea:`<p>A schedule is a list of operations, and an isolation level is a setting. Two transactions that both read X and then both write X make a schedule that is not serializable, and locks stop it with a deadlock.</p>`},
{id:'B9-3-6-4',sec:6,from:'book',label:'9.3.6 (4)',kind:'tf',form:'Original: true or false',src:'Book activity 9.3.6, question 4',ansFrom:'ours',
 prompt:`<p>Deadlock.</p>`,
 st:[{t:`A transaction with isolation level SERIALIZABLE can participate in a deadlock.`,a:true,why:`The level is reached with locks, and locks are what makes transactions wait for each other.`,miss:{why:`The level guarantees a correct result. It does not guarantee that the transaction never has to wait or start again.`,tag:'level-vs-schedule'}}],
 why:`<p>At this level the database uses two-phase locking, so a transaction holds locks while it asks for more. Two of them can hold what the other one needs.</p>`,
 idea:`<p>Strict isolation makes deadlocks more likely, because more locks are held for longer. A transaction that reads without taking locks would never stand in anybody's way.</p>`},
{id:'B9-3-6-5',sec:6,from:'book',label:'9.3.6 (5)',kind:'mcq',form:'Original: multiple choice',src:'Book activity 9.3.6, question 5',ansFrom:'ours',
 prompt:`<p>Which deadlock management technique delays the fewest possible transactions?</p>`,
 o:['Aggressive locking','Data ordering','Timeout','Cycle detection'],a:3,
 miss:{0:{why:`Here a transaction waits at the start until all its locks are free, even when no deadlock would ever have happened.`,tag:'deadlock-techniques'},1:{why:`Taking locks in a fixed order makes transactions wait for data earlier than they need it.`,tag:'deadlock-techniques'},2:{why:`A transaction that has only waited long is rolled back too, with or without a deadlock.`,tag:'deadlock-techniques'}},
 why:`<p>Cycle detection lets everybody work and acts only when a real cycle exists. Then it rolls back a single transaction, the cheapest one. The others in the list also burden transactions that were in no danger.</p>`,
 note:`The book does not measure delays. The answer follows from which transactions each technique touches. Searching for cycles has a cost of its own, which the question does not count.`,
 idea:`<p>Preventing a problem costs something every day, while repairing it costs something only when it happens. If deadlocks were very frequent, prevention could be the cheaper choice.</p>`},
{id:'B9-3-9-1',sec:6,from:'book',label:'9.3.9',kind:'order',form:'Original: put in order',src:'Book activity 9.3.9',ansFrom:'ours',
 prompt:`<p>Place snapshot isolation steps in the correct order.</p>`,
 items:['Make a private copy of data accessed by the transaction','Write updates to a private copy of data','Determine if any updates conflict with other transactions','Write updates to the database or roll back the transaction'],
 miss:{0:{why:`The copy is the snapshot, and everything else works on it, so it is made when the transaction starts.`,tag:'snapshot-steps'},1:{why:`The updates need a private copy to go into, and the check needs updates to look at.`,tag:'snapshot-steps'},2:{why:`The check comes when the work is finished and before anything reaches the database.`,tag:'snapshot-steps'},3:{why:`The result of the check decides between these two, so this step is last.`,tag:'snapshot-steps'}},
 why:`<p>The transaction works on its own copy from start to end. Only when it wants to commit does the database look whether somebody else has written the same data. If not, the copy is written to the database, and otherwise it is thrown away and the transaction starts again.</p>`,
 idea:`<p>Techniques of this kind are called optimistic, because they hope for the best and check late. You write your part of a report alone and compare with the others at the end, which works well as long as you seldom change the same page.</p>`}
);

/* ================= Part B: extra questions ================= */
function ch9a_x(n,sec,o){return Object.assign({id:'X9A-'+n,sec:sec,from:'new',label:'X'+n,kind:'mcq',form:'Extra: multiple choice',src:'Written for this deck',ansFrom:'ours'},o)}

/* 1 Transactions and ACID */
QB.push(
ch9a_x(45,1,{
 prompt:`<p>T1 moves 100 from account A to account B and commits. Then T2 begins to move 50 from B to A. It has taken 50 from B when the power fails. Afterwards somebody notices that the transfer of T1 went to the wrong account. What happens to the two transactions?</p>`,
 o:[`T2 is rolled back, and then T1 can be rolled back as well.`,`Both are rolled back, because T2 used the money of T1.`,`T2 is completed, and the mistake of T1 needs a new transaction.`,`T2 is rolled back, and the mistake of T1 needs a new transaction.`],a:3,
 miss:{0:{why:`T1 has committed. A committed transaction can never be rolled back.`,tag:'rollback-after-commit'},1:{why:`T2 read a value that was committed. That T2 fails has no effect on T1.`,tag:'rollback-only-own-work'},2:{why:`The database does not know the second step, and it saves no half transfer. Atomic means that the first step is taken back.`,tag:'half-transaction-completed'}},
 why:`<p>T2 had not committed, so its half of a transfer disappears. T1 had, and its result is durable, even if a person made a mistake. The money can come back only through another transfer.</p>`,
 idea:`<p>The database protects what was committed and does not ask whether it was wise. That is why a bank corrects an error with a second booking and does not erase the first.</p>`}),
ch9a_x(35,1,{
 prompt:`<p>A programmer writes a transfer as one transaction. It takes 100 from account A, and the programmer has forgotten the statement that adds 100 to account B. The transaction runs alone, nothing fails, and it commits. Which property does the result violate?</p>`,
 o:[`Atomic, because only one half of the transfer has been saved.`,`Consistent, because the rule that a transfer loses no money is broken.`,`Durable, because the 100 are lost after the commit.`,`None, because every statement of the transaction was carried out.`],a:1,
 miss:{0:{why:`Atomic speaks of the operations that the transaction contains, and all of them were saved. The missing one was never a part of it.`,tag:'atomic-counts-written-operations'},2:{why:`Durable protects the result of the transaction, and this result, wrong as it is, was kept.`,tag:'durable-keeps-the-result'},3:{why:`That answers only the question about atomic. A business rule must hold at the commit as well.`,tag:'acid-atomic-consistent'}},
 why:`<p>The database did everything it was told to do. What is wrong is the state that was committed: money has disappeared, and a rule of this business says that a transfer must not lose any.</p>`,
 idea:`<p>Half of the work saved sounds like atomic, but look at who left the other half out. If a failure cut the work off, it is atomic. If the finished work breaks a rule, it is consistent.</p>`}),
ch9a_x(3,1,{
 prompt:`<p>For a test, the concurrency system of a database is switched off, while the recovery system keeps working. Which ACID property loses no support at all?</p>`,
 o:['Atomic','Consistent','Durable','Isolated'],a:2,
 miss:{0:{why:`Recovery is the main support of atomic, but the concurrency system has a supporting part in it too.`,tag:'subsystem-table'},1:{why:`Both systems support consistent, so one of its supporters is gone.`,tag:'subsystem-table'},3:{why:`This one loses the most, because the concurrency system is its primary support.`,tag:'subsystem-table'}},
 why:`<p>The concurrency system is primary for isolated, supporting for atomic and consistent, and has no part in durable. Keeping committed data after a failure is the work of recovery.</p>`,
 idea:`<p>Durable is about one thing, whether finished work survives a failure, and other transactions play no role in that. Even a database with a single user needs it, while isolated would mean nothing there.</p>`}),
ch9a_x(36,1,{
 prompt:`<p>T1 has written X and is still running. The concurrency system lets no other transaction read X before T1 has ended. This keeps T1 isolated. Which other property does it support, and why?</p>`,
 o:[`Durable, because X reaches the disk before anybody can read it.`,`Atomic, because a rollback of T1 then concerns no other transaction.`,`Durable, because the commit of T1 can no longer be rolled back.`,`None, because failures are the work of the recovery system alone.`],a:1,
 miss:{0:{why:`Waiting readers do not bring X to the disk. Durable is the one property that gets nothing from the concurrency system.`,tag:'durable-from-concurrency'},2:{why:`A commit can never be rolled back, with or without waiting readers. This is not something that the concurrency system adds.`,tag:'durable-from-concurrency'},3:{why:`The recovery system is mainly responsible, but the two systems help each other.`,tag:'two-systems-help'}},
 why:`<p>If nobody has seen the X of T1, T1 can be undone completely by putting back its own old values. Otherwise the readers would have to be undone as well, or, if they had committed, could not be.</p>`,
 idea:`<p>A schedule in which nobody touches uncommitted data is called strict. Now you can see why a word about schedules is important for atomic: it keeps every rollback small.</p>`})
);

/* 2 Read problems, actions outside */
QB.push(
ch9a_x(5,2,{
 prompt:`<p>In which of these stories is there a nonrepeatable read?</p>`,
 o:['T1 reads X. T1 writes X. T1 reads X.','T1 reads X. T2 writes Y. T2 commits. T1 reads X.','T1 reads X. T2 writes X. T2 commits. T2 reads X.','T2 reads X. T1 writes X. T1 commits. T2 reads X.'],a:3,
 miss:{0:{why:`T1 does find another value, but it wrote this value itself. A transaction expects to see its own changes.`,tag:'own-changes-visible'},1:{why:`T1 reads X twice, but T2 changed Y. The second look at X gives the same value.`,tag:'nonrepeatable-other-data'},2:{why:`Here T2 reads what it has just written, and T1 never looks at X a second time.`,tag:'nonrepeatable-needs-two-reads'}},
 why:`<p>One transaction must read the same data twice, and another one must update that data in between. In the last story T2 is the reader and T1 the writer. The names of the two do not matter.</p>`,
 idea:`<p>Check three things in turn: the same reader, the same data, and a foreign write in the middle. If you look up a train twice and only the gate of another train was changed, your answer is still good.</p>`}),
ch9a_x(37,2,{
 prompt:`<p>T1 reads the salary of Ali. T2 raises it and has not committed yet. T1 reads the salary again, and after that T2 commits. How do you describe the reads of T1 in the words of the chapter?</p>`,
 o:[`The second read is dirty, and the two reads are also nonrepeatable.`,`They are only nonrepeatable, because T2 commits in the end.`,`The second read is only dirty, because the first read was correct.`,`They are a phantom read, because a new value appears during T1.`],a:0,
 miss:{1:{why:`A read is judged at its own moment. When T1 read the salary, T2 had not committed.`,tag:'dirty-despite-commit'},2:{why:`The first read was correct, but T1 read the same data twice and got two values. That has a name of its own.`,tag:'nonrepeatable-needs-commit'},3:{why:`A phantom is a row that enters or leaves a set. Here the row was there all the time and its value changed.`,tag:'phantom-vs-nonrepeatable'}},
 why:`<p>At the second read the raise was not committed, so this read is dirty, whatever T2 does later. T1 also read the same data twice and got two values. The two names answer different questions, and here both fit.</p>`,
 idea:`<p>Dirty asks whether the value was committed when it was read. Nonrepeatable asks whether the same data gave the same value twice. Neither answer decides the other.</p>`}),
ch9a_x(38,2,{
 prompt:`<p>T1 counts the employees of department 10 and later counts them again. In between, T2 makes one change and commits. T2 only updates rows and inserts or deletes none. Which change causes a phantom read?</p>`,
 o:[`Employee 7 of department 10 gets a higher salary.`,`Employee 9 is moved from department 20 to department 30.`,`Employee 9 is moved from department 20 to department 10.`,`None, because a phantom needs an INSERT or a DELETE.`],a:2,
 miss:{0:{why:`The row changes, but it stays in the set that T1 counts. The number is the same both times.`,tag:'phantom-vs-nonrepeatable'},1:{why:`This employee belongs to the counted set neither before nor after, so T1 notices nothing.`,tag:'phantom-outside-the-set'},3:{why:`What counts is that the set of rows changes while it is read. An UPDATE can move a row into the set or out of it.`,tag:'phantom-by-update'}},
 why:`<p>T1 reads the rows with department 10. After the move, employee 9 is one of them, and the second count is larger. For T1 it looks as if a row had been inserted.</p>`,
 idea:`<p>Do not look at the word INSERT, DELETE or UPDATE. Look at the condition of the reader, and ask whether the change makes a row begin or stop to fulfil it.</p>`}),
ch9a_x(8,2,{
 prompt:`<p>Four salaries are 10, 20, 30 and 40. T1 reads the first two. Then T2 adds 10 to every salary and commits. T1 reads the other two and writes the total. Which statement is right?</p>`,
 o:['T1 writes 120, and only 140 would be right.','T1 writes 120, and 100 or 140 would be right.','T1 writes 100, because it started first.','T1 writes 140, because T2 committed before it.'],a:1,
 miss:{0:{why:`140 is the total after the raise. The total before the raise would be just as correct, because T1 could have run first.`,tag:'one-serial-order-only'},2:{why:`Starting first does not freeze the data. The last two salaries were read after the raise.`,tag:'start-freezes-data'},3:{why:`The first two salaries were read before the raise, and T1 does not read them again.`,tag:'value-read-stays'}},
 why:`<p>T1 reads 10, 20, 40 and 50, which makes 120. One transaction after the other would give 100 if T1 is first and 140 if T2 is first. Either is fine, and 120 is neither.</p>`,
 idea:`<p>To judge a result, work out all serial orders and compare. If a price of 50 gets a cut of 10 and then a tax of 10%, or the other way round, 44 and 45 are both possible, but 50 is not.</p>`}),
ch9a_x(39,2,{
 prompt:`<p>Program 1 sends a confirmation email and then commits the reservation. Program 2 commits the reservation and then sends the email, once. Both now hand the email to a message server that repeats it until it is delivered. Which problem is solved?</p>`,
 o:[`Only that of program 2, a reserved seat whose customer hears nothing.`,`Only that of program 1, a confirmed customer whose seat was rolled back.`,`Both, because in the end every email reaches its customer.`,`Neither, because the ACID properties do not hold for an action.`],a:0,
 miss:{1:{why:`The server makes sure that the email arrives. If the seat is then rolled back, the email is wrong and cannot be called back.`,tag:'order-message-commit'},2:{why:`For program 1 a safe delivery is no help. The email can arrive for a reservation that is never committed.`,tag:'order-message-commit'},3:{why:`An action may break these properties, but its damage can still be made smaller. Program 2 now reaches agreement in the end.`,tag:'eventually-consistent'}},
 why:`<p>Program 2 had a committed seat and an email that could be lost, and repeating it closes this gap. Program 1 promises something before it is certain. Its mistake is the order, and no delivery can repair that.</p>`,
 idea:`<p>Two things are needed together: commit first, and repeat the message until it arrives. Then the customer knows less for a while, and in the end both agree.</p>`}),
ch9a_x(40,2,{
 prompt:`<p>In case 1 an order is committed, and the customer gets the email an hour later. In case 2 a transfer is running, and at this moment the money is on neither account. In case 3 a sale is committed and leaves a stock of −2, which the shop forbids. In which cases is the ACID property consistent violated?</p>`,
 o:[`In cases 2 and 3`,`In cases 1 and 3`,`Only in case 3`,`In all three cases`],a:2,
 miss:{0:{why:`In the middle of a transaction a rule may be broken for a moment. It must hold at the commit, and case 2 has not come so far.`,tag:'rule-checked-at-commit'},1:{why:`An email is not a part of the transaction. Case 1 is about eventually consistent, where the word means that two places agree.`,tag:'two-meanings-consistent'},3:{why:`Case 2 is still running, and in case 1 all rules about the data hold.`,tag:'rule-checked-at-commit'}},
 why:`<p>Consistent asks whether the rules about the data hold when a transaction commits. Only in case 3 has something been committed that breaks a rule.</p>`,
 idea:`<p>Two questions decide each case. Has the transaction committed? And is it a rule about the data that is broken, or only an agreement with somebody outside the database?</p>`})
);

/* 3 Schedules */
QB.push(
ch9a_x(11,3,{
 prompt:`<p>How many pairs of conflicting operations does this schedule have?</p>`,
 fig:ch9a_s({X:1,Y:1},'1 read X;2 read X;1 write X = 5;2 read Y;1 write Y = 6;2 write X = 7'),
 o:['3','4','5','6'],a:1,
 miss:{0:{why:`One is missing. Two writes of the same data by different transactions conflict as well.`,tag:'write-write-missed'},2:{why:`This also counts the two reads of X. The order of two reads never matters.`,tag:'reads-conflict'},3:{why:`This also counts pairs inside one transaction, such as T1's read and write of X. A conflict needs two transactions.`,tag:'conflict-inside-transaction'}},
 why:`<p>On X there are three: T1 reads and T2 writes, T2 reads and T1 writes, and both write. On Y there is one, T2's read with T1's write. Each pair has two transactions, the same data and at least one write.</p>`,
 idea:`<p>Go through the data one name at a time, so that you miss nothing. If T1 writes P and T2 and T3 both read P, there are two conflicts, because T2 and T3 do not conflict with each other.</p>`}),
ch9a_x(12,3,{
 prompt:`<p>One operation is moved, and everything else stays. Which move gives an <b>equivalent</b> schedule?</p>`,
 fig:ch9a_s({X:1,Y:1},'1 read X;1 write X = 5;2 read X;1 read Y;2 write Y = 6'),
 o:['T2 reads X at the very beginning.','T2 writes Y just before T1 reads Y.','T1 writes X just before it reads X.','T1 reads Y just before T2 reads X.'],a:3,
 miss:{0:{why:`T2 would read X before T1 writes it, so this conflict is turned round.`,tag:'conflict-order-missed'},1:{why:`The write of Y and the read of Y change places, and they conflict.`,tag:'conflict-order-missed'},2:{why:`No other transaction is passed, but the order inside T1 must stay as it is.`,tag:'order-inside-transaction'}},
 why:`<p>T1's read of Y passes only T2's read of X. Those two do not conflict, so nobody reads anything new. The result is even a serial schedule, first T1 and then T2.</p>`,
 idea:`<p>For each move, look at what is passed on the way. In a list "A reads P, B reads Q, B writes P", B's read of Q can go to the top, but B's write of P cannot pass A's read of P.</p>`}),
ch9a_x(13,3,{
 prompt:`<p>X and Y are both 9 at the start, and after this schedule both are 9 again. Every serial order gives the same final values. Is the schedule serializable?</p>`,
 fig:ch9a_s({X:9,Y:9},'1 read X;2 read Y;1 Y = X;1 write Y;2 X = Y;2 write X;1 commit;2 commit'),
 o:['No, because its conflicts need T1 first and also T2 first','Yes, because the final values are those of a serial schedule','No, because the operations of T1 and T2 are mixed','Yes, because T1 commits before T2'],a:0,
 miss:{1:{why:`This is luck, because both values started equal. With X = 9 and Y = 4, the schedule swaps them, and no serial order does that.`,tag:'same-result-by-luck'},2:{why:`Mixed schedules can be serializable. What counts is the order of the conflicts.`,tag:'interleaved-means-bad'},3:{why:`The order of the commits is not what decides. The conflicts happened before.`,tag:'commit-order-is-serial-order'}},
 why:`<p>On X the read of T1 stands before the write of T2, which puts T1 first. On Y the read of T2 stands before the write of T1, which puts T2 first. No serial order can do both.</p>`,
 idea:`<p>Equal final values prove nothing about a schedule. If two people both set a clock to 12:00, you cannot see from the clock who was first, but it can matter very much the next time.</p>`}),
ch9a_x(14,3,{
 prompt:`<p>Which serial orders are equivalent to this schedule?</p>`,
 fig:ch9a_s({X:1,Y:1},'3 read Y;1 read X;2 write X = 5;1 commit;2 write Y = 6;3 commit;2 commit'),
 o:['T3, T1, T2 only','T1, T3, T2 only','T3, T1, T2 and T1, T3, T2','None, because T2 conflicts with both'],a:2,
 miss:{0:{why:`T3 does start first, but it has no conflict with T1, so those two may also change places.`,tag:'start-order-is-serial-order'},1:{why:`This one is right, but it is not the only one. Nothing connects T1 and T3.`,tag:'one-serial-order-only'},3:{why:`Conflicts only become a problem when they ask for opposite orders. Here both put T2 last.`,tag:'conflict-means-nonserializable'}},
 why:`<p>T2 writes X after T1 has read it, and Y after T3 has read it. So T2 must come after both. T1 and T3 share no data, so either may be first.</p>`,
 idea:`<p>Each conflict removes the orders that contradict it, and whatever is left counts. With no conflicts at all, three transactions would have all six orders.</p>`}),
ch9a_x(15,3,{
 prompt:`<p>X = 10, Y = 6 and Z = 0. T2 moves 4 from X to Y, and T1 writes the sum of both to Z. What is Z at the end, and could a serial schedule give the same?</p>`,
 fig:ch9a_s({X:10,Y:6,Z:0},'1 read X;2 read X;2 X = X - 4;2 write X;2 read Y;2 Y = Y + 4;2 write Y;2 commit;1 read Y;1 Z = X + Y;1 write Z;1 commit'),
 o:['16, as in both serial schedules','20, as in no serial schedule','12, as in no serial schedule','20, as when T2 runs first'],a:1,
 miss:{0:{why:`The sum should always be 16, but T1 reads X before the move and Y after it.`,tag:'value-read-stays'},2:{why:`This would come out if T1 read X after the move and Y before it.`,tag:'value-read-stays'},3:{why:`The 20 is right. If T2 ran first, T1 would read 6 and 10, which makes 16.`,tag:'one-serial-order-only'}},
 why:`<p>The first read gives X = 10. Then T2 takes 4 out of X and puts it into Y, and T1 reads Y = 10. The 4 is counted twice. T1 comes first on X and second on Y, so the schedule is not serializable.</p>`,
 idea:`<p>A total over data that moves is the classic victim. If you count the passengers of two train cars while somebody walks from the first to the second, you count that person twice.</p>`}),
ch9a_x(16,3,{
 prompt:`<p>This schedule is not serializable. After which change is it <b>still</b> not serializable?</p>`,
 fig:ch9a_s({X:1,Y:1,Z:1},'1 read X;2 write X = 5;1 read Z;2 read Y;1 write Y = 6'),
 o:['T2 reads Y at the very end.','T1 writes Y just after it reads Z.','T1 reads X and Z just before it writes Y.','T2 writes X just after T1 reads Z.'],a:3,
 miss:{0:{why:`T2 then reads Y after T1 wrote it, so both conflicts say T1 first.`,tag:'conflict-order-missed'},1:{why:`The write of Y now comes before T2's read of Y, so both conflicts say T1 first.`,tag:'conflict-order-missed'},2:{why:`Then T1 begins only after all of T2, and that is a serial schedule.`,tag:'conflict-order-missed'}},
 why:`<p>The problem is that X asks for T1 first and Y asks for T2 first. T2's write of X only passes T1's read of Z, which has nothing to do with it. Both conflicts stay as they were.</p>`,
 idea:`<p>A visible change of the list may change nothing that counts. If two meetings clash on Monday, moving a third one from Tuesday to Wednesday does not help.</p>`})
);

/* 4 Isolation levels, schedules and recovery */
QB.push(
ch9a_x(41,4,{
 prompt:`<p>T1 runs at READ COMMITTED and T2 at SERIALIZABLE, at the same time. T1 reads a row. Then T2 updates this row and commits, and T1 reads it again and gets the new value. Is this allowed?</p>`,
 o:[`No, because a SERIALIZABLE transaction rules out all three wrong reads in the database.`,`No, because transactions with different levels cannot run at the same time.`,`Yes, because the level of T1 decides what may happen to the reads of T1.`,`No, because READ COMMITTED promises the same value for a repeated read.`],a:2,
 miss:{0:{why:`The level of T2 protects T2. It says nothing about the reads of others.`,tag:'level-belongs-to-transaction'},1:{why:`The level is chosen for each transaction, and different levels can run together.`,tag:'level-belongs-to-transaction'},3:{why:`This is the promise of REPEATABLE READ. READ COMMITTED only promises that each value was committed when it was read.`,tag:'isolation-table'}},
 why:`<p>What T1 sees is a nonrepeatable read. READ COMMITTED allows it, since both values had been committed when T1 read them. The strict level of T2 protects only the reads of T2.</p>`,
 idea:`<p>A transaction buys protection for itself, not for its neighbours. If T1 needs the same value twice, T1 has to ask for a higher level.</p>`}),
ch9a_x(42,4,{
 prompt:`<p>T1 counts the orders of one day twice and gets 8 and then 9, although nobody could change a row that T1 had already read. T2 reads one price twice and gets two different values, both committed. What is the strictest isolation level that each of them can have?</p>`,
 o:[`T1: REPEATABLE READ, T2: READ COMMITTED`,`T1: READ COMMITTED, T2: REPEATABLE READ`,`T1: SERIALIZABLE, T2: REPEATABLE READ`,`T1: REPEATABLE READ, T2: READ UNCOMMITTED`],a:0,
 miss:{1:{why:`These are exchanged. A repeated read that gives another value is exactly what REPEATABLE READ forbids.`,tag:'isolation-table'},2:{why:`Each is one step too strict. SERIALIZABLE would not let a new row appear, and REPEATABLE READ would not let the price change.`,tag:'isolation-table'},3:{why:`T2 could have this level, but it is not the strictest one. Both values were committed, so READ COMMITTED is possible as well.`,tag:'strictest-possible-level'}},
 why:`<p>T1 has met a phantom, which rules out SERIALIZABLE and nothing else. T2 has met a nonrepeatable read, which rules out REPEATABLE READ too. Neither has read uncommitted data.</p>`,
 idea:`<p>Each wrong read rules out all levels above a certain step of the staircase. Name the wrong read first, then go down to the first level that allows it.</p>`}),
ch9a_x(46,4,{
 prompt:`<p>A transaction at the level REPEATABLE READ adds up the salaries of department 10 and later does it again. What can another transaction do in between so that the second sum is different?</p>`,
 o:[`Raise the salary of an employee of department 10 and commit`,`Insert an employee into department 10 and not commit yet`,`Raise the salary of an employee of department 20 and commit`,`Move an employee from department 20 to department 10 and commit`],a:3,
 miss:{0:{why:`This row has been read, and the level protects it. Nobody can update it until the reader is finished.`,tag:'isolation-table'},1:{why:`To see this row would be a dirty read, and only READ UNCOMMITTED allows it.`,tag:'isolation-table'},2:{why:`This row belongs to the set neither before nor after, so the sum does not notice it.`,tag:'phantom-outside-the-set'}},
 why:`<p>The employee from department 20 was not among the rows that had been read, so nothing protects this row. After the move it belongs to the set, and it is a phantom, which this level allows.</p>`,
 idea:`<p>The level protects rows that have been read, and it cannot protect a set from new members. It does not matter whether a new member comes by INSERT or by UPDATE.</p>`}),
ch9a_x(20,4,{
 prompt:`<p>In the terms of the recovery system, which kind of schedule is this?</p>`,
 fig:ch9a_s({X:1},'1 write X = 5;2 read X;1 commit;2 commit'),
 o:['Strict, because T1 commits before T2','Cascading, because T2 reads X while T1 is open','Nonrecoverable, because T2 reads X while T1 is open','None of the three, because nobody rolls back'],a:1,
 miss:{0:{why:`The order of the commits is good, but strict asks more: T2 may not touch X until T1 has ended.`,tag:'commit-order-vs-access'},2:{why:`For this, T2 would also have to commit before T1. Here T1 could still have been rolled back, and T2 with it.`,tag:'reader-committed'},3:{why:`The kind tells what a rollback <b>would</b> cause. You do not have to wait for one.`,tag:'kind-needs-rollback'}},
 why:`<p>T2 used X before T1 had ended. Had T1 rolled back at that point, T2 would have had to roll back as well. That danger is what makes a schedule cascading, and T1's commit only shows that it did not come true.</p>`,
 note:`The book defines the kinds by what a rollback forces, and here no rollback takes place. The key follows its second sentence, that in a cascading schedule a transaction accesses data written by another uncommitted transaction. Of the three kinds, only cascading fits.`,
 idea:`<p>A risk is there before the accident. Crossing at a red light is dangerous even on the days when no car comes.</p>`}),
ch9a_x(21,4,{
 prompt:`<p>Nobody reads X in this schedule. Is it strict?</p>`,
 fig:ch9a_s({X:1},'1 write X = 5;2 write X = 7;1 commit;2 commit'),
 o:['Yes, because a strict schedule only forbids dirty reads','Yes, because T1 commits before T2','No, because T2 writes X before T1 has ended','No, because T1 and T2 both write X'],a:2,
 miss:{0:{why:`The rule says that a transaction cannot <b>access</b> data written by an uncommitted transaction. Writing is an access too.`,tag:'strict-only-reads'},1:{why:`The order of the commits is right, but T2 did not wait for the first one before it touched X.`,tag:'commit-order-vs-access'},3:{why:`Two writes of X are allowed in a strict schedule, as long as the second waits until the first writer has ended.`,tag:'conflict-means-not-strict'}},
 why:`<p>If T1 rolled back now, X would be reset to 1, and the 7 of T2 would be gone. So the two are tied together, although no dirty read took place. Strict schedules avoid this by letting T2 wait.</p>`,
 idea:`<p>Overwriting unfinished work is as risky as reading it. If you correct a sentence in a paragraph that a colleague then withdraws, your correction goes with it.</p>`}),
ch9a_x(22,4,{
 prompt:`<p>This schedule is nonrecoverable. Which single move makes it <b>strict</b>?</p>`,
 fig:ch9a_s({X:1,Y:1},'1 write X = 5;1 write Y = 6;2 read X;2 commit;1 commit'),
 o:['T1 commits just before T2 reads X.','T2 commits at the very end.','T1 commits just before T2 commits.','T1 writes Y just before it commits.'],a:0,
 miss:{1:{why:`Now T2 can be rolled back together with T1, but it still read X too early. The schedule is cascading.`,tag:'commit-order-vs-access'},2:{why:`This repairs the order of the commits only. T2 still read X while T1 was open, so the schedule is cascading.`,tag:'commit-order-vs-access'},3:{why:`Y plays no role, because T2 never uses it. The schedule stays nonrecoverable.`,tag:'unrelated-move'}},
 why:`<p>Strict means that T2 waits for the end of T1 before it uses X. With the commit in front of the read, the 5 is final when T2 gets it.</p>`,
 idea:`<p>There are two steps of improvement. Committing in the right order takes you from nonrecoverable to cascading, and reading late takes you to strict. Handing in your copy after your friend is good, and copying only after he has handed in is better.</p>`}),
ch9a_x(23,4,{
 prompt:`<p>How is this schedule described by the concurrency system and by the recovery system?</p>`,
 fig:ch9a_s({X:1,Y:1},'1 read X;2 write X = 5;2 write Y = 6;2 commit;1 read Y;1 commit'),
 o:['Serializable, and strict','Serializable, and cascading','Not serializable, but strict','Not serializable, and nonrecoverable'],a:2,
 miss:{0:{why:`The second part is right. But T1 meets T2 twice: it reads the old X and then the new Y, and no serial order gives both.`,tag:'strict-means-serializable'},1:{why:`T1 reads Y only after T2 has committed, so no rollback can spread. And the two conflicts ask for opposite orders.`,tag:'commit-order-vs-access'},3:{why:`The first part is right, but T1 never uses unfinished work. The 6 was committed when T1 read it.`,tag:'nonrecoverable-means-nonserializable'}},
 why:`<p>On X, T1 reads before T2 writes, so T1 would come first. On Y, T2 writes before T1 reads, so T2 would come first. That rules out every serial order. For recovery, only the time of the commit counts, and T2 had ended before anybody touched its data.</p>`,
 idea:`<p>Test both sides separately. The first looks only at the order of reads and writes, and the second needs to know where the commits are. Move a commit, and only the second answer can change.</p>`})
);

/* 5 Locks and two-phase locking */
QB.push(
ch9a_x(43,5,{
 prompt:`<p>T1 and T2 both hold a shared lock on X, and T3 waits for an exclusive lock on X. T1 and T2 have taken all their locks and do not need X any more, but both still have work to do. T1 follows rigorous two-phase locking, and T2 follows strict. What does T3 have to wait for?</p>`,
 o:[`For the end of T2, while T1 can release its lock earlier`,`For the end of T1, while T2 can release its lock earlier`,`For the end of both, because no lock is released before a commit`,`For neither, because an exclusive lock can stand beside shared ones`],a:1,
 miss:{0:{why:`The two techniques are exchanged. Rigorous is the one that keeps every lock to the end.`,tag:'strict-vs-rigorous'},2:{why:`This is true for rigorous. Strict keeps only its exclusive locks to the end, and this one is shared.`,tag:'strict-vs-rigorous'},3:{why:`An exclusive lock tolerates no other lock on the same data, not even a shared one.`,tag:'lock-compatibility'}},
 why:`<p>T3 needs X for itself alone, so both shared locks must be gone. T2 may release its shared lock as soon as it needs no further lock. T1 keeps all locks until its commit or rollback, the shared ones too.</p>`,
 idea:`<p>Here you see the price of rigorous locking. It adds nothing to the protection against cascading rollbacks, but a writer waits longer for every reader.</p>`}),
ch9a_x(25,5,{
 prompt:`<p>The lock scope is a <b>block</b>. T1 is updating row 12, and T2 is reading row 23. Now T3 wants to read row 13, T4 wants to update row 21, and T5 wants to read row 22. Who has to wait?</p>`,
 fig:ch9a_b(['PartNumber','PartName'],[[[11,'Bolt'],[12,'Nut'],[13,'Ring']],[[21,'Belt'],[22,'Hose'],[23,'Pump']]]),
 o:['Nobody','T3 only','T3, T4 and T5','T3 and T4'],a:3,
 miss:{0:{why:`This is right for a lock scope of one row, because all five need different rows.`,tag:'lock-scope-ignored'},1:{why:`T4 has to wait too. T2's shared lock covers the whole second block, and T4 wants to write there.`,tag:'shared-blocks-nobody'},2:{why:`T5 only reads, and the second block has a shared lock, so T5 can take one as well.`,tag:'shared-excludes'}},
 why:`<p>T1 holds an exclusive lock on the first block, so even the reader T3 waits. T2 holds a shared lock on the second block, which stops the writer T4 and lets the reader T5 in.</p>`,
 idea:`<p>First find the block of the wanted row, then compare the kinds of lock. With the whole table as scope, one update would stop every reader of every row.</p>`}),
ch9a_x(26,5,{
 prompt:`<p>A transaction does the following, in this order: it takes a shared lock on X, takes an exclusive lock on Y, releases X, commits, and releases Y. Which kinds of two-phase locking allow this?</p>`,
 o:['Basic and strict','Basic only','Basic, strict and rigorous','None of them'],a:0,
 miss:{1:{why:`Strict only asks that the exclusive lock is kept to the end, and it is.`,tag:'two-phase-names'},2:{why:`Rigorous also keeps shared locks to the end, and X is released before the commit.`,tag:'two-phase-names'},3:{why:`An early release is not forbidden as such. After it, the transaction takes no new lock, and that is what basic asks.`,tag:'release-before-commit'}},
 why:`<p>All locks are taken before the first one is released, so the two phases are respected. The lock that is released early is a shared one, which strict permits and rigorous does not.</p>`,
 idea:`<p>Go through three questions: is a lock taken after a release, is an exclusive lock released before the end, is any lock released before the end? A yes ends basic, strict or rigorous in turn. If Y were released early as well, only basic would be left.</p>`}),
ch9a_x(27,5,{
 prompt:`<p>Under <b>basic</b> two-phase locking, T1 writes X, takes its last lock, and releases X. T2 takes a lock on X and reads it. Then T1 rolls back. Which statement is right?</p>`,
 o:['T1 broke the rules when it released X before its end.','T2 can go on, because it had a proper lock on X.','The rules were kept, and T2 has to roll back too.','The locks prevent T1 from rolling back now.'],a:2,
 miss:{0:{why:`This breaks the rules of strict and rigorous. Basic allows a release once no new lock is taken.`,tag:'two-phase-names'},1:{why:`The lock was proper, but the value was not final. T2 has read an X that is now taken back.`,tag:'lock-means-committed'},3:{why:`A rollback needs no permission from readers. T2 is still open, so it can be rolled back as well.`,tag:'reader-committed'}},
 why:`<p>All three kinds give serializable schedules, but only strict and rigorous also prevent cascading rollbacks. Basic lets the unfinished X out, and that is the price of the shorter wait.</p>`,
 idea:`<p>Correct order and safe rollback are two separate gifts. A shop that hands over goods before the payment is final serves people in the right order and may still have to ask for the goods back.</p>`}),
ch9a_x(28,5,{
 prompt:`<p>T1 gives every lock back as early as its technique allows. It has a shared lock on X and an exclusive lock on Y, takes its last lock at minute 2, needs X and Y until minute 4, and commits at minute 10. At minute 3, T2 asks to write X and T3 asks to read Y. When do they get their locks under <b>strict</b> two-phase locking?</p>`,
 o:['T2 at minute 4, and T3 at minute 4','T2 at minute 4, and T3 at minute 10','T2 at minute 10, and T3 at minute 10','T2 at minute 10, and T3 at minute 4'],a:1,
 miss:{0:{why:`This is basic two-phase locking, where both locks can go as soon as they are not needed.`,tag:'two-phase-names'},2:{why:`This is rigorous, where T1 keeps the shared lock on X to the end as well.`,tag:'two-phase-names'},3:{why:`The two are swapped. What counts is the lock that T1 holds, and on X it is only a shared one.`,tag:'lock-kinds-swapped'}},
 why:`<p>Strict keeps exclusive locks until the commit and may release shared locks in the contract phase. So X is free at minute 4, and Y only at minute 10.</p>`,
 idea:`<p>Look at the lock of the holder and not at the wish of the one who waits. A reader can wait longer than a writer, if the reader wants data that somebody is changing.</p>`})
);

/* 6 Deadlock and snapshot isolation */
QB.push(
ch9a_x(29,6,{
 prompt:`<p>T1 to T5 each hold an exclusive lock on one item: T1 on A, T2 on B, T3 on C, T4 on D and T5 on E. T1 waits for B, T2 waits for C, and T4 waits for A. T3 and T5 are running. T3 now asks for one more item. Which request does <b>not</b> lead to a deadlock?</p>`,
 o:['A','B','D','E'],a:3,
 miss:{0:{why:`A belongs to T1, which waits for T2, which waits for T3 itself. The circle is closed.`,tag:'long-cycle-missed'},1:{why:`B belongs to T2, and T2 is already waiting for T3.`,tag:'chain-vs-cycle'},2:{why:`D belongs to T4. Nobody waits for T4, but T4 waits for T1, T1 for T2 and T2 for T3.`,tag:'long-cycle-missed'}},
 why:`<p>T3 would wait for T5, and T5 waits for nobody. When T5 ends, T3 goes on, and then the others can follow. All the other owners are waiting for T3, directly or in a chain.</p>`,
 idea:`<p>From the owner of the wanted item, follow the waiting until it stops or comes back. If you wait for a colleague who is free, there is no problem, but if he waits for someone who waits for you, nobody will ever begin.</p>`}),
ch9a_x(30,6,{
 prompt:`<p>The database uses strict two-phase locking. What happens here?</p>`,
 fig:ch9a_s({X:1},'1 read X;2 read X;1 write X = 5;2 write X = 8'),
 o:['Nothing special, because only one data item is used','T1 writes X, and T2 waits until T1 commits','A deadlock, because each holds a shared lock that stops the other','Both write, and the 8 is the final value'],a:2,
 miss:{0:{why:`One item is enough. Both transactions hold a lock on it, and both want a stronger one.`,tag:'deadlock-needs-two-items'},1:{why:`T1 cannot write yet, because T2 still has its shared lock on X.`,tag:'readers-beside-writer'},3:{why:`This is what would happen without any locks.`,tag:'no-locks'}},
 why:`<p>Both reads succeed, because shared locks can stand together. T1 then waits for T2 to give up its shared lock, and T2 waits for T1 to do the same. Neither will, because each still wants to write.</p>`,
 idea:`<p>The usual picture has two items, but what makes a deadlock is the circle of waiting. Two people who share one pen and each say "after you" will never write anything.</p>`}),
ch9a_x(44,6,{
 prompt:`<p>Which technique makes a deadlock impossible, although a transaction may hold one lock while it waits for another?</p>`,
 o:[`Data ordering`,`Aggressive locking`,`Cycle detection`,`Rigorous two-phase locking`],a:0,
 miss:{1:{why:`It also makes deadlock impossible, but in a different way. A transaction that has to wait holds nothing.`,tag:'aggressive-vs-ordering'},2:{why:`It lets the deadlock happen and then rolls one transaction back.`,tag:'prevent-vs-repair'},3:{why:`It keeps all locks to the end and gives good schedules, but two such transactions can still wait for each other.`,tag:'two-phase-allows-deadlock'}},
 why:`<p>With a fixed order, a transaction may hold X and wait for Y, but nobody who holds Y can be waiting for X. All waiting goes in one direction, and so it can never form a cycle.</p>`,
 idea:`<p>A deadlock needs holding while waiting, and it needs different orders. Aggressive locking takes away the first, and data ordering takes away the second.</p>`}),
ch9a_x(32,6,{
 prompt:`<p>T1 has been running for a long time and holds a lock on X. T2 has waited for X longer than the timeout period. There are no other transactions. What do timeout and cycle detection do?</p>`,
 o:['Both roll back one of the two transactions.','Timeout rolls one back, and cycle detection does nothing.','Cycle detection rolls one back, and timeout does nothing.','Neither does anything, because T1 will finish.'],a:1,
 miss:{0:{why:`T1 waits for nobody, so there is no cycle to find.`,tag:'chain-vs-cycle'},2:{why:`It is the other way round. Cycle detection looks for a circle, and timeout looks at the clock.`,tag:'deadlock-techniques'},3:{why:`T1 will finish, but timeout does not know that. It only sees that a wait has become too long.`,tag:'timeout-knows-deadlock'}},
 why:`<p>A long wait is not a deadlock. Timeout cannot tell them apart and rolls back a transaction that would have got its lock in the end. Cycle detection finds one wait and no circle, so it leaves both alone.</p>`,
 idea:`<p>A simple alarm also rings when nothing is wrong. A shop that cancels every order after an hour of silence will lose some honest customers who were only slow.</p>`}),
ch9a_x(33,6,{
 prompt:`<p>X = 3 and Y = 8 at the start, and the database uses standard snapshot isolation. What are X and Y at the end?</p>`,
 fig:ch9a_s({X:3,Y:8},'1 read X;2 read Y;1 Y = X + 1;2 X = Y * 2;1 write Y;2 write X;1 commit;2 commit'),
 o:['X = 8 and Y = 4','X = 16 and Y = 17','X = 3 and Y = 8','X = 16 and Y = 4'],a:3,
 miss:{0:{why:`This is the serial schedule T1, T2, where T2 reads the new Y.`,tag:'snapshot-reads-old'},1:{why:`This is the serial schedule T2, T1, where T1 reads the new X.`,tag:'snapshot-reads-old'},2:{why:`This would need both to be thrown away. They write different data, so no conflict is found and both commit.`,tag:'snapshot-read-conflict'}},
 why:`<p>Each transaction works on its own copy of the first values. T1 writes Y = 3 + 1 = 4, and T2 writes X = 8 x 2 = 16. The check compares only written data, Y against X, so both commit. No serial order gives this pair, which shows that snapshot isolation does not ensure serializable schedules.</p>`,
 idea:`<p>Two people who plan from yesterday's list can each be right and still not fit together. If a rule needs at least one doctor on duty, two doctors can both sign off because each still sees the other on the list.</p>`}),
ch9a_x(34,6,{
 prompt:`<p>Under standard snapshot isolation, the three transactions commit in the order T1, T2, T3. Which of them has to restart?</p>`,
 fig:ch9a_s({X:1,Y:1,Z:1},'1 read X;2 read Y;3 read Z;1 write Y = 5;2 write Z = 6;3 write Y = 7;1 commit;2 commit;3 commit'),
 o:['T3 only','T2 only','T2 and T3','None of them'],a:0,
 miss:{1:{why:`T2 read Y, which T1 has written, but reads do not cause a conflict here.`,tag:'snapshot-read-conflict'},2:{why:`T3 is right. T2 only read what T1 wrote, and its own write of Z meets no other write.`,tag:'snapshot-read-conflict'},3:{why:`T1 and T3 both write Y while they run together, and that is the one thing snapshot isolation checks.`,tag:'snapshot-no-check'}},
 why:`<p>The check looks for two concurrent transactions that write the same data. T1 has committed its Y first, so T3 finds a conflict, throws its snapshot away and starts again.</p>`,
 idea:`<p>The one who comes to commit second pays, and it pays late, after all its work is done. In a shared document without locks, the second person to save the same page has to redo it.</p>`})
);
