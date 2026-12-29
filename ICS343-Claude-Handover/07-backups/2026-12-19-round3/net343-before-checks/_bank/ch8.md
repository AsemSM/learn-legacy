# ch8: 88 bank questions (Practice MCQs, Ch. 8). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

1. A laptop in LAN-1 sends a packet to a server in LAN-5. Several routers connect the LANs. Which devices need a forwarding table to deliver this packet?  [FIGURE?]
   a) The laptop, the server, and all routers
   b) Only the laptop and its default router
   c) Only the server and the router next to it
  *d) Only the routers that connect the networks
   why: Hosts send to and receive from their default router, so they need no forwarding table. Only the routers that glue the networks together need one. [8.1.1]

2. An internet has 12 routers. Each router needs a least-cost path to every other router. How many least-cost paths are needed for the whole internet?
  *a) 132
   b) 66
   c) 144
   d) 12
   why: Each router needs a path to the other N − 1 routers: N × (N − 1) = 12 × 11 = 132. (66 counts each pair only once.) [8.1.2]

3. The same internet has 12 routers. If the least-cost paths are combined into least-cost trees, how many trees are needed for the whole internet?
   a) 11
   b) 132
  *c) 12
   d) 1
   why: There is one least-cost tree per router, with that router as the root, so N = 12 trees. [8.1.2]

4. Use the weighted graph below. What is the least cost from node A to node F?  [FIGURE?]
   a) 9
   b) 10
   c) 11
  *d) 8
   why: A → B → E → F = 2 + 4 + 2 = 8. Other routes cost more: A → B → C → F = 11, A → D → E → F = 10. [Fig 8.1]

5. Use the same graph. Which route is the least-cost route from node D to node G?
  *a) D → E → F → G (cost 8)
   b) D → A → B → C → G (cost 13)
   c) D → E → B → C → G (cost 17)
   d) D → A → B → E → F → G (cost 12)
   why: D → E → F → G = 5 + 2 + 1 = 8. The other listed routes cost 12, 13, and 17. [Fig 8.1]

6. In a graph, the shortest path from node A to node G is A → B → E → G. What is the shortest path from node G to node A?
   a) G → B → E → A
  *b) G → E → B → A
   c) G → A directly
   d) It cannot be known without the costs
   why: Least-cost routes are symmetric: the route from G to A is the reverse of the route from A to G, with the same cost. [Q8-1]

7. The shortest path from A to N passes through H. The shortest path from A to H is A → B → H, and the shortest path from H to N is H → G → N. What is the shortest path from A to N?
   a) A → H → N
   b) A → G → H → B → N
   c) A → B → G → N
  *d) A → B → H → G → N
   why: Since H is on the shortest path from A to N, we join A’s path to H with H’s path to N: A → B → H → G → N. [Q8-2]

8. In A’s least-cost tree, the cost from A to F is 8. In F’s least-cost tree, what is the cost from F to A?
   a) 16
   b) 4
  *c) 8
   d) It depends on the direction
   why: With consistent criteria, the cost from X to Y equals the cost from Y to X. The path is just reversed. [8.1.2]

9. Use the graph below (same as Figure 8.1). Which picture is the least-cost tree for node G? (The root is shaded.)  [PICTURE OPTIONS; FIGURE?]
   a) 
   b) 
   c) 
  *d) 
   why: (diagram) B and D through E From G: F = 1, C = 3, E = 3 (via F), B = 7 (via E; via C it is 8), D = 8 (via E), A = 9 (via B; via D it is 11). So B and D hang from E, and A hangs from B. [P8-12]

10. The least costs from the neighbors of node x to node y are Day = 5, Dby = 6, Dcy = 4, Ddy = 3. The link costs from x are cxa = 2, cxb = 1, cxc = 3, cxd = 1. Using the BellmanFord equation, what is Dxy?
   a) 7
   b) 3
   c) 6
  *d) 4
   why: Dxy = min{2 + 5, 1 + 6, 3 + 4, 1 + 3} = min{7, 7, 7, 4} = 4, through neighbor d. [P8-1]

11. Node x has three neighbors a, b, and c with link costs cxa = 1, cxb = 3, cxc = 6. They report Day = 7, Dby = 4, Dcy = 2. Which neighbor does x choose as the next hop to y?
  *a) b, with total cost 7
   b) c, with total cost 8
   c) a, with total cost 8
   d) c, because Dcy is smallest
   why: Totals: via a = 1 + 7 = 8, via b = 3 + 4 = 7, via c = 6 + 2 = 8. The minimum is 7 through b. A small Dcy alone does not decide; the link cost must be added. [8.2.1]

