Exercises, Section 9.2
1. Provide reachability conditions, infection conditions, propagation conditions, and test case
values to kill mutants 2, 4, 5, and 6 in Figure 9.1.
Instructor Solution Only
2. Answer questions (a) through (d) for the mutant on line 5 in the method findVal().
(a) If possible, ﬁnd test inputs that do not reach the mutant.
Solution:
findVal: The mutant is always reached, even if x = null .
(b) If possible, ﬁnd test inputs that satisfy reachability but not infection for the mutant.
Solution:
findVal: Infection always occurs, even if x = null , because i always has the wrong
value after initialization in the loop.
(c) If possible, ﬁnd test inputs that satisfy reachability and infection, but not propagation
for the mutant.
Solution:
findVal: As long as the last occurrence of val isn’t at numbers[0], the correct output is
returned. Examples are: (numbers, val) = ([1, 1], 1) or ([-1, 1], 1) or (null,
0).
(d) If possible, ﬁnd test inputs that strongly kill the mutants.
Solution:
findVal: Any input with val only in numbers[0] works. An example is: (numbers,
val) = ([1, 0], 1)
/**
* Find last index of element
*
* @param numbers array to search
* @param val value to look for
* @return last index of val in numbers; -1 if absent
* @throws NullPointerException if numbers is null
*/
1. public static int findVal(int numbers[], int val)
2. {
3. int findVal = -1;
4.
5. for (int i=0; i<numbers.length; i++)
5’. // for (int i=(0+1); i<numbers.length; i++)
6. if (numbers [i] == val)
7. findVal = i;
8. return (findVal);
9. }
3. Answer questions (a) through (d) for the mutant on line 6 in the method sum().
(a) If possible, ﬁnd test inputs that do not reach the mutant.
Instructor Solution Only
(b) If possible, ﬁnd test inputs that satisfy reachability but not infection for the mutant.
Instructor Solution Only
<!-- page 106 -->
106
(c) If possible, ﬁnd test inputs that satisfy reachability and infection, but not propagation
for the mutant.
Instructor Solution Only
(d) If possible, ﬁnd test inputs that strongly kill the mutants.
Instructor Solution Only
/**
* Sum values in an array
*
* @param x array to sum
*
* @return sum of values in x
* @throws NullPointerException if x is null
*/
1. public static int sum(int[] x)
2. {
3. int s = 0;
4. for (int i=0; i < x.length; i++) }
5. {
6. s = s + x[i];
6’. // s = s - x[i]; //AOR
7. }
8. return s;
9. }
4. Refer to the patternIndex() method in the PatternIndex program in Chapter 7. Consider
Mutant A and Mutant B given below. Implementations are available on the book website in
ﬁles PatternIndexA.java and PatternIndexB.java.
while (isPat == false && isub + patternLen - 1 < subjectLen) // Original
while (isPat == false && isub + patternLen - 0 < subjectLen) // Mutant A
isPat = false; // Original (Inside the loops, not the declaration)
isPat = true; // Mutant B
Answer the following questions for each mutant.
Instructor Solution Only
(a) If possible, design test inputs that do not reach the mutants.
Instructor Solution Only
(b) If possible, design test inputs that satisfy reachability but not infection for the mu-
tants.
Instructor Solution Only
(c) If possible, design test inputs that satisfy reachability and infection, but not propa-
gation for the mutants.
Instructor Solution Only
(d) If possible, design test inputs that strongly kill the mutants.
Instructor Solution Only
5. Why does it make sense to remove ineﬀective test cases?
Instructor Solution Only
<!-- page 107 -->
107
6. Deﬁne 12 mutants for the following method cal() using the eﬀective mutation operators
given previously. Try to use each mutation operator at least once. Approximately how many
mutants do you think there would be if all mutants for cal() were created?
public static int cal (int month1, int day1, int month2,
int day2, int year)
{
//***********************************************************
// Calculate the number of Days between the two given days in
// the same year.
// preconditions : day1 and day2 must be in same year
// 1 <= month1, month2 <= 12
// 1 <= day1, day2 <= 31
// month1 <= month2
// The range for year: 1 ... 10000
//***********************************************************
int numDays;
if (month2 == month1) // in the same month
numDays = day2 - day1;
else
{
// Skip month 0.
int daysIn[] = {0, 31, 0, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
// Are we in a leap year?
int m4 = year % 4;
int m100 = year % 100;
int m400 = year % 400;
if ((m4 != 0) || ((m100 ==0) && (m400 != 0)))
daysIn[2] = 28;
else
daysIn[2] = 29;
// start with days in the two months
numDays = day2 + (daysIn[month1] - day1);
// add the days in the intervening months
for (int i = month1 + 1; i <= month2-1; i++)
numDays = daysIn[i] + numDays;
}
return (numDays);
}
Instructor Solution Only
7. Deﬁne 12 mutants for the following method power() using the eﬀective mutation operators
given previously. Try to use each mutation operator at least once. Approximately how many
mutants do you think there would be if all mutants for power() were created?
Instructor Solution Only
<!-- page 108 -->
108
public static int power (int left, int right)
{
//**************************************
// Raises left to the power of right
// precondition : right >= 0
// postcondition: Returns left**right
//**************************************
int rslt;
rslt = left;
if (right == 0)
{
rslt = 1;
}
else
{
for (int i = 2; i <= right; i++)
rslt = rslt * left;
}
return (rslt);
}
Instructor Solution Only
8. The fundamental premise of mutation was stated as: “ In practice, if the software contains
a fault, there will usually be a set of mutants that can be killed only by a test case that also
detects that fault .”
(a) Give a brief argument in support of the fundamental mutation premise.
Instructor Solution Only
(b) Give a brief argument against the fundamental mutation premise.
Instructor Solution Only
9. Try to design mutation operators that subsume Combinatorial Coverage. Why wouldn’t we
want such an operator?
Instructor Solution Only
10. Look online for the tool Jester ( jester.sourceforge.net), which is based on JUnit. Based
on your reading, evaluate Jester as a mutation-testing tool.
Instructor Solution Only
11. Download and install the Java mutation tool muJava from the book website. (Direct URL:
http://cs.gmu.edu/∼offutt/mujava/) Enclose the method cal() from question 6 inside
a class, and use muJava to test cal(). Use all the operators. Design tests to kill all non-
equivalent mutants. Note that a test case is a method call to cal().
Instructor Solution Only
Instructor Solution Only
(a) How many mutants are there?
Instructor Solution Only
Instructor Solution Only
Instructor Solution Only
<!-- page 109 -->
109
(b) How many test cases do you need to kill the non-equivalent mutants?
Instructor Solution Only
(c) What mutation score were you able to achieve before analyzing for equivalent mutants?
Instructor Solution Only
(d) How many equivalent mutants are there?
Instructor Solution Only
Instructor Solution Only
Instructor Solution Only
<!-- page 110 -->
110
