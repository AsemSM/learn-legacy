/* ICS 321 Chapter 8A: tutor data */
var WIDGET_NOTE={
"ch8a_start": "How long one read takes on each storage medium, stretched so that main memory needs one second.",
"ch8a_media": "Storage media compared by speed, cost, capacity and whether data survives a power loss.",
"ch8a_units": "Pages, sectors and blocks: how many are read for a small request.",
"ch8a_layout": "The same Flight rows stored by row and by column, and the blocks each query reads.",
"ch8a_row": "Rows of 30 bytes, of 1.5 KB, and of 36 bytes with a link, in a block of 4,096 bytes: 136, 2 and 113 rows.",
"ch8a_count": "Counts rows for each block and blocks for a table.",
"ch8a_heap": "A heap table with its list of free spaces: insert, delete and reuse.",
"ch8a_sorted": "A sorted table whose rows are linked in order.",
"ch8a_split": "A full block splits and half of its rows move to a new block.",
"ch8a_hash": "The hash key modulo the number of buckets gives the bucket.",
"ch8a_deep": "A long bucket, and a dynamic hash that adds buckets.",
"ch8a_cluster": "Rows of two tables with the same cluster key stored together.",
"ch8a_choose": "Which table structure fits which kind of work.",
"ch8a_index": "A single-level index: each entry is a value and a pointer to a block.",
"ch8a_link": "Pointers to blocks or to rows, and an index over several columns.",
"ch8a_dense": "Dense and sparse index over the same table: 25,000 blocks against 625.",
"ch8a_names": "Primary and secondary index, with dense or sparse.",
"ch8a_scan": "Table scan or index scan, depending on the hit ratio.",
"ch8a_halve": "Binary search halves the blocks that are left.",
"ch8a_binary": "Counts index blocks and binary search reads.",
"ch8a_change": "Insert, update and delete in the table and its indexes."
};
var OPDOC={};
var SCOPE="Chapter 8A: reading units, storage media and blocks, row and column storage, heap, sorted and hash tables, table clusters, single-level indexes (primary, secondary, dense, sparse), table scan, index scan and binary search";
