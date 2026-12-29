# ch3-m4 (261-Ch03-Module4_Random_access.pdf, 48 pages)

## s01
Chapter 3 — Data-Link Layer
Module 4: Random-Access Protocols
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair
These slides are based on:
Chapter 3, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks

## s02
Module 4 Roadmap & Learning Outcomes
 By the end of this module, you will be able to explain 
random-access protocols:
 ALOHA — pure and slotted
 CSMA — carrier sense and the persistence methods
 CSMA/CD — collision detection and minimum frame size
 CSMA/CA — a preview for wireless LANs
 Along the way: vulnerable time, throughput, backoff
 Module 5: controlled access and channelization
ICS 343 Chapter 3 Module 4
2

## s03
Recap: MAC Is for Broadcast Links
ICS 343 Chapter 3 Module 4
3
 Point-to-point link: DLC alone (e.g. PPP)
 Shared (broadcast) link: first manage the sharing, then transfer data
 Example: a cellular band is shared with people a few feet away

## s04
The Multiple-Access Problem
 Stations on a common (multipoint/shared/broadcast) 
link need a multiple-access protocol
 Like the rules for speaking in an assembly:
 everyone has the right to speak
 no two people speak at the same time
 no interrupting 
 no monopolizing
 Goals: 
 prevent collisions 
 handle the ones that happen
 All such protocols belong to the MAC sublayer
ICS 343 Chapter 3 Module 4
4

## s05
Taxonomy of Multiple-Access Protocols
ICS 343 Chapter 3 Module 4
5

## s06
Random Access — Contention Methods
 No station is superior; none controls another
 No schedule and no rule for who sends next → stations 
compete with each others
 Every random-access protocol answers four questions:
 When may a station access the medium?
 What does it do if the medium is busy?
 How does it learn success or failure?
 What does it do after an access conflict (collision)?
ICS 343 Chapter 3 Module 4
6

## s07
From ALOHA to CSMA/CD and CSMA/CA
ICS 343 Chapter 3 Module 4
7
ALOHA
multiple access 
(MA)
CSMA
sense before 
sending
CSMA/CD
collision detection
CSMA/CA
collision avoidance
 CSMA/CD: what to do when a collision is detected (wired LANs)
 CSMA/CA: try to avoid the collision (wireless LANs)

## s08
Pure ALOHA
ICS 343 Chapter 3 Module 4
8
 Univ. of Hawaii, 1970: send a frame whenever you have one
 Even a 1-bit overlap destroys both frames — only 2 of these 8 survive
 No acknowledgment before time-out → resend

## s09
Pure ALOHA Procedure and Backoff
ICS 343 Chapter 3 Module 4
9
Time-out 
(RTT)
Binary exponential backoff: 
R chosen from 0 … 2
K − 1
Give up after Kmax
attempts (usually 15)

## s10
Example: Backoff Time
ICS 343 Chapter 3 Module 4
10
 Wireless ALOHA stations are at most 600 km apart; signals 
travel at 3 × 108 m/s.
 Find the possible backoff times TB when K = 2.
Tp = (600 × 103
) / (3 × 108
) = 2 ms
K = 2 → R ∈ {0, 1, 2, 3}
TB = R × Tp ∈ {0, 2, 4, 6 ms}

## s11
Vulnerable Time in Pure ALOHA
ICS 343 Chapter 3 Module 4
11
 A's end collides with B's start; B's end collides with C's start
 Even a 1-bit overlap destroys both frames
 Pure ALOHA vulnerable time = 2 × Tfr

## s12
Example: Collision-Free Requirement
ICS 343 Chapter 3 Module 4
12
 A pure ALOHA network sends 200-bit frames on a shared 
200-kbps channel.
 What is required for a frame to be collision-free?
Tfr = 200 bits / 200 kbps = 1 ms
Vulnerable time = 2 × 1 ms = 2 ms
No other station may start in the 1 ms before this frame 
starts, nor during the 1 ms while it is being sent

