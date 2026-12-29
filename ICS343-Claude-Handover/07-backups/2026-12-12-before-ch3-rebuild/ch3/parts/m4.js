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
 key:'Random access = stations compete for one channel. Ethernet is the CSMA/CD member of this family.'},

{s:4,t:'Recap',h:'MAC is only needed on shared links',
 idea:`<p>Remember the two sublayers of the data-link layer. <b>DLC</b> (data link control) handles framing, flow and error control between two nodes. <b>MAC</b> (media access control) decides who may use the medium.</p><p>On a <b>point-to-point</b> link, like PPP between your router and your ISP, there are only two ends, so there is nothing to share. DLC alone is enough. On a <b>shared (broadcast) link</b>, the stations first have to <mark>manage the sharing, then transfer data</mark>. That's why the MAC sublayer sits underneath DLC only on broadcast links.</p>`,
 ex:`<p>Your phone shares a cellular frequency band with people a few feet away. Every phone in the room is a station on one broadcast medium, so something has to stop them all transmitting over each other.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 170"><g font-size="14">
<rect class="hl" x="30" y="20" width="230" height="44"/><text x="145" y="47" text-anchor="middle">Data link control (DLC)</text>
<rect class="bx" x="30" y="64" width="230" height="44" style="fill:var(--accent-soft)"/><text x="145" y="91" text-anchor="middle">Media access control (MAC)</text>
<text x="145" y="140" text-anchor="middle">a. Broadcast (shared) link</text>
<rect class="hl" x="340" y="20" width="230" height="44"/><text x="455" y="47" text-anchor="middle">Data link control (DLC)</text>
<rect class="bx" x="340" y="64" width="230" height="44" style="stroke-dasharray:5 4"/><text x="455" y="91" text-anchor="middle" style="fill:var(--muted)">nothing to share</text>
<text x="455" y="140" text-anchor="middle">b. Point-to-point link (PPP)</text></g></svg></div>`,
 key:'Point-to-point: DLC alone. Broadcast link: MAC first, then DLC.'},

{s:4,t:'The multiple-access problem',h:'Rules for speaking in an assembly',
 idea:`<p>Think of a big meeting with one microphone. For it to work, the meeting needs rules: <b>everyone</b> has the right to speak, <b>no two</b> people speak at the same time, <b>no interrupting</b>, and <b>no monopolizing</b> the mic.</p><p>Stations on a common link (also called multipoint, shared or broadcast) are in the same position, and they need a <b>multiple-access protocol</b>. It has two goals: <b>prevent</b> collisions, and <b>handle</b> the ones that happen anyway. All of these protocols live in the <mark>MAC sublayer</mark>.</p>`,
 b:`<div id="m4coll"></div>`,after:'m4_coll',
 key:'A multiple-access protocol prevents collisions and handles the ones that still happen.'},

{s:4,t:'Taxonomy',h:'Three families of multiple access',
 idea:`<p>There are three ways to share a channel. In <b>random access</b>, stations <b>compete</b>: anyone may try, and collisions are possible. In <b>controlled access</b>, stations <b>take turns</b>, using reservation, polling or a token. In <b>channelization</b>, the channel itself is <b>split</b> into pieces by frequency (FDMA), time (TDMA) or code (CDMA).</p><p>This module is only the first family. Controlled access and channelization are Module 5. Sort the protocols below to fix the map in your head.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 170"><g font-size="14">
<rect class="bx" x="220" y="6" width="160" height="36" rx="6"/><text x="300" y="29" text-anchor="middle">Multiple access</text>
<line class="ln" x1="300" y1="42" x2="300" y2="58"/><line class="ln" x1="100" y1="58" x2="500" y2="58"/><line class="ln" x1="100" y1="58" x2="100" y2="70"/><line class="ln" x1="300" y1="58" x2="300" y2="70"/><line class="ln" x1="500" y1="58" x2="500" y2="70"/>
<rect class="hl" x="25" y="70" width="150" height="34" rx="6"/><text x="100" y="92" text-anchor="middle">Random access</text>
<rect class="bx" x="225" y="70" width="150" height="34" rx="6"/><text x="300" y="92" text-anchor="middle">Controlled access</text>
<rect class="bx" x="425" y="70" width="150" height="34" rx="6"/><text x="500" y="92" text-anchor="middle">Channelization</text>
<text x="100" y="126" text-anchor="middle" class="lb">ALOHA · CSMA</text><text x="100" y="146" text-anchor="middle" class="lb">CSMA/CD · CSMA/CA</text>
<text x="300" y="126" text-anchor="middle" style="fill:var(--muted)">Reservation · Polling</text><text x="300" y="146" text-anchor="middle" style="fill:var(--muted)">Token passing</text>
<text x="500" y="126" text-anchor="middle" style="fill:var(--muted)">FDMA · TDMA</text><text x="500" y="146" text-anchor="middle" style="fill:var(--muted)">CDMA</text></g></svg></div><div id="m4tax" style="margin-top:14px"></div>`,after:'m4_tax',
 key:'Random = compete. Controlled = take turns. Channelization = split the channel.'},

{s:4,t:'Random access',h:'Contention: nobody is in charge',
 idea:`<p>In random access <b>no station is superior</b> and none controls another. There is no schedule and no rule for who sends next, so the stations <b>compete</b> with each other for the medium. That's why these are also called <b>contention</b> methods.</p><p>Because nobody coordinates, every random-access protocol has to answer the same <mark>four questions</mark> on its own. Keep them in mind. Each protocol in this module is just a different set of answers, and the summary at the end puts them side by side.</p>`,
 b:`<div class="steps"><div><span><b>When</b> may a station access the medium?</span></div><div><span><b>What</b> does it do if the medium is busy?</span></div><div><span><b>How</b> does it learn whether the transmission succeeded or failed?</span></div><div><span><b>What</b> does it do after an access conflict (a collision)?</span></div></div>`,
 key:'Random access: no boss, no schedule. Each protocol answers when, if busy, how it knows, and after a collision.'},

{s:4,t:'The family tree',h:'From ALOHA to CSMA/CD and CSMA/CA',
 idea:`<p>Each protocol in this family adds one idea to the one before it.</p><p><b>ALOHA</b> is plain <b>multiple access</b> (MA): send whenever you like. <b>CSMA</b> adds <b>carrier sense</b> (CS): listen before you send. From there it splits in two. <b>CSMA/CD</b> adds <b>collision detection</b>: it says what to do when a collision is detected, and it's used in <mark>wired LANs</mark>. <b>CSMA/CA</b> adds <b>collision avoidance</b>: it tries not to collide in the first place, and it's used in wireless LANs.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 150"><g font-size="14">
<rect class="bx" x="10" y="50" width="130" height="54" rx="8"/><text x="75" y="74" text-anchor="middle">ALOHA</text><text x="75" y="93" text-anchor="middle" style="font-size:12px;fill:var(--muted)">multiple access (MA)</text>
<rect class="bx" x="200" y="50" width="130" height="54" rx="8"/><text x="265" y="74" text-anchor="middle">CSMA</text><text x="265" y="93" text-anchor="middle" style="font-size:12px;fill:var(--muted)">sense before sending</text>
<rect class="hl" x="420" y="8" width="190" height="54" rx="8"/><text x="515" y="32" text-anchor="middle">CSMA/CD</text><text x="515" y="51" text-anchor="middle" style="font-size:12px">collision detection, wired</text>
<rect class="bx" x="420" y="92" width="190" height="54" rx="8"/><text x="515" y="116" text-anchor="middle">CSMA/CA</text><text x="515" y="135" text-anchor="middle" style="font-size:12px;fill:var(--muted)">collision avoidance, wireless</text>
<line class="ln" x1="140" y1="77" x2="200" y2="77"/><line class="ln" x1="330" y1="77" x2="420" y2="35"/><line class="ln" x1="330" y1="77" x2="420" y2="119"/></g></svg></div>`,
 key:'MA, then CS, then either CD (wired) or CA (wireless).'},

{s:4,t:'Check · random access',q:'Which statement describes a <b>random-access</b> network?',
 o:['A station must hold the token before it sends','No station controls another, so stations compete for the medium','Each station owns a fixed time slot','A primary station polls the others one by one'],a:1,
 why:'Random access means <b>no station is superior</b> and there is no schedule. Every station decides on its own, so they <b>compete</b>, and collisions are possible.',
 whyNot:{0:'Token passing is <b>controlled</b> access: stations take turns.',2:'Fixed time slots per station is <b>TDMA</b>, a channelization method.',3:'Polling is <b>controlled</b> access: a primary station decides who sends.'},
 hint:'Which option has nobody in charge?'},

{s:4,t:'Pure ALOHA',h:'Send whenever you have a frame',
 idea:`<p>ALOHA was built at the <b>University of Hawaii in 1970</b> to link computers on different islands by radio. Its rule is as simple as it gets: <b>whenever a station has a frame, it sends it</b>. It doesn't check whether anyone else is sending.</p><p>So frames collide. And a collision is total: <mark>even a 1-bit overlap destroys both frames</mark>, because the receiver can't separate two signals added together. How does a station find out? It waits for an <b>acknowledgment</b>. If no ACK arrives before a <b>time-out</b>, it assumes its frame was destroyed and sends it again.</p>`,
 b:`<div id="m4pfig"></div><div id="m4pq" style="margin-top:10px"></div>`,after:'m4_pure',
 key:'Pure ALOHA: send any time. Any overlap kills both frames. No ACK before the time-out means resend.'},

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
 key:'After K failures: R from 0 to 2^K − 1, wait R × Tp. Give up after Kmax, usually 15.'},

{s:4,t:'Example',h:'Backoff times with real numbers',
 idea:`<p>Wireless ALOHA stations are at most <b>600 km</b> apart, and signals travel at <b>3 × 10<sup>8</sup> m/s</b>. What backoff times T<sub>B</sub> are possible when K = 2?</p>`,
 ex:`<p>First the propagation time: T<sub>p</sub> = (600 × 10<sup>3</sup>) / (3 × 10<sup>8</sup>) = <b>2 ms</b>.</p><p>K = 2, so R ∈ {0, 1, 2, 3}.</p><p>T<sub>B</sub> = R × T<sub>p</sub>, so T<sub>B</sub> ∈ <mark>{0, 2, 4, 6} ms</mark>. The station picks one of those four at random.</p>`,
 b:`<div id="m4boff"></div><div id="m4boffq" style="margin-top:16px"></div>`,after:'m4_backoff',
 key:'Possible TB values are 0, Tp, 2Tp, … up to (2^K − 1) × Tp.'},

{s:4,t:'Vulnerable time',h:'Pure ALOHA: the danger window is 2 × T<sub>fr</sub>',
 idea:`<p>The <b>vulnerable time</b> is the window during which <i>another</i> station starting to send would destroy your frame. All frames have the same transmission time T<sub>fr</sub>.</p><p>Say your frame A starts at time t and ends at t + T<sub>fr</sub>. If B starts anywhere in the T<sub>fr</sub> <b>before</b> t, B's end overlaps A's start. If C starts anywhere <b>during</b> A, A's end overlaps C's start. Both halves count, so in pure ALOHA the vulnerable time is <mark>2 × T<sub>fr</sub></mark>.</p><p>Slide B's start time below and watch when the two frames touch.</p>`,
 b:`<div id="m4vuln"></div>`,after:'m4_vulnP',
 key:'Pure ALOHA vulnerable time = 2 × Tfr: Tfr before your frame plus Tfr during it.'},

{s:4,t:'Example',h:'What a collision-free frame needs',
 idea:`<p>A pure ALOHA network sends <b>200-bit</b> frames on a shared <b>200-kbps</b> channel. What has to be true for a frame to get through?</p>`,
 ex:`<p>T<sub>fr</sub> = 200 bits / 200 kbps = <b>1 ms</b>.</p><p>Vulnerable time = 2 × 1 ms = <b>2 ms</b>. So <mark>no other station may start in the 1 ms before this frame starts, nor during the 1 ms while it's being sent</mark>.</p>`,
 b:`<div id="m4cfq"></div>`,after:'m4_cfq',
 key:'Always find Tfr = frame bits / rate first. Everything else in ALOHA is built from it.'},

{s:4,t:'Slotted ALOHA',h:'Only start at the beginning of a slot',
 idea:`<p>Slotted ALOHA attacks half of the vulnerable time. <b>Time is divided into slots</b> of length T<sub>fr</sub>, and a station may <b>send only at the start of a slot</b>. If a frame becomes ready in the middle of a slot, it waits for the next one.</p><p>Think of a metro that only leaves at fixed times. You can't jump onto a train halfway through its departure. Trouble only happens when two people pick the <b>same train</b>. Here too, <mark>collisions still happen when two stations pick the same slot</mark>, but a frame can no longer be hit halfway through.</p>`,
 b:`<div id="m4sfig"></div><div id="m4sq" style="margin-top:10px"></div>`,after:'m4_slot',
 key:'Slotted ALOHA: send only at slot boundaries. Same slot = collision, but no partial overlaps.'},

{s:4,t:'Vulnerable time',h:'Slotted ALOHA: the window shrinks to T<sub>fr</sub>',
 idea:`<p>Your frame A starts at a slot boundary t. Who can hit it? Nobody can start halfway through A's slot, and anyone who started in the slot before has already finished. The only danger is a station whose frame became ready during the previous slot, from t − T<sub>fr</sub> to t, because it will also start at t.</p><p>So the slotted ALOHA vulnerable time is <mark>T<sub>fr</sub>, half of pure ALOHA</mark>. Switch the widget to slotted and slide B again.</p>`,
 b:`<div id="m4vuln2"></div>`,after:'m4_vulnS',
 key:'Slotted ALOHA vulnerable time = Tfr. Pure is 2 × Tfr.'},

{s:4,t:'Your turn',h:'Vulnerable time, both versions',
 b:`<div id="m4d1"></div>`,after:'m4_d1'},

{s:4,t:'Check · vulnerable time',q:'A <b>slotted</b> ALOHA network sends 500-bit frames at 250 kbps. What is the vulnerable time?',
 o:['1 ms','2 ms','4 ms','0.5 ms'],a:1,
 why:'T<sub>fr</sub> = 500 / 250,000 = <b>2 ms</b>. Slotted ALOHA\'s vulnerable time is exactly T<sub>fr</sub>, so <b>2 ms</b>.',
 whyNot:{0:'That halves T<sub>fr</sub>. Slotted ALOHA\'s window <b>is</b> T<sub>fr</sub>; it\'s half of the pure window, not half of T<sub>fr</sub>.',2:'4 ms = 2 × T<sub>fr</sub>, the <b>pure</b> ALOHA answer.',3:'0.5 ms is 250/500, the division upside down.'},
 hint:'Find T<sub>fr</sub> = bits / rate first. Then which multiple of it is slotted?'},

