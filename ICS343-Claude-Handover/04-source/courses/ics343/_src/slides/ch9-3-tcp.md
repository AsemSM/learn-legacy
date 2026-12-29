# ch9-3-tcp (261-Ch09-4-TCP-Updated.pdf, 81 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Transport Layer: TCP
These slides are based on:
Chapter 9.4, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & I Putu Raharja

## s02
Learning Outcomes
 By the end of this module, you will be able to:
 Explain TCP services and features; the segment and the 
connection
 Explain the state transition diagram
 Explain windows, flow control and error control
 Explain congestion control, timers and options
 Session breakpoints:
 A: services, segment, connection, states
 B: windows, flow control, error control
 C: congestion control, timers, options
ICS 343 Chapter 9.4 - TCP
2

## s03
Introduction
 TCP is a connection-oriented, reliable protocol
 Connection management (three phases):
 Connection establishment
 Data transfer
 Connection termination
 For reliability, it combines two protocols:
 Go-Back-N: with cumulative acknowledgments
 Selective Repeat: with selective acknowledgment, buffering 
out-of-order data
ICS 343 Chapter 9.4 - TCP
3

## s04
TCP Services
 Process-to-process communication via port numbers
 Byte stream delivery service
 Full-duplex communication
 Multiplexing and demultiplexing: as in UDP, but per 
connection
 Connection-oriented service: a logical path, set up 
and torn down
 Reliable service: acknowledgment, retransmission, 
ordering.
ICS 343 Chapter 9.4 - TCP
4

## s05
Stream Delivery Service
TCP creates an imaginary 'tube' 
carrying a stream of bytes between the two processes
ICS 343 Chapter 9.4 - TCP
5

## s06
Full-Duplex and Piggybacking
 Full-duplex communication
 TCP connection carries data in BOTH directions at once
 Each direction has its own 
Buffers, byte numbering, and sequence numbers
 Piggybacking
 In bidirectional communication, ack can ride data segment 
 Reduces the number of segments and hence traffic
ICS 343 Chapter 9.4 - TCP
6

## s07
A Stream, Not Messages
 In UDP:
 The process sends messages with defined boundaries
 One message in = one user datagram out
 In TCP:
 The process delivers a STREAM of bytes
 The receiver obtains a stream of bytes
 Boundaries are not preserved
 Two writes of 100 bytes may be read as 200 bytes at once
 If application needs boundaries, it must add its own delimiters
ICS 343 Chapter 9.4 - TCP
7

## s08
Sending and Receiving Buffers
Each direction has a sending buffer and a receiving buffer.
ICS 343 Chapter 9.4 - TCP
8

## s09
Why Buffers Are Necessary
 Sending and receiving processes do not work at same rate
 Sending buffer regions:
 Empty: free to be filled by the process
 Written but not yet sent
 Sent but not yet acknowledged: it must be KEPT for 
retransmission
 Receiving buffer regions:
 Empty: the advertised receive window, rwnd
 Received but not yet read by the process
 The "sent but unacknowledged" region is why reliability 
costs memory
ICS 343 Chapter 9.4 - TCP
9

## s10
Building Segments from Buffered Bytes
TCP groups bytes from the sending buffer into segments, each with a header
ICS 343 Chapter 9.4 - TCP
10

## s11
The Numbering System
 NO segment-number field in the TCP header
 Instead, there are two fields:
 Sequence number
 Acknowledgment number
 Both refer to a BYTE number, not segment number
 TCP numbers all data bytes transmitted in a 
connection.
 Numbering is independent in each direction
ICS 343 Chapter 9.4 - TCP
11

## s12
Byte Numbering
 Numbering does not start at 0, but TCP
 picks arbitrary number between 0 and 2³² − 1 as the 
number of the Initial Sequence Number (ISN)
 Example
 If first byte is 1057 and 6000 bytes to be sent…
 bytes are numbered 1057 to 7056
 Byte numbering is what makes flow control and 
error control possible
ICS 343 Chapter 9.4 - TCP
12

