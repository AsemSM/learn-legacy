# ch6 (Chapter6_Devices_VLANs.pdf, 45 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Connecting Devices & VLANs
These slides are based on:
Chapter 6, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair

## s02
Outlines
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
2
Chapter 6
6.1
Connecting Devices
Hubs · switches · routers
6.2
Virtual LANs
Membership · configuration · 
benefits
By the end of this chapter you can…
Place hubs, switches, routers in the 
layers
Explain how a switch learns and 
forwards
Describe loops and the spanning 
tree
Explain what a VLAN is and why use 
one

## s03
Warm-up: Shout, Ask, or Mail?
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
3
ACTIVITY 1 · 3 MIN
You must deliver one message to one person.
Match each way to a network device.
Shout across the open 
office
?
Ask a receptionist who 
knows every desk
?
Post office to another 
building
?
Word bank
Hub Switch Router

## s04
Answers
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 4
Shout = hub (everyone hears, only the target keeps it);
Receptionist = switch (knows which desk); 
Post office = router (connects separate networks). Let pairs 
argue before revealing.

## s05
Three Categories of Devices
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
5
Application
Transport
Network
Data link
Physical
Router
Switch
Hub
Hub = layer 1 · Switch = layers 1–2 · Router = layers 1–3

## s06
Connecting Devices and Layers
 Connecting devices 
 Repeaters/Hubs
 Bridges/L2 switches
 Routers (L3 switches)
 Gateways 
 Repeaters and hubs operate in the physical layer
 Bridges or L2 switches have physical and data link layers
 Routers or L3 switches have bottom three layers
 Gateways operate have 
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 6

## s07
Repeater
 Connecting two segments of a LAN at the physical layer
 Regenerates signals to extend LAN coverage
 All received frames from the data link layer are forwarded without 
filtering at the data link layer
 A hub in its simplest form is a multi-port repeater (star topology)
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 7

## s08
Function of a Repeater/Hub
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 8

## s09
Hub is a multiport broadcast device !
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 9
A → B
Repeater/hub regenerates the signal, has no filtering capability and no MAC address

## s10
Hierarchy of Hubs
 There is a length limitation of 10Base-T (100m)
 Hubs can be used to create multiple levels of hierarchy and thus extend the 
length 
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 10

## s11
Bridges/L2 Switches
 Connecting different physical layers 
 Have same data link layer (same MAC and frame specifications)
 Acts like a hub in the physical layer to regenerate the signal 
 More intelligent by using MAC address in forwarding traffic to limit traffic 
collision (filtering traffic)
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 11
Switch
1
A
2
B
3
C
4
D
Switching table
Station Address Port
A 71:2B:13:45:61:41 1
B 71:2B:13:45:61:42 2
C 64:2B:13:45:61:12 3
D 64:2B:13:45:61:13 4
Frame for B arrives at port 1 -- Table lookup → send out port 2 only. No other port sees it.
Switch never changes the MAC addresses in the frame.

## s12
Bridges/L2 Switches
 Connecting different physical layers 
 Have same data link layer (same MAC and frame specifications)
 Acts like a hub in the physical layer to regenerate the signal 
 More intelligent by using MAC address in forwarding traffic to limit traffic 
collision (filtering traffic)
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 12

## s13
Switch vs Hub
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
13
Hub
No filtering: frame leaves every 
port
Shared medium: collisions 
possible
Switch
Filters by MAC: only the right 
port
No collisions: send any time
A switch can connect different devices
Different data rates and media: twisted pair at 10 Mbps ⇄ fiber at 100 Mbps
Works as long as the frame format stays the same

## s14
Transparent Switches
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
14
Stations never know the switch is there
Add or remove a switch: no reconfiguration needed
IEEE 802.1d: three criteria
1 Forwarding
Frames move from one 
station to another
2 Learning
Table is built automatically 
from traffic
3 Loop-free
Loops in the system must be 
prevented

## s15
Transparent/Learning Switches
 Automatically builds a forwarding table
 Advantages
 Stations are not aware of the existence of switch 
 Stations can be added or removed freely and the system automatically updates 
the forwarding tables
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 15
Case 1. if the destination is not in the 
table, forward the frame through all 
other ports (flooding) and if source not 
in the table, add the source to the table
Case 2. if the destination is in the 
table, forward the frame only to the 
corresponding port and if source not 
in the table, add the source to it

