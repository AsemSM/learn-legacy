/* SWE 316 Chapter 13: Observer Pattern. Slides and LESSON (docs/BRIEF-NEW-CHAPTER.md sections 5.2 and 5.3).
   Source: Lecture-13 - Observer Design Pattern (24 slides, PollData example) and the Lecture 13 Timers handout. Slide ids are stable. */
var LESSON={name:'Observer Pattern',
  sections:['Overview','The problem','Views subscribe','The pattern','Design choices','Wrap-up','Review'],
  keyPoints:[
   'Intent: <mark>define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.</mark> Also known as Dependents, Publish-Subscribe.',
   'Roles: <b>Subject</b> (list + attach, detach, notifyObservers), <b>Observer</b> (update()), <b>ConcreteSubject</b> (PollData), <b>ConcreteObserver</b> (TableView, BarChartView, PieChartView, AlertView).',
   'The <b>client</b> (application class) calls <code>attach</code>/<code>detach</code>; the subject calls <code>notifyObservers()</code> right after its state changes (end of <code>setVotes</code>).',
   'Polling with a timer wastes checks and redraws and shows changes late; Observer updates exactly when the data changes.',
   'A new observer = one new class + one attach line in the client; Subject, Observer, PollData do not change (Open-Closed).',
   'Pull: <code>update()</code> then <code>getA()</code>... (our example). Push: <code>update(data)</code>, wasteful with large data. Pull also comes as <code>update(Subject s)</code>, where the subject sends itself (<code>o.update(this)</code>).',
   'Liabilities: unexpected updates, wasted notifications, harder to follow, forgotten detach (memory), subject must reach observers. A subject that also manages the list has two jobs (SRP).'],
  reading:'Lecture 13 slides (Observer Design Pattern); Lecture 13 Timers handout; GoF Design Patterns p. 293; Head First Design Patterns, Chapter 2'};

function ch13_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
function ch13_here(t){return ''}
var ch13_SLIDES='Ch13 slides (Lecture-13 - Observer Design Pattern.pptx)';
var ch13_FIRST=['public class PollData {','    private int a, b, c;','    private TableView table;','    private BarChartView bars;','    private PieChartView pie;','','    public PollData(TableView t, BarChartView b, PieChartView p) {','        table = t;','        bars = b;','        pie = p;','    }','','    public void setVotes(int a, int b, int c) {','        this.a = a; this.b = b; this.c = c;','        table.showRows(a, b, c);','        bars.drawBars(a, b, c);','        pie.drawSlices(a, b, c);','    }','}'];
var ch13_CHANGE=['public class PollData {','    private int a, b, c;','    private TableView table;','    private BarChartView bars;','    private PieChartView pie;','    private AlertView alert;','','    public PollData(TableView t, BarChartView b,','                    PieChartView p, AlertView al) {','        table = t; bars = b; pie = p; alert = al;','    }','','    public void setVotes(int a, int b, int c) {','        this.a = a; this.b = b; this.c = c;','        if (table != null) table.showRows(a, b, c);','        if (bars  != null) bars.drawBars(a, b, c);','        if (pie   != null) pie.drawSlices(a, b, c);','        if (alert != null) alert.check(a, b, c);','    }','    // ... plus setters so that views can open and close','}'];
var ch13_TIMER=['public class PollApp {','    private final PollData poll = new PollData();','    private final TableView table = new TableView();','    private final BarChartView bars = new BarChartView();','    private final PieChartView pie = new PieChartView();','    private final Timer timer =    // javax.swing.Timer','            new Timer(300, e -> refreshViews());','','    public void start() { timer.start(); }','','    private void refreshViews() {','        int a = poll.getA(), b = poll.getB(), c = poll.getC();','        table.showRows(a, b, c);','        bars.drawBars(a, b, c);','        pie.drawSlices(a, b, c);','    }','}'];
var ch13_SUBJ=['public interface Observer {','    void update();','}','','public abstract class Subject {','    private final List&lt;Observer&gt; observers = new ArrayList&lt;&gt;();','','    public void attach(Observer o) {','        observers.add(o);','    }','','    public void detach(Observer o) {','        observers.remove(o);','    }','','    protected void notifyObservers() {','        for (Observer o : observers) {','            o.update();','        }','    }','}'];
var ch13_POLL=['public class PollData extends Subject {','    private int a, b, c;','','    public void setVotes(int a, int b, int c) {','        this.a = a;','        this.b = b;','        this.c = c;','        notifyObservers();','    }','    public int getA() { return a; }','    public int getB() { return b; }','    public int getC() { return c; }','}'];
var ch13_BARS=['public class BarChartView implements Observer {','    private final PollData poll;','','    public BarChartView(PollData poll) {','        this.poll = poll;','    }','    @Override','    public void update() {','        System.out.println("Bars:  " + poll.getA() + " | "','                + poll.getB() + " | " + poll.getC());','    }','}'];
var ch13_DEMO=['public class PollDemo {','    public static void main(String[] args) {','        PollData poll = new PollData();','','        Observer table = new TableView(poll);','        Observer bars = new BarChartView(poll);','        poll.attach(table);','        poll.attach(bars);','','        poll.setVotes(50, 30, 20);','','        poll.detach(table);','        poll.setVotes(40, 40, 20);','    }','}'];
var ch13_ALERT=['public class AlertView implements Observer {','    private final PollData poll;','','    public AlertView(PollData poll) {','        this.poll = poll;','    }','    @Override','    public void update() {','        if (poll.getC() &gt; poll.getA()) {','            System.out.println("Alert: c has overtaken a!");','        }','    }','}','','poll.attach(new AlertView(poll));   // in the client'];
var ch13_IMPL=['class SubjectImpl implements Subject {','    private List observers = new ArrayList();','    private String state = "";','','    public String getState() { return state; }','    public void setState(String state) {','        this.state = state;','        notifyObservers();','    }','    public void addObserver(Observer o) { observers.add(o); }','    public void removeObserver(Observer o) { observers.remove(o); }','','    public void notifyObservers() {','        Iterator i = observers.iterator();','        while (i.hasNext()) {','            Observer o = (Observer) i.next();','            o.update(this);','        }','    }','}'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 13',h:'Observer: one change, every view updated',hero:true,
 idea:'<p>Imagine a poll with three vote counts (a = 50, b = 30, c = 20) shown three ways at once: a table, a bar chart and a pie chart. When the votes change, every view must follow, and views open and close while the program runs. How does the data tell the views? If <code>PollData</code> calls each view by name, every new view means editing PollData.</p><p>The Observer pattern turns this around. PollData keeps a list of <code>Observer</code> objects and knows nothing else about them. The client attaches the views it wants; when the votes change, PollData calls <code>update()</code> on everything in the list, and each view reads the new votes.</p><p><b>After this chapter you can</b> say who calls attach and when notify runs, explain why a timer (polling) is wasteful, name the classes that change for a new observer, compare push with pull (also from a sequence diagram), and say which principle a subject can break.</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'PollData tells its views',
 idea:'<p>The <b>client</b> (the application class) creates <code>poll</code> and the views, then calls <code>poll.attach(view)</code> for each view it wants.</p><p>The object being watched, <code>poll</code>, is the <b>Subject</b>. The views are <b>Observers</b>: objects that want to hear about changes, and that offer a single method, <code>update()</code>.</p><p>Now the client calls <code>poll.setVotes(50, 30, 20)</code>. PollData stores the votes and then <b>notifies</b>: it calls <code>update()</code> on each view in its list. Each view <b>pulls</b> the new votes with <code>getA()</code>, <code>getB()</code> and <code>getC()</code> and redraws. When a view closes it is <b>detached</b>, and hears nothing more.</p>',
 b:'<div id="ch13-journey"></div>',after:'ch13_journey',
 key:'The client attaches views to the subject; the subject notifies them all when it changes; each view pulls what it needs.'},

