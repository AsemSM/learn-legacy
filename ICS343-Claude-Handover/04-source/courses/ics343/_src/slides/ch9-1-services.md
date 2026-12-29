# ch9-1-services (261-Ch09-1-2-TL_Protocol_Services.pdf, 31 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Transport Layer: Services & Protocols
These slides are based on:
Chapter 9.1-9.2, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & I Putu Raharja

## s02
Learning Outcomes
 By the end of this module, you will be able to:
 Explain Transport-Layer (L4) Services
 Explain Transport-Layer (L4) Protocols
 We will cover:
 Transport-Layer Services — the eight duties of the layer
 Transport-Layer Protocols — UDP and TCP in the TCP/IP suite
 Next modules on TL will present UDP and TCP in detail
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 2

## s03
Transport Layer? 
Transport Layer ISO OSI TCP ports UDP datagram
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 3
Transport layer provides end-to-end communication between processes 
running on different devices (Alice and Bob) – process to process delivery
Analogy: Post Office

## s04
Logical Connection at the Transport Layer
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 4
Physical path:
Passes through every router 
and switch on the way
Each hop uses the network, 
data-link and physical layers
Logical connection:
Exists only between the two 
transport layers — end to end
Routers have no transport 
layer; they never open a 
segment
Consequence: the transport 
layer is implemented in the 
hosts, not in the network.

## s05
Logical Connection at the Transport Layer
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 5
Physical path:
Passes through every router 
and switch on the way
Each hop uses the network, 
data-link and physical layers
Logical connection:
Exists only between the two 
transport layers — end to end
Routers have no transport 
layer; they never open a 
segment
Consequence: the transport 
layer is implemented in the 
hosts, not in the network.

## s06
Two Different Domains
Network Layer
 Host-to-host delivery
 Addresses: IP addresses
 Domain ends at the 
destination host
 Cannot tell which process the 
data is for
Transport Layer
 Process-to-process delivery
 Addresses: port numbers
 Domain runs process to 
process
 Delivers to the correct 
running program
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 6

## s07
Process-to-Process Communication
 The first duty of a transport-layer protocol.
 A process is an application-layer entity — a running 
program — that uses the transport layer.
 Client/server paradigm:
 A local host runs a client process
 A remote host runs a server process
 Both are identified by their port numbers
 Network layer alone cannot do this: it stops at the host
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 7

## s08
Addressing: Port Numbers
Daytime client on port 52 000 talking to the Daytime server on port 13
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 8

## s09
IP Addresses versus Port Numbers
The IP address selects the host; the port number selects the process on that host.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 9

## s10
Socket Address
Socket address = IP address + port number.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 10

## s11
ICANN Ranges
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 11

## s12
Well-Known Ports (1 of 2)
Port Protocol UDP TCP Description
7 Echo ✓ ✓ Echoes back a received datagram
9 Discard ✓ ✓ Discards any datagram that is received
11 Users ✓ ✓ Active users
13 Daytime ✓ ✓ Returns the date and the time
17 Quote ✓ ✓ Returns a quote of the day
19 Chargen ✓ ✓ Returns a string of characters
20 FTP-data ✓ File Transfer Protocol
Some well-known ports used with UDP and TCP.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 12

## s13
Well-Known Ports (2 of 2)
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
Note the ports served by only one protocol.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 13

## s14
Encapsulation and Decapsulation
The message is encapsulated in a packet at the sender and 
decapsulated at the receiver.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 14

## s15
Encapsulation and Decapsulation — The Steps
 At the sender:
 The process passes a message through a socket
 The transport layer adds its header — a packet is formed
 The packet is handed to the network layer
 At the receiver:
 The transport layer receives the packet from the network layer
 The header is removed and checked
 The message is delivered through the socket to the correct process
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 15

## s16
Multiplexing and Demultiplexing
One client with three processes; two servers. 
Multiplexing at the sender, demultiplexing at the receiver.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 16

## s17
Why Multiplexing Is Needed
 Multiplexing (sender side):
 Many processes share one transport-layer protocol
 Each message gets a header with its source and destination 
port
 Demultiplexing (receiver side):
 One transport protocol serves many processes
 The destination port number selects the process
 Without port numbers the receiving host could not tell 
the three streams apart.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 17

## s18
Flow Control: Pushing or Pulling
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 18
Pushing (producer-driven):
Sender delivers whenever it has data
Receiver may be overwhelmed
Flow control IS required
Feedback needed: 'stop' / 'you may 
send'
Pulling (consumer-driven):
Receiver requests data when ready
Receiver is never overwhelmed
Flow control NOT required
The request itself is the control

## s19
Flow Control at the Transport Layer
Buffers at both ends and the two feedback paths that flow control needs.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 19

## s20
Buffers and Feedback
 Why buffers exist:
 The producing process and the consuming process work at 
different rates
 A buffer is a set of memory locations holding packets
 The two cases of flow control:
 From the receiving transport layer to the sending transport 
layer
 From the sending transport layer to its own application layer
 Flow control protects the RECEIVER — it is not about 
the network.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 20

## s21
Error Control at the Transport Layer
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 21
Four things can go wrong:
Corrupted packets — detected by a checksum
Lost packets — detected by a timer expiring
Duplicated packets — detected by sequence numbers
Out-of-order packets — reordered using sequence numbers
Three tools used for error control:
Sequence numbers, acknowledgments, and retransmission

## s22
Sequence Numbers and the Modulo Rule
 Each packet carries a sequence number
 Numbers are not unlimited — header field has fixed size
 Numbering therefore wraps around:
0, 1, ..., 2
𝑚 − 1, 0, 1, ...
 The rule:
 Sequence number range must be larger than the window size
 Otherwise, the receiver cannot tell a new packet from a 
retransmission
 Acknowledgment numbers tell the sender what the 
receiver expects NEXT
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 22

## s23
Sliding Window — Circular Format
The sliding window drawn as a circle, 
showing the wrap-around of sequence numbers.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 23

## s24
Sliding Window — Linear Format
The same window drawn linearly — the representation most protocols use.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 24

## s25
Congestion Control
 Congestion occurs when the load exceeds the capacity 
of the network.
 Load = number of packets sent into the network
 Capacity = number of packets the network can handle
 Congestion happens in any system that involves 
waiting.
 Routers and switches hold queues — buffers before and after 
processing
 A freeway at rush hour is the same phenomenon
 Congestion control keeps the load below the capacity.
 Flow control protects the receiver. Congestion control 
protects the NETWORK.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 25

## s26
Connectionless Service
Packets are independent; they may arrive out of order.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 26

## s27
Connection-Oriented Service
Connection establishment, data transfer, connection teardown.
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 27

## s28
The Transport Layer in the TCP/IP Suite
TCP and UDP are the two protocols this course examines in detail 
(Modules 2 and 3).
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 28

## s29
FSM View of the Two Services
Connectionless and connection-oriented service 
represented as finite state machines
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 29

## s30
Which Protocol?
Choose UDP when
 The exchange fits in one 
packet
 A quick response matters 
more than reliability
 Losing a packet is survivable
 Overhead must stay minimal
Choose TCP when
 The message is long and must 
be split
 Order and completeness are 
required
 Loss must be repaired 
automatically
 Delay is acceptable
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 30
Give Examples of Various Applications for Each?

## s31
Summary
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9.1+2- 31