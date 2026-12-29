QB.push(
{id:'B-kinds-check-1', part:'a', kind:'tp-formula', ansFrom:'ours', prompt:'<p>Give p<sub>a</sub>, the condition under which a determines p.</p>',
 a:{expr:'b or c', show:'b \u2228 c', lhs:'p_a', of:'a and (b or c)', major:'a'},
 steps:['p<sub>a</sub> = p<sub>a=true</sub> \u2295 p<sub>a=false</sub> = (b \u2228 c) \u2295 false.','= b \u2228 c.'], why:'p_a = b \u2228 c.'},
{id:'B-kinds-check-2', part:'b', kind:'tp-pairs', ansFrom:'ours', prompt:'<p>List every CACC pair for a.</p>',
 a:{pred:'a and (b or c)', clause:'a', crit:'CACC'},
 steps:['a determines p in rows 1, 2, 3 (a true) and 5, 6, 7 (a false).','Every true row pairs with every false row: 9 pairs.'], why:'(1,5) (1,6) (1,7) (2,5) (2,6) (2,7) (3,5) (3,6) (3,7).'},
{id:'B-kinds-check-3', part:'c', kind:'tp-pairs', ansFrom:'ours', prompt:'<p>Give one RACC pair for a.</p>',
 a:{pred:'a and (b or c)', clause:'a', crit:'RACC', all:false, pairs:[[1,5]]},
 steps:['RACC keeps b and c fixed: (1, 5), (2, 6) or (3, 7).'], why:'(1, 5), (2, 6) or (3, 7).'},
{id:'B-kinds-check-4', part:'d', kind:'tp-edges', ansFrom:'ours', prompt:'<p>List the edges of the graph.</p>',
 a:{graph:'set'}, steps:['1-2, 1-3, 2-4, 3-4.'], why:'1-2, 1-3, 2-4, 3-4.'},
{id:'B-kinds-check-5', part:'e', kind:'tp-tests', ansFrom:'ours', prompt:'<p>Find a minimal test set for Edge Coverage.</p>',
 a:{crit:'EC', minimal:true, keys:[['t1','t2']]}, steps:['t2 is needed for 1-3 and 3-4; t1 or t3 for 1-2 and 2-4.'], why:'{t1, t2} or {t2, t3}.'}
);
