/* ===================== MODULE 5: Controlled access and channelization ===================== */
S.push(
/* ---------- opener ---------- */
{s:5,t:'Module 5',h:'Controlled access and channelization: taking turns instead of fighting',
 idea:`<p>In module 4 every station decided <b>on its own</b> when to send. ALOHA, CSMA, CSMA/CD and CSMA/CA all accept that two stations will sometimes send together, and then spend effort detecting, avoiding or recovering from the <b>collision</b>. When traffic is heavy, a lot of the channel's time goes to frames that get destroyed.</p><p>This module takes the other road: <mark>make collisions impossible in the first place</mark>. There are two ways to do that.</p>
<div class="grid2"><div class="box"><span class="k">Controlled access</span><span>Stations get <b>permission</b> before they send. Three methods: <b>reservation</b>, <b>polling</b>, <b>token passing</b>.</span></div><div class="box"><span class="k">Channelization</span><span>The channel is <b>split ahead of time</b>, so each station has its own share. Three methods: <b>FDMA</b> (frequency), <b>TDMA</b> (time), <b>CDMA</b> (code).</span></div></div>
<p>Why care, when Chapter 4's Ethernet uses CSMA/CD? Because Chapter 4 also shows what Ethernet replaced (token-based LANs), and the reason full-duplex switched Ethernet no longer needs CSMA/CD is the same idea you meet here: if nobody can collide, you don't need a collision protocol.</p>`,
 b:`<div id="m5open"></div>`,after:'m5_open',
 key:'Random access lets collisions happen and recovers. Controlled access and channelization stop them from happening.'},

/* ---------- controlled access ---------- */
{s:5,t:'Controlled access',h:'Controlled access: nobody talks without permission',
 idea:`<p>Think of a meeting. Nobody just starts talking. Either you wrote your name on a list before the meeting, or the chair points at you, or you're holding the talking stick that goes around the table. In each case, <b>someone else agreed</b> that it's your turn before you open your mouth.</p><p>That's controlled access. The stations <b>consult one another</b> to find out who has the right to send, and <mark>a station cannot send unless the others have authorized it</mark>. The three methods differ only in how that permission is given:</p>
<div class="steps"><div><span><b>Reservation</b>: reserve a slot first, then send in it.</span></div><div><span><b>Polling</b>: a primary station decides who sends.</span></div><div><span><b>Token passing</b>: whoever holds the token sends.</span></div></div>`,
 b:`<div id="m5ana"></div>`,after:'m5_ana',
 key:'Controlled access: permission first, then sending. One station holds the right at a time.'},

/* ---------- reservation ---------- */
{s:5,t:'Reservation',h:'Reservation: book your slot before you send',
 idea:`<p><b>Purpose:</b> let stations announce in advance who needs the channel, so data frames never overlap.</p><p>Time is divided into <b>intervals</b>. Each interval starts with a <b>reservation frame</b>. With <b>n</b> stations, the reservation frame has exactly <mark>n minislots, one per station</mark>. A station that has something to send puts a 1 in its own minislot. After the reservation frame, every station that reserved sends one data frame, in order. Then the next interval starts with a new reservation frame.</p><p>The textbook figure has 5 stations, and it labels the minislots <b>5 4 3 2 1</b> from left to right, so station 1 is the <b>rightmost</b> bit. The arrow says packets move to the right, so the block furthest right went out first. Step through it.</p>`,
 b:`<div id="m5resfig"></div>`,after:'m5_resfig',
 steps:[
  {show:function(){return m5_resSvg([])},why:'Packets move to the right, so the <b>rightmost</b> block left first. Read the figure from right to left to follow time.'},
  {show:function(){return m5_resSvg([6])},why:'Interval 1 starts with reservation frame <b>0 1 1 0 1</b> under labels 5 4 3 2 1. The 1s are in minislots <b>1, 3 and 4</b>, so stations 1, 3 and 4 reserved.'},
  {show:function(){return m5_resSvg([5,4,3])},why:'Now the stations that reserved send, one data frame each: station 1, then station 3, then station 4 (reading right to left). Nobody else touches the channel, so nothing can collide.'},
  {show:function(){return m5_resSvg([2,1])},why:'Interval 2: reservation frame <b>0 0 0 0 1</b>. Only minislot 1 is set, so only station 1 sends.'},
  {show:function(){return m5_resSvg([0])},why:'Interval 3: <b>0 0 0 0 0</b>. Nobody reserved, so no data follows. Notice the reservation frame was still sent: that\'s the overhead you pay every interval, even when it\'s idle.'}
 ],
 ex:`<p>Interval 1 in the figure: frame 0 1 1 0 1, so stations 1, 3, 4 send. Interval 2: frame 0 0 0 0 1, so only station 1 sends.</p><div id="m5restc"></div>`,
 key:'n stations, n minislots. A 1 in minislot i means station i sends one frame in this interval.'},

{s:5,t:'Reservation',h:'What reservation buys you, and what it costs',
 idea:`<p>A reservation system runs in two phases, over and over. In the <b>reservation phase</b>, stations request slots (each one writes in its own minislot). In the <b>data phase</b>, only the stations that reserved transmit, in their reserved slots.</p>
<div class="grid2"><div class="box"><span class="k">Advantages</span><span>Data frames are <b>collision-free</b>, since every slot has exactly one owner. It's <b>efficient under medium to heavy load</b>, and access is <b>predictable and fair</b>: every station gets one minislot every interval.</span></div><div class="box"><span class="k">Limitations</span><span>The <b>reservation frame is overhead</b>: it takes channel time every interval, even when nobody sends (the 0 0 0 0 0 interval). A reserved slot that ends up unused <b>wastes capacity</b>. It's also <b>more complex</b> than random access.</span></div></div>
<p>Notice the trade. Random access is cheap when the channel is quiet and terrible when it's busy. Reservation is the opposite: it always pays <mark>n minislots per interval</mark>, but under load it never wastes a data frame on a collision.</p>`,
 b:`<p class="lbl">Drill · read and write reservation frames</p><div id="m5dres"></div>`,after:'m5_dres',
 key:'Reservation: collision-free data, but the reservation frame costs time every interval, busy or not.'},

/* ---------- polling ---------- */
{s:5,t:'Polling',h:'Polling: the primary runs the meeting',
 idea:`<p><b>Purpose:</b> one station acts as the referee so the others never have to compete.</p><p>One device is the <b>primary</b> (the central controller). The rest are <b>secondaries</b>. The primary <mark>determines which secondary may transmit</mark>, and the exchange works in one of two directions:</p>
<div class="grid2"><div class="box"><span class="k">Poll: the primary wants to receive</span><span>It asks each secondary in turn, "anything to send?" A secondary with nothing answers <b>NAK</b>. A secondary with data sends its <b>Data</b>, and the primary answers <b>ACK</b>.</span></div><div class="box"><span class="k">Select: the primary has data to send</span><span>It sends <b>SEL</b> to warn the secondary, waits for its <b>ACK</b> (the secondary is ready), then sends the <b>Data</b> and gets an <b>ACK</b> back.</span></div></div>
<p>The weak spot is obvious once you see it: everything goes through the primary. <b>If the primary fails, the whole system goes down.</b></p>`,
 b:`<div id="m5poll"></div>`,after:'m5_poll',
 steps:[
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll']])},why:'<b>Poll, step 1.</b> The primary asks A: do you have anything to send?'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK']])},why:'<b>Step 2.</b> A has nothing, so it answers NAK. Two frames spent, zero data moved. That\'s polling overhead.'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK'],['P','B','Poll']])},why:'<b>Step 3.</b> The primary moves on and polls B.'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK'],['P','B','Poll'],['B','P','Data']])},why:'<b>Step 4.</b> B has a frame, so it sends its Data to the primary. It only got to speak because it was asked.'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK'],['P','B','Poll'],['B','P','Data'],['P','B','ACK']])},why:'<b>Step 5.</b> The primary acknowledges with ACK. That\'s the full poll cycle.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL']])},why:'<b>Select, step 1.</b> Now the primary has data for B. It doesn\'t just fire it off. It first sends <b>SEL</b> to tell B a frame is coming.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL'],['B','P','ACK']])},why:'<b>Step 2.</b> B answers ACK: I\'m ready to receive.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL'],['B','P','ACK'],['P','B','Data']])},why:'<b>Step 3.</b> Only now does the primary send the Data.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL'],['B','P','ACK'],['P','B','Data'],['B','P','ACK']])},why:'<b>Step 4.</b> B acknowledges the data. Select costs 3 control frames for 1 data frame.'}
 ],
 key:'Poll = the primary collects data (Poll, then NAK or Data + ACK). Select = the primary delivers data (SEL, ACK, Data, ACK).'},

{s:5,t:'Polling',h:'Counting the cost of polling',
 idea:`<p>Polling is <b>collision-free</b> (only the station that was asked may speak), <b>fair and predictable</b> (everyone is polled in turn), and it <b>works well under heavy load</b>, when most polls find data.</p><p>Its costs are the flip side. Every poll and every NAK is a <b>control frame</b> that carries no data, so under light load most of the traffic is overhead. A station with something urgent has to <b>wait until it's polled</b>. And the primary is a <b>single point of failure</b>.</p>`,
 b:`<div id="m5pollp"></div><div id="m5polltc" style="margin-top:14px"></div>`,after:'m5_pollq',
 ex:`<p>The primary polls A (A has nothing), polls B (B has one frame), then selects C to deliver one frame to it. Poll A + NAK = 2 frames. Poll B + Data + ACK = 3. SEL + ACK + Data + ACK = 4. Total <b>9 frames</b>, of which only 2 carry data.</p>`,
 key:'Polling never collides, but light load means mostly Poll and NAK frames, and a dead primary stops everyone.'},

{s:5,t:'Check · reservation and polling',q:'Five stations use reservation. The reservation frame, written under the labels 5 4 3 2 1 like the textbook figure, is 0 0 1 1 0. Which stations send data in this interval?',
 o:['Stations 2 and 3','Stations 3 and 4','Stations 1, 4 and 5','All five, since every station owns a minislot'],a:0,
 why:'Line the bits up with their labels: 5→0, 4→0, 3→1, 2→1, 1→0. The 1s are in minislots <b>3 and 2</b>, so stations 2 and 3 send.',
 whyNot:{1:'That reads the bits as if the leftmost were station 1. The labels run 5 4 3 2 1, so the leftmost bit is station 5.',2:'Those are the stations with a 0. A 0 means "nothing to send".',3:'Every station owns a minislot, but only the ones that wrote a 1 get a data slot.'},
 hint:'Write the label above each bit before you read it.'},

{s:5,t:'Check · polling',q:'In a polling system, the primary has a frame to deliver to secondary B. What does the primary send first?',
 o:['A Poll frame to B','A SEL frame, then it waits for B\'s ACK','The Data frame, then it waits for B\'s ACK','Nothing, it waits for B to send a NAK'],a:1,
 why:'Delivering data to a secondary is <b>select</b>: SEL first, wait for ACK (B is ready), then Data, then ACK.',
 whyNot:{0:'Poll is for the other direction: the primary asking a secondary if it has data to send.',2:'The primary has to know B is ready to receive before it sends data. That\'s what SEL and the first ACK are for.',3:'A NAK is a secondary\'s answer to a Poll ("nothing to send"). It has nothing to do with the primary sending.'},
 hint:'Which direction is the data going: into the primary or out of it?'},

/* ---------- token passing ---------- */
{s:5,t:'Token passing',h:'Token passing: hold the stick, then talk',
 idea:`<p><b>Purpose:</b> controlled access with no referee. The permission itself travels from station to station.</p><p>The stations form a <b>logical ring</b>: each one has a <b>predecessor</b> (the station before it) and a <b>successor</b> (the station after it). A special small packet called the <b>token</b> circulates around the ring. <mark>Holding the token is the right to send.</mark> When a station gets the token and has data, it sends (for a limited time), then passes the token to its successor. A station with no data passes it on immediately.</p><p>Because the token can get stuck or vanish, the network needs <b>token management</b>:</p>
<div class="steps"><div><span><b>Limit the holding time</b>, so one station can't keep the token forever.</span></div><div><span><b>Detect a lost or destroyed token</b> (for example, its holder crashed) and create a new one.</span></div><div><span><b>Assign priorities</b> to stations and types of data.</span></div><div><span><b>Make low-priority stations release the token</b> to high-priority ones.</span></div></div>`,
 b:`<div id="m5tok"></div>`,after:'m5_tok',
 ex:`<p>Four stations A, B, C, D in a ring. The token is at A, and A has data: A sends its frame for a limited time, then releases the token to B. B has no data, so it passes the token straight to C. Only the holder ever sends.</p>`,
 key:'Token = permission. Send only while holding it, for a limited time, then pass it to your successor.'},

{s:5,t:'Token passing',h:'Four ways to wire a logical ring',
 idea:`<p>"Logical ring" means the <b>order the token follows</b>. The cables don't have to form a ring. The slides show four wirings, and the question that separates them is: <b>what happens when one link breaks?</b></p>
<div class="grid2"><div class="box"><span class="k">Physical ring</span><span>Each station is wired to the next. Simple, but <b>one broken link stops everything</b>: the token can't get past the break.</span></div><div class="box"><span class="k">Dual ring</span><span>A second, spare ring runs in the <b>reverse</b> direction. If the main ring breaks, traffic uses the spare. Used by <b>FDDI</b> and <b>CDDI</b>.</span></div><div class="box"><span class="k">Bus ring</span><span>Stations sit on a shared bus. The ring exists only in software: <b>the token carries its successor's address</b>. Used by <b>Token Bus</b>.</span></div><div class="box"><span class="k">Star ring</span><span>Every station is wired to a <b>hub</b>, and the ring runs inside it. The hub <b>bypasses a failed link</b>. Used by <b>IBM Token Ring</b>.</span></div></div>`,
 b:`<div id="m5rings"></div>`,after:'m5_rings',
 key:'Physical ring dies on one break. Dual ring (FDDI) uses the spare. Star ring (IBM Token Ring) lets the hub bypass. Bus ring (Token Bus) addresses the token to the successor.'},

/* ---------- centerpiece ---------- */
{s:5,t:'Centerpiece',h:'Same five stations, four rules for who talks',
 idea:`<p>Here are five stations on one shared line. Choose which of them have a frame ready, then run the same moment under four different rules: module 4's <b>random access</b>, and this module's <b>reservation</b>, <b>polling</b> and <b>token passing</b>. Step through each one and watch two things: <b>who is allowed to talk</b> at each moment, and what the channel spends that isn't data.</p><p>Try it with only one station ready, then with three or more. The ranking flips.</p>`,
 b:`<div id="m5who"></div>`,after:'m5_who',
 key:'Random access is free when quiet and collides when busy. Controlled access pays a fixed overhead and never collides.'},

{s:5,t:'Controlled access compared',h:'Reservation, polling and token passing side by side',
 idea:`<p>All three methods answer the same question, "who has the right to send now?", in different ways. Read the table row by row: each method's overhead is the price of its permission system, and each weak point is the part of that system that can fail.</p>
<div class="tbl"><table class="plain"><thead><tr><th>Method</th><th>Who grants the right?</th><th>Overhead</th><th>Weak point</th></tr></thead><tbody>
<tr><td><b>Reservation</b></td><td>The station itself, in its own minislot</td><td>Reservation frame every interval</td><td>Minislots used even when idle</td></tr>
<tr><td><b>Polling</b></td><td>The primary station</td><td>Poll, select, NAK and ACK frames</td><td>Primary failure stops all</td></tr>
<tr><td><b>Token passing</b></td><td>Whoever holds the token</td><td>Token circulation and management</td><td>Lost token, ring link failure</td></tr></tbody></table></div>
<p>Which of them has collisions? <mark>None, because permission comes before sending.</mark></p>`,
 b:`<div id="m5cmp"></div>`,after:'m5_cmp',
 key:'All three are collision-free. They differ in who grants permission, what it costs, and what single failure hurts them.'},

