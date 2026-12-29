Exercises, Section 6.2
1. Write down all 64 tests to satisfy the All Combinations (ACoC) criterion for the second
categorization of triang()’s inputs in Table 6.2. Use the values in Table 6.3.
Solution:
{(2, 2, 2), (2, 2, 1), (2, 2, 0), (2, 2,−1),
(2, 1, 2), (2, 1, 1), (2, 1, 0), (2, 1,−1),
(2, 0, 2), (2, 0, 1), (2, 0, 0), (2, 0,−1),
(2,−1, 2), (2,−1, 1), (2,−1, 0), (2,−1,−1),
(1, 2, 2), (1, 2, 1), (1, 2, 0), (1, 2,−1),
(1, 1, 2), (1, 1, 1), (1, 1, 0), (1, 1,−1),
(1, 0, 2), (1, 0, 1), (1, 0, 0), (1, 0,−1),
(1,−1, 2), (1,−1, 1), (1,−1, 0), (1,−1,−1),
(0, 2, 2), (0, 2, 1), (0, 2, 0), (0, 2,−1),
(0, 1, 2), (0, 1, 1), (0, 1, 0), (0, 1,−1),
(0, 0, 2), (0, 0, 1), (0, 0, 0), (0, 0,−1),
(0,−1, 2), (0,−1, 1), (0,−1, 0), (0,−1,−1),
(−1, 2, 2), (−1, 2, 1), (−1, 2, 0), (−1, 2,−1),
(−1, 1, 2), (−1, 1, 1), (−1, 1, 0), (−1, 1,−1),
(−1, 0, 2), (−1, 0, 1), (−1, 0, 0), (−1, 0,−1),
(−1,−1, 2), (−1,−1, 1), (−1,−1, 0), (−1,−1,−1)}
2. Write down all 16 tests to satisfy the Pair-Wise (PWC) criterion for the second categorization
of triang()’s inputs in Table 6.2. Use the values in Table 6.3.
Solution:
Note: Lots of possibilities here, as suggested by the ways in which pairs are chosen below.
{(2, 2, 2),
(2, 1, 1),
(2, 0, 0),
(2,−1,−1),
(1, 2, 1),
(1, 1, 2),
(1, 0,−1),
(1,−1, 0),
(0, 2, 0),
(0, 1,−1),
(0, 0, 2),
(0,−1, 1),
(−1, 2,−1),
(−1, 1, 0),
(−1, 0, 1),
(−1,−1, 2)}
3. Write down all 16 tests to satisfy the Multiple Base Choice Coverage (MBCC) for the second
categorization of triang()’s inputs in Table 6.2. Use the values in Table 6.3.
<!-- page 34 -->
34
Solution:
The text suggests both ‘2’ and ‘1’ base choices for side 1. (Other sides still have 1 base choice
of ‘2’). This give two base tests: (2, 2, 2) and (1, 2, 2). According to the formula given in the
text, we get 2(base) + 4 + 6 + 6 = 18 tests. However, 2 of these are redundant, so the result
is 16. To clarify, we list all 18 tests, generated according to the formula:
{(2, 2, 2), //F irst base test
(0, 2, 2), (−1, 2, 2), //V ary f irst characteristic
(2, 1, 2), (2, 0, 2), (2,−1, 2), //V ary second characteristic
(2, 2, 1), (2, 2, 0), (2, 2,−1), //V ary third characteristic
{(1, 2, 2), //Second base test
(0, 2, 2), (−1, 2, 2), //V ary f irst characteristic
(1, 1, 2), (1, 0, 2), (1,−1, 2), //V ary second characteristic
(1, 2, 1), (1, 2, 0), (1, 2,−1), //V ary third characteristic
}
Here are the 16 nonredundant tests:
{(2, 2, 2),
(0, 2, 2), (−1, 2, 2),
(2, 1, 2), (2, 0, 2), (2,−1, 2),
(2, 2, 1), (2, 2, 0), (2, 2,−1),
(1, 2, 2),
(1, 1, 2), (1, 0, 2), (1,−1, 2),
(1, 2, 1), (1, 2, 0), (1, 2,−1)
}
Thanks to Richard Carver for correcting this solution.
4. Answer the following questions for the method intersection() below:
public Set intersection (Set s1, Set s2)
// Effects: If s1 or s2 is null throw NullPointerException
// else return a (non null) Set equal to the intersection
// of Sets s1 and s2
Characteristic: Validity of s1
- s1 = null
- s1 = {}
- s1 has at least one element
Characteristic: Relation between s1 and s2
- s1 and s2 represent the same set
- s1 is a subset of s2
- s2 is a subset of s1
- s1 and s2 do not have any elements in common
(a) Does the partition “Validity of s1” satisfy the completeness property? If not, give a
value for s1 that does not ﬁt in any block.
Instructor Solution Only
(b) Does the partition “Validity of s1” satisfy the disjointness property? If not, give a value
for s1 that ﬁts in more than one block.
<!-- page 35 -->
35
Instructor Solution Only
(c) Does the partition “Relation between s1 and s2” satisfy the completeness property? If
not, give a pair of values for s1 and s2 that does not ﬁt in any block.
Instructor Solution Only
(d) Does the partition “Relation between s1 and s2” satisfy the disjointness property? If
not, give a pair of values for s1 and s2 that ﬁts in more than one block.
Instructor Solution Only
(e) If the “Base Choice” criterion were applied to the two partitions (exactly as written),
how many test requirements would result?
Instructor Solution Only
5. Use the following characteristics and blocks for the questions below.
Characteristics Block 1 Block 2 Block 3 Block 4
Value 1 < 0 0 > 0
Value 2 < 0 0 > 0
Operation + − × ÷
(a) Give tests to satisfy the Each Choice criterion.
Solution:
Four tests are needed.
V1 V2 Op
-2 -2 +
0 0 −
2 2 ×
2 2 ÷
(b) Give tests to satisfy the Base Choice criterion. Assume base choices are Value 1 = > 0,
Value 2 = > 0, and Operation = +.
Solution:
Eight tests are needed.
V1 V2 Op
2 2 +
-2 2 +
0 2 +
2 -2 +
2 0 +
2 2 -
2 2 ×
2 2 ÷
(c) How many tests are needed to satisfy the All Combinations criterion? (Do not list all
the tests!)
Solution:
3 * 3 * 4 = 36
(d) Give tests to satisfy the Pair-Wise Coverage criterion.
Solution:
Pairs: 7 + 7 + 7 + 4 + 4 + 4 = 33
<!-- page 36 -->
36
Since each test can accommodate 3 pairs, at least 11 tests are needed. The best solution
involves one extra test, for a total of 12 tests:
V1 V2 Op
-2 -2 +
-2 0 -
-2 2 ×
2 -2 ÷
2 0 +
0 2 -
0 -2 ×
0 0 ÷
0 2 +
2 -2 -
2 0 ×
-2 2 ÷
Thanks to Kien Nguyen for correcting this solution.
6. Derive input space partitioning test inputs for the BoundedQueue class with the following
signature:
• public BoundedQueue (int capacity); // The maximum number of elements
• public void enQueue (Object X);
• public Object deQueue ();
• public boolean isEmpty ();
• public boolean isFull ();
Assume the usual semantics for a queue with a ﬁxed, maximal capacity. Try to keep your
partitioning simple—choose a small number of partitions and blocks.
(a) List all of the input variables, including the state variables.
Instructor Solution Only
(b) Deﬁne characteristics of the input variables. Make sure you cover all input variables.
Instructor Solution Only
(c) Partition the characteristics into blocks. Designate one block in each partition as the
“Base” block.
Instructor Solution Only
(d) Deﬁne values for each block.
Instructor Solution Only
(e) Deﬁne a test set that satisﬁes Base Choice Coverage (BCC). Write your tests with the
values from the previous step. Be sure to include the test oracles.
Instructor Solution Only
<!-- page 37 -->
37
7. Design an input domain model for the logic coverage web application on the book’s website.
That is, model the logic coverage web application using the input domain modeling technique.
(a) List all of the input variables, including the state variables.
Instructor Solution Only
(b) Deﬁne characteristics of the input variables. Make sure you cover all input variables.
(c) Partition the characteristics into blocks.
(d) Designate one block in each partition as the “Base” block.
Instructor Solution Only
(e) Deﬁne values for each block.
Instructor Solution Only
(f) Deﬁne a test set that satisﬁes Base Choice Coverage (BCC). Write your tests with the
values from the previous step. Be sure to include the test oracles.
Instructor Solution Only
(g) Automate your tests using the web test automation framework HttpUnit. Demonstrate
success by submitting the HttpUnit tests and a screen dump or output showing the
result of execution.
(Note to instructors: HttpUnit is based on JUnit and is quite similar. The
tests must include a URL and the framework issues the appropriate HTTP
request. We usually use this question as a non-required bonus, allowing
students to choose whether to learn HttpUnit on their own. )
<!-- page 38 -->
38
