/* ICS 343 Chapter 8: Routing (8.1 to 8.3). Plan and coverage: STORY.md. Every number comes from systems/net-route.
   Slide ids are stable; never rename one after the chapter ships. Helpers: ch8_N node, ch8_v value, ch8_s symbol, ch8_f formula,
   ch8_P path, ch8_tm term, ch8_lk linked words, ch8_disp a line of its own. */
var LESSON={name:'Routing',
  sections:['Start','The best route','Distance vector','When a link fails','Link state','Path vector','RIP and OSPF','BGP'],
  keyPoints:[
   'Answer each question aloud, then open it. Together they tell the chapter in order.',
   '<details class="ch8-qa"><summary>A forwarding table keeps only one step of the whole route. Why is that enough?</summary><p>The next router has a table of its own, and it agrees on the rest of the way. So the line holds the destination, the total cost and the next hop.</p></details>',
   '<details class="ch8-qa"><summary>B hears a neighbor’s vector. What does B do with it?</summary><p>Add the link to that neighbor to every entry, then keep the smaller of old and new in each row. If anything changed, tell every neighbor.</p></details>',
   '<details class="ch8-qa"><summary>On paper, which vectors may you use in round 3, and when do you stop?</summary><p>Only those of round 2. Stop after a round in which nothing changes.</p></details>',
   '<details class="ch8-qa"><summary>Why does bad news travel slowly, and what helps?</summary><p>Routers trust old claims that came from themselves. Split horizon stays silent toward the source, poisoned reverse tells it infinity. Both cure a loop of two routers, not of three.</p></details>',
   '<details class="ch8-qa"><summary>What does a link-state router send, to whom, and what does it do then?</summary><p>Its own links, to everyone. All routers build the same map, and each runs Dijkstra: the cheapest node outside joins, then its links are tried.</p></details>',
   '<details class="ch8-qa"><summary>Why may the cheapest node join for good?</summary><p>Every other way to it starts with something at least as expensive.</p></details>',
   '<details class="ch8-qa"><summary>What can a path vector do that a cost cannot?</summary><p>It shows who is on the way. A router drops a path that contains itself, and can refuse a path it does not like.</p></details>',
   '<details class="ch8-qa"><summary>A RIP route gets worse. When must a router accept it?</summary><p>When it comes from the same next router as the old route. RIP counts hops, and 16 means unreachable.</p></details>',
   '<details class="ch8-qa"><summary>OSPF floods every change. How does a large AS stay quiet?</summary><p>It is cut into areas. Link states stay inside an area, and border routers pass only summaries through the backbone.</p></details>',
   '<details class="ch8-qa"><summary>How does a router deep inside one AS learn a network in another?</summary><p>eBGP carries the path over the border, iBGP hands it to every router, and the result is copied into the forwarding tables: one default line in a stub AS, every network in a transient AS.</p></details>',
   '<details class="ch8-qa"><summary>Two BGP routes lead to the same place. Which one wins?</summary><p>First drop loops. Then the highest LOCAL-PREF, and only on a tie the shortest AS path.</p></details>'],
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
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Chapter 8',h:'Routing: how a router finds a way it cannot see',hero:true,
 idea:ch8_ps('Switch on a router. It can see the cables plugged into it, and nothing else. A minute later it can send a packet toward any network in the Internet, by a good way.',
  '<b>How does a router that sees only its own links find the best way across a network it has never seen?</b>',
  'There are three answers. Tell your neighbors what you can reach. Tell everybody what you are connected to. Or tell your neighbors the whole path, so they can refuse it.',
  'Each answer became a protocol that runs today: RIP, OSPF and BGP. You will work the first two by hand, in the tables you fill on paper.'),
 b:ch8_h('start'),after:'ch8_start',
 key:'Three ways to learn a route: costs from neighbors, a full map, or whole paths.'},

/* ===================== 1 The best route ===================== */
{id:'hop-by-hop',s:1,t:'The best route',h:'Every router answers one question: which neighbor next?',
 idea:ch8_ps('A package from Dhahran to Riyadh is not carried by someone who knows the whole road. At each junction, somebody reads the address and picks the next road.',
  'Packets move the same way. A laptop hands its packet to its default router, the router of its own network. That router looks up the destination in its '+ch8_tm('forwarding table')+', a list that gives, for each destination, the neighbor to send to next. The neighbor does the same.',
  'In the figure, the laptop is in '+ch8_.A+'’s network and the server in '+ch8_.F+'’s. '+ch8_lk('Three routers look up the same destination','row:A row:B row:E')+', and each knows only the next step.',
  '<b>Only routers need forwarding tables; the two hosts do not.</b> Filling these tables is called '+ch8_tm('routing')+'. Here it is always unicast: one sender, one destination.'),
 b:ch8_h('hop'),after:'ch8_hop',
 key:'A forwarding table answers one question: for this destination, which neighbor comes next?'},

{id:'weighted-graph',s:1,t:'The best route',h:'Give every link a cost, and “best” becomes a sum',
 idea:ch8_ps('Which way from '+ch8_.A+' to '+ch8_.E+' is best? To answer that, draw the network as a '+ch8_tm('weighted graph')+', where each circle (a node) is a router and each line (an edge) is the network joining two routers. The number on a line is its '+ch8_tm('cost')+', chosen by the people who run it, so a slow or expensive link gets a larger number.',
  'Now the question is only arithmetic, because you can add the costs along each route:',
  ch8_disp(ch8_P('ABE')+' costs '+ch8_v('2 + 4 = 6')+'<br>'+ch8_P('ADE')+' costs '+ch8_v('3 + 5 = 8')),
  '<b>The best route is the one with the smallest total cost, and it need not have the fewest links.</b> From '+ch8_.B+' to '+ch8_.G+', the two-link route through '+ch8_.C+' costs '+ch8_v('8')+', while the three-link route through '+ch8_.E+' and '+ch8_.F+' costs only '+ch8_v('7')+'.'),
 b:ch8_h('wg'),after:'ch8_wg',
 key:'Routers are nodes, the networks between them are edges with costs. Best means least total cost.'},

{id:'least-cost-tree',s:1,t:'The best route',h:'One tree holds every best route of a router',
 idea:ch8_ps('Seven routers, and each needs a best route to the other six: '+ch8_v('7 × 6 = 42')+' routes. For '+ch8_s('N','N routers')+' routers it is '+ch8_f('N × (N − 1)')+', so 15 routers already need '+ch8_v('15 × 14 = 210')+'. Must we store them all?',
  'Look at '+ch8_.A+'’s six routes together: '+ch8_lk('the ways to E, F and G all begin with','edge:A,B edge:B,E edge:E,F edge:F,G')+' '+ch8_P('ABE')+''+', so they can share those links. Drawn once, the six routes make a tree: the '+ch8_tm('least-cost tree')+' of '+ch8_.A+'. '+ch8_.A+' is its root, every router is on it, and the path from the root to any router is the cheapest one.',
  '<b>So seven routers need only seven trees, one per root.</b>',
  'Pick another root. '+ch8_.F+'’s tree looks different, yet '+ch8_.F+' to '+ch8_.A+' still costs '+ch8_v('8')+': a link costs the same both ways, so the best route back is the best route reversed.'),
 b:ch8_h('tree'),after:'ch8_tree',
 key:''+ch8_s('N','N routers')+' routers need '+ch8_s('N','N routers')+' least-cost trees. The cost from X to Y equals the cost from Y to X.'},

{id:'tree-to-table',s:1,t:'The best route',h:'The forwarding table keeps the first step of each branch',
 idea:ch8_ps('The tree tells '+ch8_.A+' everything, but the packet leaves '+ch8_.A+' only once. What does '+ch8_.A+' need to write down?',
  'Read the branch to '+ch8_.F+': '+ch8_P('ABEF')+', cost '+ch8_v('8')+'. '+ch8_.A+' writes '+ch8_lk('F, cost 8, next hop B','row:F')+'. The '+ch8_tm('next hop')+' is the first router after the root. The rest of the branch is not '+ch8_.A+'’s problem, because '+ch8_.B+' has a table of its own.',
  'But will '+ch8_.B+' carry the packet on along the same branch? Yes. '+ch8_P('ABEF')+' is the cheapest way from '+ch8_.A+', so its tail '+ch8_P('BEF')+' must be the cheapest way from '+ch8_.B+'. Suppose '+ch8_.B+' knew a cheaper way to '+ch8_.F+'. Then '+ch8_.A+' could cross its link to '+ch8_.B+' and take that cheaper way, and the branch in the tree would not have been the cheapest after all.',
  '<b>So every destination on the same branch has the same next hop.</b> In '+ch8_.A+'’s tree, five of the six destinations sit on the branch that starts at '+ch8_.B+': '+ch8_.B+' itself, and '+ch8_.C+', '+ch8_.E+', '+ch8_.F+' and '+ch8_.G+' below it. All five lines of the table say “next hop '+ch8_.B+'”. Only '+ch8_lk('D','row:D')+' has a branch of its own, so its line says '+ch8_.D+'.'),
 b:ch8_h('table'),after:'ch8_table',
 key:'Follow the branch from the root to the destination. The first router on it is the next hop.'},

{id:'check-next-hop',s:1,t:'Check · Next hop',h:'What does D write for G?',
 q:'<p>In the network below, which line for destination '+ch8_N('G')+' belongs in router '+ch8_N('D')+'’s forwarding table?</p>'+ch8_pic({G:'G7',max:380}),
 o:['Next hop A, cost 12','Next hop E, cost 8','Next hop F, cost 8','Next hop E, cost 5'],a:1,
 why:'D → E → F → G costs 5 + 2 + 1 = 8. The way through A costs at least 3 + 2 + 4 + 2 + 1 = 12. The first router on the cheaper route is E.',
 miss:{0:{why:'That compares first links only: D to A costs 3 and D to E costs 5. The whole route decides, and through A it costs 12.',tag:'first-link-only'},2:{why:'That is the last router before G. A forwarding table holds the first router after D.',tag:'last-hop'},3:{why:'That is the cost of the first link. The cost column holds the total to the destination.',tag:'link-not-total'}},
 whyNot:{0:'The whole route through A costs 12, more than 8.',2:'F is the last router before G, not the first after D.',3:'5 is only the first link.'},
 hint:'Add up the whole route, then look at its first step.',src:'Same network as Ch8 Part 1, slide 6; written for this deck'},

/* ===================== 2 Distance vector ===================== */
{id:'distance-vector',s:2,t:'Distance vector',h:'At power-on, a router knows only its own links',
 idea:ch8_ps('We drew those trees by looking at the whole network. No router can do that. So start from what each one really has.',
  'When '+ch8_.A+' is switched on, it finds '+ch8_.B+' at cost '+ch8_v('2')+' and '+ch8_.D+' at cost '+ch8_v('3')+'. For every other router it writes '+ch8_INF+', infinity, meaning “no route known”. Its costs, in a fixed order, form its '+ch8_tm('distance vector')+': one number for each destination. In the table, the top line names the router and each column is its vector: '+ch8_.A+'’s reads '+ch8_v('0, 2, ∞, 3, ∞, ∞, ∞','col:A')+'.',
  'It is '+ch8_.A+'’s tree written as a list, with most of the tree still missing. <b>Every router holds one column, and no column is complete.</b>',
  'But read '+ch8_lk('the row “to C”','row:C')+'. '+ch8_.A+' cannot reach '+ch8_.C+', while its neighbor '+ch8_.B+' can, for '+ch8_v('5')+'. They should talk.'),
 b:ch8_h('boot'),after:'ch8_boot',
 key:'A distance vector lists one router’s cost to every destination. At boot: 0 for itself, link costs for neighbors, '+ch8_INF+' for the rest.'},

