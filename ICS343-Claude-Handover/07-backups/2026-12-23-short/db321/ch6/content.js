/* ICS 321 Chapter 6. Slide ids are stable, never rename them. Diagrams are data in widgets.js, drawn by systems/db-kit. */
var LESSON={name:'From diagram to tables',
  sections:['Start','The marks','Entities and their keys','Weak tables and subtypes','Relationships','Attributes and SQL'],
  keyPoints:[
   'The marks beside an entity describe that entity: nearest is the maximum, behind it is the minimum.',
   'A primary key must be unique and required. It should also be stable, simple and meaningless.',
   'A weak table borrows its parent’s key. If one parent can have many of them, one more column is needed.',
   'A many-one relationship is a foreign key on the many side. A one-one relationship is a unique foreign key in the table with fewer rows. A many-many relationship is a new table.',
   'The entity the arrow points to decides R on the foreign key. The entity that holds the foreign key decides U.',
   'A plural attribute moves out into a table of its own.'],
  reading:'Chapter 6 of the course zyBook, sections 6.1 to 6.5'};

function ch6_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch6_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch6_c(h,k){return k?'<span class="lk" data-ln="'+k+'"><code>'+h+'</code></span>':'<code>'+h+'</code>'}
function ch6_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch6_f(id){return '<div class="ch6-fig" id="ch6-'+id+'"></div>'}

