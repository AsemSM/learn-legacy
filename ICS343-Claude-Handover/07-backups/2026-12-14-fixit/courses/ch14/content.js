/* SWE 316 Chapter 14: Facade Pattern and the Principle of Least Knowledge. Source: Lecture-14 (27 slides: home theater, SoundBar,
   compiler, packages, Car.start, WeatherApp) plus past exam FC1, FC2, FC4, FC5, FC6 and the practice final and quiz. Story spine: STORY.md. Slide ids are stable. */
var LESSON={name:'Facade Pattern',
  sections:['Start','The problem','The redesign','The pattern','Design decisions','Related patterns','Least Knowledge','Mixed review'],
  keyPoints:[
   'Intent: <mark>provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.</mark>',
   'Participants: <b>Facade</b> (HomeTheaterFacade: knows which subsystem classes handle a request, delegates to them) and <b>subsystem classes</b> (Lights, Screen, Projector, Amplifier, Player: do the work, keep no reference to the facade). The client is not a GoF participant.',
   'Facade reduces coupling between clients and the subsystem (5 classes become 1); it adds no new feature and does not hide the subsystem unless you choose to (package-private classes).',
   'Benefits: shields clients, weak coupling, does not hide the subsystem, supports layering. Liabilities: can become a god class, less control, still coupled to the subsystem, one more class.',
   'Facade vs Adapter vs Decorator vs Command: all wrap, the intent differs. Facade simplifies many objects, Adapter converts one interface, Decorator adds responsibilities and keeps the interface, Command turns a request into an object.',
   'Least Knowledge (Law of Demeter): talk only to your immediate friends. Call only methods of the object itself, a parameter, an object the method creates, or a component (HAS-A). Do not call methods on objects returned from other methods.',
   'Violation: <code>car.getEngine()<wbr>.getFuelInjector()<wbr>.readFuelLevel()</code>. Fix: <code>car.readFuelLevel()</code>. Cost: more wrapper methods.'],
  reading:'Lecture 14 slides (Facade Design Pattern); GoF Design Patterns p. 185; Head First Design Patterns, Chapter 7'};

function ch14_code(lines,hl){return ch14_pre(lines,hl)}
function ch14_out(lines){return '<pre class="code" data-lang="plain">'+lines.join('\n')+'</pre>'}
function ch14_here(t){return '<p class="muted"><b>You are here:</b> '+t+'</p>'}
var ch14_SLIDES='Ch14 slides (Lecture-14 - Facade Design Pattern.pptx)';
var ch14_CLIENT=['public class MovieNight {','    public static void main(String[] args) {','        Lights lights = new Lights();','        Screen screen = new Screen();','        Projector projector = new Projector();','        Amplifier amp = new Amplifier();','        Player player = new Player();','','        lights.dim(10);','        screen.down();','        projector.on();','        amp.on();','        amp.setVolume(5);','        player.play("Inception");','    }','}'];
var ch14_FACADE=['public class HomeTheaterFacade {','    private final Lights lights = new Lights();','    private final Screen screen = new Screen();','    private final Projector projector = new Projector();','    private final Amplifier amp = new Amplifier();','    private final Player player = new Player();','','    public void watchMovie(String movie) {','        lights.dim(10);','        screen.down();','        projector.on();','        amp.on();','        amp.setVolume(5);','        player.play(movie);','    }','','    public void endMovie() {','        player.stop();','        amp.off();','        projector.off();','        screen.up();','        lights.on();','    }','}'];
var ch14_FACADE_CTOR=['public class HomeTheaterFacade {','    private final Lights lights;','    private final Screen screen;','    private final Projector projector;','    private final Amplifier amp;','    private final Player player;','','    public HomeTheaterFacade(Lights lights, Screen screen,','            Projector projector, Amplifier amp, Player player) {','        this.lights = lights;','        this.screen = screen;','        this.projector = projector;','        this.amp = amp;','        this.player = player;','    }','    // watchMovie(movie) and endMovie(): the same calls as before','}','','// the client now builds the parts and passes them in','HomeTheaterFacade theater = new HomeTheaterFacade(','        lights, screen, projector, amp, player);'];
var ch14_SIMPLE=['public class MovieNight {','    public static void main(String[] args) {','        HomeTheaterFacade theater = new HomeTheaterFacade();','','        theater.watchMovie("Inception");','        theater.endMovie();','    }','}'];
var ch14_CAR=['public class Car {','    private Engine engine = new Engine();','','    public void start(Key key) {','        Doors doors = new Doors();','        boolean ok = key.turns();','        if (ok) {','            engine.start();','            updateDashboard();','            doors.lock();','        }','    }','    private void updateDashboard() { ... }','}'];
var ch14_WAPP=['public class WeatherApp {','    private Station station;','','    public float getTemp() {','        return station.getThermometer()','                      .getTemperature()','                      .getCelsius();','    }','}'];
var ch14_SHOP=['public class ShopApp {','    public static void main(String[] args) {','        Inventory inventory = new Inventory();','        Payment payment = new Payment();','        Shipping shipping = new Shipping();','        inventory.reserve("Laptop");','        payment.charge("4111-1111", 3500);','        shipping.schedule("Laptop", "Dhahran");','    }','}'];
var ch14_ORDER=['class OrderFacade {','    private Inventory inventory = new Inventory();','    private Payment payment = new Payment();','    private Shipping shipping = new Shipping();','    public void placeOrder(String item, String card,','                           double amount, String city) {','        inventory.reserve(item);','        payment.charge(card, amount);','        shipping.schedule(item, city);','    }','}','// new client call: ShopApp has one friend','new OrderFacade().placeOrder("Laptop", "4111-1111",','                             3500, "Dhahran");'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 316 · Chapter 14',h:'Facade: one simple entry point to a complex subsystem',hero:true,
 idea:'<p>You want to watch a movie at home. Behind that wish sit five classes: lights to dim, a screen to lower, a projector to switch on, an amplifier to set, a player to start. Today every client creates all five and makes six calls in exactly the right order. A second client copies the steps and loses one. Replace the amplifier and every client must be edited.</p>'+
  '<p>Where we end up: one class, <code>HomeTheaterFacade</code>, stands in front of the five. It knows them and the order, and a client calls a single method: <code>theater.watchMovie("Inception")</code>, later <code>theater.endMovie()</code>. Along the way you meet the principle behind it: talk only to your immediate friends.</p>'+
  '<p>By the end you can state the Facade intent word for word, name its participants, write a facade with a constructor, tell Facade from Adapter, Decorator and Command, spot a Least Knowledge violation, draw it as a detailed class diagram and fix it with a wrapper method: past exam questions FC1, FC2, FC4, FC5 and FC6.</p>'},

