/* SWE 316 Chapter 11: State Pattern. Slides and LESSON (docs/BRIEF-NEW-CHAPTER.md sections 5.2 and 5.3).
   Source: Lecture-11 - State Design Pattern (27 slides, Gumball machine from Head First Design Patterns). Slide ids are stable. */
var LESSON={name:'State Pattern',
  sections:['Start','The problem','One class per state','Watch it run','Easy and hard changes','The pattern','State or Strategy','Mixed review'],
  keyPoints:[
   'Intent: <mark>allow an object to alter its behavior when its internal state changes. The object will appear to change its class.</mark>',
   'Roles: <b>Context</b> (GumballMachine), <b>State</b> (the interface), <b>ConcreteState</b> (NoQuarterState, HasQuarterState, SoldState, SoldOutState).',
   'The context delegates every action to its current state: <code>turnCrank() { state.turnCrank(); }</code>. No if/else.',
   'Each state keeps a reference to the machine and makes the transition itself: <code>gumballMachine.setState(<wbr>gumballMachine.getSoldState());</code>',
   'Easy: add a new <b>state</b> (one new class; only states that lead to it change). Difficult: add a new <b>action</b> (the interface changes, so every state class changes).',
   'State vs Strategy: same diagram, different intent. States switch themselves automatically and know their successors; the client picks a strategy, and strategies are independent.'],
  reading:'Lecture 11 slides (State Design Pattern); Head First Design Patterns, Chapter 10'};

function ch11_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
function ch11_tr(a,b){return '<div class="ch11-trace"><span>'+a+'</span><span>'+b+'</span></div>'}
function ch11_here(t){return '<p class="muted"><b>You are here:</b> '+t+'</p>'}
var ch11_SLIDES='Ch11 slides (Lecture-11 - State Design Pattern.pptx)';
var ch11_HQ=['public class HasQuarterState implements State {','    GumballMachine gumballMachine;','','    public HasQuarterState(GumballMachine gumballMachine) {','        this.gumballMachine = gumballMachine;','    }','    public void insertQuarter() {','        System.out.println("You can\'t insert another quarter");','    }','    public void ejectQuarter() {','        System.out.println("Quarter returned");','        gumballMachine.setState(gumballMachine.getNoQuarterState());','    }','    public void turnCrank() {','        System.out.println("You turned...");','        gumballMachine.setState(gumballMachine.getSoldState());','    }','    public void dispense() {','        System.out.println("No gumball dispensed");','    }','}'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 11',h:'State: let the object change its behaviour with its state',hero:true,
 idea:'<p>Imagine you are writing the software for a gumball machine. Turn the crank with no quarter inside and nothing happens; turn it with a quarter inside and a gumball drops. Same action, different result, because the machine is in a different <b>state</b>. The obvious design keeps the state in an int and checks it with if/else in every method. It works, until someone asks for one new state and you have to edit every method.</p><p>This chapter shows the cure: give each state its own class and let the machine hand every action to whichever state object is current. The client just writes <code>machine.insertQuarter()</code> or <code>machine.turnCrank()</code>; the state object does the work and picks the next state.</p><p><b>After this chapter you can</b> write HasQuarterState, trace a purchase message by message, add WinnerState, explain why a new state is easy but a new action is hard, and tell State from Strategy.</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'A gumball machine with four moods',
 idea:'<p>Think of the machine as having four moods: No Quarter, Has Quarter, Gumball Sold and Out of Gumballs. You can insert a quarter, eject it or turn the crank. In each mood an action either does something sensible or politely refuses, and some actions also change the mood.</p><p>The redesign in one breath: the machine becomes the <b>Context</b> (the object clients talk to). Each mood becomes its own class, a <b>ConcreteState</b>, and all of them implement one <b>State</b> interface so the machine can treat them alike. The machine keeps one reference to the current state object and forwards every action to it. That object prints the right message and, when needed, swaps in the next state.</p>',
 b:'<div id="ch11-journey"></div>',after:'ch11_journey',
 key:'The machine holds one current state object and forwards every action to it; each state class does its own work and picks the next state.'},

