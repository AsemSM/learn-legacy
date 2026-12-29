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
  'An airline has drawn its world: a box for flights, a box for airports, and a line that says each flight arrives somewhere. A database cannot store a drawing, only tables, so this chapter translates one into the other. <b>If you can read the marks, you can say what the tables must look like.</b>',
  'Press the small mark at either end of the line and watch the tables below.'),
 b:ch6_f('start'),after:'ch6_start',
 key:'Boxes become tables, lines become foreign keys or new tables, and marks become rules on columns.'},

/* ============ 1 The marks ============ */
{id:'attributes',s:1,t:'The marks',h:'What the letters after an attribute promise',
 idea:ch6_p(
  'A box in the drawing is an '+ch6_t('entity')+': a kind of thing the airline wants to remember, such as a passenger. The words inside are its '+ch6_t('attribute','attribute')+'s, the facts it keeps about each one.',
  'A letter after an attribute is a promise about every passenger. '+ch6_l('<b>R</b>, required','at:Passenger.FullName')+', promises that the value is never missing, and '+ch6_l('<b>U</b>, unique','at:Passenger.RewardsNumber')+', that no two passengers share it. The two are independent. Every passenger has a name but two people can both be called Sara Ali, so FullName is only R. Nobody shares a rewards number but many passengers never joined the program, so RewardsNumber is only U.',
  'A '+ch6_l('bracket with one U','at:Passenger.IdentificationNumber at:Passenger.IdentificationType')+' makes the promise about a pair. A passport and a driving licence may carry the same number, but the same number with the same type cannot repeat. The letter <b>P</b>, plural, says that one passenger can have several values.'),
 b:ch6_f('attrs'),after:'ch6_attrs',
 key:'R: never missing. U: never shared. No letter: may be missing and may repeat.'},

{id:'line-marks',s:1,t:'The marks',h:'Two marks at each end of the line',
 idea:ch6_p(
  'A line between two entities is a '+ch6_t('relationship')+', here that aircraft are assigned to flights. How many there can be, and whether there must be one, is called '+ch6_t('cardinality')+', and each end of the line shows it with two marks.',
  'The mark that touches the box is the maximum. A '+ch6_l('bar','m:AssignedTo.a')+' means one, or singular, and a '+ch6_l('crow’s foot','m:AssignedTo.b')+' means many, or plural. The mark behind it is the minimum. A circle means there may be none, so the entity beside it is optional. A second bar means at least one, so that entity is required.',
  '<b>Stand at one box and look across the line: the marks you see at the far end are your answer.</b> From Flight you see a circle and a bar, so one flight has no aircraft yet or one, never two. From Aircraft you see a circle and a crow’s foot, so one aircraft may have no flights or many. So the marks beside Aircraft count aircraft, not flights.'),
 b:ch6_f('marks'),after:'ch6_marks',
 key:'Nearest the box: maximum. Behind it: minimum. Read them from the other box.'},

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
  'An entity becomes a table with the same name, each attribute becomes a column, and every passenger is then one row. A missing value is stored as '+ch6_t('NULL')+', which means “no value here” and is not the same as zero or an empty word.',
  'Rows have no fixed order, so there is no “third passenger”. To talk about one row we need a column whose value picks out that row and no other, the '+ch6_t('primary key')+'. Table diagrams mark it with a '+ch6_l('bullet','c:Airport.AirportCode')+', a small dot.',
  'It must be unique, because a value found in two rows picks out neither, and required, because a row with NULL there could not be picked out at all. The bullet already says both, so <b>we never write R or U after a primary key column.</b>',
  'A column that points at a row of another table by storing its key value is a '+ch6_t('foreign key')+', drawn with an '+ch6_l('arrow','fk:Flight.ArrivalAirportCode')+' to that table.'),
 b:ch6_f('words'),after:'ch6_words',
 key:'Bullet: primary key. Arrow: from a foreign key to the table it points to.'},

