# ch9-2-udp (261-Ch09-3-UDP.pdf, 35 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Transport Layer: UDP
These slides are based on:
Chapter 9.3, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & I Putu Raharja

## s02
Learning Outcomes
 By the end of this module, you will be able to:
 Explain the User Datagram Protocol (UDP)
 We will cover:
 User datagram format
 UDP Services — what UDP does, and what it refuses to do
 UDP Applications — when 'unreliable' is the right choice
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 2

## s03
Recap: Where UDP Sits
UDP, TCP and SCTP all sit directly on IP.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 3

## s04
What Is UDP?
 A very simple TL protocol, with minimal overhead
 UDP is a connectionless and unreliable (best effort) 
 No connection establishment or teardown
 No acknowledgments or retransmissions
 No sequencing or reordering
 No flow control or congestion control 
 UDP adds only a few services beyond IP:
 Process-to-process delivery using port numbers
 Error detection using a checksum (optional)
Uses checksum to detect errors only; but does not correct 
errors or recover lost/corrupted datagrams
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 4

## s05
Why Would Anyone Choose UDP?
 TCP's additional services are not free
 Reliability, ordering, and connection management introduce delay, 
overhead, and state
 UDP may be preferred when low latency matters more 
than perfect delivery (e.g. voice and video transmission)
 No connection setup → data can be sent immediately
 No retransmission delays → late data may be worse than lost data
 Small header → only 8 bytes
 No connection state → simple and lightweight
 Application controls how, or whether, to handle loss and recovery
 The key tradeoff: 
 TCP: reliability and ordered delivery, at additional cost
 UDP: low overhead and greater application control, but no 
delivery guarantees
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 5

## s06
User Datagram Packet Format
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 6

## s07
The Port Number Fields
 Source port number (16 bits):
 The port of the process that sent the datagram
 On a client it is ephemeral; on a server it is well known
 Destination port number (16 bits):
 The port of the process that should receive it
 This is the field the receiving UDP demultiplexes on
 Together with the two IP addresses they form the 
socket-address pair.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 7

## s08
The Length and Checksum Fields
 Total length (16 bits):
 Length of the WHOLE user datagram — header plus data
 Range 8 to 65 535 bytes
 Checksum (16 bits):
 Detects corruption in the header, the data AND a pseudoheader
 Optional in UDP — all 0s means 'not calculated’
 No sequence number and no acknowledgment number
 UDP can detect corruption, but never loss, duplication or 
reordering
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 8

## s09
Working with the Length Field
 The header is always 8 bytes — it never varies.
 So, the arithmetic is simple:
 data length = total length − 8
 Q: If total length = 28 bytes, the data size? 
 28 − 8 = 20 bytes
 Note the redundancy: IP already carries a length field
 UDP repeats it so TL is independent of IP's header
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 9

## s10
Well-Known Ports — the UDP Column (1 of 2)
Port Protocol UDP TCP Description
7 Echo ✓ ✓ Echoes back a received datagram
9 Discard ✓ ✓ Discards any datagram that is received
11 Users ✓ ✓ Active users
13 Daytime ✓ ✓ Returns the date and the time
17 Quote ✓ ✓ Returns a quote of the day
19 Chargen ✓ ✓ Returns a string of characters
20 FTP-data ✓ File Transfer Protocol
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 10

## s11
Well-Known Ports — the UDP Column (2 of 2)
Port Protocol UDP TCP Description
21 FTP-21 ✓ File Transfer Protocol
23 TELNET ✓ Terminal Network
25 SMTP ✓ Simple Mail Transfer Protocol
53 DNS ✓ ✓ Domain Name System
67 DHCP ✓ ✓ Dynamic Host Configuration Protocol
69 TFTP ✓ ✓ Trivial File Transfer Protocol
80 HTTP ✓ Hypertext Transfer Protocol
111 RPC ✓ ✓ Remote Procedure Call
123 NTP ✓ ✓ Network Time Protocol
161 SNMP-server ✓ Simple Network Management Protocol
162 SNMP-client ✓ Simple Network Management Protocol
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 11

## s12
Example
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 12
Assume the contents of UDP header in hex format
 CB84000D001C001C 