{s:4,t:'Throughput',h:'How much of the channel does useful work',
 idea:`<p>Two numbers describe an ALOHA channel. <b>G</b> is the <b>offered load</b>: the average number of frames the stations try to send per frame time T<sub>fr</sub>, counting new frames and retransmissions. <b>S</b> is the <b>throughput</b>: the average number of frames per T<sub>fr</sub> that actually get through. S is also the fraction of the channel's capacity doing useful work.</p><p>For a frame to survive, nobody else may start in its vulnerable time. With G attempts per T<sub>fr</sub> on average, the chance that nobody starts in a window of 2T<sub>fr</sub> is e<sup>−2G</sup> (this comes from probability; you only need to use the result). So:</p><p class="formula">Pure: S = G·e<sup>−2G</sup> &nbsp;&nbsp; Slotted: S = G·e<sup>−G</sup></p><p>Too few attempts and the channel sits idle. Too many and almost everything collides. The best point is in between: pure ALOHA peaks at <mark>S<sub>max</sub> = 0.184 at G = ½</mark>, slotted ALOHA at 0.368 at G = 1.</p>`,
 b:`<div id="m4curve"></div>`,after:'m4_curve',
 key:'Pure S = G·e^(−2G), max 0.184 at G = ½. Slotted S = G·e^(−G), max 0.368 at G = 1.'},

{s:4,t:'ALOHA lab',h:'Watch the formula come true',
 idea:`<p>The formulas assume frames are offered at random times with an average of G per T<sub>fr</sub>. This lab does exactly that: it throws random frames at the channel, marks which ones collide, and counts the survivors over thousands of frame times.</p><p>Run it a few times at the same G. Single runs bounce around, but the long-run measured S lands on the formula. Then try slotted at G = 1 and pure at G = ½ and compare the <mark>best each version can do</mark>.</p>`,
 b:`<div id="m4lab1"></div>`,after:'m4_alab'},

{s:4,t:'Example',h:'Pure ALOHA throughput in frames per second',
 idea:`<p>Same channel as before: <b>200-bit</b> frames, <b>200 kbps</b>, so T<sub>fr</sub> = 1 ms and the channel could carry at most 1000 frames per second. How many frames survive at different loads?</p><p>To get G from frames per second, multiply by T<sub>fr</sub>: 500 frames/s × 1 ms = 0.5 frames per T<sub>fr</sub>. Then, the way your slides and the book do it, <b>frames that survive = S × frames offered</b>.</p>`,
 b:`<table class="plain"><tr><th>Frames/s offered</th><th>G</th><th>S = G·e<sup>−2G</sup></th><th>Frames that survive</th></tr><tr><td>1000</td><td>1</td><td>0.135</td><td>135</td></tr><tr><td><b>500</b></td><td><b>½</b></td><td><b>0.184</b></td><td><b>92</b></td></tr><tr><td>250</td><td>¼</td><td>0.152</td><td>38</td></tr></table><div id="m4thq" style="margin-top:16px"></div>`,after:'m4_thq',
 ex:`<p>At G = ½: S = ½ × e<sup>−1</sup> = 0.184, and 500 × 0.184 = <b>92 frames/s</b>. That's the best pure ALOHA can do here, and <mark>even then only 18.4% get through</mark>.</p><p class="muted" style="font-size:14px">Strictly, S counts successful frames per frame time, which would give S / T<sub>fr</sub> = 184 here. Your slides and the book print 92, 38 and 135, so use S × frames offered for this kind of question, and S<sub>max</sub> × capacity for "maximum frames per second".</p>`,
 key:'Frames that survive = S × frames offered (as on your slides). G = offered frames per second × Tfr.'},

{s:4,t:'Predict',h:'Change the load',
 b:`<div id="m4d2"></div>`,after:'m4_d2'},

{s:4,t:'Pure versus slotted',h:'Same channel, two versions',
 idea:`<p>Put both versions on the same 200-kbps channel with 200-bit frames. At every load slotted does better, and in this table the gap grows as the load rises.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Frames/s</th><th>G</th><th>Pure S</th><th>Pure survive</th><th>Slotted S</th><th>Slotted survive</th></tr><tr><td>1000</td><td>1</td><td>0.135</td><td>135</td><td><b>0.368</b></td><td><b>368</b></td></tr><tr><td>500</td><td>½</td><td><b>0.184</b></td><td><b>92</b></td><td>0.303</td><td>151</td></tr><tr><td>250</td><td>¼</td><td>0.152</td><td>38</td><td>0.195</td><td>49</td></tr></table></div>
<table class="plain" style="margin-top:14px"><tr><th></th><th>Vulnerable time</th><th>Max throughput</th></tr><tr><td><b>Pure ALOHA</b></td><td>2 × T<sub>fr</sub></td><td>18.4% at G = ½</td></tr><tr><td><b>Slotted ALOHA</b></td><td>T<sub>fr</sub></td><td>36.8% at G = 1</td></tr></table><div id="m4slq" style="margin-top:16px"></div>`,after:'m4_slq',
 key:'Halving the vulnerable time doubles the best throughput: 18.4% becomes 36.8%.'},

{s:4,t:'Your turn',h:'How many frames get through?',
 b:`<div id="m4d3"></div>`,after:'m4_d3'},

{s:4,t:'Drill',h:'ALOHA with fresh numbers',
 idea:`<p>Vulnerable times, throughput, maximum frames per second and backoff, with new numbers every time. Work it on paper, type the answer, and check the working if you miss.</p>`,
 b:`<div id="m4dra"></div>`,after:'m4_dra'},

{s:4,t:'Check · ALOHA throughput',q:'Slotted ALOHA reaches its <b>maximum</b> throughput when G is:',
 o:['½','1','2','0.368'],a:1,
 why:'S = G·e<sup>−G</sup> peaks at <b>G = 1</b>, one attempt per slot on average, giving S = e<sup>−1</sup> = 0.368.',
 whyNot:{0:'G = ½ is where <b>pure</b> ALOHA peaks.',2:'At G = 2 there are too many collisions: S = 2e<sup>−2</sup> ≈ 0.27.',3:'0.368 is the maximum <b>S</b>, not the G that produces it.'},
 hint:'One frame per slot on average sounds about right, doesn\'t it?'},

{s:4,t:'CSMA',h:'Listen before you talk',
 idea:`<p>ALOHA's weakness is that it sends blind. <b>CSMA</b> (carrier sense multiple access) fixes the obvious part: <b>listen to the medium before sending</b>. If someone else is talking, don't start. It's called "sense before transmit" or "listen before talk", exactly what you do on a group call.</p><p>This reduces collisions, but it <b>can't eliminate them</b>. The reason is <mark>propagation delay</mark>. A station may sense the channel idle only because the first bit from another station hasn't reached it yet.</p>`,
 b:`<div id="m4cs"></div>`,after:'m4_cs',
 key:'CSMA senses before sending. Propagation delay means it can still collide.'},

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

{s:4,t:'Your turn',h:'Follow one frame down the wire',
 b:`<div id="m4d4"></div>`,after:'m4_d4'},

{s:4,t:'Check · CSMA',q:'Why can CSMA <b>not</b> eliminate collisions?',
 o:['Stations stop sensing once they start sending','A station may sense idle because another station\'s first bit hasn\'t reached it yet','Frames are longer than the propagation time','CSMA has no acknowledgments'],a:1,
 why:'Carrier sense only tells a station what has <b>already arrived</b>. Within T<sub>p</sub> of someone starting, a far station still hears silence. That\'s propagation delay.',
 whyNot:{0:'True of plain CSMA, but it explains why collisions are <b>wasteful</b>, not why they happen.',2:'Long frames don\'t cause collisions; the delay before the first bit arrives does.',3:'ACKs are about learning the result, not about whether a collision happens.'},
 hint:'What does a station hear in the microseconds before another station\'s signal reaches it?'},

{s:4,t:'Persistence methods',h:'The channel is busy. Now what?',
 idea:`<p>Carrier sense raises two new questions: what should a station do if the channel is <b>busy</b>, and what should it do the moment it's <b>idle</b>? The three answers are the <b>persistence methods</b>.</p><p>Picture three people waiting outside a meeting room. The <b>1-persistent</b> one stands with a hand on the handle and walks in the instant the door opens. The <b>nonpersistent</b> one goes off for a random amount of time and checks again later. The <b>p-persistent</b> one waits at the door too, but when it opens, they <mark>flip a weighted coin</mark>: go in with probability p, otherwise wait a moment and look again.</p>`,
 b:'<div class="dg">'+m4_persistSvg()+'</div>',
 key:'1-persistent: pounce. Nonpersistent: wander off and retry. p-persistent: flip a coin each slot.'},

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
 idea:`<p>1-persistent wastes no idle time but collides whenever two stations were waiting. Nonpersistent rarely collides but leaves the medium idle while everyone is off waiting. <mark>p-persistent combines the advantages of the other two</mark>.</p>`,
 key:'1-persistent: most collisions, no idle. Nonpersistent: fewest collisions, most idle. p-persistent: in between.'},

{s:4,t:'Throughput comparison',h:'Who wins as the load grows',
 idea:`<p>Your slides compare every protocol so far on one chart of throughput S against offered load G. The ALOHA curves you already know exactly. The CSMA curves sit far higher, because carrier sense removes most collisions before they start.</p><p>Notice the shape. Every curve that pounces (1-persistent, 0.5-persistent) <b>falls</b> under heavy load, because more stations pounce at once. 0.1-persistent lasts longer (it peaks near 0.9 around G ≈ 2.5) but it also drops, to about 0.67 at G = 9. Only 0.01-persistent and nonpersistent are still at or near their best at G = 9. Caution costs a little at light load and <mark>pays off under heavy load</mark>.</p>`,
 b:`<div id="m4tput"></div>`,after:'m4_tput',
 key:'Under heavy load, cautious methods win. Pure ALOHA is always last.'},

{s:4,t:'Check · persistence',q:'A station uses p-persistent CSMA with p = 0.3 and finds the channel <b>idle</b>. What does it do?',
 o:['Sends immediately','Sends with probability 0.3; otherwise waits one slot and senses again','Waits a random time, then senses again','Keeps sensing until the channel becomes busy'],a:1,
 why:'That\'s the p-persistent rule for an idle channel: send with probability <b>p</b>, otherwise wait <b>one slot</b> and check again.',
 whyNot:{0:'That\'s 1-persistent (and nonpersistent) on an idle channel.',2:'That\'s what nonpersistent does when the channel is <b>busy</b>.',3:'Nobody waits for a busy channel. Sensing is for finding it idle.'},
 hint:'p is a probability. Where does it get used?'},

{s:4,t:'CSMA/CD',h:'Keep listening while you send',
 idea:`<p>Plain CSMA says nothing about what to do <b>after</b> a collision. Both stations just keep sending dead frames. <b>CSMA/CD</b> (collision detection) adds one rule: <b>keep monitoring the medium while you send</b>.</p><p>Think of talking in a group. You keep listening while you speak, and if someone else starts at the same moment, you stop mid-sentence, say "sorry", wait a moment, and try again. In CSMA/CD terms: if no collision is detected, the transmission is complete. If a collision is detected, the station <b>stops</b>, sends a short <b>jamming signal</b> so every station knows, <b>backs off</b>, and resends.</p><p>For this to work, <mark>transmitting and receiving are continuous and simultaneous</mark>: the station hears the medium during every bit it sends.</p>`,
 key:'CSMA/CD: listen while sending. Collision means stop, jam, back off, resend.'},

{s:4,t:'Collision of the first bits',h:'Who finds out, and when',
 idea:`<p>Here's a collision with real numbers. A and C are T<sub>p</sub> = <b>15 µs</b> apart. A starts at t<sub>1</sub> = 0 and C starts at t<sub>2</sub> = 10 µs. A station <b>detects</b> the collision the moment the other station's <b>first bit</b> reaches it.</p>`,
 b:`<div id="m4first"></div>`,after:'m4_first',
 steps:[
  {show:function(){return m4_firstSvg(0)},why:'<b>t<sub>1</sub> = 0:</b> A senses idle and starts. Its first bit heads toward C.'},
  {show:function(){return m4_firstSvg(1)},why:'<b>t<sub>2</sub> = 10 µs:</b> C senses idle, because A\'s first bit only reaches C at 15 µs. C starts sending.'},
  {show:function(){return m4_firstSvg(2)},why:'<b>t<sub>3</sub> = 15 µs:</b> A\'s first bit reaches C. C hears a signal that isn\'t its own, <b>detects the collision and aborts</b>. C sent for t<sub>3</sub> − t<sub>2</sub> = <b>5 µs</b>.'},
  {show:function(){return m4_firstSvg(3)},why:'<b>t<sub>4</sub> = t<sub>2</sub> + 15 = 25 µs:</b> C\'s first bit reaches A. A detects and aborts. A sent for t<sub>4</sub> − t<sub>1</sub> = <b>25 µs</b>. Each sender learns at <mark>the moment the other\'s first bit arrives</mark>.'}
 ],
 key:'A detects when C\'s first bit arrives: t4 = t2 + Tp. C detects at t3 = t1 + Tp.'},

{s:4,t:'Collision and abortion',h:'Collision detection cuts the waste short',
 idea:`<p>Without collision detection, both stations would send their whole frames after the collision, and the channel would be wasted for all of it. With CSMA/CD each station <b>aborts</b> as soon as it detects, so only <b>part of A's frame</b> and <b>part of C's frame</b> ever go out.</p><p>Toggle collision detection and compare the two diagrams. The shaded area is time the channel spends carrying a frame. With CD, <mark>the dead frames are cut short</mark> and the channel is free again much sooner.</p>`,
 b:`<div id="m4abort"></div>`,after:'m4_abort',
 key:'With CD, each station stops the moment it detects, so collisions waste much less time.'},

{s:4,t:'Check · CSMA/CD',q:'In CSMA/CD, how does station A learn that its frame collided?',
 o:['No acknowledgment arrives before the time-out','It senses another signal on the medium while it is still transmitting','The receiver sends back a negative acknowledgment','It checks the medium once after it finishes sending'],a:1,
 why:'CSMA/CD transmits and receives <b>at the same time</b>. A detects the collision when it hears a foreign signal (energy) <b>while still sending</b>.',
 whyNot:{0:'That\'s how <b>ALOHA</b> finds out. CSMA/CD needs no ACK to detect a collision.',2:'No NAK is involved. The receiver gets garbage and does nothing.',3:'After it finishes, it has stopped listening for collisions. That\'s exactly why the frame must be long enough.'},
 hint:'What does the D in CSMA/CD rely on?'},