{id:'must-should',s:2,t:'Entities and their keys',h:'Two things a key must be, three things it should be',
 idea:ch6_p(
  'When several columns are unique and required, any of them could be the primary key, so the book gives three more wishes to choose between them.',
  'A good key is <b>stable</b>, because other tables store copies of it in their foreign keys. If it changes, every copy and every saved query that mentions it must change too. It is <b>simple</b>, because it is typed and compared very often, and a small whole number is easier for people and faster for the machine than a long word.',
  'It is also <b>meaningless</b>. Suppose a door handle has the code RED-12 because it is red. When the factory paints it blue, the code has to change, and with it every order that mentions the handle. So <b>meaning is what makes a key unstable.</b>',
  'Unique and required are conditions, but the other three are preferences that designers sometimes break. A question that asks for a <i>good</i> key means all five. A bank account number of 24 characters that begins with the country and the bank is unique, required and never changes, so it is allowed, but it is not a good key, because it is long and describes something.'),
 b:ch6_f('stable'),after:'ch6_stable',
 key:'Must: unique and required. Should: stable, simple, meaningless.'},

{id:'part-key',s:2,t:'Entities and their keys',h:'Choosing a key for Part',
 idea:ch6_p(
  'A factory gives each part a name, a code, a size and a number. '+ch6_c('PartName','c:Part.PartName')+' is marked R and U, so it is allowed to be the key. Still, it is long, and it describes the part, so the wording may change one day.',
  ''+ch6_c('PartCode','c:Part.PartCode')+' is shorter, but the code B7 appears twice because the same part is made in several sizes, so it is not unique. '+ch6_l('(PartCode, PartSize)','c:Part.PartCode c:Part.PartSize')+' is unique as a pair, and a key made of several columns is called '+ch6_t('composite')+'. This one is legal but poor, since a size is a description that can change.',
  'That leaves '+ch6_c('PartNumber','c:Part.PartNumber')+', a small number that says nothing about the part, so nobody has a reason to change it. PartName and the pair keep their marks, because <b>choosing one key does not cancel the other promises.</b>'),
 b:ch6_f('part'),after:'ch6_part',
 key:'PartNumber gets the bullet.'},

{id:'artificial',s:2,t:'Entities and their keys',h:'When nothing in the box is good enough',
 idea:ch6_p(
  'In Passenger, FullName is not unique, and RewardsNumber is NULL for a passenger who never joined the program. The pair (IdentificationNumber, IdentificationType) is unique and required, so it would be legal, but it is not stable: a passenger who shows a passport today may show a licence next year.',
  'So the designer adds a column that was never in the drawing: '+ch6_c('PassengerKey','c:Passenger.PassengerKey')+'. This is an '+ch6_t('artificial key')+', usually an integer that the database counts up by itself as rows arrive. It is stable, simple and meaningless because we made it that way.',
  'But if somebody enters the same passport twice, the second row gets a new PassengerKey and looks like a different passenger. <b>The bracket with U on the two identification columns still catches that</b>, so it stays in the table.',
  'An entity whose rows can be told apart without any other table, like Part and Passenger, is called a '+ch6_t('strong entity')+', and its table a strong table. A number we added ourselves counts too.'),
 b:ch6_f('artificial'),after:'ch6_artificial',
 key:'No suitable key in the entity: create an integer one, and keep the old U marks.'},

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
  'A company runs projects, here P7 and P8, and the tasks are numbered 1, 2, 3 inside each project. “Task 1 is late” does not tell you which row is meant, because every project has a task 1.',
  'An entity that needs another one to be identified is a '+ch6_t('weak entity')+', and the other one, here Project, is often called its parent. The line between them is an identifying relationship, drawn with a '+ch6_l('diamond','m:HasTask.a')+' beside the parent.',
  'The weak table borrows the key of its parent. '+ch6_c('ProjectCode','c:Task.ProjectCode')+' in Task is a foreign key to Project, and it joins the primary key together with '+ch6_c('TaskNumber','c:Task.TaskNumber')+'. Press a column to cover it, and you see two rows that look the same without it. So <b>the key is the pair (ProjectCode, TaskNumber).</b>',
  'If every task also had a code that is required and unique across all projects, that code alone could be the primary key, and ProjectCode would stay as an ordinary foreign key.'),
 b:ch6_f('weak'),after:'ch6_weak',
 key:'A weak table’s key usually starts with its parent’s key.'},

