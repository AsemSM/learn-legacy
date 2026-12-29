Exercises, Section 6.1
1. Return to the example at the beginning of the chapter of the two characteristics “File F
sorted ascending” and “File F sorted descending.” Each characteristic has two blocks. Give
test case values for all four combinations of these two characteristics.
Solution:
We have four possibilities. Of course, many values could be used. We give simple strings
using commas to indicate line returns.
TT : cat
TF : cat, dog
FT : dog, cat
FF : dog, cat, possum
2. A tester deﬁned three characteristics based on the input parameter car: Where Made ,
Energy Source , and Size. The following partitionings for these characteristics have at
least two mistakes. Correct them.
Where Made
North America Europe Asia
Energy Source
gas electric hybrid
Size
2-door 4-door hatch-back
Solution:
Where Made is not complete. Add “other”
Size overlaps, a hatch-back could be 2-door or 4-door. Either add “2-door + hatch-back,”
and “4-door + hatch-back,” or create two new characteristics:
Side Doors: 2, 4
Hatch-back: yes, no
3. Answer the following questions for the method search() below:
public static int search (List list, Object element)
// Effects: if list or element is null throw NullPointerException
// else if element is in the list, return an index
// of element in the list; else return -1
// for example, search ([3,3,1], 3) = either 0 or 1
// search ([1,7,5], 2) = -1
Base your answer on the following characteristic partitioning:
Characteristic: Location of element in list
Block 1: element is first entry in list
Block 2: element is last entry in list
Block 3: element is in some position other than first or last
<!-- page 31 -->
31
(a) “Location of element in list” fails the disjointness property. Give an example that
illustrates this.
Instructor Solution Only
(b) “Location of element in list” fails the completeness property. Give an example that
illustrates this.
Instructor Solution Only
(c) Supply one or more new partitions that capture the intent of “Location of element in
list” but do not suﬀer from completeness or disjointness problems.
Instructor Solution Only
4. Derive input space partitioning test inputs for the GenericStack class with the following
method signatures:
• public GenericStack ();
• public void push (Object X);
• public Object pop ();
• public boolean isEmpty ();
Assume the usual semantics for the GenericStack. Try to keep your partitioning simple and
choose a small number of partitions and blocks.
(a) List all of the input variables, including the state variables.
(b) Deﬁne characteristics of the input variables. Make sure you cover all input variables.
Instructor Solution Only
(c) Partition the characteristics into blocks.
Instructor Solution Only
(d) Deﬁne values for each block.
Instructor Solution Only
5. Consider the problem of searching for a pattern string in a subject string. One possible imple-
mentation with a speciﬁcation is on the book website; PatternIndex.java. This particular
version has an incomplete speciﬁcation–and a decent interface-based input domain model
singles out the problematic input! Assignment: ﬁnd the the problematic input, complete the
speciﬁcation, and revise the implementation to match the revised speciﬁcation.
Solution:
The problem is what to do with empty patterns - an easy case for interface-based input domain
models, since the empty string is a standard special case for string types. As written, the
speciﬁcation doesn’t address empty patterns at all – are they everywhere or nowhere?
Note that empty subjects are a diﬀerent matter - the speciﬁcation has a natural interpretation
for empty subjects in that patterns are never found in empty subjects. The JUnit tests in
PatternIndexTest.java address the case of the empty subject.
The implementation is not satisfactory as written, since the result is an exception complaining
about an out-of-bounds index, yet the caller isn’t supplying any indices.
<!-- page 32 -->
32
One good solution is to amend the speciﬁcation to explicitly reject empty patterns with the
exception mechanism:
@throws IllegalArgumentException if pattern is empty
For the implementation to match, it needs an explicit check for an empty pattern, along with
an explicit throws clause:
if (patternLen == 0) throw new IllegalArgumentException("PatternIndex.patternIndex");
Finally a test case should be added to PatternIndexTest.java that calls patternIndex()
with an empty pattern and looks for this exception.
As a forward pointer, the patternIndex() method is subject to signiﬁcant scrutiny in the
graph testing chapter. Yet the resulting tests don’t uncover this anomaly.
<!-- page 33 -->
33