## s13
Sequence Number
 The sequence number of a segment is the number of its 
FIRST data byte
 Two rules:
 The first segment's sequence number is the ISN (Initial Sequence 
Number): a random number
 Every other segment: previous sequence number + bytes carried by 
the previous segment
 'Bytes carried' can be real or imaginary:
 SYN and FIN carry no data but consume one sequence number each
 They must be acknowledged, so they must be numbered
ICS 343 Chapter 9.4 - TCP
13

## s14
Acknowledgment Number
 Ack number is the number of the byte the receiver EXPECTS 
NEXT
 Not the last byte received, the next one expected
 It is CUMULATIVE:
 Acknowledging byte 2001 confirms every byte up to 2000
 So, a lost ACK is repaired by the next one
 A bare ACK carrying no data consumes NO sequence number
 Never itself acknowledged, so numbering it would waste space
ICS 343 Chapter 9.4 - TCP
14

## s15
Sequence Numbers  Data is sent in five segments, each 
carrying 1000 bytes.
 What is the sequence number of 
each segment?
A TCP connection transfers a 
file of 5000 bytes. The first 
byte is numbered 10 001.
ICS 343 Chapter 9.4 - TCP
15
 Solution:
 Segment 1 → 10001 (bytes 10001 –11000)
 Segment 2 → 11001 (bytes 11001 – 12000)
 Segment 3 → 12001 (bytes 12001 -13000)
 Segment 4 → 13001 (bytes 13001 – 14000)
 Segment 5 → 14001 (bytes 14001 – 15000)
Activity

## s16
TCP Segment
A segment is a 20-to-60-byte header plus data.
ICS 343 Chapter 9.4 - TCP
16

## s17
Fields That Matter
 Source and destination port (16 bits each): the same job as in UDP
 Sequence number (32 bits): first data byte of this segment
 Ack number (32 bits): next byte expected from the other end
 HLEN (4 bits): header length in 4-byte WORDS, so 5 to 15.
 5 × 4 = 20 bytes minimum, 15 × 4 = 60 bytes maximum
 Window size (16 bits), rwnd, the advertised receiving window size
 Checksum (16 bits): MANDATORY in TCP, unlike UDP
 Urgent pointer (16 bits): meaningful only when URG flag is set
ICS 343 Chapter 9.4 - TCP
17

## s18
The Control Field — Six Flags
URG, ACK, PSH, RST, SYN, FIN: one or more flags be set at a time
ICS 343 Chapter 9.4 - TCP
18
Q: Which two cannot set together? 
SYN opens a connection while FIN closes it

## s19
Pseudoheader Added to the TCP Segment
As in UDP, IP fields are borrowed for the checksum calculation
ICS 343 Chapter 9.4 - TCP
19

## s20
Checksum: the One Non-Optional Difference
 The TCP checksum covers:
 Pseudoheader — borrowed source and destination IP addresses
 TCP header
 Payload data
 The pseudoheader catches misdelivery:
 Wrong host, or handed to the wrong protocol → checksum fails
 In UDP the checksum is OPTIONAL but MANDATORY in TCP
ICS 343 Chapter 9.4 - TCP
20

## s21
A TCP Connection — Three Phases
 TCP is connection-oriented (three phases):
 1. Connection establishment
 2. Data transfer
 3. Connection termination
 The connection is LOGICAL, not physical:
 TCP uses IP to deliver individual segments
 But TCP controls the connection itself
 Routers know nothing about it — see Figure 9.1
ICS 343 Chapter 9.4 - TCP
21

## s22
Passive Open and Active Open
Server — passive open
 Tells its TCP it is ready to 
accept
 Waits; it cannot initiate
 Willing to accept from any 
machine
 Holds a well-known port
Client — active open
 Requests a connection to a 
specific server
 Initiates the three-way 
handshake
 Must know the server's socket 
address
 Holds an ephemeral port
ICS 343 Chapter 9.4 - TCP
22

## s23
Three-Way Handshake — Step 1: SYN
ICS 343 Chapter 9.4 - TCP
23
After that, connection is now established in both directions

