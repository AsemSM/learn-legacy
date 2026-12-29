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
  'The airline keeps its bookings in one table. Passenger 222 has booked three flights, so her name, Elvira Yin, is written in three rows. When she marries and changes her name, an employee corrects only one of them.',
  'Press the button: one passenger number now has two names, and nothing tells you which is right. The database accepted this, because no key was broken.',
  'This chapter shows how to see such a table in advance, find the column that causes the trouble, and <b>split the table so that every fact is written once</b>.'),
 b:ch7_f('start'),after:'ch7_start',
 key:'A fact stored in several rows can be changed in one and forgotten in the others.'},

{id:'repeated-fact',s:1,t:'Repeated facts',h:'A repeated value is fine, a repeated fact is not',
 idea:ch7_p(
  'In the table Booking, GC848 appears three times. That is harmless, because three people are on the same flight and each row says something new.',
  'But '+ch7_l('222 and Elvira Yin','fact:name')+' also appear together three times, and each time they say the same thing. The book calls this '+ch7_t('redundancy')+', the repetition of <b>related values</b>. '+ch7_l('First and 1','fact:zone')+', a fare class and its boarding zone, are repeated in the same way, because first class always boards from zone 1.',
  'Redundancy makes updates slower and harder to write, because every copy must be changed. If one is missed, the table holds two answers and nobody knows which to believe.'),
 b:ch7_f('repeat'),after:'ch7_repeat',
 key:'Redundancy is the same pair of related values in several rows, not just the same value.'},

{id:'depends',s:2,t:'Dependence',h:'Which column decides which?',
 idea:ch7_p(
  'Passenger 222 always comes with the same name but with three different flights. The airline gives each passenger number to one person, so the number settles the name. The book says that PassengerName '+ch7_t('depends on','functional dependence')+' PassengerNumber, and writes it with an arrow that starts at the column that decides:',
  ch7_d('PassengerNumber','PassengerName'),
  'This '+ch7_t('functional dependence')+' means that <b>each value on the left goes with at most one value on the right.</b> To test it, see whether one value on the left ever has two different values on the right.',
  'The direction matters. Fare class decides the boarding zone, because First always goes with 1, Economy with 3 and Business with 3. But '+ch7_l('zone 3','val:BoardingZoneNumber=3')+' goes with both Economy and Business, so the zone does not decide the class.'),
 b:ch7_f('depends'),after:'ch7_depends',
 key:'B → A is read “A depends on B” or “B decides A”: each B value goes with at most one A value.'},

{id:'rows-cannot-prove',s:2,t:'Dependence',h:'Rows can break a rule but never prove it',
 idea:ch7_p(
  'In the five rows of Booking, each name goes with only one number. But the name does not decide the number, because a second Mary Hutcher may arrive tomorrow with number 910. Press the button to add her, and this one row breaks the arrow.',
  'A dependence is a statement about every row there will ever be, so it comes from a <b>business rule</b>, such as “each passenger number belongs to one person” or “each student receives one letter grade in a course”.',
  'Rows can only show that a column does <i>not</i> depend on another. Two rows with the same value on the left and different values on the right make the arrow false for ever.',
  'So in an exam, take the arrows from the sentence above the table, not from its rows.'),
 b:ch7_f('prove'),after:'ch7_prove',
 key:'One pair of rows can disprove a dependence. Only a rule about the business can establish it.'},

{id:'two-on-the-left',s:2,t:'Dependence',h:'When it takes two columns to decide',
 idea:ch7_p(
  'The fare class of a booking needs two columns to decide it. '+ch7_l('Passenger 222','val:PassengerNumber=222')+' flies in three different classes, and the three people on '+ch7_l('GC848','val:FlightCode=GC848')+' sit in different classes, so you must know both:',
  ch7_d('(PassengerNumber, FlightCode)','FareClass'),
  'These two columns are also the primary key of Booking. (In Chapter 6 a passenger could book the same flight twice, so the key needed a booking number. Here that is not possible.) A primary key value appears in one row only, and that row has one value in each column, so <b>every column depends on the primary key</b>, always.',
  'But PassengerName does not need the whole key, because the number alone settles it. Second normal form is about this difference.',
  'An arrow like (FlightCode, FareClass) → FareClass is true but useless, because the answer is already on the left. It is called a '+ch7_t('trivial')+' dependence, and we ignore those.'),
 b:ch7_f('two'),after:'ch7_two',
 key:'Every column depends on the primary key. Ask whether it needs the whole key or only a part.'},

