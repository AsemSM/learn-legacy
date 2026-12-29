/* ===================== MODULE 5: Controlled access and channelization ===================== */
S.push(
/* ---------- opener ---------- */
{s:5,t:'Module 5',h:'Controlled access and channelization: taking turns instead of fighting',
 idea:`<p>Module 4 ended with a whole family of protocols in which <b>every station decides on its own</b> when to send: ALOHA, CSMA, CSMA/CD and CSMA/CA. Each of them accepts that two stations will sometimes send at the same moment, and then spends effort detecting, avoiding or recovering from the <b>collision</b>, in which both overlapping frames are destroyed and must be sent again. When traffic is heavy, a large share of the channel's time goes to frames that never arrive.</p><p>So new protocols are needed, and this module takes the other road: <mark>make collisions impossible in the first place</mark>, by taking the decision to send away from the lone station. There are two ways to do that, and the module follows them in this order.</p>
<div class="grid2"><div class="box"><span class="k">Controlled access</span><span>A station sends only after it has <b>permission</b>. Three methods: <b>reservation</b> (reserve a slot first), <b>polling</b> (a primary station decides) and <b>token passing</b> (whoever holds the token sends).</span></div><div class="box"><span class="k">Channelization</span><span>The channel is <b>split ahead of time</b> in frequency, time or code, so each station has its own share. Three methods: <b>FDMA</b> (frequency), <b>TDMA</b> (time) and <b>CDMA</b> (code).</span></div></div>
<p>The model below plays one moment on a line shared by five stations, with stations 1, 3 and 4 holding a frame. In the top row each station decides alone: the three frames overlap and all three are lost. In the bottom row the stations wait for permission: the same three frames go out one after another and all three arrive. Tap a station to change who is ready. With a single frame ready both rows deliver it, which is why random access still wins when traffic is light. Chapter 4 returns to that trade with Ethernet.</p><p>Controlled access comes first, and it starts from a question every meeting has to answer: who may speak now?</p>`,
 b:`<div id="m5open"></div>`,after:'m5_open',
 key:'In random access, stations can collide and then recover by resending. Controlled access (permission first) and channelization (a share fixed in advance) make collisions impossible.'},

{s:5,id:'m5-journey',t:'The journey',h:'Taking turns instead of fighting',
 idea:`<p>The same stations, A to E, are tired of crashing on their shared channel. They choose to agree on turns before anyone talks. Either someone grants permission, or the channel is split up ahead of time.</p>
<svg viewBox="0 0 640 110" width="100%" role="img" aria-label="Controlled access: reservation, polling, token passing; channelization: FDMA, TDMA, CDMA" style="max-width:640px"><g font-size="12" text-anchor="middle" fill="currentColor"><g fill="none" stroke="currentColor"><rect x="2" y="4" width="140" height="30" rx="6"/><rect x="2" y="70" width="140" height="30" rx="6"/><path d="M144 19h20M144 85h20M302 19h20M462 19h20M302 85h20M462 85h20"/><rect x="166" y="4" width="134" height="30" rx="6"/><rect x="324" y="4" width="136" height="30" rx="6"/><rect x="484" y="4" width="146" height="30" rx="6"/><rect x="166" y="70" width="134" height="30" rx="6"/><rect x="324" y="70" width="136" height="30" rx="6"/><rect x="484" y="70" width="146" height="30" rx="6"/></g><text x="72" y="23">Ask permission</text><text x="72" y="89">Split the channel</text><text x="233" y="23">Reservation</text><text x="392" y="23">Polling</text><text x="557" y="23">Token passing</text><text x="233" y="89">FDMA</text><text x="392" y="89">TDMA</text><text x="557" y="89">CDMA</text></g></svg>
<p><b>Ask permission first</b> (controlled access):</p>
<ol><li>Each station books its turn in advance. That is <b>reservation</b>: a short reservation slot before each round says who sends.</li>
<li>Or one station, the primary, asks each of the others in turn. That is <b>polling</b>: nobody sends until the primary invites it.</li>
<li>Or a token passes from station to station. That is <b>token passing</b>: only the station holding the token may send.</li></ol>
<p><b>Split the channel ahead of time</b> (channelization):</p>
<ol start="4"><li>Give each station its own band of frequencies. That is <b>FDMA</b>: all talk at once on different bands.</li>
<li>Give each station its own time slot. That is <b>TDMA</b>: all use the full band, one slot each.</li>
<li>Give each station its own code. That is <b>CDMA</b>: all talk at once on the same band, and each receiver picks out its sender's code.</li></ol>
<p>Now let's look at each one closely, in this order.</p>`,
 key:'Controlled access asks permission first: reservation, polling, token passing. Channelization splits the channel ahead of time: FDMA by frequency, TDMA by time, CDMA by code.'},

/* ---------- controlled access ---------- */
{s:5,t:'Controlled access',h:'Controlled access: nobody talks without permission',
 idea:`<p>Picture a meeting. Nobody simply starts talking. Either you wrote your name on a sign-up list before the meeting began, or the chair points at you, or you are holding the talking stick that travels around the table. In each case <b>something other than your own wish</b> has settled that it is your turn before you open your mouth.</p><p>Controlled access works the same way. The stations <b>consult one another</b> to find which station has the right to send, and <mark>a station cannot send unless it has been authorized</mark>. What gives the authorization differs: a minislot the station marks in a frame every station reads, a primary station that asks it, or a token handed on by the station before it. In each case only one station holds the right at any moment, so two stations can never start together and no collision can happen. The three methods differ only in how the permission is given:</p>
<div class="steps"><div><span><b>Reservation</b>, the sign-up list: a station reserves a slot first, then sends in it.</span></div><div><span><b>Polling</b>, the chair: a primary station decides who sends.</span></div><div><span><b>Token passing</b>, the talking stick: whoever holds the token sends.</span></div></div>
<p>The model plays the three meeting rules at a table of five, with persons 1, 3 and 4 wanting a turn. Pick a rule and press Next turn to see who talks and what gave them the right. The sign-up list comes first in the module, because its permission is a single bit per station.</p>`,
 b:`<div id="m5ana"></div>`,after:'m5_ana',
 key:'In controlled access, a station sends only after it has been authorized (by its own reserved minislot, by the primary, or by the token), so only one station has the right to send at any moment and no collision can happen.'},

/* ---------- reservation ---------- */
{s:5,t:'Reservation',h:'Reservation: book your slot before you send',
 idea:`<p>The sign-up list becomes a short frame of bits. Time is divided into <b>intervals</b>, and each interval starts with a <b>reservation frame</b>. With <b>n</b> stations the reservation frame holds exactly <mark>n minislots, one per station</mark>, and each station owns one of them. A <b>minislot</b> is a very short slot, one bit wide in the figure, far shorter than a data frame. A station that has something to send writes a 1 in its own minislot; a station with nothing writes a 0. After the reservation frame, every station that wrote a 1 sends one data frame, and then the next interval starts with a new reservation frame.</p><p>The textbook figure has 5 stations. It labels the minislots <b>5 4 3 2 1</b> from left to right, so station 1 owns the <b>rightmost</b> minislot. An arrow along the top says the frames move to the right, so the block furthest to the right went out first, and time is read from right to left. The same holds inside a reservation frame: station 1's minislot, on the right, goes out first and station 5's last. Step through the three intervals.</p>`,
 b:`<div id="m5resfig"></div>`,after:'m5_resfig',
 steps:[
  {show:function(){return m5_resSvg([])},why:'The frames move to the right, so the <b>rightmost</b> block left first. Read the figure from right to left to follow time.'},
  {show:function(){return m5_resSvg([6])},why:'Interval 1 starts with the reservation frame <b>0 1 1 0 1</b> under the labels 5 4 3 2 1. The 1s sit under labels <b>4, 3 and 1</b>, so stations 1, 3 and 4 reserved.'},
  {show:function(){return m5_resSvg([5,4,3])},why:'The stations that reserved now send one data frame each: station 1, then station 3, then station 4, reading right to left. No other station touches the channel in the interval, so nothing can collide.'},
  {show:function(){return m5_resSvg([2,1])},why:'Interval 2 starts with <b>0 0 0 0 1</b>. Only the minislot under label 1 holds a 1, so only station 1 sends.'},
  {show:function(){return m5_resSvg([0])},why:'Interval 3 starts with <b>0 0 0 0 0</b>. Nobody reserved, so no data follows, yet the reservation frame was still sent: 5 minislots of overhead in an interval that carried no data.'}
 ],
 ex:`<p>The question to ask of every interval is which stations send. In interval 1 the frame is 0 1 1 0 1, whose 1s sit under labels 4, 3 and 1, so <b>stations 1, 3 and 4</b> send. In interval 2 the frame is 0 0 0 0 1, so only <b>station 1</b> sends. In interval 3 the frame is 0 0 0 0 0, so <b>nobody</b> sends.</p><p>The builder below draws an interval on the same kind of figure. Tap the stations that have data and change the number of stations n; the minislots, the data frames and the arrows between them redraw as you go.</p><div id="m5resb"></div>`,
 key:'With n stations, the reservation frame has n minislots, one per station, written under the labels n … 2 1. A 1 in minislot i means station i sends one data frame in the interval.'},

{s:5,t:'Reservation',h:'What reservation buys you, and what it costs',
 idea:`<p>The third interval of the reservation figure, a reservation frame of five 0s followed by no data at all, already shows the price of the method. A reservation system runs in two phases, over and over. In the <b>reservation phase</b> every station writes its request in its own minislot; in the <b>data phase</b> only the stations that reserved transmit, each in its reserved slot.</p>
<div class="grid2"><div class="box"><span class="k">Advantages</span><span>Data frames are <b>collision-free</b>, because every data slot has exactly one owner. The method is <b>efficient under medium to heavy load</b>, because then most minislots hold a 1 and one short reservation frame buys several full data frames; and access is <b>predictable and fair</b>: every station gets one minislot in every interval.</span></div><div class="box"><span class="k">Limitations</span><span>The reservation frame is <b>overhead</b>: it takes channel time in every interval, even an interval in which nobody sends. If a station reserves and then has nothing ready when its turn comes, or fails, its reserved slot passes empty and <b>wastes capacity</b>. The method is also <b>more complex</b> than random access, because every station must keep track of the intervals and its own minislot.</span></div></div>`,
 b:`<div id="m5rescost"></div>`,after:'m5_rescost',
 ex:`<p>The figure puts numbers on the trade. It measures time in minislot times and draws each data frame 10 minislots long; the textbook gives no frame sizes, so 10 is only for illustration. When stations 1, 3 and 4 have data, the frame is 0 1 1 0 1 and the interval lasts 5 + 3 × 10 = 35 minislot times, of which 5 ÷ 35 = 14% is reservation and 30 ÷ 35 = 86% is data. When nobody has data, the interval is the 5 minislots alone: 100% overhead.</p><p>Random access behaves the opposite way: it costs nothing when the channel is quiet and wastes whole frames in collisions when it is busy. Reservation always pays <mark>n minislots per interval</mark>, but under load it never loses a data frame to a collision.</p><p>In reservation each station grants itself a slot. The next method hands that decision to a single station.</p>`,
 key:'Reservation never lets data frames collide, but the reservation frame (n minislots) is sent every interval, even when no station has data.'},

/* ---------- polling ---------- */
{s:5,t:'Polling',h:'Polling: the primary runs the meeting',
 idea:`<p>Polling gives the whole decision to one referee, the chair of the meeting. One device is the <b>primary</b> station, the central controller; all the others are <b>secondary</b> stations. The primary <mark>determines which secondary may transmit</mark>, and a secondary never sends unless the primary has just asked it to. Every exchange runs through the primary, in one of two directions:</p>
<div class="grid2"><div class="box"><span class="k">Poll: the primary wants to receive</span><span>It asks each secondary in turn whether it has anything to send. A secondary with nothing answers <b>NAK</b> (negative acknowledgment, here meaning nothing to send). A secondary with data sends its <b>Data</b>, and the primary answers <b>ACK</b> (acknowledgment: received).</span></div><div class="box"><span class="k">Select: the primary has data to send</span><span>It first sends <b>SEL</b> (select) to warn the secondary, waits for the secondary's <b>ACK</b> saying it is ready, then sends the <b>Data</b> and receives an <b>ACK</b> back.</span></div></div>
<p>Because everything passes through the primary, the primary is also the weak spot: <b>if the primary fails, the whole system goes down</b>. The stepper plays the textbook's two exchanges between the primary and stations A and B, poll first, then select.</p>`,
 b:`<div id="m5poll"></div>`,after:'m5_poll',
 steps:[
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll']])},why:'<b>Poll, step 1.</b> The primary asks A whether it has anything to send.'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK']])},why:'<b>Step 2.</b> A has nothing, so it answers NAK. Two frames spent and no data moved: the overhead of polling.'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK'],['P','B','Poll']])},why:'<b>Step 3.</b> The primary moves on and polls B.'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK'],['P','B','Poll'],['B','P','Data']])},why:'<b>Step 4.</b> B has a frame, so it sends its Data to the primary. B speaks only because it was asked.'},
  {show:function(){return m5_seqSvg('Poll',[['P','A','Poll'],['A','P','NAK'],['P','B','Poll'],['B','P','Data'],['P','B','ACK']])},why:'<b>Step 5.</b> The primary acknowledges B\'s frame with an ACK, and the poll of B is complete.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL']])},why:'<b>Select, step 1.</b> Now the primary has data for B. It does not send the data straight away: it first sends <b>SEL</b> to tell B a frame is coming.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL'],['B','P','ACK']])},why:'<b>Step 2.</b> B answers ACK: it is ready to receive.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL'],['B','P','ACK'],['P','B','Data']])},why:'<b>Step 3.</b> Only now does the primary send the Data.'},
  {show:function(){return m5_seqSvg('Select',[['P','B','SEL'],['B','P','ACK'],['P','B','Data'],['B','P','ACK']])},why:'<b>Step 4.</b> B acknowledges the data. A select costs 3 control frames (SEL, ACK, ACK) for 1 data frame.'}
 ],
 key:'In Poll, the primary collects data: it sends Poll, and the secondary answers NAK if it has nothing or sends Data, which the primary ACKs. In Select, the primary delivers data: SEL, ACK, Data, ACK.'},

{s:5,t:'Polling',h:'Counting the cost of polling',
 idea:`<p>Polling inherits the strengths of controlled access. It is <b>collision-free</b>, since only the station that was asked may speak; <b>fair and predictable</b>, since every secondary is polled in turn; and it <b>works well under heavy load</b>, when most polls find a frame waiting.</p><p>Its costs come from the same design. Every Poll and every NAK is a <b>control frame</b> that carries no data, so under light load most of the traffic is overhead. A station with something urgent must <b>wait until it is polled</b>. And the primary is a <b>single point of failure</b>.</p>`,
 b:`<div id="m5pollb"></div>`,after:'m5_pollq',
 ex:`<p>The ladder diagram counts one round. The primary polls A, which has nothing; polls B, which has one frame; then selects C to deliver one frame to it. Each kind of exchange has a fixed size: a poll that finds nothing is Poll + NAK = <b>2</b> frames, a poll that finds a frame is Poll + Data + ACK = <b>3</b> frames, and a select is SEL + ACK + Data + ACK = <b>4</b> frames. The round costs 2 + 3 + 4 = <b>9 frames</b>, and only 2 of them carry data.</p><p>Reservation needs a list and polling needs a referee. The third method, after two quick checks, needs neither.</p>`,
 key:'Polling never collides. But under light load most frames are Poll and NAK control frames, and if the primary fails, no station can send.'},

{s:5,t:'Check · reservation and polling',src:'Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 4',q:'Five stations use reservation. The reservation frame, written under the labels 5 4 3 2 1 like the textbook figure, is 0 0 1 1 0. Which stations send data in this interval?',
 o:['Stations 2 and 3','Stations 3 and 4','Stations 1, 4 and 5','All five, since every station owns a minislot'],a:0,
 why:'Line the bits up with their labels: label 5 has 0, label 4 has 0, label 3 has 1, label 2 has 1, label 1 has 0. The 1s are in minislots <b>3 and 2</b>, so stations 2 and 3 send.',
 whyNot:{1:'That reads the bits as if the leftmost were station 1. The labels run 5 4 3 2 1, so the leftmost bit is station 5.',2:'Those are the stations with a 0. A 0 means "nothing to send".',3:'Every station owns a minislot, but only the ones that wrote a 1 get a data slot.'},
 hint:'Write the label above each bit before you read it.'},

{s:5,t:'Check · polling',src:'Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 6',q:'In a polling system, the primary has a frame to deliver to secondary B. What does the primary send first?',
 o:['A Poll frame to B','A SEL frame, then it waits for B\'s ACK','The Data frame, then it waits for B\'s ACK','Nothing, it waits for B to send a NAK'],a:1,
 why:'Delivering data to a secondary is <b>select</b>. The primary sends SEL first and waits for B\'s ACK (B is ready). Then it sends the Data, and B answers with an ACK.',
 whyNot:{0:'Poll is for the other direction: the primary asking a secondary if it has data to send.',2:'The primary has to know B is ready to receive before it sends data. That\'s what SEL and the first ACK are for.',3:'A NAK is a secondary\'s answer to a Poll ("nothing to send"). It has nothing to do with the primary sending.'},
 hint:'Which direction is the data going: into the primary or out of it?'},

/* ---------- token passing ---------- */
{s:5,t:'Token passing',h:'Token passing: hold the stick, then talk',
 idea:`<p>In token passing the permission itself travels from station to station: <mark>holding the token is the right to send</mark>.</p><p>The stations form a <b>logical ring</b>: each one has a <b>predecessor</b>, the station before it in the ring, and a <b>successor</b>, the station after it. A special small packet called the <b>token</b> circulates around the ring. When a station receives the token and has data, it sends for a limited time, then passes the token to its successor. A station with no data passes the token on at once. Only one token exists, so only one station sends at any moment and frames never collide.</p>
<h3 class="tk-sh">Token management</h3><p>A token can be held too long, lost or destroyed, so the network has to manage it:</p>
<div class="steps"><div><span><b>Limit the holding time</b>, so that no station keeps the token forever and every other station gets a turn within a known time.</span></div><div><span><b>Detect a lost or destroyed token</b>, for example when the station holding it crashes, and create a new one; until then nobody may send.</span></div><div><span><b>Assign priorities</b> to stations and to types of data, so that urgent traffic can go first.</span></div><div><span><b>Make low-priority stations release the token</b> to high-priority ones: a station holding the token with only low-priority data hands it on when a higher-priority station is waiting.</span></div></div>`,
 b:`<div id="m5tok"></div>`,after:'m5_tok',
 ex:`<p>One round on four stations A, B, C and D, with A and C holding frames. A receives the token and sends its frame for a limited time, then releases the token to B. B has no data, so it passes the token straight to C. C sends its frame and passes the token to D, and D, with nothing to send, passes it back to A. Only the holder ever sends.</p><p>Like polling, token passing is collision-free and fair: every station gets the token once per round, in ring order. It stays stable under heavy load, because the limited holding time caps how long any station waits, however busy the others are. Its costs are token management, the wait for the token to come round, and more complexity than random access. The token's path is called a ring, but the cables underneath need not form one.</p>`,
 key:'Holding the token is the permission to send. A station sends only while it holds the token, for a limited time, then passes the token to its successor.'},

{s:5,t:'Token passing',h:'Four ways to wire a logical ring',
 idea:`<p>A <b>logical ring</b> is the <b>order in which the token travels</b>, from each station to its successor. The cables underneath do not have to form a ring, and four wirings are in use. What separates them is the answer to one question: <b>what happens when one link breaks?</b></p>
<div class="grid2"><div class="box"><span class="k">Physical ring</span><span>Each station is wired to the next. Simple, but <b>one broken link stops every station from sending</b>, because the token cannot get past the break.</span></div><div class="box"><span class="k">Dual ring</span><span>A second, spare ring runs in the <b>reverse</b> direction. If the main ring breaks, traffic uses the spare. Used by <b>FDDI</b> and <b>CDDI</b>, the fibre and copper versions of the same dual-ring LAN.</span></div><div class="box"><span class="k">Bus ring</span><span>Stations sit on a shared bus, and the ring exists only in software. Each station knows the address of its successor, and <b>the token carries its successor's address</b>: every station hears the token on the bus, but only the addressed station takes it. Following the addresses from station to station closes the ring. A bus has no ring cable to break. Used by <b>Token Bus</b>.</span></div><div class="box"><span class="k">Star ring</span><span>Every station is wired to a <b>hub</b>, and the ring runs inside the hub, which <b>bypasses a failed link</b>. Used by <b>IBM Token Ring</b>.</span></div></div><p>All three controlled-access methods have now paid for their permission in some way: minislots, Polls and NAKs, or token passes. The next slide puts the three side by side, with random access for comparison.</p>`,
 b:`<div id="m5rings"></div>`,after:'m5_rings',
 key:'On a physical ring, one broken link stops the token for everyone. A dual ring (FDDI) switches to its spare reverse ring. In a star ring (IBM Token Ring), the hub bypasses the failed link. A bus ring (Token Bus) has no ring cable at all, because the token carries its successor\'s address.'},
{s:5,t:'Controlled access compared',h:'Reservation, polling and token passing side by side',
 idea:`<p>Reservation, polling and token passing are three different permission systems, and each has its own overhead and its own weak point. Read the table row by row: the overhead is what the permission system costs every time, and the weak point is where the method loses most, either a cost it pays even when idle or a part whose failure stops everyone.</p>
<div class="tbl"><table class="plain"><thead><tr><th>Method</th><th>Who grants the right?</th><th>Overhead</th><th>Weak point</th></tr></thead><tbody>
<tr><td><b>Reservation</b></td><td>The station itself, in its own minislot</td><td>Reservation frame every interval</td><td>Minislots sent even when no station has data</td></tr>
<tr><td><b>Polling</b></td><td>The primary station</td><td>Poll, select, NAK and ACK frames</td><td>A failed primary stops every station</td></tr>
<tr><td><b>Token passing</b></td><td>Whoever holds the token</td><td>Token circulation and management</td><td>Lost token; a broken link on a physical ring</td></tr></tbody></table></div>
<p>Which of the three has collisions? <mark>None, because permission comes before sending.</mark></p>`,
 b:`<div id="m5cmp"></div>`,after:'m5_cmp',
 ex:`<p>The figure tests each row on four stations, with stations 1 and 3 holding a frame. Under <b>random access</b>, both stations decide to send at once: the two frames collide, neither arrives, and both <b>back off</b>, that is, wait a random time and try again, as in module 4. Under the three controlled methods both frames arrive. Normally, reservation sends the frame 0 1 0 1 under the labels 4 3 2 1 and then 2 data frames; polling sends 4 Polls, 2 NAKs, 2 Data and 2 ACKs, 10 frames in all; the token makes 4 passes. When nobody has data, reservation still sends 4 minislots, polling still sends 4 Polls and 4 NAKs (8 control frames), and the token still makes 4 passes. When the primary crashes only polling stops; when the token is lost, or a physical-ring cable breaks, only token passing stops.</p><p>Now suppose only station 1 had a frame. Random access would send it at once with no extra frames at all, while reservation would still send 4 minislots, polling 4 Polls, 3 NAKs and an ACK, and the token 4 passes. With many stations ready random access wastes whole frames in collisions; with few ready, controlled access wastes control frames. <b>Which family wastes less depends on how many stations have data.</b></p><p>Class activity E1 asks the underlying question directly: why do only random-access stations collide?</p>`,
 key:'Reservation, polling and token passing never collide. They differ in who grants the right to send (the station\'s own minislot, the primary, or the token) and in what failure stops them (a failed primary stops polling, a lost token stops token passing).'},