/* ===================== 1 The problem ===================== */
{id:'if-chain',s:1,t:'The problem',h:'First attempt: an int and an if-chain',
 idea:ch11_here('before the pattern: the design most of us propose first.')+'<p>Start with what most of us would write first: one class, an <code>int</code> for the state (<code>SOLD_OUT = 0</code>, <code>NO_QUARTER = 1</code>, <code>HAS_QUARTER = 2</code>, <code>SOLD = 3</code>), and in every action a chain of ifs that asks which state we are in. In insertQuarter(), lines 2, 4, 6 and 8 test each state, the branches hold the behaviour, and line 9 changes the state.</p>',
 b:ch11_code(['public void insertQuarter() {','    if (state == HAS_QUARTER) {','        System.out.println("You can\'t insert another quarter");','    } else if (state == SOLD_OUT) {','        System.out.println("You can\'t insert a quarter, the machine is sold out");','    } else if (state == SOLD) {','        System.out.println("Please wait, we\'re already giving you a gumball");','    } else if (state == NO_QUARTER) {','        state = HAS_QUARTER;','        System.out.println("You inserted a quarter");','    }','}'],[8]),
 ex:'<p>ejectQuarter(), turnCrank() and dispense() repeat the same four-way chain. It looks clean enough, so what is wrong with it? Ask for one small change and the cracks show.</p>',
 key:'The first attempt stores the state in an int and repeats an if (state == ...) chain in every action method.'},

{id:'what-went-wrong',s:1,t:'The problem',h:'Why the if/else design breaks',
 idea:'<p>Now the owner wants a promotion: one customer in ten wins a free extra gumball. Adding a WINNER constant is easy, but <b>every</b> method needs a new branch, and turnCrank() must roll the dice first. Four things have gone wrong:</p><ol><li><b>Duplicated conditionals</b>: every action repeats the same chain.</li><li><b>Not closed for modification</b>: a new state edits every method (it breaks the Open-Closed Principle).</li><li><b>Low cohesion</b>: one state\'s behaviour is scattered over four methods.</li><li><b>Hidden transitions</b>: <code>state = HAS_QUARTER</code> is buried inside branches.</li></ol><p>All four share one cause: what varies (each action\'s behaviour per state) is tangled into the methods. So <b>encapsulate what varies</b>: give each state its own class.</p>',
 b:ch11_code(['final static int SOLD_OUT = 0;','final static int NO_QUARTER = 1;','final static int HAS_QUARTER = 2;','final static int SOLD = 3;','// + final static int WINNER = 4;','','public void insertQuarter() { /* + WINNER branch */ }','public void ejectQuarter()  { /* + WINNER branch */ }','public void turnCrank()     { /* winner? WINNER : SOLD */ }','public void dispense()      { /* + WINNER branch */ }'],[4,8]),
 key:'If/else on a state field duplicates conditionals, breaks Open-Closed, scatters behaviour and hides transitions; encapsulate what varies.'},

{id:'check-problem',s:1,t:'Check · The problem',h:'Which principle breaks?',
 q:'In the if/else Gumball machine, a new WINNER state forces a new branch in insertQuarter(), ejectQuarter(), turnCrank() and dispense(). Which design principle does this violate?',
 o:['Open-Closed Principle','Single instance (Singleton)','Liskov Substitution Principle','None; this is the State pattern'],
 a:0,why:'every new state edits existing methods, so the class is not closed for modification (low cohesion too).',
 whyNot:{1:'Singleton is a pattern about one instance, not a principle about change.',2:'There is no subclassing in the if/else version.',3:'State removes exactly these chains.'},
 hint:'Open for extension, closed for ...',src:'Generated: '+ch11_SLIDES+', slides 6, 7 and 24'},

/* ===================== 2 One class per state ===================== */
{id:'class-diagram',s:2,t:'One class per state',h:'The machine delegates to a State',
 idea:ch11_here('the redesign: one class per state.')+'<p>Here is the redesign. A <code>State</code> interface declares the four actions. Each state class implements all four and keeps a reference to the machine, because it will need it whenever it has to change the machine\'s state. <code>GumballMachine</code> holds one <code>state</code> field and simply forwards: <code>turnCrank() { state.turnCrank(); }</code>. No conditionals are left.</p>',
 b:'<div id="ch11-uml"></div>',after:'ch11_uml',
 key:'GumballMachine has a State; four classes implement State and each keeps a gumballMachine reference.'},

