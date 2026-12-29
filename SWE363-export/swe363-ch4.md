# SWE 363 Web Engineering and Development: Chapter 4, JavaScript

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

## Chapter 4: JavaScript

**Scope:** The slides cover JavaScript basics for web apps: let/const and types, arithmetic and precedence, the + string rule, parseInt/parseFloat/NaN/isNaN, == vs ===, string comparison, truthy and falsy, if/else-if, ternary, switch, loops, functions (arguments, defaults, return, declarations vs expressions vs arrows), arrays (index, push/pop/shift/unshift/splice, looping, passing by reference, indexOf, sort, map/filter/find/some/slice), objects (properties, methods, this, getters and setters, primitives vs references), object maps and Map, String methods and template literals, Date, Math, and exceptions with try/catch/finally and Error objects.

*Reading: Web Engineering and Development textbook, Chapter 4 (JavaScript) · 54 slides in the deck (9 quick checks), 27 book questions, sections: 0. Start, 1. Values and conversions, 2. Decisions and functions, 3. Shared data, 4. Built-ins and errors, 5. Mixed review*

**Key points of the chapter:**
- `+` joins as soon as either side is a string; `- * / %` turn strings into numbers; evaluation runs left to right.
- `==` converts before comparing, `===` needs the same type and value; `switch` uses `===`; two strings compare character by character.
- Falsy: `0`, `""`, `NaN`, `undefined`, `null`, `false`. Everything else, including `"false"`, `"0"` and `[]`, is truthy.
- A missing argument, property, array element or `return` gives `undefined`; reading a property of `undefined` throws a TypeError.
- Arrays and objects are shared by reference: changing a parameter's contents changes the caller's; pointing the parameter at a new object does not.
- `sort()` without a comparator sorts as text; `push pop shift unshift splice sort` change the array, `map filter slice` and string methods return new values.
- Object maps use `obj[key]`, `for...in`, `in`, `delete` and string keys; a `Map` uses `set get has delete`, `size` and `for...of`.
- `throw` jumps to the nearest `catch`; `finally` always runs; Date months run from 0 to 11.

### 4.0 Start

#### JavaScript: predict exactly what it prints

*Label: SWE 363 · Chapter 4 · Chapter 4, slide 1 of 54 · title slide · id `ch4:start`*

**The question this chapter answers:** when JavaScript quietly converts types, shares objects instead of copying them, and fills gaps with `undefined` instead of stopping, how do you predict exactly what a program prints?

**The problem.** Professor X's grade helper averages homework scores. For some students it prints 22714298.25, for others NaN. Nothing crashes and the code looks right.

**After this chapter you can** read a short program and say what every line prints: conversions, equality, branches, functions, arrays, objects, maps, strings, dates, Math and exceptions. Every rule is shown running in the page, and every edge case is one the exam can use.

#### What does the grade helper print for text?

*Label: The problem · Chapter 4, slide 2 of 54 · teaching slide · id `ch4:opener`*

Here is the helper. `findAverage` adds the scores with `forEach` and divides by how many there are. With the numbers 90, 85, 71 and 93 it prints 84.75, as it should.

But the scores now come from a web form, and a form hands over **text**: `"90"`, not 90. Guess what the first line prints, then watch it run.

No error appears. JavaScript converted, joined and divided without a word. By the end of Part A you will be able to explain every digit of that number, and the two NaN lines below it.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): the textbook findAverage with string scores ["90","85","71","93"] prints Average = 22714298.25; [60,"cat",70] and [] print Average = NaN.

**Remember:** JavaScript rarely stops on a type mistake: it converts and carries on, so wrong input gives a wrong number, not an error.

#### Four parts, four kinds of surprise

*Label: The plan · Chapter 4, slide 3 of 54 · teaching slide · id `ch4:journey`*

The chapter follows the grade helper as it grows, and every section explains one more way it went wrong.

**Part A** explains the numbers: how `+`, `==` and `if` convert values. **Part B** adds decisions and functions, where a missing value quietly becomes `undefined`. **Part C** stores the scores in arrays, objects and maps, which are shared, not copied. **Part D** uses strings, dates and Math, and finally makes the helper throw clear errors instead of printing nonsense.

Each part ends with a short recap. Before reading it, say the part's rule in your own words.

**On the board:**

**Part A**Values+ joins when either side is text; == converts, === does not; six values count as false.In the helper: 22714298.25 and NaN

**Part B**Decisions and functionsThe first true branch wins; switch is strict; a missing argument or return is undefined.In the helper: A 95 graded D

**Part C**Shared dataArrays and objects are shared, not copied; some methods change the array itself.In the helper: The class average moved by itself

**Part D**Built-ins and errorsStrings never change; months start at 0; throw jumps to catch, finally always runs.In the helper: A crash with no message

**Remember:** Values convert, decisions pick the first true branch, data is shared, built-ins have their own rules, and exceptions stop the nonsense.

### 4.1 Values and conversions

#### Declaring values

*Label: Values and conversions · Chapter 4, slide 4 of 54 · teaching slide · id `ch4:declaring`*

`let` declares a variable; `const` declares one that can never be reassigned, so it needs a value at once. A variable holds any type and can switch: JavaScript is **dynamically typed**. There is no `int`: 650000 and 2.5 are both **number**. The other types are string, boolean, array, object, `undefined` (declared, never given a value) and `null` (deliberately empty).

Names use letters, digits, `_` and `$`, never start with a digit, and are camelCase by convention. Comments are `//` and `/* */`. A semicolon is required only between two statements on one line.

Two traps: `const` stops reassignment, not change, and a `let` variable cannot be used above its line. Older code uses `var`, which has looser rules.

**On the board:**

```
const n = 9;
n = 10;               // TypeError: Assignment to constant variable.

const a = [1];
a.push(2);            // allowed: a is now [1, 2]

console.log(x);       // ReferenceError: Cannot access 'x'
let x = 1;            //   before initialization

let 9to5;             // SyntaxError: starts with a digit
let s = 'Danny O'Sullivan';   // SyntaxError
let t = 1 let u = 2   // SyntaxError: needs a ; between them

console.log(typeof NaN, typeof null, typeof []);
```

Console

```
number object object
```

**Remember:** let can be reassigned, const cannot (but its array or object can still change); every number is one type, number.

#### Arithmetic in one look

*Label: Values and conversions · Chapter 4, slide 5 of 54 · teaching slide · id `ch4:arithmetic`*

The operators are `+ - * / % **` plus `++` and `--`. Parentheses come first, then `**`, then `* / %`, then `+ -`. There is no integer division: `5 / 2` is 2.5.

A compound assignment evaluates its whole right side first, so `points *= 3 + 1` multiplies by 4. `x++` gives the old value and then adds one; `++x` adds first.

Numbers are binary fractions, so `0.1 + 0.2` is not exactly 0.3, and dividing by zero gives `Infinity`, not an error.

**On the board:**

```
console.log(3 + 5 * 2, (3 + 4) % 5, 3 ** 2 * 5);

let points = 2;
points *= 3 + 1;
console.log(points);

let x = 5;
let y = x++;
console.log(x, y);

console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3, 1 / 0);
```

Console

```
13 2 45
8
6 5
0.30000000000000004 false Infinity
```

**Remember:** Precedence: parentheses, **, then * / %, then + -; compound assignment uses the whole right side; x++ returns the old value.

#### When does + add, and when does it join?

*Label: Values and conversions · Chapter 4, slide 6 of 54 · teaching slide · id `ch4:plus-joins`*

The first rule of the chapter. **If either side of `+` is a string, the other side becomes a string and the two are joined.** Only when both sides are numbers does `+` add. Every other arithmetic operator, `- * / %`, turns strings into numbers.

Evaluation still runs left to right after precedence, so the moment a string appears, everything after it is joining: `4 + 4 + "px"` adds first, while `"px" + 4 + 4` joins from the start.

Now the helper: `0 + "90"` is `"090"`, the sum grows into `"090857193"`, and dividing that text by 4 turns it back into a number: 22714298.25.

**Interactive model (described, since it runs only in the app):** Live editable panel (guess first): "3" + 5 * 2 is "310", 1 + 2 + "3" is "33", "1" + 2 + 3 is "123", "5" - 2 is 3, "3" - "1" + "2" is "22", 10 + "ten" is "10ten".

**Remember:** + with any string joins as text; - * / % convert strings to numbers; read left to right after precedence.

#### Turning text into numbers

*Label: Values and conversions · Chapter 4, slide 7 of 54 · teaching slide · id `ch4:parse`*

The fix for the helper is to convert on purpose. `parseInt` and `parseFloat` read the **leading** digits of a string and stop at the first character that does not fit: `parseInt("5.123")` is 5. Leading spaces are skipped. If the text does not start with a number, the result is `NaN`, "not a number", and any arithmetic with `NaN` gives `NaN`.

`isNaN(x)` converts `x` first, then asks. You need it because `NaN` is not equal to anything, not even itself.

`prompt()` also returns text, so `age + 1` with "21" gives "211" while `age - 1` gives 20.

**Interactive model (described, since it runs only in the app):** Live editable panel: parseInt("5.123") 5; parseFloat("3.2 C") + parseInt(" 1.7") 4.2; 3 + parseInt("pig") NaN; isNaN("dog") true, isNaN("123") false; NaN === NaN false; age "21": age + 1 "211", age - 1 20, parseInt(age) + 1 22.

**Worked example.**

Beyond the textbook: `isNaN("")` and `isNaN(" ")` are false, because empty text converts to 0.

**Remember:** parseInt/parseFloat read leading digits and give NaN when there are none; NaN === NaN is false, so test with isNaN.