12. Router B has the vector [A=2, B=0, C=5, D=∞, E=4, F=∞, G=∞]. It receives A’s vector [A=0, B=2, C=∞, D=3, E=∞, F=∞, G=∞]. The link cost B–A is 2. What is B’s new vector?
   a) [2, 0, 5, 3, 4, ∞, ∞]
   b) [2, 0, 5, ∞, 4, ∞, ∞]
  *c) [2, 0, 5, 5, 4, ∞, ∞]
   d) [2, 0, 5, 5, 4, 6, ∞]
   why: B[y] = min(B[y], 2 + A[y]). Only D improves: min(∞, 2 + 3) = 5. All other entries stay the same. [Fig 8.6]

13. Next, B (now [2, 0, 5, 5, 4, ∞, ∞]) receives E’s vector [A=∞, B=4, C=∞, D=5, E=0, F=2, G=∞]. The link cost B–E is 4. Which entry of B’s vector changes?
   a) D changes from 5 to 9
   b) F changes from ∞ to 2
   c) No entry changes
  *d) F changes from ∞ to 6
   why: B[y] = min(B[y], 4 + E[y]). F becomes min(∞, 4 + 2) = 6. D stays 5 because 4 + 5 = 9 is larger. [Fig 8.6]

14. Use the network and tables below. Right after booting (before any exchange), what is node C’s distance vector [A, B, C, D]?  [FIGURE?]
   a) [5, 2, 0, 4]
  *b) [∞, 2, 0, 4]
   c) [∞, 2, 0, 5]
   d) [0, 2, 0, 4]
   why: At boot a node knows only itself (0) and its direct neighbors: B = 2 and D = 4. A is not a neighbor of C, so it is ∞. [Fig 8.42]

15. In the same network, C’s first vector [∞, 2, 0, 4] receives B’s first vector [3, 0, 2, 5]. What is C’s new vector?
   a) [3, 2, 0, 4]
  *b) [5, 2, 0, 4]
   c) [5, 2, 0, 7]
   d) [∞, 2, 0, 4]
   why: C[y] = min(C[y], 2 + B[y]): A = min(∞, 2 + 3) = 5; D = min(4, 2 + 5) = 4. Result [5, 2, 0, 4]. [Fig 8.42]

16. In the network below, all tables are stable. Each node uses poisoned reverse. What vector [A, B, C, D] does node A send to node B?  [FIGURE?]
  *a) [0, 3, ∞, 6]
   b) [0, ∞, 5, 6]
   c) [0, 3, 5, 6]
   d) [0, 3, ∞, ∞]
   why: Poisoned reverse: routes whose next hop is B are sent to B with cost ∞. Only A’s route to C goes through B, so C is sent as ∞. [P8-8a]

17. In the same network, each node uses poisoned reverse. What vector [A, B, C, D] does node D send to node B?
   a) [6, ∞, 4, 0]
  *b) [6, 5, 4, 0]
   c) [∞, 5, 4, 0]
   d) [6, 5, ∞, 0]
   why: All of D’s routes are direct (none use B as next hop), so nothing is poisoned. D sends its full vector [6, 5, 4, 0]. [P8-8c]

18. In the same network, each node uses poisoned reverse. What does node C send to node A?
   a) [5, 2, 0, 4]
   b) [∞, 2, 0, 4]
  *c) Nothing, because C and A are not neighbors
   d) [5, ∞, 0, 4]
   why: There is no link between C and A. Vectors are only sent to immediate neighbors, so C sends nothing to A. [P8-8d]

19. In the same network, each node uses split horizon instead. What does node A send to node B?
  *a) A = 0, B = 3, D = 6 (C is left out)
   b) A = 0, B = 3, C = 5, D = 6
   c) A = 0, C = 5, D = 6 (B is left out)
   d) A = 0, B = 3, C = ∞, D = 6
   why: Split horizon leaves out the routes learned through the receiver. A’s route to C goes through B, so C is omitted (not sent as ∞, which would be poisoned reverse). [P8-9a]

20. In the same network, the cost of link A–D suddenly drops from 6 to 1 (good news). After the network becomes stable again, which entry in B’s vector changes?  [FIGURE?]
  *a) B to D: from 5 to 4
   b) B to A: from 3 to 2
   c) B to C: from 2 to 1
   d) No entry in B changes
   why: With A–D = 1, B can reach D by B → A → D = 3 + 1 = 4, which beats the direct link of cost 5. B’s other entries do not improve. [P8-5]