{id:'weak-one',s:3,t:'Weak tables and subtypes',h:'If a project can have only one task',
 idea:ch6_p(
  'A weak table does not always need two columns in its key. Suppose a project now has at most one task, so the crow’s foot beside Task becomes a bar. Press it and look at the bullets.',
  'P7 can now stand in only one row of Task. '+ch6_c('ProjectCode','c:Task.ProjectCode')+' is then unique by itself, so TaskNumber leaves the key and stays as an ordinary column.',
  'This holds for every weak table that has no unique code of its own. If the weak entity is <b>plural</b>, the usual case, its key is the foreign key and another column. If it is <b>singular</b>, the foreign key alone is enough. In both, ProjectCode is a foreign key and part of the primary key at once.'),
 b:ch6_f('weakone'),after:'ch6_weakone',
 key:'Weak and plural: foreign key plus another column. Weak and singular: foreign key alone.'},

{id:'cascade',s:3,t:'Weak tables and subtypes',h:'What happens to the tasks when the project changes',
 idea:ch6_p(
  'If a project is renamed or deleted, its tasks would point at a project that no longer exists. The database never allows that, so for each foreign key we decide in advance what it does instead. The book calls these decisions referential integrity actions.',
  'When the change is made <b>in Project</b>, the usual action is '+ch6_t('cascade')+', which carries the change along, because a task without its project is not a task. Rename P7 to P9 and its tasks are renamed too. Delete P8 and its tasks are deleted.',
  'When the change is made <b>in Task</b>, the usual action is '+ch6_t('restrict')+', which refuses. If you insert a task for P5, a project that does not exist, or change a task’s ProjectCode to P5, the statement is rejected.',
  'The diagram writes '+ch6_l('PK cascade and FK restrict','fk:Task.ProjectCode')+' beside the arrow. The PK (primary key) rule is for changes in the parent, and the FK (foreign key) rule for changes in the table that points, also called the child. Deleting a task needs no action, because nothing points at it.'),
 b:ch6_f('cascade'),after:'ch6_cascade',
 key:'Change in the parent: cascade. Child pointing at no parent: restrict.'},

{id:'weak-chain',s:3,t:'Weak tables and subtypes',h:'A weak table can be a parent too',
 idea:ch6_p(
  'In a hospital, rooms are numbered from 1 in each building, and beds from 1 in each room. Room is weak and borrows the key of Building, so its own key is (BuildingCode, RoomNumber).',
  'Bed is weak too, and its parent is Room. A foreign key must pick out exactly one parent row, and room 1 alone picks out several. So Bed copies <b>every column of the key it points to</b>, '+ch6_l('BuildingCode and RoomNumber','c:Bed.BuildingCode c:Bed.RoomNumber')+'. Together they are one foreign key with one arrow, not two arrows to two tables, and with BedNumber they form the key of Bed. The same happens with every composite key you point to, also outside weak tables.',
  'Delete building N and cascade deletes its rooms, and then their beds. Deleting a bed does nothing to the room, since a parent does not need its children.'),
 b:ch6_f('chain'),after:'ch6_chain',
 key:'A foreign key copies the whole key it points to. Cascade never runs upwards.'},

{id:'booking',s:3,t:'Weak tables and subtypes',h:'A booking has two parents',
 idea:ch6_p(
  'A booking makes no sense without its flight or without its passenger, so the drawing has two diamonds, and Booking takes one foreign key for each parent, '+ch6_c('FlightCode','c:Booking.FlightCode')+' and '+ch6_c('PassengerKey','c:Booking.PassengerKey')+'.',
  'Whether the pair is enough as a key depends on a rule of the airline, not on the number of parents. If a passenger books a flight at most once, the pair is the key. But if passenger 31 books a second seat on flight XY10, for a cello, two rows carry the same pair.',
  'So we add a column that was not in the drawing, '+ch6_c('BookingNumber','c:Booking.BookingNumber')+', and the primary key becomes (FlightCode, PassengerKey, BookingNumber). The number may start again at 1 for every pair, so <b>BookingNumber alone is not unique</b>.'),
 b:ch6_f('booking'),after:'ch6_booking',
 key:'Add the extra column only if the same parents can meet more than once.'},

