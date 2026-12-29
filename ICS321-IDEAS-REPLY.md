# Database Systems | A study site for difficult multiple-choice exams

**Build this first · must · medium.** Show Employee with a dot marking EmployeeID as the chosen identifier. Let the student mark the columns of another valid identifier that includes DriversLicenseState instead. The choice of primary key changes. The answer to the normal-form question stays the same.

Students should leave knowing **which fact decided the answer and which tempting fact made no difference**.

**Must**, **strong** and **nice** indicate priority. Small builds use simple switches, medium builds recompute examples, and large builds track interacting states.

## 1. How to move through the course

**A. Follow the work of the airline · must · medium.** Choose this route. Open with four questions. What counts as another booking? Why did changing a passenger's name leave the old name behind? Why did finding one booking read so much data? If two people change it, what survives a crash?

Each opens a continuous section sized to its problem. Follow a diagram into tables, a single edit across repeated rows, a query through blocks and two transactions along a shared timeline. Each has named stops, so a student with ten minutes can jump straight to “Why did the tree get taller?” Resume restores the exact example and step.

Start each new case from a clean example so yesterday's key choice cannot corrupt today's recovery exercise. Keep Part, Employee and the actor lab in their original settings. Flag the switch from PassengerKey in Chapter 6 to PassengerNumber in Chapter 7.

**B. Start at the exam desk · strong · large.** Open with a mixed set of unfamiliar cases. A wrong answer opens the precise moment in the lesson that explains it, then returns to an unanswered variation. This suits the last evening, but a rusty student may spend half an hour collecting errors. Add it when enough independent items exist to distinguish guessing from understanding.

**C. Browse a collection of worked exhibits · nice · small.** Let students jump by what they recognize, such as a crow's foot, a block picture or a partly completed log. This helps when a name escapes you but gives little guidance about learning order. Borrow the thumbnails for A.

**Reading on a phone · must · small.** Open every figure at a complete, informative result. Keep its controls underneath. For a wide comparison, align the two cases vertically on the same column or event and move both with one tap. Never require dragging. Reuse the lesson's wording for tap-to-reveal definitions.

## 2. Eighteen decisions worth teaching differently

### Chapter 6 | What does one row mean?

**1. Weak entity keys · must · medium.** A weak entity needs a parent to identify each row. Open on Project P7 with Tasks 1 and 2, and Project P8 with Task 1. Cover ProjectCode and two Task 1s collide. Cover TaskNumber and the two P7 rows collide. The dot belongs on both columns because each prevents a different collision.

Change the rule to “at most one task per project.” Move the now-illegal second P7 task into the margin. ProjectCode alone works. Then show Booking with FlightCode and PassengerKey already marked. Allow repeat bookings for the same pair. Both parents are still known, yet two rows look identical until BookingNumber distinguishes them. Let its numbering restart for each pair.

**2. Where the foreign key goes · must · medium.** A foreign key stores the identifier of a related row. Begin with flights F1 and F2 both arriving at DMM. Their ArrivalAirportCode cells point to one Airport row. Reverse the placement and the Airport cell would need both flight codes. This makes the crow's foot, which means many, readable from the rows.

For one-to-one, replace the flights with one Airport and stretch out ten Address rows, only one used by an airport. Either direction now fits a single value. Reversing it creates nine empty cells. Put AirportAddressID in Airport, mark U because two airports cannot share it, and R because every airport needs one. Make addresses optional for airports and only R disappears. For many-to-many, show both failed placements together, then unfold the pairs into AirlineFlight. AirlineFlightNumber travels with the pair.

**3. Candidate versus primary · must · small.** A candidate key uniquely identifies rows and stops working if any column is removed. Choose one required candidate as primary. In Part, put the bracket around (PartCode, PartSize), then extend it to include PartNumber. The wider group still identifies a row, but PartNumber alone does that. Let students peel away columns in different orders to discover two minimal groups. Both are minimal despite their different lengths.

Give PartName a separate verdict. Assuming it is required, its length and meaning count against choosing it, even though it is unique. In Passenger, an absent RewardsNumber fails a requirement. A changing ID document fails a preference. That distinction explains the generated PassengerKey.

### Chapter 7 | What made the repeated value inevitable?

**4. Third form versus Boyce-Codd · must · medium.** Show two Booking rows with the same passenger and different flights. Change PassengerName in just one. Extract PassengerNumber and PassengerName together because the number alone fixes the name. Now change a boarding zone for only one of two bookings in the same fare class. Moving the name left this second problem intact. Extract FareClass and BoardingZoneNumber, keeping FareClass in Booking to find the zone again.