{s:5,t:'Check · which family',q:'Which of these is a random-access protocol?',
 o:['CSMA/CD','Polling','TDMA','Token passing'],a:0,
 why:'In <b>CSMA/CD</b> each station decides on its own when to send (sense, send, detect collisions). That\'s random access, from module 4.',
 whyNot:{1:'Polling is controlled access: the primary gives permission.',2:'TDMA is channelization: each station owns a time slot.',3:'Token passing is controlled access: the token is the permission.'},
 hint:'In which one can a station send without anyone, or any schedule, allowing it?'},

{s:5,t:'Why no collisions?',h:'Why collisions belong to random access only',
 idea:`<p>A <b>collision</b> happens when two stations' signals overlap on the shared medium and destroy each other. For that to happen, two stations must each decide "I'll send now" <b>without knowing what the other decided</b>. That's exactly how random access works: every station makes its own decision.</p><p>The other two families remove that independent decision:</p>
<div class="grid2"><div class="box"><span class="k">Controlled access</span><span>A station sends <b>only with permission</b>: its own reserved slot, a poll from the primary, or the token. Only one station holds the right at any moment, so two can't start together.</span></div><div class="box"><span class="k">Channelization</span><span>Each station has <b>its own band, slot or code</b>, assigned ahead of time. Stations never fight over the same share, so there's nothing to collide over.</span></div></div>
<p>So the difference isn't how clever the protocol is. It's <mark>who decides when a station sends</mark>: the station alone (collisions possible), or a permission or allocation rule (no collisions).</p>`,
 b:`<p class="lbl">Drill · which family is it?</p><div id="m5fam"></div>`,after:'m5_fam',
 key:'Collisions come from independent decisions. Permission (controlled access) or a private share (channelization) removes them.'},

/* ---------- channelization ---------- */
{s:5,t:'Channelization',h:'Channelization: split the channel ahead of time',
 idea:`<p>Imagine four pairs of people who all need to talk. You could give each pair <b>its own room</b>. You could let them use one room <b>in shifts</b>. Or you could put them all in one room at once, with each pair speaking <b>a different language</b>, so each listener tunes out the others.</p><p>Those are the three channelization methods. The available bandwidth is shared in <b>frequency</b>, <b>time</b>, or <b>code</b>:</p>
<div class="steps"><div><span><b>FDMA</b>, frequency-division multiple access: each station gets its own frequency band.</span></div><div><span><b>TDMA</b>, time-division multiple access: each station gets its own time slot.</span></div><div><span><b>CDMA</b>, code-division multiple access: each station gets its own code.</span></div></div>
<p>The difference from controlled access: nobody asks for permission frame by frame. <mark>The share is assigned in advance and belongs to the station</mark>, whether it uses it or not. The picture below is the channel as a frequency × time plane. Switch methods and silence a station to see where each one's share lives.</p>`,
 b:`<div id="m5ft"></div>`,after:'m5_ft',
 key:'FDMA splits frequency, TDMA splits time, CDMA splits by code. The share is fixed in advance.'},

{s:5,t:'FDMA',h:'FDMA: every station gets its own band',
 idea:`<p>The channel's <b>bandwidth is divided into frequency bands</b>, and each station is allocated one. <mark>The band belongs to that station all the time</mark>: it can send whenever it likes, continuously, without waiting for anyone.</p><p>In the textbook figure, stations 1, 2 and 4 send data, each in its own band, and all three bands show up on the common channel at once. Station 3 is <b>silent</b>, so its band is simply empty. Nobody else is allowed to use it.</p><p>Adjacent bands can bleed into each other, so real systems leave small <b>guard bands</b> (unused gaps) between them. You'll need those in the take-home problem.</p>`,
 b:`<div id="m5fdma"></div>`,after:'m5_fdma',
 ex:`<p>A 12 MHz channel shared by 4 stations with no guard bands: each station gets 12 ÷ 4 = <b>3 MHz</b>, all the time.</p>`,
 key:'FDMA: a band per station, owned all the time. A silent station\'s band is wasted.'},

{s:5,t:'TDMA',h:'TDMA: every station gets its own time slot',
 idea:`<p>Now the stations <b>share the channel in time</b>. Time is cut into repeating <b>frames</b>, each frame into one <b>slot</b> per station. <mark>A station sends only in its own slot</mark>, and during that slot it has the whole bandwidth.</p><p>In the figure, stations 1, 2 and 4 fill their slots and station 3 is silent, so slot 3 goes out <b>empty</b> in every frame. The slot is still reserved for station 3.</p><p>TDMA has a cost FDMA doesn't: every station must know exactly when its slot starts, so the stations need <b>precise time synchronization</b>. A station also has to <b>wait for its turn</b>, and the framing and slot management add overhead.</p>`,
 b:`<div id="m5tdma"></div><div id="m5tdmatc" style="margin-top:14px"></div>`,after:'m5_tdma',
 key:'TDMA: a slot per station in every frame, full bandwidth during it, empty if the owner is silent. Needs synchronization.'},

{s:5,t:'Check · FDMA and TDMA',q:'Four stations share a channel with TDMA. In one frame, station 3 has nothing to send. What happens to slot 3?',
 o:['It goes out empty: the slot belongs to station 3','Station 4 moves into it so no time is wasted','The other stations compete for it with CSMA','The frame shrinks to three slots'],a:0,
 why:'In channelization the share is fixed in advance. Slot 3 belongs to station 3 in every frame, so it\'s <b>wasted</b> when station 3 is silent.',
 whyNot:{1:'Nobody else may use another station\'s slot. That flexibility is what reservation offers, not TDMA.',2:'Then two stations could collide. TDMA has no contention at all.',3:'The frame length is fixed, which is what lets every station find its slot.'},
 hint:'Who owns slot 3, even when it\'s idle?'},

/* ---------- CDMA ---------- */
{s:5,t:'CDMA',h:'CDMA: everyone talks at once, in different languages',
 idea:`<p>CDMA throws away both kinds of splitting. <b>One channel occupies the whole bandwidth</b>, and <mark>all stations send at the same time</mark>. What keeps them apart is that <b>each one uses a different code</b>.</p><p>The analogy from the slides: several pairs in one room, each pair speaking a different language. An Arabic speaker hears the Arabic clearly and the other languages just blur into background. Nobody had to wait, and nobody got their own corner of the room.</p><p>In the figure, station i takes its data <b>d<sub>i</sub></b>, multiplies it by its code <b>c<sub>i</sub></b>, and sends d<sub>i</sub>·c<sub>i</sub>. The channel carries the <b>sum</b> of everything: d<sub>1</sub>·c<sub>1</sub> + d<sub>2</sub>·c<sub>2</sub> + d<sub>3</sub>·c<sub>3</sub> + d<sub>4</sub>·c<sub>4</sub>. The next three slides show what the codes are and how a receiver pulls one station back out.</p>`,
 b:`<div id="m5cdmap"></div>`,after:'m5_cdmap',
 key:'CDMA: whole band, all at once, separated by codes. The channel carries the sum of every station\'s d·c.'},

{s:5,t:'CDMA',h:'Chip sequences and the rules that make CDMA work',
 idea:`<p>Each station's code is a <b>chip sequence</b>: a list of +1s and −1s. With <b>N</b> stations, each sequence has <b>N elements</b> (N chips). Five properties do all the work:</p>
<div class="tbl"><table class="plain mono-t"><thead><tr><th>Property (N stations)</th><th>Example, N = 4</th></tr></thead><tbody>
<tr><td>N elements per sequence</td><td>[+1 +1 −1 −1]</td></tr>
<tr><td>Scalar × sequence: multiply every element</td><td>2·[+1 +1 −1 −1] = [+2 +2 −2 −2]</td></tr>
<tr><td>Sequence · itself = N</td><td>[+1 +1 −1 −1]·[+1 +1 −1 −1] = 4</td></tr>
<tr><td>Sequence · another = 0</td><td>[+1 +1 −1 −1]·[+1 +1 +1 +1] = 0</td></tr>
<tr><td>Sum of two = a sequence (add element by element)</td><td>[+1 +1 −1 −1] + [+1 +1 +1 +1] = [+2 +2 0 0]</td></tr></tbody></table></div>
<p>The "·" between two sequences is the <b>inner product</b>: multiply them element by element, then add up the results. The two middle rows are the key. A code times itself gives N, and <mark>a code times any other code gives 0</mark>. Codes with that property are called <b>orthogonal</b>.</p>`,
 b:`<div id="m5dot"></div><div id="m5dottc" style="margin-top:14px"></div>`,after:'m5_dot',
 key:'Inner product = multiply element by element, then add. Same code gives N, different codes give 0.'},

{s:5,t:'CDMA',h:'Data as numbers, and Walsh tables for the codes',
 idea:`<p>To do arithmetic with bits, CDMA turns them into numbers: <mark>bit 0 → −1, bit 1 → +1, silent → 0</mark>. A silent station contributes 0 × its code = nothing.</p><p>The codes come from a <b>Walsh table</b>, a square table whose rows are all orthogonal to each other. Each row is one station's chip sequence. You build them by doubling:</p>
<div class="steps"><div><span>Start with <b>W<sub>1</sub> = [+1]</b>.</span></div><div><span>To get <b>W<sub>2N</sub></b>, place <b>four copies of W<sub>N</sub></b> in a 2 × 2 block, and <b>complement the last one</b> (bottom right, every sign flipped).</span></div></div>
<p>Because the table only ever doubles, <b>N must be a power of 2</b>: W<sub>2</sub>, W<sub>4</sub>, W<sub>8</sub>, W<sub>16</sub>. Seven stations would need W<sub>8</sub> with one row unused.</p>`,
 b:`<div id="m5walsh"></div><p class="lbl" style="margin-top:16px">Drill · Walsh rows and inner products</p><div id="m5dwalsh"></div>`,after:'m5_walsh',
 steps:[
  {show:function(){return m5_walshHTML(1)},why:'W<sub>1</sub> is a single chip, +1. Everything else is built from it.'},
  {show:function(){return m5_walshHTML(2)},why:'W<sub>2</sub>: four copies of W<sub>1</sub>, the bottom-right one complemented to −1. Rows: [+1 +1] and [+1 −1]. Their inner product: 1 − 1 = 0.'},
  {show:function(){return m5_walshHTML(4)},why:'W<sub>4</sub>: four copies of W<sub>2</sub>, the shaded bottom-right block flipped. These four rows are the codes in the textbook example: c<sub>1</sub> = [+1 +1 +1 +1], c<sub>2</sub> = [+1 −1 +1 −1], c<sub>3</sub> = [+1 +1 −1 −1], c<sub>4</sub> = [+1 −1 −1 +1].'},
  {show:function(){return m5_walshHTML(8)},why:'W<sub>8</sub>: same rule again. Rows 5 to 8 are rows 1 to 4 of W<sub>4</sub>, followed by the same row with every sign flipped. Eight orthogonal codes of 8 chips each.'}
 ],
 key:'Bit 0 → −1, bit 1 → +1, silent → 0. W2N = [WN WN ; WN −WN], so N is a power of 2.'},

{s:5,t:'CDMA',h:'Encode by adding, decode with an inner product',
 idea:`<p><b>Encoding.</b> Every station multiplies its data value d<sub>i</sub> (−1, +1 or 0) by its code c<sub>i</sub>. The channel adds all of them: <b>channel = Σ d<sub>i</sub>·c<sub>i</sub></b>.</p><p><b>Decoding.</b> To read station i, a receiver takes the inner product of the channel with <b>c<sub>i</sub></b> and divides by N: <mark>channel · c<sub>i</sub> ÷ N = d<sub>i</sub></mark>. Then −1 means bit 0, +1 means bit 1, and 0 means the station was silent.</p><p>Why it works: channel · c<sub>i</sub> = d<sub>1</sub>(c<sub>1</sub>·c<sub>i</sub>) + d<sub>2</sub>(c<sub>2</sub>·c<sub>i</sub>) + … Every term with a different code is 0 by orthogonality. Only d<sub>i</sub>(c<sub>i</sub>·c<sub>i</sub>) = d<sub>i</sub>·N survives. Dividing by N leaves d<sub>i</sub>. Orthogonality removes the others.</p>
<p class="muted" style="font-size:14px">The textbook figure labels C<sub>2</sub> as [+1 +1 +1 −1] and d<sub>2</sub>·c<sub>2</sub> as [−1 −1 −1 +1]. That's a typo: its own channel sum [−1 −1 −3 +1] and its decoding of station 2 both use [+1 −1 +1 −1], the W<sub>4</sub> row. This lesson follows the W<sub>4</sub> codes.</p>`,
 b:`<div id="m5enc"></div>`,after:'m5_enc',
 steps:[
  {show:function(){return m5_encStep(0)},why:'The textbook example: station 1 sends bit 0, station 2 sends bit 0, station 3 is silent, station 4 sends bit 1. As numbers: d = (−1, −1, 0, +1).'},
  {show:function(){return m5_encStep(1)},why:'Each station multiplies its value by its W<sub>4</sub> code. Station 3 sends all zeros, so it adds nothing to the channel.'},
  {show:function(){return m5_encStep(2)},why:'The channel adds the four rows column by column: <b>[−1 −1 −3 +1]</b>. This one sequence carries all four stations at once.'},
  {show:function(){return m5_encStep(3)},why:'To read station 2, multiply the channel by c<sub>2</sub> = [+1 −1 +1 −1] element by element: [−1 +1 −3 −1].'},
  {show:function(){return m5_encStep(4)},why:'Add them: −1 + 1 − 3 − 1 = <b>−4</b>. Divide by N = 4: <b>−1</b>, which is <b>bit 0</b>. Station 2 is decoded, even though four stations shared the channel.'},
  {show:function(){return m5_encStep(5)},why:'Try station 3 the same way: [−1 −1 −3 +1]·[+1 +1 −1 −1] = −1 − 1 + 3 − 1 = <b>0</b>. 0 ÷ 4 = 0, so station 3 was <b>silent</b>.'}
 ],
 key:'channel = Σ dᵢ·cᵢ. To read station i: channel · cᵢ ÷ N. −1 = bit 0, +1 = bit 1, 0 = silent.'},

{s:5,t:'Centerpiece',h:'The CDMA mixer',
 idea:`<p>Set each station's bit, watch every d·c row add up into the one signal on the channel, then pick a station and pull its bit back out with the inner product. Change the other stations as much as you like: the decoded station never moves.</p><p>Then switch on the <b>broken code</b> option. It gives station 2 the mislabeled code from the textbook figure, [+1 +1 +1 −1], which is <b>not</b> orthogonal to c<sub>1</sub>. Decode again and see what happens when orthogonality is gone.</p>`,
 b:`<div id="m5mix"></div>`,after:'m5_mix',
 key:'Decoding works only because the codes are orthogonal. Break that, and other stations leak into the result.'},

{s:5,t:'Practice',h:'Your turn: decode a CDMA channel',
 idea:`<p>This is the slides' exercise E2. Four stations use the W<sub>4</sub> chips:</p><p class="mono">c<sub>1</sub> = [+1 +1 +1 +1] &nbsp; c<sub>2</sub> = [+1 −1 +1 −1]<br>c<sub>3</sub> = [+1 +1 −1 −1] &nbsp; c<sub>4</sub> = [+1 −1 −1 +1]</p><p>Station 1 sends <b>1</b>, station 2 sends <b>0</b>, station 3 is <b>silent</b>, station 4 sends <b>1</b>. What's on the channel? Then decode stations 2 and 3.</p>`,
 b:`<div id="m5e2a"></div><div id="m5e2b" style="margin-top:14px"></div><div id="m5e2c" style="margin-top:14px"></div>`,after:'m5_e2',
 key:'Turn bits into −1/+1/0 first, add d·c column by column, then inner product with the code and divide by N.'},

