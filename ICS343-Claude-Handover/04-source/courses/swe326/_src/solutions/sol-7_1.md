Exercises, Section 7.1
1. Give the sets N, N0, Nf, and E for the graph in Figure 7.2.
Solution:
N ={1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
N0 ={1, 2, 3}
Nf ={8, 9, 10}
E ={(1, 4), (1, 5), (2, 5), (3, 6), (3, 7), (4, 8), (5, 8), (5, 9),
(6, 2), (6, 10), (7, 10), (9, 6),}
Thanks to Aya Salah, Steven Dastvan, and Rich Dillon for correcting this solution.
2. Give a path that is not a test path in Figure 7.2.
Solution:
Obviously, there are many possibilities. [5, 9, 5, 10] is not a test path because it does not
start in an initial node. [2, 5, 9, 5] is not a test path because it does not end in a ﬁnal node.
3. List all test paths in 7.2.
Solution:
There are an unbounded number of these. In particular, any path that visits the loop[2, 5, 9, 6]
can be extended indeﬁnitely. We list some of the shorter test paths below. [1, 4, 8], [1, 5, 8],
[1, 5, 9], [1, 5, 9, 6, 2, 5, 9], [1, 5, 9, 6, 10], [2, 5, 9], [2, 5, 9, 6, 2, 5, 9], [2, 5, 9, 6, 10],
[3, 6, 10], [3, 6, 2, 5, 9], [3, 6, 2, 5, 9, 6, 2, 5, 9], [3, 7, 10].
4. In Figure 7.5, ﬁnd test case inputs such that the corresponding test path visits edge (2 , 4).
Solution:
As noted in the ﬁgure, input (a = 0, b = 1) works.
<!-- page 40 -->
40
