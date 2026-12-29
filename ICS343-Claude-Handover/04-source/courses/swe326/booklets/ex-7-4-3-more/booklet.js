/* Generated set (not in the book), from book exercise 7.4 Q3 (Ammann and Offutt, 2nd ed.), the f1..f6 call graph. A generated follow-up lives in its own set
   (systems/test-practice/README.md). Key: the authors' solution (_src/solutions/sol-7_4.md), checked by the engine:
   paths traced by hand from the code, NC and EC sets by satisfies + minimal, prime paths by the engine's list. */
BOOKLET={
 title:'Exercise 7.4, question 3, one step further',
 intro:'Not in the book: a follow-up to exercise 7.4 Q3. Is the prime path the five tests miss feasible?',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch7', chip:'Generated set', unit:'part',
  groupLine:'The book\'s exercises, one per set: the exercise on the left, its parts on the right. Paper mode is on: work each part on paper, then check it or show the worked solution one step at a time.',
  label:'The exercise', hint:'the code and the tests, kept open',
  ex:'Generated from book exercise 7.4, question 3', key:'here',
  views:[
   {kind:'code', title:'Code', name:'fragment', nums:false,
    /* line (counted from 1 in this code) -> the node a click on it adds to the sketch */
    nodes:{1:'f1',5:'f2',9:'f3',13:'f4',14:'f5',15:'f6'},
    code:
'public static void f1 (int x, int y)\n'+
'{\n'+
'  if (x < y) { f2 (y); } else { f3 (y); };\n'+
'}\n'+
'public static void f2 (int a)\n'+
'{\n'+
'  if (a % 2 == 0) { f3 (2*a); };\n'+
'}\n'+
'public static void f3 (int b)\n'+
'{\n'+
'  if (b > 0) { f4(); } else { f5(); };\n'+
'}\n'+
'public static void f4() {... f6()....}\n'+
'public static void f5() {... f6()....}\n'+
'public static void f6() {...}'}
  ],
  testsTitle:'Use the following test inputs',
  tests:{
   t1:{call:'f1 (0, 0)', path:['f1','f3','f5','f6']},
   t2:{call:'f1 (1, 1)', path:['f1','f3','f4','f6']},
   t3:{call:'f1 (0, 1)', path:['f1','f2']},
   t4:{call:'f1 (3, 2)', path:['f1','f3','f4','f6']},
   t5:{call:'f1 (3, 4)', path:['f1','f2','f3','f4','f6']}
  },
  /* the worked call graph; pos is where the figure draws each node (columns, rows) */
  graph:{nodes:['f1','f2','f3','f4','f5','f6'], edges:'f1-f2, f1-f3, f2-f3, f3-f4, f3-f5, f4-f6, f5-f6', initial:['f1'], final:['f2','f6'],
   pos:{f1:[1,0],f2:[0,1],f3:[1,2],f4:[0,3],f5:[2,3],f6:[1,4]}}
 }
};