{id:'why-repeated',s:2,t:'Dependence',h:'The cause of every repeated fact in this chapter',
 idea:ch7_p(
  'In Booking, PassengerNumber decides the name, and passenger 222 has three rows, so the same name is copied into each. (PassengerNumber, FlightCode) decides the fare class, but that pair occurs in one row only, so the fare class is written once.',
  'Both arrows are true, and the difference is on their left side: <b>a fact is repeated when the column that decides it is not unique.</b>',
  'A table with such an arrow may show no repetition yet, because a name is repeated only when its passenger books again. So judge the arrows, not only today’s rows.'),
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
  'A fact is copied when the column that decides it is not unique, so we must know everything in a table that <i>is</i> unique. In the table Course, each course has its own '+ch7_c('CourseCode','c:CourseCode')+'. Two departments may both teach Discrete Mathematics, but inside one department a course name is never used twice, so '+ch7_l('(DepartmentCode, CourseName)','c:DepartmentCode c:CourseName')+' is unique too.',
  'A '+ch7_t('candidate key')+' is unique and '+ch7_t('minimal')+', which means that no column can be removed without losing uniqueness. Both pass. (CourseCode, DepartmentCode) is unique but not minimal, because the code alone is enough, so it is not a candidate key.',
  'Minimal does not mean shortest. The pair is a composite key, with several columns, and CourseCode is a simple key, with one, but both are minimal. The designer picks one candidate key as the '+ch7_t('primary key')+', and <b>the others stay candidate keys</b>.'),
 b:ch7_f('candidate'),after:'ch7_candidate',
 key:'Candidate key: unique, and it stops being unique if you remove any column. A table can have several.'},

{id:'find-keys',s:3,t:'Finding the keys',h:'The key that hides behind an arrow',
 idea:ch7_p(
  'The table Employee stores an employee ID, a name, a postal code, a licence number and the state that issued the licence. Licence numbers are unique only inside a state, and each postal code lies in one state.',
  'Two keys are easy to see: '+ch7_c('EmployeeID','c:EmployeeID')+' and '+ch7_l('(LicenseNumber, State)','c:LicenseNumber c:State')+'. Most people miss the third, '+ch7_l('(LicenseNumber, PostalCode)','c:LicenseNumber c:PostalCode')+'. The postal code settles the state, and the licence number with the state settles the employee and so everything else. Each column alone repeats, because Texas and New York both issued licence 8242103 and two employees live in 10028-4316, so the pair is also minimal.',
  'For any table, start with a few columns, follow the arrows and keep adding what they settle. <b>If you end up with every column, the set you started from is unique.</b> Then try to remove each column from it.',
  'If no arrow points to a column, nothing else can give it to you, so <b>it is part of every key</b>. (Employee has no such column.) Sometimes only all the columns together are unique, and then all of them form the key.'),
 b:ch7_f('findkeys'),after:'ch7_findkeys',
 key:'If the arrows lead from a set to every column, the set is unique. If also no column can be removed, it is a candidate key.'},

{id:'non-key',s:3,t:'Finding the keys',h:'A non-key column is in no key at all',
 idea:ch7_p(
  'A '+ch7_t('non-key column')+' belongs to <b>no candidate key</b>. It does not mean “every column except the primary key”, and this decides many exam answers, because some normal forms protect only non-key columns.',
  'In Course, with the keys CourseCode and (DepartmentCode, CourseName), only '+ch7_c('DepartmentChair','c:DepartmentChair')+' is a non-key column. A typical mistake is to list CourseName too, because it is not in the primary key.',
  'In Employee, with the keys EmployeeID, (LicenseNumber, State) and (LicenseNumber, PostalCode), it is only Name. If you miss the third key, PostalCode looks like a non-key column.'),
 b:ch7_f('nonkey'),after:'ch7_nonkey',
 key:'First list every candidate key, then the non-key columns, which are in none of them, and only then judge the normal form.'},

