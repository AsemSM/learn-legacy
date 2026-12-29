/* Timed problem (not in the book): a call graph from code, owner: final. Recipe slide final:call-graph.
   Keys checked by courses/swe326/final/_verify/keys.js (test-graph: test paths, NC and EC minimal sets, prime paths). */
BOOKLET={
 title:'Timed problem 1: a call graph (15 minutes)',
 intro:'Not in the book. Five methods that call each other and four tests: draw the call graph, trace the tests, pick minimal test sets, find the prime paths, and decide whether the one no test takes can be taken at all.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  groupLine:'One new problem per kind of written question on the final, timed like the exam. Work each part on paper, then check it or open the worked solution one step at a time.',
  label:'The problem', hint:'the code and the tests, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'code', title:'Code', name:'fragment', nums:false,
    nodes:{1:'g1',5:'g2',9:'g3',13:'g4',17:'g5'},
    code:
'public static void g1 (int x)\n'+
'{\n'+
'  if (x > 0) { g2 (x); } else { g3 (x); }\n'+
'}\n'+
'public static void g2 (int y)\n'+
'{\n'+
'  g4 (y - 1);\n'+
'}\n'+
'public static void g3 (int z)\n'+
'{\n'+
'  if (z == 0) { g4 (z); }\n'+
'}\n'+
'public static void g4 (int w)\n'+
'{\n'+
'  if (w > 5) { g5 (); }\n'+
'}\n'+
'public static void g5 () {...}'}
  ],
  testsTitle:'Use the following test inputs',
  tests:{
   t1:{call:'g1 (10)', path:['g1','g2','g4','g5']},
   t2:{call:'g1 (3)', path:['g1','g2','g4']},
   t3:{call:'g1 (0)', path:['g1','g3','g4']},
   t4:{call:'g1 (-2)', path:['g1','g3']}
  },
  graph:{nodes:['g1','g2','g3','g4','g5'], edges:'g1-g2, g1-g3, g2-g4, g3-g4, g4-g5', initial:['g1'], final:['g3','g4','g5'],
   pos:{g1:[1,0],g2:[0,1],g3:[2,1],g4:[1,2],g5:[1,3]}}
 }
};