{s:4,t:'Bits on the cable',h:'Picture the frame as a snake on the wire',
 idea:`<p>Here's a picture that makes the next slide easy. Bits don't jump from end to end. They travel along the cable at speed V, one behind another. At a data rate R, each bit takes 1/R seconds to send, and in that time the previous bit moves V/R meters. So:</p><p class="formula">bits per meter = R / V &nbsp;&nbsp; bit length of the medium L<sub>b</sub> = L<sub>m</sub> × R / V</p><p>The bit length L<sub>b</sub> is how many bits the cable holds at once. A frame of F<sub>b</sub> bits is a "snake" F<sub>b</sub> / (R/V) meters long. Comparing the two tells you whether the sender is still sending when its first bit reaches the far end, because <mark>a = T<sub>p</sub> / T<sub>fr</sub> = L<sub>b</sub> / F<sub>b</sub></mark>.</p><p class="muted">Not on your slides: this comes from the book's problems P3-16 to P3-18.</p>`,
 ex:`<p>At <b>100 Mbps</b> with V = 2 × 10<sup>8</sup> m/s: 10<sup>8</sup> / (2 × 10<sup>8</sup>) = <b>0.5 bit per meter</b>, so one bit is 2 m long. A <b>200 m</b> cable holds 200 × 0.5 = <b>100 bits</b>.</p>`,
 b:`<div id="m4snake"></div><div id="m4snq" style="margin-top:16px"></div>`,after:'m4_snake',
 key:'Bits per meter = R / V. The cable holds Lm × R / V bits.'},

{s:4,t:'Minimum frame size',h:'T<sub>fr</sub> ≥ 2 × T<sub>p</sub>: where Ethernet\'s 64 bytes come from',
 idea:`<p>CSMA/CD has a catch. A station only detects a collision <b>while it is still transmitting</b>. Once the last bit is out, it stops listening and assumes success. So the sender must still be sending when the news of a collision gets back to it.</p><p>Take the worst case. A starts. B, at the far end, starts just before A's first bit arrives, almost T<sub>p</sub> later. The collision happens right next to B, and B's signal then has to travel all the way back to A, another T<sub>p</sub>. A hears it almost <b>2 × T<sub>p</sub></b> after it started. So:</p><p class="formula"><mark>T<sub>fr</sub> ≥ 2 × T<sub>p</sub></mark></p><p>In snake terms, the frame must be at least twice as long as the cable's bit length.</p>`,
 ex:`<p>Standard Ethernet: <b>10 Mbps</b>, maximum T<sub>p</sub> = <b>25.6 µs</b>.</p><p>T<sub>fr</sub> = 2 × 25.6 µs = <b>51.2 µs</b>, and 10 Mbps × 51.2 µs = <b>512 bits = 64 bytes</b>.</p><p>That is exactly Ethernet's minimum frame of 64 bytes in Chapter 4. It isn't an arbitrary number: it's the round trip of the longest allowed network, in bits.</p>`,
 b:`<div id="m4mfq"></div>`,after:'m4_mfq',
 key:'Tfr ≥ 2 × Tp. Fmin = 2 × Tp × R. For 10 Mbps Ethernet: 512 bits = 64 bytes.'},

{s:4,t:'Space-time lab',h:'Who hears the collision?',
 idea:`<p>This is the whole module in one picture. A sits on the left and B on the right, T<sub>p</sub> apart. Time runs down. Each parallelogram is a frame spreading along the cable. Set T<sub>p</sub>, T<sub>fr</sub> and the moment B senses the channel, <b>make your call</b>, then reveal.</p><p>Things to try. Keep T<sub>fr</sub> below 2T<sub>p</sub> and move B's start toward T<sub>p</sub>: A stops hearing the collision. Push B past T<sub>p</sub>: B now senses busy and waits, so <mark>nothing collides</mark>. Then load the Ethernet preset and check the worst case is still caught.</p>`,
 b:`<div id="m4lab"></div>`,after:'m4_lab'},

{s:4,t:'Your turn',h:'Can every collision be detected?',
 b:`<div id="m4d5a"></div><div id="m4d5b" style="margin-top:22px"></div>`,after:'m4_d5'},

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
 key:'CSMA/CD: persistence, transmit and listen, on collision jam then back off R × Tfr, abort at K = 15.'},

{s:4,t:'Energy, throughput, Ethernet',h:'How a station hears a collision',
 idea:`<p>How does a station "hear" a collision? It measures the <b>energy level</b> on the medium. <b>Zero</b> energy means the channel is idle. <b>Normal</b> energy means one frame is on it. <b>Double</b> energy, two signals added together, means a <b>collision</b>.</p><p>Your slides give two throughput figures for CSMA/CD: about <b>50%</b> for 1-persistent at G = 1, and up to <b>90%</b> for nonpersistent when G is between 3 and 8.</p><p>And the link to Chapter 4: <mark>traditional 10-Mbps Ethernet is 1-persistent CSMA/CD</mark>. Every rule in this module, sense, pounce, detect, jam, back off, T<sub>fr</sub> ≥ 2T<sub>p</sub>, is how that Ethernet works.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 170"><g font-size="14">
<line class="ln" x1="40" y1="130" x2="580" y2="130"/><line class="ln" x1="40" y1="130" x2="40" y2="20"/><text x="48" y="24">Energy</text><text x="560" y="150" text-anchor="end">Time</text>
<rect x="60" y="100" width="150" height="30" style="fill:var(--accent-soft);stroke:var(--accent)"/><text x="135" y="150" text-anchor="middle">Frame</text>
<rect x="270" y="70" width="40" height="60" style="fill:var(--bad-soft);stroke:var(--bad)"/><rect x="322" y="70" width="40" height="60" style="fill:var(--bad-soft);stroke:var(--bad)"/><text x="316" y="60" text-anchor="middle" style="fill:var(--bad);font-weight:600">Collision (double)</text>
<text x="240" y="150" text-anchor="middle" style="fill:var(--muted)">idle</text><text x="390" y="150" text-anchor="middle" style="fill:var(--muted)">idle</text>
<rect x="420" y="100" width="150" height="30" style="fill:var(--accent-soft);stroke:var(--accent)"/><text x="495" y="150" text-anchor="middle">Frame</text></g></svg></div><div id="m4en" style="margin-top:14px"></div>`,after:'m4_en',
 key:'Energy: zero idle, normal frame, double collision. Classic Ethernet = 1-persistent CSMA/CD.'},

{s:4,t:'Predict',h:'May station B send?',
 idea:`<p>Stations A and B are on a CSMA/CD bus <b>2000 m</b> apart. Signals travel at <b>2 × 10<sup>8</sup> m/s</b>. A starts sending at time t<sub>1</sub>.</p>`,
 b:`<div id="m4d6a"></div><div id="m4d6b" style="margin-top:20px"></div>`,after:'m4_d6'},

{s:4,t:'Your turn',h:'Who detects the collision?',
 idea:`<p>A bus with two stations. <b>T<sub>fr</sub> = 40 µs</b>, <b>T<sub>p</sub> = 25 µs</b>. A starts sending at <b>0 µs</b>, B starts at <b>23 µs</b>. Answer each part, then set the space-time lab to the "D7" preset to see it.</p>`,
 b:`<div id="m4d7a"></div><div id="m4d7b" style="margin-top:18px"></div><div id="m4d7c" style="margin-top:18px"></div>`,after:'m4_d7'},

{s:4,t:'Drill',h:'CSMA/CD with fresh numbers',
 idea:`<p>Minimum frame sizes, "can it be detected", "who detects", "may B send" and frame-following problems, with new numbers every time.</p>`,
 b:`<div id="m4drc"></div>`,after:'m4_drc'},

{s:4,t:'Check · minimum frame',q:'A CSMA/CD network runs at <b>100 Mbps</b> and its maximum propagation time is <b>5 µs</b>. What is the minimum frame size?',
 o:['500 bits','1000 bits','125 bits','2000 bits'],a:1,
 why:'T<sub>fr</sub> ≥ 2 × 5 = <b>10 µs</b>, and 100 Mbps × 10 µs = <b>1000 bits</b> (125 bytes).',
 whyNot:{0:'500 bits = 100 Mbps × 5 µs. It forgets the round trip, the 2 in 2 × T<sub>p</sub>.',2:'125 is the answer in <b>bytes</b>, not bits.',3:'2000 bits doubles twice: 4 × T<sub>p</sub>.'},
 hint:'The frame has to last a full round trip.'},

{s:4,t:'Check · who detects',q:'T<sub>p</sub> = 20 µs and T<sub>fr</sub> = 30 µs. A starts at 0 µs, B at the far end starts at 15 µs. Who detects the collision?',
 o:['Both A and B','Only A','Only B','Neither, because the frames don\'t collide'],a:2,
 why:'B senses idle at 15 µs (A\'s first bit arrives at 20), so they collide. B hears A at <b>20 µs</b> while sending until 45: B detects. B\'s first bit reaches A at 15 + 20 = <b>35 µs</b>, but A finished at 30: A <b>misses</b> it. The rule T<sub>fr</sub> ≥ 2T<sub>p</sub> = 40 is broken.',
 whyNot:{0:'A is done at 30 µs, before B\'s signal arrives at 35.',1:'It\'s the other way round here: B is still sending when A\'s first bit arrives at 20 µs.',3:'At 15 µs A\'s first bit is still 5 µs away from B, so B senses idle and sends.'},
 hint:'Each station detects when the other\'s first bit arrives. Is it still sending then?'},

{s:4,t:'CSMA/CA',h:'A preview: avoid collisions you can\'t detect',
 idea:`<p><b>CSMA/CA</b> (collision avoidance) is the variation of CSMA used in <b>wireless LANs</b>. A wireless station can't reliably detect a collision while it sends: its own signal is far stronger than anything arriving from far away. So instead of detecting collisions, it <mark>tries to avoid them</mark>.</p><p>The flowchart on your slides uses three tools: an <b>interframe space</b> (IFS), a <b>contention window</b> of random slots, and an <b>RTS/CTS</b> handshake with an ACK at the end. You'll see the details with wireless LANs in Chapter 4. For now, read the loop once.</p>`,
 b:`<div class="steps"><div><span>K = 0. Sense until the channel is <b>free</b> (carrier sense).</span></div><div><span>Even when it's free, wait an <b>IFS</b> first.</span></div><div><span>Choose R from 0 to 2<sup>K</sup> − 1 and wait that many slots of the <b>contention window</b> (still sensing).</span></div><div><span>Send <b>RTS</b> (request to send) and set a timer. If no <b>CTS</b> (clear to send) comes back in time: K = K + 1, wait T<sub>B</sub>, start over, or abort once K hits the limit.</span></div><div><span>CTS received: wait an IFS, <b>send the frame</b>, set a timer.</span></div><div><span><b>ACK</b> before the time-out: success. No ACK: K = K + 1 and try again.</span></div></div>`,
 key:'Wireless can\'t detect collisions, so CSMA/CA avoids them: IFS, contention window, RTS/CTS, ACK.'},

{s:4,t:'Summary',h:'Module 4 on one page',
 idea:`<p>Here are the four questions from the start, answered by each protocol, plus the two numbers exams love: the vulnerable time and the best throughput. If you can rebuild this table from memory, you know the module.</p><p>Next, Module 5 asks: what if the stations <b>take turns</b> instead of competing?</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th></th><th>Pure ALOHA</th><th>Slotted ALOHA</th><th>CSMA</th><th>CSMA/CD</th></tr>
<tr><td><b>When send?</b></td><td>Any time</td><td>Start of a slot</td><td>When sensed idle</td><td>When sensed idle (Ethernet: 1-persistent)</td></tr>
<tr><td><b>If busy?</b></td><td>Doesn't check</td><td>Doesn't check</td><td>Persistence method</td><td>Persistence method</td></tr>
<tr><td><b>Learns result</b></td><td>ACK before time-out 2T<sub>p</sub></td><td>ACK before time-out</td><td>Not defined by CSMA</td><td>Listens while sending</td></tr>
<tr><td><b>After collision</b></td><td>Backoff R × T<sub>p</sub>, resend</td><td>Backoff, resend</td><td>Not defined by CSMA</td><td>Jam, backoff R × T<sub>fr</sub>, resend</td></tr>
<tr><td><b>Vulnerable time</b></td><td>2 × T<sub>fr</sub></td><td>T<sub>fr</sub></td><td>T<sub>p</sub></td><td>T<sub>p</sub></td></tr>
<tr><td><b>Best throughput</b></td><td>18.4% at G = ½</td><td>36.8% at G = 1</td><td>see the chart</td><td>about 50% (1-persistent, G = 1); up to 90% (nonpersistent, G = 3 to 8)</td></tr></table></div>`,
 key:'ALOHA: 2Tfr, 18.4% / Tfr, 36.8%. CSMA: Tp. CSMA/CD: Tfr ≥ 2Tp.'},

{s:4,t:'Check · mixed',q:'Which pairing is correct?',
 o:['Pure ALOHA: vulnerable time T<sub>fr</sub>','Slotted ALOHA: maximum throughput 36.8% at G = 1','CSMA: vulnerable time 2 × T<sub>p</sub>','CSMA/CD: T<sub>fr</sub> ≥ T<sub>p</sub>'],a:1,
 why:'Slotted ALOHA: S = G·e<sup>−G</sup> peaks at <b>G = 1</b> with <b>0.368</b>.',
 whyNot:{0:'Pure ALOHA\'s vulnerable time is <b>2</b> × T<sub>fr</sub>. T<sub>fr</sub> is slotted.',2:'CSMA\'s vulnerable time is T<sub>p</sub>. 2 × T<sub>p</sub> is the round trip CSMA/CD frames must cover.',3:'The rule is T<sub>fr</sub> ≥ <b>2</b> × T<sub>p</sub>, a full round trip.'},
 hint:'Each wrong option is off by exactly a factor of 2.'}
);