{id:'bellman-ford',s:2,t:'Distance vector',h:'What a neighbor’s claim is worth to you',
 idea:ch8_ps('Every router tells its neighbors what each destination costs. Those are costs from where they stand, so a router has to turn them into its own. '+ch8_.B+' wants the cost to '+ch8_.F+'. Its three neighbors each claim a cost: '+ch8_.A+' says '+ch8_v('8')+', '+ch8_.C+' says '+ch8_v('4')+', '+ch8_.E+' says '+ch8_v('2')+'. To use a claim, '+ch8_.B+' must first get to that neighbor, so it adds the cost of its own link. That gives three totals, one for each neighbor. It keeps the smallest, which is what min means:',
  ch8_disp(ch8_f('min(2 + 8, 5 + 4, 4 + 2) = min(10, 9, 6) = 6','col:total')),
  ch8_.B+' records cost '+ch8_v('6')+' and next hop '+ch8_.E+'. Write '+ch8_c('B','E')+' for the link cost '+ch8_v('4')+', and '+ch8_D('E','F')+' for '+ch8_.E+'’s claim '+ch8_v('2')+'. The same line for any router '+ch8_s('x','router x')+' and destination '+ch8_s('y','router y')+', with neighbors a, b and c, is the '+ch8_tm('Bellman-Ford equation')+':',
  ch8_disp(ch8_f('D<sub>xy</sub> = min( c<sub>xa</sub> + D<sub>ay</sub>, c<sub>xb</sub> + D<sub>by</sub>, c<sub>xc</sub> + D<sub>cy</sub> )')),
  '<b>Add the link, then take the smallest total.</b> The smallest claim alone decides nothing.'),
 b:ch8_h('bf'),after:'ch8_bf',
 key:'New cost = link to the neighbor + the neighbor’s claim. The neighbor with the smallest total becomes the next hop.'},

{id:'dv-update',s:2,t:'Distance vector',h:'One update: B hears from A, then from E',
 idea:ch8_beats([
  {t:'Before any message',press:'B alone',show:'col:OldB',p:'You know the rule for one destination. A real message carries a whole <span class="tm" data-t="distance vector">vector</span>, so the rule is used once in every row. '+ch8_.B+' starts with its boot vector, the costs it knows from its own links alone, the column '+ch8_lk('Old B','col:OldB')+'. The small letter is the next hop: '+ch8_v('2 A','cell:A,OldB')+' means “cost 2, send to '+ch8_.A+'”.'},
  {t:'A’s vector arrives',press:'A’s vector arrives',show:'col:Asays',p:ch8_.A+' sends its whole vector, the column '+ch8_lk('A says','col:Asays')+'. These are costs measured from '+ch8_.A+'. '+ch8_.B+' is not at '+ch8_.A+', so it cannot use them yet.'},
  {t:'Add the link',press:'Add the link',show:'col:2+Asays',p:'To use a route of '+ch8_.A+', a packet must first cross the link from '+ch8_.B+' to '+ch8_.A+', cost '+ch8_v('2')+'. So '+ch8_.B+' adds '+ch8_v('2')+' to every entry. '+ch8_INF+' plus 2 is still '+ch8_INF+'.'},
  {t:'Keep the smaller, row by row',press:'Keep the smaller',show:'row:D',p:'Now each row holds two real routes: the one '+ch8_.B+' had, and the one through '+ch8_.A+'. '+ch8_.B+' may choose, so it keeps the cheaper (ringed). Only '+ch8_lk('D','row:D')+' improves, from '+ch8_INF+' to '+ch8_v('5')+', and its next hop becomes '+ch8_.A+'.'},
  {t:'The same with E’s vector',press:'E’s vector arrives',show:'row:F',p:['Old B is now the result of the first update. This link costs '+ch8_v('4')+'. '+ch8_lk('F','row:F')+' goes from '+ch8_INF+' to '+ch8_v('4 + 2 = 6')+', by '+ch8_.E+'. '+ch8_.D+' stays at '+ch8_v('5')+', because '+ch8_v('4 + 5 = 9')+' is worse. '+ch8_.G+' is still '+ch8_INF+': neither '+ch8_.A+' nor '+ch8_.E+' knew a way.','<b>'+ch8_.B+'’s vector changed, so '+ch8_.B+' tells all its neighbors.</b>'].map(function(x){return '<p>'+x+'</p>'}).join('')}]),
 b:ch8_h('upd'),after:'ch8_upd',
 key:'In each row: the smaller of the old cost and (link + neighbor’s cost). No change, no message.'},

{id:'step-dv',"s":2,"t":"Check · One update","h":"Two messages arrive at B","q":"<p>B reaches Z at cost 9, through C. Its link to A costs 3, its link to D costs 2. What does B record after each message?</p>","kind":"np-grid","a":{"head":["Message","Cost to Z","Next hop"],"rows":[[{"head":"A says: I reach Z at 5"},{"a":"8","norm":"num","slips":{"5":{"why":"That is A’s cost. B must first cross the link to A.","tag":"forgot-link"},"9":{"why":"8 is cheaper than 9.","tag":"kept-larger"}}},{"a":"A","norm":"text","slips":{"C":{"why":"The cheaper way goes through A now.","tag":"next-hop-stale"}}}],[{"head":"Then D says: I reach Z at 7"},{"a":"8","norm":"num","slips":{"7":{"why":"That is D’s cost, without the link.","tag":"forgot-link"},"9":{"why":"Through D it costs 2 + 7 = 9, more than 8.","tag":"took-larger"}}},{"a":"A","norm":"text","slips":{"D":{"why":"D’s way costs 9 and is not taken.","tag":"next-hop-wrong"}}}]]},"why":"Through A: 3 + 5 = 8, better than 9. Through D: 2 + 7 = 9, not better than 8, so nothing changes.","hint":"Add the link before you compare.","src":"Generated"},

{id:'dv-rounds',s:2,t:'Distance vector',h:'Repeat until no vector changes',
 idea:ch8_ps('One update made B’s vector better, and if every router keeps doing this, all of them end up with the best costs. Real routers do not wait for each other (they are asynchronous), but on paper that would be a mess, so we work in '+ch8_tm('rounds')+'. In each round every router sends its vector, and <b>everyone calculates only with the vectors of the round before.</b>',
  'To see how the news spreads, follow one number, '+ch8_lk('A’s cost to G','cell:G,A')+'. At boot it is '+ch8_INF+', because '+ch8_.A+' has no link to '+ch8_.G+' and can only learn from its two neighbors, '+ch8_.B+' (link '+ch8_v('2')+') and '+ch8_.D+' (link '+ch8_v('3')+'). '+ch8_lk('The last line','before')+' of the table repeats what they said in the round before.',
  'In round 1 neither neighbor knows a way to '+ch8_.G+' yet, so '+ch8_.A+' stays at '+ch8_INF+'. But '+ch8_.B+' hears from '+ch8_.C+' that '+ch8_.G+' costs '+ch8_v('3')+' and records '+ch8_v('5 + 3 = 8')+'. In round 2 '+ch8_.A+' may use that and gets '+ch8_v('2 + 8 = 10')+'.',
  'In the same round 2 '+ch8_.B+' hears a better way from '+ch8_.E+', which had learned '+ch8_.G+' at '+ch8_v('2 + 1 = 3')+' through '+ch8_.F+', so '+ch8_.B+' improves to '+ch8_v('4 + 3 = 7')+'. '+ch8_.A+' may use this only in round 3, where it reaches the true cost, '+ch8_v('2 + 7 = 9')+', along '+ch8_P('ABEFG')+'.',
  'It took three rounds because <b>news moves one link per round</b>, and the fact that '+ch8_.F+' is next to '+ch8_.G+' had to walk back over F – E, E – B and B – A. In round 4 nothing changes any more, and that is how the routers know they are done: the vectors have '+ch8_tm('converged')+'. Practice: “Good news travels fast”.'),
 b:ch8_h('rounds'),after:'ch8_rounds',
 key:'In each round, use only the vectors of the round before. News moves one link per round. A round with no change means you are done.'},

{id:'check-dv-update',s:2,t:'Check · One update',h:'E hears from F',
 q:'<p>'+ch8_N('E')+' still has its boot vector when '+ch8_N('F')+'’s boot vector arrives. The link between them costs '+ch8_v('2')+'. What changes at E?</p>'+'<table class="plain ch8-qt"><tr><th>To</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th></tr><tr><td>E’s vector</td><td>∞</td><td>4</td><td>∞</td><td>5</td><td>0</td><td>2</td><td>∞</td></tr><tr><td>F’s vector</td><td>∞</td><td>∞</td><td>4</td><td>∞</td><td>2</td><td>0</td><td>1</td></tr></table>',
 o:['C becomes 4 and G becomes 1','Only G changes, to 3, as E has no link to C','C becomes 6 and G becomes 3','C becomes 6, G becomes 3 and F becomes 4'],a:2,
 why:'E adds 2 to each of F’s entries. C: min(∞, 2 + 4) = 6. G: min(∞, 2 + 1) = 3. B stays 4, D stays 5 and F stays 2.',
 miss:{0:{why:'Those are F’s own costs. E must first reach F, so it adds the link cost 2 to each.',tag:'forgot-link'},1:{why:'E needs no link to C. It learns about C from F, and 2 + 4 beats ∞.',tag:'neighbor-only'},3:{why:'That adds the link twice for F. F’s cost to itself is 0, so the total is 2 + 0 = 2, what E already has.',tag:'self-entry'}},
 whyNot:{0:'The link cost 2 was not added.',1:'F can reach C, so E now can too.',3:'F’s entry for itself is 0, and 2 + 0 = 2.'},
 hint:'Add the link to every entry F sends, then compare row by row.',src:'Same network as Ch8 Part 1, slide 17; written for this deck'},