## s24
Step 1 — What the SYN Segment Contains
 SYN flag is set
 Sequence number field carries the client's ISN
 Random, for security — see the duplicate-SYN problem later
 Does NOT contain:
 Ack number — there is nothing to acknowledge yet
 Window size — that comes in step 3
 Data — but consumes one sequence number — one 'imaginary byte'
ICS 343 Chapter 9.4 - TCP
24

## s25
Step 2 — One Segment, Three Jobs
1. SYN for the server's own direction:
 SYN flag set, carrying the server's ISN — here 15,000
2. acknowledges the client's SYN:
 ACK flag set, acknowledgment number 8001
 8001, not 8000 — the SYN consumed sequence number 8000
3. advertises the server's receive window:
 rwnd = 5000
 Consumes one sequence number
ICS 343 Chapter 9.4 - TCP
25

## s26
Step 3 — And Why Three, Not Two
 Client sends an ACK:
 ACK flag set, acknowledgment number 15 001
 Sequence number 8001 — the SYN consumed 8000
 It advertises the client's rwnd = 10,000
 Consumes NO sequence number if it carries no data
 Some implementations let it carry the first chunk of data
 Q: Why three segments? 
ICS 343 Chapter 9.4 - TCP
26
• Each direction must be opened AND acknowledged.
• Two directions × (SYN + ACK) = four events, but two share one 
segment

## s27
C6 — Nobody Is Listening
 A client sends a SYN to a server and the server checks 
the well-known port and finds that no process is 
running on it
 What is the server supposed to do? 
 Why not simply ignore the SYN?
ClassPoint ▸ Short Answer
ICS 343 Chapter 9.4 - TCP
27

## s28
C6 — Solution
 Server sends a segment with the RST flag set
 RST refuses the connection request
 Why not just ignore it?
 The client cannot distinguish 'refused' from 'lost'
 It would keep retransmitting the SYN until its timer finally gave up
 That wastes the client's time and the network's capacity
 An explicit refusal fails fast — the client learns immediately
 This is why a closed port gives 'connection refused' at once
Answer
ICS 343 Chapter 9.4 - TCP
28

## s29
The SYN Flooding Attack
 Handshake has serious vulnerability
 Attacker sends many SYN segments 
with FAKED source IP addresses
 Server assumes each is a genuine active open
 Allocates buffers and state for each one
 Sends SYN + ACK to addresses that do not 
exist
 Half open connections
 Third leg never arrives and resources stay 
allocated, unused, until they time out
 Eventually the server can serve no 
genuine clients (Denial-of-Service 
attack)
ICS 343 Chapter 9.4 - TCP
29

## s30
Defending Against SYN Flooding
 Limit the rate:
 Cap connection requests accepted in a given period
 Blunt — it also turns away genuine clients
 Filter the source:
 Drop datagrams from suspect source IP addresses
 Hard, because the addresses are forged
 SYN cookies — the strongest of the three:
 Postpone allocation until the client is verified
 Encode the state into the ISN the server returns
 Allocate only when the ACK returns carrying that cookie
ICS 343 Chapter 9.4 - TCP
30

## s31
C7 — Which Defence?
 Which SYN-flood defence postpones resource 
allocation until the client is verified?
 A. Limiting connection requests per time period
 B. Filtering unwanted source IP addresses
 C. SYN cookies
ClassPoint ▸ Quick Poll
ICS 343 Chapter 9.4 - TCP
31

## s32
C7 — Solution
 C. SYN cookies.
 The server encodes the connection state into the ISN it returns
 It allocates nothing until the ACK comes back carrying that 
cookie
 Why the others are weaker:
 Rate limiting turns away genuine clients along with attackers
 Source filtering is defeated by forged addresses — the whole 
attack depends on forgery
 SYN cookies invert the cost:
 The attacker must now hold state; the server need not
Answer
ICS 343 Chapter 9.4 - TCP
32

## s33
4-way Handshake Connection Termination
Data flows in both directions, with acknowledgments piggybacked.
ICS 343 Chapter 9.4 - TCP
33

