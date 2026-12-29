/* ===================== LESSON CONTENT ===================== */
var LESSON={
  key:'ics343-ch6-devices-vlans-v1',
  crumb:'ICS 343 · Chapter 6',
  name:'Connecting Devices and VLANs',
  sections:['Start','Hubs and repeaters','Switches','Loops and spanning tree','Routers','VLANs','Mixed review'],
  keyPoints:[
    'A hub works in layer <mark>1</mark> only. A switch works in layers <mark>1 + 2</mark>, so it reads MAC addresses. A router works in layers <mark>1 + 2 + 3</mark>, so it also reads IP addresses.',
    'A repeater or hub <b>regenerates</b> the signal. It has no filtering and no MAC address, so every frame leaves every port.',
    'A switch filters by MAC address and <b>never changes</b> the MAC addresses in a frame.',
    'A switch learns from the <mark>source</mark> address and forwards using the <mark>destination</mark>. If the destination is not in its table, it floods the frame out of every other port. If it is, the frame leaves on that one port.',
    'Transparent switches (IEEE 802.1d) meet three criteria: forwarding, learning, and loop prevention.',
    'Redundant switches improve reliability but create loops, which make endless copies of frames.',
    'In spanning tree, the switch with the <mark>smallest ID is the root</mark>, the shortest paths to the root form the tree, and every port off the tree is <b>blocked</b>. No cable is unplugged.',
    'A router has a MAC and an IP address on every interface, only accepts frames whose destination MAC is its own, and <b>rewrites</b> the MAC addresses.',
    'A VLAN is a LAN defined by switch software instead of by cables, and <mark>a VLAN is a broadcast domain</mark>: a broadcast reaches only the members of the sender\'s VLAN.',
    'A switch puts a station in a VLAN by its interface number (port), its MAC address, or a combination. The assigning is done manually, semiautomatically or automatically. Switches mark a frame with its VLAN by frame tagging, standardised as <mark>IEEE 802.1Q (1996)</mark>.'
  ],
  reading:'Forouzan, TCP/IP Protocol Suite 6e, Chapter 6'
};

