/* ICS 321 Chapter 7. Slide ids are stable, never rename them. Data and hooks in widgets.js; dependency logic in systems/db-nf. */
var LESSON={name:'Normal forms',
  sections:['Start','Repeated facts','Dependence','Finding the keys','First, second, third','Boyce-Codd','Splitting tables'],
  keyPoints:[
   'A fact is repeated when the column that decides it is not unique.',
   'B → A is a rule of the business: each B value goes with at most one A value. Rows can break it but never prove it.',
   'A candidate key is unique and minimal. A non-key column is in no candidate key at all.',
   'Second: non-key columns depend on the whole primary key. Third: whatever a non-key column depends on is unique.',
   'Boyce-Codd: whatever any column depends on is unique.',
   'To split, move the decided column out together with a copy of the column that decides it.'],
  reading:'Chapter 7 of the course zyBook, sections 7.1 to 7.4'};
function ch7_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch7_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch7_c(h,k){return k?'<span class="lk" data-ln="'+k+'"><code>'+h+'</code></span>':'<code>'+h+'</code>'}
function ch7_d(b,a){return '<span class="ch7-dep"><code>'+b+'</code> → <code>'+a+'</code></span>'}
function ch7_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch7_f(id){return '<div class="ch7-fig" id="ch7-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Chapter 7',h:'One passenger, two names',hero:true,
 idea:ch7_p(
  'The airline keeps its bookings in one table. Passenger 222 has booked three flights, so her name, Elvira Yin, is written in three rows. One day she marries and asks to change her name. An employee finds a booking, corrects it and moves on to the next caller.',
  'Press the button and look at the table now. Two rows say one name and one row says another, for the same passenger number. Nothing in the table tells you which is right, and no key was broken, so the database accepted the change without a word.',
  'The mistake was not really the employee’s. It was possible because one fact was stored in three places. In this chapter we learn to see such a table before anyone uses it, to say exactly which column causes the trouble, and to <b>split the table so that every fact is written once</b>.'),
 b:ch7_f('start'),after:'ch7_start',
 key:'A fact stored in several rows can be changed in one and forgotten in the others.'},

{id:'repeated-fact',s:1,t:'Repeated facts',h:'A repeated value is fine, a repeated fact is not',
 idea:ch7_p(
  'Look down any column of Booking and you will find repeated values. GC848 appears three times, First appears three times, and that is harmless. Three people are on the same flight, and each row says something new.',
  'Now look at two columns together. '+ch7_l('222 and Elvira Yin','fact:name')+' appear side by side three times, and each time they say the same thing: passenger 222 is called Elvira Yin. We learned that from the first row, so the other two add nothing. The book calls this '+ch7_t('redundancy')+', the repetition of <b>related values</b>.',
  'The same table repeats a second fact. '+ch7_l('First and 1','fact:zone')+', a fare class and its boarding zone, come together three times, because first class always boards from zone 1.',
  'Redundancy costs you twice. An update must find and change every copy, which makes it slower and harder to write. And if one copy is missed, the table holds two answers and nobody knows which to believe.'),
 b:ch7_f('repeat'),after:'ch7_repeat',
 key:'Redundancy is the same pair of related values in several rows, not the same value in several rows.'},

{id:'depends',s:2,t:'Dependence',h:'Which column decides which?',
 idea:ch7_p(
  'Elvira Yin stands in three rows, and so does GC848. Why did we call the first a repeated fact and the second only a repeated value? Because passenger 222 always comes with the same name but with three different flights. The airline gives each passenger number to one person, so once you know the number, the name is settled. The book says that PassengerName '+ch7_t('depends on','functional dependence')+' PassengerNumber, and writes it with an arrow that starts at the column that decides:',
  ch7_d('PassengerNumber','PassengerName'),
  'The exact meaning is: <b>each value on the left goes with at most one value on the right.</b> To test an arrow, take one value on the left, look at all its rows, and see whether the right side ever differs. This is called '+ch7_t('functional dependence')+'.',
  'The direction matters. Fare class decides the boarding zone, because First always goes with 1, Economy with 3 and Business with 3. Turn the arrow round and it fails: '+ch7_l('zone 3','val:BoardingZoneNumber=3')+' goes with Economy in one row and Business in another, so knowing the zone does not settle the class.',
  '“PassengerName depends on PassengerNumber” and “PassengerNumber decides PassengerName” say the same thing. In both, the arrow starts at the column that decides.'),
 b:ch7_f('depends'),after:'ch7_depends',
 key:'B → A, read “A depends on B”: each B value goes with at most one A value.'},

