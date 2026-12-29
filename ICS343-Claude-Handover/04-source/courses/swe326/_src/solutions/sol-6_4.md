Exercises, Section 6.4
1. The restriction on interleaving next() and remove() calls is quite complex. The JUnit tests
in IteratorTest.java only devote one test for this situation, which may not be enough.
Reﬁne the input domain model with one or more additional characteristics to probe this
behavior, and implement these tests in JUnit.
Instructor Solution Only
2. ( Challenging!) It is possible to modify an ArrayList without using the remove() method
and yet have a subsequent call toremove() fail to throw ConcurrentModificationException.
Develop a (failing!) JUnit test that exhibits this behavior.
Instructor Solution Only
<!-- page 39 -->
39
Chapter 7
