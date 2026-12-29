Chapter 8
PRACTICE SET
Answers to Questions
Q8-1.	According to the principle we mentioned in the text, the shortest path is the inverse of the original one. The shortest path is G  E  B  A.
Q8-3.  	Link-state routing uses Dijkstra’s algorithm to first create the shortest-path   tree before creating the forwarding table. The algorithm needs to have the complete LSDB to start.
Q8-5. 	The three ASs described in the text are stub, multihomed, and transient. The  first two do not allow transient traffic; the third does. The stub and multihomed ASs are similar in that they are either the sink or source of traffic; the first is connected to only one other AS, but the second is connected to more than one ASs.
Q8-7. 	The source and destination IP addresses in datagrams carrying  payloads between the hosts are the IP addresses of the hosts; the IP addresses carrying routing update packets between routers are IP addresses of the routing interfaces from which the packets are sent or received. This shows that a router needs as many IP addresses as it has interfaces.
Q8-9. 	Although RIP is running as a process using the service of the UDP, the process is called a daemon because it is running all the time in the background. Each router acts both as a client and a server; it acts as a client when there is a message to send; it acts as a server when a message arrives.
Q8-11. 	OSPF divides an AS into areas, in which routing in each area is independent from the others; the areas only exchange a summary of routing information between them. RIP, on the other hand, considers the whole AS as one single entity.
Q8-13. 	In RIP, each router just needs to share its distance vector with its neighbor. Since each router has one type of distance vector, we need only one update message. In OSPF, each router needs to share the state of its links with every other router. Since a router can have several types of links (a router link, a network link, …), we need several update messages.
Q8-15. 	The type of payload can be determined from the value of the protocol field. The protocol field value for ICMP is 01; for OSPF, it is 89.
Q8-17.  	It cannot. A link needs to be advertised in a router link LSP; a network needs to be advertised in a network link LSP.
Q8-19. 	BGP is designed to create semi-permanent communication between two BGP speakers; this requires the service of TCP. A connection is made between the two speakers and remains open, while the messages are exchanged between them. UDP cannot provide such a service.
Q8-21. 	In multicasting, the sender host sends only one copy of the message, but it is multiplied at the routers if needed; all multiplied copies have the same destination address. In multiple-unicasting, the sender host sends one copy for each destination; each copy has its own destination address.
Q8-23. 	The multicast address block is 224.0.0.0/4. In other words, a multicast address is between 224.0.0.0 and 239.255.255.255. Based on this criteria we have
	a.  A multicast	b.  A multicast		c.  Not a multicast
Q8-25.	
a.	In unicast communication, the destination is only one of the leaves of the tree in each transmission.
b.	In multicast communication, the destination may be one or more leaves of the tree in each transmission.
Q8-27.	DVMRP allows a router to create the shortest path-tree whenever it receives a multicast packet (on demand).
a.	The number of shortest-path trees in DVMRP that use the source-based approach is huge.
b.	If each router created all of the required multicast shortest-path trees, it would be a huge overhead.
Q8-29. 	RPB creates a broadcast shortest path tree with the source as the root and networks as the leaves. In other words, it tries a shortest path from the source to every network assuming that all networks are interested to receive that particular group message.
Q8-31.	Each router using DVMRP creates the shortest-path three in three steps:
a.	In the first step, the router uses the RPF algorithm to keep only packets that have arrived from the source using the shortest-path three.
b.	In the second step, the router uses the RPB algorithm to create a broadcast tree.
c.	In the third step, the router use the RPM algorithm to change the broadcast tree created in the second step to a multicast tree.
Q8-33. 	PIM-DM is very similar to DVMRP, but it does not care about controlling the broadcast step of DVMRP because it assumes that most networks have a loyal member in each group. It only uses the first step (RPF) and the third step (RPM).
Answers to Problems
P8-1.
		Dxy = min {(cxa + Day), (cxb + Dby), (cxc + Dcy), (cxd + Ddy)}
		Dxy = min {(2 + 5), (1 + 6), (3 + 4), (1 + 3)} = min {7, 7, 7, 4} = 4
P8-3.
a.	The hello message (type 1) is used by a router to introduce itself to neighboring routers
b.	The data description message (type 2) is sent in response to a hello message. A router sends its full LSDB to the newly joined router.
c.	The link-state request message (type 3) is sent by a router that needs information about a specific LS.
d.	The link-state update message (type 4) is sent by a router to other routers for building the LSDB.
e.	The link-state acknowledge message (type 5) is sent by a router to announce the receiving of a link-state update message.
P8-5. 	Two nodes, A and D, see the changes. These two nodes update their vectors immediately. We assume that changes in each round are fired in the order A, B, C, D. The following shows that the internet is actually stable after two rounds of updates, but more updates are fired to assure the system is stable. We have shown only three columns for each forwarding table, but RIP usually uses more than columns. Also note that we have used the yellow color to show the changed in cost field, which triggers updates. The cost and the next hop fields participate in updating. See Figure 8.2.
Figure 8.2  Solution to Problem P8-5
 [image] 
P8-7.  	The number of operations in each iteration of the algorithm is n, in which n is the number of nodes in the network. In computer science, this complexity is written as O(n) and is referred to as Big-O notation.
P8-9.	The following shows the advertisement in each case (a triplet defines the destination, cost, and the next hop):
a.	From A to B: (A, 0, A), (C, 4, A).
b.	From C to D: (A, 4, C), (C, 0, C).
c.	From D to B: (C, 6, D), (D, 0, D).
d. 	From C to A: (B, 8, D), (C, 0, C), (D, 6, C).
P8-11.	Figure 8.5 shows the table for node using the least-cost tree.
Figure 8.5  Solution to Problem P8-11
 [image] 
P8-13.	Figure 8.7 shows the steps to create the shortest path tree for node B and the forwarding table for this node.
Figure 8.7  Solution to Problem P8-13
 [image] 
P8-15. 	The number of searches in each iteration of Dijkstra’s algorithm is different.   In the first iteration, we need n number of searches, in the second iteration, we need (n − 1), and finally in the last iteration, we need only one. In other words, the total number of searches for each node to find its own shortest-path tree is
	 [image] 
	The series can be calculated if it is written twice: once in order and once in the reverse order. We then have n items, each of value (n + 1), which results in n(n + 1). However, we need to divide the result by 2. In computer science, this complexity is written as O(n2) and is referred to as Big-O notation.
P8-17. 	Router R1, using its OSPF forwarding table, knows how to forward a packet destined for N4. R1 announces this reachability to R5 using an eBGP session. R5 adds an entry to its RIP forwarding table that shows R1 as the next router for any packet destined for N4.
P8-19. 	The AS number 24101 is (94.37) in base 256. We insert this two bytes in the block 233.x.y.0 to get the block 233.94.37.0/24.
P8-21. 	To answer this question, we need to know the number of hops between the router and the source and the network address of the network where the source is located. Assuming the network address is 10.0.0.0, the entries look like
| Destination | Hops | Interface |
|  |  |  |
| 10.0.0.0 | X | 2 |
|  |  |  |
P8-23.	Router R can prune n  m networks that have no interest in the group.