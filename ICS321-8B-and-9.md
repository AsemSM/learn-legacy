# 8B: Indexes and physical design

**Multi-level index**
- It is an index on top of an index, until the top fits in **one block**.
- Levels above the bottom are **always sparse**.
- Bottom level: **sparse** if the table is sorted on that column (primary index), **dense** if not (secondary index).
- **Fan-out** = index entries per block. Larger fan-out = fewer levels. Longer entries = smaller fan-out.

**Most blocks read to find one row**

| Search | Reads |
|---|---|
| Table scan | all table blocks |
| Index scan | all index blocks + the table block |
| Binary search | log base 2 of the index blocks + the table block |
| Multi-level | one block per level + the table block |

**Growing**
- A full block splits, and the split moves **up**. A new level is added only **at the top**, so the index stays **balanced**.
- If all index blocks are full:
  - dense + insert: **always** a new level
  - sparse + insert: **not always**, the table block may have room
  - dense + update: **not always**, the old entry frees a place

**B-tree or B+tree**

| B-tree | B+tree |
|---|---|
| table pointers at **any** level | table pointers **only at the bottom** |
| each value once, more compact | values repeat in upper levels |
| can stop early | bottom level can be scanned alone |

Most databases use B+tree. MySQL writes "BTREE" but means B+tree.

**Logical or physical design**
- Can it change query **results**? Logical: UNIQUE, primary key, foreign key.
- Does it change only **speed**? Physical: indexes, table structure, storage engine.

**InnoDB (the MySQL default)**
- Primary key: sorted table + primary index, automatic. No primary key: heap.
- Foreign key: secondary index, automatic.
- Only B+tree indexes. The MEMORY engine also has hash indexes.
- CREATE INDEX is **not** in the SQL standard.

**SHOW INDEX:** one row per **column** of each index
- Seq_in_index = the column's position in the index
- Cardinality = number of **different values**
- Non_unique **0 = unique**

**EXPLAIN:** one row per table
- possible_keys = could be used. **key = really used**. key NULL = table scan.
- rows = estimated rows read. filtered = **% of them that pass** WHERE.
- type, best to worst: const, eq_ref, range, ALL (full scan)
- select_type: SIMPLE = no nested query, PRIMARY = outer query, SUBQUERY = inner query

**Tuning**
- Order: automatic indexes, slow query log, EXPLAIN, create or drop indexes, partition very large tables.
- **High rows + low filtered + key NULL = create an index.**
- An extra index slows **inserts**, never SELECT.
- An index missing from the slow queries should **not** always be dropped. It may be what keeps other queries fast.

# 9A: Transactions and locks

**Transaction:** done or rejected as a whole. Commit saves, rollback restores. **After a commit, no rollback.**

**ACID**

| Property | Meaning | Broken when | Mainly kept by |
|---|---|---|---|
| Atomic | all or nothing | half is done | recovery |
| Consistent | rules hold at commit | a rule is broken | both |
| Isolated | as if alone | others disturb it | concurrency |
| Durable | never lost after commit | committed data is lost | recovery |

An action that touches things outside the database, such as an email, may break ACID.

**Wrong reads**
- **Dirty:** reads **uncommitted** data
- **Nonrepeatable:** same data read twice, the **value changed**
- **Phantom:** a **row** enters or leaves the set

| Level | Dirty | Nonrepeatable | Phantom |
|---|---|---|---|
| SERIALIZABLE | no | no | no |
| REPEATABLE READ | no | no | **yes** |
| READ COMMITTED | no | **yes** | **yes** |
| READ UNCOMMITTED | **yes** | **yes** | **yes** |

**Schedules**
- **Conflict** = different transactions + same data + **at least one write**
- **Equivalent** = all conflicts in the same order
- **Serial** = one after the other. **Serializable** = mixed, but equivalent to a serial one.

**T2 read T1's uncommitted data, and T1 rolls back**
- **Cascading:** T2 still running, so it rolls back too
- **Nonrecoverable:** T2 already committed, so the wrong result stays
- **Strict:** T2 could not touch the data at all

Serializable is about the **result**, strict is about **rollback**. One can hold without the other.

**Locks**
- Shared + shared: allowed. Exclusive + anything: **wait**.
- Larger lock scope = fewer locks, more waiting.
- Two-phase locking: **expand** (only take), then **contract** (only release). All three kinds give serializable schedules.

| Kind | Keeps until the end | Cascading rollback |
|---|---|---|
| Basic | nothing required | possible |
| Strict | **exclusive** locks | no |
| Rigorous | **all** locks, longest waits | no |

**Deadlock** = a cycle of waiting. **One** rollback breaks it. Possible even at SERIALIZABLE.
- Prevent: **aggressive locking** (all locks at the start), **data ordering** (same order for everybody)
- Repair: **timeout** (may hit a slow one), **cycle detection** (delays the fewest)

**Snapshot isolation:** private copy, no locks, no waiting (optimistic).
- Steps: take the snapshot, work on it, check for conflicts, then commit or restart.
- It checks only whether both **wrote the same data**, so the result **may not be serializable**.

# 9B: Recovery and SQL

**Failures: what was lost?**
- **Transaction:** nothing, one rolls back (deadlock, program error, full disk)
- **System:** main memory (database or operating system crash)
- **Storage media:** the database is damaged **or unreachable**, even if only the network broke

**Log records**

| Record | Holds |
|---|---|
| Update | original **and** new value (inserts and deletes too) |
| Compensation (undo) | **only the original** value |
| Transaction | start, commit or rollback |
| Checkpoint | list of **active** transactions |

A rollback reads the log **backwards** and writes the rollback record **last**.

**After a system failure**
1. **Redo:** forward from the **last checkpoint**. Repeats all updates and compensations. Start adds to the active list, **commit or rollback removes**.
2. **Undo:** backwards from the end. Reverses those still on the list. **Goes past the checkpoint** to the last one's start record.

**Backups**
- **Cold:** copy made from time to time, then process the log from the latest checkpoint. Minutes or hours.
- **Hot:** second running database that receives **log records**. Seconds.
- **Availability** = % of time the system responds

**SQL**
- SET **SESSION**: this connection. **GLOBAL**: only sessions that begin later. **No word**: next transaction only.
- Autocommit **ON**: each single statement commits at once. **OFF**: always inside a transaction until COMMIT or ROLLBACK.
- **AND CHAIN**: starts the next transaction, same level. **RELEASE**: ends the session.
- CREATE and DROP **commit immediately**, with everything open before them.

**Savepoints**
- ROLLBACK TO: undoes what came after, removes later savepoints, and the transaction **continues**
- RELEASE SAVEPOINT: removes one mark, changes **no data**
- ROLLBACK: undoes everything

**Checkpoint:** saves the log and the **dirty blocks** (changed in memory, not yet on disk).
- **Fuzzy checkpoint:** the database keeps working
- FLUSH LOGS saves the log, FLUSH TABLES the dirty blocks. **Neither writes a checkpoint record.**

**If you have 2 minutes left**, reread these: isolation levels, strict/cascading/nonrecoverable, strict/rigorous locking, redo/undo, and the EXPLAIN columns.