## s34
Connection Termination
Termination, shown here as a three-way handshake.
ICS 343 Chapter 9.4 - TCP
34

## s35
Why Four Segments — or Three
 TCP is full-duplex, so each DIRECTION closes separately.
 The four-segment form:
 1. Client FIN — closes client → server
 2. Server ACK — confirms it
 3. Server FIN — closes server → client
 4. Client ACK — confirms it
 It becomes three when the server piggybacks its FIN onto 
the ACK.
 Possible only if the server has no data left to send
 FIN consumes one sequence number, exactly like a SYN.
ICS 343 Chapter 9.4 - TCP
35

## s36
C8 — Why Four Segments?
 Connection establishment needs three segments. 
Termination needs four —
 or sometimes three. Explain why.
 And explain what has to be true for it to be only three.
ClassPoint ▸ Short Answer
ICS 343 Chapter 9.4 - TCP
36

## s37
C8 — Solution
 TCP is full-duplex, so each DIRECTION must be closed 
separately.
 1. Client FIN — closes client → server
 2. Server ACK — confirms it
 3. Server FIN — closes server → client
 4. Client ACK — confirms it
 It becomes three when the server piggybacks its FIN onto 
its ACK.
 Possible only if the server has NO data left to send
 Compare establishment: there, both SYNs can always be 
combined with an ACK.
 At close, the server may still be mid-transmission — so it may not
Answer
ICS 343 Chapter 9.4 - TCP
37

## s38
Half-Close
One end stops sending while still receiving.
ICS 343 Chapter 9.4 - TCP
38

## s39
TCP States (1 of 2)
State Description
CLOSED No connection exists
LISTEN Passive open received; waiting for SYN
SYN-SENT SYN sent; waiting for ACK
SYN-RCVD SYN + ACK sent; waiting for ACK
ESTABLISHED Connection established; data transfer in progress
FIN-WAIT-1 First FIN sent; waiting for ACK
ICS 343 Chapter 9.4 - TCP
39

## s40
TCP States (2 of 2)
State Description
FIN-WAIT-2 ACK to first FIN received; waiting for second FIN
CLOSE-WAIT First FIN received, ACK sent; waiting for application to close
TIME-WAIT Second FIN received, ACK sent; waiting for 2MSL time-out
LAST-ACK Second FIN sent; waiting for ACK
CLOSING Both sides decided to close simultaneously
ICS 343 Chapter 9.4 - TCP
40

## s41
State Transition Diagram
The client path and the server path through the eleven states.
ICS 343 Chapter 9.4 - TCP
41

## s42
How to Read the Diagram
 Every arrow is labelled with two things:
 What happened (the event received)
 What TCP sent in response (the action)
 Two paths through the diagram:
 Client: CLOSED → SYN-SENT → ESTABLISHED → FIN-WAIT-1 →
… → CLOSED
 Server: CLOSED → LISTEN → SYN-RCVD → ESTABLISHED →
CLOSE-WAIT → …
 ESTABLISHED is really two states, one at each end.
 Dashed lines are the server's path; solid lines the 
client's.
ICS 343 Chapter 9.4 - TCP
42

## s43
Tracing a Half-Close Scenario
Both endpoints walked through the state list for a half-close.
ICS 343 Chapter 9.4 - TCP
43

## s44
Time-Line for a Common Scenario (1 of 2)
Opening: active open vs passive open, then ESTABLISHED at both ends.
ICS 343 Chapter 9.4 - TCP
44

## s45
Time-Line for a Common Scenario (2 of 2)
Closing: the active closer ends in TIME-WAIT, the passive closer in LAST￾ACK.
ICS 343 Chapter 9.4 - TCP
45

## s46
C10 — Two Tabs, One Server
 Alice opens TWO connections from her browser to the 
same HTTP server on Bob's host.
 How can TCP tell the two connections apart?
 What exactly is the unique connection identifier?
ClassPoint ▸ Short Answer
ICS 343 Chapter 9.4 - TCP
46