{id:'final-use',s:0,t:'The whole pattern as one story',h:'The final product, in use',
 idea:'<p>Before the details, here is the finished client code. Read it top to bottom with the story in mind.</p><ul><li>Lines 7-8: the <b>client</b> chooses the views (attach).</li><li>Line 10: <b>one call</b> updates all of them.</li><li>Lines 12-13: the table is closed (detach), so only the bars update.</li></ul><p>Output: <code>Table: a=50 b=30 c=20</code>, <code>Bars:  50 | 30 | 20</code>, <code>Bars:  40 | 40 | 20</code>. Notice that PollData never appears to know the views. To see why that matters, first look at the obvious designs and how they fail.</p>',
 b:ch13_code(ch13_DEMO,[6,7,9,11,12]),
 key:'Client: attach the views, call setVotes once, detach a closed view. PollData never names a view.'},

/* ===================== 1 The problem ===================== */
{id:'first-attempt',s:1,t:'The problem',h:'First attempt: PollData calls each view',
 idea:ch13_here('before the pattern: the obvious design.')+'<p>Start with the obvious design: the data class simply calls its views. In lines 3-5 PollData holds a field for <b>every concrete view</b>, and in lines 15-17 it makes a separate call, with a different method name, to each one.</p><p>Simple and direct, and it works, as long as the set of views never changes.</p>',
 b:ch13_code(ch13_FIRST,[2,3,4,14,15,16]),
 ex:'<p>But views do change. How would you add a new one, and how many classes would you have to edit?</p>',
 key:'In the first attempt PollData holds a field for each concrete view and calls each one by its own method name.'},

{id:'change-request',s:1,t:'The problem',h:'A change request: a new view',
 idea:'<p>Now the requirement arrives: add an <code>AlertView</code>, and let users open and close views while the program runs. In PollData this means:</p><ol><li>Lines 6, 9-10: a new field and a new constructor parameter.</li><li>Lines 15-18: a new call, plus a <b>null check</b> on every view in case it is closed.</li><li>Line 20: more code for opening and closing.</li></ol>',
 b:ch13_code(ch13_CHANGE,[5,8,9,14,15,16,17,19]),
 ex:'<p>Every change to the views means editing PollData, a class that is supposed to be about votes, not views.</p>',
 key:'A new view edits PollData in several places; run-time open and close must be hand-coded for each view.'},

{id:'what-went-wrong',s:1,t:'The problem',h:'What went wrong, and three principles',
 idea:'<p>The pain has four causes:</p><ol><li><b>Not closed for modification</b>: every new view edits PollData, which breaks the Open-Closed Principle (open for extension, closed for modification).</li><li><b>Tight coupling</b>: PollData names every concrete view class and its methods.</li><li><b>Poor reusability</b>: PollData cannot be compiled, tested or reused without all of its views.</li><li><b>Fixed at compile time</b>: run-time changes need extra code per view.</li></ol><p>Three design principles aim at exactly this, and the table applies each to the poll.</p>',
 b:'<div class="bw"><table class="plain"><tr><th>Design principle</th><th>Applied to the poll</th></tr></div>'+
  '<tr><td><b>Encapsulate what varies</b></td><td>What varies? Which views exist, and how many.</td></tr>'+
  '<tr><td><b>Program to an interface</b></td><td>The data should know only "something to notify".</td></tr>'+
  '<tr><td><b>Strive for loose coupling</b></td><td>Objects interact while knowing little about each other.</td></tr></table>'+
  '<p>The goal: PollData must not depend on its views. A first idea is to let the app fetch the data for the views on a timer.</p>',
 key:'Goal: PollData must not depend on its views. Encapsulate what varies, program to an interface, strive for loose coupling.'},