{id:'journey',s:0,t:'The whole pattern as one story',h:'One call in, many calls out',
 idea:'<p>Meet the cast. <b>MovieNight</b> is the client: it only wants a movie. The five devices are the <b>subsystem classes</b>: each does one small job well. <code>theater</code> is the <b>facade</b>: one object in front of all of them.</p>'+
  '<p>The client makes one call. The facade turns it into the right calls on the right devices, in the right order. Switch the select to <code>endMovie()</code> and watch the order reverse.</p>',
 b:'<div id="ch14-journey"></div>',after:'ch14_journey',
 key:'The client talks to the facade; the facade talks to the subsystem; the subsystem never talks back.'},

{id:'final-use',s:0,t:'The whole pattern as one story',h:'The final product, in use',
 idea:'<p>Here is the client the chapter builds toward. Line 3: the client knows one class. Lines 5 and 6: one call for each thing it wants.</p>'+
  '<p>It prints the same eleven lines as the long version, from <code>Lights dimmed to 10%</code> to <code>Lights on</code>. Five classes and eleven calls became one class and two calls.</p>'+
  '<p>Now let\'s dive deep, starting with the client that does everything itself.</p>',
 b:ch14_code(ch14_SIMPLE,[2,4,5]),
 key:'With a facade, a full movie night is one object and two calls.'},

/* ===================== 1 The problem ===================== */
{id:'problem',s:1,t:'The problem',h:'First attempt: the client does everything',
 idea:ch14_here('before the pattern, the obvious client.')+
  '<p>Each of the five classes is small and focused, which is good design. Now look at the client. Lines 3 to 7: it knows all five subsystem classes. Lines 9 to 14: it knows every step and the right order.</p>'+
  '<p>Think about it for a minute: what if a second client needs to do the same thing? What if the amplifier is replaced?</p>',
 b:ch14_code(ch14_CLIENT,[2,3,4,5,6,8,9,10,11,12,13]),
 key:'The subsystem classes are fine. The trouble is how much each client has to know to use them.'},

{id:'change-request',s:1,t:'The problem',h:'A change request: new client, new hardware',
 idea:'<p>Two requests arrive together. A phone app, <code>RemoteApp</code>, must start movies too, so the six steps are copied. And a <code>SoundBar</code> replaces the Amplifier: same job, different method names.</p>'+
  '<p>Now look at the copied client. <code>screen.down()</code> was lost in the copy, and it still compiles. The movie plays on the wall.</p>',
 b:'<table class="plain"><tr><th>Amplifier (old)</th><th>SoundBar (new)</th></tr><tr><td><code>on()</code></td><td><code>powerOn()</code></td></tr><tr><td><code>setVolume(v)</code></td><td><code>setLevel(v)</code></td></tr><tr><td><code>off()</code></td><td><code>powerOff()</code></td></tr></table>'+
  ch14_code(['// RemoteApp, copied from MovieNight','lights.dim(10);','projector.on();        // screen.down() lost','amp.on();','amp.setVolume(5);','player.play("Inception");'],[2]),
 ex:'<p>Three problems: the steps are duplicated in each client, one replaced class means editing every client, and a missing step or a wrong order goes unnoticed. With 10 clients, replacing one class means editing 10 clients.</p>',
 key:'Copies drift apart, and every change spreads to every client.'},

{id:'problem-figure',s:1,t:'The problem',h:'What went wrong: 10 dependencies for 2 clients',
 idea:'<p>Draw the dependencies and the damage is easy to see: each client has an arrow to each of the five classes.</p>'+
  '<p>Four things went wrong: <b>tight coupling</b> (each client names all five classes), <b>duplicated knowledge</b> of the steps, <b>changes that spread</b> to every client, and a subsystem that is <b>hard to use</b>.</p>'+
  '<p>Three principles point at the cure: encapsulate what varies (the classes inside the subsystem), strive for loose coupling (clients should depend on as few classes as possible), and Least Knowledge (later in this chapter). Keep the subsystem as it is, and add one simple entry point.</p>',
 b:'<div id="ch14-problem"></div>',after:'ch14_problem',
 key:'Two clients and five classes give 10 dependencies. The cure is one entry point, not a new subsystem.'},

/* ===================== 2 The redesign ===================== */
{id:'facade-diagram',s:2,t:'The redesign',h:'One entry point: clients talk only to the facade',
 idea:ch14_here('the redesign. One class goes in front.')+
  '<p>Put one class between the clients and the subsystem. Each client now has a single arrow. The facade has the five arrows instead, so the knowledge of the steps and their order lives in one place.</p>'+
  '<p>The subsystem does not change, and it knows nothing about the facade: the arrows only go down. Flip the select to compare with the old picture.</p>',
 b:'<div id="ch14-after"></div>',after:'ch14_after',
 key:'The facade takes over the five dependencies; each client keeps one, and the subsystem is untouched.'},

