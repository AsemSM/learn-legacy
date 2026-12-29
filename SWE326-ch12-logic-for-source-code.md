# SWE 326, Chapter 12: Logic coverage for source code

The whole of Chapter 12 (book sections 8.1.6 and 8.3). Every slide is here, with every clickable example written out in full.

Notation used throughout:

- **p** is the predicate (the whole condition). **c** is the clause we are studying, called the **major clause**. The other clauses are the **minor clauses**.
- **p_c** (read "p sub c") is the condition on the minor clauses under which c determines p. **p_a**, **p_b**, **p_c**, **p_d** are the same idea for each clause.
- In a row of requirements, the **major clause is written in capitals** (T or F) and the minor clauses in lowercase (t or f). A row with no major clause is all lowercase.
- **Row** is a line of the truth table, counted from row 1 = all true down to the last row = all false. T F T is row 3 of a three-clause table.
- **¬** is not, **∧** is and, **∨** is or, **⊕** is exclusive or (XOR). In Java, ! is not, && is and, || is or.
- **Reachability condition** is the condition, over the clauses, that a run must meet to arrive at a line. **Prefix values** are the inputs that make a test arrive there.
- **Internal variable** is a variable local to the method (like dTemp) that a test cannot set directly.
- **Short circuit**: Java stops reading a && or || as soon as the result is known, so some clauses are never evaluated.
- **Subsumes**: criterion X subsumes Y if every test set meeting X also meets Y.
- The XOR laws of Chapter 11 are used again: true ⊕ x = ¬x, false ⊕ x = x, x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y), De Morgan (¬(x ∧ y) = ¬x ∨ ¬y, ¬(x ∨ y) = ¬x ∧ ¬y), x ∧ ¬x = false.

---

## Start of the chapter

### Slide 1. Logic coverage for source code: from the truth values you need to the inputs you type

The last chapter ended with truth values: "clause a true, b false, and p must flip". A program cannot be handed a truth value. It is handed inputs, a temperature or a list of words, and it works out the clause values for itself.

This chapter closes that gap. It turns the rows a criterion asks for into inputs you can type, first on a small predicate and then on a real method from a household thermostat.

Two obstacles appear on the way: getting execution to the decision at all, and controlling variables the test cannot set. Every step the written exam asks for is done here in full.

| Section | What you will be able to do |
|---|---|
| Satisfying values | Turn a row of truth values into values for program variables |
| Predicates from code | Find the predicates of a method and give each clause a letter |
| Reachability and dTemp | Write each predicate's reachability condition; control an internal variable |
| PC and CC on Thermostat | Solve a row for inputs and state the expected result |
| CACC on Thermostat | Derive the CACC rows, drop duplicates and give six concrete tests |
| Transformation and side effects | Explain why nested ifs do not give ACC, and why side effects defeat control |

**Remember:** A criterion gives rows; a test needs inputs. Solve each row for inputs, and mind reachability and internal variables.

---

### Slide 2. Four steps from a program to its logic tests

Logic coverage of code follows one procedure, done in the same order every time.

Steps 1 to 3 repeat the last chapter: find each decision's predicate, give each clause a letter, and list the rows the criterion needs.

Step 4 is new: find program inputs that produce each row. Some rows can never happen, because they contradict the condition for reaching the decision. Those rows are dropped. The rest of the chapter does each step on real code.

The four steps, with what you write down at each (on the slide you step through them):

| Step | What you do | What you write down (example from the thermostat method) |
|---|---|---|
| 1. Extract the predicates | from every if, switch and loop condition, by line number | lines 28 to 30, line 34 |
| 2. Abbreviate the clauses | one letter per clause | a: curTemp < dTemp − thresholdDiff |
| 3. Apply the criterion | PC, CC, GACC, CACC or RACC: the rows it needs | T t f t |
| 4. Find inputs for each row | and the expected result; drop rows no input can produce | curTemp = 63, overTemp = 65, ... |

The examples come from the thermostat method worked later; they are illustrations, not to memorise.

**Remember:** Extract predicates, abbreviate clauses, get the rows the criterion needs, then find inputs for each row.

---

## Section 1: Satisfying values

### Slide 3. A row of truth values becomes values for program variables

Start small, to see how a row of truth values becomes inputs. This predicate has three clauses, and each clause stands for a piece of Java:

> p = (a ∨ b) ∧ c

Clause a is x < y (two int variables compared); b is done, a boolean variable; and c is list.contains(str) (a list and a string).

Predicate coverage needs p true once and false once, say the rows t t t and t t f (capitals mark the major clause, lowercase the minor ones; here no clause is major yet, so all are lowercase). Each row is then **refined**: you choose values for x, y, done, list and str that give every clause the row's value. A clause value is a condition, and any values that meet it will do.

The two tests, as the table shows them (on the slide you choose a test to see each clause worked out):

| Test | x | y | done | list | str | a | b | c | p |
|---|---|---|---|---|---|---|---|---|---|
| Test 1 (p true) | 3 | 5 | true | [Rat, Cat, Dog] | Cat | T | T | T | T |
| Test 2 (p false) | 0 | 7 | true | [Red, White] | Blue | T | T | F | F |

Test 1, each clause worked out:

- a: x < y → 3 < 5 → true
- b: done → true
- c: [Rat, Cat, Dog] contains Cat → true
- p: (true ∨ true) ∧ true → true

Test 2, each clause worked out:

- a: x < y → 0 < 7 → true
- b: done → true
- c: [Red, White] contains Blue → false
- p: (true ∨ true) ∧ false → false

Clause a is true in both tests, from 3 < 5 and from 0 < 7. The same clause value can come from many values.

**Remember:** Refine each row into variable values; the same clause value can come from many values.

---

### Slide 4. Active clause rows come from the determination conditions

Predicate coverage left the minor clauses free; the active clause criteria fix them as well. For each major clause, the last chapter's XOR method gives the condition under which that clause determines p, written p_c:

- p_a = ¬b ∧ c
- p_b = ¬a ∧ c
- p_c = a ∨ b

GACC asks for each clause true and false while its condition holds: **six requirements**. The major clause's value is in capitals; the minor clauses come from the formulas. For a = T, p_a needs b false and c true: T f t.

Row is that assignment's line in the truth table, counted from row 1 = TTT down to row 8 = FFF, so T F T is row 3. Six requirements land on only four rows, so **four tests** do: rows 3, 5, 6, 7.

(a ∨ b) ∧ c. On the slide you pick one requirement at a time:

| Major | a | b | c | p | Row | Test |
|---|---|---|---|---|---|---|
| a = T | **T** | f | t | T | 3 | 1 |
| a = F | **F** | f | t | F | 7 | 2 |
| b = T | f | **T** | t | T | 5 | 3 |
| b = F | f | **F** | t | F | 7 | 2 |
| c = T | t | f | **T** | T | 3 | 1 |
| c = F | f | t | **F** | F | 6 | 4 |

Two requirements repeat a row: "a = T" and "c = T" are both row 3, and "a = F" and "b = F" are both row 7. One test serves both.

The inputs for each test (the deck gives these four sets):

| Test | Row | x | y | done | list | str |
|---|---|---|---|---|---|---|
| 1 | 3 | 3 | 5 | false | [Rat, Cat, Dog] | Cat |
| 2 | 7 | 6 | 2 | false | [Rat, Cat, Dog] | Cat |
| 3 | 5 | 6 | 2 | true | [Rat, Cat, Dog] | Cat |
| 4 | 6 | 6 | 2 | true | [Red, White] | Blue |

**Remember:** (a ∨ b) ∧ c: six GACC requirements, two duplicates, four tests (rows 3, 5, 6, 7).

---

### Slide 5. When the program rules out rows, RACC can fail where CACC still works

For clause c the three flavours differ. The truth table for p = (a ∨ b) ∧ c, with the column p_c (T where c determines p):

| Row | a | b | c | p | p_c |
|---|---|---|---|---|---|
| 1 | T | T | T | T | T |
| 2 | T | T | F | F | T |
| 3 | T | F | T | T | T |
| 4 | T | F | F | F | T |
| 5 | F | T | T | T | T |
| 6 | F | T | F | F | T |
| 7 | F | F | T | F | |
| 8 | F | F | F | F | |

c determines p in rows 1, 2, 3, 4, 5 and 6: p_c = a ∨ b. The rows where c is true are 1, 3, 5; where c is false, 2, 4, 6.

- **GACC and CACC** accept any pair of a true row with a false row: 3 × 3 = **9 pairs**.
- **RACC** keeps only the pairs whose minor clauses match: **(1, 2), (3, 4), (5, 6)**.

Now suppose the program's meaning rules out rows 2, 3 and 6: no inputs can produce them. They are struck. Every RACC pair uses a struck row, so **RACC for c is infeasible**, while the CACC pairs **(1, 4) and (5, 4)** remain.

RACC is also not known to find more faults than CACC. CACC is usually the practical choice, and the one used from here on.

**Remember:** Infeasible rows can make RACC impossible while CACC still works; CACC is usually the practical choice.

---

### Slide 6. Practice, Satisfying values

**Question 1.** In the predicate `if ((x < y || done) && list.contains (str))`, a is x < y, b is the boolean done, and c is list.contains(str). Which values give the row a = F, b = T, c = T?

- A. x = 3, y = 5, done = true, list = [Rat, Cat], str = Cat
- B. x = 5, y = 3, done = true, list = [Rat, Cat], str = Cat
- C. x = 5, y = 3, done = false, list = [Rat, Cat], str = Cat
- D. x = 5, y = 3, done = true, list = [Rat, Cat], str = Dog

**Answer: B.** 5 < 3 is false (a = F), done is true (b = T), and the list holds Cat (c = T). A has 3 < 5 true, so a is true. C has done false, so b is false. D has Dog, which is not in the list, so c is false.

**Question 2.** For p = (a ∨ b) ∧ c, clause c determines p in rows 1 to 6. Suppose the program can never produce rows 2, 3 and 6 (struck). What happens to the active clause criteria for clause c?

- A. Both CACC and RACC can still be met
- B. CACC becomes infeasible, but RACC can still be met
- C. Both CACC and RACC become infeasible
- D. RACC becomes infeasible, but CACC can still be met

**Answer: D.** RACC pairs for c are (1, 2), (3, 4), (5, 6), all using a struck row. CACC pairs (1, 4) and (5, 4) remain. A is wrong because every RACC pair is gone. B is the wrong way round: CACC is the looser criterion. C is wrong because CACC still has (1, 4) and (5, 4).

---

## Section 2: Predicates from code

### Slide 7. In programs, the hard part is getting there

In a program, predicates come from decisions: if and switch statements and the conditions of for, while and do-until loops. Most have a single clause, and with one clause every criterion collapses to predicate coverage.

So choosing truth values is rarely the problem. Getting the test to the decision, with the right values there, is. Two obstacles stand in the way:

- **Reachability:** the run must first arrive at the decision.
- **Internal variables:** a clause may read a variable local to the method, which no test can set. It must be traced back to the inputs, right to left along the chain.

Controlling internal variables is undecidable in general, so logic coverage of code is mostly a unit-testing tool.

The chain the figure shows (an illustration of why internal variables are hard):

program inputs (what the test sets) → a complex function (computes an index) → table[index] (a lookup) → X (internal variable) → if (X > 10 ...) (the decision)

The program runs left to right. The tester works right to left: from the value X must have, to the table entry, to the index, to an input that produces it. The clause is written in X, but only the inputs can be chosen.

**Remember:** Two obstacles: reachability (values that reach the decision) and internal variables (values the test cannot set directly).

---

### Slide 8. Thermostat: find the predicates

The running example is turnHeaterOn(). It belongs to class Thermostat, part of a household programmable thermostat, and decides whether to switch the heater on and for how long.

It reads the class's fields (curTemp, thresholdDiff, override, overTemp, timeSinceLastRun, minLag, period, day), each set before the call by a setter method. Its one parameter, pSet, holds the temperatures the user has programmed.

Step 1, extracting the predicates, lists each decision's predicate by line number. There are two: **lines 28 to 30**, and **line 34**. The else on line 40 has none of its own; it runs when lines 28 to 30 are false.

The listing, with the line numbers used from here on (Thermostat.turnHeaterOn(), lines 24 to 44 of the class):

```
24     public boolean turnHeaterOn (ProgrammedSettings pSet)
25     {
26        int dTemp = pSet.getSetting (period, day);
27
28        if (((curTemp < dTemp - thresholdDiff) ||
29             (override && curTemp < overTemp - thresholdDiff)) &&
30             (timeSinceLastRun > minLag))
31        { // Turn on the heater
32           // How long? Assume 1 minute per degree (Fahrenheit)
33           int timeNeeded = curTemp - dTemp;
34           if (override)
35              timeNeeded = curTemp - overTemp;
36           setRunTime (timeNeeded);
37           setHeaterOn (true);
38           return (true);
39        }
40        else
41        {
42           setHeaterOn (false);
43           return (false);
44        }
```

