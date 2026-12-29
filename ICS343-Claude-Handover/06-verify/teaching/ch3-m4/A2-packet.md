# A2. Mastery test (prompt for a fresh agent)

You are a student whose only source is the module text below. Answer every item in the item list using only that text.

Rules:
- **Closed world.** No outside knowledge. For every step of every answer, cite the slide id you used (ids are shown under each slide heading as `id ...`).
- If an item needs a fact, rule or method that the module does not state, write `NOT IN DECK: <what is missing>` for that step, then give your best answer marked as a guess.
- If the module states something unclearly or only implies it, and that made the item harder, quote the place and say so.
- Answer in the format each item asks for (option letter, number, true or false per statement, short written answer).

Output, as JSON (one object per item) followed by a short summary:
```
[{"item": "<id>", "answer": "...", "steps": [{"step": "...", "slide": "<slide id>"}], "notInDeck": ["..."], "unclear": [{"slide": "<id>", "quote": "..."}], "confidence": "high|medium|low"}]
```
Summary: how many items you could answer fully from the deck, which you could not, and the slides that would have to change.

The grader then compares your answers with the private keys and traces each wrong or NOT IN DECK answer, through the module's lesson plan (assessment map), to the slide that should have taught it.


**Note for the grader (not a hint):** these items repeat a class activity or book item whose worked solution is printed on a slide of the module, so a correct answer shows the solution is readable, not that the method transfers; report their score apart and lean on the book and EX items for mastery: Q3-20 (class activity D1, solved on `vulnerable-time-of-1000-bit-frames`); Q3-21 (class activity D2, solved on `moving-the-load-away-from-one-half`); Q3-22 (class activity D4, solved on `follow-one-frame-down-the-wire`); Q3-23 (class activity D5, solved on `can-every-collision-be-detected`); P3-16 (its values and key are printed together on `picture-the-frame-as-a-snake-on-the-wire`); P3-17 (its values and key are printed together on `pure-aloha-throughput-in-frames-per-second`); P3-20 (class activity D6, solved on `may-station-b-send`); P3-22 (class activity D7, solved on `who-hears-the-collision`); P3-24 (class activity D3, solved on `most-frames-a-10-mbps-channel-delivers`); P3-25 (class activity D5, solved on `can-every-collision-be-detected`); CA3-D1 (class activity D1, solved on `vulnerable-time-of-1000-bit-frames`); CA3-D3 (class activity D3, solved on `most-frames-a-10-mbps-channel-delivers`).

---

# MODULE: 3.4 Random access

### 3.4 Random access

#### Sharing one channel with nobody in charge

*Label: Module 4 · Random access · Chapter 3, slide 114 of 200 · teaching slide · id `ch3:sharing-one-channel-with-nobody-in-charge`*

Until now a link has been a line between two stations: one sends, the other receives, and the wire is never contested. Now put many stations on **one shared channel**, such as the single cable of early Ethernet or one radio band. If two of them send at the same moment, their signals add up on the channel and **both frames are destroyed**. Something has to decide who sends when.

This module follows the family of answers in which **nobody is in charge**: every station decides for itself, so the stations compete for the channel. The story has four steps, and each one repairs a weakness of the one before. **ALOHA** simply sends. **CSMA** listens before it sends. **CSMA/CD** keeps listening while it sends, so it can stop a frame that has already collided. **CSMA/CA**, for wireless links, tries to avoid the collisions it cannot hear. Three measures follow the story from start to end: the **vulnerable time**, the window in which another sender would destroy a frame; the **throughput**, the share of the channel that carries frames that survive; and the **backoff**, the random wait before a retry.

The module ends at the door of Chapter 4. Classic Ethernet is one of these protocols, and its 64-byte minimum frame comes from a rule derived near the end of the module: a frame must last at least as long as a signal's round trip across the network.

**Remember:** In random access no station is in charge: each station decides for itself when to send, so the stations compete for one shared channel. ALOHA, CSMA, CSMA/CD and CSMA/CA are the members of the family, each fixing a weakness of the one before.

#### MAC is only needed on shared links

*Label: Recap · Chapter 3, slide 115 of 200 · teaching slide · id `ch3:mac-is-only-needed-on-shared-links`*

Deciding who sends is the job of one half of the data-link layer. The layer has two sublayers. **DLC** (data link control) handles framing, flow control and error control between two nodes, the work of Modules 1 to 3. **MAC** (media access control) decides which station may use the medium at a given moment.

On a **point-to-point** link, such as PPP between a home router and the ISP, there are only two ends, so there is nothing to share and DLC alone is enough. On a **shared (broadcast) link**, the stations must first **decide which station may send, then transfer the data**. That is why the MAC sublayer sits under DLC only on broadcast links.

**On the board:**

*Figure (drawn diagram). Labels: Data link control (DLC); Media access control (MAC); a. Broadcast (shared) link; nothing to share; b. Point-to-point link (PPP).*

**Worked example.**

A phone shares a cellular frequency band with the phones of people a few feet away. Every phone in the room is a station on one broadcast medium, so something has to stop them all transmitting over each other: that something is the phones' MAC sublayer.

**Remember:** A point-to-point link needs only DLC (framing, flow and error control). A broadcast link first uses MAC to decide which station may send, then DLC to transfer the data.

#### Rules for speaking in an assembly

*Label: The multiple-access problem · Chapter 3, slide 116 of 200 · teaching slide · id `ch3:rules-for-speaking-in-an-assembly`*

What goes wrong when two stations on a shared link send at once? The figure below shows it in voltages. A and B each send 8 bits, +1 for a 1 and −1 for a 0, and the cable carries the **sum** of the two signals. Wherever the frames overlap, the cable holds 0 or ±2, values that belong to neither frame, so the receiver cannot read either one. That overlap is a **collision**. In the opening setting both start together and all 8 bit times overlap. If B starts later, the frames separate only once B starts 8 bit times after A, when A's last bit has already passed.

A meeting with one microphone faces the same problem and solves it with rules: **everyone** has the right to speak, **no two** people speak at the same time, **nobody interrupts**, and **nobody monopolizes** the microphone. Stations on a common link, also called a multipoint, shared or broadcast link, need rules of the same kind: a **multiple-access protocol**. It has two goals: **prevent collisions, and handle the ones that happen anyway**. Every such protocol belongs to the MAC sublayer.

**Interactive model (described, since it runs only in the app):** Model: A and B send 8-bit frames as voltages (+1 for 1, -1 for 0); toggles for who talks and a slider for B's start (0 to 10 bit times after A). The cable carries A + B; any overlapping bit time shows 0 or +/-2 and the receiver reads "?", so both frames are lost. Default: both start together, 8 of 8 overlap; at 8 or more bit times apart both arrive cleanly.

**Remember:** A multiple-access protocol has two goals: stop two stations sending at once (prevent collisions), and recover when a collision still happens.

#### Three families of multiple access

*Label: Taxonomy · Chapter 3, slide 117 of 200 · teaching slide · id `ch3:three-families-of-multiple-access`*

Multiple-access protocols come in three families, and they differ in **who decides** which station sends. In **random access**, nobody decides: every station may try, the stations **compete**, and collisions are possible. In **controlled access**, the stations **take turns**, by reservation, by polling or by passing a token. In **channelization**, the channel itself is **split** into pieces, by frequency (FDMA), by time (TDMA) or by code (CDMA), and each station gets its own piece.

The tree below is the professor's taxonomy. For each protocol the figure also draws how its family shares one channel among three stations over time: stations that compete, stations that take turns, or stations that each hold their own piece. Only the random-access family ever produces a collision. This module covers **the first family only**; controlled access and channelization are Module 5.

**Interactive model (described, since it runs only in the app):** The slide's taxonomy tree (random access: ALOHA, CSMA, CSMA/CD, CSMA/CA; controlled: reservation, polling, token passing; channelization: FDMA, TDMA, CDMA) with a button per protocol; each draws how three stations share one channel over time (collisions only in the random-access family).

**Remember:** In random access, stations compete. In controlled access, they take turns. In channelization, the channel is split by frequency, time or code.

#### Contention: nobody is in charge

*Label: Random access · Chapter 3, slide 118 of 200 · teaching slide · id `ch3:contention-nobody-is-in-charge`*

In random access **no station is superior** and none controls another. There is no schedule and no rule for who sends next, so the stations **compete** for the medium. That is why these protocols are also called **contention** methods.

With no coordinator to ask, every station has to settle four questions by itself, and **every random-access protocol is one set of answers to the same four questions**:

**On the board:**

**When** may a station access the medium?

**What** does it do if the medium is busy?

**How** does it learn whether its transmission succeeded or failed?

**What** does it do after an access conflict, a collision?

Each protocol in the module answers these four questions differently. The summary at the end puts the answers side by side.

**Remember:** In random access no station is in charge and there is no schedule. So each protocol must answer four questions: when may a station send, what does it do if the medium is busy, how does it learn whether the frame got through, and what does it do after a collision?

#### From ALOHA to CSMA/CD and CSMA/CA

*Label: The family tree · Chapter 3, slide 119 of 200 · teaching slide · id `ch3:from-aloha-to-csma-cd-and-csma-ca`*

The random-access protocols form one line of descent, and each adds one idea to its parent. **ALOHA** is plain **multiple access** (MA): many stations, one channel, send whenever you like. **CSMA** adds **carrier sense** (CS): listen before you send. From CSMA the line splits in two. **CSMA/CD** adds **collision detection**: it says what to do when a collision is detected, and it is used in **wired LANs**. **CSMA/CA** adds **collision avoidance**: it tries not to collide in the first place, and it is used in wireless LANs.

ALOHA comes first because it gives the simplest possible answers to the four questions.

**On the board:**

*Figure (drawn diagram). Labels: ALOHA; multiple access (MA); CSMA; sense before sending; CSMA/CD; collision detection, wired; CSMA/CA; collision avoidance, wireless.*

**Remember:** ALOHA is plain multiple access (MA). CSMA adds carrier sense (CS). Then CSMA/CD adds collision detection for wired LANs, and CSMA/CA adds collision avoidance for wireless LANs.

#### Quick check: random access

*Chapter 3, slide 120 of 200 · quick check · id `ch3:check-random-access-7be0`*

**Question:** Which statement describes a **random-access** network?

- **A.** A station must hold the token before it sends
- **B.** No station controls another, so stations compete for the medium  (correct)
- **C.** Each station owns a fixed time slot
- **D.** A primary station polls the others one by one

**Answer:** B. No station controls another, so stations compete for the medium

**Why:** Random access means **no station is superior** and there is no schedule. Every station decides on its own, so they **compete**, and collisions are possible.

**Why not the others:**
- A: Token passing is **controlled** access: stations take turns.
- C: Fixed time slots per station is **TDMA**, a channelization method.
- D: Polling is **controlled** access: a primary station decides who sends.

**Hint:** Which option has nobody in charge?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 6*

#### Send whenever you have a frame

*Label: Pure ALOHA · Chapter 3, slide 121 of 200 · teaching slide · id `ch3:send-whenever-you-have-a-frame`*

ALOHA was built at the **University of Hawaii in 1970** to link computers on different islands by radio. Its answer to "when may a station send?" is as simple as an answer can be: **whenever a station has a frame, it sends it**, without checking whether anyone else is sending.

