# SWE 316 (Software Design and Construction, KFUPM): every past quiz and exam question

## Context for the AI reading this

This file collects every question I have found from past SWE 316 quizzes, midterms and finals at KFUPM (terms 231 to 251). The course follows the Gang of Four and Head First Design Patterns. Topics: OO basics (abstraction, encapsulation, inheritance, polymorphism, static, abstract classes, interfaces), class design principles (SRP, Open/Closed, Liskov, Interface Segregation, Dependency Inversion), cohesion and coupling (including content coupling), and the patterns Singleton, Composite, Decorator, State, Strategy, Observer, Facade (with the Principle of Least Knowledge / Law of Demeter), Command and Template Method.

Each question below has the original text (some wording was rebuilt from photos of the papers), the choices where there were any, the answer, and a short note on why. Diagrams from the papers are described in words in brackets. The answers are not official keys: they were worked out from the lecture slides, so if one looks wrong, say so and explain why.

Known gaps: page 2 of the Term 241 final was missing, and one question in it was cut off. In the Template Method question (Final 232, Q10), one option was cut off in the photo, so treat that key with caution.

---

## Midterm, Term 241

### P01. True or false, part 1

*Type: T/F. Covers: Lectures 02, 03, 06.*

Mark each statement as true or false.

(a) The concept of "Abstraction" means utilizing abstract classes in Java or any other object-oriented language.
(b) Single Responsibility means that you should never modify classes, interfaces, and other code units that already exist.
(c) The concept of polymorphism can be applied only if we have classes inheriting from each other.
(d) Design patterns are special arrangements of classes and objects that promote one or more design principles.
(e) If A extends B and B implements C, then A is of type C.
(f) When creating multiple objects of a class X, they will all have the same functions but each one might have different values of the attributes.
(g) Cohesion measures the link between different components.
(h) Design patterns are specific to a programming language.

**Answers and notes**

(a) **False**. Abstraction means keeping only what matters to the application and hiding the rest. Abstract classes are one tool for it, not its meaning.

(b) **False**. That describes the closed part of open-closed. SRP means a class has one responsibility, one reason to change.

(c) **False**. Polymorphism also works through interfaces: unrelated classes implementing the same interface.

(d) **True**.

(e) **True**. A is a B, and every B is a C, so an A can be used wherever a C is expected.

(f) **True**. Same class means same behaviour; each object has its own state.

(g) **False**. That is coupling. Cohesion measures how well the things inside one module belong together.

(h) **False**. Patterns are language-independent design ideas.

### P02. Multiple choice

*Type: MCQ. Covers: Lectures 03, 04, 06, 09.*

Choose the best answer for each.

(a) When we utilize the concept of polymorphism, which of the following decides which function to run?
(b) Static attributes represent:
(c) In abstract classes, we can declare:
(d) Consider the diagram below (Figure 1). Which statement is true?
(e) A team is building bookstore software. Figure 2 shows the first design and the team leader's revised design. Which principle does the revised design follow?
(f) The delegate form of a design pattern delegates the task to:
(g) How can content coupling be reduced in a software system to get a better design?
(h) Which design principle helps avoid content coupling?
(i) Which relationship allows shared attributes and behaviors in object-oriented design?

**Figure 1** (for part d)

> [Figure, described in words: Class diagram: abstract EDocument with name and print(); File and Folder inherit from EDocument; Folder holds docs, a list of EDocument, aggregation back to EDocument]

**Figure 2** (for part e)

> [Figure, described in words: First design: Shelf points to Book and to DVD. Revised design: Shelf points to the interface Item, which Book and DVD implement]

**Answers and notes**

(a) Choices:
   - A. The compiler
   - B. The virtual machine (JVM) **(correct)**
   - C. All of the above
   - D. None of the above
   - Note: The JVM. Overriding is resolved at runtime from the actual object, not at compile time.

(b) Choices:
   - A. Attributes of an interface
   - B. Shared values across multiple objects **(correct)**
   - C. All of the above
   - D. None of the above
   - Note: One copy belongs to the class and is shared by all its objects.

(c) Choices:
   - A. Concrete methods
   - B. Abstract methods
   - C. All of the above **(correct)**
   - D. None of the above
   - Note: An abstract class can have both.

(d) Choices:
   - A. File can be considered a subclass of Folder
   - B. Folder can contain only a list of Files
   - C. Folder can contain a list of Files or other Folders **(correct)**
   - D. None of the above
   - Note: Its children are `EDocument`s, and both File and Folder are EDocuments. That is the Composite structure.

(e) Choices:
   - A. Single Responsibility Principle
   - B. Open-Closed Principle **(correct)**
   - C. Coupling
   - D. Encapsulation
   - Note: A new product type implements `Item` and `Shelf` does not change.

(f) Choices:
   - A. The clients
   - B. The setup code
   - C. Another object **(correct)**
   - D. All of the above
   - Note: Delegation hands the work to another object, as a decorator delegates to the object it wraps.

(g) Choices:
   - A. By using direct data access
   - B. By using interfaces and encapsulation **(correct)**
   - C. By sharing global variables
   - D. By increasing module interdependence
   - Note: Hide the data and expose methods.

(h) Choices:
   - A. Encapsulation **(correct)**
   - B. Aggregation
   - C. Polymorphism
   - D. Global variables
   - Note: Content coupling is fixed with encapsulation (control coupling is the one fixed with polymorphism).

(i) Choices:
   - A. Composition
   - B. Generalization **(correct)**
   - C. Aggregation
   - D. Association
   - Note: Generalization is inheritance: subclasses share the superclass's attributes and behaviour.

### P03. Two violations in the Movie class

*Type: Code analysis. Covers: Lectures 03, 04.*

Identify two concepts or principles this code violates. Give the line number, the concept or principle, and an explanation.

