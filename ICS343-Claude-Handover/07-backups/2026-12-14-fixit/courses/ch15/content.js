/* SWE 316 Chapter 15: Command Pattern. Source: Lecture-15 (27 slides: Switch, Light, Fan, GarageDoor; JButton listener; undo, FanHighCommand, MacroCommand)
   plus the practice final (RemoteControl) and practice quiz (TVOnCommand, MacroCommand). Story spine: STORY.md. Slide ids are stable. */
var LESSON={name:'Command Pattern',
  sections:['Start','The problem','The redesign','The pattern','You have used it','Undo and macros','Trade-offs','Mixed review'],
  keyPoints:[
   'Intent: <mark>encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.</mark> Also known as Action, Transaction.',
   'Roles: <b>Client</b> (Main: creates the concrete command and sets its receiver), <b>Invoker</b> (Switch: stores the command, calls execute()), <b>Command</b> (interface with execute()), <b>ConcreteCommand</b> (LightOnCommand: binds a receiver to an action), <b>Receiver</b> (Light: does the work).',
   'The headline benefit: it decouples the <b>invoker from the receiver</b>. The invoker never knows the receiver; only the concrete command does.',
   'A new device or action = new command classes; Switch, the devices and the old commands do not change (Open-Closed).',
   'Undo: Command gets undo() (the opposite action); the invoker remembers the last command (lastCommand) or keeps a history stack. Undo may need saved state (prevSpeed), saved in execute() before the change.',
   'MacroCommand: a command made of commands; execute() runs them in order, undo() undoes them in reverse order.',
   'Swing: JButton = Invoker, ActionListener = Command (actionPerformed = execute), MyActionListener = ConcreteCommand, TextField = Receiver.',
   'Liabilities: many small classes, undo can be hard, harder to follow, stored state needs care.'],
  reading:'Lecture 15 slides (Command Design Pattern); GoF Design Patterns p. 233; Head First Design Patterns, Chapter 6'};

function ch15_code(lines,hl){return '<pre class="code">'+lines.map(function(l,i){return (hl&&hl.indexOf(i)>=0)?'<span class="hl">'+l+'</span>':l+'\n'}).join('')+'</pre>'}
function ch15_here(t){return '<p class="muted"><b>You are here:</b> '+t+'</p>'}
var ch15_SLIDES='Ch15 slides (Lecture-15 - Command Design Pattern.pptx)';
var ch15_FIRST=['public class Switch {','    private final Light light;','','    public Switch(Light light) {','        this.light = light;','    }','    public void flipUp() {','        light.turnOn();','    }','    public void flipDown() {','        light.turnOff();','    }','}'];
var ch15_CHAIN=['public class Switch {','    private final String device;  // "light", "fan", "door"','    private Light light;','    private Fan fan;','    private GarageDoor door;','    // the constructor sets all four fields','','    public void flipUp() {','        if (device.equals("light"))     light.turnOn();','        else if (device.equals("fan"))  fan.start();','        else if (device.equals("door")) door.open();','    }','    public void flipDown() { /* the same chain again */ }','}'];
var ch15_CMD=['public interface Command {','    void execute();','}','','public class LightOnCommand implements Command {','    private final Light light;','','    public LightOnCommand(Light light) {','        this.light = light;','    }','    public void execute() {','        light.turnOn();','    }','}'];
var ch15_SWITCH=['public class Switch {','    private final Command up;','    private final Command down;','','    public Switch(Command up, Command down) {','        this.up = up;','        this.down = down;','    }','    public void flipUp() {','        up.execute();','    }','    public void flipDown() {','        down.execute();','    }','}'];
var ch15_MAIN=['Light lamp = new Light();','Fan fan = new Fan();','','Switch s1 = new Switch(new LightOnCommand(lamp),','                       new LightOffCommand(lamp));','Switch s2 = new Switch(new FanOnCommand(fan),','                       new FanOffCommand(fan));','s1.flipUp();','s2.flipUp();','s1.flipDown();'];
var ch15_DOOR=['public class DoorOpenCommand implements Command {','    private final GarageDoor door;','    public DoorOpenCommand(GarageDoor door) {','        this.door = door;','    }','    public void execute() { door.open(); }','}','','// in main: 4 new lines','GarageDoor door = new GarageDoor();','Switch s3 = new Switch(new DoorOpenCommand(door),','                       new DoorCloseCommand(door));','s3.flipUp();          // Garage door open'];
var ch15_UNDO=['public interface Command {','    void execute();','    void undo();','}','','// in LightOnCommand','public void undo() {','    light.turnOff();','}','','// in Switch','private final Deque&lt;Command&gt; history = new ArrayDeque&lt;&gt;();','','public void flipUp() {','    up.execute();','    history.push(up);','}','// flipDown() is the same, with down','','public void undo() {','    if (!history.isEmpty())','        history.pop().undo();','}'];
var ch15_REMOTE=['class RemoteControl {','    private Command[] slots;','    private Command lastCommand;','    public RemoteControl(int numberOfSlots) {','        slots = new Command[numberOfSlots];','    }','    public void setCommand(int slot, Command c) { slots[slot] = c; }','    public void buttonPressed(int slot) {','        if (slots[slot] != null) {','            slots[slot].execute();','            lastCommand = slots[slot];','        }','    }','    public void undoButtonPressed() {','        if (lastCommand != null)','            lastCommand.undo();','    }','}'];
var ch15_FAN=['public class FanHighCommand implements Command {','    private final Fan fan;','    private int prevSpeed;','','    public FanHighCommand(Fan fan) {','        this.fan = fan;','    }','    public void execute() {','        prevSpeed = fan.getSpeed();','        fan.setSpeed(Fan.HIGH);','    }','    public void undo() {','        fan.setSpeed(prevSpeed);','    }','}'];
var ch15_MACRO=['public class MacroCommand implements Command {','    private final List&lt;Command&gt; commands;','','    public MacroCommand(Command... commands) {','        this.commands = List.of(commands);','    }','    public void execute() {','        for (Command c : commands) c.execute();','    }','    public void undo() {','        for (int i = commands.size() - 1; i &gt;= 0; i--)','            commands.get(i).undo();','    }','}','','// in main','Command leave = new MacroCommand(','        new LightOffCommand(lamp),','        new FanOffCommand(fan),','        new DoorCloseCommand(door));','leave.execute();','leave.undo();'];
var ch15_FC3=['/* 01 */ public class MyFrame extends Frame {','/* 02 */     TextField text = new TextField(20);','/* 03 */     Button b;','/* 04 */     public static void main(String[] args) {','/* 05 */         MyFrame myWindow = new MyFrame("My first window");','/* 06 */         myWindow.setSize(350, 100);','/* 07 */         myWindow.setVisible(true);','/* 08 */     }','/* 09 */     public MyFrame(String title) {','/* 10 */         super(title);','/* 11 */         b = new Button("Click me");','/* 12 */         add(b);','/* 13 */         add(text);','/* 14 */         b.addActionListener(new MyActionListener(text));','/* 15 */     }','/* 16 */ }','/* 17 */ class MyActionListener implements ActionListener {','/* 18 */     TextField t;','/* 19 */     public MyActionListener(TextField _t) {','/* 20 */         t = _t;','/* 21 */     }','/* 22 */     public void actionPerformed(ActionEvent e) {','/* 23 */         t.setText("Button Clicked");','/* 24 */     }','/* 25 */ }'];
function ch15_out(lines){return '<pre class="code" data-lang="plain">'+lines.join('\n')+'</pre>'}
function ch15_row(cells,bad){return '<tr'+(bad?' class="bad"':'')+'>'+cells.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}
var ch15_TH='<table class="ch15-trace"><tr><th>Call</th><th>high.prevSpeed</th><th>History (top first)</th><th>Prints</th></tr>';

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 15',h:'Command: a switch that never knows what it switches on',hero:true,
 idea:'<p>A wall switch has two actions: flip up and flip down. Our first <code>Switch</code> class holds a <code>Light</code> and calls <code>light.turnOn()</code> itself. Then the same switch must also drive a fan (<code>start()</code>) or a garage door (<code>open()</code>), and every new device means opening Switch and editing it again.</p>'+
  '<p>Where we end up: the switch holds two small <b>command objects</b> and only ever calls <code>execute()</code> on them. Each command knows one device and one action. In use: <code>new Switch(new LightOnCommand(lamp), new LightOffCommand(lamp))</code>, then <code>s.flipUp()</code> prints <code>Light is on</code>.</p>'+
  '<p>By the end you will be able to name the five roles in any code (a switch, a Swing button, a remote control), write a concrete command with undo, a remote control and a macro command, and answer the past exam questions FC1, FC3 and FC4.</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'One flip, three objects',
 idea:'<p>The <b>client</b> (<code>main</code>) sets things up once. It creates the lamp, wraps the request "turn the lamp on" in a <code>LightOnCommand</code> object, and hands that object to the switch.</p>'+
  '<p>Later the user flips the switch. The switch is the <b>invoker</b>: it calls <code>execute()</code> on the command it holds, nothing more. The command is a <b>concrete command</b>: it holds the lamp and calls <code>lamp.turnOn()</code>. The lamp is the <b>receiver</b>, the object that does the real work. <b>Command</b> is the interface every command shares.</p>',
 b:'<div id="ch15-journey"></div>',after:'ch15_journey',
 key:'The switch talks to a command, the command talks to the light, and the switch and the light never meet.'},