{s:5,t:'Practice',h:'CDMA drill',
 idea:`<p>Fresh problems every time. Some ask you to <b>encode</b> (build the channel signal from the stations' bits), others to <b>decode</b> one station from a channel you're given. Codes are rows of W<sub>4</sub> or W<sub>8</sub>, so N is 4 or 8.</p><p>Type sequences with spaces or commas, like <span class="mono">-1 -1 -3 1</span>.</p>`,
 b:`<div id="m5dcdma"></div>`,after:'m5_dcdma',
 key:'Encode: add dᵢ·cᵢ chip by chip. Decode: inner product with cᵢ, divide by N.'},

{s:5,t:'Check · CDMA decoding',q:'A receiver computes channel · c<sub>3</sub> and gets 0. What did station 3 send?',
 o:['Bit 0','Bit 1','Nothing: station 3 was silent','A collision happened, so the bit is lost'],a:2,
 why:'0 ÷ N = 0, and the value 0 stands for <b>silence</b>. Bit 0 would have given −N, which divides to −1.',
 whyNot:{0:'The trap. Bit 0 is sent as −1, so it decodes to channel·c = −N, not 0.',1:'Bit 1 is +1, so it would give +N.',3:'CDMA stations all send at once on purpose. Orthogonal codes separate them, so there\'s no collision.'},
 hint:'What number does CDMA use for bit 0?'},

{s:5,t:'Check · Walsh table size',q:'You need CDMA codes for 5 stations from a Walsh table. What is the smallest table you can use?',
 o:['W<sub>4</sub>','W<sub>5</sub>','W<sub>8</sub>','W<sub>10</sub>'],a:2,
 why:'Walsh tables only double (W<sub>2N</sub> is built from W<sub>N</sub>), so N must be a power of 2. The first one with at least 5 rows is <b>W<sub>8</sub></b>, and 3 rows go unused.',
 whyNot:{0:'W<sub>4</sub> has only 4 rows, so one station would have no code.',1:'There is no W<sub>5</sub>: 5 isn\'t a power of 2.',3:'There is no W<sub>10</sub> either, and it would be bigger than needed anyway.'},
 hint:'How is each Walsh table built from the previous one?'},

{s:5,t:'Channelization compared',h:'FDMA, TDMA and CDMA side by side',
 idea:`<p>All three let several stations share one channel without collisions. They differ in what they split, and that decides their strengths and weaknesses.</p>
<div class="tbl"><table class="plain"><thead><tr><th></th><th>FDMA</th><th>TDMA</th><th>CDMA</th></tr></thead><tbody>
<tr><td><b>Each station gets</b></td><td>Its own frequency band</td><td>Its own time slot in a repeating frame</td><td>Its own orthogonal code, same band, same time</td></tr>
<tr><td><b>Advantages</b></td><td>Simple, continuous transmission, low delay</td><td>Efficient use of bandwidth, supports many stations</td><td>All send simultaneously, higher capacity, more robust to interference and noise, flexible</td></tr>
<tr><td><b>Limitations</b></td><td>A band is wasted if idle, needs guard bands, number of users limited by bandwidth</td><td>Needs precise time synchronization, a station waits for its turn, framing overhead</td><td>More complex coding and decoding, needs code design and synchronization, more processing</td></tr></tbody></table></div>
<p class="muted" style="font-size:14px">The slides' summary page calls channelization a kind of controlled access. The module's own roadmap and exercise E1 treat it as a separate family, and so does this lesson.</p>`,
 b:`<div id="m5chm"></div>`,after:'m5_chm',
 key:'FDMA wastes idle bands, TDMA needs sync, CDMA needs code processing. None of them collide.'},

{s:5,t:'Take-home activity',h:'One channel, three ways to split it',
 idea:`<p>The slides' take-home problem. Four stations A, B, C, D share a channel with a <b>total bandwidth of 12 MHz</b> and a <b>transmission rate of 8 Mbps</b>.</p>
<div class="steps"><div><span><b>FDMA:</b> four equal bands, with a <b>0.5 MHz guard band</b> between adjacent bands.</span></div><div><span><b>TDMA:</b> one equal slot per station in a repeating <b>20 ms frame</b>, negligible guard time. 8 Mbps is the aggregate channel rate.</span></div><div><span><b>CDMA:</b> each station uses an orthogonal code of <b>8 chips</b>, at a chip rate of <b>8 Mchips/s</b>.</span></div></div>
<p>Work each part before you check. The trick in part (a) is counting the guard bands: they sit <b>between</b> adjacent bands, so 4 bands have 3 gaps.</p>`,
 b:`<div id="m5thA"></div><div id="m5thB" style="margin-top:14px"></div><div id="m5thB2" style="margin-top:14px"></div><div id="m5thC" style="margin-top:14px"></div><div id="m5thD" style="margin-top:14px"></div>`,after:'m5_take',
 key:'Guard bands sit between bands (k bands, k − 1 gaps). TDMA bits per slot = rate × slot time. CDMA data rate = chip rate ÷ chips per bit.'},

{s:5,t:'Practice',h:'Channelization numbers drill',
 idea:`<p>New numbers each time, same three skills as the take-home problem: <b>FDMA</b> usable band per station with guard bands, <b>TDMA</b> slot length and bits per slot, and <b>CDMA</b> data rate per station.</p>`,
 b:`<div id="m5dchan"></div>`,after:'m5_dchan',
 key:'FDMA: (B − (k − 1)·g) ÷ k. TDMA: frame ÷ k, then rate × slot. CDMA: chip rate ÷ code length.'},

{s:5,t:'Check · simultaneous senders',q:'In CDMA, all four stations transmit at the same time in the same band, and their signals add up on the channel. Why is that not a collision?',
 o:['Because each signal is spread with an orthogonal code, so the receiver can separate them with an inner product','Because CDMA stations take turns very quickly, so they never really overlap','Because a primary station polls them in order','Because each station uses a slightly different frequency band'],a:0,
 why:'The signals really do overlap and add. They\'re still recoverable because the codes are <b>orthogonal</b>: the inner product with c<sub>i</sub> cancels every other station to 0.',
 whyNot:{1:'Taking turns in time is TDMA.',2:'Polling is controlled access. CDMA has no primary.',3:'Separate bands is FDMA. CDMA uses the whole band for everyone.'},
 hint:'What property of the codes makes the other stations vanish when you decode?'},

{s:5,t:'Module 5 summary',h:'Module 5 in one picture',
 idea:`<p><b>Controlled access</b>: reservation, polling and token passing. Permission comes before sending, so <mark>there are no collisions</mark>. The price is overhead: a reservation frame every interval, poll and NAK frames, or token circulation and management.</p><p><b>Channelization</b>: FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's share is fixed ahead of time, so nobody competes and nothing collides, but an idle share is wasted (FDMA, TDMA) or the coding costs processing (CDMA).</p><p>Coming next: Chapter 4's Ethernet goes back to random access (CSMA/CD) on shared cables. Keep this module's question in mind there: <b>who decides when a station sends?</b> When switches give every station its own full-duplex link, the answer changes and collisions disappear, for the same reason they never happen here.</p>`,
 b:`<div id="m5sum"></div>`,after:'m5_sum',
 key:'Permission before sending (reservation, polling, token) or a private share (FDMA, TDMA, CDMA): either way, no collisions.'}
);

/* ===================== MODULE 5 WIDGETS ===================== */
var m5_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var m5_COL=['var(--accent)','var(--good)','var(--amber)','var(--bad)','var(--muted)'];
function m5_rnd(n){return Math.floor(Math.random()*n)}
function m5_pick(a){return a[m5_rnd(a.length)]}
function m5_sg(x){return x>0?'+'+x:x<0?'−'+(-x):'0'}
function m5_vec(a){return '['+a.map(m5_sg).join(' ')+']'}
function m5_parseVec(s){var m=String(s==null?'':s).replace(/[−–]/g,'-').match(/[-+]?\d+(\.\d+)?/g);return m?m.map(Number):[]}
function m5_normVec(s){return m5_parseVec(s).join(',')}
function m5_walsh(n){var W=[[1]];while(W.length<n){var k=W.length,X=[];for(var r=0;r<2*k;r++){var row=[];for(var c=0;c<2*k;c++){var v=W[r%k][c%k];row.push(r>=k&&c>=k?-v:v)}X.push(row)}W=X}return W}
function m5_dotp(a,b){var s=0;for(var j=0;j<a.length;j++)s+=a[j]*b[j];return s}
function m5_bitVal(b){return b===1?1:b===0?-1:0}
function m5_bitName(b){return b===1?'1':b===0?'0':'silent'}
function m5_meaning(v){return v===1?'bit 1':v===-1?'bit 0':v===0?'silent':'not a valid value'}
function m5_normBit(x){x=String(x).toLowerCase().replace(/[−–]/g,'-').trim();if(/sil|none|nothing|idle|no data|quiet/.test(x))return 's';if(/^(bit\s*)?1$|^\+1$|^one$/.test(x))return '1';if(/^(bit\s*)?0$|^-1$|^zero$/.test(x))return '0';return x}