{id:'facade-code',s:2,t:'The redesign',h:'The facade class',
 idea:'<p>The facade holds the subsystem objects (lines 2 to 6) and has one method per client goal, named after <b>what</b> the client wants, not how it is done (line 8).</p>'+
  '<p>It adds no new feature: the subsystem still does all of the real work. It may add a little work of its own: line 13 picks a default volume, so the client does not have to.</p>'+
  '<p>Here the facade creates its parts. Head First, and exam questions that say "with a constructor", pass them in instead. Switch the version to see it.</p>',
 b:'<div id="ch14-code"></div>',after:'ch14_code',
 sw:{label:'Version',title:'HomeTheaterFacade',src:'Ch14 slide 7; practice final Q10 (a)',caption:'Both versions are a facade. The constructor version lets the client choose which devices to use.',
  vars:[{k:'The facade creates its parts',code:ch14_FACADE,hl:[7,12],note:'<code>watchMovie</code> forwards six calls in order; <code>endMovie</code> shuts down in reverse.'},
   {k:'With a constructor (Head First, exams)',code:ch14_FACADE_CTOR,hl:[7,8],note:'The constructor receives the subsystem objects and stores them in fields. Write this form when a question asks for "a constructor".'}]},
 key:'watchMovie() calls the five classes in the right order. The facade forwards; it adds no new feature.'},

{id:'client-simple',s:2,t:'The redesign',h:'The client is now simple',
 idea:'<p>Line 3: the client knows one class. Lines 5 and 6: one call for each thing it wants to do. The output on the right comes from running it.</p>'+
  '<p>Count the difference. Before: 5 classes and 11 method calls for a full movie night. After: 1 class and 2 calls. The client also got a correct shut-down order for free.</p>',
 b:ch14_code(ch14_SIMPLE,[2,4,5])+ch14_out(['Lights dimmed to 10%','Screen down','Projector on','Amplifier on','Volume set to 5','Playing Inception','Player stopped','Amplifier off','Projector off','Screen up','Lights on']),
 key:'Before: 5 classes, 11 calls. After: 1 class, 2 calls, same output.'},

{id:'payoff',s:2,t:'The redesign',h:'Payoff: replacing the amplifier',
 idea:'<p>Run the same change request again, this time with the facade. Only the facade changes: one field and three calls.</p>'+
  '<p>Clients keep calling <code>watchMovie(...)</code>, and a new client like RemoteApp cannot lose <code>screen.down()</code> because it never writes the steps.</p>'+
  '<p>Be honest about it: the facade itself was edited, so it is not closed for modification. But one class changes, not every client.</p>',
 b:'<div id="ch14-payoff"></div>',after:'ch14_payoff',
 sw:{label:'Show',title:'Replacing Amplifier by SoundBar',src:'Ch14 slide 9',caption:'The change stays behind the facade.',
  vars:[{k:'The changes in HomeTheaterFacade',code:['private final SoundBar bar = new SoundBar();  // field','bar.powerOn();       // was amp.on()','bar.setLevel(5);     // was amp.setVolume(5)','bar.powerOff();      // was amp.off()'],hl:[0,1,2,3],note:'Output of watchMovie now includes <code>Sound bar on</code> and <code>Level set to 5</code>.'},
   {k:'Which classes change',html:'<table class="plain"><tr><th>Class</th><th>Change needed</th></tr><tr><td>MovieNight, RemoteApp</td><td>None</td></tr><tr><td>Lights, Screen, Projector, Player</td><td>None</td></tr><tr><td>HomeTheaterFacade</td><td>4 lines</td></tr><tr><td>SoundBar</td><td>New class</td></tr></table>',note:'Compare with no facade: every client edited.'}]},
 key:'Replacing a subsystem class edits the facade (4 lines), never the clients.'},

{id:'check-coupling',s:2,t:'Check · Coupling',h:'True or false',
 q:'[Facade] The client becomes more dependent on subsystem classes.',
 o:['True','False'],a:1,why:'The client depends on one facade instead of many classes, so it is less dependent. That is the point of the pattern.',
 whyNot:{0:'It is the opposite: coupling goes down, from five classes to one.'},
 hint:'Count the classes the client names.',src:'Past exam: FC1 (a), in swe316-past-questions.md'},

{id:'check-soundbar',s:2,t:'Check · The redesign',h:'Which classes change?',
 q:'With the facade in place, the Amplifier is replaced by a SoundBar. Which classes change?',
 o:['MovieNight and RemoteApp','HomeTheaterFacade (4 lines), plus the new SoundBar class','Every subsystem class','None: the facade is closed for modification'],a:1,
 why:'Only the facade changes, plus the new SoundBar class. No client changes.',
 whyNot:{0:'The clients only call watchMovie(), which did not change.',2:'Lights, Screen, Projector and Player are untouched.',3:'The facade itself is edited, so it is not closed for modification.'},
 hint:'Who calls amp.on() now?',src:'Generated: '+ch14_SLIDES+', slides 9 and 26 (self-check 2)'},

/* ===================== 3 The pattern ===================== */
{id:'intent-roles',s:3,t:'The pattern',h:'The intent, word for word',
 idea:ch14_here('the design has a name. Intent, applicability, structure, participants, collaborations, consequences.')+
  '<p><mark>Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.</mark></p>'+
  '<p>"Facade" is French for the front of a building: one simple face hiding what is behind it. The key word is <b>unified</b>: one interface for the whole set. Read the intent phrase by phrase:</p>',
 b:'<table class="plain"><tr><th>Intent phrase</th><th>Home theater</th></tr>'+
  '<tr><td>unified interface</td><td>one class for everything: HomeTheaterFacade</td></tr>'+
  '<tr><td>a set of interfaces in a subsystem</td><td>Lights, Screen, Projector, Amplifier, Player</td></tr>'+
  '<tr><td>higher-level interface</td><td>watchMovie(...) instead of amp.setVolume(5)</td></tr>'+
  '<tr><td>easier to use</td><td>one call replaces six, in the right order</td></tr></table>',
 key:'The subsystem is not removed or replaced: the facade is just a simpler way in.'},

{id:'check-purpose',s:3,t:'Check · Purpose',h:'What is Facade for?',
 q:'What is the main purpose of the Facade pattern?',
 o:['To add new functionality to existing classes','To simplify the interface to a complex system','To allow multiple inheritance','To convert one interface to another'],
 a:1,why:'Facade gives a higher-level, simpler interface to a subsystem.',
 whyNot:{0:'That describes Decorator.',2:'Facade is not about inheritance; this is not a pattern at all.',3:'That describes Adapter, the usual confusion.'},
 hint:'Think of one front door for many rooms.',src:'Past exam: FC1 (d), in swe316-past-questions.md'},