{id:'final-use',s:0,t:'The whole pattern as one story',h:'The final product, in use',
 idea:'<p>Here is the client code the chapter builds toward. Two switches, one class.</p>'+
  '<p>Lines 4 and 6: each switch gets two commands, one for up and one for down. <code>s1</code> controls the lamp and <code>s2</code> the fan, yet <code>Switch</code> is the same class with no device names in it.</p>'+
  '<p>Lines 8 to 10 print:</p>'+ch15_out(['Light is on','Fan speed HIGH','Light is off'])+
  '<p>Now let\'s dive deep, starting with the obvious design and why it breaks.</p>',
 b:ch15_code(ch15_MAIN,[3,4,5,6]),
 key:'The client builds commands and hands them to switches; the switch just calls execute().'},

/* ===================== 1 The problem ===================== */
{id:'first-attempt',s:1,t:'The problem',h:'First attempt: the switch knows the light',
 idea:ch15_here('before the pattern, the obvious design.')+
  '<p>This is the code most of us would write first, and it works: <code>flipUp()</code> prints <code>Light is on</code> and <code>flipDown()</code> prints <code>Light is off</code>.</p>'+
  '<p>Look at what the switch knows. Line 2: it names the concrete <code>Light</code> class. Lines 8 and 11: the switch itself decides <i>which</i> method runs on <i>which</i> device. It is a switch that came glued to one bulb.</p>',
 b:ch15_code(ch15_FIRST,[1,7,10]),
 ex:'<p>Think about it before you go on: the same switch must now control a fan or a garage door. What would you change?</p>',
 key:'The first Switch holds a Light and calls turnOn() and turnOff() itself.'},

{id:'change-request',s:1,t:'The problem',h:'A change request: one switch for any device',
 idea:'<p>The new requirement: one <code>Switch</code> class for a light, a fan or a garage door. The usual quick fix is a device name and an if-else chain. It compiles and it runs, but three things hurt.</p>'+
  '<p>First, Switch keeps growing: every new device is another field and another branch in two methods. Second, it is easy to get wrong: <code>new Switch("Fan", ...)</code> with a capital F compiles and silently does nothing. Third, a request for undo is coming. Where would that go? Into yet another if-else chain.</p>',
 b:ch15_code(ch15_CHAIN,[1,2,3,4,8,9,10]),
 key:'The if-else switch must be edited for every device, fails silently on a typo, and has nowhere good to put undo.'},