{s:5,t:'Class activity E1',h:'Why collisions belong to random access only',
 idea:`<div class="box tk-act"><span class="k">Class activity E1</span><div><p>a. Which of these is a random-access protocol? A. CSMA/CD &nbsp; B. Polling &nbsp; C. TDMA</p><p>b. Why is collision an issue in random access but not in controlled access or channelization?</p></div></div><p>Part a sorts three protocols into the three families of multiple access: random access from module 4, and the controlled access and channelization of this module. Part b asks what the families do differently. Both parts turn on one question: <mark>who decides when a station sends</mark>. Try both parts before reading the working below.</p><div class="tbl"><table class="plain"><tr><th>Part</th><th>Working</th><th>Answer</th></tr><tr><td>a</td><td>In CSMA/CD each station senses the line, decides by itself to send, and detects a collision afterwards: random access, from module 4. Polling sends only when the primary asks: controlled access. TDMA sends only in a time slot assigned ahead of time: channelization, which the next slides take up.</td><td><b>A</b>, CSMA/CD</td></tr><tr><td>b</td><td>A collision needs two stations that each decide "send now" without knowing what the other decided. Random access lets every station make that decision alone, so two can start together. Controlled access replaces the decision with a permission (a reserved minislot, a poll or the token) that one station holds at a time. Channelization gives each station its own band, slot or code in advance, so no station competes for another's share.</td><td>Only random access leaves the decision to the lone station</td></tr></table></div>`,
 b:`<div id="m5why"></div>`,after:'m5_why',
 ex:`<p>The figure plays the same new frames, five stations over ten slots, under both rules. Under random access every slot with two or more new frames is a collision. With permission one station sends per slot and the others wait their turn: nothing collides, and the price is waiting.</p><div class="box tk-why"><span class="k">A common slip</span><div><p>CSMA/CA, whose name says it avoids collisions, is still random access. Each station still decides alone when to send; the waiting and back-off of CSMA/CA only make a collision less likely. Avoiding collisions is not the same as removing the lone decision.</p></div></div><p>Controlled access settles who may send one frame at a time. Channelization settles it once, in advance, by splitting the channel itself.</p>`,
 key:'A collision needs two stations that each decide "send now" without knowing about the other. Controlled access replaces that decision with permission, and channelization gives each station its own band, slot or code, so neither family can collide.'},

/* ---------- channelization ---------- */
{s:5,t:'Channelization',h:'Channelization: split the channel ahead of time',
 idea:`<p>Channelization does the sharing once, ahead of time. Picture four pairs of people who all need to talk. You could give each pair <b>its own room</b>; you could let them use one room <b>in shifts</b>; or you could put them all in one room at once, each pair speaking <b>a different language</b>, so that each listener follows only its own partner.</p><p>Those are the three channelization methods. The available bandwidth is shared in <b>frequency</b>, in <b>time</b> or by <b>code</b>:</p>
<div class="steps"><div><span><b>FDMA</b>, frequency-division multiple access: each station gets its own frequency band.</span></div><div><span><b>TDMA</b>, time-division multiple access: each station gets its own time slot.</span></div><div><span><b>CDMA</b>, code-division multiple access: each station gets its own code.</span></div></div>
<p>Nobody asks for permission frame by frame: <mark>the share is assigned in advance and belongs to the station</mark>, whether it uses it or not. The figure draws the channel as a plane of frequency against time for each method, with four stations A to D and station C silent, so it shows where each share lives and what a silent station costs.</p>`,
 b:`<div id="m5ft"></div>`,after:'m5_ft',
 key:'FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station\'s band, slot or code is assigned in advance and stays its own, even when it is silent.'},

{s:5,t:'FDMA',h:'FDMA: every station gets its own band',
 idea:`<p>The first way to split is by frequency. The channel's <b>bandwidth is divided into frequency bands</b>, and each station is allocated one. <mark>The band belongs to that station all the time</mark>: it can send whenever it likes, continuously, without waiting for anyone.</p><p>In the textbook figure, stations 1, 2 and 4 send data, each in its own band, and all three bands appear on the common channel at the same time. Station 3 is <b>silent</b>, so its band stays empty, and no other station is allowed to use it.</p><p>Neighbouring bands can bleed into each other, so real systems leave small unused gaps called <b>guard bands</b> between adjacent bands. A guard band sits only <b>between</b> two neighbours, so k bands need k − 1 guard bands.</p>`,
 b:`<div id="m5fdma"></div>`,after:'m5_fdma',
 ex:`<p>A 12 MHz channel shared by 4 stations with no guard bands gives each station 12 ÷ 4 = <b>3 MHz</b>, all the time. With guard bands, the 4 bands need 4 − 1 = 3 gaps, and the 3 gaps come out of the 12 MHz before it is divided; the take-home activity at the end of the module works that case.</p><p>FDMA's strengths follow from owning a band: it is simple, a station transmits continuously, and its delay is low. Its limits follow too: an idle band is wasted, the guard bands cost bandwidth, and the number of stations is limited by how many bands fit. Splitting time instead of frequency gives the next method.</p>`,
 key:'In FDMA each station owns its own frequency band all the time. When a station is silent, its band stays empty and nobody else may use it. k bands need k − 1 guard bands between them.'},

{s:5,t:'TDMA',h:'TDMA: every station gets its own time slot',
 idea:`<p>The second way to split is by time. The stations <b>share the channel in time</b>: time is cut into repeating <b>TDMA frames</b>, and each TDMA frame into one <b>slot</b> per station. A TDMA frame is a repeating cycle of slots, not a data frame: the data a station sends travels inside its slot. <mark>A station sends only in its own slot</mark>, and during that slot it has the whole bandwidth.</p><p>In the figure each TDMA frame lasts 20 ms and holds four slots, so each slot lasts 20 ÷ 4 = 5 ms. Stations 1, 2 and 4 fill their slots, and station 3 is silent, so slot 3 goes out <b>empty</b> in every frame: the slot stays reserved for station 3.</p><p>Because a station sends at the full channel rate during its slot, the number of bits it can send per frame is <b>rate × slot time</b>, with the slot time in seconds.</p><p>TDMA pays costs that FDMA does not. Every station must know exactly when its slot starts, so the stations need <b>precise time synchronization</b>. A station must also <b>wait for its turn</b>, and the framing and slot management add overhead. In return TDMA is collision-free, loses no frequency to guard bands, fills every slot with data when all stations are busy, and supports many stations, since adding one only adds a slot.</p>`,
 b:`<div id="m5tdma"></div>`,after:'m5_tdma',
 key:'In TDMA each station owns one slot in every frame and uses the whole bandwidth during that slot, so it sends rate × slot time bits per frame. A silent station\'s slot goes out empty, and all stations need precise time synchronization.'},

{s:5,t:'Check · FDMA and TDMA',src:'Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 16',q:'Four stations share a channel with TDMA. In one frame, station 3 has nothing to send. What happens to slot 3?',
 o:['It goes out empty: the slot belongs to station 3','Station 4 moves into it so no time is wasted','The other stations compete for it with CSMA','The frame shrinks to three slots'],a:0,
 why:'In channelization the share is fixed in advance. Slot 3 belongs to station 3 in every frame, so it\'s <b>wasted</b> when station 3 is silent.',
 whyNot:{1:'Nobody else may use another station\'s slot. Handing out slots only to stations that have data is what reservation does, not TDMA.',2:'Then two stations could collide. TDMA has no contention at all.',3:'The frame length is fixed, which is what lets every station find its slot.'},
 hint:'Who owns slot 3, even when it\'s idle?'},

/* ---------- CDMA ---------- */
{s:5,t:'CDMA',h:'CDMA: everyone talks at once, in different languages',
 idea:`<p>FDMA gives each station its own band and TDMA its own time. CDMA gives neither. <b>One channel occupies the whole bandwidth</b>, and <mark>all stations send at the same time</mark>; what keeps them apart is that <b>each station uses a different code</b>.</p><p>The picture is the one-room case of channelization: several pairs in one room, each pair speaking a different language. A listener who knows Arabic follows the Arabic conversation clearly while the other languages blur into background. Nobody waited, and nobody got a corner of the room.</p><p>In the textbook example four stations share the channel. Each station i turns its bit into a number <b>d<sub>i</sub></b>, multiplies it by its own code <b>c<sub>i</sub></b>, a short list of +1s and −1s, and sends the product d<sub>i</sub>·c<sub>i</sub>. The channel carries the <b>sum</b> of everything sent: d<sub>1</sub>·c<sub>1</sub> + d<sub>2</sub>·c<sub>2</sub> + d<sub>3</sub>·c<sub>3</sub> + d<sub>4</sub>·c<sub>4</sub>. In the example stations 1 to 4 send bit 0, bit 0, nothing and bit 1, and the channel carries the single sequence [−1 −1 −3 +1]. The next three slides build what those numbers mean: what a code is, how bits become numbers, and how a receiver pulls one station back out of the sum.</p>`,
 b:`<div id="m5cdmap"></div>`,after:'m5_cdmap',
 key:'In CDMA every station sends over the whole band at the same time, each with its own code. The channel carries the sum of every station\'s d·c.'},

{s:5,t:'CDMA',h:'Chip sequences and the rules that make CDMA work',
 idea:`<p>A station's code is a <b>chip sequence</b>: a list of +1s and −1s, each entry called a <b>chip</b>. All codes in one system have the same length, <b>N chips</b>, and a set of N-chip codes serves at most N stations; the textbook's examples use 4 stations and N = 4. (The next slide shows why N must be a power of 2, so 7 stations get 8-chip codes.) To compare two sequences CDMA uses the <b>inner product</b>, written with a dot: multiply the two sequences element by element, then add the results. For example, [+1 +1 −1 −1]·[+1 +1 +1 +1] multiplies to +1, +1, −1 and −1, which add to 0.</p><p>Five properties of chip sequences do all the work, here with N = 4:</p>
<div class="tbl"><table class="plain mono-t"><thead><tr><th>Property (codes of N chips)</th><th>Example, N = 4</th></tr></thead><tbody>
<tr><td>N elements per sequence</td><td>[+1 +1 −1 −1]</td></tr>
<tr><td>Scalar × sequence: multiply every element</td><td>2·[+1 +1 −1 −1] = [+2 +2 −2 −2]</td></tr>
<tr><td>Sequence · itself = N</td><td>[+1 +1 −1 −1]·[+1 +1 −1 −1] = 4</td></tr>
<tr><td>Sequence · another = 0</td><td>[+1 +1 −1 −1]·[+1 +1 +1 +1] = 0</td></tr>
<tr><td>Sum of two = a sequence (add element by element)</td><td>[+1 +1 −1 −1] + [+1 +1 +1 +1] = [+2 +2 0 0]</td></tr></tbody></table></div>
<p>The two middle rows are the key. A code with itself gives N, because each chip meets itself, +1 × +1 and −1 × −1 both give +1, and N of those +1s are added. <mark>A code with any other code gives 0</mark>: for two different codes of the set, half of their chips agree and half disagree (in the example, chips 1 and 2 agree, chips 3 and 4 do not), so the +1s and −1s cancel. Codes with that property are called <b>orthogonal</b>, and orthogonality is what will let a receiver pick one station out of the sum.</p>`,
 b:`<div id="m5dot"></div>`,after:'m5_dot',
 key:'To take an inner product, multiply two sequences element by element, then add the results. A code with itself gives N, and two different (orthogonal) codes give 0.'},

{s:5,t:'CDMA',h:'Data as numbers, and Walsh tables for the codes',
 idea:`<p>Before the codes can carry data, the data has to become numbers too, so that it can be multiplied: <mark>bit 0 → −1, bit 1 → +1, silent → 0</mark>. A silent station sends 0 × its code, a sequence of zeros, which adds nothing to the channel.</p><p>The codes themselves come from a <b>Walsh table</b>, a square table whose rows are orthogonal to one another; each row is one station's chip sequence. The tables are built by doubling:</p>
<div class="steps"><div><span>Start with <b>W<sub>1</sub> = [+1]</b>.</span></div><div><span>To get <b>W<sub>2N</sub></b>, place <b>four copies of W<sub>N</sub></b> in a 2 × 2 block and <b>complement the last one</b>, the bottom-right copy, flipping every sign.</span></div></div>
<p>Because the table only ever doubles, <b>N must be a power of 2</b>: W<sub>2</sub>, W<sub>4</sub>, W<sub>8</sub>, W<sub>16</sub>. Seven stations would need W<sub>8</sub>, with one row unused.</p>`,
 b:`<div id="m5walsh"></div>`,after:'m5_walsh',
 steps:[
  {show:function(){return m5_walshHTML(1)},why:'W<sub>1</sub> is a single chip, +1. Every larger table is built from it.'},
  {show:function(){return m5_walshHTML(2)},why:'W<sub>2</sub>: four copies of W<sub>1</sub>, the bottom-right one complemented to −1. Rows: [+1 +1] and [+1 −1]. Their inner product: (+1)(+1) + (+1)(−1) = 1 − 1 = 0.'},
  {show:function(){return m5_walshHTML(4)},why:'W<sub>4</sub>: four copies of W<sub>2</sub>, the shaded bottom-right block flipped. These four rows are the codes of the textbook example: c<sub>1</sub> = [+1 +1 +1 +1], c<sub>2</sub> = [+1 −1 +1 −1], c<sub>3</sub> = [+1 +1 −1 −1], c<sub>4</sub> = [+1 −1 −1 +1].'},
  {show:function(){return m5_walshHTML(8)},why:'W<sub>8</sub>: the same rule again. Rows 1 to 4 are the rows of W<sub>4</sub> written twice; rows 5 to 8 are the rows of W<sub>4</sub> followed by the same row with every sign flipped. Eight orthogonal codes of 8 chips each.'}
 ],
 key:'CDMA sends bit 0 as −1, bit 1 as +1, and silence as 0. W2N is four copies of WN with the bottom-right copy complemented, [WN WN ; WN −WN], so N is always a power of 2.'},

{s:5,t:'Check · Walsh table size',src:'Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 19',q:'You need CDMA codes for 5 stations from a Walsh table. What is the smallest table you can use?',
 o:['W<sub>4</sub>','W<sub>5</sub>','W<sub>8</sub>','W<sub>10</sub>'],a:2,
 why:'Walsh tables only double (W<sub>2N</sub> is built from W<sub>N</sub>), so N must be a power of 2. The first one with at least 5 rows is <b>W<sub>8</sub></b>, and 3 rows go unused.',
 whyNot:{0:'W<sub>4</sub> has only 4 rows, so one station would have no code.',1:'There is no W<sub>5</sub>: 5 isn\'t a power of 2.',3:'There is no W<sub>10</sub> either, and it would be bigger than needed anyway.'},
 hint:'How is each Walsh table built from the previous one?'},

{s:5,t:'CDMA',h:'Encode by adding, decode with an inner product',
 idea:`<p>With the data turned into numbers and the codes taken from W<sub>4</sub>, the textbook example can be worked in full.</p><h3 class="tk-sh">Encoding</h3><p>Every station multiplies its data value d<sub>i</sub> (−1, +1 or 0) by its code c<sub>i</sub>, and the channel adds all the products chip by chip: <b>channel = d<sub>1</sub>·c<sub>1</sub> + d<sub>2</sub>·c<sub>2</sub> + … + d<sub>N</sub>·c<sub>N</sub></b>.</p><h3 class="tk-sh">Decoding</h3><p>To read station i, a receiver takes the inner product of the channel with <b>c<sub>i</sub></b> and divides by N: <mark>channel · c<sub>i</sub> ÷ N = d<sub>i</sub></mark>. Then −1 means bit 0, +1 means bit 1, and 0 means the station was silent.</p><div class="box tk-why"><span class="k">Why the other stations vanish</span><div><p>channel · c<sub>i</sub> = d<sub>1</sub>(c<sub>1</sub>·c<sub>i</sub>) + d<sub>2</sub>(c<sub>2</sub>·c<sub>i</sub>) + … Every term whose code differs from c<sub>i</sub> is 0, because different codes are orthogonal. Only d<sub>i</sub>(c<sub>i</sub>·c<sub>i</sub>) = d<sub>i</sub> × N survives, and dividing by N leaves d<sub>i</sub>.</p></div></div>`,
 b:`<div id="m5enc"></div>`,after:'m5_enc',
 steps:[
  {show:function(){return m5_encStep(0)},why:'The textbook example: station 1 sends bit 0, station 2 sends bit 0, station 3 is silent, station 4 sends bit 1. As numbers: d = (−1, −1, 0, +1).'},
  {show:function(){return m5_encStep(1)},why:'Each station multiplies its value by its W<sub>4</sub> code. Station 3 sends all zeros, so it adds nothing to the channel.'},
  {show:function(){return m5_encStep(2)},why:'The channel adds the four rows chip by chip: <b>[−1 −1 −3 +1]</b>. This one sequence carries all four stations at once.'},
  {show:function(){return m5_encStep(3)},why:'To read station 2, multiply the channel by c<sub>2</sub> = [+1 −1 +1 −1] element by element: [−1 +1 −3 −1].'},
  {show:function(){return m5_encStep(4)},why:'Add them: −1 + 1 − 3 − 1 = <b>−4</b>. Divide by N = 4: <b>−1</b>, which is <b>bit 0</b>. Station 2 is decoded, even though four stations shared the channel.'},
  {show:function(){return m5_encStep(5)},why:'Station 3 is decoded the same way: [−1 −1 −3 +1]·[+1 +1 −1 −1] = −1 − 1 + 3 − 1 = <b>0</b>, and 0 ÷ 4 = 0, so station 3 was <b>silent</b>.'}
 ],
 ex:`<p>The price of CDMA is length: every data bit goes out as N chips. With 4-chip codes the line carries 4 chips for each data bit, so a station's data rate is the <b>chip rate ÷ N</b>, where the <b>chip rate</b> is the number of chips the line sends per second. The take-home activity at the end of the module uses that rule with 8-chip codes.</p><p class="muted">The textbook figure prints station 2's code as [+1 +1 +1 −1] and d<sub>2</sub>·c<sub>2</sub> as [−1 −1 −1 +1]. That is a misprint: the figure's own channel [−1 −1 −3 +1] and its decoding of station 2 both use [+1 −1 +1 −1], the W<sub>4</sub> row, and so does this lesson.</p><div class="box tk-why"><span class="k">What the misprint would do</span><div><p>The misprinted code is not orthogonal to c<sub>1</sub> = [+1 +1 +1 +1]: [+1 +1 +1 −1]·[+1 +1 +1 +1] = 1 + 1 + 1 − 1 = 2, not 0. Had station 2 really used it, it would send −1 × [+1 +1 +1 −1] = [−1 −1 −1 +1], the channel would be [−1 −3 −3 +1], and decoding station 1 would give −1 − 3 − 3 + 1 = −6, and −6 ÷ 4 = −1.5, which is no bit at all: part of station 2's signal leaks into station 1's result. <b>Decoding works only because the codes are orthogonal.</b></p></div></div>`,
 key:'The channel carries Σ dᵢ·cᵢ. To read station i, compute channel · cᵢ ÷ N: −1 means bit 0, +1 means bit 1, and 0 means station i was silent. Each data bit costs N chips, so data rate = chip rate ÷ N.'},

{s:5,t:'Check · CDMA decoding',src:'Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20',q:'A receiver computes channel · c<sub>3</sub> and gets 0. What did station 3 send?',
 o:['Bit 0','Bit 1','Nothing: station 3 was silent','A collision happened, so the bit is lost'],a:2,
 why:'0 ÷ N = 0, and the value 0 stands for <b>silence</b>. Bit 0 would have given −N, which divides to −1.',
 whyNot:{0:'This is the trap. Bit 0 is sent as −1, so it decodes to channel·c = −N, not 0.',1:'Bit 1 is +1, so it would give +N.',3:'CDMA stations all send at once on purpose. Orthogonal codes separate them, so there\'s no collision.'},
 hint:'What number does CDMA use for bit 0?'},

{s:5,t:'Class activity E2',h:'Decode a CDMA channel',
 idea:`<div class="box tk-act"><span class="k">Class activity E2</span><div><p>Four stations use the W<sub>4</sub> chips:</p><p class="mono">c<sub>1</sub> = [+1 +1 +1 +1] &nbsp; c<sub>2</sub> = [+1 −1 +1 −1]<br>c<sub>3</sub> = [+1 +1 −1 −1] &nbsp; c<sub>4</sub> = [+1 −1 −1 +1]</p><p>Station 1 sends 1, station 2 sends 0, station 3 is silent, station 4 sends 1. What is on the channel? Decode stations 2 and 3.</p></div></div><p>The steps are those of the textbook example, with different data: turn each bit into a number, add every d·c chip by chip, then take the inner product with the wanted station's code and divide by N = 4. Try it before reading the working below.</p>`,
 b:`<h3 class="tk-sh">Encoding</h3><div class="tbl"><table class="plain mono-t"><tr><th>Station</th><th>Sends</th><th>d</th><th>d · c</th></tr><tr><td>1</td><td>bit 1</td><td>+1</td><td>[+1 +1 +1 +1]</td></tr><tr><td>2</td><td>bit 0</td><td>−1</td><td>[−1 +1 −1 +1]</td></tr><tr><td>3</td><td>silent</td><td>0</td><td>[0 0 0 0]</td></tr><tr><td>4</td><td>bit 1</td><td>+1</td><td>[+1 −1 −1 +1]</td></tr><tr><td colspan="3"><b>Channel</b>, chip by chip: 1 − 1 + 0 + 1, 1 + 1 + 0 − 1, 1 − 1 + 0 − 1, 1 + 1 + 0 + 1</td><td><b>[+1 +1 −1 +3]</b></td></tr></table></div>
<h3 class="tk-sh">Decoding</h3><div class="tbl"><table class="plain mono-t"><tr><th>Station</th><th>Channel × code, element by element</th><th>Sum</th><th>÷ 4</th><th>Meaning</th></tr><tr><td>2</td><td>[+1 +1 −1 +3] × [+1 −1 +1 −1] = [+1 −1 −1 −3]</td><td>−4</td><td>−1</td><td><b>bit 0</b></td></tr><tr><td>3</td><td>[+1 +1 −1 +3] × [+1 +1 −1 −1] = [+1 +1 +1 −3]</td><td>0</td><td>0</td><td><b>silent</b></td></tr></table></div>
<p class="note">Station 3 decodes to 0, not −1: a silent station adds nothing, while a bit 0 would have decoded to −4 ÷ 4 = −1. Stations 1 and 4 each give +4 ÷ 4 = +1, bit 1.</p><p>With CDMA worked through on new data, all three channelization methods are on the table. Each buys collision-free sharing at a different cost, and the comparison comes next.</p>`},