{id:'rows-cannot-prove',s:2,t:'Dependence',h:'Rows can break a rule but never prove it',
 idea:ch7_p(
  'In the five rows of Booking, each name also goes with only one number. So does the number depend on the name? The rows allow it today, but tomorrow a second passenger called Mary Hutcher may arrive with number 910. Press the button to add her. The arrow from name to number is broken by one new row.',
  'A dependence is a statement about every row there will ever be, so it cannot come from looking at a few rows. It comes from a <b>business rule</b>, such as “each passenger number belongs to one person” or “each student receives one letter grade in a course”.',
  'What rows can do is the opposite: show that an arrow is false. If two rows already have the same value on the left and different values on the right, the arrow is wrong, and no later row can repair it. So rows can prove that a column does <i>not</i> depend on another.',
  'In an exam this means reading the sentence above the table before the table. The sentence gives the arrows. The rows only help you remove wrong ones.'),
 b:ch7_f('prove'),after:'ch7_prove',
 key:'One pair of rows can disprove a dependence. Only a rule about the business can establish it.'},

{id:'two-on-the-left',s:2,t:'Dependence',h:'When it takes two columns to decide',
 idea:ch7_p(
  'The name needed one column to decide it. Is there a fact that needs two? Look at the fare class of a booking. Not the passenger alone, because '+ch7_l('passenger 222','val:PassengerNumber=222')+' flies First once, Economy once and Business once. Not the flight alone, because the three people on '+ch7_l('GC848','val:FlightCode=GC848')+' sit in different classes. You must know both, so the left side has two columns:',
  ch7_d('(PassengerNumber, FlightCode)','FareClass'),
  'These two columns are also the primary key of Booking. (In Chapter 6 a passenger could book the same flight twice, so the key needed a booking number. Here a passenger books a flight only once.) That is no accident. A primary key value appears in one row only, and one row has one fare class, so <b>every column depends on the primary key</b>, always.',
  'It is worth seeing what that sentence does not say. PassengerName depends on the pair too, but it needs only half of it. The number settles the name and the flight adds nothing. That difference, between needing the whole key and needing a part, returns when we reach second normal form.',
  'One kind of arrow is true and useless. (FlightCode, FareClass) decides FareClass, obviously, because the answer is already on the left. The book calls this a '+ch7_t('trivial')+' dependence, and we ignore those from here on.'),
 b:ch7_f('two'),after:'ch7_two',
 key:'Every column depends on the primary key. Ask whether it needs the whole key or only a part.'},

{id:'why-repeated',s:2,t:'Dependence',h:'The cause of every repeated fact in this chapter',
 idea:ch7_p(
  'We can now say exactly why some facts are written many times and others once. Compare two arrows of Booking.',
  'PassengerNumber decides the name, and passenger 222 has three rows. The name must be filled in each time, and it can only be the same name, so the fact is copied. (PassengerNumber, FlightCode) decides the fare class, but that pair occurs in one row only, so the fare class is written once.',
  'The arrows are equally true. The difference is on their left side. A value that can appear in many rows drags its fact along into all of them, while a value that appears once cannot. So <b>a fact is repeated when the column that decides it is not unique.</b>',
  'A table with such an arrow does not have to show a repetition at this moment. If every passenger had one booking so far, all names would appear once. The repetition starts with the first passenger who books again, so look at the arrows, not only at today’s rows.'),
 b:ch7_f('cause'),after:'ch7_cause',
 key:'Dependence on a unique column is harmless. Dependence on a column that is not unique causes redundancy.'},