## s13
Slotted ALOHA
ICS 343 Chapter 3 Module 4
13
 Time is divided into slots of Tfr
 A station may send only at the start of a slot
 Collisions still happen when two stations pick the same slot

## s14
Vulnerable Time in Slotted ALOHA
ICS 343 Chapter 3 Module 4
14
 Slotted ALOHA vulnerable time = Tfr — half of pure ALOHA

## s15
D1 — Vulnerable Time
ICS 343 Chapter 3 Module 4
15
ClassPoint ▸ Short Answer
 Stations in ALOHA network send frames of 1000 bits at 
1 Mbps.
 What is the vulnerable time for this network?
 Pure ALOHA
 Slotted ALOHA

## s16
D1 — Solution: Vulnerable Time
ICS 343 Chapter 3 Module 4
16
Answer
 Tfr = 1000 bits / 1 Mbps = 1 ms
 Pure ALOHA vulnerable time = 2 × Tfr = 2 ms
 Slotted ALOHA would halve it to 1 ms

## s17
Throughput of ALOHA
ICS 343 Chapter 3 Module 4
17
0.0
0.1
0.1
0.2
0.2
0.3
0.3
0.4
0.4
0.0 1.0 2.0 3.0 4.0
Throughput S
G (frames per T_fr)
Pure ALOHA Slotted ALOHA
Pure
S = G·e−2G
Smax = 0.184 at G = ½
Slotted
S = G·e−G
Smax = 0.368 at G = 1

## s18
Example: Pure ALOHA Throughput
ICS 343 Chapter 3 Module 4
18
200-bit frames, 200-kbps channel, so Tfr = 1 ms
Frames/s 
offered G S = G·e−2G Frames that 
survive
1000 1 0.135 135
500 ½ 0.184 92
250 ¼ 0.152 38
 Most efficient at G = ½ — but even then only 18.4% get through

## s19
D2 — Changing the Load
ICS 343 Chapter 3 Module 4
19
ClassPoint ▸ Multiple Choice
 A pure ALOHA network runs at G = ½.
 What happens to the throughput if G rises to 1? If it 
falls to ¼?
 A. Rises in both cases
 B. Falls in both cases
 C. Rises, then falls
 D. Falls, then rises

## s20
D2 — Solution: Changing the Load
ICS 343 Chapter 3 Module 4
20
Answer
 B — falls in both cases
 G = ½ → S = 0.184 (the maximum)
 G = 1 → S = 0.135: too many frames, more collisions
 G = ¼ → S = 0.152: too few frames, the channel sits idle

## s21
Example: Pure versus Slotted
ICS 343 Chapter 3 Module 4
21
Frames/s G Pure: S Pure: 
survive Slotted: S Slotted: 
survive
1000 1 0.135 135 0.368 368
500 ½ 0.184 92 0.303 151
250 ¼ 0.152 38 0.195 49
Vulnerable time Max throughput
Pure ALOHA 2 × Tfr 18.4% at G = ½
Slotted ALOHA Tfr 36.8% at G = 1

## s22
D3 — How Many Frames Get Through?
ICS 343 Chapter 3 Module 4
22
ClassPoint ▸ Short Answer
 A pure ALOHA network has a data rate of 10 Mbps.
 What is the maximum number of 1000-bit frames per 
second it can deliver successfully?
 What if it were slotted ALOHA?

## s23
D3 — Solution: How Many Frames Get Through?
ICS 343 Chapter 3 Module 4
23
Answer
 Tfr = 1000 / 10 Mbps = 100 µs → capacity 10 000 frames/s
 Pure ALOHA: 0.184 × 10 000 = 1840 frames/s
 Slotted ALOHA: 0.368 × 10 000 = 3680 frames/s

## s24
CSMA — Sense Before Transmit
 Carrier sense multiple access: listen to the medium 
