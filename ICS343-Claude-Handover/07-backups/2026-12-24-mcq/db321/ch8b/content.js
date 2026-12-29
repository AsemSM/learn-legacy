/* ICS 321 Chapter 8B. Slide ids are stable, never rename them. Figures: systems/db-store, set up in widgets.js. */
var LESSON={name:'Multi-level indexes and tuning',
  sections:['Start','Levels of an index','Blocks a query reads','Splits and balance','B-tree and B+tree','Physical design','EXPLAIN and tuning'],
  keyPoints:[
   'A multi-level index is an index on an index, up to a top level of one block. A search reads one block on each level.',
   'Fan-out is the number of entries in an index block. Each level is that many times smaller than the one below, so a few levels are enough.',
   'Only the bottom level can be dense. All levels above it are sparse.',
   'Full blocks split upwards and new levels appear at the top, so every branch keeps the same length.',
   'B+tree: all values and table pointers at the bottom. B-tree: each value once, with table pointers at any level.',
   'Physical design changes how fast a result comes, never the result. EXPLAIN shows how a query will run.'],
  reading:'Chapter 8 of the course zyBook, sections 8.4 to 8.6'};
function ch8b_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch8b_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch8b_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch8b_f(id){return '<div class="ch8b-fig" id="ch8b-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Chapter 8B',h:'An index for the index',hero:true,
 nostop:true,
 idea:'<ul class="d-l"><li>Put an index on the index, and again, until the top fits in <b>one block</b>.</li>'+
  '<li>A search reads <b>one block on each level</b>, then the table block.</li></ul>',
 b:ch8b_f('start'),after:'ch8b_start'},

{id:'multi-level',s:1,t:'Levels of an index',h:'Levels of an index',
 nostop:true,
 idea:'<ul class="d-l"><li>Levels above the bottom are <b>always sparse</b>.</li>'+
  '<li>Bottom <b>sparse</b>: the table is sorted on this column (primary index).</li>'+
  '<li>Bottom <b>dense</b>: it is not (secondary index).</li>'+
  '<li>'+ch8b_t('Fan-out','fan-out')+' = index entries in one block. <b>Larger fan-out, fewer levels.</b> Longer entries, smaller fan-out.</li>'+
  '<li>A sparse '+ch8b_t('multi-level index')+' never has more levels than a dense one.</li></ul>',
 b:ch8b_f('multi'),after:'ch8b_multi'},

{id:'reads',s:2,t:'Blocks a query reads',h:'Most blocks read to find one row',
 nostop:true,
 idea:'<table class="d-t"><tr><th>Search</th><th>Reads</th></tr>'+
  '<tr><td>Table scan</td><td>all table blocks</td></tr>'+
  '<tr><td>Index scan</td><td>all index blocks + table block</td></tr>'+
  '<tr><td>Binary search</td><td>log base 2 of index blocks + table block</td></tr>'+
  '<tr><td>Multi-level</td><td><b>one block per level</b> + table block</td></tr></table><ul class="d-l"><li>Upper levels stay in main memory, so only the bottom block comes from the disk.</li></ul>',
 b:ch8b_f('cost'),after:'ch8b_cost'},

{id:'grow',s:3,t:'Splits and balance',h:'Splits move up',
 nostop:true,
 idea:'<ul class="d-l"><li>A full block splits and sends an entry <b>one level up</b>.</li>'+
  '<li>A new level is added only <b>at the top</b>, so every '+ch8b_t('branch')+' stays equally long: '+ch8b_t('balanced')+'.</li></ul><p>If all index blocks are full:</p><table class="d-t"><tr><th>Index</th><th>Change</th><th>New level?</th></tr>'+
  '<tr><td>dense</td><td>insert</td><td><b>always</b></td></tr>'+
  '<tr><td>sparse</td><td>insert</td><td>not always: the table block may have room</td></tr>'+
  '<tr><td>dense</td><td>update</td><td>not always: the old entry frees a place</td></tr></table>',
 b:ch8b_f('grow'),after:'ch8b_grow'},
{id:'b-trees',s:4,t:'B-tree and B+tree',h:'B-tree or B+tree',
 nostop:true,
 idea:'<table class="d-t"><tr><th>'+ch8b_t('B-tree')+'</th><th>'+ch8b_t('B+tree')+'</th></tr>'+
  '<tr><td>table pointers at <b>any</b> level</td><td>table pointers <b>only at the bottom</b></td></tr>'+
  '<tr><td>each value once, more compact</td><td>values repeat in upper levels</td></tr>'+
  '<tr><td>a search can stop early</td><td>the bottom level can be scanned alone</td></tr></table><ul class="d-l"><li>Most databases use B+tree. MySQL writes BTREE and means B+tree.</li></ul>',
 b:ch8b_f('btree'),after:'ch8b_btree'},