## s47
C10 — Solution
 The unique identifier is the four-tuple — the socket￾address PAIR:
 local IP, local port, remote IP, remote port
 Alice's two connections share three of the four:
 Her IP, Bob's IP, and Bob's port 80
 They differ in exactly one field:
 Her browser draws a DIFFERENT ephemeral port for each 
connection
 That single differing field separates them completely.
 Note the contrast with UDP:
 UDP demultiplexes on the destination port alone — no four-tuple
Answer
ICS 343 Chapter 9.4 - TCP
47

## s48
Send Window in TCP
The send window: sent-and-acknowledged, sent-not-acknowledged, 
and usable.
ICS 343 Chapter 9.4 - TCP
48

## s49
Opening, Closing and Shrinking
 The window CLOSES when the left wall moves right.
 Caused by an acknowledgment — data has been confirmed 
and can be discarded
 The window OPENS when the right wall moves right.
 Caused by the receiver advertising more space
 The window SHRINKS when the right wall moves LEFT.
 The receiver advertised a smaller window
 Strongly discouraged — see Example 9.9
 Send window size = minimum(rwnd, cwnd).
 Flow control and congestion control, resolved by taking the 
smaller
ICS 343 Chapter 9.4 - TCP
49

## s50
Receive Window in TCP
The receive window is the allocated buffer minus the bytes waiting to 
be read.
ICS 343 Chapter 9.4 - TCP
50

## s51
What rwnd Actually Advertises
 rwnd = allocated buffer size − bytes received but not 
yet consumed.
 If the application reads slowly:
 Unread bytes accumulate, rwnd falls
 The sender is throttled
 If rwnd reaches zero:
 The sender must stop
 Persistence timer prevents deadlock if reopening ACK is lost
 The receiver never has to say 'stop' — it just advertises 
a smaller number.
ICS 343 Chapter 9.4 - TCP
51

## s52
Flow Control
Data flow and the flow-control feedback that regulates it.
ICS 343 Chapter 9.4 - TCP
52

## s53
Flow Control, Isolated
 Flow control balances the rate of production against 
consumption.
 TCP separates flow control from error control.
 Here we assume the channel is error-free
 The feedback loop:
 The receiver advertises rwnd in every segment it sends
 The sender never sends more unacknowledged data than rwnd
 This protects the RECEIVER, not the network.
 Congestion control, protecting the network, comes in §9.4.9
ICS 343 Chapter 9.4 - TCP
53

## s54
Example of Flow Control
how rwnd and the send window change as data and ACKs flow
ICS 343 Chapter 9.4 - TCP
54

## s55
The Window Must 
Not Shrink
 Shrinking means moving the RIGHT wall 
to the left.
 The danger:
 The sender may already have sent data now 
outside the window
 That data cannot be recalled
 The rule that prevents it:
 new ack + new rwnd ≥ last ack + last rwnd
 Right wall may never move left
 Receiver may open the window, or leave it —
never close it
Why is shrinking the send 
window strongly 
discouraged?
ICS 343 Chapter 9.4 - TCP
55

## s56
Window Shutdown — rwnd = 0
 Shrinking the window is forbidden — with ONE 
exception.
 The receiver may SHUT the window by advertising 
rwnd = 0.
 It wants no data for a while — typically its buffer is full
 The sender does not shrink its window. It STOPS 
sending,
 …until a new advertisement reopens the window
 Even with the window shut, the sender may send a 1-
byte PROBE.
 Probing prevents deadlock — the persistence timer, §9.4.10
ICS 343 Chapter 9.4 - TCP
56

## s57
Silly Window Syndrome
 The problem: data crawls across in TINY segments.
 A slow sending application — it writes 1 byte at a time
 A slow receiving application — it reads 1 byte at a time
 Why it hurts — one byte of data costs:
 20-byte TCP header + 20-byte IP header → a 41-byte 
datagram
 Overhead 41 / 1 — before any link-layer header is added
 The window works, but 'sillily': tiny windows, 
