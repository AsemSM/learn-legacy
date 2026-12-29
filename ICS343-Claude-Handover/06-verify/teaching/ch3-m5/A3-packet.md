# A3. Flow check and delete-test (prompt for a fresh agent)

The module should read like a chapter of a good book: one voice, momentum, each slide picking up where the last left off, every meaning said explicitly, never implied or only referred to.

**Pass 1 (spine).** You get only each slide's title plus its first and last sentence, in order (`SPINE` below). From these alone:
1. Retell the module's story in 5 to 10 sentences joined by *so*, *but*, *because*.
2. Mark every **seam**: a slide whose first sentence does not follow from the previous slide's last sentence. Quote both sentences.
3. Quote every first or last sentence that refers to something instead of saying it ("this", "as shown", "the above", "recall that", "the same way", a term used as if already known), and say what is missing.

**Pass 2 (full text).** You get the full module (`MODULE` below).
4. For each slide: would a student miss anything if it were deleted? List the slides whose content is fully present elsewhere (say where).
5. List every place where the wording, the teaching or the flow is unclear, quoting it, per slide, including every place where meaning is implied or referred to instead of stated.

Output: the retelling; the seams table (slide id, previous last sentence, this first sentence); the implied-meaning table per slide (slide id, quote, what is missing); the delete-test list; the unclear-places table. Then compare your retelling with the plan's chain (`CHAIN` below): which chain sentences you recovered, which you did not.

Do not rewrite slides. Do not praise. Be exact.


---

# CHAIN

1. In random access every station decides alone when to send, so two can send at once and their frames are destroyed; under heavy load much of the channel is wasted, so new protocols take that decision away from the lone station.
2. Controlled access does it with permission: the stations consult one another and a station sends only when the others have authorized it, so only one station holds the right at a time and nothing collides.
3. Reservation is the simplest permission: each interval opens with a reservation frame of n minislots, one per station, and only stations that wrote a 1 send; but the frame is paid every interval, even when nobody has data.
4. Polling hands the decision to a primary station, which polls secondaries to collect data and selects them to deliver data; it costs control frames, and a failed primary stops everyone.
5. Token passing needs neither a list nor a referee, because the right to send travels as a token around a logical ring; the token must be managed, and how the ring is wired decides what one broken link does.
6. Counted on one example, all three methods pay control traffic where random access pays collisions, so the better choice depends on the load; class activity E1 names the real cause: only random access leaves the decision to the lone station.
7. Channelization removes the decision once and for all by splitting the channel ahead of time: FDMA gives each station a frequency band (with guard bands between neighbours), TDMA a time slot in every frame, so an idle share is wasted.
8. CDMA lets every station send at once in the whole band, because each station multiplies its data (-1, +1 or 0) by an orthogonal chip sequence from a Walsh table, and an inner product with one code cancels every other station; with a non-orthogonal code the cancellation fails.
9. Each channelization method pays for its split differently, guard bands and idle bands, synchronization and waiting, or N chips per bit, and the take-home activity puts numbers on all three; Chapter 4 returns to random access with Ethernet, where switches remove collisions for the same reason.

# SPINE

- **Controlled access and channelization: taking turns instead of fighting**
  - first: Module 4 ended with a whole family of protocols in which **every station decides on its own** when to send: ALOHA, CSMA, CSMA/CD and CSMA/CA.
  - last: Controlled access comes first, and it starts from a question every meeting has to answer: who may speak now?
- **Controlled access: nobody talks without permission**
  - first: Picture a meeting.
  - last: The sign-up list comes first in the module, because it turns most directly into bits.
- **Reservation: book your slot before you send**
  - first: The sign-up list becomes a short frame of bits.
  - last: Tap the stations that have data and change the number of stations n; the minislots, the data frames and the arrows between them redraw as you go.
- **What reservation buys you, and what it costs**
  - first: The figure's third interval, five 0s followed by nothing, already shows the price of the method.
  - last: The next method hands that decision to a single station.
- **Polling: the primary runs the meeting**
  - first: Polling gives the whole decision to one referee, the chair of the meeting.
  - last: A select costs 3 control frames (SEL, ACK, ACK) for 1 data frame.
- **Counting the cost of polling**
  - first: Polling inherits the strengths of controlled access.
  - last: The third method, after two quick checks, needs neither.
- **Quick check: reservation and polling** (quick check)
  - asks: Five stations use reservation. The reservation frame, written under the labels 5 4 3 2 1 like the textbook figure, is 0 0 1 1 0. Which stations send data in this interval?
- **Quick check: polling** (quick check)
  - asks: In a polling system, the primary has a frame to deliver to secondary B. What does the primary send first?
- **Token passing: hold the stick, then talk**
  - first: In token passing the permission itself travels from station to station: **holding the token is the right to send**.
  - last: The token's path is called a ring, but the cables underneath need not form one.
- **Four ways to wire a logical ring**
  - first: A **logical ring** is the **order in which the token travels**, from each station to its successor.
  - last: The next slide puts the three prices side by side on one line of five stations, next to the random access of module 4.
- **Same five stations, four rules for who talks**
  - first: Put the three methods on the five-station line from the start of the module, at the same moment, with stations 1, 3 and 4 holding a frame, and add module 4's random access for comparison.
  - last: **The ranking flips with the load**, which is why both families are still in use.
- **Reservation, polling and token passing side by side**
  - first: The counts of the five-station example came from three different permission systems, and each system has its own overhead and its own weak point.
  - last: Class activity E1 asks whether that is the whole story.
- **Why collisions belong to random access only**
  - first: Which of these is a random-access protocol?
  - last: Channelization settles it once, in advance, by splitting the channel itself.
- **Channelization: split the channel ahead of time**
  - first: Channelization does the sharing once, ahead of time.
  - last: The figure draws the channel as a plane of frequency against time for each method, with four stations A to D and station C silent, so it shows where each share lives and what a silent station costs.
- **FDMA: every station gets its own band**
  - first: The first way to split is by frequency.
  - last: Splitting time instead of frequency gives the next method.
- **TDMA: every station gets its own time slot**
  - first: The second way to split is by time.
  - last: In return TDMA is collision-free, uses the bandwidth efficiently and supports many stations.
- **Quick check: FDMA and TDMA** (quick check)
  - asks: Four stations share a channel with TDMA. In one frame, station 3 has nothing to send. What happens to slot 3?
- **CDMA: everyone talks at once, in different languages**
  - first: FDMA gives each station its own band and TDMA its own time.
  - last: The figure gives the example's numbers ahead of time; the next three slides build what they mean: what a code is, how bits become numbers, and how a receiver pulls one station back out of the sum.
- **Chip sequences and the rules that make CDMA work**
  - first: A station's code is a **chip sequence**: a list of +1s and −1s, each entry called a **chip**.
  - last: Codes with that property are called **orthogonal**, and orthogonality is what will let a receiver pick one station out of the sum.
- **Data as numbers, and Walsh tables for the codes**
  - first: Before the codes can carry data, the data has to become numbers too, so that it can be multiplied: **bit 0 → −1, bit 1 → +1, silent → 0**.
  - last: Eight orthogonal codes of 8 chips each.
- **Quick check: Walsh table size** (quick check)
  - asks: You need CDMA codes for 5 stations from a Walsh table. What is the smallest table you can use?
- **Encode by adding, decode with an inner product**
  - first: With the data turned into numbers and the codes taken from W_4, the textbook example can be worked in full.
  - last: The next slide breaks that on purpose.
- **The CDMA mixer**
  - first: A CDMA channel is a mixer: whatever the stations send is added into one signal, and decoding has to unmix it.
  - last: Decoding station 1 gives −1 − 3 − 3 + 1 = −6, and −6 ÷ 4 = **−1.5, which is no bit at all**: part of station 2's signal has leaked into station 1's result.