/* ===================== 3 When a link fails ===================== */
{id:'link-fails',s:3,t:'When a link fails',h:'A link dies, and the old numbers live on',
 idea:ch8_beats([
  {t:'Everything is stable',press:'0',show:'row:0',p:'Now a link will fail, and we watch what the routers believe afterwards. Take a new network and one question: what does it cost each router to reach '+ch8_.C+'? Row 0 shows the settled costs before the failure. '+ch8_.A+' uses its own link, cost '+ch8_v('2')+'. '+ch8_.S+' and '+ch8_.R+' both go through '+ch8_.A+', so they pay '+ch8_v('3 + 2 = 5')+' and '+ch8_v('2 + 2 = 4')+'. '+ch8_.B+' has its own link, cost '+ch8_v('4')+'.'},
  {t:'Round 1: A loses its link',press:'1',show:'row:1 node:A',p:'<p>'+'The link '+ch8_Q('A – C','edge:A,C')+' fails, and nobody may use it any more. In each round a router adds, for every neighbor, the link to it and the cost that neighbor gave in the row above, and keeps the smallest. So '+ch8_.A+' compares '+ch8_v('3 + 5 = 8')+' through '+ch8_.S+', '+ch8_v('2 + 4 = 6')+' through '+ch8_.R+' and '+ch8_v('5 + 4 = 9')+' through '+ch8_.B+', and takes '+ch8_v('6')+' through '+ch8_.R+'.'+'</p><p>'+'But '+ch8_.R+'’s '+ch8_v('4')+' went through '+ch8_.A+' itself, over the dead link, and '+ch8_.A+' cannot see that, because a claim is only a number. '+ch8_.S+' and '+ch8_.R+' have not heard the news yet, so they do not change. Now '+ch8_.A+' sends packets for '+ch8_.C+' to '+ch8_.R+', and '+ch8_.R+' sends them back: a loop.'+'</p>'},
  {t:'Round 2: the loop breaks',press:'2',show:'row:2',p:ch8_.S+' and '+ch8_.R+' hear '+ch8_.A+'’s '+ch8_v('6')+'. Going through '+ch8_.A+' would now cost '+ch8_.S+' '+ch8_v('3 + 6 = 9')+', so it takes '+ch8_v('4 + 4 = 8')+' through '+ch8_.R+'. It would cost '+ch8_.R+' '+ch8_v('2 + 6 = 8')+', so '+ch8_.R+' takes '+ch8_v('3 + 4 = 7')+' through '+ch8_.B+', which really reaches '+ch8_.C+'. '+ch8_.A+' keeps '+ch8_v('6')+', because it still uses '+ch8_.R+'’s old '+ch8_v('4')+' from row 1.'},
  {t:'Round 3: A corrects',press:'3',show:'row:3',p:ch8_.A+' hears '+ch8_.R+'’s '+ch8_v('7')+' and gets '+ch8_v('2 + 7 = 9')+', its true cost. For '+ch8_.S+', going through '+ch8_.R+' now costs '+ch8_v('4 + 7 = 11')+', and going through '+ch8_.A+' looks cheaper, '+ch8_v('3 + 6 = 9')+', so it takes that. But this '+ch8_v('6')+' is '+ch8_.A+'’s value from row 2, which is already out of date.'},
  {t:'Round 4: stable again',press:'4',show:'row:4',p:ch8_.S+' hears '+ch8_.A+'’s '+ch8_v('9')+' and compares '+ch8_v('3 + 9 = 12')+' with '+ch8_v('4 + 7 = 11')+', so it ends at '+ch8_v('11')+', and nothing changes any more. <b>Every wrong number on the way came from a claim made before the news arrived.</b> In an exam, fill the table row by row, and in each row use only the row above. Practice: “Bad news travels slowly”.'}]),
 b:ch8_h('fail'),after:'ch8_fail',
 key:'After a failure, recompute every cost from the neighbors’ last claims. A claim may still depend on the dead link.'},

{id:'step-accept',"s":3,"t":"Check · Worse news","h":"The same neighbor has worse news","q":"<p>B reaches Z at cost 8, through A. The link to A costs 3, the link to D costs 2. What does B record after each message?</p>","kind":"np-grid","a":{"head":["Message","Cost to Z","Next hop"],"rows":[[{"head":"A says: I now reach Z at 12"},{"a":"15","norm":"num","slips":{"8":{"why":"The route goes through A itself, so A’s new cost replaces the old one.","tag":"kept-dead-route"},"12":{"why":"Add the link to A.","tag":"forgot-link"}}},{"a":"A","norm":"text"}],[{"head":"Then D says: I reach Z at 9"},{"a":"11","norm":"num","slips":{"9":{"why":"Add the link to D.","tag":"forgot-link"},"15":{"why":"2 + 9 = 11 is cheaper than 15.","tag":"kept-larger"}}},{"a":"D","norm":"text","slips":{"A":{"why":"The cheaper way goes through D now.","tag":"next-hop-stale"}}}]]},"why":"News from the next hop must be believed, good or bad: 3 + 12 = 15. Then D offers 2 + 9 = 11, which is better.","hint":"Who is B’s next hop when the first message arrives?","src":"Generated"},

{id:'count-to-infinity',s:3,t:'When a link fails',h:'When there is no other way, the count never stops',
 idea:ch8_ps('In that network a second way to '+ch8_.C+' existed, so the costs stopped at the right numbers. Now take the second way out. Here '+ch8_.X+' hangs on '+ch8_.A+' alone, by a link of cost '+ch8_v('1')+', and '+ch8_.B+' reaches '+ch8_.X+' through '+ch8_.A+' at '+ch8_v('1 + 1 = 2')+'.',
  'The link to '+ch8_.X+' fails. If '+ch8_.A+' speaks first, '+ch8_.B+' learns that '+ch8_.X+' is gone and all is well. But suppose '+ch8_lk('B’s message arrives first','row:2')+': “I reach '+ch8_.X+' at '+ch8_v('2')+'.” '+ch8_.A+' cannot know that this is its own old news coming back, so it records '+ch8_v('1 + 2 = 3')+', through '+ch8_.B+'.',
  ch8_.A+' tells '+ch8_.B+' “3”. Since '+ch8_.B+' goes to '+ch8_.X+' through '+ch8_.A+', it must believe what '+ch8_.A+' says about that way, even when it got worse, so it records '+ch8_v('1 + 3 = 4')+'. Then '+ch8_.A+' must believe '+ch8_.B+' in the same way and records '+ch8_v('1 + 4 = 5')+', then '+ch8_.B+' '+ch8_v('6')+', and so on. Nothing in the rule ever stops it, and meanwhile a packet for '+ch8_.X+' bounces between them.',
  '<b>This is '+ch8_tm('count to infinity')+', the two-node loop, and the only way out is a limit.</b> RIP, the distance-vector protocol later in this chapter, treats '+ch8_v('16')+' as infinity, so when the count reaches '+ch8_v('16')+' both routers write '+ch8_INF+' and the loop is over. Good news never does this, because a smaller cost wins at the first message.'),
 b:ch8_h('cti'),after:'ch8_cti',
 key:'Good news spreads fast, bad news slowly: A and B keep raising the cost because each trusts what it told the other.'},

{id:'split-horizon',s:3,t:'When a link fails',h:'Do not tell A what A told you',
 idea:ch8_ps('The trouble began when '+ch8_.B+' offered '+ch8_.A+' a route that runs through '+ch8_.A+'. '+ch8_.B+' could have known: its own table says the next hop to '+ch8_.X+' is '+ch8_.A+'.',
  ch8_lk(ch8_tm('Split horizon'),'row:Splithorizon')+' says: if your next hop for a destination is '+ch8_.A+', leave that destination out when you send to '+ch8_.A+'. '+ch8_.A+' keeps '+ch8_INF+', tells '+ch8_.B+', and it is over.',
  'One weakness is left. '+ch8_.A+' hears silence about '+ch8_.X+', and silence could also mean that '+ch8_.B+'’s news is merely late.',
  'So '+ch8_lk(ch8_tm('poisoned reverse'),'row:Poisonedreverse')+' says it aloud: send the destination, but with cost '+ch8_INF+'. <b>It means “do not use me for '+ch8_.X+'; what I know about it came from you.”</b> To its other neighbors, '+ch8_.B+' still sends the real cost.'),
 b:ch8_h('sh'),after:'ch8_sh',
 key:'Split horizon leaves the route out; poisoned reverse sends it as '+ch8_INF+'. Both apply only toward the next hop of that route.'},

{id:'three-routers',s:3,t:'When a link fails',h:'With three routers, the old news goes around',
 idea:ch8_ps('Split horizon and poisoned reverse both watch only one neighbor, the one the route came from. So what happens with a third router? Add '+ch8_.C+', linked to '+ch8_.A+' and '+ch8_.B+'. Before the failure, '+ch8_.B+' and '+ch8_.C+' both reach '+ch8_.X+' through '+ch8_.A+' at cost '+ch8_v('2')+'.',
  'Now '+ch8_.X+' is cut off. '+ch8_.A+'’s '+ch8_INF+' reaches '+ch8_.B+', but the message to '+ch8_.C+' is delayed. Follow the table, where every router obeys poisoned reverse.',
  ch8_lk('C tells B “2”','row:2')+', and it is allowed to, because '+ch8_.C+'’s next hop is '+ch8_.A+' and not '+ch8_.B+'. So '+ch8_.B+' records '+ch8_v('3')+' and tells '+ch8_.A+', which records '+ch8_v('4')+' and tells '+ch8_.C+'. The old news has gone round the triangle, and the count begins again.',
  '<b>No router broke a rule. The loop is simply longer than the rule can see</b>, so stability is guaranteed for two nodes but not for three. Distance vector has no complete cure, because a router must believe what it is told. The next method removes that weakness.'),
 b:ch8_h('tri'),after:'ch8_tri',
 key:'Split horizon with poisoned reverse prevents a two-node loop. A loop of three routers can still happen.'},

{id:'check-poison',s:3,t:'Check · Poisoned reverse',h:'What may R say about C?',
 q:'<p>The network below is stable, and every router uses poisoned reverse. '+ch8_N('R')+' reaches '+ch8_N('C')+' at cost '+ch8_v('4')+' through '+ch8_N('A')+'. What does R send about C?</p>'+ch8_pic({G:'GH',max:360}),
 o:['∞ to A, and 4 to S and B','∞ to every neighbor, so that no loop can start','Nothing to A, and 4 to S and B','4 to A, and ∞ to S and B'],a:0,
 why:'R’s next hop for C is A, so only A gets ∞. S and B are not on R’s way to C, so they get the real cost and may use it.',
 miss:{1:{why:'Then nobody could ever use R to reach C. Poison goes only to the next hop of that route.',tag:'poison-all'},2:{why:'That is split horizon: the route is left out. Poisoned reverse sends it, with cost ∞.',tag:'split-vs-poison'},3:{why:'That is turned around. The warning goes to the router the route came from, and that is A.',tag:'poison-reversed'}},
 whyNot:{1:'Only the next hop of the route gets ∞.',2:'That is split horizon.',3:'The warning goes to A, the source of the route.'},
 hint:'Who told R about C?',src:'Network of homework 3, question 2; written for this deck'},

{id:'check-first-round',s:3,t:'Check · After a failure',h:'What does B record first?',
 q:'<p>The network below is stable: A reaches C at cost 5, through B. B reaches C at cost 2, and D reaches C at cost 4, each by its own link. Then the link between '+ch8_N('B')+' and '+ch8_N('C')+' fails. In round 1 of plain distance vector, what does B record for C?</p>'+ch8_pic({G:'G4',max:300}),
 o:['9, through D','∞, as its only link to C is gone','5, through A','8, through A'],a:3,
 why:'B uses last round’s claims: through A it is 3 + 5 = 8, through D it is 5 + 4 = 9. The smaller is 8, although A’s 5 itself went through B.',
 miss:{0:{why:'9 is the true cost, and B reaches it later. In round 1 A’s old claim of 5 gives a smaller total, and B cannot know it is stale.',tag:'true-not-claimed'},1:{why:'B still has two neighbors that claimed a route to C last round, so it compares their totals.',tag:'gave-up'},2:{why:'That copies A’s claim. B must add its own link to A, which costs 3.',tag:'forgot-link'}},
 whyNot:{0:'A’s stale claim still gives a smaller total.',1:'Its neighbors A and D still claim routes.',2:'The link to A was not added.'},
 hint:'Two neighbors are left. What did each claim in the round before?',src:'Network of book problem P8-8; written for this deck'},

