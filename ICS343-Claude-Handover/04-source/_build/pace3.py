import re
s=open('_build/pace.py',encoding='utf-8').read();i=s.index('TG=r"')
E={
'ch6':[
("Rows have no fixed order, so there is no “third passenger”. To talk about one row we need","Rows have no fixed order, so to talk about one row we need"),
("When the change is made in Project, the usual action is cascade, which carries the change along, because a task without its project is not a task.","SKIP"),
("Delete building N and cascade deletes its rooms, and then their beds. Deleting a bed does nothing to the room, since a parent does not need its children.","Delete building N and cascade deletes its rooms, and then their beds. Deleting a bed does nothing to the room."),
("But a task and its project are two different things, while these two rows are one and the same person.","But a task and its project are two things, while these two rows are one person."),
("Before each press, say what will happen in the tables.",""),
("First create person with a new key person_id and the common columns. Then remove those columns from customer and staff. One of them, address_id, is a foreign key to the address table, and the database will not remove a column that a constraint still uses. So the constraint","First create person with a new key person_id and the common columns. Then remove those columns from customer and staff. One of them, address_id, is a foreign key to the address table, so the constraint"),
],
'ch7':[
("Nothing is lost, because a join on CourseNumber still finds the course name of any registration.",""),
("The sentence","SKIP"),
("Redundancy makes updates slower and harder to write, because every copy must be changed. If one is missed, the table holds two answers and nobody knows which to believe.","Redundancy makes updates slower and harder to write, because every copy must be changed, and a missed one leaves two answers."),
("There a forgotten copy is a small danger, while joining tables costs time in every report. So","There joining tables costs time in every report, so"),
],
'ch8a':[
("Waiting for the first byte is the slow part of reading a disk, so the database never takes only one row of 100 bytes. It always moves","Waiting for the first byte is the slow part, so the database never takes only one row. It always moves"),
("In the figure we look for DUB in blocks 0 to 8. Block 4 begins with ORD, and DUB comes before it, so blocks 4 to 8 are out. The middle of the rest is block 1, which begins with BWI. DUB comes later, so the search moves to block 2 and finds it. One table block follows.","The figure looks for DUB in blocks 0 to 8. Block 4 begins with ORD, which comes after DUB, so blocks 4 to 8 are out. Two more reads find it, and one table block follows."),
("Even when an index exists, the database decides for each query whether to use it.",""),
("Insert the new flight in the figure: two links change and no row moves.",""),
],
'ch8b':[
("MySQL lets you choose one. InnoDB is the default,","In MySQL, InnoDB is the default,"),
("After CREATE INDEX CityNameIndex ON City (CityName), key shows the new index and rows is 1.","Afterwards key shows the new index and rows is 1."),
],
'ch9a':[
("In the figure Z is 3 in the two schedules where T1 reads X before T2 writes it, and 2 in the third, where the write comes first.",""),
("The customer knows less than the database for a while, but in the end both agree. This is","The customer then knows less for a while, but in the end both agree. This is"),
("It is dirty even without a rollback, because T1 could change the seat a second time before it commits, and T2 would have the temporary value.","It is dirty even without a rollback, because T1 could still change the seat again."),
],
'ch9b':[
("Its","SKIP"),
("A dirty block is not damaged, it was only changed in memory and is not on the disk yet.","A dirty block was changed in memory and is not on the disk yet."),
]}
exec(s[i:])
