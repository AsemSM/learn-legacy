/* ICS 343 Chapter 6: Connecting devices and VLANs. Plan: STORY.md. One switched LAN: it learns, it loops, it is divided.
   Figures come from systems/net-switch; the one-offs are in widgets.js. Slide ids never change. */
var LESSON={name:'Connecting devices and VLANs: how a switch finds everyone',
  sections:['Start','Three kinds of box','The switch learns','The backup cable','Where a LAN ends','Virtual LANs'],
  keyPoints:[
   'Hub: physical layer, repeats every signal on every other port. Switch: up to the data-link layer, uses link-layer addresses. Router: up to the network layer, uses IP addresses too.',
   'A switch learns from the source address and forwards by the destination address.',
   'Unknown destination or broadcast: the frame leaves every port except the one it came in on. Known destination: one port.',
   'A switch never changes the addresses in a frame. A router writes new link-layer addresses, source and destination.',
   'Two switches between the same LANs make a loop, and copies of a frame circle in it for ever.',
   'Spanning tree: the smallest ID is the root; shortest paths from the root; join them; every port off the tree blocks. The cables stay.',
   'A switch forwards broadcasts, so a switched LAN is one broadcast domain. A router ends it.',
   'A VLAN is a LAN made by software, and each VLAN is its own broadcast domain.',
   'Between switches, VLAN membership travels by table maintenance, frame tagging (IEEE 802.1Q) or time-division multiplexing.'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: chapter 6'};

/* ---------- helpers: notation tokens, terms, linked words, beats ---------- */
function ch6_n(k,h,ln){return '<span class="nt" data-k="'+k+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch6_nd(h,ln){return ch6_n('node',h,ln||'n:'+h)}
function ch6_hx(h,ln){return ch6_n('hex',h,ln)}
function ch6_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch6_tm(h,t,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch6_p(){return [].map.call(arguments,function(h){return '<p>'+h+'</p>'}).join('')}
function ch6_beats(L){return '<ol class="beats">'+L.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb"><p>'+b.p+'</p></div></li>'}).join('')+'</ol>'}
function ch6_fig(id){return '<div id="ch6-'+id+'"></div>'}
var ch6_A=ch6_nd('A'),ch6_B=ch6_nd('B'),ch6_C=ch6_nd('C'),ch6_D=ch6_nd('D'),ch6_S=[1,2,3,4,5].reduce(function(o,i){o[i]=ch6_nd('S'+i);return o},{});

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Chapter 6',h:'How a switch finds everyone',hero:true,
 idea:ch6_p('Plug a new computer into a switch. You type nothing and configure nothing, and seconds later frames reach it, on the right cable and on no other.',
  '<b>Nobody told the switch where the computer is. It found out by listening.</b>',
  'This chapter starts with that trick. Then it adds a second cable for safety, and the network chokes on its own copies. The cure is to switch part of it off, on purpose.',
  'At the end, one switch is divided into several LANs without touching a single cable.'),
 key:'A switch learns where everyone is, survives backup cables, and can act as several LANs.'},

/* ===================== 1 Three kinds of box ===================== */
{id:'three-ways',s:1,t:'Three kinds of box',h:'Shout, ask at the desk, or post it',
 idea:ch6_p('You have a message for one person in a big open office. You could shout it: everyone hears, and one person keeps it. You could ask the receptionist, who knows every desk. If the person works in another building, you use the post.',
  'Networks have a box for each of these. A '+ch6_tm('hub','hub','bar:hub')+' shouts. A '+ch6_tm('switch','switch','bar:sw')+' is the receptionist. A '+ch6_tm('router','router','bar:r')+' is the post office: it carries messages between separate networks.',
  '<b>What a box can do depends on how many layers it understands.</b> A '+ch6_lk('hub','bar:hub')+' works only in the physical layer: it sees signals, no addresses. A '+ch6_lk('switch','bar:sw')+' adds the data-link layer, so it reads link-layer addresses. A '+ch6_lk('router','bar:r')+' adds the network layer, so it reads IP addresses as well.',
  'A device that goes all the way up to the application layer is called a '+ch6_tm('gateway','gateway')+'.'),
 b:ch6_fig('layers'),after:'ch6_layers',
 key:'Hub: layer 1. Switch: layers 1 and 2. Router: layers 1, 2 and 3.'},

{id:'repeater',s:1,t:'Three kinds of box',h:'A signal made new',
 idea:ch6_p('We start with the simplest box, which reads no addresses and works only on the signal. A signal fades as it travels, and after some distance the receiver can no longer tell a 1 from a 0. That is why every cable has a maximum length.',
  'A '+ch6_tm('repeater','repeater','rp:box')+' sits before that point. '+ch6_lk('The signal comes in','rp:in')+' weak and bent, the repeater reads the bits while they are still readable, and '+ch6_lk('sends them out fresh','rp:out')+'. <b>It copies bits and understands nothing about them</b>, so frames, addresses and even damaged frames all pass.',
  'A hub is a repeater with many ports, in the middle of a star: every station has its own cable to the hub. Each of those cables still has its limit. In 10Base-T, the Ethernet that runs at 10 Mbps over twisted pair, a station can be at most 100 m from its hub.',
  'To reach further, connect several hubs to a higher hub. Every hub regenerates the signal again, so each level adds another 100 m cable, and the LAN grows level by level.'),
 b:ch6_fig('repeater'),after:'ch6_repeater',
 key:'A repeater regenerates the signal to reach further. A hub is a repeater with many ports.'},

{id:'hub',s:1,t:'Three kinds of box',h:'Everyone gets a copy',
 idea:ch6_p('Give a repeater many ports, and it is called a hub. '+ch6_A+' sends one frame to '+ch6_B+' through a hub. The hub cannot read the destination address, and it has no address of its own. So it does the only thing it can: it repeats the bits out of '+ch6_lk('every other port','p:2 p:3 p:4')+'.',
  ch6_B+' finds its own address in the frame and keeps it. '+ch6_C+' and '+ch6_D+' receive the whole frame, see that it is for someone else, and throw it away.',
  'Their cables were busy all that time. If '+ch6_C+' had been sending, the two frames would have collided.',
  'What is missing is '+ch6_tm('filtering','filtering')+': <b>sending a frame only where it is needed</b>. For that, a box must read addresses.'),
 b:ch6_fig('hub'),after:'ch6_hub',
 key:'A hub has no address, reads no address and filters nothing: one frame in, a copy out of every other port.'},

{id:'switch-table',s:1,t:'Three kinds of box',h:'One frame, one way out',
 idea:ch6_p('Replace the hub with a switch and send the same frame from '+ch6_A+' to '+ch6_B+'. The switch reads the destination, '+ch6_hx('71:2B:13:45:61:42','t:B')+', and looks it up in its '+ch6_tm('switching table','switching table')+': a list that says which address is behind which port.',
  ch6_lk('The entry says port 2','t:B')+'. So the frame leaves by '+ch6_lk('port 2','p:2')+' and by no other. '+ch6_C+' and '+ch6_D+' never notice.',
  'The switch also regenerates the signal, like a hub. And it changes nothing in the frame: <b>the addresses that came in are the addresses that go out</b>. So the stations cannot even tell that a switch is there.',
  'Everything now depends on that table.'),
 b:ch6_fig('table'),after:'ch6_table',
 key:'A switch looks up the destination address and sends the frame out of one port, unchanged.'},

{id:'two-at-once',s:1,t:'Three kinds of box',h:'Two conversations at once',
 idea:ch6_p('Let '+ch6_A+' send to '+ch6_B+' and '+ch6_C+' to '+ch6_D+' at the same moment. Through a hub, both signals go everywhere, and they collide. Only one of the two can speak at a time, so two frames need two turns.',
  'Through a switch the two frames use different cables and never meet. <b>Both arrive in one turn</b>, and each station has the full rate of its own cable instead of sharing one with everybody. If the cables are also '+ch6_tm('full duplex','full duplex')+', able to carry both directions at once, a station can even send while it receives. Then nothing can collide at all, so a station may send whenever it likes.',
  'There is a second gain. A switch takes in the whole frame and keeps it, and only then sends it out on the other cable, at that cable\'s own rate. So the two sides need not match. '+ch6_A+' may be on twisted pair at 10 Mbps and '+ch6_B+' on fiber at 100 Mbps.',
  'Rates and cables may differ, as long as the frame format is the same.'),
 b:ch6_fig('two'),after:'ch6_two',
 key:'A switch removes collisions and joins different rates and cables, if the frame format is the same.'},

{id:'check-devices',s:1,t:'Check · Three kinds of box',h:'A frame through a switch',
 q:'<p>A sends a frame to B through a switch. The table is complete. Which source address does B find in the frame?</p>',
 o:['The address of the switch port that B is connected to','The address of A','The broadcast address, since the switch forwarded it','No source address, since the switch removed it'],a:1,
 why:'A switch reads the addresses and changes none. B sees exactly what A sent.',
 miss:{0:{why:'Writing its own address into a frame is what a router does. A switch leaves the frame as it is.',tag:'switch-rewrites-mac'},2:{why:'A broadcast address can only be a destination. And forwarding does not change any address.',tag:'switch-rewrites-mac'},3:{why:'Every Ethernet frame keeps its source. The switch even needs it, as the next pages show.',tag:'switch-rewrites-mac'}},
 hint:'Can a station tell that there is a switch on the way?',src:'deck ch6 s11'},

/* ===================== 2 The switch learns ===================== */
{id:'who-fills',s:2,t:'The switch learns',h:'Who fills in the table?',
 idea:ch6_p('In the earliest switches a person did: the administrator typed in every address and its port. That worked until somebody changed something.',
  'Look at '+ch6_C+' in the figure. Its network card was replaced yesterday, and a new card brings a new address. The table still holds the old one and has '+ch6_lk('no entry','t:new')+' for the new address, because nobody remembered to update it.',
  'The better idea is to <b>let the switch fill in the table by itself, from the frames that pass through</b>. Then stations can be added, moved or removed, and nothing has to be configured. Such a switch is called '+ch6_tm('transparent','transparent switch')+', because the stations never know that it is there.',
  'The standard IEEE 802.1d asks three things of it: it must forward frames, learn its table from traffic, and prevent loops. The third one will surprise you later.'),
 b:ch6_fig('fills'),after:'ch6_fills',
 key:'A transparent switch builds its own table. IEEE 802.1d: forward, learn, prevent loops.'},

{id:'learning',s:2,t:'The switch learns',h:'Four frames, one finished table',
 idea:ch6_beats([
  {t:'The table is empty',press:'Before',p:'How can a switch fill its table without any help? It reads the frames that pass through. This one is new and knows nothing yet about the four stations on its ports 1 to 4, so watch what a single frame can teach it.'},
  {t:'A sends to D',press:'1. A → D',show:'p:1 t:A',p:ch6_D+' is not in the table, so the switch sends the frame out of every other port: 2, 3 and 4. This is called '+ch6_tm('flooding','flooding frames')+'. But the frame came in on port 1 with the source '+ch6_A+', so the switch has learned one thing: <b>'+ch6_A+' is at port 1</b>.'},
  {t:'D sends to B',press:'2. D → B',show:'p:4 t:D',p:ch6_B+' is unknown, so the frame floods again, out of ports 1, 2 and 3. Its source puts '+ch6_D+' at port 4 into the table.'},
  {t:'B sends to A',press:'3. B → A',show:'p:1 t:B',p:'This time the destination is known, because '+ch6_A+' was learned at port 1, so the frame leaves there and nowhere else. The switch also learns that '+ch6_B+' is at port 2.'},
  {t:'C sends to D',press:'4. C → D',show:'p:4 t:C',p:ch6_D+' is at port 4, so one port is enough, and with '+ch6_C+' learned at port 3 the table is complete. <b>The destination decides where a frame goes, while the source is what the switch learns.</b> Keep the table under the figure in mind, because one line per frame is how you write it on paper. Practice has it with new frames.'}]),
 b:ch6_fig('learn'),after:'ch6_learn',
 key:'Look up the destination, learn the source. Unknown destination: flood every port but the one it came in on.'},

{id:'learning-two',s:2,t:'The switch learns',h:'The same switch on another day',
 idea:ch6_beats([
  {t:'Two questions for every frame',press:'Before',p:'The switch was restarted, so its table is empty again, and this time the frames come in another order. For every frame ask two questions. <b>Is the destination in the table?</b> If it is, the frame leaves by that one port, otherwise by all other ports. <b>Is the source in the table?</b> If not, write it down with its port.'},
  {t:'A sends to B',press:'1. A → B',show:'p:1 t:A',p:'The destination '+ch6_B+' cannot be in an empty table, so the switch floods the frame out of ports 2, 3 and 4. The source '+ch6_A+' is new, so it writes '+ch6_A+' at port 1.'},
  {t:'B answers A',press:'2. B → A',show:'p:1 t:B',p:'The destination '+ch6_A+' is already in the table at port 1, so the frame leaves only there. The source '+ch6_B+' is new and is written at port 2. One question and one answer were enough for the switch to know both.'},
  {t:'C sends to A',press:'3. C → A',show:'p:1 t:C',p:'The destination '+ch6_A+' is known, so the frame leaves by port 1, and the new source '+ch6_C+' is written at port 3. Note that nobody has ever sent a frame <i>to</i> '+ch6_C+'. The switch learns '+ch6_C+' all the same, because '+ch6_C+' has spoken.'},
  {t:'D sends to C',press:'4. D → C',show:'p:3 t:D',p:'The destination '+ch6_C+' is known at port 3, and once the new source '+ch6_D+' is written at port 4 the table is complete. Only the first frame was flooded, because every later one went to a station that had already spoken.'}]),
 b:ch6_fig('learn2'),after:'ch6_learn2',
 key:'Destination known: one port. Unknown: every other port. Source new: write it down with its port.'},

{id:'step-switch',"s":2,"t":"Check · A new table","h":"Run the switch yourself","q":"<p>A, B, C and D are on ports 1, 2, 3 and 4. The table is empty. These frames come one after another. Out of which ports does each leave? Use commas.</p>","kind":"np-grid","a":{"rows":[[{"head":"B to D"},{"a":"1, 3, 4","norm":"set","slips":{"4":{"why":"The switch does not know D yet.","tag":"unknown-not-flooded"},"1, 2, 3, 4":{"why":"A frame never goes back out of the port it came in.","tag":"flood-includes-ingress"}}}],[{"head":"D to B"},{"a":"2","norm":"set","slips":{"1, 2, 3":{"why":"B was learned from the first frame.","tag":"not-learned"}}}],[{"head":"A to D"},{"a":"4","norm":"set","slips":{"2, 3, 4":{"why":"D was learned when it sent the second frame.","tag":"not-learned"}}}],[{"head":"C to A"},{"a":"1","norm":"set","slips":{"1, 2, 4":{"why":"A was learned from the third frame.","tag":"not-learned"}}}]]},"why":"B to D is flooded, and B is learned. D answers, so D is learned and the frame goes only to 2. A to D goes to 4, and A is learned. C to A goes to 1.","hint":"After each frame, write down whose port the switch now knows.","src":"Generated"},

{id:'odd-cases',s:2,t:'The switch learns',h:'The one who moves, and the one who is silent',
 idea:ch6_p('The rule is simple, so test it on people who do not behave.',
  ch6_lk('A moves.','t:A')+' Yesterday '+ch6_A+' was at port 1, today its cable is in port 3. The table is wrong until '+ch6_A+' sends something. That frame arrives at port 3 with the source '+ch6_A+', and the switch corrects the entry. A source can update the table as well as add to it.',
  'The printer '+ch6_nd('P')+' only receives and never sends. Its address is never a source, so it never enters the table. <b>Every frame to a silent station is flooded, for ever.</b>',
  'Two neighbors share a port: '+ch6_A+' and '+ch6_B+' are both on a hub, and the hub is on port 1. A frame from '+ch6_A+' to '+ch6_B+' reaches '+ch6_B+' through the hub. The switch sees that '+ch6_B+' is behind the same port, and sends nothing.'),
 b:ch6_fig('odd'),after:'ch6_odd',
 key:'A frame from a new port updates the entry. A silent station is never learned. Same port: do not forward.'},

{id:'check-learning',s:2,t:'Check · Learning',h:'After one frame',
 q:'<p>The table of a switch is empty. X (port 2) sends a frame to Y (port 5). What does the table hold now, and what happens when Y answers X?</p>',
 o:['Y is at port 5; the answer is flooded','Nothing yet; the answer is flooded','X is at port 2; the answer is flooded, because Y is unknown','X is at port 2; the answer leaves port 2 only'],a:3,
 why:'The first frame taught the source: X is at port 2. The answer is for X, so one port is enough. It also teaches Y.',
 miss:{0:{why:'Y is the destination. The switch cannot tell where Y is until Y itself sends.',tag:'learn-from-destination'},1:{why:'A flooded frame still has a source. X was learned from it.',tag:'flood-learns-nothing'},2:{why:'For the answer only its destination matters, and that is X, which is known.',tag:'lookup-source'}},
 hint:'Which address of the first frame tells the switch something?',src:'deck ch6 s15, s16'},

/* ===================== 3 The backup cable ===================== */
{id:'loop',s:3,t:'The backup cable',h:'A frame that never stops',
 idea:ch6_p('Two LANs are joined by one switch. If it fails, they are cut off, so the administrator adds a second switch between them as a backup.',
  'Now '+ch6_A+' on LAN 1 sends one frame to '+ch6_D+' on LAN 2, and both tables are empty. Follow it in the figure. '+ch6_lk('Both switches','n:L n:R')+' flood it, and two copies land on LAN 2.',
  'But each switch also hears the copy of the other one. '+ch6_D+' has never spoken, so it is still unknown, and each switch floods that copy back to LAN 1, where it happens again. <b>One frame was sent, and its copies never stop.</b>',
  'With a third switch between the same two LANs they even multiply. All three flood the first frame, so there are 3 copies on LAN 2. Each copy is heard by the two switches that did not send it, and both flood it back: 6 copies, then 12, then 24. No other frame gets a turn.',
  'Moving the destination does not help. Let '+ch6_A+' send to a station on its own LAN 1. With empty tables that station is unknown to both switches, so both flood the frame onto LAN 2, and the copies circle just the same. Only a switch that has already learned the destination drops the frame, because it sees that the destination sits behind the very port the frame came in on.'),
 b:ch6_fig('loop'),after:'ch6_loop',
 key:'Two paths between the same LANs make a loop: flooded frames circle for ever and eat the bandwidth.'},

{id:'loop-tables',s:3,t:'The backup cable',h:'The tables cannot settle',
 idea:ch6_p('The circling copies do a second kind of damage. A switch learns from the source of every frame it hears, and every copy still carries '+ch6_A+' as its source, whichever way it is travelling.',
  'A copy that comes from LAN 1 says that '+ch6_A+' is behind port 1, but the same frame coming back from LAN 2 says port 2. So each switch rewrites its line for '+ch6_A+' again and again, and frames meant for '+ch6_A+' are sent the wrong way.',
  'That is how a second switch, added only as a backup, brought the whole network down.'),
 b:'<table class="plain"><tr><th>A copy arrives from</th><th>It comes in on</th><th>The switch now writes</th></tr><tr><td>LAN 1</td><td>port 1</td><td>'+ch6_A+' is at port 1</td></tr><tr><td>LAN 2</td><td>port 2</td><td>'+ch6_A+' is at port 2</td></tr><tr><td>LAN 1 again</td><td>port 1</td><td>'+ch6_A+' is at port 1</td></tr></table>',
 key:'In a loop the same source address arrives on both ports, so the table entry keeps changing and frames go the wrong way.'},

{id:'block-a-port',s:3,t:'The backup cable',h:'Keep the cable, block the port',
 idea:ch6_p('Pulling the second cable out would stop the loop, and the backup would be gone. The switches do something smarter: they leave every cable in place and agree that '+ch6_lk('one port','blk')+' stays silent.',
  'A port that takes part is a '+ch6_tm('forwarding port','forwarding port')+'. A port that stays silent is a '+ch6_tm('blocking port','blocking port')+': it passes no frames on.',
  'In the figure the right switch blocks its lower port. One path is left between the LANs, and a frame from '+ch6_A+' reaches '+ch6_D+' exactly once.',
  'When the left switch fails, the right one opens its port again and takes over. <b>The loop is gone, the backup is not.</b>',
  'With two switches it is easy to see which port to block. With twenty, they need a method.'),
 b:ch6_fig('block'),after:'ch6_block',
 key:'Redundant ports are blocked, never unplugged. If the active path fails, they can open again.'},

{id:'tree-steps',s:3,t:'The backup cable',h:'The spanning tree, in four steps',
 idea:ch6_beats([
  {t:'What we want',press:'As wired',p:'Some ports have to be blocked, but which ones? The switches need a rule that gives all of them the same answer. Four switches are joined by four cables, and three of the cables form a loop. We look for a set of cables that still joins every switch and has no loop: a '+ch6_tm('spanning tree','spanning tree')+'.'},
  {t:'Elect the root',press:'1. Root',show:'n:S1',p:'Every switch has a number, its ID, and tells it to the others. The smallest ID wins. '+ch6_S[1]+' has ID 1, so it becomes the '+ch6_tm('root switch','root switch')+', the starting point of the tree.'},
  {t:'Find the shortest paths',press:'2. Paths',show:'n:S2 n:S3 n:S4',p:'From the root, find the shortest way to every other switch. Here each cable counts as one hop, and the number in the circle is the distance. '+ch6_S[2]+' and '+ch6_S[3]+' are one hop away, '+ch6_S[4]+' is two hops away, through '+ch6_S[3]+'.'},
  {t:'Join them',press:'3. Join',show:'e:S1-S2 e:S1-S3 e:S3-S4',p:'Put these paths together. The tree uses S1 to S2, S1 to S3 and S3 to S4. Four switches need three cables.'},
  {t:'Block the rest',press:'4. Block',show:'e:S2-S3',p:'The cable from '+ch6_S[2]+' to '+ch6_S[3]+' is not on any shortest path, so its ports block. <b>Root, shortest paths, join, block.</b> Now there is exactly one way between any two switches. Practice has new networks for these steps.'}])+
  '<p>Notice the count: four switches, three cables. A tree that joins all the switches always has one cable fewer than there are switches. Start with the root alone. Every cable you add to the tree brings in exactly one new switch, because a cable to a switch that is already in the tree would close a loop. So some questions need no drawing at all. 6 switches joined by 9 cables keep 6 − 1 = 5 cables in the tree, and the other 9 − 5 = 4 are blocked.</p>',
 b:ch6_fig('stp'),after:'ch6_stp',
 key:'Smallest ID is the root; shortest paths from it; join them; block every port that is not on the tree.'},

{id:'step-tree',"s":3,"t":"Check · Spanning tree","h":"Build the tree yourself","q":"<p>The IDs are S1 40, S2 8, S3 15, S4 22. The cables are S1-S2, S1-S3, S2-S3, S2-S4 and S3-S4. Each cable is one hop.</p>","kind":"np-grid","a":{"rows":[[{"head":"Root"},{"a":"S2","norm":"text","slips":{"S1":{"why":"The smallest ID wins, not the smallest name.","tag":"root-by-name"}}}],[{"head":"Cables in the tree"},{"a":"3","norm":"num","slips":{"4":{"why":"Four switches are joined by one cable less.","tag":"tree-count"},"5":{"why":"Then the loops are still there.","tag":"tree-count"}}}],[{"head":"Blocked cables, like S8-S9"},{"a":"S1-S3, S3-S4","norm":"set","w":16,"slips":{"S2-S3, S3-S4":{"why":"S2-S3 is the shortest way from S3 to the root.","tag":"blocked-tree-cable"}}}]]},"why":"S2 has the smallest ID. S1, S3 and S4 each reach it by their own cable, so S1-S3 and S3-S4 are left over.","hint":"Who has the smallest ID? Then keep one shortest way to it for each switch.","src":"Generated"},

{id:'tree-fails',s:3,t:'The backup cable',h:'When a cable of the tree breaks',
 idea:ch6_p('Here is the same method on other numbers. '+ch6_S[3]+' has the smallest ID, 8, so it is the root, although it is drawn in a corner, because the place in the drawing means nothing.',
  ch6_S[1]+', '+ch6_S[2]+' and '+ch6_S[4]+' each reach '+ch6_S[3]+' in one hop. The cable between '+ch6_S[1]+' and '+ch6_S[2]+' would only close a loop, so it is blocked.',
  'Now cut the cable from '+ch6_S[1]+' to '+ch6_S[3]+', with the button in the figure. The switches notice, and work out the tree again. The root is still '+ch6_S[3]+', but '+ch6_S[1]+' can reach it only through '+ch6_S[2]+', in two hops, so '+ch6_lk('the blocked cable','e:S1-S2')+' opens and becomes part of the tree.',
  '<b>Nobody had to move a cable, because the blocked one was the spare.</b>'),
 b:ch6_fig('fails'),after:'ch6_fails',
 key:'The tree follows the IDs and the hops, not the drawing. If a tree link fails, a blocked one takes over.'},

{id:'tree-lans',s:3,t:'The backup cable',h:'When switches join whole LANs',
 idea:ch6_beats([
  {t:'A bigger system',press:'As wired',p:'Five switches join four LANs. The boxes are switches, the ovals are LANs, and each line is a cable from a port of a switch into a LAN. For example, port 1 of '+ch6_S[1]+' goes to LAN 1 and its port 2 goes to LAN 2.'},
  {t:'What a step costs',press:'2. Paths',show:'n:S1 n:LAN1 n:S2',p:'The root is '+ch6_S[1]+'. Before, a cable joined two switches and counted as one hop. Now two switches are joined by a LAN, with one cable on each side of it. Crossing the LAN should still be one hop, not two. So only the first cable counts: from a switch into a LAN costs 1, from a LAN into a switch costs 0. Walk it once: from '+ch6_S[1]+' into LAN 1 is 1, then from LAN 1 into '+ch6_S[2]+' is 0. So '+ch6_S[2]+' is at cost 1. The small number at each box and oval is its cost.'},
  {t:'The other paths',press:'3. Join',show:'n:S3 n:S4 n:LAN3 n:LAN4 n:S5',p:'The root also reaches LAN 2 at cost 1, and with it '+ch6_S[3]+' and '+ch6_S[4]+', which are on LAN 2. One step further, '+ch6_S[2]+' goes into LAN 3 and '+ch6_S[4]+' into LAN 4, each at 1 + 1 = 2. '+ch6_S[5]+' is on LAN 4, and from a LAN into a switch is free, so it is at cost 2 as well.'},
  {t:'What is left over',press:'4. Block',show:'e:S3-LAN3 e:S3-LAN4 e:S5-LAN3',p:'Every switch and every LAN is now on the tree. Three cables were not needed: port 2 of '+ch6_S[3]+' to LAN 3, port 3 of '+ch6_S[3]+' to LAN 4, and port 1 of '+ch6_S[5]+' to LAN 3. Those ports block.'},
  {t:'More than one right answer',show:'n:LAN4 n:S3 n:S4',p:ch6_S[3]+' could serve LAN 3 or LAN 4 at cost 2 as well, through its ports 2 and 3. Those are ties with '+ch6_S[2]+' and '+ch6_S[4]+'. The figure picks '+ch6_S[2]+' and '+ch6_S[4]+', but any choice between equal paths gives a correct tree. <b>The number of blocked ports stays three, not always the same three.</b>'}]),
 b:ch6_fig('lans'),after:'ch6_lans',
 key:'Switch to LAN costs 1, LAN to switch costs 0. Each LAN is served by one port; the ports left over block.'},

{id:'check-tree',s:3,t:'Check · Spanning tree',h:'Count before you draw',
 q:'<p>Seven switches are joined directly by ten cables, and every switch can reach every other. After the spanning tree algorithm, how many cables carry no frames?</p>',
 o:['4','3','6','7'],a:0,
 why:'A tree that joins 7 switches has 6 cables. 10 − 6 = 4 cables are blocked.',
 miss:{1:{why:'That takes 10 − 7. A tree on 7 switches has one cable fewer than switches: 6.',tag:'tree-edge-count'},2:{why:'6 is the number of cables that stay in the tree.',tag:'tree-edge-count'},3:{why:'That is the number of switches.',tag:'tree-edge-count'}},
 hint:'How many cables does it take to join seven things without a loop?',src:'deck ch6 s21, s22'},

/* ===================== 4 Where a LAN ends ===================== */
{id:'broadcast-domain',s:4,t:'Where a LAN ends',h:'Who hears a broadcast?',
 idea:ch6_p('The spanning tree stopped the endless copies. One kind of frame still reaches every station, and on purpose. A broadcast is addressed to every station, so a switch sends it out of every port except the one it came in on, and the next switch does the same. Add ten more switches, and the broadcast passes through all of them.',
  'The stations that hear one another\'s broadcasts form a '+ch6_tm('broadcast domain','broadcast domain')+'. Keep it apart from a '+ch6_tm('collision domain','collision domain')+', the stations whose signals can collide, as they did on the hub. A switch keeps the signals of its ports apart, so each switch port is a collision domain of its own. But it passes every broadcast on, so <b>no switch port ends a broadcast domain</b>.',
  'Why does that matter? Some frames are broadcasts by nature. An '+ch6_tm('ARP','ARP')+' request asks everyone "who has this IP address?". In a switched network of thousands of stations, every station must stop and read every other station\'s questions.',
  'A '+ch6_lk('router','n:R')+' ends a broadcast domain. It works with IP addresses, and it does not pass a link-layer broadcast on. Compare the two views in the figure: the hub splits nothing, the switch splits the collision domains, and only the router splits the broadcast domain in two. Practice has new networks to count.'),
 b:ch6_fig('domains'),after:'ch6_domains',
 key:'A switch splits collision domains and forwards broadcasts. Only a router ends a broadcast domain.'},

{id:'router-rewrites',s:4,t:'Where a LAN ends',h:'The box that writes new addresses',
 idea:ch6_p('A router joins independent networks into an internet. Step through the figure to follow a packet from '+ch6_A+' through router '+ch6_nd('R')+' to '+ch6_B+', and compare the router with a switch, because three things differ.',
  'First, a router is a station on every LAN it joins, so it needs addresses like any station: '+ch6_lk('each of its interfaces','i:1 i:2')+' has an address of both kinds, link-layer and IP. A switch is invisible to the stations and needs neither to forward a frame.',
  'Second, a router handles a frame only if the frame\'s destination is the link-layer address of the interface where it arrives, or a broadcast, and it ignores frames for other stations. A switch, by contrast, takes in every frame, whoever it is for, and decides from its table where it should go.',
  'Third, <b>it writes new link-layer addresses, source and destination, before it sends the packet on</b>. The old pair belonged to the first link, from '+ch6_A+' to the router, and a link-layer address is good for one link only. So '+ch6_lk('the first frame','fr:1')+' ends at the router, where only '+ch6_lk('the packet','fr:p')+' is taken out, with its IP addresses unchanged, and '+ch6_lk('a second frame','fr:2')+' carries it from the router to '+ch6_B+'. The switches on the way change nothing.'),
 b:ch6_fig('router'),after:'ch6_router',
 key:'A router has two addresses per interface, acts only on frames sent to it, and replaces both link-layer addresses.'},

{id:'three-devices',s:4,t:'Where a LAN ends',h:'The same frame through three boxes',
 idea:ch6_p('Send one frame into each box and ask the same questions. The answers all follow from the number of layers.',
  'The '+ch6_lk('hub','col:Hub')+' sees only a signal. It looks at nothing, so it can choose nothing, and the frame goes everywhere.',
  'The '+ch6_lk('switch','col:Switch')+' opens the data-link layer, so it can choose a port, but it changes nothing. It must search its table for each frame, which is more work than a hub has.',
  'The '+ch6_lk('router','col:Router')+' opens the network layer as well. It chooses a network and writes a new frame for the next link, which is the most work of all.',
  'Their tables differ in the same way. The hub has none. The switch keeps a switching table of link-layer addresses and ports, learned by itself from passing frames. The router keeps a routing table: networks, by their IP address, and the interface or next router toward each, built by routing protocols such as RIP or OSPF.',
  '<b>Each layer more gives a box more to decide with, and more to do for every frame.</b>')+
  '<p>In everything so far, a group of computers was simply whatever the cables joined. That is about to change.</p>',
 b:ch6_fig('cmp'),after:'ch6_cmp',
 key:'More layers: more intelligence, more work per frame. Only the router changes link-layer addresses.'},

{id:'tell-domains',"s":4,"t":"Check · Collision or broadcast domain","h":"Which device divides what?","q":"<p>Does the device put its ports into separate domains? All links are half duplex.</p>","kind":"np-grid","a":{"chain":false,"head":["Device","Separate collision domains?","Separate broadcast domains?"],"rows":[[{"head":"Hub"},{"a":"no","norm":"text","sel":["yes","no"]},{"a":"no","norm":"text","sel":["yes","no"]}],[{"head":"Switch"},{"a":"yes","norm":"text","sel":["yes","no"]},{"a":"no","norm":"text","sel":["yes","no"]}],[{"head":"Router"},{"a":"yes","norm":"text","sel":["yes","no"]},{"a":"yes","norm":"text","sel":["yes","no"]}],[{"head":"Switch with 5 stations: how many?"},{"a":"5","norm":"num","slips":{"1":{"why":"Each port of a switch is a collision domain.","tag":"hub-switch-mixup"}}},{"a":"1","norm":"num","slips":{"5":{"why":"A broadcast leaves by every port of a switch.","tag":"broadcast-per-port"}}}]]},"why":"A hub repeats everything. A switch keeps signals apart but passes broadcasts on. A router ends both.","hint":"Ask two questions: does the signal get through, and does a broadcast get through?","src":"Generated"},

{id:'check-domains',s:4,t:'Check · Domains',h:'Count both kinds',
 q:'<p>In the network below every link is half duplex. How many collision domains and how many broadcast domains are there?</p>'+ch6_net(),
 o:['5 collision domains, 1 broadcast domain','6 collision domains, 2 broadcast domains','2 collision domains, 6 broadcast domains','6 collision domains, 6 broadcast domains'],a:1,
 why:'Nothing here is a hub, so each of the six cables is a collision domain. The router ends broadcasts, so the two sides are two broadcast domains.',
 miss:{0:{why:'The router ends the broadcast domain. A and B never hear the broadcasts of C and D.',tag:'router-passes-broadcast'},2:{why:'The two numbers are exchanged. Switch ports end collisions, routers end broadcasts.',tag:'domain-swap'},3:{why:'That lets a switch port end a broadcast domain. A switch passes every broadcast on.',tag:'switch-stops-broadcast'}},
 hint:'For collisions, count cables. For broadcasts, walk through the switches and stop at the router.',src:'deck ch6 s13, s27; ch4 s21'},

/* ===================== 5 Virtual LANs ===================== */
{id:'regroup',s:5,t:'Virtual LANs',h:'Two engineers change groups',
 idea:ch6_p('An engineering firm has nine stations in three groups. Each group has its own hub, and the hubs meet at a switch. The people of a group broadcast to each other all day. The switch passes every broadcast on, so the other groups hear it too.',
  'This week '+ch6_lk('two engineers of group 1','n:a1 n:a2')+' must help group 3. Their stations should be in the LAN of '+ch6_lk('group 3','n:H3')+'.',
  'So a technician walks to the wiring room and moves two cables. Next week the two go back, and he moves them again.',
  '<b>Membership in a LAN is decided by the cable, and people change faster than cables.</b> Can one switch keep the groups apart, broadcasts included, without caring which cable is plugged in where?'),
 b:ch6_fig('groups'),after:'ch6_groups',
 key:'When a group is a set of cables, every change of group means rewiring.'},

{id:'vlan',s:5,t:'Virtual LANs',h:'A LAN made by software',
 idea:ch6_p('Connect all nine stations directly to one switch, and let the switch keep a list: which station belongs to which group. Each group in that list is a '+ch6_tm('virtual LAN (VLAN)','VLAN')+'.',
  '<b>A VLAN is a local area network set up by software, not by wiring.</b> To its members it behaves like a LAN of their own.',
  'Move the two engineers now. In the figure, '+ch6_lk('stations 1 and 2','p:1 p:2')+' change from VLAN 1 to VLAN 3. Their cables stay in ports 1 and 2. Only the list in the switch has changed, and it took one command instead of a walk and two cables: VLANs save time and money.',
  'VLANs divide a network into logical pieces where a hub or a switch could only divide it into physical ones.'),
 b:ch6_fig('vlan'),after:'ch6_vlan',
 key:'A VLAN is a LAN defined in software. Changing groups changes a list, not a cable.'},

{id:'vlan-broadcast',s:5,t:'Virtual LANs',h:'The broadcast stays in the group',
 idea:ch6_p('What does it mean that the groups are separate LANs, when all of them share one switch? Send the same broadcast twice and compare.',
  'The first time there are no VLANs. Station '+ch6_nd('D')+' sends to everybody, and the switch does what every switch does: the frame leaves by all five other ports, and five stations must read it.',
  'Now ports 1 to 3 are VLAN 1 and ports 4 to 6 are VLAN 2. When '+ch6_nd('D')+' sends again, the frame leaves only by '+ch6_lk('the other ports of VLAN 2','p:5 p:6')+', so '+ch6_A+', '+ch6_B+' and '+ch6_C+' receive nothing.',
  'So <b>each VLAN is a broadcast domain of its own</b>, and a switch with three VLANs has three. Until now only a router could divide broadcasts. The others get less traffic and a little more security, but nothing is encrypted.',
  'The price is that two VLANs are as separate as two LANs. For '+ch6_A+' to send a packet to '+ch6_D+', it must go through a router, although both are plugged into the same box. Practice asks for the ports, frame by frame.'),
 b:ch6_fig('vbc'),after:'ch6_vbc',
 key:'One VLAN = one broadcast domain. Between VLANs, a packet needs a router.'},

{id:'membership',s:5,t:'Virtual LANs',h:'Is it the socket or the laptop?',
 idea:ch6_p('The list in the switch must recognize a station by something. The usual choice is the port, also called the interface number, because it is simple to set up. Say that ports 1, 2, 3 and 7 are VLAN 1 and that ports 4, 10 and 12 are VLAN 2.',
  'Now carry a laptop from port 3 to port 4 in the figure. The port decides, so the laptop has landed in VLAN 2, with a group it does not know.',
  'The other choice is the link-layer address of the card. The list then says '+ch6_hx('E2:13:42:A1:23:34','mb:mac')+' is VLAN 1. The address travels with the laptop, so it stays in VLAN 1 at any port.',
  '<b>By port, the place decides, while by address, the machine decides.</b> Many products let you combine the two.'),
 b:ch6_fig('member'),after:'ch6_member',
 key:'VLAN membership by interface number, by link-layer address, or by a combination.'},

{id:'configuration',s:5,t:'Virtual LANs',h:'How much does the administrator do?',
 idea:ch6_p('Follow one employee. Noura joins the firm, and half a year later she changes to another project.',
  'With '+ch6_tm('manual configuration','manual configuration','cf:m')+' the administrator types her into VLAN 1 on the first day, and types again when she changes. Manual means typing into software, not moving cables.',
  'With '+ch6_tm('semiautomatic configuration','semiautomatic configuration','cf:s')+' the first day is still typed in. The later move happens by itself.',
  'With '+ch6_tm('automatic configuration','automatic configuration','cf:a')+' the administrator writes a rule once, for example: the project number decides the VLAN. Noura joins by the rule, and when her project changes, the rule moves her.',
  '<b>Ask two questions: who does the first setup, and who does the moves?</b>'),
 b:ch6_fig('config'),after:'ch6_config',
 key:'Manual: both by hand. Semiautomatic: setup by hand, moves by themselves. Automatic: a rule does both.'},

{id:'check-vlan',s:5,t:'Check · VLANs',h:'A broadcast in VLAN 1',
 q:'<p>On one switch, ports 1, 2 and 6 are in VLAN 1 and ports 3, 4 and 5 are in VLAN 2. The station on port 6 sends an ARP request. Out of which ports does it leave?</p>',
 o:['Ports 1, 2, 3, 4 and 5','Ports 1, 2 and 6','Ports 1 and 2','Only the port of the station it asks for'],a:2,
 why:'An ARP request is a broadcast. It goes to the other ports of the sender\'s VLAN: 1 and 2.',
 miss:{0:{why:'That is a switch without VLANs. VLAN 2 is another broadcast domain.',tag:'vlan-ignored'},1:{why:'A frame never goes back out of the port it came in on.',tag:'flood-includes-ingress'},3:{why:'The request is a broadcast. The asker does not know the address yet.',tag:'arp-broadcast-reason'}},
 hint:'Two things are left out of a flood: other VLANs, and one more port.',src:'deck ch6 s36'},

{id:'two-buildings',s:5,t:'Virtual LANs',h:'One group in two buildings',
 idea:ch6_p('Two professors share a project, but one sits in the computer science building and the other in the physics building. Each is connected to the switch of the building, and a '+ch6_lk('backbone switch','n:BB')+' joins the two.',
  'Put both into '+ch6_lk('VLAN 1','v:1')+', and they are in one group, as if they shared a room, because <b>a VLAN can stretch over several switches</b>. A broadcast from one of them reaches the members of VLAN 1 in both buildings, and only them. Such a group follows the work, not the walls: a '+ch6_tm('virtual work group','VLAN')+'.',
  'That needs something new. The cable between the switches carries the frames of all groups mixed together, and such a shared cable is called a '+ch6_tm('trunk','trunk','e:BB-SA e:BB-SB')+'. When a frame arrives over it, the other switch must know which VLAN the frame belongs to, but the port it came in on no longer gives the answer. So how do the switches tell each other?'),
 b:ch6_fig('build'),after:'ch6_build',
 key:'A VLAN may cover several switches. The cable between them, the trunk, carries frames of all VLANs.'},

{id:'trunk',s:5,t:'Virtual LANs',h:'Telling the next switch which VLAN',
 idea:ch6_p('A trunk is the cable between two switches, and it carries the frames of all VLANs. The switch at the other end must learn the VLAN of each frame, and three methods were invented for that.',
  'The switches can keep each other informed. With '+ch6_tm('table maintenance','table maintenance')+' each one notes which station is in which VLAN, and they send each other these tables again and again.',
  'Or each frame carries the answer itself. With '+ch6_tm('frame tagging','frame tagging')+' the first switch adds an extra header, the tag, that names the VLAN. The next switch reads the tag, knows which ports to use, and takes the tag off again, so the stations never see it.',
  'Or the trunk is divided in time, which is called '+ch6_tm('time-division multiplexing','time-division multiplexing')+'. With five VLANs it has five time slots, or channels, that take turns. Frames of VLAN 1 travel in channel 1, so the channel tells the VLAN.',
  '<b>Tagging won.</b> The standard IEEE 802.1Q of 1996 fixed the format of the tag, so switches of different makers understand each other.'),
 b:ch6_fig('trunk'),after:'ch6_trunk',
 key:'Table maintenance, frame tagging, time-division multiplexing. IEEE 802.1Q standardized the tag.'},

{id:'check-story',s:5,t:'Check · The whole story',h:'Two desks apart, and no answer',
 q:'<p>On one switch, A and B are in VLAN 1 and C is in VLAN 2. A wants to send to C and asks with ARP, by broadcast, for the link-layer address of C. Nobody answers. What is the reason, and what does A need?</p>',
 o:['C has never sent a frame, so A must wait until the switch has learned C','The spanning tree has blocked the port of C, so A needs another cable','The switch removed the broadcast address, so A must send a unicast','The broadcast stays in VLAN 1, so A must send through a router'],a:3,
 why:'Each VLAN is its own broadcast domain, so C never hears the question. Two VLANs are two LANs, and only a router passes a packet from one to the other.',
 miss:{0:{why:'An unknown station is no obstacle: a broadcast is flooded anyway. But it is flooded only inside the VLAN of the sender.',tag:'vlan-ignored'},1:{why:'The tree blocks ports that close a loop between switches. Here there is one switch and no loop.',tag:'loop-cause'},2:{why:'A switch never changes the addresses in a frame. It sent the broadcast on, to VLAN 1 only.',tag:'switch-rewrites-mac'}},
 hint:'How far does a broadcast from A go on this switch?',src:'deck ch6 s27, s36'},

{id:'finish',s:5,t:'Finish',finish:true}
);

/* the network of the domains check, as a static drawing (content.js runs before widgets.js) */
function ch6_net(){function t(x,y,s){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor" font-family="system-ui,sans-serif">'+s+'</text>'}
  function bx(x,y,s){return '<rect x="'+(x-34)+'" y="'+(y-15)+'" width="68" height="30" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/>'+t(x,y+5,s)}
  function pc(x,y,s){return '<rect x="'+(x-14)+'" y="'+(y-11)+'" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M'+(x-9)+' '+(y+12)+'h18" stroke="currentColor" stroke-width="1.4"/>'+t(x,y+28,s)}
  function ln(a,b,c,d){return '<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="currentColor" stroke-width="1.4" fill="none"/>'}
  return '<span class="ch6-qf"><svg viewBox="0 0 340 150" width="340" role="img" aria-label="Stations A and B on a switch, the switch on a router, the router on a second switch with stations C and D">'+ln(114,30,146,30)+ln(194,30,226,30)+ln(68,45,44,89)+ln(92,45,116,89)+ln(248,45,224,89)+ln(272,45,296,89)+
   bx(80,30,'Switch')+bx(260,30,'Switch')+'<circle cx="170" cy="30" r="24" fill="none" stroke="currentColor" stroke-width="1.6"/>'+t(170,35,'R')+pc(40,100,'A')+pc(120,100,'B')+pc(220,100,'C')+pc(300,100,'D')+'</svg></span>'}
