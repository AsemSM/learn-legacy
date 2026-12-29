# SWE 316 Software Design and Construction: Chapter 17, Exam-eve review

*Part of the full export (swe316-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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

### Chapter 17: Exam-eve review, book questions
