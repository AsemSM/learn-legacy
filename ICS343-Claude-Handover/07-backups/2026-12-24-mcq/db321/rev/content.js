/* ICS 321 Review: ideas that look alike, chapters 6 to 9. Slide ids are stable, never rename them. */
var LESSON={name:'Fast revision',
  sections:['Start','Chapter 6','Chapter 7','Chapter 8','Chapter 9','Traps'],
  keyPoints:[
   'A foreign key alone, with a column, with another foreign key, or as the whole key: four different situations.',
   'Second form asks about a part of the key, third about non-key columns, Boyce-Codd about every column.',
   'Primary or secondary, dense or sparse, one level or several: three separate questions about an index.',
   'Heap for inserts, sorted for ranges, hash for one value, cluster for joins.',
   'Conflicts, wrong reads, locks and rollback are four views of the same two transactions.',
   'Redo repeats, undo reverses, a savepoint is inside a transaction, a checkpoint is for the whole database.'],
  reading:'Chapters 6 to 9 of this course'};
function rev_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function rev_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function rev_f(id){return '<div class="rev-fig" id="rev-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Revision',h:'Fast revision',hero:true,
 idea:'<ul class="d-l"><li>Each slide is a table. Read it once.</li><li>Press <b>Hide the answers</b>, say each row, then tap a cell to check.</li><li>Miss a row? Do only that row again.</li></ul>',
 b:rev_f('start'),after:'rev_start'},

