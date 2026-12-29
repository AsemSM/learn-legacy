/* Timed problem (not in the book): coupling du-pairs between price and cost, owner: final. Recipe slide final:coupling.
   Keys checked by courses/swe326/final/_verify/keys.js (test-graph coupling() on the two CFGs, and a run of the code). */
BOOKLET={
 title:'Timed problem 2: coupling between two methods (20 minutes)',
 intro:'Not in the book. price calls cost with two values and uses the result. Find the interface, the last-defs and first-uses, the coupling du-pairs, and inputs for All-Coupling-Use.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  label:'The problem', hint:'the code, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'code', title:'Code', name:'Shop.java', start:1, nums:true, code:
'public static int price (int qty, boolean member) {\n'+
'   int rate = 10;\n'+
'   if (member)\n'+
'      rate = 8;\n'+
'   int total = cost (qty, rate);\n'+
'   if (total > 100)\n'+
'      total = total - 5;\n'+
'   return total;\n'+
'}\n'+
'public static int cost (int n, int r) {\n'+
'   int c = n * r;\n'+
'   if (n > 20)\n'+
'      c = n * (r - 1);\n'+
'   return c;\n'+
'}'}
  ],
  after:'<p class="muted">Write a coupling du-pair as two triples, (unit, variable, line) → (unit, variable, line). The parameters of a method are defined on its first line.</p>'
 }
};