S.push(
/* ============ Start ============ */
{id:'start',s:0,t:'ICS 321 · Chapter 6',h:'A drawing cannot store a booking',hero:true,
 idea:ch6_p(
  'An airline has drawn its world on a whiteboard. There is a box for flights, a box for airports, and a line between them that says each flight arrives somewhere. Everybody in the room agrees with the drawing, but a database cannot store a drawing. It stores tables.',
  'This chapter is the translation. Every box and every line ends up somewhere in the tables, and most of the small marks on the line become rules about columns. The translation is almost mechanical, which is good news in an exam: <b>if you can read the marks, you can say what the tables must look like.</b>',
  'Try it once before we start. In the drawing on the right, press the small mark at either end of the line and watch what happens to the tables below. By the end of the chapter you will be able to predict every one of those changes. First we read the letters inside the boxes, then the marks on the line, because each of them turns into a rule later.'),
 b:ch6_f('start'),after:'ch6_start',
 key:'Boxes become tables, lines become foreign keys or new tables, and the small marks become rules on columns.'},

/* ============ 1 The marks ============ */
{id:'attributes',s:1,t:'The marks',h:'What the letters after an attribute promise',
 idea:ch6_p(
  'A box in the drawing is an '+ch6_t('entity')+': a kind of thing the airline wants to remember, such as a passenger. The words inside the box are its '+ch6_t('attribute','attribute')+'s, the facts it keeps about each one.',
  'After an attribute you may see letters, and each letter is a promise about every passenger there will ever be. '+ch6_l('<b>R</b>, required','at:Passenger.FullName')+', promises that the value is never missing. '+ch6_l('<b>U</b>, unique','at:Passenger.RewardsNumber')+', promises that no two passengers share the same value. The two promises are independent. Every passenger has a name but two people can both be called Sara Ali, so FullName is R and not U. Nobody shares a rewards number but many passengers never joined the program, so RewardsNumber is U and not R.',
  'The airline also stores one identity document for each passenger, its number and its type. A '+ch6_l('bracket with one U','at:Passenger.IdentificationNumber at:Passenger.IdentificationType')+' joins those two attributes, and it makes the promise about the pair. A passport and a driving licence may carry the same number, so the number alone can repeat, but the same number with the same type cannot. One more letter exists, <b>P</b> for plural, which says that one passenger can have several values. We meet it later in this chapter.',
  'An attribute with no letter promises nothing: it may be missing, and it may repeat.'),
 b:ch6_f('attrs'),after:'ch6_attrs',
 key:'R: never missing. U: never shared. No letter: may be missing and may repeat.'},

{id:'line-marks',s:1,t:'The marks',h:'Two marks at each end of the line',
 idea:ch6_p(
  'A line between two entities is a '+ch6_t('relationship')+'. Here it says that aircraft are assigned to flights. How many, and must there be one? The answer to these two questions is called '+ch6_t('cardinality')+', and each end of the line shows it with two small marks.',
  'The mark that touches the box is the maximum. A '+ch6_l('bar','m:AssignedTo.a')+' means one, and the book calls that side singular. A '+ch6_l('crow’s foot','m:AssignedTo.b')+' means many, or plural. The mark behind it is the minimum. A circle means there may be none, and the book calls the entity beside that circle optional. A second bar means there must be at least one, so the entity beside it is required.',
  'The part that trips people is which question each end answers. <b>Stand at one box and look across the line: the marks you see at the far end are your answer.</b> Stand at Flight and look at Aircraft. You see a circle and a bar, so one flight has no aircraft yet or one, never two. Now stand at Aircraft and look at Flight. You see a circle and a crow’s foot, so one aircraft may have no flights or many.',
  'So the marks beside Aircraft count aircraft: they say how many aircraft one flight has. The marks beside Flight count flights.'),
 b:ch6_f('marks'),after:'ch6_marks',
 key:'Nearest the box is the maximum, behind it the minimum. To read them, stand at the other box and look across.'},

{id:'q-marks',s:1,t:'Check · Reading a line',h:'What does this line say about a passenger?',
 qfig:ch6_f('qmarks'),qafter:'ch6_qmarks',src:'Written for this deck, with the diagram of book activity 6.2.4',
 q:'Which statement matches the line between Passenger and PassengerContact?',
 o:['A passenger may have several contacts.','A contact may exist before its passenger does.','A passenger may have no contact, but a contact always has exactly one passenger.','A passenger always has a contact, but a contact may have no passenger.'],a:2,
 hint:'Stand at Passenger and look at the marks on the far side, then do it again from the other box.',
 why:'From Passenger you look across to a circle and a bar: no contact or one. From PassengerContact you look across to two bars: exactly one passenger.',
 whyNot:{0:'That needs a crow’s foot beside PassengerContact. The mark there is a bar, so the maximum is one.',1:'That needs a circle beside Passenger. There are two bars, so every contact has its passenger from the start.',3:'This reads the marks from the near side. The circle is beside PassengerContact, so it is the contact that may be missing.'}},

/* ============ 2 Entities and their keys ============ */
{id:'table-words',s:2,t:'Entities and their keys',h:'From a box to a table, and what a NULL is',
 idea:ch6_p(
  'The first step is the easy one. An entity becomes a table with the same name, and each attribute becomes a column. Every passenger is then one row. When a value is missing, the cell holds '+ch6_t('NULL')+', which means “no value here” and is not the same as zero or an empty word.',
  'Rows have no fixed order in a table, so there is no “third passenger”. To talk about one row we need a column whose value picks out that row and no other. That is the '+ch6_t('primary key')+'. The drawings of tables on the right are called table diagrams, and they put a '+ch6_l('bullet','c:Airport.AirportCode')+', a small dot, before the primary key.',
  'Two promises are therefore built into every primary key. It must be unique, because a value found in two rows picks out neither. It must be required, because a row with NULL there could not be picked out at all. A bullet already says both, so <b>we never write R or U after a primary key column.</b>',
  'Another table can point at a row by storing its key value. A column that does this is a '+ch6_t('foreign key')+', and the diagram draws an '+ch6_l('arrow','fk:Flight.ArrivalAirportCode')+' from it to the table it points to.'),
 b:ch6_f('words'),after:'ch6_words',
 key:'Bullet: primary key, always unique and never NULL. Arrow: from the foreign key to the table it points to.'},

{id:'must-should',s:2,t:'Entities and their keys',h:'Two things a key must be, three things it should be',
 idea:ch6_p(
  'Often several columns are unique and required, so all of them could be the primary key. The course book gives three more wishes to choose between them. Each one saves you from a specific kind of trouble later.',
  'A good key is <b>stable</b>, because other tables store copies of it in their foreign keys. If a key value changes, every copy must change too, and so must every saved query that mentions the old value. A good key is <b>simple</b>, because it is typed into WHERE clauses and compared millions of times, and a small whole number is easier for people and faster for the machine than a word of 15 letters.',
  'A good key is <b>meaningless</b>, which sounds wrong at first. Surely a key that tells you something is better? But whatever it tells you can change. Suppose a door handle has the code RED-12 because it is red. When the factory starts painting it blue the code is wrong and has to change, and with it every order that mentions the handle. So <b>meaning is what makes a key unstable.</b>',
  'Keep the two lists apart. Unique and required are conditions: break one and the column cannot be a primary key. Stable, simple and meaningless are preferences: designers do break them now and then. But when a question asks for a <i>good</i> key, it means all five. A bank account number of 24 characters that begins with the country and the bank is unique, required and never changes, so it is allowed. It is still not a good key, because it is long and it describes something.'),
 b:ch6_f('stable'),after:'ch6_stable',
 key:'Must: unique and required. Should: stable, simple, meaningless.'},

{id:'part-key',s:2,t:'Entities and their keys',h:'Choosing a key for Part',
 idea:ch6_p(
  'A factory keeps parts, and the drawing gives each part four attributes: a name, a code, a size and a number. Which one should be the key? The drawing marks '+ch6_c('PartName','c:Part.PartName')+' with R and U, so it never repeats and is never missing, and it is allowed to be the key. Still, it is long to type and it describes the part, which means someone will want to improve the wording one day.',
  ''+ch6_c('PartCode','c:Part.PartCode')+' looks shorter, but the code B7 appears twice, because the same part is made in several sizes. On its own it is not unique, so it is out. Adding the size repairs that, and '+ch6_l('(PartCode, PartSize)','c:Part.PartCode c:Part.PartSize')+' is unique as a pair. A key made of several columns is called '+ch6_t('composite')+'. This one is legal and still a poor choice, since a size is a description and descriptions change.',
  'That leaves '+ch6_c('PartNumber','c:Part.PartNumber')+', which says nothing about the part. It is a small number that nobody has a reason to change, so it gets the bullet.',
  'Notice what happens to the columns that were not chosen. PartName was drawn with R and U, and it is still marked so in the table, and the pair keeps its bracket, because <b>choosing one key does not cancel the other promises.</b>'),
 b:ch6_f('part'),after:'ch6_part',
 key:'PartNumber gets the bullet. The other unique columns stay marked, because they must still not repeat.'},

{id:'artificial',s:2,t:'Entities and their keys',h:'When nothing in the box is good enough',
 idea:ch6_p(
  'Passenger is harder. Two people can share a FullName, so it is not unique. RewardsNumber is unique, but a passenger who never joined has none, and a primary key cannot be NULL. That leaves the pair (IdentificationNumber, IdentificationType). It is unique and required, so it would be legal, but a passenger who shows a passport today may show a licence next year. It is not stable.',
  'So the designer adds a column that was never in the drawing: '+ch6_c('PassengerKey','c:Passenger.PassengerKey')+'. This is an '+ch6_t('artificial key')+', usually an integer that the database counts up by itself as rows arrive. It is stable, simple and meaningless because we made it that way.',
  'There is a trap here. If somebody enters the same passport twice, the database gives the second row a new PassengerKey, and as far as the key is concerned the two rows are different passengers. The artificial key cannot catch the mistake. <b>The bracket with U on the two identification columns still does that job</b>, so it stays in the table.',
  'Part and Passenger have one thing in common. You can tell two parts or two passengers apart without looking at any other table, even if we had to add the number ourselves. Such an entity is called a '+ch6_t('strong entity')+', and its table a strong table. The next slides are about entities that cannot do this.'),
 b:ch6_f('artificial'),after:'ch6_artificial',
 key:'No suitable key in the entity: create an integer one. Keep the U marks that were there before.'},

{id:'q-key',s:2,t:'Check · Choosing a key',h:'A clinic numbers its rooms',
 qfig:ch6_f('qkey'),qafter:'ch6_qkey',src:'Written for this deck',
 q:'Room codes such as N2-14 give the wing, floor and door. Codes are reissued when a wing is renamed. Which is the best primary key for Room?',
 o:['RoomCode, because it is unique and required.','(RoomCode, WingName), because two columns are safer than one.','PhoneNumber, because it is simple and unique.','A new integer column RoomID.'],a:3,
 hint:'First drop what is not allowed, then drop what will change.',
 why:'RoomCode is legal, but it carries the wing and floor, so it changes when they do. No other column is both allowed and stable, which is the case for an artificial key.',
 whyNot:{0:'Those are the two conditions, so the choice is legal. It fails a preference: the code has meaning and gets reissued.',1:'RoomCode is already unique alone. Adding WingName makes the key longer and brings in one more value that changes.',2:'PhoneNumber has no R, so a room may have no phone. A primary key can never be NULL.'}},

/* ============ 3 Weak tables and subtypes ============ */
{id:'weak-idea',s:3,t:'Weak tables and subtypes',h:'Task 1 of which project?',
 idea:ch6_p(
  'A company runs projects, here P7 and P8. Each project has tasks, and the tasks are numbered 1, 2, 3 inside their own project. Somebody says “task 1 is late”. You cannot tell which row that is, because every project has a task 1. The task needs its project to be identified.',
  'An entity like this is a '+ch6_t('weak entity')+'. The entity that identifies it, here Project, is often called its parent. The line between them is an identifying relationship, and in the drawing a '+ch6_l('diamond','m:HasTask.a')+' sits on the line beside the parent.',
  'In the tables the weak table borrows the key of its parent. Task gets a column '+ch6_c('ProjectCode','c:Task.ProjectCode')+', which is a foreign key to Project, and that column joins the primary key together with '+ch6_c('TaskNumber','c:Task.TaskNumber')+'.',
  'Are both really needed? Look at the three rows of Task. Cover TaskNumber and the two rows of P7 look the same. Cover ProjectCode and the two rows with task 1 look the same. Each column tells apart rows that the other one cannot, so <b>the key is the pair (ProjectCode, TaskNumber).</b> You can press a column in the table to cover it.',
  'Borrowing is needed only because task numbers repeat. If the company also gave every task a code that is required and unique across all projects, that code alone would find one row, and it could be the primary key. ProjectCode would still be there, as an ordinary foreign key.'),
 b:ch6_f('weak'),after:'ch6_weak',
 key:'A weak table’s key usually starts with its parent’s key. A second column tells the children of one parent apart.'},

{id:'weak-one',s:3,t:'Weak tables and subtypes',h:'If a project can have only one task',
 idea:ch6_p(
  'Does a weak table always need two columns in its key? Change one rule and check: a project now has at most one task. In the drawing the crow’s foot beside Task becomes a bar. Press it and look at the bullets.',
  'With at most one task per project, P7 can stand in only one row of Task, where before it stood in every row of that project. '+ch6_c('ProjectCode','c:Task.ProjectCode')+' is then unique by itself, so it is enough to pick out a row, and TaskNumber leaves the key. It stays in the table as an ordinary column.',
  'The same holds for every weak table that has no unique code of its own. If the weak entity is <b>plural</b>, its key is the foreign key and another column. If the weak entity is <b>singular</b>, its key is the foreign key alone. Plural is the usual case.',
  'In both versions ProjectCode is a foreign key and also part of the primary key. A column can hold both jobs at once, and in a weak table it always does.'),
 b:ch6_f('weakone'),after:'ch6_weakone',
 key:'Weak and plural: foreign key plus another column. Weak and singular: the foreign key alone.'},

{id:'cascade',s:3,t:'Weak tables and subtypes',h:'What happens to the tasks when the project changes',
 idea:ch6_p(
  'Each task stores the code of its project. If the project’s own code changes, or the project is deleted, its tasks would point at a project that no longer exists. The database never allows that, so for each foreign key we decide in advance what it does instead. The book calls these decisions referential integrity actions. For a weak table the decision follows from what weak means: a task without its project is not a task.',
  'When the change is made <b>in Project</b>, the usual action is '+ch6_t('cascade')+', which carries the change along. Rename P7 to P9 and its tasks are renamed too. Delete P8 and its tasks are deleted with it.',
  'When the change is made <b>in Task</b>, the usual action is '+ch6_t('restrict')+', which refuses. Cascade would make no sense here, because there is no project P5 to carry the change to. Try to insert a task for P5, a project that does not exist, and the statement is rejected. The same happens if you try to change the ProjectCode of an existing task to P5.',
  'The diagram writes this beside the arrow as '+ch6_l('PK cascade and FK restrict','fk:Task.ProjectCode')+'. PK stands for primary key, so that rule is for changes in Project, the parent. FK stands for foreign key, so that rule is for changes in Task, the table that points, which is also called the child. Deleting a task needs no action at all, because nothing points at it.'),
 b:ch6_f('cascade'),after:'ch6_cascade',
 key:'Change in the parent: cascade. Change in the child that points nowhere: restrict.'},

{id:'weak-chain',s:3,t:'Weak tables and subtypes',h:'A weak table can be a parent too',
 idea:ch6_p(
  'A hospital has buildings, each building has rooms numbered from 1, and each room has beds numbered from 1. Room is weak and borrows the key of Building, so its own key is (BuildingCode, RoomNumber).',
  'Bed is weak as well, and its parent is Room. What does Bed borrow? A foreign key must pick out exactly one parent row, and room 1 alone picks out several. So Bed copies <b>every column of the key it points to</b>, '+ch6_l('BuildingCode and RoomNumber','c:Bed.BuildingCode c:Bed.RoomNumber')+'. The two columns are one foreign key and have one arrow, not two arrows to two tables. With BedNumber they form the key of Bed.',
  'The same happens whenever the table you point to has a composite key, also outside weak tables.',
  'Actions travel down the chain. Delete building N and cascade deletes its rooms, and because those rooms are gone, their beds go too. It never travels up: deleting a bed does nothing to the room, since a parent does not need its children.'),
 b:ch6_f('chain'),after:'ch6_chain',
 key:'A foreign key copies all columns of the key it points to. Cascade runs from parent to child, step by step, never upwards.'},

{id:'booking',s:3,t:'Weak tables and subtypes',h:'A booking has two parents',
 idea:ch6_p(
  'A booking belongs to a flight and to a passenger, and it makes no sense without either of them. Two diamonds in the drawing say so. The weak table takes one foreign key for each parent, so Booking gets '+ch6_c('FlightCode','c:Booking.FlightCode')+' and '+ch6_c('PassengerKey','c:Booking.PassengerKey')+'.',
  'Is the pair enough as a key? That depends on a rule of the airline, not on the number of parents. If a passenger books a flight at most once, a pair never repeats and it is the key. But suppose passenger 31 books a seat on flight XY10 and later books a second seat on the same flight, for a cello. Now two rows carry the same flight and the same passenger.',
  'So we add a third column that was not in the drawing and that tells the two apart: '+ch6_c('BookingNumber','c:Booking.BookingNumber')+'. The primary key becomes (FlightCode, PassengerKey, BookingNumber). The number may start again at 1 for every pair, just as task numbers start again in every project, so <b>BookingNumber alone is not unique</b>.'),
 b:ch6_f('booking'),after:'ch6_booking',
 key:'One foreign key for each parent, and an extra column only if the same parents can meet more than once.'},

{id:'subtype',s:3,t:'Weak tables and subtypes',h:'A rewards passenger is still a passenger',
 idea:ch6_p(
  'Some passengers join the rewards program, and only they have a status and a number of miles. Two more columns in Passenger would be NULL for everybody else. So the drawing puts a smaller box inside Passenger. The inner box is a '+ch6_t('subtype')+' and the outer one its '+ch6_t('supertype')+'. The book calls the link between them IsA, because a rewards passenger is a passenger.',
  'Both become tables. The facts every passenger has stay in Passenger, and '+ch6_l('the two extra facts','c:RewardsPassenger.EliteStatusCode c:RewardsPassenger.MileageQuantity')+' go into RewardsPassenger. What should the second table use as its key? The two rows describe the same person, so they carry the same key value. '+ch6_c('PassengerKey','c:RewardsPassenger.PassengerKey')+' is the primary key of both tables, and in the subtype table it is also a foreign key to Passenger.',
  'This looks exactly like a weak table with a singular entity, and the actions are the same, cascade and restrict. The difference is in the meaning. A task and its project are two different things. A row in RewardsPassenger and the row in Passenger with the same key are one and the same person.',
  'The supertype itself is treated like any other entity, strong as here, or weak if it needs a parent to identify it.'),
 b:ch6_f('subtype'),after:'ch6_subtype',
 key:'A subtype table has the same primary key as its supertype, and that key is also its foreign key.'},

{id:'q-weak',s:3,t:'Check · Weak keys',h:'Seats in a hall',
 qfig:ch6_f('qweak'),qafter:'ch6_qweak',src:'Written for this deck',
 q:'Seat is weak and identified by Hall. Seat numbers start again at 1 in every hall. Which primary key does Seat need?',
 o:['SeatNumber','HallCode','(HallCode, SeatNumber)','(HallCode, SeatNumber, SeatType)'],a:2,
 hint:'Find two seats that look the same if you keep only one of the columns.',
 why:'A hall has many seats, so HallCode repeats. Two halls both have a seat 1, so SeatNumber repeats. Together they never do.',
 whyNot:{0:'This would need numbers that never repeat across halls. Here every hall has a seat 1.',1:'This is the key when a hall has at most one seat. The crow’s foot beside Seat says many.',3:'It is unique, but only because the first two columns already are. SeatType adds nothing.'}},

/* ============ 4 Relationships ============ */
{id:'many-one',s:4,t:'Relationships',h:'Which table should hold the foreign key?',
 idea:ch6_p(
  'Lines with a diamond are done, because the weak tables already hold their foreign keys. The other lines still have to be stored. Take this one: each flight arrives at one airport, and each airport has many arriving flights. This is a '+ch6_t('many-one')+' relationship.',
  'We could store the airport’s code in each flight row, or the flight numbers in each airport row. Try the second. Riyadh has three arriving flights, so the cell would have to hold '+ch6_l('three values','c:Airport.FlightNumber')+', and a cell holds one. Now the first: each flight arrives at one airport, so one value is always enough.',
  'So <b>the foreign key goes in the table on the many side</b>, the one beside the crow’s foot, and points to the table on the one side. It works there because each of the many flights has just one airport to store.',
  'The column is named after the key it points to, with a prefix taken from the relationship: '+ch6_c('ArrivalAirportCode','c:Flight.ArrivalAirportCode')+'. The prefix is optional but it earns its place. A flight also departs from an airport. That is a second line between the same two boxes, so Flight gets a second foreign key, DepartureAirportCode, and without prefixes both columns would be called AirportCode.'),
 b:ch6_f('manyone'),after:'ch6_manyone',
 key:'Many-one: the foreign key goes in the table on the many side.'},

{id:'fk-required',s:4,t:'Relationships',h:'One mark makes the column required, another changes nothing',
 idea:ch6_p(
  'The line still has minimum marks we have not used. The first question is whether a flight may be saved before its airport is known. That is answered by '+ch6_l('the marks beside Airport','m:ArrivesAt.b')+'. Two bars mean a flight always has an airport, so the foreign key gets R. A circle means a flight may have none, so the column may be NULL and gets no letter.',
  'Now go to the other end and press the minimum mark '+ch6_l('beside Flight','m:ArrivesAt.a')+', the one behind the crow’s foot. It asks whether an airport must have at least one arriving flight. The drawing changes and the tables do not.',
  'Here is why. The foreign key sits in Flight. It can insist that every flight row has a value, but it cannot insist that some value appears at least once somewhere in the column. A new airport with no flights simply has no row pointing at it, and nothing in these tables can object.',
  'So when an exam question changes a minimum mark, find the foreign key and follow its arrow. <b>Only the minimum mark beside the table it points to has an effect.</b> Whether every flight needs an airport changes a letter. Whether every airport needs a flight changes nothing.'),
 b:ch6_f('fkreq'),after:'ch6_fkreq',
 key:'The entity the foreign key points to is required: the column is required. The minimum on the other side leaves no trace.'},

{id:'q-m1',s:4,t:'Check · Many-one',h:'Employees and departments',
 qfig:ch6_f('qm1'),qafter:'ch6_qm1',src:'Written for this deck, with the diagram of challenge activity 6.2.1',
 q:'How is this relationship implemented?',
 o:['A required column AssignedDepartmentName in Employee.','An optional column AssignedDepartmentName in Employee.','An optional column AssignedEmployeeID in Department.','A required column AssignedEmployeeID in Department.'],a:1,
 hint:'The crow’s foot tells you the table. The minimum mark at the other end tells you about NULL.',
 why:'Employee is the many side, so it holds the foreign key. Beside Department there is a circle, so an employee may have no department and the column may be NULL.',
 whyNot:{0:'The bar behind the crow’s foot says each department needs an employee. That is the minimum that leaves no trace in the tables.',2:'A department can have many employees, and one cell cannot hold them all.',3:'This puts the key on the one side, and reads the minimum of Employee instead of Department.'}},

{id:'one-one',s:4,t:'Relationships',h:'One-one: both tables could hold it, so count the empty cells',
 idea:ch6_p(
  'An airport has one address, and an address belongs to at most one airport. Neither side is “many”, so a foreign key would fit in either table. Which one should hold it?',
  'Try both and count the empty cells. The Address table also stores the homes of passengers, so it is longer than Airport: six rows against two in the figure. With the key in Airport, both cells are filled. With the key in Address, only two of the six rows belong to an airport, and the other four hold '+ch6_t('NULL')+'. <b>So the foreign key usually goes in the table with fewer rows.</b> Press “Key in Address” to see them.',
  'The column is written '+ch6_c('AirportAddressID R U','c:Airport.AirportAddressID')+', and each letter answers its own question. May an airport have no address? No, so the column is required, R. May two airports share an address? No, so its values are unique, U. Without the U, two airports could store the same address, and the relationship would be many-one.',
  'Look at where the two answers stand on the line. R comes from the minimum mark beside Address, the table the key points to. U comes from the maximum mark beside Airport, the table that holds the key.',
  'This gives one more reason against the other placement. An address may belong to no airport, so a foreign key in Address could be NULL, and then nothing would force an airport to have an address at all.'),
 b:ch6_f('oneone'),after:'ch6_oneone',
 key:'One-one: a unique foreign key, usually in the table with fewer rows. It also gets R when the table it points to is required.'},

{id:'many-many',s:4,t:'Relationships',h:'Many on both sides needs a table of its own',
 idea:ch6_p(
  'Two or three airlines often sell seats on the same plane. So an airline has many flights, and one flight can belong to several airlines. (Flights here have one simple key, FlightID.) Now a foreign key fails in both tables: an airline’s cell would need many flights, and a flight’s cell would need many airlines.',
  'The way out is to stop storing lists and store pairs. A new table, '+ch6_l('AirlineFlight','t:AirlineFlight')+', gets one row for each airline and flight that belong together. If three airlines sell one flight, that is three short rows.',
  'Each row holds two foreign keys, one to each table, and <b>the two together are the primary key</b>, because the same pair is never stored twice. The new table is weak with two parents, like Booking, so both arrows usually carry the same actions as before, PK cascade and FK restrict.',
  'Neither Airline nor Flight gets any new column.',
  'The name of the new table joins the two table names, Airline and Flight. When that is not clear enough, a word from the relationship may stand <i>between</i> them, as in AirlineSchedulesFlight. The book calls that word a qualifier, and it never stands at the end.'),
 b:ch6_f('manymany'),after:'ch6_manymany',
 key:'Many-many: a new weak table with two foreign keys, and the pair is its primary key.'},

{id:'pair-facts',s:4,t:'Relationships',h:'A fact that belongs to the pair',
 idea:ch6_p(
  'Airlines that share a flight each give it their own number. The flight with FlightID 501 is number 1020 for the airline SV and number 6400 for BA. In which table does this number belong?',
  'Not in Flight, because one flight has several numbers. Not in Airline, because one airline has a different number for each of its flights. The number is fixed only when you know both, so it is a fact about the pair, and the pair has a table. '+ch6_c('AirlineFlightNumber','c:AirlineFlight.AirlineFlightNumber')+' becomes an ordinary column there.',
  'It is tempting to put it in the key as well, since Booking needed a third column. Compare the two. Booking needed one because the same passenger and flight could meet twice. <b>Here an airline and a flight meet once</b>, so the pair already picks out the row, and the number is just something we know about it.'),
 b:ch6_f('pairfacts'),after:'ch6_pairfacts',
 key:'A fact that depends on both sides becomes a column of the new table, and stays out of the key.'},

{id:'same-boxes',s:4,t:'Relationships',h:'The same two boxes, a different database each time',
 idea:ch6_p(
  'Here are Doctor and Clinic, joined by one line. Nothing about the boxes changes on this slide. Only the marks do, so whatever you see move in the tables was caused by a mark you pressed.',
  'Start with the maximums, because they decide the shape. One crow’s foot puts a foreign key on that side. Two crow’s feet open a third table. No crow’s foot leaves one foreign key with a U, in Doctor here because that table has fewer rows.',
  'Then try the minimums, because they only decide R, and only where a foreign key points at that entity. When both sides are many, neither minimum matters: the two foreign keys are part of a primary key, so they are required anyway.',
  'Before each press, say what will happen. If you are right five times in a row, you can read any relationship in this chapter.'),
 b:ch6_f('same'),after:'ch6_same',
 key:'Maximums decide where the relationship is stored. Minimums decide only whether a foreign key may be NULL.'},

{id:'q-rel',s:4,t:'Check · Relationships',h:'One mark changes',
 qfig:ch6_f('qrel'),qafter:'ch6_qrel',src:'Written for this deck',
 q:'Each locker is used by at most one student, and each student uses at most one locker. The school now lets two students share a locker. What changes in the tables?',
 o:['A new table StudentLocker is needed.','The foreign key moves from Student to Locker.','The foreign key in Student loses its U.','The foreign key in Student loses its R.'],a:2,
 hint:'Which end of the line changes its maximum, and what did that mark give the foreign key?',
 why:'Student becomes many, and Student already holds the foreign key. Two rows may now store the same locker, so U must go and everything else stays.',
 whyNot:{0:'A new table is needed only if a student could also use several lockers.',1:'It would have to hold two students in one cell. The many side is Student, where the key already is.',3:'R depends on whether a student must have a locker. That rule did not change.'}},

/* ============ 5 Attributes and SQL ============ */
{id:'plural',s:5,t:'Attributes and SQL',h:'An attribute with several values',
 idea:ch6_p(
  'A flight serves several kinds of meals, so '+ch6_l('MealType','at:Flight.MealType')+' carries the letter P, for '+ch6_t('plural attribute','plural attribute')+'. We have met this problem before: one cell, many values. The answer is the same as before, one row for each value in a table of its own.',
  'The new table is called '+ch6_l('FlightMealType','t:FlightMealType')+', the entity’s name followed by the attribute’s. It holds a foreign key back to Flight and one meal. The same meal is not listed twice for one flight, so the primary key is the pair (FlightNumber, MealType). A meal row means nothing without its flight, so this is a weak table too, with cascade and restrict.',
  'The attributes with only one value for each flight, called singular attributes, stay where they were. <b>Flight keeps no trace of meals</b>: no column, and no arrow leaving it. The arrow starts in the new table.',
  'The book’s own drawing shortens the name to FlightMeal. If a question asks you to name such a table, use the rule, entity name and then attribute name.'),
 b:ch6_f('plural'),after:'ch6_plural',
 key:'Plural attribute: a new weak table whose key is the foreign key and the attribute together.'},

{id:'plural-max',s:5,t:'Attributes and SQL',h:'At most three meals: why not three columns?',
 idea:ch6_p(
  'If the airline promises that a flight never has more than three kinds of meals, there is a shortcut. Keep everything in Flight and add Meal1Type, Meal2Type and Meal3Type. The book allows this when the maximum is <b>small and fixed</b>.',
  'It saves a table, but look at what it does to a simple question: which flights serve a vegetarian meal? In the separate table you search one column. With three columns the word may be in any of them, so the query must ask three times, and every query about meals has the same problem.',
  'The rows show the other costs. A flight with one meal leaves two cells NULL. And on the day a flight serves a fourth kind of meal, the separate table simply gets one more row, while the shortcut needs a new column.',
  'So the shortcut is correct, but <b>the separate table is usually the better design.</b>'),
 b:ch6_f('pluralmax'),after:'ch6_pluralmax',
 key:'Several columns are allowed for a small, fixed maximum. A new table is still usually better.'},

{id:'read-back',s:5,t:'Attributes and SQL',h:'From the tables back to the drawing',
 idea:ch6_p(
  'An exam can also show you the tables and ask what was drawn. Every rule so far can be read backwards. Start at an arrow, and look at the column where it begins.',
  'In Trip, '+ch6_c('BusNumber','c:Trip.BusNumber')+' is an ordinary column, outside the key. Many trips may store the same bus, so Trip is the many side and Bus the one side. If BusNumber had a U, no bus could appear twice, and the line would be one-one. Its R says that every trip must have a bus.',
  'In '+ch6_l('TripGuide','t:TripGuide')+' the key is made of two foreign keys and nothing else. That is what a many-many line between Trip and Guide leaves behind. (A weak entity with two parents and nothing else in its key looks the same.)',
  'Two more keys are worth knowing. A key made of <i>one</i> foreign key and one more column, like (ProjectCode, TaskNumber) or (FlightNumber, MealType), was a plural weak entity or a plural attribute. A key that <i>is</i> a foreign key and nothing more was a singular weak entity or a subtype, and only the meaning can tell you which.',
  'One thing cannot be read back at all: must every bus have a trip? That mark never reached the tables. So <b>“cannot be determined” is sometimes the correct answer.</b>'),
 b:ch6_f('readback'),after:'ch6_readback',
 key:'Look at the foreign key: ordinary column, unique column, part of the key, or the whole key. The holder’s own minimum is lost.'},
{id:'types',s:5,t:'Attributes and SQL',h:'The last word of a name decides the type',
 idea:ch6_p(
  'The tables are now complete on paper. To write them in SQL, one thing is missing: each column needs a data type. How long is an airport code? If one designer decides 3 characters and another 30, the same kind of value is stored in two ways. Instead, the designers agree on a short list of '+ch6_t('attribute type')+'s, such as Code and Name, and choose one SQL data type for each. The list is kept in a document called the glossary, which you see at the top right.',
  'In this design method every attribute name ends in its attribute type, so the last word of the name tells you the data type of the column. In this glossary <b>Code</b> means CHAR(3), exactly three characters, and <b>Name</b> means VARCHAR(30), up to thirty. So '+ch6_c('AirportCode')+' and '+ch6_c('CountryCode')+' are both CHAR(3) without anyone thinking about it.',
  'Two things are easy to mix up. The name tells you the type but not the marks: whether a Code is required, unique or plural is a separate decision, and it never changes the data type. And data types differ between database systems, so a team that moves from MySQL to another system may have to write a different SQL type beside Code.'),
 b:ch6_f('types'),after:'ch6_types',
 key:'The suffix gives the attribute type, the glossary gives its SQL type. The marks R and U have no say in it.'},

{id:'create',s:5,t:'Attributes and SQL',h:'Writing the marks as SQL',
 idea:ch6_p(
  'The table diagram is now complete and CREATE TABLE only has to repeat it. Each mark has its own words. The '+ch6_l('bullet','c:Passenger.PassengerKey')+' becomes PRIMARY KEY, '+ch6_l('R','c:Passenger.FullName')+' becomes NOT NULL and '+ch6_l('U','c:Passenger.RewardsNumber')+' becomes UNIQUE. A column with no mark, like '+ch6_l('BirthDate','c:Passenger.BirthDate')+', gets only its type. UNIQUE compares real values only, so many passengers may have NULL as their rewards number at the same time.',
  'Watch the '+ch6_l('bracket','c:Passenger.IDNumber c:Passenger.IDType')+'. These are the two identification columns under shorter names. The pair (IDNumber, IDType) is unique, so the constraint needs a line of its own at the end: UNIQUE (IDNumber, IDType). Writing UNIQUE after each column looks close but says something stronger. It makes each column unique alone. No type could then appear in two rows, so <b>the whole table could hold only one passenger with a passport.</b>',
  'A composite primary key gets its own line too. For Task it is PRIMARY KEY (ProjectCode, TaskNumber). Writing PRIMARY KEY after both columns is an error, because a table can have only one primary key.'),
 b:ch6_f('create'),after:'ch6_create',
 key:'Bullet: PRIMARY KEY. R: NOT NULL. U: UNIQUE. Anything about two columns together gets its own line.'},

{id:'fk-sql',s:5,t:'Attributes and SQL',h:'A foreign key in SQL, and what may happen to it',
 idea:ch6_p(
  'Foreign keys take their marks from the relationship, as we saw: NOT NULL if the entity they point to is required, UNIQUE if the entity that holds them is singular. The arrow becomes a FOREIGN KEY line in the table that holds the key, and the actions for changes in the other table follow it as ON DELETE and ON UPDATE.',
  'For weak tables we used cascade. For an ordinary relationship that can be far too strong. A shop keeps customers in one table and phones in another, and a customer may have a phone or not. The customer row holds the foreign key phone_id. If somebody deletes a phone and the action is cascade, the customer who used it is deleted as well.',
  'The first lab of this chapter uses a gentler action, '+ch6_l('ON DELETE SET NULL','fk:customer.phone_id')+'. The customer stays and only the foreign key is emptied. This works because the column is optional. <b>On a required column it cannot work</b>, because the database would have to write NULL into a column that forbids it. MySQL refuses such a foreign key when you try to create it. For updates the lab keeps CASCADE, so if a phone’s id changes, the customer follows.',
  'Each phone belongs to at most one customer in this design, so phone_id is also UNIQUE.'),
 b:ch6_f('fksql'),after:'ch6_fksql',
 key:'SET NULL empties the foreign key and keeps the row, so it needs an optional column. Cascade delete removes the row.'},

{id:'person',s:5,t:'Attributes and SQL',h:'Two tables that repeat each other',
 idea:ch6_p(
  'In the second lab of this chapter, a shop already has the tables customer and staff, and both store a first name, a last name, an address and an email. If a staff member also shops there and moves house, the new address must be written in two tables. Subtypes solve this. Customers and staff are all persons, so the common facts can move up into a supertype table, '+ch6_l('person','t:person')+', and each subtype keeps only what is its own.',
  'The order of the steps matters, because the database protects its foreign keys. First create person with a new key person_id and the common columns. Then remove those columns from customer and staff, where they are now copies. One of them, address_id, is a foreign key to the address table. Its foreign key constraint must be dropped first, with ALTER TABLE customer DROP FOREIGN KEY and the name of the constraint, because the database will not remove a column that a constraint still uses.',
  'Last comes the rule for subtypes. The old keys customer_id and staff_id are dropped, and person_id becomes the primary key of both tables and also their foreign key to person, with CASCADE. Delete a person, and the customer row goes too, because it described the same human being.'),
 b:ch6_f('person'),after:'ch6_person',
 key:'Common columns move up to the supertype. Each subtype keeps its own columns and shares the supertype’s key.'},

{id:'steps',s:5,t:'Attributes and SQL',h:'Where this chapter sits in the whole design',
 idea:ch6_p(
  'Database design starts with the drawing, which is called '+ch6_t('conceptual design')+'. That was the first part of the course, steps 1 to 4 in the book. Turning the drawing into tables is '+ch6_t('logical design')+', and it has the steps you see on the right. You have now done step 5 for entities, step 6 for relationships and step 7 for attributes.',
  'The steps describe a direction, not a strict timetable. Designers go back and forth, may handle a many-many line before a many-one, and in a small project may skip the formal drawing and begin with tables. The first tables are not final either. Step 5 gives every entity its table and key. Then a relationship may add a foreign key to that table, and a plural attribute moves one of its columns out into a table of its own.',
  'Some choices depend on the database system, but not all. If the system can number rows by itself, artificial keys become more attractive. But the foreign key of a many-one relationship goes on the many side whichever system you buy.',
  'After step 7 every table can be written in SQL, yet logical design is not over. One step is left, <b>reviewing the tables for third normal form</b>, which means looking for facts stored more than once. That is the whole of Chapter 7.'),
 b:ch6_f('steps'),after:'ch6_steps',
 key:'Entities, relationships, attributes, then a review for repeated facts. The order is a guide, not a law.'},

{id:'q-sql',s:5,t:'Check · SQL',h:'Which line is wrong?',
 qfig:ch6_f('qsql'),qafter:'ch6_qsql',src:'Written for this deck',
 q:'The SQL was written from this table diagram. Which line does not match?',
 o:['The line for LoanNumber.','The line for CopyBarcode.','The line for ReturnDate.','The line with FOREIGN KEY.'],a:1,
 hint:'Translate each mark into its SQL words and compare.',
 why:'CopyBarcode has R only, so it should be NOT NULL. UNIQUE would let each copy be borrowed just once in its life.',
 whyNot:{0:'The bullet becomes PRIMARY KEY, which already means unique and never NULL.',2:'ReturnDate has no mark, so the type alone is right. A book still out has no return date.',3:'The arrow starts at CopyBarcode and points to Copy, exactly as the line says.'}},

{id:'finish',s:5,t:'Finish',finish:true}
);