When each B value allows at most one A value, A depends on B. Write B → A. On Employee, show two people sharing a postal code and state. The business rule says each postal code lies in one state. Trace PostalCode → DriversLicenseState. The left side repeats, so Boyce-Codd fails. Third form asks an additional question about the right side. Does that column belong to **any** candidate key? State does, so this arrow is allowed. Employee passes third form but fails Boyce-Codd.

Switch the highlighting from “chosen key” to “all candidate keys.” Only the student's view changes. Return to FareClass → BoardingZoneNumber before the split. FareClass repeats and the zone belongs to no candidate key, so both tests reject it. Verify the full Employee key list against the activity before drawing every bracket. The summary confirms State's membership but omits the full list.

### Chapter 8 | What is actually being counted?

**5. Dense versus sparse · must · medium.** Draw three sorted table blocks holding [10, 12, 14], [20, 23, 26] and [30, 34, 38]. A dense index has nine entries, one per row. Next to it, a sparse index has three, one per block, using the first value here. Search for 23. The sparse route lands on 20 and opens the second block. Search for 24. It opens the very same block and discovers the value is absent. Missing from the index alone settled nothing.

Now scramble the table rows. The three starting values can no longer tell you where 23 belongs. Keep the dense pointers attached to their rows. A secondary index, built on a different column from the sort column, must be dense.

**6. Counting levels · must · small.** Fan-out means how many entries fit in one index block. Print the book's dense calculation as a stack. Ten million entries at 400 per block need 25,000 bottom blocks. One entry for each of those needs 63 blocks above them. Those 63 entries fit in one top block. Count the three layers. Keep the table outside the count.

Tap “Use one entry per table block.” With 250,000 table blocks the new stack is 625, then 2, then 1. The index shrank dramatically and **still has three levels**. Only now show the rounded-up logarithm as a shortcut. Label the 15-read binary search “single-level index.”

**7. Tree splits · must · medium.** Open on two finished insertions with the same overflowing bottom block. On the left the parent has room for the extra pointer. On the right the parent is the full top block. Rewind both one step, then advance together. Both bottom blocks split. Only the right tree needs a new top. Draw a horizontal line through all bottom blocks so the student sees why no branch grows downward alone.

**8. B-tree versus B+tree · strong · small.** Search for a value displayed in both top blocks, say 40. In the B-tree the table pointer is right there and 40 is absent below. In the B+tree the upper 40 guides the search and the lower 40 holds the table pointer. Switch to a bottom-only value to see why a single search can hide the difference. Ask about pointer placement whenever the casual name “B-tree” would be ambiguous.

### Chapter 9 | What was known at that instant?

**9. Conflicts and equivalent schedules · must · medium.** A schedule lists operations in order. A conflict needs different transactions, the same data and at least one write. Start with X = 9 and Y = 4. T1 reads X and later writes Z = X / 3. T2 reads Y and writes X = Y + 2. Draw just one connector, between T1's read of X and T2's write of X.

Move T2's read of Y earlier. The schedules look different but keep the conflict in the same order, so they are equivalent. Move T2's write of X above T1's read. The connector reverses and Z changes from 3 to 2. Pin the value beside the read, so a later change to X cannot silently change what T1 already saw.

**10. Serializable · must · medium.** A serial run finishes one transaction before starting another. For two transactions, print both possible serial orders in the margin. As the reader follows an interleaved schedule, cross out any order contradicted by a conflict. If one survives, the schedule is serializable. A conflict alone eliminates only one possibility.

Use T1 reading X, T2 reading Y, T1 writing Y, then T2 writing X. The X conflict requires T1 first. The Y conflict requires T2 first. Both orders disappear. Set X and Y equal so even the impossible ordering gives familiar final values. This is where students stop using the last row as proof.

**11. Nonrecoverable, cascading and strict · must · medium.** Start with A writing X and B reading it before A finishes. Show three endings as a branching story. If B commits and A then rolls back, B has already committed and cannot be undone. If A rolls back while B is still active, B must roll back too. If A commits first and B then commits, neither disaster occurs, yet B still read unfinished work.

Move B's first access past A's finish to make the example strict. Replace B's early read with a write to show why “no dirty reads” alone is too weak.

**12. Three kinds of two-phase locking · must · medium.** A shared lock allows other readers. An exclusive lock keeps everyone else out. Align three copies of one transaction. It takes a shared lock on X and an exclusive lock on Y, completes its work, releases X, releases Y, then commits. Basic two-phase locking permits this because no new lock follows a release. Strict rejects the early release of Y. Rigorous rejects even the early release of X.