var S=[
/* 0 */
{s:0,t:'ICS 343 · Chapter 6',h:'Connecting Devices and VLANs',hero:true,
 idea:`<p>Chapter 4 put a frame on a cable. This chapter is about the boxes in between. You'll see which layers each device understands, how a switch teaches itself where everyone is, why connecting extra switches for safety can melt a network and how spanning tree fixes that, and how a VLAN regroups people without moving a single cable.</p><p class="muted">Tap <b>Tutor</b> at the top on any slide to get it explained another way, a hint, or a new question.</p>`},

/* 1 Hubs */
{s:1,t:'Warm-up',src:'Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 3, activity 1 (warm-up)',h:'Shout, ask, or mail?',
 idea:`<p>You need to get one message to one person. You can <b>shout it across an open office</b>, so everyone hears it and only the right person keeps it. You can <b>ask a receptionist</b> who knows which desk everyone sits at. Or, if the person is in another building, you <b>send it through the post office</b>.</p><p>Those three ways of delivering are the three devices in this chapter. Tap each way below and watch who ends up hearing the message.</p>`,
 b:`<div id="warm"></div>`,after:'warm'},

{s:1,t:'Three categories',h:'How many layers each device understands',
 idea:`<p>A good way to remember the devices is to ask <b>how far up the stack each one can read</b>. The more layers a device understands, the more intelligent its decisions can be.</p><p>A <b>hub</b> (or repeater) lives only in the <mark>physical layer</mark>. It sees voltages, not frames. A <b>switch</b> (or bridge, also called an L2 switch) has the <b>physical and data link layers</b>, so it can read MAC addresses. A <b>router</b> (also called an L3 switch) has the <b>bottom three layers</b>, so it can also read IP addresses. The slide also shows a <b>gateway</b>, which can work in all five layers.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 560 230"><g font-size="14">
<text x="10" y="36">Application</text><text x="10" y="76">Transport</text><text x="10" y="116">Network</text><text x="10" y="156">Data link</text><text x="10" y="196">Physical</text>
<line class="ln" x1="0" y1="50" x2="560" y2="50" style="stroke:var(--line)"/><line class="ln" x1="0" y1="90" x2="560" y2="90" style="stroke:var(--line)"/><line class="ln" x1="0" y1="130" x2="560" y2="130" style="stroke:var(--line)"/><line class="ln" x1="0" y1="170" x2="560" y2="170" style="stroke:var(--line)"/>
<rect class="hl" x="160" y="10" width="80" height="200" rx="8"/><text x="200" y="226" text-anchor="middle">Gateway</text>
<rect class="hl" x="270" y="92" width="80" height="118" rx="8"/><text x="310" y="226" text-anchor="middle" class="lb">Router</text>
<rect class="hl" x="380" y="132" width="80" height="78" rx="8"/><text x="420" y="226" text-anchor="middle" class="lb">Switch</text>
<rect class="hl" x="480" y="172" width="70" height="38" rx="8"/><text x="515" y="226" text-anchor="middle" class="lb">Hub</text></g></svg></div>`,
 key:'A hub reads only layer 1, the bits. A switch reads up to layer 2, so it sees MAC addresses. A router reads up to layer 3, so it also sees IP addresses.'},

{s:1,t:'Repeater',h:'A repeater regenerates, it doesn\'t amplify',
 idea:`<p>A signal gets weaker and noisier as it travels down a cable. After about 100 m on 10Base-T, the bits become hard to read. A <b>repeater</b> sits between two segments of the same LAN and fixes that. It works at the physical layer.</p><p>The important word is <mark>regenerates</mark>. An amplifier would make the noise louder along with the signal. A repeater reads the bits from the damaged signal and sends out a <b>clean, fresh copy</b> of the original pattern, like someone who re-types a smudged note instead of photocopying it. Because it works only on bits, it <b>forwards every frame with no filtering</b>. It doesn't know what a frame or an address is.</p>`,
 ex:`<p>Picture square pulses arriving rounded and shrunken after a long cable. The repeater sends them out as sharp squares again, in either direction. It extends how far the LAN reaches, but Segment 1 and Segment 2 are still one LAN.</p>`,
 key:'A repeater regenerates the original bits. It does not filter, and it does not amplify noise.'},

{s:1,t:'Hub',h:'A hub is a multiport repeater',
 idea:`<p>In its simplest form, a <b>hub</b> is a repeater with many ports, wired as a star. Whatever comes in one port is regenerated and sent out of <mark>every other port</mark>. It is the "shout across the open office" device.</p><p>When A sends a frame to B, the hub sends it to B, C and D. B sees its own address and keeps the frame. C and D see an address that isn't theirs and discard it. The hub itself never looked. A hub has <b>no filtering and no MAC address</b>.</p>`,
 b:`<div id="hubsw"></div>`,after:'hubsw',
 key:'A hub sends every frame out of every other port. Only the station whose MAC address matches the destination keeps it, and the others discard it.'},

{s:1,t:'Hierarchy of hubs',h:'Stacking hubs to go further',
 idea:`<p>10Base-T has a <b>100 m length limit</b> between a station and its hub. To cover more ground, you can connect hubs to other hubs and build <b>levels of hierarchy</b>, a top hub with lower hubs underneath. This extends the reach of the network.</p><p>Keep in mind what you learned in Chapter 4. Hubs don't split anything up, so every station under every hub is still in <b>one big collision domain</b>. Stacking hubs makes the network longer, not quieter.</p>`,
 b:`<div id="htree"></div>`,after:'htree',
 key:'Connecting hubs under a top hub stretches the network past the 100 m cable limit, but every station under every hub is still in one collision domain.'},

{s:1,t:'Check · hub hierarchy',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 10',q:'A top hub connects two lower hubs, each with 4 stations. How many collision domains are there?',
 o:['1','2','3','8'],a:0,
 why:'Hubs never split anything. Every station under every hub shares <b>one collision domain</b>.',
 whyNot:{1:'Two would need something that filters, like a bridge, between the two halves.',2:'That counts the hubs, not the domains. A hub only repeats bits, so it never starts a new collision domain.',3:'One domain per station happens only when every station has its own switch port.'},
 hint:'Does a hub filter frames between its ports, or repeat every bit out of every port?'},

{s:1,t:'Check · who gets a hub frame',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 9',q:'A station sends a frame through a hub to station B. Which stations receive the frame?',
 o:['Only B','B and the hub','All other stations on the hub, and only B keeps it','No one until the hub learns B\'s port'],a:2,
 why:'A hub has no filtering, so it sends the frame out of <b>every other port</b>. Each station checks the destination, and only B keeps it.',
 whyNot:{0:'Only B would get it from a switch that already knows B\'s port. A hub never filters.',1:'A hub has no MAC address, so it doesn\'t "receive" frames for itself.',3:'Learning is a switch feature. A hub never learns anything.'},
 hint:'Does a hub look at MAC addresses at all?'},

/* 2 Switches */
{s:2,t:'Bridges and L2 switches',h:'The receptionist who knows every desk',
 idea:`<p>A <b>switch</b>, or bridge, works in the physical and data link layers. At the physical layer it does what a hub does and regenerates the signal. What makes it smarter is the data link layer. It reads the <b>destination MAC address</b> and sends the frame only out of the port that leads there. This is called <mark>filtering</mark>, and it is how a switch limits collisions.</p><p>Two details are easy to get wrong. A switch can connect <b>different physical layers</b>, but all of them must use the <b>same data link layer</b> (the same MAC and frame format). And the switch <b>never changes the MAC addresses</b> in the frame. It only chooses which port to send it out of.</p>`,
 b:`<table class="plain mono-t"><tr><th>Station</th><th>Address</th><th>Port</th></tr><tr><td>A</td><td>71:2B:13:45:61:41</td><td>1</td></tr><tr><td>B</td><td>71:2B:13:45:61:42</td><td>2</td></tr><tr><td>C</td><td>64:2B:13:45:61:12</td><td>3</td></tr><tr><td>D</td><td>64:2B:13:45:61:13</td><td>4</td></tr></table>`,
 ex:`<p>A frame for B arrives at port 1. The switch looks up 71:2B:13:45:61:42 in its table, finds port 2, and sends it out of <b>port 2 only</b>. C and D never see it, and the frame leaves with exactly the same addresses it arrived with.</p>`,
 key:'A switch filters by destination MAC and never rewrites the MAC addresses.'},

{s:2,t:'Switch vs hub',h:'Why the switch replaced the hub',
 idea:`<p>Compare them side by side. A hub has <b>no filtering</b>, so every frame leaves every port, and all stations share one medium where <b>collisions are possible</b>. A switch <b>filters by MAC</b>, so a frame goes to the right port only, and each station can send at any time with <b>no collisions</b>.</p><p>A switch has one more advantage on the slide. It can connect devices with <mark>different data rates and media</mark>, for example twisted pair at 10 Mbps and fiber at 100 Mbps. That works as long as the <b>frame format stays the same</b>.</p><p class="muted">The slide's "no collisions" assumes full duplex, as in Chapter 4: each station has its own port and two links, so nothing is shared.</p>`,
 b:`<table class="plain"><tr><th></th><th>Hub</th><th>Switch</th></tr><tr><td><b>Filtering</b></td><td>None, out of every port</td><td>By MAC, right port only</td></tr><tr><td><b>Collisions</b></td><td>Possible, shared medium</td><td>None, send any time</td></tr><tr><td><b>Mixed rates and media</b></td><td>Not listed for hubs</td><td>Yes, if the frame format is the same</td></tr></table>`,
 key:'A switch can join different rates and media. The frame format must stay the same.'},

{s:2,t:'Transparent switches',h:'Invisible on purpose',
 idea:`<p>A <b>transparent switch</b> is one the stations <mark>never know is there</mark>. Nobody configures their computer to use it. You can add a switch or remove one, and nothing needs to be reconfigured.</p><p>The standard for this is <b>IEEE 802.1d</b>, and it requires three things. <b>Forwarding</b>: frames must move from one station to another. <b>Learning</b>: the forwarding table must be built automatically from traffic, not typed in. <b>Loop-free</b>: loops in the system must be prevented. The next slides take these one at a time. You've seen forwarding, learning is next, and loops get their own section.</p>`,
 key:'IEEE 802.1d asks three things of a transparent switch: it forwards frames, it learns its table by itself from traffic, and it keeps the system loop-free.'},

{s:2,t:'Learning',h:'How a switch teaches itself',
 idea:`<p>A new switch starts with an <b>empty table</b>, so how does it learn? It uses the one clue every frame carries: the <mark>source address</mark>. A frame arriving on port 1 from A proves that A is reachable through port 1, so the switch writes that down.</p><p>Each frame is used twice. The <b>destination</b> decides where to send it, and the <b>source</b> teaches the switch something new.</p><p><b>Case 1</b>: the destination is <b>not</b> in the table. The switch doesn't know where to send it, so it <b>floods</b> the frame out of all ports except the one it came from. <b>Case 2</b>: the destination <b>is</b> in the table. The switch <b>forwards</b> it out of that one port only. In both cases, if the source isn't in the table yet, the switch adds it.</p>`,
 b:`<div id="learnsteps"></div>`,after:'learn',
 steps:[
  {show:'<table class="plain"><tr><th>Frame</th><th>Action</th><th>Table now</th></tr><tr><td><b>A → D</b></td><td>D unknown: <mark>flood</mark> ports 2, 3, 4</td><td>A → 1</td></tr></table>',why:'The table is empty, so D is unknown and the switch floods the frame out of ports 2, 3 and 4. The source address tells the switch that A is on port 1.'},
  {show:'<table class="plain"><tr><th>Frame</th><th>Action</th><th>Table now</th></tr><tr><td><b>D → B</b></td><td>B unknown: <mark>flood</mark> ports 1, 2, 3</td><td>A → 1, D → 4</td></tr></table>',why:'B isn\'t in the table yet, so the switch floods again, this time out of every port except 4. It learns D → port 4.'},
  {show:'<table class="plain"><tr><th>Frame</th><th>Action</th><th>Table now</th></tr><tr><td><b>B → A</b></td><td>A known: <mark>forward</mark> port 1 only</td><td>A → 1, D → 4, B → 2</td></tr></table>',why:'A is in the table, so the frame goes out of port 1 only. From the source address, the switch learns B → port 2.'},
  {show:'<table class="plain"><tr><th>Frame</th><th>Action</th><th>Table now</th></tr><tr><td><b>C → D</b></td><td>D known: <mark>forward</mark> port 4 only</td><td>A → 1, D → 4, B → 2, C → 3</td></tr></table>',why:'D is in the table, so the frame goes out of port 4 only. The switch learns C → port 3. After four frames it knows every station.'}
 ],
 key:'The destination address decides which port the frame leaves on. The source address decides what the switch writes into its table.'},

{s:2,t:'Try it',h:'Watch the table fill',
 idea:`<p>This is the class activity from slide 17, worked out. Hosts A to D sit on ports 1 to 4 and the table starts empty. The frames are A → B, B → A, C → A, D → C. For each one, read two things: <b>where the frame goes</b> (decided by the destination) and <b>what the table gains</b> (decided by the source).</p><p>Only the first frame floods, because B is unknown. Every later destination (A, then A again, then C) is already in the table by the time its frame arrives, so the switch forwards it out of one port. Each frame also teaches the switch its sender's port, so after four frames the table is full.</p>`,
 b:`<div id="bethe"></div>`,after:'bethe',
 key:'If the destination is not in the table, the switch floods the frame. If it is, the frame leaves on that one port. The source address of each frame is what fills the table.'},

{s:2,t:'Check · empty switch table',src:'Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3, first frame',q:'A switch\'s table is empty. Host A (port 1) sends a frame to host B (port 2). What does the switch do?',
 o:['Forwards it out of port 2 only and learns B → port 2','Floods it out of ports 2, 3, 4 and learns A → port 1','Drops it because B is unknown','Floods it out of all four ports and learns B → port 2'],a:1,
 why:'B is unknown, so the switch <b>floods</b> it out of every port except the one it arrived on. It learns from the <b>source</b>, so it adds A → port 1.',
 whyNot:{0:'The switch can\'t know B\'s port yet, since the table is empty.',2:'A switch never drops a frame just because the destination is unknown. It floods instead.',3:'It never sends a frame back out of the port it came in on, and it learns from the source (A), not the destination.'},
 hint:'Which address does a switch learn from?'},

{s:2,t:'Check · switch facts',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 13',q:'Which statement about a layer-2 switch is TRUE?',
 o:['It changes the source MAC address to its own','It needs every connected station to be configured with its address','It can connect a 10 Mbps twisted-pair link to a 100 Mbps fiber link if the frame format is the same','It works only in the physical layer'],a:2,
 why:'A switch can join different <b>rates and media</b> as long as the <b>frame format</b> is the same, as on the Switch vs Hub slide.',
 whyNot:{0:'Switches never change MAC addresses. Routers do.',1:'Transparent switches are invisible to stations. Nothing needs configuring.',3:'A switch has both the physical and data link layers.'}},

{s:2,t:'Practice · be the switch',src:'Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3',h:'Be the switch',
 idea:`<p>The slide's activity, with you as the switch. Hosts A to D are on ports 1 to 4 and the table starts empty. Pick a frame, tap the <b>ports it will leave on</b>, then send. One port means forward, several means flood.</p>`,
 b:`<div id="pbethe"></div>`,after:'pbethe'},

/* 3 Loops */
{s:3,t:'The loop problem',h:'When a backup switch makes things worse',
 idea:`<p>A single switch between two LANs is a <b>single point of failure</b>. If it dies, the LANs are cut off. So engineers add a second switch in parallel. That <b>improves reliability</b>, but it also creates a <mark>loop</mark>, and learning switches handle loops very badly.</p><p>Walk through it. A, on LAN 1, sends a frame to D on LAN 2. Neither switch knows D yet, so <b>both flood</b> the frame onto LAN 2. Now there are two copies on LAN 2. Each switch sees the other's copy arrive from LAN 2, still for an unknown D, so each floods it back onto LAN 1. Every round makes fresh copies, and the cycle <b>never ends</b>. The links fill up with useless traffic. This is called a traffic explosion.</p><p>Below is the slide's figure, live. Send the one frame and count the copies. Then try the other two wirings to see what a single switch costs you, and what blocking one port buys.</p>`,
 b:`<div id="loop"></div>`,after:'loop',
 key:'Redundant switches improve reliability but create loops, which mean endless copies and wasted bandwidth.'},

{s:3,t:'Spanning tree',h:'Keep the cables, remove the loop logically',
 idea:`<p>The fix doesn't unplug anything. The <b>spanning tree algorithm</b> picks a set of links that reach every LAN without any loop, keeps those active, and switches off the rest. You get <mark>exactly one path between any two LANs</mark>, and the spare links wait in reserve. The logical tree sits on top of the physical wiring, and no cables move.</p><p>The steps run in a fixed order:</p><ol><li><b>Elect the root.</b> The switch with the <b>smallest ID</b> wins.</li><li><b>Find the shortest paths</b> from the root to every switch and LAN.</li><li><b>Build the tree</b> by combining those shortest paths.</li><li><b>Mark the ports.</b> Ports on the tree are <b>forwarding</b>. Ports off the tree are <b>blocking</b>.</li></ol>`,
 key:'The switch with the smallest ID becomes the root. The shortest paths to the root form the tree. Every port off the tree is set to blocking.'},

{s:3,t:'Example',h:'A small tree, worked out',
 idea:`<p>Here's the slide's illustrative network, with cost counted as hops. Four switches with IDs 1, 12, 20 and 31. S1, S2 and S3 form a triangle, and S4 hangs off S3. Step through the four stages and watch one link drop out of the tree.</p>`,
 b:`<div id="stpsteps"></div>`,after:'stpsteps',
 steps:[
  {show:function(){return stpSteps(0)},why:'<b>Step 1, elect the root.</b> The smallest ID is 1, so <mark>S1 is the root</mark>.'},
  {show:function(){return stpSteps(1)},why:'<b>Step 2, shortest paths.</b> Count hops to S1: S2 and S3 are 1 hop each on their own direct links, and S4 is 2 hops, through S3.'},
  {show:function(){return stpSteps(2)},why:'<b>Step 3, build the tree.</b> Keep the shortest paths: S1–S2, S1–S3 and S3–S4. The S2–S3 link isn\'t on any shortest path.'},
  {show:function(){return stpSteps(3)},why:'<b>Step 4, mark the ports.</b> Tree ports forward. The ports on <mark>S2–S3 are blocking</mark>. The cable stays plugged in, and no frames cross it.'}
 ],
 key:'Find the smallest ID first: that switch is the root. Then block the link that is on no shortest path to the root, because it only closes a loop.'},

{s:3,t:'Try it',h:'Move the root, cut a cable',
 idea:`<p>This is the network from the slide's "Find the tree" activity: S1 (ID 42), S2 (ID 17), S3 (ID 8) and S4 (ID 25), with cost counted in hops. It starts on the slide's answer. S3 has the smallest ID, so it is the root, and the S1–S2 link is blocked because S1 and S2 each reach S3 in one hop without it.</p><p>Now change it. <b>Give another switch the smallest ID</b> and the whole tree turns to face the new root. <b>Unplug a cable</b> that is on the tree and the blocked link wakes up to replace it. That is the point of keeping spare links: <mark>blocked does not mean removed</mark>.</p>`,
 b:`<div id="stp"></div>`,after:'stp',
 key:'The root is always the smallest ID. A blocked link is a spare that takes over when a tree link fails.'},

{s:3,t:'Textbook example',h:'Spanning tree on a bigger system',
 idea:`<p>The textbook example has five switches (S1 to S5) and four LANs. S1 is the root. Each LAN is reached through the switch that gives it the shortest path to S1, and every other port that would create a second path is turned off.</p><p>The result shown on the slide: <mark>ports 2 and 3 of S3 are blocking</mark>, and <b>port 1 of S5 is blocking</b>. No frame is sent out of a blocking port. Every other port forwards. The cables are all still connected, but logically there is now exactly one path between any two LANs.</p>`,
 ex:`<p>Why those ports? In the slide's tree, LAN 1 and LAN 2 hang directly off S1. S2 is reached through LAN 1, and S3 and S4 through LAN 2. Then <b>LAN 3 is reached through S2</b>, and <b>LAN 4 and S5 through S4</b>. S3 only needs its port 1, on LAN 2, to stay on the tree. Its ports to LAN 3 and LAN 4 would add second paths to LANs the tree already reaches, so they block. S5 is already reached through LAN 4, so its port to LAN 3 would close a loop, and it blocks too.</p><p class="muted">Some paths here tie on hop count. The slides don't give the tie-break rule, so learn the result shown.</p>`,
 b:`<div id="bigstp"></div>`,after:'bigstp',
 steps:[
  {show:function(){return bigStp(0)},why:'The actual system, drawn as on the slide: five switches and four LANs. The number next to each switch is the port number. Count the loops: there is more than one closed path through these switches and LANs, so a frame could circle forever.'},
  {show:function(){return bigStp(1)},why:'S1 is the root. The small numbers are each node\'s cost to S1, as in the slide\'s graph: stepping from a switch onto a LAN costs 1, stepping off a LAN costs 0. The dark lines are the tree: LAN 1 and LAN 2 off S1, LAN 3 through S2, LAN 4 and S5 through S4.'},
  {show:function(){return bigStp(2)},why:'Every port forwards except three, which block: S3 ports 2 and 3, and S5 port 1. Those cables stay connected, but no frame is sent out of those ports.'}
 ],
 key:'In the textbook system, S3 ports 2 and 3 and S5 port 1 are blocking. Every other port forwards.'},

{s:3,t:'Try it',h:'Break the tree',
 idea:`<p>Why exactly those three ports? The quickest way to see it is to change them. Below is the same figure, starting on the slide's answer. <b>Open a blocked port</b> and a loop appears straight away. <b>Block one more port</b> and some LAN or switch is cut off from the root.</p><p>A spanning tree is the balance point between the two: enough ports blocked that <b>no loop is left</b>, few enough that <b>everything is still reachable</b>, and every path to the root as short as it can be.</p>`,
 b:`<div id="breaktree"></div>`,after:'breaktree',
 key:'Block too few ports and a loop remains. Block too many and a LAN or switch is cut off from the root. The spanning tree leaves exactly one path to every LAN.'},
{s:3,t:'Check · find root and block',src:'Adapted from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4 (three switches, new IDs)',q:'Three switches form a triangle: S1 (ID 5), S2 (ID 3), S3 (ID 9). Cost is hop count. Which switch is the root, and which link is blocked?',
 o:['Root S1, block S2–S3','Root S2, block S1–S3','Root S3, block S1–S2','Root S2, block S1–S2'],a:1,
 why:'The smallest ID, <b>3</b>, makes <b>S2</b> the root. S1 and S3 each reach S2 in one hop on their own links, so the <b>S1–S3</b> link only closes the loop and gets blocked.',
 whyNot:{0:'S1 has ID 5. The root is the smallest ID, 3.',2:'S3 has the largest ID.',3:'S1–S2 is S1\'s own shortest path to the root, so it stays on the tree.'},
 hint:'Start with the root, then count each switch\'s hops to it.'},

{s:3,t:'Check · how loops are removed',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 21',q:'What does the spanning tree algorithm do to remove loops?',
 o:['Physically disconnects redundant cables','Puts ports that are not on the tree into blocking state','Deletes the forwarding tables periodically','Converts switches into hubs'],a:1,
 why:'The fix is <b>logical</b>, not physical. Ports off the tree are set to <b>blocking</b>. No cables move, and the spare links stay ready.',
 whyNot:{0:'No cables move. The tree is laid over the physical wiring.',2:'Clearing the tables would not stop copies of a frame from circling the loop.',3:'A hub cannot block a port, and it would repeat every copy out of every port.'}},

{s:3,t:'Practice · find the tree',src:'Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4, then new networks',h:'Find the tree',
 idea:`<p>The slide's activity. Tap the switch that becomes the <b>root</b>, then tap the <b>link that gets blocked</b>. The first network is the slide's own. Press <b>New network</b> for fresh IDs and links.</p>`,
 b:`<div id="pstp"></div>`,after:'pstp'},

{s:3,t:'Practice · which ports block',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26 (the textbook example)',h:'Which ports block?',
 idea:`<p>This is the textbook system, to answer from memory. Tap every port you think is <b>blocking</b>, then check.</p>`,
 b:`<div id="dports"></div>`,after:'dports'},

{s:3,t:'Practice · the four steps',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 21',h:'Put the steps in order',
 b:`<div id="dorder"></div>`,after:'dorder'},

/* 4 Routers */
{s:4,t:'Routers',h:'The post office between networks',
 idea:`<p>A hub joins stations, and a switch joins stations or LANs. A <b>router</b> joins <mark>independent networks into an internet</mark>. It works in layers <b>1, 2 and 3</b>, which means it reads IP addresses. On the slide, it sits between a 10-Gigabit LAN of switches and the rest of the Internet.</p><p>That third layer changes how a router behaves in three ways:</p><ol><li>Each interface has <b>two addresses</b>, a link-layer (MAC) address and a network-layer (IP) address.</li><li>It only acts on a frame whose <b>destination MAC matches the interface it arrived on</b>. A switch, by contrast, forwards frames addressed to anyone.</li><li>It <b>rewrites the MAC addresses</b>, both source and destination, before sending the packet on.</li></ol><p>Why rewrite them? Remember the boarding pass from Chapter 4. <b>MAC addresses only have local jurisdiction</b>, so every new link needs a new frame.</p>`,
 b:`<div id="router"></div>`,after:'router',
 steps:[
  {show:function(){return routerSvg(0)},why:'Alice\'s frame heads for R1. The frame says <b>L2 | L1</b> (to R1\'s interface, from Alice). Inside, the packet says <b>N1 | N8</b>.'},
  {show:function(){return routerSvg(1)},why:'R1 checks the destination MAC. It\'s <mark>L2, its own interface</mark>, so it accepts the frame. A frame for any other MAC would be ignored.'},
  {show:function(){return routerSvg(2)},why:'R1 removes the old frame and reads the <b>IP</b> destination, N8, to choose the next hop. The IP addresses N1 and N8 are not changed.'},
  {show:function(){return routerSvg(3)},why:'R1 builds a <mark>new frame: L5 | L4</mark> (next hop, from its own other interface) around the same <b>N1 | N8</b> packet and sends it.'}
 ],
 key:'Each router interface has a MAC address and an IP address. A router accepts only frames sent to its own MAC address, and it rewrites the source and destination MAC addresses before sending the packet on.'},

{s:4,t:'Try it',h:'Follow a frame across the slide\'s network',
 idea:`<p>This is the network on the Routers slide: two switches, each with its own Gigabit LAN of three stations, joined by a 10-Gigabit LAN to one router that leads to the rest of the Internet. Send a frame from PC1 to four different places and compare what each device does to it.</p><p>Watch the address rows under the figure. As long as the frame only passes through switches, <b>nothing in it changes</b>. The moment it has to leave the network, it is addressed to the router, and the router sends on a new frame with <mark>new MAC addresses and the same IP addresses</mark>.</p>`,
 b:`<div id="xnet"></div>`,after:'xnet',
 key:'Switches pass a frame on unchanged. A router accepts only frames sent to its own MAC, then rewrites the source and destination MAC addresses.'},

{s:4,t:'Side by side',h:'Hub vs switch vs router',
 idea:`<p>Here's the whole first half of the chapter in one table. Read it top to bottom: <mark>more layers means more intelligence</mark>. A hub looks at nothing, a switch at MAC addresses, a router at MAC and network addresses. Only the router, the one device that connects different networks, changes the MAC addresses.</p>`,
 b:`<table class="plain"><tr><th></th><th>Hub</th><th>Switch</th><th>Router</th></tr>
<tr><td><b>Layers</b></td><td>1</td><td>1 + 2</td><td>1 + 2 + 3</td></tr>
<tr><td><b>Looks at</b></td><td>Nothing, regenerates bits</td><td>MAC addresses</td><td>MAC + network addresses</td></tr>
<tr><td><b>Changes MAC?</b></td><td>No</td><td>No</td><td><b>Yes</b></td></tr>
<tr><td><b>Connects</b></td><td>Stations in a star LAN</td><td>Stations or LANs</td><td>Independent networks</td></tr></table>`,
 key:'Only the router changes MAC addresses.'},

{s:4,t:'Check · which device',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 31 (and activity 5 on slide 29)',q:'Which device connects independent networks and changes the MAC addresses of the frames it forwards?',
 o:['Repeater','Hub','Layer-2 switch','Router'],a:3,
 why:'Only a <b>router</b> works at layer 3, connects independent networks, and builds a new frame with new MAC addresses for the next link.',
 whyNot:{0:'A repeater only regenerates bits within one LAN.',1:'A hub is a multiport repeater with no addresses.',2:'A switch forwards using MAC addresses but never changes them.'}},

{s:4,t:'Check · router interface',src:'Adapted from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 29, activity 5 (item 4 as multiple choice)',q:'What addresses does each interface of a router have?',
 o:['A MAC address only','An IP address only','A MAC address and an IP address','No address, a router is transparent'],a:2,
 why:'A router works in layers 1, 2 and 3, so every interface has <b>both</b> a link-layer (MAC) address and a network-layer (IP) address.',
 whyNot:{0:'That would be enough for layer 2, but a router also works at the network layer.',1:'It still has to send and receive frames on that link, and frames need a MAC address.',3:'That describes a transparent switch. Stations must address frames to the router\'s MAC for it to act on them.'},
 hint:'Which layers does a router work in?'},

/* 5 VLANs */
{s:5,t:'VLANs',h:'The problem: moving people means moving cables',
 idea:`<p>Picture a switch connecting three LANs, one per work group: Group 1, Group 2 and Group 3. Each group's computers are physically wired to that group's hub. Now the company moves <b>two engineers from Group 1 to Group 3</b>. Their desks don't move, but their network membership has to. With physical LANs, the only way to do that is for <mark>technicians to physically re-wire the network</mark>, which is slow, costly and has to be repeated every time people change teams.</p>`,
 key:'Without VLANs, moving a person to another work group means a technician must re-wire their computer to that group\'s hub.'},

{s:5,t:'Logical, not physical',h:'A VLAN is a LAN defined in software',
 idea:`<p>A <b>virtual LAN</b> separates "which group you belong to" from "which cable you're plugged into". All stations connect to a <b>switch running VLAN software</b>, and the software decides which stations form each LAN. Moving someone to a new group is a <mark>software change only, with no rewiring</mark>. Group membership is defined by software, not by hardware.</p><p>VLANs can also <b>span several switches</b>. Stations on Switch A in Building 1 and on Switch B in Building 2, linked through a backbone switch, can sit in the same VLAN. That gives you one work group across different buildings.</p>`,
 key:'VLAN membership is set in software. A VLAN can span several switches and buildings.'},

{s:5,t:'Broadcast domain',h:'A VLAN = a broadcast domain',
 idea:`<p>This is the most important idea about VLANs. A normal switch floods a broadcast out of every port. With VLANs, the broadcast <mark>stays inside the sender's VLAN</mark>. Members of the same VLAN hear it, and members of other VLANs get no copy at all, even when they're plugged into the same switch.</p><p>So each VLAN acts like its own separate LAN: <b>a VLAN = a broadcast domain</b>. Try it below. Click a computer to change its VLAN, then send a broadcast from any station and watch who receives it.</p>`,
 b:`<div id="vlan"></div>`,after:'vlan',
 key:'A broadcast reaches only the members of the sender\'s VLAN.'},

{s:5,t:'Membership',h:'How the switch decides who is in which VLAN',
 idea:`<p>Vendors use different characteristics to group stations, and the slide names three:</p><ol><li><b>Interface numbers</b>, meaning switch ports. For example, ports 1, 2, 3 and 7 are VLAN 1, and ports 4, 10 and 12 are VLAN 2.</li><li><b>MAC addresses</b>. For example, the stations E2:13:42:A1:23:34 and F2:A1:23:BC:D3:41 are VLAN 1, wherever they plug in.</li><li>A <b>combination</b> that mixes several characteristics and can be reconfigured in software.</li></ol>`,
 b:`<div id="member"></div>`,after:'member',
 ex:`<p>The difference matters when someone moves desks. With <b>interface numbers</b>, plugging the laptop into a different port can change its VLAN. With <b>MAC addresses</b>, the laptop keeps its VLAN wherever it's plugged in, because the address travels with the NIC. The model above uses the slide's own lists, so try port 1, then port 4, then switch the rule.</p>`,
 key:'A switch decides VLAN membership by interface number (port), by MAC address, or by a combination of characteristics.'},

{s:5,t:'Configuration',h:'Who puts a station into its VLAN',
 idea:`<p>Membership says <i>what</i> is used to group stations. Configuration says <i>who does the grouping</i>. The three options run from the most admin work to the least:</p><ol><li><b>Manual:</b> the admin assigns stations at setup and moves them by hand.</li><li><b>Semiautomatic:</b> the initial setup is manual, and later migrations happen automatically.</li><li><b>Automatic:</b> stations join or leave a VLAN using criteria the admin defined. For example, if the criterion is project number, a user who changes project is moved to the new VLAN automatically.</li></ol><p>The three columns below are the slide's three boxes. Make things happen and count who has to do the work in each.</p>`,
 b:`<div id="match"></div>`,after:'match',
 key:'In manual configuration the admin assigns and moves every station by hand. In semiautomatic, the admin does the first setup and later moves happen automatically. In automatic, stations join and leave VLANs by criteria the admin defined, such as project number.'},

{s:5,t:'Between switches',h:'How switches agree on VLAN membership',
 idea:`<p>Once a VLAN spans several switches, Switch A needs to know who is on Switch B, and the reverse. The slide gives three ways to do it:</p><ol><li><b>Table maintenance:</b> the switches swap their membership tables periodically.</li><li><b>Frame tagging:</b> an extra header is added to the frame that names its destination VLAN.</li><li><b>Time-division multiplexing:</b> the trunk between the switches is split into channels, one per VLAN.</li></ol><p>The standard is <mark>IEEE 802.1Q (1996)</mark>. It standardised <b>frame tagging</b> and made VLANs work across different vendors' equipment.</p>`,
 b:`<div id="tag"></div>`,after:'tag',
 steps:[
  {show:function(){return tagSvg(0)},why:'A VLAN 2 station on Switch A, in Building 1, sends a broadcast.'},
  {show:function(){return tagSvg(1)},why:'Switch A delivers it to its local VLAN 2 member only. The VLAN 1 station gets nothing.'},
  {show:function(){return tagSvg(2)},why:'To reach VLAN 2 members on Switch B, the frame crosses the trunk with an <mark>extra header, the tag, that names VLAN 2</mark>. That\'s frame tagging, standardised as <b>IEEE 802.1Q</b>.'},
  {show:function(){return tagSvg(3)},why:'Switch B reads the tag and delivers the frame only to <b>its VLAN 2 ports</b>. One VLAN, two buildings, one broadcast domain. <span class="muted">(The slide only says the header names the VLAN. This delivery step is the natural inference.)</span>'}
 ],
 key:'Switches share VLAN membership by table maintenance, frame tagging or time-division multiplexing (TDM). Frame tagging is the one standardised as IEEE 802.1Q (1996).'},

{s:5,t:'Advantages',h:'What a VLAN buys you',
 b:`<div id="profs"></div>`,after:'profs',
 idea:`<p>Take the slide's scenario. Prof. X is in the CS building and Prof. Y is in the Physics building, on different switches, but they share a project. A VLAN that spans both switches puts them in <b>one work group</b>. For that to work, the switches have to share membership information, for example with 802.1Q frame tagging.</p><p>The figure below is the slide's two-building network with X and Y placed in it. Move Y into X's VLAN, then stop the switches sharing membership, and watch who hears X's broadcast each time.</p><p>That scenario shows all three advantages on the slide. <b>Cost and time</b>: stations move by software, not by cable. <b>Virtual work groups</b>: the same project can span different departments. <b>Security</b>: <mark>broadcasts reach only the group</mark>, so people outside the VLAN never see that traffic.</p>`,
 key:'A VLAN saves cost and time, because moves are software changes and not rewiring. It allows virtual work groups across departments and buildings. It adds security, because broadcasts reach only the group.'},

{s:5,t:'Check · VLAN broadcast',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 36',q:'A switch has VLAN 1 (3 stations) and VLAN 2 (3 stations). A VLAN 2 station sends a broadcast frame. Who receives it?',
 o:['All 5 other stations','Only the other 2 VLAN 2 stations','Only the VLAN 1 stations','No one, VLANs block broadcasts'],a:1,
 why:'A VLAN is a <b>broadcast domain</b>. The broadcast stays inside VLAN 2, so only the other two VLAN 2 members get a copy.',
 whyNot:{0:'All 5 would get it only on a switch without VLANs.',2:'That is the wrong VLAN. The broadcast came from VLAN 2, so VLAN 1 gets no copy.',3:'VLANs don\'t block broadcasts. They limit them to the group.'}},

{s:5,t:'Check · grouping by ports',src:'Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6, item 4',q:'"Ports 4, 10 and 12 are placed in VLAN 2." This describes grouping by:',
 o:['MAC addresses','Interface numbers','Automatic configuration','Time-division multiplexing'],a:1,
 why:'Ports are the switch\'s <b>interfaces</b>, so this is membership by <b>interface numbers</b>.',
 whyNot:{0:'MAC grouping lists station addresses, not ports.',2:'Automatic configuration says who assigns stations to VLANs, not which characteristic groups them.',3:'TDM is a way for switches to share VLAN membership over a trunk.'}},

{s:5,t:'Check · configuration type',src:'Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6, item 3',q:'Initial VLAN setup is done by hand, and later moves happen on their own. This configuration is:',
 o:['Manual','Semiautomatic','Automatic','IEEE 802.1Q'],a:1,
 why:'Manual setup followed by automatic migration is <b>semiautomatic</b>.',
 whyNot:{0:'Manual means moves are done by hand too.',2:'Automatic means even the initial assignment follows admin criteria.',3:'802.1Q is the frame tagging standard.'}},

{s:5,t:'Practice · does the VLAN change?',src:'Written for this deck (new problems each time) from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, in the format of activity 6',h:'Does the VLAN change?',
 idea:`<p>Each round gives a random scenario. Membership questions (ports vs MAC addresses) and configuration questions (manual, semiautomatic, automatic) are kept separate.</p>`,
 b:`<div id="dvmove"></div>`,after:'dvmove'},

/* 6 Finish */
{s:6,t:'Practice · exit ticket',src:'Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 45, activity 8 (exit ticket)',h:'Fill in the blanks',
 b:`<div id="exit"></div>`,after:'exit'},

{s:6,t:'Practice · count the domains',src:'Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slides 21 and 22, and Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 36',h:'Count the domains',
 idea:`<p>Each round draws a random network. Count the <b>collision</b> domains and the <b>broadcast</b> domains.</p><p class="muted">The slides do not say that each router interface is its own broadcast domain; it follows from a router not forwarding broadcasts.</p>`,
 b:`<div id="ddom"></div>`,after:'ddom'},
{s:6,t:'Review · 802.1d',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 14',q:'Which IEEE standard defines the criteria for transparent (learning) switches?',
 o:['IEEE 802.1d','IEEE 802.1Q','IEEE 802.3','IEEE 802.3z'],a:0,
 why:'<b>802.1d</b> gives the three criteria: forwarding, learning and loop-free.',
 whyNot:{1:'802.1Q is VLAN frame tagging.',2:'802.3 is Ethernet.',3:'802.3z is Gigabit Ethernet.'}},

{s:6,t:'Review · VLAN sharing',src:'Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 41',q:'Which is NOT one of the ways switches share VLAN membership information?',
 o:['Table maintenance','Frame tagging','Time-division multiplexing','Spanning tree'],a:3,
 why:'Spanning tree removes loops. The three VLAN methods are table maintenance, frame tagging and TDM.',
 whyNot:{0:'Table maintenance is one of the three methods on the slide.',1:'Frame tagging is one of the three methods, and 802.1Q standardised it.',2:'Time-division multiplexing is one of the three methods on the slide.'}},

{s:6,t:'Finish',finish:true}
];

