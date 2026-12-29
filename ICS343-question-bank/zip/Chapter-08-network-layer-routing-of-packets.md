# Chapter 8 · Network Layer: Routing of Packets

## 8.7.2 Questions

### Q8-1

In a graph, if we know that the shortest path from node A to node G is (A→B→E→G), what is the shortest path from node G to node A?

### Q8-2

Assume the shortest path in a graph from node A to node H is A → B→ H. Also assume that the shortest path from node H to node N is H → G → N. What is the shortest path from node A to node N?

### Q8-3

Explain why a router using link-state routing needs to receive the whole LSDB before creating and using its forwarding table. In other words, why can’t the router create its forwarding table with a partially received LSDB?

### Q8-4

Is the path-vector routing algorithm closer to the distance-vector routing algorithm or to the link-state routing algorithm? Explain.

### Q8-5

List three types of autonomous systems (ASs) described in the text and make a comparison between them.

### Q8-6

Explain the concept of hop count in RIP. Can you explain why no hop is counted between N1 and R1 in Figure 8.15?

![Figure 8.15](figures/figure-8.15.png)

### Q8-7

Assume that we have an isolated AS running RIP. We can say that we have at least two different kinds of datagram traffic in this AS. The first kind carries the messages exchanged between hosts; the second carries messages belonging to RIP. What is the difference between the two kinds of traffic when we think about source and destination IP addresses? Does this show that routers also need IP addresses?

### Q8-8

Router A sends two RIP messages to two immediate neighboring routers, B and C. Do the two datagrams carrying the messages have the same source IP addresses? Do the two datagrams have the same destination IP addresses?

### Q8-9

At any moment, a RIP message may arrive at a router that runs RIP as the routing protocol. Does it mean that the RIP process should be running all the time?

### Q8-10

Why do you think RIP uses UDP instead of TCP?

### Q8-11

We say that OSPF is a hierarchical intradomain protocol, but RIP is not. What is the reason behind this statement?

### Q8-12

In a very small AS using OSPF, is it more efficient to use only one single area (backbone) or several areas?

### Q8-13

Why do you think we need only one update RIP message, but several OSPF update messages?

### Q8-14

OSPF messages are exchanged between routers. Does this mean that we need to have OSPF processes run all the time to be able to receive an OSPF message when it arrives?

### Q8-15

OSPF messages and ICMP messages are directly encapsulated in an IP datagram. If we intercept an IP datagram, how can we tell whether the payload belongs to OSPF or ICMP?

### Q8-16

Explain what type of OSPF link state is advertised in each of the following cases:

- **a.** a router needs to advertise the existence of another router at the end of a point-to-point link.
- **b.** a router needs to advertise the existence of two stub networks and one transient network.
- **c.** a designated router advertises a network as a node.

### Q8-17

Can a router combine the advertisement of a link and a network in one single link-state update?

### Q8-18

Explain why we can have different intradomain routing protocols in different ASs, but we need only one interdomain routing protocol in the whole Internet.

### Q8-19

Can you explain why BGP uses the services of TCP instead of UDP?

### Q8-20

Explain why policy routing can be implemented on an interdomain routing, but it cannot be implemented on an intradomain routing.

### Q8-21

Distinguish between multicasting and multiple-unicasting.

### Q8-22

When we send an e-mail to multiple recipients, are we are using multicasting or multiple unicasting? Give the reason for your answer.

### Q8-23

Define which of the following addresses are multicast addresses.

- **a.** 224.8.70.14
- **b.** 226.17.3.53
- **c.** 240.3.6.25

### Q8-24

Can a host have more than one multicast address? Explain.

### Q8-25

It is obvious that we need to have spanning trees for both unicasting and multicasting. How many leaves of the tree are involved in a transmission in each case?

- **a.** a unicast transmission
- **b.** a multicast transmission

### Q8-26

Assume we have 20 hosts in a small AS. There are only four groups in this AS. Find the number of spanning trees in each of the following approaches.

- **a.** source-based tree
- **b.** group-shared tree

### Q8-27

We say that a router in DVMRP creates a shortest-path tree on demand. What is the meaning of this statement? What is the advantage of creating shortest-path trees only on demand?

### Q8-28

Does RPF actually create a shortest-path tree? Explain.

### Q8-29

Does RPB actually create a shortest-path tree? Explain. What are the leaves of the tree?

### Q8-30

Does RPM actually create a shortest-path tree? Explain. What are the leaves of the tree?

### Q8-31