{id:'check-cohesion',s:3,t:'Check · Purpose',h:'True or false',
 q:'The purpose of the facade pattern is to increase cohesion of a certain package or sub-system.',
 o:['True','False'],a:1,
 why:'Facade gives clients one simple interface to a subsystem, which weakens the coupling between the clients and the subsystem. The classes inside the subsystem do not change, so their cohesion does not change either.',
 whyNot:{0:'Weak coupling is the headline benefit; cohesion is a swapped term.'},
 hint:'Coupling or cohesion: which one does a facade change?',src:'Past exam: FC4 (a), in swe316-past-questions.md'},

{id:'applicability',s:3,t:'The pattern',h:'When to use a facade',
 idea:'<p>GoF names three situations. The third is the one students miss: in a layered system, each layer can have a facade as its single entry point, so layers depend on each other only through facades.</p>',
 b:'<table class="plain"><tr><th>Use Facade when</th><th>Home theater</th></tr>'+
  '<tr><td>You want a simple interface to a complex subsystem, good enough for most clients</td><td>Most clients only want to watch a movie</td></tr>'+
  '<tr><td>There are many dependencies between clients and the subsystem\'s classes</td><td>Each client used five classes; now each uses just the facade</td></tr>'+
  '<tr><td>You want to layer your subsystems: a facade is the entry point to each layer</td><td>A smart-home layer could reach the theater only through its facade</td></tr></table>',
 ex:'<p>The same idea helps reuse: if a part of one system (say a filter made of several classes) is needed in another system, a facade in front of it gives the other system one class to use.</p>',
 key:'Simple interface, many dependencies, layering.'},

{id:'class-diagram',s:3,t:'The pattern',h:'The structure',
 idea:'<p>Here is the GoF structure. The Client has one arrow, to the Facade. The Facade has arrows into the subsystem classes, which may also be linked to each other (the plain lines): they are a real subsystem, not five strangers.</p>'+
  '<p>Look for an arrow coming back to the facade. There is none. Switch the names to map the roles onto the home theater: Client is MovieNight (and RemoteApp), Facade is HomeTheaterFacade, the subsystem classes are the five devices.</p>',
 b:'<div id="ch14-uml"></div>',after:'ch14_uml',
 key:'Arrows go one way: the facade knows the subsystem, the subsystem does not know the facade.'},

{id:'participants',s:3,t:'The pattern',h:'Participants: who does what',
 idea:'<p>GoF lists just two participants. The client is not one of them, but it is who the facade is for.</p>'+
  '<p>The last responsibility of the subsystem classes is the one exams ask about: they keep <b>no reference</b> to the facade.</p>',
 b:'<table class="plain"><tr><th>Participant</th><th>Responsibility</th></tr>'+
  '<tr><td><b>Facade</b><br>HomeTheaterFacade</td><td>Knows which subsystem classes are responsible for a request. Delegates client requests to the appropriate subsystem objects.</td></tr>'+
  '<tr><td><b>Subsystem classes</b><br>Lights, Screen, Projector, Amplifier, Player</td><td>Implement the subsystem\'s functionality. Handle work assigned by the Facade. Have no knowledge of the facade: they keep no reference to it.</td></tr></table>',
 key:'Facade knows and delegates; subsystem classes do the work and do not know the facade.'},

{id:'check-no-reference',s:3,t:'Check · Participants',h:'True or false',
 q:'[Facade] Subsystem classes keep a reference to the facade so they can report back to it.',
 o:['True','False'],a:1,why:'Subsystem classes have no knowledge of the facade and keep no reference to it. Arrows go one way.',
 whyNot:{0:'That would describe a Mediator, where colleagues know their mediator. A subsystem does not know its facade.'},
 hint:'Which way do the arrows point?',src:'Generated: '+ch14_SLIDES+', slides 14 and 26 (self-check 3)'},

{id:'collaborations',s:3,t:'The pattern',h:'Collaborations: one call in, several out',
 idea:'<p>Clients send requests to the facade and do not touch subsystem objects. The facade forwards each request, and may translate it to fit the subsystem: <code>setVolume(5)</code> is such a translation, since the client never asked for a volume. Subsystem objects do the work and never call the facade.</p><p>Step through the calls.</p>',
 b:'<div id="ch14-collab"></div><div id="ch14-collabtrace"></div>',after:'ch14_collab',
 steps:[
  {show:'<p><b>The client</b> makes one call: <code>theater.watchMovie("Inception")</code>.</p>',why:'That is all the client ever does.'},
  {show:'<p><b>The facade</b> calls <code>lights.dim(10)</code>, then the screen and projector (left out to keep the picture small).</p>',why:'The facade knows the order.'},
  {show:'<p>It calls <code>amp.on()</code> and <code>amp.setVolume(5)</code>.</p>',why:'The volume is the facade\'s own small addition: a translation of the request.'},
  {show:'<p>Last, <code>player.play("Inception")</code>. No arrow goes back to the facade.</p>',why:'Subsystem objects never call the facade.'}],
 key:'The facade forwards and may translate requests; subsystem objects never call it.'},

{id:'compiler',s:3,t:'The pattern',h:'You have already used a facade',
 idea:'<p>How do you use a compiler? You call it once. Inside are a scanner, a parser, program-tree classes and code generators, and most clients never touch them. The compiler class with its single <code>Compile()</code> is a facade.</p>'+
  '<p>Other facades you use: <b>SLF4J</b> (the Simple Logging Facade for Java, one logging API in front of several libraries) and <code>java.net.URL.openStream()</code>, which hides the connection, the protocol and the headers.</p>',
 b:'<div id="ch14-compiler"></div>',after:'ch14_compiler',
 ex:'<p>Too simple to be a pattern? What makes it one is the thinking behind it: encapsulate what varies, loose coupling and Least Knowledge, applied to whole layers of large systems.</p>',
 key:'Compiler = facade; scanner, parser, code generators = subsystem; your IDE = client.'},