{id:'q-dep',s:2,t:'Check · Dependence',h:'A cinema and its halls',
 qfig:ch7_f('qdep'),qafter:'ch7_qdep',src:'Written for this deck',
 q:'Rule: each film has one director. A director may make several films. Which statement is certain?',
 o:['DirectorName → FilmTitle, because each director in the rows has one film.','FilmTitle → DirectorName, and it causes redundancy when a film has several shows.','FilmTitle → DirectorName, and it causes no redundancy because the rule is true.','No arrow can be stated, because rows cannot prove one.'],a:1,
 hint:'Take the arrow from the sentence, then ask whether its left side can appear in more than one row.',
 why:'The sentence says a film settles its director. FilmTitle is not unique in Show, since one film runs many times, so the director is copied with it.',
 whyNot:{0:'The rows happen to look that way, but the rule says a director may make several films, so the next row can break it.',2:'A true arrow can still cause repetition. What matters is whether its left side is unique.',3:'Rows cannot prove an arrow, but here a business rule states it.'}},

{id:'candidate',s:3,t:'Finding the keys',h:'Unique is not enough, a key must also be minimal',
 idea:ch7_p(
  'A fact is copied when the column that decides it is not unique, so before we can judge a table we must know everything in it that <i>is</i> unique. Booking has one such key. Course, with the columns CourseCode, DepartmentCode, CourseName and DepartmentChair, has more. Each course has its own CourseCode. Two departments may both teach Discrete Mathematics, but inside one department a course name is never used twice.',
  'So '+ch7_c('CourseCode','c:CourseCode')+' is unique, and the pair '+ch7_l('(DepartmentCode, CourseName)','c:DepartmentCode c:CourseName')+' is unique too. What about (CourseCode, DepartmentCode)? No two rows share it either, but the department adds nothing, because the code was already enough.',
  'A '+ch7_t('candidate key')+' is unique and '+ch7_t('minimal')+', which means you cannot remove any of its columns and still have a unique set. CourseCode and (DepartmentCode, CourseName) both pass. (CourseCode, DepartmentCode) is unique but not minimal, so it is not a candidate key.',
  'Minimal does not mean shortest. The pair has two columns, which makes it a composite key, and CourseCode has one, which makes it a simple key. Still both are minimal, because in the pair neither column can go. The designer picks one candidate key as the '+ch7_t('primary key')+'. <b>The others stay candidate keys</b>, whatever is picked.'),
 b:ch7_f('candidate'),after:'ch7_candidate',
 key:'Candidate key: unique, and it stops being unique if you remove any column. A table can have several.'},

{id:'find-keys',s:3,t:'Finding the keys',h:'The key that hides behind an arrow',
 idea:ch7_p(
  'Employee is the table where most people miss a key. It stores a licence number, the state that issued the licence, a name and a postal code. Licence numbers are unique only inside a state, and each postal code lies in one state.',
  'Two keys are easy to see: '+ch7_c('EmployeeID','c:EmployeeID')+' and '+ch7_l('(LicenseNumber, State)','c:LicenseNumber c:State')+'. To find the rest, collect everything a few columns settle. The arrows are EmployeeID to everything, (LicenseNumber, State) to EmployeeID, and PostalCode to State. Take LicenseNumber and PostalCode. The postal code settles the state. Now we hold the licence number and the state, which settle the employee, and the employee settles everything else. So '+ch7_l('(LicenseNumber, PostalCode)','c:LicenseNumber c:PostalCode')+' is unique as well.',
  'Is it minimal? A licence number alone repeats, since Texas and New York both issued 8242103. A postal code alone repeats, since two employees live in 10028-4316. Neither column can go, so this is a third candidate key.',
  'The method works for any table. Start with a few columns, follow the arrows and keep adding what they settle. <b>If you end up with every column, the set you started from is unique.</b> Then try to remove each column from it. Choose columns in the figure and watch the collection grow.',
  'There is a quick way to begin. If no arrow points to a column, no other column can give it to you, so <b>it is part of every key</b>. In Employee every column has an arrow pointing to it, so this does not help, but in many tables it finds half the key at once. Sometimes nothing smaller than all the columns together is unique, and then all of them form the key.'),
 b:ch7_f('findkeys'),after:'ch7_findkeys',
 key:'Follow the arrows from a set of columns. If they reach every column the set is unique, and if no column can be removed it is a candidate key.'},

