/* TLDEMO 1 Chapter 1: a throwaway chapter that shows every test-logic figure once (systems/test-logic/README.md). */
var LESSON={name:"Logic lab",
  sections:['Start','Predicates','Code'],
  keyPoints:['A clause determines p when flipping it flips p.','GACC, CACC and RACC differ in what they ask of the minor clauses.','A trace shows which lines run and what each clause is.'],
  reading:'Demo only'};

S.push(
{id:'start',s:0,t:"TLDEMO 1 · Chapter 1",h:"Logic lab",hero:true,
 idea:'<p>Every figure of the logic coverage system, once, on the professor\'s examples.</p>'},

{id:'flip',s:1,t:'Determination',h:'Flip the major clause and watch p',
 idea:'<p>Fix the minor clauses, then compare p for a = true and a = false. When the two values differ, a determines p.</p>',
 b:'<div id="ch1-flip"></div>',after:'ch1_flip',key:'a determines p when flipping a flips p.'},

{id:'truth-table',s:1,t:'Truth table',h:'Where does a determine p?',
 idea:'<p>Rows are numbered from 1, all true first. Pick a major clause to light the rows where it determines p.</p>',
 b:'<div id="ch1-tt"></div>',after:'ch1_tt',key:'p_a = b or c: rows 1, 2, 3, 5, 6, 7.'},

{id:'xor-steps',s:1,t:'p_c by XOR',h:'The extra subtle example',
 idea:'<p>Replace b by true and by false, join the two with exclusive or, and simplify one law at a time.</p>',
 b:'<div id="ch1-xor"></div>',after:'ch1_xor',key:'p_b = a and not c.'},

{id:'comparator',s:1,t:'One pair',h:'Is this pair allowed?',
 idea:'<p>Two rows make a pair for the major clause when the four checks hold; which checks hold decides GACC, CACC or RACC.</p>',
 b:'<div id="ch1-cmp"></div>',after:'ch1_cmp',key:'Rows 3 and 8: GACC and CACC, not RACC.'},

{id:'pair-matrix',s:1,t:'All pairs',h:'GACC, CACC and RACC side by side',
 idea:'<p>Each cell is a pair of a row where a is true with a row where a is false. Switch the criterion to see which pairs stay.</p>',
 b:'<div id="ch1-pm"></div>',after:'ch1_pm',key:'a and (b or c): 9, 9, 3 pairs. a iff (b and c): 16, 10, 4.'},

{id:'thermostat',s:2,t:'Thermostat',h:'From inputs to clause values',
 idea:'<p>Change an input and the listing shows which lines run, with the four clauses of the predicate on lines 28 to 30.</p>',
 b:'<div id="ch1-th"></div>',after:'ch1_th',key:'The PC true test makes all four clauses true.'},

{id:'trash',s:2,t:'trash and takeOut',h:'Values passed to the callee',
 idea:'<p>x decides m and n in trash(); takeOut() receives them as a and b.</p>',
 b:'<div id="ch1-trash"></div>',after:'ch1_trash',key:'x = 0, 4, 6 give (m, n) = (0, 0), (4, 16), (4, 12).'},

{id:'finish',s:2,t:'Finish',finish:true}
);
