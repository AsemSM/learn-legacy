/* Problem set: book exercise 7.6 Q1 (two ATM use cases, their scenarios and test cases). Owner: ch9.
   The authors' solution is "Instructor Solution Only", so the key is worked out here. The book asks one question in
   three sentences (construct the use cases and scenarios, think of two people, design test cases); the parts follow
   those three asks. The key's two graphs are drawn with the chapter's kit by courses/swe326/ch9/_verify/fill.js and
   checked (node and edge coverage, scenario counts) in courses/swe326/ch9/_verify/keys.js. */
BOOKLET={
 title:'Exercise 7.6, question 1: two ATM use cases',
 intro:'Write two use cases for two different ATM customers, draw their activity graphs, list their scenarios, and design a test case for each scenario. There are many good answers; the key shows one, built the way the chapter builds Withdraw Funds.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch9', chip:'Problem set', unit:'part',
  label:'The exercise', hint:'the question and the format of a use case, kept open',
  groupLine:'The book\'s exercises, worked on paper and checked step by step.',
  ex:'Book exercise 7.6, question 1', key:'here',
  views:[
   {kind:'text', title:'The exercise', html:
    '<p>Construct two separate use cases and use case scenarios for interactions with a bank Automated Teller Machine. Do not try to capture all the functionality of the ATM into one graph; think about two different people using the ATM and what each one might do.</p>'+
    '<p>Design test cases for your scenarios.</p>'},
   {kind:'text', title:'Use case format', html:
    '<p>Each use case is written in the same parts as Withdraw Funds:</p>'+
    '<ul><li><b>Use Case Name</b> and a one-line <b>Summary</b></li><li><b>Actor</b>: who uses the ATM</li><li><b>Precondition</b>: what holds before it starts</li>'+
    '<li><b>Description</b>: the numbered steps of the main run</li><li><b>Alternatives</b>: the choices and conditions that take a run off the main steps</li><li><b>Postcondition</b>: what holds after a successful run</li></ul>'+
    '<p>Then: steps become action states (boxes), alternatives become sequential branches (diamonds) with guards, and a scenario is a complete path through the graph that makes sense to users.</p>'}
  ]
 }
};