/* ===================== 4 Link state ===================== */
{id:'link-state',s:4,t:'Link state',h:'Send your own links to everyone, not your guesses to your neighbors',
 idea:ch8_ps('Distance vector spreads conclusions, such as “I can reach X at 2”, and a wrong conclusion keeps travelling. So what if a router sent only what it can check for itself, namely its own links?',
  'That is what each router does here. It writes a '+ch8_tm('link-state packet (LSP)','LSP')+' with its neighbors and the cost of each link. '+ch8_lk('D’s packet','row:D')+' says “'+ch8_.A+' 3, '+ch8_.E+' 5”, and nothing more.',
  'The packet must reach every router, so it is sent by '+ch8_tm('flooding','flooding')+': each router that receives a new one passes it on through every link except the one it came by. Follow '+ch8_.D+'’s packet with the buttons, where the number beside a router says how many links it had crossed to get there.',
  'Copies also meet copies, but each LSP carries a sequence number, so a router keeps the newer one and drops a repeat. <b>That is why flooding stops by itself.</b>'),
 b:ch8_h('flood'),after:'ch8_flood',
 key:'Distance vector tells the neighbors about everyone. Link state tells everyone about the neighbors.'},

{id:'lsdb',s:4,t:'Link state',h:'Seven packets make one map',
 idea:ch8_ps('When all seven packets have arrived, a router fits them together into a map of the whole network. The map is stored as a table with one row and one column per router, the '+ch8_tm('link-state database (LSDB)','LSDB')+'.',
  'Each cell is the cost of a link. '+ch8_lk('Row D, column E','cell:D,E')+' holds '+ch8_v('5')+', and so does '+ch8_lk('row E, column D','cell:E,D')+', since it is the same link. The diagonal is '+ch8_v('0')+', and '+ch8_INF+' means that there is no such link, or that it has failed.',
  'Be careful how you read it. '+ch8_.A+' and '+ch8_.C+' show '+ch8_s('∞','∞','cell:A,C')+' although a route between them exists, because this is a map of links and not a list of routes.',
  '<b>Every router ends with the same database.</b> If one packet were missing, its routes could be wrong, so a router waits for the full map before it calculates.'),
 b:ch8_h('lsdb'),after:'ch8_lsdb',
 key:'The LSDB is the network as a matrix of link costs. All routers hold the same copy.'},

{id:'dijkstra',s:4,t:'Link state',h:'Dijkstra: grow the tree from the cheapest node',
 idea:ch8_beats([
  {t:'Step 0: the root’s own links',press:'0',show:'row:0',p:'Every router has the same map now, with all links and their costs. With it, '+ch8_.A+' grows its own tree by '+ch8_tm('Dijkstra’s algorithm')+'. '+ch8_s('D(y)','D(y)')+' is the best cost to '+ch8_s('y','router y')+' found so far. '+ch8_lk('Row 0','row:0')+' holds '+ch8_.A+'’s links. The small letter is the router just before: '+ch8_v('2 A','cell:0,B')+' means “cost 2, coming from '+ch8_.A+'”. A cost of '+ch8_v('∞')+' means no way is known yet.'},
  {t:'Step 1: choose, then try its links',press:'1',show:'row:1',p:'Choose the smallest cost outside the tree, ringed in row 0: '+ch8_.B+' at '+ch8_v('2')+'. It joins, its cost is final, and its column stays empty from now on. '+ch8_.B+' opens new ways. Add '+ch8_.B+'’s '+ch8_v('2')+' to '+ch8_lk('each of its links','edge:B,C edge:B,E')+', and write the sum if it is smaller than the cell above: '+ch8_.C+' becomes '+ch8_v('2 + 5 = 7')+', and '+ch8_.E+' becomes '+ch8_v('2 + 4 = 6')+'. The letter in both is '+ch8_.B+'. Copy the other cells down.'},
  {t:'Step 2: no improvement is fine',press:'2',show:'row:2',p:'The smallest is now '+ch8_.D+' at '+ch8_v('3')+'. Through '+ch8_.D+', '+ch8_.E+' would cost '+ch8_v('3 + 5 = 8')+', worse than '+ch8_v('6')+'. The cell keeps '+ch8_v('6 B')+'.'},
  {t:'Steps 3 and 4: E, then C',press:'4',show:'row:3 row:4',p:ch8_.E+' joins at '+ch8_v('6')+' and gives '+ch8_.F+' a cost of '+ch8_v('6 + 2 = 8')+'. '+ch8_.C+' joins at '+ch8_v('7')+' and gives '+ch8_.G+' a cost of '+ch8_v('7 + 3 = 10')+'.'},
  {t:'Step 5: a cost improves twice',press:'5',show:'cell:5,G cell:4,G',p:ch8_.F+' joins at '+ch8_v('8')+' and lowers '+ch8_.G+' to '+ch8_v('8 + 1 = 9')+'. The letter changes with the cost, from '+ch8_.C+' to '+ch8_.F+'.'},
  {t:'Step 6: the tree is complete',press:'6',show:'col:Added',p:'Order: '+ch8_Q('A, B, D, E, C, F, G','col:Added')+'. With '+ch8_v('n')+' routers: about '+ch8_v('n')+' steps, each over up to '+ch8_v('n')+' costs, so '+ch8_v('n × n')+' searches. Practice: “Dijkstra, with the first rows filled”.'}]),
 b:ch8_h('dij'),after:'ch8_dij',
 key:'Two moves, repeated: the cheapest node outside joins, then each of its links is tried.'},

{id:'dijkstra-c',s:4,t:'Link state',h:'The same network, seen from C',
 idea:ch8_beats([
  {t:'A new root, the same two moves',press:'0',show:'row:0',p:'Now '+ch8_.C+' wants its own tree. The map is the same, only the starting point changes. Row 0 holds '+ch8_.C+'’s own links: '+ch8_.B+' at '+ch8_v('5')+', '+ch8_.F+' at '+ch8_v('4')+' and '+ch8_.G+' at '+ch8_v('3')+'. Everything else is '+ch8_v('∞')+'.'},
  {t:'G joins, and a tie appears',press:'1',show:'row:1',p:'The smallest is '+ch8_.G+' at '+ch8_v('3')+'. '+ch8_.G+' has a link to '+ch8_.F+' with cost 1, so '+ch8_.F+' would cost '+ch8_v('3 + 1 = 4')+'. The cell already says '+ch8_v('4 C')+'. Equal is not smaller, so keep the old one.'},
  {t:'F joins',press:'2',show:'row:2',p:ch8_.F+' is next, at '+ch8_v('4')+'. Through '+ch8_.F+', '+ch8_.E+' costs '+ch8_v('4 + 2 = 6')+'. It was '+ch8_v('∞')+', so write '+ch8_v('6 F')+'.'},
  {t:'B joins, then E',press:'4',show:'row:3 row:4',p:ch8_.B+' joins at '+ch8_v('5')+' and gives '+ch8_.A+' a cost of '+ch8_v('5 + 2 = 7')+'. For '+ch8_.E+' it offers '+ch8_v('5 + 4 = 9')+', worse than '+ch8_v('6')+'. Then '+ch8_.E+' joins at '+ch8_v('6')+' and gives '+ch8_.D+' a cost of '+ch8_v('6 + 5 = 11')+'.'},
  {t:'A joins and improves D',press:'5',show:'row:5',p:ch8_.A+' joins at '+ch8_v('7')+'. Through '+ch8_.A+', '+ch8_.D+' costs '+ch8_v('7 + 3 = 10')+', better than '+ch8_v('11')+'. So '+ch8_.D+' changes from '+ch8_v('11 E')+' to '+ch8_v('10 A')+'. This is why you never stop early: a cost may still fall until its router joins.'},
  {t:'Draw the tree from the letters',press:'6',show:'col:Added',p:'Each letter says which router comes just before. '+ch8_.D+' has '+ch8_.A+', '+ch8_.A+' has '+ch8_.B+', '+ch8_.B+' has '+ch8_.C+': draw those three links. '+ch8_.E+' has '+ch8_.F+', and '+ch8_.F+' and '+ch8_.G+' have '+ch8_.C+'. Six links for seven routers, and the tree is done.'}]),
 b:ch8_h('dijc'),after:'ch8_dijc',
 key:'Another root: start from its own links, then the same two moves. A tie keeps the old letter.'},

{id:'dijkstra-why',s:4,t:'Link state',h:'Why the smallest may join, and no other',
 idea:ch8_ps('A router that joins the tree is never looked at again, which is why its column stays empty from then on. How can '+ch8_.A+' be sure that no cheaper way turns up later?',
  'Go back to the moment after step 4, when five routers are in the tree and two are outside, '+ch8_.F+' at '+ch8_v('8')+' and '+ch8_.G+' at '+ch8_v('10')+'.',
  'Take '+ch8_lk('F','node:F')+'. A cheaper way to it would have to leave the tree through the only other router outside, '+ch8_.G+', and that already costs '+ch8_v('10')+'. Links never cost less than zero, so going on from there cannot bring it below '+ch8_v('8')+'. The '+ch8_v('8')+' is final.',
  'Now press '+ch8_lk('G','node:G')+' and let it join instead. '+ch8_.F+' is still outside and closer, and the way through it costs only '+ch8_v('9')+', but '+ch8_.A+' would already have fixed '+ch8_v('10')+' for good, which is wrong.',
  '<b>So the smallest cost outside is final, because every other way begins with something at least as expensive.</b>'),
 b:ch8_h('why'),after:'ch8_why',
 key:'Only the smallest cost outside the tree is safe. A larger one may still fall when a closer router joins.'},

{id:'step-dijkstra',"s":4,"t":"Check · One step of Dijkstra","h":"Do the next step","q":"<p>Only A is in the tree. The row says: B 4 A, C 9 A, D 6 A, E ∞. The other links are B – C 3, B – D 5 and D – E 2. Choose the next router, then write the new cells, like “4 A”.</p>","kind":"np-grid","a":{"rows":[[{"head":"Joins next"},{"a":"B","norm":"text","slips":{"D":{"why":"D costs 6. The smallest cost joins.","tag":"not-smallest"},"E":{"why":"E has no cost yet.","tag":"not-smallest"}}}],[{"head":"New cell of C"},{"a":"7 B","norm":"text","slips":{"9 A":{"why":"Through B it costs 4 + 3 = 7.","tag":"no-relax"},"3 B":{"why":"Add the cost of B itself.","tag":"forgot-cost-so-far"}}}],[{"head":"New cell of D"},{"a":"6 A","norm":"text","slips":{"9 B":{"why":"4 + 5 = 9 is worse than 6. The cell keeps the smaller cost.","tag":"took-larger"},"5 B":{"why":"Add the cost of B itself.","tag":"forgot-cost-so-far"}}}],[{"head":"New cell of E"},{"a":"∞","norm":"text","slips":{"8 D":{"why":"D has not joined yet, so its links are not tried.","tag":"found-not-joined"}}}]]},"why":"B has the smallest cost. Its links offer C 4 + 3 = 7, better than 9, and D 4 + 5 = 9, worse than 6. E is reached only from D, which is still outside.","hint":"Which router is cheapest outside the tree? Only its links are tried.","src":"Generated"},