/* small drill shell */
function m5_shell(host){host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';return {q:host.querySelector('[data-q]'),nb:host.querySelector('[data-new]')}}
function m5_fields(area,p){
  var h='<div class="body">'+p.text+'</div>';
  p.fields.forEach(function(f){h+='<div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:150px">'+f.label+'</label><input class="in" data-f="'+f.k+'" placeholder="'+esc(f.ph||'')+'" autocomplete="off" spellcheck="false" style="max-width:280px"></div>'});
  h+='<div class="ctl" style="margin-top:12px"><button data-a="chk">Check</button><button data-show class="ghost">Show working</button></div><div class="note" data-fb style="margin-top:12px"></div>';
  area.innerHTML=h;var fb=area.querySelector('[data-fb]');
  function read(){var o={};area.querySelectorAll('[data-f]').forEach(function(i){o[i.dataset.f]=i.value});return o}
  function chk(){var v=read(),empty=Object.keys(v).every(function(k){return !String(v[k]).trim()});if(empty){fb.innerHTML='<span class="muted">Type an answer first.</span>';return}var r=p.check(v);fb.innerHTML=r}
  area.querySelector('[data-a=chk]').onclick=chk;
  area.querySelectorAll('[data-f]').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();chk()}}});
  area.querySelector('[data-show]').onclick=function(){fb.innerHTML='<b>Working</b><br>'+p.working()};
}
function m5_V(ok){return ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> '}
function m5_num(s){var x=parseFloat(String(s).replace(/,/g,'').replace(/[−–]/g,'-'));return x}
function m5_close(x,a){return isFinite(x)&&Math.abs(x-a)<=Math.max(1e-9,Math.abs(a)*0.005)}

/* generic matcher: rows of statements, each with a select */
function m5_match(host,o){
  host.innerHTML='<div class="body">'+(o.prompt||'')+'</div>'+o.rows.map(function(r,j){return '<div class="ctl" style="margin-top:10px;align-items:center"><span style="flex:1 1 220px;font-family:var(--f-read);font-size:16px">'+r.t+'</span><select class="in" data-r="'+j+'" style="flex:0 1 200px" aria-label="'+esc(plain(r.t))+'"><option value="">Choose…</option>'+o.opts.map(function(x,k){return '<option value="'+k+'">'+x+'</option>'}).join('')+'</select><span data-m="'+j+'" style="min-width:18px"></span></div>'}).join('')+
   '<div class="ctl" style="margin-top:12px"><button data-a="chk">Check</button><button data-x class="ghost">Show answers</button></div><div class="note" data-fb style="margin-top:12px"></div>';
  var fb=host.querySelector('[data-fb]');
  function mark(show){var ok=0,blank=0;o.rows.forEach(function(r,j){var s=host.querySelector('[data-r="'+j+'"]'),m=host.querySelector('[data-m="'+j+'"]');if(show)s.value=String(r.a);var v=s.value;if(v==='')blank++;var g=v!==''&&+v===r.a;if(g)ok++;m.innerHTML=v===''?'':g?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>'});
    if(show){fb.innerHTML=o.why||'';return}
    fb.innerHTML=blank===o.rows.length?'<span class="muted">Pick an answer for each line first.</span>':ok===o.rows.length?lead(true,'All right.',o.why||''):lead(false,ok+' of '+o.rows.length+' right.','fix the ones marked ✗ and check again.')}
  host.querySelector('[data-a=chk]').onclick=function(){mark(false)};
  host.querySelector('[data-x]').onclick=function(){mark(true)};
}

/* ---------- reservation figure (textbook layout, packets move right) ---------- */
var m5_RESBLK=[{r:'00000'},{d:1},{r:'00001'},{d:4},{d:3},{d:1},{r:'01101'}];
function m5_resSvg(hi){
  var x=10,h='',ms=17;
  m5_RESBLK.forEach(function(b,j){var on=hi.indexOf(j)>=0,cls=on?'hl':'bx';
    if(b.r){h+='<g>';for(var k=0;k<5;k++){var bit=b.r[k];h+='<rect class="'+cls+'" x="'+(x+k*ms)+'" y="40" width="'+ms+'" height="40"/><text x="'+(x+k*ms+ms/2)+'" y="66" text-anchor="middle" font-size="14" class="mono"'+(bit==='1'?' font-weight="700"':'')+'>'+bit+'</text><text x="'+(x+k*ms+ms/2)+'" y="32" text-anchor="middle" font-size="12" style="fill:var(--muted)">'+(5-k)+'</text>'}h+='</g>';x+=5*ms+8}
    else{h+='<rect class="'+cls+'" x="'+x+'" y="40" width="74" height="40" rx="3"/><text x="'+(x+37)+'" y="57" text-anchor="middle" font-size="13">Data</text><text x="'+(x+37)+'" y="73" text-anchor="middle" font-size="13">station '+b.d+'</text>';x+=82}});
  return '<div class="dg"><svg viewBox="0 0 '+(x+4)+' 112" role="img" aria-label="Reservation timeline from the textbook"><text x="'+(x/2)+'" y="12" text-anchor="middle" font-size="13" style="fill:var(--muted)">Direction of packet movement →</text>'+h+'<text x="10" y="102" font-size="12" style="fill:var(--muted)">← sent last</text><text x="'+(x-4)+'" y="102" text-anchor="end" font-size="12" style="fill:var(--muted)">sent first →</text></svg></div>';
}

/* ---------- polling sequence diagram ---------- */
function m5_seqSvg(title,msgs){
  var X={P:80,A:330,B:500},y0=60,dy=36,H=y0+5*dy+10,h='';
  h+='<text x="80" y="22" text-anchor="middle" font-size="14" font-weight="700">Primary</text><text x="330" y="22" text-anchor="middle" font-size="14" font-weight="700">A</text><text x="500" y="22" text-anchor="middle" font-size="14" font-weight="700">B</text>';
  ['P','A','B'].forEach(function(k){h+='<line class="ln" x1="'+X[k]+'" y1="32" x2="'+X[k]+'" y2="'+(H-6)+'" stroke-dasharray="4 4"/>'});
  msgs.forEach(function(m,j){var a=X[m[0]],b=X[m[1]],y=y0+j*dy,last=j===msgs.length-1,dir=b>a?1:-1,st=last?'stroke:var(--accent);stroke-width:2.4':'';
    h+='<line class="ln" x1="'+a+'" y1="'+y+'" x2="'+(b-dir*8)+'" y2="'+y+'" style="'+st+'"/><polygon points="'+b+','+y+' '+(b-dir*10)+','+(y-5)+' '+(b-dir*10)+','+(y+5)+'" style="fill:'+(last?'var(--accent)':'var(--muted)')+'"/>';
    var mx=(a+b)/2;h+='<rect x="'+(mx-30)+'" y="'+(y-12)+'" width="60" height="22" rx="4" class="'+(last?'hl':'bx')+'"/><text x="'+mx+'" y="'+(y+4)+'" text-anchor="middle" font-size="13" font-weight="600">'+m[2]+'</text>'});
  return '<p class="lbl" style="margin:0 0 4px">'+title+'</p><div class="dg"><svg viewBox="0 0 580 '+H+'" role="img" aria-label="'+title+' exchange">'+h+'</svg></div>';
}

/* ---------- token ring mini sim ---------- */
function m5_tokSim(host){
  var names=['A','B','C','D'],has=[true,false,true,false],at=0,pend=false,lost=false;
  host.innerHTML='<div class="ctl"><span class="lbl">Has data:</span>'+names.map(function(n,j){return '<button class="chip" data-st="'+j+'">'+n+'</button>'}).join('')+'</div><div data-svg style="margin-top:8px"></div><div class="ctl" style="margin-top:8px"><button data-a="step">Next move →</button><button data-lose>Holder crashes</button><button data-reset class="ghost">Reset</button></div><p class="note" data-fb></p>';
  var sv=host.querySelector('[data-svg]'),fb=host.querySelector('[data-fb]');
  var P=[[280,30],[440,110],[280,190],[120,110]];
  function draw(){
    host.querySelectorAll('[data-st]').forEach(function(b){b.setAttribute('aria-pressed',has[+b.dataset.st])});
    var h='<ellipse cx="280" cy="110" rx="160" ry="80" class="ln"/>';
    [[330,36,'→'],[420,170,'↓'],[230,184,'←'],[140,50,'↑']].forEach(function(a){h+='<text x="'+a[0]+'" y="'+a[1]+'" font-size="15" style="fill:var(--muted)">'+a[2]+'</text>'});
    P.forEach(function(p,j){var me=j===at&&!lost;h+='<rect x="'+(p[0]-34)+'" y="'+(p[1]-18)+'" width="68" height="36" rx="6" class="'+(me?'hl':'bx')+'"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" font-size="15" font-weight="700">'+names[j]+(has[j]?' •':'')+'</text>'});
    if(!lost){var p=P[at];h+='<circle cx="'+(p[0]+46)+'" cy="'+(p[1]-16)+'" r="12" style="fill:var(--amber)"/><text x="'+(p[0]+46)+'" y="'+(p[1]-11)+'" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--bg)">T</text>'}
    else h+='<text x="280" y="116" text-anchor="middle" font-size="15" style="fill:var(--bad)">token lost</text>';
    sv.innerHTML='<div class="dg"><svg viewBox="0 0 560 222" role="img" aria-label="Token ring with stations A to D">'+h+'</svg></div><p class="muted" style="font-size:14px;margin:4px 0 0">• = has a frame waiting. T = the token.</p>';
  }
  host.querySelectorAll('[data-st]').forEach(function(b){b.onclick=function(){var j=+b.dataset.st;has[j]=!has[j];draw()}});
  host.querySelector('[data-a=step]').onclick=function(){
    if(lost){fb.innerHTML='Nothing happens. Nobody holds the token, so <b>nobody is allowed to send, ever</b>. Token management has to notice the silence and create a new token. Press Reset to recover.';return}
    var n=names[at],nx=names[(at+1)%4];
    if(pend){pend=false;at=(at+1)%4;fb.innerHTML='<b>'+n+'</b> is done and releases the token to its successor, <b>'+nx+'</b>.';draw();return}
    if(has[at]){has[at]=false;pend=true;fb.innerHTML='<b>'+n+'</b> holds the token and has a frame, so it sends it (for a limited holding time). Everyone else stays quiet.';draw();return}
    at=(at+1)%4;fb.innerHTML='<b>'+n+'</b> has nothing to send, so it passes the token straight to its successor, <b>'+nx+'</b>.';draw()};
  host.querySelector('[data-lose]').onclick=function(){lost=true;fb.innerHTML='The holder crashed and took the token with it. Press "Next move" and see what the others can do.';draw()};
  host.querySelector('[data-reset]').onclick=function(){has=[true,false,true,false];at=0;pend=false;lost=false;fb.innerHTML='';draw()};
  draw();
}

/* ---------- logical ring topologies ---------- */
function m5_ringsW(host){
  var topo='phys',cut=false;
  var T={phys:'Physical ring',dual:'Dual ring',bus:'Bus ring',star:'Star ring'};
  host.innerHTML='<div class="ctl" role="group" aria-label="Topology">'+Object.keys(T).map(function(k){return '<button data-t="'+k+'">'+T[k]+'</button>'}).join('')+'</div><div data-svg style="margin-top:8px"></div><div class="ctl" style="margin-top:8px"><button data-cut>Break the link between 2 and 4</button><button data-heal class="ghost">Repair</button></div><p class="note" data-fb></p>';
  var sv=host.querySelector('[data-svg]'),fb=host.querySelector('[data-fb]');
  var P={1:[150,40],2:[410,40],3:[150,170],4:[410,170]};
  function st(n){var p=P[n];return '<rect x="'+(p[0]-30)+'" y="'+(p[1]-18)+'" width="60" height="36" rx="6" class="bx"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" font-size="15" font-weight="700">'+n+'</text>'}
  function seg(x1,y1,x2,y2,broken,extra){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="ln" style="stroke-width:2;'+(broken?'stroke:var(--bad);stroke-dasharray:5 5;':'')+(extra||'')+'"/>'}
  function draw(){
    host.querySelectorAll('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===topo)});
    var h='',X='<text x="384" y="112" font-size="22" font-weight="700" style="fill:var(--bad)">✗</text>';
    if(topo==='phys'||topo==='dual'){
      h+=seg(180,40,380,40)+seg(410,58,410,152,cut)+seg(380,170,180,170)+seg(150,152,150,58);
      if(topo==='dual')h+=seg(190,52,370,52,false,'stroke:var(--accent)')+seg(424,58,424,152,cut,'stroke:var(--accent)')+seg(370,158,190,158,false,'stroke:var(--accent)')+seg(136,152,136,58,false,'stroke:var(--accent)');
      h+='<text x="280" y="30" text-anchor="middle" font-size="13" style="fill:var(--muted)">1 → 2 → 4 → 3 → 1</text>';
      if(cut)h+=X;
    }else if(topo==='bus'){
      h+='<line x1="60" y1="105" x2="500" y2="105" class="ln" style="stroke-width:4"/>';[1,2,3,4].forEach(function(n){var p=P[n];h+=seg(p[0],p[1]+(n<3?18:-18),p[0],105)});
      h+='<text x="280" y="95" text-anchor="middle" font-size="13" style="fill:var(--muted)">token to: next station\'s address</text>';
    }else{
      h+='<rect x="250" y="88" width="60" height="34" rx="6" class="hl"/><text x="280" y="110" text-anchor="middle" font-size="13" font-weight="600">hub</text>';
      [1,2,3,4].forEach(function(n){var p=P[n],br=cut&&n===3;h+=seg(p[0]+(n%2?28:-28),p[1],n%2?250:310,n<3?92:118,br)});
      if(cut)h+='<text x="196" y="140" font-size="20" font-weight="700" style="fill:var(--bad)">✗</text>';
    }
    [1,2,3,4].forEach(function(n){h+=st(n)});
    sv.innerHTML='<div class="dg"><svg viewBox="0 0 560 210" role="img" aria-label="'+T[topo]+'">'+h+'</svg></div>';
    var cb=host.querySelector('[data-cut]');cb.textContent=topo==='star'?'Break station 3\'s link to the hub':'Break the link between 2 and 4';cb.disabled=cut;host.querySelector('[data-heal]').disabled=!cut;
    var msg={phys:['Token path 1 → 2 → 4 → 3 → 1. One cable between each pair of neighbours.','The token reaches the break and can\'t go further. <b>Nobody can send</b>: one broken link stops the whole ring.'],
      dual:['A main ring plus a spare ring (accent colour) running the opposite way. FDDI and CDDI work like this.','The main ring is broken, so the stations next to the break turn traffic around onto the <b>spare reverse ring</b>. The token still reaches everyone.'],
      bus:['There is no ring of cables at all. Everyone shares one bus, and the token carries the address of its successor, so each station knows who gets it next (Token Bus).','On a bus ring there is no cable between 2 and 4 to break: their "link" is only the successor address in the token. The ring is purely logical.'],
      star:['Every station has its own cable to the hub, and the ring runs inside the hub (IBM Token Ring).','The hub notices the failed link and <b>bypasses station 3</b>. The token now goes 1 → 2 → 4 and the rest of the ring keeps working.']};
    fb.innerHTML=msg[topo][cut&&topo!=='bus'?1:0]+(cut&&topo==='bus'?' '+msg.bus[1]:'');
  }
  host.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){topo=b.dataset.t;cut=false;draw()}});
  host.querySelector('[data-cut]').onclick=function(){cut=true;draw()};
  host.querySelector('[data-heal]').onclick=function(){cut=false;draw()};
  draw();
}

/* ---------- centerpiece: who may talk now? ---------- */
var m5_MODES={rand:'Random access',res:'Reservation',poll:'Polling',tok:'Token passing'};
function m5_events(mode,has){
  var ev=[],ready=[];has.forEach(function(h,j){if(h)ready.push(j+1)});
  var L=function(a){return a.length===1?String(a[0]):a.slice(0,-1).join(', ')+' and '+a[a.length-1]};
  if(mode==='rand'){
    if(!ready.length)ev.push({k:'idle',lab:'idle',who:[],why:'Nobody has a frame, so the channel stays quiet. Random access costs nothing here.'});
    else if(ready.length===1)ev.push({k:'data',lab:'Data '+ready[0],who:ready,why:'Only station '+ready[0]+' has a frame. It just sends, with no asking and no waiting. With light traffic, random access is the cheapest option.'});
    else{ev.push({k:'coll',lab:'Data '+ready.join('+')+' ✗',who:ready,why:'Stations '+L(ready)+' each decide on their own that now is a good time. Their signals overlap on the shared line: a <b>collision</b>.'});
      ev.push({k:'idle',lab:'back off',who:ready,why:'Every frame in the collision is destroyed. Each station waits a random back-off time and tries again later (module 4). This whole stretch of channel time carried no data.'})}
  }else if(mode==='res'){
    var fr=[5,4,3,2,1].map(function(s){return has[s-1]?'1':'0'}).join('');
    ev.push({k:'ctl',lab:'R '+fr,who:ready,why:'The interval opens with the reservation frame, 5 minislots labelled 5 4 3 2 1. '+(ready.length?'Stations '+L(ready)+' each write a 1 in their own minislot: <b>'+fr.split('').join(' ')+'</b>.':'Nobody writes a 1: <b>0 0 0 0 0</b>. The frame is sent anyway.')});
    ready.forEach(function(s,j){ev.push({k:'data',lab:'Data '+s,who:[s],why:'Station '+s+' reserved, so it sends in its slot. '+(j<ready.length-1?'The next reserved station waits its turn.':'That was the last reservation, so a new interval starts.')})});
    if(!ready.length)ev.push({k:'idle',lab:'next interval',who:[],why:'No data phase. The next interval starts with another reservation frame. The 5 minislots were pure overhead.'});
  }else if(mode==='poll'){
    for(var s=1;s<=5;s++){ev.push({k:'ctl',lab:'Poll '+s,who:['P',s],why:'The primary polls station '+s+': anything to send?'});
      if(has[s-1]){ev.push({k:'data',lab:'Data '+s,who:[s],why:'Station '+s+' has a frame, so it sends it to the primary.'});ev.push({k:'ctl',lab:'ACK',who:['P'],why:'The primary acknowledges station '+s+'\'s frame.'})}
      else ev.push({k:'ctl',lab:'NAK '+s,who:[s],why:'Station '+s+' has nothing and answers NAK. Two control frames, no data.'})}
  }else{
    for(var t=1;t<=5;t++){var nx=t%5+1;
      if(has[t-1])ev.push({k:'data',lab:'Data '+t,who:[t],why:'Station '+t+' holds the token and has a frame, so it sends (for a limited holding time). Nobody else may.'});
      ev.push({k:'ctl',lab:'T '+t+'→'+nx,who:[t],tok:t,why:(has[t-1]?'Done, so station '+t:'Station '+t+' has nothing, so it')+' passes the token to its successor, station '+nx+'.'})}
  }
  return ev;
}
function m5_tally(mode,has){var ev=m5_events(mode,has),d=0,c=0,coll=0;ev.forEach(function(e){if(e.k==='data')d++;if(e.k==='ctl')c++;if(e.k==='coll')coll=e.who.length});
  var ov=mode==='rand'?'none':mode==='res'?'1 reservation frame (5 minislots)':mode==='poll'?c+' control frames':c+' token passes';
  return {d:d,ov:ov,coll:coll}}
function m5_whoW(host){
  var has=[true,false,true,true,false],mode='res',k=-1,ev=[];
  host.innerHTML='<div class="ctl" role="group" aria-label="Stations with a frame ready"><span class="lbl">Frame ready:</span>'+[1,2,3,4,5].map(function(s){return '<button class="chip" data-st="'+s+'">Station '+s+'</button>'}).join('')+'</div>'+
   '<div class="ctl" role="group" aria-label="Access rule" style="margin-top:10px"><span class="lbl">Rule:</span>'+Object.keys(m5_MODES).map(function(m){return '<button data-m="'+m+'">'+m5_MODES[m]+'</button>'}).join('')+'</div>'+
   '<div data-svg style="margin-top:10px"></div><div data-tl aria-label="Channel timeline" style="display:flex;flex-wrap:wrap;gap:6px;min-height:40px;margin-top:6px"></div>'+
   '<div class="ctl" style="margin-top:12px"><button data-a="step">Step →</button><button data-all>Run to the end</button><button data-reset class="ghost">Reset</button><span class="muted" data-n></span></div><p class="note" data-fb aria-live="polite"></p><div data-cmp></div>';
  var sv=host.querySelector('[data-svg]'),tl=host.querySelector('[data-tl]'),fb=host.querySelector('[data-fb]'),cmp=host.querySelector('[data-cmp]'),nn=host.querySelector('[data-n]');
  var SX=function(s){return 150+(s-1)*98};
  function svg(e){
    var who=e?e.who:[],h='',bad=e&&e.k==='coll';
    h+='<line x1="20" y1="112" x2="610" y2="112" class="ln" style="stroke-width:3"/><text x="606" y="132" text-anchor="end" font-size="13" style="fill:var(--muted)">shared line</text>';
    if(mode==='poll'){var pon=who.indexOf('P')>=0;h+='<rect x="18" y="26" width="84" height="46" rx="6" class="'+(pon?'hl':'bx')+'"/><text x="60" y="54" text-anchor="middle" font-size="14" font-weight="700">Primary</text><line x1="60" y1="72" x2="60" y2="112" class="ln"/>'}
    for(var s=1;s<=5;s++){var on=who.indexOf(s)>=0,x=SX(s);
      h+='<line x1="'+x+'" y1="72" x2="'+x+'" y2="112" class="ln"/><rect x="'+(x-38)+'" y="26" width="76" height="46" rx="6" class="'+(on?'hl':'bx')+'"'+(on&&bad?' style="stroke:var(--bad);fill:var(--bad-soft)"':'')+'/><text x="'+x+'" y="47" text-anchor="middle" font-size="14" font-weight="700">'+s+'</text><text x="'+x+'" y="64" text-anchor="middle" font-size="12" style="fill:var(--muted)">'+(has[s-1]?'frame ready':'nothing')+'</text>'}
    if(mode==='tok'){var ts=!e?1:e.tok?e.tok%5+1:e.who[0];var tx=SX(ts)+30;h+='<circle cx="'+tx+'" cy="24" r="12" style="fill:var(--amber)"/><text x="'+tx+'" y="29" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--bg)">T</text>'}
    if(bad)h+='<text x="'+SX(3)+'" y="150" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--bad)">collision: every frame here is lost</text>';
    else if(e)h+='<text x="'+SX(3)+'" y="150" text-anchor="middle" font-size="15" font-weight="600" style="fill:var(--accent)">'+(e.k==='data'?'on the line: data from station '+e.who[0]:e.k==='ctl'?'on the line: '+e.lab:'')+'</text>';
    sv.innerHTML='<div class="dg"><svg viewBox="0 0 620 160" role="img" aria-label="Five stations on a shared line">'+h+'</svg></div>';
  }
  function blk(e){var st=e.k==='data'?'background:var(--accent-soft);border:1px solid var(--accent)':e.k==='coll'?'background:var(--bad-soft);border:1px solid var(--bad)':e.k==='idle'?'background:transparent;border:1px dashed var(--line);color:var(--muted)':'background:var(--soft);border:1px dashed var(--muted)';
    return '<span class="mono" style="'+st+';border-radius:6px;padding:5px 9px;font-size:14px;white-space:nowrap">'+e.lab+'</span>'}
  function draw(){
    host.querySelectorAll('[data-st]').forEach(function(b){b.setAttribute('aria-pressed',has[+b.dataset.st-1])});
    host.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode)});
    svg(k>=0?ev[k]:null);
    tl.innerHTML=k<0?'<span class="muted" style="font-size:14px;align-self:center">The channel timeline fills in here, left to right.</span>':ev.slice(0,k+1).map(blk).join('');
    nn.textContent=k<0?ev.length+' events':'Event '+(k+1)+' of '+ev.length;
    var sb=host.querySelector('[data-a=step]');sb.disabled=k>=ev.length-1;host.querySelector('[data-all]').disabled=k>=ev.length-1;
    fb.innerHTML=k<0?'Press <b>Step</b> to see who is allowed to talk first under <b>'+m5_MODES[mode]+'</b>.':ev[k].why;
    if(k>=ev.length-1){var t=m5_tally(mode,has);
      fb.innerHTML+='<br><b>Result:</b> '+t.d+' data frame'+(t.d===1?'':'s')+' delivered, overhead: '+t.ov+(mode==='rand'?(t.coll?', '+t.coll+' frames lost to a collision.':', no collision this time.'):', no collisions possible.');
      var rows=Object.keys(m5_MODES).map(function(m){var x=m5_tally(m,has);return '<tr'+(m===mode?' style="font-weight:700"':'')+'><td>'+m5_MODES[m]+'</td><td>'+x.d+'</td><td>'+x.ov+'</td><td>'+(m==='rand'?(x.coll?'<span class="no-t">yes, '+x.coll+' frames lost</span>':'no (only '+(x.d?'one sender':'silence')+')'):'never')+'</td></tr>'}).join('');
      cmp.innerHTML='<p class="lbl" style="margin:12px 0 4px">Same stations, all four rules</p><div class="tbl"><table class="plain"><thead><tr><th>Rule</th><th>Data delivered</th><th>Overhead</th><th>Collision?</th></tr></thead><tbody>'+rows+'</tbody></table></div>'}
    else cmp.innerHTML='';
  }
  function rebuild(){ev=m5_events(mode,has);k=-1;draw()}
  host.querySelectorAll('[data-st]').forEach(function(b){b.onclick=function(){var s=+b.dataset.st;has[s-1]=!has[s-1];rebuild()}});
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;rebuild()}});
  host.querySelector('[data-a=step]').onclick=function(){if(k<ev.length-1){k++;draw()}};
  host.querySelector('[data-all]').onclick=function(){k=ev.length-1;draw()};
  host.querySelector('[data-reset]').onclick=function(){k=-1;draw()};
  rebuild();
}