```java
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

(a) First violation.
(b) Second violation.

**Answers and notes**

(a) Lines 2-3: **encapsulation**. The fields are public, so any class can read and change them directly, bypassing the getters and setters. Make them private.

(b) Line 14: **single responsibility**. A `Movie` should manage one movie's data. Searching for a movie is a job about the whole collection, a second reason to change. Move it to a separate class such as `MovieCatalog` (the same idea as Book and BookCollection).

### P04. The Database helper methods

*Type: Coupling analysis. Covers: Lecture 06.*

The `Database` class offers one service to its users: execute a query. Internally it uses three helper methods.

```java
/* 01 */ public class Database {
/* 02 */     public String executeQuery(String query) {
/* 03 */         connect();
/* 04 */         String result = runQuery(query);
/* 05 */         closeConnection();
/* 06 */         return result;
/* 07 */     }
/* 08 */     public void connect() { /* connect to the database */ }
/* 09 */     public String runQuery(String query) { /* run the query */ }
/* 10 */     public void closeConnection() { /* close the connection */ }
/* 11 */ }
/* 12 */
/* 13 */ public class DataConsumer {
/* 14 */     public void getData(String query) {
/* 15 */         Database db = new Database();
/* 16 */         db.connect();
/* 17 */         String result = db.runQuery(query);
/* 18 */         db.closeConnection();
/* 19 */         System.out.println("Data is ready");
/* 20 */     }
/* 21 */ }
```

Instead of calling `executeQuery`, the developer of `DataConsumer` called the helper methods directly.

(a) Select the type of coupling present here.
(b) Describe the problem with this type of coupling. (A selection in part (a) with no explanation gets zero.)
(c) Describe the changes needed to fix this coupling. No code needed, just explain.

**Answers and notes**

(a) Choices:
   - A. Stamp coupling
   - B. Control coupling
   - C. Content coupling **(correct)**
   - Note: Content coupling: `DataConsumer` reaches into the internal workings of `Database` (its helper steps), which should be hidden. Not stamp (no application class is passed as a parameter) and not control (no flag decides what the callee does).

(b) `DataConsumer` depends on how `Database` does its job internally, the steps and their order. If `Database` changes its internals (for example connection pooling, or merging the steps), `DataConsumer` breaks. It can also misuse the steps, for example forget to close the connection.

(c) Make `connect`, `runQuery` and `closeConnection` private, so they are hidden inside `Database` (encapsulation). `DataConsumer` then calls only the public service `executeQuery(query)`.

### P05. Adding a payment type

*Type: Design analysis. Covers: Lectures 04, 06.*

A teammate designed the order payment part of the company's app:

> [Figure, described in words: Class diagram: OrderProcessor (orderAmount, paymentInfo, paymentProcessor; processOrder(paymentType : String) : boolean) aggregates PaymentProcessor (processMadaPayment(amount, paymentInfo), processVisaPayment(amount, paymentInfo))]

An order is fully processed when it is paid for. Currently the app supports two payment types: Mada and Visa. The marketing team plans to support more payment types soon.

(a) In the current design, if we add a new payment type, what changes do we need to make, if any? Assume the `PaymentInfo` class already has every attribute a new payment type needs.

**Answers and notes**

(a) Two existing classes must be modified: `PaymentProcessor` gets a new `processXPayment` method, and `OrderProcessor.processOrder` must add another branch on the `paymentType` string to call it. That breaks the open-closed principle, and the string that selects the behaviour is control coupling. A better design: a `Payment` interface with `process(amount, info)`, implemented by `MadaPayment`, `VisaPayment` and any new type, so `OrderProcessor` just calls `payment.process(...)` and never changes.

---

## Midterm, earlier term

### P20. The public balance

*Type: MCQ and explanation. Covers: Lecture 03.*

Consider this code:

```java
/* 01 */ public class BankAccount {
/* 02 */     public double balance;
/* 03 */     public BankAccount() { this.balance = 0.0; }
/* 04 */     public void deposit(double amount) { this.balance += amount; }
/* 05 */     public void withdraw(double amount) { this.balance -= amount; }
/* 06 */     public void setBalance(double balance) { this.balance = balance; }
/* 07 */     public double getBalance() { return this.balance; }
/* 08 */ }
```

`SavingAccount` and `CheckingAccount` extend the basic `BankAccount` class.

(a) The BankAccount class violates this concept:
(b) Explain how. A selection without justification gets zero.

**Answers and notes**

(a) Choices:
   - A. Abstraction
   - B. Encapsulation **(correct)**
   - C. Inheritance
   - D. Polymorphism
   - Note: Encapsulation.

(b) `balance` is public (line 2), so any outside class can read and change it directly and bypass `deposit` and `withdraw`. The public `setBalance` (line 6) has the same effect, setting any value with no checks. Make `balance` private and remove `setBalance`, so the balance only changes through `deposit` and `withdraw`.

---

## Quizzes, Terms 231 to 251

### P14. Quiz 1 (Term 232): OO basics

*Type: T/F and MCQ. Covers: Lectures 02, 03.*

Mark (a) to (e) true or false, then answer (f) and (g) from the diagram.

(a) With object-oriented languages, we encapsulate both data and behaviour into special modules called classes.
(b) If carA and carB are both objects from the same class, they will have the same values of their attributes.
(c) Abstraction means making things in simpler form by using abstract classes.
(d) A good information hiding practice is to make all fields and methods private.
(e) Inheritance allows you to reuse structure and behaviour from another class and focus on adding the extra behaviour of the subclass.

> [Figure, described in words: Class diagram: BankAccount (accountNumber, balance, deposit(), withdraw()); CheckingAccount and SavingAccount inherit from it; BankApplication (accounts, search(id)) associated with BankAccount, 1 to n]

(f) The relationship between SavingAccount and BankAccount is:
(g) Polymorphism can be applied to:

**Answers and notes**

(a) **True**.

(b) **False**. Same class, same attributes, but each object has its own values.

(c) **False**. Abstraction is keeping the essential details and dropping the irrelevant ones; abstract classes are just one tool.

(d) **False**. Fields are private, but the methods other classes need must stay public; that public interface is how the object is used.

(e) **True**.

(f) Choices:
   - A. Encapsulation
   - B. Inheritance **(correct)**
   - C. Polymorphism
   - Note: Inheritance: a SavingAccount is a BankAccount.

(g) Choices:
   - A. deposit() method **(correct)**
   - B. search() method
   - C. accountNumber
   - Note: deposit() is a method in the hierarchy that subclasses can override. search() is in BankApplication, which has no subclasses, and accountNumber is an attribute.

### P15. Quiz 2 (Term 231): static, abstract, SRP

*Type: T/F and MCQ. Covers: Lectures 03, 04.*

Mark (a) to (c) true or false, then answer (d) and (e) from the diagram.

(a) A static attribute in a class is the one with a fixed value.
(b) An abstract class works as a template for subclasses but it can't be instantiated.
(c) By applying the Single Responsibility Principle, every class should focus on a single attribute (primitive types or objects).

> [Figure, described in words: Class diagram: Book and DVD each connect to Item with a dashed line and hollow triangle; Shelf has a solid arrow to Item]

(d) In the diagram, "Item" is a/an:
(e) The relationship between Shelf and Item can be described as:

**Answers and notes**

(a) **False**. Static means one shared value for the class, and it can still change. A fixed value would be a constant (final).

(b) **True**.

(c) **False**. SRP is about one responsibility (one reason to change), not one attribute.

(d) Choices:
   - A. Interface **(correct)**
   - B. Abstract class
   - C. Class
   - Note: Dashed line with a hollow triangle is realization: the classes implement an interface.

(e) Choices:
   - A. Item has a Shelf
   - B. Shelf is a subclass of Item
   - C. Shelf has an Item **(correct)**
   - Note: A solid arrow is an association from Shelf to Item.

### P16. Quiz 3 (Term 232): Singleton and Composite

*Type: T/F. Covers: Lectures 08, 09.*

Mark each statement as true or false.

(a) [Singleton] If we use early instantiation, the JVM will ensure correct behaviour (that only one object is instantiated).
(b) The class diagram of the singleton pattern is a clear case of the delegation form in design patterns.
(c) In the composite design pattern, a leaf is a subclass of the component and it can have its own children.

**Answers and notes**

(a) **True**. The JVM creates it during class initialization, before any thread can ask.

(b) **False**. It is the recursion form: the class holds a reference to its own type (the line from the class to itself).

(c) **False**. A leaf is a subclass of the component but has no children; only the composite holds children.

### P17. Quiz 3 (Term 232): two mistakes in SingletonLogger

*Type: Code repair. Covers: Lecture 08.*

Identify two mistakes in this code. Give the line number, the issue, and the code fix.

```java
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