{s:5,t:'Channelization compared',h:'FDMA, TDMA and CDMA side by side',
 idea:`<p>FDMA, TDMA and CDMA all let several stations share one channel without collisions. They differ in what they split, and what they split decides their strengths and weaknesses.</p>
<div class="tbl"><table class="plain"><thead><tr><th></th><th>FDMA</th><th>TDMA</th><th>CDMA</th></tr></thead><tbody>
<tr><td><b>Each station gets</b></td><td>Its own frequency band</td><td>Its own time slot in a repeating frame</td><td>Its own orthogonal code, same band, same time</td></tr>
<tr><td><b>Advantages</b></td><td>Simple, continuous transmission, low delay</td><td>Collision-free, efficient use of bandwidth, supports many stations</td><td>All send simultaneously, higher capacity, more robust to interference and noise, flexible and scalable</td></tr>
<tr><td><b>Limitations</b></td><td>A band is wasted if idle, needs guard bands, number of users limited by bandwidth</td><td>Needs precise time synchronization, a station waits for its turn, framing and slot overhead</td><td>More complex coding and decoding, needs code design and synchronization, higher processing cost</td></tr></tbody></table></div>
<p>Each limitation is the price of its split: a band held by a silent FDMA station sits idle, a TDMA station must hit its slot exactly, and a CDMA receiver must multiply and add N chips for every bit. CDMA's claims follow from the same arithmetic. <b>Capacity and flexibility:</b> a new station needs only an unused code, not a band or a slot cut out of the others. <b>Robustness:</b> noise that disturbs one chip moves the inner product by a little, but the sum over all N chips still lands close to −N, 0 or +N, so the bit is still read correctly. <b>Synchronization:</b> the receiver multiplies the channel chip by chip with a code, so the stations' chips must line up in time, or the products no longer cancel. <mark>None of the three ever collides.</mark></p>
<p class="note">Some summaries call channelization a kind of controlled access, since in both families the station does not decide alone. This module, like its opening slide and class activity E1, treats channelization as a family of its own: a share fixed in advance rather than a permission given frame by frame.</p><p>The take-home activity puts numbers on all three methods for one channel.</p>`,
 key:'FDMA wastes the band of a silent station, TDMA needs precise time synchronization, and CDMA needs extra coding and decoding work. None of the three collide.'},

{s:5,t:'Take-home activity',h:'One channel, three ways to split it',
 idea:`<div class="box tk-act"><span class="k">Take-home activity</span><div><p>A network of 4 stations (A, B, C and D) shares a channel with a total bandwidth of <b>12 MHz</b> and a transmission rate of <b>8 Mbps</b>. FDMA: four equal frequency bands, with a <b>0.5 MHz guard band</b> between adjacent bands. TDMA: one equal-duration time slot per station in a repeating frame of <b>20 ms</b>, with negligible guard time. CDMA: each station uses a unique orthogonal spreading code of length <b>8 chips</b>.</p><p>(a) Using FDMA, find the usable bandwidth allocated to each station. (b) Using TDMA, find the duration of each time slot and the maximum number of bits each station can send per frame, with 8 Mbps as the aggregate channel rate. (c) Using CDMA with a chip rate of 8 Mchips/s, find the maximum data rate per station. (d) Which technique lets all four stations transmit at the same time over the same frequency band? Explain how their signals are separated.</p></div></div><p>Each part uses one rule from the channelization slides: k bands need k − 1 guard bands; a TDMA station sends at the full rate for the length of its slot; a CDMA data bit costs as many chips as the code is long. Try each part before reading the working below.</p><div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">(a) FDMA</span><span class="tk-fm-e">4 bands have 4 − 1 = 3 guard bands: 3 × 0.5 = 1.5 MHz. Usable: 12 − 1.5 = 10.5 MHz. Per station: 10.5 ÷ 4 = <b>2.625 MHz</b></span></div><div class="tk-fm-r"><span class="tk-fm-l">(b) TDMA</span><span class="tk-fm-e">Slot: 20 ms ÷ 4 = <b>5 ms</b>. Bits per slot: 8 × 10<sup>6</sup> b/s × 5 × 10<sup>−3</sup> s = <b>40,000 bits</b> (40 kb), a quarter of the 8 × 10<sup>6</sup> × 20 × 10<sup>−3</sup> = 160,000 bits in a frame</span></div><div class="tk-fm-r"><span class="tk-fm-l">(c) CDMA</span><span class="tk-fm-e">Each data bit is spread over 8 chips: 8 Mchips/s ÷ 8 chips per bit = <b>1 Mbps</b></span></div><div class="tk-fm-r"><span class="tk-fm-l">(d)</span><span class="tk-fm-e"><b>CDMA</b>. Each station multiplies its data by its own orthogonal code, and the products add on the channel. To read one station, the receiver takes the inner product of the channel with that station's code and divides by 8; the other stations' codes give 0 and drop out</span></div></div>`,
 b:`<div id="m5chm"></div>`,after:'m5_chm',
 ex:`<p class="note">Two slips to avoid. Subtracting 4 guard bands instead of 3 gives (12 − 2) ÷ 4 = 2.5 MHz, one gap too many. Dividing the CDMA chip rate by the 4 stations instead of by the 8-chip code length gives 2 Mbps: CDMA stations do not take turns with the chips, they all send at once.</p>`,
 key:'In FDMA, guard bands sit only between adjacent bands, so k bands have k − 1 gaps. In TDMA, bits per slot = rate × slot time. In CDMA, data rate = chip rate ÷ chips per bit.'},

{s:5,t:'Module 5 summary',h:'Module 5 in one picture',
 idea:`<p>The module began with a problem: when every station decides alone when to send, two can send at once and both frames are lost. It answered with two families that take that decision away from the lone station.</p><p><b>Controlled access</b>: reservation, polling and token passing. Permission comes before sending, so <mark>no two stations ever send at once</mark>. The price is overhead: a reservation frame of n minislots every interval; Poll, NAK, SEL and ACK frames; or the circulation and management of the token.</p><p><b>Channelization</b>: FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's share is fixed ahead of time, so no station competes for another's share; but an idle band or slot is wasted in FDMA and TDMA, and in CDMA every bit costs N chips of coding and decoding.</p><p>Coming next: Chapter 4's Ethernet goes back to random access, CSMA/CD on a shared cable. Keep the module's question in mind there: <b>who decides when a station sends?</b> Later Ethernet connects every station by its own cable to a <b>switch</b>, a device that forwards each frame only towards its destination, and runs each cable <b>full-duplex</b>, with separate paths for sending and receiving. Then no two stations share a medium any more, and collisions disappear for the same reason they never happen in controlled access and channelization.</p>`,
 b:`<div id="m5sum"></div>`,after:'m5_sum',
 key:'Controlled access gives a station permission before it sends (reservation, polling, token passing). Channelization gives each station a private share (FDMA, TDMA, CDMA). Either way, no two stations collide.'}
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
var m5_FAM=[['Pure ALOHA',0,'Stations send whenever they have a frame. That\'s random access.'],['Slotted ALOHA',0,'Slots only fix when you may start, not who. Two stations can still pick the same slot, so it\'s random access.'],['CSMA',0,'Sensing the line first lowers the chance of a collision, but each station still decides alone, so it is random access.'],['CSMA/CD',0,'Each station decides alone and detects collisions afterwards, so it is random access.'],['CSMA/CA',0,'CSMA/CA avoids collisions with waiting and back-off, but each station still decides alone, so it is random access.'],['Reservation',1,'A station sends only in the slot it reserved, so it is controlled access.'],['Polling',1,'The primary grants permission to send, so it is controlled access.'],['Token passing',1,'Holding the token is the permission to send, so it is controlled access.'],['FDMA',2,'Each station owns a frequency band, so it is channelization.'],['TDMA',2,'Each station owns a time slot, so it is channelization.'],['CDMA',2,'Each station owns a code, so it is channelization.']];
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
      cdma:'Every station uses the <b>whole band, all the time</b>. Nothing is split in frequency or time; the codes keep the stations apart. '+(ns?'A silent station simply adds 0 to the sum. Nothing is left visibly empty, but its code still can\'t be given to anyone else.':'')};
    fb.innerHTML=m[mode];
  }
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;draw()}});
  host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var s=+b.dataset.s-1;sil[s]=!sil[s];draw()}});
  draw();
}

/* ---------- Walsh table HTML ---------- */
/* The CDMA mixer as two small multiples: the textbook data with orthogonal Walsh codes, then with the mislabeled code [+1 +1 +1 -1] for station 2. */
function m5_mixFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,d=[-1,-1,0,1],names=['0','0','silent','1'];
 var F=K.figure(host,{max:600,caption:'Decoding works only because the codes are orthogonal. With one non-orthogonal code, the other stations no longer cancel and the decoded value is wrong.',
   src:'The textbook CDMA example (bits 0, 0, silent, 1 with the W<sub>4</sub> codes); the broken code [+1 +1 +1 −1] is the misprinted code in the textbook figure.'});
 function run(broken){var W=m5_walsh(4).map(function(r){return r.slice()});if(broken)W[1]=[1,1,1,-1];
   var ch=[0,0,0,0];for(var i=0;i<4;i++)for(var j=0;j<4;j++)ch[j]+=d[i]*W[i][j];var ip=m5_dotp(ch,W[0]);return {W:W,ch:ch,ip:ip,v:ip/4}}
 var A=run(false),B=run(true),num=function(v){return Number.isInteger(v)?m5_sg(v):String(v).replace('-','−')};
 var h='<div class="fkt-wrap"><table class="fkt"><tr><th>Station</th><th>d</th><th>Walsh code</th><th>Station 2 broken</th></tr>';
 for(var s2=0;s2<4;s2++)h+='<tr><td>'+(s2+1)+' ('+names[s2]+')</td><td class="mono">'+m5_sg(d[s2])+'</td><td class="mono">'+m5_vec(A.W[s2])+'</td><td class="mono'+(s2===1?' hi':'')+'">'+m5_vec(B.W[s2])+'</td></tr>';
 h+='<tr><td><b>Channel</b></td><td></td><td class="mono"><b>'+m5_vec(A.ch)+'</b></td><td class="mono"><b>'+m5_vec(B.ch)+'</b></td></tr>';
 h+='<tr><td><b>Decode station 1</b><br><span style="color:var(--fk-ink2)">channel · c<sub>1</sub> ÷ 4</span></td><td></td><td><b style="color:var(--fk-ok)">'+num(A.ip)+' ÷ 4 = '+num(A.v)+'</b><br>bit 0, correct</td><td><b style="color:var(--fk-hit)">'+num(B.ip)+' ÷ 4 = '+num(B.v)+'</b><br>no bit at all</td></tr></table></div>';
 var x=document.createElement('div');x.innerHTML=h;F.fig.insertBefore(x.firstChild,F.cap);
}

/* Token passing (slide 8): one full round of the token on a logical ring, complete. No controls; the step-by-step sim is for Practice. */
function m5_tokFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,E=K.el,P=[[260,40,'A','has a frame: sends it, then','passes the token to B'],[440,130,'B','nothing to send:','passes the token at once'],[260,220,'C','has a frame: sends it, then','passes the token to D'],[80,130,'D','nothing to send:','passes the token back to A']];
 var F=K.figure(host,{viewBox:'0 0 520 290',max:560,title:'One round of the token: A and C send, B and D pass it on',
   caption:'Only the station holding the token may send, so nothing collides. A station with nothing to send passes the token straight on.',
   src:'Built on the professor\'s token-passing figure: four stations on a logical ring; A and C have frames waiting. If the token is lost, nobody may send until token management creates a new one.'});
 var g=F.svg;E('ellipse',{cx:260,cy:130,rx:180,ry:90,'class':'ink','stroke-dasharray':'2 4'},g);
 [[350,48,385,63],[392,206,357,215],[170,212,135,197],[128,54,163,45]].forEach(function(a){K.arrow(g,a[0],a[1],a[2],a[3],'var(--fk-b)',2)});
 P.forEach(function(p,i){var send=i%2===0;K.pc(g,p[0],p[1]-22,0.9);var t=T(g,p[0]+(i===3?-24:24),p[1]-4,p[2],'b',i===3?'end':'start');t.setAttribute('font-size','18');
   var ax=i===1?505:i===3?15:p[0],an=i===1?'end':i===3?'start':'middle',ay=i===0?p[1]+34:i===2?p[1]+38:p[1]+40;
   var l1=T(g,ax,ay,p[3],'s ko',an);if(send)l1.style.fill='var(--fk-a)';T(g,ax,ay+16,p[4],'s ko',an)});
 E('circle',{cx:372,cy:70,r:10,fill:'var(--fk-b)'},g);T(g,372,75,'T','b','middle').style.fill='var(--fk-paper)';
 T(g,390,74,'the token','n');
}

/* Logical ring topologies (slide 10) as four small multiples, each with one broken link and what happens. No controls. */
function m5_ringsFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,S=[[40,22,'A'],[140,22,'B'],[140,92,'C'],[40,92,'D']];
 function st(){return S.map(function(p){return '<rect x="'+(p[0]-11)+'" y="'+(p[1]-8)+'" width="22" height="16" rx="2" class="dev"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" class="b" style="font-size:11px">'+p[2]+'</text>'}).join('')}
 function ln(a,b,ex){return '<path d="M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1]+'" class="ink" '+(ex||'')+'/>'}
 function brk(x,y){return '<path d="M'+(x-5)+' '+(y-5)+'l10 10m0 -10l-10 10" stroke="var(--fk-hit)" stroke-width="2.2"/>'}
 function svg(inner){return '<svg viewBox="0 0 180 118" aria-hidden="true" style="max-width:210px;display:block">'+inner+'</svg>'}
 var ring=ln(S[0],S[1])+ln(S[1],S[2])+ln(S[2],S[3])+ln(S[3],S[0]);
 var phys=svg(ring+brk(90,22)+st());
 var dual=svg(ring+'<path d="M48 30H132V84H48Z" fill="none" stroke="var(--fk-ok)" stroke-width="1.3" stroke-dasharray="4 3"/>'+brk(90,22)+st());
 var busr=svg('<path d="M18 112H162" class="ink" style="stroke-width:2.4"/>'+S.map(function(p){return '<path d="M'+p[0]+' '+(p[1]+8)+'V112" class="ink" style="stroke-width:1"/>'}).join('')+'<path d="M52 18Q90 2 128 18M146 34Q160 57 146 80M128 98Q90 112 52 98" fill="none" stroke="var(--fk-b)" stroke-width="1.3" stroke-dasharray="3 3"/>'+st());
 var star=svg(S.map(function(p){return ln([p[0],p[1]],[90,57])}).join('')+'<rect x="76" y="48" width="28" height="18" rx="2" class="dev"/><text x="90" y="61" text-anchor="middle" class="s" style="font-size:9px">hub</text>'+brk(115,40)+st());
 var P=[['Physical ring',phys,'hit','One broken link stops everything','the token cannot get past the break'],
   ['Dual ring',dual,'ok','The spare reverse ring takes over','FDDI, CDDI'],
   ['Bus ring',busr,'ok','No ring of cables to break','the token carries the successor\'s address (Token Bus)'],
   ['Star ring',star,'ok','The hub bypasses the failed link','IBM Token Ring']];
 var F=K.figure(host,{max:620,caption:'A logical ring is the order the token follows, not the shape of the cables. What separates the four wirings is what one broken link does.',
   src:'Built on the professor\'s logical ring topologies: the same four wirings and examples.'});
 var sm=K.multiples(F.fig,P.map(function(q){return {label:q[0]+': '+q[3]+', '+q[4],html:'<div class="hd">'+q[0]+'</div>'+q[1]+'<div class="vd '+q[2]+'">'+q[3]+'<small>'+q[4]+'</small></div>'}}),{cols:4});
 F.fig.insertBefore(sm[0].parentNode,F.cap);
}

/* Channelization (slide 14): the channel as a frequency x time plane, three ways, with station C silent. No controls. */
function m5_ftFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,N=['A','B','C','D'],R=['a','b','a','b'];
 function cell(x,y,w,h,i,lab){var silent=i===2;return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" style="'+(silent?'fill:none;stroke:var(--fk-hit);stroke-dasharray:3 2':'fill:var(--fk-'+R[i]+'-fill);stroke:var(--fk-'+R[i]+')')+'"/>'+(lab?'<text x="'+(x+w/2)+'" y="'+(y+h/2+4)+'" text-anchor="middle" class="b" style="font-size:11px'+(silent?';fill:var(--fk-hit)':'')+'">'+lab+'</text>':'')}
 function axes(){return '<path d="M14 6V100H176" class="lead"/><text x="176" y="112" text-anchor="end" class="s" style="font-size:10px">time →</text><text x="4" y="10" class="s" style="font-size:10px">f</text>'}
 var fd=axes(),td=axes(),cd=axes();
 N.forEach(function(n,i){fd+=cell(16,8+i*23,158,20,i,n+(i===2?' (silent)':''));
   for(var r=0;r<2;r++)td+=cell(16+r*80+i*20,8,19,90,i,n)});
 cd+=N.map(function(n,i){return i===2?'':'<rect x="'+(18+i*4)+'" y="'+(10+i*4)+'" width="150" height="80" style="fill:var(--fk-'+R[i]+'-fill);stroke:var(--fk-'+R[i]+')"/>'}).join('')+'<text x="95" y="56" text-anchor="middle" class="b" style="font-size:11px">A, B, D at once</text><text x="95" y="72" text-anchor="middle" class="s" style="font-size:10px">each with its own code</text>';
 function svg(x){return '<svg viewBox="0 0 180 116" aria-hidden="true" style="max-width:220px;display:block">'+x+'</svg>'}
 var P=[['FDMA: split the frequency',svg(fd),'hit','C\'s band sits empty','its share is wasted while it is silent'],
   ['TDMA: split the time',svg(td),'hit','C\'s slot sits empty','every frame, the slot is wasted'],
   ['CDMA: split by code',svg(cd),'ok','C adds nothing','a silent station sends 0 times its code']];
 var F=K.figure(host,{max:640,caption:'Each station\'s band, slot or code is assigned in advance and stays its own, even when the station is silent.',
   src:'Built on the professor\'s channelization overview: bandwidth shared in frequency, time or code; four stations, C silent.'});
 var sm=K.multiples(F.fig,P.map(function(q){return {label:q[0]+': '+q[3],html:'<div class="hd">'+q[0]+'</div>'+q[1]+'<div class="vd '+q[2]+'">'+q[3]+'<small>'+q[4]+'</small></div>'}}),{cols:3});
 F.fig.insertBefore(sm[0].parentNode,F.cap);
}

/* FDMA (slide 15): four bands with guard bands on the common channel, station 3 silent. No controls. */
function m5_fdmaFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,E=K.el,R=['a','b','a','b'];
 var F=K.figure(host,{viewBox:'0 0 520 236',max:560,title:'FDMA: each station owns a frequency band all the time',
   caption:'Each station owns its band all the time and can send whenever it likes. A silent station\'s band stays empty; nobody else may use it.',
   src:'Built on the professor\'s FDMA figure, from the textbook: stations 1, 2 and 4 send, station 3 is silent; guard bands between neighbours.'});
 var g=F.svg;E('path',{d:'M110 12V214H500','class':'lead'},g);T(g,104,20,'frequency','s','end');T(g,500,230,'time →','s','end');
 for(var i=0;i<4;i++){var y=18+i*48,silent=i===2;
   E('rect',{x:112,y:y,width:388,height:38,style:silent?'fill:none;stroke:var(--fk-hit);stroke-dasharray:4 3':'fill:var(--fk-'+R[i]+'-fill);stroke:var(--fk-'+R[i]+')'},g);
   var t=T(g,306,y+24,silent?'band 3: station 3 is silent, the band stays empty':'band '+(i+1)+': station '+(i+1)+', sending all the time','s','middle');if(silent)t.style.fill='var(--fk-hit)';
   K.pc(g,40,y+4,0.8);T(g,66,y+24,String(i+1),'b');
   if(i<3){E('path',{d:'M112 '+(y+43)+'H500','class':'hair','stroke-dasharray':'2 2'},g)}}
 T(g,112,230,'dashed lines: guard bands between neighbours','s');
}
/* TDMA (slide 16): repeating frames of four slots, slot 3 empty every frame (station 3 silent). No controls. */
function m5_tdmaFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,E=K.el,R=['a','b','a','b'],W=50,X0=40;
 var F=K.figure(host,{viewBox:'0 0 520 190',max:560,title:'TDMA: each station owns a time slot in every frame',
   caption:'Each station sends only in its own slot, with the whole bandwidth. A silent station\'s slot goes out empty in every frame, and every station must keep time precisely.',
   src:'Built on the professor\'s TDMA figure, from the textbook: stations 1, 2 and 4 send, station 3 is silent; frame of 20 ms, so each of the 4 slots is 5 ms.'});
 var g=F.svg;
 for(var f=0;f<2;f++){var fx=X0+f*4*W+f*20;
   for(var i=0;i<4;i++){var x=fx+i*W,silent=i===2;E('rect',{x:x,y:40,width:W,height:70,style:silent?'fill:none;stroke:var(--fk-hit);stroke-dasharray:4 3':'fill:var(--fk-'+R[i]+'-fill);stroke:var(--fk-'+R[i]+')'},g);
     var t=T(g,x+W/2,80,silent?'empty':String(i+1),silent?'s':'b','middle');if(silent)t.style.fill='var(--fk-hit)'}
   E('path',{d:'M'+fx+' 122v6H'+(fx+4*W)+'v-6','class':'lead'},g);T(g,fx+2*W,146,'frame '+(f+1)+': 20 ms','s','middle')}
 E('path',{d:'M'+X0+' 30v-6H'+(X0+W)+'v6','class':'lead'},g);T(g,X0+W/2,18,'slot = 20 ÷ 4 = 5 ms','s','start');
 E('path',{d:'M30 116H500','class':'lead'},g);T(g,500,108,'time →','s','end');
 T(g,X0,176,'slot 3 is reserved for station 3 even when it has nothing to send','n');
}
/* CDMA on the channel (slide 17): the textbook bits, the sum on the channel, and the receiver's inner product expanded. No controls. */
function m5_cdmapFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,W=m5_walsh(4),d=[-1,-1,0,1],nm=['0','0','silent','1'],ch=[0,0,0,0];
 for(var i=0;i<4;i++)for(var j=0;j<4;j++)ch[j]+=d[i]*W[i][j];
 var F=K.figure(host,{max:620,caption:'Everyone sends at once in the whole band. The receiver for station 2 multiplies the channel by c<sub>2</sub>: every other term is multiplied by 0, leaving 4 × d<sub>2</sub>.',
   src:'Built on the professor\'s CDMA figure, with the textbook example: stations 1 to 4 send 0, 0, silent, 1 using the W<sub>4</sub> codes.'});
 var h='<div class="fkt-wrap"><table class="fkt"><tr><th>Station</th><th>Bit</th><th>d</th><th>code c</th><th>sends d·c</th></tr>';
 for(i=0;i<4;i++)h+='<tr'+(i===1?' class="hi"':'')+'><td>'+(i+1)+'</td><td>'+nm[i]+'</td><td class="mono">'+m5_sg(d[i])+'</td><td class="mono">'+m5_vec(W[i])+'</td><td class="mono">'+m5_vec(W[i].map(function(v){return v*d[i]}))+'</td></tr>';
 h+='<tr><td colspan="4"><b>Channel</b>: the sum of every column</td><td class="mono"><b>'+m5_vec(ch)+'</b></td></tr></table></div>';
 var terms=[0,1,2,3].map(function(k){return m5_sg(d[k])+'×'+m5_dotp(W[k],W[1])});
 h+='<p style="text-align:center;margin:12px 0 0;font:15px/1.6 var(--fk-f-label)">channel · c<sub>2</sub> = '+terms.join(' + ')+' = <b>'+m5_sg(m5_dotp(ch,W[1]))+'</b>, ÷ 4 = <b>'+m5_sg(m5_dotp(ch,W[1])/4)+'</b>, so station 2 sent bit 0</p>';
 var x=document.createElement('div');x.innerHTML=h;while(x.firstChild)F.fig.insertBefore(x.firstChild,F.cap);
}
/* Inner products (slide 18): the slide's two key examples worked element by element. No controls. */
function m5_dotFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,a=[1,1,-1,-1],P=[['the sequence with itself',a],['with another code',[1,1,1,1]]],W=40;
 var F=K.figure(host,{viewBox:'0 0 520 250',max:560,title:'Two inner products of 4-chip codes: a code with itself gives 4, with another code gives 0',
   caption:'Multiply element by element, then add. A code with itself gives N = 4; two different codes give 0. That is what lets a receiver pick out one station.',
   src:'The professor\'s table of chip-sequence properties, with its examples for N = 4.'});
 var g=F.svg;
 P.forEach(function(p,k){var y=18+k*118,b=p[1],pr=a.map(function(v,i){return v*b[i]}),sum=pr.reduce(function(x,y){return x+y},0);
   T(g,20,y+6,'['+a.map(m5_sg).join(' ')+'] · ['+b.map(m5_sg).join(' ')+'], '+p[0],'s');
   function row(vals,yy,lab,role){T(g,20,yy+20,lab,'s');vals.forEach(function(v,i){K.el('rect',{x:120+i*W,y:yy,width:W,height:28,'class':'cell',style:role?'fill:var(--fk-'+role+'-fill);stroke:var(--fk-'+role+')':null},g);T(g,120+i*W+W/2,yy+19,m5_sg(v),'mono','middle')})}
   row(a,y+14,'first',null);row(b,y+46,'second',null);row(pr,y+78,'products',sum?'ok':'a');
   var t=T(g,300,y+97,'sum = '+m5_sg(sum),'b');t.style.fill=sum?'var(--fk-ok)':'var(--fk-a)'});
}