var AFTER={
  dports:function(){var h=document.getElementById('dports');if(window.drillPorts)drillPorts(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  dorder:function(){var h=document.getElementById('dorder');if(window.drillStpOrder)drillStpOrder(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  dvmove:function(){var h=document.getElementById('dvmove');if(window.drillVlanMove)drillVlanMove(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  ddom:function(){var h=document.getElementById('ddom');if(window.drillDomains)drillDomains(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  profs:function(){workGroup(document.getElementById('profs'))},
  htree:function(){hubTreeModel(document.getElementById('htree'))},
  breaktree:function(){breakTree(document.getElementById('breaktree'))},
  xnet:function(){frameTrip(document.getElementById('xnet'))},
  member:function(){memberModel(document.getElementById('member'))},
  pbethe:function(){beTheSwitch(document.getElementById('pbethe'))},
  pstp:function(){stpGame(document.getElementById('pstp'))},
  stpsteps:function(s){var _h=document.getElementById('stpsteps');_h.classList.add('only-last');stepPlayer(_h,s.steps)},
  bigstp:function(s){var _h=document.getElementById('bigstp');_h.classList.add('only-last');stepPlayer(_h,s.steps)},
  router:function(s){var _h=document.getElementById('router');_h.classList.add('only-last');stepPlayer(_h,s.steps)},
  tag:function(s){var _h=document.getElementById('tag');_h.classList.add('only-last');stepPlayer(_h,s.steps)},
  warm:function(){deliverModel(document.getElementById('warm'))},
  hubsw:function(){hubVsSwitch(document.getElementById('hubsw'))},
  learn:function(){switchLearns(document.getElementById('learnsteps'),[['A','D'],['D','B'],['B','A'],['C','D']],{caption:'Learn from the source, send by the destination. After four frames the switch knows every host.',src:'Built on Ch6 slide 16, "Learning: Building the Table", same frames and order. Tap a panel to see that frame move.'})},
  bethe:function(){switchLearns(document.getElementById('bethe'),[['A','B'],['B','A'],['C','A'],['D','C']],{caption:'Worked solution: only the first frame floods. By then the switch has learned A, so every later destination is already in the table.',src:'Ch6 slide 17, "Think: Be the Switch" (Activity 3), the four frames in the slide\'s order, table empty at the start. Try it yourself first in Practice: Be the switch.'})},
  loop:function(){loopStorm(document.getElementById('loop'))},
  stp:function(){stpLab(document.getElementById('stp'))},
  vlan:function(){vlanSim(document.getElementById('vlan'))},
  match:function(){adminLoad(document.getElementById('match'))},
  exit:function(){exitTicket(document.getElementById('exit'))}
};
