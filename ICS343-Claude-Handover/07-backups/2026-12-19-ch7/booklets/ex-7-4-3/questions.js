/* The parts of exercise 7.4 Q3, one item each (ids B-<set>-<n>, part = the book's letter). Every part has worked steps;
   the last step is the full answer. q.a is the key for the part's kind (systems/test-practice/README.md). */
QB.push(
{id:'B-ex-7-4-3-1', part:'a', kind:'tp-sketch', ansFrom:'sol',
 prompt:'<p>Draw the call graph for this program fragment.</p>',
 a:{graph:'set', names:'set', numbered:true, typeHint:'f1-f2, f1-f3, ...',
    finalWhy:'A call chain can stop at f2 (when a is odd) and at f6.'},
 steps:[
  'A call graph has one node per method and an edge from a caller to each method it calls. So the nodes are <code>f1</code> to <code>f6</code>.',
  'Read the calls in each body. <code>f1</code> calls <code>f2</code> or <code>f3</code>. <code>f2</code> calls <code>f3</code>. <code>f3</code> calls <code>f4</code> or <code>f5</code>. <code>f4</code> and <code>f5</code> each call <code>f6</code>, and <code>f6</code> calls nothing. That is 7 edges.',
  'Every test starts at <code>f1</code>, so <code>f1</code> is the initial node. (The authors note that any public method could be an entry point; the tests here all enter at <code>f1</code>.)',
  'A call chain can stop at <code>f2</code>, because <code>f2</code> calls nothing when <code>a</code> is odd, and at <code>f6</code>, which calls nothing. So <code>f2</code> and <code>f6</code> are final. <code>f1</code>, <code>f3</code>, <code>f4</code> and <code>f5</code> always make another call.',
  {html:'The call graph: 6 nodes and 7 edges, initial node <code>f1</code>, final nodes <code>f2</code> and <code>f6</code>.', fig:{graph:'set'}}
 ],
 why:'Edges f1 → f2, f1 → f3, f2 → f3, f3 → f4, f3 → f5, f4 → f6, f5 → f6. Initial node f1; final nodes f2 and f6.'},

{id:'B-ex-7-4-3-2', part:'b', kind:'tp-paths', ansFrom:'sol',
 prompt:'<p>Give the path in the graph followed by each test.</p>',
 a:{tests:true, why:{
   t1:'In f1 (0, 0), 0 < 0 is false, so f1 calls f3 (0), and 0 > 0 is false.',
   t2:'In f1 (1, 1), 1 < 1 is false, so f1 calls f3 (1), and 1 > 0 is true.',
   t3:'In f1 (0, 1), 0 < 1, so f1 calls f2 (1), and 1 is odd.',
   t4:'In f1 (3, 2), 3 < 2 is false, so f1 calls f3 (2), and 2 > 0.',
   t5:'In f1 (3, 4), 3 < 4, so f1 calls f2 (4); 4 is even, so f2 calls f3 (8), and 8 > 0.'}},
 steps:[
  '<code>t1 = f1 (0, 0)</code>: <code>0 &lt; 0</code> is false, so <code>f1</code> calls <code>f3 (0)</code>. <code>0 &gt; 0</code> is false, so <code>f3</code> calls <code>f5</code>, which calls <code>f6</code>. Path <code>[f1, f3, f5, f6]</code>.',
  '<code>t2 = f1 (1, 1)</code>: <code>1 &lt; 1</code> is false, so <code>f3 (1)</code>. <code>1 &gt; 0</code>, so <code>f4</code>, then <code>f6</code>. Path <code>[f1, f3, f4, f6]</code>.',
  '<code>t3 = f1 (0, 1)</code>: <code>0 &lt; 1</code>, so <code>f2 (1)</code>. <code>1 % 2</code> is 1, so <code>f2</code> calls nothing and the path stops. Path <code>[f1, f2]</code>.',
  '<code>t4 = f1 (3, 2)</code>: <code>3 &lt; 2</code> is false, so <code>f3 (2)</code>. <code>2 &gt; 0</code>, so <code>f4</code>, then <code>f6</code>. Path <code>[f1, f3, f4, f6]</code>, the same as <code>t2</code>.',
  '<code>t5 = f1 (3, 4)</code>: <code>3 &lt; 4</code>, so <code>f2 (4)</code>. 4 is even, so <code>f3 (8)</code>. <code>8 &gt; 0</code>, so <code>f4</code>, then <code>f6</code>. Path <code>[f1, f2, f3, f4, f6]</code>.',
  '<p><code>t1</code>: <code>[f1, f3, f5, f6]</code><br><code>t2</code>: <code>[f1, f3, f4, f6]</code><br><code>t3</code>: <code>[f1, f2]</code><br><code>t4</code>: <code>[f1, f3, f4, f6]</code><br><code>t5</code>: <code>[f1, f2, f3, f4, f6]</code></p>'
 ],
 why:'t1 [f1, f3, f5, f6]; t2 [f1, f3, f4, f6]; t3 [f1, f2]; t4 [f1, f3, f4, f6]; t5 [f1, f2, f3, f4, f6].'},

{id:'B-ex-7-4-3-3', part:'c', kind:'tp-tests', ansFrom:'sol',
 prompt:'<p>Find a minimal test set that achieves Node Coverage.</p>',
 a:{crit:'NC', minimal:true, keys:[['t1','t2','t3'],['t1','t3','t4'],['t1','t5']]},
 steps:[
  'Node Coverage needs every node on some test path. TR = {<code>f1</code>, <code>f2</code>, <code>f3</code>, <code>f4</code>, <code>f5</code>, <code>f6</code>}.',
  'Only <code>t1</code> reaches <code>f5</code>, so <code>t1</code> is in every answer. It covers <code>f1</code>, <code>f3</code>, <code>f5</code> and <code>f6</code>.',
  'Still needed: <code>f2</code> and <code>f4</code>. <code>t5</code> covers both, giving {t1, t5}. Or take <code>t3</code> for <code>f2</code> and <code>t2</code> or <code>t4</code> for <code>f4</code>: {t1, t2, t3} or {t1, t3, t4}.',
  'Minimal means no test can be dropped. In {t1, t5}, dropping <code>t1</code> loses <code>f5</code> and dropping <code>t5</code> loses <code>f2</code> and <code>f4</code>. The same check passes for the other two sets.',
  '{t1, t5}, {t1, t2, t3} or {t1, t3, t4}. All three are minimal; only {t1, t5} is also minimum (the smallest).'
 ],
 why:'Any of {t1, t5}, {t1, t2, t3}, {t1, t3, t4}.'},

{id:'B-ex-7-4-3-4', part:'d', kind:'tp-tests', ansFrom:'sol',
 prompt:'<p>Find a minimal test set that achieves Edge Coverage.</p>',
 a:{crit:'EC', minimal:true, keys:[['t1','t5']]},
 steps:[
  'Edge Coverage needs every edge on some test path: the 7 edges <code>f1 → f2</code>, <code>f1 → f3</code>, <code>f2 → f3</code>, <code>f3 → f4</code>, <code>f3 → f5</code>, <code>f4 → f6</code>, <code>f5 → f6</code>.',
  'Only <code>t1</code> takes <code>f3 → f5</code> and <code>f5 → f6</code>, and only <code>t5</code> takes <code>f2 → f3</code>. So both must be in the set.',
  '<code>t1</code> covers <code>f1 → f3</code>, <code>f3 → f5</code>, <code>f5 → f6</code>; <code>t5</code> covers <code>f1 → f2</code>, <code>f2 → f3</code>, <code>f3 → f4</code>, <code>f4 → f6</code>. Together that is all 7, and neither can go.',
  '{t1, t5}. It is the only minimal set here: the Node Coverage sets {t1, t2, t3} and {t1, t3, t4} miss <code>f2 → f3</code>.'
 ],
 why:'{t1, t5}.'},

{id:'B-ex-7-4-3-5', part:'e', kind:'tp-paths', ansFrom:'sol',
 prompt:'<p>Give the prime paths in the graph. Which prime path is not covered by any of the tests above?</p>',
 a:{boxes:[
   /* no paths: the key is the engine's prime path list (the authors list the same four) */
   {label:'Prime paths', crit:'prime', rows:4, ph:'[f1, f2, f3, f4, f6]\n...'},
   {label:'Not covered by any test', one:true, uncovered:true, ph:'[f1, ...]', paths:[['f1','f2','f3','f5','f6']]}]},
 steps:[
  'A prime path is a simple path that is not part of a longer simple path. The graph has no cycle, so every simple path runs forward, and a prime path cannot be extended at either end.',
  'A path can only be extended at the start while its first node has an edge in, and at the end while its last node has an edge out. Only <code>f1</code> has no edge in, and only <code>f6</code> has no edge out, so every prime path runs from <code>f1</code> to <code>f6</code>.',
  {html:'List the paths from <code>f1</code> to <code>f6</code>: through <code>f2</code> or straight to <code>f3</code>, then through <code>f4</code> or <code>f5</code>. That gives 2 × 2 = 4 prime paths. (<code>[f1, f2]</code>, the path of <code>t3</code>, is not prime: it sits inside <code>[f1, f2, f3, f4, f6]</code>.)', fig:{graph:'set', hl:{path:['f1','f2','f3','f5','f6']}}},
  'Compare with the test paths from (b). <code>t1</code> covers <code>[f1, f3, f5, f6]</code>, <code>t2</code> and <code>t4</code> cover <code>[f1, f3, f4, f6]</code>, <code>t5</code> covers <code>[f1, f2, f3, f4, f6]</code>. No test goes through both <code>f2</code> and <code>f5</code>.',
  '<p>Prime paths: <code>[f1, f2, f3, f4, f6]</code>, <code>[f1, f2, f3, f5, f6]</code>, <code>[f1, f3, f4, f6]</code>, <code>[f1, f3, f5, f6]</code>.</p><p>Not covered by any test: <code>[f1, f2, f3, f5, f6]</code> (the path drawn in the figure above).</p>'
 ],
 why:'[f1, f2, f3, f4, f6], [f1, f2, f3, f5, f6], [f1, f3, f4, f6], [f1, f3, f5, f6]. Not covered: [f1, f2, f3, f5, f6].'}
);