- **Quick check: CDMA decoding** (quick check)
  - asks: A receiver computes channel · c_3 and gets 0. What did station 3 send?
- **Decode a CDMA channel**
  - first: Four stations use the W_4 chips: c_1 = [+1 +1 +1 +1] c_2 = [+1 −1 +1 −1] c_3 = [+1 +1 −1 −1] c_4 = [+1 −1 −1 +1] Station 1 sends 1, station 2 sends 0, station 3 is silent, station 4 sends 1.
  - last: Each buys collision-free sharing at a different cost, and the comparison comes next.
- **FDMA, TDMA and CDMA side by side**
  - first: FDMA, TDMA and CDMA all let several stations share one channel without collisions.
  - last: The take-home activity puts numbers on all three methods for one channel.
- **One channel, three ways to split it**
  - first: A network of 4 stations (A, B, C and D) shares a channel with a total bandwidth of **12 MHz** and a transmission rate of **8 Mbps**.
  - last: Dividing the CDMA chip rate by the 4 stations instead of by the 8-chip code length gives 2 Mbps: CDMA stations do not take turns with the chips, they all send at once.
- **Module 5 in one picture**
  - first: The module began with a problem: when every station decides alone when to send, two can send at once and both frames are lost.
  - last: Keep the module's question in mind there: **who decides when a station sends?** When switches give every station its own full-duplex link, no two stations share a medium any more, and collisions disappear for the same reason they never happen in controlled access and channelization.
- **Practice from the book**
  - first: Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-25.
  - last: Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-25.

---

# MODULE: 3.5 Controlled access and channelization

### 3.5 Controlled access and channelization

#### Controlled access and channelization: taking turns instead of fighting

*Label: Module 5 · Chapter 3, slide 164 of 200 · teaching slide · id `ch3:controlled-access-and-channelization-taking`*

Module 4 ended with a whole family of protocols in which **every station decides on its own** when to send: ALOHA, CSMA, CSMA/CD and CSMA/CA. Each of them accepts that two stations will sometimes send at the same moment, and then spends effort detecting, avoiding or recovering from the **collision**, in which both overlapping frames are destroyed and must be sent again. When traffic is heavy, a large share of the channel's time goes to frames that never arrive.

So new protocols are needed, and this module takes the other road: **make collisions impossible in the first place**, by taking the decision to send away from the lone station. There are two ways to do that, and the module follows them in this order.

**Controlled access.** A station sends only after it has **permission**. Three methods: **reservation** (reserve a slot first), **polling** (a primary station decides) and **token passing** (whoever holds the token sends).

**Channelization.** The channel is **split ahead of time** in frequency, time or code, so each station has its own share. Three methods: **FDMA** (frequency), **TDMA** (time) and **CDMA** (code).

The model below plays one moment on a line shared by five stations, with stations 1, 3 and 4 holding a frame. In the top row each station decides alone: the three frames overlap and all three are lost. In the bottom row the stations wait for permission: the same three frames go out one after another and all three arrive. Tap a station to change who is ready. With a single frame ready both rows deliver it, which is why random access still wins when traffic is light.

Chapter 4's Ethernet uses CSMA/CD on a shared cable, and it replaced older LANs that ran on this module's token passing. Switched full-duplex Ethernet later dropped CSMA/CD for the reason this module is built on: when no two stations can ever send onto the same medium at once, there is no collision left to handle.

Controlled access comes first, and it starts from a question every meeting has to answer: who may speak now?

**Interactive model (described, since it runs only in the app):** Model: five stations, the student taps which have a frame ready (default 1, 3, 4) and sees two channel rows. Deciding alone (random access) makes 2 or more ready frames overlap and all are destroyed; permission first sends the same frames one after another, all delivered, 0 destroyed. With one ready frame both work.

**Remember:** In random access, stations can collide and then recover by resending. Controlled access (permission first) and channelization (a share fixed in advance) make collisions impossible.

#### Controlled access: nobody talks without permission

*Label: Controlled access · Chapter 3, slide 165 of 200 · teaching slide · id `ch3:controlled-access-nobody-talks-without`*

Picture a meeting. Nobody simply starts talking. Either you wrote your name on a sign-up list before the meeting began, or the chair points at you, or you are holding the talking stick that travels around the table. In each case **something other than your own wish** has settled that it is your turn before you open your mouth.

Controlled access works the same way. The stations **consult one another** to find which station has the right to send, and **a station cannot send unless the others have authorized it**. Only one station holds that right at any moment, so two stations can never start together and no collision can happen. The three methods differ only in how the permission is given:

**Reservation**, the sign-up list: a station reserves a slot first, then sends in it.

**Polling**, the chair: a primary station decides who sends.

**Token passing**, the talking stick: whoever holds the token sends.

The model plays the three meeting rules at a table of five, with persons 1, 3 and 4 wanting a turn. Pick a rule and press Next turn to see who talks and what gave them the right. The sign-up list comes first in the module, because it turns most directly into bits.

**Interactive model (described, since it runs only in the app):** Meeting-table walkthrough: five people, the student picks who wants a turn (default 1, 3, 4) and a rule. Sign-up list = reservation frame (own minislot), chair asking = primary polling (Poll, NAK when nothing), talking stick = token on a logical ring. Next turn shows who talks and why.

**Remember:** In controlled access, a station sends only after the others have authorized it, so only one station has the right to send at any moment and no collision can happen.

#### Reservation: book your slot before you send

*Label: Reservation · Chapter 3, slide 166 of 200 · teaching slide · id `ch3:reservation-book-your-slot-before-you-send`*

The sign-up list becomes a short frame of bits. Time is divided into **intervals**, and each interval starts with a **reservation frame**. With **n** stations the reservation frame holds exactly **n minislots, one per station**, and each station owns one of them. A station that has something to send writes a 1 in its own minislot; a station with nothing writes a 0. After the reservation frame, every station that wrote a 1 sends one data frame, and then the next interval starts with a new reservation frame.

The textbook figure has 5 stations. It labels the minislots **5 4 3 2 1** from left to right, so station 1 owns the **rightmost** minislot. An arrow along the top says the frames move to the right, so the block furthest to the right went out first, and time is read from right to left. Step through the three intervals.

**Step through** (5 steps):
1. The frames move to the right, so the **rightmost** block left first. Read the figure from right to left to follow time.
2. Interval 1 starts with the reservation frame **0 1 1 0 1** under the labels 5 4 3 2 1. The 1s sit under labels **4, 3 and 1**, so stations 1, 3 and 4 reserved.
3. The stations that reserved now send one data frame each: station 1, then station 3, then station 4, reading right to left. No other station touches the channel in the interval, so nothing can collide.
4. Interval 2 starts with **0 0 0 0 1**. Only the minislot under label 1 holds a 1, so only station 1 sends.
5. Interval 3 starts with **0 0 0 0 0**. Nobody reserved, so no data follows, yet the reservation frame was still sent: 5 minislots of overhead in an interval that carried no data.

**Interactive model (described, since it runs only in the app):** Step-through of the textbook reservation figure (packets move right, rightmost first): frame 01101 under labels 54321 means stations 1,3,4 send; then 00001 means station 1; then 00000 nobody. Below it a builder on the same figure: n slider (2 to 8, default 5) and station toggles; it draws the frame under labels n..1, the data frames to its left (station 1 nearest the frame) and elbow arrows from each 1-minislot to its data frame. Example: 6 stations with 3, 4, 6 gives frame 101100.

**Worked example.**

