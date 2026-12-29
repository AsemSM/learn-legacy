/* Timed problem 4, one item per part. Every item from:'new'; keys in courses/swe326/final/_verify/keys.js. */
QB.push(
{id:'B-fin-4-fsm-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Which are the state variables, what values can each take, and how many states does the FSM have?</p>',
 steps:[
  'State variables are the fields that keep a value between calls: <code>on</code> and <code>level</code>. There are no constants to drop.',
  '<code>on</code> takes 2 values, false and true. <code>level</code> takes 3 values: it starts at 1, <code>brighter</code> stops at 3, and <code>reset</code> sets 1.',
  'A state is one pair of values, so the count is the product: 2 × 3 = <b>6 states</b>. The initial state is (off, 1), the values of a new Lamp.'
 ],
 why:'on (2 values) and level (3 values): 6 states, initial (off, 1).'},

{id:'B-fin-4-fsm-2', part:'b', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p>Draw the FSM: every state, and every transition with the method that causes it. Leave out self-loops (calls that change nothing).</p>',
 a:{graph:'set', names:['Off1','Off2','Off3','On1','On2','On3'], numbered:true, marks:true, typeHint:'Off1-On1, On1-On2, ...',
    finalWhy:'A lamp has no last call, so no state is final.'},
 steps:[
  '<code>power</code> flips <code>on</code> and keeps <code>level</code>: each Off state goes to the On state with the same level, and back. 6 transitions.',
  '<code>brighter</code> changes something only when <code>on</code> is true and <code>level &lt; 3</code>: On1 → On2 and On2 → On3. In every Off state and in On3 it changes nothing (a self-loop, left out).',
  '<code>reset</code> sets <code>level</code> to 1: Off2 → Off1, Off3 → Off1, On2 → On1, On3 → On1. In Off1 and On1 it changes nothing.',
  {html:'6 states and 12 transitions, initial state Off1, no final state.', fig:{graph:'set'}}
 ],
 why:'power: Off1 ↔ On1, Off2 ↔ On2, Off3 ↔ On3; brighter: On1 → On2, On2 → On3; reset: Off2 → Off1, Off3 → Off1, On2 → On1, On3 → On1.'},

{id:'B-fin-4-fsm-3', part:'c', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Starting from a new Lamp, write one sequence of method calls that satisfies transition coverage.</p>',
 steps:[
  'Transition coverage is edge coverage on the FSM: all 12 transitions. A test is a sequence of calls from the initial state, Off1; you choose where it stops.',
  'Climb in the On row and come back: power, brighter, reset (Off1, On1, On2, On1), then brighter, power, power (On2, Off2, On2).',
  'Go to the top and flip there: brighter, power, power, reset, power (On3, Off3, On3, On1, Off1).',
  'What is left is reset from Off2 and Off3: power, brighter, power, reset (On1, On2, Off2, Off1), then power, brighter, brighter, power, reset (On1, On2, On3, Off3, Off1).',
  '<p>power, brighter, reset, brighter, power, power, brighter, power, power, reset, power, power, brighter, power, reset, power, brighter, brighter, power, reset: 20 calls, every transition at least once. Any sequence that takes all 12 counts.</p>'
 ],
 why:'One sequence of 20 calls, for example power, brighter, reset, brighter, power, power, brighter, power, power, reset, power, power, brighter, power, reset, power, brighter, brighter, power, reset.'}
);