{id:'what-went-wrong',s:1,t:'The problem',h:'What went wrong',
 idea:'<p>Four problems, and the third one is new in this chapter.</p><ol><li><b>Tight coupling.</b> Switch names every device class and its methods.</li><li><b>Not open for extension.</b> A new device means editing Switch, which breaks the Open-Closed Principle.</li><li><b>A request is not a thing.</b> A method call happens and is gone: there is nothing to store, queue or undo.</li><li><b>Fragile.</b> A typo in a device name compiles and does nothing.</li></ol>',
 b:'<table class="plain"><tr><th>Principle</th><th>Applied to the switch</th></tr>'+
  '<tr><td><b>Encapsulate what varies</b></td><td>What varies is what each flip does.</td></tr>'+
  '<tr><td><b>Program to an interface</b></td><td>The switch should know one interface, not every device.</td></tr>'+
  '<tr><td><b>Open-Closed</b></td><td>Add devices without editing the switch.</td></tr></table>'+
  '<p>So the idea of this chapter is: <b>turn each request into an object.</b> The switch only says "execute", and never knows what happens.</p>',
 key:'So far: the switch is coupled to every device. The fix: make each request an object the switch can call without knowing what it does.'},

/* ===================== 2 The redesign ===================== */
{id:'before-after',s:2,t:'The redesign',h:'The request becomes an object',
 idea:ch15_here('the redesign: who knows whom.')+
  '<p>Pick <b>After</b> in the figure. A small object now sits between the switch and each device. <code>LightOnCommand</code> knows the light and knows that "on" means <code>turnOn()</code>. <code>FanOnCommand</code> knows the fan and calls <code>start()</code>.</p>'+
  '<p>The switch has one arrow left, to the <code>Command</code> interface. The devices did not change at all, and they know nothing about commands. The device a command works on is called its <b>receiver</b>.</p>',
 b:'<div id="ch15-before"></div>',after:'ch15_before',
 key:'After the redesign the switch depends only on the Command interface; each command holds one receiver and one action.'},

{id:'command-code',s:2,t:'The redesign',h:'The Command interface and a concrete command',
 idea:'<p>The whole pattern rests on the tiny interface at the top: one method, <code>execute()</code>. It is all the switch will ever call.</p>'+
  '<p><code>LightOnCommand</code> is a <b>concrete command</b>. Lines 6 and 8: it holds its receiver, the light, which it receives in the constructor. Line 12: <code>execute()</code> calls the right action on that receiver.</p>'+
  '<p>That pairing, one receiver plus one action, is the whole job of a concrete command. <code>LightOffCommand</code> is the same class with <code>turnOff()</code>; <code>FanOnCommand</code> calls <code>fan.start()</code>.</p>',
 b:ch15_code(ch15_CMD,[1,5,7,11]),
 key:'A concrete command stores its receiver and, in execute(), calls one action on it.'},

{id:'light-flow',s:2,t:'The redesign',h:'Flip up, flip down: follow the call',
 idea:'<p>Zoom in on one device. The light needs two commands: <code>up</code> is a <code>LightOnCommand</code> and <code>down</code> is a <code>LightOffCommand</code>, and both hold the same lamp.</p>'+
  '<p>The switch keeps two <code>Command</code> fields, <code>up</code> and <code>down</code>. Step through and watch which object makes each call.</p>',
 b:'<div id="ch15-lightseq"></div><div id="ch15-lighttrace"></div>',after:'ch15_lightseq',
 steps:[
  {show:'<p><b>Flip up.</b> <code>s.flipUp()</code> calls <code>up.execute()</code>, and the command calls <code>light.turnOn()</code>. Prints <code>Light is on</code>.</p>',why:'The switch picked the up field; the command picked turnOn().'},
  {show:'<p><b>Flip down.</b> <code>s.flipDown()</code> calls <code>down.execute()</code>, which calls <code>light.turnOff()</code>. Prints <code>Light is off</code>.</p>',why:'Same path through the other command. The switch never calls turnOn() or turnOff() itself.'}],
 key:'flipUp() calls up.execute(), which calls light.turnOn(): the device method is chosen inside the command.'},

{id:'switch-client',s:2,t:'The redesign',h:'The switch and the client',
 idea:'<p>The new <code>Switch</code> is the <b>invoker</b>. It stores two commands (lines 2 and 3) and calls <code>execute()</code> on them (lines 10 and 13). It has no idea what they do, so the same class works for every device.</p>'+
  '<p>Someone still has to know everything: the <b>client</b>. In <code>main</code> it creates the devices, creates the commands with their receivers, and hands the commands to the switches, as you saw in the final product.</p>',
 b:ch15_code(ch15_SWITCH,[1,2,9,12]),
 ex:'<p><code>Light lamp = new Light();</code><br><code>Command up = new LightOnCommand(lamp);</code><br><code>Command down = new LightOffCommand(lamp);</code><br><code>Switch s = new Switch(up, down);</code></p>',
 key:'Invoker: stores commands and calls execute(). Client: creates the commands, sets their receivers, gives them to the invoker.'},

{id:'check-holds-receiver',s:2,t:'Check · The redesign',h:'True or false',
 q:'[Command Pattern] A concrete command holds a reference to its receiver and calls the receiver\'s methods inside execute().',
 o:['True','False'],a:0,
 why:'LightOnCommand keeps <code>private final Light light</code> and its execute() calls <code>light.turnOn()</code>. That is how the request reaches the receiver.',
 whyNot:{1:'Without that reference the command could not reach the device. The switch has no reference to the light, so the command must.'},
 hint:'Look at the fields of LightOnCommand.',src:'Practice exam: practice quiz (Term 251), question 1 (d)'},