#### Quick check: Text to numbers

*Label: Check · Text to numbers · Chapter 4, slide 8 of 54 · quick check · id `ch4:check-parse`*

**Question:** What does this print? ```
console.log(2 + isNaN("oink") + isNaN("5"));
```

- **A.** NaN
- **B.** 2
- **C.** 3  (correct)
- **D.** 2truefalse

**Answer:** C. 3

**Why:** `isNaN("oink")` is true and `isNaN("5")` is false. No string is involved, so `+` adds and turns the booleans into numbers: 2 + 1 + 0 = 3.

**Why not the others:**
- A: Neither operand is NaN: isNaN returns booleans, and true and false become 1 and 0.
- B: That would be right only if both tests were false. "oink" cannot become a number, so the first test is true.
- D: Joining happens only when a side is a string. Booleans are not strings.

**Hint:** What type does isNaN return, and what does + do with that type?

*Source: book activity 4.2.4*

#### == converts, === does not

*Label: Values and conversions · Chapter 4, slide 9 of 54 · teaching slide · id `ch4:equality`*

The second rule. `==` and `!=` convert first: comparing a number with a string turns the string into a number, so `3 == "3"` is true. `===` and `!==` never convert: different types are simply not equal, so `3 === "3"` is false.

Two special cases: `null` and `undefined` are `==` to each other and to nothing else, and two arrays or objects are equal only if they are the very same object (`[] == []` is false).

One more classic: `if (score = "50")` **assigns**, and the string "50" counts as true, so the block always runs. Prefer `===`.

**Interactive model (described, since it runs only in the app):** Operator lab: one select for the operator (==, ===, +, -, <), one for the right-hand value; each row evaluates a left value (3, "3", "three", 0, "", null, undefined, true) for real and says which conversion happened. Opens on == with "3": 3 == "3" true, "3" == "3" true, null == "3" false.

**Remember:** == converts (number vs string: the string becomes a number); === needs same type and value; null == undefined only with each other.

#### Comparing strings

*Label: Values and conversions · Chapter 4, slide 10 of 54 · teaching slide · id `ch4:string-compare`*

`< > <= >=` follow the same idea. A number against a string turns the string into a number: `2 < "12"` is true.

But **two strings** are compared character by character, by Unicode value, like a dictionary that puts digits before uppercase and uppercase before lowercase (A to Z are 65 to 90, a to z are 97 to 122). The first different character decides. So `"2" < "12"` is false: "2" is compared with "1".

This is why scores kept as text sort and compare wrongly.

**Interactive model (described, since it runs only in the app):** Live editable panel: 2 < "12" true; "2" < "12" false; "10" < "9" true; "good" > "bad" true; "charge" <= "chance" false; "abc" > "ABC" true; "Zebra" < "apple" true.

**Worked example.**

Beyond the textbook: `"dog" < 5` and `"dog" > 5` are both false ("dog" becomes NaN), and `3 > 2 > 1` is false (true > 1 becomes 1 > 1).

**Remember:** Number vs string: compare as numbers. String vs string: character by character by Unicode, so "2" > "12" and "Zebra" < "apple".

#### Quick check: Comparisons

*Label: Check · Comparisons · Chapter 4, slide 11 of 54 · quick check · id `ch4:check-compare`*

**Question:** Exactly one of these is true. Which?

- **A.** `"2" < "12"`
- **B.** `3 === "3"`
- **C.** `"charge" <= "chance"`
- **D.** `"10" < "9"`  (correct)

**Answer:** D. `"10" < "9"`

**Why:** Two strings: the first characters are "1" and "9", and "1" comes first, so "10" is less than "9".

**Why not the others:**
- A: Two strings compare "2" with "1" first; "2" is greater, so the result is false. Only a number on one side would make it numeric.
- B: === does not convert, and a number is not a string.
- C: The first difference is at the fourth letter: "r" against "n". "r" comes later, so "charge" is greater.

**Hint:** Are both sides strings? Then find the first character that differs.

*Source: book activity 4.3.5*

#### True enough: truthy and falsy

*Label: Values and conversions · Chapter 4, slide 12 of 54 · teaching slide · id `ch4:truthy`*

An `if` does not need a boolean. JavaScript turns the condition into true or false, and the third rule says how: **exactly six values are falsy** (the left bin). Every other value is truthy, including the look-alikes in the right bin. Pick a value to see why it lands where it does.

`&&` binds tighter than `||`, so parenthesize mixed conditions. Beyond the textbook, and needed later for React: `&&` and `||` return one of their operands, not true or false. `0 || "b"` is "b" and `0 && "b"` is 0.

**Interactive model (described, since it runs only in the app):** Truthy bins: falsy 0, "", NaN, undefined, null, false; truthy "false", " ", "0", [], {}, -1. One select puts a value into if (value) and says whether it runs; opens on "false" (runs).

**Remember:** Falsy: 0, "", NaN, undefined, null, false. Everything else is truthy, even "false", "0" and [].

#### Recap A: the rules that convert

*Label: Values and conversions · Chapter 4, slide 13 of 54 · teaching slide · id `ch4:recap-a`*

**Say Part A's rule in your own words first**, then explain 22714298.25 to yourself before reading on.

The chain: form scores arrive as text, so `+=` joins them into "090857193", and `/` turns that text back into a number. An empty array is 0 / 0, and "60cat70" / 3 is not a number: both NaN. The fix is to convert first: `parseInt` each score.

**On the board:**

**Part A rule**Values+ joins when either side is text; == converts, === does not; six values count as false.In the helper: 22714298.25 and NaN

**Remember:** + joins with any string; == converts, === does not; six falsy values.

#### Practice from the book

*Label: Practice · Values and conversions · Chapter 4, slide 14 of 54 · practice launcher · id `ch4:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N2, W4-N3, W4-N5.

### 4.2 Decisions and functions

#### The first true branch wins

*Label: Decisions and functions · Chapter 4, slide 15 of 54 · teaching slide · id `ch4:first-branch`*

The helper also prints a letter grade. In an `if ... else if ... else` chain, the conditions are tested from the top, **the first true one runs, and the rest are skipped**. Nested `if-else` blocks give the same logic with more indenting.

So order matters: test `score >= 60` first and a 95 stops right there with a D. Switch the version on the right to see it.

Without braces, only the next single statement belongs to the `if`: in `if (fee > 100) console.log("a"); console.log("b");` the second log always runs.

**Interactive model (described, since it runs only in the app):** Live panel with two orders of the else-if grade chain: tested from >= 90 down, score 95 prints A; with >= 60 tested first it prints D.

**Remember:** An else-if chain runs only the first true branch, so put the narrowest test first.

#### Ternary and switch: which case runs?

*Label: Decisions and functions · Chapter 4, slide 16 of 54 · teaching slide · id `ch4:switch`*

The **ternary** `cond ? a : b` picks one of two values. It binds loosely: `fee = registeredEarly || age <= 18 ? 10 : 15` tests the whole `||` first, so with false and 20 the fee is 15.

A **switch** compares its value with each `case` using `===`, no conversion. It runs from the first match until a `break`, falling through into later cases even if they do not match. `default` runs when nothing matches.

Below, `size` is `"5"` with quotes on purpose: every value read from a form is a string. Guess the price.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): switch on size "5" with case 5 goes to default, Price: 0; size 5 prints Price: 1.5; size 5 without the first break falls into case 10, Price: 2.5.

**Worked example.**

Fall-through on purpose: in a grocery switch with `case "milk": drinks++;` and no `break` before `case "cheese": dairy++; break;`, milk counts as a drink and as dairy.

**Remember:** switch uses ===, so "5" never matches case 5; without break, execution falls into the next case.

#### Loops in one slide

*Label: Decisions and functions · Chapter 4, slide 17 of 54 · teaching slide · id `ch4:loops`*

A `while` loop tests first, so its body may never run. A `do-while` runs the body once before testing. A `for (init; condition; update)` runs `init` once, then repeats condition, body, update.

`break` leaves the loop; `continue` skips to the next pass.

Two traps never end: a semicolon right after `while (c <= 20);` makes an empty loop body, and a `while` without braces repeats only its first statement, so a `c += 5` on the next line never runs.

**On the board:**

```
for (let c = 5; c < 10; c += 2) {
   console.log(c);
}

let n = 0;
do {
   n++;
} while (false);
console.log("do-while ran " + n + " time");