{id:'q-keys',s:3,t:'Check · Candidate keys',h:'Rooms booked by the hour',
 qfig:ch7_f('qkeys'),qafter:'ch7_qkeys',src:'Written for this deck',
 q:'Rules: a room holds one meeting at a time, and a manager is in one meeting at a time. MeetingID is unique. Which are all the candidate keys?',
 o:['MeetingID only','MeetingID and (RoomCode, StartTime)','MeetingID, (RoomCode, StartTime) and (ManagerID, StartTime)','MeetingID, (RoomCode, ManagerID) and StartTime'],a:2,
 hint:'Each rule that says “one at a time” makes something unique together with the time.',
 why:'A room and a start time settle one meeting, and so do a manager and a start time. In both pairs neither column is enough alone.',
 whyNot:{0:'MeetingID was chosen as primary key, but other columns can be unique too, and the rules make two more sets unique.',1:'This stops at the first rule. The rule about managers gives a key in the same way.',3:'One manager can use the same room every week, and many meetings start at the same time, so neither of the last two is unique.'}},

{id:'first',s:4,t:'First, second, third',h:'First normal form: the table has a primary key',
 idea:ch7_p(
  'A '+ch7_t('normal form')+' is a rule that a table must pass, and each higher form allows less redundancy. The lowest is '+ch7_t('first normal form')+', and a table is in it when it <b>has a primary key</b>.',
  'Without one, two rows could be exactly the same, and you could not remove just one of them. With one, each key value has one row and each cell one value, so every non-key column depends on the key. A primary key may not contain NULL, so a table can always be given one if it has no duplicate rows and no NULLs: at worst, all its columns together.',
  'First normal form is described in four ways: a primary key, non-key columns that depend on it, no duplicate rows, and exactly one value in each cell. The first three mean the same. <b>The last one is weaker</b>, because it is true of any table in a relational database, even one with duplicate rows and no key. (Elvira Yin is one value, although it has many letters.)',
  'In relational theory a table is a set of rows, which never holds the same row twice, so every table is in first normal form. In practice tables with duplicate rows exist, for example a temporary table for outside data that is not cleaned yet.'),
 b:ch7_f('first'),after:'ch7_first',
 key:'First normal form forbids duplicate rows, but it still allows redundancy.'},

{id:'second',s:4,t:'First, second, third',h:'Second normal form: no column may need only a part of the key',
 idea:ch7_p(
  'The primary key of Booking is (PassengerNumber, FlightCode), but PassengerName needs only the first half of it. That half is not unique by itself, so the name is repeated.',
  'A table is in '+ch7_t('second normal form')+' when no non-key column is decided by <b>only a part</b> of the primary key. To repair Booking, PassengerName moves to a new table, Passenger, together with PassengerNumber, which is the primary key there. PassengerNumber also stays in Booking as a foreign key, because otherwise we could not find the name again.',
  'A primary key with a single column has no parts, so such a table is in second normal form automatically. But it can still have redundancy, and may pass only because of the key somebody picked.'),
 b:ch7_f('second'),after:'ch7_second',
 key:'Second: every non-key column needs the whole primary key. A one-column primary key passes by itself.'},

{id:'third',s:4,t:'First, second, third',h:'Third normal form: nothing but the key',
 idea:ch7_p(
  'In Booking, '+ch7_l('fare class First and zone 1','fact:zone')+' stand together in three rows. No part of the key is to blame, because BoardingZoneNumber depends on FareClass, another non-key column.',
  'When the primary key is the only key, '+ch7_t('third normal form')+' means that no non-key column depends on another non-key column. One sentence holds the first three forms: every non-key column depends on <b>the key, the whole key, and nothing but the key.</b> These three parts are first, second and third normal form.',
  'BoardingZoneNumber leaves with a copy of FareClass, and the new table Fare says once that First is zone 1, Economy 3 and Business 3. FareClass stays in Booking as a foreign key. Zone 3 appears twice in Fare, but that is not redundancy, because the two rows are about different classes. (Here both tables also pass Boyce-Codd, the stricter form after third.)'),
 b:ch7_f('third'),after:'ch7_third',
 key:'The column that decides goes with the new table as its key and stays behind as a foreign key.'},

