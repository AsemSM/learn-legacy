/* Mock final 1, part 2 (not in the book): one worked example, the Locker class, and three big tasks across the final's
   written material: coupling (ch7), an FSM from state variables (ch8), logic coverage with rows the class rules out (ch11, ch12).
   Keys checked by courses/swe326/final/_verify/mocks.js (test-graph coupling, a run of the class for the FSM and the rows,
   a shortest covering walk, test-logic det and pairs). */
BOOKLET={
 title:'Mock final 1, part 2: the Locker (written, about 80 minutes)',
 intro:'Part 2 of Mock final 1. One example, three big tasks, the way the professor builds the written part: coupling between unlock and check, the class as a finite state machine, and the predicate on line 20. Work on paper, then open the worked solution step by step. Part 1 is the timed paper under Mock finals; part 3 is the second example.',
 booklet:{
  system:'test-practice', group:'Mock finals: written parts', chapter:'final', chip:'Mock final', unit:'part',
  groupLine:'The written half of each mock final: one example with three or four big tasks, then a second, harder example with a change question. Work on paper against the clock, then compare step by step.',
  label:'The example', hint:'the code, kept open',
  ex:'Mock final 1, written for this course', key:'here',
  views:[
   {kind:'code', title:'Locker.java', name:'Locker.java', start:1, nums:true, code:
'public class Locker {\n'+
'   private boolean open = true;\n'+
'   private boolean locked = false;\n'+
'   private int tries = 0;\n'+
'   public void close () {\n'+
'      if (!locked)\n'+
'         open = false;\n'+
'   }\n'+
'   public void openDoor () {\n'+
'      if (!locked)\n'+
'         open = true;\n'+
'   }\n'+
'   public void lock () {\n'+
'      if (!open)\n'+
'         locked = true;\n'+
'   }\n'+
'   public boolean unlock (int code, boolean master) {\n'+
'      int left = 3 - tries;\n'+
'      boolean ok = check (code, left);\n'+
'      if (locked && ok || master && tries < 3) {\n'+
'         locked = false;\n'+
'         tries = 0;\n'+
'         return true;\n'+
'      }\n'+
'      if (locked && tries < 3)\n'+
'         tries = tries + 1;\n'+
'      return false;\n'+
'   }\n'+
'   private boolean check (int c, int n) {\n'+
'      boolean good = (c == 4321);\n'+
'      if (n <= 0)\n'+
'         good = false;\n'+
'      return good;\n'+
'   }\n'+
'}'}
  ],
  after:'<p class="muted">A new Locker is open, unlocked, with tries 0. The right code is 4321; "a bad code" means any other number. Node numbers are line numbers; a method\'s parameters are defined on its first line. Truth table rows are numbered from 1 (every clause true) in the usual order, the first clause changing slowest.</p>',
  graph:{nodes:['Open','Closed','L0','L1','L2','L3'],
   edges:'Open-Closed, Closed-Open, Closed-L0, L0-Closed, L0-L1, L1-Closed, L1-L2, L2-Closed, L2-L3',
   initial:['Open'], final:[],
   label:{Open:'open, unlocked',Closed:'closed, unlocked',L0:'locked, tries 0',L1:'locked, tries 1',L2:'locked, tries 2',L3:'locked, tries 3'},
   pos:{Open:[0,0],Closed:[0,1],L0:[1,1],L1:[2,1],L2:[3,1],L3:[4,1]}}
 }
};
