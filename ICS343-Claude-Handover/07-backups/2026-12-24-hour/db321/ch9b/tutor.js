/* ICS 321 Chapter 9B: tutor data */
var WIDGET_NOTE={
"ch9b_start": "Memory and disk after a power failure.",
"ch9b_failures": "What is lost in each of the three kinds of failure.",
"ch9b_memdisk": "Memory and disk step by step: Y is saved before its rollback, X is committed but not saved, then the system fails.",
"ch9b_log": "The log with its record types.",
"ch9b_rollback": "T1 wrote X, then Y; the undo records come as Y, then X, then rollback T1.",
"ch9b_checkpoint": "The checkpoint record lists T1 and T2 as active.",
"ch9b_qlog": "T1 changes A 10 to 20 and B 5 to 6; three records are missing.",
"ch9b_redo": "Redo from the checkpoint; the list of active transactions ends with T1.",
"ch9b_undo": "Redo forward from the checkpoint, then undo backwards; T1 is undone.",
"ch9b_readlog": "Three transactions; only T3 is left on the list.",
"ch9b_qundo": "Checkpoint T1, T2; T3 starts; T2 commits; crash.",
"ch9b_backup": "Cold and hot backup with a movable moment of failure.",
"ch9b_settings": "Levels of five transactions: REPEATABLE READ, SERIALIZABLE, SERIALIZABLE, READ COMMITTED, SERIALIZABLE.",
"ch9b_bounds": "Brackets around each transaction with autocommit ON or OFF.",
"ch9b_chain": "COMMIT AND CHAIN opens the next transaction.",
"ch9b_qsql": "Statement A alone, then START TRANSACTION, B, C, ROLLBACK.",
"ch9b_savepoint": "Employee with four rows; ROLLBACK TO First brings back Sam and Jiho, not Lisa.",
"ch9b_flush": "FLUSH LOGS and FLUSH TABLES in a transaction with three updates.",
"ch9b_lab": "Victor Roberts appears in the first and third SELECT, not in the second.",
"ch9b_qsave": "Item with 2 rows; one insert before and one after savepoint P."
};
var OPDOC={};
var SCOPE="Chapter 9B: transaction, system and storage media failure, the recovery log and its records, rollback, checkpoint, redo and undo phase, availability, cold and hot backup, SET TRANSACTION, autocommit, AND CHAIN, RELEASE, savepoints, dirty blocks, FLUSH";
