# ch3-m3 (261-Ch03-Module3_HDLC_PPP.pdf, 22 pages)

## s01
Chapter 3 — Data-Link Layer
Module 3: DLC Protocols — HDLC and PPP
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
Module 3 Roadmap & Learning Outcome
 By the end of this module you will be able to explain 
HDLC and PPP:
 HDLC transfer modes, frame types and the control field
 a real HDLC session: U-, I- and S-frames at work
 PPP services, frame format and transition phases
 PPP multiplexing: LCP, PAP / CHAP, NCP
 Builds on Module 1 (bit and byte stuffing) and Module 2 
(CRC)
ICS 343 Chapter 3 Module 3
2

## s03
HDLC — Transfer Modes NRM and ABM
ICS 343 Chapter 3 Module 3
3
HDLC: bit-oriented; point-to-point and multipoint links
NRM
normal response mode
ABM
asynchronous balanced mode
Primary
Secondary
Secondary
 One primary sends commands
 Secondaries only respond
 Point-to-point or multipoint
Combined Combined
 Point-to-point only
 Every station is primary and 
secondary
 The common mode today

## s04
HDLC Frame Types and Fields
ICS 343 Chapter 3 Module 3
4
I-frame Flag Address Control User information FCS Flag
S-frame Flag Address Control FCS Flag
U-frame Flag Address Control Management info FCS Flag
 Flag 01111110; Address: the secondary station (to / from)
 Control: 1–2 bytes, flow and error control; FCS: 2- or 4-byte CRC
 I-frames: user data (+ piggybacked control); S-frames: control 
only
 U-frames: link management

## s05
HDLC Control Field
ICS 343 Chapter 3 Module 3
5
I-frame 0 N(S) P/F N(R)
S-frame 1 0 Code P/F N(R)
U-frame 1 1 Code P/F Code
N(S) = send number: 
this frame's own 
number
N(R) = receive number: 
the next frame 
expected (the ACK)
3 bits each → 0–7, then 
wrap to 0
S-frame 
code Name Meaning
00 RR — receive ready ACK: frames up to N(R) − 1 received
10 RNR — receive not ready ACK, but receiver busy: slow down
01 REJ — reject NAK: resend from N(R)
11 SREJ — selective reject NAK for one frame only

## s06
Three Frame Types, One Phone Call
ICS 343 Chapter 3 Module 3
6
Frame Its job On a phone call Examples
U-frame Manage the link 
itself
"Hello, can we talk?" 
"OK." … "Bye." SABM, UA, DISC
I-frame Carry the user's 
data The actual conversation Data + N(S); can 
carry an ACK
S-frame
Flow and error 
control only — no 
data
"Uh-huh." "Hold on." 
"Say that again."
RR, RNR, REJ, 
SREJ
Next: two bank branches whose routers are joined by a leased 
line running HDLC

## s07
HDLC in Action — Opening the Link and Sending Data
ICS 343 Chapter 3 Module 3
7
Router A Router B What it means
U: SABM A: "Can we talk, as equals?" 
— start the link
U: UA B: "OK, accepted." — link is 
up
I: data, N(S) = 0 A sends the first part of a 
funds-transfer file
I: data, N(S) = 1 A sends the next part — no 
need to wait
S: RR, N(R) = 2 B: "Got 0 and 1 — send 2." 
Just an ACK, no data

## s08
HDLC in Action — An Error, a Reply, and Goodbye
ICS 343 Chapter 3 Module 3
8
Router A Router B What it means
I: data, N(S) = 2 Noise corrupts it — B's FCS 
(CRC) check fails
S: REJ, N(R) = 2 B: "Frame 2 was bad —
resend from 2."
I: data, N(S) = 2 A resends frame 2; this 
time it arrives intact
I: data, N(S) = 0, N(R) = 3 B replies with data and 
ACKs frame 2 in it
U: DISC A: "I'm done — let's hang 
up."
U: UA B: "OK." — link is closed

## s09
C1 — Reading HDLC Frames
ICS 343 Chapter 3 Module 3
9
ClassPoint ▸ Short Answer
 Why does an HDLC frame need only one address field, 
not two?
 Decode each control field (first bit on the left):
a. 0 010 1 110
b. 10 00 0 011
c. 10 01 0 101

## s10
C1 — Solution: Reading HDLC Frames
ICS 343 Chapter 3 Module 3
10
Answer
 Only the secondary is ever addressed: the primary writes it 
as a "to" address, the secondary as a "from" address
 a. I-frame: N(S) = 2, P/F = 1, N(R) = 6
 b. S-frame RR (code 00): acknowledges up to N(R) = 3
 c. S-frame REJ (code 01): reject, resend from N(R) = 5

## s11
PPP — Services Provided and Not Provided
Provided
 Frame format for exchanging 
data
 Link negotiation and 
establishment
 Payloads from several
network layers
 Optional authentication
 Network-address 
configuration
Not provided
 Flow control
 Real error control: CRC only; 
bad frames are silently 
discarded
 Sequence numbers — frames 