{id:'no-quarter',s:2,t:'One class per state',h:'NoQuarterState: one valid action',
 idea:'<p>Read the smallest state first. It implements all four actions and keeps the machine (lines 1 and 2). Only <code>insertQuarter()</code> makes sense with no quarter inside, so it prints and moves the machine to HasQuarterState (lines 9 and 10). The other three just print a polite refusal. Notice what is missing: no if, because the object itself already is the state.</p>',
 b:ch11_code(['public class NoQuarterState implements State {','    GumballMachine gumballMachine;','','    public NoQuarterState(GumballMachine gumballMachine) {','        this.gumballMachine = gumballMachine;','    }','','    public void insertQuarter() {','        System.out.println("You inserted a quarter");','        gumballMachine.setState(gumballMachine.getHasQuarterState());','    }','    public void ejectQuarter() {','        System.out.println("You haven\'t inserted a quarter");','    }','    public void turnCrank() {','        System.out.println("You turned, but there\'s no quarter");','    }','    public void dispense() {','        System.out.println("You need to pay first");','    }','}'],[1,9]),
 key:'NoQuarterState stores the machine, and only insertQuarter() changes the state: setState(getHasQuarterState()).'},

{id:'has-quarter',s:2,t:'One class per state',h:'HasQuarterState: the exam class',
 idea:'<p>Same shape, one more valid action. With a quarter inside you can eject it, which sends the machine back to NoQuarterState (line 12), or turn the crank, which sends it to SoldState (line 16). Inserting a second quarter and dispensing just print a refusal. This class is a favourite exam question, usually with the field, the constructor body and both setState lines blanked out.</p><p>Each transition lives inside the state that triggers it: <code>setState(...)</code> replaces the old <code>state = 2</code>.</p>',
 b:ch11_code(ch11_HQ,[1,4,11,15]),
 ex:'<p>Every transition line has the same pattern: <code>gumballMachine.setState(<wbr>gumballMachine.get<i>Next</i>State());</code> The state asks the machine for the next state object through a getter, then hands it straight back to <code>setState</code>.</p>',
 key:'HasQuarterState: ejectQuarter() goes to getNoQuarterState() and turnCrank() goes to getSoldState(), both through gumballMachine.setState(...).'},

{id:'check-hasquarter',s:2,t:'Check · HasQuarterState',h:'Complete ejectQuarter()',
 q:'<pre class="code">public void ejectQuarter() {\n    System.out.println("Quarter returned");\n    ____\n}</pre>Which line fills the blank in HasQuarterState?',
 o:['<code>gumballMachine<br>.setState(gumballMachine<br>.getNoQuarterState());</code>','<code>state = NO_QUARTER;</code>','<code>gumballMachine<br>.setState(gumballMachine<br>.getSoldState());</code>','setState(<wbr>new NoQuarterState());'],
 a:0,why:'the quarter is returned, so the machine goes back to No Quarter, through the machine\'s setter and getter.',
 whyNot:{1:'That is the old int design; HasQuarterState has no state field.',2:'Sold is the result of turnCrank(), not eject.',3:'HasQuarterState has no setState of its own, and the machine reuses its one NoQuarterState object.'},
 hint:'Ejecting gives the quarter back.',src:'Past exam: P24 (b); '+ch11_SLIDES+', slide 12'},

{id:'sold-states',s:2,t:'One class per state',h:'SoldState dispenses, SoldOutState refuses',
 idea:'<p><b>SoldState</b> is where the gumball finally comes out. <code>dispense()</code> releases a ball, then looks at the count to choose the next state: back to NoQuarterState if gumballs remain, otherwise to SoldOutState. <b>SoldOutState</b> is a dead end until someone refills the machine, so every action just refuses with a message such as "You can\'t insert a quarter, the machine is sold out".</p>',
 b:ch11_code(['public class SoldState implements State {','    // constructor and field as before','    public void insertQuarter() { System.out.println("Please wait..."); }','    public void ejectQuarter()  { System.out.println("Sorry, already turned"); }','    public void turnCrank()     { System.out.println("Turning twice won\'t help"); }','','    public void dispense() {','        gumballMachine.releaseBall();','        if (gumballMachine.getCount() > 0) {','            gumballMachine.setState(gumballMachine.getNoQuarterState());','        } else {','            System.out.println("Oops, out of gumballs!");','            gumballMachine.setState(gumballMachine.getSoldOutState());','        }','    }','}'],[7,9,12]),
 key:'SoldState.dispense() releases a ball, then goes to NoQuarterState if count > 0, else SoldOutState; SoldOutState only refuses.'},