On the slide you press a label to light its lines:

- **line 26:** decides nothing, but it sets dTemp, the programmed temperature that the first clause reads.
- **lines 28 to 30:** the first predicate: four clauses joined by || and &&. Every run reaches it.
- **line 34:** the second predicate, override. It sits inside the if block, so only runs where lines 28 to 30 are true reach it.
- **line 40:** the else has no predicate of its own. It runs when lines 28 to 30 are false.

**Remember:** Thermostat has two predicates: lines 28 to 30 and line 34. The else (line 40) has none.

---

### Slide 9. Thermostat: abbreviate the clauses

The predicate on lines 28 to 30 has four clauses and seven variables: curTemp, dTemp, thresholdDiff, override, overTemp, timeSinceLastRun and minLag. Step 2, abbreviating the clauses, gives each clause a letter, marked on the code.

| Letter | Clause | Meaning |
|---|---|---|
| a | curTemp < dTemp − thresholdDiff | the room is colder than the programmed temperature, by more than the threshold |
| b | override | a person has typed in an override temperature |
| c | curTemp < overTemp − thresholdDiff | the room is colder than that override temperature, by more than the threshold |
| d | timeSinceLastRun > minLag | the heater has rested longer than the minimum lag |

With the letters, the two predicates read:

- lines 28 to 30: **p = (a ∨ (b ∧ c)) ∧ d**
- line 34: **b**

The code with each clause tagged (lines 28 to 30, and line 34):

```
28  if (((curTemp < dTemp - thresholdDiff)[a] ||
29       ((override)[b] && (curTemp < overTemp - thresholdDiff)[c])) &&
30       (timeSinceLastRun > minLag)[d])
 ...
34     if (override)[b]
```

curTemp and thresholdDiff appear in both a and c, which will matter when values are chosen. Some printings write clause d as timeSinceLastRun.greaterThan(minLag); the code uses >.

**Remember:** a: curTemp < dTemp − thresholdDiff, b: override, c: curTemp < overTemp − thresholdDiff, d: timeSinceLastRun > minLag.

---

### Slide 10. Practice, Predicates from code

**Question 1.** Logic coverage of program code is mostly used in unit and module testing, not on whole programs. Which reason explains this?

- A. Most predicates in real programs have only one clause
- B. Short-circuit evaluation hides clauses from the tests
- C. Active clause coverage needs too many tests on large predicates
- D. Internal variables must be traced back to inputs, often undecidable

**Answer: D.** Reaching a decision and controlling the internal variables its clauses read gets harder as the program grows; controlling them is undecidable in general. A is true, but it only makes every criterion collapse to predicate coverage; it says nothing about program size. B is a per-test effect, not the reason. C is wrong because ACC needs about two tests per clause, which grows slowly.

---

## Section 3: Reachability and dTemp

### Slide 11. Reachability: the condition for arriving at each decision

Before choosing values, write each predicate's **reachability condition**: the condition, over the clauses, that a run must meet to arrive at that line. Inputs that meet it are the test's **prefix values**: the part of a test that gets the run there.

For turnHeaterOn(), with p = (a ∨ (b ∧ c)) ∧ d the predicate on lines 28 to 30:

- **Lines 28 to 30:** every run arrives at the first decision. Condition: **True**.
- **Line 34:** it sits inside the if block, so the condition is **p = (a ∨ (b ∧ c)) ∧ d**. Both predicate coverage tests for line 34 must also make p true; with b false, that forces a and d true.
- **The else (line 40):** **¬p = ¬d ∨ (¬a ∧ (¬b ∨ ¬c))**.

Some printings simplify ¬p to ¬c ∨ (¬a ∧ (¬b ∨ ¬d)), which swaps c and d; a, b, d true with c false tells them apart (p is true there, so the if runs, but that printing's form is true through ¬c).

The figure lists all four lines (line 35 as well) with the condition for each. Pressing a clause flips it. The default view has a = T, b = F, c = T, d = T:

| Line | Reachability condition | value | this run |
|---|---|---|---|
| 28 to 30 | True | T | reached |
| 34 | (a ∨ (b ∧ c)) ∧ d | T | reached |
| 35 | ((a ∨ (b ∧ c)) ∧ d) ∧ b | F | not reached |
| 40 (else) | ¬d ∨ (¬a ∧ (¬b ∨ ¬c)) | F | not reached |

Here p is true with b false: line 34 is reached and its test of b comes out false, the second PC test for line 34.

Other views (the same table with a clause flipped; the value of each line is computed from the conditions in the table):

| Clause values | p | Line 28 to 30 | Line 34 | Line 35 | Line 40 (else) | Slide note |
|---|---|---|---|---|---|---|
| a T, b T, c T, d T | T | reached | reached | reached | not reached | p is true and b is true: lines 34 and 35 run |
| a T, b F, c T, d T (default) | T | reached | reached | not reached | not reached | p true with b false: line 34 reached, b false |
| a T, b F, c F, d T | T | reached | reached | not reached | not reached | same as the default: c does not matter when a is true |
| a F, b F, c T, d T | F | reached | not reached | not reached | reached | p is false, so line 34 is never reached: this run cannot test b at all |
| a T, b F, c T, d F | F | reached | not reached | not reached | reached | same note |

**Remember:** Reachability: 28 to 30 True; 34 (a ∨ (b ∧ c)) ∧ d; else ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).

---

### Slide 12. dTemp: an internal variable, controlled through the program state

Clause a reads dTemp. It is an internal variable: local to the method, set on line 26 by the call pSet.getSetting(period, day). A test cannot pass dTemp in.

So the test must control it: set other things so that line 26 produces the wanted value, say a comfortable 69 degrees.

**Replacing line 26 with dTemp = 69 is the wrong fix.** The class must be recompiled for every test, and the method tested is no longer the one deployed.

Instead, set the program's state so the call itself returns 69. The three calls store 69 for weekday mornings and tell the thermostat it is a weekday morning. They run before turnHeaterOn(), and writing them takes a tester who can program.

```java
// Setting internal variable dTemp
settings.setSetting (Period.MORNING, DayType.WEEKDAY, 69);
thermo.setPeriod (Period.MORNING);
thermo.setDay (DayType.WEEKDAY);
...
thermo.turnHeaterOn (settings);
```

