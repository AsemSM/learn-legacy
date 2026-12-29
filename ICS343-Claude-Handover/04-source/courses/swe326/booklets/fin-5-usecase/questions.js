/* Timed problem 5, one item per part. Every item from:'new'; keys in courses/swe326/final/_verify/keys.js. */
QB.push(
{id:'B-fin-5-usecase-1', part:'a', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p>Draw the activity graph of Recharge Card: one action state per step, one sequential branch per decision, with a guard on each edge out of a branch. Mark the initial node and the final nodes.</p>',
 a:{graph:'set', names:['1','2','3','4','5','6','7','8','9','10','11','12'], numbered:false, marks:true, typeHint:'1-2, 2-3, 2-4, ...',
    finalWhy:'Every run ends at Show Welcome; nothing follows it.'},
 steps:[
  'Step 1 is the action state 1, Read Card. Step 2 decides on the card: branch 2, with [card valid] to 4, Show Balance, and [card not valid] to 3, Show Error. The first alternative sends 3 to the welcome message, 12.',
  'Step 3 is the action state 5, Select Amount. Then the rider either inserts cash or removes the card: branch 6, with [cash inserted] to 7, Check Cash, and [card removed] to 12.',
  'Step 5 decides on the cash: branch 8, with [accepted] to 10, Add Amount, and [rejected] to 9, Return Cash, which goes back to 6 to wait for cash again.',
  'Steps 6 and 7: 10 → 11, Print Receipt, → 12, Show Welcome. Initial node 1; final node 12, the only way a run ends.',
  {html:'12 nodes (9 boxes, 3 diamonds) and 14 edges.', fig:{graph:'set'}}
 ],
 why:'Edges 1-2, 2-4 [valid], 2-3 [not valid], 3-12, 4-5, 5-6, 6-7 [cash inserted], 6-12 [card removed], 7-8, 8-10 [accepted], 8-9 [rejected], 9-6, 10-11, 11-12. Initial 1, final 12.'},

{id:'B-fin-5-usecase-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give a smallest set of test paths for Node Coverage.</p>',
 steps:[
  'Show Error, node 3, sits only on the path for an invalid card: <code>[1, 2, 3, 12]</code>.',
  'Return Cash, node 9, needs a run that has its cash rejected once and then accepted: <code>[1, 2, 4, 5, 6, 7, 8, 9, 6, 7, 8, 10, 11, 12]</code>. It passes every other node too.',
  'No single path holds both 3 and 9, so 2 is the smallest. <b>2 test paths</b>: <code>[1, 2, 3, 12]</code> and <code>[1, 2, 4, 5, 6, 7, 8, 9, 6, 7, 8, 10, 11, 12]</code>.'
 ],
 why:'2 paths: [1, 2, 3, 12] and [1, 2, 4, 5, 6, 7, 8, 9, 6, 7, 8, 10, 11, 12].'},

{id:'B-fin-5-usecase-3', part:'c', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give a smallest set of test paths for Edge Coverage.</p>',
 steps:[
  'Each test path ends with one edge into the final node, so each of the three edges into 12, from 3, 6 and 11, needs its own test.',
  'The edge 6 → 12 (card removed) is not on either Node Coverage path, so those two are not enough: add <code>[1, 2, 4, 5, 6, 12]</code>.',
  'The loop edges 8 → 9 and 9 → 6 ride on the run with one rejection.',
  '<b>3 test paths</b>: <code>[1, 2, 3, 12]</code>, <code>[1, 2, 4, 5, 6, 12]</code> and <code>[1, 2, 4, 5, 6, 7, 8, 9, 6, 7, 8, 10, 11, 12]</code>.'
 ],
 why:'3 paths: [1, 2, 3, 12], [1, 2, 4, 5, 6, 12], [1, 2, 4, 5, 6, 7, 8, 9, 6, 7, 8, 10, 11, 12].'},

{id:'B-fin-5-usecase-4', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>How many scenarios does this use case have? What would the use case have to say to make the number finite?</p>',
 steps:[
  'A scenario is a complete path through the graph that makes sense to users, from 1 to 12.',
  'The loop 6, 7, 8, 9, 6 can be taken any number of times: the text puts no limit on rejected cash. So there are <b>infinitely many</b> complete paths, and complete path coverage is impossible.',
  'A limit in the text bounds it, for example "after the cash is rejected three times, the kiosk returns the card and shows the welcome message". Then the paths can be counted, and the tester picks scenarios from them (specified path coverage), choosing them so that every edge is still covered.'
 ],
 why:'Infinitely many: the rejected-cash loop has no limit. A limit in the text (say three tries) makes them finite.'},

{id:'B-fin-5-usecase-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Write a test case for the path <code>[1, 2, 4, 5, 6, 7, 8, 9, 6, 7, 8, 10, 11, 12]</code>: its inputs and its expected result.</p>',
 steps:[
  'Walk the path and read an input from each guard and each rider step: a valid card (2 → 4), an amount (5), cash that is rejected (8 → 9), then cash that is accepted (8 → 10).',
  'The values are illustrative: a valid card with a balance of 20, the amount 50, a torn note first, then a good 50 note.',
  'The expected result comes from the use case text, not the graph: the torn note is returned, the balance becomes 70, a receipt is printed, and the welcome message shows.',
  '<b>Inputs</b>: valid card (balance 20), amount 50, a rejected note, then an accepted 50 note. <b>Expected</b>: the first note returned, balance 70, a receipt, the welcome message.'
 ],
 why:'Valid card, amount 50, one rejected note then an accepted one; expected: note returned, balance raised by 50, receipt, welcome message.'}
);
