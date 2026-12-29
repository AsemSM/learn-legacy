/* ===================== MODULE 4 · RANDOM ACCESS ===================== */
S.push(
{s:4,t:'Module 4 · Random access',h:'Sharing one channel with nobody in charge',
 idea:`<p>So far every link had two ends: one sender, one receiver. Now put many stations on <b>one shared channel</b>, like the old Ethernet bus or a radio band. If two of them talk at once, both messages are destroyed. Someone has to decide who talks when, and that job belongs to the <b>MAC sublayer</b>.</p><p>This module covers the family where <mark>nobody is in charge and stations compete</mark>. You'll go from <b>ALOHA</b> (just send) to <b>CSMA</b> (listen first) to <b>CSMA/CD</b> (keep listening while you send), with a short preview of <b>CSMA/CA</b> for wireless.</p><p>This is the direct foundation for Chapter 4. Classic Ethernet <i>is</i> 1-persistent CSMA/CD, and Ethernet's famous 64-byte minimum frame comes straight out of one rule you'll derive here: <b>T<sub>fr</sub> ≥ 2 × T<sub>p</sub></b>.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 120"><g font-size="14">
<rect class="bx" x="10" y="35" width="120" height="50" rx="8"/><text x="70" y="58" text-anchor="middle">ALOHA</text><text x="70" y="76" text-anchor="middle" style="font-size:12px;fill:var(--muted)">just send</text>
<rect class="bx" x="170" y="35" width="120" height="50" rx="8"/><text x="230" y="58" text-anchor="middle">CSMA</text><text x="230" y="76" text-anchor="middle" style="font-size:12px;fill:var(--muted)">listen first</text>
<rect class="hl" x="330" y="5" width="140" height="50" rx="8"/><text x="400" y="28" text-anchor="middle">CSMA/CD</text><text x="400" y="46" text-anchor="middle" style="font-size:12px">wired, Ethernet</text>
<rect class="bx" x="330" y="68" width="140" height="50" rx="8"/><text x="400" y="91" text-anchor="middle">CSMA/CA</text><text x="400" y="109" text-anchor="middle" style="font-size:12px;fill:var(--muted)">wireless</text>
<line class="ln" x1="130" y1="60" x2="170" y2="60"/><line class="ln" x1="290" y1="60" x2="330" y2="30"/><line class="ln" x1="290" y1="60" x2="330" y2="93"/>
<text x="540" y="34" text-anchor="middle" class="lb">→ Chapter 4</text></g></svg></div>`,
 key:'In random access, stations compete for one shared channel and nobody is in charge. Classic Ethernet uses CSMA/CD, one member of this family.'},

{s:4,t:'Recap',h:'MAC is only needed on shared links',
 idea:`<p>Remember the two sublayers of the data-link layer. <b>DLC</b> (data link control) handles framing, flow and error control between two nodes. <b>MAC</b> (media access control) decides who may use the medium.</p><p>On a <b>point-to-point</b> link, like PPP between your router and your ISP, there are only two ends, so there is nothing to share. DLC alone is enough. On a <b>shared (broadcast) link</b>, the stations first have to <mark>decide which station may send, then transfer the data</mark>. That's why the MAC sublayer sits underneath DLC only on broadcast links.</p>`,
 ex:`<p>Your phone shares a cellular frequency band with people a few feet away. Every phone in the room is a station on one broadcast medium, so something has to stop them all transmitting over each other.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 170"><g font-size="14">
<rect class="hl" x="30" y="20" width="230" height="44"/><text x="145" y="47" text-anchor="middle">Data link control (DLC)</text>
<rect class="bx" x="30" y="64" width="230" height="44" style="fill:var(--accent-soft)"/><text x="145" y="91" text-anchor="middle">Media access control (MAC)</text>
<text x="145" y="140" text-anchor="middle">a. Broadcast (shared) link</text>
<rect class="hl" x="340" y="20" width="230" height="44"/><text x="455" y="47" text-anchor="middle">Data link control (DLC)</text>
<rect class="bx" x="340" y="64" width="230" height="44" style="stroke-dasharray:5 4"/><text x="455" y="91" text-anchor="middle" style="fill:var(--muted)">nothing to share</text>
<text x="455" y="140" text-anchor="middle">b. Point-to-point link (PPP)</text></g></svg></div>`,
 key:'A point-to-point link needs only DLC (framing, flow and error control). A broadcast link first uses MAC to decide which station may send, then DLC to transfer the data.'},

{s:4,t:'The multiple-access problem',h:'Rules for speaking in an assembly',
 idea:`<p>Think of a big meeting with one microphone. For it to work, the meeting needs rules: <b>everyone</b> has the right to speak, <b>no two</b> people speak at the same time, <b>no interrupting</b>, and <b>no monopolizing</b> the mic.</p><p>Stations on a common link (also called multipoint, shared or broadcast) are in the same position, and they need a <b>multiple-access protocol</b>. It has two goals: <b>prevent</b> collisions, and <b>handle</b> the ones that happen anyway. All of these protocols live in the <mark>MAC sublayer</mark>.</p>`,
 b:`<div id="m4coll"></div>`,after:'m4_coll',
 key:'A multiple-access protocol has two goals: stop two stations sending at once (prevent collisions), and recover when a collision still happens.'},

{s:4,t:'Taxonomy',h:'Three families of multiple access',
 idea:`<p>There are three ways to share a channel. In <b>random access</b>, stations <b>compete</b>: anyone may try, and collisions are possible. In <b>controlled access</b>, stations <b>take turns</b>, using reservation, polling or a token. In <b>channelization</b>, the channel itself is <b>split</b> into pieces by frequency (FDMA), time (TDMA) or code (CDMA).</p><p>This module is only the first family. Controlled access and channelization are Module 5. Tap any protocol in the tree to see how its family shares one channel between three stations.</p>`,
 b:`<div id="m4tax"></div>`,after:'m4_tax',
 key:'In random access, stations compete. In controlled access, they take turns. In channelization, the channel is split by frequency, time or code.'},

{s:4,t:'Random access',h:'Contention: nobody is in charge',
 idea:`<p>In random access <b>no station is superior</b> and none controls another. There is no schedule and no rule for who sends next, so the stations <b>compete</b> with each other for the medium. That's why these are also called <b>contention</b> methods.</p><p>Because nobody coordinates, every random-access protocol has to answer the same <mark>four questions</mark> on its own. Keep them in mind. Each protocol in this module is just a different set of answers, and the summary at the end puts them side by side.</p>`,
 b:`<div class="steps"><div><span><b>When</b> may a station access the medium?</span></div><div><span><b>What</b> does it do if the medium is busy?</span></div><div><span><b>How</b> does it learn whether the transmission succeeded or failed?</span></div><div><span><b>What</b> does it do after an access conflict (a collision)?</span></div></div>`,
 key:'In random access no station is in charge and there is no schedule. So each protocol must answer four questions: when may a station send, what does it do if the medium is busy, how does it learn whether the frame got through, and what does it do after a collision?'},

{s:4,t:'The family tree',h:'From ALOHA to CSMA/CD and CSMA/CA',
 idea:`<p>Each protocol in this family adds one idea to the one before it.</p><p><b>ALOHA</b> is plain <b>multiple access</b> (MA): send whenever you like. <b>CSMA</b> adds <b>carrier sense</b> (CS): listen before you send. From there it splits in two. <b>CSMA/CD</b> adds <b>collision detection</b>: it says what to do when a collision is detected, and it's used in <mark>wired LANs</mark>. <b>CSMA/CA</b> adds <b>collision avoidance</b>: it tries not to collide in the first place, and it's used in wireless LANs.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 150"><g font-size="14">
<rect class="bx" x="10" y="50" width="130" height="54" rx="8"/><text x="75" y="74" text-anchor="middle">ALOHA</text><text x="75" y="93" text-anchor="middle" style="font-size:12px;fill:var(--muted)">multiple access (MA)</text>
<rect class="bx" x="200" y="50" width="130" height="54" rx="8"/><text x="265" y="74" text-anchor="middle">CSMA</text><text x="265" y="93" text-anchor="middle" style="font-size:12px;fill:var(--muted)">sense before sending</text>
<rect class="hl" x="420" y="8" width="190" height="54" rx="8"/><text x="515" y="32" text-anchor="middle">CSMA/CD</text><text x="515" y="51" text-anchor="middle" style="font-size:12px">collision detection, wired</text>
<rect class="bx" x="420" y="92" width="190" height="54" rx="8"/><text x="515" y="116" text-anchor="middle">CSMA/CA</text><text x="515" y="135" text-anchor="middle" style="font-size:12px;fill:var(--muted)">collision avoidance, wireless</text>
<line class="ln" x1="140" y1="77" x2="200" y2="77"/><line class="ln" x1="330" y1="77" x2="420" y2="35"/><line class="ln" x1="330" y1="77" x2="420" y2="119"/></g></svg></div>`,
 key:'ALOHA is plain multiple access (MA). CSMA adds carrier sense (CS). Then CSMA/CD adds collision detection for wired LANs, and CSMA/CA adds collision avoidance for wireless LANs.'},

{s:4,t:'Check · random access',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 6',q:'Which statement describes a <b>random-access</b> network?',
 o:['A station must hold the token before it sends','No station controls another, so stations compete for the medium','Each station owns a fixed time slot','A primary station polls the others one by one'],a:1,
 why:'Random access means <b>no station is superior</b> and there is no schedule. Every station decides on its own, so they <b>compete</b>, and collisions are possible.',
 whyNot:{0:'Token passing is <b>controlled</b> access: stations take turns.',2:'Fixed time slots per station is <b>TDMA</b>, a channelization method.',3:'Polling is <b>controlled</b> access: a primary station decides who sends.'},
 hint:'Which option has nobody in charge?'},

{s:4,t:'Pure ALOHA',h:'Send whenever you have a frame',
 idea:`<p>ALOHA was built at the <b>University of Hawaii in 1970</b> to link computers on different islands by radio. Its rule is as simple as it gets: <b>whenever a station has a frame, it sends it</b>. It doesn't check whether anyone else is sending.</p><p>So frames collide. And a collision is total: <mark>even a 1-bit overlap destroys both frames</mark>, because the receiver can't separate two signals added together. How does a station find out? It waits for an <b>acknowledgment</b>. If no ACK arrives before a <b>time-out</b>, it assumes its frame was destroyed and sends it again.</p>`,
 b:`<div id="m4pfig"></div>`,after:'m4_pure',
 key:'Pure ALOHA sends a frame as soon as it is ready. Even a 1-bit overlap destroys both frames. If no ACK comes back before the time-out, the station resends.'},

{s:4,t:'Backoff',h:'Time-out, then a random wait that keeps growing',
 idea:`<p>After sending, the station waits a <b>time-out</b> of <b>2 × T<sub>p</sub></b>, where T<sub>p</sub> is the maximum propagation time between the two farthest stations. That's the round trip: the frame going out plus the ACK coming back.</p><p>If no ACK arrives, it can't resend right away. If the two stations that just collided both resent after the same fixed wait, they'd collide again, forever. So each one waits a <b>random</b> backoff time T<sub>B</sub>. Think of two people bumping into each other in a doorway: if both step aside and retry after exactly one second, they bump again. If each waits a random moment, one gets through.</p><p>The randomness grows with every failure. That's <b>binary exponential backoff</b>: after K failed attempts, pick <mark>R at random from 0 to 2<sup>K</sup> − 1</mark>, then wait T<sub>B</sub> = R × T<sub>p</sub> (some versions use R × T<sub>fr</sub>). After K<sub>max</sub> attempts, usually 15, the station gives up.</p>`,
 b:`<div id="m4aflow"></div>`,after:'m4_aflow',
 steps:[
  {show:function(){return m4_alohaFlow([0,1])},why:'A frame is ready. <b>K</b>, the number of failed attempts, starts at 0. The station sends at once. Pure ALOHA never checks the channel first.'},
  {show:function(){return m4_alohaFlow([2,3])},why:'It waits the time-out, <b>2 × T<sub>p</sub></b>. No ACK comes back, so it assumes a collision destroyed the frame.'},
  {show:function(){return m4_alohaFlow([5,6])},why:'K becomes <b>1</b>. Is K above K<sub>max</sub> (15)? No, so it keeps trying.'},
  {show:function(){return m4_alohaFlow([7,8])},why:'R is picked from 0 to 2<sup>1</sup> − 1, so <b>0 or 1</b>. Say R = 1: it waits T<sub>B</sub> = 1 × T<sub>p</sub>, then goes back and sends again.'},
  {show:function(){return m4_alohaFlow([1,2,3,5,6])},why:'Second try, still no ACK. K becomes <b>2</b>, still not above 15.'},
  {show:function(){return m4_alohaFlow([7,8])},why:'Now R comes from 0 to 2<sup>2</sup> − 1, so <b>0, 1, 2 or 3</b>. The range <b>doubled</b>. Say R = 2: wait 2 × T<sub>p</sub>.'},
  {show:function(){return m4_alohaFlow([1,2,3,4])},why:'Third try. The ACK arrives before the time-out: <b>success</b>. Had K ever gone above K<sub>max</sub>, the station would have aborted instead.'}
 ],
 key:'After K failed attempts, the station picks R at random from 0 to 2^K − 1 and waits TB = R × Tp. After Kmax attempts, usually 15, it gives up.'},

{s:4,t:'Example',h:'Backoff times with real numbers',
 idea:`<p>Wireless ALOHA stations are at most <b>600 km</b> apart, and signals travel at <b>3 × 10<sup>8</sup> m/s</b>. What backoff times T<sub>B</sub> are possible when K = 2?</p>`,
 ex:`<p>First the propagation time: T<sub>p</sub> = (600 × 10<sup>3</sup>) / (3 × 10<sup>8</sup>) = <b>2 ms</b>.</p><p>K = 2, so R ∈ {0, 1, 2, 3}.</p><p>T<sub>B</sub> = R × T<sub>p</sub>, so T<sub>B</sub> ∈ <mark>{0, 2, 4, 6} ms</mark>. The station picks one of those four at random.</p>`,
 b:`<div id="m4boff"></div>`,after:'m4_backoff',
 key:'The possible backoff times TB are 0, Tp, 2Tp, … up to (2^K − 1) × Tp. With Tp = 2 ms and K = 2, they are 0, 2, 4 and 6 ms.'},

{s:4,t:'Vulnerable time',h:'Pure ALOHA: the danger window is 2 × T<sub>fr</sub>',
 idea:`<p>The <b>vulnerable time</b> is the window during which <i>another</i> station starting to send would destroy your frame. All frames have the same transmission time T<sub>fr</sub>.</p><p>Say your frame B starts at time t and ends at t + T<sub>fr</sub>. If A starts anywhere in the T<sub>fr</sub> <b>before</b> t, A's end collides with B's beginning. If C starts anywhere <b>during</b> B, B's end collides with C's beginning. Both halves count, so in pure ALOHA the vulnerable time is <mark>2 × T<sub>fr</sub></mark>.</p><p>Drag A or C below (or use the sliders) and watch when they touch B.</p>`,
 b:`<div id="m4vuln"></div>`,after:'m4_vulnP',
 key:'In pure ALOHA the vulnerable time is 2 × Tfr. No other station may start in the Tfr before your frame starts, or in the Tfr while it is being sent.'},

{s:4,t:'Example',h:'What a collision-free frame needs',
 idea:`<p>A pure ALOHA network sends <b>200-bit</b> frames on a shared <b>200-kbps</b> channel. What has to be true for a frame to get through?</p>`,
 ex:`<p>T<sub>fr</sub> = 200 bits / 200 kbps = <b>1 ms</b>.</p><p>Vulnerable time = 2 × 1 ms = <b>2 ms</b>. So <mark>no other station may start in the 1 ms before this frame starts, nor during the 1 ms while it's being sent</mark>.</p>`,
 b:`<div id="m4cfq"></div>`,after:'m4_cfq',
 key:'Always find Tfr first: frame bits / rate, here 200 bits / 200 kbps = 1 ms. The vulnerable time, G and S are all built from Tfr.'},

{s:4,t:'Slotted ALOHA',h:'Only start at the beginning of a slot',
 idea:`<p>Slotted ALOHA attacks half of the vulnerable time. <b>Time is divided into slots</b> of length T<sub>fr</sub>, and a station may <b>send only at the start of a slot</b>. If a frame becomes ready in the middle of a slot, it waits for the next one.</p><p>Think of a metro that only leaves at fixed times. You can't jump onto a train halfway through its departure. Trouble only happens when two people pick the <b>same train</b>. Here too, <mark>collisions still happen when two stations pick the same slot</mark>, but a frame can no longer be hit halfway through.</p>`,
 b:`<div id="m4sfig"></div>`,after:'m4_slot',
 key:'In slotted ALOHA a station may start only at the beginning of a slot. Two stations that pick the same slot still collide, but a frame can no longer be hit halfway through.'},

{s:4,t:'Vulnerable time',h:'Slotted ALOHA: the window shrinks to T<sub>fr</sub>',
 idea:`<p>Your frame B starts at a slot boundary t. Who can hit it? Nobody can start halfway through B's slot, and A, who started in the slot before, has already finished. The only danger is a station like C whose frame became ready during the previous slot, from t − T<sub>fr</sub> to t, because it will also start at t.</p><p>So the slotted ALOHA vulnerable time is <mark>T<sub>fr</sub>, half of pure ALOHA</mark>. Move the moment C's frame becomes ready and watch which slot it lands in.</p>`,
 b:`<div id="m4vuln2"></div>`,after:'m4_vulnS',
 key:'The slotted ALOHA vulnerable time is Tfr, half of the pure ALOHA window of 2 × Tfr.'},

{s:4,t:'D1 · Vulnerable time',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15, class activity D1 (also book Q3-20)',q:'D1. Stations in an ALOHA network send frames of <b>1000 bits</b> at <b>1 Mbps</b>. What is the vulnerable time for <b>pure</b> ALOHA, and for <b>slotted</b> ALOHA?',
 o:['Pure 1 ms, slotted 0.5 ms','Pure 2 ms, slotted 1 ms','Pure 1 ms, slotted 2 ms','Pure 2 ms, slotted 2 ms'],a:1,
 why:'T<sub>fr</sub> = 1000 bits / 1 Mbps = <b>1 ms</b>. Pure ALOHA: 2 × T<sub>fr</sub> = <b>2 ms</b>. Slotted ALOHA halves it to <b>1 ms</b>.',
 whyNot:{0:'That takes 1 ms as the pure window. 1 ms is T<sub>fr</sub>, and pure ALOHA\'s window is twice T<sub>fr</sub>.',2:'Swapped. Pure ALOHA has the bigger window, because a frame can be hit from both sides.',3:'Slots remove the half of the window before t, so slotted is half of pure.'},
 hint:'Find T<sub>fr</sub> = bits / rate first. Pure is 2 × T<sub>fr</sub>, slotted is T<sub>fr</sub>.'},

{s:4,t:'Check · vulnerable time',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 14',q:'A <b>slotted</b> ALOHA network sends 500-bit frames at 250 kbps. What is the vulnerable time?',
 o:['1 ms','2 ms','4 ms','0.5 ms'],a:1,
 why:'T<sub>fr</sub> = 500 / 250,000 = <b>2 ms</b>. Slotted ALOHA\'s vulnerable time is exactly T<sub>fr</sub>, so <b>2 ms</b>.',
 whyNot:{0:'That halves T<sub>fr</sub>. Slotted ALOHA\'s window <b>is</b> T<sub>fr</sub>; it\'s half of the pure window, not half of T<sub>fr</sub>.',2:'4 ms = 2 × T<sub>fr</sub>, the <b>pure</b> ALOHA answer.',3:'0.5 ms is 250/500, the division upside down.'},
 hint:'Find T<sub>fr</sub> = bits / rate first. Then which multiple of it is slotted?'},

{s:4,t:'Throughput',h:'How much of the channel does useful work',
 idea:`<p>Two numbers describe an ALOHA channel. <b>G</b> is the <b>offered load</b>: the average number of frames the stations try to send per frame time T<sub>fr</sub>, counting new frames and retransmissions. <b>S</b> is the <b>throughput</b>: the average number of frames per T<sub>fr</sub> that actually get through. S is also the fraction of the channel's capacity doing useful work.</p><p>For a frame to survive, nobody else may start in its vulnerable time. With G attempts per T<sub>fr</sub> on average, the chance that nobody starts in a window of 2T<sub>fr</sub> is e<sup>−2G</sup> (this comes from probability; you only need to use the result). So:</p><p class="formula">Pure: S = G·e<sup>−2G</sup> &nbsp;&nbsp; Slotted: S = G·e<sup>−G</sup></p><p>Too few attempts and the channel sits idle. Too many and almost everything collides. The best point is in between: pure ALOHA peaks at <mark>S<sub>max</sub> = 0.184 at G = ½</mark>, slotted ALOHA at 0.368 at G = 1.</p>`,
 b:`<div id="m4curve"></div>`,after:'m4_curve',
 key:'Pure ALOHA throughput is S = G·e^(−2G), which peaks at 0.184 when G = ½. Slotted ALOHA throughput is S = G·e^(−G), which peaks at 0.368 when G = 1.'},

{s:4,t:'ALOHA lab',h:'Watch the formula come true',
 idea:`<p>The formulas assume frames are offered at random times with an average of G per T<sub>fr</sub>. The figure does exactly that: it throws random frames at the channel, marks which ones collide, and counts the survivors over thousands of frame times.</p><p>Each version is shown at its best load, pure at G = ½ and slotted at G = 1. A short window bounces around, but the long-run measured S lands on the formula: <mark>the best each version can do</mark>.</p>`,
 b:`<div id="m4lab1"></div>`,after:'m4_alab'},

{s:4,t:'Example',h:'Pure ALOHA throughput in frames per second',
 idea:`<p>Same channel as before: <b>200-bit</b> frames, <b>200 kbps</b>, so T<sub>fr</sub> = 1 ms and the channel could carry at most 1000 frames per second. How many frames survive at different loads?</p><p>To get G from frames per second, multiply by T<sub>fr</sub>: 500 frames/s × 1 ms = 0.5 frames per T<sub>fr</sub>. Then, the way your slides and the book do it, <b>frames that survive = S × frames offered</b>.</p>`,
 b:`<table class="plain"><tr><th>Frames/s offered</th><th>G</th><th>S = G·e<sup>−2G</sup></th><th>Frames that survive</th></tr><tr><td>1000</td><td>1</td><td>0.135</td><td>135</td></tr><tr><td><b>500</b></td><td><b>½</b></td><td><b>0.184</b></td><td><b>92</b></td></tr><tr><td>250</td><td>¼</td><td>0.152</td><td>38</td></tr></table><div id="m4thq" style="margin-top:16px"></div>`,after:'m4_thq',
 ex:`<p>At G = ½: S = ½ × e<sup>−1</sup> = 0.184, and 500 × 0.184 = <b>92 frames/s</b>. That's the best pure ALOHA can do here, and <mark>even then only 18.4% get through</mark>.</p><p class="muted" style="font-size:14px">Strictly, S counts successful frames per frame time, which would give S / T<sub>fr</sub> = 184 here. Your slides and the book print 92, 38 and 135, so use S × frames offered for this kind of question, and S<sub>max</sub> × capacity for "maximum frames per second".</p>`,
 key:'To get G, multiply the offered frames per second by Tfr. Then, as on your slides, the frames that survive are S × the frames offered.'},

{s:4,t:'D2 · Changing the load',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 19, class activity D2 (also book Q3-21)',q:'D2. A pure ALOHA network runs at <b>G = ½</b>. What happens to the throughput if G rises to <b>1</b>? If it falls to <b>¼</b>?',
 o:['Rises in both cases','Falls in both cases','Rises, then falls','Falls, then rises'],a:1,
 why:'Pure ALOHA peaks at G = ½, where S = 0.184. At G = 1, S drops to 0.135, because more frames means more collisions. At G = ¼, S drops to 0.152, because with fewer frames the channel sits idle. Moving G away from ½ in either direction lowers S.',
 whyNot:{0:'S = G·e<sup>−2G</sup> is already at its maximum at G = ½, so it can\'t rise either way.',2:'More load at the peak means more collisions: 0.135, lower than 0.184.',3:'Less load leaves the channel idle: ¼ × e<sup>−½</sup> = 0.152, lower than 0.184.'},
 hint:'At which G does pure ALOHA throughput peak, and what is S there?'},

{s:4,t:'Pure versus slotted',h:'Same channel, two versions',
 idea:`<p>Put both versions on the same 200-kbps channel with 200-bit frames. At every load slotted does better, and in this table the gap grows as the load rises.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Frames/s</th><th>G</th><th>Pure S</th><th>Pure survive</th><th>Slotted S</th><th>Slotted survive</th></tr><tr><td>1000</td><td>1</td><td>0.135</td><td>135</td><td><b>0.368</b></td><td><b>368</b></td></tr><tr><td>500</td><td>½</td><td><b>0.184</b></td><td><b>92</b></td><td>0.303</td><td>151</td></tr><tr><td>250</td><td>¼</td><td>0.152</td><td>38</td><td>0.195</td><td>49</td></tr></table></div>
<table class="plain" style="margin-top:14px"><tr><th></th><th>Vulnerable time</th><th>Max throughput</th></tr><tr><td><b>Pure ALOHA</b></td><td>2 × T<sub>fr</sub></td><td>18.4% at G = ½</td></tr><tr><td><b>Slotted ALOHA</b></td><td>T<sub>fr</sub></td><td>36.8% at G = 1</td></tr></table><div id="m4slq" style="margin-top:16px"></div>`,after:'m4_slq',
 key:'Halving the vulnerable time doubles the best throughput: 18.4% becomes 36.8%.'},

{s:4,t:'D3 · How many frames get through',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22, class activity D3 (also book P3-24)',q:'D3. A pure ALOHA network has a data rate of <b>10 Mbps</b>. What is the maximum number of <b>1000-bit</b> frames per second it can deliver successfully? And if it were slotted ALOHA?',
 o:['Pure 1840, slotted 3680 frames/s','Pure 10,000, slotted 10,000 frames/s','Pure 3680, slotted 1840 frames/s','Pure 184, slotted 368 frames/s'],a:0,
 why:'T<sub>fr</sub> = 1000 / 10 Mbps = <b>100 µs</b>, so the channel carries at most <b>10,000 frames/s</b>. Pure: 0.184 × 10,000 = <b>1840 frames/s</b>. Slotted: 0.368 × 10,000 = <b>3680 frames/s</b>.',
 whyNot:{1:'10,000 frames/s is the raw capacity. Only S<sub>max</sub> of it gets through.',2:'Swapped. Slotted ALOHA delivers twice as much as pure.',3:'That multiplies S<sub>max</sub> by 1000, the frame size. Multiply by the capacity, 10,000 frames/s.'},
 hint:'Capacity in frames per second first, then multiply by S<sub>max</sub>.'},

{s:4,t:'Check · ALOHA throughput',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17',q:'Slotted ALOHA reaches its <b>maximum</b> throughput when G is:',
 o:['½','1','2','0.368'],a:1,
 why:'S = G·e<sup>−G</sup> peaks at <b>G = 1</b>, one attempt per slot on average, giving S = e<sup>−1</sup> = 0.368.',
 whyNot:{0:'G = ½ is where <b>pure</b> ALOHA peaks.',2:'At G = 2 there are too many collisions: S = 2e<sup>−2</sup> ≈ 0.27.',3:'0.368 is the maximum <b>S</b>, not the G that produces it.'},
 hint:'One frame per slot on average sounds about right, doesn\'t it?'},

{s:4,t:'CSMA',h:'Listen before you talk',
 idea:`<p>ALOHA's weakness is that it sends blind. <b>CSMA</b> (carrier sense multiple access) fixes the obvious part: <b>listen to the medium before sending</b>. If someone else is talking, don't start. It's called "sense before transmit" or "listen before talk", exactly what you do on a group call.</p><p>This reduces collisions, but it <b>can't eliminate them</b>. The reason is <mark>propagation delay</mark>. A station may sense the channel idle only because the first bit from another station hasn't reached it yet.</p>`,
 b:`<div id="m4cs"></div>`,after:'m4_cs',
 key:'CSMA listens to the medium before sending. It can still collide, because another station\'s first bit may not have reached it yet (propagation delay).'},

{s:4,t:'Why CSMA still collides',h:'Two stations, both sure the line is free',
 idea:`<p>The diagram is a <b>space-time diagram</b>. Stations sit along the top, at their places on the cable. Time runs <b>down</b>. A signal leaves a station and spreads both ways along the cable, so its edge is a slanted line: the farther away, the later it arrives.</p>`,
 b:`<div id="m4why"></div>`,after:'m4_why',
 steps:[
  {show:function(){return m4_csmaSvg(0)},why:'<b>t<sub>1</sub>:</b> B senses the channel, finds it idle, and starts sending. Its first bit spreads out in both directions.'},
  {show:function(){return m4_csmaSvg(1)},why:'<b>t<sub>2</sub>:</b> C senses the channel. B\'s first bit is still on its way and hasn\'t reached C, so C hears <b>idle</b> and starts sending too.'},
  {show:function(){return m4_csmaSvg(2)},why:'The two signals meet on the cable: <b>collision</b>. Everything past that point carries both signals added together, so <mark>both frames are destroyed</mark>.'},
  {show:function(){return m4_csmaSvg(3)},why:'Plain CSMA has no rule for this. Both stations keep sending their whole frames into a dead channel. Fixing that waste is exactly what CSMA/CD adds.'}
 ],
 key:'A station senses idle until the other station\'s first bit physically arrives.'},

{s:4,t:'Vulnerable time',h:'CSMA: the danger window is T<sub>p</sub>',
 idea:`<p>When A starts sending, its first bit needs time to spread along the cable. Any station it hasn't reached yet still senses idle, and might start. Once the first bit reaches the far end, <b>every station hears A</b> and holds off.</p><p>So the CSMA vulnerable time is the time for the first bit to cross the whole medium: <mark>T<sub>p</sub>, the end-to-end propagation time</mark>. Compare that with ALOHA: there it was measured in frame times, and here it's only the propagation time, usually much shorter.</p>`,
 b:`<div id="m4sense"></div>`,after:'m4_sense',
 key:'CSMA vulnerable time = Tp, the maximum propagation time.'},

{s:4,t:'D4 · Example',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 27, class activity D4 (also book Q3-22)',h:'Follow one frame down the wire',
 idea:`<p>Your slides ask this as D4: propagation delay <b>T<sub>p</sub> = 5 µs</b>, frame transmission time <b>T<sub>fr</sub> = 10 µs</b>. When does the first bit reach the destination, when does the last bit arrive, and how long is the medium carrying this frame?</p><p>Press play, or drag the time, and watch the frame stretch out along the cable. The first bit only has to travel. The last bit leaves T<sub>fr</sub> later and then travels the same way.</p>`,
 b:`<div id="m4d4"></div>`,after:'m4_d4',
 key:'First bit arrives after Tp. Last bit arrives Tfr after the first. The medium carries the frame for Tfr + Tp.'},

{s:4,t:'Check · CSMA',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 25',q:'Why can CSMA <b>not</b> eliminate collisions?',
 o:['Stations stop sensing once they start sending','A station may sense idle because another station\'s first bit hasn\'t reached it yet','Frames are longer than the propagation time','CSMA has no acknowledgments'],a:1,
 why:'Carrier sense only tells a station what has <b>already arrived</b>. Within T<sub>p</sub> of someone starting, a far station still hears silence. That\'s propagation delay.',
 whyNot:{0:'Plain CSMA stations do stop sensing once they send, but that explains why collisions are <b>wasteful</b>, not why they happen.',2:'Long frames don\'t cause collisions; the delay before the first bit arrives does.',3:'An ACK only tells the sender whether its frame arrived. It has nothing to do with whether two frames collide.'},
 hint:'What does a station hear in the microseconds before another station\'s signal reaches it?'},

{s:4,t:'Persistence methods',h:'The channel is busy. Now what?',
 idea:`<p>Carrier sense raises two new questions: what should a station do if the channel is <b>busy</b>, and what should it do the moment it's <b>idle</b>? The three answers are the <b>persistence methods</b>.</p><p>Picture three people waiting outside a meeting room. The <b>1-persistent</b> one stands with a hand on the handle and walks in the instant the door opens. The <b>nonpersistent</b> one goes off for a random amount of time and checks again later. The <b>p-persistent</b> one waits at the door too, but when it opens, they <mark>flip a weighted coin</mark>: go in with probability p, otherwise wait a moment and look again.</p>`,
 b:'<div class="dg">'+m4_persistSvg()+'</div>',
 key:'A 1-persistent station sends the instant the channel goes idle. A nonpersistent station that finds it busy waits a random time and senses again. A p-persistent station that finds it idle sends with probability p, otherwise it waits one slot and senses again.'},

{s:4,t:'Persistence methods',h:'The three rules, step by step',
 idea:`<p>Each method is a small loop. Read them the way the flow diagrams on your slides are drawn.</p>`,
 b:`<div class="grid3"><div class="box"><span class="k">1-persistent</span><p><b>Busy:</b> keep sensing, continuously.</p><p><b>Idle:</b> send <b>at once</b> (probability 1).</p></div><div class="box"><span class="k">Nonpersistent</span><p><b>Busy:</b> wait a <b>random</b> time, then sense again.</p><p><b>Idle:</b> send at once.</p></div><div class="box hi"><span class="k">p-persistent</span><p><b>Busy:</b> keep sensing.</p><p><b>Idle:</b> pick a random number R from 0 to 1. If R ≤ p, send. Otherwise wait <b>one slot</b> and sense again.</p><p><b>Busy in that next slot:</b> back off <b>as if a collision occurred</b>.</p></div></div>`,
 ex:`<p>With p = 0.2, a station that finds the channel idle sends in this slot only 20% of the time. 80% of the time it waits one slot and looks again. If five stations are waiting, on average just one of them jumps in per slot, instead of all five at once.</p>`,
 key:'Only nonpersistent waits a random time when busy. Only p-persistent hesitates when idle.'},

{s:4,t:'Persistence race',h:'Same busy channel, three strategies',
 idea:`<p>Several stations have frames ready while the channel is busy. The channel goes idle at time 0. Run the race and see what each method does with that moment. The time unit is one slot, the maximum propagation time.</p><p>Watch two numbers: how often the first attempt <b>collides</b>, and how long the channel sits <b>idle</b> before anyone sends. Each method trades one against the other, and <mark>p-persistent lets you tune the trade</mark>.</p>`,
 b:`<div id="m4race"></div>`,after:'m4_race'},

{s:4,t:'Comparing',h:'Which method when',
 b:`<div class="tbl"><table class="plain"><tr><th>Method</th><th>Channel busy</th><th>Channel idle</th><th>Collision chance</th><th>Efficiency</th></tr><tr><td><b>1-persistent</b></td><td>Keep sensing</td><td>Send at once</td><td>Highest</td><td>High, used by Ethernet</td></tr><tr><td><b>Nonpersistent</b></td><td>Wait random time, sense again</td><td>Send at once</td><td>Low</td><td>Lower: medium left idle</td></tr><tr><td><b>p-persistent</b></td><td>Wait for the next slot</td><td>Send with probability p</td><td>Reduced</td><td>Good, best of both</td></tr></table></div><div id="m4pp" style="margin-top:16px"></div>`,after:'m4_pp',
 idea:`<p>1-persistent wastes no idle time but collides whenever two stations were waiting. Nonpersistent rarely collides but leaves the medium idle while everyone is off waiting. <mark>p-persistent combines the advantages of the other two</mark>.</p><p class="muted">The slide's table says "wait for the next slot" when the channel is busy. Its flow diagram (slide 30) and the book keep sensing; the one-slot wait comes after an idle slot that the station did not take (R &gt; p).</p>`,
 key:'1-persistent never leaves the channel idle but has the most collisions. Nonpersistent has the fewest collisions but leaves the channel idle the most. p-persistent sits in between and combines the advantages of both.'},

{s:4,t:'Throughput comparison',h:'Who wins as the load grows',
 idea:`<p>Your slides compare every protocol so far on one chart of throughput S against offered load G. The ALOHA curves you already know exactly. The CSMA curves sit far higher, because carrier sense removes most collisions before they start.</p><p>Notice the shape. Every curve that pounces (1-persistent, 0.5-persistent) <b>falls</b> under heavy load, because more stations pounce at once. 0.1-persistent lasts longer (it peaks near 0.9 around G ≈ 2.5) but it also drops, to about 0.67 at G = 9. Only 0.01-persistent and nonpersistent are still at or near their best at G = 9. Caution costs a little at light load and <mark>pays off under heavy load</mark>.</p>`,
 b:`<div id="m4tput"></div>`,after:'m4_tput',
 key:'Under heavy load the cautious methods, nonpersistent and 0.01-persistent, keep the highest throughput. Pure ALOHA has the lowest throughput at every load.'},

{s:4,t:'Check · persistence',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 29',q:'A station uses p-persistent CSMA with p = 0.3 and finds the channel <b>idle</b>. What does it do?',
 o:['Sends immediately','Sends with probability 0.3; otherwise waits one slot and senses again','Waits a random time, then senses again','Keeps sensing until the channel becomes busy'],a:1,
 why:'That\'s the p-persistent rule for an idle channel: send with probability <b>p</b>, otherwise wait <b>one slot</b> and check again.',
 whyNot:{0:'That\'s 1-persistent (and nonpersistent) on an idle channel.',2:'That\'s what nonpersistent does when the channel is <b>busy</b>.',3:'Nobody waits for a busy channel. Sensing is for finding it idle.'},
 hint:'p is a probability. Does the station use it when the channel is busy, or when it is idle?'},

{s:4,t:'CSMA/CD',h:'Keep listening while you send',
 idea:`<p>Plain CSMA says nothing about what to do <b>after</b> a collision. Both stations just keep sending dead frames. <b>CSMA/CD</b> (collision detection) adds one rule: <b>keep monitoring the medium while you send</b>.</p><p>Think of talking in a group. You keep listening while you speak, and if someone else starts at the same moment, you stop mid-sentence, say "sorry", wait a moment, and try again. In CSMA/CD terms: if no collision is detected, the transmission is complete. If a collision is detected, the station <b>stops</b>, sends a short <b>jamming signal</b> so every station knows, <b>backs off</b>, and resends.</p><p>For this to work, <mark>transmitting and receiving are continuous and simultaneous</mark>: the station hears the medium during every bit it sends.</p>`,
 key:'In CSMA/CD a station keeps listening while it sends. If it detects a collision, it stops, sends a jamming signal, backs off, and resends.'},

{s:4,t:'Collision of the first bits',h:'Who finds out, and when',
 idea:`<p>Here's a collision with real numbers. A and C are T<sub>p</sub> = <b>15 µs</b> apart. A starts at t<sub>1</sub> = 0 and C starts at t<sub>2</sub> = 10 µs. A station <b>detects</b> the collision the moment the other station's <b>first bit</b> reaches it.</p>`,
 b:`<div id="m4first"></div>`,after:'m4_first',
 steps:[
  {show:function(){return m4_firstSvg(0)},why:'<b>t<sub>1</sub> = 0:</b> A senses idle and starts. Its first bit heads toward C.'},
  {show:function(){return m4_firstSvg(1)},why:'<b>t<sub>2</sub> = 10 µs:</b> C senses idle, because A\'s first bit only reaches C at 15 µs. C starts sending.'},
  {show:function(){return m4_firstSvg(2)},why:'<b>t<sub>3</sub> = 15 µs:</b> A\'s first bit reaches C. C hears a signal that isn\'t its own, <b>detects the collision and aborts</b>. C sent for t<sub>3</sub> − t<sub>2</sub> = <b>5 µs</b>.'},
  {show:function(){return m4_firstSvg(3)},why:'<b>t<sub>4</sub> = t<sub>2</sub> + 15 = 25 µs:</b> C\'s first bit reaches A. A detects and aborts. A sent for t<sub>4</sub> − t<sub>1</sub> = <b>25 µs</b>. Each sender learns at <mark>the moment the other\'s first bit arrives</mark>.'}
 ],
 key:'Each station detects the collision when the other station\'s first bit reaches it. C detects at t3 = t1 + Tp (15 µs), and A detects at t4 = t2 + Tp (25 µs).'},

{s:4,t:'Collision and abortion',h:'Collision detection cuts the waste short',
 idea:`<p>Without collision detection, both stations would send their whole frames after the collision, and the channel would be wasted for all of it. With CSMA/CD each station <b>aborts</b> as soon as it detects, so only <b>part of A's frame</b> and <b>part of C's frame</b> ever go out.</p><p>Toggle collision detection and compare the two diagrams. The shaded area is time the channel spends carrying a frame. With CD, <mark>the dead frames are cut short</mark> and the channel is free again much sooner.</p>`,
 b:`<div id="m4abort"></div>`,after:'m4_abort',
 key:'With CD, each station stops the moment it detects, so collisions waste much less time.'},

{s:4,t:'Check · CSMA/CD',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 33',q:'In CSMA/CD, how does station A learn that its frame collided?',
 o:['No acknowledgment arrives before the time-out','It senses another signal on the medium while it is still transmitting','The receiver sends back a negative acknowledgment','It checks the medium once after it finishes sending'],a:1,
 why:'CSMA/CD transmits and receives <b>at the same time</b>. A detects the collision when it hears a foreign signal (energy) <b>while still sending</b>.',
 whyNot:{0:'That\'s how <b>ALOHA</b> finds out. CSMA/CD needs no ACK to detect a collision.',2:'No NAK is involved. The receiver gets garbage and does nothing.',3:'After it finishes, it has stopped listening for collisions. That\'s exactly why the frame must be long enough.'},
 hint:'The D in CSMA/CD is detection. When is the sending station listening for a collision?'},

{s:4,t:'Bits on the cable',h:'Picture the frame as a snake on the wire',
 idea:`<p>Here's a picture that makes the next slide easy. Bits don't jump from end to end. They travel along the cable at speed V, one behind another. At a data rate R, each bit takes 1/R seconds to send, and in that time the previous bit moves V/R meters. So:</p><p class="formula">bits per meter = R / V &nbsp;&nbsp; bit length of the medium L<sub>b</sub> = L<sub>m</sub> × R / V</p><p>The bit length L<sub>b</sub> is how many bits the cable holds at once. A frame of F<sub>b</sub> bits is a "snake" F<sub>b</sub> / (R/V) meters long. Comparing the two tells you whether the sender is still sending when its first bit reaches the far end, because <mark>a = T<sub>p</sub> / T<sub>fr</sub> = L<sub>b</sub> / F<sub>b</sub></mark>.</p><p class="muted">Not on your slides: this comes from the book's problems P3-16 to P3-18.</p>`,
 ex:`<p>At <b>100 Mbps</b> with V = 2 × 10<sup>8</sup> m/s: 10<sup>8</sup> / (2 × 10<sup>8</sup>) = <b>0.5 bit per meter</b>, so one bit is 2 m long. A <b>200 m</b> cable holds 200 × 0.5 = <b>100 bits</b>.</p>`,
 b:`<div id="m4snake"></div>`,after:'m4_snake',
 key:'Each meter of cable holds R / V bits, so a cable Lm meters long holds Lm × R / V bits. At 100 Mbps, a 200 m cable holds 100 bits.'},

{s:4,t:'Minimum frame size',h:'T<sub>fr</sub> ≥ 2 × T<sub>p</sub>: where Ethernet\'s 64 bytes come from',
 idea:`<p>CSMA/CD has a catch. A station only detects a collision <b>while it is still transmitting</b>. Once the last bit is out, it stops listening and assumes success. So the sender must still be sending when the news of a collision gets back to it.</p><p>Take the worst case. A starts. B, at the far end, starts just before A's first bit arrives, almost T<sub>p</sub> later. The collision happens right next to B, and B's signal then has to travel all the way back to A, another T<sub>p</sub>. A hears it almost <b>2 × T<sub>p</sub></b> after it started. So:</p><p class="formula"><mark>T<sub>fr</sub> ≥ 2 × T<sub>p</sub></mark></p><p>In snake terms, the frame must be at least twice as long as the cable's bit length.</p>`,
 ex:`<p>Standard Ethernet: <b>10 Mbps</b>, maximum T<sub>p</sub> = <b>25.6 µs</b>.</p><p>T<sub>fr</sub> = 2 × 25.6 µs = <b>51.2 µs</b>, and 10 Mbps × 51.2 µs = <b>512 bits = 64 bytes</b>.</p><p>That is exactly Ethernet's minimum frame of 64 bytes in Chapter 4. It isn't an arbitrary number: it's the round trip of the longest allowed network, in bits.</p>`,
 b:`<div id="m4mfq"></div>`,after:'m4_mfq',
 key:'A frame must last at least one round trip, Tfr ≥ 2 × Tp, so the sender is still sending when news of a collision returns. The minimum frame is Fmin = 2 × Tp × R, which for 10 Mbps Ethernet is 512 bits = 64 bytes.'},

{s:4,t:'Space-time lab',h:'Who hears the collision?',
 idea:`<p>This is the whole module in one picture, drawn for class activity D7. A sits on the left and B on the right, T<sub>p</sub> = 25 µs apart. Time runs down the page. Each slanted band is a frame spreading along the cable. A station only learns about a collision when the other frame reaches it <b>while it is still sending</b>.</p><p>Think of shouting down a long corridor: stop too early and you never hear the other voice. Here A's frame lasts 40 µs, but the news from B needs until 48 µs to come back, so <mark>A never learns its frame was lost</mark>.</p>`,
 b:`<div id="m4lab"></div>`,after:'m4_lab'},

{s:4,t:'D5 · Can every collision be detected',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37, class activity D5, first part',q:'D5. T<sub>p</sub> = <b>3 µs</b> and T<sub>fr</sub> = <b>5 µs</b> in a CSMA/CD network. Can a collision always be detected?',
 o:['Yes, because T<sub>fr</sub> is longer than T<sub>p</sub>','No, because T<sub>fr</sub> is less than 2 × T<sub>p</sub> = 6 µs','Yes, because the receiver reports every collision','No, because T<sub>fr</sub> must be at least 4 × T<sub>p</sub>'],a:1,
 why:'CSMA/CD needs T<sub>fr</sub> ≥ 2 × T<sub>p</sub> = <b>6 µs</b>. A 5 µs frame can end before a collision near the far end gets back, so some collisions go unnoticed.',
 whyNot:{0:'Longer than one way isn\'t enough. The news of the collision has to come back: a round trip.',2:'In CSMA/CD the <b>sender</b> detects collisions, while it is still sending. No receiver report is involved.',3:'The rule is one round trip, 2 × T<sub>p</sub>, not two.'},
 hint:'How long can the news of a collision take to get back to the sender?'},

{s:4,t:'D5 · Faster networks',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37, class activity D5, second part (also book P3-25)',q:'D5. A 10-Mbps CSMA/CD network needs a minimum frame of <b>512 bits</b>. Keeping the network size fixed, what is the minimum frame at <b>100 Mbps</b>, <b>1 Gbps</b> and <b>10 Gbps</b>?',
 o:['51.2, 5.12 and 0.512 bits','512 bits at every rate','5120, 51,200 and 512,000 bits','1024, 2048 and 4096 bits'],a:2,
 why:'Same network size means the same T<sub>p</sub>, so the frame must still last 512 / 10 Mbps = <b>51.2 µs</b>. At higher rates more bits fit in 51.2 µs: <b>5120</b>, <b>51,200</b> and <b>512,000 bits</b>. The minimum frame grows in step with the rate.',
 whyNot:{0:'Faster means each bit is shorter, so you need <b>more</b> bits to fill the same round trip, not fewer.',1:'512 bits at 100 Mbps lasts only 5.12 µs, far less than the 51.2 µs round trip.',3:'Doubling each time doesn\'t match a rate that grows ten times each step.'},
 hint:'The time the frame must last stays the same. What happens to the number of bits in that time?'},

{s:4,t:'CSMA/CD procedure',h:'The full loop, with backoff',
 idea:`<p>Put everything together and you get the CSMA/CD flowchart. It reuses three pieces you already know: a <b>persistence method</b> to get onto the channel, the <b>transmit and receive</b> loop that runs until the frame is done or a collision is detected, and <b>binary exponential backoff</b> after a collision.</p><p>Two differences from ALOHA. There's no ACK and no time-out: if the frame finishes with no collision detected, that's <b>success</b>. And the backoff unit here is the frame time: <mark>T<sub>B</sub> = R × T<sub>fr</sub></mark>, with R from 0 to 2<sup>K</sup> − 1.</p>`,
 b:`<div id="m4cdflow"></div>`,after:'m4_cdflow',
 steps:[
  {show:function(){return m4_cdFlow([0,1])},why:'A frame is ready, K = 0. The station applies its <b>persistence method</b>. Ethernet uses 1-persistent: wait for idle, then go.'},
  {show:function(){return m4_cdFlow([2,3])},why:'<b>Transmit and receive</b>, bit after bit, listening the whole time. The loop ends when the frame is done <b>or</b> a collision is detected.'},
  {show:function(){return m4_cdFlow([4,5])},why:'A collision was detected. The station stops and sends a short <b>jamming signal</b>, then K becomes 1.'},
  {show:function(){return m4_cdFlow([6,7,8])},why:'K &lt; 15, so it tries again. R is picked from {0, 1}; say R = 1. It waits T<sub>B</sub> = 1 × T<sub>fr</sub>, then goes back to the persistence step.'},
  {show:function(){return m4_cdFlow([1,2,3,4,5])},why:'Second try, another collision. Jam, and K becomes 2.'},
  {show:function(){return m4_cdFlow([6,7,8])},why:'R now comes from {0, 1, 2, 3}; say R = 3. Wait 3 × T<sub>fr</sub>.'},
  {show:function(){return m4_cdFlow([1,2,3,4,9])},why:'Third try. The frame finishes and <b>no collision was detected</b>, so it\'s a <b>success</b>. If K had reached 15, the station would abort.'}
 ],
 key:'A CSMA/CD station uses its persistence method to get onto the channel, then transmits and listens at the same time. On a collision it sends a jamming signal and backs off R × Tfr. It aborts when K reaches 15.'},

{s:4,t:'Energy, throughput, Ethernet',h:'How a station hears a collision',
 idea:`<p>How does a station "hear" a collision? It measures the <b>energy level</b> on the medium. <b>Zero</b> energy means the channel is idle. <b>Normal</b> energy means one frame is on it. <b>Double</b> energy, two signals added together, means a <b>collision</b>.</p><p>Your slides give two throughput figures for CSMA/CD: about <b>50%</b> for 1-persistent at G = 1, and up to <b>90%</b> for nonpersistent when G is between 3 and 8.</p><p>And the link to Chapter 4: <mark>traditional 10-Mbps Ethernet is 1-persistent CSMA/CD</mark>. Every rule in this module, sense, pounce, detect, jam, back off, T<sub>fr</sub> ≥ 2T<sub>p</sub>, is how that Ethernet works.</p>`,
 b:`<div id="m4en"></div>`,after:'m4_en',
 key:'Zero energy on the medium means idle, normal energy means one frame, and double energy means a collision. Classic Ethernet is 1-persistent CSMA/CD.'},

{s:4,t:'D6 · May station B send',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 42, class activity D6 (also book P3-20)',q:'D6. Stations A and B on a CSMA/CD bus are <b>2000 m</b> apart, and signals travel at <b>2 × 10<sup>8</sup> m/s</b>. A starts transmitting at t<sub>1</sub>. May B start at <b>t<sub>1</sub> + 8 µs</b>, and what happens? May B start at <b>t<sub>1</sub> + 11 µs</b>?',
 o:['+8 µs: no, the channel is busy. +11 µs: no, it is busy','+8 µs: yes, and a collision follows. +11 µs: no, the channel is busy at B','+8 µs: yes, and both frames get through. +11 µs: yes, and a collision follows','+8 µs: no, the channel is busy. +11 µs: yes, and a collision follows'],a:1,
 why:'T<sub>p</sub> = 2000 / (2 × 10<sup>8</sup>) = <b>10 µs</b>. At t<sub>1</sub> + 8 µs A\'s first bit hasn\'t arrived, so B senses idle and may send, and a collision follows. At t<sub>1</sub> + 11 µs A\'s signal is already at B, so the channel is busy and B may not send.',
 whyNot:{0:'At +8 µs A\'s first bit is still 2 µs away from B, so B hears nothing yet.',2:'If B sends at +8 µs, the two signals meet on the cable: a collision. And at +11 µs B hears A, so it must wait.',3:'It\'s the other way round: idle before T<sub>p</sub>, busy after it.'},
 hint:'Find T<sub>p</sub> first. Before it, B hears silence. After it, B hears A.'},

{s:4,t:'D7 · Who detects the collision',src:'Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44, class activity D7 (also book P3-22)',q:'D7. A bus with two stations: <b>T<sub>fr</sub> = 40 µs</b>, <b>T<sub>p</sub> = 25 µs</b>. A starts sending at <b>0 µs</b>, B starts at <b>23 µs</b>. a. Do the frames collide? b. Does A detect the collision? c. Does B detect it?',
 o:['a. Yes. b. Yes. c. Yes','a. Yes. b. No. c. Yes','a. Yes. b. Yes. c. No','a. No, so there is nothing to detect'],a:1,
 why:'a. At 23 µs B senses idle, because A\'s first bit arrives only at 25 µs, so they collide. b. B\'s first bit reaches A at 23 + 25 = <b>48 µs</b>, but A finished at <b>40 µs</b>: A misses it. c. A\'s first bit reaches B at <b>25 µs</b>, while B sends until 63 µs: B detects. The root cause is T<sub>fr</sub> = 40 &lt; 2 × T<sub>p</sub> = 50. The space-time figure on the slide "Who hears the collision?" draws it. (The slide\'s answer points to M4-27; the rule is on Module 4 slide 36.)',
 whyNot:{0:'A is done at 40 µs, before B\'s signal arrives at 48 µs.',2:'B is still sending at 25 µs, when A\'s first bit arrives, so B does hear it.',3:'At 23 µs A\'s first bit is still 2 µs away from B, so B senses idle and sends.'},
 hint:'Each station detects when the other\'s first bit arrives. Is it still sending then?'},

{s:4,t:'Check · minimum frame',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 36',q:'A CSMA/CD network runs at <b>100 Mbps</b> and its maximum propagation time is <b>5 µs</b>. What is the minimum frame size?',
 o:['500 bits','1000 bits','125 bits','2000 bits'],a:1,
 why:'T<sub>fr</sub> ≥ 2 × 5 = <b>10 µs</b>, and 100 Mbps × 10 µs = <b>1000 bits</b> (125 bytes).',
 whyNot:{0:'500 bits = 100 Mbps × 5 µs. It forgets the round trip, the 2 in 2 × T<sub>p</sub>.',2:'125 is the answer in <b>bytes</b>, not bits.',3:'2000 bits doubles twice: 4 × T<sub>p</sub>.'},
 hint:'The frame has to last a full round trip.'},

{s:4,t:'Check · who detects',src:'Adapted from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44, class activity D7 (new times)',q:'T<sub>p</sub> = 20 µs and T<sub>fr</sub> = 30 µs. A starts at 0 µs, B at the far end starts at 15 µs. Who detects the collision?',
 o:['Both A and B','Only A','Only B','Neither, because the frames don\'t collide'],a:2,
 why:'B senses idle at 15 µs (A\'s first bit arrives at 20), so they collide. B hears A at <b>20 µs</b> while sending until 45: B detects. B\'s first bit reaches A at 15 + 20 = <b>35 µs</b>, but A finished at 30: A <b>misses</b> it. The rule T<sub>fr</sub> ≥ 2T<sub>p</sub> = 40 is broken.',
 whyNot:{0:'A is done at 30 µs, before B\'s signal arrives at 35.',1:'It\'s the other way round here: B is still sending when A\'s first bit arrives at 20 µs.',3:'At 15 µs A\'s first bit is still 5 µs away from B, so B senses idle and sends.'},
 hint:'Each station detects when the other\'s first bit arrives. Is it still sending then?'},

{s:4,t:'CSMA/CA',h:'A preview: avoid collisions you can\'t detect',
 idea:`<p><b>CSMA/CA</b> (collision avoidance) is the variation of CSMA used in <b>wireless LANs</b>. A wireless station can't reliably detect a collision while it sends: its own signal is far stronger than anything arriving from far away. So instead of detecting collisions, it <mark>tries to avoid them</mark>.</p><p>The flowchart on your slides uses three tools: an <b>interframe space</b> (IFS), a <b>contention window</b> of random slots, and an <b>RTS/CTS</b> handshake with an ACK at the end. You'll see the details with wireless LANs in Chapter 4. For now, read the loop once.</p>`,
 b:`<div class="steps"><div><span>Set K = 0. Sense the channel until it is <b>free</b> (carrier sense).</span></div><div><span>Even when it's free, wait an <b>IFS</b> first.</span></div><div><span>Choose R from 0 to 2<sup>K</sup> − 1 and wait that many slots of the <b>contention window</b> (still sensing).</span></div><div><span>Send <b>RTS</b> (request to send) and set a timer. If no <b>CTS</b> (clear to send) comes back in time, add 1 to K, wait T<sub>B</sub> and start over, or abort once K reaches the limit.</span></div><div><span>When the CTS arrives, wait another IFS, <b>send the frame</b> and set a timer.</span></div><div><span>If an <b>ACK</b> arrives before the time-out, the frame got through. If no ACK arrives, add 1 to K and try again.</span></div></div>`,
 key:'A wireless station can\'t detect collisions while it sends, so CSMA/CA tries to avoid them. It waits an IFS, waits a random number of contention-window slots, does an RTS/CTS handshake, and expects an ACK.'},

{s:4,t:'Summary',h:'Module 4 on one page',
 idea:`<p>Here are the four questions from the start, answered by each protocol, plus the two numbers you will use most: the vulnerable time and the best throughput. If you can rebuild this table from memory, you know the module.</p><p>Next, Module 5 asks: what if the stations <b>take turns</b> instead of competing?</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th></th><th>Pure ALOHA</th><th>Slotted ALOHA</th><th>CSMA</th><th>CSMA/CD</th></tr>
<tr><td><b>When send?</b></td><td>Any time</td><td>Start of a slot</td><td>When sensed idle</td><td>When sensed idle (Ethernet: 1-persistent)</td></tr>
<tr><td><b>If busy?</b></td><td>Doesn't check</td><td>Doesn't check</td><td>Persistence method</td><td>Persistence method</td></tr>
<tr><td><b>Learns result</b></td><td>ACK before time-out 2T<sub>p</sub></td><td>ACK before time-out</td><td>Not defined by CSMA</td><td>Listens while sending</td></tr>
<tr><td><b>After collision</b></td><td>Backoff R × T<sub>p</sub>, resend</td><td>Backoff, resend</td><td>Not defined by CSMA</td><td>Jam, backoff R × T<sub>fr</sub>, resend</td></tr>
<tr><td><b>Vulnerable time</b></td><td>2 × T<sub>fr</sub></td><td>T<sub>fr</sub></td><td>T<sub>p</sub></td><td>T<sub>p</sub></td></tr>
<tr><td><b>Best throughput</b></td><td>18.4% at G = ½</td><td>36.8% at G = 1</td><td>see the chart</td><td>about 50% (1-persistent, G = 1); up to 90% (nonpersistent, G = 3 to 8)</td></tr></table></div>`,
 key:'Pure ALOHA has a vulnerable time of 2Tfr and peaks at 18.4%. Slotted ALOHA has Tfr and peaks at 36.8%. CSMA has a vulnerable time of Tp, and CSMA/CD needs Tfr ≥ 2Tp.'},

{s:4,t:'Check · mixed',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17',q:'Which pairing is correct?',
 o:['Pure ALOHA: vulnerable time T<sub>fr</sub>','Slotted ALOHA: maximum throughput 36.8% at G = 1','CSMA: vulnerable time 2 × T<sub>p</sub>','CSMA/CD: T<sub>fr</sub> ≥ T<sub>p</sub>'],a:1,
 why:'Slotted ALOHA: S = G·e<sup>−G</sup> peaks at <b>G = 1</b> with <b>0.368</b>.',
 whyNot:{0:'Pure ALOHA\'s vulnerable time is <b>2</b> × T<sub>fr</sub>. T<sub>fr</sub> is slotted.',2:'CSMA\'s vulnerable time is T<sub>p</sub>. 2 × T<sub>p</sub> is the round trip CSMA/CD frames must cover.',3:'The rule is T<sub>fr</sub> ≥ <b>2</b> × T<sub>p</sub>, a full round trip.'},
 hint:'Each wrong option is off by exactly a factor of 2.'},

{s:4,t:'Practice · ALOHA',src:'Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slides 15 to 22, in the format of class activities D1 to D3',h:'ALOHA with fresh numbers',
 idea:`<p>Vulnerable times, throughput, maximum frames per second and backoff, with new numbers every time. Work it on paper, type the answer, and check the working if you miss.</p>`,
 b:`<div id="m4dra"></div>`,after:'m4_dra'},

{s:4,t:'Practice · CSMA/CD',src:'Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slides 27 to 44, in the format of class activities D4 to D7',h:'CSMA/CD with fresh numbers',
 idea:`<p>Minimum frame sizes, "can it be detected", "who detects", "may B send" and frame-following problems, with new numbers every time.</p>`,
 b:`<div id="m4drc"></div>`,after:'m4_drc'}
);