21. In the same network (original costs), the link B–C fails (cost becomes ∞). After the network becomes stable again, what is the least cost from A to C?  [FIGURE?]
   a) 12
   b) 5
   c) ∞
  *d) 10
   why: Without B–C: A → D → C = 6 + 4 = 10 and A → B → D → C = 3 + 5 + 4 = 12. The least cost is 10. [P8-6]

22. In the same network (original costs), a new node E is added with a link of cost 1 to node D. What is B’s new forwarding entry for E?
   a) Cost 7, next hop C
  *b) Cost 6, next hop D
   c) Cost 7, next hop A
   d) Cost 5, next hop D
   why: E is reached only through D. B’s least cost to D is 5 (direct), so B to E = 5 + 1 = 6 with next hop D. Via C it would be 2 + 4 + 1 = 7. [P8-10]

23. A network has N nodes. A node receives one vector from a neighbor and runs the update loop in Table 8.1. About how many Bellman-Ford updates does it do?  [FIGURE?]
   a) N², one per pair of nodes
  *b) N, one per destination
   c) N − 1, one per neighbor
   d) 1, only for the sender
   why: The update loop runs once for each of the N destinations: D[y] = min(D[y], c + Dw[y]). So about N operations. [P8-7]

24. Routers A and B both reach X through A (A–X cost 1, A–B cost 1, B’s cost to X is 2). The A–X link fails. Before A can tell B, B sends its table to A. What cost does A now record for X?  [FIGURE?]
   a) ∞, X is unreachable
   b) 2, through B
  *c) 3, through B
   d) 1, through X
   why: A sees that B reaches X at cost 2 and does not know that B’s route goes through A itself. A records 1 + 2 = 3 through B. [Fig 8.7]

25. In the situation above, packets for X bounce between A and B until both costs reach infinity. What is this problem called?
   a) Split horizon
  *b) Count to infinity (two-node loop)
   c) Poisoned reverse
   d) Flooding
   why: (twonode The costs grow step by step (3, 4, 5, …) until they reach infinity. This slow spread of bad news is count to infinity; here it is the two-node loop. [8.2.1]

26. Router B learned its best route to X from router A. With split horizon, what does B tell A about X?
   a) The cost to X as ∞
  *b) Nothing; B leaves X out
   c) Its real cost to X
   d) A request for A’s cost
   why: With split horizon, B does not send back to A the information that came from A. The X entry is left out. [8.2.1]

27. Split horizon combined with poisoned reverse is used in a distance-vector network. Which instability can still happen?
   a) Instability between two nodes
   b) No instability can happen
  *c) Instability among three nodes
   d) Instability only when costs decrease
   why: Split horizon with poisoned reverse prevents two-node instability. If the loop involves three nodes, stability is not guaranteed. [8.2.1]

28. In distance-vector routing, which kind of change spreads slowly through the network?
   a) A decrease in cost (good news)
   b) A new router joining with a low cost
   c) Any change spreads at the same speed
  *d) An increase in cost (bad news)
   why: Decreases (good news) spread quickly. Increases (bad news) spread slowly and can cause count to infinity. [8.2.1]

29. A link-state database (LSDB) is built for the 7-node graph below as a 7 × 7 matrix. How many cells contain ∞?  [FIGURE?]
  *a) 24
   b) 18
   c) 42
   d) 31
   why: There are 7 × 7 = 49 cells. 7 diagonal cells are 0, and each of the 9 links fills 2 cells (18). So 49 − 7 − 18 = 24 cells are ∞. [Fig 8.8]

30. Below is an LSDB for four routers P, Q, R, and S. Which graph matches this LSDB?  [PICTURE OPTIONS; FIGURE?]
   a) 
  *b) 
   c) 
   d) 
   why: (diagram) square P–Q– R–S–P, costs 2,1,4,5 The finite entries are P–Q = 2, Q–R = 1, R–S = 4, and P–S = 5. P–R and Q–S are ∞, so there is no diagonal link. Only the square P–Q–R– S–P with these costs matches. [Fig 8.8]

31. During flooding, a router receives an LSP with a sequence number lower than the copy it already has. What does the router do?
   a) Replaces its copy and floods it
   b) Sends it back to the sender
   c) Keeps both copies
  *d) Discards the received LSP
   why: A lower sequence number means the LSP is older than the stored copy, so it is discarded and not flooded. [8.2.2]

