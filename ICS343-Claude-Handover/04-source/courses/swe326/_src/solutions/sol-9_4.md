Exercises, Section 9.4
1. Translate the following SMV machine into a ﬁnite state machine.
MODULE main
#define false 0
#define true 1
VAR
x, y : boolean;
ASSIGN
init (x) := true;
init (y) := true;
next (x) := case
x & y : false;
x : true;
!x & y : false;
!x & !y : true
true : x;
esac;
next (y) := case
!x & y : false
y : true
!y : false
true : y;
esac;
Solution:
The graph should have a sequence of four states, in the order shown, with the ﬁnal state
looping back to itself:
TT – > FT – > FF – > TF – > TF
2. Translate the following ﬁnite state machine into an SMV machine.
Instructor Solution Only
<!-- page 111 -->
111
3. ( Challenging!) Find or write a small SMV speciﬁcation and a corresponding Java imple-
mentation. Restate the program logic in SPEC assertions. Mutate the assertions system-
atically, and collect the traces from (nonequivalent) mutants. Use these traces to test the
implementation.
Instructor Solution Only
<!-- page 112 -->
112