/* ---------- module 4 helpers ---------- */
var m4_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var m4_cid=0;
function m4_rnd(n){return Math.floor(Math.random()*n)}
function m4_pick(a){return a[m4_rnd(a.length)]}
function m4_fmt(x,d){var s=(+x).toFixed(d==null?3:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s}
function m4_c(x){var p=String(x).split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return p.join('.')}
function m4_num(str){var s=String(str==null?'':str).trim().toLowerCase().replace(/−/g,'-').replace(/(\d),(?=\d{3}(\D|$))/g,'$1');
  if(/^½/.test(s))return .5;if(/^¼/.test(s))return .25;if(/^¾/.test(s))return .75;
  var f=s.match(/^([-+]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);if(f)return parseFloat(f[1])/parseFloat(f[2]);
  s=s.replace(/\s*[x×*]\s*10\s*\^\s*([-+]?\d+)/,'e$1');
  var m=s.match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/);return m?parseFloat(m[1]):NaN}
function m4_close(x,a,tol){return isFinite(x)&&Math.abs(x-a)<=tol}
function m4_V(ok){return ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> '}
/* SVG text with T_fr style subscripts */
function m4_t(s){return String(s).replace(/([A-Za-z])_\{?([A-Za-z0-9]+)\}?/g,'$1<tspan baseline-shift="sub" style="font-size:10px">$2</tspan>')}
function m4_arrow(x1,y1,x2,y2,st){var a=Math.atan2(y2-y1,x2-x1),h=8,p1=(x2-h*Math.cos(a-0.4))+','+(y2-h*Math.sin(a-0.4)),p2=(x2-h*Math.cos(a+0.4))+','+(y2-h*Math.sin(a+0.4));
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:var(--muted);stroke-width:1.4'+(st||'')+'"/><polygon points="'+x2+','+y2+' '+p1+' '+p2+'" style="fill:var(--muted)"/>'}

/* ---------- shared drill frame ---------- */
function m4_shell(host){host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';return {q:host.querySelector('[data-q]'),nb:host.querySelector('[data-new]')}}
function m4_fields(area,p,mod){
  var h='<div class="body">'+p.text+'</div>';
  p.fields.forEach(function(f){h+='<div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:170px">'+f.label+'</label>'+
    (f.opts?'<select class="in" data-f="'+f.k+'" style="max-width:240px;flex:none"><option value="">Choose…</option>'+f.opts.map(function(o){return '<option value="'+esc(o)+'">'+o+'</option>'}).join('')+'</select>':
    '<input class="in" data-f="'+f.k+'" placeholder="'+esc(f.ph||'')+'" inputmode="decimal" autocomplete="off" spellcheck="false" style="max-width:240px">')+'</div>'});
  h+='<div class="ctl" style="margin-top:12px"><button data-chk>Check</button><button data-show>Show working</button></div><div class="note" data-fb style="margin-top:12px"></div>';
  area.innerHTML=h;var fb=area.querySelector('[data-fb]');
  function read(){var o={};area.querySelectorAll('[data-f]').forEach(function(i){o[i.dataset.f]=i.value});return o}
  function chk(){var v=read(),any=Object.keys(v).some(function(k){return String(v[k]).trim()!==''});
    if(!any){fb.innerHTML='<span class="muted">Type an answer first.</span>';return}
    var r=mod.check(p,v);fb.innerHTML=r.ok?r.html+'<br>'+mod.working(p):r.html}
  area.querySelector('[data-chk]').onclick=chk;
  area.querySelectorAll('input[data-f]').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter')chk()}});
  area.querySelector('[data-show]').onclick=function(){fb.innerHTML='<b>Working</b><br>'+mod.working(p)};
}
function m4_drill(host,mod){var sh=m4_shell(host);function show(){m4_fields(sh.q,mod.gen(),mod)}sh.nb.onclick=show;show()}

/* ---------- ALOHA 8-frame figures ---------- */
/* the slides' figures: pure ALOHA start times (frame time = 1), slotted ALOHA slot numbers (0-based) */
var m4_PF=[[[0,1],[1.6,2.6]],[[1.3,2.3],[3.7,4.7]],[[1.1,2.1],[5.5,6.5]],[[1.5,2.5],[4.2,5.2]]];
var m4_SF=[[0,2],[1,3],[1,5],[2,4]];
/* ---------- flowcharts ---------- */
function m4_flow(nodes,edges,hi,W,H){
  var s='<svg viewBox="0 0 '+W+' '+H+'"><g font-size="13">';
  edges.forEach(function(e){s+=e});
  nodes.forEach(function(n,i){var on=hi.indexOf(i)>=0,st=on?'fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.2':'fill:var(--card);stroke:var(--muted);stroke-width:1.2',w=n.w||160;
    if(n.d)s+='<polygon points="'+n.x+','+(n.y-24)+' '+(n.x+w/2)+','+n.y+' '+n.x+','+(n.y+24)+' '+(n.x-w/2)+','+n.y+'" style="'+st+'"/>';
    else s+='<rect x="'+(n.x-w/2)+'" y="'+(n.y-17)+'" width="'+w+'" height="34" rx="'+(n.end?17:6)+'" style="'+st+'"/>';
    s+='<text x="'+n.x+'" y="'+(n.y+5)+'" text-anchor="middle" style="'+(n.d?'font-size:12px;':'')+(on?'font-weight:700':'')+'">'+m4_t(n.t)+'</text>'});
  return s+'</g></svg>';
}
function m4_lab2(x,y,t){return '<text x="'+x+'" y="'+y+'" style="font-size:12px;fill:var(--muted)">'+t+'</text>'}
function m4_alohaFlow(hi){
  var N=[{x:450,y:28,t:'K = 0'},{x:450,y:84,t:'Send the frame'},{x:450,y:140,t:'Wait time-out 2 × T_p'},{x:450,y:202,t:'ACK received?',d:1,w:150},{x:450,y:270,t:'Success',end:1,w:130},
    {x:280,y:202,t:'K = K + 1',w:120},{x:110,y:202,t:'K > K_max?',d:1,w:140},{x:110,y:140,t:'Choose R: 0 to 2^K − 1',w:180},{x:110,y:84,t:'Wait T_B = R × T_p',w:170},{x:110,y:270,t:'Abort',end:1,w:130}];
  N[7].t='Choose R: 0 to 2<tspan baseline-shift="super" style="font-size:10px">K</tspan> − 1';
  var E=[m4_arrow(450,45,450,67),m4_arrow(450,101,450,123),m4_arrow(450,157,450,178),m4_arrow(450,226,450,253),m4_lab2(456,243,'yes'),
    m4_arrow(375,202,340,202),m4_lab2(350,194,'no'),m4_arrow(220,202,180,202),m4_arrow(110,226,110,253),m4_lab2(116,243,'yes'),
    m4_arrow(110,178,110,157),m4_lab2(116,170,'no'),m4_arrow(110,123,110,101),
    '<polyline points="110,67 110,56 440,56" style="fill:none;stroke:var(--muted);stroke-width:1.4"/>'+m4_arrow(430,56,448,56)];
  return '<div class="dg">'+m4_flow(N,E,hi,580,295)+'</div>';
}
function m4_cdFlow(hi){
  var N=[{x:470,y:28,t:'K = 0',w:120},{x:470,y:84,t:'Apply persistence method',w:190},{x:285,y:152,t:'Transmit and receive',w:160},{x:470,y:152,t:'Done or collision?',d:1,w:150},{x:470,y:220,t:'Collision detected?',d:1,w:156},
    {x:285,y:220,t:'Send jam, K = K + 1',w:160},{x:100,y:220,t:'K < 15?',d:1,w:120},{x:100,y:152,t:'Choose R: 0 to 2^K − 1',w:180},{x:100,y:84,t:'Wait T_B = R × T_fr',w:170},{x:470,y:288,t:'Success',end:1,w:130},{x:100,y:288,t:'Abort',end:1,w:130}];
  N[7].t='Choose R: 0 to 2<tspan baseline-shift="super" style="font-size:10px">K</tspan> − 1';
  var E=[m4_arrow(470,45,470,67),m4_arrow(470,101,470,127),
    m4_arrow(395,152,366,152),m4_lab2(372,144,'no'),'<polyline points="285,135 285,116 470,116" style="fill:none;stroke:var(--muted);stroke-width:1.4"/>',
    m4_arrow(470,176,470,196),m4_lab2(476,190,'yes'),m4_arrow(470,244,470,271),m4_lab2(476,262,'no'),
    m4_arrow(392,220,366,220),m4_lab2(370,212,'yes'),m4_arrow(205,220,161,220),
    m4_arrow(100,196,100,169),m4_lab2(106,188,'yes'),m4_arrow(100,135,100,101),m4_arrow(100,244,100,271),m4_lab2(106,262,'no'),
    '<polyline points="100,67 100,56 450,56" style="fill:none;stroke:var(--muted);stroke-width:1.4"/>'+m4_arrow(440,56,468,56)];
  return '<div class="dg">'+m4_flow(N,E,hi,580,312)+'</div>';
}

/* ---------- throughput curve ---------- */
function m4_S(mode,G){return mode==='pure'?G*Math.exp(-2*G):G*Math.exp(-G)}
function m4_curve(host){
  host.innerHTML='<div class="ctl"><label class="lbl" style="min-width:110px">G = <span data-v></span></label><input type="range" min="0" max="4" step="0.05" value="0.5" data-g style="flex:1;min-width:150px"></div><div class="ctl" style="margin-top:6px"><span class="lbl">Jump to</span><button data-j="0.25">G = ¼</button><button data-j="0.5">G = ½</button><button data-j="1">G = 1</button><button data-j="2">G = 2</button></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-t></p>';
  var gi=host.querySelector('[data-g]');
  function X(G){return 60+G*132}function Y(S){return 230-S*470}
  function path(mode){var p=[];for(var G=0;G<=4.0001;G+=0.02)p.push(X(G).toFixed(1)+','+Y(m4_S(mode,G)).toFixed(1));return p.join(' ')}
  var PP=path('pure'),PS=path('slot');
  function draw(){var G=+gi.value,sp=m4_S('pure',G),ss=m4_S('slot',G),s='<svg viewBox="0 0 640 270"><g font-size="13">';
    host.querySelector('[data-v]').textContent=m4_fmt(G,2);
    for(var k=0;k<=4;k++)s+='<line x1="'+X(k)+'" y1="230" x2="'+X(k)+'" y2="235" style="stroke:var(--ink)"/><text x="'+X(k)+'" y="250" text-anchor="middle">'+k+'</text>';
    [0,.1,.2,.3,.4].forEach(function(v){s+='<line x1="60" y1="'+Y(v)+'" x2="600" y2="'+Y(v)+'" style="stroke:var(--line)"/><text x="52" y="'+(Y(v)+4)+'" text-anchor="end">'+v+'</text>'});
    s+='<text x="330" y="268" text-anchor="middle" style="fill:var(--muted)">G (attempts per frame time)</text><text x="14" y="20" style="fill:var(--muted)">S</text>';
    s+='<polyline points="'+PP+'" style="fill:none;stroke:var(--amber);stroke-width:2.5"/><polyline points="'+PS+'" style="fill:none;stroke:var(--accent);stroke-width:2.5"/>';
    s+='<text x="'+X(1.5)+'" y="'+(Y(m4_S('slot',1.5))-10)+'" style="fill:var(--accent);font-weight:600">Slotted: G·e<tspan baseline-shift="super" style="font-size:10px">−G</tspan></text><text x="'+X(0.95)+'" y="'+(Y(m4_S('pure',0.95))-8)+'" style="fill:var(--amber-ink);font-weight:600">Pure: G·e<tspan baseline-shift="super" style="font-size:10px">−2G</tspan></text>';
    s+='<circle cx="'+X(.5)+'" cy="'+Y(.1839)+'" r="4" style="fill:none;stroke:var(--amber)"/><circle cx="'+X(1)+'" cy="'+Y(.3679)+'" r="4" style="fill:none;stroke:var(--accent)"/><text x="'+(X(1)+8)+'" y="'+(Y(.3679)-6)+'" style="font-size:12px;fill:var(--muted)">max 0.368</text><text x="'+(X(.5)-6)+'" y="'+(Y(.1839)-10)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">max 0.184</text>';
    s+='<line x1="'+X(G)+'" y1="20" x2="'+X(G)+'" y2="230" style="stroke:var(--ink);stroke-dasharray:4 4"/><circle cx="'+X(G)+'" cy="'+Y(sp)+'" r="6" style="fill:var(--amber)"/><circle cx="'+X(G)+'" cy="'+Y(ss)+'" r="6" style="fill:var(--accent)"/>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-t]').innerHTML='At G = '+m4_fmt(G,2)+': <b>pure</b> S = '+m4_fmt(G,2)+' × e<sup>−'+m4_fmt(2*G,2)+'</sup> = <b>'+sp.toFixed(3)+'</b>, <b>slotted</b> S = '+m4_fmt(G,2)+' × e<sup>−'+m4_fmt(G,2)+'</sup> = <b>'+ss.toFixed(3)+'</b>. Out of every 1000 frame times, about '+Math.round(sp*1000)+' (pure) or '+Math.round(ss*1000)+' (slotted) carry a frame that gets through.'+(G<0.3?' The channel is mostly idle.':G>1.6?' Collisions are eating almost everything.':'')}
  gi.oninput=draw;host.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){gi.value=b.dataset.j;draw()}});draw();
}

