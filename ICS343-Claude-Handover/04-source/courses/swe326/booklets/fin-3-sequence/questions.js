/* Timed problem 3, one item per part. Every item from:'new'; keys in courses/swe326/final/_verify/keys.js. */
QB.push(
{id:'B-fin-3-sequence-1', part:'a', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p>Draw the control flow graph of the client, one node per line, and write beside each node the FileADT call it makes.</p>',
 a:{graph:'set', names:'set', numbered:true, marks:true, typeHint:'1-2, 2-3, ...', finalWhy:'The method ends after the close() at line 8.'},
 steps:[
  'One node per line: 1 opens, 2 is the loop test, 3 writes, 4 tests <code>done</code>, 5 closes, 6 opens, 7 writes, 8 closes.',
  'The loop: 1 → 2; 2 → 3 enters the body and 3 → 2 goes round again; 2 → 4 leaves it.',
  'The if: 4 → 5 when <code>done</code> is true, 4 → 6 when it is false; 5 → 6. Then 6 → 7 → 8.',
  {html:'Initial node 1, final node 8. Calls: open(f) at 1 and 6, write(t) at 3 and 7, close() at 5 and 8.', fig:{graph:'set'}}
 ],
 why:'Edges 1-2, 2-3, 3-2, 2-4, 4-5, 4-6, 5-6, 6-7, 7-8; open at 1 and 6, write at 3 and 7, close at 5 and 8.'},

{id:'B-fin-3-sequence-2', part:'b', kind:'tp-paths', from:'new', ansFrom:'ours',
 prompt:'<p>Check the graph statically. List every simple path that violates a <b>must</b> rule (rules 1, 2, 3, 5 and 6).</p>',
 a:{boxes:[{label:'Violating paths', paths:[['1','2','4','6']], rows:3, ph:'[1, 2, ...]'}]},
 steps:[
  'Rules 1 and 2: a write or a close with no open before it. Node 1, where every path starts, is an open. None.',
  'Rule 3: from a close to a write with no open between. From the close at 5 the next call is the open at 6. None.',
  'Rule 5: from a close to a close with no open between. From 5, every path passes the open at 6. None.',
  'Rule 6: from an open to an open with no close between. From 1 to the open at 6: <code>[1, 2, 4, 6]</code> skips the close at 5. (A path round the loop, such as 1, 2, 3, 2, 4, 6, repeats node 2, so it is not simple.)',
  {html:'<b>[1, 2, 4, 6]</b> breaks rule 6: when <code>done</code> is false, a.txt is never closed before b.txt is opened.', fig:{graph:'set', hl:{path:['1','2','4','6']}}}
 ],
 why:'[1, 2, 4, 6] (rule 6).'},

{id:'B-fin-3-sequence-3', part:'c', kind:'tp-paths', from:'new', ansFrom:'ours',
 prompt:'<p>List every simple path that violates the <b>should</b> rule (rule 4: a write(t) should be executed before every close()).</p>',
 a:{boxes:[{label:'Violating paths', paths:[['1','2','4','5']], rows:3, ph:'[1, 2, ...]'}]},
 steps:[
  'Rule 4 becomes: a path from an open to a close that passes no write.',
  'From the open at 1 to the close at 5: <code>[1, 2, 3, 2, 4, 5]</code> is not simple, and it writes anyway. <code>[1, 2, 4, 5]</code> skips the loop body: no write.',
  'From the open at 6 to the close at 8, every path passes the write at 7.',
  {html:'<b>[1, 2, 4, 5]</b>: with no items, a.txt is opened and closed with nothing written. A should rule, so a potential fault, not necessarily a failure.', fig:{graph:'set', hl:{path:['1','2','4','5']}}}
 ],
 why:'[1, 2, 4, 5].'},

{id:'B-fin-3-sequence-4', part:'d', kind:'tp-inputs', from:'new', ansFrom:'ours',
 prompt:'<p>Dynamic checking turns <code>[1, 2, 4, 6]</code> into a test requirement. Give a test that meets it: the number of items <code>more ()</code> reports, and <code>done</code> (1 for true, 0 for false).</p>',
 a:{params:['items','done'], call:'export', key:[0,0], goal:{tours:['1','2','4','6']},
    run:function(n,d){if(d!==0&&d!==1)return {path:[],note:'done must be 1 or 0.'};if(n<0||n!==Math.floor(n))return {path:[],note:'The number of items is a whole number, 0 or more.'};
      var p=['1','2'];for(var i=0;i<n;i++)p.push('3','2');p.push('4');if(d===1)p.push('5');p.push('6','7','8');return {path:p}}},
 steps:[
  'The requirement goes from the loop test 2 straight to 4, then from 4 straight to 6.',
  '2 → 4 directly: the loop body never runs, so there are no items. 4 → 6: <code>done</code> is false.',
  '<b>items = 0, done = false</b>. The run is <code>[1, 2, 4, 6, 7, 8]</code>: it opens b.txt while a.txt is still open, the fault the rule warns about.'
 ],
 why:'items 0, done false: the run [1, 2, 4, 6, 7, 8].'}
);