for (let c = 1; c <= 5; c++) {
   if (c == 4) continue;    // skip 4
   console.log(c);
}
```

Console

```
5
7
9
do-while ran 1 time
1
2
3
5
```

**Remember:** while may run zero times, do-while at least once; for runs init once, then condition, body, update.

#### Calling a function

*Label: Decisions and functions · Chapter 4, slide 18 of 54 · teaching slide · id `ch4:calling`*

Arguments are matched to parameters **by position**. A missing argument does not cause an error: its parameter is simply `undefined`. Extra arguments are ignored. A default value (`greeting = "Hello"`) fills in only when the argument is missing or `undefined`.

A function without `return` returns `undefined`. So logging the *result* of a function that only logs prints its line and then `undefined`.

Parameters and variables declared inside a function exist only inside it.

**Interactive model (described, since it runs only in the app):** Live editable panel: sayHello("Maria") prints undefined, Maria!; extra arguments are ignored (Hi, Maria!); greet("Sam") Hello, Sam; greet("Juan","Hola") Hola, Juan; console.log(sayHello("Sam","Hello")) prints Hello, Sam! then undefined.

**Worked example.**

Beyond the textbook: a default is used for `undefined` but not for `null`, and `return` alone on its line returns `undefined` even if a value follows on the next line.

**Remember:** Missing argument: undefined. Extra argument: ignored. No return: undefined.

#### Quick check: Functions

*Label: Check · Functions · Chapter 4, slide 19 of 54 · quick check · id `ch4:check-calling`*

**Question:** What is printed? ```
function sayHello(name, greeting) {
   console.log(greeting + ", " + name + "!");
}
sayHello("Maria");
```

- **A.** `Hello, Maria!`
- **B.** `undefined, Maria!`  (correct)
- **C.** `Maria, undefined!`
- **D.** `, Maria!`

**Answer:** B. `undefined, Maria!`

**Why:** "Maria" goes to the first parameter, `name`. `greeting` gets nothing, so it is `undefined`, and joining it with a string writes the word undefined.

**Why not the others:**
- A: There is no default value here; "Hello" would need `greeting = "Hello"`.
- C: Arguments fill parameters left to right, so "Maria" goes to name, the first parameter, and the template prints greeting first.
- D: undefined joined with a string is the text "undefined", not an empty string.

**Hint:** Match the arguments to the parameters by position.

*Source: book activity 4.6.3*

#### Three ways to write a function

*Label: Decisions and functions · Chapter 4, slide 20 of 54 · teaching slide · id `ch4:function-forms`*

A **function declaration** (`function findLargest(x, y) {...}`) can be called even above the line that declares it. A **function expression** stored in a variable (`let findLargest = function(x, y) {...};`) exists only from its line on. An **arrow function** is a short expression: `(a, b) => a + b` returns `a + b`, and one parameter needs no parentheses.

Two near-misses: an arrow with braces is a normal body and needs its own `return`, and a function name without `()` is the function itself, not its result. Switch the version and watch each line run: start with the expression called above it, then the arrow with braces.

**Interactive model (described, since it runs only in the app):** Live panel with six versions: declaration called above prints 5; let function expression called above throws ReferenceError Cannot access findLargest before initialization; called below prints 5; arrow expression 5 and square(3) 9; arrow with braces and no return undefined twice; let result = square gives typeof function and result(3) 9.

**Remember:** Only declarations work above their line; an arrow with braces needs return; square is the function, square(3) is its result.

#### Recap B: decisions and functions

*Label: Decisions and functions · Chapter 4, slide 21 of 54 · teaching slide · id `ch4:recap-b`*

**Say Part B's rule in your own words first.**

The chain: a 95 was graded D because the first test, `score >= 60`, was too wide and the first true branch wins; testing the narrowest range first fixes it. Every gap in this part, a missing argument, a forgotten `return`, a form value that never matches a `case`, shows up as `undefined` or a default, never as an error.

**On the board:**

**Part B rule**Decisions and functionsThe first true branch wins; switch is strict; a missing argument or return is undefined.In the helper: A 95 graded D

**Remember:** First true branch wins; switch is strict; missing means undefined; only declarations hoist.

#### Practice from the book

*Label: Practice · Decisions and functions · Chapter 4, slide 22 of 54 · practice launcher · id `ch4:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N11.

### 4.3 Shared data

#### Arrays: index and length

*Label: Shared data · Chapter 4, slide 23 of 54 · teaching slide · id `ch4:array-index`*

An array is an ordered list in square brackets: `let examScores = [79, 85, 60, 93];`. Elements are numbered from 0, so the last one is at `length - 1`. An array may mix types.

Reading past the end is not an error: `examScores[4]` is `undefined`, and so is `examScores[-1]`. Writing past the end grows the array, leaving empty slots, and `length` jumps.

Joining an array with a string lists its elements with commas, the form printed outputs in this course use.

**Interactive model (described, since it runs only in the app):** Live editable panel on examScores [79, 85, 60, 93]: length 4; examScores[0] + examScores[3] 172; last element 93; examScores[4] and [-1] undefined; names[5] = "Ali" makes length 6 and joins as Sue,Bob,,,,Ali.

**Remember:** Indexes run from 0 to length - 1; reading outside them gives undefined, never an error.

#### Adding and removing

*Label: Shared data · Chapter 4, slide 24 of 54 · teaching slide · id `ch4:add-remove`*

Four methods change the ends of an array, and what they **return** is part of the trap: `push(v)` adds at the end and returns the new length; `pop()` removes the last element and returns it; `unshift(v)` adds at the front and returns the new length; `shift()` removes the first element and returns it.

`splice(start, deleteCount, items...)` edits the middle: it removes `deleteCount` elements from `start`, inserts the items there, and returns the removed elements. Without a count it removes everything from `start`. Step through the four splices.

**Interactive model (described, since it runs only in the app):** Live panel with steps: push(8) returns 4, pop() 8, unshift(0) 4, shift() 0; on [2,4,6,8,10]: splice(3) leaves [2,4,6], splice(0,2) [6], splice(0,0,3,5) [3,5,6], splice(2,0,7,9,11) [3,5,7,9,11,6].

**Remember:** push/unshift return the new length; pop/shift return the removed element; splice(start, count, items) edits in place.

#### Quick check: Arrays

*Label: Check · Arrays · Chapter 4, slide 25 of 54 · quick check · id `ch4:check-splice`*

**Question:** What does this print? ```
let nums = [2, 4, 6, 8, 10];
nums.splice(0, 2);
nums.splice(1, 0, 7);
console.log("" + nums);
```

- **A.** `8,7,10`
- **B.** `7,6,8,10`
- **C.** `6,7,10`
- **D.** `6,7,8,10`  (correct)

**Answer:** D. `6,7,8,10`

**Why:** `splice(0, 2)` removes 2 and 4, leaving [6, 8, 10]. `splice(1, 0, 7)` removes nothing and inserts 7 at index 1: [6, 7, 8, 10].

**Why not the others:**
- A: That reads splice(0, 2) as "up to index 2, inclusive". The second argument is a count: only 2 and 4 are removed.
- B: Index 1 is the second position, after the 6.
- C: A count of 0 removes nothing: 7 is inserted and the 8 stays.

**Hint:** Write the array down after each line.

*Source: book activity 4.8.3*

#### Looping an array

*Label: Shared data · Chapter 4, slide 26 of 54 · teaching slide · id `ch4:looping-arrays`*

Three loops cover arrays. A counting `for` gives you the index, so it can go backwards or skip. `for (let auto of autos)` gives each element. `autos.forEach(function(item, index) {...})` calls the function once per element, passing the element first and its index second.

Do not use `for...in` on an array: it gives the indexes, and as strings ("0", "1"), not numbers.

Some published examples write loops as `for (i = 0; ...)` without `let`; running that creates a global variable `i` by accident. Always write `let i`.

**Interactive model (described, since it runs only in the app):** Live editable panel on autos Chevrolet, Dodge, Ford, Ram: reverse for loop 3 Ram to 0 Chevrolet; for...of each name; forEach with index % 3 == 0 prints Chevrolet and Ram; for...in gives string indexes (typeof string four times).

**Remember:** for gives the index, for...of the element, forEach(item, index) both; for...in gives string indexes.

#### One array, two names

*Label: Shared data · Chapter 4, slide 27 of 54 · teaching slide · id `ch4:shared-array`*

The fourth rule, and the one behind "the average moved by itself". An array variable holds a **reference**, an arrow to the array, not the elements. Passing it to a function copies the arrow, so the parameter and the caller's variable point at **the same array**.

`giveBonus(examScores, 5)` adds 5 through `scores`, and the caller's `examScores` changes too: the average goes from 79.25 to 84.25, as the console shows. That result is the what; the walk-through is the why. Step through it and watch where each arrow points.

**Interactive model (described, since it runs only in the app):** Live panel with a memory-picture step-through: giveBonus(examScores, 5) changes the shared array; Average is 79.25, New average is 84.25.

**Remember:** A function that changes an array parameter changes the caller's array: there is only one array.

#### Finding and sorting: what does sort() do to numbers?

*Label: Shared data · Chapter 4, slide 28 of 54 · teaching slide · id `ch4:sorting`*

`indexOf(v)` and `lastIndexOf(v)` return the position of a value, or -1 when it is absent. A second argument says where to start looking. They compare with `===`, so `"21"` is not found among numbers.

`sort()` sorts **in place**. Called with no argument, how does it compare four scores? Guess what they turn into, then run.

With no argument, `sort()` compares the elements **as strings**, so 4 lands after 34. That is the trap.

To sort numbers, pass a comparison function. A negative result puts `a` first, a positive one puts `b` first: `(a, b) => a - b` is ascending, `(a, b) => b - a` descending.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): [90, 4, 21, 34].sort() gives 21,34,4,90; with a - b 4,21,34,90; with b - a 90,34,21,4; indexOf(21) is 2 and indexOf("21") is -1 after the descending sort.

**Worked example.**

Beyond the textbook: uppercase sorts before lowercase ("Apple" before "banana"), and a comparator that returns true or false, such as `a > b`, does not sort reliably.

**Remember:** sort() with no comparator compares as text: [90, 4, 21, 34] becomes [21, 34, 4, 90]; use (a, b) => a - b for numbers.

#### Changes it or returns new

*Label: Shared data · Chapter 4, slide 29 of 54 · teaching slide · id `ch4:in-place-or-new`*

Every array method falls on one side of one line, and examiners love the line. Pick a call on the right and see what it returns and what `a` looks like afterwards. Try `map(x => { x * 2 })` first, then `sort()`.

| Changes the array | Leaves it, returns a new value |
|---|---|
| `push pop shift unshift splice sort reverse` | `map filter slice concat find some`, and every string method |

