/* Mock final 2, part 3 (not in the book): the second, harder example. Coupling du-pairs across a call with three parameters
   and three returns (ch7), then two change questions. Keys checked by courses/swe326/final/_verify/mocks.js (test-graph
   coupling before and after the change, runs of bill () over many inputs for the tours, the minimum test count, infeasibility). */
BOOKLET={
 title:'Mock final 2, part 3: bill and charge, and two changes (written, about 30 minutes)',
 intro:'Part 3 of Mock final 2, the harder second example. Two methods and one call with three values passed and three ways back: find the coupling du-pairs and the fewest tests for All-Coupling-Use, then answer what each of two edits does to the test requirements.',
 booklet:{
  system:'test-practice', group:'Mock finals: written parts', chapter:'final', chip:'Mock final', unit:'part',
  label:'The example', hint:'the code, kept open',
  ex:'Mock final 2, written for this course', key:'here',
  views:[
   {kind:'code', title:'Billing.java', name:'Billing.java', start:1, nums:true, code:
'public static int bill (int units, boolean senior) {\n'+
'   int rate = 4;\n'+
'   if (senior)\n'+
'      rate = 3;\n'+
'   int base = 10;\n'+
'   int amount = charge (units, rate, base);\n'+
'   if (amount > 200)\n'+
'      amount = 200;\n'+
'   return amount;\n'+
'}\n'+
'public static int charge (int u, int r, int b) {\n'+
'   int c = b;\n'+
'   if (u > 0)\n'+
'      c = b + u * r;\n'+
'   if (u > 50)\n'+
'      c = c + 2 * (u - 50);\n'+
'   return c;\n'+
'}'}
  ],
  after:'<p class="muted">Node numbers are line numbers; a method\'s parameters are defined on its first line. Write a coupling du-pair as (unit, variable, line) → (unit, variable, line).</p>'
 }
};