advertised and filled a byte at a time.
 Two causes, so two cures — one at each end.
ICS 343 Chapter 9.4 - TCP
57

## s58
Curing the Syndrome at Each End
Sender: Nagle's algorithm
 Send the first piece at once, 
even 1 byte
 Then collect data until 
EITHER:
 an ACK arrives, OR
 a full segment (MSS) is ready
 Repeat for the rest of the 
transfer
 Self-tuning: 
 fast writer → full segments; 
slow writer → small ones
Receiver: two remedies
 Clark's solution: ACK at once, 
but advertise rwnd = 0
 until an MSS fits, or half the 
buffer is free
 Delayed ACK: hold the ACK 
until space builds up
 Sender cannot slide, so it stops
 Bonus: fewer ACKs. Cap: 500 ms
ICS 343 Chapter 9.4 - TCP
58

## s59
FSM for TCP Flow Control (Sender)
Instructor-drawn from Fig. 9.38, §9.4.7 and §9.4.10. Window = rwnd; errors and cwnd ignored.
Ready
window open
Blocking
window full
Probing
rwnd = 0
Start
Bytes from the process
[window not full]
Send; Sn = Sn + length Window full
bytes in flight = rwnd: stop
ACK arrives, rwnd > 0
Slide window; window = rwnd ACK, rwnd = 0
Start persistence
timer
ACK, rwnd > 0
Stop timer;
window = rwnd
Persistence timer expires
Send a 1-byte probe; 
double the timer (max 60 s)
ICS 343 Chapter 9.4 - TCP
59

## s60
Error Control — the Three Tools
 TCP is reliable: the stream arrives in order, without 
error, with nothing lost or duplicated.
 Three tools do all the work:
 Checksum — detects corruption; corrupted segments are 
discarded
 Acknowledgment — confirms receipt; cumulative, and 
sometimes selective
 Time-out — detects silence; triggers retransmission
 Nothing else is needed.
 Every reliability guarantee is built from these three
ICS 343 Chapter 9.4 - TCP
60

## s61
Rules for Generating ACKs — Rules 1 and 2
 Rule 1 — piggyback whenever possible
 When A sends data to B, it includes ack
➢ Fewer segments, less traffic
 Rule 2 — delay ack when there is nothing to say
 Receiver has no data to send
 In-order segment arrives and previous one was already ack'ed
 Wait for another segment, or up to 500 ms
➢ Fewer ACK segments
ICS 343 Chapter 9.4 - TCP
61

## s62
Rule 3 — Never More Than Two Outstanding
 Rule 3 — ack immediately if previous in-order segment 
is still unack'ed
 never more than two unack'ed in-order segments
 Why the limit?
 A delayed ACK may make the sender's timer expire
 The sender would retransmit data that arrived perfectly well
 That needless retransmission would add to congestion
 Rule 2 saves traffic but Rule 3 bounds risk of Rule 2
ICS 343 Chapter 9.4 - TCP
62

## s63
Rules 4 and 5 — When Something Is Missing
 Rule 4 — out-of-order segment arrives with a HIGHER 
number than expected
 Send ACK immediately, announcing the next EXPECTED byte
 The arriving segment is buffered, not delivered
 These duplicate ACKs are what trigger fast retransmission
 Rule 5 — missing segment finally arrives
 Send ACK immediately to announce new next-expected byte
 This tells the sender the gap is filled
ICS 343 Chapter 9.4 - TCP
63

## s64
Rule 6 — Duplicates
 Rule 6 — duplicate segment arrives
 Discard the segment
 But send ack immediately to announce next expected byte
 Why acknowledge something you just discarded?
 Because duplicate usually means sender never got the first ACK
 Sending it again resolves the confusion
 All six rules exist to keep the sender's picture accurate
ICS 343 Chapter 9.4 - TCP
64

## s65
Sender-Side FSM
Simplified TCP sender: 
two states, Ready and Blocking. All arithmetic is modulo 2³².
ICS 343 Chapter 9.4 - TCP
65

