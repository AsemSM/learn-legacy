/* Problem set: book exercise 8.3 Q9, logic coverage of Quadratic (the book's Figure 7.32 listing and line numbers).
   Keys worked out here and run on the twin in courses/swe326/ch12/_verify/twins.js (asserts: ch12/_verify/keys_q8_q9.js). */
BOOKLET={
 title:'Exercise 8.3, question 9: logic coverage of Quadratic',
 intro:'Find test inputs for the Quadratic program that satisfy PC, CC, CoC and CACC on its predicates, ensuring reachability, and give the expected output of each test. The authors keep this answer for instructors, so it is worked out here.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch12', chip:'Problem set', unit:'part',
  label:'The exercise', hint:'the code, kept open',
  ex:'Book exercise 8.3, question 9', key:'here',
  views:[
   {kind:'code', title:'Code', name:'Quadratic.java', start:1, nums:true,
    code:
'// Program to compute the quadratic root for two numbers\n'+
'import java.lang.Math;\n'+
'\n'+
'class Quadratic\n'+
'{\n'+
'private static double Root1, Root2;\n'+
'\n'+
'public static void main (String[] argv)\n'+
'{\n'+
'   int X, Y, Z;\n'+
'   boolean ok;\n'+
'   if (argv.length == 3)\n'+
'   {\n'+
'      try\n'+
'      {\n'+
'         X = Integer.parseInt (argv[0]);\n'+
'         Y = Integer.parseInt (argv[1]);\n'+
'         Z = Integer.parseInt (argv[2]);\n'+
'      }\n'+
'      catch (NumberFormatException e)\n'+
'      {\n'+
'         System.out.println ("Inputs not integers, using 8, 10, -33.");\n'+
'         X = 8;\n'+
'         Y = 10;\n'+
'         Z = -33;\n'+
'      }\n'+
'   }\n'+
'   else\n'+
'   {\n'+
'      X = 8;\n'+
'      Y = 10;\n'+
'      Z = -33;\n'+
'   }\n'+
'   ok = Root (X, Y, Z);\n'+
'   if (ok)\n'+
'      System.out.println\n'+
'         ("Quadratic: Root 1 = " + Root1 + ", Root 2 = " + Root2);\n'+
'   else\n'+
'      System.out.println ("No solution.");\n'+
'}\n'+
'\n'+
'// Finds the quadratic root, A must be non-zero\n'+
'private static boolean Root (int A, int B, int C)\n'+
'{\n'+
'   double D;\n'+
'   boolean Result;\n'+
'   D = (double)(B*B) - (double)(4.0*A*C);\n'+
'   if (D < 0.0)\n'+
'   {\n'+
'      Result = false;\n'+
'      return (Result);\n'+
'   }\n'+
'   Root1 = (double) ((-B + Math.sqrt(D)) / (2.0*A));\n'+
'   Root2 = (double) ((-B - Math.sqrt(D)) / (2.0*A));\n'+
'   Result = true;\n'+
'   return (Result);\n'+
'} // End method Root\n'+
'\n'+
'} // End class Quadratic\n'}],
  after:'<p>A test runs the program with up to three command-line arguments, for example <code>java Quadratic 1 1 1</code>.</p>'
 }};