{id:'timer-attempt',s:1,t:'The problem',h:'Second attempt: the app refreshes on a timer',
 idea:'<p>In this version the app owns the data, the views and a <code>javax.swing.Timer</code> (lines 2-7). Every 300 ms it reads the votes and redraws every view (lines 11-15).</p><p>PollData only holds votes, and the views keep their own methods. Neither knows the other, so both can be compiled, tested and reused on their own. That is a real improvement, but look at what the timer does.</p>',
 b:ch13_code(ch13_TIMER,[5,6,11,12,13,14]),
 ex:'<p>A Timer calls your code back every so often: <code>new Timer(delay, listener)</code>, then <code>start()</code>. It keeps asking whether or not anything changed. This is <b>polling</b>.</p>',
 key:'The timer version decouples data and views, but the app reads and redraws every 300 ms, changed or not.'},

{id:'timer-waste',s:1,t:'The problem',h:'Better, but wasteful: polling',
 idea:'<p>Watch the timer for 3.1 s: the votes are set at the start and changed once, at 1.35 s. Four things go wrong.</p><ol><li><b>Unneeded checks</b>: it reads every 300 ms, changed or not.</li><li><b>Unneeded updates</b>: 24 of the 30 redraws drew unchanged votes.</li><li><b>Late updates</b>: the change showed 150 ms late.</li><li><b>No good interval</b>: shorter wastes more, longer shows older data.</li></ol><p>Change the interval, then pick Observer.</p>',
 b:'<div id="ch13-ticks"></div>',after:'ch13_ticks',
 ex:'<p>Worse, two changes inside one tick and the first is never seen. Who knows exactly when the votes change? <b>PollData does</b>, so let it speak up.</p>',
 key:'Polling wastes checks and redraws, reacts late, and no interval fixes both. The subject should say when it changes.'},

{id:'check-polling',s:1,t:'Check · The problem',h:'The main issue with a timer',
 q:'One solution is to put a timer in the observer that checks the subject every 500 milliseconds to see if it changed. What is the main issue? Choose the correct answer.',
 why:'Polling: unneeded checks and updates, and a change waits up to one interval to show. Observer flips it: the subject tells observers the moment it changes.',
 o:["The subject becomes dependent on the observer.", "Polling wastes work and reacts late: it checks even when nothing changed, and a change is seen up to one interval later.", "The observer can not read the subject.", "Only one observer can poll."],a:1,whyNot:{"0": "No such dependency.", "2": "getState() is allowed.", "3": "Many observers can poll."},
 hint:'Count the ticks that showed new data.',src:'Past exam: O2 (a); '+ch13_SLIDES+', slide 7'},

/* ===================== 2 Views subscribe ===================== */
{id:'new-design',s:2,t:'Views subscribe',h:'The new design: views subscribe',
 idea:ch13_here('the redesign, where views subscribe.')+'<p>That is the redesign: the subject tells, nobody asks. PollData keeps a list of Observer objects and tells them all when the votes change.</p><p>PollData inherits the list (and attach, detach, notifyObservers) from <code>Subject</code>, and each view implements <code>Observer</code>. The <b>0..*</b> on the diagram is the one-to-many. Views still know PollData, because they read the votes from it.</p>',
 b:'<div id="ch13-uml"></div>',after:'ch13_uml',
 key:'PollData extends Subject (list of Observer, 0..*); every view implements Observer and keeps a poll reference.'},

{id:'subject-code',s:2,t:'Views subscribe',h:'The Subject and the Observer',
 idea:'<p><code>Observer</code> is a one-method interface. <code>Subject</code> holds the list and implements attach, detach and notify <b>once</b>, so every concrete subject reuses them.</p><ul><li>Line 6: the list knows only the <b>interface</b>.</li><li>Lines 8-14: subscriptions change <b>at run time</b>.</li><li>Lines 16-20: one loop calls <code>update()</code> on each observer.</li></ul>',
 b:ch13_code(ch13_SUBJ,[5,7,8,11,12,15,16,17]),
 ex:'<p>A Java detail: the method can\'t be called <code>notify()</code>, because <code>Object.notify()</code> is final and belongs to threads.</p>',
 key:'Subject: private List<Observer> observers; attach adds, detach removes, notifyObservers() loops and calls o.update().'},

{id:'concrete-code',s:2,t:'Views subscribe',h:'The concrete subject and a concrete observer',
 idea:'<p>Now the two concrete classes. In <b>PollData</b>, line 8: after changing its state, it tells the observers, and no view is named. This one line makes the pattern work.</p><p>In <b>BarChartView</b>, lines 9-10: the observer reads what it needs from the subject (pull). TableView and PieChartView have the same shape.</p>',
 b:'<div id="ch13-concrete"></div>',after:'ch13_concrete',
 classes:[
  {k:'PollData (concrete subject)',show:ch13_code(ch13_POLL,[7]),why:'State first (lines 5-7), then notifyObservers(): the observers read the new values right away.'},
  {k:'BarChartView (concrete observer)',show:ch13_code(ch13_BARS,[1,8,9]),why:'It keeps a PollData reference (line 2) so update() can pull getA(), getB(), getC().'}],
 key:'setVotes() stores the votes then calls notifyObservers(); BarChartView.update() pulls the votes through its poll reference.'},