Move only Y's release to commit. Strict now accepts the strip. Move X's release there too and all three accept it. Finally insert a new lock request after an early release. Even basic fails. Label each rejection at its first offending event.

**13. Deadlock · strong · medium.** Draw T1 holding X and asking for Y, while T2 holds Y. T1 waits. Advance to T2 asking for X. Only now does the waiting form a circle. Replay with both requesting X first. One waits again, but the holder can finish. Put data ordering beside the prevented circle, cycle detection beside the completed circle, and timeout beside the elapsed wait. Waiting alone never proves a cycle.

**14. Snapshot isolation · must · medium.** Start X = 9, Y = 4. T1 copies X into Y and T2 copies Y into X. Display the two serial outcomes, (9, 9) and (4, 4), above two private copies of the original values. Reveal each transaction's written column. They differ, so the snapshot write check lets both commit. The result (4, 9) matches neither serial run.

Replay those same two reads under two-phase locking, keeping both shared locks. Each writer needs the value locked by the other reader. The wait circles back. Be precise that this interleaving deadlocks. A transaction finishing before the other starts would change the story.

**15. Reading and completing a log · must · medium.** Open a completed log with A starting, X changing from 9 to 6 and then 6 to 2, followed by two records restoring 6 and then 9, and finally A's rollback. These restoration entries are compensation records. Selecting either lights up the update it reverses. Fold the second restoration into a blank only in Practice. The student's evidence is the first update's old value, several lines away.

**16. Redo and undo · must · large.** Start from a checkpoint with X = 9 and Y = 4 on disk and no active transactions. Let A change X to 6, restore it to 9 and finish rolling back. B changes Y to 8 and commits. C changes X to 2 before the crash. Assume the log survives and these data blocks have yet to be written back.

Replay forward, including A's change and its compensation. At the turn, X = 2 and Y = 8. Now go backward to undo C, the only unfinished transaction. X returns to 9. Pause at the turn because skipping A entirely gives the same final numbers. Only the intermediate trace exposes the wrong method.

**17. SQL isolation scope · must · small.** Draw two existing sessions and one that opens later. Each session is a connection containing successive transactions. Begin at READ COMMITTED. Apply GLOBAL SERIALIZABLE, then SESSION REPEATABLE READ in the first connection, then READ UNCOMMITTED there without a scope word. Color only the affected spans and print their names. Its next two transactions get READ UNCOMMITTED then REPEATABLE READ. The other existing connection stays at READ COMMITTED. The new one inherits SERIALIZABLE. Move its opening earlier and only its answer changes.

**18. Autocommit and AND CHAIN · must · medium.** Draw a bracket around every transaction in the actor lab. With autocommit on, an ordinary standalone insert commits immediately. Move START TRANSACTION above it and the bracket extends across the insert, a savepoint and the delete. Rolling back to that saved position restores the actor while leaving the insert pending. COMMIT AND CHAIN makes the insert permanent and immediately opens the next bracket. Delete again and roll back. The actor survives. Keep “visible here” and “already committed” on separate lines because they can look identical in the table.

## 3. Give the dry material a job

**Storage media · strong · small.** Follow one 4 KB database block through the controller, which translates it into disk sectors or flash pages. Cut power. Main memory loses its copy, while flash and disk keep theirs. Restore power and rank the three by speed and cost. Memory leads both, flash falls between, and disk is slowest and cheapest. For packing, label the block 4,096 bytes so 136 rows of 30 leave 16 bytes. The index example uses capacities consistent with 4,000 bytes. Print capacities on every calculation.

**EXPLAIN and physical design · must · medium.** Reconstruct the film lab as one investigation. Begin with the initial design. The slow query log identifies a query worth inspecting. EXPLAIN shows what kind of SELECT ran (select_type), how the table is accessed (type), which indexes could help (possible_keys), which was chosen (key), estimated rows examined (rows) and percentage passing the condition (filtered). Reveal each field when it settles a decision. Many examined and few passing suggests trying an index. Compare title before and after dropping its index, then rating before and after adding one. Keep results fixed. Show partitioning as the fifth step. Use illustrative plans until the actual lab outputs are available.

**Log vocabulary · strong · small.** Select a checkpoint and trace why each active transaction appears there. Starts and endings explain membership, updates explain changed values, and compensation explains restored values. A checkpoint lists unfinished work, including transactions whose most recent action was many lines earlier.

## 4. Twelve original exam questions

**First practice set · must · medium.** Use the supplied course conventions. Each question has one best answer. Keep the explanations hidden until submission.