The question to ask of every interval is which stations send. In interval 1 the frame is 0 1 1 0 1, whose 1s sit under labels 4, 3 and 1, so **stations 1, 3 and 4** send. In interval 2 the frame is 0 0 0 0 1, so only **station 1** sends. In interval 3 the frame is 0 0 0 0 0, so **nobody** sends.

The builder below draws an interval on the same kind of figure. Tap the stations that have data and change the number of stations n; the minislots, the data frames and the arrows between them redraw as you go.

**Remember:** With n stations, the reservation frame has n minislots, one per station, written under the labels n … 2 1. A 1 in minislot i means station i sends one data frame in the interval.

#### What reservation buys you, and what it costs

*Label: Reservation · Chapter 3, slide 167 of 200 · teaching slide · id `ch3:what-reservation-buys-you-and-what-it-costs`*

The figure's third interval, five 0s followed by nothing, already shows the price of the method. A reservation system runs in two phases, over and over. In the **reservation phase** every station writes its request in its own minislot; in the **data phase** only the stations that reserved transmit, each in its reserved slot.

**Advantages.** Data frames are **collision-free**, because every data slot has exactly one owner. The method is **efficient under medium to heavy load**, and access is **predictable and fair**: every station gets one minislot in every interval.

**Limitations.** The reservation frame is **overhead**: it takes channel time in every interval, even an interval in which nobody sends. A slot that is reserved and then left unused **wastes capacity**. The method is also **more complex** than random access, because every station must keep track of the intervals and its own minislot.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: two reservation intervals drawn to scale. Stations 1, 3, 4 have data: reservation frame 01101 under labels 54321 (5 minislots) then 3 data frames of 10 minislot times: 35 in all, reservation 14%, data 86%. Nobody has data: frame 00000, 100% overhead. Frame sizes are illustrative; collisions are always 0.

**Worked example.**

The figure puts numbers on the trade. It measures time in minislot times and draws each data frame 10 minislots long; the textbook gives no frame sizes, so 10 is only for illustration. When stations 1, 3 and 4 have data, the frame is 0 1 1 0 1 and the interval lasts 5 + 3 × 10 = 35 minislot times, of which 5 ÷ 35 = 14% is reservation and 30 ÷ 35 = 86% is data. When nobody has data, the interval is the 5 minislots alone: 100% overhead.

Random access behaves the opposite way: it costs nothing when the channel is quiet and wastes whole frames in collisions when it is busy. Reservation always pays **n minislots per interval**, but under load it never loses a data frame to a collision.

In reservation each station grants itself a slot. The next method hands that decision to a single station.

**Remember:** Reservation never lets data frames collide, but the reservation frame (n minislots) is sent every interval, even when no station has data.

#### Polling: the primary runs the meeting

*Label: Polling · Chapter 3, slide 168 of 200 · teaching slide · id `ch3:polling-the-primary-runs-the-meeting`*

Polling gives the whole decision to one referee, the chair of the meeting. One device is the **primary** station, the central controller; all the others are **secondary** stations. The primary **determines which secondary may transmit**, and a secondary never sends unless the primary has just asked it to. Every exchange runs through the primary, in one of two directions:

**Poll: the primary wants to receive.** It asks each secondary in turn whether it has anything to send. A secondary with nothing answers **NAK**. A secondary with data sends its **Data**, and the primary answers **ACK**.

**Select: the primary has data to send.** It first sends **SEL** to warn the secondary, waits for the secondary's **ACK** saying it is ready, then sends the **Data** and receives an **ACK** back.

Because everything passes through the primary, the primary is also the weak spot: **if the primary fails, the whole system goes down**. The stepper plays the textbook's two exchanges between the primary and stations A and B, poll first, then select.

**Step through** (9 steps):
1. **Poll, step 1.** The primary asks A whether it has anything to send.
2. **Step 2.** A has nothing, so it answers NAK. Two frames spent and no data moved: the overhead of polling.
3. **Step 3.** The primary moves on and polls B.
4. **Step 4.** B has a frame, so it sends its Data to the primary. B speaks only because it was asked.
5. **Step 5.** The primary acknowledges B's frame with an ACK, and the poll of B is complete.
6. **Select, step 1.** Now the primary has data for B. It does not send the data straight away: it first sends **SEL** to tell B a frame is coming.
7. **Step 2.** B answers ACK: it is ready to receive.
8. **Step 3.** Only now does the primary send the Data.
9. **Step 4.** B acknowledges the data. A select costs 3 control frames (SEL, ACK, ACK) for 1 data frame.

**Interactive model (described, since it runs only in the app):** Step-through of polling: Poll (Poll A, NAK, Poll B, Data, ACK) then Select (SEL, ACK, Data, ACK).

**Remember:** In Poll, the primary collects data: it sends Poll, and the secondary answers NAK if it has nothing or sends Data, which the primary ACKs. In Select, the primary delivers data: SEL, ACK, Data, ACK.

#### Counting the cost of polling

*Label: Polling · Chapter 3, slide 169 of 200 · teaching slide · id `ch3:counting-the-cost-of-polling`*

Polling inherits the strengths of controlled access. It is **collision-free**, since only the station that was asked may speak; **fair and predictable**, since every secondary is polled in turn; and it **works well under heavy load**, when most polls find a frame waiting.

Its costs come from the same design. Every Poll and every NAK is a **control frame** that carries no data, so under light load most of the traffic is overhead. A station with something urgent must **wait until it is polled**. And the primary is a **single point of failure**.

**Interactive model (described, since it runs only in the app):** Static ladder diagram, no controls: Primary, A, B, C as lifelines, time down. Poll A, NAK (2 frames); Poll B, Data, ACK (3 frames); SEL C, ACK, Data, ACK (4 frames); the two Data frames highlighted. Total 9 frames, 2 carry data; note that if the primary fails no station can send. Counting rules: poll with nothing = Poll + NAK (2), poll with a frame = Poll + Data + ACK (3), select = SEL + ACK + Data + ACK (4). The schedule builder is for Practice.

**Worked example.**

The ladder diagram counts one round. The primary polls A, which has nothing; polls B, which has one frame; then selects C to deliver one frame to it. Each kind of exchange has a fixed size: a poll that finds nothing is Poll + NAK = **2** frames, a poll that finds a frame is Poll + Data + ACK = **3** frames, and a select is SEL + ACK + Data + ACK = **4** frames. The round costs 2 + 3 + 4 = **9 frames**, and only 2 of them carry data.

Reservation needs a list and polling needs a referee. The third method, after two quick checks, needs neither.

**Remember:** Polling never collides. But under light load most frames are Poll and NAK control frames, and if the primary fails, no station can send.

#### Quick check: reservation and polling

*Chapter 3, slide 170 of 200 · quick check · id `ch3:check-reservation-and-polling-d8fd`*

**Question:** Five stations use reservation. The reservation frame, written under the labels 5 4 3 2 1 like the textbook figure, is 0 0 1 1 0. Which stations send data in this interval?

- **A.** Stations 2 and 3  (correct)
- **B.** Stations 3 and 4
- **C.** Stations 1, 4 and 5
- **D.** All five, since every station owns a minislot

**Answer:** A. Stations 2 and 3

**Why:** Line the bits up with their labels: label 5 has 0, label 4 has 0, label 3 has 1, label 2 has 1, label 1 has 0. The 1s are in minislots **3 and 2**, so stations 2 and 3 send.

**Why not the others:**
- B: That reads the bits as if the leftmost were station 1. The labels run 5 4 3 2 1, so the leftmost bit is station 5.
- C: Those are the stations with a 0. A 0 means "nothing to send".
- D: Every station owns a minislot, but only the ones that wrote a 1 get a data slot.

**Hint:** Write the label above each bit before you read it.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 4*

#### Quick check: polling