/* ---------- ALOHA lab (random traffic) ---------- */
function m4_alohaSim(mode,G,T){var t=0,st=[];while(true){t+=-Math.log(1-Math.random())/G;if(t>=T)break;st.push(t)}
  var fr=[];if(mode==='pure'){st.forEach(function(s,i){var ok=(i===0||s-st[i-1]>=1)&&(i===st.length-1||st[i+1]-s>=1);fr.push({a:s,ok:ok})})}
  else{var cnt={};st.forEach(function(s){var k=Math.ceil(s);cnt[k]=(cnt[k]||0)+1});st.forEach(function(s){var k=Math.ceil(s);fr.push({a:k,ok:cnt[k]===1})})}
  return fr}
function m4_alohaLab(host){
  var mode='pure';
  host.innerHTML='<div class="ctl"><span class="lbl">Version</span><button data-m="pure">Pure</button><button data-m="slot">Slotted</button></div><div class="ctl" style="margin-top:8px"><label class="lbl" style="min-width:110px">G = <span data-v></span></label><input type="range" min="0.1" max="3" step="0.05" value="0.5" data-g style="flex:1;min-width:150px"><button data-run>New random run</button></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-t></p>';
  var gi=host.querySelector('[data-g]');
  function run(){var G=+gi.value,T=3000,fr=m4_alohaSim(mode,G,T),ok=fr.filter(function(f){return f.ok}).length,Sm=ok/T,Sf=m4_S(mode,G);
    host.querySelector('[data-v]').textContent=m4_fmt(G,2);host.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode)});
    var win=fr.filter(function(f){return f.a<19}),lanes=[],L=7,x0=20,sc=31,shown=0,good=0;
    win.forEach(function(f){var l=0;while(l<L-1&&lanes[l]!=null&&lanes[l]>f.a+1e-9)l++;lanes[l]=f.a+1;f.l=l;shown++;if(f.ok)good++});
    var used=Math.max(1,lanes.length),H=40+used*20+30,s='<svg viewBox="0 0 640 '+H+'"><g font-size="13">';
    if(mode!=='pure')for(var j=0;j<=20;j++)s+='<line x1="'+(x0+j*sc)+'" y1="20" x2="'+(x0+j*sc)+'" y2="'+(30+used*20)+'" style="stroke:var(--line)"/>';
    win.forEach(function(f){s+='<rect x="'+(x0+f.a*sc)+'" y="'+(26+f.l*20)+'" width="'+(sc-2)+'" height="15" rx="3" style="'+(f.ok?'fill:var(--good-soft);stroke:var(--good)':'fill:var(--bad-soft);stroke:var(--bad)')+'"/>'});
    s+='<line class="ln" x1="'+x0+'" y1="'+(32+used*20)+'" x2="'+(x0+20*sc)+'" y2="'+(32+used*20)+'"/>';
    for(j=0;j<=20;j+=5)s+='<text x="'+(x0+j*sc)+'" y="'+(50+used*20)+'" text-anchor="'+(j===20?'end':'middle')+'">'+j+'</text>';
    s+='<text x="'+x0+'" y="14" style="fill:var(--muted)">first 20 frame times · green = got through · red = collided</text></g></svg>';
    host.querySelector('[data-o]').innerHTML=s;
    host.querySelector('[data-t]').innerHTML='In this window: <b>'+shown+'</b> frames offered, <b>'+good+'</b> got through. Over '+m4_c(T)+' frame times: '+fr.length+' offered, '+ok+' got through, so measured <b>S = '+Sm.toFixed(3)+'</b>. Formula '+(mode==='pure'?'G·e<sup>−2G</sup>':'G·e<sup>−G</sup>')+' = <b>'+Sf.toFixed(3)+'</b>.'}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;run()}});gi.oninput=run;host.querySelector('[data-run]').onclick=run;run();
}

/* ---------- CSMA collision stepper ---------- */
function m4_wedge(x0,y0,yE,xmin,xmax,k){if(yE<=y0)return '';var pts=[[x0,y0]],xr=x0+(yE-y0)/k,xl=x0-(yE-y0)/k;
  if(xr>xmax){pts.push([xmax,y0+(xmax-x0)*k],[xmax,yE])}else pts.push([xr,yE]);
  if(xl<xmin){pts.push([xmin,yE],[xmin,y0+(x0-xmin)*k])}else pts.push([xl,yE]);
  return pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')}
function m4_csmaSvg(k){
  var XS={A:60,B:190,C:430,D:580},kk=0.35,yB=70,yC=120,yE=[110,128,178,300][k],s='<svg viewBox="0 0 640 320"><g font-size="14">';
  Object.keys(XS).forEach(function(n){s+='<text x="'+XS[n]+'" y="22" text-anchor="middle" style="font-weight:700">'+n+'</text><line x1="'+XS[n]+'" y1="30" x2="'+XS[n]+'" y2="305" style="stroke:var(--muted);stroke-dasharray:3 4"/>'});
  s+='<line x1="60" y1="34" x2="580" y2="34" style="stroke:var(--ink);stroke-width:2"/>';
  var pb=m4_wedge(XS.B,yB,yE,60,580,kk);if(pb)s+='<polygon points="'+pb+'" style="fill:var(--accent-soft);stroke:var(--accent);opacity:.85"/>';
  if(k>=1){var pc=m4_wedge(XS.C,yC,yE,60,580,kk);if(pc)s+='<polygon points="'+pc+'" style="fill:var(--amber-soft);stroke:var(--amber);opacity:.85"/>'}
  s+='<circle cx="'+XS.B+'" cy="'+yB+'" r="5" style="fill:var(--accent)"/><text x="'+(XS.B-10)+'" y="'+(yB-6)+'" text-anchor="end" style="font-size:13px">t'+'<tspan baseline-shift="sub" style="font-size:10px">1</tspan>: B senses idle, sends</text>';
  if(k>=1){var bx=XS.B+(yC-yB)/kk;s+='<circle cx="'+XS.C+'" cy="'+yC+'" r="5" style="fill:var(--amber)"/><text x="'+(XS.C+10)+'" y="'+(yC-6)+'" style="font-size:13px">t<tspan baseline-shift="sub" style="font-size:10px">2</tspan>: C senses idle</text>';
    if(k===1)s+='<line x1="'+bx+'" y1="'+yC+'" x2="'+XS.C+'" y2="'+yC+'" style="stroke:var(--bad);stroke-width:2;stroke-dasharray:4 3"/><text x="'+((bx+XS.C)/2)+'" y="'+(yC+18)+'" text-anchor="middle" style="font-size:12px;fill:var(--bad)">B\'s first bit not here yet</text>'}
  if(k>=2){var mx=381.4,my=137;s+='<g style="stroke:var(--bad);stroke-width:3"><line x1="'+(mx-8)+'" y1="'+(my-8)+'" x2="'+(mx+8)+'" y2="'+(my+8)+'"/><line x1="'+(mx-8)+'" y1="'+(my+8)+'" x2="'+(mx+8)+'" y2="'+(my-8)+'"/></g><text x="'+(mx-14)+'" y="'+(my+4)+'" text-anchor="end" style="fill:var(--bad);font-weight:700">collision</text>'}
  if(k>=3){s+='<circle cx="'+XS.C+'" cy="154" r="5" style="fill:none;stroke:var(--ink);stroke-width:2"/><text x="'+(XS.C+10)+'" y="158" style="font-size:12px">C hears B</text><circle cx="'+XS.B+'" cy="204" r="5" style="fill:none;stroke:var(--ink);stroke-width:2"/><text x="'+(XS.B+10)+'" y="208" style="font-size:12px">B hears C</text><text x="320" y="290" text-anchor="middle" style="fill:var(--bad);font-weight:600">plain CSMA: both keep sending dead frames</text>'}
  s+='<text x="40" y="312" style="fill:var(--muted);font-size:12px">time ↓</text>';
  return '<div class="dg">'+s+'</g></svg></div>';
}

/* ---------- CSMA sensing slider ---------- */
function m4_sense(host){
  host.innerHTML='<div class="ctl"><label class="lbl" style="min-width:150px">t = <span data-v></span> T<sub>p</sub></label><input type="range" min="0" max="1.2" step="0.02" value="0.4" data-x style="flex:1;min-width:150px"></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-t></p>';
  var xs=host.querySelector('[data-x]'),ST=[['A',0],['B',0.25],['C',0.6],['D',1]];
  function X(f){return 50+f*500}
  function draw(){var t=+xs.value,f=Math.min(t,1),s='<svg viewBox="0 0 600 140"><g font-size="14">';host.querySelector('[data-v]').textContent=m4_fmt(t,2);
    s+='<line x1="50" y1="70" x2="550" y2="70" style="stroke:var(--ink);stroke-width:2"/><rect x="50" y="64" width="'+(f*500)+'" height="12" style="fill:var(--accent-soft);stroke:var(--accent)"/>';
    if(t<1)s+='<circle cx="'+X(f)+'" cy="70" r="6" style="fill:var(--accent)"/><text x="'+X(f)+'" y="100" text-anchor="middle" style="font-size:12px;fill:var(--accent)">first bit</text>';
    var idle=[];ST.forEach(function(p){var heard=p[0]==='A'||t>=p[1]-1e-9,col=p[0]==='A'?'var(--accent)':heard?'var(--good)':'var(--bad)';if(!heard)idle.push(p[0]);
      s+='<rect x="'+(X(p[1])-16)+'" y="26" width="32" height="24" rx="4" style="fill:var(--card);stroke:'+col+';stroke-width:2"/><text x="'+X(p[1])+'" y="43" text-anchor="middle" style="font-weight:700">'+p[0]+'</text><line x1="'+X(p[1])+'" y1="50" x2="'+X(p[1])+'" y2="64" style="stroke:var(--muted)"/>'+
      (p[0]==='A'?'<text x="'+X(p[1])+'" y="125" text-anchor="middle" style="font-size:12px">sending</text>':'<text x="'+X(p[1])+'" y="125" text-anchor="middle" style="font-size:12px;fill:'+col+'">'+(heard?'hears busy':'senses idle')+'</text>')});
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-t]').innerHTML=t>=1?'t ≥ T<sub>p</sub>: A\'s first bit has reached the far end. <b>Every station hears A</b> and holds off. The vulnerable time is over.':
      'A\'s first bit has covered '+Math.round(f*100)+'% of the cable. '+(idle.length>1?idle.slice(0,-1).join(', ')+' and '+idle[idle.length-1]:idle[0])+' still '+(idle.length>1?'sense':'senses')+' idle: if '+(idle.length>2?'any of them':idle.length>1?'either':'it')+' starts now, it collides with A.'}
  xs.oninput=draw;draw();
}

/* ---------- persistence picture ---------- */
function m4_persistSvg(){
  function dn(x,y1,y2,c){return '<line x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+(y2-5)+'" style="stroke:'+(c||'var(--ink)')+';stroke-width:1.3"/><polygon points="'+x+','+y2+' '+(x-4)+','+(y2-7)+' '+(x+4)+','+(y2-7)+'" style="fill:'+(c||'var(--ink)')+'"/>'}
  function busy(x1,x2,y){return '<rect x="'+x1+'" y="'+y+'" width="'+(x2-x1)+'" height="12" style="fill:var(--accent-soft);stroke:var(--accent)"/><text x="'+((x1+x2)/2)+'" y="'+(y+28)+'" text-anchor="middle" style="font-size:12px;fill:var(--accent)">busy</text>'}
  var s='<svg viewBox="0 0 640 330"><g font-size="13">',j;
  s+='<text x="10" y="22" style="font-weight:700">a. 1-persistent</text>'+busy(120,360,68);for(j=130;j<=350;j+=22)s+=dn(j,44,66);s+=dn(362,30,66,'var(--good)')+'<text x="372" y="40" style="fill:var(--good);font-weight:600">transmit at once</text><text x="140" y="40">continuously sense</text>';
  s+='<text x="10" y="128" style="font-weight:700">b. Nonpersistent</text>'+busy(120,330,172);s+=dn(150,148,170)+'<text x="150" y="142" text-anchor="middle">sense</text>'+m4_arrow(156,160,258,160)+'<text x="207" y="154" text-anchor="middle" style="font-size:12px">wait</text>'+dn(262,148,170)+'<text x="262" y="142" text-anchor="middle">sense</text>'+m4_arrow(268,160,396,160)+'<text x="330" y="154" text-anchor="middle" style="font-size:12px">wait (random)</text>'+dn(400,140,170,'var(--good)')+'<text x="410" y="150" style="fill:var(--good);font-weight:600">idle: transmit</text><rect x="330" y="172" width="70" height="12" style="fill:none;stroke:var(--muted);stroke-dasharray:3 3"/><text x="365" y="200" text-anchor="middle" style="font-size:12px;fill:var(--muted)">idle, wasted</text>';
  s+='<text x="10" y="236" style="font-weight:700">c. p-persistent</text>'+busy(120,300,286);for(j=130;j<=290;j+=22)s+=dn(j,262,284);s+='<text x="140" y="256">continuously sense</text>';
  s+='<line x1="300" y1="250" x2="300" y2="300" style="stroke:var(--muted);stroke-dasharray:3 3"/><line x1="370" y1="250" x2="370" y2="300" style="stroke:var(--muted);stroke-dasharray:3 3"/><line x1="440" y1="250" x2="440" y2="300" style="stroke:var(--muted);stroke-dasharray:3 3"/>';
  s+='<text x="335" y="270" text-anchor="middle" style="font-size:12px">R &gt; p:</text><text x="335" y="284" text-anchor="middle" style="font-size:12px">wait a slot</text>'+dn(372,250,284,'var(--good)')+'<text x="380" y="262" style="fill:var(--good);font-weight:600">R ≤ p: transmit</text><text x="370" y="318" text-anchor="middle" style="font-size:12px;fill:var(--muted)">slot boundaries</text>';
  return s+'</g></svg>';
}

/* ---------- persistence race ---------- */
function m4_raceOne(method,n,p){
  if(method===0){var a=[];for(var i=0;i<n;i++)a.push(i);return {t:0,who:a,coll:n>1}}
  if(method===1){var u=[];for(i=0;i<n;i++)u.push({i:i,t:Math.random()*6});u.sort(function(x,y){return x.t-y.t});var t1=u[0].t,w=u.filter(function(x){return x.t<t1+1}).map(function(x){return x.i});
    return {t:t1,who:w,coll:w.length>1,ticks:u}}
  for(var k=0;k<400;k++){var s=[];for(i=0;i<n;i++)if(Math.random()<p)s.push(i);if(s.length)return {t:k,who:s,coll:s.length>1}}
  return {t:400,who:[],coll:false}
}
function m4_race(host){
  var n=3,p=0.3,NAMES=['1-persistent','Nonpersistent','p-persistent'],stats=null;
  host.innerHTML='<div class="ctl"><span class="lbl">Stations waiting</span>'+[2,3,4,5].map(function(v){return '<button data-n="'+v+'">'+v+'</button>'}).join('')+'</div><div class="ctl" style="margin-top:6px"><span class="lbl">p for p-persistent</span>'+[0.1,0.3,0.5,0.9].map(function(v){return '<button data-p="'+v+'">'+v+'</button>'}).join('')+'</div><div class="ctl" style="margin-top:6px"><button data-run>Run once</button><button data-many>Run 2000 times</button></div><div class="dg" data-o style="margin-top:8px"></div><div data-s style="margin-top:8px"></div>';
  function one(){var R=[0,1,2].map(function(m){return m4_raceOne(m,n,p)}),x0=150,sc=46,s='<svg viewBox="0 0 640 250"><g font-size="13">';
    for(var j=0;j<=10;j++)s+='<line x1="'+(x0+j*sc)+'" y1="22" x2="'+(x0+j*sc)+'" y2="214" style="stroke:var(--line)"/>'+(j%2===0?'<text x="'+(x0+j*sc)+'" y="232" text-anchor="middle">'+j+'</text>':'');
    s+='<text x="'+x0+'" y="16" style="fill:var(--muted)">channel goes idle at 0 · time in slots</text><text x="630" y="246" text-anchor="end" style="font-size:12px;fill:var(--muted)">slots</text>';
    R.forEach(function(r,m){var y=50+m*62,txt=r.who.map(function(i){return 'S'+(i+1)}).join(' + ');
      s+='<text x="8" y="'+(y+5)+'" style="font-weight:700">'+NAMES[m]+'</text>';
      if(m===1&&r.ticks)r.ticks.forEach(function(tk){if(tk.t<10)s+='<line x1="'+(x0+tk.t*sc)+'" y1="'+(y-20)+'" x2="'+(x0+tk.t*sc)+'" y2="'+(y-8)+'" style="stroke:var(--ink)"/><text x="'+(x0+tk.t*sc)+'" y="'+(y-23)+'" text-anchor="middle" style="font-size:11px">S'+(tk.i+1)+'</text>'});
      if(m===2)for(var q=0;q<Math.min(r.t,10);q++)s+='<text x="'+(x0+(q+0.5)*sc)+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:11px;fill:var(--muted)">none</text>';
      if(r.t>0)s+='<line x1="'+x0+'" y1="'+(y+16)+'" x2="'+(x0+Math.min(r.t,10)*sc)+'" y2="'+(y+16)+'" style="stroke:var(--amber);stroke-width:3;stroke-dasharray:5 4"/>';
      if(r.t<9)s+='<rect x="'+(x0+r.t*sc)+'" y="'+(y-8)+'" width="'+(2*sc)+'" height="20" rx="4" style="'+(r.coll?'fill:var(--bad-soft);stroke:var(--bad)':'fill:var(--good-soft);stroke:var(--good)')+';stroke-width:2"/><text x="'+(x0+r.t*sc+sc)+'" y="'+(y+7)+'" text-anchor="middle" style="font-size:12px;font-weight:700;fill:'+(r.coll?'var(--bad)':'var(--good)')+'">'+(r.coll?'collide':'alone ✓')+'</text><text x="'+(x0+r.t*sc+2*sc+6)+'" y="'+(y+7)+'" style="font-size:12px">'+txt+'</text>';
      else s+='<text x="'+(x0+9.5*sc)+'" y="'+(y+5)+'" text-anchor="end" style="font-size:12px;fill:var(--amber-ink)">still idle at 9 slots…</text>'});
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-s]').innerHTML=stats?statsHTML():'<p class="note">The dashed amber stretch is time the channel sits idle while stations hesitate. The ticks on the nonpersistent row mark when each station comes back to sense. In nonpersistent, a second station that comes back less than one slot after the first still hears idle and collides.</p>'}
  function statsHTML(){var h='<table class="plain"><tr><th>'+n+' stations, p = '+p+'</th><th>First attempt collides</th><th>Idle before first send</th></tr>';
    stats.forEach(function(st,m){h+='<tr><td><b>'+NAMES[m]+'</b></td><td><div style="display:flex;align-items:center;gap:8px"><span style="display:inline-block;height:10px;width:'+Math.round(st.c*90)+'px;background:var(--bad);border-radius:5px"></span>'+Math.round(st.c*100)+'%</div></td><td>'+m4_fmt(st.idle,2)+' slots</td></tr>'});
    return h+'</table><p class="note">1-persistent never wastes idle time but collides every time two or more stations wait. Nonpersistent collides less but leaves the channel idle. Lower p means fewer collisions and more idle slots; higher p, the reverse.</p>'}
  function many(){stats=[0,1,2].map(function(m){var c=0,id=0,N=2000;for(var k=0;k<N;k++){var r=m4_raceOne(m,n,p);if(r.coll)c++;id+=r.t}return {c:c/N,idle:id/N}});one()}
  function mark(){host.querySelectorAll('[data-n]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===n)});host.querySelectorAll('[data-p]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.p===p)})}
  host.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){n=+b.dataset.n;stats=null;mark();one()}});
  host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){p=+b.dataset.p;stats=null;mark();one()}});
  host.querySelector('[data-run]').onclick=one;host.querySelector('[data-many]').onclick=many;mark();one();
}

/* ---------- space-time engine (CSMA/CD) ---------- */
function m4_cdCalc(Tp,Tfr,tB){
  var r={Tp:Tp,Tfr:Tfr,tB:tB};
  if(tB>=Tp-1e-12){r.collide=false;r.bBusy=tB<Tp+Tfr;r.bStart=r.bBusy?Tp+Tfr:tB;r.aDet=false;r.bDet=false;return r}
  r.bBusy=false;r.bStart=tB;r.collide=true;r.aHear=tB+Tp;r.bHear=Tp;
  r.aDet=r.aHear<=Tfr+1e-9;r.bDet=r.bHear<=tB+Tfr+1e-9;r.meetT=(tB+Tp)/2;r.meetX=(tB+Tp)/(2*Tp);return r;
}
/* o: {Tp,Tfr,tB,cd,trim,names,tmax,clipT,show:{meet,aHear,bHear,sense}} */
function m4_stSvg(o){
  var r=m4_cdCalc(o.Tp,o.Tfr,o.tB),nm=o.names||['A','B'],XA=170,XB=500,Y0=62,HH=330,cut=o.cd&&o.trim&&r.collide;
  var aEnd=cut&&r.aDet?r.aHear:o.Tfr,bEnd=cut&&r.bDet?r.bHear:r.bStart+o.Tfr;
  var tmax=o.tmax||Math.max(aEnd+o.Tp,bEnd+o.Tp,o.tB+5)*1.04,yy=function(t){return Y0+t/tmax*HH},id='m4c'+(++m4_cid),sh=o.show||{};
  var s='<svg viewBox="0 0 600 420"><defs><clipPath id="'+id+'"><rect x="0" y="0" width="600" height="'+(o.clipT!=null?yy(o.clipT):420)+'"/></clipPath></defs><g font-size="13">';
  var step=[1,2,5,10,20,25,50,100].filter(function(v){return tmax/v<=8})[0]||100;
  for(var t=0;t<=tmax;t+=step)s+='<line x1="96" y1="'+yy(t)+'" x2="102" y2="'+yy(t)+'" style="stroke:var(--ink)"/><text x="90" y="'+(yy(t)+4)+'" text-anchor="end">'+m4_fmt(t,1)+'</text>'+'<line x1="104" y1="'+yy(t)+'" x2="'+XB+'" y2="'+yy(t)+'" style="stroke:var(--line);stroke-dasharray:2 5"/>';
  s+='<text x="90" y="'+(Y0-14)+'" text-anchor="end" style="fill:var(--muted)">µs ↓</text>';
  s+='<text x="'+XA+'" y="22" text-anchor="middle" style="font-weight:700;font-size:15px">'+nm[0]+'</text><text x="'+XB+'" y="22" text-anchor="middle" style="font-weight:700;font-size:15px">'+nm[1]+'</text><line x1="'+XA+'" y1="32" x2="'+XB+'" y2="32" style="stroke:var(--ink);stroke-width:2"/>';
  s+='<text x="'+((XA+XB)/2)+'" y="48" text-anchor="middle" style="fill:var(--muted);font-size:12px">T<tspan baseline-shift="sub" style="font-size:9px">p</tspan> = '+m4_fmt(o.Tp,2)+' µs apart</text>';
  s+='<line x1="'+XA+'" y1="'+Y0+'" x2="'+XA+'" y2="'+(Y0+HH)+'" class="ln"/><line x1="'+XB+'" y1="'+Y0+'" x2="'+XB+'" y2="'+(Y0+HH)+'" class="ln"/>';
  s+='<g clip-path="url(#'+id+')">';
  s+='<polygon points="'+XA+','+yy(0)+' '+XB+','+yy(o.Tp)+' '+XB+','+yy(aEnd+o.Tp)+' '+XA+','+yy(aEnd)+'" style="fill:var(--accent-soft);stroke:var(--accent);opacity:.85"/>';
  s+='<polygon points="'+XB+','+yy(r.bStart)+' '+XA+','+yy(r.bStart+o.Tp)+' '+XA+','+yy(bEnd+o.Tp)+' '+XB+','+yy(bEnd)+'" style="fill:var(--amber-soft);stroke:var(--amber);opacity:.85"/>';
  s+='<line x1="'+(XA-12)+'" y1="'+yy(0)+'" x2="'+(XA-12)+'" y2="'+yy(aEnd)+'" style="stroke:var(--accent);stroke-width:7;stroke-linecap:round"/><line x1="'+(XB+12)+'" y1="'+yy(r.bStart)+'" x2="'+(XB+12)+'" y2="'+yy(bEnd)+'" style="stroke:var(--amber);stroke-width:7;stroke-linecap:round"/>';
  s+='</g>';
  s+='<text x="'+(XA-22)+'" y="'+yy(Math.min(aEnd,tmax)/2)+'" text-anchor="end" style="font-size:12px;fill:var(--accent)">'+nm[0]+' sends</text>';
  s+='<text x="300" y="414" text-anchor="middle" style="font-size:12px;fill:var(--muted)">blue = '+nm[0]+'\'s frame · amber = '+nm[1]+'\'s frame · thick bars = time spent sending</text>';
  if(sh.sense){s+='<circle cx="'+XB+'" cy="'+yy(o.tB)+'" r="5" style="fill:var(--ink)"/><text x="'+(XB+20)+'" y="'+(yy(o.tB)-4)+'" style="font-size:12px">'+nm[1]+' senses</text><text x="'+(XB+20)+'" y="'+(yy(o.tB)+10)+'" style="font-size:12px">at '+m4_fmt(o.tB,2)+'</text>';
    if(r.bBusy)s+='<text x="'+(XB+20)+'" y="'+(yy(o.tB)+26)+'" style="font-size:12px;fill:var(--amber-ink)">busy: waits</text><text x="'+(XB+20)+'" y="'+(yy(o.tB)+40)+'" style="font-size:12px;fill:var(--amber-ink)">to '+m4_fmt(r.bStart,2)+'</text>'}
  if(r.collide&&sh.meet){var mx=XA+r.meetX*(XB-XA),my=yy(r.meetT);s+='<g style="stroke:var(--bad);stroke-width:3"><line x1="'+(mx-7)+'" y1="'+(my-7)+'" x2="'+(mx+7)+'" y2="'+(my+7)+'"/><line x1="'+(mx-7)+'" y1="'+(my+7)+'" x2="'+(mx+7)+'" y2="'+(my-7)+'"/></g><text x="'+(mx-12)+'" y="'+(my-8)+'" text-anchor="end" style="font-size:12px;fill:var(--bad);font-weight:600">first bits meet</text>'}
  if(r.collide&&sh.bHear){s+='<circle cx="'+XB+'" cy="'+yy(r.bHear)+'" r="7" style="'+(r.bDet?'fill:var(--good)':'fill:var(--card);stroke:var(--bad);stroke-width:2.5')+'"/><text x="'+(XB-12)+'" y="'+(yy(r.bHear)+16)+'" text-anchor="end" style="font-size:12px;font-weight:600;fill:'+(r.bDet?'var(--good)':'var(--bad)')+'">'+(sh.bLab||nm[1]+(r.bDet?' detects at ':' misses it at ')+m4_fmt(r.bHear,2))+'</text>'}
  if(r.collide&&sh.aHear){s+='<circle cx="'+XA+'" cy="'+yy(r.aHear)+'" r="7" style="'+(r.aDet?'fill:var(--good)':'fill:var(--card);stroke:var(--bad);stroke-width:2.5')+'"/><text x="'+(XA+12)+'" y="'+(yy(r.aHear)+5)+'" style="font-size:12px;font-weight:600;fill:'+(r.aDet?'var(--good)':'var(--bad)')+'">'+(sh.aLab||nm[0]+(r.aDet?' detects at ':' misses it: done at '+m4_fmt(o.Tfr,2)+', hears at ')+m4_fmt(r.aHear,2))+'</text>'}
  return '<div class="dg">'+s+'</g></svg></div>';
}
function m4_firstSvg(k){
  var clip=[10.6,15.6,21,48][k];
  return m4_stSvg({Tp:15,Tfr:60,tB:10,cd:true,trim:true,names:['A','C'],tmax:48,clipT:clip,
    show:{meet:k>=2,bHear:k>=2,aHear:k>=3,bLab:'t3 = 15: C detects, aborts',aLab:'t4 = 25: A detects, aborts'}});
}
function m4_abortDemo(host){
  var cd=true;host.innerHTML='<div class="ctl"><button data-c="1">With collision detection</button><button data-c="0">Without</button></div><div data-o style="margin-top:8px"></div><p class="note" data-t></p>';
  function draw(){host.querySelectorAll('[data-c]').forEach(function(b){b.setAttribute('aria-pressed',(b.dataset.c==='1')===cd)});
    host.querySelector('[data-o]').innerHTML=m4_stSvg({Tp:15,Tfr:60,tB:10,cd:cd,trim:true,names:['A','C'],tmax:90,show:{meet:true,aHear:cd,bHear:cd}});
    host.querySelector('[data-t]').innerHTML=cd?'A aborts at 25 µs and C at 15 µs. Only <b>part of each frame</b> goes out, and the last bits clear the cable by about <b>40 µs</b>.':'Both send their whole 60 µs frames. The channel carries dead signal until <b>85 µs</b>, more than twice as long.'}
  host.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){cd=b.dataset.c==='1';draw()}});draw();
}