{id:'client-wires',s:2,t:'Views subscribe',h:'The client wires it up',
 idea:'<p>Who decides which views exist? The client. PollDemo creates the subject and the observers and calls <code>attach</code>; PollData never learns which views exist.</p><p>Be the client: run each line and watch the list and the output.</p>',
 b:'<div id="ch13-live"></div>',after:'ch13_live',
 ex:'<p>Output: <code>Table: a=50 b=30 c=20</code>, <code>Bars:  50 | 30 | 20</code>, then after <code>detach(table)</code> only <code>Bars:  40 | 40 | 20</code>.</p>',
 key:'The client calls attach and detach; setVotes() reaches exactly the views in the list.'},

{id:'payoff',s:2,t:'Views subscribe',h:'Payoff: adding a new view',
 idea:'<p>Now the payoff. Add an AlertView and ask which classes change:</p><table class="plain"><tr><th>Class</th><th>Change needed</th></tr><tr><td>Subject</td><td>None</td></tr><tr><td>Observer</td><td>None</td></tr><tr><td>PollData</td><td>None</td></tr><tr><td>Other views</td><td>None</td></tr><tr><td>AlertView</td><td><b>New class</b></td></tr><tr><td>Client</td><td><b>One new line</b></td></tr></table>'+
  '<p><b>Open for extension, closed for modification.</b> The first attempt had to edit PollData in several places.</p>',
 b:ch13_code(ch13_ALERT,[0,8,9,14]),
 ex:'<p>Output after <code>setVotes(20, 30, 50)</code>: <code>Bars:  20 | 30 | 50</code>, <code>Alert: c has overtaken a!</code></p>',
 key:'New observer: add one class implementing Observer, add one attach line in the client. Nothing else changes.'},

{id:'check-attach',s:2,t:'Check · Views subscribe',h:'Who calls attach?',
 q:'In the Observer class diagram (Subject with Attach, Detach, Notify; Observer with Update; ConcreteSubject; ConcreteObserver), which class is responsible for calling the Attach and Detach methods?',
 o:['ConcreteObserver','ConcreteSubject','Client (or MainApp) code','Observer interface'],
 a:2,why:'the client creates the subject and the observers and calls poll.attach(table). The subject only stores the list.',
 whyNot:{0:'In the PollData example the observers do not sign themselves up; PollDemo does it.',1:'The subject provides attach; it does not choose its observers.',3:'An interface calls nothing.'},
 hint:'Look at PollDemo lines 7-8.',src:'Past exam: O1 (c) and O2 (b)'},


/* ===================== 3 The pattern ===================== */
{id:'intent',s:3,t:'The pattern',h:'The intent, word for word',
 idea:'<p>Here is the formal definition of what you just built:</p><p><mark>Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.</mark></p><p>Also known as: <b>Dependents</b>, <b>Publish-Subscribe</b>.</p>',
 b:'<table class="plain"><tr><th>Phrase</th><th>In the poll example</th></tr>'+
  '<tr><td>one-to-many dependency</td><td>one PollData, any number of views</td></tr>'+
  '<tr><td>one object changes state</td><td><code>setVotes(...)</code> changes the votes</td></tr>'+
  '<tr><td>all its dependents are notified</td><td><code>notifyObservers()</code> calls <code>update()</code> on each attached view</td></tr>'+
  '<tr><td>updated automatically</td><td>no one has to remember which views to refresh</td></tr></table>',
 ex:'<p>The subject knows it has observers, but not what they are or what they do with the news.</p>',
 key:'One-to-many: when one object changes state, all its dependents are notified and updated automatically.'},

{id:'applicability',s:3,t:'The pattern',h:'When to use it',
 idea:'<p>Three situations call for Observer:</p><ol><li><b>An abstraction has two aspects, one depending on the other.</b> Votes and how they are displayed: separate objects let you vary and reuse each.</li>'+
  '<li><b>A change to one object requires changing others, and you don\'t know how many.</b> Views open and close at run time.</li>'+
  '<li><b>An object should notify others without assuming who they are.</b> PollData can notify a view written years later.</li></ol>',
 ex:'<p>Other examples: GUI events (button listeners), notification systems, sensors, spreadsheet cells.</p>',
 key:'Two dependent aspects; an unknown number of objects to update; notify without assuming who they are.'},

{id:'structure',s:3,t:'The pattern',h:'Structure and participants',
 idea:'<p>Each role in the poll has a general name. This is the vocabulary exams use.</p><table class="plain"><tr><th>Participant</th><th>Responsibility</th></tr>'+
  '<tr><td><b>Subject</b></td><td>Knows its observers (any number). Provides an interface for attaching and detaching them.</td></tr>'+
  '<tr><td><b>Observer</b></td><td>Defines the updating interface for objects to be notified of changes.</td></tr>'+
  '<tr><td><b>ConcreteSubject</b> (PollData)</td><td>Stores the state observers are interested in. Notifies them when that state changes.</td></tr>'+
  '<tr><td><b>ConcreteObserver</b> (the views)</td><td>Keeps a reference to the ConcreteSubject, stores state that must stay consistent with it, and implements the update method.</td></tr></table>',
 b:'<div id="ch13-gof"></div>',after:'ch13_gof',
 key:'Subject keeps the list; Observer declares update(); ConcreteSubject holds the state and notifies; ConcreteObserver holds a subject reference and implements update().'},