{id:'context-code',s:2,t:'One class per state',h:'The machine only delegates',
 idea:'<p>Finally the machine itself. Lines 7 to 10 create one object per state, once, and give each of them <code>this</code> so they can find the machine. The actions on lines 15 to 17 are one-liners that only delegate. <code>turnCrank()</code> also calls <code>dispense()</code> afterwards, because dispensing is an internal step the customer never asks for. Lines 20 to 26 are the small API the states use to change state and release a gumball.</p>',
 b:ch11_code(['public class GumballMachine {','    State soldOutState, noQuarterState, hasQuarterState, soldState;','    State state;','    int count = 0;','','    public GumballMachine(int numberGumballs) {','        soldOutState    = new SoldOutState(this);','        noQuarterState  = new NoQuarterState(this);','        hasQuarterState = new HasQuarterState(this);','        soldState       = new SoldState(this);','        count = numberGumballs;','        state = (count > 0) ? noQuarterState : soldOutState;','    }','    // actions: delegate to the current state','    public void insertQuarter() { state.insertQuarter(); }','    public void ejectQuarter()  { state.ejectQuarter(); }','    public void turnCrank()     { state.turnCrank(); state.dispense(); }','','    // used by the states','    void setState(State state) { this.state = state; }','    void releaseBall() {','        System.out.println("A gumball comes rolling out the slot...");','        if (count > 0) count--;','    }','    int getCount() { return count; }','    State getNoQuarterState() { return noQuarterState; }','    // ... getHasQuarterState(), getSoldState(), getSoldOutState()','}'],[14,15,16]),
 key:'GumballMachine creates one object per state with this, delegates every action to state, and offers setState(), releaseBall(), getCount() and the getters for the states.'},

/* ===================== 3 Watch it run ===================== */
{id:'run-machine',s:3,t:'Watch it run',h:'Drive the machine yourself',
 idea:ch11_here('the classes are written; now watch them work together.')+'<p>The classes are written; now put them to work. Call actions in any order. Each call goes to whichever state object is current, which prints its message and may swap the machine to another state. Try turning the crank before inserting a quarter, or keep buying until the machine runs dry.</p>',
 b:'<div id="ch11-run"></div>',after:'ch11_run',
 key:'The same call gives a different result in each state, because a different state object handles it.'},

{id:'trace',s:3,t:'Watch it run',h:'Trace a purchase, message by message',
 idea:'<p>Insert a quarter, then turn the crank, and watch who does what. Step through the three groups of messages.</p>',
 b:'<div id="ch11-seq"></div><div id="ch11-trace"></div>',after:'ch11_seq',
 steps:[
  {show:ch11_tr('<code>1-3 insertQuarter()</code>','client to machine, machine to <b>NoQuarterState</b>, which calls <code>setState(hasQuarterState)</code>.'),why:'The state object, not the machine, decides the next state.'},
  {show:ch11_tr('<code>4-6 turnCrank()</code>','machine forwards to <b>HasQuarterState</b>, which calls <code>setState(soldState)</code>.'),why:'Same method name on the machine; a different object answers it.'},
  {show:ch11_tr('<code>7-9 dispense()</code>','machine calls <code>dispense()</code> on <b>SoldState</b>, which calls <code>releaseBall()</code> and <code>setState(noQuarterState)</code>.'),why:'The client never talked to a state object; it only called GumballMachine.'}],
 key:'The client talks only to GumballMachine; the state objects make every transition (messages 3, 6 and 9).'},

{id:'check-trace',s:3,t:'Check · Trace',h:'Who handles the call?',
 q:'The machine is in HasQuarterState. The client calls <code>machine.turnCrank()</code>. Which object prints "You turned..." and changes the state?',
 o:['HasQuarterState','GumballMachine','The client','SoldState'],
 a:0,why:'The machine forwards turnCrank() to its current state, HasQuarterState, which prints and calls setState(getSoldState()).',
 whyNot:{1:'The machine only delegates: state.turnCrank().',2:'Clients never handle state objects.',3:'SoldState becomes current only after the transition; it then handles dispense().'},
 hint:'Which state is current when the call arrives?',src:'Generated: '+ch11_SLIDES+', slides 14 and 16'},