/* ---------- centerpiece: space-time lab ---------- */
/* ALOHA lab as two small multiples: random frames at the best load for each version (seeded, so the figure is the same every time),
   survivors and collisions marked, and the long-run measured S next to the formula. No controls. */
function m4_alohaFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK;
 function rng(seed){return function(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}}
 function arrivals(G,T,r){var t=0,a=[];for(;;){t+=-Math.log(1-r())/G;if(t>T)return a;a.push(t)}}
 function sim(slotted,G,T,seed){var a=arrivals(G,T,rng(seed));if(slotted)a=a.map(function(x){return Math.ceil(x)});
   return a.map(function(x,i){var hit=a.some(function(y,j){return j!==i&&(slotted?y===x:Math.abs(y-x)<1)});return {t:x,ok:!hit}})}
 function panel(slotted){var G=slotted?1:0.5,win=sim(slotted,G,20,slotted?11:7),long=sim(slotted,G,3000,42),S=long.filter(function(f){return f.ok}).length/3000,
   form=slotted?G*Math.exp(-G):G*Math.exp(-2*G),h='<svg viewBox="0 0 250 84" aria-hidden="true">';
   h+='<path d="M4 60H246" class="ink"/>';for(var k=0;k<=20;k+=slotted?1:5)h+='<path d="M'+(4+k*12)+' '+(slotted?40:58)+'V62" class="hair"/>';
   var lane=[];win.forEach(function(f){var x=4+(f.t-(slotted?1:0))*12,row=0;while(lane[row]!=null&&lane[row]>x-1)row++;lane[row]=x+12;
     if(x>246)return;var y=44-row*14;h+='<rect x="'+x+'" y="'+y+'" width="12" height="12" style="fill:var(--fk-'+(f.ok?'ok':'hit')+'-fill);stroke:var(--fk-'+(f.ok?'ok':'hit')+');stroke-width:1.3"/>'});
   h+='<text x="4" y="78" class="s">20 frame times</text></svg>';
   var n=win.length,ok=win.filter(function(f){return f.ok}).length;
   return {label:(slotted?'Slotted':'Pure')+' ALOHA at G = '+G+': measured S '+S.toFixed(3)+', formula '+form.toFixed(3),
     html:'<div class="hd">'+(slotted?'Slotted ALOHA, G = 1':'Pure ALOHA, G = ½')+'</div>'+h+'<div class="vd ok">S ≈ '+S.toFixed(3)+' measured<small>formula '+(slotted?'G·e<sup>−G</sup>':'G·e<sup>−2G</sup>')+' = '+form.toFixed(3)+', its peak</small><small>this window: '+ok+' of '+n+' frames get through</small></div>'}}
 var F=K.figure(host,{max:560,caption:'Random traffic lands on the formula: pure ALOHA tops out at about 18% of the channel, slotted at about 37%.',
   src:'Built on Ch3 Module 4 slide 17 (Throughput of ALOHA). Frames start at random (Poisson, G per frame time); green frames get through, red ones collide. Measured S is over 3,000 frame times.'});
 var sm=K.multiples(F.fig,[panel(false),panel(true)],{cols:2});F.fig.insertBefore(sm[0].parentNode,F.cap);
}

/* Which method when: the professor's comparison table (slide 31) set as the figure; the two trade-off charts are cut. */
function m4_ppFig(host){
  if(!window.FIGK){host.innerHTML='';return}
  var K=FIGK,panel=host.closest('.panel'),old=panel&&panel.querySelector('.tbl'),tb=old&&old.querySelector('table');
  var F=K.figure(host,{max:640,caption:'p-persistent combines the advantages of the other two: fewer collisions than 1-persistent, less idle time than nonpersistent.',
    src:'Ch3 Module 4 slide 31, "Comparing the Persistence Methods", the professor\'s table.'});
  if(tb){var w=document.createElement('div');w.className='fkt-wrap';tb.className='fkt';tb.rows[tb.rows.length-1].className='hi';w.appendChild(tb);F.fig.insertBefore(w,F.cap);old.remove()}
  host.style.marginTop='0';
}

/* Who hears the collision: the D7 space-time figure (slides 44 and 45), complete on load. Optional: Play it, drag on the time axis. */
function m4_lab(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,XA=130,XB=376;
  var F=K.figure(host,{viewBox:'0 0 520 488',max:520,focus:true,title:'Space-time diagram of exercise D7',
    desc:'A sends from 0 to 40 microseconds, B from 23 to 63. Tp is 25 microseconds. B detects the collision at 25. A stops at 40 and B\'s first bit only reaches A at 48, so A never detects it.',
    caption:'T<sub>fr</sub> = 40 µs is shorter than the round trip 2 × T<sub>p</sub> = 50 µs, so A finishes before the news can come back.',
    src:'Built on Ch3 Module 4 slides 44 and 45 (class activity D7), same values. Drag up or down on the time axis to move through time.'});
  K.spaceTime(F,{X0:XA,X1:XB,Y0:110,K:4,tmax:90,tick:10,tp:25,cableY:64,
    stations:[{name:'A',x:XA},{name:'B',x:XB}],topLabel:'Tp = 25 µs apart',
    frames:[{x:XA,t0:0,t1:40,role:'a',label:"A's frame",lt:10},{x:XB,t0:23,t1:63,role:'b',label:"B's frame",lx:XA+12,lt:62}],
    marks:[{t:23,x:XB,kind:'dot',role:'b',lines:['B hears silence,','starts at 23'],dy:-22},
      {t:25,x:XB,kind:'x',role:'hit',lines:['B detects','at 25'],dy:24,bold:true},
      {t:40,x:XA,kind:'dot',role:'a',lines:['A stops','at 40'],side:'l',dy:-3},
      {t:48,x:XA,kind:'ring',role:'hit',lines:['news','at 48'],side:'l',dy:20}],
    notes:[{t:60,x:505,ty:76,lines:['A stopped at 40 µs,','the news came at 48 µs.','A never learns','its frame was lost.'],bold:[2,3]}],
    holds:[23,25,40,48],speed:14});
}

function m4_snake(host){
  host.innerHTML='<div class="grid3"><label class="box"><span class="k">Rate</span><select class="in" data-i="R" style="flex:none"><option value="1e7">10 Mbps</option><option value="1e8">100 Mbps</option><option value="1e9">1 Gbps</option></select></label><label class="box"><span class="k">Cable: <span data-v></span> m</span><input type="range" min="100" max="5000" step="100" value="2500" data-i="L"></label><label class="box"><span class="k">Frame</span><select class="in" data-i="F" style="flex:none"><option value="512">512 bits (64 B)</option><option value="12144">12144 bits (1518 B)</option></select></label></div><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-t></p>';
  var g=function(k){return host.querySelector('[data-i='+k+']')};
  function draw(){var R=+g('R').value,L=+g('L').value,F=+g('F').value,V=2e8,bpm=R/V,Lb=L*bpm,fm=F/bpm,ok=F>=2*Lb,mx=Math.max(2*L,fm),sc=380/mx,s='<svg viewBox="0 0 640 150"><g font-size="13">';
    host.querySelector('[data-v]').textContent=m4_c(L);
    function bar(y,w,st,lab,val){return '<text x="150" y="'+(y+14)+'" text-anchor="end">'+lab+'</text><rect x="160" y="'+y+'" width="'+Math.max(2,w)+'" height="20" rx="4" style="'+st+'"/><text x="'+(166+Math.max(2,w))+'" y="'+(y+14)+'">'+val+'</text>'}
    var wf=fm*sc;
    s+=bar(10,L*sc,'fill:var(--soft);stroke:var(--muted)','cable',m4_c(L)+' m');
    s+=bar(50,2*L*sc,'fill:none;stroke:var(--muted);stroke-dasharray:5 4','round trip',m4_c(2*L)+' m');
    s+=bar(90,wf,ok?'fill:var(--good-soft);stroke:var(--good)':'fill:var(--bad-soft);stroke:var(--bad)','frame snake',m4_c(Math.round(fm))+' m');
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-t]').innerHTML='Bits per meter = '+m4_fmt(R/1e6,0)+' × 10⁶ / 2 × 10⁸ = <b>'+m4_fmt(bpm,3)+'</b>, so one bit is <b>'+m4_fmt(1/bpm,3)+' m</b> long. The '+m4_c(L)+' m cable holds L<sub>b</sub> = <b>'+m4_c(m4_fmt(Lb,2))+' bits</b>. The '+F+'-bit frame is a '+m4_c(Math.round(fm))+' m snake, and a = L<sub>b</sub> / F<sub>b</sub> = '+m4_fmt(Lb/F,4)+'. '+(ok?'It is at least twice the cable (2a ≤ 1), so <b>the sender is still sending when a collision gets back</b>.':'It is <b>shorter than the round trip</b> (2a &gt; 1), so a collision near the far end can come back after the sender has finished.')}
  ['R','F'].forEach(function(k){g(k).onchange=draw});g('L').oninput=draw;draw();
}

/* ---------- drill: ALOHA ---------- */
var m4_RATES=[[1e5,'100 kbps'],[2e5,'200 kbps'],[2.5e5,'250 kbps'],[5e5,'500 kbps'],[1e6,'1 Mbps'],[2e6,'2 Mbps'],[1e7,'10 Mbps'],[1e8,'100 Mbps']];
function m4_unit(sec){return sec>=1e-3?{u:'ms',k:1e3}:{u:'µs',k:1e6}}
var m4_DA={
  gen:function(){
    var t=m4_pick(['vuln','vuln','thru','thru','max','boff']),p={t:t,mode:Math.random()<.5?'pure':'slotted'};
    if(t==='vuln'){var b=m4_pick([200,400,500,1000,1500,2000,8000,12000]),R=m4_pick(m4_RATES);p.bits=b;p.R=R;p.Tfr=b/R[0];p.U=m4_unit(p.Tfr);p.ans=(p.mode==='pure'?2:1)*p.Tfr*p.U.k;
      p.text='<p>A <b>'+p.mode+' ALOHA</b> network sends <b>'+m4_c(b)+'-bit</b> frames at <b>'+R[1]+'</b>. What is the vulnerable time?</p>';p.fields=[{k:'v',label:'Vulnerable time ('+p.U.u+')',ph:p.U.u}]}
    if(t==='thru'){var pr=m4_pick([[200,2e5,'200 kbps'],[1000,1e7,'10 Mbps'],[500,2.5e5,'250 kbps'],[500,1e6,'1 Mbps']]);p.bits=pr[0];p.Rn=pr[2];p.Tfr=pr[0]/pr[1];p.G=m4_pick([0.25,0.5,0.75,1,1.5,2]);p.fps=p.G/p.Tfr;p.S=m4_S(p.mode==='pure'?'pure':'slot',p.G);p.surv=p.S*p.fps;p.survStrict=p.S/p.Tfr;
      p.text='<p>A <b>'+p.mode+' ALOHA</b> channel runs at <b>'+p.Rn+'</b> with <b>'+p.bits+'-bit</b> frames. The stations offer <b>'+m4_c(m4_fmt(p.fps,2))+' frames per second</b> in total.</p><p>Find G, the throughput S (3 decimals) and how many frames per second survive.</p>';
      p.fields=[{k:'g',label:'G',ph:'e.g. 0.5'},{k:'s',label:'S',ph:'e.g. 0.184'},{k:'n',label:'Survive (frames/s)',ph:'frames/s'}]}
    if(t==='max'){var R2=m4_pick(m4_RATES.slice(4)),b2=m4_pick([500,1000,2000,4000,10000]);p.R=R2;p.bits=b2;p.cap=R2[0]/b2;p.ans=(p.mode==='pure'?Math.exp(-1)/2:Math.exp(-1))*p.cap;
      p.text='<p>A <b>'+p.mode+' ALOHA</b> network has a data rate of <b>'+R2[1]+'</b>. What is the maximum number of <b>'+m4_c(b2)+'-bit</b> frames per second it can deliver successfully?</p>';p.fields=[{k:'n',label:'Frames/s',ph:'frames/s'}]}
    if(t==='boff'){p.d=m4_pick([300,600,900,1200,1500]);p.Tp=p.d/300;p.K=1+m4_rnd(4);p.N=Math.pow(2,p.K);p.ans=(p.N-1)*p.Tp;
      p.text='<p>ALOHA stations are at most <b>'+m4_c(p.d)+' km</b> apart and signals travel at <b>3 × 10⁸ m/s</b>. Backoff uses T<sub>B</sub> = R × T<sub>p</sub>. After <b>K = '+p.K+'</b> failed attempts, how many values can R take, and what is the longest possible T<sub>B</sub>?</p>';
      p.fields=[{k:'c',label:'Values of R',ph:'count'},{k:'m',label:'Longest T<sub>B</sub> (ms)',ph:'ms'}]}
    return p},
  working:function(p){var f=function(x,d){return m4_c(m4_fmt(x,d==null?3:d))};
    if(p.t==='vuln')return 'T<sub>fr</sub> = '+m4_c(p.bits)+' / '+p.R[1]+' = <b>'+f(p.Tfr*p.U.k)+' '+p.U.u+'</b><br>'+(p.mode==='pure'?'Pure: 2 × T<sub>fr</sub>':'Slotted: T<sub>fr</sub>')+' = <b>'+f(p.ans)+' '+p.U.u+'</b>';
    if(p.t==='thru')return 'T<sub>fr</sub> = '+p.bits+' / '+p.Rn+' = '+f(p.Tfr*1e3,4)+' ms<br>G = '+f(p.fps,2)+' × '+f(p.Tfr,6)+' s = <b>'+f(p.G)+'</b><br>S = '+(p.mode==='pure'?'G·e<sup>−2G</sup>':'G·e<sup>−G</sup>')+' = <b>'+p.S.toFixed(3)+'</b><br>Survive = S × frames offered = '+p.S.toFixed(4)+' × '+f(p.fps,0)+' = <b>'+f(p.surv,1)+' frames/s</b> (the slides\' method)';
    if(p.t==='max')return 'Capacity = '+p.R[1]+' / '+m4_c(p.bits)+' bits = '+f(p.cap,0)+' frames/s<br>'+(p.mode==='pure'?'Pure: S<sub>max</sub> = 0.184':'Slotted: S<sub>max</sub> = 0.368')+'<br>Max = '+(p.mode==='pure'?'0.184':'0.368')+' × '+f(p.cap,0)+' ≈ <b>'+f((p.mode==='pure'?0.184:0.368)*p.cap,0)+' frames/s</b>';
    return 'T<sub>p</sub> = '+m4_c(p.d)+' × 10³ / 3 × 10⁸ = <b>'+f(p.Tp)+' ms</b><br>R from 0 to 2<sup>'+p.K+'</sup> − 1 = '+(p.N-1)+': <b>'+p.N+' values</b><br>Longest T<sub>B</sub> = '+(p.N-1)+' × '+f(p.Tp)+' = <b>'+f(p.ans)+' ms</b>'},
  check:function(p,inp){var ok,m=[];
    if(p.t==='vuln'){var v=m4_num(inp.v);ok=m4_close(v,p.ans,p.ans*0.005+1e-9);
      if(!ok&&isFinite(v)){if(m4_close(v,p.mode==='pure'?p.ans/2:p.ans*2,p.ans*0.01))m.push('That\'s the '+(p.mode==='pure'?'slotted':'pure')+' value.');else if(m4_close(v,p.ans*1000,p.ans*5)||m4_close(v,p.ans/1000,p.ans*0.00001))m.push('Check the unit: the answer is in '+p.U.u+'.')}}
    else if(p.t==='thru'){var g=m4_num(inp.g),s=m4_num(inp.s),n=m4_num(inp.n),og=m4_close(g,p.G,0.01),os=m4_close(s,p.S,0.002),on=m4_close(n,p.surv,Math.max(1,p.surv*0.006,0.0006*p.fps))||m4_close(n,p.survStrict,Math.max(1,p.survStrict*0.006,0.0006/p.Tfr));ok=og&&os&&on;
      m.push(og?'G is right.':'Find G by multiplying the offered frames per second by T<sub>fr</sub>.');
      if(!os&&isFinite(s)){var other=m4_S(p.mode==='pure'?'slot':'pure',p.G);m.push(m4_close(s,other,0.002)?'S: you used the '+(p.mode==='pure'?'slotted':'pure')+' formula.':'S is off.')}else if(os)m.push('S is right.');
      if(!on)m.push('Frames that survive = S × frames offered per second, as on your slides.')}
    else if(p.t==='max'){var x=m4_num(inp.n);ok=m4_close(x,p.ans,Math.max(1.5,p.ans*0.006));
      if(!ok&&isFinite(x)){if(m4_close(x,p.cap,1))m.push('That\'s the raw capacity. Only S<sub>max</sub> of it gets through.');else if(m4_close(x,p.mode==='pure'?p.ans*2:p.ans/2,Math.max(1,p.ans*0.01)))m.push('That\'s the '+(p.mode==='pure'?'slotted':'pure')+' figure.')}}
    else{var c=m4_num(inp.c),mm=m4_num(inp.m),oc=c===p.N,om=m4_close(mm,p.ans,0.01);ok=oc&&om;
      if(!oc&&c===p.N-1)m.push('R runs from 0 to '+(p.N-1)+', which is '+p.N+' values, counting 0.');
      if(!om&&m4_close(mm,p.N*p.Tp,0.01))m.push('The largest R is 2<sup>K</sup> − 1, not 2<sup>K</sup>.')}
    return {ok:ok,html:m4_V(ok)+(m.length?m.join(' '):(ok?'':'Check your numbers, or press Show working.'))}}
};

/* ---------- drill: CSMA/CD ---------- */
var m4_DC={
  gen:function(){var t=m4_pick(['fmin','fmin','detect','who','who','scale','may','follow']),p={t:t},YN=['Yes','No'];
    if(t==='fmin'){p.R=m4_pick([[1e7,'10 Mbps'],[1e8,'100 Mbps'],[1e9,'1 Gbps']]);if(Math.random()<.5){p.Tp=m4_pick([2,5,10,12.8,20,25.6]);p.given='a maximum propagation time of <b>'+p.Tp+' µs</b>'}else{p.d=m4_pick([400,1000,2000,2500,5000]);p.Tp=p.d/200;p.given='a maximum distance of <b>'+m4_c(p.d)+' m</b> (signal speed 2 × 10⁸ m/s)'}
      p.bits=2*p.Tp*1e-6*p.R[0];p.text='<p>A CSMA/CD network runs at <b>'+p.R[1]+'</b> with '+p.given+'. What is the minimum frame size, in bits and in bytes?</p>';p.fields=[{k:'b',label:'Bits',ph:'bits'},{k:'y',label:'Bytes',ph:'bytes'}]}
    if(t==='detect'){p.Tp=m4_pick([2,3,4,5,10,25]);p.Tfr=+(p.Tp*(1.2+Math.random()*1.6)).toFixed(1);if(Math.abs(p.Tfr-2*p.Tp)<0.05)p.Tfr+=0.5;
      p.text='<p>In a CSMA/CD network T<sub>p</sub> = <b>'+p.Tp+' µs</b> and T<sub>fr</sub> = <b>'+p.Tfr+' µs</b>. Can every collision be detected? What is the smallest T<sub>fr</sub> that would guarantee it?</p>';p.fields=[{k:'y',label:'Always detected?',opts:YN},{k:'m',label:'Smallest T<sub>fr</sub> (µs)',ph:'µs'}]}
    if(t==='who'){p.Tp=m4_pick([10,20,25,30,50]);p.Tfr=Math.round(p.Tp*(1.2+Math.random()*1.3));p.tB=Math.random()<.8?m4_rnd(p.Tp):p.Tp+m4_rnd(p.Tfr);p.r=m4_cdCalc(p.Tp,p.Tfr,p.tB);
      p.text='<p>Two stations on a bus, T<sub>fr</sub> = <b>'+p.Tfr+' µs</b> and T<sub>p</sub> = <b>'+p.Tp+' µs</b>. A starts sending at 0 µs. B senses the channel at <b>'+p.tB+' µs</b> and sends if it is idle.</p>';
      p.fields=[{k:'c',label:'Do the frames collide?',opts:YN},{k:'a',label:'Does A detect a collision?',opts:YN},{k:'b',label:'Does B detect a collision?',opts:YN}]}
    if(t==='scale'){p.b0=512;p.R0=1e7;p.R=m4_pick([[1e8,'100 Mbps'],[1e9,'1 Gbps'],[1e10,'10 Gbps']]);p.ans=p.b0*p.R[0]/p.R0;
      p.text='<p>A <b>10-Mbps</b> CSMA/CD network needs a minimum frame of <b>512 bits</b>. Keeping the network size the same, what is the minimum frame at <b>'+p.R[1]+'</b>?</p>';p.fields=[{k:'b',label:'Bits',ph:'bits'}]}
    if(t==='may'){p.d=m4_pick([1000,2000,3000,4000]);p.Tp=p.d/200;do{p.x=1+m4_rnd(2*p.Tp)}while(p.x===p.Tp);
      p.text='<p>A and B are on a CSMA/CD bus <b>'+m4_c(p.d)+' m</b> apart, signal speed <b>2 × 10⁸ m/s</b>. A starts a long frame at t<sub>1</sub>. B has a frame ready at <b>t<sub>1</sub> + '+p.x+' µs</b>.</p>';p.fields=[{k:'m',label:'May B send then?',opts:YN},{k:'c',label:'Will there be a collision?',opts:YN}]}
    if(t==='follow'){p.Tp=m4_pick([2,3,5,8,10]);p.Tfr=m4_pick([4,6,10,12,20,25]);
      p.text='<p>Propagation delay T<sub>p</sub> = <b>'+p.Tp+' µs</b>, frame transmission time T<sub>fr</sub> = <b>'+p.Tfr+' µs</b>.</p>';p.fields=[{k:'a',label:'First bit arrives after (µs)',ph:'µs'},{k:'b',label:'Last bit, after the first (µs)',ph:'µs'},{k:'c',label:'Medium busy in total (µs)',ph:'µs'}]}
    return p},
  working:function(p){var f=function(x){return m4_c(m4_fmt(x,3))};
    if(p.t==='fmin')return (p.d?'T<sub>p</sub> = '+m4_c(p.d)+' / 2 × 10⁸ = '+f(p.Tp)+' µs<br>':'')+'T<sub>fr</sub> ≥ 2 × '+f(p.Tp)+' = '+f(2*p.Tp)+' µs<br>F<sub>min</sub> = '+p.R[1]+' × '+f(2*p.Tp)+' µs = <b>'+f(p.bits)+' bits</b> = <b>'+f(p.bits/8)+' bytes</b>';
    if(p.t==='detect'){var ok=p.Tfr>=2*p.Tp;return 'Every collision is detected only if T<sub>fr</sub> ≥ 2 × T<sub>p</sub> = <b>'+f(2*p.Tp)+' µs</b>. Here T<sub>fr</sub> = '+p.Tfr+' µs, so <b>'+(ok?'yes':'no')+'</b>'+(ok?'.':': a collision near the far end can return after the sender has finished.')}
    if(p.t==='who'){var r=p.r;if(!r.collide)return 'A\'s first bit reaches B at '+p.Tp+' µs. At '+p.tB+' µs B senses <b>busy</b>, waits until A\'s last bit passes ('+(p.Tp+p.Tfr)+' µs), so <b>no collision</b> and nothing to detect.';
      return 'At '+p.tB+' µs A\'s first bit hasn\'t reached B (arrives at '+p.Tp+'), so B sends: <b>collision</b>.<br>A hears B at '+p.tB+' + '+p.Tp+' = '+r.aHear+' µs; A sends until '+p.Tfr+': A <b>'+(r.aDet?'detects':'misses it')+'</b>.<br>B hears A at '+p.Tp+' µs; B sends until '+(p.tB+p.Tfr)+': B <b>'+(r.bDet?'detects':'misses it')+'</b>.'}
    if(p.t==='scale')return 'Same size, same T<sub>p</sub>, so the frame must still last 51.2 µs. Bits scale with the rate: 512 × '+m4_c(p.R[0]/1e7)+' = <b>'+m4_c(p.ans)+' bits</b>.';
    if(p.t==='may')return 'T<sub>p</sub> = '+m4_c(p.d)+' / 2 × 10⁸ = <b>'+p.Tp+' µs</b>. '+(p.x<p.Tp?'At +'+p.x+' µs A\'s first bit hasn\'t arrived, so B senses idle and <b>may send</b>, and a <b>collision</b> follows.':'At +'+p.x+' µs A\'s signal is already at B, so the channel is busy: B <b>may not send</b>, and there is no collision.');
    return 'The first bit arrives after T<sub>p</sub> = <b>'+p.Tp+' µs</b>.<br>The last bit leaves T<sub>fr</sub> after the first and travels the same way, so it arrives <b>'+p.Tfr+' µs</b> after the first.<br>The medium is busy for T<sub>fr</sub> + T<sub>p</sub> = <b>'+(p.Tfr+p.Tp)+' µs</b>.'},
  check:function(p,inp){var ok,m=[],yn=function(v){return v==='Yes'?true:v==='No'?false:null};
    if(p.t==='fmin'){var b=m4_num(inp.b),y=m4_num(inp.y),ob=m4_close(b,p.bits,0.5),oy=m4_close(y,p.bits/8,0.02)||y===Math.ceil(p.bits/8);ok=ob&&oy;
      if(!ob&&m4_close(b,p.bits/2,0.5))m.push('Your bit count is half the answer: you used one trip instead of the round trip, 2 × T<sub>p</sub>.');if(!oy&&m4_close(y,p.bits*8,1))m.push('To get bytes, divide the bits by 8, do not multiply.')}
    else if(p.t==='detect'){var a=yn(inp.y),mm=m4_num(inp.m);ok=a===(p.Tfr>=2*p.Tp)&&m4_close(mm,2*p.Tp,0.01);if(!m4_close(mm,2*p.Tp,0.01)&&m4_close(mm,p.Tp,0.01))m.push('The frame must cover the round trip, 2 × T<sub>p</sub>.')}
    else if(p.t==='who'){var r=p.r,tc=r.collide,ta=!!(r.collide&&r.aDet),tb=!!(r.collide&&r.bDet);ok=yn(inp.c)===tc&&yn(inp.a)===ta&&yn(inp.b)===tb;
      if(yn(inp.c)===false&&tc)m.push('B senses before A\'s first bit arrives, so it hears idle.')}
    else if(p.t==='scale'){var x=m4_num(inp.b);ok=m4_close(x,p.ans,0.5);if(!ok&&x<512)m.push('Faster means each bit is shorter, so you need <b>more</b> bits to fill the same round trip.')}
    else if(p.t==='may'){ok=yn(inp.m)===(p.x<p.Tp)&&yn(inp.c)===(p.x<p.Tp)}
    else{var A=m4_num(inp.a),B=m4_num(inp.b),C=m4_num(inp.c);ok=m4_close(A,p.Tp,0.01)&&m4_close(B,p.Tfr,0.01)&&m4_close(C,p.Tfr+p.Tp,0.01);
      if(m4_close(B,p.Tfr+p.Tp,0.01))m.push('The last bit arrives T<sub>fr</sub> + T<sub>p</sub> after the start, which is T<sub>fr</sub> after the first bit.')}
    return {ok:ok,html:m4_V(ok)+(m.length?m.join(' '):(ok?'':'Check your numbers, or press Show working.'))}}
};