/* ---------- family sorting drill ---------- */
var m5_FAM=[['Pure ALOHA',0,'Stations send whenever they have a frame. That\'s random access.'],['Slotted ALOHA',0,'Slots only fix when you may start, not who. Two stations can still pick the same slot, so it\'s random access.'],['CSMA',0,'Sensing first lowers the risk, but each station still decides alone. Random access.'],['CSMA/CD',0,'Each station decides alone and detects collisions afterwards. Random access.'],['CSMA/CA',0,'It avoids collisions with waiting and back-off, but each station still decides alone. Random access.'],['Reservation',1,'A station sends only in the slot it reserved. Controlled access.'],['Polling',1,'The primary grants permission. Controlled access.'],['Token passing',1,'Holding the token is the permission. Controlled access.'],['FDMA',2,'Each station owns a frequency band. Channelization.'],['TDMA',2,'Each station owns a time slot. Channelization.'],['CDMA',2,'Each station owns a code. Channelization.']];
function m5_famW(host){
  var F=['Random access','Controlled access','Channelization'],last=-1,ok=0,n=0;
  host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>Next protocol</button><span class="muted" data-sc></span></div>';
  var q=host.querySelector('[data-q]'),sc=host.querySelector('[data-sc]');
  function show(){var j;do{j=m5_rnd(m5_FAM.length)}while(j===last);last=j;var it=m5_FAM[j];
    q.innerHTML='<div class="body"><p>Which family is <b>'+it[0]+'</b>, and can it have collisions?</p></div><div class="choice">'+F.map(function(f,i){return '<button data-j="'+i+'">'+f+'</button>'}).join('')+'</div><div class="note" data-fb></div>';
    q.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){var g=+b.dataset.j===it[1];n++;if(g)ok++;q.querySelectorAll('[data-j]').forEach(function(c){c.disabled=true;if(+c.dataset.j===it[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});
      q.querySelector('[data-fb]').innerHTML=m5_V(g)+it[2]+' '+(it[1]===0?'<b>Collisions possible.</b>':'<b>No collisions.</b>');sc.textContent=ok+' of '+n+' right'}})}
  host.querySelector('[data-new]').onclick=show;show();
}

/* ---------- frequency × time plane ---------- */
function m5_ftW(host,opt){
  opt=opt||{};var mode=opt.mode||'fdma',sil=[false,false,true,false];
  host.innerHTML=(opt.fixed?'':'<div class="ctl" role="group" aria-label="Method"><button data-m="fdma">FDMA</button><button data-m="tdma">TDMA</button><button data-m="cdma">CDMA</button></div>')+'<div class="ctl" role="group" aria-label="Silent stations" style="margin-top:8px"><span class="lbl">Silent:</span>'+[1,2,3,4].map(function(s){return '<button class="chip" data-s="'+s+'">Station '+s+'</button>'}).join('')+'</div><div data-svg style="margin-top:8px"></div><p class="note" data-fb></p>';
  var sv=host.querySelector('[data-svg]'),fb=host.querySelector('[data-fb]');
  function draw(){
    host.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode)});
    host.querySelectorAll('[data-s]').forEach(function(b){b.setAttribute('aria-pressed',sil[+b.dataset.s-1])});
    var x0=60,y0=20,W=500,H=160,h='<line x1="'+x0+'" y1="'+(y0+H)+'" x2="'+(x0+W+10)+'" y2="'+(y0+H)+'" class="ln"/><line x1="'+x0+'" y1="'+(y0+H)+'" x2="'+x0+'" y2="'+(y0-6)+'" class="ln"/><text x="'+(x0+W+6)+'" y="'+(y0+H+18)+'" font-size="14" text-anchor="end">time</text><text x="'+(x0-8)+'" y="'+(y0+6)+'" font-size="14" text-anchor="end">f</text>';
    var cell=function(x,y,w,hh,s,lab){var off=sil[s];return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="3" style="fill:'+(off?'transparent':m5_COL[s])+';fill-opacity:.32;stroke:'+(off?'var(--muted)':m5_COL[s])+';'+(off?'stroke-dasharray:4 4':'')+'"/><text x="'+(x+w/2)+'" y="'+(y+hh/2+5)+'" text-anchor="middle" font-size="13" font-weight="600"'+(off?' style="fill:var(--muted)"':'')+'>'+(off?'empty':lab)+'</text>'};
    if(mode==='fdma'){var bh=(H-3*6)/4;for(var s=0;s<4;s++)h+=cell(x0+4,y0+s*(bh+6),W-4,bh,s,'Station '+(s+1)+', band '+(s+1))}
    else if(mode==='tdma'){var sw=(W-8)/8;for(var j=0;j<8;j++){var s2=j%4;h+=cell(x0+4+j*sw,y0,sw-3,H-4,s2,String(s2+1))}h+='<text x="'+(x0+4+2*sw)+'" y="'+(y0+H+18)+'" text-anchor="middle" font-size="13" style="fill:var(--muted)">frame 1</text><text x="'+(x0+4+6*sw)+'" y="'+(y0+H+18)+'" text-anchor="middle" font-size="13" style="fill:var(--muted)">frame 2</text>'}
    else{var act=[0,1,2,3].filter(function(s){return !sil[s]});for(var s3=0;s3<4;s3++){var off3=sil[s3];h+='<rect x="'+(x0+4+s3*4)+'" y="'+(y0+s3*4)+'" width="'+(W-16)+'" height="'+(H-16)+'" rx="4" style="fill:'+(off3?'transparent':m5_COL[s3])+';fill-opacity:.12;stroke:'+(off3?'var(--muted)':m5_COL[s3])+';'+(off3?'stroke-dasharray:4 4':'')+'"/>'}
      h+='<text x="'+(x0+W/2)+'" y="'+(y0+H/2-6)+'" text-anchor="middle" font-size="14" font-weight="600">'+(act.length?'Stations '+act.map(function(s){return s+1}).join(', ')+' all here at once':'nobody sending')+'</text><text x="'+(x0+W/2)+'" y="'+(y0+H/2+16)+'" text-anchor="middle" font-size="13" style="fill:var(--muted)">whole band, whole time, separated by code</text>'}
    sv.innerHTML='<div class="dg"><svg viewBox="0 0 580 205" role="img" aria-label="'+mode.toUpperCase()+' on a frequency-time plane">'+h+'</svg></div>';
    var ns=sil.filter(Boolean).length;
    var m={fdma:'Each station owns a horizontal <b>band</b> of frequencies for all time. '+(ns?'A silent station\'s band stays <b>empty</b>: nobody else may use it.':''),
      tdma:'Each station owns a vertical <b>slot</b> in every frame and uses the whole band during it. '+(ns?'A silent station\'s slot goes out <b>empty</b> in every frame.':''),
      cdma:'Every station uses the <b>whole band, all the time</b>. Nothing is split in frequency or time; the codes keep them apart. '+(ns?'A silent station simply adds 0 to the sum. Nothing is left visibly empty, but its code still can\'t be given to anyone else.':'')};
    fb.innerHTML=m[mode];
  }
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;draw()}});
  host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var s=+b.dataset.s-1;sil[s]=!sil[s];draw()}});
  draw();
}

/* ---------- Walsh table HTML ---------- */
function m5_walshHTML(n){var W=m5_walsh(n),k=n/2;
  return '<p class="lbl" style="margin:0 0 4px">W<sub>'+n+'</sub></p><div class="tbl"><table class="plain mono-t" style="width:auto"><tbody>'+W.map(function(r,i){return '<tr><td class="muted" style="font-size:13px">row '+(i+1)+'</td>'+r.map(function(v,j){var sh=n>1&&i>=k&&j>=k;return '<td style="text-align:center;padding:4px 7px;'+(sh?'background:var(--accent-soft);':'')+(v<0?'font-weight:700':'')+'">'+m5_sg(v)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'+(n>1?'<p class="muted" style="font-size:14px;margin:4px 0 0">Shaded: the complemented copy of W<sub>'+k+'</sub>.</p>':'');}

/* ---------- textbook CDMA example stepper ---------- */
function m5_encStep(k){
  var W=m5_walsh(4),d=[-1,-1,0,1],bits=['0','0','silent','1'],ch=[0,0,0,0];
  for(var i=0;i<4;i++)for(var j=0;j<4;j++)ch[j]+=d[i]*W[i][j];
  var h='<div class="tbl"><table class="plain mono-t"><thead><tr><th>Station</th><th>Bit</th><th>d</th><th>Code c</th>'+(k>=1?'<th>d·c</th>':'')+'</tr></thead><tbody>';
  for(var s=0;s<4;s++)h+='<tr><td>'+(s+1)+'</td><td>'+bits[s]+'</td><td>'+m5_sg(d[s])+'</td><td>'+m5_vec(W[s])+'</td>'+(k>=1?'<td>'+m5_vec(W[s].map(function(v){return v*d[s]}))+'</td>':'')+'</tr>';
  if(k>=2)h+='<tr><td colspan="4"><b>Channel</b> (column sums)</td><td><b>'+m5_vec(ch)+'</b></td></tr>';
  h+='</tbody></table></div>';
  if(k>=3&&k<5){var pr=ch.map(function(v,j){return v*W[1][j]});h+='<p class="mono" style="margin-top:8px">'+m5_vec(ch)+' × '+m5_vec(W[1])+' = '+m5_vec(pr)+(k>=4?'<br>sum = '+m5_sg(m5_dotp(ch,W[1]))+', ÷ 4 = −1 → <b>bit 0</b>':'')+'</p>'}
  if(k>=5){var p3=ch.map(function(v,j){return v*W[2][j]});h+='<p class="mono" style="margin-top:8px">Station 2: sum −4, ÷ 4 = −1 → bit 0<br>Station 3: '+m5_vec(ch)+' × '+m5_vec(W[2])+' = '+m5_vec(p3)+'<br>sum = 0, ÷ 4 = 0 → <b>silent</b></p>'}
  return h;
}

/* ---------- inner product explorer ---------- */
function m5_dotW(host){
  var W=m5_walsh(4),a=2,b=3;
  host.innerHTML='<div class="ctl"><span class="lbl">First code:</span>'+W.map(function(_,i){return '<button data-a1="'+i+'">c'+(i+1)+'</button>'}).join('')+'</div><div class="ctl" style="margin-top:6px"><span class="lbl">Second code:</span>'+W.map(function(_,i){return '<button data-b1="'+i+'">c'+(i+1)+'</button>'}).join('')+'</div><div data-out style="margin-top:10px"></div>';
  var out=host.querySelector('[data-out]');
  function draw(){host.querySelectorAll('[data-a1]').forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.a1===a)});host.querySelectorAll('[data-b1]').forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.b1===b)});
    var pr=W[a].map(function(v,j){return v*W[b][j]}),s=m5_dotp(W[a],W[b]);
    out.innerHTML='<div class="tbl"><table class="plain mono-t" style="width:auto"><tbody><tr><td>c'+(a+1)+'</td>'+W[a].map(function(v){return '<td style="text-align:center">'+m5_sg(v)+'</td>'}).join('')+'</tr><tr><td>c'+(b+1)+'</td>'+W[b].map(function(v){return '<td style="text-align:center">'+m5_sg(v)+'</td>'}).join('')+'</tr><tr><td>product</td>'+pr.map(function(v){return '<td style="text-align:center;font-weight:700">'+m5_sg(v)+'</td>'}).join('')+'</tr></tbody></table></div><p class="note" style="margin-top:8px">Sum of the products: '+pr.map(m5_sg).join(' ')+' = <b>'+s+'</b>. '+(a===b?'Same code, so the result is N = 4.':'Different codes, so they cancel exactly: orthogonal.')+'</p>'}
  host.querySelectorAll('[data-a1]').forEach(function(x){x.onclick=function(){a=+x.dataset.a1;draw()}});
  host.querySelectorAll('[data-b1]').forEach(function(x){x.onclick=function(){b=+x.dataset.b1;draw()}});
  draw();
}

