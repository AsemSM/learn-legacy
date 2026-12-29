/* Generated set (not in the book), from book exercise 7.4 Q4 (Ammann and Offutt, 2nd ed., page 177), trash() and takeOut(). The authors' key is
   instructor-only, so the key is worked out here: pairs by the test-graph coupling engine (engine.test.js, 8 pairs), runs
   by the test-logic trash twin (x = 0, 4, 6 give (m, n) = (0, 0), (4, 16), (4, 12); no x runs lines 9 and 23 together). */
BOOKLET={
 title:'Exercise 7.4, question 4, one step further',
 intro:'Not in the book: a follow-up to exercise 7.4 Q4. Give an input for one pair at a time, then change one line and see which pairs survive.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch7', chip:'Generated set', unit:'part',
  label:'The exercise', hint:'the two methods, kept open',
  ex:'Generated from book exercise 7.4, question 4', key:'here',
  views:[
   {kind:'code', title:'Code', name:'trash.java', start:1, nums:true, nodes:'line',
    code:
'public void trash (int x)\n'+
'{\n'+
'  int m, n;\n'+
'\n'+
'  m = 0;\n'+
'  if (x > 0)\n'+
'     m = 4;\n'+
'  if (x > 5)\n'+
'     n = 3*m;\n'+
'  else\n'+
'     n = 4*m;\n'+
'  int o = takeOut (m, n);\n'+
'  System.out.println ("o is: " + o);\n'+
'}\n'+
'public int takeOut (int a, int b)\n'+
'{\n'+
'  int d, e;\n'+
'\n'+
'  d = 42*a;\n'+
'  if (a > 0)\n'+
'     e = 2*b+d;\n'+
'  else\n'+
'     e = b+d;\n'+
'  return (e);\n'+
'}'}
  ],
  after:'<p class="muted">The book prints the two methods side by side; the listing runs them one after the other with the same line numbers.</p>',
  /* the CFG of trash, nodes numbered by line */
  graph:{nodes:['1','5','6','7','8','9','11','12','13'], edges:'1-5, 5-6, 6-7, 6-8, 7-8, 8-9, 8-11, 9-12, 11-12, 12-13', initial:['1'], final:['13'],
   pos:{1:[1,0],5:[1,1],6:[1,2],7:[2,3],8:[1,4],9:[0,5],11:[2,5],12:[1,6],13:[1,7]}}
 }
};
