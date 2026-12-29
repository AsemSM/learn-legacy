/* Problem set: book exercise 8.3 Q8, logic coverage of patternIndex(). Keys worked out here and run on the twin in
   courses/swe326/ch12/_verify/twins.js (asserts: ch12/_verify/keys_q8_q9.js). The book prints this listing without line
   numbers; the numbers here count from the method header, as the twin does. */
BOOKLET={
 title:'Exercise 8.3, question 8: logic coverage of patternIndex()',
 intro:'Find test inputs for patternIndex() that satisfy PC, CC, CoC and CACC on its four predicates, ensuring reachability, and give the expected result of each test. The authors keep this answer for instructors, so it is worked out here.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch12', chip:'Problem set', unit:'part',
  label:'The exercise', hint:'the code, kept open',
  ex:'Book exercise 8.3, question 8', key:'here',
  views:[
   {kind:'code', title:'Code', name:'patternIndex.java', start:1, nums:true,
    code:
'public static int patternIndex (String subject, String pattern)\n'+
'{\n'+
'   final int NOTFOUND = -1;\n'+
'   int  iSub = 0, rtnIndex = NOTFOUND;\n'+
'   boolean isPat  = false;\n'+
'   int subjectLen = subject.length();\n'+
'   int patternLen = pattern.length();\n'+
'\n'+
'   while (isPat == false && iSub + patternLen - 1 < subjectLen)\n'+
'   {\n'+
'      if (subject.charAt (iSub) == pattern.charAt (0))\n'+
'      {\n'+
'         rtnIndex = iSub; // Starting at zero\n'+
'         isPat = true;\n'+
'         for (int iPat = 1; iPat < patternLen; iPat ++)\n'+
'         {\n'+
'            if (subject.charAt (iSub + iPat) != pattern.charAt (iPat))\n'+
'            {\n'+
'               rtnIndex = NOTFOUND;\n'+
'               isPat = false;\n'+
'               break;  // out of for loop\n'+
'            }\n'+
'         }\n'+
'      }\n'+
'      iSub ++;\n'+
'   }\n'+
'   return (rtnIndex);\n'+
'}'}],
  after:'<p>The method returns the index (from zero) of the first place pattern occurs in subject, or -1. Line numbers count from the method header.</p>'
 }};
