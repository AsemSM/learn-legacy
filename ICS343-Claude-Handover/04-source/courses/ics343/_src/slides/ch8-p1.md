# ch8-p1 (261-Ch08-Network Layer-Routing of Packets-Part 01.pdf, 32 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Network Layer: Routing of Packets
Chapter 08 –Part 01
These slides are based on:
Chapter 8, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair

## s02
Outlines
 Introduction
 Routing Algorithms
 Unicast Routing 
Protocols
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s03
INTRODUCTION
Imagine that you want to send a package from Dhahran to Riyadh.
The package cannot travel directly through the sky. It must pass through several 
roads, intersections, and checkpoints until it reaches its destination.
Computer networks work in a similar way.
When a device sends data, the packet travels through multiple routers. Each router 
must answer one important question:
“Which path should this packet take next?”
This process is called routing.
Today, we will focus on unicast routing, where one sender communicates with one 
specific receiver.
For example:
Your computer → Router → Router → Router → Web Server
But how does each router choose the best path?
How does it know where the destination is?
And what happens if one path becomes unavailable?
By the end of this lecture, you will understand how routers make these 
decisions and how protocols help packets reach the correct destination.
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s04
INTRODUCTION
 To manage scalability in the Internet, unicast routing is conducted using 
hierarchical routing
 Internet is divided into Autonomous Systems (ASs)
 Routing within one AS
 Routing between ASs
 Our goals:
 First, discuss the general concept of unicast routing
 Then, show how we can apply them to the Internet
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s05
General Idea
▪ In unicast routing, a packet is routed, hop by hop, from its source to its 
destination with the help of forwarding tables. 
▪ The source host needs no forwarding table because it delivers its packet to the 
default router in its local network. 
▪ The destination host needs no forwarding table either because it receives the 
packet from its default router in its local network. 
▪ This means that only the routers that glue together the networks on the internet 
need forwarding tables. 
From Source Router to Destination Router 
If a datagram is to be delivered to only one destination = unicast routing.
If the datagram is to be delivered to several destinations = multicast routing
If the datagram is to be delivered to all destinations = broadcast routing
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s06
Network as a Graph
 To find the best route, the network can be modeled as a weighted graph. 
 Each router is a node and each network between a pair of routers as an edge 
 Each edge is associated with a cost
 Example
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s07
Think
What is the best route between A and E? 
What is the best route between B and F? 
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s08
Least-Cost Routing
 When modeling a network as a weighted graph, one of the ways to
interpret the best route from the source router to the destination router is
to find the least cost between the two.
Least Cost Trees
 A least-cost tree is a tree with the source router as the root that spans the
whole graph (visits all other nodes) and in which the path between the root
and any other node is the shortest
 A better way to see all of these paths is to combine them in a least-cost tree
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s09
Think
 A computer network contains 15 routers. If the network requires one 
least-cost path from every router to every other router, how many least￾cost paths are needed in total? Assume paths from A to B and from B to 
A are different.
A. 15
B. 30
C. 210
D. 225
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
 In general, we need N × (N − 1) least-cost
paths for N node network

## s10
Example: Least-cost trees
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s11
Think
Draw the least-cost tree for the Root C?
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s12
Answer
9-1+2- 12
ROOT C
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
To construct the least-cost tree rooted at C, apply Dijkstra’s algorithm.

## s13
ROUTING ALGORITHMS
 Several routing algorithms have been designed in the past. 
 The differences between these methods are in
 the way they find the least cost and 
 the way they create the least-cost tree for each node. 
 In this section, we discuss the common algorithms; later we 
show how a routing protocol in the Internet implements one 
of these algorithms.
 Three Routing algorithms:
 Distance-Vector Routing
 Link-State Routing
 Path-Vector Routing
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s14
The distance vector corresponding to a tree
a one-dimensional array to
represent the tree
The name of the distance vector defines the 
root, the indexes define the destinations, and 
the value of each cell defines the least cost
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s15
Bellman-Ford Equation
9-1+2- 15
▪ The heart of DV routing is the Bellman-Ford equation 
▪ Used to find the least cost (shortest distance) between a source node, x, and a 
destination node, y, through some intermediary nodes (a, b, c, . . .).
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s16
Distance-Vector (DV) Routing
 Finds the best route by running at each node independently and
asynchronously
 First, each router creates is a distance vector with the elementary
information it has about its immediate neighbors.
 DV represents an incomplete tree
 Next, DVs are continuously exchanged between immediate neighbors to
make the trees more and more complete and to represent the whole
network
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s17
Example: Initialization
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s18
Example: Updating distance vectors
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s19
Distance-vector routing algorithm for a node
1 Distance_Vector_Routing ( )
2 {
3 // Initialize (create initial vectors for the node)
4 D[myself ] = 0
5 for (y = 1 to N)
6 {
7 if (y is a neighbor)
8 D[y] = c[myself][y]
9 Else
10 D[y] = ∞
11 }
12 send vector {D[1], D[2], …, D[N]} to all neighbors
13 // Update (improve the vector with the vector received from a neighbor)
14 repeat (forever)
15 {
16 wait (for a vector Dw
from a neighbor w or any change in the link)
17 for (y = 1 to N)
18 {
19 D[y] = min [D[y], (c[myself ][w] + Dw
[y])] // Bellman-Ford equation
20 }
21 if (any change in the vector)
22 send vector {D[1], D[2], …, D[N]} to all neighbors
23 }
24 }
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s20
Count-to-Infinity Problem (2-node instability) 
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 20
Count-to-Infinity Problem if a link is broken (cost 
becomes infinity)
It sometimes takes several updates before
the cost for a broken link is recorded as infinity by all routers. 
The cost of reaching X increases gradually until it reaches infinity. Both A and B finally know that X 
cannot be reached. However, during this time the system is not stable (node A thinks that the route to 
X is via B; node B thinks that the route to X is via A)
Solution to Instability 
- Split Horizon
- Poisoned Reverse 
Can stability be guaranteed for 2-node instability? Yes
Can stability be guaranteed for 3-node instability? No
--Homework activity