The chain: setSetting (..., 69) stores 69 → getSetting (period, day) on line 26 → dTemp = 69 (internal) → clause a: curTemp < 69 − thresholdDiff.

**Remember:** Control dTemp by setting state: setSetting(MORNING, WEEKDAY, 69), setPeriod(MORNING), setDay(WEEKDAY).

---

### Quick check 1 of 3: Reaching line 35

**In the method below, with a, b, c, d the four clauses of lines 28 to 30, which condition must a test satisfy for line 35 to run?**

```
28        if (((curTemp < dTemp - thresholdDiff) ||
29             (override && curTemp < overTemp - thresholdDiff)) &&
30             (timeSinceLastRun > minLag))
31        { // Turn on the heater
32           // How long? Assume 1 minute per degree (Fahrenheit)
33           int timeNeeded = curTemp - dTemp;
34           if (override)
35              timeNeeded = curTemp - overTemp;
```

- A. b
- B. (a ∨ (b ∧ c)) ∧ d
- C. ((a ∨ (b ∧ c)) ∧ d) ∧ b
- D. True

**Answer: C, ((a ∨ (b ∧ c)) ∧ d) ∧ b.** Line 35 is inside the if on line 34, which is inside the block entered when lines 28 to 30 are true. Both must hold: the outer predicate, then b. A is only the condition of line 34; the predicate on lines 28 to 30 must be true first. B is the condition for reaching line 34, but line 35 also needs b true. D is the condition of lines 28 to 30, which every run reaches; line 35 is nested two decisions deep.

---

### Slide 14. Practice, Reachability and dTemp

**Question 1 (KEY).** In turnHeaterOn(), what is the reachability condition of the else block (lines 40 to 44)? Clauses: a = curTemp < dTemp − thresholdDiff, b = override, c = curTemp < overTemp − thresholdDiff, d = timeSinceLastRun > minLag; p = (a ∨ (b ∧ c)) ∧ d.

- A. ¬d ∨ (¬a ∧ (¬b ∨ ¬c))
- B. ¬c ∨ (¬a ∧ (¬b ∨ ¬d))
- C. ¬a ∧ (¬b ∨ ¬c) ∧ ¬d
- D. ¬d ∧ (¬a ∨ (¬b ∧ ¬c))

**Answer: A.** The else runs when p is false: ¬((a ∨ (b ∧ c)) ∧ d) = ¬d ∨ ¬(a ∨ (b ∧ c)) = ¬d ∨ (¬a ∧ (¬b ∨ ¬c)). B swaps c and d. C keeps ∧ on the outside; De Morgan turns it into ∨. D negates each literal but does not flip the operators.

**Question 2.** Predicate coverage of line 34 needs b true in one test and b false in another. Which pair of rows (a, b, c, d) does it?

- A. (T, T, T, T) and (F, F, T, T)
- B. (T, T, T, T) and (T, T, F, T)
- C. (T, T, T, T) and (T, F, T, T)
- D. (T, T, T, T) and (T, F, T, F)

**Answer: C.** Line 34 is reached only when p is true. With b false, p true needs a and d true: (T, F, T, T). A has a and b false, so p is false and line 34 is never reached. B changes c, not b. D has d false, so the run takes the else.

**Question 3 (KEY).** Clause a reads dTemp, which line 26 sets by calling pSet.getSetting(period, day). A test needs dTemp = 69. What should it do?

- A. Replace line 26 with int dTemp = 69; and recompile
- B. Store 69 with setSetting, then select that period and day
- C. Leave it: a local variable like dTemp cannot be controlled
- D. Set curTemp to 69, so that clause a compares against 69

**Answer: B.** Setting the state (setSetting, setPeriod, setDay) makes the real call on line 26 return 69, so the deployed method is tested. A tests a changed method and needs a recompile. C is wrong: a local variable can be controlled through the program state that computes it. D uses the wrong variable: dTemp still comes from getSetting.

---

## Section 4: PC and CC on Thermostat

### Slide 15. Predicate coverage: solve the row for inputs

Now step 4, solving for inputs: start from the row the criterion needs and work back to values, one clause at a time.

1. Write the row.
2. Write each clause as an inequality, with the values already fixed put in.
3. Pick a value that satisfies it.
4. Write the test: setup calls, values, expected result.

**The simplest row.** For p true, the simplest row makes all four clauses true: a = T, b = T, c = T, d = T. dTemp is already 69 from the setup calls.

**Shared variables.** Clauses that share variables narrow each other: once a fixes curTemp and thresholdDiff, clause c has only overTemp left to choose:

63 < overTemp − 5 → overTemp > 68 → 70

The six steps of the slide's stepper:

1. **The row.** p true, simplest row: a = T, b = T, c = T, d = T.
2. **Clause a.** Put in dTemp = 69, choose thresholdDiff = 5: curTemp < 69 − 5 = 64 → curTemp = 63.
3. **Clause b.** A boolean is set directly: override = true.
4. **Clause c.** curTemp = 63 and thresholdDiff = 5 are already fixed: 63 < overTemp − 5 → overTemp > 68 → 70.
5. **Clause d.** Take minLag = 10, the heater maker's rest time: timeSinceLastRun > 10 → 12.
6. **The test.**
   - setup: setSetting (MORNING, WEEKDAY, 69); setPeriod (MORNING); setDay (WEEKDAY)
   - values: curTemp 63, thresholdDiff 5, override true, overTemp 70, minLag 10, timeSinceLastRun 12
   - expected: turnHeaterOn returns true

(Criterion PC, value true, predicate lines 28 to 30, expected output true.)

**Remember:** Row, then each clause as an inequality with fixed values put in, then a value: 63, 5, true, 70, 10, 12 gives p true.

---

### Slide 16. Run the test, then make p false

To check the predicate coverage test just built, the panel runs turnHeaterOn() on it. Its inputs are the chips along the top; the listing lights the lines that ran, and beside it are the four clause values and the result.

Predicate coverage also needs p false. The second input set changes one value, **timeSinceLastRun = 8**, so d is false and the heater stays off.

The two predicate coverage tests (both have dTemp 69, thresholdDiff 5, override true, overTemp 70, minLag 10, curTemp 63):

| | PC, p true | PC, p false |
|---|---|---|
| timeSinceLastRun | 12 | 8 |
| a: curTemp < dTemp − thresholdDiff | true | true |
| b: override | not evaluated | not evaluated |
| c: curTemp < overTemp − thresholdDiff | not evaluated | not evaluated |
| d: timeSinceLastRun > minLag | true | false |
| line 28 to 30: (a \|\| (b && c)) && d | true | false |
| line 34: override | true | not reached |
| Returns | true | false |