{id:'subtype',s:3,t:'Weak tables and subtypes',h:'A rewards passenger is still a passenger',
 idea:ch6_p(
  'Only passengers who join the rewards program have a status and a number of miles. These two columns would be NULL for everybody else, so the drawing puts a smaller box inside Passenger. The inner box is a '+ch6_t('subtype')+' and the outer one its '+ch6_t('supertype')+'. The book calls the link between them IsA, because a rewards passenger is a passenger.',
  'Both become tables, and '+ch6_l('the two extra facts','c:RewardsPassenger.EliteStatusCode c:RewardsPassenger.MileageQuantity')+' go into RewardsPassenger. Its row describes the same person as the row in Passenger, so '+ch6_c('PassengerKey','c:RewardsPassenger.PassengerKey')+' is the primary key of both tables, and in the subtype table it is also a foreign key to Passenger.',
  'This looks like a weak table with a singular entity, and the actions are the same, cascade and restrict. But a task and its project are two different things, while these two rows are one and the same person.',
  'The supertype itself can be strong, as here, or weak, like any other entity.'),
 b:ch6_f('subtype'),after:'ch6_subtype',
 key:'A subtype shares its supertype’s primary key, which is also its foreign key.'},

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
  'Weak tables already store the lines with a diamond, but the other lines still need a place. Here each flight arrives at one airport, and each airport has many arriving flights, which is a '+ch6_t('many-one')+' relationship.',
  'If each airport row stored its flights, the cell for Riyadh would have to hold '+ch6_l('three values','c:Airport.FlightNumber')+', and a cell holds one. A flight row needs only one airport. So <b>the foreign key goes in the table on the many side</b>, the one beside the crow’s foot, and points to the one side.',
  'It is named after the key it points to, with an optional prefix from the relationship: '+ch6_c('ArrivalAirportCode','c:Flight.ArrivalAirportCode')+'. The prefix helps because a flight also departs from an airport. That second line gives Flight a second foreign key, DepartureAirportCode, and without prefixes both would be called AirportCode.'),
 b:ch6_f('manyone'),after:'ch6_manyone',
 key:'Many-one: foreign key on the many side.'},

{id:'fk-required',s:4,t:'Relationships',h:'One mark makes the column required, another changes nothing',
 idea:ch6_p(
  'May a flight be saved before its airport is known? The minimum in '+ch6_l('the marks beside Airport','m:ArrivesAt.b')+' answers that. Two bars mean a flight always has an airport, so the foreign key gets R. A circle means it may have none, so the column may be NULL and gets no letter.',
  'Now press the minimum mark '+ch6_l('beside Flight','m:ArrivesAt.a')+', the one behind the crow’s foot. It says whether an airport must have at least one arriving flight. The tables do not change, because the foreign key sits in Flight. It can insist that every flight has an airport, but a new airport with no flights simply has no row pointing at it, and nothing in these tables can object.',
  'So when a question changes a minimum mark, find the foreign key and follow its arrow. <b>Only the minimum mark beside the table it points to has an effect.</b>'),
 b:ch6_f('fkreq'),after:'ch6_fkreq',
 key:'Minimum beside the table pointed to: R or not. The other leaves no trace.'},

{id:'q-m1',s:4,t:'Check · Many-one',h:'Employees and departments',
 qfig:ch6_f('qm1'),qafter:'ch6_qm1',src:'Written for this deck, with the diagram of challenge activity 6.2.1',
 q:'How is this relationship implemented?',
 o:['A required column AssignedDepartmentName in Employee.','An optional column AssignedDepartmentName in Employee.','An optional column AssignedEmployeeID in Department.','A required column AssignedEmployeeID in Department.'],a:1,
 hint:'The crow’s foot tells you the table. The minimum mark at the other end tells you about NULL.',
 why:'Employee is the many side, so it holds the foreign key. Beside Department there is a circle, so an employee may have no department and the column may be NULL.',
 whyNot:{0:'The bar behind the crow’s foot says each department needs an employee. That is the minimum that leaves no trace in the tables.',2:'A department can have many employees, and one cell cannot hold them all.',3:'This puts the key on the one side, and reads the minimum of Employee instead of Department.'}},