{id:'garage-door',s:2,t:'The redesign',h:'The payoff: adding a garage door',
 idea:'<p>Remember the change request that broke the first design? Here it is again. We add <code>DoorOpenCommand</code> and <code>DoorCloseCommand</code>, then wire them in <code>main</code> with four lines.</p>'+
  '<table class="plain"><tr><th>Class</th><th>Change needed</th></tr><tr><td>Switch</td><td>None</td></tr><tr><td>Light, Fan, GarageDoor</td><td>None</td></tr><tr><td>Light and Fan commands</td><td>None</td></tr><tr><td>DoorOpenCommand, DoorCloseCommand</td><td>New classes</td></tr><tr><td>Client (main)</td><td>4 lines</td></tr></table>',
 b:ch15_code(ch15_DOOR,[0,5]),
 ex:'<p>Switch is closed for modification and open for extension. Compare the facade of Chapter 14, which itself had to be edited when the subsystem changed.</p>',
 key:'A new device means new command classes and a few client lines; no existing class is edited.'},

{id:'check-new-device',s:2,t:'Check · The redesign',h:'Which classes change?',
 q:'We add a TV with <code>on()</code> and <code>off()</code> to the command-based design. Which existing classes must be edited?',
 o:['None: we add TvOnCommand and TvOffCommand and wire them in main','Switch','Command','Light and Fan'],a:0,
 why:'Switch knows only Command, and the devices know nothing about commands. Two new command classes plus a few lines in main are enough.',
 whyNot:{1:'Switch only calls execute(); it never names a device.',2:'Command still has the one method every command needs.',3:'Devices are independent receivers; a new device does not touch them.'},
 hint:'Look back at the table of changes for the garage door.',src:'Generated: written for this deck from '+ch15_SLIDES+', slides 11 and 26'},

/* ===================== 3 The pattern ===================== */
{id:'intent',s:3,t:'The pattern',h:'The intent, word for word',
 idea:ch15_here('the design has a name. First its intent, then its roles.')+
  '<p><mark>Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.</mark></p><p>Also known as <b>Action</b> and <b>Transaction</b>.</p>'+
  '<p>The last two phrases are the reason the pattern exists. A method call happens and is gone. An object can be kept, passed around, and reversed.</p>',
 b:'<table class="plain"><tr><th>Intent phrase</th><th>In the switch example</th></tr>'+
  '<tr><td>encapsulate a request as an object</td><td>"turn on the lamp" becomes a LightOnCommand object</td></tr>'+
  '<tr><td>parameterize clients with different requests</td><td>the same Switch class works with any command</td></tr>'+
  '<tr><td>queue or log requests</td><td>commands can be kept in a list, or saved to a file</td></tr>'+
  '<tr><td>support undoable operations</td><td>a command can also know how to reverse itself (later in this chapter)</td></tr></table>',
 key:'Intent: encapsulate a request as an object, so clients can be parameterized with requests, requests can be queued or logged, and operations can be undone.'},

{id:'check-intent',s:3,t:'Check · Intent',h:'Name the pattern',
 q:'Which pattern wraps a request in an object so it can be queued, logged, or undone?',
 o:['Strategy','Command','Observer','Facade'],a:1,
 why:'Command: the request becomes an object (with execute and, for undo, undo).',
 whyNot:{0:'Strategy wraps a way of doing a task (an algorithm), not a request to store or undo.',2:'Observer notifies dependents when a subject changes.',3:'Facade gives one simpler interface to a subsystem.'},
 hint:'Queue, log, undo: the intent\'s last phrases.',src:'Practice exam: practice final (Term 251), question 2 (a)'},

{id:'structure',s:3,t:'The pattern',h:'The structure and the five roles',
 idea:'<p>Read the diagram from the <b>Invoker</b>: it holds a <b>Command</b> (the diamond) and only calls <code>execute()</code>. <b>ConcreteCommand</b> implements Command, keeps a reference to its <b>Receiver</b>, and its <code>execute()</code> calls <code>receiver.action()</code>, as the note says. The <b>Client</b> creates the concrete command and gives it its receiver. <code>state</code> is whatever a command keeps, for example for undo.</p>'+
  '<p>Use the select to put other examples\' names on the same boxes. That is exactly the skill past exam FC3 tests.</p>',
 b:'<div id="ch15-uml"></div>',after:'ch15_uml',
 key:'Only the concrete command has an arrow to the receiver. The invoker never sees the receiver.'},

{id:'participants',s:3,t:'The pattern',h:'Who does what: the participants',
 idea:'<p>The same five roles, now with their responsibilities as the GoF book words them. Read across each row.</p><p>The line that exams like is in the Invoker row: it <b>asks</b> the command to carry out the request. It does not create commands and does not know the receiver. And note that any class can be a receiver; it implements nothing special.</p>',
 b:'<table class="plain"><tr><th>Participant</th><th>Responsibility</th></tr>'+
  '<tr><td><b>Command</b><br>(Command)</td><td>Declares an interface for executing an operation.</td></tr>'+
  '<tr><td><b>ConcreteCommand</b><br>(LightOnCommand, FanOnCommand)</td><td>Binds a receiver to an action. Implements execute() by calling the receiver\'s operation(s).</td></tr>'+
  '<tr><td><b>Client</b><br>(Main)</td><td>Creates a ConcreteCommand and sets its receiver.</td></tr>'+
  '<tr><td><b>Invoker</b><br>(Switch)</td><td>Asks the command to carry out the request.</td></tr>'+
  '<tr><td><b>Receiver</b><br>(Light, Fan, GarageDoor)</td><td>Knows how to do the work. Any class can be a receiver.</td></tr></table>',
 key:'The invoker and the receiver never meet: the command sits between them.'},

{id:'check-creates',s:3,t:'Check · Roles',h:'True or false',
 q:'True or false: [Command] The Invoker is responsible for creating Concrete Commands.',
 o:['True','False'],a:1,
 why:'The client creates the concrete command, tells it its receiver, and hands it to the invoker. The invoker only stores the command and calls execute().',
 whyNot:{0:'Switch receives its commands in the constructor; main creates them. Creating is the Client row.'},
 hint:'Who wrote <code>new LightOnCommand(lamp)</code>?',src:'Past exam: FC1 (b)'},