## s66
Reading the Sender FSM
 Ready — bytes arrive from the process:
 Make a segment (seqNo = Sn
), keep a copy, send it
 First in the queue? Start the timer. Sn = Sn + length
 Window full? → Blocking
 In EITHER state:
 Time-out → resend the front segment; reset the timer
 New ACK → slide the window (Sf = ackNo); Blocking → Ready
 Duplicate ACK → dupNo + 1; at 3, resend the front segment
 Corrupted ACK → discard it
ICS 343 Chapter 9.4 - TCP
66

## s67
Receiver-Side FSM
Simplified TCP receiver: 
one state, Ready — every event is a self-loop.
ICS 343 Chapter 9.4 - TCP
67

## s68
Reading the Receiver FSM
 Expected, error-free segment:
 Buffer it; Rn = Rn + length
 Delay timer running? Stop it; send a cumulative ACK (Rule 3)
 Otherwise start the ACK-delaying timer (Rule 2)
 Delay timer expires → send the delayed ACK.
 Out of order → store it; DUPLICATE ACK (Rule 4).
 Duplicate / outside window → discard; dup ACK (Rule 6).
 Corrupted segment → discard, no reply.
 Process reads k bytes → deliver; slide the window.
ICS 343 Chapter 9.4 - TCP
68

## s69
Normal Operation
Bidirectional data with piggybacked, delayed acknowledgments — Rules 
1 and 2 at work.
ICS 343 Chapter 9.4 - TCP
69

## s70
Lost Segment
Segment 701–800 is lost; 801–900 is buffered, and the time-out repairs 
the gap.
ICS 343 Chapter 9.4 - TCP
70

## s71
Fast Retransmission
Three duplicate ACKs trigger retransmission 
without waiting for the timer
ICS 343 Chapter 9.4 - TCP
71

## s72
Lost Acknowledgment
A lost ACK is repaired by the next one 
(acknowledgments are cumulative)
ICS 343 Chapter 9.4 - TCP
72

## s73
Lost Acknowledgment Corrected by Retransmission
When no later ACK arrives, 
the timer expires and the segment is resent.
ICS 343 Chapter 9.4 - TCP
73

## s74
Congestion Control
 Congestion is NETWORK problem, not a receiver problem.
 TCP adds a second window: the congestion window, cwnd.
 rwnd is set by the receiver — flow control
 cwnd is computed by the sender — congestion control
 Sender obeys both:
actual window size = minimum (rwnd, cwnd)
 Receiver never knows cwnd exists 
 Network never knows rwnd exists
ICS 343 Chapter 9.4 - TCP
74

## s75
Detecting Congestion
 The network never tells TCP it is congested.
 TCP must INFER congestion from what it observes
 Two signals, meaning different things:
 Time-out with no ACK → severe congestion
 Three duplicate ACKs → mild congestion
 Why do they differ?
 Duplicate ACKs prove segments are still getting through
 Silence proves nothing is getting through
 TCP therefore reacts more drastically to a time-out.
ICS 343 Chapter 9.4 - TCP
75

## s76
Slow Start — Exponential Increase
cwnd doubles each round-trip time until it reaches ssthresh.
ICS 343 Chapter 9.4 - TCP
76

## s77
Congestion Avoidance — Additive Increase
Past ssthresh, cwnd grows by one MSS per round-trip time.
ICS 343 Chapter 9.4 - TCP
77

## s78
FSM for Taho TCP
Taho TCP: two states — slow start and congestion avoidance.
ICS 343 Chapter 9.4 - TCP
78

## s79
Example — Taho TCP
Taho: every congestion signal sends cwnd back to 1 MSS and restarts 
slow start.
ICS 343 Chapter 9.4 - TCP
79

## s80
FSM for Reno TCP
Reno adds a third state, fast recovery, entered on three duplicate 
ACKs.
ICS 343 Chapter 9.4 - TCP
80

## s81
Example — Reno TCP
Reno adds fast recovery: 
three duplicate ACKs halve the window instead of resetting it.
ICS 343 Chapter 9.4 - TCP
81