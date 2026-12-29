# Chapter 9 · Transport Layer

## 9.7.2 Questions

### Q9-1

Assume we have a set of dedicated computers in a system, each designed to perform only a single task. Do we still need host-to-host and process-to-process communication and two levels of addressing?

### Q9-2

Operating systems assign a process number to every running application program. Can you explain why these process numbers cannot be used instead of port numbers?

### Q9-3

Assume you need to write and test a client/server application program on two hosts you have at home.

- **a.** What is the range of port numbers you would choose for the client program?
- **b.** What is the range of port numbers you would choose for the server program?
- **c.** Can the two port numbers be the same?

### Q9-4

Assume a new organization needs to create a new server process and allow its customers to access the organization site using that process. How should the port number for the server process be selected?

### Q9-5

Can you explain why some transport-layer packets may be received out of order in the Internet?

### Q9-6

Can you explain why some transport-layer packets may be lost in the Internet?

### Q9-7

Can you explain why some transport-layer packets may be duplicated in the Internet?

### Q9-8

Some of the application programs can use the services of two transport-layer protocols (UDP or TCP). When a packet arrives at the destination, how can the computer find which transport layer is involved?

### Q9-9

A client residing on a host with IP address 122.45.12.7 sends a message to the corresponding server residing on a host with IP address 200.112.45.90. If the well-known port is 161 and the ephemeral port is 51,000, what are the pair of socket addresses used in this communication?

### Q9-10

UDP is a message-oriented protocol. TCP is a byte-oriented protocol. If an application needs to protect the boundaries of its message, which protocol should be used, UDP or TCP?

### Q9-11

Assume a private internet, which uses point-to-point communication between the hosts and needs no routing, has totally eliminated the use of the network layer. Can this internet still benefit from the service of UDP or TCP? In other words, can user datagrams or segments be encapsulated in the Ethernet frames?

### Q9-12

Assume a private internet uses a protocol suite totally different from the TCP/IP protocol suite. Can this internet still use the service of UDP or TCP as an end-to-end vehicle of message communication?

### Q9-13

Can you explain why we need four (or sometimes three) segments for connection termination in TCP?

### Q9-14

In TCP, some segment types can be used only for control; they cannot be used to carry data at the same time. Define some of these segments.

### Q9-15

In TCP, how do we define the sequence number of a segment (in each direction)? Consider two cases: the first segment and other segments.

### Q9-16

In TCP, we have two consecutive segments. Assume the sequence number of the first segment is 101. What is the sequence number of the next segment in each of the following cases?

- **a.** The first segment does not consume any sequence numbers.
- **b.** The first segment consumes 10 sequence numbers.

### Q9-17

In TCP, how many sequence numbers are consumed by each of the following segments?

- **a.** SYN
- **b.** ACK
- **c.** SYN + ACK
- **d.** Data

### Q9-18

Explain why in TCP each SYN, SYN + ACK, and FIN segment consumes a sequence number, but an ACK segment carrying no data does not consume a sequence number.

### Q9-19

Looking at the TCP header (Figure 9.23), we find that the sequence number is 32 bits long, while the window size is only 16 bits long. Does this mean that TCP is closer to the Go-Back-N or Select-Repeat protocol in this respect?

![Figure 9.23](figures/figure-9.23.png)

### Q9-20

The maximum window size of the TCP was originally designed to be 64 kbytes (which means 64 × 1024 = 65,536 or actually 65,535). Can you think of a reason for this?

### Q9-21

What is the maximum size of the TCP header? What is the minimum size of the TCP header?

### Q9-22

In TCP, does a SYN segment open a connection in only one direction or in both directions?

### Q9-23

In TCP, does a FIN segment close a connection in only one direction or in both directions?

### Q9-24

In TCP, what type of flag can totally close the communication in both directions?

### Q9-25

Most of the flags can be used together in a segment. Give an example of two flags that cannot be used simultaneously because they are ambiguous.

### Q9-26

Assume a client sends a SYN segment to a server. When the server checks the well-known port number, it finds that no process defined by the port number is running. What is the server supposed to do in this case?

### Q9-27

Can you explain how TCP, which uses the services provided by the unreliable IP, can provide reliable communication?

### Q9-28

We said that TCP provides a connection-oriented service between the two application programs. A connection in this case needs a connection identifier that distinguishes one connection from another. What do you think the unique connection identifier is in this case?

### Q9-29

Assume Alice uses her browser to open two connections to the HTTP server running on Bob’s server. How can these two connections be distinguished by the TCP?

### Q9-30