32. A newly received LSP is newer than the stored copy. Where does the router send the new LSP?
   a) Back out of the arriving interface only
   b) To its default router only
  *c) Out of every interface except the arriving one
   d) Nowhere; it only updates the LSDB
   why: A newer LSP replaces the old copy and is flooded out of every interface except the one it came in on, so flooding eventually stops. [8.2.2]

33. Which statement describes link-state routing?
  *a) Each router tells everyone about its neighbors
   b) Each router tells its neighbors about everyone
   c) Each router asks the source for a path
   d) Each router keeps only its own neighbors
   why: In link-state routing each router tells the whole internet about its neighbors. In distance-vector routing each router tells its neighbors about the whole internet. [8.2.2]

34. Dijkstra’s algorithm runs at node A on the graph below. In which iteration is node C added to the tree, and with what cost?  [FIGURE?]
   a) Iteration 2, cost 7
   b) Iteration 4, cost 9
   c) Iteration 3, cost 6
  *d) Iteration 4, cost 7
   why: Nodes are added in order of cost: B (2), D (3), E (6), C (7), F (8), G (9). C is the fourth node added, with cost 7. [Fig 8.10]

35. Use the same graph. In node A’s forwarding table, which destinations have next hop D?  [FIGURE?]
   a) D and E
   b) D, E, and F
   c) No destination
  *d) Only D
   why: A reaches D directly (cost 3). E costs 6 through B but 8 through D, and every other node is reached through B. Only D uses next hop D. [P8-11]

36. Use the same graph. Which next hops are correct in node B’s forwarding table?  [FIGURE?]
   a) To D: E; to F: E; to G: C
  *b) To D: A; to F: E; to G: E
   c) To D: A; to F: C; to G: C
   d) To D: A; to F: E; to G: C
   why: From B: D = 5 via A (via E it is 9); F = 6 via E (via C it is 9); G = 7 via E → F (via C it is 8). [P8-13]

37. Dijkstra’s algorithm runs at node A on the graph below. In what order are the other nodes added to the tree?  [FIGURE?]
   a) B, C, D
   b) C, D, B
  *c) C, B, D
   d) B, D, C
   why: Start: C = 4, B = 5, D = ∞. Add C (4), then B (5). D becomes min(4 + 6, 5 + 2) = 7, so D is added last. [P8-14]

38. Use the same graph. Which picture is A’s least-cost tree? (The root is shaded.)  [PICTURE OPTIONS]
  *a) 
   b) 
   c) 
   d) 
   why: (diagram) A–B, A–C, B–D A–C (4) and A–B (5) are direct. D costs 7 through B (5 + 2) and 10 through C (4 + 6), so D hangs from B. [P8-14]

39. Dijkstra’s algorithm runs on a network of n nodes. Each iteration searches the remaining nodes for the minimum. The total number of searches grows like:
  *a) n × n (order of n squared)
   b) n (linear)
   c) log n
   d) n × n × n (order of n cubed)
   why: There are about n iterations, and each one searches up to n nodes for the minimum. That gives about n × n searches. [P8-15]

40. Why must a link-state router wait for the complete LSDB before it builds its forwarding table?  [FIGURE?]
   a) Dijkstra’s algorithm needs an even number of nodes
   b) The LSDB must be sent back to all routers first
   c) Its neighbors forbid early forwarding tables
  *d) A missing link can give wrong least-cost routes
   why: Dijkstra’s algorithm needs the full map. If a link is missing from the LSDB, the router may choose a longer route or find no route at all. [Q8-3]

41. Is path-vector routing closer to distance-vector or to link-state routing?
   a) Link-state: every node floods the whole map
   b) Link-state: each node runs Dijkstra’s algorithm
  *c) Distance-vector: vectors are exchanged with neighbors
   d) Neither: it uses no exchange of messages
   why: Like distance-vector routing, path-vector routing is asynchronous and distributed. Nodes exchange vectors with neighbors and update them with a Bellman-Ford-like rule. [Q8-4]

42. Node C receives B’s path vector. B’s path to D is “B, C, D”. What does C do with this path?
  *a) Discards it, because it contains C
   b) Stores “C, B, C, D” as its path
   c) Replaces its path to D with it
   d) Forwards it unchanged to D
   why: If a received path already contains the receiving node, the path is discarded to avoid a loop. Table [8.3]