/* ---------- module 4 models: shared pieces ---------- */
function m4_css(){if(document.getElementById('m4-css'))return;var st=document.createElement('style');st.id='m4-css';
  st.textContent='.m4-w .m4-wl{font:500 15px/1.5 var(--f-ui);color:var(--muted);margin:0 0 10px}'+
  '.m4-w input[type=range]{min-height:44px}'+
  '.m4-sl{display:flex;flex-wrap:wrap;align-items:center;gap:0 12px;margin-top:6px;font-family:var(--f-ui)}'+
  '.m4-sl>span{min-width:220px;font:600 15px/1.35 var(--f-ui);color:var(--ink)}.m4-sl>input{flex:1;min-width:170px}.m4-sl b{font-variant-numeric:tabular-nums}'+
  '.m4-read{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}'+
  '.m4-read>div{background:var(--soft);border-radius:var(--r);padding:8px 12px;font:500 14px/1.35 var(--f-ui);color:var(--muted)}'+
  '.m4-read b{display:block;margin-top:2px;font:700 18px/1.3 var(--f-ui);color:var(--ink);font-variant-numeric:tabular-nums}'+
  '.m4-w svg .m4-dr{cursor:grab;touch-action:none}.m4-w svg .m4-dr:focus{outline:none}.m4-w svg .m4-dr:focus-visible .m4-fr{stroke-width:4}'+
  '.m4-w .dg svg{max-width:640px}'+
  '.m4-grp{display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:10px}.m4-grp>div{display:flex;flex-wrap:wrap;gap:6px;align-items:center}'+
  '.m4-grp .k{width:100%;font:600 13px/1.3 var(--f-ui);color:var(--muted)}'+
  '.m4-grp button{min-height:44px;padding:6px 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 15px/1.2 var(--f-ui);cursor:pointer}'+
  '.m4-grp button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft)}'+
  '.m4-units{display:flex;flex-wrap:wrap;gap:18px;margin-top:12px}.m4-units figure{margin:0}'+
  '.m4-units .g{display:grid;grid-template-columns:repeat(10,13px);gap:3px}.m4-units i{display:block;width:13px;height:13px;border-radius:3px;background:var(--soft);border:1px solid var(--line)}'+
  '.m4-units i.ok{background:var(--good);border-color:var(--good)}.m4-units figcaption{font:500 14px/1.4 var(--f-ui);color:var(--muted);margin-top:6px;max-width:172px}'+
  '.m4-list{display:flex;flex-direction:column;gap:4px;margin-top:10px}'+
  '.m4-list button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:44px;padding:6px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:500 15px/1.3 var(--f-ui);cursor:pointer;text-align:left}'+
  '.m4-list button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft)}.m4-list b{font-variant-numeric:tabular-nums}.m4-list i{font-style:normal;color:var(--muted);font-size:13px}'+
  '@media (max-width:520px){.m4-sl>span{min-width:0;width:100%}}';
  document.head.appendChild(st)}
function m4_sl(k,label,min,max,step,val,unit){return '<label class="m4-sl"><span>'+label+' <b data-v="'+k+'"></b>'+(unit||'')+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" data-i="'+k+'"></label>'}
function m4_narrow(host){return (host.clientWidth||600)<520}
function m4_press(list,fn){[].forEach.call(list,function(b){b.setAttribute('aria-pressed',fn(b)?'true':'false')})}
function m4_svgX(svg,cx){var m=svg&&svg.getScreenCTM&&svg.getScreenCTM();if(!m)return null;var p=svg.createSVGPoint();p.x=cx;p.y=0;return p.matrixTransform(m.inverse()).x}
/* drag along x for elements with data-dr="key" (re-rendered on every move): onMove(key, svgX, isStart), onKey(key, ±1) */
function m4_drag(host,onMove,onKey){var cur=null;
  host.addEventListener('pointerdown',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-dr]'):null;if(!t||!host.contains(t))return;
    cur={k:t.getAttribute('data-dr'),id:e.pointerId};try{host.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();var x=m4_svgX(t.ownerSVGElement,e.clientX);if(x!=null)onMove(cur.k,x,true)});
  host.addEventListener('pointermove',function(e){if(!cur||e.pointerId!==cur.id)return;var el=host.querySelector('[data-dr="'+cur.k+'"]'),x=m4_svgX(el&&el.ownerSVGElement,e.clientX);if(x!=null)onMove(cur.k,x,false)});
  function end(e){if(cur&&e.pointerId===cur.id)cur=null}
  host.addEventListener('pointerup',end);host.addEventListener('pointercancel',end);
  host.addEventListener('keydown',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-dr]'):null;if(!t)return;
    var d=(e.key==='ArrowLeft'||e.key==='ArrowDown')?-1:(e.key==='ArrowRight'||e.key==='ArrowUp')?1:0;if(!d)return;e.preventDefault();e.stopPropagation();var k=t.getAttribute('data-dr');onKey(k,d);var n=host.querySelector('[data-dr="'+k+'"]');if(n)n.focus()})}
function m4_ttxt(u,unit){unit=unit||'T<tspan baseline-shift="sub" style="font-size:10px">fr</tspan>';if(Math.abs(u)<1e-9)return 't';return 't '+(u<0?'−':'+')+' '+(Math.abs(Math.abs(u)-1)<1e-9?'':m4_fmt(Math.abs(u),2))+unit}
function m4_thtml(u){if(Math.abs(u)<1e-9)return 't';return 't '+(u<0?'−':'+')+' '+(Math.abs(Math.abs(u)-1)<1e-9?'':m4_fmt(Math.abs(u),2)+' ')+'T<sub>fr</sub>'}

/* ---------- slide 3: two talkers on one cable ---------- */
function m4_collModel(host){m4_css();host.classList.add('m4-w');
  var A=[1,0,1,1,0,0,1,0],B=[0,0,1,0,1,1,0,1],on={a:1,b:1},N=18;
  host.innerHTML='<p class="m4-wl">Each bit is a voltage on the cable: up for a 1, down for a 0. When two stations talk at once, the cable simply adds their voltages. The bottom row is all the receiver gets.</p>'+
    '<div class="ctl" style="margin-top:0"><span class="lbl">Who is talking?</span><button data-t="a">Station A</button><button data-t="b">Station B</button></div>'+
    m4_sl('o','B starts',0,10,1,0,' bit times after A')+'<div class="dg" data-o style="margin-top:6px"></div><p class="note" data-n></p>';
  var oi=host.querySelector('[data-i=o]');
  function lev(arr,st,t){var j=t-st;return j>=0&&j<8?(arr[j]?1:-1):0}
  function draw(){var off=+oi.value,x0=98,cw=19,xe=x0+N*cw,s='<svg data-mw="1" viewBox="0 0 450 262" style="max-width:560px" role="img" aria-label="Voltages of A, B and their sum on the cable"><g font-size="14">';
    host.querySelector('[data-v=o]').textContent=off;m4_press(host.querySelectorAll('[data-t]'),function(b){return on[b.dataset.t]});
    var fa=function(t){return on.a?lev(A,0,t):0},fb=function(t){return on.b?lev(B,off,t):0},fw=function(t){return fa(t)+fb(t)};
    function wave(yc,h,f){var p=[];for(var t=0;t<N;t++){var y=(yc-f(t)*h).toFixed(1);p.push((x0+t*cw)+','+y,(x0+(t+1)*cw)+','+y)}return p.join(' ')}
    for(var t=0;t<=N;t++)s+='<line x1="'+(x0+t*cw)+'" y1="12" x2="'+(x0+t*cw)+'" y2="236" style="stroke:var(--line)"/>';
    [['A sends',32,fa,'var(--accent)',14],['B sends',92,fb,'var(--amber)',14],['Cable',170,fw,'var(--ink)',12]].forEach(function(r){
      s+='<text x="2" y="'+(r[1]+5)+'" style="font-weight:600">'+r[0]+'</text><line x1="'+x0+'" y1="'+r[1]+'" x2="'+xe+'" y2="'+r[1]+'" style="stroke:var(--muted);stroke-dasharray:2 4"/><polyline points="'+wave(r[1],r[4],r[2])+'" style="fill:none;stroke:'+r[3]+';stroke-width:2.5"/>'});
    s+='<text x="2" y="190" style="font-size:12px;fill:var(--muted)">A + B</text><text x="'+(x0-4)+'" y="'+(170-24+4)+'" text-anchor="end" style="font-size:11px;fill:var(--muted)">+2</text><text x="'+(x0-4)+'" y="'+(170+24+4)+'" text-anchor="end" style="font-size:11px;fill:var(--muted)">−2</text>';
    var k=0;for(t=0;t<N;t++){var a=fa(t),b=fb(t),cx=x0+t*cw+cw/2;
      if(a)s+='<text x="'+cx+'" y="62" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+(a>0?1:0)+'</text>';
      if(b)s+='<text x="'+cx+'" y="122" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+(b>0?1:0)+'</text>';
      if(a&&b){k++;s+='<rect x="'+(x0+t*cw+1)+'" y="210" width="'+(cw-2)+'" height="24" rx="3" style="fill:var(--bad-soft);stroke:var(--bad)"/><text x="'+cx+'" y="227" text-anchor="middle" style="font-weight:700;fill:var(--bad)">?</text>'}
      else if(a||b)s+='<text x="'+cx+'" y="227" text-anchor="middle" style="font-weight:700">'+((a||b)>0?1:0)+'</text>'}
    s+='<text x="2" y="227" style="font-weight:600">Receiver</text><text x="'+xe+'" y="254" text-anchor="end" style="font-size:12px;fill:var(--muted)">time, in bit times →</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var t2;if(on.a&&on.b){t2=k>0?'B starts '+off+' bit time'+(off===1?'':'s')+' after A, so <b>'+k+' of the 8 bit times overlap</b>. There the cable carries A + B: 0 where the bits differ, +2 or −2 where they agree. The receiver can\'t pull A\'s bits or B\'s bits out of that sum, so <b>both frames are lost</b>: a collision.'+(k===1?' One bit of overlap is enough.':''):'B waits until A has finished. The two frames never share the cable, so the receiver reads <b>both frames cleanly</b>. Keeping talkers apart like this is the whole job of a multiple-access protocol.'}
    else if(on.a||on.b)t2='Only '+(on.a?'A':'B')+' talks. The cable carries exactly its voltages, so the receiver reads all 8 bits cleanly.';
    else t2='Nobody talks. The cable is idle.';
    host.querySelector('[data-n]').innerHTML=t2}
  host.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){on[b.dataset.t]=on[b.dataset.t]?0:1;draw()}});oi.oninput=draw;draw();
}

/* ---------- slide 4: the slide's taxonomy tree, each leaf shows how its family shares a channel ---------- */
var m4_FAMS=[['Random-access','protocols',['ALOHA','CSMA','CSMA/CD','CSMA/CA']],['Controlled-access','protocols',['Reservation','Polling','Token passing']],['Channelization','protocols',['FDMA','TDMA','CDMA']]];
var m4_LEAF={
  'ALOHA':{f:[[0,0.4,2.4,1],[1,1.9,3.9,1],[2,5,7],[0,7.6,9.6]],m:[[2.15,-1,'collision']],t:'<b>ALOHA</b>: send whenever you have a frame. S1 and S2 overlap, so both frames are lost and have to be sent again later.'},
  'CSMA':{f:[[0,0.4,2.4],[1,2.5,4.5],[2,6,8,1],[0,6.1,8.1,1]],w:[[1,1,2.4]],m:[[1.7,1,'waits'],[7,-1,'collision']],t:'<b>CSMA</b>: listen first. S2 hears S1 and waits instead of colliding. S3 and S1 start almost together, before either signal has reached the other, so they still collide.'},
  'CSMA/CD':{f:[[1,0.6,1.3,1],[2,0.7,1.3,1],[2,3,5],[1,5.6,7.6]],m:[[1,-1,'detect, stop, jam'],[4,-1,'back off, resend']],t:'<b>CSMA/CD</b>: keep listening while you send. S2 and S3 detect their collision early, stop, send a short jam signal, back off for a random time and try again.'},
  'CSMA/CA':{f:[[0,1.3,3.3],[1,4.5,6.5],[2,7.7,9.7]],w:[[0,0.2,1.3],[1,3.4,4.5],[2,6.6,7.7]],m:[[0.75,0,'IFS + wait']],t:'<b>CSMA/CA</b>: wireless stations can\'t hear a collision, so each one waits an interframe space and a random number of slots before sending, to avoid one. Chapter 4 has the details.'},
  'Reservation':{f:[[0,1,3],[2,3,5],[1,6,8]],r:[[0,1,[0,2]],[5,6,[1]]],m:[[0.5,-1,'reserve'],[5.5,-1,'reserve']],t:'<b>Reservation</b>: a short reservation interval comes first. Each station that wants to send marks its own mini-slot, then they send in that order. No collisions.'},
  'Polling':{f:[[0,0.6,2.6],[2,4,6],[0,6.6,8.6]],p:[[0.25,0],[2.85,1],[3.65,2],[6.25,0]],m:[[3.1,1,'nothing']],t:'<b>Polling</b>: a primary station asks each station in turn. Only the station being polled may send. S2 had nothing to send this time.'},
  'Token passing':{f:[[0,0.5,2.5],[2,3.4,5.4],[0,6.2,8.2]],k:[[0.25,0],[2.75,1],[3.1,2],[5.9,0]],t:'<b>Token passing</b>: a token travels from station to station. Only the station holding the token may send, then it passes the token on.'},
  'FDMA':{band:1,f:[[0,0,10],[1,0,10],[2,0,10]],t:'<b>FDMA</b>: the band is split into three frequency bands. Each station owns one band and uses it all the time, all three at once.'},
  'TDMA':{f:[[0,0,1],[1,1,2],[2,2,3],[0,3,4],[1,4,5],[2,5,6],[0,6,7],[1,7,8],[2,8,9],[0,9,10]],t:'<b>TDMA</b>: time is split into slots that repeat. Each station owns one slot in every round, even when it has nothing to send.'},
  'CDMA':{cdma:1,t:'<b>CDMA</b>: everyone sends at the same time over the whole band. Each station multiplies its data by its own code, and the receiver uses that code to pull one station out of the sum.'}};
function m4_taxTree(sel){var fi=-1;m4_FAMS.forEach(function(f,i){if(f[2].indexOf(sel)>=0)fi=i});
  var s='<svg data-mw="1" viewBox="0 0 600 206" role="img" aria-label="Taxonomy of multiple-access protocols"><g font-size="14">';
  s+='<rect class="bx" x="225" y="4" width="150" height="44" rx="4"/><text x="300" y="22" text-anchor="middle">Multiple-access</text><text x="300" y="40" text-anchor="middle">protocols</text>';
  s+='<line class="ln" x1="300" y1="48" x2="300" y2="58"/><line class="ln" x1="100" y1="58" x2="500" y2="58"/>';
  m4_FAMS.forEach(function(f,i){var cx=100+i*200,x=cx-75;s+='<line class="ln" x1="'+cx+'" y1="58" x2="'+cx+'" y2="66"/><rect class="'+(i===fi?'hl':'bx')+'" x="'+x+'" y="66" width="150" height="44" rx="4"/><text x="'+cx+'" y="84" text-anchor="middle">'+f[0]+'</text><text x="'+cx+'" y="102" text-anchor="middle">'+f[1]+'</text>';
    s+='<line class="ln" x1="'+(x+12)+'" y1="110" x2="'+(x+12)+'" y2="'+(126+(f[2].length-1)*20)+'"/>';
    f[2].forEach(function(l,j){var y=126+j*20,on=l===sel;s+='<g data-lf="'+l+'" style="cursor:pointer"><rect x="'+(x+4)+'" y="'+(y-12)+'" width="142" height="20" style="fill:transparent"/><line class="ln" x1="'+(x+12)+'" y1="'+y+'" x2="'+(x+22)+'" y2="'+y+'"/><text x="'+(x+27)+'" y="'+(y+5)+'" style="fill:var(--accent);'+(on?'font-weight:800;text-decoration:underline':'font-weight:600')+'">'+l+'</text></g>'})});
  return s+'</g></svg>'}
function m4_taxChannel(lf,nar){var L=m4_LEAF[lf],W=nar?400:520,x0=nar?44:78,xe=W-12,sc=(xe-x0)/10,X=function(t){return x0+t*sc},LY=[24,58,92],LH=30,cls=['accent','amber','ink'],nm=['S1','S2','S3'];
  var s='<svg data-mw="1" viewBox="0 0 '+W+' 150" role="img" aria-label="How three stations share one channel"><g font-size="14">';
  s+='<rect x="'+x0+'" y="20" width="'+(xe-x0)+'" height="106" style="fill:none;stroke:var(--line)"/>';
  LY.forEach(function(y,i){s+='<text x="'+(x0-8)+'" y="'+(y+LH/2+5)+'" text-anchor="end" style="font-weight:600">'+(L.band?'band '+(i+1):nm[i])+'</text>'});
  function st(i,bad){return bad?'fill:var(--bad-soft);stroke:var(--bad)':i===2?'fill:var(--soft);stroke:var(--ink)':'fill:var(--'+cls[i]+'-soft);stroke:var(--'+cls[i]+')'}
  if(L.cdma){[0,1,2].forEach(function(i){s+='<rect x="'+(X(0)+i*3)+'" y="'+(22+i*3)+'" width="'+(xe-x0-8)+'" height="96" rx="4" style="'+st(i)+';opacity:.55"/>'});
    s+='<text x="'+X(5)+'" y="66" text-anchor="middle" style="font-weight:700">S1 + S2 + S3, all at once, whole band</text><text x="'+X(5)+'" y="88" text-anchor="middle" style="font-size:13px">kept apart by codes c1, c2, c3</text>'}
  (L.w||[]).forEach(function(w){s+='<rect x="'+X(w[1])+'" y="'+(LY[w[0]]+6)+'" width="'+(X(w[2])-X(w[1]))+'" height="'+(LH-12)+'" style="fill:none;stroke:var(--muted);stroke-dasharray:3 3"/>'});
  (L.r||[]).forEach(function(r){var w=(X(r[1])-X(r[0]))/3;s+='<rect x="'+X(r[0])+'" y="20" width="'+(X(r[1])-X(r[0]))+'" height="106" style="fill:var(--soft);opacity:.8"/>';[0,1,2].forEach(function(i){s+='<rect x="'+(X(r[0])+i*w+2)+'" y="'+(LY[i]+8)+'" width="'+(w-4)+'" height="'+(LH-16)+'" style="'+(r[2].indexOf(i)>=0?st(i):'fill:none;stroke:var(--muted)')+'"/>'})});
  (L.f||[]).forEach(function(f){s+='<rect x="'+(X(f[1])+1)+'" y="'+(LY[f[0]]+2)+'" width="'+Math.max(2,X(f[2])-X(f[1])-2)+'" height="'+(LH-4)+'" rx="4" style="'+st(f[0],f[3])+'"/>'+((X(f[2])-X(f[1]))>30?'<text x="'+((X(f[1])+X(f[2]))/2)+'" y="'+(LY[f[0]]+LH/2+5)+'" text-anchor="middle" style="font-size:13px;font-weight:600'+(f[3]?';fill:var(--bad)':'')+'">'+nm[f[0]]+'</text>':'')});
  (L.p||[]).forEach(function(p){var y=LY[p[1]]+LH/2;s+='<polygon points="'+X(p[0])+','+(y-9)+' '+(X(p[0])+7)+','+y+' '+X(p[0])+','+(y+9)+' '+(X(p[0])-7)+','+y+'" style="fill:var(--ink)"/>'});
  (L.k||[]).forEach(function(k){var y=LY[k[1]]+LH/2;s+='<circle cx="'+X(k[0])+'" cy="'+y+'" r="9" style="fill:var(--ink)"/><text x="'+X(k[0])+'" y="'+(y+4)+'" text-anchor="middle" style="font-size:11px;font-weight:800;fill:var(--card)">T</text>'});
  (L.m||[]).forEach(function(m){var y=m[1]<0?15:LY[m[1]]+LH/2+5;s+='<text x="'+X(m[0])+'" y="'+y+'" text-anchor="middle" style="font-size:12px;font-weight:600;fill:'+(/collision|detect/.test(m[2])?'var(--bad)':'var(--muted)')+'">'+m[2]+'</text>'});
  var leg=L.p?'◆ = poll from the primary':L.k?'T = the token':L.r?'grey = reservation, one mini-slot each':L.w?'dashed = waiting':'';
  s+='<text x="'+x0+'" y="144" style="font-size:12px;fill:var(--muted)">time →</text>'+(leg?'<text x="'+xe+'" y="144" text-anchor="end" style="font-size:12px;fill:var(--muted)">'+leg+'</text>':'');
  return s+'</g></svg>'}
function m4_taxModel(host){m4_css();host.classList.add('m4-w');var sel='ALOHA';
  host.innerHTML='<div class="dg" data-tree></div><div class="m4-grp">'+m4_FAMS.map(function(f){return '<div><span class="k">'+f[0]+' '+f[1]+'</span>'+f[2].map(function(l){return '<button data-l="'+l+'">'+l+'</button>'}).join('')+'</div>'}).join('')+'</div>'+
    '<p class="m4-wl" style="margin-top:14px">One channel, three stations, ten units of time. Here is how the protocol you picked shares it.</p><div class="dg" data-ch></div><p class="note" data-n></p>';
  function draw(){host.querySelector('[data-tree]').innerHTML=m4_taxTree(sel);host.querySelector('[data-ch]').innerHTML=m4_taxChannel(sel,m4_narrow(host));
    m4_press(host.querySelectorAll('[data-l]'),function(b){return b.dataset.l===sel});
    var fi=0;m4_FAMS.forEach(function(f,i){if(f[2].indexOf(sel)>=0)fi=i});
    host.querySelector('[data-n]').innerHTML=m4_LEAF[sel].t+' <span class="muted">'+['Random access: stations compete, and collisions are possible.','Controlled access: stations take turns, so nobody collides.','Channelization: the channel itself is split, so nobody collides.'][fi]+'</span>';
    host.querySelectorAll('[data-lf]').forEach(function(g){g.onclick=function(){sel=g.getAttribute('data-lf');draw()}})}
  host.querySelectorAll('[data-l]').forEach(function(b){b.onclick=function(){sel=b.dataset.l;draw()}});draw();
}