{id:'collaborations',s:3,t:'The pattern',h:'Collaborations: set up now, run later',
 idea:'<p>The objects work together in two phases with a time gap between them. Step through.</p>'+
  '<p>The gap is the whole point: the request was created long before it was carried out. That is what lets a command wait in a slot, sit in a queue, or be run again.</p>',
 b:'<div id="ch15-collab"></div><div id="ch15-collabtrace"></div>',after:'ch15_collab',
 steps:[
  {show:'<p><b>Set-up.</b> The <b>client</b> creates the command and sets its receiver: <code>new LightOnCommand(lamp)</code>. Then it gives the command to the <b>invoker</b>, which stores it: <code>new Switch(cmd, ...)</code>.</p>',why:'Steps 1 and 2: client creates, invoker stores.'},
  {show:'<p><b>Later.</b> The user flips the switch. The <b>invoker</b> calls <code>execute()</code>. The <b>command</b> calls <code>turnOn()</code> on its receiver. (An undoable command first saves the state it will need.)</p>',why:'Steps 3 and 4: invoker calls execute(), command calls the receiver.'}],
 key:'Client creates the command and sets its receiver; invoker stores it; later the invoker calls execute() and the command calls the receiver.'},

{id:'check-invoker-knows',s:3,t:'Check · Roles',h:'True or false',
 q:'[Command Pattern] The invoker must know which receiver will carry out the request.',
 o:['True','False'],a:1,
 why:'The invoker only calls execute(); it does not know the receiver. Only the concrete command does.',
 whyNot:{0:'Switch has two Command fields and no Light field. Watch for "must" in a true-or-false statement.'},
 hint:'What fields does Switch have?',src:'Practice exam: practice final (Term 251), question 1 (i)'},

{id:'check-decouple',s:3,t:'Check · Purpose',h:'What does Command decouple?',
 q:'The purpose of the command pattern is to decouple:',
 o:['Invoker from App','Receiver from Invoker','Concrete command from Invoker','App from receiver'],a:1,
 why:'The invoker (a switch, a button, a remote slot) knows only the Command interface, never who does the work. So receivers can change without touching the invoker.',
 whyNot:{0:'The app (client) still creates the invoker and hands it commands.',2:'The invoker holds and calls the command, through the Command interface.',3:'The app creates the receiver and passes it to the command, so it knows it.'},
 hint:'Which two objects never meet?',src:'Past exam: FC4 (c) and FC1 (c)'},

{id:'applicability',s:3,t:'The pattern',h:'When to use Command',
 idea:'<p>Use the Command pattern when you want to:</p><ol><li><b>Parameterize objects with an action to perform</b>: a switch or a button, set up with any command.</li><li><b>Specify, queue and run requests at different times</b>: jobs on a queue, run later by a worker thread.</li><li><b>Support undo</b>: a command stores what it needs to reverse itself.</li><li><b>Log changes so they can be reapplied after a crash</b>: save commands to a file, run them again.</li><li><b>Build high-level operations from primitive ones</b> (transactions): a "leaving home" macro.</li></ol>',
 key:'Five uses: parameterize, queue, undo, log and replay, build transactions. All need the request to be an object.'},

/* ===================== 4 You have used it ===================== */
{id:'swing',s:4,t:'You have used it',h:'A Swing button is an invoker',
 idea:ch15_here('the same roles in code you have already written.')+
  '<p>When a <code>JButton</code> is clicked, does it know what happens? No. The code that decides is handed to it as an object and run later, exactly like a command given to a switch.</p>'+
  '<p><b>Invoker</b>: <code>JButton</code>, it calls the listener. <b>Command</b>: <code>ActionListener</code>, with <code>actionPerformed()</code> as execute(). <b>ConcreteCommand</b>: the listener class. <b>Receiver</b>: <code>textField</code>, which does the real work.</p><p>Switch versions: all three behave the same.</p>',
 b:'<div id="ch15-swing"></div>',after:'ch15_swing',
 classes:[
  {k:'Anonymous class',show:ch15_code(['JButton button = new JButton("Press Me");','button.addActionListener(new ActionListener() {','    public void actionPerformed(ActionEvent e) {','        textField.setText("Pressed Me");','    }','});'],[1,2,3,4]),why:'The highlighted part is an object handed to the button, to be run later, when someone clicks.'},
  {k:'Named class',show:ch15_code(['private class MyActionListener implements ActionListener {','    public void actionPerformed(ActionEvent e) {','        textField.setText("Pressed Me");','    }','}','','JButton button = new JButton("Press Me");','button.addActionListener(new MyActionListener());'],[0,7]),why:'Give the anonymous class a name: <code>MyActionListener implements ActionListener</code> just like <code>LightOnCommand implements Command</code>.'},
  {k:'Lambda',show:ch15_code(['JButton button = new JButton("Press Me");','button.addActionListener(e -> textField.setText("Pressed Me"));'],[1]),why:'The lambda is the same concrete command without a name. A <code>Runnable</code> given to a Thread or a Timer is also a command: <code>run()</code> is execute().'}],
 key:'JButton = Invoker, ActionListener = Command, the listener class = ConcreteCommand, the text field = Receiver.'},

{id:'check-fc3',s:4,t:'Check · Roles in code',h:'Find the concrete command',
 q:'<p>Consider the following code:</p>'+ch15_code(ch15_FC3)+'<p>Identify the <b>Concrete Command</b>.</p>',
 o:['MyFrame','Button','TextField','MyActionListener','ActionListener'],a:3,
 why:'MyActionListener implements the command interface (ActionListener, whose actionPerformed plays execute()), keeps its receiver (line 18) and calls it (line 23). The other roles: Button is the invoker, TextField the receiver, ActionListener the Command interface, MyFrame the client that wires everything (line 14).',
 whyNot:{0:'MyFrame is the client: it creates the listener and gives it to the button (line 14).',1:'Button is the invoker: it holds the listener and calls it on a click.',2:'TextField is the receiver: setText does the real work.',4:'ActionListener is the Command interface, not a concrete class.'},
 hint:'Which class implements the interface and holds the receiver?',src:'Past exam: FC3 (c)'},

