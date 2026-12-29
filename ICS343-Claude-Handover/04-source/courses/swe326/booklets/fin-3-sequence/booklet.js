/* Timed problem (not in the book): a FileADT client checked statically and dynamically, owner: final. Recipe slide
   final:sequencing. Keys checked by courses/swe326/final/_verify/keys.js (a rule search over the simple paths of the graph). */
BOOKLET={
 title:'Timed problem 3: a file client and the six rules (15 minutes)',
 intro:'Not in the book. A method that writes two files through FileADT. Draw its graph with the calls on the nodes, list the paths that break the rules, and give a test that takes one.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  label:'The problem', hint:'the code and the six rules, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'code', title:'Client', name:'export.java', start:1, nums:true, nodes:'line', code:
'f.open ("a.txt");\n'+
'while (more ())\n'+
'   f.write (next ());\n'+
'if (done)\n'+
'   f.close ();\n'+
'f.open ("b.txt");\n'+
'f.write ("end");\n'+
'f.close ();'},
   {kind:'text', title:'The six rules', html:'<ol><li>An open(f) must be executed before every write(t)</li><li>An open(f) must be executed before every close()</li><li>A write(t) must not be executed after a close() unless an open(f) appears in between</li><li>A write(t) should be executed before every close()</li><li>A close() must not be executed after a close() unless an open(f) appears in between</li><li>An open(f) must not be executed after an open(f) unless a close() appears in between</li></ol>'}
  ],
  after:'<p class="muted">Node numbers are line numbers. Line 2, the while loop, is one node: its test runs every time round. more () says whether items are left; done is a flag set before this code runs.</p>',
  graph:{nodes:['1','2','3','4','5','6','7','8'], edges:'1-2, 2-3, 3-2, 2-4, 4-5, 4-6, 5-6, 6-7, 7-8', initial:['1'], final:['8'],
   label:{'1':'open(f)','3':'write(t)','5':'close()','6':'open(f)','7':'write(t)','8':'close()'},
   pos:{'1':[0,0],'2':[0,70],'3':[80,70],'4':[0,140],'5':[80,190],'6':[0,240],'7':[0,310],'8':[0,380]}}
 }
};
