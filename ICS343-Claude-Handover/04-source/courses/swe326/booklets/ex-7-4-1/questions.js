/* The parts of exercise 7.4 Q1 (Watch), one item each. Key: the authors' published solution (sol-7_4.md), checked by
   ch7/_verify/keys.js. Every part is worked on paper (lists of call sites, pairs and button sequences), so each is tp-steps. */
var ch7w_DT={nodes:['74','76','79','80','82','85','86','88','91','92','94','96','99'],
  edges:'74-76, 76-79, 76-85, 76-91, 76-96, 79-80, 79-82, 80-99, 82-99, 85-86, 85-88, 86-99, 88-99, 91-92, 91-94, 92-99, 94-99, 96-99',
  initial:['74'], final:['99'],
  pos:{74:[3,0],76:[3,1],79:[0,2],85:[2,2],91:[4,2],96:[6,2],80:[0,3],82:[1,3],86:[2,3],88:[3,3],92:[4,3],94:[5,3],99:[3,5]}};
QB.push(
{id:'B-ex-7-4-1-1', part:'a', kind:'tp-steps', ansFrom:'sol', a:'paper',
 prompt:'<p>Draw control flow graphs for the methods in Watch.</p>',
 steps:[
  'List the methods first. Time has <code>changeTime</code> (line 27) and <code>toString</code> (line 53). Watch has its constructor (line 60), <code>toString</code> (line 67) and <code>doTransition</code> (line 74).',
  'The two <code>toString</code> methods and the constructor run straight through, with no decision: each CFG is a single node (or a short chain of nodes), entry to exit.',
  {html:'<code>changeTime</code>: name each node by its line. 29 tests <code>button == UP</code>. Its true branch runs 31, then the test at 32; when <code>minute &gt;= 60</code>, 34 and 35 run and 36 tests the hour, with 37 as its true branch. Its false branch goes to 40, which tests <code>button == DOWN</code> and mirrors the same shape with 42, 43, 45, 46, 47 and 48. Every branch ends at 51.', fig:{graph:'set'}},
  {html:'<code>doTransition</code>: 74 is the entry, where <code>button</code> arrives, and 76 is the switch. It has one edge per case, to 79, 85 and 91, and one to <code>default</code> at 96. Each case is an if-else: 79 goes to 80 or to the call at 82, 85 to 86 or 88, 91 to 92 or 94. Every <code>break</code> leads to the end, 99.', fig:{graph:ch7w_DT}},
  '<p>The question is mainly about the calls. Gluing these CFGs together at every call site gives a graph that must return to three different places from the end of <code>changeTime</code>, and pasting a copy of <code>changeTime</code> into each call makes it balloon. Neither scales.</p><p>What does scale is what parts (b) to (d) do: keep one CFG per method and track only the du-pairs that cross each call site.</p>'
 ],
 why:'One CFG per method, nodes named by line: changeTime branches at 29, 32, 36, 40, 43 and 47; doTransition is a switch at 76 with an if-else per case. Joining them at call sites does not scale.'},

{id:'B-ex-7-4-1-2', part:'b', kind:'tp-steps', ansFrom:'sol', a:'paper',
 prompt:'<p>List all the call sites.</p>',
 steps:[
  'A call site is a statement where one unit calls another. Read each method body for calls, including the hidden ones.',
  'The constructor: lines 62, 63 and 64 each say <code>new Time()</code>, which calls Time\'s constructor. Time declares none, so Java\'s default constructor runs and sets <code>hour</code> and <code>minute</code> to 0.',
  'Watch\'s <code>toString</code>: joining <code>watch</code>, <code>stopwatch</code> and <code>alarm</code> to a string calls each object\'s <code>toString</code>, at lines 69, 70 and 71.',
  '<code>doTransition</code>: <code>watch.changeTime (button)</code> at 82, <code>stopwatch.changeTime (button)</code> at 88, <code>alarm.changeTime (button)</code> at 94.',
  '<p>Nine call sites:</p><p>i. 62, ii. 63, iii. 64: Watch() → Time()<br>iv. 69, v. 70, vi. 71: Watch.toString() → Time.toString()<br>vii. 82, viii. 88, ix. 94: Watch.doTransition() → Time.changeTime()</p><p class="muted">The published list prints line 70 twice; the third toString call, for alarm, is on line 71, as its own part (c) says.</p>'
 ],
 why:'62, 63, 64 (constructor → Time()), 69, 70, 71 (toString → Time.toString()), 82, 88, 94 (doTransition → changeTime()).'},

{id:'B-ex-7-4-1-3', part:'c', kind:'tp-steps', ansFrom:'sol', a:'paper',
 prompt:'<p>List all coupling du-pairs for each call site.</p>',
 steps:[
  'Call sites i to iii (62 to 64) pass nothing and run the default constructor, so they give no pairs of their own.',
  'Call sites iv to vi (69 to 71): the Time object goes in and a String comes back. Time\'s <code>toString</code> never names the object, so call it <code>instance</code>. Going in: the object is used at 55. Coming back: the String defined at 55 is used where it is joined, at 69, 70 or 71. That is 3 + 3 = 6 pairs.',
  '<p>(Watch::toString(), watch, 69) → (Time::toString(), instance, 55)<br>(Watch::toString(), stopwatch, 70) → (Time::toString(), instance, 55)<br>(Watch::toString(), alarm, 71) → (Time::toString(), instance, 55)<br>(Time::toString(), String, 55) → (Watch::toString(), String, 69), and the same to 70 and 71</p>',
  'Call sites vii to ix (82, 88, 94): <code>button</code> is defined at the entry of <code>doTransition</code>, line 74, and first used at 29 in <code>changeTime</code>. One pair per call site, all three written (Watch::doTransition(), button, 74) → (Time::changeTime(), button, 29).',
  {html:'Coming back, <code>changeTime</code> changes the object, so treat the whole object as one variable (as with an array). Follow each path to the end, 51, and keep the last assignment on it: 31 (one UP), 35 (minute rolls over), 37 (hour rolls over), 42 (one DOWN), 46 (minute rolls back), 48 (hour rolls back). 34 and 45 are never last: 35 and 46 always follow them.', fig:{graph:'set', hl:{nodes:['31','35','37','42','46','48']}}},
  '<p>Six last-defs at each of the three call sites: 18 pairs, such as</p><p>(Time::changeTime(), instance, 31) → (Watch::doTransition(), watch, 82)</p><p>doTransition reads nothing after the call, so the published key places the use at the call site itself; the changed object carries the value to the next call.</p>',
  '<p>In all: 6 (toString) + 3 (button) + 18 (changeTime back to doTransition) = <b>27 coupling du-pairs</b>.</p>'
 ],
 why:'6 toString pairs (object in at 55, String back to 69, 70, 71); 3 button pairs (74 → 29); 18 pairs from the last-defs 31, 35, 37, 42, 46, 48 back to 82, 88 and 94.'},

{id:'B-ex-7-4-1-4', part:'d', kind:'tp-steps', ansFrom:'sol', a:'paper',
 prompt:'<p>Create test data to satisfy All-Coupling-Use Coverage for Watch.</p>',
 steps:[
  'All-Coupling-Use: every last-def to every first-use. A test is a sequence of button presses (NEXT changes the mode), and each press of UP or DOWN calls <code>changeTime</code> once and tours one of the six return pairs for the current mode.',
  'The button pairs and the toString pairs are easy: any UP or DOWN in each mode tours the button pair at that call site, and one call of Watch\'s <code>toString</code> tours all six toString pairs.',
  'The hard ones are the rollovers. Start from 0:00. One UP runs line 31. The 60th UP rolls the minute over: line 35. The hour passes 12 only on the 780th UP (60 × 13), which runs line 37.',
  'Going down from 0:00, the first DOWN already makes the minute negative and the hour 0 or less, so it runs line 48, not 42. Presses 2 to 60 run line 42, and the 61st runs line 46.',
  '<p>So UP repeated 780 times and DOWN repeated 61 times tour all six last-defs in a mode. The published answer gives 18 tests, three UP tests (1, 60 and 1440 presses) and three DOWN tests per mode:</p><p>t1 to t6: mode TIME, UP, UP<sup>60</sup>, UP<sup>1440</sup>, DOWN, DOWN<sup>60</sup>, DOWN<sup>1440</sup><br>t7 to t12: the same after one NEXT (STOPWATCH)<br>t13 to t18: the same after two NEXTs (ALARM)</p><p>Together they satisfy All-Coupling-Use. The shortest set is 6 tests: UP<sup>780</sup> and DOWN<sup>61</sup> in each mode, plus a call of toString.</p><p class="muted">The published note pairs single tests with single lines (one DOWN for line 42, 1440 presses for the hour); the presses above show which press runs which line. Long tests like these are exactly what All-Coupling-Use demands.</p>'
 ],
 why:'Per mode, UP 1, 60, 1440 times and DOWN 1, 60, 1440 times (18 tests, published), or UP 780 and DOWN 61 times per mode (6 tests), plus one toString call.'}
);