/* ---------- CDMA mixer (centerpiece 2) ---------- */
function m5_mixW(host){
  var N=4,bits=[0,0,null,1],dec=1,broken=false;
  function codes(){var W=m5_walsh(N);if(broken&&N===4)W[1]=[1,1,1,-1];return W}
  host.innerHTML='<div class="ctl" role="group" aria-label="Number of stations"><span class="lbl">Stations:</span><button data-n="4">4 (W<sub>4</sub>)</button><button data-n="8">8 (W<sub>8</sub>)</button><button data-brk>Broken code for station 2</button></div><div data-bits class="ctl" style="margin-top:8px"></div><div data-tab style="margin-top:8px"></div><div data-bar></div><div data-decs class="ctl" style="margin-top:8px"></div><div data-dec style="margin-top:8px"></div>';
  var tab=host.querySelector('[data-tab]'),bar=host.querySelector('[data-bar]'),dout=host.querySelector('[data-dec]');
  function cyc(b){return b===1?0:b===0?null:1}
  function draw(){
    var W=codes(),d=bits.map(m5_bitVal),ch=[];for(var j=0;j<N;j++){var s=0;for(var i=0;i<N;i++)s+=d[i]*W[i][j];ch.push(s)}
    host.querySelectorAll('[data-n]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===N)});
    var bb=host.querySelector('[data-brk]');bb.disabled=N!==4;bb.setAttribute('aria-pressed',broken&&N===4);
    host.querySelector('[data-bits]').innerHTML='<span class="lbl">Tap to change a bit:</span>'+bits.map(function(b,i){return '<button data-b="'+i+'" style="min-width:86px">S'+(i+1)+': '+m5_bitName(b)+'</button>'}).join('');
    host.querySelectorAll('[data-b]').forEach(function(x){x.onclick=function(){var i=+x.dataset.b;bits[i]=cyc(bits[i]);draw()}});
    var h='<div class="tbl"><table class="plain mono-t"><thead><tr><th>St.</th><th>d</th><th>Code c</th><th>d·c</th></tr></thead><tbody>';
    for(var i2=0;i2<N;i2++){var bad=broken&&N===4&&i2===1;h+='<tr'+(i2===dec?' style="background:var(--accent-soft)"':'')+'><td>'+(i2+1)+'</td><td>'+m5_sg(d[i2])+'</td><td'+(bad?' style="color:var(--bad);font-weight:700"':'')+'>'+m5_vec(W[i2])+'</td><td>'+m5_vec(W[i2].map(function(v){return v*d[i2]}))+'</td></tr>'}
    h+='<tr><td colspan="3"><b>Channel</b></td><td><b>'+m5_vec(ch)+'</b></td></tr></tbody></table></div>';tab.innerHTML=h;
    var mx=Math.max(N,1),cw=Math.min(60,520/N),svg='<line x1="30" y1="80" x2="'+(40+cw*N)+'" y2="80" class="ln"/>';
    ch.forEach(function(v,j){var hh=Math.abs(v)/mx*64,y=v>=0?80-hh:80;svg+='<rect x="'+(36+j*cw)+'" y="'+y+'" width="'+(cw-6)+'" height="'+Math.max(hh,1)+'" style="fill:var(--accent);fill-opacity:.5;stroke:var(--accent)"/><text x="'+(36+j*cw+(cw-6)/2)+'" y="'+(v>=0?y-4:y+hh+14)+'" text-anchor="middle" font-size="13">'+m5_sg(v)+'</text>'});
    bar.innerHTML='<p class="lbl" style="margin:8px 0 0">The one signal on the channel, chip by chip</p><div class="dg"><svg viewBox="0 0 '+(50+cw*N)+' 164" role="img" aria-label="Channel signal">'+svg+'</svg></div>';
    host.querySelector('[data-decs]').innerHTML='<span class="lbl">Decode station:</span>'+bits.map(function(_,i){return '<button data-d="'+i+'" aria-pressed="'+(i===dec)+'">'+(i+1)+'</button>'}).join('');
    host.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){dec=+x.dataset.d;draw()}});
    var c=W[dec],pr=ch.map(function(v,j){return v*c[j]}),sm=m5_dotp(ch,c),val=sm/N,valid=val===1||val===-1||val===0,okb=valid&&val===d[dec];
    dout.innerHTML='<div class="note"><span class="mono">'+m5_vec(ch)+' × '+m5_vec(c)+' = '+m5_vec(pr)+'</span><br>sum = <b>'+m5_sg(sm)+'</b>, ÷ '+N+' = <b>'+(Number.isInteger(val)?m5_sg(val):String(val).replace('-','−'))+'</b> → '+m5_meaning(val)+'. '+(okb?'<span class="ok-t">Matches what station '+(dec+1)+' sent.</span>':'<span class="no-t">Station '+(dec+1)+' actually sent '+m5_bitName(bits[dec])+'.</span> The code isn\'t orthogonal to the others, so their signals leaked into this inner product instead of cancelling to 0.')+'</div>';
  }
  host.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){var n=+b.dataset.n;if(n===N)return;N=n;bits=n===4?[0,0,null,1]:[1,0,null,1,1,null,0,1];dec=Math.min(dec,N-1);if(N!==4)broken=false;draw()}});
  host.querySelector('[data-brk]').onclick=function(){broken=!broken;draw()};
  draw();
}

/* ---------- drills ---------- */
var m5_DR={};
m5_DR.res={gen:function(){var n=4+m5_rnd(5),bits=[];for(var i=0;i<n;i++)bits.push(Math.random()<.45?1:0);if(bits.every(function(b){return !b}))bits[m5_rnd(n)]=1;
  var st=[];bits.forEach(function(b,i){if(b)st.push(i+1)});var fr=bits.slice().reverse().join(''),lab=[];for(var k=n;k>=1;k--)lab.push(k);
  var p={n:n,st:st,fr:fr},enc=Math.random()<.5;
  if(!enc){p.text='<p>A reservation system has <b>'+n+'</b> stations. The reservation frame, written under the labels <span class="mono">'+lab.join(' ')+'</span>, is <b class="mono">'+fr.split('').join(' ')+'</b>.</p><p>Which stations send data in this interval?</p>';p.fields=[{k:'s',label:'Stations',ph:'e.g. 1, 3, 4'}];
    p.check=function(v){var g=(String(v.s).match(/\d+/g)||[]).map(Number).sort(function(a,b){return a-b}).join(',');var ok=g===st.join(',');var rev=[];fr.split('').forEach(function(b,i){if(b==='1')rev.push(i+1)});
      return m5_V(ok)+(ok?'Stations '+st.join(', ')+'.':(g===rev.join(',')?'You numbered the bits from the left. The labels run '+n+' down to 1, so the leftmost bit is station '+n+'.':'Match each bit to the label above it, then list the labels under a 1.'))};
    p.working=function(){return lab.map(function(l,i){return l+'→'+fr[i]}).join(', ')+'. The 1s are under labels '+st.slice().reverse().join(', ')+', so stations <b>'+st.join(', ')+'</b> send, one data frame each.'}}
  else{p.text='<p>A reservation system has <b>'+n+'</b> stations. Stations <b>'+st.join(', ')+'</b> have data this interval.</p><p>Write the reservation frame in the textbook\'s order, under the labels <span class="mono">'+lab.join(' ')+'</span>.</p>';p.fields=[{k:'f',label:'Frame bits',ph:n+' bits, e.g. '+'0'.repeat(n-1)+'1'}];
    p.check=function(v){var g=String(v.f).replace(/[^01]/g,'');if(g.length!==n)return m5_V(false)+'The frame needs exactly '+n+' bits, one minislot per station.';var ok=g===fr;return m5_V(ok)+(ok?'':(g===fr.split('').reverse().join('')?'Reversed: station 1 is the rightmost minislot.':'Put a 1 under the label of each station with data, 0 everywhere else.'))};
    p.working=function(){return 'Minislot k gets a 1 if station k has data: '+lab.map(function(l,i){return l+'→'+fr[i]}).join(', ')+'. Frame: <b class="mono">'+fr+'</b>.'}}
  return p}};
m5_DR.cdma={gen:function(){
  var N=Math.random()<.6?4:8,W=m5_walsh(N),bits=[];for(var i=0;i<N;i++){var r=Math.random();bits.push(r<.2?null:r<.6?0:1)}
  var d=bits.map(m5_bitVal),ch=W[0].map(function(_,j){var s=0;for(var i2=0;i2<N;i2++)s+=d[i2]*W[i2][j];return s});
  var p={N:N},codes='<p class="mono" style="font-size:14px">'+W.map(function(r,i){return 'c'+(i+1)+' = '+m5_vec(r)}).join('<br>')+'</p>';
  if(Math.random()<.45){
    p.text='<p><b>Encode.</b> '+N+' stations use the rows of W<sub>'+N+'</sub>:</p>'+codes+'<p>Bits: '+bits.map(function(b,i){return 'S'+(i+1)+' = <b>'+m5_bitName(b)+'</b>'}).join(', ')+'. What is on the channel?</p>';
    p.fields=[{k:'c',label:'Channel ('+N+' values)',ph:'e.g. '+(N===4?'-1 -1 -3 1':'0 2 -2 0 4 -2 2 0')}];
    p.check=function(v){var g=m5_parseVec(v.c);if(g.length!==N)return m5_V(false)+'The channel has one value per chip: '+N+' numbers.';var ok=g.join(',')===ch.join(',');
      if(ok)return m5_V(true)+'Channel = '+m5_vec(ch)+'.';var wrong=[];g.forEach(function(x,j){if(x!==ch[j])wrong.push(j+1)});return m5_V(false)+'Chip'+(wrong.length>1?'s ':' ')+wrong.join(', ')+(wrong.length>1?' are':' is')+' off. Remember bit 0 → −1 and silent → 0, then add each column.'};
    p.working=function(){return 'd = ('+d.map(m5_sg).join(', ')+')<br>'+W.map(function(r,i){return 'd'+(i+1)+'·c'+(i+1)+' = '+m5_vec(r.map(function(x){return x*d[i]}))}).join('<br>')+'<br>Column sums: <b>'+m5_vec(ch)+'</b>'}}
  else{var k=m5_rnd(N),sm=m5_dotp(ch,W[k]),ans=bits[k]===null?'s':String(bits[k]);
    p.text='<p><b>Decode.</b> '+N+' stations use the rows of W<sub>'+N+'</sub>:</p>'+codes+'<p>The channel carries <b class="mono">'+m5_vec(ch)+'</b>. What did <b>station '+(k+1)+'</b> send?</p>';
    p.fields=[{k:'ip',label:'channel · c'+(k+1),ph:'a number'},{k:'b',label:'Station '+(k+1)+' sent',ph:'0, 1 or silent'}];
    p.check=function(v){var ip=m5_num(v.ip),b=m5_normBit(v.b),ok1=ip===sm,ok2=b===ans,out=[];
      if(String(v.ip).trim())out.push(ok1?'Inner product '+sm+' is right.':'Inner product: not '+v.ip+'. Multiply chip by chip with c'+(k+1)+', then add.');
      if(String(v.b).trim()){if(ok2)out.push('Station '+(k+1)+' sent '+m5_bitName(bits[k])+'.');else if(ans==='s'&&b==='0')out.push('0 ÷ N = 0 means <b>silent</b>, not bit 0. Bit 0 would give −'+N+'.');else out.push('Divide the inner product by N = '+N+': −1 is bit 0, +1 is bit 1, 0 is silent.')}
      return m5_V(ok1&&ok2)+out.join(' ')};
    p.working=function(){return m5_vec(ch)+' × '+m5_vec(W[k])+' = '+m5_vec(ch.map(function(x,j){return x*W[k][j]}))+'<br>sum = '+m5_sg(sm)+', ÷ '+N+' = '+m5_sg(sm/N)+' → <b>'+m5_meaning(sm/N)+'</b>'}}
  return p}};
m5_DR.walsh={gen:function(){var t=m5_pick(['row','row','dot','size']),p={};
  if(t==='row'){var N=Math.random()<.35?4:8,W=m5_walsh(N),r=m5_rnd(N);p.text='<p>Build W<sub>'+N+'</sub> with the doubling rule. What is <b>row '+(r+1)+'</b>?</p>';p.fields=[{k:'r',label:'Row '+(r+1),ph:N+' values, e.g. 1 -1 1 -1'}];
    p.check=function(v){var g=m5_parseVec(v.r);if(g.length!==N)return m5_V(false)+'A row of W<sub>'+N+'</sub> has '+N+' chips.';var ok=g.join(',')===W[r].join(',');return m5_V(ok)+(ok?'':(r>=N/2?'Rows in the bottom half are a row of W<sub>'+N/2+'</sub> followed by the same row with every sign flipped.':'Rows in the top half are a row of W<sub>'+N/2+'</sub> written twice.'))};
    p.working=function(){var k=N/2,base=m5_walsh(k)[r%k];return 'Row '+(r+1)+' is in the '+(r<k?'top':'bottom')+' half, so take row '+(r%k+1)+' of W<sub>'+k+'</sub> = '+m5_vec(base)+', then '+(r<k?'repeat it':'append its complement')+': <b>'+m5_vec(W[r])+'</b>'}}
  else if(t==='dot'){var W8=m5_walsh(8),a=m5_rnd(8),b=Math.random()<.3?a:m5_rnd(8),s=m5_dotp(W8[a],W8[b]);p.text='<p>In W<sub>8</sub>, row '+(a+1)+' = '+m5_vec(W8[a])+' and row '+(b+1)+' = '+m5_vec(W8[b])+'. What is their inner product?</p>';p.fields=[{k:'x',label:'Inner product',ph:'a number'}];
    p.check=function(v){var g=m5_num(v.x),ok=g===s;return m5_V(ok)+(ok?(a===b?'Same row, so N = 8.':'Different rows of a Walsh table are orthogonal.'):(a===b?'A code with itself gives N.':'Multiply chip by chip and add. Different Walsh rows always give 0.'))};
    p.working=function(){return 'Products: '+m5_vec(W8[a].map(function(x,j){return x*W8[b][j]}))+', sum = <b>'+s+'</b>'}}
  else{var n=3+m5_rnd(28),N2=1;while(N2<n)N2*=2;p.text='<p>A CDMA network has <b>'+n+'</b> stations. What is the smallest Walsh table W<sub>N</sub> that gives every station a code? Give N, and how many chips each code has.</p>';p.fields=[{k:'n',label:'N',ph:'a power of 2'},{k:'c',label:'Chips per code',ph:'a number'}];
    p.check=function(v){var g=m5_num(v.n),c=m5_num(v.c),ok=g===N2&&c===N2;return m5_V(ok)+(ok?'W<sub>'+N2+'</sub>, '+N2+' chips per code, '+(N2-n)+' rows unused.':(g===n?'N must be a power of 2, since Walsh tables only double.':'Take the first power of 2 that is at least '+n+'. Each code has N chips.'))};
    p.working=function(){return 'Powers of 2: 2, 4, 8, 16, 32. The first that is at least '+n+' is <b>'+N2+'</b>, so W<sub>'+N2+'</sub>, with '+N2+' chips per code.'}}
  return p}};
m5_DR.chan={gen:function(){var t=m5_pick(['f','t','c']),p={};
  if(t==='f'){var k=m5_pick([3,4,5,6,8]),g=m5_pick([0.1,0.2,0.25,0.5,1]),B=k*m5_pick([1,1.5,2,2.5,3,4,5])+(k-1)*g,per=(B-(k-1)*g)/k;B=Math.round(B*1000)/1000;
    p.text='<p><b>FDMA.</b> A '+B+' MHz channel is split into <b>'+k+'</b> equal bands with a <b>'+g+' MHz</b> guard band between adjacent bands. What usable bandwidth does each station get?</p>';p.fields=[{k:'x',label:'Per station (MHz)',ph:'MHz'}];
    p.check=function(v){var x=m5_num(v.x),ok=m5_close(x,per);var noG=B/k,allG=(B-k*g)/k;return m5_V(ok)+(ok?m5_r6(per)+' MHz each.':m5_close(x,noG)?'That ignores the guard bands.':m5_close(x,allG)?'You counted '+k+' guard bands. They only sit between adjacent bands: '+k+' bands, '+(k-1)+' gaps.':'Subtract the guard bands from the total first, then divide by the number of stations.')};
    p.working=function(){return 'Guard bands: '+(k-1)+' × '+g+' = '+m5_r6((k-1)*g)+' MHz. Usable: '+B+' − '+m5_r6((k-1)*g)+' = '+m5_r6(B-(k-1)*g)+' MHz. Per station: ÷ '+k+' = <b>'+m5_r6(per)+' MHz</b>'}}
  else if(t==='t'){var k2=m5_pick([4,5,8,10]),F=m5_pick([10,20,40,50,100]),R=m5_pick([2,4,8,10,16]),slot=F/k2,bits=R*1e6*slot/1e3;
    p.text='<p><b>TDMA.</b> <b>'+k2+'</b> stations share a channel whose aggregate rate is <b>'+R+' Mbps</b>. Each gets one equal slot in a repeating <b>'+F+' ms</b> frame (no guard time). How long is a slot, and how many bits can a station send per frame?</p>';p.fields=[{k:'s',label:'Slot (ms)',ph:'ms'},{k:'b',label:'Bits per frame',ph:'bits'}];
    p.check=function(v){var s=m5_num(v.s),b=m5_num(v.b),o1=m5_close(s,slot),o2=m5_close(b,bits),m=[];if(!o1)m.push('Slot = frame ÷ stations.');if(!o2)m.push(m5_close(b,R*1e6*F/1e3)?'That\'s the whole frame. A station only gets its slot.':'Bits = rate × slot time (convert ms to seconds).');return m5_V(o1&&o2)+(o1&&o2?slot+' ms, '+bits+' bits.':m.join(' '))};
    p.working=function(){return 'Slot = '+F+' ÷ '+k2+' = <b>'+slot+' ms</b>. Bits = '+R+'×10⁶ × '+slot+'×10⁻³ = <b>'+bits+' bits</b> per station per frame.'}}
  else{var L=m5_pick([4,8,16,32,64,128]),Rc=m5_pick([1.2288,4,8,16,32,64]),r=Rc/L;
    p.text='<p><b>CDMA.</b> Codes are <b>'+L+' chips</b> long and the chip rate is <b>'+Rc+' Mchips/s</b>. What is the maximum data rate per station, in Mbps?</p>';p.fields=[{k:'x',label:'Data rate (Mbps)',ph:'Mbps'}];
    p.check=function(v){var x=m5_num(v.x),ok=m5_close(x,r);return m5_V(ok)+(ok?'':m5_close(x,Rc)?'Each data bit is spread over '+L+' chips, so divide.':'Data rate = chip rate ÷ chips per bit.')};
    p.working=function(){return 'One data bit = '+L+' chips. Data rate = '+Rc+' ÷ '+L+' = <b>'+m5_r6(r)+' Mbps</b>'}}
  return p}};