/* ===================== 5 Undo and macros ===================== */
{id:'undo-code',s:5,t:'Undo and macros',h:'Adding undo',
 idea:ch15_here('requests are objects now, so we can keep them. First payoff: undo.')+
  '<p>Two changes. <code>Command</code> gets an <code>undo()</code> method, and each concrete command implements it as the <b>opposite action</b>: the undo of "on" is "off".</p>'+
  '<p>The switch keeps a <b>history</b> of the commands it ran, as a stack: last in, first out. Its <code>undo()</code> pops the last command and asks it to undo itself. The switch still has no idea what undo means for a light.</p>',
 b:ch15_code(ch15_UNDO,[2,6,7,11,15,21]),
 ex:'<p><code>ArrayDeque</code> is Java\'s modern stack: <code>push</code> puts on top, <code>pop</code> takes the top off.</p><p>The cost: adding <code>undo()</code> to Command means editing every command class we already have. So decide early whether commands need undo.</p>',
 key:'undo() does the opposite action; the invoker remembers what ran (a history stack) and calls undo() on it.'},

{id:'undo-run',s:5,t:'Undo and macros',h:'Run it: two flips, two undos',
 idea:'<p>Run <code>s.flipUp(); s.flipDown(); s.undo(); s.undo();</code> on a switch with the light commands, and watch the history stack. The top of the stack is drawn first.</p>'+
  '<p>Notice that the first undo reverses the <b>last</b> flip. That is what "last in, first out" buys you.</p>',
 b:'<div id="ch15-undorun"></div>',after:'ch15_undorun',
 steps:[
  {show:'<p><code>s.flipUp()</code>: <code>up.execute()</code> prints <code>Light is on</code>, then <code>history.push(up)</code>.</p>'+ch15_stack(['up']),why:'Every flip runs a command and remembers it.'},
  {show:'<p><code>s.flipDown()</code>: <code>down.execute()</code> prints <code>Light is off</code>, then <code>history.push(down)</code>.</p>'+ch15_stack(['down','up']),why:'down is now on top.'},
  {show:'<p><code>s.undo()</code>: <code>pop()</code> returns down; <code>down.undo()</code> calls <code>light.turnOn()</code>. Prints <code>Light is on</code>.</p>'+ch15_stack(['up']),why:'The undo of off is on.'},
  {show:'<p><code>s.undo()</code>: <code>pop()</code> returns up; <code>up.undo()</code> calls <code>light.turnOff()</code>. Prints <code>Light is off</code>.</p>'+ch15_stack([]),why:'Output in full: on, off, on, off.'}],
 key:'The history is a stack: the last command run is the first one undone.'},

{id:'remote-control',s:5,t:'Undo and macros',h:'The same invoker as a remote control',
 idea:'<p>Exams often use Head First\'s version of the invoker: a <code>RemoteControl</code> with several <b>slots</b> and one Undo button. The roles do not change: the remote is the invoker, the light is the receiver.</p>'+
  '<p><code>setCommand</code> stores a command in a slot (the client calls it). <code>buttonPressed</code> executes the slot\'s command and <b>remembers it</b> in <code>lastCommand</code>. <code>undoButtonPressed</code> calls <code>undo()</code> on that last command. One field instead of a stack means one level of undo.</p>',
 b:ch15_code(ch15_REMOTE,[1,2,9,10,15]),
 ex:'<p>The null checks guard empty slots. Head First avoids them with a <code>NoCommand</code> whose execute() does nothing, put in every empty slot.</p>',
 key:'RemoteControl: Command[] slots, lastCommand; buttonPressed executes and remembers; undoButtonPressed calls lastCommand.undo().'},

{id:'check-remote-roles',s:5,t:'Check · Roles',h:'Fill in the roles',
 q:'In the smart-home design, RemoteControl is the ______ and Light is the ______.',
 o:['Invoker, Receiver','Receiver, Invoker','Client, Receiver','Invoker, Concrete Command'],a:0,
 why:'RemoteControl stores and triggers commands (Invoker). Light does the real work (Receiver).',
 whyNot:{1:'Swapped: the remote asks, the light does the work.',2:'The client is the code that calls setCommand with new commands; the remote only stores and triggers them.',3:'Light implements no Command interface; LightOnCommand is the concrete command.'},
 hint:'Who presses, and who turns on?',src:'Practice exam: practice final (Term 251), question 11 (c)'},

{id:'undo-state',s:5,t:'Undo and macros',h:'Some undos need saved state',
 idea:'<p>Turning a light off is easy to reverse. Setting a fan to HIGH is not: to undo it, you must know what the speed was <i>before</i>.</p>'+
  '<p>So the command saves it. Line 3: a <code>prevSpeed</code> field. Line 9: <code>execute()</code> saves the old speed <b>before</b> changing anything, because after line 10 the old speed is gone. Line 13: <code>undo()</code> puts it back.</p>'+
  '<p>This saved value is the <code>state</code> in the structure diagram.</p>',
 b:ch15_code(ch15_FAN,[2,8,12]),
 key:'An undoable command saves the state it needs in execute(), before the change, and restores it in undo().'},