We used passive open and active open terms in discussing a connection-oriented communication using TCP. Assume there is a telephone conversation between Alice and Bob. Because a telephone conversation is an example of a connection-oriented communication, assume Alice calls Bob and they talk on the telephone. Who is making a passive open connection in this case? Who is making an active open connection in this case?

### Q9-31

In TCP, can the sender window be smaller, larger, or the same size as the receiver window?

### Q9-32

Can you mention some tasks that can be done by one or a combination of TCP segments?

### Q9-33

In a TCP segment, what does a sequence number identify?

### Q9-34

In a TCP segment, what does an acknowledgment number identify?

### Q9-35

Is the use of checksum for error control optional or mandatory in the following?

- **a.** UDP
- **b.** TCP

### Q9-36

Assume a TCP server expects to receive byte 2001, but it receives a segment with sequence number 2200. What is the reaction of the TCP server to this event? Can you justify the reaction?

### Q9-37

Assume a TCP client expects to receive byte 2001, but it receives a segment with sequence number 1201. What is the reaction of the TCP client to this event? Can you justify the reaction?

### Q9-38

Assume a TCP server is missing bytes 2001 to 3000. The server receives a segment with sequence number 2001 that carries 400 bytes. What is the reaction of the TCP server to this event? Can you justify the reaction?

### Q9-39

Assume a TCP server is expecting to receive byte 2401. It receives a segment with the sequence number 2401 that carries 500 bytes. If the server has no data to send at this moment and has not acknowledged the previous segment, what is the reaction of the TCP server to this event? Can you justify the reaction?

### Q9-40

Assume a TCP client is expecting to receive byte 3001. It receives a segment with the sequence number 3001 that carries 400 bytes. If the client has no data to sent at this moment and has acknowledged the previous segment, what is the reaction of the TCP client to this event? Can you justify the reaction?

### Q9-41

Assume a TCP server is expecting to receive byte 6001. It receives a segment with the sequence number 6001 that carries 2000 bytes. If the server has bytes 4001 to 5000 to send, what should the reaction of the TCP server be to this event? Can you justify the reaction?

### Q9-42

The first rule of generating ACKs for TCP is not shown in either Figure 9.38 or 3.60. Can you explain the reason for this?

> **Source note.** The supplied PDF has no Figure 3.60. Figure 9.39 appears with Figure 9.38 in the discussion of ACK generation.

![Figure 9.38](figures/figure-9.38.png)

![Figure 9.39](figures/figure-9.39.png)

### Q9-43

Which of the six rules we described for ACK generation in TCP can be applied to the case when a server receives a SYN segment from a client?

### Q9-44

Which of the six rules we described for ACK generation in TCP can be applied to the case when a client receives a SYN + ACK segment from a server?

### Q9-45

Which of the six rules we described for ACK generation can be applied to the case when a client or a server receives a FIN segment from the other end?

### Q9-46

In SCTP, a packet is carrying two DATA chunks, each containing 22 bytes of user data. What is the size of each DATA chunk? What is the total size of the packet?

### Q9-47

In SCTP, a SACK chunk reports the receipt of three out-of-order data chunks and five duplicate data chunks. What is the total size of the chunk in bytes?

### Q9-48

In SCTP, a packet is carrying a COOKIE ECHO message and a DATA chunk. If the size of the cookie is 200 bytes and that of the user data is 20 bytes, what is the size of the packet?

### Q9-49

In SCTP, a packet is carrying a COOKIE ACK message and a DATA chunk. If the user data is 20 bytes, what is the size of the packet?

### Q9-50

In SCTP, the value of the cumulative TSN in a SACK is 23. The value of the previous cumulative TSN in the SACK was 29. What is the problem?

## 9.7.3 Problems

### P9-1

Compare the range of 16-bit addresses, 0 to 65,535, with the range of 32-bit IP addresses, 0 to 4,294,967,295 (discussed in Chapter 7). Why do we need such a large range of IP addresses, but only a relatively small range of port numbers?

### P9-2

Explain why ICANN has divided the port numbers into three groups: well-known, registered, and dynamic.

### P9-3

A sender sends a series of packets to the same destination using 5-bit sequence numbers. If the sequence numbers start with 0, what is the sequence number of the 100th packet?

### P9-4

Answer the following questions:

- **a.** What is the minimum size of a UDP user datagram?
- **b.** What is the maximum size of a UDP user datagram?
- **c.** What is the minimum size of the application-layer payload data that can be encapsulated in a UDP user datagram?
- **d.** What is the maximum size of the application-layer payload that can be encapsulated in a UDP user datagram?

### P9-5

