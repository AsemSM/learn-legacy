# SWE 316 Software Design and Construction: Chapter 8, Singleton Pattern

*Part of the full export (swe316-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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

## Practice: book questions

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