function m5_r6(x){return String(Math.round(x*1e6)/1e6)}
function m5_drill(host,mod){var sh=m5_shell(host);function show(){m5_fields(sh.q,mod.gen())}sh.nb.onclick=show;show()}

/* ===================== MODULE 5 HOOKS ===================== */
Object.assign(AFTER,{
  m5_open:function(){predict(document.getElementById('m5open'),{q:'<p>Five stations share one line. Stations 1, 3 and 4 each get a frame ready at the same moment, and they use <b>pure ALOHA</b> from module 4. What happens?</p>',options:['They take turns automatically, 1 then 3 then 4','All three send at once and the frames collide','Only station 1 sends, because it has the lowest number','Nobody sends until the channel is reserved'],a:1,why:'In ALOHA each station sends as soon as it has a frame, with no idea what the others decided. Three simultaneous starts means a collision, and all three frames are lost. Every method in this module is built so that this can\'t happen.'})},
  m5_ana:function(){m5_match(document.getElementById('m5ana'),{prompt:'<p>Match each meeting rule to the method it describes.</p>',opts:['Reservation','Polling','Token passing'],rows:[{t:'You write your name on a sign-up list before the meeting, and the list sets the order.',a:0},{t:'The chair points at each person in turn and asks "anything to add?"',a:1},{t:'A talking stick goes around the table. Only the person holding it may speak.',a:2}],why:'Sign-up list = reservation (minislots). Chair = the primary station in polling. Talking stick = the token.'})},
  m5_resfig:function(s){var h=document.getElementById('m5resfig');h.classList.add('only-last');stepPlayer(h,s.steps);
    typeCheck(document.getElementById('m5restc'),{prompt:'<p>Now 6 stations. The reservation frame, under the labels <span class="mono">6 5 4 3 2 1</span>, is <b class="mono">1 0 1 1 0 0</b>. Which stations send?</p>',answers:['3, 4, 6'],placeholder:'e.g. 1, 3, 4',norm:function(x){return (String(x).match(/\d+/g)||[]).map(Number).sort(function(a,b){return a-b}).join(',')},why:'Label by label: 6→1, 5→0, 4→1, 3→1, 2→0, 1→0. Stations 3, 4 and 6.',hints:[{match:function(r,n){return n==='1,3,4'},msg:'You numbered the bits from the left as 1 to 6. The labels run 6 down to 1.'},{match:function(r,n){return n==='1,2,5'},msg:'Those are under the 0s. A 1 means the station has data.'}]})},
  m5_dres:function(){m5_drill(document.getElementById('m5dres'),m5_DR.res)},
  m5_poll:function(s){var h=document.getElementById('m5poll');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m5_pollq:function(){predict(document.getElementById('m5pollp'),{q:'<p>The primary polls 5 secondaries in a row and <b>none of them</b> has data. How many frames cross the line?</p>',options:['0, nobody had data','5 Poll frames','10: a Poll and a NAK for each','15: Poll, NAK and ACK for each'],a:2,why:'Each idle secondary still costs a Poll and a NAK, so 10 control frames and zero data. Under light load polling is mostly overhead.'});
    typeCheck(document.getElementById('m5polltc'),{prompt:'<p>The primary polls A (nothing to send), polls B (one frame), then selects C to deliver one frame to it. How many frames are exchanged in total?</p>',answers:['9'],placeholder:'number of frames',norm:function(x){return String(x).replace(/[^0-9]/g,'')},why:'Poll + NAK (2), Poll + Data + ACK (3), SEL + ACK + Data + ACK (4): 9 frames, only 2 of them data.',hints:[{match:function(r,n){return n==='8'},msg:'Check the select part: SEL, ACK, Data, ACK is four frames.'},{match:function(r,n){return n==='7'},msg:'Did you leave out an ACK? The primary ACKs B\'s data, and C ACKs both SEL and the data.'},{match:function(r,n){return n==='2'},msg:'That\'s only the data frames. Count the control frames too.'}]})},
  m5_tok:function(){m5_tokSim(document.getElementById('m5tok'))},
  m5_rings:function(){m5_ringsW(document.getElementById('m5rings'))},
  m5_who:function(){m5_whoW(document.getElementById('m5who'))},
  m5_cmp:function(){m5_match(document.getElementById('m5cmp'),{prompt:'<p>Which method has each weak point?</p>',opts:['Reservation','Polling','Token passing'],rows:[{t:'One station crashing silences everybody, because it hands out all the permissions.',a:1},{t:'Time is spent every interval even when no station has data.',a:0},{t:'If the special frame disappears, nobody can ever send until it\'s regenerated.',a:2},{t:'With a physical ring wiring, one broken cable stops everything.',a:2}],why:'Primary failure: polling. Minislots used when idle: reservation. Lost token and ring link failure: token passing.'})},
  m5_fam:function(){m5_famW(document.getElementById('m5fam'))},
  m5_ft:function(){m5_ftW(document.getElementById('m5ft'),{mode:'fdma'})},
  m5_fdma:function(){predict(document.getElementById('m5fdma'),{q:'<p>In the FDMA figure, station 3 is silent. Station 1 has a lot of data to send. Can station 1 borrow station 3\'s empty band?</p>',options:['Yes, idle bands are shared automatically','No, the band belongs to station 3 all the time','Only if station 1 reserves it first','Only if the primary station allows it'],a:1,why:'In FDMA the allocation is fixed in advance. Station 3\'s band stays empty while it\'s silent. That\'s the main weakness of FDMA: an idle band is wasted.'})},
  m5_tdma:function(){m5_ftW(document.getElementById('m5tdma'),{mode:'tdma',fixed:true});
    typeCheck(document.getElementById('m5tdmatc'),{prompt:'<p>4 stations share a TDMA channel with a repeating 20 ms frame and one equal slot each. How long is each slot, in ms?</p>',answers:['5'],placeholder:'ms',norm:function(x){return String(parseFloat(String(x).replace(/,/g,'')))},why:'20 ms ÷ 4 = 5 ms per station, every frame.',hints:[{match:function(r,n){return n==='80'},msg:'Divide the frame among the stations, don\'t multiply.'}]})},
  m5_cdmap:function(){predict(document.getElementById('m5cdmap'),{q:'<p>In CDMA, four stations send at the same time, in the same band, and their signals add together on the channel. Is that a collision?</p>',options:['Yes, every CDMA transmission collides','No, because the codes let the receiver separate each station','No, because CDMA stations take turns very fast','Yes, unless a primary station coordinates them'],a:1,why:'The signals really do overlap. But each one is multiplied by a different orthogonal code, so a receiver can pull out any single station. Overlap without loss is not a collision.'})},
  m5_dot:function(){m5_dotW(document.getElementById('m5dot'));
    typeCheck(document.getElementById('m5dottc'),{prompt:'<p>Compute [+1 +1 −1 −1] · [+1 −1 −1 +1].</p>',answers:['0'],placeholder:'a number',norm:function(x){return String(m5_num(x))},why:'Products: +1, −1, +1, −1. Sum = 0. Different rows of W<sub>4</sub>, so orthogonal.',hints:[{match:function(r,n){return n==='4'||n==='-4'},msg:'±4 would mean the codes are the same (or exact opposites). Multiply chip by chip: +1, −1, +1, −1.'}]})},
  m5_walsh:function(s){var h=document.getElementById('m5walsh');h.classList.add('only-last');stepPlayer(h,s.steps);m5_drill(document.getElementById('m5dwalsh'),m5_DR.walsh)},
  m5_enc:function(s){var h=document.getElementById('m5enc');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m5_mix:function(){m5_mixW(document.getElementById('m5mix'))},
  m5_e2:function(){var nv=function(x){return m5_normVec(x)};
    typeCheck(document.getElementById('m5e2a'),{prompt:'<p><b>1.</b> What is on the channel?</p>',answers:['[+1 +1 −1 +3]','1 1 -1 3'],placeholder:'4 values, e.g. 1 -1 0 2',norm:nv,why:'d = (+1, −1, 0, +1), so channel = c<sub>1</sub> − c<sub>2</sub> + c<sub>4</sub> = [+1 +1 +1 +1] + [−1 +1 −1 +1] + [+1 −1 −1 +1] = [+1 +1 −1 +3].',
      hints:[{match:function(r,n){return n==='3,-1,1,1'},msg:'You used +1 for station 2. Bit 0 is sent as −1.'},{match:function(r,n){return n==='0,0,0,4'},msg:'Station 3 is silent, so it adds 0, not −1 × c<sub>3</sub>.'},{match:function(r,n){return n.split(',').length!==4},msg:'The channel has 4 values, one per chip.'}]});
    typeCheck(document.getElementById('m5e2b'),{prompt:'<p><b>2.</b> Decode station 2: give the inner product channel · c<sub>2</sub>.</p>',answers:['-4'],placeholder:'a number',norm:function(x){return String(m5_num(x))},why:'[+1 +1 −1 +3]·[+1 −1 +1 −1] = 1 − 1 − 1 − 3 = −4. −4 ÷ 4 = −1, so station 2 sent <b>bit 0</b>.',hints:[{match:function(r,n){return n==='-1'},msg:'That\'s after dividing by N. The inner product itself is before the division.'},{match:function(r,n){return n==='4'},msg:'Check the signs: the products are +1, −1, −1, −3.'}]});
    typeCheck(document.getElementById('m5e2c'),{prompt:'<p><b>3.</b> Decode station 3. What did it send: 0, 1, or silent?</p>',answers:['silent'],placeholder:'0, 1 or silent',norm:function(x){return m5_normBit(x)},why:'[+1 +1 −1 +3]·[+1 +1 −1 −1] = 1 + 1 + 1 − 3 = 0. 0 ÷ 4 = 0, so station 3 was <b>silent</b>.',hints:[{match:function(r,n){return n==='0'},msg:'The inner product is 0, but bit 0 is −1, which would give −4. A result of 0 means silence.'},{match:function(r,n){return n==='1'},msg:'Compute the inner product: 1 + 1 + 1 − 3.'}]})},
  m5_dcdma:function(){m5_drill(document.getElementById('m5dcdma'),m5_DR.cdma)},
  m5_chm:function(){m5_match(document.getElementById('m5chm'),{prompt:'<p>Which technique does each statement describe?</p>',opts:['FDMA','TDMA','CDMA'],rows:[{t:'Needs guard bands between stations.',a:0},{t:'Each station must know exactly when its turn starts.',a:1},{t:'All stations transmit simultaneously over the same band.',a:2},{t:'Can send continuously, with low delay.',a:0},{t:'Needs extra processing to spread and despread with codes.',a:2},{t:'A station waits for its turn in every frame.',a:1}],why:'Guard bands and continuous sending: FDMA. Timing and waiting: TDMA. Simultaneous on one band, code processing: CDMA.'})},
  m5_take:function(){var nf=function(x){var v=parseFloat(String(x).replace(/,/g,''));return isFinite(v)?String(Math.round(v*1000)/1000):String(x)};
    typeCheck(document.getElementById('m5thA'),{prompt:'<p><b>(a)</b> FDMA: usable bandwidth per station, in MHz?</p>',answers:['2.625'],placeholder:'MHz',norm:nf,why:'3 guard bands × 0.5 = 1.5 MHz. Usable 12 − 1.5 = 10.5 MHz. Per station 10.5 ÷ 4 = <b>2.625 MHz</b>.',hints:[{match:function(r,n){return n==='3'},msg:'That ignores the guard bands.'},{match:function(r,n){return n==='2.5'},msg:'You subtracted 4 guard bands. With 4 bands there are only 3 gaps between neighbours.'},{match:function(r,n){return n==='2.875'},msg:'You subtracted a single guard band. There is one between each pair of adjacent bands.'}]});
    typeCheck(document.getElementById('m5thB'),{prompt:'<p><b>(b)</b> TDMA: duration of each time slot, in ms?</p>',answers:['5'],placeholder:'ms',norm:nf,why:'20 ms ÷ 4 stations = <b>5 ms</b>.'});
    typeCheck(document.getElementById('m5thB2'),{prompt:'<p><b>(b, cont.)</b> Maximum bits each station can send per frame?</p>',answers:['40000'],placeholder:'bits',norm:nf,why:'During its slot a station has the full 8 Mbps: 8×10⁶ × 5×10⁻³ = <b>40,000 bits</b> (40 kb). That works out to 2 Mbps per station on average.',hints:[{match:function(r,n){return n==='160000'},msg:'That\'s the whole 20 ms frame. Each station gets only its 5 ms slot.'},{match:function(r,n){return n==='40'},msg:'Units: 8 Mbps × 5 ms gives bits, not kilobits. Write it in bits.'},{match:function(r,n){return n==='10000'},msg:'The station uses the full 8 Mbps during its slot, not a quarter of it.'}]});
    typeCheck(document.getElementById('m5thC'),{prompt:'<p><b>(c)</b> CDMA: maximum data rate per station at 8 Mchips/s, in Mbps?</p>',answers:['1'],placeholder:'Mbps',norm:nf,why:'Each data bit is spread over 8 chips: 8 Mchips/s ÷ 8 = <b>1 Mbps</b> per station.',hints:[{match:function(r,n){return n==='8'},msg:'That\'s the chip rate. Every data bit costs 8 chips.'},{match:function(r,n){return n==='2'},msg:'Don\'t divide by the number of stations: they all send at the same time. Divide by the code length.'}]});
    predict(document.getElementById('m5thD'),{q:'<p><b>(d)</b> Which technique lets all four stations transmit at the same time over the same frequency band?</p>',options:['FDMA','TDMA','CDMA','None of them'],a:2,why:'CDMA. Each station multiplies its data by its own orthogonal code. The receiver correlates the combined signal with the wanted station\'s code (inner product, then ÷ N), which cancels the other stations to 0 and leaves that station\'s data.'})},
  m5_dchan:function(){m5_drill(document.getElementById('m5dchan'),m5_DR.chan)},
  m5_sum:function(){m5_match(document.getElementById('m5sum'),{prompt:'<p>Last sort. Who decides when a station sends?</p>',opts:['The station alone','A permission (slot, poll or token)','A fixed share (band, slot or code)'],rows:[{t:'CSMA/CD',a:0},{t:'Polling',a:1},{t:'TDMA',a:2},{t:'Token passing',a:1},{t:'CDMA',a:2},{t:'Pure ALOHA',a:0}],why:'Only "the station alone" can collide. Permission and fixed shares can\'t.'})}
});

Object.assign(WN3,{
  m5_open:'Predict: three stations ready at once under pure ALOHA; correct answer is that all three send and collide (all frames lost).',
  m5_ana:'Matching: sign-up list = Reservation, chair pointing = Polling, talking stick = Token passing.',
  m5_resfig:'Step-through of the textbook reservation figure (packets move right, rightmost first): frame 01101 under labels 54321 means stations 1,3,4 send; then 00001 means station 1; then 00000 nobody. Below it a type-in: 6 stations, frame 101100 under labels 654321, answer stations 3, 4, 6.',
  m5_dres:'Reservation drill with random frames: either read a frame (labels n..1, leftmost bit is station n) and list the stations, or write the frame for a given set of stations. DL.reservation computes it.',
  m5_poll:'Step-through of polling: Poll (Poll A, NAK, Poll B, Data, ACK) then Select (SEL, ACK, Data, ACK).',
  m5_pollq:'Predict: polling 5 idle secondaries costs 10 frames (Poll + NAK each). Type-in: poll A (no data), poll B (1 frame), select C (1 frame) = 9 frames total (2+3+4).',
  m5_tok:'Token ring simulator with stations A to D: the student toggles who has data and steps the token; holder sends then passes; a "holder crashes" button shows that a lost token stops all sending until token management regenerates it.',
  m5_rings:'Logical ring topologies: student picks physical, dual, bus or star ring and breaks a link. Physical ring stops; dual ring (FDDI, CDDI) uses the spare reverse ring; bus ring (Token Bus) has no such cable, the token carries the successor address; star ring (IBM Token Ring) hub bypasses the failed link.',
  m5_who:'Centerpiece: five stations, student chooses which have a frame ready and steps through random access, reservation, polling and token passing. Random access collides when 2 or more are ready; reservation costs one 5-minislot frame; polling costs Poll+NAK per idle station and Poll+ACK per busy one; token costs 5 passes. None of the controlled methods collide. A final table compares all four for the chosen stations.',
  m5_cmp:'Matching weak points: primary crash = Polling, time spent when idle = Reservation, lost special frame = Token passing, broken cable in a physical ring = Token passing.',
  m5_fam:'Family drill: random protocol name, student picks random access (ALOHA, slotted ALOHA, CSMA, CSMA/CD, CSMA/CA), controlled access (reservation, polling, token passing) or channelization (FDMA, TDMA, CDMA). Only random access can collide.',
  m5_ft:'Frequency x time plane for 4 stations: FDMA bands, TDMA slots, CDMA everyone overlapping; silencing a station leaves its band or slot empty (wasted) in FDMA and TDMA.',
  m5_fdma:'Predict: a silent station\'s FDMA band cannot be borrowed; it belongs to that station all the time (answer: No).',
  m5_tdma:'TDMA frequency-time view with silent-station toggles, then a type-in: 20 ms frame, 4 stations, answer 5 ms per slot.',
  m5_cdmap:'Predict: CDMA stations sending simultaneously is not a collision, because orthogonal codes let the receiver separate them.',
  m5_dot:'Inner-product explorer for the W4 codes (same code gives 4, different gives 0), then a type-in: [+1 +1 -1 -1]·[+1 -1 -1 +1] = 0.',
  m5_walsh:'Step-through building W1, W2, W4, W8 (bottom-right copy complemented), then a Walsh drill: write row r of W4/W8, inner product of two W8 rows (0 or 8), or smallest power-of-2 table for n stations. DL.walsh computes tables.',
  m5_enc:'Step-through of the textbook CDMA example with W4 codes: bits 0, 0, silent, 1 give channel [-1 -1 -3 +1]; station 2 decodes to -4/4 = -1 = bit 0; station 3 decodes to 0 = silent. The figure mislabels C2 as [+1 +1 +1 -1]; the correct W4 code is [+1 -1 +1 -1].',
  m5_mix:'Centerpiece 2, CDMA mixer: N = 4 or 8 stations with Walsh codes, student cycles each bit (1, 0, silent), sees each d·c row and the channel sum as a bar chart, and decodes any station by inner product / N. A toggle swaps station 2\'s code for the non-orthogonal [+1 +1 +1 -1], which makes decoding fail (e.g. default bits give channel [-1 -3 -3 +1], station 1 decodes to -1.5). DL.cdma computes everything.',
  m5_e2:'Exercise E2 type-ins, W4 codes, bits 1, 0, silent, 1: channel [+1 +1 -1 +3]; channel·c2 = -4 (bit 0); station 3 = silent (inner product 0).',
  m5_dcdma:'CDMA drill with random bits over W4 or W8: encode (type the channel vector) or decode one station (type the inner product and 0, 1 or silent). DL.cdma checks any case.',
  m5_chm:'Matching: guard bands = FDMA, exact timing = TDMA, simultaneous on same band = CDMA, continuous low delay = FDMA, code processing = CDMA, waiting for turn = TDMA.',
  m5_take:'Take-home type-ins: (a) FDMA (12 - 3x0.5)/4 = 2.625 MHz; (b) TDMA slot 20/4 = 5 ms and 8 Mbps x 5 ms = 40,000 bits per frame; (c) CDMA 8 Mchips/s / 8 = 1 Mbps; (d) predict: CDMA, separated by correlating with each station\'s orthogonal code.',
  m5_dchan:'Channelization numbers drill: FDMA per-station band with k-1 guard bands, TDMA slot = frame/k and bits = rate x slot, CDMA data rate = chip rate / code length. DL.fdma, DL.tdma, DL.cdmarate compute them.',
  m5_sum:'Final sort: who decides when a station sends. CSMA/CD and pure ALOHA = the station alone; polling and token passing = a permission; TDMA and CDMA = a fixed share.'
});

/* ===================== MODULE 5 CALCULATORS ===================== */
DL.walsh=function(a){var n=+(a&&a.n);if(!(n>=1&&n<=64&&(n&(n-1))===0))throw new Error('n must be a power of 2 from 1 to 64');return {n:n,rows:m5_walsh(n),rule:'W1=[+1]; W2N=[[WN,WN],[WN,-WN]]'}};
DL.walsh.doc='{n} -> {rows: the Walsh table W_n (n a power of 2, each row a station code)}';
DL.chipdot=function(a){var x=a&&a.a,y=a&&a.b;if(!Array.isArray(x)||!Array.isArray(y)||x.length!==y.length||!x.length)throw new Error('a and b must be number arrays of the same length');x=x.map(Number);y=y.map(Number);if(x.concat(y).some(function(v){return !isFinite(v)}))throw new Error('a and b must contain numbers');var pr=x.map(function(v,j){return v*y[j]});return {products:pr,inner:pr.reduce(function(s,v){return s+v},0)}};
DL.chipdot.doc='{a:[..], b:[..]} -> {products (element by element), inner (their sum)}';
DL.cdma=function(a){
  var bits=a&&a.bits;if(!Array.isArray(bits)||!bits.length)throw new Error('bits must be an array, one entry per station: 1, 0 or "silent"');
  var b=bits.map(function(x){if(x===1||x==='1')return 1;if(x===0||x==='0')return 0;if(x===null||/^s/i.test(String(x)))return null;throw new Error('each bit must be 1, 0 or "silent"')});
  var C=a.codes;if(C){if(!Array.isArray(C)||C.length!==b.length)throw new Error('codes must have one code per station');C=C.map(function(r){return r.map(Number)});var L=C[0].length;if(C.some(function(r){return r.length!==L}))throw new Error('all codes must have the same length')}
  else{var N=a.n?+a.n:1;while(N<b.length)N*=2;if(N<b.length||(N&(N-1)))throw new Error('n must be a power of 2 at least the number of stations');C=m5_walsh(N).slice(0,b.length)}
  var N2=C[0].length,d=b.map(m5_bitVal),contrib=C.map(function(r,i){return r.map(function(v){return v*d[i]})}),ch=[];for(var j=0;j<N2;j++){var s=0;for(var i=0;i<b.length;i++)s+=contrib[i][j];ch.push(s)}
  var dec=C.map(function(r,i){var ip=m5_dotp(ch,r),v=ip/N2;return {station:i+1,inner:ip,value:v,meaning:m5_meaning(v)}});
  return {N:N2,codes:C,d:d,contributions:contrib,channel:ch,decoded:dec,orthogonal:C.every(function(r,i){return C.every(function(q,k){return i===k||m5_dotp(r,q)===0})})};
};
DL.cdma.doc='{bits:[1,0,"silent",...], n?:Walsh size, codes?:[[...],...]} -> {d values, each d·c, channel sum, decoded per station (inner, value=inner/N, meaning), orthogonal}';
DL.cdmadecode=function(a){var ch=a&&a.channel,c=a&&a.code;if(!Array.isArray(ch)||!Array.isArray(c)||ch.length!==c.length)throw new Error('channel and code must be arrays of the same length');var r=DL.chipdot({a:ch,b:c}),v=r.inner/c.length;return {products:r.products,inner:r.inner,N:c.length,value:v,meaning:m5_meaning(v)}};
DL.cdmadecode.doc='{channel:[..], code:[..]} -> {products, inner, value = inner/N, meaning (bit 0, bit 1, silent)}';
DL.reservation=function(a){a=a||{};
  if(a.frame!=null){var f=String(a.frame).replace(/[\s,]/g,'');if(!/^[01]+$/.test(f))throw new Error('frame must be a string of 0s and 1s written under labels n..1');var n=f.length,st=[];for(var k=0;k<n;k++)if(f[k]==='1')st.push(n-k);return {n:n,labels:f.split('').map(function(_,k){return n-k}),stations:st.sort(function(x,y){return x-y}),dataFrames:st.length,note:'leftmost bit is station n, rightmost is station 1'}}
  var n2=+a.n,s=a.stations;if(!(n2>=1)||!Array.isArray(s))throw new Error('give {frame} or {n, stations:[...]}');var bits=[];for(var j=n2;j>=1;j--)bits.push(s.map(Number).indexOf(j)>=0?'1':'0');if(s.some(function(x){return !(x>=1&&x<=n2)}))throw new Error('stations must be between 1 and n');return {n:n2,frame:bits.join(''),labels:bits.map(function(_,k){return n2-k}),minislots:n2}};
DL.reservation.doc='{frame:"01101"} or {n, stations:[1,3,4]} -> stations that send (frame read under labels n..1) or the frame to write';
DL.polling=function(a){a=a||{};var n=+a.n;if(!(n>=1&&n<=26))throw new Error('n (number of secondaries, 1 to 26) is required');var hd=(a.hasData||[]).map(String),sel=(a.select||[]).map(String),seq=[];
  for(var i=1;i<=n;i++){var id=String(i);seq.push('Poll '+id);if(hd.indexOf(id)>=0){seq.push('Data '+id+'→P');seq.push('ACK P→'+id)}else seq.push('NAK '+id)}
  sel.forEach(function(id){seq.push('SEL →'+id,'ACK '+id+'→P','Data P→'+id,'ACK '+id+'→P')});
  var data=seq.filter(function(x){return /^Data/.test(x)}).length;return {sequence:seq,total:seq.length,data:data,control:seq.length-data}};
DL.polling.doc='{n, hasData:[station numbers], select:[stations the primary sends to]} -> {sequence of Poll/NAK/Data/ACK/SEL frames, total, data, control}';
DL.tokenring=function(a){a=a||{};var n=+a.n;if(!(n>=2&&n<=26))throw new Error('n (2 to 26 stations) is required');var hd=(a.hasData||[]).map(Number),st=+(a.start||1),seq=[];if(!(st>=1&&st<=n))throw new Error('start must be 1..n');
  for(var k=0;k<n;k++){var s=(st-1+k)%n+1;if(hd.indexOf(s)>=0)seq.push('Data '+s);seq.push('Token '+s+'→'+(s%n+1))}return {sequence:seq,tokenPasses:n,dataFrames:hd.length}};
DL.tokenring.doc='{n, hasData:[stations], start?} -> one full rotation: who sends in what order and the token passes';
DL.fdma=function(a){a=a||{};var B=+a.bandwidth,k=+a.stations,g=+(a.guard||0);if(!(B>0&&k>=1&&g>=0))throw new Error('bandwidth > 0, stations >= 1, guard >= 0 (same unit, e.g. MHz)');var tg=(k-1)*g,u=B-tg;if(u<=0)throw new Error('guard bands use up the whole bandwidth');return {guardBands:k-1,totalGuard:tg,usable:u,perStation:u/k}};
DL.fdma.doc='{bandwidth, stations, guard} (same unit, e.g. MHz) -> {guardBands = k-1, totalGuard, usable, perStation}';
DL.tdma=function(a){a=a||{};var F=+a.frame,k=+a.stations,R=+a.rate;if(!(F>0&&k>=1&&R>0))throw new Error('frame (ms) > 0, stations >= 1, rate (Mbps) > 0');var slot=F/k;return {slotMs:slot,bitsPerSlot:R*1e6*slot/1e3,bitsPerFrameAll:R*1e6*F/1e3,avgRatePerStationMbps:R/k}};
DL.tdma.doc='{frame (ms), stations, rate (aggregate Mbps)} -> {slotMs, bitsPerSlot (per station per frame), avgRatePerStationMbps}';
DL.cdmarate=function(a){a=a||{};var c=+a.chipRate,L=+a.chips;if(!(c>0&&L>=1))throw new Error('chipRate (Mchips/s) > 0 and chips (code length) >= 1');return {dataRateMbps:c/L,maxStations:L}};
DL.cdmarate.doc='{chipRate (Mchips/s), chips (code length)} -> {dataRateMbps = chipRate/chips, maxStations = code length}';

CH3_SCOPE+='Module 5 covers controlled access (reservation with n minislots, polling with poll and select, token passing with logical ring, token management and the physical, dual, bus and star ring topologies, and a comparison table showing none collide) and channelization (FDMA with guard bands, TDMA with slots, CDMA with chip sequences, their properties, data representation 0→-1 1→+1 silent→0, Walsh tables, encoding and decoding, and the FDMA/TDMA/CDMA take-home numbers); ';

LESSON.keyPoints.push(
  'Controlled access (reservation, polling, token passing) and channelization (FDMA, TDMA, CDMA) are collision-free: <mark>permission or a fixed share comes before sending</mark>. Random access lets each station decide alone, so it can collide.',
  'Polling: Poll = primary collects (Poll, NAK or Data + ACK); Select = primary delivers (SEL, ACK, Data, ACK). Reservation: n minislots, a 1 in minislot i lets station i send.',
  'CDMA: bit 0 → −1, bit 1 → +1, silent → 0. Channel = Σ dᵢ·cᵢ, and <mark>channel · cᵢ ÷ N = dᵢ</mark> because Walsh codes are orthogonal.'
);

QB.push(
{id:'Q3-25',sec:5,imp:1,kind:'written',form:'Original: written',src:'ours',
 prompt:'<p>Explain why collision is an issue in random-access protocols but not in controlled-access or channelization protocols.</p>',
 model:'<p>In <b>random access</b> no station is in charge and there is no schedule: each station decides <b>on its own</b> when to send (ALOHA, CSMA, CSMA/CD, CSMA/CA). Two stations can make that decision at the same time, so their signals overlap on the shared medium and collide.</p><p>In <b>controlled access</b> a station may send only after it has <b>permission</b>: its own reserved minislot, a poll from the primary, or the token. Only one station holds the right at a time, so two never start together.</p><p>In <b>channelization</b> the channel is <b>divided ahead of time</b>, and each station has its own frequency band (FDMA), time slot (TDMA) or code (CDMA). No station competes for another\'s share. In CDMA the signals do add up, but the orthogonal codes let the receiver separate them, so nothing is lost.</p>',
 points:['Random access: each station decides independently when to send (no permission, no schedule), so two can send at once and collide','Controlled access: a station sends only with permission (reservation, polling or token), so only one station sends at a time','Channelization: each station has its own pre-assigned band, slot or code, so stations do not compete for the same share'],
 why:'The deciding question is who decides when a station sends. Alone: collisions possible. Permission or a fixed share: no collisions.'}
);
