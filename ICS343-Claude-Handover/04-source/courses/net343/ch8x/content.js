/* Chapter 8 cutted: every idea of ch8 in few slides, for a last study. Figures are copies of ch8's (widgets.js is generated from ch8/widgets.js). */
var LESSON={name:'Routing, the short version',sections:["Start", "The best route", "Distance vector", "When a link fails", "Link state", "Path vector", "RIP and OSPF", "BGP"],
 keyPoints:["New cost = my link + the neighbor’s number. Keep the smaller.", "After a failure, use only the row above, and leave out the broken link.", "Dijkstra: the smallest joins, then try its links. Walk the letters back for the next hop.", "RIP: add 1, then take it if it is new, lower or from the same next router.", "BGP: drop loops, highest LOCAL-PREF, then the shortest AS path."],
 reading:'Data Communications and Networking, 6th edition: sections 8.1 to 8.3'};

function ch8_n(k,h,ln,t,v){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch8_N(n,ln){return ch8_n('node',n,ln||'node:'+n)}
function ch8_v(h,ln){return ch8_n('val',h,ln)}
function ch8_s(h,t,ln,v){return ch8_n('sym',h,ln,t,v)}
function ch8_f(h,ln){return ch8_n('pred',h,ln)}
function ch8_P(s,ln){var a=s.split('');return ch8_n('path',a.join(' → '),ln||a.map(function(x,i){return i?'edge:'+[a[i-1],x].sort().join(','):'node:'+x}).join(' '))}
function ch8_Q(s,ln){return ch8_n('path',s,ln)}
function ch8_D(x,y,ln){return ch8_s('D<sub>'+x+y+'</sub>','D_xy',ln)}
function ch8_c(x,y,ln){return ch8_s('c<sub>'+x+y+'</sub>','c_xy',ln)}
function ch8_tm(h,t,v){return '<span class="tm" data-t="'+(t||h)+'"'+(v?' data-v="'+v+'"':'')+'>'+h+'</span>'}
function ch8_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch8_disp(h){return '<p class="nt-disp">'+h+'</p>'}
function ch8_ps(){return [].slice.call(arguments).map(function(p){return /^<(p|ol|ul|div)/.test(p)?p:'<p>'+p+'</p>'}).join('')}
function ch8_beats(list){return '<ol class="beats">'+list.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.press!=null?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+(/^<p/.test(b.p)?b.p:'<p>'+b.p+'</p>')+'</div></li>'}).join('')+'</ol>'}
/* a figure as a string, for a check's question (empty when an export tool runs this file without the page) */
function ch8_pic(o){try{return K.use('net-route').html(o)}catch(e){return ''}}
function ch8_h(id){return '<div id="ch8-'+id+'"></div>'}
var ch8_=['A','B','C','D','E','F','G','R','S','X'].reduce(function(o,n){o[n]=ch8_N(n);return o},{}),ch8_INF=ch8_s('∞','∞');


