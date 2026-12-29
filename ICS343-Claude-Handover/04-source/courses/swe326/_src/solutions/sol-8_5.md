Exercises, Section 8.5
1. For the Memory Seat ﬁnite state machine, complete the test sets for the predicate coverage
criterion (PC) by satisfying the predicates, ensuring reachability, and computing the expected
output.
Solution:
The Memory Seat FSM has ﬁve states and 24 transitions. For each transition, we give the
transition, the predicate, the preﬁx values, and the truth assignments needed to satisfy the
criterion.
(a) Transition: 1 −→ 2
Predicate: Button2 ∧ (Gear = Park ∨ ignition = oﬀ)
Preﬁx: values: Gear = Park, Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage Button2∧ Gear = Park T 2
Button1∧ Gear = Park F 1
(b) Transition: 1 −→ 3
Predicate: sideMirrors ∧ ignition = on
Preﬁx values: Gear = Park, Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage sideMirrors∧ ignition = on T 3
sideMirrors∧ ignition = oﬀ F 1
(c) Pre-state: 1 −→ 3
Predicate: seatBottom ∧ ignition = on
Preﬁx values: Gear = Park, Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBottom∧ ignition = on T 3
seatBottom∧ ignition = oﬀ F 1
(d) Pre-state: 1 −→ 3
Predicate: lumbar ∧ ignition = on
Preﬁx values: Gear = Park, Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage lumbar∧ ignition = on T 3
lumbar∧ ignition = oﬀ F 1
<!-- page 95 -->
95
(e) Pre-state: 1 −→ 3
Predicate: seatBack ∧ ignition = on
Preﬁx values: Gear = Park, Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBack∧ ignition = on T 3
seatBack∧ ignition = oﬀ F 1
(f) Pre-state: 2 −→ 1
Predicate: Button1 ∧ (Gear = Park ∨ ignition = oﬀ)
Preﬁx values: Gear = Park, Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage Button1∧ Gear = Park T 1
Button2∧ Gear = Park F 2
(g) Pre-state: 2 −→ 3
Predicate: sideMirrors ∧ ignition = on
Preﬁx values: Gear = Park, Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage sideMirrors∧ ignition = on T 3
sideMirrors∧ ignition = oﬀ F 2
(h) Pre-state: 2 −→ 3
Predicate: seatBottom ∧ ignition = on
Preﬁx values: Gear = Park, Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBottom∧ ignition = on T 3
seatBottom∧ ignition = oﬀ F 2
(i) Pre-state: 2 −→ 3
Predicate: lumbar ∧ ignition = on
Preﬁx values: Gear = Park, Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage lumbar∧ ignition = on T 3
lumbar∧ ignition = oﬀ F 2
<!-- page 96 -->
96
(j) Pre-state: 2 −→ 3
Predicate: seatBack ∧ ignition = on
Preﬁx values: Gear = Park, Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBack∧ ignition = on T 3
seatBack∧ ignition = oﬀ F 2
(k) Pre-state: 3 −→ 1
Predicate: Button1 ∧ (Gear = Park ∨ ignition = oﬀ)
Preﬁx values: Gear = Park, Button1, ignition=on, sideMirrors
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage Button1∧ Gear = Park T 1
Button2∧ Gear = Park F 2
(l) Pre-state: 3 −→ 2
Predicate: Button2 ∧ (Gear = Park ∨ ignition = oﬀ)
Preﬁx values: Gear = Park, Button1, ignition=on, sideMirrors
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage Button2∧ Gear = Park T 2
Button1∧ Gear = Park F 1
(m) Pre-state: 3 −→ 4
Predicate: Reset ∧ Button1∧ ignition = on
Preﬁx values: Gear = Park, Button1, ignition=on, sideMirrors
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage Reset∧ Button1∧ ignition = on T 4
Reset∧ Button1∧ ignition = oﬀ F 3
(n) Pre-state: 3 −→ 5
Predicate: Reset ∧ Button2∧ ignition = on
Preﬁx values: Gear = Park, Button1, ignition=on, sideMirrors
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage Reset∧ Button2∧ ignition = on T 5
Reset∧ Button2∧ ignition = oﬀ F 3
<!-- page 97 -->
97
(o) Pre-state: 4 −→ 1
Predicate: ignition = oﬀ
Preﬁx values: Gear = Park, Button1, ignition = on, sideMirrors, Reset and Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage ignition = oﬀ T 1
ignition = on F 4
(p) Pre-state: 4 −→ 3
Predicate: sideMirrors ∧ ignition = on
Preﬁx values: Gear = Park, Button1, ignition = on, sideMirrors, Reset and Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage sideMirrors∧ ignition = on T 3
sideMirrors∧ ignition = oﬀ F 1
(q) Pre-state: 4 −→ 3
Predicate: seatBottom ∧ ignition = on
Preﬁx values: Gear = Park, Button1, ignition = on, sideMirrors, Reset and Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBottom∧ ignition = on T 3
seatBottom∧ ignition = oﬀ F 1
(r) Pre-state: 4 −→ 3
Predicate: lumbar ∧ ignition = on
Preﬁx values: Gear = Park, Button1, ignition = on, sideMirrors, Reset and Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage lumbar∧ ignition = on T 3
lumbar∧ ignition = oﬀ F 1
(s) Pre-state: 4 −→ 3
Predicate: seatBack ∧ ignition = on
Preﬁx values: Gear = Park, Button1, ignition = on, sideMirrors, Reset and Button1
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBack∧ ignition = on T 3
seatBack∧ ignition = oﬀ F 1
<!-- page 98 -->
98
(t) Pre-state: 5 −→ 2
Predicate: ignition = oﬀ
Preﬁx values: Gear = Park, Button2, ignition = on, sideMirrors, Reset and Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage ignition = oﬀ T 2
ignition = on F 5
(u) Pre-state: 5 −→ 3
Predicate: sideMirrors ∧ ignition = on
Preﬁx values: Gear = Park, Button2, ignition = on, sideMirrors, Reset and Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage sideMirrors∧ ignition = on T 3
sideMirrors∧ ignition = oﬀ F 2
(v) Pre-state: 5 −→ 3
Predicate: seatBottom ∧ ignition = on
Preﬁx values: Gear = Park, Button2, ignition = on, sideMirrors, Reset and Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBottom∧ ignition = on T 3
seatBottom∧ ignition = oﬀ F 2
(w) Pre-state: 5 −→ 3
Predicate: lumbar ∧ ignition = on
Preﬁx values: Gear = Park, Button2, ignition = on, sideMirrors, Reset and Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage lumbar∧ ignition = on T 3
lumbar∧ ignition = oﬀ F 2
(x) Pre-state: 5 −→ 3
Predicate: seatBack ∧ ignition = on
Preﬁx values: Gear = Park, Button2, ignition = on, sideMirrors, Reset and Button2
Coverage Criteria Test Case Values P Expected Output
(Post-state)
Predicate coverage seatBack∧ ignition = on T 3
seatBack∧ ignition = oﬀ F 2
<!-- page 99 -->
99
2. For the Memory Seat ﬁnite state machine, complete the test sets for the correlated active
clause coverage criterion (CACC) by satisfying the predicates, ensuring reachability, and
computing the expected output.
Instructor Solution Only
<!-- page 100 -->
100
3. For the Memory Seat ﬁnite state machine, complete the test sets for the general inactive
active clause coverage criterion (GICC) by satisfying the predicates, ensuring reachability,
and computing the expected output.
Instructor Solution Only
<!-- page 101 -->
101
4. Redraw Figure 8.7 to have fewer transitions, but more clauses. Speciﬁcally, nodes 1, 2, 4, and
5 each has four transitions to node 3. Rewrite these transitions to have only one transition
from each of nodes 1, 2, 4, and 5 to node 3, and the clauses are connected by ORs. Then
derive tests to satisfy CACC for the four resulting predicates. (You can omit the other
predicates.) Then derive tests to satisfy CACC for the resulting predicates. How do these
tests compare with the tests derived from the original graph?
Instructor Solution Only
5. Consider the following deterministic ﬁnite state machine:
Current State Condition Next State
Idle a∨ b Active
Active a∧ b Idle
Active ¬b WindDown
WindDown a Idle
(a) Draw the ﬁnite state machine.
Instructor Solution Only
(b) This machine does not specify which conditions cause a state to transition back to
itself. However, these conditions can be derived from the existing conditions. Derive
the conditions under which each state will transition back to itself.
Instructor Solution Only
(c) Find CACC tests for each transition from the Active state (including the transition
from Active to Active).
Instructor Solution Only
6. Pick a household appliance such as a watch, calculator, microwave, VCR, clock-radio or
programmable thermostat. Draw the FSM that represents your appliance’s behavior. Derive
abstract tests to satisfy Predicate Coverage, Correlated Active Clause Coverage, and General
Inactive Clause Coverage. (An abstract test is in terms of the model, not the implementation.)
Instructor Solution Only
7. Implement the memory seat FSM. Design an appropriate input language to your imple-
mentation and turn the tests derived for question 1, 2, and 3 into test scripts. Run the
tests.
Instructor Solution Only
<!-- page 102 -->
102
Chapter 9
