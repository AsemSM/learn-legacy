Exercises, Section 7.3
1. Use the following program fragment for questions a–e below.
w = x; // node 1
if (m > 0)
{
w++; // node 2
}
else
{
w=2*w; // node 3
}
// node 4 (no executable statement)
if (y <= 10)
{
x = 5*y; // node 5
}
else
{
x = 3*y+5; // node 6
}
z = w + x; // node 7
(a) Draw a control ﬂow graph for this program fragment. Use the node numbers given
above.
Instructor Solution Only
<!-- page 49 -->
49
(b) Which nodes have defs for variable w?
Instructor Solution Only
(c) Which nodes have uses for variable w?
Instructor Solution Only
(d) Are there any du-paths with respect to variable w from node 1 to node 7? If not,
explain why not. If any exist, show one.
Instructor Solution Only
(e) List all of the du-paths for variables w and x.
Instructor Solution Only
2. Select a commercial coverage tool of your choice. Note that some have free trial evaluations.
Choose a tool, download it, and run it on some software. You can use one of the examples
from this text, software from your work environment, or software available over the Web.
Write up a short summary report of your experience with the tool. Be sure to include any
problems installing or using the tool. The main grading criterion is that you actually collect
some coverage data for a reasonable set of tests on some program.
Solution:
This question doesn’t really have a textbook solution. The problem with links to speciﬁc tools is
that the set of available tools is quite dynamic, and hence links go out of date with regularity.
Googling Java coverage will bring back a large number of mostly current links, typically
including links that catalog and summarize available tools. This is an excellent exercise for
making the coverage theory in the text “real.”
3. Consider the pattern matching example in Figure 7.25. Instrument the code to produce
the execution paths in the text for this example. That is, on a given test execution, your
instrumentated program should compute and print the corresponding test path. Run the
instrumented program on the test cases listed at the end of Section 7.3.
Solution:
Access PatternIndexInstrument.java on the book website.
4. Consider the pattern matching example in Figure 7.25. In particular, consider the ﬁnal table
of tests in Section 7.3. Consider the variable iSub. Number the (unique) test cases, starting
at 1, from the top of the iSub part of the table. For example, ( ab, c,−1), which appears twice
in the iSub portion of the table, should be labeled test t4.
Solution:
<!-- page 50 -->
50
Test Number Test
t1 (ab, ab, 0)
t2 (ab, a, 0)
t3 (ab, ac, -1)
t4 (ab, c, -1)
t5 (a, bc, -1)
t6 (abc, bc, 1)
t7 (ab, b, 1)
t8 (abc, ba, -1)
t4 (ab, c, -1)
t2 (ab, a, 0)
(a) Give a minimal test set that satisﬁes all defs coverage. Use the test cases given.
Instructor Solution Only
(b) Give a minimal test set that satisﬁes all uses coverage.
Instructor Solution Only
(c) Give a minimal test set that satisﬁes all-du-paths coverage.
Instructor Solution Only
5. Again consider the pattern matching example in Figure 7.25. Instrument the code to produce
the execution paths reported in the text for this example. That is, on a given test execution,
your tool should compute and print the corresponding test path. Run the following three
test cases and answer questions a–g below:
• subject = “brown owl” pattern = “wl” expected output = 7
• subject = “brown fox” pattern = “dog” expected output = -1
• subject = “fox” pattern = “brown” expected output = -1
(a) Find the actual path followed by each test case.
Solution:
Access PatternIndexInstrument.java on the book website.
t1: java PatternIndexInstrument "brown owl" wl
Pattern string begins at the character 7
Path is [1, 2, 3, 4, 10, 3, 4, 10, 3, 4, 10, 3, 4, 5, 6, 7, 8, 10, 3, 4, 10,
3, 4, 10, 3, 4, 10, 3, 4, 5, 6, 7, 9, 6, 10, 3, 11]
t2: java PatternIndexInstrument "brown fox" dog
Pattern string is not a substring of the subject string
Path is [1, 2, 3, 4, 10, 3, 4, 10, 3, 4, 10, 3, 4, 10, 3, 4, 10, 3, 4, 10,
3, 4, 10, 3, 11]
t3: java PatternIndexInstrument fox brown
Pattern string is not a substring of the subject string
Path is [1, 2, 3, 11]
<!-- page 51 -->
51
(b) For each path, give the du-paths that the path tours in the table at the end of Section
7.3. To reduce the scope of this exercise, consider only the following du-paths: du (10,
iSub), du (2, isPat) , du (5, isPat) , and du (8, isPat) .
Solution:
In the following table, we give information about both direct tours and tours with side-
trips. Speciﬁcally, ‘+’ means ‘tours directly’, ‘-’ means ‘does not tour’, ‘+!’ means
‘tours with def-clear sidetrip’, and ‘-!’ means ‘tours, but sidetrip has def’. Also, we
only consider du-paths from Table 7.5. That is, we ignore the du-paths that are preﬁxes
of other du-paths; see Table 7.3 for details. Note that except for the infeasible du-path
[5, 6, 10, 3, 4] , all-du-paths can be toured directly by some test case; hence when
we apply Best Eﬀort touring later in this exercise, we demand a direct tour.
Source du-path t1 t2 t3
du(10,iSub) [10, 3, 4, 5, 6, 7, 9] + - -
[10, 3, 4, 5, 6, 10] +! - -
[10, 3, 4, 5, 6, 7, 8, 10] + - -
[10, 3, 4, 10] + + -
[10, 3, 11] + + -
du(2,isPat) [2, 3, 4] + + -
[2, 3, 11] -! +! +
du(5,isPat) [5, 6, 10, 3, 4] - - -
[5, 6, 10, 3, 11] +! - -
du(8,isPat) [8, 10, 3, 4] + - -
[8, 10, 3, 11] -! - -
(c) Explain why the du-path [5 , 6, 10, 3, 4] cannot be toured by any test path.
Solution:
Since the value if isPat is set to true in node 5 and not reset on the path [6, 10, 3],
the next node must be 11, not 4. Hence the du path [5, 6, 10, 3, 4] is infeasible.
(d) Select tests from the table at the end of Section 7.3 to complete coverage of the (feasible)
du-paths that are uncovered in question (a).
Solution:
The given tests do not directly tour the following 3 (feasible) du-paths: [10, 3, 4, 5, 6,
10], [5, 6, 10, 3, 11], and [8, 10, 3, 11]. According to Table 7.5, tests (ab,b), (ab,a), and
(ab,ac) respectively tour these du-paths directly. Note that Best Eﬀort touring requires
a direct tour of each feasible du-path.
(e) From the tests above, ﬁnd a minimal set of tests that achieves All-Defs Coverage with
respect to the variable isPat.
Solution:
To start, it’s helpful to extend the table given in part (b) to include the 3 additional tests.
Since direct tours are possible, we leave out the sidetrip information in this version of
the table.
<!-- page 52 -->
52
Source du-path t1 t2 t3 (ab, b) (ab, a) (ab, ac)
du(10,iSub) [10, 3, 4, 5, 6, 7, 9] +
[10, 3, 4, 5, 6, 10] +
[10, 3, 4, 5, 6, 7, 8, 10] +
[10, 3, 4, 10] + +
[10, 3, 11] + + + + +
du(2,isPat) [2, 3, 4] + + + + +
[2, 3, 11] +
du(5,isPat) [5, 6, 10, 3, 4]
[5, 6, 10, 3, 11] + +
du(8,isPat) [8, 10, 3, 4] +
[8, 10, 3, 11] +
For All-Defs (Best Eﬀort Touring) with respect to isPat, we need to tour 3 du-paths,
starting with, respectively, nodes 2, 5, and 8. Possible minimal sets are: {t1, (ab, b)},
{t1, (ab, a)},{(ab, b), (ab, ac)}, or{(ab, a), (ab, ac)}.
(f) From the tests above, ﬁnd a minimal set of tests that achieves All-Uses Coverage with
respect to the variable isPat.
Solution:
For All-Uses (Best Eﬀort Touring) with respect to isPat, we need to tour the 5 feasible
du-paths starting with nodes 2, 5, and 8. Tests t1, t3, and (ab, ac) are always needed
since they are the only tests that tour [8, 10, 3, 4] , [2, 3, 11] , and [8, 10, 3,
11], respectively. In addition, we need either (ab, b) or (ab, a) to tour [2, 3, 4] and
[5, 6, 10, 3, 11] . Hence there are two possible answers: {t1, t 3 (ab, b), (ab, ac)} or
{t1, t 3 (ab, a), (ab, ac)}.
(g) Is there any diﬀerence between All-Uses Coverage and all-DU-Paths Coverage with
respect to the variable isPat in the pat() method?
Solution:
No. The test requirements are the same with respect to isPat. Note, however, that they
are not the same with respect to iSub.
6. Use the method fmtRewrap() for questions a–e below. A compilable version is available
on the book website in the ﬁle FmtRewrap.java. A line-numbered version suitable for this
exercise is available on the book website in the ﬁle FmtRewrap.num.
(a) Draw the control ﬂow graph for the fmtRewrap() method.
Solution:
<!-- page 53 -->
53
Note that in the switch statement, there is a separate node for the case inWord, which,
due to Java semantics, falls through directly to the default case.
(b) For fmtRewrap(), ﬁnd a test case such that the corresponding test path visits the edge
that connects the beginning of the while statement to the S = new String(SArr) +
CR; statement without going through the body of the while loop.
Solution:
There is only one test that does this–the empty string S. It doesn’t matter what N, the
<!-- page 54 -->
54
output line length, is. The resulting path is [1, 2, 19].
(c) List the test requirements for Node Coverage, Edge Coverage, and Prime Path Coverage.
Solution:
• Node Coverage:{ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 }
• Edge Coverage: { (1,2), (2,3), (2,19), (3,4), (3,5), (4,10), (5,6), (5,7), (6,10),
(7,8), (7,9), (8,10), (9,10), (10,11), (10,12), (10,13), (10,16), (10,17), (11,18),
(12,18), (13,14), (13,15), (14,18), (15,18), (16,17), (17,18), (18,2) }
• Prime Path Coverage: There are 403 prime paths for fmt; we don’t list them here.
See the graph tool at http: // www. cs. gmu. edu/~ offutt/ softwaretest/ for a
complete enumeration
To get a grasp on why there are so many prime paths, consider the ”loop” prime
paths starting at node 2. It is possible to take any of 4 paths through the if else
statement, and then combine each of these with 6 paths through the case statement
and return to node 2, yielding 24 prime paths. For node 3, the analysis is more
complex: 4 choices combined with 6 choices to node 2, combined with 2 more choices
(3 or 19), for a total of 48 prime paths.
(d) List test paths that achieve Node Coverage but not Edge Coverage on the graph.
Solution:
This is certainly possible. The key is noticing that it is possible to visit nodes 10, 16,
and 17 without traversing edge (10,17). Test paths are available online. See the graph
tool at http: // www. cs. gmu. edu/~ offutt/ softwaretest/ .
Thanks to Martin Gebert for correcting this solution.
(e) List test paths that achieve Edge Coverage but not prime Path Coverage on the graph.
Solution:
This is certainly possible; you can ﬁnd test paths for Edge Coverage and Prime Path
Coverage online. See the graph tool at http: // www. cs. gmu. edu/~ offutt/ softwaretest/ .
7. Use the method printPrimes() for questions a–f below. A compilable version is available
on the book website in the ﬁle PrintPrimes.java. A line-numbered version suitable for this
exercise is available on the book website in the ﬁle PrintPrimes.num.
(a) Draw the control ﬂow graph for the printPrimes() method.
Instructor Solution Only
(b) Consider test cases t1 = (n = 3) and t2 = (n = 5). Although these tour the same prime
paths in printPrimes(), they do not necessarily ﬁnd the same faults. Design a simple
fault that t2 would be more likely to discover than t1 would.
Instructor Solution Only
(c) For printPrimes(), ﬁnd a test case such that the corresponding test path visits the
edge that connects the beginning of the while statement to the for statement that
appears after the while loop, without going through the body of the while loop.
Instructor Solution Only
<!-- page 55 -->
55
(d) List the test requirements for Node Coverage, Edge Coverage, and Prime Path Coverage.
Instructor Solution Only
(e) List test paths that achieve Node Coverage but not Edge Coverage on the graph.
Instructor Solution Only
(f) List test paths that achieve Edge Coverage but not Prime Path Coverage on the graph.
Instructor Solution Only
8. Consider the equals() method from the java.util.AbstractList<E> class:
public boolean equals (Object o)
{
if (o == this) // A
return true;
if (!(o instanceof List)) // B
return false;
ListIterator<E> e1 = listIterator();
ListIterator<?> e2 = ((List) o).listIterator();
while (e1.hasNext() && e2.hasNext()) // C
{
E o1 = e1.next();
Object o2 = e2.next();
if (!(o1 == null ? o2 == null : o1.equals (o2))) // D
return false;
}
return !(e1.hasNext() || e2.hasNext()); // E
}
(a) Draw a control ﬂow graph for this method. Several possible values can be used for the
node numbers in the graph. Choose something reasonable.
Instructor Solution Only
(b) Label edges and nodes in the graph with the corresponding code fragments. You may
abbreviate predicates as follows when labeling your graph:
A: o == this
B: !(o instanceof List)
C: e1.hasNext() && e2.hasNext()
D: !(o1 == null ? o2 == null : o1.equals(o2))
E: !(e1.hasNext() || e2.hasNext())
Instructor Solution Only
(c) Node coverage requires (at least) four tests on this graph. Explain why.
Instructor Solution Only
(d) Provide four tests (as calls to equals()) that satisfy node coverage on this graph.
Make your tests short. You need to include output assertions. Assume that each test
is independent and starts with the following state:
List<String> list1 = new ArrayList <String>();
List<String> list2 = new ArrayList <String>();
Use the constants null, “ant”, “bat”, etc. as needed.
<!-- page 56 -->
56
Instructor Solution Only
Instructor Solution Only
Instructor Solution Only
Instructor Solution Only
Instructor Solution Only
<!-- page 57 -->
57