So frames collide, and a collision is total: **even a 1-bit overlap destroys both frames**, because the receiver gets the sum of two signals and cannot separate them. The figure is the professor's example: four stations send two frames each, eight frames in all. Station 1's second frame and the first frames of stations 2, 3 and 4 all overlap one another, and station 2's second frame overlaps station 4's second frame. That is six frames lost. Only **2 of the 8 survive**: station 1's first frame and station 3's second frame, the only two that touch no other frame.

A sender cannot see the collision, so it learns the result from the receiver: it waits for an **acknowledgment** (ACK). If no ACK arrives before a **time-out**, it assumes its frame was destroyed and sends it again.

**Interactive model (described, since it runs only in the app):** The slide's pure ALOHA figure (4 stations, 8 frames) with draggable frames; survivors are recomputed live (any overlap kills both) and grey bands mark collision durations. Default: 2 of 8 survive (Station 1 first frame, Station 3 last frame).

**Remember:** Pure ALOHA sends a frame as soon as it is ready. Even a 1-bit overlap destroys both frames. If no ACK comes back before the time-out, the station resends.

#### Time-out, then a random wait that keeps growing

*Label: Backoff · Chapter 3, slide 122 of 200 · teaching slide · id `ch3:time-out-then-a-random-wait-that-keeps`*

How long should the sender wait for the ACK? The frame has to reach the farthest station and the ACK has to come back. The time a signal needs to cross the network between the two stations farthest apart is the **maximum propagation time**, **T_p** = distance ÷ signal speed. So the time-out is the round trip, **2 × T_p**.

When the time-out expires with no ACK, the station must not resend at once. The two stations whose frames just collided would both resend after the same fixed wait and collide again, forever, like two people who bump in a doorway, both step back, and both step forward again after exactly one second. If each waits a **random** moment, one of them gets through first. So the station waits a random **backoff time** T_B.

The randomness grows with every failure, which is why the method is called **binary exponential backoff**. After K failed attempts, the station picks a whole number **R at random from 0 to 2^K − 1** and waits T_B = R × T_p. Each failure doubles the range of R, so two unlucky stations become less and less likely to pick the same value. The station gives up when K reaches K_max, usually 15, that is, after 15 failed attempts; every flowchart in the module stops at that same point. (CSMA/CD, later in the module, keeps the same R but multiplies it by the frame time T_fr instead; the reason is given there.)

**Step through** (7 steps):
1. A frame is ready. **K**, the number of failed attempts, starts at 0. The station sends at once: pure ALOHA never checks the channel first.
2. It waits the time-out, **2 × T_p**. No ACK comes back, so it assumes a collision destroyed the frame.
3. K becomes 0 + 1 = **1**. Has K reached K_max = 15? No, so it keeps trying.
4. R is picked from 0 to 2^1 − 1 = 1, so **R is 0 or 1**. Say R = 1: it waits T_B = 1 × T_p, then sends again.
5. Second try, still no ACK before the time-out. K becomes **2**, still not above 15.
6. Now R comes from 0 to 2^2 − 1 = 3, so **0, 1, 2 or 3**: the range has doubled from two values to four. Say R = 2: it waits 2 × T_p.
7. Third try. The ACK arrives before the time-out: **success**. Had K reached K_max = 15, the station would have aborted instead.

**Interactive model (described, since it runs only in the app):** Step-through of the pure ALOHA flowchart: send, wait time-out 2Tp, no ACK, K=K+1, abort when K reaches Kmax (15), else R from 0..2^K-1, wait TB=R×Tp, resend; scenario R=1 then R=2 then success.

**Remember:** Time-out = 2 × Tp, the round trip. After K failed attempts the station picks R at random from 0 to 2^K − 1 and waits TB = R × Tp. It gives up when K reaches Kmax, usually 15.

#### Backoff times with real numbers

*Label: Example · Chapter 3, slide 123 of 200 · teaching slide · id `ch3:backoff-times-with-real-numbers`*

The professor's example puts numbers on the backoff rule. Wireless ALOHA stations are at most **600 km** apart, and signals travel at **3 × 10^8 m/s**. Which backoff times T_B are possible when K = 2?

Propagation time: T_p = 600 km ÷ (3 × 10^8 m/s) = (600 × 10^3 m) ÷ (3 × 10^8 m/s) = 2 × 10^−3 s = **2 ms**

Range of R: K = 2, so R runs from 0 to 2^2 − 1 = 3: R ∈ {0, 1, 2, 3}

Backoff times: T_B = R × 2 ms: 0 × 2, 1 × 2, 2 × 2, 3 × 2 = **{0, 2, 4, 6} ms**

Two stations that collided collide again only if they draw the same R: with four equal choices, 1 time in 2^2 = 4, and after the next failure 1 in 8. Backoff says what a station does after a collision. The next question is when a collision can happen at all, and answering it needs a second time measure.

**Interactive model (described, since it runs only in the app):** Backoff model on the slide example: distance slider (default 600 km at 3e8 m/s, Tp = 2 ms) and K slider (default 2); dots show every TB = R x Tp, R in 0..2^K-1 (K=2: 0, 2, 4, 6 ms); "Two stations pick R" draws R for A and B and says whether they collide again (chance 1 in 2^K).

**Remember:** The possible backoff times are 0, Tp, 2Tp, … up to (2^K − 1) × Tp. With Tp = 2 ms and K = 2, they are 0, 2, 4 and 6 ms.

#### Pure ALOHA: the danger window is 2 × T_fr

*Label: Vulnerable time · Chapter 3, slide 124 of 200 · teaching slide · id `ch3:pure-aloha-the-danger-window-is-2-t-fr`*

So when can a frame be hit? Besides the propagation time T_p, the answer needs the **frame transmission time** **T_fr** is how long a station takes to put all the bits of one frame onto the channel: T_fr = frame size in bits ÷ data rate in bits per second. In ALOHA all frames have the same size, so all take the same T_fr.

The **vulnerable time** is the window in which *another* station starting to send would destroy your frame. In the professor's figure your frame B starts at time t and ends at t + T_fr. If A starts anywhere in the T_fr **before** t, A is still sending when B starts: **A's end collides with B's beginning**. If C starts anywhere **during** B, B is still sending when C starts: **B's end collides with C's beginning**. Both windows count, and each lasts T_fr, so in pure ALOHA the vulnerable time is **2 × T_fr**.

In the figure A starts 0.8 T_fr before t and C starts 0.75 T_fr after t, so both collide with B. In general, a frame touches B exactly when its start lies less than T_fr before or after t.

**Interactive model (described, since it runs only in the app):** The slide's pure ALOHA vulnerable-time figure: B fixed from t to t+Tfr, A and C draggable (defaults t-0.8Tfr and t+0.75Tfr, both colliding). A frame hits B when its start is strictly within Tfr of t, so the vulnerable time is 2 x Tfr; captions read "A's end collides with B's beginning" etc.

**Remember:** Tfr = frame bits / data rate. In pure ALOHA the vulnerable time is 2 × Tfr: no other station may start in the Tfr before your frame starts, or in the Tfr while it is being sent.

#### What a collision-free frame needs

*Label: Example · Chapter 3, slide 125 of 200 · teaching slide · id `ch3:what-a-collision-free-frame-needs`*

The professor's example: a pure ALOHA network sends **200-bit** frames on a shared **200-kbps** channel. What has to be true for a frame to get through?

**Interactive model (described, since it runs only in the app):** Window model on a fixed -10..12 ms axis: frame bits slider (default 200), rate buttons (default 200 kbps), pure/slotted. Tfr = bits/rate (default 1 ms); vulnerable time 2Tfr pure (2 ms), Tfr slotted. Pure: no other station may start in the Tfr before or during the frame.

**Worked example.**

Frame time first, with the rate in bits per second: T_fr = 200 bits ÷ 200,000 bits/s = 0.001 s = **1 ms**.

Vulnerable time = 2 × T_fr = 2 × 1 ms = **2 ms**. So **no other station may start in the 1 ms before this frame starts, nor during the 1 ms while it is being sent**.

**Remember:** Always find Tfr first: frame bits / rate, here 200 bits / 200 kbps = 1 ms. The vulnerable time, and the throughput measures that come later, are all built from Tfr.

#### Only start at the beginning of a slot

*Label: Slotted ALOHA · Chapter 3, slide 126 of 200 · teaching slide · id `ch3:only-start-at-the-beginning-of-a-slot`*

Half of pure ALOHA's vulnerable time of 2 × T_fr (2 ms in that example) lies *before* the frame even starts: a frame could be hit by one that began a moment earlier. Slotted ALOHA removes that half. **Time is divided into slots** of length T_fr, and a station may **send only at the start of a slot**. A frame that becomes ready in the middle of a slot waits for the next one.

Think of a metro train that leaves only at fixed times. Nobody can jump on halfway through a departure; trouble comes only when two people pick the **same train**. Likewise, **collisions still happen when two stations pick the same slot**, but a frame can no longer be hit halfway through. After a collision, a slotted station backs off with the same binary exponential backoff as pure ALOHA, and its retry, like every frame, starts at a slot boundary.

The figure is the professor's slotted version of the eight frames. Two of the slots are chosen by two stations each, so those four frames collide; the other four frames sit alone in their slots and survive. That is **4 of 8**, against 2 of 8 for pure ALOHA.

**Interactive model (described, since it runs only in the app):** The slide's slotted ALOHA figure (4 stations, 8 frames, 6 slots) with frames draggable into whole slots; survivors recomputed live. Default: 4 of 8 survive (slot 2 has Stations 2 and 3, slot 3 has Stations 1 and 4).

**Remember:** In slotted ALOHA a station may start only at the beginning of a slot. Two stations that pick the same slot still collide, but a frame can no longer be hit halfway through.

#### Slotted ALOHA: the window shrinks to T_fr

*Label: Vulnerable time · Chapter 3, slide 127 of 200 · teaching slide · id `ch3:slotted-aloha-the-window-shrinks-to-t-fr`*

Your frame B starts at a slot boundary t. Who can still hit it? Nobody can start halfway through B's slot. A, who started in the slot before, finished exactly at t. The only danger is a station like C whose frame became ready during the previous slot, between t − T_fr and t: C must wait for the next boundary, which is t, so C starts together with B and the two collide.

So the slotted ALOHA vulnerable time is **T_fr, half of pure ALOHA's 2 × T_fr**. In the figure C's frame becomes ready 0.5 T_fr before t, so it lands in B's slot. In general, a frame that becomes ready anywhere in the T_fr before t collides with B; one ready earlier goes into the slot before.

**Interactive model (described, since it runs only in the app):** The slide's slotted ALOHA vulnerable-time figure: A in the slot before t, B in the slot from t; slider/drag for when C's frame becomes ready (default t-0.5Tfr). C starts at the next slot boundary; ready in (t-Tfr, t] means it lands in B's slot and B collides with C. Vulnerable time Tfr.

**Worked example.**

Because a frame fills exactly one slot, **a slot delivers a frame only when exactly one station sends in it**. Suppose only two stations are active, and in each slot A sends with probability 0.5 and B, independently, with probability 0.1.

A's frame gets through when A sends and B stays silent: 0.5 × (1 − 0.1) = 0.5 × 0.9 = **0.45**. B's frame gets through when B sends and A stays silent: 0.1 × (1 − 0.5) = 0.1 × 0.5 = **0.05**. The two cases never happen in the same slot, so they add: the slot carries a frame 0.45 + 0.05 = **0.5** of the time. That count, successful frames per slot, is the throughput that the rest of the ALOHA story measures.