Beyond the textbook: `map`, `filter` and `find` run through every later chapter's React and Express code. `find` returns the first match or `undefined`; `forEach` always returns `undefined`.

**Interactive model (described, since it runs only in the app):** Live panel with one select of array calls on a = [3, 1, 2], showing the return value and a afterwards: push, pop, shift, unshift, splice, sort, reverse change a; map, filter, find, some, slice, concat, forEach leave it; map with braces returns undefined elements.

**Remember:** push, pop, shift, unshift, splice, sort and reverse change the array; map, filter, slice and concat return a new one.

#### Objects: a typo adds, undefined crashes

*Label: Shared data · Chapter 4, slide 30 of 54 · teaching slide · id `ch4:objects`*

An object holds **properties**, name-value pairs in braces. A dot reads a property, changes it, or quietly **adds** it if the name is new, and that is the first trap.

Names are case-sensitive: `book.Published = 2014` does not change `published`, it adds a second property. Brackets take an expression, so `book[key]` uses the *value* of `key`, while `book.key` looks for a property literally named "key".

The second trap: a missing property is just `undefined`, but reading a property *of* that undefined throws, and the program stops. Run it and watch the last line.

**Interactive model (described, since it runs only in the app):** Live editable panel on the Outliers book object: published 2011 and Published 2014 are two properties; book[key] with key "title" is Outliers, book.key undefined; book.subtitle undefined; book.editor.lastName throws TypeError Cannot read properties of undefined.

**Remember:** Dot or brackets read, change or add; names are case-sensitive; a missing property is undefined, and a property of undefined throws.

#### Methods, this, getters and setters

*Label: Shared data · Chapter 4, slide 31 of 54 · teaching slide · id `ch4:methods-getters`*

A property that holds a function is a **method**, and inside it `this` is the object: `getAuthorName()` can return `this.author.firstName + " " + this.author.lastName`. A method written as an arrow function does not get the object as `this`, so `this.title` is undefined.

A **getter** (`get winner() {...}`) runs when the property is *read*; a **setter** (`set matchDate(value) {...}`) runs when it is *assigned*. Neither is called with parentheses. Try `game.winner()` first, then the setter without `this.`

**Interactive model (described, since it runs only in the app):** Live panel on the game object with six last lines: game.winner Serena Williams; game.winner() TypeError not a function; assigning winner is ignored (still Serena Williams); game.matchDate = "June 9, 2016" sets date; game.matchDate(...) TypeError; a setter without this. leaves game.date empty.

**Worked example.**

A rectangle object can have `get area()` returning width times height (5 x 8 = 40) and `set area(value)` setting both sides to the square root: after `rectangle.area = 100` each side is 10.

**Remember:** this is the object in a normal method; read a getter as game.winner, assign a setter as game.matchDate = d.

#### Copy or share: which title does the caller keep?

*Label: Shared data · Chapter 4, slide 32 of 54 · teaching slide · id `ch4:copy-or-share`*

The sharing rule covers all objects. **Primitives** (numbers, strings, booleans, `null`, `undefined`) are copied into a parameter; **objects** are shared through a reference.

That gives two different moves inside a function: changing a property through the parameter, and assigning the parameter a new object. `changeMovie` does both, in that order. Which move reaches the caller? Guess the title, then step through.

Changing a property through the parameter changes the caller's object. Assigning the parameter a new object only repoints the parameter; the caller keeps the old one.

**Interactive model (described, since it runs only in the app):** Live panel (guess first) with a memory-picture step-through: changeMovie changes title and released through the reference, then repoints the parameter; prints The Avengers and 2012.

**Worked example.**

The same rule with three arguments: `changeThings(level, rectangle, book)` sets `x = 33`, `y.width = 20` and `z = {...}`: afterwards level is still 5, the rectangle's width is 20, and the book is still Twilight.

**Remember:** Changing a parameter's property changes the caller's object; assigning the parameter a new object does not.

#### Objects as maps

*Label: Shared data · Chapter 4, slide 33 of 54 · teaching slide · id `ch4:object-maps`*

To look students up by ID, use an object as a **map**: keys in brackets, `students[123]`. Add with `stateCapitals["TX"] = "Austin"`, test with `"TX" in stateCapitals`, remove with `delete`, count with `Object.keys(obj).length`.

`for (let id in students)` gives each **key**; the value is `students[id]`, never `id.name`.

Keys are always strings: `students[987]` and `students["987"]` are the same entry, and `delete students["Braden"]` deletes nothing because the keys are IDs, not names.

**Interactive model (described, since it runs only in the app):** Live editable panel on the students object map (123 Tiara, 444 Lee, 987 Braden): for...in prints each ID and name; delete students["Braden"] removes nothing, 3 keys; after delete students[444], 444 in students false, "123" in students true; students[987] === students["987"] true.

**Worked example.**

Many references, including the course textbook, say for-in visits keys in an arbitrary order; running it shows integer-like keys in ascending order first, then the other keys in the order they were added. On an exam, answer from the question's own code.

**Remember:** Object map: obj[key], for...in gives string keys, in checks, delete removes, Object.keys(obj).length counts.

#### Quick check: Object maps

*Label: Check · Object maps · Chapter 4, slide 34 of 54 · quick check · id `ch4:check-maps`*

**Question:** `contacts` maps names to objects such as `{ phone: "303-555-4321", email: "rosa@gmail.com" }`. Which line goes inside the loop to print every email? ```
for (let name in contacts) {
   ______
}
```

- **A.** `console.log(contacts.name.email);`
- **B.** `console.log(contacts[name].email);`  (correct)
- **C.** `console.log(name.email);`
- **D.** `console.log(contacts.get(name).email);`

**Answer:** B. `console.log(contacts[name].email);`

**Why:** `name` is a key, a string such as "Rosa". `contacts[name]` is that person's object, and `.email` reads its email.

**Why not the others:**
- A: The dot looks for a key literally called "name", which does not exist, so contacts.name is undefined and .email throws.
- C: name is a string; "Rosa".email is undefined.
- D: get belongs to Map objects. contacts is a plain object, so contacts.get is undefined and calling it throws a TypeError.

**Hint:** What does for...in put into name: the key or the value?

*Source: book activity 4.10.4*

#### The Map object: what do brackets do to it?

*Label: Shared data · Chapter 4, slide 35 of 54 · teaching slide · id `ch4:map-object`*

A `Map` is the newer, purpose-built map. `set(k, v)` adds or replaces, `get(k)` reads (undefined if absent), `has(k)` tests, `delete(k)` removes, and `size` counts. `size` is a property: no parentheses, and there is no `length`.

`for (let [key, value] of map)` loops the pairs in the order they were added. Unlike an object, a Map keeps key types: 1 and "1" are two different keys.

The trap is mixing the two styles. Guess what bracket assignment does to a Map.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): a Map with AR and CO set, then stateCapitals["TX"] = "Austin": size 2, get("TX") undefined, has("TX") false, the loop lists AR and CO only; the set version gives 3, Austin, true and three lines.

**Worked example.**

Reading a value from a Map: `contacts.get("Dave").email` works, while `contacts["Dave"].email` throws a TypeError, because brackets never reach the Map's entries.

**Remember:** Map: set, get, has, delete, size (no parentheses) and for (let [k, v] of map); brackets do not touch its entries.

#### Recap C: data that is shared

*Label: Shared data · Chapter 4, slide 36 of 54 · teaching slide · id `ch4:recap-c`*

**Say Part C's rule in your own words first.** The chain: the class average moved because `giveBonus` received the caller's array, not a copy, and changed it in place. Knowing which calls change the array and which return a new one tells you which names see a change. For lookups, the two kinds of map differ like this:

| Job | Object map / Map |
|---|---|
| Add | `obj[k] = v` / `m.set(k, v)` |
| Read | `obj[k]` / `m.get(k)` |
| Check | `k in obj` / `m.has(k)` |
| Count | `Object.keys(obj).length` / `m.size` |
| Loop | `for (let k in obj)` / `for (let [k, v] of m)` |
| Keys | always strings / any type |

**On the board:**

**Part C rule**Shared dataArrays and objects are shared, not copied; some methods change the array itself.In the helper: The class average moved by itself

**Remember:** Shared, not copied; in place vs new; object maps vs Map.

#### Practice from the book