{id:'one-one',s:4,t:'Relationships',h:'One-one: both tables could hold it, so count the empty cells',
 idea:ch6_p(
  'An airport has one address, and an address belongs to at most one airport. So a foreign key would fit in either table.',
  'The Address table also stores the homes of passengers, so it has six rows against two in Airport. With the key in Airport, both cells are filled. Press “Key in Address” and four of the six rows hold '+ch6_t('NULL')+'. <b>So the foreign key usually goes in the table with fewer rows.</b> Also, a key in Address could be NULL, because some addresses belong to no airport, and nothing would force an airport to have an address.',
  'The column is written '+ch6_c('AirportAddressID R U','c:Airport.AirportAddressID')+'. An airport must have an address, so it is required, R, which comes from the minimum mark beside Address, the table the key points to. Two airports may not share one, so it is unique, U, which comes from the maximum mark beside Airport, the table that holds the key. Without the U, the relationship would be many-one.'),
 b:ch6_f('oneone'),after:'ch6_oneone',
 key:'One-one: a unique foreign key, usually in the table with fewer rows.'},

{id:'many-many',s:4,t:'Relationships',h:'Many on both sides needs a table of its own',
 idea:ch6_p(
  'Airlines often share a plane, so an airline has many flights and one flight can belong to several airlines. (Flights here have one simple key, FlightID.) A foreign key fails in both tables, because one cell would need many values.',
  'So we store pairs. A new table, '+ch6_l('AirlineFlight','t:AirlineFlight')+', gets one row for each airline and flight that belong together. Airline and Flight get no new column.',
  'Each row holds two foreign keys, one to each table, and <b>the two together are the primary key</b>, because no pair is stored twice. The new table is weak with two parents, so both arrows usually carry PK cascade and FK restrict.',
  'Its name joins the two table names. If that is not clear, a word from the relationship may stand <i>between</i> them, as in AirlineSchedulesFlight. The book calls that word a qualifier, and it never stands at the end.'),
 b:ch6_f('manymany'),after:'ch6_manymany',
 key:'Many-many: a new weak table whose key is two foreign keys.'},

{id:'pair-facts',s:4,t:'Relationships',h:'A fact that belongs to the pair',
 idea:ch6_p(
  'Airlines that share a flight each give it their own number. The flight with FlightID 501 is number 1020 for the airline SV and number 6400 for BA.',
  'The number cannot go in Flight, because one flight has several, and not in Airline, because one airline has a different number for each flight. It is a fact about the pair, so '+ch6_c('AirlineFlightNumber','c:AirlineFlight.AirlineFlightNumber')+' becomes an ordinary column in the table of pairs.',
  'It does not join the key. Booking needed a third key column because the same passenger and flight could meet twice. <b>Here an airline and a flight meet once</b>, so the pair already picks out the row.'),
 b:ch6_f('pairfacts'),after:'ch6_pairfacts',
 key:'A fact about the pair is a column of the new table, outside the key.'},

{id:'same-boxes',s:4,t:'Relationships',h:'The same two boxes, a different database each time',
 idea:ch6_p(
  'Only the marks on the line between Doctor and Clinic change here. Before each press, say what will happen in the tables.',
  'The maximums decide the shape. One crow’s foot puts a foreign key on that side. Two crow’s feet open a third table. No crow’s foot leaves one foreign key with a U, in Doctor here because that table has fewer rows.',
  'The minimums decide only R, and only where a foreign key points at that entity. When both sides are many, neither minimum matters: the two foreign keys are part of a primary key, so they are required anyway.'),
 b:ch6_f('same'),after:'ch6_same',
 key:'Maximums decide the shape. Minimums decide only whether a foreign key may be NULL.'},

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
  'A flight serves several kinds of meals, so '+ch6_l('MealType','at:Flight.MealType')+' carries the letter P, for '+ch6_t('plural attribute','plural attribute')+'. One cell cannot hold many values, so each value gets a row in a table of its own.',
  'The new table is called '+ch6_l('FlightMealType','t:FlightMealType')+', the entity’s name followed by the attribute’s. (The book’s own drawing shortens it to FlightMeal, but follow the rule in a question.) It holds a foreign key to Flight and one meal. The same meal is not listed twice for one flight, so the primary key is the pair (FlightNumber, MealType). A meal row means nothing without its flight, so this is a weak table, with cascade and restrict.',
  'Attributes with only one value, called singular attributes, stay in Flight. <b>Flight keeps no trace of meals</b>: no column, and no arrow leaving it.'),
 b:ch6_f('plural'),after:'ch6_plural',
 key:'Plural attribute: a new weak table, keyed by the foreign key and the attribute.'},

