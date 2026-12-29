# SWE 316 Software Design and Construction: Chapter 9, Composite Pattern

*Part of the full export (swe316-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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

## Practice: book questions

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