*Label: Practice · Shared data · Chapter 4, slide 37 of 54 · practice launcher · id `ch4:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N14, W4-N17, W4-N19.

### 4.4 Built-ins and errors

#### Strings never change

*Label: Built-ins and errors · Chapter 4, slide 38 of 54 · teaching slide · id `ch4:strings`*

One rule covers every string method: **a string never changes**. `replace`, `toUpperCase` and the rest return a new string, so `s.replace(...)` on its own line changes nothing; you must write `s = s.replace(...)`.

`replace` with a string replaces only the **first** match, and only an exact-case match (`replaceAll` replaces all). The readers work as you expect: `length`, `charAt(i)` or `s[i]`, and `indexOf`/`lastIndexOf`, which return -1 when absent.

**Interactive model (described, since it runs only in the app):** Live editable panel on "I am Spartacus!": length 15, charAt(2) and s[2] "a"; indexOf("part") 6, indexOf("I am!") -1; lastIndexOf("a") 10; charAt(40) is "" but s[40] undefined; replace and toUpperCase without assignment leave s; replace("spart","mart") changes nothing (case); "a-b-a".replace("a","x") is x-b-a.

**Worked example.**

Out of range, `charAt` gives an empty string but brackets give `undefined`.

**Remember:** String methods return new strings and never change the original; replace swaps only the first, exact-case match.

#### Quick check: Strings

*Label: Check · Strings · Chapter 4, slide 39 of 54 · quick check · id `ch4:check-strings`*

**Question:** What does this print? ```
let s = "I am Spartacus!";
s.replace("am", "was");
console.log(s.replace("a", "@"));
```

- **A.** `I w@s Spartacus!`
- **B.** `I @m Sp@rt@cus!`
- **C.** `I @m Spartacus!`  (correct)
- **D.** `I w@s Sp@rt@cus!`

**Answer:** C. `I @m Spartacus!`

**Why:** The first `replace` returns a new string that nothing stores, so `s` is still "I am Spartacus!". The second replaces only the first "a".

**Why not the others:**
- A: That assumes the first replace changed s; its result was thrown away.
- B: A string pattern replaces only the first match; replaceAll would change every "a".
- D: Two mistakes at once: s never changed, and only the first "a" is replaced.

**Hint:** Where does the result of replace go?

*Source: book activity 4.11.4*

#### Cutting strings and templates

*Label: Built-ins and errors · Chapter 4, slide 40 of 54 · teaching slide · id `ch4:string-pieces`*

Two near-identical names: `substr(start, length)` counts characters, `substring(start, end)` stops **before** `end`. On "As you wish.", `substr(3, 3)` and `substring(3, 6)` both give "you". With one argument both run to the end. (`substr` is an older method, still supported everywhere.)

`split(" ")` cuts into an array, `trim()` drops spaces at both ends, `toLowerCase`/`toUpperCase` change case.

A **template literal** uses backticks: ``${x} * ${y} = ${x * y}`` fills in each expression and may span lines. In ordinary quotes, `${x}` is just text.

**Interactive model (described, since it runs only in the app):** Live editable panel: "As you wish." substr(3,3) you, substring(3,6) you, substring(3) you wish., split(" ") three words; " Welcome Home! " trim [Welcome Home!], substr(9,4) [Home]; template literal 2 * 3 = 6; "${x} * ${y}" in plain quotes stays literal.

**Remember:** substr(start, length) vs substring(start, end excluded); templates need backticks.

#### Dates: when is the homework due?

*Label: Built-ins and errors · Chapter 4, slide 41 of 54 · teaching slide · id `ch4:dates`*

`new Date()` is now; `new Date(ms)` counts milliseconds from January 1, 1970 (UTC); `new Date(year, month, day, hours, minutes, seconds, ms)` builds a date with **months from 0 to 11**. So `new Date(1732, 1, 22)` is February 22.

So what happens to a month past 11? Guess the due date.

Out-of-range values roll over instead of failing: month 12 is January of the next year.

The getters are a second trap: `getDate()` is the day of the month, `getDay()` the weekday from 0 (Sunday) to 6. The others: `getFullYear`, `getMonth`, `getHours` (0 to 23), `getMinutes`, `getSeconds`, `getTime`, and a `set...` for each.

**Interactive model (described, since it runs only in the app):** Live editable panel (guess first): new Date(2017, 12, 25) is Thu Jan 25 2018; new Date(2016, 0, 30) has getDate 30, getDay 6, getMonth 0; setMonth(3) makes it Sat Apr 30 2016.

**Worked example.**

The panel prints `toDateString()` because printing a whole Date depends on the time zone and the console.

**Remember:** Months run 0 to 11 and overflow rolls into the next year; getDate is the day of the month, getDay the weekday (Sunday is 0).

#### Quick check: Dates

*Label: Check · Dates · Chapter 4, slide 42 of 54 · quick check · id `ch4:check-dates`*

**Question:** January 30, 2016 was a Saturday. What does this print? ```
let d = new Date(2016, 0, 30);
console.log(d.getDay() + " " + d.getDate());
```

- **A.** `6 30`  (correct)
- **B.** `30 6`
- **C.** `7 30`
- **D.** `30 30`

**Answer:** A. `6 30`

**Why:** `getDay()` is the weekday, Sunday 0 to Saturday 6, so 6. `getDate()` is the day of the month, 30.

**Why not the others:**
- B: The two getters are swapped: getDay is the weekday.
- C: Weekdays start at 0 for Sunday, so Saturday is 6.
- D: getDay does not give the day of the month.

**Hint:** Which getter gives the weekday, and where does its count start?

*Source: book activity 4.12.3*

#### Rounding and random: where the edges go

*Label: Built-ins and errors · Chapter 4, slide 43 of 54 · teaching slide · id `ch4:math`*

Every Math trap is about an edge. `round` goes to the nearest whole number, with halves going **up** (so -2.5 becomes -2); `floor` always goes down and `ceil` always up, also for negatives. (`max`, `min`, `pow`, `sqrt` and `abs` hold no surprises.)

`Math.random()` is at least 0 and below 1. For a whole number from `min` to `max`: `Math.floor(Math.random() * (max - min + 1)) + min`. So `Math.floor(Math.random() * 10)` gives 0 to 9, never 10.

`toFixed(n)` rounds to `n` decimals and returns a **string**.

**Interactive model (described, since it runs only in the app):** Live editable panel: Math.round(12.6) + Math.floor(3.7) 16; max 14, min -26; round(2.5) 3 and round(-2.5) -2; floor(-2.1) -3, ceil(-2.9) -2; a random whole number 1 to 10; (5.44).toFixed(1) 5.4 and (123).toFixed(2) 123.00, both strings.

**Worked example.**

Many references, including the course textbook, list `Math.sin(Math.PI)` as 0; running it shows 1.2246467991473532e-16, a floating-point leftover. On an exam, answer from the question's own code.

**Remember:** round: halves up; floor down; ceil up; floor(random() * (max - min + 1)) + min; toFixed returns a string.

#### Throwing and catching

*Label: Built-ins and errors · Chapter 4, slide 44 of 54 · teaching slide · id `ch4:throwing`*

The real fix for the helper is to **stop** on bad input. `throw` raises an exception; if nothing catches it, the program halts with an "Uncaught" message. `try { ... } catch (ex) { ... }` catches it: the rest of `try` is skipped, `catch` runs, and the program continues after the statement.

You can throw anything, but an **Error object** carries a `name` and a `message`: `new Error(msg)`, `new TypeError(msg)` for a wrong type, `new RangeError(msg)` for a value out of range. The finished `findAverage` throws all three. Try `findAverage()` first and name the error before it prints, then `[5, "2", -4]`.

**Interactive model (described, since it runs only in the app):** Live panel with six calls of the finished findAverage: [50,"cow"] TypeError: Score 'cow' is not an integer.; no argument TypeError: Must supply an array.; [] Error: Must supply at least one score.; [5,2,-4] RangeError: Negative score encountered.; [5,"2",-4] the TypeError for 2 first; [90,85,71,93] Average = 84.75. Each ends with Done.

**Worked example.**

A thrown string has no `.message`. Many references, including the course textbook, also list `InternalError`; running it in Chrome or Node shows it does not exist (it is Firefox-only). On an exam, answer from the question's own code.

**Remember:** throw jumps to the nearest catch and skips the rest of try; Error objects carry name and message.

#### Quick check: Exceptions

*Label: Check · Exceptions · Chapter 4, slide 45 of 54 · quick check · id `ch4:check-errors`*

**Question:** Using the finished `findAverage`, what does this print? ```
try {
   findAverage();
}
catch (ex) {
   console.log(ex.name);
}
```

- **A.** `RangeError`
- **B.** `ReferenceError`
- **C.** `Error`
- **D.** `TypeError`  (correct)

**Answer:** D. `TypeError`

**Why:** With no argument, `scores` is undefined. The first check, `!Array.isArray(scores)`, is true, so it throws `new TypeError("Must supply an array.")`.

**Why not the others:**
- A: RangeError is thrown only for a negative score.
- B: A missing argument is never a ReferenceError: scores is simply undefined.
- C: Plain Error is thrown for an empty array, which comes after the array check.

**Hint:** Run the checks in order with scores set to undefined.

*Source: book activity 4.14.6*

#### finally always runs

*Label: Built-ins and errors · Chapter 4, slide 46 of 54 · teaching slide · id `ch4:finally`*

A `finally` block runs at the end of the try statement **whatever happened**: nothing thrown, an exception caught, no catch at all, or a catch that throws again. That makes it the place for clean-up.

The order is the content here. Step through the first version, then switch versions and predict each console before it appears. When nothing catches the exception, `finally` still prints, but the exception then leaves `test()` and the program stops.

**Interactive model (described, since it runs only in the app):** Live panel with four versions and a step-through: throw then catch prints try, catch, finally, after, done; nothing thrown try, after throw, finally, after, done; no catch try, finally, Uncaught crash!!!; catch throws again try, catch, finally, Uncaught oops!!!.

**Worked example.**

Beyond the textbook: a `return` inside `try` still runs `finally` before the function returns.

**Remember:** Thrown and caught: try, catch, finally, after. No catch: try, finally, then the program stops. Catch throws: try, catch, finally, stop.

#### What prints when try meets an error?

*Label: Built-ins and errors · Chapter 4, slide 47 of 54 · teaching slide · id `ch4:display-values`*

`displayValues` prints a tax and a total with `toFixed`, inside a try with a catch and a finally. `toFixed` belongs to numbers, so calling it on a string throws a TypeError at that exact line.

Put the try, catch and finally rules together: which lines still print? Guess first, then switch the call.

The line that throws prints nothing, every later line in `try` is skipped, `catch` prints once, and `finally` prints its stars.

**Interactive model (described, since it runs only in the app):** Live panel (guess first) with three calls: displayValues("5.44", 123) prints error, ********; (5.44, 123) prints 5.4%, $123.00, ********; (2.89, "hot dog") prints 2.9%, error, ********.

**Remember:** Lines in try before the throw run; the rest of try is skipped; catch then finally run once each.

#### Recap D: built-ins and errors

*Label: Built-ins and errors · Chapter 4, slide 48 of 54 · teaching slide · id `ch4:recap-d`*

**Say Part D's rule in your own words first.**

The chain: instead of printing nonsense, the helper now throws a named error for each bad input (no array, an empty list, a text score, a negative score); the caller catches it and prints the name and message, and `finally` confirms every student was checked. The built-ins on the way each had one trap: strings never change, months start at 0, `toFixed` returns text.

**On the board:**

**Part D rule**Built-ins and errorsStrings never change; months start at 0; throw jumps to catch, finally always runs.In the helper: A crash with no message

**Remember:** Strings never change; months from 0; finally always runs.

#### Practice from the book

*Label: Practice · Built-ins and errors · Chapter 4, slide 49 of 54 · practice launcher · id `ch4:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N22, W4-N24.

