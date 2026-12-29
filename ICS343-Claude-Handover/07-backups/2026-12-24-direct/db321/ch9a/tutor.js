/* ICS 321 Chapter 9A: tutor data */
var WIDGET_NOTE={
"ch9a_start": "The transfer of 100 dollars from B to C stops after the first step.",
"ch9a_transaction": "B 1,000 and C 2,900; commit gives 900 and 3,000, a failure restores the first values.",
"ch9a_acid": "Four short stories, each breaking one property.",
"ch9a_systems": "Which subsystem is responsible for each property and which one supports it.",
"ch9a_dirty": "T1 upgrades the seat, T2 reads it, T1 rolls back.",
"ch9a_nonrepeatable": "T2 reads the seat class before and after the upgrade.",
"ch9a_phantom": "T1 counts seats while T2 adds a first class seat.",
"ch9a_outside": "A confirmation email cannot be rolled back.",
"ch9a_conflict": "X 9, Y 4, Z 0. Read X before write X gives Z 3, the other order gives Z 2.",
"ch9a_equivalent": "Three schedules: Z is 3, 3 and 2.",
"ch9a_serializable": "A mixed schedule pulled apart into a serial one, and one that cannot be.",
"ch9a_qschedule": "T1 read B, T2 read A, T1 write A, T2 write C.",
"ch9a_levels": "The four isolation levels and the wrong reads each allows.",
"ch9a_recoverable": "Strict, cascading and nonrecoverable schedules.",
"ch9a_twoq": "One schedule serializable but not strict, one strict but not serializable.",
"ch9a_locks": "Shared and exclusive locks on the same row.",
"ch9a_scope": "T1 locks a row, a block or the table; T2 asks for another row.",
"ch9a_phases": "Expand and contract phase, and which locks basic, strict and rigorous locking keep until the end.",
"ch9a_strict": "Which locks basic, strict and rigorous locking keep until the end.",
"ch9a_deadlock": "T1 waits for T2, T2 for T3, T3 for T1.",
"ch9a_cures": "Aggressive locking, data ordering, timeout and cycle detection.",
"ch9a_snapshot": "The same schedule with locks and with snapshots.",
"ch9a_swap": "X 1 and Y 2 change places under snapshot isolation; two-phase locking gives a deadlock."
};
var OPDOC={};
var SCOPE="Chapter 9A: transactions, commit and rollback, ACID, dirty, nonrepeatable and phantom reads, actions with external resources, conflicts, equivalent, serial and serializable schedules, isolation levels, strict, cascading and nonrecoverable schedules, shared and exclusive locks, lock scope, two-phase locking, deadlock, snapshot isolation";