### Chapter 6

**1.** BookingNumber restarts for each flight and passenger pair. Repeat bookings are allowed. Which proposal permits every legal booking and prevents duplicate identifiers?

- A. Make the two parent keys unique together.
- B. Make (FlightCode, BookingNumber) the primary key.
- C. Make all three columns the composite primary key.
- D. Use C and also make BookingNumber unique.

**2.** Every Airport needs one Address. An Address serves at most one Airport. Most addresses serve none. Which placement follows the book's preference and enforces the stated Airport requirement?

- A. Put a required, unique AirportAddressID in Airport.
- B. Put an optional, unique AirportAddressID in Airport.
- C. Put a required, unique AirportCode in Address.
- D. Put an optional, unique AirportCode in Address.

**3.** PartNumber and PartName are each required and unique. PartCode and PartSize are required and unique only together. Size can change. Which declaration preserves all three uniqueness rules using the preferred primary key?

- A. Choose PartNumber, mark PartName unique and mark PartCode and PartSize separately unique.
- B. Choose PartNumber and declare one unique group containing all three remaining columns.
- C. Choose PartName, mark PartNumber unique and bracket PartCode with PartSize.
- D. Choose PartNumber, mark PartName unique and bracket PartCode with PartSize.

### Chapter 7

**4.** Course currently contains (D1, Lee, Databases) and (D2, Lee, Databases), ordered by department, chair and course name. Which conclusion follows from these rows alone?

- A. Department determines chair.
- B. Department fails to determine course name.
- C. Chair determines course name.
- D. Neither chair nor course name alone determines department.

**5.** Employee satisfies third form. PostalCode repeats and determines DriversLicenseState, which belongs to another candidate key. The designer chooses that other key as primary without changing any business rules. Which verdict on third form and Boyce-Codd follows?

- A. Both fail because PostalCode repeats.
- B. Third form still passes and Boyce-Codd still fails.
- C. Both pass because State is now in the primary key.
- D. Third form passes, but deciding Boyce-Codd requires checking whether State repeats.

**6.** Booking has key (PassengerNumber, FlightCode). PassengerNumber determines PassengerName. FareClass determines BoardingZoneNumber. Neither determining column is unique. All three descriptive columns are non-key, and FareClass needs the whole key. Only the zone dependency is moved to a separate table. What is the highest form of the remaining Booking?

- A. First.
- B. Second.
- C. Third.
- D. Boyce-Codd.

### Chapter 8

**7.** A sorted table grows from 6,400,000 to 6,400,001 rows. Each table block holds 40 rows and each index block holds 400 entries. Assume fully packed levels except the last block of each. Which index gains a level?

- A. Only dense.
- B. Both.
- C. Only sparse.
- D. Neither.

**8.** In a B+tree with two levels, the top has room for exactly one more entry. Two successive inserts each split a different bottom block and each sends one additional entry upward. How many levels follow each insert, and where are table pointers afterward?

- A. Three then three, all at the bottom.
- B. Two then three, all at the bottom.
- C. Two then three, some only above the bottom.
- D. Two then two, all at the bottom.

**9.** A table is sorted by FlightCode. Index I on FlightCode has one entry per row. Index J on FareClass also has one per row. EXPLAIN lists J under possible_keys and NULL under key. Which reading fits the course model?

- A. I is primary and J is secondary. The query scans the table.
- B. I is primary and J is secondary. The query uses J.
- C. I is secondary because it is dense. The query scans the table.
- D. Both are primary because both contain every row. The query scans the table.

### Chapter 9

**10.** X and Y start at 9. T1 reads X, writes that value to Y, then T2 reads Y and writes it to X. Move only T2’s read to the very beginning. Which serial orders preserve every conflict in the revised schedule?

- A. Only T1 followed by T2.
- B. Neither order.
- C. Only T2 followed by T1.
- D. Both orders.

**11.** A checkpoint has X = 9 and no active transactions. A writes 6, compensates back to 9 and finishes rolling back. B writes 4 and commits. C writes 7 then 2 and is active at failure. Which sequence gives every value written during redo, followed by every value restored during undo?

- A. Redo 4, 7, 2. Undo 7, 4.
- B. Redo 6, 9, 4. Undo 7, 4.
- C. Redo 6, 9, 4, 7, 2. Undo 4.
- D. Redo 6, 9, 4, 7, 2. Undo 7, 4.

**12.** With autocommit on, insert actor A as a standalone statement. Start a transaction, insert B, set savepoint S, delete A, roll back to S, then COMMIT AND CHAIN. Delete B and issue a full rollback. Which actors remain?