{id:'non-key',s:3,t:'Finding the keys',h:'A non-key column is in no key at all',
 idea:ch7_p(
  'The rules in the next section protect some columns and leave others alone, and the border between the two decides many exam answers. A '+ch7_t('non-key column')+' is a column that belongs to <b>no candidate key</b>. It does not mean “every column except the primary key”.',
  'In Course the candidate keys are CourseCode and (DepartmentCode, CourseName). Three columns belong to some key, so only '+ch7_c('DepartmentChair','c:DepartmentChair')+' is a non-key column. Many people would also list CourseName, because it is not part of the primary key, and then get the next question wrong as well.',
  'In Employee, with its three keys, only the Name is left over. Notice how the third key changed this: before we found it, PostalCode looked like a non-key column.',
  'That is why the order of work matters. First all the candidate keys, then the non-key columns, and only then the normal form.'),
 b:ch7_f('nonkey'),after:'ch7_nonkey',
 key:'List every candidate key first. Whatever is in none of them is a non-key column.'},

{id:'q-keys',s:3,t:'Check · Candidate keys',h:'Rooms booked by the hour',
 qfig:ch7_f('qkeys'),qafter:'ch7_qkeys',src:'Written for this deck',
 q:'Rules: a room holds one meeting at a time, and a manager is in one meeting at a time. MeetingID is unique. Which are all the candidate keys?',
 o:['MeetingID only','MeetingID and (RoomCode, StartTime)','MeetingID, (RoomCode, StartTime) and (ManagerID, StartTime)','MeetingID, (RoomCode, ManagerID) and StartTime'],a:2,
 hint:'Each rule that says “one at a time” makes something unique together with the time.',
 why:'A room and a start time settle one meeting, and so do a manager and a start time. In both pairs neither column is enough alone.',
 whyNot:{0:'MeetingID was chosen as primary key, but other columns can be unique too, and the rules make two more sets unique.',1:'This stops at the first rule. The rule about managers gives a key in the same way.',3:'One manager can use the same room every week, and many meetings start at the same time, so neither of the last two is unique.'}},

{id:'first',s:4,t:'First, second, third',h:'First normal form: the table has a primary key',
 idea:ch7_p(
  'A '+ch7_t('normal form')+' is a rule that a table must pass, and each higher form allows less redundancy than the one before. The lowest asks for very little. A table is in '+ch7_t('first normal form')+' when it <b>has a primary key</b>.',
  'Imagine it had none, and two rows were exactly the same by mistake. You could not remove just one of them, because nothing tells them apart. With a primary key this cannot happen, since the key values of two rows always differ. And every non-key column depends on the primary key, because one key value has one row and a cell holds one value. A primary key may not contain NULL, so a table can always be given one if it has no duplicate rows and no NULLs: at worst, all its columns together.',
  'You will see first normal form described in four ways: it has a primary key, its non-key columns depend on the primary key, it has no duplicate rows, and each cell holds exactly one value. The first three mean the same. <b>The last one is weaker</b>, because it is true of any table in a relational database, even a table with duplicate rows and no key.',
  'In relational theory a table is a set of rows, and a set never holds the same row twice, so in theory every table is in first normal form. Tables with duplicate rows do exist in practice, for example when outside data is loaded into a temporary table before it is cleaned. And do not let “one value” confuse you: Elvira Yin is one value, although it is made of many letters.'),
 b:ch7_f('first'),after:'ch7_first',
 key:'First normal form: a primary key, therefore no duplicate rows. Redundancy is still allowed.'},

{id:'second',s:4,t:'First, second, third',h:'Second normal form: no column may need only a part of the key',
 idea:ch7_p(
  'Back to the passenger with two names. The primary key of Booking is (PassengerNumber, FlightCode), and PassengerName needs only the first half of it. That half is not unique by itself, so the name is repeated.',
  'A table is in '+ch7_t('second normal form')+' when no non-key column is decided by <b>only a part</b> of the primary key. Every column depends on the key, but it must need the whole of it. Booking fails because of one column, so we move that column out. A new table, Passenger, holds PassengerNumber and PassengerName, and each passenger now has one row there.',
  'What stays behind matters as much as what leaves. PassengerNumber is still in Booking, because otherwise we could not find the name again. In the new table it is the primary key, and in Booking it is a foreign key.',
  'A primary key with a single column has no parts, so a table with such a key is in second normal form automatically. This also means that a poor table can pass just because of the key somebody picked. Automatic is not the same as free of redundancy.'),
 b:ch7_f('second'),after:'ch7_second',
 key:'Second: every non-key column needs the whole primary key. A one-column primary key passes by itself.'},