List three steps that a DVMRP router uses to create a source-based tree. Which phase is responsible for creating the part of the tree from the source to the current router? Which phase is responsible for creating a broadcast tree with the router as the root? Which phase is responsible for changing the broadcast tree to a multicast tree?

### Q8-32

Explain why PIM is called Protocol Independent Multicast.

### Q8-33

Which version of PIM uses the first and the third steps of DVMRP? What are these two steps?

### Q8-34

Explain why broadcasting the first or the first few messages is not important in PIM-DM, but it is important in PIM-SM.

## 8.7.3 Problems

### P8-1

Assume that the shortest distance between nodes a, b, c, and d to node y and the costs from node x to nodes a, b, c, and d are as follows:

D<sub>ay</sub> = 5 D<sub>by</sub> = 6 D<sub>cy</sub> = 4 D<sub>dy</sub> = 3  
c<sub>xa</sub> = 2 c<sub>xb</sub> = 1 c<sub>xc</sub> = 3 c<sub>xd</sub> = 1

What is the shortest distance between node x and node y, D<sub>xy</sub>, according to the Bellman-Ford equation?

### P8-2

Assume a router using RIP has 10 entries in its forwarding table at time t<sub>1</sub>. Six of these entries are still valid at time t<sub>2</sub>. Four of these entries have been expired 70, 90, 110, and 210 s before time t<sub>2</sub>. Find the number of periodic timers, expiration timers, and garbage collection timers running at time t<sub>1</sub> and time t<sub>2</sub>.

### P8-3

When does an OSPF router send each of the following messages?

- **a.** hello
- **b.** data description
- **c.** link-state request
- **d.** link-state update
- **e.** link-state acknowledge

### P8-4

To understand how the distance-vector algorithm in Table 8.1 works, let us apply it to a four-node internet as shown in Figure 8.40.

Assume that all nodes are initialized first. Also assume that the algorithm is applied, one at a time, to each node, respectively (A, B, C, D). Show that the process converges and all nodes will have their stable distance vectors.

> **Source note.** The PDF labels Figure 8.40 for P8-5 and shows a Query/Report diagram. Figure 8.42 shows a four-node network with nodes A–D.

![Table 8.1](figures/table-8.1.png)

![Figure 8.40](figures/figure-8.40.png)

![Figure 8.42](figures/figure-8.42.png)

### P8-5

In distance-vector routing, good news (decrease in a link metric) will propagate fast. In other words, if a link distance decreases, all nodes quickly learn about it and update their vectors. In Figure 8.41, we assume that a four-node internet is stable, but suddenly the distance between nodes A and D, which is currently 6, is decreased to 1 (probably due to some improvement in the link quality). Show how this good news is propagated, and find the new distance vector for each node after stabilization.

> **Source note.** Figure 8.41 in the PDF shows a different diagram. The four-node network in Figure 8.42 shows an A–D link of cost 6.

![Figure 8.41](figures/figure-8.41.png)

![Figure 8.42](figures/figure-8.42.png)

### P8-6

In distance-vector routing, bad news (increase in a link metric) will propagate slowly. In other words, if a link distance increases, sometimes it takes a long time for all nodes to know the bad news. In Figure 8.40 (see problem P8-5), we assume that a four-node internet is stable, but suddenly the distance between nodes B and C, which is currently 2, is increased to infinity (link fails). Show how this bad news is propagated, and find the new distance vector for each node after stabilization. Assume that the implementation uses a periodic timer to trigger updates to neighbors (no more updates are triggered when there is change). Also assume that if a node receives a higher cost from the same previous neighbor, it uses the new cost because this means that the old advertisement is not valid anymore. To make the stabilization faster, the implementation also suspends a route when the next hop is not accessible.

> **Source note.** Figure 8.40 in the PDF shows a different diagram. The four-node network in Figure 8.42 shows a B–C link of cost 2.

![Figure 8.40](figures/figure-8.40.png)

![Figure 8.42](figures/figure-8.42.png)

### P8-7

In computer science, when we encounter an algorithm, we often need to ask about the complexity of that algorithm (how many computations we need to do). To find the complexity of the distance vector’s algorithm, find the number of operations a node needs to do when it receives a vector from a neighbor.

### P8-8

Assume that the network in Figure 8.42 uses distance-vector routing with the forwarding table as shown for each node.

If each node periodically announces their vectors to the neighbor using the poisoned-reverse strategy, what is the distance vector advertised in each of the appropriate period?

- **a.** from A to B
- **b.** from C to D
- **c.** from D to B
- **d.** from C to A