{id:'collaborations',s:3,t:'The pattern',h:'Collaborations: notify, then pull',
 idea:'<p><b>ConcreteSubject</b> notifies its observers whenever a change could make their state inconsistent with its own.</p><p><b>ConcreteObserver</b>, after being told about a change, may query the subject and use the answer to reconcile its own state. Step through.</p>',
 b:'<div id="ch13-seq"></div><div id="ch13-trace"></div>',after:'ch13_seq',
 steps:[
  {show:'<p><b>1-2</b> client: <code>poll.setVotes(50, 30, 20)</code>. poll stores the votes, then calls its own <code>notifyObservers()</code>.</p>',why:'Notify runs whenever the subject\'s state changes, at the end of setVotes.'},
  {show:'<p><b>3-4</b> poll calls <code>table.update()</code>; table calls <code>poll.getA()</code>, <code>getB()</code>, ...</p>',why:'update() says only "something changed"; the view asks for what it needs.'},
  {show:'<p><b>5-6</b> poll calls <code>bars.update()</code>; bars pulls the votes the same way.</p>',why:'Order follows the list, but observers must not rely on it.'}],
 ex:'<p>One subtlety: an observer may itself call setState. It then also receives update(), so it should not refresh itself before that.</p>',
 key:'setState, notify, then for each observer: update(), followed by getState() calls back. That is the pull model.'},

{id:'consequences',s:3,t:'The pattern',h:'Benefits and liabilities',
 idea:'<p><b>Benefits</b></p><ul><li><b>Abstract coupling</b>: the subject knows only a list of Observer objects.</li><li><b>Broadcast communication</b>: one notification reaches everyone attached.</li><li><b>Change at run time</b>: attach and detach at any time.</li><li><b>Independent reuse</b>: subjects and observers reused or tested separately.</li><li><b>Open for extension</b>: new observers need no change to the subject.</li></ul>',
 b:'<div class="bw"><p><b>Liabilities</b></p><ul><li><b>Unexpected updates</b>: a small change can trigger a costly chain of updates.</li><li><b>Wasted notifications</b>: frequent updates are wasteful if few observers care.</li><li><b>Harder to follow</b>: control flow is not visible in the code; no guaranteed order.</li><li><b>Lifetime management</b>: observers that are never detached stay in memory.</li><li><b>The subject must reach its observers</b>: impractical across separate systems.</li></ul></div>',
 key:'Headline benefit: abstract coupling. Headline liability: unexpected (cascading) updates.'},

{id:'check-notify',s:3,t:'Check · The pattern',h:'When does Notify run?',
 q:'When should the Notify() method be invoked?',
 o:['After the observer calls Update()','Whenever the Subject\'s state changes','Only when a new observer is attached','Only when the program starts'],
 a:1,why:'setVotes() changes the state, then calls notifyObservers(), which calls update() on each observer.',
 whyNot:{0:'Backwards: Notify calls Update().',2:'Attaching changes the list, not the state the observers care about.',3:'It runs every time the state changes.'},
 hint:'Line 8 of PollData.',src:'Past exam: O1 (d)'},


/* ===================== 4 Design decisions ===================== */
{id:'push-pull',s:4,t:'Design choices',h:'Push or pull?',
 idea:ch13_here('an implementation choice.')+'<p>When PollData calls update(), how does the observer get the data? There are two choices.</p><p><b>Pull</b>, "something changed": the interface is simple and each observer takes only what it needs. The price is a second call per observer, the observer must know the concrete subject, and state may change between the two steps.</p><p>Pull comes in two forms. The observer may keep a reference to the subject and call <code>update()</code> with no arguments, or the subject may send itself with <code>update(Subject s)</code> and <code>o.update(this)</code>. Either way the observer reads the state back with getters, so both are the pull model. (Some books call the second form a hybrid, but the exam answer is pull.)</p><p><b>Push</b>, "here is what changed": no reference to the subject and no second call. The price is waste if the data is large and unused, and an interface shaped by what observers need.</p>',
 b:'<div id="ch13-push"></div>',after:'ch13_push',
 ex:'<p>Our poll uses <b>pull</b>: <code>update()</code> carries no data and each view reads PollData. With <code>update(this)</code> the subject passes itself, still pull.</p>',
 key:'Pull: update() then getState(). Push: update(data). Large data that most observers don\'t need: pull is better.'},

{id:'check-push-large',s:4,t:'Check · Design decisions',h:'Push with large data',
 q:'True or false: [Observer Pattern] The push model is more efficient when the Subject has a large amount of data.',
 o:['True','False'],
 a:1,why:'Push sends all the data with every update, which is costly when it is large and mostly unused. With pull, each observer fetches only what it needs.',
 whyNot:{0:'The push minus points list "costly if the data is large and unused" as a push liability.'},
 hint:'Push minus points.',src:'Past exam: O1 (a)'},