/* ---------- slides 8 and 13: the slide's 4-station, 8-frame figure, frames draggable ---------- */
function m4_figModel(host,kind){m4_css();host.classList.add('m4-w');
  var pure=kind==='pure',span=pure?6.8:6,fr;
  function reset(){fr=[];if(pure)m4_PF.forEach(function(r,i){r.forEach(function(f){fr.push({st:i,a:f[0]})})});else m4_SF.forEach(function(r,i){r.forEach(function(sl){fr.push({st:i,a:sl})})})}
  reset();
  host.innerHTML='<p class="m4-wl">This is the figure from your slide. Drag any frame along its row (or tap it and use the arrow keys). '+(pure?'Green frames get through, red ones are destroyed, and the grey bands are the collision durations.':'A frame can only start at a slot boundary, so it snaps into whole slots. Green frames get through, red ones are destroyed.')+'</p><div class="dg" data-o></div><p class="note" data-n></p><div class="ctl"><button data-rs>Back to the slide\'s figure</button></div>';
  var grab=0;
  function geo(){var nar=m4_narrow(host),W=nar?440:620,x0=nar?40:100,top=pure?8:40,sc=(W-x0-14)/span;return {nar:nar,W:W,x0:x0,top:top,sc:sc,rows:[0,1,2,3].map(function(i){return top+20+i*42}),ax:top+178}}
  function dead(f){return fr.some(function(g){return g!==f&&g.a<f.a+1-1e-9&&f.a<g.a+1-1e-9})}
  function draw(){var G=geo(),X=function(t){return G.x0+t*G.sc},H=G.ax+(pure?46:30),s='<svg data-mw="1" viewBox="0 0 '+G.W+' '+H+'" role="img" aria-label="'+(pure?'Pure':'Slotted')+' ALOHA: four stations, eight frames"><g font-size="14">';
    var srt=fr.slice().sort(function(p,q){return p.a-q.a}),cl=[],c=null;srt.forEach(function(f){if(c&&f.a<c.b-1e-9){c.b=Math.max(c.b,f.a+1);c.n++}else{c={a:f.a,b:f.a+1,n:1};cl.push(c)}});
    cl.filter(function(c){return c.n>1}).forEach(function(c){s+='<rect x="'+X(c.a)+'" y="'+(G.top+2)+'" width="'+(X(c.b)-X(c.a))+'" height="'+(G.ax-G.top-4)+'" style="fill:var(--muted);opacity:.2"/>';
      var cx=(X(c.a)+X(c.b))/2;if(pure)s+='<text x="'+cx+'" y="'+(G.ax+20)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">Collision</text><text x="'+cx+'" y="'+(G.ax+35)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">duration</text>';
      else s+='<text x="'+cx+'" y="'+(G.top-22)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">Collision</text><text x="'+cx+'" y="'+(G.top-8)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">duration</text>'});
    if(!pure){for(var j=0;j<=6;j++)s+='<line x1="'+X(j)+'" y1="'+G.top+'" x2="'+X(j)+'" y2="'+G.ax+'" style="stroke:var(--muted);stroke-dasharray:4 4"/>';
      for(j=0;j<6;j++)s+='<text x="'+X(j+0.5)+'" y="'+(G.ax+20)+'" text-anchor="middle" style="font-size:13px;fill:var(--accent);font-weight:700">Slot '+(j+1)+'</text>'}
    G.rows.forEach(function(y,i){s+='<text x="4" y="'+(y+5)+'" style="font-weight:600">'+(G.nar?'S'+(i+1):'Station '+(i+1))+'</text><line x1="'+G.x0+'" y1="'+(y+16)+'" x2="'+(G.W-6)+'" y2="'+(y+16)+'" style="stroke:var(--line)"/>'});
    s+='<line class="ln" x1="'+G.x0+'" y1="'+G.ax+'" x2="'+(G.W-6)+'" y2="'+G.ax+'"/>'+(pure?'<text x="'+(G.W-6)+'" y="'+(G.ax-6)+'" text-anchor="end" style="font-size:13px;fill:var(--accent);font-weight:700">Time →</text>':'');
    var ok=0;fr.forEach(function(f,i){var d=dead(f),y=G.rows[f.st];if(!d)ok++;
      s+='<g class="m4-dr" data-dr="'+i+'" tabindex="0" role="slider" aria-label="Station '+(f.st+1)+' frame" aria-valuenow="'+m4_fmt(f.a,2)+'" aria-valuetext="'+(d?'destroyed':'gets through')+'"><rect x="'+X(f.a)+'" y="'+(y-20)+'" width="'+G.sc+'" height="40" style="fill:transparent"/><rect class="m4-fr" x="'+(X(f.a)+1)+'" y="'+(y-11)+'" width="'+(G.sc-2)+'" height="22" rx="3" style="'+(d?'fill:var(--bad-soft);stroke:var(--bad)':'fill:var(--good-soft);stroke:var(--good)')+';stroke-width:2"/><text x="'+X(f.a+0.5)+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:12px;font-weight:700;fill:'+(d?'var(--bad)':'var(--good)')+'">'+(d?'lost':'OK')+'</text></g>'});
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var home=true;(function(){var r=fr.map(function(f){return f.a}),o=[];if(pure)m4_PF.forEach(function(x){x.forEach(function(f){o.push(f[0])})});else m4_SF.forEach(function(x){x.forEach(function(v){o.push(v)})});home=r.every(function(v,i){return Math.abs(v-o[i])<1e-9})})();
    host.querySelector('[data-n]').innerHTML='<b>'+ok+' of 8</b> frames get through. '+(home?(pure?'On the slide only Station 1\'s first frame and Station 3\'s last frame are clear of everything. Each of the other six overlaps another frame, sometimes by a sliver, and every overlap destroys <b>both</b> frames.':'On the slide slot 2 holds Stations 2 and 3, and slot 3 holds Stations 1 and 4: those four frames die. The other four have a slot to themselves, twice as many survivors as pure ALOHA.'):(pure?'Any overlap at all, even a sliver, destroys both frames. Try to rescue a frame by pulling it clear of its neighbours.':'Two frames either share a whole slot or don\'t touch at all. A frame alone in its slot always gets through.'))}
  m4_drag(host,function(k,x,start){var G=geo(),t=(x-G.x0)/G.sc,f=fr[+k];if(start)grab=Math.max(0,Math.min(1,t-f.a));var a=t-(start?grab:grab);
      f.a=pure?Math.max(0,Math.min(span-1,Math.round(a*20)/20)):Math.max(0,Math.min(5,Math.floor(t)));draw()},
    function(k,d){var f=fr[+k];f.a=pure?Math.max(0,Math.min(span-1,Math.round((f.a+d*0.1)*20)/20)):Math.max(0,Math.min(5,f.a+d));draw()});
  host.querySelector('[data-rs]').onclick=function(){reset();draw()};draw();
  if(window.ResizeObserver){var lw=m4_narrow(host);new ResizeObserver(function(){if(m4_narrow(host)!==lw){lw=m4_narrow(host);draw()}}).observe(host)}
}

/* ---------- slide 10: backoff example (600 km, K = 2), with two stations picking R ---------- */
function m4_backoffModel(host){m4_css();host.classList.add('m4-w');var pick=null;
  host.innerHTML='<p class="m4-wl">Every dot on the line is a wait T<sub>B</sub> the station might pick. Raise K and watch the choices double. Then let two stations that just collided pick, and see how often they pick the same wait and collide again.</p>'+
    m4_sl('d','Farthest stations apart:',150,1500,150,600,' km')+m4_sl('K','Failed attempts K =',0,6,1,2,'')+
    '<div class="m4-read" data-r></div><div class="dg" data-o style="margin-top:8px"></div><div class="ctl"><button data-pk>Two stations pick R</button></div><p class="note" data-n></p>';
  var g=function(k){return host.querySelector('[data-i='+k+']')};
  function draw(){var d=+g('d').value,K=+g('K').value,N=Math.pow(2,K),Tp=d*1e3/3e8*1e3,top=Math.max(7,N-1),nar=m4_narrow(host),W=nar?400:600,x0=28,xe=W-28,X=function(r){return x0+r/top*(xe-x0)};
    host.querySelector('[data-v=d]').textContent=m4_c(d);host.querySelector('[data-v=K]').textContent=K;
    var vals=[];for(var r=0;r<N;r++)vals.push(m4_fmt(r*Tp,3));
    host.querySelector('[data-r]').innerHTML='<div>T<sub>p</sub> = '+m4_c(d)+' km ÷ 3 × 10⁸ m/s<b>'+m4_fmt(Tp,3)+' ms</b></div><div>R from 0 to 2<sup>'+K+'</sup> − 1<b>'+(N<=8?'{'+Array.apply(null,Array(N)).map(function(_,r){return r}).join(', ')+'}':'0 … '+(N-1))+'</b></div><div>T<sub>B</sub> = R × T<sub>p</sub><b>'+(N<=4?'{'+vals.join(', ')+'} ms':'0 … '+m4_fmt((N-1)*Tp,3)+' ms')+'</b></div><div>Same R for both<b>1 in '+N+'</b></div>';
    var s='<svg data-mw="1" viewBox="0 0 '+W+' 128" role="img" aria-label="Possible backoff times"><g font-size="14">';
    s+='<line class="ln" x1="'+x0+'" y1="64" x2="'+xe+'" y2="64"/>';
    var lab=N<=8?1:N/8;for(r=0;r<N;r++){s+='<circle cx="'+X(r)+'" cy="64" r="'+(N>32?3:5)+'" style="fill:var(--accent)"/>';if(r%lab===0||r===N-1)s+='<text x="'+X(r)+'" y="86" text-anchor="middle" style="font-size:12px">'+m4_fmt(r*Tp,2)+'</text>'}
    if(N<top+1)s+='<text x="'+X(N-1)+'" y="48" text-anchor="middle" style="font-size:12px;fill:var(--muted)">longest</text>';
    s+='<text x="'+xe+'" y="106" text-anchor="end" style="font-size:12px;fill:var(--muted)">T<tspan baseline-shift="sub" style="font-size:9px">B</tspan> in ms →</text>';
    if(pick&&pick.K===K&&pick.d===d){var same=pick.a===pick.b;
      s+='<line x1="'+X(pick.a)+'" y1="30" x2="'+X(pick.a)+'" y2="58" style="stroke:var(--accent);stroke-width:2"/><text x="'+X(pick.a)+'" y="22" text-anchor="middle" style="font-weight:700;fill:var(--accent)">A</text>';
      s+='<line x1="'+X(pick.b)+'" y1="70" x2="'+X(pick.b)+'" y2="100" style="stroke:var(--amber);stroke-width:2"/><text x="'+X(pick.b)+'" y="120" text-anchor="middle" style="font-weight:700;fill:var(--amber-ink)">B</text>';
      host.querySelector('[data-n]').innerHTML=same?'Both picked <b>R = '+pick.a+'</b>, so both wait '+m4_fmt(pick.a*Tp,3)+' ms and resend at the same moment: <b>they collide again</b>. At K = '+K+' that happens 1 time in '+N+'. Each failure raises K and halves that chance.':'A picked <b>R = '+pick.a+'</b> (waits '+m4_fmt(pick.a*Tp,3)+' ms) and B picked <b>R = '+pick.b+'</b> (waits '+m4_fmt(pick.b*Tp,3)+' ms). They no longer resend at the same moment. With a fixed wait they would pick the same time every round.'}
    else host.querySelector('[data-n]').innerHTML=K===0?'K = 0 means no failures yet: R can only be 0, so there is nothing to wait.':'At K = '+K+' the station picks one of these '+N+' waits at random. The longest is ('+N+' − 1) × '+m4_fmt(Tp,3)+' = <b>'+m4_fmt((N-1)*Tp,3)+' ms</b>.';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';host.querySelector('[data-pk]').disabled=K===0}
  ['d','K'].forEach(function(k){g(k).oninput=function(){pick=null;draw()}});
  host.querySelector('[data-pk]').onclick=function(){var K=+g('K').value,N=Math.pow(2,K);pick={K:K,d:+g('d').value,a:m4_rnd(N),b:m4_rnd(N)};draw()};draw();
}

/* ---------- slide 11: pure ALOHA vulnerable time, the slide's A / B / C figure with A and C draggable ---------- */
function m4_vulnPure(host){m4_css();host.classList.add('m4-w');var P={a:-0.8,c:0.75},grab=0;
  host.innerHTML='<p class="m4-wl">B is your frame, from t to t + T<sub>fr</sub>. Drag A or C (or use the sliders). The amber band is B\'s vulnerable time: a frame that starts anywhere inside it hits B.</p>'+
    m4_sl('a','A starts at',-2.2,2.2,0.05,P.a,'')+m4_sl('c','C starts at',-2.2,2.2,0.05,P.c,'')+'<div class="dg" data-o style="margin-top:6px"></div><p class="note" data-n></p>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},L=-2.2,R=3.2;
  function geo(){var nar=m4_narrow(host),W=nar?400:600,x0=14;return {W:W,x0:x0,sc:(W-2*x0)/(R-L)}}
  function draw(){var G=geo(),X=function(u){return G.x0+(u-L)*G.sc},F=[['A',P.a,62],['B',0,92],['C',P.c,122]],s='<svg data-mw="1" viewBox="0 0 '+G.W+' 230" role="img" aria-label="Pure ALOHA vulnerable time"><g font-size="14">';
    ['a','c'].forEach(function(k){g(k).value=P[k];host.querySelector('[data-v='+k+']').innerHTML=m4_thtml(P[k])});
    s+='<rect x="'+X(-1)+'" y="46" width="'+(X(1)-X(-1))+'" height="104" style="fill:var(--amber-soft);opacity:.75"/>';
    [-1,0,1].forEach(function(u){s+='<line x1="'+X(u)+'" y1="40" x2="'+X(u)+'" y2="166" style="stroke:var(--ink);stroke-dasharray:4 4"/>'});
    var hits=[],caps=[],ov=function(p,q){return p[1]<q[1]+1-1e-9&&q[1]<p[1]+1-1e-9};
    [[0,1],[1,2],[0,2]].forEach(function(pq){var p=F[pq[0]],q=F[pq[1]];if(!ov(p,q))return;var e=p[1]<=q[1]?p:q,l=e===p?q:p,a=Math.max(p[1],q[1]),b=Math.min(p[1],q[1])+1;hits.push([e[0],l[0]]);
      s+='<rect x="'+X(a)+'" y="46" width="'+Math.max(1,X(b)-X(a))+'" height="104" style="fill:var(--muted);opacity:.3"/>';
      if(pq[0]!==0||pq[1]!==2)caps.push({x:(X(a)+X(b))/2,e:e[0],l:l[0]})});
    if(caps.length===2&&Math.abs(caps[0].x-caps[1].x)<134){var mid=(caps[0].x+caps[1].x)/2,lo=caps[0].x<=caps[1].x?0:1;caps[lo].cx=mid-67;caps[1-lo].cx=mid+67}
    caps.forEach(function(c){var cx=Math.max(66,Math.min(G.W-66,c.cx!=null?c.cx:c.x));s+='<text x="'+cx+'" y="14" text-anchor="middle" style="font-size:12px">'+c.e+'\'s end collides</text><text x="'+cx+'" y="29" text-anchor="middle" style="font-size:12px">with '+c.l+'\'s beginning</text>'+m4_arrow(c.x,32,c.x,44)});
    F.forEach(function(f){var bad=F.some(function(o){return o!==f&&ov(o,f)}),dr=f[0]!=='B';
      s+=(dr?'<g class="m4-dr" data-dr="'+f[0].toLowerCase()+'" tabindex="0" role="slider" aria-label="'+f[0]+' start time" aria-valuetext="'+m4_ttxt(f[1],' Tfr')+'"><rect x="'+X(f[1])+'" y="'+(f[2]-16)+'" width="'+G.sc+'" height="32" style="fill:transparent"/>':'<g>')+
        '<rect class="m4-fr" x="'+X(f[1])+'" y="'+(f[2]-11)+'" width="'+G.sc+'" height="22" rx="2" style="'+(bad?'fill:var(--bad-soft);stroke:var(--bad)':f[0]==='B'?'fill:var(--accent-soft);stroke:var(--accent)':'fill:var(--card);stroke:var(--ink)')+';stroke-width:2"/><text x="'+X(f[1]+0.5)+'" y="'+(f[2]+5)+'" text-anchor="middle" style="font-weight:700">'+f[0]+'</text></g>'});
    s+='<line class="ln" x1="'+G.x0+'" y1="166" x2="'+(G.W-G.x0)+'" y2="166"/>';
    [[-1,'t − T_fr'],[0,'t'],[1,'t + T_fr']].forEach(function(p){s+='<text x="'+X(p[0])+'" y="184" text-anchor="middle">'+m4_t(p[1])+'</text>'});
    s+='<line x1="'+X(-1)+'" y1="198" x2="'+X(1)+'" y2="198" style="stroke:var(--ink)"/><line x1="'+X(-1)+'" y1="192" x2="'+X(-1)+'" y2="204" style="stroke:var(--ink)"/><line x1="'+X(1)+'" y1="192" x2="'+X(1)+'" y2="204" style="stroke:var(--ink)"/><text x="'+X(0)+'" y="220" text-anchor="middle" style="font-weight:600;fill:var(--amber-ink)">Vulnerable time = 2 × T<tspan baseline-shift="sub" style="font-size:10px">fr</tspan></text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var bh=hits.filter(function(h){return h.indexOf('B')>=0}),t;
    if(!bh.length)t='<b>B survives.</b> A starts at '+m4_thtml(P.a)+' and C at '+m4_thtml(P.c)+', both outside the shaded window, so neither touches B.';
    else t='<b>B is destroyed.</b> '+bh.map(function(h){return h[0]+'\'s end collides with '+h[1]+'\'s beginning'}).join(', and ')+'. '+bh.map(function(h){var o=h[0]==='B'?h[1]:h[0];return o+' starts at '+m4_thtml(P[o.toLowerCase()])}).join(' and ')+', inside the window from t − T<sub>fr</sub> to t + T<sub>fr</sub>. The other frame is destroyed too.';
    if(hits.some(function(h){return h.indexOf('B')<0}))t+=' A and C also overlap each other, so they destroy each other as well.';
    host.querySelector('[data-n]').innerHTML=t}
  ['a','c'].forEach(function(k){g(k).oninput=function(){P[k]=+g(k).value;draw()}});
  m4_drag(host,function(k,x,start){var G=geo(),u=(x-G.x0)/G.sc+L;if(start)grab=Math.max(0,Math.min(1,u-P[k]));P[k]=Math.max(-2.2,Math.min(2.2,Math.round((u-grab)*20)/20));draw()},
    function(k,d){P[k]=Math.max(-2.2,Math.min(2.2,Math.round((P[k]+d*0.05)*20)/20));draw()});draw();
}

/* ---------- slide 14: slotted ALOHA vulnerable time, the slide's figure with C's ready time movable ---------- */
function m4_vulnSlot(host){m4_css();host.classList.add('m4-w');var r=-0.5;
  host.innerHTML='<p class="m4-wl">A owns the slot before t. B is your frame, in the slot that starts at t. Move the moment C\'s frame becomes ready (or drag C). C must wait for the next slot boundary, so watch which slot it lands in.</p>'+
    m4_sl('r','C\'s frame is ready at',-1.95,2,0.05,r,'')+'<div class="dg" data-o style="margin-top:6px"></div><p class="note" data-n></p>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},L=-2.2,R=3.2;
  function geo(){var nar=m4_narrow(host),W=nar?400:600,x0=14;return {W:W,x0:x0,sc:(W-2*x0)/(R-L)}}
  function cs(){return Math.abs(r-Math.round(r))<1e-9?Math.round(r):Math.ceil(r)}
  function draw(){var G=geo(),X=function(u){return G.x0+(u-L)*G.sc},c=cs(),F=[['A',-1,62],['B',0,92],['C',c,122]],s='<svg data-mw="1" viewBox="0 0 '+G.W+' 230" role="img" aria-label="Slotted ALOHA vulnerable time"><g font-size="14">';
    g('r').value=r;host.querySelector('[data-v=r]').innerHTML=m4_thtml(r);
    s+='<rect x="'+X(0)+'" y="46" width="'+(X(1)-X(0))+'" height="104" style="fill:var(--amber-soft);opacity:.75"/>';
    for(var j=-2;j<=3;j++)s+='<line x1="'+X(j)+'" y1="40" x2="'+X(j)+'" y2="166" style="stroke:var(--muted);stroke-dasharray:4 4"/>';
    var hit=c===0?'B':c===-1?'A':'';
    if(hit){s+='<rect x="'+X(c)+'" y="46" width="'+G.sc+'" height="104" style="fill:var(--muted);opacity:.3"/><text x="'+X(c+0.5)+'" y="24" text-anchor="middle" style="font-size:12px;font-weight:600">'+hit+' collides with C</text>'+m4_arrow(X(c+0.5),28,X(c+0.5),44)}
    F.forEach(function(f){var bad=(f[0]==='C'&&hit)||f[0]===hit,dr=f[0]==='C';
      s+=(dr?'<g class="m4-dr" data-dr="c" tabindex="0" role="slider" aria-label="When C\'s frame is ready" aria-valuetext="'+m4_ttxt(r,' Tfr')+'"><rect x="'+X(Math.min(r,f[1]))+'" y="'+(f[2]-16)+'" width="'+(X(f[1]+1)-X(Math.min(r,f[1])))+'" height="32" style="fill:transparent"/>':'<g>')+
        '<rect class="m4-fr" x="'+X(f[1])+'" y="'+(f[2]-11)+'" width="'+G.sc+'" height="22" rx="2" style="'+(bad?'fill:var(--bad-soft);stroke:var(--bad)':f[0]==='B'?'fill:var(--accent-soft);stroke:var(--accent)':'fill:var(--card);stroke:var(--ink)')+';stroke-width:2"/><text x="'+X(f[1]+0.5)+'" y="'+(f[2]+5)+'" text-anchor="middle" style="font-weight:700">'+f[0]+'</text>'+
        (dr?'<circle cx="'+X(r)+'" cy="'+f[2]+'" r="6" style="fill:var(--ink)"/>'+(X(c)-X(r)>14?m4_arrow(X(r)+6,f[2],X(c)-2,f[2]):'')+'<text x="'+X(r)+'" y="'+(f[2]+28)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">ready</text>':'')+'</g>'});
    s+='<line class="ln" x1="'+G.x0+'" y1="166" x2="'+(G.W-G.x0)+'" y2="166"/>';
    [[-1,'t − T_fr'],[0,'t'],[1,'t + T_fr']].forEach(function(p){s+='<text x="'+X(p[0])+'" y="184" text-anchor="middle">'+m4_t(p[1])+'</text>'});
    s+='<line x1="'+X(0)+'" y1="198" x2="'+X(1)+'" y2="198" style="stroke:var(--ink)"/><line x1="'+X(0)+'" y1="192" x2="'+X(0)+'" y2="204" style="stroke:var(--ink)"/><line x1="'+X(1)+'" y1="192" x2="'+X(1)+'" y2="204" style="stroke:var(--ink)"/><text x="'+X(0.5)+'" y="220" text-anchor="middle" style="font-weight:600;fill:var(--amber-ink)">Vulnerable time = T<tspan baseline-shift="sub" style="font-size:10px">fr</tspan></text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var t='C\'s frame is ready at '+m4_thtml(r)+(Math.abs(c-r)>1e-9?', so C waits for the next slot boundary and starts at <b>'+m4_thtml(c)+'</b>. ':', exactly a slot boundary, so C starts at once. ');
    t+=hit==='B'?'That is B\'s slot: <b>B collides with C</b>, and both are destroyed.':hit==='A'?'That is A\'s slot: <b>A collides with C</b>. B is safe.':'Nobody else is in that slot, so <b>B and C both get through</b>.';
    host.querySelector('[data-n]').innerHTML=t+' Only a frame that becomes ready between t − T<sub>fr</sub> and t lands in B\'s slot, a window of T<sub>fr</sub>.'}
  g('r').oninput=function(){r=+g('r').value;draw()};
  m4_drag(host,function(k,x){var G=geo();r=Math.max(-1.95,Math.min(2,Math.round(((x-G.x0)/G.sc+L)*20)/20));draw()},function(k,d){r=Math.max(-1.95,Math.min(2,Math.round((r+d*0.05)*20)/20));draw()});draw();
}

/* ---------- slide 12: collision-free requirement as a window on a fixed ms axis ---------- */
function m4_cfqModel(host){m4_css();host.classList.add('m4-w');var R=2e5,mode='pure',RT=[[1e5,'100 kbps'],[2e5,'200 kbps'],[2.5e5,'250 kbps'],[1e6,'1 Mbps']];
  host.innerHTML='<p class="m4-wl">The axis is fixed in milliseconds. Make the frame longer or the channel slower and watch the forbidden window stretch with T<sub>fr</sub>.</p>'+
    m4_sl('b','Frame size',100,1000,50,200,' bits')+'<div class="ctl" style="margin-top:4px"><span class="lbl">Channel</span>'+RT.map(function(r){return '<button data-r="'+r[0]+'">'+r[1]+'</button>'}).join('')+'</div>'+
    '<div class="ctl" style="margin-top:4px"><span class="lbl">Version</span><button data-m="pure">Pure ALOHA</button><button data-m="slot">Slotted ALOHA</button></div><div class="m4-read" data-rd></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-n></p>';
  var bi=host.querySelector('[data-i=b]');
  function draw(){var b=+bi.value,Tfr=b/R*1e3,pure=mode==='pure',V=(pure?2:1)*Tfr,rn=RT.filter(function(r){return r[0]===R})[0][1],nar=m4_narrow(host),W=nar?400:600,x0=16,L=-10,Rr=12,sc=(W-2*x0)/(Rr-L),X=function(u){return x0+(u-L)*sc},f=function(x){return m4_fmt(x,3)};
    host.querySelector('[data-v=b]').textContent=b;m4_press(host.querySelectorAll('[data-r]'),function(x){return +x.dataset.r===R});m4_press(host.querySelectorAll('[data-m]'),function(x){return x.dataset.m===mode});
    host.querySelector('[data-rd]').innerHTML='<div>T<sub>fr</sub> = '+b+' bits / '+rn+'<b>'+f(Tfr)+' ms</b></div><div>Vulnerable time = '+(pure?'2 × T<sub>fr</sub>':'T<sub>fr</sub>')+'<b>'+f(V)+' ms</b></div>';
    var z0=-Tfr,z1=pure?Tfr:0,s='<svg data-mw="1" viewBox="0 0 '+W+' 150" role="img" aria-label="Forbidden window around one frame"><g font-size="14">';
    s+='<rect x="'+X(z0)+'" y="34" width="'+(X(z1)-X(z0))+'" height="66" style="fill:var(--amber-soft);stroke:var(--amber)"/>';
    s+='<rect x="'+X(0)+'" y="60" width="'+Math.max(2,X(Tfr)-X(0))+'" height="24" rx="3" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>';
    s+='<text x="'+X(z0)+'" y="24" style="font-size:13px;fill:var(--amber-ink);font-weight:600">'+(pure?'no other station may start here':'no other frame may become ready here')+'</text>';
    s+=X(Tfr)+84<W?'<text x="'+(X(Tfr)+6)+'" y="77" style="font-size:13px;font-weight:600">this frame</text>':'<text x="'+((X(0)+X(Tfr))/2)+'" y="77" text-anchor="middle" style="font-size:13px;font-weight:600">this frame</text>';
    s+='<line class="ln" x1="'+x0+'" y1="112" x2="'+(W-x0)+'" y2="112"/>';
    for(var u=-10;u<=12;u+=2)s+='<line x1="'+X(u)+'" y1="108" x2="'+X(u)+'" y2="116" style="stroke:var(--ink)"/>'+((nar&&u%4)?'':'<text x="'+X(u)+'" y="132" text-anchor="middle" style="font-size:12px">'+(u===0?'t':(u>0?'+':'−')+Math.abs(u))+'</text>');
    s+='<text x="'+(W-x0)+'" y="148" text-anchor="end" style="font-size:12px;fill:var(--muted)">ms from the start of this frame →</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML=pure?'No other station may start in the <b>'+f(Tfr)+' ms before</b> this frame starts, nor during the <b>'+f(Tfr)+' ms while it is being sent</b>. That is '+f(V)+' ms in all.':'Nobody else may start in this frame\'s slot, which means no other frame may become ready in the <b>'+f(Tfr)+' ms before</b> the slot starts. Slots halve the window to '+f(V)+' ms.'}
  bi.oninput=draw;host.querySelectorAll('[data-r]').forEach(function(x){x.onclick=function(){R=+x.dataset.r;draw()}});host.querySelectorAll('[data-m]').forEach(function(x){x.onclick=function(){mode=x.dataset.m;draw()}});draw();
}

/* ---------- slides 18 and 21: frames offered per second, survivors per 100 offered ---------- */
function m4_fpsModel(host,both){m4_css();host.classList.add('m4-w');
  host.innerHTML='<p class="m4-wl">Same channel: 200-bit frames at 200 kbps, so T<sub>fr</sub> = 1 ms. Change how many frames the stations offer each second. Each square below is one frame out of every 100 offered; the green ones survive. The matching row of the table lights up.</p>'+
    m4_sl('f','Frames offered per second:',50,3000,50,500,'')+'<div class="ctl" style="margin-top:4px"><span class="lbl">Slide rows</span><button data-j="1000">1000</button><button data-j="500">500</button><button data-j="250">250</button></div><div class="m4-read" data-rd></div><div class="m4-units" data-u></div><p class="note" data-n></p>'+(both?'<p class="muted" style="font-size:14px;margin-top:8px">Survivors are S × frames offered, the way your slides compute them. The slide prints 151 for slotted at 500 frames/s; 500 × 0.3033 is 151.6.</p>':'');
  var fi=host.querySelector('[data-i=f]'),panel=host.closest('.panel')||host.parentNode,tb=panel.querySelector('table.plain');
  function grid(S,lab){var n=Math.round(S*100),h='';for(var i=0;i<100;i++)h+='<i'+(i<n?' class="ok"':'')+'></i>';return '<figure><div class="g" role="img" aria-label="'+n+' of 100 squares green">'+h+'</div><figcaption>'+lab+': about <b>'+n+'</b> of every 100 offered frames survive</figcaption></figure>'}
  function draw(){var F=+fi.value,G=F*1e-3,Sp=m4_S('pure',G),Ss=m4_S('slot',G),f3=function(x){return x.toFixed(3)},sv=function(S){return m4_fmt(S*F,1)};
    host.querySelector('[data-v=f]').textContent=m4_c(F);m4_press(host.querySelectorAll('[data-j]'),function(b){return +b.dataset.j===F});
    host.querySelector('[data-rd]').innerHTML='<div>G = '+m4_c(F)+' × 1 ms<b>'+m4_fmt(G,3)+'</b></div><div>Pure S = G·e<sup>−2G</sup><b>'+f3(Sp)+'</b></div><div>Pure: frames that survive<b>'+sv(Sp)+' /s</b></div>'+(both?'<div>Slotted S = G·e<sup>−G</sup><b>'+f3(Ss)+'</b></div><div>Slotted: frames that survive<b>'+sv(Ss)+' /s</b></div>':'');
    host.querySelector('[data-u]').innerHTML=grid(Sp,'Pure')+(both?grid(Ss,'Slotted'):'');
    if(tb)[].forEach.call(tb.querySelectorAll('tr'),function(tr){var c=tr.querySelector('td');tr.style.background=c&&+c.textContent.replace(/[^0-9.]/g,'')===F?'var(--accent-soft)':''});
    var t=both?'At G = '+m4_fmt(G,3)+' slotted keeps '+f3(Ss)+' of the offered frames and pure keeps '+f3(Sp)+'. '+(G<0.5?'At light load the gap is small: both have few collisions.':'The heavier the load, the more slots save, because pure ALOHA\'s window is twice as wide.'):
      (Math.abs(G-0.5)<1e-9?'G = ½ is pure ALOHA\'s best point: 0.184 of the offered frames survive, 500 × 0.184 = <b>92 frames/s</b>. Even then only 18.4% get through.':G<0.5?'Fewer frames, fewer collisions, but the channel sits idle much of the time, so a smaller share of the channel\'s capacity does useful work.':'More frames, but far more of them collide: the surviving share drops below the 18.4% peak.');
    host.querySelector('[data-n]').innerHTML=t}
  fi.oninput=draw;host.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){fi.value=b.dataset.j;draw()}});draw();
}

/* ---------- slide 24: listen before you talk ---------- */
function m4_csModel(host){m4_css();host.classList.add('m4-w');var mode='csma',Tp=5,Tfr=10;
  host.innerHTML='<p class="m4-wl">B starts a 10 µs frame at time 0. C is T<sub>p</sub> = 5 µs down the cable. Choose when C wants to send, and whether it listens first.</p>'+
    '<div class="ctl" style="margin-top:0"><span class="lbl">C</span><button data-m="csma">listens first (CSMA)</button><button data-m="aloha">just sends (ALOHA)</button></div>'+
    m4_sl('t','C wants to send at',0,20,0.5,2,' µs')+'<div class="dg" data-o style="margin-top:6px"></div><p class="note" data-n></p>';
  var ti=host.querySelector('[data-i=t]');
  function outcome(t){if(mode==='aloha')return t<Tp+Tfr?['bad','sends blind: collision','collides']:['ok','sends: no collision','safe'];return t<Tp?['bad','hears idle, sends: collision','collides']:t<Tp+Tfr?['amber','hears busy, waits','waits']:['ok','hears idle, sends safely','safe']}
  function draw(){var t=+ti.value,nar=m4_narrow(host),W=nar?400:600,xb=40,xc=W-40,f1=Math.min(t/Tp,1),f0=Math.max(0,(t-Tfr)/Tp),o=outcome(t),s='<svg data-mw="1" viewBox="0 0 '+W+' 214" role="img" aria-label="B\'s signal on the cable and what C does"><g font-size="14">';
    host.querySelector('[data-v=t]').textContent=m4_fmt(t,1);m4_press(host.querySelectorAll('[data-m]'),function(b){return b.dataset.m===mode});
    var X=function(f){return xb+f*(xc-xb)};
    s+='<text x="'+xb+'" y="18" text-anchor="middle" style="font-weight:700">B</text><text x="'+xc+'" y="18" text-anchor="middle" style="font-weight:700">C</text><text x="'+((xb+xc)/2)+'" y="18" text-anchor="middle" style="font-size:12px;fill:var(--muted)">the cable at t = '+m4_fmt(t,1)+' µs</text>';
    s+='<line x1="'+xb+'" y1="50" x2="'+xc+'" y2="50" style="stroke:var(--ink);stroke-width:2"/><rect x="'+(xb-12)+'" y="26" width="24" height="16" rx="3" class="bx"/><rect x="'+(xc-12)+'" y="26" width="24" height="16" rx="3" class="bx" style="stroke:'+(o[0]==='bad'?'var(--bad)':o[0]==='ok'?'var(--good)':'var(--amber)')+';stroke-width:2.5"/>';
    if(t>0&&f0<1)s+='<rect x="'+X(f0)+'" y="56" width="'+Math.max(2,X(f1)-X(f0))+'" height="14" style="fill:var(--accent-soft);stroke:var(--accent)"/><text x="'+((X(f0)+X(f1))/2)+'" y="88" text-anchor="middle" style="font-size:12px;fill:var(--accent)">B\'s signal</text>';
    if(t>0&&t<Tp)s+='<circle cx="'+X(f1)+'" cy="63" r="5" style="fill:var(--accent)"/>';
    var y0=126,sx0=24,sx1=W-24,S=function(u){return sx0+u/20*(sx1-sx0)},segs=mode==='aloha'?[[0,15],[15,20]]:[[0,5],[5,15],[15,20]];
    s+='<text x="'+sx0+'" y="'+(y0-16)+'" style="font-size:13px;fill:var(--muted)">if C wants to send at…</text>';
    segs.forEach(function(g){var oo=outcome((g[0]+g[1])/2),col=oo[0]==='bad'?'bad':oo[0]==='ok'?'good':'amber';s+='<rect x="'+S(g[0])+'" y="'+y0+'" width="'+(S(g[1])-S(g[0]))+'" height="26" style="fill:var(--'+col+'-soft);stroke:var(--'+col+')"/>'+((S(g[1])-S(g[0]))>44?'<text x="'+((S(g[0])+S(g[1]))/2)+'" y="'+(y0+18)+'" text-anchor="middle" style="font-size:13px">'+((S(g[1])-S(g[0]))>130?oo[1]:oo[2])+'</text>':'')});
    [0,5,10,15,20].forEach(function(u){s+='<text x="'+S(u)+'" y="'+(y0+44)+'" text-anchor="middle" style="font-size:12px">'+u+'</text>'});
    s+='<polygon points="'+S(t)+','+(y0-2)+' '+(S(t)-7)+','+(y0-12)+' '+(S(t)+7)+','+(y0-12)+'" style="fill:var(--ink)"/><line x1="'+S(t)+'" y1="'+y0+'" x2="'+S(t)+'" y2="'+(y0+26)+'" style="stroke:var(--ink);stroke-width:2"/><text x="'+sx1+'" y="'+(y0+62)+'" text-anchor="end" style="font-size:12px;fill:var(--muted)">µs →</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var n;if(mode==='aloha')n=t<Tp+Tfr?'C sends without listening. B\'s frame is on the cable at C from 5 to 15 µs, so C\'s frame runs into it: <b>collision</b>. Without listening, the whole 15 µs is dangerous.':'C sends at '+m4_fmt(t,1)+' µs. B\'s frame has already passed C, so <b>no collision</b>.';
    else n=t<Tp?'At '+m4_fmt(t,1)+' µs B\'s first bit is still on its way and reaches C only at 5 µs. C <b>hears idle</b>, sends, and the two frames <b>collide</b>. Listening can\'t help in this first T<sub>p</sub>: that is propagation delay.':t<Tp+Tfr?'B\'s signal is passing C, so C <b>hears busy and waits</b>. Listening saved this frame: ALOHA would have collided here.':'B\'s last bit passed C at 15 µs. C hears idle and sends: <b>no collision</b>.';
    host.querySelector('[data-n]').innerHTML=n}
  ti.oninput=draw;host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;draw()}});draw();
}

/* ---------- slide D4: follow one frame down the wire ---------- */
function m4_followModel(host){m4_css();host.classList.add('m4-w');var now=null,raf=0;
  host.innerHTML=m4_sl('p','T<sub>p</sub> =',1,10,0.5,5,' µs')+m4_sl('f','T<sub>fr</sub> =',2,20,1,10,' µs')+
    '<div class="ctl" style="margin-top:8px"><button data-pl>▶ Play</button><label class="m4-sl" style="flex:1;margin:0"><span style="min-width:0">t = <b data-v="t"></b> µs</span><input type="range" min="0" max="1000" value="350" data-i="t" aria-label="Time"></label></div>'+
    '<div class="dg" data-o style="margin-top:6px"></div><div class="m4-read" data-rd></div><p class="note" data-n></p>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},pb=host.querySelector('[data-pl]');if(!m4_MOTION)pb.hidden=true;
  function draw(){var Tp=+g('p').value,Tfr=+g('f').value,T=Tp+Tfr+3,t=+g('t').value/1000*T,nar=m4_narrow(host),W=nar?400:600,xs=52,xr=W-52,X=function(f){return xs+f*(xr-xs)},fm=function(x){return m4_fmt(x,2)};
    host.querySelector('[data-v=p]').textContent=fm(Tp);host.querySelector('[data-v=f]').textContent=fm(Tfr);host.querySelector('[data-v=t]').textContent=fm(t);
    var s='<svg data-mw="1" viewBox="0 0 '+W+' 250" role="img" aria-label="One frame travelling from sender to receiver"><g font-size="14">';
    s+='<text x="'+xs+'" y="16" text-anchor="middle" style="font-weight:700">Sender</text><text x="'+xr+'" y="16" text-anchor="middle" style="font-weight:700">Receiver</text>';
    s+='<line x1="'+xs+'" y1="44" x2="'+xr+'" y2="44" style="stroke:var(--ink);stroke-width:2"/><rect class="bx" x="'+(xs-10)+'" y="24" width="20" height="14" rx="2"/><rect class="bx" x="'+(xr-10)+'" y="24" width="20" height="14" rx="2"/>';
    var f1=Math.min(t/Tp,1),f0=Math.max(0,(t-Tfr)/Tp);
    if(t>0&&f0<1){s+='<rect x="'+X(f0)+'" y="50" width="'+Math.max(2,X(f1)-X(f0))+'" height="14" style="fill:var(--accent-soft);stroke:var(--accent)"/>';
      if(t<Tp)s+='<circle cx="'+X(f1)+'" cy="57" r="5" style="fill:var(--accent)"/><text x="'+X(f1)+'" y="80" text-anchor="'+(f1>0.8?'end':'middle')+'" style="font-size:12px;fill:var(--accent)">first bit</text>';
      if(t>Tfr)s+='<circle cx="'+X(f0)+'" cy="57" r="5" style="fill:var(--amber)"/><text x="'+X(f0)+'" y="80" text-anchor="'+(f0<0.2?'start':'middle')+'" style="font-size:12px;fill:var(--amber-ink)">last bit</text>'}
    var y0=118,tx0=24,tx1=W-24,S=function(u){return tx0+u/T*(tx1-tx0)};
    s+='<line class="ln" x1="'+tx0+'" y1="'+y0+'" x2="'+tx1+'" y2="'+y0+'"/>';
    var ev=[[0,'first bit leaves','var(--accent)'],[Tp,'first bit arrives','var(--accent)'],[Tfr,'last bit leaves','var(--amber-ink)'],[Tfr+Tp,'last bit arrives','var(--amber-ink)']].sort(function(a,b){return a[0]-b[0]});
    ev.forEach(function(e,i){var up=i%2===0;s+='<circle cx="'+S(e[0])+'" cy="'+y0+'" r="5" style="fill:'+e[2]+'"/><text x="'+S(e[0])+'" y="'+(up?y0-12:y0+22)+'" text-anchor="'+(i===0?'start':i===3?'end':'middle')+'" style="font-size:12px;fill:'+e[2]+'">'+e[1]+' '+fm(e[0])+'</text>'});
    function brace(a,b,y,lab){return '<line x1="'+S(a)+'" y1="'+y+'" x2="'+S(b)+'" y2="'+y+'" style="stroke:var(--ink)"/><line x1="'+S(a)+'" y1="'+(y-5)+'" x2="'+S(a)+'" y2="'+(y+5)+'" style="stroke:var(--ink)"/><line x1="'+S(b)+'" y1="'+(y-5)+'" x2="'+S(b)+'" y2="'+(y+5)+'" style="stroke:var(--ink)"/><text x="'+((S(a)+S(b))/2)+'" y="'+(y+16)+'" text-anchor="middle" style="font-size:12px">'+lab+'</text>'}
    s+=brace(0,Tp,y0+40,'T_p'.replace('T_p','T<tspan baseline-shift="sub" style="font-size:9px">p</tspan>'))+brace(Tp,Tp+Tfr,y0+72,'T<tspan baseline-shift="sub" style="font-size:9px">fr</tspan> after the first bit')+brace(0,Tp+Tfr,y0+104,'medium busy: T<tspan baseline-shift="sub" style="font-size:9px">fr</tspan> + T<tspan baseline-shift="sub" style="font-size:9px">p</tspan>');
    s+='<line x1="'+S(t)+'" y1="'+(y0-28)+'" x2="'+S(t)+'" y2="'+(y0+8)+'" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:4 3"/>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-rd]').innerHTML='<div>First bit arrives after T<sub>p</sub><b>'+fm(Tp)+' µs</b></div><div>Last bit, after the first: T<sub>fr</sub><b>'+fm(Tfr)+' µs</b></div><div>Medium busy: T<sub>fr</sub> + T<sub>p</sub><b>'+fm(Tfr+Tp)+' µs</b></div>';
    var n;if(t<=0)n='Nothing has left yet.';else if(t<Math.min(Tp,Tfr))n='The sender is sending, and the first bit is still travelling. It arrives at '+fm(Tp)+' µs.';
    else if(t<Tp+Tfr){var a=[];a.push(t<Tp?'the first bit is still on its way (arrives at '+fm(Tp)+' µs)':'the first bit arrived at '+fm(Tp)+' µs');a.push(t<Tfr?'the sender is still sending until '+fm(Tfr)+' µs':'the last bit left at '+fm(Tfr)+' µs and arrives at '+fm(Tfr+Tp)+' µs');n='At '+fm(t)+' µs '+a.join(', and ')+'. The frame is spread along the cable.'}
    else n='The last bit arrived at '+fm(Tfr+Tp)+' µs, '+fm(Tfr)+' µs after the first. The medium carried this frame for <b>'+fm(Tfr+Tp)+' µs</b>.';
    host.querySelector('[data-n]').innerHTML=n}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0}pb.textContent='▶ Play'}
  pb.onclick=function(){if(raf){stop();return}var t0=null;pb.textContent='■ Stop';g('t').value=0;draw();raf=requestAnimationFrame(function st(ts){if(!host.isConnected){raf=0;return}if(t0===null)t0=ts;var v=Math.min(1000,(ts-t0)/6);g('t').value=v;draw();if(v<1000)raf=requestAnimationFrame(st);else stop()})};
  g('t').oninput=function(){stop();draw()};['p','f'].forEach(function(k){g(k).oninput=function(){stop();draw()}});draw();
}