{id:'third-formal',s:4,t:'First, second, third',h:'The exact definition, for tables with several keys',
 idea:ch7_p(
  'The rule “no non-key column depends on another non-key column” is enough only when a table has one key. Course has two, CourseCode and (DepartmentCode, CourseName). DepartmentCode decides DepartmentChair, so the chair is repeated for every course of the department. The rule misses this, because DepartmentCode belongs to a candidate key and so is not a non-key column.',
  'The exact definition asks whether the deciding column is unique. <b>A table is in third normal form if, whenever a non-key column A depends on a column B, then B is unique.</b>',
  'So take one arrow at a time. If it ends at a key column, third leaves it alone, because moving that column out would tear a key apart. If it ends at a non-key column, its left side must be unique. DepartmentCode repeats, so Course fails, and the chair has to move out.',
  'Unique does not mean minimal here. (CourseCode, DepartmentCode) also decides the chair with one column too many, but the pair never repeats, so no rule is broken.',
  'Third never mentions the primary key, so <b>choosing another primary key cannot change the verdict</b>. Second asks about parts of the primary key, so there it can. With (DepartmentCode, CourseName) as primary key, the chair depends on a part of it, and Course fails second already.'),
 b:ch7_f('formal'),after:'ch7_formal',
 key:'Third: whatever a non-key column depends on is unique.'},

{id:'q-form',s:4,t:'Check · Normal forms',h:'The highest form it reaches',
 qfig:ch7_f('qform'),qafter:'ch7_qform',src:'Written for this deck',
 q:'OrderNumber is the only candidate key. Each city belongs to one delivery zone. What is the highest normal form of this table?',
 o:['It is not in first normal form, because Riyadh is repeated.','First normal form','Second normal form','Third normal form'],a:2,
 hint:'The primary key has one column. What does that settle, and which arrow is left?',
 why:'A one-column primary key passes second normal form. But CityName decides DeliveryZone, both are non-key columns, and a city repeats, so it fails third.',
 whyNot:{0:'A repeated value does not matter for first normal form. The table has a primary key, and that is all it asks.',1:'To fail second, a column must depend on part of the primary key, and one column has no parts.',3:'DeliveryZone depends on CityName, which is not unique, so the zone is repeated for every order from the same city.'}},

{id:'bcnf',s:5,t:'Boyce-Codd',h:'What third normal form lets through',
 idea:ch7_p(
  'In this company an employee has at most one task on each project, and a task name is never used in two projects. The primary key is (EmployeeID, ProjectName).',
  ch7_l('The project Performance reviews and its task Review Jiho Chen','fact:task')+' stand together in three rows, so a fact is repeated. The task settles its project, but several employees share one task, so TaskName is not unique.',
  'Yet the table is in third normal form, which looks only at arrows that end in a non-key column, and ProjectName is part of the primary key.',
  '<b>'+ch7_t('Boyce-Codd normal form')+' takes the same definition and removes the word “non-key”</b>: whenever any column A depends on B, B is unique. Now the arrow from TaskName counts, and the table fails. ProjectName leaves with a copy of TaskName, which is unique in the new table. In the remaining table, EmployeeTask, both columns form the key and no arrow is left.'),
 b:ch7_f('bcnf'),after:'ch7_bcnf',
 key:'Boyce-Codd: whatever any column depends on is unique. Third asks this only for non-key columns.'},

{id:'bcnf-employee',s:5,t:'Boyce-Codd',h:'One arrow, two verdicts',
 idea:ch7_p(
  'In Employee each postal code lies in one state, so '+ch7_d('PostalCode','State')+', and PostalCode is not unique, because two pairs of employees share one.',
  'Third normal form asks whether State is a non-key column. It belongs to the candidate key (LicenseNumber, State), so this arrow is excused. The only non-key column, Name, depends on nothing but the three candidate keys. <b>Third normal form: yes.</b>',
  'Boyce-Codd does not care what State is, only that the left side repeats. <b>Boyce-Codd: no.</b> The redundancy is real, because the table says twice that 94015-1648 lies in California.',
  'If State moves out to a table with PostalCode as its key, Employee reaches Boyce-Codd. The price is that LicenseNumber and State now live in different tables, so one UNIQUE constraint can no longer watch over the pair.',
  'The two verdicts can differ only when a non-unique column decides a column <i>inside</i> a candidate key. So when the only candidate key is a single column, they always agree.'),
 b:ch7_f('employee'),after:'ch7_employee',
 key:'Third excuses an arrow that ends inside a candidate key. Boyce-Codd excuses nothing.'},