(a) First mistake.
(b) Second mistake.

**Answers and notes**

(a) Line 3: a constructor cannot be `static`. Fix: `private SingletonLogger() { }`.

(b) Line 17: `App` calls the private constructor with `new`, which is not allowed outside the class, and `getInstance()` is static so it is called on the class. Fix: `SingletonLogger sing = SingletonLogger.getInstance();`

### P18. Quizzes (Terms 232 and 251): the type-checking Folder

*Type: T/F and code repair. Covers: Lecture 09.*

(a) True or false: in the composite design pattern, a composite is a subclass of the component and it can contain several components.

The developer is trying to follow the Composite pattern:

```java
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

**Answers and notes**

(a) **True**. That is exactly the composite's role.

(b) Line 14 (to 18): it checks the concrete class and casts instead of using polymorphism. `showDetails()` is declared in `FileSystemComponent`, so the type check is pointless, and a new component type would need a new branch (breaks open-closed). Note: line 5 is correct; the list must hold the component type, not Folder. That was a common wrong answer on the graded quiz.

(c)

```
for (FileSystemComponent obj : children) {
    obj.showDetails();
}
```


### P19. Quizzes (Terms 232 and 251): Decorator coffee

*Type: T/F and one-line code. Covers: Lecture 10.*

(a) True or false: [Decorator Pattern] To add a new flavour, you have to add a single class (the new flavour) and modify the Application class.
(b) True or false: [Decorator Pattern] Adding a new beverage is difficult in the decorator design pattern.

> [Figure, described in words: Class diagram of the coffee decorator example: Beverage, four concrete beverages, CondimentDecorator holding a Beverage, and Milk, Mocha, Soy, Whip]

(c) In one line of code, prepare one Decaf with mocha and two shots of milk. `Beverage b = ...`
(d) In one line of code, prepare two shots of mocha with whip.

**Answers and notes**

(a) **True**. Confirmed by the graded quiz (F was marked wrong). You add one decorator class, and the application, where drinks are built, changes to use it. Compare the final exam version, which says "modify the base object (Beverage)": that one is false.

(b) **False**. A new beverage is just a new subclass of `Beverage`.

(c) `Beverage b = new Milk(new Milk(new Mocha(new Decaf())));` Any wrapper order is fine as long as `Decaf` is innermost.

(d) It can't be done, because there is no concrete beverage to wrap. Every decorator needs a `Beverage` inside it. This is your instructor's own answer; writing a chain of decorators lost marks on the graded quiz.

### P21. Quiz 2 (Term 251): the Gumball machine

*Type: T/F and short answer. Covers: State pattern.*

(a) True or false: [State Pattern] The GumballMachine class uses if statements to check which state it is in before taking any action.
(b) True or false: [State Pattern] In the State pattern, all state transition logic should reside in the GumballMachine class.
(c) True or false: In the State design pattern, each concrete state class (e.g., NoQuarterState, HasQuarterState) holds a reference to the context (e.g., GumballMachine) so that it can transition to other states and access shared machine data.

The following diagram shows the class diagram of the Gumball machine that follows the State pattern:

> [Figure, described in words: Gumball State class diagram: GumballMachine holds its current State; the State interface declares insertQuarter, ejectQuarter, turnCrank and dispense; NoQuarterState, HasQuarterState, SoldState and SoldOutState implement it, each holding a reference to the GumballMachine]

(d) Mention one maintenance scenario that is **difficult** to achieve in this example.

**Answers and notes**

(a) **False**. That is the problem State removes. The machine just forwards each action to its current state object: `state.turnCrank()`.

(b) **False**. Each state decides the next state itself, by calling `gumballMachine.setState(...)`. The transition logic is spread across the state classes.

(c) **True**. That reference is how a state calls `setState()` on the machine and reads shared data like the gumball count.

(d) Adding a new action (a new method, like `refill()`) to the machine. It has to be added to the `State` interface, so **every** state class must be modified. This answer got full marks on the graded quiz.

### P22. Quiz 4 (Term 232): easy vs difficult maintenance

*Type: Short answer. Covers: State pattern.*

The following diagram shows the class diagram of the Gumball machine:

> [Figure, described in words: Gumball State class diagram: GumballMachine holds its current State; the State interface declares insertQuarter, ejectQuarter, turnCrank and dispense; NoQuarterState, HasQuarterState, SoldState and SoldOutState implement it, each holding a reference to the GumballMachine]

(a) Mention one maintenance scenario that is **easy** to achieve in the State pattern.
(b) Mention one maintenance scenario that is **difficult** to achieve in this pattern.

**Answers and notes**

(a) Adding a new state. You write one new class that implements `State`, and only the states that move into it change. This is the instructor's own answer. Not zero change, though: in the lecture's Winner example (slide 17) you add one class, change the one state that moves into it (HasQuarterState.turnCrank()), and add one getter to the machine. The other states are untouched.

(b) Adding a new method (a new behaviour) to the states. The `State` interface changes, so every concrete state class must be edited. This is the instructor's own answer.

### O1. Observer: push vs pull, attach and notify

*Type: T/F and MCQ. Covers: Observer pattern.*

(a) True or false: [Observer Pattern] The push model is more efficient when the Subject has a large amount of data.
(b) True or false: [Observer] One advantage of the Observer pattern is that observers can be added or removed at runtime.

The following diagram shows the class diagram of the Observer design pattern:

> [Figure, described in words: Observer class diagram: abstract Subject with Attach, Detach and Notify points to Observer with Update; ConcreteSubject with subjectState and GetState inherits from Subject; ConcreteObserver with observerState and Update inherits from Observer and points back to ConcreteSubject]

(c) Which class is responsible for calling the Attach and Detach methods in the Observer pattern?
(d) When should the Notify() method be invoked?

**Answers and notes**

(a) **False**. Push sends the data to every observer with each update. With a large amount of data that's wasteful, since most observers need only part of it. Pull is better there: the subject just says "I changed" and each observer calls `GetState()` for what it needs.

(b) **True**. Observers register and unregister through `Attach()` and `Detach()` while the program runs, and the subject never needs to change.

(c) Choices:
   - A. ConcreteObserver
   - B. ConcreteSubject
   - C. Client (or MainApp) code **(correct)**
   - D. Observer interface
   - Note: The client (the application) wires them together: it creates the subject and the observers and calls `subject.Attach(observer)`. The subject only stores the list; the observers don't sign themselves up.

(d) Choices:
   - A. After the observer calls Update()
   - B. Whenever the Subject's state changes **(correct)**
   - C. Only when a new observer is attached
   - D. Only when the program starts
   - Note: Notify runs right after the state changes, typically at the end of `setState()`. It loops through the attached observers and calls `Update()` on each.

### FC1. Façade and Command: true/false and purpose

*Type: T/F and MCQ. Covers: Façade and Command.*

(a) True or false: [Facade] The client becomes more dependent on subsystem classes.
(b) True or false: [Command] The Invoker is responsible for creating Concrete Commands.
(c) True or false: [Command] The benefit of the Command pattern is to decouple invoker from receiver.
(d) What is the main purpose of the Facade pattern?

**Answers and notes**

(a) **False**. The opposite: the client talks to one façade instead of many subsystem classes, so it depends on fewer classes. That's the point of the pattern.

(b) **False**. The client (the app) creates the concrete command, tells it its receiver, and hands it to the invoker. The invoker only stores the command and calls `execute()`.

(c) **True**. The invoker (a button, a remote slot) only knows the `Command` interface. It never knows who actually does the work, so you can swap receivers without touching the invoker.

(d) Choices:
   - A. To add new functionality to existing classes
   - B. To simplify the interface to a complex system **(correct)**
   - C. To allow multiple inheritance
   - D. To convert one interface to another
   - Note: Simplify. A is Decorator, D is Adapter (convert one interface to another), C isn't a pattern at all. Façade and Adapter are the usual confused pair: Adapter changes an interface to match what a client expects; Façade simplifies many interfaces into one.

### FC2. Least Knowledge: the CarApp fuel level

*Type: Diagram and code fix. Covers: Façade (Principle of Least Knowledge).*

Consider the following code:

```java
/* 01 */ public class CarApp {
/* 02 */     private Car car;
/* 03 */     public float getFuelLevel() {
/* 04 */         return car.getEngine().getFuelInjector().readFuelLevel();
/* 05 */     }
/* 06 */ }
```

(a) By drawing a **detailed** class diagram (showing methods), show how this code is violating the Principle of Least Knowledge.
(b) Fix the `getFuelLevel` method so that it applies the Principle of Least Knowledge.

**Answers and notes**

(a)

The model answer, as graded: four classes in a chain, each with the method used. CarApp → Car (`getEngine(): Engine`) → Engine (`getFuelInjector(): FuelInjector`) → FuelInjector (`readFuelLevel(): float`). The violation is the extra lines from **CarApp** straight to **Engine** and **FuelInjector**: CarApp only owns a Car, but line 4 makes it depend on two classes it has no business knowing.

> [Figure, described in words: Class diagram: CarApp, Car, Engine and FuelInjector in a chain, each pointing to the next, with extra red dashed dependencies from CarApp to Engine and to FuelInjector]


(b)

`return car.readFuelLevel();`
The instructor's model answer. Car gets a new method `readFuelLevel()` that does the digging itself, so CarApp talks only to its friend Car. Same idea on the final exam: "only talk to your immediate friends".


### FC3. Command: name the roles in the button code

*Type: Code reading. Covers: Command pattern.*

Consider the following code:

```java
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