before sending
 "Sense before transmit" or "listen before talk"
 Reduces collisions — but cannot eliminate them
 Why not? Propagation delay: a station may sense idle 
only because the first bit from another station has not 
reached it yet
ICS 343 Chapter 3 Module 4
24

## s25
Why CSMA Still Collides
ICS 343 Chapter 3 Module 4
25
 t1
: B senses idle, 
sends
 t2
: C senses idle —
B's bits have not 
arrived yet — and 
sends
 The signals collide; 
both frames are 
destroyed

## s26
Vulnerable Time in CSMA
ICS 343 Chapter 3 Module 4
26
 CSMA vulnerable time = Tp
, the end-to-end propagation time
 Once the first bit reaches the far end, every station hears it 
and holds off

## s27
D4 — Following One Frame
ICS 343 Chapter 3 Module 4
27
ClassPoint ▸ Fill in the Blanks
 Propagation delay Tp = 5 µs; frame transmission time 
Tfr = 10 µs.
 The first bit reaches the destination after ____ µs.
 The last bit arrives ____ µs after the first bit.
 The medium carries part of this frame for ____ µs in 
total.

## s28
D4 — Solution: Following One Frame
ICS 343 Chapter 3 Module 4
28
Answer
 First bit arrives after Tp = 5 µs
 Last bit arrives Tfr = 10 µs after the first
 Medium in use for Tfr + Tp = 15 µs

## s29
Persistence Methods
ICS 343 Chapter 3 Module 4
29
 What should a station do if the channel is busy? If it is idle?

## s30
Persistence Flow Diagrams
ICS 343 Chapter 3 Module 4
30
 p-persistent: 
 idle → send with probability p; otherwise wait a slot
 Busy in the next slot → back off as if collided
1-persistent: 
idle → send at once
Nonpersistent: 
busy → wait a random time, 
sense again

## s31
Comparing the Persistence Methods
ICS 343 Chapter 3 Module 4
31
Method Channel busy Channel idle Collision 
chance Efficiency
1-persistent Keep sensing Send at once Highest High; used by 
Ethernet
Nonpersistent Wait random time, 
sense again Send at once Low Lower —
medium left idle
p-persistent Wait for the next 
slot
Send with 
probability p Reduced Good — best of 
both
p-persistent combines the advantages of the other two

## s32
Throughput Comparison
ICS 343 Chapter 3 Module 4
10.3.5-32

## s33
CSMA/CD — Collision Detection
 Plain CSMA says nothing about what to do after a 
collision
 CSMA/CD: keep monitoring the medium while sending
 No collision → transmission complete
 Collision → stop, send a short jamming signal, back off, resend
 Transmitting and receiving are continuous and 
simultaneous
ICS 343 Chapter 3 Module 4
33

## s34
Collision of the First Bits
ICS 343 Chapter 3 Module 4
34
 t1
: A starts; t2
: C 
starts
 t3
: C hears A →
aborts
 t4
: A hears C →
aborts
 A sends for t4 − t1
; 
C sends for t3 − t2

## s35
Collision and Abortion
ICS 343 Chapter 3 Module 4
35

## s36
Minimum Frame Size
ICS 343 Chapter 3 Module 4
36
Tfr ≥ 2 × Tp
 The sender must still be sending when news of a collision 
returns — after a full round trip
 Example: 
 10 Mbps, maximum Tp = 25.6 µs. Minimum frame?
Tfr = 2 × 25.6 µs = 51.2 µs
10 Mbps × 51.2 µs = 512 bits = 64 bytes

## s37
D5 — Can Every Collision Be Detected?
ICS 343 Chapter 3 Module 4
37
ClassPoint ▸ Short Answer
 Tp = 3 µs and Tfr = 5 µs in a CSMA/CD network. Can a 
collision always be detected?
 A 10-Mbps CSMA/CD network needs a minimum frame 