{id:'undo-pitfall',s:5,t:'Undo and macros',h:'Run it, then break it',
 idea:'<p>The fan starts OFF. Its switch has <code>FanHighCommand</code> as up and <code>FanLowCommand</code> as down; each command has its own <code>prevSpeed</code>.</p>'+
  '<p>Pick the second run. The same <code>FanHighCommand</code> object runs twice and is pushed twice, so its second <code>execute()</code> overwrites <code>prevSpeed</code>. Both history entries share one saved value, and the last undo restores the wrong speed.</p>'+
  '<p>The fix: copy the command before putting it on the history, or create a new command for each request.</p>',
 b:'<div id="ch15-fanrun"></div>',after:'ch15_fanrun',
 classes:[
  {k:'Up, down, undo, undo',show:ch15_TH+ch15_row(['<code>f.flipUp()</code>','OFF','high','Fan speed HIGH'])+ch15_row(['<code>f.flipDown()</code>','OFF','low, high','Fan speed LOW'])+ch15_row(['<code>f.undo()</code>','OFF','high','Fan speed HIGH'])+ch15_row(['<code>f.undo()</code>','OFF','(empty)','Fan speed OFF'])+'</table>',
   why:'Correct: each undo puts back the speed from before. (The first undo uses the low command\'s own prevSpeed, HIGH.)'},
  {k:'Up, down, up, then three undos',show:ch15_TH+ch15_row(['<code>f.flipUp()</code>','OFF','high','Fan speed HIGH'])+ch15_row(['<code>f.flipDown()</code>','OFF','low, high','Fan speed LOW'])+ch15_row(['<code>f.flipUp()</code>','LOW','high, low, high','Fan speed HIGH'],1)+ch15_row(['<code>f.undo()</code>','LOW','low, high','Fan speed LOW'])+ch15_row(['<code>f.undo()</code>','LOW','high','Fan speed HIGH'])+ch15_row(['<code>f.undo()</code>','LOW','(empty)','Fan speed LOW'],1)+'</table>',
   why:'Wrong at the end: the fan should be back to OFF, but it is LOW. The bold row is where the saved OFF was overwritten.'}],
 key:'A stateful command pushed twice shares one saved value; copy it before storing it, or create a fresh command per request.'},

{id:'macro',s:5,t:'Undo and macros',h:'Macro commands: many requests as one',
 idea:'<p>A "leaving home" button should turn off the light, turn off the fan and close the door. A <code>MacroCommand</code> is a <b>command made of commands</b>: it stores a list and its <code>execute()</code> runs them in order.</p>'+
  '<p>Because it implements <code>Command</code>, any switch can run it without telling it apart from a simple command (this is the Composite idea). Its <code>undo()</code> runs the parts in <b>reverse order</b>, so the last thing done is undone first.</p>'+
  '<p>Output:</p>'+ch15_out(['Light is off','Fan speed OFF','Garage door closed','Garage door open','Fan speed HIGH','Light is on']),
 b:ch15_code(ch15_MACRO,[7,10,11]),
 ex:'<p>Like a facade? <code>watchMovie()</code> fixed its steps in code. A macro is put together at run time, from any commands.</p>',
 key:'MacroCommand implements Command, executes its list in order and undoes it in reverse order.'},

{id:'check-macro',s:5,t:'Check · Macro',h:'True or false',
 q:'[Command Pattern] A macro command can execute a list of other commands with a single call to execute().',
 o:['True','False'],a:0,
 why:'MacroCommand holds a list of commands and its execute() runs them all: <code>leave.execute()</code> turned off the light and the fan and closed the door.',
 whyNot:{1:'That one call is exactly what the leaving-home button does.'},
 hint:'What does leave.execute() print?',src:'Practice exam: practice quiz (Term 251), question 1 (c)'},

/* ===================== 6 Trade-offs ===================== */
{id:'consequences',s:6,t:'Trade-offs',h:'Benefits and liabilities',
 idea:ch15_here('what the pattern costs, and the choices it leaves you.')+
  '<p><b>Benefits</b></p><ul><li><b>Decouples invoker and receiver</b>: the switch does not know who does the work, or how.</li><li><b>Commands are objects</b>: they can be stored, passed around, queued and logged.</li><li><b>Commands can be combined</b>: a macro is made of other commands.</li><li><b>Easy to add new commands</b>: no existing class changes.</li></ul>',
 b:'<p><b>Liabilities</b></p><ul><li><b>Many small classes</b>: one class for each action on each device. Ten devices with on and off is 20 classes.</li><li><b>Undo can be hard</b>: a command may need to save a lot of state.</li><li><b>Harder to follow</b>: to know who does the work, you must look inside each command.</li><li><b>Stored state needs care</b>: a command in a history may have to be copied.</li></ul>',
 key:'Headline benefit: the invoker is decoupled from the receiver. Headline cost: many small classes.'},

{id:'design-decisions',s:6,t:'Trade-offs',h:'Four design decisions',
 idea:'<ol><li><b>How smart is a command?</b> Anywhere from "just calls the receiver" (ours) to "does all the work itself, with no receiver".</li><li><b>A lambda as a command?</b> If Command has only <code>execute()</code>, yes: it is a functional interface, so no new classes. Not if it also needs <code>undo()</code>.</li><li><b>Stateful commands in a history.</b> Copy them before they go on the history, or create them fresh each time.</li><li><b>A switch with no command?</b> Give it an empty command (NoCommand) instead of null, so the invoker never checks for null.</li></ol>',
 b:ch15_code(['// a lambda as the concrete command (Command has only execute())','Command up = () -> lamp.turnOn();','','// an empty command for an unassigned slot','class NoCommand implements Command {','    public void execute() { }','}']),
 key:'Lambdas work only for execute()-only commands; NoCommand replaces null checks; stored stateful commands must be copied.'},

{id:'related',s:6,t:'Trade-offs',h:'Command and its look-alikes',
 idea:'<p>Switch-plus-Command looks exactly like Context-plus-Strategy from Chapter 12 in code. The difference is the intent. A strategy is <b>how</b> to do one job the context already has. A command <b>is</b> the job, as an object, which can be stored, queued and undone.</p><p>This comparison is background, not exam material; the Facade row repeats a point you have already met.</p>',
 b:'<table class="plain"><tr><th>Pattern</th><th>Compared with Command</th></tr>'+
  '<tr><td>Strategy</td><td>Same shape in code; a command is what to do, and can be stored or undone</td></tr>'+
  '<tr><td>Composite</td><td>A macro command is a composite of commands</td></tr>'+
  '<tr><td>Prototype</td><td>Copy a command before putting it on the history</td></tr>'+
  '<tr><td>Memento</td><td>Can keep the state that undo needs</td></tr>'+
  '<tr><td>Facade</td><td>watchMovie() fixes its steps in code; a macro is built at run time</td></tr></table>',
 key:'Strategy and Command look alike in code; the difference is the intent.'},

