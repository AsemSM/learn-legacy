Exercises, Section 8.3
1. Complete and run the tests to satisfy PC for the Thermostat class.
Instructor Solution Only
2. Complete and run the tests to satisfy CC for the Thermostat class.
Instructor Solution Only
3. Complete and run the tests to satisfy CACC for the Thermostat class.
Instructor Solution Only
4. For the Thermostat class, check the computations for how to make each major clause deter-
mine the value of the predicate by using the online tool, then the tabular method.
Instructor Solution Only
5. Answer the following questions for the method checkIt() below:
public static void checkIt (boolean a, boolean b, boolean c)
{
if (a && (b || c))
{
System.out.println ("P is true");
}
else
{
System.out.println ("P isn’t true");
}
}
(a) Transform checkIt() to checkItExpand(), a method where each if statement tests
exactly one boolean variable. Instrument checkItExpand() to record which edges are
traversed. (“print” statements are ﬁne for this.)
Instructor Solution Only
(b) Derive a GACC test set T1 for checkIt(). Derive an Edge Coverage test set T2 for
checkItExpand(). Build T2 so that it does not satisfy GACC on the predicate in
checkIt().
Instructor Solution Only
(c) Run both T1 and T2 on both checkIt() and checkItExpand().
Instructor Solution Only
Output of the program:
true true true
checkIt(): 1: P is true
checkItExpand(): 1: P is true
true true false
checkIt(): 1: P is true
checkItExpand(): 1: P is true
true false true
checkIt(): 1: P is true
<!-- page 89 -->
89
checkItExpand(): 2: P is true
true false false
checkIt(): 3: P isn’t true
checkItExpand(): 3: P isn’t true
false true true
checkIt(): 3: P isn’t true
checkItExpand(): 4: P isn’t true
false true false
checkIt(): 3: P isn’t true
checkItExpand(): 4: P isn’t true
false false true
checkIt(): 3: P isn’t true
checkItExpand(): 4: P isn’t true
false false false
checkIt(): 3: P isn’t true
checkItExpand(): 4: P isn’t true
6. Answer the following questions for the method twoPred() below:
public String twoPred (int x, int y)
{
boolean z;
if (x < y)
z = true;
else
z = false;
if (z && x+y == 10)
return "A";
else
return "B";
}
(a) List test inputs for twoPred() that achieve Restricted Active Clause Coverage (RACC).
Instructor Solution Only
(b) List test inputs for twoPred() that achieve Restricted Inactive Clause Coverage (RICC).
Instructor Solution Only
7. Answer the following questions for the program fragments below:
fragment P: fragment Q:
if (A || B || C) if (A)
{ {
m(); m();
} return;
return; }
if (B)
{
m();
return;
}
if (C)
{
m();
}
<!-- page 90 -->
90
(a) Give a GACC test set for fragment P. (Note that GACC, CACC, and RACC yield
identical test sets for this example.)
Solution:
Note that each clause must be true with the other clauses false, and then all of the
clauses must be false, thereby yielding 4 tests (numbered 4, 6, 7, 8 in the usual truth
table scheme): TGACC ={(T, F, F ), (F, T, F ), (F, F, T), (F, F, F)}
(b) Does the GACC test set for fragment P satisfy Edge Coverage on fragment Q?
Solution:
Yes.
(c) Write down an Edge Coverage test set for fragment Q. Make your test set include as
few tests from the GACC test set as possible.
Solution:
Eight possible answers exist. All answers must include (F, F, F) and (F, F, T), both of
which are in the GACC tests. The ﬁrst misses all calls to m(); and the second reaches
the third call. To reach the ﬁrst call, A must be True but B and C can have any value
(four possibilities). To reach the second call, A must be False and B must be true. With
“don’tcare” values, we can list the four tests as:
TEDGE ={(T,−,−), (F, T,−), (F, F, T), (F, F, F)}
All the possible answers are:
TEDGE :1 ={(T, T, T ), (F, T, T ), (F, F, T), (F, F, F)}
TEDGE :2 ={(T, T, F ), (F, T, T ), (F, F, T), (F, F, F)}
TEDGE :3 ={(T, F, T ), (F, T, T ), (F, F, T), (F, F, F)}
TEDGE :4 ={(T, F, F ), (F, T, T ), (F, F, T), (F, F, F)} (1 in the GACC test)
TEDGE :5 ={(T, T, T ), (F, T, F ), (F, F, T), (F, F, F)} (1 in the GACC test)
TEDGE :6 ={(T, T, F ), (F, T, F ), (F, F, T), (F, F, F)} (1 in the GACC test)
TEDGE :7 ={(T, F, T ), (F, T, F ), (F, F, T), (F, F, F)} (1 in the GACC test)
TEDGE :8 ={(T, F, F ), (F, T, F ), (F, F, T), (F, F, F)} (2 in the GACC tests)
8. For the patternIndex() program in Chapter 7, complete the test sets for the following
coverage criteria by ﬁlling in the “don’t care” values. Make sure to ensure reachability. Then
derive the expected output. Download the program, compile it, and run it with your resulting
test cases to verify correct outputs.
(a) Predicate Coverage (PC)
(b) Clause Coverage (CC)
(c) Combinatorial Coverage (CoC)
(d) Correlated Active Clause Coverage (CACC)
Instructor Solution Only
9. For the Quadratic program in Chapter 6, complete the test sets for the following coverage
criteria by ﬁlling in the “don’t care” values, ensuring reachability, and deriving the expected
output. Download the program, compile it, and run it with your resulting test cases to verify
correct outputs.
<!-- page 91 -->
91
(a) Predicate Coverage (PC)
(b) Clause Coverage (CC)
(c) Combinatorial Coverage (CoC)
(d) Correlated Active Clause Coverage (CACC)
Instructor Solution Only
10. The program TriTyp is an old and well used example from the unit testing research literature.
Trityp is used as a teaching tool for the same reasons it has staying power in the literature:
the problem is familiar; the control structure is interesting enough to illustrate most issues;
and it does not use language features that make this analysis really hard, such as loops and
indirect references. This version of Trityp is more complicated than some, but that helps
illustrate the concepts. Trityp is a simple triangle classiﬁcation program. Line numbers
were added to allow us to refer to speciﬁc decision statements in the the answers.
Use TriTyp, a numbered version of which is available on the book web site, to answer the
questions below. Only the triang() method is considered.
(a) List all predicates in the triang() method. Index them by the line numbers in the
program listing.
Instructor Solution Only
(b) Compute reachability for each of triang()’s predicates. You may abbreviate the input
variables as S1, S2, and S3.
Instructor Solution Only
(c) Many of the reachability predicates contain an internal variable ( triOut). Resolve the
internal variable in terms of input variables. That is, determine what values the input
variables need to have to give triOut each possible value.
Instructor Solution Only
(d) Rewrite the reachability predicates by solving for triOut. That is, the reachability
predicates should be completely in terms of the input variables.
Instructor Solution Only
(e) Find values for each predicate to satisfy predicate coverage (PC).
Instructor Solution Only
(f) Find values for each predicate to satisfy clause coverage (CC).
Instructor Solution Only
(g) Find values for each predicate to satisfy correlated active clause coverage (CACC).
Instructor Solution Only
11. ( Challenging!) For the TriTyp program, complete the test sets for the following coverage
criteria by ﬁlling in the “don’t care” values, ensuring reachability, and deriving the expected
output. Download the program, compile it, and run it with your resulting test cases to verify
correct outputs.
(a) Predicate Coverage (PC)
(b) Clause Coverage (CC)
(c) Combinatorial Coverage (CoC)
<!-- page 92 -->
92
(d) Correlated Active Clause Coverage (CACC)
Instructor Solution Only
12. Consider the GoodFastCheap class, available on the book web site. This class implements
the old engineering joke: “Good, Fast, Cheap: Pick any two!”
(a) Develop tests that achieve RACC for the predicate in the isSatisfactory() method.
Implement these tests in JUnit.
Solution:
Access GoodFastCheapRACC.java on the book website
(b) Suppose we refactor the isSatisfactory() method as shown below:
public boolean isSatisfactory()
{
if (good && fast) return true;
if (good && cheap) return true;
if (fast && cheap) return true;
return false;
}
The RACC tests from the original method do not satisfy RACC on the refactored
method. List what is missing, and add the missing tests to the JUnit from the prior
exercise.
Instructor Solution Only
(c) Develop tests that achieve MUMCUT for the predicate in the isSatisfactory()
method of the GoodFastCheap class. Implement these tests in JUnit.
Solution:
The online tool shows that tests 2, 3, 4, 5, 6, and 7 are needed for this predicate. Access
GoodFastCheapMUMCUT.java on the book website
<!-- page 93 -->
93