{id:'third',s:4,t:'First, second, third',h:'Third normal form: nothing but the key',
 idea:ch7_p(
  'The name is gone from Booking, but '+ch7_l('First and 1','fact:zone')+' still stand together in three rows. This time no part of the key is to blame. BoardingZoneNumber depends on FareClass, and FareClass is an ordinary column in the middle of the table.',
  'When the primary key is the only key, '+ch7_t('third normal form')+' means that no non-key column depends on another non-key column. People remember the first three forms with one sentence: every non-key column depends on <b>the key, the whole key, and nothing but the key.</b> Depending on the key is first normal form, on the whole key is second, and on nothing but the key is third.',
  'The repair is the same move as before. BoardingZoneNumber leaves with a copy of FareClass, and the new table Fare says once that First is zone 1, Economy 3 and Business 3. FareClass stays in Booking and points there. In this example the two tables also pass the stricter form we meet later, but third is all that this step asked for.',
  'Zone 3 now appears twice in Fare, and that is not redundancy. The rows say two different things, one about Economy and one about Business.'),
 b:ch7_f('third'),after:'ch7_third',
 key:'With one key, third means: no non-key column depends on another non-key column. The deciding column stays behind as a foreign key.'},

{id:'third-formal',s:4,t:'First, second, third',h:'The exact definition, for tables with several keys',
 idea:ch7_p(
  'The rule on the last slide works when the primary key is the only key. Course has two, CourseCode and (DepartmentCode, CourseName), and here the rule misses a repeated fact. DepartmentCode decides DepartmentChair, so the same chair is written once for every course of the department. But DepartmentCode belongs to a candidate key. It is not a non-key column, so a rule about non-key columns deciding each other sees nothing wrong.',
  'The exact definition stops asking what kind of column decides, and asks whether it is unique. <b>A table is in third normal form if, whenever a non-key column A depends on a column B, then B is unique.</b>',
  'To use it, take one arrow at a time. If the arrow ends at a key column, leave it alone, because third normal form protects only non-key columns. (Moving a key column out would tear a key apart, and we will see the price of that soon.) If it ends at a non-key column, the columns it starts from must be unique. DepartmentCode → DepartmentChair ends at a non-key column and starts from a code that repeats, so Course fails, and the chair has to move out.',
  'Unique does not mean minimal here. (CourseCode, DepartmentCode) also decides the chair. The department is not needed for that, but the pair never repeats, so nothing is copied and no rule is broken.',
  'Second and third normal form differ in one more way. Third speaks of unique columns and never of the primary key, so <b>choosing another primary key cannot change the verdict</b>. Second asks about parts of the primary key, so there it can. With (DepartmentCode, CourseName) as primary key, the chair depends on a part of it, and Course fails second already.'),
 b:ch7_f('formal'),after:'ch7_formal',
 key:'Third, exactly: if a non-key column depends on B, then B is unique.'},

{id:'q-form',s:4,t:'Check · Normal forms',h:'The highest form it reaches',
 qfig:ch7_f('qform'),qafter:'ch7_qform',src:'Written for this deck',
 q:'OrderNumber is the only candidate key. Each city belongs to one delivery zone. What is the highest normal form of this table?',
 o:['It is not in first normal form, because Riyadh is repeated.','First normal form','Second normal form','Third normal form'],a:2,
 hint:'The primary key has one column. What does that settle, and which arrow is left?',
 why:'A one-column primary key passes second normal form. But CityName decides DeliveryZone, both are non-key columns, and a city repeats, so it fails third.',
 whyNot:{0:'A repeated value does not matter for first normal form. The table has a primary key, and that is all it asks.',1:'To fail second, a column must depend on part of the primary key, and one column has no parts.',3:'DeliveryZone depends on CityName, which is not unique, so the zone is repeated for every order from the same city.'}},

