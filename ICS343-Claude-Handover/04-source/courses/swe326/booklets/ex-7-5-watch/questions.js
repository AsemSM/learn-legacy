/* Parts of the Watch FSM set, one item each; every item from:'new' (not a numbered book exercise). Keys checked in
   courses/swe326/ch8/_verify/keys.js. */
QB.push(
{id:'B-ex-7-5-watch-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List the class variables of Watch. Which of them are state variables for the FSM, and which do you leave out? What replaces the three Time objects?</p>',
 steps:[
  'Read the fields at the top of Watch: NEXT, UP, DOWN, TIME, STOPWATCH, ALARM, mode, and the three Time objects watch, stopwatch and alarm.',
  'Split them into constants and non-constants. The six <code>static final</code> ints are constants: they are just names for values (the buttons and the modes), so they never change and do not define a state. Leave them out.',
  'The non-constants are mode and the three Time objects. A Time object holds two ints, hour and minute; replace each object by those two variables, read together as one time.',
  '<b>State variables:</b> mode, watch (hour and minute), stopwatch (hour and minute), alarm (hour and minute). <b>Left out:</b> NEXT, UP, DOWN, TIME, STOPWATCH, ALARM.'
 ],
 why:'mode plus the three times (each hour and minute); the six constants are left out.'},

{id:'B-ex-7-5-watch-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Group the values of one time into ranges that the code treats alike, and count the states: first with all four state variables, then using the fact that only the current mode\'s time matters.</p>',
 steps:[
  'Without grouping, each time has 24 × 60 = 1440 values, so 1440 × 1440 × 1440 × 3 = 8,957,952,000 states. Far too many to draw.',
  'Look at what changeTime treats specially: the hour rolls over between 12 and 1. So 12:00 stands alone, the rest of the 12 o\'clock hour (12:01..12:59) is one group, and 01:00..11:59 is the other. Three groups per time.',
  'With mode (3 values) and three times (3 groups each): 3 × 3 × 3 × 3 = <b>81 states</b>.',
  'In mode TIME only the watch is shown and changed; the stopwatch and alarm do not matter there. So a state is one mode with one group of its own time: 3 + 3 + 3 = <b>9 states</b>.'
 ],
 why:'Groups 12:00, 12:01..12:59, 01:00..11:59; 3 × 3 × 3 × 3 = 81, and 3 + 3 + 3 = 9 when only the current mode\'s time matters.'},

{id:'B-ex-7-5-watch-3', part:'c', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p>Draw the three states of the TIME mode, <code>T0</code> (12:00), <code>T1</code> (12:01..12:59) and <code>T2</code> (01:00..11:59), with their up and down transitions. Leave out self-loops.</p>',
 a:{graph:'set', names:['T0','T1','T2'], numbered:true, marks:false, typeHint:'T0-T1, T1-T0, ...'},
 steps:[
  'Method: take each state and each button, run changeTime on the value at the edge of the state\'s range, and see which group the new time falls in. Three states, two buttons: six cases.',
  'T0, 12:00. Up: 12:01, in T1. Down: minute becomes 59 and hour 11, so 11:59, in T2. Edges T0 → T1 (up) and T0 → T2 (down).',
  'T1, 12:01..12:59. Up from 12:59: minute 60 becomes 0, hour 13 becomes 1, so 01:00, in T2. Down from 12:01: 12:00, in T0. Edges T1 → T2 (up) and T1 → T0 (down). Every other value stays inside T1: a self-loop, left out here.',
  'T2, 01:00..11:59. Up from 11:59: hour 12, minute 0, so 12:00, in T0. Down from 01:00: minute 59, hour 0 becomes 12, so 12:59, in T1. Edges T2 → T0 (up) and T2 → T1 (down).',
  {html:'Six transitions: every pair of states is joined both ways, up one way round the cycle T0, T1, T2 and down the other.', fig:{graph:'set'}}
 ],
 why:'up: T0→T1, T1→T2, T2→T0; down: T0→T2, T2→T1, T1→T0.'},

{id:'B-ex-7-5-watch-4', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Now add doTransition\'s next button to the 9-state FSM. How many next transitions leave each state, where do they go, and how many transitions does the FSM have in all (without self-loops)?</p>',
 steps:[
  'doTransition on NEXT changes only mode: TIME to STOPWATCH, STOPWATCH to ALARM, ALARM to TIME. It never calls changeTime.',
  'From mode = TIME, watch = 12:00, next leads to mode = STOPWATCH. Which of its three states depends on the stopwatch\'s time, which a TIME state does not record. So all three are possible: three next transitions.',
  'The same holds for every state: 9 states × 3 next transitions = 27. This is nondeterminism in the model; the code is deterministic, because the real stopwatch value decides.',
  'Up and down: 6 transitions per mode, from part (c), times 3 modes = 18. <b>In all 18 + 27 = 45 transitions</b>, 3 next transitions leaving each state.'
 ],
 why:'Three next transitions per state, to every state of the next mode: 27; plus 18 up and down: 45.'},

{id:'B-ex-7-5-watch-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>A test path in the TIME row is [T0, T1, T2]. Map it to actual calls on a Watch in mode TIME whose watch reads 12:00. How many calls of <code>doTransition(UP)</code> does it take?</p>',
 steps:[
  'The FSM names a transition up; the program needs <code>doTransition(UP)</code> with mode = TIME. Mapping test paths to real inputs is one of the costs of FSM testing.',
  'T0 to T1: one call takes 12:00 to 12:01.',
  'T1 to T2: the edge leaves T1 only from 12:59, so the test must first walk through the range: 12:01 to 12:59 is 58 more calls, and one more call reaches 01:00.',
  '<b>60 calls</b> of <code>doTransition(UP)</code>: 1 + 58 + 1. The FSM shows two transitions, but the program needs 60 inputs to take them.'
 ],
 why:'60 calls: 1 to reach 12:01, 58 to reach 12:59, 1 to reach 01:00.'}
);