43. The graph below shows five autonomous systems. Each AS prefers the path with the fewest ASs. After the path vectors are stable, what is D’s path to E?  [FIGURE?]
   a) D, A, B, C, E
  *b) D, A, B, E
   c) D, E
   d) D, B, E
   why: D’s only link is to A. From A, E is reached through B (A – B – E). D, A, B, E has fewer ASs than D, A, B, C, E. There is no D–E or D–B link. [P8-16]

44. In the same graph, C’s policy says: never use B as a middle node. What is C’s path to A?
   a) C, E, B, A
   b) C, B, A
  *c) Empty; no acceptable path exists
   d) C, E, A
   why: Both routes to A (C, B, A and C, E, B, A) use B as a middle node, and there is no E–A link. No path meets the policy, so the path is empty. [8.2.3]

45. In the graph below, node A uses two policies: (1) fewest nodes, and (2) never use C as a middle node. Which picture is A’s spanning tree? (The root is shaded.)  [PICTURE OPTIONS; FIGURE?]
   a) 
   b) 
  *c) 
   d) 
   why: (diagram) A–B, A–C, B–D, D–E B and C are direct. D: A, B, D (A, C, D uses C as a middle node). E: A, B, D, E (any route through C is not allowed). Tree edges: A–B, A– C, B–D, D–E. [Fig 8.11]

46. In Path(x, y) = best{Path(x, y), [x + Path(v, y)]}, what does the “+” operator do?
  *a) Adds x to the start of the path
   b) Adds the costs of the two paths
   c) Adds y to the end of the path
   d) Joins two vectors of equal size
   why: The (+) operator puts x at the beginning of the neighbor’s path to y. It does not add costs. [8.2.3]

47. A company connects to two ISPs for backup. Its policy does not let traffic between the two ISPs pass through its network. What type of AS is it?
   a) Stub AS
  *b) Multihomed AS
   c) Transient AS
   d) Backbone AS
   why: A multihomed AS has more than one connection to other ASs but does not let transit traffic pass through it. [8.3.1]

48. A regional provider network connects to several ASs and carries traffic between them. What type of AS is it?
   a) Stub AS
   b) Multihomed AS
   c) Customer AS
  *d) Transient AS
   why: A transient AS connects to several ASs and lets traffic pass through it. Provider and backbone networks are typical examples. [8.3.1]

49. An autonomous system number (ASN) is a 16-bit unsigned integer. How many different ASNs are possible?
   a) 32,768
   b) 65,535 × 2
   c) 4,294,967,296
  *d) 65,536
   why: A 16-bit field has 2 to the power 16 = 65,536 values. [8.3.1]

50. Why can the Internet not use one single routing protocol everywhere?
   a) Lack of IP addresses
  *b) Scalability and administrative control
   c) Different cable types
   d) Security of the backbone only
   why: One protocol would give huge tables and too much update traffic (scalability). Also, each ISP wants to control its own routing (administrative issue). [8.3.1]

51. Which statement about routing protocols is correct?
   a) RIP is interdomain; OSPF and BGP are intradomain
  *b) RIP and OSPF are intradomain; BGP is interdomain
   c) All three are interdomain protocols
   d) BGP and OSPF are intradomain; RIP is interdomain
   why: RIP (distance-vector) and OSPF (link-state) run inside an AS. BGP (path-vector) is the only interdomain protocol. [8.3.1]

52. Use the RIP network below. What is R1’s cost (in hops) to reach N5?  [FIGURE?]
   a) 5
   b) 3
  *c) 4
   d) 8
   why: The RIP hop count is the number of networks the packet crosses from R1 to the destination: N2, N3, N4, N5 = 4. [Fig 8.15]

53. In the same network, what is R3’s forwarding-table entry for N1?  [FIGURE?]
   a) Cost 2, next router R2
   b) Cost 3, next router R1
   c) Cost 5, next router R4
  *d) Cost 3, next router R2
   why: From R3, a packet to N1 crosses N3, N2, and N1 (3 hops), and the first router on the way is R2. [Fig 8.16]

54. In the same network, R1’s table has only N1 (1) and N2 (1). R2 sends N1 (2), N2 (1), N3 (1), N4 (2), N5 (3). After R1 processes R2’s table, what are R1’s entries for N4 and N5?  [FIGURE?]
   a) N4: 2 via R2; N5: 3 via R2
   b) N4: 3 via R3; N5: 4 via R3
   c) No change; R1 keeps its old table
  *d) N4: 3 via R2; N5: 4 via R2
   why: R1 adds one hop to each received cost and sets the next router to R2. N4 = 2 + 1 = 3 and N5 = 3 + 1 = 4 are new routes, so they are added. [8.3.2]