Identify the following:

(a) Invoker
(b) Receiver
(c) Concrete Command

**Answers and notes**

(a) Choices:
   - A. MyFrame
   - B. Button **(correct)**
   - C. TextField
   - D. MyActionListener
   - E. ActionListener
   - Note: Button. It holds the command (line 14) and triggers it when clicked, without knowing what it does.

(b) Choices:
   - A. MyFrame
   - B. Button
   - C. TextField **(correct)**
   - D. MyActionListener
   - E. ActionListener
   - Note: TextField. It does the actual work (`setText`, line 23).

(c) Choices:
   - A. MyFrame
   - B. Button
   - C. TextField
   - D. MyActionListener **(correct)**
   - E. ActionListener
   - Note: MyActionListener. It implements the command interface (`ActionListener`, whose `actionPerformed` plays `execute()`), keeps its receiver (line 18) and calls it. `ActionListener` is the Command interface, and MyFrame is the client that wires everything (line 14).

---

## Quizzes, Terms 231 to 251 and finals

### S1. Strategy: true/false and multiple choice

*Type: T/F and MCQ. Covers: Strategy pattern.*

(a) True or false: [Strategy Pattern] The Concrete Strategy class should have a back reference to the context class.
(b) When a class has a method that can be invoked in several ways, we can use the following pattern:
(c) How do the Strategy and Factory patterns work together?

