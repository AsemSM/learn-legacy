
<!-- page 1 -->
Introduction to Software Testing
Edition 2
Paul Ammann and Jeﬀ Oﬀutt
Solutions to Exercises
Student Version
May 28, 2020
Copyright Ammann & Oﬀutt, 2014-20xx, all rights reserved.
<!-- page 2 -->
2
Tell me and I may forget. Show me and I may remember. Involve me and I will understand
– Chinese proverb
Introductory Note
This document contains the work-in-progress solutions for the second edition of the text. The
goal is to keep the solution manuals synchronized with the textbook so that there are no “TBD”
solutions, as persisted in the ﬁrst edition for many years.
We distinguish between “student solutions” and “instructor only” for the convenience of both.
Students can work homeworks then check their own answers. Instructors can assign homeworks
with some conﬁdence that students will do their own work instead of looking up the answer in the
manual.
<!-- page 3 -->
3
Chapter 1
Exercises, Chapter 1
1. What are some factors that would help a development organization move from Beizer’s testing
level 2 (testing is to show errors) to testing level 4 (a mental discipline that increases quality)?
Instructor Solution Only
2. What is the diﬀerence between software fault and software failure?
Instructor Solution Only
3. What do we mean by “ level 3 thinking is that the purpose of testing is to reduce risk? ” What
risk? Can we reduce the risk to zero?
Instructor Solution Only
<!-- page 4 -->
4
4. The following exercise is intended to encourage you to think of testing in a more rigorous
way than you may be used to. The exercise also hints at the strong relationship between
speciﬁcation clarity, faults, and test cases.
(a) Write a Java method with the signature
public static Vector union (Vector a, Vector b)
The method should return a Vector of objects that are in either of the two argument
Vectors.
Instructor Solution Only
<!-- page 5 -->
5
(b) Upon reﬂection, you may discover a variety of defects and ambiguities in the given
assignment. In other words, ample opportunities for faults exist. Describe as many
possible faults as you can. ( Note: Vector is a Java Collection class. If you are using
another language, interpret Vector as a list. )
Instructor Solution Only
(c) Create a set of test cases that you think would have a reasonable chance of revealing
the faults you identiﬁed above. Document a rationale for each test in your test set. If
possible, characterize all of your rationales in some concise summary. Run your tests
against your implementation.
Instructor Solution Only
(d) Rewrite the method signature to be precise enough to clarify the defects and ambiguities
identiﬁed earlier. You might wish to illustrate your speciﬁcation with examples drawn
from your test cases.
Instructor Solution Only
<!-- page 6 -->
6
5. Below are four faulty programs. Each includes test inputs that result in failure. Answer the
following questions about each program.
/** /**
* Find last index of element * Find last index of zero
* *
* @param x array to search * @param x array to search
* @param y value to look for *
* @return last index of y in x; -1 if absent * @return last index of 0 in x; -1 if absent
* @throws NullPointerException if x is null * @throws NullPointerException if x is null
*/ */
public int findLast (int[] x, int y) public static int lastZero (int[] x)
{ {
for (int i=x.length-1; i > 0; i--) for (int i = 0; i < x.length; i++)
{ {
if (x[i] == y) if (x[i] == 0)
{ {
return i; return i;
} }
} }
return -1; return -1;
} }
// test: x = [2, 3, 5]; y = 2; Expected = 0 // test: x = [0, 1, 0]; Expected = 2
// Book website: FindLast.java // Book website: LastZero.java
// Book website: FindLastTest.java // Book website: LastZeroTest.java
/** /**
* Count positive elements * Count odd or postive elements
* *
* @param x array to search * @param x array to search
* @return count of positive elements in x * @return count of odd/positive values in x
* @throws NullPointerException if x is null * @throws NullPointerException if x is null
*/ */
public int countPositive (int[] x) public static int oddOrPos(int[] x)
{ {
int count = 0; int count = 0;
for (int i=0; i < x.length; i++) for (int i = 0; i < x.length; i++)
{ {
if (x[i] >= 0) if (x[i]%2 == 1 || x[i] > 0)
{ {
count++; count++;
} }
} }
return count; return count;
} }
// test: x = [-4, 2, 0, 2]; Expcted = 2 // test: x = [-3, -2, 0, 1, 4]; Expected = 3
// Book website: CountPositive.java // Book website: OddOrPos.java
// Book website: CountPositiveTest.java // Book website: OddOrPosTest.java
(a) Explain what is wrong with the given code. Describe the fault precisely by proposing
a modiﬁcation to the code.
(b) If possible, give a test case that does not execute the fault. If not, brieﬂy explain why
not.
(c) If possible, give a test case that executes the fault, but does not result in an error state.
If not, brieﬂy explain why not.
(d) If possible give a test case that results in an error state, but not a failure. Hint: Don’t
forget about the program counter. If not, brieﬂy explain why not.
(e) For the given test case, describe the ﬁrst error state. Be sure to describe the complete
state.
<!-- page 7 -->
7
(f) Implement your repair and verify that the given test now produces the expected output.
Submit a screen printout or other evidence that your new program works.
<!-- page 8 -->
8
findLast()
Instructor Solution Only
<!-- page 9 -->
9
lastZero()
Solution:
This problem brings up a subtle issue with respect to faults and failures: there are always
multiple ways to ﬁx a fault. Which states are error states depends on which alternate pro-
gram is chosen as “correct”. While this may sound mysterious, it isn’t. In fact, any time a
programmer uses a debugger and decides that a variable has the “wrong” value, she is im-
plicitly also choosing alternate code. We illustrate this point by giving two answers for part
(a) below ( v1 and v2), and then carrying both versions through the subsequent parts of the
answer. Note how the answers to the sub-questions diﬀer for solution v1 and solution v2.
Instructor note: This exercise can lead to a very interesting in-class discussion, with deep
insights into the location-based fault model. Ultimately, the model’s foundations are tradi-
tional program veriﬁcation as introduced by Hoare and Dijkstra. Speciﬁcally, code is just
code. It can’t be “right” or “wrong” until one assigns (or derives) expected behaviors to it
with preconditions and postconditions. No one ever does this formally in practice, but every
programmer does this informally every time she identiﬁes code as faulty. This discussion is
clearly beyond the scope of this text.
(a) The incorrect behavior is that the method returns the index of the ﬁrst occurrence of
0, not the last. The faulty version of the method starts at the beginning and searches
forward until it ﬁnds a 0, then returns its index. There are many possible ways to ﬁx
lastZero(); we describe two here. One is to invert the loop so that we search from
high to low (version v1 below). Another (version v2) is to keep searching the entire
array, even after ﬁnding the 0, and storing the most recent index found until the search
is ﬁnished. Solution v1 only requires changing the for-loop statement, and is more
eﬃcient since only part of the array may need to be searched. Solution v2 requires
three separate changes and always requires searching the entire array. Both solutions
are reasonable.
v1: The for-loop is backwards. It starts from the beginning and returns the index of the
ﬁrst 0 found. It should start at the end and count down. The proposed repair is:
for (int i=x.length-1; i >= 0; i--) {
v2: The statement inside the loop returns the index the ﬁrst time it is reached. The
loop should continue until the last occurrence of 0 is found. To do this requires an
additional variable. The proposed repair is:
int index = -1; // Added before the loop
index = i; // Replaces return statement inside the loop body
return index; // Replaces return statement after the loop
(b) v1: All inputs start the loop, so all inputs execute the fault–even the null input.
v2: All inputs “execute” the missing initialization added before the loop. Hence, all
inputs execute the fault.
(c) v1: All inputs (except one - see below) result in an error state.
If x is null, execution continues beyond the initialization of i in the for-loop in the faulty
program. The exception isn’t raised until the loop predicate is evaluated. In the repaired
<!-- page 10 -->
10
version, the exception is raised during the initialization of i. Hence, the faulty program
has an extra state in its execution, and that extra state is an error state.
If the loop is executed zero or one times, high-to-low and low-to-high evaluation are
the same. However, the last value for variable i is -1 in the correct code, but 1 in the
original code. Since variable i has the wrong value the state clearly meets the deﬁnition
of an error state. This is a fairly subtle point; the loop predicate evaluates correctly to
false, and the variable i immediately goes out of scope. (Thanks to Yasmine Badr who
relayed this point from an anonymous student.) The one exception to this analysis is
when x has the value [0]. In this case the program executes the return i; statement,
and hence i never takes the value -1. That is, there is no infection for an input that is
an array with one entry that is zero. (Thanks to Dat Phan for correcting the solution
on this point.)
v2: All inputs result in an error state, even the null value for x. The reason is the
diﬀerence between the second state in the original program and the second state in the
proposed repair. To make this speciﬁc, consider an execution with an arbitrary value of
x.
Second State Original: x = ...
i = 0
PC = just after i= 0;
Second State Repair: x = ...
index = -1
PC = just before the for loop
Two points merit notice: First, the missing code means that there is at least one state
variable missing in the execution of the original program. Hence, all states after the
missing code are, by deﬁnition, error states. Second, once the variable index is in-
troduced, the states of the two programs are no longer deﬁned by the same variables.
Again, this means that the states after the missing code are, by deﬁnition, error states.
(d) v1: Even though (almost) all of the executions contain error states, the program does
return the correct result in many cases. For example:
Input: x = [1, 0, 3]
Expected Output: 1
Actual Output: 1
v2: As noted in part (c) above, all executions contain error states. But the faulty code
still computes the correct outputs in cases such as the one listed above in the solution
for v1.
(e) v1: The ﬁrst error state is when index i has the value 0 when it should have a value
at the end of the array, namely x.length-1. 0 and x.length-1 are diﬀerent unless x
contains exactly one value. Hence, the ﬁrst error state is encountered immediately after
the initialization of i in the for-statement.
<!-- page 11 -->
11
Input: x = [0, 1, 0]
Expected Output: 2
Actual Output: 0
First Error State: x = [0, 1, 0]
i = 0
PC = just after i= 0;
v2: As noted in part (c) above, the ﬁrst error state occurs immediately after the missing
code is “executed.”
<!-- page 12 -->
12
countPositive()
Instructor Solution Only
<!-- page 13 -->
13
oddOrPos()
Solution:
(a) The if-test needs to take account of negative values (positive odd numbers are taken care
of by the second test):
if (x[i]%2 == -1 || x[i] > 0)
(b) x must be either null or empty. All other inputs result in the fault being executed. We
give the empty case here.
Input: x = []
Expected Output: 0
Actual Output: 0
(c) Any nonempty x with only non-negative elements works, because the ﬁrst part of the
compound if-test is not necessary unless the value is negative.
Input: x = [1, 2, 3]
Expected Output: 3
Actual Output: 3
(d) For this particular program, every input that results in error also results in failure. The
reason is that error states are not repairable by subsequent processing. If there is a
negative value in x, all subsequent states (after processing the negative value) will be
error states no matter what else is in x.
(e) Input: x = [-3, -2, 0, 1, 4]
Expected Output: 3
Actual Output: 2
First Error State:
x = [-3, -2, 0, 1, 4]
i = 0;
count = 0;
PC = at end of if statement, instead of just before count++
Thanks to Jim Bowring for correcting this solution. Also thanks to Farida Sabry for pointing
out that negative even integers are also possible in the solution to part (c).
Also, note that this solution depends on treating the PC as pointing to the entire predicate
x[i]%2 == -1 || x[i] > 0 rather than to the individual clauses in this predicate. If you
choose to consider states where the PC is pointing to the individual clauses in the predicate,
then you can indeed get an infection without a failure in part (d). The reason is that for
an odd positive input the erroneous ﬁrst clause, x[i]%== 1 , returns true. Hence the if
short-circuit evaluation terminates, rather than evaluating the x[i]>0 clause, as the correct
program would. Bottom line: It’s diﬃcult to analyze errors when the the PC has the wrong
value!
<!-- page 14 -->
14
6. Answer question (a) or (b), but not both , depending on your background.
(a) If you do, or have, worked for a software development company, what level of test
maturity do you think the company worked at? (0: testing=debugging, 1: testing
shows correctness, 2: testing shows the program doesn’t work, 3: testing reduces risk,
4: testing is a mental discipline about quality).
Solution:
There is no “correct” solution for this exercise. The goal is to get students to reﬂect on
the technical culture with respect to testing at their place of work.
(b) If you have never worked for a software development company, what level of test matu-
rity do you think that you have? (0: testing=debugging, 1: testing shows correctness,
2: testing shows the program doesn’t work, 3: testing reduces risk, 4: testing is a mental
discipline about quality).
Solution:
Again, there is no “correct” solution for this exercise. The goal is to get students to
reﬂect on the personal level technical competence with respect to testing.
<!-- page 15 -->
15
7. Consider the following three example classes. These are OO faults taken from Joshua Bloch’s
Eﬀective Java, Second Edition. Answer the following questions about each.
class Vehicle implements Cloneable
{
private int x;
public Vehicle (int y) { x = y;}
public Object clone()
{
Object result = new Vehicle (this.x);
// Location "A"
return result;
}
// other methods omitted
}
class Truck extends Vehicle
{
private int y;
public Truck (int z) { super (z); y = z;}
public Object clone()
{
Object result = super.clone();
// Location "B"
((Truck) result).y = this.y; // throws ClassCastException
return result;
}
// other methods omitted
}
// Test: Truck suv = new Truck (4); Truck co = suv.clone()
// Expected: suv.x = co.x; suv.getClass() = co.getClass()
Note: Revelant to Bloch, Item 11 page 54.
Book website: Vehicle.java, Truck.java, CloneTest.java
public class BigDecimalTest
{
BigDecimal x = new BigDecimal ("1.0");
BigDecimal y = new BigDecimal ("1.00");
// Fact: !x.equals (y), but x.compareTo (y) == 0
Set <BigDecimal> BigDecimalTree = new TreeSet <BigDecimal> ();
BigDecimalTree.add (x);
BigDecimalTree.add (y);
// TreeSet uses compareTo(), so BigDecimalTree now has 1 element
Set <BigDecimal> BigDecimalHash = new HashSet <BigDecimal> ();
BigDecimalHash.add (x);
BigDecimalHash.add (y);
// HashSet uses equals(), so BigDecimalHash now has 2 elements
}
// Test: System.out.println ("BigDecimalTree = " + BigDecimalTree);
// System.out.println ("BigDecimalHash = " + BigDecimalHash);
// Expected: BigDecimalTree = 1; BigDecimalHash = 1
// See Java Doc for add() in Set Interface
// The problem is that in BigDecimal, equals() and compareTo()
// are inconsistent. Let’s suppose we decide that compareTo() is correct,
// and that equals()is faulty.
Note: Revelant to Bloch, Item 12 page 62.
Book website: BigDecimalTest.java
<!-- page 16 -->
16
class Point
{
private int x; private int y;
public Point (int x, int y) { this.x=x; this.y=y; }
@Override public boolean equals (Object o)
{
// Location A
if (!(o instanceof Point)) return false;
Point p = (Point) o;
return (p.x == this.x) && (p.y == this.y);
}
}
class ColorPoint extends Point
{
private Color color;
// Fault: Superclass instantiable; subclass state extended
public ColorPoint (int x, int y, Color color)
{
super (x,y);
this.color=color;
}
@Override public boolean equals (Object o)
{
// Location B
if (!(o instanceof ColorPoint)) return false;
ColorPoint cp = (ColorPoint) o;
return (super.equals(cp) && (cp.color == this.color));
}
// Tests:
Point p = new Point (1,2);
ColorPoint cp1 = new ColorPoint (1,2,RED);
ColorPoint cp2 = new ColorPoint (1,2,BLUE);
p.equals (cp1); // Test 1: Result = true;
cp1.equals (p); // Test 2: Result = false;
cp1.equals (cp2); // Test 3: Result = false;
// Expected: p.equals (cp1) = true; cp1.equals (p) = true,
// cp1.equals (cp2) = false
Note: Relevant to Bloch, Item 17 page 87.
Book website: Point.java, ColorPoint.java, PointTest.java
(a) Explain what is wrong with the given code. Describe the fault precisely by proposing
a modiﬁcation to the code.
(b) If possible, give a test case that does not execute the fault. If not, brieﬂy explain why
not.
(c) If possible, give a test case that executes the fault, but does not result in an error state.
If not, brieﬂy explain why not.
(d) If possible give a test case that results in an error, but not a failure. If not, brieﬂy
explain why not. Hint: Don’t forget about the program counter.
(e) In the given code, describe the ﬁrst error state. Be sure to describe the complete state.
(f) Implement your repair and verify that the given test now produces the expected output.
Submit a screen printout or other evidence that your new program works.
<!-- page 17 -->
17
clone()
Instructor Solution Only
<!-- page 18 -->
18
compareTo() and equals() inconsistancy
Solution:
(a) As noted in the exercise, BigDecimal’s, equals() and compareTo() methods are in-
consistent. BigDecimal equals() requires the values to be equal in value and scale (2.0
is not equal to 2.00), while BigDecimal compareTo() only checks that the numbers are
equal in value, not scale (2.0 is equal to 2.00). In the given code, the Hashset add()
method uses BigDecimal equals() and BigDecimal hashCode() to evaluate elements.
BigDecimal Treeset add() uses BigDecimal compareTo() to evaluate elements.
There is a subtle point here, in that the BigDecimal hashCode() method is required to
be consistent with the BigDecimal equals() method. Hence, if we decide to change the
semantics of equals(), we are also required to redeﬁne hashCode().
Bottom line: If we decide the BigDecimal equals() is faulty, we also must agree that
BigDecimal hashCode() is faulty.
The fault is executed during BigDecimalHash.add() calls, which always result in a call
to hashCode(), and sometimes result in a call to equals().
To formulate sensible answers to this problem, we have to make a decision about the
level of abstraction at which we deﬁne state. For the purpose of this exercise, we’ll
assume that we have access to the state represented by variables in the given code, but
do not have access to state internal to BigDecimal or the sets.
(b) All tests that involve calls to equals() and/or hashCode() execute the fault. In terms
of the given code, this means calls to certain HashSet methods.
(c) Here are two example test cases that execute the fault but don’t result an observable
error.
i. Adding elements that have the same value and scale:
Input: BigDecimal a = new BigDecimal(”5.0”);
BigDecimal b = new BigDecimal(”5.0”);
Set<BigDecimal>BDTree = new TreeSet <BigDecimal> ();
BDTree.add(a);
BDTree.add(b);
Set<BigDecimal>BDHash = new HashSet <BigDecimal> ();
BDHash.add(a);
BDHash.add(b);
Expected Output: System.out.println(BDTree); //[5.0]
System.out.println(BDHash); //[5.0]
Actual Output: System.out.println(BDTree); //[5.0]
System.out.println(BDHash); //[5.0]
ii. Adding diﬀerent values:
Input: BigDecimal a = new BigDecimal(”6.0”);
BigDecimal b = new BigDecimal(”7.00”);
Set<BigDecimal>BDTree = new TreeSet <BigDecimal> ();
BDTree.add(a);
<!-- page 19 -->
19
BDTree.add(b);
Set<BigDecimal>BDHash = new HashSet <BigDecimal> ();
BDHash.add(a);
BDHash.add(b);
Expected Output: System.out.println(BDTree); //[6.0, 7.00]
System.out.println(BDHash); //[6.0, 7.00]
Actual Output: System.out.println(BDTree); //[6.0, 7.00]
System.out.println(BDHash); //[6.0, 7.00]
(d) An error state in the given context means that a HashSet object contains an object it
should not, or does not contain an object it should. Hence, every error state results in
failure if we call an appropriate observer on the HashSet.
(e) When the PC is just past s.add(y), s now contains two values, 1.0 and 1.00.
(f) The only way to ﬁx the fault is to change how equals() evaluates numbers for BigDecimal.
Since BigDecimal is a part of Java API, there is no way to do this without breaking
client code.
<!-- page 20 -->
20
equals() inconsistency with inheritance
Solution:
(a) The equals() method in the subclass ColorPoint is not consistent with its superclass Point
equals() method. One of the aspects of the equals contract is symmetry of evaluation
between two objects. x.equals(y) should produce the same result as y.equals(x).
It is not possible to have a correctly implemented equals method in an instantiable sub-
class that contains an overriding equals method and more client visible state than the
instantiable superclass.
(b) All uses of equals() in Colorpoint would execute the fault.
(c) Create two ColorPoint objects and evalute the objects using their equals methods. The
fault would be executed, but since the classes are the same, there is no error state. Note
that the only time there is a problem is when both ColorPoint and Point objects exist
in the same computation.
Input: cp1.equals(cp2)
cp2.equals(cp1)
Expected Output: false, false
Actual Output: false, false
(d) Not possible in the given situation.
(e) When PC is after cp1.equals(p), the result is false and breaks the expected symmetry of
p.equals(cp1) result equaling cp1.equals(p) result.
(f) There is no way to ﬁx the current class setup and maintain all of the following three
properities: symmetry, transitivity, and substitution principle. One way out of this
conundrum is to replace inheritance with composition (see Bloch for a defense of this
approach, Item 16 page 81). An alternative is to sacriﬁce the substitution principle. (See
Wagner’s Eﬀective C# for a defense of this approach, and also Bloch for a critique.)
<!-- page 21 -->
21
Chapter 2
Exercises, Chapter 2
1. How are faults and failures related to testing and debugging?
Solution:
Faults are problems in the code, failures are incorrect external events. Depending on which of
Beizer’s levels you are working in, testing is the process of trying to cause failures or to show
that they occur at an acceptable rate. In contrast, debugging is a diagnostic process where,
given a failure, an attempt is made to ﬁnd the associated fault.
2. Answer question (a) or (b), but not both , depending on your background.
(a) If you do, or have, worked for a software development company, how much eﬀort did your
testing / QA team put into each of the four test activities? (test design, automation,
execution, evaluation)
(b) If you have never worked for a software development company, which of the four test
activities do you think you are best qualiﬁed for? (test design, automation, execution,
evaluation)
Instructor Solution Only
<!-- page 22 -->
22
Chapter 3
Exercises, Chapter 3
1. Why do testers automate tests? What are the limitations of automation?
Solution:
Automation can help in many areas, most often to relieve the tester from repetitive, me-
chanical tasks. Checking of testing criteria can be automated through instrumentation, which
allows a higher level of testing to be performed. Automation will always run into undecidable
problems, such as infeasible paths, test case generation, internal variables, etc. Automation
cannot help validate output or make creative decisions.
2. Give a one or two paragraph explanation for how the inheritance hierarchy can aﬀect
controllability and observability.
Instructor Solution Only
3. Develop JUnit tests for the BoundedQueue class. A compilable version is available on the
book website in the ﬁle BoundedQueue.java. Make sure your tests check every method, but
we will not evaluate the quality of your test designs and do not expect you to satisfy any
test criteria. Turn in a printout of your JUnit tests and either a printout or a screen shot
showing the results of each test.
Instructor Solution Only
4. Delete the explict throw of NullPointerException in the Min program (ﬁgure 3.2). Verify
that the JUnit test for a list with a single null element now fails.
Solution:
There is no “answer” for this exercise; instead, the point is to delete the following line of code:
if (result == null) throw new NullPointerException ("Min.min");
and then observe the testForSoloNullElement() test fail.
5. The following JUnit test method for the sort() method has a non-syntactic ﬂaw. Find the
ﬂaw and describe it in terms of the RIPR model. Be as precise, speciﬁc, and concise as you
can. For full credit, you must use the terminology introduced in the book.
In the test method, names is an instance of an object that stores strings and has methods
add(), sort(), and getFirst(), which do exactly what you would expect from their names.
You can assume that the object names has been properly instantiated and the add() and
getFirst() methods have already been tested and work correctly.
@Test
public void testSort()
{
names.add ("Laura");
<!-- page 23 -->
23
names.add ("Han");
names.add ("Alex");
names.add ("Ashley");
names.sort();
assertTrue ("Sort method", names.getFirst().equals ("Alex"));
}
Solution:
The assertion only checks a small part of the ﬁnal state (the ﬁrst element in the list). So if a
test causes a fault to infect, and then propagate to another part of the ﬁnal state, the failure
will not be revealed. The test oracle needs to look at the entire list.
Thanks to Fardina Fathmiul Alum and Eshita Singh for correcting this solution.
6. Consider the following example class. PrimeNumbers has three methods. The ﬁrst, compute-
Primes(), takes one integer input and computes that many prime numbers. iterator()
returns an Iterator that will iterate through the primes, and toString() returns a string
representation.
public class PrimeNumbers implements Iterable<Integer>
{
private List<Integer> primes = new ArrayList<Integer>();
public void computePrimes (int n)
{
int count = 1; // count of primes
int number = 2; // number tested for primeness
boolean isPrime; // is this number a prime
while (count <= n)
{
isPrime = true;
for (int divisor = 2; divisor <= number / 2; divisor++)
{
if (number % divisor == 0)
{
isPrime = false;
break; // for loop
}
}
if (isPrime && (number % 10 != 9)) // FAULT
{
primes.add (number);
count++;
}
number++;
}
}
@Override public Iterator<Integer> iterator()
{
return primes.iterator();
}
@Override public String toString()
{
return primes.toString();
}
}
<!-- page 24 -->
24
computePrimes() has a fault that causes it not to include prime numbers whose last digit
is 9 (for example, it omits 19, 29, 59, 79, 89, 109, ...). If possible, describe ﬁve tests. You
can describe the tests as sequences of calls to the above methods, or brieﬂy describe them in
words. Note that the last two tests require the test oracle to be described.
(a) A test that does not reach the fault
(b) A test that reaches the fault, but does not infect
(c) A test that infects the state, but does not propagate
(d) A test that propagates, but does not reveal
(e) A test that reveals the fault
If a test cannot be created, explain why.
Instructor Solution Only
7. Reconsider the PrimeNumbers class from the previous exercise. Normally, this problem is
solved with the Sieve of Eratosthenes. The change in algorithm changes the consequences of
the fault. Speciﬁcally, false positives are now possible in addition to false negatives. Recode
the algorithm to use the Sieve approach, but leave the fault. What is the ﬁrst false positive,
and how many “primes” must a test case generate before encountering it? What does this
exercise show about the RIPR model?
Instructor Solution Only
8. Develop a set of data-driven JUnit tests for the Min program. Make your @Parameters
method produce both String and Integer values.
Instructor Solution Only
9. When overriding the equals() method, programmers are also required to override the
hashCode() method; otherwise clients cannot store instances of these objects in common
Collection structures such as HashSet. For example, the Point class from Chapter 1 is
defective in this regard.
(a) Demonstrate the problem with Point using a HashSet.
Solution:
Point p1 = new Point(1, 2);
Point p2 = new Point(1, 2); // note that p1.equals(p2)
Set<Point> s = new HashSet<Point>();
s.add(p1);
boolean b = s.contains(p2); // we really want b to be true!
While it possible that b is true, it is far more likely that the two Point objects hash to
diﬀerent buckets, in which case b is false. Ouch!
<!-- page 25 -->
25
(b) Write down the mathematical relationship required between equals() and hashCode().
Solution:
For a detailed explanation, see Bloch’s Eﬀective Java, Second edition, Item 9. The
relationship is: if two objects are considered equal (as determined by the equals()
method), then they must have the same hash codes (as determined by the hashCode()
method). Note that the inverse is not true: it is perfectly ﬁne for unequal objects to
share a hash code. See Bloch Item 9 for extensive guidance on implementing good hash
codes.
(c) Write a simple JUnit test to show that Point objects do not enjoy this property.
Solution:
@Test public void hashConsistentWithEquals() {
Point p1 = new Point(1,2);
Point p2 = new Point(1,2);
assertTrue("Hash codes must match", p1.hashCode() == p2.hashCode());
}
(d) Repair the Point class to ﬁx the fault.
Solution:
Following Bloch’s recipe (again, Item 9):
@Override public int hashCode() {
int result = 17;
result = 31 * result + x;
result = 31 * result + y;
return result;
}
(e) Rewrite your JUnit test as an appropriate JUnit theory. Evaluate it with suitable
DataPoints.
Solution:
@Theory public void hashConsistentWithEqualsTheory(Object o1, Object o2) {
assumeTrue(o1 != null);
assumeTrue(o2 != null);
assumeTrue(o1.equals(o2));
assertTrue("Hash codes must match", o1.hashCode() == o2.hashCode());
}
@DataPoints public static Object[] objects = {
new Point(1,2), new Point(1,2), new Point(1,3), "ant", null
};
<!-- page 26 -->
26
There are several things of note about this theory. First, to make the theory as general
as possible, and hence as widely useful as possible, the test engineer should always choose
parameter types that are close to the root of the type hierarchy as possible. Hence, the
parameters to the theory method are of type Object, and not of type Point. This is
appropriate because the equals() and hashCode() methods are deﬁned in the Object
class. In other words, even though the motivation for this theory is Point objects,
the result applies to all Java objects! Second, the assumptions about non-null values
mean that this theory can be applied without worrying about whether the associated
DataPoints happen to contain null values. Third, this theory is evaluated over the
cross product of the set of ﬁve values in the DataPoints structure with itself. Of these
5*5=25 values, 5 do not pass the ﬁrst precondition. Of the remaining 20, 4 do not pass
the second precondition. Of the remaing 16, 6 pass the third precondition. All 6 of these
satisfy the postcondition. (If you are not sure about these numbers, try it and see!)
10. Replace each occurrence of a set with a list in the JUnit theory removeThenAddDoesNot-
ChangeSet. Is the resulting theory valid or invalid? How many of the tests that pass the
precondition also pass the postcondition? Explain.
Solution:
See the Java class ListTheoryTest online. The resulting theory is deﬁnitely not valid because
order matters in lists. Hence the JUnit theory fails.
<!-- page 27 -->
27
Chapter 4
Exercises, Chapter 4
1. Chapter 3 contained the program Calc.java. It is available on the program listings page on
the book website.
Calc currently implements one function: it adds two integers. Use test-driven design to
add additional functionality to subtract two integers, multiply two integers, and divide two
integers. First create a failing test for one of the new functionalities, modify the class until the
test passes, then perform any refactoring needed. Repeat until all of the required functionality
has been added to your new version of Calc, and all tests pass.
Remember that in TDD, the tests determine the requirements. This means you must encode
decisions such as whether the division method returns an integer or a ﬂoating point number
in automated tests before modifying the software.
Submit printouts of all tests, your ﬁnal version of Calc, and a screen shot showing that
all tests pass. Most importantly, include a narrative describing each TDD test created, the
changes needed to make it pass, rnd any refactoring that was necessary.
Solution:
This is a “completion” exercise: the exact artifacts aren’t important. What is important is
going through the TDD process.
In our experience, the most common mistake students make is to create all, or several, tests at
one time. This violates the TDD process, and although it will work quite well for such a tiny
example, that kind of process doesn’t scale well to large programs. It is also, in our experience,
a common mistake made in industry, often by companies who then say “TDD doesn’t work.”
Another very common mistake in industry, by the way, is to skip refactoring. This quickly
puts the software into mainetenance debt, again causing the managers and engineers to say
“TDD doesn’t work.”
An interesting variation on this exercise would be to require the Calc to be modiﬁed to include
memory. That is, a value can be saved and then reused in calculations instead of simply
constants. This would require lots of refactoring. Most importantly, the methods should no
longer be static to avoid memory being shared amoing diﬀerent uses of the class. That is, the
memory variables should be individual to each object, not to the entire class.
2. Set up a contiuous integration server. Include version control for both source code and tests,
and populate both with a simple example. Experiment with “breaking the build”, by either
introducing a fault into the source code or adding a failing test case. Restore the build.
Solution:
This is “completion” type exercise. There is no “right” answer; rather the point is to become
familiar with at least one tool. Note: This is a great exercise for introducing students to
how source code and tests are managed in practice at typical companies. At the time of this
writing, Jenkins is a popular CI server, and GitHub is a popular version management system.
But other tools are certainly available.
<!-- page 28 -->
28
3. Most continuous integration systems oﬀer far more than automated test execution. Extend
the prior exercise so that the continuous integration server uses additional veriﬁcation tools
such as code coverage or a static analysis.
Solution:
Again, this is a “completion” type exercise, and hence has no “right” answer.
4. Find a refactoring in some large, existing system. Build tests that capture the behavior
relevant to that part of the system. Refactor, and then check that the tests still pass.
Solution:
Another “completion” type exercise. Often, the hard part for students is picking the source
code. One idea is to choose an open-source project. Another is to pick well-built and familar
code such as one of the classes in the Collection framework in java.util.
5. Repair a fault in an existing system. That is, ﬁnd the code that needs to change and capture
the current behavior with tests. At least one of these tests must fail, thus demonstrating
that you found the fault. Repair the fault and check that all of your tests now pass.
Solution:
Yet another “completion” type exercise. Again, the hard part for many students is choosing
the source code. One trick that works well here is to intentionally place a fault in some
existing code and then proceed with the exercise.
<!-- page 29 -->
29
Chapter 5
Exercises, Chapter 5
1. Suppose that coverage criterion C1 subsumes coverage criterion C2. Further suppose that
test set T1 satisﬁes C1 on program P and test set T2 satisﬁes C2, also on P .
(a) Does T1 necessarily satisfy C2? Explain.
Solution:
Yes. This follows directly from the deﬁnition of subsumption.
(b) Does T2 necessarily satisfy C1? Explain.
Solution:
No. There is no reason to expect test requirements generated by C1 to be satisﬁed by
T2.
(c) If P contains a fault, and T2 reveals the fault, T1 does not necessarily also reveal the
fault. Explain.
Instructor Solution Only
2. How else could we compare test criteria besides subsumption?
Instructor Solution Only
<!-- page 30 -->
30
Chapter 6
