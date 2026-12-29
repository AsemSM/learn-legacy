/* ICS 321 Chapter 8B: tutor data */
var WIDGET_NOTE={
"ch8b_start": "A two-level index above a sorted Flight table.",
"ch8b_multi": "Walks down the index for FRA or SEA.",
"ch8b_levels": "Levels for 1 million, 10 million or 1 billion rows and a fan-out of 400 or 100. 10 million rows, fan-out 400, dense: 25,000, 63 and 1 blocks.",
"ch8b_few": "Levels at 1 million and 1 billion rows.",
"ch8b_cost": "Most blocks read: table scan 250,000, index scan 25,000 + 1, binary search 15 + 1, multi-level 3 + 1.",
"ch8b_memory": "The upper levels stay in memory, so one index block and one table block come from the disk.",
"ch8b_grow": "Insert FSK: table block, bottom block and top block split, and a new top level appears. Below: a new level at the top keeps all branches equal.",
"ch8b_balanced": "A new level at the top keeps all branches equal.",
"ch8b_btree": "The same values as a B+tree and as a B-tree; MIN is repeated only in the B+tree.",
"ch8b_physical": "The same result with and without an index, with different numbers of blocks read.",
"ch8b_create": "Indexes of a table before and after CREATE INDEX.",
"ch8b_show": "The result of SHOW INDEX, one row for each column of each index.",
"ch8b_explain": "EXPLAIN for Address and City: key NULL, rows 603, filtered 33.3 for Address.",
"ch8b_type": "The columns type and select_type of EXPLAIN.",
"ch8b_tuning": "EXPLAIN before and after CityNameIndex: 600 rows, then 1.",
"ch8b_lab": "EXPLAIN with idx_title and idx_rating on 1,000 films.",
"ch8b_qexplain": "Orders: possible_keys CityNameIndex, key NULL, rows 20,000, filtered 85."
};
var OPDOC={};
var SCOPE="Chapter 8B: multi-level indexes, fan-out, number of levels, blocks read by each way of searching, splits and balance, B-tree and B+tree, physical design, storage engines, CREATE INDEX, SHOW INDEX, EXPLAIN, slow query log, partitions";