{id:'bcnf',s:5,t:'Boyce-Codd',h:'What third normal form lets through',
 idea:ch7_p(
  'In this company an employee has at most one task on each project, and a task name is never used in two projects. The table says who does what. Its primary key is (EmployeeID, ProjectName).',
  'One of the projects is called Performance reviews, and one of its tasks is called Review Jiho Chen. '+ch7_l('These two values','fact:task')+' stand together in three rows, so the fact that this task belongs to that project is repeated. The cause is the usual one: the task settles its project, and one task is given to several employees, so TaskName is not unique.',
  'Yet the table is in third normal form. That definition looks only at arrows that end in a non-key column, and ProjectName is part of the primary key, so its arrow is never examined.',
  '<b>'+ch7_t('Boyce-Codd normal form')+' takes the same definition and removes the word “non-key”</b>: whenever any column A depends on B, B is unique. Now the arrow from TaskName counts, and the table fails. We split it as always. ProjectName leaves with a copy of TaskName, and in the new table TaskName is unique, because each task has one project.',
  'The remaining table, EmployeeTask, has two columns and both form its key. No arrow is left in it.'),
 b:ch7_f('bcnf'),after:'ch7_bcnf',
 key:'Boyce-Codd: if any column depends on B, then B is unique. Third normal form asks this only for non-key columns.'},

{id:'bcnf-employee',s:5,t:'Boyce-Codd',h:'One arrow, two verdicts',
 idea:ch7_p(
  'Employee has the arrow that separates the two forms most clearly. Each postal code lies in one state, so '+ch7_d('PostalCode','State')+', and two pairs of employees share a postal code, so PostalCode is not unique.',
  'Ask third normal form first. It wants to know whether State is a non-key column. State belongs to the candidate key (LicenseNumber, State), so it is not, and this arrow is excused. The only non-key column is Name, which depends on the three candidate keys and nothing else. <b>Third normal form: yes.</b>',
  'Now ask Boyce-Codd. It does not care what State is. It sees an arrow whose left side repeats. <b>Boyce-Codd: no.</b> And the redundancy is real: that 94015-1648 lies in California is written twice.',
  'If State moves out to a table with PostalCode as its key, no such arrow is left in Employee, and it reaches Boyce-Codd. The state can still be found through the postal code. The price is that LicenseNumber and State now live in different tables, so one UNIQUE constraint can no longer watch over the pair.',
  'A shortcut comes with this. The two verdicts can differ only when some non-unique column decides a column that is <i>inside</i> a candidate key. If you see no such arrow, a table in third normal form is in Boyce-Codd too. In particular, when the only candidate key is a single column, there is nothing inside it to point at, so third and Boyce-Codd always agree.'),
 b:ch7_f('employee'),after:'ch7_employee',
 key:'Third excuses an arrow that ends inside a candidate key. Boyce-Codd excuses nothing.'},

{id:'ladder',s:5,t:'Boyce-Codd',h:'Turn the arrows on and off',
 idea:ch7_p(
  'The normal forms are a sequence. A table that passes one has passed all the earlier ones, so “it is in third normal form” also says that it is in second and first. Exam questions therefore ask for the <i>highest</i> form. The table in the figure has the primary key (A, B), and C and D are ordinary columns. Before you touch anything only the key decides something, so it is in Boyce-Codd.',
  'Switch on C → D. An ordinary column now decides another ordinary column, which third normal form forbids, so the table is only in second. Try B → D instead. Now a part of the key decides an ordinary column, which second normal form forbids, so the table is only in first. With both arrows on, the worse one counts, and the table stays in first.',
  'Leave both on and add D → B. You would expect a third arrow to make things worse, but the table climbs to third normal form. The reason is that <b>an arrow can create a new key.</b> A and D together now give B, and A and B give everything, so (A, D) is a candidate key too, and D is a key column. (So is C, because A and C give D.) Second and third normal form protect only non-key columns, so they no longer look at the two arrows that end at D.',
  'Boyce-Codd protects every column, and D is not unique, so the table fails there. If you had judged the arrows before looking for all the candidate keys, you would have answered “first” when the answer is “third”.',
  'Above Boyce-Codd stand fourth normal form, which removes multivalued dependencies, and fifth, which removes join dependencies. Both kinds involve three or more columns and are rare, so the book treats Boyce-Codd as the goal, <b>the gold standard for tables that change often</b>.'),
 b:ch7_f('ladder'),after:'ch7_ladder',
 key:'With key (A, B): B → D stops at first, C → D stops at second, D → B stops at third.'},