### 4.5 Mixed review

#### The whole grade helper

*Label: Mixed review · Chapter 4, slide 50 of 54 · teaching slide · id `ch4:gradebook`*

Here is the finished helper on one page, read the way the exam's booklet asks you to read an app. Before running it, predict all six lines: which students get an average, which get an error, and when the "checked" lines appear.

Every part shows up: `parseInt` through `map`, an else-if grade chain, a Map looped with `for...of`, template literals and `toFixed`, thrown Error objects, and `finally`. Then change a score and run it again.

**Interactive model (described, since it runs only in the app):** Live editable panel with the finished gradebook.js: 123 Tiara: 84.8 B, checked TIARA; 444 Lee: Error: Must supply at least one score., checked LEE; 987 Braden: TypeError: Score 'cat' is not an integer., checked BRADEN.

**Remember:** Read code line by line and say what each prints; every rule of the chapter is in one small program.

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 4, slide 51 of 54 · quick check · id `ch4:check-gradebook`*

**Question:** In the finished helper, Braden's scores are `[60, "cat", 70]`. Which two lines does the loop print for him?

- **A.** `987 Braden: NaN F` then `checked BRADEN`
- **B.** `987 Braden: TypeError: Score 'cat' is not an integer.` then `checked BRADEN`  (correct)
- **C.** `987 Braden: TypeError: Score 'cat' is not an integer.` only
- **D.** `checked BRADEN` then `987 Braden: TypeError: Score 'cat' is not an integer.`

**Answer:** B. `987 Braden: TypeError: Score 'cat' is not an integer.` then `checked BRADEN`

**Why:** At "cat", `Number.isInteger` fails and a TypeError is thrown. The catch prints its name and message, then `finally` prints the checked line.

**Why not the others:**
- A: That is the old helper's behaviour. The finished one throws before any arithmetic, so it never computes NaN.
- C: finally runs even when catch has run.
- D: finally runs after catch, not before.

**Hint:** Follow the throw: which blocks run, in which order?

*Source: book activity 4.14.7 (helper assembled from the chapter)*

#### Summary on one screen

*Label: Mixed review · Chapter 4, slide 52 of 54 · teaching slide · id `ch4:summary`*

The chapter in one table. Each line is a rule that produces a family of exam traps.

**On the board:**

| + | joins if either side is a string; `- * / %` convert to numbers |
|---|---|
| parse | `parseInt("12px")` 12; non-numeric start gives NaN; `NaN !== NaN` |
| == / === | == converts, === does not; switch uses === |
| strings compared | character by character: `"2" > "12"` |
| falsy | `0 "" NaN undefined null false` |
| branches | first true wins; no break falls through |
| functions | missing argument or return: undefined; only declarations hoist |
| sharing | arrays and objects by reference; reassigning a parameter does not reach the caller |
| arrays | `push/unshift` return length; `sort()` compares text |
| maps | object: string keys, `in`, `delete`; Map: `set get has delete size` |
| strings | never change; `replace` first match only |
| Date, Math | months 0 to 11; `getDay` weekday; `round` halves up |
| exceptions | throw skips the rest of try; finally always runs |

**Remember:** Thirteen rules; each one explains a family of traps.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 4, slide 53 of 54 · teaching slide · id `ch4:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| let, const, types, typeof | Declaring values |
| Precedence, ++, %, 0.1 + 0.2 | Arithmetic in one look |
| String + number | When does + add, and when does it join? |
| parseInt, parseFloat, NaN, isNaN, prompt | Turning text into numbers |
| ==, ===, null and undefined | == converts, === does not |
| < and > on strings | Comparing strings |
| Truthy, falsy, &&, \|\| | True enough |
| if, else if, nested if | The first true branch wins |
| Ternary, switch, break, default | Ternary and switch: which case runs? |
| while, do-while, for, break, continue | Loops in one slide |
| Arguments, defaults, return | Calling a function |
| Declaration, expression, arrow | Three ways to write a function |
| Index, length, undefined past the end | Arrays: index and length |
| push, pop, shift, unshift, splice | Adding and removing |
| for, for...of, forEach | Looping an array |
| Arrays passed to functions | One array, two names |
| indexOf, lastIndexOf, sort | Finding and sorting: what does sort() do to numbers? |
| map, filter, find, some, slice | Changes it or returns new |
| Object literal, dot, brackets | Objects: a typo adds, undefined crashes |
| Methods, this, get, set | Methods, this, getters and setters |
| Primitives vs references | Copy or share: which title does the caller keep? |
| for...in, in, delete, Object.keys | Objects as maps |
| Map: set, get, has, delete, size | The Map object: what do brackets do to it? |
| charAt, indexOf, replace | Strings never change |
| substr, substring, split, trim, templates | Cutting strings and templates |
| Date constructor, getDay, getDate | Dates: when is the homework due? |
| round, floor, ceil, random, toFixed | Rounding and random: where the edges go |
| throw, try, catch, Error types | Throwing and catching |
| finally and output order | finally always runs |

#### Finish

*Chapter 4, slide 54 of 54 · finish slide · id `ch4:finish`*

## Practice: book questions

### Chapter 4: JavaScript, book questions

#### 4.1 Values and conversions (book questions)

##### W4-N1

*fill · Generated: output prediction*

**Question:** What does each line print?

```
console.log("3" + 5 * 2);
console.log(1 + 2 + "3");
```

**Parts and answers:**
- Line 1: **310  (choices: 13, 310, 70, "310")**
- Line 2: **33  (choices: 6, 123, 33, NaN)**

**Explanation:** Line 1: `*` goes first, 5 * 2 is 10, then "3" + 10 joins to "310". Line 2: left to right, 1 + 2 adds to 3 (both numbers), then 3 + "3" joins to "33". Wrong picks: 13 and 6 add every +; 70 runs line 1 left to right ("35" * 2); 123 joins every + once a string appears; quotes are never printed by console.log; NaN would need a failed number conversion, and + never converts a string to a number.

*Source: book activity 4.2.4*

##### W4-N2

*mcq · key question (The chapter's first rule: + joins as soon as a string appears.) · Generated: output prediction*

**Question:** The scores arrive from a form as strings. What is printed?

```
function findAverage(scores) {
   let sum = 0;
   scores.forEach(function(score) {
      sum += score;
   });
   return sum / scores.length;
}
console.log("Average = " + findAverage(["90", "85", "71", "93"]));
```

- **A.** `Average = 84.75`
- **B.** `Average = 090857193`
- **C.** `Average = 22714298.25`  (correct)
- **D.** `Average = NaN`

**Answer:** C. `Average = 22714298.25`

**Explanation:** 0 + "90" joins to "090", and every later score is joined on: "090857193". Dividing that string by 4 converts it to a number: 22714298.25.

**Why not the others:**
- A: That needs numbers; with strings, += joins instead of adding.
- B: That is the sum, but the function then divides it by 4, and / turns it back into a number.
- D: "090857193" is all digits, so / converts it to a real number, not NaN.

*Source: book challenge activity 4.14.1 (findAverage)*

##### W4-N3

*multi · key question (== converts, === does not; two strings compare character by character.) · Generated: select all (zero, one or more)*

**Question:** Which of these expressions are **true**? Select all that apply.

- **A.** `3 === "3"`
- **B.** `3 == "3"`  (correct)
- **C.** `"2" < "12"`
- **D.** `NaN === NaN`
- **E.** `null == undefined`  (correct)

**Answer:** B. `3 == "3"`, E. `null == undefined`

**Explanation:** `==` turns "3" into 3, so the first is true. `===` never converts, so a number is not a string. `null` and `undefined` are `==` to each other. Two strings compare "2" with "1" first, so "2" is greater. NaN is equal to nothing, not even itself.

*Source: book activity 4.3.5*

##### W4-N4

*mcq · Generated: output prediction*

**Question:** What is printed?

```
console.log(parseFloat("3.2 C") + parseInt("   1.7"));
```

- **A.** `4.9`
- **B.** `4.2`  (correct)
- **C.** `NaN`
- **D.** `3.21`

**Answer:** B. `4.2`

**Explanation:** `parseFloat("3.2 C")` reads 3.2 and stops at the space. `parseInt(" 1.7")` skips the leading spaces and reads the whole number 1, stopping at the dot. Both are numbers, so 3.2 + 1 = 4.2.

**Why not the others:**
- A: parseInt reads only whole numbers: it stops at the decimal point, so it gives 1, not 1.7.
- C: Both strings start with digits (after spaces), so neither gives NaN.
- D: Both results are numbers, so + adds.

*Source: book activity 4.2.4*

##### W4-N5

*multi · key question (The six falsy values; every look-alike is truthy.) · Generated: select all (zero, one or more)*

**Question:** For which values of `v` does `if (v) { ... }` run its block? Select all that apply.

- **A.** `"false"`  (correct)
- **B.** `0`
- **C.** `" "`  (correct)
- **D.** `[]`  (correct)
- **E.** `NaN`
- **F.** `null`
- **G.** `"0"`  (correct)

**Answer:** A. `"false"`, C. `" "`, D. `[]`, G. `"0"`

**Explanation:** Only six values are falsy: 0, "", NaN, undefined, null and false. "false", " " and "0" are non-empty strings, and an empty array is an object, so all four are truthy.

*Source: book activity 4.4.1*

##### W4-N6

*mcq · Generated: near-miss syntax*

**Question:** What is printed?

```
let score = 2;
if (score = "50") {
   score = 100;
}
console.log(score);
```

- **A.** `50`
- **B.** `2`
- **C.** A SyntaxError
- **D.** `100`  (correct)

**Answer:** D. `100`

**Explanation:** `score = "50"` is an assignment, not a comparison. Its value is "50", a non-empty string, so the condition is truthy and the block sets score to 100.

**Why not the others:**
- A: The block runs after the assignment and overwrites "50" with 100.
- B: The assignment in the condition already changed score.
- C: Unlike Java, JavaScript allows an assignment inside a condition; it is legal, just almost always a bug.

*Source: book section on comparison operators (4.3), the = vs == mistake*

#### 4.2 Decisions and functions (book questions)

##### W4-N7

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let score = 95;
let grade;
if (score >= 60) {
   grade = "D";
}
else if (score >= 70) {
   grade = "C";
}
else if (score >= 90) {
   grade = "A";
}
else {
   grade = "F";
}
console.log(grade);
```

