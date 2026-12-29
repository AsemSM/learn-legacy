/* Timed problem (not in the book): an FSM from state variables, owner: final. Recipe slide final:fsm.
   Keys checked by courses/swe326/final/_verify/keys.js (the transitions computed by running the methods on every state;
   the covering call sequence checked for Edge Coverage by test-graph). */
BOOKLET={
 title:'Timed problem 4: a lamp as a finite state machine (15 minutes)',
 intro:'Not in the book. A small class with two fields and three methods. Find its states, draw its FSM, count the transitions per method, and write one call sequence that covers every transition.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  label:'The problem', hint:'the class, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'code', title:'Lamp', name:'Lamp.java', start:1, nums:true, code:
'public class Lamp {\n'+
'   private boolean on = false;  // lit or dark\n'+
'   private int level = 1;       // brightness: 1, 2 or 3\n'+
'\n'+
'   public void power () { on = !on; }\n'+
'   public void brighter () {\n'+
'      if (on && level < 3) level++;\n'+
'   }\n'+
'   public void reset () { level = 1; }\n'+
'}'}
  ],
  after:'<p class="muted">For the sketch pad, name a state by on and level: <code>Off1</code> is on = false, level = 1; <code>On3</code> is on = true, level = 3.</p>',
  graph:{nodes:['Off1','Off2','Off3','On1','On2','On3'],
   edges:'Off1-On1, On1-Off1, Off2-On2, On2-Off2, Off3-On3, On3-Off3, On1-On2, On2-On3, Off2-Off1, Off3-Off1, On2-On1, On3-On1',
   initial:['Off1'], final:[],
   label:{Off1:'off, 1',Off2:'off, 2',Off3:'off, 3',On1:'on, 1',On2:'on, 2',On3:'on, 3'},
   pos:{Off1:[0,0],Off2:[1,0],Off3:[2,0],On1:[0,1],On2:[1,1],On3:[2,1]}}
 }
};