{id:'check-seq-pull',s:4,t:'Check · Design decisions',h:'Push or pull from a sequence diagram',
 q:'<svg viewBox="0 0 560 280" style="max-width:560px;width:100%;font:12.5px var(--f-mono,monospace)" role="img" aria-label="Sequence diagram: aConcreteObserver calls SetState() on aConcreteSubject; the subject calls Notify() on itself, then Update() on aConcreteObserver, which calls GetState() back; then Update() on anotherConcreteObserver, which also calls GetState()."><rect x="10" y="8" width="160" height="30" rx="4" fill="none" stroke="currentColor"/><text x="90" y="28" text-anchor="middle" fill="currentColor">aConcreteObserver</text><path d="M90 38 V270" stroke="currentColor" stroke-dasharray="4 4" fill="none" opacity=".6"/><rect x="200" y="8" width="160" height="30" rx="4" fill="none" stroke="currentColor"/><text x="280" y="28" text-anchor="middle" fill="currentColor">aConcreteSubject</text><path d="M280 38 V270" stroke="currentColor" stroke-dasharray="4 4" fill="none" opacity=".6"/><rect x="390" y="8" width="160" height="30" rx="4" fill="none" stroke="currentColor"/><text x="470" y="28" text-anchor="middle" fill="currentColor">anotherConcreteObserver</text><path d="M470 38 V270" stroke="currentColor" stroke-dasharray="4 4" fill="none" opacity=".6"/><path d="M90 70 H278" stroke="currentColor" fill="none"/><path d="M271 65 L279 70 L271 75" fill="none" stroke="currentColor"/><text x="185.0" y="64" text-anchor="middle" fill="currentColor">SetState()</text><path d="M280 104 h40 v16 h-38" fill="none" stroke="currentColor"/><path d="M288 115 L281 120 L288 125" fill="none" stroke="currentColor"/><text x="328" y="116" fill="currentColor">Notify()</text><path d="M280 144 H92" stroke="currentColor" fill="none"/><path d="M99 139 L91 144 L99 149" fill="none" stroke="currentColor"/><text x="185.0" y="138" text-anchor="middle" fill="currentColor">Update()</text><path d="M90 178 H278" stroke="currentColor" fill="none"/><path d="M271 173 L279 178 L271 183" fill="none" stroke="currentColor"/><text x="185.0" y="172" text-anchor="middle" fill="currentColor">GetState()</text><path d="M280 212 H468" stroke="currentColor" fill="none"/><path d="M461 207 L469 212 L461 217" fill="none" stroke="currentColor"/><text x="375.0" y="206" text-anchor="middle" fill="currentColor">Update()</text><path d="M470 246 H282" stroke="currentColor" fill="none"/><path d="M289 241 L281 246 L289 251" fill="none" stroke="currentColor"/><text x="375.0" y="240" text-anchor="middle" fill="currentColor">GetState()</text></svg>Which type of notification method have you used?',
 o:['Push','Pull','Both of them','None of them'],
 a:1,why:'Update() carries no data; after each Update() the observer calls GetState() to fetch what it needs.',
 whyNot:{0:'With push the data travels inside Update(...) and there are no GetState() calls back.',2:'Nothing is pushed.',3:'It is the pull model.'},
 hint:'Look for GetState() after Update().',src:'Past exam: O4 (a)'},

{id:'who-triggers',s:4,t:'Design choices',h:'Who triggers the update?',
 idea:'<p>Another choice: who calls notifyObservers()?</p><p><b>A. The subject, after each change.</b> Clients cannot forget to notify, but several changes mean several updates.</p><p><b>B. The client, when it is ready.</b> It can group changes into one update, but it can forget, leaving views out of date, and <code>notifyObservers()</code> must be public.</p><p>Either way, the subject\'s state must be <b>consistent before notifying</b>, because observers read it right away. Default to A; it is safer.</p>',
 b:'<div id="ch13-trigger"></div>',after:'ch13_trigger',
 classes:[
  {k:'A: the subject (our PollData)',show:ch13_code(['public void setVotes(int a, int b, int c) {','    this.a = a; this.b = b; this.c = c;','    notifyObservers();          // every change notifies','}'],[2]),why:'What PollData does. notifyObservers() can stay protected.'},
  {k:'B: the client, when ready',show:ch13_code(['poll.setA(40);                 // no notify yet','poll.setB(40);','poll.notifyObservers();        // one update for both','','poll.setA(10);','// forgot notifyObservers(): views show old data'],[2,5]),why:'Grouping saves updates, but a forgotten call leaves views stale. Written for this deck (PollData has no setA).'}],
 key:'Default: the subject notifies after each change (A). Either way, make the state consistent before notifying.'},

{id:'pitfalls',s:4,t:'Design choices',h:'Common pitfalls',
 idea:'<ol><li><b>Forgetting to detach</b>: a closed view stays in the list, can\'t be garbage collected, keeps getting updates.</li><li><b>Detaching during notification</b>: the list changes mid-loop; the next observer is skipped, or ConcurrentModificationException.</li><li><b>Update loops</b>: an update() that changes the subject notifies everyone again, possibly forever.</li><li><b>Relying on order</b>: notification order isn\'t part of the pattern.</li></ol>'+
  '<p>Rules: pair every attach with a detach; only notify when the value really changed; keep update() short and don\'t change the subject in it.</p>',
 b:'<div id="ch13-pitfall"></div>',after:'ch13_pitfall',
 classes:[
  {k:'1 Forgetting to detach',show:ch13_code(['// user closes the table window','tableWindow.dispose();','// missing: poll.detach(table);','poll.setVotes(10, 10, 80);    // table.update() still runs'],[2]),why:'The lapsed listener: the list keeps the closed view alive (memory leak) and it keeps receiving updates.'},
  {k:'2 Detaching during notification',show:ch13_code(['public void update() {           // in TableView','    poll.detach(this);          // changes the list mid-loop','}','','// fix: loop over a copy','protected void notifyObservers() {','  for (Observer o :','          new ArrayList&lt;&gt;(observers)) {','    o.update();','  }','}'],[1,7]),why:'Tested: with two observers the second is silently skipped; with three, ConcurrentModificationException. Looping over a copy fixes both.'},
  {k:'3 Update loops',show:ch13_code(['public void update() {           // in some view','    poll.setVotes(poll.getA() + 1, poll.getB(), poll.getC());','}                               // notifies again, forever'],[1]),why:'Guard with "only notify when the value really changed", and don\'t change the subject inside update().'},
  {k:'4 Relying on order',show:ch13_code(['poll.attach(table);','poll.attach(bars);','// bars must NOT assume table.update() already ran'],[2]),why:'If order matters, make it explicit in the design instead of relying on attach order.'}],
 key:'Detach closed views; never change the list or the subject inside update(); never rely on notification order.'},