/* ===================== 4 Easy and hard changes ===================== */
{id:'winner',s:4,t:'Easy and hard changes',h:'Adding a new state: WinnerState',
 idea:ch11_here('the payoff: the earlier change request, done the State way.')+'<p>Now the redesign pays off: the one-in-ten promotion that was painful before takes three edits. A new class, WinnerState. One changed method, <code>HasQuarterState.turnCrank()</code>, because that is the only state that leads to Winner. And a <code>winnerState</code> field with a getter in GumballMachine.</p><p>That is not zero change, but it stays local, and the other states are untouched.</p>',
 b:'<div id="ch11-winner"></div>',after:'ch11_winner',
 classes:[
  {k:'1 New class: WinnerState',show:ch11_code(['public class WinnerState implements State {','    // constructor, insertQuarter(), ejectQuarter() and turnCrank():','    //    same messages as SoldState','    public void dispense() {','        System.out.println("YOU\'RE A WINNER! Two gumballs for one quarter");','        gumballMachine.releaseBall();','        gumballMachine.releaseBall();','        if (gumballMachine.getCount() > 0)','            gumballMachine.setState(gumballMachine.getNoQuarterState());','        else','            gumballMachine.setState(gumballMachine.getSoldOutState());','    }','}'],[5,6]),why:'Two releaseBall() calls: two gumballs for one quarter.'},
  {k:'2 Changed: HasQuarterState.turnCrank()',show:ch11_code(['public void turnCrank() {','    System.out.println("You turned...");','    int winner = random.nextInt(10);','    if (winner == 0 &amp;&amp; gumballMachine.getCount() &gt; 1)','        gumballMachine.setState(gumballMachine.getWinnerState());','    else','        gumballMachine.setState(gumballMachine.getSoldState());','}'],[2,3,4]),why:'1 in 10 chance, and only if at least 2 gumballs are left.'},
  {k:'3 Changed: GumballMachine',show:ch11_code(['State winnerState;                       // new field','winnerState = new WinnerState(this);     // in the constructor','State getWinnerState() { return winnerState; }'],[0,1,2]),why:'A field and a getter. NoQuarterState, SoldState and SoldOutState do not change.'}],
 key:'WinnerState = one new class, one changed method (HasQuarterState.turnCrank()) and one new field plus getter in GumballMachine.'},

{id:'easy-hard',s:4,t:'Easy and hard changes',h:'New state easy, new action hard',
 idea:'<p>The redesign made one kind of change cheap and another expensive, and you should be able to name both. Switch between the two change requests below and count the thick boxes, the classes that must be edited.</p>',
 b:'<div id="ch11-change"></div>',after:'ch11_change',
 ex:'<p><b>Easy:</b> adding a new state. It is one new class, and only the states that lead to it change (changing a transition is easy too: one line in one state). <b>Difficult:</b> adding a new action. The State interface gains a method, so every concrete state must implement it. Think of states as rows and actions as columns: new rows are cheap, new columns touch every row.</p><p>A change that is a new action <b>and</b> a new state at once (for example an archive action) touches everything: the State interface, every state class, the Context (its method, field and getter) and the new state class all change.</p>',
 key:'Easy: add a new state. Difficult: add a new action (method), since every state class must implement it.'},

{id:'check-maint',s:4,t:'Check · Maintenance',h:'Which change is hard?',
 q:'The following maintenance scenario <b>cannot</b> be achieved easily in the State design pattern:',
 o:['Add new state','Add new function (behavior)','Transiting (changing) from one state to another','None of the above'],
 a:1,why:'A new function joins the State interface, so every concrete state class must be edited.',
 whyNot:{0:'A new state is one new class plus edits in the states that lead to it.',2:'A transition is one setState(...) line in one state.',3:'B is the hard one.'},
 hint:'What happens to the interface?',src:'Past exam: P23 (c)'},