A client uses UDP to send data to a server. The data length is 16 bytes. Calculate the efficiency of this transmission at the UDP level (ratio of useful bytes to total bytes).

### P9-6

The following is a dump (contents) of a UDP header in hexadecimal format.

```text
0045DF0000580000
```

- **a.** What is the source port number?
- **b.** What is the destination port number?
- **c.** What is the total length of the user datagram?
- **d.** What is the length of the data?
- **e.** Is the packet directed from a client to a server, or vice versa?
- **f.** What is the application-layer protocol?
- **g.** Has the sender calculated a checksum for this packet?

### P9-7

Compare the TCP header and the UDP header. List the fields in the TCP header that are not part of the UDP header. Give the reason for each missing field.

### P9-8

In TCP, if the value of HLEN is 0111, how many bytes of options are included in the segment?

### P9-9

What can you say about each of the following TCP segments with the following control field values?

- **a.** 000000
- **b.** 000001
- **c.** 010001
- **d.** 000100
- **e.** 000010
- **f.** 010010

### P9-10

The control field in a TCP segment is 6 bits. We can have 64 different combinations of bits. List some combinations that you think are normally used.

### P9-11

The following is part of a TCP header dump (contents) in hexadecimal format.

```text
E293 0017 00000001 00000000 5002 07FF . . .
```

- **a.** What is the source port number?
- **b.** What is the destination port number?
- **c.** What is the sequence number?
- **d.** What is the acknowledgment number?
- **e.** What is the length of the header?
- **f.** What is the type of the segment?
- **g.** What is the window size?

### P9-12

To better understand the need for the three-handshake connection establishment, let us go through a scenario. Alice and Bob have no access to telephones or the Internet (think about the old days) to establish their next meeting at a place far from their homes.

- **a.** Suppose that Alice sends a letter to Bob and defines the day and the time of their meeting. Can Alice go to the meeting place and be sure that Bob will be there?
- **b.** Suppose that Bob responds to Alice’s request with a letter and confirms the date and time. Can Bob go to the meeting place and be sure that Alice will be there?
- **c.** Suppose that Alice responds to Bob’s letter and confirms the same date and time. Can either one go to the meeting and be sure that the other person will be there?

### P9-13

To make the initial sequence number a random number, most systems start the counter at 1 during bootstrap and increment the counter by 64,000 every half second. How long does it take for the counter to wrap around?

### P9-14

In a TCP connection, the initial sequence number at the client site is 2171. The client opens the connection, sends three segments, the second of which carries 1000 bytes of data, and closes the connection. What is the value of the sequence number in each of the following segments sent by the client?

- **a.** SYN segment
- **b.** data segment
- **c.** FIN segment

### P9-15

In a connection, the value of cwnd is 3000 and the value of rwnd is 5000. The host has sent 2000 bytes, which have not been acknowledged. How many more bytes can be sent?

### P9-16

A client uses TCP to send data to a server. The data consist of 16 bytes. Calculate the efficiency of this transmission at the TCP level (ratio of useful bytes to total bytes).

### P9-17

TCP is sending data at 1Mbyte/s. If the sequence number starts with 7000, how long does it take before the sequence number goes back to zero?

### P9-18

Eve, the intruder, sends a SYN segment to Bob, the server, using Alice’s IP address. Can Eve create a TCP connection with Bob by pretending that she is Alice? Assume that Bob uses a different ISN for each connection.

### P9-19

Eve, the intruder, sends a user datagram to Bob, the server, using Alice’s IP address. Can Eve, pretending to be Alice, receive the response from Bob?

### P9-20

Assume Alice, the client, creates a connection with Bob, the server. They exchange data and close the connection. Now Alice starts a new connection with Bob by sending a new SYN segment. Before Bob responds to this SYN segment, a duplicate copy of the old SYN segment from Alice, which is wandering in the network, arrives at Bob’s computer, initiating a SYN + ACK segment from Bob. Can this segment be mistaken by Alice’s computer as the response to the new SYN segment? Explain.

### P9-21

Assume Alice, the client, creates a TCP connection with Bob, the server. They exchange data and close the connection. Now Alice starts a new connection with Bob by sending a new SYN segment. The server responds with the SYN + ACK segment. However, before Bob receives the ACK for this connection from Alice, a duplicate old ACK segment from Alice arrives at Bob’s site. Can this old ACK be confused with the ACK segment Bob is expecting from Alice?

### P9-22