{id:'predecessors',s:4,t:'Link state',h:'Read the routes backwards',
 idea:ch8_ps('The finished table gives a cost and a “from” letter for each router. The letter is the '+ch8_tm('predecessor')+', the router just before it on the best path. But a forwarding table needs the next hop, the first router on the path. How do we get it from the letters?',
  'Here is a busier network, with the last cost and letter of each router. Take '+ch8_lk('F','row:F')+': '+ch8_v('7 B')+'. It comes from '+ch8_.B+', and '+ch8_.B+' comes from '+ch8_.A+'. Reading back gives '+ch8_P('ABF')+', so the next hop is '+ch8_.B+'.',
  '<b>Follow the letters back to the root. The last router before the root is the next hop.</b> '+ch8_lk('E','row:E')+' is '+ch8_v('6 D')+', and '+ch8_.D+' comes from '+ch8_.A+', so its next hop is '+ch8_.D+'. For a direct neighbor such as '+ch8_.C+' this table repeats its name; many tables write a dash there instead.',
  'Sometimes two routers outside the tree tie for the smallest cost. Either may join first. The costs come out the same, so take them in alphabetical order.'),
 b:ch8_h('pred'),after:'ch8_pred',
 key:'The letter in the table is the previous router. Trace the letters back to the root to find the next hop.'},

{id:'map-to-table',s:4,t:'Link state',h:'From a map to a forwarding table, start to finish',
 idea:ch8_beats([
  {t:'The whole job',press:'0',show:'row:0',p:'A typical question gives you only the drawing and asks for '+ch8_.A+'’s forwarding table. Here is the busier network again, this time worked from the beginning. Row 0, '+ch8_.A+'’s own links: '+ch8_v('4 A')+' for '+ch8_.B+', '+ch8_v('5 A')+' for '+ch8_.C+', '+ch8_v('3 A')+' for '+ch8_.D+'.'},
  {t:'D joins at 3',press:'1',show:'row:1',p:ch8_.D+' has links to '+ch8_.C+' and '+ch8_.E+'. '+ch8_.C+' would cost '+ch8_v('3 + 6 = 9')+', worse than '+ch8_v('5')+'. '+ch8_.E+' costs '+ch8_v('3 + 3 = 6')+': write '+ch8_v('6 D')+'.'},
  {t:'B joins at 4',press:'2',show:'row:2',p:ch8_.B+' offers '+ch8_.C+' for '+ch8_v('4 + 2 = 6')+', worse than '+ch8_v('5')+'. It offers '+ch8_.F+' for '+ch8_v('4 + 3 = 7')+' and '+ch8_.G+' for '+ch8_v('4 + 4 = 8')+'. Both are new: '+ch8_v('7 B')+' and '+ch8_v('8 B')+'.'},
  {t:'The rest changes nothing',press:'6',show:'row:3 row:4 row:5 row:6',p:ch8_.C+' joins at '+ch8_v('5')+', '+ch8_.E+' at '+ch8_v('6')+', '+ch8_.F+' at '+ch8_v('7')+' and '+ch8_.G+' at '+ch8_v('8')+'. Check their links, as you must: '+ch8_.E+' offers '+ch8_.F+' for '+ch8_v('6 + 2 = 8')+', '+ch8_.F+' offers '+ch8_.G+' for '+ch8_v('7 + 5 = 12')+'. Nothing is cheaper.'},
  {t:'Write the forwarding table',press:'6',show:'col:Added',p:'Take the cost from the table, and follow the letters back to find the next hop. '+ch8_.B+' 4, '+ch8_.C+' 5 and '+ch8_.D+' 3 are neighbors. '+ch8_.E+' costs 6 through '+ch8_.D+'. '+ch8_.F+' costs 7 and '+ch8_.G+' costs 8, both through '+ch8_.B+'.</p><p>For the three neighbors many tables write a dash as the next hop, because the packet goes there directly.'}]),
 b:ch8_h('dijx'),after:'ch8_dijx',
 key:'Map, then Dijkstra row by row, then costs and next hops. The letters lead you back to the first router.'},

{id:'check-dijkstra',s:4,t:'Check · Dijkstra',h:'Which router joins next?',
 q:'<p>Dijkstra runs at '+ch8_N('S')+' in the network below. A has joined at 3, then R at 4. Which line describes the table now, and the next step?</p>'+ch8_pic({G:'GH',max:360}),
 o:['B is 8 from A, C is 5 from A, and C joins next','B is 7 from R, C is 5 from A, and C joins next','B is 7 from R, C is 5 from A, and B joins next','B is 3 from R, C is 2 from A, and C joins next'],a:1,
 why:'Adding A gives B = 3 + 5 = 8 and C = 3 + 2 = 5. Adding R improves B: min(8, 4 + 3) = 7. The smallest cost outside the tree is C at 5.',
 miss:{0:{why:'The update after R was skipped. When R joins, try its links too: B becomes min(8, 4 + 3) = 7.',tag:'no-relax'},2:{why:'A changed cell does not get priority. The smallest cost outside the tree joins next, and 5 is below 7.',tag:'latest-joins'},3:{why:'Those are single links. The table holds totals from S, so add the cost of the router that just joined.',tag:'link-not-total'}},
 whyNot:{0:'R’s link to B was not tried.',2:'C at 5 is smaller than B at 7.',3:'The table holds totals from S, not link costs.'},
 hint:'After R joins, try R’s links. Then look for the smallest cost outside the tree.',src:'Network of homework 3, question 2; written for this deck'},

{id:'dv-or-ls',s:4,t:'Link state',h:'The same failure, heard two ways',
 idea:ch8_ps('Break the link '+ch8_Q('A – C','edge:A,C')+' again. With distance vector it took four rounds, and for a while packets went in a loop. With link state, '+ch8_.A+' and '+ch8_.C+' each flood a new packet that says “this link is gone”, so every router corrects its map, runs Dijkstra once, and has the final costs.',
  '<b>Link state settles quickly because every router computes from the same facts, and not from a neighbor’s conclusion.</b> For the same reason a faulty router does less damage, since the others do their own calculation.',
  'It has a price, though. '+ch8_lk('Each router stores the whole map','row:Stores')+' and '+ch8_lk('runs a longer calculation','row:Work')+', and every change is flooded to everybody, while distance vector stores one line per destination and talks only to its neighbors.',
  'So a small network with simple routers can use distance vector, and a large network that must recover fast needs link state.'),
 b:ch8_h('cmp'),after:'ch8_cmp',
 key:'Distance vector is light but slow to accept bad news. Link state recovers fast but floods, stores and computes more.'},