**Answers and notes**

(a) **False**. A strategy is just an interchangeable algorithm; the context holds it and calls it, passing whatever data it needs. It doesn't need to know the context. That is the key contrast with State, where each state **does** hold the context so it can call `setState()`. Same class diagram, different intent. (My reading: the photographed copy left this one unmarked.)

(b) Choices:
   - A. Decorator
   - B. Strategy **(correct)**
   - C. Law of Demeter
   - D. None of the above
   - Note: Strategy: each way of doing the job becomes its own class behind one interface, and the context picks one. Decorator adds behaviour on top of an object; it doesn't choose between algorithms.

(c) Choices:
   - A. Strategy creates factory objects for object creation
   - B. Factory ensures a single instance of strategy objects
   - C. Factory creates strategy objects for dynamic algorithm selection **(correct)**
   - D. Strategy provides a way to access elements of a collection
   - Note: The factory decides which concrete strategy object to create (for example from a setting or user choice), and the context uses it. B describes Singleton, D describes Iterator.

---

## Final, Term 232

### P06. True or false

*Type: T/F. Covers: Lectures 06, 10.*

Mark each statement as true or false.

(a) [Decorator Pattern, coffee example] To add a new flavor, you have to add a single class and modify the base object (Beverage).
(b) Cohesion measures the link between different components.
(c) Content coupling happens when you declare class variables as public.

**Answers and notes**

(a) **False**. You add one decorator class; `Beverage` is not touched (open-closed). Compare the quiz version that says "modify the Application class", which is true.

(b) **False**. That is coupling.

(c) **False**. Most likely false: declaring a field public only makes content coupling possible. Content coupling happens when another module actually modifies that internal data (slide 13: modify a public instance variable). This one is worded loosely, so read the exam's wording carefully; if it says "another class modifies public variables", that is true.

### P07. Multiple choice

*Type: MCQ. Covers: Lectures 06, 09, 10.*

Choose the best answer for each.

(a) To create a "Family Tree" application (father-son relationship), the most appropriate design pattern is:
(b) Consider the diagram below. To create a TextView with a ScrollDecorator:


> [Figure, described in words: Class diagram: VisualComponent with draw(); TextView and Decorator inherit from it; Decorator holds a component of type VisualComponent; ScrollDecorator and BorderDecorator inherit from Decorator]

(c) This code suffers from:

```java
public void routineX(String command) {
    if (command.equals("drawCircle")) {
        drawCircle();
    } else {
        drawRectangle();
    }
}
```

**Answers and notes**

(a) Choices:
   - A. Composite design pattern **(correct)**
   - B. Decorator design pattern
   - C. State design pattern
   - D. None of the above
   - Note: A family tree is a part-whole tree: a person has children who have children.

(b) Choices:
   - A. new ScrollDecorator() add new TextView()
   - B. new ScrollDecorator(new TextView()) **(correct)**
   - C. new TextView(new ScrollDecorator())
   - D. None of the above
   - Note: The decorator wraps the component, so the component goes inside the decorator's constructor.

(c) Choices:
   - A. Stamp coupling
   - B. Control coupling **(correct)**
   - C. Content coupling
   - D. None of the above
   - Note: The command string controls what the method does (slide 14). Fix with polymorphism.

### P08. Early instantiation in multi-threaded apps

*Type: Short answer. Covers: Lecture 08.*

In multi-threaded applications, implementing the singleton pattern should be different. One possible implementation:

```java
/* 01 */ class Singleton {
/* 02 */     private static Singleton instance = new Singleton();
/* 03 */     private Singleton() { ... }
/* 04 */     public static Singleton getInstance() {
/* 05 */         return instance;
/* 06 */     }
/* 07 */ }
```

(a) This implementation is called:
(b) In this implementation, how do you make sure that no two threads instantiate two objects at the same time?
(c) What is the main disadvantage of this approach?

**Answers and notes**

(a) Choices:
   - A. Double locking
   - B. Early instantiation **(correct)**
   - C. Lazy instantiation
   - Note: Early (eager): the object is created in the field declaration.

(b) The JVM creates the instance when it loads and initializes the class, before any thread can call `getInstance()`. `getInstance()` never creates anything; it only returns the existing object, so there is nothing for two threads to race on.

(c) The object is created even if it is never used, which wastes memory and start-up time, especially if it is heavy.

### P09. Complete the double-locking getInstance

*Type: Code completion. Covers: Lecture 08.*

Complete the `getInstance` method using lazy instantiation with the double-locking mechanism.