/* ===================== 5 The pattern ===================== */
{id:'intent',s:5,t:'The pattern',h:'The intent, word for word',
 idea:ch11_here('the formal definition of what you just built.')+'<div class="def"><b>State intent.</b> <mark>Allow an object to alter its behavior when its internal state changes. The object will appear to change its class.</mark> Also known as: <b>Objects for States</b>.</div><p>The odd phrase is "appear to change its class". The call <code>machine.turnCrank()</code> is identical every time, yet it behaves three different ways. Pick a state and see.</p>',
 b:'<div id="ch11-appear"></div>',after:'ch11_appear',
 classes:[
  {k:'NoQuarterState',show:'<pre class="code" data-lang="plain">machine.turnCrank()\n  "You turned, but there\'s no quarter"</pre>',why:'Nothing happens to the machine.'},
  {k:'HasQuarterState',show:'<pre class="code" data-lang="plain">machine.turnCrank()\n  "You turned..."  then a gumball rolls out</pre>',why:'Goes to SoldState, which dispenses.'},
  {k:'SoldOutState',show:'<pre class="code" data-lang="plain">machine.turnCrank()\n  "You turned, but there are no gumballs"</pre>',why:'A dead end until refilled.'}],
 ex:'<p>To the client it looks as if the machine became a different class. In fact it simply delegated to a different state object.</p>',
 key:'Intent: allow an object to alter its behavior when its internal state changes; the object will appear to change its class.'},

{id:'roles',s:5,t:'The pattern',h:'Who does what',
 idea:'<p>The pattern gives each part a general name; the Gumball machine fills every role.</p><table class="plain"><tr><th>Role</th><th>Gumball</th><th>Duty</th></tr><tr><td><b>Context</b></td><td>GumballMachine</td><td>The interface clients use; holds the current ConcreteState.</td></tr><tr><td><b>State</b></td><td>State (interface)</td><td>Behaviour that differs per state.</td></tr><tr><td><b>ConcreteState</b></td><td>NoQuarterState, HasQuarterState, SoldState, SoldOutState</td><td>Behaviour of one state.</td></tr><tr><td>request() / handle()</td><td>turnCrank() / state.turnCrank()</td><td>The context forwards.</td></tr></table><p>The Context forwards state-specific requests to its current ConcreteState. A state often needs the Context back, so it either receives it on each call, <code>handle(context)</code> as in the classic book, or stores a reference, as our states do. Clients talk only to the Context. Either side may decide the next state; here the states do, by calling <code>setState()</code>.</p>',
 key:'Context = GumballMachine, State = interface, ConcreteState = the four state classes; the states hold the machine and choose the next state.'},

{id:'csharp',s:5,t:'The pattern',h:'The GoF version: pass the context',
 idea:'<p>The classic version of the pattern (written in C#) does not store the context inside each state. Instead the context passes itself on every call: <code>Handle(Context context)</code>. Each state sets the next one, so four requests toggle between A and B.</p>',
 b:'<div id="ch11-csharp"></div>',after:'ch11_csharp',
 classes:[
  {k:'State, ConcreteStateA, ConcreteStateB',show:ch11_code(['abstract class State {','    public abstract void Handle(Context context);','}','class ConcreteStateA : State {','    public override void Handle(Context context) {','        context.State = new ConcreteStateB();','    }','}','class ConcreteStateB : State {','    public override void Handle(Context context) {','        context.State = new ConcreteStateA();','    }','}'],[5,10]),why:'Each state names its successor.'},
  {k:'Context',show:ch11_code(['class Context {','    private State _state;','    public Context(State state) { this.State = state; }','    public State State {','        get { return _state; }','        set { _state = value;','              Console.WriteLine("State: " + _state.GetType().Name); }','    }','    public void Request() { _state.Handle(this); }','}'],[8]),why:'Request() delegates and passes itself.'},
  {k:'Main and output',show:ch11_code(['Context c = new Context(new ConcreteStateA());','c.Request(); c.Request(); c.Request(); c.Request();'])+'<pre class="code" data-lang="plain">State: ConcreteStateA\nState: ConcreteStateB\nState: ConcreteStateA\nState: ConcreteStateB\nState: ConcreteStateA</pre>',why:'Five lines: one from the constructor, then one per Request().'}],
 key:'GoF passes the context into Handle(context); the Gumball states store a gumballMachine reference instead. Both let a state change the context\'s state.'},

{id:'structure-check',s:5,t:'Check · Roles',h:'Why does a state hold the machine?',
 q:'[State Pattern] The concrete state has a reference to the context to:',
 o:['Allow the context to call methods in the state','Allow the state to call methods in the context','Avoid the repetitive if statements','None of the above'],
 a:1,why:'So the state can call gumballMachine.setState(...) and read shared data such as getCount().',
 whyNot:{0:'The context reaches the state through its own state field.',2:'Polymorphism removes the ifs; the back reference is for calling the context.',3:'B is right.'},
 hint:'Who calls setState()?',src:'Final exam P23 (b)'},

