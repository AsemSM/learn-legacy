# ch3-m5 (261-Ch03-Module5_Controlled_access_Channelization.pdf, 26 pages)

## s01
Chapter 3 — Data-Link Layer
Module 5: Controlled Access and Channelization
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
Module 5 Roadmap & Learning Outcomes
 Why are new protocols needed? 
 Random-access protocols allow stations to compete 
for a shared channel, potentially causing collisions 
and reducing efficiency. 
 By the end of this module, you will be able to explain 
 controlled-access protocols:
Reservation — reserve a slot first
Polling — a primary station decides
Token passing — whoever holds the token sends
 channelization — FDMA, TDMA, CDMA
ICS 343 Chapter 3 Module 5
2

## s03
Controlled Access
 Stations consult one another to find who has the right 
to send
 A station cannot send unless authorized by the others
 Three methods:
 Reservation — reserve a slot first
 Polling — a primary station decides
 Token passing — whoever holds the token sends
ICS 343 Chapter 3 Module 5
3

## s04
Reservation – Example 
ICS 343 Chapter 3 Module 5
4
 Time is divided into intervals starting with a reservation frame
 For n stations, reservation frame has exactly n minislots; each station 
marks its own with if it has something to send, e.g.
 Interval 1: stations 1, 3, 4 reserved 
 Interval 2: only station 1
Which stations will send during each interval?

## s05
ICS 343 Chapter 3 Module 5
10.3.5-5
(Summary by ChatGPT)

## s06
Polling: Poll & Select
ICS 343 Chapter 3 Module 5
6
 Polling: A central controller (primary) determines which (secondary) station can transmit
 Poll: primary asks each secondary in turn → has no data (NAK)
 Select: primary has data → SEL, wait for ACK, send data
 Drawback: if the primary fails, the whole system goes down

## s07
(Summary by ChatGPT)
ICS 343 Chapter 3 Module 5
10.3.5-7

## s08
Token Passing
 Stations form a logical ring: each has a predecessor 
and a successor
 A special packet (token) circulates
 Holding the token = the right to send; done → pass it 
to the successor
 Token management:
 limit holding time; detect a lost or destroyed token
 assign priorities; make low-priority stations yield
ICS 343 Chapter 3 Module 5
8

## s09
ICS 343 Chapter 3 Module 5
10.3.5-9
(Summary by ChatGPT)

## s10
Logical Ring Topologies
ICS 343 Chapter 3 Module 5
10
 Physical ring: one broken link stops everything
 Dual ring: spare reverse ring (FDDI, CDDI)
 Bus ring: token carries the successor's address (Token Bus)
 Star ring: hub bypasses failed links (IBM Token Ring)

## s11
Comparing Controlled-Access Methods
ICS 343 Chapter 3 Module 5
11
Method Who grants the 
right? Overhead Weak point
Reservation The station, in its 
own minislot
Reservation frame 
every interval
Minislots used even 
when idle
Polling The primary station Poll, select, NAK and 
ACK frames
Primary failure 
stops all
Token 
passing
Whoever holds the 
token
Token circulation 
and management
Lost token; ring link 
failure
Which of them has collision? 
None as permission comes before sending

## s12
E1 — Which Family?
ICS 343 Chapter 3 Module 5
12
ClassPoint ▸ Multiple Choice
 Which of these is a random-access protocol?
 A. CSMA/CD B. Polling C. TDMA
 Why is collision an issue in random access but not in 
controlled access or channelization?

## s13
E1 — Solution: Which Family?
ICS 343 Chapter 3 Module 5
13
Answer
 A — CSMA/CD (polling is controlled access; TDMA is 
channelization)
 Random access: stations send on their own decision → two 
may send at once
 Controlled access: a station sends only with permission 
(reservation, poll, token)
 Channelization: each station has its own band, slot or code

## s14
Channelization
 Available bandwidth is shared in 
 frequency, time or code
 FDMA — frequency-division multiple access
 TDMA — time-division multiple access
 CDMA — code-division multiple access
ICS 343 Chapter 3 Module 5
14

## s15
FDMA
ICS 343 Chapter 3 Module 5
15
 Bandwidth divided into frequency bands
 Each station is allocated a band
 The band belongs to that station all the time