```java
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

**Answers and notes**

(a)

```
if (instance == null) {
    synchronized (SingletonLogger.class) {
        if (instance == null) {
            instance = new SingletonLogger();
        }
    }
}
```
First check: skip the lock once the object exists. Lock: only one thread creates. Second check: a thread that waited for the lock must not create a second object.


### P10. Implement the Folder class

*Type: Code. Covers: Lecture 09.*

Files and folders are different types of electronic documents. A file has a name, size and extension. A folder has similar attributes plus a list of files or other folders. Clients must treat files and folders uniformly, so the Composite pattern is the best pattern here.

> [Figure, described in words: Class diagram: abstract EDocument (name, print()); File and Folder inherit; Folder holds docs, a list of EDocument; note: File.print() prints the name]

The `File` class has a method `print` that simply prints the file name (see the note). For a folder, `print` should print the folder name between square brackets, then everything inside it. Indentation is not required:

```
[SWE316]
[Homeworks]
HW1.doc
HW2.doc
```

(a) Implement the Folder class completely.

**Answers and notes**

(a)

```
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
Marking points: extends `EDocument`, a list of `EDocument` (not of File), add and remove, prints its own name in brackets, then calls `print()` on each child through `EDocument` with no type checks.


### P11. Decorator coffee shop

*Type: One-line code and short answer. Covers: Lectures 04, 10.*

Consider this diagram of the decorator example:

> [Figure, described in words: Class diagram: abstract Beverage (description, getDescription(), cost()); HouseBlend, DarkRoast, Espresso, Decaf inherit; abstract CondimentDecorator inherits from Beverage and holds a Beverage (component); Milk, Mocha, Soy, Whip inherit from CondimentDecorator, each with beverage : Beverage]

(a) In one line of code, prepare one Decaf with mocha and two shots of milk. `Beverage b = ...`
(b) In one line of code, prepare two shots of mocha with whip.
(c) I changed my mind: in one line of code, remove one shot of milk from the drink you prepared in part (a).
(d) Instead of the decorator pattern, one could use Boolean flags to indicate what to include in the beverage, as in Figure 2 below. Which principle are we violating here? Explain.

**Figure 2** (for part d)

> [Figure, described in words: Class diagram: Beverage with description and boolean flags milk, soy, mocha, whip, plus getDescription(), cost(), and has/set methods for each flag; HouseBlend, DarkRoast, Decaf, Espresso inherit and override cost()]

**Answers and notes**

(a) `Beverage b = new Milk(new Milk(new Mocha(new Decaf())));` Any order of the wrappers is accepted as long as `Decaf` is innermost.

(b) It can't be done: there is no base beverage. Every decorator needs a `Beverage` to wrap, so a drink must start from a concrete beverage. (Your instructor's own answer key says exactly this.)

(c) `b = ((CondimentDecorator) b).beverage;` The outermost layer in (a) is a Milk, so unwrapping it once removes one shot of milk. The cast is needed because `beverage` lives in `CondimentDecorator`.

(d) The open-closed principle. Every new condiment means editing `Beverage`: a new flag, new methods and a changed `cost()`. Existing code is modified instead of extended. Flags also can't express a double mocha.

### P23. Final: State true/false and multiple choice

*Type: T/F and MCQ. Covers: State pattern.*

(a) True or false: When using the State pattern, adding a new function to the context is difficult.
(b) [State Pattern] The concrete state has a reference to the context to:
(c) The following maintenance scenario **cannot** be achieved easily in the State design pattern:

**Answers and notes**

(a) **True**. A new function means a new method in the `State` interface, which every state class must implement. My reading, consistent with the graded quizzes.

(b) Choices:
   - A. Allow the context to call methods in the state
   - B. Allow the state to call methods in the context **(correct)**
   - C. Avoid the repetitive if statements
   - D. None of the above
   - Note: So the state can call `gumballMachine.setState(...)` and read shared data. The context reaches the state through its own `state` field, not through this reference. (My reading; no marking visible.)