{id:'apply-consequences',s:5,t:'The pattern',h:'When to use it, and its price',
 idea:'<p>When should you reach for State? When an object\'s behaviour depends on its state and must change at run-time, or when several operations carry big, same-shaped conditionals on that state. The smell is <code>if (state == ...)</code> or <code>switch (state)</code> repeated across many methods. It is not free:</p><table class="plain"><tr><th>Benefits</th><th>Liabilities</th></tr><tr><td>Localizes state-specific behaviour</td><td>More classes (one per state + interface)</td></tr><tr><td>Makes transitions explicit (setState)</td><td>States know their successors (coupling)</td></tr><tr><td>Easier to add states (closer to OCP)</td><td>Weaker encapsulation: Context exposes setState() and getters</td></tr><tr><td>Removes big conditionals</td><td>Every state implements every action, e.g. dispense() in NoQuarterState</td></tr><tr><td>State objects can be shared (if no per-context data)</td><td>Can be overkill for few states that rarely change</td></tr></table>',
 key:'Use State for repeated state conditionals; it localizes behaviour and makes transitions explicit, at the price of more classes, coupled states and weaker encapsulation.'},

/* ===================== 6 State or Strategy ===================== */
{id:'vs-strategy',s:6,t:'State or Strategy',h:'Same diagram, different intent',
 idea:'<p>State and Strategy draw the same class diagram, so the difference is not structure but intent: who switches, and why.</p><table class="plain"><tr><th></th><th>State</th><th>Strategy</th></tr><tr><td>Intent</td><td>Change behaviour when internal state changes</td><td>Choose one of several interchangeable algorithms</td></tr><tr><td>Who switches?</td><td>The states / context, <b>automatically</b>, as actions happen</td><td>The <b>client</b>, usually once, at configuration time</td></tr><tr><td>Know each other?</td><td><b>Yes</b>, a state names its successor</td><td><b>No</b>, strategies are independent</td></tr><tr><td>Example</td><td>Gumball states</td><td>Sorting algorithms, payment methods</td></tr></table>',
 b:'<div id="ch11-vs"></div>',after:'ch11_vs',
 key:'State and Strategy share a class diagram; State switches itself and states know their successors, Strategy is chosen by the client and strategies are independent.'},

{id:'check-vs',s:6,t:'Check · State or Strategy',h:'Spot the difference',
 q:'Which statement is true?',
 o:['In State, the concrete classes switch the context to each other; in Strategy, the client picks the algorithm.','In State, the client decides which ConcreteState the Context uses.','In Strategy, each concrete strategy holds the context so it can call setState().','State and Strategy have different class diagrams.'],
 a:0,why:'states switch automatically and know their successors; strategies are chosen by the client and independent.',
 whyNot:{1:'False. The states or the context make transitions.',2:'That describes State; a strategy needs no back reference (past quiz S1 (a)).',3:'same class diagram, different intent.'},
 hint:'Who switches, and do they know each other?',src:'Generated: '+ch11_SLIDES+', slides 23 and 24'},

{id:'summary',s:6,t:'State or Strategy',h:'Summary on one screen',
 idea:'<table class="plain"><tr><td>Intent</td><td>Allow an object to alter its behavior when its internal state changes. The object will appear to change its class.</td></tr>'+
  '<tr><td>Roles</td><td>Context (GumballMachine), State (interface), ConcreteState (NoQuarter, HasQuarter, Sold, SoldOut)</td></tr>'+
  '<tr><td>Context</td><td><code>turnCrank() { state.turnCrank(); }</code>: delegate, no if/else</td></tr>'+
  '<tr><td>Transition</td><td><code>gumballMachine.setState(<wbr>gumballMachine.getSoldState());</code> inside the state</td></tr>'+
  '<tr><td>State fields</td><td><code>GumballMachine gumballMachine;</code> set in the constructor</td></tr>'+
  '<tr><td>Easy</td><td>add a new state (WinnerState: 1 class, 1 changed method, 1 getter)</td></tr>'+
  '<tr><td>Hard</td><td>add a new action: every state class changes</td></tr>'+
  '<tr><td>vs Strategy</td><td>same diagram; State switches itself, Strategy is chosen by the client</td></tr></table>',
 key:'Delegate to the current state; states hold the machine and call setState(get...State()); new state easy, new action hard.'},