a. What is the source port number?
b. What is the destination port number?
c. What is the total length of the user datagram?
d. What is the length of the data?
e. Is the packet directed from a client to a server or vice versa?
f. What is the client process?
(CB84)16 = 52,100
(000D)16 = 13
(001C)16 = 28 bytes
28 - 8 = 20 bytes
From client to server (dst port 13)
Port 13 is Daytime

## s13
UDP Services — the Checklist
 What does UDP provide?
 Process-to-process communication — YES, via port numbers
 Connectionless service — YES, that is the design
 Flow control — NO
 Error control — checksum only; no recovery
 Congestion control — NO
 Encapsulation, queuing, multiplexing/demultiplexing — YES
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 13
UDP is an example of the connectionless simple protocol we discussed 
earlier with theexception of an optional checksum added to packets for 
error detection

## s14
Process-to-Process Communication
UDP delivers to a process using a socket address: IP address + port number.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 14

## s15
Connectionless Service
 Each user datagram is an INDEPENDENT datagram.
 No relationship to the datagram before or after it
 No connection state is kept at either end
 Consequences:
 Datagrams may arrive out of order — UDP will not reorder them
 No setup delay: the first datagram carries real data immediately
 DNS uses the services of UDP when sending short request 
to receive quick response 
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 15

## s16
The Cost: No Reassembly of Long Messages
 UDP will not split a long message for you.
 The message must fit in ONE user datagram
 If the application splits it into several datagrams:
 They may arrive out of order
 The receiving application must reorder them itself
 UDP offers no help at all
 So UDP suits SHORT exchanges — a request and a reply.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 16

## s17
No Flow Control
 UDP has no flow control and no window mechanism.
 The consequence:
 The receiver's queue may overflow
 Overflowing datagrams are silently discarded
 The sender is never told
 The application must handle overflow itself — or 
tolerate the loss.
 There is no way for a UDP receiver to say 'slow down'.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 17

## s18
Error Control: Detection Only
 UDP has NO error control except the checksum.
 It cannot detect:
 A lost datagram — there are no sequence numbers and no 
timer
 A duplicated datagram — for the same reason
 It can detect:
 A corrupted datagram — through the checksum
 And its only response to corruption is to discard the 
datagram.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 18

## s19
Silent Discard
 When the receiver detects a checksum error:
 The user datagram is silently discarded
 No error message is sent back
 The sending application is never informed
 From the application's point of view, a corrupted 
datagram and a lost datagram look identical: nothing 
arrives.
 If the app needs to know, the application must check.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 19

## s20
Typical Applications of UDP
 UDP is suitable for a process that requires simple request-response 
communication with little concern for flow and error control. 
 not usually used for a process such as FTP that needs to send bulk data 
 UDP is a suitable transport protocol for multicasting
 Multicasting capability is embedded in UDP but not in TCP software
 UDP is used for management processes such as SNMP
 UDP is used for some route updating protocols, 
 e.g. Routing Information Protocol (RIP) 
 UDP is normally used for interactive real-time applications 
 cannot tolerate uneven delay between sections of a received message
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 20

## s21
Pseudoheader for Checksum Calculation
The pseudoheader borrows fields from the IP header, purely for the checksum.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 21

## s22
Why a Pseudoheader?
 The checksum covers three things:
 The pseudoheader (borrowed IP fields)
 The UDP header
 The data
 The borrowed fields are the source and destination IP 
addresses.
 So a datagram delivered to the WRONG HOST fails its checksum
 The protocol field (17 for UDP) is included too.
 So a packet handed to the wrong PROTOCOL fails its checksum
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 22

## s23
Activity: Calculate UDP checksum 
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 23
Calculate checksum then discuss why these fields included in L4 checksum? Why 
15 is repeated? How UDP knows IP addresses despite being at different layers?

## s24
The Optional Checksum
 UDP's checksum is OPTIONAL. Three cases:
 Not calculated → the sender transmits all 0s
 Calculated, complement is all 0s → the sender transmits all 1s
 Calculated, result is all 1s → transmitted as is
 Why the special case?
 All 0s already means 'no checksum' — so a genuine all-0s result 