*Chapter 3, slide 171 of 200 · quick check · id `ch3:check-polling-7a2c`*

**Question:** In a polling system, the primary has a frame to deliver to secondary B. What does the primary send first?

- **A.** A Poll frame to B
- **B.** A SEL frame, then it waits for B's ACK  (correct)
- **C.** The Data frame, then it waits for B's ACK
- **D.** Nothing, it waits for B to send a NAK

**Answer:** B. A SEL frame, then it waits for B's ACK

**Why:** Delivering data to a secondary is **select**. The primary sends SEL first and waits for B's ACK (B is ready). Then it sends the Data, and B answers with an ACK.

**Why not the others:**
- A: Poll is for the other direction: the primary asking a secondary if it has data to send.
- C: The primary has to know B is ready to receive before it sends data. That's what SEL and the first ACK are for.
- D: A NAK is a secondary's answer to a Poll ("nothing to send"). It has nothing to do with the primary sending.

**Hint:** Which direction is the data going: into the primary or out of it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 6*

#### Token passing: hold the stick, then talk

*Label: Token passing · Chapter 3, slide 172 of 200 · teaching slide · id `ch3:token-passing-hold-the-stick-then-talk`*

In token passing the permission itself travels from station to station: **holding the token is the right to send**.

The stations form a **logical ring**: each one has a **predecessor**, the station before it in the ring, and a **successor**, the station after it. A special small packet called the **token** circulates around the ring. When a station receives the token and has data, it sends for a limited time, then passes the token to its successor. A station with no data passes the token on at once. Only one token exists, so only one station sends at any moment and frames never collide.

**Token management**

A token can be held too long, lost or destroyed, so the network has to manage it:

**Limit the holding time**, so that no station keeps the token forever.

**Detect a lost or destroyed token**, for example when the station holding it crashes, and create a new one.

**Assign priorities** to stations and to types of data.

**Make low-priority stations release the token** to high-priority ones.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: a logical ring of A, B, C, D with the token's direction arrowed and one full round annotated: A has a frame, sends it, then passes the token to B; B has nothing, passes it at once; C sends its frame, then passes to D; D passes it back to A. Caption: only the token holder may send, so nothing collides; if the token is lost nobody may send until token management creates a new one. The step-by-step simulator (has-data chips, Next move, lose the token) is for Practice.

**Worked example.**

One round on four stations A, B, C and D, with A and C holding frames. A receives the token and sends its frame for a limited time, then releases the token to B. B has no data, so it passes the token straight to C. C sends its frame and passes the token to D, and D, with nothing to send, passes it back to A. Only the holder ever sends.

The strengths and costs match polling's, with the referee replaced by the token: access is collision-free, fair and ordered, and stable under heavy load; the price is the work of token management, a wait for the token to come round, and more complexity than random access. The token's path is called a ring, but the cables underneath need not form one.

**Remember:** Holding the token is the permission to send. A station sends only while it holds the token, for a limited time, then passes the token to its successor.

#### Four ways to wire a logical ring

*Label: Token passing · Chapter 3, slide 173 of 200 · teaching slide · id `ch3:four-ways-to-wire-a-logical-ring`*

A **logical ring** is the **order in which the token travels**, from each station to its successor. The cables underneath do not have to form a ring, and four wirings are in use. What separates them is the answer to one question: **what happens when one link breaks?**

**Physical ring.** Each station is wired to the next. Simple, but **one broken link stops every station from sending**, because the token cannot get past the break.

**Dual ring.** A second, spare ring runs in the **reverse** direction. If the main ring breaks, traffic uses the spare. Used by **FDDI** and **CDDI**.

**Bus ring.** Stations sit on a shared bus, and the ring exists only in software: **the token carries its successor's address**. Used by **Token Bus**.

**Star ring.** Every station is wired to a **hub**, and the ring runs inside the hub, which **bypasses a failed link**. Used by **IBM Token Ring**.

All three controlled-access methods have now paid for their permission in some way: minislots, Polls and NAKs, or token passes. The next slide puts the three prices side by side on one line of five stations, next to the random access of module 4.

**Interactive model (described, since it runs only in the app):** Static figure, four small multiples of stations A to D, no controls: Physical ring with one broken link: everything stops. Dual ring (FDDI, CDDI): the spare reverse ring takes over. Bus ring (Token Bus): stations on a bus, the token carries the successor's address, so there is no ring of cables to break. Star ring (IBM Token Ring): stations wired to a hub, which bypasses a failed link. Caption: a logical ring is the order the token follows, not the shape of the cables.

**Remember:** On a physical ring, one broken link stops the token for everyone. A dual ring (FDDI) switches to its spare reverse ring. In a star ring (IBM Token Ring), the hub bypasses the failed link. A bus ring (Token Bus) has no ring cable at all, because the token carries its successor's address.

#### Same five stations, four rules for who talks

*Label: Under load · Chapter 3, slide 174 of 200 · teaching slide · id `ch3:same-five-stations-four-rules-for-who-talks`*

Put the three methods on the five-station line from the start of the module, at the same moment, with stations 1, 3 and 4 holding a frame, and add module 4's random access for comparison. For each rule, read two things: **which frames get through**, and **what the channel spends that is not data**.

**Counting the cost of each rule**

Random access: stations 1, 3 and 4 each decide to send now; the three frames overlap and are destroyed, so 0 arrive and all three back off

Reservation: one reservation frame of 5 minislots, 0 1 1 0 1 under the labels 5 4 3 2 1, then 3 data frames

Polling: 5 Polls + 2 NAKs (stations 2 and 5) + 3 ACKs (stations 1, 3 and 4) = 10 control frames, plus 3 data frames: 13 frames

Token passing: the token visits stations 1 to 5 once: 5 token passes, with the 3 data frames sent on the way

With three stations ready, random access delivers nothing at that moment. With only one station ready it would win: that station sends at once, with no minislots, polls or token passes. **The ranking flips with the load**, which is why both families are still in use.

**Interactive model (described, since it runs only in the app):** Static table, no controls: five stations, stations 1, 3 and 4 ready. Random access: the three frames collide, 0 delivered now, collisions yes. Reservation: frame 01101 (labels 54321) then the data, 3 delivered, cost 1 reservation frame (5 minislots). Polling: 3 delivered, 10 control frames (Poll + ACK for 1, 3, 4; Poll + NAK for 2, 5), 13 frames in all. Token passing: 3 delivered, 5 token passes. Controlled methods never collide; with only one station ready random access would win.

**Remember:** With one station ready, random access sends at once with no extra frames, but with several ready it collides. Controlled access always spends control frames (minislots, Polls and NAKs, or token passes) and never collides.

#### Reservation, polling and token passing side by side

*Label: Controlled access compared · Chapter 3, slide 175 of 200 · teaching slide · id `ch3:reservation-polling-and-token-passing-side`*

The counts of the five-station example came from three different permission systems, and each system has its own overhead and its own weak point. Read the table row by row: the overhead is what the permission system costs, and the weak point is the part of the system whose failure stops everyone.

| Method | Who grants the right? | Overhead | Weak point |
|---|---|---|---|
| **Reservation** | The station itself, in its own minislot | Reservation frame every interval | Minislots sent even when no station has data |
| **Polling** | The primary station | Poll, select, NAK and ACK frames | A failed primary stops every station |
| **Token passing** | Whoever holds the token | Token circulation and management | Lost token, ring link failure |

Which of the three has collisions? **None, because permission comes before sending.**

**Interactive model (described, since it runs only in the app):** Static table, no controls, four stations with 1 and 3 holding a frame. Normal: reservation frame 0101 + 2 data; polling 10 frames (2 data); token 2 data + 4 passes. Nobody has data: 4 minislots; 8 control frames (Poll + NAK x 4); 4 passes. Primary crashes: only polling stops. Token lost: only token passing stops until a new token is made. A physical-ring cable breaks: only token passing stops. None of the three collides.