55. A RIP router receives a route whose advertised cost is 15. After adding one hop, what does the router conclude?
  *a) The destination is unreachable (16)
   b) The route is valid with cost 16
   c) The route is valid with cost 15
   d) It must ask OSPF for a cost
   why: 15 + 1 = 16, and RIP treats 16 as infinity. The destination is unreachable. [8.3.2]

56. R1 has the route (N7, cost 3, next R2). R2 now advertises N7 with cost 5. What is R1’s new route to N7?
   a) Cost 3 via R2
   b) Cost 5 via R2
  *c) Cost 6 via R2
   d) R1 deletes N7
   why: The new route comes from the same next router (R2), so R1 must accept it even though it is worse: 5 + 1 = 6 via R2. [8.3.2]

57. R1 has the route (N8, cost 4, next R3). R2 advertises N8 with cost 2. What is R1’s new route to N8?
   a) Cost 4 via R3
   b) Cost 2 via R2
  *c) Cost 3 via R2
   d) Cost 5 via R3
   why: The received route costs 2 + 1 = 3, which is lower than the old cost of 4, so R1 switches to 3 via R2. [8.3.2]

58. R1 has the route (N9, cost 2, next R3). R2 advertises N9 with cost 4. What is R1’s route to N9?
  *a) Cost 2 via R3 (unchanged)
   b) Cost 5 via R2
   c) Cost 4 via R2
   d) Cost 16, unreachable
   why: The received route costs 4 + 1 = 5, which is higher, and it comes from a different next router. R1 keeps the old route of 2 via R3. [8.3.2]

59. A RIP router has 10 entries at time t1, all valid. At t2, 6 are still valid and 4 expired 70, 90, 110, and 210 s before t2. How many (periodic, expiration, garbage-collection) timers run at t2?
   a) (1, 6, 4)
   b) (10, 6, 3)
  *c) (1, 6, 3)
   d) (1, 10, 4)
   why: There is always one periodic timer per router. The 6 valid routes have expiration timers. Garbage-collection timers last 120 s, so the routes that expired 70, 90, and 110 s ago are still timing out (3). The one that expired 210 s ago has been purged. [P8-2]

60. In the same router, how many timers of each type (periodic, expiration, garbagecollection) run at t1?
   a) (10, 10, 0)
   b) (1, 10, 10)
   c) (0, 10, 0)
  *d) (1, 10, 0)
   why: At t1 there is one periodic timer and one expiration timer for each of the 10 valid routes. No route has expired, so there are no garbagecollection timers. [P8-2]

61. RIP messages are carried inside which packets, and on which port?
   a) TCP segments, port 179
   b) IP datagrams, protocol 89
  *c) UDP datagrams, port 520
   d) UDP datagrams, port 179
   why: RIP is an application-layer process (routed) that uses UDP port 520. TCP port 179 is BGP, and IP protocol 89 is OSPF. [8.3.2]

62. Why is UDP good enough for RIP?
  *a) Updates repeat every 30 s, so losses are fixed
   b) RIP needs a reliable connection to each router
   c) TCP cannot carry routing information
   d) UDP encrypts the RIP messages
   why: RIP updates are sent again every 30 s, so a lost message is soon replaced. A reliable connection is not needed. [Q8-10]

63. Router A sends RIP messages to neighbors B and C through two different interfaces. What is true about the two datagrams?
   a) Same source and same destination address
   b) Same source, different destination address
  *c) Different source and destination addresses
   d) Different source, same destination address
   why: Each datagram leaves through a different interface, so it carries that interface’s IP address as the source. The destinations are B and C, which are different routers. [Q8-8]

64. Why is the RIP periodic timer set to a random value between 25 and 35 s?
   a) So routes expire after 30 s
  *b) So routers do not all send at once
   c) So the garbage timer can start
   d) So RIP can count to infinity faster
   why: A random value (25 to 35 s) stops all routers from sending updates at the same moment and creating bursts of traffic. [8.3.2]

65. Use the OSPF network below. Each network has the cost shown. What is R3’s total cost to reach N1?  [FIGURE?]
   a) 11
   b) 3
   c) 15
  *d) 12
   why: The cost is summed over the networks from R3 to the destination: N3 + N2 + N1 = 6 + 2 + 4 = 12. [Fig 8.19]

