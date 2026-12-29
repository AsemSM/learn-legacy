# SWE316 Practice Final Answer Key.pdf

SWE 316 Practice Final Exam (Term 251) – Answer Key
Model answers. Other correct designs and wordings should get full marks.
Question 1 – True / False [10 marks]
a b c d e f g h i j
T F T F F T T F F T
b: content coupling is the tightest (worst). d: two threads can both see null and create two objects. e: the client treats
leaves and composites uniformly. h: a facade simpliﬁes access but does not hide the subsystem. i: the invoker only calls
execute(); it does not know the receiver.
Question 2 – Multiple Choice [6 marks]
a b c d e f
2 Command 3 Template Method 1 Facade 4 Data coupling 3 Coincidental 2 one-to-many
Question 3 – Open-Closed Principle [5 marks]
a. [2] To add a Triangle we must modify AreaCalculator (add another else-if, plus new ﬁelds in Shape). The
class is not closed for modiﬁcation: every new shape changes already-tested code and risks breaking it.
b. [3] Make each shape compute its own area behind an abstraction. New shapes are added as new classes;
AreaCalculator never changes.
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
Question 4 – Coupling and Cohesion [4 marks]
a. [2] Control coupling. The caller passes a boolean ﬂag (printMode) that decides which logic runs inside
process(), so the caller must know about process()’s internal behaviour. Fix: split it into two methods,
print(Report) and save(Report), and let the caller call the one it needs.
b. [2] Coincidental cohesion. Reports, tax, e-mail and image resizing are unrelated jobs placed in one class.
Fix: split it into focused classes (ReportService, TaxCalculator, EmailService, ImageService), each with
functional cohesion.

Question 5 – Singleton [5 marks]
a. [3]
Line Issue Fix
2 The instance is public, so anyone can read
or replace it.
private static DatabaseConnection
connection;
4 Public constructor: any class can call new
and make more objects. private DatabaseConnection()
8 Access method is not static, so you need
an object to get the object.
public static DatabaseConnection
getConnection()
b. [2] Both threads can see connection == null and each create an object, so two instances exist. Fix
with any one of: make the method synchronized, use eager instantiation, or use double-checked locking
with a volatile ﬁeld.
private static DatabaseConnection connection;      // option 1
public static synchronized DatabaseConnection getConnection() { ... }
private static final DatabaseConnection connection =  // option 2: eager
        new DatabaseConnection();
public static DatabaseConnection getConnection() { return connection; }
Question 6 – Composite [7 marks]
a. [1] Developer = Leaf, Manager = Composite (Employee = Component).
b. [6] Fields + constructor [1], add/remove [1], getSalary with recursion over the team [2], print with brackets
and recursion [2].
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

Question 7 – State [6 marks]
a. [4] One mark per blank:
Document document;                                   // line 2
this.document = document;                            // line 4
document.setState(document.getPublishedState());     // line 11
document.setState(document.getDraftState());         // line 15
b. [2] Add a new class ArchivedState; add archive() to the State interface, which forces a change in every state
class (Draft, Moderation, Published, Archived); add archive() and an archived-state ﬁeld/getter to Document;
PublishedState.archive() performs the transition. Adding a state alone is easy (one new class), but adding a
new action changes the interface and therefore all existing state classes.
Question 8 – Strategy [6 marks]
a. [3] Context: Navigator, holds a RouteStrategy and has setStrategy() and buildRoute(). Strategy: interface
RouteStrategy with buildRoute(from, to). Concrete strategies: CarStrategy, WalkStrategy, BusStrategy, each
implementing RouteStrategy. Navigator has a composition/association arrow to RouteStrategy; the three
concrete classes have realization arrows (dashed, hollow triangle) to it.
b. [3]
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
Question 9 – Observer [6 marks]
a. [4]
investors.add(o);                    // registerObserver
investors.remove(o);                 // removeObserver
for (Observer o : investors)         // notifyObservers
    o.update(price);
notifyObservers();                   // setPrice
b. [2] Push model. The subject sends the data itself (update(price)) to every observer. For the pull
model, update would receive the subject (update(Subject s) or update(this)) and each observer
would call getPrice() to fetch only what it needs.

Question 10 – Facade [4 marks]
a. [3]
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
b. [1] The Principle of Least Knowledge (talk only to your immediate friends): the client depends on one
facade instead of four subsystem classes, which reduces coupling.
Question 11 – Command [6 marks]
a. [2]
class LightOffCommand implements Command {
    private Light light;
    public LightOffCommand(Light light) { this.light = light; }
    public void execute() { light.off(); }
    public void undo()    { light.on(); }    // undo = the opposite action
}
b. [3]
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
c. [1] RemoteControl = Invoker, Light = Receiver.

Question 12 – Template Method [5 marks]
a b c
2 export 2 includeHeader 2 override includeHeader to return false
d. [2]
Opening items.csv
id,name,price
1,Pen,2.5
Closing file