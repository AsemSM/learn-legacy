# SWE316 Practice Final Exam.pdf

King Fahd University of Petroleum and Minerals
Information and Computer Science Department
SWE 316: Software Design & Construction (3-0-3) – Term 251
Practice Final Exam
Material: Lec-04 (Open-Closed Principle only), Lec-06 (Coupling and Cohesion only), Lec-08, Lec-09, Lec-11 to Lec-16
Name: Student ID: Section #
Sec 01: 8:00 – 8:50
Sec 02: 9:00 – 9:50
Instructions
This exam has 12 questions on 13 pages. Answer all questions in the space provided.
Write all code in Java. Minor syntax errors are tolerated; design errors are not.
Where a question asks you to justify a choice, a selection without justiﬁcation gains zero marks.
Question Topic Marks Score
1 True / False (all topics) 10
2 Multiple choice (all topics) 6
3 Open-Closed Principle 5
4 Coupling and Cohesion 4
5 Singleton Pattern 5
6 Composite Pattern 7
7 State Pattern 6
8 Strategy Pattern 6
9 Observer Pattern 6
10 Facade Pattern 4
11 Command Pattern 6
12 Template Method 5
Total 70
Good luck.
70
Serial #
Page 1

SWE 316 Practice Final Exam (Term 251)
Question 1. True / False
[10 marks]
Classify the following statements as True [T] or False [F].
a) [Open-Closed Principle] Software entities should be open for extension but closed for
modiﬁcation.
b) [Coupling] Content coupling, where one module directly changes the internal data of
another module, is the loosest type of coupling.
c) [Cohesion] Functional cohesion, where every element of a module contributes to a
single well-deﬁned task, is the strongest type of cohesion.
d) [Singleton Pattern] Lazy instantiation of a singleton is thread-safe by default in Java.
e) [Composite Pattern] The client must check whether an object is a leaf or a composite
before calling its operation.
f) [Strategy Pattern] The Strategy pattern replaces conditional statements that select an
algorithm with composition.
g) [Observer Pattern] In the push model, the subject sends the changed data to the
observers as arguments of the update method.
h) [Facade Pattern] A facade prevents clients from accessing the subsystem classes directly,
even when they need to.
i) [Command Pattern] The invoker must know which receiver will carry out the request.
j) [Template Method] The template method is usually declared ﬁnal so that subclasses
cannot change the steps of the algorithm.
Page 2

SWE 316 Practice Final Exam (Term 251)
Question 2. Multiple Choice
[6 marks]
Circle the correct answer.
a.  Which pattern wraps a request in an object so it
can be queued, logged, or undone?
1-  Strategy
2-  Command
3-  Observer
4-  Facade
b.  The Hollywood Principle (“Don’t call us, we’ll
call you”) is most directly applied in:
1-  Singleton
2-  Composite
3-  Template Method
4-  Facade
c.  Which pattern best supports the Principle of
Least Knowledge by giving clients one simpliﬁed
interface to a subsystem?
1-  Facade
2-  Composite
3-  State
4-  Command
d.  Two modules communicate only by passing
simple parameters (e.g., int, String). This is:
1-  Content coupling
2-  Common coupling
3-  Control coupling
4-  Data coupling
e.  A module whose elements are grouped
together for no meaningful reason has:
1-  Functional cohesion
2-  Sequential cohesion
3-  Coincidental cohesion
4-  Communicational cohesion
f.  In the Observer pattern, the relationship
between the subject and its observers is:
1-  one-to-one
2-  one-to-many
3-  many-to-one
4-  many-to-many
Page 3

SWE 316 Practice Final Exam (Term 251)
Question 3. Open-Closed Principle
[5 marks]
Consider the following code:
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
a.  We now need to support a Triangle. Explain why the design above violates the Open-Closed Principle. [2
marks]
b.  Redesign the code so that it follows the Open-Closed Principle. Write the new code. [3 marks]
Page 4

SWE 316 Practice Final Exam (Term 251)
Question 4. Coupling and Cohesion
[4 marks]
Consider the following class:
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
a.  The process() method and its callers are an example of: [2 marks]
Data coupling Stamp coupling Control coupling Content coupling
Explain your choice and how to reduce this coupling.
b.  The cohesion of ReportService is best described as: [2 marks]
Functional Coincidental Sequential
Explain your choice and how to improve the cohesion.
Page 5

SWE 316 Practice Final Exam (Term 251)
Question 5. Singleton Pattern
[5 marks]
The developer wants only one database connection in the whole application:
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
a.  Identify three mistakes in the above code. Specify the line number, issue, and ﬁx the code. [3 marks]
1 Line #
Issue & Code Fix
2 Line #
Issue & Code Fix
3 Line #
Issue & Code Fix
b.  Two threads call the access method at the same moment, before any instance exists. What can go
wrong? Show one way to ﬁx it. [2 marks]
Page 6

