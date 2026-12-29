/* Mock final 1, part 3 (not in the book): the second, harder example. Logic coverage for source code (ch12) with an internal
   variable and short circuit, then a change question. Keys checked by courses/swe326/final/_verify/mocks.js (test-logic det and
   pairs, a search for the smallest CACC row set before and after the change, runs of days ()). */
BOOKLET={
 title:'Mock final 1, part 3: days (), and a change (written, about 30 minutes)',
 intro:'Part 3 of Mock final 1, the harder second example. One method with a predicate over an internal variable: reach it, find the determination conditions, pick the CACC rows, turn them into inputs, then answer what happens when one operator changes.',
 booklet:{
  system:'test-practice', group:'Mock finals: written parts', chapter:'final', chip:'Mock final', unit:'part',
  label:'The example', hint:'the code, kept open',
  ex:'Mock final 1, written for this course', key:'here',
  views:[
   {kind:'code', title:'Shipping.java', name:'Shipping.java', start:1, nums:true, code:
'public static int days (int weight, int dist, boolean express) {\n'+
'   if (weight <= 0)\n'+
'      return -1;\n'+
'   int zone = dist / 100;\n'+
'   if ((express || zone < 2) && weight <= 30)\n'+
'      return 1;\n'+
'   return 3 + zone;\n'+
'}'}
  ],
  after:'<p class="muted">days () returns the delivery time in days. / is integer division. Clauses of line 5, in order: a = <code>express</code>, b = <code>zone &lt; 2</code>, c = <code>weight &lt;= 30</code>. Truth table rows are numbered from 1 (a, b, c all true) to 8 (all false), a changing slowest.</p>'
 }
};
