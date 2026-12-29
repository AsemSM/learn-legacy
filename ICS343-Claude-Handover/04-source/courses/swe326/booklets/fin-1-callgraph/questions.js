/* Timed problem 1, one item per part. Every item from:'new'; keys in courses/swe326/final/_verify/keys.js. */
QB.push(
{id:'B-fin-1-callgraph-1', part:'a', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p>Draw the call graph for this fragment. Mark the initial node and every final node.</p>',
 a:{graph:'set', names:'set', numbered:true, marks:true, typeHint:'g1-g2, g1-g3, ...',
    finalWhy:'A call chain can stop at g3 (z is not 0), at g4 (w is at most 5) and at g5.'},
 steps:[
  'One node per method: <code>g1</code> to <code>g5</code>.',
  'One edge per call written in a body: <code>g1</code> calls <code>g2</code> and <code>g3</code>; <code>g2</code> calls <code>g4</code>; <code>g3</code> calls <code>g4</code>; <code>g4</code> calls <code>g5</code>. That is 5 edges.',
  'The tests call <code>g1</code>, so <code>g1</code> is the initial node.',
  'Final: wherever a call chain can stop. <code>g3</code> calls nothing when <code>z</code> is not 0; <code>g4</code> calls nothing when <code>w</code> is 5 or less; <code>g5</code> calls nothing. <code>g1</code> and <code>g2</code> always call on.',
  {html:'The call graph: 5 nodes, 5 edges, initial <code>g1</code>, final <code>g3</code>, <code>g4</code> and <code>g5</code>.', fig:{graph:'set'}}
 ],
 why:'Edges g1 → g2, g1 → g3, g2 → g4, g3 → g4, g4 → g5. Initial g1; final g3, g4, g5.'},

{id:'B-fin-1-callgraph-2', part:'b', kind:'tp-paths', from:'new', ansFrom:'ours',
 prompt:'<p>Give the path in the graph followed by each test.</p>',
 a:{tests:true, why:{
   t1:'10 > 0, so g2 (10); g2 calls g4 (9); 9 > 5, so g5.',
   t2:'3 > 0, so g2 (3); g2 calls g4 (2); 2 > 5 is false, so the chain stops at g4.',
   t3:'0 > 0 is false, so g3 (0); z == 0, so g4 (0); 0 > 5 is false.',
   t4:'-2 > 0 is false, so g3 (-2); -2 is not 0, so the chain stops at g3.'}},
 steps:[
  '<code>t1 = g1 (10)</code>: <code>10 &gt; 0</code>, so <code>g2 (10)</code>, which calls <code>g4 (9)</code>; <code>9 &gt; 5</code>, so <code>g5</code>. Path <code>[g1, g2, g4, g5]</code>.',
  '<code>t2 = g1 (3)</code>: <code>g2 (3)</code>, then <code>g4 (2)</code>; <code>2 &gt; 5</code> is false. Path <code>[g1, g2, g4]</code>.',
  '<code>t3 = g1 (0)</code>: <code>0 &gt; 0</code> is false, so <code>g3 (0)</code>; <code>z == 0</code>, so <code>g4 (0)</code>, which stops. Path <code>[g1, g3, g4]</code>.',
  '<code>t4 = g1 (-2)</code>: <code>g3 (-2)</code>, and <code>-2</code> is not 0. Path <code>[g1, g3]</code>.',
  '<p><code>t1</code>: <code>[g1, g2, g4, g5]</code><br><code>t2</code>: <code>[g1, g2, g4]</code><br><code>t3</code>: <code>[g1, g3, g4]</code><br><code>t4</code>: <code>[g1, g3]</code></p>'
 ],
 why:'t1 [g1, g2, g4, g5]; t2 [g1, g2, g4]; t3 [g1, g3, g4]; t4 [g1, g3].'},

{id:'B-fin-1-callgraph-3', part:'c', kind:'tp-tests', from:'new', ansFrom:'ours',
 prompt:'<p>Find a minimal test set that achieves Node Coverage.</p>',
 a:{crit:'NC', minimal:true, keys:[['t1','t3'],['t1','t4']]},
 steps:[
  'Node Coverage: every node on some test path. TR = {<code>g1</code>, <code>g2</code>, <code>g3</code>, <code>g4</code>, <code>g5</code>}.',
  'Only <code>t1</code> reaches <code>g5</code>, so <code>t1</code> is in every answer. It covers <code>g1</code>, <code>g2</code>, <code>g4</code>, <code>g5</code>.',
  'Still needed: <code>g3</code>. <code>t3</code> or <code>t4</code> covers it.',
  '{t1, t3} or {t1, t4}. Dropping either test from either set loses a node, so both are minimal.'
 ],
 why:'{t1, t3} or {t1, t4}.'},

{id:'B-fin-1-callgraph-4', part:'d', kind:'tp-tests', from:'new', ansFrom:'ours',
 prompt:'<p>Find a minimal test set that achieves Edge Coverage.</p>',
 a:{crit:'EC', minimal:true, keys:[['t1','t3']]},
 steps:[
  'Edge Coverage: the 5 edges <code>g1 → g2</code>, <code>g1 → g3</code>, <code>g2 → g4</code>, <code>g3 → g4</code>, <code>g4 → g5</code>.',
  'Only <code>t1</code> takes <code>g4 → g5</code>, and only <code>t3</code> takes <code>g3 → g4</code>.',
  '<code>t1</code> covers <code>g1 → g2</code>, <code>g2 → g4</code>, <code>g4 → g5</code>; <code>t3</code> covers <code>g1 → g3</code>, <code>g3 → g4</code>. All 5.',
  '{t1, t3}. The Node Coverage set {t1, t4} is not enough: it never takes <code>g3 → g4</code>.'
 ],
 why:'{t1, t3}.'},

{id:'B-fin-1-callgraph-5', part:'e', kind:'tp-paths', from:'new', ansFrom:'ours',
 prompt:'<p>Give the prime paths in the graph. Which prime path is not covered by any of the tests?</p>',
 a:{boxes:[
   {label:'Prime paths', crit:'prime', rows:2, ph:'[g1, g2, g4, g5]\n...'},
   {label:'Not covered by any test', one:true, uncovered:true, ph:'[g1, ...]', paths:[['g1','g3','g4','g5']]}]},
 steps:[
  'The graph has no cycle, so a prime path runs from a node with no edge in to a node with no edge out.',
  'Only <code>g1</code> has no edge in, and only <code>g5</code> has no edge out. So every prime path runs from <code>g1</code> to <code>g5</code>: through <code>g2</code> or through <code>g3</code>.',
  'The test paths <code>[g1, g2, g4]</code>, <code>[g1, g3, g4]</code> and <code>[g1, g3]</code> stop early: each sits inside a longer simple path, so none is prime.',
  {html:'<code>t1</code> tours <code>[g1, g2, g4, g5]</code>. No test goes through both <code>g3</code> and <code>g5</code>.', fig:{graph:'set', hl:{path:['g1','g3','g4','g5']}}},
  '<p>Prime paths: <code>[g1, g2, g4, g5]</code> and <code>[g1, g3, g4, g5]</code>.</p><p>Not covered: <code>[g1, g3, g4, g5]</code>.</p>'
 ],
 why:'[g1, g2, g4, g5] and [g1, g3, g4, g5]; not covered: [g1, g3, g4, g5].'},

{id:'B-fin-1-callgraph-6', part:'f', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Can any input to <code>g1</code> make a test that tours the prime path from part (e)? Explain.</p>',
 steps:[
  'To reach <code>g3</code>, <code>x</code> must be 0 or less. <code>g3</code> calls <code>g4</code> only when <code>z == 0</code>, and it passes that <code>z</code>, so <code>g4</code> receives <code>w = 0</code>.',
  '<code>g4</code> calls <code>g5</code> only when <code>w &gt; 5</code>, and 0 is not. So the path <code>[g1, g3, g4, g5]</code> is infeasible.',
  'No. The call graph records who calls whom, never what is passed; the values make this prime path impossible.'
 ],
 why:'No: through g3, g4 always receives 0, and 0 > 5 is false, so the path is infeasible.'}
);