SWE 316 Practice Final Exam (Term 251)
Question 6. Composite Pattern
[7 marks]
A company models its staﬀ as a tree. Every employee
has a name and a salary. A Manager also has a team,
which can contain developers and other managers. The
cost of a manager is his own salary plus the cost of
everyone in his team. The company uses the composite
design pattern, as shown in the class diagram.
The print() method of a manager prints his name
between square brackets, then prints his team
(indentation is not required):
[Sara]
    Ali
    [Omar]
        Huda
<<interface>>
Employee
getSalary()
print()
Developer
name: String
salary: double
getSalary()
print()
Manager
name: String
salary: double
team: List<Employee>
add(Employee)
remove(Employee)
getSalary() print()
team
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
a.  In this design, Developer plays the role of ______________ and Manager plays the role of
______________. [1 mark]
b.  Implement the Manager class completely (constructor, add, remove, getSalary, print). [6 marks]
Page 7

SWE 316 Practice Final Exam (Term 251)
Question 7. State Pattern
[6 marks]
A publishing system moves every document through the states shown below. A new document starts in
Draft. Calling an action that is not allowed in the current state only prints a message and keeps the state.
Draft Moderation Published
publish() approve()
reject()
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
a.  The following code is an incomplete implementation of the Moderation state. Complete the missing
parts (underlined). [4 marks]
1 public class ModerationState implements State {
2     
3     public ModerationState(Document document) {
4         
5     }
6     public void publish() {
7         System.out.println("Already waiting for review");
8     }
9     public void approve() {
10         System.out.println("Document approved");
11         
12     }
13     public void reject() {
14         System.out.println("Rejected, back to draft");
15         
16     }
17 }
b.  A new requirement adds an archive() action that moves a Published document to a new Archived state.
Which classes must change, and why is this change harder than just adding a new state? [2 marks]
Page 8

SWE 316 Practice Final Exam (Term 251)
Question 8. Strategy Pattern
[6 marks]
A navigation app builds routes as follows:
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
a.  Draw the class diagram after applying the Strategy pattern. Label the Context, Strategy, and Concrete
Strategy classes. [3 marks]
b.  Write the Navigator (context) class of your design, and a few lines of client code that plan a car route and
then switch to walking at runtime. [3 marks]
Page 9

SWE 316 Practice Final Exam (Term 251)
Question 9. Observer Pattern
[6 marks]
A stock notiﬁes all registered investors whenever its price changes. The interfaces are:
1 interface Subject {
2     void registerObserver(Observer o);
3     void removeObserver(Observer o);
4     void notifyObservers();
5 }
6 interface Observer {
7     void update(double price);
8 }
a.  Complete the missing parts (underlined) of the Stock class. [4 marks]
1 public class Stock implements Subject {
2     private List<Observer> investors = new ArrayList<>();
3     private double price;
4
5     public void registerObserver(Observer o) {
6         
7     }
8     public void removeObserver(Observer o) {
9         
10     }
11     public void notifyObservers() {
12         
13             
14     }
15     public void setPrice(double price) {
16         this.price = price;
17         
18     }
19 }
b.  This implementation uses the: [2 marks]
Push model Pull model
Justify your answer, and state what would change to use the other model.
Page 10

SWE 316 Practice Final Exam (Term 251)
Question 10. Facade Pattern
[4 marks]
To watch a movie, a client currently has to call many classes of a home theater subsystem in the right order.
The subsystem classes are:
1 class Amplifier       { void on();  void setVolume(int level);  void off(); }
2 class Projector       { void on();  void wideScreenMode();      void off(); }
3 class Lights          { void dim(int percent);  void on(); }
4 class StreamingPlayer { void on();  void play(String movie);    void off(); }
a.  Write a HomeTheaterFacade class with a constructor and a watchMovie(String movie) method that
dims the lights to 10%, turns on the projector in wide-screen mode, turns on the ampliﬁer at volume 5, and
plays the movie. [3 marks]
b.  Which design principle does the Facade pattern help us follow? Explain in one sentence. [1 mark]
Page 11

SWE 316 Practice Final Exam (Term 251)
Question 11. Command Pattern
[6 marks]
A smart-home remote control has several slots and one Undo button. Consider the following code:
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
a.  Write the LightOﬀCommand class. [2 marks]
b.  Write the RemoteControl class. It stores a command for each slot and remembers the last command
executed. It needs setCommand(int slot, Command c), buttonPressed(int slot) and undoButtonPressed().
[3 marks]
c.  In this design, RemoteControl is the ______________ and Light is the ______________. [1 mark]
Page 12

SWE 316 Practice Final Exam (Term 251)
Question 12. Template Method
[5 marks]
Consider the following code:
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
a.  The template method is:
1-  writeData
2-  export
3-  includeHeader
4-  openFile
b.  The hook is:
1-  writeHeader
2-  includeHeader
3-  closeFile
4-  export
c.  A subclass that does NOT
want a header should:
1-  override export
2-  override includeHeader to
return false
3-  leave writeHeader
unimplemented
4-  override openFile
[a, b, c: 1 mark each]
d.  What is printed by new CsvExporter().export("items.csv"); [2 marks]
- - - - - - - - - - - - - - - END OF EXAM - - - - - - - - - - - - - - -
Page 13