{id:'consequences',s:3,t:'The pattern',h:'Consequences: benefits and liabilities',
 idea:'<p>"Does not hide the subsystem" is the benefit that surprises students: the facade is optional, so clients can choose simplicity or full control.</p><p>The biggest liability is a facade that keeps growing until it does everything. Split it into several facades when that happens.</p>',
 b:'<table class="plain"><tr><th>Benefits</th><th>Liabilities</th></tr>'+
  '<tr><td><b>Shields clients:</b> fewer objects to deal with</td><td><b>Can become a god class:</b> hard to change</td></tr>'+
  '<tr><td><b>Weak coupling:</b> subsystem classes can change without affecting clients</td><td><b>Less control:</b> watchMovie always picks the same volume</td></tr>'+
  '<tr><td><b>Does not hide the subsystem:</b> clients that need more can use its classes</td><td><b>Coupled to the subsystem:</b> its changes can still edit the facade</td></tr>'+
  '<tr><td><b>Supports layering:</b> layers meet only through facades</td><td><b>One more class:</b> little value for a small subsystem</td></tr></table>',
 key:'Weak coupling is the headline benefit; a growing god class is the biggest risk.'},

{id:'check-hides',s:3,t:'Check · Consequences',h:'True or false',
 q:'[Facade Pattern] A facade prevents clients from accessing the subsystem classes directly, even when they need to.',
 o:['True','False'],a:1,why:'A facade simplifies access but does not hide the subsystem. Clients that need more can still use its classes, unless you choose to make them package-private.',
 whyNot:{0:'"Prevents ... even when they need to" is the over-general trap. The facade is an easy way in, not a wall.'},
 hint:'Can a tool still call the compiler\'s parser?',src:'Practice exam: practice final (Term 251), question 1 (h)'},

/* ===================== 4 Design decisions ===================== */
{id:'hide-subsystem',s:4,t:'Design decisions',h:'Should clients still reach the subsystem?',
 idea:ch14_here('a design decision: hide the subsystem or not.')+
  '<p>GoF treats both answers as valid. <b>A. Public subsystem classes</b>: advanced clients keep full control, but clients can bypass the facade. <b>B. Package-private classes</b> (no <code>public</code>): the compiler enforces the facade, but the facade must offer all that clients need.</p>'+
  '<p>Put the subsystem and the facade in package <code>theater</code> and make only the facade public. A client in package <code>app</code> that skips the facade no longer compiles.</p>',
 b:'<div id="ch14-hide"></div>',after:'ch14_hide',
 sw:{label:'Option',title:'Public or package-private',src:'Ch14 slides 17 to 19',caption:'No modifier means package-private: only classes in package theater can use Player.',
  vars:[{k:'A. Public subsystem classes',code:['// in package theater','public class Player { ... }','','// in a client, in another package','Player p = new Player();       // allowed','p.play("Inception");'],hl:[4]},
   {k:'B. Package-private subsystem classes',code:['// in package theater','class Player { ... }            // no "public"','public class HomeTheaterFacade { ... }','','// in a client, in another package','Player p = new Player();       // compile error','theater.watchMovie("Inception");'],hl:[5]},
   {k:'B. What javac says',html:ch14_out(['MovieNight.java:4: error: Player is not public in theater;','cannot be accessed from outside package','import theater.Player;','              ^','...  3 errors']),note:'The compiler enforces the facade.'}]},
 ex:'<p>To reduce coupling further, make the facade abstract, or an interface, with a concrete class for each implementation of the subsystem. Clients then depend only on the abstraction.</p>',
 key:'Public: flexible but bypassable. Package-private: enforced, but the facade must offer everything.'},

{id:'check-filters',s:4,t:'Check · Applicability',h:'Which pattern helps reuse?',
 q:'Assume you have implemented a new system using pipe and filter architecture, where each filter is comprised of multiple classes. You realize that you might be needing some of the filters in a different system. Which design pattern would you use to help you reuse it?',
 o:['Decorator','Factory method','Facade','Observer'],a:2,
 why:'Facade. Each filter is several classes; a facade in front of each gives the other system one simple class per filter instead of reaching into all of them.',
 whyNot:{0:'Decorator adds responsibilities to one object.',1:'Factory Method decides which class to instantiate.',3:'Observer notifies dependents of a change.'},
 hint:'Many classes, one simple way in.',src:'Past exam: FC5 (a), in swe316-past-questions.md'},

/* ===================== 5 Related patterns ===================== */
{id:'compare',s:5,t:'Related patterns',h:'Facade vs Adapter vs Decorator vs Command',
 idea:ch14_here('look-alikes. Same code shape, different intent.')+
  '<p>All of these wrappers look alike in code: an object holds other objects and delegates to them. What differs is the <b>intent</b>. Switch between them and read the line under the code.</p>'+
  '<p>Singleton is often used <i>with</i> a facade: one facade object is usually enough.</p>',
 b:'<div id="ch14-compare"></div>',after:'ch14_compare',
 sw:{label:'Pattern',title:'Four wrappers',src:'Ch14 slide 20; Ch10 (Decorator), Ch15 (Command)',caption:'Read the intent, not the code shape.',
  vars:[{k:'Facade',code:['class HomeTheaterFacade {','    private Lights lights; private Amplifier amp; ...','    public void watchMovie(String movie) {','        lights.dim(10); ... amp.setVolume(5); ...','    }','}'],hl:[2],note:'<b>Facade</b> wraps <b>many</b> objects and offers a <b>new, simpler</b> interface.'},
   {k:'Adapter',code:['class SoundBarAdapter implements Amplifier {','    private SoundBar bar;','    public void on()             { bar.powerOn(); }','    public void setVolume(int v) { bar.setLevel(v); }','    public void off()            { bar.powerOff(); }','}'],hl:[0],note:'<b>Adapter</b> wraps <b>one</b> object to <b>convert</b> its interface into the one a client expects (here Amplifier as an interface). It makes it fit, not simpler.'},
   {k:'Decorator',code:['class SubtitledPlayer extends Player {','    private Player inner;','    public void play(String movie) {','        inner.play(movie);','        System.out.println("Subtitles on");','    }','}'],hl:[4],note:'<b>Decorator</b> wraps <b>one</b> object, keeps the <b>same</b> interface, and <b>adds</b> a responsibility.'},
   {k:'Command',code:['class WatchMovieCommand implements Command {','    private HomeTheaterFacade theater;','    public void execute() {','        theater.watchMovie("Inception");','    }','}'],hl:[2],note:'<b>Command</b> wraps a <b>request</b> as an object, so it can be stored, queued or undone (next chapter). Here it even calls a facade.'}]},
 key:'Facade simplifies many, Adapter converts one, Decorator adds to one, Command turns a request into an object.'},