S.push(
{id:'start',s:0,t:'ICS 343 · Chapter 8, short',h:'Chapter 8 cutted: every idea, fewer slides',hero:true,
 idea:ch8_ps('A router sees only its own cables, yet it must send packets toward any network. This chapter has three ways to learn the routes, and each one became a real protocol. The table is the whole chapter in three lines.',
  'The problems you solve by hand are distance vector, Dijkstra, the RIP update and the BGP path table. <b>Do those with a pen, and only read the rest.</b> If something is not clear, the same topic is in the full Chapter 8 with more steps.'),
 b:'<table class="plain"><tr><th>Method</th><th>What a router sends</th><th>To whom</th><th>Runs as</th></tr><tr><td>Distance vector</td><td>its cost to everyone</td><td>its neighbors</td><td>RIP</td></tr><tr><td>Link state</td><td>its own links</td><td>everyone</td><td>OSPF</td></tr><tr><td>Path vector</td><td>whole paths</td><td>its neighbors</td><td>BGP</td></tr></table>',
 key:'Distance vector tells the neighbors about everyone. Link state tells everyone about the neighbors.'},

{id:'tables',s:1,t:'The best route',h:'From a path to a line in the forwarding table',
 idea:ch8_ps('Routers are circles, and each link has a cost chosen by its owner. The best path has the smallest <b>total</b> cost, not the fewest links. All best paths from one router form its least-cost tree, so '+ch8_s('N','N routers')+' routers need '+ch8_s('N','N routers')+' trees, which hold '+ch8_f('N × (N − 1)')+' paths. The way back costs the same as the way there.',
  'A forwarding table keeps only the first step of each path, the <b>next hop</b>. '+ch8_P('ABEF')+' costs 2 + 4 + 2 = '+ch8_v('8')+', so '+ch8_.A+' writes '+ch8_lk('F, cost 8, next hop B','row:F')+'. '+ch8_.B+' has its own table for the rest. Everything behind '+ch8_.B+' gets the same next hop.',
  'Computers do not need these tables. They give every packet for another network to their default router. This is unicast routing: one sender, one destination.'),
 b:ch8_h('table'),after:'ch8_table',
 key:'Write the path. The second letter is the next hop, and the sum of all links is the cost.'},

{id:'vector',s:2,t:'Distance vector',h:'Solve it: the first vector and one update',
 idea:ch8_ps('<b>At the start</b> a router knows only itself (0) and its direct neighbors (the link cost). Everything else is '+ch8_INF+'. That list is its distance vector.',
  '<b>When a neighbor’s vector arrives,</b> add the cost of the link to that neighbor to every number, because you must first get there. Then keep the smaller number in each row, the old or the new. If the new one wins, the next hop is that neighbor.',
  'In the figure '+ch8_.A+' says it reaches '+ch8_.D+' at 3. The link from '+ch8_.B+' to '+ch8_.A+' costs 2, so '+ch8_.B+' gets '+ch8_v('2 + 3 = 5')+', which beats '+ch8_INF+', and writes '+ch8_lk('5, next hop A','row:D')+'.',
  'With several neighbors, compare all totals. This is the Bellman-Ford equation:',
  ch8_disp(ch8_f('D<sub>xy</sub> = min( c<sub>xa</sub> + D<sub>ay</sub>, c<sub>xb</sub> + D<sub>by</sub>, … )')+''),
  'Here c is the cost of your own link, and D is what the neighbor says.'),
 b:ch8_h('upd'),after:'ch8_upd',
 key:'New cost = my link + the neighbor’s number. Keep the smaller. No change, no message.'},

{id:'check-dv-update',s:2,t:'Check · One update',h:'E hears from F',
 q:'<p>'+ch8_N('E')+' still has its boot vector when '+ch8_N('F')+'’s boot vector arrives. The link between them costs '+ch8_v('2')+'. What changes at E?</p>'+'<table class="plain ch8-qt"><tr><th>To</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr><tr><td>E’s vector</td><td>∞</td><td>4</td><td>∞</td><td>5</td><td>0</td><td>2</td><td>∞</td></tr><tr><td>F’s vector</td><td>∞</td><td>∞</td><td>4</td><td>∞</td><td>2</td><td>0</td><td>1</td></tr></table>',
 o:['C becomes 4 and G becomes 1','Only G changes, to 3, as E has no link to C','C becomes 6 and G becomes 3','C becomes 6, G becomes 3 and F becomes 4'],a:2,
 why:'E adds 2 to each of F’s entries. C: min(∞, 2 + 4) = 6. G: min(∞, 2 + 1) = 3. B stays 4, D stays 5 and F stays 2.',
 miss:{0:{why:'Those are F’s own costs. E must first reach F, so it adds the link cost 2 to each.',tag:'forgot-link'},1:{why:'E needs no link to C. It learns about C from F, and 2 + 4 beats ∞.',tag:'neighbor-only'},3:{why:'That adds the link twice for F. F’s cost to itself is 0, so the total is 2 + 0 = 2, what E already has.',tag:'self-entry'}},
 whyNot:{0:'The link cost 2 was not added.',1:'F can reach C, so E now can too.',3:'F’s entry for itself is 0, and 2 + 0 = 2.'},
 hint:'Add the link to every entry F sends, then compare row by row.',src:'Same network as Ch8 Part 1, slide 17; written for this deck'},

{id:'rounds',s:2,t:'Distance vector',h:'Several rounds, until nothing changes',
 idea:ch8_ps('Real routers send at any time, but on paper we work in rounds. In each round every router sends its vector, and you may use <b>only the numbers of the round before</b>.',
  'Follow '+ch8_lk('A’s cost to G','cell:G,A')+' with the buttons. It is '+ch8_INF+' at first and in round 1, then '+ch8_v('2 + 8 = 10')+' in round 2, and '+ch8_v('2 + 7 = 9')+' in round 3. It took three rounds because news moves one link per round.',
  'In round 4 nothing changes, so the vectors have converged and you stop.'),
 b:ch8_h('rounds'),after:'ch8_rounds',
 key:'Use only the round before. Stop after a round with no change.'},

{id:'failure',s:3,t:'When a link fails',h:'Solve it: the table after a link breaks',
 idea:ch8_ps('The question is what each router pays to reach '+ch8_.C+'. Row 0 is before the failure. Then the link '+ch8_Q('A – C','edge:A,C')+' breaks. In each row, every router adds its link to what each neighbor said <b>in the row above</b>, and keeps the smallest.',
  'Row 1: '+ch8_.A+' compares '+ch8_v('3 + 5 = 8')+' by '+ch8_.S+', '+ch8_v('2 + 4 = 6')+' by '+ch8_.R+' and '+ch8_v('5 + 4 = 9')+' by '+ch8_.B+', and takes '+ch8_v('6')+'. That is wrong in reality, because '+ch8_.R+'’s 4 went through '+ch8_.A+' itself, but '+ch8_.A+' cannot see that.',
  'Row 2: '+ch8_.S+' gets '+ch8_v('4 + 4 = 8')+' by '+ch8_.R+', and '+ch8_.R+' gets '+ch8_v('3 + 4 = 7')+' by '+ch8_.B+'. Row 3: '+ch8_.A+' gets '+ch8_v('2 + 7 = 9')+', and '+ch8_.S+' gets '+ch8_v('3 + 6 = 9')+'. Row 4: '+ch8_.S+' gets '+ch8_v('4 + 7 = 11')+', and then nothing changes.',
  'Good news settles fast, while bad news is slow, because routers still believe old numbers.'),
 b:ch8_h('fail'),after:'ch8_fail',
 key:'Row by row, using only the row above. Leave out the broken link.'},

{id:'check-first-round',s:3,t:'Check · After a failure',h:'What does B record first?',
 q:'<p>The network below is stable: A reaches C at cost 5, through B. B reaches C at cost 2, and D reaches C at cost 4, each by its own link. Then the link between '+ch8_N('B')+' and '+ch8_N('C')+' fails. In round 1 of plain distance vector, what does B record for C?</p>'+ch8_pic({G:'G4',max:300}),
 o:['9, through D','∞, as its only link to C is gone','5, through A','8, through A'],a:3,
 why:'B uses last round’s claims: through A it is 3 + 5 = 8, through D it is 5 + 4 = 9. The smaller is 8, although A’s 5 itself went through B.',
 miss:{0:{why:'9 is the true cost, and B reaches it later. In round 1 A’s old claim of 5 gives a smaller total, and B cannot know it is stale.',tag:'true-not-claimed'},1:{why:'B still has two neighbors that claimed a route to C last round, so it compares their totals.',tag:'gave-up'},2:{why:'That copies A’s claim. B must add its own link to A, which costs 3.',tag:'forgot-link'}},
 whyNot:{0:'A’s stale claim still gives a smaller total.',1:'Its neighbors A and D still claim routes.',2:'The link to A was not added.'},
 hint:'Two neighbors are left. What did each claim in the round before?',src:'Network of book problem P8-8; written for this deck'},

{id:'infinity',s:3,t:'When a link fails',h:'Count to infinity, and the two cures',
 idea:ch8_ps(ch8_.B+' reaches '+ch8_.X+' only through '+ch8_.A+'. The link to '+ch8_.X+' breaks, but '+ch8_.B+' still says “I reach '+ch8_.X+' at 2”. '+ch8_.A+' believes it and writes 3, then '+ch8_.B+' writes 4, then '+ch8_.A+' writes 5, and so on. This is <b>count to infinity</b>, or the two-node loop. RIP ends it by treating 16 as infinity.',
  'Both cures are about what '+ch8_.B+' tells the router its route came from:',
  '<b>'+ch8_lk('Split horizon','row:Splithorizon')+':</b> '+ch8_.B+' says nothing about '+ch8_.X+' to '+ch8_.A+'. But silence can also mean that the message is late.',
  '<b>'+ch8_lk('Poisoned reverse','row:Poisonedreverse')+':</b> '+ch8_.B+' tells '+ch8_.A+' “'+ch8_.X+' costs '+ch8_INF+'”, which is clear. Other neighbors still get the real cost.',
  'They stop a loop of two routers, <b>but not a loop of three</b>, because old news can come back through the third router.'),
 b:ch8_h('sh'),after:'ch8_sh',
 key:'Split horizon = silence. Poisoned reverse = infinity. Both only toward the next hop of that route.'},

{id:'link-state',s:4,t:'Link state',h:'One map for everybody',
 idea:ch8_ps('Each router sends only what it can check itself, its own links and their costs. This is the link-state packet (LSP). It reaches everyone by <b>flooding</b>: pass a new packet on through every link except the one it came by. A sequence number shows repeats, which are dropped, so flooding stops.',
  'All packets together make the '+ch8_lk('link-state database (LSDB)','cell:D,E')+', the same map in every router. Each cell is the cost of one link, 0 on the diagonal, and '+ch8_INF+' where there is <b>no direct link</b>. It is a map of links, not of routes. Then each router runs Dijkstra for itself.',
  '<b>Compared with distance vector,</b> link state accepts bad news quickly and a faulty router does less harm, because everyone calculates alone. But it needs more memory, more calculation and more messages.'),
 b:ch8_h('lsdb'),after:'ch8_lsdb',
 key:'LSP: my links only. LSDB: the whole map, equal in all routers.'},

{id:'dijkstra',s:4,t:'Link state',h:'Solve it: Dijkstra, row by row',
 idea:ch8_ps('<b>Row 0:</b> write '+ch8_.A+'’s own links, '+ch8_v('2 A')+' for '+ch8_.B+' and '+ch8_v('3 A')+' for '+ch8_.D+', and '+ch8_INF+' for the others. The letter is the router just before.',
  '<b>Then repeat two moves.</b> First, the smallest number outside the tree joins, and it is final. Second, try each of its links: its cost + the link. If the sum is <b>smaller</b> than the old number, write the sum with its letter. If it is equal or larger, keep the old one.',
  ''+ch8_.B+' joins at 2: '+ch8_.C+' = '+ch8_v('2 + 5 = 7 B')+', '+ch8_.E+' = '+ch8_v('2 + 4 = 6 B')+'.',
  ''+ch8_.D+' joins at 3: '+ch8_.E+' would be '+ch8_v('3 + 5 = 8')+', worse than 6, so keep it.',
  ''+ch8_.E+' joins at 6: '+ch8_.F+' = '+ch8_v('6 + 2 = 8 E')+'. '+ch8_.C+' joins at 7: '+ch8_.G+' = '+ch8_v('7 + 3 = 10 C')+'.',
  ''+ch8_.F+' joins at 8: '+ch8_.G+' = '+ch8_v('8 + 1 = 9 F')+', better than 10. '+ch8_.G+' joins last.',
  'The smallest may join for good because any other way to it starts with something at least as expensive. In a tie, take alphabetical order. With '+ch8_s('n','n routers')+' routers there are about '+ch8_f('n × n')+' searches.'),
 b:ch8_h('dij'),after:'ch8_dij',
 key:'Smallest joins, then try its links. Never stop before all routers have joined.'},

{id:'letters',s:4,t:'Link state',h:'From the letters to the forwarding table',
 idea:ch8_ps('The letter beside a cost is the predecessor, the router just <b>before</b> this one. The forwarding table needs the router just <b>after the root</b>. So walk back.',
  ''+ch8_lk('F','row:F')+' is '+ch8_v('7 B')+': before '+ch8_.F+' is '+ch8_.B+', and before '+ch8_.B+' is '+ch8_.A+'. The path is '+ch8_P('ABF')+', so the next hop is '+ch8_.B+'. '+ch8_lk('E','row:E')+' is '+ch8_v('6 D')+', and '+ch8_.D+' comes from '+ch8_.A+', so the next hop is '+ch8_.D+'.',
  'The cost is copied from the last row. For a direct neighbor, some tables write its name and others a dash.'),
 b:ch8_h('pred'),after:'ch8_pred',
 key:'Walk back to the root. The last router before the root is the next hop.'},

{id:'check-dijkstra',s:4,t:'Check · Dijkstra',h:'Which router joins next?',
 q:'<p>Dijkstra runs at '+ch8_N('S')+' in the network below. A has joined at 3, then R at 4. Which line describes the table now, and the next step?</p>'+ch8_pic({G:'GH',max:360}),
 o:['B is 8 from A, C is 5 from A, and C joins next','B is 7 from R, C is 5 from A, and C joins next','B is 7 from R, C is 5 from A, and B joins next','B is 3 from R, C is 2 from A, and C joins next'],a:1,
 why:'Adding A gives B = 3 + 5 = 8 and C = 3 + 2 = 5. Adding R improves B: min(8, 4 + 3) = 7. The smallest cost outside the tree is C at 5.',
 miss:{0:{why:'The update after R was skipped. When R joins, try its links too: B becomes min(8, 4 + 3) = 7.',tag:'no-relax'},2:{why:'A changed cell does not get priority. The smallest cost outside the tree joins next, and 5 is below 7.',tag:'latest-joins'},3:{why:'Those are single links. The table holds totals from S, so add the cost of the router that just joined.',tag:'link-not-total'}},
 whyNot:{0:'R’s link to B was not tried.',2:'C at 5 is smaller than B at 7.',3:'The table holds totals from S, not link costs.'},
 hint:'After R joins, try R’s links. Then look for the smallest cost outside the tree.',src:'Network of homework 3, question 2; written for this deck'},

{id:'path-vector',s:5,t:'Path vector',h:'Send the whole path, and allow a policy',
 idea:ch8_ps('A cost does not say who carries the packet. So in path vector a router sends the whole path, for example '+ch8_Q('B, A','row:A')+'. At the start it knows only itself and its neighbors. When a path arrives, the router does three things in this order:',
  '<b>1. Loop test.</b> If my name is already in the path, drop it. This stops loops of any size.',
  '<b>2. Policy.</b> Drop paths through routers I refuse. A policy can make a place unreachable although the cables work.',
  '<b>3. Shortest.</b> Put my name in front and keep the path with the fewest nodes. So '+ch8_.C+' turns '+ch8_Q('B, A','row:A')+' into '+ch8_Q('C, B, A','row:A')+'.'),
 b:ch8_h('pvu'),after:'ch8_pvu',
 key:'Loop, then policy, then length. Adding a cost became adding a name.'},

{id:'systems',s:6,t:'RIP and OSPF',h:'Autonomous systems: who runs what',
 idea:ch8_ps('The Internet is too large for one algorithm, and every owner wants to run its own part. So it is split into autonomous systems (AS), each under one administration, with a 16-bit number.',
  '<b>Inside an AS:</b> RIP or OSPF (intradomain). <b>Between ASs:</b> only BGP (interdomain).',
  'A '+ch8_lk('stub','as:AS2 as:AS3 as:AS4')+' AS has one connection, so traffic only starts or ends there. A '+ch8_lk('transient','as:AS1')+' AS also carries traffic for others. A multihomed AS has several connections but refuses to carry traffic for others.'),
 b:ch8_h('as'),after:'ch8_as',
 key:'Inside RIP or OSPF, between ASs BGP. Only a transient AS carries others’ traffic.'},

{id:'rip',s:6,t:'RIP and OSPF',h:'Solve it: a RIP message arrives',
 idea:ch8_ps('RIP is distance vector where the cost is the number of <b>networks crossed</b>, counting the destination network but not the one where the packet starts. The most is 15 hops, and 16 means unreachable. The router sends its whole table.',
  '<b>First add 1 to every received cost.</b> Then take the received route if:',
  '<ol><li>the network is <b>new</b>, or</li><li>the cost is <b>lower</b> than mine, or</li><li>it comes from <b>the same next router</b> as my old route, even if it is worse.</li></ol>',
  'Otherwise keep the old line. Press “N4 is lost” for case 3: '+ch8_N('R2','')+' now says 16, and '+ch8_N('R1','')+' must accept it, because its route went through '+ch8_N('R2','')+'.'),
 b:ch8_h('ripu'),after:'ch8_ripu',
 key:'Add 1. New, lower, or same next router: take it. Otherwise keep.'},

{id:'check-rip',s:6,t:'Check · RIP',h:'Which lines does R1 change?',
 q:'<p>'+ch8_N('R1','')+' receives this table from its neighbor '+ch8_N('R2','')+':</p>'+'<table class="plain ch8-qt"><tr><th>Network</th><th>R1 now has</th><th>R2 sends</th></tr><tr><td>N6</td><td>cost 4, next R3</td><td>3</td></tr><tr><td>N7</td><td>cost 2, next R2</td><td>4</td></tr><tr><td>N8</td><td>cost 5, next R3</td><td>2</td></tr></table>'+'<p>Which lines change?</p>',
 o:['Only N8, as no other route gets better','N6 and N8, as 3 and 2 are lower','N7 becomes 5 and N8 becomes 3, both by R2','N7 becomes 4 and N8 becomes 2, both by R2'],a:2,
 why:'Add one hop: 4, 5, 3. N6: 4 is not lower than 4, keep it. N7: 5 is worse, but the next router is R2 itself, so accept it. N8: 3 is lower than 5, so switch to R2.',
 miss:{0:{why:'N7 gets worse, but R1’s route to N7 goes through R2, and R2 just said it changed. R1 has to accept.',tag:'same-next-ignored'},1:{why:'That compares before adding the hop. R1 reaches N6 through R2 at 3 + 1 = 4, which is no better.',tag:'forgot-hop'},3:{why:'Right lines, but the costs are R2’s own. R1 is one hop further away.',tag:'forgot-hop'}},
 whyNot:{0:'A worse cost from the same next router must be accepted.',1:'After adding a hop, N6 is 4, no better.',3:'Add one hop to each received cost.'},
 hint:'Add one hop first. Then ask for each line: new, lower, or same next router?',src:'Ch8 Part 2, slides 8 and 9; written for this deck'},

{id:'rip-timers',s:6,t:'RIP and OSPF',h:'RIP’s three timers, and how to count them',
 idea:ch8_ps('A dead router sends no bad news, so RIP measures silence. Each router sends its table about every 30 s, at a random moment so that they do not all send together. Every message restarts the 180 s of that route. If the time runs out, the cost becomes 16, but the line stays another 120 s so that the neighbors hear the bad news. Then it is removed.',
  '<b>Counting:</b> 8 routes, 5 valid, 3 expired 30, 90 and 150 s ago. The last one is already gone. So 1 + 5 + 2 = <b>8 timers</b>.',
  'RIP messages use UDP, port 520. A router sends one message out of each interface, each with its own source address.'),
 b:'<table class="plain"><tr><th>Timer</th><th>Time</th><th>How many are running</th></tr><tr><td>Periodic</td><td>25 to 35 s, about 30</td><td>always 1 per router</td></tr><tr><td>Expiration</td><td>180 s</td><td>1 for each valid route</td></tr><tr><td>Garbage collection</td><td>120 s</td><td>1 for each route that expired less than 120 s ago</td></tr></table>',
 key:'1 periodic + valid routes + routes that expired less than 120 s ago.'},

{id:'ospf',s:6,t:'RIP and OSPF',h:'OSPF: real costs, areas and five messages',
 idea:ch8_ps('OSPF is link state with Dijkstra. Every network has its own cost, so the cost of a route is the sum of the networks crossed. If the packet crosses N2, N3 and N4 with costs 5, 3 and 4, RIP says 3 and OSPF says 5 + 3 + 4 = <b>12</b>.',
  'Flooding a large AS is too much traffic, so OSPF cuts it into <b>areas</b>, joined by the backbone, area 0. Details stay inside an area. An area border router passes only summaries to other areas. The table shows the five kinds of advertisement.',
  'There are five messages, in the order a new router needs them: hello, database description, link-state request, link-state update (it carries the advertisements), acknowledgment. OSPF runs directly on IP, protocol number 89, so it must do its own acknowledgment.'),
 b:'<table class="plain"><tr><th>Advertisement</th><th>Written by</th><th>Says</th></tr><tr><td>Router link</td><td>any router</td><td>my links</td></tr><tr><td>Network link</td><td>one router of a LAN</td><td>who is on this LAN</td></tr><tr><td>Summary link to network</td><td>area border router</td><td>a network in another area</td></tr><tr><td>Summary link to AS boundary router</td><td>AS boundary router</td><td>the way out of the AS</td></tr><tr><td>External link</td><td>AS boundary router</td><td>one network outside the AS</td></tr></table>',
 key:'Details inside an area, summaries between areas. OSPF sits on IP, number 89.'},

{id:'bgp',s:7,t:'BGP',h:'eBGP, iBGP and the path table',
 idea:ch8_ps('BGP is path vector where the names are ASs. Two routers open a TCP connection on port 179, called a session.',
  '<b>eBGP</b> joins border routers of two different ASs, one session for each link between ASs. <b>iBGP</b> joins every pair of routers inside one AS, so '+ch8_s('n','n routers')+' routers have '+ch8_f('n × (n − 1) / 2')+' sessions: 4 routers have 6, and 1 router has none.',
  'A border router runs three: RIP or OSPF, eBGP, iBGP. The others run RIP or OSPF and iBGP. (If the AS has one router, it has no iBGP.)',
  '<b>To write the path table,</b> list the ASs on the way with your own first. Then the next router is your first step. '+ch8_N('R5')+' writes '+ch8_Q('AS2, AS1, AS4','row:N13,N14,N15')+' by '+ch8_N('R1')+'. The path grows only when the news enters another AS.'),
 b:ch8_h('paths'),after:'ch8_paths',
 key:'eBGP between ASs, iBGP inside. Path: own AS first. Next router: the first step.'},

{id:'choice',s:7,t:'BGP',h:'Which route BGP takes, and where it is written',
 idea:ch8_ps('<b>1.</b> Drop a path that contains my own AS (loop). <b>2.</b> The highest LOCAL-PREF wins. <b>3.</b> Only in a tie, the shortest AS path wins. So '+ch8_lk('the route with 400','row:AS2,AS6,AS5')+' wins although '+ch8_lk('another','row:AS4,AS5')+' is shorter. If these tie too, a neighbor AS with two links can use MULT-EXIT-DISC, where the <b>lowest</b> wins.',
  'The result is copied into the forwarding tables. A <b>stub</b> AS needs only one default route, written 0, to its border router. A <b>transient</b> AS needs a line for every foreign network. The cost written is the cost to reach the first foreign AS.',
  'Networks with the same path can be joined into one block: 200.10.16.0/24 to 200.10.19.0/24 are four blocks, so they become 200.10.16.0/22.',
  'BGP has four messages: open, keepalive, update (the only one with routes) and notification (an error, closes the session). Attribute flags: O optional, T transitive (pass it on), E extended length.'),
 b:ch8_h('choice'),after:'ch8_choice',
 key:'Loop, highest LOCAL-PREF, shortest path, lowest MULT-EXIT-DISC.'},

{id:'check-choice',s:7,t:'Check · Route choice',h:'AS7 has four offers',
 q:'<p>A router in AS7 has four routes to the same network. Which one does BGP use?</p><table class="plain ch8-qt"><tr><th>Route</th><th>LOCAL-PREF</th><th>AS path</th></tr><tr><td>W</td><td>200</td><td>AS4, AS9</td></tr><tr><td>X</td><td>300</td><td>AS2, AS3, AS9</td></tr><tr><td>Y</td><td>300</td><td>AS5, AS3, AS6, AS9</td></tr><tr><td>Z</td><td>500</td><td>AS8, AS7, AS9</td></tr></table>',
 o:['Route W','Route X','Route Y','Route Z'],a:1,
 why:'Z lists AS7 itself, so it is a loop and is dropped. Of the rest, X and Y share the highest LOCAL-PREF, 300. X has the shorter AS path, three ASs against four.',
 miss:{0:{why:'W is the shortest, but path length is only compared among the routes with the highest LOCAL-PREF.',tag:'length-first'},2:{why:'Y ties with X on LOCAL-PREF. Then the shorter path wins, and that is X.',tag:'tie-longer'},3:{why:'Z has the highest LOCAL-PREF, but AS7 is already on its path. The loop test comes first.',tag:'loop-kept'}},
 whyNot:{0:'LOCAL-PREF is compared before length.',2:'X has the shorter path.',3:'AS7 is on that path: a loop.'},
 hint:'Run the tests in order: loop, LOCAL-PREF, path length.',src:'Written for this deck; method of book section 8.3.4'},

{id:'compare',s:7,t:'BGP',h:'The three protocols side by side',
 idea:ch8_ps('Many one-mark questions come from this table, so cover a column and say it aloud.',
  '“I reach N4 in 2 hops” is '+ch8_lk('RIP','col:RIP')+'. “I am R3, and my link to N4 costs 4” is '+ch8_lk('OSPF','col:OSPF')+'. “N4, by AS3 then AS1” is '+ch8_lk('BGP','col:BGP')+'.',
  'Now go to Practice and do one Dijkstra problem and one BGP problem on paper.'),
 b:ch8_h('three'),after:'ch8_three',
 key:'RIP: distances to neighbors. OSPF: own links to the area. BGP: AS paths over TCP.'},

{id:'finish',s:7,t:'Finish',finish:true}
);
