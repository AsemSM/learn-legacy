# Prompt for the ideas agent (paste everything below the line)

---

I'm about to build an interactive study site for a university **Database Systems** course, and I want your best ideas before anything is built. Think like a great teacher, an exam writer who sets very hard questions, and an interaction designer, all together. I don't want code. I want ideas detailed enough that a builder could act on them.

The test for every idea is: **would it help the student answer a very hard multiple-choice question they have never seen, on exactly this content?**

Everything you need is in this message. You don't have the source book, so the content is summarised below.

## The exam

- Every question is multiple choice. The number of questions is unknown.
- It is expected to be extremely hard, but strictly inside the content below. Nothing from outside it.
- Some questions will be taken from the book's own participation and challenge activities.
- The material is four chapters of an interactive textbook (zyBooks): logical design, normalization, storage and indexes, and transactions. It has 127 participation activities, of which about 59 are animations and the rest are questions, plus 12 challenge activities.
- The activity questions are true/false, three-option choice, matching, ordering, fill in one word, and small calculations. The challenges are pictures with dropdowns: complete this recovery log, tick the blocks this query reads, give Z after each schedule.

My reading of what "very hard" means here: the facts are short, but one changed word or one moved step flips the answer. Examples: "always" against "usually", unique against primary, a read moved above a write, a key that is unique but not minimal.

## The student

- A software engineering undergraduate who studies in intense bursts before exams, on a laptop and a phone. Reads English as a second language.
- May have forgotten earlier chapters, so an old idea needs a few words of reminder inside the sentence where it is used.
- Likes a story that builds. Gets lost when terms pile up, when text is chopped into short unconnected sentences, and when a word is used before it is explained.
- Learns fast from a good figure that can be changed.

## Rules that can't be broken

1. **No fixed structure and no template.** No lesson shape repeated from topic to topic, no "every topic gets a story, a figure and a quiz". Each topic is taught the way that topic needs. If an idea is good for one topic, say so, and don't spread it over the others.
2. **No em dashes** in your reply or in any sample text.
3. **Stay close to the book's names, examples, notation and numbers,** because the exam is built from them.
4. **Only this content.** If an idea needs outside knowledge, say so.
5. Explain a word before using it. Write connected sentences (because, so, but, which means), not bullet fragments.
6. Lessons carry figures and models to handle. Questions belong in Practice and in small checks.
7. Figures open complete, so the idea is visible before anyone touches anything. Few controls, one idea each, and never decoration that looks like an app dashboard.
8. Nothing taught twice. When something is shortened, only repetition goes.
9. Calm, professional design. Works on a phone.

## What I learned from my last site (Computer Networks)

I want this one to be **several times better and clearly different**, not a new version of the old one.

**What worked**
- A figure where changing one bit redrew every encoding at once, so all the cases could be compared.
- Drawing questions whose checker named the exact mistake, instead of only "wrong".
- Taking the case that fools people and putting it next to the normal case.
- One running problem where each fix creates the next problem.
- Wrong options that each come from one real slip.

**What failed**
- One shape everywhere. The same "Remember" line sat on 368 of 463 slides, so it stopped meaning anything.
- Text doing the figure's job. One slide used about 460 words for something a figure shows at once.
- Three versions of a topic (long, short, review) that repeated and disagreed with each other.
- Rules before examples, and lists of terms with no link between them.
- Explanations that said why the right option was right, but not what each wrong option really described.
- Too many controls on a figure, and buttons that covered it on a phone.

## What the builder can make

One self-contained web page in plain JavaScript, working offline, on laptop and phone. It can hold live models, step players, drag and drop, drawing, tables that recompute, small simulations, a built-in AI tutor that sees the current lesson and the student's past mistakes, and practice questions whose answers are computed by code. Suggest any layout or way of moving through the course. Slides are allowed but not assumed.

## The content

Almost every example lives in one airline world: Passenger, Booking, Flight, Airport, Airline, Aircraft, Fare.

### Chapter 6. Turning an entity diagram into tables

**Notation.** R means required, U means unique, P means plural. A bracket joins columns that are unique together. A dot marks a primary key column. Lines between entities use a crow's foot for many, a bar for one, and a circle for optional.

