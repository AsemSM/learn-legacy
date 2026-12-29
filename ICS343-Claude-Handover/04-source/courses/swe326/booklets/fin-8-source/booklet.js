/* Timed problem (not in the book): logic coverage on source code, owner: final. Recipe slide final:source-code.
   Keys checked by courses/swe326/final/_verify/keys.js (test-logic det and evalRow, and a run of grade on the key inputs). */
BOOKLET={
 title:'Timed problem 8: a grading method (20 minutes)',
 intro:'Not in the book. A short method with three decisions and an internal variable: extract the predicates and their reachability, express the internal variable through the inputs, then solve CACC rows backward into inputs.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  label:'The problem', hint:'the code, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'code', title:'Code', name:'Grade.java', start:1, nums:true, code:
'public static char grade (int score, boolean late, int bonus)\n'+
'{\n'+
'   if (score < 0)\n'+
'      return \'X\';\n'+
'   int total = score + bonus;\n'+
'   if (late)\n'+
'      total = total - 10;\n'+
'   if (total >= 90 && !late || bonus > 5)\n'+
'      return \'A\';\n'+
'   return \'B\';\n'+
'}'}
  ],
  after:'<p class="muted">In Java, && binds tighter than ||, so line 8 reads ((total >= 90) && !late) || (bonus > 5). Booleans are typed as 1 (true) and 0 (false).</p>'
 }
};