may arrive out of order
 Addressing for multipoint 
links
ICS 343 Chapter 3 Module 3
11

## s12
PPP Frame Format
ICS 343 Chapter 3 Module 3
12
Flag
1 byte
Address
1 byte
Control
1 byte
Protocol
1–2 bytes
Payload
variable
FCS
2–4 bytes
Flag
1 byte
 Flag 01111110; Address 11111111 (broadcast); Control 00000011
 Protocol: what the payload carries — user data or LCP / AP / NCP
 Payload: up to 1500 bytes by default, byte-stuffed, padded if short
 FCS: a standard 2- or 4-byte CRC
 Escape byte 01111101 before any flag-like or escape byte in payload

## s13
PPP Transition Phases
ICS 343 Chapter 3 Module 3
13
Dead Establish Authenticate
Terminate Open Network
Carrier detected Options agreed
Authenticatio
n successful
Network-layer 
configuration
Done
Carrier 
dropped No authentication

## s14
PPP Multiplexing: LCP, AP and NCP
ICS 343 Chapter 3 Module 3
14
Protocol field Protocol Role
0xC021 LCP Establish, maintain, configure, 
terminate the link
0xC023 PAP (an AP) Authentication — password
0xC223 CHAP (an AP) Authentication — challenge/response
0x8021 IPCP (an NCP) Configure the link for IP
0x0021 IP data User data from the network layer
0x003D Multilink fragment Piece of a logical PPP frame
Protocol field tells the receiver which one the payload holds

## s15
PAP versus CHAP
PAP — two steps
 User sends ID and password
 System accepts or denies
 Password crosses the link
CHAP — three-way
 System sends a challenge
value
 User returns f(challenge, 
password)
 System computes the same 
and compares
 The password is never sent
ICS 343 Chapter 3 Module 3
15

## s16
A PPP Session Is Like Checking In to a Hotel
ICS 343 Chapter 3 Module 3
16
Phase At the hotel What PPP does Protocol (field)
Establish Agree the house 
rules
Agree frame size and 
how to log in LCP (0xC021)
Authenticate Show your ID Prove who the user is CHAP (0xC223) 
or PAP
Network Get your room 
key Get an IP address IPCP (0x8021)
Open Use the hotel Send and receive IP 
packets IP (0x0021)
Terminate Check out Close the link LCP (0xC021)
Next: a home router connects to its Internet service provider (ISP)

## s17
PPP in Action — Agreeing the Rules and Logging In
ICS 343 Chapter 3 Module 3
17
Home router ISP server What it means
LCP: Configure-Request Home: "1500-byte frames; 
log in with CHAP?"
LCP: Configure-Ack ISP: "Agreed." — the link is 
established
CHAP: Challenge ISP: "Prove who you are —
here is a random number"
CHAP: Response Home: an answer made 
from number + password
CHAP: Success ISP: "Welcome!" — the user 
is authenticated

## s18
PPP in Action — Getting an Address, Surfing, Hanging Up
ICS 343 Chapter 3 Module 3
18
Home router ISP server What it means
IPCP: Configure-Request Home: "I need an IP 
address"
IPCP: Address offer ISP: "Use 203.0.113.25" —
network phase done
IP: Web request Home: the user opens a 
web page (open phase)
IP: Web page ISP: the page comes back in 
more PPP frames
LCP: Terminate-Request Home: "I'm done."
LCP: Terminate-Ack ISP: "OK." — the carrier 
drops, back to Dead

## s19
Multilink PPP
ICS 343 Chapter 3 Module 3
19
Logical PPP frame: one large payload
PPP Payload
Channel 1
PPP Payload
Channel 2
PPP Payload
Channel 1
PPP Payload
Channel 2
 Several channels in one point-to-point link
 Each actual frame carries a fragment; protocol field = 
0x003D
 Needs a sequence number to show each fragment's position

## s20
C2 — When the Login Fails
ICS 343 Chapter 3 Module 3
20
ClassPoint ▸ Short Answer
 A laptop logs in to its ISP over PPP using PAP.
 The user types the wrong password.
 List the phases the link goes through, from Dead back 
to Dead.
 For each phase, give the protocol-field value in the 
PPP frames.
 Which phases never happen?

## s21
C2 — Solution: When the Login Fails
ICS 343 Chapter 3 Module 3
21
Answer
Phase Carries Protocol field
Dead No carrier —
Establish LCP negotiation (agree on PAP) 0xC021
Authenticate PAP: ID + wrong password →
rejected 0xC023
Terminate LCP terminate 0xC021
Dead Carrier dropped —
 Never reached: Network (no IPCP, so no IP address) and 
Open (no IP data)

## s22
22
END of Chapter 3 Part 03
HDLC: NRM and ABM · I-, S- and U-frames · control field
PPP: frame format · transition phases · LCP, PAP/CHAP, NCP 
· Multilink PPP
Next — Module 4: on a broadcast link, who may send, and 
when?
ICS 343 Chapter 3 Module 3