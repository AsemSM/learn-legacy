/* Mock final 2, part 2 (not in the book): one worked example, a library kiosk specification, and three big tasks: the use case
   graph and its tests (ch9), sequencing constraints on a client (ch8), and the lending rule as a predicate (ch11).
   Keys checked by courses/swe326/final/_verify/mocks.js (test-graph minimumSize and satisfies, a path count, a rule check over
   paths and runs of the client, test-logic det and pairs, a search for the smallest CACC row set). */
BOOKLET={
 title:'Mock final 2, part 2: the library kiosk (written, about 80 minutes)',
 intro:'Part 2 of Mock final 2. One specification, three big tasks: the use case as an activity graph with its tests and scenarios, the kiosk\'s sequencing rules checked on a client, and the lending rule L as a predicate. Work on paper, then open the worked solution step by step. Part 1 is the timed paper under Mock finals; part 3 is the second example.',
 booklet:{
  system:'test-practice', group:'Mock finals: written parts', chapter:'final', chip:'Mock final', unit:'part',
  label:'The example', hint:'the specification, kept open',
  ex:'Mock final 2, written for this course', key:'here',
  views:[
   {kind:'text', title:'Use case', html:
    '<p><b>Use Case Name:</b> Borrow Books. <b>Summary:</b> A member borrows books at a self-service kiosk. <b>Actor:</b> Member. <b>Precondition:</b> The kiosk shows its welcome screen.</p>'+
    '<p><b>Description:</b></p><ol><li>Member scans the library card.</li><li>If the card is valid, the kiosk shows the member\'s loans.</li><li>Member places a book on the pad.</li>'+
    '<li>If rule L allows the loan, the kiosk adds the book to the loan list.</li><li>Member places another book (back to step 3) or presses Finish.</li><li>Kiosk prints a receipt.</li><li>Kiosk shows the welcome screen.</li></ol>'+
    '<p><b>Alternatives:</b></p><ul><li>If the card is not valid, the kiosk shows an error and then the welcome screen.</li>'+
    '<li>If rule L refuses the loan, the kiosk shows "Not allowed", and the run goes on at step 5.</li></ul>'+
    '<p><b>Rule L:</b> the kiosk lends the book when the member\'s fees are paid (a), the member has fewer than 3 overdue books (b), and either the book is not reserved (c stands for "the book is reserved") or the member is staff (d).</p>'+
    '<p><b>Postcondition:</b> The allowed books are on the member\'s loan list.</p>'},
   {kind:'code', title:'Client', name:'Checkout.java', start:1, nums:true, nodes:'line', code:
'if (card != null)\n'+
'   k.scanCard ();\n'+
'for (Book b : pile)\n'+
'   k.addBook (b);\n'+
'k.finish ();\n'+
'if (late != null)\n'+
'   k.addBook (late);\n'+
'k.finish ();'},
   {kind:'text', title:'The four rules', html:'<p>The kiosk class has three methods: scanCard (), addBook (b) and finish (). Its sequencing constraints:</p><ol><li>A scanCard () must be executed before every addBook (b).</li><li>A scanCard () must be executed before every finish ().</li><li>An addBook (b) must not be executed after a finish () unless a scanCard () appears in between.</li><li>A finish () should not be executed after a finish () unless an addBook (b) appears in between.</li></ol>'}
  ],
  after:'<p class="muted">Use case graph: number the nodes in reading order, one per step or decision, as the solution of part (a) does. Client graph: node numbers are line numbers, and line 3, the for loop, is one node. Rule L\'s truth table rows are numbered from 1 (a, b, c, d all true), a changing slowest.</p>',
  graph:{nodes:['1','2','3','4','5','6','7','8','9','10','11'],
   edges:'1-2, 2-4, 2-3, 3-11, 4-5, 5-6, 6-7, 6-8, 7-9, 8-9, 9-5, 9-10, 10-11',
   initial:['1'], final:['11'],
   label:{'1':'Scan Card','3':'Show Error','4':'Show Loans','5':'Place Book','7':'Add Book','8':'Not Allowed','10':'Print Receipt','11':'Show Welcome'},
   pos:{'1':[1,0],'2':[1,1],'3':[2,1],'4':[1,2],'5':[1,3],'6':[1,4],'7':[0,5],'8':[2,5],'9':[1,6],'10':[1,7],'11':[2,8]}}
 }
};
