/* ===================== BOOK QUESTIONS (Ch6) =====================
   Source: Forouzan 6e, Chapter 6 practice set. Odd-numbered answers come from the solutions file;
   even-numbered ones were worked here and checked against the slides and Figure 6.5. */
var QB_INFO={title:'Book questions',chapter:'Chapter 6',skipped:''};
var QB=[
{id:'Q6-3',src:'Book (Forouzan 6e), Ch. 6, Q6-3',sec:1,kind:'fill',form:'Converted: complete the sentence',ansFrom:'sol',
 orig:'How is a hub related to a repeater?',
 prompt:'<p>Complete the sentence.</p>',
 parts:[{label:'A hub is a ________ repeater.',ans:['multiport','multi-port','multiple port','multiple-port','multi port','multiport repeater','multi-port repeater'],ph:'one word'}],
 why:'A hub is a <b>multiport repeater</b>. It regenerates the signal like a repeater does, but out of every port. It still works only at the physical layer, so it can\'t filter anything.'},

{id:'Q6-1',src:'Book (Forouzan 6e), Ch. 6, Q6-1; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 11',imp:1,keyWhy:'Slide 11 worked example',sec:2,kind:'written',form:'Original: written',ansFrom:'sol',
 prompt:'<p>What do we mean when we say that a switch can <b>filter</b> traffic? Why is filtering important?</p>',
 model:'<p>A switch reads the <b>destination MAC address</b> of each frame, looks it up in its table, and sends the frame <b>only out the port</b> that leads to that station, instead of out every port like a hub.</p><p>That matters because the other segments never see the frame. Traffic on them drops, they don\'t share collisions, and each one keeps its bandwidth.</p>',
 points:['The switch checks the destination MAC (link-layer) address','It looks it up in its table and forwards the frame only to the port toward the destination, not to all ports','Why it matters: less traffic on the other segments (fewer collisions, more usable bandwidth)'],
 why:'Filtering is what a switch does and a hub cannot: it sends each frame only out of the port toward its destination.'},

{id:'Q6-9',src:'Book (Forouzan 6e), Ch. 6, Q6-9',sec:2,kind:'tf',form:'Converted: true or false',ansFrom:'sol',
 orig:'What do we mean when we say that a link-layer switch can filter traffic? Why is filtering important?',
 prompt:'<p>True or false, about a <b>link-layer switch</b> filtering traffic.</p>',
 st:[{t:'It decides where a frame goes by reading the destination IP address.',a:false,why:'A link-layer switch only sees link-layer (MAC) addresses. IP addresses are a router\'s job.'},
     {t:'Once it knows where the destination is, it sends the frame out only that port.',a:true,why:'That is filtering: the frame leaves on one port instead of on every port.'},
     {t:'A hub can filter traffic too, since it regenerates the signal.',a:false,why:'Regenerating is all a hub does. It has no addresses and no table, so every frame goes out every port.'},
     {t:'Filtering reduces the traffic that reaches the other segments.',a:true,why:'Frames stay on the segment they belong to, which is why filtering matters.'}],
 why:'Q6-9 asks the same thing as Q6-1, just naming the link layer. The answer: switches have access to station link-layer addresses, forward each frame only toward its segment, and so reduce traffic.'},

{id:'Q6-2',src:'Book (Forouzan 6e), Ch. 6, Q6-2',sec:2,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'What is a transparent switch?',
 prompt:'<p>What is a <b>transparent</b> switch?</p>',
 o:['A switch the stations don\'t know is there: you can add or remove it with no reconfiguration','A switch that sends every frame out every port, so all traffic is visible','A switch whose table an administrator types in by hand','A switch that works only at the physical layer, so it never reads addresses'],a:0,
 why:'<b>Transparent</b> means invisible to the stations. They never know the switch exists, and adding or removing it needs no reconfiguration. It builds its table itself by learning (IEEE 802.1d: forwarding, learning, loop-free).',
 whyNot:{1:'That\'s flooding, which a switch does only for unknown destinations. "Transparent" isn\'t about visible traffic.',2:'That\'s the opposite: a transparent switch learns its table automatically from traffic.',3:'That describes a hub or repeater. A switch works at the data-link layer and reads MAC addresses.'}},

{id:'Q6-4',src:'Book (Forouzan 6e), Ch. 6, Q6-4',sec:3,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'What is the difference between a forwarding port and a blocking port?',
 prompt:'<p>After spanning tree runs, what is the difference between a <b>forwarding</b> port and a <b>blocking</b> port?</p>',
 o:['A forwarding port passes frames; a blocking port stays connected but forwards no frames','A blocking port is physically unplugged by the algorithm','A blocking port only drops broadcast frames and forwards the rest','Only the root switch has forwarding ports'],a:0,
 why:'Ports on the tree <b>forward</b>. Ports off the tree <b>block</b>: the cable stays plugged in, but no frames cross it. That removes the loop logically, and the link waits in reserve.',
 whyNot:{1:'No cables move. The tree is logical, on top of the physical wiring.',2:'A blocking port forwards nothing, not just broadcasts.',3:'Every switch has forwarding ports, including its port toward the root.'}},

{id:'P6-2',src:'Book (Forouzan 6e), Ch. 6, P6-2; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 20, its figure, mirrored',imp:1,keyWhy:'Slide 20 figure, mirrored',sec:3,kind:'order',form:'Converted: put in order',ansFrom:'ours',
 orig:'Repeat the steps in Figure 6.5 if host F in LAN 2 sends a frame to host B in LAN 1.',
 prompt:'<p>In Figure 6.5 (two LANs joined by two switches, both tables empty), host <b>F</b> in LAN 2 sends a frame to host <b>B</b> in LAN 1. Put the events in order.</p>',
 items:['F sends the frame on LAN 2; both switches receive it on port 2','Both switches add "F, port 2" to their tables and, not knowing B, forward the frame to LAN 1','Two copies of the frame are now on LAN 1, so B gets a duplicate','Each switch receives the other\'s copy on port 1, changes F to port 1 and forwards it back to LAN 2','Two copies are on LAN 2 again, and the cycle repeats forever'],
 why:'It\'s Figure 6.5 mirrored: F takes A\'s role and the frame starts on LAN 2. Every pass doubles back through the other switch, so the copies never stop and the tables keep flipping F between ports 1 and 2.'},

{id:'P6-3',src:'Book (Forouzan 6e), Ch. 6, P6-3',sec:3,kind:'mcq',form:'Converted: multiple choice',ansFrom:'sol',
 orig:'Repeat the steps in Figure 6.5 if host B in LAN 1 sends a frame to host C in the same LAN.',
 prompt:'<p>Same network as Figure 6.5, both tables empty. Host <b>B</b> in LAN 1 sends a frame to host <b>C</b>, also in LAN 1. What happens?</p>',
 o:['C gets it through the hub, and both switches also flood it to LAN 2, starting the same loop','Only C gets it: the switches see that C is on LAN 1 and drop the frame','Only the first switch forwards it, because the second one hears it later','Nothing reaches LAN 2, because frames between hosts on one LAN never cross a switch'],a:0,
 why:'C gets the frame through the hub. But the switches don\'t know C yet, so each one learns "B, port 1" and <b>floods</b> the frame to LAN 2. Two copies come back to LAN 1, and the loop runs just like Figure 6.5.',
 whyNot:{1:'The trap: a switch can only filter a destination already in its table. With empty tables, it floods.',2:'Both switches hear the frame at the same time on their port 1, and both forward it.',3:'A switch filters a frame only when its table says the destination is on the port it came from. It doesn\'t know that yet.'},
 flag:'In the solutions file figure, the switches still show "B, port 1" after the copies come back. By Figure 6.5\'s own pattern (panel c changes A to port 2), they should flip to "B, port 2" at that point.'},

{id:'P6-45',src:'Book (Forouzan 6e), Ch. 6, P6-4 and P6-5',sec:3,kind:'tf',form:'Converted: true or false',ansFrom:'mixed',label:'P6-4 & P6-5',
 orig:'P6-4: In Figure 6.5, do we have a loop problem if we change the hub in one of the LANs with a link-layer switch? P6-5: … if we change each hub in the LANs with a link-layer switch?',
 prompt:'<p>Figure 6.5 again. True or false?</p>',
 st:[{t:'Replace the hub in <b>one</b> LAN with a switch, and the loop disappears.',a:false,why:'The loop comes from the two switches joining the LANs in parallel. Changing what\'s inside one LAN doesn\'t remove that second path.'},
     {t:'Replace the hubs in <b>both</b> LANs with switches, and the loop is still there.',a:true,why:'Traffic inside each LAN drops, but the two switches between the LANs still forward frames in both directions (solutions file, P6-5).'}],
 why:'Only spanning tree, which blocks one of the two parallel paths, fixes the loop.'},

{id:'P6-6',src:'Book (Forouzan 6e), Ch. 6, P6-6; same method as Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26 (a different network)',imp:1,keyWhy:'Slides 25 and 26 method (same steps, different network)',sec:3,kind:'ports',form:'Converted: build the tree',ansFrom:'ours',
 orig:'Find the spanning tree and the logical connection between the switches in Figure 6.13.',
 prompt:'<p>Figure 6.13: four switches joined through four LANs in a ring. S1 has the smallest ID. <b>Tap the port(s) that should block</b> so the tree has no loop and every LAN keeps its shortest path to the root.</p>',
 graph:{w:660,h:300,nodes:[{id:'S1',x:80,y:50,t:'sw'},{id:'LAN 1',x:330,y:50,t:'lan'},{id:'S2',x:580,y:50,t:'sw'},{id:'LAN 2',x:80,y:150,t:'lan'},{id:'LAN 3',x:580,y:150,t:'lan'},{id:'S3',x:80,y:250,t:'sw'},{id:'LAN 4',x:330,y:250,t:'lan'},{id:'S4',x:580,y:250,t:'sw'}],
  edges:[{id:'a',sw:'S1',lan:'LAN 1',p:1},{id:'b',sw:'S1',lan:'LAN 2',p:2},{id:'c',sw:'S2',lan:'LAN 1',p:1},{id:'d',sw:'S2',lan:'LAN 3',p:2},{id:'e',sw:'S3',lan:'LAN 2',p:1},{id:'f',sw:'S3',lan:'LAN 4',p:2},{id:'g',sw:'S4',lan:'LAN 3',p:1},{id:'h',sw:'S4',lan:'LAN 4',p:2}]},
 valid:[['h'],['g']],
 why:'<b>S1 is the root</b> (smallest ID). LAN 1 and LAN 2 hang off it. S2 reaches the root through LAN 1, and S3 through LAN 2. Then LAN 3 is reached through S2, and LAN 4 through S3. That leaves <b>S4</b> with two equally short ways to the root, through LAN 3 or through LAN 4. Keeping both closes the ring, so <b>exactly one S4 port blocks</b>. If ties go to the lower switch ID (S2 before S3), S4 keeps port 1 and <b>port 2 to LAN 4 blocks</b>.',
 alt:'Blocking S4 port 1 (to LAN 3) instead is also a valid shortest-path tree. The slides don\'t give a tie-break rule.'},

{id:'P6-7',src:'Book (Forouzan 6e), Ch. 6, P6-7',sec:3,kind:'ports',form:'Converted: build the tree',ansFrom:'sol',
 orig:'Find the spanning tree and the logical connection between the switches in Figure 6.14.',
 prompt:'<p>Figure 6.14: three switches and three LANs. S1 has the smallest ID. <b>Tap the port(s) that should block.</b></p>',
 graph:{w:660,h:260,nodes:[{id:'S1',x:80,y:50,t:'sw'},{id:'LAN 1',x:330,y:50,t:'lan'},{id:'S2',x:580,y:50,t:'sw'},{id:'LAN 2',x:80,y:210,t:'lan'},{id:'S3',x:330,y:210,t:'sw'},{id:'LAN 3',x:580,y:210,t:'lan'}],
  edges:[{id:'a',sw:'S1',lan:'LAN 1'},{id:'b',sw:'S2',lan:'LAN 1'},{id:'c',sw:'S3',lan:'LAN 1'},{id:'d',sw:'S1',lan:'LAN 2'},{id:'e',sw:'S3',lan:'LAN 2'},{id:'f',sw:'S2',lan:'LAN 3'},{id:'g',sw:'S3',lan:'LAN 3'}]},
 valid:[['c','f'],['c','g'],['e','f'],['e','g']],
 why:'<b>S1 is the root.</b> LAN 1 and LAN 2 hang off it (cost 1). S2 reaches the root through LAN 1. S3 is on both LAN 1 and LAN 2, so it keeps one and blocks the other. LAN 3 can be reached through S2 or through S3, so one of those ports blocks. The solutions file keeps S3 on LAN 2 and S3 for LAN 3, so it blocks <b>S3\'s port to LAN 1</b> and <b>S2\'s port to LAN 3</b>.',
 alt:'Every pair here ties on cost, so all four combinations (one S3 port to LAN 1 or LAN 2, plus one port to LAN 3) are valid trees, and the slides give no tie-break rule. The solutions file blocks S3 to LAN 1 and S2 to LAN 3. With a lower-ID tie-break, as in P6-6, S2 would win LAN 3 and S3\'s port to LAN 3 would block instead.'},

{id:'P6-1',src:'Book (Forouzan 6e), Ch. 6, P6-1; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 31, its table',imp:1,keyWhy:'Slide 31 table',sec:4,kind:'fill',form:'Converted: complete the sentence',ansFrom:'sol',
 orig:'A switch uses a filtering table; a router uses a routing table. Can you explain the difference?',
 prompt:'<p>Complete both sentences.</p>',
 parts:[{label:'A switch\'s filtering table is searched with the frame\'s ______ destination address.',sel:['link-layer (MAC)','network-layer (IP)','port-number (transport)'],a:0},{label:'A router\'s routing table is searched with the packet\'s ______ destination address.',sel:['link-layer (MAC)','network-layer (IP)','port-number (transport)'],a:1}],
 why:'Each device uses the address of the highest layer it understands. A switch (layer 2) uses the <b>link-layer</b> address of the frame. A router (layer 3) uses the <b>network-layer</b> address of the datagram.'},

{id:'Q6-10',src:'Book (Forouzan 6e), Ch. 6, Q6-10',sec:4,kind:'written',form:'Original: written',ansFrom:'ours',
 prompt:'<p>Which one has more overhead, a <b>switch</b> or a <b>router</b>? Explain your answer.</p>',
 model:'<p>A <b>router</b> has more overhead.</p><p>It processes each packet at <b>three layers</b> instead of two, searches its <b>routing table</b> by network-layer (IP) address, and <b>rewrites the MAC addresses</b> (builds a new frame) before sending the packet on. A switch only reads the frame\'s MAC address, finds the port, and forwards it unchanged.</p>',
 points:['A router has more overhead','It works at three layers (up to the network layer) instead of two','It looks up the routing table using the network-layer (IP) address','It changes the link-layer (MAC) addresses / builds a new frame before forwarding'],
 why:'Same logic as Q6-11 (hub vs switch), one layer higher: the more layers a device processes, the more work per frame.'},

{id:'Q6-5',src:'Book (Forouzan 6e), Ch. 6, Q6-5; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 32 and 33, their example',imp:1,keyWhy:'Slides 32 and 33 example',sec:5,kind:'written',form:'Original: written',ansFrom:'sol',
 prompt:'<p>How does a VLAN save a company <b>time and money</b>?</p>',
 model:'<p>Group membership is set by <b>software</b>, not by cables. When a person moves to another group or another office, the administrator changes the VLAN configuration instead of <b>rewiring</b> anything, so no physical reconfiguration is needed.</p>',
 points:['Reconfiguration is done in software','No physical rewiring is needed when someone moves between groups'],
 why:'The solutions file says the same: the reconfiguration is done in software, so no physical reconfiguration is needed.'},

{id:'Q6-6',src:'Book (Forouzan 6e), Ch. 6, Q6-6',sec:5,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'How does a VLAN provide extra security for a network?',
 prompt:'<p>How does a VLAN add <b>security</b> to a network?</p>',
 o:['Broadcasts reach only members of the same VLAN, so people outside the group never receive them','It encrypts every frame inside the VLAN','It hides each station\'s MAC address from the switch','It blocks all traffic coming from other buildings'],a:0,
 why:'A VLAN is its own broadcast domain. A message sent to the group goes only to that group\'s members, so someone outside the group can\'t receive it, even on the same switch.',
 whyNot:{1:'VLANs don\'t encrypt anything. The protection comes from who receives the frames.',2:'The switch still uses MAC addresses to forward frames, inside every VLAN.',3:'A VLAN can span buildings. Location isn\'t what it filters on.'}},

{id:'Q6-7',src:'Book (Forouzan 6e), Ch. 6, Q6-7',sec:5,kind:'tf',form:'Converted: true or false',ansFrom:'sol',
 orig:'How does a VLAN reduce network traffic?',
 prompt:'<p>True or false, about how a VLAN reduces traffic.</p>',
 st:[{t:'A broadcast sent in VLAN 1 also reaches the members of VLAN 2 on the same switch.',a:false,why:'Broadcasts stay inside their own VLAN.'},
     {t:'A VLAN creates virtual work groups, and broadcasts go only to members of the group.',a:true,why:'That\'s how traffic drops: everyone else is spared the group\'s broadcasts.'},
     {t:'A VLAN reduces traffic by making each frame smaller.',a:false,why:'Frames aren\'t shrunk. Fewer stations receive them.'}],
 why:'The solutions file\'s answer: a VLAN creates virtual work groups, and each member can broadcast to the others in the group, without disturbing everyone else.'},

{id:'Q6-8',src:'Book (Forouzan 6e), Ch. 6, Q6-8; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 37, and activity 6 on slide 39',imp:1,keyWhy:'Slide 37 and Activity 6',sec:5,kind:'multi',form:'Converted: select all that apply',ansFrom:'ours',
 orig:'What is the basis for membership in a VLAN?',
 prompt:'<p>What can a vendor use as the basis for <b>VLAN membership</b>? Pick all that apply.</p>',
 o:['Port (interface) numbers','MAC addresses','IP addresses','A combination of these','Which floor of the building a station is on','How long the station\'s cable is'],a:[0,1,2,3],
 why:'Your slides show <b>interface numbers</b>, <b>MAC addresses</b> and a <b>combination</b>. The book adds <b>IP addresses</b> (and IP multicast addresses). Physical location and cable length are exactly what VLANs free you from.',
 note:'IP addresses are in the book\'s list but not on your slide. The slide\'s own list is interface numbers, MAC addresses and a combination.'},

{id:'Q6-11',src:'Book (Forouzan 6e), Ch. 6, Q6-11',sec:6,kind:'mcq',form:'Converted: multiple choice',ansFrom:'sol',
 orig:'Which one has more overhead, a hub or a switch? Explain your answer.',
 prompt:'<p>Which one has more overhead, a <b>hub</b> or a <b>switch</b>?</p>',
 o:['A switch: it processes frames at two layers and searches a table, while a hub only regenerates the signal','A hub: it sends every frame out every port, which is more work','The same: both regenerate the signal','A hub: it has to detect collisions on every port'],a:0,
 why:'A switch works at <b>two layers</b> and has to search its table for the forwarding port, on top of regenerating the signal. A hub works at <b>one layer</b> and only regenerates.',
 whyNot:{1:'The trap: flooding creates more traffic on the network, but it\'s less processing for the device. Overhead is about the work each device does.',2:'Both regenerate, but the switch also reads the address and searches its table.',3:'Collision handling isn\'t what makes a device heavier: the stations run CSMA/CD, and the hub just repeats bits without reading or looking anything up. The switch still does more work per frame.'}}
];