{id:'physical',s:5,t:'Physical design',h:'Logical or physical design',
 nostop:true,
 idea:'<table class="d-t"><tr><th>Logical</th><th>'+ch8b_t('Physical','physical design')+'</th></tr>'+
  '<tr><td>can change the <b>results</b></td><td>changes only the <b>speed</b></td></tr>'+
  '<tr><td>UNIQUE, primary key, foreign key</td><td>indexes, table structure, '+ch8b_t('storage engine')+'</td></tr></table><p><b>InnoDB</b>, the MySQL default:</p><ul class="d-l"><li>Primary key: sorted table and <b>primary index</b>, automatic. No primary key: heap.</li>'+
  '<li>Foreign key: <b>secondary index</b>, automatic.</li>'+
  '<li>Only B+tree indexes. MEMORY also has hash indexes.</li>'+
  '<li>CREATE INDEX is <b>not</b> in the SQL standard.</li></ul>',
 b:ch8b_f('create'),after:'ch8b_create'},

{id:'show-index',s:5,t:'Physical design',h:'SHOW INDEX',
 nostop:true,
 idea:'<p><b>One row for each column of each index.</b></p><table class="d-t"><tr><td>Key_name</td><td>name of the index</td></tr>'+
  '<tr><td>Seq_in_index</td><td>position of the column in the index</td></tr>'+
  '<tr><td>'+ch8b_t('Cardinality','Cardinality')+'</td><td>number of <b>different values</b></td></tr>'+
  '<tr><td>Non_unique</td><td><b>0 = unique</b>, 1 = values may repeat</td></tr>'+
  '<tr><td>Null</td><td>YES if NULL is allowed</td></tr>'+
  '<tr><td>Index_type</td><td>always BTREE in InnoDB</td></tr></table>',
 b:ch8b_f('show'),after:'ch8b_show'},

{id:'explain',s:6,t:'EXPLAIN and tuning',h:'EXPLAIN',
 nostop:true,
 idea:'<p><b>One row for each table.</b></p><table class="d-t"><tr><td>possible_keys</td><td>indexes that <b>could</b> be used</td></tr>'+
  '<tr><td>key</td><td>the index <b>really used</b>, NULL = table scan</td></tr>'+
  '<tr><td>rows</td><td>estimated rows read</td></tr>'+
  '<tr><td>filtered</td><td><b>percent of them that pass</b> WHERE</td></tr>'+
  '<tr><td>type</td><td>best to worst: const, eq_ref, range, <b>ALL</b> (full scan)</td></tr>'+
  '<tr><td>select_type</td><td>SIMPLE: no nested query<br>PRIMARY: the outer query<br>SUBQUERY: the inner query</td></tr></table>',
 b:ch8b_f('explain'),after:'ch8b_explain'},

{id:'tuning',s:6,t:'EXPLAIN and tuning',h:'Which index to create or drop',
 nostop:true,
 idea:'<ul class="d-l"><li>Order: automatic indexes, <b>slow query log</b>, <b>EXPLAIN</b>, create or drop indexes, '+ch8b_t('partitions')+' for very large tables.</li>'+
  '<li><b>High rows, low filtered, key NULL: create an index.</b></li>'+
  '<li>An extra index slows <b>inserts</b>, never a SELECT.</li>'+
  '<li>An index missing from all slow queries: <b>do not always drop it</b>. It may keep other queries fast.</li></ul>',
 b:ch8b_f('tuning'),after:'ch8b_tuning'},

{id:'finish',s:6,t:'Finish',finish:true}
);
