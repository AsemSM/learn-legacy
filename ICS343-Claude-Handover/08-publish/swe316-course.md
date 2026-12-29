# SWE 316 Software Design and Construction

*Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it). 10 chapters, 371 slides, 82 quick checks, 211 book questions.*

An interactive course on Software Design and Construction (SWE 316, KFUPM): object-oriented design principles (the Open-Closed Principle, coupling and cohesion) and the design patterns Singleton, Composite, State, Strategy, Observer, Facade, Command and Template Method, with class diagrams, Java examples, quick checks, practice questions on every chapter, and a built-in AI tutor.

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

**Contents**

- [Chapter 4: Open-Closed, Coupling and Cohesion](#chapter-4-open-closed-coupling-and-cohesion)
  - [4.0 Overview](#40-overview)
  - [4.1 Open-Closed](#41-open-closed)
  - [4.2 Coupling](#42-coupling)
  - [4.3 Cohesion](#43-cohesion)
  - [4.4 Review](#44-review)
- [Chapter 8: Singleton Pattern](#chapter-8-singleton-pattern)
  - [8.0 Overview](#80-overview)
  - [8.1 Why only one](#81-why-only-one)
  - [8.2 Structure](#82-structure)
  - [8.3 The code](#83-the-code)
  - [8.4 Thread trouble](#84-thread-trouble)
  - [8.5 Ways to create](#85-ways-to-create)
  - [8.6 Where it is used](#86-where-it-is-used)
  - [8.7 Review](#87-review)
- [Chapter 9: Composite Pattern](#chapter-9-composite-pattern)
  - [9.0 Overview](#90-overview)
  - [9.1 The problem](#91-the-problem)
  - [9.2 Structure](#92-structure)
  - [9.3 Call path](#93-call-path)
  - [9.4 Where add() lives](#94-where-add-lives)
  - [9.5 Right and wrong](#95-right-and-wrong)
  - [9.6 Consequences](#96-consequences)
  - [9.7 Review](#97-review)
- [Chapter 11: State Pattern](#chapter-11-state-pattern)
  - [11.0 Overview](#110-overview)
  - [11.1 The problem](#111-the-problem)
  - [11.2 One class per state](#112-one-class-per-state)
  - [11.3 A full run](#113-a-full-run)
  - [11.4 Easy vs hard changes](#114-easy-vs-hard-changes)
  - [11.5 The pattern](#115-the-pattern)
  - [11.6 State vs Strategy](#116-state-vs-strategy)
  - [11.7 Review](#117-review)
- [Chapter 12: Strategy Pattern](#chapter-12-strategy-pattern)
  - [12.0 Overview](#120-overview)
  - [12.1 The problem](#121-the-problem)
  - [12.2 Border as object](#122-border-as-object)
  - [12.3 Adding a border](#123-adding-a-border)
  - [12.4 The pattern](#124-the-pattern)
  - [12.5 Strategy in use](#125-strategy-in-use)
  - [12.6 State vs Strategy](#126-state-vs-strategy)
  - [12.7 Review](#127-review)
- [Chapter 13: Observer Pattern](#chapter-13-observer-pattern)
  - [13.0 Overview](#130-overview)
  - [13.1 The problem](#131-the-problem)
  - [13.2 Views subscribe](#132-views-subscribe)
  - [13.3 The pattern](#133-the-pattern)
  - [13.4 Design choices](#134-design-choices)
  - [13.5 Wrap-up](#135-wrap-up)
  - [13.6 Review](#136-review)
- [Chapter 14: Facade Pattern](#chapter-14-facade-pattern)
  - [14.0 Overview](#140-overview)
  - [14.1 The problem](#141-the-problem)
  - [14.2 The redesign](#142-the-redesign)
  - [14.3 The pattern](#143-the-pattern)
  - [14.4 Design choices](#144-design-choices)
  - [14.5 Related patterns](#145-related-patterns)
  - [14.6 Least Knowledge](#146-least-knowledge)
  - [14.7 Review](#147-review)
- [Chapter 15: Command Pattern](#chapter-15-command-pattern)
  - [15.0 Overview](#150-overview)
  - [15.1 The problem](#151-the-problem)
  - [15.2 The redesign](#152-the-redesign)
  - [15.3 The pattern](#153-the-pattern)
  - [15.4 Where you used it](#154-where-you-used-it)
  - [15.5 Undo and macros](#155-undo-and-macros)
  - [15.6 Trade-offs](#156-trade-offs)
  - [15.7 Review](#157-review)
- [Chapter 16: Template Method Pattern](#chapter-16-template-method-pattern)
  - [16.0 Overview](#160-overview)
  - [16.1 The problem](#161-the-problem)
  - [16.2 One skeleton](#162-one-skeleton)
  - [16.3 The pattern](#163-the-pattern)
  - [16.4 Hooks](#164-hooks)
  - [16.5 Template vs Strategy](#165-template-vs-strategy)
  - [16.6 Review](#166-review)
- [Chapter 17: Exam-eve review](#chapter-17-exam-eve-review)
  - [17.0 Overview](#170-overview)
  - [17.1 Principles](#171-principles)
  - [17.2 Singleton, Composite](#172-singleton-composite)
  - [17.3 State, Strategy](#173-state-strategy)
  - [17.4 Observer, Facade](#174-observer-facade)
  - [17.5 Command, Template](#175-command-template)
  - [17.6 Look-alikes](#176-look-alikes)
  - [17.7 Mixed practice](#177-mixed-practice)
- [Practice: book questions](#practice-book-questions)
  - [Chapter 4: Open-Closed, Coupling and Cohesion, book questions](#chapter-4-open-closed-coupling-and-cohesion-book-questions)
  - [Chapter 8: Singleton Pattern, book questions](#chapter-8-singleton-pattern-book-questions)
  - [Chapter 9: Composite Pattern, book questions](#chapter-9-composite-pattern-book-questions)
  - [Chapter 11: State Pattern, book questions](#chapter-11-state-pattern-book-questions)
  - [Chapter 12: Strategy Pattern, book questions](#chapter-12-strategy-pattern-book-questions)
  - [Chapter 13: Observer Pattern, book questions](#chapter-13-observer-pattern-book-questions)
  - [Chapter 14: Facade Pattern, book questions](#chapter-14-facade-pattern-book-questions)
  - [Chapter 15: Command Pattern, book questions](#chapter-15-command-pattern-book-questions)
  - [Chapter 16: Template Method Pattern, book questions](#chapter-16-template-method-pattern-book-questions)
  - [Chapter 17: Exam-eve review, book questions](#chapter-17-exam-eve-review-book-questions)

## Chapter 4: Open-Closed, Coupling and Cohesion

**Scope:** Open-Closed Principle (bookstore discounts: CookbookDiscount, BiographyDiscount, DiscountManager edited, BookDiscount interface, xDiscount and yDiscount; spotting a branch per type such as AreaCalculator and the payment processor; how patterns follow it); coupling (definition, the nine kinds, ladder content, common, control, stamp, data; content via public field and via Database helper methods fixed with encapsulation; control via routineX fixed with polymorphism; stamp via Emailer fixed with simpler arguments or an interface; Facade and Least Knowledge reduce coupling); cohesion (definition, the seven types plus coincidental, ReportService worked answer).

*Reading: Lecture 04 slides 13 to 22 (Open-Closed Principle); Lecture 06 slides 6 to 15 (cohesion and coupling); Lethbridge and Laganière, Object-Oriented Software Engineering, Chapter 9 · 38 slides in the deck (10 quick checks), 28 book questions, sections: 0. Overview, 1. Open-Closed, 2. Coupling, 3. Cohesion, 4. Review*

**Key points of the chapter:**
- Open-Closed Principle: **a module should be open for extension but closed for modification.** Extend with subclasses and interfaces; never modify working code units.
- Bookstore fix: interface `BookDiscount` with `getBookDiscount()`; `DiscountManager.processBookDiscount(BookDiscount)`. A new discount is one new class, zero edits.
- Spot a violation: an if/else or switch on a type, or one method per type in a manager. Fix: interface + one class per type. Every pattern uses this move.
- **Coupling occurs when there are interdependencies between one module and another.** Reduce it. Ladder from tightest: content, common, control, stamp, data.
- Content: modifying another module's internal data (or calling its internal steps); always avoid; fix with encapsulation. Control: a flag decides what the callee does; fix with polymorphism. Stamp: an application class as a parameter type; pass simpler data or an interface.
- **A module has high cohesion if it keeps together things that are related to each other, and keeps out other things.** Increase it. Functional is the strongest; coincidental (no relation) the weakest.

### 4.0 Overview

#### Design so the next change touches as little old code as possible

*Label: SWE 316 · Chapter 4 · Chapter 4, slide 1 of 38 · title slide · id `ch4:start`*

**The problem.** A bookstore's `DiscountManager` has one method per discount, such as `processCookbookDiscount(...)`. When management adds a biography discount, this working class must be edited, retested and redeployed. Every new discount repeats it. How can a new case be added without touching the code that already works?

**The finished design.** One interface, `BookDiscount`, with `getBookDiscount()`. Each discount is a class that implements it, and the manager knows only the interface: `processBookDiscount(BookDiscount discount)`. A new discount is one new class.

**Three ideas behind it.** The **Open-Closed Principle** (extend, do not modify), **coupling** (how much one module depends on another; reduce it) and **cohesion** (how well the parts of one module belong together; increase it).

**After this chapter you can** say why a design breaks Open-Closed and redesign it, name the coupling in a piece of code (content, control, stamp...) and how to reduce it, name the cohesion of a class, and answer questions on all three.

#### One bookstore, one change request, three ideas

*Label: The whole chapter as one story · Chapter 4, slide 2 of 38 · teaching slide · id `ch4:journey`*

A bookstore gives cookbooks 30% off. The code works. Then a **change request** arrives: biographies 50% off on the subject's birthday.

The first design forces an edit to a class that already works. The **Open-Closed Principle** says such a class should be closed to edits and open to extension. An interface fixes it.

Why did the change spread? **Coupling**: the manager depended on every discount class. And inside each class, **cohesion** asks whether its parts belong together.

Now let's go step by step.

**Interactive model (described, since it runs only in the app):** Static flow of five steps: cookbook discount works; biography discount forces an edit to DiscountManager (breaks Open-Closed, red); BookDiscount interface makes a new discount one new class (green); coupling explains why; cohesion looks inside each class.

**Remember:** Open-Closed: add new classes, do not edit working ones. Coupling: dependence between modules, reduce it. Cohesion: belonging together inside a module, increase it.

### 4.1 Open-Closed

#### It starts with one discount that works

*Label: Open-Closed · Chapter 4, slide 3 of 38 · teaching slide · id `ch4:cookbook`*

For the holiday season, the store hands out cookbooks at a discount. `CookbookDiscount` returns the offer as text, and `DiscountManager` has a method that processes it.

Nothing is wrong yet: the code is small, tested and running. Keep an eye on one detail. The parameter of `processCookbookDiscount` names one **concrete** class.

**On the board:**

```
class CookbookDiscount {
    String getCookbookDiscount() {
        String discount = "30% between Dec 1 and 24.";
        return discount;
    }
}

class DiscountManager {
    void processCookbookDiscount(CookbookDiscount discount) {        // ...
    }
}
```

**Remember:** DiscountManager has a method for one discount class, and its parameter type is that concrete class.

#### A second discount forces an edit to DiscountManager

*Label: Open-Closed · Chapter 4, slide 4 of 38 · teaching slide · id `ch4:biography`*

The cookbook sale was such a success that management wants more: every biography gets **50% off on the subject's birthday**.

A new `BiographyDiscount` class is fine: it is new code. But the manager cannot process it, so we open `DiscountManager` and add `processBiographyDiscount` (highlighted).

**On the board:**

```
class BiographyDiscount {
    String getBiographyDiscount() {
        String discount = "50% on the subject's birthday.";
        return discount;
    }
}

class DiscountManager {
    void processCookbookDiscount(CookbookDiscount discount) {
    }

    void processBiographyDiscount(BiographyDiscount discount) {    }}
```

**Worked example.**

The code works. But DiscountManager was already tested and other code depends on it, and we do not know how the change interacts with those parts. In a real application the **whole app** is tested and deployed again. The next discount repeats the edit.

**Remember:** Adding a discount meant modifying a working class, so the whole application has to be retested and redeployed.

#### The Open-Closed Principle, word for word

*Label: Open-Closed · Chapter 4, slide 5 of 38 · teaching slide · id `ch4:ocp-definition`*

The last edit broke a principle with a name:

**A module should be open for extension but closed for modification.**

**Open for extension**: add behaviour with OOP features like inheritance via subclasses and interfaces. **Closed for modification**: never modify classes, interfaces and other code units that already exist, especially in production, because it can lead to unexpected behaviour.

Adding a feature by extending rather than modifying minimizes the risk of failure.

**On the board:**

| The biography change | Verdict |
|---|---|
| Write the new class BiographyDiscount | **Extension**: allowed |
| Add processBiographyDiscount to DiscountManager | **Modification** of working code: violates Open-Closed |
| The goal | A design where the new class is the **only** change |

**Worked example.**

Exams also write it as "software entities should be open for extension but closed for modification": the same principle. "Never modify existing code units" is the **closed** half of Open-Closed, not Single Responsibility.

**Remember:** Open for extension (new subclasses, new implementations), closed for modification (no edits to working code).

#### Quick check: The definition

*Label: Check · The definition · Chapter 4, slide 6 of 38 · quick check · id `ch4:check-ocp-def`*

**Question:** Single Responsibility means that you should never modify classes, interfaces, and other code units that already exist.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** That sentence is the **closed** part of the Open-Closed Principle. Single Responsibility means a class has one responsibility, one reason to change.

**Why not the others:**
- A: The wording matches Open-Closed ("closed for modification"), not Single Responsibility.

**Hint:** Which principle has "closed for modification" in its name?

*Source: Past exam: P01 (b)*

#### The fix: DiscountManager talks to an interface

*Label: Open-Closed · Chapter 4, slide 7 of 38 · teaching slide · id `ch4:ocp-fix`*

Add one layer of abstraction that represents **all** types of discount: the interface `BookDiscount` with one method, `getBookDiscount()`. CookbookDiscount and BiographyDiscount implement it.

DiscountManager now refers to the interface instead of the concrete classes:

```
class DiscountManager {
    void processBookDiscount(BookDiscount discount) {
        ...  // discount.getBookDiscount()
    }
}
```

Polymorphism runs the right `getBookDiscount()` for whichever object is passed.

**Interactive model (described, since it runs only in the app):** Static class diagram from Lecture 4 slides 20 and 21: DiscountManager (processBookDiscount(BookDiscount)) uses the interface BookDiscount (getBookDiscount(): String); CookbookDiscount and BiographyDiscount implement it. The original slide image is shown below.

**Remember:** DiscountManager depends only on the BookDiscount interface; each discount is a class implementing getBookDiscount().

#### Count the edits, before and after the interface

*Label: Open-Closed · Chapter 4, slide 8 of 38 · teaching slide · id `ch4:ocp-extend`*

Now test the new design with more change requests. In the model, pick a design and a change, and count two things: **new classes** (green) and **edited existing classes** (red).

Before the interface, every new discount adds a method to DiscountManager. After it, xDiscount and yDiscount are just new classes, and DiscountManager is never opened again. That is the payoff: more types of discount without affecting DiscountManager.

**Interactive model (described, since it runs only in the app):** Two selects. Design: After (BookDiscount interface) or Before (one process method per discount). Change: add BiographyDiscount, add xDiscount, or add xDiscount and yDiscount. Before: DiscountManager is edited every time (1 edited class, new methods in red). After: only new classes (green), 0 edited. Opens on After with xDiscount and yDiscount, as on slide 22.

**Remember:** With the interface, a new discount is one new class and zero edits to existing classes.

#### Spot the violation anywhere: one branch per type

*Label: Open-Closed · Chapter 4, slide 9 of 38 · teaching slide · id `ch4:ocp-smell`*

Exams hide the same problem in other code. The warning signs: an `if` or `switch` on a type string, or one method per type in a manager class. Adding a type then means editing that class.

The recipe is the one you just saw: an interface with the method that varies, one class per type, and the old class calls the interface. Switch the model to the redesign: Triangle becomes one new class.

**Interactive model (described, since it runs only in the app):** One select switches AreaCalculator code: Before (if/else on s.type, adding Triangle edits AreaCalculator and Shape) and After (interface Shape with area(); Circle, Rectangle, Triangle implement it; AreaCalculator returns s.area(); Triangle is the only new class).

**Worked example.**

For "explain why it violates Open-Closed", name the **existing class** that must be edited to add the new type, and say why that is risky: tested code changes.

**Remember:** A branch on a type string means every new type edits that class; replace it with an interface and one class per type.

#### Quick check: Extending

*Label: Check · Extending · Chapter 4, slide 10 of 38 · quick check · id `ch4:check-area`*

**Question:** In the redesigned code (interface `Shape` with `area()`, classes Circle and Rectangle, and `AreaCalculator.area(Shape s)` returning `s.area()`), what must change to support a Triangle?

**Why:** AreaCalculator only calls `s.area()`, so it works for any Shape. The new type is one new class: no else-if, no new fields in Shape.

**Hint:** Who decides how a triangle's area is computed?

*Source: Generated: in the style of the practice final, question 3*

#### Every pattern makes the same move: a new type is one new class

*Label: Open-Closed · Chapter 4, slide 11 of 38 · teaching slide · id `ch4:ocp-patterns`*

The design patterns in this course are mostly ways to follow Open-Closed. Each one puts an interface where things vary, so a new variant arrives as a new class.

Exams ask this as "to add X, what do you add and what do you modify?" The usual answer: add one class; existing classes are not edited, at most the code that creates the objects.

**On the board:**

| Pattern | What varies | A new variant is |
|---|---|---|
| Strategy | an algorithm (a border, a payment type) | a new strategy class |
| Decorator | extra responsibilities | a new decorator; Beverage untouched |
| Observer | who listens to changes | a new observer; the subject untouched |
| Composite | kinds of node in a tree | a new component class |
| Command | requests | a new command class |
| Template Method | steps of an algorithm | a new subclass |

**Remember:** A pattern puts an interface where things vary, so the next variant is a new class and old classes stay closed.

#### Quick check: Which pattern

*Label: Check · Which pattern · Chapter 4, slide 12 of 38 · quick check · id `ch4:check-payment`*

**Question:** You are required to implement a payment processor. The current design: `OrderProcessor` with `processOrder(paymentType : String)` uses a `PaymentProcessor` that has `processMadaPayment(amount, paymentInfo)` and `processVisaPayment(amount, paymentInfo)`. More payment types are coming. Which design pattern can you use to make your implementation more maintainable?

- **A.** Decorator
- **B.** Strategy  (correct)
- **C.** Singleton
- **D.** Factory method
- **E.** None of the above

**Answer:** B. Strategy

**Why:** Each payment type becomes its own class behind one interface (for example `pay(amount, info)`). A new type is a new class, not a new method plus another branch on the `paymentType` string, which today breaks Open-Closed and is control coupling.

**Why not the others:**
- A: Decorator adds responsibilities around an object; here we choose one of several algorithms.
- C: Singleton limits a class to one instance; it does not help add payment types.
- D: A factory could create the payment object, but the pattern that removes the per-type methods is Strategy.
- E: Strategy fits.

**Hint:** One class per way of paying, all interchangeable.

*Source: Past exam: S2 (a); P05 asks about the same design*

#### Practice from the book

*Label: Practice · Open-Closed · Chapter 4, slide 13 of 38 · practice launcher · id `ch4:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW4-P05a.

### 4.2 Coupling

#### Coupling: a change here forces a change there

*Label: Coupling · Chapter 4, slide 14 of 38 · teaching slide · id `ch4:coupling-def`*

Why did the first DiscountManager need editing? It depended on each concrete discount class. That dependency has a name. (A **module** here is any part of the design: a class, a package or a subsystem. In exam code it is usually a class.)

**Coupling occurs when there are interdependencies between one module and another.** When they exist, changes in one place require changes somewhere else, and a network of them makes it hard to see at a glance how a component works.

Design principle: **reduce coupling where possible**. Pick a module to change in the model and see how far it ripples.

**Interactive model (described, since it runs only in the app):** Two selects: network (tangled, 12 arrows; loose, 5 arrows) and module to change (A to F). An arrow points from a module to the one it depends on. Modules depending on the changed one are highlighted. Default tangled, change B: A, D, E, F depend on it (4). Loose, change B: only E.

**Remember:** Coupling is interdependence between modules; the more of it, the further a change ripples.

#### Kinds of coupling, from tightest to loosest

*Label: Coupling · Chapter 4, slide 15 of 38 · teaching slide · id `ch4:coupling-types`*

Coupling comes in kinds, nine in all: content, common, control, stamp, data, routine call, type use, inclusion/import and external.

The first five form a ladder from the **tightest** (worst) to the **loosest**. Learn their order and one fix for each; the next slides give each one its own example.

**Interactive model (described, since it runs only in the app):** Static ladder from tightest to loosest: content (always avoid), common (severely restrict), control (use polymorphism), stamp (pass simpler data or an interface), data (keep the argument list short).

**Worked example.**

Exam trap: "content coupling is the loosest type" is false. Content is the tightest; data is the loosest of the five.

**Remember:** Content, common, control, stamp, data: tightest to loosest. Content is always avoided.

#### Content coupling: changing another module's internal data

*Label: Coupling · Chapter 4, slide 16 of 38 · teaching slide · id `ch4:content`*

**Content coupling: a module modifies data that is internal to another component.** It should **always be avoided**. The usual case is a public instance variable changed from outside.

In the model, `Teller` changes `account.balance` directly. The fix is **encapsulation**: make the data private and offer methods.

**Interactive model (described, since it runs only in the app):** One select: BankAccount with public balance changed directly by Teller (content coupling) versus private balance and Teller calling withdraw(5) (encapsulation).

**Worked example.**

Careful with wording: declaring a field public only **allows** content coupling. It happens when another module actually modifies that data.

**Remember:** Content coupling: one module changes another's internal data. Always avoid; fix with encapsulation (private data, public methods).

#### Content coupling through internal steps

*Label: Coupling · Chapter 4, slide 17 of 38 · teaching slide · id `ch4:content-database`*

One exam stretched the idea from internal **data** to internal **workings**. `Database` offers one service, `executeQuery`, which runs three helper steps. The helpers are public, so `DataConsumer` calls them itself.

Now DataConsumer depends on how Database works inside: the steps and their order. Change the internals (say, connection pooling) and DataConsumer breaks. It may also forget `closeConnection()`.

The fix is encapsulation again: helpers **private**, and callers use only `executeQuery(query)`.

**Interactive model (described, since it runs only in the app):** One select on past exam P04: DataConsumer calling Database helper methods connect, runQuery, closeConnection directly (content coupling) versus helpers private and DataConsumer calling executeQuery(query).

**Remember:** Calling another class's internal helper steps is content coupling; hide them and expose one service method.

#### Quick check: Name the coupling

*Label: Check · Name the coupling · Chapter 4, slide 18 of 38 · quick check · id `ch4:check-database`*

**Question:** Instead of calling `executeQuery`, the developer of `DataConsumer` called the helper methods `connect()`, `runQuery(query)` and `closeConnection()` of `Database` directly. Select the type of coupling present here.

- **A.** Stamp coupling
- **B.** Control coupling
- **C.** Content coupling  (correct)

**Answer:** C. Content coupling

**Why:** DataConsumer reaches into the internal workings of Database, which should be hidden. On the exam, add why it is a problem and the fix (make the helpers private), since a choice with no explanation gets zero.

**Why not the others:**
- A: Stamp coupling needs an application class as a parameter type; none is passed.
- B: Control coupling needs a flag that decides what the callee does; there is none.

**Hint:** Whose internal steps does DataConsumer use?

*Source: Past exam: P04 (a)*

#### Control coupling: a flag tells the callee what to do

*Label: Coupling · Chapter 4, slide 19 of 38 · teaching slide · id `ch4:control`*

**Control coupling occurs when one procedure calls another using a "flag" or "command" that explicitly controls what the second procedure does.**

The caller of `routineX` must know its secret commands, so it depends on the callee's insides. A new shape means another branch: the Open-Closed problem again.

Reduce it with **polymorphism**: each shape has its own `draw()`. With just two fixed cases, separate methods also work.

**Interactive model (described, since it runs only in the app):** One select on routineX (Lecture 6 slide 14): the command string version (control coupling), fix 1 polymorphism (Shape.draw() in Circle and Rectangle), fix 2 separate methods drawCircle() and drawRectangle(). Original slide image below.

**Remember:** Control coupling: a flag or command parameter selects the callee's behaviour. Fix with polymorphism (or separate methods).

#### Stamp coupling: a whole application class as a parameter

*Label: Coupling · Chapter 4, slide 20 of 38 · teaching slide · id `ch4:stamp`*

**Stamp coupling occurs whenever a class is declared as the type of a method argument.** Some stamp coupling is necessary.

So what is wrong in `Emailer`? To send an e-mail it needs only a name and an address, yet it takes a whole `Employee`. It depends on Employee and cannot e-mail anyone else.

If it simplifies the system, replace the argument with a simpler one: an interface, a superclass, or a few simple data items.

**Interactive model (described, since it runs only in the app):** One select on Emailer (Lecture 6 slide 15): sendEmail(Employee e, String text) is stamp coupling; fix 1 sendEmail(String name, String email, String text); fix 2 an Addressee interface (getName, getEmail) that Employee implements. Addressee is our name. Original slide image below.

**Remember:** Stamp coupling: an application class as a parameter type. If the method needs only part of it, pass simple data or a small interface.

#### Quick check: Name the coupling

*Label: Check · Name the coupling · Chapter 4, slide 21 of 38 · quick check · id `ch4:check-stamp`*

**Question:** ```
public class Emailer {
    public void sendEmail(Employee e, String text) { ... }
}
``` The method uses only the employee's name and e-mail address. Which coupling is this, and how can it be reduced?

**Why:** An application class (Employee) is the type of a method argument: stamp coupling. It is not control coupling (no flag decides what sendEmail does) and not content coupling (Emailer does not change Employee's data). Passing simple data or an interface removes the dependency on Employee.

**Hint:** Look at the parameter types.

*Source: Generated: in the style of P04 and P07*

#### Data coupling, common coupling and the other four

*Label: Coupling · Chapter 4, slide 22 of 38 · teaching slide · id `ch4:data-and-others`*

**Data coupling: the use of method arguments that are simple data.** It is the loosest rung but still coupling: if possible, reduce the number of arguments.

**Common coupling** is the use of **global variables**: every module that reads or writes one depends on all the others that do. Severely restrict it.

The last four are everyday dependencies. Know each name and its fix.

**On the board:**

| Kind | What it is | How to reduce it |
|---|---|---|
| Routine call | a routine calling another | fewer separate calls: encapsulate repeated sequences |
| Type use | using a globally defined data type | use simpler types where possible (superclasses or interfaces) |
| Inclusion / import | including a file or importing a package | eliminate when not necessary |
| External | a dependency on things outside the system: the operating system, shared libraries, hardware | reduce the number of places that depend on them |

**Remember:** Data: simple-data arguments, the loosest. Common: global variables, severely restrict. Routine call, type use, import, external: milder, each with its own fix.

#### Quick check: The ladder

*Label: Check · The ladder · Chapter 4, slide 23 of 38 · quick check · id `ch4:check-data`*

**Question:** Two modules communicate only by passing simple parameters (e.g., int, String). This is:

- **A.** Content coupling
- **B.** Common coupling
- **C.** Control coupling
- **D.** Data coupling  (correct)

**Answer:** D. Data coupling

**Why:** Method arguments that are simple data: data coupling, the loosest kind.

**Why not the others:**
- A: Nothing internal is modified.
- B: No global variables are shared.
- C: No flag controls the callee.

**Hint:** Simple data.

*Source: Practice exam: practice final, question 2 (d)*

#### Patterns that cut coupling: Facade and the Law of Demeter

*Label: Coupling · Chapter 4, slide 24 of 38 · teaching slide · id `ch4:coupling-patterns`*

Several patterns exist mainly to reduce coupling. A **Facade** puts one simple class in front of a subsystem, so a client depends on one class instead of five.

The **Principle of Least Knowledge** (Law of Demeter) says talk only to your immediate friends: `car.getEngine().getFuelInjector().readFuelLevel()` becomes `car.readFuelLevel()`.

Interfaces do the same work inside Observer and Strategy. Each pattern's own chapter explains it in full.

**On the board:**

| Pattern or principle | The coupling it removes |
|---|---|
| Facade | clients on every subsystem class |
| Least Knowledge | a class on the friends of its friends |
| Observer | the subject on concrete observers (it knows only the Observer interface) |
| Strategy, BookDiscount | the user on concrete algorithm classes |

**Remember:** Facade and Least Knowledge reduce coupling at the scale of a subsystem; interfaces reduce it between classes.

#### Quick check: Least Knowledge

*Label: Check · Least Knowledge · Chapter 4, slide 25 of 38 · quick check · id `ch4:check-demeter`*

**Question:** What is a key benefit of adhering to the Principle of Least Knowledge in software design?

- **A.** Improves runtime performance by minimizing method calls
- **B.** Reduces coupling between classes  (correct)
- **C.** Promotes the Single Responsibility Principle
- **D.** Reduces the lines of code in a class, making it more cohesive

**Answer:** B. Reduces coupling between classes

**Why:** A class talks only to its immediate friends, so a change deep inside another class's structure does not ripple to it.

**Why not the others:**
- A: It usually adds small wrapper methods, so it can mean more calls, not fewer.
- C: Its aim is fewer dependencies, not one responsibility per class.
- D: Wrapper methods add lines; the benefit is about coupling.

**Hint:** Fewer classes known means...

*Source: Past exam: FC5 (b)*

#### Practice from the book

*Label: Practice · Coupling · Chapter 4, slide 26 of 38 · practice launcher · id `ch4:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW4-P04bc, SW4-P06bc, SW4-PF4a.

### 4.3 Cohesion

#### Cohesion: what lives inside one module

*Label: Cohesion · Chapter 4, slide 27 of 38 · teaching slide · id `ch4:cohesion-def`*

Coupling looks **between** modules. Cohesion looks **inside** one.

**A subsystem or module has high cohesion if it keeps together things that are related to each other, and keeps out other things.** This makes the system as a whole easier to understand and change. Design principle: **increase cohesion where possible**.

`ReportService` holds four unrelated jobs. Switch the model to split it.

**Interactive model (described, since it runs only in the app):** One select on ReportService: before, one class with process, calculateTax, sendEmail, resizeImage (coincidental cohesion); after, ReportService (print, save), TaxCalculator, EmailService, ImageService (functional cohesion each).

**Remember:** Coupling is between modules (reduce it); cohesion is inside one module (increase it).

#### Types of cohesion: functional is the strongest

*Label: Cohesion · Chapter 4, slide 28 of 38 · teaching slide · id `ch4:cohesion-types`*

The standard list has seven types, starting with **functional**, the strongest: facilities that perform only one computation with no side effects. It ends with **utility**, the fallback for related utilities that cannot be grouped in a stronger way.

Exams also use **coincidental** cohesion (not one of the seven): elements grouped for no meaningful reason, the weakest of all.

Communicational is what good classes usually show: operations on the same data.

**On the board:**

| Type | Kept together, and an example |
|---|---|
| **Functional** | one computation, no side effects. *Example: TaxCalculator.calculateTax(amount)* |
| Layer | related services in a strict hierarchy: higher levels use only lower ones. *Example: a user interface layer over a database layer* |
| Communicational | facilities that operate on the same data. *Example: BankAccount: deposit, withdraw, getBalance* |
| Sequential | procedures where output of one is input to the next. *Example: read, then parse, then compile* |
| Procedural | procedures called one after another. *Example: the steps of a checkout* |
| Temporal | procedures used in the same phase of execution. *Example: everything done at start-up* |
| Utility | related utilities with no stronger grouping. *Example: java.lang.Math* |
| Coincidental | nothing in common. *Example: ReportService before the split* |

**Remember:** Functional is the strongest cohesion; coincidental (no relation at all) is the weakest.

#### Quick check: Name the cohesion

*Label: Check · Name the cohesion · Chapter 4, slide 29 of 38 · quick check · id `ch4:check-cohesion-types`*

**Question:** A module whose elements are grouped together for no meaningful reason has:

- **A.** Functional cohesion
- **B.** Sequential cohesion
- **C.** Coincidental cohesion  (correct)
- **D.** Communicational cohesion

**Answer:** C. Coincidental cohesion

**Why:** No meaningful relation is coincidental cohesion, the weakest kind.

**Why not the others:**
- A: Functional means one well-defined task, the strongest.
- B: Sequential means the output of one part is the input of the next.
- D: Communicational means the parts work on the same data.

**Hint:** By coincidence.

*Source: Practice exam: practice final, question 2 (e)*

#### Putting it together: coupling and cohesion in one class

*Label: Cohesion · Chapter 4, slide 30 of 38 · teaching slide · id `ch4:worked-report`*

A practice final gave this class and asked for its coupling and its cohesion. A choice without a reason gets zero, so answer in three parts: **name** it, point at the **line** that proves it, give the **fix**.

Read the model answers on the right after you try your own.

**On the board:**

```
class ReportService {
    public void process(Report r, boolean printMode) {        if (printMode) {
            print(r);
        } else {
            saveToDisk(r);
        }
    }
    public double calculateTax(double amount) { ... }    public void sendEmail(String to, String message) { ... }    public void resizeImage(Image img, int w, int h) { ... }}
```

**(a) Control coupling.** Line 2: the boolean `printMode` decides which logic runs inside `process()`, so the caller must know its internal behaviour. Fix: split it into `print(Report)` and `save(Report)` (or use polymorphism).

**(b) Coincidental cohesion.** Lines 9 to 11: tax, e-mail and image resizing have nothing to do with reports. Fix: split into ReportService, TaxCalculator, EmailService and ImageService, each with functional cohesion.

**Remember:** Name the type, point at the line, give the fix: control coupling (flag) and coincidental cohesion (unrelated jobs).

#### Practice from the book

*Label: Practice · Cohesion · Chapter 4, slide 31 of 38 · practice launcher · id `ch4:practice-s3`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW4-PF2e, SW4-PF4b.

### 4.4 Review

#### Quick check: Mixed

*Label: Check · Mixed · Chapter 4, slide 32 of 38 · quick check · id `ch4:check-content-reduce`*

**Question:** How can content coupling be reduced in a software system to get a better design?

- **A.** By using direct data access
- **B.** By using interfaces and encapsulation  (correct)
- **C.** By sharing global variables
- **D.** By increasing module interdependence

**Answer:** B. By using interfaces and encapsulation

**Why:** Hide the data and the internal steps; expose methods (and interfaces) instead.

**Why not the others:**
- A: Direct data access is content coupling itself.
- C: Global variables are common coupling.
- D: More interdependence is more coupling.

**Hint:** Hide, then expose methods.

*Source: Past exam: P02 (g)*

#### Quick check: Mixed

*Label: Check · Mixed · Chapter 4, slide 33 of 38 · quick check · id `ch4:check-decorator-ocp`*

**Question:** [Decorator Pattern, coffee example] To add a new flavor, you have to add a single class and modify the base object (Beverage).

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** You add one decorator class; `Beverage` is not touched. That is Open-Closed at work.

**Why not the others:**
- A: The second half is wrong: Beverage stays closed for modification.

**Hint:** Add, or add and modify?

*Source: Past exam: P06 (a)*

#### Explain the three ideas in your own words

*Label: Recap · Chapter 4, slide 34 of 38 · teaching slide · id `ch4:story-recap`*

First, say it in your own words (the tutor can check): why did the biography discount hurt, what fixed it, and what do coupling and cohesion measure?

**The chain of problems and fixes:**

1. A new discount edited the working DiscountManager. The fix: the **Open-Closed Principle**, with a **BookDiscount** interface so a new discount is one new class.
2. The edit spread because the manager depended on concrete classes. That is **coupling**: content (encapsulate), common (restrict globals), control (polymorphism), stamp (simpler arguments), data (fewer arguments).
3. A class holding unrelated jobs is hard to change. That is low **cohesion**: split it until each class has one job.

**Next:** every pattern chapter applies these three ideas, starting with Singleton.

**Remember:** Extend instead of modifying; reduce what modules know about each other; keep each module about one thing.

#### Chapter 4 on one page

*Label: Summary · Chapter 4, slide 35 of 38 · teaching slide · id `ch4:summary`*

**On the board:**

| Topic | Remember |
|---|---|
| Open-Closed | Open for extension, closed for modification |
| Bookstore fix | BookDiscount interface; processBookDiscount(BookDiscount); new discount = new class |
| Spot a violation | if/switch on a type, one method per type; fix with an interface |
| Coupling | Interdependence between modules; reduce it |
| Ladder | Content, common, control, stamp, data (tightest to loosest) |
| Fixes | Content: encapsulation. Control: polymorphism. Stamp: simpler argument or interface |
| Cohesion | Related things together, others out; increase it |
| Strongest, weakest | Functional; coincidental |

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 4, slide 36 of 38 · teaching slide · id `ch4:concept-index`*

**On the board:**

| Idea | Home slide |
|---|---|
| Why editing working code hurts | A second discount forces an edit |
| Open-Closed definition | The Open-Closed Principle, word for word |
| The interface fix | The fix: DiscountManager talks to an interface |
| Spotting violations | Spot the violation anywhere |
| Open-Closed in patterns | Every pattern makes the same move |
| Coupling and its ladder | Coupling: a change here forces a change there; Kinds of coupling |
| Content, control, stamp | One slide each, named after the kind |
| Data, common and the rest | Data coupling, common coupling and the other four |
| Facade, Least Knowledge | Patterns that cut coupling |
| Cohesion and its types | Cohesion: what lives inside one module; Types of cohesion |
| Written answers | Putting it together: coupling and cohesion in one class |

#### Practice from the book

*Label: Practice · Review · Chapter 4, slide 37 of 38 · practice launcher · id `ch4:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW4-P01, SW4-P03, SW4-P15ac.

#### Finish

*Chapter 4, slide 38 of 38 · finish slide · id `ch4:finish`*

## Chapter 8: Singleton Pattern

**Scope:** Singleton pattern (Lecture 08): motivation and examples, intent and applicability, structure, participants and collaborations, consequences, sample code (private static field, private constructor, public static access method), why static, lazy instantiation, the GUI SingletonFrame example, threads and how two threads create two objects (Be the JVM), synchronized getInstance and its performance cost, early instantiation, double locking, uses (logger, configuration, serial port, factories), and the ID Generator class activity.

*Reading: Lecture 08 slides (Singleton Design Pattern), Threads handout; Head First Design Patterns, Chapter 5 · 38 slides in the deck (9 quick checks), 24 book questions, sections: 0. Overview, 1. Why only one, 2. Structure, 3. The code, 4. Thread trouble, 5. Ways to create, 6. Where it is used, 7. Review*

**Key points of the chapter:**
- Intent: **ensure a class only has one instance, and provide a global point of access to it**.
- Three ingredients: a **private static** field of the class's own type, a **private** constructor, and a **public static** access method (`getInstance()`).
- The access method is static because no object exists yet when the client first asks; clients call it on the class: `Singleton.getInstance()`.
- Lazy instantiation (`if (m_instance == null)`) breaks with two threads: both can see null and create two objects.
- Fixes: a **synchronized** getInstance (safe, but every call pays for the lock), **early** instantiation (the JVM creates it when the class loads, no if), or **double locking** (check, lock, check again).
- Use it for loggers, configuration classes, a shared serial port and factories that hand out ids.

### 8.0 Overview

#### Singleton: one object for the whole program

*Label: SWE 316 · Chapter 8 · Chapter 8, slide 1 of 38 · title slide · id `ch8:start`*

**The question this chapter answers: How do we guarantee exactly one shared object?**

**The problem.** Your program gives every new Employee and Task an ID. If two IDGenerator objects exist, each counts on its own and both hand out 1001: two different employees share one ID.

**The finished design.** IDGenerator has a private constructor, keeps its one object in a private static field, and offers one public static method, `getInstance()`. The next slide shows it working.

**How it is used.** Every client writes `IDGenerator.getInstance().getNextID()` and always reaches the same object.

**After this chapter you can** state the Singleton intent word for word, write the three ingredients and complete a lazy `getInstance`, explain how two threads break it, and fix it with synchronized, early instantiation or double-checked locking.

#### The ID generator story

*Label: The whole pattern as one story · Chapter 8, slide 2 of 38 · teaching slide · id `ch8:journey`*

Your program gives every new `Employee` and every new `Task` an ID: 1001, 1002, 1003, and so on. One class, **IDGenerator**, remembers the next free number. If two IDGenerator objects existed, each would count on its own and hand out 1001 twice.

So IDGenerator is a **Singleton** (a class that allows only one object of itself). Its constructor is **private** (no other class can write `new IDGenerator()`). Instead, everyone calls **getInstance()** (the one public way in). The first call creates the object and stores it in a **static field** (a variable that belongs to the class, not to an object). Every later call returns that same stored object.

**Interactive model (described, since it runs only in the app):** Static flow figure of the ID Generator class activity: new Employee() and new Task() both call IDGenerator.getInstance(); the first call creates the one object, later calls return it; IDs 1001 then 1002.

**Remember:** Employee and Task never create the generator. They both call IDGenerator.getInstance() and so share one object and one sequence of IDs.

### 8.1 Why only one

#### Two generators hand out the same ID

*Label: Why only one · Chapter 8, slide 3 of 38 · teaching slide · id `ch8:many-objects-problem`*

Picture two IDGenerators, each counting on its own. Both hand out 1001, and two customers now share an id. Some classes simply must have exactly one object.

In OOP you normally create a class and then many objects from it. For some classes that is exactly wrong. Typical examples are **caches, dialog boxes, objects that handle preferences and registry settings, logging objects, and device drivers** for printers and graphics cards.

Instantiating more than one object of such a class causes **incorrect program behavior, overuse of resources, or inconsistent results**.

**Interactive model (described, since it runs only in the app):** Static two-panel figure from the activity sheet: left, Class A and Class B each own an IDGenerator so 1001 and 1002 repeat; right, one shared generator gives Employee 1001, Task 1002, Employee 1003, Task 1004.

**Worked example.**

Think of a company program that gives every employee and every task a unique ID. If Class A and Class B each make their own IDGenerator, both start at 1000, so both give out 1001, 1002, 1003. Two employees end up with the same ID. That is the "inconsistent results" problem.

**Remember:** Some classes (caches, dialog boxes, preference and registry objects, loggers, device drivers) must have one object; a second one gives wrong behavior, wasted resources or inconsistent results.

#### The intent, word for word

*Label: Why only one · Chapter 8, slide 4 of 38 · teaching slide · id `ch8:intent`*

**Singleton intent.** **Ensure a class only has one instance, and provide a global point of access to it.**

The intent has two halves, and both matter on a true/false question:

- **only one instance**: the class itself blocks a second object;
- **a global point of access**: any class anywhere can reach that one object through the same method.

**Applicability.** Use the Singleton pattern when

- there must be exactly one instance of a class, and it must be accessible to clients from a well-known access point;
- when the sole instance should be extensible by subclassing, and clients should be able to use an extended instance without modifying their code.

**Remember:** Singleton: ensure a class only has one instance, and provide a global point of access to it.

#### Quick check: Intent

*Label: Check · Intent · Chapter 8, slide 5 of 38 · quick check · id `ch8:check-intent`*

**Question:** [Singleton] The intent of the Singleton pattern is to ensure a class only has one instance, and provide a local point of access to it.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** One word is swapped. The intent says a **global** point of access: any class anywhere reaches the one object through the same static method.

**Why not the others:**
- A: The first half is exact, which is what makes the trap work. Read the second half: "local" has replaced "global".

**Hint:** Check both halves: how many objects, and what kind of access point.

*Source: Generated: one-word swap in the intent, Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 4*

#### Practice from the book

*Label: Practice · Why only one · Chapter 8, slide 6 of 38 · practice launcher · id `ch8:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW8-N2.

### 8.2 Structure

#### One class that holds itself

*Label: Structure · Chapter 8, slide 7 of 38 · teaching slide · id `ch8:structure`*

Nothing yet stops a careless class from calling new and creating a second generator. The class has to take that power away: a private constructor locks the door, and a static getInstance() becomes the only way in.

**Participant: Singleton** (the only class in the pattern). It defines an **Instance** operation that lets clients access its unique instance; Instance is a **class operation** (a static method). It is also responsible for creating and maintaining its own unique instance.

**Collaborations.** Clients access a Singleton instance solely through Singleton's Instance operation.

**Interactive model (described, since it runs only in the app):** Slide 6 Singleton class diagram (Singleton, -instance : Singleton static, -Singleton(), +Instance() : Singleton static, self-association marked static and 1, Client uses it); one select renames the members to slide 8 (MyClass, singletonOfMyClass, getSingletonOfMyClass), slide 10 (m_instance, getInstance) or the activity (IDGenerator).

**Worked example.**

Change the names to map the same three members onto the MyClass code, the lazy Singleton code or the IDGenerator. The roles never change: one static field, one private constructor, one public static access method.

**Remember:** The diagram has one class: a private static field of its own type, a private constructor, and a public static Instance() (getInstance) that clients must use.

#### What you gain: control, correctness, and a variable number

*Label: Structure · Chapter 8, slide 8 of 38 · teaching slide · id `ch8:consequences`*

Singleton has three consequences.

1. **Controlled access to sole instance.** Because the constructor is private, every client must go through getInstance, so the class decides who gets what.
2. **Correctness.** Singleton enforces the intention that only one object exists, safeguarding the application from unanticipated instance creation.
3. **Permits a variable number of instances.** Why and how? All creation happens inside one method, so you can change that one method later to allow, say, a pool of three objects, and no client code changes.

**Worked example.**

A printer spooler starts as a Singleton. Later the office buys a second printer. Only `getInstance()` changes (it now picks one of two objects); every class that calls `Spooler.getInstance()` stays the same. This printer example is ours.

**Remember:** Consequences: controlled access to the sole instance, correctness (no unexpected extra objects), and the freedom to allow a variable number of instances by changing only getInstance.

#### Quick check: Structure

*Label: Check · Structure · Chapter 8, slide 9 of 38 · quick check · id `ch8:check-structure`*

**Question:** In the Singleton pattern, clients access the Singleton instance:

- **A.** solely through the Singleton's Instance operation (getInstance)  (correct)
- **B.** by calling the constructor the first time, then through getInstance
- **C.** through a subclass of the Singleton
- **D.** All of the above

**Answer:** A. solely through the Singleton's Instance operation (getInstance)

**Why:** The constructor is private (the minus sign in the class diagram), so the only way in is the class operation Instance, written `getInstance()` in Java.

**Why not the others:**
- B: A private constructor cannot be called from outside the class, not even once.
- C: The applicability allows subclassing, but clients still reach the instance through Instance; a private constructor also blocks ordinary subclassing.
- D: Only the first choice is true, and its word "solely" rules the other two out.

**Hint:** What does the minus sign on the constructor mean?

*Source: Generated: collaborations wording, Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 6*

#### Practice from the book

*Label: Practice · Structure · Chapter 8, slide 10 of 38 · practice launcher · id `ch8:practice-s2`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW8-P16, SW8-N1, SW8-N7, SW8-N11, SW8-PF1d.

### 8.3 The code

#### Three lines make a Singleton

*Label: The code · Chapter 8, slide 11 of 38 · teaching slide · id `ch8:three-lines`*

An idea is not enough to run, so here it is as code: a private static field, a private constructor and a public static getInstance().

Class `MyClass` holds all three ingredients. Step through them, or read the whole class.

**Step through** (3 steps):
1. Shows: ```
private static MyClass singletonOfMyClass = new MyClass();
``` **1. A private static field** of the class's own type holds the one object. Static means one copy for the whole class.
2. Shows: ```
private MyClass() {    /* .... constructor code .... */
}
``` **2. A private constructor.** No other class can write `new MyClass()`.
3. Shows: ```
public static MyClass getSingletonOfMyClass() {    return singletonOfMyClass;
}
``` **3. A public static method** to access the member. Clients write `MyClass.getSingletonOfMyClass()`.

**Interactive model (described, since it runs only in the app):** Step player over the slide 8 code: 1 private static MyClass singletonOfMyClass = new MyClass(); 2 private MyClass() constructor; 3 public static getSingletonOfMyClass() returning the field. Opens on all three.

**Remember:** A Singleton needs a private static field of its own type, a private constructor and a public static access method. Forget any one and the guarantee is gone.

#### Why getInstance must be static

*Label: The code · Chapter 8, slide 12 of 38 · teaching slide · id `ch8:why-static`*

Every Singleton marks both the access method and the field `static`. Why does it have to be static?

**The answer.**

- **The method:** a non-static method needs an object to be called on, but the client has no object yet; the only way to get one is this method. A static method belongs to the class, so the client calls `MyClass.getSingletonOfMyClass()` with no object.
- **The field:** a static method can only use static fields, and a static field exists once per class. So there is exactly one place to keep the one object.

Also ask whether the pattern uses another pattern. Look at the class diagram: the class has a link back to its own type. That is the self-reference you saw on the structure slide.

**Worked example.**

```
SingletonLogger s = SingletonLogger.getInstance();      // right: called on the classSingletonLogger s = new SingletonLogger().getInstance(); // wrong: constructor is private
```

**Remember:** getInstance is static because the client has no object to call it on; the field is static because a static method can only use static fields and there must be one copy for the class.

#### Lazy: create on the first call

*Label: The code · Chapter 8, slide 13 of 38 · teaching slide · id `ch8:lazy-trace`*

The lazy version waits until someone asks. This is **lazy instantiation** (the object is created on the first call to getInstance, not before). The field starts as `null`; the `if` creates the object only when the field is still null.

```
class Singleton {
    private static Singleton m_instance = null;
    private Singleton() {
        System.out.println("Singleton(): Initializing Instance");
    }
    public static Singleton getInstance() {
        if (m_instance == null) {            m_instance = new Singleton();        }
        return m_instance;
    }
}
```

**Step through** (3 steps):
1. Shows: Start`m_instance` is **null**. No object exists. Before anyone asks, nothing is created.
2. Shows: 1st call`m_instance == null` is true, so `new Singleton()` runs and prints "Singleton(): Initializing Instance". The field now holds object 1. The first call creates the object.
3. Shows: 2nd call`m_instance == null` is false, so the if is skipped. It returns **object 1** again. Every later call returns the same object; the constructor never runs again.

**Interactive model (described, since it runs only in the app):** Step player tracing the slide 10 lazy Singleton: start m_instance null; first call creates object 1 and prints Singleton(): Initializing Instance; second call skips the if and returns object 1.

**Remember:** Lazy instantiation: the field starts null and getInstance creates the object only on the first call; every later call returns the stored object.

#### Building it: a unique ID generator

*Label: The code · Chapter 8, slide 14 of 38 · teaching slide · id `ch8:activity-id-generator`*

A company program gives every new employee and every new task an ID, and no two may ever share one. Both the Employee class and the Task class need IDs, so both must draw from one shared counter.

That asks a lot of the IDGenerator class: there must be only one instance, different classes must be able to reach it, it keeps one shared sequence, nobody outside can instantiate it, and every attempt to obtain it returns the same object. Those are exactly the three Singleton ingredients. Here is one way to build it:

```
public class IDGenerator {
    private int nextID = 1000;
    private static IDGenerator instance;    private IDGenerator() { }    public static IDGenerator getInstance() {        if (instance == null) {
            instance = new IDGenerator();
        }
        return instance;
    }
    public int getNextID() {
        return ++nextID;
    }
}
```

**On the board:**

Employee and Task each do `IDGenerator generator = IDGenerator.getInstance(); id = generator.getNextID();` in their constructors.

**Step through** (4 steps):
1. Shows: new Employee()first getInstance creates the object; `++nextID` gives **1001** nextID starts at 1000; ++nextID adds 1 first, then returns, so the first ID is 1001.
2. Shows: new Task()same object; gives **1002** Task gets the same IDGenerator, so it continues the same sequence.
3. Shows: new Employee()same object; gives **1003** No duplicates, whichever class asks.
4. Shows: new Task()same object; gives **1004** Employee 1001, Task 1002, Employee 1003, Task 1004: one sequence, no repeats.

**Interactive model (described, since it runs only in the app):** Step player over the ID Generator activity solution: nextID starts at 1000 and getNextID returns ++nextID, so Employee 1001, Task 1002, Employee 1003, Task 1004 from one shared instance.

**Remember:** IDGenerator is a lazy Singleton: private static instance, private constructor, public static getInstance; because Employee and Task share it, IDs run 1001, 1002, 1003, 1004 with no repeats.

#### Singleton in GUI components: one frame

*Label: The code · Chapter 8, slide 15 of 38 · teaching slide · id `ch8:gui-example`*

The lazy example is a window class, `SingletonFrame extends JFrame`, a lazy Singleton. The constructor sets the size (400, 100) and puts the creation time in the title: `"Singleton Frame. Timestamp:" + System.currentTimeMillis()`.

```
private static SingletonFrame myInstance;
public static SingletonFrame getInstance() {
    if (myInstance == null)        myInstance = new SingletonFrame();    return myInstance;
}
```

**Interactive model (described, since it runs only in the app):** Mock of slide 11: two buttons (Show Singleton Frame, Show the same Singleton Frame) both call SingletonFrame.getInstance(); the frame title keeps Timestamp:1298957399388 and objects created stays 1 while the call count rises.

**Remember:** Both buttons call SingletonFrame.getInstance(), so they show the same window with the same timestamp; the frame is built once.

#### Quick check: The code

*Label: Check · The code · Chapter 8, slide 16 of 38 · quick check · id `ch8:check-past-p17a`*

**Question:** Identify two mistakes in this code. Give the line number, the issue, and the code fix. ```
/* 01 */ public class SingletonLogger {
/* 02 */     private static SingletonLogger instance;
/* 03 */     private static SingletonLogger() {
/* 04 */         //
/* 05 */     }
/* 06 */     public static SingletonLogger getInstance() {
/* 07 */         if (instance == null) {
/* 08 */             System.out.println("New logger object created!");
/* 09 */             instance = new SingletonLogger();
/* 10 */         }
/* 11 */         return instance;
/* 12 */     }
/* 13 */ }
/* 14 */ // =====================
/* 15 */ class App {
/* 16 */     public static void main(String[] args) {
/* 17 */         SingletonLogger sing = new SingletonLogger().getInstance();
/* 18 */     }
/* 19 */ }
``` (a) First mistake.

**Why:** Constructors belong to objects being built, so Java does not allow `static` on them. The Singleton constructor is simply `private`.

**Hint:** Look at the keywords on the constructor line.

*Source: Past exam: P17 (a), Quiz 3 Term 232 (code repair)*

#### Practice from the book

*Label: Practice · The code · Chapter 8, slide 17 of 38 · practice launcher · id `ch8:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW8-P17, SW8-PF5b.

### 8.4 Thread trouble

#### A thread is a worker that runs your code

*Label: Thread trouble · Chapter 8, slide 18 of 38 · teaching slide · id `ch8:what-is-a-thread`*

The lazy version hides a catch: two threads can both pass the null check and each build an object. To see how, we first need to know what a thread is.

A **thread** is a worker that runs your code. Every Java program starts with exactly one, called `main`. A **Runnable** is the job and a **Thread** is the worker; `start()` makes the worker begin. More threads run at the same time.

The JVM switches between threads, and it can switch **between any two statements**. The order changes from run to run. Each thread has its own local variables (like the loop counter `i`); variables that threads share, like `m_instance`, are where the trouble starts.

**On the board:**

**MultiThread, run 1**

```
Thread-3 - Counter: 1
Thread-2 - Counter: 1
Thread-5 - Counter: 1
Thread-1 - Counter: 1
Thread-4 - Counter: 1
```

**MultiThread, run 2**

```
Thread-1 - Counter: 1
Thread-4 - Counter: 1
Thread-5 - Counter: 1
Thread-2 - Counter: 1
Thread-3 - Counter: 1
```

**Worked example.**

SingleThread counts to 10 in about 5 seconds. MultiThread runs five counters at once: 50 lines in about 5 seconds, not 25, and a different order every run.

**Remember:** A thread is a worker; the JVM can switch threads between any two statements, and the order changes every run, so shared variables like m_instance are risky.

#### "Somebody was able to crack your program!!"

*Label: Thread trouble · Chapter 8, slide 19 of 38 · teaching slide · id `ch8:cracked`*

In a multi-threaded application the lazy `SingletonFrame` can produce **two frames** with two different timestamps. Two objects of a Singleton: the guarantee is broken.

**On the board:**

Singleton Frame. Timestamp:1328854858876

Singleton Frame. Timestamp:1328854856476

**Worked example.**

The two timestamps differ (1328854856476 and 1328854858876), so the constructor ran twice. The cause is the `if (myInstance == null)` test when two threads run it at nearly the same time. The next slide shows exactly how.

**Remember:** In a multi-threaded application, the lazy getInstance can create two objects; the two different timestamps prove the constructor ran twice.

#### Be the JVM: two threads, two objects

*Label: Thread trouble · Chapter 8, slide 20 of 38 · teaching slide · id `ch8:be-the-jvm`*

Play the JVM. Thread 1 and Thread 2 both call the lazy `getInstance()`. Step through one order that ends with two different objects, and watch the `m_instance` column.

**Step through** (8 steps):
1. Shows: Thread 1Thread 2m_instance `public static Singleton getInstance() {`null Thread 1 enters getInstance.
2. Shows: `public static Singleton getInstance() {`null The JVM switches: Thread 2 enters too.
3. Shows: `if (m_instance == null) {`null Thread 1 checks: null, so it goes inside the if.
4. Shows: `if (m_instance == null) {`null **The trouble:** the JVM switches right after Thread 1's check. Thread 2 checks too and also sees null. Both saw null.
5. Shows: `m_instance = new Singleton();`object 1 Thread 1 creates object 1.
6. Shows: `return m_instance;`object 1 Thread 1 gets object 1.
7. Shows: `m_instance = new Singleton();`object 2 Thread 2 already passed its check, so it creates a second object.
8. Shows: `return m_instance;`object 2 Thread 2 gets object 2. Two Singletons exist. Thread 2 checked m_instance before Thread 1 had stored its object.

**Interactive model (described, since it runs only in the app):** Centerpiece, Be the JVM table from slide 13 and the Threads handout answer: T1 enters, T2 enters, T1 checks null, T2 checks null, T1 creates object 1 and returns it, T2 creates object 2 and returns it; m_instance column null, null, null, null, object 1, object 1, object 2, object 2.

**Remember:** If the JVM switches threads right after the if check, both threads see null and both create an object: two Singletons.

#### Fix 1: synchronize the method

*Label: Thread trouble · Chapter 8, slide 21 of 38 · teaching slide · id `ch8:fix-synchronized`*

A quick solution: add the keyword **synchronized** to getInstance. Only one thread at a time may be inside a synchronized method; the other waits at the door.

```
public static synchronized SingletonFrame getInstance() {    if (myInstance == null)
        myInstance = new SingletonFrame();
    return myInstance;
}
```

**Step through** (5 steps):
1. Shows: Thread 1Thread 2m_instance `enters getInstance (holds the lock)`null Thread 1 gets in first.
2. Shows: `waits at the door`null Thread 2 calls getInstance but must wait: Thread 1 is inside.
3. Shows: `if null: creates the object`object 1 Thread 1 checks and creates object 1.
4. Shows: `returns, leaves (lock free)`object 1 Thread 1 leaves; now Thread 2 may enter.
5. Shows: `if: not null, returns it`object 1 Thread 2 finds m_instance already set and returns object 1. One object.

**Interactive model (described, since it runs only in the app):** Step player for slide 14 synchronized getInstance: T1 enters holding the lock, T2 waits, T1 creates object 1 and leaves, T2 enters, finds object 1 and returns it; one object.

**Worked example.**

**Is there any problem with this approach?** Yes, performance. The lock is only needed for the first call, but every call, forever, must take it and wait its turn. In a program that calls getInstance often, that slows everything down.

**Remember:** synchronized getInstance is correct (one thread inside at a time), but every call pays for the lock even after the object exists, which costs performance.

#### Quick check: Threads

*Label: Check · Threads · Chapter 8, slide 22 of 38 · quick check · id `ch8:check-practice-5b`*

**Question:** The DatabaseConnection access method is now `public static` and still uses the lazy check `if (connection == null)`. b. Two threads call the access method at the same moment, before any instance exists. What can go wrong? Show one way to fix it.

**Why:** If the JVM switches threads right after the first check, both see null and both create. Any one fix works: synchronized, eager instantiation, or double-checked locking.

**Hint:** Both threads need to see the same value of connection.

*Source: Practice exam: Q5 (b), practice final (short answer)*

#### Practice from the book

*Label: Practice · Thread trouble · Chapter 8, slide 23 of 38 · practice launcher · id `ch8:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW8-P12, SW8-N4.

### 8.5 Ways to create

#### Early instantiation: no if, created when the class loads

*Label: Ways to create · Chapter 8, slide 24 of 38 · teaching slide · id `ch8:three-forms`*

Locking every call works, but it makes every caller wait, forever. Two other forms avoid that cost: early instantiation and double-checked locking.

There are three instantiation forms: **lazy instantiation** (the one we saw before), **early instantiation**, and **lazy instantiation using double locking mechanism**.

**Early (eager) instantiation**: the field is created in its declaration. There is **no "if" statement**; the object is instantiated early.

```
class Singleton {
    private static Singleton m_instance = new Singleton();    private Singleton() {
        System.out.println("Singleton(): Initializing Instance");
    }
    public static Singleton getInstance() {
        return m_instance;    }
}
```

**Worked example.**

**Why it is thread-safe.** The JVM creates `m_instance` when it loads and initializes the class, before any thread can call getInstance. getInstance only returns; there is no check for two threads to race on. **The price:** the object is created even if no one ever uses it, which wastes memory and start-up time when the object is heavy.

**Remember:** Early instantiation creates the object in the field declaration, so the JVM makes it once at class loading; it is thread-safe with no if, but the object exists even if it is never used.

#### Quick check: Instantiation forms

*Label: Check · Instantiation forms · Chapter 8, slide 25 of 38 · quick check · id `ch8:check-past-p08a`*

**Question:** In multi-threaded applications, implementing the singleton pattern should be different. One possible implementation: ```
/* 01 */ class Singleton {
/* 02 */     private static Singleton instance = new Singleton();
/* 03 */     private Singleton() { ... }
/* 04 */     public static Singleton getInstance() {
/* 05 */         return instance;
/* 06 */     }
/* 07 */ }
``` (a) This implementation is called:

- **A.** Double locking
- **B.** Early instantiation  (correct)
- **C.** Lazy instantiation

**Answer:** B. Early instantiation

**Why:** The object is created in the field declaration on line 2, and getInstance has no if: early (eager) instantiation.

**Why not the others:**
- A: Double locking has two null checks and a synchronized block; here there are no checks at all.
- C: Lazy creates inside getInstance behind an if, on the first call.

**Hint:** Where does `new` run?

*Source: Past exam: P08 (a), Final Term 232*

#### Double locking: check, lock, check again

*Label: Ways to create · Chapter 8, slide 26 of 38 · teaching slide · id `ch8:double-locking`*

Lazy instantiation using double locking mechanism keeps lazy creation but locks only while the object does not exist yet.

```
public static Singleton getInstance() {
    if (m_instance == null) {        synchronized (Singleton.class) {            if (m_instance == null) {                System.out.println("getInstance(): First time");
                m_instance = new Singleton();
            }
        }
    }
    return m_instance;
}
```

**Step through** (5 steps):
1. Shows: Thread 1Thread 2m_instance `1st check: null`null Thread 1 sees null and goes on to the lock.
2. Shows: `1st check: null`null Thread 2 also sees null. Without a second check this is where two objects would come from.
3. Shows: `takes the lock; 2nd check: null; creates``waits for the lock`object 1 Only Thread 1 is inside the synchronized block; it checks again and creates object 1.
4. Shows: `releases the lock, returns``takes the lock; 2nd check: not null`object 1 Thread 2 gets the lock, checks again, finds object 1 and creates nothing.
5. Shows: `later call: 1st check not null, returns`object 1 Once the object exists, every call skips the lock entirely. That is the gain over Fix 1.

**Interactive model (described, since it runs only in the app):** Step player for slide 17 double locking: both threads pass the first null check, T1 locks Singleton.class, checks again and creates object 1, T2 then locks, sees object 1 and creates nothing; later calls skip the lock.

**Worked example.**

The first check skips the lock once the object exists (performance). The lock lets only one thread create. The second check stops a thread that waited for the lock from creating a second object (correctness).

Beyond this course: production Java also declares the field `volatile` for double-checked locking to be fully safe. The exam key says "double-checked locking with a volatile field", so writing `volatile` in an answer is fine.

**Remember:** Double locking: if null, lock on Singleton.class, check null again, then create. The second check stops a waiting thread from making a second object; the first check skips the lock after creation.

#### Quick check: Instantiation forms

*Label: Check · Instantiation forms · Chapter 8, slide 27 of 38 · quick check · id `ch8:check-past-p09`*

**Question:** Complete the `getInstance` method using lazy instantiation with the double-locking mechanism. ```
public class SingletonLogger {
    private static SingletonLogger instance = null;
    private SingletonLogger() { ... }
    public static SingletonLogger getInstance() {
        // your code here
        return instance;
    }
}
``` Write the code that replaces `// your code here`.

**Why:** First check: skip the lock once the object exists. Lock: only one thread creates. Second check: a thread that waited for the lock must not create a second object.

**Hint:** Count the null checks: how many, and which one is inside the lock?

*Source: Past exam: P09 (a), Final Term 232 (code completion)*

#### Four versions side by side

*Label: Ways to create · Chapter 8, slide 28 of 38 · teaching slide · id `ch8:forms-compare`*

Pick the version from what the program needs. Multi-threaded applications need two things: first **correctness** of your implementation, second **performance** of your application.

**On the board:**

| Version | When created | Safe with threads? | Cost |
|---|---|---|---|
| Lazy (plain if) | first call | No: two threads can both see null | none |
| Lazy + synchronized method | first call | Yes | lock on every call |
| Early (eager) | class loading, by the JVM | Yes | object made even if never used |
| Lazy + double locking | first call | Yes | lock only while creating; more code |

**Worked example.**

A database connection that only 10% of user requests need fits **lazy** creation: do not pay for the connection on runs that never use it. A small logger that every request uses fits **early** instantiation.

**Remember:** Plain lazy is not thread-safe; synchronized is safe but slow on every call; early is safe but always creates the object; double locking is safe and locks only on creation.

#### Quick check: Instantiation forms

*Label: Check · Instantiation forms · Chapter 8, slide 29 of 38 · quick check · id `ch8:check-past-p13a`*

**Question:** An application needs access to the database for only 10% of user requests. Which singleton implementation is more suitable for the database connection object?

- **A.** Early instantiation
- **B.** Lazy instantiation  (correct)
- **C.** Both a and b
- **D.** Neither a nor b

**Answer:** B. Lazy instantiation

**Why:** Lazy: the connection is usually not needed, so create it only when first asked for.

**Why not the others:**
- A: Early would create the connection on every run, even the 90% that never need it.
- C: They differ exactly in when the costly object is made.
- D: A singleton connection is reasonable; the question is only which form.

**Hint:** Which form waits until first use?

*Source: Past exam: P13 (a), Final Term 241*

#### Practice from the book

*Label: Practice · Ways to create · Chapter 8, slide 30 of 38 · practice launcher · id `ch8:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW8-P08b, SW8-P09, SW8-P13a.

### 8.6 Where it is used

#### Four places a Singleton fits

*Label: Where it is used · Chapter 8, slide 31 of 38 · teaching slide · id `ch8:uses`*

So where does a program really need exactly one shared object? Four typical cases (examples from oodesign.com):

**On the board:**

**1. Logger classes.** One global logging access point for all components, with no new object for each logging operation.

**2. Configuration classes.** A global access point, and the instance doubles as a **cache**: values read from a database or files are kept, so they are not reloaded each time.

**3. Accessing resources in shared mode.** Many classes in a multithreading program use the serial port: a singleton with **synchronized methods** manages all operations on it.

**4. Factories implemented as Singletons.** A factory that makes Account, Customer, Site and Address objects with ids: two factory objects in two threads could give two objects overlapping ids. Combining Abstract Factory or Factory Method with Singleton is common practice.

**Remember:** Logger, configuration (also a cache), a shared serial port (singleton with synchronized methods), and factories that hand out ids are typical examples of Singleton.

#### Explain it, then check the chain

*Label: Where it is used · Chapter 8, slide 32 of 38 · teaching slide · id `ch8:story-recap`*

**Before reading on, explain Singleton in your own words:** what problem, what fix, how a client uses it.

**On the board:**

1. Two IDGenerators hand out 1001 twice -> one shared object.
2. `new` anywhere makes copies -> private constructor + static `getInstance()`.
3. Lazy check races under threads -> `synchronized`.
4. Locking every call is slow -> double-checked locking, or eager instantiation (the JVM creates it at class load; cost: created even if unused).

Next is a different problem: Composite is not about how many objects exist, but about treating one object and a tree of them the same way.

**Remember:** Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.

#### Summary on one screen

*Label: Where it is used · Chapter 8, slide 33 of 38 · teaching slide · id `ch8:summary`*

although OOP allows you to create many instances of a class, sometimes you simply do not want that feature. The singleton pattern restricts the creation process of these objects. Implementing singleton in multi-threaded applications can be difficult; then ensure two things: first, **correctness** of your implementation; second, **performance** of your application.

**On the board:**

| Intent | Ensure a class only has one instance, and provide a global point of access to it. |
|---|---|
| Ingredients | private static field of own type; private constructor; public static getInstance() |
| Client call | `Singleton.getInstance()`, never `new Singleton()` |
| Lazy | `if (instance == null) instance = new ...;` not thread-safe |
| Fix 1 | `public static synchronized` getInstance: safe, slow on every call |
| Early | `private static Singleton instance = new Singleton();` no if, JVM-safe, made even if unused |
| Double locking | check null, `synchronized (Singleton.class)`, check null again, create |
| Uses | logger, configuration, serial port, factory with ids |

**Remember:** One instance plus a global access point; private static field, private constructor, public static getInstance; in threaded code choose synchronized, early, or double locking.

#### Quick check: Uses

*Label: Check · Uses · Chapter 8, slide 34 of 38 · quick check · id `ch8:check-uses`*

**Question:** Which of the following is a typical use of the Singleton pattern?

- **A.** A logger class: one global logging access point for all components
- **B.** A configuration class that also caches values read from a database or files
- **C.** A factory that hands out object ids in a multithreading program
- **D.** All of the above  (correct)

**Answer:** D. All of the above

**Why:** All three are typical cases. The fourth is a shared resource such as a serial port, managed by a singleton with synchronized methods.

**Why not the others:**
- A: True, but it is not the only true choice.
- B: True, but it is not the only true choice.
- C: True (two factories in two threads could hand out overlapping ids), but it is not the only true choice.

**Hint:** Check each of the first three on its own before choosing.

*Source: Generated: "All of the above" on the four uses, Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 21*

#### Practice from the book

*Label: Practice · Where it is used · Chapter 8, slide 35 of 38 · practice launcher · id `ch8:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW8-N10.

### 8.7 Review

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 8, slide 36 of 38 · quick check · id `ch8:check-past-p12`*

**Question:** Consider this Logger class: ```
/* 01 */ public class Logger {
/* 02 */     private static final String LOG_FILE = "log.txt";
/* 03 */
/* 04 */     public void log(String message) {
/* 05 */         try (BufferedWriter writer = new BufferedWriter(new FileWriter(LOG_FILE, true))) {
/* 06 */             writer.write(message);
/* 07 */             writer.newLine();
/* 08 */         } catch (IOException e) {
/* 09 */             System.err.println("Failed to log message: " + e.getMessage());
/* 10 */         }
/* 11 */     }
/* 12 */ }
``` (a) Write the additional lines of code needed for this class to become a Singleton. Make sure your implementation takes multi-threading into consideration.

**Why:** A full-marks answer has a static field of type Logger, a private constructor, a public static access method, and any one of the three thread-safe forms: synchronized, early, or double locking.

**Hint:** How many thread-safe forms are there?

*Source: Past exam: P12 (a), Final Term 241 (code writing)*

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 8, slide 37 of 38 · teaching slide · id `ch8:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Why some classes need one object | Two generators hand out the same ID |
| Intent and applicability (exact words) | The intent, word for word |
| Class diagram, participants, collaborations | One class that holds itself |
| Consequences | What you gain: control, correctness, and a variable number |
| The three ingredients in code | Three lines make a Singleton |
| Why static | Why getInstance must be static |
| Lazy instantiation | Lazy: create on the first call |
| Worked example: ID generator | Building it: a unique ID generator |
| Threads, and how they break lazy code | A thread is a worker; Be the JVM |
| synchronized, early, double locking | Fix 1, Early instantiation, Double locking |
| Real uses | Four places a Singleton fits |
| Quick revision | Summary on one screen |

#### Finish

*Chapter 8, slide 38 of 38 · finish slide · id `ch8:finish`*

## Chapter 9: Composite Pattern

**Scope:** Composite pattern (Lecture 09): motivation (shapes and pictures, widgets and windows, files and directories), the three Window.update() choices, intent and applicability, structure and object tree, participants (Component, Leaf, Composite), collaborations, the recursive display trace of the example, transparent versus safe placement of add and remove, UnsupportedOperationException, sample code, consequences, Composite versus Decorator, and the class activity on the improper type-checking display() in the FileSystemComponent example.

*Reading: Lecture 09 slides (Composite Design Pattern), File system class activity; Head First Design Patterns, Chapter 9 · 37 slides in the deck (10 quick checks), 28 book questions, sections: 0. Overview, 1. The problem, 2. Structure, 3. Call path, 4. Where add() lives, 5. Right and wrong, 6. Consequences, 7. Review*

**Key points of the chapter:**
- Intent: **compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.**
- Three roles: **Component** (the common interface), **Leaf** (no children), **Composite** (stores child Components and forwards requests to them).
- Composite **is a** Component and **has** many Components: the list must be of the Component type, never of Leaf or File.
- The key method loops over the children and calls the same operation on each: `for (c : children) c.operation();` No `instanceof`, no casts.
- Add and remove in Component = **transparent** but not safe (a leaf throws UnsupportedOperationException at run time). In Composite = **safe** (caught at compile time) but Component and Composite have different interfaces.
- Consequences: primitive and composite objects in one hierarchy, a simple client, and new kinds of components are easy to add (Open-Closed).

### 9.0 Overview

#### Composite: treat one object and a group the same way

*Label: SWE 316 · Chapter 9 · Chapter 9, slide 1 of 37 · title slide · id `ch9:start`*

**How can a client treat one object and a whole tree of them the same way?**

**The problem.** A Window must `update()` every widget it holds. Written naively, update() is full of type checks: `if (it is a Button) ... else if (it is a Panel) loop over its children`. Every new kind of widget means editing it.

**The finished design.** One **Component** interface (here EDocument). A **Leaf** (File) does the work itself. A **Composite** (Folder) holds Components and forwards the call to each. The next slide shows it working.

**How it is used.** The client calls `print()` once on the top folder and never asks what kind of item it is.

**After this chapter you can** state the Composite intent, draw Component, Leaf and Composite, write and trace the recursive display, say where add and remove should live (transparent or safe), and tell Composite from Decorator.

#### The SWE316 folder prints itself

*Label: The whole pattern as one story · Chapter 9, slide 2 of 37 · teaching slide · id `ch9:journey`*

Your course folder **SWE316** holds a folder **Homeworks**, which holds two files, **HW1.doc** and **HW2.doc**. The client wants everything printed. It does not loop, and it does not ask "is this a file or a folder?". It just calls `print()` on SWE316.

That works because File and Folder share one parent type, the **Component** (the common interface every item has, here `EDocument`). A File is a **Leaf** (an item with no children): it prints its name. A Folder is a **Composite** (an item that holds children): it prints its own name, then calls `print()` on each child, without caring what kind each child is.

**Interactive model (described, since it runs only in the app):** Static flow figure from the EDocument example: the client calls print() on folder SWE316, which calls print() on folder Homeworks, which calls print() on files HW1.doc and HW2.doc; output [SWE316], [Homeworks], HW1.doc, HW2.doc.

**Remember:** The client calls print() once on the top folder. Each folder prints itself and passes the call to its children; each file prints its name.

### 9.1 The problem

#### A window full of widgets must update()

*Label: The problem · Chapter 9, slide 3 of 37 · teaching slide · id `ch9:widgets-problem`*

Window.update() has to ask every child what kind of thing it is before it can draw it, and each new kind of child means more asking. The way out is to let the Window treat all children through one interface.

Think about the relation between pairs: **shapes and pictures, widgets and windows, files and directories, language grammar rules**. In each pair, the second is made of the first, and can also contain more of itself.

Take widgets and windows. A GUI system has **window** objects which can contain various GUI components (**widgets**), e.g. buttons, menus, text areas. A window can also contain **widget container** objects which can hold other widgets. We have to implement a method `update` that refreshes the window and its contents.

**Remember:** Windows contain widgets and widget containers, and containers contain more widgets; update() must refresh all of them.

#### Three ways to write Window.update()

*Label: The problem · Chapter 9, slide 4 of 37 · teaching slide · id `ch9:three-choices`*

Three designs are tried. Switch between them and watch how much the Window has to know.

**Interactive model (described, since it runs only in the app):** One select over the three Window.update() versions of slides 4 to 10: Choice 1 has arrays of Button, Menu, TextArea, WidgetContainer with draw(), refresh(), updateWidgets() (breaks Open-Closed); Choice 2 has Widget[] and WidgetContainer[] (still separates widgets and containers); Choice 3 has one Component[] and calls update().

**Worked example.**

Choice 1: Window knows four classes and three method names. Choice 2: two kinds (Widget, WidgetContainer). Choice 3: one kind, `Component`. The answer to "What do you suggest?" is the Composite pattern.

**Remember:** Choice 1 hard-codes each widget class (breaks Open-Closed); Choice 2 still separates widgets from containers; Choice 3 (Composite) gives one Component array and one update() call.

#### Quick check: The problem

*Label: Check · The problem · Chapter 9, slide 5 of 37 · quick check · id `ch9:check-choice1`*

**Question:** In Choice 1, `Window.update()` has one array and one loop for each widget class (buttons, menus, text areas, containers). A new widget, Slider, is added to the GUI library. Which principle does this design violate?

**Why:** Every new widget class means a new array and a new loop inside `Window.update()`, so tested code must be modified: Window is not closed for modification.

**Hint:** What has to change when a new class appears?

*Source: Generated: principle behind Choice 1, Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 4 and 5*

#### Practice from the book

*Label: Practice · The problem · Chapter 9, slide 6 of 37 · practice launcher · id `ch9:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW9-N3.

### 9.2 Structure

#### The intent, word for word

*Label: Structure · Chapter 9, slide 7 of 37 · teaching slide · id `ch9:intent`*

Choice 3 worked, and it deserves a name. It is Composite: a part-whole tree handled uniformly.

**Composite intent.** **Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.**

**Applicability.** Use the Composite pattern when

- you want to represent **part-whole hierarchies** of objects;
- you want clients to be able to **ignore the difference** between compositions of objects and individual objects. Clients will treat all objects in the composite structure **uniformly**.

**Worked example.**

A family tree (a person has children, who have children) and a folder of folders are part-whole hierarchies. That is why an old exam answers "Family Tree application" with Composite.

**Remember:** Composite: compose objects into tree structures to represent part-whole hierarchies, and let clients treat individual objects and compositions uniformly.

#### Quick check: Intent

*Label: Check · Intent · Chapter 9, slide 8 of 37 · quick check · id `ch9:check-intent`*

**Question:** [Composite] Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects differently.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** One word is swapped. The intent ends with **uniformly**: clients ignore the difference between a single object and a composition.

**Why not the others:**
- A: The first sentence is exact, which is what makes the trap work. Read the last word: "differently" has replaced "uniformly".

**Hint:** Read the last word of the intent.

*Source: Generated: one-word swap in the intent, Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slide 11*

#### Is a Component, has Components

*Label: Structure · Chapter 9, slide 9 of 37 · teaching slide · id `ch9:structure`*

The structure has three classes. **Component** (abstract, italic name) declares the operations. **Leaf** and **Composite** both inherit from it. Composite also holds a list of **children** of type Component. That second link, from Composite back up to Component, is what lets a folder hold folders.

**Interactive model (described, since it runs only in the app):** Slide 12 Composite class diagram (Client uses abstract Component with Operation, Add, Remove, GetChild; Leaf and Composite inherit; Composite aggregates many Component children); one select renames to the code sample (display(int), children), the activity (FileSystemComponent, File, Folder, display, children) or the EDocument example (EDocument, File, Folder, print, docs; add and remove only in Folder).

**Worked example.**

Change the names: in the file system code later in this chapter, Component is `FileSystemComponent`, Leaf is `File`, Composite is `Folder`. In the electronic-documents example, Component is `EDocument` and the list is `docs`. The roles never change.

**Remember:** Leaf and Composite inherit from Component; Composite also aggregates many Components (children), so its list is of the Component type.

#### At run time: a tree of objects

*Label: Structure · Chapter 9, slide 10 of 37 · teaching slide · id `ch9:object-tree`*

The class diagram has three boxes, but the objects it allows form a tree of any depth. They are labelled **NL** (non-leaf, a composite) and **L** (leaf).

**Interactive model (described, since it runs only in the app):** Static object tree from slide 13: root non-leaf with four children (two non-leaf, two leaf); the non-leaf children have two and three leaf children. NL = non-leaf, L = leaf.

**Remember:** Objects form a tree: non-leaf nodes are composites with children, leaf nodes have none, and a non-leaf child can have children of its own.

#### What each participant does

*Label: Structure · Chapter 9, slide 11 of 37 · teaching slide · id `ch9:participants`*

| Participant | Duties |
|---|---|
| **Component** | declares the interface for objects in the composition; implements default behavior for the interface common to all classes, as appropriate; declares an interface for accessing and managing its child components; (optional) defines an interface for accessing a component's parent in the recursive structure, and implements it if that's appropriate. |
| **Leaf** | represents leaf objects in the composition. **A leaf has no children.** Defines behavior for primitive objects in the composition. |
| **Composite** | defines behavior for components having children; **stores child components**; implements child-related operations in the Component interface. |

**Remember:** Component declares the shared interface (and child management); Leaf has no children and does the real work; Composite stores children and implements the child operations.

#### Quick check: Structure

*Label: Check · Structure · Chapter 9, slide 12 of 37 · quick check · id `ch9:check-past-p02d`*

**Question:** Consider the diagram below. Which statement is true? *Figure (drawn diagram). Labels: EDocument; name; print(); File; Folder; docs : List<EDocument>; *.*

- **A.** File can be considered a subclass of Folder
- **B.** Folder can contain only a list of Files
- **C.** Folder can contain a list of Files or other Folders  (correct)
- **D.** None of the above

**Answer:** C. Folder can contain a list of Files or other Folders

**Why:** Its children are EDocuments, and both File and Folder are EDocuments. That is the Composite structure.

**Why not the others:**
- A: Both are subclasses of EDocument; neither is a subclass of the other.
- B: The list is of EDocument, so it can hold Folders too.
- D: The third choice is true.

**Hint:** What type is the list?

*Source: Past exam: P02 (d), Midterm Term 241*

#### Quick check: Roles

*Label: Check · Roles · Chapter 9, slide 13 of 37 · quick check · id `ch9:check-practice-6a`*

**Question:** A company models its staff as a tree. Every employee has a name and a salary. A Manager also has a team, which can contain developers and other managers. The cost of a manager is his own salary plus the cost of everyone in his team. The company uses the composite design pattern, as shown in the class diagram. *Figure (drawn diagram). Labels: <<interface>>; Employee; getSalary(); print(); Developer; name; salary; Manager; team : List<Employee>; add(Employee); remove(Employee); *.* a. In this design, Developer plays the role of ______________ and Manager plays the role of ______________.

**Why:** Developer has no team, so it is the Leaf. Manager stores a list of Employees, so it is the Composite. Employee is the Component.

**Hint:** Who stores the list?

*Source: Practice exam: Q6 (a), practice final*

#### Practice from the book

*Label: Practice · Structure · Chapter 9, slide 14 of 37 · practice launcher · id `ch9:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW9-P16c, SW9-P19ab.

### 9.3 Call path

#### Leaves handle, composites forward

*Label: Call path · Chapter 9, slide 15 of 37 · teaching slide · id `ch9:collaborations`*

What happens when a client calls a group? The group cannot do the work alone, so Composite loops over its children and calls the same operation() on each.

**Collaborations**. Clients use the Component class interface to interact with objects in the composite structure. If the recipient is a **Leaf**, then the request is handled directly. If the recipient is a **Composite**, then it usually forwards requests to its child components, possibly performing additional operations before and/or after forwarding.

**Interactive model (described, since it runs only in the app):** Static sequence diagram from slide 16: Client calls doIt() on nonLeaf1 (NonLeafNode), which calls doIt() on nonLeaf1ChildX (NonLeafNode), which calls doIt() on several LeafNode objects.

**Remember:** A leaf handles a request directly; a composite forwards it to its children, possibly doing extra work before and/or after.

#### Trace root.display(1)

*Label: Call path · Chapter 9, slide 16 of 37 · teaching slide · id `ch9:display-trace`*

Main calls `root.display(1)`: print `depth` dashes and the name, then (composites only) `display(depth + 2)` on each child.

**Step through** (5 steps):
1. Shows: `root.display(1)`-root root is a Composite: it prints itself first (1 dash), then calls display(3) on its 4 children, in the order they were added.
2. Shows: `Leaf A`, `Leaf B` (3)---Leaf A
---Leaf B Leaves handle the request directly: 3 dashes, the name, done.
3. Shows: `Composite X.display(3)`---Composite X A Composite again: it prints itself, then calls display(5) on its 2 children. root never asked what kind it was.
4. Shows: `Leaf XA`, `Leaf XB` (5)-----Leaf XA
-----Leaf XB One level deeper, so 5 dashes. Then Composite X is finished and control returns to root.
5. Shows: `Leaf C.display(3)`---Leaf C root's last child. Leaf D was removed, so it never prints. Same output as the Main run.

**Interactive model (described, since it runs only in the app):** Tree of slide 24 (root with Leaf A, Leaf B, Composite X with Leaf XA and Leaf XB, Leaf C; Leaf D added then removed) plus a five-step player of root.display(1) (root; Leaf A and B; Composite X; Leaf XA and XB; Leaf C) that highlights the running nodes; output -root, ---Leaf A, ---Leaf B, ---Composite X, -----Leaf XA, -----Leaf XB, ---Leaf C.

**Remember:** root.display(1) prints -root, ---Leaf A, ---Leaf B, ---Composite X, -----Leaf XA, -----Leaf XB, ---Leaf C; Leaf D was removed so it never prints.

#### Quick check: Trace

*Label: Check · Trace · Chapter 9, slide 17 of 37 · quick check · id `ch9:check-trace`*

**Question:** In the sample `Main`, root holds Leaf A, Leaf B, Composite X (with Leaf XA and Leaf XB) and Leaf C. `Leaf D` is added to root and then removed, and `root.display(1)` is called. Each level adds two dashes. Which line appears in the output?

- **A.** `---Leaf D`
- **B.** `-Composite X`
- **C.** `-----Leaf XB`  (correct)
- **D.** None of the above

**Answer:** C. `-----Leaf XB`

**Why:** Composite X is a child of root, so it prints at depth 3; its children print at depth 5: five dashes.

**Why not the others:**
- A: Leaf D was removed before display ran, so it never prints.
- B: Only root prints with one dash; Composite X is one level down, at depth 3.
- D: The third choice is in the output.

**Hint:** Count the levels: root 1, its children 3, their children 5.

*Source: Generated: trace on the sample code, Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slide 24*

#### Practice from the book

*Label: Practice · Call path · Chapter 9, slide 18 of 37 · practice launcher · id `ch9:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW9-PF6b, SW9-P11ab, SW9-P11d.

### 9.4 Where add() lives

#### The question: where do add and remove go?

*Label: Where add() lives · Chapter 9, slide 19 of 37 · teaching slide · id `ch9:issue-where`*

One design decision is still open: where do add and remove live? Put them in Component and every class looks the same (transparent). Keep them only in Composite and mistakes are caught earlier (safe).

**Declaring child-management operations.** Where should we define the composite-specific operations (i.e., `add`, `remove`, etc.)? Two answers: in **Component**, or only in **Composite**.

Either way the Composite needs them, because it is the one that stores the children. The question is whether the **Component** (and so the Leaf) also has them.

**Remember:** Child-management operations (add, remove, getChild) can be declared in Component or only in Composite; that choice is transparent versus safe.

#### Transparent or safe: pick one

*Label: Where add() lives · Chapter 9, slide 20 of 37 · teaching slide · id `ch9:transparent-vs-safe`*

Switch the option and watch the diagram and the client line.

**Interactive model (described, since it runs only in the app):** One select between slide 18 Option 1 (Add and Remove in Component: transparent; a Leaf add compiles and throws UnsupportedOperationException or prints Cannot add to a leaf) and slide 20 Option 2 (only in Composite: safe, compile-time error, but different interfaces); the class diagram redraws.

**Worked example.**

|   | Option 1: in Component | Option 2: in Composite |
|---|---|---|
| Name | **Transparent** | **Safe** |
| Gain | Client can treat all components in the same way | Attempts to add or remove objects from leaves will be caught at compile-time |
| Cost | Meaningless operations: adding or removing objects from leaves | Component and composite have different interfaces |

**Remember:** In Component = transparent (uniform client, but adding to a leaf is meaningless); in Composite = safe (caught at compile time, but Component and Composite have different interfaces).

#### What a leaf does with add()

*Label: Where add() lives · Chapter 9, slide 21 of 37 · teaching slide · id `ch9:leaf-add`*

In the transparent option a Leaf inherits `add`. So, what should a Leaf do with it? Throw `UnsupportedOperationException`.

```
public void add(Component c) {
    throw new UnsupportedOperationException(        "add() is not supported on Leaf components");
}
```

**On the board:**

A file system version puts this default in the Component itself, so File inherits it and only Folder overrides it:

```
abstract class FileSystemComponent {
    public void add(FileSystemComponent child) {
        throw new UnsupportedOperationException(            "This component cannot contain children");
    }
    ...
}
```

**Worked example.**

The cost shows in its client program, `FSC_App`: before calling `item.add(new File("readme.txt"))` it still checks `if (item instanceof Folder)`, because on a File the call compiles but throws at run time. The example leaf prints "Cannot add to a leaf" instead of throwing.

**Remember:** Transparent leaves answer add/remove by throwing UnsupportedOperationException (or, in the example, printing "Cannot add to a leaf"); the error shows up at run time, not compile time.

#### Quick check: Transparent or safe

*Label: Check · Transparent or safe · Chapter 9, slide 22 of 37 · quick check · id `ch9:check-safe`*

**Question:** [Composite] If add() and remove() are declared in the Component class, attempts to add or remove objects from leaves will be caught at compile-time.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** That gain belongs to the other option. Declaring them only in Composite (safe) catches the mistake at compile time. Declaring them in Component (transparent) lets `leaf.add(x)` compile, and the leaf fails at run time.

**Why not the others:**
- A: The option is swapped: add and remove in Component is the transparent option, not the safe one.

**Hint:** In which option does a Leaf still have an add method?

*Source: Generated: swapped option name, Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 18 to 20*

#### Practice from the book

*Label: Practice · Where add() lives · Chapter 9, slide 23 of 37 · practice launcher · id `ch9:practice-s4`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW9-N2, SW9-N4, SW9-N8.

### 9.5 Right and wrong

#### The three classes in code

*Label: Right and wrong · Chapter 9, slide 24 of 37 · teaching slide · id `ch9:sample-code`*

Time to turn the design into code. Component declares the operations, Leaf implements them, and Composite holds a List of Component and forwards calls to it.

The sample is the transparent option: add and remove are declared in Component. Pick a class.

**Interactive model (described, since it runs only in the app):** One select (Component, Composite, Leaf) showing the code sample of slides 21 to 23: abstract Component with name, add, remove, display; Composite with List<Component> children and display printing then looping with depth + 2; Leaf printing Cannot add to a leaf / Cannot remove from a leaf.

**Remember:** Component declares the operations; Composite keeps List and loops over it calling the same method; Leaf does its own work and refuses child operations.

#### Quick check: The code

*Label: Check · The code · Chapter 9, slide 25 of 37 · quick check · id `ch9:check-past-p10`*

**Question:** Files and folders are different types of electronic documents. A file has a name, size and extension. A folder has similar attributes plus a list of files or other folders. Clients must treat files and folders uniformly, so the Composite pattern is the best pattern here. *Figure (drawn diagram). Labels: EDocument; name; print(); File; Folder; docs : List<EDocument>; *.* For a folder, `print` should print the folder name between square brackets, then everything inside it. Indentation is not required: ```
[SWE316]
[Homeworks]
HW1.doc
HW2.doc
``` (a) Implement the Folder class completely. Here, write its `print()` method.

**Why:** Print the own name in brackets first, then call `print()` on each child through EDocument with no type checks. A child Folder prints its own subtree the same way.

**Hint:** Own line first, then the same call on every child.

*Source: Past exam: P10 (a), Final Term 232 (code writing)*

#### A display() that asks every child its type

*Label: Right and wrong · Chapter 9, slide 26 of 37 · teaching slide · id `ch9:activity-improper`*

A developer building a file browser has `FileSystemComponent`, `File` and `Folder`, and wrote this `display()` for `Folder`. It should print the folder and everything inside it.

It does not compile, and even once it does, the design works against Composite. Spot both kinds of problems before stepping through:

```
01 public void display() {
02     System.out.println("Folder: " + getName());
03     for (FileSystemComponent child : children) {
04         if (item instanceof Folder) {05             ((Folder) child).display()06         } elseif (item instanceof File) {07             ((File) child).display()08         }
09     }
10 }
```

**Step through** (5 steps):
1. Shows: Compile errorsLines 4 and 6 use `item`, which is not declared (the loop variable is `child`). Lines 5 and 7 miss the semicolon. Line 6: `elseif` is not Java; it is `else if`. Fix these and it compiles, but it is still poor design.
2. Shows: PolymorphismIt checks the concrete class and casts, although `display()` is already declared in `FileSystemComponent`. It works **against** the Composite intent of treating all components uniformly. The call `child.display()` already runs the right version.
3. Shows: ExtensibilityA new type, `Shortcut` or `SymbolicLink`, matches neither branch, so it is silently skipped until someone adds another `else if` here. So yes, this method would need to change for every new type.
4. Shows: Open-ClosedFolder is not closed for modification: every new component type forces an edit of existing code. It does not satisfy the principle. A design that needs editing for each new type is open, not closed.
5. Shows: ```
public void display() {
    System.out.println("Folder: " + getName());
    for (FileSystemComponent child : children) {
        child.display();    }
}
``` Rely on the abstraction: this is the Folder that Composite intends.

**Interactive model (described, since it runs only in the app):** Step player over the class activity answer: compile errors (item undeclared, missing semicolons on lines 5 and 7, elseif), design errors (instanceof and casts against polymorphism, new type Shortcut needs a new branch, breaks Open-Closed), fix: child.display() in the loop.

**Remember:** The type-checking display() has compile errors (item, missing semicolons, elseif) and a design error: instanceof plus casts instead of child.display(), which breaks Open-Closed.

#### Quick check: Flawed code

*Label: Check · Flawed code · Chapter 9, slide 27 of 37 · quick check · id `ch9:check-past-p18b`*

**Question:** The developer is trying to follow the Composite pattern: ```
/* 01 */ interface FileSystemComponent {
/* 02 */     void showDetails();
/* 03 */ }
/* 04 */ class Folder implements FileSystemComponent {
/* 05 */     private List<FileSystemComponent> children = new ArrayList<>();
/* 06 */     private String name;
/* 07 */     public Folder(String name) { this.name = name; }
/* 08 */     public void add(FileSystemComponent c) { children.add(c); }
/* 09 */     public void remove(FileSystemComponent c) { children.remove(c); }
/* 10 */     public void showDetails() {
/* 11 */         System.out.println("Folder: " + name);
/* 12 */         for (int i = 0; i < children.size(); ++i) {
/* 13 */             FileSystemComponent obj = children.get(i);
/* 14 */             if (obj.getClass().getName().equals("Folder")) {
/* 15 */                 ((Folder) obj).showDetails();
/* 16 */             } else {
/* 17 */                 ((File) obj).showDetails();
/* 18 */             }
/* 19 */         }
/* 20 */     }
/* 21 */ }
``` (b) Identify the mistake: give the line number and the issue.

**Why:** The type check is pointless because every child already has `showDetails()`, and a new component type would need a new branch, which breaks Open-Closed.

**Hint:** Which lines ask what kind of child it is?

*Source: Past exam: P18 (b), Quizzes Terms 232 and 251 (written answer)*

#### Practice from the book

*Label: Practice · Right and wrong · Chapter 9, slide 28 of 37 · practice launcher · id `ch9:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW9-P18bc.

### 9.6 Consequences

#### What Composite gives you

*Label: Consequences · Chapter 9, slide 29 of 37 · teaching slide · id `ch9:consequences`*

What do we get for all this? One hierarchy, a client that stays simple, and new kinds of components that fit in without changes.

The Composite pattern

1. defines class hierarchies consisting of **primitive objects and composite objects**;
2. makes the **client simple**. Clients can treat composite structures and individual objects uniformly;
3. makes it **easier to add new kinds of components**.

**Worked example.**

Point 3 is the Open-Closed principle at work: a new `Shortcut extends FileSystemComponent` is one new class. Folder, File and the client do not change, as long as nobody wrote `instanceof` checks.

**Remember:** Consequences: one hierarchy of primitive and composite objects, a simple client that treats them uniformly, and easy addition of new kinds of components.

#### Composite or Decorator?

*Label: Consequences · Chapter 9, slide 30 of 37 · teaching slide · id `ch9:vs-decorator`*

Both patterns have a class that is a Component and also holds a Component, so their diagrams look alike. Ask what the holder is for.

**On the board:**

|   | Composite | Decorator |
|---|---|---|
| Holds | **many** children (a list) | **one** wrapped component |
| Shape | a tree | a chain of wrappers |
| Purpose | part-whole: treat a group like one item | add responsibilities to one object |
| Example | Folder of files and folders | `new Mocha(new DarkRoast())` |

**Remember:** Composite holds many Components to build a part-whole tree; Decorator wraps one Component to add behavior.

#### Quick check: Look-alikes

*Label: Check · Look-alikes · Chapter 9, slide 31 of 37 · quick check · id `ch9:check-lookalike`*

**Question:** To create a "Family Tree" application (father-son relationship), the most appropriate design pattern is:

- **A.** Composite design pattern  (correct)
- **B.** Decorator design pattern
- **C.** State design pattern
- **D.** None of the above

**Answer:** A. Composite design pattern

**Why:** A family tree is a part-whole tree: a person has children who have children.

**Why not the others:**
- B: Decorator adds responsibilities by wrapping one object; it does not build a tree of many children.
- C: State changes behavior when internal state changes; there is no tree.
- D: Composite fits.

**Hint:** Tree of people.

*Source: Past exam: P07 (a), Final Term 232*

#### Explain it, then check the chain

*Label: Consequences · Chapter 9, slide 32 of 37 · teaching slide · id `ch9:story-recap`*

**Before reading on, explain Composite in your own words:** what problem, what fix, how a client uses it.

**On the board:**

1. `Window.update()` type-checks every kind of child -> one Component interface.
2. A group must hold leaves and groups -> Composite holds `List<Component>` children.
3. Client must not care -> same `operation()` on both; Composite loops children recursively.
4. Where add/remove live -> transparent (in Component) vs safe (only in Composite).

Next is a different problem: State is not about trees, but about an object whose behaviour changes with its state.

**Remember:** Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.

#### Summary on one screen

*Label: Consequences · Chapter 9, slide 33 of 37 · teaching slide · id `ch9:summary`*

| Intent | Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly. |
|---|---|
| Roles | Component (interface), Leaf (no children), Composite (stores children) |
| Diagram | Leaf and Composite extend Component; Composite has `List<Component>` (diamond, many) |
| Key method | print self, then `for (Component c : children) c.operation();`. If it returns a value: `t = own; for each child t += c.operation(); return t;` |
| Never | `instanceof` and casts on the children; a list of Leaf/File |
| Transparent | add/remove in Component; uniform; leaf throws UnsupportedOperationException |
| Safe | add/remove in Composite; compile-time check; different interfaces |
| Consequences | primitive + composite in one hierarchy; simple client; easy to add new kinds |

**Remember:** Component, Leaf, Composite; the composite loops over List and calls the same method; transparent versus safe decides where add and remove live.

#### Practice from the book

*Label: Practice · Consequences · Chapter 9, slide 34 of 37 · practice launcher · id `ch9:practice-s6`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW9-N9.

### 9.7 Review

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 9, slide 35 of 37 · quick check · id `ch9:check-mixed-b`*

**Question:** ```
abstract class FileSystemComponent {
    public void add(FileSystemComponent child) {
        throw new UnsupportedOperationException(
            "This component cannot contain children");
    }
    public abstract void display();
}
class File extends FileSystemComponent { ... }  // does not override add FileSystemComponent item = new File("a.txt");
item.add(new File("readme.txt"));
``` What happens?

- **A.** A compile-time error: File has no add method.
- **B.** It compiles, and the call throws UnsupportedOperationException at run time.  (correct)
- **C.** It compiles and adds readme.txt to a.txt.
- **D.** None of the above

**Answer:** B. It compiles, and the call throws UnsupportedOperationException at run time.

**Why:** This is the transparent option: add is declared in the Component, so the call compiles, and File inherits the default that throws. The mistake shows up only at run time.

**Why not the others:**
- A: File inherits add from FileSystemComponent, so the compiler accepts it. Only the safe option turns this into a compile-time error.
- C: A leaf has no children; the inherited add throws.
- D: The second choice is what happens.

**Hint:** Where is add declared, and what does that body do?

*Source: Generated: transparent leaf at run time, Course example: improper use of the Composite pattern (file system)*

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 9, slide 36 of 37 · teaching slide · id `ch9:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Why a common interface helps (widgets and windows) | Three ways to write Window.update() |
| Intent and applicability (exact words) | The intent, word for word |
| Class diagram (Component, Leaf, Composite) | Is a Component, has Components |
| Objects form a tree | At run time: a tree of objects |
| Participants (exact duties) | What each participant does |
| Collaborations | Leaves handle, composites forward |
| Recursive display and its output | Trace root.display(1) |
| Transparent versus safe | Transparent or safe: pick one |
| UnsupportedOperationException | What a leaf does with add() |
| Sample code | The three classes in code |
| Improper use (type checks) | A display() that asks every child its type |
| Consequences | What Composite gives you |
| Composite versus Decorator | Composite or Decorator? |
| Quick revision | Summary on one screen |

#### Finish

*Chapter 9, slide 37 of 37 · finish slide · id `ch9:finish`*

## Chapter 11: State Pattern

**Scope:** State pattern (Lecture 11): the Gumball machine states and actions, the if/else first attempt and the WINNER change request, what went wrong (duplicated conditionals, Open-Closed, low cohesion, hidden transitions), the State interface and the four state classes (NoQuarterState, HasQuarterState, SoldState, SoldOutState), GumballMachine as context, the purchase trace, adding WinnerState, easy versus difficult maintenance, intent, structure, participants, collaborations, the code sample, applicability, consequences, and State versus Strategy.

*Reading: Lecture 11 slides (State Design Pattern); Head First Design Patterns, Chapter 10 · 36 slides in the deck (8 quick checks), 19 book questions, sections: 0. Overview, 1. The problem, 2. One class per state, 3. A full run, 4. Easy vs hard changes, 5. The pattern, 6. State vs Strategy, 7. Review*

**Key points of the chapter:**
- Intent: **allow an object to alter its behavior when its internal state changes. The object will appear to change its class.**
- Roles: **Context** (GumballMachine), **State** (the interface), **ConcreteState** (NoQuarterState, HasQuarterState, SoldState, SoldOutState).
- The context delegates every action to its current state: `turnCrank() { state.turnCrank(); }`. No if/else.
- Each state keeps a reference to the machine and makes the transition itself: `gumballMachine.setState(gumballMachine.getSoldState());`
- Easy: add a new **state** (one new class; only states that lead to it change). Difficult: add a new **action** (the interface changes, so every state class changes).
- State vs Strategy: same diagram, different intent. States switch themselves automatically and know their successors; the client picks a strategy, and strategies are independent.

### 11.0 Overview

#### State: let the object change its behaviour with its state

*Label: SWE 316 · Chapter 11 · Chapter 11, slide 1 of 36 · title slide · id `ch11:start`*

Imagine you are writing the software for a gumball machine. Turn the crank with no quarter inside and nothing happens; turn it with a quarter inside and a gumball drops. Same action, different result, because the machine is in a different **state**. The obvious design keeps the state in an int and checks it with if/else in every method. It works, until someone asks for one new state and you have to edit every method. So how can an object change what it does as its state changes, without every method knowing every state?

This chapter shows the cure: give each state its own class and let the machine hand every action to whichever state object is current. The client just writes `machine.insertQuarter()` or `machine.turnCrank()`; the state object does the work and picks the next state.

**After this chapter you can** write HasQuarterState, trace a purchase message by message, add WinnerState, explain why a new state is easy but a new action is hard, and tell State from Strategy.

#### A gumball machine with four moods

*Label: The whole pattern as one story · Chapter 11, slide 2 of 36 · teaching slide · id `ch11:journey`*

Think of the machine as having four moods: No Quarter, Has Quarter, Gumball Sold and Out of Gumballs. You can insert a quarter, eject it or turn the crank. In each mood an action either does something sensible or politely refuses, and some actions also change the mood.

The redesign in one breath: the machine becomes the **Context** (the object clients talk to). Each mood becomes its own class, a **ConcreteState**, and all of them implement one **State** interface so the machine can treat them alike. The machine keeps one reference to the current state object and forwards every action to it. That object prints the right message and, when needed, swaps in the next state.

**Interactive model (described, since it runs only in the app):** Static Head First state diagram (slides 2 and 3): No Quarter to Has Quarter on inserts quarter; Has Quarter back to No Quarter on ejects quarter, or to Gumball Sold on turns crank; Gumball Sold to No Quarter after dispense if gumballs > 0, else to Out of Gumballs.

**Remember:** The machine holds one current state object and forwards every action to it; each state class does its own work and picks the next state.

### 11.1 The problem

#### First attempt: an int and an if-chain

*Label: The problem · Chapter 11, slide 3 of 36 · teaching slide · id `ch11:if-chain`*

Start with what most of us would write first: one class, an `int` for the state (`SOLD_OUT = 0`, `NO_QUARTER = 1`, `HAS_QUARTER = 2`, `SOLD = 3`), and in every action a chain of ifs that asks which state we are in. In insertQuarter(), lines 2, 4, 6 and 8 test each state, the branches hold the behaviour, and line 9 changes the state.

**On the board:**

```
public void insertQuarter() {
    if (state == HAS_QUARTER) {
        System.out.println("You can't insert another quarter");
    } else if (state == SOLD_OUT) {
        System.out.println("You can't insert a quarter, the machine is sold out");
    } else if (state == SOLD) {
        System.out.println("Please wait, we're already giving you a gumball");
    } else if (state == NO_QUARTER) {
        state = HAS_QUARTER;        System.out.println("You inserted a quarter");
    }
}
```

**Worked example.**

ejectQuarter(), turnCrank() and dispense() repeat the same four-way chain. It looks clean enough, so what is wrong with it? Ask for one small change and the cracks show.

**Remember:** The first attempt stores the state in an int and repeats an if (state == ...) chain in every action method.

#### Why the if/else design breaks

*Label: The problem · Chapter 11, slide 4 of 36 · teaching slide · id `ch11:what-went-wrong`*

Now the owner wants a promotion: one customer in ten wins a free extra gumball. Adding a WINNER constant is easy, but **every** method needs a new branch, and turnCrank() must roll the dice first. Four things have gone wrong:

1. **Duplicated conditionals**: every action repeats the same chain.
2. **Not closed for modification**: a new state edits every method (it breaks the Open-Closed Principle).
3. **Low cohesion**: one state's behaviour is scattered over four methods.
4. **Hidden transitions**: `state = HAS_QUARTER` is buried inside branches.

All four share one cause: what varies (each action's behaviour per state) is tangled into the methods. So **encapsulate what varies**: give each state its own class.

**On the board:**

```
final static int SOLD_OUT = 0;
final static int NO_QUARTER = 1;
final static int HAS_QUARTER = 2;
final static int SOLD = 3;
// + final static int WINNER = 4;
public void insertQuarter() { /* + WINNER branch */ }
public void ejectQuarter()  { /* + WINNER branch */ }
public void turnCrank()     { /* winner? WINNER : SOLD */ }public void dispense()      { /* + WINNER branch */ }
```

**Remember:** If/else on a state field duplicates conditionals, breaks Open-Closed, scatters behaviour and hides transitions; encapsulate what varies.

#### Quick check: The problem

*Label: Check · The problem · Chapter 11, slide 5 of 36 · quick check · id `ch11:check-problem`*

**Question:** In the if/else Gumball machine, a new WINNER state forces a new branch in insertQuarter(), ejectQuarter(), turnCrank() and dispense(). Which design principle does this violate?

**Why:** Open-Closed Principle: every new state edits existing methods, so the class is not closed for modification (low cohesion too).

**Hint:** Open for extension, closed for ...

*Source: Generated: Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 6, 7 and 24*

#### Practice from the book

*Label: Practice · The problem · Chapter 11, slide 6 of 36 · practice launcher · id `ch11:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW11-N8.

### 11.2 One class per state

#### The machine delegates to a State

*Label: One class per state · Chapter 11, slide 7 of 36 · teaching slide · id `ch11:class-diagram`*

Here is the redesign. A `State` interface declares the four actions. Each state class implements all four and keeps a reference to the machine, because it will need it whenever it has to change the machine's state. `GumballMachine` holds one `state` field and simply forwards: `turnCrank() { state.turnCrank(); }`. No conditionals are left.

**Interactive model (described, since it runs only in the app):** Class diagram (slides 8 to 10): GumballMachine (state : State, count : int; insertQuarter, ejectQuarter, turnCrank, setState) has a State interface (insertQuarter, ejectQuarter, turnCrank, dispense) implemented by NoQuarterState, HasQuarterState, SoldState, SoldOutState, each with a gumballMachine field; a select switches to the GoF names Context/request(), State/handle(), ConcreteStateA/B (slide 19).

**Remember:** GumballMachine has a State; four classes implement State and each keeps a gumballMachine reference.

#### NoQuarterState: one valid action

*Label: One class per state · Chapter 11, slide 8 of 36 · teaching slide · id `ch11:no-quarter`*

Read the smallest state first. It implements all four actions and keeps the machine (lines 1 and 2). Only `insertQuarter()` makes sense with no quarter inside, so it prints and moves the machine to HasQuarterState (lines 9 and 10). The other three just print a polite refusal. Notice what is missing: no if, because the object itself already is the state.

**On the board:**

```
public class NoQuarterState implements State {
    GumballMachine gumballMachine;
    public NoQuarterState(GumballMachine gumballMachine) {
        this.gumballMachine = gumballMachine;
    }

    public void insertQuarter() {
        System.out.println("You inserted a quarter");
        gumballMachine.setState(gumballMachine.getHasQuarterState());    }
    public void ejectQuarter() {
        System.out.println("You haven't inserted a quarter");
    }
    public void turnCrank() {
        System.out.println("You turned, but there's no quarter");
    }
    public void dispense() {
        System.out.println("You need to pay first");
    }
}
```

**Remember:** NoQuarterState stores the machine, and only insertQuarter() changes the state: setState(getHasQuarterState()).

#### HasQuarterState: the exam class

*Label: One class per state · Chapter 11, slide 9 of 36 · teaching slide · id `ch11:has-quarter`*

Same shape, one more valid action. With a quarter inside you can eject it, which sends the machine back to NoQuarterState (line 12), or turn the crank, which sends it to SoldState (line 16). Inserting a second quarter and dispensing just print a refusal. This class is worth knowing by heart, usually with the field, the constructor body and both setState lines blanked out.

Each transition lives inside the state that triggers it: `setState(...)` replaces the old `state = 2`.

**On the board:**

```
public class HasQuarterState implements State {
    GumballMachine gumballMachine;
    public HasQuarterState(GumballMachine gumballMachine) {
        this.gumballMachine = gumballMachine;    }
    public void insertQuarter() {
        System.out.println("You can't insert another quarter");
    }
    public void ejectQuarter() {
        System.out.println("Quarter returned");
        gumballMachine.setState(gumballMachine.getNoQuarterState());    }
    public void turnCrank() {
        System.out.println("You turned...");
        gumballMachine.setState(gumballMachine.getSoldState());    }
    public void dispense() {
        System.out.println("No gumball dispensed");
    }
}
```

**Worked example.**

Every transition line has the same pattern: `gumballMachine.setState(gumballMachine.get*Next*State());` The state asks the machine for the next state object through a getter, then hands it straight back to `setState`.

**Remember:** HasQuarterState: ejectQuarter() goes to getNoQuarterState() and turnCrank() goes to getSoldState(), both through gumballMachine.setState(...).

#### Quick check: HasQuarterState

*Label: Check · HasQuarterState · Chapter 11, slide 10 of 36 · quick check · id `ch11:check-hasquarter`*

**Question:** ```
public void ejectQuarter() {
    System.out.println("Quarter returned");
    ____
}
``` Write the line that fills the blank in HasQuarterState.

**Why:** The quarter is returned, so the machine goes back to No Quarter, through the machine's setter and getter. The machine reuses its one NoQuarterState object.

**Hint:** Ejecting gives the quarter back.

*Source: Past exam: P24 (b); Ch11 slides (Lecture-11 - State Design Pattern.pptx), slide 12*

#### SoldState dispenses, SoldOutState refuses

*Label: One class per state · Chapter 11, slide 11 of 36 · teaching slide · id `ch11:sold-states`*

**SoldState** is where the gumball finally comes out. `dispense()` releases a ball, then looks at the count to choose the next state: back to NoQuarterState if gumballs remain, otherwise to SoldOutState. **SoldOutState** is a dead end until someone refills the machine, so every action just refuses with a message such as "You can't insert a quarter, the machine is sold out".

**On the board:**

```
public class SoldState implements State {
    // constructor and field as before
    public void insertQuarter() { System.out.println("Please wait..."); }
    public void ejectQuarter()  { System.out.println("Sorry, already turned"); }
    public void turnCrank()     { System.out.println("Turning twice won't help"); }

    public void dispense() {
        gumballMachine.releaseBall();        if (gumballMachine.getCount() > 0) {
            gumballMachine.setState(gumballMachine.getNoQuarterState());        } else {
            System.out.println("Oops, out of gumballs!");
            gumballMachine.setState(gumballMachine.getSoldOutState());        }
    }
}
```

**Remember:** SoldState.dispense() releases a ball, then goes to NoQuarterState if count > 0, else SoldOutState; SoldOutState only refuses.

#### The machine only delegates

*Label: One class per state · Chapter 11, slide 12 of 36 · teaching slide · id `ch11:context-code`*

Finally the machine itself. Lines 7 to 10 create one object per state, once, and give each of them `this` so they can find the machine. The actions on lines 15 to 17 are one-liners that only delegate. `turnCrank()` also calls `dispense()` afterwards, because dispensing is an internal step the customer never asks for. Lines 20 to 26 are the small API the states use to change state and release a gumball.

**On the board:**

```
public class GumballMachine {
    State soldOutState, noQuarterState, hasQuarterState, soldState;
    State state;
    int count = 0;

    public GumballMachine(int numberGumballs) {
        soldOutState    = new SoldOutState(this);
        noQuarterState  = new NoQuarterState(this);
        hasQuarterState = new HasQuarterState(this);
        soldState       = new SoldState(this);
        count = numberGumballs;
        state = (count > 0) ? noQuarterState : soldOutState;
    }
    // actions: delegate to the current state
    public void insertQuarter() { state.insertQuarter(); }    public void ejectQuarter()  { state.ejectQuarter(); }    public void turnCrank()     { state.turnCrank(); state.dispense(); }
    // used by the states
    void setState(State state) { this.state = state; }
    void releaseBall() {
        System.out.println("A gumball comes rolling out the slot...");
        if (count > 0) count--;
    }
    int getCount() { return count; }
    State getNoQuarterState() { return noQuarterState; }
    // ... getHasQuarterState(), getSoldState(), getSoldOutState()
}
```

**Remember:** GumballMachine creates one object per state with this, delegates every action to state, and offers setState(), releaseBall(), getCount() and the getters for the states.

#### Practice from the book

*Label: Practice · One class per state · Chapter 11, slide 13 of 36 · practice launcher · id `ch11:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW11-P21abc, SW11-P24.

### 11.3 A full run

#### Drive the machine yourself

*Label: A full run · Chapter 11, slide 14 of 36 · teaching slide · id `ch11:run-machine`*

The classes are written; now put them to work. Call actions in any order. Each call goes to whichever state object is current, which prints its message and may swap the machine to another state. Try turning the crank before inserting a quarter, or keep buying until the machine runs dry.

**Interactive model (described, since it runs only in the app):** Live machine: a select (insertQuarter, ejectQuarter, turnCrank, or start over with new GumballMachine(2)) and a Call it button; the state diagram highlights the current state and a log shows which state class handled the call, its exact slide message, the dispense() step after turnCrank, and the new state and count.

**Remember:** The same call gives a different result in each state, because a different state object handles it.

#### Trace a purchase, message by message

*Label: A full run · Chapter 11, slide 15 of 36 · teaching slide · id `ch11:trace`*

Insert a quarter, then turn the crank, and watch who does what. Step through the three groups of messages.

**Step through** (3 steps):
1. Shows: `1-3 insertQuarter()`client to machine, machine to **NoQuarterState**, which calls `setState(hasQuarterState)`. The state object, not the machine, decides the next state.
2. Shows: `4-6 turnCrank()`machine forwards to **HasQuarterState**, which calls `setState(soldState)`. Same method name on the machine; a different object answers it.
3. Shows: `7-9 dispense()`machine calls `dispense()` on **SoldState**, which calls `releaseBall()` and `setState(noQuarterState)`. The client never talked to a state object; it only called GumballMachine.

**Interactive model (described, since it runs only in the app):** Slide 16 sequence diagram (client, GumballMachine, NoQuarterState, HasQuarterState, SoldState; messages 1 to 9, transitions 3, 6, 9 in red) with a three-step player that highlights insertQuarter (1-3), turnCrank (4-6) and dispense (7-9).

**Remember:** The client talks only to GumballMachine; the state objects make every transition (messages 3, 6 and 9).

#### Quick check: Trace

*Label: Check · Trace · Chapter 11, slide 16 of 36 · quick check · id `ch11:check-trace`*

**Question:** The machine is in HasQuarterState. The client calls `machine.turnCrank()`. Which object prints "You turned..." and changes the state?

- **A.** HasQuarterState  (correct)
- **B.** GumballMachine
- **C.** The client
- **D.** SoldState

**Answer:** A. HasQuarterState

**Why:** The machine forwards turnCrank() to its current state, HasQuarterState, which prints and calls setState(getSoldState()).

**Why not the others:**
- B: The machine only delegates: state.turnCrank().
- C: Clients never handle state objects.
- D: SoldState becomes current only after the transition; it then handles dispense().

**Hint:** Which state is current when the call arrives?

*Source: Generated: Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 14 and 16*

#### Practice from the book

*Label: Practice · A full run · Chapter 11, slide 17 of 36 · practice launcher · id `ch11:practice-s3`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW11-N5, SW11-PF7a, SW11-PF7b.

### 11.4 Easy vs hard changes

#### Adding a new state: WinnerState

*Label: Easy vs hard changes · Chapter 11, slide 18 of 36 · teaching slide · id `ch11:winner`*

Now the redesign pays off: the one-in-ten promotion that was painful before takes three edits. A new class, WinnerState. One changed method, `HasQuarterState.turnCrank()`, because that is the only state that leads to Winner. And a `winnerState` field with a getter in GumballMachine.

That is not zero change, but it stays local, and the other states are untouched.

**Interactive model (described, since it runs only in the app):** One select over slide 17: WinnerState class (dispense releases two balls then goes to NoQuarter or SoldOut), the changed HasQuarterState.turnCrank() (random.nextInt(10) == 0 and count > 1 goes to WinnerState, else SoldState), and GumballMachine (winnerState field and getWinnerState()).

**Remember:** WinnerState = one new class, one changed method (HasQuarterState.turnCrank()) and one new field plus getter in GumballMachine.

#### New state easy, new action hard

*Label: Easy vs hard changes · Chapter 11, slide 19 of 36 · teaching slide · id `ch11:easy-hard`*

The redesign made one kind of change cheap and another expensive, and you should be able to name both. Switch between the two change requests below and count the thick boxes, the classes that must be edited.

**Interactive model (described, since it runs only in the app):** One select between two change requests: Add WinnerState (new class WinnerState; edited HasQuarterState.turnCrank() and GumballMachine with winnerState and getWinnerState(); others untouched: easy) and Add refill() (State interface, GumballMachine and all four states edited: difficult).

**Worked example.**

**Easy:** adding a new state. It is one new class, and only the states that lead to it change (changing a transition is easy too: one line in one state). **Difficult:** adding a new action. The State interface gains a method, so every concrete state must implement it. Think of states as rows and actions as columns: new rows are cheap, new columns touch every row.

A change that is a new action **and** a new state at once (for example an archive action) touches everything: the State interface, every state class, the Context (its method, field and getter) and the new state class all change.

**Remember:** Easy: add a new state. Difficult: add a new action (method), since every state class must implement it.

#### Quick check: Maintenance

*Label: Check · Maintenance · Chapter 11, slide 20 of 36 · quick check · id `ch11:check-maint`*

**Question:** The following maintenance scenario **cannot** be achieved easily in the State design pattern:

- **A.** Add new state
- **B.** Add new function (behavior)  (correct)
- **C.** Transiting (changing) from one state to another
- **D.** None of the above

**Answer:** B. Add new function (behavior)

**Why:** A new function joins the State interface, so every concrete state class must be edited.

**Why not the others:**
- A: A new state is one new class plus edits in the states that lead to it.
- C: A transition is one setState(...) line in one state.
- D: B is the hard one.

**Hint:** What happens to the interface?

*Source: Past exam: P23 (c)*

#### Practice from the book

*Label: Practice · Easy vs hard changes · Chapter 11, slide 21 of 36 · practice launcher · id `ch11:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW11-P22.

### 11.5 The pattern

#### The intent, word for word

*Label: The pattern · Chapter 11, slide 22 of 36 · teaching slide · id `ch11:intent`*

**State intent.** **Allow an object to alter its behavior when its internal state changes. The object will appear to change its class.** Also known as: **Objects for States**.

The odd phrase is "appear to change its class". The call `machine.turnCrank()` is identical every time, yet it behaves three different ways. Pick a state and see.

**Interactive model (described, since it runs only in the app):** One select over slide 18: machine.turnCrank() prints "You turned, but there's no quarter" in NoQuarterState, "You turned..." then a gumball in HasQuarterState, "You turned, but there are no gumballs" in SoldOutState.

**Worked example.**

To the client it looks as if the machine became a different class. In fact it simply delegated to a different state object.

**Remember:** Intent: allow an object to alter its behavior when its internal state changes; the object will appear to change its class.

#### Who does what

*Label: The pattern · Chapter 11, slide 23 of 36 · teaching slide · id `ch11:roles`*

The pattern gives each part a general name; the Gumball machine fills every role.

| Role | Gumball | Duty |
|---|---|---|
| **Context** | GumballMachine | The interface clients use; holds the current ConcreteState. |
| **State** | State (interface) | Behaviour that differs per state. |
| **ConcreteState** | NoQuarterState, HasQuarterState, SoldState, SoldOutState | Behaviour of one state. |
| request() / handle() | turnCrank() / state.turnCrank() | The context forwards. |

The Context forwards state-specific requests to its current ConcreteState. A state often needs the Context back, so it either receives it on each call, `handle(context)` as in the classic book, or stores a reference, as our states do. Clients talk only to the Context. Either side may decide the next state; here the states do, by calling `setState()`.

**Remember:** Context = GumballMachine, State = interface, ConcreteState = the four state classes; the states hold the machine and choose the next state.

#### The GoF version: pass the context

*Label: The pattern · Chapter 11, slide 24 of 36 · teaching slide · id `ch11:sample-code`*

The classic version of the pattern does not store the context inside each state. Instead the context passes itself on every call: `handle(Context context)`. Each state sets the next one, so four requests toggle between A and B.

**Interactive model (described, since it runs only in the app):** One select over the code sample (slides 25 to 27): abstract State with handle(Context), ConcreteStateA sets ConcreteStateB and vice versa, Context.request() calls state.handle(this); Main makes 4 requests; output State: ConcreteStateA, B, A, B, A.

**Remember:** GoF passes the context into Handle(context); the Gumball states store a gumballMachine reference instead. Both let a state change the context's state.

#### Quick check: Roles

*Label: Check · Roles · Chapter 11, slide 25 of 36 · quick check · id `ch11:structure-check`*

**Question:** [State Pattern] The concrete state has a reference to the context to:

- **A.** Allow the context to call methods in the state
- **B.** Allow the state to call methods in the context  (correct)
- **C.** Avoid the repetitive if statements
- **D.** None of the above

**Answer:** B. Allow the state to call methods in the context

**Why:** So the state can call gumballMachine.setState(...) and read shared data such as getCount().

**Why not the others:**
- A: The context reaches the state through its own state field.
- C: Polymorphism removes the ifs; the back reference is for calling the context.
- D: B is right.

**Hint:** Who calls setState()?

*Source: Final exam P23 (b)*

#### When to use it, and its price

*Label: The pattern · Chapter 11, slide 26 of 36 · teaching slide · id `ch11:apply-consequences`*

When should you reach for State? When an object's behaviour depends on its state and must change at run-time, or when several operations carry big, same-shaped conditionals on that state. The smell is `if (state == ...)` or `switch (state)` repeated across many methods. It is not free:

| Benefits | Liabilities |
|---|---|
| Localizes state-specific behaviour | More classes (one per state + interface) |
| Makes transitions explicit (setState) | States know their successors (coupling) |
| Easier to add states (closer to OCP) | Weaker encapsulation: Context exposes setState() and getters |
| Removes big conditionals | Every state implements every action, e.g. dispense() in NoQuarterState |
| State objects can be shared (if no per-context data) | Can be overkill for few states that rarely change |

**Remember:** Use State for repeated state conditionals; it localizes behaviour and makes transitions explicit, at the price of more classes, coupled states and weaker encapsulation.

#### Practice from the book

*Label: Practice · The pattern · Chapter 11, slide 27 of 36 · practice launcher · id `ch11:practice-s5`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW11-P23b, SW11-N1, SW11-N2, SW11-N7.

### 11.6 State vs Strategy

#### Same diagram, different intent

*Label: State vs Strategy · Chapter 11, slide 28 of 36 · teaching slide · id `ch11:vs-strategy`*

State and Strategy draw the same class diagram, so the difference is not structure but intent: who switches, and why.

|   | State | Strategy |
|---|---|---|
| Intent | Change behaviour when internal state changes | Choose one of several interchangeable algorithms |
| Who switches? | The states / context, **automatically**, as actions happen | The **client**, usually once, at configuration time |
| Know each other? | **Yes**, a state names its successor | **No**, strategies are independent |
| Example | Gumball states | Sorting algorithms, payment methods |

**Interactive model (described, since it runs only in the app):** Static slide 23 figure: Context/request() holding State/handle() beside Context/request() holding Strategy/execute(): the same class diagram.

**Remember:** State and Strategy share a class diagram; State switches itself and states know their successors, Strategy is chosen by the client and strategies are independent.

#### Quick check: State or Strategy

*Label: Check · State or Strategy · Chapter 11, slide 29 of 36 · quick check · id `ch11:check-vs`*

**Question:** Which statement is true?

- **A.** In State, the concrete classes switch the context to each other; in Strategy, the client picks the algorithm.  (correct)
- **B.** In State, the client decides which ConcreteState the Context uses.
- **C.** In Strategy, each concrete strategy holds the context so it can call setState().
- **D.** State and Strategy have different class diagrams.

**Answer:** A. In State, the concrete classes switch the context to each other; in Strategy, the client picks the algorithm.

**Why:** states switch automatically and know their successors; strategies are chosen by the client and independent.

**Why not the others:**
- B: False. The states or the context make transitions.
- C: That describes State; a strategy needs no back reference (past quiz S1 (a)).
- D: same class diagram, different intent.

**Hint:** Who switches, and do they know each other?

*Source: Generated: Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 23 and 24*

#### Explain State, then check the chain

*Label: Where it is used · Chapter 11, slide 30 of 36 · teaching slide · id `ch11:story-recap`*

**Before reading on, explain State in your own words:** what problem, what fix, how a client uses it.

**On the board:**

1. One int plus if/else in every method -> one class per state, behind a State interface.
2. A new state means editing every method -> add one class; the machine only calls `state.turnCrank()`.
3. Who moves to the next state -> each state sets the machine's state itself, so the transitions live with the states.

Next, Strategy: it looks the same in code but answers a different question. State changes by itself as the object moves on; Strategy is chosen from outside to swap an algorithm.

**Remember:** Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.

#### Summary on one screen

*Label: State vs Strategy · Chapter 11, slide 31 of 36 · teaching slide · id `ch11:summary`*

| Intent | Allow an object to alter its behavior when its internal state changes. The object will appear to change its class. |
|---|---|
| Roles | Context (GumballMachine), State (interface), ConcreteState (NoQuarter, HasQuarter, Sold, SoldOut) |
| Context | `turnCrank() { state.turnCrank(); }`: delegate, no if/else |
| Transition | `gumballMachine.setState(gumballMachine.getSoldState());` inside the state |
| State fields | `GumballMachine gumballMachine;` set in the constructor |
| Easy | add a new state (WinnerState: 1 class, 1 changed method, 1 getter) |
| Hard | add a new action: every state class changes |
| vs Strategy | same diagram; State switches itself, Strategy is chosen by the client |

**Remember:** Delegate to the current state; states hold the machine and call setState(get...State()); new state easy, new action hard.

#### Practice from the book

*Label: Practice · State vs Strategy · Chapter 11, slide 32 of 36 · practice launcher · id `ch11:practice-s6`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW11-N6.

### 11.7 Review

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 11, slide 33 of 36 · quick check · id `ch11:check-mixed-b`*

**Question:** Adding WinnerState required changing which existing classes?

- **A.** HasQuarterState and GumballMachine  (correct)
- **B.** Every state class and the State interface
- **C.** Only the State interface
- **D.** NoQuarterState and SoldOutState

**Answer:** A. HasQuarterState and GumballMachine

**Why:** HasQuarterState (it leads to Winner) and GumballMachine (new field and getter).

**Why not the others:**
- B: That is what a new action needs, not a new state.
- C: The interface does not change: WinnerState implements the same four actions.
- D: These states never lead to Winner.

**Hint:** Which state moves into Winner?

*Source: Generated: Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 17 and 24*

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 11, slide 34 of 36 · teaching slide · id `ch11:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| The if/else version and what is wrong | Why the if/else design breaks |
| Class diagram (machine, State, four states) | The machine delegates to a State |
| NoQuarterState code | NoQuarterState: one valid action |
| HasQuarterState code (exam) | HasQuarterState: the exam class |
| SoldState, SoldOutState | SoldState dispenses, SoldOutState refuses |
| GumballMachine (Context) code | The machine only delegates |
| Message trace | Trace a purchase, message by message |
| Adding WinnerState | Adding a new state: WinnerState |
| Easy vs difficult maintenance | New state easy, new action hard |
| Intent (exact words) | The intent, word for word |
| Roles, participants, collaborations | Who does what |
| Applicability, consequences | When to use it, and its price |
| State vs Strategy | Same diagram, different intent |
| Quick revision | Summary on one screen |

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 11, slide 35 of 36 · quick check · id `ch11:check-past-p23b`*

**Question:** [State Pattern] The concrete state has a reference to the context to:

- **A.** Allow the context to call methods in the state
- **B.** Allow the state to call methods in the context  (correct)
- **C.** Avoid the repetitive if statements
- **D.** None of the above

**Answer:** B. Allow the state to call methods in the context

**Why:** So the state can call gumballMachine.setState(...) and read shared data.

**Why not the others:**
- A: The context reaches the state through its own state field.
- C: That is the effect of the pattern, not the purpose of the reference.
- D: B is correct.

**Hint:** Who needs to call setState?

*Source: Past exam: P23 (b), Final Term 232*

#### Finish

*Chapter 11, slide 36 of 36 · finish slide · id `ch11:finish`*

## Chapter 12: Strategy Pattern

**Scope:** Strategy pattern (Lecture 12): Swing borders, the switch first attempt and the DashedBorder change request, subclassing and class explosion, what went wrong and the three principles, the Border interface and LineBorder, JComponent as context, the client choosing and swapping borders, passing data to the strategy, the DashedBorder payoff and Open-Closed, intent, structure, participants, collaborations, applicability, consequences, layout managers and Comparator, the code sample, the Weapon activity, the payment processor exam, Strategy with Factory and Facade, and State versus Strategy.

*Reading: Lecture 12 slides (Strategy Design Pattern); GoF Design Patterns p. 315; Head First Design Patterns, Chapter 1 · 40 slides in the deck (8 quick checks), 21 book questions, sections: 0. Overview, 1. The problem, 2. Border as object, 3. Adding a border, 4. The pattern, 5. Strategy in use, 6. State vs Strategy, 7. Review*

**Key points of the chapter:**
- Intent: **define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.** Also known as Policy.
- Roles: **Context** (JComponent), **Strategy** (Border interface), **ConcreteStrategy** (LineBorder, EtchedBorder, TitledBorder, DashedBorder).
- The context HAS-A strategy and delegates: `paintBorder(g) { border.paintBorder(this, g, ...); }`. No switch.
- The **client** chooses the strategy, `ok.setBorder(new LineBorder(Color.BLUE, 2))`, and can swap it at run-time.
- A new algorithm = one new class (DashedBorder); no existing class changes (Open-Closed). Strategies do not know each other and need no back reference to the context.
- Price: clients must know the strategies, communication overhead, more objects, more classes.
- State vs Strategy: same diagram, different intent. The client picks a strategy; states switch themselves and know their successors.

### 12.0 Overview

#### Strategy: make the algorithm a plug-in object

*Label: SWE 316 · Chapter 12 · Chapter 12, slide 1 of 40 · title slide · id `ch12:start`*

Swing lets any component wear a border: a plain line, an etched groove, a title. How should the component draw them? Put a switch in `paintBorder()` and every new border means editing the component itself. Write a subclass for each combination (LineBorderButton, EtchedBorderPanel, ...) and the number of classes explodes. What we need is a way to swap one piece of behaviour without editing the object that uses it.

Strategy's answer is to make the border an object. The component HAS-A `Border` (the **Strategy**); LineBorder, EtchedBorder and TitledBorder each implement it, and the component only delegates the painting. The client just calls `ok.setBorder(new LineBorder(Color.BLUE, 2))` and can swap the border later.

**After this chapter you can** state the intent, write the Context that delegates, add a DashedBorder without touching existing code, solve the weapon and payment problems, and tell Strategy from State.

#### A button that can wear any border

*Label: The whole pattern as one story · Chapter 12, slide 2 of 40 · teaching slide · id `ch12:journey`*

You write a program and create a button `ok`, then give it a border: `ok.setBorder(new LineBorder(Color.BLUE, 2))`. You, the program, are the **client**.

The button is the **Context**, the object that uses an algorithm. It stores one field, `border`. When it needs painting it does not know how to draw a border; it just says "border, draw yourself on me". `Border` is the **Strategy**, one interface for the whole family, and LineBorder, EtchedBorder and TitledBorder are **ConcreteStrategies**, one class per way of drawing.

Change your mind later? Call `setBorder(...)` again. Same button, new behaviour.

**Interactive model (described, since it runs only in the app):** Static story figure (slides 7 and 10): Client calls setBorder(...) on ok : JButton (Context), which holds border : Border (Strategy) and delegates painting; LineBorder, EtchedBorder and TitledBorder implement Border.

**Remember:** The client picks a border object, the button holds it and delegates painting to it, and the client may swap it at any time.

### 12.1 The problem

#### First attempt: a switch in paintBorder()

*Label: The problem · Chapter 12, slide 3 of 40 · teaching slide · id `ch12:switch-first`*

Start with the design most of us try first. JComponent stores an `int borderType` and checks it in a `switch` every time it paints, so it holds the drawing code for every border there is.

Now ask for a `DashedBorder`, and for borders that can change while the program runs. The highlighted lines show what that costs.

**On the board:**

```
public class JComponent {
    static final int LINE_BORDER = 0, ETCHED_BORDER = 1,
                     TITLED_BORDER = 2, DASHED_BORDER = 3;    private int borderType;

    protected void paintBorder(Graphics g) {
        switch (borderType) {
            case LINE_BORDER:   paintLineBorder(g);   break;
            case ETCHED_BORDER: paintEtchedBorder(g); break;
            case TITLED_BORDER: paintTitledBorder(g); break;
            case DASHED_BORDER: paintDashedBorder(g); break;        }
    }
    public Insets getInsets() {
        switch (borderType) { /* ...one case per border... */ }    }
    private void paintDashedBorder(Graphics g) { /* ... */ }    // ... paintLineBorder(), paintEtchedBorder(), ...
}
```

**Worked example.**

Line 3: a new constant, which is not too bad. Lines 11 and 15: a new case in **every** switch (painting, insets, opacity). Line 17: the drawing code goes inside JComponent, a Swing library class that application developers cannot edit. So only the Swing team could ever add a border.

**Remember:** With a switch on a type code, every new border edits JComponent in many places, and only the Swing team could ever add one.

#### Second attempt: a subclass per border

*Label: The problem · Chapter 12, slide 4 of 40 · teaching slide · id `ch12:subclass-second`*

Fine, skip the switch: put each border in a subclass of each component, LineBorderButton, EtchedBorderPanel, and so on. The switch is gone, but three new troubles arrive:

- **Class explosion**: 3 components × 3 borders = 9 subclasses.
- **Fixed at compile time**: a LineBorderButton can never become etched while the program runs.
- **Duplicated code**: the same line-drawing code in LineBorderButton, LineBorderPanel, ...

Pick a change request and count the new classes.

**Interactive model (described, since it runs only in the app):** One select over slide 5: 3 components (Button, Panel, Label) x 3 borders (Line, Etched, Titled) = 9 subclasses; adding DashedBorder gives 12 (3 new); making the LineBorderButton ok etched at run-time is impossible.

**Remember:** A subclass per component and border gives M × N classes, fixes the border at compile time and duplicates drawing code.

#### What went wrong, and three principles

*Label: The problem · Chapter 12, slide 5 of 40 · teaching slide · id `ch12:what-went-wrong`*

Both attempts hurt in the same ways:

1. **Not closed for modification**: every new border edits JComponent. That breaks the Open-Closed Principle (open for extension, closed for modification).
2. **Low cohesion**: JComponent mixes layout, events and painting with every border's drawing code.
3. **Behaviour tied to the class**: with subclassing, the border is chosen at compile time.
4. **Duplicated code**: the same switch or drawing code, repeated.

Three design principles point the way out. The table applies each one to borders.

**On the board:**

| Design principle | Applied to borders |
|---|---|

**Encapsulate what varies** | What varies? How a border is drawn. |

**Favor composition over inheritance** | A component HAS-A border, instead of IS-A bordered component. |

**Program to an interface** | The component knows only Border, never LineBorder. |

Pull the part that varies (drawing a border) out of JComponent and give it its own family of classes.

**Remember:** Encapsulate what varies, favor composition over inheritance, program to an interface: pull border drawing out into its own family of classes.

#### Quick check: The problem

*Label: Check · The problem · Chapter 12, slide 6 of 40 · quick check · id `ch12:check-problem`*

**Question:** Why is a subclass per component and border (LineBorderButton, EtchedBorderPanel, ...) a poor design? Give the reasons in a sentence or two.

**Why:** M components × N borders, no change at run-time, the same drawing code copied. Strategy fixes all three with composition: a component HAS-A Border.

**Hint:** Count the classes and ask: can it change while running?

*Source: Generated: Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 5 and 22*

#### Practice from the book

*Label: Practice · The problem · Chapter 12, slide 7 of 40 · practice launcher · id `ch12:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW12-N7.

### 12.2 Border as object

#### The new design: a border is an object

*Label: Border as object · Chapter 12, slide 8 of 40 · teaching slide · id `ch12:class-diagram`*

The redesign starts with a `Border` interface that declares what every border can do. Each border becomes one class that implements it. JComponent keeps a single field `border` and forwards painting to it: `paintBorder(g) { border.paintBorder(this, g, ...); }`

Switch the names in the diagram to see the same shape in the textbook structure and in the Weapon activity later.

**Interactive model (described, since it runs only in the app):** Class diagram (slide 7): JComponent (- border : Border; + setBorder(b), + paintBorder(g)) has a Border interface (paintBorder(c, g, ...), getBorderInsets(c), isBorderOpaque()) implemented by LineBorder, EtchedBorder, TitledBorder, MyNewBorder; a select switches to GoF names (Context, Strategy, ConcreteStrategyA to C, slide 14) and to the Weapon activity (Character, Weapon, Knife, Pistol, MachineGun, NoWeapon, slide 20).

**Worked example.**

Swing also offers `AbstractBorder`, a base class with default implementations; the concrete borders extend it. A new border (MyNewBorder) is just another class.

**Remember:** JComponent has a Border (association "border"); LineBorder, EtchedBorder, TitledBorder and MyNewBorder implement Border.

#### The strategy: Border and LineBorder

*Label: Border as object · Chapter 12, slide 9 of 40 · teaching slide · id `ch12:border-code`*

**Border** is the strategy interface (the real `javax.swing.border.Border`). In its lines 2 and 3 the component passes **itself** (`c`) and the area to paint, which is everything the algorithm needs.

**LineBorder** is a concrete strategy. In its lines 2 and 3 it keeps its own data (colour, thickness); the component never sees it. Lines 11 to 13 are the algorithm: only LineBorder knows how to draw a line border.

**Interactive model (described, since it runs only in the app):** One select over slide 8: Border interface (paintBorder(Component c, Graphics g, int x, int y, int width, int height), getBorderInsets(c), isBorderOpaque()) and LineBorder (private color, thickness; draws thickness rectangles; insets t,t,t,t; opaque true).

**Remember:** Border declares paintBorder(c, g, x, y, width, height); LineBorder keeps its own color and thickness and holds the drawing algorithm.

#### The context only delegates

*Label: Border as object · Chapter 12, slide 10 of 40 · teaching slide · id `ch12:context-code`*

Now the context. Line 2 holds one reference to the current Border: HAS-A instead of IS-A. Line 5, `setBorder()`, swaps the strategy, even while the program runs. Line 13, `paintBorder()`, only delegates, passing `this` so the border can read what it needs from the component. And line 20 is the point: JComponent has no border code left.

**On the board:**

```
public abstract class JComponent extends Container {
    private Border border;          // the current strategy
    public void setBorder(Border border) {
        this.border = border;        revalidate();
        repaint();
    }
    public Border getBorder() { return border; }

    protected void paintBorder(Graphics g) {
        if (border != null) {
            border.paintBorder(this, g, 0, 0, getWidth(), getHeight());        }
    }
    public Insets getInsets() {
        return (border != null) ? border.getBorderInsets(this)
                                : new Insets(0, 0, 0, 0);
    }
    // ... no switch, no border constants, no paintLineBorder()}
```

**Worked example.**

Simplified from `javax.swing.JComponent`: essentially what the real class does. The switch from the first attempt is gone.

**Remember:** JComponent stores private Border border, swaps it in setBorder(), and paintBorder() calls border.paintBorder(this, g, 0, 0, getWidth(), getHeight()).

#### The client chooses the border

*Label: Border as object · Chapter 12, slide 11 of 40 · teaching slide · id `ch12:client-chooses`*

Who decides which border a component wears? Not the component. The client creates a concrete strategy and hands it over:

```
JButton ok = new JButton("OK");
ok.setBorder(new LineBorder(Color.BLUE, 2));JPanel options = new JPanel();
options.setBorder(new TitledBorder("Options"));JLabel status = new JLabel("Ready");
status.setBorder(new EtchedBorder());
```

Now be the client: call `setBorder` on `ok` while it runs.

**Interactive model (described, since it runs only in the app):** Live model of slide 10: OK button (LineBorder Color.BLUE, 2), Options panel (TitledBorder), Ready label (EtchedBorder). A select of setBorder calls for ok (LineBorder RED 3, EtchedBorder, TitledBorder("OK"), DashedBorder, or back to the blue LineBorder) and a Run it button redraw ok and log that paintBorder(g) now delegates to that class.

**Worked example.**

A mouse listener does `ok.setBorder(new LineBorder(Color.RED, 3))` on hover: the same button switches algorithm at run-time.

**Remember:** The client creates the concrete border and passes it to setBorder(); JComponent never needs to know which concrete class it got.

#### Watch the calls flow

*Label: Border as object · Chapter 12, slide 12 of 40 · teaching slide · id `ch12:calls-flow`*

Follow one border through the system. The context forwards client requests to its strategy, and the strategy needs data to work with. There are two ways to supply it: pass **parameters** (`x, y, width, height`), or pass the **context itself** (`this`) so the strategy can call back. Swing does both. Step through.

**Step through** (3 steps):
1. Shows: **1** client to ok: `setBorder(line)`. The client chooses; ok stores the object. After this the client talks to the context only.
2. Shows: **2-3** `repaint()` makes ok paint; ok calls `line.paintBorder(this, g, 0, 0, w, h)`. Data goes in as parameters plus this; LineBorder stores no reference to ok.
3. Shows: **4-6** client calls `setBorder(dashed)`; the next paint goes to DashedBorder. Only the client switched. No border ever called setBorder().

**Interactive model (described, since it runs only in the app):** Sequence diagram (slides 9, 10, 15) with a three-step player: 1 client setBorder(line) on ok; 2 repaint(), 3 ok calls line.paintBorder(this, g, 0, 0, w, h); 4 setBorder(dashed), 5 repaint(), 6 dashed.paintBorder(this, g, ...). Only the client switches.

**Remember:** Context forwards paintBorder to the strategy, passing data as parameters and this; only the client calls setBorder().

#### Quick check: The context

*Label: Check · The context · Chapter 12, slide 13 of 40 · quick check · id `ch12:check-delegate`*

**Question:** ```
protected void paintBorder(Graphics g) {
    if (border != null) {
        ____
    }
}
``` Write the line that fills the blank in JComponent.

**Why:** Delegate to the current strategy and pass this plus the area. JComponent has no drawing code and no switch on a border type left.

**Hint:** The context delegates.

*Source: Generated: Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 9*

#### Practice from the book

*Label: Practice · Border as object · Chapter 12, slide 14 of 40 · practice launcher · id `ch12:practice-s2`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW12-N3, SW12-N4, SW12-N5, SW12-PF1f.

### 12.3 Adding a border

#### Payoff: one new class

*Label: Adding a border · Chapter 12, slide 15 of 40 · teaching slide · id `ch12:payoff`*

Remember the DashedBorder request that cost so much? Now it is one new class, used with `ok.setBorder(new DashedBorder());`. JComponent and every existing border: **unchanged**.

An application developer can write it outside Swing. Compare adding WinnerState in the State chapter, where one existing state had to change. Strategies do not know about each other, so none changes here.

**On the board:**

```
public class DashedBorder implements Border {    private final Stroke dashes = new BasicStroke(1f, BasicStroke.CAP_BUTT,
            BasicStroke.JOIN_MITER, 10f, new float[] {6f, 4f}, 0f);

    public void paintBorder(Component c, Graphics g,
            int x, int y, int width, int height) {
        Graphics2D g2 = (Graphics2D) g;
        g2.setStroke(dashes);
        g2.drawRect(x, y, width - 1, height - 1);
    }
    public Insets getBorderInsets(Component c) { return new Insets(1, 1, 1, 1); }
    public boolean isBorderOpaque() { return false; }
}
```

**Remember:** Adding DashedBorder = one new class plus the client line that uses it; no existing class changes: open for extension, closed for modification.

#### Before vs after: who changes?

*Label: Adding a border · Chapter 12, slide 16 of 40 · teaching slide · id `ch12:before-after`*

Put the designs side by side and ask one question: what must change when a new border type arrives?

|   | Before (switch) | After (Strategy) |
|---|---|---|
| Where is the border chosen? | A type code checked in a switch | The Border object the client passed in |
| Where is the drawing code? | Inside JComponent | One class per border |
| Change at run-time | Possible, but JComponent must know every type | `setBorder(new ...)` |
| Adding a border type | Edit JComponent | Add one class; JComponent untouched |

**Interactive model (described, since it runs only in the app):** One select over three designs for adding DashedBorder: Strategy (only DashedBorder new, nothing edited), switch (JComponent gets a constant, new cases in paintBorder() and getInsets(), and paintDashedBorder()), subclasses (DashedBorderButton, DashedBorderPanel, DashedBorderLabel new, still fixed at compile time).

**Remember:** Switch: edit JComponent in many places. Subclasses: one new class per component. Strategy: one new class, nothing else changes.

#### Quick check: Adding a border

*Label: Check · Adding a border · Chapter 12, slide 17 of 40 · quick check · id `ch12:check-change`*

**Question:** Adding DashedBorder in the Strategy design required changing which existing classes?

- **A.** None; one new class plus the client code that uses it  (correct)
- **B.** JComponent and the Border interface
- **C.** Every concrete border
- **D.** JComponent only

**Answer:** A. None; one new class plus the client code that uses it

**Why:** changes to JComponent or any existing border: none.

**Why not the others:**
- B: DashedBorder implements the same interface; nothing in it changes.
- C: Strategies don't know about each other.
- D: JComponent only knows Border, never a concrete class.

**Hint:** Do strategies know each other?

*Source: Generated: Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 12 and 22*

#### Practice from the book

*Label: Practice · Adding a border · Chapter 12, slide 18 of 40 · practice launcher · id `ch12:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW12-N6, SW12-PF8a, SW12-PF8b.

### 12.4 The pattern

#### The intent, word for word

*Label: The pattern · Chapter 12, slide 19 of 40 · teaching slide · id `ch12:intent`*

**Strategy intent.** **Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.** Also known as: **Policy**.

Strategy is the alternative to subclassing: composition (HAS-A) instead of inheritance (IS-A). The table ties each phrase of the definition to the border example.

**On the board:**

| Phrase | In the border example |
|---|---|
| a family of algorithms | LineBorder, EtchedBorder, TitledBorder, DashedBorder ... |
| encapsulate each one | one class per border, all behind the Border interface |
| make them interchangeable | `setBorder(...)` accepts any of them, even at run-time |
| vary independently from clients | JComponent does not change when a border is added |

**Remember:** Intent: define a family of algorithms, encapsulate each one, and make them interchangeable; the algorithm varies independently from clients that use it.

#### Quick check: Intent

*Label: Check · Intent · Chapter 12, slide 20 of 40 · quick check · id `ch12:check-intent`*

**Question:** When a class has a method that can be invoked in several ways, we can use the following pattern:

- **A.** Decorator
- **B.** Strategy  (correct)
- **C.** Law of Demeter
- **D.** None of the above

**Answer:** B. Strategy

**Why:** Each way of doing the job becomes its own class behind one interface, and the context uses one.

**Why not the others:**
- A: Decorator adds behaviour on top of an object; it doesn't choose between algorithms.
- C: Law of Demeter is a principle about whom to talk to, not a pattern.
- D: Strategy fits.

**Hint:** Several interchangeable ways to do one job.

*Source: Past exam: S1 (b)*

#### Structure and roles

*Label: The pattern · Chapter 12, slide 21 of 40 · teaching slide · id `ch12:structure`*

Every Strategy design has the same three roles. The borders fill them like this.

| Role | Border example | Duty |
|---|---|---|
| **Context** | JComponent (JButton, JPanel, JLabel) | Is configured with a ConcreteStrategy and keeps a reference to it. May let the strategy access its data. |
| **Strategy** | Border (interface) | Declares the interface common to all supported algorithms. |
| **ConcreteStrategy** | LineBorder, EtchedBorder, TitledBorder, DashedBorder | Implements the algorithm using the Strategy interface. |
| contextInterface() | paintBorder(g) | The context forwards client requests to its strategy. |
| algorithmInterface() | border.paintBorder(this, g, ...) |   |

**Interactive model (described, since it runs only in the app):** Static GoF structure (slide 14): Context (+contextInterface()) has strategy : Strategy (+algorithmInterface()); ConcreteStrategyA, B, C implement it.

**Worked example.**

Clients usually create a ConcreteStrategy and pass it to the context; after that they interact with the context only. GoF draws Strategy as an abstract class; in Java it is usually an interface.

**Remember:** Context (JComponent) holds a Strategy (Border); ConcreteStrategies (LineBorder, ...) implement algorithmInterface(); contextInterface() delegates.

#### When to use it

*Label: The pattern · Chapter 12, slide 22 of 40 · teaching slide · id `ch12:applicability`*

How do you recognise a job for Strategy? Look for these signs.

**On the board:**

| Use Strategy when | Borders |
|---|---|
| Many related classes differ only in their behaviour | LineBorderButton and EtchedBorderButton differ only in how the border is drawn. |
| You need different variants of an algorithm | Line, etched, titled, dashed: many ways to draw a border. |
| An algorithm uses data that clients shouldn't know about | TitledBorder's font and title position stay inside the strategy. |
| A class picks its behaviour with many conditionals | The switch (borderType) of the first attempt: move each branch into its own class. |

**Worked example.**

The exam smell: a method with a type parameter and a branch per type, such as `processOrder(String paymentType)`.

**Remember:** Use Strategy for classes that differ only in behaviour, variants of an algorithm, data clients should not see, or many conditionals that pick behaviour.

#### Benefits and liabilities

*Label: The pattern · Chapter 12, slide 23 of 40 · teaching slide · id `ch12:consequences`*

No pattern is free. The left column is what you gain, the right column is what you pay.

**On the board:**

| Benefits | Liabilities |
|---|---|
| **Families of related algorithms**: common code can go in a base class, e.g. AbstractBorder | **Clients must know the strategies**: to pick LineBorder or EtchedBorder, the client must know how they differ |
| **An alternative to subclassing**: no LineBorderButton / EtchedBorderPanel explosion | **Communication overhead**: the interface passes data some strategies ignore, e.g. EmptyBorder draws nothing |
| **Eliminates conditional statements**: no switch on a border type | **More objects**: one per use; stateless strategies can be shared (BorderFactory) |
| **A choice of implementations**: same behaviour, different trade-offs (speed vs. memory) | **More classes**: one per algorithm, plus the interface |
| **Behaviour can change at run-time**: setBorder(...) at any time |   |

**Remember:** Benefits: algorithm families, alternative to subclassing, no conditionals, choice of implementations, run-time change. Liabilities: clients must know strategies, communication overhead, more objects, more classes.

#### Quick check: Consequences

*Label: Check · Consequences · Chapter 12, slide 24 of 40 · quick check · id `ch12:check-liability`*

**Question:** Which of these is a **liability** of the Strategy pattern?

- **A.** Clients must know how the strategies differ to pick one  (correct)
- **B.** It eliminates conditional statements
- **C.** Behaviour can change at run-time
- **D.** It is an alternative to subclassing

**Answer:** A. Clients must know how the strategies differ to pick one

**Why:** to pick LineBorder or EtchedBorder, the client must know how they differ.

**Why not the others:**
- B: A benefit: no switch on a border type.
- C: A benefit: setBorder(...) at any time.
- D: A benefit: no class explosion.

**Hint:** Who has to choose?

*Source: Generated: Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 17*

#### Strategy in the JDK

*Label: The pattern · Chapter 12, slide 25 of 40 · teaching slide · id `ch12:jdk`*

You have probably used Strategy already. **Layout managers.** A `Container` HAS-A `LayoutManager` and delegates positioning its children to it. Predefined strategies: FlowLayout, BorderLayout, GridLayout, CardLayout, GridBagLayout; you can also write your own. Defaults: a JPanel uses FlowLayout; a JFrame's content pane uses BorderLayout.

**Sorting with a Comparator.** The list is the context; the comparator is the interchangeable comparison algorithm.

**On the board:**

```
// layout: Container = context, LayoutManager = strategy
JPanel panel = new JPanel();          // FlowLayout by default
panel.setLayout(new GridLayout(2, 3)); // swap the strategy
// sorting: list = context, Comparator = strategy
names.sort(Comparator.comparing(String::length));
```

**Remember:** Layout managers (Container HAS-A LayoutManager) and Comparator in sort() are Strategy in the JDK; JPanel defaults to FlowLayout, a JFrame content pane to BorderLayout.

#### The GoF sample code

*Label: The pattern · Chapter 12, slide 26 of 40 · teaching slide · id `ch12:sample-code`*

The classic textbook sample uses the standard names. `Strategy` is an abstract class with `algorithmInterface()`; the Context receives its strategy in the **constructor**, and `contextInterface()` delegates. Main makes three contexts, one per strategy.

**Interactive model (described, since it runs only in the app):** One select over the code sample: abstract Strategy.algorithmInterface(); ConcreteStrategyA/B/C print "Called ConcreteStrategyX.algorithmInterface()"; Context takes the strategy in its constructor and contextInterface() delegates; Main prints A, B, C lines.

**Remember:** GoF sample: abstract Strategy.algorithmInterface(); Context takes the strategy in its constructor and contextInterface() calls strategy.algorithmInterface().

#### Practice from the book

*Label: Practice · The pattern · Chapter 12, slide 27 of 40 · practice launcher · id `ch12:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW12-S1b.

### 12.5 Strategy in use

#### A game character chooses a weapon

*Label: Strategy in use · Chapter 12, slide 28 of 40 · teaching slide · id `ch12:weapon-activity`*

Try the pattern on a fresh problem, the way an exam would. In a game, the main character can attack with a knife, a pistol, a machine gun, or nothing at all. How do you apply Strategy?

**Solution.** Context = `Character`, Strategy = `Weapon`, ConcreteStrategies = Knife, Pistol, MachineGun, NoWeapon. `attack(target) { weapon.useOn(target); }` The strategy changes at run-time when the player picks up a weapon: `setWeapon(...)`.

**Interactive model (described, since it runs only in the app):** Static class diagram of the Weapon activity solution (slide 20): Character (- weapon : Weapon; + setWeapon(w), + attack(target)) has a Weapon interface (useOn(target)) implemented by Knife, Pistol, MachineGun, NoWeapon; attack(target) { weapon.useOn(target); }.

**Worked example.**

**NoWeapon** avoids `if (weapon == null)`: "none" is just another strategy.

**Remember:** Character HAS-A Weapon and delegates attack(target) to weapon.useOn(target); NoWeapon makes "none" one more strategy.

#### Exam: the payment processor

*Label: Strategy in use · Chapter 12, slide 29 of 40 · teaching slide · id `ch12:payment-exam`*

A classic question shows this design and asks which pattern makes it more maintainable. `OrderProcessor` (orderAmount, paymentInfo, paymentProcessor; `processOrder(paymentType : String) : boolean`) aggregates `PaymentProcessor` (`processMadaPayment(amount, paymentInfo)`, `processVisaPayment(amount, paymentInfo)`).

Spot the smell: a type string and one method per type. A new payment type means a new method plus another branch, which breaks Open-Closed, just like the border switch. The answer is **Strategy**. Switch to the redesign.

**Interactive model (described, since it runs only in the app):** One select over the past-final payment processor: before (processOrder(String paymentType) branching to processMadaPayment / processVisaPayment) and after (PaymentStrategy.pay(amount, info), MadaPayment, VisaPayment, OrderProcessor holds a PaymentStrategy). The redesign is written for this deck.

**Remember:** A type string plus one method per payment type is the Strategy smell: PaymentStrategy with pay(amount, info), one class per type, OrderProcessor holds one.

#### Strategy with other patterns

*Label: Strategy in use · Chapter 12, slide 30 of 40 · teaching slide · id `ch12:with-others`*

Exams like to pair Strategy with a second pattern, and each part answers a different need.

- **Strategy + Factory**: the factory creates strategy objects for dynamic algorithm selection (for example from a setting or the user's choice); the context uses whatever it gets. Swing's `BorderFactory` also shares stateless borders.
- **Facade + Strategy**: "let the user choose from different ways to encrypt" is Strategy; "encryption involves several classes, simplify access" is Facade, one simple entry point in front of them.

**Interactive model (described, since it runs only in the app):** One select: Strategy + Factory (PaymentFactory.create(type) returns the concrete strategy, written for this deck) and Facade + Strategy (EncryptionFacade hides helper classes and delegates to an EncryptionStrategy, written for this deck).

**Remember:** Factory creates the strategy objects (dynamic algorithm selection); Facade simplifies access to several classes while a Strategy picks the algorithm.

#### Quick check: Strategy with Factory

*Label: Check · Strategy with Factory · Chapter 12, slide 31 of 40 · quick check · id `ch12:check-factory`*

**Question:** How do the Strategy and Factory patterns work together?

- **A.** Strategy creates factory objects for object creation
- **B.** Factory ensures a single instance of strategy objects
- **C.** Factory creates strategy objects for dynamic algorithm selection  (correct)
- **D.** Strategy provides a way to access elements of a collection

**Answer:** C. Factory creates strategy objects for dynamic algorithm selection

**Why:** The factory decides which concrete strategy object to create; the context uses it.

**Why not the others:**
- A: Backwards: the factory creates the strategies.
- B: That describes Singleton.
- D: That describes Iterator.

**Hint:** Who creates whom?

*Source: Past exam: S1 (c)*

#### Practice from the book

*Label: Practice · Strategy in use · Chapter 12, slide 32 of 40 · practice launcher · id `ch12:practice-s5`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW12-S1c, SW12-S2a, SW12-S2b, CA12-WPN1.

### 12.6 State vs Strategy

#### Same diagram, different intent

*Label: State vs Strategy · Chapter 12, slide 33 of 40 · teaching slide · id `ch12:vs-state`*

Last time we saw the gumball machine; now compare it with the border. The class diagrams match, so the difference is intent.

|   | State | Strategy |
|---|---|---|
| Intent | Change behaviour when the internal state changes | Choose one of several interchangeable algorithms |
| Who picks? | The states / context, as actions happen | **The client**, e.g. setBorder(...) |
| How often? | All the time: the object's life cycle | Rarely: usually set once, at configuration |
| Know each other? | Yes, a state names its successor | **No**, strategies are independent |
| Client knows concretes? | No | **Yes**, it must choose one |
| Example | Gumball machine states | Borders, layout managers, comparators |

**Interactive model (described, since it runs only in the app):** One select: Strategy (client calls setBorder(dashed) on ok; borders have no back reference) vs State (NoQuarterState calls setState(hasQuarterState) on GumballMachine and names its successor).

**Remember:** Same class diagram. State: the states switch the context and hold a back reference. Strategy: the client picks, strategies are independent and need no back reference.

#### Quick check: State or Strategy

*Label: Check · State or Strategy · Chapter 12, slide 34 of 40 · quick check · id `ch12:check-vs`*

**Question:** True or False: in the Strategy pattern, a ConcreteStrategy usually decides which strategy the context uses next.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** False, that describes State. In Strategy the client chooses, and strategies don't know each other.

**Why not the others:**
- A: A border never calls setBorder(); only the client does.

**Hint:** Strategies are independent.

*Source: Generated: Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 22*

#### Practice from the book

*Label: Practice · State vs Strategy · Chapter 12, slide 35 of 40 · practice launcher · id `ch12:practice-s6`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW12-S1a, SW12-N9.

### 12.7 Review

#### Explain Strategy, then check the chain

*Label: Review · Chapter 12, slide 36 of 40 · teaching slide · id `ch12:story-recap`*

**Before reading on, explain Strategy in your own words:** what problem, what fix, how a client uses it.

**On the board:**

1. A switch in `paintBorder()`, or a subclass per border -> make the border an object behind a `Border` interface.
2. The component must not know which border -> it HAS-A Border and only delegates.
3. The border must change later -> `setBorder(...)` swaps it at run time.

Next is a different problem: Observer is not about swapping an algorithm, but about telling many views when one object changes.

**Remember:** Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.

#### Summary on one screen

*Label: Review · Chapter 12, slide 37 of 40 · teaching slide · id `ch12:summary`*

| Intent | Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it. |
|---|---|
| Roles | Context (JComponent), Strategy (Border), ConcreteStrategy (LineBorder, EtchedBorder, TitledBorder, DashedBorder) |
| Context | `private Border border;` + `setBorder(b)`; `paintBorder(g) { border.paintBorder(this, g, ...); }` |
| Client | `ok.setBorder(new LineBorder(Color.BLUE, 2));` swap any time |
| Smell | switch on a type code, or a subclass per behaviour |
| New algorithm | one new class, no existing class changes (OCP) |
| Principles | encapsulate what varies; composition over inheritance; program to an interface |
| Price | clients must know strategies, communication overhead, more objects, more classes |
| vs State | client picks, strategies independent, no back reference |

**Remember:** Context HAS-A Strategy and delegates; the client picks and can swap; a new algorithm is one new class.

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 12, slide 38 of 40 · quick check · id `ch12:check-mixed-a`*

**Question:** You are required to implement a payment processor: `OrderProcessor` with `processOrder(paymentType : String)` uses a `PaymentProcessor` with `processMadaPayment(...)` and `processVisaPayment(...)`. Which design pattern can you use to make your implementation more maintainable?

- **A.** Decorator
- **B.** Strategy  (correct)
- **C.** Singleton
- **D.** Factory method

**Answer:** B. Strategy

**Why:** Each payment type becomes its own class implementing PaymentStrategy; OrderProcessor holds one and calls it.

**Why not the others:**
- A: Decorator adds responsibilities on top; nothing here is wrapped.
- C: One instance is not the problem.
- D: Creating objects is not the problem; choosing the algorithm is.

**Hint:** One method per type is the smell.

*Source: Past exam: S2 (a) (Final, Term 241)*

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 12, slide 39 of 40 · teaching slide · id `ch12:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| The switch version and the change request | First attempt: a switch in paintBorder() |
| Subclassing and class explosion | Second attempt: a subclass per border |
| Principles behind the fix | What went wrong, and three principles |
| Class diagram (JComponent HAS-A Border) | The new design: a border is an object |
| Border and LineBorder code | The strategy: Border and LineBorder |
| JComponent (Context) code | The context only delegates |
| Client code, run-time swap | The client chooses the border |
| Passing data to the strategy | Watch the calls flow |
| Adding DashedBorder (OCP) | Payoff: one new class |
| Intent (exact words) | The intent, word for word |
| Roles, structure | Structure and roles |
| Applicability, consequences | When to use it / Benefits and liabilities |
| Weapon example, payment example | A game character chooses a weapon / Exam: the payment processor |
| Strategy with Factory and Facade | Strategy with other patterns |
| State vs Strategy | Same diagram, different intent |

#### Finish

*Chapter 12, slide 40 of 40 · finish slide · id `ch12:finish`*

## Chapter 13: Observer Pattern

**Scope:** Observer pattern (Lecture 13, PollData example): the first attempt where PollData calls each view, the AlertView change request, what went wrong and three principles, the timer (polling) second attempt and its waste (Timers handout), the Subject/Observer redesign and code, PollData and BarChartView, the client attaching and detaching, adding AlertView, intent, applicability, structure, participants, collaborations, consequences, push vs pull vs hybrid, who triggers the update, pitfalls, the activity, and the SRP violation of SubjectImpl.

*Reading: Lecture 13 slides (Observer Design Pattern); Lecture 13 Timers handout; GoF Design Patterns p. 293; Head First Design Patterns, Chapter 2 · 40 slides in the deck (8 quick checks), 31 book questions, sections: 0. Overview, 1. The problem, 2. Views subscribe, 3. The pattern, 4. Design choices, 5. Wrap-up, 6. Review*

**Key points of the chapter:**
- Intent: **define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.** Also known as Dependents, Publish-Subscribe.
- Roles: **Subject** (list + attach, detach, notifyObservers), **Observer** (update()), **ConcreteSubject** (PollData), **ConcreteObserver** (TableView, BarChartView, PieChartView, AlertView).
- The **client** (application class) calls `attach`/`detach`; the subject calls `notifyObservers()` right after its state changes (end of `setVotes`).
- Polling with a timer wastes checks and redraws and shows changes late; Observer updates exactly when the data changes.
- A new observer = one new class + one attach line in the client; Subject, Observer, PollData do not change (Open-Closed).
- Pull: `update()` then `getA()`... (our example). Push: `update(data)`, wasteful with large data. Pull also comes as `update(Subject s)`, where the subject sends itself (`o.update(this)`).
- Liabilities: unexpected updates, wasted notifications, harder to follow, forgotten detach (memory), subject must reach observers. A subject that also manages the list has two jobs (SRP).

### 13.0 Overview

#### Observer: one change, every view updated

*Label: SWE 316 · Chapter 13 · Chapter 13, slide 1 of 40 · title slide · id `ch13:start`*

Imagine a poll with three vote counts (a = 50, b = 30, c = 20) shown three ways at once: a table, a bar chart and a pie chart. When the votes change, every view must follow, and views open and close while the program runs. How does the data tell the views? If `PollData` calls each view by name, every new view means editing PollData.

The Observer pattern turns this around. PollData keeps a list of `Observer` objects and knows nothing else about them. The client attaches the views it wants; when the votes change, PollData calls `update()` on everything in the list, and each view reads the new votes.

**After this chapter you can** say who calls attach and when notify runs, explain why a timer (polling) is wasteful, name the classes that change for a new observer, compare push with pull (also from a sequence diagram), and say which principle a subject can break.

#### PollData tells its views

*Label: The whole pattern as one story · Chapter 13, slide 2 of 40 · teaching slide · id `ch13:journey`*

The **client** (the application class) creates `poll` and the views, then calls `poll.attach(view)` for each view it wants.

The object being watched, `poll`, is the **Subject**. The views are **Observers**: objects that want to hear about changes, and that offer a single method, `update()`.

Now the client calls `poll.setVotes(50, 30, 20)`. PollData stores the votes and then **notifies**: it calls `update()` on each view in its list. Each view **pulls** the new votes with `getA()`, `getB()` and `getC()` and redraws. When a view closes it is **detached**, and hears nothing more.

**Interactive model (described, since it runs only in the app):** Static story figure (slides 2, 8, 17): the client attaches views and calls setVotes on poll : PollData (Subject); PollData calls update() on table, bars and pie (Observers); a view pulls getA(), getB(), getC().

**Remember:** The client attaches views to the subject; the subject notifies them all when it changes; each view pulls what it needs.

#### The final product, in use

*Label: The whole pattern as one story · Chapter 13, slide 3 of 40 · teaching slide · id `ch13:final-use`*

Before the details, here is the finished client code. Read it top to bottom with the story in mind.

- Lines 7-8: the **client** chooses the views (attach).
- Line 10: **one call** updates all of them.
- Lines 12-13: the table is closed (detach), so only the bars update.

Output: `Table: a=50 b=30 c=20`, `Bars: 50 | 30 | 20`, `Bars: 40 | 40 | 20`. Notice that PollData never appears to know the views. To see why that matters, first look at the obvious designs and how they fail.

**On the board:**

```
public class PollDemo {
    public static void main(String[] args) {
        PollData poll = new PollData();

        Observer table = new TableView(poll);
        Observer bars = new BarChartView(poll);
        poll.attach(table);        poll.attach(bars);
        poll.setVotes(50, 30, 20);
        poll.detach(table);        poll.setVotes(40, 40, 20);    }
}
```

**Remember:** Client: attach the views, call setVotes once, detach a closed view. PollData never names a view.

### 13.1 The problem

#### First attempt: PollData calls each view

*Label: The problem · Chapter 13, slide 4 of 40 · teaching slide · id `ch13:first-attempt`*

Start with the obvious design: the data class simply calls its views. In lines 3-5 PollData holds a field for **every concrete view**, and in lines 15-17 it makes a separate call, with a different method name, to each one.

Simple and direct, and it works, as long as the set of views never changes.

**On the board:**

```
public class PollData {
    private int a, b, c;
    private TableView table;    private BarChartView bars;    private PieChartView pie;
    public PollData(TableView t, BarChartView b, PieChartView p) {
        table = t;
        bars = b;
        pie = p;
    }

    public void setVotes(int a, int b, int c) {
        this.a = a; this.b = b; this.c = c;
        table.showRows(a, b, c);        bars.drawBars(a, b, c);        pie.drawSlices(a, b, c);    }
}
```

**Worked example.**

But views do change. How would you add a new one, and how many classes would you have to edit?

**Remember:** In the first attempt PollData holds a field for each concrete view and calls each one by its own method name.

#### A change request: a new view

*Label: The problem · Chapter 13, slide 5 of 40 · teaching slide · id `ch13:change-request`*

Now the requirement arrives: add an `AlertView`, and let users open and close views while the program runs. In PollData this means:

1. Lines 6, 9-10: a new field and a new constructor parameter.
2. Lines 15-18: a new call, plus a **null check** on every view in case it is closed.
3. Line 20: more code for opening and closing.

**On the board:**

```
public class PollData {
    private int a, b, c;
    private TableView table;
    private BarChartView bars;
    private PieChartView pie;
    private AlertView alert;
    public PollData(TableView t, BarChartView b,
                    PieChartView p, AlertView al) {        table = t; bars = b; pie = p; alert = al;    }

    public void setVotes(int a, int b, int c) {
        this.a = a; this.b = b; this.c = c;
        if (table != null) table.showRows(a, b, c);        if (bars  != null) bars.drawBars(a, b, c);        if (pie   != null) pie.drawSlices(a, b, c);        if (alert != null) alert.check(a, b, c);    }
    // ... plus setters so that views can open and close}
```

**Worked example.**

Every change to the views means editing PollData, a class that is supposed to be about votes, not views.

**Remember:** A new view edits PollData in several places; run-time open and close must be hand-coded for each view.

#### What went wrong, and three principles

*Label: The problem · Chapter 13, slide 6 of 40 · teaching slide · id `ch13:what-went-wrong`*

The pain has four causes:

1. **Not closed for modification**: every new view edits PollData, which breaks the Open-Closed Principle (open for extension, closed for modification).
2. **Tight coupling**: PollData names every concrete view class and its methods.
3. **Poor reusability**: PollData cannot be compiled, tested or reused without all of its views.
4. **Fixed at compile time**: run-time changes need extra code per view.

Three design principles aim at exactly this, and the table applies each to the poll.

**On the board:**

| Design principle | Applied to the poll |
|---|---|

**Encapsulate what varies** | What varies? Which views exist, and how many. |

**Program to an interface** | The data should know only "something to notify". |

**Strive for loose coupling** | Objects interact while knowing little about each other. |

The goal: PollData must not depend on its views. A first idea is to let the app fetch the data for the views on a timer.

**Remember:** Goal: PollData must not depend on its views. Encapsulate what varies, program to an interface, strive for loose coupling.

#### Second attempt: the app refreshes on a timer

*Label: The problem · Chapter 13, slide 7 of 40 · teaching slide · id `ch13:timer-attempt`*

In this version the app owns the data, the views and a `javax.swing.Timer` (lines 2-7). Every 300 ms it reads the votes and redraws every view (lines 11-15).

PollData only holds votes, and the views keep their own methods. Neither knows the other, so both can be compiled, tested and reused on their own. That is a real improvement, but look at what the timer does.

**On the board:**

```
public class PollApp {
    private final PollData poll = new PollData();
    private final TableView table = new TableView();
    private final BarChartView bars = new BarChartView();
    private final PieChartView pie = new PieChartView();
    private final Timer timer =    // javax.swing.Timer            new Timer(300, e -> refreshViews());
    public void start() { timer.start(); }

    private void refreshViews() {
        int a = poll.getA(), b = poll.getB(), c = poll.getC();        table.showRows(a, b, c);        bars.drawBars(a, b, c);        pie.drawSlices(a, b, c);    }
}
```

**Worked example.**

A Timer calls your code back every so often: `new Timer(delay, listener)`, then `start()`. It keeps asking whether or not anything changed. This is **polling**.

**Remember:** The timer version decouples data and views, but the app reads and redraws every 300 ms, changed or not.

#### Better, but wasteful: polling

*Label: The problem · Chapter 13, slide 8 of 40 · teaching slide · id `ch13:timer-waste`*

Watch the timer for 3.1 s: the votes are set at the start and changed once, at 1.35 s. Four things go wrong.

1. **Unneeded checks**: it reads every 300 ms, changed or not.
2. **Unneeded updates**: 24 of the 30 redraws drew unchanged votes.
3. **Late updates**: the change showed 150 ms late.
4. **No good interval**: shorter wastes more, longer shows older data.

Change the interval, then pick Observer.

**Interactive model (described, since it runs only in the app):** One select over the timer run of slide 7 (votes set at 0 s, changed at 1.35 s, stop at 3.1 s): 300 ms gives 10 ticks, 30 redraws, 6 needed, 24 wasted, 150 ms late; 100 ms gives 30 ticks, 90 redraws, 84 wasted, 50 ms late; 1000 ms gives 3 ticks, 9 redraws, 3 wasted, 650 ms late; Observer gives 6 redraws, none wasted, no delay.

**Worked example.**

Worse, two changes inside one tick and the first is never seen. Who knows exactly when the votes change? **PollData does**, so let it speak up.

**Remember:** Polling wastes checks and redraws, reacts late, and no interval fixes both. The subject should say when it changes.

#### Quick check: The problem

*Label: Check · The problem · Chapter 13, slide 9 of 40 · quick check · id `ch13:check-polling`*

**Question:** One solution is to put a timer in the observer that checks the subject every 500 milliseconds to see if it changed. What is the main issue?

**Why:** Polling: unneeded checks and updates, and a change waits up to one interval to show. Observer flips it: the subject tells observers the moment it changes.

**Hint:** Count the ticks that showed new data.

*Source: Past exam: O2 (a); Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 7*

#### Practice from the book

*Label: Practice · The problem · Chapter 13, slide 10 of 40 · practice launcher · id `ch13:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW13-O2a.

### 13.2 Views subscribe

#### The new design: views subscribe

*Label: Views subscribe · Chapter 13, slide 11 of 40 · teaching slide · id `ch13:new-design`*

That is the redesign: the subject tells, nobody asks. PollData keeps a list of Observer objects and tells them all when the votes change.

PollData inherits the list (and attach, detach, notifyObservers) from `Subject`, and each view implements `Observer`. The **0..*** on the diagram is the one-to-many. Views still know PollData, because they read the votes from it.

**Interactive model (described, since it runs only in the app):** Static class diagram of slide 8: abstract Subject (attach, detach, # notifyObservers) has observers 0..* of interface Observer (update()); PollData (- a, b, c; setVotes, getA/B/C) extends Subject; TableView, BarChartView, PieChartView, AlertView (- poll : PollData, update()) implement Observer.

**Remember:** PollData extends Subject (list of Observer, 0..*); every view implements Observer and keeps a poll reference.

#### The Subject and the Observer

*Label: Views subscribe · Chapter 13, slide 12 of 40 · teaching slide · id `ch13:subject-code`*

`Observer` is a one-method interface. `Subject` holds the list and implements attach, detach and notify **once**, so every concrete subject reuses them.

- Line 6: the list knows only the **interface**.
- Lines 8-14: subscriptions change **at run time**.
- Lines 16-20: one loop calls `update()` on each observer.

**On the board:**

```
public interface Observer {
    void update();
}

public abstract class Subject {
    private final List<Observer> observers = new ArrayList<>();
    public void attach(Observer o) {        observers.add(o);    }

    public void detach(Observer o) {        observers.remove(o);    }

    protected void notifyObservers() {        for (Observer o : observers) {            o.update();        }
    }
}
```

**Worked example.**

A Java detail: the method can't be called `notify()`, because `Object.notify()` is final and belongs to threads.

**Remember:** Subject: private List observers; attach adds, detach removes, notifyObservers() loops and calls o.update().

#### The concrete subject and a concrete observer

*Label: Views subscribe · Chapter 13, slide 13 of 40 · teaching slide · id `ch13:concrete-code`*

Now the two concrete classes. In **PollData**, line 8: after changing its state, it tells the observers, and no view is named. This one line makes the pattern work.

In **BarChartView**, lines 9-10: the observer reads what it needs from the subject (pull). TableView and PieChartView have the same shape.

**Interactive model (described, since it runs only in the app):** One select over slide 10: PollData extends Subject (setVotes stores a, b, c then notifyObservers(); getA/B/C) and BarChartView implements Observer (final PollData poll; update() prints Bars: a | b | c).

**Remember:** setVotes() stores the votes then calls notifyObservers(); BarChartView.update() pulls the votes through its poll reference.

#### The client wires it up

*Label: Views subscribe · Chapter 13, slide 14 of 40 · teaching slide · id `ch13:client-wires`*

Who decides which views exist? The client. PollDemo creates the subject and the observers and calls `attach`; PollData never learns which views exist.

Be the client: run each line and watch the list and the output.

**Interactive model (described, since it runs only in the app):** Live model of slides 11 and 12: starts with observers [table, bars], votes 0. A select of client calls (setVotes(50,30,20), detach(table), setVotes(40,40,20), attach(new AlertView(poll)), setVotes(20,30,50), attach(table), start over) and a Run it button update the list and print each attached view in order: Table: a=50 b=30 c=20, Bars: 50 | 30 | 20, Alert: c has overtaken a! when c > a.

**Worked example.**

Output: `Table: a=50 b=30 c=20`, `Bars: 50 | 30 | 20`, then after `detach(table)` only `Bars: 40 | 40 | 20`.

**Remember:** The client calls attach and detach; setVotes() reaches exactly the views in the list.

#### Payoff: adding a new view

*Label: Views subscribe · Chapter 13, slide 15 of 40 · teaching slide · id `ch13:payoff`*

Now the payoff. Add an AlertView and ask which classes change:

| Class | Change needed |
|---|---|
| Subject | None |
| Observer | None |
| PollData | None |
| Other views | None |
| AlertView | **New class** |
| Client | **One new line** |

**Open for extension, closed for modification.** The first attempt had to edit PollData in several places.

**On the board:**

```
public class AlertView implements Observer {    private final PollData poll;

    public AlertView(PollData poll) {
        this.poll = poll;
    }
    @Override
    public void update() {
        if (poll.getC() > poll.getA()) {            System.out.println("Alert: c has overtaken a!");        }
    }
}

poll.attach(new AlertView(poll));   // in the client
```

**Worked example.**

Output after `setVotes(20, 30, 50)`: `Bars: 20 | 30 | 50`, `Alert: c has overtaken a!`

**Remember:** New observer: add one class implementing Observer, add one attach line in the client. Nothing else changes.

#### Quick check: Views subscribe

*Label: Check · Views subscribe · Chapter 13, slide 16 of 40 · quick check · id `ch13:check-attach`*

**Question:** In the Observer class diagram (Subject with Attach, Detach, Notify; Observer with Update; ConcreteSubject; ConcreteObserver), which class is responsible for calling the Attach and Detach methods?

- **A.** ConcreteObserver
- **B.** ConcreteSubject
- **C.** Client (or MainApp) code  (correct)
- **D.** Observer interface

**Answer:** C. Client (or MainApp) code

**Why:** the client creates the subject and the observers and calls poll.attach(table). The subject only stores the list.

**Why not the others:**
- A: In the PollData example the observers do not sign themselves up; PollDemo does it.
- B: The subject provides attach; it does not choose its observers.
- D: An interface calls nothing.

**Hint:** Look at PollDemo lines 7-8.

*Source: Past exam: O1 (c) and O2 (b)*

#### Practice from the book

*Label: Practice · Views subscribe · Chapter 13, slide 17 of 40 · practice launcher · id `ch13:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW13-O1c, SW13-O2c.

### 13.3 The pattern

#### The intent, word for word

*Label: The pattern · Chapter 13, slide 18 of 40 · teaching slide · id `ch13:intent`*

Here is the formal definition of what you just built:

**Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.**

Also known as: **Dependents**, **Publish-Subscribe**.

**On the board:**

| Phrase | In the poll example |
|---|---|
| one-to-many dependency | one PollData, any number of views |
| one object changes state | `setVotes(...)` changes the votes |
| all its dependents are notified | `notifyObservers()` calls `update()` on each attached view |
| updated automatically | no one has to remember which views to refresh |

**Worked example.**

The subject knows it has observers, but not what they are or what they do with the news.

**Remember:** One-to-many: when one object changes state, all its dependents are notified and updated automatically.

#### When to use it

*Label: The pattern · Chapter 13, slide 19 of 40 · teaching slide · id `ch13:applicability`*

Three situations call for Observer:

1. **An abstraction has two aspects, one depending on the other.** Votes and how they are displayed: separate objects let you vary and reuse each.
2. **A change to one object requires changing others, and you don't know how many.** Views open and close at run time.
3. **An object should notify others without assuming who they are.** PollData can notify a view written years later.

**Worked example.**

Other examples: GUI events (button listeners), notification systems, sensors, spreadsheet cells.

**Remember:** Two dependent aspects; an unknown number of objects to update; notify without assuming who they are.

#### Structure and participants

*Label: The pattern · Chapter 13, slide 20 of 40 · teaching slide · id `ch13:structure`*

Each role in the poll has a general name. This is the vocabulary exams use.

| Participant | Responsibility |
|---|---|
| **Subject** | Knows its observers (any number). Provides an interface for attaching and detaching them. |
| **Observer** | Defines the updating interface for objects to be notified of changes. |
| **ConcreteSubject** (PollData) | Stores the state observers are interested in. Notifies them when that state changes. |
| **ConcreteObserver** (the views) | Keeps a reference to the ConcreteSubject, stores state that must stay consistent with it, and implements the update method. |

**Interactive model (described, since it runs only in the app):** GoF structure (slide 15) with one select renaming it: Java names (Subject, Observer, ConcreteSubject getState/setState, ConcreteObserver), the poll example (PollData, BarChartView) and past-exam names (Attach, Detach, Notify, Update, GetState, SetState); notes show the notify loop, setState then notify, observerState = subject.getState().

**Remember:** Subject keeps the list; Observer declares update(); ConcreteSubject holds the state and notifies; ConcreteObserver holds a subject reference and implements update().

#### Collaborations: notify, then pull

*Label: The pattern · Chapter 13, slide 21 of 40 · teaching slide · id `ch13:collaborations`*

**ConcreteSubject** notifies its observers whenever a change could make their state inconsistent with its own.

**ConcreteObserver**, after being told about a change, may query the subject and use the answer to reconcile its own state. Step through.

**Step through** (3 steps):
1. Shows: **1-2** client: `poll.setVotes(50, 30, 20)`. poll stores the votes, then calls its own `notifyObservers()`. Notify runs whenever the subject's state changes, at the end of setVotes.
2. Shows: **3-4** poll calls `table.update()`; table calls `poll.getA()`, `getB()`, ... update() says only "something changed"; the view asks for what it needs.
3. Shows: **5-6** poll calls `bars.update()`; bars pulls the votes the same way. Order follows the list, but observers must not rely on it.

**Interactive model (described, since it runs only in the app):** Sequence diagram of slide 17 with a three-step player: client setVotes(50, 30, 20) on poll, poll notifyObservers(), update() on table then table getA(), getB(); update() on bars then bars getA(), getB(). Pull model.

**Worked example.**

One subtlety: an observer may itself call setState. It then also receives update(), so it should not refresh itself before that.

**Remember:** setState, notify, then for each observer: update(), followed by getState() calls back. That is the pull model.

#### Benefits and liabilities

*Label: The pattern · Chapter 13, slide 22 of 40 · teaching slide · id `ch13:consequences`*

**Benefits**

- **Abstract coupling**: the subject knows only a list of Observer objects.
- **Broadcast communication**: one notification reaches everyone attached.
- **Change at run time**: attach and detach at any time.
- **Independent reuse**: subjects and observers reused or tested separately.
- **Open for extension**: new observers need no change to the subject.

**On the board:**

**Liabilities**

- **Unexpected updates**: a small change can trigger a costly chain of updates.
- **Wasted notifications**: frequent updates are wasteful if few observers care.
- **Harder to follow**: control flow is not visible in the code; no guaranteed order.
- **Lifetime management**: observers that are never detached stay in memory.
- **The subject must reach its observers**: impractical across separate systems.

**Remember:** Headline benefit: abstract coupling. Headline liability: unexpected (cascading) updates.

#### Quick check: The pattern

*Label: Check · The pattern · Chapter 13, slide 23 of 40 · quick check · id `ch13:check-notify`*

**Question:** When should the Notify() method be invoked?

- **A.** After the observer calls Update()
- **B.** Whenever the Subject's state changes  (correct)
- **C.** Only when a new observer is attached
- **D.** Only when the program starts

**Answer:** B. Whenever the Subject's state changes

**Why:** setVotes() changes the state, then calls notifyObservers(), which calls update() on each observer.

**Why not the others:**
- A: Backwards: Notify calls Update().
- C: Attaching changes the list, not the state the observers care about.
- D: It runs every time the state changes.

**Hint:** Line 8 of PollData.

*Source: Past exam: O1 (d)*

#### Practice from the book

*Label: Practice · The pattern · Chapter 13, slide 24 of 40 · practice launcher · id `ch13:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW13-PQ3a, SW13-PQ3b, SW13-PF9a, SW13-PF9b.

### 13.4 Design choices

#### Push or pull?

*Label: Design choices · Chapter 13, slide 25 of 40 · teaching slide · id `ch13:push-pull`*

When PollData calls update(), how does the observer get the data? There are two choices.

**Pull**, "something changed": the interface is simple and each observer takes only what it needs. The price is a second call per observer, the observer must know the concrete subject, and state may change between the two steps.

Pull comes in two forms. The observer may keep a reference to the subject and call `update()` with no arguments, or the subject may send itself with `update(Subject s)` and `o.update(this)`. Either way the observer reads the state back with getters, so both are the pull model. (Some books call the second form a hybrid, but the exam answer is pull.)

**Push**, "here is what changed": no reference to the subject and no second call. The price is waste if the data is large and unused, and an interface shaped by what observers need.

**Interactive model (described, since it runs only in the app):** One select over slide 19: pull (update() then getA/B/C back), push (update(50, 30, 20), no calls back), pull again, with the subject sent along (update(this), then source.getA()); shows the Observer signature and pros and cons.

**Worked example.**

Our poll uses **pull**: `update()` carries no data and each view reads PollData. With `update(this)` the subject passes itself, still pull.

**Remember:** Pull: update() then getState(). Push: update(data). Large data that most observers don't need: pull is better.

#### Quick check: Design decisions

*Label: Check · Design decisions · Chapter 13, slide 26 of 40 · quick check · id `ch13:check-push-large`*

**Question:** True or false: [Observer Pattern] The push model is more efficient when the Subject has a large amount of data.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** Push sends all the data with every update, which is costly when it is large and mostly unused. With pull, each observer fetches only what it needs.

**Why not the others:**
- A: The push minus points list "costly if the data is large and unused" as a push liability.

**Hint:** Push minus points.

*Source: Past exam: O1 (a)*

#### Quick check: Design decisions

*Label: Check · Design decisions · Chapter 13, slide 27 of 40 · quick check · id `ch13:check-seq-pull`*

**Question:** ```
aConcreteObserver -> aConcreteSubject : SetState()
aConcreteSubject  -> aConcreteSubject : Notify()
aConcreteSubject  -> aConcreteObserver : Update()
aConcreteObserver -> aConcreteSubject : GetState()
aConcreteSubject  -> anotherConcreteObserver : Update()
anotherConcreteObserver -> aConcreteSubject : GetState()
``` Which type of notification method have you used?

- **A.** Push
- **B.** Pull  (correct)
- **C.** Both of them
- **D.** None of them

**Answer:** B. Pull

**Why:** Update() carries no data; after each Update() the observer calls GetState() to fetch what it needs.

**Why not the others:**
- A: With push the data travels inside Update(...) and there are no GetState() calls back.
- C: Nothing is pushed.
- D: It is the pull model.

**Hint:** Look for GetState() after Update().

*Source: Past exam: O4 (a)*

#### Who triggers the update?

*Label: Design choices · Chapter 13, slide 28 of 40 · teaching slide · id `ch13:who-triggers`*

Another choice: who calls notifyObservers()?

**A. The subject, after each change.** Clients cannot forget to notify, but several changes mean several updates.

**B. The client, when it is ready.** It can group changes into one update, but it can forget, leaving views out of date, and `notifyObservers()` must be public.

Either way, the subject's state must be **consistent before notifying**, because observers read it right away. Default to A; it is safer.

**Interactive model (described, since it runs only in the app):** One select over slide 20: A, the subject notifies at the end of setVotes (default, safer); B, the client calls notifyObservers() after grouping changes (can forget; notify must be public). Option B code is written for this deck.

**Remember:** Default: the subject notifies after each change (A). Either way, make the state consistent before notifying.

#### Common pitfalls

*Label: Design choices · Chapter 13, slide 29 of 40 · teaching slide · id `ch13:pitfalls`*

1. **Forgetting to detach**: a closed view stays in the list, can't be garbage collected, keeps getting updates.
2. **Detaching during notification**: the list changes mid-loop; the next observer is skipped, or ConcurrentModificationException.
3. **Update loops**: an update() that changes the subject notifies everyone again, possibly forever.
4. **Relying on order**: notification order isn't part of the pattern.

Rules: pair every attach with a detach; only notify when the value really changed; keep update() short and don't change the subject in it.

**Interactive model (described, since it runs only in the app):** One select over slide 21: forgetting to detach (lapsed listener), detaching during notification (skip or ConcurrentModificationException; fix: loop over a copy), update loops, relying on order.

**Remember:** Detach closed views; never change the list or the subject inside update(); never rely on notification order.

#### Quick check: Design decisions

*Label: Check · Design decisions · Chapter 13, slide 30 of 40 · quick check · id `ch13:check-detach`*

**Question:** A closed view never calls detach. What happens?

- **A.** It stays in the list: it can't be garbage collected and keeps getting updates  (correct)
- **B.** Java detaches it automatically when the window closes
- **C.** The subject throws an exception at the next notify
- **D.** Nothing; closed views are skipped

**Answer:** A. It stays in the list: it can't be garbage collected and keeps getting updates

**Why:** Lapsed observers stay referenced by the list (memory leak) and keep receiving updates. Detach when done.

**Why not the others:**
- B: Nothing removes it except detach().
- C: Notify just calls update() on it as usual.
- D: The subject does not know the view is closed.

**Hint:** The list holds a reference.

*Source: Generated: Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slides 21 and 23*

#### Practice from the book

*Label: Practice · Design choices · Chapter 13, slide 31 of 40 · practice launcher · id `ch13:practice-s4`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW13-O1a, SW13-O4a, SW13-N9, SW13-N10.

### 13.5 Wrap-up

#### Self-test: features, problems, related patterns

*Label: Wrap-up · Chapter 13, slide 32 of 40 · teaching slide · id `ch13:activity`*

1. Identify the main features of the Observer pattern. What makes it work?
2. Identify a problem or disadvantage. Are we violating any design principle?
3. Identify other patterns used in, or related to, the Observer pattern.

Try each, then read the answer.

**Interactive model (described, since it runs only in the app):** One select over the slide 22 activity answers: main features, problems (concrete PollData reference, DIP; data-less update(); single inheritance), related patterns (Iterator, Mediator, Singleton, compare Strategy).

**Remember:** Interface-typed list plus one notify loop; weak spots: concrete PollData reference, data-less update(), single inheritance.

#### Which principle does SubjectImpl break?

*Label: Wrap-up · Chapter 13, slide 33 of 40 · teaching slide · id `ch13:srp-subject`*

A classic question gives you this subject and says it "contradicts one principle". The answer is the **Single Responsibility Principle**: SubjectImpl has **two reasons to change**.

Switch between its two jobs. A change to how notification works (ordering, filtering, async) edits the same class that holds the business state.

**Interactive model (described, since it runs only in the app):** One select over past exam O3 SubjectImpl: job 1 its state (lines 3, 5-7), job 2 the observer list and notify loop (lines 2, 10-19), so it breaks SRP; not Hollywood (Observer follows it) and not Least Knowledge.

**Worked example.**

Note the pull model here: `o.update(this)` sends the subject itself, and observers pull its state with getters.

**Remember:** SubjectImpl breaks SRP: it manages its state AND the observer list and notification, two reasons to change.

#### Quick check: Wrap-up

*Label: Check · Wrap-up · Chapter 13, slide 34 of 40 · quick check · id `ch13:check-srp`*

**Question:** A `SubjectImpl` holds `state` with `getState`/`setState`, and also `observers` with `addObserver`, `removeObserver` and a `notifyObservers` loop calling `o.update(this)`. Which principle does it contradict?

- **A.** Single responsibility  (correct)
- **B.** Least Knowledge
- **C.** Hollywood Principle

**Answer:** A. Single responsibility

**Why:** Two reasons to change: its state, and managing and notifying observers. (Answer by our reading of the paper.)

**Why not the others:**
- B: update(this) only talks to objects passed in or held, which the principle allows.
- C: Observer follows Hollywood: the subject calls the observers.

**Hint:** Count its jobs.

*Source: Past exam: O3 (a) (marked by our reading)*

#### Practice from the book

*Label: Practice · Wrap-up · Chapter 13, slide 35 of 40 · practice launcher · id `ch13:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW13-O3b.

### 13.6 Review

#### Explain Observer, then check the chain

*Label: Review · Chapter 13, slide 36 of 40 · teaching slide · id `ch13:story-recap`*

**Before reading on, explain Observer in your own words:** what problem, what fix, how a client uses it.

**On the board:**

1. `PollData` calls each view by name -> it keeps a list of `Observer` objects and knows nothing else.
2. Views come and go while running -> the client calls `attach` and `detach`.
3. Votes change -> PollData calls `update()` on everything in the list; each view reads the new votes.
4. Observers never detached stay in memory, and one change can start a costly chain.

Next is a different problem: Facade is not about keeping views in step, but about giving a complex subsystem one simple entry point.

**Remember:** Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.

#### Summary on one screen

*Label: Review · Chapter 13, slide 37 of 40 · teaching slide · id `ch13:summary`*

| Intent | Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically. |
|---|---|
| Roles | Subject, Observer, ConcreteSubject (PollData), ConcreteObserver (TableView, BarChartView, PieChartView, AlertView) |
| Who attaches | The client / application class: `poll.attach(bars)` |
| When notify | Whenever the subject's state changes: end of `setVotes` |
| Polling | Wasted checks and redraws, late updates, no good interval |
| New observer | One new class + one attach line in the client (OCP) |
| Push / pull | Pull: `update()` then `getA()` (ours). Push: `update(data)`, costly with large data. Pull also as `update(Subject s)`: the subject sends itself |
| Liabilities | Unexpected updates, wasted notifications, harder to follow, forgotten detach, subject must reach observers |
| SubjectImpl | State + list management in one class: breaks SRP |

**Remember:** Client attaches; subject notifies on every change; observers pull; new observer = one class + one line.

#### Where each idea is explained

*Label: Review · Chapter 13, slide 38 of 40 · teaching slide · id `ch13:concept-index`*

For revision: each idea has one home slide.

**On the board:**

| Idea | Home slide |
|---|---|
| PollData calls each view; the AlertView change request | First attempt / A change request |
| Polling with a timer and why it wastes | Second attempt / Better, but wasteful |
| Class diagram (Subject, Observer, PollData, views) | The new design: views subscribe |
| Subject and Observer code, notifyObservers() | The Subject and the Observer |
| PollData and BarChartView code | The concrete subject and a concrete observer |
| Who calls attach/detach | The client wires it up |
| Adding a new observer (OCP) | Payoff: adding a new view |
| Intent, applicability | The intent, word for word / When to use it |
| Roles, structure, exam names | Structure and participants |
| Sequence: notify, then pull | Collaborations |
| Benefits and liabilities | Benefits and liabilities |
| Push or pull | Push or pull? |
| Who triggers notify | Who triggers the update? |
| Detach, loops, order | Common pitfalls |
| DIP, Iterator, Mediator, Strategy | Self-test: features, problems, related patterns |
| SRP in SubjectImpl | Which principle does SubjectImpl break? |

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 13, slide 39 of 40 · quick check · id `ch13:check-mixed-b`*

**Question:** ```
poll.attach(bars);
poll.attach(new AlertView(poll));
poll.setVotes(20, 30, 50);
``` What is printed? (BarChartView and AlertView as in the chapter.)

- **A.** Bars: 20 | 30 | 50 then Alert: c has overtaken a!  (correct)
- **B.** Only Bars: 20 | 30 | 50
- **C.** Only Alert: c has overtaken a!
- **D.** Nothing until notifyObservers() is called

**Answer:** A. Bars: 20 | 30 | 50 then Alert: c has overtaken a!

**Why:** setVotes notifies both attached views in turn; c (50) > a (20), so the alert prints.

**Why not the others:**
- B: AlertView is attached too, and 50 > 20.
- C: bars is attached first and prints too.
- D: setVotes() itself calls notifyObservers().

**Hint:** Both are in the list.

*Source: Generated: written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 12*

#### Finish

*Chapter 13, slide 40 of 40 · finish slide · id `ch13:finish`*

## Chapter 14: Facade Pattern

**Scope:** Facade pattern (home theater): the client that does everything, the SoundBar change request, the facade class (with fields or a constructor), the simple client, the payoff; intent word for word, applicability, structure, participants, collaborations, the compiler example, consequences; hiding the subsystem with package-private classes; Facade vs Adapter vs Decorator vs Command; Principle of Least Knowledge (Law of Demeter): talk only to your immediate friends, the four allowed friends, WeatherApp chain, CarApp and weather station detailed class diagrams and fixes, ShopApp and OrderFacade, the cost of wrapper methods.

*Reading: Lecture 14 slides (Facade Design Pattern); GoF Design Patterns p. 185; Head First Design Patterns, Chapter 7 · 46 slides in the deck (9 quick checks), 20 book questions, sections: 0. Overview, 1. The problem, 2. The redesign, 3. The pattern, 4. Design choices, 5. Related patterns, 6. Least Knowledge, 7. Review*

**Key points of the chapter:**
- Intent: **provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.**
- Participants: **Facade** (HomeTheaterFacade: knows which subsystem classes handle a request, delegates to them) and **subsystem classes** (Lights, Screen, Projector, Amplifier, Player: do the work, keep no reference to the facade). The client is not a GoF participant.
- Facade reduces coupling between clients and the subsystem (5 classes become 1); it adds no new feature and does not hide the subsystem unless you choose to (package-private classes).
- Benefits: shields clients, weak coupling, does not hide the subsystem, supports layering. Liabilities: can become a god class, less control, still coupled to the subsystem, one more class.
- Facade vs Adapter vs Decorator vs Command: all wrap, the intent differs. Facade simplifies many objects, Adapter converts one interface, Decorator adds responsibilities and keeps the interface, Command turns a request into an object.
- Least Knowledge (Law of Demeter): talk only to your immediate friends. Call only methods of the object itself, a parameter, an object the method creates, or a component (HAS-A). Do not call methods on objects returned from other methods.
- Violation: `car.getEngine().getFuelInjector().readFuelLevel()`. Fix: `car.readFuelLevel()`. Cost: more wrapper methods.

### 14.0 Overview

#### Facade: one simple entry point to a complex subsystem

*Label: SWE 316 · Chapter 14 · Chapter 14, slide 1 of 46 · title slide · id `ch14:start`*

You want to watch a movie at home. Behind that wish sit five classes: lights to dim, a screen to lower, a projector to switch on, an amplifier to set, a player to start. Today every client creates all five and makes six calls in exactly the right order. A second client copies the steps and loses one. Replace the amplifier and every client must be edited. How can a client get the job done without knowing the parts or their order?

Where we end up: one class, `HomeTheaterFacade`, stands in front of the five. It knows them and the order, and a client calls a single method: `theater.watchMovie("Inception")`, later `theater.endMovie()`. Along the way you meet the principle behind it: talk only to your immediate friends.

By the end you can state the Facade intent word for word, name its participants, write a facade with a constructor, tell Facade from Adapter, Decorator and Command, spot a Least Knowledge violation, draw it as a detailed class diagram and fix it with a wrapper method: the Least Knowledge questions.

#### One call in, many calls out

*Label: The whole pattern as one story · Chapter 14, slide 2 of 46 · teaching slide · id `ch14:journey`*

Meet the cast. **MovieNight** is the client: it only wants a movie. The five devices are the **subsystem classes**: each does one small job well. `theater` is the **facade**: one object in front of all of them.

The client makes one call. The facade turns it into the right calls on the right devices, in the right order. Switch the select to `endMovie()` and watch the order reverse.

**Interactive model (described, since it runs only in the app):** Flow figure with a select of the client call: theater.watchMovie("Inception") makes the facade call 1 lights.dim(10), 2 screen.down(), 3 projector.on(), 4-5 amp.on() and amp.setVolume(5), 6 player.play(movie); theater.endMovie() calls 1 player.stop(), 2 amp.off(), 3 projector.off(), 4 screen.up(), 5 lights.on().

**Remember:** The client talks to the facade; the facade talks to the subsystem; the subsystem never talks back.

#### The final product, in use

*Label: The whole pattern as one story · Chapter 14, slide 3 of 46 · teaching slide · id `ch14:final-use`*

Here is the client the chapter builds toward. Line 3: the client knows one class. Lines 5 and 6: one call for each thing it wants.

It prints the same eleven lines as the long version, from `Lights dimmed to 10%` to `Lights on`. Five classes and eleven calls became one class and two calls.

Now let's dive deep, starting with the client that does everything itself.

**On the board:**

```
public class MovieNight {
    public static void main(String[] args) {
        HomeTheaterFacade theater = new HomeTheaterFacade();
        theater.watchMovie("Inception");        theater.endMovie();    }
}
```

**Remember:** With a facade, a full movie night is one object and two calls.

### 14.1 The problem

#### First attempt: the client does everything

*Label: The problem · Chapter 14, slide 4 of 46 · teaching slide · id `ch14:problem`*

Each of the five classes is small and focused, which is good design. Now look at the client. Lines 3 to 7: it knows all five subsystem classes. Lines 9 to 14: it knows every step and the right order.

Think about it for a minute: what if a second client needs to do the same thing? What if the amplifier is replaced?

**On the board:**

```
public class MovieNight {
    public static void main(String[] args) {
        Lights lights = new Lights();        Screen screen = new Screen();        Projector projector = new Projector();        Amplifier amp = new Amplifier();        Player player = new Player();
        lights.dim(10);        screen.down();        projector.on();        amp.on();        amp.setVolume(5);        player.play("Inception");    }
}
```

**Remember:** The subsystem classes are fine. The trouble is how much each client has to know to use them.

#### A change request: new client, new hardware

*Label: The problem · Chapter 14, slide 5 of 46 · teaching slide · id `ch14:change-request`*

Two requests arrive together. A phone app, `RemoteApp`, must start movies too, so the six steps are copied. And a `SoundBar` replaces the Amplifier: same job, different method names.

Now look at the copied client. `screen.down()` was lost in the copy, and it still compiles. The movie plays on the wall.

**On the board:**

| Amplifier (old) | SoundBar (new) |
|---|---|
| `on()` | `powerOn()` |
| `setVolume(v)` | `setLevel(v)` |
| `off()` | `powerOff()` |

```
// RemoteApp, copied from MovieNight
lights.dim(10);
projector.on();        // screen.down() lostamp.on();
amp.setVolume(5);
player.play("Inception");
```

**Worked example.**

Three problems: the steps are duplicated in each client, one replaced class means editing every client, and a missing step or a wrong order goes unnoticed. With 10 clients, replacing one class means editing 10 clients.

**Remember:** Copies drift apart, and every change spreads to every client.

#### What went wrong: 10 dependencies for 2 clients

*Label: The problem · Chapter 14, slide 6 of 46 · teaching slide · id `ch14:problem-figure`*

Draw the dependencies and the damage is easy to see: each client has an arrow to each of the five classes.

Four things went wrong: **tight coupling** (each client names all five classes), **duplicated knowledge** of the steps, **changes that spread** to every client, and a subsystem that is **hard to use**.

Three principles point at the cure: encapsulate what varies (the classes inside the subsystem), strive for loose coupling (clients should depend on as few classes as possible), and Least Knowledge (later in this chapter). Keep the subsystem as it is, and add one simple entry point.

**Interactive model (described, since it runs only in the app):** Static UML (slide 6, before): MovieNight and RemoteApp each have 5 arrows to Lights, Screen, Projector, Amplifier, Player (10 total).

**Remember:** Two clients and five classes give 10 dependencies. The cure is one entry point, not a new subsystem.

### 14.2 The redesign

#### One entry point: clients talk only to the facade

*Label: The redesign · Chapter 14, slide 7 of 46 · teaching slide · id `ch14:facade-diagram`*

Put one class between the clients and the subsystem. Each client now has a single arrow. The facade has the five arrows instead, so the knowledge of the steps and their order lives in one place.

The subsystem does not change, and it knows nothing about the facade: the arrows only go down. Flip the select to compare with the old picture.

**Interactive model (described, since it runs only in the app):** UML (slide 6) with a Before/After select: after, each client has one arrow to HomeTheaterFacade, which has 5 arrows to the subsystem classes; arrows only go down. Original slide image below.

**Remember:** The facade takes over the five dependencies; each client keeps one, and the subsystem is untouched.

#### The facade class

*Label: The redesign · Chapter 14, slide 8 of 46 · teaching slide · id `ch14:facade-code`*

The facade holds the subsystem objects (lines 2 to 6) and has one method per client goal, named after **what** the client wants, not how it is done (line 8).

It adds no new feature: the subsystem still does all of the real work. It may add a little work of its own: line 13 picks a default volume, so the client does not have to.

Here the facade creates its parts. Head First, and questions that say "with a constructor", pass them in instead. Switch the version to see it.

**Interactive model (described, since it runs only in the app):** A select shows HomeTheaterFacade two ways: creating its five parts in field initializers (lecture), or receiving them in a constructor (Head First, practice final Q10a).

**Remember:** watchMovie() calls the five classes in the right order. The facade forwards; it adds no new feature.

#### The client is now simple

*Label: The redesign · Chapter 14, slide 9 of 46 · teaching slide · id `ch14:client-simple`*

Line 3: the client knows one class. Lines 5 and 6: one call for each thing it wants to do. The output on the right comes from running it.

Count the difference. Before: 5 classes and 11 method calls for a full movie night. After: 1 class and 2 calls. The client also got a correct shut-down order for free.

**On the board:**

```
public class MovieNight {
    public static void main(String[] args) {
        HomeTheaterFacade theater = new HomeTheaterFacade();
        theater.watchMovie("Inception");        theater.endMovie();    }
}
```

```
Lights dimmed to 10%
Screen down
Projector on
Amplifier on
Volume set to 5
Playing Inception
Player stopped
Amplifier off
Projector off
Screen up
Lights on
```

**Remember:** Before: 5 classes, 11 calls. After: 1 class, 2 calls, same output.

#### Payoff: replacing the amplifier

*Label: The redesign · Chapter 14, slide 10 of 46 · teaching slide · id `ch14:payoff`*

Run the same change request again, this time with the facade. Only the facade changes: one field and three calls.

Clients keep calling `watchMovie(...)`, and a new client like RemoteApp cannot lose `screen.down()` because it never writes the steps.

Be honest about it: the facade itself was edited, so it is not closed for modification. But one class changes, not every client.

**Interactive model (described, since it runs only in the app):** A select shows the four changed lines in HomeTheaterFacade for SoundBar (bar field, powerOn, setLevel(5), powerOff) and a table: only the facade (4 lines) and the new SoundBar class change.

**Remember:** Replacing a subsystem class edits the facade (4 lines), never the clients.

#### Quick check: Coupling

*Label: Check · Coupling · Chapter 14, slide 11 of 46 · quick check · id `ch14:check-coupling`*

**Question:** [Facade] The client becomes more dependent on subsystem classes.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** The client depends on one facade instead of many classes, so it is less dependent. That is the point of the pattern.

**Why not the others:**
- A: It is the opposite: coupling goes down, from five classes to one.

**Hint:** Count the classes the client names.

*Source: Past exam: FC1 (a), in swe316-past-questions.md*

#### Quick check: The redesign

*Label: Check · The redesign · Chapter 14, slide 12 of 46 · quick check · id `ch14:check-soundbar`*

**Question:** With the facade in place, the Amplifier is replaced by a SoundBar. Which classes change?

- **A.** MovieNight and RemoteApp
- **B.** HomeTheaterFacade (4 lines), plus the new SoundBar class  (correct)
- **C.** Every subsystem class
- **D.** None: the facade is closed for modification

**Answer:** B. HomeTheaterFacade (4 lines), plus the new SoundBar class

**Why:** Only the facade changes, plus the new SoundBar class. No client changes.

**Why not the others:**
- A: The clients only call watchMovie(), which did not change.
- C: Lights, Screen, Projector and Player are untouched.
- D: The facade itself is edited, so it is not closed for modification.

**Hint:** Who calls amp.on() now?

*Source: Generated: Ch14 slides (Lecture-14 - Facade Design Pattern.pptx), slides 9 and 26 (self-check 2)*

#### Practice from the book

*Label: Practice · The redesign · Chapter 14, slide 13 of 46 · practice launcher · id `ch14:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW14-PF10a.

### 14.3 The pattern

#### The intent, word for word

*Label: The pattern · Chapter 14, slide 14 of 46 · teaching slide · id `ch14:intent-roles`*

**Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.**

"Facade" is French for the front of a building: one simple face hiding what is behind it. The key word is **unified**: one interface for the whole set. Read the intent phrase by phrase:

**On the board:**

| Intent phrase | Home theater |
|---|---|
| unified interface | one class for everything: HomeTheaterFacade |
| a set of interfaces in a subsystem | Lights, Screen, Projector, Amplifier, Player |
| higher-level interface | watchMovie(...) instead of amp.setVolume(5) |
| easier to use | one call replaces six, in the right order |

**Remember:** The subsystem is not removed or replaced: the facade is just a simpler way in.

#### Quick check: Purpose

*Label: Check · Purpose · Chapter 14, slide 15 of 46 · quick check · id `ch14:check-purpose`*

**Question:** What is the main purpose of the Facade pattern?

- **A.** To add new functionality to existing classes
- **B.** To simplify the interface to a complex system  (correct)
- **C.** To allow multiple inheritance
- **D.** To convert one interface to another

**Answer:** B. To simplify the interface to a complex system

**Why:** Facade gives a higher-level, simpler interface to a subsystem.

**Why not the others:**
- A: That describes Decorator.
- C: Facade is not about inheritance; this is not a pattern at all.
- D: That describes Adapter, the usual confusion.

**Hint:** Think of one front door for many rooms.

*Source: Past exam: FC1 (d), in swe316-past-questions.md*

#### When to use a facade

*Label: The pattern · Chapter 14, slide 16 of 46 · teaching slide · id `ch14:applicability`*

GoF names three situations. The third is the one students miss: in a layered system, each layer can have a facade as its single entry point, so layers depend on each other only through facades.

**On the board:**

| Use Facade when | Home theater |
|---|---|
| You want a simple interface to a complex subsystem, good enough for most clients | Most clients only want to watch a movie |
| There are many dependencies between clients and the subsystem's classes | Each client used five classes; now each uses just the facade |
| You want to layer your subsystems: a facade is the entry point to each layer | A smart-home layer could reach the theater only through its facade |

**Worked example.**

The same idea helps reuse: if a part of one system (say a filter made of several classes) is needed in another system, a facade in front of it gives the other system one class to use.

**Remember:** Simple interface, many dependencies, layering.

#### The structure

*Label: The pattern · Chapter 14, slide 17 of 46 · teaching slide · id `ch14:class-diagram`*

Here is the GoF structure. The Client has one arrow, to the Facade. The Facade has arrows into the subsystem classes, which may also be linked to each other (the plain lines): they are a real subsystem, not five strangers.

Look for an arrow coming back to the facade. There is none. Switch the names to map the roles onto the home theater: Client is MovieNight (and RemoteApp), Facade is HomeTheaterFacade, the subsystem classes are the five devices.

**Interactive model (described, since it runs only in the app):** Facade structure (slide 12) with a Names select: GoF view has Client -> Facade -> three of five unnamed subsystem boxes, with plain lines linking the subsystem boxes to each other; home theater view names MovieNight, HomeTheaterFacade (watchMovie, endMovie) and the five devices. No arrows back to the facade.

**Remember:** Arrows go one way: the facade knows the subsystem, the subsystem does not know the facade.

#### Participants: who does what

*Label: The pattern · Chapter 14, slide 18 of 46 · teaching slide · id `ch14:participants`*

GoF lists just two participants. The client is not one of them, but it is who the facade is for.

The last responsibility of the subsystem classes is the one exams ask about: they keep **no reference** to the facade.

**On the board:**

| Participant | Responsibility |
|---|---|
| **Facade** HomeTheaterFacade | Knows which subsystem classes are responsible for a request. Delegates client requests to the appropriate subsystem objects. |
| **Subsystem classes** Lights, Screen, Projector, Amplifier, Player | Implement the subsystem's functionality. Handle work assigned by the Facade. Have no knowledge of the facade: they keep no reference to it. |

**Remember:** Facade knows and delegates; subsystem classes do the work and do not know the facade.

#### Quick check: Participants

*Label: Check · Participants · Chapter 14, slide 19 of 46 · quick check · id `ch14:check-no-reference`*

**Question:** [Facade] Subsystem classes keep a reference to the facade so they can report back to it.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** Subsystem classes have no knowledge of the facade and keep no reference to it. Arrows go one way.

**Why not the others:**
- A: That would describe a Mediator, where colleagues know their mediator. A subsystem does not know its facade.

**Hint:** Which way do the arrows point?

*Source: Generated: Ch14 slides (Lecture-14 - Facade Design Pattern.pptx), slides 14 and 26 (self-check 3)*

#### Collaborations: one call in, several out

*Label: The pattern · Chapter 14, slide 20 of 46 · teaching slide · id `ch14:collaborations`*

Clients send requests to the facade and do not touch subsystem objects. The facade forwards each request, and may translate it to fit the subsystem: `setVolume(5)` is such a translation, since the client never asked for a volume. Subsystem objects do the work and never call the facade.

Step through the calls.

**Step through** (4 steps):
1. Shows: **The client** makes one call: `theater.watchMovie("Inception")`. That is all the client ever does.
2. Shows: **The facade** calls `lights.dim(10)`, then the screen and projector (left out to keep the picture small). The facade knows the order.
3. Shows: It calls `amp.on()` and `amp.setVolume(5)`. The volume is the facade's own small addition: a translation of the request.
4. Shows: Last, `player.play("Inception")`. No arrow goes back to the facade. Subsystem objects never call the facade.

**Interactive model (described, since it runs only in the app):** Sequence diagram plus 4-step player: client -> theater.watchMovie("Inception"); theater -> lights.dim(10) (screen, projector omitted); theater -> amp.on(), amp.setVolume(5); theater -> player.play("Inception"). No calls back to the facade.

**Remember:** The facade forwards and may translate requests; subsystem objects never call it.

#### You have already used a facade

*Label: The pattern · Chapter 14, slide 21 of 46 · teaching slide · id `ch14:compiler`*

How do you use a compiler? You call it once. Inside are a scanner, a parser, program-tree classes and code generators, and most clients never touch them. The compiler class with its single `Compile()` is a facade.

Other facades you use: **SLF4J** (the Simple Logging Facade for Java, one logging API in front of several libraries) and `java.net.URL.openStream()`, which hides the connection, the protocol and the headers.

**Interactive model (described, since it runs only in the app):** Role table: Facade = Compiler with Compile(); subsystem = Scanner, Parser, ProgramNode, ProgramNodeBuilder, code generators; client = your program or IDE. GoF figure image below.

**Worked example.**

Too simple to be a pattern? What makes it one is the thinking behind it: encapsulate what varies, loose coupling and Least Knowledge, applied to whole layers of large systems.

**Remember:** Compiler = facade; scanner, parser, code generators = subsystem; your IDE = client.

#### Consequences: benefits and liabilities

*Label: The pattern · Chapter 14, slide 22 of 46 · teaching slide · id `ch14:consequences`*

"Does not hide the subsystem" is the benefit that surprises students: the facade is optional, so clients can choose simplicity or full control.

The biggest liability is a facade that keeps growing until it does everything. Split it into several facades when that happens.

**On the board:**

| Benefits | Liabilities |
|---|---|
| **Shields clients:** fewer objects to deal with | **Can become a god class:** hard to change |
| **Weak coupling:** subsystem classes can change without affecting clients | **Less control:** watchMovie always picks the same volume |
| **Does not hide the subsystem:** clients that need more can use its classes | **Coupled to the subsystem:** its changes can still edit the facade |
| **Supports layering:** layers meet only through facades | **One more class:** little value for a small subsystem |

**Remember:** Weak coupling is the headline benefit; a growing god class is the biggest risk.

#### Practice from the book

*Label: Practice · The pattern · Chapter 14, slide 23 of 46 · practice launcher · id `ch14:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW14-FC1d.

### 14.4 Design choices

#### Should clients still reach the subsystem?

*Label: Design choices · Chapter 14, slide 24 of 46 · teaching slide · id `ch14:hide-subsystem`*

GoF treats both answers as valid. **A. Public subsystem classes**: advanced clients keep full control, but clients can bypass the facade. **B. Package-private classes** (no `public`): the compiler enforces the facade, but the facade must offer all that clients need.

Put the subsystem and the facade in package `theater` and make only the facade public. A client in package `app` that skips the facade no longer compiles.

**Interactive model (described, since it runs only in the app):** A select: A public subsystem classes (client may new Player()); B package-private (compile error outside package theater); the javac error text "Player is not public in theater; cannot be accessed from outside package".

**Worked example.**

To reduce coupling further, make the facade abstract, or an interface, with a concrete class for each implementation of the subsystem. Clients then depend only on the abstraction.

**Remember:** Public: flexible but bypassable. Package-private: enforced, but the facade must offer everything.

#### Quick check: Applicability

*Label: Check · Applicability · Chapter 14, slide 25 of 46 · quick check · id `ch14:check-filters`*

**Question:** Assume you have implemented a new system using pipe and filter architecture, where each filter is comprised of multiple classes. You realize that you might be needing some of the filters in a different system. Which design pattern would you use to help you reuse it?

- **A.** Decorator
- **B.** Factory method
- **C.** Facade  (correct)
- **D.** Observer

**Answer:** C. Facade

**Why:** Facade. Each filter is several classes; a facade in front of each gives the other system one simple class per filter instead of reaching into all of them.

**Why not the others:**
- A: Decorator adds responsibilities to one object.
- B: Factory Method decides which class to instantiate.
- D: Observer notifies dependents of a change.

**Hint:** Many classes, one simple way in.

*Source: Past exam: FC5 (a), in swe316-past-questions.md*

#### Practice from the book

*Label: Practice · Design choices · Chapter 14, slide 26 of 46 · practice launcher · id `ch14:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW14-FC5a.

### 14.5 Related patterns

#### Facade vs Adapter vs Decorator vs Command

*Label: Related patterns · Chapter 14, slide 27 of 46 · teaching slide · id `ch14:compare`*

All of these wrappers look alike in code: an object holds other objects and delegates to them. What differs is the **intent**. Switch between them and read the line under the code.

Singleton is often used *with* a facade: one facade object is usually enough.

**Interactive model (described, since it runs only in the app):** A select shows four wrappers with their intent: Facade (HomeTheaterFacade, many objects, simpler interface), Adapter (SoundBarAdapter implements Amplifier, converts one interface), Decorator (SubtitledPlayer, same interface, adds a responsibility), Command (WatchMovieCommand, request as object).

**Remember:** Facade simplifies many, Adapter converts one, Decorator adds to one, Command turns a request into an object.

#### Quick check: Related patterns

*Label: Check · Related patterns · Chapter 14, slide 28 of 46 · quick check · id `ch14:check-facade-adapter`*

**Question:** A class wraps ten legacy classes and offers two methods so new code can use them easily. Which pattern is it?

- **A.** Adapter
- **B.** Decorator
- **C.** Facade  (correct)
- **D.** Singleton

**Answer:** C. Facade

**Why:** Many objects behind one simpler interface is Facade.

**Why not the others:**
- A: Adapter converts one interface to another expected one.
- B: Decorator adds responsibilities and keeps the interface.
- D: Singleton limits instances.

**Hint:** How many objects does it wrap, and why?

*Source: Generated: Ch14 slides (Lecture-14 - Facade Design Pattern.pptx), slide 20*

#### Practice from the book

*Label: Practice · Related patterns · Chapter 14, slide 29 of 46 · practice launcher · id `ch14:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW14-PQ1ef.

### 14.6 Least Knowledge

#### The principle: talk only to your immediate friends

*Label: Least Knowledge · Chapter 14, slide 30 of 46 · teaching slide · id `ch14:least-knowledge`*

A facade cured one kind of coupling: a client that knows too many classes. The **Principle of Least Knowledge**, also called the **Law of Demeter**, states the cure as a rule: **talk only to your immediate friends.** Its goal: few classes coupled together, so that changes do not cascade.

Only call methods that belong to:

1. the **object itself**
2. a **parameter** of the method
3. an object the method **creates**
4. a **component** of the object (HAS-A)

**On the board:**

```
public class Car {
    private Engine engine = new Engine();

    public void start(Key key) {
        Doors doors = new Doors();
        boolean ok = key.turns();        if (ok) {
            engine.start();            updateDashboard();            doors.lock();        }
    }
    private void updateDashboard() { ... }
}
```

**Worked example.**

Each highlighted call in Car matches one rule: `key.turns()` a parameter, `engine.start()` a component, `updateDashboard()` the object itself, `doors.lock()` an object the method created.

**Remember:** Allowed friends: the object itself, its parameters, objects it creates, its components.

#### Pick a call: friend or stranger?

*Label: Least Knowledge · Chapter 14, slide 31 of 46 · teaching slide · id `ch14:friends`*

Test the rule yourself. Pick a call, and the model highlights it in the code and lights up the friend it belongs to, if any.

The last three calls come from a weather app. Each is one link of a chain. Notice which link turns into a stranger.

**Interactive model (described, since it runs only in the app):** A select of calls with the matching Least Knowledge rule: key.turns() parameter, engine.start() component, updateDashboard() object itself, doors.lock() created object, station.getThermometer() component, .getTemperature() and .getCelsius() not allowed (called on returned objects).

**Worked example.**

The rule is a guideline. Head First points out that `System.out.println()` breaks it, and calls to everyday library classes are normally accepted.

**Remember:** Rule of thumb: do not call methods on objects returned from other methods.

#### Breaking the principle: how many classes?

*Label: Least Knowledge · Chapter 14, slide 32 of 46 · teaching slide · id `ch14:weather-violation`*

How many classes does `station.getThermometer().getTemperature().getCelsius()` involve? Most students say one or two.

Written as three statements, each talks to a different object: a Station, the Thermometer it returned, then the Temperature. The answer is **4 classes**, including the caller. If Thermometer or Temperature changes, WeatherApp can break, though it has no field of those types.

Flip to the fix: Station gets `getTemperature()` and Thermometer gets `getCelsius()`. Station must not just call `thermometer.getTemperature().getCelsius()`, or the violation moves one class down.

**Interactive model (described, since it runs only in the app):** UML (slides 23, 24) with a Violation/Fix select: violation has red arrows 1, 2, 3 from WeatherApp to Station, Thermometer, Temperature (4 classes involved); fix has one arrow to Station.getTemperature(), Thermometer.getCelsius() added.

**Remember:** One chained line made the caller depend on 3 other classes; wrapper methods bring it back to 1.

#### Draw it: the CarApp detailed class diagram

*Label: Least Knowledge · Chapter 14, slide 33 of 46 · teaching slide · id `ch14:violation`*

A past exam gives this code and asks you to **draw a detailed class diagram (showing methods)** that shows the violation:

```
public class CarApp {
    private Car car;
    public float getFuelLevel() {
        return car.getEngine().getFuelInjector()                  .readFuelLevel();    }
}
```

Draw the chain with each class's field and the method used. Then add the extra dependencies, from CarApp to Engine and to FuelInjector, dashed. Those are the violation.

**Interactive model (described, since it runs only in the app):** Detailed class diagram for past exam FC2 with a Violation/Fix select: CarApp(-car:Car,+getFuelLevel():float) -> Car(-engine:Engine,+getEngine():Engine) -> Engine(-fuelInjector,+getFuelInjector():FuelInjector) -> FuelInjector(-fuelLevel:float,+readFuelLevel():float); red dashed extra dependencies CarApp->Engine and CarApp->FuelInjector; fix adds readFuelLevel() to Car and Engine.

**Remember:** Solid chain = who owns whom; red dashed arrows from CarApp to Engine and FuelInjector = the violation.

#### The fix: car.readFuelLevel()

*Label: Least Knowledge · Chapter 14, slide 34 of 46 · teaching slide · id `ch14:fix`*

The cure is a wrapper method. Car gets `readFuelLevel()` and asks its own component; Engine does the same. CarApp talks only to Car, Car to Engine, Engine to FuelInjector. Each class speaks only to its immediate friend, so a change deep inside no longer reaches CarApp. Pick "Fix" in the diagram on the previous slide to see it drawn.

**On the board:**

```
// violation: talks to strangers
return car.getEngine()
          .getFuelInjector()
          .readFuelLevel();

// fix: talks only to its friend
return car.readFuelLevel();
// new in Car
public float readFuelLevel() {
    return engine.readFuelLevel();
}
// new in Engine
public float readFuelLevel() {
    return fuelInjector.readFuelLevel();
}
```

**Worked example.**

A facade applies the same idea to a whole subsystem: the client's only friend is the facade. Adding `getPlayer()` to HomeTheaterFacade would break the rule again, since clients would write `theater.getPlayer().play(...)`. Add a facade method such as `pause()` instead.

**Remember:** Fix: return car.readFuelLevel(); Car (and Engine) get wrapper methods.

#### Quick check: Law of Demeter

*Label: Check · Law of Demeter · Chapter 14, slide 35 of 46 · quick check · id `ch14:check-demeter`*

**Question:** Which call inside `CarApp` violates the Principle of Least Knowledge?

- **A.** car.readFuelLevel()
- **B.** car.getEngine() .getFuelInjector() .readFuelLevel()  (correct)
- **C.** new Car().start()
- **D.** this.log("start")

**Answer:** B. car.getEngine() .getFuelInjector() .readFuelLevel()

**Why:** It calls methods on objects returned from other calls (Engine, FuelInjector), which are not friends.

**Why not the others:**
- A: Car is a component: a friend.
- C: An object the method creates is a friend.
- D: The object itself is a friend.

**Hint:** Look for a chain of dots through returned objects.

*Source: Generated: Ch14 slides (Lecture-14 - Facade Design Pattern.pptx), slides 22 to 24*

#### Draw it again: the weather station

*Label: Least Knowledge · Chapter 14, slide 36 of 46 · teaching slide · id `ch14:weather-station`*

Another past exam, same shape, but it asks for **ALL attributes, methods and links**:

```
public float getTemp() {
    return station.getThermometer().getTemperature();}
```

The class holding `getTemp()` is the Application; it owns a `station`. Draw Application, WeatherStation and Thermometer with their attributes and methods, the two solid links, and the extra link from Application to Thermometer. Then flip to the fix: `station.getTemperature()`.

**Interactive model (described, since it runs only in the app):** Detailed class diagram for past exam FC6 with a Violation/Fix select: Application(-station:WeatherStation,+getTemp():float) -> WeatherStation(-thermometer:Thermometer,+getThermometer():Thermometer) -> Thermometer(-temperature:float,+getTemperature():float); red dashed extra link Application->Thermometer; fix adds WeatherStation.getTemperature().

**Remember:** Application only owns a station; the call through it adds an extra link to Thermometer.

#### Depend on as few classes as possible

*Label: Least Knowledge · Chapter 14, slide 37 of 46 · teaching slide · id `ch14:few-classes`*

Look at ShopApp. Every call is on an object it created itself, so each single call passes the four-friends test. Yet the official answer says ShopApp violates the **Principle of Least Knowledge**. Why?

Go back to the principle's goal: few classes coupled together, so clients **depend on as few classes as possible** and talk only to their immediate friends. ShopApp talks to three subsystem classes and must know their methods and the order to call them, exactly like MovieNight with its five devices. A facade gives it one friend.

**Interactive model (described, since it runs only in the app):** A select: ShopApp creating Inventory, Payment, Shipping and calling reserve, charge, schedule (Least Knowledge violation per the practice key: depends on three subsystem classes and their order), and the OrderFacade.placeOrder fix with one client call.

**Remember:** On the exam, "client talks to many subsystem classes" is a Least Knowledge violation, and Facade is the fix.

#### The trade-off: more wrapper methods

*Label: Least Knowledge · Chapter 14, slide 38 of 46 · teaching slide · id `ch14:trade-off`*

Nothing comes free. The **benefit**: fewer classes are coupled, so changes do not cascade.

The **cost**, which Head First points out: more wrapper methods to write and maintain. The weather fix needed two new ones, the CarApp fix two more. Classes get bigger, and a call may pass through several small methods.

A facade pays a similar price: it can grow into a god class, and it is still coupled to the subsystem.

**On the board:**

|   | Chained calls | Wrapper methods |
|---|---|---|
| Caller depends on | 4 classes | 1 class |
| A change in Temperature | can break WeatherApp | stays inside Thermometer |
| Extra code | none | 2 new methods |

**Remember:** Least Knowledge trades fewer dependencies for more small wrapper methods.

#### Quick check: Least Knowledge

*Label: Check · Least Knowledge · Chapter 14, slide 39 of 46 · quick check · id `ch14:check-benefit`*

**Question:** What is a key benefit of adhering to the Principle of Least Knowledge in software design?

- **A.** Improves runtime performance by minimizing method calls
- **B.** Reduces coupling between classes  (correct)
- **C.** Promotes the Single Responsibility Principle
- **D.** Reduces the lines of code in a class, making it more cohesive

**Answer:** B. Reduces coupling between classes

**Why:** A class talks only to its immediate friends, so a change deep inside another class's structure does not ripple to it.

**Why not the others:**
- A: The opposite: wrapper methods add calls.
- C: That is a different principle.
- D: Wrapper methods add lines, not remove them.

**Hint:** What does the principle cost, and what does it buy?

*Source: Past exam: FC5 (b), in swe316-past-questions.md*

#### Practice from the book

*Label: Practice · Least Knowledge · Chapter 14, slide 40 of 46 · practice launcher · id `ch14:practice-s6`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW14-FC2.

### 14.7 Review

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 14, slide 41 of 46 · quick check · id `ch14:check-shopapp`*

**Question:** ```
public class ShopApp {
    public static void main(String[] args) {
        Inventory inventory = new Inventory();
        Payment payment = new Payment();
        Shipping shipping = new Shipping();
        inventory.reserve("Laptop");
        payment.charge("4111-1111", 3500);
        shipping.schedule("Laptop", "Dhahran");
    }
}
``` This client violates the following principle:

- **A.** Single Responsibility
- **B.** Least Knowledge  (correct)
- **C.** Hollywood Principle

**Answer:** B. Least Knowledge

**Why:** Least Knowledge. The client talks to three subsystem classes and has to know their methods and the order to call them, so it is tightly coupled to the subsystem.

**Why not the others:**
- A: ShopApp has one job, placing an order.
- C: The Hollywood Principle is about high-level components calling low-level ones (Template Method).

**Hint:** How many classes does the client depend on?

*Source: Practice exam: practice quiz (Term 251), question 5 (a)*

#### Explain Facade in your own words

*Label: Recap · Chapter 14, slide 42 of 46 · teaching slide · id `ch14:story-recap`*

First, say it in your own words (the tutor can check): what trouble does Facade solve, who knows whom, what does it not do, and what principle stands behind it?

Then compare with the chain:

1. Every client knew five classes and the order of six calls; copies drifted and every change spread. So a **facade** stands in front, with one method per client goal.
2. It has a name: a **unified, higher-level interface**. The facade delegates; subsystem classes do the work and keep no reference to it. It does not hide the subsystem unless you make it package-private.
3. Wrappers look alike, so tell them apart by **intent**: Facade simplifies, Adapter converts, Decorator adds, Command objectifies a request.
4. Behind it: **Least Knowledge**. Talk only to the object itself, parameters, created objects and components. A chain like `car.getEngine()...` becomes `car.readFuelLevel()`, at the cost of wrapper methods.

**Next** is a different problem: Command is not about simplifying a subsystem, but about turning a request itself into an object.

**Remember:** Facade hides complexity behind one entry point; Least Knowledge keeps every class talking to friends only.

#### Chapter 14 on one page

*Label: Summary · Chapter 14, slide 43 of 46 · teaching slide · id `ch14:summary`*

**On the board:**

| Topic | Remember |
|---|---|
| Intent | Unified interface to a set of interfaces in a subsystem; higher-level, easier to use |
| Participants | Facade (knows, delegates); subsystem classes (work, no reference to the facade) |
| Code | Fields (or a constructor) for the parts; one method per goal, calls in order |
| Benefits | Shields clients, weak coupling, does not hide the subsystem, layering |
| Liabilities | God class, less control, coupled to the subsystem, one more class |
| Versus | Adapter converts, Decorator adds, Command objectifies a request, Facade simplifies |
| Least Knowledge | Self, parameters, created objects, components; no calls on returned objects |
| Draw and fix | Chain + red dashed extra links; car.readFuelLevel(); cost: wrapper methods |

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 14, slide 44 of 46 · teaching slide · id `ch14:concept-index`*

Each idea has one home slide.

**On the board:**

| Idea | Home slide |
|---|---|
| Why the client-does-everything design fails | What went wrong: 10 dependencies for 2 clients |
| Facade code, with a constructor | The facade class |
| Payoff of a replaced class | Payoff: replacing the amplifier |
| Intent | The intent, word for word |
| Structure, participants | The structure / Participants: who does what |
| Benefits and liabilities | Consequences: benefits and liabilities |
| Hiding the subsystem | Should clients still reach the subsystem? |
| Look-alike patterns | Facade vs Adapter vs Decorator vs Command |
| The four friends | The principle: talk only to your immediate friends |
| Drawing a violation | Draw it: the CarApp detailed class diagram |
| Cost of the fix | The trade-off: more wrapper methods |

#### Practice from the book

*Label: Practice · Review · Chapter 14, slide 45 of 46 · practice launcher · id `ch14:practice-s7`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW14-PF2c.

#### Finish

*Chapter 14, slide 46 of 46 · finish slide · id `ch14:finish`*

## Chapter 15: Command Pattern

**Scope:** Command pattern (switch and light example): the switch glued to one light, the if-else change request and what went wrong; the redesign with the Command interface, LightOnCommand, Switch as invoker and main as client; the garage door payoff (Open-Closed); intent, structure, participants, collaborations, applicability; Swing JButton and ActionListener as Command; undo with a history stack, RemoteControl with slots and lastCommand, FanHighCommand saved state and the pushed-twice pitfall; MacroCommand; benefits, liabilities, design decisions (lambda, NoCommand) and look-alikes (Strategy, Composite, Facade).

*Reading: Lecture 15 slides (Command Design Pattern); GoF Design Patterns p. 233; Head First Design Patterns, Chapter 6 · 42 slides in the deck (8 quick checks), 19 book questions, sections: 0. Overview, 1. The problem, 2. The redesign, 3. The pattern, 4. Where you used it, 5. Undo and macros, 6. Trade-offs, 7. Review*

**Key points of the chapter:**
- Intent: **encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.** Also known as Action, Transaction.
- Roles: **Client** (Main: creates the concrete command and sets its receiver), **Invoker** (Switch: stores the command, calls execute()), **Command** (interface with execute()), **ConcreteCommand** (LightOnCommand: binds a receiver to an action), **Receiver** (Light: does the work).
- The headline benefit: it decouples the **invoker from the receiver**. The invoker never knows the receiver; only the concrete command does.
- A new device or action = new command classes; Switch, the devices and the old commands do not change (Open-Closed).
- Undo: Command gets undo() (the opposite action); the invoker remembers the last command (lastCommand) or keeps a history stack. Undo may need saved state (prevSpeed), saved in execute() before the change.
- MacroCommand: a command made of commands; execute() runs them in order, undo() undoes them in reverse order.
- Swing: JButton = Invoker, ActionListener = Command (actionPerformed = execute), MyActionListener = ConcreteCommand, TextField = Receiver.
- Liabilities: many small classes, undo can be hard, harder to follow, stored state needs care.

### 15.0 Overview

#### Command: a switch that never knows what it switches on

*Label: SWE 316 · Chapter 15 · Chapter 15, slide 1 of 42 · title slide · id `ch15:start`*

A wall switch has two actions: flip up and flip down. Our first `Switch` class holds a `Light` and calls `light.turnOn()` itself. Then the same switch must also drive a fan (`start()`) or a garage door (`open()`), and every new device means opening Switch and editing it again. How can one switch trigger any action without knowing what it acts on?

Where we end up: the switch holds two small **command objects** and only ever calls `execute()` on them. Each command knows one device and one action. In use: `new Switch(new LightOnCommand(lamp), new LightOffCommand(lamp))`, then `s.flipUp()` prints `Light is on`.

By the end you will be able to name the five roles in any code (a switch, a Swing button, a remote control), write a concrete command with undo, a remote control and a macro command, and answer questions on its roles and its purpose.

#### One flip, three objects

*Label: The whole pattern as one story · Chapter 15, slide 2 of 42 · teaching slide · id `ch15:journey`*

The **client** (`main`) sets things up once. It creates the lamp, wraps the request "turn the lamp on" in a `LightOnCommand` object, and hands that object to the switch.

Later the user flips the switch. The switch is the **invoker**: it calls `execute()` on the command it holds, nothing more. The command is a **concrete command**: it holds the lamp and calls `lamp.turnOn()`. The lamp is the **receiver**, the object that does the real work. **Command** is the interface every command shares.

**Interactive model (described, since it runs only in the app):** Static flow figure: the client creates LightOnCommand(lamp) and gives it to s : Switch (set-up); on flipUp() the switch (Invoker) calls execute() on LightOnCommand (ConcreteCommand), which calls turnOn() on lamp : Light (Receiver).

**Remember:** The switch talks to a command, the command talks to the light, and the switch and the light never meet.

#### The final product, in use

*Label: The whole pattern as one story · Chapter 15, slide 3 of 42 · teaching slide · id `ch15:final-use`*

Here is the client code the chapter builds toward. Two switches, one class.

Lines 4 and 6: each switch gets two commands, one for up and one for down. `s1` controls the lamp and `s2` the fan, yet `Switch` is the same class with no device names in it.

Lines 8 to 10 print:

```
Light is on
Fan speed HIGH
Light is off
```

Now let's dive deep, starting with the obvious design and why it breaks.

**On the board:**

```
Light lamp = new Light();
Fan fan = new Fan();

Switch s1 = new Switch(new LightOnCommand(lamp),                       new LightOffCommand(lamp));Switch s2 = new Switch(new FanOnCommand(fan),                       new FanOffCommand(fan));s1.flipUp();
s2.flipUp();
s1.flipDown();
```

**Remember:** The client builds commands and hands them to switches; the switch just calls execute().

### 15.1 The problem

#### First attempt: the switch knows the light

*Label: The problem · Chapter 15, slide 4 of 42 · teaching slide · id `ch15:first-attempt`*

This is the code most of us would write first, and it works: `flipUp()` prints `Light is on` and `flipDown()` prints `Light is off`.

Look at what the switch knows. Line 2: it names the concrete `Light` class. Lines 8 and 11: the switch itself decides *which* method runs on *which* device. It is a switch that came glued to one bulb.

**On the board:**

```
public class Switch {
    private final Light light;
    public Switch(Light light) {
        this.light = light;
    }
    public void flipUp() {
        light.turnOn();    }
    public void flipDown() {
        light.turnOff();    }
}
```

**Worked example.**

Think about it before you go on: the same switch must now control a fan or a garage door. What would you change?

**Remember:** The first Switch holds a Light and calls turnOn() and turnOff() itself.

#### A change request: one switch for any device

*Label: The problem · Chapter 15, slide 5 of 42 · teaching slide · id `ch15:change-request`*

The new requirement: one `Switch` class for a light, a fan or a garage door. The usual quick fix is a device name and an if-else chain. It compiles and it runs, but three things hurt.

First, Switch keeps growing: every new device is another field and another branch in two methods. Second, it is easy to get wrong: `new Switch("Fan", ...)` with a capital F compiles and silently does nothing. Third, a request for undo is coming. Where would that go? Into yet another if-else chain.

**On the board:**

```
public class Switch {
    private final String device;  // "light", "fan", "door"    private Light light;    private Fan fan;    private GarageDoor door;    // the constructor sets all four fields

    public void flipUp() {
        if (device.equals("light"))     light.turnOn();        else if (device.equals("fan"))  fan.start();        else if (device.equals("door")) door.open();    }
    public void flipDown() { /* the same chain again */ }
}
```

**Remember:** The if-else switch must be edited for every device, fails silently on a typo, and has nowhere good to put undo.

#### What went wrong

*Label: The problem · Chapter 15, slide 6 of 42 · teaching slide · id `ch15:what-went-wrong`*

Four problems, and the third one is new in this chapter.

1. **Tight coupling.** Switch names every device class and its methods.
2. **Not open for extension.** A new device means editing Switch, which breaks the Open-Closed Principle.
3. **A request is not a thing.** A method call happens and is gone: there is nothing to store, queue or undo.
4. **Fragile.** A typo in a device name compiles and does nothing.

**On the board:**

| Principle | Applied to the switch |
|---|---|

**Encapsulate what varies** | What varies is what each flip does. |

**Program to an interface** | The switch should know one interface, not every device. |

**Open-Closed** | Add devices without editing the switch. |

So the idea of this chapter is: **turn each request into an object.** The switch only says "execute", and never knows what happens.

**Remember:** So far: the switch is coupled to every device. The fix: make each request an object the switch can call without knowing what it does.

### 15.2 The redesign

#### The request becomes an object

*Label: The redesign · Chapter 15, slide 7 of 42 · teaching slide · id `ch15:before-after`*

Pick **After** in the figure. A small object now sits between the switch and each device. `LightOnCommand` knows the light and knows that "on" means `turnOn()`. `FanOnCommand` knows the fan and calls `start()`.

The switch has one arrow left, to the `Command` interface. The devices did not change at all, and they know nothing about commands. The device a command works on is called its **receiver**.

**Interactive model (described, since it runs only in the app):** A select switches the UML: Before, Switch has arrows to Light, Fan and GarageDoor; After, Switch has one arrow to the Command interface, and LightOnCommand, FanOnCommand, DoorOpenCommand each implement it and hold their device as receiver.

**Remember:** After the redesign the switch depends only on the Command interface; each command holds one receiver and one action.

#### The Command interface and a concrete command

*Label: The redesign · Chapter 15, slide 8 of 42 · teaching slide · id `ch15:command-code`*

The whole pattern rests on the tiny interface at the top: one method, `execute()`. It is all the switch will ever call.

`LightOnCommand` is a **concrete command**. Lines 6 and 8: it holds its receiver, the light, which it receives in the constructor. Line 12: `execute()` calls the right action on that receiver.

That pairing, one receiver plus one action, is the whole job of a concrete command. `LightOffCommand` is the same class with `turnOff()`; `FanOnCommand` calls `fan.start()`.

**On the board:**

```
public interface Command {
    void execute();}

public class LightOnCommand implements Command {
    private final Light light;
    public LightOnCommand(Light light) {        this.light = light;
    }
    public void execute() {
        light.turnOn();    }
}
```

**Remember:** A concrete command stores its receiver and, in execute(), calls one action on it.

#### Flip up, flip down: follow the call

*Label: The redesign · Chapter 15, slide 9 of 42 · teaching slide · id `ch15:light-flow`*

Zoom in on one device. The light needs two commands: `up` is a `LightOnCommand` and `down` is a `LightOffCommand`, and both hold the same lamp.

The switch keeps two `Command` fields, `up` and `down`. Step through and watch which object makes each call.

**Step through** (2 steps):
1. Shows: **Flip up.** `s.flipUp()` calls `up.execute()`, and the command calls `light.turnOn()`. Prints `Light is on`. The switch picked the up field; the command picked turnOn().
2. Shows: **Flip down.** `s.flipDown()` calls `down.execute()`, which calls `light.turnOff()`. Prints `Light is off`. Same path through the other command. The switch never calls turnOn() or turnOff() itself.

**Interactive model (described, since it runs only in the app):** Sequence diagram plus a 2-step player: flipUp() -> up.execute() -> light.turnOn() (Light is on); flipDown() -> down.execute() -> light.turnOff() (Light is off).

**Remember:** flipUp() calls up.execute(), which calls light.turnOn(): the device method is chosen inside the command.

#### The switch and the client

*Label: The redesign · Chapter 15, slide 10 of 42 · teaching slide · id `ch15:switch-client`*

The new `Switch` is the **invoker**. It stores two commands (lines 2 and 3) and calls `execute()` on them (lines 10 and 13). It has no idea what they do, so the same class works for every device.

Someone still has to know everything: the **client**. In `main` it creates the devices, creates the commands with their receivers, and hands the commands to the switches, as you saw in the final product.

**On the board:**

```
public class Switch {
    private final Command up;    private final Command down;
    public Switch(Command up, Command down) {
        this.up = up;
        this.down = down;
    }
    public void flipUp() {
        up.execute();    }
    public void flipDown() {
        down.execute();    }
}
```

**Worked example.**

`Light lamp = new Light();`
`Command up = new LightOnCommand(lamp);`
`Command down = new LightOffCommand(lamp);`
`Switch s = new Switch(up, down);`

**Remember:** Invoker: stores commands and calls execute(). Client: creates the commands, sets their receivers, gives them to the invoker.

#### The payoff: adding a garage door

*Label: The redesign · Chapter 15, slide 11 of 42 · teaching slide · id `ch15:garage-door`*

Remember the change request that broke the first design? Here it is again. We add `DoorOpenCommand` and `DoorCloseCommand`, then wire them in `main` with four lines.

| Class | Change needed |
|---|---|
| Switch | None |
| Light, Fan, GarageDoor | None |
| Light and Fan commands | None |
| DoorOpenCommand, DoorCloseCommand | New classes |
| Client (main) | 4 lines |

**On the board:**

```
public class DoorOpenCommand implements Command {    private final GarageDoor door;
    public DoorOpenCommand(GarageDoor door) {
        this.door = door;
    }
    public void execute() { door.open(); }}

// in main: 4 new lines
GarageDoor door = new GarageDoor();
Switch s3 = new Switch(new DoorOpenCommand(door),
                       new DoorCloseCommand(door));
s3.flipUp();          // Garage door open
```

**Worked example.**

Switch is closed for modification and open for extension. Compare the facade of Chapter 14, which itself had to be edited when the subsystem changed.

**Remember:** A new device means new command classes and a few client lines; no existing class is edited.

#### Quick check: The redesign

*Label: Check · The redesign · Chapter 15, slide 12 of 42 · quick check · id `ch15:check-new-device`*

**Question:** We add a TV with `on()` and `off()` to the command-based design. Which existing classes must be edited?

- **A.** None: we add TvOnCommand and TvOffCommand and wire them in main  (correct)
- **B.** Switch
- **C.** Command
- **D.** Light and Fan

**Answer:** A. None: we add TvOnCommand and TvOffCommand and wire them in main

**Why:** Switch knows only Command, and the devices know nothing about commands. Two new command classes plus a few lines in main are enough.

**Why not the others:**
- B: Switch only calls execute(); it never names a device.
- C: Command still has the one method every command needs.
- D: Devices are independent receivers; a new device does not touch them.

**Hint:** Look back at the table of changes for the garage door.

*Source: Generated: written for this deck from Ch15 slides (Lecture-15 - Command Design Pattern.pptx), slides 11 and 26*

#### Practice from the book

*Label: Practice · The redesign · Chapter 15, slide 13 of 42 · practice launcher · id `ch15:practice-s2`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW15-N1.

### 15.3 The pattern

#### The intent, word for word

*Label: The pattern · Chapter 15, slide 14 of 42 · teaching slide · id `ch15:intent`*

**Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.**

Also known as **Action** and **Transaction**.

The last two phrases are the reason the pattern exists. A method call happens and is gone. An object can be kept, passed around, and reversed.

**On the board:**

| Intent phrase | In the switch example |
|---|---|
| encapsulate a request as an object | "turn on the lamp" becomes a LightOnCommand object |
| parameterize clients with different requests | the same Switch class works with any command |
| queue or log requests | commands can be kept in a list, or saved to a file |
| support undoable operations | a command can also know how to reverse itself (later in this chapter) |

**Remember:** Intent: encapsulate a request as an object, so clients can be parameterized with requests, requests can be queued or logged, and operations can be undone.

#### Quick check: Intent

*Label: Check · Intent · Chapter 15, slide 15 of 42 · quick check · id `ch15:check-intent`*

**Question:** Which pattern wraps a request in an object so it can be queued, logged, or undone?

- **A.** Strategy
- **B.** Command  (correct)
- **C.** Observer
- **D.** Facade

**Answer:** B. Command

**Why:** Command: the request becomes an object (with execute and, for undo, undo).

**Why not the others:**
- A: Strategy wraps a way of doing a task (an algorithm), not a request to store or undo.
- C: Observer notifies dependents when a subject changes.
- D: Facade gives one simpler interface to a subsystem.

**Hint:** Queue, log, undo: the intent's last phrases.

*Source: Practice exam: practice final (Term 251), question 2 (a)*

#### The structure and the five roles

*Label: The pattern · Chapter 15, slide 16 of 42 · teaching slide · id `ch15:structure`*

Read the diagram from the **Invoker**: it holds a **Command** (the diamond) and only calls `execute()`. **ConcreteCommand** implements Command, keeps a reference to its **Receiver**, and its `execute()` calls `receiver.action()`, as the note says. The **Client** creates the concrete command and gives it its receiver. `state` is whatever a command keeps, for example for undo.

Use the select to put other examples' names on the same boxes. That is exactly the skill past exam FC3 tests.

**Interactive model (described, since it runs only in the app):** Command structure (slide 14) with a select that renames the boxes: GoF names; Switch example (Main, Switch, Command, LightOnCommand, Light); past exam FC3 (MyFrame client, Button invoker, ActionListener command, MyActionListener concrete command, TextField receiver); practice final (RemoteControl invoker, Light receiver, execute and undo). The professor's original diagram is shown below it.

**Remember:** Only the concrete command has an arrow to the receiver. The invoker never sees the receiver.

#### Who does what: the participants

*Label: The pattern · Chapter 15, slide 17 of 42 · teaching slide · id `ch15:participants`*

The same five roles, now with their responsibilities as the GoF book words them. Read across each row.

The line that exams like is in the Invoker row: it **asks** the command to carry out the request. It does not create commands and does not know the receiver. And note that any class can be a receiver; it implements nothing special.

**On the board:**

| Participant | Responsibility |
|---|---|
| **Command** (Command) | Declares an interface for executing an operation. |
| **ConcreteCommand** (LightOnCommand, FanOnCommand) | Binds a receiver to an action. Implements execute() by calling the receiver's operation(s). |
| **Client** (Main) | Creates a ConcreteCommand and sets its receiver. |
| **Invoker** (Switch) | Asks the command to carry out the request. |
| **Receiver** (Light, Fan, GarageDoor) | Knows how to do the work. Any class can be a receiver. |

**Remember:** The invoker and the receiver never meet: the command sits between them.

#### Collaborations: set up now, run later

*Label: The pattern · Chapter 15, slide 18 of 42 · teaching slide · id `ch15:collaborations`*

The objects work together in two phases with a time gap between them. Step through.

The gap is the whole point: the request was created long before it was carried out. That is what lets a command wait in a slot, sit in a queue, or be run again.

**Step through** (2 steps):
1. Shows: **Set-up.** The **client** creates the command and sets its receiver: `new LightOnCommand(lamp)`. Then it gives the command to the **invoker**, which stores it: `new Switch(cmd, ...)`. Steps 1 and 2: client creates, invoker stores.
2. Shows: **Later.** The user flips the switch. The **invoker** calls `execute()`. The **command** calls `turnOn()` on its receiver. (An undoable command first saves the state it will need.) Steps 3 and 4: invoker calls execute(), command calls the receiver.

**Interactive model (described, since it runs only in the app):** Sequence diagram plus a 2-step player: set-up (client creates new LightOnCommand(lamp), then new Switch(cmd, ...)), then later the user calls flipUp(), the switch calls execute(), the command calls lamp.turnOn().

**Remember:** Client creates the command and sets its receiver; invoker stores it; later the invoker calls execute() and the command calls the receiver.

#### Quick check: Roles

*Label: Check · Roles · Chapter 15, slide 19 of 42 · quick check · id `ch15:check-invoker-knows`*

**Question:** [Command Pattern] The invoker must know which receiver will carry out the request.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** The invoker only calls execute(); it does not know the receiver. Only the concrete command does.

**Why not the others:**
- A: Switch has two Command fields and no Light field. Watch for "must" in a true-or-false statement.

**Hint:** What fields does Switch have?

*Source: Practice exam: practice final (Term 251), question 1 (i)*

#### When to use Command

*Label: The pattern · Chapter 15, slide 20 of 42 · teaching slide · id `ch15:applicability`*

Use the Command pattern when you want to:

1. **Parameterize objects with an action to perform**: a switch or a button, set up with any command.
2. **Specify, queue and run requests at different times**: jobs on a queue, run later by a worker thread.
3. **Support undo**: a command stores what it needs to reverse itself.
4. **Log changes so they can be reapplied after a crash**: save commands to a file, run them again.
5. **Build high-level operations from primitive ones** (transactions): a "leaving home" macro.

**Remember:** Five uses: parameterize, queue, undo, log and replay, build transactions. All need the request to be an object.

#### Practice from the book

*Label: Practice · The pattern · Chapter 15, slide 21 of 42 · practice launcher · id `ch15:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW15-FC1bc, SW15-PF2a.

### 15.4 Where you used it

#### A Swing button is an invoker

*Label: Where you used it · Chapter 15, slide 22 of 42 · teaching slide · id `ch15:swing`*

When a `JButton` is clicked, does it know what happens? No. The code that decides is handed to it as an object and run later, exactly like a command given to a switch.

**Invoker**: `JButton`, it calls the listener. **Command**: `ActionListener`, with `actionPerformed()` as execute(). **ConcreteCommand**: the listener class. **Receiver**: `textField`, which does the real work.

Switch versions: all three behave the same.

**Interactive model (described, since it runs only in the app):** A select shows the same Swing button code three ways: anonymous ActionListener, named MyActionListener, and a lambda; JButton is the invoker, textField the receiver.

**Remember:** JButton = Invoker, ActionListener = Command, the listener class = ConcreteCommand, the text field = Receiver.

#### Quick check: Roles in code

*Label: Check · Roles in code · Chapter 15, slide 23 of 42 · quick check · id `ch15:check-fc3`*

**Question:** Consider the following code: ```
/* 01 */ public class MyFrame extends Frame {
/* 02 */     TextField text = new TextField(20);
/* 03 */     Button b;
/* 04 */     public static void main(String[] args) {
/* 05 */         MyFrame myWindow = new MyFrame("My first window");
/* 06 */         myWindow.setSize(350, 100);
/* 07 */         myWindow.setVisible(true);
/* 08 */     }
/* 09 */     public MyFrame(String title) {
/* 10 */         super(title);
/* 11 */         b = new Button("Click me");
/* 12 */         add(b);
/* 13 */         add(text);
/* 14 */         b.addActionListener(new MyActionListener(text));
/* 15 */     }
/* 16 */ }
/* 17 */ class MyActionListener implements ActionListener {
/* 18 */     TextField t;
/* 19 */     public MyActionListener(TextField _t) {
/* 20 */         t = _t;
/* 21 */     }
/* 22 */     public void actionPerformed(ActionEvent e) {
/* 23 */         t.setText("Button Clicked");
/* 24 */     }
/* 25 */ }
``` Identify the **Concrete Command**.

- **A.** MyFrame
- **B.** Button
- **C.** TextField
- **D.** MyActionListener  (correct)
- **E.** ActionListener

**Answer:** D. MyActionListener

**Why:** MyActionListener implements the command interface (ActionListener, whose actionPerformed plays execute()), keeps its receiver (line 18) and calls it (line 23). The other roles: Button is the invoker, TextField the receiver, ActionListener the Command interface, MyFrame the client that wires everything (line 14).

**Why not the others:**
- A: MyFrame is the client: it creates the listener and gives it to the button (line 14).
- B: Button is the invoker: it holds the listener and calls it on a click.
- C: TextField is the receiver: setText does the real work.
- E: ActionListener is the Command interface, not a concrete class.

**Hint:** Which class implements the interface and holds the receiver?

*Source: Past exam: FC3 (c)*

#### Practice from the book

*Label: Practice · Where you used it · Chapter 15, slide 24 of 42 · practice launcher · id `ch15:practice-s4`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW15-FC3a, SW15-FC3b, SW15-FC3c, SW15-N2.

### 15.5 Undo and macros

#### Adding undo

*Label: Undo and macros · Chapter 15, slide 25 of 42 · teaching slide · id `ch15:undo-code`*

Two changes. `Command` gets an `undo()` method, and each concrete command implements it as the **opposite action**: the undo of "on" is "off".

The switch keeps a **history** of the commands it ran, as a stack: last in, first out. Its `undo()` pops the last command and asks it to undo itself. The switch still has no idea what undo means for a light.

**On the board:**

```
public interface Command {
    void execute();
    void undo();}

// in LightOnCommand
public void undo() {    light.turnOff();}

// in Switch
private final Deque<Command> history = new ArrayDeque<>();
public void flipUp() {
    up.execute();
    history.push(up);}
// flipDown() is the same, with down

public void undo() {
    if (!history.isEmpty())
        history.pop().undo();}
```

**Worked example.**

`ArrayDeque` is Java's modern stack: `push` puts on top, `pop` takes the top off.

The cost: adding `undo()` to Command means editing every command class we already have. So decide early whether commands need undo.

**Remember:** undo() does the opposite action; the invoker remembers what ran (a history stack) and calls undo() on it.

#### Run it: two flips, two undos

*Label: Undo and macros · Chapter 15, slide 26 of 42 · teaching slide · id `ch15:undo-run`*

Run `s.flipUp(); s.flipDown(); s.undo(); s.undo();` on a switch with the light commands, and watch the history stack. The top of the stack is drawn first.

Notice that the first undo reverses the **last** flip. That is what "last in, first out" buys you.

**Step through** (4 steps):
1. Shows: `s.flipUp()`: `up.execute()` prints `Light is on`, then `history.push(up)`. up Every flip runs a command and remembers it.
2. Shows: `s.flipDown()`: `down.execute()` prints `Light is off`, then `history.push(down)`. downup down is now on top.
3. Shows: `s.undo()`: `pop()` returns down; `down.undo()` calls `light.turnOn()`. Prints `Light is on`. up The undo of off is on.
4. Shows: `s.undo()`: `pop()` returns up; `up.undo()` calls `light.turnOff()`. Prints `Light is off`. *history is empty* Output in full: on, off, on, off.

**Interactive model (described, since it runs only in the app):** 4-step player of s.flipUp(); s.flipDown(); s.undo(); s.undo() with the history stack: [up], [down, up], [up], empty; prints Light is on, Light is off, Light is on, Light is off.

**Remember:** The history is a stack: the last command run is the first one undone.

#### The same invoker as a remote control

*Label: Undo and macros · Chapter 15, slide 27 of 42 · teaching slide · id `ch15:remote-control`*

Exams often use Head First's version of the invoker: a `RemoteControl` with several **slots** and one Undo button. The roles do not change: the remote is the invoker, the light is the receiver.

`setCommand` stores a command in a slot (the client calls it). `buttonPressed` executes the slot's command and **remembers it** in `lastCommand`. `undoButtonPressed` calls `undo()` on that last command. One field instead of a stack means one level of undo.

**On the board:**

```
class RemoteControl {
    private Command[] slots;    private Command lastCommand;    public RemoteControl(int numberOfSlots) {
        slots = new Command[numberOfSlots];
    }
    public void setCommand(int slot, Command c) { slots[slot] = c; }
    public void buttonPressed(int slot) {
        if (slots[slot] != null) {
            slots[slot].execute();            lastCommand = slots[slot];        }
    }
    public void undoButtonPressed() {
        if (lastCommand != null)
            lastCommand.undo();    }
}
```

**Worked example.**

The null checks guard empty slots. Head First avoids them with a `NoCommand` whose execute() does nothing, put in every empty slot.

**Remember:** RemoteControl: Command[] slots, lastCommand; buttonPressed executes and remembers; undoButtonPressed calls lastCommand.undo().

#### Quick check: Roles

*Label: Check · Roles · Chapter 15, slide 28 of 42 · quick check · id `ch15:check-remote-roles`*

**Question:** In the smart-home design, RemoteControl is the ______ and Light is the ______.

- **A.** Invoker, Receiver  (correct)
- **B.** Receiver, Invoker
- **C.** Client, Receiver
- **D.** Invoker, Concrete Command

**Answer:** A. Invoker, Receiver

**Why:** RemoteControl stores and triggers commands (Invoker). Light does the real work (Receiver).

**Why not the others:**
- B: Swapped: the remote asks, the light does the work.
- C: The client is the code that calls setCommand with new commands; the remote only stores and triggers them.
- D: Light implements no Command interface; LightOnCommand is the concrete command.

**Hint:** Who presses, and who turns on?

*Source: Practice exam: practice final (Term 251), question 11 (c)*

#### Some undos need saved state

*Label: Undo and macros · Chapter 15, slide 29 of 42 · teaching slide · id `ch15:undo-state`*

Turning a light off is easy to reverse. Setting a fan to HIGH is not: to undo it, you must know what the speed was *before*.

So the command saves it. Line 3: a `prevSpeed` field. Line 9: `execute()` saves the old speed **before** changing anything, because after line 10 the old speed is gone. Line 13: `undo()` puts it back.

This saved value is the `state` in the structure diagram.

**On the board:**

```
public class FanHighCommand implements Command {
    private final Fan fan;
    private int prevSpeed;
    public FanHighCommand(Fan fan) {
        this.fan = fan;
    }
    public void execute() {
        prevSpeed = fan.getSpeed();        fan.setSpeed(Fan.HIGH);
    }
    public void undo() {
        fan.setSpeed(prevSpeed);    }
}
```

**Remember:** An undoable command saves the state it needs in execute(), before the change, and restores it in undo().

#### Run it, then break it

*Label: Undo and macros · Chapter 15, slide 30 of 42 · teaching slide · id `ch15:undo-pitfall`*

The fan starts OFF. Its switch has `FanHighCommand` as up and `FanLowCommand` as down; each command has its own `prevSpeed`.

Pick the second run. The same `FanHighCommand` object runs twice and is pushed twice, so its second `execute()` overwrites `prevSpeed`. Both history entries share one saved value, and the last undo restores the wrong speed.

The fix: copy the command before putting it on the history, or create a new command for each request.

**Interactive model (described, since it runs only in the app):** A select shows two trace tables for FanHighCommand/FanLowCommand (fan starts OFF): up, down, undo, undo prints HIGH, LOW, HIGH, OFF; up, down, up, then three undos prints HIGH, LOW, HIGH, LOW, HIGH, LOW because the second execute of the same FanHighCommand overwrote prevSpeed (OFF became LOW).

**Remember:** A stateful command pushed twice shares one saved value; copy it before storing it, or create a fresh command per request.

#### Macro commands: many requests as one

*Label: Undo and macros · Chapter 15, slide 31 of 42 · teaching slide · id `ch15:macro`*

A "leaving home" button should turn off the light, turn off the fan and close the door. A `MacroCommand` is a **command made of commands**: it stores a list and its `execute()` runs them in order.

Because it implements `Command`, any switch can run it without telling it apart from a simple command (this is the Composite idea). Its `undo()` runs the parts in **reverse order**, so the last thing done is undone first.

Output:

```
Light is off
Fan speed OFF
Garage door closed
Garage door open
Fan speed HIGH
Light is on
```

**On the board:**

```
public class MacroCommand implements Command {
    private final List<Command> commands;

    public MacroCommand(Command... commands) {
        this.commands = List.of(commands);
    }
    public void execute() {
        for (Command c : commands) c.execute();    }
    public void undo() {
        for (int i = commands.size() - 1; i >= 0; i--)            commands.get(i).undo();    }
}

// in main
Command leave = new MacroCommand(
        new LightOffCommand(lamp),
        new FanOffCommand(fan),
        new DoorCloseCommand(door));
leave.execute();
leave.undo();
```

**Worked example.**

Like a facade? `watchMovie()` fixed its steps in code. A macro is put together at run time, from any commands.

**Remember:** MacroCommand implements Command, executes its list in order and undoes it in reverse order.

#### Quick check: Macro

*Label: Check · Macro · Chapter 15, slide 32 of 42 · quick check · id `ch15:check-macro`*

**Question:** [Command Pattern] A macro command can execute a list of other commands with a single call to execute().

- **A.** True  (correct)
- **B.** False

**Answer:** A. True

**Why:** MacroCommand holds a list of commands and its execute() runs them all: `leave.execute()` turned off the light and the fan and closed the door.

**Why not the others:**
- B: That one call is exactly what the leaving-home button does.

**Hint:** What does leave.execute() print?

*Source: Practice exam: practice quiz (Term 251), question 1 (c)*

#### Practice from the book

*Label: Practice · Undo and macros · Chapter 15, slide 33 of 42 · practice launcher · id `ch15:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW15-PF11b, SW15-PF11c, SW15-PQ4a, SW15-PQ4c.

### 15.6 Trade-offs

#### Benefits and liabilities

*Label: Trade-offs · Chapter 15, slide 34 of 42 · teaching slide · id `ch15:consequences`*

**Benefits**

- **Decouples invoker and receiver**: the switch does not know who does the work, or how.
- **Commands are objects**: they can be stored, passed around, queued and logged.
- **Commands can be combined**: a macro is made of other commands.
- **Easy to add new commands**: no existing class changes.

**On the board:**

**Liabilities**

- **Many small classes**: one class for each action on each device. Ten devices with on and off is 20 classes.
- **Undo can be hard**: a command may need to save a lot of state.
- **Harder to follow**: to know who does the work, you must look inside each command.
- **Stored state needs care**: a command in a history may have to be copied.

**Remember:** Headline benefit: the invoker is decoupled from the receiver. Headline cost: many small classes.

#### Four design decisions

*Label: Trade-offs · Chapter 15, slide 35 of 42 · teaching slide · id `ch15:design-decisions`*

1. **How smart is a command?** Anywhere from "just calls the receiver" (ours) to "does all the work itself, with no receiver".
2. **A lambda as a command?** If Command has only `execute()`, yes: it is a functional interface, so no new classes. Not if it also needs `undo()`.
3. **Stateful commands in a history.** Copy them before they go on the history, or create them fresh each time.
4. **A switch with no command?** Give it an empty command (NoCommand) instead of null, so the invoker never checks for null.

**On the board:**

```
// a lambda as the concrete command (Command has only execute())
Command up = () -> lamp.turnOn();

// an empty command for an unassigned slot
class NoCommand implements Command {
    public void execute() { }
}
```

**Remember:** Lambdas work only for execute()-only commands; NoCommand replaces null checks; stored stateful commands must be copied.

#### Command and its look-alikes

*Label: Trade-offs · Chapter 15, slide 36 of 42 · teaching slide · id `ch15:related`*

Switch-plus-Command looks exactly like Context-plus-Strategy from Chapter 12 in code. The difference is the intent. A strategy is **how** to do one job the context already has. A command **is** the job, as an object, which can be stored, queued and undone.

This comparison is background, not exam material; the Facade row repeats a point you have already met.

**On the board:**

| Pattern | Compared with Command |
|---|---|
| Strategy | Same shape in code; a command is what to do, and can be stored or undone |
| Composite | A macro command is a composite of commands |
| Prototype | Copy a command before putting it on the history |
| Memento | Can keep the state that undo needs |
| Facade | watchMovie() fixes its steps in code; a macro is built at run time |

**Remember:** Strategy and Command look alike in code; the difference is the intent.

### 15.7 Review

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 15, slide 37 of 42 · quick check · id `ch15:check-lambda`*

**Question:** In `button.addActionListener(e -> label.setText("Hi"))`, which object is the invoker?

- **A.** button  (correct)
- **B.** the lambda
- **C.** label
- **D.** ActionListener

**Answer:** A. button

**Why:** The JButton holds the listener and calls it on a click without knowing what it does. The lambda is the concrete command, ActionListener the Command interface, and label the receiver.

**Why not the others:**
- B: The lambda is the concrete command, without a name.
- C: label does the work: it is the receiver.
- D: ActionListener is the Command interface.

**Hint:** Who calls, without knowing what happens?

*Source: Generated: written for this deck from Ch15 slides (Lecture-15 - Command Design Pattern.pptx), slides 16 and 26*

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 15, slide 38 of 42 · quick check · id `ch15:check-prevspeed`*

**Question:** Why does `FanHighCommand` save the fan speed in execute(), before changing it? Answer in one sentence.

**Why:** After `fan.setSpeed(Fan.HIGH)` the old speed is gone, so undo could not know what to put back. The switch never looks at the fan, and Fan does store its own speed: it is the command that needs the old value.

**Hint:** What is lost after line 10?

*Source: Generated: written for this deck from Ch15 slides (Lecture-15 - Command Design Pattern.pptx), slides 21 and 26*

#### Explain Command in your own words

*Label: Recap · Chapter 15, slide 39 of 42 · teaching slide · id `ch15:story-recap`*

Before you read on, say it in your own words (the tutor can check): what problem does Command solve, which object knows which, and what does turning a request into an object make possible?

Then compare with the chain:

1. A switch that calls the light directly is glued to one device, and an if-else chain makes it worse. So each request becomes a **command object** with `execute()`.
2. The switch (**invoker**) holds commands; each **concrete command** binds a **receiver** to an action; the **client** wires them. New device, new classes, no edits.
3. Requests are objects, so they can be kept: **undo** (opposite action, a history or lastCommand, saved state) and **macros** (undone in reverse).
4. The price: many small classes, and flow that is harder to follow.

**Next** is a different problem: Template Method is not about requests, but about an algorithm where an algorithm's steps stay fixed in a superclass and subclasses fill in some of them.

**Remember:** Command turns a request into an object, so the invoker never knows the receiver, and requests can be stored, queued, logged and undone.

#### Chapter 15 on one page

*Label: Summary · Chapter 15, slide 40 of 42 · teaching slide · id `ch15:summary`*

**On the board:**

| Topic | Remember |
|---|---|
| Intent | Encapsulate a request as an object: parameterize clients, queue or log requests, support undo |
| Roles | Client creates; Invoker stores and calls execute(); ConcreteCommand binds receiver + action; Receiver does the work |
| Decouples | Invoker from receiver |
| Extending | New command classes; Switch and devices unchanged |
| Swing | JButton invoker, ActionListener command, listener class concrete command, TextField receiver |
| Undo | Opposite action; lastCommand or a history stack; save state before the change |
| Macro | Command of commands; undo in reverse order |
| Costs | Many small classes, hard undo, harder to follow, stored state needs copying |

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 15, slide 41 of 42 · teaching slide · id `ch15:concept-index`*

Each idea has one home slide.

**On the board:**

| Idea | Home slide |
|---|---|
| Why the first designs fail | What went wrong |
| Who knows whom | The request becomes an object |
| Concrete command code | The Command interface and a concrete command |
| Invoker and client code | The switch and the client |
| Open-Closed payoff | The payoff: adding a garage door |
| Intent | The intent, word for word |
| Class diagram, roles | The structure and the five roles |
| Responsibilities | Who does what: the participants |
| Two phases | Collaborations: set up now, run later |
| Swing listeners | A Swing button is an invoker |
| Undo, history stack | Adding undo / Run it: two flips, two undos |
| RemoteControl, lastCommand | The same invoker as a remote control |
| Saved state, pitfall | Some undos need saved state / Run it, then break it |
| MacroCommand | Macro commands: many requests as one |
| Benefits, liabilities | Benefits and liabilities |

#### Finish

*Chapter 15, slide 42 of 42 · finish slide · id `ch15:finish`*

## Chapter 16: Template Method Pattern

**Scope:** Template Method pattern (course registration): the copied-classes problem and change request, the redesign with a final register() template method and abstract protected primitive operations, Sara's call, the subclasses and the payoff, the GoF intent, applicability, structure, participants and collaborations, the Hollywood Principle, consequences and design decisions, hooks (advisor approval, fee invoice), the SortTemplate/DataExporter/Game exam classification, AbstractList in the JDK, and Template Method vs Strategy.

*Reading: Lecture 16 slides (Template Method); GoF Design Patterns p. 325; Head First Design Patterns, Chapter 8 · 38 slides in the deck (9 quick checks), 21 book questions, sections: 0. Overview, 1. The problem, 2. One skeleton, 3. The pattern, 4. Hooks, 5. Template vs Strategy, 6. Review*

**Key points of the chapter:**
- Intent: **define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm's structure.**
- Roles: **AbstractClass** (Registration) holds the **template method** (register()) and declares the **primitive operations** (prerequisitesMet(), maxCredits()); **ConcreteClass** (GradRegistration, ...) implements them. One relationship: inheritance.
- The template method is concrete and best **final**: no subclass can skip a step or change the order. Primitive operations are **abstract** and **protected**.
- A **hook** has an empty or default body; a subclass **may** override it (needsAdvisorApproval() returns false). A primitive operation has no body; a subclass **must** override it.
- Hollywood Principle: **don't call us, we'll call you**. The superclass calls the subclass, never the reverse.
- Template Method varies some steps through **inheritance** (fixed at compile time); Strategy varies a whole algorithm through **composition** (swappable at run time).

### 16.0 Overview

#### Template Method: write the steps once, let subclasses fill in the gaps

*Label: SWE 316 · Chapter 16 · Chapter 16, slide 1 of 38 · title slide · id `ch16:start`*

**The problem.** Registering a student in a section always runs the same six steps in the same order: check holds, prerequisites, a free seat, the credit limit, then enroll and send an email. Only two steps depend on the student. Write one class per student type and the six steps are copied four times; a bug fixed in one copy stays in the others, and the order quietly drifts. How do we write the order of the steps once and still let some steps differ?

**The finished design.** An abstract class `Registration` writes the six steps once, in a `final` method `register()`. The two steps that vary are abstract methods, and each subclass (`UndergradRegistration`, `GradRegistration`, ...) fills in only those two.

**How it is used.** `Registration r = new GradRegistration();` then `r.register(sara, swe316)`. The client never calls the steps.

**After this chapter you can** point at the template method, the primitive operations and the hooks in any code (SortTemplate, DataExporter, Game), say why the template method is final, write a subclass that overrides a hook, explain the Hollywood Principle, and tell Template Method from Strategy.

#### Sara registers for SWE 316

*Label: The whole pattern as one story · Chapter 16, slide 2 of 38 · teaching slide · id `ch16:journey`*

Sara is a graduate student. The program calls `r.register(sara, swe316)` on a `GradRegistration` object.

`register()` lives in the superclass `Registration`. It is the **template method**: the one method that runs all the steps in a fixed order. It checks holds itself, then reaches step 2 and **calls down** into the subclass: "graduate rules, are her prerequisites met?" Those two calls are **primitive operations**: steps the superclass declares but each subclass must write.

Later we add **hooks** (optional steps with a default) and meet the **Hollywood Principle** (the superclass calls you, not the reverse). Just the names for now. Let's dive in.

**Interactive model (described, since it runs only in the app):** Static figure: Registration.register() (final) runs six steps; steps 2 prerequisitesMet() and 4 maxCredits() call down into GradRegistration, which answers waived: true and 12.

**Remember:** One method in the superclass runs every step in order and calls down into the subclass only for the steps that vary.

### 16.1 The problem

#### First attempt: one class per student type

*Label: The problem · Chapter 16, slide 3 of 38 · teaching slide · id `ch16:first-attempt`*

Two student types, one process. The natural first move is one class each, every class with its own `register()`. Both compile, both work: Ali and Sara are enrolled.

Switch between the two files. The highlighted lines are the **only** differences: the prerequisite rule (a graduate may have one waived) and the credit limit (19 against 12). Every other line is copied word for word.

**Interactive model (described, since it runs only in the app):** One select switches between UndergradRegistration.java and GradRegistration.java (first attempt); highlighted lines 6, 10, 11 are the only differences (passed vs passed or waived; 19 vs 12 credits).

**Worked example.**

Ask yourself: a rule changes for every student. How many places do you edit? Two now, and more with every new student type.

**Remember:** Two classes differ in three lines; the other fifteen are copies.

#### A change request breaks the copies

*Label: The problem · Chapter 16, slide 4 of 38 · teaching slide · id `ch16:change-request`*

Two new types arrive: **summer** students (at most 9 credits) and **visiting** students (at most 12; their home university checks prerequisites). At the same time, a bug report: 31 students got into a 30-seat section.

The developer fixes `>` to `>=` in UndergradRegistration, copies that class to make Summer, and copies Grad to make Visiting. While copying, someone moves the email above the credit check.

Then Omar (visiting, already at 12 credits) registers. The output:

```
Email to Omar: enrolled in SWE 316
Rejected: over 12 credits
```

**Interactive model (described, since it runs only in the app):** Static figure: four copied classes after the change request; Undergrad and Summer have the >= capacity fix, Grad and Visiting still use >, and Visiting emails before the credit check.

**Remember:** Half the copies got the fix, the order drifted in one copy, and every new type was a full copy.

#### One cause: the steps are copied into every class

*Label: The problem · Chapter 16, slide 5 of 38 · teaching slide · id `ch16:what-went-wrong`*

Four symptoms, one cause:

1. **Duplicated code**: the same six steps live in four classes.
2. **A fix lands in one copy**: the other two still let a 31st student in.
3. **The order can drift**: nothing stops a copy from emailing before the credit check.
4. **Every new type is a full copy**: Summer and Visiting added 34 lines, almost all the same.

**On the board:**

| Design principle | What it says here |
|---|---|

**Don't repeat yourself** | One process, written in one place. |

**Encapsulate what varies** | Only two steps vary: prerequisites and the credit limit. |

**Open-Closed** | Add a student type without touching the steps. |

The way out follows directly: write the steps **once**, in a superclass, and let each subclass fill in only the steps that vary.

**Remember:** Write the steps once in a superclass; subclasses fill in only what varies.

#### Quick check: The problem

*Label: Check · The problem · Chapter 16, slide 6 of 38 · quick check · id `ch16:check-copies`*

**Question:** The capacity fix (`>` to `>=`) was made in UndergradRegistration. Then SummerRegistration was copied from Undergrad and VisitingRegistration from Grad. Which classes still let a 31st student into a 30-seat section?

- **A.** Grad and Visiting  (correct)
- **B.** Summer only
- **C.** None: the fix was made
- **D.** All four

**Answer:** A. Grad and Visiting

**Why:** Grad never got the fix, and Visiting was copied from Grad, so it copied the bug.

**Why not the others:**
- B: Summer was copied from the fixed Undergrad class.
- C: The fix reached only one copy and whatever was copied from it.
- D: Undergrad and Summer have the fix.

**Hint:** Follow which class each copy came from.

*Source: Generated: Lecture 16 slides (Template Method), the change request*

### 16.2 One skeleton

#### The new design: the steps live in one class

*Label: One skeleton · Chapter 16, slide 7 of 38 · teaching slide · id `ch16:new-design`*

Compare the two diagrams. Before: four classes, each with the whole `register()`. After: `register()` is written once, in the abstract class `Registration`, and marked `{final}`. Its two varying steps are abstract (italic); each subclass fills them in.

SummerRegistration only changes the credit limit, so it extends UndergradRegistration and overrides `maxCredits()` alone.

**Interactive model (described, since it runs only in the app):** UML with a select: After shows abstract Registration (+ register() {final}, abstract # prerequisitesMet(), # maxCredits()) with Undergrad, Grad, Visiting subclasses and Summer extending Undergrad overriding maxCredits() only; Before shows four classes each with register() and steps 1-6 copied.

**Worked example.**

Reading the UML: *italic* names are abstract, `#` means protected, `+` public.

**Remember:** register() is written once and is final; each subclass fills in only the steps that vary.

#### Inside Registration: four kinds of method

*Label: One skeleton · Chapter 16, slide 8 of 38 · teaching slide · id `ch16:abstract-class`*

Here is the whole abstract class. Use the menu to light up each kind of method:

- the **template method** `register()`, `final` so no subclass can change the steps or their order;
- the two **calls down**: `register()` calls methods it does not implement;
- the **abstract, protected** steps every subclass must fill in (clients cannot call them);
- the **private** steps that never vary.

**Interactive model (described, since it runs only in the app):** One select highlights parts of Registration.java: the final template method register(), the calls down to prerequisitesMet() and maxCredits(), the protected abstract steps, and the private fixed steps enroll() and notify().

**Worked example.**

The capacity check (`>=`) now exists in one place, so the fix reaches every student type.

**Remember:** Template method: public final. Varying steps: protected abstract. Fixed steps: private.

#### Quick check: final

*Label: Check · final · Chapter 16, slide 9 of 38 · quick check · id `ch16:check-final`*

**Question:** [Template Method] The template method is usually declared final so that subclasses cannot change the steps of the algorithm.

- **A.** True  (correct)
- **B.** False

**Answer:** A. True

**Why:** final stops a subclass from overriding register() and skipping or reordering a step.

**Why not the others:**
- B: That is exactly what final is for.

**Hint:** What could a subclass do to register() without final?

*Source: Practice exam: Practice Final, Question 1 (j)*

#### Follow one call: Sara registers

*Label: One skeleton · Chapter 16, slide 10 of 38 · teaching slide · id `ch16:sara-call`*

Sara is a graduate student with 6 credits and SWE 206 waived. Step through her call. Watch the tag on each row: which class's code is running?

There is only **one object**, a GradRegistration. Its `register()` is inherited from Registration; Java's dynamic binding picks the Grad version of the two steps.

**Step through** (5 steps):
1. Shows: Registration **1** Hold on record? No. A fixed step: written once, in Registration.
2. Shows: Registration **2** calls `prerequisitesMet(sara, swe316)` → GradRegistration SWE 206 waived: **true**. Calls down: Registration declares the step, GradRegistration answers it.
3. Shows: Registration **3** Seat free? 0 of 30 taken: yes. Fixed step, with the >= fix that now covers everyone.
4. Shows: Registration **4** 6 + 3 > `maxCredits()`? → GradRegistration returns **12**; 9 is not over 12. The second call down. The superclass decides when; the subclass supplies the value.
5. Shows: Registration **5-6** `enroll()`, `notify()`. Output: `Email to Sara: enrolled in SWE 316`, then `Enrolled`. register() called the subclass twice. The subclass never called a step of register().

**Interactive model (described, since it runs only in the app):** Step player of Sara (graduate, 6 credits, SWE 206 waived) registering: hold no; prerequisitesMet in GradRegistration true; seat free; 6 + 3 = 9 not over maxCredits() 12; enroll and notify, output Email to Sara... Enrolled.

**Remember:** register() runs in Registration and calls down into GradRegistration twice; the reverse never happens.

#### The subclasses: only the two steps that vary

*Label: One skeleton · Chapter 16, slide 11 of 38 · teaching slide · id `ch16:subclasses`*

Each subclass is now just its two steps: the prerequisite rule and the credit limit. Nothing else is copied.

The client, `Main`, creates a registration object and calls `register()`; it never calls the steps. Its variables are typed `Registration`: program to the abstract class.

**Interactive model (described, since it runs only in the app):** One select shows UndergradRegistration.java, GradRegistration.java (only prerequisitesMet and maxCredits, 19 and 12) and Main.java with output: Email to Ali... Enrolled, Email to Sara... Enrolled.

**Remember:** A subclass overrides prerequisitesMet() and maxCredits() and nothing else; the client calls only register().

#### Payoff: the same change request, now easy

*Label: One skeleton · Chapter 16, slide 12 of 38 · teaching slide · id `ch16:payoff`*

Replay the change request with the new design. Summer extends UndergradRegistration and changes only the credit limit (5 lines). Visiting fills in its two steps (9 lines). The capacity fix was made once, in Registration.

| Class | Change needed |
|---|---|
| Registration | None |
| Undergrad, Grad | None |
| SummerRegistration | New class, 5 lines |
| VisitingRegistration | New class, 9 lines |

**On the board:**

```
public class SummerRegistration
        extends UndergradRegistration {
    @Override
    protected int maxCredits() { return 9; }
}
```

```
public class VisitingRegistration extends Registration {
    @Override
    protected boolean prerequisitesMet(Student s,
                                       Section sec) {
        return true;   // checked by the home university
    }
    @Override
    protected int maxCredits() { return 12; }
}
```

```
Rejected: over 12 credits
Email to Huda: enrolled in SWE 316
Enrolled
```

**Worked example.**

The output is Omar, then Huda (summer, 3 credits). Omar is now rejected **before** any email: the order of the steps lives in one place.

**Remember:** A new student type is one small new class; no existing class changes.

#### Quick check: Extending

*Label: Check · Extending · Chapter 16, slide 13 of 38 · quick check · id `ch16:check-exchange`*

**Question:** Exchange students arrive with a 15-credit limit and the undergraduate prerequisite rule. Which classes change?

- **A.** Only a new class, ExchangeRegistration  (correct)
- **B.** Registration and a new class
- **C.** Every existing subclass
- **D.** Registration only

**Answer:** A. Only a new class, ExchangeRegistration

**Why:** A new subclass (for example extending UndergradRegistration) overrides maxCredits() to return 15; nothing else changes.

**Why not the others:**
- B: The skeleton does not change for a new type.
- C: Existing subclasses are untouched.
- D: Registration has no student-specific limits.

**Hint:** Where do credit limits live?

*Source: Generated: Lecture 16 slides (Template Method), self-check question 3*

#### Practice from the book

*Label: Practice · One skeleton · Chapter 16, slide 14 of 38 · practice launcher · id `ch16:practice-s2`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW16-PF1j, SW16-N4, SW16-N6.

### 16.3 The pattern

#### The intent, word for word

*Label: The pattern · Chapter 16, slide 15 of 38 · teaching slide · id `ch16:intent`*

**Define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm's structure.**

In one line: write the algorithm once; let subclasses vary only some of its steps.

**On the board:**

| Intent phrase | In registration |
|---|---|

the skeleton of an algorithm in an operation | register(): six steps, in one method |

deferring some steps to subclasses | prerequisitesMet() and maxCredits() are abstract |

subclasses redefine certain steps | GradRegistration: passed or waived; 12 credits |

without changing the algorithm's structure | register() is final: same steps, same order |

**Use it** (GoF applicability) to implement the invariant parts of an algorithm once; to factor out common behaviour and avoid duplication (what we just did); and to control subclass extensions, so subclasses may extend only at certain points.

**Remember:** Skeleton once, in a final operation; subclasses redefine some steps, never the structure.

#### Structure: two classes, one inheritance arrow

*Label: The pattern · Chapter 16, slide 16 of 38 · teaching slide · id `ch16:structure`*

The general shape has only two participants. **AbstractClass** implements the template method, the skeleton, and declares the abstract **primitive operations** it calls. **ConcreteClass** implements the primitive operations to carry out its own version of those steps.

The note shows the body of `templateMethod()`: fixed code (`...`) with calls to the primitives in between. Switch the names to see registration, or the DataExporter example, in the same shape.

**Interactive model (described, since it runs only in the app):** GoF structure: AbstractClass (+ templateMethod(), abstract # primitiveOperation1(), # primitiveOperation2()) with a note of the template body, ConcreteClass inherits; a select renames to Registration/register()/prerequisitesMet()/maxCredits()/GradRegistration or DataExporter/export()/writeHeader()/writeData()/CsvExporter. The original lecture diagram is shown below.

**Worked example.**

The template method is **concrete** (and best **final**). Primitive operations are **abstract** and **protected**. Compare with Observer or Command, which had four participants: here the only relationship is inheritance.

**Remember:** AbstractClass: templateMethod() plus abstract primitives. ConcreteClass: implements the primitives.

#### Quick check: Roles

*Label: Check · Roles · Chapter 16, slide 17 of 38 · quick check · id `ch16:check-export`*

**Question:** ```
abstract class DataExporter {
    public final void export(String file) {
        openFile(file);
        if (includeHeader()) {
            writeHeader();
        }
        writeData();
        closeFile();
    }
    private void openFile(String f) { System.out.println("Opening " + f); }
    private void closeFile()        { System.out.println("Closing file"); }
    protected abstract void writeHeader();
    protected abstract void writeData();
    protected boolean includeHeader() { return true; }
}
``` The template method is:

- **A.** writeData
- **B.** export  (correct)
- **C.** includeHeader
- **D.** openFile

**Answer:** B. export

**Why:** export() is final and runs the steps in a fixed order: open, maybe header, data, close.

**Why not the others:**
- A: writeData() is an abstract step the template calls.
- C: includeHeader() is a step with a default body (a hook, coming soon).
- D: openFile() is a private fixed step.

**Hint:** Which method is final and calls the others?

*Source: Practice exam: Practice Final, Question 12 (a)*

#### Collaborations: one object, code from two classes

*Label: The pattern · Chapter 16, slide 18 of 38 · teaching slide · id `ch16:collaborations`*

Here is Sara's call again as a sequence diagram. There is only one object, `reg`, yet its code comes from two classes. **Green** self-calls run code written in GradRegistration (ConcreteClass). **Blue** ones run code inherited from Registration (AbstractClass), never copied.

GoF state the collaboration as: **ConcreteClass relies on AbstractClass to implement the invariant steps of the algorithm.**

**Step through** (3 steps):
1. Shows: **1** Main calls `register(sara, swe316)`; reg checks the section with `size()` and `capacity()`. The client makes one call. Everything after it is decided inside reg.
2. Shows: **2** Green: `prerequisitesMet()` and `maxCredits()` run the GradRegistration versions. ConcreteClass code: the steps that vary.
3. Shows: **3** Blue: `enroll()` (which calls `add(sara)`) and `notify()`, then "Enrolled" goes back. AbstractClass code: the invariant steps, written once.

**Interactive model (described, since it runs only in the app):** Sequence diagram with a 3-step player: Main calls register(sara, swe316) on reg : GradRegistration; green self-calls prerequisitesMet() and maxCredits() run subclass code; blue enroll() (add(sara) on swe316) and notify() run inherited Registration code; returns Enrolled.

**Remember:** One object; the varying steps run subclass code, the invariant steps run inherited code.

#### The Hollywood Principle: don't call us, we'll call you

*Label: The pattern · Chapter 16, slide 19 of 38 · teaching slide · id `ch16:hollywood`*

Look at the direction of every call so far. Registration decides **when** each step runs; the subclasses only plug in their steps and wait to be called. They never call the steps of `register()` themselves.

That is the **Hollywood Principle**, what a studio tells actors after an audition: **don't call us, we'll call you**. Low-level components plug in; high-level components decide when to call them. It prevents "dependency rot", where classes call each other in every direction.

**Interactive model (described, since it runs only in the app):** Static figure: Registration (high level) calls prerequisitesMet() and maxCredits() on Undergrad, Grad, Visiting; a crossed arrow shows the subclasses never call the steps.

**Worked example.**

You have met it before: a subject calls `update()` on its observers (Observer), a button calls `actionPerformed()`, and `Arrays.sort()` calls your `compareTo()`.

**Remember:** The superclass calls the subclass, not the other way round.

#### Quick check: Hollywood

*Label: Check · Hollywood · Chapter 16, slide 20 of 38 · quick check · id `ch16:check-hollywood`*

**Question:** [Template Method] Subclasses call the template method of the parent class in order to control the order of the algorithm's steps.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** The parent's template method controls the order and calls the subclasses' steps (Hollywood Principle: "don't call us, we'll call you").

**Why not the others:**
- A: Backwards on both counts: the order is fixed in the parent, and the parent calls the subclass.

**Hint:** Who decides the order, and who calls whom?

*Source: Practice exam: Practice Quiz, Question 1 (h)*

#### Benefits and liabilities

*Label: The pattern · Chapter 16, slide 21 of 38 · teaching slide · id `ch16:consequences`*

Template Method is a fundamental technique for **code reuse**, especially in class libraries. What it buys, and what it costs:

**On the board:**

| Benefits | Liabilities |
|---|---|
| **Code reuse**: the steps are written once | **Hard to follow**: read the abstract class and the subclass together |
| **One place to fix**: the capacity fix reached every type | **Inheritance binds tightly**: one superclass, chosen at compile time |
| **The order is guaranteed**: final keeps the steps and their order | **Many abstract steps hurt**: every new subclass must implement them all |
| **Controlled extension**: subclasses change only the steps we allow | **Subclasses can still misbehave**: e.g. maxCredits() returning 0 |

**Remember:** Reuse, one fix point, guaranteed order; paid for with inheritance and a flow split across classes.

#### Four design decisions

*Label: The pattern · Chapter 16, slide 22 of 38 · teaching slide · id `ch16:design-decisions`*

Each liability has a matching habit when you write the abstract class:

**On the board:**

| Decision | Why |
|---|---|
| **Make the template method final** | Otherwise a subclass can override register() and skip a step. |
| **Make primitive operations protected** | Only the template method calls them. Clients call register(). |
| **Keep the abstract steps few** | Each one is work for every new subclass. Prefer a hook with a default. |
| **Name the steps clearly** | GoF suggest a prefix such as do, as in doGet() and doPost() in servlets. |

**Worked example.**

The third decision raises a question: what is "a hook with a default"? That is the next section.

**Remember:** final template method, protected primitives, few abstract steps, clear names.

#### Practice from the book

*Label: Practice · The pattern · Chapter 16, slide 23 of 38 · practice launcher · id `ch16:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW16-PF2b.

### 16.4 Hooks

#### Hooks: steps a subclass may override

*Label: Hooks · Chapter 16, slide 24 of 38 · teaching slide · id `ch16:hooks`*

Every abstract step is a must for every subclass. When most subclasses agree on a step, give it a default instead.

**A hook is a method in the abstract class with an empty or default body. A subclass may override it to hook into the algorithm at that point, or ignore it.**

Two kinds: a **boolean hook** decides whether a step runs; an **empty hook** adds an optional step.

**On the board:**

|   | Abstract (primitive) operation | Hook |
|---|---|---|

Body in the abstract class | none | empty, or a default |

Must a subclass override it? | yes: the compiler insists | no: only if it needs to |

Use it for | a step every subclass does differently | an optional step, or a yes/no decision |

In registration | prerequisitesMet(), maxCredits() | needsAdvisorApproval(), afterEnroll() |

And the template method itself? It has a body and is final: a subclass **cannot** override it.

The JDK works this way: extend `AbstractList`, write `get()` and `size()`, and `contains()` and `indexOf()` work; `add()` is a hook that throws.

**Remember:** Primitive: no body, must override. Hook: default body, may override. Template method: final, cannot override.

#### A hook in registration: advisor approval

*Label: Hooks · Chapter 16, slide 25 of 38 · teaching slide · id `ch16:hook-registration`*

A new rule: graduate registrations need advisor approval, and summer students get a fee invoice after enrolling.

Registration gains two steps in `register()` and two hooks with defaults: `needsAdvisorApproval()` returns false, `afterEnroll()` does nothing. Only the classes that care override them. Pick a student and run the call.

**On the board:**

```
public final String register(Student s, Section sec) {
    // ... holds, prerequisites, capacity, credits ...
    if (needsAdvisorApproval())        return "Pending: advisor approval";    enroll(s, sec);
    notify(s, sec);
    afterEnroll(s, sec);    return "Enrolled";
}
// hooks: a default that a subclass MAY override
protected boolean needsAdvisorApproval() { return false; }
protected void afterEnroll(Student s, Section sec) { }
```

**Interactive model (described, since it runs only in the app):** One select runs register() for Ali (Undergrad, no hooks overridden: Enrolled), Sara (Grad overrides needsAdvisorApproval() true: Pending: advisor approval) or Huda (Summer overrides afterEnroll(): invoice line, Enrolled).

**Worked example.**

UndergradRegistration and VisitingRegistration were not edited at all: they keep the defaults.

**Remember:** Only subclasses that need the optional step override the hook; the rest inherit the default.

#### Quick check: Hooks

*Label: Check · Hooks · Chapter 16, slide 26 of 38 · quick check · id `ch16:check-header`*

**Question:** In DataExporter, `includeHeader()` returns true and `export()` calls `writeHeader()` only if it is true. A subclass that does NOT want a header should:

- **A.** override export
- **B.** override includeHeader to return false  (correct)
- **C.** leave writeHeader unimplemented
- **D.** override openFile

**Answer:** B. override includeHeader to return false

**Why:** includeHeader() is a boolean hook: override it and the template method skips the step.

**Why not the others:**
- A: export() is final; it cannot be overridden.
- C: writeHeader() is abstract: a concrete subclass must implement it, or it will not compile.
- D: openFile() is private: not visible to subclasses.

**Hint:** Which method has a default you can change?

*Source: Practice exam: Practice Final, Question 12 (c)*

#### Classify every method: the SortTemplate example

*Label: Hooks · Chapter 16, slide 27 of 38 · teaching slide · id `ch16:sort-template`*

Here is a class called SortTemplate, a classic question: which method is the template method, which is the primitive method, and what can a user override? Apply the three rules: **final with a body** that runs the steps is the template method; **abstract** means primitive; **a default body, not final** means hook.

Pick each method. The surprise: nothing is abstract, so there is **no primitive operation** at all. `doSort()` is a fixed step nobody can change. The class is not even abstract, which is why `new SortTemplate()` compiles.

**Interactive model (described, since it runs only in the app):** One select classifies SortTemplate methods: sort() template method (final), prepare() and complete() hooks (empty default, may override), doSort() final fixed step; there is no primitive operation.

**Remember:** sort = template method; prepare and complete = hooks; doSort = final fixed step; no primitive.

#### Quick check: SortTemplate

*Label: Check · SortTemplate · Chapter 16, slide 28 of 38 · quick check · id `ch16:check-primitive`*

**Question:** In SortTemplate (`sort` final; `prepare` and `complete` with empty default bodies; `doSort` protected final), the primitive method is:

- **A.** sort
- **B.** prepare
- **C.** doSort
- **D.** none of the above  (correct)

**Answer:** D. none of the above

**Why:** A primitive is a step subclasses must implement, normally abstract. Nothing here is abstract: prepare and complete are hooks, doSort is final.

**Why not the others:**
- A: sort is the template method.
- B: prepare has a default body: a hook.
- C: doSort is final: a fixed step no subclass can change.

**Hint:** Is any method abstract?

*Source: Past exam: TM1 (b)*

#### Practice from the book

*Label: Practice · Hooks · Chapter 16, slide 29 of 38 · practice launcher · id `ch16:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW16-TM1a, SW16-TM1d, SW16-PF12d, SW16-PQ1gh, SW16-PQ6c.

### 16.5 Template vs Strategy

#### Where the pattern runs out

*Label: Template vs Strategy · Chapter 16, slide 30 of 38 · teaching slide · id `ch16:weakness`*

An exchange student arrives whose credit limit must be checked **before** the prerequisites. Can a subclass do that? No: the order lives in the final `register()`, the same for everyone.

And a GradRegistration object is graduate forever: its steps come from its class, chosen at compile time. This is the inheritance cost behind "favour composition over inheritance".

**On the board:**

| Ask yourself | Answer |
|---|---|
| What makes the pattern work? | A final template method fixes the steps and their order; the varying steps are abstract protected methods that subclasses fill in; hooks give optional extension points. |
| A problem or disadvantage? | A rule that needs a different order cannot be expressed. Every subclass is bound to Registration at compile time (composition over inheritance). |
| Related patterns? | Strategy: pass a CreditRule object instead of overriding maxCredits(), changeable at run time. The Hollywood Principle links it to Observer. |

**Remember:** The order is the same for everyone, and the varying steps are fixed at compile time.

#### Template Method vs Strategy: inheritance vs composition

*Label: Template vs Strategy · Chapter 16, slide 31 of 38 · teaching slide · id `ch16:vs-strategy`*

Both patterns let part of the behaviour vary. They differ in **how**. Switch the diagram.

**Template Method**: the superclass owns the algorithm; a **subclass** overrides some steps. Inheritance, fixed at compile time.

**Strategy**: the context HAS-A strategy object and delegates the **whole** algorithm to it. Composition, swappable at run time with a setter.

**Interactive model (described, since it runs only in the app):** UML with a select: Template Method (Registration with abstract maxCredits(), GradRegistration returns 12, inheritance) vs Strategy (Registration has rule : CreditRule with setRule(); GradRule 12 and ExchangeRule 15 implement CreditRule, composition, run time).

**Worked example.**

In `Arrays.sort(staff, comparator)` the **comparator is a Strategy** object; the template method is `sort()`.

**Remember:** Template Method: subclasses vary steps (inheritance). Strategy: objects vary the whole algorithm (composition).

#### Quick check: Look-alikes

*Label: Check · Look-alikes · Chapter 16, slide 32 of 38 · quick check · id `ch16:check-vs`*

**Question:** The registrar wants to change a student's credit-limit rule while the program runs, without creating a new registration object. Which design fits?

- **A.** Strategy: Registration holds a CreditRule object  (correct)
- **B.** Template Method: a new subclass
- **C.** Make register() non-final
- **D.** Add a hook

**Answer:** A. Strategy: Registration holds a CreditRule object

**Why:** Swapping behaviour at run time needs composition: a CreditRule object with a setter.

**Why not the others:**
- B: A subclass is chosen at compile time; the object cannot change class.
- C: That only lets subclasses break the order; it still binds at compile time.
- D: A hook is still overridden in a subclass, fixed at compile time.

**Hint:** Run time means composition.

*Source: Generated: Lecture 16 slides (Template Method), activity question 3*

#### Practice from the book

*Label: Practice · Template vs Strategy · Chapter 16, slide 33 of 38 · practice launcher · id `ch16:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): SW16-N3.

### 16.6 Review

#### Quick check: Tracing

*Label: Check · Tracing · Chapter 16, slide 34 of 38 · quick check · id `ch16:check-chess`*

**Question:** ```
class Chess extends Game {
    void initialize() { System.out.println("Setting up board"); }
    void startPlay()  { System.out.println("Playing chess"); }
    void endPlay()    { System.out.println("Checkmate!"); }
}
``` Using the Game class above, what is printed by `new Chess().play();`?

**Why:** Chess does not override showScore(), so it stays false and printScore() is skipped. play() still runs initialize() and startPlay() first, and Chess is concrete, so play() inherited from Game runs normally.

**Hint:** What does the hook return in Chess?

*Source: Practice exam: Practice Quiz, Question 6 (b)*

#### Explain Template Method in your own words

*Label: Recap · Chapter 16, slide 35 of 38 · teaching slide · id `ch16:story-recap`*

First, say it in your own words (the tutor can check): what problem does the pattern solve, who calls whom, and which methods may a subclass override?

Then compare with the chain:

1. One process was copied into a class per student type, so fixes landed in one copy and the order drifted. The steps moved into one **final template method** in an abstract class.
2. Only some steps vary. They became **abstract protected primitive operations** that each subclass fills in.
3. Too many abstract steps burden every subclass. Optional steps became **hooks** with a default.
4. The superclass calls the subclass: the **Hollywood Principle**.
5. Inheritance fixes the steps at compile time. To swap a whole algorithm at run time, use **Strategy** (composition).

**Next:** the Open-Closed Principle, coupling and cohesion: the yardsticks behind every design choice in these patterns.

**Remember:** Skeleton once and final; primitives must be filled in; hooks may be; the superclass calls you.

#### Chapter 16 on one page

*Label: Summary · Chapter 16, slide 36 of 38 · teaching slide · id `ch16:summary`*

**On the board:**

| Topic | Remember |
|---|---|
| Intent | Skeleton of an algorithm in an operation; some steps deferred to subclasses; structure unchanged |
| Roles | AbstractClass (template method + primitives), ConcreteClass (implements primitives); inheritance only |
| Template method | Concrete, final: subclasses cannot skip or reorder steps |
| Primitive operation | Abstract, protected: subclasses must override |
| Hook | Empty or default body: subclasses may override |
| Hollywood | Don't call us, we'll call you: superclass calls subclass |
| JDK | AbstractList (get, size; add throws), InputStream, HttpServlet |
| Liabilities | Bound by inheritance at compile time; flow split across classes; fixed order for all |
| vs Strategy | Template: inheritance, some steps. Strategy: composition, whole algorithm, run time |

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 16, slide 37 of 38 · teaching slide · id `ch16:concept-index`*

Each idea has one home slide.

**On the board:**

| Idea | Home slide |
|---|---|
| The copied-classes problem | First attempt / A change request breaks the copies |
| Principles behind the fix | One cause: the steps are copied into every class |
| final, protected abstract, private | Inside Registration: four kinds of method |
| Calls down at run time | Follow one call: Sara registers |
| Intent and applicability | The intent, word for word |
| Roles and class diagram | Structure: two classes, one inheritance arrow |
| Sequence diagram | Collaborations: one object, code from two classes |
| Hollywood Principle | The Hollywood Principle |
| Benefits, liabilities, decisions | Benefits and liabilities / Four design decisions |
| Hook vs primitive | Hooks: steps a subclass may override |
| Exam classification | Classify every method: the SortTemplate example |
| JDK examples | Template Method in the JDK: AbstractList |
| Template vs Strategy | Template Method vs Strategy: inheritance vs composition |

#### Finish

*Chapter 16, slide 38 of 38 · finish slide · id `ch16:finish`*

## Chapter 17: Exam-eve review

**Scope:** Exam-eve review of the whole SWE 316 final: the Open-Closed Principle, coupling and cohesion, and the patterns Singleton, Composite, State, Strategy, Observer, Facade (with the Principle of Least Knowledge), Command and Template Method: each intent word for word, its class diagram, its key method, variants and trade-offs, look-alikes (Strategy/State, Template Method/Strategy, Decorator/Composite, Facade/Adapter/Command) and true/false trap words.

*Reading: Chapters 4, 8, 9 and 11 to 16 of this deck · 16 slides in the deck (3 quick checks), 0 book questions, sections: 0. Overview, 1. Principles, 2. Singleton, Composite, 3. State, Strategy, 4. Observer, Facade, 5. Command, Template, 6. Look-alikes, 7. Mixed practice*

**Key points of the chapter:**
- Learn each intent word for word: true/false items swap one word (global/local, one-to-many/one-to-one, cohesion/coupling).
- State and Strategy share a diagram: a state switches itself and holds the context; a strategy is picked by the client and holds no back reference.
- Template Method uses inheritance and varies some steps; Strategy uses composition and swaps the whole algorithm at run time.
- Composite holds many children (a tree); Decorator wraps one object to add behaviour.
- Facade simplifies, Adapter converts, Command turns a request into an object.
- Read every "only", "never", "always" and "must" twice: most false statements are over-general.

### 17.0 Overview

#### The whole course on ten screens

*Label: SWE 316 · Exam-eve review · Chapter 17, slide 1 of 16 · title slide · id `review:start`*

This is the page for the last hour. Nothing here is new: every screen is one topic from the course, squeezed down to what the final actually asks.

Each topic screen gives you five things, always in the same order: the **intent** word for word (true/false questions swap a single word in it), the **class diagram** with the names you will see on the paper, the **key method** in a few lines of Java, the **variants and trade-off** in one line, and the **look-alike** it is most often confused with.

Read each screen once, then cover it and say the intent and draw the diagram from memory. If one will not come back, follow its "Go back to" link to the chapter that explains it in full. The last screens put the look-alikes side by side and list the trap words examiners use. Good luck tomorrow.

### 17.1 Principles

#### Open-Closed, coupling and cohesion

*Label: Principles · Chapter 17, slide 2 of 16 · teaching slide · id `review:ocp-coupling-cohesion`*

**Open-Closed.** **A module should be open for extension but closed for modification.**
**Coupling.** **Coupling occurs when there are interdependencies between one module and another.** Reduce it.
**Cohesion.** **A subsystem or module has high cohesion if it keeps together things that are related to each other, and keeps out other things.** Increase it.

**Variants and trade-off.** Coupling, tightest to loosest: content, common, control, stamp, data. Cohesion: functional strongest, coincidental weakest.

**Don't confuse with** each other: coupling is *between* modules, cohesion *inside* one. Nor OCP with SRP (one reason to change).

Go back to Open-Closed, the coupling ladder, Chapter 4 index

**On the board:**

```
class DiscountManager {
    void processBookDiscount(BookDiscount discount) {
        discount.getBookDiscount();
    }
}
// new discount = one new class
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

### 17.2 Singleton, Composite

#### Singleton: one object, one global way in

*Label: Singleton · Chapter 17, slide 3 of 16 · teaching slide · id `review:singleton`*

**Singleton intent.** **Ensure a class only has one instance, and provide a global point of access to it.**

**Variants and trade-off.** Lazy (create on the first call) breaks with two threads; fix it with a `synchronized` getInstance (safe, every call pays the lock), early instantiation (made at class load, even if unused) or double locking (check, lock, check again).

**Don't confuse with** **a static utility class**: a Singleton is a real object reached through `getInstance()`; the constructor is **private**, the field and the method are **static**.

Go back to the intent, Chapter 8 index

**On the board:**

```
private static Singleton instance;
private Singleton() { }
public static Singleton getInstance() {
    if (instance == null)
        instance = new Singleton();
    return instance;
}
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

#### Composite: a group answers like one item

*Label: Composite · Chapter 17, slide 4 of 16 · teaching slide · id `review:composite`*

**Composite intent.** **Compose objects into tree structures to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects uniformly.**

**Variants and trade-off.** **Transparent**: add and remove in Component, uniform, but a leaf throws at run time. **Safe**: add and remove only in Composite, checked at compile time, but the interfaces differ.

**Don't confuse with** **Decorator**: both are a Component that holds a Component, but Composite holds **many** children (a tree), Decorator wraps **one** to add behaviour.

Go back to the intent, Chapter 9 index

**On the board:**

```
public void operation() {          // in Composite
    for (Component c : children)
        c.operation();              // no instanceof, no casts
}
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

### 17.3 State, Strategy

#### State: the object behaves by its current state

*Label: State · Chapter 17, slide 5 of 16 · teaching slide · id `review:state`*

**State intent.** **Allow an object to alter its behavior when its internal state changes. The object will appear to change its class.** Also known as Objects for States.

**Variants and trade-off.** A new state is easy (one new class, a getter, one changed transition); a new action is hard, because every state class changes.

**Don't confuse with** **Strategy**: same diagram, but each state holds the machine and switches it with `setState()`; a strategy is chosen by the client and never switches itself.

Go back to the intent, Chapter 11 index

**On the board:**

```
public void turnCrank() {           // GumballMachine
    state.turnCrank();              // delegate, no if/else
}
// inside HasQuarterState.turnCrank():
gumballMachine.setState(gumballMachine.getSoldState());
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

#### Strategy: the algorithm is a plug-in object

*Label: Strategy · Chapter 17, slide 6 of 16 · teaching slide · id `review:strategy`*

**Strategy intent.** **Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.** Also known as Policy.

**Variants and trade-off.** A new algorithm is one new class (Open-Closed), swappable at run time. The price: clients must know the strategies, more objects and classes, and communication overhead.

**Don't confuse with** **State**: the client picks the strategy, and a concrete strategy has **no** back reference to the context.

Go back to the intent, Chapter 12 index

**On the board:**

```
private Border border;                    // JComponent
public void setBorder(Border b) { border = b; }
public void paintBorder(Graphics g) {
    border.paintBorder(this, g, ...);
}
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

### 17.4 Observer, Facade

#### Observer: one change, every dependent told

*Label: Observer · Chapter 17, slide 7 of 16 · teaching slide · id `review:observer`*

**Observer intent.** **Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.** Also known as Dependents, Publish-Subscribe.

**Variants and trade-off.** **Pull**: `update()`, then the observer calls getters. **Push**: `update(data)`, costly with large data. The client attaches; a new observer is one class plus one attach line.

**Don't confuse with** **polling**: observers never ask on a timer; the subject calls them when its state changes.

Go back to the intent, Chapter 13 index

**On the board:**

```
protected void notifyObservers() {
    for (Observer o : observers) o.update();
}
public void setVotes(int a, int b, int c) {
    this.a = a; this.b = b; this.c = c;
    notifyObservers();
}
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

#### Facade: one simple door into a subsystem

*Label: Facade and Least Knowledge · Chapter 17, slide 8 of 16 · teaching slide · id `review:facade`*

**Facade intent.** **Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.**
**Least Knowledge.** Talk only to your immediate friends: the object itself, its parameters, objects it creates, its components.

**Variants and trade-off.** The client depends on fewer classes, but the facade can grow into a god class. Fixing a Demeter chain costs more wrapper methods.

**Don't confuse with** **Adapter**: an adapter **converts** one interface into the one a client expects; a facade **simplifies** many.

Go back to the intent, Least Knowledge, Chapter 14 index

**On the board:**

```
public void watchMovie(String movie) {
    lights.dim(10); screen.down(); projector.on();
    amp.on(); amp.setVolume(5); player.play(movie);
}
// Demeter: car.readFuelLevel(), not
// car.getEngine().getFuelInjector().readFuelLevel()
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

### 17.5 Command, Template

#### Command: a request you can keep, queue and undo

*Label: Command · Chapter 17, slide 9 of 16 · teaching slide · id `review:command`*

**Command intent.** **Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.** Also known as Action, Transaction.

**Variants and trade-off.** Undo is the opposite action, with a `lastCommand` or a history stack; a macro command undoes in reverse order. The price is many small classes.

**Don't confuse with** **Facade**: a facade fixes its steps in code; a command is one request as an object. And the **client**, not the invoker, creates the concrete command.

Go back to the intent, Chapter 15 index

**On the board:**

```
public void flipUp() { up.execute(); }     // Switch: the invoker
public class LightOnCommand implements Command {
    private final Light light;            // the receiver
    public void execute() { light.turnOn(); }
}
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

#### Template Method: fixed steps, some filled in later

*Label: Template Method · Chapter 17, slide 10 of 16 · teaching slide · id `review:template-method`*

**Template Method intent.** **Define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm's structure.**

**Variants and trade-off.** The template method is **final**; primitive operations are **abstract** (must override); hooks have a default body (may override). Hollywood: the superclass calls the subclass.

**Don't confuse with** **Strategy**: Template Method uses inheritance and varies some steps; Strategy uses composition and swaps the whole algorithm at run time.

Go back to the intent, Chapter 16 index

**On the board:**

```
public final String register(Student s, Section sec) {
    if (!prerequisitesMet(s, sec)) return "Rejected: prerequisites";
    ...  // capacity, then credits against maxCredits()
    enroll(s, sec); notify(s, sec); return "Enrolled";
}
protected abstract boolean prerequisitesMet(Student s, Section sec);
protected abstract int maxCredits();
```

**Interactive model (described, since it runs only in the app):** Static UML class diagram for the topic on this screen (slide field fig): ocp = DiscountManager uses the BookDiscount interface, CookbookDiscount and BiographyDiscount implement it; singleton = Singleton with static instance, private constructor, static Instance(); composite = Client, Component, Leaf, Composite with children; state = Context, State, ConcreteStateA/B (GoF names); strategy = Context, Strategy, ConcreteStrategyA to C; observer = Subject, Observer, ConcreteSubject, ConcreteObserver; facade = Client, Facade, subsystem classes; command = Client, Invoker, Command, ConcreteCommand, Receiver; template = AbstractClass with templateMethod and two abstract primitive operations, ConcreteClass. No controls.

### 17.6 Look-alikes

#### The look-alikes side by side

*Label: Look-alikes · Chapter 17, slide 11 of 16 · teaching slide · id `review:look-alikes`*

Four pairs draw almost the same picture, and exams love them. For each pair, remember the one question that tells them apart.

When two diagrams look the same, stop reading the boxes and ask what the pattern is **for**: the intent decides, never the code shape.

**On the board:**

| Pair | The one difference |
|---|---|
| **Strategy vs State** | Who switches? The client picks a strategy, and it has no back reference. A state holds the context and switches it itself with `setState()`. |
| **Template Method vs Strategy** | Inheritance or composition? Template Method fixes the order in a final method and lets subclasses fill in *some* steps at compile time. Strategy swaps the *whole* algorithm object at run time. |
| **Decorator vs Composite** | One or many? A decorator wraps **one** component to add a responsibility (a chain). A composite holds **many** children to form a part-whole tree. |
| **Facade vs Adapter vs Command** | What does the wrapper do? Facade **simplifies** a subsystem behind one interface. Adapter **converts** one interface into another. Command turns **one request** into an object you can queue, log or undo. |

**Remember:** Read the intent, not the code shape: who switches, inheritance or composition, one or many, simplify or convert or objectify.

#### Trap words in true/false

*Label: Look-alikes · Chapter 17, slide 12 of 16 · teaching slide · id `review:trap-words`*

Most false statements on past exams are either **too strong** or have **one term swapped**. Before you mark True, circle every absolute word and every technical term, and test each one.

An absolute word is true only if no exception exists anywhere in the course. A swapped term usually keeps the sentence fluent, which is why it fools a quick read.

**On the board:**

| Trap | How it shows up |
|---|---|
| **only** | "Polymorphism can be applied only with inheritance." False: interfaces work too. |
| **never** | "SRP means you should never modify existing classes." False: that is Open-Closed. |
| **always** | Content coupling should always be avoided: true. Check that the word belongs to the right idea. |
| **must** | "The concrete strategy must keep a back reference to the context." False: that is State. |
| **cohesion / coupling** | "Cohesion measures the link between different components." False: that is coupling. |
| **SRP / OCP** | One reason to change is SRP; open for extension, closed for modification is OCP. |
| **global / local** | Singleton gives a **global** point of access, never a local one. |
| **client / invoker** | "The invoker creates the concrete commands." False: the client does. |

**Remember:** Circle "only", "never", "always", "must" and every term; one wrong word makes the whole statement false.

### 17.7 Mixed practice

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 17, slide 13 of 16 · quick check · id `review:check-cohesion`*

**Question:** Cohesion measures the link between different components.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** One term is swapped. The link **between** components is coupling; cohesion is how well the things **inside** one module belong together.

**Why not the others:**
- A: The sentence reads well, which is the trap. "Between different components" is the definition of coupling.

**Hint:** Between modules, or inside one?

*Source: Past exam: Midterm Term 241, P01 (g), and Final Term 232, P06 (b)*

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 17, slide 14 of 16 · quick check · id `review:check-invoker`*

**Question:** [Command] The Invoker is responsible for creating Concrete Commands.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** The client creates the concrete command, gives it its receiver, and hands it to the invoker. The invoker only stores the command and calls `execute()`.

**Why not the others:**
- A: If the invoker created the commands, it would have to know every receiver, which is exactly the coupling Command removes.

**Hint:** Which role in the diagram has the arrow labelled "creates"?

*Source: Past quiz: Facade and Command, FC1 (b)*

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 17, slide 15 of 16 · quick check · id `review:check-srp`*

**Question:** Single Responsibility means that you should never modify classes, interfaces, and other code units that already exist.

- **A.** True
- **B.** False  (correct)

**Answer:** B. False

**Why:** Two traps at once: the absolute word "never", and a swapped principle. Not modifying working code is the closed half of Open-Closed; SRP means a class has one responsibility, one reason to change.

**Why not the others:**
- A: The description belongs to Open-Closed, not to Single Responsibility.

**Hint:** Which principle talks about extension and modification?

*Source: Past exam: Midterm Term 241, P01 (b)*

#### Finish

*Chapter 17, slide 16 of 16 · finish slide · id `review:finish`*

## Practice: book questions

The textbook practice questions as the app asks them (often converted to a choice, fill-in or ordering form), with the answer and explanation. The book wording is given when the question was converted.

### Chapter 4: Open-Closed, Coupling and Cohesion, book questions

#### 4.1 Open-Closed (book questions)

##### SW4-P02e

*mcq · Original: multiple choice*

**Question:** A team is building bookstore software. The figure below shows the first design and the team leader's revised design. Which principle does the revised design follow?

*Figure (drawn diagram). Labels: First design; Revised design; Shelf; Book; DVD; <<interface>>; Item.*

- **A.** Single Responsibility Principle
- **B.** Open-Closed Principle  (correct)
- **C.** Coupling
- **D.** Encapsulation

**Answer:** B. Open-Closed Principle

**Explanation:** A new product type implements Item and Shelf does not change: open for extension, closed for modification.

**Why not the others:**
- A: Not the best answer: the correct one is "Open-Closed Principle".
- C: Not the best answer: the correct one is "Open-Closed Principle".
- D: Not the best answer: the correct one is "Open-Closed Principle".

*Source: Old exam (in the past exam bank), question P02 (e)*

##### SW4-P05a

*written · key question (Asked on 3 papers: Midterm 241, Final 241, Practice final (OCP: add a class, not edit)) · Original: short answer*

**Question:** An order is fully processed when it is paid for. The app supports Mada and Visa; marketing plans more payment types soon.

*Figure (drawn diagram). Labels: OrderProcessor; orderAmount; paymentInfo; paymentProcessor; processOrder(paymentType : String) : boolean; PaymentProcessor; processMadaPayment(amount, paymentInfo); processVisaPayment(amount, paymentInfo).*

In the current design, if we add a new payment type, what changes do we need to make, if any? Assume PaymentInfo already has every attribute a new payment type needs.

**Model answer points:**
- Modify PaymentProcessor (new method) and OrderProcessor (new branch)
- Breaks open-closed; the string is control coupling
- Fix: a Payment interface, one class per type

**Model answer:** Two existing classes must be modified: PaymentProcessor gets a new processXPayment method, and OrderProcessor.processOrder must add another branch on the paymentType string to call it. That breaks the open-closed principle, and the string that selects the behaviour is control coupling. A better design: a Payment interface with process(amount, info), implemented by MadaPayment, VisaPayment and any new type, so OrderProcessor just calls payment.process(...) and never changes.

**Explanation:** Midterm Term 241, P05. The same design is the Strategy question in ch12.

*Source: Old exam or quiz (in the past exam bank), question P05 (a)*

##### SW4-PF3

*written · Practice exam: written answer*

**Question:** Consider the following code:

```
1 class Shape {
2     String type;
3     double radius, width, height;
4 }
5 class AreaCalculator {
6     public double area(Shape s) {
7         if (s.type.equals("circle"))
8             return Math.PI * s.radius * s.radius;
9         else if (s.type.equals("rectangle"))
10             return s.width * s.height;
11         return 0;
12     }
13 }
```

(a) We now need to support a Triangle. Explain why the design above violates the Open-Closed Principle. [2 marks]

(b) Redesign the code so that it follows the Open-Closed Principle. Write the new code. [3 marks]

**Model answer points:**
- (a) Adding a Triangle forces edits to AreaCalculator and Shape: not closed for modification
- (b) A Shape interface with area()
- Circle, Rectangle and Triangle each implement area()
- AreaCalculator just calls s.area()

**Model answer:** **(a)** To add a Triangle we must modify AreaCalculator (add another else-if, plus new fields in Shape). The class is not closed for modification: every new shape changes already-tested code and risks breaking it. **(b)** Make each shape compute its own area behind an abstraction. New shapes are new classes; AreaCalculator never changes. ```
interface Shape {
    double area();
}
class Circle implements Shape {
    private double radius;
    public Circle(double radius) { this.radius = radius; }
    public double area() { return Math.PI * radius * radius; }
}
class Rectangle implements Shape {
    private double width, height;
    public Rectangle(double w, double h) { width = w; height = h; }
    public double area() { return width * height; }
}
class Triangle implements Shape {          // the extension: new class only
    private double base, height;
    public Triangle(double b, double h) { base = b; height = h; }
    public double area() { return 0.5 * base * height; }
}
class AreaCalculator {
    public double area(Shape s) { return s.area(); }
}
```

**Explanation:** Practice final, Q3 (answer key).

*Source: Practice final exam (Term 251), question 3*

#### 4.2 Coupling (book questions)

##### SW4-P02g

*mcq · Original: multiple choice*

**Question:** How can content coupling be reduced in a software system to get a better design?

- **A.** By using direct data access
- **B.** By using interfaces and encapsulation  (correct)
- **C.** By sharing global variables
- **D.** By increasing module interdependence

**Answer:** B. By using interfaces and encapsulation

**Explanation:** Hide the data and expose methods.

**Why not the others:**
- A: Not the best answer: the correct one is "By using interfaces and encapsulation".
- C: Not the best answer: the correct one is "By using interfaces and encapsulation".
- D: Not the best answer: the correct one is "By using interfaces and encapsulation".

*Source: Old exam (in the past exam bank), question P02 (g)*

##### SW4-P02h

*mcq · Original: multiple choice*

**Question:** Which design principle helps avoid content coupling?

- **A.** Encapsulation  (correct)
- **B.** Aggregation
- **C.** Polymorphism
- **D.** Global variables

**Answer:** A. Encapsulation

**Explanation:** Content coupling is fixed with encapsulation (control coupling is the one fixed with polymorphism).

**Why not the others:**
- B: Not the best answer: the correct one is "Encapsulation".
- C: Not the best answer: the correct one is "Encapsulation".
- D: Not the best answer: the correct one is "Encapsulation".

*Source: Old exam (in the past exam bank), question P02 (h)*

##### SW4-P04a

*mcq · Original: multiple choice*

**Question:** The Database class offers one service to its users: execute a query. Internally it uses three helper methods (connect, runQuery, closeConnection), all public. DataConsumer ignores executeQuery and calls them directly:

```
public class DataConsumer {
    public void getData(String query) {
        Database db = new Database();
        db.connect();
        String result = db.runQuery(query);
        db.closeConnection();
        System.out.println("Data is ready");
    }
}
```

Select the type of coupling present here.

- **A.** Stamp coupling
- **B.** Control coupling
- **C.** Content coupling  (correct)

**Answer:** C. Content coupling

**Explanation:** Content coupling: DataConsumer reaches into the internal workings of Database (its helper steps), which should be hidden.

**Why not the others:**
- A: No application class is passed as a parameter.
- B: No flag decides what the callee does.

*Source: Old exam or quiz (in the past exam bank), question P04 (a)*

##### SW4-P04bc

*written · key question (Asked on 3 papers: Midterm 241, Final 232, Practice final (content coupling, fix by encapsulation)) · Original: short answer*

**Question:** Consider this code:

```
public class DataConsumer {
    public void getData(String query) {
        Database db = new Database();
        db.connect();
        String result = db.runQuery(query);
        db.closeConnection();
        System.out.println("Data is ready");
    }
}
```

(b) Describe the problem with this type of coupling (a selection with no explanation gets zero). (c) Describe the changes needed to fix this coupling. No code needed, just explain.

**Model answer points:**
- Problem: the consumer depends on internal steps and their order; internal changes break it
- Fix: make the helpers private (encapsulation)
- The consumer calls only executeQuery(query)

**Model answer:** **(b)** DataConsumer depends on how Database does its job internally, the steps and their order. If Database changes its internals (for example connection pooling, or merging the steps), DataConsumer breaks. It can also misuse the steps, for example forget to close the connection. **(c)** Make connect, runQuery and closeConnection private, so they are hidden inside Database (encapsulation). DataConsumer then calls only the public service executeQuery(query).

**Explanation:** Midterm Term 241, P04 (b) and (c).

*Source: Old exam or quiz (in the past exam bank), question P04 (b) and (c)*

##### SW4-P06bc

*tf · key question (Asked on 2 papers: Midterm 241, Final 232 (cohesion vs coupling; content coupling)) · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. Cohesion measures the link between different components. **False.** That is coupling.
2. Content coupling happens when you declare class variables as public. **False.** Most likely false: declaring a field public only makes content coupling possible. Content coupling happens when another module actually modifies that internal data (slide 13). My reading: the wording is loose, so if the exam says "another class modifies public variables", that is true.

**Explanation:** Final Term 232, P06 (b) and (c).

*Source: Old exam or quiz (in the past exam bank), question P06 (b) and (c)*

##### SW4-P07c

*mcq · Original: multiple choice*

**Question:** This code suffers from:

```
public void routineX(String command) {
    if (command.equals("drawCircle")) {
        drawCircle();
    } else {
        drawRectangle();
    }
}
```

- **A.** Stamp coupling
- **B.** Control coupling  (correct)
- **C.** Content coupling
- **D.** None of the above

**Answer:** B. Control coupling

**Explanation:** The command string controls what the method does (slide 14). Fix with polymorphism.

**Why not the others:**
- A: Not the best answer: the correct one is "Control coupling".
- C: Not the best answer: the correct one is "Control coupling".
- D: Not the best answer: the correct one is "Control coupling".

*Source: Old exam or quiz (in the past exam bank), question P07 (c)*

##### SW4-PF2d

*mcq · Practice exam: multiple choice*

**Question:** Two modules communicate only by passing simple parameters (e.g., int, String). This is:

- **A.** Content coupling
- **B.** Common coupling
- **C.** Control coupling
- **D.** Data coupling  (correct)

**Answer:** D. Data coupling

**Explanation:** Data coupling: only simple data is passed.

**Why not the others:**
- A: Not the best answer: the correct one is "Data coupling".
- B: Not the best answer: the correct one is "Data coupling".
- C: Not the best answer: the correct one is "Data coupling".

*Source: Practice final exam (Term 251), question 2 (d)*

##### SW4-PF4a

*written · key question (Asked on 3 papers: Midterm 241, Final 232, Practice final (control coupling and its fix)) · Practice exam: written answer*

**Question:** Consider the following class:

```
1 class ReportService {
2     public void process(Report r, boolean printMode) {
3         if (printMode) {
4             print(r);
5         } else {
6             saveToDisk(r);
7         }
8     }
9     public double calculateTax(double amount) { ... }
10     public void sendEmail(String to, String message) { ... }
11     public void resizeImage(Image img, int w, int h) { ... }
12 }
```

(a) The process() method and its callers are an example of: Data coupling, Stamp coupling, Control coupling or Content coupling? Explain your choice and how to reduce this coupling. [2 marks]

**Model answer points:**
- Control coupling
- The flag printMode decides the callee's logic
- Fix: two methods, print(Report) and save(Report)

**Model answer:** **Control coupling.** The caller passes a boolean flag (printMode) that decides which logic runs inside process(), so the caller must know about process()'s internal behaviour. Fix: split it into two methods, print(Report) and save(Report), and let the caller call the one it needs.

**Explanation:** Practice final, Q4 (a).

*Source: Practice final exam (Term 251), question 4 (a)*

#### 4.3 Cohesion (book questions)

##### SW4-PF2e

*mcq · Practice exam: multiple choice*

**Question:** A module whose elements are grouped together for no meaningful reason has:

- **A.** Functional cohesion
- **B.** Sequential cohesion
- **C.** Coincidental cohesion  (correct)
- **D.** Communicational cohesion

**Answer:** C. Coincidental cohesion

**Explanation:** Coincidental cohesion: the elements are unrelated.

**Why not the others:**
- A: Not the best answer: the correct one is "Coincidental cohesion".
- B: Not the best answer: the correct one is "Coincidental cohesion".
- D: Not the best answer: the correct one is "Coincidental cohesion".

*Source: Practice final exam (Term 251), question 2 (e)*

##### SW4-PF4b

*written · Practice exam: written answer*

**Question:** Consider this code:

```
1 class ReportService {
2     public void process(Report r, boolean printMode) {
3         if (printMode) {
4             print(r);
5         } else {
6             saveToDisk(r);
7         }
8     }
9     public double calculateTax(double amount) { ... }
10     public void sendEmail(String to, String message) { ... }
11     public void resizeImage(Image img, int w, int h) { ... }
12 }
```

(b) The cohesion of ReportService is best described as: Functional, Coincidental or Sequential? Explain your choice and how to improve the cohesion. [2 marks]

**Model answer points:**
- Coincidental cohesion: unrelated jobs in one class
- Fix: split into focused classes, each functional

**Model answer:** **Coincidental cohesion.** Reports, tax, e-mail and image resizing are unrelated jobs placed in one class. Fix: split it into focused classes (ReportService, TaxCalculator, EmailService, ImageService), each with functional cohesion.

**Explanation:** Practice final, Q4 (b).

*Source: Practice final exam (Term 251), question 4 (b)*

#### 4.4 Review (book questions)

##### SW4-P01

*tf · key question (Asked on 2 papers: Midterm 241, Quiz 1 T232 (abstraction, objects of one class, SRP, inheritance misconceptions)) · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. The concept of "Abstraction" means utilizing abstract classes in Java or any other object-oriented language. **False.** Abstraction means keeping only what matters to the application and hiding the rest. Abstract classes are one tool for it, not its meaning.
2. Single Responsibility means that you should never modify classes, interfaces, and other code units that already exist. **False.** That describes the closed part of open-closed. SRP means a class has one responsibility, one reason to change.
3. The concept of polymorphism can be applied only if we have classes inheriting from each other. **False.** Polymorphism also works through interfaces: unrelated classes implementing the same interface.
4. Design patterns are special arrangements of classes and objects that promote one or more design principles. **True.** Yes, that is what a pattern is.
5. If A extends B and B implements C, then A is of type C. **True.** A is a B, and every B is a C, so an A can be used wherever a C is expected.
6. When creating multiple objects of a class X, they will all have the same functions but each one might have different values of the attributes. **True.** Same class means same behaviour; each object has its own state.
7. Cohesion measures the link between different components. **False.** That is coupling. Cohesion measures how well the things inside one module belong together.
8. Design patterns are specific to a programming language. **False.** Patterns are language-independent design ideas.

**Explanation:** Midterm Term 241, P01 (a) to (h). Topics beyond the final scope (abstraction, SRP, polymorphism basics) are here for completeness.

*Source: Old exam or quiz (in the past exam bank), question P01*

##### SW4-P02a

*mcq · Original: multiple choice*

**Question:** When we utilize the concept of polymorphism, which of the following decides which function to run?

- **A.** The compiler
- **B.** The virtual machine (JVM)  (correct)
- **C.** All of the above
- **D.** None of the above

**Answer:** B. The virtual machine (JVM)

**Explanation:** The JVM. Overriding is resolved at runtime from the actual object, not at compile time.

**Why not the others:**
- A: Not the best answer: the correct one is "The virtual machine (JVM)".
- C: Not the best answer: the correct one is "The virtual machine (JVM)".
- D: Not the best answer: the correct one is "The virtual machine (JVM)".

*Source: Old exam (in the past exam bank), question P02 (a)*

##### SW4-P02b

*mcq · Original: multiple choice*

**Question:** Static attributes represent:

- **A.** Attributes of an interface
- **B.** Shared values across multiple objects  (correct)
- **C.** All of the above
- **D.** None of the above

**Answer:** B. Shared values across multiple objects

**Explanation:** One copy belongs to the class and is shared by all its objects.

**Why not the others:**
- A: Not the best answer: the correct one is "Shared values across multiple objects".
- C: Not the best answer: the correct one is "Shared values across multiple objects".
- D: Not the best answer: the correct one is "Shared values across multiple objects".

*Source: Old exam (in the past exam bank), question P02 (b)*

##### SW4-P02c

*mcq · Original: multiple choice*

**Question:** In abstract classes, we can declare:

- **A.** Concrete methods
- **B.** Abstract methods
- **C.** All of the above  (correct)
- **D.** None of the above

**Answer:** C. All of the above

**Explanation:** An abstract class can have both concrete and abstract methods.

**Why not the others:**
- A: Not the best answer: the correct one is "All of the above".
- B: Not the best answer: the correct one is "All of the above".
- D: Not the best answer: the correct one is "All of the above".

*Source: Old exam (in the past exam bank), question P02 (c)*

##### SW4-P02i

*mcq · Original: multiple choice*

**Question:** Which relationship allows shared attributes and behaviors in object-oriented design?

- **A.** Composition
- **B.** Generalization  (correct)
- **C.** Aggregation
- **D.** Association

**Answer:** B. Generalization

**Explanation:** Generalization is inheritance: subclasses share the superclass's attributes and behaviour.

**Why not the others:**
- A: Not the best answer: the correct one is "Generalization".
- C: Not the best answer: the correct one is "Generalization".
- D: Not the best answer: the correct one is "Generalization".

*Source: Old exam (in the past exam bank), question P02 (i)*

##### SW4-P03

*fixit · key question (Asked on 2 papers: Midterm 241, earlier Midterm (public fields break encapsulation; SRP also on Quiz 2 T231)) · Original: short answer*

**Question:** Identify two concepts or principles this code violates. Give the line number, the concept or principle, and an explanation.

```
/* 01 */ public class Movie {
/* 02 */     public String name;
/* 03 */     public String director;
/* 04 */
/* 05 */     public Movie(String name, String director) {
/* 06 */         this.name = name;
/* 07 */         this.director = director;
/* 08 */     }
/* 09 */     public String getName() { return name; }
/* 10 */     public void setName(String name) { this.name = name; }
/* 11 */     public String getDirector() { return director; }
/* 12 */     public void setDirector(String director) { this.director = director; }
/* 13 */
/* 14 */     public void searchMovie(String name) {
/* 15 */         // some code here
/* 16 */     }
/* 17 */ }
```

**Explanation:** Public fields break encapsulation, and a search over many movies does not belong in the class for one movie. Midterm Term 241, P03. SRP is outside the final scope; encapsulation is not.

*Source: Old exam or quiz (in the past exam bank), question P03*

##### SW4-P20a

*mcq · Original: multiple choice*

**Question:** Consider this code:

```
/* 01 */ public class BankAccount {
/* 02 */     public double balance;
/* 03 */     public BankAccount() { this.balance = 0.0; }
/* 04 */     public void deposit(double amount) { this.balance += amount; }
/* 05 */     public void withdraw(double amount) { this.balance -= amount; }
/* 06 */     public void setBalance(double balance) { this.balance = balance; }
/* 07 */     public double getBalance() { return this.balance; }
/* 08 */ }
```

SavingAccount and CheckingAccount extend BankAccount. The BankAccount class violates this concept:

- **A.** Abstraction
- **B.** Encapsulation  (correct)
- **C.** Inheritance
- **D.** Polymorphism

**Answer:** B. Encapsulation

**Explanation:** Encapsulation: the balance is public and has an unchecked setter.

**Why not the others:**
- A: Not the best answer: the correct one is "Encapsulation".
- C: Not the best answer: the correct one is "Encapsulation".
- D: Not the best answer: the correct one is "Encapsulation".

*Source: Old exam or quiz (in the past exam bank), question P20 (a)*

##### SW4-P20b

*fixit · Original: short answer*

**Question:** Consider this code:

```
/* 01 */ public class BankAccount {
/* 02 */     public double balance;
/* 03 */     public BankAccount() { this.balance = 0.0; }
/* 04 */     public void deposit(double amount) { this.balance += amount; }
/* 05 */     public void withdraw(double amount) { this.balance -= amount; }
/* 06 */     public void setBalance(double balance) { this.balance = balance; }
/* 07 */     public double getBalance() { return this.balance; }
/* 08 */ }
```

Explain how it violates encapsulation. A selection without justification gets zero.

Give the line number of each problem and say what is wrong.

**Explanation:** Encapsulation hides the data and lets it change only through methods that keep it valid. Midterm (earlier term), P20 (b).

*Source: Old exam or quiz (in the past exam bank), question P20 (b)*

##### SW4-P14ae

*tf · Original: true or false*

**Question:** Mark (a) to (e) true or false.

**True or false:**
1. With object-oriented languages, we encapsulate both data and behaviour into special modules called classes. **True.** Yes.
2. If carA and carB are both objects from the same class, they will have the same values of their attributes. **False.** Same class, same attributes, but each object has its own values.
3. Abstraction means making things in simpler form by using abstract classes. **False.** Abstraction is keeping the essential details and dropping the irrelevant ones; abstract classes are just one tool.
4. A good information hiding practice is to make all fields and methods private. **False.** Fields are private, but the methods other classes need must stay public; that public interface is how the object is used.
5. Inheritance allows you to reuse structure and behaviour from another class and focus on adding the extra behaviour of the subclass. **True.** Yes.

**Explanation:** Quiz 1, Term 232, P14.

*Source: Old exam or quiz (in the past exam bank), question P14 (a) to (e)*

##### SW4-P14f

*mcq · Original: multiple choice*

**Question:** *Figure (drawn diagram). Labels: BankAccount; accountNumber; balance; deposit(); withdraw(); BankApplication; accounts; search(id); CheckingAccount; SavingAccount; 1; n.*

The relationship between SavingAccount and BankAccount is:

- **A.** Encapsulation
- **B.** Inheritance  (correct)
- **C.** Polymorphism

**Answer:** B. Inheritance

**Explanation:** Inheritance: a SavingAccount is a BankAccount.

**Why not the others:**
- A: Not the best answer: the correct one is "Inheritance".
- C: Not the best answer: the correct one is "Inheritance".

*Source: Old exam or quiz (in the past exam bank), question P14 (f)*

##### SW4-P14g

*mcq · Original: multiple choice*

**Question:** *Figure (drawn diagram). Labels: BankAccount; accountNumber; balance; deposit(); withdraw(); BankApplication; accounts; search(id); CheckingAccount; SavingAccount; 1; n.*

Polymorphism can be applied to:

- **A.** deposit() method  (correct)
- **B.** search() method
- **C.** accountNumber

**Answer:** A. deposit() method

**Explanation:** deposit() is a method in the hierarchy that subclasses can override. search() is in BankApplication, which has no subclasses, and accountNumber is an attribute.

**Why not the others:**
- B: Not the best answer: the correct one is "deposit() method".
- C: Not the best answer: the correct one is "deposit() method".

*Source: Old exam or quiz (in the past exam bank), question P14 (g)*

##### SW4-P15ac

*tf · key question (Asked on 2 papers: Midterm 241, Quiz 2 T231 (static = one shared copy; SRP; abstract class)) · Original: true or false*

**Question:** Mark (a) to (c) true or false.

**True or false:**
1. A static attribute in a class is the one with a fixed value. **False.** Static means one shared value for the class, and it can still change. A fixed value would be a constant (final).
2. An abstract class works as a template for subclasses but it can't be instantiated. **True.** Yes.
3. By applying the Single Responsibility Principle, every class should focus on a single attribute (primitive types or objects). **False.** SRP is about one responsibility (one reason to change), not one attribute.

**Explanation:** Quiz 2, Term 231, P15.

*Source: Old exam or quiz (in the past exam bank), question P15 (a) to (c)*

##### SW4-P15d

*mcq · Original: multiple choice*

**Question:** *Figure (drawn diagram). Labels: Shelf; <<interface>>; Item; Book; DVD.*

In the diagram, "Item" is a/an:

- **A.** Interface  (correct)
- **B.** Abstract class
- **C.** Class

**Answer:** A. Interface

**Explanation:** A dashed line with a hollow triangle is realization: the classes implement an interface.

**Why not the others:**
- B: Not the best answer: the correct one is "Interface".
- C: Not the best answer: the correct one is "Interface".

*Source: Old exam or quiz (in the past exam bank), question P15 (d)*

##### SW4-P15e

*mcq · Original: multiple choice*

**Question:** *Figure (drawn diagram). Labels: Shelf; <<interface>>; Item; Book; DVD.*

The relationship between Shelf and Item can be described as:

- **A.** Item has a Shelf
- **B.** Shelf is a subclass of Item
- **C.** Shelf has an Item  (correct)

**Answer:** C. Shelf has an Item

**Explanation:** A solid arrow is an association from Shelf to Item: Shelf has an Item.

**Why not the others:**
- A: Not the best answer: the correct one is "Shelf has an Item".
- B: Not the best answer: the correct one is "Shelf has an Item".

*Source: Old exam or quiz (in the past exam bank), question P15 (e)*

##### SW4-PF1abc

*tf · Practice exam: true or false*

**Question:** Classify the following statements as True or False.

**True or false:**
1. [Open-Closed Principle] Software entities should be open for extension but closed for modification. **True.** That is the principle.
2. [Coupling] Content coupling, where one module directly changes the internal data of another module, is the loosest type of coupling. **False.** Content coupling is the tightest (worst) type.
3. [Cohesion] Functional cohesion, where every element of a module contributes to a single well-defined task, is the strongest type of cohesion. **True.** Yes, it is the best type.

**Explanation:** Practice final, Q1.

*Source: Practice final exam (Term 251), question 1 (a) to (c)*

### Chapter 8: Singleton Pattern, book questions

#### 8.1 Why only one (book questions)

##### SW8-N2

*mcq · Original: multiple choice*

**Question:** Which of the following is an applicability condition for Singleton?

- **A.** There must be exactly one instance of a class, and it must be accessible to clients from a well-known access point.  (correct)
- **B.** A class needs to add responsibilities to objects dynamically.
- **C.** An object must notify many dependents when its state changes.
- **D.** All of the above

**Answer:** A. There must be exactly one instance of a class, and it must be accessible to clients from a well-known access point.

**Explanation:** Slide 5, first bullet. The second bullet is about extending the sole instance by subclassing.

**Why not the others:**
- B: That is Decorator.
- C: That is Observer.
- D: Only the first one is a Singleton condition.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 5*

#### 8.2 Structure (book questions)

##### SW8-P16

*tf · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. [Singleton] If we use early instantiation, the JVM will ensure correct behaviour (that only one object is instantiated). **True.** The JVM creates the object during class initialization, before any thread can ask (slide 16).
2. The class diagram of the singleton pattern is a clear case of the delegation form in design patterns. **False.** The class holds a reference to its own type (the line from the class back to itself), which the course calls the recursion form, not delegation.

**Explanation:** Early instantiation is JVM-safe; the Singleton diagram is a self-reference, not delegation to another class.

*Source: Old quiz (Quiz 3, Term 232, in the past exam bank), question P16 (a) and (b)*

##### SW8-N1

*tf · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. The Singleton pattern never allows more than one instance, whatever you change. **False.** Slide 7: it permits a variable number of instances, by changing only getInstance.
2. Instance (getInstance) is a class operation. **True.** Slide 6: Instance is a class operation, that is, static.
3. Clients may create the Singleton with new, as long as they do it only once. **False.** The constructor is private; clients access the instance solely through Instance (slide 6).
4. The Singleton class is responsible for creating and maintaining its own unique instance. **True.** Slide 6, Structure.
5. The constructor of a Singleton must be public static. **False.** It must be private, and a constructor cannot be static.

**Explanation:** Watch for one swapped word: private/public, class/instance operation, never/variable number.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slides 4 to 8*

##### SW8-N7

*fill · Original: match*

**Question:** Match each part of the unique-ID `IDGenerator` (one shared generator that hands out employee and task IDs) to its role in the Singleton pattern.

**Parts and answers:**
- private static IDGenerator instance;: **holds the sole instance  (choices: holds the sole instance, blocks creation from outside, the global point of access, ordinary state of the one object)**
- private IDGenerator() { }: **blocks creation from outside  (choices: holds the sole instance, blocks creation from outside, the global point of access, ordinary state of the one object)**
- public static IDGenerator getInstance(): **the global point of access  (choices: holds the sole instance, blocks creation from outside, the global point of access, ordinary state of the one object)**
- private int nextID = 1000;: **ordinary state of the one object  (choices: holds the sole instance, blocks creation from outside, the global point of access, ordinary state of the one object)**

**Explanation:** nextID is not part of the pattern; it is the data the one object shares with everyone.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 6, and the ID Generator activity*

##### SW8-N11

*written · Original: code from a diagram*

**Question:** Write the Java class for this diagram using early instantiation:

```
+-----------------------------+
|          Printer            |
+-----------------------------+
| - instance : Printer  (static) |
+-----------------------------+
| - Printer()                 |
| + getInstance() : Printer (static) |
+-----------------------------+
```

**Model answer points:**
- private static Printer instance = new Printer(); created in the declaration
- private constructor Printer()
- public static Printer getInstance() returning instance, with no if

**Model answer:** ```
public class Printer {
    private static Printer instance = new Printer();
    private Printer() { }
    public static Printer getInstance() {
        return instance;
    }
}
```

**Explanation:** Minus is private, plus is public, underlined (static) members become static.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slides 6 and 16*

##### SW8-PF1d

*tf · Practice exam: true or false*

**Question:** Classify the following statement as True or False.

**True or false:**
1. [Singleton Pattern] Lazy instantiation of a singleton is thread-safe by default in Java. **False.** Two threads can both see null and create two objects. Make the method synchronized, use eager instantiation, or use double-checked locking.

**Explanation:** Practice final, Q1 (d).

*Source: Practice final exam (Term 251), question 1 (d)*

#### 8.3 The code (book questions)

##### SW8-P17

*fixit · key question (Asked on 2 papers: Quiz 3 T232, Practice final (spot Singleton coding mistakes)) · Original: code repair*

**Question:** Identify two mistakes in this code. Give the line number, the issue, and the code fix.

```
/* 01 */ public class SingletonLogger {
/* 02 */     private static SingletonLogger instance;
/* 03 */     private static SingletonLogger() {
/* 04 */         //
/* 05 */     }
/* 06 */     public static SingletonLogger getInstance() {
/* 07 */         if (instance == null) {
/* 08 */             System.out.println("New logger object created!");
/* 09 */             instance = new SingletonLogger();
/* 10 */         }
/* 11 */         return instance;
/* 12 */     }
/* 13 */ }
/* 14 */ // =====================
/* 15 */ class App {
/* 16 */     public static void main(String[] args) {
/* 17 */         SingletonLogger sing = new SingletonLogger().getInstance();
/* 18 */     }
/* 19 */ }
```

(a) First mistake. (b) Second mistake.

**Explanation:** A Singleton needs a private (not static) constructor, and clients reach it only through the static getInstance.

*Source: Old quiz (Quiz 3, Term 232, in the past exam bank), question P17*

##### CA8-IDG1

*written · Class activity: code writing*

**Question:** Your application needs a small utility that generates unique IDs: Employee 1001, Task 1002, Employee 1003, Task 1004. The IDs must be sequential and unique, regardless of which class requests the next ID.

Design and code the IDGenerator component so that: there is only one instance of IDGenerator throughout the application; the same instance can be accessed by different classes; the generator maintains a single shared sequence of IDs; each request for a new ID returns the next sequential ID; the IDGenerator cannot be instantiated directly from outside the class; any attempt to obtain the generator from different parts of the application must return the same object.

**Model answer points:**
- private static IDGenerator instance
- private IDGenerator() constructor
- public static getInstance() that creates once and returns the same object
- instance field nextID starting at 1000 and getNextID returning ++nextID (first ID 1001)

**Model answer:** ```
public class IDGenerator {
    private int nextID = 1000;
    private static IDGenerator instance;
    private IDGenerator() { }
    public static IDGenerator getInstance() {
        if (instance == null) {
            instance = new IDGenerator();
        }
        return instance;
    }
    public int getNextID() {
        return ++nextID;
    }
}
``` Employee and Task call `IDGenerator.getInstance().getNextID()` in their constructors.

**Explanation:** One shared object means one shared sequence, so IDs never repeat.

*Source: Class activity, Unique ID Generator (2026-02-05 Class Activity - Singleton - ID Generator.pdf), page 1*

##### SW8-N3

*written · Original: short answer*

**Question:** Why must `getInstance()` be `static`? Answer in one or two lines.

**Model answer points:**
- The client has no object yet when it first asks (the constructor is private)
- A non-static method needs an object to call it on
- So it must be called on the class: Singleton.getInstance()

**Model answer:** When the client first asks, no object exists yet, and the private constructor stops it making one. A non-static method needs an object to be called on, so getInstance must be callable on the class itself: `Singleton.getInstance()`.

**Explanation:** A non-static method needs an object, and getInstance is the only way to get that object. (static is not about speed or thread safety.)

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 9 (class activity: why static)*

##### SW8-N8

*type · Original: compute*

**Question:** With the unique-ID IDGenerator (`nextID = 1000`, `getNextID()` returns `++nextID`), the program runs `new Employee(); new Task(); new Task();`. What ID does the second Task get?

**Answer:** `1003`

**Explanation:** Employee 1001, Task 1002, Task 1003: one shared sequence.

*Source: Written for this deck from the ID Generator activity (IDGenerator.java)*

##### SW8-PF5a

*fixit · Practice exam: written answer*

**Question:** The developer wants only one database connection in the whole application:

```
1 public class DatabaseConnection {
2     public static DatabaseConnection connection;
3
4     public DatabaseConnection() {
5         System.out.println("Connecting to DB...");
6     }
7
8     public DatabaseConnection getConnection() {
9         if (connection == null) {
10             connection = new DatabaseConnection();
11         }
12         return connection;
13     }
14 }
```

(a) Identify three mistakes in the above code. Specify the line number, issue, and fix the code. [3 marks]

**Explanation:** Practice final, Q5 (a).

*Source: Practice final exam (Term 251), question 5 (a)*

##### SW8-PF5b

*written · key question (Asked on 2 papers: Practice final, Final 232 (what goes wrong with two threads, one fix)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 public class DatabaseConnection {
2     public static DatabaseConnection connection;
3
4     public DatabaseConnection() {
5         System.out.println("Connecting to DB...");
6     }
7
8     public DatabaseConnection getConnection() {
9         if (connection == null) {
10             connection = new DatabaseConnection();
11         }
12         return connection;
13     }
14 }
```

(b) Two threads call the access method at the same moment, before any instance exists. What can go wrong? Show one way to fix it. [2 marks]

**Model answer points:**
- Race: both threads see null and create an object, giving two instances
- Fix: synchronized method, or eager instantiation, or double-checked locking with volatile

**Model answer:** Both threads can see connection == null and each create an object, so two instances exist. Fix with any one of: make the method synchronized, use eager instantiation, or use double-checked locking with a volatile field. ```
// option 1
private static DatabaseConnection connection;
public static synchronized DatabaseConnection getConnection() { ... }
// option 2: eager
private static final DatabaseConnection connection = new DatabaseConnection();
public static DatabaseConnection getConnection() { return connection; }
```

**Explanation:** Practice final, Q5 (b).

*Source: Practice final exam (Term 251), question 5 (b)*

#### 8.4 Thread trouble (book questions)

##### SW8-P12

*written · key question (Asked on 3 papers: Final 241, Final 232, Practice final (write a thread-safe Singleton)) · Original: code writing*

**Question:** Consider this Logger class:

```
/* 01 */ public class Logger {
/* 02 */     private static final String LOG_FILE = "log.txt";
/* 03 */
/* 04 */     public void log(String message) {
/* 05 */         try (BufferedWriter writer = new BufferedWriter(new FileWriter(LOG_FILE, true))) {
/* 06 */             writer.write(message);
/* 07 */             writer.newLine();
/* 08 */         } catch (IOException e) {
/* 09 */             System.err.println("Failed to log message: " + e.getMessage());
/* 10 */         }
/* 11 */     }
/* 12 */ }
```

(a) Write the additional lines of code needed for this class to become a Singleton. Make sure your implementation takes multi-threading into consideration.

**Model answer points:**
- A static field of type Logger
- A private constructor
- A public static access method getInstance()
- One thread-safety form: synchronized method, early instantiation, or double locking

**Model answer:** ```
private static Logger instance;
private Logger() { }
public static synchronized Logger getInstance() {
    if (instance == null) {
        instance = new Logger();
    }
    return instance;
}
``` Also full marks: eager (`private static Logger instance = new Logger();` with getInstance() returning it), or double-checked locking.

**Explanation:** The three ingredients plus one of the three thread-safe forms.

*Source: Old exam (Final, Term 241, in the past exam bank), question P12*

##### SW8-N4

*mcq · key question (Core point: synchronized getInstance trade-off (main variant); links to the repeated thread-safety point) · Original: multiple choice*

**Question:** `public static synchronized Singleton getInstance()` fixes the multi-threading problem. What is the problem with this approach?

- **A.** Every call takes the lock, even after the object exists, which hurts performance.  (correct)
- **B.** It can still create two objects.
- **C.** It prevents subclassing.
- **D.** It creates the object when the class loads.

**Answer:** A. Every call takes the lock, even after the object exists, which hurts performance.

**Explanation:** The lock is needed only for the first call, but every call pays for it.

**Why not the others:**
- B: Only one thread is inside at a time, so only one object is created.
- C: synchronized has nothing to do with subclassing.
- D: That describes early instantiation.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 14*

##### SW8-N9

*mcq · Original: multiple choice*

**Question:** A `SingletonFrame` class stores the time it was created. Its lazy `getInstance()` (with `if (myInstance == null)`, not synchronized) is called by two threads at about the same time. Which outcome can happen here that the Singleton is supposed to rule out?

- **A.** Only one frame is ever created
- **B.** Two frames with different timestamps can be created  (correct)
- **C.** The program never compiles
- **D.** None of the above

**Answer:** B. Two frames with different timestamps can be created

**Explanation:** If the JVM switches threads right after the if check, both create an object (Be the JVM).

**Why not the others:**
- A: One frame can happen on a lucky run, but it is not the outcome the unsynchronized code rules out. Slide 12 shows two frames: both threads can pass the null check before either stores its object.
- C: The code compiles; the problem appears at run time.
- D: The second option is possible.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slides 12 and 13*

##### SW8-N12

*written · Original: short answer*

**Question:** In two or three lines: why does the lazy getInstance work in a single-threaded program but fail with two threads?

**Model answer points:**
- m_instance is shared by the threads
- The JVM can switch between the null check and the assignment
- Both threads see null and each creates an object, so two instances

**Model answer:** With one thread, the first call stores the object before any other call can check, so later checks see it. With two threads, the JVM can switch right after one thread checks `m_instance == null` and before it stores the object; the other thread also sees null, and both create an object.

**Explanation:** Check-then-create on a shared variable is not atomic.

*Source: Written for this deck from Lecture-08 Threads Handout, pages 4 and 5*

#### 8.5 Ways to create (book questions)

##### SW8-P08a

*mcq · Original: multiple choice*

**Question:** In multi-threaded applications, implementing the singleton pattern should be different. One possible implementation:

```
/* 01 */ class Singleton {
/* 02 */     private static Singleton instance = new Singleton();
/* 03 */     private Singleton() { ... }
/* 04 */     public static Singleton getInstance() {
/* 05 */         return instance;
/* 06 */     }
/* 07 */ }
```

(a) This implementation is called:

- **A.** Double locking
- **B.** Early instantiation  (correct)
- **C.** Lazy instantiation

**Answer:** B. Early instantiation

**Explanation:** Early (eager): the object is created in the field declaration (slide 16, no if).

**Why not the others:**
- A: There is no lock and no check at all.
- C: Lazy creates inside getInstance behind an if; here the object is created in the field declaration.

*Source: Old exam (Final, Term 232, in the past exam bank), question P08 (a)*

##### SW8-P08b

*written · key question (Asked on 2 papers: Final 232, Quiz 3 T232 (early instantiation safe: JVM creates it at class load)) · Original: short answer*

**Question:** Consider this code:

```
/* 01 */ class Singleton {
/* 02 */     private static Singleton instance = new Singleton();
/* 03 */     private Singleton() { ... }
/* 04 */     public static Singleton getInstance() {
/* 05 */         return instance;
/* 06 */     }
/* 07 */ }
```

(b) In this implementation, how do you make sure that no two threads instantiate two objects at the same time?

**Model answer points:**
- The object is created by the JVM at class loading or initialization
- This happens before any thread can call getInstance
- getInstance only returns, it has no check-then-create, so there is no race

**Model answer:** The JVM creates the instance when it loads and initializes the class, before any thread can call getInstance(). getInstance() never creates anything; it only returns the existing object, so there is nothing for two threads to race on.

**Explanation:** Early instantiation moves creation out of getInstance into class initialization.

*Source: Old exam (Final, Term 232, in the past exam bank), question P08 (b)*

##### SW8-P08c

*written · Original: short answer*

**Question:** Consider this code:

```
/* 01 */ class Singleton {
/* 02 */     private static Singleton instance = new Singleton();
/* 03 */     private Singleton() { ... }
/* 04 */     public static Singleton getInstance() {
/* 05 */         return instance;
/* 06 */     }
/* 07 */ }
```

(c) What is the main disadvantage of this approach?

**Model answer points:**
- Object is created even if it is never used
- Wastes memory and start-up time, worse for a heavy object

**Model answer:** The object is created even if it is never used, which wastes memory and start-up time, especially if it is heavy.

**Explanation:** Early creation pays the cost on every run.

*Source: Old exam (Final, Term 232, in the past exam bank), question P08 (c)*

##### SW8-P09

*written · key question (Asked on 3 papers: Final 232, Final 241, Practice final (double-checked locking getInstance)) · Original: code completion*

**Question:** Complete the `getInstance` method using lazy instantiation with the double-locking mechanism.

```
public class SingletonLogger {
    private static SingletonLogger instance = null;
    private SingletonLogger() { ... }
    public static SingletonLogger getInstance() {
        // your code here
        return instance;
    }
}
```

(a) Write the missing code.

**Model answer points:**
- Outer check if (instance == null)
- synchronized (SingletonLogger.class) block
- Inner check if (instance == null) inside the block
- instance = new SingletonLogger(); inside the inner check

**Model answer:** ```
if (instance == null) {
    synchronized (SingletonLogger.class) {
        if (instance == null) {
            instance = new SingletonLogger();
        }
    }
}
``` First check: skip the lock once the object exists. Lock: only one thread creates. Second check: a thread that waited for the lock must not create a second object.

**Explanation:** Check, lock, check again, create (slide 17).

*Source: Old exam (Final, Term 232, in the past exam bank), question P09*

##### SW8-P13a

*mcq · key question (Asked on 3 papers: Final 241, Final 232, Practice final (lazy vs eager trade-off)) · Original: multiple choice*

**Question:** An application needs access to the database for only 10% of user requests. Which singleton implementation is more suitable for the database connection object?

- **A.** Early instantiation
- **B.** Lazy instantiation  (correct)
- **C.** Both a and b
- **D.** Neither a nor b

**Answer:** B. Lazy instantiation

**Explanation:** Lazy: the connection is usually not needed, so create it only when first asked for.

**Why not the others:**
- A: Early would create the connection on every run, even the 90% that never need it.
- C: They differ exactly in when the costly object is made; lazy fits better.
- D: A singleton connection is a reasonable choice here; the question is only which form.

*Source: Old exam (Final, Term 241, in the past exam bank), question P13 (a)*

##### SW8-N5

*written · Original: short answer*

**Question:** In the double locking version, why is `if (m_instance == null)` checked a second time inside `synchronized (Singleton.class)`? Answer in one or two lines.

**Model answer points:**
- Two threads can both pass the first check before the object exists
- The thread that waited for the lock arrives after the object was created
- The second check stops it creating a second object (correctness; the first check is for performance)

**Model answer:** Two threads can both pass the first check while the object is still null. One takes the lock and creates the object; the other waits, and when it gets the lock the second check finds the object, so it does not create a second one.

**Explanation:** Outer check: performance. Inner check: correctness.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 17*

##### SW8-N6

*order · Original: put in order*

**Question:** Put the lines of the double locking getInstance in order.

**Correct order:**
1. `if (m_instance == null) {` (first check)
2. `synchronized (Singleton.class) {`
3. `if (m_instance == null) {` (second check)
4. `m_instance = new Singleton();`
5. `return m_instance;`

**Explanation:** Check, lock, check again, create, then return outside all blocks.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 17*

#### 8.6 Where it is used (book questions)

##### SW8-N10

*mcq · Original: multiple choice*

**Question:** Besides a global access point, what extra benefit comes from making a configuration class a Singleton?

- **A.** The instance acts as a cache, so values read from a database or files are not reloaded each time.  (correct)
- **B.** It encrypts the configuration values.
- **C.** It lets every class keep its own copy of the settings.
- **D.** All of the above

**Answer:** A. The instance acts as a cache, so values read from a database or files are not reloaded each time.

**Explanation:** Slide 19: the singleton keeps the values in its internal structure, avoiding reloading.

**Why not the others:**
- B: Nothing about encryption on the slide.
- C: The opposite: one shared copy.
- D: Only the first is on the slide.

*Source: Written for this deck from Ch8 slides (Lecture-08 - Singleton Design Pattern.pptx), slide 19*

### Chapter 9: Composite Pattern, book questions

#### 9.1 The problem (book questions)

##### SW9-N3

*fill · Original: name the principle*

**Question:** A `Window` draws its widgets by keeping one array per widget class and one loop per array in `update()` (`buttons[k].draw()`, `menus[k].refresh()`, ...). Which principle does this design violate?

**Parts and answers:**
- Principle: **Open-Closed Principle or Open-Closed or Open Closed or OCP or open closed principle or the open-closed principle or open/closed or open/closed principle or open-close principle or open close**

**Explanation:** Slide 5 note: think about the Open-Closed principle. A new widget class forces an edit of Window.update().

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 4 and 5*

#### 9.2 Structure (book questions)

##### SW9-P16c

*tf · key question (Asked on 3 papers: Quiz 3 T232, Quiz T232/T251, Practice final (leaf has no children, composite does)) · Original: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. In the composite design pattern, a leaf is a subclass of the component and it can have its own children. **False.** A leaf is a subclass of the component but has no children; only the composite holds children (slide 15).

**Explanation:** Leaf: no children. Composite: stores child components.

*Source: Old quiz (Quiz 3, Term 232, in the past exam bank), question P16 (c)*

##### SW9-P18a

*tf · Original: true or false*

**Question:** True or false:

**True or false:**
1. In the composite design pattern, a composite is a subclass of the component and it can contain several components. **True.** That is exactly the composite's role: it is a Component and stores child Components (slides 12 and 15).

**Explanation:** Composite is a Component and has many Components.

*Source: Old quizzes (Terms 232 and 251, in the past exam bank), question P18 (a)*

##### SW9-P02d

*mcq · Original: multiple choice*

**Question:** Consider the diagram below. Which statement is true?

*Figure (drawn diagram). Labels: EDocument; name; print(); File; Folder; docs : List<EDocument>; *.*

- **A.** File can be considered a subclass of Folder
- **B.** Folder can contain only a list of Files
- **C.** Folder can contain a list of Files or other Folders  (correct)
- **D.** None of the above

**Answer:** C. Folder can contain a list of Files or other Folders

**Explanation:** Its children are EDocuments, and both File and Folder are EDocuments. That is the Composite structure.

**Why not the others:**
- A: Both File and Folder are subclasses of EDocument; neither is a subclass of the other.
- B: Its list is of EDocument, so it can also hold Folders.
- D: Choice C is true.

*Source: Old exam (in the past exam bank), question P02 (d)*

##### SW9-N1

*fill · Original: fill in the blanks*

**Question:** Complete the intent: "Compose objects into ______ to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions of objects ______."

**Parts and answers:**
- First blank: **tree structures or tree structure or trees or tree or a tree structure**
- Second blank: **uniformly or the same way or the same or identically**

**Explanation:** Slide 11: tree structures, part-whole hierarchies, uniformly. A true/false question often swaps "uniformly" for "differently".

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slide 11*

##### SW9-N10

*fill · Original: match*

**Question:** Match each duty to its participant.

**Parts and answers:**
- declares the interface for objects in the composition: **Component  (choices: Component, Leaf, Composite)**
- has no children; defines behavior for primitive objects: **Leaf  (choices: Component, Leaf, Composite)**
- stores child components: **Composite  (choices: Component, Leaf, Composite)**
- implements child-related operations in the Component interface: **Composite  (choices: Component, Leaf, Composite)**

**Explanation:** Slides 14 and 15.

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 14 and 15*

##### SW9-PF1e

*tf · Practice exam: true or false*

**Question:** Classify the following statement as True or False.

**True or false:**
1. [Composite Pattern] The client must check whether an object is a leaf or a composite before calling its operation. **False.** The client treats leaves and composites uniformly through the component interface.

**Explanation:** Practice final, Q1 (e).

*Source: Practice final exam (Term 251), question 1 (e)*

##### SW9-PF6a

*fill · Practice exam: written answer*

**Question:** A company models its staff as a tree with the composite pattern. Every employee has a name and a salary. A Manager also has a team, which can contain developers and other managers. Employee is an interface with getSalary() and print(); Developer implements it; Manager has name, salary, team : List<Employee>, add, remove, getSalary, print.

```
1 interface Employee {
2     double getSalary();
3     void print();
4 }
5 class Developer implements Employee {
6     private String name;
7     private double salary;
8     public Developer(String name, double salary) {
9         this.name = name;
10         this.salary = salary;
11     }
12     public double getSalary() { return salary; }
13     public void print() { System.out.println(name); }
14 }
```

(a) In this design, Developer plays the role of ______ and Manager plays the role of ______. [1 mark]

**Parts and answers:**
- Developer: **Leaf or a leaf or the leaf or leaf class**
- Manager: **Composite or a composite or the composite or composite class**

**Explanation:** Practice final, Q6 (a). Developer has no team, so it is the Leaf; Manager stores a list of Employees, so it is the Composite; Employee is the Component.

*Source: Practice final exam (Term 251), question 6 (a)*

##### SW9-P19ab

*tf · key question (Asked on 3 papers: Quiz T232, Quiz T251, Final 232 (Decorator: new flavour is one class)) · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. [Decorator Pattern] To add a new flavour, you have to add a single class (the new flavour) and modify the Application class. **True.** Confirmed by the graded quiz. You add one decorator class, and the application, where drinks are built, changes to use it. Compare the final exam version (P06a), which says "modify the base object (Beverage)": that one is false.
2. [Decorator Pattern] Adding a new beverage is difficult in the decorator design pattern. **False.** A new beverage is just a new subclass of Beverage.

**Explanation:** Decorator, not on the final. Quizzes, Terms 232 and 251.

*Source: Old exam or quiz (in the past exam bank), question P19 (a) and (b)*

##### SW9-P06a

*tf · Original: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. [Decorator Pattern, coffee example] To add a new flavor, you have to add a single class and modify the base object (Beverage). **False.** You add one decorator class; Beverage is not touched (open-closed). Compare the quiz version that says "modify the Application class", which is true.

**Explanation:** Decorator, not on the final. Final Term 232.

*Source: Old exam or quiz (in the past exam bank), question P06 (a)*

##### SW9-P07b

*mcq · Original: multiple choice*

**Question:** *Figure (drawn diagram). Labels: VisualComponent; draw(); TextView; Decorator; ScrollDecorator; BorderDecorator.*

To create a TextView with a ScrollDecorator:

- **A.** new ScrollDecorator() add new TextView()
- **B.** new ScrollDecorator(new TextView())  (correct)
- **C.** new TextView(new ScrollDecorator())
- **D.** None of the above

**Answer:** B. new ScrollDecorator(new TextView())

**Explanation:** The decorator wraps the component, so the component goes inside the decorator's constructor. Decorator, not on the final.

**Why not the others:**
- A: Not the best answer: the correct one is "new ScrollDecorator(new TextView())".
- C: Not the best answer: the correct one is "new ScrollDecorator(new TextView())".
- D: Not the best answer: the correct one is "new ScrollDecorator(new TextView())".

*Source: Old exam or quiz (in the past exam bank), question P07 (b)*

##### SW9-P13b

*mcq · Original: multiple choice*

**Question:** Which of the following is NOT a characteristic of the Decorator pattern?

- **A.** It can wrap multiple decorators
- **B.** It uses composition over inheritance
- **C.** It requires modifying the base class  (correct)
- **D.** It allows dynamic behavior addition

**Answer:** C. It requires modifying the base class

**Explanation:** New behaviour comes from new decorator classes; the base class is never modified. Decorator, not on the final.

**Why not the others:**
- A: Not the best answer: the correct one is "It requires modifying the base class".
- B: Not the best answer: the correct one is "It requires modifying the base class".
- D: Not the best answer: the correct one is "It requires modifying the base class".

*Source: Old exam or quiz (in the past exam bank), question P13 (b)*

##### SW9-P02f

*mcq · Original: multiple choice*

**Question:** The delegate form of a design pattern delegates the task to:

- **A.** The clients
- **B.** The setup code
- **C.** Another object  (correct)
- **D.** All of the above

**Answer:** C. Another object

**Explanation:** Delegation hands the work to another object, as a decorator delegates to the object it wraps.

**Why not the others:**
- A: Not the best answer: the correct one is "Another object".
- B: Not the best answer: the correct one is "Another object".
- D: Not the best answer: the correct one is "Another object".

*Source: Old exam or quiz (in the past exam bank), question P02 (f)*

#### 9.3 Call path (book questions)

##### SW9-PF6b

*written · key question (Asked on 2 papers: Final 232, Practice final (write the composite class with recursion)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 interface Employee {
2     double getSalary();
3     void print();
4 }
5 class Developer implements Employee {
6     private String name;
7     private double salary;
8     public Developer(String name, double salary) {
9         this.name = name;
10         this.salary = salary;
11     }
12     public double getSalary() { return salary; }
13     public void print() { System.out.println(name); }
14 }
```

The cost of a manager is his own salary plus the cost of everyone in his team. The print() method of a manager prints his name between square brackets, then prints his team (indentation is not required):

```
[Sara]
    Ali
    [Omar]
        Huda
```

(b) Implement the Manager class completely (constructor, add, remove, getSalary, print). [6 marks]

**Model answer points:**
- Fields and constructor [1]
- add and remove [1]
- getSalary: own salary plus recursion over the team [2]
- print: name in brackets, then recursion [2]

**Model answer:** ```
class Manager implements Employee {
    private String name;
    private double salary;
    private List<Employee> team = new ArrayList<>();
    public Manager(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }
    public void add(Employee e)    { team.add(e); }
    public void remove(Employee e) { team.remove(e); }
    public double getSalary() {
        double total = salary;
        for (Employee e : team)
            total += e.getSalary();      // works for developers AND managers
        return total;
    }
    public void print() {
        System.out.println("[" + name + "]");
        for (Employee e : team)
            e.print();
    }
}
```

**Explanation:** Practice final, Q6 (b) (answer key).

*Source: Practice final exam (Term 251), question 6 (b)*

##### SW9-P11ab

*written · key question (Asked on 3 papers: Quiz T232, Quiz T251, Final 232 (Decorator one-line wrapping)) · Original: one-line code*

**Question:** *Figure (drawn diagram). Labels: Beverage; description; getDescription(); cost(); HouseBlend; DarkRoast; Espresso; Decaf; CondimentDecorator; Milk; Mocha; Soy; Whip.*

(a) In one line of code, prepare one Decaf with mocha and two shots of milk. `Beverage b = ...`

(b) In one line of code, prepare two shots of mocha with whip.

**Model answer points:**
- (a) Decaf innermost, wrapped by Mocha, then Milk twice
- (b) Not possible: no base beverage to wrap

**Model answer:** **(a)** `Beverage b = new Milk(new Milk(new Mocha(new Decaf())));` Any wrapper order is fine as long as Decaf is innermost. **(b)** It can't be done: there is no concrete beverage to wrap. Every decorator needs a Beverage inside it, so a drink must start from a concrete beverage. This is your instructor's own answer; writing a chain of decorators lost marks on the graded quiz.

**Explanation:** Decorator, not on the final. Final Term 232 P11 and quizzes P19.

*Source: Old exam or quiz (in the past exam bank), question P11 (a) and (b) (also quiz P19 (c) and (d))*

##### SW9-P11c

*written · Original: one-line code*

**Question:** *Figure (drawn diagram). Labels: Beverage; description; getDescription(); cost(); HouseBlend; DarkRoast; Espresso; Decaf; CondimentDecorator; Milk; Mocha; Soy; Whip.*

I changed my mind: in one line of code, remove one shot of milk from the drink you prepared before (`new Milk(new Milk(new Mocha(new Decaf())))`).

**Model answer points:**
- Unwrap the outermost decorator once
- Cast to CondimentDecorator to reach beverage

**Model answer:** `b = ((CondimentDecorator) b).beverage;` The outermost layer is a Milk, so unwrapping it once removes one shot of milk. The cast is needed because beverage lives in CondimentDecorator.

**Explanation:** Decorator, not on the final. Final Term 232.

*Source: Old exam or quiz (in the past exam bank), question P11 (c)*

##### SW9-P11d

*written · key question (Core point: why Decorator beats boolean flags (OCP); ties to OCP asked on Midterm 241, Practice final) · Original: short answer*

**Question:** *Figure (drawn diagram). Labels: Beverage; description; milk, soy, mocha, whip : boolean; getDescription(); cost(); hasMilk(), setMilk(); hasSoy(), setSoy(); hasMocha(), setMocha(); hasWhip(), setWhip(); HouseBlend; DarkRoast; Decaf; Espresso.*

Instead of the decorator pattern, one could use Boolean flags to indicate what to include in the beverage, as in Figure 2. Which principle are we violating here? Explain.

**Model answer points:**
- Open-closed principle
- New condiment means editing Beverage
- Flags cannot count a double mocha

**Model answer:** The **open-closed principle**. Every new condiment means editing Beverage: a new flag, new methods and a changed cost(). Existing code is modified instead of extended. Flags also can't express a double mocha.

**Explanation:** Decorator, not on the final. Final Term 232.

*Source: Old exam or quiz (in the past exam bank), question P11 (d)*

#### 9.4 Where add() lives (book questions)

##### SW9-N2

*tf · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. In the transparent option, attempts to add objects to leaves are caught at compile time. **False.** That is the safe option. In the transparent option the call compiles and fails at run time.
2. In the safe option, component and composite have different interfaces. **True.** Slide 20: the cost of safety.
3. The Composite stores child components. **True.** Slide 15, Composite duties.
4. The Component must always define an interface for accessing a component's parent. **False.** Slide 14 marks the parent interface as optional.
5. If the recipient is a Leaf, the request is handled directly. **True.** Slide 16, Collaborations.

**Explanation:** Transparent = uniform, run-time failure on leaves; safe = compile-time check, different interfaces.

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 14 to 20*

##### SW9-N4

*fill · Original: match*

**Question:** Match each property to the place where add and remove are declared.

**Parts and answers:**
- Client can treat all components in the same way: **In Component (transparent)  (choices: In Component (transparent), In Composite (safe))**
- Adding to a leaf is caught at compile time: **In Composite (safe)  (choices: In Component (transparent), In Composite (safe))**
- Leaf.add throws UnsupportedOperationException: **In Component (transparent)  (choices: In Component (transparent), In Composite (safe))**
- Component and Composite have different interfaces: **In Composite (safe)  (choices: In Component (transparent), In Composite (safe))**

**Explanation:** Transparent trades safety for uniformity; safe trades uniformity for compile-time checks.

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 18 to 20*

##### SW9-N8

*mcq · Original: multiple choice*

**Question:** In a file-system Composite, `FileSystemComponent.add` throws `UnsupportedOperationException` and only `Folder` overrides it. `FSC_App` does:

```
for (FileSystemComponent item : items) {
    if (item instanceof Folder)
        item.add(new File("readme.txt"));
}
```

What happens if the `if` line is deleted and `items` holds a File?

- **A.** It compiles, then throws UnsupportedOperationException at run time when it reaches the File.  (correct)
- **B.** It does not compile, because File has no add method.
- **C.** It compiles and silently adds readme.txt to the File.
- **D.** It compiles and skips the File.

**Answer:** A. It compiles, then throws UnsupportedOperationException at run time when it reaches the File.

**Explanation:** This is the transparent option: uniform interface, but meaningless operations on leaves fail at run time.

**Why not the others:**
- B: add is declared in FileSystemComponent (transparent), so the call compiles.
- C: File inherits the throwing add.
- D: Nothing skips it; the inherited add throws.

*Source: Written for this deck from the class activity FSC_App.java and FileSystemComponent.java*

#### 9.5 Right and wrong (book questions)

##### SW9-P18bc

*fixit · key question (Asked on 4 papers: Quiz T232, Quiz T251, Final 232, Practice final (Folder calls child.op() polymorphically, no type checks)) · Original: code repair*

**Question:** The developer is trying to follow the Composite pattern:

```
/* 01 */ interface FileSystemComponent {
/* 02 */     void showDetails();
/* 03 */ }
/* 04 */ class Folder implements FileSystemComponent {
/* 05 */     private List<FileSystemComponent> children = new ArrayList<>();
/* 06 */     private String name;
/* 07 */     public Folder(String name) { this.name = name; }
/* 08 */     public void add(FileSystemComponent c) { children.add(c); }
/* 09 */     public void remove(FileSystemComponent c) { children.remove(c); }
/* 10 */     public void showDetails() {
/* 11 */         System.out.println("Folder: " + name);
/* 12 */         for (int i = 0; i < children.size(); ++i) {
/* 13 */             FileSystemComponent obj = children.get(i);
/* 14 */             if (obj.getClass().getName().equals("Folder")) {
/* 15 */                 ((Folder) obj).showDetails();
/* 16 */             } else {
/* 17 */                 ((File) obj).showDetails();
/* 18 */             }
/* 19 */         }
/* 20 */     }
/* 21 */ }
```

(b) Identify the mistake: give the line number and the issue.
(c) Fix the code.

**Explanation:** The composite forwards the request through the Component interface, with no type checks. Changing line 5 was a common wrong answer on the graded quiz.

*Source: Old quizzes (Terms 232 and 251, in the past exam bank), question P18 (b) and (c)*

##### SW9-P10

*written · Original: code writing*

**Question:** Files and folders are different types of electronic documents. A file has a name, size and extension. A folder has similar attributes plus a list of files or other folders. Clients must treat files and folders uniformly, so the Composite pattern is the best pattern here.

*Figure (drawn diagram). Labels: EDocument; name; print(); File; Folder; docs : List<EDocument>; *.*

The `File` class has a method `print` that simply prints the file name. For a folder, `print` should print the folder name between square brackets, then everything inside it. Indentation is not required:

```
[SWE316]
[Homeworks]
HW1.doc
HW2.doc
```

(a) Implement the Folder class completely.

**Model answer points:**
- extends EDocument
- a list of EDocument (not of File)
- add and remove
- prints its own name in brackets
- then calls print() on each child through EDocument with no type checks

**Model answer:** ```
class Folder extends EDocument {
    private List<EDocument> docs = new ArrayList<>();
    public Folder(String name) { this.name = name; }
    public void add(EDocument d) { docs.add(d); }
    public void remove(EDocument d) { docs.remove(d); }
    public void print() {
        System.out.println("[" + name + "]");
        for (EDocument d : docs) {
            d.print();
        }
    }
}
```

**Explanation:** The folder prints itself, then forwards print() to every child; files and subfolders each do their own part.

*Source: Old exam (in the past exam bank), question P10*

##### CA9-FSC1

*fixit · Class activity: code repair*

**Question:** The following code is intended to display a folder and all its contents. Review the `display()` method implemented in the `Folder` class.

```
01 public void display() {
02     System.out.println("Folder: " + getName());
03     for (FileSystemComponent child : children) {
04         if (item instanceof Folder) {
05             ((Folder) child).display()
06         } elseif (item instanceof File) {
07             ((File) child).display()
08         }
09     }
10 }
```

What is wrong with this implementation? Identify any compilation errors and, more importantly, any design problems related to the Composite design pattern. Explain why each issue matters and suggest how the method should be improved. Would the method need to change if a new type such as `Shortcut` were added? Does it satisfy the Open-Closed Principle?

**Explanation:** display() is declared in FileSystemComponent, so each child already knows how to display itself. The whole method becomes: print the folder name, then `for (FileSystemComponent child : children) child.display();`

*Source: Class activity, Improper Use of the Composite Design Pattern (Improper_Use_of_Composite_Design_Pattern.pdf), page 1*

##### SW9-N7

*written · Original: code writing*

**Question:** Write the Java `Composite` class for this abstract Component (`protected String name`, abstract `add(Component c)`, `remove(Component c)`, `display(int depth)`). `display` prints `depth` dashes followed by the name, then displays each child two levels deeper.

**Model answer points:**
- extends Component and calls super(name)
- List children (not Leaf)
- add and remove change the list
- display prints itself first
- loops over children calling display(depth + 2), no type checks

**Model answer:** ```
class Composite extends Component {
    private List<Component> children = new ArrayList<>();
    public Composite(String name) { super(name); }
    @Override public void add(Component c) { children.add(c); }
    @Override public void remove(Component c) { children.remove(c); }
    @Override public void display(int depth) {
        System.out.println("-".repeat(depth) + name);
        for (Component c : children) {
            c.display(depth + 2);
        }
    }
}
```

**Explanation:** The composite stores Components and forwards the same request to each of them.

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 21 to 23*

##### SW9-N12

*written · Original: short answer*

**Question:** In two or three lines: why is it a mistake for a Composite to check `instanceof` on its children before calling the operation?

**Model answer points:**
- the operation is declared in Component, so polymorphism picks the right version
- a new component type needs a new branch
- breaks Open-Closed / against uniform treatment

**Model answer:** The operation is declared in the Component, so polymorphism already runs the right version for each child. The type check adds a branch per concrete class, so every new component type forces an edit of the composite (breaks Open-Closed) and works against treating all components uniformly.

**Explanation:** Uniform treatment through the Component interface is the whole point of the pattern.

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slides 4 to 10 and 25*

#### 9.6 Consequences (book questions)

##### SW9-P07a

*mcq · Original: multiple choice*

**Question:** To create a "Family Tree" application (father-son relationship), the most appropriate design pattern is:

- **A.** Composite design pattern  (correct)
- **B.** Decorator design pattern
- **C.** State design pattern
- **D.** None of the above

**Answer:** A. Composite design pattern

**Explanation:** A family tree is a part-whole tree: a person has children who have children.

**Why not the others:**
- B: Decorator wraps one object to add responsibilities; it does not build a tree.
- C: State is about behavior changing with internal state.
- D: Composite fits.

*Source: Old exam (in the past exam bank), question P07 (a)*

##### SW9-N9

*mcq · key question (Core point: look-alike, Composite vs Decorator (both hold a Component)) · Original: multiple choice*

**Question:** Both Composite and Decorator have a class that is a Component and also holds a Component. What is the main difference?

- **A.** A composite holds many children to form a part-whole tree; a decorator wraps one component to add responsibilities.  (correct)
- **B.** A composite wraps one component; a decorator holds many.
- **C.** A composite cannot be abstract; a decorator must be.
- **D.** There is no difference.

**Answer:** A. A composite holds many children to form a part-whole tree; a decorator wraps one component to add responsibilities.

**Explanation:** Composite: many children, tree, part-whole. Decorator: one wrapped object, chain, added behavior.

**Why not the others:**
- B: Swapped: the list of many belongs to Composite.
- C: Abstractness is not what separates them.
- D: Purpose and multiplicity differ.

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slide 12, and the Decorator lecture*

##### SW9-N11

*mcq · Original: multiple choice*

**Question:** Which of these is a consequence of the Composite pattern of the Composite pattern?

- **A.** It makes it easier to add new kinds of components.  (correct)
- **B.** It guarantees adding to a leaf is caught at compile time.
- **C.** It makes the client handle files and folders differently.
- **D.** All of the above

**Answer:** A. It makes it easier to add new kinds of components.

**Explanation:** Slide 25: primitive and composite objects in one hierarchy, a simple client, easier to add new kinds of components.

**Why not the others:**
- B: Only the safe option does that, and it is not listed as a consequence.
- C: The opposite: clients treat them uniformly.
- D: Only the first is true.

*Source: Written for this deck from Ch9 slides (Lecture-09 - Composite Design Pattern.pptx), slide 25*

### Chapter 11: State Pattern, book questions

#### 11.1 The problem (book questions)

##### SW11-N8

*mcq · key question (Core point: when to use State (conditional smell)) · Multiple choice: applicability*

**Question:** Which code smell suggests the State pattern?

- **A.** if (state == ...) or switch (state) repeated across many methods  (correct)
- **B.** A class with many constructors
- **C.** Two classes with the same method names
- **D.** A long inheritance chain

**Answer:** A. if (state == ...) or switch (state) repeated across many methods

**Explanation:** Slide 21: the State pattern turns each branch into its own class.

**Why not the others:**
- B: Unrelated to state-dependent behaviour.
- C: Not a State smell.
- D: Not a State smell.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slide 21*

#### 11.2 One class per state (book questions)

##### SW11-P21abc

*tf · key question (Asked on 3 papers: Quiz 2 T251, Final 232 (state holds back reference to context; no if chain)) · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. [State Pattern] The GumballMachine class uses if statements to check which state it is in before taking any action. **False.** That is the problem State removes. The machine just forwards each action to its current state object: state.turnCrank().
2. [State Pattern] In the State pattern, all state transition logic should reside in the GumballMachine class. **False.** Each state decides the next state itself, by calling gumballMachine.setState(...). The transition logic is spread across the state classes.
3. In the State design pattern, each concrete state class (e.g., NoQuarterState, HasQuarterState) holds a reference to the context (e.g., GumballMachine) so that it can transition to other states and access shared machine data. **True.** That reference is how a state calls setState() on the machine and reads shared data like the gumball count.

**Explanation:** The machine delegates; the states hold the machine and make the transitions.

*Source: Old quiz (Quiz 2, Term 251, in the past exam bank), question P21 (a) to (c)*

##### SW11-P24

*written · key question (Asked on 2 papers: Final 232, Practice final (complete a concrete state class)) · Original: code completion*

**Question:** The gumball machine works like this: No Quarter + insert quarter goes to Has Quarter; Has Quarter + eject quarter prints "Quarter returned" and goes to No Quarter; Has Quarter + turn crank prints "You turned..." and goes to Sold; Sold + dispense gives a gumball and goes to No Quarter (or Sold Out if count is 0).

```
public class GumballMachine {
    State soldOutState, noQuarterState, hasQuarterState, soldState;
    public GumballMachine()
    void setState(State state)
    public void insertQuarter()
    public void ejectQuarter()
    public void turnCrank()
}
```

Complete the missing parts (marked ____) of the Has Quarter state:

```
public class HasQuarterState implements State {
    ____                                         // (a)
    public HasQuarterState(GumballMachine gumballMachine) {
        ____                                     // (a)
    }
    public void insertQuarter() {
        System.out.println("You can't insert another quarter");
    }
    public void ejectQuarter() {
        System.out.println("Quarter returned");
        ____                                     // (b)
    }
    public void turnCrank() {
        System.out.println("You turned...");
        ____                                     // (c)
    }
    public void dispense() {
        System.out.println("No gumball dispensed");
    }
}
```

(a) The field and the constructor body. (b) The missing line in ejectQuarter(). (c) The missing line in turnCrank().

**Model answer points:**
- (a) field GumballMachine gumballMachine; and this.gumballMachine = gumballMachine;
- (b) back to No Quarter through setState and the getter
- (c) to Sold through setState and getSoldState()
- Writing the field directly (gumballMachine.soldState) shows the idea, but the getter is the lecture's line

**Model answer:** (a) ```
GumballMachine gumballMachine;
...
this.gumballMachine = gumballMachine;
``` (b) ```
gumballMachine.setState(gumballMachine.getNoQuarterState());
``` (c) ```
gumballMachine.setState(gumballMachine.getSoldState());
```

**Explanation:** Slide 12, lines 2, 5, 12 and 16. The state keeps the machine so it can change the machine's state later.

*Source: Old final (in the past exam bank), question P24*

##### SW11-N3

*written · Code writing*

**Question:** In the Gumball machine example (a GumballMachine context holding a State; states NoQuarterState, HasQuarterState, SoldState and SoldOutState; the machine hands out a gumball per quarter),

Write `insertQuarter()` of `NoQuarterState` and the three action methods of `GumballMachine` (insertQuarter, ejectQuarter, turnCrank).

**Model answer points:**
- NoQuarterState prints, then setState(getHasQuarterState())
- The machine only delegates to state, no if/else
- turnCrank() also calls state.dispense()

**Model answer:** ```
// NoQuarterState
public void insertQuarter() {
    System.out.println("You inserted a quarter");
    gumballMachine.setState(gumballMachine.getHasQuarterState());
}
// GumballMachine
public void insertQuarter() { state.insertQuarter(); }
public void ejectQuarter()  { state.ejectQuarter(); }
public void turnCrank()     { state.turnCrank(); state.dispense(); }
```

**Explanation:** Slides 11 (lines 9 and 10) and 14 (lines 15 to 17).

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 11 and 14*

##### SW11-N4

*fill · Fill in: SoldState.dispense()*

**Question:** In the Gumball machine example (a GumballMachine context holding a State; states NoQuarterState, HasQuarterState, SoldState and SoldOutState; the machine hands out a gumball per quarter), write the two missing getter names.

```
public void dispense() {
    gumballMachine.releaseBall();
    if (gumballMachine.getCount() > 0)
        gumballMachine.setState(gumballMachine.____());   // (1)
    else
        gumballMachine.setState(gumballMachine.____());   // (2)
}
```

**Parts and answers:**
- (1): **getNoQuarterState or getNoQuarterState()**
- (2): **getSoldOutState or getSoldOutState()**

**Explanation:** Gumballs left: back to No Quarter. None left: "Oops, out of gumballs!" and Sold Out.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slide 13*

##### SW11-N10

*fixit · Code repair: find two mistakes*

**Question:** ```
/* 01 */ public class HasQuarterState implements State {
/* 02 */     GumballMachine gumballMachine;
/* 03 */     public HasQuarterState(GumballMachine gumballMachine) { }
/* 04 */     ...
/* 05 */     public void turnCrank() {
/* 06 */         System.out.println("You turned...");
/* 07 */         gumballMachine.state = 3;
/* 08 */     }
/* 09 */ }
```

Find two mistakes and fix them. (a) First mistake. (b) Second mistake.

**Explanation:** The state keeps the machine so it can change the machine's state later, and every transition is an explicit setState(...) call.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 12 and 14*

#### 11.3 A full run (book questions)

##### SW11-N5

*order · Order the messages*

**Question:** In the Gumball machine example (a GumballMachine context holding a State; states NoQuarterState, HasQuarterState, SoldState and SoldOutState; the machine hands out a gumball per quarter),

Put the messages of one purchase (insert a quarter, then turn the crank) in order.

**Correct order:**
1. client calls machine.insertQuarter()
2. NoQuarterState calls setState(hasQuarterState)
3. client calls machine.turnCrank()
4. HasQuarterState calls setState(soldState)
5. machine calls dispense() on SoldState
6. SoldState calls releaseBall()
7. SoldState calls setState(noQuarterState)

**Explanation:** Slide 16, messages 1 to 9 (the forwarding calls 2 and 5 left out).

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slide 16*

##### SW11-PF7a

*written · Practice exam: written answer*

**Question:** A publishing system moves every document through the states Draft, Moderation and Published. A new document starts in Draft. publish() moves Draft to Moderation; approve() moves Moderation to Published; reject() moves Moderation back to Draft. Calling an action that is not allowed in the current state only prints a message and keeps the state.

```
1 public class Document {
2     State draftState, moderationState, publishedState;
3     State state;
4     public Document()
5     void setState(State state)
6     State getDraftState()
7     State getModerationState()
8     State getPublishedState()
9     public void publish()
10     public void approve()
11     public void reject()
12 }
13
1 public class ModerationState implements State {
2     ____                                    // blank 1
3     public ModerationState(Document document) {
4         ____                                // blank 2
5     }
6     public void publish() {
7         System.out.println("Already waiting for review");
8     }
9     public void approve() {
10         System.out.println("Document approved");
11         ____                                // blank 3
12     }
13     public void reject() {
14         System.out.println("Rejected, back to draft");
15         ____                                // blank 4
16     }
17 }
```

(a) Complete the missing parts (the four blanks). [4 marks]

**Model answer points:**
- Blank 1: a Document field
- Blank 2: this.document = document
- Blank 3: approve moves to Published
- Blank 4: reject moves back to Draft

**Model answer:** ```
Document document;                                   // blank 1
this.document = document;                            // blank 2
document.setState(document.getPublishedState());     // blank 3
document.setState(document.getDraftState());         // blank 4
```

**Explanation:** Practice final, Q7 (a).

*Source: Practice final exam (Term 251), question 7 (a)*

##### SW11-PF7b

*written · Practice exam: written answer*

**Question:** Consider this code:

```
1 public class Document {
2     State draftState, moderationState, publishedState;
3     State state;
4     public Document()
5     void setState(State state)
6     State getDraftState()
7     State getModerationState()
8     State getPublishedState()
9     public void publish()
10     public void approve()
11     public void reject()
12 }
13
1 public class ModerationState implements State {
2     ____                                    // blank 1
3     public ModerationState(Document document) {
4         ____                                // blank 2
5     }
6     public void publish() {
7         System.out.println("Already waiting for review");
8     }
9     public void approve() {
10         System.out.println("Document approved");
11         ____                                // blank 3
12     }
13     public void reject() {
14         System.out.println("Rejected, back to draft");
15         ____                                // blank 4
16     }
17 }
```

(b) A new requirement adds an archive() action that moves a Published document to a new Archived state. Which classes must change, and why is this change harder than just adding a new state? [2 marks]

**Model answer points:**
- New ArchivedState class
- archive() added to State: every state class changes
- Document gets archive() and a getter
- PublishedState.archive() does the transition

**Model answer:** Add a new class ArchivedState; add archive() to the State interface, which forces a change in every state class (Draft, Moderation, Published, Archived); add archive() and an archived-state field/getter to Document; PublishedState.archive() performs the transition. Adding a state alone is easy (one new class), but adding a new action changes the interface and therefore all existing state classes.

**Explanation:** Practice final, Q7 (b).

*Source: Practice final exam (Term 251), question 7 (b)*

#### 11.4 Easy vs hard changes (book questions)

##### SW11-P21d

*written · Original: short answer*

**Question:** The following diagram shows the class diagram of the Gumball machine that follows the State pattern:

```
GumballMachine --state--> <<interface>> State
   State: insertQuarter(), ejectQuarter(), turnCrank(), dispense()
NoQuarterState, HasQuarterState, SoldState, SoldOutState implement State
   each holds: GumballMachine gumballMachine
```

(d) Mention one maintenance scenario that is **difficult** to achieve in this example.

**Model answer points:**
- Adding a new action / method / behaviour
- It goes into the State interface
- So every concrete state class must implement it (all four change)

**Model answer:** Adding a new action (a new method, like `refill()`) to the machine. It has to be added to the `State` interface, so **every** state class must be modified.

**Explanation:** This answer got full marks on the graded quiz.

*Source: Old quiz (Quiz 2, Term 251, in the past exam bank), question P21 (d)*

##### SW11-P22

*written · key question (Asked on 4 papers: Quiz 4 T232, Quiz 2 T251, Final 232, Practice final (new state easy, new action hard)) · Original: short answer*

**Question:** The following diagram shows the class diagram of the Gumball machine:

```
GumballMachine --state--> <<interface>> State
   State: insertQuarter(), ejectQuarter(), turnCrank(), dispense()
NoQuarterState, HasQuarterState, SoldState, SoldOutState implement State
   each holds: GumballMachine gumballMachine
```

(a) Mention one maintenance scenario that is **easy** to achieve in the State pattern.
(b) Mention one maintenance scenario that is **difficult** to achieve in this pattern.

**Model answer points:**
- (a) Add a new state: one new class implementing State
- (a) Only states that lead to it (and the machine getter) change
- (b) Add a new method / behaviour
- (b) The State interface changes, so every state class changes

**Model answer:** (a) Adding a new state. You write one new class that implements `State`, and only the states that move into it change (Winner: one class, HasQuarterState.turnCrank(), one getter in the machine). (b) Adding a new method (a new behaviour) to the states. The `State` interface changes, so every concrete state class must be edited.

**Explanation:** These are the instructor's own answers.

*Source: Old quiz (Quiz 4, Term 232, in the past exam bank), question P22*

##### SW11-P23a

*tf · Original: true or false*

**Question:** True or false:

**True or false:**
1. When using the State pattern, adding a new function to the context is difficult. **True.** A new function means a new method in the State interface, which every state class must implement.

**Explanation:** Consistent with the graded quizzes (my reading).

*Source: Old final (in the past exam bank), question P23 (a)*

##### SW11-P23c

*mcq · Original: multiple choice*

**Question:** The following maintenance scenario **cannot** be achieved easily in the State design pattern:

- **A.** Add new state
- **B.** Add new function (behavior)  (correct)
- **C.** Transiting (changing) from one state to another
- **D.** None of the above

**Answer:** B. Add new function (behavior)

**Explanation:** Adding a function touches every state class. Adding a state and transitioning are the easy parts.

**Why not the others:**
- A: A new state is the easy case: one new class.
- C: A transition is one setState(...) line in a state.
- D: B is hard.

*Source: Old final (in the past exam bank), question P23 (c)*

##### SW11-N9

*written · Short answer: why those classes*

**Question:** In the Gumball machine example (a GumballMachine context holding a State; states NoQuarterState, HasQuarterState, SoldState and SoldOutState; the machine hands out a gumball per quarter), a new WinnerState was added (on one turn in ten a customer gets a free extra ball).

Adding WinnerState required changing which existing classes? Why those?

**Model answer points:**
- HasQuarterState.turnCrank(): it leads to Winner
- GumballMachine: winnerState field + getWinnerState()
- Other states untouched

**Model answer:** HasQuarterState, because it is the state that leads to Winner (its turnCrank() now picks WinnerState 1 time in 10), and GumballMachine, for the new winnerState field and getWinnerState(). NoQuarterState, SoldState and SoldOutState are untouched.

**Explanation:** Slide 24 self-check 2.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 17 and 24*

#### 11.5 The pattern (book questions)

##### SW11-P23b

*mcq · Original: multiple choice*

**Question:** [State Pattern] The concrete state has a reference to the context to:

- **A.** Allow the context to call methods in the state
- **B.** Allow the state to call methods in the context  (correct)
- **C.** Avoid the repetitive if statements
- **D.** None of the above

**Answer:** B. Allow the state to call methods in the context

**Explanation:** So the state can call gumballMachine.setState(...) and read shared data. (My reading; no marking visible.)

**Why not the others:**
- A: The context reaches the state through its own state field, not through this reference.
- C: Polymorphism removes the if statements, not the back reference.
- D: B is right.

*Source: Old final (in the past exam bank), question P23 (b)*

##### SW11-N1

*tf · True or false (one swapped term)*

**Question:** Mark each statement as true or false.

**True or false:**
1. State intent: allow an object to alter its behavior when its internal state changes. The object will appear to change its class. **True.** Slide 18, word for word.
2. State intent: allow an object to alter its behavior when its external interface changes. **False.** Internal state, not external interface.
3. The State pattern is also known as Objects for States. **True.** Slide 18.

**Explanation:** Intent: internal state changes, appears to change its class.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slide 18*

##### SW11-N2

*mcq · Multiple choice: map the roles*

**Question:** In the Gumball machine example (a GumballMachine context holding a State; states NoQuarterState, HasQuarterState, SoldState and SoldOutState; the machine hands out a gumball per quarter),

Map the Gumball classes onto the State pattern roles.

- **A.** Context = GumballMachine, State = State, ConcreteState = HasQuarterState  (correct)
- **B.** Context = State, State = GumballMachine, ConcreteState = SoldState
- **C.** Context = HasQuarterState, State = State, ConcreteState = GumballMachine
- **D.** None of the above

**Answer:** A. Context = GumballMachine, State = State, ConcreteState = HasQuarterState

**Explanation:** Slide 19: Context = GumballMachine; State = State (interface); ConcreteState = NoQuarterState, HasQuarterState, SoldState, SoldOutState.

**Why not the others:**
- B: GumballMachine is what clients use: the Context.
- C: HasQuarterState implements one state: a ConcreteState.
- D: A is right.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slide 19*

##### SW11-N7

*tf · True or false (over-general words)*

**Question:** Mark each statement as true or false.

**True or false:**
1. In the State pattern the client decides which ConcreteState the Context uses. **False.** Self-check 1: the states or the context make the transitions, not the client.
2. Every concrete state must implement every action of the State interface, even meaningless ones. **True.** A listed liability, e.g. dispense() in NoQuarterState.
3. Only the Context can ever decide the next state. **False.** Either the Context or the ConcreteStates decide; in the Gumball design the states do.
4. State objects can be shared if they hold no per-context data. **True.** A benefit on slide 22.

**Explanation:** Slides 20 and 22.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slides 20 to 22*

#### 11.6 State vs Strategy (book questions)

##### SW11-N6

*mcq · key question (Asked on 3 papers: Quiz S1 (Strategy no back reference), Quiz 2 T251, Final 232 (State vs Strategy)) · Multiple choice: look-alikes*

**Question:** State and Strategy share the same class diagram. What distinguishes them?

- **A.** Their intent: State changes behaviour automatically as internal state changes and states know each other; in Strategy the client picks an algorithm and strategies are independent.  (correct)
- **B.** State uses an interface; Strategy uses inheritance only.
- **C.** Strategy objects call setState() on the context.
- **D.** Nothing; they are the same pattern.

**Answer:** A. Their intent: State changes behaviour automatically as internal state changes and states know each other; in Strategy the client picks an algorithm and strategies are independent.

**Explanation:** Slide 24 self-check 4.

**Why not the others:**
- B: Both use the same interface-based diagram.
- C: Strategies do not switch the context; the client chooses.
- D: Same diagram, different intent.

*Source: Written for this deck from Ch11 slides (Lecture-11 - State Design Pattern.pptx), slide 23*

### Chapter 12: Strategy Pattern, book questions

#### 12.1 The problem (book questions)

##### SW12-N7

*mcq · Multiple choice: principles*

**Question:** Swing replaces a `switch (borderType)` inside JComponent with a Border interface and one class per border. Which design principles does this redesign apply?

- **A.** Encapsulate what varies
- **B.** Favor composition over inheritance
- **C.** Program to an interface
- **D.** All of the above  (correct)

**Answer:** D. All of the above

**Explanation:** Slide 6: all three. What varies is how a border is drawn; a component HAS-A border; it knows only Border.

**Why not the others:**
- A: True, but not the only one.
- B: True, but not the only one.
- C: True, but not the only one.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 6*

#### 12.2 Border as object (book questions)

##### SW12-N3

*written · Code completion: the context*

**Question:** ```
public abstract class JComponent extends Container {
    ____                                   // (a) the current strategy

    public void setBorder(Border border) {
        ____                                   // (b)
        revalidate();
        repaint();
    }
    protected void paintBorder(Graphics g) {
        if (border != null) {
            ____                               // (c)
        }
    }
}
```

Fill in (a), (b) and (c).

**Model answer points:**
- Field typed by the interface Border, not LineBorder
- setBorder stores the new strategy (swap at run-time)
- paintBorder delegates and passes this plus the area

**Model answer:** (a) `private Border border;` (b) `this.border = border;` (c) `border.paintBorder(this, g, 0, 0, getWidth(), getHeight());`

**Explanation:** Slide 9, lines 2, 5 and 13.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 9*

##### SW12-N4

*written · Code writing: a concrete strategy*

**Question:** Given the `Border` interface (`paintBorder(Component c, Graphics g, int x, int y, int width, int height)`, `getBorderInsets(Component c)`, `isBorderOpaque()`), write the skeleton of a new class `EmptyBorder` that draws nothing and takes no space. Which existing classes must change to use it?

**Model answer points:**
- implements Border
- implements all three methods
- paintBorder body empty
- No change to JComponent or other borders

**Model answer:** ```
public class EmptyBorder implements Border {
    public void paintBorder(Component c, Graphics g,
            int x, int y, int width, int height) { }   // draws nothing
    public Insets getBorderInsets(Component c) { return new Insets(0, 0, 0, 0); }
    public boolean isBorderOpaque() { return false; }
}
``` No existing class changes; the client just calls `ok.setBorder(new EmptyBorder());`

**Explanation:** Slide 12 (one new class) and slide 17 (communication overhead: EmptyBorder ignores the data it is passed).

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 8 and 12*

##### SW12-N5

*fixit · Code repair: find two mistakes*

**Question:** ```
/* 01 */ public abstract class JComponent extends Container {
/* 02 */     private LineBorder border;
/* 03 */     public void setBorder(LineBorder border) { this.border = border; }
/* 04 */     protected void paintBorder(Graphics g) {
/* 05 */         if (border instanceof LineBorder)
/* 06 */             paintLineBorder(g);
/* 07 */     }
/* 08 */ }
```

This "Strategy" design has two mistakes. Find and fix them. (a) First mistake. (b) Second mistake.

**Explanation:** Program to an interface (the field is a Border), and the context only delegates: paintBorder() hands the work to the current strategy.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 8 and 9*

##### SW12-PF1f

*tf · Practice exam: true or false*

**Question:** Classify the following statement as True or False.

**True or false:**
1. [Strategy Pattern] The Strategy pattern replaces conditional statements that select an algorithm with composition. **True.** Each algorithm becomes its own class, and the context holds one and delegates to it.

**Explanation:** Practice final, Q1 (f).

*Source: Practice final exam (Term 251), question 1 (f)*

#### 12.3 Adding a border (book questions)

##### SW12-N6

*mcq · key question (Core point: why Strategy, cost of a switch on type (OCP)) · Multiple choice: change impact*

**Question:** Suppose a JComponent draws its border with a `switch (borderType)` inside itself, instead of using a Border interface. What does adding a DashedBorder require?

- **A.** A new constant, a new case in every switch on the border type, and a new drawing method inside JComponent  (correct)
- **B.** Only one new class DashedBorder
- **C.** One new subclass per component
- **D.** None of the above

**Answer:** A. A new constant, a new case in every switch on the border type, and a new drawing method inside JComponent

**Explanation:** Slide 4: lines 3, 11, 15 and 17; slide 12 compares the two.

**Why not the others:**
- B: That is the Strategy version.
- C: That is the subclassing attempt.
- D: A is right.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 4 and 12*

##### SW12-PF8a

*written · key question (Asked on 3 papers: Final 241, Midterm 241, Practice final (replace conditional/type string with Strategy)) · Practice exam: diagram*

**Question:** A navigation app builds routes as follows:

```
1 class Navigator {
2     public void buildRoute(String from, String to, String mode) {
3         if (mode.equals("car")) {
4             // find the fastest roads
5         } else if (mode.equals("walk")) {
6             // find walking paths
7         } else if (mode.equals("bus")) {
8             // find bus lines
9         }
10     }
11 }
```

(a) Draw the class diagram after applying the Strategy pattern. Label the Context, Strategy, and Concrete Strategy classes. [3 marks]

**Model answer points:**
- Context = Navigator
- Strategy = RouteStrategy interface
- Concrete strategies = CarStrategy, WalkStrategy, BusStrategy
- Association from Navigator, realization arrows from the three classes

**Model answer:** Context: **Navigator**, holds a RouteStrategy and has setStrategy() and buildRoute(). Strategy: interface **RouteStrategy** with buildRoute(from, to). Concrete strategies: **CarStrategy, WalkStrategy, BusStrategy**, each implementing RouteStrategy. Navigator has a composition/association arrow to RouteStrategy; the three concrete classes have realization arrows (dashed, hollow triangle) to it.

**Explanation:** Practice final, Q8 (a).

*Source: Practice final exam (Term 251), question 8 (a)*

##### SW12-PF8b

*written · key question (Core point: write the context and swap strategy at runtime (Practice final)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 class Navigator {
2     public void buildRoute(String from, String to, String mode) {
3         if (mode.equals("car")) {
4             // find the fastest roads
5         } else if (mode.equals("walk")) {
6             // find walking paths
7         } else if (mode.equals("bus")) {
8             // find bus lines
9         }
10     }
11 }
```

(b) Write the Navigator (context) class of your design, and a few lines of client code that plan a car route and then switch to walking at runtime. [3 marks]

**Model answer points:**
- Context holds a RouteStrategy field
- setStrategy switches at runtime
- buildRoute delegates with no if-else
- Client: car route, setStrategy(walk), route again

**Model answer:** ```
class Navigator {
    private RouteStrategy strategy;
    public Navigator(RouteStrategy strategy) { this.strategy = strategy; }
    public void setStrategy(RouteStrategy strategy) { this.strategy = strategy; }
    public void buildRoute(String from, String to) {
        strategy.buildRoute(from, to);      // delegation, no if-else
    }
}
// client
Navigator nav = new Navigator(new CarStrategy());
nav.buildRoute("Home", "KFUPM");
nav.setStrategy(new WalkStrategy());        // switch at runtime
nav.buildRoute("Home", "KFUPM");
```

**Explanation:** Practice final, Q8 (b).

*Source: Practice final exam (Term 251), question 8 (b)*

#### 12.4 The pattern (book questions)

##### SW12-S1b

*mcq · key question (Core point: Strategy intent, one interface many ways) · Original: multiple choice*

**Question:** When a class has a method that can be invoked in several ways, we can use the following pattern:

- **A.** Decorator
- **B.** Strategy  (correct)
- **C.** Law of Demeter
- **D.** None of the above

**Answer:** B. Strategy

**Explanation:** Strategy: each way of doing the job becomes its own class behind one interface, and the context picks one.

**Why not the others:**
- A: Decorator adds behaviour on top of an object; it doesn't choose between algorithms.
- C: A design principle, not a pattern for choosing algorithms.
- D: Strategy fits.

*Source: Old quiz (Quizzes, Terms 231 to 251, in the past exam bank), question S1 (b)*

##### SW12-N1

*fill · Match the roles*

**Question:** In Swing, a JComponent draws its border through a Border interface, and LineBorder and TitledBorder are classes that implement it.

Map the Swing border classes onto the Strategy roles.

**Parts and answers:**
- JComponent: **Context  (choices: Context, Strategy, ConcreteStrategy, Client)**
- Border: **Strategy  (choices: Context, Strategy, ConcreteStrategy, Client)**
- TitledBorder: **ConcreteStrategy  (choices: Context, Strategy, ConcreteStrategy, Client)**
- The code that calls ok.setBorder(new LineBorder(Color.BLUE, 2)): **Client  (choices: Context, Strategy, ConcreteStrategy, Client)**

**Explanation:** Slide 14 role table; slide 10: the client creates a concrete strategy and hands it to the context.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 14*

##### SW12-N2

*tf · True or false: one swapped word*

**Question:** Mark each statement as true or false.

**True or false:**
1. Strategy lets the algorithm vary independently from clients that use it. **True.** Slide 13, the intent.
2. Strategy is an alternative to composition: it uses inheritance (IS-A) instead. **False.** Swapped: Strategy is an alternative to subclassing, composition (HAS-A) instead of inheritance (IS-A).
3. In Strategy, the client never needs to know the concrete strategies. **False.** Liability on slide 17: clients must know the strategies to pick one. The context is the one that knows only the interface.
4. Strategy is also known as Policy. **True.** Slide 13.
5. A strategy usually changes all the time, as the object moves through its life cycle. **False.** That describes State. A strategy changes rarely, usually set once at configuration (slide 21).

**Explanation:** Watch the over-general words and the State/Strategy swaps.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 13, 17 and 21*

##### SW12-N8

*fill · Match: benefit or liability*

**Question:** Mark each consequence of Strategy as a benefit or a liability.

**Parts and answers:**
- Eliminates conditional statements: **Benefit  (choices: Benefit, Liability)**
- Clients must know the strategies: **Liability  (choices: Benefit, Liability)**
- Behaviour can change at run-time: **Benefit  (choices: Benefit, Liability)**
- Communication overhead: **Liability  (choices: Benefit, Liability)**
- An alternative to subclassing: **Benefit  (choices: Benefit, Liability)**
- More objects: **Liability  (choices: Benefit, Liability)**

**Explanation:** Slide 17.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 17*

##### SW12-N10

*written · Short answer: data to the strategy*

**Question:** Name two ways a Context can give its Strategy the data it needs.

**Model answer points:**
- As parameters
- Pass the context itself (this) so the strategy can call back

**Model answer:** Pass the data as parameters of the strategy's method (`x, y, width, height`), or pass the context itself (`this`) so the strategy can call back for what it needs. Swing does both: `border.paintBorder(this, g, 0, 0, getWidth(), getHeight())`.

**Explanation:** Slide 22 self-check 4.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 15 and 22*

##### SW12-N11

*mcq · Multiple choice: JDK examples*

**Question:** Which of these is **not** an example of Strategy?

- **A.** A Container delegating layout to its LayoutManager
- **B.** names.sort(...) with a Comparator
- **C.** A JComponent delegating painting to its Border
- **D.** A gumball machine moving from NoQuarterState to HasQuarterState  (correct)

**Answer:** D. A gumball machine moving from NoQuarterState to HasQuarterState

**Explanation:** The gumball machine is the State example (Lecture 11).

**Why not the others:**
- A: Slide 18: layout managers are strategies.
- B: Slide 18: the comparator is the interchangeable comparison algorithm.
- C: The main example of the lecture.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 18*

##### SW12-N12

*mcq · Multiple choice: applicability*

**Question:** Use the Strategy pattern when:

- **A.** Many related classes differ only in their behaviour
- **B.** You need different variants of an algorithm
- **C.** A class picks its behaviour with many conditionals
- **D.** All of the above  (correct)

**Answer:** D. All of the above

**Explanation:** Slide 16 lists all three, plus: an algorithm uses data that clients shouldn't know about.

**Why not the others:**
- A: Listed, but so are the others.
- B: Listed, but so are the others.
- C: Listed, but so are the others.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 16*

#### 12.5 Strategy in use (book questions)

##### SW12-S1c

*mcq · Original: multiple choice*

**Question:** How do the Strategy and Factory patterns work together?

- **A.** Strategy creates factory objects for object creation
- **B.** Factory ensures a single instance of strategy objects
- **C.** Factory creates strategy objects for dynamic algorithm selection  (correct)
- **D.** Strategy provides a way to access elements of a collection

**Answer:** C. Factory creates strategy objects for dynamic algorithm selection

**Explanation:** The factory decides which concrete strategy object to create (for example from a setting or user choice), and the context uses it.

**Why not the others:**
- A: Backwards: the factory creates the strategies.
- B: B describes Singleton.
- D: D describes Iterator.

*Source: Old quiz (Quizzes, Terms 231 to 251, in the past exam bank), question S1 (c)*

##### SW12-S2a

*mcq · Original: multiple choice on a diagram*

**Question:** You are required to implement a payment processor. A possible implementation would be as shown in the diagram below. Which design pattern can you use to make your implementation more maintainable?

*Figure (drawn diagram). Labels: OrderProcessor; orderAmount; paymentInfo; paymentProcessor; processOrder(paymentType : String) : boolean; PaymentProcessor; processMadaPayment(amount, paymentInfo); processVisaPayment(amount, paymentInfo).*

- **A.** Decorator
- **B.** Strategy  (correct)
- **C.** Singleton
- **D.** Factory method
- **E.** None of the above

**Answer:** B. Strategy

**Explanation:** Strategy. Each payment type (Mada, Visa, and any new one) becomes its own class implementing a PaymentStrategy interface with pay(amount, info). OrderProcessor holds one and calls it, so a new payment type is a new class, not a new method plus another branch on the paymentType string (that's the OCP and control-coupling problem in this design).

**Why not the others:**
- A: Nothing is wrapped to add responsibilities.
- C: The number of instances is not the problem.
- D: Creating objects is not the problem; choosing the payment algorithm is.
- E: Strategy fits.

*Source: Old final (Final, Term 241, in the past exam bank), question S2 (a)*

##### SW12-S2b

*mcq · Original: multiple choice*

**Question:** You are developing an application that lets the user choose from different ways to encrypt data. Because encryption involves interfacing with several classes, you want to simplify access to the encryption process. Which would be the best way to proceed?

- **A.** Use strategy with singleton
- **B.** Use strategy with observer
- **C.** Use façade with strategy  (correct)
- **D.** Use façade with observer
- **E.** Use façade with singleton

**Answer:** C. Use façade with strategy

**Explanation:** Two needs, two patterns: "choose from different ways to encrypt" is Strategy (one class per algorithm), and "simplify access to several classes" is Façade (one simple entry point in front of them).

**Why not the others:**
- A: Nothing needs a single instance.
- B: Nothing needs to be notified of changes.
- D: Façade is right, but the choice of encryption algorithm is Strategy, not Observer.
- E: Singleton does not give a choice of algorithms.

*Source: Old final (Final, Term 241, in the past exam bank), question S2 (b)*

##### CA12-WPN1

*written · Class activity: design*

**Question:** You are building a game where the main character (you) can attack other characters (computer). Various weapons can be used: knife, pistol, machine gun, or none. How can you apply the strategy pattern in this game? Name the roles and write the context's attack method.

**Model answer points:**
- Character is the Context, holding a Weapon
- Weapon interface with useOn(target)
- Knife, Pistol, MachineGun, NoWeapon implement it
- attack(target) delegates: weapon.useOn(target)
- NoWeapon avoids if (weapon == null)

**Model answer:** Context = `Character` with `private Weapon weapon;`, `setWeapon(Weapon w)` and `attack(target) { weapon.useOn(target); }`. Strategy = interface `Weapon` with `useOn(target)`. ConcreteStrategies = `Knife`, `Pistol`, `MachineGun`, `NoWeapon`. The strategy changes at run-time when the player picks up a weapon (`setWeapon(...)`).

**Explanation:** Slide 20: "none" is just another strategy.

*Source: Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slides 19 and 20*

#### 12.6 State vs Strategy (book questions)

##### SW12-S1a

*tf · key question (Asked on 3 papers: Quiz S1, Quiz 2 T251, Final 232 (strategy has no back reference)) · Original: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. [Strategy Pattern] The Concrete Strategy class should have a back reference to the context class. **False.** A strategy is just an interchangeable algorithm; the context holds it and calls it, passing whatever data it needs. It doesn't need to know the context. That is the key contrast with State, where each state does hold the context so it can call setState(). (My reading: the photographed copy left this one unmarked.)

**Explanation:** Same class diagram, different intent: only State needs the back reference.

*Source: Old quiz (Quizzes, Terms 231 to 251, in the past exam bank), question S1 (a)*

##### SW12-N9

*written · key question (Asked on 3 papers: Quiz S1, Quiz 2 T251, Final 232 (State vs Strategy, back reference)) · Short answer: State vs Strategy*

**Question:** State and Strategy have the same class diagram. Give two differences.

**Model answer points:**
- Client picks the strategy; states switch themselves
- Strategies independent; states know successors
- No back reference in Strategy; State holds the context
- Strategy set rarely; state changes all the time

**Model answer:** (1) Who picks the concrete object: in Strategy the **client** chooses (e.g. `setBorder(...)`); in State the states or context switch automatically as actions happen. (2) Do concrete classes know each other: strategies are independent and need no back reference; a state names its successor and holds the context to call `setState()`. Also: a strategy changes rarely (set at configuration), a state changes all the time; the client knows the concrete strategies but not the concrete states.

**Explanation:** Slide 21 table.

*Source: Written for this deck from Ch12 slides (Lecture-12 - Strategy Design Pattern.pptx), slide 21*

### Chapter 13: Observer Pattern, book questions

#### 13.1 The problem (book questions)

##### SW13-O2a

*written · key question (Core point: why Observer, polling problem (Final 232)) · Original: short answer*

**Question:** One possible solution for the subject-observer problem is to put a timer in the observer to periodically check the subject (e.g., every 500 milliseconds) and see if it has changed or not. What is the main issue of this approach?

```
Subject              Observer
+ getState()  <----  timer: every 500 ms, check the subject
```

**Model answer points:**
- Unneeded checks/updates when nothing changed (slide 7: 24 of 30 redraws wasted)
- Late updates: up to one interval of delay
- No good interval: shorter wastes more, longer is staler
- Fix: the subject notifies when it changes

**Model answer:** Polling wastes resources and reacts late. The observer keeps asking even when nothing changed (wasted CPU and calls), and a change that happens between two checks is only seen up to 500 ms later; a value that changes twice between checks can be missed entirely. Observer flips it: the subject tells observers the moment it changes.

**Explanation:** Slide 7 and the Timers handout, Step 4.

*Source: Old exam (in the past exam bank), question O2 (a)*

##### SW13-N11

*type · Compute: the timer numbers*

**Question:** In a polling design (no Observer), each of three views redraws on every tick of a 300 ms timer. The program runs for 3.1 s with 30 redraws in total; the votes are set at the start and change once at 1.35 s. How many of the 30 redraws drew votes that had not changed?

**Answer:** `24`

**Explanation:** 10 ticks × 3 views = 30; only ticks 1 and 5 had new data (6 redraws), so 24 were wasted. The change waited 150 ms (1.35 s to 1.5 s).

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 7 and the Timers handout*

#### 13.2 Views subscribe (book questions)

##### SW13-O1c

*mcq · key question (Asked on 2 papers: Quiz T251, Final 232 (client attaches observers)) · Original: multiple choice on a diagram*

**Question:** The following diagram shows the class diagram of the Observer design pattern:

*Figure (drawn diagram). Labels: Subject; + Attach(Observer); + Detach(Observer); + Notify(); Observer; + Update(); ConcreteSubject; - subjectState; + GetState(); ConcreteObserver; - observerState; observers; subject.*

Which class is responsible for calling the Attach and Detach methods in the Observer pattern?

- **A.** ConcreteObserver
- **B.** ConcreteSubject
- **C.** Client (or MainApp) code  (correct)
- **D.** Observer interface

**Answer:** C. Client (or MainApp) code

**Explanation:** The client (the application) wires them together: it creates the subject and the observers and calls subject.Attach(observer). The subject only stores the list; the observers don't sign themselves up.

**Why not the others:**
- A: The observers don't sign themselves up in the lecture design.
- B: The subject only stores the list.
- D: An interface calls nothing.

*Source: Old exam (in the past exam bank), question O1 (c)*

##### SW13-O2b

*mcq · Original: multiple choice on a diagram*

**Question:** Consider the following class diagram of the subject-observer pattern:

*Figure (drawn diagram). Labels: Subject; + Attach(Observer); + Detach(Observer); + Notify(); Observer; + Update(); ConcreteSubject; - subjectState; + GetState(); ConcreteObserver; - observerState; observers; subject.*

Which class is responsible for connecting subject objects to observer objects?

- **A.** Concrete Observer
- **B.** Concrete subject
- **C.** Application class  (correct)
- **D.** None of the above

**Answer:** C. Application class

**Explanation:** The application class creates the objects and calls Attach() to connect them. This matches the graded Term 251 quiz, where "Client (or MainApp) code" was the marked answer.

**Why not the others:**
- A: Observers don't attach themselves in this design.
- B: It provides Attach but does not choose its observers.
- D: The application class does it.

*Source: Old exam (in the past exam bank), question O2 (b)*

##### SW13-O2c

*written · key question (Asked on 3 papers: Quiz O1, Final 232, Practice quiz (add/remove observers without changing subject)) · Original: maintenance scenario*

**Question:** Consider this Observer class diagram:

*Figure (drawn diagram). Labels: Subject; + Attach(Observer); + Detach(Observer); + Notify(); Observer; + Update(); ConcreteSubject; - subjectState; + GetState(); ConcreteObserver; - observerState; observers; subject.*

Maintenance scenario: I need to add a new observer to my system. Specify the classes to be added and/or modified.

**Model answer points:**
- Add one ConcreteObserver implementing Observer/Update()
- Modify only the application (client): create and attach it
- Subject, ConcreteSubject, Observer, other observers unchanged
- Open-Closed Principle

**Model answer:** **Add:** one new ConcreteObserver class that implements `Observer` and its `Update()`. **Modify:** only the application class, to create the new observer and attach it to the subject. The Subject, ConcreteSubject and existing observers don't change, which is the open-closed payoff of Observer.

**Explanation:** Slide 12: AlertView is a new class; the client gets one new line.

*Source: Old exam (in the past exam bank), question O2 (c)*

##### SW13-N3

*written · Code completion: Subject*

**Question:** ```
public abstract class Subject {
    ____                                   // (a) the list
    public void attach(Observer o) { observers.add(o); }
    public void detach(Observer o) { observers.remove(o); }
    protected void notifyObservers() {
        ____                               // (b)
    }
}
```

Fill in (a) and (b).

**Model answer points:**
- List typed by the Observer interface
- Loop over every attached observer
- Call update() on each

**Model answer:** (a) `private final List<Observer> observers = new ArrayList<>();` (b) `for (Observer o : observers) { o.update(); }`

**Explanation:** Slide 9, lines 6 and 16-20.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 9*

##### SW13-N4

*written · Code writing: a new observer*

**Question:** In the poll app, PollData is a Subject that holds the vote counts a, b, c (getA(), getB(), getC()); BarChartView and TableView are observers with update(); a PollDemo client wires them.

Write a class `TableView` that observes `PollData` (pull model) and prints `Table: a=50 b=30 c=20`. Then write the client line that subscribes it to `poll`.

**Model answer points:**
- implements Observer
- keeps a PollData reference (to pull)
- update() reads getA(), getB(), getC()
- the client calls attach

**Model answer:** ```
public class TableView implements Observer {
    private final PollData poll;
    public TableView(PollData poll) { this.poll = poll; }
    @Override
    public void update() {
        System.out.println("Table: a=" + poll.getA() + " b=" + poll.getB()
                + " c=" + poll.getC());
    }
} poll.attach(new TableView(poll));   // in the client
```

**Explanation:** Slide 11: TableView is written like BarChartView.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slides 10 and 12*

##### SW13-N5

*fixit · Code repair: find two mistakes*

**Question:** ```
/* 01 */ public class PollData extends Subject {
/* 02 */     private int a, b, c;
/* 03 */     private BarChartView bars;
/* 04 */     public void setVotes(int a, int b, int c) {
/* 05 */         notifyObservers();
/* 06 */         this.a = a; this.b = b; this.c = c;
/* 07 */         bars.update();
/* 08 */     }
/* 09 */ }
```

This "Observer" subject has two mistakes. Find and fix them. (a) First mistake. (b) Second mistake.

**Explanation:** State must be consistent before notifying, and the subject knows only the Observer interface.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slides 9 and 10*

##### SW13-PQ1ab

*tf · Practice exam: true or false*

**Question:** Classify the following statements as True or False.

**True or false:**
1. [Observer Pattern] The subject must know the concrete class of each observer in order to notify it. **False.** The subject only knows the Observer interface, which keeps them loosely coupled.
2. [Observer Pattern] Observers can be added or removed at runtime without changing the subject's code. **True.** They register and unregister through the subject's register and remove methods while the program runs.

**Explanation:** Practice quiz, Q1.

*Source: Practice quiz (Term 251), question 1 (a) and (b)*

##### SW13-PQ2a

*mcq · Practice exam: multiple choice*

**Question:** In the Observer pattern, the subject informs each observer by calling its:

- **A.** notify()
- **B.** update()  (correct)
- **C.** register()
- **D.** execute()

**Answer:** B. update()

**Explanation:** The subject calls update() on each observer. notify belongs to the subject, register is how observers sign up, execute is Command.

**Why not the others:**
- A: Not the best answer: the correct one is "update()".
- C: Not the best answer: the correct one is "update()".
- D: Not the best answer: the correct one is "update()".

*Source: Practice quiz (Term 251), question 2 (a)*

##### SW13-PF1g

*tf · Practice exam: true or false*

**Question:** Classify the following statement as True or False.

**True or false:**
1. [Observer Pattern] In the push model, the subject sends the changed data to the observers as arguments of the update method. **True.** Yes: update(price) carries the data. In pull, update receives the subject and the observer asks for what it needs.

**Explanation:** Practice final, Q1 (g).

*Source: Practice final exam (Term 251), question 1 (g)*

##### SW13-PF2f

*mcq · Practice exam: multiple choice*

**Question:** In the Observer pattern, the relationship between the subject and its observers is:

- **A.** one-to-one
- **B.** one-to-many  (correct)
- **C.** many-to-one
- **D.** many-to-many

**Answer:** B. one-to-many

**Explanation:** One subject, many observers.

**Why not the others:**
- A: Not the best answer: the correct one is "one-to-many".
- C: Not the best answer: the correct one is "one-to-many".
- D: Not the best answer: the correct one is "one-to-many".

*Source: Practice final exam (Term 251), question 2 (f)*

#### 13.3 The pattern (book questions)

##### SW13-O1b

*tf · Original: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. [Observer] One advantage of the Observer pattern is that observers can be added or removed at runtime. **True.** Observers register and unregister through Attach() and Detach() while the program runs, and the subject never needs to change.

**Explanation:** Slide 18: change at run time.

*Source: Old exam (in the past exam bank), question O1 (b)*

##### SW13-O1d

*mcq · Original: multiple choice*

**Question:** When should the Notify() method be invoked?

- **A.** After the observer calls Update()
- **B.** Whenever the Subject's state changes  (correct)
- **C.** Only when a new observer is attached
- **D.** Only when the program starts

**Answer:** B. Whenever the Subject's state changes

**Explanation:** Notify runs right after the state changes, typically at the end of setState(). It loops through the attached observers and calls Update() on each.

**Why not the others:**
- A: Backwards: Notify calls Update.
- C: Attaching does not change the state.
- D: It runs on every state change.

*Source: Old exam (in the past exam bank), question O1 (d)*

##### SW13-N1

*fill · Match the roles*

**Question:** In the poll app, PollData is a Subject that holds the vote counts a, b, c (getA(), getB(), getC()); BarChartView and TableView are observers with update(); a PollDemo client wires them.

Map the poll classes onto the Observer roles.

**Parts and answers:**
- PollData: **ConcreteSubject  (choices: Subject, Observer, ConcreteSubject, ConcreteObserver, Client)**
- BarChartView: **ConcreteObserver  (choices: Subject, Observer, ConcreteSubject, ConcreteObserver, Client)**
- The interface with update(): **Observer  (choices: Subject, Observer, ConcreteSubject, ConcreteObserver, Client)**
- The abstract class with attach, detach, notifyObservers: **Subject  (choices: Subject, Observer, ConcreteSubject, ConcreteObserver, Client)**
- PollDemo (calls poll.attach(bars)): **Client  (choices: Subject, Observer, ConcreteSubject, ConcreteObserver, Client)**

**Explanation:** Slides 15 and 16: Subject stays Subject, ConcreteSubject = PollData, ConcreteObserver = the views.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 16*

##### SW13-N2

*tf · True or false: one swapped word*

**Question:** Mark each statement as true or false.

**True or false:**
1. A subject must know the concrete class of each of its observers. **False.** Self-check 1: it knows only the Observer interface.
2. Observer is also known as Publish-Subscribe. **True.** Slide 13: also known as Dependents, Publish-Subscribe.
3. The ConcreteSubject keeps a reference to each ConcreteObserver's state. **False.** Swapped: the ConcreteObserver keeps a reference to the ConcreteSubject (slide 16).
4. Observers should never depend on the order in which they are notified. **True.** Slide 21: notification order isn't part of the pattern.
5. The poll example uses the push model. **False.** Self-check 2: pull. update() carries no data, and each view reads it from PollData.

**Explanation:** Watch for swapped roles and over-general words.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slides 13, 16, 18 and 23*

##### SW13-N6

*fill · Match: benefit or liability*

**Question:** Is each item a benefit or a liability of Observer?

**Parts and answers:**
- Abstract coupling: **Benefit  (choices: Benefit, Liability)**
- Unexpected updates: **Liability  (choices: Benefit, Liability)**
- Broadcast communication: **Benefit  (choices: Benefit, Liability)**
- Observers that are never detached stay in memory: **Liability  (choices: Benefit, Liability)**
- Control flow is not visible in the code: **Liability  (choices: Benefit, Liability)**
- Attach and detach at any time: **Benefit  (choices: Benefit, Liability)**

**Explanation:** Slide 18 lists both columns.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 18*

##### SW13-N7

*order · Put in order: one notification*

**Question:** In the poll app (PollData is the subject; TableView and BarChartView are pull-model observers), a client calls `poll.setVotes(50, 30, 20)`. Put the calls that follow in order.

**Correct order:**
1. client: poll.setVotes(50, 30, 20)
2. poll: notifyObservers()
3. poll: table.update()
4. table: poll.getA(), getB(), ...
5. poll: bars.update()
6. bars: poll.getA(), getB(), ...

**Explanation:** Change state, notify, then each observer is told and pulls.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 17*

##### SW13-N8

*mcq · Multiple choice: intent*

**Question:** Which is the intent of the Observer pattern?

- **A.** Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.  (correct)
- **B.** Define a family of algorithms, encapsulate each one, and make them interchangeable.
- **C.** Allow an object to alter its behavior when its internal state changes.
- **D.** Ensure a class has only one instance, and provide a global point of access to it.

**Answer:** A. Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.

**Explanation:** Slide 13, word for word.

**Why not the others:**
- B: That is Strategy.
- C: That is State.
- D: That is Singleton.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 13*

##### SW13-PQ3a

*fixit · key question (Core point: spot mistakes in Subject code (attach/detach/notify)) · Practice exam: written answer*

**Question:** Consider the following code:

```
1 public class NewsAgency implements Subject {
2     private List<Observer> channels = new ArrayList<>();
3     private String news;
4     public void registerObserver(Observer o) {
5         channels.add(o);
6     }
7     public void removeObserver(Observer o) {
8         channels.add(o);
9     }
10     public void notifyObservers() {
11         for (Observer o : channels) {
12             o.update(news);
13         }
14     }
15     public void setNews(String news) {
16         this.news = news;
17     }
18 }
19 // =================================================================
20 class SmsChannel implements Observer {
21     public void update(String news) {
22         System.out.println("SMS: " + news);
23     }
24 }
```

(a) Identify two mistakes in the above code. Specify the line number, issue, and fix the code. [2 marks]

**Explanation:** Practice quiz, Q3 (a). Removing must remove, and every state change must end with a notification.

*Source: Practice quiz (Term 251), question 3 (a)*

##### SW13-PQ3b

*written · key question (Asked on 3 papers: Quiz O1, Final 241, Practice quiz (rewrite as pull)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 public class NewsAgency implements Subject {
2     private List<Observer> channels = new ArrayList<>();
3     private String news;
4     public void registerObserver(Observer o) {
5         channels.add(o);
6     }
7     public void removeObserver(Observer o) {
8         channels.add(o);
9     }
10     public void notifyObservers() {
11         for (Observer o : channels) {
12             o.update(news);
13         }
14     }
15     public void setNews(String news) {
16         this.news = news;
17     }
18 }
19 // =================================================================
20 class SmsChannel implements Observer {
21     public void update(String news) {
22         System.out.println("SMS: " + news);
23     }
24 }
```

(b) The code uses the push model. Rewrite the Observer interface and the SmsChannel class so that they use the pull model. Assume NewsAgency has a getNews() method. [2 marks]

**Model answer points:**
- update takes the Subject
- SmsChannel calls getNews() on it
- notifyObservers calls o.update(this)

**Model answer:** In the pull model the subject sends itself; each observer then asks for the data it needs (and notifyObservers() now calls o.update(this)): ```
interface Observer {
    void update(Subject s);
}
class SmsChannel implements Observer {
    public void update(Subject s) {
        String news = ((NewsAgency) s).getNews();
        System.out.println("SMS: " + news);
    }
}
```

**Explanation:** Practice quiz, Q3 (b).

*Source: Practice quiz (Term 251), question 3 (b)*

##### SW13-PQ3c

*written · Practice exam: written answer*

**Question:** Mention one situation where using the Observer pattern can be a disadvantage. [1 mark]

**Model answer points:**
- Notifying everyone when few need it wastes time
- Order of notification is not guaranteed
- Frequent changes flood observers

**Model answer:** When only a few of the observers actually need to react to a change, notifying all of them on every update wastes resources (time and processing). Other accepted answers: notification order is not guaranteed; frequent changes can flood the observers with updates.

**Explanation:** Practice quiz, Q3 (c).

*Source: Practice quiz (Term 251), question 3 (c)*

##### SW13-PF9a

*written · key question (Asked on 3 papers: Quiz O1, Practice final, Practice quiz (notify after state change)) · Practice exam: written answer*

**Question:** A stock notifies all registered investors whenever its price changes. The interfaces are:

```
1 interface Subject {
2     void registerObserver(Observer o);
3     void removeObserver(Observer o);
4     void notifyObservers();
5 }
6 interface Observer {
7     void update(double price);
8 }
```

```
1 public class Stock implements Subject {
2     private List<Observer> investors = new ArrayList<>();
3     private double price;
4
5     public void registerObserver(Observer o) {
6         ____
7     }
8     public void removeObserver(Observer o) {
9         ____
10     }
11     public void notifyObservers() {
12         ____
13         ____
14     }
15     public void setPrice(double price) {
16         this.price = price;
17         ____
18     }
19 }
```

(a) Complete the missing parts. [4 marks]

**Model answer points:**
- add to the list
- remove from the list
- loop calling o.update(price)
- setPrice calls notifyObservers()

**Model answer:** ```
investors.add(o);                    // registerObserver
investors.remove(o);                 // removeObserver
for (Observer o : investors)         // notifyObservers
    o.update(price);
notifyObservers();                   // setPrice
```

**Explanation:** Practice final, Q9 (a).

*Source: Practice final exam (Term 251), question 9 (a)*

##### SW13-PF9b

*written · key question (Asked on 4 papers: Quiz O1, Final 241, Practice final, Practice quiz (push vs pull)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 interface Subject {
2     void registerObserver(Observer o);
3     void removeObserver(Observer o);
4     void notifyObservers();
5 }
6 interface Observer {
7     void update(double price);
8 }
```

```
1 public class Stock implements Subject {
2     private List<Observer> investors = new ArrayList<>();
3     private double price;
4
5     public void registerObserver(Observer o) {
6         ____
7     }
8     public void removeObserver(Observer o) {
9         ____
10     }
11     public void notifyObservers() {
12         ____
13         ____
14     }
15     public void setPrice(double price) {
16         this.price = price;
17         ____
18     }
19 }
```

(b) This implementation uses the push model or the pull model? Justify your answer, and state what would change to use the other model. [2 marks]

**Model answer points:**
- Push: update(price) carries the data
- Pull: update(this), observer calls getPrice()

**Model answer:** **Push model.** The subject sends the data itself (update(price)) to every observer. For the pull model, update would receive the subject (update(Subject s) or update(this)) and each observer would call getPrice() to fetch only what it needs.

**Explanation:** Practice final, Q9 (b).

*Source: Practice final exam (Term 251), question 9 (b)*

#### 13.4 Design choices (book questions)

##### SW13-O1a

*tf · Original: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. [Observer Pattern] The push model is more efficient when the Subject has a large amount of data. **False.** Push sends the data to every observer with each update. With a large amount of data that's wasteful, since most observers need only part of it. Pull is better there: the subject just says "I changed" and each observer calls GetState() for what it needs.

**Explanation:** Slide 19: push is costly if the data is large and unused.

*Source: Old exam (in the past exam bank), question O1 (a)*

##### SW13-O4a

*mcq · Original: multiple choice on a sequence diagram*

**Question:** You have implemented the observer design pattern as shown in the diagram. Which type of notification method have you used?

```
aConcreteObserver -> aConcreteSubject : SetState()
aConcreteSubject  -> aConcreteSubject : Notify()
aConcreteSubject  -> aConcreteObserver : Update()
aConcreteObserver -> aConcreteSubject : GetState()
aConcreteSubject  -> anotherConcreteObserver : Update()
anotherConcreteObserver -> aConcreteSubject : GetState()
```

- **A.** Push
- **B.** Pull  (correct)
- **C.** Both of them
- **D.** None of them

**Answer:** B. Pull

**Explanation:** Pull. Update() carries no data; after each Update(), the observer calls GetState() to fetch what it needs.

**Why not the others:**
- A: In push, the data would travel inside the Update(...) call and there would be no GetState() calls back.
- C: Nothing is pushed.
- D: It is pull.

*Source: Old exam (in the past exam bank), question O4 (a)*

##### SW13-N9

*mcq · Multiple choice: pitfalls*

**Question:** With two attached observers, the first one calls `poll.detach(this)` inside its `update()`. What happens, and what is the fix?

- **A.** The second observer is skipped; loop over a copy of the list  (correct)
- **B.** Both observers are updated twice; use a Set
- **C.** Nothing; detach waits until the loop ends
- **D.** The subject throws NullPointerException; check for null

**Answer:** A. The second observer is skipped; loop over a copy of the list

**Explanation:** Slide 21: tested on the slides; iterate over new ArrayList<>(observers).

**Why not the others:**
- B: The list shrinks mid-loop, it does not repeat.
- C: ArrayList changes immediately.
- D: With three observers it is ConcurrentModificationException, not NPE.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 21*

##### SW13-N10

*fill · Match: push or pull*

**Question:** Push or pull?

**Parts and answers:**
- Observer needs no reference to the subject: **Push  (choices: Push, Pull)**
- A second call for each observer: **Pull  (choices: Push, Pull)**
- Costly if the data is large and unused: **Push  (choices: Push, Pull)**
- Each observer takes only what it needs: **Pull  (choices: Push, Pull)**
- Interface is shaped by what observers need: **Push  (choices: Push, Pull)**

**Explanation:** Slide 19 lists the pros and cons of each.

*Source: Written for this deck from Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 19*

#### 13.5 Wrap-up (book questions)

##### SW13-O3a

*mcq · Original: multiple choice on code*

**Question:** According to the observer design pattern, the subject can be implemented as shown in the code below. Although this implementation has many advantages, it contradicts one principle.

```
/* 01 */ class SubjectImpl implements Subject {
/* 02 */     private List observers = new ArrayList();
/* 03 */     private String state = "";
/* 04 */
/* 05 */     public String getState() { return state; }
/* 06 */     public void setState(String state) {
/* 07 */         this.state = state;
/* 08 */         notifyObservers();
/* 09 */     }
/* 10 */     public void addObserver(Observer o) { observers.add(o); }
/* 11 */     public void removeObserver(Observer o) { observers.remove(o); }
/* 12 */
/* 13 */     public void notifyObservers() {
/* 14 */         Iterator i = observers.iterator();
/* 15 */         while (i.hasNext()) {
/* 16 */             Observer o = (Observer) i.next();
/* 17 */             o.update(this);
/* 18 */         }
/* 19 */     }
/* 20 */ }
```

This principle is:

- **A.** Single responsibility  (correct)
- **B.** Least Knowledge
- **C.** Hollywood Principle

**Answer:** A. Single responsibility

**Explanation:** Single responsibility. (My reading; no marking was visible on this paper.)

**Why not the others:**
- B: Least Knowledge isn't broken: update(this) only talks to an object passed in, which the principle allows.
- C: Hollywood is what Observer follows ("don't call us, we'll call you": the subject calls the observers).

*Source: Old exam (in the past exam bank), question O3 (a)*

##### SW13-O3b

*written · key question (Asked on 2 papers: Final 232, Practice quiz (Observer disadvantage, SRP of subject)) · Original: explanation*

**Question:** ```
/* 01 */ class SubjectImpl implements Subject {
/* 02 */     private List observers = new ArrayList();
/* 03 */     private String state = "";
/* 04 */
/* 05 */     public String getState() { return state; }
/* 06 */     public void setState(String state) {
/* 07 */         this.state = state;
/* 08 */         notifyObservers();
/* 09 */     }
/* 10 */     public void addObserver(Observer o) { observers.add(o); }
/* 11 */     public void removeObserver(Observer o) { observers.remove(o); }
/* 12 */
/* 13 */     public void notifyObservers() {
/* 14 */         Iterator i = observers.iterator();
/* 15 */         while (i.hasNext()) {
/* 16 */             Observer o = (Observer) i.next();
/* 17 */             o.update(this);
/* 18 */         }
/* 19 */     }
/* 20 */ }
```

Explain how it is violating the principle you selected. Mentioning the principle without explanation earns zero.

**Model answer points:**
- Name SRP: two reasons to change
- Job 1: the state (lines 3, 5-7)
- Job 2: observer list + notify loop (lines 2, 10-19)
- Fix: move registration and notification to a separate class

**Model answer:** `SubjectImpl` has two reasons to change. Lines 3 and 5-7 hold and manage its own state (its real job). Lines 2 and 10-19 manage the observer list and the notification loop, a second job about who to tell and how. A change to how notification works (ordering, filtering, async delivery) means editing the same class that holds the business state. The usual fix is to move registration and notification into a separate class the subject uses.

**Explanation:** Answer by our reading of the paper.

*Source: Old exam (in the past exam bank), question O3 (b)*

##### CA13-ACT1

*written · Class activity: discussion*

**Question:** (1) Identify the main features of the Observer pattern. What makes it work? (2) Identify a problem or disadvantage. Are we violating any design principle? (3) Identify other patterns used in, or related to, the Observer pattern.

**Model answer points:**
- Interface-typed list + one notify loop
- Concrete PollData reference: DIP issue
- Data-less update(); single inheritance used up
- Iterator; Mediator/Singleton; contrast with Strategy

**Model answer:** (1) One-to-many; the subject holds a list of objects behind an interface; attach/detach at run time; the subject doesn't know concrete observers; one notify loop. (2) Strength: OCP on the subject side and loose coupling. Issues: BarChartView holds a concrete PollData reference (DIP on the observer side); update() with no parameters tells nothing about what changed; PollData extends Subject uses up Java's single inheritance (prefer an interface plus composition). (3) Iterator (the for-each over the observers); Mediator (ChangeManager) and Singleton (one ChangeManager); compare Strategy: one chosen behaviour vs broadcast to many.

**Explanation:** Slide 22 notes.

*Source: Ch13 slides (Lecture-13 - Observer Design Pattern.pptx), slide 22*

### Chapter 14: Facade Pattern, book questions

#### 14.2 The redesign (book questions)

##### SW14-FC1a

*tf · Original: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. [Facade] The client becomes more dependent on subsystem classes. **False.** The opposite: the client talks to one facade instead of many subsystem classes, so it depends on fewer classes. That is the point of the pattern.

**Explanation:** Old quiz, FC1 (a).

*Source: Old exam or quiz (in swe316-past-questions.md), question FC1 (a)*

##### SW14-PF10a

*written · key question (Asked on 2 papers: Practice final, Practice quiz (write a facade method)) · Practice exam: written answer*

**Question:** To watch a movie, a client currently has to call many classes of a home theater subsystem in the right order. The subsystem classes are:

```
1 class Amplifier       { void on();  void setVolume(int level);  void off(); }
2 class Projector       { void on();  void wideScreenMode();      void off(); }
3 class Lights          { void dim(int percent);  void on(); }
4 class StreamingPlayer { void on();  void play(String movie);    void off(); }
```

(a) Write a HomeTheaterFacade class with a constructor and a watchMovie(String movie) method that dims the lights to 10%, turns on the projector in wide-screen mode, turns on the amplifier at volume 5, and plays the movie. [3 marks]

**Model answer points:**
- Fields for the four subsystem objects and a constructor
- watchMovie calls them in order: lights, projector, amplifier, player

**Model answer:** ```
class HomeTheaterFacade {
    private Amplifier amp;
    private Projector projector;
    private Lights lights;
    private StreamingPlayer player;
    public HomeTheaterFacade(Amplifier amp, Projector projector,
                             Lights lights, StreamingPlayer player) {
        this.amp = amp;  this.projector = projector;
        this.lights = lights;  this.player = player;
    }
    public void watchMovie(String movie) {
        lights.dim(10);
        projector.on();
        projector.wideScreenMode();
        amp.on();
        amp.setVolume(5);
        player.on();
        player.play(movie);
    }
}
```

**Explanation:** Practice final, Q10 (a).

*Source: Practice final exam (Term 251), question 10 (a)*

##### SW14-N1

*tf · New: true or false*

**Question:** A home-theater facade has a watchMovie() method that drives subsystem classes such as Amplifier and Projector.

Classify each statement as True or False.

**True or false:**
1. [Facade] Subsystem classes keep a reference to the facade. **False.** Subsystem classes have no knowledge of the facade and keep no reference to it.
2. [Facade] A facade may do a little work of its own, such as choosing a default volume. **True.** watchMovie calls amp.setVolume(5): the client never asked for a volume.
3. [Facade] When the Amplifier is replaced by a SoundBar, every client of the facade must be edited. **False.** Only the facade (4 lines) and the new SoundBar class change.
4. [Facade] Because of the facade, the design is closed for modification when a subsystem class is replaced. **False.** The facade itself is edited, so it is not closed for modification; the change just stays in one class.

**Explanation:** Facade class, payoff and participants.

*Source: Written for this deck from the Ch14 slides (facade class, payoff, participants)*

#### 14.3 The pattern (book questions)

##### SW14-FC1d

*mcq · key question (Asked on 4 papers: Quiz FC1, Final 232, Final 241, Practice final (Facade purpose: simplify, reduce coupling)) · Original: multiple choice*

**Question:** What is the main purpose of the Facade pattern?

- **A.** To add new functionality to existing classes
- **B.** To simplify the interface to a complex system  (correct)
- **C.** To allow multiple inheritance
- **D.** To convert one interface to another

**Answer:** B. To simplify the interface to a complex system

**Explanation:** Simplify. A is Decorator, D is Adapter (convert one interface to another), C is not a pattern at all. Facade and Adapter are the usual confused pair: Adapter changes an interface to match what a client expects; Facade simplifies many interfaces into one.

**Why not the others:**
- A: Not the best answer: the correct one is "To simplify the interface to a complex system".
- C: Not the best answer: the correct one is "To simplify the interface to a complex system".
- D: Not the best answer: the correct one is "To simplify the interface to a complex system".

*Source: Old exam or quiz (in swe316-past-questions.md), question FC1 (d)*

##### SW14-FC4a

*tf · Original: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. The purpose of the facade pattern is to increase cohesion of a certain package or sub-system. **False.** False. Facade gives clients one simple interface to a subsystem; the lecture names weak coupling between clients and the subsystem as its headline benefit. The classes inside the subsystem do not change, so their cohesion does not change either.

*Source: Old exam or quiz (in swe316-past-questions.md), question FC4 (a)*

##### SW14-PF1h

*tf · Practice exam: true or false*

**Question:** Classify the following statement as True or False.

**True or false:**
1. [Facade Pattern] A facade prevents clients from accessing the subsystem classes directly, even when they need to. **False.** A facade simplifies access but does not hide the subsystem.

**Explanation:** Practice final, Q1 (h).

*Source: Practice final exam (Term 251), question 1 (h)*

##### SW14-N2

*fill · New: complete the intent*

**Question:** Complete the intent of the Facade pattern: Provide a (1) interface to a set of interfaces in a subsystem. Facade defines a (2) interface that makes the subsystem (3).

**Parts and answers:**
- (1): **unified or a unified or unified interface**
- (2): **higher-level or higher level or high-level or high level or higher-level interface**
- (3): **easier to use or easy to use or easier-to-use or simpler to use**

**Explanation:** Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.

*Source: Written for this deck from the Ch14 slides (intent)*

##### SW14-N3

*mcq · New: multiple choice*

**Question:** Which of the following is NOT a liability of the Facade pattern?

- **A.** It can become a god class
- **B.** Less control through the facade
- **C.** It hides the subsystem from every client  (correct)
- **D.** One more class to write

**Answer:** C. It hides the subsystem from every client

**Explanation:** A facade does not hide the subsystem: clients that need more can still use its classes. That is listed as a benefit.

**Why not the others:**
- A: This is a liability: a facade that does everything is hard to change.
- B: This is a liability: watchMovie always picks the same volume.
- D: This is a liability for a small, simple subsystem.

*Source: Written for this deck from the Ch14 slides (consequences)*

#### 14.4 Design choices (book questions)

##### SW14-FC5a

*mcq · key question (Asked on 2 papers: Final 241, Final 232 (facade for reuse of multi-class parts)) · Original: multiple choice*

**Question:** Assume you have implemented a new system using pipe and filter architecture, where each filter is comprised of multiple classes. You realize that you might be needing some of the filters in a different system. Which design pattern would you use to help you reuse it?

- **A.** Decorator
- **B.** Factory method
- **C.** Facade  (correct)
- **D.** Observer

**Answer:** C. Facade

**Explanation:** Facade. Each filter is several classes; put a facade in front of each so the other system uses one simple class per filter instead of reaching into all of them. The lecture's applicability list covers this: a simple interface to a complex subsystem, and one entry point per layer.

**Why not the others:**
- A: Not the best answer: the correct one is "Facade".
- B: Not the best answer: the correct one is "Facade".
- D: Not the best answer: the correct one is "Facade".

*Source: Old exam or quiz (in swe316-past-questions.md), question FC5 (a)*

#### 14.5 Related patterns (book questions)

##### SW14-PQ1ef

*tf · key question (Asked on 2 papers: Practice quiz, Practice final (facade does not hide subsystem; Facade vs Adapter)) · Practice exam: true or false*

**Question:** Classify the following statements as True or False.

**True or false:**
1. [Facade Pattern] Once a facade is added, clients can no longer call the subsystem classes directly. **False.** A facade simplifies access but does not hide the subsystem.
2. [Facade Pattern] The Facade pattern converts the interface of one class into another interface that the client expects. **False.** Converting one interface into another is the Adapter pattern; a facade simplifies a set of interfaces.

**Explanation:** Practice quiz, Q1.

*Source: Practice quiz (Term 251), question 1 (e) and (f)*

##### SW14-N4

*mcq · New: multiple choice*

**Question:** A class wraps one Player object, keeps the Player interface, and prints subtitles after play(). Which pattern is it?

- **A.** Facade
- **B.** Adapter
- **C.** Decorator  (correct)
- **D.** Command

**Answer:** C. Decorator

**Explanation:** One object, same interface, an added responsibility: Decorator.

**Why not the others:**
- A: Facade wraps many objects and offers a new, simpler interface.
- B: Adapter converts an interface; here the interface stays the same.
- D: Command turns a request into an object.

*Source: Written for this deck from the Ch14 slides (related patterns)*

#### 14.6 Least Knowledge (book questions)

##### SW14-FC4b

*mcq · Original: multiple choice*

**Question:** If A and B are two classes, the Law of Demeter states that A can invoke methods of B if:

- **A.** A extends B  (correct)
- **B.** A is part of B
- **C.** A is passed as a parameter to a method in B
- **D.** None of the above

**Answer:** A. A extends B

**Explanation:** Best fit: A extends B, because then B's methods are A's own ("the object itself" is one of the allowed friends). The allowed list from A's method: the object itself, objects passed in as parameters, objects it creates, and its own components. Options B and C are those rules reversed, which is the trap. My reading of an unmarked, blurry photo; the options may be worded slightly differently on the paper.

**Why not the others:**
- B: Not the best answer: the correct one is "A extends B".
- C: Not the best answer: the correct one is "A extends B".
- D: Not the best answer: the correct one is "A extends B".

*Source: Old exam or quiz (in swe316-past-questions.md), question FC4 (b)*

##### SW14-FC5b

*mcq · Original: multiple choice*

**Question:** What is a key benefit of adhering to the Principle of Least Knowledge in software design?

- **A.** Improves runtime performance by minimizing method calls
- **B.** Reduces coupling between classes  (correct)
- **C.** Promotes the Single Responsibility Principle
- **D.** Reduces the lines of code in a class, making it more cohesive

**Answer:** B. Reduces coupling between classes

**Explanation:** Reduces coupling: a class talks only to its immediate friends, so a change deep inside another class's structure does not ripple to it. A is wrong; the law usually adds small wrapper methods, so it can mean more calls, not fewer.

**Why not the others:**
- A: Not the best answer: the correct one is "Reduces coupling between classes".
- C: Not the best answer: the correct one is "Reduces coupling between classes".
- D: Not the best answer: the correct one is "Reduces coupling between classes".

*Source: Old exam or quiz (in swe316-past-questions.md), question FC5 (b)*

##### SW14-FC2

*fixit · key question (Asked on 3 papers: Quiz FC2, Final 232, Final 241 (Least Knowledge chain fix)) · Original: diagram and code fix*

**Question:** Consider the following code:

```
/* 01 */ public class CarApp {
/* 02 */     private Car car;
/* 03 */     public float getFuelLevel() {
/* 04 */         return car.getEngine().getFuelInjector().readFuelLevel();
/* 05 */     }
/* 06 */ }
```

(a) By drawing a **detailed** class diagram (showing methods), show how this code is violating the Principle of Least Knowledge.

(b) Fix the getFuelLevel method so that it applies the Principle of Least Knowledge.

For (a), give the line and say in words what your diagram shows: the classes in the chain and the extra dependencies. For (b), write the fixed line.

**Explanation:** Old quiz, FC2. Same idea on the final: only talk to your immediate friends.

*Source: Old exam or quiz (in swe316-past-questions.md), question FC2*

##### SW14-FC6

*written · Original: diagram*

**Question:** One developer wrote this getTemp function in the application class:

```
public float getTemp() {
    return station.getThermometer().getTemperature();
}
```

(a) This code clearly violates the "Principle of Least Knowledge". Explain how by drawing its class diagram (showing ALL attributes, methods, and links).

**Model answer points:**
- Chain Application, WeatherStation, Thermometer with attributes and methods
- Extra link Application to Thermometer is the violation
- Fix: station.getTemperature()

**Model answer:** Same shape as the CarApp question. Application (attribute `station : WeatherStation`, `getTemp(): float`) links to WeatherStation (`getThermometer(): Thermometer`), which links to Thermometer (`getTemperature(): float`). The violation is the extra link from **Application** to **Thermometer**: Application only owns a station but now depends on a Thermometer it got back from a call. Fix: give WeatherStation a getTemperature() and call `station.getTemperature()`.

*Source: Old exam or quiz (in swe316-past-questions.md), question FC6*

##### SW14-PF10b

*written · Practice exam: written answer*

**Question:** Which design principle does the Facade pattern help us follow? Explain in one sentence. [1 mark]

**Model answer points:**
- Least Knowledge
- Client depends on one facade, less coupling

**Model answer:** The **Principle of Least Knowledge** (talk only to your immediate friends): the client depends on one facade instead of four subsystem classes, which reduces coupling.

**Explanation:** Practice final, Q10 (b).

*Source: Practice final exam (Term 251), question 10 (b)*

##### SW14-PQ5a

*mcq · Practice exam: multiple choice*

**Question:** Consider the following client code:

```
1 public class ShopApp {
2     public static void main(String[] args) {
3         Inventory inventory = new Inventory();
4         Payment payment = new Payment();
5         Shipping shipping = new Shipping();
6         inventory.reserve("Laptop");
7         payment.charge("4111-1111", 3500);
8         shipping.schedule("Laptop", "Dhahran");
9     }
10 }
```

This client violates the following principle:

- **A.** Single Responsibility
- **B.** Least Knowledge  (correct)
- **C.** Hollywood Principle

**Answer:** B. Least Knowledge

**Explanation:** Least Knowledge. The client talks to three subsystem classes and has to know their methods and the order to call them, so it is tightly coupled to the subsystem.

**Why not the others:**
- A: Not the best answer: the correct one is "Least Knowledge".
- C: Not the best answer: the correct one is "Least Knowledge".

*Source: Practice quiz (Term 251), question 5 (a)*

##### SW14-PQ5b

*written · Practice exam: written answer*

**Question:** Consider this code:

```
1 public class ShopApp {
2     public static void main(String[] args) {
3         Inventory inventory = new Inventory();
4         Payment payment = new Payment();
5         Shipping shipping = new Shipping();
6         inventory.reserve("Laptop");
7         payment.charge("4111-1111", 3500);
8         shipping.schedule("Laptop", "Dhahran");
9     }
10 }
```

(b) Justify your choice, then show how a facade fixes it: write the facade method and the new client call (a selection without justification gains zero grade).

**Model answer points:**
- Justify: three subsystem classes and their order known by the client
- OrderFacade.placeOrder does the three steps
- Client makes one call

**Model answer:** Put the steps in one facade method; the client talks only to the facade: ```
class OrderFacade {
    private Inventory inventory = new Inventory();
    private Payment payment = new Payment();
    private Shipping shipping = new Shipping();
    public void placeOrder(String item, String card, double amount, String city) {
        inventory.reserve(item);
        payment.charge(card, amount);
        shipping.schedule(item, city);
    }
}
// new client call
new OrderFacade().placeOrder("Laptop", "4111-1111", 3500, "Dhahran");
```

**Explanation:** Practice quiz, Q5 (b).

*Source: Practice quiz (Term 251), question 5 (b)*

##### SW14-N5

*written · New: code writing*

**Question:** Fix this method so it follows the Principle of Least Knowledge. Write the new getTemp() and every new method you need in Station and Thermometer.

```
public float getTemp() {
    return station.getThermometer()
                  .getTemperature()
                  .getCelsius();
}
```

**Model answer points:**
- getTemp() calls only station.getTemperature()
- Station.getTemperature() calls only its component thermometer
- Thermometer.getCelsius() calls only its component temperature
- Station must not chain thermometer.getTemperature().getCelsius()

**Model answer:** ```
// WeatherApp
public float getTemp() {
    return station.getTemperature();
}
// Station: a new method
public float getTemperature() {
    return thermometer.getCelsius();
}
// Thermometer: a new method
public float getCelsius() {
    return temperature.getCelsius();
}
```

**Explanation:** Each class talks only to its immediate friend; the cost is two wrapper methods.

*Source: Written for this deck from the Ch14 slides (WeatherApp, slides 23 and 24)*

#### 14.7 Review (book questions)

##### SW14-PF2c

*mcq · Practice exam: multiple choice*

**Question:** Which pattern best supports the Principle of Least Knowledge by giving clients one simplified interface to a subsystem?

- **A.** Facade  (correct)
- **B.** Composite
- **C.** State
- **D.** Command

**Answer:** A. Facade

**Explanation:** Facade: the client talks to one class instead of many.

**Why not the others:**
- B: Not the best answer: the correct one is "Facade".
- C: Not the best answer: the correct one is "Facade".
- D: Not the best answer: the correct one is "Facade".

*Source: Practice final exam (Term 251), question 2 (c)*

### Chapter 15: Command Pattern, book questions

#### 15.2 The redesign (book questions)

##### SW15-N1

*mcq · New: multiple choice*

**Question:** A Switch invokes Command objects (such as LightOnCommand and FanHighCommand) that call devices like Light and Fan. We add a TV with `on()` and `off()`. Which existing classes must be edited?

- **A.** None of Switch, the devices or the old commands; we add TvOnCommand and TvOffCommand and wire them in main  (correct)
- **B.** Switch
- **C.** The Command interface
- **D.** Light and Fan

**Answer:** A. None of Switch, the devices or the old commands; we add TvOnCommand and TvOffCommand and wire them in main

**Explanation:** Open for extension, closed for modification: new commands are new classes.

**Why not the others:**
- B: Switch knows only Command and calls execute(); it never names a device.
- C: Command already has the one method every command needs.
- D: Devices are independent receivers; a new device does not touch them.

*Source: Generated: written for this deck from Lecture 15, slides 11 and 26*

#### 15.3 The pattern (book questions)

##### SW15-FC1bc

*tf · key question (Asked on 4 papers: Quiz FC1, Final 232, Practice quiz, Practice final (client creates commands; decouple invoker from receiver)) · Original: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. [Command] The Invoker is responsible for creating Concrete Commands. **False.** The client (the app) creates the concrete command, tells it its receiver, and hands it to the invoker. The invoker only stores the command and calls execute().
2. [Command] The benefit of the Command pattern is to decouple invoker from receiver. **True.** The invoker (a button, a remote slot) only knows the Command interface. It never knows who actually does the work, so you can swap receivers without touching the invoker.

**Explanation:** Old quiz, FC1.

*Source: Old exam or quiz (in the past exam bank), question FC1 (b) and (c)*

##### SW15-FC4c

*mcq · Original: multiple choice*

**Question:** The purpose of the command pattern is to decouple:

- **A.** Invoker from App
- **B.** Receiver from Invoker  (correct)
- **C.** Concrete command from Invoker
- **D.** App from receiver

**Answer:** B. Receiver from Invoker

**Explanation:** Receiver from Invoker, which matches the graded quiz statement "decouple invoker from receiver" (True).

**Why not the others:**
- A: Not the best answer: the correct one is "Receiver from Invoker".
- C: Not the best answer: the correct one is "Receiver from Invoker".
- D: Not the best answer: the correct one is "Receiver from Invoker".

*Source: Old exam or quiz (in the past exam bank), question FC4 (c)*

##### SW15-PF1i

*tf · Practice exam: true or false*

**Question:** Classify the following statement as True or False.

**True or false:**
1. [Command Pattern] The invoker must know which receiver will carry out the request. **False.** The invoker only calls execute(); it does not know the receiver.

**Explanation:** Practice final, Q1 (i).

*Source: Practice final exam (Term 251), question 1 (i)*

##### SW15-PF2a

*mcq · key question (Core point: Command intent, request as an object) · Practice exam: multiple choice*

**Question:** Which pattern wraps a request in an object so it can be queued, logged, or undone?

- **A.** Strategy
- **B.** Command  (correct)
- **C.** Observer
- **D.** Facade

**Answer:** B. Command

**Explanation:** Command: the request becomes an object (with execute and undo).

**Why not the others:**
- A: Not the best answer: the correct one is "Command".
- C: Not the best answer: the correct one is "Command".
- D: Not the best answer: the correct one is "Command".

*Source: Practice final exam (Term 251), question 2 (a)*

##### SW15-PQ2b

*mcq · Practice exam: multiple choice*

**Question:** The Command pattern mainly decouples:

- **A.** the invoker from the receiver  (correct)
- **B.** the subject from its observers
- **C.** the client from a subsystem
- **D.** a subclass from its parent

**Answer:** A. the invoker from the receiver

**Explanation:** The invoker from the receiver. B is Observer, C is Facade.

**Why not the others:**
- B: Not the best answer: the correct one is "the invoker from the receiver".
- C: Not the best answer: the correct one is "the invoker from the receiver".
- D: Not the best answer: the correct one is "the invoker from the receiver".

*Source: Practice quiz (Term 251), question 2 (b)*

##### SW15-PQ4b

*mcq · Practice exam: multiple choice*

**Question:** In the TV design (TVOnCommand holds a TV and calls tv.on()), the TV class plays the role of the:

- **A.** Invoker
- **B.** Receiver  (correct)
- **C.** Client
- **D.** Command

**Answer:** B. Receiver

**Explanation:** Receiver. The TV does the real work when the command executes.

**Why not the others:**
- A: Not the best answer: the correct one is "Receiver".
- C: Not the best answer: the correct one is "Receiver".
- D: Not the best answer: the correct one is "Receiver".

*Source: Practice quiz (Term 251), question 4 (b)*

##### SW15-N4

*tf · New: true or false*

**Question:** Classify each statement as True or False.

**True or false:**
1. [Command] The client creates a ConcreteCommand and sets its receiver. **True.** That is the Client row of the participants: main does new LightOnCommand(lamp).
2. [Command] A receiver must implement the Command interface. **False.** Any class can be a receiver; Light implements nothing special. The concrete command implements Command.
3. [Command] Undo in a MacroCommand runs the commands in the same order as execute(). **False.** Undo runs them in reverse order, so the last thing done is undone first.
4. [Command] One liability of the Command pattern is a large number of small classes. **True.** One class per action per device: 10 devices with on and off is 20 classes.

**Explanation:** Roles, receivers, macro undo order and the main liability.

*Source: Generated: written for this deck from Lecture 15, slides 12, 17 and 19*

#### 15.4 Where you used it (book questions)

##### SW15-FC3a

*mcq · Original: multiple choice*

**Question:** Consider the following code:

```
/* 01 */ public class MyFrame extends Frame {
/* 02 */     TextField text = new TextField(20);
/* 03 */     Button b;
/* 04 */     public static void main(String[] args) {
/* 05 */         MyFrame myWindow = new MyFrame("My first window");
/* 06 */         myWindow.setSize(350, 100);
/* 07 */         myWindow.setVisible(true);
/* 08 */     }
/* 09 */     public MyFrame(String title) {
/* 10 */         super(title);
/* 11 */         b = new Button("Click me");
/* 12 */         add(b);
/* 13 */         add(text);
/* 14 */         b.addActionListener(new MyActionListener(text));
/* 15 */     }
/* 16 */ }
/* 17 */ class MyActionListener implements ActionListener {
/* 18 */     TextField t;
/* 19 */     public MyActionListener(TextField _t) {
/* 20 */         t = _t;
/* 21 */     }
/* 22 */     public void actionPerformed(ActionEvent e) {
/* 23 */         t.setText("Button Clicked");
/* 24 */     }
/* 25 */ }
```

Identify the **Invoker**.

- **A.** MyFrame
- **B.** Button  (correct)
- **C.** TextField
- **D.** MyActionListener
- **E.** ActionListener

**Answer:** B. Button

**Explanation:** Button. It holds the command (line 14) and triggers it when clicked, without knowing what it does.

**Why not the others:**
- A: Not the best answer: the correct one is "Button".
- C: Not the best answer: the correct one is "Button".
- D: Not the best answer: the correct one is "Button".
- E: Not the best answer: the correct one is "Button".

*Source: Old exam or quiz (in the past exam bank), question FC3 (a)*

##### SW15-FC3b

*mcq · Original: multiple choice*

**Question:** Consider this code:

```
/* 01 */ public class MyFrame extends Frame {
/* 02 */     TextField text = new TextField(20);
/* 03 */     Button b;
/* 04 */     public static void main(String[] args) {
/* 05 */         MyFrame myWindow = new MyFrame("My first window");
/* 06 */         myWindow.setSize(350, 100);
/* 07 */         myWindow.setVisible(true);
/* 08 */     }
/* 09 */     public MyFrame(String title) {
/* 10 */         super(title);
/* 11 */         b = new Button("Click me");
/* 12 */         add(b);
/* 13 */         add(text);
/* 14 */         b.addActionListener(new MyActionListener(text));
/* 15 */     }
/* 16 */ }
/* 17 */ class MyActionListener implements ActionListener {
/* 18 */     TextField t;
/* 19 */     public MyActionListener(TextField _t) {
/* 20 */         t = _t;
/* 21 */     }
/* 22 */     public void actionPerformed(ActionEvent e) {
/* 23 */         t.setText("Button Clicked");
/* 24 */     }
/* 25 */ }
```

Identify the **Receiver**.

- **A.** MyFrame
- **B.** Button
- **C.** TextField  (correct)
- **D.** MyActionListener
- **E.** ActionListener

**Answer:** C. TextField

**Explanation:** TextField. It does the actual work (setText, line 23).

**Why not the others:**
- A: Not the best answer: the correct one is "TextField".
- B: Not the best answer: the correct one is "TextField".
- D: Not the best answer: the correct one is "TextField".
- E: Not the best answer: the correct one is "TextField".

*Source: Old exam or quiz (in the past exam bank), question FC3 (b)*

##### SW15-FC3c

*mcq · Original: multiple choice*

**Question:** Consider this code:

```
/* 01 */ public class MyFrame extends Frame {
/* 02 */     TextField text = new TextField(20);
/* 03 */     Button b;
/* 04 */     public static void main(String[] args) {
/* 05 */         MyFrame myWindow = new MyFrame("My first window");
/* 06 */         myWindow.setSize(350, 100);
/* 07 */         myWindow.setVisible(true);
/* 08 */     }
/* 09 */     public MyFrame(String title) {
/* 10 */         super(title);
/* 11 */         b = new Button("Click me");
/* 12 */         add(b);
/* 13 */         add(text);
/* 14 */         b.addActionListener(new MyActionListener(text));
/* 15 */     }
/* 16 */ }
/* 17 */ class MyActionListener implements ActionListener {
/* 18 */     TextField t;
/* 19 */     public MyActionListener(TextField _t) {
/* 20 */         t = _t;
/* 21 */     }
/* 22 */     public void actionPerformed(ActionEvent e) {
/* 23 */         t.setText("Button Clicked");
/* 24 */     }
/* 25 */ }
```

Identify the **Concrete Command**.

- **A.** MyFrame
- **B.** Button
- **C.** TextField
- **D.** MyActionListener  (correct)
- **E.** ActionListener

**Answer:** D. MyActionListener

**Explanation:** MyActionListener. It implements the command interface (ActionListener, whose actionPerformed plays execute()), keeps its receiver (line 18) and calls it. ActionListener is the Command interface, and MyFrame is the client that wires everything (line 14).

**Why not the others:**
- A: Not the best answer: the correct one is "MyActionListener".
- B: Not the best answer: the correct one is "MyActionListener".
- C: Not the best answer: the correct one is "MyActionListener".
- E: Not the best answer: the correct one is "MyActionListener".

*Source: Old exam or quiz (in the past exam bank), question FC3 (c)*

##### SW15-N2

*mcq · New: multiple choice*

**Question:** In `button.addActionListener(e -> label.setText("Hi"))`, which object is the invoker?

- **A.** button  (correct)
- **B.** the lambda
- **C.** label
- **D.** ActionListener

**Answer:** A. button

**Explanation:** The JButton holds the listener and calls it on a click without knowing what it does.

**Why not the others:**
- B: The lambda is the concrete command, without a name.
- C: label does the work: it is the receiver.
- D: ActionListener is the Command interface.

*Source: Generated: written for this deck from Lecture 15, slides 16 and 26*

#### 15.5 Undo and macros (book questions)

##### SW15-PF11a

*written · Practice exam: written answer*

**Question:** A smart-home remote control has several slots and one Undo button. Consider the following code:

```
1 interface Command {
2     void execute();
3     void undo();
4 }
5 class Light {
6     public void on()  { System.out.println("Light is ON"); }
7     public void off() { System.out.println("Light is OFF"); }
8 }
9 class LightOnCommand implements Command {
10     private Light light;
11     public LightOnCommand(Light light) { this.light = light; }
12     public void execute() { light.on(); }
13     public void undo()    { light.off(); }
14 }
```

(a) Write the LightOffCommand class. [2 marks]

**Model answer points:**
- Same shape as LightOnCommand
- execute calls light.off()
- undo is the opposite: light.on()

**Model answer:** ```
class LightOffCommand implements Command {
    private Light light;
    public LightOffCommand(Light light) { this.light = light; }
    public void execute() { light.off(); }
    public void undo()    { light.on(); }    // undo = the opposite action
}
```

**Explanation:** Practice final, Q11 (a).

*Source: Practice final exam (Term 251), question 11 (a)*

##### SW15-PF11b

*written · key question (Core point: invoker with slots and undo (Practice final)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 interface Command {
2     void execute();
3     void undo();
4 }
5 class Light {
6     public void on()  { System.out.println("Light is ON"); }
7     public void off() { System.out.println("Light is OFF"); }
8 }
9 class LightOnCommand implements Command {
10     private Light light;
11     public LightOnCommand(Light light) { this.light = light; }
12     public void execute() { light.on(); }
13     public void undo()    { light.off(); }
14 }
```

(b) Write the RemoteControl class. It stores a command for each slot and remembers the last command executed. It needs setCommand(int slot, Command c), buttonPressed(int slot) and undoButtonPressed(). [3 marks]

**Model answer points:**
- Array of Command slots and a lastCommand field
- setCommand stores a command in a slot
- buttonPressed executes and remembers it
- undoButtonPressed calls undo on the last command

**Model answer:** ```
class RemoteControl {
    private Command[] slots;
    private Command lastCommand;
    public RemoteControl(int numberOfSlots) {
        slots = new Command[numberOfSlots];
    }
    public void setCommand(int slot, Command c) { slots[slot] = c; }
    public void buttonPressed(int slot) {
        if (slots[slot] != null) {
            slots[slot].execute();
            lastCommand = slots[slot];
        }
    }
    public void undoButtonPressed() {
        if (lastCommand != null)
            lastCommand.undo();
    }
}
```

**Explanation:** Practice final, Q11 (b).

*Source: Practice final exam (Term 251), question 11 (b)*

##### SW15-PF11c

*mcq · key question (Asked on 4 papers: Quiz FC3, Practice final, Practice quiz (invoker and receiver roles)) · Practice exam: multiple choice*

**Question:** In the smart-home design, RemoteControl is the ______ and Light is the ______.

- **A.** Invoker, Receiver  (correct)
- **B.** Receiver, Invoker
- **C.** Client, Receiver
- **D.** Invoker, Concrete Command

**Answer:** A. Invoker, Receiver

**Explanation:** RemoteControl = Invoker (stores and triggers commands), Light = Receiver (does the real work).

**Why not the others:**
- B: Not the best answer: the correct one is "Invoker, Receiver".
- C: Not the best answer: the correct one is "Invoker, Receiver".
- D: Not the best answer: the correct one is "Invoker, Receiver".

*Source: Practice final exam (Term 251), question 11 (c)*

##### SW15-PQ1cd

*tf · Practice exam: true or false*

**Question:** Classify the following statements as True or False.

**True or false:**
1. [Command Pattern] A macro command can execute a list of other commands with a single call to execute(). **True.** A MacroCommand holds a list of commands and runs them all.
2. [Command Pattern] A concrete command holds a reference to its receiver and calls the receiver's methods inside execute(). **True.** Yes: that is how the request reaches the receiver.

**Explanation:** Practice quiz, Q1.

*Source: Practice quiz (Term 251), question 1 (c) and (d)*

##### SW15-PQ4a

*written · key question (Asked on 2 papers: Practice quiz, Practice final (write a concrete command)) · Practice exam: written answer*

**Question:** Consider the following code:

```
1 class TV {
2     public void on()  { System.out.println("TV is ON"); }
3     public void off() { System.out.println("TV is OFF"); }
4 }
5 interface Command {
6     void execute();
7     void undo();
8 }
9 // =================================================================
10 public class TVOnCommand implements Command {
11     ____                                    // blank 1
12     public TVOnCommand(TV tv) {
13         ____                                // blank 2
14     }
15     public void execute() {
16         ____                                // blank 3
17     }
18     public void undo() {
19         ____                                // blank 4
20     }
21 }
```

(a) Complete the missing parts. [2 marks]

**Model answer points:**
- A TV field
- Constructor stores the receiver
- execute calls tv.on()
- undo calls tv.off()

**Model answer:** ```
private TV tv;          // line 11
this.tv = tv;           // line 13
tv.on();                // line 16
tv.off();               // line 19  (undo = the opposite action)
```

**Explanation:** Practice quiz, Q4 (a).

*Source: Practice quiz (Term 251), question 4 (a)*

##### SW15-PQ4c

*written · key question (Core point: MacroCommand and reverse undo (Practice quiz)) · Practice exam: written answer*

**Question:** Write a MacroCommand class that runs a group of commands with a single call to execute(), and undoes all of them in reverse order when undo() is called. [3 marks]

**Model answer points:**
- Store the commands [1]
- execute all of them in order [1]
- undo in reverse order [1]

**Model answer:** ```
public class MacroCommand implements Command {
    private Command[] commands;
    public MacroCommand(Command[] commands) {
        this.commands = commands;
    }
    public void execute() {
        for (int i = 0; i < commands.length; i++)
            commands[i].execute();
    }
    public void undo() {
        for (int i = commands.length - 1; i >= 0; i--)
            commands[i].undo();
    }
}
```

**Explanation:** Practice quiz, Q4 (c).

*Source: Practice quiz (Term 251), question 4 (c)*

##### SW15-N3

*written · New: short answer*

**Question:** A `FanHighCommand` saves `prevSpeed = fan.getSpeed()` in execute() and restores it in undo(). (a) Why must it save the speed before calling `fan.setSpeed(Fan.HIGH)`? (b) The fan starts OFF. The same FanHighCommand object is executed twice (with a FanLowCommand in between) and pushed twice onto the switch's history. What goes wrong on undo, and how is it fixed? [3 marks]

**Model answer points:**
- Save before the change because the old value is lost afterwards
- The second execute overwrites prevSpeed; both entries share it
- Fix: copy the command before pushing it, or a fresh command per request

**Model answer:** (a) After setSpeed(HIGH) the old speed is gone, and undo must restore the speed from before execute() ran. (b) The second execute() overwrites prevSpeed (OFF becomes LOW), so both history entries share one saved value; undoing the older entry restores LOW instead of OFF. Fix: copy the command before putting it on the history (Prototype), or create a new command object for each request.

**Explanation:** Undo needs state saved before the change, and stored stateful commands need care.

*Source: Generated: written for this deck from Lecture 15, slide 21*

### Chapter 16: Template Method Pattern, book questions

#### 16.2 One skeleton (book questions)

##### SW16-PF1j

*tf · Practice exam: true or false*

**Question:** Classify the following statement as True or False.

**True or false:**
1. [Template Method] The template method is usually declared final so that subclasses cannot change the steps of the algorithm. **True.** final locks the skeleton: the order of the steps stays fixed.

**Explanation:** Practice final, Q1 (j).

*Source: Practice final exam (Term 251), question 1 (j)*

##### SW16-N4

*written · New: code writing*

**Question:** A Registration class has a final template method register() (holds, prerequisites, capacity and credits are checked, then the student is enrolled and notified) and abstract prerequisitesMet() and maxCredits(); UndergradRegistration implements them for undergraduates.

Exchange students arrive with a 15-credit limit and the undergraduate prerequisite rule. Using the Registration design (register() final; prerequisitesMet() and maxCredits() abstract), write the new class. Which existing classes change?

**Model answer points:**
- One new subclass overriding maxCredits() to return 15
- Extends UndergradRegistration (or extends Registration and also implements prerequisitesMet())
- No change to Registration or the other subclasses

**Model answer:** ```
public class ExchangeRegistration extends UndergradRegistration {
    @Override
    protected int maxCredits() { return 15; }
}
``` No existing class changes.

**Explanation:** A new type is one new class: the skeleton is untouched.

*Source: Generated: Lecture 16 slides (Template Method), self-check question 3*

##### SW16-N6

*fixit · New: find two mistakes*

**Question:** Find two mistakes in this template-method design and fix them.

```
/* 01 */ public abstract class Registration {
/* 02 */     public String register(Student s, Section sec) {
/* 03 */         // holds, prerequisites, capacity, credits, enroll, notify
/* 04 */     }
/* 05 */     public abstract boolean prerequisitesMet(Student s, Section sec);
/* 06 */     public abstract int maxCredits();
/* 07 */ }
```

(a) First mistake. (b) Second mistake.

**Explanation:** Design decisions 1 and 2: final template method, protected primitives.

*Source: Generated: Lecture 16 slides (Template Method), design decisions*

#### 16.3 The pattern (book questions)

##### SW16-PF2b

*mcq · key question (Asked on 2 papers: Practice final, Practice quiz (Hollywood Principle)) · Practice exam: multiple choice*

**Question:** The Hollywood Principle ("Don't call us, we'll call you") is most directly applied in:

- **A.** Singleton
- **B.** Composite
- **C.** Template Method  (correct)
- **D.** Facade

**Answer:** C. Template Method

**Explanation:** Template Method: the parent calls the subclass steps, not the other way round.

**Why not the others:**
- A: Not the best answer: the correct one is "Template Method".
- B: Not the best answer: the correct one is "Template Method".
- D: Not the best answer: the correct one is "Template Method".

*Source: Practice final exam (Term 251), question 2 (b)*

##### SW16-PF12a

*mcq · Practice exam: multiple choice*

**Question:** Consider the following code:

```
1 abstract class DataExporter {
2     public final void export(String file) {
3         openFile(file);
4         if (includeHeader()) {
5             writeHeader();
6         }
7         writeData();
8         closeFile();
9     }
10     private void openFile(String f) { System.out.println("Opening " + f); }
11     private void closeFile()        { System.out.println("Closing file"); }
12     protected abstract void writeHeader();
13     protected abstract void writeData();
14     protected boolean includeHeader() { return true; }
15 }
16 //==================================================================
17 class CsvExporter extends DataExporter {
18     protected void writeHeader() { System.out.println("id,name,price"); }
19     protected void writeData()   { System.out.println("1,Pen,2.5"); }
20 }
```

The template method is:

- **A.** writeData
- **B.** export  (correct)
- **C.** includeHeader
- **D.** openFile

**Answer:** B. export

**Explanation:** export: it is final and fixes the order of the steps.

**Why not the others:**
- A: Not the best answer: the correct one is "export".
- C: Not the best answer: the correct one is "export".
- D: Not the best answer: the correct one is "export".

*Source: Practice final exam (Term 251), question 12 (a)*

##### SW16-PQ2c

*mcq · Practice exam: multiple choice*

**Question:** The Template Method pattern is based on the:

- **A.** Principle of Least Knowledge
- **B.** Hollywood Principle  (correct)
- **C.** Single Responsibility Principle
- **D.** none of the above

**Answer:** B. Hollywood Principle

**Explanation:** The Hollywood Principle: the parent calls the subclass steps.

**Why not the others:**
- A: Not the best answer: the correct one is "Hollywood Principle".
- C: Not the best answer: the correct one is "Hollywood Principle".
- D: Not the best answer: the correct one is "Hollywood Principle".

*Source: Practice quiz (Term 251), question 2 (c)*

##### SW16-N1

*written · New: complete the intent*

**Question:** Complete the intent: "Define the skeleton of an algorithm in an operation, ____. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm's structure."

Write the missing words.

**Model answer points:**
- Some steps are deferred (left) to subclasses
- The skeleton itself stays in the superclass operation

**Model answer:** "Define the skeleton of an algorithm in an operation, **deferring some steps to subclasses**."

**Explanation:** The skeleton stays in the superclass; some steps are deferred to subclasses. Encapsulating each algorithm in its own object and swapping it at run time is Strategy, not Template Method.

*Source: Generated: Lecture 16 slides (Template Method), intent*

#### 16.4 Hooks (book questions)

##### SW16-TM1a

*mcq · key question (Asked on 3 papers: Final 232, Practice final, Practice quiz (final template method)) · Original: multiple choice*

**Question:** Consider the following code:

```
/* 01 */ class SortTemplate {
/* 02 */     public final void sort(int[] array) {
/* 03 */         if (array == null || array.length == 0) {
/* 04 */             return;
/* 05 */         }
/* 06 */         prepare(array);
/* 07 */         doSort(array);
/* 08 */         complete(array);
/* 09 */     }
/* 10 */     protected void prepare(int[] array) {
/* 11 */         // Default implementation
/* 12 */     }
/* 13 */     protected final void doSort(int[] array) {
/* 14 */         // Sorting logic e.g. Selection Sort
/* 15 */     }
/* 16 */     protected void complete(int[] array) {
/* 17 */         // Default implementation
/* 18 */     }
/* 19 */ }
/* 20 */ public class MyApp {
/* 21 */     public static void main(String[] args) {
/* 22 */         int[] array1 = {64, 34, 25, 12, 22, 11, 90};
/* 23 */         SortTemplate sorter = new SortTemplate();
/* 24 */         System.out.println("Original Array : " + java.util.Arrays.toString(array1));
/* 25 */         sorter.sort(array1);
/* 26 */         System.out.println("Sorted Array : " + java.util.Arrays.toString(array1));
/* 27 */     }
/* 28 */ }
```

The template method is:

- **A.** sort  (correct)
- **B.** main
- **C.** prepare
- **D.** doSort

**Answer:** A. sort

**Explanation:** sort. It fixes the skeleton of the algorithm: check the input, then prepare, doSort, complete, always in that order. It is final so no subclass can change the order of the steps; that is the signature of a template method.

**Why not the others:**
- B: Not the best answer: the correct one is "sort".
- C: Not the best answer: the correct one is "sort".
- D: Not the best answer: the correct one is "sort".

*Source: Old exam or quiz (in the past exam bank), question TM1 (a)*

##### SW16-TM1b

*mcq · Original: multiple choice*

**Question:** Consider this code:

```
/* 01 */ class SortTemplate {
/* 02 */     public final void sort(int[] array) {
/* 03 */         if (array == null || array.length == 0) {
/* 04 */             return;
/* 05 */         }
/* 06 */         prepare(array);
/* 07 */         doSort(array);
/* 08 */         complete(array);
/* 09 */     }
/* 10 */     protected void prepare(int[] array) {
/* 11 */         // Default implementation
/* 12 */     }
/* 13 */     protected final void doSort(int[] array) {
/* 14 */         // Sorting logic e.g. Selection Sort
/* 15 */     }
/* 16 */     protected void complete(int[] array) {
/* 17 */         // Default implementation
/* 18 */     }
/* 19 */ }
/* 20 */ public class MyApp {
/* 21 */     public static void main(String[] args) {
/* 22 */         int[] array1 = {64, 34, 25, 12, 22, 11, 90};
/* 23 */         SortTemplate sorter = new SortTemplate();
/* 24 */         System.out.println("Original Array : " + java.util.Arrays.toString(array1));
/* 25 */         sorter.sort(array1);
/* 26 */         System.out.println("Sorted Array : " + java.util.Arrays.toString(array1));
/* 27 */     }
/* 28 */ }
```

The primitive method is:

- **A.** sort
- **B.** prepare
- **C.** doSort
- **D.** none of the above  (correct)

**Answer:** D. none of the above

**Explanation:** None of the above (my reading; this paper had no marking). A primitive operation is a step the template calls that subclasses must implement, so it is normally abstract. Here nothing is abstract: prepare and complete have default (empty) bodies, which makes them hooks, and doSort is final. If your slides call any step the template calls a "primitive", the answer would shift, so check the deck's definition.

**Why not the others:**
- A: Not the best answer: the correct one is "none of the above".
- B: Not the best answer: the correct one is "none of the above".
- C: Not the best answer: the correct one is "none of the above".

*Source: Old exam or quiz (in the past exam bank), question TM1 (b)*

##### SW16-TM1c

*mcq · Original: multiple choice*

**Question:** Consider this code:

```
/* 01 */ class SortTemplate {
/* 02 */     public final void sort(int[] array) {
/* 03 */         if (array == null || array.length == 0) {
/* 04 */             return;
/* 05 */         }
/* 06 */         prepare(array);
/* 07 */         doSort(array);
/* 08 */         complete(array);
/* 09 */     }
/* 10 */     protected void prepare(int[] array) {
/* 11 */         // Default implementation
/* 12 */     }
/* 13 */     protected final void doSort(int[] array) {
/* 14 */         // Sorting logic e.g. Selection Sort
/* 15 */     }
/* 16 */     protected void complete(int[] array) {
/* 17 */         // Default implementation
/* 18 */     }
/* 19 */ }
/* 20 */ public class MyApp {
/* 21 */     public static void main(String[] args) {
/* 22 */         int[] array1 = {64, 34, 25, 12, 22, 11, 90};
/* 23 */         SortTemplate sorter = new SortTemplate();
/* 24 */         System.out.println("Original Array : " + java.util.Arrays.toString(array1));
/* 25 */         sorter.sort(array1);
/* 26 */         System.out.println("Sorted Array : " + java.util.Arrays.toString(array1));
/* 27 */     }
/* 28 */ }
```

To extend the functionality of the SortTemplate class, the user can override:

- **A.** main method
- **B.** prepare method  (correct)
- **C.** doSort method
- **D.** sort method

**Answer:** B. prepare method

**Explanation:** prepare. It is protected and not final, so a subclass can override it (so can complete, which is not listed). sort and doSort are final, and main is not in SortTemplate at all.

**Why not the others:**
- A: Not the best answer: the correct one is "prepare method".
- C: Not the best answer: the correct one is "prepare method".
- D: Not the best answer: the correct one is "prepare method".

*Source: Old exam or quiz (in the past exam bank), question TM1 (c)*

##### SW16-TM1d

*mcq · key question (Asked on 3 papers: Final 232, Practice final, Practice quiz (hooks vs primitive/abstract steps)) · Original: multiple choice*

**Question:** Consider this code:

```
/* 01 */ class SortTemplate {
/* 02 */     public final void sort(int[] array) {
/* 03 */         if (array == null || array.length == 0) {
/* 04 */             return;
/* 05 */         }
/* 06 */         prepare(array);
/* 07 */         doSort(array);
/* 08 */         complete(array);
/* 09 */     }
/* 10 */     protected void prepare(int[] array) {
/* 11 */         // Default implementation
/* 12 */     }
/* 13 */     protected final void doSort(int[] array) {
/* 14 */         // Sorting logic e.g. Selection Sort
/* 15 */     }
/* 16 */     protected void complete(int[] array) {
/* 17 */         // Default implementation
/* 18 */     }
/* 19 */ }
/* 20 */ public class MyApp {
/* 21 */     public static void main(String[] args) {
/* 22 */         int[] array1 = {64, 34, 25, 12, 22, 11, 90};
/* 23 */         SortTemplate sorter = new SortTemplate();
/* 24 */         System.out.println("Original Array : " + java.util.Arrays.toString(array1));
/* 25 */         sorter.sort(array1);
/* 26 */         System.out.println("Sorted Array : " + java.util.Arrays.toString(array1));
/* 27 */     }
/* 28 */ }
```

The above implementation uses:

- **A.** Abstract methods
- **B.** Hooks  (correct)
- **C.** Both

**Answer:** B. Hooks

**Explanation:** Hooks only. prepare and complete are optional steps with a default that a subclass may override. There are no abstract methods; the class is not even abstract, which is why line 23 can say new SortTemplate(). (The third option was cut off in the photo; I read it as "Both".)

**Why not the others:**
- A: Not the best answer: the correct one is "Hooks".
- C: Not the best answer: the correct one is "Hooks".

*Source: Old exam or quiz (in the past exam bank), question TM1 (d)*

##### SW16-PF12b

*mcq · Practice exam: multiple choice*

**Question:** Consider this code:

```
1 abstract class DataExporter {
2     public final void export(String file) {
3         openFile(file);
4         if (includeHeader()) {
5             writeHeader();
6         }
7         writeData();
8         closeFile();
9     }
10     private void openFile(String f) { System.out.println("Opening " + f); }
11     private void closeFile()        { System.out.println("Closing file"); }
12     protected abstract void writeHeader();
13     protected abstract void writeData();
14     protected boolean includeHeader() { return true; }
15 }
16 //==================================================================
17 class CsvExporter extends DataExporter {
18     protected void writeHeader() { System.out.println("id,name,price"); }
19     protected void writeData()   { System.out.println("1,Pen,2.5"); }
20 }
```

The hook is:

- **A.** writeHeader
- **B.** includeHeader  (correct)
- **C.** closeFile
- **D.** export

**Answer:** B. includeHeader

**Explanation:** includeHeader has a default implementation that a subclass may override. writeHeader is abstract.

**Why not the others:**
- A: Not the best answer: the correct one is "includeHeader".
- C: Not the best answer: the correct one is "includeHeader".
- D: Not the best answer: the correct one is "includeHeader".

*Source: Practice final exam (Term 251), question 12 (b)*

##### SW16-PF12c

*mcq · Practice exam: multiple choice*

**Question:** Consider this code:

```
1 abstract class DataExporter {
2     public final void export(String file) {
3         openFile(file);
4         if (includeHeader()) {
5             writeHeader();
6         }
7         writeData();
8         closeFile();
9     }
10     private void openFile(String f) { System.out.println("Opening " + f); }
11     private void closeFile()        { System.out.println("Closing file"); }
12     protected abstract void writeHeader();
13     protected abstract void writeData();
14     protected boolean includeHeader() { return true; }
15 }
16 //==================================================================
17 class CsvExporter extends DataExporter {
18     protected void writeHeader() { System.out.println("id,name,price"); }
19     protected void writeData()   { System.out.println("1,Pen,2.5"); }
20 }
```

A subclass that does NOT want a header should:

- **A.** override export
- **B.** override includeHeader to return false  (correct)
- **C.** leave writeHeader unimplemented
- **D.** override openFile

**Answer:** B. override includeHeader to return false

**Explanation:** Override the hook includeHeader to return false. export is final, and writeHeader is abstract so it must be implemented.

**Why not the others:**
- A: Not the best answer: the correct one is "override includeHeader to return false".
- C: Not the best answer: the correct one is "override includeHeader to return false".
- D: Not the best answer: the correct one is "override includeHeader to return false".

*Source: Practice final exam (Term 251), question 12 (c)*

##### SW16-PF12d

*written · key question (Asked on 2 papers: Practice final, Practice quiz (trace template order with hooks)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 abstract class DataExporter {
2     public final void export(String file) {
3         openFile(file);
4         if (includeHeader()) {
5             writeHeader();
6         }
7         writeData();
8         closeFile();
9     }
10     private void openFile(String f) { System.out.println("Opening " + f); }
11     private void closeFile()        { System.out.println("Closing file"); }
12     protected abstract void writeHeader();
13     protected abstract void writeData();
14     protected boolean includeHeader() { return true; }
15 }
16 //==================================================================
17 class CsvExporter extends DataExporter {
18     protected void writeHeader() { System.out.println("id,name,price"); }
19     protected void writeData()   { System.out.println("1,Pen,2.5"); }
20 }
```

(d) What is printed by `new CsvExporter().export("items.csv");` [2 marks]

**Model answer points:**
- openFile prints first
- includeHeader is true, so the header prints
- then the data, then closeFile

**Model answer:** ```
Opening items.csv
id,name,price
1,Pen,2.5
Closing file
```

**Explanation:** Practice final, Q12 (d).

*Source: Practice final exam (Term 251), question 12 (d)*

##### SW16-PQ1gh

*tf · key question (Asked on 2 papers: Practice quiz, Practice final (hook; parent calls template, subclasses fill steps)) · Practice exam: true or false*

**Question:** Classify the following statements as True or False.

**True or false:**
1. [Template Method] A hook is a method in the abstract class with an empty or default implementation that subclasses may override. **True.** Yes.
2. [Template Method] Subclasses call the template method of the parent class in order to control the order of the algorithm's steps. **False.** The parent's template method controls the order and calls the subclasses' steps (Hollywood Principle: "don't call us, we'll call you").

**Explanation:** Practice quiz, Q1.

*Source: Practice quiz (Term 251), question 1 (g) and (h)*

##### SW16-PQ6a

*mcq · Practice exam: multiple choice*

**Question:** Consider the following code:

```
1 abstract class Game {
2     public final void play() {
3         initialize();
4         startPlay();
5         if (showScore()) {
6             printScore();
7         }
8         endPlay();
9     }
10     abstract void initialize();
11     abstract void startPlay();
12     abstract void endPlay();
13     void printScore()   { System.out.println("Score: 0"); }
14     boolean showScore() { return false; }
15 }
16 // =================================================================
17 class Chess extends Game {
18     void initialize() { System.out.println("Setting up board"); }
19     void startPlay()  { System.out.println("Playing chess"); }
20     void endPlay()    { System.out.println("Checkmate!"); }
21 }
```

The hook method is:

- **A.** play
- **B.** initialize
- **C.** showScore  (correct)
- **D.** endPlay

**Answer:** C. showScore

**Explanation:** showScore. It has a default implementation that a subclass may override.

**Why not the others:**
- A: Not the best answer: the correct one is "showScore".
- B: Not the best answer: the correct one is "showScore".
- D: Not the best answer: the correct one is "showScore".

*Source: Practice quiz (Term 251), question 6 (a)*

##### SW16-PQ6b

*written · Practice exam: written answer*

**Question:** Consider this code:

```
1 abstract class Game {
2     public final void play() {
3         initialize();
4         startPlay();
5         if (showScore()) {
6             printScore();
7         }
8         endPlay();
9     }
10     abstract void initialize();
11     abstract void startPlay();
12     abstract void endPlay();
13     void printScore()   { System.out.println("Score: 0"); }
14     boolean showScore() { return false; }
15 }
16 // =================================================================
17 class Chess extends Game {
18     void initialize() { System.out.println("Setting up board"); }
19     void startPlay()  { System.out.println("Playing chess"); }
20     void endPlay()    { System.out.println("Checkmate!"); }
21 }
```

(b) What is printed by `new Chess().play();`

**Model answer points:**
- initialize, startPlay, then endPlay
- showScore() is false, so printScore is skipped

**Model answer:** Chess does not override showScore(), so no score is printed: ```
Setting up board
Playing chess
Checkmate!
```

**Explanation:** Practice quiz, Q6 (b).

*Source: Practice quiz (Term 251), question 6 (b)*

##### SW16-PQ6c

*written · key question (Core point: write a subclass overriding a hook (Practice quiz)) · Practice exam: written answer*

**Question:** Consider this code:

```
1 abstract class Game {
2     public final void play() {
3         initialize();
4         startPlay();
5         if (showScore()) {
6             printScore();
7         }
8         endPlay();
9     }
10     abstract void initialize();
11     abstract void startPlay();
12     abstract void endPlay();
13     void printScore()   { System.out.println("Score: 0"); }
14     boolean showScore() { return false; }
15 }
16 // =================================================================
17 class Chess extends Game {
18     void initialize() { System.out.println("Setting up board"); }
19     void startPlay()  { System.out.println("Playing chess"); }
20     void endPlay()    { System.out.println("Checkmate!"); }
21 }
```

(c) Write a Football class that extends Game and does print the score at the end of the game. [2 marks]

**Model answer points:**
- Implement the three abstract steps [1]
- Override the hook showScore to return true [1]

**Model answer:** ```
class Football extends Game {
    void initialize() { System.out.println("Teams on the field"); }
    void startPlay()  { System.out.println("Kick-off"); }
    void endPlay()    { System.out.println("Final whistle"); }
    boolean showScore() { return true; }      // override the hook
}
```

**Explanation:** Practice quiz, Q6 (c).

*Source: Practice quiz (Term 251), question 6 (c)*

##### SW16-N2

*tf · New: true or false*

**Question:** Mark each statement as true or false.

**True or false:**
1. [Template Method] A primitive operation has a default body that subclasses may override. **False.** That describes a hook. A primitive operation is abstract: subclasses must implement it.
2. [Template Method] A subclass must override every hook. **False.** A hook has an empty or default body; a subclass overrides it only if it needs to.
3. [Template Method] Primitive operations are usually declared protected so that only the template method calls them. **True.** Clients call the template method; the steps are protected.

*Source: Generated: Lecture 16 slides (Template Method), hooks*

#### 16.5 Template vs Strategy (book questions)

##### SW16-N3

*mcq · key question (Core point: look-alike, Template Method vs Strategy) · New: multiple choice*

**Question:** Which statement correctly contrasts Template Method and Strategy?

- **A.** Template Method varies some steps through inheritance; Strategy varies a whole algorithm through composition  (correct)
- **B.** Template Method uses composition; Strategy uses inheritance
- **C.** Both let the client swap the algorithm at run time
- **D.** Strategy requires a final template method

**Answer:** A. Template Method varies some steps through inheritance; Strategy varies a whole algorithm through composition

**Explanation:** A subclass overrides steps (fixed at compile time); a strategy object is plugged in and can be swapped.

**Why not the others:**
- B: Reversed.
- C: Only Strategy can be swapped at run time; a subclass is fixed at compile time.
- D: Strategy has no template method.

*Source: Generated: Lecture 16 slides (Template Method), activity*

##### SW16-N5

*tf · New: true or false*

**Question:** Mark the statement as true or false.

**True or false:**
1. In Arrays.sort(staff, comparator), the comparator is a template method. **False.** The comparator is a Strategy object; the template method is sort().

*Source: Generated: Lecture 16 slides (Template Method), self-check question 4*

### Chapter 17: Exam-eve review, book questions
