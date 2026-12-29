/* Parts of exercise 7.5 Q2, one item each. Keys worked out here (authors' solution: instructor only). */
QB.push(
{id:'B-ex-7-5-2-1', part:'a', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>How many states are there?</p>',
 steps:[
  'A state is one value for each state variable, so multiply the number of values: partOfDay has 2 (Wake, Sleep) and temp has 2 (Low, High).',
  '2 × 2 = <b>4 states</b>: (Wake, Low), (Wake, High), (Sleep, Low), (Sleep, High). All four are reachable from the initial (Wake, Low) with advance and up.'
 ],
 why:'2 × 2 = 4.'},

{id:'B-ex-7-5-2-2', part:'b', kind:'tp-sketch', ansFrom:'ours',
 prompt:'<p>Draw and label the states (with variable values) and transitions (with method names). Notice that all of the methods are total, that is, their behaviors are defined for all possible inputs.</p>',
 a:{graph:'set', names:['WL','WH','SL','SH'], numbered:true, marks:true, typeHint:'WL-WH, WL-SL, WL-WL, ...',
    finalWhy:'A thermostat runs for ever, so no state is final.'},
 steps:[
  'Four states from part (a), each labelled with its two values. The initial state is (Wake, Low), marked with an arrow in.',
  'Total means every method is defined in every state, so every state has exactly three outgoing transitions: one for advance, one for up, one for down. 4 states × 3 methods = 12 transitions.',
  'advance changes only the part of day: Wake goes to Sleep and Sleep back to Wake, with temp unchanged. That gives WL ↔ SL and WH ↔ SH.',
  'up makes temp higher if possible: Low goes to High (WL → WH, SL → SH); at High it cannot go higher, so it stays, a self-loop on WH and on SH. down is the mirror: WH → WL, SH → SL, and self-loops on WL and SL.',
  {html:'The FSM: 4 states and 12 transitions, 4 of them self-loops. Label each edge with its method: advance on the vertical edges, up and down on the horizontal ones and the loops.', fig:{graph:'set'}}
 ],
 why:'advance: WL↔SL, WH↔SH. up: WL→WH, SL→SH, loops on WH, SH. down: WH→WL, SH→SL, loops on WL, SL.'},

{id:'B-ex-7-5-2-3', part:'c', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>A test case is simply a sequence of method calls. Provide a test set that satisfies Edge Coverage on your graph.</p>',
 steps:[
  'Edge Coverage needs all 12 transitions, self-loops included. Every test starts in (Wake, Low), since a new thermostat starts there.',
  'Build one long walk, taking each state\'s self-loop when you pass it and making sure each advance is used in both directions.',
  {html:'From WL: down (loop at WL), up (to WH), up (loop at WH), advance (to SH), up (loop at SH), down (to SL), down (loop at SL), advance (to WL), advance (to SL), up (to SH), advance (to WH), down (to WL).', fig:{graph:'set', hl:{path:['WL','WL','WH','WH','SH','SH','SL','SL','WL','SL','SH','WH','WL']}}},
  '<b>One test:</b> down, up, up, advance, up, down, down, advance, advance, up, advance, down. Its 12 calls take 12 different transitions, so it covers all of them. Several shorter sequences that together take all 12 transitions are equally correct.'
 ],
 why:'One test: down, up, up, advance, up, down, down, advance, advance, up, advance, down.'}
);