**Remember:** The slotted ALOHA vulnerable time is Tfr, half of the pure ALOHA window of 2 × Tfr. A slot succeeds only when exactly one station sends in it.

#### Vulnerable time, pure and slotted

*Label: Class activity D1 · Chapter 3, slide 128 of 200 · teaching slide · id `ch3:vulnerable-time-of-1000-bit-frames`*

**Class activity D1.**

Stations in an ALOHA network send frames of **1000 bits** at **1 Mbps**. What is the vulnerable time for this network with pure ALOHA, and with slotted ALOHA?

Both answers grow from one number, the frame time T_fr, so it comes first. 1 Mbps is 1,000,000 bits per second.

**On the board:**

Frame time: T_fr = 1000 bits ÷ 1,000,000 bits/s = 0.001 s = **1 ms**

Pure ALOHA: 2 × T_fr = 2 × 1 ms = **2 ms**

Slotted ALOHA: T_fr = **1 ms**, half of the pure window

A common slip is to halve once more and give 0.5 ms for slotted ALOHA. Slots halve the **pure** window of 2 × T_fr; the slotted window is T_fr itself.

**Remember:** Find Tfr = frame bits / data rate first. Pure ALOHA's vulnerable time is 2 × Tfr; slotted ALOHA's is Tfr.

#### Quick check: vulnerable time

*Chapter 3, slide 129 of 200 · quick check · id `ch3:check-vulnerable-time-2c5a`*

**Question:** A **slotted** ALOHA network sends 500-bit frames at 250 kbps. What is the vulnerable time?

- **A.** 1 ms
- **B.** 2 ms  (correct)
- **C.** 4 ms
- **D.** 0.5 ms

**Answer:** B. 2 ms

**Why:** T_fr = 500 / 250,000 = **2 ms**. Slotted ALOHA's vulnerable time is exactly T_fr, so **2 ms**.

**Why not the others:**
- A: That halves T_fr. Slotted ALOHA's window **is** T_fr; it's half of the pure window, not half of T_fr.
- C: 4 ms = 2 × T_fr, the **pure** ALOHA answer.
- D: 0.5 ms is 250/500, the division upside down.

**Hint:** Find T_fr = bits / rate first. Then which multiple of it is slotted?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 14*

#### How much of the channel does useful work

*Label: Throughput · Chapter 3, slide 130 of 200 · teaching slide · id `ch3:how-much-of-the-channel-does-useful-work`*

The vulnerable time says when a frame is at risk. The next question is how much of the channel's time ends up carrying frames that survive. Two numbers describe it, both counted per frame time T_fr:

G, offered load: average number of frames the stations **try** to send per T_fr, new frames and retransmissions together

S, throughput: average number of frames per T_fr that **get through**

At most one frame fits in one T_fr, so S is also the fraction of the channel's capacity doing useful work: S = 0.184 means 18.4% of the channel. G can be larger than 1; S never can.

Pure ALOHA: S = G × e^(−2G)

Slotted ALOHA: S = G × e^(−G)

Each formula has a best load. With too few attempts the channel sits idle; with too many, almost everything collides. Pure ALOHA peaks at G = ½: S = ½ × e^−1 = 0.5 × 0.368 = **0.184 at G = ½**. Slotted ALOHA peaks at G = 1: S = 1 × e^−1 = **0.368 at G = 1**. The curves below show both shapes; in both, S rises, peaks and falls as G grows. The reason for the formulas follows, with a check on random traffic.

**Interactive model (described, since it runs only in the app):** Plot of S = G e^-2G (pure) and S = G e^-G (slotted) with a G slider; peaks 0.184 at G=1/2 and 0.368 at G=1.

**Remember:** Pure ALOHA throughput is S = G·e^(−2G), which peaks at 0.184 when G = ½. Slotted ALOHA throughput is S = G·e^(−G), which peaks at 0.368 when G = 1.

#### Watch the formula come true

*Label: ALOHA lab · Chapter 3, slide 131 of 200 · teaching slide · id `ch3:watch-the-formula-come-true`*

Where do the two formulas come from? Each survivor is a frame that nobody else hit during its vulnerable time.

**Why S = G × e^(−2G).**

A pure ALOHA frame survives only if no other frame starts in its vulnerable time of 2 × T_fr. With G starts per T_fr on average, 2G starts are expected in a window of 2 × T_fr, and probability theory gives the chance that none at all happens as e^(−2G) (the module uses this result without proving it). So of the G frames offered per T_fr, a fraction e^(−2G) survives: **S = G × e^(−2G)**. Slotted ALOHA's window is only T_fr, in which G starts are expected, so **S = G × e^(−G)**.

That probability result is taken on trust, so the figure checks it by brute force. It sends frames at random moments, with an average of G frames per T_fr, colours the frames that collide red and the survivors green, and counts the survivors.

Each version runs at its best load: pure ALOHA at G = ½ and slotted ALOHA at G = 1. Each panel draws a 20-frame-time stretch of traffic, where luck decides a lot; beside it is the measured S over 3000 frame times, where luck evens out and the count lands on the formula's 0.184 and 0.368. So S is nothing more mysterious than **the share of frame times that carry a surviving frame**.

**Interactive model (described, since it runs only in the app):** Static figure, two small multiples, no controls: a seeded random-traffic sample over 20 frame times for pure ALOHA at G = 1/2 and slotted ALOHA at G = 1 (green frames get through, red collide), with the measured S over 3000 frame times next to the formula: pure G e^-2G = 0.184, slotted G e^-G = 0.368 (the peaks). Point: random traffic lands on the formula.

#### Pure ALOHA throughput in frames per second

*Label: Example · Chapter 3, slide 132 of 200 · teaching slide · id `ch3:pure-aloha-throughput-in-frames-per-second`*

The professor turns S into frames on the 200-bit, 200-kbps channel from before, where T_fr = 1 ms. A 1-ms frame time means the channel could carry at most 1 ÷ 0.001 s = 1000 frames per second. How many frames survive when the stations offer 1000, 500 or 250 frames per second?

Three steps for each load. **G** = frames offered per second × T_fr, because G counts frames per frame time. **S** = G × e^(−2G). **Frames that survive** = S × frames offered.

**On the board:**

| Frames/s offered | G = offered × 0.001 s | S = G × e^(−2G) | Frames that survive = S × offered |
|---|---|---|---|
| 1000 | 1000 × 0.001 = 1 | 1 × e^−2 = 0.135 | 0.135 × 1000 = 135 |
| **500** | **500 × 0.001 = ½** | **½ × e^−1 = 0.184** | **0.184 × 500 = 92** |
| 250 | 250 × 0.001 = ¼ | ¼ × e^(−½) = 0.25 × 0.607 = 0.152 | 0.152 × 250 = 38 |

**Interactive model (described, since it runs only in the app):** Model under the slide table: offered frames/s slider (default 500) on the 200-bit, 200-kbps channel (Tfr 1 ms): G = offered x 1 ms, S = G e^-2G, survivors = S x offered (slide method: 1000 gives 135, 500 gives 92, 250 gives 38); 10x10 grid shows round(100 S) survivors per 100 offered and the matching table row highlights.

**Worked example.**

The middle row is pure ALOHA's best load: S reaches its peak of **0.184**, and the table gives 92 surviving frames.

**Which rule answers which question.**

**"The stations offer N frames per second; how many survive?"** (the tables on these slides): survivors = S × N. This is the rule the professor and the textbook use, and the one to write.

**"What is the maximum number of frames per second the channel can deliver?"** (class activity D3): S_max × capacity, where the capacity is the number of frames that fit in one second, 1 ÷ T_fr.

Keep each rule to its own question type: they are two conventions, and they give different numbers for the same channel.