In TCP, assume a client has 100 bytes to send. The client creates 10 bytes at a time in each 10 ms and delivers them to the transport layer. The server acknowledges each segment immediately or if a timer times out at 50 ms. Show the segments and the bytes each segment carries if the implementation uses Nagle’s algorithm with a maximum segment size (MSS) of 30 bytes. The round-trip time is 20 ms, but the sender timer is set to 100 ms. Does any segment carry the maximum segment size? Is Nagler’s algorithm really effective here? Why?

### P9-23

As we have explained in the text, the TCP sliding window, when used without new SACK options, is a combination of the Go-Back-N and the Selective Repeat protocols. Explain which aspects of the TCP sliding window are close to the Go-Back-N and which aspects are close to the Selective Repeat protocol.

### P9-24

Although new TCP implementations use the SACK option to report the outof-order and duplicate range of bytes, explain how old implementations can indicate that the bytes in a received segment are out of order or duplicate.

### P9-25

In a TCP connection, assume that the maximum segment size (MSS) is 1000 bytes. The client process has 5400 bytes to send to the server process, which has no bytes to respond (unidirectional communication). The TCP server generates ACKs according to the rules we discussed in the text. Show the time line for the transactions during the slow-start phase, indicating the value of cwnd at the beginning, at the end, and after each change. Assume that each segment header is only 20 bytes.

### P9-26

The ssthresh value for a Taho TCP station is set to 6 MSS. The station now is in the slow-start state with cwnd = 4 MSS. Show the values of cwnd, sstresh, and the state of the station before and after each of following events: four consecutive nonduplicate ACKs arrived followed by a time-out and three nonduplicate ACKs.

### P9-27

The ssthresh value for a Reno TCP station is set to 8 MSS. The station is now in the slow-start state with cwnd = 5 MSS and ssthresh = 8 MSS. Show the values of cwnd, sstresh, and the current and the next state of the station after the following events: three consecutive nonduplicate ACKs arrived, followed by five duplicate ACKs, followed by two nonduplicate ACKs, and followed by a time-out.

### P9-28

In a TCP connection, the window size fluctuates between 60,000 and 30,000 bytes. If the average RTT is 30 ms, what is the throughput of the connection?

### P9-29

If originally RRT<sub>S</sub> = 14 ms and α is set to 0.2, calculate the new RTT<sub>S</sub> after the following events (times are relative to event 1):

Event 1: 00 ms Segment 1 was sent.  
Event 2: 06 ms Segment 2 was sent.  
Event 3: 16 ms Segment 1 was timed-out and re-sent.  
Event 4: 21 ms Segment 1 was acknowledged.  
Event 5: 23 ms Segment 2 was acknowledged.

### P9-30

An SCTP association is in the ESTABLISHED state. It receives a SHUTDOWN chunk. If the host does not have any outstanding or pending data, what does it need to do?

### P9-31

An SCTP association is in the COOKIE-WAIT state. It receives an INIT chunk; what does it need to do?

### P9-32

In SCTP, the following is a dump of a DATA chunk in hexadecimal format.

```text
00000015 00000005 0003000A 00000000 48656C6C 6F000000
```

- **a.** Is this an ordered or unordered chunk?
- **b.** Is this the first, the last, the middle, or the only fragment?
- **c.** How many bytes of padding are carried by the chunk?
- **d.** What is the TSN?
- **e.** What is the SI?
- **f.** What is the SSN?
- **g.** What is the message?

### P9-33

The following is a dump of an SCTP general header in hexadecimal format.

```text
04320017 00000001 00000000
```

- **a.** What is the source port number?
- **b.** What is the destination port number?
- **c.** What is the value of the verification tag?
- **d.** What is the value of the checksum?

### P9-34

In SCTP, the state of a receiver is as follows:

- **a.** The receiving queue has chunks 1 to 8, 11 to 14, and 16 to 20.
- **b.** There are 1800 bytes of space in the queue.
- **c.** The value of lastACK is 4.
- **d.** No duplicate chunk has been received.
- **e.** The value of cumTSN is 5.

Show the contents of the receiving queue and the variables. Show the contents of the SACK message sent by the receiver.

### P9-35

In SCTP, the state of a sender is as follows:

- **a.** The sending queue has chunks 18 to 23.
- **b.** The value of curTSN is 20.
- **c.** The value of the window size is 2000 bytes.
- **d.** The value of inTransit is 200.

If each data chunk contains 100 bytes of data, how many DATA chunks can be sent now? What is the next data chunk to be sent?

### P9-36

An SCTP client opens an association using an initial tag of 806, an initial TSN of 14,534, and a window size of 20,000. The server responds with an initial tag of 2000, an initial TSN of 670, and a window size of 14,000. Show the contents of all four packets exchanged during association establishment. Ignore the value of the cookie.