{id:'check-detach',s:4,t:'Check · Design decisions',h:'A view never detaches',
 q:'A closed view never calls detach. What happens?',
 o:['It stays in the list: it can\'t be garbage collected and keeps getting updates','Java detaches it automatically when the window closes','The subject throws an exception at the next notify','Nothing; closed views are skipped'],
 a:0,why:'Lapsed observers stay referenced by the list (memory leak) and keep receiving updates. Detach when done.',
 whyNot:{1:'Nothing removes it except detach().',2:'Notify just calls update() on it as usual.',3:'The subject does not know the view is closed.'},
 hint:'The list holds a reference.',src:'Generated: '+ch13_SLIDES+', slides 21 and 23'},

/* ===================== 5 Wrap-up ===================== */
{id:'activity',s:5,t:'Wrap-up',h:'Self-test: features, problems, related patterns',
 idea:ch13_here('a self-test on the pattern and on its principles.')+
  '<ol><li>Identify the main features of the Observer pattern. What makes it work?</li><li>Identify a problem or disadvantage. Are we violating any design principle?</li><li>Identify other patterns used in, or related to, the Observer pattern.</li></ol><p>Try each, then read the answer.</p>',
 b:'<div id="ch13-activity"></div>',after:'ch13_activity',
 classes:[
  {k:'1 Main features',show:'<p>One-to-many; the subject holds a list of objects behind an <b>interface</b>; attach/detach at run time; the subject doesn\'t know concrete observers; one notify loop.</p>',why:'Hint: look at Subject and at PollData.'},
  {k:'2 Problems, principles',show:'<p>Strength: OCP on the subject side, loose coupling. Issues: BarChartView holds a <b>concrete</b> PollData reference (the observer side depends on a concrete class, DIP), so it can\'t observe another subject type. <code>update()</code> with no parameters says nothing about what changed. <code>PollData extends Subject</code> uses up Java\'s single inheritance; an interface plus composition avoids that.</p>',why:'Hint: what does BarChartView depend on? What about PollData extends Subject?'},
  {k:'3 Related patterns',show:'<p><b>Iterator</b>: the for-each over the observers. GoF also relates Observer to <b>Mediator</b> (a ChangeManager between subjects and observers) and <b>Singleton</b> (one ChangeManager). Compare with <b>Strategy</b>: both program to an interface and delegate, but Strategy has one chosen behaviour, Observer broadcasts to many.</p>',why:'Hint: how does notifyObservers() go through its list?'}],
 key:'Interface-typed list plus one notify loop; weak spots: concrete PollData reference, data-less update(), single inheritance.'},

{id:'srp-subject',s:5,t:'Wrap-up',h:'Which principle does SubjectImpl break?',
 idea:'<p>A classic question gives you this subject and says it "contradicts one principle". The answer is the <b>Single Responsibility Principle</b>: SubjectImpl has <b>two reasons to change</b>.</p><p>Switch between its two jobs. A change to how notification works (ordering, filtering, async) edits the same class that holds the business state.</p>',
 b:'<div id="ch13-srp"></div>',after:'ch13_srp',
 classes:[
  {k:'Job 1: its own state',show:ch13_code(ch13_IMPL,[2,4,5,6]),why:'Lines 3 and 5-7: hold and manage the state (its real job).'},
  {k:'Job 2: observers and notification',show:ch13_code(ch13_IMPL,[1,9,10,12,13,14,15,16,17,18]),why:'Lines 2 and 10-19: manage the list and the notify loop, a second job about who to tell and how.'},
  {k:'Not Hollywood, not Least Knowledge',show:'<p><b>Hollywood</b> ("don\'t call us, we\'ll call you") is what Observer <b>follows</b>: the subject calls the observers. <b>Least Knowledge</b> isn\'t broken: <code>o.update(this)</code> talks only to objects it holds or passes in.</p>',why:'Usual fix: move registration and notification into a separate helper class the subject uses.'}],
 ex:'<p>Note the pull model here: <code>o.update(this)</code> sends the subject itself, and observers pull its state with getters.</p>',
 key:'SubjectImpl breaks SRP: it manages its state AND the observer list and notification, two reasons to change.'},

{id:'check-srp',s:5,t:'Check · Wrap-up',h:'The principle SubjectImpl contradicts',
 q:'A <code>SubjectImpl</code> holds <code>state</code> with <code>getState</code>/<code>setState</code>, and also <code>observers</code> with <code>addObserver</code>, <code>removeObserver</code> and a <code>notifyObservers</code> loop calling <code>o.update(this)</code>. Which principle does it contradict?',
 o:['Single responsibility','Least Knowledge','Hollywood Principle'],
 a:0,why:'Two reasons to change: its state, and managing and notifying observers. (Answer by our reading of the paper.)',
 whyNot:{1:'update(this) only talks to objects passed in or held, which the principle allows.',2:'Observer follows Hollywood: the subject calls the observers.'},
 hint:'Count its jobs.',src:'Past exam: O3 (a) (marked by our reading)'},

