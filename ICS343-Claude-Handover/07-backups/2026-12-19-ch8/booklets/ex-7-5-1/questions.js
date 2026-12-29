/* Parts of exercise 7.5 Q1, one item each. Keys worked out here (authors' solution: instructor only); checked in
   courses/swe326/ch8/_verify/keys.js. */
QB.push(
{id:'B-ex-7-5-1-1', part:'a', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>We do not care which specific objects are in the queue. Consequently, there are really just four useful values for the variable <i>elements</i>. What are they?</p>',
 steps:[
  'The array has two slots, and each slot either holds an object or is <code>null</code>. Since we do not care which object, call any object <code>obj</code>.',
  'Two slots with two choices each give 2 × 2 = 4 values. Write them all, slot 0 first.',
  '<p><code>[null, null]</code>, <code>[obj, null]</code>, <code>[null, obj]</code>, <code>[obj, obj]</code>.</p><p><code>[null, obj]</code> is real: <code>deQueue()</code> sets the slot it reads back to <code>null</code>, so after enQueue, enQueue, deQueue only slot 1 holds an object.</p>'
 ],
 why:'[null, null], [obj, null], [null, obj], [obj, obj].'},

{id:'B-ex-7-5-1-2', part:'b', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>How many states are there?</p>',
 steps:[
  'A state is one value for each of the four variables, so the number of states is the product of the number of values of each.',
  'elements: 4 values, from part (a). size: 0, 1 or 2, so 3 values. front and back are indexes into a two-slot array: 0 or 1, so 2 values each.',
  '4 × 3 × 2 × 2 = <b>48 states</b>.'
 ],
 why:'4 × 3 × 2 × 2 = 48.'},

{id:'B-ex-7-5-1-3', part:'c', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>How many of these states are reachable?</p>',
 steps:[
  'Most of the 48 combinations can never happen: size = 0 with <code>[obj, obj]</code>, for instance. Find the reachable ones by starting from the initial state and applying <code>enQueue</code> and <code>deQueue</code> until no new state appears. A state is written [elements, size, front, back].',
  'From <code>[[null, null], 0, 0, 0]</code>: enQueue gives <code>[[obj, null], 1, 0, 1]</code>. From there, enQueue gives <code>[[obj, obj], 2, 0, 0]</code> and deQueue gives <code>[[null, null], 0, 1, 1]</code>.',
  'From <code>[[obj, obj], 2, 0, 0]</code>: deQueue empties slot 0, giving <code>[[null, obj], 1, 1, 0]</code>. From <code>[[null, null], 0, 1, 1]</code>: enQueue fills slot 1, giving the same <code>[[null, obj], 1, 1, 0]</code>.',
  'From <code>[[null, obj], 1, 1, 0]</code>: enQueue fills slot 0, giving <code>[[obj, obj], 2, 1, 1]</code>; deQueue empties slot 1, giving the initial state again. From <code>[[obj, obj], 2, 1, 1]</code>: deQueue empties slot 1, giving <code>[[obj, null], 1, 0, 1]</code>, already found. Nothing new appears.',
  '<b>6 reachable states</b> out of 48: <code>[[null, null], 0, 0, 0]</code>, <code>[[obj, null], 1, 0, 1]</code>, <code>[[obj, obj], 2, 0, 0]</code>, <code>[[null, null], 0, 1, 1]</code>, <code>[[null, obj], 1, 1, 0]</code>, <code>[[obj, obj], 2, 1, 1]</code>.'
 ],
 why:'6: [[null,null],0,0,0], [[obj,null],1,0,1], [[obj,obj],2,0,0], [[null,null],0,1,1], [[null,obj],1,1,0], [[obj,obj],2,1,1].'},

{id:'B-ex-7-5-1-4', part:'d', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>Show the reachable states in a drawing.</p>',
 steps:[
  'Draw one node per reachable state from part (c), and write its full 4-tuple beside it, so that size, front and back can be read off the drawing.',
  'Mark <code>[[null, null], 0, 0, 0]</code> as the initial state with an arrow in. The queue runs as long as it is used, so no state is final.',
  {html:'The six reachable states, named by size, front and back (the 4-tuple beside each). The edges come in part (e).', fig:{graph:{nodes:['000','101','200','110','011','211'],edges:'',initial:['000'],final:[],
    label:{'000':'[null, null], 0, 0, 0','101':'[obj, null], 1, 0, 1','200':'[obj, obj], 2, 0, 0','110':'[null, obj], 1, 1, 0','011':'[null, null], 0, 1, 1','211':'[obj, obj], 2, 1, 1'},
    pos:{'000':[0,110],'101':[150,0],'200':[330,0],'110':[330,220],'011':[150,220],'211':[240,110]}}}}
 ],
 why:'Six nodes, one per reachable state, initial state [[null, null], 0, 0, 0].'},

{id:'B-ex-7-5-1-5', part:'e', kind:'tp-sketch', ansFrom:'ours',
 prompt:'<p>Add edges for the <code>enQueue()</code> and <code>deQueue()</code> methods. (For this assignment, ignore the exceptional returns, although you should observe that when exceptional returns are taken, none of the instance variables are modified.)</p>',
 a:{graph:'set', names:['000','101','200','110','011','211'], numbered:true, marks:true, typeHint:'000-101, 101-200, ...',
    finalWhy:'The queue has no final state: it can be used for ever.'},
 steps:[
  'Each edge is one method call: from the state before the call to the state after it. Label it with the method name. The transitions found in part (c) are exactly these edges.',
  'enQueue edges (the queue is not full): <code>000 → 101</code>, <code>101 → 200</code>, <code>011 → 110</code>, <code>110 → 211</code>.',
  'deQueue edges (the queue is not empty): <code>101 → 011</code>, <code>200 → 110</code>, <code>110 → 000</code>, <code>211 → 101</code>.',
  'The exceptional returns, enQueue on a full queue (200, 211) and deQueue on an empty one (000, 011), change no variable. As transitions they would be self-loops; the exercise says to leave them out.',
  {html:'The FSM: 6 states and 8 transitions, initial state 000.', fig:{graph:'set'}}
 ],
 why:'enQueue: 000→101, 101→200, 011→110, 110→211. deQueue: 101→011, 200→110, 110→000, 211→101.'},

{id:'B-ex-7-5-1-6', part:'f', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>Define a small test set that achieves Edge Coverage. Implement and execute this test set. You might find it helps to write a method that shows the internal variables at each call.</p>',
 steps:[
  'Edge Coverage on the FSM is transition coverage: all 8 transitions from part (e). A test is a sequence of calls on a new queue, so every test path starts at 000. With no final state, a test may stop anywhere.',
  'Look for one walk that takes every edge. From 000: enQueue to 101, enQueue to 200, deQueue to 110, enQueue to 211, deQueue to 101, deQueue to 011, enQueue to 110, deQueue to 000.',
  {html:'That walk is the test path <code>[000, 101, 200, 110, 211, 101, 011, 110, 000]</code>: 8 calls, 8 different edges, so one test is enough.', fig:{graph:'set', hl:{path:['000','101','200','110','211','101','011','110','000']}}},
  '<p>Implement it by printing the four variables after each call (a <code>show()</code> method that prints elements, size, front and back) and comparing with the expected states:</p><pre class="code">BoundedQueue2 q = new BoundedQueue2 ();  // [null, null], 0, 0, 0\nq.enQueue ("A");   // [A, null], 1, 0, 1\nq.enQueue ("B");   // [A, B], 2, 0, 0\nq.deQueue ();      // [null, B], 1, 1, 0\nq.enQueue ("C");   // [C, B], 2, 1, 1\nq.deQueue ();      // [C, null], 1, 0, 1\nq.deQueue ();      // [null, null], 0, 1, 1\nq.enQueue ("D");   // [null, D], 1, 1, 0\nq.deQueue ();      // [null, null], 0, 0, 0</pre>',
  '<b>One test:</b> enQueue, enQueue, deQueue, enQueue, deQueue, deQueue, enQueue, deQueue, with the expected state after each call as listed. Any set of call sequences that together take all 8 transitions also counts.'
 ],
 why:'One test: enQueue, enQueue, deQueue, enQueue, deQueue, deQueue, enQueue, deQueue (path 000, 101, 200, 110, 211, 101, 011, 110, 000).'}
);