{id:'four-marks',s:1,t:'Chapter 6',h:'Relationship to tables',
 idea:'<table class="d-t"><tr><th>Relationship</th><th>In the tables</th></tr>'+
  '<tr><td>One-many</td><td>foreign key on the <b>many</b> side</td></tr>'+
  '<tr><td>One-one</td><td>foreign key in the table with <b>fewer rows</b>, with U</td></tr>'+
  '<tr><td>Many-many</td><td><b>new table</b>, key = both foreign keys</td></tr>'+
  '<tr><td>Plural attribute</td><td><b>new weak table</b>, key = foreign key + attribute</td></tr>'+
  '<tr><td>Pointed-to side is required</td><td>foreign key gets <b>R</b> (NOT NULL)</td></tr>'+
  '<tr><td>Good primary key</td><td>unique, required, stable, simple, meaningless</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('marks'),after:'rev_marks'},

{id:'fk-in-key',s:1,t:'Chapter 6',h:'The foreign key is in the primary key',
 idea:'<table class="d-t"><tr><th>Primary key is</th><th>Then the table is</th></tr>'+
  '<tr><td>the foreign key alone</td><td>a <b>subtype</b>, or a weak entity with one child</td></tr>'+
  '<tr><td>foreign key + a column</td><td>a <b>weak entity</b> or a plural attribute</td></tr>'+
  '<tr><td>two foreign keys</td><td>a <b>many-many</b> relationship</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('fkkey'),after:'rev_fkkey'},

{id:'delete-parent',s:1,t:'Chapter 6',h:'The parent row is deleted',
 idea:'<table class="d-t"><tr><th>Action</th><th>What happens</th></tr>'+
  '<tr><td>RESTRICT</td><td>the deletion is <b>refused</b></td></tr>'+
  '<tr><td>CASCADE</td><td>the children are <b>deleted too</b> (subtype and weak tables)</td></tr>'+
  '<tr><td>SET NULL</td><td>the children stay, foreign key empty. <b>Not possible if NOT NULL</b></td></tr>'+
  '<tr><td>Deleting a child</td><td><b>always allowed</b></td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('delete'),after:'rev_delete'},

{id:'three-questions',s:2,t:'Chapter 7',h:'Normal forms',
 idea:'<table class="d-t"><tr><th>Form</th><th>Rule</th></tr>'+
  '<tr><td>First</td><td>one value in each cell, and a primary key</td></tr>'+
  '<tr><td>Second</td><td>non-key columns depend on the <b>whole</b> primary key</td></tr>'+
  '<tr><td>Third</td><td>non-key columns depend <b>only on unique</b> columns</td></tr>'+
  '<tr><td>Boyce-Codd</td><td><b>all</b> columns depend only on unique columns</td></tr></table><table class="d-t"><tr><th>The dependence goes</th><th>It breaks</th></tr>'+
  '<tr><td>from part of the key to a non-key column</td><td>second</td></tr>'+
  '<tr><td>from a non-unique column to a non-key column</td><td>third</td></tr>'+
  '<tr><td>from a non-unique column into a candidate key</td><td>only Boyce-Codd</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('arrow'),after:'rev_arrow'},

{id:'unique-minimal',s:2,t:'Chapter 7',h:'Words for keys',
 idea:'<table class="d-t"><tr><th>Word</th><th>Means</th></tr>'+
  '<tr><td>Candidate key</td><td>unique <b>and minimal</b></td></tr>'+
  '<tr><td>Primary key</td><td>the candidate key that was <b>chosen</b></td></tr>'+
  '<tr><td>Non-key column</td><td>in <b>no</b> candidate key</td></tr>'+
  '<tr><td>B depends on A</td><td>each A has <b>at most one</b> B</td></tr>'+
  '<tr><td>Redundancy</td><td>the same <b>fact</b> repeated, not one value</td></tr>'+
  '<tr><td>Simple primary key</td><td>at least <b>second</b> normal form</td></tr>'+
  '<tr><td>Denormalize</td><td>fewer joins, faster for <b>some</b> queries, redundancy returns</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('keys'),after:'rev_keys'},

{id:'structures',s:3,t:'Chapter 8',h:'Table structures',
 idea:'<table class="d-t"><tr><th>Structure</th><th>Good for</th></tr>'+
  '<tr><td>Heap</td><td><b>fast inserts</b>, bulk loads</td></tr>'+
  '<tr><td>Sorted</td><td><b>ranges</b> and reading in order</td></tr>'+
  '<tr><td>Hash</td><td>finding <b>one value</b> of the hash key</td></tr>'+
  '<tr><td>Cluster</td><td><b>joins</b> on the cluster key</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:'<div class="d-card"><table class="d-t"><tr><th>Storage</th><th>Remember</th></tr>'+
  '<tr><td>Row-oriented</td><td>whole rows together, for transactions</td></tr>'+
  '<tr><td>Column-oriented</td><td>one column together, for analytics, compresses well</td></tr>'+
  '<tr><td>Magnetic disk</td><td>sector, slow</td></tr>'+
  '<tr><td>Flash</td><td>page, faster</td></tr>'+
  '<tr><td>Database</td><td>always moves whole <b>blocks</b></td></tr>'+
  '<tr><td>Full bucket in a hash table</td><td>a new block is <b>linked</b> to it</td></tr>'+
  '<tr><td>Full block in a sorted table</td><td>it <b>splits</b> in two</td></tr></table></div>'},

{id:'three-axes',s:3,t:'Chapter 8',h:'Kinds of index',
 idea:'<table class="d-t"><tr><th>Word</th><th>Means</th></tr>'+
  '<tr><td>Primary (clustering)</td><td>on the <b>sort column</b> of the table</td></tr>'+
  '<tr><td>Secondary</td><td>on any other column</td></tr>'+
  '<tr><td>Dense</td><td>an entry for every <b>row</b></td></tr>'+
  '<tr><td>Sparse</td><td>an entry for every table <b>block</b></td></tr>'+
  '<tr><td>Secondary and sparse</td><td><b>impossible</b></td></tr>'+
  '<tr><td>High hit ratio</td><td>table scan wins</td></tr>'+
  '<tr><td>Low hit ratio</td><td>index scan wins</td></tr>'+
  '<tr><td>B-tree</td><td>table pointers at any level</td></tr>'+
  '<tr><td>B+tree</td><td>table pointers only at the bottom</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('axes'),after:'rev_axes'},

{id:'primary-word',s:3,t:'Chapter 8',h:'SHOW INDEX or EXPLAIN',
 idea:'<table class="d-t"><tr><th></th><th>SHOW INDEX</th><th>EXPLAIN</th></tr>'+
  '<tr><td>Tells</td><td>what <b>exists</b></td><td>what <b>one query does</b></td></tr>'+
  '<tr><td>One row for</td><td>each column of each index</td><td>each table</td></tr>'+
  '<tr><td>Number</td><td>Cardinality: different values</td><td>rows: rows it will read</td></tr></table><table class="d-t"><tr><th>In EXPLAIN</th><th>Means</th></tr>'+
  '<tr><td>key NULL</td><td>table scan</td></tr>'+
  '<tr><td>possible_keys</td><td>could be used, not used for sure</td></tr>'+
  '<tr><td>type ALL</td><td>full table scan</td></tr>'+
  '<tr><td>High rows, low filtered</td><td>create an index</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('primary'),after:'rev_primary'},

{id:'one-timeline',s:4,t:'Chapter 9',h:'Reads, levels and rollback',
 idea:'<table class="d-t"><tr><th>Name</th><th>Sign</th></tr>'+
  '<tr><td>Dirty read</td><td>not committed yet</td></tr>'+
  '<tr><td>Nonrepeatable</td><td>same data, value changed</td></tr>'+
  '<tr><td>Phantom</td><td>a row came or left</td></tr>'+
  '<tr><td>Cascading</td><td>reader still open, rolls back too</td></tr>'+
  '<tr><td>Nonrecoverable</td><td>reader already committed</td></tr>'+
  '<tr><td>Strict</td><td>nobody read uncommitted data</td></tr></table><table class="d-t"><tr><th>Level</th><th>Still allows</th></tr>'+
  '<tr><td>SERIALIZABLE</td><td>nothing</td></tr>'+
  '<tr><td>REPEATABLE READ</td><td>phantom</td></tr>'+
  '<tr><td>READ COMMITTED</td><td>phantom, nonrepeatable</td></tr>'+
  '<tr><td>READ UNCOMMITTED</td><td>all three</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('timeline'),after:'rev_timeline'},

{id:'levels-locks',s:4,t:'Chapter 9',h:'Locks, deadlock, snapshots',
 idea:'<table class="d-t"><tr><th>Name</th><th>Remember</th></tr>'+
  '<tr><td>Basic</td><td>may release before the commit, cascading possible</td></tr>'+
  '<tr><td>Strict</td><td>keeps <b>exclusive</b> locks to the end</td></tr>'+
  '<tr><td>Rigorous</td><td>keeps <b>all</b> locks to the end</td></tr>'+
  '<tr><td>Aggressive locking</td><td>prevents: all locks at the start</td></tr>'+
  '<tr><td>Data ordering</td><td>prevents: same order for all</td></tr>'+
  '<tr><td>Timeout</td><td>repairs: may hit a slow one</td></tr>'+
  '<tr><td>Cycle detection</td><td>repairs: delays the fewest</td></tr>'+
  '<tr><td>Snapshot isolation</td><td>no waiting, may restart, <b>may not be serializable</b></td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('pay'),after:'rev_pay'},

{id:'going-back',s:4,t:'Chapter 9',h:'Recovery and SQL',
 idea:'<table class="d-t"><tr><th>Name</th><th>Remember</th></tr>'+
  '<tr><td>Redo</td><td><b>forward</b> from the last checkpoint, repeats everything</td></tr>'+
  '<tr><td>Undo</td><td><b>backwards</b> from the end, only the unfinished, goes past the checkpoint</td></tr>'+
  '<tr><td>Update record</td><td>original <b>and</b> new value</td></tr>'+
  '<tr><td>Undo record</td><td><b>only</b> the original value</td></tr>'+
  '<tr><td>Cold backup</td><td>a copy, minutes or hours</td></tr>'+
  '<tr><td>Hot backup</td><td>second database, log records, seconds</td></tr>'+
  '<tr><td>SESSION</td><td>this connection</td></tr>'+
  '<tr><td>GLOBAL</td><td>sessions that begin later</td></tr>'+
  '<tr><td>ROLLBACK TO</td><td>part undone, transaction continues</td></tr>'+
  '<tr><td>CREATE, DROP</td><td>commit immediately</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('back'),after:'rev_back'},

{id:'two-meanings',s:5,t:'Traps',h:'Words that look alike',
 idea:'<table class="d-t"><tr><th>Word</th><th>Not the same as</th></tr>'+
  '<tr><td>Dirty read: not <b>committed</b></td><td>Dirty block: not on the <b>disk</b></td></tr>'+
  '<tr><td>Savepoint: inside one transaction</td><td>Checkpoint: whole database</td></tr>'+
  '<tr><td>Strict schedule: about rollback</td><td>Serializable: about the result</td></tr>'+
  '<tr><td>Atomic: failure before the commit</td><td>Durable: failure after the commit</td></tr>'+
  '<tr><td>System failure: memory lost</td><td>Storage media failure: database lost or unreachable</td></tr>'+
  '<tr><td>Transaction: only the database</td><td>Action: also email, files</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:rev_f('words'),after:'rev_words'},

{id:'always-never',s:5,t:'Traps',h:'Always and never',
 idea:'<table class="d-t"><tr><th>True</th><th></th></tr>'+
  '<tr><td>After a commit</td><td><b>never</b> a rollback</td></tr>'+
  '<tr><td>Index levels above the bottom</td><td><b>always</b> sparse</td></tr>'+
  '<tr><td>Insert with a full dense index</td><td><b>always</b> a new level</td></tr>'+
  '<tr><td>An extra index</td><td><b>never</b> slows a SELECT</td></tr>'+
  '<tr><td>A deadlock</td><td><b>always</b> has a cycle</td></tr>'+
  '<tr><td>Two-phase locking</td><td><b>always</b> serializable</td></tr></table><button type="button" class="d-hide" aria-pressed="false">Hide the answers</button>',
 b:'<div class="d-card"><table class="d-t"><tr><th>False: say no to these</th><th>Why</th></tr>'+
  '<tr><td>The bottom level is always sparse</td><td>dense for a secondary index</td></tr>'+
  '<tr><td>A sorted table is sorted on one column</td><td>it can be several</td></tr>'+
  '<tr><td>A cluster has exactly two tables</td><td>it can have more</td></tr>'+
  '<tr><td>An unused index in slow queries: drop it</td><td>it may keep others fast</td></tr>'+
  '<tr><td>SERIALIZABLE cannot deadlock</td><td>it can</td></tr>'+
  '<tr><td>FLUSH TABLES writes a checkpoint record</td><td>it does not</td></tr>'+
  '<tr><td>Undo stops at the checkpoint</td><td>it goes past it</td></tr></table></div>'},

{id:'finish',s:5,t:'Finish',finish:true}
);