- **A.** `D`  (correct)
- **B.** `A`
- **C.** `C`
- **D.** `undefined`

**Answer:** A. `D`

**Explanation:** 95 >= 60 is true, so the first branch runs and every later branch is skipped.

**Why not the others:**
- B: A is the best match, but the chain does not look for the best match: it stops at the first true condition.
- C: Same reason: the chain has already stopped.
- D: The first branch runs, so grade is assigned.

*Source: book figure 4.3.1 (else-if grades), reordered*

##### W4-N8

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let code = "5";
switch (code) {
   case 5:
      console.log("five");
      break;
   default:
      console.log("other");
}
```

- **A.** `five`
- **B.** `five` then `other`
- **C.** `other`  (correct)
- **D.** Nothing

**Answer:** C. `other`

**Explanation:** switch compares with `===`. The string "5" is not the number 5, so no case matches and default runs.

**Why not the others:**
- A: That would need ==, which converts. switch never converts.
- B: Fall-through starts only from a matching case, and none matches.
- D: default runs whenever no case matches; it needs no break.

*Source: book activity 4.4.4*

##### W4-N9

*multi · Generated: select all (zero, one or more)*

**Question:** `item` is `"milk"`. Which counters go up by one? Select all that apply.

```
switch (item) {
   case "apple":
   case "orange":
      fruits++;
      break;
   case "milk":
      drinks++;
   case "cheese":
      dairy++;
      break;
   case "beef":
      meat++;
      break;
   default:
      other++;
}
```

- **A.** `fruits`
- **B.** `drinks`  (correct)
- **C.** `dairy`  (correct)
- **D.** `meat`
- **E.** `other`

**Answer:** B. `drinks`, C. `dairy`

**Explanation:** "milk" matches and drinks goes up. There is no break, so execution falls into the cheese case's statements and dairy goes up too; the break there stops it.

*Source: book activity 4.4.5*

##### W4-N10

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let registeredEarly = true;
let age = 20;
let fee = registeredEarly || age <= 18 ? 10 : 15;
console.log(fee);
```

- **A.** `15`
- **B.** `10`  (correct)
- **C.** `true`

**Answer:** B. `10`

**Explanation:** The ternary binds more loosely than `||`, so the whole `registeredEarly || age <= 18` is the condition. It is true, so fee is 10.

**Why not the others:**
- A: 15 is chosen only when the whole condition is false; true || anything is true.
- C: That reading treats it as registeredEarly || (age <= 18 ? 10 : 15); the ternary is lower than ||, so the parentheses go the other way.

*Source: book activity 4.4.2 (the fee ternary, new values)*

##### W4-N11

*mcq · key question (A missing argument, property, element or return value is undefined, not an error.) · Generated: output prediction*

**Question:** What is printed?

```
console.log(sayHello("Sam"));
function sayHello(name) {
   console.log("Hello, " + name + "!");
}
```

- **A.** `Hello, Sam!` only
- **B.** `undefined` then `Hello, Sam!`
- **C.** ReferenceError: sayHello is not defined
- **D.** `Hello, Sam!` then `undefined`  (correct)

**Answer:** D. `Hello, Sam!` then `undefined`

**Explanation:** The declaration can be called above its line. The call logs "Hello, Sam!", then returns nothing, so the outer console.log prints undefined.

**Why not the others:**
- A: The outer console.log still prints the return value, which is undefined.
- B: The inner log runs during the call, before the outer log gets its value.
- C: Function declarations can be called before their line.

*Source: book activity 4.6.4*

##### W4-N12

*mcq · Generated: near-miss syntax*

**Question:** Which of these programs print 5?

A

```
console.log(big(5, 3));
function big(x, y) { return x > y ? x : y; }
```

B

```
console.log(big(5, 3));
let big = function(x, y) { return x > y ? x : y; };
```

C

```
console.log(big(5, 3));
const big = (x, y) => x > y ? x : y;
```

D

```
let big = function(x, y) { return x > y ? x : y; };
console.log(big(5, 3));
```

- **A.** A only
- **B.** A, C and D
- **C.** A and D  (correct)
- **D.** A, B, C and D

**Answer:** C. A and D

**Explanation:** A is a declaration, usable above its line. B and C store a function in a `let`/`const` variable, which cannot be used before its line: ReferenceError "Cannot access 'big' before initialization". D calls the expression after it is assigned.

**Why not the others:**
- A: D works too: the expression is assigned before the call.
- B: An arrow in const is still a variable: C throws the same ReferenceError as B.
- D: B and C throw a ReferenceError.

*Source: book activity 4.6.6*

#### 4.3 Shared data (book questions)