of 512 bits. Keeping the network size fixed, what is 
the minimum frame at:
 100 Mbps? 1 Gbps? 10 Gbps?

## s38
D5 — Solution: Can Every Collision Be Detected?
ICS 343 Chapter 3 Module 4
38
Answer
 No. CSMA/CD needs Tfr ≥ 2 × Tp = 6 µs, but Tfr = 5 µs
 Same network size → same Tp
→ minimum frame grows 
with the rate:
 100 Mbps → 5120 bits
 1 Gbps → 51 200 bits
 10 Gbps → 512 000 bits

## s39
CSMA/CD Procedure
ICS 343 Chapter 3 Module 4
39
K = 0
Apply a 
persistence 
method
Transmit and 
receive Collision?
no → done
Send jamming 
signal Abort K < 15 ? K = K + 1
no
yes: wait TB
 TB = R × Tfr, with R random in 0 … 2K − 1
 The loop "transmit and receive" ends when the frame is done 
or a collision is detected

## s40
CSMA/CD Flowchart
ICS 343 Chapter 3 Module 4
10.3.5-40

## s41
Energy Level, Throughput and Ethernet
ICS 343 Chapter 3 Module 4
41
 Energy level: zero = idle, normal = frame, double = collision
 Throughput: about 50% (1-persistent, G = 1); up to 90% 
(nonpersistent, G = 3–8)
 Traditional 10-Mbps Ethernet: 1-persistent CSMA/CD

## s42
D6 — May Station B Send?
ICS 343 Chapter 3 Module 4
42
ClassPoint ▸ Multiple Choice
 Stations A and B on a CSMA/CD bus are 2000 m apart; 
signals travel at 2 × 108 m/s.
 A starts transmitting at time t1
.
 May B start at t1 + 8 µs? What happens?
 May B start at t1 + 11 µs?

## s43
D6 — Solution: May Station B Send?
ICS 343 Chapter 3 Module 4
43
Answer
 Tp = 2000 / (2 × 108
) = 10 µs
 t1 + 8 µs: A's first bit has not arrived → B senses idle, may 
send → a collision follows
 t1 + 11 µs: A's signal is already at B → channel busy → B 
may not send

## s44
D7 — Who Detects the Collision?
ICS 343 Chapter 3 Module 4
44
ClassPoint ▸ Short Answer
 Bus network, two stations: Tfr = 40 µs, Tp = 25 µs.
 A starts sending at 0 µs; B starts at 23 µs.
 a. Do the frames collide?
 b. Does A detect the collision?
 c. Does B detect the collision?

## s45
D7 — Solution: Who Detects the Collision?
ICS 343 Chapter 3 Module 4
45
Answer
 a. Yes — at 23µs B senses idle (A's first bit arrives only at 25µs)
 b. No — B's first bit reaches A at 23 + 25 = 48µs, but A finished at 
40µs
 c. Yes — A's first bit reaches B at 25µs while B is still sending (until 
63µs)
 Tfr = 40 < 2 × Tp = 50: the rule of M4-27 is broken, so A never learns 
its frame was lost

## s46
CSMA/CA — A Preview
 Carrier sense multiple access with collision avoidance
 A variation of CSMA used in wireless LANs
 Wireless stations cannot reliably detect collisions, so 
they try to avoid them
 Covered in Chapter 4 with wireless LANs
ICS 343 Chapter 3 Module 4
46

## s47
ICS 343 Chapter 3 Module 4
10.3.5-47
CSMA/CA

## s48
48
END of Chapter 3 Part 04
ALOHA: pure (vulnerable 2 × Tfr, 18.4%) and slotted (Tfr, 36.8%)
CSMA: vulnerable Tp
· persistence methods · CSMA/CD: Tfr ≥ 2×Tp
· CSMA/CA preview
Next — Module 5: what if the stations take turns instead of 
competing?
ICS 343 Chapter 3 Module 4