**Entities**
- A primary key must be unique and required. It should also be stable (never changes), simple (short, easy to type) and meaningless (no descriptive information). These last three are desirable, not compulsory.
- Part example: PartName is unique but long and meaningful. PartCode isn't unique alone. (PartCode, PartSize) is unique but size may change. PartNumber wins.
- With no suitable key, the designer adds an artificial key, usually a generated integer. Passenger example: FullName isn't unique, RewardsNumber isn't required, and an ID document can change, so PassengerKey is created.
- A weak entity becomes a table holding a foreign key to the table that identifies it. If there are many weak rows per parent, the key is (foreign key, another column), for example Task (ProjectCode, TaskNumber). If there is at most one, the key is the foreign key alone.
- Several identifying parents: one foreign key for each, plus another column if needed. Booking is (FlightCode, PassengerKey), and gains BookingNumber if the same passenger can book the same flight twice.
- A subtype table has the same primary key as its supertype, and that key is also a foreign key. It implements the IsA relationship.
- Foreign keys of weak and subtype tables usually cascade on primary key update and delete, and restrict on foreign key insert and update.

**Relationships**
- Many-one: the foreign key goes on the many side. It is required if the entity on the one side is required.
- One-one: the foreign key goes in the table with fewer rows, to avoid NULLs. It is unique, and required if the opposite entity is required. Example: AirportAddressID in Airport, since every airport has an address but most addresses aren't airports.
- Many-many: a new weak table whose key is the two foreign keys together. Example: AirlineFlight, which also carries AirlineFlightNumber.
- Naming: a foreign key takes the referenced key's name with an optional prefix, such as ArrivalAirportCode or AssignedAircraftCode. A new table takes both table names.

**Attributes**
- A plural attribute moves to a new table with key (foreign key, attribute), such as FlightMeal (FlightNumber, MealType). If there is a small fixed maximum, it may become several columns (Meal1Type, Meal2Type, Meal3Type), but the new table is usually better.
- An attribute name ends in a type such as Code or Name, and a glossary maps it to a data type such as CHAR(3) or VARCHAR(30).
- Dot becomes PRIMARY KEY, R becomes NOT NULL, U becomes UNIQUE. A constraint on several columns needs its own clause.
- Labs: build a strong table in SQL. Pull the common columns of customer and staff into a person supertype, using ALTER TABLE, dropping the foreign key before its column.

### Chapter 7. Normal forms

**Dependence.** B → A means each B value goes with at most one A value, read "A depends on B". It comes from business rules. Rows seen today can disprove a dependence but can never prove one. A dependence on a column that isn't unique is what causes redundancy.

**The forms**
- First: the table has a primary key. So every non-key column depends on it and there are no duplicate rows.
- Second: every non-key column depends on the whole key. A table with a simple key is there automatically.
- Third, informal: "the key, the whole key, and nothing but the key". Formal: whenever a **non-key** column A depends on B, B is unique.
- Boyce-Codd: the same sentence with the word "non-key" removed. It eliminates all redundancy that comes from functional dependence.
- Fourth and fifth remove multivalued and join dependencies and are only named.
- A candidate key is unique and minimal. A non-key column belongs to no candidate key. Trivial dependencies (a column on a group that contains it) are ignored.

**Examples**
- Booking (PassengerNumber, FlightCode, PassengerName, FareClass, BoardingZoneNumber). PassengerName depends on part of the key, so it leaves for second form. BoardingZoneNumber depends on FareClass, so it leaves for third.
- EmployeeProjectTask (EmployeeID, ProjectName, TaskName), key (EmployeeID, ProjectName). Task names never repeat across projects, so TaskName → ProjectName. The table is in third form but not in Boyce-Codd. It splits into EmployeeTask and TaskProject.
- Employee (EmployeeID, DriversLicenseNumber, DriversLicenseState, Name, PostalCode), where a postal code lies in one state. There are three candidate keys: EmployeeID, (DriversLicenseNumber, DriversLicenseState) and (DriversLicenseNumber, PostalCode). State belongs to one of them, so the table is in third form and still fails Boyce-Codd. This is the hardest activity in the chapter.
- Course (CourseCode, DepartmentCode, CourseName, DepartmentChair), where a person can chair two departments and a course name can repeat across departments.

**Normalizing** has three steps: list the unique columns (minimal ones), find dependencies on non-unique columns, then move A out to a new table with B as its key while B stays behind as a foreign key. Examples: Registration, which gives Course, and Shipment, which gives three tables.

**Denormalizing** merges tables on purpose, for reporting databases that rarely change. It avoids joins and leaves first or second form.