{id:'plural-max',s:5,t:'Attributes and SQL',h:'At most three meals: why not three columns?',
 idea:ch6_p(
  'If a flight never has more than three kinds of meals, you could keep everything in Flight and add Meal1Type, Meal2Type and Meal3Type. The book allows this shortcut when the maximum is <b>small and fixed</b>.',
  'It saves a table but makes queries harder: to find the flights with a vegetarian meal, you must search three columns instead of one. A flight with one meal also leaves two cells NULL. And if a flight ever serves a fourth kind of meal, the separate table gets one more row, while the shortcut needs a new column. So <b>the separate table is usually the better design.</b>'),
 b:ch6_f('pluralmax'),after:'ch6_pluralmax',
 key:'Several columns only for a small, fixed maximum.'},

{id:'read-back',s:5,t:'Attributes and SQL',h:'From the tables back to the drawing',
 idea:ch6_p(
  'An exam can also show you the tables and ask what was drawn. Start at an arrow, and look at the column where it begins.',
  'In Trip, '+ch6_c('BusNumber','c:Trip.BusNumber')+' is an ordinary column, outside the key. Many trips may store the same bus, so Trip is the many side and Bus the one side. With a U, no bus could repeat, and the line would be one-one. Its R says that every trip must have a bus.',
  'In '+ch6_l('TripGuide','t:TripGuide')+' the key is two foreign keys and nothing else, which is what a many-many line leaves behind. (A weak entity with two parents and nothing else in its key looks the same.)',
  'A key made of <i>one</i> foreign key and one more column, like (ProjectCode, TaskNumber) or (FlightNumber, MealType), was a plural weak entity or a plural attribute. A key that <i>is</i> a foreign key was a singular weak entity or a subtype, and only the meaning can tell you which.',
  'Whether every bus must have a trip never reached the tables. So <b>“cannot be determined” is sometimes the correct answer.</b>'),
 b:ch6_f('readback'),after:'ch6_readback',
 key:'The minimum of the table that holds the foreign key is lost.'},
{id:'types',s:5,t:'Attributes and SQL',h:'The last word of a name decides the type',
 idea:ch6_p(
  'In SQL each column needs a data type. If one designer gives an airport code 3 characters and another 30, the same kind of value is stored in two ways. So the designers agree on a list of '+ch6_t('attribute type')+'s, such as Code and Name, and choose one SQL data type for each. The list is kept in a document called the glossary, at the top right.',
  'In this design method every attribute name ends in its attribute type. In this glossary <b>Code</b> means CHAR(3), exactly three characters, and <b>Name</b> means VARCHAR(30), up to thirty. So '+ch6_c('AirportCode')+' and '+ch6_c('CountryCode')+' are both CHAR(3).',
  'Whether a Code is required, unique or plural is a separate decision, and it never changes the data type. Data types also differ between database systems, so a team that leaves MySQL may need a different SQL type beside Code.'),
 b:ch6_f('types'),after:'ch6_types',
 key:'The last word of a name gives the attribute type, and the glossary its SQL type.'},

{id:'create',s:5,t:'Attributes and SQL',h:'Writing the marks as SQL',
 idea:ch6_p(
  'CREATE TABLE repeats the table diagram in words. The '+ch6_l('bullet','c:Passenger.PassengerKey')+' becomes PRIMARY KEY, '+ch6_l('R','c:Passenger.FullName')+' becomes NOT NULL and '+ch6_l('U','c:Passenger.RewardsNumber')+' becomes UNIQUE. A column with no mark, like '+ch6_l('BirthDate','c:Passenger.BirthDate')+', gets only its type. UNIQUE compares real values only, so many passengers may have NULL as their rewards number.',
  'The '+ch6_l('bracket','c:Passenger.IDNumber c:Passenger.IDType')+' says that the two identification columns, here under shorter names, are unique as a pair, so the constraint needs its own line at the end: UNIQUE (IDNumber, IDType). Writing UNIQUE after each column would make each one unique alone. No type could then appear in two rows, so <b>the whole table could hold only one passenger with a passport.</b>',
  'A composite primary key gets its own line too, for Task PRIMARY KEY (ProjectCode, TaskNumber). Writing PRIMARY KEY after both columns is an error, because a table can have only one primary key.'),
 b:ch6_f('create'),after:'ch6_create',
 key:'Anything about two columns together gets its own line.'},

