# ch3-m1 (261-Ch03-Module1_Datalink_Basics_Framing.pdf, 23 pages)

## s01
Chapter 3 — Data-Link Layer
Module 1: Data-Link Layer Basics and Framing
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
Module 1 Roadmap & Learning Outcomes
 By the end of this module, you will be able to explain:
 Two types of links — point-to-point and broadcast
 Two sublayers — DLC and MAC
 Character-oriented framing (byte stuffing)
 Bit-oriented framing (bit stuffing)
 Then: flow and error control, as the bridge to Module 2
 Chapter 3 runs over six modules: framing · errors · 
HDLC/PPP · random access · controlled access · ARP
ICS 343 Chapter 3 Module 1
2

## s03
Communication at the Data-Link Layer
ICS 343 Chapter 3 Module 1
3
 Five separate links and each 
link has its own logical data￾link connection (five data-link 
segments)
 Hosts use one data-link layer
 Routers use two (incoming and 
outgoing may be different)
 Switches communicate over 
the same local network 
segment 
The data from Alice to Bob 
crosses how many links? And 
how many logical data-link 
connections for devices?

## s04
Nodes and Links
ICS 343 Chapter 3 Module 1
4
 Hosts and routers are nodes
 Networks between them are links
 Application, transport and network layers: end-to-end
 Data-link layer: node-to-node

## s05
Hop-by-Hop Encapsulation
ICS 343 Chapter 3 Module 1
5
 Sender: encapsulate the datagram in a frame
 Every router: decapsulate, then encapsulate again for the 
next link
 Each link may use a different protocol and frame format

## s06
Two Types of Links
Point-to-point link
 Link is dedicated to two 
devices
 Uses the whole capacity of 
the medium
 Example: two friends on 
traditional home phones
Broadcast link
 Link is shared between 
several pairs of devices
 Each pair uses only part of 
the capacity
 Example: the same friends 
on cellular phones — the 
air is shared
ICS 343 Chapter 3 Module 1
6

## s07
Two Sublayers: DLC and MAC
ICS 343 Chapter 3 Module 1
7
 Data-link control (DLC) — issues common to both kinds of link
 Media access control (MAC) — issues of broadcast links only
 A point-to-point link needs no MAC sublayer

## s08
A1 — Point-to-Point or Broadcast?
ICS 343 Chapter 3 Module 1
8
ClassPoint ▸ Quick Poll
 For each link, vote point-to-point or broadcast:
 Wi-Fi in this classroom
 A PPP line from a home to its ISP
 A leased line joining two routers
 An Ethernet hub connecting six PCs
 Which of these links need a MAC sublayer?

## s09
A1 — Solution: Point-to-Point or Broadcast?
ICS 343 Chapter 3 Module 1
9
Answer
 Wi-Fi: broadcast — the air is shared
 PPP line to the ISP: point-to-point
 Leased line between two routers: point-to-point
 Ethernet hub: broadcast — every station hears every frame
 Only the broadcast links need the MAC sublayer

## s10
Framing — Why Frames?
 The physical layer moves bits; the data-link layer 
packs bits into frames
 Like a letter in an envelope: the envelope separates 
one message from the next
 Each frame carries a destination and a source address
 Why not one huge frame per message?
 Flow and error control become inefficient
 A single-bit error forces the whole frame to be resent
 Small frames: an error affects only that small frame
ICS 343 Chapter 3 Module 1
10

## s11
Fixed-Size vs Variable-Size Frames
ICS 343 Chapter 3 Module 1
11
 Fixed-size framing
 No boundaries needed — the size is 
the delimiter
 Example: ATM cells (5-byte header + 
48 bytes)
 Variable-size framing
 Must mark the end of one frame and 
the start of the next
Character-oriented
8-bit characters, byte stuffing
Bit-oriented
Sequence of bits, bit stuffing

## s12
Character-Oriented Framing
ICS 343 Chapter 3 Module 1
12
 When data composed of 8-bit characters (e.g. ASCII)
 Flag: a 1-byte special character at the start and the end
 Header and trailer are multiples of 8 bits
 Header: addresses and control; 
 Trailer: error-detection bits
 Problem: the flag pattern may also appear inside the data

## s13
Byte Stuffing and Unstuffing
ICS 343 Chapter 3 Module 1
13
 Add ESC byte before every flag and every ESC in the data
 Receiver removes an ESC and treats the next byte as data

## s14
Byte Stuffing — Four Cases
ICS 343 Chapter 3 Module 1
14
Original data After stuffing Extra 
bytes
A FLAG B A ESC FLAG B 1
A ESC B A ESC ESC B 1
A ESC FLAG B A ESC ESC ESC FLAG B 2
A ESC ESC B A ESC ESC ESC ESC B 2
 Rule: one extra byte for every flag or escape
character in the text
 Stuffed bytes are shown in orange

## s15
A2 — Byte-Stuff the Payload
ICS 343 Chapter 3 Module 1
15
ClassPoint ▸ Short Answer
 E is the escape byte, F is the flag byte, D is any other 
data byte.
 Byte-stuff this frame payload:
D E D D F D D E E D F D
 How many bytes does the stuffed payload contain?

## s16
A2 — Solution: Byte-Stuff the Payload
ICS 343 Chapter 3 Module 1
16
Answer
 Original (12 bytes):
D E D D F D D E E D F D
 Stuffed (17 bytes) — inserted escapes in orange:
D E E D D E F D D E E E E D E F D
 Five special bytes (E, F, E, E, F) → five extra E bytes

## s17
Bit-Oriented Framing
ICS 343 Chapter 3 Module 1
17
 When data section is a sequence of bits representing text, 
graphics, audio, video
 Flag: the special 8-bit pattern 01111110 at both ends
 Same problem: the flag pattern may appear inside the data

## s18
Bit Stuffing and Unstuffing
ICS 343 Chapter 3 Module 1
18
 After a 0 followed by five 1s, stuff an extra 0 — whatever 
the next bit is
 Flag-like data 01111110 is sent as 011111010; the real flag 
is never stuffed

## s19
A3 — Bit-Stuff the Payload
ICS 343 Chapter 3 Module 1
19
ClassPoint ▸ Short Answer
 Bit-stuff the following frame payload:
0001111111001111101000111111111110000111
 How many bits are added?

## s20
A3 — Solution: Bit-Stuff the Payload
ICS 343 Chapter 3 Module 1
20
Answer
 Original (40 bits):
0001111111001111101000111111111110000111
 Stuffed (44 bits) — stuffed 0s in orange:
00011111011001111100100011111011111010000111
 Four extra bits: one in each run of five 1s, two in the run 
of eleven

## s21
Flow Control and Error Control
ICS 343 Chapter 3 Module 1
21
 Flow control: do not overwhelm the receiver's speed or buffer
 Error control: detect lost or damaged frames and have them 
resent
 At the data-link layer this is Automatic Repeat Request (ARQ)

## s22
Flow Control in Practice: Stop-and-Wait
ICS 343 Chapter 3 Module 1
22
 Send one frame, then stop until its acknowledgment arrives
 A timer and a CRC on each frame handle loss and corruption

## s23
ICS 343 Chapter 3 Module 1
23
END of Chapter 3 Part 01
Links: point-to-point and broadcast · Sublayers: DLC and MAC
Framing: character-oriented (byte stuffing) and bit-oriented (bit 
stuffing)
Next — Module 2: frames arrive damaged. How does the receiver 
know, and can it fix them?