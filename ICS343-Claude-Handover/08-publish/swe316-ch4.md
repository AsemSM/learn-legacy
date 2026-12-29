# SWE 316 Software Design and Construction: Chapter 4, Open-Closed, Coupling and Cohesion

*Part of the full export (swe316-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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

## Practice: book questions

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