**Lab:** StudentCourse with professors, terms and credits, taken through second, third and Boyce-Codd into four tables.

### Chapter 8. Storage and indexes

**Media.** Main memory is fast, costly and volatile. Flash is slower, cheaper and keeps data. Magnetic disk is slowest and cheapest. Disks work in sectors, flash works in pages, and the database works in blocks of one uniform size. A controller converts between them. Small blocks suit transactions, large blocks suit analytics.

**Row and column storage.** A 4 KB block holds 136 rows of 30 bytes with 16 bytes wasted, but only two rows of 1.5 KB with 1 KB wasted, so large columns are stored elsewhere behind a link. Column storage puts one column in a block, which is good for averages over many rows and poor for reading whole rows. Average income by postal code over a million people: 3,176 blocks in column storage, 8,065 in row storage.

**Table structures**
- Heap: no order, fast inserts and bulk loads. Free space is a linked list, and the most recently deleted space is filled first.
- Sorted: ordered by a sort column, good for ranges, ORDER BY and joins. Inserts change links, and a full block splits in half.
- Hash: a function such as modulo picks the bucket. Great for one row by key, poor for ranges. A full bucket chains a new block, it doesn't split. A dynamic hash function adds buckets.
- Table cluster: rows of two or more tables interleaved by a cluster key. Good only for joins on that key.

**Single-level indexes**
- A sorted list of values with pointers. A table scan suits a high hit ratio, and an index scan suits a low one. Hit ratio is the share of rows selected.
- Binary search reads log2 of the index blocks, rounded up. With 10 million rows of 100 bytes, 10-byte entries and 4 KB blocks: table 250,000 blocks, dense index 25,000, binary search 15, sparse index 625.
- Primary (clustering) index: on the sort column, usually sparse, at most one. Secondary: any other column, always dense, as many as you like. Heap and hash tables have only secondary indexes.
- Dense has one entry per row, sparse has one entry per block. Deleted entries are marked, and an update acts like a delete then an insert.

**Multi-level indexes**
- The bottom level is dense or sparse. Every level above is sparse, and the top is one block.
- Fan-out is entries per block. Levels = log base fan-out of the rows (dense), or of rows divided by rows per block (sparse), rounded up. The 10-million-row dense case has 3 levels.
- Inserts split full blocks upward. Only a split of the top adds a level, and it adds it at the top, so all branches stay equal.
- B+tree: every value and every table pointer is at the bottom. B-tree: a value higher up isn't repeated below and points straight to the table. People say "B-tree" and usually mean B+tree.

**Physical design (MySQL with InnoDB)**
- It changes speed, never results. InnoDB has only B+tree indexes, a primary index made automatically on each primary key, and a secondary index on each foreign key. With a primary key a table is sorted, without one it is a heap. MyISAM and MEMORY are the other engines.
- CREATE INDEX, DROP INDEX, SHOW INDEX (one row per column per index), and EXPLAIN with select_type, type, possible_keys, key, rows and filtered. A NULL key means a table scan. Many rows with a low filtered value suggests adding an index.
- Five-step process: initial design, slow query log, EXPLAIN, create or drop indexes, partition.
- Lab: EXPLAIN before and after dropping an index on film titles, and before and after adding one on rating.

### Chapter 9. Transactions

**ACID**
- A transaction finishes completely or not at all. Commit saves it, rollback reverses it. After commit it can never be rolled back.
- Atomic, consistent, isolated, durable. The recovery system is primary for atomic and durable. The concurrency system is primary for isolated.
- Dirty read: reading uncommitted data. Nonrepeatable read: rereading a value that changed. Phantom read: rows appear or vanish during reading.
- Email and files are outside the database, so an action using them may break ACID.

**Schedules**
- Two operations conflict when they are in different transactions, touch the same data, and at least one writes.
- Equivalent schedules keep all conflicting operations in the same order. Conflicting schedules don't. A serial schedule runs one transaction at a time, and a serializable one is equivalent to a serial one.
- Book example: T1 reads X, sets Z = X / 3. T2 reads Y, sets X = Y + 2. With X = 9 and Y = 4, Z is 3, or 2 if T2 writes first.
- Isolation levels: SERIALIZABLE allows none of the three problems, REPEATABLE READ allows phantoms, READ COMMITTED also allows nonrepeatable reads, READ UNCOMMITTED allows all three.
- Nonrecoverable: B reads A's uncommitted data and commits first. Cascading: A's rollback forces B's rollback. Strict: B can't touch A's data until A has finished.

