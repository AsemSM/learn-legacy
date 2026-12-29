# SWE 316 answer-key audit (2026-12-14)

Scope: every Practice item (`<ch>/questions.js`) and every slide quick check (`{id:'check...}` in `<ch>/content.js`) in ch4, ch8, ch9, ch11, ch12, ch13, ch14, ch15, ch16.
Count: 101 checks + 209 practice items. Each was solved from the question text first, then compared with the stored key, explanation, whyNot and model code.
Ground truth: `_src/practice/*Answer-Key.md` (official), then `_src/L<nn>.md`, then GoF / Head First.
Dumps used: `04-source/_build/keyaudit/<ch>.txt` (made by `_build/keyaudit/dump.js`).

## Result

**No stored answer is wrong.** Every item that has an official key (practice final Q1 to Q12, practice quiz Q1 to Q6) matches it exactly: T/F parts, MCQ letters, model code and output traces. All model-answer code I checked would compile, as far as can be judged from the given fragments.

The items below are not wrong keys. They are weak explanations, or keys that rest on an unmarked past paper.

## Items to fix (explanation or whyNot text)

| Ch | Item id | Stored | Correct / issue | Evidence | Confidence |
|---|---|---|---|---|---|
| ch4 | check-shelf (whyNot 2) | "Coupling is a measure, not a design principle." | The key (Open-Closed) is right, but this whyNot contradicts the lecture, which lists "DP 3: reduce coupling where possible" as a design principle. Suggested wording: "Reducing coupling is a side effect here; the principle the revision applies by name is Open-Closed." | L06.md lines 15-24 | sure |
| ch8 | SW8-N9 | a=1 ("Two frames ... can be created") | The key is right, but the stem asks "Which outcomes are possible?" and a single run can also create just one frame, so option 0 reads as possible too. Reword the stem as "Which outcome can now happen?" or change option 0 to "Exactly one frame is always created". | Threads handout logic | likely |

## Keys resting on unmarked past papers (key kept; hedge text is visible to students)

The following explanations print phrases such as "My reading", "Most likely", "go with the slides" or "check the deck's definition" to students. I checked each one against the lecture text:

| Ch | Item id | Stored | Verdict | Evidence | Confidence |
|---|---|---|---|---|---|
| ch4 | SW4-P06bc part 1 ("Content coupling happens when you declare class variables as public") | false | Genuinely ambiguous. The slide's example of content coupling is "modify public instance variable", so a grader could key it True. False is the stricter reading. Keep False, but rewrite the hedge as one clear sentence: "Declaring a field public only makes content coupling possible; the coupling happens when another module modifies it." | L06.md slide 13 | likely |
| ch14 | SW14-FC4a (Facade purpose = increase cohesion) | false | Agree. L14 gives the Facade's headline benefit as weak coupling and says nothing about cohesion. Remove "My reading ... go with the slides", since the slides now settle it. | L14.md lines 262, 278 | likely |
| ch14 | SW14-FC4b (Law of Demeter: A can call B if) | A extends B | The only option that fits. Options b and c reverse the "parameter" and "component" rules, and inherited methods count as "the object itself". The source photo is blurry, so the wording is uncertain. | L14.md lines 373-379 | likely |
| ch14 | SW14-FC5a (reuse multi-class filters) | Facade | Agree: one simple entry class per filter. Remove "My reading". | L14 Facade purpose | likely |
| ch16 | SW16-TM1b (primitive method in SortTemplate) | none of the above | Agree. L16 says "Primitive operations are abstract and protected", and SortTemplate has no abstract method (doSort is final and concrete). Remove "check the deck's definition", since the deck settles it. | L16.md lines 246, 253 | likely |
| ch16 | SW16-TM1d (abstract methods / hooks / both) | Hooks | Agree: there are no abstract methods. The third option was cut off in the photo and is assumed to be "Both". | L16.md lines 347-349 | sure |
| ch11 | SW11-P23a, SW11-P23b | true; B | Agree, and both match the graded quiz answers. Hedge text only. | L11, Quiz P21/P22 | sure |
| ch12 | SW12-S1a (back reference in Strategy) | false | Agree; L12's State/Strategy table supports it. Hedge text only. | L12 slide 21 | sure |
| ch13 | SW13-O3a/O3b, check-srp (SubjectImpl contradicts) | Single responsibility | The best of the three options: Observer follows the Hollywood Principle, and update(this) does not break Least Knowledge. The paper has no official mark. | L13 / HF | likely |

## Minor data notes (not about answers)

- ch15 SW15-N1..N4 and ch16 SW16-N1..N6 have `ansFrom` undefined. These are generated items, and their keys are correct.
- ch12 check-backref lists its options as [False, True], while every other T/F check uses [True, False]. The key (a=0, False) is correct, but the reversed order could trip a fast clicker.