Values at the end of the p-true test: dTemp 69 (line 26), timeNeeded −7 (line 35), runTime −7 (line 36), heaterOn true (line 37), returns true. In the p-false test the run takes the else: heaterOn is set false (line 42) and the method returns false (line 43).

Why b and c are "not evaluated": a is true, so Java never reads (b && c).

On a program's branches, predicate coverage is edge coverage, though no graph needs to be drawn.

Values for clauses the criterion does not care about are chosen only after reachability is settled: such an input may be exactly what the run needs to reach the decision.

**Remember:** PC on program branches is edge coverage. Choose don't-care values only after reachability is settled.

---

### Slide 17. Clause coverage: the false values

Clause coverage needs each clause true and each clause false. The true values come from the PC test. The false values are solved the same way, keeping dTemp = 69 and thresholdDiff = 5:

- **a false:** curTemp ≥ 69 − 5 = 64 → curTemp = 66
- **b false:** override = false
- **d false:** timeSinceLastRun ≤ 10 → 8

Clause c shows the catch. With curTemp now 66, the old overTemp no longer works: c false needs overTemp − 5 ≤ 66, so 67, and c true needs overTemp − 5 > 66, so 72.

The table lists each clause on its own; how the values are grouped into tests is the tester's choice. dTemp = 69 throughout, set by the three setup calls.

| Clause | true | false |
|---|---|---|
| a: curTemp < dTemp − thresholdDiff | curTemp 63, thresholdDiff 5 | curTemp 66, thresholdDiff 5 |
| b: override | true | false |
| c: curTemp < overTemp − thresholdDiff | overTemp 72 (with curTemp 66) | overTemp 67 (with curTemp 66) |
| d: timeSinceLastRun > minLag | minLag 10, timeSinceLastRun 12 | minLag 10, timeSinceLastRun 8 |

**Remember:** False values: curTemp 66 (a), override false (b), overTemp 67 with curTemp 66 (c), timeSinceLastRun 8 (d).

---

### Slide 18. Two tests satisfy CC, but short circuit hides clauses

Clause coverage does not say how clause values are grouped into tests. Two tests are enough: every clause true, and every clause false.

Grouping the values this way has two drawbacks. First, PC and CC become the same two tests. Second, Java evaluates && and || by short circuit: it stops reading a predicate as soon as the result is known.

- **All true:** a is true, so (b && c) is never read.
- **All false:** a is read first and is false; then b is false, so c is skipped; the left side is now false, so d is skipped.

A clause the program never evaluates has not really been tested. The panel marks those clauses "not evaluated".

The two tests (dTemp 69, thresholdDiff 5, minLag 10 in both):

| | Every clause true | Every clause false |
|---|---|---|
| curTemp | 63 | 66 |
| override | true | false |
| overTemp | 70 | 67 |
| timeSinceLastRun | 12 | 8 |
| a | true | false |
| b | not evaluated | false |
| c | not evaluated | not evaluated |
| d | true | not evaluated |
| line 28 to 30 | true | false |
| line 34 | true | not reached |
| Returns | true | false |

**Remember:** All-true plus all-false satisfies CC, but makes PC = CC and, by short circuit, leaves b, c, d unevaluated in one test or the other.

---

### Slide 19. Practice, PC and CC on Thermostat

**Question 1.** When should the values of "don't care" inputs be chosen, those a criterion leaves free for a test?

- A. First, so the clause values are fixed early
- B. Never: any value will do, since the criterion ignores them
- C. After reachability has been determined
- D. Only for clauses that short circuit skips

**Answer: C.** Some inputs are free for the test requirement yet needed to reach the decision, so they are chosen once reachability is known. A can fix a value the test later needs. B is wrong because a free input may decide whether the run reaches the decision. D is wrong because don't-care values come from the criterion, not from short circuit.

**Question 2 (KEY).** Java evaluates `if ((a || (b && c)) && d)` with every clause true. Which clauses does it actually evaluate?

- A. a, b, c and d
- B. a and d
- C. a only
- D. b, c and d

**Answer: B, a and d.** a is true, so b && c is skipped; the left side is true, so d is evaluated. A is wrong because b and c are skipped. C is wrong because d must still be read. D is wrong because Java reads left to right and a comes first.

**Question 3.** Clause c is curTemp < overTemp − thresholdDiff. A test already has curTemp = 66 and thresholdDiff = 5. Which overTemp makes c true?

- A. 70
- B. 71
- C. 72
- D. 67

**Answer: C, 72.** 66 < overTemp − 5 needs overTemp > 71, so 72. With 70, 66 < 65 is false. With 71, 66 < 66 is false (strict). With 67, 66 < 62 is false.

---

## Section 5: CACC on Thermostat

### Slide 20. Where each Thermostat clause determines p

For CACC, first find where each clause determines p = (a ∨ (b ∧ c)) ∧ d. The slide's stepper derives p_a, the condition under which clause a determines p, by XOR, one law at a time. Rows are numbered as in the truth table, TTTT = row 1 down to FFFF = row 16.

**Clause a (the six steps of the stepper):**

| Line | Law used |
|---|---|
| p_a = p_a=true ⊕ p_a=false | the definition |
| = ((true ∨ (b ∧ c)) ∧ d) ⊕ ((false ∨ (b ∧ c)) ∧ d) | replace a by true, then by false |
| = (true ∧ d) ⊕ (b ∧ c ∧ d) | true ∨ x = true; false ∨ x = x |
| = d ⊕ (b ∧ c ∧ d) | true ∧ x = x |
| = (d ∧ ¬(b ∧ c ∧ d)) ∨ (¬d ∧ (b ∧ c ∧ d)) | x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y) |
| = d ∧ (¬b ∨ ¬c ∨ ¬d) | De Morgan: ¬(x ∧ y) = ¬x ∨ ¬y; x ∧ ¬x = false; false ∨ x = x |
| = (¬b ∨ ¬c) ∧ d | x ∧ (¬x ∨ y) = x ∧ y |

**p_a = (¬b ∨ ¬c) ∧ d.** Read it as an instruction for the minor clauses: a decides p exactly when d is true and b or c is false. That is rows 3, 5, 7, 11, 13 and 15.

The last line uses x ∧ (¬x ∨ y) = x ∧ y (as x ∧ ¬x is false), with x = d: d ∧ (¬b ∨ ¬c ∨ ¬d) = d ∧ (¬b ∨ ¬c).

