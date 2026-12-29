# ch8-p2 (261-Ch08-Network Layer-Routing of Packets-Part 02.pdf, 27 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Network Layer: Routing of Packets
Chapter 08 –Part 02
These slides are based on:
Chapter 8, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair

## s02
Outlines
 Unicast Routing Protocols
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s03
8-3 UNICAST ROUTING PROTOCOLS
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
 Three common protocols used in the Internet: 
1. Routing Information Protocol (RIP)
Based on the distance-vector algorithm
2. Open Shortest Path First (OSPF) 
Based on the link-state algorithm
3. Border Gateway Protocol (BGP) 
Based on the path-vector algorithm

## s04
Internet Structure
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
 Before discussing unicast routing protocols, we need to understand the
structure of today’s Internet.
 Although it is difficult to give a general view of the Internet today, we can
say it has changed from a tree-like structure, with a single backbone, to a
multi-backbone structure run by different private corporations today

## s05
Autonomous Systems and Hierarchical Routing
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
▪ Scalability:
▪ The Internet has a huge number of networks and routers. 
▪ One protocol would create very large forwarding tables, slow down route searching, 
and generate excessive traffic when tables are updated.
▪ Administrative control:
▪ The Internet consists of different Autonomous Systems (ASs) 
▪ Each AS is owned and each managed by a separate authority (e.g. ISP or large 
enterprise)
▪ Each AS receives a unique Autonomous System Number (ASN) from ICANN).
▪ Routing 
▪ Intradomain routing (within AS)
▪ Interdomain routing (between ASs)

## s06
Routing Information Protocol (RIP)
 RIP is one of the oldest, simplest, dynamic, and widely used intradomain 
routing protocols 
 A router in this protocol basically implements a modified distance-vector 
routing 
 Since a router in an AS needs to know how to forward a packet to 
subnets in an AS, RIP routers advertise the cost of reaching different 
networks instead of reaching other nodes in a theoretical graph. 
 i.e., the cost is defined between a router and the network in 
which the destination host is located
 Used in small networks (ASs) with max distance or 15 hops 
 RIP is implemented as C/S by by exchanging messages between two 
processes (RIP messages are encapsulated in UDP on port 520) 
 In BSD, RIP is daemon process (running in the background) named routed
 Versions: RIP1, RIP2 with backward compatibility 
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s07
Example: Using RIP and next hop (router) forwarding tables
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
For example, to reach to a destination in N4 from R1, R1 → R2 → R3 → N4.
Third column is not used for forwarding but for updating the table when there is a change

## s08
Example of an autonomous system using RIP (Part I)
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s09
Example of an autonomous system using RIP (Part II)
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
• Update messages have simple format 
• RIP uses a periodic countdown timer to 
control advertising of regular updates 
messages (random between 25 to 35s 
to prevent all routers sending their 
messages at the same time)
• RIP uses an expiration timer set to 180s 
• Garbage collection timer set to 120s to 
purge a route from forwarding table
• RIP uses DV which can converge 
slowly
• Count-to-infinity and loops
• Uses poison reverse and split horizon 
strategies
• Less robust: if there is a failure or 
corruption of one router, the 
problem will be propagated to all 
routers and forwarding tables will be 
affected

## s10
Think
 How does RIP define the routing cost when forwarding packets within an 
autonomous system?
A. The cost between two destination hosts
B. The cost between two routers only
C. The cost between a router and the destination network
D. The cost based only on the physical distance between routers
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
➢ Correct Answer: C. 
➢ Explanation:
RIP is a distance-vector intradomain routing protocol. Instead of 
advertising the cost to reach individual nodes, RIP routers advertise the 
cost of reaching different destination networks or subnets.

## s11
Open Shortest Path First (OSPF)
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
 An intradomain routing protocol like RIP
 It is based on the link-state routing protocol
 Metric: Each link can be assigned a weight based on the 
throughput, round-trip time, reliability, and so on.
 Each OSPF router can create a forwarding table after finding 
the shortest-path tree between itself and the destination 
using Dijkstra’s algorithm

## s12
Metric in OSPF
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
The cost of reaching a destination from the host is calculated from the
source router to the destination network
A weight can be assigned based on throughput, round-trip time, reliability, etc. 
Different service types (TOSs) can have different weights

## s13
Example: Forwarding tables in OSPF
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s14
OSPF Areas in an autonomous system
OSPF can handle routing in small or large AS, 
To mitigate the problem of huge volume of traffic due to flooding, AS is divided 
into areas (each acts as small independent domain) – OSPF creates another level 
of hierarchy – OSPF is also more robust than RIP 
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s15
Border Gateway Protocol (BGP)
 Each autonomous system uses one of the two common intradomain protocols, RIP 
or OSPF and knows how to reach a network in within AS but does know how to 
reach a network in another AS
 BGP, and in particular BGP4, is a complex protocol but here we introduce the 
basics of BGP and its relationship with RIP or OSPF
 BGP4 is based on the path-vector algorithm described before, but tailored to 
provide information about reachability of networks in the Internet
 BGP performance can be compared with RIP
 BGP exchanges a lot of messages to create forwarding tables, but is free from loops and count-to￾infinity
 Has similar weakness for RIP if there is a failure or corruption of one router, the problem will be 
propagated to all routers and forwarding tables will be affected 
 To enable each router to route a packet to any network in the internet
 first install a variation of BGP4, called external BGP (eBGP), on each border router (the one at the 
edge of each AS that is connected to a router at another AS). 
 then install the second variation of BGP, called internal BGP (iBGP), on all routers 
➢ border routers will be running three routing protocols (intradomain, eBGP, and iBGP), but other 
routers are running two protocols (intradomain and iBGP)
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s16
Example: sample internet with four ASs
▪ The heart of distance-vector routing is the famous Bellman-Ford equation
▪ This equation is used to find the least cost (shortest distance) between a source 
node, x, and a destination node, y, through some intermediary nodes (a, b, c, . . .)
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
AS2, AS3, and AS4 are stub autonomous systems; AS1 is a transient one 
(data exchange between AS2, AS3, and AS4 should pass through AS1)

## s17
Example: eBGP operation
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s18
Example: Combination of eBGP and iBGP sessions 
in our internet
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s19
Example: Finalized BGP path tables (Part I)
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s20
Example: Forwarding tables
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s21
Example: Forwarding tables
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s22
Think
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s23
Draw the shortest path tree 
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s24
Destination Cost Next hop
A
B
C
D
E
F
G
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s25
Answer
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s26
Think
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
Which option correctly matches each Internet routing protocol with its routing 
algorithm?
A. RIP—Link-state, OSPF—Path-vector, BGP—Distance-vector
B. RIP—Distance-vector, OSPF—Link-state, BGP—Path-vector
C. RIP—Path-vector, OSPF—Distance-vector, BGP—Link-state
D. RIP—Distance-vector, OSPF—Path-vector, BGP—Link-state
Correct answer: B
•RIP uses the distance-vector algorithm.
•OSPF uses the link-state algorithm.
•BGP uses the path-vector algorithm.

## s27
Think
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
Which routing protocol is primarily used for routing between different 
autonomous systems on the Internet?
A. RIP
B. OSPF
C. BGP
D. ARP
Correct answer: C. 
Explanation:
BGP is based on the path-vector algorithm and is used for routing between 
different autonomous systems.