function m5_tbl(F,h){var x=document.createElement('div');x.innerHTML=h;while(x.firstChild)F.fig.insertBefore(x.firstChild,F.cap)}
function m5_noKit(host){if(window.FIGK)return false;host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return true}
/* Reservation cost (slide 5): two reservation intervals to scale, 5 minislots plus 10-minislot data frames. No controls. */
function m5_rescostFig(host){
 if(m5_noKit(host))return;var K=FIGK,T=K.text,E=K.el,U=12,X0=20;
 var F=K.figure(host,{viewBox:'0 0 520 214',max:560,title:'Two reservation intervals: stations 1, 3, 4 have data, then nobody does',
   caption:'Reservation never collides, but every interval pays for its minislots: a small share when stations have data, all of it when nobody does.',
   src:'Built on the professor\'s reservation figure, five stations. Data frames are drawn 10 minislots long for illustration; the textbook gives no sizes.'});
 var g=F.svg;
 function strip(y,bits,title,note,role){T(g,X0,y-8,title,'b');var x=X0;
   bits.split('').forEach(function(b,i){E('rect',{x:x,y:y,width:U,height:26,'class':'cell',style:'fill:var(--fk-mark)'},g);T(g,x+U/2,y+18,b,'mono s','middle');x+=U});
   bits.split('').map(function(b,i){return b==='1'?bits.length-i:0}).filter(Boolean).reverse().forEach(function(s){E('rect',{x:x,y:y,width:10*U-2,height:26,style:'fill:var(--fk-a-fill);stroke:var(--fk-a)'},g);T(g,x+5*U,y+18,'data '+s,'s','middle');x+=10*U});
   var t=T(g,X0,y+48,note,'s');if(role)t.style.fill='var(--fk-'+role+')'}
 strip(30,'01101','Stations 1, 3 and 4 have data','5 + 3 × 10 = 35 minislot times: reservation 5 (14%), data 30 (86%)',null);
 strip(124,'00000','Nobody has data','5 minislot times, all of it reservation (100% overhead)','hit');
 E('path',{d:'M'+X0+' 186H500','class':'hair'},g);T(g,X0,206,'shaded: the reservation frame, one minislot per station','n');
}
/* Same five stations, four rules (slide 12 and the module): stations 1, 3 and 4 have a frame ready. No controls. */
function m5_whoFig(host){
 if(m5_noKit(host))return;var K=FIGK;
 var F=K.figure(host,{max:640,caption:'With three stations ready, random access collides and the three controlled methods never do; their price is control traffic instead. With only one station ready, random access would win.',
   src:'Built on the three controlled-access methods and the random access of Module 4, five stations with stations 1, 3 and 4 ready.'});
 var R=[['Random access','each ready station sends','the three frames collide; all three back off and try again','0 now','yes','hit'],
   ['Reservation','reservation frame 01101 under the labels 5 4 3 2 1, then the data of stations 1, 3 and 4','3','1 reservation frame (5 minislots)','no','ok'],
   ['Polling','primary polls 1 to 5 in turn','3','10 control frames (Poll + ACK for 1, 3, 4; Poll + NAK for 2, 5), 13 frames in all','no','ok'],
   ['Token passing','token goes round 1, 2, 3, 4, 5','3','5 token passes','no','ok']];
 m5_tbl(F,'<div class="fkt-wrap"><table class="fkt"><tr><th>Rule</th><th>What happens</th><th>Data delivered</th><th>Cost that is not data</th><th>Collisions</th></tr>'+
   R.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+(r[0]==='Random access'?': '+r[2]:'')+'</td><td>'+(r[0]==='Random access'?'0 now':r[2])+'</td><td>'+(r[0]==='Random access'?'wasted collision time':r[3])+'</td><td style="color:var(--fk-'+r[5]+');font-weight:600">'+r[4]+'</td></tr>'}).join('')+'</table></div>');
}
/* Reservation, polling and token passing compared (slide 11): what each does normally and when one thing breaks. No controls. */
function m5_cmpFig(host){
 if(m5_noKit(host))return;var K=FIGK;
 var F=K.figure(host,{max:640,caption:'None of the three ever collides. Each pays overhead even when idle, and each has its own weak point: the primary for polling, the token and the ring for token passing.',
   src:'Built on the professor\'s comparison of controlled-access methods: four stations with stations 1 and 3 holding a frame.'});
 var ok='<span style="color:var(--fk-ok)">keeps working</span>',stop='<span style="color:var(--fk-hit);font-weight:600">everything stops</span>';
 var R=[['Normal (1 and 3 have data)','reservation frame 0101, then 2 data frames','10 frames, 2 of them data','2 data frames, 4 token passes'],
   ['Nobody has data','4 minislots, all overhead','8 control frames (Poll + NAK × 4)','4 token passes'],
   ['The primary crashes',ok,stop,ok],['The token is lost',ok,ok,stop+' until a new token is made'],['A physical-ring cable breaks',ok,ok,stop]];
 m5_tbl(F,'<div class="fkt-wrap"><table class="fkt"><tr><th></th><th>Reservation</th><th>Polling</th><th>Token passing</th></tr>'+R.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>'}).join('')+'</table></div>');
}
/* Why collisions belong to random access only (E1 solution, slide 13): the same arrivals, two ways. No controls. */
function m5_whyFig(host){
 if(m5_noKit(host))return;var K=FIGK,T=K.text,E=K.el,N=5,S=10,C=36,X0=60;
 var A=[[0,2],[],[1,4],[3],[],[0,1,3],[],[2],[4],[]];/* new frames per slot, by station */
 var F=K.figure(host,{viewBox:'0 0 520 330',max:560,title:'The same arrivals under random access and under permission',
   caption:'Under random access each station decides alone, so two new frames in one slot collide. With permission only one station sends per slot: nothing collides, and the price is waiting.',
   src:'Built on class activity E1 and its solution: five stations over ten slots with a fixed pattern of new frames.'});
 var g=F.svg;
 function grid(y0,title,cells){T(g,10,y0-10,title,'b');
   for(var st=0;st<N;st++){T(g,X0-10,y0+st*22+16,String(st+1),'s','end');
     for(var t=0;t<S;t++){var c=cells(st,t);E('rect',{x:X0+t*C,y:y0+st*22,width:C-2,height:20,'class':'cell',style:c==='hit'?'fill:var(--fk-hit-fill);stroke:var(--fk-hit)':c==='ok'?'fill:var(--fk-ok-fill);stroke:var(--fk-ok)':c==='wait'?'fill:var(--fk-mark)':null},g)}}}
 grid(28,'Random access: each station sends at once',function(st,t){var a=A[t];if(a.indexOf(st)<0)return '';return a.length>1?'hit':'ok'});
 var q=[],sched={};for(var t=0;t<S;t++){A[t].forEach(function(x){q.push(x)});if(q.length){var x=q.shift();sched[x+','+t]='ok'}q.forEach(function(x){sched[x+','+t]=sched[x+','+t]||'wait'})}
 grid(178,'With permission: one sender per slot, the others wait',function(st,t){return sched[st+','+t]||''});
 T(g,X0,316,'green: sent    red: collided    shaded: waiting for its turn','s');
}
/* Module 5 in one picture: the three families by who decides. No controls. */
function m5_sumFig(host){
 if(m5_noKit(host))return;var K=FIGK;
 var P=[['Random access','the station decides alone','ALOHA, CSMA, CSMA/CD, CSMA/CA','collisions happen','hit'],
   ['Controlled access','a permission decides','reservation, polling, token passing','no collisions; the cost is control traffic','ok'],
   ['Channelization','a fixed share decides','FDMA, TDMA, CDMA','no collisions; an idle band, slot or code is wasted','ok']];
 var F=K.figure(host,{max:640,caption:'The three families differ in who decides when a station may send: the station itself, a permission, or a share fixed in advance.',
   src:'Built on the Module 4 and Module 5 roadmaps (multiple-access families).'});
 var sm=K.multiples(F.fig,P.map(function(q){return {label:q[0]+': '+q[1]+'; '+q[2]+'; '+q[3],html:'<div class="hd">'+q[0]+'</div><div style="margin:6px 0">'+q[1]+'</div><div style="color:var(--fk-ink2)">'+q[2]+'</div><div class="vd '+q[4]+'">'+q[3]+'</div>'}}),{cols:3});
 F.fig.insertBefore(sm[0].parentNode,F.cap);
}

/* Cost of polling: the slide's worked exchange as one ladder diagram, every frame counted (the schedule builder is in Practice). */
function m5_pollCostFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,T=K.text;
  var F=K.figure(host,{viewBox:'0 0 520 446',max:520,title:'Poll A, poll B, select C: nine frames, two carry data',
    caption:'Nine frames, and only two of them carry data. Under light load most of polling is control traffic.',
    src:'Built on the professor\'s Poll and Select figures, with the exchange from the example: A has nothing, B has one frame, the primary has one frame for C.'});
  var g=F.svg,P=0,A=1,B=2,C=3;
  var msgs=[{a:P,b:A,label:'Poll'},{a:A,b:P,label:'NAK'},
    {a:P,b:B,label:'Poll'},{a:B,b:P,label:'Data',role:'a'},{a:P,b:B,label:'ACK'},
    {a:P,b:C,label:'SEL'},{a:C,b:P,label:'ACK'},{a:P,b:C,label:'Data',role:'a'},{a:C,b:P,label:'ACK'}];
  var yEnd=K.ladder(g,{cols:[{name:'Primary',x:60,thick:true},{name:'A',x:170},{name:'B',x:260},{name:'C',x:350}],y0:34,dy:36,msgs:msgs,
    groups:[{from:0,to:1,x:372,label:'Poll A: 2 frames'},{from:2,to:4,x:372,label:'Poll B: 3 frames'},{from:5,to:8,x:372,label:'Select C: 4 frames'}]});
  K.el('path',{d:'M20 '+(yEnd+12)+'H500','class':'hair'},g);
  T(g,20,yEnd+38,'2 + 3 + 4 = 9 frames, 2 carry data','b');
  T(g,20,yEnd+60,'If the primary fails, nobody is polled and no station can send.','n');
}

/* Take-home activity (slide 24) as a worked solution: the same 12 MHz, 8 Mbps channel split three ways for 4 stations. No controls. */
function m5_chmFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,S=['A','B','C','D'],fd=(12-3*0.5)/4,slot=20/4,bits=8e6*slot/1000,cd=8/8;
 function svg(inner){return '<svg viewBox="0 0 170 106" aria-hidden="true" style="max-width:200px;display:block">'+inner+'</svg>'}
 var f='',t='',c='';
 S.forEach(function(n,i){var y=6+i*22;f+='<rect x="8" y="'+y+'" width="150" height="16" style="fill:var(--fk-a-fill);stroke:var(--fk-a)"/><text x="83" y="'+(y+12.5)+'" text-anchor="middle" class="s" style="font-size:11px">'+n+': 2.625 MHz</text>';
   if(i<3)f+='<path d="M8 '+(y+19)+'H158" class="hair" stroke-dasharray="2 2"/>';
   var x=8+i*37.5;t+='<rect x="'+x+'" y="20" width="37.5" height="50" style="fill:var(--fk-'+(i%2?'b':'a')+'-fill);stroke:var(--fk-'+(i%2?'b':'a')+')"/><text x="'+(x+18.75)+'" y="50" text-anchor="middle" class="b" style="font-size:13px">'+n+'</text>';
   c+='<rect x="'+(8+i*3)+'" y="'+(14+i*14)+'" width="144" height="40" style="fill:var(--fk-a-fill);stroke:var(--fk-a);opacity:.85"/><text x="'+(150+i*3)+'" y="'+(28+i*14)+'" text-anchor="end" class="b" style="font-size:12px">'+n+'</text>'});
 f+='<text x="8" y="104" class="s" style="font-size:11px">frequency ↓, guard bands dashed</text>';
 t+='<path d="M8 80H158" class="lead"/><text x="8" y="104" class="s" style="font-size:11px">one 20 ms frame, time →</text><text x="26" y="14" class="s" style="font-size:11px">5 ms</text>';
 c+='<text x="8" y="104" class="s" style="font-size:11px">same band, same time</text>';
 var P=[['(a) FDMA',svg(f),'2.625 MHz each','(12 − 3 × 0.5) ÷ 4 = 10.5 ÷ 4'],
   ['(b) TDMA',svg(t),'5 ms, 40,000 bits per slot','20 ms ÷ 4 = 5 ms; 8 Mbps × 5 ms'],
   ['(c) CDMA',svg(c),'1 Mbps each','8 Mchips/s ÷ 8 chips per bit']];
 var F=K.figure(host,{max:620,caption:'(d) Only CDMA lets all four send at once in the same band. The receiver separates them with the inner product: each station\'s orthogonal code picks out its own bit, and the other codes add 0.',
   src:'The take-home activity: 4 stations, 12 MHz, 8 Mbps; FDMA with 0.5 MHz guard bands, TDMA with a 20 ms frame, CDMA with 8-chip codes at 8 Mchips/s.'});
 var sm=K.multiples(F.fig,P.map(function(p){return {label:p[0]+': '+p[2],html:'<div class="hd">'+p[0]+'</div>'+p[1]+'<div class="vd ok">'+p[2]+'<small>'+p[3]+'</small></div>'}}),{cols:3});
 F.fig.insertBefore(sm[0].parentNode,F.cap);void fd;void bits;void cd;
}

/* Walsh tables (slide 19), one static figure: the data mapping, W1 -> W2 -> W4 with the complemented copy shaded, the rule, and orthogonality. */
function m5_walshFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,E=K.el,T=K.text,cs=32;
  var F=K.figure(host,{viewBox:'0 0 520 366',max:540,title:'Building Walsh tables by doubling',
    desc:'Bit 0 is sent as minus 1, bit 1 as plus 1, silence as 0. W1 is plus 1. W2N is four copies of WN with the bottom-right copy complemented: W2 and W4 are shown. Any two different rows have inner product 0.',
    caption:'W<sub>2N</sub> is four copies of W<sub>N</sub>, the last one complemented, so N is always a power of 2 and every pair of rows is orthogonal.',
    src:'Built on the professor\'s Walsh tables: the same rule and tables. The four rows of W<sub>4</sub> are the codes of the textbook example.'});
  var g=F.svg;
  /* data representation, as on the slide */
  [['bit 0','−1'],['bit 1','+1'],['silent','0']].forEach(function(q,i){var x=20+170*i;T(g,x,22,q[0],'s');K.arrow(g,x+(i===2?50:40),17,x+(i===2?84:74),17);T(g,x+(i===2?92:82),22,q[1],'b mono')});
  E('path',{d:'M20 40H500','class':'hair'},g);
  function grid(x,y,n,label){var W=m5_walsh(n),k=n/2;T(g,x,y-10,label,'b');
    W.forEach(function(r,i){r.forEach(function(v,j){var sh=n>1&&i>=k&&j>=k;E('rect',{x:x+j*cs,y:y+i*cs,width:cs,height:cs,'class':'cell',style:sh?'fill:var(--fk-mark)':null},g);
      var t=T(g,x+j*cs+cs/2,y+i*cs+cs/2+5,m5_sg(v),'mono'+(v<0?' b':''),'middle');t.setAttribute('font-size','14')})});
    if(n>1){E('path',{d:'M'+(x+k*cs)+' '+(y-3)+'V'+(y+n*cs+3)+'M'+(x-3)+' '+(y+k*cs)+'H'+(x+n*cs+3),stroke:'var(--fk-ink)','stroke-width':1.6},g)}
    return W}
  grid(20,84,1,'');K.sub(g,20,74,'W','1','b');K.arrow(g,58,100,84,100);
  grid(92,84,2,'');K.sub(g,92,74,'W','2','b');K.arrow(g,162,116,190,116);
  grid(198,84,4,'');K.sub(g,198,74,'W','4','b');
  /* the rule */
  T(g,388,74,'the rule','s');
  var rx=420,ry=84;K.sub(g,rx-8,ry+35,'W','2N','b','end',' =');
  [[0,0,''],[0,1,''],[1,0,''],[1,1,'−']].forEach(function(q){var i=q[0],j=q[1];K.el('rect',{x:rx+j*44,y:ry+q[0]*30,width:44,height:30,'class':'cell',style:i&&j?'fill:var(--fk-mark)':null},g);K.sub(g,rx+j*44+22,ry+i*30+20,q[2]+'W','N','mono','middle')});
  K.leader(g,354,214,322,214);T(g,360,210,'the complemented','n');K.sub(g,360,229,'copy of W','2','n');
  /* orthogonality, one worked pair from W4 */
  var W4=m5_walsh(4);E('path',{d:'M20 254H500','class':'hair'},g);
  T(g,20,278,'row 2 · row 3 of W4','s');T(g,20,300,'(+1)(+1) + (−1)(+1) + (+1)(−1) + (−1)(−1) = 0','mono');
  T(g,20,330,'Two different rows always give 0. A row with itself gives N.','n');
  T(g,20,352,'That is why each receiver can pick out its own station.','n');
  void W4;
}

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

/* ===================== MODULE 5 TEACHING MODELS (rebuilt 2026-12-12) ===================== */
var m5_cssDone=false;
function m5_css(){if(m5_cssDone)return;m5_cssDone=true;try{var st=document.createElement('style');st.textContent=
  '.m5-g3{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:12px;margin-top:10px}.m5-g3>*{min-width:0}'+
  '.m5-card{border:1px solid var(--line);border-radius:10px;padding:10px 12px 12px;background:var(--card)}'+
  '.m5-card h4{margin:0 0 2px;font:600 15px/1.3 var(--f-ui);color:var(--ink)}'+
  '.m5-card .dg svg{min-width:0}.m5-hc{display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px}.m5-hc>.dg{flex:0 1 260px;min-width:0}.m5-hc>.m5-st{flex:1 1 220px;margin:0}'+
  '.m5-st{font:400 15px/1.5 var(--f-read);margin:6px 0 0;color:var(--text)}'+
  '.m5-ok{color:var(--good);font-weight:700}.m5-bad{color:var(--bad);font-weight:700}.m5-warn{color:var(--amber);font-weight:700}'+
  '.m5-row{display:flex;flex-wrap:wrap;gap:6px 18px;font:500 15px/1.45 var(--f-ui);margin-top:8px;font-variant-numeric:tabular-nums;color:var(--text)}'+
  '.m5-x{color:var(--muted);text-decoration:line-through;text-decoration-color:var(--muted)}'+
  '.m5-lead{font:400 15px/1.5 var(--f-read);color:var(--muted);margin:0 0 8px}'+
  '.m5-sl{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;margin-top:10px;font-family:var(--f-ui)}'+
  '.m5-sl input{flex:1 1 180px}.m5-sl b{min-width:64px;font-variant-numeric:tabular-nums}'+
  '.m5-wg{border-collapse:collapse;margin:6px auto 0}.m5-wg td,.m5-wg th{width:44px;height:44px;text-align:center;font:600 15px var(--f-mono);border:1px solid var(--line);padding:0}'+
  '.m5-wg th{font:600 13px var(--f-ui);color:var(--muted);border:0}.m5-wg td button{width:100%;height:100%;min-height:44px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer}'+
  '.m5-wg td.on{outline:2px solid var(--accent);outline-offset:-2px}.m5-wg td.d{background:var(--accent-soft)}.m5-wg td.bad{background:var(--bad-soft);color:var(--bad)}'+
  '.m5-flip{min-width:64px;font-family:var(--f-mono)!important}';
  document.head.appendChild(st)}catch(e){}}