**Locks**
- Shared to read, exclusive to write. Shared locks coexist, an exclusive lock excludes everything. The scope can be a row, a block or a table.
- Two-phase locking. Basic: grow, then shrink. Strict: keep exclusive locks to the end. Rigorous: keep all locks to the end. All three are serializable, but basic doesn't prevent cascading rollback.
- Deadlock is a cycle of waiting. It is handled by aggressive locking, data ordering, timeout or cycle detection.
- Snapshot isolation works on a private copy and checks only write conflicts at commit. Nobody waits, but the result may not be serializable. Example: T1 sets Y = X, T2 sets X = Y. Snapshot isolation swaps the values, two-phase locking deadlocks, and a serial run makes them equal.

**Recovery**
- Three failures: transaction, system (main memory lost), and storage media.
- Log records: update, compensation (undo), transaction (start, commit, rollback) and checkpoint, which lists the active transactions.
- Transaction failure: read the log backwards, restore old values, write undo records, end with a rollback record.
- System failure: redo forward from the last checkpoint, including transactions that rolled back, then undo backwards whatever is still active.
- Media failure: a cold backup is slow, a hot backup keeps a second database almost in step.

**SQL**
- SET TRANSACTION ISOLATION LEVEL with GLOBAL (new sessions only), SESSION (the rest of this session), or neither (the next transaction only).
- START TRANSACTION, COMMIT, ROLLBACK, autocommit, AND CHAIN, RELEASE. Savepoints: SAVEPOINT, ROLLBACK TO (drops later savepoints), RELEASE SAVEPOINT.
- A checkpoint writes a record, the log and the dirty blocks. A fuzzy checkpoint keeps working meanwhile. MySQL's FLUSH statements don't write a checkpoint record.
- Lab: insert an actor, set a savepoint, delete, roll back to the savepoint, commit.

## My first thoughts (attack these, improve them or replace them)

1. **One airline database that lives through the whole course.** It is drawn, becomes tables, gets cleaned, is written to disk blocks, then many users hit it at once and it crashes.
2. **Models that run the student's own answer.** They choose a key and duplicate rows break it. They split a table and lost information appears. They reorder a schedule and Z changes.
3. **The smallest change that flips the answer.** For any true/false statement, find the one word or one step that would make it false, and compare both.
4. **A block counter for chapter 8.** Run one query as a table scan, index scan, binary search and tree search, and watch which blocks are touched.
5. **A crash button for chapter 9.** Stop a schedule at any moment and see what is in memory, on disk and in the log, then recover.

## What I want from you

1. **The way through the course.** How should a student move through this, if not a row of slides? Give two or three really different designs, say what each costs, and pick one.
2. **The hard ideas.** For each of these, the one best way to teach it, what is on screen at the start, what the student changes, and what they should suddenly see: weak entity keys, where the foreign key goes, candidate key against primary key, third form against Boyce-Codd, dense against sparse, counting levels, tree splits, B-tree against B+tree, conflicting against equivalent schedules, serializable, nonrecoverable against cascading against strict, the three kinds of two-phase locking, deadlock, snapshot isolation, reading and completing a recovery log, redo and undo, isolation scope in SQL, transaction boundaries with autocommit and AND CHAIN. They shouldn't all get the same treatment.
3. **The dry parts.** Storage media, EXPLAIN columns, log record types and design steps can turn into lists. How do you make them stick without flash cards added at the end?
4. **Very hard questions.** Write 12 original multiple-choice questions, three per chapter, at the hardest fair level. For each: four options, the answer, and the exact wrong thought that leads to each wrong option. Then say what makes a question here hard but fair.
5. **Traps.** The pairs and words the exam is most likely to twist, by chapter, with the detail that separates them.
6. **Practice.** How should practice work for a hard exam that is all multiple choice, so the student can't pass by recognising options? How should it react to a lucky guess, a repeated mistake, and a confident wrong answer?
7. **My first thoughts.** Which would you keep, change or drop, and why?
8. **What I'm missing.** The idea I'd regret not hearing.

**How to reply.** Be concrete and use the book's own examples. Mark each idea **must**, **strong** or **nice**, with a rough building cost of small, medium or large. If you're unsure of a fact, say so instead of guessing. Go deep on your best ideas and skip the ordinary ones. Aim for 3,500 to 4,500 words.