66. You capture an IP datagram. How can you tell whether it carries an OSPF message or an ICMP message?
  *a) Protocol field: 89 is OSPF, 1 is ICMP
   b) Port number: 520 is OSPF
   c) Port number: 179 is OSPF
   d) Only by reading the payload text
   why: OSPF and ICMP have no port numbers. The IP protocol field tells them apart: 89 means OSPF and 1 means ICMP. [Q8-15]

67. A very small AS uses OSPF. Which design is the most efficient?
   a) One area per router
  *b) One single area (the backbone)
   c) Two areas plus a backbone
   d) Areas are required in every AS
   why: Areas exist to limit flooding in large ASs. In a very small AS, one backbone area avoids extra summary messages and overhead. [Q8-12]

68. A router must advertise another router at the far end of a point-to-point link. Which OSPF advertisement does it use?
   a) Network link
  *b) Router link
   c) Summary link to network
   d) External link
   why: A router link advertisement describes the router’s links, including a point-to-point link to the router at the other end. [Q8-16a]

69. A designated router advertises a transient network as a node. Which OSPF advertisement is this?
  *a) Network link
   b) Router link
   c) Summary link to AS
   d) External link
   why: A network cannot speak for itself. Its designated router sends a network link advertisement that lists the routers on that network. [Q8-16c]

70. A newly joined OSPF router has sent hello messages and now wants the full LSDB. Which message type does it receive?
   a) Link-state acknowledgment (type 5)
   b) Hello (type 1)
  *c) Database description (type 2)
   d) Link-state request (type 3)
   why: The database description message (type 2) is normally sent in response to a hello. It lets a newly joined router get the full LSDB. [P8-3]

71. Why is OSPF more robust than RIP?
  *a) Each router computes routes from the LSDB
   b) OSPF uses TCP for every message
   c) OSPF never floods any messages
   d) OSPF uses hop count as the metric
   why: Once a router has the LSDB, it computes its own routes, so a fault in one router does not spread. In RIP, an error passes from neighbor to neighbor. [8.3.3]

72. Can one OSPF link-state update message carry several different advertisements?
  *a) Yes, any mix of the five kinds
   b) No, only one advertisement per message
   c) Only router-link advertisements can be mixed
   d) Only in the backbone area
   why: A link-state update message can carry any combination of the five advertisement types. [Q8-17]

73. Use the internet below. Every pair of routers inside an AS needs an iBGP session. How many BGP sessions (iBGP + eBGP) exist in total?  [FIGURE?]
   a) 9
   b) 15
  *c) 12
   d) 6
   why: iBGP: AS1 has 4 routers, so 4 × 3 / 2 = 6; AS3 has 3 routers, so 3. AS2 and AS4 have one router each, so 0. eBGP: R1–R5, R2–R6, and R4–R9 make 3. Total 6 + 3 + 3 = 12. [Fig 8.26]

74. An AS has 6 routers. How many iBGP sessions are needed for a full mesh?
  *a) 15
   b) 30
   c) 6
   d) 5
   why: A full iBGP mesh needs n(n − 1)/2 = 6 × 5 / 2 = 15 sessions. [8.3.4]

75. Use the same internet. In R1’s BGP path table, what is the next router for networks N10– N12?  [FIGURE?]
   a) R5, path AS1, AS2
   b) R4, path AS1, AS4
   c) R6, path AS3
  *d) R2, path AS1, AS3
   why: AS3 is reached through the eBGP session R2–R6, so for R1 the path is AS1, AS3 and the next router is R2. [Fig 8.27]

76. Use the same internet. What does R7 put in its forwarding table to reach networks outside AS3?  [FIGURE?]
   a) Every outside network, next router R2
  *b) One default entry with next router R6
   c) One default entry with next router R1
   d) No entry; R7 drops the packets
   why: AS3 is a stub AS. Inside it, BGP information is injected as one default entry. R7 sends outside traffic to R6, its border router. [8.3.4]

77. Use the same internet. Which BGP path does R5 store for networks N13–N15?
   a) AS2, AS4 with next R9
  *b) AS2, AS1, AS4 with next R1
   c) AS1, AS4 with next R4
   d) AS2, AS1, AS3 with next R1
   why: From AS2, traffic must cross AS1 to reach AS4, so the path is AS2, AS1, AS4. R5’s only exit is through R1. [Fig 8.27]