## s21
Link-State Routing
9-1+2- 21
▪ Another routing algorithm for creating least-cost trees and 
forwarding tables is Link-State (LS) routing
▪ Uses the term link-state to define the characteristics of a link (an 
edge) that represents a network in the internet 
▪ The cost associated with an edge defines the state of the link
▪ Links with lower costs are preferred to links with higher costs; if the 
cost of a link is infinity, it means that the link does not exist or has 
been broken.
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s22
Example of a link-state database
9-1+2- 22
▪ The collection of states for all links is called link-state database (LSDB).
▪ There is only one LSDB for the whole internet and each node needs a 
copy of it to create the least-cost tree.
▪ Example
▪ LSDB can be represented as 2D array (matrix) in which the value of each cell 
defines the cost of the corresponding link.
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s23
Example: Initial LSPs are created and sent out by each 
node to build LSDB – Flooding 
F
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s24
Formation of Least-Cost Tree
9-1+2- 24
To create a least-cost tree for itself, using the shared LSDB, each 
node needs to run the famous iterative Dijkstra Algorithm:
1. The node chooses itself as the root of the tree, creating a tree 
with a single node, and sets the total cost of each node based on 
the information in the LSDB. 
2. The node selects one node, among all nodes not in the tree, 
which is closest to the root, and adds this to the tree. 
3. The node repeats step 2 until all nodes are added to the tree.
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s25
Dijkstra’s algorithm
9-1+2- 25
1 Dijkstra_Algorithm( )
2 {
3 // Initialization
4 Tree = {root} // Tree is made only of the root
5 for (y = 1 to N) // N is the number of nodes
6 {
7 if (y is the root)
8 D [y] = 0 // D [y] is shortest distance from root to node y
9 else if (y is a neighbor)
10 D [y] = c[root][y] // c [x] [y] is cost between nodes x and y in LSDB
11 Else
12 D [y] = ∞
13 }
14 // Calculation
15 Repeat
16 {
17 find a node w, with D [w ] minimum among all nodes not in the Tree
18 Tree = Tree ∪ {w} // Add w to tree
19 // Update distances for all neighbor of w
20 for (every node x, which is neighbor of w and not in the Tree)
21 {
22 D[x] = min{D[x], (D[w] + c[w][x])}
23 }
24 } until (all nodes included in the Tree)
25 }
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s26
Example: Least-cost tree construction 
9-1+2- 26
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s27
Think
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
In Dijkstra’s algorithm, which node should be selected next after the source node 
A if the tentative distances are:
B = 2 
C = 7 
D = 3 
E = 6 
F = ∞ 
G = ∞
A. Node B
B. Node C
C. Node D
D. Node E
Correct answer: A. Node B
Explanation:
Dijkstra’s algorithm selects the unvisited node with the 
smallest tentative distance. Node B has the smallest value, 2, 
so it is selected next

## s28
Activity
 Compare the pros and cons of DV and LS routings 
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 28

## s29
Path-Vector Routing
9-1+2- 29
▪ Both link-state and distance-vector routing are based on the least-cost goal. 
▪ However, there are instances where this goal is not the priority.
▪ For example, assume that there are some routers in the internet that a 
sender wants to prevent its packets from going through. 
▪ In other words, the least-cost goal, applied by LS or DV routing, does not 
allow a sender to apply specific policies to the route a packet may take. 
▪ To respond to these demands, a third routing algorithm, called path-vector 
(PV) routing has been devised.
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s30
Example: Path vectors made at booting time
9-1+2- 30
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets
Some common policies 
- use the minimum number of nodes to be visited 
- avoid some nodes as the middle node in a route

## s31
Updating path vectors
9-1+2- 31
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets

## s32
Path-vector algorithm for a node
1 Path-vector algorithm for a node
2 {
3 // Initialization
4 for (y = 1 to N)
5 {
6 if ( y is myself)
7 Path[ y] = myself
8 else if (y is a neighbor)
9 Path[ y] = myself + neighbor node
10 else
11 Path[ y] = empty
12 }
13 Send vector {Path[1], Path[2], …, Path[ y]} to all neighbors
14 // Update
15 repeat (forever)
16 {
17 wait (for a vector Pathw from a neighbor w)
18 for ( y = 1 to N)
19 {
20 if (Pathw includes myself)
21 discard the path // Avoid any loop
22 else
23 Path[ y] = best {Path[ y], (myself + Pathw[ y])}
24 }
25 If (there is a change in the vector)
26 Send vector {Path[1], Path[2], …, Path[ y]} to all neighbors
27 }
28 } // End of Path Vector
ICS343-Fundamentals of Computer Networks - Chap-8- Network Layer- Routing of Packets