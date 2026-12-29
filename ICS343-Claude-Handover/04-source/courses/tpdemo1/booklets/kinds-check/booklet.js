/* Demo only (private course): one part of each answer kind the 7.4 Q3 set does not use, on the slides' predicate
   a and (b or c) and a small graph. Used by the system's click-through test; not a book exercise. */
BOOKLET={
 title:'Answer kinds check',
 intro:'One part for each remaining answer kind: a formula, row pairs, an edge list and a test set with several right answers.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch7', chip:'Problem set', unit:'part', label:'The exercise', hint:'kept open',
  ex:'Demo set', key:'here',
  views:[{kind:'text', title:'Predicate', html:'<p>p = a \u2227 (b \u2228 c)</p><p>Rows are numbered as on the slides: row 1 is a = b = c = T, counting down in binary.</p>'},
         {kind:'graph', title:'Graph'}],
  graph:{nodes:['1','2','3','4'], edges:'1-2, 1-3, 2-4, 3-4', initial:['1'], final:['4']},
  tests:{t1:{call:'[1, 2, 4]', path:['1','2','4']}, t2:{call:'[1, 3, 4]', path:['1','3','4']}, t3:{call:'[1, 2, 4] again', path:['1','2','4']}}
 }
};
