Exercises, Section 8.1
1. List all the clauses for the predicate below:
((f < = g)∧ (X > 0))∨ (M∧ (e < d + c))
Solution:
There are four: f < = g, X > 0, M, and e < d + c.
2. List all the clauses for the predicate below:
(G∨ ((m > a )∨ (s <= o + n))∧ U)
Instructor Solution Only
3. Write the predicate (only the predicate) to represent the requirement: “List all the wireless
mice that either retail for more than $100 or for which the store has more than 20 items.
Also list non-wireless mice that retail for more than $50.”
Solution:
The predicate describing whether to list a given mouse is:
((mouseT ype = wireless)∧ ((retail > 100)∨ (stock > 20)))∨
(¬(mouseT ype = wireless)∧ (retail > 50))
Note: Many students need additional practice with this type of exercise. Typical textbooks
used in discrete structures classes are an excellent source for sample problems.
4. Use predicates (i) through (x) to answer the following questions.
i. p = a∧ (¬b∨ c)
ii. p = a∨ (b∧ c)
iii. p = a∧ b
iv. p = a→ (b→ c)
v. p = a⊕ b
vi. p = a↔ (b∧ c)
vii. p = ( a∨ b)∧ (c∨ d)
viii. p = (¬a∧¬ b)∨ (a∧¬ c)∨ (¬a∧ c)
ix. p = a∨ b∨ (c∧ d)
x. p = ( a∧ b)∨ (b∧ c)∨ (a∧ c)
(a) List the clauses that go with predicate p.
(b) Compute (and simplify) the conditions under which each clause determines predicate
p.
(c) Write the complete truth table for the predicate. Label your rows starting from 1.
Use the format in the example underneath the deﬁnition of Combinatorial Coverage in
Section 8.1.1. That is, row 1 should be all clauses true. You should include columns for
the conditions under which each clause determines the predicate, and also a column for
the value of the predicate itself.
<!-- page 68 -->
68
(d) List all pairs of rows from your table that satisfy General Active Clause Coverage
(GACC) with respect to each clause.
(e) List all pairs of rows from your table that satisfy Correlated Active Clause Coverage
(CACC) with respect to each clause.
(f) List all pairs of rows from your table that satisfy Restricted Active Clause Coverage
(RACC) with respect to each clause.
(g) List all 4-tuples of rows from your table that satisfy General Inactive Clause Coverage
(GICC) with respect to each clause. List any infeasible GICC test requirements.
(h) List all 4-tuples of rows from your table that satisfy Restricted Inactive Clause Coverage
(RICC) with respect to each clause. List any infeasible RICC test requirements.
<!-- page 69 -->
69
Solution for (i), p = a∧ (¬b∨ c)
Instructor Solution Only
<!-- page 70 -->
70
Solution:
Solution for (ii), p = a∨ (b∧ c)
(a) Clauses are a, b, c.
(b) pa = ¬b∨¬ c
pb = ¬a∧ c
pc = ¬a∧ b
(c) Note: Blank cells represent values of ‘F’.
a b c p pa pb pc
1 T T T T
2 T T F T T
3 T F T T T
4 T F F T T
5 F T T T T T
6 F T F T T
7 F F T T T
8 F F F T
(d) GACC pairs for clause a are:{2, 3, 4}×{ 6, 7, 8}.
There is only one GACC pair for clause b: (5, 7).
There is only one GACC pair for clause c: (5, 6).
(e) CACC pairs for clauses a, b, and c are the same as GACC pairs.
(f) RACC pairs for clause a are: (2, 6), (3, 7), (4, 8).
RACC pairs for clauses b and c are the same as CACC pairs.
(g) GICC tuples for a are: no feasible pair for p = F ; (1,5) for p = T .
GICC tuples for b are: (6, 8) for p = F ;{1, 2}×{ 3, 4} for p = T .
GICC tuples for c are: (7, 8) for p = F ;{1, 3}×{ 2, 4} for p = T .
(h) RICC tuples for a are same as GICC.
RICC tuples for b are: (6, 8) for p = F ; (1, 3), (2, 4) for p = T .
RICC tuples for c are: (7, 8) for p = F ; (1, 2), (3, 4) for p = T .
<!-- page 71 -->
71
Solution:
Solution for (iii), p = a∧ b
(a) Clauses are a, b.
(b) pa = b
pb = a
(c) Note: Blank cells represent values of ‘F’.
a b p pa pb
1 T T T T T
2 T F T
3 F T T
4 F F
(d) There is only one GACC pair for clause a: (1, 3).
There is only one GACC pair for clause b: (1, 2).
(e) CACC pairs for clauses a and b are the same as GACC pairs.
(f) RACC pairs for clauses a and b are the same as CACC pairs.
(g) GICC tuples for a are: (2, 4) for p = F ; no feasible pair for p = T .
GICC tuples for b are: (3, 4) for p = F ; no feasible pair for p = T .
(h) RICC tuples for clauses a and b are the same as GICC tuples.
<!-- page 72 -->
72
Solution:
Solution for (iv), p = a→ (b→ c)
(a) Clauses are a, b, c.
(b) pa = b∧¬ c
pb = a∧¬ c
pc = a∧ b
(c) Note: Blank cells represent values of ‘F’.
a b c p pa pb pc
1 T T T T T
2 T T F T T T
3 T F T T
4 T F F T T
5 F T T T
6 F T F T T
7 F F T T
8 F F F T
(d) There is only one GACC pair for clause a: (2, 6).
There is only one GACC pair for clause b: (2, 4).
There is only one GACC pair for clause c: (1, 2).
(e) CACC pairs for clauses a, b, and c are the same as GACC pairs.
(f) RACC pairs for clauses a, b, and c are the same as CACC pairs.
(g) GICC tuples for a are: no feasible pair for p = F ;{1, 3, 4}×{ 5, 7, 8} for p = T .
GICC tuples for b are: no feasible pair for p = F ;{1, 5, 6}×{ 3, 7, 8} for p = T .
GICC tuples for c are: no feasible pair for p = F ;{3, 5, 7}×{ 4, 6, 8} for p = T .
(h) RICC tuples for a are: no feasible pair for p = F ; (1, 5), (3, 7), (4, 8) for p = T .
RICC tuples for b are: no feasible pair for p = F ; (1, 3), (5, 7), (6, 8) for p = T .
RICC tuples for c are: no feasible pair for p = F ; (3, 4), (5, 6), (7, 8) for p = T .
<!-- page 73 -->
73
Solution for (v), p = a⊕ b
Instructor Solution Only
<!-- page 74 -->
74
Solution:
Solution for (vi), p = a↔ (b∧ c)
(a) Clauses are a, b, c.
(b) pa = T
pb = c
pc = b
(c) Note: Blank cells represent values of ‘F’.
a b c p pa pb pc
1 T T T T T T T
2 T T F T T
3 T F T T T
4 T F F T
5 F T T T T T
6 F T F T T T
7 F F T T T T
8 F F F T T
(d) GACC pairs for clause a are:{1, 2, 3, 4}×{ 5, 6, 7, 8}.
GACC pairs for clause b are:{1, 5}×{ 3, 7}.
GACC pairs for clause c are:{1, 5}×{ 2, 6}.
(e) CACC pairs for clause a are: (1, 5)∪{ 2, 3, 4}×{ 6, 7, 8}.
CACC pairs for clause b are: (1, 3), (5, 7) for clause b.
CACC pairs for clause c are: (1, 2), (5, 6) for clause c.
(f) RACC pairs for clause a are: (1, 5), (2, 6), (3, 7), (4, 8).
RACC pairs for clauses b and c are the same as CACC pairs.
(g) There are no GICC tuples for clause a.
GICC tuples for b are: (2, 4) for p = F ; (6, 8) for p = T .
GICC tuples for c are: (3, 4) for p = F ; (7, 8) for p = T .
(h) RICC tuples for clauses a, b, and c are the same as GICC tuples.
<!-- page 75 -->
75
Solution:
Solution for (vii), p = ( a∨ b)∧ (c∨ d)
(a) Clauses are a, b, c, d.
(b) pa = ¬b∧ (c∨ d)
pb = ¬a∧ (c∨ d)
pc = ¬d∧ (a∨ b)
pd = ¬c∧ (a∨ b)
(c) Note: Blank cells represent values of ‘F’.
a b c d p pa pb pc pd
1 T T T T T
2 T T T F T T
3 T T F T T T
4 T T F F T T
5 T F T T T T
6 T F T F T T T
7 T F F T T T T
8 T F F F T T
9 F T T T T T
10 F T T F T T T
11 F T F T T T T
12 F T F F T T
13 F F T T T T
14 F F T F T T
15 F F F T T T
16 F F F F
(d) GACC pairs for clause a are:{5, 6, 7}×{ 13, 14, 15}.
GACC pairs for clause b are:{9, 10, 11}×{ 13, 14, 15}.
GACC pairs for clause c are:{2, 6, 10}×{ 4, 8, 12}.
GACC pairs for clause d are:{3, 7, 11}×{ 4, 8, 12}.
(e) CACC pairs for clauses a, b, c, and d are the same as GACC pairs.
(f) RACC pairs for clause a, (5, 13), (6, 14), (7, 15).
RACC pairs for clause b, (9, 13), (10, 14), (11, 15).
RACC pairs for clause c, (2, 4), (6, 8), (10, 12).
RACC pairs for clause d, (3, 4), (7, 8), (11, 12).
<!-- page 76 -->
76
(g) GICC tuples for a are:
{4, 8}×{ 12, 16} for p = F ;{1, 2, 3}×{ 9, 10, 11} for p = T .
GICC tuples for b are:
{4, 12}×{ 8, 16} for p = F ;{1, 2, 3}×{ 5, 6, 7} for p = T .
GICC tuples for c are:
{13, 14}×{ 15, 16} for p = F ;{1, 5, 9}×{ 3, 7, 11} for p = T .
GICC tuples for d are:
{13, 15}×{ 14, 16} for p = F ;{1, 5, 9}×{ 2, 6, 10} for p = T .
(h) RICC tuples for a are:
(4, 12), (8, 16) for p = F ; (1, 9), (2, 10), (3, 11) for p = T .
RICC tuples for b are:
(4, 8), (12, 16) for p = F ; (1, 5), (2, 6), (3, 7) for p = T .
RICC tuples for c are:
(13, 15), (14, 16) for p = F ; (1, 3), (5, 7), (9, 11) for p = T .
RICC tuples for d are:
(13, 14), (15, 16) for p = F ; (1, 2), (5, 6), (9, 10) for p = T .
<!-- page 77 -->
77
Solution:
Solution for (viii), p = (¬a∧¬ b)∨ (a∧¬ c)∨ (¬a∧ c)
(a) Clauses are a, b, c.
(b) pa = b∨ c
pb = ¬a∧¬ c
pc = a∨ b
(c) Note: Blank cells represent values of ‘F’.
a b c p pa pb pc
1 T T T T T
2 T T F T T T
3 T F T T T
4 T F F T T
5 F T T T T T
6 F T F T T T
7 F F T T T
8 F F F T T
(d) GACC pairs for clause a are:{1, 2, 3}×{ 5, 6, 7}.
GACC pair for clause b is: (6, 8).
GACC pairs for clause c are:{1, 3, 5}×{ 2, 4, 6}.
(e) CACC pairs for clause a are:, (1, 5), (1, 7), (2, 6), (3, 5), (3, 7).
The CACC pair for clause b is the same as GACC pair.
CACC pairs for clause c are: (1, 2), (1, 4), (3, 2), (3, 4), (5, 6).
(f) RACC pair for clause a is: (1, 5), (2, 6), (3, 7).
The RACC pair for clause b is the same as CACC pair.
RACC pairs for clause c are: (1, 2), (3, 4), (5, 6).
(g) GICC tuples for clause a are: no feasible pair for p = F ; (4, 8) for p = T .
GICC tuples for clause b are: (1,3) for p = F ; (2, 4), (2, 7), (5, 4), (5, 7) for p = T .
GICC tuples for clause c are: no feasible pair for p = F ; (7, 8) for p = T .
(h) RICC tuples for clauses a and c are same as GICC tuples.
RICC tuples for clause b are: (1, 3) for p = F ; (2, 4), (5, 7) for p = T .
<!-- page 78 -->
78
Solution for (ix), p = a∨ b∨ (c∧ d)
Instructor Solution Only
<!-- page 79 -->
79
Solution for (x), p = ( a∧ b)∨ (b∧ c)∨ (a∧ c)
Instructor Solution Only
<!-- page 80 -->
80
5. Show that GACC does not subsume PC when the exclusive or operator is used. Assume
p = a⊕ b.
Instructor Solution Only Worked out by Chris Yeung, 21-Oct-2013. Corrected by Yue
Zhang, 27-May-2020.
6. In Section 8.1.6, we introduced the example p = (a∨ b)∧ c, and provided expanded versions
of the clauses using program variables. We then gave speciﬁc values to satisfy PC. We also
gave truth values to satisfy CC. Find values for the program variables given to satisfy CC;
that is, reﬁne the abstract tests into concrete test values.
Instructor Solution Only
7. Reﬁne the GACC, CACC, RACC, GICC, and RICC coverage criteria so that the constraints
on the minor clauses are made more formal.
Solution:
Solution: We’ll start with GACC, and add more constraints we we proceed to RACC. Then,
we’ll repeat the process for GICC and RICC. The goal here is to help students by giving a
more explicit explanation of the test requirements.
We assume p is the predicate, ci is the major clause, cj, j⁄= i are the minor clauses, and pci
is the conditions under which ci determines p.
For each i, GACC has two test requirements: ci = T∧ pci = T and ci = F∧ pci = T . Note
that the values of the minor clauses cj may diﬀer between the two tests.
For each i, CACC has two test requirements: ci = T∧ pci = T and ci = F∧ pci = T .
Additionally, the value of p resulting from the ﬁrst test must diﬀer from the value of p resulting
from the second. Note that the values of the minor clauses cj may diﬀer between the two tests.
For each i, RACC has two test requirements: ci = T∧ pci = T and ci = F∧ pci = T .
Additionally, ci is the only diﬀerence between the two tests. That is, the values of the minor
clauses cj must be identical on the two tests.
For each i, GICC has two pairs of test requirements:
Pair 1: ci = T∧ pci = F∧ p = T . ci = F∧ pci = F∧ p = T .
Pair 2: ci = T∧ pci = F∧ p = F . ci = F∧ pci = F∧ p = F .
The minor clauses cj may diﬀer between the two tests. Often, one of the pairs is infeasible.
For each i, RICC has two pairs of test requirements:
Pair 1: ci = T∧ pci = F∧ p = T . ci = F∧ pci = F∧ p = T .
Pair 2: ci = T∧ pci = F∧ p = F . ci = F∧ pci = F∧ p = F .
Additionally, ci is the only diﬀerence between the two tests in Pair 1 and the two tests in
Pair 2. That is, the values of the minor clauses cj must be identical for the two tests in Pair
1 and identical for the two tests in Pair 2. Again, one of the pairs is often infeasible.
<!-- page 81 -->
81
8. ( Challenging!) Find a predicate and a set of additional constraints so that CACC is infea-
sible with respect to some clause, but GACC is feasible.
Instructor Solution Only
<!-- page 82 -->
82