{id:'fk-sql',s:5,t:'Attributes and SQL',h:'A foreign key in SQL, and what may happen to it',
 idea:ch6_p(
  'A foreign key gets NOT NULL if the entity it points to is required, and UNIQUE if the entity that holds it is singular. The arrow becomes a FOREIGN KEY line in the table that holds the key, followed by the actions for changes in the other table, ON DELETE and ON UPDATE.',
  'For an ordinary relationship, cascade can be far too strong. In a shop, a customer may have a phone or not, and the customer row holds the foreign key phone_id. With cascade, deleting a phone deletes the customer as well.',
  'The first lab of this chapter uses a gentler action, '+ch6_l('ON DELETE SET NULL','fk:customer.phone_id')+': the customer stays and only the foreign key is emptied. <b>On a required column it cannot work</b>, because NULL is forbidden there, and MySQL refuses to create such a foreign key. For updates the lab keeps CASCADE, so if a phone’s id changes, the customer follows. Each phone belongs to at most one customer, so phone_id is also UNIQUE.'),
 b:ch6_f('fksql'),after:'ch6_fksql',
 key:'SET NULL keeps the row but needs an optional column. Cascade deletes the row.'},

{id:'person',s:5,t:'Attributes and SQL',h:'Two tables that repeat each other',
 idea:ch6_p(
  'In the second lab of this chapter, a shop has the tables customer and staff, and both store a first name, a last name, an address and an email. If a staff member who also shops there moves house, the new address must be written twice. Customers and staff are all persons, so the common facts can move up into a supertype table, '+ch6_l('person','t:person')+'.',
  'First create person with a new key person_id and the common columns. Then remove those columns from customer and staff. One of them, address_id, is a foreign key to the address table, and the database will not remove a column that a constraint still uses. So the constraint must be dropped before the column, with ALTER TABLE customer DROP FOREIGN KEY and the name of the constraint.',
  'Last, the old keys customer_id and staff_id are dropped, and person_id becomes the primary key of both tables and also their foreign key to person, with CASCADE. Delete a person, and the customer row goes too, because it is the same person.'),
 b:ch6_f('person'),after:'ch6_person',
 key:'Common columns move up. The subtypes keep their own and share the supertype’s key.'},

{id:'steps',s:5,t:'Attributes and SQL',h:'Where this chapter sits in the whole design',
 idea:ch6_p(
  'Making the drawing is called '+ch6_t('conceptual design')+', steps 1 to 4 in the book. Turning it into tables is '+ch6_t('logical design')+': step 5 for entities, step 6 for relationships and step 7 for attributes.',
  'Designers go back and forth between the steps, may handle a many-many line before a many-one, and in a small project may skip the formal drawing and begin with tables. Step 5 gives every entity its table and key, but later a relationship may add a foreign key to that table, and a plural attribute moves a column out into its own table.',
  'Some choices depend on the database system. If it can number rows by itself, artificial keys become more attractive. But the foreign key of a many-one relationship goes on the many side in every system.',
  'After step 7 every table can be written in SQL, but one step of logical design is left, <b>reviewing the tables for third normal form</b>, which means looking for facts stored more than once. That is Chapter 7.'),
 b:ch6_f('steps'),after:'ch6_steps',
 key:'The order of the steps is a guide, not a law.'},

{id:'q-sql',s:5,t:'Check · SQL',h:'Which line is wrong?',
 qfig:ch6_f('qsql'),qafter:'ch6_qsql',src:'Written for this deck',
 q:'The SQL was written from this table diagram. Which line does not match?',
 o:['The line for LoanNumber.','The line for CopyBarcode.','The line for ReturnDate.','The line with FOREIGN KEY.'],a:1,
 hint:'Translate each mark into its SQL words and compare.',
 why:'CopyBarcode has R only, so it should be NOT NULL. UNIQUE would let each copy be borrowed just once in its life.',
 whyNot:{0:'The bullet becomes PRIMARY KEY, which already means unique and never NULL.',2:'ReturnDate has no mark, so the type alone is right. A book still out has no return date.',3:'The arrow starts at CopyBarcode and points to Copy, exactly as the line says.'}},

{id:'finish',s:5,t:'Finish',finish:true}
);