78. A border router runs RIP inside its AS and connects to another AS. Which protocols does it run?
   a) RIP and iBGP only
   b) eBGP only
  *c) RIP, eBGP, and iBGP
   d) OSPF and eBGP only
   why: Border routers run three protocols: the intradomain protocol (RIP here), eBGP to the other AS, and iBGP inside the AS. [8.3.4]

79. Why does BGP use TCP (port 179) instead of UDP?
   a) TCP messages are smaller than UDP
  *b) Long sessions need reliable, ordered delivery
   c) UDP cannot cross AS borders
   d) TCP lets BGP use hop counts
   why: BGP peers keep a long session and exchange large tables of updates that must arrive reliably and in order, so BGP uses TCP port 179. [Q8-19]

80. Four prefixes 200.10.8.0/24, 200.10.9.0/24, 200.10.10.0/24, and 200.10.11.0/24 use the same path. What single prefix can BGP advertise?
   a) 200.10.8.0/23
  *b) 200.10.8.0/22
   c) 200.10.0.0/20
   d) 200.10.11.0/22
   why: The third bytes 8, 9, 10, and 11 differ only in their last 2 bits. So 24 − 2 = 22: 200.10.8.0/22 covers exactly these four /24 blocks. [8.3.4]

81. A router has two routes to a network: LOCAL-PREF 400 with AS-PATH length 3, and LOCAL-PREF 300 with AS-PATH length 2. Which route does BGP select?
   a) The LOCAL-PREF 300 route
   b) Both routes, shared equally
   c) Neither; BGP asks the neighbor
  *d) The LOCAL-PREF 400 route
   why: The first step of route selection is the highest LOCAL-PREF. 400 beats 300, so AS-PATH length is never checked. [Fig 8.30]

82. Two routes have the same LOCAL-PREF. Their AS-PATHs are (AS7, AS2, AS9) and (AS4, AS9). Which route does BGP select next?
   a) (AS7, AS2, AS9), the longer AS-PATH
   b) The route with the higher MULT-EXIT-DISC
  *c) (AS4, AS9), the shorter AS-PATH
   d) The route that arrived first
   why: When LOCAL-PREF ties, the next step is the shortest AS-PATH. (AS4, AS9) has 2 ASs and (AS7, AS2, AS9) has 3. [Fig 8.30]

83. A router in AS5 receives an update whose AS-PATH is (AS3, AS5, AS8). What does it do?
  *a) Drops the path to avoid a loop
   b) Adds AS5 again and keeps it
   c) Forwards it to all iBGP peers
   d) Changes its LOCAL-PREF to zero
   why: If its own AS number already appears in the AS-PATH, accepting the route would create a loop, so the path is dropped. [8.3.4]

84. Which BGP path attribute is optional and non-transitive (it is not passed to the next AS)?
   a) AS-PATH
  *b) MULT-EXIT-DISC
   c) NEXT-HOP
   d) AGGREGATOR
   why: MULT-EXIT-DISC is optional and non-transitive. AS-PATH and NEXT-HOP are well-known mandatory, and AGGREGATOR is optional transitive. [8.3.4]

85. A BGP router finds an error in a received message and wants to close the session. Which message does it send?
   a) Keepalive
   b) Open
   c) Update
  *d) Notification
   why: A notification message is sent when an error is detected or when the router wants to close the session. [8.3.4]

86. In a BGP path attribute, the E (extended) bit is set. What does this mean?
   a) The attribute is optional
   b) The attribute is transitive
   c) The attribute was lost in transit
  *d) The attribute length field is two bytes
   why: E is the extended bit. When it is set, the attribute length field is two bytes instead of one. [Fig 8.29]

87. Why can policy routing be applied between ASs but not inside one AS running RIP or OSPF?
  *a) Path vectors show the full AS path
   b) RIP and OSPF use TCP sessions
   c) Inside an AS, costs are always equal
   d) Policies are only legal between countries
   why: A path vector carries the full list of ASs, so a router can reject paths through ASs it does not trust. RIP and OSPF know only costs, not the ASs along a path. [Q8-20]

88. Why do we need only one interdomain protocol in the whole Internet?
   a) Each AS has only one router
   b) Intradomain protocols cannot run in parallel
  *c) All ASs must speak one common language
   d) ICANN allows only one protocol per AS
   why: Each AS can choose its own internal protocol, but every AS must exchange reachability with every other AS. They need one shared protocol (BGP). [Q8-18]
