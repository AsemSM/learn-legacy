/* Generated set (not in the book): a FileADT client, checked statically and dynamically. Owner: ch8.
   The slides teach static and dynamic checking on two client graphs, but no 7.5 exercise asks for it, so this set
   practises it on new code. Keys checked in courses/swe326/ch8/_verify/keys.js (same path search as the slides' model). */
BOOKLET={
 title:'A FileADT client, one step further: find the violations',
 intro:'Not in the book. A short method that uses FileADT: draw its graph with the calls on the nodes, list the paths that break the sequencing constraints, and give a test that runs one.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch8', chip:'Generated set', unit:'part',
  label:'The client', hint:'the code and the six rules, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'code', title:'Client', name:'saveLog.java', start:1, nums:true, nodes:'line', code:
'f.open ("log.txt");\n'+
'if (header)\n'+
'   f.write ("LOG");\n'+
'f.close ();\n'+
'for (int i = 0; i < lines.length; i++)\n'+
'   f.write (lines[i]);\n'+
'f.close ();'},
   {kind:'text', title:'The six rules', html:'<ol><li>An open(f) must be executed before every write(t)</li><li>An open(f) must be executed before every close()</li><li>A write(t) must not be executed after a close() unless an open(f) appears in between</li><li>A write(t) should be executed before every close()</li><li>A close() must not be executed after a close() unless an open(f) appears in between</li><li>An open(f) must not be executed after an open(f) unless a close() appears in between</li></ol>'}
  ],
  after:'<p class="muted">Node numbers are line numbers. Line 5, the for loop, is one node: its start runs once on the way in, and its test runs every time round.</p>',
  graph:{nodes:['1','2','3','4','5','6','7'], edges:'1-2, 2-3, 2-4, 3-4, 4-5, 5-6, 6-5, 5-7', initial:['1'], final:['7'],
   label:{'1':'open(f)','3':'write(t)','4':'close()','6':'write(t)','7':'close()'},
   pos:{'1':[0,0],'2':[0,70],'3':[60,130],'4':[0,190],'5':[0,260],'6':[70,320],'7':[0,340]}}
 }
};