**Clauses b, c and d** (on the slide you choose them; the deck gives these results):

- **p_b = ¬a ∧ c ∧ d**
- **p_c = ¬a ∧ b ∧ d**
- **p_d = a ∨ (b ∧ c)**

The lines for them, written out the same way (the slide gives only the results, so these lines were worked out here):

p_b:

| Line | Law used |
|---|---|
| p_b = ((a ∨ (true ∧ c)) ∧ d) ⊕ ((a ∨ (false ∧ c)) ∧ d) | replace b by true, then by false |
| = ((a ∨ c) ∧ d) ⊕ (a ∧ d) | true ∧ x = x; false ∧ x = false; false ∨ x = x |
| = (((a ∨ c) ∧ d) ∧ ¬(a ∧ d)) ∨ (¬((a ∨ c) ∧ d) ∧ a ∧ d) | x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y) |
| = ((a ∨ c) ∧ d ∧ (¬a ∨ ¬d)) ∨ false | De Morgan; in the second part, a ∧ ¬a or d ∧ ¬d appears, which is false |
| = (a ∨ c) ∧ d ∧ ¬a | d ∧ ¬d = false |
| = ¬a ∧ c ∧ d | a ∧ ¬a = false; false ∨ x = x |

p_c:

| Line | Law used |
|---|---|
| p_c = ((a ∨ (b ∧ true)) ∧ d) ⊕ ((a ∨ (b ∧ false)) ∧ d) | replace c by true, then by false |
| = ((a ∨ b) ∧ d) ⊕ (a ∧ d) | true ∧ x = x; false ∧ x = false; false ∨ x = x |
| = ¬a ∧ b ∧ d | the same steps as p_b, with b in place of c |

p_d:

| Line | Law used |
|---|---|
| p_d = ((a ∨ (b ∧ c)) ∧ true) ⊕ ((a ∨ (b ∧ c)) ∧ false) | replace d by true, then by false |
| = (a ∨ (b ∧ c)) ⊕ false | true ∧ x = x; false ∧ x = false |
| = a ∨ (b ∧ c) | false ⊕ x = x |

The full truth table with all four p_c columns (T means the clause determines p in that row; blank means it does not):

| Row | a | b | c | d | p | p_a | p_b | p_c | p_d |
|---|---|---|---|---|---|---|---|---|---|
| 1 | T | T | T | T | T |  |  |  | T |
| 2 | T | T | T | F | F |  |  |  | T |
| 3 | T | T | F | T | T | T |  |  | T |
| 4 | T | T | F | F | F |  |  |  | T |
| 5 | T | F | T | T | T | T |  |  | T |
| 6 | T | F | T | F | F |  |  |  | T |
| 7 | T | F | F | T | T | T |  |  | T |
| 8 | T | F | F | F | F |  |  |  | T |
| 9 | F | T | T | T | T |  | T | T | T |
| 10 | F | T | T | F | F |  |  |  | T |
| 11 | F | T | F | T | F | T |  | T |  |
| 12 | F | T | F | F | F |  |  |  |  |
| 13 | F | F | T | T | F | T | T |  |  |
| 14 | F | F | T | F | F |  |  |  |  |
| 15 | F | F | F | T | F | T |  |  |  |
| 16 | F | F | F | F | F |  |  |  |  |

**Remember:** p_a = (¬b ∨ ¬c) ∧ d, p_b = ¬a ∧ c ∧ d, p_c = ¬a ∧ b ∧ d, p_d = a ∨ (b ∧ c).

---

### Slide 21. Eight rows, two duplicates, six tests

Each clause takes a turn as the major clause and gets two rows, itself true and then false, with the minor clauses filled in from the major clause's p_c. That gives the eight rows; as before, the major clause's value is in capitals and Row counts truth-table lines from TTTT = 1.

Two of them repeat: **a's false row is c's false row, and b's true row is c's true row**. A repeated assignment is one test, so **six tests** satisfy CACC.

No pair changes a minor clause, so the same six tests also meet RACC. As truth-table row pairs:

- a: (3, 11)
- b: (9, 13)
- c: (9, 11)
- d: (1, 2)

(a ∨ (b ∧ c)) ∧ d, the CACC rows (on the slide you choose a row to see its twin and its inputs):

| Major | a | b | c | d | p | Row | Test |
|---|---|---|---|---|---|---|---|
| a = T | **T** | t | f | t | T | 3 | 1 |
| a = F | **F** | t | f | t | F | 11 | 2 |
| b = T | f | **T** | t | t | T | 9 | 3 |
| b = F | f | **F** | t | t | F | 13 | 4 |
| c = T | f | t | **T** | t | T | 9 | 3 |
| c = F | f | t | **F** | t | F | 11 | 2 |
| d = T | t | t | t | **T** | T | 1 | 5 |
| d = F | t | t | t | **F** | F | 2 | 6 |

Every test also sets dTemp 69, thresholdDiff 5, minLag 10. The inputs for each test:

| Test | Row | curTemp | override | overTemp | timeSinceLastRun | Expected |
|---|---|---|---|---|---|---|
| 1 | 3 | 63 | true | 65 | 12 | true |
| 2 | 11 | 66 | true | 65 | 12 | false |
| 3 | 9 | 66 | true | 72 | 12 | true |
| 4 | 13 | 66 | false | 72 | 12 | false |
| 5 | 1 | 63 | true | 70 | 12 | true |
| 6 | 2 | 63 | true | 70 | 8 | false |

**Remember:** Thermostat CACC: 8 rows, 2 duplicates, so 6 tests: T t f t, F t f t, f T t t, f F t t, t t t T, t t t F.

---

### Slide 22. Solving a CACC row: when one clause breaks another

The six rows are solved for inputs with the same steps, reusing the values found so far. Test 3, row f T t t, shows the trap.

Clause a must be false, so curTemp rises to 66. But the overTemp of 70 used so far now makes c false, since 66 < 70 − 5 fails. Because a and c share curTemp, fixing one clause can break the other, so **every clause is rechecked after each change**. overTemp = 72 makes c true again.

Test 4, row f F t t, keeps those values with override false. The result flips from true to false, so b decides p.

Some printings give test 4 overTemp = 70, which makes c false; 72 is needed.

The slide's stepper:

1. **Test 3, row f T t t.** Shared values: dTemp 69, thresholdDiff 5, minLag 10. b is the major clause and must be true; a false, c true and d true make b decide p.
2. **a false.** curTemp < 69 − 5 must fail: curTemp ≥ 64 → curTemp = 66.
3. **c true, recheck.** With the old overTemp 70: 66 < 70 − 5 = 65 is false, so c broke. 66 < overTemp − 5 → overTemp > 71 → 72.
4. **b true, d true.** override = true, timeSinceLastRun = 12. Expected: true.
5. **Test 4, row f F t t.** The same values with override = false. Expected: false.

Only b changed and the result flipped: b determines p.

**Remember:** Changing a shared variable for one clause can flip another; recheck every clause. Tests 3 and 4 need overTemp 72.

---

### Slide 23. The six CACC tests, run

All six CACC tests are in the panel. Each starts with the same setup: dTemp = 69 through the three calls, thresholdDiff = 5, minLag = 10. Shared setup like this belongs in one setup method.

Check two things for each test: its clause values match its row, and the two tests of each major clause give different results. The pairs:

- a: tests 1, 2
- b: tests 3, 4
- c: tests 3, 2
- d: tests 5, 6

On paper, write each test as its row, its input values and its expected result, for instance:

> Test 1, T t f t: curTemp 63, override true, overTemp 65, timeSinceLastRun 12; expected true

All six tests, run. A dash means "not evaluated" (short circuit); line 34 is reached only when p is true:

| Test | Row | curTemp | override | overTemp | timeSinceLastRun | a | b | c | d | p | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | T t f t | 63 | true | 65 | 12 | T | - | - | T | T | true |
| 2 | F t f t | 66 | true | 65 | 12 | F | T | F | - | F | false |
| 3 | f T t t | 66 | true | 72 | 12 | F | T | T | T | T | true |
| 4 | f F t t | 66 | false | 72 | 12 | F | F | - | - | F | false |
| 5 | t t t T | 63 | true | 70 | 12 | T | - | - | T | T | true |
| 6 | t t t F | 63 | true | 70 | 8 | T | - | - | F | F | false |

The clause values in the panel for a clause that Java does read match the row; the clauses marked "-" are skipped by short circuit (for example in test 1, a is true so b and c are never read). The dash values were worked out here by running the thermostat code; the deck's panel shows them as "not evaluated" for the tests it displays.

**Remember:** For each test write: the row, the input values, the expected result. Each major clause's pair flips the result.

---

### Quick check 2 of 3: Making c false in test 1

**CACC test 1 for p = (a ∨ (b ∧ c)) ∧ d is the row T t f t. It already has dTemp = 69, curTemp = 63 and thresholdDiff = 5. Which overTemp makes clause c, curTemp < overTemp − thresholdDiff, false?**

- A. 70
- B. 69
- C. 65
- D. 72

**Answer: C, 65.** c is false when 63 < overTemp − 5 fails, that is overTemp ≤ 68. Of these, only 65 works: 63 < 60 is false. With 70, 63 < 65 is true, so c stays true (that is the PC-true value). With 69, 63 < 64 is true; 69 is dTemp's value, but clause c compares against overTemp. With 72, 63 < 67 is true; 72 is the value that makes c true once curTemp is 66.

---

### Slide 25. Practice, CACC on Thermostat

**Question 1.** The CACC rows for p = (a ∨ (b ∧ c)) ∧ d are below, major clause in capitals. How many tests does this need?

| Major | a | b | c | d |
|---|---|---|---|---|
| a | **T** | t | f | t |
| a | **F** | t | f | t |
| b | f | **T** | t | t |
| b | f | **F** | t | t |
| c | f | t | **T** | t |
| c | f | t | **F** | t |
| d | t | t | t | **T** |
| d | t | t | t | **F** |

- A. 6
- B. 8
- C. 7
- D. 4

**Answer: A, 6.** Eight rows with two repeated assignments (F t f t appears twice, f t t t appears twice): six distinct tests. B counts the duplicates twice. C removes only one duplicate. D is too few to pair every clause.

**Question 2.** For p = (a ∨ (b ∧ c)) ∧ d, under which condition does clause b determine p?

- A. c ∧ d
- B. ¬a ∧ c ∧ d
- C. ¬a ∧ b ∧ d
- D. a ∨ (b ∧ c)

**Answer: B, ¬a ∧ c ∧ d.** p_b = p_b=true ⊕ p_b=false = ((a ∨ c) ∧ d) ⊕ (a ∧ d) = ¬a ∧ c ∧ d. A is wrong: if a is true, the left side is true whatever b is, so a must be false. C is p_c. D is p_d.

---

## Section 6: Transformation and side effects

### Slide 26. Nested ifs do not give active clause coverage

Active clause coverage looks expensive, so a tempting shortcut is to **transform** the code: rewrite each multi-clause predicate as nested ifs with one clause each, then just cover the branches. Both listings do the same thing.

Original:

```
if (a && b)
   S1;
else
   S2;
```

Nested rewrite (line numbers as the slide uses them):

```
1  if (a)
2  {
3     if (b)
4        S1;
5     else
6        S2;
7  }
8  else
9     S2;
```

CACC on the original needs rows 1, 2 and 3. Covering the branches of the nested version needs row 1 for S1, row 2 for the inner S2, and either row 3 or row 4 for the outer S2.

| Row | a | b | p | CACC | Branches |
|---|---|---|---|---|---|
| 1 | T | T | T | X | X |
| 2 | T | F | F | X | X |
| 3 | F | T | F | X | |
| 4 | F | F | F | | X |

**Pick row 4 and a never decides p, so CACC is missed.** The rewrite also copies S2, which makes the code harder to maintain.

The branch each row takes through the nested rewrite (on the slide you choose a row):

| Row | Reaches | Who uses it |
|---|---|---|
| 1 | S1 (line 4) | both sets |
| 2 | the inner S2 (line 6) | both sets |
| 3 | the outer S2 (line 9) | only the CACC set. Here b is true, so a decides p. |
| 4 | the outer S2 (line 9) | only the branches set. Here b is false, so a does not decide p. |

**Remember:** Nested if (a) { if (b) S1; else S2; } else S2; lets branch coverage pick (f, f), which misses CACC for a.

---

### Slide 27. A bigger rewrite: neither criterion subsumes the other

For `if ((a && b) || c) S1; else S2;` the mechanical rewrite tests a, then b, then c on every path: eight leaves, one per truth-table row, with S1 in the five rows where p is true and S2 in the other three. Predicate coverage on it equals combinatorial coverage of the original, because each of the eight leaves is one assignment of a, b and c.