{id:'q-bcnf',s:5,t:'Check · Boyce-Codd',h:'Tutors and languages',
 qfig:ch7_f('qbcnf'),qafter:'ch7_qbcnf',src:'Written for this deck',
 q:'Rules: a student has one tutor per language, and each tutor teaches one language. The primary key is (StudentID, Language). Which is true?',
 o:['It is in second but not third, because Language depends on TutorID.','It is in Boyce-Codd, because every column belongs to some candidate key.','It is in third but not Boyce-Codd, because TutorID is not unique.','It is in first but not second, because TutorID depends on a part of the key.'],a:2,
 hint:'Find the arrow that does not start at a key, then ask whether the column it ends at is a non-key column.',
 why:'TutorID → Language, and a tutor has many students, so the left side repeats. Language is in a candidate key, so third excuses it and Boyce-Codd does not.',
 whyNot:{0:'Right arrow, wrong form. Third fails only when the arrow ends in a non-key column, and Language is part of the key.',1:'That is the reason it passes third. Boyce-Codd looks at the left side of the arrow, and TutorID repeats.',3:'A tutor is settled by student and language together. Neither alone is enough.'}},

{id:'normalize',s:6,t:'Splitting tables',h:'From a wide table to clean ones',
 idea:ch7_p(
  'Until now the slide pointed at the bad column for you. In the exam you must find it yourself, so here is a new table, Registration. Splitting tables until they reach a higher normal form is called '+ch7_t('normalization')+', and it is the last step of logical design. A student registers for a course in a term, and each registration has its own code.',
  'First find what is unique, reduced to the columns that are needed. RegistrationCode is, and so is '+ch7_l('(StudentID, CourseNumber, Term)','c:StudentID c:CourseNumber c:Term')+', since nobody registers twice for the same course in the same term.',
  'Then look for columns that depend on something that is not one of these unique sets. '+ch7_l('CourseName and Credit','c:CourseName c:Credit')+' depend on CourseNumber, which is only a part of the unique set, and many students take Math 240. That is the repeated fact.',
  'Which form does this break? The primary key here is RegistrationCode, a single column, so second is passed and it is third that fails. If the three columns were the primary key, second would fail already. Either way the repair is the same. CourseName and Credit leave together, because the same column decides both, and one new table is enough. CourseNumber goes with them as the primary key of Course, and also stays in Registration as a foreign key.',
  '<b>Nothing is lost.</b> For any registration we can still read the course name, by following CourseNumber into Course. It just takes a join.'),
 b:ch7_f('normalize'),after:'ch7_normalize',
 key:'Find the unique columns, find what depends on anything else, move it out with a copy of what decides it.'},

{id:'two-causes',s:6,t:'Splitting tables',h:'Two causes, so two new tables',
 idea:ch7_p(
  'A garage writes one row for each repair. A car is repaired at most once a day, so RepairID is unique and so is (PlateNumber, RepairDate). Each plate belongs to one car model, and each mechanic has one name.',
  'Two columns repeat and still decide something. '+ch7_c('PlateNumber','c:PlateNumber')+' is a part of the unique pair, and it decides CarModel. '+ch7_c('MechanicID','c:MechanicID')+' is in no key at all, and it decides MechanicName.',
  'With RepairID as the primary key, both break third normal form. Each cause gets its own table. CarModel moves to Car with PlateNumber, and MechanicName moves to Mechanic with MechanicID. Three tables result, the original and two new ones, and the original keeps RepairID, PlateNumber, RepairDate and MechanicID.',
  'It is tempting to put car and mechanic facts in one new table. That would build the next problem: a car can be served by many mechanics, so its model would be repeated again. <b>One new table for each repeating column that decides something, not one for all.</b>'),
 b:ch7_f('causes'),after:'ch7_causes',
 key:'Count the different non-unique columns that decide something. Each one becomes the key of a new table.'},

