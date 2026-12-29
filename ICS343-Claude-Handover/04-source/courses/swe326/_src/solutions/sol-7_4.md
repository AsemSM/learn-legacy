Exercises, Section 7.4
1. Use the class Watch in Figures 7.38 and 7.39 in Section 7.5 to answer questions a–d below.
(a) Draw a control ﬂow graph for Watch.
Solution:
The point of this question is getting students to think about how to handle the call
sites. Figure 7.40, which gives control ﬂow graphs for methods doTransition() and
changeTime(), illustrates the problem of trying naively to aggregate control ﬂow graphs.
The alternate approach of expanding each method call into its corresponding graph un-
fortunately causes the control ﬂow graph to balloon in size. Hence, neither approach is
particularly useful. However, just tracking du-pairs accross call-sites, as parts (b), (c),
and (d) do below, does scale.
(b) List all the call sites.
The version in the book does not have line numbers. The answers below use the line
numbers in the following version.
<!-- page 58 -->
58
1 public class Watch
2 {
3 // Constant values for the button (inputs)
4 private static final int NEXT = 0;
5 private static final int UP = 1;
6 private static final int DOWN = 2;
7
8 // Constant values for the state
9 private static final int TIME = 5;
10 private static final int STOPWATCH = 6;
11 private static final int ALARM = 7;
12
13 // Primary state variable
14 private int mode = TIME;
15
16 // Three separate times, one for each state
17 private Time watch, stopwatch, alarm;
18
19 // Inner class keeps track of hours and minutes
20 public class Time
21 {
22 private int hour = 0;
23 private int minute = 0;
24
25 // Increases or decreases the time.
26 // Rolls around when necessary.
27 public void changeTime (int button)
28 {
29 if (button == UP)
30 {
31 minute += 1;
32 if (minute >= 60)
33 {
34 minute = 0;
35 hour += 1;
36 if (hour >= 12)
37 hour = 0;
38 }
39 }
40 else if (button == DOWN)
41 {
42 minute -= 1;
43 if (minute < 0)
44 {
45 minute = 59;
46 hour -= 1;
47 if (hour <= 0)
48 hour = 12;
49 }
50 }
51 } // end changeTime()
52
53 public String toString ()
54 {
55 return (hour + ":" + minute);
56 } // end toString()
57 } // end class Time
58
<!-- page 59 -->
59
59
60 public Watch () // Constructor
61 {
62 watch = new Time();
63 stopwatch = new Time();
64 alarm = new Time();
65 } // end Watch constructor
66
67 public String toString () // Converts values
68 {
69 return ("watch is: " + watch + "\n"
70 + "stopwatch is: " + stopwatch + "\n"
71 + "alarm is: " + alarm);
72 } // end toString()
73
74 public void doTransition (int button) // Handles inputs
75 {
76 switch (mode)
77 {
78 case TIME:
79 if (button == NEXT)
80 mode = STOPWATCH;
81 else
82 watch.changeTime (button);
83 break;
84 case STOPWATCH:
85 if (button == NEXT)
86 mode = ALARM;
87 else
88 stopwatch.changeTime (button);
89 break;
90 case ALARM:
91 if (button == NEXT)
92 mode = TIME;
93 else
94 alarm.changeTime (button);
95 break;
96 default:
97 break;
98 }
99 } // end doTransition()
100 } // end Watch
Solution:
The call sites are:
i. Line 62, Watch::constructor() → Time:constructor()
ii. Line 63, Watch::constructor() → Time:constructor()
iii. Line 64, Watch::constructor() → Time:constructor()
iv. Line 69, Watch::toString() → Time:toString()
v. Line 70, Watch::toString() → Time:toString()
vi. Line 70, Watch::toString() → Time:toString()
vii. Line 82, Watch::doTransition() → Time:changeTime()
viii. Line 88, Watch::doTransition() → Time:changeTime()
ix. Line 94, Watch::doTransition() → Time:changeTime()
(c) List all coupling du-pairs for each call site.
Solution:
<!-- page 60 -->
60
i. Call sites i, ii, and iii are implicit within the constructor for Watch. Since Time
does not have a constructor deﬁned, the default constructor is called (by Java’s
rules, that means the default values are assigned to the instance variales, that is,
hour and minute both get the value 0).
ii. Call sites iv, v, and vi are from Watch’s toString() method to Time’s toString
method. The Time objects are passed in, and a string is returned. Time’s toString()
method does not refer to the object explicitly, so we use “instance” for the variable
name. The six du-pairs are:
A. (Watch::toString(), watch, 69) → (Time::toString(), instance, 55)
B. (Watch::toString(), stopwatch, 70) → (Time::toString(), instance, 55)
C. (Watch::toString(), alarm, 71) → (Time::toString(), instance, 55)
D. (Time::toString(), String, 55) → (Watch::toString(), String, 69)
E. (Time::toString(), String, 55) → (Watch::toString(), String, 70)
F. (Time::toString(), String, 55) → (Watch::toString(), String, 71)
iii. Call sites vii, viii, and ix are from Watch’s doTransition() to Time’s changeTime().
The parameter button is implicitly deﬁned at line 74 (entrance to the method), and
the Time objects are deﬁned within changeTime(). The ﬁrst three coupling du-pairs
have the same line numbers for the last-defs and ﬁrst-uses, so are annoted with the
call site number. Because of the complex logic in changeTime(), it contains six
last-defs of its instance variable (assignments to minute and hour), resulting in 18
coupling du-pairs for values returned to doTransition().
A. Call site vii: (Watch::doTransition(), button, 74) → (Time::changeTime(),
29)
B. Call site viii: (Watch::doTransition(), button, 74) → (Time::changeTime(),
29)
C. Call site vix: (Watch::doTransition(), button, 74) → (Time::changeTime(),
29)
D. (Time::changeTime(), instance, 31) → (Watch::doTransition(), watch, 82)
E. (Time::changeTime(), instance, 35) → (Watch::doTransition(), watch, 82)
F. (Time::changeTime(), instance, 37) → (Watch::doTransition(), watch, 82)
G. (Time::changeTime(), instance, 42) → (Watch::doTransition(), watch, 82)
H. (Time::changeTime(), instance, 46) → (Watch::doTransition(), watch, 82)
I. (Time::changeTime(), instance, 48) → (Watch::doTransition(), watch, 82)
J. (Time::changeTime(), instance, 31) → (Watch::doTransition(), stopwatch, 88)
K. (Time::changeTime(), instance, 35) → (Watch::doTransition(), stopwatch, 88)
L. (Time::changeTime(), instance, 37) → (Watch::doTransition(), stopwatch, 88)
M. (Time::changeTime(), instance, 42) → (Watch::doTransition(), stopwatch, 88)
N. (Time::changeTime(), instance, 46) → (Watch::doTransition(), stopwatch, 88)
O. (Time::changeTime(), instance, 48) → (Watch::doTransition(), stopwatch, 88)
P. (Time::changeTime(), instance, 31) → (Watch::doTransition(), alarm, 94)
Q. (Time::changeTime(), instance, 35) → (Watch::doTransition(), alarm, 94)
<!-- page 61 -->
61
R. (Time::changeTime(), instance, 37) → (Watch::doTransition(), alarm, 94)
S. (Time::changeTime(), instance, 42) → (Watch::doTransition(), alarm, 94)
T. (Time::changeTime(), instance, 46) → (Watch::doTransition(), alarm, 94)
U. (Time::changeTime(), instance, 48) → (Watch::doTransition(), alarm, 94)
(d) Create test data to satisfy All-Coupling-Use Coverage for Watch.
Solution:
This example demonstrates the power of All-Coupline-Use, because it requires some very
long tests. A common concern about test criteria and automated test data generation is
that they might not require long tests. To tour the coupling du-pairs on the “rollover”
assignments of minute at lines 35 and 46, we must increment the watch 60 times. To
tour the coupling du-pairs on the “rollover” assignments of hour at lines 37 and 48, we
must increment the watch 60*24 = 1440 times! The other coupling du-pairs are trivial,
so we only give tests for the 18 coupling du-pairs from changeTime() to doTransition().
i. t1: mode = TIME, button = UP
ii. t2: mode = TIME, button = UP, UP, ..., UP 60 times (we abbreviate this as
U P60)
iii. t3: mode = TIME, button = U P1440
iv. t4: mode = TIME, button = DOWN
v. t5: mode = TIME, button = DOW N 60
vi. t6: mode = TIME, button = DOW N 1440
vii. t7: mode = STOPWATCH, button = UP
viii. t8: mode = STOPWATCH, button = U P60
ix. t9: mode = STOPWATCH, button = U P1440
x. t10: mode = STOPWATCH, button = DOWN
xi. t11: mode = STOPWATCH, button = DOW N 60
xii. t12: mode = STOPWATCH, button = DOW N 1440
xiii. t13: mode = ALARM, button = UP
xiv. t14: mode = ALARM, button = U P60
xv. t15: mode = ALARM, button = U P1440
xvi. t16: mode = ALARM, button = DOWN
xvii. t17: mode = ALARM, button = DOW N 60
xviii. t18: mode = ALARM, button = DOW N 1440
2. Use the class Stutter for questions a–d below. A compilable version is available on the
book website in the ﬁle Stutter.java. A line-numbered version suitable for this exercise is
available on the book website in the ﬁle Stutter.num.
(a) Draw control ﬂow graphs for the methods in Stutter.
Instructor Solution Only
(b) List all the call sites.
Instructor Solution Only
<!-- page 62 -->
62
(c) List all du-pairs for each call site.
Instructor Solution Only
(d) Create test data to satisfy All-Coupling Use Coverage for Stutter.
Instructor Solution Only
3. Use the following program fragment for questions a–e below.
public static void f1 (int x, int y)
{
if (x < y) { f2 (y); } else { f3 (y); };
}
public static void f2 (int a)
{
if (a % 2 == 0) { f3 (2*a); };
}
public static void f3 (int b)
{
if (b > 0) { f4(); } else { f5(); };
}
public static void f4() {... f6()....}
public static void f5() {... f6()....}
public static void f6() {...}
Use the following test inputs:
• t1 = f1 (0, 0)
• t2 = f1 (1, 1)
• t3 = f1 (0, 1)
• t4 = f1 (3, 2)
• t5 = f1 (3, 4)
(a) Draw the call graph for this program fragment.
Solution:
Note that in the call graph, all of the public methods are potentially initial nodes. Final
nodes are not marked in the given diagram. However, the code shown suggests that f2
is ﬁnal (since there is no requirement that further calls are made), and that f6 may be
ﬁnal (no calls are shown). The remaining nodes are not ﬁnal; there is always another
call from f1, f3, f4, and f5.
<!-- page 63 -->
63
(b) Give the path in the graph followed by each test.
Solution:
• t1: [f1, f3, f5, f6]
• t2: [f1, f3, f4, f6]
• t3: [f1, f2]
• t4: [f1, f3, f4, f6]
• t5: [f1, f2, f3, f4, f6]
(c) Find a minimal test set that achieves Node Coverage.
Solution:
Three possibilities:{t1, t2, t3},{t1, t3, t4}, or{t1, t5}.
(d) Find a minimal test set that achieves Edge Coverage.
Solution:
One possibility: {t1, t5}
(e) Give the prime paths in the graph. Which prime path is not covered by any of the tests
above?
Solution:
There are 4 prime paths: { [f1, f2, f3, f4, f6] , [f1, f2, f3, f5, f6] , [f1,
f3, f4, f6] , [f1, f3, f5, f6] }. The second of these paths is not covered by the
given test paths.
4. Use the following methods trash() and takeOut() to answer questions a–c.
1 public void trash (int x) 15 public int takeOut (int a, int b)
2 { 16 {
3 int m, n; 17 int d, e;
4 18
5 m = 0; 19 d = 42*a;
6 if (x > 0) 20 if (a > 0)
7 m = 4; 21 e = 2*b+d;
8 if (x > 5) 22 else
9 n = 3*m; 23 e = b+d;
10 else 24 return (e);
11 n = 4*m; 25 }
12 int o = takeOut (m, n);
13 System.out.println ("o is: " + o);
14 }
(a) Give all call sites using the line numbers given.
Instructor Solution Only
(b) Give all pairs of last-defs and ﬁrst-uses.
Instructor Solution Only
(c) Provide test inputs that satisfy all-coupling-uses (note that trash() only has one input).
Instructor Solution Only
<!-- page 64 -->
64