(c) Choices:
   - A. Add new state
   - B. Add new function (behavior) **(correct)**
   - C. Transiting (changing) from one state to another
   - D. None of the above
   - Note: Adding a function touches every state class. Adding a state and transitioning are the easy parts. (My reading; matches the instructor's quiz answer.)

### P24. Final: complete the HasQuarterState class

*Type: Code completion. Covers: State pattern.*

The gumball machine works like this:

| Current state | Action | What happens | Next state |
| --- | --- | --- | --- |
| No Quarter | insert quarter | accepts it | Has Quarter |
| Has Quarter | eject quarter | prints "Quarter returned" | No Quarter |
| Has Quarter | turn crank | prints "You turned..." | Sold |
| Sold | dispense | gives a gumball | No Quarter (or Sold Out if count is 0) |

The machine's interface:

```java
public class GumballMachine {
    State soldOutState, noQuarterState, hasQuarterState, soldState;
    public GumballMachine()
    void setState(State state)
    public void insertQuarter()
    public void ejectQuarter()
    public void turnCrank()
}
```

Complete the missing parts (marked `____`) of the Has Quarter state:

```java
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

(a) The field and the constructor body.
(b) The missing line in `ejectQuarter()`.
(c) The missing line in `turnCrank()`.

**Answers and notes**

(a)

```
GumballMachine gumballMachine;
...
this.gumballMachine = gumballMachine;
```
The state keeps a reference to the machine so it can change the machine's state later.


(b)

`gumballMachine.setState(gumballMachine.getNoQuarterState());`
This is the lecture's exact line (slide 12, line 12): the machine exposes getters for its states. The quarter is returned, so the machine goes back to No Quarter.


(c)

`gumballMachine.setState(gumballMachine.getSoldState());`
The lecture's exact line (slide 12, line 16). Turning the crank with a quarter moves the machine to Sold. Writing the field directly (`gumballMachine.soldState`) shows the same idea, but the getter is what the lecture uses.


### O2. Observer: polling, wiring, and adding an observer

*Type: Short answer and MCQ. Covers: Observer pattern.*

(a) One possible solution for the subject-observer problem is to put a timer in the observer to periodically check the subject (e.g., every 500 milliseconds) and see if it has changed or not. What is the main issue of this approach?

> [Figure, described in words: A Subject box with getState(), and an Observer box with a timer that checks the subject every 500 ms]

Consider the following class diagram of the subject-observer pattern:

> [Figure, described in words: Observer class diagram: abstract Subject with Attach, Detach and Notify points to Observer with Update; ConcreteSubject with subjectState and GetState inherits from Subject; ConcreteObserver with observerState and Update inherits from Observer and points back to ConcreteSubject]

(b) Which class is responsible for connecting subject objects to observer objects?
(c) Maintenance scenario: I need to add a new observer to my system. Specify the classes to be added and/or modified.

**Answers and notes**

(a) Polling wastes resources and reacts late. The observer keeps asking even when nothing changed (wasted CPU and calls), and a change that happens between two checks is only seen up to 500 ms later; a value that changes twice between checks can be missed entirely. Observer flips it: the subject tells observers the moment it changes.

(b) Choices:
   - A. Concrete Observer
   - B. Concrete subject
   - C. Application class **(correct)**
   - D. None of the above
   - Note: The application class creates the objects and calls `Attach()` to connect them. This matches the graded Term 251 quiz, where "Client (or MainApp) code" was the marked answer.

(c) **Add:** one new ConcreteObserver class that implements `Observer` and its `Update()`. **Modify:** only the application class, to create the new observer and attach it to the subject. The Subject, ConcreteSubject and existing observers don't change, which is the open-closed payoff of Observer.

### O3. Observer: which principle does the subject break?

*Type: MCQ and explanation. Covers: Observer pattern.*

According to the observer design pattern, the subject can be implemented as shown in the code below. Although this implementation has many advantages, it contradicts one principle.

```java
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

(a) This principle is:
(b) Explain how it is violating the principle you selected. Mentioning the principle without explanation earns zero.

**Answers and notes**

(a) Choices:
   - A. Single responsibility **(correct)**
   - B. Least Knowledge
   - C. Hollywood Principle
   - Note: Single responsibility. (My reading; no marking was visible on this paper.) Hollywood is what Observer *follows* ("don't call us, we'll call you": the subject calls the observers). Least Knowledge isn't broken either: `update(this)` only talks to an object passed in, which the principle allows.

(b) `SubjectImpl` has two reasons to change. Lines 3 and 5-7 hold and manage its own state (its real job). Lines 2 and 10-19 manage the observer list and the notification loop, a second job about who to tell and how. A change to how notification works (ordering, filtering, async delivery) means editing the same class that holds the business state. The usual fix is to move registration and notification into a separate class the subject uses.

### FC4. Façade, Law of Demeter and Command

*Type: T/F and MCQ. Covers: Façade and Command.*

(a) True or false: The purpose of the façade pattern is to increase cohesion of a certain package or sub-system.
(b) If A and B are two classes, the Law of Demeter states that A can invoke methods of B if:
(c) The purpose of the command pattern is to decouple:

**Answers and notes**

(a) **False**. Most likely False. Façade's purpose is to give clients one simple interface to a subsystem, which **reduces coupling** between the clients and the subsystem; cohesion inside the subsystem doesn't change. (My reading: this paper had no marking, and I don't have your Façade slides. If the slides word its purpose in terms of cohesion, go with the slides.)

(b) Choices:
   - A. A extends B **(correct)**
   - B. A is part of B
   - C. A is passed as a parameter to a method in B
   - D. None of the above
   - Note: Best fit: A extends B, because then B's methods are A's own ("the object itself" is one of the allowed friends). The law's allowed list from A's method: the object itself, objects passed in as parameters, objects it creates, and its own components. Options b and c are those rules **reversed** (B would need to be part of A, or passed into A's method), which is the trap. (My reading of an unmarked, blurry photo; the options may be worded slightly differently on the paper.)

(c) Choices:
   - A. Invoker from App
   - B. Receiver from Invoker **(correct)**
   - C. Concrete command from Invoker
   - D. App from receiver
   - Note: Receiver from Invoker, which matches the graded quiz statement "decouple invoker from receiver" (True).

### FC6. Least Knowledge: the weather station

*Type: Diagram. Covers: Façade (Principle of Least Knowledge).*

One developer wrote this `getTemp` function in the application class as follows:

```java
public float getTemp() {
    return station.getThermometer().getTemperature();
}
```

(a) This code clearly violates the "Principle of Least Knowledge". Explain how by drawing its class diagram (showing ALL attributes, methods, and links).

**Answers and notes**

(a)

Same shape as the CarApp quiz question. Application (with attribute `station : WeatherStation` and `getTemp(): float`) links to WeatherStation (`getThermometer(): Thermometer`), which links to Thermometer (`getTemperature(): float`). The violation is the extra link from **Application** to **Thermometer**: Application only owns a station but now depends on a Thermometer it got back from a call. Fix: give WeatherStation a `getTemperature()` and call `station.getTemperature()`.

> [Figure, described in words: Class diagram: Application, WeatherStation and Thermometer in a chain, with an extra red dashed dependency from Application to Thermometer]


### TM1. Template Method: the SortTemplate class

*Type: MCQ. Covers: Template Method pattern.*

Consider the following code:

```java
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

(a) The template method is:
(b) The primitive method is:
(c) To extend the functionality of the SortTemplate class, the user can override:
(d) The above implementation uses:

**Answers and notes**

(a) Choices:
   - A. sort **(correct)**
   - B. main
   - C. prepare
   - D. doSort
   - Note: `sort`. It's the method that fixes the **skeleton** of the algorithm: check the input, then `prepare` → `doSort` → `complete`, always in that order. It's `final` so no subclass can change the order of the steps; that's the signature of a template method.

(b) Choices:
   - A. sort
   - B. prepare
   - C. doSort
   - D. none of the above **(correct)**
   - Note: None of the above (my reading; this paper had no marking). A primitive operation is a step the template calls that subclasses **must** implement, so it's normally `abstract`. Here nothing is abstract: `prepare` and `complete` have default (empty) bodies, which makes them **hooks**, and `doSort` is `final`, a fixed concrete step nobody can change. If your slides call any step the template calls a "primitive", the answer would shift, so check the deck's definition.

(c) Choices:
   - A. main method
   - B. prepare method **(correct)**
   - C. doSort method
   - D. sort method
   - Note: `prepare`. It's `protected` and not `final`, so a subclass can override it (so can `complete`, which isn't listed). `sort` and `doSort` are `final`, so they can't be overridden, and `main` isn't in `SortTemplate` at all.

(d) Choices:
   - A. Abstract methods
   - B. Hooks **(correct)**
   - C. Both
   - Note: Hooks only. `prepare` and `complete` are optional steps with a default that a subclass *may* override. There are no abstract methods; the class isn't even abstract, which is why line 23 can say `new SortTemplate()`. (The third option was cut off in the photo; I read it as "Both".)

---

## Final, Term 241

### P12. Make Logger a thread-safe Singleton

*Type: Code. Covers: Lecture 08.*

Consider this Logger class:

```java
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

**Answers and notes**

(a)

```
private static Logger instance;
private Logger() { }
public static synchronized Logger getInstance() {
    if (instance == null) {
        instance = new Logger();
    }
    return instance;
}
```
Also full marks: eager (`private static Logger instance = new Logger();` with `getInstance()` returning it), or double-checked locking. Marking points: a static field of type Logger, a private constructor, a public static access method, and one of the three thread-safety forms.


### P13. Multiple choice

*Type: MCQ. Covers: Lectures 08, 10.*

Choose the best answer for each.

(a) An application needs access to the database for only 10% of user requests. Which singleton implementation is more suitable for the database connection object?
(b) Which of the following is NOT a characteristic of the Decorator pattern?

**Answers and notes**

(a) Choices:
   - A. Early instantiation
   - B. Lazy instantiation **(correct)**
   - C. Both a and b
   - D. Neither a nor b
   - Note: Lazy: the connection is usually not needed, so create it only when first asked for. Eager would pay the cost on every run.

(b) Choices:
   - A. It can wrap multiple decorators
   - B. It uses composition over inheritance
   - C. It requires modifying the base class **(correct)**
   - D. It allows dynamic behavior addition
   - Note: New behaviour comes from new decorator classes; the base class is never modified.

### S2. Strategy: which pattern fits?

*Type: MCQ. Covers: Strategy pattern.*

(a) You are required to implement a payment processor. A possible implementation would be as shown in the diagram below. Which design pattern can you use to make your implementation more maintainable?

> [Figure, described in words: Class diagram: OrderProcessor (orderAmount, paymentInfo, paymentProcessor; processOrder(paymentType : String) : boolean) aggregates PaymentProcessor (processMadaPayment(amount, paymentInfo), processVisaPayment(amount, paymentInfo))]

(b) You are developing an application that lets the user choose from different ways to encrypt data. Because encryption involves interfacing with several classes, you want to simplify access to the encryption process. Which would be the best way to proceed?

**Answers and notes**

(a) Choices:
   - A. Decorator
   - B. Strategy **(correct)**
   - C. Singleton
   - D. Factory method
   - E. None of the above
   - Note: Strategy. Each payment type (Mada, Visa, and any new one) becomes its own class implementing a `PaymentStrategy` interface with `pay(amount, info)`. `OrderProcessor` holds one and calls it, so a new payment type is a new class, not a new method plus another branch on the `paymentType` string (that's the OCP and control-coupling problem in this design).

(b) Choices:
   - A. Use strategy with singleton
   - B. Use strategy with observer
   - C. Use façade with strategy **(correct)**
   - D. Use façade with observer
   - E. Use façade with singleton
   - Note: Two needs, two patterns: "choose from different ways to encrypt" is Strategy (one class per algorithm), and "simplify access to several classes" is Façade (one simple entry point in front of them). If Façade isn't in your quiz material, the Strategy half is the part to recognise.

### O4. Observer: push or pull from a sequence diagram

*Type: MCQ. Covers: Observer pattern.*

(a) You have implemented the observer design pattern as shown in the diagram. Which type of notification method have you used?

> [Figure, described in words: Sequence diagram: aConcreteObserver calls SetState() on aConcreteSubject; the subject calls Notify() on itself, then Update() on aConcreteObserver, which calls GetState() back; then Update() on anotherConcreteObserver, which also calls GetState()]

**Answers and notes**

(a) Choices:
   - A. Push
   - B. Pull **(correct)**
   - C. Both of them
   - D. None of them
   - Note: Pull. `Update()` carries no data; after each `Update()`, the observer calls `GetState()` to fetch what it needs. In push, the data would travel inside the `Update(...)` call and there would be no `GetState()` calls back.

### FC5. Façade: reuse and Least Knowledge

*Type: MCQ. Covers: Façade and Least Knowledge.*

(a) Assume you have implemented a new system using pipe and filter architecture, where each filter is comprised of multiple classes. You realize that you might be needing some of the filters in a different system. Which design pattern would you use to help you reuse it?
(b) What is a key benefit of adhering to the Principle of Least Knowledge in software design?

**Answers and notes**

(a) Choices:
   - A. Decorator
   - B. Factory method
   - C. Façade **(correct)**
   - D. Observer
   - Note: Façade. Each filter is several classes; put a façade in front of each so the other system uses one simple class per filter instead of reaching into all of them. (My reading; no marking visible.)

(b) Choices:
   - A. Improves runtime performance by minimizing method calls
   - B. Reduces coupling between classes **(correct)**
   - C. Promotes the Single Responsibility Principle
   - D. Reduces the lines of code in a class, making it more cohesive
   - Note: Reduces coupling: a class talks only to its immediate friends, so a change deep inside another class's structure doesn't ripple to it. A is wrong; the law usually **adds** small wrapper methods, so it can mean more calls, not fewer.