**Worked example.**

The figure tests each row on four stations, with stations 1 and 3 holding a frame. Normally, reservation sends the frame 0 1 0 1 under the labels 4 3 2 1 and then 2 data frames; polling sends 4 Polls, 2 NAKs, 2 Data and 2 ACKs, 10 frames in all; the token makes 4 passes. When nobody has data, reservation still sends 4 minislots, polling still sends 4 Polls and 4 NAKs (8 control frames), and the token still makes 4 passes. When the primary crashes only polling stops; when the token is lost, or a physical-ring cable breaks, only token passing stops.

So controlled access removes collisions by removing the lone decision to send. Class activity E1 asks whether that is the whole story.

**Remember:** Reservation, polling and token passing never collide. They differ in who grants the right to send (the station's own minislot, the primary, or the token) and in what failure stops them (a failed primary stops polling, a lost token stops token passing).

#### Why collisions belong to random access only

*Label: Class activity E1 · Chapter 3, slide 176 of 200 · teaching slide · id `ch3:why-collisions-belong-to-random-access-only`*

**Class activity E1.**

a. Which of these is a random-access protocol? A. CSMA/CD B. Polling C. TDMA

b. Why is collision an issue in random access but not in controlled access or channelization?

Part a sorts three protocols into the three families of multiple access: random access from module 4, and the controlled access and channelization of this module. Part b asks what the families do differently. Both parts turn on one question: **who decides when a station sends**.

| Part | Working | Answer |
|---|---|---|
| a | In CSMA/CD each station senses the line, decides by itself to send, and detects a collision afterwards: random access, from module 4. Polling sends only when the primary asks: controlled access. TDMA sends only in a time slot assigned ahead of time: channelization, which the next slides take up. | **A**, CSMA/CD |
| b | A collision needs two stations that each decide "send now" without knowing what the other decided. Random access lets every station make that decision alone, so two can start together. Controlled access replaces the decision with a permission (a reserved minislot, a poll or the token) that one station holds at a time. Channelization gives each station its own band, slot or code in advance, so no station competes for another's share. | Only random access leaves the decision to the lone station |

**Interactive model (described, since it runs only in the app):** Static figure, no controls: five stations over ten slots with a fixed pattern of new frames, drawn twice. Top, random access: any slot with two or more new frames is a collision (red). Bottom, with permission: one sender per slot in arrival order, the others wait (shaded); no collisions, the cost is waiting.

**Worked example.**

The figure plays the same new frames, five stations over ten slots, under both rules. Under random access every slot with two or more new frames is a collision. With permission one station sends per slot and the others wait their turn: nothing collides, and the price is waiting.

**A common slip.**

CSMA/CA, whose name says it avoids collisions, is still random access. Each station still decides alone when to send; the waiting and back-off of CSMA/CA only make a collision less likely. Avoiding collisions is not the same as removing the lone decision.

Controlled access settles who may send one frame at a time. Channelization settles it once, in advance, by splitting the channel itself.

**Remember:** A collision needs two stations that each decide "send now" without knowing about the other. Controlled access replaces that decision with permission, and channelization gives each station its own band, slot or code, so neither family can collide.

#### Channelization: split the channel ahead of time

*Label: Channelization · Chapter 3, slide 177 of 200 · teaching slide · id `ch3:channelization-split-the-channel-ahead-of`*

Channelization does the sharing once, ahead of time. Picture four pairs of people who all need to talk. You could give each pair **its own room**; you could let them use one room **in shifts**; or you could put them all in one room at once, each pair speaking **a different language**, so that each listener follows only its own partner.

Those are the three channelization methods. The available bandwidth is shared in **frequency**, in **time** or by **code**:

**FDMA**, frequency-division multiple access: each station gets its own frequency band.

**TDMA**, time-division multiple access: each station gets its own time slot.

**CDMA**, code-division multiple access: each station gets its own code.

Nobody asks for permission frame by frame: **the share is assigned in advance and belongs to the station**, whether it uses it or not. The figure draws the channel as a plane of frequency against time for each method, with four stations A to D and station C silent, so it shows where each share lives and what a silent station costs.

**Interactive model (described, since it runs only in the app):** Static figure, three small multiples of the frequency x time plane for stations A to D with C silent, no controls: FDMA four horizontal bands, C's band empty and wasted; TDMA repeating time slots, C's slot empty in every frame; CDMA A, B and D overlapping in the same band and time, each with its own code, and C adds nothing (0 x its code). Caption: each share is assigned in advance and stays the station's own, even when it is silent.

**Remember:** FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's band, slot or code is assigned in advance and stays its own, even when it is silent.

#### FDMA: every station gets its own band

*Label: FDMA · Chapter 3, slide 178 of 200 · teaching slide · id `ch3:fdma-every-station-gets-its-own-band`*

The first way to split is by frequency. The channel's **bandwidth is divided into frequency bands**, and each station is allocated one. **The band belongs to that station all the time**: it can send whenever it likes, continuously, without waiting for anyone.

In the textbook figure, stations 1, 2 and 4 send data, each in its own band, and all three bands appear on the common channel at the same time. Station 3 is **silent**, so its band stays empty, and no other station is allowed to use it.

Neighbouring bands can bleed into each other, so real systems leave small unused gaps called **guard bands** between adjacent bands. A guard band sits only **between** two neighbours, so k bands need k − 1 guard bands.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: four frequency bands on the common channel, one per station; stations 1, 2 and 4 send all the time, band 3 is empty because station 3 is silent and nobody else may use it; dashed guard bands between neighbours.

**Worked example.**

A 12 MHz channel shared by 4 stations with no guard bands gives each station 12 ÷ 4 = **3 MHz**, all the time. With guard bands, the 4 bands need 4 − 1 = 3 gaps, and the 3 gaps come out of the 12 MHz before it is divided; the take-home activity at the end of the module works that case.

FDMA's strengths follow from owning a band: it is simple, a station transmits continuously, and its delay is low. Its limits follow too: an idle band is wasted, the guard bands cost bandwidth, and the number of stations is limited by how many bands fit. Splitting time instead of frequency gives the next method.

**Remember:** In FDMA each station owns its own frequency band all the time. When a station is silent, its band stays empty and nobody else may use it. k bands need k − 1 guard bands between them.

#### TDMA: every station gets its own time slot

*Label: TDMA · Chapter 3, slide 179 of 200 · teaching slide · id `ch3:tdma-every-station-gets-its-own-time-slot`*

The second way to split is by time. The stations **share the channel in time**: time is cut into repeating **frames**, and each frame into one **slot** per station. **A station sends only in its own slot**, and during that slot it has the whole bandwidth.

In the figure each frame lasts 20 ms and holds four slots, so each slot lasts 20 ÷ 4 = 5 ms. Stations 1, 2 and 4 fill their slots, and station 3 is silent, so slot 3 goes out **empty** in every frame: the slot stays reserved for station 3.

Because a station sends at the full channel rate during its slot, the number of bits it can send per frame is **rate × slot time**, with the slot time in seconds.

TDMA pays costs that FDMA does not. Every station must know exactly when its slot starts, so the stations need **precise time synchronization**. A station must also **wait for its turn**, and the framing and slot management add overhead. In return TDMA is collision-free, uses the bandwidth efficiently and supports many stations.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: two frames of 20 ms, each with four 5 ms slots (slot = frame / 4); stations 1, 2 and 4 fill their slots, slot 3 goes out empty in every frame because station 3 is silent; note that the slot stays reserved and that TDMA needs precise time synchronization.

**Remember:** In TDMA each station owns one slot in every frame and uses the whole bandwidth during that slot, so it sends rate × slot time bits per frame. A silent station's slot goes out empty, and all stations need precise time synchronization.

#### Quick check: FDMA and TDMA

*Chapter 3, slide 180 of 200 · quick check · id `ch3:check-fdma-and-tdma-1323`*

**Question:** Four stations share a channel with TDMA. In one frame, station 3 has nothing to send. What happens to slot 3?

- **A.** It goes out empty: the slot belongs to station 3  (correct)
- **B.** Station 4 moves into it so no time is wasted
- **C.** The other stations compete for it with CSMA
- **D.** The frame shrinks to three slots

**Answer:** A. It goes out empty: the slot belongs to station 3

**Why:** In channelization the share is fixed in advance. Slot 3 belongs to station 3 in every frame, so it's **wasted** when station 3 is silent.

**Why not the others:**
- B: Nobody else may use another station's slot. Handing out slots only to stations that have data is what reservation does, not TDMA.
- C: Then two stations could collide. TDMA has no contention at all.
- D: The frame length is fixed, which is what lets every station find its slot.

**Hint:** Who owns slot 3, even when it's idle?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 16*

#### CDMA: everyone talks at once, in different languages

*Label: CDMA · Chapter 3, slide 181 of 200 · teaching slide · id `ch3:cdma-everyone-talks-at-once-in-different`*

FDMA gives each station its own band and TDMA its own time. CDMA gives neither. **One channel occupies the whole bandwidth**, and **all stations send at the same time**; what keeps them apart is that **each station uses a different code**.

The picture is the one-room case of channelization: several pairs in one room, each pair speaking a different language. A listener who knows Arabic follows the Arabic conversation clearly while the other languages blur into background. Nobody waited, and nobody got a corner of the room.

In the textbook example four stations share the channel. Station i takes its data value **d_i**, multiplies it by its code **c_i**, and sends the product d_i·c_i. The channel carries the **sum** of everything sent: d_1·c_1 + d_2·c_2 + d_3·c_3 + d_4·c_4. The figure gives the example's numbers ahead of time; the next three slides build what they mean: what a code is, how bits become numbers, and how a receiver pulls one station back out of the sum.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: a table of stations 1 to 4 with bits 0, 0, silent, 1 (d = -1, -1, 0, +1), their W4 codes and what each sends (d x c); channel = column sums [-1 -1 -3 +1]. Below: channel . c2 = (-1)x0 + (-1)x4 + 0x0 + (+1)x0 = -4, / 4 = -1, so station 2 sent bit 0; every other term is multiplied by 0.

**Remember:** In CDMA every station sends over the whole band at the same time, each with its own code. The channel carries the sum of every station's d·c.

#### Chip sequences and the rules that make CDMA work

*Label: CDMA · Chapter 3, slide 182 of 200 · teaching slide · id `ch3:chip-sequences-and-the-rules-that-make-cdma`*

A station's code is a **chip sequence**: a list of +1s and −1s, each entry called a **chip**. With **N** stations each sequence has N chips. To compare two sequences CDMA uses the **inner product**, written with a dot: multiply the two sequences element by element, then add the results. For example, [+1 +1 −1 −1]·[+1 +1 +1 +1] multiplies to +1, +1, −1 and −1, which add to 0.

Five properties of chip sequences do all the work, here with N = 4:

| Property (N stations) | Example, N = 4 |
|---|---|
| N elements per sequence | [+1 +1 −1 −1] |
| Scalar × sequence: multiply every element | 2·[+1 +1 −1 −1] = [+2 +2 −2 −2] |
| Sequence · itself = N | [+1 +1 −1 −1]·[+1 +1 −1 −1] = 4 |
| Sequence · another = 0 | [+1 +1 −1 −1]·[+1 +1 +1 +1] = 0 |
| Sum of two = a sequence (add element by element) | [+1 +1 −1 −1] + [+1 +1 +1 +1] = [+2 +2 0 0] |

The two middle rows are the key. A code with itself gives N, because each chip meets itself, +1 × +1 and −1 × −1 both give +1, and N of those +1s are added. **A code with any other code gives 0**: half of their chips agree and half disagree, so the +1s and −1s cancel. Codes with that property are called **orthogonal**, and orthogonality is what will let a receiver pick one station out of the sum.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the two inner products of the property table worked element by element: [+1 +1 -1 -1] . [+1 +1 -1 -1]: products +1 +1 +1 +1, sum 4 (= N); [+1 +1 -1 -1] . [+1 +1 +1 +1]: products +1 +1 -1 -1, sum 0. A code with itself gives N, two different codes give 0.

**Remember:** To take an inner product, multiply two sequences element by element, then add the results. A code with itself gives N, and two different (orthogonal) codes give 0.

#### Data as numbers, and Walsh tables for the codes

*Label: CDMA · Chapter 3, slide 183 of 200 · teaching slide · id `ch3:data-as-numbers-and-walsh-tables-for-the`*

Before the codes can carry data, the data has to become numbers too, so that it can be multiplied: **bit 0 → −1, bit 1 → +1, silent → 0**. A silent station sends 0 × its code, a sequence of zeros, which adds nothing to the channel.

The codes themselves come from a **Walsh table**, a square table whose rows are orthogonal to one another; each row is one station's chip sequence. The tables are built by doubling:

Start with **W_1 = [+1]**.

To get **W_2N**, place **four copies of W_N** in a 2 × 2 block and **complement the last one**, the bottom-right copy, flipping every sign.

Because the table only ever doubles, **N must be a power of 2**: W_2, W_4, W_8, W_16. Seven stations would need W_8, with one row unused.

**Step through** (4 steps):
1. W_1 is a single chip, +1. Every larger table is built from it.
2. W_2: four copies of W_1, the bottom-right one complemented to −1. Rows: [+1 +1] and [+1 −1]. Their inner product: (+1)(+1) + (+1)(−1) = 1 − 1 = 0.
3. W_4: four copies of W_2, the shaded bottom-right block flipped. These four rows are the codes of the textbook example: c_1 = [+1 +1 +1 +1], c_2 = [+1 −1 +1 −1], c_3 = [+1 +1 −1 −1], c_4 = [+1 −1 −1 +1].
4. W_8: the same rule again. Rows 1 to 4 are the rows of W_4 written twice; rows 5 to 8 are the rows of W_4 followed by the same row with every sign flipped. Eight orthogonal codes of 8 chips each.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the data mapping bit 0 -> -1, bit 1 -> +1, silent -> 0; W1 = [+1] doubling to W2 = [[+1,+1],[+1,-1]] and to W4 = [[+1,+1,+1,+1],[+1,-1,+1,-1],[+1,+1,-1,-1],[+1,-1,-1,+1]], each split into four copies with the bottom-right copy shaded and labelled the complemented copy; the rule W2N = [WN WN; WN -WN]; and one worked inner product, row 2 . row 3 of W4 = 0, with the note that two different rows always give 0 and a row with itself gives N. DL.walsh computes larger tables (W8 and up).

**Remember:** CDMA sends bit 0 as −1, bit 1 as +1, and silence as 0. W2N is four copies of WN with the bottom-right copy complemented, [WN WN ; WN −WN], so N is always a power of 2.

#### Quick check: Walsh table size

*Chapter 3, slide 184 of 200 · quick check · id `ch3:check-walsh-table-size-2e33`*

**Question:** You need CDMA codes for 5 stations from a Walsh table. What is the smallest table you can use?

- **A.** W_4
- **B.** W_5
- **C.** W_8  (correct)
- **D.** W_10

**Answer:** C. W_8

**Why:** Walsh tables only double (W_2N is built from W_N), so N must be a power of 2. The first one with at least 5 rows is **W_8**, and 3 rows go unused.

**Why not the others:**
- A: W_4 has only 4 rows, so one station would have no code.
- B: There is no W_5: 5 isn't a power of 2.
- D: There is no W_10 either, and it would be bigger than needed anyway.

**Hint:** How is each Walsh table built from the previous one?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 19*

#### Encode by adding, decode with an inner product

*Label: CDMA · Chapter 3, slide 185 of 200 · teaching slide · id `ch3:encode-by-adding-decode-with-an-inner`*

With the data turned into numbers and the codes taken from W_4, the textbook example can be worked in full.

**Encoding**

Every station multiplies its data value d_i (−1, +1 or 0) by its code c_i, and the channel adds all the products chip by chip: **channel = d_1·c_1 + d_2·c_2 + … + d_N·c_N**.

**Decoding**

To read station i, a receiver takes the inner product of the channel with **c_i** and divides by N: **channel · c_i ÷ N = d_i**. Then −1 means bit 0, +1 means bit 1, and 0 means the station was silent.

**Why the other stations vanish.**

channel · c_i = d_1(c_1·c_i) + d_2(c_2·c_i) + … Every term whose code differs from c_i is 0, because different codes are orthogonal. Only d_i(c_i·c_i) = d_i × N survives, and dividing by N leaves d_i.

The textbook figure prints station 2's code as [+1 +1 +1 −1] and d_2·c_2 as [−1 −1 −1 +1]. That is a misprint: the figure's own channel [−1 −1 −3 +1] and its decoding of station 2 both use [+1 −1 +1 −1], the W_4 row, and so does this lesson.

**Step through** (6 steps):
1. The textbook example: station 1 sends bit 0, station 2 sends bit 0, station 3 is silent, station 4 sends bit 1. As numbers: d = (−1, −1, 0, +1).
2. Each station multiplies its value by its W_4 code. Station 3 sends all zeros, so it adds nothing to the channel.
3. The channel adds the four rows chip by chip: **[−1 −1 −3 +1]**. This one sequence carries all four stations at once.
4. To read station 2, multiply the channel by c_2 = [+1 −1 +1 −1] element by element: [−1 +1 −3 −1].
5. Add them: −1 + 1 − 3 − 1 = **−4**. Divide by N = 4: **−1**, which is **bit 0**. Station 2 is decoded, even though four stations shared the channel.
6. Station 3 is decoded the same way: [−1 −1 −3 +1]·[+1 +1 −1 −1] = −1 − 1 + 3 − 1 = **0**, and 0 ÷ 4 = 0, so station 3 was **silent**.

**Interactive model (described, since it runs only in the app):** Step-through of the textbook CDMA example with W4 codes: bits 0, 0, silent, 1 give channel [-1 -1 -3 +1]; station 2 decodes to -4/4 = -1 = bit 0; station 3 decodes to 0 = silent. The figure mislabels C2 as [+1 +1 +1 -1]; the correct W4 code is [+1 -1 +1 -1].

**Worked example.**

The price of CDMA is length: every data bit goes out as N chips. With 4-chip codes the line carries 4 chips for each data bit, so a station's data rate is the **chip rate ÷ N**, the number of chips per second divided by the chips per bit. The take-home activity at the end of the module uses that rule with 8-chip codes.

Decoding station 2 worked only because c_2 gives 0 with every other code. The next slide breaks that on purpose.

**Remember:** The channel carries Σ dᵢ·cᵢ. To read station i, compute channel · cᵢ ÷ N: −1 means bit 0, +1 means bit 1, and 0 means station i was silent. Each data bit costs N chips, so data rate = chip rate ÷ N.

#### The CDMA mixer

*Label: Orthogonality · Chapter 3, slide 186 of 200 · teaching slide · id `ch3:the-cdma-mixer`*

A CDMA channel is a mixer: whatever the stations send is added into one signal, and decoding has to unmix it. The misprinted code in the textbook figure makes a useful experiment on that mixer. The figure shows two copies of one channel carrying the textbook example's data, bits 0, 0, silent and 1, so d = (−1, −1, 0, +1).

On the left the four stations use the W_4 codes. The channel is [−1 −1 −3 +1], and its inner product with c_1 = [+1 +1 +1 +1] is −1 − 1 − 3 + 1 = −4; −4 ÷ 4 = −1, so station 1's bit 0 comes back cleanly, whatever the others send.

On the right station 2 uses the misprinted code [+1 +1 +1 −1], which is **not** orthogonal to c_1: [+1 +1 +1 −1]·[+1 +1 +1 +1] = 1 + 1 + 1 − 1 = 2, not 0. Station 2 now sends −1 × [+1 +1 +1 −1] = [−1 −1 −1 +1], and the channel becomes [−1 −3 −3 +1]. Decoding station 1 gives −1 − 3 − 3 + 1 = −6, and −6 ÷ 4 = **−1.5, which is no bit at all**: part of station 2's signal has leaked into station 1's result.

**Interactive model (described, since it runs only in the app):** Static figure, two small multiples, no controls. Same data as the textbook example (stations 1 to 4 send bits 0, 0, silent, 1, so d = -1, -1, 0, +1). Left, orthogonal W4 codes: channel [-1 -1 -3 +1]; station 1: channel . c1 = -4, / 4 = -1, bit 0, correct. Right, station 2 has the mislabeled code [+1 +1 +1 -1]: channel [-1 -3 -3 +1]; station 1: -6 / 4 = -1.5, not -1, 0 or +1, so the bit cannot be read. Point: decoding works only because the codes are orthogonal. Class activity E2 follows, solved on its slide.

**Remember:** Decoding works only because the codes are orthogonal: two different codes give 0. Give one station a non-orthogonal code, and the other stations' signals no longer cancel, so the decoded value comes out wrong.

#### Quick check: CDMA decoding

*Chapter 3, slide 187 of 200 · quick check · id `ch3:check-cdma-decoding-292c`*

**Question:** A receiver computes channel · c_3 and gets 0. What did station 3 send?

- **A.** Bit 0
- **B.** Bit 1
- **C.** Nothing: station 3 was silent  (correct)
- **D.** A collision happened, so the bit is lost

**Answer:** C. Nothing: station 3 was silent

**Why:** 0 ÷ N = 0, and the value 0 stands for **silence**. Bit 0 would have given −N, which divides to −1.

**Why not the others:**
- A: This is the trap. Bit 0 is sent as −1, so it decodes to channel·c = −N, not 0.
- B: Bit 1 is +1, so it would give +N.
- D: CDMA stations all send at once on purpose. Orthogonal codes separate them, so there's no collision.

**Hint:** What number does CDMA use for bit 0?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20*

#### Decode a CDMA channel

*Label: Class activity E2 · Chapter 3, slide 188 of 200 · teaching slide · id `ch3:your-turn-decode-a-cdma-channel`*

**Class activity E2.**

Four stations use the W_4 chips:

c_1 = [+1 +1 +1 +1] c_2 = [+1 −1 +1 −1]
c_3 = [+1 +1 −1 −1] c_4 = [+1 −1 −1 +1]

Station 1 sends 1, station 2 sends 0, station 3 is silent, station 4 sends 1. What is on the channel? Decode stations 2 and 3.

The steps are those of the textbook example, with different data: turn each bit into a number, add every d·c chip by chip, then take the inner product with the wanted station's code and divide by N = 4.

**On the board:**

**Encoding**

| Station | Sends | d | d · c |
|---|---|---|---|
| 1 | bit 1 | +1 | [+1 +1 +1 +1] |
| 2 | bit 0 | −1 | [−1 +1 −1 +1] |
| 3 | silent | 0 | [0 0 0 0] |
| 4 | bit 1 | +1 | [+1 −1 −1 +1] |
| **Channel**, chip by chip: 1 − 1 + 0 + 1, 1 + 1 + 0 − 1, 1 − 1 + 0 − 1, 1 + 1 + 0 + 1 |   |   | **[+1 +1 −1 +3]** |

**Decoding**

| Station | Channel × code, element by element | Sum | ÷ 4 | Meaning |
|---|---|---|---|---|
| 2 | [+1 +1 −1 +3] × [+1 −1 +1 −1] = [+1 −1 −1 −3] | −4 | −1 | **bit 0** |
| 3 | [+1 +1 −1 +3] × [+1 +1 −1 −1] = [+1 +1 +1 −3] | 0 | 0 | **silent** |

Station 3 decodes to 0, not −1: a silent station adds nothing, while a bit 0 would have decoded to −4 ÷ 4 = −1. Stations 1 and 4 each give +4 ÷ 4 = +1, bit 1.

With CDMA worked through, all three channelization methods are on the table. Each buys collision-free sharing at a different cost, and the comparison comes next.

#### FDMA, TDMA and CDMA side by side

*Label: Channelization compared · Chapter 3, slide 189 of 200 · teaching slide · id `ch3:fdma-tdma-and-cdma-side-by-side`*

FDMA, TDMA and CDMA all let several stations share one channel without collisions. They differ in what they split, and what they split decides their strengths and weaknesses.

|   | FDMA | TDMA | CDMA |
|---|---|---|---|
| **Each station gets** | Its own frequency band | Its own time slot in a repeating frame | Its own orthogonal code, same band, same time |
| **Advantages** | Simple, continuous transmission, low delay | Collision-free, efficient use of bandwidth, supports many stations | All send simultaneously, higher capacity, more robust to interference and noise, flexible and scalable |
| **Limitations** | A band is wasted if idle, needs guard bands, number of users limited by bandwidth | Needs precise time synchronization, a station waits for its turn, framing and slot overhead | More complex coding and decoding, needs code design and synchronization, higher processing cost |

Each limitation is the price of its split: a band held by a silent FDMA station sits idle, a TDMA station must hit its slot exactly, and a CDMA receiver must multiply and add N chips for every bit. **None of the three ever collides.**

Some summaries call channelization a kind of controlled access, since in both families the station does not decide alone. This module, like its roadmap and class activity E1, treats channelization as a family of its own: a share fixed in advance rather than a permission given frame by frame.

The take-home activity puts numbers on all three methods for one channel.

**Remember:** FDMA wastes the band of a silent station, TDMA needs precise time synchronization, and CDMA needs extra coding and decoding work. None of the three collide.

#### One channel, three ways to split it

*Label: Take-home activity · Chapter 3, slide 190 of 200 · teaching slide · id `ch3:one-channel-three-ways-to-split-it`*

**Take-home activity.**

A network of 4 stations (A, B, C and D) shares a channel with a total bandwidth of **12 MHz** and a transmission rate of **8 Mbps**. FDMA: four equal frequency bands, with a **0.5 MHz guard band** between adjacent bands. TDMA: one equal-duration time slot per station in a repeating frame of **20 ms**, with negligible guard time. CDMA: each station uses a unique orthogonal spreading code of length **8 chips**.

(a) Using FDMA, find the usable bandwidth allocated to each station. (b) Using TDMA, find the duration of each time slot and the maximum number of bits each station can send per frame, with 8 Mbps as the aggregate channel rate. (c) Using CDMA with a chip rate of 8 Mchips/s, find the maximum data rate per station. (d) Which technique lets all four stations transmit at the same time over the same frequency band? Explain how their signals are separated.

Each part uses one rule from the channelization slides: k bands need k − 1 guard bands; a TDMA station sends at the full rate for the length of its slot; a CDMA data bit costs as many chips as the code is long.

(a) FDMA: 4 bands have 4 − 1 = 3 guard bands: 3 × 0.5 = 1.5 MHz. Usable: 12 − 1.5 = 10.5 MHz. Per station: 10.5 ÷ 4 = **2.625 MHz**

(b) TDMA: Slot: 20 ms ÷ 4 = **5 ms**. Bits per slot: 8 × 10^6 b/s × 5 × 10^−3 s = **40,000 bits** (40 kb), a quarter of the 8 × 10^6 × 20 × 10^−3 = 160,000 bits in a frame

(c) CDMA: Each data bit is spread over 8 chips: 8 Mchips/s ÷ 8 chips per bit = **1 Mbps**

(d): **CDMA**. Each station multiplies its data by its own orthogonal code, and the products add on the channel. To read one station, the receiver takes the inner product of the channel with that station's code and divides by 8; the other stations' codes give 0 and drop out

**Interactive model (described, since it runs only in the app):** Worked solution of the take-home activity (on the take-home slide, under the written working), static, no controls: 4 stations, 12 MHz, 8 Mbps. Three small multiples: (a) FDMA, four bands with three 0.5 MHz guard bands: (12 - 3 x 0.5) / 4 = 2.625 MHz each; (b) TDMA, a 20 ms frame of four 5 ms slots: 8 Mbps x 5 ms = 40,000 bits per slot; (c) CDMA, all four in the same band at the same time, 8 Mchips/s / 8 chips per bit = 1 Mbps each. Caption (d): only CDMA lets all four send at once in the same band; the receiver separates them with the inner product of the channel and each orthogonal code. The parameter slider version is for Practice.

**Worked example.**

Two slips to avoid. Subtracting 4 guard bands instead of 3 gives (12 − 2) ÷ 4 = 2.5 MHz, one gap too many. Dividing the CDMA chip rate by the 4 stations instead of by the 8-chip code length gives 2 Mbps: CDMA stations do not take turns with the chips, they all send at once.

**Remember:** In FDMA, guard bands sit only between adjacent bands, so k bands have k − 1 gaps. In TDMA, bits per slot = rate × slot time. In CDMA, data rate = chip rate ÷ chips per bit.

#### Module 5 in one picture

*Label: Module 5 summary · Chapter 3, slide 191 of 200 · teaching slide · id `ch3:module-5-in-one-picture`*

The module began with a problem: when every station decides alone when to send, two can send at once and both frames are lost. It answered with two families that take that decision away from the lone station.

**Controlled access**: reservation, polling and token passing. Permission comes before sending, so **no two stations ever send at once**. The price is overhead: a reservation frame of n minislots every interval; Poll, NAK, SEL and ACK frames; or the circulation and management of the token.

**Channelization**: FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's share is fixed ahead of time, so no station competes for another's share; but an idle band or slot is wasted in FDMA and TDMA, and in CDMA every bit costs N chips of coding and decoding.

Coming next: Chapter 4's Ethernet goes back to random access, CSMA/CD on a shared cable. Keep the module's question in mind there: **who decides when a station sends?** When switches give every station its own full-duplex link, no two stations share a medium any more, and collisions disappear for the same reason they never happen in controlled access and channelization.

**Interactive model (described, since it runs only in the app):** Static summary, three panels, no controls: random access (the station decides alone: ALOHA, CSMA, CSMA/CD, CSMA/CA; collisions happen), controlled access (a permission decides: reservation, polling, token passing; no collisions, cost is control traffic), channelization (a fixed share decides: FDMA, TDMA, CDMA; no collisions, an idle share is wasted except in CDMA).

**Remember:** Controlled access gives a station permission before it sends (reservation, polling, token passing). Channelization gives each station a private share (FDMA, TDMA, CDMA). Either way, no two stations collide.

#### Practice from the book

*Label: Practice · Controlled access and channelization · Chapter 3, slide 192 of 200 · practice launcher · id `ch3:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-25.
