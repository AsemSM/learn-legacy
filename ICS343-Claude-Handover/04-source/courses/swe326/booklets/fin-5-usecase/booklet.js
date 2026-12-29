/* Timed problem (not in the book): a use case to an activity graph, its tests, scenarios and a test case, owner: final.
   Recipe slide final:use-case. Keys checked by courses/swe326/final/_verify/keys.js (test-graph minimumSize for NC and EC,
   satisfies and minimal for the worked sets). */
BOOKLET={
 title:'Timed problem 5: recharging a bus card (20 minutes)',
 intro:'Not in the book. A use case for adding money to a bus card at a kiosk: draw its activity graph, give test paths for node and edge coverage, say what happens to the scenarios, and write a test case.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  label:'The use case', hint:'the use case text, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'text', title:'Use case', html:
    '<p><b>Use Case Name:</b> Recharge Card. <b>Summary:</b> A rider adds money to a bus card at a kiosk. <b>Actor:</b> Rider. <b>Precondition:</b> The kiosk shows its welcome message.</p>'+
    '<p><b>Description:</b></p><ol><li>Rider places the card on the reader.</li><li>If the card is valid, the kiosk shows its balance.</li><li>Rider selects an amount.</li>'+
    '<li>Rider inserts cash.</li><li>If the cash is accepted, the kiosk adds the amount to the card.</li><li>Kiosk prints a receipt.</li><li>Kiosk shows the welcome message.</li></ol>'+
    '<p><b>Alternatives:</b></p><ul><li>If the card is not valid, the kiosk shows an error and then the welcome message.</li>'+
    '<li>If the rider removes the card instead of inserting cash, the kiosk shows the welcome message.</li>'+
    '<li>If the cash is rejected, the kiosk returns it and waits for cash again (step 4).</li></ul>'+
    '<p><b>Postcondition:</b> The card\'s balance has grown by the amount.</p>'}
  ],
  after:'<p class="muted">Number the nodes in reading order: 1 for the first step, then each new box or diamond as its sentence comes. Name the boxes by what the kiosk or the rider does.</p>',
  graph:{nodes:['1','2','3','4','5','6','7','8','9','10','11','12'],
   edges:'1-2, 2-4, 2-3, 3-12, 4-5, 5-6, 6-7, 6-12, 7-8, 8-10, 8-9, 9-6, 10-11, 11-12',
   initial:['1'], final:['12'],
   label:{'1':'Read Card','3':'Show Error','4':'Show Balance','5':'Select Amount','7':'Check Cash','9':'Return Cash','10':'Add Amount','11':'Print Receipt','12':'Show Welcome'},
   pos:{'1':[1,0],'2':[1,1],'3':[2,1],'4':[1,2],'5':[1,3],'6':[1,4],'7':[1,5],'8':[1,6],'9':[0,5],'10':[1,7],'11':[1,8],'12':[2,9]}}
 }
};