must be sent as all 1s to avoid the ambiguity
 A computed sum of all 0s can never occur:
 Some pseudoheader fields are always non-zero
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 24

## s25
Congestion Control and Encapsulation
 Congestion control:
 UDP provides NONE
 Its datagrams are small and 
usually few
 So UDP rarely causes 
congestion by itself
 But a high-rate UDP flow 
can starve TCP flows
 Encapsulation:
 UDP receives a message 
through a socket
 It adds the 8-byte header
 It passes the datagram to IP
 At the receiver, the reverse
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 25

## s26
Queuing in UDP
 Queues are associated with PORTS, not with connections
 created when the process starts, and destroyed when ends
 Each process gets an outgoing and an incoming queue.
 Outgoing: datagrams waiting to be sent
 Incoming: datagrams waiting to be read
 If incoming queue overflows, UDP discards the datagram
 And asks ICMP to send a 'port unreachable' message
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 26

## s27
Queuing in UDP for multiple processes 
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 27

## s28
Multiplexing and Demultiplexing
One UDP serves many processes; 
the destination port number is the only demultiplexing key.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 28

## s29
UDP Demultiplexing — One Key Only
 TCP demultiplexes on the full four-tuple:
 source IP, source port, destination IP, destination port
 UDP demultiplexes on the destination port alone.
 Every datagram sent to that port reaches the same socket
 No matter which host sent it
 That is why one UDP socket can serve thousands of 
clients:
 A DNS server needs exactly one socket on port 53
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 29

## s30
Example
 a. The sender decides not to 
include the checksum.
 b. The sender includes it, and the 
sum is all 1s.
 c. The sender includes it, and the 
sum is all 0s.
What value is sent in the 
checksum field in each 
of these hypothetical 
situations?
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 30
Ans:
a. All 0s —for 'not calculated'
b. All 1s — complementing all 1s gives all 0s, which would be mistaken for case 
(a), so it is complemented again
c. Impossible — some pseudoheader fields are always non-zero

## s31
DNS and SMTP: Which TL protocol? 
DNS — uses UDP
 A short request, a short reply
 Each fits in one user 
datagram
 One message in each 
direction
 So out-of-order delivery is a 
non-issue
 A quick response is what 
matters
SMTP — cannot use UDP
 Messages are long, often 
multimedia
 They will not fit in one 
datagram
 The application would have 
to split them
 The pieces may arrive out of 
order
 The receiver may not be able 
to reorder
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 31

## s32
What Actually Decided It
 For DNS the deciding service was SPEED:
 No handshake, so the answer arrives in one round trip
 Connectionless costs nothing when there is only one message 
each way
 For SMTP the deciding service was ORDERED, 
COMPLETE DELIVERY:
 A long message must be split, reordered and reassembled
 And e-mail does not need a fast reply — extra delay is 
acceptable
 Choose the protocol by naming the ONE service that 
decides it.
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 32

## s33
Download and Skype: Which TL protocol? 
Large file download — needs 
TCP
 Nothing may be missing or 
corrupted
 We open the file only when it 
is whole
 Delay between parts does not 
matter
 Reliability beats timeliness
Real-time Skype — prefers 
UDP
 Audio and video are sent as 
frames
 Resending a frame breaks 
synchronisation
 The viewer would see a 
frozen screen
 A lost frame blanks a tiny 
area briefly
 Timeliness beats reliability
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 33

## s34
The Rule Behind All Four Examples
 Ask one question: what is the cost of a LATE packet?
 If a late packet is merely inconvenient:
 Use TCP — repair the loss and accept the delay
 If a late packet is USELESS when it arrives:
 Use UDP — the retransmission would arrive too late to help
 For real-time media, a retransmitted frame has 
already been passed by.
 Sending it again is worse than never sending it
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 34

## s35
Activity: Pick the Transport Protocol
 For each application, name the protocol AND the 
one service that decides it:
 1. A DHCP client requesting an IP address at boot
 2. A student submitting a 40 MB assignment file
 3. An online multiplayer game sending player positions 30 
times a second
 4. An SNMP manager polling a router for a counter value
ICS343-Fundamentals of Computer Networks - Chap-9.3 - UDP
9.3- 35