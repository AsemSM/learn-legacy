Exercises, Section 7.5
1. Use the class BoundedQueue2 for questions a–f below. A compilable version is available on the
book website in the ﬁle BoundedQueue2.java. The queue is managed in the usual circular
fashion.
Suppose we build a FSM where states are deﬁned by the representation variables of Bound-
edQueue2. That is, a state is a 4-tuple deﬁned by the values for [elements, size, f ront, back ].
For example, the initial state has the value [[ null, null ], 0, 0, 0], and the state that results
from pushing an object obj onto the queue in its initial state is [[ obj, null ], 1, 0, 1].
(a) We do not actually care which speciﬁc objects are in the queue. Consequently, there
are really just four useful values for the variable elements. What are they?
Instructor Solution Only
(b) How many states are there?
Instructor Solution Only
(c) How many of these states are reachable?
Instructor Solution Only
<!-- page 65 -->
65
(d) Draw the reachable states in a graph. Be sure to indicate size, font, and back in your
state labels.
Instructor Solution Only
(e) Add edges for the enQueue() and deQueue() methods. (For this assignment, ignore
the exceptional returns, although you should observe that when exceptional returns are
taken, none of the instance variables are modiﬁed.)
Instructor Solution Only
(f) Deﬁne, implement in JUnit, and execute a test set that achieves Edge Coverage. You
might ﬁnd it helps to verify your answer if you write a method that shows the internal
variables after each call.
Instructor Solution Only
2. For the following questions a–c, consider the FSM that models a (simpliﬁed) programmable
thermostat. Suppose the variables that deﬁne the state and the methods that transition
between states are:
partOfDay : {Wake, Sleep}
temp : {Low, High}
// Initially "Wake" at "Low" temperature
// Effects: Advance to next part of day
public void advance();
// Effects: Make current temp higher, if possible
public void up();
// Effects: Make current temp lower, if possible
public void down();
(a) How many states are there?
Instructor Solution Only
(b) Draw and label the states (with variable values) and transitions (with method names).
Notice that all of the methods are total.
Instructor Solution Only
(c) A test case is simply a sequence of method calls. Provide a test set that satisﬁes Edge
Coverage on your graph.
Instructor Solution Only
<!-- page 66 -->
66