{id:'ladder',s:5,t:'Boyce-Codd',h:'Turn the arrows on and off',
 idea:ch7_p(
  'A table that passes one normal form has passed all the earlier ones, so exam questions ask for the <i>highest</i> form. The table in the figure has the primary key (A, B) and two ordinary columns, C and D. With no arrow switched on, it is in Boyce-Codd.',
  'With C → D, one ordinary column decides another, which third forbids, so the table is only in second. With B → D, a part of the key decides an ordinary column, which second forbids, so it is only in first. With both, it is in first, because the worse one counts.',
  'Leave both on and add D → B, and the table climbs to third, because <b>an arrow can create a new key.</b> A and D now give B, so (A, D) is a candidate key too, and D is a key column. (So is C, because A and C give D.) Second and third protect only non-key columns, so they ignore the arrows that end at D. Boyce-Codd protects every column, and D is not unique, so it fails. If you judge the arrows before finding all the candidate keys, you answer “first” when the answer is “third”.',
  'Above Boyce-Codd stand fourth normal form, which removes multivalued dependencies, and fifth, which removes join dependencies. Both involve three or more columns and are rare, so the book calls Boyce-Codd <b>the gold standard for tables that change often</b>.'),
 b:ch7_f('ladder'),after:'ch7_ladder',
 key:'Key (A, B) with one arrow: B → D stops at first, C → D at second, D → B at third.'},

{id:'q-bcnf',s:5,t:'Check · Boyce-Codd',h:'Tutors and languages',
 qfig:ch7_f('qbcnf'),qafter:'ch7_qbcnf',src:'Written for this deck',
 q:'Rules: a student has one tutor per language, and each tutor teaches one language. The primary key is (StudentID, Language). Which is true?',
 o:['It is in second but not third, because Language depends on TutorID.','It is in Boyce-Codd, because every column belongs to some candidate key.','It is in third but not Boyce-Codd, because TutorID is not unique.','It is in first but not second, because TutorID depends on a part of the key.'],a:2,
 hint:'Find the arrow that does not start at a key, then ask whether the column it ends at is a non-key column.',
 why:'TutorID → Language, and a tutor has many students, so the left side repeats. Language is in a candidate key, so third excuses it and Boyce-Codd does not.',
 whyNot:{0:'Right arrow, wrong form. Third fails only when the arrow ends in a non-key column, and Language is part of the key.',1:'That is the reason it passes third. Boyce-Codd looks at the left side of the arrow, and TutorID repeats.',3:'A tutor is settled by student and language together. Neither alone is enough.'}},

{id:'normalize',s:6,t:'Splitting tables',h:'From a wide table to clean ones',
 idea:ch7_p(
  'Splitting tables to reach a higher normal form is called '+ch7_t('normalization')+', and it is the last step of logical design. In the table Registration, each registration of a student for a course in a term has its own code.',
  'First find what is unique and minimal: RegistrationCode, and also '+ch7_l('(StudentID, CourseNumber, Term)','c:StudentID c:CourseNumber c:Term')+', since nobody registers twice for the same course in a term.',
  'Then find columns that depend on anything else. '+ch7_l('CourseName and Credit','c:CourseName c:Credit')+' depend on CourseNumber alone, and many students take Math 240, so its name and credit are repeated.',
  'The primary key is the single column RegistrationCode, so second is passed and third fails. With the three columns as primary key, second would fail already. In both cases CourseName and Credit leave together, because one column decides both. CourseNumber becomes the primary key of the new table Course and stays in Registration as a foreign key.',
  '<b>Nothing is lost</b>, because a join on CourseNumber still finds the course name of any registration.'),
 b:ch7_f('normalize'),after:'ch7_normalize',
 key:'Move out what depends on a column that is not unique, with a copy of the column that decides it.'},

{id:'two-causes',s:6,t:'Splitting tables',h:'Two causes, so two new tables',
 idea:ch7_p(
  'A garage writes one row for each repair. A car is repaired at most once a day, so RepairID and (PlateNumber, RepairDate) are both unique. Each plate belongs to one car model, and each mechanic has one name.',
  ch7_c('PlateNumber','c:PlateNumber')+', a part of the unique pair, repeats and decides CarModel. '+ch7_c('MechanicID','c:MechanicID')+', which is in no key, repeats and decides MechanicName. With RepairID as the primary key, both break third normal form.',
  'So CarModel moves to a table Car with PlateNumber, and MechanicName to a table Mechanic with MechanicID. PlateNumber and MechanicID also stay in the original, so there are three tables.',
  'Do not put car and mechanic facts in one new table, because many mechanics can serve one car and its model would be repeated again. <b>One new table for each repeating column that decides something, not one for all.</b>'),
 b:ch7_f('causes'),after:'ch7_causes',
 key:'Each non-unique column that decides something becomes the key of a new table.'},