{id:'tell-dv-ls',"s":4,"t":"Check · Distance vector or link state","h":"Who is speaking?","q":"<p>Each line fits one of the two algorithms. Which one?</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"“I can reach N at cost 6.”"},{"a":"distance vector","norm":"text","sel":["distance vector","link state"]}],[{"head":"“I am K. My links go to L and M. Pass this on.”"},{"a":"link state","norm":"text","sel":["distance vector","link state"]}],[{"head":"Every router ends with the same map"},{"a":"link state","norm":"text","sel":["distance vector","link state"]}],[{"head":"A router knows the cost, but not the route behind its neighbor"},{"a":"distance vector","norm":"text","sel":["distance vector","link state"]}],[{"head":"Old news can travel in a circle"},{"a":"distance vector","norm":"text","sel":["distance vector","link state"]}],[{"head":"Each router works out the whole tree itself"},{"a":"link state","norm":"text","sel":["distance vector","link state"]}]]},"why":"Distance vector tells the neighbors a conclusion about everyone. Link state tells everyone the facts about the neighbors.","hint":"Is it a conclusion or a fact? Does it go to neighbors or to everyone?","src":"Generated"},

{id:'check-dv-ls',s:4,t:'Check · Two algorithms',h:'Whose message is it?',
 q:'<p>A router in a network of 40 routers receives this message: “I am router K. My links: L, cost 4; M, cost 1.” It has never heard of K. Which algorithm is running, and what does the router do with the message?</p>',
 o:['Distance vector; it adds its link cost to 4 and 1','Distance vector; it drops the message, as K is no neighbor','Link state; it keeps the message, as K is no neighbor','Link state; it stores the message and sends it on'],a:3,
 why:'The message lists only K’s own links, so it is a link-state packet. Such packets reach every router by flooding: store it, then send it out of every link except the one it came by.',
 miss:{0:{why:'A distance vector lists a cost for every destination, not just the sender’s links. This message has only two links, and it came from far away.',tag:'lsp-vs-vector'},1:{why:'A distance vector would come from a neighbor, so a message from an unknown router is a sign of flooding.',tag:'lsp-vs-vector'},2:{why:'If every router kept packets to itself, most routers would never get them. A new packet must be passed on.',tag:'no-flooding'}},
 whyNot:{0:'A vector has a cost for every destination.',1:'Vectors only come from neighbors, so this is not one.',2:'A new packet must be passed on.'},
 hint:'Does the message list everything K can reach, or only what K is connected to?',src:'Ch8 Part 1, slides 21 to 23; written for this deck'},

/* ===================== 5 Path vector ===================== */
{id:'path-vector',s:5,t:'Path vector',h:'When the cheapest route is not allowed',
 idea:ch8_ps('So far the smallest cost always won. Now suppose router '+ch8_.C+' belongs to a company, and its rival '+ch8_.E+' does not want its packets to pass there. A vector that says “'+ch8_.A+', cost 3” cannot help '+ch8_.E+', because the number does not say who carries the packet.',
  'So send the route itself. In '+ch8_tm('path-vector routing')+' each entry is the list of routers on the way. At power-on '+ch8_lk('B’s column','col:B')+' has three paths: '+ch8_Q('B, A','cell:A,B')+' to its neighbor '+ch8_.A+', '+ch8_Q('B, C','cell:C,B')+' to its neighbor '+ch8_.C+', and just '+ch8_Q('B','cell:B,B')+' to itself. An empty cell means “no path yet”.',
  'This network has no link costs, so each router decides for itself what makes one path better than another. A common choice is the path with the fewest nodes.',
  '<b>A path vector lets a router see who is on the way, and refuse.</b> Such a rule is called a '+ch8_tm('policy')+'.'),
 b:ch8_h('pv'),after:'ch8_pv',
 key:'A path vector carries the whole path to each destination, so a router can judge who is on it.'},

{id:'pv-update',s:5,t:'Path vector',h:'Put yourself in front, unless you are already there',
 idea:ch8_ps('Path vectors are exchanged like distance vectors, with neighbors, again and again. Take '+ch8_lk('B’s vector arriving at C','col:B')+'. '+ch8_.B+' offers '+ch8_Q('B, A','row:A')+' as a path to '+ch8_.A+'. To use it, '+ch8_.C+' puts itself in front and gets '+ch8_Q('C, B, A','row:A')+', so its empty cell for '+ch8_.A+' is filled. <b>Adding a cost has become adding a name.</b>',
  ch8_.B+' also offers its path to '+ch8_.C+' itself, '+ch8_Q('B, C','row:C')+'. '+ch8_.C+' finds its own name on it, and following it would only bring the packet back, so '+ch8_.C+' drops it. <b>A router never accepts a path that already contains it</b>, and this one test rules out every loop, whether it has two routers, three or ten.',
  'When '+ch8_.D+'’s vector arrives, nothing changes, because its paths are no shorter than the ones '+ch8_.C+' already has.',
  'The textbook writes this as a formula: the path from x to y becomes the best of two paths, the one x already has, and x followed by the path its neighbor v sent. "Followed by" means that x is put in front, and "best" means that the policy decides first and the fewest nodes second.'),
 b:ch8_h('pvu'),after:'ch8_pvu',
 key:'Add your own name to the front of the neighbor’s path. If your name is already in it, drop it: that is a loop.'},

{id:'pv-policy',s:5,t:'Path vector',h:'The same network under three policies',
 idea:ch8_ps('Now give '+ch8_.E+' its wish. Its path to '+ch8_.A+' can go by '+ch8_Q('E, C, B, A','edge:C,E edge:B,C edge:A,B')+' or by '+ch8_Q('E, D, B, A','edge:D,E edge:B,D edge:A,B')+', and both have four nodes. As long as no policy forbids one of them, '+ch8_.E+' keeps the first it heard.',
  'Choose '+ch8_lk('“Never through C”','pol')+', and every path with '+ch8_.C+' in the middle is refused. '+ch8_.E+' still reaches '+ch8_.A+' and '+ch8_.B+' through '+ch8_.D+'. It can also still talk to '+ch8_.C+' itself, because the rule is about who carries traffic, not about who receives it.',
  'Then choose “Never through B”. Every way to '+ch8_.A+' passes '+ch8_.B+', so '+ch8_.E+' has no acceptable path left and the cell stays empty. <b>A policy can make a place unreachable although the cables are fine.</b>',
  'Distance vector and link state cannot express such a rule, because they only compare numbers. That makes three ways to find routes: distance vector, link state and path vector.'),
 b:ch8_h('pol'),after:'ch8_pol',
 key:'A policy is checked before length: first throw out the paths you refuse, then take the one with the fewest nodes.'},

{id:'check-path-vector',s:5,t:'Check · Path vector',h:'Three offers for one destination',
 q:'<p>Router C has no path to A. Its policy says: never use E as a middle node. Three paths to A arrive from its neighbors:</p><p>'+ch8_Q('B, D, A')+'<br>'+ch8_Q('E, A')+'<br>'+ch8_Q('D, C, B, A')+'</p><p>What does C store?</p>',
 o:['C, B, D, A','C, E, A','D, C, B, A','Nothing, since none of the offers passes'],a:0,
 why:'E, A is refused by the policy. D, C, B, A already contains C, so it is a loop. That leaves B, D, A, and C puts its own name in front.',
 miss:{1:{why:'It is the shortest, but E would be a middle node. The policy is checked before the length.',tag:'policy-after-length'},2:{why:'C is already on that path. Using it would bring the packet back to C.',tag:'loop-kept'},3:{why:'B, D, A is clean: C is not on it, and neither is E.',tag:'over-refused'}},
 whyNot:{1:'The policy refuses E as a middle node.',2:'C is already on it: a loop.',3:'B, D, A passes both tests.'},
 hint:'Two tests first: is C on the path? Is E in the middle?',src:'Ch8 Part 1, slides 30 to 32; written for this deck'},

/* ===================== 6 RIP and OSPF ===================== */
{id:'autonomous-systems',s:6,t:'RIP and OSPF',h:'Why the Internet does not run one algorithm',
 idea:ch8_ps('Which of the three runs the Internet? All of them, on two levels. One algorithm for everything would need huge tables and endless updates, and each of the Internet’s thousands of owners wants to run its own part.',
  'So the Internet is split into '+ch8_tm('autonomous systems (AS)','AS')+', each one the networks under one administration, with a 16-bit number of its own (so there can be 65,536 of them). <b>Inside an AS, every router, the border routers included, runs an intradomain protocol such as RIP or OSPF. Between ASs there is only one interdomain protocol, BGP</b>, because every AS must understand every other.',
  'The figure has four. '+ch8_lk('AS2, AS3 and AS4','as:AS2 as:AS3 as:AS4')+' have one connection each, so traffic only starts or ends there, and they are called '+ch8_tm('stub')+' ASs. '+ch8_lk('AS1','as:AS1')+' also carries traffic between the others, which makes it a '+ch8_tm('transient')+' AS. A company with two providers that refuses to carry traffic between them is '+ch8_tm('multihomed')+'.'),
 b:ch8_h('as'),after:'ch8_as',
 key:'RIP or OSPF inside an AS, BGP between ASs. Only a transient AS carries traffic for others.'},

{id:'rip-hops',s:6,t:'RIP and OSPF',h:'RIP: distance vector, counted in networks crossed',
 idea:ch8_ps(ch8_tm('RIP','RIP')+', the Routing Information Protocol, is distance vector made real, with two changes.',
  'First, a packet is sent to a network, not to a router. So a RIP table lists networks. In the figure, '+ch8_N('R1')+'’s '+ch8_lk('line for N4','span:R1')+' says: next router '+ch8_N('R2')+', cost '+ch8_v('3')+'.',
  'Second, every network costs 1. The cost is the number of networks the packet crosses from the router to the destination, counting the last one: from '+ch8_N('R1')+' that is N2, N3, N4. This is the '+ch8_tm('hop count')+'. The source’s own network is not counted, because the first router does the choosing.',
  '<b>A route may have at most '+ch8_v('15')+' hops; '+ch8_v('16')+' means unreachable.</b> That keeps the count to infinity short, and keeps RIP for small systems. The cost column is not used to forward a packet. It is there for the next update.'),
 b:ch8_h('rip'),after:'ch8_rip',
 key:'RIP cost = networks crossed from the router to the destination network. 16 is infinity.'},

{id:'rip-update',s:6,t:'RIP and OSPF',h:'A RIP message arrives: add one, then three cases',
 idea:ch8_ps('A RIP router always sends its whole table. When '+ch8_N('R2','')+'’s table reaches '+ch8_N('R1','')+', every cost in it is measured from '+ch8_N('R2','')+', so '+ch8_N('R1','')+' adds one hop to each and writes '+ch8_N('R2','')+' as the next router. (A hop is one network crossed, and 16 means that a network cannot be reached.)',
  'Then each '+ch8_lk('received route','col:Received(+1)')+' meets the '+ch8_lk('old one','col:OldR1')+'. '+ch8_N('R1','')+' keeps the old one, except in three cases.',
  '<b>1. The network is new.</b> '+ch8_lk('N4','row:N4')+' and '+ch8_lk('N5','row:N5')+' were unknown, so they are added at cost '+ch8_v('2')+'.',
  '<b>2. The received cost is lower.</b> That is not so for '+ch8_lk('N3','row:N3')+', because '+ch8_v('2')+' is no better than '+ch8_v('1')+', so the old line stays.',
  '<b>3. The next router is the same.</b> Press “N4 is lost”, and '+ch8_N('R2','')+' reports N4 at '+ch8_v('16')+'. That is worse than '+ch8_v('2')+', yet '+ch8_N('R1','')+' must accept it, because the old route came from '+ch8_N('R2','')+' too, and the one who gave you the route has just told you that it changed. Practice: “RIP tables by hand”.'),
 b:ch8_h('ripu'),after:'ch8_ripu',
 key:'Add 1 hop. Take the received route if it is new, cheaper, or from the same next router (even when worse).'},

{id:'rip-timers',s:6,t:'RIP and OSPF',h:'What if R2 just goes silent?',
 idea:ch8_ps('A router that loses power sends no bad news, so RIP has to treat silence as news, and it measures silence with timers. Follow '+ch8_N('R1','')+'’s route to N4, which it learned from '+ch8_N('R2','')+'.',
  'While all is well, '+ch8_N('R2','')+' repeats its table about '+ch8_lk('every 30 seconds','t:periodic')+'. The exact time is random, from '+ch8_v('25 s')+' to '+ch8_v('35 s')+', so that routers do not all send at once.',
  'Each message restarts the route’s '+ch8_lk('expiration timer','t:expiration')+' of '+ch8_v('180 s')+'. If '+ch8_N('R2','')+' stays silent and the timer runs out, '+ch8_N('R1','')+' sets the cost of the route to '+ch8_v('16')+', which means that it cannot be reached.',
  '<b>'+ch8_N('R1','')+' does not delete the route yet.</b> For another '+ch8_v('120 s')+', measured by the '+ch8_lk('garbage collection timer','t:garbage')+', it keeps advertising “N4, 16”, so that its neighbors learn the bad news too. Only then is the line removed.'),
 b:ch8_h('timers'),after:'ch8_timers',
 key:'One periodic timer per router (25 to 35 s). Per route: 180 s until it expires, then 120 s advertised as 16 before removal.'},

{id:'check-rip',s:6,t:'Check · RIP',h:'Which lines does R1 change?',
 q:'<p>'+ch8_N('R1','')+' receives this table from its neighbor '+ch8_N('R2','')+':</p>'+'<table class="plain ch8-qt"><tr><th>Network</th><th>R1 now has</th><th>R2 sends</th></tr><tr><td>N6</td><td>cost 4, next R3</td><td>3</td></tr><tr><td>N7</td><td>cost 2, next R2</td><td>4</td></tr><tr><td>N8</td><td>cost 5, next R3</td><td>2</td></tr></table>'+'<p>Which lines change?</p>',
 o:['Only N8, as no other route gets better','N6 and N8, as 3 and 2 are lower','N7 becomes 5 and N8 becomes 3, both by R2','N7 becomes 4 and N8 becomes 2, both by R2'],a:2,
 why:'Add one hop: 4, 5, 3. N6: 4 is not lower than 4, keep it. N7: 5 is worse, but the next router is R2 itself, so accept it. N8: 3 is lower than 5, so switch to R2.',
 miss:{0:{why:'N7 gets worse, but R1’s route to N7 goes through R2, and R2 just said it changed. R1 has to accept.',tag:'same-next-ignored'},1:{why:'That compares before adding the hop. R1 reaches N6 through R2 at 3 + 1 = 4, which is no better.',tag:'forgot-hop'},3:{why:'Right lines, but the costs are R2’s own. R1 is one hop further away.',tag:'forgot-hop'}},
 whyNot:{0:'A worse cost from the same next router must be accepted.',1:'After adding a hop, N6 is 4, no better.',3:'Add one hop to each received cost.'},
 hint:'Add one hop first. Then ask for each line: new, lower, or same next router?',src:'Ch8 Part 2, slides 8 and 9; written for this deck'},

{id:'rip-count-timers',s:6,t:'RIP and OSPF',h:'How many timers is this router running?',
 idea:ch8_ps('Exams like to describe a routing table and ask how many timers are running. You can count them from what each timer is for.',
  'The periodic timer belongs to the router and not to a route, so there is always exactly one. Each valid route has its own expiration timer, because each one must notice silence by itself. A route that expired less than 120 s ago has a garbage-collection timer instead. A route that expired longer ago has been removed, so it has no timer at all.',
  'Say a table had 8 routes, of which 5 are valid and 3 expired 30, 90 and 150 s ago. The one at 150 s is already gone, so the router runs 1 periodic, 5 expiration and 2 garbage-collection timers, <b>which is 8 timers in all.</b>',
  'Questions also ask how the messages travel. RIP uses UDP with port 520, a simple service that does not check whether data arrives. That does little harm, because the next message comes about half a minute later. A router sends one message out of each interface, with the address of that interface as the source, so a router with two interfaces sends two messages with two different sources and destinations.'),
 b:'<table class="plain"><tr><th>Route</th><th>Its timer</th></tr><tr><td>5 valid routes</td><td>5 expiration timers</td></tr><tr><td>expired 30 s ago</td><td>garbage collection</td></tr><tr><td>expired 90 s ago</td><td>garbage collection</td></tr><tr><td>expired 150 s ago</td><td>none, it was removed</td></tr><tr><td>the router itself</td><td>1 periodic timer</td></tr></table>',
 key:'One periodic timer per router, one expiration timer per valid route, one garbage timer per route that expired less than 120 s ago.'},

{id:'ospf-cost',s:6,t:'RIP and OSPF',h:'OSPF: the same road, with real costs',
 idea:ch8_ps('RIP thinks a fast fiber and an old slow line are equal: one hop each. '+ch8_tm('OSPF','OSPF')+', Open Shortest Path First, gives every network a cost of its own, from its throughput, delay or reliability. The cost can even differ by the type of service a packet asks for.',
  'Here are the same routers and networks as in the RIP example, now with costs. From '+ch8_N('R1')+' to N4 the packet crosses '+ch8_lk('N2, N3 and N4','node:N2 node:N3 node:N4')+':',
  ch8_disp(ch8_f('5 + 3 + 4 = 12','span:R1')),
  'N1 is not counted: '+ch8_N('R1')+' is already past it. Compare '+ch8_lk('the table','row:N4')+' with RIP’s. The next routers are the same; only the costs changed.',
  '<b>OSPF is link state.</b> Each router floods its links, builds the <span class="tm" data-t="LSDB">LSDB</span> and runs Dijkstra. So a broken router harms less than in RIP, where its errors are passed on from table to table.'),
 b:ch8_h('ospf'),after:'ch8_ospf',
 key:'OSPF cost = sum of the costs of the networks crossed, from the first router to the destination network.'},

{id:'ospf-areas',s:6,t:'RIP and OSPF',h:'One link changes: who has to hear about it?',
 idea:ch8_ps('In link state every change is flooded to every router, and in a large AS that is too much traffic. So OSPF cuts the AS into '+ch8_tm('areas','area')+', and an LSP is flooded only inside its own area. One area, the backbone (area 0), joins the others, and a router that stands between two areas is an '+ch8_lk('area border router','abr')+'.',
  'Follow one change with the buttons. A link in '+ch8_lk('area 1','a1')+' changes, and the two routers on it flood a '+ch8_lk('router link','row:Routerlink')+', which says “here are my links now”. A LAN that several routers share is only a network and cannot send messages, so one router on it speaks for it with a '+ch8_lk('network link','row:Networklink')+': “these routers are on this LAN”.',
  'At the edge of area 1 the border router does not repeat all this. It sends one '+ch8_lk('summary link','row:Summarylinktonetwork')+' into the backbone, “this network, at this cost”, and the next border router does the same for area 2.',
  '<b>So area 1 keeps its map inside, and the backbone learns only what can be reached and at what cost.</b> News from other ASs enters at the '+ch8_lk('AS boundary router','asbr')+', the one with a link out of this AS.'),
 b:ch8_h('areas'),after:'ch8_areas',
 key:'LSPs are flooded within one area. Area border routers pass only summaries through the backbone, area 0.'},

{id:'ospf-adverts',s:6,t:'RIP and OSPF',h:'OSPF’s five advertisements, by who writes them',
 idea:ch8_ps('OSPF has five kinds of advertisement, and their names say what they describe. You can keep them apart if you ask who writes each one, because every router describes only what it knows best.',
  'Two of them stay inside an area. Any router can write a router link, which lists its own links. For a LAN with several routers on it, which is called a transient network, one of those routers writes a network link that lists them all.',
  'One of them crosses between areas. The area border router stands in both, so it writes a summary link to a network, which gives the network and its cost but no details.',
  'The last two are about the world outside, and here the AS boundary router is the one who knows. The summary link to the AS boundary router tells the others how to reach the way out, and an external link announces one network outside the AS.',
  '<b>Inside an area you get details, between areas you get summaries, and from outside you get single networks.</b>'),
 b:'<table class="plain"><tr><th>Advertisement</th><th>Written by</th><th>Says</th></tr><tr><td>Router link</td><td>any router</td><td>my links and their costs</td></tr><tr><td>Network link</td><td>one router of a LAN</td><td>the routers on this LAN</td></tr><tr><td>Summary link to network</td><td>area border router</td><td>a network in another area, and its cost</td></tr><tr><td>Summary link to AS boundary router</td><td>AS boundary router</td><td>the way out of the AS</td></tr><tr><td>External link</td><td>AS boundary router</td><td>one network outside the AS</td></tr></table>',
 key:'Router and network links stay in the area, summaries cross areas, external links bring in networks from outside.'},

{id:'ospf-messages',s:6,t:'RIP and OSPF',h:'A new router joins and asks for the map',
 idea:ch8_beats([
  {t:'Hello',press:'Hello',show:'m:1',p:'A router is switched on in a running network. '+ch8_lk('Its database','db')+' is empty, and without the map it cannot calculate a route. It begins by introducing itself: “I am here, and these are the neighbors I know.”'},
  {t:'Database description',press:'Description',show:'db',p:'The neighbor has the whole LSDB. It does not send everything at once, but first an outline: which entries exist.'},
  {t:'Link-state request',press:'Request',show:'db',p:'The new router compares the outline with what it has, and asks for the entries it is missing. Here that is all seven.'},
  {t:'Link-state update',press:'Update',show:'m:4',p:'Now come the entries themselves, and the map is complete. Every advertisement of the last slide travels in this one kind of message, and one message can mix several kinds.'},
  {t:'Acknowledgment',press:'Acknowledgment',show:'m:5',p:'“Received.” OSPF messages go straight into IP datagrams, with no UDP or TCP, so <b>nobody below OSPF guarantees delivery.</b> That is why OSPF sends its own acknowledgment. Every datagram also carries a number for what is inside it. Here it is '+ch8_v('89')+', OSPF.'}]),
 b:ch8_h('join'),after:'ch8_join',
 key:'Hello, description, request, update, acknowledgment. OSPF runs directly on IP, protocol number 89.'},

{id:'check-ospf',s:6,t:'Check · OSPF',h:'RIP and OSPF on one network',
 q:'<p>In the AS below, what cost does each protocol give '+ch8_N('R3','')+' for network N1?</p>'+ch8_pic({show:'chain',max:480,costs:[4,5,3,4]}),
 o:['RIP 2, OSPF 8','RIP 3, OSPF 12','RIP 4, OSPF 16','RIP 3, OSPF 8'],a:1,
 why:'From R3 the packet crosses N3, N2 and N1. That is three hops for RIP, and 3 + 5 + 4 = 12 for OSPF. N4 is behind R3 and is not crossed.',
 miss:{0:{why:'That leaves out N1, the destination network. It is crossed too, so it counts: one more hop, and 4 more cost.',tag:'last-net-missed'},2:{why:'That also counts N4, which the packet never crosses on the way to N1.',tag:'extra-net'},3:{why:'The hops are right. The OSPF sum left out N1’s own cost, 4.',tag:'last-net-missed'}},
 whyNot:{0:'N1 itself is crossed and counts.',2:'N4 is not on the way.',3:'The OSPF sum left out N1’s cost.'},
 hint:'List the networks the packet crosses from R3, including the last one.',src:'Same network as Ch8 Part 2, slide 12; written for this deck'},

/* ===================== 7 BGP ===================== */
{id:'ebgp',s:7,t:'BGP',h:'At the border, two routers tell each other what lies behind them',
 idea:ch8_ps('RIP and OSPF stop at the edge of the AS, so '+ch8_N('R5')+' knows N8 and N9 and nothing else in the world. The only one who can tell it about the rest is its neighbor across the border.',
  'They talk with '+ch8_tm('BGP','BGP')+', the Border Gateway Protocol, which is path vector where the names on the path are ASs. Each pair of border routers opens a TCP connection, on port '+ch8_v('179')+', and keeps it open, which is called a '+ch8_tm('session')+'. BGP uses TCP because its updates must all arrive, complete and in order.',
  'Between two ASs the session is called '+ch8_lk(ch8_tm('external BGP (eBGP)','eBGP'),'ebgp')+', and there are three of them here. In '+ch8_lk('message 1','row:1')+', '+ch8_N('R1')+' tells '+ch8_N('R5')+' that N1 to N4 are reached through it, with the path AS1.',
  '<b>But that is not enough yet.</b> '+ch8_N('R5')+' still knows nothing of AS3 and AS4, and '+ch8_N('R3')+', which has no border, has heard nothing at all.'),
 b:ch8_h('ebgp'),after:'ch8_ebgp',
 key:'eBGP: a TCP session (port 179) between border routers of two ASs. Each announces its networks with their AS path.'},

{id:'ibgp',s:7,t:'BGP',h:'Inside the AS, the news must reach every router',
 idea:ch8_ps('So the routers of one AS also run BGP with each other. This is '+ch8_lk(ch8_tm('internal BGP (iBGP)','iBGP'),'ibgp')+'. Every pair has its own session. Each of '+ch8_s('n','n routers')+' routers pairs with '+ch8_f('n − 1')+' others, and that counts every pair twice, so there are '+ch8_f('n × (n − 1) / 2')+' sessions: '+ch8_v('6')+' in AS1, '+ch8_v('3')+' in AS3, none in an AS with one router. A session is a TCP connection, so the pair needs no direct cable.',
  'Follow one piece of news: N10 to N12 are in AS3. '+ch8_N('R6')+' tells '+ch8_N('R2')+' over the border. '+ch8_N('R2')+' stores the path with its own AS in front, '+ch8_lk('AS1, AS3','row:R2')+', and tells the other routers of AS1. Then '+ch8_N('R1')+' tells '+ch8_N('R5')+', who stores '+ch8_lk('AS2, AS1, AS3','row:R5')+'.',
  '<b>The path grows only when the news enters another AS.</b>',
  'So eBGP brings the news in, and iBGP hands it around. A border router runs three protocols: RIP or OSPF, eBGP and iBGP. The others run two.'),
 b:ch8_h('ibgp'),after:'ch8_ibgp',
 key:'iBGP: one session between every pair of routers in the AS, '+ch8_f('n(n − 1) / 2')+' in all.'},

{id:'path-tables',s:7,t:'BGP',h:'When the news has settled: the path tables',
 idea:ch8_ps('Every other network travels the same way, until each router holds a '+ch8_tm('path table')+' with one line for each group of foreign networks. A line gives the next router and the AS path.',
  'Read the table of '+ch8_N('R5')+'. All its lines begin with AS2, its own AS, and all leave through '+ch8_N('R1')+', because that is its only exit. To '+ch8_lk('N13 to N15','row:N13,N14,N15')+' the path is '+ch8_Q('AS2, AS1, AS4','row:N13,N14,N15')+'.',
  'Now pick '+ch8_N('R3')+', which has no border at all and yet knows every foreign network. Its next router is the first step and not the border router, so for N8 and N9 it writes '+ch8_N('R2')+', although '+ch8_N('R1')+' is the one with the link to AS2.',
  '<b>To write such a table, list the ASs on the way with your own first, and then ask which neighbor is the first step.</b> Practice: “Four autonomous systems and their BGP”.'),
 b:ch8_h('paths'),after:'ch8_paths',
 key:'A line of a path table: foreign networks, next router, AS path with your own AS in front.'},

{id:'bgp-aggregate',s:7,t:'BGP',h:'Four blocks, one line in the path table',
 idea:ch8_ps('Path tables stay short because networks that share a path share a line. BGP can go one step further and announce such networks as a single block, which is the '+ch8_tm('address aggregation')+' of Chapter 7.',
  'Say an AS owns the four /24 blocks from 200.10.16.0 to 200.10.19.0, all reached by the same path. Four blocks are 2 to the power 2, so two bits of the prefix are no longer needed to tell them apart, and the prefix becomes 24 − 2 = 22.',
  'To be sure, look at the third byte. 16, 17, 18 and 19 differ only in their last two bits, so all four blocks share their first 22 bits, and one line, 200.10.16.0/22, covers them.',
  '<b>This works only because the first block starts at 16, which is a multiple of 4, the number of blocks.</b> Four blocks from 17 to 20 could not be joined, because their first 22 bits are not all the same.'),
 b:'<table class="plain"><tr><th>Block</th><th>Third byte in bits</th></tr><tr><td>200.10.16.0/24</td><td>000100 00</td></tr><tr><td>200.10.17.0/24</td><td>000100 01</td></tr><tr><td>200.10.18.0/24</td><td>000100 10</td></tr><tr><td>200.10.19.0/24</td><td>000100 11</td></tr><tr><td>200.10.16.0/22</td><td>000100 is shared</td></tr></table>',
 key:'Four equal neighbours that start at a multiple of 4 become one block with a prefix 2 bits shorter.'},

{id:'bgp-inject',s:7,t:'BGP',h:'From path tables to forwarding tables',
 idea:ch8_ps('Now send a packet from '+ch8_N('R7')+' to N14. It is never forwarded with a path table, because BGP’s routes are first copied into the forwarding table that RIP or OSPF has already built. How many lines that takes depends on the kind of AS.',
  '<b>A stub AS needs only one line.</b> Everything outside AS3 is reached through '+ch8_N('R6')+', so '+ch8_N('R7')+' gets a '+ch8_tm('default route')+' to it, for every destination without a line of its own. The tables write it as '+ch8_v('0','row:0')+', a prefix of length 0, which every address matches. '+ch8_N('R6')+'’s own default is '+ch8_N('R2')+'.',
  '<b>A transient AS needs them all</b>, because '+ch8_N('R2')+' has a different way out for each foreign AS: '+ch8_lk('N8 by R1, N10 by R6, N14 by R3','row:N8,N9 row:N10,N11,N12 row:N13,N14,N15')+'. The door to AS4 is '+ch8_N('R4')+', and '+ch8_N('R2')+' can reach it through '+ch8_N('R1')+' or '+ch8_N('R3')+' in the same number of hops. RIP chose '+ch8_N('R3')+', and the forwarding table follows RIP, even though the path table names '+ch8_N('R1')+'.',
  'Each new line also needs a cost, but a path table has none, so the router writes the cost to reach the first foreign AS. Here that is counted in hops: '+ch8_N('R2')+' needs '+ch8_v('2')+' to reach '+ch8_N('R4')+'’s network N4 and one more to cross into AS4, so '+ch8_v('2 + 1 = 3')+'.'),
 b:ch8_h('inj'),after:'ch8_inj',
 key:'BGP results are copied into the forwarding tables: one default route in a stub AS, every foreign network in a transient AS.'},

{id:'bgp-choice',s:7,t:'BGP',h:'Three ways to the same place: which one does BGP take?',
 idea:ch8_ps('AS1 hears three routes to a network in AS5 and can use only one. Between companies the shortest is not always the one you want, so BGP looks at more than length. A route carries '+ch8_tm('attributes')+', such as the AS path and the next hop, and the administrator of AS1 adds one more, '+ch8_tm('LOCAL-PREF')+', a number that says how much AS1 likes the route.',
  'The tests run in a fixed order. First a path that lists AS1 itself is dropped, because it is a loop. Then <b>the highest LOCAL-PREF wins, and only a tie is decided by the shortest AS path.</b>',
  'That is why '+ch8_lk('the route through AS2','row:AS2,AS6,AS5')+' wins with '+ch8_v('400')+', although '+ch8_lk('the one through AS4','row:AS4,AS5')+' is shorter. The administrator does not trust AS4.',
  'If these tie too, and two links lead to the same neighbor AS, the neighbor can ask for one of them with a '+ch8_tm('MULT-EXIT-DISC')+', a number where the lowest wins. It is optional, and it is not passed on to further ASs.'),
 b:ch8_h('choice'),after:'ch8_choice',
 key:'BGP order: drop loops, highest LOCAL-PREF, then shortest AS path. Policy comes before length.'},

{id:'bgp-messages',s:7,t:'BGP',h:'What BGP routers say to each other',
 idea:ch8_ps('BGP has four messages, and three of them only look after the session. Open starts it, keepalive shows from time to time that it still lives, and notification closes it when something goes wrong.',
  'The fourth one, update, does the real work, because it announces a route together with its attributes. The routers must agree on how to treat an attribute that one of them does not know, so each attribute carries flag bits.',
  'O means optional, so a router that does not know the attribute may ignore it, as with MULT-EXIT-DISC. T means transitive, so it must be passed on to the next AS, as the AS path is. E means extended, which only says that its length field has 2 bytes instead of 1.',
  '<b>So open, keepalive and notification are about the session, and update is about routes.</b>'),
 b:'<table class="plain"><tr><th>Message</th><th>What it does</th></tr><tr><td>Open</td><td>starts the session</td></tr><tr><td>Keepalive</td><td>shows that the session still lives</td></tr><tr><td>Update</td><td>announces a route with its attributes</td></tr><tr><td>Notification</td><td>reports an error and closes the session</td></tr></table>',
 key:'Open, keepalive, update, notification. Only update carries routes, and its attributes carry the flags O, T and E.'},

{id:'three-protocols',s:7,t:'BGP',h:'Three routers speak about the same network',
 idea:ch8_ps('Listen to three messages about network N4, one per protocol. From the words alone you can tell who is speaking.',
  '<b>“I reach N4 in 2 hops.”</b> A conclusion, sent to a neighbor: '+ch8_lk('RIP','col:RIP')+'. The listener can only add one and believe it.',
  '<b>“I am R3. I am attached to N4, at cost 4.”</b> A fact about the speaker’s own links, flooded through the area: '+ch8_lk('OSPF','col:OSPF')+'. The listener puts it on the map and does its own calculation.',
  '<b>“N4, by AS3 then AS1, next router R6.”</b> A whole path, with names: '+ch8_lk('BGP','col:BGP')+'. The listener can look for itself on it, and it can refuse it.',
  'The rest of each column follows from that one choice. If you can say what is sent and to whom, you can rebuild the table.'),
 b:ch8_h('three'),after:'ch8_three',
 key:'RIP sends distances to neighbors, OSPF sends its own links to its area, BGP sends AS paths over TCP sessions.'},

{id:'tell-protocols',"s":7,"t":"Check · RIP, OSPF or BGP","h":"Which protocol does this?","q":"<p>Each line fits one protocol.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"A cost of 16 means: not reachable"},{"a":"RIP","norm":"text","sel":["RIP","OSPF","BGP"]}],[{"head":"A router floods its own links through its area"},{"a":"OSPF","norm":"text","sel":["RIP","OSPF","BGP"]}],[{"head":"A route that names my own AS is refused"},{"a":"BGP","norm":"text","sel":["RIP","OSPF","BGP"]}],[{"head":"The whole table goes to the neighbors every 30 seconds"},{"a":"RIP","norm":"text","sel":["RIP","OSPF","BGP"]}],[{"head":"A longer way may win, because the administrator prefers it"},{"a":"BGP","norm":"text","sel":["RIP","OSPF","BGP"]}],[{"head":"Each router runs Dijkstra on a shared map"},{"a":"OSPF","norm":"text","sel":["RIP","OSPF","BGP"]}]]},"why":"RIP sends distances in hops to its neighbors. OSPF floods its own links inside the AS. BGP sends whole AS paths between ASs, and policy comes before length.","hint":"What is sent: a distance, the own links, or a path with names?","src":"Generated"},

{id:'check-bgp',s:7,t:'Check · BGP',h:'Who runs what?',
 q:'<p>The internet below runs RIP inside every AS. Which statement about its routers is right?</p>'+ch8_pic({show:'internet',max:430}),
 o:['R3 runs RIP only, since no other AS is attached to it','R6 runs RIP and eBGP, and R7 learns of N1 from R6 by RIP','R8 adds one line for every network outside AS3','R5 runs no iBGP session, since it is the only router in AS2'],a:3,
 why:'An iBGP session joins two routers of the same AS. AS2 has one router, so it can have none. R5 still runs RIP and eBGP.',
 miss:{0:{why:'R3 must also learn about AS2, AS3 and AS4. That news comes to it by iBGP.',tag:'nonborder-no-bgp'},1:{why:'News from outside is handed around inside an AS by iBGP. R6, a border router in an AS of three, runs RIP, eBGP and iBGP.',tag:'ibgp-missed'},2:{why:'AS3 is a stub. One default route to R6 covers every outside network.',tag:'stub-full-table'}},
 whyNot:{0:'R3 also runs iBGP.',1:'R6 also runs iBGP, which carries the news to R7.',2:'A stub AS needs only a default route.'},
 hint:'An iBGP session needs two ends in the same AS.',src:'Same internet as Ch8 Part 2, slides 16 to 21; written for this deck'},

{id:'check-choice',s:7,t:'Check · Route choice',h:'AS7 has four offers',
 q:'<p>A router in AS7 has four routes to the same network. Which one does BGP use?</p><table class="plain ch8-qt"><tr><th>Route</th><th>LOCAL-PREF</th><th>AS path</th></tr><tr><td>W</td><td>200</td><td>AS4, AS9</td></tr><tr><td>X</td><td>300</td><td>AS2, AS3, AS9</td></tr><tr><td>Y</td><td>300</td><td>AS5, AS3, AS6, AS9</td></tr><tr><td>Z</td><td>500</td><td>AS8, AS7, AS9</td></tr></table>',
 o:['Route W','Route X','Route Y','Route Z'],a:1,
 why:'Z lists AS7 itself, so it is a loop and is dropped. Of the rest, X and Y share the highest LOCAL-PREF, 300. X has the shorter AS path, three ASs against four.',
 miss:{0:{why:'W is the shortest, but path length is only compared among the routes with the highest LOCAL-PREF.',tag:'length-first'},2:{why:'Y ties with X on LOCAL-PREF. Then the shorter path wins, and that is X.',tag:'tie-longer'},3:{why:'Z has the highest LOCAL-PREF, but AS7 is already on its path. The loop test comes first.',tag:'loop-kept'}},
 whyNot:{0:'LOCAL-PREF is compared before length.',2:'X has the shorter path.',3:'AS7 is on that path: a loop.'},
 hint:'Run the tests in order: loop, LOCAL-PREF, path length.',src:'Written for this deck; method of book section 8.3.4'},

{id:'finish',s:7,t:'Finish',finish:true}
);
/* keep a node's ring on one line with the 's or the punctuation after it */
S.forEach(function(s){['idea','key','q'].forEach(function(k){if(s[k])s[k]=s[k].replace(/(<span class="nt" data-k="node"[^>]*>[^<]*<\/span>)((?:’s)?[.,;:!?)”]*)/g,function(m,a,b){return b?'<span style="white-space:nowrap">'+a+b+'</span>':m})})});