/* ===================== 6 Mixed review ===================== */
{id:'story-recap',s:6,t:'Review',h:'Explain Observer, then check the chain',
 idea:'<p><b>Before reading on, explain Observer in your own words:</b> what problem, what fix, how a client uses it.</p>',
 b:'<div class="bw"><ol><li><code>PollData</code> calls each view by name -&gt; it keeps a list of <code>Observer</code> objects and knows nothing else.</li><li>Views come and go while running -&gt; the client calls <code>attach</code> and <code>detach</code>.</li><li>Votes change -&gt; PollData calls <code>update()</code> on everything in the list; each view reads the new votes.</li><li>Observers never detached stay in memory, and one change can start a costly chain.</li></ol><p>Next is a different problem: Facade is not about keeping views in step, but about giving a complex subsystem one simple entry point.</p></div>',
 key:'Say the problem, the fix and the client use in your own words first; then check each problem leads to its fix.'},

{id:'summary',s:6,t:'Review',h:'Summary on one screen',
 idea:'<table class="plain"><tr><td>Intent</td><td>Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.</td></tr>'+
  '<tr><td>Roles</td><td>Subject, Observer, ConcreteSubject (PollData), ConcreteObserver (TableView, BarChartView, PieChartView, AlertView)</td></tr>'+
  '<tr><td>Who attaches</td><td>The client / application class: <code>poll.attach(bars)</code></td></tr>'+
  '<tr><td>When notify</td><td>Whenever the subject\'s state changes: end of <code>setVotes</code></td></tr>'+
  '<tr><td>Polling</td><td>Wasted checks and redraws, late updates, no good interval</td></tr>'+
  '<tr><td>New observer</td><td>One new class + one attach line in the client (OCP)</td></tr>'+
  '<tr><td>Push / pull</td><td>Pull: <code>update()</code> then <code>getA()</code> (ours). Push: <code>update(data)</code>, costly with large data. Pull also as <code>update(Subject s)</code>: the subject sends itself</td></tr>'+
  '<tr><td>Liabilities</td><td>Unexpected updates, wasted notifications, harder to follow, forgotten detach, subject must reach observers</td></tr>'+
  '<tr><td>SubjectImpl</td><td>State + list management in one class: breaks SRP</td></tr></table>',
 key:'Client attaches; subject notifies on every change; observers pull; new observer = one class + one line.'},

{id:'concept-index',s:6,t:'Review',h:'Where each idea is explained',
 idea:'<p>For revision: each idea has one home slide.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>PollData calls each view; the AlertView change request</td><td>First attempt / A change request</td></tr>'+
  '<tr><td>Polling with a timer and why it wastes</td><td>Second attempt / Better, but wasteful</td></tr>'+
  '<tr><td>Class diagram (Subject, Observer, PollData, views)</td><td>The new design: views subscribe</td></tr>'+
  '<tr><td>Subject and Observer code, notifyObservers()</td><td>The Subject and the Observer</td></tr>'+
  '<tr><td>PollData and BarChartView code</td><td>The concrete subject and a concrete observer</td></tr>'+
  '<tr><td>Who calls attach/detach</td><td>The client wires it up</td></tr>'+
  '<tr><td>Adding a new observer (OCP)</td><td>Payoff: adding a new view</td></tr>'+
  '<tr><td>Intent, applicability</td><td>The intent, word for word / When to use it</td></tr>'+
  '<tr><td>Roles, structure, exam names</td><td>Structure and participants</td></tr>'+
  '<tr><td>Sequence: notify, then pull</td><td>Collaborations</td></tr>'+
  '<tr><td>Benefits and liabilities</td><td>Benefits and liabilities</td></tr>'+
  '<tr><td>Push or pull</td><td>Push or pull?</td></tr>'+
  '<tr><td>Who triggers notify</td><td>Who triggers the update?</td></tr>'+
  '<tr><td>Detach, loops, order</td><td>Common pitfalls</td></tr>'+
  '<tr><td>DIP, Iterator, Mediator, Strategy</td><td>Self-test: features, problems, related patterns</td></tr>'+
  '<tr><td>SRP in SubjectImpl</td><td>Which principle does SubjectImpl break?</td></tr></table>'},


{id:'check-mixed-b',s:6,t:'Check · Mixed review',h:'Predict the output',
 q:'<pre class="code">poll.attach(bars);\npoll.attach(new AlertView(poll));\npoll.setVotes(20, 30, 50);</pre>What is printed? (BarChartView and AlertView as in the chapter.)',
 o:['Bars:  20 | 30 | 50 then Alert: c has overtaken a!','Only Bars:  20 | 30 | 50','Only Alert: c has overtaken a!','Nothing until notifyObservers() is called'],
 a:0,why:'setVotes notifies both attached views in turn; c (50) > a (20), so the alert prints.',
 whyNot:{1:'AlertView is attached too, and 50 > 20.',2:'bars is attached first and prints too.',3:'setVotes() itself calls notifyObservers().'},
 hint:'Both are in the list.',src:'Generated: written for this deck from '+ch13_SLIDES+', slide 12'},

/* ---- questions as checks ---- */

{id:'finish',s:6,t:'Finish',finish:true}
);