{id:'check-facade-adapter',s:5,t:'Check · Related patterns',h:'Facade or Adapter?',
 q:'A class wraps ten legacy classes and offers two methods so new code can use them easily. Which pattern is it?',
 o:['Adapter','Decorator','Facade','Singleton'],a:2,why:'Many objects behind one simpler interface is Facade.',
 whyNot:{0:'Adapter converts one interface to another expected one.',1:'Decorator adds responsibilities and keeps the interface.',3:'Singleton limits instances.'},
 hint:'How many objects does it wrap, and why?',src:'Generated: '+ch14_SLIDES+', slide 20'},

{id:'check-convert',s:5,t:'Check · Related patterns',h:'True or false',
 q:'[Facade Pattern] The Facade pattern converts the interface of one class into another interface that the client expects.',
 o:['True','False'],a:1,why:'Converting one interface into another is the Adapter pattern; a facade simplifies a set of interfaces.',
 whyNot:{0:'One swapped term: this is the Adapter intent.'},
 hint:'One class or a set?',src:'Practice exam: practice quiz (Term 251), question 1 (f)'},

/* ===================== 6 Least Knowledge ===================== */
{id:'least-knowledge',s:6,t:'Least Knowledge',h:'The principle: talk only to your immediate friends',
 idea:ch14_here('the principle behind the facade.')+
  '<p>A facade cured one kind of coupling: a client that knows too many classes. The <b>Principle of Least Knowledge</b>, also called the <b>Law of Demeter</b>, states the cure as a rule: <mark>talk only to your immediate friends.</mark> Its goal: few classes coupled together, so that changes do not cascade.</p>'+
  '<p>Only call methods that belong to:</p><ol><li>the <b>object itself</b></li><li>a <b>parameter</b> of the method</li><li>an object the method <b>creates</b></li><li>a <b>component</b> of the object (HAS-A)</li></ol>',
 b:ch14_code(ch14_CAR,[5,7,8,9]),
 ex:'<p>Each highlighted call in Car matches one rule: <code>key.turns()</code> a parameter, <code>engine.start()</code> a component, <code>updateDashboard()</code> the object itself, <code>doors.lock()</code> an object the method created.</p>',
 key:'Allowed friends: the object itself, its parameters, objects it creates, its components.'},

{id:'friends',s:6,t:'Least Knowledge',h:'Pick a call: friend or stranger?',
 idea:'<p>Test the rule yourself. Pick a call, and the model highlights it in the code and lights up the friend it belongs to, if any.</p>'+
  '<p>The last three calls come from a weather app. Each is one link of a chain. Notice which link turns into a stranger.</p>',
 b:'<div id="ch14-friends"></div>',after:'ch14_friends',
 ex:'<p>The rule is a guideline. Head First points out that <code>System.out.println()</code> breaks it, and calls to everyday library classes are normally accepted.</p>',
 key:'Rule of thumb: do not call methods on objects returned from other methods.'},

{id:'check-fc4b',s:6,t:'Check · Law of Demeter',h:'When may A call B?',
 q:'If A and B are two classes, the Law of Demeter states that A can invoke methods of B if:',
 o:['A extends B','A is part of B','A is passed as a parameter to a method in B','None of the above'],a:0,
 why:'If A extends B, B\'s methods are A\'s own: the object itself is an allowed friend.',
 whyNot:{1:'Reversed: the rule allows calls on A\'s own components (B part of A), not on the object A is part of.',2:'Reversed: the rule allows calls on B when B is a parameter of A\'s method.',3:'Option A fits the "object itself" rule.'},
 hint:'Read the direction carefully: whose method, whose parameter?',src:'Past exam: FC4 (b), in swe316-past-questions.md'},

{id:'weather-violation',s:6,t:'Least Knowledge',h:'Breaking the principle: how many classes?',
 idea:'<p>How many classes does <code>station<wbr>.getThermometer()<wbr>.getTemperature()<wbr>.getCelsius()</code> involve? Most students say one or two.</p>'+
  '<p>Written as three statements, each talks to a different object: a Station, the Thermometer it returned, then the Temperature. The answer is <b>4 classes</b>, including the caller. If Thermometer or Temperature changes, WeatherApp can break, though it has no field of those types.</p>'+
  '<p>Flip to the fix: Station gets <code>getTemperature()</code> and Thermometer gets <code>getCelsius()</code>. Station must not just call <code>thermometer<wbr>.getTemperature()<wbr>.getCelsius()</code>, or the violation moves one class down.</p>',
 b:'<div id="ch14-weather"></div>',after:'ch14_weather',
 key:'One chained line made the caller depend on 3 other classes; wrapper methods bring it back to 1.'},

{id:'violation',s:6,t:'Least Knowledge',h:'Draw it: the CarApp detailed class diagram',
 idea:'<p>A past exam gives this code and asks you to <b>draw a detailed class diagram (showing methods)</b> that shows the violation:</p>'+
  ch14_code(['public class CarApp {','    private Car car;','    public float getFuelLevel() {','        return car.getEngine().getFuelInjector()','                  .readFuelLevel();','    }','}'],[3,4])+
  '<p>Draw the chain with each class\'s field and the method used. Then add the extra dependencies, from CarApp to Engine and to FuelInjector, dashed. Those are the violation.</p>',
 b:'<div id="ch14-demeter"></div>',after:'ch14_demeter',
 key:'Solid chain = who owns whom; red dashed arrows from CarApp to Engine and FuelInjector = the violation.'},