> **Source note.** In the PDF, Figure 8.42 is captioned “Problem P8-9”.

![Figure 8.42](figures/figure-8.42.png)

### P8-9

Assume that the network in Figure 8.41 (see Problem P8-8) uses distance-vector routing with the forwarding table as shown for each node. If each node periodically announces their vectors to the neighbor using the split-horizon strategy, what is the distance vector advertised in the appropriate period?

- **a.** from A to B
- **b.** from C to D
- **c.** from D to B
- **d.** from C to A

> **Source note.** The PDF names Figure 8.41, but P8-8 refers to the forwarding tables in Figure 8.42. Both figures are included.

![Figure 8.41](figures/figure-8.41.png)

![Figure 8.42](figures/figure-8.42.png)

### P8-10

Assume that the network in Figure 8.41 (see Problem P8-8) uses distance-vector routing with the forwarding table as shown for each node. If node E is added to the network with a link of cost 1 to node D, can you find the new forwarding tables for each node without using the distance-vector algorithm?

> **Source note.** The PDF names Figure 8.41, but P8-8 refers to the forwarding tables in Figure 8.42. Both figures are included.

![Figure 8.41](figures/figure-8.41.png)

![Figure 8.42](figures/figure-8.42.png)

### P8-11

Create the forwarding table for node A in Figure 8.10.

![Figure 8.10](figures/figure-8.10.png)

### P8-12

Create the shortest-path tree and the forwarding table for node G in Figure 8.8.

![Figure 8.8](figures/figure-8.8.png)

### P8-13

Create the shortest-path tree and the forwarding table for node B in Figure 8.8.

![Figure 8.8](figures/figure-8.8.png)

### P8-14

Use Dijkstra’s algorithm (Table 4.4) to find the shortest-path tree and the forwarding table for node A in Figure 8.43.

> **Source note.** The PDF names Table 4.4, which covers 10 Gigabit Ethernet. Dijkstra’s algorithm appears in Table 8.2. Figure 8.43 is captioned “Problem P8-15”.

![Table 4.4](figures/table-4.4.png)

![Figure 8.43](figures/figure-8.43.png)

![Table 8.2](figures/table-8.2.png)

### P8-15

In computer science, when we encounter an algorithm, we often need to ask about the complexity of that algorithm (how many computations we need to do). To find the complexity of Dijkstra’s algorithm, find the number of searches we have do to find the shortest path for a single node when the number of nodes is n.

### P8-16

Assume that A, B, C, D, and E in Figure 8.44 are autonomous systems (ASs). Find the path vector for each AS using the algorithm in Table 8.3. Assume that the best path in this case is the path that passes through the shorter list of ASs. Also assume that the algorithm first initializes each AS and then is applied, one at a time, to each node respectively (A, B, C, D, E). Show that the process converges and all ASs will have their stable path vectors.

![Figure 8.44](figures/figure-8.44.png)

![Table 8.3 (part 1)](figures/table-8.3-part-1.png)

![Table 8.3 (part 2)](figures/table-8.3-part-2.png)

### P8-17

In Figure 8.24, assume that the intra-AS routing protocol used by AS1 is OSPF, but the one used by AS2 is RIP. Explain how R5 can find how to route a packet to N4.

![Figure 8.24](figures/figure-8.24.png)

### P8-18

In Figure 8.24, assume that the intra-AS routing protocol used by AS4 and AS3 is RIP. Explain how R8 can find how to route a packet to N13.

![Figure 8.24](figures/figure-8.24.png)

### P8-19

A multicast address for a group is 232.24.60.9. What is its 48-bit Ethernet address for a LAN using TCP/IP?

### P8-20

Change the following IP multicast addresses to Ethernet multicast addresses. How many of them specify the same Ethernet address?

- **a.** 224.18.72.8
- **b.** 235.18.72.8
- **c.** 237.18.6.88
- **d.** 224.88.12.8

### P8-21

A router using DVMRP receives a packet with source address 10.14.17.2 from interface 2. If the router forwards the packet, what are the contents of the entry related to this address in the unicast routing table?

### P8-22

Router A sends a unicast RIP update packet to router B that says 134.23.0.0/16 is seven hops away. Network B sends an update packet to router A that says 13.23.0.0/16 is four hops away. If these two routers are connected to the same network, which one is the designated parent router?

### P8-23

Assume that m is much less than n and that router R is connected to n networks in which only m of these networks are interested in receiving packets related to group G. How can router R manage to send a copy of the packet to only those networks interested in group G?