## s16
Learning: Building the Table
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
16
Destination → where to send Source → what to learn
1 A → D
FLOOD
ports 2, 3, 4
Table now
A → port 1
2 D → B
FLOOD
ports 1, 2, 3
Table now
A → port 1
D → port 4
3 B → A
FORWARD
port 1 only
Table now
A → port 1
D → port 4
B → port 2
4 C → D
FORWARD
port 4 only
Table now
A → port 1
D → port 4
B → port 2
C → port 3

## s17
Think: Be the Switch
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
17
ACTIVITY 3 · 4 MIN
A
1
B
2
C
3
D
4
Table starts empty.
Hosts A–D are on ports 1–4.
Frame Flood or forward? Learns
A → B
B → A
C → A
D → C
Hint: unknown destination → flood · known destination → one port

## s18
Answer: Be the Switch
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
18
Frame Flood or forward? Learns
A → B Flood (ports 2, 3, 4) A → port 1
B → A Forward (port 1) B → port 2
C → A Forward (port 1) C → port 3
D → C Forward (port 3) D → port 4
After 4 frames the switch knows all four stations.

## s19
The Loop Problem
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
19
LAN 1
LAN 2
A
D
Switch Switch
AD AD
Both tables are still empty for D → both switches flood
1
A sends to D: both switches 
forward it
2 Two copies now sit on LAN 2
3
Each switch forwards the 
other's copy
4
Repeats forever with fresh 
copies
Loops = endless copies, wasted bandwidth

## s20
The Loop Problem
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 20
Existence of 
redundant switches 
helps improve the 
system reliability but 
creates undesirable 
loops and leads to 
traffic explosion

## s21
Spanning Tree Algorithm
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
21
1
Elect the root
Smallest switch ID wins
2
Find shortest paths
From the root to every 
switch/LAN
3
Build the tree
Combine the shortest 
paths
4
Mark ports
Forwarding (on tree) or 
blocking (off tree)
Result: exactly one path between any two LANs.
The logical tree overlays the physical wiring; no cables move.

## s22
Spanning Tree: Example
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
22
BLOCKED
S1
ID 1
ROOT
S2
ID 12
S3
ID 20
S4
ID 31
1 Root
S1 has the smallest ID (1)
2–3 Tree
S1–S2, S1–S3, S3–S4
4 Ports
S2–S3 link blocks: it would close a loop
Illustrative network (not Figure 6.6). Cost = hop count.

## s23
Think: Find the Tree
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
23
ACTIVITY 4 · 4 MIN
S1
ID 42
S2
ID 17
S3
ID 8
S4
ID 25
1 Which switch becomes the 
root?
2 Which link is blocked to 
remove the loop?
Cost = hop count

## s24
Answer: Find the Tree
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
24
BLOCKED
S1
ID 42
S2
ID 17
S3
ID 8
ROOT
S4
ID 25
Root = S3
Smallest ID: 8
Blocked: S1–S2
S1 and S2 each reach S3 in 1 hop; that 
link only adds a loop

## s25
Example
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 25
A system of connected 
LANs and its graph 
representation

## s26
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 26
Forwarding and blocking 
ports after using spanning 
tree algorithm
Finding the shortest paths 
and the spanning tree in a 
system of switches

## s27
Routers
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
27
Rest of the Internet
Router
10-Gigabit LAN
Switch
Gigabit LAN
Switch
Gigabit LAN
Layers 1 + 2 + 3
Connects independent networks into 
an internet

## s28
Router vs Repeater or Switch
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
28
1
Two addresses per interface
Link-layer AND network-layer
2
Acts only if the MAC matches
Destination MAC = arrival interface
3
Rewrites MAC addresses
Source and destination both change
Why? MAC addresses only have local jurisdiction

## s29
Think: True or False?
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
29
ACTIVITY 5 · 3 MIN
1 A switch changes the MAC addresses in a frame. T F
2
A router changes the MAC addresses when it forwards a 
packet. T F
3 A hub checks the destination MAC address. T F
4 A router has a network-layer address for each interface. T F

## s30
Answer: True or False?
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
30
1
A switch changes the MAC addresses in a frame.
Switches never change MACs
T F
2
A router changes the MAC addresses when it forwards a packet.
MACs are local, so routers rewrite them
T F
3
A hub checks the destination MAC address.
Hub is physical layer only
T F
4
A router has a network-layer address for each interface.
One of each per interface
T F

