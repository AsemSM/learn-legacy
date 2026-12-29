/* Generated set: every item from:'new'. Keys checked in courses/swe326/ch8/_verify/keys.js. */
QB.push(
{id:'B-ex-7-5-client-1', part:'a', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p>Draw the control flow graph of the client, with one node per line, and write beside each node the FileADT call it makes.</p>',
 a:{graph:'set', names:'set', numbered:true, marks:true, typeHint:'1-2, 2-3, ...', finalWhy:'The method ends after the close() at line 7.'},
 steps:[
  'One node per line: 1 opens, 2 tests header, 3 writes, 4 closes, 5 is the loop test, 6 writes, 7 closes.',
  'Edges follow the control flow: 1 → 2; the if gives 2 → 3 (header true) and 2 → 4 (false); 3 → 4; then 4 → 5.',
  'The loop: 5 → 6 enters the body, 6 → 5 goes round again, and 5 → 7 leaves it.',
  {html:'Initial node 1, final node 7. Beside the nodes: open(f) at 1, write(t) at 3 and 6, close() at 4 and 7.', fig:{graph:'set'}}
 ],
 why:'Edges 1-2, 2-3, 2-4, 3-4, 4-5, 5-6, 6-5, 5-7; open at 1, write at 3 and 6, close at 4 and 7.'},

{id:'B-ex-7-5-client-2',imp:1,keyWhy:'Static check of must sequencing rules on a graph, the ch8 written task.', part:'b', kind:'tp-paths', from:'new', ansFrom:'ours',
 prompt:'<p>Check the graph statically. List every simple path that violates a <b>must</b> rule (rules 1, 2, 3, 5 and 6).</p>',
 a:{boxes:[{label:'Violating paths', paths:[['4','5','6'],['4','5','7']], rows:3, ph:'[4, 5, 6]\n...'}]},
 steps:[
  'Rules 1 and 2 ask for a path to a write() or close() that misses an open(). Node 1, the only initial node, is the open, so there is none.',
  'Rule 3: a path from a close() to a write() with no open() between. From the close at 4: [4, 5, 6]. The close at 7 has no way out.',
  'Rule 5: a path from a close() to a close() with no open() between. From 4: [4, 5, 7].',
  'Rule 6: from the open at 1 to another open: there is no other open, so none.',
  {html:'<b>[4, 5, 6]</b> breaks rule 3 and <b>[4, 5, 7]</b> breaks rule 5.', fig:{graph:'set', hl:{nodes:['4','5','6','7'], edges:[['4','5'],['5','6'],['5','7']]}}}
 ],
 why:'[4, 5, 6] (rule 3) and [4, 5, 7] (rule 5).'},

{id:'B-ex-7-5-client-3', part:'c', kind:'tp-paths', from:'new', ansFrom:'ours',
 prompt:'<p>List every simple path that violates the <b>should</b> rule (rule 4: a write(t) should be executed before every close()).</p>',
 a:{boxes:[{label:'Violating paths', paths:[['1','2','4'],['1','2','4','5','7']], rows:3, ph:'[1, 2, ...]'}]},
 steps:[
  'Rule 4 becomes: a path from an open() to a close() that goes through no write(), a write-clear path.',
  'From the open at 1 to the close at 4: [1, 2, 3, 4] passes the write at 3; [1, 2, 4] does not.',
  'From 1 to the close at 7, every path passes node 4, which is a close, not a write. So [1, 2, 4, 5, 7], with the loop skipped, is write-clear too; [1, 2, 3, 4, 5, 7] and any path through 6 are not.',
  {html:'<b>[1, 2, 4]</b> and <b>[1, 2, 4, 5, 7]</b>. When header is false the file is opened and closed with nothing written: a potential fault, not necessarily a failure.', fig:{graph:'set', hl:{path:['1','2','4','5','7']}}}
 ],
 why:'[1, 2, 4] and [1, 2, 4, 5, 7].'},

{id:'B-ex-7-5-client-4', part:'d', kind:'tp-inputs', from:'new', ansFrom:'ours',
 prompt:'<p>Dynamic checking turns [1, 2, 4] into a test requirement. Give a test that meets it: a value for header (1 for true, 0 for false) and the number of lines.</p>',
 a:{params:['header','lines'], call:'saveLog', key:[0,0], goal:{tours:['1','2','4']},
    run:function(h,n){if(h!==0&&h!==1)return {path:[],note:'header must be 1 or 0.'};if(n<0||n!==Math.floor(n))return {path:[],note:'The number of lines is a whole number, 0 or more.'};
      var p=['1','2'];if(h===1)p.push('3');p.push('4','5');for(var i=0;i<n;i++)p.push('6','5');p.push('7');return {path:p}}},
 steps:[
  'The requirement [1, 2, 4] goes straight from the if at 2 to the close at 4, so header must be false.',
  'The number of lines does not matter for this requirement: the loop comes after node 4.',
  '<b>header = false</b> (0), any number of lines, for example 0. The run is [1, 2, 4, 5, 7]: it meets the requirement, so this test reveals the potential fault.'
 ],
 why:'header false, any number of lines, e.g. (0, 0).'},

{id:'B-ex-7-5-client-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Could any of the must violations from part (b) be infeasible? What does that say about this client?</p>',
 steps:[
  'Every run passes the close at 4 and then the loop test at 5, whatever the inputs.',
  'If lines is not empty, the run goes 4, 5, 6: [4, 5, 6] is taken, a write after a close. If lines is empty, the run goes 4, 5, 7: [4, 5, 7] is taken, a second close.',
  'So both violations are feasible, and every single run takes one of them. This client has a fault that any test reveals. The close() at line 4 does not belong there.'
 ],
 why:'Both are feasible, and every run breaks rule 3 or rule 5: the close() at line 4 is a fault.'}
);