## s16
TDMA
ICS 343 Chapter 3 Module 5
16
 Stations share the channel in time
 Each station is allocated a time slot
 It sends only in its own slot

## s17
CDMA — Communication with Codes
ICS 343 Chapter 3 Module 5
17
 One channel occupies the whole bandwidth
 All stations send at the same time
 Each uses a different code
 Like pairs in one room speaking different languages

## s18
Chip Sequences and Their Properties
ICS 343 Chapter 3 Module 5
18
Property (N stations) Example, N = 4
N elements per 
sequence
[+1 +1 −1 −1]
Scalar × sequence 2·[+1 +1 −1 −1] = [+2 +2 −2 −2]
Sequence · itself = N [+1 +1 −1 −1]·[+1 +1 −1 −1] = 4
Sequence · another = 0 [+1 +1 −1 −1]·[+1 +1 +1 +1] = 0
Sum of two = a 
sequence
[+1 +1 −1 −1] + [+1 +1 +1 +1] = [+2 +2 0 0]

## s19
Data Representation and Walsh Tables
ICS 343 Chapter 3 Module 5
19
 Bit 0 → −1; bit 1 → +1; silent → 0
 W2N: four copies of WN
, the last one complemented; N is a 
power of 2

## s20
CDMA Encoding and Decoding
ICS 343 Chapter 3 Module 5
20
 Channel = sum of di
· ci over all stations
 To read station i: channel · ci ÷ N = di
(orthogonality 
removes the others)

## s21
E2 — Decode a CDMA Channel
ICS 343 Chapter 3 Module 5
21
ClassPoint ▸ Short Answer
 Four stations use the W4 chips:
 c1 = [+1 +1 +1 +1] c2 = [+1 −1 +1 −1]
 c3 = [+1 +1 −1 −1] c4 = [+1 −1 −1 +1]
 Station 1 sends 1, station 2 sends 0, station 3 is silent, 
station 4 sends 1.
 What is on the channel? Decode stations 2 and 3.

## s22
E2 — Solution: Decode a CDMA Channel
ICS 343 Chapter 3 Module 5
22
Answer
 Data: d = (+1, −1, 0, +1)
 Channel = c1 − c2 + c4 = [+1 +1 −1 +3]
 Station 2: [+1 +1 −1 +3]·[+1 −1 +1 −1] = −4; −4 ÷ 4 = −1 →
bit 0
 Station 3: [+1 +1 −1 +3]·[+1 +1 −1 −1] = 0 → silent

## s23
ICS 343 Chapter 3 Module 5
10.3.5-23
(Summary by ChatGPT)

## s24
Take-Home Activity
 Problem-Solving Question: Channelization (FDMA, TDMA, CDMA) Protocols
 A communication network consists of 4 stations (A, B, C, and D) sharing a channel with a 
total bandwidth of 12 MHz and a transmission rate of 8 Mbps.
 Assume the following:
 FDMA: Four equal frequency bands are allocated, with a 0.5 MHz guard band between 
adjacent bands.
 TDMA: Each station is assigned one equal-duration time slot in a repeating frame of 20 
ms, with negligible guard time.
 CDMA: Each station uses a unique orthogonal spreading code of length 8 chips.
 Answer the following:
(a) Using FDMA, calculate the usable bandwidth allocated to each station.
(b) Using TDMA, determine the duration of each time slot and the maximum number of 
bits each station can transmit per frame, assuming 8 Mbps is the aggregate channel rate.
(c) Using CDMA and assuming a chip rate of 8 Mchips/s, calculate the maximum data rate 
per station.
(d) Which technique allows all four stations to transmit simultaneously over the same 
frequency band? Explain how their signals are distinguished at the receiver.
ICS 343 Chapter 3 Module 5
10.3.5-24

## s25
ICS 343 Chapter 3 Module 5
10.3.5-25

## s26
26
END of Chapter 3 Part 05
ICS 343 Chapter 3 Module 5
Controlled access: reservation, polling, token passing —
permission before sending, so no collisions
Channelization: FDMA (frequency), TDMA (time), CDMA (code)