{id:'lossy',s:6,t:'Splitting tables',h:'A split that invents rows',
 idea:ch7_p(
  'A hospital keeps the floor and the phone number of each doctor. Doctors D1 and D2 both work on floor 2, and each has a phone of their own. Suppose somebody splits this into (DoctorID, FloorNumber) and (FloorNumber, PhoneNumber).',
  'Now ask for the phone of D1. The first table says floor 2, and the second has two phones for floor 2, so the join returns both. Two rows went in and four come out, and '+ch7_l('two of them were never true','fact:false')+'. <b>The information that was lost is which phone belongs to which doctor</b>, although no value was deleted.',
  'A split is safe when the shared column is unique in one of the two new tables. CourseNumber is the primary key of Course, so each registration finds one course, but FloorNumber is unique in neither table. So always move a column out together with the column that decides it.'),
 b:ch7_f('lossy'),after:'ch7_lossy',
 key:'If the shared column is not the key of either new table, the join invents rows.'},

{id:'lab',s:6,t:'Splitting tables',h:'Three repairs on one table',
 idea:ch7_p(
  'The lab’s one table holds StudentID, CourseDepartment, CourseNumber, Term, Grade, Credit, ProfessorID and ProfessorName. A grade belongs to one student in one course in one term, so the first four columns form the primary key.',
  'The department and number, only a part of the key, decide Credit, which breaks <b>second</b> normal form, so Credit moves to a table Course.',
  'ProfessorID decides ProfessorName, stands outside the key and repeats, which breaks <b>third</b>, so the name moves to a table Professor.',
  'A professor teaches at most one course in a term, so (ProfessorID, Term) decides the department and the number. Both are key columns, so third does not look at this arrow, but the pair repeats for every student in the class, which breaks <b>Boyce-Codd</b>. They move to ProfessorCourse, whose key is (ProfessorID, Term).',
  'The first table, now StudentCourse, keeps StudentID, Term, ProfessorID and Grade. The professor and the term still tell you the course, so (StudentID, Term, ProfessorID) becomes its new primary key. One table has become four.'),
 b:ch7_f('lab'),after:'ch7_lab',
 key:'When key columns move out, the old table needs a new primary key.'},

{id:'denormalize',s:6,t:'Splitting tables',h:'When repeated facts are worth it',
 idea:ch7_p(
  'Joining split tables back together on purpose is called '+ch7_t('denormalization')+'. Redundancy hurts when data changes, but a database used mostly for reports is loaded and then read thousands of times. There a forgotten copy is a small danger, while joining tables costs time in every report. So Booking, Passenger and Fare can be stored as one wide table.',
  'The price is a lower normal form, and how low depends on the table you join back. Passenger is joined on PassengerNumber, a part of the key of Booking, so the wide table is only in first. With only Fare joined back, on the ordinary column FareClass, it would be in second. A database that changes often may have one such table too, but needs more care.',
  '<b>Only queries that used to join gain.</b> The rows are wider, so a query that never needed the join, such as counting bookings, now reads more data.'),
 b:ch7_f('denorm'),after:'ch7_denorm',
 key:'Denormalize only what is read much and changed rarely, because the redundancy comes back.'},

{id:'q-split',s:6,t:'Check · Splitting',h:'What stays behind?',
 qfig:ch7_f('qsplit'),qafter:'ch7_qsplit',src:'Written for this deck',
 q:'LoanID is unique, and each member has one phone number. The table is split to reach Boyce-Codd. Which columns remain in Loan?',
 o:['LoanID, BookCode and LoanDate','LoanID, BookCode, LoanDate and MemberPhone','LoanID, BookCode, LoanDate and MemberID','LoanID, BookCode, LoanDate, MemberID and MemberPhone'],a:2,
 hint:'After the split you must still be able to find the phone number of the person who has a book.',
 why:'MemberPhone moves to a new table with MemberID as its key. MemberID also stays in Loan as the foreign key that leads there.',
 whyNot:{0:'Without MemberID nobody could tell who borrowed the book.',1:'This keeps the repeated fact and removes the column that decides it.',3:'Nothing was removed, so the phone is still repeated for every loan of the same member.'}},

{id:'finish',s:6,t:'Finish',finish:true}
);