/* ===================== 7 Mixed review ===================== */
{id:'check-lambda',s:7,t:'Check · Mixed review',h:'Find the invoker',
 q:'In <code>button.addActionListener(e -&gt; label.setText("Hi"))</code>, which object is the invoker?',
 o:['button','the lambda','label','ActionListener'],a:0,
 why:'The JButton holds the listener and calls it on a click without knowing what it does. The lambda is the concrete command, ActionListener the Command interface, and label the receiver.',
 whyNot:{1:'The lambda is the concrete command, without a name.',2:'label does the work: it is the receiver.',3:'ActionListener is the Command interface.'},
 hint:'Who calls, without knowing what happens?',src:'Generated: written for this deck from '+ch15_SLIDES+', slides 16 and 26'},

{id:'check-tv-role',s:7,t:'Check · Mixed review',h:'Name the role',
 q:'In the TV design (TVOnCommand holds a TV and calls tv.on()), the TV class plays the role of the:',
 o:['Invoker','Receiver','Client','Command'],a:1,
 why:'Receiver. The TV does the real work when the command executes.',
 whyNot:{0:'The invoker is whatever holds TVOnCommand and calls execute(), such as a remote.',2:'The client creates TVOnCommand and gives it the TV.',3:'Command is the interface TVOnCommand implements.'},
 hint:'Which object does the real work?',src:'Practice exam: practice quiz (Term 251), question 4 (b)'},

{id:'check-prevspeed',s:7,t:'Check · Mixed review',h:'Why save first?',
 q:'Why does <code>FanHighCommand</code> save the fan speed in execute(), before changing it?',
 o:['Because undo must restore the speed from before execute() ran','Because the switch needs the speed to choose a command','Because Fan cannot store its own speed','Because execute() must return the old speed'],a:0,
 why:'After <code>fan.setSpeed(Fan.HIGH)</code> the old speed is gone, so undo could not know what to put back.',
 whyNot:{1:'The switch never looks at the fan; it only calls execute().',2:'Fan does store its speed; the command needs the old value.',3:'execute() returns void.'},
 hint:'What is lost after line 10?',src:'Generated: written for this deck from '+ch15_SLIDES+', slides 21 and 26'},

{id:'story-recap',s:7,t:'Recap',h:'Explain Command in your own words',
 idea:'<p>Before you read on, say it in your own words (the tutor can check): what problem does Command solve, which object knows which, and what does turning a request into an object make possible?</p>'+
  '<p>Then compare with the chain:</p><ol><li>A switch that calls the light directly is glued to one device, and an if-else chain makes it worse. So each request becomes a <b>command object</b> with <code>execute()</code>.</li><li>The switch (<b>invoker</b>) holds commands; each <b>concrete command</b> binds a <b>receiver</b> to an action; the <b>client</b> wires them. New device, new classes, no edits.</li><li>Requests are objects, so they can be kept: <b>undo</b> (opposite action, a history or lastCommand, saved state) and <b>macros</b> (undone in reverse).</li><li>The price: many small classes, and flow that is harder to follow.</li></ol>'+
  '<p><b>Next:</b> Template Method, where an algorithm\'s steps stay fixed in a superclass and subclasses fill in some of them.</p>',
 key:'Command turns a request into an object, so the invoker never knows the receiver, and requests can be stored, queued, logged and undone.'},

{id:'summary',s:7,t:'Summary',h:'Chapter 15 on one page',
 b:'<table class="plain"><tr><th>Topic</th><th>Remember</th></tr>'+
  '<tr><td>Intent</td><td>Encapsulate a request as an object: parameterize clients, queue or log requests, support undo</td></tr>'+
  '<tr><td>Roles</td><td>Client creates; Invoker stores and calls execute(); ConcreteCommand binds receiver + action; Receiver does the work</td></tr>'+
  '<tr><td>Decouples</td><td>Invoker from receiver</td></tr>'+
  '<tr><td>Extending</td><td>New command classes; Switch and devices unchanged</td></tr>'+
  '<tr><td>Swing</td><td>JButton invoker, ActionListener command, listener class concrete command, TextField receiver</td></tr>'+
  '<tr><td>Undo</td><td>Opposite action; lastCommand or a history stack; save state before the change</td></tr>'+
  '<tr><td>Macro</td><td>Command of commands; undo in reverse order</td></tr>'+
  '<tr><td>Costs</td><td>Many small classes, hard undo, harder to follow, stored state needs copying</td></tr></table>'},

{id:'concept-index',s:7,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Why the first designs fail</td><td>What went wrong</td></tr>'+
  '<tr><td>Who knows whom</td><td>The request becomes an object</td></tr>'+
  '<tr><td>Concrete command code</td><td>The Command interface and a concrete command</td></tr>'+
  '<tr><td>Invoker and client code</td><td>The switch and the client</td></tr>'+
  '<tr><td>Open-Closed payoff</td><td>The payoff: adding a garage door</td></tr>'+
  '<tr><td>Intent</td><td>The intent, word for word</td></tr>'+
  '<tr><td>Class diagram, roles</td><td>The structure and the five roles</td></tr>'+
  '<tr><td>Responsibilities</td><td>Who does what: the participants</td></tr>'+
  '<tr><td>Two phases</td><td>Collaborations: set up now, run later</td></tr>'+
  '<tr><td>Swing listeners</td><td>A Swing button is an invoker</td></tr>'+
  '<tr><td>Undo, history stack</td><td>Adding undo / Run it: two flips, two undos</td></tr>'+
  '<tr><td>RemoteControl, lastCommand</td><td>The same invoker as a remote control</td></tr>'+
  '<tr><td>Saved state, pitfall</td><td>Some undos need saved state / Run it, then break it</td></tr>'+
  '<tr><td>MacroCommand</td><td>Macro commands: many requests as one</td></tr>'+
  '<tr><td>Benefits, liabilities</td><td>Benefits and liabilities</td></tr></table>'},

{id:'finish',s:7,t:'Finish',finish:true}
);