{id:'fix',s:6,t:'Least Knowledge',h:'The fix: car.readFuelLevel()',
 idea:'<p>The cure is a wrapper method. Car gets <code>readFuelLevel()</code> and asks its own component; Engine does the same. CarApp talks only to Car, Car to Engine, Engine to FuelInjector. Each class speaks only to its immediate friend, so a change deep inside no longer reaches CarApp. Pick "Fix" in the diagram on the previous slide to see it drawn.</p>',
 b:ch14_code(['// violation: talks to strangers','return car.getEngine()','          .getFuelInjector()','          .readFuelLevel();','','// fix: talks only to its friend','return car.readFuelLevel();','','// new in Car','public float readFuelLevel() {','    return engine.readFuelLevel();','}','// new in Engine','public float readFuelLevel() {','    return fuelInjector.readFuelLevel();','}'],[6]),
 ex:'<p>A facade applies the same idea to a whole subsystem: the client\'s only friend is the facade. Adding <code>getPlayer()</code> to HomeTheaterFacade would break the rule again, since clients would write <code>theater<wbr>.getPlayer()<wbr>.play(...)</code>. Add a facade method such as <code>pause()</code> instead.</p>',
 key:'Fix: return car.readFuelLevel(); Car (and Engine) get wrapper methods.'},

{id:'check-demeter',s:6,t:'Check · Law of Demeter',h:'Which call breaks the principle?',
 q:'Which call inside <code>CarApp</code> violates the Principle of Least Knowledge?',
 o:['car.readFuelLevel()','car.getEngine()<br>.getFuelInjector()<br>.readFuelLevel()','new Car().start()','this.log("start")'],
 a:1,why:'It calls methods on objects returned from other calls (Engine, FuelInjector), which are not friends.',
 whyNot:{0:'Car is a component: a friend.',2:'An object the method creates is a friend.',3:'The object itself is a friend.'},
 hint:'Look for a chain of dots through returned objects.',src:'Generated: '+ch14_SLIDES+', slides 22 to 24'},

{id:'weather-station',s:6,t:'Least Knowledge',h:'Draw it again: the weather station',
 idea:'<p>Another past exam, same shape, but it asks for <b>ALL attributes, methods and links</b>:</p>'+
  ch14_code(['public float getTemp() {','    return station.getThermometer().getTemperature();','}'],[1])+
  '<p>The class holding <code>getTemp()</code> is the Application; it owns a <code>station</code>. Draw Application, WeatherStation and Thermometer with their attributes and methods, the two solid links, and the extra link from Application to Thermometer. Then flip to the fix: <code>station.getTemperature()</code>.</p>',
 b:'<div id="ch14-fc6"></div>',after:'ch14_fc6',
 key:'Application only owns a station; the call through it adds an extra link to Thermometer.'},

{id:'few-classes',s:6,t:'Least Knowledge',h:'Depend on as few classes as possible',
 idea:'<p>Look at ShopApp. Every call is on an object it created itself, so each single call passes the four-friends test. Yet the official answer says ShopApp violates the <b>Principle of Least Knowledge</b>. Why?</p>'+
  '<p>Go back to the principle\'s goal: few classes coupled together, so clients <b>depend on as few classes as possible</b> and talk only to their immediate friends. ShopApp talks to three subsystem classes and must know their methods and the order to call them, exactly like MovieNight with its five devices. A facade gives it one friend.</p>',
 b:'<div id="ch14-shop"></div>',after:'ch14_shop',
 sw:{label:'Version',title:'ShopApp',src:'Practice exam: practice quiz Q5; practice final Q2 (c), Q10 (b)',caption:'A facade is the Least Knowledge principle applied to a whole subsystem.',
  vars:[{k:'ShopApp as given',code:ch14_SHOP,hl:[2,3,4,5,6,7],note:'Three subsystem classes, their methods and their order: tight coupling to the subsystem.'},
   {k:'With OrderFacade',code:ch14_ORDER,hl:[11,12,13],note:'The client depends on one facade instead of three subsystem classes, which reduces coupling.'}]},
 key:'On the exam, "client talks to many subsystem classes" is a Least Knowledge violation, and Facade is the fix.'},

{id:'trade-off',s:6,t:'Least Knowledge',h:'The trade-off: more wrapper methods',
 idea:'<p>Nothing comes free. The <b>benefit</b>: fewer classes are coupled, so changes do not cascade.</p>'+
  '<p>The <b>cost</b>, which Head First points out: more wrapper methods to write and maintain. The weather fix needed two new ones, the CarApp fix two more. Classes get bigger, and a call may pass through several small methods.</p>'+
  '<p>A facade pays a similar price: it can grow into a god class, and it is still coupled to the subsystem.</p>',
 b:'<table class="plain"><tr><th></th><th>Chained calls</th><th>Wrapper methods</th></tr>'+
  '<tr><td>Caller depends on</td><td>4 classes</td><td>1 class</td></tr>'+
  '<tr><td>A change in Temperature</td><td>can break WeatherApp</td><td>stays inside Thermometer</td></tr>'+
  '<tr><td>Extra code</td><td>none</td><td>2 new methods</td></tr></table>',
 key:'Least Knowledge trades fewer dependencies for more small wrapper methods.'},

{id:'check-benefit',s:6,t:'Check · Least Knowledge',h:'The key benefit',
 q:'What is a key benefit of adhering to the Principle of Least Knowledge in software design?',
 o:['Improves runtime performance by minimizing method calls','Reduces coupling between classes','Promotes the Single Responsibility Principle','Reduces the lines of code in a class, making it more cohesive'],a:1,
 why:'A class talks only to its immediate friends, so a change deep inside another class\'s structure does not ripple to it.',
 whyNot:{0:'The opposite: wrapper methods add calls.',2:'That is a different principle.',3:'Wrapper methods add lines, not remove them.'},
 hint:'What does the principle cost, and what does it buy?',src:'Past exam: FC5 (b), in swe316-past-questions.md'},

