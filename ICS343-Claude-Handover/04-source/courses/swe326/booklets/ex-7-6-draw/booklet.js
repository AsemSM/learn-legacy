/* Generated set (not in the book): draw and cover the activity graph of a new use case. Owner: ch9.
   The written final asks to turn a use case into its activity graph; the book's 7.6 exercise has the student write the use
   case too, so this set gives one ready-made (a library kiosk) to practise the drawing itself. Its loop is unbounded, the
   case the chapter mentions where scenarios come from domain knowledge. Keys checked in courses/swe326/ch9/_verify/keys.js. */
BOOKLET={
 title:'A library kiosk, one step further: draw its activity graph',
 intro:'Not in the book. A use case for borrowing books at a library kiosk: draw its activity graph, choose tests for edge coverage, choose scenarios when the paths never end, and write a test case.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch9', chip:'Generated set', unit:'part',
  label:'The use case', hint:'the use case text, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'text', title:'Use case', html:
    '<p><b>Use Case Name:</b> Borrow Book. <b>Summary:</b> A member borrows one or more books at the library kiosk. <b>Actor:</b> Library Member. <b>Precondition:</b> The kiosk shows its start screen.</p>'+
    '<p><b>Description:</b></p><ol><li>Member scans the library card.</li><li>If the system can recognize the card, it shows the member\'s name.</li><li>System checks whether the member owes fines.</li>'+
    '<li>If the member owes no fines, the system prompts the member to scan a book.</li><li>Member scans a book.</li><li>If the book is not reserved for another member, the system records the loan.</li>'+
    '<li>System asks whether the member wants another book.</li><li>If not, the system prints a receipt with the due dates.</li><li>System shows the start screen.</li></ol>'+
    '<p><b>Alternatives:</b></p><ul><li>If the card is not recognized, the system shows an error message and the start screen.</li><li>If the member owes fines, the system shows the amount owed and the start screen.</li>'+
    '<li>If the book is reserved for another member, the system shows a message, and the run goes on at step 7.</li><li>If the member wants another book, the system prompts for a book again (step 4).</li></ul>'+
    '<p><b>Postcondition:</b> The scanned books are on loan to the member.</p>'}
  ],
  after:'<p class="muted">Number the nodes in reading order of the text, as the chapter does for the ATM: 1 for the first step, then each new box or diamond as its sentence comes.</p>',
  testsTitle:'Candidate tests (paths of the worked graph)',
  tests:{
   t1:{call:'card not recognized', path:['1','2','3']},
   t2:{call:'fines owed', path:['1','2','4','5','6','7']},
   t3:{call:'one book, not reserved', path:['1','2','4','5','6','8','9','10','11','13','14','15','16']},
   t4:{call:'one book, reserved', path:['1','2','4','5','6','8','9','10','12','13','14','15','16']},
   t5:{call:'a reserved book, then a free one', path:['1','2','4','5','6','8','9','10','12','13','14','8','9','10','11','13','14','15','16']}
  },
  graph:{nodes:['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16'],
   edges:'1-2, 2-4, 2-3, 4-5, 5-6, 6-8, 6-7, 8-9, 9-10, 10-11, 10-12, 11-13, 12-13, 13-14, 14-8, 14-15, 15-16',
   initial:['1'], final:['3','7','16'],
   pos:{1:[1,0],2:[1,1],3:[2,1],4:[1,2],5:[1,3],6:[1,4],7:[2,4],8:[1,5],9:[1,6],10:[1,7],11:[1,8],12:[2,8],13:[1,9],14:[1,10],15:[1,11],16:[1,12]}}
 }
};