**Remember:** G = offered frames per second × Tfr. Frames that survive = S × frames offered (the professor's table). Maximum frames per second = Smax × capacity in frames per second.

#### Changing the load

*Label: Class activity D2 · Chapter 3, slide 133 of 200 · teaching slide · id `ch3:moving-the-load-away-from-one-half`*

**Class activity D2.**

A pure ALOHA network runs at **G = ½**. What happens to the throughput if G rises to **1**? If it falls to **¼**?

A. Rises in both cases B. Falls in both cases C. Rises, then falls D. Falls, then rises

Put each load into S = G × e^(−2G) and compare:

**On the board:**

G = ½ (now): S = ½ × e^−1 = 0.5 × 0.368 = **0.184**, the maximum

G = 1: S = 1 × e^−2 = **0.135**: too many frames, more collisions

G = ¼: S = ¼ × e^(−½) = 0.25 × 0.607 = **0.152**: too few frames, the channel sits idle

**Worked example.**

Both new values are below 0.184, so the answer is **B, the throughput falls in both cases**. It is tempting to think that more offered load always means more throughput. It does not: G = ½ is already pure ALOHA's peak, so moving G away from it in either direction lowers S, for two different reasons.

**Remember:** At G = ½ pure ALOHA is at its peak (0.184). Raising G to 1 gives 0.135 (collisions); lowering it to ¼ gives 0.152 (idle channel).

#### Same channel, two versions

*Label: Pure versus slotted · Chapter 3, slide 134 of 200 · teaching slide · id `ch3:same-channel-two-versions`*

The professor puts pure and slotted ALOHA side by side on the same 200-bit, 200-kbps channel. The pure columns are the ones just worked out. The slotted columns use S = G × e^(−G): at G = 1, 1 × e^−1 = 0.368 and 0.368 × 1000 = 368; at G = ½, 0.5 × e^(−½) = 0.5 × 0.607 = 0.303 and 0.303 × 500 = 151.6, which the table prints as 151; at G = ¼, 0.25 × e^(−¼) = 0.25 × 0.779 = 0.195 and 0.195 × 250 = 48.7, printed as 49.

**On the board:**

| Frames/s | G | Pure S | Pure survive | Slotted S | Slotted survive |
|---|---|---|---|---|---|
| 1000 | 1 | 0.135 | 135 | **0.368** | **368** |
| 500 | ½ | **0.184** | **92** | 0.303 | 151 |
| 250 | ¼ | 0.152 | 38 | 0.195 | 49 |

|   | Vulnerable time | Max throughput |
|---|---|---|
| **Pure ALOHA** | 2 × T_fr | 18.4% at G = ½ |
| **Slotted ALOHA** | T_fr | 36.8% at G = 1 |

**Interactive model (described, since it runs only in the app):** Same offered-load model with pure and slotted side by side: slotted S = G e^-G; slide rows 1000: 0.368/368, 500: 0.303/151 (exactly 151.6), 250: 0.195/49; pure 135/92/38.

**Worked example.**

Slotted ALOHA wins in every row, and the gap widens as the load rises: 49 against 38 at 250 frames per second, 151 against 92 at 500, 368 against 135 at 1000. The peaks show why. Halving the vulnerable time turns pure ALOHA's best, ½ × e^−1, into slotted ALOHA's best, 1 × e^−1: **exactly twice as much**, 0.184 becoming 0.368.

**Remember:** Halving the vulnerable time doubles the best throughput: 18.4% becomes 36.8%.

#### How many frames get through?

*Label: Class activity D3 · Chapter 3, slide 135 of 200 · teaching slide · id `ch3:most-frames-a-10-mbps-channel-delivers`*

**Class activity D3.**

A pure ALOHA network has a data rate of **10 Mbps**. What is the maximum number of **1000-bit** frames per second it can deliver successfully? What if it were slotted ALOHA?

The question asks for a **maximum**, so it uses the second rule for frames per second: S_max × the channel's capacity. The capacity comes first.

**On the board:**

Frame time: T_fr = 1000 bits ÷ 10,000,000 bits/s = 0.0001 s = **100 µs**

Capacity: 1 ÷ 0.0001 s = **10,000 frames/s** fit on the channel

Pure ALOHA: S_max = 0.184: 0.184 × 10,000 = **1840 frames/s**

Slotted ALOHA: S_max = 0.368: 0.368 × 10,000 = **3680 frames/s**

**Worked example.**

10,000 frames per second is what the channel could carry if the stations took perfect turns; random access delivers at most 18.4% or 36.8% of it. That ceiling is the price of sending blind, and it is the weakness the next protocol attacks.

**Remember:** Maximum successful frames per second = Smax × capacity: 0.184 × 10,000 = 1840 for pure ALOHA and 0.368 × 10,000 = 3680 for slotted ALOHA on a 10-Mbps channel with 1000-bit frames.

#### Quick check: ALOHA throughput

*Chapter 3, slide 136 of 200 · quick check · id `ch3:check-aloha-throughput-02dc`*

**Question:** Slotted ALOHA reaches its **maximum** throughput when G is:

- **A.** ½
- **B.** 1  (correct)
- **C.** 2
- **D.** 0.368

**Answer:** B. 1

**Why:** S = G·e^(−G) peaks at **G = 1**, one attempt per slot on average, giving S = e^−1 = 0.368.

**Why not the others:**
- A: G = ½ is where **pure** ALOHA peaks.
- C: At G = 2 there are too many collisions: S = 2e^−2 ≈ 0.27.
- D: 0.368 is the maximum **S**, not the G that produces it.

**Hint:** One frame per slot on average sounds about right, doesn't it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17*

#### Listen before you talk

*Label: CSMA · Chapter 3, slide 137 of 200 · teaching slide · id `ch3:listen-before-you-talk`*

Both ALOHA versions send blind: a station transmits without checking whether the channel is in use, and at best 36.8% of the channel carries surviving frames. **CSMA** (carrier sense multiple access) fixes the obvious part: **listen to the medium before sending**, and do not start while someone else is talking. It is called "sense before transmit" or "listen before talk", which is what people do on a group call.

Listening reduces collisions, but it **cannot eliminate them**, because of **propagation delay**: a station may sense the channel idle only because the first bit from another station has not reached it yet.

The figure puts numbers on it. B starts a 10-µs frame at time 0, and C sits T_p = 5 µs away. Consider the moment C wants to send. Before 5 µs, B's first bit has not arrived, so C hears silence, sends, and collides. From 5 to 15 µs, C hears B and waits. After 15 µs, B's last bit (sent at 10 µs, arriving 5 µs later) has passed, and C sends safely. Under ALOHA, which never listens, C would collide at any moment before 15 µs; the figure can draw both protocols.

**Interactive model (described, since it runs only in the app):** Model: B starts a 10 us frame at 0, C is Tp = 5 us away; slider for when C wants to send (default 2 us) and CSMA/ALOHA toggle. CSMA: before 5 us C hears idle and collides, 5 to 15 us it hears busy and waits, after 15 us it sends safely. ALOHA: collides anywhere before 15 us.

**Remember:** CSMA listens to the medium before sending. It can still collide, because another station's first bit may not have reached it yet (propagation delay).

#### Two stations, both sure the line is free

*Label: Why CSMA still collides · Chapter 3, slide 138 of 200 · teaching slide · id `ch3:two-stations-both-sure-the-line-is-free`*

The professor shows the hole with a **space-time diagram**, the picture the rest of the module uses. Stations sit along the top, at their places on the cable. Time runs **down** the page. A signal leaves a station and spreads both ways along the cable, so its leading edge is a slanted line: the farther a point is from the sender, the later the signal reaches it.

**Step through** (4 steps):
1. **t_1:** B senses the channel, finds it idle, and starts sending. Its first bit spreads out in both directions.
2. **t_2:** C senses the channel. B's first bit is still on its way and has not reached C, so C hears **idle** and starts sending too.
3. The two signals meet on the cable: **collision**. Every point past the meeting carries both signals added together, so **both frames are destroyed**.
4. Plain CSMA has no rule for what happens next. Both stations keep sending their whole frames into a channel that already carries garbage. CSMA/CD, later in the module, stops that waste.

**Interactive model (described, since it runs only in the app):** Step-through space-time diagram: B senses idle and sends at t1, C senses idle at t2 before B's bit arrives, signals collide, plain CSMA keeps sending.

**Remember:** A station senses idle until the other station's first bit physically arrives, so two stations can both start on a channel they each believe is free.

#### CSMA: the danger window is T_p

*Label: Vulnerable time · Chapter 3, slide 139 of 200 · teaching slide · id `ch3:csma-the-danger-window-is-t-p`*

When A starts sending, its first bit needs time to spread along the cable. Every station it has not reached yet still senses idle and might start. Once the first bit reaches the far end, **every station hears A** and holds off.

So the CSMA vulnerable time is the time the first bit needs to cross the whole medium: **T_p, the maximum propagation time**. In the figure, B sits a quarter of the way along the cable, C at 0.6 of the way, and D at the far end; each turns busy when A's first bit reaches it, B at 0.25 T_p, C at 0.6 T_p and D at T_p.

Compare the ALOHA windows, 2 × T_fr and T_fr: they were measured in frame times. The CSMA window is a propagation time, usually much shorter than a frame time on a LAN.

**Interactive model (described, since it runs only in the app):** Slider of time since A started (in Tp units); stations B (0.25), C (0.6), D (1.0) turn busy when A's first bit reaches them; vulnerable time is Tp.

**Remember:** CSMA vulnerable time = Tp, the maximum propagation time: after it, every station hears the sender.

#### Follow one frame down the wire

*Label: Class activity D4 · Chapter 3, slide 140 of 200 · teaching slide · id `ch3:follow-one-frame-down-the-wire`*

**Class activity D4.**

Propagation delay **T_p = 5 µs**; frame transmission time **T_fr = 10 µs**. The first bit reaches the destination after ____ µs. The last bit arrives ____ µs after the first bit. The medium carries part of this frame for ____ µs in total.

Follow the two ends of the frame; the sender starts at 0. The second blank counts **from the first bit**, not from the start.

**On the board:**

First bit: leaves at 0, travels T_p: arrives at **5 µs**

Last bit: leaves at T_fr = 10 µs, arrives at 10 + 5 = 15 µs: 15 − 5 = **10 µs after the first bit**

Medium in use: first bit out (0) to last bit in (15): T_fr + T_p = **15 µs**

The textbook calls the 15 µs the time the frame is "vulnerable to collision": some part of it is on the medium and could be hit. That differs from the CSMA vulnerable time T_p, the window in which another station can still **start** without having heard the frame.

**Interactive model (described, since it runs only in the app):** D4 figure on the activity's own values, Tp = 5 us and Tfr = 10 us (no sliders): Play and a time scrubber only; the frame stretches along the cable. First bit arrives at Tp = 5, last bit Tfr = 10 after the first (at 15), medium busy Tfr + Tp = 15 us. Other values: DL.frame_follow.

**Remember:** First bit arrives after Tp. Last bit arrives Tfr after the first. The medium carries the frame for Tfr + Tp.

#### Quick check: CSMA

*Chapter 3, slide 141 of 200 · quick check · id `ch3:check-csma-b74c`*

**Question:** Why can CSMA **not** eliminate collisions?

- **A.** Stations stop sensing once they start sending
- **B.** A station may sense idle because another station's first bit hasn't reached it yet  (correct)
- **C.** Frames are longer than the propagation time
- **D.** CSMA has no acknowledgments

**Answer:** B. A station may sense idle because another station's first bit hasn't reached it yet

**Why:** Carrier sense only tells a station what has **already arrived**. Within T_p of someone starting, a far station still hears silence. That's propagation delay.

**Why not the others:**
- A: Plain CSMA stations do stop sensing once they send, but that explains why collisions are **wasteful**, not why they happen.
- C: Long frames don't cause collisions; the delay before the first bit arrives does.
- D: An ACK only tells the sender whether its frame arrived. It has nothing to do with whether two frames collide.

**Hint:** What does a station hear in the microseconds before another station's signal reaches it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 25*

#### The channel is busy. Now what?

*Label: Persistence methods · Chapter 3, slide 142 of 200 · teaching slide · id `ch3:the-channel-is-busy-now-what`*

Carrier sense tells a station whether the channel is busy. It does not say what to do with that answer, and it raises two new questions: what should a station do while the channel is **busy**, and what should it do the moment the channel turns **idle**? The three answers are the **persistence methods**.

Picture three people waiting outside a meeting room. The **1-persistent** one stands with a hand on the handle and walks in the instant the door opens. The **nonpersistent** one goes away for a random amount of time and checks again later. The **p-persistent** one waits at the door too, but when it opens, **flips a weighted coin**: goes in with probability p, otherwise waits a moment and looks again.

**On the board:**

*Figure (drawn diagram). Labels: a. 1-persistent; busy; transmit at once; continuously sense; b. Nonpersistent; sense; wait; wait (random); idle: transmit; idle, wasted; c. p-persistent; R > p:; wait a slot; R ≤ p: transmit; slot boundaries.*

**Remember:** A 1-persistent station sends the instant the channel goes idle. A nonpersistent station that finds it busy waits a random time and senses again. A p-persistent station that finds it idle sends with probability p, otherwise it waits one slot and senses again.

#### The three rules, step by step

*Label: Persistence methods · Chapter 3, slide 143 of 200 · teaching slide · id `ch3:the-three-rules-step-by-step`*

Each persistence method is a small loop that the station repeats until it sends. In these loops a **slot** is a short wait as long as the maximum propagation time T_p, the time a signal needs to cross the network.

**Three different slots.** In slotted ALOHA a slot is one frame time, T_fr. In p-persistent CSMA a slot is one propagation time, T_p. In CSMA/CA, at the end of the module, a contention-window slot is a fixed short time set by the wireless standard. The word is the same; the length depends on the protocol.

**On the board:**

**1-persistent.**

**Busy:** keep sensing, continuously.

**Idle:** send **at once** (with probability 1).

**Nonpersistent.**

**Busy:** wait a **random** time, then sense again.

**Idle:** send at once.

**p-persistent.**

**Busy:** keep sensing.

**Idle:** pick a random number R between 0 and 1. If R ≤ p, send. Otherwise wait **one slot** and sense again.

**Busy in that next slot:** back off **as if a collision had occurred**: add 1 to K and wait a binary exponential backoff, R × the backoff unit with R from 0 to 2^K − 1, before starting over. In CSMA/CD, the protocol these methods are used in, that unit is T_fr.

**Worked example.**

With p = 0.2, a station that finds the channel idle sends in that slot only 20% of the time; the other 80% of the time it waits one slot and looks again. If five stations are waiting when the channel goes idle, on average 5 × 0.2 = **1** of them sends in the first slot, instead of all five at once, as under 1-persistent.

**Remember:** Only nonpersistent waits a random time when the channel is busy. Only p-persistent hesitates when the channel is idle.

#### Which method when

*Label: Comparing · Chapter 3, slide 144 of 200 · teaching slide · id `ch3:which-method-when`*

Each method buys something and pays for it. **1-persistent** never leaves the channel idle when someone has a frame, but whenever two stations were waiting, both pounce the moment the channel frees up and collide. **Nonpersistent** rarely collides, because the waiting stations come back at scattered random times, but the medium sits idle while they are away. **p-persistent combines the advantages of the other two**: by sending with probability p, it spreads the waiting stations out without leaving the channel idle for long.

**On the board:**

| Method | Channel busy | Channel idle | Collision chance | Efficiency |
|---|---|---|---|---|
| **1-persistent** | Keep sensing | Send at once | Highest | High, used by Ethernet |
| **Nonpersistent** | Wait random time, sense again | Send at once | Low | Lower: medium left idle |
| **p-persistent** | Wait for the next slot | Send with probability p | Reduced | Good, best of both |

The slide's table says "wait for the next slot" for p-persistent when the channel is busy. The flow diagram and the textbook keep sensing instead; the one-slot wait comes only after an idle slot that the station did not take (R > p). In a written answer give the flow-diagram version: while busy, keep sensing; when idle, send with probability p, otherwise wait one slot and sense again.

**Interactive model (described, since it runs only in the app):** Static figure: the professor's comparison table from slide 31 (Method, Channel busy, Channel idle, Collision chance, Efficiency) for 1-persistent (keep sensing; send at once; highest; high, used by Ethernet), nonpersistent (wait random time, sense again; send at once; low; lower, medium left idle) and p-persistent (wait for the next slot; send with probability p; reduced; good, best of both), the p-persistent row marked. Caption: p-persistent combines the advantages of the other two. No controls. DL.p_persistent computes collision chances for given n and p.

**Remember:** 1-persistent never leaves the channel idle but has the most collisions. Nonpersistent has the fewest collisions but leaves the channel idle the most. p-persistent sits in between and combines the advantages of both.

#### Who wins as the load grows

*Label: Throughput comparison · Chapter 3, slide 145 of 200 · teaching slide · id `ch3:who-wins-as-the-load-grows`*

The professor's chart puts every protocol so far on one graph of throughput S against offered load G. The two ALOHA curves are the ones already computed, peaking at 0.184 and 0.368. The CSMA curves sit far higher, because carrier sense stops most collisions before they start.

The CSMA curves have no formula in this module; their values are read off the chart. Read the shapes from left to right. The methods that pounce, 1-persistent (best about 0.54 near G = 1) and 0.5-persistent (best about 0.70 near G = 1.5), **fall** under heavy load, because more stations pounce at once. 0.1-persistent lasts longer, peaking near 0.9 around G = 2.5, but it too drops, to about 0.67 at G = 9. Only the two most cautious methods are still at or near their best at G = 9: nonpersistent around 0.9, and 0.01-persistent around 0.99, flat from G = 3 onwards. Caution costs a little at light load and **pays off under heavy load**.

Every one of these curves still assumes that a frame which collides is sent to its end. The next protocol stops that waste.

**Interactive model (described, since it runs only in the app):** The slide's throughput comparison chart with a G slider (0..9, default 1) and a ranked list at that G. ALOHA exact (pure 0.184 at G=1/2, slotted 0.368 at G=1); CSMA curves traced from the slide figure, about +/-0.02: 1-persistent peaks ~0.54 near G=1, 0.5-persistent ~0.70 at 1.5, 0.1-persistent ~0.91 at 2.5 and ~0.67 at 9, nonpersistent ~0.90 at 9, 0.01-persistent ~0.99 from G=3.

**Remember:** Under heavy load the cautious methods, nonpersistent and 0.01-persistent, keep the highest throughput. Pure ALOHA has the lowest throughput at every load.

#### Quick check: persistence

*Chapter 3, slide 146 of 200 · quick check · id `ch3:check-persistence-25f5`*

**Question:** A station uses p-persistent CSMA with p = 0.3 and finds the channel **idle**. What does it do?

- **A.** Sends immediately
- **B.** Sends with probability 0.3; otherwise waits one slot and senses again  (correct)
- **C.** Waits a random time, then senses again
- **D.** Keeps sensing until the channel becomes busy

**Answer:** B. Sends with probability 0.3; otherwise waits one slot and senses again

**Why:** That's the p-persistent rule for an idle channel: send with probability **p**, otherwise wait **one slot** and check again.

**Why not the others:**
- A: That's 1-persistent (and nonpersistent) on an idle channel.
- C: That's what nonpersistent does when the channel is **busy**.
- D: Nobody waits for a busy channel. Sensing is for finding it idle.

**Hint:** p is a probability. Does the station use it when the channel is busy, or when it is idle?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 29*

#### Keep listening while you send

*Label: CSMA/CD · Chapter 3, slide 147 of 200 · teaching slide · id `ch3:keep-listening-while-you-send`*

Plain CSMA says nothing about what to do **after** a collision, so both stations keep sending frames that are already destroyed. **CSMA/CD** (carrier sense multiple access with collision detection) adds one rule: **keep monitoring the medium while you send**.

People in a group conversation do the same. They keep listening while they speak, and if someone else starts at the same moment, they stop mid-sentence, say sorry, wait a moment and try again. In CSMA/CD terms: if no collision is detected, the transmission is complete. If a collision is detected, the station **stops**, sends a short **jamming signal** so that every station learns of the collision, **backs off** a random time, and resends.

For this to work, **transmitting and receiving are continuous and simultaneous**: the station hears the medium during every bit it sends.

**Remember:** In CSMA/CD a station keeps listening while it sends. If it detects a collision, it stops, sends a jamming signal, backs off, and resends.

#### Who finds out, and when

*Label: Collision of the first bits · Chapter 3, slide 148 of 200 · teaching slide · id `ch3:who-finds-out-and-when`*

When exactly does each station find out? A station **detects** a collision the moment the other station's **first bit** reaches it, because from then on it hears a signal that is not its own. The professor's figure marks four moments, t_1 to t_4; the steps below give them numbers. A and C are T_p = **15 µs** apart; A starts at t_1 = 0 and C at t_2 = 10 µs.

**Step through** (4 steps):
1. **t_1 = 0:** A senses idle and starts. Its first bit heads toward C and will arrive at 0 + 15 = 15 µs.
2. **t_2 = 10 µs:** C senses idle, because A's first bit only reaches C at 15 µs. C starts sending.
3. **t_3 = t_1 + T_p = 0 + 15 = 15 µs:** A's first bit reaches C. C hears a signal that is not its own, **detects the collision and aborts**. C sent for t_3 − t_2 = 15 − 10 = **5 µs**.
4. **t_4 = t_2 + T_p = 10 + 15 = 25 µs:** C's first bit reaches A. A detects and aborts. A sent for t_4 − t_1 = 25 − 0 = **25 µs**. Each sender learns at **the moment the other's first bit arrives**.

**Interactive model (described, since it runs only in the app):** Step-through: A and C Tp=15 µs apart, A starts 0, C at 10; C detects at 15 and aborts (sent 5 µs), A detects at 25 and aborts (sent 25 µs).

**Remember:** Each station detects the collision when the other station's first bit reaches it. C detects at t3 = t1 + Tp (15 µs), and A detects at t4 = t2 + Tp (25 µs).

#### Collision detection cuts the waste short

*Label: Collision and abortion · Chapter 3, slide 149 of 200 · teaching slide · id `ch3:collision-detection-cuts-the-waste-short`*

What does the early stop buy? Take the same two stations with 60-µs frames. Without collision detection both send their whole frames after the collision: C's frame runs from 10 to 70 µs, and its last bit reaches A at 70 + 15 = 85 µs, so the cable carries dead signal until **85 µs**. With CSMA/CD, C stops at 15 µs and A at 25 µs, so only **part of A's frame** and **part of C's frame** ever go out. A's last bit reaches C at 25 + 15 = 40 µs, and the cable is clear by **40 µs**, less than half the time.

The figure draws both cases. The shaded bands are the time the cable spends carrying each frame; with collision detection **the dead frames are cut short** and the channel is free again much sooner.

**Interactive model (described, since it runs only in the app):** Toggle collision detection on the same A/C collision: with CD the channel clears by about 40 µs, without CD dead signal lasts until 85 µs.

**Remember:** With CD, each station stops the moment it detects, so a collision wastes much less channel time: here 40 µs instead of 85 µs.

#### Quick check: CSMA/CD

*Chapter 3, slide 150 of 200 · quick check · id `ch3:check-csma-cd-2701`*

**Question:** In CSMA/CD, how does station A learn that its frame collided?

- **A.** No acknowledgment arrives before the time-out
- **B.** It senses another signal on the medium while it is still transmitting  (correct)
- **C.** The receiver sends back a negative acknowledgment
- **D.** It checks the medium once after it finishes sending

**Answer:** B. It senses another signal on the medium while it is still transmitting

**Why:** CSMA/CD transmits and receives **at the same time**. A detects the collision when it hears a foreign signal (energy) **while still sending**.

**Why not the others:**
- A: That's how **ALOHA** finds out. CSMA/CD needs no ACK to detect a collision.
- C: No NAK is involved. The receiver gets garbage and does nothing.
- D: After it finishes, it has stopped listening for collisions. That's exactly why the frame must be long enough.

**Hint:** The D in CSMA/CD is detection. When is the sending station listening for a collision?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 33*

#### Picture the frame as a snake on the wire

*Label: Bits on the cable · Chapter 3, slide 151 of 200 · teaching slide · id `ch3:picture-the-frame-as-a-snake-on-the-wire`*

CSMA/CD's detection rule hides a catch: a station hears a collision only while it is still sending. Whether it is still sending depends on how long a frame is compared with the cable, so before facing the catch, a picture makes that comparison easy. Bits do not jump from end to end; they travel along the cable at the propagation speed V, one behind another. At a data rate of R bits per second, each bit takes 1/R seconds to send, and in that time the bit before it moves V/R meters along the cable. So a frame on the wire is a "snake" of bits, each V/R meters long. The textbook uses three quantities for the picture:

Bits per meter: n_(b/m) = R ÷ V

Bit length of the medium: L_b = L_m × R ÷ V, the bits a cable L_m meters long holds at once

Frames in the medium: a = T_p ÷ T_fr = L_b ÷ F_b, for a frame of F_b bits

**Why the two forms of a agree.**

T_p = L_m ÷ V and T_fr = F_b ÷ R. Dividing, T_p ÷ T_fr = (L_m ÷ V) ÷ (F_b ÷ R) = (L_m × R ÷ V) ÷ F_b, and L_m × R ÷ V is L_b. So a is one ratio measured twice: once in time, once in bits.

**Interactive model (described, since it runs only in the app):** Bits-on-the-cable calculator (bits per meter = R/V, cable bit length, frame length in meters vs round trip). Example values: 100 Mbps gives 0.5 bit per meter, 200 m holds 100 bits; 1 Gbps on 50 m holds 250 bits.

**Worked example.**

At **100 Mbps** with V = 2 × 10^8 m/s: n_(b/m) = 10^8 ÷ (2 × 10^8) = **0.5 bit per meter**, so each bit is 2 m long. A **200 m** cable holds L_b = 200 × 0.5 = **100 bits**. Checked through time: T_p = 200 ÷ (2 × 10^8) = 1 µs, and 1 µs at 100 Mbps is 100 bits.

**Remember:** Each meter of cable holds R / V bits, so a cable Lm meters long holds Lb = Lm × R / V bits. a = Tp / Tfr = Lb / Fb. At 100 Mbps, a 200 m cable holds 100 bits.

#### T_fr ≥ 2 × T_p: where Ethernet's 64 bytes come from

*Label: Minimum frame size · Chapter 3, slide 152 of 200 · teaching slide · id `ch3:t-fr-2-t-p-where-ethernets-64-bytes-come`*

Now the catch itself. A CSMA/CD station detects a collision only **while it is still transmitting**. Once its last bit, the tail of the snake, is out, it stops listening and assumes success. So the sender must still be sending when the news of a collision gets back to it.

How long can the news take? If the frames meet at a point the sender's signal reaches t seconds after it starts, the other station's signal needs another t to travel back from that point, so the sender hears the collision 2t after it started. The worst case is a collision at the far end. A starts; B, at the far end, starts just before A's first bit arrives, almost T_p later; the collision happens right next to B; and B's signal then needs another T_p to travel back to A. A hears it almost **2 × T_p** after it started, so:

Rule: **T_fr ≥ 2 × T_p**, and so the minimum frame = 2 × T_p × data rate

A frame that only outlasts one T_p is not enough: that is the time for A's own first bit to reach B, and the news still has to come back. In the snake picture, the frame must be at least twice as long as the cable's bit length.

**Interactive model (described, since it runs only in the app):** Minimum frame model: rate buttons (default 10 Mbps), max Tp slider (default 25.6 us), frame size slider (default 64 bytes). Bars compare the round trip 2Tp (51.2 us) with Tfr = F/R; Fmin = 2 x Tp x R = 512 bits = 64 bytes; a smaller frame shows the red gap where A has stopped listening.

**Worked example.**

Standard Ethernet: **10 Mbps**, maximum T_p = **25.6 µs**.

T_fr = 2 × 25.6 µs = **51.2 µs**. Bits = 10,000,000 bits/s × 0.0000512 s = **512 bits**, and 512 ÷ 8 = **64 bytes**.

That is exactly Ethernet's minimum frame of 64 bytes in Chapter 4. It is not an arbitrary number: it is the round trip of the longest allowed network, counted in bits.

**Remember:** A frame must last at least one round trip, Tfr ≥ 2 × Tp, so the sender is still sending when news of a collision returns. The minimum frame is 2 × Tp × rate, which for 10 Mbps Ethernet is 512 bits = 64 bytes.

#### Can every collision be detected?

*Label: Class activity D5 · Chapter 3, slide 153 of 200 · teaching slide · id `ch3:can-every-collision-be-detected`*

**Class activity D5.**

a. T_p = **3 µs** and T_fr = **5 µs** in a CSMA/CD network. Can a collision always be detected?

b. A 10-Mbps CSMA/CD network needs a minimum frame of **512 bits**. Keeping the network size fixed, what is the minimum frame at 100 Mbps, 1 Gbps and 10 Gbps?

**a. Compare the frame with the round trip**

The rule needs T_fr ≥ 2 × T_p = 2 × 3 = **6 µs**, but the frame lasts only 5 µs. So **no**: if the other station starts just before 3 µs at the far end, its first bit reaches the sender just before 6 µs, and the sender stopped listening at 5 µs. A collision near the sender is still detected; one near the far end is not.

**b. Same network, same round trip**

A fixed network size means a fixed T_p, so the frame must still last as long as 512 bits last at 10 Mbps: 512 ÷ 10,000,000 = 0.0000512 s = **51.2 µs**. A faster link fits more bits into the same 51.2 µs:

**On the board:**

| Rate | Bits per second | Working | Minimum frame |
|---|---|---|---|
| 10 Mbps | 10,000,000 | 10,000,000 × 0.0000512 | 512 bits |
| 100 Mbps | 100,000,000 | 100,000,000 × 0.0000512 | **5120 bits** |
| 1 Gbps | 1,000,000,000 | 1,000,000,000 × 0.0000512 | **51,200 bits** |
| 10 Gbps | 10,000,000,000 | 10,000,000,000 × 0.0000512 | **512,000 bits** |

**Worked example.**

Each tenfold rise in rate needs ten times as many bits. It is tempting to think a faster network can use shorter frames; the opposite is true, because each bit is shorter on the wire and more of them are needed to fill the same round trip.

**Remember:** Same network size, same Tp, same minimum frame time (51.2 µs here): the minimum frame in bits grows in step with the rate, 512, 5120, 51,200 and 512,000 bits.

#### Quick check: minimum frame

*Chapter 3, slide 154 of 200 · quick check · id `ch3:check-minimum-frame-e6be`*

**Question:** A CSMA/CD network runs at **100 Mbps** and its maximum propagation time is **5 µs**. What is the minimum frame size?

- **A.** 500 bits
- **B.** 1000 bits  (correct)
- **C.** 125 bits
- **D.** 2000 bits

**Answer:** B. 1000 bits

**Why:** T_fr ≥ 2 × 5 = **10 µs**, and 100 Mbps × 10 µs = **1000 bits** (125 bytes).

**Why not the others:**
- A: 500 bits = 100 Mbps × 5 µs. It forgets the round trip, the 2 in 2 × T_p.
- C: 125 is the answer in **bytes**, not bits.
- D: 2000 bits doubles twice: 4 × T_p.

**Hint:** The frame has to last a full round trip.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 36*

#### The full loop, with backoff

*Label: CSMA/CD procedure · Chapter 3, slide 155 of 200 · teaching slide · id `ch3:the-full-loop-with-backoff`*

With the minimum frame guaranteed, the whole CSMA/CD procedure fits in one flowchart. It reuses three pieces from earlier in the module: a **persistence method** to get onto the channel, the **transmit and receive** loop that runs until the frame is done or a collision is detected, and **binary exponential backoff** after a collision.

Two things differ from ALOHA. There is no ACK and no time-out: if the whole frame goes out with no collision detected, that is **success**. And the backoff unit is the frame time: **T_B = R × T_fr**, with R from 0 to 2^K − 1, and the station aborts once K reaches 15, after 15 failed attempts, the same stopping point as ALOHA.

**Why T_fr here and T_p in ALOHA.**

An ALOHA station learns of a collision only from a missing ACK, so its timing is built from propagation times: a time-out of 2 × T_p and waits of R × T_p. A CSMA/CD frame is at least 2 × T_p long, so a frame time is long enough for any collision to reach and be heard by every station. Waiting in whole frame times therefore spaces two retries by at least one complete attempt, so stations that draw different values of R cannot collide again. In Ethernet this unit is the 512-bit minimum frame time, called the slot time.

After the backoff the station does not send blindly: it goes back to the persistence step. If another station's frame is passing it at that moment, it senses busy and waits; a 1-persistent station then sends the instant the channel goes idle.

**Step through** (7 steps):
1. A frame is ready, K = 0. The station applies its **persistence method**. Ethernet uses 1-persistent: wait for idle, then go.
2. **Transmit and receive**, bit after bit, listening the whole time. The loop ends when the frame is done **or** a collision is detected.
3. A collision was detected. The station stops and sends a short **jamming signal**, then K becomes 0 + 1 = 1.
4. K = 1 is below 15, so it tries again. R is picked from 0 to 2^1 − 1, that is {0, 1}; say R = 1. It waits T_B = 1 × T_fr, then goes back to the persistence step.
5. Second try, another collision. Jam, and K becomes 2.
6. R now comes from 0 to 2^2 − 1, that is {0, 1, 2, 3}; say R = 3. It waits 3 × T_fr.
7. Third try. The frame finishes and **no collision was detected**, so it is a **success**. If K had reached 15, the station would have aborted.

**Interactive model (described, since it runs only in the app):** Step-through of the CSMA/CD flowchart: persistence, transmit and receive, jam, K=K+1, K<15, R in 0..2^K-1, TB=R×Tfr; scenario R=1 then R=3 then success.

**Remember:** A CSMA/CD station uses its persistence method to get onto the channel, then transmits and listens at the same time. On a collision it sends a jamming signal and backs off R × Tfr, R from 0 to 2^K − 1. It aborts when K reaches 15.

#### How a station hears a collision

*Label: Energy, throughput, Ethernet · Chapter 3, slide 156 of 200 · teaching slide · id `ch3:how-a-station-hears-a-collision`*

"Detect a collision" means something physical: the station measures the **energy level** on the medium. **Zero** energy means the channel is idle, so a station may send. **Normal** energy means one frame is on the channel, so it is busy. **Double** energy, two signals added together, means a **collision**: stop, jam, back off.

Two throughput figures describe CSMA/CD: about **50%** for 1-persistent at G = 1, and up to **90%** for nonpersistent when G is between 3 and 8. They are the same two curves of the throughput chart, read at those loads: the 1-persistent curve peaks at about 0.54 near G = 1, which rounds to about 50%, and the nonpersistent curve climbs to about 0.9 at heavy load. Like the chart, they are read off curves, not computed. Both are far above slotted ALOHA's 36.8%.

And the link to Chapter 4: **traditional 10-Mbps Ethernet is 1-persistent CSMA/CD**. Every rule since carrier sense, listen first, pounce the moment the channel is idle, detect, jam, back off, and make every frame last 2 × T_p, is how that Ethernet works.

**Interactive model (described, since it runs only in the app):** The slide's energy-level figure with a time scrubber: A's frame (normal), idle, two collision bursts (double = A + B), idle, B's frame. Readout: zero = idle (may send), normal = one frame (busy), double = collision (stop, jam, back off).

**Remember:** Zero energy on the medium means idle, normal energy means one frame, and double energy means a collision. Classic Ethernet is 1-persistent CSMA/CD.

#### May station B send?

*Label: Class activity D6 · Chapter 3, slide 157 of 200 · teaching slide · id `ch3:may-station-b-send`*

Every CSMA/CD attempt, Ethernet's included, starts with carrier sense. Class activity D6 goes back to that first step and asks when a second station may start at all.

**Class activity D6.**

Stations A and B on a CSMA/CD bus are **2000 m** apart, and signals travel at **2 × 10^8 m/s**. A starts transmitting at time t_1. May B start at t_1 + 8 µs, and what happens? May B start at t_1 + 11 µs?

Everything hangs on when A's first bit reaches B, so T_p comes first: T_p = 2000 m ÷ (2 × 10^8 m/s) = 10^−5 s = **10 µs**. A's first bit reaches B at t_1 + 10 µs.

**On the board:**

B at t_1 + 8 µs: 8 < 10: A's first bit is still 2 µs away, so B senses **idle** and **may send**. The two signals then meet on the cable: **a collision follows**, and both frames are destroyed.

B at t_1 + 11 µs: 11 > 10: A's signal has been at B for 1 µs, so B senses **busy** and **may not send**; it waits as its persistence method says.

**Worked example.**

The protocol allows the first case even though it ends in a collision: carrier sense can only report what has already arrived. That is the CSMA vulnerable time at work, T_p = 10 µs after A starts.

**Remember:** Before Tp (here 10 µs) B hears silence, may send, and collides. After Tp B hears A and must wait.

#### Who hears the collision?

*Label: Class activity D7 · Chapter 3, slide 158 of 200 · teaching slide · id `ch3:who-hears-the-collision`*

**Class activity D7.**

A bus network with two stations: **T_fr = 40 µs**, **T_p = 25 µs**. A starts sending at 0 µs; B starts at 23 µs. a. Do the frames collide? b. Does A detect the collision? c. Does B detect the collision?

The space-time diagram draws the whole activity. A sits on the left and B on the right, 25 µs apart; time runs down the page, and each slanted band is a frame spreading along the cable. Each answer comes from one arrival time.

**Interactive model (described, since it runs only in the app):** Static space-time figure of class activity D7 (slides 44 and 45), complete on load: A at left and B at right, Tp = 25 µs; A sends 0 to 40 µs, B starts at 23 µs (it senses idle, A's first bit only reaches B at 25) and sends to 63 µs. Marks: B starts at 23, B detects at 25, A stops at 40, B's first bit reaches A at 48, so A never detects the collision. Tfr = 40 < 2Tp = 50. Optional: Play it runs the timeline once (holds at 23, 25, 40, 48), dragging on the time axis scrubs time. No sliders or presets; for other numbers use DL.csma_detect.

**Worked example.**

**a. Yes.** At 23 µs B senses idle, because A's first bit arrives only at 0 + 25 = 25 µs. B starts, and the frames collide.

**b. No.** B's first bit reaches A at 23 + 25 = **48 µs**, but A finished sending at 0 + 40 = **40 µs** and stopped listening. **A never learns its frame was lost.**

**c. Yes.** A's first bit reaches B at **25 µs**, while B is still sending (until 23 + 40 = 63 µs), so B detects the collision.

The root cause is the minimum-frame rule: T_fr = 40 µs is less than 2 × T_p = 2 × 25 = 50 µs, so A's frame ends before the news of a far-end collision can come back.

**Remember:** Each station detects when the other's first bit reaches it, and only if it is still sending then. With Tfr = 40 < 2 × Tp = 50, B detects at 25 µs but A, done at 40, misses B's signal at 48.

#### Quick check: who detects

*Chapter 3, slide 159 of 200 · quick check · id `ch3:check-who-detects-da67`*

**Question:** T_p = 20 µs and T_fr = 30 µs. A starts at 0 µs, B at the far end starts at 15 µs. Who detects the collision?

- **A.** Both A and B
- **B.** Only A
- **C.** Only B  (correct)
- **D.** Neither, because the frames don't collide

**Answer:** C. Only B

**Why:** B senses idle at 15 µs (A's first bit arrives at 20), so they collide. B hears A at **20 µs** while sending until 45: B detects. B's first bit reaches A at 15 + 20 = **35 µs**, but A finished at 30: A **misses** it. The rule T_fr ≥ 2T_p = 40 is broken.

**Why not the others:**
- A: A is done at 30 µs, before B's signal arrives at 35.
- B: It's the other way round here: B is still sending when A's first bit arrives at 20 µs.
- D: At 15 µs A's first bit is still 5 µs away from B, so B senses idle and sends.

**Hint:** Each station detects when the other's first bit arrives. Is it still sending then?

*Source: Adapted from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44, class activity D7 (new times)*

#### A preview: avoid collisions you can't detect

*Label: CSMA/CA · Chapter 3, slide 160 of 200 · teaching slide · id `ch3:a-preview-avoid-collisions-you-cant-detect`*

Collision detection works on a cable, where a station hears the double energy of a collision. On a wireless link it fails: a station's own signal is far stronger at its antenna than anything arriving from a distant station, so it cannot reliably hear a collision while it sends. **CSMA/CA** (carrier sense multiple access with collision avoidance), the variation of CSMA used in **wireless LANs**, therefore **tries to avoid collisions instead of detecting them**.

The professor's flowchart uses three tools. An **interframe space** (IFS) is a short wait a station makes even after it finds the channel free, so that a frame from a distant station that has already started has time to arrive. The **contention window** is a stretch of time divided into slots; the station waits a random number of them, so that two waiting stations rarely start together. The **RTS/CTS** handshake is a pair of short frames, request to send and clear to send, that reserve the channel before the data frame goes out. Because no collision can be heard, the receiver's **ACK** is the only proof that a frame arrived. Chapter 4 takes these tools up with wireless LANs; here is the loop once, in order:

**On the board:**

Set K = 0. Sense the channel until it is **free** (carrier sense).

Even when it is free, wait an **IFS** first.

Choose R from 0 to 2^K − 1 and wait that many slots of the **contention window**, still sensing.

Send **RTS** (request to send) and set a timer. If no **CTS** (clear to send) comes back in time, add 1 to K, wait a binary exponential backoff T_B = R × the slot time, R from 0 to 2^K − 1, and start over; abort once K reaches 15, as in the other flowcharts.

When the CTS arrives, wait another IFS, **send the frame** and set a timer.

If an **ACK** arrives before the time-out, the frame got through. If no ACK arrives, add 1 to K and try again.

**Remember:** A wireless station can't detect collisions while it sends, so CSMA/CA tries to avoid them. It waits an IFS, waits a random number of contention-window slots, does an RTS/CTS handshake, and expects an ACK.

#### Module 4 on one page

*Label: Summary · Chapter 3, slide 161 of 200 · teaching slide · id `ch3:module-4-on-one-page`*

The module began with four questions that every random-access protocol must answer on its own. Here are the answers, protocol by protocol, with the two numbers used most: the vulnerable time and the best throughput. Each column fixes a weakness of the column to its left. Pure ALOHA sends blind; slotted ALOHA stops frames being hit halfway through; CSMA listens first; CSMA/CD stops a frame that has collided, which in turn forces the minimum frame.

**On the board:**

|   | Pure ALOHA | Slotted ALOHA | CSMA | CSMA/CD |
|---|---|---|---|---|
| **When send?** | Any time | Start of a slot | When sensed idle | When sensed idle (Ethernet: 1-persistent) |
| **If busy?** | Doesn't check | Doesn't check | Persistence method | Persistence method |
| **Learns result** | ACK before time-out 2T_p | ACK before time-out | Not defined by CSMA | Listens while sending |
| **After collision** | Backoff R × T_p, resend | Backoff, resend | Not defined by CSMA | Jam, backoff R × T_fr, resend |
| **Vulnerable time** | 2 × T_fr | T_fr | T_p | T_p; frames need T_fr ≥ 2 × T_p |
| **Best throughput** | 18.4% at G = ½ | 36.8% at G = 1 | Depends on the persistence method; about 0.9 for the cautious methods under heavy load | About 50% (1-persistent, G = 1); up to 90% (nonpersistent, G = 3 to 8) |

CSMA/CA, the wireless branch, replaces detection with avoidance: IFS, a random contention window, RTS/CTS and an ACK.

**Worked example.**

All four protocols let stations compete. Module 5 asks the opposite question: what if the stations **take turns** instead, or split the channel so that they never meet at all?

**Remember:** Pure ALOHA has a vulnerable time of 2Tfr and peaks at 18.4%. Slotted ALOHA has Tfr and peaks at 36.8%. CSMA has a vulnerable time of Tp, and CSMA/CD needs Tfr ≥ 2Tp.

#### Quick check: mixed

*Chapter 3, slide 162 of 200 · quick check · id `ch3:check-mixed-e362`*

**Question:** Which pairing is correct?

- **A.** Pure ALOHA: vulnerable time T_fr
- **B.** Slotted ALOHA: maximum throughput 36.8% at G = 1  (correct)
- **C.** CSMA: vulnerable time 2 × T_p
- **D.** CSMA/CD: T_fr ≥ T_p

**Answer:** B. Slotted ALOHA: maximum throughput 36.8% at G = 1

**Why:** Slotted ALOHA: S = G·e^(−G) peaks at **G = 1** with **0.368**.

**Why not the others:**
- A: Pure ALOHA's vulnerable time is **2** × T_fr. T_fr is slotted.
- C: CSMA's vulnerable time is T_p. 2 × T_p is the round trip CSMA/CD frames must cover.
- D: The rule is T_fr ≥ **2** × T_p, a full round trip.

**Hint:** Each wrong option is off by exactly a factor of 2.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17*

#### Practice from the book

*Label: Practice · Random access · Chapter 3, slide 163 of 200 · practice launcher · id `ch3:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-20, Q3-21, Q3-22, P3-20, P3-22, P3-24, P3-25.

---

# ITEMS

```json
[
 {
  "id": "Q3-19",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-19; also asked as class activity E1, first part on Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12",
  "sec": 4,
  "kind": "mcq",
  "form": "Original: multiple choice",
  "prompt": "<p>Which of the following is a <b>random-access</b> protocol?</p>",
  "o": [
   "TDMA",
   "Polling",
   "CSMA/CD"
  ]
 },
 {
  "id": "Q3-20",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-20; also asked as class activity D1 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15",
  "imp": 1,
  "sec": 4,
  "kind": "type",
  "form": "Original: compute",
  "prompt": "<p>Stations in a <b>pure</b> Aloha network send frames of <b>1000 bits</b> at <b>1 Mbps</b>. What is the vulnerable time? Answer in ms.</p>",
  "norm": "num",
  "unit": "ms",
  "placeholder": "ms"
 },
 {
  "id": "Q3-21",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-21; also asked as class activity D2 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 19",
  "imp": 1,
  "sec": 4,
  "kind": "fill",
  "form": "Converted: step by step",
  "orig": "In a pure Aloha network with G = 1/2, how is the throughput affected in each of the following cases? a. G is increased to 1. b. G is decreased to 1/4.",
  "prompt": "<p>A pure Aloha network runs at <b>G = ½</b> (S = 0.184). Work out the new throughput in each case.</p>",
  "parts": [
   {
    "label": "a. S when G rises to 1",
    "ph": "3 decimals"
   },
   {
    "label": "a. So the throughput…",
    "sel": [
     "increases",
     "stays the same",
     "decreases"
    ]
   },
   {
    "label": "b. S when G falls to ¼",
    "ph": "3 decimals"
   },
   {
    "label": "b. So the throughput…",
    "sel": [
     "decreases",
     "stays the same",
     "increases"
    ]
   }
  ]
 },
 {
  "id": "Q3-22",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-22; also asked as class activity D4 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 27",
  "imp": 1,
  "sec": 4,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>The propagation delay in a broadcast network is <b>5 μs</b> and the frame transmission time is <b>10 μs</b>.</p><p>a. How long does it take for the first bit to reach the destination?<br>b. How long does it take for the last bit to reach the destination after the first bit has arrived?<br>c. How long is the network involved with this frame (vulnerable to collision)?</p>",
  "parts": [
   {
    "label": "a (μs)",
    "ph": "μs"
   },
   {
    "label": "b (μs)",
    "ph": "μs"
   },
   {
    "label": "c (μs)",
    "ph": "μs"
   }
  ]
 },
 {
  "id": "Q3-23",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-23; also asked as class activity D5, first part on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37",
  "sec": 4,
  "kind": "mcq",
  "form": "Converted: multiple choice",
  "orig": "Assume the propagation delay in a broadcast network is 3 μs and the frame transmission time is 5 μs. Can the collision be detected no matter where it occurs?",
  "prompt": "<p>The propagation delay in a broadcast network is <b>3 μs</b> and the frame transmission time is <b>5 μs</b>. Can a collision be detected no matter where it occurs?</p>",
  "o": [
   "Yes, because the frame time is longer than the propagation delay",
   "Yes, because collisions are detected by the receiver",
   "No, because collisions can never be detected on a broadcast network",
   "No, because the frame time is less than 2 × 3 = 6 μs"
  ]
 },
 {
  "id": "P3-13",
  "src": "Book (Forouzan 6e), Ch. 3, P3-13",
  "sec": 4,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>Only three stations are active in a slotted Aloha network: A, B and C. In each slot they generate a frame with probabilities p<sub>A</sub> = 0.2, p<sub>B</sub> = 0.3 and p<sub>C</sub> = 0.4.</p><p>a. What is the throughput of each station? b. What is the throughput of the network?</p>",
  "parts": [
   {
    "label": "a. A",
    "ph": "probability"
   },
   {
    "label": "a. B",
    "ph": "probability"
   },
   {
    "label": "a. C",
    "ph": "probability"
   },
   {
    "label": "b. Network",
    "ph": "probability"
   }
  ]
 },
 {
  "id": "P3-16",
  "src": "Book (Forouzan 6e), Ch. 3, P3-16",
  "sec": 4,
  "kind": "type",
  "form": "Original: compute",
  "prompt": "<p>One useful LAN parameter is the number of bits that fit in 1 meter of the medium, n<sub>b/m</sub>. Find it if the data rate is <b>100 Mbps</b> and the propagation speed is <b>2 × 10⁸ m/s</b>.</p>",
  "norm": "num",
  "unit": "bits/m",
  "placeholder": "bits per meter"
 },
 {
  "id": "P3-17",
  "src": "Book (Forouzan 6e), Ch. 3, P3-17",
  "sec": 4,
  "kind": "type",
  "form": "Original: compute",
  "prompt": "<p>The bit length of the medium, L<sub>b</sub>, is how many bits the medium holds at any time. Find it for a <b>100 Mbps</b> LAN where the two stations are <b>200 m</b> apart and the propagation speed is <b>2 × 10⁸ m/s</b>.</p>",
  "norm": "num",
  "unit": "bits",
  "placeholder": "bits"
 },
 {
  "id": "P3-18",
  "src": "Book (Forouzan 6e), Ch. 3, P3-18",
  "sec": 4,
  "kind": "written",
  "form": "Original: written",
  "prompt": "<p>The parameter a is the number of frames that fit in the medium between two stations, a = T<sub>p</sub> / T<sub>fr</sub>. Another definition is a = L<sub>b</sub> / F<sub>b</sub>, where L<sub>b</sub> is the bit length of the medium and F<sub>b</sub> is the frame length in bits. Show that the two definitions are equivalent.</p>"
 },
 {
  "id": "P3-19",
  "src": "Book (Forouzan 6e), Ch. 3, P3-19",
  "sec": 4,
  "kind": "type",
  "form": "Original: compute",
  "prompt": "<p>In a bus CSMA/CD network with a data rate of <b>10 Mbps</b>, a collision occurs <b>20 μs</b> after the first bit of the frame leaves the sending station. How long must the frame be so the sender can detect the collision? Answer in bits.</p>",
  "norm": "num",
  "unit": "bits",
  "placeholder": "bits"
 },
 {
  "id": "P3-20",
  "src": "Book (Forouzan 6e), Ch. 3, P3-20; also asked as class activity D6 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 42",
  "imp": 1,
  "sec": 4,
  "kind": "tf",
  "form": "Converted: true or false",
  "orig": "Assume that there are only two stations, A and B, in a bus CSMA/CD network. The distance between the two stations is 2000 m and the propagation speed is 2 × 10^8 m/s. If station A starts transmitting at time t1: a. Does the protocol allow station B to start transmitting at time t1 + 8 μs? If the answer is yes, what will happen? b. Does the protocol allow station B to start transmitting at time t1 + 11 μs? If the answer is yes, what will happen?",
  "prompt": "<p>A and B are on a bus CSMA/CD network, <b>2000 m</b> apart, propagation speed <b>2 × 10⁸ m/s</b>. A starts transmitting at t<sub>1</sub>. True or false?</p>",
  "st": [
   {
    "t": "The propagation time between A and B is 10 μs."
   },
   {
    "t": "B may start at t<sub>1</sub> + 8 μs."
   },
   {
    "t": "If B starts at t<sub>1</sub> + 8 μs, both frames get through."
   },
   {
    "t": "B may start at t<sub>1</sub> + 11 μs."
   }
  ]
 },
 {
  "id": "P3-21",
  "src": "Book (Forouzan 6e), Ch. 3, P3-21",
  "sec": 4,
  "kind": "fill",
  "form": "Converted: step by step",
  "orig": "There are only two stations, A and B, in a bus 1-persistence CSMA/CD network with Tp = 25.6 μs and Tfr = 51.2 μs. Station A has a frame to send to station B. The frame is unsuccessful 2 times and succeeds on the third try. Draw a time-line diagram for this problem. Assume that the R is 1 and 2, respectively, and ignore the time for sending a jamming signal.",
  "prompt": "<p>A bus 1-persistent CSMA/CD network has T<sub>p</sub> = <b>25.6 μs</b> and T<sub>fr</sub> = <b>51.2 μs</b>. Station A fails twice and succeeds on the third try. After the failures it draws R = <b>1</b>, then R = <b>2</b>. Ignore the jamming time. Use your slides' rule T<sub>B</sub> = R × T<sub>fr</sub>.</p>",
  "parts": [
   {
    "label": "After the 1st failure, R is chosen from",
    "sel": [
     "{0, 1, 2, 3}",
     "{0, 1}",
     "{1, 2}",
     "{0, 1, 2}"
    ]
   },
   {
    "label": "1st backoff T<sub>B</sub> (μs)",
    "ph": "μs"
   },
   {
    "label": "After the 2nd failure, R is chosen from",
    "sel": [
     "{1, 2, 3, 4}",
     "{0, 1, 2}",
     "{0, 1, 2, 3}",
     "{0, 1}"
    ]
   },
   {
    "label": "2nd backoff T<sub>B</sub> (μs)",
    "ph": "μs"
   },
   {
    "label": "Minimum frame time this network needs (μs)",
    "ph": "μs"
   }
  ]
 },
 {
  "id": "P3-22",
  "src": "Book (Forouzan 6e), Ch. 3, P3-22; also asked as class activity D7 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44",
  "imp": 1,
  "sec": 4,
  "kind": "tf",
  "form": "Converted: true or false",
  "orig": "To understand why we need to have a minimum frame size Tfr = 2 × Tp in a CDMA/CD network, assume we have a bus network with only two stations, A and B, in which Tfr = 40 μs and Tp = 25 μs. Station A starts sending a frame at time t = 0.0 μs, and station B starts sending a frame at t = 23.0 μs. Answer the following questions: a. Do frames collide? b. If the answer to part a is yes, does station A detect collision? c. If the answer to part a is yes, does station B detect collision?",
  "prompt": "<p>A bus with two stations: T<sub>fr</sub> = <b>40 μs</b>, T<sub>p</sub> = <b>25 μs</b>. A starts sending at <b>0 μs</b> and B at <b>23 μs</b>. True or false?</p>",
  "st": [
   {
    "t": "a. The frames collide."
   },
   {
    "t": "b. A detects the collision."
   },
   {
    "t": "c. B detects the collision."
   }
  ]
 },
 {
  "id": "P3-23",
  "src": "Book (Forouzan 6e), Ch. 3, P3-23",
  "sec": 4,
  "kind": "fill",
  "form": "Converted: step by step",
  "orig": "In a bus 1-persistence CSMA/CD with Tp = 50 μs and Tfr = 120 μs, there are two stations A and B. Both stations start sending frames to each other at the same time. Because the frames collide, each station tries to retransmit. Station A comes out with R = 0 and station B with R = 1. Ignore any other delay including the delay for sending jamming signals. Do the frames collide again? Draw a time-line diagram to prove your claim. Does the generation of a random number help avoid collision in this case?",
  "prompt": "<p>A bus 1-persistent CSMA/CD network, T<sub>p</sub> = <b>50 μs</b>, T<sub>fr</sub> = <b>120 μs</b>. A and B both start sending at 0. After the collision A draws R = <b>0</b> and B draws R = <b>1</b>. Ignore jamming. Use T<sub>B</sub> = R × T<sub>fr</sub>. Follow the timeline in μs.</p>",
  "parts": [
   {
    "label": "When each station detects the collision and aborts",
    "ph": "μs"
   },
   {
    "label": "When A's retry actually starts (it senses B's dying signal first)",
    "ph": "μs"
   },
   {
    "label": "When B's backoff ends",
    "ph": "μs"
   },
   {
    "label": "At that moment B senses the channel as",
    "sel": [
     "idle",
     "busy"
    ]
   },
   {
    "label": "When B finally starts sending",
    "ph": "μs"
   },
   {
    "label": "Do the frames collide again?",
    "sel": [
     "No",
     "Yes"
    ]
   }
  ]
 },
 {
  "id": "P3-24",
  "src": "Book (Forouzan 6e), Ch. 3, P3-24; also asked as class activity D3 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22",
  "imp": 1,
  "sec": 4,
  "kind": "type",
  "form": "Original: compute",
  "prompt": "<p>A pure ALOHA network has a data rate of <b>10 Mbps</b>. What is the maximum number of <b>1000-bit</b> frames that can be successfully sent per second?</p>",
  "norm": "num",
  "unit": "frames/s",
  "placeholder": "frames per second"
 },
 {
  "id": "P3-25",
  "src": "Book (Forouzan 6e), Ch. 3, P3-25; also asked as class activity D5, second part on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37",
  "imp": 1,
  "sec": 4,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>In a CSMA/CD network with a data rate of <b>10 Mbps</b>, the minimum frame size is <b>512 bits</b> for correct collision detection. Keeping the network size the same, what should the minimum frame size be at each rate? Answer in bits.</p>",
  "parts": [
   {
    "label": "a. 100 Mbps",
    "ph": "bits"
   },
   {
    "label": "b. 1 Gbps",
    "ph": "bits"
   },
   {
    "label": "c. 10 Gbps",
    "ph": "bits"
   }
  ]
 },
 {
  "id": "CA3-D1",
  "label": "D1 b",
  "act": "D1",
  "sec": 4,
  "slideId": "ch3:d1-vulnerable-time-5990",
  "src": "Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15, class activity D1, slotted part (pure part also book Q3-20)",
  "kind": "type",
  "form": "Class activity: compute",
  "orig": "Stations in ALOHA network send frames of 1000 bits at 1 Mbps. What is the vulnerable time for this network? Pure ALOHA; Slotted ALOHA",
  "prompt": "<p>Stations in an ALOHA network send frames of <b>1000 bits</b> at <b>1 Mbps</b>. What is the vulnerable time for <b>slotted</b> ALOHA? Answer in ms.</p>",
  "norm": "num",
  "unit": "ms",
  "placeholder": "ms"
 },
 {
  "id": "CA3-D3",
  "label": "D3 b",
  "act": "D3",
  "sec": 4,
  "slideId": "ch3:d3-how-many-frames-get-through-c8db",
  "src": "Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22, class activity D3, slotted part (pure part also book P3-24)",
  "kind": "type",
  "form": "Class activity: compute",
  "orig": "A pure ALOHA network has a data rate of 10 Mbps. What is the maximum number of 1000-bit frames per second it can deliver successfully? What if it were slotted ALOHA?",
  "prompt": "<p>An ALOHA network has a data rate of <b>10 Mbps</b>. If it is <b>slotted</b> ALOHA, what is the maximum number of <b>1000-bit</b> frames per second it can deliver successfully?</p>",
  "norm": "num",
  "unit": "frames/s",
  "placeholder": "frames per second"
 }
]
```
