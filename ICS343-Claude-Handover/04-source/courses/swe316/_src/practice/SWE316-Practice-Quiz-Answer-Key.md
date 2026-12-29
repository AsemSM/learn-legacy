# SWE316 Practice Quiz Answer Key.pdf

Practice Quiz – Observer, Facade, Command & Template Method – Answer Key
SWE 316, Term 251. Other correct wordings get full marks.
1. True / False [8 marks]
a b c d e f g h
F T T T F F T F
a: the subject only knows the Observer interface, which keeps them loosely coupled. e: a facade simpliﬁes
access but does not hide the subsystem. f: converting one interface into another is the Adapter pattern; a
facade simpliﬁes a set of interfaces. h: the parent’s template method controls the order and calls the
subclasses’ steps (Hollywood Principle: “don’t call us, we’ll call you”).
2. Multiple choice [3 marks]
a b c
2 update() 1 the invoker from the receiver 2 Hollywood Principle
3. Observer [5 marks]
a- [2]
Line Issue Fix
8 removeObserver() adds the observer again instead
of removing it. channels.remove(o);
16 setNews() changes the state but never notiﬁes the
observers.
Add notifyObservers(); after
line 16
b- [2] In the pull model the subject sends itself; each observer then asks for the data it needs (and
notifyObservers() now calls o.update(this)):
interface Observer {
    void update(Subject s);
}
class SmsChannel implements Observer {
    public void update(Subject s) {
        String news = ((NewsAgency) s).getNews();
        System.out.println("SMS: " + news);
    }
}
c- [1] When only a few of the observers actually need to react to a change, notifying all of them on every
update wastes resources (time and processing). Other accepted answers: notiﬁcation order is not guaranteed;
frequent changes can ﬂood the observers with updates.

4. Command [6 marks]
a- [2]
private TV tv;          // line 11
this.tv = tv;           // line 13
tv.on();                // line 16
tv.off();               // line 19  (undo = the opposite action)
b- [1] Receiver. The TV does the real work when the command executes.
c- [3] Store the commands [1], execute all of them in order [1], undo in reverse order [1]:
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
5. Facade [2 marks]
a- Least Knowledge. The client talks to three subsystem classes (Inventory, Payment, Shipping) and has to
know their methods and the order to call them, so it is tightly coupled to the subsystem.
b- Put the steps in one facade method; the client talks only to the facade:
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

6. Template Method [3 marks]
a- [½] 3 showScore. It has a default implementation that a subclass may override.
b- [½] Chess doesn’t override showScore(), so no score is printed:
Setting up board
Playing chess
Checkmate!
c- [2] Implement the three abstract steps [1] and override the hook to return true [1]:
class Football extends Game {
    void initialize() { System.out.println("Teams on the field"); }
    void startPlay()  { System.out.println("Kick-off"); }
    void endPlay()    { System.out.println("Final whistle"); }
    boolean showScore() { return true; }      // override the hook
}