/* ---------- comparing slide: the p-persistent trade-off, exact per-slot probabilities ---------- */
function m4_tradeModel(host){m4_css();host.classList.add('m4-w');var n=5;
  host.innerHTML='<p class="m4-wl">n stations are waiting when the channel goes idle. In every slot each one sends with probability p. Slide p and watch the two costs move in opposite directions.</p>'+
    '<div class="ctl" style="margin-top:0"><span class="lbl">Stations waiting</span>'+[2,3,4,5].map(function(v){return '<button data-ns="'+v+'">'+v+'</button>'}).join('')+'</div>'+
    m4_sl('p','p =',0,200,1,130,'')+'<div class="m4-read" data-rd></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-n></p>';
  var pi=host.querySelector('[data-i=p]');
  function P(v){return Math.pow(10,-2+v/100)}
  function m(p){var r=DL.p_persistent({n:n,p:Math.min(1,p)});return {c:r.collision_given_attempt*100,i:r.mean_idle_slots_before_first_attempt}}
  function draw(){var p=Math.min(1,+P(+pi.value).toPrecision(2)),r=m(p),nar=m4_narrow(host),W=nar?400:600,x0=48,xe=W-16,X=function(q){return x0+(Math.log(q)/Math.LN10+2)/2*(xe-x0)};
    host.querySelector('[data-v=p]').textContent=m4_fmt(p,p<0.1?3:2);m4_press(host.querySelectorAll('[data-ns]'),function(b){return +b.dataset.ns===n});
    host.querySelector('[data-rd]').innerHTML='<div>First attempt collides<b>'+r.c.toFixed(0)+'%</b></div><div>Idle slots before anyone sends<b>'+m4_fmt(r.i,2)+'</b></div>';
    var s='<svg data-mw="1" viewBox="0 0 '+W+' 280" role="img" aria-label="Collision chance and idle slots against p"><g font-size="13">';
    function plot(y0,h,ymax,f,lab,col,ticks){var Y=function(v){return y0+h-Math.min(v,ymax)/ymax*h},pts=[];for(var k=0;k<=100;k++){var q=Math.pow(10,-2+k/50);pts.push(X(q).toFixed(1)+','+Y(f(m(q))).toFixed(1))}
      var o='<text x="'+x0+'" y="'+(y0-6)+'" style="font-weight:600">'+lab+'</text><line class="ln" x1="'+x0+'" y1="'+(y0+h)+'" x2="'+xe+'" y2="'+(y0+h)+'"/><line class="ln" x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+(y0+h)+'"/>';
      ticks.forEach(function(v){o+='<text x="'+(x0-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" style="font-size:12px">'+v+'</text><line x1="'+x0+'" y1="'+Y(v)+'" x2="'+xe+'" y2="'+Y(v)+'" style="stroke:var(--line)"/>'});
      return o+'<polyline points="'+pts.join(' ')+'" style="fill:none;stroke:var(--'+col+');stroke-width:2.5"/><circle cx="'+X(p)+'" cy="'+Y(f(r))+'" r="6" style="fill:var(--'+col+')"/>'}
    s+=plot(24,80,100,function(o){return o.c},'First attempt collides (%)','bad',[0,50,100]);
    s+=plot(150,80,50,function(o){return o.i},'Idle slots before anyone sends','amber',[0,25,50]);
    [[0.01,'0.01'],[0.1,'0.1'],[1,'1']].forEach(function(q){s+='<text x="'+X(q[0])+'" y="252" text-anchor="'+(q[0]===1?'end':'middle')+'" style="font-size:12px">'+q[1]+'</text>'});
    s+='<text x="'+xe+'" y="270" text-anchor="end" style="font-size:12px;fill:var(--muted)">p (log scale) · p = 1 is 1-persistent</text><line x1="'+X(p)+'" y1="20" x2="'+X(p)+'" y2="232" style="stroke:var(--ink);stroke-dasharray:4 4"/>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML=(p>0.995?'p = 1 <b>is</b> 1-persistent: no idle slot at all, but with '+n+' stations waiting the first attempt <b>always</b> collides.':p<0.02?'A tiny p almost never collides, but the channel sits idle for '+m4_fmt(r.i,1)+' slots on average while everyone hesitates.':'With p = '+m4_fmt(p,2)+' and '+n+' stations, '+r.c.toFixed(0)+'% of first attempts collide and the channel waits '+m4_fmt(r.i,2)+' idle slots on average. A lower p gives fewer collisions but more idle time.')+' <span class="muted">Nonpersistent is not on this line: it waits a random time instead of deciding slot by slot. Not drawn on your slides: the numbers follow the p-persistent rule on the flow-diagram slide.</span>'}
  pi.oninput=draw;host.querySelectorAll('[data-ns]').forEach(function(b){b.onclick=function(){n=+b.dataset.ns;draw()}});draw();
}

/* ---------- slide 32: the slide's throughput comparison chart, scrub G ---------- */
var m4_TC=[ /* S at G = 0.25, 0.5, ... 9, traced from the slide's figure (CSMA curves only) */
  ['1-persistent CSMA',[.235,.408,.513,.544,.536,.504,.454,.391,.335,.285,.241,.203,.170,.144,.120,.100]],
  ['0.5-persistent CSMA',[.240,.439,.568,.649,.689,.701,.690,.664,.627,.591,.553,.515,.479,.445,.411,.379,.347,.318,.289,.262,.237,.214,.193,.175,.160,.146,.132,.119,.106,.095,.085,.076,.067,.060,.056,.052]],
  ['0.1-persistent CSMA',[.242,.461,.627,.744,.812,.850,.881,.900,.910,.911,.903,.893,.884,.875,.865,.856,.847,.837,.827,.818,.809,.800,.790,.781,.772,.762,.753,.743,.734,.725,.716,.706,.697,.687,.678,.672]],
  ['Nonpersistent CSMA',[.218,.345,.433,.501,.556,.601,.637,.664,.697,.718,.736,.752,.766,.779,.790,.800,.808,.817,.825,.834,.841,.848,.854,.858,.863,.868,.872,.876,.879,.883,.886,.889,.891,.893,.895,.896]],
  ['0.01-persistent CSMA',[.242,.461,.627,.744,.812,.868,.907,.936,.958,.974,.985,.991,.994,.995,.994,.994,.994,.994,.994,.994,.994,.994,.993,.993,.993,.993,.993,.993,.992,.992,.992,.992,.992,.992,.991,.991]]];
var m4_TN=['Pure ALOHA','Slotted ALOHA'].concat(m4_TC.map(function(c){return c[0]}));
function m4_tc(i,G){if(i===0)return m4_S('pure',G);if(i===1)return m4_S('slot',G);var a=m4_TC[i-2][1];
  if(i===2&&G>4)return 0.1*Math.exp(-0.93*(G-4));
  var k=G/0.25;if(k<=1)return a[0]*k;var j=Math.floor(k),f=k-j;if(j>=a.length)return a[a.length-1];return a[j-1]+(a[Math.min(j,a.length-1)]-a[j-1])*f}
function m4_tputModel(host){m4_css();host.classList.add('m4-w');var hi=-1;
  host.innerHTML='<p class="m4-wl">This is the chart from your slide. Drag G to load the channel and read every protocol\'s throughput at that load. Tap a row to pick out its curve.</p>'+
    m4_sl('g','G =',0,9,0.05,1,' attempts per frame time')+'<div class="ctl" style="margin-top:4px"><span class="lbl">Jump to</span><button data-j="0.5">G = ½</button><button data-j="1">G = 1</button><button data-j="2.5">G = 2.5</button><button data-j="9">G = 9</button></div>'+
    '<div class="dg" data-o style="margin-top:8px"></div><div class="m4-list" data-l></div><p class="muted" style="font-size:14px;margin-top:8px">ALOHA values are exact from the formulas. The CSMA curves are traced from the slide\'s figure, so read them to about ± 0.02.</p>';
  var gi=host.querySelector('[data-i=g]');
  function draw(){var G=+gi.value,nar=m4_narrow(host),W=nar?400:620,H=nar?250:300,x0=40,xe=W-12,y0=12,yb=H-38,X=function(g){return x0+g/9*(xe-x0)},Y=function(v){return yb-v*(yb-y0)};
    host.querySelector('[data-v=g]').textContent=m4_fmt(G,2);
    var s='<svg data-mw="1" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Throughput S against offered load G"><g font-size="13">';
    for(var v=0;v<=10;v+=2)s+='<line x1="'+x0+'" y1="'+Y(v/10)+'" x2="'+xe+'" y2="'+Y(v/10)+'" style="stroke:var(--line)"/><text x="'+(x0-6)+'" y="'+(Y(v/10)+4)+'" text-anchor="end" style="font-size:12px">'+(v/10).toFixed(1)+'</text>';
    for(var k=0;k<=9;k++)s+='<text x="'+X(k)+'" y="'+(yb+16)+'" text-anchor="middle" style="font-size:12px">'+k+'</text>';
    s+='<line class="ln" x1="'+x0+'" y1="'+yb+'" x2="'+xe+'" y2="'+yb+'"/><line class="ln" x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+yb+'"/><text x="'+((x0+xe)/2)+'" y="'+(H-6)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">G (attempts per packet time)</text><text x="4" y="'+(y0+8)+'" style="font-size:12px;fill:var(--muted)">S</text>';
    m4_TN.forEach(function(nm,i){var p=[];for(var g=0;g<=9.0001;g+=0.05)p.push(X(g).toFixed(1)+','+Y(m4_tc(i,g)).toFixed(1));var al=i<2,on=i===hi;
      s+='<polyline points="'+p.join(' ')+'" style="fill:none;stroke:'+(on?'var(--accent)':al?'var(--amber)':'var(--ink)')+';stroke-width:'+(on?4:2)+';opacity:'+(hi<0||on?1:.35)+'"/>'});
    if(!nar){[['0.01-persistent CSMA',8.95,1.01,'end'],['Nonpersistent CSMA',8.95,0.925,'end'],['0.1-persistent CSMA',8.95,0.79,'end'],['0.5-persistent CSMA',3.3,0.6,'start'],['1-persistent',2.9,0.3,'start'],['CSMA',2.9,0.25,'start'],['Slotted',2.25,0.44,'start'],['ALOHA',2.25,0.39,'start'],['Pure',1.4,0.25,'start'],['ALOHA',1.4,0.2,'start']].forEach(function(l){s+='<text x="'+X(l[1])+'" y="'+Y(l[2])+'" text-anchor="'+l[3]+'" style="font-size:12px;fill:var(--muted)">'+l[0]+'</text>'})}
    s+='<line x1="'+X(G)+'" y1="'+y0+'" x2="'+X(G)+'" y2="'+yb+'" style="stroke:var(--ink);stroke-dasharray:4 4"/>';
    var vals=m4_TN.map(function(nm,i){return [i,m4_tc(i,G)]});vals.forEach(function(x){s+='<circle cx="'+X(G)+'" cy="'+Y(x[1])+'" r="'+(x[0]===hi?6:4)+'" style="fill:'+(x[0]===hi?'var(--accent)':x[0]<2?'var(--amber)':'var(--ink)')+'"/>'});
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    vals.sort(function(a,b){return b[1]-a[1]});
    host.querySelector('[data-l]').innerHTML=vals.map(function(x,r){return '<button data-h="'+x[0]+'" aria-pressed="'+(x[0]===hi)+'"><span>'+(r+1)+'. '+m4_TN[x[0]]+'</span><b>'+(x[0]<2?'':'≈ ')+x[1].toFixed(x[0]<2?3:2)+'</b></button>'}).join('');
    host.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){var i=+b.dataset.h;hi=hi===i?-1:i;draw()}});
    m4_press(host.querySelectorAll('[data-j]'),function(b){return Math.abs(+b.dataset.j-G)<1e-9})}
  gi.oninput=draw;host.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){gi.value=b.dataset.j;draw()}});draw();
}

/* ---------- slide 36: minimum frame size as two bars on one time axis ---------- */
function m4_mfqModel(host){m4_css();host.classList.add('m4-w');var R=1e7,RT=[[1e7,'10 Mbps'],[1e8,'100 Mbps'],[1e9,'1 Gbps']];
  host.innerHTML='<p class="m4-wl">The top bar is how late news of a collision can reach A: a full round trip. The bottom bar is how long A keeps sending. A only hears the news if the bottom bar reaches the end of the top one. Shrink the frame and watch it fail.</p>'+
    '<div class="ctl" style="margin-top:0"><span class="lbl">Rate</span>'+RT.map(function(r){return '<button data-r="'+r[0]+'">'+r[1]+'</button>'}).join('')+'</div>'+
    m4_sl('p','Maximum T<sub>p</sub> =',1,50,0.1,25.6,' µs')+m4_sl('f','Frame size',0,1000,1,300,'')+'<div class="ctl" style="margin-top:4px"><button data-min>Set the frame to the minimum</button></div>'+
    '<div class="m4-read" data-rd></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-n></p>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},bytes=64;
  function v2b(v){return Math.max(8,Math.round(8*Math.pow(2,v/100)))}
  function b2v(b){return Math.round(100*Math.log(b/8)/Math.LN2)}
  function draw(){var Tp=+g('p').value,rt=2*Tp,bits=bytes*8,Tfr=bits/R*1e6,ok=Tfr>=rt-1e-9,Fmin=rt*1e-6*R,nar=m4_narrow(host),W=nar?400:600,x0=18,xe=W-18,T=Math.max(rt,Tfr)*1.1,X=function(u){return x0+u/T*(xe-x0)},fm=function(x){return m4_c(m4_fmt(x,2))};
    host.querySelector('[data-v=p]').textContent=m4_fmt(Tp,1);host.querySelector('[data-v=f]').textContent=m4_c(bytes)+' bytes = '+m4_c(bits)+' bits';m4_press(host.querySelectorAll('[data-r]'),function(b){return +b.dataset.r===R});
    host.querySelector('[data-rd]').innerHTML='<div>Round trip 2 × T<sub>p</sub><b>'+fm(rt)+' µs</b></div><div>A sends for T<sub>fr</sub> = F / R<b>'+fm(Tfr)+' µs</b></div><div>F<sub>min</sub> = 2 × T<sub>p</sub> × R<b>'+fm(Fmin)+' bits = '+fm(Fmin/8)+' bytes</b></div>';
    var s='<svg data-mw="1" viewBox="0 0 '+W+' 164" role="img" aria-label="Round trip time against frame time"><g font-size="14">';
    s+='<text x="'+x0+'" y="16" style="font-size:14px">news of a collision can return as late as</text><rect x="'+X(0)+'" y="24" width="'+(X(rt)-X(0))+'" height="22" rx="3" style="fill:none;stroke:var(--ink);stroke-dasharray:5 4"/><text x="'+(X(rt)-6)+'" y="40" text-anchor="end" style="font-size:14px;font-weight:600">2 × T<tspan baseline-shift="sub" style="font-size:9px">p</tspan></text>';
    s+='<text x="'+x0+'" y="74" style="font-size:14px">A is sending (and listening)</text><rect x="'+X(0)+'" y="82" width="'+Math.max(2,X(Tfr)-X(0))+'" height="22" rx="3" style="fill:var(--'+(ok?'good':'accent')+'-soft);stroke:var(--'+(ok?'good':'accent')+');stroke-width:2"/>';
    if(!ok)s+='<rect x="'+X(Tfr)+'" y="82" width="'+(X(rt)-X(Tfr))+'" height="22" style="fill:var(--bad-soft);stroke:var(--bad);stroke-dasharray:3 3"/><text x="'+((X(Tfr)+X(rt))/2)+'" y="122" text-anchor="middle" style="font-size:13px;fill:var(--bad);font-weight:600">A has stopped: deaf here</text>';
    s+='<line x1="'+X(rt)+'" y1="20" x2="'+X(rt)+'" y2="110" style="stroke:var(--ink);stroke-width:1.5"/><line class="ln" x1="'+x0+'" y1="134" x2="'+xe+'" y2="134"/><text x="'+x0+'" y="152" style="font-size:13px">0</text><text x="'+X(rt)+'" y="152" text-anchor="middle" style="font-size:13px">'+fm(rt)+' µs</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML=ok?'A sends for '+fm(Tfr)+' µs, at least the '+fm(rt)+' µs round trip, so A is <b>still sending</b> when news of any collision gets back. '+(Math.abs(bits-Fmin)<0.5?'This is exactly the minimum: '+fm(Fmin)+' bits'+(R===1e7&&Math.abs(Tp-25.6)<1e-9?', Ethernet\'s 64 bytes.':'.'):'The minimum here is '+fm(Fmin)+' bits.'):'A stops after '+fm(Tfr)+' µs, but a collision at the far end can take '+fm(rt)+' µs to come back. In the red gap A is no longer listening, so it <b>misses the collision</b> and thinks the frame got through. It needs at least <b>'+fm(Fmin)+' bits</b>.'}
  g('p').oninput=draw;g('f').oninput=function(){bytes=v2b(+g('f').value);draw()};
  host.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){R=+b.dataset.r;draw()}});
  host.querySelector('[data-min]').onclick=function(){bytes=Math.ceil(2*(+g('p').value)*1e-6*R/8-1e-9);var v=b2v(bytes);g('f').value=Math.min(1000,v);draw()};
  g('f').value=b2v(bytes);draw();
}

/* ---------- slide 41: the slide's energy-level figure, scrub the time ---------- */
function m4_enModel(host){m4_css();host.classList.add('m4-w');
  var SEG=[[0.3,3.0,1,0],[3.9,4.6,2],[4.9,5.6,2],[6.6,9.4,1,1]];
  host.innerHTML='<p class="m4-wl">This is the energy picture from your slide. A\'s signal is the lower layer, B\'s the upper one. Drag the time and read what a listening station measures, and what it concludes.</p>'+
    m4_sl('t','Time:',0,10,0.05,4.2,'')+'<div class="dg" data-o style="margin-top:6px"></div><div class="m4-read" data-rd></div><p class="note" data-n></p>';
  var ti=host.querySelector('[data-i=t]');
  function at(t){for(var i=0;i<SEG.length;i++)if(t>=SEG[i][0]&&t<SEG[i][1])return SEG[i];return null}
  function draw(){var t=+ti.value,nar=m4_narrow(host),W=nar?400:600,x0=30,xe=W-14,yb=150,u=42,X=function(v){return x0+v/10*(xe-x0)},sg=at(t),lv=sg?sg[2]:0;
    host.querySelector('[data-v=t]').textContent=m4_fmt(t,2);
    var s='<svg data-mw="1" viewBox="0 0 '+W+' 196" role="img" aria-label="Energy level on the medium over time"><g font-size="14">';
    s+=m4_arrow(x0,yb,x0,14)+m4_arrow(x0,yb,xe,yb)+'<text x="'+(x0+8)+'" y="20" style="font-size:13px">Energy</text><text x="'+xe+'" y="'+(yb+38)+'" text-anchor="end" style="font-size:13px">Time</text>';
    SEG.forEach(function(g){var w=X(g[1])-X(g[0]);if(g[2]===1){var c=g[3]?'amber':'accent';s+='<rect x="'+X(g[0])+'" y="'+(yb-u)+'" width="'+w+'" height="'+u+'" style="fill:var(--'+c+'-soft);stroke:var(--'+c+')"/><text x="'+((X(g[0])+X(g[1]))/2)+'" y="'+(yb+20)+'" text-anchor="middle" style="font-size:13px">'+(nar?'Frame':'Frame transmission')+'</text>'}
      else s+='<rect x="'+X(g[0])+'" y="'+(yb-u)+'" width="'+w+'" height="'+u+'" style="fill:var(--accent-soft);stroke:var(--accent)"/><rect x="'+X(g[0])+'" y="'+(yb-2*u)+'" width="'+w+'" height="'+u+'" style="fill:var(--amber-soft);stroke:var(--amber)"/>'});
    s+='<text x="'+X(4.75)+'" y="'+(yb-2*u-16)+'" text-anchor="middle" style="font-size:13px;font-weight:600;fill:var(--bad)">Collision</text>';
    [3.45,4.75,6.1].forEach(function(v){s+='<text x="'+X(v)+'" y="'+(yb+20)+'" text-anchor="middle" style="font-size:12px;fill:var(--muted)">Idle</text>'});
    s+='<line x1="'+X(t)+'" y1="16" x2="'+X(t)+'" y2="'+(yb+4)+'" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:4 3"/><circle cx="'+X(t)+'" cy="'+(yb-lv*u)+'" r="6" style="fill:'+(lv===2?'var(--bad)':'var(--ink)')+'"/>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var who=lv===0?'nobody':lv===2?'A and B together':sg[3]?'B':'A';
    host.querySelector('[data-rd]').innerHTML='<div>Energy level<b>'+['Zero','Normal','Double'][lv]+'</b></div><div>Signals on the medium<b>'+who+'</b></div>';
    host.querySelector('[data-n]').innerHTML=lv===0?'<b>Zero energy: the channel is idle.</b> A station with a frame may send now (a 1-persistent one sends at once).':lv===1?'<b>Normal energy: one frame is on the medium.</b> The channel is busy, so other stations wait. The sender itself hears only its own signal: no collision.':'<b>Double energy: two signals added together.</b> That is a collision. A station that is sending stops, sends a short jamming signal, and backs off.'}
  ti.oninput=draw;draw();
}

/* ---------- hooks ---------- */
function m4_sp(id,s){var h=document.getElementById(id);h.classList.add('only-last');stepPlayer(h,s.steps)}
Object.assign(AFTER,{
  m4_coll:function(){m4_collModel(document.getElementById('m4coll'))},
  m4_tax:function(){m4_taxModel(document.getElementById('m4tax'))},
  m4_pure:function(){m4_figModel(document.getElementById('m4pfig'),'pure')},
  m4_aflow:function(s){m4_sp('m4aflow',s)},
  m4_backoff:function(){m4_backoffModel(document.getElementById('m4boff'))},
  m4_vulnP:function(){m4_vulnPure(document.getElementById('m4vuln'))},
  m4_vulnS:function(){m4_vulnSlot(document.getElementById('m4vuln2'))},
  m4_cfq:function(){m4_cfqModel(document.getElementById('m4cfq'))},
  m4_slot:function(){m4_figModel(document.getElementById('m4sfig'),'slot')},
  m4_curve:function(){m4_curve(document.getElementById('m4curve'))},
  m4_alab:function(){m4_alohaFig(document.getElementById('m4lab1'))},
  m4_thq:function(){m4_fpsModel(document.getElementById('m4thq'),false)},
  m4_slq:function(){m4_fpsModel(document.getElementById('m4slq'),true)},
  m4_dra:function(){m4_drill(document.getElementById('m4dra'),m4_DA)},
  m4_cs:function(){m4_csModel(document.getElementById('m4cs'))},
  m4_why:function(s){m4_sp('m4why',s)},
  m4_sense:function(){m4_sense(document.getElementById('m4sense'))},
  m4_d4:function(){m4_followModel(document.getElementById('m4d4'))},
  m4_race:function(){m4_race(document.getElementById('m4race'))},
  m4_pp:function(){m4_ppFig(document.getElementById('m4pp'))},
  m4_tput:function(){m4_tputModel(document.getElementById('m4tput'))},
  m4_first:function(s){m4_sp('m4first',s)},
  m4_abort:function(){m4_abortDemo(document.getElementById('m4abort'))},
  m4_snake:function(){m4_snake(document.getElementById('m4snake'))},
  m4_mfq:function(){m4_mfqModel(document.getElementById('m4mfq'))},
  m4_lab:function(){m4_lab(document.getElementById('m4lab'))},
  m4_cdflow:function(s){m4_sp('m4cdflow',s)},
  m4_en:function(){m4_enModel(document.getElementById('m4en'))},
  m4_drc:function(){m4_drill(document.getElementById('m4drc'),m4_DC)}
});

Object.assign(WN3,{
  m4_coll:'Model: A and B send 8-bit frames as voltages (+1 for 1, -1 for 0); toggles for who talks and a slider for B\'s start (0 to 10 bit times after A). The cable carries A + B; any overlapping bit time shows 0 or +/-2 and the receiver reads "?", so both frames are lost. Default: both start together, 8 of 8 overlap; at 8 or more bit times apart both arrive cleanly.',
  m4_tax:'The slide\'s taxonomy tree (random access: ALOHA, CSMA, CSMA/CD, CSMA/CA; controlled: reservation, polling, token passing; channelization: FDMA, TDMA, CDMA) with a button per protocol; each draws how three stations share one channel over time (collisions only in the random-access family).',
  m4_pure:'The slide\'s pure ALOHA figure (4 stations, 8 frames) with draggable frames; survivors are recomputed live (any overlap kills both) and grey bands mark collision durations. Default: 2 of 8 survive (Station 1 first frame, Station 3 last frame).',
  m4_aflow:'Step-through of the pure ALOHA flowchart: send, wait time-out 2Tp, no ACK, K=K+1, abort if K>Kmax (15), else R from 0..2^K-1, wait TB=R×Tp, resend; scenario R=1 then R=2 then success.',
  m4_backoff:'Backoff model on the slide example: distance slider (default 600 km at 3e8 m/s, Tp = 2 ms) and K slider (default 2); dots show every TB = R x Tp, R in 0..2^K-1 (K=2: 0, 2, 4, 6 ms); "Two stations pick R" draws R for A and B and says whether they collide again (chance 1 in 2^K).',
  m4_vulnP:'The slide\'s pure ALOHA vulnerable-time figure: B fixed from t to t+Tfr, A and C draggable (defaults t-0.8Tfr and t+0.75Tfr, both colliding). A frame hits B when its start is strictly within Tfr of t, so the vulnerable time is 2 x Tfr; captions read "A\'s end collides with B\'s beginning" etc.',
  m4_vulnS:'The slide\'s slotted ALOHA vulnerable-time figure: A in the slot before t, B in the slot from t; slider/drag for when C\'s frame becomes ready (default t-0.5Tfr). C starts at the next slot boundary; ready in (t-Tfr, t] means it lands in B\'s slot and B collides with C. Vulnerable time Tfr.',
  m4_cfq:'Window model on a fixed -10..12 ms axis: frame bits slider (default 200), rate buttons (default 200 kbps), pure/slotted. Tfr = bits/rate (default 1 ms); vulnerable time 2Tfr pure (2 ms), Tfr slotted. Pure: no other station may start in the Tfr before or during the frame.',
  m4_slot:'The slide\'s slotted ALOHA figure (4 stations, 8 frames, 6 slots) with frames draggable into whole slots; survivors recomputed live. Default: 4 of 8 survive (slot 2 has Stations 2 and 3, slot 3 has Stations 1 and 4).',
  m4_curve:'Plot of S = G e^-2G (pure) and S = G e^-G (slotted) with a G slider; peaks 0.184 at G=1/2 and 0.368 at G=1.',
  m4_alab:'Static figure, two small multiples, no controls: a seeded random-traffic sample over 20 frame times for pure ALOHA at G = 1/2 and slotted ALOHA at G = 1 (green frames get through, red collide), with the measured S over 3000 frame times next to the formula: pure G e^-2G = 0.184, slotted G e^-G = 0.368 (the peaks). Point: random traffic lands on the formula.',
  m4_thq:'Model under the slide table: offered frames/s slider (default 500) on the 200-bit, 200-kbps channel (Tfr 1 ms): G = offered x 1 ms, S = G e^-2G, survivors = S x offered (slide method: 1000 gives 135, 500 gives 92, 250 gives 38); 10x10 grid shows round(100 S) survivors per 100 offered and the matching table row highlights.',
  m4_slq:'Same offered-load model with pure and slotted side by side: slotted S = G e^-G; slide rows 1000: 0.368/368, 500: 0.303/151 (exactly 151.6), 250: 0.195/49; pure 135/92/38.',
  m4_dra:'Practice slide. ALOHA drill with random problems: vulnerable time, G/S/survivors from frames per second (survivors = S x frames offered, as on the slides; S/Tfr also accepted), max successful frames/s, backoff count and longest TB. Use DL.aloha and DL.backoff to verify.',
  m4_cs:'Model: B starts a 10 us frame at 0, C is Tp = 5 us away; slider for when C wants to send (default 2 us) and CSMA/ALOHA toggle. CSMA: before 5 us C hears idle and collides, 5 to 15 us it hears busy and waits, after 15 us it sends safely. ALOHA: collides anywhere before 15 us.',
  m4_why:'Step-through space-time diagram: B senses idle and sends at t1, C senses idle at t2 before B\'s bit arrives, signals collide, plain CSMA keeps sending.',
  m4_sense:'Slider of time since A started (in Tp units); stations B (0.25), C (0.6), D (1.0) turn busy when A\'s first bit reaches them; vulnerable time is Tp.',
  m4_d4:'D4 model: Tp slider (default 5 us), Tfr slider (default 10 us), time scrubber and play; the frame stretches along the cable. First bit arrives at Tp = 5, last bit Tfr = 10 after the first (at 15), medium busy Tfr + Tp = 15 us.',
  m4_race:'Persistence race: n waiting stations when channel goes idle; 1-persistent always collides (n≥2), nonpersistent re-senses at random times (collide if two within 1 slot), p-persistent sends per slot with probability p; stats over 2000 runs.',
  m4_pp:'Static figure: the professor\'s comparison table from slide 31 (Method, Channel busy, Channel idle, Collision chance, Efficiency) for 1-persistent (keep sensing; send at once; highest; high, used by Ethernet), nonpersistent (wait random time, sense again; send at once; low; lower, medium left idle) and p-persistent (wait for the next slot; send with probability p; reduced; good, best of both), the p-persistent row marked. Caption: p-persistent combines the advantages of the other two. No controls. DL.p_persistent computes collision chances for given n and p.',
  m4_tput:'The slide\'s throughput comparison chart with a G slider (0..9, default 1) and a ranked list at that G. ALOHA exact (pure 0.184 at G=1/2, slotted 0.368 at G=1); CSMA curves traced from the slide figure, about +/-0.02: 1-persistent peaks ~0.54 near G=1, 0.5-persistent ~0.70 at 1.5, 0.1-persistent ~0.91 at 2.5 and ~0.67 at 9, nonpersistent ~0.90 at 9, 0.01-persistent ~0.99 from G=3.',
  m4_first:'Step-through: A and C Tp=15 µs apart, A starts 0, C at 10; C detects at 15 and aborts (sent 5 µs), A detects at 25 and aborts (sent 25 µs).',
  m4_abort:'Toggle collision detection on the same A/C collision: with CD the channel clears by about 40 µs, without CD dead signal lasts until 85 µs.',
  m4_snake:'Bits-on-the-cable calculator (bits per meter = R/V, cable bit length, frame length in meters vs round trip). Example values: 100 Mbps gives 0.5 bit per meter, 200 m holds 100 bits; 1 Gbps on 50 m holds 250 bits.',
  m4_mfq:'Minimum frame model: rate buttons (default 10 Mbps), max Tp slider (default 25.6 us), frame size slider (default 64 bytes). Bars compare the round trip 2Tp (51.2 us) with Tfr = F/R; Fmin = 2 x Tp x R = 512 bits = 64 bytes; a smaller frame shows the red gap where A has stopped listening.',
  m4_lab:'Static space-time figure of class activity D7 (slides 44 and 45), complete on load: A at left and B at right, Tp = 25 µs; A sends 0 to 40 µs, B starts at 23 µs (it senses idle, A\'s first bit only reaches B at 25) and sends to 63 µs. Marks: B starts at 23, B detects at 25, A stops at 40, B\'s first bit reaches A at 48, so A never detects the collision. Tfr = 40 < 2Tp = 50. Optional: Play it runs the timeline once (holds at 23, 25, 40, 48), dragging on the time axis scrubs time. No sliders or presets; for other numbers use DL.csma_detect.',
  m4_cdflow:'Step-through of the CSMA/CD flowchart: persistence, transmit and receive, jam, K=K+1, K<15, R in 0..2^K-1, TB=R×Tfr; scenario R=1 then R=3 then success.',
  m4_en:'The slide\'s energy-level figure with a time scrubber: A\'s frame (normal), idle, two collision bursts (double = A + B), idle, B\'s frame. Readout: zero = idle (may send), normal = one frame (busy), double = collision (stop, jam, back off).',
  m4_drc:'Practice slide. CSMA/CD drill: minimum frame bits/bytes, can every collision be detected, who detects, scaling with rate, may B send, first/last bit timing. Use DL.csma, DL.csma_detect, DL.frame_follow.'
});