- A. Only A.
- B. Only B.
- C. Both.
- D. Neither.

### Answer key and the thought behind each miss

**1 C.** The number distinguishes repeats within the pair. A forbids repeats. B assumes numbering spans passengers on a flight. D assumes global numbering.

**2 A.** Each Airport must point to a distinct Address. B permits an addressless airport. C requires every address to serve an airport. D prevents sharing but cannot force every airport to appear in Address.

**3 D.** The pair needs its own constraint. A forbids repeated individual values. B allows a repeated pair when names differ. C preserves uniqueness but favors a long, meaningful name over PartNumber.

**4 D.** Both repeated values lead to different departments. A takes one sighting per department as proof. B reads the course-name counterexample backward. C takes agreement as proof.

**5 B.** State already belonged to a candidate key. A ignores third form's exception. C extends that exception to Boyce-Codd. D tests uniqueness on the wrong side of the arrow.

**6 A.** PassengerName still depends on part of the key. B assumes any single extraction earns second form. C assumes removing the fare-class problem also fixed the partial dependence. D judges the new zone table instead of Booking.

**7 C.** Sparse entries increase from 160,000 to 160,001, needing 401 bottom blocks and then 2 and 1 above. Dense stays at three levels. A swaps which index starts with one entry per table block. B equates a new bottom block with a new level. D misses the partially filled table block.

**8 B.** The first extra entry fits and the second splits the top. A confuses full with overflowing. C substitutes B-tree pointer placement. D assumes a full top can absorb another pointer.

**9 A.** Sorting determines primary status and NULL indicates a table scan here. B mistakes possible for chosen. C makes “usually sparse” compulsory. D treats coverage as evidence of sort order.

**10 B.** X still requires T1 first, but Y now requires T2 first. A keeps the original order. C checks only the moved read. D treats identical final values as equivalence.

**11 D.** Replay all changes, then reverse C's two writes. A skips the rolled-back transaction. B skips unfinished work during redo. C jumps to the correct final value while omitting an undo.

**12 C.** Returning to S restores A, then the commit saves B. A lets the final rollback reach the previous insert. B treats rolling back to S as preserving the deletion of A. D treats both deletes as independently autocommitted despite the open transactions.

## 5. Words the exam can turn against you

**Keep these beside the relevant figures · must · small.**

| Chapter | The distinction that decides the answer |
| --- | --- |
| 6 | U applies to one column unless a bracket groups columns. P means plural. A small fixed maximum permits separate meal columns, but FlightMeal is usually preferable. A subtype inherits its parent's key as both primary and foreign. |
| 7 | “Whole” rules out a partial dependence. A non-key column belongs to no candidate key. Ignore an arrow when the right column already appears on the left. Deliberately merging tables for reporting trades repeated data for fewer joins. |
| 8 | A sorted block splits, a full hash bucket chains another block, and a heap reuses the latest deletion first. A high hit ratio means many rows qualify, which favors a table scan. |
| 9 | “Allowed” differs from “will occur.” READ COMMITTED can give a changed value on rereading. REPEATABLE READ still permits rows to appear or disappear. A savepoint marks a position inside one transaction. A checkpoint supports recovery. |

## 6. Practice that detects recognition

**Prediction before options · must · medium.** In learning practice, let students mark the decisive pair of operations or enter a block count before revealing choices. Keep exam mode entirely multiple choice. Hard but fair means all necessary rules are given or taught, one answer survives, and each distractor follows from one identifiable slip.

**Respond to the evidence · must · medium.** Ask “sure or unsure?” at submission. For an unsure correct answer, return later with changed numbers and reordered options. For a repeated error, open the exact first step where the student's prediction diverged. For a confident miss, show a case where their choice would work, then restore the one fact that defeats it. If several mistakes could produce the same choice, ask a short follow-up before assigning a cause.

## 7. Verdict on the five proposals

**Keep** the airline and runnable answers (**must · large** together). Limit the checker to supplied rules. **Change** the block counter (**must · medium**) to count index and table reads separately. Binary search and tree traversal find entries inside an index. **Narrow** the crash button (**strong · large**) to authored stopping points with explicit disk and log states. **Drop** the requirement that every change flip an answer.

## 8. The missing idea

**Pair every important reversal with a change that leaves the answer alone · must · small.** Move an unrelated read, choose another primary key, or shrink an index without changing its height. Mix these into Practice without announcing which kind is coming. Otherwise the site teaches students to guess, “Something moved, so I should change my answer.”