## s31
Hub vs Switch vs Router
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
31
Hub Switch Router
Layers 1 1 + 2 1 + 2 + 3
Looks at Nothing: 
regenerates bits MAC addresses MAC + network addresses
Changes MAC? No No Yes
Connects Stations in a star LAN Stations / LANs Independent networks
More layers → more intelligence

## s32
Virtual LANs (VLANs) – Ptoblem
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
32
Move 2 engineers from Group 1 to Group 3?
Technicians must physically re-wire the network
A switch connecting three LANs

## s33
VLAN: Logical, Not Physical
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
33
Switch + VLAN software
This week
Next week
software change only
VLAN 1 VLAN 2 VLAN 3
No rewiring. Group membership is defined by software, not hardware.

## s34
A switch using VLAN software
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 34

## s35
VLANs Across Switches
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
35
Backbone switch
Switch A · Building 1 Switch B · Building 2
VLAN 1 VLAN 2 VLAN 3
Same VLAN, different buildings: same work group
VLAN technology also 
allows the grouping of 
stations connected to 
different switches

## s36
A VLAN = A Broadcast Domain
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
36
Switch
no copy no copy no copy sender receives receives
VLAN 1 VLAN 2
Broadcast stays inside the VLAN.
VLAN 2 members hear it · VLAN 1 members do not

## s37
VLAN Membership
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
37
What do we use to group stations?
Interface numbers
Ports 1, 2, 3, 7 → VLAN 1
Ports 4, 10, 12 → VLAN 2
MAC addresses
E2:13:42:A1:23:34
F2:A1:23:BC:D3:41
→ VLAN 1
Combination
Mix several characteristics
Reconfigurable by software
Vendors may use different characteristics such as ….

## s38
VLAN Configuration
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
38
More admin work Less admin work
Manual
Admin assigns stations at 
setup and moves them by 
hand
Semiautomatic
Initial setup is manual; 
migrations are automatic
Automatic
Stations join or leave a VLAN 
by admin-defined criteria
e.g. project number → user changes 
project → new VLAN

## s39
Think: Match the Scenario
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
39
ACTIVITY 6 · 3 MIN
1
Admin types port numbers into the VLAN software and moves 
users by hand ?
2
A user changes projects and is moved to the new VLAN 
automatically ?
3 Initial setup is manual; later moves happen on their own ?
4 Ports 4, 10 and 12 are placed in VLAN 2 ?
Word bank
Manual Automatic Semiautomatic Interface numbers

## s40
Answer: Match the Scenario
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
40
1
Admin types port numbers into the VLAN software and moves 
users by hand Manual
2
A user changes projects and is moved to the new VLAN 
automatically Automatic
3 Initial setup is manual; later moves happen on their own Semiautomatic
4 Ports 4, 10 and 12 are placed in VLAN 2 Interface numbers

## s41
Communication Among Switches
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
41
Switch A must know who is on Switch B, and vice versa
Table maintenance
Switches swap membership 
tables periodically
A B
Frame tagging
Extra header names the 
destination VLAN
TAG MAC frame
Time-division multiplexing
Trunk split into channels, one 
per VLAN
Ch 1 Ch 2 Ch 3
IEEE 802.1Q (1996) standardizes frame tagging and multivendor VLANs

## s42
Advantages of VLANs
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
42
Cost and time
Move stations by 
software, not by cable
Virtual work groups
Same project, different 
departments
Security
Broadcasts reach only the 
group

## s43
Think: Cross-Building Project
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
43
ACTIVITY 7 · 4 MIN
Prof. X (CS building) and Prof. Y (Physics building) share a project. They are on 
different switches.
1 How can a VLAN put them in one work group?
2 What must the two switches share, and how?
3 What do they gain in cost and security?
THINK 1 min PAIR 1 min SHARE 2 min

## s44
Key Takeaways
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
44
Hub 1 layer · switch 2 · router 3
Switches learn from source addresses
Spanning tree blocks ports to kill loops
Routers rewrite MAC addresses
VLANs = logical LANs = broadcast domains

## s45
Exit Ticket
ICS343-Fundamentals of Computer Networks - Chap-6- Connecting Devices and VLANs
45
ACTIVITY 8 · 3 MIN
1 A ________ sends every frame out of all other ports.
2 A switch learns addresses from the ________ address.
3 The ________ algorithm removes loops.
4 IEEE ________ defines VLAN frame tagging.
Muddiest point
Write one thing from today that is still unclear.