/* ---------- module 4 helpers ---------- */
var m4_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var m4_cid=0;
function m4_rnd(n){return Math.floor(Math.random()*n)}
function m4_pick(a){return a[m4_rnd(a.length)]}
function m4_shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=m4_rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function m4_fmt(x,d){var s=(+x).toFixed(d==null?3:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s}
function m4_c(x){var p=String(x).split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return p.join('.')}
function m4_num(str){var s=String(str==null?'':str).trim().toLowerCase().replace(/−/g,'-').replace(/(\d),(?=\d{3}(\D|$))/g,'$1');
  if(/^½/.test(s))return .5;if(/^¼/.test(s))return .25;if(/^¾/.test(s))return .75;
  var f=s.match(/^([-+]?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);if(f)return parseFloat(f[1])/parseFloat(f[2]);
  s=s.replace(/\s*[x×*]\s*10\s*\^\s*([-+]?\d+)/,'e$1');
  var m=s.match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/);return m?parseFloat(m[1]):NaN}
function m4_close(x,a,tol){return isFinite(x)&&Math.abs(x-a)<=tol}
function m4_V(ok){return ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> '}
/* typeCheck normaliser: every number in the answer, rounded to dec places, joined by commas */
function m4_nn(dec){return function(x){var s=String(x).toLowerCase().replace(/−/g,'-').replace(/(\d),(?=\d{3}(\D|$))/g,'$1').replace(/½/g,'0.5').replace(/¼/g,'0.25');
  var m=s.match(/-?\d*\.?\d+(e-?\d+)?/g)||[],f=Math.pow(10,dec);return m.map(function(v){return String(Math.round(parseFloat(v)*f)/f)}).join(',')}}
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

/* ---------- taxonomy sorter ---------- */
function m4_tax(host){
  var FAM=['Random access','Controlled access','Channelization'],
    WHY=['stations compete, and nobody decides who goes next.','stations take turns: by reservation, by being polled, or by holding a token.','the channel itself is split, by frequency, time or code.'],
    ITEMS=[['ALOHA',0],['CSMA',0],['CSMA/CD',0],['CSMA/CA',0],['Reservation',1],['Polling',1],['Token passing',1],['FDMA',2],['TDMA',2],['CDMA',2]],order,k,score;
  function start(){order=m4_shuffle(ITEMS);k=0;score=0;draw()}
  function draw(){
    if(k>=order.length){host.innerHTML='<p class="note"><b>'+score+' of '+order.length+'</b> sorted right. '+(score===order.length?'The map is in your head.':'Go again until it\'s automatic.')+'</p><div class="ctl"><button data-again>Sort again</button></div>';host.querySelector('[data-again]').onclick=start;return}
    var it=order[k];
    host.innerHTML='<p class="body" style="font-size:16px">'+(k+1)+' of '+order.length+'. Where does <b>'+it[0]+'</b> belong?</p><div class="choice">'+FAM.map(function(f,j){return '<button data-j="'+j+'">'+f+'</button>'}).join('')+'</div><p class="note" data-fb></p>';
    host.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;
      host.querySelectorAll('[data-j]').forEach(function(c){c.disabled=true;if(+c.dataset.j===it[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});
      if(j===it[1])score++;
      host.querySelector('[data-fb]').innerHTML=(j===it[1]?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+FAM[it[1]]+'.</span> ')+'In '+FAM[it[1]].toLowerCase()+', '+WHY[it[1]]+'<span class="ctl" style="margin-top:8px"><button data-nx>Next →</button></span>';
      host.querySelector('[data-nx]').onclick=function(){k++;draw()}}});
  }
  start();
}

/* ---------- ALOHA 8-frame figures ---------- */
var m4_PF=[[[0,1],[1.6,2.6]],[[1.3,2.3],[3.7,4.7]],[[1.1,2.1],[5.5,6.5]],[[1.5,2.5],[4.2,5.2]]];
var m4_SF=[[0,2],[1,3],[1,5],[2,4]];
function m4_alohaFig(kind,reveal){
  var fr=[],rowY=[34,76,118,160],x0=100,sc=kind==='pure'?78:86,s='<svg viewBox="0 0 640 220"><g font-size="14">';
  if(kind==='pure')m4_PF.forEach(function(r,i){r.forEach(function(f){fr.push({st:i,a:f[0],b:f[1]})})});
  else m4_SF.forEach(function(r,i){r.forEach(function(sl){fr.push({st:i,a:sl,b:sl+1})})});
  fr.forEach(function(f){f.dead=fr.some(function(g){return g!==f&&g.a<f.b-1e-9&&f.a<g.b-1e-9})});
  if(reveal){var gs=[[1.1,2.6],[3.7,5.2]];if(kind!=='pure')gs=[[1,2],[2,3]];
    gs.forEach(function(g){s+='<rect x="'+(x0+g[0]*sc)+'" y="14" width="'+((g[1]-g[0])*sc)+'" height="166" style="fill:var(--soft);opacity:.8"/>'});}
  if(kind!=='pure'){for(var j=0;j<=6;j++)s+='<line x1="'+(x0+j*sc)+'" y1="14" x2="'+(x0+j*sc)+'" y2="186" style="stroke:var(--muted);stroke-dasharray:4 4"/>';
    for(j=0;j<6;j++)s+='<text x="'+(x0+j*sc+sc/2)+'" y="206" text-anchor="middle" class="lb">Slot '+(j+1)+'</text>';}
  rowY.forEach(function(y,i){s+='<text x="8" y="'+(y+5)+'">Station '+(i+1)+'</text><line x1="'+x0+'" y1="'+(y+14)+'" x2="625" y2="'+(y+14)+'" style="stroke:var(--line)"/>'});
  fr.forEach(function(f){var st=!reveal?'fill:var(--accent-soft);stroke:var(--accent)':f.dead?'fill:var(--bad-soft);stroke:var(--bad)':'fill:var(--good-soft);stroke:var(--good);stroke-width:2';
    s+='<rect x="'+(x0+f.a*sc+1)+'" y="'+(rowY[f.st]-9)+'" width="'+((f.b-f.a)*sc-2)+'" height="18" rx="3" style="'+st+'"/>';
    if(reveal&&!f.dead)s+='<text x="'+(x0+(f.a+f.b)/2*sc)+'" y="'+(rowY[f.st]+5)+'" text-anchor="middle" style="font-size:12px;font-weight:700;fill:var(--good)">OK</text>'});
  s+='<line class="ln" x1="'+x0+'" y1="186" x2="625" y2="186"/><text x="625" y="'+(kind==='pure'?206:186-6)+'" text-anchor="end" style="fill:var(--muted)">'+(kind==='pure'?'time →':'')+'</text>';
  if(reveal&&kind==='pure')s+='<text x="'+(x0+1.85*sc)+'" y="206" text-anchor="middle" style="font-size:13px;fill:var(--muted)">collision duration</text><text x="'+(x0+4.45*sc)+'" y="206" text-anchor="middle" style="font-size:13px;fill:var(--muted)">collision duration</text>';
  return s+'</g></svg>';
}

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

/* ---------- backoff explorer ---------- */
function m4_backoff(host){
  host.innerHTML='<div class="grid2"><label class="box"><span class="k">Failed attempts K: <span data-v></span></span><input type="range" min="0" max="15" step="1" value="2" data-i="K"></label>'+
   '<div class="box"><span class="k">Unit for T<sub>B</sub> (T<sub>p</sub> or T<sub>fr</sub>)</span><div class="ctl" style="margin-top:6px"><input class="in" data-i="u" value="2" inputmode="decimal" style="max-width:110px"><select class="in" data-i="unit" style="flex:none;max-width:90px"><option>ms</option><option>µs</option></select></div></div></div>'+
   '<div data-cells style="margin-top:12px;display:flex;flex-wrap:wrap;gap:4px"></div><p class="note" data-o style="margin-top:10px"></p><div class="ctl"><button data-roll>Pick a random R</button></div>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},rolled=-1;
  function draw(){var K=+g('K').value,u=m4_num(g('u').value),un=g('unit').value,N=Math.pow(2,K);host.querySelector('[data-v]').textContent=K;
    if(!(u>0)){host.querySelector('[data-cells]').innerHTML='';host.querySelector('[data-o]').innerHTML='Type a positive unit, like 2.';return}
    if(rolled>=N)rolled=-1;
    var cells='';if(N<=32){for(var r=0;r<N;r++)cells+='<span style="min-width:44px;padding:4px 6px;border-radius:6px;text-align:center;font:500 13px var(--f-ui);border:1px solid '+(r===rolled?'var(--accent)':'var(--line)')+';background:'+(r===rolled?'var(--accent-soft)':'var(--card)')+'">R='+r+'<br>'+m4_fmt(r*u,3)+' '+un+'</span>'}
    else cells='<span class="muted">'+m4_c(N)+' possible values of R: too many to draw.</span>';
    host.querySelector('[data-cells]').innerHTML=cells;
    var list=N<=8?'{'+Array.apply(null,Array(N)).map(function(_,r){return m4_fmt(r*u,3)}).join(', ')+'}':'{0, '+m4_fmt(u,3)+', '+m4_fmt(2*u,3)+', …, '+m4_fmt((N-1)*u,3)+'}';
    host.querySelector('[data-o]').innerHTML=(K===0?'K = 0 means no failures yet, so there is nothing to wait for: R can only be 0.':'K = '+K+', so R is chosen from 0 to 2<sup>'+K+'</sup> − 1 = '+m4_c(N-1)+': <b>'+m4_c(N)+' choices</b>.')+
      '<br>T<sub>B</sub> = R × '+m4_fmt(u,3)+' '+un+' ∈ '+list+' '+un+'. Longest wait: <b>'+m4_c(m4_fmt((N-1)*u,3))+' '+un+'</b>.'+(rolled>=0?'<br>Picked <b>R = '+rolled+'</b>, so this station waits <b>'+m4_fmt(rolled*u,3)+' '+un+'</b>.':'')}
  g('K').oninput=function(){rolled=-1;draw()};g('u').oninput=draw;g('unit').onchange=draw;
  host.querySelector('[data-roll]').onclick=function(){rolled=m4_rnd(Math.pow(2,+g('K').value));draw()};draw();
}

/* ---------- vulnerable time ---------- */
function m4_vuln(host,mode){
  host.innerHTML='<div class="ctl"><span class="lbl">Version</span><button data-m="pure">Pure ALOHA</button><button data-m="slot">Slotted ALOHA</button></div>'+
    '<div class="ctl" style="margin-top:8px"><label class="lbl" data-lab style="min-width:230px"></label><input type="range" min="-1.8" max="1.8" step="0.05" value="0.5" data-x style="flex:1;min-width:150px"></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-t></p>';
  var xs=host.querySelector('[data-x]');
  function X(u){return 40+(u+2)*125}
  function draw(){var x=+xs.value,s='<svg viewBox="0 0 640 200"><g font-size="14">',pure=mode==='pure',start=pure?x:(Math.abs(x-Math.round(x))<1e-9?Math.round(x):Math.ceil(x)),hit=pure?Math.abs(x)<1-1e-9:start===0;
    host.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode)});
    host.querySelector('[data-lab]').innerHTML=pure?'B starts at t '+(x<0?'−':'+')+' '+m4_fmt(Math.abs(x),2)+' T<sub>fr</sub>':'B\'s frame is ready at t '+(x<0?'−':'+')+' '+m4_fmt(Math.abs(x),2)+' T<sub>fr</sub>';
    var w0=pure?-1:-1,w1=pure?1:0;
    s+='<rect x="'+X(w0)+'" y="18" width="'+(X(w1)-X(w0))+'" height="128" style="fill:var(--amber-soft);opacity:.85"/>';
    if(!pure)for(var j=-2;j<=2;j++)s+='<line x1="'+X(j)+'" y1="14" x2="'+X(j)+'" y2="150" style="stroke:var(--muted);stroke-dasharray:4 4"/>';
    s+='<rect x="'+X(0)+'" y="34" width="125" height="28" rx="4" style="'+(hit?'fill:var(--bad-soft);stroke:var(--bad)':'fill:var(--accent-soft);stroke:var(--accent)')+';stroke-width:2"/><text x="'+X(0.5)+'" y="53" text-anchor="middle">A</text>';
    s+='<rect x="'+X(start)+'" y="92" width="125" height="28" rx="4" style="'+(hit?'fill:var(--bad-soft);stroke:var(--bad)':'fill:var(--good-soft);stroke:var(--good)')+';stroke-width:2"/><text x="'+X(start+0.5)+'" y="111" text-anchor="middle">B</text>';
    if(!pure&&Math.abs(start-x)>1e-9)s+=m4_arrow(X(x),106,X(start)-3,106)+'<circle cx="'+X(x)+'" cy="106" r="5" style="fill:var(--ink)"/><text x="'+X(x)+'" y="88" text-anchor="middle" style="font-size:12px;fill:var(--muted)">ready</text>';
    s+='<line class="ln" x1="30" y1="150" x2="625" y2="150"/>';
    [[-1,'t − T_fr'],[0,'t'],[1,'t + T_fr'],[2,'t + 2T_fr']].forEach(function(p){s+='<line x1="'+X(p[0])+'" y1="146" x2="'+X(p[0])+'" y2="154" style="stroke:var(--ink)"/><text x="'+X(p[0])+'" y="171" text-anchor="middle">'+m4_t(p[1])+'</text>'});
    s+='<text x="'+((X(w0)+X(w1))/2)+'" y="193" text-anchor="middle" style="font-weight:600;fill:var(--amber-ink)">vulnerable time = '+(pure?'2 × T':'T')+'<tspan baseline-shift="sub" style="font-size:10px">fr</tspan></text></g></svg>';
    host.querySelector('[data-o]').innerHTML=s;
    var a=m4_fmt(Math.abs(x),2),t;
    if(pure){if(!hit)t='B starts '+a+' T<sub>fr</sub> '+(x<0?'before':'after')+' A. The frames don\'t touch, so <b>both survive</b>.';
      else if(x<0)t='B starts '+a+' T<sub>fr</sub> before A, so B is still sending when A begins. <b>B\'s end hits A\'s start</b>: both destroyed.';
      else t='B starts '+a+' T<sub>fr</sub> after A, while A is still sending. <b>A\'s end hits B\'s start</b>: both destroyed.';
      t+=' Any start inside the shaded 2 × T<sub>fr</sub> window collides.'}
    else{t='B\'s frame is ready at t '+(x<0?'−':'+')+' '+a+' T<sub>fr</sub>, so B starts at the slot boundary <b>t'+(start===0?'':start>0?' + '+(start===1?'':start)+'T<sub>fr</sub>':' − '+(start===-1?'':-start)+'T<sub>fr</sub>')+'</b>. '+(hit?'That\'s A\'s slot: <b>both destroyed</b>.':'A different slot: <b>both survive</b>.')+' Only frames that become ready in the shaded T<sub>fr</sub> land in A\'s slot.'}
    host.querySelector('[data-t]').innerHTML=t}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;draw()}});xs.oninput=draw;draw();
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
    host.querySelector('[data-s]').innerHTML=stats?statsHTML():'<p class="note">Dashed amber = channel idle while stations hesitate. Ticks on the nonpersistent row = when each station comes back to sense. In nonpersistent, a second station that comes back less than one slot after the first still hears idle and collides.</p>'}
  function statsHTML(){var h='<table class="plain"><tr><th>'+n+' stations, p = '+p+'</th><th>First attempt collides</th><th>Idle before first send</th></tr>';
    stats.forEach(function(st,m){h+='<tr><td><b>'+NAMES[m]+'</b></td><td><div style="display:flex;align-items:center;gap:8px"><span style="display:inline-block;height:10px;width:'+Math.round(st.c*90)+'px;background:var(--bad);border-radius:5px"></span>'+Math.round(st.c*100)+'%</div></td><td>'+m4_fmt(st.idle,2)+' slots</td></tr>'});
    return h+'</table><p class="note">1-persistent never wastes idle time but collides every time two or more stations wait. Nonpersistent collides less but leaves the channel idle. Lower p means fewer collisions and more idle slots; higher p, the reverse.</p>'}
  function many(){stats=[0,1,2].map(function(m){var c=0,id=0,N=2000;for(var k=0;k<N;k++){var r=m4_raceOne(m,n,p);if(r.coll)c++;id+=r.t}return {c:c/N,idle:id/N}});one()}
  function mark(){host.querySelectorAll('[data-n]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===n)});host.querySelectorAll('[data-p]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.p===p)})}
  host.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){n=+b.dataset.n;stats=null;mark();one()}});
  host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){p=+b.dataset.p;stats=null;mark();one()}});
  host.querySelector('[data-run]').onclick=one;host.querySelector('[data-many]').onclick=many;mark();one();
}