/* ===================== 7 Mixed review ===================== */
{id:'check-mixed-a',s:7,t:'Check · Mixed review',h:'One swapped word',
 q:'Which statement about the Gumball State design is true?',
 o:['Each state decides the next state by calling setState(...) on the machine.','The GumballMachine uses if statements to check its state before each action.','All transition logic must reside in the GumballMachine class.','Adding WinnerState required no change to any existing class.'],
 a:0,why:'in our design the states decide, by calling setState().',
 whyNot:{1:'That is the first attempt; the State version only delegates (past quiz P21 (a)).',2:'Past quiz P21 (b): false; the logic is spread over the states.',3:'HasQuarterState.turnCrank() and GumballMachine changed.'},
 hint:'Watch for "all", "must" and "no change".',src:'Generated: written for this deck from past quiz P21 and '+ch11_SLIDES+', slide 17'},

{id:'check-mixed-b',s:7,t:'Check · Mixed review',h:'Which classes changed for Winner?',
 q:'Adding WinnerState required changing which existing classes?',
 o:['HasQuarterState and GumballMachine','Every state class and the State interface','Only the State interface','NoQuarterState and SoldOutState'],
 a:0,why:'HasQuarterState (it leads to Winner) and GumballMachine (new field and getter).',
 whyNot:{1:'That is what a new action needs, not a new state.',2:'The interface does not change: WinnerState implements the same four actions.',3:'These states never lead to Winner.'},
 hint:'Which state moves into Winner?',src:'Generated: '+ch11_SLIDES+', slides 17 and 24'},

{id:'concept-index',s:7,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>The if/else version and what is wrong</td><td>Why the if/else design breaks</td></tr>'+
  '<tr><td>Class diagram (machine, State, four states)</td><td>The machine delegates to a State</td></tr>'+
  '<tr><td>NoQuarterState code</td><td>NoQuarterState: one valid action</td></tr>'+
  '<tr><td>HasQuarterState code (exam)</td><td>HasQuarterState: the exam class</td></tr>'+
  '<tr><td>SoldState, SoldOutState</td><td>SoldState dispenses, SoldOutState refuses</td></tr>'+
  '<tr><td>GumballMachine (Context) code</td><td>The machine only delegates</td></tr>'+
  '<tr><td>Message trace</td><td>Trace a purchase, message by message</td></tr>'+
  '<tr><td>Adding WinnerState</td><td>Adding a new state: WinnerState</td></tr>'+
  '<tr><td>Easy vs difficult maintenance</td><td>New state easy, new action hard</td></tr>'+
  '<tr><td>Intent (exact words)</td><td>The intent, word for word</td></tr>'+
  '<tr><td>Roles, participants, collaborations</td><td>Who does what</td></tr>'+
  '<tr><td>Applicability, consequences</td><td>When to use it, and its price</td></tr>'+
  '<tr><td>State vs Strategy</td><td>Same diagram, different intent</td></tr>'+
  '<tr><td>Quick revision</td><td>Summary on one screen</td></tr></table>'},


/* ---- exam questions as checks ---- */
{id:'check-past-p23b',s:7,t:'Check · Mixed review',h:"Why the state holds the context",
 q:"[State Pattern] The concrete state has a reference to the context to:",
 o:["Allow the context to call methods in the state", "Allow the state to call methods in the context", "Avoid the repetitive if statements", "None of the above"],
 a:1,why:"So the state can call gumballMachine.setState(...) and read shared data.",
 whyNot:{"0": "The context reaches the state through its own state field.", "2": "That is the effect of the pattern, not the purpose of the reference.", "3": "B is correct."},
 hint:"Who needs to call setState?",src:"Past exam: P23 (b), Final Term 232"},
{id:'check-past-p21b',s:7,t:'Check · Mixed review',h:'True or false',
 q:"[State Pattern] In the State pattern, all state transition logic should reside in the GumballMachine class.",
 o:['True','False'],
 a:1,why:"Each state decides the next state itself, by calling gumballMachine.setState(...).",
 whyNot:{0:"The transition logic is spread across the state classes."},
 hint:"Who calls setState?",src:"Past exam: P21 (b), Quiz 2 Term 251"},

{id:'finish',s:7,t:'Finish',finish:true}
);
