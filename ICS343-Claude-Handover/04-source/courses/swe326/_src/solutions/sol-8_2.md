Exercises, Section 8.2
1. Use predicates (i) through (iv) to answer the following questions.
i. f = ab¯c + ¯ab¯c
ii. f = ¯a¯b¯c ¯d + abcd
iii. f = ab + a¯bc + ¯a¯bc
iv. f = ¯a¯c ¯d + ¯cd + bcd
(a) Draw the Karnaugh maps for f and ¯f.
(b) Find the nonredundant prime implicant representation for f and ¯f.
(c) Give a test set that satisﬁes Implicant Coverage (IC) for f.
(d) Give a test set that satisﬁes Multiple Unique True Points (MUTP) for f.
(e) Give a test set that satisﬁes Corresponding Unique True Point and Near False Point
Pair Coverage (CUTPNFP) for f.
(f) Give a test set that satisﬁes Multiple Near False Points (MNFP) for f.
(g) Give a test set that is guaranteed to detect all faults in ﬁgure 8.2.
<!-- page 83 -->
83
Solution:
Solution for f = ab¯c + ¯ab¯c
(a) Karnaugh map for f:
a, b
00 01 11 10
0 1 1
c 1
Karnaugh map for ¯f:
a, b
00 01 11 10
0 1 1
c 1 1 1 1 1
(b) Nonredundant prime implicant representation for f:
f = b¯c
Nonredundant prime implicant representation for ¯f:
¯f = ¯b + c
Note that f is a function of b and c only; a is irrelevant.
(c) For IC we choose the nonredundant prime implicant representations. Other choices are
possible, of course. This leaves three implicants {b¯c, ¯b, c} in f and ¯f collectively. Test
set{xT F, xF T} satisﬁes IC. Note that the second test, which is not a unique true point,
satisﬁes both ¯b and c.
(d) For MUTP, see the online tool.
(e) For CUTPNFP, see the online tool.
(f) For MNFP, see the online tool.
(g) Any version of MUMCUT works; see the online tool.
<!-- page 84 -->
84
Solution:
Solution for f = ¯a¯b¯c ¯d + abcd
(a) Karnaugh map for f:
a, b
00 01 11 10
00 1
cd 01
11 1
10
Karnaugh map for ¯f:
a, b
00 01 11 10
00 1 1 1
cd 01 1 1 1 1
11 1 1 1
10 1 1 1 1
(b) Nonredundant prime implicant representation for f (Note: as given):
f = ¯a¯b¯c ¯d + abcd
Nonredundant prime implicant representation for ¯f:
¯f = a¯b + b¯c + c ¯d + ¯ad
(c) For IC we choose the nonredundant prime implicant representations. Other choices are
possible, of course. This leaves six implicants {¯a¯b¯c ¯d, abcd, a ¯b, b ¯c, c ¯d, ¯ad} in f and ¯f
collectively. Test set {F F F F, T T T T, T F T F, F T F T} satisﬁes IC. Note that the third
and fourth tests, which are not unique true points, each satisfy two implicants.
(d) For MUTP, see the online tool.
(e) For CUTPNFP, see the online tool.
(f) For MNFP, see the online tool.
(g) Any version of MUMCUT works; see the online tool.
<!-- page 85 -->
85
Instructor Solution Only
<!-- page 86 -->
86
Instructor Solution Only
<!-- page 87 -->
87
2 Use the following predicates to answer questions (a) through (f).
• W = (b∧¬ c∧¬ d)
• X = (b∧ d)∨ (¬b¬d)
• Y = (a∧ b)
• Z = (¬b∧ d)
(a) Draw the Karnaugh map for the predicates. Put ab on the top and cd on the side.
Label each cell with W , X, Y , and/or Z as appropriate.
Instructor Solution Only
(b) Find the minimal DNF expression that describes all cells that have more than one
deﬁnition.
Instructor Solution Only
(c) Find the minimal DNF expression that describes all cells that have no deﬁnitions.
Instructor Solution Only
(d) Find the minimal DNF expression that describes X∨ Z.
Instructor Solution Only
(e) Give a test set for X that uses each prime implicant once.
Instructor Solution Only
3 Consider “stuck-at” faults, where a literal is replaced by the constant true or the constant
f alse. These faults do not appear in the fault list given in Table 8.1 or the corresponding
fault detection relationships given in Figure 8.2.
(a) Which fault dominates the stuck-at fault for the constant true? That is, ﬁnd the fault
in ﬁgure 8.2 such that if a test set is guaranteed to detect every occurrence of that fault,
then the test set also detects all stuck-at true faults. Explain your answer.
Solution:
Detecting all LOF (Literal Omission) faults guarantees detecting all stuck-at true faults.
The reason is that omitting a literal is logically the same as replacing a literal by the
constant true.
(b) Which fault dominates the stuck-at fault for the constant f alse? That is, ﬁnd the fault
in ﬁgure 8.2 such that if a test set is guaranteed to detect every occurrence of that fault,
then the test set also detects all stuck-at f alse faults. Explain your answer.
Instructor Solution Only
<!-- page 88 -->
88