/* ---------- throughput comparison (peaks read from the slide figure) ---------- */
function m4_tput(host){
  var D=[['Pure ALOHA',0.184,'G = ½',0,1],['Slotted ALOHA',0.368,'G = 1',0.001,1],['1-persistent CSMA',0.53,'G ≈ 1',0,0],['0.5-persistent CSMA',0.7,'G ≈ 1.5',0.05,0],['0.1-persistent CSMA',0.91,'G ≈ 2.5',0.67,0],['Nonpersistent CSMA',0.9,'still rising at G = 9',0.9,0],['0.01-persistent CSMA',1.0,'flat near 1',0.99,0]],view=0;
  host.innerHTML='<div data-pq></div><div data-ch style="margin-top:14px" hidden><div class="ctl"><button data-v="0">Best each one reaches</button><button data-v="1">At heavy load, G = 9</button></div><div class="dg" data-o style="margin-top:8px"></div><p class="muted" style="font-size:14px">ALOHA values are exact from the formulas. CSMA values are read off the slide\'s figure, so treat them as approximate.</p></div>';
  function draw(){var s='<svg viewBox="0 0 640 '+(D.length*34+20)+'"><g font-size="13">';
    host.querySelectorAll('[data-v]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.v===view)});
    D.forEach(function(d,i){var v=view?d[3]:d[1],y=10+i*34;s+='<text x="190" y="'+(y+17)+'" text-anchor="end">'+d[0]+'</text><rect x="200" y="'+(y+4)+'" width="'+Math.max(2,v*330)+'" height="18" rx="4" style="fill:'+(d[4]?'var(--amber)':'var(--accent)')+';opacity:.85"/><text x="'+(208+Math.max(2,v*330))+'" y="'+(y+17)+'">'+(view?(v<0.01?'≈ 0':(d[4]?'':'≈ ')+m4_fmt(v,3)):(d[4]?'':'≈ ')+m4_fmt(v,3)+(view?'':', '+d[2]))+'</text>'});
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>'}
  predict(host.querySelector('[data-pq]'),{q:'<p>Load the channel heavily: <b>G = 9</b> attempts per frame time. Which one still delivers the most?</p>',options:['1-persistent CSMA','Slotted ALOHA','0.01-persistent CSMA','0.5-persistent CSMA'],a:2,
    why:'The most cautious method wins under heavy load. With p = 0.01, so few stations jump in per slot that collisions almost vanish, and S stays near <b>1</b>. 1-persistent and slotted ALOHA have collapsed to almost 0 by then.',
    reveal:function(){var c=host.querySelector('[data-ch]');c.hidden=false;draw();return ''}});
  host.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){view=+b.dataset.v;draw()}});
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
function m4_lab(host){
  var P={Tp:25,Tfr:40,tB:23},cd=true,rev=false,pred={};
  var PRE=[['D7',25,40,23],['Ethernet worst case',25.6,51.2,25.5],['B starts late',25,40,30],['Same moment',50,120,0],['Short frame',3,5,2.5]];
  host.innerHTML='<div class="grid3"><label class="box"><span class="k">T<sub>p</sub> (A to B): <span data-v="Tp"></span> µs</span><input type="range" min="1" max="50" step="0.1" data-i="Tp"><span class="muted" style="font-size:13px" data-d></span></label>'+
    '<label class="box"><span class="k">T<sub>fr</sub>: <span data-v="Tfr"></span> µs</span><input type="range" min="2" max="130" step="0.1" data-i="Tfr"><span class="muted" style="font-size:13px" data-r></span></label>'+
    '<label class="box"><span class="k">B senses at: <span data-v="tB"></span> µs</span><input type="range" min="0" max="150" step="0.1" data-i="tB"><span class="muted" style="font-size:13px">A starts at 0</span></label></div>'+
    '<div class="ctl" style="margin-top:10px"><span class="lbl">Presets</span>'+PRE.map(function(p,i){return '<button data-pr="'+i+'">'+p[0]+'</button>'}).join('')+'</div>'+
    '<div class="ctl" style="margin-top:6px"><span class="lbl">Collision detection</span><button data-cd="1">On (CSMA/CD)</button><button data-cd="0">Off</button></div>'+
    '<div data-o style="margin-top:10px"></div><div data-pr2 style="margin-top:6px"></div>';
  var g=function(k){return host.querySelector('[data-i='+k+']')};
  function sync(){['Tp','Tfr','tB'].forEach(function(k){g(k).value=P[k];host.querySelector('[data-v='+k+']').textContent=m4_fmt(P[k],2)});
    host.querySelector('[data-d]').textContent='= '+m4_c(Math.round(P.Tp*200))+' m at 2 × 10⁸ m/s';
    host.querySelector('[data-r]').textContent='2 × Tp = '+m4_fmt(2*P.Tp,2)+' µs: '+(P.Tfr>=2*P.Tp-1e-9?'rule holds':'rule broken')}
  function verdict(r){var L=[],f=function(x){return m4_fmt(x,2)};
    if(!r.collide){L.push(r.bBusy?'<b>Collide? No.</b> A\'s first bit reached B at '+f(r.Tp)+' µs, so at '+f(r.tB)+' µs B senses <b>busy</b>. Being 1-persistent, B keeps sensing and starts the moment A\'s last bit has passed, at '+f(r.Tp)+' + '+f(r.Tfr)+' = '+f(r.bStart)+' µs.':'<b>Collide? No.</b> A\'s last bit passed B at '+f(r.Tp+r.Tfr)+' µs, before B senses at '+f(r.tB)+' µs. The channel is idle.');L.push('Nobody has a collision to detect.')}
    else{L.push('<b>Collide? Yes.</b> B senses at '+f(r.tB)+' µs, but A\'s first bit only reaches B at '+f(r.Tp)+' µs, so B hears idle and sends. The first bits meet at '+f(r.meetT)+' µs, '+(r.meetX>0.99&&r.meetX<1?m4_fmt(r.meetX*100,1):Math.round(r.meetX*100))+'% of the way from A to B.');
      L.push(r.aDet?'<b>A detects? Yes.</b> B\'s first bit reaches A at '+f(r.tB)+' + '+f(r.Tp)+' = '+f(r.aHear)+' µs, and A is still sending (until '+f(r.Tfr)+' µs).'+(cd?' A aborts there.':''):'<b>A detects? No.</b> B\'s first bit reaches A at '+f(r.tB)+' + '+f(r.Tp)+' = '+f(r.aHear)+' µs, but A finished at '+f(r.Tfr)+' µs. <b>A thinks its frame got through.</b>');
      L.push(r.bDet?'<b>B detects? Yes.</b> A\'s first bit reaches B at '+f(r.Tp)+' µs, while B is sending (until '+f(r.tB+r.Tfr)+' µs).'+(cd?' B aborts there.':''):'<b>B detects? No.</b> A\'s first bit reaches B at '+f(r.Tp)+' µs, but B finished at '+f(r.tB+r.Tfr)+' µs.');
      if(!cd)L.push('<span class="muted">Collision detection is off, so both send their whole frames anyway. Turn it on to see them cut short.</span>')}
    var ok=r.Tfr>=2*r.Tp-1e-9;L.push('<b>Rule check:</b> T<sub>fr</sub> = '+f(r.Tfr)+' µs '+(ok?'≥':'&lt;')+' 2 × T<sub>p</sub> = '+f(2*r.Tp)+' µs. '+(ok?'Every collision gets back to A while A is still sending, wherever B starts.':'Broken: if B starts late enough, A finishes before the collision gets back.'));
    return L}
  function draw(){var r=m4_cdCalc(P.Tp,P.Tfr,P.tB);sync();
    host.querySelectorAll('[data-cd]').forEach(function(b){b.setAttribute('aria-pressed',(b.dataset.cd==='1')===cd)});
    host.querySelector('[data-o]').innerHTML=m4_stSvg({Tp:P.Tp,Tfr:P.Tfr,tB:P.tB,cd:cd,trim:rev,show:{sense:true,meet:rev,aHear:rev,bHear:rev}});
    var truth={c:r.collide,a:!!(r.collide&&r.aDet),b:!!(r.collide&&r.bDet)},Q=[['c','Do the frames collide?'],['a','Does A detect a collision?'],['b','Does B detect a collision?']],h='';
    if(!rev){h='<p class="body" style="font-size:16px">Make your call, then reveal.</p>'+Q.map(function(q){return '<div class="ctl" style="margin-top:6px"><span class="lbl" style="min-width:210px">'+q[1]+'</span><button data-y="'+q[0]+'"'+(pred[q[0]]===true?' aria-pressed="true"':'')+'>Yes</button><button data-nn="'+q[0]+'"'+(pred[q[0]]===false?' aria-pressed="true"':'')+'>No</button></div>'}).join('')+'<div class="ctl" style="margin-top:10px"><button data-rv class="go">Reveal</button></div>'}
    else{var got=Q.filter(function(q){return pred[q[0]]===truth[q[0]]}).length,any=Q.some(function(q){return q[0] in pred});
      h='<div class="note">'+(any?'<p>'+Q.map(function(q){return (q[0] in pred?(pred[q[0]]===truth[q[0]]?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>'):'<span class="muted">·</span>')+' '+q[1]+' '+(truth[q[0]]?'Yes':'No')}).join('<br>')+'</p><p><b>'+got+' of 3</b> called right.</p>':'')+verdict(r).map(function(x){return '<p>'+x+'</p>'}).join('')+'</div><div class="ctl"><button data-again>New call</button></div>'}
    var pr=host.querySelector('[data-pr2]');pr.innerHTML=h;
    pr.querySelectorAll('[data-y]').forEach(function(b){b.onclick=function(){pred[b.dataset.y]=true;draw()}});
    pr.querySelectorAll('[data-nn]').forEach(function(b){b.onclick=function(){pred[b.dataset.nn]=false;draw()}});
    var rv=pr.querySelector('[data-rv]');if(rv)rv.onclick=function(){rev=true;draw()};
    var ag=pr.querySelector('[data-again]');if(ag)ag.onclick=function(){rev=false;pred={};draw()}}
  ['Tp','Tfr','tB'].forEach(function(k){g(k).oninput=function(){P[k]=+g(k).value;rev=false;pred={};draw()}});
  host.querySelectorAll('[data-pr]').forEach(function(b){b.onclick=function(){var p=PRE[+b.dataset.pr];P={Tp:p[1],Tfr:p[2],tB:p[3]};rev=false;pred={};draw()}});
  host.querySelectorAll('[data-cd]').forEach(function(b){b.onclick=function(){cd=b.dataset.cd==='1';draw()}});
  draw();
}

/* ---------- bits on the cable ---------- */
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
      m.push(og?'G is right.':'G = frames per second × T<sub>fr</sub>.');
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
    if(p.t==='detect'){var ok=p.Tfr>=2*p.Tp;return 'Needed: T<sub>fr</sub> ≥ 2 × T<sub>p</sub> = <b>'+f(2*p.Tp)+' µs</b>. Here T<sub>fr</sub> = '+p.Tfr+' µs, so <b>'+(ok?'yes':'no')+'</b>'+(ok?'.':': a collision near the far end can return after the sender has finished.')}
    if(p.t==='who'){var r=p.r;if(!r.collide)return 'A\'s first bit reaches B at '+p.Tp+' µs. At '+p.tB+' µs B senses <b>busy</b>, waits until A\'s last bit passes ('+(p.Tp+p.Tfr)+' µs), so <b>no collision</b> and nothing to detect.';
      return 'At '+p.tB+' µs A\'s first bit hasn\'t reached B (arrives at '+p.Tp+'), so B sends: <b>collision</b>.<br>A hears B at '+p.tB+' + '+p.Tp+' = '+r.aHear+' µs; A sends until '+p.Tfr+': A <b>'+(r.aDet?'detects':'misses it')+'</b>.<br>B hears A at '+p.Tp+' µs; B sends until '+(p.tB+p.Tfr)+': B <b>'+(r.bDet?'detects':'misses it')+'</b>.'}
    if(p.t==='scale')return 'Same size, same T<sub>p</sub>, so the frame must still last 51.2 µs. Bits scale with the rate: 512 × '+m4_c(p.R[0]/1e7)+' = <b>'+m4_c(p.ans)+' bits</b>.';
    if(p.t==='may')return 'T<sub>p</sub> = '+m4_c(p.d)+' / 2 × 10⁸ = <b>'+p.Tp+' µs</b>. '+(p.x<p.Tp?'At +'+p.x+' µs A\'s first bit hasn\'t arrived, so B senses idle and <b>may send</b>, and a <b>collision</b> follows.':'At +'+p.x+' µs A\'s signal is already at B, so the channel is busy: B <b>may not send</b>, and there is no collision.');
    return 'First bit: T<sub>p</sub> = <b>'+p.Tp+' µs</b>.<br>Last bit leaves T<sub>fr</sub> after the first and travels the same way: <b>'+p.Tfr+' µs</b> after the first.<br>Medium busy: T<sub>fr</sub> + T<sub>p</sub> = <b>'+(p.Tfr+p.Tp)+' µs</b>.'},
  check:function(p,inp){var ok,m=[],yn=function(v){return v==='Yes'?true:v==='No'?false:null};
    if(p.t==='fmin'){var b=m4_num(inp.b),y=m4_num(inp.y),ob=m4_close(b,p.bits,0.5),oy=m4_close(y,p.bits/8,0.02)||y===Math.ceil(p.bits/8);ok=ob&&oy;
      if(!ob&&m4_close(b,p.bits/2,0.5))m.push('Bits: you forgot the round trip. It\'s 2 × T<sub>p</sub>.');if(!oy&&m4_close(y,p.bits*8,1))m.push('Bytes = bits / 8.')}
    else if(p.t==='detect'){var a=yn(inp.y),mm=m4_num(inp.m);ok=a===(p.Tfr>=2*p.Tp)&&m4_close(mm,2*p.Tp,0.01);if(!m4_close(mm,2*p.Tp,0.01)&&m4_close(mm,p.Tp,0.01))m.push('The frame must cover the round trip, 2 × T<sub>p</sub>.')}
    else if(p.t==='who'){var r=p.r,tc=r.collide,ta=!!(r.collide&&r.aDet),tb=!!(r.collide&&r.bDet);ok=yn(inp.c)===tc&&yn(inp.a)===ta&&yn(inp.b)===tb;
      if(yn(inp.c)===false&&tc)m.push('B senses before A\'s first bit arrives, so it hears idle.')}
    else if(p.t==='scale'){var x=m4_num(inp.b);ok=m4_close(x,p.ans,0.5);if(!ok&&x<512)m.push('Faster means each bit is shorter, so you need <b>more</b> bits to fill the same round trip.')}
    else if(p.t==='may'){ok=yn(inp.m)===(p.x<p.Tp)&&yn(inp.c)===(p.x<p.Tp)}
    else{var A=m4_num(inp.a),B=m4_num(inp.b),C=m4_num(inp.c);ok=m4_close(A,p.Tp,0.01)&&m4_close(B,p.Tfr,0.01)&&m4_close(C,p.Tfr+p.Tp,0.01);
      if(m4_close(B,p.Tfr+p.Tp,0.01))m.push('The last bit arrives T<sub>fr</sub> + T<sub>p</sub> after the start, which is T<sub>fr</sub> after the first bit.')}
    return {ok:ok,html:m4_V(ok)+(m.length?m.join(' '):(ok?'':'Check your numbers, or press Show working.'))}}
};

/* ---------- hooks ---------- */
function m4_sp(id,s){var h=document.getElementById(id);h.classList.add('only-last');stepPlayer(h,s.steps)}
Object.assign(AFTER,{
  m4_coll:function(){predict(document.getElementById('m4coll'),{q:'<p>A and B share one cable. Both start sending a frame at the same moment. What does a receiver on the cable get?</p>',options:['A\'s frame','B\'s frame','Both frames, one after the other','A garbled mix: neither frame survives'],a:3,why:'The two signals add together on the wire, so every bit the receiver sees is a mix. Neither frame can be read. That\'s a <b>collision</b>, and avoiding or handling it is what this whole module is about.'})},
  m4_tax:function(){m4_tax(document.getElementById('m4tax'))},
  m4_pure:function(){var f=document.getElementById('m4pfig');f.innerHTML='<div class="dg">'+m4_alohaFig('pure',false)+'</div>';
    predict(document.getElementById('m4pq'),{q:'<p>Four stations, eight frames, pure ALOHA. <b>How many of these frames get through?</b></p>',options:['2','4','6','8'],a:0,why:'Only Station 1\'s first frame and Station 3\'s last frame are clear of everything. The other six each overlap at least one frame, sometimes by a sliver, and every overlap kills <b>both</b> frames.',reveal:function(){f.innerHTML='<div class="dg">'+m4_alohaFig('pure',true)+'</div>';return ''}})},
  m4_aflow:function(s){m4_sp('m4aflow',s)},
  m4_backoff:function(){m4_backoff(document.getElementById('m4boff'));
    typeCheck(document.getElementById('m4boffq'),{prompt:'<p>Same network, T<sub>p</sub> = 2 ms. After the third failure, K = 3. What is the <b>longest</b> possible backoff T<sub>B</sub>, in ms?</p>',answers:['14'],norm:m4_nn(3),placeholder:'ms',
      hints:[{match:'^\\s*16\\b',msg:'That\'s 2³ × 2. R only goes up to 2³ − 1 = 7.'},{match:'^\\s*6\\b',msg:'That\'s K = 2. With K = 3, R goes up to 7.'},{match:'^\\s*7\\b',msg:'7 is the largest R. Multiply by T<sub>p</sub> = 2 ms.'},{match:'^\\s*8\\b',msg:'8 is how many values R can take. The largest is 7.'}],
      why:'R goes from 0 to 2³ − 1 = 7, so the longest wait is 7 × 2 ms = <b>14 ms</b>.'})},
  m4_vulnP:function(){m4_vuln(document.getElementById('m4vuln'),'pure')},
  m4_vulnS:function(){m4_vuln(document.getElementById('m4vuln2'),'slot')},
  m4_cfq:function(){typeCheck(document.getElementById('m4cfq'),{prompt:'<p>Now a pure ALOHA network sends <b>400-bit</b> frames on a <b>100-kbps</b> channel. What is the vulnerable time, in ms?</p>',answers:['8'],norm:m4_nn(3),placeholder:'ms',
    hints:[{match:'^\\s*4\\b',msg:'That\'s T<sub>fr</sub>. Pure ALOHA\'s window is twice that.'},{match:'^\\s*0?\\.25',msg:'Flip it: T<sub>fr</sub> = bits / rate = 400 / 100,000.'},{match:'^\\s*0?\\.5\\b',msg:'Flip it: T<sub>fr</sub> = bits / rate = 400 / 100,000.'}],
    why:'T<sub>fr</sub> = 400 / 100,000 = <b>4 ms</b>, and pure ALOHA\'s vulnerable time is 2 × 4 = <b>8 ms</b>.'})},
  m4_slot:function(){var f=document.getElementById('m4sfig');f.innerHTML='<div class="dg">'+m4_alohaFig('slot',false)+'</div>';
    predict(document.getElementById('m4sq'),{q:'<p>The same four stations, now slotted. <b>How many of these eight frames get through?</b></p>',options:['2','4','6','8'],a:1,why:'Slot 2 has Stations 2 and 3, and slot 3 has Stations 1 and 4: those four frames die. The other four have a slot to themselves. Pure ALOHA saved only 2 of 8.',reveal:function(){f.innerHTML='<div class="dg">'+m4_alohaFig('slot',true)+'</div>';return ''}})},
  m4_d1:function(){typeCheck(document.getElementById('m4d1'),{prompt:'<p>Stations in an ALOHA network send frames of <b>1000 bits</b> at <b>1 Mbps</b>. What is the vulnerable time for <b>pure</b> ALOHA, and for <b>slotted</b> ALOHA?</p><p>Type both in ms as <code>pure, slotted</code>.</p>',answers:['2, 1'],norm:m4_nn(3),placeholder:'pure, slotted',
    hints:[{match:'^\\s*1\\s*[,;/ ]+\\s*2\\b',msg:'Swapped. Pure has the bigger window.'},{match:'^\\s*1\\s*[,;/ ]+\\s*0?\\.5',msg:'Slotted\'s window is T<sub>fr</sub> itself, and pure is 2 × T<sub>fr</sub>.'},{match:'^\\s*2\\s*[,;/ ]+\\s*2\\b',msg:'Slotted halves the pure window.'},{match:'2000',msg:'Those look like µs. The question asks for ms.'}],
    why:'T<sub>fr</sub> = 1000 / 10⁶ = <b>1 ms</b>. Pure: 2 × 1 = <b>2 ms</b>. Slotted: <b>1 ms</b>.'})},
  m4_curve:function(){m4_curve(document.getElementById('m4curve'))},
  m4_alab:function(){m4_alohaLab(document.getElementById('m4lab1'))},
  m4_thq:function(){typeCheck(document.getElementById('m4thq'),{prompt:'<p>The same channel is offered <b>2000 frames/s</b>. With pure ALOHA, what is the throughput S? Give 3 decimals.</p>',answers:['0.037'],norm:m4_nn(3),placeholder:'e.g. 0.184',
    hints:[{match:'^\\s*0?\\.27',msg:'That\'s G·e<sup>−G</sup>, the slotted formula. Pure uses e<sup>−2G</sup>.'},{match:'^\\s*2\\b',msg:'That\'s G. Now put it into S = G·e<sup>−2G</sup>.'}],
    why:'G = 2000 × 1 ms = <b>2</b>. S = 2 × e<sup>−4</sup> = <b>0.037</b>, far below the 0.184 peak. Offering more traffic made things much worse.'})},
  m4_d2:function(){predict(document.getElementById('m4d2'),{q:'<p>A pure ALOHA network runs at <b>G = ½</b>. What happens to the throughput if G rises to <b>1</b>? And if it falls to <b>¼</b>?</p>',options:['Rises in both cases','Falls in both cases','Rises, then falls','Falls, then rises'],a:1,
    why:'G = ½ is the peak, S = 0.184. At G = 1, S = 0.135: too many frames, more collisions. At G = ¼, S = 0.152: too few frames, the channel sits idle. Away from the peak, both directions lose.'})},
  m4_slq:function(){typeCheck(document.getElementById('m4slq'),{prompt:'<p>Slotted ALOHA on the same channel is offered <b>2000 frames/s</b>. What is the throughput S? Give 3 decimals.</p>',answers:['0.271'],norm:m4_nn(3),placeholder:'e.g. 0.368',
    hints:[{match:'^\\s*0?\\.03',msg:'That\'s the pure formula. Slotted uses G·e<sup>−G</sup>.'},{match:'^\\s*0?\\.368',msg:'0.368 is the maximum, at G = 1. Here G = 2.'}],
    why:'G = 2, S = 2 × e<sup>−2</sup> = <b>0.271</b>. Pure ALOHA managed only 0.037 at the same load.'})},
  m4_d3:function(){typeCheck(document.getElementById('m4d3'),{prompt:'<p>A pure ALOHA network has a data rate of <b>10 Mbps</b>. What is the maximum number of <b>1000-bit</b> frames per second it can deliver successfully? And if it were slotted ALOHA?</p><p>Type <code>pure, slotted</code> in frames per second.</p>',answers:['1840, 3680','1839, 3679','1839, 3680','1840, 3679'],norm:m4_nn(0),placeholder:'pure, slotted',
    hints:[{match:'^\\s*3,?68\\d\\s*[,;/ ]',msg:'Swapped. Pure ALOHA delivers less.'},{match:'10,?000',msg:'10,000 frames/s is the raw capacity. Only S<sub>max</sub> of it gets through.'},{match:'^\\s*0?\\.18',msg:'Those are the fractions. Multiply each by the 10,000 frames/s the channel can carry.'}],
    why:'T<sub>fr</sub> = 1000 / 10<sup>7</sup> = <b>100 µs</b>, so the channel carries at most <b>10,000 frames/s</b>. Pure: 0.184 × 10,000 = <b>1840 frames/s</b>. Slotted: 0.368 × 10,000 = <b>3680 frames/s</b>.'})},
  m4_dra:function(){m4_drill(document.getElementById('m4dra'),m4_DA)},
  m4_cs:function(){predict(document.getElementById('m4cs'),{q:'<p>B starts sending at t = 0. C is <b>T<sub>p</sub> = 5 µs</b> away and senses the channel at <b>t = 2 µs</b>. What does C hear?</p>',options:['Busy: B is already sending','Idle: B\'s first bit hasn\'t reached C yet'],a:1,
    why:'B\'s first bit reaches C only at 5 µs. At 2 µs the cable next to C is still silent, so C hears <b>idle</b>. If C sends now, the two frames collide.'})},
  m4_why:function(s){m4_sp('m4why',s)},
  m4_sense:function(){m4_sense(document.getElementById('m4sense'))},
  m4_d4:function(){typeCheck(document.getElementById('m4d4'),{prompt:'<p>Propagation delay <b>T<sub>p</sub> = 5 µs</b>, frame transmission time <b>T<sub>fr</sub> = 10 µs</b>.</p><p>a. The first bit reaches the destination after ___ µs.<br>b. The last bit arrives ___ µs after the first bit.<br>c. The medium carries part of this frame for ___ µs in total.</p><p>Type <code>a, b, c</code>.</p>',answers:['5, 10, 15'],norm:m4_nn(3),placeholder:'a, b, c',
    hints:[{match:'^\\s*5\\s*[,;/ ]+\\s*15',msg:'b: the last bit arrives at 15 µs from the start, but that is 10 µs after the first bit.'},{match:'^\\s*5\\s*[,;/ ]+\\s*10\\s*[,;/ ]+\\s*10\\b',msg:'c: the medium is busy from the first bit leaving until the last bit arrives: T<sub>fr</sub> + T<sub>p</sub>.'},{match:'^\\s*10\\b',msg:'a: the first bit only has to travel, which takes T<sub>p</sub>.'},{match:'20\\s*$',msg:'c: it\'s one way, T<sub>fr</sub> + T<sub>p</sub>, not a round trip.'}],
    why:'a. The first bit only has to travel: <b>T<sub>p</sub> = 5 µs</b>. b. The last bit leaves 10 µs after the first and travels the same distance, so it arrives <b>10 µs</b> after the first. c. From the first bit leaving (0) to the last bit arriving (15): <b>T<sub>fr</sub> + T<sub>p</sub> = 15 µs</b>.'})},
  m4_race:function(){m4_race(document.getElementById('m4race'))},
  m4_pp:function(){predict(document.getElementById('m4pp'),{q:'<p>Five stations are waiting for a busy channel, all using <b>1-persistent</b>. What happens the instant the channel goes idle?</p>',options:['One of them sends; the others notice and wait','All five send at once and collide','They take turns in station order','Nobody sends until a slot boundary'],a:1,
    why:'1-persistent means "send at once" when idle. All five see idle at the same moment, and all five send. That\'s why it has the <b>highest</b> collision chance.'})},
  m4_tput:function(){m4_tput(document.getElementById('m4tput'))},
  m4_first:function(s){m4_sp('m4first',s)},
  m4_abort:function(){m4_abortDemo(document.getElementById('m4abort'))},
  m4_snake:function(){m4_snake(document.getElementById('m4snake'));
    typeCheck(document.getElementById('m4snq'),{prompt:'<p><b>1 Gbps</b>, V = 2 × 10⁸ m/s, and a <b>50 m</b> cable. How many bits does the cable hold at once?</p>',answers:['250'],norm:m4_nn(3),placeholder:'bits',
      hints:[{match:'^\\s*5\\b',msg:'5 is bits per meter. Multiply by the 50 m.'},{match:'^\\s*0?\\.2\\b',msg:'That\'s meters per bit. You want bits per meter, R / V.'},{match:'^\\s*10\\b',msg:'That divides 50 by 5. Multiply instead.'}],
      why:'10⁹ / (2 × 10⁸) = <b>5 bits per meter</b>, so 50 m holds 50 × 5 = <b>250 bits</b>.'})},
  m4_mfq:function(){typeCheck(document.getElementById('m4mfq'),{prompt:'<p>A <b>10-Mbps</b> CSMA/CD network has a maximum propagation time of <b>10 µs</b>. What is the minimum frame size, in bits?</p>',answers:['200'],norm:m4_nn(3),placeholder:'bits',
    hints:[{match:'^\\s*100\\b',msg:'That covers one way only. The frame must last the round trip, 2 × T<sub>p</sub>.'},{match:'^\\s*25\\b',msg:'25 is the answer in bytes. The question asks for bits.'},{match:'^\\s*400\\b',msg:'That doubles twice. T<sub>fr</sub> = 2 × T<sub>p</sub> = 20 µs.'}],
    why:'T<sub>fr</sub> ≥ 2 × 10 = <b>20 µs</b>, and 10⁷ × 20 × 10⁻⁶ = <b>200 bits</b> (25 bytes).'})},
  m4_lab:function(){m4_lab(document.getElementById('m4lab'))},
  m4_d5:function(){predict(document.getElementById('m4d5a'),{q:'<p>T<sub>p</sub> = <b>3 µs</b> and T<sub>fr</sub> = <b>5 µs</b> in a CSMA/CD network. Can a collision always be detected?</p>',options:['Yes, because T<sub>fr</sub> &gt; T<sub>p</sub>','No, because T<sub>fr</sub> &lt; 2 × T<sub>p</sub> = 6 µs'],a:1,
    why:'The frame must last a full round trip, 2 × 3 = <b>6 µs</b>. A 5 µs frame can end before a collision near the far end gets back, so some collisions go unnoticed.'});
    typeCheck(document.getElementById('m4d5b'),{prompt:'<p>A 10-Mbps CSMA/CD network needs a minimum frame of <b>512 bits</b>. Keep the network size fixed. What is the minimum frame at <b>100 Mbps</b>, <b>1 Gbps</b> and <b>10 Gbps</b>?</p><p>Type the bits as <code>a, b, c</code>.</p>',answers:['5120, 51200, 512000'],norm:m4_nn(0),placeholder:'a, b, c',
      hints:[{match:'^\\s*51\\.2',msg:'Faster means each bit is shorter, so you need more bits to fill the same round trip, not fewer.'},{match:'^\\s*640\\b',msg:'Those look like bytes. The question asks for bits.'}],
      why:'Same size means the same T<sub>p</sub>, so the frame must still last 51.2 µs. At higher rates more bits fit in 51.2 µs: <b>5120</b>, <b>51,200</b> and <b>512,000 bits</b>. In Chapter 4 you\'ll see the other way out that faster Ethernets use: keep the frame size and shrink the network.'})},
  m4_cdflow:function(s){m4_sp('m4cdflow',s)},
  m4_en:function(){predict(document.getElementById('m4en'),{q:'<p>A station measures <b>double</b> the normal energy level on the medium. What is going on?</p>',options:['The channel is idle','One frame is being sent','A collision','Two frames back to back'],a:2,
    why:'Two signals on the wire at once add up to double the energy. That\'s how a CSMA/CD station recognizes a <b>collision</b> while it sends.'})},
  m4_d6:function(){predict(document.getElementById('m4d6a'),{q:'<p>May B start at <b>t<sub>1</sub> + 8 µs</b>? What happens?</p>',options:['No, the channel is busy at B','Yes: B senses idle, and the frames collide','Yes, and both frames get through'],a:1,
    why:'T<sub>p</sub> = 2000 / (2 × 10⁸) = <b>10 µs</b>. At t<sub>1</sub> + 8 µs A\'s first bit is still 2 µs away from B, so B senses idle and may send. A collision follows.'});
    predict(document.getElementById('m4d6b'),{q:'<p>May B start at <b>t<sub>1</sub> + 11 µs</b>?</p>',options:['Yes, and a collision follows','No: A\'s signal is already at B, so the channel is busy'],a:1,
    why:'A\'s first bit reached B at t<sub>1</sub> + 10 µs. One microsecond later B senses <b>busy</b> and must not send.'})},
  m4_d7:function(){predict(document.getElementById('m4d7a'),{q:'<p><b>a.</b> Do the frames collide?</p>',options:['Yes','No'],a:0,why:'At 23 µs B senses idle, because A\'s first bit only arrives at 25 µs. B sends, and the frames collide.'});
    predict(document.getElementById('m4d7b'),{q:'<p><b>b.</b> Does A detect the collision?</p>',options:['Yes','No'],a:1,why:'B\'s first bit reaches A at 23 + 25 = <b>48 µs</b>, but A finished at <b>40 µs</b>. A never learns its frame was lost.'});
    predict(document.getElementById('m4d7c'),{q:'<p><b>c.</b> Does B detect the collision?</p>',options:['Yes','No'],a:0,why:'A\'s first bit reaches B at <b>25 µs</b>, while B is still sending (until 63 µs). The root cause: T<sub>fr</sub> = 40 &lt; 2 × T<sub>p</sub> = 50, so the minimum-frame rule is broken.'})},
  m4_drc:function(){m4_drill(document.getElementById('m4drc'),m4_DC)}
});

Object.assign(WN3,{
  m4_coll:'Predict: two stations sending at once on one cable; correct answer is a garbled mix where neither frame survives (a collision).',
  m4_tax:'Sorting game: classify protocols. Random access = ALOHA, CSMA, CSMA/CD, CSMA/CA; controlled = reservation, polling, token passing; channelization = FDMA, TDMA, CDMA.',
  m4_pure:'Pure ALOHA figure with 4 stations and 8 frames; predict how many survive: 2 (Station 1 first frame, Station 3 last frame).',
  m4_aflow:'Step-through of the pure ALOHA flowchart: send, wait time-out 2Tp, no ACK, K=K+1, abort if K>Kmax (15), else R from 0..2^K-1, wait TB=R×Tp, resend; scenario R=1 then R=2 then success.',
  m4_backoff:'Backoff explorer (K slider, unit) listing R values 0..2^K-1 and TB=R×unit; then typeCheck: Tp=2 ms, K=3, longest TB = 14 ms.',
  m4_vulnP:'Slider for B start relative to A in pure/slotted ALOHA; pure collides when |offset|<Tfr (vulnerable 2Tfr), slotted when B becomes ready in (t−Tfr, t] (vulnerable Tfr).',
  m4_vulnS:'Same vulnerable-time widget, starting in slotted mode: vulnerable time Tfr.',
  m4_cfq:'TypeCheck: pure ALOHA, 400-bit frames at 100 kbps: Tfr 4 ms, vulnerable time 8 ms.',
  m4_slot:'Slotted ALOHA figure, 4 stations 8 frames in 6 slots; predict survivors: 4 (slots 2 and 3 have collisions).',
  m4_d1:'TypeCheck D1: 1000 bits at 1 Mbps, Tfr 1 ms; vulnerable pure 2 ms, slotted 1 ms (answer "2, 1").',
  m4_curve:'Plot of S = G e^-2G (pure) and S = G e^-G (slotted) with a G slider; peaks 0.184 at G=1/2 and 0.368 at G=1.',
  m4_alab:'Random-traffic ALOHA simulator: Poisson attempts at load G, colours survivors/collisions, compares measured S over 3000 frame times with the formula.',
  m4_thq:'TypeCheck: 200-bit frames, 200 kbps (Tfr 1 ms), 2000 frames/s offered, pure: G=2, answer S=2e^-4=0.037. The slides compute frames that survive as S x frames offered (500 x 0.184 = 92).',
  m4_d2:'Predict D2: pure ALOHA at G=1/2, then G=1 or G=1/4: throughput falls in both cases (0.135 and 0.152 vs 0.184).',
  m4_slq:'TypeCheck: slotted, same channel, 2000 frames/s: G=2, answer S=2e^-2=0.271.',
  m4_d3:'TypeCheck D3: 10 Mbps, 1000-bit frames, capacity 10,000 frames/s; pure max 1840, slotted 3680 frames/s.',
  m4_dra:'ALOHA drill with random problems: vulnerable time, G/S/survivors from frames per second (survivors = S x frames offered, as on the slides; S/Tfr also accepted), max successful frames/s, backoff count and longest TB. Use DL.aloha and DL.backoff to verify.',
  m4_cs:'Predict: B starts at 0, C is Tp=5 µs away and senses at 2 µs: C hears idle.',
  m4_why:'Step-through space-time diagram: B senses idle and sends at t1, C senses idle at t2 before B\'s bit arrives, signals collide, plain CSMA keeps sending.',
  m4_sense:'Slider of time since A started (in Tp units); stations B (0.25), C (0.6), D (1.0) turn busy when A\'s first bit reaches them; vulnerable time is Tp.',
  m4_d4:'TypeCheck D4: Tp 5 µs, Tfr 10 µs: first bit at 5, last bit 10 after first, medium busy 15 µs (answer "5, 10, 15").',
  m4_race:'Persistence race: n waiting stations when channel goes idle; 1-persistent always collides (n≥2), nonpersistent re-senses at random times (collide if two within 1 slot), p-persistent sends per slot with probability p; stats over 2000 runs.',
  m4_pp:'Predict: five 1-persistent stations waiting, channel goes idle: all five send at once and collide.',
  m4_tput:'Predict which protocol delivers most at G=9 (0.01-persistent CSMA), then bar chart of peak throughputs (pure 0.184, slotted 0.368 exact; CSMA values approximate from the slide figure).',
  m4_first:'Step-through: A and C Tp=15 µs apart, A starts 0, C at 10; C detects at 15 and aborts (sent 5 µs), A detects at 25 and aborts (sent 25 µs).',
  m4_abort:'Toggle collision detection on the same A/C collision: with CD the channel clears by about 40 µs, without CD dead signal lasts until 85 µs.',
  m4_snake:'Bits-on-the-cable calculator (bits per meter = R/V, cable bit length, frame length in meters vs round trip); typeCheck: 1 Gbps, 50 m: 250 bits.',
  m4_mfq:'TypeCheck: 10 Mbps, Tp 10 µs: minimum frame 200 bits.',
  m4_lab:'Centerpiece space-time lab: sliders Tp, Tfr, B sense time (A starts at 0), CD on/off, predictions for collide / A detects / B detects then reveal. Rules: B senses busy if tB ≥ Tp (then waits until Tp+Tfr); else collision, A detects iff tB+Tp ≤ Tfr, B detects iff Tp ≤ tB+Tfr. Use DL.csma_detect.',
  m4_d5:'D5: predict Tp=3, Tfr=5: not every collision detected (needs 6 µs); typeCheck scaling 512 bits at 10 Mbps to 100M/1G/10G: 5120, 51200, 512000 bits.',
  m4_cdflow:'Step-through of the CSMA/CD flowchart: persistence, transmit and receive, jam, K=K+1, K<15, R in 0..2^K-1, TB=R×Tfr; scenario R=1 then R=3 then success.',
  m4_en:'Predict: double energy level means a collision.',
  m4_d6:'D6: A and B 2000 m apart, Tp 10 µs. B at t1+8 µs: senses idle, may send, collision. B at t1+11 µs: busy, may not send.',
  m4_d7:'D7: Tfr 40, Tp 25, A at 0, B at 23: a. collide yes; b. A detects no (48 > 40); c. B detects yes (25 < 63).',
  m4_drc:'CSMA/CD drill: minimum frame bits/bytes, can every collision be detected, who detects, scaling with rate, may B send, first/last bit timing. Use DL.csma, DL.csma_detect, DL.frame_follow.'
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
  'Vulnerable time: pure ALOHA <mark>2 × T<sub>fr</sub></mark>, slotted T<sub>fr</sub>, CSMA T<sub>p</sub>. Max throughput 18.4% at G = ½ (pure), 36.8% at G = 1 (slotted).',
  'CSMA/CD only hears a collision while sending, so <mark>T<sub>fr</sub> ≥ 2 × T<sub>p</sub></mark>: at 10 Mbps that is 512 bits = 64 bytes, Ethernet\'s minimum frame.',
  'Backoff after K failures: R from 0 to 2<sup>K</sup> − 1, wait R × T<sub>p</sub> (ALOHA) or R × T<sub>fr</sub> (CSMA/CD). Classic Ethernet is 1-persistent CSMA/CD.'
);

/* ---------- book questions (Chapter 3, random access) ---------- */
QB.push(
{id:'Q3-19',sec:4,imp:1,kind:'mcq',form:'Original: multiple choice',src:'ours',
 prompt:'<p>Which of the following is a <b>random-access</b> protocol?</p>',
 o:['CSMA/CD','Polling','TDMA'],a:0,
 why:'<b>CSMA/CD</b> is random access: stations compete and nobody is in charge.',
 whyNot:{1:'Polling is <b>controlled access</b>: a primary station decides who sends.',2:'TDMA is <b>channelization</b>: the channel is split into time slots.'}},

{id:'Q3-20',sec:4,imp:1,kind:'type',form:'Original: compute',src:'ours',
 prompt:'<p>Stations in a <b>pure</b> Aloha network send frames of <b>1000 bits</b> at <b>1 Mbps</b>. What is the vulnerable time? Answer in ms.</p>',
 answers:['2'],norm:'num',num:2,tol:0.001,unit:'ms',placeholder:'ms',
 hints:[{match:'^\\s*1\\b',msg:'1 ms is T<sub>fr</sub>, the slotted answer. Pure is twice that.'},{match:'^\\s*2000',msg:'That\'s in µs. The question wants ms.'}],
 why:'T<sub>fr</sub> = 1000 / 10⁶ = <b>1 ms</b>. Pure ALOHA\'s vulnerable time is 2 × T<sub>fr</sub> = <b>2 ms</b>.'},

{id:'Q3-21',sec:4,imp:1,kind:'fill',form:'Converted: step by step',src:'ours',
 orig:'In a pure Aloha network with G = 1/2, how is the throughput affected in each of the following cases? a. G is increased to 1. b. G is decreased to 1/4.',
 prompt:'<p>A pure Aloha network runs at <b>G = ½</b> (S = 0.184). Work out the new throughput in each case.</p>',
 parts:[{label:'a. S when G rises to 1',num:0.135,tol:0.01,ph:'3 decimals'},{label:'a. So the throughput…',sel:['increases','decreases','stays the same'],a:1},
        {label:'b. S when G falls to ¼',num:0.152,tol:0.01,ph:'3 decimals'},{label:'b. So the throughput…',sel:['increases','decreases','stays the same'],a:1}],
 why:'S = G·e<sup>−2G</sup>. <b>a.</b> 1 × e<sup>−2</sup> = <b>0.135</b>, down from 0.184: more frames, more collisions. <b>b.</b> ¼ × e<sup>−½</sup> = <b>0.152</b>, also down: too few frames, the channel sits idle. G = ½ is the maximum, so moving either way lowers throughput.'},

{id:'Q3-22',sec:4,imp:1,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>The propagation delay in a broadcast network is <b>5 μs</b> and the frame transmission time is <b>10 μs</b>.</p><p>a. How long does it take for the first bit to reach the destination?<br>b. How long does it take for the last bit to reach the destination after the first bit has arrived?<br>c. How long is the network involved with this frame (vulnerable to collision)?</p>',
 parts:[{label:'a (μs)',num:5,tol:0.001,ph:'μs'},{label:'b (μs)',num:10,tol:0.001,ph:'μs',hints:[{match:'^\\s*15',msg:'15 μs is when the last bit arrives counted from the start. The question asks after the first bit arrived.'}]},{label:'c (μs)',num:15,tol:0.001,ph:'μs',hints:[{match:'^\\s*20',msg:'One way only: T<sub>fr</sub> + T<sub>p</sub>.'}]}],
 why:'<b>a.</b> The first bit just travels: T<sub>p</sub> = <b>5 μs</b>. <b>b.</b> The last bit leaves 10 μs after the first and travels the same path, so it arrives <b>10 μs</b> after the first. <b>c.</b> From the first bit leaving to the last bit arriving: T<sub>fr</sub> + T<sub>p</sub> = <b>15 μs</b>.'},

{id:'Q3-23',sec:4,imp:1,kind:'mcq',form:'Converted: multiple choice',src:'ours',
 orig:'Assume the propagation delay in a broadcast network is 3 μs and the frame transmission time is 5 μs. Can the collision be detected no matter where it occurs?',
 prompt:'<p>The propagation delay in a broadcast network is <b>3 μs</b> and the frame transmission time is <b>5 μs</b>. Can a collision be detected no matter where it occurs?</p>',
 o:['Yes, because the frame time is longer than the propagation delay','No, because the frame time is less than 2 × 3 = 6 μs','Yes, because collisions are detected by the receiver','No, because collisions can never be detected on a broadcast network'],a:1,
 why:'CSMA/CD needs T<sub>fr</sub> ≥ 2 × T<sub>p</sub> = <b>6 μs</b>. With 5 μs, a collision near the far end can return after the sender has finished, so it goes unnoticed.',
 whyNot:{0:'Longer than one-way isn\'t enough. The news has to come back: a round trip.',2:'In CSMA/CD the <b>sender</b> detects collisions, while it is still sending.',3:'CSMA/CD detects them fine when the frame is long enough.'}},

{id:'P3-13',sec:4,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>Only three stations are active in a slotted Aloha network: A, B and C. In each slot they generate a frame with probabilities p<sub>A</sub> = 0.2, p<sub>B</sub> = 0.3 and p<sub>C</sub> = 0.4.</p><p>a. What is the throughput of each station? b. What is the throughput of the network?</p>',
 parts:[{label:'a. A',num:0.084,tol:0.01,ph:'probability'},{label:'a. B',num:0.144,tol:0.01,ph:'probability'},{label:'a. C',num:0.224,tol:0.01,ph:'probability'},{label:'b. Network',num:0.452,tol:0.01,ph:'probability'}],
 why:'In slotted Aloha a station succeeds in a slot only if it sends and the others stay silent. A: 0.2 × 0.7 × 0.6 = <b>0.084</b>. B: 0.3 × 0.8 × 0.6 = <b>0.144</b>. C: 0.4 × 0.8 × 0.7 = <b>0.224</b>. The network: 0.084 + 0.144 + 0.224 = <b>0.452</b> successful frames per slot.',
 note:'Your slides don\'t do per-station probabilities. You only need the slotted rule (a slot works only if exactly one station sends) and multiplying independent probabilities.'},

{id:'P3-16',sec:4,imp:1,kind:'type',form:'Original: compute',src:'ours',
 prompt:'<p>One useful LAN parameter is the number of bits that fit in 1 meter of the medium, n<sub>b/m</sub>. Find it if the data rate is <b>100 Mbps</b> and the propagation speed is <b>2 × 10⁸ m/s</b>.</p>',
 answers:['0.5'],norm:'num',num:0.5,tol:0.001,unit:'bits/m',placeholder:'bits per meter',
 hints:[{match:'^\\s*2\\b',msg:'2 is meters per bit. Bits per meter is R / V.'}],
 why:'n<sub>b/m</sub> = R / V = 10⁸ / (2 × 10⁸) = <b>0.5 bit per meter</b>. Put another way, each bit is 2 m long on the cable.'},

{id:'P3-17',sec:4,kind:'type',form:'Original: compute',src:'ours',
 prompt:'<p>The bit length of the medium, L<sub>b</sub>, is how many bits the medium holds at any time. Find it for a <b>100 Mbps</b> LAN where the two stations are <b>200 m</b> apart and the propagation speed is <b>2 × 10⁸ m/s</b>.</p>',
 answers:['100'],norm:'num',num:100,tol:0.001,unit:'bits',placeholder:'bits',
 hints:[{match:'^\\s*400',msg:'That uses 2 m per bit the wrong way. L<sub>b</sub> = L<sub>m</sub> × n<sub>b/m</sub> = 200 × 0.5.'},{match:'^\\s*1\\b',msg:'That\'s T<sub>p</sub> in μs. Multiply by the rate to get bits.'}],
 why:'L<sub>b</sub> = L<sub>m</sub> × n<sub>b/m</sub> = 200 × 0.5 = <b>100 bits</b>. Same thing via time: T<sub>p</sub> = 200 / 2 × 10⁸ = 1 μs, and 1 μs × 100 Mbps = 100 bits.'},

{id:'P3-18',sec:4,kind:'written',form:'Original: written',src:'ours',
 prompt:'<p>The parameter a is the number of frames that fit in the medium between two stations, a = T<sub>p</sub> / T<sub>fr</sub>. Another definition is a = L<sub>b</sub> / F<sub>b</sub>, where L<sub>b</sub> is the bit length of the medium and F<sub>b</sub> is the frame length in bits. Show that the two definitions are equivalent.</p>',
 model:'<p>Let L<sub>m</sub> be the medium length, V the propagation speed and R the data rate. Then T<sub>p</sub> = L<sub>m</sub> / V and T<sub>fr</sub> = F<sub>b</sub> / R.</p><p>So T<sub>p</sub> / T<sub>fr</sub> = (L<sub>m</sub> / V) / (F<sub>b</sub> / R) = (L<sub>m</sub> × R / V) / F<sub>b</sub>.</p><p>But L<sub>m</sub> × R / V is the bit length of the medium, L<sub>b</sub> (length times bits per meter). So T<sub>p</sub> / T<sub>fr</sub> = L<sub>b</sub> / F<sub>b</sub>.</p>',
 points:['T<sub>p</sub> = L<sub>m</sub> / V','T<sub>fr</sub> = F<sub>b</sub> / R','Divide: T<sub>p</sub>/T<sub>fr</sub> = L<sub>m</sub>·R / (V·F<sub>b</sub>)','Recognise L<sub>m</sub>·R/V = L<sub>b</sub> (bits per meter R/V times length), so a = L<sub>b</sub>/F<sub>b</sub>'],
 why:'Both are the same ratio, measured once in time and once in bits.'},

{id:'P3-19',sec:4,imp:1,kind:'type',form:'Original: compute',src:'ours',
 prompt:'<p>In a bus CSMA/CD network with a data rate of <b>10 Mbps</b>, a collision occurs <b>20 μs</b> after the first bit of the frame leaves the sending station. How long must the frame be so the sender can detect the collision? Answer in bits.</p>',
 answers:['400'],norm:'num',num:400,tol:0.001,unit:'bits',placeholder:'bits',
 hints:[{match:'^\\s*200\\b',msg:'The collision happens 20 μs out, but the news still has to travel back to the sender: another 20 μs.'},{match:'^\\s*50\\b',msg:'That\'s in bytes. The question asks for bits.'}],
 why:'The collision happens 20 μs into the trip, and the collided signal needs another 20 μs to come back. The sender must still be sending at 2 × 20 = <b>40 μs</b>, so the frame needs at least 10 Mbps × 40 μs = <b>400 bits</b> (50 bytes).',
 note:'This reads "occurs 20 μs after" as the time the first bits meet out on the cable. If you read it as the moment the sender hears the collision, the answer would be 200 bits. The round-trip reading matches how your slides treat collision detection.'},

{id:'P3-20',sec:4,imp:1,kind:'tf',form:'Converted: true or false',src:'ours',
 orig:'Assume that there are only two stations, A and B, in a bus CSMA/CD network. The distance between the two stations is 2000 m and the propagation speed is 2 × 10^8 m/s. If station A starts transmitting at time t1: a. Does the protocol allow station B to start transmitting at time t1 + 8 μs? If the answer is yes, what will happen? b. Does the protocol allow station B to start transmitting at time t1 + 11 μs? If the answer is yes, what will happen?',
 prompt:'<p>A and B are on a bus CSMA/CD network, <b>2000 m</b> apart, propagation speed <b>2 × 10⁸ m/s</b>. A starts transmitting at t<sub>1</sub>. True or false?</p>',
 st:[{t:'The propagation time between A and B is 10 μs.',a:true,why:'2000 / (2 × 10⁸) = 10 μs.'},
     {t:'B may start at t<sub>1</sub> + 8 μs.',a:true,why:'A\'s first bit hasn\'t reached B yet, so B senses idle.'},
     {t:'If B starts at t<sub>1</sub> + 8 μs, both frames get through.',a:false,why:'The signals meet on the cable: a collision, and both frames are destroyed.'},
     {t:'B may start at t<sub>1</sub> + 11 μs.',a:false,why:'A\'s signal reached B at t<sub>1</sub> + 10 μs, so B senses busy and must wait.'}],
 why:'Everything hangs on T<sub>p</sub> = 10 μs: before it, B hears idle and collides; after it, B hears A and waits.'},

{id:'P3-21',sec:4,kind:'fill',form:'Converted: step by step',src:'ours',
 orig:'There are only two stations, A and B, in a bus 1-persistence CSMA/CD network with Tp = 25.6 μs and Tfr = 51.2 μs. Station A has a frame to send to station B. The frame is unsuccessful 2 times and succeeds on the third try. Draw a time-line diagram for this problem. Assume that the R is 1 and 2, respectively, and ignore the time for sending a jamming signal.',
 prompt:'<p>A bus 1-persistent CSMA/CD network has T<sub>p</sub> = <b>25.6 μs</b> and T<sub>fr</sub> = <b>51.2 μs</b>. Station A fails twice and succeeds on the third try. After the failures it draws R = <b>1</b>, then R = <b>2</b>. Ignore the jamming time. Use your slides\' rule T<sub>B</sub> = R × T<sub>fr</sub>.</p>',
 parts:[{label:'After the 1st failure, R is chosen from',sel:['{0, 1}','{0, 1, 2}','{0, 1, 2, 3}','{1, 2}'],a:0},{label:'1st backoff T<sub>B</sub> (μs)',num:51.2,tol:0.001,ph:'μs'},
        {label:'After the 2nd failure, R is chosen from',sel:['{0, 1}','{0, 1, 2}','{0, 1, 2, 3}','{1, 2, 3, 4}'],a:2},{label:'2nd backoff T<sub>B</sub> (μs)',num:102.4,tol:0.001,ph:'μs'},
        {label:'Minimum frame time this network needs (μs)',num:51.2,tol:0.001,ph:'μs'}],
 why:'After the 1st failure K = 1, so R ∈ {0, 1}; R = 1 gives T<sub>B</sub> = 1 × 51.2 = <b>51.2 μs</b>. After the 2nd, K = 2, so R ∈ {0, 1, 2, 3}; R = 2 gives <b>102.4 μs</b>. The timeline: send, detect, abort, wait 51.2 μs, sense (1-persistent), send, detect, abort, wait 102.4 μs, sense, send the whole 51.2 μs frame with no collision. T<sub>fr</sub> = 2 × T<sub>p</sub> exactly, so every collision is detected.',
 note:'The book asks for a drawn timeline but doesn\'t say when B transmits, so the exact detection times can\'t be fixed. This version asks for the parts that are fully determined. Some versions use T<sub>B</sub> = R × T<sub>p</sub> instead (25.6 and 51.2 μs).'},

{id:'P3-22',sec:4,imp:1,kind:'tf',form:'Converted: true or false',src:'ours',
 orig:'To understand why we need to have a minimum frame size Tfr = 2 × Tp in a CDMA/CD network, assume we have a bus network with only two stations, A and B, in which Tfr = 40 μs and Tp = 25 μs. Station A starts sending a frame at time t = 0.0 μs, and station B starts sending a frame at t = 23.0 μs. Answer the following questions: a. Do frames collide? b. If the answer to part a is yes, does station A detect collision? c. If the answer to part a is yes, does station B detect collision?',
 prompt:'<p>A bus with two stations: T<sub>fr</sub> = <b>40 μs</b>, T<sub>p</sub> = <b>25 μs</b>. A starts sending at <b>0 μs</b> and B at <b>23 μs</b>. True or false?</p>',
 st:[{t:'a. The frames collide.',a:true,why:'At 23 μs B senses idle, because A\'s first bit arrives only at 25 μs.'},
     {t:'b. A detects the collision.',a:false,why:'B\'s first bit reaches A at 23 + 25 = 48 μs, but A finished at 40 μs.'},
     {t:'c. B detects the collision.',a:true,why:'A\'s first bit reaches B at 25 μs while B sends until 63 μs.'}],
 why:'T<sub>fr</sub> = 40 &lt; 2 × T<sub>p</sub> = 50, so A can finish before the collision gets back. That\'s exactly why the minimum frame size exists.'},

{id:'P3-23',sec:4,imp:1,kind:'fill',form:'Converted: step by step',src:'ours',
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

{id:'P3-24',sec:4,imp:1,kind:'type',form:'Original: compute',src:'ours',
 prompt:'<p>A pure ALOHA network has a data rate of <b>10 Mbps</b>. What is the maximum number of <b>1000-bit</b> frames that can be successfully sent per second?</p>',
 answers:['1840'],norm:'num',num:1840,tol:0.002,unit:'frames/s',placeholder:'frames per second',
 hints:[{match:'^\\s*3,?6[78]',msg:'That\'s slotted ALOHA (0.368). Pure peaks at 0.184.'},{match:'^\\s*10,?000',msg:'That\'s the raw capacity. Only 18.4% of it gets through at best.'}],
 why:'T<sub>fr</sub> = 1000 / 10⁷ = 100 μs, so at most 10,000 frames/s fit. Pure ALOHA\'s best is S = 0.184 (at G = ½), so <b>0.184 × 10,000 = 1840 frames/s</b>.'},

{id:'P3-25',sec:4,imp:1,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>In a CSMA/CD network with a data rate of <b>10 Mbps</b>, the minimum frame size is <b>512 bits</b> for correct collision detection. Keeping the network size the same, what should the minimum frame size be at each rate? Answer in bits.</p>',
 parts:[{label:'a. 100 Mbps',num:5120,tol:0.001,ph:'bits'},{label:'b. 1 Gbps',num:51200,tol:0.001,ph:'bits'},{label:'c. 10 Gbps',num:512000,tol:0.001,ph:'bits'}],
 why:'Same network, same T<sub>p</sub>, so the frame must still last 512 / 10⁷ = <b>51.2 μs</b>. Bits = rate × 51.2 μs: <b>5120</b>, <b>51,200</b> and <b>512,000 bits</b>. The minimum frame grows in step with the rate.'}
);
QB_INFO.skipped+=(QB_INFO.skipped?' ':'')+'Module 4 skips P3-11 and P3-12 (Poisson and binomial derivations), P3-14 (first-success probabilities over several slots) and P3-15 (probability of an empty slot, which needs the Poisson model): your slides only give the throughput formulas, not the probability model behind them.';