/* ---------- exact calculators for the tutor ---------- */
function m4_req(a,k){if(a==null||a[k]==null||a[k]==='')throw new Error('Missing '+k);var v=+a[k];if(!isFinite(v))throw new Error(k+' must be a number');return v}
DL.aloha=function(a){a=a||{};var mode=String(a.mode||'').toLowerCase();if(mode!=='pure'&&mode!=='slotted')throw new Error('mode must be "pure" or "slotted"');
  var Tfr=null;if(a.frame_bits!=null||a.rate_bps!=null){var b=m4_req(a,'frame_bits'),R=m4_req(a,'rate_bps');if(b<=0||R<=0)throw new Error('frame_bits and rate_bps must be positive');Tfr=b/R}
  var G=a.G!=null?m4_req(a,'G'):null;
  if(a.frames_per_s!=null){if(Tfr==null)throw new Error('frames_per_s needs frame_bits and rate_bps');G=m4_req(a,'frames_per_s')*Tfr}
  if(G!=null&&G<0)throw new Error('G must be ≥ 0');
  var o={mode:mode,Smax:mode==='pure'?Math.exp(-1)/2:Math.exp(-1),G_at_max:mode==='pure'?0.5:1};
  if(Tfr!=null){o.Tfr_s=Tfr;o.vulnerable_s=(mode==='pure'?2:1)*Tfr;o.capacity_frames_per_s=1/Tfr;o.max_success_frames_per_s=o.Smax/Tfr}
  if(G!=null){o.G=G;o.S=mode==='pure'?G*Math.exp(-2*G):G*Math.exp(-G);if(Tfr!=null)o.success_frames_per_s=o.S/Tfr;if(a.frames_per_s!=null)o.survive_slide_method_frames_per_s=o.S*a.frames_per_s}
  return o};
DL.aloha.doc='{mode:"pure"|"slotted", frame_bits?, rate_bps?, G? or frames_per_s?} -> {Tfr_s, vulnerable_s (2Tfr pure, Tfr slotted), G, S (G e^-2G or G e^-G), Smax, G_at_max, capacity_frames_per_s, success_frames_per_s (strict S/Tfr), survive_slide_method_frames_per_s (S x frames offered, what the slides and book print: 500 offered at G=1/2 gives 92), max_success_frames_per_s}';
DL.backoff=function(a){a=a||{};var K=m4_req(a,'K');if(K!==Math.floor(K)||K<0||K>15)throw new Error('K must be an integer from 0 to 15');
  var u;if(a.unit_s!=null)u=m4_req(a,'unit_s');else if(a.distance_m!=null){if(a.speed_mps==null)throw new Error('distance_m needs speed_mps');var v=m4_req(a,'speed_mps');if(v<=0)throw new Error('speed_mps must be positive');u=m4_req(a,'distance_m')/v}else throw new Error('Give unit_s (Tp or Tfr in seconds) or distance_m with speed_mps');
  if(!isFinite(u))throw new Error('unit must be a finite number');if(!(u>=0))throw new Error('unit must be ≥ 0');var N=Math.pow(2,K),o={K:K,unit_s:u,R_min:0,R_max:N-1,R_count:N,TB_max_s:(N-1)*u,aborts_after_K:15};
  if(N<=64){o.TB_values_s=[];for(var r=0;r<N;r++)o.TB_values_s.push(r*u)}return o};
DL.backoff.doc='{K (failed attempts, 0..15), unit_s (Tp for ALOHA, Tfr for CSMA/CD, finite, ≥ 0) or distance_m + speed_mps (both required, speed > 0)} -> {R_min 0, R_max 2^K-1, R_count, TB_values_s, TB_max_s}';
DL.csma=function(a){a=a||{};var R=m4_req(a,'rate_bps');if(R<=0)throw new Error('rate_bps must be positive');var V=a.speed_mps!=null?m4_req(a,'speed_mps'):2e8,Tp;if(V<=0)throw new Error('speed_mps must be positive');
  if(a.Tp_s!=null)Tp=m4_req(a,'Tp_s');else if(a.distance_m!=null)Tp=m4_req(a,'distance_m')/V;else throw new Error('Give Tp_s or distance_m');
  if(Tp<0)throw new Error('Tp must be ≥ 0');var o={Tp_s:Tp,vulnerable_s:Tp,round_trip_s:2*Tp,min_Tfr_s:2*Tp,min_frame_bits:2*Tp*R,min_frame_bytes:2*Tp*R/8};
  if(a.frame_bits!=null){var F=m4_req(a,'frame_bits');if(F<=0)throw new Error('frame_bits must be positive');o.Tfr_s=F/R;o.all_collisions_detected=o.Tfr_s>=2*Tp-1e-15;o.max_distance_m=F*V/(2*R)}return o};
DL.csma.doc='{rate_bps > 0, Tp_s ≥ 0 or distance_m (+speed_mps > 0, default 2e8), frame_bits? > 0} -> {Tp_s, vulnerable_s (=Tp), round_trip_s, min_Tfr_s (2Tp), min_frame_bits (2·Tp·R), min_frame_bytes, Tfr_s, all_collisions_detected (Tfr ≥ 2Tp), max_distance_m}';
DL.csma_detect=function(a){a=a||{};var Tp=m4_req(a,'Tp_s'),Tfr=m4_req(a,'Tfr_s'),tA=a.tA_s!=null?m4_req(a,'tA_s'):0,tB=m4_req(a,'tB_s');if(Tp<=0||Tfr<=0)throw new Error('Tp_s and Tfr_s must be positive');
  if(tB<tA)throw new Error('Name the stations so A starts first (tB_s ≥ tA_s)');var r=m4_cdCalc(Tp,Tfr,tB-tA),o={B_senses_busy:!r.collide&&r.bBusy,collide:r.collide,rule_Tfr_ge_2Tp:Tfr>=2*Tp-1e-15};
  if(!r.collide){o.B_start_s=tA+r.bStart;o.A_detects=false;o.B_detects=false;o.note=r.bBusy?'B senses busy and (1-persistent) starts when A\'s last bit has passed':'channel idle when B starts'}
  else{o.B_start_s=tB;o.meet_time_s=tA+r.meetT;o.meet_fraction_from_A=r.meetX;o.A_hears_B_s=tA+r.aHear;o.B_hears_A_s=tA+r.bHear;o.A_detects=r.aDet;o.B_detects=r.bDet;o.A_end_s=tA+Tfr;o.B_end_s=tB+Tfr}
  return o};
DL.csma_detect.doc='{Tp_s (A to B), Tfr_s, tA_s (default 0), tB_s (when B senses, ≥ tA)} -> {collide, B_senses_busy, B_start_s, meet_time_s, meet_fraction_from_A, A_hears_B_s, B_hears_A_s, A_detects, B_detects, rule_Tfr_ge_2Tp}';
DL.frame_follow=function(a){a=a||{};var Tp=m4_req(a,'Tp_s'),Tfr=m4_req(a,'Tfr_s');if(Tp<0||Tfr<=0)throw new Error('Tp_s ≥ 0 and Tfr_s > 0 required');return {first_bit_arrives_s:Tp,last_bit_after_first_s:Tfr,last_bit_arrives_s:Tfr+Tp,medium_busy_s:Tfr+Tp}};
DL.frame_follow.doc='{Tp_s, Tfr_s} -> {first_bit_arrives_s (Tp), last_bit_after_first_s (Tfr), last_bit_arrives_s, medium_busy_s (Tfr+Tp)}';
DL.bits_in_medium=function(a){a=a||{};var R=m4_req(a,'rate_bps'),V=a.speed_mps!=null?m4_req(a,'speed_mps'):2e8;if(R<=0||V<=0)throw new Error('rate_bps and speed_mps must be positive');
  var o={bits_per_meter:R/V,meters_per_bit:V/R};if(a.length_m!=null){var L=m4_req(a,'length_m');if(L<0)throw new Error('length_m must be ≥ 0');o.bit_length_of_medium=L*R/V;o.Tp_s=L/V;if(a.frame_bits!=null){var F=m4_req(a,'frame_bits');if(F<=0)throw new Error('frame_bits must be positive');o.frame_meters=F*V/R;o.a=o.bit_length_of_medium/F;o.Tfr_s=F/R}}return o};
DL.bits_in_medium.doc='{rate_bps > 0, speed_mps > 0 (default 2e8), length_m? ≥ 0, frame_bits? > 0 (used with length_m)} -> {bits_per_meter (R/V), meters_per_bit, bit_length_of_medium (L·R/V), Tp_s, frame_meters, a (= Lb/Fb = Tp/Tfr)}';
DL.minframe_scale=function(a){a=a||{};var b=m4_req(a,'base_bits'),R0=m4_req(a,'base_rate_bps'),R=m4_req(a,'rate_bps');if(b<=0||R0<=0||R<=0)throw new Error('all values must be positive');var x=b*R/R0;return {min_frame_bits:x,min_frame_bytes:x/8,Tfr_s:b/R0}};
DL.minframe_scale.doc='{base_bits, base_rate_bps, rate_bps} -> {min_frame_bits, min_frame_bytes} for the same network size (same Tp)';
DL.p_persistent=function(a){a=a||{};var n=m4_req(a,'n'),p=m4_req(a,'p');if(n<1||n!==Math.floor(n))throw new Error('n must be a positive integer');if(p<=0||p>1)throw new Error('p must be in (0,1]');
  var idle=Math.pow(1-p,n),succ=n*p*Math.pow(1-p,n-1);return {idle_slot:idle,success_slot:succ,collision_slot:1-idle-succ,collision_given_attempt:(1-idle-succ)/(1-idle),mean_idle_slots_before_first_attempt:idle/(1-idle)}};
DL.p_persistent.doc='{n waiting stations, p} -> per-slot probabilities {idle_slot, success_slot, collision_slot, collision_given_attempt, mean_idle_slots_before_first_attempt}';
DL.slotted_stations=function(a){a=a||{};if(!Array.isArray(a.p)||!a.p.length)throw new Error('p must be a non-empty array of probabilities');var ps=a.p.map(function(x){x=+x;if(!(x>=0&&x<=1))throw new Error('each p must be in [0,1]');return x});
  var each=ps.map(function(pi,i){return ps.reduce(function(acc,pj,j){return j===i?acc*pi:acc*(1-pj)},1)});return {per_station:each,total:each.reduce(function(s,x){return s+x},0)}};
DL.slotted_stations.doc='{p:[pA,pB,...]} -> {per_station: success probability per slot (own p × others silent), total network throughput}';

CH3_SCOPE+='Module 4 covers random access: MAC on broadcast links, the multiple-access problem and the three families, pure ALOHA (time-out 2Tp, binary exponential backoff R in 0..2^K-1, TB = R×Tp, Kmax 15, vulnerable time 2Tfr, S = G e^-2G, max 0.184 at G = 1/2), slotted ALOHA (vulnerable Tfr, S = G e^-G, max 0.368 at G = 1), CSMA (vulnerable time Tp), the 1-persistent, nonpersistent and p-persistent methods and their throughput, CSMA/CD (jam, TB = R×Tfr, K < 15, energy levels, minimum frame Tfr ≥ 2Tp giving 512 bits at 10 Mbps, 1-persistent CSMA/CD = traditional Ethernet) and a CSMA/CA preview; ';
LESSON.keyPoints.push(
  'The vulnerable time is <mark>2 × T<sub>fr</sub></mark> in pure ALOHA, T<sub>fr</sub> in slotted ALOHA and T<sub>p</sub> in CSMA. Pure ALOHA peaks at 18.4% throughput when G = ½, and slotted ALOHA at 36.8% when G = 1.',
  'CSMA/CD only hears a collision while sending, so <mark>T<sub>fr</sub> ≥ 2 × T<sub>p</sub></mark>: at 10 Mbps that is 512 bits = 64 bytes, Ethernet\'s minimum frame.',
  'After K failed attempts, a station picks R from 0 to 2<sup>K</sup> − 1 and waits R × T<sub>p</sub> (ALOHA) or R × T<sub>fr</sub> (CSMA/CD). Classic Ethernet is 1-persistent CSMA/CD.'
);

/* ---------- book questions (Chapter 3, random access) ---------- */
QB.push(
{id:'Q3-19',src:'Book (Forouzan 6e), Ch. 3, Q3-19; also asked as class activity E1, first part on Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12',sec:4,kind:'mcq',form:'Original: multiple choice',ansFrom:'ours',
 prompt:'<p>Which of the following is a <b>random-access</b> protocol?</p>',
 o:['CSMA/CD','Polling','TDMA'],a:0,
 why:'<b>CSMA/CD</b> is random access: stations compete and nobody is in charge.',
 whyNot:{1:'Polling is <b>controlled access</b>: a primary station decides who sends.',2:'TDMA is <b>channelization</b>: the channel is split into time slots.'}},

{id:'Q3-20',src:'Book (Forouzan 6e), Ch. 3, Q3-20; also asked as class activity D1 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15',imp:1,keyWhy:'M4 slide 15 class activity D1',sec:4,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>Stations in a <b>pure</b> Aloha network send frames of <b>1000 bits</b> at <b>1 Mbps</b>. What is the vulnerable time? Answer in ms.</p>',
 answers:['2'],norm:'num',num:2,tol:0.001,unit:'ms',placeholder:'ms',
 hints:[{match:'^\\s*1\\b',msg:'1 ms is T<sub>fr</sub>, the slotted answer. Pure is twice that.'},{match:'^\\s*2000',msg:'That\'s in µs. The question wants ms.'}],
 why:'T<sub>fr</sub> = 1000 / 10⁶ = <b>1 ms</b>. Pure ALOHA\'s vulnerable time is 2 × T<sub>fr</sub> = <b>2 ms</b>.'},

{id:'Q3-21',src:'Book (Forouzan 6e), Ch. 3, Q3-21; also asked as class activity D2 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 19',imp:1,keyWhy:'M4 slide 19 class activity D2',sec:4,kind:'fill',form:'Converted: step by step',ansFrom:'ours',
 orig:'In a pure Aloha network with G = 1/2, how is the throughput affected in each of the following cases? a. G is increased to 1. b. G is decreased to 1/4.',
 prompt:'<p>A pure Aloha network runs at <b>G = ½</b> (S = 0.184). Work out the new throughput in each case.</p>',
 parts:[{label:'a. S when G rises to 1',num:0.135,tol:0.01,ph:'3 decimals'},{label:'a. So the throughput…',sel:['increases','decreases','stays the same'],a:1},
        {label:'b. S when G falls to ¼',num:0.152,tol:0.01,ph:'3 decimals'},{label:'b. So the throughput…',sel:['increases','decreases','stays the same'],a:1}],
 why:'S = G·e<sup>−2G</sup>. <b>a.</b> 1 × e<sup>−2</sup> = <b>0.135</b>, down from 0.184: more frames, more collisions. <b>b.</b> ¼ × e<sup>−½</sup> = <b>0.152</b>, also down: too few frames, the channel sits idle. G = ½ is the maximum, so moving either way lowers throughput.'},

{id:'Q3-22',src:'Book (Forouzan 6e), Ch. 3, Q3-22; also asked as class activity D4 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 27',imp:1,keyWhy:'M4 slide 27 class activity D4',sec:4,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>The propagation delay in a broadcast network is <b>5 μs</b> and the frame transmission time is <b>10 μs</b>.</p><p>a. How long does it take for the first bit to reach the destination?<br>b. How long does it take for the last bit to reach the destination after the first bit has arrived?<br>c. How long is the network involved with this frame (vulnerable to collision)?</p>',
 parts:[{label:'a (μs)',num:5,tol:0.001,ph:'μs'},{label:'b (μs)',num:10,tol:0.001,ph:'μs',hints:[{match:'^\\s*15',msg:'15 μs is when the last bit arrives counted from the start. The question asks after the first bit arrived.'}]},{label:'c (μs)',num:15,tol:0.001,ph:'μs',hints:[{match:'^\\s*20',msg:'One way only: T<sub>fr</sub> + T<sub>p</sub>.'}]}],
 why:'<b>a.</b> The first bit just travels: T<sub>p</sub> = <b>5 μs</b>. <b>b.</b> The last bit leaves 10 μs after the first and travels the same path, so it arrives <b>10 μs</b> after the first. <b>c.</b> From the first bit leaving to the last bit arriving: T<sub>fr</sub> + T<sub>p</sub> = <b>15 μs</b>.'},

{id:'Q3-23',src:'Book (Forouzan 6e), Ch. 3, Q3-23; also asked as class activity D5, first part on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37',sec:4,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'Assume the propagation delay in a broadcast network is 3 μs and the frame transmission time is 5 μs. Can the collision be detected no matter where it occurs?',
 prompt:'<p>The propagation delay in a broadcast network is <b>3 μs</b> and the frame transmission time is <b>5 μs</b>. Can a collision be detected no matter where it occurs?</p>',
 o:['Yes, because the frame time is longer than the propagation delay','No, because the frame time is less than 2 × 3 = 6 μs','Yes, because collisions are detected by the receiver','No, because collisions can never be detected on a broadcast network'],a:1,
 why:'CSMA/CD needs T<sub>fr</sub> ≥ 2 × T<sub>p</sub> = <b>6 μs</b>. With 5 μs, a collision near the far end can return after the sender has finished, so it goes unnoticed.',
 whyNot:{0:'Longer than one-way isn\'t enough. The news has to come back: a round trip.',2:'In CSMA/CD the <b>sender</b> detects collisions, while it is still sending.',3:'CSMA/CD detects them fine when the frame is long enough.'}},

{id:'P3-13',src:'Book (Forouzan 6e), Ch. 3, P3-13',sec:4,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>Only three stations are active in a slotted Aloha network: A, B and C. In each slot they generate a frame with probabilities p<sub>A</sub> = 0.2, p<sub>B</sub> = 0.3 and p<sub>C</sub> = 0.4.</p><p>a. What is the throughput of each station? b. What is the throughput of the network?</p>',
 parts:[{label:'a. A',num:0.084,tol:0.01,ph:'probability'},{label:'a. B',num:0.144,tol:0.01,ph:'probability'},{label:'a. C',num:0.224,tol:0.01,ph:'probability'},{label:'b. Network',num:0.452,tol:0.01,ph:'probability'}],
 why:'In slotted Aloha a station succeeds in a slot only if it sends and the others stay silent. A: 0.2 × 0.7 × 0.6 = <b>0.084</b>. B: 0.3 × 0.8 × 0.6 = <b>0.144</b>. C: 0.4 × 0.8 × 0.7 = <b>0.224</b>. The network: 0.084 + 0.144 + 0.224 = <b>0.452</b> successful frames per slot.',
 note:'Your slides don\'t do per-station probabilities. You only need the slotted rule (a slot works only if exactly one station sends) and multiplying independent probabilities.'},

{id:'P3-16',src:'Book (Forouzan 6e), Ch. 3, P3-16',sec:4,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>One useful LAN parameter is the number of bits that fit in 1 meter of the medium, n<sub>b/m</sub>. Find it if the data rate is <b>100 Mbps</b> and the propagation speed is <b>2 × 10⁸ m/s</b>.</p>',
 answers:['0.5'],norm:'num',num:0.5,tol:0.001,unit:'bits/m',placeholder:'bits per meter',
 hints:[{match:'^\\s*2\\b',msg:'2 is meters per bit. Bits per meter is R / V.'}],
 why:'n<sub>b/m</sub> = R / V = 10⁸ / (2 × 10⁸) = <b>0.5 bit per meter</b>. Put another way, each bit is 2 m long on the cable.'},

{id:'P3-17',src:'Book (Forouzan 6e), Ch. 3, P3-17',sec:4,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>The bit length of the medium, L<sub>b</sub>, is how many bits the medium holds at any time. Find it for a <b>100 Mbps</b> LAN where the two stations are <b>200 m</b> apart and the propagation speed is <b>2 × 10⁸ m/s</b>.</p>',
 answers:['100'],norm:'num',num:100,tol:0.001,unit:'bits',placeholder:'bits',
 hints:[{match:'^\\s*400',msg:'That uses 2 m per bit the wrong way. L<sub>b</sub> = L<sub>m</sub> × n<sub>b/m</sub> = 200 × 0.5.'},{match:'^\\s*1\\b',msg:'That\'s T<sub>p</sub> in μs. Multiply by the rate to get bits.'}],
 why:'L<sub>b</sub> = L<sub>m</sub> × n<sub>b/m</sub> = 200 × 0.5 = <b>100 bits</b>. Same thing via time: T<sub>p</sub> = 200 / 2 × 10⁸ = 1 μs, and 1 μs × 100 Mbps = 100 bits.'},

{id:'P3-18',src:'Book (Forouzan 6e), Ch. 3, P3-18',sec:4,kind:'written',form:'Original: written',ansFrom:'ours',
 prompt:'<p>The parameter a is the number of frames that fit in the medium between two stations, a = T<sub>p</sub> / T<sub>fr</sub>. Another definition is a = L<sub>b</sub> / F<sub>b</sub>, where L<sub>b</sub> is the bit length of the medium and F<sub>b</sub> is the frame length in bits. Show that the two definitions are equivalent.</p>',
 model:'<p>Let L<sub>m</sub> be the medium length, V the propagation speed and R the data rate. Then T<sub>p</sub> = L<sub>m</sub> / V and T<sub>fr</sub> = F<sub>b</sub> / R.</p><p>So T<sub>p</sub> / T<sub>fr</sub> = (L<sub>m</sub> / V) / (F<sub>b</sub> / R) = (L<sub>m</sub> × R / V) / F<sub>b</sub>.</p><p>But L<sub>m</sub> × R / V is the bit length of the medium, L<sub>b</sub> (length times bits per meter). So T<sub>p</sub> / T<sub>fr</sub> = L<sub>b</sub> / F<sub>b</sub>.</p>',
 points:['T<sub>p</sub> = L<sub>m</sub> / V','T<sub>fr</sub> = F<sub>b</sub> / R','Divide: T<sub>p</sub>/T<sub>fr</sub> = L<sub>m</sub>·R / (V·F<sub>b</sub>)','Recognise L<sub>m</sub>·R/V = L<sub>b</sub> (bits per meter R/V times length), so a = L<sub>b</sub>/F<sub>b</sub>'],
 why:'Both are the same ratio, measured once in time and once in bits.'},

{id:'P3-19',src:'Book (Forouzan 6e), Ch. 3, P3-19',sec:4,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>In a bus CSMA/CD network with a data rate of <b>10 Mbps</b>, a collision occurs <b>20 μs</b> after the first bit of the frame leaves the sending station. How long must the frame be so the sender can detect the collision? Answer in bits.</p>',
 answers:['400'],norm:'num',num:400,tol:0.001,unit:'bits',placeholder:'bits',
 hints:[{match:'^\\s*200\\b',msg:'The collision happens 20 μs out, but the news still has to travel back to the sender: another 20 μs.'},{match:'^\\s*50\\b',msg:'That\'s in bytes. The question asks for bits.'}],
 why:'The collision happens 20 μs into the trip, and the collided signal needs another 20 μs to come back. The sender must still be sending at 2 × 20 = <b>40 μs</b>, so the frame needs at least 10 Mbps × 40 μs = <b>400 bits</b> (50 bytes).',
 note:'This reads "occurs 20 μs after" as the time the first bits meet out on the cable. If you read it as the moment the sender hears the collision, the answer would be 200 bits. The round-trip reading matches how your slides treat collision detection.'},

{id:'P3-20',src:'Book (Forouzan 6e), Ch. 3, P3-20; also asked as class activity D6 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 42',imp:1,keyWhy:'M4 slide 42 class activity D6',sec:4,kind:'tf',form:'Converted: true or false',ansFrom:'ours',
 orig:'Assume that there are only two stations, A and B, in a bus CSMA/CD network. The distance between the two stations is 2000 m and the propagation speed is 2 × 10^8 m/s. If station A starts transmitting at time t1: a. Does the protocol allow station B to start transmitting at time t1 + 8 μs? If the answer is yes, what will happen? b. Does the protocol allow station B to start transmitting at time t1 + 11 μs? If the answer is yes, what will happen?',
 prompt:'<p>A and B are on a bus CSMA/CD network, <b>2000 m</b> apart, propagation speed <b>2 × 10⁸ m/s</b>. A starts transmitting at t<sub>1</sub>. True or false?</p>',
 st:[{t:'The propagation time between A and B is 10 μs.',a:true,why:'2000 / (2 × 10⁸) = 10 μs.'},
     {t:'B may start at t<sub>1</sub> + 8 μs.',a:true,why:'A\'s first bit hasn\'t reached B yet, so B senses idle.'},
     {t:'If B starts at t<sub>1</sub> + 8 μs, both frames get through.',a:false,why:'The signals meet on the cable: a collision, and both frames are destroyed.'},
     {t:'B may start at t<sub>1</sub> + 11 μs.',a:false,why:'A\'s signal reached B at t<sub>1</sub> + 10 μs, so B senses busy and must wait.'}],
 why:'Everything hangs on T<sub>p</sub> = 10 μs: before it, B hears idle and collides; after it, B hears A and waits.'},

{id:'P3-21',src:'Book (Forouzan 6e), Ch. 3, P3-21',sec:4,kind:'fill',form:'Converted: step by step',ansFrom:'ours',
 orig:'There are only two stations, A and B, in a bus 1-persistence CSMA/CD network with Tp = 25.6 μs and Tfr = 51.2 μs. Station A has a frame to send to station B. The frame is unsuccessful 2 times and succeeds on the third try. Draw a time-line diagram for this problem. Assume that the R is 1 and 2, respectively, and ignore the time for sending a jamming signal.',
 prompt:'<p>A bus 1-persistent CSMA/CD network has T<sub>p</sub> = <b>25.6 μs</b> and T<sub>fr</sub> = <b>51.2 μs</b>. Station A fails twice and succeeds on the third try. After the failures it draws R = <b>1</b>, then R = <b>2</b>. Ignore the jamming time. Use your slides\' rule T<sub>B</sub> = R × T<sub>fr</sub>.</p>',
 parts:[{label:'After the 1st failure, R is chosen from',sel:['{0, 1}','{0, 1, 2}','{0, 1, 2, 3}','{1, 2}'],a:0},{label:'1st backoff T<sub>B</sub> (μs)',num:51.2,tol:0.001,ph:'μs'},
        {label:'After the 2nd failure, R is chosen from',sel:['{0, 1}','{0, 1, 2}','{0, 1, 2, 3}','{1, 2, 3, 4}'],a:2},{label:'2nd backoff T<sub>B</sub> (μs)',num:102.4,tol:0.001,ph:'μs'},
        {label:'Minimum frame time this network needs (μs)',num:51.2,tol:0.001,ph:'μs'}],
 why:'After the 1st failure K = 1, so R ∈ {0, 1}; R = 1 gives T<sub>B</sub> = 1 × 51.2 = <b>51.2 μs</b>. After the 2nd, K = 2, so R ∈ {0, 1, 2, 3}; R = 2 gives <b>102.4 μs</b>. The timeline: send, detect, abort, wait 51.2 μs, sense (1-persistent), send, detect, abort, wait 102.4 μs, sense, send the whole 51.2 μs frame with no collision. T<sub>fr</sub> = 2 × T<sub>p</sub> exactly, so every collision is detected.',
 note:'The book asks for a drawn timeline but doesn\'t say when B transmits, so the exact detection times can\'t be fixed. This version asks for the parts that are fully determined. Some versions use T<sub>B</sub> = R × T<sub>p</sub> instead (25.6 and 51.2 μs).'},

{id:'P3-22',src:'Book (Forouzan 6e), Ch. 3, P3-22; also asked as class activity D7 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44',imp:1,keyWhy:'M4 slide 44 class activity D7',sec:4,kind:'tf',form:'Converted: true or false',ansFrom:'ours',
 orig:'To understand why we need to have a minimum frame size Tfr = 2 × Tp in a CDMA/CD network, assume we have a bus network with only two stations, A and B, in which Tfr = 40 μs and Tp = 25 μs. Station A starts sending a frame at time t = 0.0 μs, and station B starts sending a frame at t = 23.0 μs. Answer the following questions: a. Do frames collide? b. If the answer to part a is yes, does station A detect collision? c. If the answer to part a is yes, does station B detect collision?',
 prompt:'<p>A bus with two stations: T<sub>fr</sub> = <b>40 μs</b>, T<sub>p</sub> = <b>25 μs</b>. A starts sending at <b>0 μs</b> and B at <b>23 μs</b>. True or false?</p>',
 st:[{t:'a. The frames collide.',a:true,why:'At 23 μs B senses idle, because A\'s first bit arrives only at 25 μs.'},
     {t:'b. A detects the collision.',a:false,why:'B\'s first bit reaches A at 23 + 25 = 48 μs, but A finished at 40 μs.'},
     {t:'c. B detects the collision.',a:true,why:'A\'s first bit reaches B at 25 μs while B sends until 63 μs.'}],
 why:'T<sub>fr</sub> = 40 &lt; 2 × T<sub>p</sub> = 50, so A can finish before the collision gets back. That\'s exactly why the minimum frame size exists.'},

{id:'P3-23',src:'Book (Forouzan 6e), Ch. 3, P3-23',sec:4,kind:'fill',form:'Converted: step by step',ansFrom:'ours',
 orig:'In a bus 1-persistence CSMA/CD with Tp = 50 μs and Tfr = 120 μs, there are two stations A and B. Both stations start sending frames to each other at the same time. Because the frames collide, each station tries to retransmit. Station A comes out with R = 0 and station B with R = 1. Ignore any other delay including the delay for sending jamming signals. Do the frames collide again? Draw a time-line diagram to prove your claim. Does the generation of a random number help avoid collision in this case?',
 prompt:'<p>A bus 1-persistent CSMA/CD network, T<sub>p</sub> = <b>50 μs</b>, T<sub>fr</sub> = <b>120 μs</b>. A and B both start sending at 0. After the collision A draws R = <b>0</b> and B draws R = <b>1</b>. Ignore jamming. Use T<sub>B</sub> = R × T<sub>fr</sub>. Follow the timeline in μs.</p>',
 parts:[{label:'When each station detects the collision and aborts',num:50,tol:0.001,ph:'μs'},
        {label:'When A\'s retry actually starts (it senses B\'s dying signal first)',num:100,tol:0.001,ph:'μs'},
        {label:'When B\'s backoff ends',num:170,tol:0.001,ph:'μs'},
        {label:'At that moment B senses the channel as',sel:['idle','busy'],a:1},
        {label:'When B finally starts sending',num:270,tol:0.001,ph:'μs'},
        {label:'Do the frames collide again?',sel:['Yes','No'],a:1}],
 why:'Each station hears the other\'s first bit at <b>50 μs</b> and aborts. The bits B sent from 0 to 50 keep arriving at A until 100 μs, so A (R = 0, no wait) senses busy and, being 1-persistent, starts at <b>100 μs</b>. B waits 1 × 120 μs and senses at <b>170 μs</b>, but A\'s new frame has been reaching B since 150 μs: <b>busy</b>. B waits until A\'s last bit passes, 100 + 120 + 50 = <b>270 μs</b>, then sends. <b>No second collision</b>: the different random numbers separated them, so yes, the random number helped.',
 note:'With T<sub>B</sub> = R × T<sub>p</sub> instead, B would come back at 100 μs, exactly when A restarts, sense idle (A\'s new bits reach B only at 150) and collide again. The answer depends on which backoff unit you use; your slides use T<sub>fr</sub> for CSMA/CD.'},

{id:'P3-24',src:'Book (Forouzan 6e), Ch. 3, P3-24; also asked as class activity D3 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22',imp:1,keyWhy:'M4 slide 22 class activity D3',sec:4,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>A pure ALOHA network has a data rate of <b>10 Mbps</b>. What is the maximum number of <b>1000-bit</b> frames that can be successfully sent per second?</p>',
 answers:['1840'],norm:'num',num:1840,tol:0.002,unit:'frames/s',placeholder:'frames per second',
 hints:[{match:'^\\s*3,?6[78]',msg:'That\'s slotted ALOHA (0.368). Pure peaks at 0.184.'},{match:'^\\s*10,?000',msg:'That\'s the raw capacity. Only 18.4% of it gets through at best.'}],
 why:'T<sub>fr</sub> = 1000 / 10⁷ = 100 μs, so at most 10,000 frames/s fit. Pure ALOHA\'s best is S = 0.184 (at G = ½), so <b>0.184 × 10,000 = 1840 frames/s</b>.'},

{id:'P3-25',src:'Book (Forouzan 6e), Ch. 3, P3-25; also asked as class activity D5, second part on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37',imp:1,keyWhy:'M4 slide 37 class activity D5',sec:4,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>In a CSMA/CD network with a data rate of <b>10 Mbps</b>, the minimum frame size is <b>512 bits</b> for correct collision detection. Keeping the network size the same, what should the minimum frame size be at each rate? Answer in bits.</p>',
 parts:[{label:'a. 100 Mbps',num:5120,tol:0.001,ph:'bits'},{label:'b. 1 Gbps',num:51200,tol:0.001,ph:'bits'},{label:'c. 10 Gbps',num:512000,tol:0.001,ph:'bits'}],
 why:'Same network, same T<sub>p</sub>, so the frame must still last 512 / 10⁷ = <b>51.2 μs</b>. Bits = rate × 51.2 μs: <b>5120</b>, <b>51,200</b> and <b>512,000 bits</b>. The minimum frame grows in step with the rate.'}
);
QB_INFO.skipped+=(QB_INFO.skipped?' ':'')+'Module 4 skips P3-11 and P3-12 (Poisson and binomial derivations), P3-14 (first-success probabilities over several slots) and P3-15 (probability of an empty slot, which needs the Poisson model): your slides only give the throughput formulas, not the probability model behind them.';