{id:'check-getplayer',s:6,t:'Check · Least Knowledge',h:'One dot too many?',
 q:'Does <code>car.getEngine().start()</code> break the Principle of Least Knowledge?',
 o:['Yes: start() is called on an object returned by getEngine()','No: Engine is a component of Car, so it is a friend','No: only chains of three or more calls count','Only if Engine is a public class'],a:0,
 why:'getEngine() returns an object, and we call a method on it. Better: add a method to Car, such as car.startEngine().',
 whyNot:{1:'Engine is Car\'s friend, not the caller\'s. Inside Car, engine.start() is fine.',2:'One returned object is enough to break the rule of thumb.',3:'Visibility has nothing to do with it.'},
 hint:'Whose friend is the engine?',src:'Generated: '+ch14_SLIDES+', slide 26 (self-check 4)'},

/* ===================== 7 Mixed review ===================== */
{id:'check-shopapp',s:7,t:'Check · Mixed review',h:'Which principle does ShopApp break?',
 q:'<pre class="code">public class ShopApp {\n    public static void main(String[] args) {\n        Inventory inventory = new Inventory();\n        Payment payment = new Payment();\n        Shipping shipping = new Shipping();\n        inventory.reserve("Laptop");\n        payment.charge("4111-1111", 3500);\n        shipping.schedule("Laptop", "Dhahran");\n    }\n}</pre>This client violates the following principle:',
 o:['Single Responsibility','Least Knowledge','Hollywood Principle'],a:1,
 why:'Least Knowledge. The client talks to three subsystem classes and has to know their methods and the order to call them, so it is tightly coupled to the subsystem.',
 whyNot:{0:'ShopApp has one job, placing an order.',2:'The Hollywood Principle is about high-level components calling low-level ones (Template Method).'},
 hint:'How many classes does the client depend on?',src:'Practice exam: practice quiz (Term 251), question 5 (a)'},

{id:'check-pf2c',s:7,t:'Check · Mixed review',h:'Which pattern supports Least Knowledge?',
 q:'Which pattern best supports the Principle of Least Knowledge by giving clients one simplified interface to a subsystem?',
 o:['Facade','Composite','State','Command'],a:0,why:'Facade: the client talks to one class instead of many.',
 whyNot:{1:'Composite treats parts and wholes alike.',2:'State changes behaviour with internal state.',3:'Command turns a request into an object.'},
 hint:'One simplified interface to a subsystem.',src:'Practice exam: practice final (Term 251), question 2 (c)'},

{id:'story-recap',s:7,t:'Recap',h:'Explain Facade in your own words',
 idea:'<p>First, say it in your own words (the tutor can check): what trouble does Facade solve, who knows whom, what does it not do, and what principle stands behind it?</p>'+
  '<p>Then compare with the chain:</p><ol><li>Every client knew five classes and the order of six calls; copies drifted and every change spread. So a <b>facade</b> stands in front, with one method per client goal.</li>'+
  '<li>It has a name: a <b>unified, higher-level interface</b>. The facade delegates; subsystem classes do the work and keep no reference to it. It does not hide the subsystem unless you make it package-private.</li>'+
  '<li>Wrappers look alike, so tell them apart by <b>intent</b>: Facade simplifies, Adapter converts, Decorator adds, Command objectifies a request.</li>'+
  '<li>Behind it: <b>Least Knowledge</b>. Talk only to the object itself, parameters, created objects and components. A chain like <code>car.getEngine()...</code> becomes <code>car.readFuelLevel()</code>, at the cost of wrapper methods.</li></ol>'+
  '<p><b>Next:</b> Command, where a request itself becomes an object.</p>',
 key:'Facade hides complexity behind one entry point; Least Knowledge keeps every class talking to friends only.'},

{id:'summary',s:7,t:'Summary',h:'Chapter 14 on one page',
 b:'<table class="plain"><tr><th>Topic</th><th>Remember</th></tr>'+
  '<tr><td>Intent</td><td>Unified interface to a set of interfaces in a subsystem; higher-level, easier to use</td></tr>'+
  '<tr><td>Participants</td><td>Facade (knows, delegates); subsystem classes (work, no reference to the facade)</td></tr>'+
  '<tr><td>Code</td><td>Fields (or a constructor) for the parts; one method per goal, calls in order</td></tr>'+
  '<tr><td>Benefits</td><td>Shields clients, weak coupling, does not hide the subsystem, layering</td></tr>'+
  '<tr><td>Liabilities</td><td>God class, less control, coupled to the subsystem, one more class</td></tr>'+
  '<tr><td>Versus</td><td>Adapter converts, Decorator adds, Command objectifies a request, Facade simplifies</td></tr>'+
  '<tr><td>Least Knowledge</td><td>Self, parameters, created objects, components; no calls on returned objects</td></tr>'+
  '<tr><td>Draw and fix</td><td>Chain + red dashed extra links; car.readFuelLevel(); cost: wrapper methods</td></tr></table>'},

{id:'concept-index',s:7,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Why the client-does-everything design fails</td><td>What went wrong: 10 dependencies for 2 clients</td></tr>'+
  '<tr><td>Facade code, with a constructor</td><td>The facade class</td></tr>'+
  '<tr><td>Payoff of a replaced class</td><td>Payoff: replacing the amplifier</td></tr>'+
  '<tr><td>Intent</td><td>The intent, word for word</td></tr>'+
  '<tr><td>Structure, participants</td><td>The structure / Participants: who does what</td></tr>'+
  '<tr><td>Benefits and liabilities</td><td>Consequences: benefits and liabilities</td></tr>'+
  '<tr><td>Hiding the subsystem</td><td>Should clients still reach the subsystem?</td></tr>'+
  '<tr><td>Look-alike patterns</td><td>Facade vs Adapter vs Decorator vs Command</td></tr>'+
  '<tr><td>The four friends</td><td>The principle: talk only to your immediate friends</td></tr>'+
  '<tr><td>Drawing a violation</td><td>Draw it: the CarApp detailed class diagram</td></tr>'+
  '<tr><td>Cost of the fix</td><td>The trade-off: more wrapper methods</td></tr></table>'},

{id:'finish',s:7,t:'Finish',finish:true}
);