function m5_lcg(seed){var s=seed>>>0;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function m5_chipRow(label,attr,items,aria){return '<div class="ctl" role="group" aria-label="'+aria+'"><span class="lbl">'+label+'</span>'+items.map(function(it){return '<button class="chip" '+attr+'="'+it[0]+'">'+it[1]+'</button>'}).join('')+'</div>'}
function m5_press(host,attr,fn){host.querySelectorAll('['+attr+']').forEach(function(b){b.setAttribute('aria-pressed',fn(b.getAttribute(attr))?'true':'false')})}
function m5_list(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function m5_f2(x){return String(Math.round(x*100)/100)}
function m5_th(x){var r=Math.round(x*100)/100,p=String(r).split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return p.join('.')}
function m5_arrowUp(x,y){return '<polygon points="'+x+','+y+' '+(x-5)+','+(y+9)+' '+(x+5)+','+(y+9)+'" style="fill:var(--muted)"/>'}
function m5_arrowDn(x,y){return '<polygon points="'+x+','+y+' '+(x-5)+','+(y-9)+' '+(x+5)+','+(y-9)+'" style="fill:var(--muted)"/>'}

/* ---------- opener: same three frames, two roads ---------- */
function m5_openW(host){
  m5_css();var rd=[true,false,true,true,false];
  host.innerHTML='<p class="m5-lead">Tap which stations have a frame ready at the same moment. Compare the two channel rows.</p>'+m5_chipRow('Frame ready:','data-st',[1,2,3,4,5].map(function(s){return [s,'Station '+s]}),'Stations with a frame ready')+
   '<p class="lbl" style="margin:12px 0 2px">Module 4: each station decides alone</p><div data-l1></div><p class="lbl" style="margin:10px 0 2px">This module: permission or a fixed share first</p><div data-l2></div><p class="note" data-fb aria-live="polite"></p>';
  function bar(x,y,w,bad,lab){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="22" rx="4" '+(bad?'style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:1.6"':'class="hl"')+'/><text x="'+(x+w/2)+'" y="'+(y+16)+'" text-anchor="middle" font-size="13" font-weight="600"'+(bad?' style="fill:var(--bad)"':'')+'>'+lab+'</text>'}
  function lane(mode){
    var r=[];rd.forEach(function(v,j){if(v)r.push(j+1)});var n=r.length,h='',X0=96,cy=8+5*26+6;
    for(var s=1;s<=5;s++){var y=8+(s-1)*26;h+='<text x="6" y="'+(y+16)+'" font-size="13"'+(rd[s-1]?' font-weight="600"':' style="fill:var(--muted)"')+'>Station '+s+'</text><line x1="'+X0+'" y1="'+(y+11)+'" x2="612" y2="'+(y+11)+'" class="ln" style="stroke-dasharray:2 6;opacity:.5"/>'}
    h+='<text x="6" y="'+(cy+19)+'" font-size="13" font-weight="700">Channel</text><rect x="'+X0+'" y="'+cy+'" width="516" height="28" rx="4" style="fill:var(--soft);stroke:var(--line)"/>';
    if(!n)h+='<text x="'+(X0+12)+'" y="'+(cy+19)+'" font-size="13" style="fill:var(--muted)">idle</text>';
    else if(mode==='rand'){var bad=n>1;r.forEach(function(s){h+=bar(X0+8,8+(s-1)*26,110,bad,bad?'Data '+s+' ✗':'Data '+s)});h+=bar(X0+8,cy+3,110,bad,bad?'collision':'Data '+r[0]);if(bad)h+='<text x="'+(X0+130)+'" y="'+(cy+19)+'" font-size="13" style="fill:var(--bad)">'+n+' frames overlap, all lost</text>'}
    else r.forEach(function(s,i){var x=X0+8+i*101;h+=bar(x,8+(s-1)*26,97,false,'Data '+s)+bar(x,cy+3,97,false,'Data '+s)});
    h+='<text x="612" y="'+(cy+48)+'" text-anchor="end" font-size="13" style="fill:var(--muted)">time →</text>';
    return '<div class="dg"><svg viewBox="0 0 620 '+(cy+54)+'" role="img" aria-label="Five stations and the shared channel over time">'+h+'</svg></div>'}
  function draw(){m5_press(host,'data-st',function(v){return rd[+v-1]});
    host.querySelector('[data-l1]').innerHTML=lane('rand');host.querySelector('[data-l2]').innerHTML=lane('turn');
    var n=rd.filter(Boolean).length,fb=host.querySelector('[data-fb]');
    fb.innerHTML=!n?'Nobody has a frame, so both channels stay idle. Tap a station.':n===1?'With one frame ready, deciding alone works fine: it goes out at once. Now tap a second station and watch the top channel.':'Deciding alone, all '+n+' stations start together: <b>'+n+' frames destroyed, 0 delivered</b>. With permission first, the same '+n+' frames go out one after another: <b>'+n+' delivered, 0 destroyed</b>. That second row is what this module builds.'}
  host.querySelectorAll('[data-st]').forEach(function(b){b.onclick=function(){var s=+b.dataset.st;rd[s-1]=!rd[s-1];draw()}});
  draw();
}

/* ---------- meeting analogy, played out ---------- */
function m5_anaW(host){
  m5_css();var want=[true,false,true,true,false],mode='list',k=-1,ev=[];
  var M={list:'Sign-up list',chair:'Chair asks',stick:'Talking stick'};
  var P=[[88,100],[170,222],[320,246],[470,222],[552,100]],CH=[320,34];
  host.innerHTML='<p class="m5-lead">Five people at a table. Pick a meeting rule, then press Next turn and watch who gets to talk and who gave them the right.</p>'+m5_chipRow('Wants a turn:','data-st',[1,2,3,4,5].map(function(s){return [s,'Person '+s]}),'People who want a turn')+
   '<div class="ctl" role="group" aria-label="Meeting rule" style="margin-top:8px"><span class="lbl">Rule:</span>'+Object.keys(M).map(function(m){return '<button data-mr="'+m+'">'+M[m]+'</button>'}).join('')+'</div><div data-svg style="margin-top:8px"></div>'+
   '<div class="ctl" style="margin-top:6px"><button data-a="step">Next turn →</button><button data-reset class="ghost">Start over</button><span class="muted" data-n></span></div><p class="note" data-fb aria-live="polite"></p>';
  function build(){ev=[];var w=[];want.forEach(function(v,j){if(v)w.push(j+1)});
    if(mode==='list'){ev.push({why:'Before anyone talks, each person who wants a turn writes <b>their own</b> name on the list'+(w.length?': '+m5_list(w)+'.':'. Nobody does, but the list still goes around the table.')});
      w.forEach(function(s){ev.push({speak:s,why:'Person '+s+' is on the list, so '+s+' talks now. Everyone else waits.'})});
      ev.push({end:1,why:'The list is done, so the next round starts with a fresh list. <b>Network version:</b> the list is the <b>reservation frame</b>, and each name is a station\'s own <b>minislot</b>.'})}
    else if(mode==='chair'){for(var s=1;s<=5;s++)ev.push({ask:s,speak:want[s-1]?s:0,why:want[s-1]?'The chair asks person '+s+', "anything to add?" '+s+' has something, so '+s+' talks, only because the chair asked.':'The chair asks person '+s+'. '+s+' has nothing and says "no". That question and answer took time and moved nothing.'});
      ev.push({end:1,why:'Everyone was asked once. <b>Network version:</b> the chair is the <b>primary</b>, the question is a <b>Poll</b>, and "no" is a <b>NAK</b>. If the chair walks out, nobody may talk.'})}
    else{for(var t=1;t<=5;t++)ev.push({stick:t,speak:want[t-1]?t:0,why:want[t-1]?'Person '+t+' holds the stick and has something, so '+t+' talks (for a limited time), then hands the stick on.':'Person '+t+' holds the stick, has nothing, and passes it straight on.'});
      ev.push({stick:1,end:1,why:'The stick is back with person 1. <b>Network version:</b> the stick is the <b>token</b>, and the order around the table is the <b>logical ring</b>. Lose the stick and nobody may talk.'})}
    k=-1;draw()}
  function draw(){m5_press(host,'data-st',function(v){return want[+v-1]});m5_press(host,'data-mr',function(v){return v===mode});
    var e=k>=0?ev[k]:null,h='<ellipse cx="320" cy="150" rx="168" ry="56" class="bx"/>';
    if(mode==='chair'){var asked=e&&e.ask;h+='<rect x="'+(CH[0]-46)+'" y="'+(CH[1]-20)+'" width="92" height="40" rx="7" class="'+(asked?'hl':'bx')+'"/><text x="'+CH[0]+'" y="'+(CH[1]+5)+'" text-anchor="middle" font-size="14" font-weight="700">Chair</text>';
      if(asked){var q=P[asked-1];h+='<line x1="'+CH[0]+'" y1="'+(CH[1]+20)+'" x2="'+q[0]+'" y2="'+(q[1]-22)+'" class="ln" style="stroke:var(--accent);stroke-width:2;stroke-dasharray:6 4"/>';h+='<text x="320" y="156" text-anchor="middle" font-size="14">"Person '+asked+', anything to add?"</text>'}
      else h+='<text x="320" y="156" text-anchor="middle" font-size="14" style="fill:var(--muted)">the chair decides who talks</text>'}
    else if(mode==='list'){var w=[];want.forEach(function(v,j){if(v)w.push(j+1)});
      h+='<text x="320" y="138" text-anchor="middle" font-size="13" style="fill:var(--muted)">Sign-up list</text><text x="320" y="164" text-anchor="middle" font-size="16" font-weight="700">'+(k<0?'(blank)':w.length?w.map(function(s){return e&&e.speak===s?'['+s+']':s}).join('  ·  '):'(empty)')+'</text>'}
    else{h+='<text x="320" y="156" text-anchor="middle" font-size="14" style="fill:var(--muted)">stick goes 1 → 2 → 3 → 4 → 5 → 1</text>'}
    P.forEach(function(p,j){var s=j+1,sp=e&&e.speak===s;h+='<rect x="'+(p[0]-44)+'" y="'+(p[1]-22)+'" width="88" height="44" rx="7" class="'+(sp?'hl':'bx')+'"/><text x="'+p[0]+'" y="'+(p[1]-3)+'" text-anchor="middle" font-size="15" font-weight="700">'+s+'</text><text x="'+p[0]+'" y="'+(p[1]+14)+'" text-anchor="middle" font-size="12" style="fill:'+(sp?'var(--accent)':'var(--muted)')+'">'+(sp?'talking':want[j]?'wants a turn':'nothing')+'</text>'});
    if(mode==='stick'){var sh=e?e.stick:1,sq=P[sh-1];h+='<circle cx="'+(sq[0]+44)+'" cy="'+(sq[1]-24)+'" r="15" style="fill:var(--amber)"/><text x="'+(sq[0]+44)+'" y="'+(sq[1]-20)+'" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--bg)">stick</text>'}
    host.querySelector('[data-svg]').innerHTML='<div class="dg"><svg viewBox="0 0 640 278" role="img" aria-label="Meeting table with five people, rule: '+M[mode]+'">'+h+'</svg></div>';
    host.querySelector('[data-n]').textContent=k<0?'':'Turn '+(k+1)+' of '+ev.length;host.querySelector('[data-a=step]').disabled=k>=ev.length-1;
    host.querySelector('[data-fb]').innerHTML=k<0?'Press <b>Next turn</b>. Under <b>'+M[mode]+'</b>, watch what gives a person the right to talk.':e.why}
  host.querySelectorAll('[data-st]').forEach(function(b){b.onclick=function(){var s=+b.dataset.st;want[s-1]=!want[s-1];build()}});
  host.querySelectorAll('[data-mr]').forEach(function(b){b.onclick=function(){mode=b.dataset.mr;build()}});
  host.querySelector('[data-a=step]').onclick=function(){if(k<ev.length-1){k++;draw()}};
  host.querySelector('[data-reset]').onclick=function(){k=-1;draw()};
  build();
}

/* ---------- reservation: build an interval on the textbook figure ---------- */
function m5_resBuildW(host){
  m5_css();var n=5,rd={1:true,3:true,4:true};
  host.innerHTML='<div class="m5-sl"><label class="lbl" for="m5resN">Stations n</label><input type="range" id="m5resN" min="2" max="8" value="5" data-nn aria-label="Number of stations"><b data-nv>5</b></div><div data-chips style="margin-top:8px"></div><div data-svg style="margin-top:6px"></div><p class="note" data-fb aria-live="polite"></p>';
  function draw(){
    var ch=host.querySelector('[data-chips]');ch.innerHTML=m5_chipRow('Has data:','data-rs',(function(){var a=[];for(var s=1;s<=n;s++)a.push([s,'Station '+s]);return a})(),'Stations with data');
    m5_press(host,'data-rs',function(v){return !!rd[+v]});
    ch.querySelectorAll('[data-rs]').forEach(function(b){b.onclick=function(){var s=+b.dataset.rs;rd[s]=!rd[s];draw()}});
    var st=[];for(var s=1;s<=n;s++)if(rd[s])st.push(s);var k=st.length,DW=60,DG=8,MS=22,x0=10,fx=x0+k*(DW+DG),W=Math.max(fx+n*MS+12,330),h='';
    h+='<line x1="10" y1="12" x2="'+(W-14)+'" y2="12" class="ln" style="stroke:var(--accent);stroke-width:1.6"/><polygon points="'+(W-6)+',12 '+(W-16)+',7 '+(W-16)+',17" style="fill:var(--accent)"/><text x="'+(W/2)+'" y="28" text-anchor="middle" font-size="13" style="fill:var(--muted)">Direction of packet movement</text>';
    st.forEach(function(s,j){var p=k-1-j,x=x0+p*(DW+DG);h+='<rect x="'+x+'" y="48" width="'+DW+'" height="44" rx="3" class="hl"/><text x="'+(x+DW/2)+'" y="66" text-anchor="middle" font-size="13">Data</text><text x="'+(x+DW/2)+'" y="83" text-anchor="middle" font-size="13">station '+s+'</text>'});
    var fr='';for(var i=0;i<n;i++){var lab=n-i,bit=rd[lab]?'1':'0';fr+=bit;var mx=fx+i*MS;h+='<text x="'+(mx+MS/2)+'" y="42" text-anchor="middle" font-size="13" style="fill:var(--muted)">'+lab+'</text><rect x="'+mx+'" y="48" width="'+MS+'" height="44" class="'+(bit==='1'?'hl':'bx')+'"/><text x="'+(mx+MS/2)+'" y="76" text-anchor="middle" font-size="15" class="mono"'+(bit==='1'?' font-weight="700"':'')+'>'+bit+'</text>'}
    st.forEach(function(s,j){var mx=fx+(n-s)*MS+MS/2,dx=x0+(k-1-j)*(DW+DG)+DW/2,y=102+j*12;h+='<path d="M'+mx+' 92 V'+y+' H'+dx+' V103" class="ln" style="stroke-width:1.4"/>'+m5_arrowUp(dx,93)});
    var H=Math.max(118,108+k*12)+18;h+='<text x="'+(fx+n*MS/2)+'" y="'+(H-4)+'" text-anchor="middle" font-size="13" style="fill:var(--muted)">Reservation frame</text>';
    host.querySelector('[data-svg]').innerHTML='<div class="dg"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Reservation frame '+fr+' and its data frames">'+h+'</svg></div>';
    host.querySelector('[data-fb]').innerHTML='Frame under labels '+(function(){var a=[];for(var q=n;q>=1;q--)a.push(q);return a.join(' ')})()+': <b class="mono">'+fr.split('').join(' ')+'</b>. '+(k?'Station'+(k>1?'s ':' ')+m5_list(st.map(String))+' send'+(k>1?'':'s')+' one data frame each, station '+st[0]+' first (it sits right next to the frame).':'Nobody reserved, so no data follows. The '+n+' minislots still went out.')+' Every interval costs <b>'+n+' minislots</b>, one per station, busy or not.'}
  host.querySelector('[data-nn]').oninput=function(){n=+this.value;host.querySelector('[data-nv]').textContent=n;for(var s in rd)if(+s>n)delete rd[s];draw()};
  draw();
}

/* ---------- reservation: what one interval costs ---------- */
function m5_resCostW(host){
  m5_css();var rd=[true,false,true,true,false],L=10,unused=false;
  host.innerHTML='<p class="m5-lead">One interval of the textbook figure, drawn to scale. Change who has data and how long a data frame is, and watch the reservation frame\'s share.</p>'+m5_chipRow('Has data:','data-rs',[1,2,3,4,5].map(function(s){return [s,'Station '+s]}),'Stations with data')+
   '<div class="m5-sl"><label class="lbl" for="m5resL">Data frame length (minislot times)</label><input type="range" id="m5resL" min="2" max="40" value="10" data-ll><b data-lv>10</b></div><div class="ctl" style="margin-top:8px"><button data-un>One reserved slot goes unused</button></div><div data-svg style="margin-top:6px"></div><div class="m5-row" data-st></div><p class="note" data-fb aria-live="polite"></p><p class="muted" style="font-size:14px;margin:6px 0 0">The slides give no frame sizes. Lengths here are in minislot times so you can compare the shares.</p>';
  function draw(){m5_press(host,'data-rs',function(v){return rd[+v-1]});var ub=host.querySelector('[data-un]');
    var st=[];rd.forEach(function(v,j){if(v)st.push(j+1)});var k=st.length;if(!k)unused=false;ub.disabled=!k;ub.setAttribute('aria-pressed',unused?'true':'false');
    var T=5+k*L,sc=560/T,x=600,h='',fr=[5,4,3,2,1].map(function(s){return rd[s-1]?'1':'0'}).join('');
    h+='<text x="20" y="16" font-size="13" style="fill:var(--muted)">← sent last</text><text x="600" y="16" text-anchor="end" font-size="13" style="fill:var(--muted)">sent first →</text>';
    var rw=5*sc;x-=rw;h+='<rect x="'+x+'" y="26" width="'+rw+'" height="40" style="fill:var(--amber);fill-opacity:.35;stroke:var(--amber)"/>';if(rw>=60)h+='<text x="'+(x+rw/2)+'" y="51" text-anchor="middle" font-size="13" class="mono">'+fr.split('').join(' ')+'</text>';
    st.forEach(function(s,j){var w=L*sc;x-=w;var un=unused&&j===k-1;h+='<rect x="'+(x+1)+'" y="26" width="'+(w-2)+'" height="40" rx="2" '+(un?'style="fill:none;stroke:var(--bad);stroke-dasharray:5 4"':'class="hl"')+'/>';if(w>=46)h+='<text x="'+(x+w/2)+'" y="51" text-anchor="middle" font-size="13"'+(un?' style="fill:var(--bad)"':'')+'>'+(un?'unused':'Data '+s)+'</text>'});
    h+='<text x="'+(600-rw/2)+'" y="84" text-anchor="'+(rw<80?'end':'middle')+'" font-size="13" style="fill:var(--amber)">'+(rw<80?'reservation frame ↑':'reservation frame')+'</text>';
    host.querySelector('[data-svg]').innerHTML='<div class="dg"><svg viewBox="0 0 620 92" role="img" aria-label="One reservation interval drawn to scale">'+h+'</svg></div>';
    var pc=function(a){return Math.round(100*a/T)+'%'},data=(k-(unused?1:0))*L;
    host.querySelector('[data-st]').innerHTML='<span>Interval: <b>5 + '+k+' × '+L+' = '+T+'</b></span><span>Reservation frame: <b>5 ('+pc(5)+')</b></span><span>Data: <b>'+data+' ('+pc(data)+')</b></span>'+(unused?'<span class="m5-bad">Reserved, unused: '+L+' ('+pc(L)+')</span>':'')+'<span>Collisions: <b>0</b></span>';
    host.querySelector('[data-fb]').innerHTML=!k?'Nobody has data, but the reservation frame <b>0 0 0 0 0</b> still goes out: <b>100%</b> of the interval is overhead. That is the idle cost.':unused?'The last station reserved a slot and then had nothing ready. Its slot passes empty: nobody else may use it. That is the "reserved but unused" limitation.':'The reservation frame is a fixed 5 minislots. Add stations or lengthen the frames and its share shrinks: reservation pays off under medium to heavy load.'}
  host.querySelectorAll('[data-rs]').forEach(function(b){b.onclick=function(){var s=+b.dataset.rs;rd[s-1]=!rd[s-1];draw()}});
  host.querySelector('[data-ll]').oninput=function(){L=+this.value;host.querySelector('[data-lv]').textContent=L;draw()};
  host.querySelector('[data-un]').onclick=function(){unused=!unused;draw()};
  draw();
}

/* ---------- polling: build the primary's schedule ---------- */
function m5_pollSeq(has0,script){var has=has0.slice(),seq=[],grp=[];
  script.forEach(function(a){var j=a[1],n0=seq.length;
    if(a[0]==='p'){seq.push(['P',j,'Poll',0]);if(has[j]){seq.push([j,'P','Data',1]);seq.push(['P',j,'ACK',0]);has[j]=false}else seq.push([j,'P','NAK',0])}
    else{seq.push(['P',j,'SEL',0]);seq.push([j,'P','ACK',0]);seq.push(['P',j,'Data',1]);seq.push([j,'P','ACK',0])}
    grp.push([a,seq.length-n0,seq.slice(n0).map(function(m){return m[2]})])});
  return {seq:seq,grp:grp,left:has}}
function m5_pollBuildW(host){
  m5_css();var N=['A','B','C','D','E'],has0=[false,true,false,false,false],script=[['p',0],['p',1],['s',2]],fail=false,MAX=10;
  host.innerHTML='<p class="m5-lead">You are the primary. Tap Poll or SEL to add an exchange to the schedule, and watch the frames pile up.</p>'+m5_chipRow('Has a frame for the primary:','data-hd',N.map(function(n,j){return [j,n]}),'Secondaries with a frame to send')+
   '<div class="ctl" style="margin-top:8px" role="group" aria-label="Poll a secondary"><span class="lbl">Add:</span>'+N.map(function(n,j){return '<button data-pp="'+j+'">Poll '+n+'</button>'}).join('')+'</div>'+
   '<div class="ctl" style="margin-top:8px" role="group" aria-label="Select a secondary"><span class="lbl">Add:</span>'+N.map(function(n,j){return '<button data-ps="'+j+'">SEL '+n+'</button>'}).join('')+'</div>'+
   '<div class="ctl" style="margin-top:8px"><button data-undo class="ghost">Undo</button><button data-clr class="ghost">Clear</button><button data-fail>Primary fails</button></div><div data-svg style="margin-top:8px"></div><div class="m5-row" data-st></div><p class="note" data-fb aria-live="polite"></p>';
  var X={P:62};N.forEach(function(_,j){X[j]=190+j*100});
  function draw(){m5_press(host,'data-hd',function(v){return has0[+v]});var fb=host.querySelector('[data-fail]');fb.setAttribute('aria-pressed',fail?'true':'false');
    host.querySelectorAll('[data-pp],[data-ps]').forEach(function(b){b.disabled=fail||script.length>=MAX});host.querySelector('[data-undo]').disabled=!script.length;host.querySelector('[data-clr]').disabled=!script.length;
    var r=m5_pollSeq(has0,script),seq=fail?[]:r.seq,y0=58,dy=28,H=y0+Math.max(seq.length,2)*dy+6,h='';
    h+='<text x="'+X.P+'" y="22" text-anchor="middle" font-size="14" font-weight="700"'+(fail?' style="fill:var(--bad)"':'')+'>Primary</text>';N.forEach(function(n,j){h+='<text x="'+X[j]+'" y="22" text-anchor="middle" font-size="14" font-weight="700">'+n+(has0[j]?' •':'')+'</text>'});
    ['P',0,1,2,3,4].forEach(function(q){h+='<line class="ln" x1="'+X[q]+'" y1="32" x2="'+X[q]+'" y2="'+(H-4)+'" stroke-dasharray="4 4"/>'});
    if(fail)h+='<text x="'+X.P+'" y="'+(y0+12)+'" text-anchor="middle" font-size="30" font-weight="700" style="fill:var(--bad)">✗</text><text x="360" y="'+(y0+10)+'" text-anchor="middle" font-size="14" style="fill:var(--bad)">no Polls, no SELs: the line stays silent</text>';
    else if(!seq.length)h+='<text x="360" y="'+(y0+10)+'" text-anchor="middle" font-size="14" style="fill:var(--muted)">Tap Poll or SEL to give the primary something to do</text>';
    seq.forEach(function(m,i){var a=X[m[0]],b=X[m[1]],y=y0+i*dy,dir=b>a?1:-1,d=m[3];
      h+='<line class="ln" x1="'+a+'" y1="'+y+'" x2="'+(b-dir*8)+'" y2="'+y+'" style="'+(d?'stroke:var(--accent);stroke-width:2.4':'')+'"/><polygon points="'+b+','+y+' '+(b-dir*10)+','+(y-5)+' '+(b-dir*10)+','+(y+5)+'" style="fill:'+(d?'var(--accent)':'var(--muted)')+'"/>';
      var mx=(a+b)/2;h+='<rect x="'+(mx-27)+'" y="'+(y-11)+'" width="54" height="21" rx="4" class="'+(d?'hl':'bx')+'"/><text x="'+mx+'" y="'+(y+4)+'" text-anchor="middle" font-size="13" font-weight="600">'+m[2]+'</text>'});
    host.querySelector('[data-svg]').innerHTML='<div class="dg"><svg viewBox="0 0 640 '+H+'" role="img" aria-label="Polling exchange diagram">'+h+'</svg></div><p class="muted" style="font-size:14px;margin:2px 0 0">• = has a frame for the primary. Highlighted arrows carry data.</p>';
    var tot=seq.length,dat=seq.filter(function(m){return m[3]}).length;
    host.querySelector('[data-st]').innerHTML='<span>Frames: <b>'+tot+'</b></span><span>Data: <b>'+dat+'</b></span><span>Control: <b>'+(tot-dat)+'</b></span>'+(tot?'<span>Data share: <b>'+Math.round(100*dat/tot)+'%</b></span>':'');
    var f=host.querySelector('[data-fb]');
    if(fail){var w=[];has0.forEach(function(v,j){if(v)w.push(N[j])});f.innerHTML='The primary is down. Nobody sends a Poll or a SEL, so <b>nobody may transmit</b>'+(w.length?', not even '+m5_list(w)+' with a frame waiting':'')+'. One failure stops the whole system.';return}
    if(!script.length){f.innerHTML='The schedule is empty. Each Poll costs 2 frames if the secondary has nothing (Poll, NAK) and 3 if it has a frame (Poll, Data, ACK). Each SEL costs 4 (SEL, ACK, Data, ACK).';return}
    f.innerHTML=r.grp.map(function(g){return (g[0][0]==='p'?'Poll ':'SEL ')+N[g[0][1]]+': '+g[2].join(', ')+' ('+g[1]+')'}).join('. ')+'. <b>Total '+tot+' frames, '+dat+' carry data.</b>'+(dat*3<tot?' Most of the line\'s time went to control frames.':'')+(script.length>=MAX?' (The schedule is full at '+MAX+' exchanges.)':'')}
  host.querySelectorAll('[data-hd]').forEach(function(b){b.onclick=function(){var j=+b.dataset.hd;has0[j]=!has0[j];draw()}});
  host.querySelectorAll('[data-pp]').forEach(function(b){b.onclick=function(){if(script.length<MAX){script.push(['p',+b.dataset.pp]);draw()}}});
  host.querySelectorAll('[data-ps]').forEach(function(b){b.onclick=function(){if(script.length<MAX){script.push(['s',+b.dataset.ps]);draw()}}});
  host.querySelector('[data-undo]').onclick=function(){script.pop();draw()};
  host.querySelector('[data-clr]').onclick=function(){script=[];draw()};
  host.querySelector('[data-fail]').onclick=function(){fail=!fail;draw()};
  draw();
}

/* ---------- controlled access compared: break one thing ---------- */
var m5_CMPS={norm:'Normal',idle:'Nobody has data',prim:'Primary crashes',tok:'Token is lost',cable:'A ring cable breaks'};
var m5_CMPO={
  res:{norm:['ok','Works','Frame 0 1 0 1 (labels 4 3 2 1), then Data 1 and Data 3. Overhead: 4 minislots.'],idle:['warn','Pays anyway','Frame 0 0 0 0 still goes out: 4 minislots spent, 0 data.'],prim:['ok','Not affected','There is no primary. Each station marks its own minislot.'],tok:['ok','Not affected','There is no token in reservation.'],cable:['ok','Not affected','The stations share one medium. There is no ring cable to break.']},
  poll:{norm:['ok','Works','Poll 1, Data, ACK, Poll 2, NAK, Poll 3, Data, ACK, Poll 4, NAK: 10 frames, 2 of them data.'],idle:['warn','Pays anyway','4 Polls and 4 NAKs: 8 control frames, 0 data.'],prim:['bad','Everything stops','No Polls, no SELs. Stations 1 and 3 have frames and can\'t send them. Single point of failure.'],tok:['ok','Not affected','There is no token in polling.'],cable:['ok','Not affected','The stations share one medium. There is no ring cable to break.']},
  tok:{norm:['ok','Works','Data 1, token 1 → 2 → 3, Data 3, token 3 → 4 → 1: 4 token passes per round.'],idle:['warn','Pays anyway','The token still goes around: 4 passes per round, 0 data.'],prim:['ok','Not affected','There is no primary. The token itself is the permission.'],tok:['bad','Everything stops','Nobody holds the token, so nobody may send until token management creates a new one.'],cable:['bad','Stops on a physical ring','The token can\'t cross the break. A dual ring would use its spare ring, a star ring hub would bypass the link.']}};
function m5_cmpSvg(m,sc){var h='',ready=sc==='idle'?[]:[1,3];
  if(m==='res'){var fr=[4,3,2,1].map(function(s){return ready.indexOf(s)>=0?'1':'0'});var x=150;fr.forEach(function(b,i){h+='<text x="'+(x+i*22+11)+'" y="40" text-anchor="middle" font-size="13" style="fill:var(--muted)">'+(4-i)+'</text><rect x="'+(x+i*22)+'" y="46" width="22" height="38" class="'+(b==='1'?'hl':'bx')+'"'+(sc==='idle'?' style="stroke:var(--amber);stroke-width:2"':'')+'/><text x="'+(x+i*22+11)+'" y="71" text-anchor="middle" font-size="15" class="mono">'+b+'</text>'});
    if(ready.length){h+='<rect x="76" y="46" width="66" height="38" rx="3" class="hl"/><text x="109" y="70" text-anchor="middle" font-size="13">Data 1</text><rect x="4" y="46" width="66" height="38" rx="3" class="hl"/><text x="37" y="70" text-anchor="middle" font-size="13">Data 3</text>'}
    else h+='<text x="74" y="70" text-anchor="middle" font-size="13" style="fill:var(--amber)">no data</text>'}
  else if(m==='poll'){var dead=sc==='prim';h+='<rect x="100" y="8" width="60" height="30" rx="5" class="'+(dead?'bx':'hl')+'"'+(dead?' style="stroke:var(--bad);stroke-width:2"':'')+'/><text x="130" y="28" text-anchor="middle" font-size="13" font-weight="700">Primary</text>';
    [1,2,3,4].forEach(function(s,i){var x=35+i*63,on=ready.indexOf(s)>=0;h+='<line x1="130" y1="38" x2="'+x+'" y2="78" class="ln"'+(dead?' style="stroke-dasharray:3 4;opacity:.5"':'')+'/><rect x="'+(x-22)+'" y="78" width="44" height="30" rx="5" class="'+(on&&!dead?'hl':'bx')+'"/><text x="'+x+'" y="98" text-anchor="middle" font-size="14" font-weight="700">'+s+(on?' •':'')+'</text>'});
    if(dead)h+='<text x="168" y="32" font-size="24" font-weight="700" style="fill:var(--bad)">✗</text>'}
  else{var Q=[[130,20],[214,60],[130,100],[46,60]];h+='<ellipse cx="130" cy="60" rx="84" ry="40" class="ln" style="stroke-width:1.6'+(sc==='cable'?';stroke-dasharray:none':'')+'"/>';
    Q.forEach(function(p,i){var s=i+1,on=ready.indexOf(s)>=0;h+='<rect x="'+(p[0]-22)+'" y="'+(p[1]-14)+'" width="44" height="28" rx="5" class="'+(on?'hl':'bx')+'"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" font-size="14" font-weight="700">'+s+(on?' •':'')+'</text>'});
    if(sc==='tok')h+='<text x="130" y="65" text-anchor="middle" font-size="13" style="fill:var(--bad)">token lost</text>';else h+='<circle cx="166" cy="14" r="11" style="fill:var(--amber)"/><text x="166" y="19" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--bg)">T</text>';
    if(sc==='cable')h+='<text x="186" y="98" font-size="24" font-weight="700" style="fill:var(--bad)">✗</text>'}
  return '<div class="dg"><svg viewBox="0 0 260 116" role="img" aria-label="'+m+' diagram">'+h+'</svg></div>'}
function m5_cmpW(host){
  m5_css();var sc='norm',T={res:'Reservation',poll:'Polling',tok:'Token passing'};
  host.innerHTML='<p class="m5-lead">Four stations, stations 1 and 3 have a frame. Pick something to go wrong and see which method it hurts.</p><div class="ctl" role="group" aria-label="What happens">'+Object.keys(m5_CMPS).map(function(k){return '<button data-sc="'+k+'">'+m5_CMPS[k]+'</button>'}).join('')+'</div><div class="m5-g3" style="grid-template-columns:minmax(0,1fr)" data-cards></div>';
  function draw(){m5_press(host,'data-sc',function(v){return v===sc});
    host.querySelector('[data-cards]').innerHTML=Object.keys(T).map(function(m){var o=m5_CMPO[m][sc];return '<div class="m5-card"><h4>'+T[m]+'</h4><div class="m5-hc">'+m5_cmpSvg(m,sc)+'<p class="m5-st"><span class="m5-'+o[0]+'">'+o[1]+'.</span> '+o[2]+'</p></div></div>'}).join('')}
  host.querySelectorAll('[data-sc]').forEach(function(b){b.onclick=function(){sc=b.dataset.sc;draw()}});
  draw();
}

/* ---------- why collisions: independent decisions vs permission ---------- */
function m5_whySim(p,seed,S){var r=m5_lcg(seed),A=[];for(var t=0;t<S;t++){var c=[];for(var s=0;s<5;s++)c.push(r()<p/100);A.push(c)}
  var rc=0,rl=0,rd=0;A.forEach(function(c){var n=c.filter(Boolean).length;if(n>1){rc++;rl+=n}else if(n===1)rd++});
  var q=[0,0,0,0,0],ptr=0,send=[],pd=0;A.forEach(function(c){c.forEach(function(v,s){if(v)q[s]++});var who=-1;for(var i=0;i<5;i++){var s2=(ptr+i)%5;if(q[s2]){who=s2;break}}if(who>=0){q[who]--;pd++;ptr=(who+1)%5}send.push({who:who,q:q.slice()})});
  return {A:A,rc:rc,rl:rl,rd:rd,send:send,pd:pd,wait:q.reduce(function(a,b){return a+b},0),arr:A.reduce(function(a,c){return a+c.filter(Boolean).length},0)}}
function m5_whyW(host){
  m5_css();var p=40,seed=7,S=16;
  host.innerHTML='<p class="m5-lead">Five stations, 16 time slots. Each slot, each station may get a new frame. Raise the load and compare the two grids. Same frames, different rule.</p><div class="m5-sl"><label class="lbl" for="m5whyP">Load: chance of a new frame per slot</label><input type="range" id="m5whyP" min="10" max="90" step="10" value="40" data-pv><b data-pvv>40%</b><button data-roll class="ghost" style="min-height:44px;border-radius:22px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:6px 16px;font:600 15px var(--f-ui);cursor:pointer">New run</button></div>'+
   '<p class="lbl" style="margin:12px 0 2px">Each station decides alone (random access)</p><div data-g1></div><div class="m5-row" data-s1></div><p class="lbl" style="margin:14px 0 2px">Permission first (one station per slot, taking turns)</p><div data-g2></div><div class="m5-row" data-s2></div><p class="note" data-fb aria-live="polite"></p>';
  function grid(R,mode){var X0=78,cw=33,h='';
    for(var s=0;s<5;s++)h+='<text x="4" y="'+(20+s*24)+'" font-size="13">Station '+(s+1)+'</text>';
    h+='<text x="4" y="'+(20+5*24+4)+'" font-size="13" font-weight="700">Channel</text>';
    R.A.forEach(function(c,t){var x=X0+t*cw,n=c.filter(Boolean).length;
      for(var s=0;s<5;s++){var y=6+s*24,st='style="fill:none;stroke:var(--line)"',lab='';
        if(mode==='rand'){if(c[s]){if(n>1){st='style="fill:var(--bad-soft);stroke:var(--bad)"';lab='<text x="'+(x+cw/2-1)+'" y="'+(y+15)+'" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--bad)">✗</text>'}else st='class="hl"'}}
        else{var e=R.send[t];if(e.who===s)st='class="hl"';else if(e.q[s]>0){lab='<circle cx="'+(x+cw/2-1)+'" cy="'+(y+10)+'" r="4" style="fill:var(--amber)"/>'}}
        h+='<rect x="'+x+'" y="'+y+'" width="'+(cw-3)+'" height="20" rx="3" '+st+'/>'+lab}
      var cy=6+5*24+4,ok=mode==='rand'?n===1:R.send[t].who>=0,bad=mode==='rand'&&n>1;
      h+='<text x="'+(x+cw/2-1)+'" y="'+(cy+15)+'" text-anchor="middle" font-size="14" font-weight="700" style="fill:'+(bad?'var(--bad)':ok?'var(--accent)':'var(--muted)')+'">'+(bad?'✗':ok?'✓':'·')+'</text>'});
    return '<div class="dg"><svg viewBox="0 0 620 '+(6+6*24+8)+'" role="img" aria-label="Slots grid">'+h+'</svg></div>'}
  function draw(){var R=m5_whySim(p,seed,S);
    host.querySelector('[data-g1]').innerHTML=grid(R,'rand');host.querySelector('[data-g2]').innerHTML=grid(R,'perm');
    host.querySelector('[data-s1]').innerHTML='<span>New frames: <b>'+R.arr+'</b></span><span>Delivered: <b>'+R.rd+'</b></span><span class="m5-bad">Slots with a collision: '+R.rc+' of '+S+'</span><span>Frames destroyed: <b>'+R.rl+'</b></span>';
    host.querySelector('[data-s2]').innerHTML='<span>New frames: <b>'+R.arr+'</b></span><span>Delivered: <b>'+R.pd+'</b></span><span class="m5-ok">Collisions: 0</span><span>Still waiting at the end: <b>'+R.wait+'</b></span>';
    host.querySelector('[data-fb]').innerHTML='Top grid: a red ✗ column is a slot where two or more stations decided "now" without knowing about each other. Bottom grid: the same frames, but only the station with permission sends; the others wait (amber dot). '+(p>=60?'At this load the top channel is mostly collisions, while the bottom one is busy every slot and pays in <b>waiting</b>, not in lost frames.':'Push the load up and watch the red columns multiply on top. The bottom grid never gets one.')}
  host.querySelector('[data-pv]').oninput=function(){p=+this.value;host.querySelector('[data-pvv]').textContent=p+'%';draw()};
  host.querySelector('[data-roll]').onclick=function(){seed++;draw()};
  draw();
}

/* ---------- FDMA / TDMA: the textbook figure with live controls ---------- */
var m5_SCOL=['fill:var(--accent);fill-opacity:.9','fill:var(--ink)','fill:var(--amber);fill-opacity:.85','fill:var(--accent);fill-opacity:.38'];
function m5_chanFigW(host,mode){
  m5_css();var act=[true,true,false,true],burst=false,guard=false,F=20,dp=0;
  var extra=mode==='fdma'?'<div class="ctl" style="margin-top:8px"><button data-burst>Station 1 has a burst of data</button><button data-guard>Show guard bands</button></div>':
    '<div class="m5-sl"><label class="lbl" for="m5tdF">Frame length</label><input type="range" id="m5tdF" min="4" max="40" step="4" value="20" data-ff><b data-fv>20 ms</b></div><div class="m5-sl"><label class="lbl" for="m5tdD">Station 1\'s clock runs late by</label><input type="range" id="m5tdD" min="0" max="100" step="10" value="0" data-dd><b data-dv>0 ms</b></div>';
  host.innerHTML='<p class="m5-lead">'+(mode==='fdma'?'The textbook FDMA figure. Silence or wake a station, give station 1 more data, and watch its band.':'The textbook TDMA figure. Silence or wake a station, stretch the frame, then let station 1\'s clock drift.')+'</p>'+m5_chipRow('Sending data:','data-sa',[1,2,3,4].map(function(s){return [s,'Station '+s]}),'Stations sending')+extra+'<div data-svg style="margin-top:8px"></div><p class="note" data-fb aria-live="polite"></p>';
  function axes(x,y,w,hh){return '<line x1="'+x+'" y1="'+(y+hh)+'" x2="'+(x+w)+'" y2="'+(y+hh)+'" class="ln"/><polygon points="'+(x+w+6)+','+(y+hh)+' '+(x+w-2)+','+(y+hh-4)+' '+(x+w-2)+','+(y+hh+4)+'" style="fill:var(--muted)"/><line x1="'+x+'" y1="'+(y+hh)+'" x2="'+x+'" y2="'+(y-6)+'" class="ln"/><polygon points="'+x+','+(y-12)+' '+(x-4)+','+(y-4)+' '+(x+4)+','+(y-4)+'" style="fill:var(--muted)"/><text x="'+(x-12)+'" y="'+(y+2)+'" font-size="13" font-style="italic">f</text><text x="'+(x+w-2)+'" y="'+(y+hh+16)+'" font-size="13" font-style="italic">t</text>'}
  function cell(x,y,w,hh,s,on){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" '+(on?'style="'+m5_SCOL[s]+';stroke:var(--ink);stroke-width:.8"':'style="fill:none;stroke:var(--muted);stroke-dasharray:3 3"')+'/>'}
  function mini(x,y,s){var w=132,hh=54,h=axes(x,y,w,hh);
    if(mode==='fdma'){for(var r=0;r<4;r++)h+=cell(x+6,y+4+r*12,w-36,9,r,r===s&&act[s])}
    else{for(var c=0;c<4;c++)h+=cell(x+6+c*18,y+6,14,hh-8,c,c===s&&act[s])}
    return h+'<text x="'+(x+w-22)+'" y="'+(y+hh-12)+'" font-size="15" font-weight="700">…</text>'}
  function draw(){m5_press(host,'data-sa',function(v){return act[+v-1]});
    var slot=F/4,dms=slot*dp/100,h='',ST=[[20,40,130,36,'top'],[536,40,382,36,'top'],[20,320,130,296,'bot'],[536,320,382,296,'bot']];
    if(mode==='fdma'){host.querySelector('[data-burst]').setAttribute('aria-pressed',burst?'true':'false');host.querySelector('[data-guard]').setAttribute('aria-pressed',guard?'true':'false')}
    h+='<rect x="40" y="148" width="560" height="104" style="fill:var(--soft);stroke:var(--muted)"/><rect x="150" y="156" width="340" height="88" style="fill:var(--card);stroke:var(--muted)"/><text x="546" y="196" text-anchor="middle" font-size="13">Common</text><text x="546" y="213" text-anchor="middle" font-size="13">channel</text>';
    ST.forEach(function(q,s){var bx=q[0],by=q[1],cx=bx+42,top=q[4]==='top',on=act[s];
      h+='<rect x="'+bx+'" y="'+by+'" width="84" height="34" rx="5" class="'+(on?'bx':'bx')+'"/><text x="'+cx+'" y="'+(by+22)+'" text-anchor="middle" font-size="13" font-weight="700">Station '+(s+1)+'</text>';
      if(top){h+='<text x="'+cx+'" y="12" text-anchor="middle" font-size="13" style="fill:'+(on?'var(--ink)':'var(--accent)')+'">'+(on?'Data':'Silent')+'</text><line x1="'+cx+'" y1="16" x2="'+cx+'" y2="'+(by-8)+'" class="ln"/>'+m5_arrowDn(cx,by)+'<line x1="'+cx+'" y1="'+(by+34)+'" x2="'+cx+'" y2="140" class="ln"/>'+m5_arrowDn(cx,148)}
      else{h+='<text x="'+cx+'" y="392" text-anchor="middle" font-size="13" style="fill:'+(on?'var(--ink)':'var(--accent)')+'">'+(on?'Data':'Silent')+'</text><line x1="'+cx+'" y1="378" x2="'+cx+'" y2="'+(by+42)+'" class="ln"/>'+m5_arrowUp(cx,by+34)+'<line x1="'+cx+'" y1="'+by+'" x2="'+cx+'" y2="261" class="ln"/>'+m5_arrowUp(cx,252)}
      h+=mini(q[2],q[3],s)});
    if(mode==='fdma'){var g=guard?7:2,bh=(76-3*g)/4;for(var r=0;r<4;r++){var y=162+r*(bh+g);h+=cell(170,y,270,bh,r,act[r]);if(!act[r])h+='<text x="305" y="'+(y+bh/2+4)+'" text-anchor="middle" font-size="12" style="fill:var(--muted)">band '+(r+1)+' empty</text>';if(guard&&r<3)h+='<rect x="170" y="'+(y+bh)+'" width="270" height="'+g+'" style="fill:var(--bad);fill-opacity:.25"/>'}
      if(guard)h+='<text x="446" y="'+(162+bh+g)+'" font-size="12" style="fill:var(--bad)">guard</text>';
      h+='<text x="458" y="232" font-size="15" font-weight="700">…</text>'+axes(166,160,300,78).replace(/<text[^>]*>[ft]<\/text>/g,'');
      if(burst&&act[0])h+='<g>'+[0,1,2].map(function(i){return '<rect x="'+(108+i*6)+'" y="'+(6+i*5)+'" width="18" height="12" rx="2" style="'+m5_SCOL[0]+';stroke:var(--ink);stroke-width:.6"/>'}).join('')+'<text x="140" y="30" font-size="12" font-weight="600">3 frames waiting</text></g>'}
    else{var sw=(270)/8,px=sw*dp/100;for(var j=0;j<8;j++){var s2=j%4,x=170+j*sw+(s2===0?px:0);h+=cell(x,166,sw-4,64,s2,act[s2]);if(act[s2])h+='<text x="'+(x+(sw-4)/2)+'" y="203" text-anchor="middle" font-size="12" font-weight="700" style="fill:'+(s2===1?'var(--bg)':'var(--ink)')+'">'+(s2+1)+'</text>'}
      if(px>0&&act[0]&&act[1])for(var f2=0;f2<2;f2++){var ox=170+(f2*4+1)*sw;h+='<rect x="'+ox+'" y="162" width="'+Math.min(px,sw)+'" height="72" style="fill:var(--bad);fill-opacity:.45;stroke:var(--bad)"/>'}
      h+=axes(166,160,300,74).replace(/<text[^>]*>[ft]<\/text>/g,'')+'<text x="458" y="226" font-size="15" font-weight="700">…</text>';
      h+='<text x="170" y="252" font-size="12" text-anchor="middle" style="fill:var(--muted)">0</text><text x="'+(170+4*sw)+'" y="252" font-size="12" text-anchor="middle" style="fill:var(--muted)">'+F+' ms</text><text x="'+(170+8*sw)+'" y="252" font-size="12" text-anchor="middle" style="fill:var(--muted)">'+2*F+' ms</text>'}
    host.querySelector('[data-svg]').innerHTML='<div class="dg"><svg viewBox="0 0 640 400" role="img" aria-label="'+mode.toUpperCase()+' figure: four stations and the common channel">'+h+'</svg></div>';
    var sil=[];act.forEach(function(v,j){if(!v)sil.push(j+1)});var fb=host.querySelector('[data-fb]');
    if(mode==='fdma'){fb.innerHTML=(burst&&act[0]?'Station 1 has 3 frames waiting, but its band stays exactly as wide as before. It may not borrow '+(sil.length?'station '+m5_list(sil.map(String))+'\'s empty band':'another station\'s band')+': the band belongs to its owner all the time. ':'')+(sil.length?'Station'+(sil.length>1?'s ':' ')+m5_list(sil.map(String))+(sil.length>1?' are':' is')+' silent, so '+(sil.length>1?'their bands stay':'its band stays')+' <b>empty and wasted</b> on the common channel. ':'Every band is in use, all at the same time. ')+(guard?'The red gaps are <b>guard bands</b>: unused frequencies that keep neighbouring bands from bleeding into each other. 4 bands need 3 gaps.':'')}
    else{fb.innerHTML='Frame '+F+' ms, 4 slots, so each slot is <b>'+m5_f2(slot)+' ms</b>, with the whole bandwidth during it. '+(sil.length?'Slot'+(sil.length>1?'s ':' ')+m5_list(sil.map(String))+' go'+(sil.length>1?'':'es')+' out <b>empty</b> in every frame. ':'')+(dp>0?(act[0]&&act[1]?'Station 1 starts '+m5_f2(dms)+' ms late, so its slot runs '+m5_f2(dms)+' ms into station 2\'s slot: the red overlap garbles both. That is why TDMA needs <b>precise synchronization</b>.':'Station 1\'s clock is late, but '+(act[0]?'station 2 is silent, so nothing overlaps this time.':'station 1 is silent, so nothing is sent late.')):'')}
    if(mode==='tdma'){host.querySelector('[data-fv]').textContent=F+' ms';host.querySelector('[data-dv]').textContent=m5_f2(dms)+' ms'}}
  host.querySelectorAll('[data-sa]').forEach(function(b){b.onclick=function(){var s=+b.dataset.sa-1;act[s]=!act[s];draw()}});
  if(mode==='fdma'){host.querySelector('[data-burst]').onclick=function(){burst=!burst;draw()};host.querySelector('[data-guard]').onclick=function(){guard=!guard;draw()}}
  else{host.querySelector('[data-ff]').oninput=function(){F=+this.value;draw()};host.querySelector('[data-dd]').oninput=function(){dp=+this.value;draw()}}
  draw();
}

/* ---------- CDMA figure, symbolic: what the receiver's inner product keeps ---------- */
function m5_cdmaSymW(host){
  m5_css();var bits=[0,0,null,1],rx=1,W=m5_walsh(4);
  host.innerHTML='<p class="m5-lead">The textbook CDMA figure. Change what each station sends, then pick the station the receiver wants and see which terms survive.</p><div class="ctl" data-bits></div><div data-svg style="margin-top:6px"></div><div class="ctl" role="group" aria-label="Receiver wants station" style="margin-top:8px"><span class="lbl">Receiver wants:</span>'+[1,2,3,4].map(function(s){return '<button data-rx="'+(s-1)+'">Station '+s+'</button>'}).join('')+'</div><div class="note" data-fb style="margin-top:10px" aria-live="polite"></div>';
  function cyc(b){return b===1?0:b===0?null:1}
  function draw(){var d=bits.map(m5_bitVal);
    host.querySelector('[data-bits]').innerHTML='<span class="lbl">Tap to change:</span>'+bits.map(function(b,i){return '<button data-cb="'+i+'" style="min-width:110px">Station '+(i+1)+': '+m5_bitName(b)+'</button>'}).join('');
    host.querySelectorAll('[data-cb]').forEach(function(x){x.onclick=function(){var i=+x.dataset.cb;bits[i]=cyc(bits[i]);draw()}});
    m5_press(host,'data-rx',function(v){return +v===rx});
    var ST=[[40,52,'top'],[516,52,'top'],[40,236,'bot'],[516,236,'bot']],h='';
    h+='<rect x="30" y="122" width="580" height="80" style="fill:var(--soft);stroke:var(--muted)"/><text x="548" y="158" text-anchor="middle" font-size="13">Common</text><text x="548" y="175" text-anchor="middle" font-size="13">channel</text><text x="70" y="168" font-size="13">Data</text><rect x="108" y="146" width="380" height="32" style="fill:var(--card);stroke:var(--muted)"/>';
    var terms=[0,1,2,3].map(function(i){return '<tspan style="fill:'+(d[i]===0?'var(--muted)':'var(--accent)')+'"'+(d[i]===0?' text-decoration="line-through"':'')+'>d'+(i+1)+'·c'+(i+1)+'</tspan>'}).join(' + ');
    h+='<text x="298" y="168" text-anchor="middle" font-size="15" font-style="italic">'+terms+'</text>';
    ST.forEach(function(q,i){var bx=q[0],by=q[1],cx=bx+42,top=q[2]==='top';h+='<rect x="'+bx+'" y="'+by+'" width="84" height="34" rx="5" class="'+(i===rx?'hl':'bx')+'"/><text x="'+cx+'" y="'+(by+22)+'" text-anchor="middle" font-size="13" font-weight="700">Station '+(i+1)+'</text>';
      var dl='d'+(i+1)+' = '+m5_sg(d[i]),pl='d'+(i+1)+'·c'+(i+1);
      if(top)h+='<text x="'+cx+'" y="14" text-anchor="middle" font-size="13" font-style="italic" style="fill:var(--accent)">'+dl+'</text><line x1="'+cx+'" y1="20" x2="'+cx+'" y2="'+(by-8)+'" class="ln"/>'+m5_arrowDn(cx,by)+'<line x1="'+cx+'" y1="'+(by+34)+'" x2="'+cx+'" y2="114" class="ln"/>'+m5_arrowDn(cx,122)+'<text x="'+(cx+10)+'" y="106" font-size="13" font-style="italic" style="fill:var(--accent)">'+pl+'</text>';
      else h+='<text x="'+cx+'" y="304" text-anchor="middle" font-size="13" font-style="italic" style="fill:var(--accent)">'+dl+'</text><line x1="'+cx+'" y1="290" x2="'+cx+'" y2="'+(by+42)+'" class="ln"/>'+m5_arrowUp(cx,by+34)+'<line x1="'+cx+'" y1="'+by+'" x2="'+cx+'" y2="211" class="ln"/>'+m5_arrowUp(cx,202)+'<text x="'+(cx+10)+'" y="224" font-size="13" font-style="italic" style="fill:var(--accent)">'+pl+'</text>'});
    host.querySelector('[data-svg]').innerHTML='<div class="dg"><svg viewBox="0 0 640 312" role="img" aria-label="CDMA: four stations add d times c on one channel">'+h+'</svg></div>';
    var k=rx,c=W[k],parts=[],nums=[],sum=0;for(var i=0;i<4;i++){var cc=m5_dotp(W[i],c);parts.push('d'+(i+1)+'(c'+(i+1)+'·c'+(k+1)+')');var keep=i===k;nums.push('<span class="'+(keep?'':'m5-x')+'">d'+(i+1)+'·'+cc+'</span>');sum+=d[i]*cc}
    var v=sum/4;
    host.querySelector('[data-fb]').innerHTML='<span class="mono" style="font-size:15px">channel · c'+(k+1)+' = '+parts.join(' + ')+'<br>= '+nums.join(' + ')+'<br>= 4 × d'+(k+1)+' = 4 × '+(d[k]<0?'('+m5_sg(d[k])+')':m5_sg(d[k]))+' = <b>'+m5_sg(sum)+'</b></span><br>Divide by N = 4: <b>'+m5_sg(v)+'</b> → <b>'+m5_meaning(v)+'</b>. All four signals really do overlap on the channel, yet every other station\'s term is multiplied by 0 (different codes) and drops out. The signals overlap, but nothing is lost, so this is not a collision.'}
  host.querySelectorAll('[data-rx]').forEach(function(b){b.onclick=function(){rx=+b.dataset.rx;draw()}});
  draw();
}

/* ---------- inner product: flip chips of your own code ---------- */
function m5_dotW(host){
  m5_css();var W=m5_walsh(4),a=2,B=[1,1,1,1];
  host.innerHTML='<p class="m5-lead">The slide\'s example: [+1 +1 −1 −1] against [+1 +1 +1 +1]. Pick the first code, then tap the chips of the second one to flip them.</p><div class="ctl" role="group" aria-label="First code"><span class="lbl">First code:</span>'+W.map(function(_,i){return '<button data-a1="'+i+'">c'+(i+1)+'</button>'}).join('')+'</div><div class="ctl" role="group" aria-label="Second code chips" style="margin-top:8px" data-bb></div><div class="ctl" style="margin-top:6px"><span class="lbl">Set second to:</span>'+W.map(function(_,i){return '<button data-b1="'+i+'" class="ghost">c'+(i+1)+'</button>'}).join('')+'</div><div data-out style="margin-top:10px"></div>';
  var out=host.querySelector('[data-out]');
  function draw(){m5_press(host,'data-a1',function(v){return +v===a});
    host.querySelector('[data-bb]').innerHTML='<span class="lbl">Second code, tap a chip:</span>'+B.map(function(v,j){return '<button class="m5-flip" data-fl="'+j+'">'+m5_sg(v)+'</button>'}).join('');
    host.querySelectorAll('[data-fl]').forEach(function(x){x.onclick=function(){var j=+x.dataset.fl;B[j]=-B[j];draw()}});
    var A=W[a],pr=A.map(function(v,j){return v*B[j]}),s=m5_dotp(A,B),row=-1,neg=-1;W.forEach(function(r,i){if(r.join()===B.join())row=i;if(r.map(function(x){return -x}).join()===B.join())neg=i});
    var all=W.map(function(r,i){return 'c'+(i+1)+': <b>'+m5_sg(m5_dotp(r,B))+'</b>'}).join(' &nbsp; ');
    var msg=row===a?'Same code: every product is +1, so the sum is <b>N = 4</b>.':row>=0?'Two different Walsh rows: two products are +1, two are −1, and they cancel to <b>0</b>. Orthogonal.':neg>=0?'This is c'+(neg+1)+' with every sign flipped (the code for sending bit 0). Against c'+(neg+1)+' it gives −4.':'This code is not a Walsh row. Look at the line below: it gives ±2 with some of the c codes, so it is <b>not orthogonal</b> to them, and a receiver could not separate it from them.';
    out.innerHTML='<div class="tbl"><table class="plain mono-t" style="width:auto"><tbody><tr><td>c'+(a+1)+'</td>'+A.map(function(v){return '<td style="text-align:center">'+m5_sg(v)+'</td>'}).join('')+'</tr><tr><td>second</td>'+B.map(function(v){return '<td style="text-align:center">'+m5_sg(v)+'</td>'}).join('')+'</tr><tr><td>product</td>'+pr.map(function(v){return '<td style="text-align:center;font-weight:700;'+(v<0?'color:var(--bad)':'')+'">'+m5_sg(v)+'</td>'}).join('')+'</tr></tbody></table></div><p class="note" style="margin-top:8px">Sum of the products: '+pr.map(m5_sg).join(' ')+' = <b>'+m5_sg(s)+'</b>. '+msg+'<br><span class="muted" style="font-size:14px">Second code against every W<sub>4</sub> row: '+all+'</span></p>'}
  host.querySelectorAll('[data-a1]').forEach(function(x){x.onclick=function(){a=+x.dataset.a1;draw()}});
  host.querySelectorAll('[data-b1]').forEach(function(x){x.onclick=function(){B=W[+x.dataset.b1].slice();draw()}});
  draw();
}

/* ---------- Walsh: every pair of rows at once ---------- */
function m5_walshWrong(n){var W=[[1]];while(W.length<n){var k=W.length,X=[];for(var r=0;r<2*k;r++){var row=[];for(var c=0;c<2*k;c++)row.push(W[r%k][c%k]);X.push(row)}W=X}return W}
function m5_wgridW(host){
  m5_css();var N=4,wrong=false,sel=[0,1];
  host.innerHTML='<p class="m5-lead">Each cell is the inner product of two rows. Tap a cell to see the multiplication. Then build the table without the complement and see what breaks.</p><div class="ctl" role="group" aria-label="Table size"><span class="lbl">Table:</span>'+[2,4,8].map(function(n){return '<button data-wn="'+n+'">W'+n+'</button>'}).join('')+'<button data-wr>Skip the complement</button></div><div data-g style="margin-top:8px;overflow-x:auto"></div><div class="note" data-fb style="margin-top:10px" aria-live="polite"></div>';
  function draw(){m5_press(host,'data-wn',function(v){return +v===N});host.querySelector('[data-wr]').setAttribute('aria-pressed',wrong?'true':'false');
    var W=wrong?m5_walshWrong(N):m5_walsh(N),bad=0,h='<table class="m5-wg"><tr><th></th>'+W.map(function(_,j){return '<th>r'+(j+1)+'</th>'}).join('')+'</tr>';
    W.forEach(function(r,i){h+='<tr><th>r'+(i+1)+'</th>';W.forEach(function(q,j){var v=m5_dotp(r,q),cls=(i===j?'d':v!==0?'bad':'')+(sel[0]===i&&sel[1]===j?' on':'');if(i!==j&&v!==0)bad++;h+='<td class="'+cls+'"><button data-c="'+i+','+j+'" aria-label="row '+(i+1)+' times row '+(j+1)+'">'+v+'</button></td>'});h+='</tr>'});
    host.querySelector('[data-g]').innerHTML=h+'</table>';
    host.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){sel=b.dataset.c.split(',').map(Number);draw()}});
    var A=W[sel[0]],B=W[sel[1]],pr=A.map(function(v,j){return v*B[j]}),s=m5_dotp(A,B);
    host.querySelector('[data-fb]').innerHTML='<span class="mono" style="font-size:15px">r'+(sel[0]+1)+' = '+m5_vec(A)+'<br>r'+(sel[1]+1)+' = '+m5_vec(B)+'<br>products '+m5_vec(pr)+', sum = <b>'+s+'</b></span><br>'+(wrong?'<span class="m5-bad">Without the complement every row is all +1s.</span> Every pair gives N = '+N+', so all stations would have the same code and no receiver could tell them apart.':'Diagonal: a row with itself gives <b>N = '+N+'</b>. Every other cell is <b>0</b>'+(bad?'':': all '+N*(N-1)+' pairs of different rows are orthogonal')+'. That is why the doubling rule flips the bottom-right copy.')}
  host.querySelectorAll('[data-wn]').forEach(function(b){b.onclick=function(){N=+b.dataset.wn;sel=[0,1];draw()}});
  host.querySelector('[data-wr]').onclick=function(){wrong=!wrong;draw()};
  draw();
}

/* ---------- channelization compared: one channel, change the number of stations ---------- */
function m5_chmCalc(k){var B=12,g=0.5,Fr=20,R=8,chip=8,N=8;while(N<k)N*=2;var per=(B-(k-1)*g)/k,slot=Fr/k;return {per:per,guardTot:(k-1)*g,slot:slot,bits:R*1e6*slot/1e3,N:N,cdma:chip/N}}
function m5_chmW(host){
  m5_css();var k=5,sil=false;
  host.innerHTML='<p class="m5-lead">The take-home channel: 12 MHz, 0.5 MHz guard bands, a 20 ms TDMA frame at 8 Mbps, 8-chip codes at 8 Mchips/s. Change the number of stations, or silence station 3, and see what each method gives up.</p><div class="m5-sl"><label class="lbl" for="m5chK">Stations</label><input type="range" id="m5chK" min="1" max="10" value="5" data-kk><b data-kv>5</b></div><div class="ctl" style="margin-top:8px"><button data-sil>Station 3 goes silent</button></div><div data-out style="margin-top:8px"></div>';
  function bar(segs,lab0,lab1){var h='';segs.forEach(function(s){h+='<rect x="'+s[0]+'" y="6" width="'+Math.max(s[1],1)+'" height="32" '+s[2]+'/>'+(s[3]&&s[1]>=14?'<text x="'+(s[0]+s[1]/2)+'" y="27" text-anchor="middle" font-size="13" font-weight="600">'+s[3]+'</text>':'')});
    return '<div class="dg"><svg viewBox="0 0 360 58" role="img" aria-label="Channel split">'+h+'<text x="10" y="54" font-size="13" style="fill:var(--muted)">'+lab0+'</text><text x="350" y="54" text-anchor="end" font-size="13" style="fill:var(--muted)">'+lab1+'</text></svg></div>'}
  function draw(){var c=m5_chmCalc(k),s3=sil&&k>=3,sc=340/12,f=[],x=10,on='class="hl"',off='style="fill:none;stroke:var(--muted);stroke-dasharray:4 3"',gd='style="fill:var(--bad);fill-opacity:.3"';
    host.querySelector('[data-sil]').disabled=k<3;host.querySelector('[data-sil]').setAttribute('aria-pressed',s3?'true':'false');
    for(var i=0;i<k;i++){var w=c.per*sc;f.push([x,w,i===2&&s3?off:on,String(i+1)]);x+=w;if(i<k-1){f.push([x,0.5*sc,gd,'']);x+=0.5*sc}}
    var t=[],sw=340/k;for(var j=0;j<k;j++)t.push([10+j*sw+1,sw-2,j===2&&s3?off:on,String(j+1)]);
    var cd=[[10,340,on,(s3?(k-1)+' of '+k+' stations sending':'all '+k+' station'+(k>1?'s':'')+' at once')]];
    var h='<div class="m5-card"><h4>FDMA</h4>'+bar(f,'0','12 MHz')+'<p class="m5-st">'+(k>1?'Guard bands: '+(k-1)+' × 0.5 = '+m5_f2(c.guardTot)+' MHz. ':'One station, no guard band needed. ')+'Each station: (12 − '+m5_f2(c.guardTot)+') ÷ '+k+' = <b>'+m5_f2(c.per)+' MHz</b>, all the time.'+(s3?' <span class="m5-bad">Band 3 sits idle: '+m5_f2(c.per)+' MHz wasted.</span>':'')+'</p></div>';
    h+='<div class="m5-card"><h4>TDMA</h4>'+bar(t,'0','20 ms frame')+'<p class="m5-st">Each slot: 20 ÷ '+k+' = <b>'+m5_f2(c.slot)+' ms</b>, at the full 8 Mbps: <b>'+m5_th(c.bits)+' bits</b> per station per frame.'+(s3?' <span class="m5-bad">Slot 3 goes out empty: '+m5_f2(c.slot)+' ms of every 20 ms wasted.</span>':'')+'</p></div>';
    h+='<div class="m5-card"><h4>CDMA</h4>'+bar(cd,'whole band','whole time')+'<p class="m5-st">Codes are rows of W<sub>'+c.N+'</sub>, so '+c.N+' chips per bit: 8 ÷ '+c.N+' = <b>'+m5_f2(c.cdma)+' Mbps</b> per station, room for '+c.N+' stations.'+(c.N>8?' <span class="m5-warn">More than 8 stations: 8-chip codes run out, so the codes double to '+c.N+' chips and every station\'s rate halves.</span>':'')+(s3?' Station 3 adds 0 to the sum. Nothing looks empty, and the others keep their rate, but its code can\'t go to anyone else.':'')+'</p></div>';
    host.querySelector('[data-out]').innerHTML='<div class="m5-g3" style="grid-template-columns:minmax(0,1fr)">'+h+'</div><p class="muted" style="font-size:14px;margin:6px 0 0">Watch the costs grow with the number of stations: FDMA loses more bandwidth to guard bands, TDMA slots get shorter, CDMA needs longer codes. None of them collide.</p>'}
  host.querySelector('[data-kk]').oninput=function(){k=+this.value;host.querySelector('[data-kv]').textContent=k;draw()};
  host.querySelector('[data-sil]').onclick=function(){sil=!sil;draw()};
  draw();
}

/* ---------- summary map: who decides, and what the channel looks like ---------- */
var m5_SUMM=[['aloha','Pure ALOHA',0],['csmacd','CSMA/CD',0],['res','Reservation',1],['poll','Polling',1],['tok','Token passing',1],['fdma','FDMA',2],['tdma','TDMA',2],['cdma','CDMA',2]];
var m5_SUMF=['The station alone','A permission','A fixed share'];
var m5_SUMT={aloha:'Each station sends as soon as its frame is ready. Stations 1, 3 and 4 start together and all three frames are destroyed. <b>Collisions possible.</b>',
  csmacd:'Each station senses the line, finds it idle, and sends. All three started together, detect the collision, stop, and back off. <b>Collisions possible.</b>',
  res:'The reservation frame 0 1 1 0 1 (labels 5 4 3 2 1) gives stations 1, 3 and 4 a data slot each. The cost is 5 minislots every interval. <b>No collisions.</b>',
  poll:'The primary polls 1 to 5: three Data + ACK exchanges, two NAKs. 13 frames, 3 of them data. The cost is 10 control frames, and the primary is a single point of failure. <b>No collisions.</b>',
  tok:'The token goes 1 → 2 → 3 → 4 → 5 → 1. Stations 1, 3 and 4 send while they hold it. The cost is 5 token passes per round, plus token management. <b>No collisions.</b>',
  fdma:'Stations 1, 3 and 4 send all the time in their own bands. Bands 2 and 5 stay empty. The cost is that idle bands are wasted and guard bands are needed between bands. <b>No collisions.</b>',
  tdma:'Stations 1, 3 and 4 fill their slots in every frame; slots 2 and 5 go out empty. The cost is precise time synchronization and waiting for your own slot. <b>No collisions.</b>',
  cdma:'All three send at once over the whole band: the channel carries d1·c1 + d3·c3 + d4·c4. The cost is extra coding and decoding work. <b>No collisions:</b> the codes separate them.'};
function m5_sumStrip(m){var h='',y=8,X0=20,W=580,blk=function(x,w,lab,k,yy,hh){var st=k==='d'?'class="hl"':k==='c'?'style="fill:var(--soft);stroke:var(--muted);stroke-dasharray:4 3"':k==='x'?'style="fill:var(--bad-soft);stroke:var(--bad)"':'style="fill:none;stroke:var(--line);stroke-dasharray:3 3"';return '<rect x="'+x+'" y="'+(yy||y)+'" width="'+w+'" height="'+(hh||34)+'" rx="3" '+st+'/>'+(lab?'<text x="'+(x+w/2)+'" y="'+((yy||y)+(hh||34)/2+5)+'" text-anchor="middle" font-size="12" font-weight="600"'+(k==='x'?' style="fill:var(--bad)"':'')+'>'+lab+'</text>':'')};
  var seq=function(items){var w=W/items.length;items.forEach(function(it,i){h+=blk(X0+i*w+1,w-2,it[0],it[1])})};
  if(m==='aloha'||m==='csmacd'){var bw=m==='aloha'?160:70;[1,3,4].forEach(function(s,i){h+='<rect x="'+X0+'" y="'+(4+i*14)+'" width="'+bw+'" height="12" rx="2" style="fill:var(--bad-soft);stroke:var(--bad)"/><text x="'+(X0+bw+6)+'" y="'+(14+i*14)+'" font-size="12">'+s+'</text>'});
    h+='<text x="'+(X0+bw+28)+'" y="28" font-size="13" font-weight="700" style="fill:var(--bad)">✗ collision'+(m==='csmacd'?': detected, stop, back off':': all 3 frames lost')+'</text>'}
  else if(m==='res')seq([['R 0 1 1 0 1','c'],['Data 1','d'],['Data 3','d'],['Data 4','d']]);
  else if(m==='poll')seq([['P1','c'],['D1','d'],['ACK','c'],['P2','c'],['NAK','c'],['P3','c'],['D3','d'],['ACK','c'],['P4','c'],['D4','d'],['ACK','c'],['P5','c'],['NAK','c']]);
  else if(m==='tok')seq([['D1','d'],['T 1→2','c'],['T 2→3','c'],['D3','d'],['T 3→4','c'],['D4','d'],['T 4→5','c'],['T 5→1','c']]);
  else if(m==='fdma'){for(var r=0;r<5;r++){var on=[0,2,3].indexOf(r)>=0;h+=blk(X0,4+r*8,'',on?'d':'e',4+r*8,6)}h+='<text x="'+(X0+W)+'" y="52" text-anchor="end" font-size="12" style="fill:var(--muted)">bands 1 to 5, top to bottom</text>'}
  else if(m==='tdma'){var w=W/10;for(var j=0;j<10;j++){var s=j%5+1,on2=[1,3,4].indexOf(s)>=0;h+=blk(X0+j*w+1,w-2,on2?String(s):'',on2?'d':'e')}}
  else h+=blk(X0,y,'d1·c1 + d3·c3 + d4·c4','d');
  return '<div class="dg"><svg viewBox="0 0 620 56" role="img" aria-label="Channel use">'+h+'</svg></div>'}
function m5_sumW(host){
  m5_css();var cur='res';
  host.innerHTML='<p class="m5-lead">Stations 1, 3 and 4 (out of 5) have a frame. Tap any method to see who decides and what the channel carries.</p><div data-map></div><div data-strip style="margin-top:4px"></div><p class="note" data-fb aria-live="polite"></p>';
  function draw(){var fam=0;m5_SUMM.forEach(function(m){if(m[0]===cur)fam=m[2]});
    var h='<div class="m5-g3">'+m5_SUMF.map(function(f,i){return '<div class="m5-card" style="'+(i===fam?'border-color:var(--accent)':'')+'"><h4>'+f+'</h4><p class="muted" style="font-size:13.5px;margin:0 0 6px">'+(i===0?'random access: can collide':i===1?'controlled access: no collisions':'channelization: no collisions')+'</p><div class="ctl">'+m5_SUMM.filter(function(m){return m[2]===i}).map(function(m){return '<button data-sm="'+m[0]+'" aria-pressed="'+(m[0]===cur)+'">'+m[1]+'</button>'}).join('')+'</div></div>'}).join('')+'</div>';
    host.querySelector('[data-map]').innerHTML=h;
    host.querySelectorAll('[data-sm]').forEach(function(b){b.onclick=function(){cur=b.dataset.sm;draw()}});
    host.querySelector('[data-strip]').innerHTML='<p class="lbl" style="margin:10px 0 2px">The channel under '+m5_SUMM.filter(function(m){return m[0]===cur})[0][1]+'</p>'+m5_sumStrip(cur);
    host.querySelector('[data-fb]').innerHTML='<b>Who decides: '+m5_SUMF[fam].toLowerCase()+'.</b> '+m5_SUMT[cur]}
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
    p.check=function(v){var g=String(v.f).replace(/[^01]/g,'');if(g.length!==n)return m5_V(false)+'The frame needs exactly '+n+' bits, one minislot per station.';var ok=g===fr;return m5_V(ok)+(ok?'':(g===fr.split('').reverse().join('')?'You wrote the frame reversed. Station 1 is the rightmost minislot.':'Put a 1 under the label of each station with data, 0 everywhere else.'))};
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
      if(String(v.ip).trim())out.push(ok1?'Inner product '+sm+' is right.':'The inner product is not '+v.ip+'. Multiply chip by chip with c'+(k+1)+', then add.');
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
  m5_open:function(){m5_openW(document.getElementById('m5open'))},
  m5_ana:function(){m5_anaW(document.getElementById('m5ana'))},
  m5_resfig:function(s){var h=document.getElementById('m5resfig');h.classList.add('only-last');stepPlayer(h,s.steps);m5_resBuildW(document.getElementById('m5resb'))},
  m5_rescost:function(){m5_rescostFig(document.getElementById('m5rescost'))},
  m5_dres:function(){m5_drill(document.getElementById('m5dres'),m5_DR.res)},
  m5_poll:function(s){var h=document.getElementById('m5poll');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m5_pollq:function(){m5_pollCostFig(document.getElementById('m5pollb'))},
  m5_tok:function(){m5_tokFig(document.getElementById('m5tok'))},
  m5_rings:function(){m5_ringsFig(document.getElementById('m5rings'))},
  m5_who:function(){m5_whoFig(document.getElementById('m5who'))},
  m5_cmp:function(){m5_cmpFig(document.getElementById('m5cmp'))},
  m5_why:function(){m5_whyFig(document.getElementById('m5why'))},
  m5_fam:function(){m5_famW(document.getElementById('m5fam'))},
  m5_ft:function(){m5_ftFig(document.getElementById('m5ft'))},
  m5_fdma:function(){m5_fdmaFig(document.getElementById('m5fdma'))},
  m5_tdma:function(){m5_tdmaFig(document.getElementById('m5tdma'))},
  m5_cdmap:function(){m5_cdmapFig(document.getElementById('m5cdmap'))},
  m5_dot:function(){m5_dotFig(document.getElementById('m5dot'))},
  m5_walsh:function(){m5_walshFig(document.getElementById('m5walsh'))},
  m5_dwalsh:function(){m5_drill(document.getElementById('m5dwalsh'),m5_DR.walsh)},
  m5_enc:function(s){var h=document.getElementById('m5enc');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m5_mix:function(){m5_mixFig(document.getElementById('m5mix'))},
  m5_e2:function(){var nv=function(x){return m5_normVec(x)};
    typeCheck(document.getElementById('m5e2a'),{prompt:'<p><b>1.</b> What is on the channel?</p>',answers:['[+1 +1 −1 +3]','1 1 -1 3'],placeholder:'4 values, e.g. 1 -1 0 2',norm:nv,why:'d = (+1, −1, 0, +1), so channel = c<sub>1</sub> − c<sub>2</sub> + c<sub>4</sub> = [+1 +1 +1 +1] + [−1 +1 −1 +1] + [+1 −1 −1 +1] = [+1 +1 −1 +3].',
      hints:[{match:function(r,n){return n==='3,-1,1,1'},msg:'You used +1 for station 2. Bit 0 is sent as −1.'},{match:function(r,n){return n==='0,0,0,4'},msg:'Station 3 is silent, so it adds 0, not −1 × c<sub>3</sub>.'},{match:function(r,n){return n.split(',').length!==4},msg:'The channel has 4 values, one per chip.'}]});
    typeCheck(document.getElementById('m5e2b'),{prompt:'<p><b>2.</b> Decode station 2: give the inner product channel · c<sub>2</sub>.</p>',answers:['-4'],placeholder:'a number',norm:function(x){return String(m5_num(x))},why:'[+1 +1 −1 +3]·[+1 −1 +1 −1] = 1 − 1 − 1 − 3 = −4. −4 ÷ 4 = −1, so station 2 sent <b>bit 0</b>.',hints:[{match:function(r,n){return n==='-1'},msg:'That\'s after dividing by N. The inner product itself is before the division.'},{match:function(r,n){return n==='4'},msg:'Check the signs: the products are +1, −1, −1, −3.'}]});
    typeCheck(document.getElementById('m5e2c'),{prompt:'<p><b>3.</b> Decode station 3. What did it send: 0, 1, or silent?</p>',answers:['silent'],placeholder:'0, 1 or silent',norm:function(x){return m5_normBit(x)},why:'[+1 +1 −1 +3]·[+1 +1 −1 −1] = 1 + 1 + 1 − 3 = 0. 0 ÷ 4 = 0, so station 3 was <b>silent</b>.',hints:[{match:function(r,n){return n==='0'},msg:'The inner product is 0, but bit 0 is −1, which would give −4. A result of 0 means silence.'},{match:function(r,n){return n==='1'},msg:'Compute the inner product: 1 + 1 + 1 − 3.'}]})},
  m5_dcdma:function(){m5_drill(document.getElementById('m5dcdma'),m5_DR.cdma)},
  m5_chm:function(){m5_chmFig(document.getElementById('m5chm'))},
  m5_take:function(){var nf=function(x){var v=parseFloat(String(x).replace(/,/g,''));return isFinite(v)?String(Math.round(v*1000)/1000):String(x)};
    typeCheck(document.getElementById('m5thA'),{prompt:'<p><b>(a)</b> FDMA: usable bandwidth per station, in MHz?</p>',answers:['2.625'],placeholder:'MHz',norm:nf,why:'3 guard bands × 0.5 = 1.5 MHz. Usable 12 − 1.5 = 10.5 MHz. Per station 10.5 ÷ 4 = <b>2.625 MHz</b>.',hints:[{match:function(r,n){return n==='3'},msg:'That ignores the guard bands.'},{match:function(r,n){return n==='2.5'},msg:'You subtracted 4 guard bands. With 4 bands there are only 3 gaps between neighbours.'},{match:function(r,n){return n==='2.875'},msg:'You subtracted a single guard band. There is one between each pair of adjacent bands.'}]});
    typeCheck(document.getElementById('m5thB'),{prompt:'<p><b>(b)</b> TDMA: duration of each time slot, in ms?</p>',answers:['5'],placeholder:'ms',norm:nf,why:'20 ms ÷ 4 stations = <b>5 ms</b>.'});
    typeCheck(document.getElementById('m5thB2'),{prompt:'<p><b>(b, cont.)</b> Maximum bits each station can send per frame?</p>',answers:['40000'],placeholder:'bits',norm:nf,why:'During its slot a station has the full 8 Mbps: 8×10⁶ × 5×10⁻³ = <b>40,000 bits</b> (40 kb). That works out to 2 Mbps per station on average.',hints:[{match:function(r,n){return n==='160000'},msg:'That\'s the whole 20 ms frame. Each station gets only its 5 ms slot.'},{match:function(r,n){return n==='40'},msg:'Units: 8 Mbps × 5 ms gives bits, not kilobits. Write it in bits.'},{match:function(r,n){return n==='10000'},msg:'The station uses the full 8 Mbps during its slot, not a quarter of it.'}]});
    typeCheck(document.getElementById('m5thC'),{prompt:'<p><b>(c)</b> CDMA: maximum data rate per station at 8 Mchips/s, in Mbps?</p>',answers:['1'],placeholder:'Mbps',norm:nf,why:'Each data bit is spread over 8 chips: 8 Mchips/s ÷ 8 = <b>1 Mbps</b> per station.',hints:[{match:function(r,n){return n==='8'},msg:'That\'s the chip rate. Every data bit costs 8 chips.'},{match:function(r,n){return n==='2'},msg:'Don\'t divide by the number of stations: they all send at the same time. Divide by the code length.'}]});
    predict(document.getElementById('m5thD'),{q:'<p><b>(d)</b> Which technique lets all four stations transmit at the same time over the same frequency band?</p>',options:['FDMA','TDMA','CDMA','None of them'],a:2,why:'CDMA. Each station multiplies its data by its own orthogonal code. The receiver correlates the combined signal with the wanted station\'s code (inner product, then ÷ N), which cancels the other stations to 0 and leaves that station\'s data.'})},
  m5_dchan:function(){m5_drill(document.getElementById('m5dchan'),m5_DR.chan)},
  m5_sum:function(){m5_sumFig(document.getElementById('m5sum'))}
});

Object.assign(WN3,{
  m5_open:'Model: five stations, the student taps which have a frame ready (default 1, 3, 4) and sees two channel rows. Deciding alone (random access) makes 2 or more ready frames overlap and all are destroyed; permission first sends the same frames one after another, all delivered, 0 destroyed. With one ready frame both work.',
  m5_ana:'Meeting-table walkthrough: five people, the student picks who wants a turn (default 1, 3, 4) and a rule. Sign-up list = reservation frame (own minislot), chair asking = primary polling (Poll, NAK when nothing), talking stick = token on a logical ring. Next turn shows who talks and why.',
  m5_resfig:'Step-through of the textbook reservation figure (packets move right, rightmost first): frame 01101 under labels 54321 means stations 1,3,4 send; then 00001 means station 1; then 00000 nobody. Below it a builder on the same figure: n slider (2 to 8, default 5) and station toggles; it draws the frame under labels n..1, the data frames to its left (station 1 nearest the frame) and elbow arrows from each 1-minislot to its data frame. Example: 6 stations with 3, 4, 6 gives frame 101100.',
  m5_rescost:'Static figure, no controls: two reservation intervals drawn to scale. Stations 1, 3, 4 have data: reservation frame 01101 under labels 54321 (5 minislots) then 3 data frames of 10 minislot times: 35 in all, reservation 14%, data 86%. Nobody has data: frame 00000, 100% overhead. Frame sizes are illustrative; collisions are always 0.',
  m5_dres:'Practice slide. Reservation drill with random frames: either read a frame (labels n..1, leftmost bit is station n) and list the stations, or write the frame for a given set of stations. DL.reservation computes it.',
  m5_poll:'Step-through of polling: Poll (Poll A, NAK, Poll B, Data, ACK) then Select (SEL, ACK, Data, ACK).',
  m5_pollq:'Static ladder diagram, no controls: Primary, A, B, C as lifelines, time down. Poll A, NAK (2 frames); Poll B, Data, ACK (3 frames); SEL C, ACK, Data, ACK (4 frames); the two Data frames highlighted. Total 9 frames, 2 carry data; note that if the primary fails no station can send. Counting rules: poll with nothing = Poll + NAK (2), poll with a frame = Poll + Data + ACK (3), select = SEL + ACK + Data + ACK (4). The schedule builder is for Practice.',
  m5_tok:'Static figure, no controls: a logical ring of A, B, C, D with the token\'s direction arrowed and one full round annotated: A has a frame, sends it, then passes the token to B; B has nothing, passes it at once; C sends its frame, then passes to D; D passes it back to A. Caption: only the token holder may send, so nothing collides; if the token is lost nobody may send until token management creates a new one. The step-by-step simulator (has-data chips, Next move, lose the token) is for Practice.',
  m5_rings:'Static figure, four small multiples of stations A to D, no controls: Physical ring with one broken link: everything stops. Dual ring (FDDI, CDDI): the spare reverse ring takes over. Bus ring (Token Bus): stations on a bus, the token carries the successor\'s address, so there is no ring of cables to break. Star ring (IBM Token Ring): stations wired to a hub, which bypasses a failed link. Caption: a logical ring is the order the token follows, not the shape of the cables.',
  m5_who:'Static table, no controls: five stations, stations 1, 3 and 4 ready. Random access: the three frames collide, 0 delivered now, collisions yes. Reservation: frame 01101 (labels 54321) then the data, 3 delivered, cost 1 reservation frame (5 minislots). Polling: 3 delivered, 10 control frames (Poll + ACK for 1, 3, 4; Poll + NAK for 2, 5), 13 frames in all. Token passing: 3 delivered, 5 token passes. Controlled methods never collide; with only one station ready random access would win.',
  m5_cmp:'Static table, no controls, four stations with 1 and 3 holding a frame. Normal: reservation frame 0101 + 2 data; polling 10 frames (2 data); token 2 data + 4 passes. Nobody has data: 4 minislots; 8 control frames (Poll + NAK x 4); 4 passes. Primary crashes: only polling stops. Token lost: only token passing stops until a new token is made. A physical-ring cable breaks: only token passing stops. None of the three collides.',
  m5_why:'Static figure, no controls: five stations over ten slots with a fixed pattern of new frames, drawn twice. Top, random access: any slot with two or more new frames is a collision (red). Bottom, with permission: one sender per slot in arrival order, the others wait (shaded); no collisions, the cost is waiting.',
  m5_fam:'Practice slide. Family drill: random protocol name, student picks random access (ALOHA, slotted ALOHA, CSMA, CSMA/CD, CSMA/CA), controlled access (reservation, polling, token passing) or channelization (FDMA, TDMA, CDMA). Only random access can collide.',
  m5_ft:'Static figure, three small multiples of the frequency x time plane for stations A to D with C silent, no controls: FDMA four horizontal bands, C\'s band empty and wasted; TDMA repeating time slots, C\'s slot empty in every frame; CDMA A, B and D overlapping in the same band and time, each with its own code, and C adds nothing (0 x its code). Caption: each share is assigned in advance and stays the station\'s own, even when it is silent.',
  m5_fdma:'Static figure, no controls: four frequency bands on the common channel, one per station; stations 1, 2 and 4 send all the time, band 3 is empty because station 3 is silent and nobody else may use it; dashed guard bands between neighbours.',
  m5_tdma:'Static figure, no controls: two frames of 20 ms, each with four 5 ms slots (slot = frame / 4); stations 1, 2 and 4 fill their slots, slot 3 goes out empty in every frame because station 3 is silent; note that the slot stays reserved and that TDMA needs precise time synchronization.',
  m5_cdmap:'Static figure, no controls: a table of stations 1 to 4 with bits 0, 0, silent, 1 (d = -1, -1, 0, +1), their W4 codes and what each sends (d x c); channel = column sums [-1 -1 -3 +1]. Below: channel . c2 = (-1)x0 + (-1)x4 + 0x0 + (+1)x0 = -4, / 4 = -1, so station 2 sent bit 0; every other term is multiplied by 0.',
  m5_dot:'Static figure, no controls: the two inner products of the property table worked element by element: [+1 +1 -1 -1] . [+1 +1 -1 -1]: products +1 +1 +1 +1, sum 4 (= N); [+1 +1 -1 -1] . [+1 +1 +1 +1]: products +1 +1 -1 -1, sum 0. A code with itself gives N, two different codes give 0.',
  m5_walsh:'Static figure, no controls: the data mapping bit 0 -> -1, bit 1 -> +1, silent -> 0; W1 = [+1] doubling to W2 = [[+1,+1],[+1,-1]] and to W4 = [[+1,+1,+1,+1],[+1,-1,+1,-1],[+1,+1,-1,-1],[+1,-1,-1,+1]], each split into four copies with the bottom-right copy shaded and labelled the complemented copy; the rule W2N = [WN WN; WN -WN]; and one worked inner product, row 2 . row 3 of W4 = 0, with the note that two different rows always give 0 and a row with itself gives N.',
  m5_dwalsh:'Practice slide. Walsh drill: write row r of W4/W8, inner product of two W8 rows (0 or 8), or smallest power-of-2 table for n stations. DL.walsh computes tables.',
  m5_enc:'Step-through of the textbook CDMA example with W4 codes: bits 0, 0, silent, 1 give channel [-1 -1 -3 +1]; station 2 decodes to -4/4 = -1 = bit 0; station 3 decodes to 0 = silent. The figure mislabels C2 as [+1 +1 +1 -1]; the correct W4 code is [+1 -1 +1 -1].',
  m5_mix:'Static figure, two small multiples, no controls. Same data as the textbook example (stations 1 to 4 send bits 0, 0, silent, 1, so d = -1, -1, 0, +1). Left, orthogonal W4 codes: channel [-1 -1 -3 +1]; station 1: channel . c1 = -4, / 4 = -1, bit 0, correct. Right, station 2 has the mislabeled code [+1 +1 +1 -1]: channel [-1 -3 -3 +1]; station 1: -6 / 4 = -1.5, not -1, 0 or +1, so the bit cannot be read. Point: decoding works only because the codes are orthogonal. Class activity E2 follows, solved on its slide.',
  m5_e2:'Not on a slide since the v2 rewrite (class activity E2 is solved on its slide; its answer fields are Practice item CA3-E2). Exercise E2 type-ins, W4 codes, bits 1, 0, silent, 1: channel [+1 +1 -1 +3]; channel·c2 = -4 (bit 0); station 3 = silent (inner product 0).',
  m5_dcdma:'Practice slide. CDMA drill with random bits over W4 or W8: encode (type the channel vector) or decode one station (type the inner product and 0, 1 or silent). DL.cdma checks any case.',
  m5_chm:'Worked solution of the take-home activity (on the take-home slide, under the written working), static, no controls: 4 stations, 12 MHz, 8 Mbps. Three small multiples: (a) FDMA, four bands with three 0.5 MHz guard bands: (12 - 3 x 0.5) / 4 = 2.625 MHz each; (b) TDMA, a 20 ms frame of four 5 ms slots: 8 Mbps x 5 ms = 40,000 bits per slot; (c) CDMA, all four in the same band at the same time, 8 Mchips/s / 8 chips per bit = 1 Mbps each. Caption (d): only CDMA lets all four send at once in the same band; the receiver separates them with the inner product of the channel and each orthogonal code. The parameter slider version is for Practice.',
  m5_take:'Not on a slide since the v2 rewrite (the take-home is solved on its slide; answer fields are Practice item CA3-TH1). Take-home type-ins: (a) FDMA (12 - 3x0.5)/4 = 2.625 MHz; (b) TDMA slot 20/4 = 5 ms and 8 Mbps x 5 ms = 40,000 bits per frame; (c) CDMA 8 Mchips/s / 8 = 1 Mbps; (d) predict: CDMA, separated by correlating with each station\'s orthogonal code.',
  m5_dchan:'Practice slide. Channelization numbers drill: FDMA per-station band with k-1 guard bands, TDMA slot = frame/k and bits = rate x slot, CDMA data rate = chip rate / code length. DL.fdma, DL.tdma, DL.cdmarate compute them.',
  m5_sum:'Static summary, three panels, no controls: random access (the station decides alone: ALOHA, CSMA, CSMA/CD, CSMA/CA; collisions happen), controlled access (a permission decides: reservation, polling, token passing; no collisions, cost is control traffic), channelization (a fixed share decides: FDMA, TDMA, CDMA; no collisions, an idle share is wasted except in CDMA).'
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
  'In polling, <b>Poll</b> is how the primary collects data (Poll, then NAK or Data + ACK), and <b>Select</b> is how it delivers data (SEL, ACK, Data, ACK). In reservation, the frame has n minislots, and a 1 in minislot i lets station i send.',
  'CDMA sends bit 0 as −1, bit 1 as +1 and silence as 0. The channel carries Σ dᵢ·cᵢ, and <mark>channel · cᵢ ÷ N = dᵢ</mark> because Walsh codes are orthogonal.'
);

QB.push(
{id:'Q3-25',src:'Book (Forouzan 6e), Ch. 3, Q3-25; also asked as class activity E1, second part on Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12',imp:1,keyWhy:'M5 slide 12 class question E1',sec:5,kind:'written',form:'Original: written',ansFrom:'ours',
 prompt:'<p>Explain why collision is an issue in random-access protocols but not in controlled-access or channelization protocols.</p>',
 model:'<p>In <b>random access</b> no station is in charge and there is no schedule: each station decides <b>on its own</b> when to send (ALOHA, CSMA, CSMA/CD, CSMA/CA). Two stations can make that decision at the same time, so their signals overlap on the shared medium and collide.</p><p>In <b>controlled access</b> a station may send only after it has <b>permission</b>: its own reserved minislot, a poll from the primary, or the token. Only one station holds the right at a time, so two never start together.</p><p>In <b>channelization</b> the channel is <b>divided ahead of time</b>, and each station has its own frequency band (FDMA), time slot (TDMA) or code (CDMA). No station competes for another\'s share. In CDMA the signals do add up, but the orthogonal codes let the receiver separate them, so nothing is lost.</p>',
 points:['Random access: each station decides independently when to send (no permission, no schedule), so two can send at once and collide','Controlled access: a station sends only with permission (reservation, polling or token), so only one station sends at a time','Channelization: each station has its own pre-assigned band, slot or code, so stations do not compete for the same share'],
 why:'The deciding question is who decides when a station sends. If each station decides alone, collisions are possible. If a station needs permission or has its own fixed share, there are no collisions.'}
);