{id:'lossy',s:6,t:'Splitting tables',h:'A split that invents rows',
 idea:ch7_p(
  'In every split so far, a column moved out together with the column that decides it. Is that necessary, or could we split over any column we like? A hospital keeps the floor and the phone number of each doctor. Doctors D1 and D2 both work on floor 2, and each has a phone of their own.',
  'Suppose somebody splits this into (DoctorID, FloorNumber) and (FloorNumber, PhoneNumber). Every value is still stored somewhere, so it looks safe. Now ask for the phone of D1. The first table says floor 2, and the second table has two phones for floor 2. The join cannot know which one is right, so it returns both.',
  'Two rows went in and four come out, and '+ch7_l('two of them were never true','fact:false')+'. <b>The information that was lost is which phone belongs to which doctor</b>, although no value was deleted.',
  'The splits on the earlier slides were safe because the shared column was unique in one of the two new tables. CourseNumber is the primary key of Course, so each registration finds exactly one course. FloorNumber is unique in neither table. That is why we always move a column out together with the column that decides it.'),
 b:ch7_f('lossy'),after:'ch7_lossy',
 key:'The column that both new tables share must be the key of one of them. Otherwise the join returns rows that were never true.'},

{id:'lab',s:6,t:'Splitting tables',h:'Three repairs on one table',
 idea:ch7_p(
  'The lab gives you one table with eight columns: StudentID, CourseDepartment, CourseNumber, Term, Grade, Credit, ProfessorID and ProfessorName. A grade belongs to one student in one course in one term, so the first four columns form the primary key. Each repair below is one tab in the figure.',
  'Start with Credit. A course has fixed credits, so the department and the number decide Credit, whoever the student is. They are only a part of the key, and that breaks <b>second</b> normal form. Credit moves to a table Course.',
  'Next is ProfessorName. It is decided by ProfessorID, which stands outside the primary key and repeats, and that breaks <b>third</b>. The name moves to a table Professor.',
  'The last problem is hidden inside the key. A professor teaches at most one course in a term, so (ProfessorID, Term) decides the department and the number. Both are key columns, so third normal form does not look at this arrow, but the pair repeats once for every student in the class, and that breaks <b>Boyce-Codd</b>. The department and the number move to ProfessorCourse, whose key is (ProfessorID, Term).',
  'Now StudentCourse has lost two columns of its own primary key, so it needs a new one. It keeps StudentID, Term, ProfessorID and Grade. The professor and the term still tell you the course, so (StudentID, Term, ProfessorID) picks out one grade and becomes the primary key. One table has become four.'),
 b:ch7_f('lab'),after:'ch7_lab',
 key:'When key columns move out, the old table needs a new primary key from what is left.'},

{id:'denormalize',s:6,t:'Splitting tables',h:'When repeated facts are worth it',
 idea:ch7_p(
  'After all this work, some designers join the tables back together on purpose. This is '+ch7_t('denormalization')+', and in the right place there is a good reason for it.',
  'Redundancy hurts when data changes, because every copy must change. A database used mostly for reports loads its data and then reads it thousands of times. There the danger of a forgotten copy is small, while matching the rows of three tables for every report costs time again and again. So Booking, Passenger and Fare can be stored as the one wide table we started with, and the report reads it without a join.',
  'The price is a lower normal form, and how low depends on which table you join back. Passenger is joined on PassengerNumber, a part of the key of Booking, so the wide table is only in first. If you joined back only Fare, on FareClass, an ordinary column that repeats, the table would be in second. A database that changes often sometimes has one such table too, but there it needs more care.',
  'Not every query becomes faster. The rows are wider, so a query that never needed the join, such as counting bookings, now reads more data than before. <b>Only queries that used to join gain.</b>'),
 b:ch7_f('denorm'),after:'ch7_denorm',
 key:'Denormalize tables that are read much and changed rarely. It saves joins and brings the redundancy back.'},

{id:'q-split',s:6,t:'Check · Splitting',h:'What stays behind?',
 qfig:ch7_f('qsplit'),qafter:'ch7_qsplit',src:'Written for this deck',
 q:'LoanID is unique, and each member has one phone number. The table is split to reach Boyce-Codd. Which columns remain in Loan?',
 o:['LoanID, BookCode and LoanDate','LoanID, BookCode, LoanDate and MemberPhone','LoanID, BookCode, LoanDate and MemberID','LoanID, BookCode, LoanDate, MemberID and MemberPhone'],a:2,
 hint:'After the split you must still be able to find the phone number of the person who has a book.',
 why:'MemberPhone moves to a new table with MemberID as its key. MemberID also stays in Loan as the foreign key that leads there.',
 whyNot:{0:'Without MemberID nobody could tell who borrowed the book.',1:'This keeps the repeated fact and removes the column that decides it.',3:'Nothing was removed, so the phone is still repeated for every loan of the same member.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