A clever programmer, or an optimising compiler, simplifies it to the nested code, still far harder to read than one line. Compare the rows each criterion picks:

- CACC on the original: **rows 2, 3, 4, 6**
- PC on the nested rewrite: **rows 1, 3, 4, 5, 8**

Neither set contains the other, so **neither criterion subsumes the other**.

Original:

```
if ((a && b) || c)
   S1;
else
   S2;
```

Nested rewrite (line numbers as the slide uses them):

```
1   if (a)
2      if (b)
3         S1;
4      else
5         if (c)
6            S1;
7         else
8            S2;
9   else
10     if (c)
11        S1;
12     else
13        S2;
```

The table, and the branch each row takes through the rewrite (on the slide you choose a row):

| Row | a | b | c | p | CACC | Predicate | Reaches |
|---|---|---|---|---|---|---|---|
| 1 | T | T | T | T |  | X | S1 (line 3) |
| 2 | T | T | F | T | X |  | S1 (line 3) |
| 3 | T | F | T | T | X | X | S1 (line 6) |
| 4 | T | F | F | F | X | X | S2 (line 8) |
| 5 | F | T | T | T |  | X | S1 (line 11) |
| 6 | F | T | F | F | X |  | S2 (line 13) |
| 7 | F | F | T | T |  |  | S1 (line 11) |
| 8 | F | F | F | F |  | X | S2 (line 13) |

The CACC rows come from the pairs: a (2, 6), b (2, 4), c (3, 4). Row 1 is used only by the predicate set, rows 2 and 6 only by the CACC set, rows 3 and 4 by both, rows 5 and 8 only by the predicate set, and row 7 by neither.

**Remember:** (a && b) || c: CACC rows 2, 3, 4, 6; PC on the nested rewrite rows 1, 3, 4, 5, 8. Neither subsumes the other.

---

### Slide 28. Side effects in predicates

One more difficulty: a predicate that reads the same clause twice, with a **side effect** between the reads. Take

> A && (B || A)

where B is a method call, changeVar(A), that changes A while it runs. The program reads A, then B, then, if B is false, A again. The two reads of A can disagree, as traced:

```
A && (B || A)
// 1. A is read:          true
// 2. B = changeVar (A):  A is now false
// 3. A is read again:    false
```

No testing technique says how to control both reads. **The practical answer is to ask the programmer whether this was meant.** Here the fix is easy: A && (B || A) is equivalent to A, as the table shows:

| A | B | A && (B \|\| A) | A |
|---|---|---|---|
| T | T | T | T |
| T | F | T | T |
| F | T | F | F |
| F | F | F | F |

**Remember:** A repeated clause with a side effect between its reads cannot be controlled: ask the programmer. A && (B || A) is equivalent to A.

---

### Quick check 3 of 3: What the nested version misses

**The original code is rewritten as the nested code. A tester covers every branch of the rewrite with (a, b) = (t, t), (t, f) and (f, f). Which CACC requirement of the original is not met?**

Original:

```
if (a && b)
   S1;
else
   S2;
```

Nested:

```
if (a)
{
   if (b)
      S1;
   else
      S2;
}
else
   S2;
```

- A. b true and b false while b determines p
- B. a false while a determines p
- C. p true and p false
- D. a true while a determines p

**Answer: B, a false while a determines p.** a determines a ∧ b only when b is true, so a false needs (f, t). The tester used (f, f), where b is false and a does not decide p. A is met: (t, t) and (t, f) flip b with a true. C is met: p is true once and false twice. D is met: (t, t) has a true with b true.

---

### Slide 30. Practice, Transformation and side effects

**Question 1.** The predicate in `if ((a && b) || c) S1; else S2;` is rewritten as the nested code of slide 27. CACC on the original uses rows 2, 3, 4, 6; predicate coverage of every if in the rewrite can be met by rows 1, 3, 4, 5, 8 (rows numbered from TTT = 1). What follows?

- A. PC of the rewrite subsumes CACC of the original
- B. CACC of the original subsumes PC of the rewrite
- C. They are equivalent: both programs behave the same
- D. Neither subsumes the other; each misses rows

**Answer: D.** Each set misses rows the other uses (2, 6 against 1, 5, 8), so neither criterion subsumes the other. A is wrong: rows 2 and 6 are missing from the rewrite's set. B is wrong: rows 1, 5 and 8 are not in the CACC set. C is wrong: the same behaviour does not mean the same test requirements.

**Question 2.** In the predicate `if (A && (B || A))`, B is a call, changeVar(A), that changes A while it runs. What is the best way to handle it when testing?

- A. Ask the programmer; A && (B || A) equals A anyway
- B. Test A true and false as usual; the side effect is harmless
- C. Use RACC, which keeps the other clauses fixed
- D. Replace changeVar with a stub that leaves A alone

**Answer: A.** No technique controls both reads. Ask the programmer; here the predicate simplifies to A. B is wrong because the two reads of A can differ in one run. C is wrong because RACC fixes clause values between tests; it cannot stop B from changing A inside one evaluation. D changes the code under test.

---

## End of Chapter 12: Key points

- **The procedure:** extract the predicates, abbreviate the clauses, apply the criterion to get the rows you need, then find inputs for each row and drop rows that contradict reachability.
- **The criteria are the easy part.** The hard part is reaching the decision (reachability, the prefix values) and controlling internal variables, which must be expressed through inputs.
- **Thermostat, lines 28 to 30:** p = (a ∨ (b ∧ c)) ∧ d. Reachability: 28 to 30 True; 34 needs p; the else needs ¬p = ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).
- **dTemp** is an internal variable: control it through the program state (setSetting, setPeriod, setDay), never by editing the method.
- **Solve for inputs:** write the row, write each clause as an inequality with the fixed values substituted, pick a value, recheck every clause. Clauses a and c share curTemp and thresholdDiff.
- **Thermostat CACC:** p_a = (¬b ∨ ¬c) ∧ d, p_b = ¬a ∧ c ∧ d, p_c = ¬a ∧ b ∧ d, p_d = a ∨ (b ∧ c); eight rows, two duplicates, six tests.
- **Rewriting** multi-clause predicates into nested ifs does not give ACC: PC on the rewrite and CACC on the original pick different rows, and neither subsumes the other.
- **A clause with a side effect** on another clause (A && (B || A), B changes A) cannot be controlled: ask the programmer; here A alone is equivalent.

Read: Introduction to Software Testing, 2nd edition: sections 8.1.6 and 8.3.
