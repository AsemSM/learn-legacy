# SWE316 Practice Quiz Observer Facade Command Template.pdf

King Fahd University of Petroleum and Minerals
Information and Computer Science Department
SWE 316: Software Design & Construction (3-0-3) – Term 251
Practice Quiz – Observer, Facade, Command & Template Method
Material: Lecture-13 - Observer Design Pattern
Lecture-14 - Facade Design Pattern
Lecture-15 - Command Design Pattern
Lecture-16 - Template Method
Name: Student ID: Section #
Sec 01: 8:00 – 8:50
Sec 02: 9:00 – 9:50
1.  Classify the following statements as True [T] and False [F] [8 marks]
a) [Observer Pattern] The subject must know the concrete class of each observer in order
to notify it.
b) [Observer Pattern] Observers can be added or removed at runtime without changing the
subject’s code.
c) [Command Pattern] A macro command can execute a list of other commands with a
single call to execute().
d) [Command Pattern] A concrete command holds a reference to its receiver and calls the
receiver’s methods inside execute().
e) [Facade Pattern] Once a facade is added, clients can no longer call the subsystem classes
directly.
f) [Facade Pattern] The Facade pattern converts the interface of one class into another
interface that the client expects.
g) [Template Method] A hook is a method in the abstract class with an empty or default
implementation that subclasses may override.
h) [Template Method] Subclasses call the template method of the parent class in order to
control the order of the algorithm’s steps.
2.  Choose the correct answer [3 marks]
a.  In the Observer pattern, the
subject informs each observer
by calling its:
1-  notify()
2-  update()
3-  register()
4-  execute()
b.  The Command pattern
mainly decouples:
1-  the invoker from the
receiver
2-  the subject from its
observers
3-  the client from a
subsystem
4-  a subclass from its parent
c.  The Template Method
pattern is based on the:
1-  Principle of Least
Knowledge
2-  Hollywood Principle
3-  Single Responsibility
Principle
4-  none of the above
27
Serial #
Continue →

3.  [Observer Pattern] Consider the following code [5 marks]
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
a-  Identify two mistakes in the above code. Specify the line number, issue, and ﬁx the code. [2 marks]
1 Line #
Issue & Code Fix
2 Line #
Issue & Code Fix
b-  The code above uses the push model. Rewrite the Observer interface and the SmsChannel class so
that they use the pull model. Assume NewsAgency has a getNews() method. [2 marks]
c-  Mention one situation where using the Observer pattern can be a disadvantage. [1 mark]
Continue →

4.  [Command Pattern] Consider the following code [6 marks]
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
11     
12     public TVOnCommand(TV tv) {
13         
14     }
15     public void execute() {
16         
17     }
18     public void undo() {
19         
20     }
21 }
a-  Complete the missing parts (underlined) of TVOnCommand. [2 marks]
b-  In this design, the TV class plays the role of the: [1 mark]
Invoker Receiver Client Command
c-  Write a MacroCommand class that runs a group of commands with a single call to execute(), and
undoes all of them in reverse order when undo() is called. [3 marks]
Continue →

5.  [Facade Pattern] Consider the following client code [2 marks]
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
a-  This client violates the following principle:
Single Responsibility Least Knowledge Hollywood Principle
b-  Justify your choice, then show how a facade ﬁxes it: write the facade method and the new client call (a
selection without justiﬁcation gains zero grade).
Continue →

6.  [Template Method] Consider the following code [3 marks]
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
a-  The hook method is: [½ mark]
1-  play
2-  initialize
3-  showScore
4-  endPlay
b-  What is printed by new Chess().play(); [½ mark]
c-  Write a Football class that extends Game and does print the score at the end of the game. [2 marks]
Good luck.