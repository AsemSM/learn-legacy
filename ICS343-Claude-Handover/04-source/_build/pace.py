import re
E={
'ch6':[
("A box in the drawing is an entity","SKIP"),
("If you can read the marks, you can say what the tables must look like.",""),
("It must be unique, because a value found in two rows picks out neither, and required, because a row with NULL there could not be picked out at all. The bullet already says both, so we never write R or U after a primary key column.","It must be unique and required, or it could not pick out exactly one row. The bullet already says both, so we never write R or U after a primary key column."),
("When several columns are unique and required, any of them could be the primary key, so the book gives three more wishes to choose between them.","Any column that is unique and required could be the primary key. To choose between several, the book gives three more wishes."),
("If it changes, every copy and every saved query that mentions it must change too. It is",
 "If it changes, every copy must change too. It is"),
(", because it is typed and compared very often, and a small whole number is easier for people and faster for the machine than a long word.",", because a small whole number is easier to type and faster to compare than a long word."),
("Suppose a door handle has the code RED-12 because it is red. When the factory paints it blue, the code has to change, and with it every order that mentions the handle. So","If a door handle has the code RED-12 because it is red, the code must change when the factory paints it blue. So"),
("Unique and required are conditions, but the other three are preferences that designers sometimes break. A question that asks for a good key means all five.","Unique and required are conditions, and the other three are preferences. A question that asks for a <i>good</i> key means all five."),
("This one is legal but poor, since a size is a description that can change. That leaves","This one is legal but poor, since a size can change. That leaves"),
("If somebody enters the same passport twice, the second row gets a new PassengerKey and looks like a different passenger. The bracket with U on the two identification columns still catches that.","If somebody enters the same passport twice, the second row gets a new PassengerKey, and only <b>the bracket with U on the two identification columns</b> catches it."),
("“Task 1 is late” does not tell you which row is meant, because every project has a task 1.","So “task 1” alone does not tell you which row is meant."),
("If a project is renamed or deleted, its tasks would point at a project that no longer exists. The database never allows that, so for each foreign key we decide in advance what it does instead. The book calls these decisions referential integrity actions.","If a project is renamed or deleted, its tasks would point at a project that no longer exists. The database never allows that, so each foreign key gets referential integrity actions, which say what to do instead."),
("Weak tables already store the lines with a diamond, but the other lines still need a place. Here each flight","Each flight"),
("The prefix helps because a flight also departs from an airport. That second line gives Flight a second foreign key, DepartureAirportCode, and without prefixes both would be called AirportCode.","The prefix is needed when a second line, for the departure, gives Flight a second foreign key, DepartureAirportCode."),
("The tables do not change, because the foreign key sits in Flight. It can insist that every flight has an airport, but a new airport with no flights simply has no row pointing at it, and nothing in these tables can object.","The tables do not change. The foreign key in Flight can insist that every flight has an airport, but nothing can object to an airport with no flights."),
("So the foreign key usually goes in the table with fewer rows. Also, a key in Address could be NULL, because some addresses belong to no airport, and nothing would force an airport to have an address.","So the foreign key usually goes in the table with fewer rows. Also, a key in Address could not force an airport to have an address."),
("In SQL each column needs a data type. If one designer gives an airport code 3 characters and another 30, the same kind of value is stored in two ways. So the designers agree on","In SQL each column needs a data type. To store the same kind of value in one way everywhere, the designers agree on"),
("Writing UNIQUE after each column would make each one unique alone. No type could then appear in two rows, so the whole table could hold only one passenger with a passport.","Writing UNIQUE after each column would make each one unique alone, and only one passenger in the table could have a passport."),
("If a staff member who also shops there moves house, the new address must be written twice. Customers and staff are all persons, so the common facts can move up into a supertype table,","Customers and staff are all persons, so the common facts can move up into a supertype table,"),
("Designers go back and forth between the steps, may handle a many-many line before a many-one, and in a small project may skip the formal drawing and begin with tables. Step 5 gives every entity its table and key, but later a relationship may add a foreign key to that table, and a plural attribute moves a column out into its own table.","Designers go back and forth between the steps, may handle a many-many line before a many-one, and in a small project may skip the formal drawing and begin with tables. A table from step 5 may still gain a foreign key in step 6 or lose a plural attribute in step 7."),
],
'ch7':[
("This chapter shows how to see such a table in advance, find the column that causes the trouble, and split the table so that every fact is written once.","This chapter shows how to find the column that causes the trouble and split the table so that every fact is written once."),
("Passenger 222 always comes with the same name but with three different flights. The airline gives each passenger number to one person, so the number settles the name.","The airline gives each passenger number to one person, so the number settles the name."),
("To test it, see whether one value on the left ever has two different values on the right.",""),
("Rows can only show that a column does not depend on another. Two rows with the same value on the left and different values on the right make the arrow false for ever.","Rows can only disprove an arrow, when the same value on the left stands with two different values on the right."),
("The fare class of a booking needs two columns to decide it. Passenger 222 flies in three different classes, and the three people on GC848 sit in different classes, so you must know both:","Passenger 222 flies in three classes, and GC848 carries three classes, so the fare class needs both columns to decide it:"),
("A primary key value appears in one row only, and that row has one value in each column, so every column depends on the primary key, always.","A primary key value appears in one row only, so every column depends on the primary key, always."),
("A fact is copied when the column that decides it is not unique, so we must know everything in a table that is unique. In the table Course,","To judge a table we must know everything in it that is unique. In the table Course,"),
("Minimal does not mean shortest. The pair is a composite key, with several columns, and CourseCode is a simple key, with one, but both are minimal.","Minimal does not mean shortest: the pair, a composite key, and CourseCode, a simple key, are both minimal."),
("If you end up with every column, the set you started from is unique. Then try to remove each column from it.","<b>If you end up with every column, the set you started from is unique.</b> Then check that no column can be removed."),
("Without one, two rows could be exactly the same, and you could not remove just one of them. With one, each key value has one row and each cell one value, so every non-key column depends on the key. A primary key may not contain NULL, so a table can always be given one if it has no duplicate rows and no NULLs: at worst, all its columns together.","Then no two rows are the same, and every non-key column depends on the key. A table without duplicate rows and NULLs can always be given a primary key, at worst all its columns together."),
("because it is true of any table in a relational database, even one with duplicate rows and no key. (Elvira Yin is one value, although it has many letters.)","because it is true of any table in a relational database, even one with duplicate rows and no key."),
("In practice tables with duplicate rows exist, for example a temporary table for outside data that is not cleaned yet.","In practice tables with duplicate rows exist, for example for outside data that is not cleaned yet."),
("The primary key of Booking is (PassengerNumber, FlightCode), but PassengerName needs only the first half of it. That half is not unique by itself, so the name is repeated.","The primary key of Booking is (PassengerNumber, FlightCode), but PassengerName needs only the first half, which is not unique, so the name is repeated."),
("So take one arrow at a time. If it ends at a key column, third leaves it alone, because moving that column out would tear a key apart. If it ends at a non-key column, its left side must be unique.","So take one arrow at a time. If it ends at a key column, third leaves it alone. If it ends at a non-key column, its left side must be unique."),
("Third normal form asks whether State is a non-key column. It belongs to the candidate key","State belongs to the candidate key"),
("Boyce-Codd does not care what State is, only that the left side repeats.","Boyce-Codd asks only whether the left side repeats."),
("Passenger is joined on PassengerNumber, a part of the key of Booking, so the wide table is only in first. With only Fare joined back, on the ordinary column FareClass, it would be in second.","With Passenger joined back, on a part of the key, the table is only in first. With only Fare, on the ordinary column FareClass, it is in second."),
("A database that changes often may have one such table too, but needs more care.",""),
("Then find columns that depend on anything else. CourseName and Credit","CourseName and Credit"),
("Two rows went in and four come out, and two of them were never true. The information that was lost is which phone belongs to which doctor, although no value was deleted.","Two rows went in and four come out, so we no longer know which phone belongs to which doctor."),
],
'ch8a':[
("Main memory answers in about 0.1 microseconds, a magnetic disk in up to 10,000. If memory needed one second, the disk would need more than a day. So nearly all the waiting happens before the row gets into memory.","Main memory answers in about 0.1 microseconds, a magnetic disk in up to 10,000, so nearly all the waiting is for the disk."),
("In the figure a query needs two flash pages of 2 kilobytes, and still one whole block of 8 kilobytes travels.",""),
("Small blocks suit a booking system, which reads a few rows for each query, because a large block would mostly carry rows nobody asked for. Large blocks suit a yearly report, which reads very many rows and then needs fewer trips.","Small blocks suit a booking system, which reads a few rows for each query. Large blocks suit a yearly report, which reads very many rows and then needs fewer trips."),
("If they must be large, the administrator can choose a larger block.","Otherwise the administrator can choose a larger block."),
("A photograph of 4 megabytes may be in either.",""),
("Because the same key always leads to the same bucket, the database can repeat the calculation later and read only that bucket. So one row is quickly found, inserted or deleted.","The same key always leads to the same bucket, so one row is quickly found, inserted or deleted."),
("When a bucket of a hash table is full, no row can move to another bucket, because the calculation would still lead to the old one. So the database links a new block to the bucket and puts the new row there. Nothing is moved. The bucket becomes a chain of blocks.","When a bucket of a hash table is full, no row can move to another bucket, because the calculation would still lead to the old one. So the database links a new block to the bucket, which becomes a chain of blocks."),
("If the keys spread perfectly, 520 rows fit before any chain begins. In the worst case every key gives the same remainder,","In the worst case every key gives the same remainder,"),
("If a query always reads an airline together with its flights, the join goes back and forth between two tables. A","A"),
("LAX is not in the index, but it comes between them, so it must be in the FRA block, if it exists at all. Only reading the block tells you.","LAX comes between them, so it must be in the FRA block, if it exists at all."),
("A faster disk shortens both scans equally, so the index stays ten times faster. Longer rows make only the table larger, so the index helps even more.","A faster disk shortens both equally, but longer rows make only the table larger, so the index helps even more."),
("It holds one value and one pointer, while a row holds every column. So more entries fit in a block, and the index lies in fewer blocks.","So more entries fit in a block, and the index lies in fewer blocks."),
("But each read brings a block with 400 entries, and the search uses it for one yes or no question: before or after? The entries could divide the rest into 400 parts instead of two. That needs an index on top of the index, and","But the 400 entries in each block could divide the rest into 400 parts instead of two. That needs an index on top of the index, and"),
],
'ch8b':[
("The book writes this as a logarithm, which tells how many times you can divide by a number until one is left. Each division is one level:","The book writes this as a logarithm, which counts how many times you can divide by the fan-out until one is left:"),
("If a full block got its new block below it, only that branch would be longer. Such an index is imbalanced, and nobody could say in advance how long a query takes.","A level added at the bottom would make only one branch longer. Such an index is <b>imbalanced</b>, and nobody could say in advance how long a query takes."),
("But a search needs one place to start, so the database adds a new level with two entries above the two halves.","So the database adds a new top level with two entries above the two halves."),
("In the figure, MIN stands in the top level of the index and again in the bottom level. A","So far MIN stands in the top level of the index and again in the bottom level. A"),
("Our index has levels of 1, 63 and 25,000 blocks. Every search passes through the two upper levels, and together they have only 64 blocks, a quarter of a megabyte, so the database keeps them in main memory.","Our index has levels of 1, 63 and 25,000 blocks. The two upper levels together have only 64 blocks, and every search needs them, so the database keeps them in main memory."),
("To separate the two, ask whether the choice can change the result of a query. UNIQUE can,","The test is whether the choice can change the result of a query. UNIQUE can,"),
("Non_unique is worded as a negative, so read it slowly. 0","In Non_unique, 0"),
],
'ch9a':[
("Machines fail, and thousands of people use the same rows at once. So how does a database keep half-finished work from doing harm, and how does it give each user a result as if nobody else were there?","So how does a database keep half-finished work from doing harm, and how does it give each of thousands of users a result as if nobody else were there?"),
("We expect four things of a transaction, known by their first letters as ACID. Here is what goes wrong when each one is missing.","A transaction must keep four promises, called ACID. Here is what goes wrong when each one is missing."),
("Protecting the rows already read would not help, because the new one was not among them.",""),
("A program reserves a seat, emails the customer and then has to roll back. No database can call the email back. If it commits first and the internet then fails, the customer hears nothing.","A program reserves a seat, emails the customer and then has to roll back. No database can call the email back."),
("To compare two schedules, two orders of the same operations, we check only the conflicts, because all other operations may move freely.","To compare two orders of the same operations, we check only the conflicts, because all other operations may move freely."),
("So conflicting operations are two steps, and conflicting schedules are two complete orders.",""),
("In a serial schedule one transaction runs completely and then the next. All are isolated, but it is slow, because everybody waits.","In a serial schedule one transaction runs completely and then the next, which is safe but slow."),
("Full isolation makes transactions wait, but a report with rough numbers may prefer to be fast. So SQL lets you choose one of four isolation levels.","Full isolation makes transactions wait, so SQL lets you choose one of four isolation levels."),
("T1 writes X, and T2 reads this X before T1 has committed. If T1 rolls back, T2 has worked with a value that must disappear.","T2 reads an X that T1 has written but not committed, and then T1 rolls back."),
("So ask first whether T2 read or overwrote uncommitted data of T1. If not, the schedule is strict. If it did, it is nonrecoverable when T2 committed while T1 was still open, and otherwise cascading.","So if T2 never read or overwrote uncommitted data of T1, the schedule is strict. If it did, it is nonrecoverable when T2 committed while T1 was still open, and otherwise cascading."),
("Nobody knows which operation comes next, so to get a good schedule most databases let transactions wait for locks.",""),
("A deadlock, a cycle of transactions that wait for each other, needs two things:","A deadlock needs two things:"),
("Locks make everybody wait in advance, mostly for nothing if there are many reads and few updates. An","If there are many reads and few updates, waiting for locks is mostly for nothing. An"),
("With an arrow for each wait, a cycle in this drawing means deadlock, and every deadlock has one. One rollback is enough, because its locks are released and the others can continue.","The arrows of waiting form a cycle, as in every deadlock. One rollback is enough, because its locks are released and the others can continue."),
],
'ch9b':[
("To tell the three kinds of failure apart, do not ask what caused the trouble. Ask what was lost.","The three kinds of failure differ in what was lost, not in what caused it."),
("But if the storage system switches to a second copy by itself, as many do, the database notices nothing and there is no failure.","But if the storage system switches to a second copy by itself, there is no failure."),
("To repair the disk after a failure, the database must know who changed what, and who committed. It writes this, in order, into the","The database writes who changed what, and who committed, in order into the"),
("Why backwards? Suppose T1 changed X from 1 to 2 and later from 2 to 5. Backwards, X goes to 2 and then to 1, which is right. Forwards, X would end at 2, a value that T1 itself had written.","It must go backwards. If T1 changed X from 1 to 2 and then to 5, going forwards would leave X at 2, a value that T1 itself had written."),
("After a crash the database cannot read years of log, so it needs a moment when the disk was up to date. Such a moment is a","After a crash the database cannot read years of log, so it begins at the last"),
("If the disk itself is destroyed, the log on its other medium could in principle rebuild everything, but reading years of log takes too long. How long","If the disk itself is destroyed, rebuilding everything from years of log takes too long, so there are backups. How long"),
("The word SESSION decides how long the level counts. A session lasts from the moment a user or program connects to the server until it disconnects, and with SESSION the level counts for all its following transactions.","A session lasts from the moment a user or program connects to the server until it disconnects. With SESSION the level counts for all its following transactions."),
("Many expect the short form to be the general one, but it is not.",""),
("ROLLBACK throws away the whole transaction. A","A"),
("You set a savepoint inside one transaction, to go back to it. A checkpoint concerns the whole database and prepares it for a crash.","A savepoint belongs to one transaction, but a checkpoint concerns the whole database and prepares it for a crash."),
]}
TG=r"(?:</?[bi]>)*"
for c,L in E.items():
    f=f'courses/db321/{c}/content.js';t=open(f,encoding='utf-8',newline='').read();miss=0
    for a,b in L:
        if b=='SKIP':continue
        rx=TG+(TG+r"\s+"+TG).join(re.escape(w).replace("'",r"\\?'") for w in a.split())+TG
        # tolerate tags before punctuation
        rx=re.sub(r"(\w)((?:\\[.,]|[,.:?)])+)(?=\(|$)",lambda m:m[1]+TG+m[2],rx)
        m=list(re.finditer(rx,t))
        if len(m)!=1: miss+=1;print('MISS',c,len(m),a[:90]);continue
        s,e=m[0].span();g=m[0].group(0)
        if b=='' and t[s-1]==' ': s-=1
        elif b=='' and t[e]==' ': e+=1
        t=t[:s]+b+t[e:]
    # paragraphs that became empty
    t=re.sub(r"\n\s*'\s*',(?=\n)","",t)
    open(f,'w',encoding='utf-8',newline='').write(t);print(c,len(L),'miss',miss)