/* ===================== CLASS ACTIVITIES (CH6) =====================
   Practice versions of the class activities on the professor's slides (shape: design/ux/BACKLOG.md "Activities shape";
   rule: docs/BRIEF-NEW-CHAPTER.md 5.7; drafts and checks: design/activities/ACTIVITIES.md, items.json).
   Items with act go to the chapter's "Class activities" Practice section. QB_INFO.acts is that section in slide order:
   {id} = an item below, {ref} = an existing book item that already asks the activity (listed there too, not duplicated). */
QB.push(
{"id":"CA6-W1","label":"Act 1","act":"Activity 1: Shout, ask, or mail?","sec":0,"slideId":"ch6:shout-ask-or-mail","src":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 3, activity 1 (warm-up)","kind":"fill","form":"Class activity: match","ansFrom":"slides","orig":"You must deliver one message to one person. Match each way to a network device. Shout across the open office; Ask a receptionist who knows every desk; Post office to another building. Word bank: Hub, Switch, Router","prompt":"<p>You must deliver one message to one person. Match each way to a network device.</p>","parts":[{"label":"Shout across the open office","sel":["Hub","Switch","Router"],"a":0},{"label":"Ask a receptionist who knows every desk","sel":["Hub","Switch","Router"],"a":1},{"label":"Post office to another building","sel":["Hub","Switch","Router"],"a":2}],"hint":"Who hears the message? Everyone, only the right desk, or someone in a different building?","why":"<b>Shout = hub</b>: everyone hears it and only the target keeps it. <b>Receptionist = switch</b>: it knows which desk (port) each person is at. <b>Post office = router</b>: it connects separate networks."},

{"id":"CA6-SW1","label":"Act 3","act":"Activity 3: Be the switch","sec":2,"slideId":"ch6:watch-the-table-fill","src":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3 \"Be the switch\"","kind":"fill","form":"Class activity: trace the table","ansFrom":"slides","orig":"Table starts empty. Hosts A-D are on ports 1-4. For frames A→B, B→A, C→A, D→C: flood or forward? Learns?","prompt":"<p>Be the switch. Hosts <b>A to D are on ports 1 to 4</b> and the table <b>starts empty</b>. Four frames arrive in this order: <b>A→B</b>, <b>B→A</b>, <b>C→A</b>, <b>D→C</b>. For each, flood or forward, and what does the switch learn?</p>","parts":[{"label":"A→B: flood or forward?","sel":["Flood (ports 2, 3, 4)","Forward (port 1)","Forward (port 2)","Forward (port 3)"],"a":0},{"label":"A→B: learns","sel":["A = port 1","B = port 2","C = port 3","D = port 4"],"a":0},{"label":"B→A: flood or forward?","sel":["Flood (ports 1, 3, 4)","Forward (port 1)","Forward (port 2)","Forward (port 3)"],"a":1},{"label":"B→A: learns","sel":["A = port 1","B = port 2","C = port 3","D = port 4"],"a":1},{"label":"C→A: flood or forward?","sel":["Flood (ports 1, 2, 4)","Forward (port 1)","Forward (port 2)","Forward (port 3)"],"a":1},{"label":"C→A: learns","sel":["A = port 1","B = port 2","C = port 3","D = port 4"],"a":2},{"label":"D→C: flood or forward?","sel":["Flood (ports 1, 2, 3)","Forward (port 1)","Forward (port 2)","Forward (port 3)"],"a":3},{"label":"D→C: learns","sel":["A = port 1","B = port 2","C = port 3","D = port 4"],"a":3}],"hint":"Unknown destination: flood. Known destination: one port. The switch always learns from the <b>source</b> address, never the destination.","why":"<b>A→B:</b> B is unknown, so <b>flood</b> on ports 2, 3, 4; learn <b>A = port 1</b>. <b>B→A:</b> A is known, so <b>forward on port 1</b>; learn <b>B = port 2</b>. <b>C→A:</b> forward on port 1; learn <b>C = port 3</b>. <b>D→C:</b> C was learned from the last frame, so <b>forward on port 3</b>; learn <b>D = port 4</b>. After 4 frames the switch knows all four stations."},

{"id":"CA6-ST1","label":"Act 4","act":"Activity 4: Find the tree","sec":3,"slideId":"ch6:move-the-root-cut-a-cable","src":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4 \"Find the tree\"","kind":"fill","form":"Class activity: build the tree","ansFrom":"slides","figure":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23: S1 (ID 42) top, S2 (ID 17) left, S3 (ID 8) right, S4 (ID 25) below S3. Links S1-S2, S1-S3, S2-S3, S3-S4.","orig":"1 Which switch becomes the root? 2 Which link is blocked to remove the loop? Cost = hop count","prompt":"<p>Four switches: <b>S1 (ID 42)</b>, <b>S2 (ID 17)</b>, <b>S3 (ID 8)</b>, <b>S4 (ID 25)</b>. Links: S1–S2, S1–S3, S2–S3 and S3–S4. Cost = hop count.</p><p>1. Which switch becomes the root? 2. Which link is blocked to remove the loop?</p>","parts":[{"label":"1. Root","sel":["S1 (ID 42)","S2 (ID 17)","S3 (ID 8)","S4 (ID 25)"],"a":2},{"label":"2. Blocked link","sel":["S1–S2","S1–S3","S2–S3","S3–S4"],"a":0}],"hint":"The root is the switch with the smallest ID. Then keep each switch's shortest path to the root; a link that is on nobody's shortest path only closes a loop.","why":"<b>Root = S3</b>: the smallest ID is 8. S1 and S2 each reach S3 in <b>1 hop</b> over their own links, and S4 hangs off S3. The <b>S1–S2</b> link is on no shortest path, it only closes the loop S1–S2–S3, so it is <b>blocked</b>.","note":"The deck shows this figure on the \"Move the root, cut a cable\" slide (Class activity 4); the card can reuse it."},

{"id":"CA6-TF1","label":"Act 5","act":"Activity 5: True or false?","sec":4,"slideId":"ch6:four-claims-about-who-changes-what","src":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 29, activity 5","kind":"tf","form":"Class activity: true or false","ansFrom":"slides","prompt":"<p>True or false?</p>","st":[{"t":"A switch changes the MAC addresses in a frame.","a":false,"why":"Switches never change MACs."},{"t":"A router changes the MAC addresses when it forwards a packet.","a":true,"why":"MACs are local, so routers rewrite them."},{"t":"A hub checks the destination MAC address.","a":false,"why":"A hub is physical layer only: it regenerates bits and looks at nothing."},{"t":"A router has a network-layer address for each interface.","a":true,"why":"Each interface has one link-layer and one network-layer address."}],"hint":"Place each device in its layers: hub = 1, switch = 1 + 2, router = 1 + 2 + 3. MAC addresses only have local jurisdiction.","why":"A <b>switch</b> reads MAC addresses but never changes them. A <b>router</b> works up to layer 3; MAC addresses are only meaningful on one link, so it <b>rewrites</b> source and destination MACs for the next link, and it has <b>two addresses per interface</b> (link-layer and network-layer). A <b>hub</b> works only at layer 1 and does not look at addresses at all."},

{"id":"CA6-VL1","label":"Act 6","act":"Activity 6: Match the scenario","sec":5,"slideId":"ch6:match-the-scenario","src":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6","kind":"fill","form":"Class activity: match","ansFrom":"slides","orig":"Match the scenario. Word bank: Manual, Automatic, Semiautomatic, Interface numbers","prompt":"<p>Match each scenario to a word from the bank: <b>Manual</b>, <b>Automatic</b>, <b>Semiautomatic</b>, <b>Interface numbers</b>.</p>","parts":[{"label":"1. Admin types port numbers into the VLAN software and moves users by hand","sel":["Manual","Automatic","Semiautomatic","Interface numbers"],"a":0},{"label":"2. A user changes projects and is moved to the new VLAN automatically","sel":["Manual","Automatic","Semiautomatic","Interface numbers"],"a":1},{"label":"3. Initial setup is manual; later moves happen on their own","sel":["Manual","Automatic","Semiautomatic","Interface numbers"],"a":2},{"label":"4. Ports 4, 10 and 12 are placed in VLAN 2","sel":["Manual","Automatic","Semiautomatic","Interface numbers"],"a":3}],"hint":"Three words are about who does the configuring (configuration types). One word is about what the grouping is based on (membership).","why":"<b>1. Manual</b>: the admin assigns stations at setup and moves them by hand. <b>2. Automatic</b>: stations join or leave a VLAN by admin-defined criteria, such as a project number. <b>3. Semiautomatic</b>: the initial setup is manual, migrations are automatic. <b>4. Interface numbers</b>: this one is a membership basis, not a configuration type; ports 4, 10, 12 → VLAN 2 is grouping by port."},

{"id":"CA6-PR1","label":"Act 7","act":"Activity 7: Cross-building project","sec":5,"slideId":"ch6:cross-building-project","src":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 43, activity 7 \"Cross-building project\" (think, pair, share)","kind":"written","form":"Class activity: written","ansFrom":"ours","prompt":"<p>Prof. X (CS building) and Prof. Y (Physics building) share a project. They are on <b>different switches</b>.</p><p>1. How can a VLAN put them in one work group?<br>2. What must the two switches share, and how?<br>3. What do they gain in cost and security?</p>","model":"<p><b>1.</b> Define one VLAN that spans both switches (joined through the backbone switch) and put Prof. X's and Prof. Y's stations in it, by port, by MAC address or a combination. Same VLAN, different buildings: same work group.</p><p><b>2.</b> Each switch must know which stations on the <b>other</b> switch belong to which VLAN. They share VLAN membership by <b>table maintenance</b> (swapping membership tables periodically), <b>frame tagging</b> (an extra header names the destination VLAN; standardised as <b>IEEE 802.1Q</b>), or <b>time-division multiplexing</b> (the trunk is split into one channel per VLAN).</p><p><b>3.</b> <b>Cost and time:</b> nobody moves offices or re-runs cables; it is a software change. <b>Security:</b> the VLAN is a broadcast domain, so the project's broadcasts reach only the group and not the rest of either building.</p>","points":["Create one VLAN spanning both switches and assign both professors' stations to it (by port, MAC or a combination)","The switches must share VLAN membership information","Ways to share it: table maintenance, frame tagging (IEEE 802.1Q) or time-division multiplexing","Cost and time: a software change, no rewiring or moving","Security: broadcasts stay inside the VLAN, so only the group hears them"],"hint":"Use three slides: VLANs across switches (backbone), Communication among switches (three methods), and Advantages of VLANs.","why":"The answer is built from slides 35, 41 and 42: a VLAN can group stations on different switches, the switches must exchange membership (802.1Q tagging is the standard), and the payoff is software moves instead of cabling plus broadcasts limited to the group.","note":"The slides have no answer slide for this activity (think, pair, share). The model answer is assembled from slides 35, 41 and 42. Book Q6-5 and Q6-6 ask the cost and security halves on their own."},

{"id":"CA6-EX1","label":"Act 8","act":"Activity 8: Exit ticket","sec":6,"slideId":"ch6:the-chapter-in-five-lines","src":"Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 45, activity 8 (exit ticket)","kind":"fill","form":"Class activity: fill in the blanks","ansFrom":"ours","prompt":"<p>Fill in the blanks.</p>","parts":[{"label":"1. A ________ sends every frame out of all other ports.","ans":["hub","a hub","multiport repeater","multi-port repeater"],"ph":"one word"},{"label":"2. A switch learns addresses from the ________ address.","ans":["source","source mac","source mac address","source address"],"ph":"one word","hints":[{"match":"^dest","msg":"The destination tells it where to send. It learns where the sender is."}]},{"label":"3. The ________ algorithm removes loops.","ans":["spanning tree","spanning-tree","spanningtree","spanning tree algorithm","stp"],"ph":"two words"},{"label":"4. IEEE ________ defines VLAN frame tagging.","ans":["802.1Q","8021q","ieee 802.1q"],"ph":"e.g. 802.x"}],"hint":"All four answers are on the Key Takeaways slide and the Communication Among Switches slide.","why":"<b>1. Hub</b>: no filtering, every frame leaves every other port. <b>2. Source</b>: destination says where to send; source says what to learn. <b>3. Spanning tree</b>: it blocks ports so there is exactly one path between any two LANs. <b>4. 802.1Q</b> (1996) standardises frame tagging and multivendor VLANs.","note":"The slide has no answer slide; answers come from slides 41 and 44. The \"muddiest point\" prompt is personal and is not an item. Watch 802.1Q against 802.1d (transparent switches)."}
);
QB_INFO.acts=[
 {"id":"CA6-W1"},
 {"id":"CA6-SW1"},
 {"id":"CA6-ST1"},
 {"id":"CA6-TF1"},
 {"id":"CA6-VL1"},
 {"id":"CA6-PR1"},
 {"id":"CA6-EX1"}
];