##### W4-N13

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let n = [2, 4, 6];
let a = n.push(8);
let b = n.pop();
console.log(a + " " + b + " " + n);
```

- **A.** `4 8 2,4,6`  (correct)
- **B.** `4 8 2,4,6,8`
- **C.** `4 6 2,4`
- **D.** `8 8 2,4,6`

**Answer:** A. `4 8 2,4,6`

**Explanation:** push returns the new length (4); pop removes and returns the last element (8), leaving [2, 4, 6], which joins as "2,4,6".

**Why not the others:**
- B: pop really removes the element it returns, so n is back to three elements.
- C: pop removes the 8 just pushed, not the 6.
- D: push returns the new length, not the element.

*Source: book activity 4.8.3*

##### W4-N14

*fill · key question (sort() with no comparator compares text; in place vs new array.) · Generated: output prediction*

**Question:** What does each line print?

```
let scores = [90, 4, 21, 34];
scores.sort();
console.log("" + scores);        // line 3
scores.sort((a, b) => b - a);
console.log("" + scores);        // line 5
```

**Parts and answers:**
- Line 3: **21,34,4,90  (choices: 4,21,34,90, 21,34,4,90, 90,34,21,4, 90,4,21,34)**
- Line 5: **90,34,21,4  (choices: 4,21,34,90, 21,34,4,90, 90,34,21,4, 34,21,4,90)**

**Explanation:** Without a comparator, sort compares the elements as strings: "21" < "34" < "4" < "90". With `b - a`, a positive result puts b first, which sorts numbers in descending order.

*Source: book activity 4.8.10*

##### W4-N15

*multi · Generated: select all (zero, one or more)*

**Question:** `let a = [3, 1, 2];` Which calls leave `a` exactly as it was? Select all that apply.

- **A.** `a.sort()`
- **B.** `a.map(x => x * 2)`  (correct)
- **C.** `a.splice(0, 1)`
- **D.** `a.filter(x => x > 1)`  (correct)
- **E.** `a.forEach(x => x * 2)`  (correct)
- **F.** `a.slice(1)`  (correct)

**Answer:** B. `a.map(x => x * 2)`, D. `a.filter(x => x > 1)`, E. `a.forEach(x => x * 2)`, F. `a.slice(1)`

**Explanation:** map, filter and slice build and return a new array; forEach only calls the function and returns undefined. sort reorders a in place, and splice removes from a in place.

*Source: beyond the book: array methods used in later chapters*

##### W4-N16

*mcq · Generated: output prediction*

**Question:** What is the last line printed?

```
function findAverage(numbers) {
   let sum = 0;
   for (let i = 0; i < numbers.length; i++) {
      sum += numbers[i];
   }
   return sum / numbers.length;
}
function giveBonus(scores, bonus) {
   for (let i = 0; i < scores.length; i++) {
      scores[i] += bonus;
   }
}
let examScores = [79, 85, 60, 93];
console.log("Average is " + findAverage(examScores));
giveBonus(examScores, 5);
console.log("New average is " + findAverage(examScores));
```

- **A.** `New average is 79.25`
- **B.** `New average is 84.25`  (correct)
- **C.** `New average is 89.25`

**Answer:** B. `New average is 84.25`

**Explanation:** scores and examScores refer to the same array, so the bonus changes the caller's scores: (84 + 90 + 65 + 98) / 4 = 84.25.

**Why not the others:**
- A: That would be right only if the function had a copy; an array parameter shares the caller's array.
- C: Each score gets 5 once, so the average rises by 5, not 10.

*Source: book activity 4.8.6*

##### W4-N17

*mcq · key question (Objects are shared; reassigning a parameter does not reach the caller.) · Generated: output prediction*

**Question:** What is printed?

```
function changeMovie(movie) {
   movie.title = "The Avengers";
   movie.released = 2012;
   movie = {
      title: "Avengers: Endgame",
      released: 2019
   };
}
let avengersMovie = {
   title: "Avengers: Infinity War",
   released: 2018
};
changeMovie(avengersMovie);
console.log(avengersMovie.title);
```

- **A.** `Avengers: Infinity War`
- **B.** `Avengers: Endgame`
- **C.** `The Avengers`  (correct)

**Answer:** C. `The Avengers`

**Explanation:** The first two lines change the shared object through movie. Then movie is pointed at a new object, which the caller never sees.

**Why not the others:**
- A: The property change went through a reference to the same object, so the caller sees it.
- B: Assigning movie a new object repoints only the parameter.

*Source: book activity 4.9.8*

##### W4-N18

*tf · Generated: true or false*

**Question:** `game` has a getter `get winner() {...}` that returns "Serena Williams", and a setter `set matchDate(value) { this.date = value; }`. True or false?

**True or false:**
1. `console.log(game.winner());` prints Serena Williams. **False.** A getter is read like a property; game.winner is already the string, and calling a string is a TypeError: game.winner is not a function.
2. `console.log(game.winner);` prints Serena Williams. **True.** Reading the property runs the getter.
3. `game.matchDate(champDate);` sets the match date. **False.** A setter runs on assignment. Reading game.matchDate gives undefined, which cannot be called: TypeError.
4. `game.matchDate = champDate;` sets the match date. **True.** Assignment runs the setter, which stores the value in this.date.

*Source: book activity 4.9.5*

##### W4-N19

*multi · key question (A Map is read with get; bracket access never reaches its entries.) · Generated: select all (zero, one or more)*

**Question:** Which expressions give Dave's email? Select all that apply.

```
let contacts = new Map([
   ["Rosa", { phone: "303-555-4321", email: "rosa@gmail.com" }],
   ["Dave", { phone: "501-533-9988", email: "dave@yahoo.com" }]
])
```

- **A.** `contacts.get("Dave").email`  (correct)
- **B.** `contacts["Dave"].email`
- **C.** `contacts.Dave.email`
- **D.** `contacts.get("Dave")["email"]`  (correct)

**Answer:** A. `contacts.get("Dave").email`, D. `contacts.get("Dave")["email"]`

**Explanation:** Only get reaches a Map's entries; after that, .email and ["email"] read the same property of the stored object. contacts["Dave"] and contacts.Dave look for a property on the Map object itself, find undefined, and reading .email of undefined throws a TypeError.

*Source: book activity 4.10.8*

##### W4-N20

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let students = {
   123: { name: "Tiara",  gpa: 3.3 },
   444: { name: "Lee",    gpa: 2.0 },
   987: { name: "Braden", gpa: 3.1 }
};
delete students["Braden"];
console.log(Object.keys(students).length);
```

- **A.** `2`
- **B.** A TypeError
- **C.** `3`  (correct)

**Answer:** C. `3`

**Explanation:** The keys are "123", "444" and "987". There is no key "Braden", so delete removes nothing (and does not complain): three keys remain.

**Why not the others:**
- A: Braden is a value inside an entry, not a key, so nothing is deleted.
- B: Deleting a missing key is allowed; it just returns true and changes nothing.

*Source: book activity 4.10.6*

##### W4-W1

*fixit · Generated: find and fix*

**Question:** This loop should print `Average = 84.75`, but it prints a huge number, and it also creates a global variable by accident. Find the two lines and fix them.

```
1  let scores = ["90", "85", "71", "93"];
2  let sum = 0;
3  for (i = 0; i < scores.length; i++) {
4     sum += scores[i];
5  }
6  console.log("Average = " + sum / scores.length);
```

**Explanation:** Line 4: 0 + "90" joins to "090", and the text "090857193" / 4 is 22714298.25; parseInt makes each score a number, giving 84.75. Line 3: without let, i becomes a global variable that outlives the loop.

*Source: book figure 4.8 looping (no let) and challenge activity 4.14.1 (string scores)*

#### 4.4 Built-ins and errors (book questions)

##### W4-N21

*fill · Generated: near-miss methods*

**Question:** `let s = "As you wish.";` What does each call return?

**Parts and answers:**
- s.substr(3, 3): **you  (choices: yo, you wish., you, s y)**
- s.substring(3, 6): **you  (choices: you wi, you, yo, you w)**
- s.substring(3): **you wish.  (choices: you, s you wish., you wish., you wish.)**

**Explanation:** substr takes a start and a length: 3 characters from index 3 is "you". substring takes a start and an end that is not included: indexes 3, 4, 5 are "you". With one argument it runs to the end: "you wish.".

*Source: book activity 4.11.4*

##### W4-N22

*fill · key question (Date months start at 0 and overflow rolls over; getDay is the weekday.) · Generated: output prediction*

**Question:** What does each line print? (January 30, 2016 was a Saturday.)

```
console.log(new Date(2017, 12, 25).toDateString());
let d = new Date(2016, 0, 30);
console.log(d.getDay());
console.log(d.getDate());
```

**Parts and answers:**
- Line 1: **Thu Jan 25 2018  (choices: Mon Dec 25 2017, Wed Jan 25 2017, Invalid Date, Thu Jan 25 2018)**
- Line 3: **6  (choices: 0, 5, 6, 30)**
- Line 4: **30  (choices: 6, 29, 30, 31)**

**Explanation:** Months run 0 to 11, so month 12 rolls over into January of the next year: Thu Jan 25 2018. getDay is the weekday (Saturday is 6); getDate is the day of the month (30).

*Source: book activities 4.12.2 and 4.12.3*

##### W4-N23

*mcq · Generated: output prediction*

**Question:** Which values can `n` take?

```
let n = Math.floor(Math.random() * 10) + 2;
```

- **A.** Every whole number from 2 to 11  (correct)
- **B.** Every whole number from 2 to 12
- **C.** Every whole number from 0 to 9
- **D.** Every whole number from 3 to 12

**Answer:** A. Every whole number from 2 to 11

**Explanation:** Math.random() is at least 0 and below 1, so times 10 is below 10, and floor gives 0 to 9. Adding 2 gives 2 to 11.

**Why not the others:**
- B: random() never reaches 1, so floor never gives 10.
- C: That is before the + 2.
- D: floor can give 0, so the smallest value is 2.

*Source: book activity 4.13.4*

##### W4-N24

*order · key question (throw skips the rest of try; finally always runs, even when catch throws.) · Generated: ordering*

**Question:** Put the console output in order. The last item is how the program ends.

```
function test() {
   try {
      console.log("try");
      throw "crash!!!";
   }
   catch (exception) {
      console.log("catch");
      throw "oops!!!";
   }
   finally {
      console.log("finally");
   }
   console.log("after");
}
test();
console.log("done");
```

**Correct order:**
1. try
2. catch
3. finally
4. Uncaught oops!!! (the program stops: after and done never print)

**Explanation:** try prints, then throws; catch prints and throws again; finally runs anyway; the new exception is not caught, so the program stops before "after" and "done".

*Source: book figure 4.14.3*

##### W4-N25

*mcq · Generated: output prediction*

**Question:** What is printed?

```
function displayValues(tax, total) {
   try {
      console.log(tax.toFixed(1) + "%");
      console.log("$" + total.toFixed(2));
   }
   catch (ex) {
      console.log("error");
   }
   finally {
      console.log("********");
   }
}
displayValues(2.89, "hot dog");
```

- **A.** `2.9%`, `error`, ``  (correct)
- **B.** `error`, ``
- **C.** `2.9%`, `$hot dog`, ``
- **D.** `2.89%`, `error`, ``

**Answer:** A. `2.9%`, `error`, ``

**Explanation:** 2.89 is a number, so the first line prints 2.9%. "hot dog" is a string with no toFixed, so the second line throws; catch prints error and finally prints the stars.

**Why not the others:**
- B: The first line runs before anything is thrown.
- C: Strings have no toFixed method; the call throws a TypeError.
- D: toFixed(1) rounds to one decimal: 2.9.

*Source: book activity 4.14.5*

##### W4-W2

*written · Generated: code writing*

**Question:** `findAverage(scores)` is the finished helper: it throws a TypeError, RangeError or Error for bad input. Write the code that calls it on `scores` so that

- `[90, 85, 71, 93]` prints `Average = 84.75` then `done`;
- `[60, "cat", 70]` prints `TypeError: Score 'cat' is not an integer.` then `done`.

**Model answer points:**
- The findAverage call and the "Average = " line are both inside try, so the average line is skipped when it throws
- catch (ex) prints ex.name + ": " + ex.message
- "done" is printed in finally (or after the whole try statement), so it appears in both cases, after the other line

**Model answer:** ```
try {
   console.log("Average = " + findAverage(scores));
}
catch (ex) {
   console.log(ex.name + ": " + ex.message);
}
finally {
   console.log("done");
}
```

**Explanation:** A throw skips the rest of try and runs catch; finally runs in both cases, after try or catch. Printing done in finally keeps it last whatever happens.

*Source: book challenge activity 4.14.1 (wrap findAverage in try-catch)*
