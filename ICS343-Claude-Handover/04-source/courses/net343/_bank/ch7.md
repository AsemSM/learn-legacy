# ch7: 140 bank questions (Practice quiz, Ch. 7). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

1. A transport-layer segment must travel from a host in one LAN, across a WAN, to a host in another LAN. Why must the network layer encapsulate the segment in a datagram before it leaves the source host? [topic 1]
   a) The datagram header adds error correction for the whole segment at every hop.
   b) The datagram header encrypts the segment so that routers cannot read it.
  *c) The datagram header carries the source and destination host addresses that routers use to move the packet across several networks.
   d) Encapsulation is needed only when the segment is larger than the LAN frame.
   why: A transport segment identifies communicating processes, but crossing networks requires host addresses. IP adds source and destination IP addresses; routers use the destination to select the next hop. Remember: transport = process-to-process; network = host-to-host.

2. Which statement best explains why routing cannot be done at the transport layer? [topic 1]
  *a) Routers along the path do not implement the transport layer, yet they must choose the path of every packet.
   b) Transport-layer protocols cannot carry more than one packet per message.
   c) The transport layer works only inside a single LAN.
   d) Transport-layer segments have no header fields at all.
   why: Ordinary forwarding routers examine network-layer information, not transport connections. Routing must work even when the payload is not TCP or UDP. A router can inspect ports for other purposes, but that is not the basis of normal IP routing.

3. Why is routing NOT a job for the data-link layer? [topic 1]
   a) The data-link layer cannot carry the payload of the network layer.
   b) The data-link layer is implemented only in the destination host.
   c) The data-link layer has no addresses of any kind.
  *d) The data-link layer delivers frames only from one node to the next node on the same link, while a route crosses many links.
   why: A frame carries data across one link. At a router, the incoming frame is removed and a new frame is used on the next link. IP addresses provide the addressing needed across the entire multi-link path.

4. Which statement correctly distinguishes routing from forwarding? [topic 1]
   a) Routing is done only by the source host; forwarding is done only by the destination host.
  *b) Routing finds the best path from source to destination; forwarding is the action a router takes to send an arriving packet out of one of its interfaces.
   c) Routing and forwarding are two names for the same process in the network layer.
   d) Forwarding finds the best path; routing moves the packet from an input port to an output port.
   why: Routing is planning: determine paths and build forwarding information. Forwarding is execution: look up this packet and send it through an output interface. Do not confuse a network-wide calculation with a per-packet action.

5. The textbook compares the packetizing service of the network layer to a postal carrier. Which feature of the carrier makes the comparison fit? [topic 1]
   a) The carrier opens each package to check that nothing is damaged.
  *b) The carrier delivers the package from sender to receiver without changing or using its contents.
   c) The carrier repackages the contents to make delivery faster.
   d) The carrier guarantees that every package arrives on time and in order.
   why: Packetizing wraps an upper-layer message in an IP header without interpreting the application's contents. Like a postal carrier, IP uses addressing on the outside. The receiving network layer removes that wrapping.

6. A datagram is fragmented by two routers along its path. At the destination host, which layer waits for all fragments, reassembles them, and only then hands the payload to the upper layer? [topic 1]
  *a) The network layer
   b) The application layer
   c) The transport layer
   d) The data-link layer
   why: Fragmentation is an IP operation, so IP at the final destination reassembles the original datagram before delivering its payload upward. Intermediate routers do not normally reassemble it, because fragments may follow different paths.

7. In IPv4, which part of a datagram is protected by the network-layer checksum? [topic 1]
   a) Only the payload
   b) The whole datagram (header and payload)
  *c) Only the header
   d) The header and the first 8 bytes of the payload
   why: The IPv4 checksum protects header fields such as addresses, length, and TTL. It does not include the payload. TCP or UDP checksums can detect corruption in the transport data instead.

8. According to the textbook, why did the designers of the Internet network layer not provide error control for the data being carried? [topic 1]
   a) Errors never occur in the data because links are reliable.
   b) The data-link layer already corrects all errors end to end.
   c) Error control at the network layer would require virtual circuits.
  *d) A packet may be fragmented at each router, which makes error checking of the data at this layer inefficient.
   why: This is the textbook's design rationale: routers may change fragmentation boundaries, making repeated payload checking undesirable. IP therefore checks its header rather than providing reliable end-to-end data delivery. Upper layers handle data integrity and recovery as needed.

9. Does the IPv4 network layer provide flow control? [topic 1]
   a) Yes; the receiver lowers the TTL field to slow the sender.
   b) Yes; the identification field acts as a window size.
   c) Yes; routers buffer the data until the receiver is ready.
  *d) No; IPv4 has no feedback mechanism from receiver to sender, so flow control is left to upper layers.
   why: Flow control protects a slow receiver from a fast sender. IPv4 has no advertised receive window or acknowledgement-based flow-control service. TCP can provide that service above IP.

10. A fast server sends data to a slow handheld device that cannot consume the data as fast as it arrives. Which service deals with this problem, and what does it require? [topic 1]
  *a) Flow control; the receiver must send feedback to the sender.
   b) Congestion control; routers must drop the extra packets.
   c) Quality of service; the sender must use a virtual circuit.
   d) Error control; the sender must add a checksum to each packet.
   why: The limiting factor is the receiving device, so this is flow control. The receiver needs to communicate how much it can accept. Congestion control instead deals with too much traffic for the network itself.

11. Each receiver in a region of the Internet is fast enough, but too many datagrams are present in that region and routers start to drop them. What is this situation called? [topic 1]
   a) Fragmentation
  *b) Congestion
   c) Flow-control failure
   d) Address depletion
   why: Even fast end hosts cannot prevent overloaded routers. When traffic exceeds available link or buffer capacity, queues grow and packets may be dropped. That network-wide overload is congestion, not receiver flow control.

12. Why can dropping datagrams during congestion make the congestion worse? [topic 1]
   a) Dropped datagrams stay in the router buffers and block new datagrams.
   b) Routers must increase the TTL of all remaining datagrams.
  *c) Error control at upper layers may make senders resend duplicates of the lost packets, which adds more traffic.
   d) Every dropped datagram is automatically forwarded to a neighbor router.
   why: A reliable upper-layer sender may retransmit lost data. Those extra transmissions add load to an already overloaded network. Congestion control aims to reduce sending rates so retransmissions do not perpetuate overload.

13. Does the IPv4 network layer itself provide a congestion-control mechanism? [topic 1]
   a) Yes; IPv4 reserves bandwidth for each datagram before it is sent.
   b) No; congestion can never happen at the network layer.
   c) Yes; the receiver advertises a window in the IPv4 header.
  *d) Only in a limited way: routers may drop datagrams, and ICMP can inform the source; most congestion control is done by upper layers.
   why: The answer reflects the course's limited-control description, not a complete IP congestion-control service. Dropping packets is not flow control. Historical ICMP Source Quench was intended to request slowdown but is deprecated; see the standards notes below.

14. According to the textbook, where are most quality-of-service (QoS) provisions for multimedia traffic implemented, and why? [topic 1]
  *a) In the upper layers, so that the network layer can stay untouched.
   b) In the physical layer, because delay is a physical property.
   c) In the network layer, because only it can see all packets.
   d) In the data-link layer, because it controls the physical medium.
   why: For this textbook question, choose the upper-layer approach: applications and transport mechanisms can accommodate multimedia without redesigning IP. This is not a claim that network-layer QoS is impossible; priority marking and queue management also exist.

15. Why was no security built into the original network layer of the Internet? [topic 1]
   a) Encryption had not been invented when the Internet was designed.
  *b) The Internet was first used by a small number of trusted users at universities for research.
   c) Routers were too slow to check source addresses.
   d) Security was planned for the data-link layer only.
   why: The early design assumed a small research community rather than today's open, hostile environment. Security was not a central built-in service of the original IP design. This does not mean encryption was unknown.

16. To secure the connectionless IPv4 network layer, IPSec adds a virtual level. What does this level do? [topic 1]
   a) It replaces IPv4 addresses with link-layer addresses.
   b) It removes the header checksum from every datagram.
  *c) It changes the connectionless service into a connection-oriented service.
   d) It changes the connection-oriented service into a connectionless service.
   why: The textbook calls the added security relationship a virtual connection-oriented level. More precisely, IPsec establishes security associations containing keys and policy; IP packet forwarding itself remains connectionless. Do not interpret this as IPsec turning IP into TCP.

17. The network layer of the TCP/IP suite provides services to which layer and receives services from which layer? [topic 1]
   a) It provides services to the data-link layer and receives services from the transport layer.
   b) It provides services to the application layer and receives services from the physical layer.
   c) It provides services to the transport layer and receives services from the physical layer.
  *d) It provides services to the transport layer and receives services from the data-link layer.
   why: Layers serve the layer above and use the layer below. Transport supplies a segment to IP; IP supplies a datagram to the data-link layer. Thus transport is above the network layer and data link is below it.

18. According to the textbook, when do routers normally encapsulate or decapsulate the payload of a passing packet? [topic 1]
  *a) Only in special cases, such as when the packet must be fragmented.
   b) Only when the destination address is a multicast address.
   c) At every hop, because each router delivers the payload to its transport layer.
   d) Only at the first router after the source host.
   why: A transit router usually leaves the transport payload uninterpreted. Fragmentation is a special case in which IP splits the payload and constructs fragment headers. Routers still remove and replace link-layer framing at every hop; that is different from transport-payload decapsulation.

19. Why is only packet switching (and not circuit switching) used at the network layer? [topic 2]
   a) Because circuit switching cannot work over fiber links.
   b) Because routers cannot store any data in queues.
  *c) Because the unit of data at the network layer is a packet.
   d) Because packet switching guarantees that no packet is lost.
   why: In this chapter's model, the network layer handles discrete packets, making its service packet switching. This does not prohibit an underlying physical or link service from using a circuit. Distinguish the layer being discussed from the technology beneath it.

20. In the datagram approach, which piece of information in a packet is used by each router to make its forwarding decision? [topic 2]
   a) The identification number
  *b) The destination address
   c) The source address
   d) The virtual-circuit label
   why: A connectionless router looks up the destination IP address, normally using the longest matching prefix. Each datagram can be forwarded independently. The source address identifies the sender, not the intended forwarding destination.

21. In the virtual-circuit approach, which piece of information in a packet is used by each switch to make its forwarding decision during data transfer? [topic 2]
   a) The destination address only
   b) The time-to-live value
  *c) The label (virtual-circuit identifier)
   d) The source address only
   why: Virtual-circuit setup creates a mapping from incoming interface/label to outgoing interface/label. During transfer, the switch follows that mapping. The label identifies an established logical path rather than a globally addressed host.

22. A virtual-circuit network uses a 10-bit label on each link. What is the maximum number of virtual circuits that can be active on one link at the same time? [topic 2]
  *a) 1024
   b) 512
   c) 2048
   d) 10
   why: Each bit has two possibilities. Ten bits therefore give 2^10 = 1024 distinct labels, assuming none are reserved. Count combinations, not 10 times 2.

23. A link in a virtual-circuit network must support 3000 virtual circuits at the same time. What is the minimum label size? [topic 2]
   a) 10 bits
   b) 11 bits
   c) 16 bits
  *d) 12 bits
   why: Find the smallest b with 2^b >= 3000. Since 2^11 = 2048 is too small and 2^12 = 4096 is enough, 12 bits are required. Always round the required bit count upward.

24. What are the three phases of the virtual-circuit approach, in order? [topic 2]
   a) Request, reply, acknowledgment
  *b) Setup, data transfer, teardown
   c) Data transfer, setup, teardown
   d) Routing, forwarding, delivery
   why: Setup establishes the path and forwarding state. Data transfer uses that state. Teardown releases it when communication finishes. A connectionless datagram service does not require these three phases.

25. In a virtual-circuit network, in which phase are the entries that map labels to output ports created in the switches? [topic 2]
  *a) The setup phase
   b) In every phase, for every packet
   c) The teardown phase
   d) The data-transfer phase
   why: The switches need their label-to-interface mappings before they can forward data. Therefore the mappings are created during setup, used during data transfer, and removed during teardown.

26. Five packets of one message are sent through a datagram (connectionless) network. Which outcome is possible? [topic 2]
   a) The packets are delivered to the upper layer one by one as they arrive.
   b) The packets must carry the same label on every link.
   c) The packets are guaranteed to follow the path chosen in a setup phase.
  *d) The packets take different routes and arrive out of order.
   why: Connectionless forwarding makes a fresh decision for each packet. Routes and queue delays can differ, so later packets may arrive earlier. IPv4 does not promise delivery order.

27. In the datagram approach, what is the source address in a packet used for? [topic 2]
   a) Routers use it to choose the next hop.
  *b) It can be used to send an error message to the source if the packet is discarded.
   c) Switches use it as a virtual-circuit label.
   d) The destination uses it to reorder the packets.
   why: If a router reports a problem, it needs to know whom to notify. The original source IP address supplies that destination for the error report. Ordinary forwarding of the original packet uses its destination address instead.

28. In a connection-oriented (virtual-circuit) service, packets carry a label, yet parts of the Internet still keep the source and destination addresses. Which reason does the textbook give? [topic 2]
   a) The label is removed after the setup phase.
   b) Addresses are needed to compute the label at each switch.
  *c) Part of the path may still use the connectionless service.
   d) Labels are too short to identify a circuit.
   why: A path may cross different forwarding environments. A virtual-circuit label is meaningful within its circuit domain, whereas IP addresses remain useful in connectionless portions. Retaining addresses supports that interoperation.

29. Which of the following is NOT one of the four types of delay in a packet-switched network? [topic 3]
  *a) Encoding delay
   b) Queuing delay
   c) Propagation delay
   d) Transmission delay
   why: The four textbook delays are processing, queuing, transmission, and propagation. Encoding is not a separate category in that four-part model. Learn what each category measures rather than treating all delay as distance.

30. A router sends a 1500-byte packet on a 10 Mbps link. What is the transmission delay? [topic 3]
   a) 12 ms
  *b) 1.2 ms
   c) 0.12 ms
   d) 0.15 ms
   why: Transmission delay = packet bits / link rate. Convert 1500 bytes to 12,000 bits, then divide by 10,000,000 bits/s: 0.0012 s = 1.2 ms. Bytes must be multiplied by 8.

31. A link is 2000 km long, and the propagation speed is 2 x 10^8 m/s. What is the propagation delay? [topic 3]
   a) 100 ms
   b) 6.7 ms
  *c) 10 ms
   d) 1 ms
   why: Propagation delay = distance / propagation speed. 2000 km = 2,000,000 m, so 2,000,000 / 200,000,000 = 0.01 s = 10 ms. This is travel time, not time to put bits onto the link.

32. A path has 3 routers. Each transmission delay is 1 ms, each propagation delay is 2 ms, each processing delay is 0.5 ms, and each queuing delay is 4 ms. Using the textbook formula, what is the total delay? [topic 3]
   a) 30 ms
   b) 14 ms
   c) 22.5 ms
  *d) 26 ms
   why: Use the stated textbook model: (n+1)(transmission + propagation + processing) + n(queuing). With n=3: 4(1+2+0.5) + 3(4) = 14+12 = 26 ms. Processing counts can differ in other models; use the question's convention.

33. In the textbook formula for total delay with n routers, why are there only n queuing delays but (n + 1) transmission delays? [topic 3]
  *a) Queuing happens only in routers, while transmission happens at the source and at every router.
   b) The last link has no transmission delay.
   c) Queuing delay is counted only on the first link.
   d) The destination has two queues, and the source has none.
   why: With n intermediate routers there are n+1 links, including the first link from the source. The textbook counts router queues only, hence n queuing terms. Count locations and links before multiplying delays.

34. In Figure 7.2, the link from the source to R1 is downgraded to 140 kbps, the link R1-R2 is upgraded to 170 kbps, and the link R2-destination stays at 150 kbps. What is the throughput, and which link is the bottleneck?  [FIGURE?] [topic 3]
   a) 150 kbps; the R2-destination link
  *b) 140 kbps; the source-R1 link
   c) about 153 kbps (the average); no single link
   d) 170 kbps; the R1-R2 link
   why: For serial links, ideal throughput cannot exceed the slowest link. min(140,170,150) = 140 kbps. Upgrading another link cannot remove the 140-kbps source-to-R1 bottleneck.

35. A file of 4 x 10^6 bytes is sent over four links in series with rates 2 Mbps, 512 kbps, 10 Mbps, and 1 Mbps. Ignoring all delays except the bottleneck rate, about how long does the transfer take? [topic 3]
   a) 3.2 s
   b) 32 s
  *c) 62.5 s
   d) 16 s
   why: File size = 4,000,000 x 8 = 32,000,000 bits. The slowest link is 512,000 bits/s. Transfer time = 32,000,000 / 512,000 = 62.5 seconds, ignoring the other delays as instructed.

36. A path crosses an access network at 50 Mbps, an Internet backbone at 10 Gbps, and another access network at 20 Mbps. What is the throughput of the path? [topic 3]
   a) 35 Mbps
   b) 10 Gbps
   c) 50 Mbps
  *d) 20 Mbps
   why: Convert units before comparing: 10 Gbps is much larger than either access rate. The minimum of 50 Mbps, 10 Gbps, and 20 Mbps is 20 Mbps. The fast backbone does not eliminate the slower access link.

37. A link on a 3000-km fiber path is upgraded from 100 Mbps to 1 Gbps. Which delay changes? [topic 3]
   a) The propagation delay decreases; the transmission delay stays the same.
  *b) The transmission delay decreases; the propagation delay stays the same.
   c) Both the transmission and propagation delays decrease ten times.
   d) Only the processing delay in the routers decreases.
   why: Transmission time L/R decreases when rate R increases. Propagation time distance/speed is unchanged because the physical distance and signal speed did not change. More bits per second does not mean each bit travels faster.

38. Which delay includes removing the header, performing error detection, and delivering the packet to the output port of a router? [topic 3]
  *a) Processing delay
   b) Queuing delay
   c) Transmission delay
   d) Propagation delay
   why: Processing is the work the router performs to inspect and handle a packet. Queuing is waiting for service, transmission is putting bits onto a link, and propagation is their travel across it.

39. What is the main cause of packet loss at the network layer? [topic 3]
   a) The TTL field is too large.
   b) The packet uses a virtual-circuit label.
   c) The propagation speed of the medium is too low.
  *d) A packet arrives when the router's input buffer is full, so it must be dropped.
   why: A router has finite buffering. If packets arrive faster than they can leave for long enough, a buffer fills and additional packets are dropped. In this model the main cause is congestion overflow, not an incorrect IP checksum.

40. As the load offered to a network gets close to the network's capacity, what happens to the delay? [topic 3]
   a) It decreases because links are fully used.
   b) It stays constant because propagation delay does not change.
  *c) It increases sharply because queuing delay grows.
   d) It becomes zero because routers stop queuing.
   why: Near capacity, small bursts have little spare service capacity available to clear them. Queues therefore grow rapidly, increasing delay. It is principally the queuing component that rises with load.

41. How does the textbook define throughput at a point in a network? [topic 3]
   a) The time a bit needs to travel from one point to another
   b) The total delay divided by the number of routers
  *c) The number of bits passing through that point in one second
   d) The number of packets lost per second at that point IPv4 Addressing
   why: Throughput measures the actual rate of delivered or passing bits per second. Capacity is the maximum rate a link could support. Actual throughput can be lower because of contention, overhead, or bottlenecks.

42. A system uses addresses made of five hexadecimal digits. What is the size of its address space? [topic 4]
   a) 65,536
  *b) 1,048,576
   c) 524,288
   d) 1,000,000
   why: Each hexadecimal digit has 16 possibilities. Five digits give 16^5 = 2^20 = 1,048,576 addresses. A hex digit represents four bits.

43. A system uses addresses made of five octal digits. What is the size of its address space? [topic 4]
  *a) 32,768
   b) 100,000
   c) 40
   d) 4,096
   why: Each octal digit has 8 possibilities. Five octal digits give 8^5 = 2^15 = 32,768 addresses. An octal digit represents three bits.

44. System A uses 16-bit addresses. System B uses addresses of six hexadecimal digits. How many times larger is the address space of B than that of A? [topic 4]
   a) 8 times
   b) 16 times
   c) 65,536 times
  *d) 256 times
   why: Six hexadecimal digits represent 24 bits. Compare address spaces: 2^24 / 2^16 = 2^8 = 256. Compare the number of combinations, not just 24 divided by 16.

45. What is the binary notation of the IPv4 address 201.24.44.32? [topic 4]
   a) 10010011 00011000 00101100 00100000
  *b) 11001001 00011000 00101100 00100000
   c) 11001001 00011000 00101100 00010000
   d) 11001001 00011100 00101100 00100000
   why: Use octet weights 128,64,32,16,8,4,2,1. 201=128+64+8+1 -> 11001001; 24=16+8 -> 00011000; 44=32+8+4 -> 00101100; 32 -> 00100000. Keep exactly eight bits per octet.

46. What is the binary notation of the IPv4 address 110.11.5.88? [topic 4]
   a) 01101110 00001101 00000101 01011000
   b) 01110110 00001011 00000101 01011000
  *c) 01101110 00001011 00000101 01011000
   d) 01101110 00001011 00000101 01011100
   why: 110=64+32+8+4+2 -> 01101110; 11=8+2+1 -> 00001011; 5=4+1 -> 00000101; 88=64+16+8 -> 01011000. Leading zeros preserve the eight-bit grouping.

47. What is the dotted-decimal notation of 01011110 10110000 01110101 00010101? [topic 4]
  *a) 94.176.117.21
   b) 94.208.117.21
   c) 92.176.117.21
   d) 94.176.117.37
   why: Add the weights wherever a bit is 1: 01011110=64+16+8+4+2=94; 10110000=176; 01110101=117; 00010101=21. Put decimal dots between those four results.

48. What is the dotted-decimal notation of 10001001 10001110 11010000 00110001? [topic 4]
   a) 145.142.208.49
   b) 137.142.208.35
   c) 137.142.176.49
  *d) 137.142.208.49
   why: 10001001=128+8+1=137; 10001110=128+8+4+2=142; 11010000=128+64+16=208; 00110001=32+16+1=49. Convert each octet independently.

49. What is the hexadecimal notation of the IPv4 address 172.16.254.10? [topic 4]
   a) AC10EF0A
   b) AC10FEA0
  *c) AC10FE0A
   d) AC16FE0A
   why: One byte is two hexadecimal digits. 172=AC, 16=10, 254=FE, and 10=0A. Concatenate the pairs to obtain AC10FE0A; keep the leading zero in 0A.

50. In classful addressing, what are the classes of 130.34.54.12, 200.34.2.1, and 245.34.2.8, in that order? [topic 4]
  *a) B, C, E
   b) B, B, E
   c) B, C, D
   d) A, C, E
   why: Classful first-octet ranges: A 0-127, B 128-191, C 192-223, D 224-239, E 240-255. Thus 130 is B, 200 is C, and 245 is E. This is historical classful classification, not CIDR prefix calculation.

51. Which class does the classful address 11101111 11000000 11110000 00011101 belong to, and is it divided into a prefix and a suffix? [topic 4]
   a) Class C; yes, with a 24-bit prefix.
   b) Class E; no, it is reserved.
   c) Class B; yes, with a 16-bit prefix.
  *d) Class D; no, it is a multicast address with no prefix-suffix division.
   why: The leading bits 1110 identify class D (224-239). These addresses identify multicast groups rather than classful network/host pairs. Do not apply the A/B/C default mask rules to class D.

52. Which class does the classful address 11011111 10110000 00011111 01011101 belong to? [topic 4]
   a) Class A
  *b) Class C
   c) Class B
   d) Class D
   why: The first three bits are 110, identifying class C. Equivalently, the first octet 11011111 is 223, within 192-223. The remaining octets do not determine the class.

53. In classful addressing, why could only 128 networks in the world have a class A address? [topic 4]
   a) Each class A network needed 128 routers.
   b) Class A used a 7-bit suffix.
  *c) The first bit of the 8-bit prefix is fixed to 0, so only 7 bits identify the network.
   d) Only 128 organizations applied for class A blocks.
   why: The class-A prefix has eight bits, but its first bit is fixed at 0. Only seven can vary, giving 2^7 = 128 theoretical network numbers. Special reservations reduce ordinary usable assignments; the question counts the bit patterns.

54. Which design flaw made class C blocks unpopular with most companies? [topic 4]
   a) Class C addresses could be used only for multicasting.
  *b) Each class C block had only 256 addresses, which was too small for most companies.
   c) Each class C block had more than 16 million addresses.
   d) Class C addresses were reserved for future use.
   why: A class-C block has eight host bits: 2^8 = 256 total addresses, normally 254 usable hosts. Fixed class sizes were inflexible: a company needing slightly more had to obtain a much larger allocation or multiple blocks.

55. How many class B networks could exist in classful addressing? [topic 4]
   a) 128
   b) 65,536
   c) 2,097,152
  *d) 16,384
   why: Class B has a 16-bit prefix whose first two bits are fixed at 10. The remaining 14 network bits give 2^14 = 16,384 network numbers. Do not count the fixed class bits as freely selectable.

56. In classless addressing, how is the whole IPv4 address space written as a single block in CIDR notation? [topic 4]
  *a) 0.0.0.0/0
   b) 255.255.255.255/0
   c) 0.0.0.0/32
   d) 0.0.0.0/8
   why: A /0 prefix fixes no bits. All 32 bits can vary, so it covers the entire IPv4 space, beginning at 0.0.0.0. In routing, /0 also represents the default route.

57. In classless addressing, what is the block size N when the prefix length is n = 14? [topic 4]
   a) 131,072
  *b) 262,144
   c) 524,288
   d) 16,384
   why: A /14 leaves 32-14 = 18 variable bits. Block size = 2^18 = 262,144 total addresses. Only subtract reserved addresses if asked for usable hosts.

58. In classless addressing, what are the block sizes for n = 0 and n = 32? [topic 4]
   a) 2^32 addresses and 0 addresses
   b) 1 address and 2^32 addresses
   c) 0 addresses and 2^32 addresses
  *d) 2^32 addresses and 1 address
   why: For /0, all 32 bits vary: 2^32 addresses. For /32, no bits vary: 2^0 = 1 address. A longer prefix always means a smaller block.

59. In classless addressing, what is the prefix length for a block of N = 4096 addresses? [topic 4]
  *a) 20
   b) 12
   c) 19
   d) 22
   why: 4096 = 2^12, so the block needs 12 host bits. Prefix length = 32-12 = 20. Thus the block is /20.

60. In classless addressing, what are the prefix lengths for blocks of N = 1 and N = 2^32 addresses? [topic 4]
   a) 31 and 1
   b) 0 and 32
  *c) 32 and 0
   d) 1 and 32
   why: One address needs zero variable bits, so its prefix is /32. The entire 2^32-address space needs 32 variable bits, so its prefix is /0. These are the two extreme CIDR sizes.

61. What is the mask, in dotted-decimal notation, for the prefix length n = 14? [topic 4]
   a) 255.254.0.0
   b) 255.255.192.0
  *c) 255.252.0.0
   d) 255.248.0.0
   why: Write 14 ones followed by zeros: 11111111.11111100.00000000.00000000. The second octet is 128+64+32+16+8+4=252. Therefore the mask is 255.252.0.0.

62. What is the mask, in dotted-decimal notation, for the prefix length n = 30? [topic 4]
   a) 255.255.255.248
   b) 255.255.255.254
   c) 255.255.255.240
  *d) 255.255.255.252
   why: Thirty ones means three full 255 octets plus six ones in the last octet. 11111100 = 252, giving 255.255.255.252. There are two host bits left.

63. What are the prefix lengths of the masks 255.224.0.0 and 255.255.252.0? [topic 4]
   a) /12 and /22
  *b) /11 and /22
   c) /3 and /6
   d) /11 and /21
   why: 255 contributes eight ones, 224 contributes three, and 252 contributes six. Thus 255.224.0.0 is 8+3=/11; 255.255.252.0 is 8+8+6=/22. Count leading ones, not decimal digits.

64. Which of the following is a valid mask in CIDR? [topic 4]
  *a) 255.192.0.0
   b) 255.225.0.0
   c) 255.0.255.0
   d) 255.255.255.6
   why: A CIDR mask must have uninterrupted ones followed by uninterrupted zeros. 255.192.0.0 is 11111111.11000000.00000000.00000000, so it is valid (/10). A 1 after the zero region begins would invalidate the mask.

65. What are the first and last addresses of the block that contains 200.107.16.17/18? [topic 4]
   a) 200.107.0.0 and 200.107.127.255
  *b) 200.107.0.0 and 200.107.63.255
   c) 200.107.16.0 and 200.107.79.255
   d) 200.107.16.0 and 200.107.16.255
   why: /18 gives mask 255.255.192.0 and third-octet blocks of 256-192=64. The third octet 16 lies in 0-63. Set host bits to zero for 200.107.0.0 and to one for 200.107.63.255.

66. What are the first and last addresses of the block that contains 70.110.19.17/13? [topic 4]
   a) 70.110.0.0 and 70.110.255.255
   b) 70.104.0.0 and 70.119.255.255
  *c) 70.104.0.0 and 70.111.255.255
   d) 70.96.0.0 and 70.111.255.255
   why: /13 gives mask 255.248.0.0, so the second octet advances in blocks of 8. The value 110 lies in 104-111. The complete range is 70.104.0.0 through 70.111.255.255.

67. A forwarding table stores the network 110.40.240.0/22 as its 22 leftmost bits. Which bit string is stored?  [FIGURE?] [topic 4]
   a) 01101110 00101000 11110000
   b) 01101110 00101000 1111
   c) 01101110 00101100 111100
  *d) 01101110 00101000 111100
   why: Convert the address to binary, then keep only the first 22 bits. 110=01101110, 40=00101000, and 240=11110000. Keep all of the first two octets and the first six bits of the third: 01101110 00101000 111100.

68. An organization has a block of 64 addresses but 100 hosts. The hosts are never all online at the same time. Which approach allows the hosts to share the block? [topic 4]
  *a) Use DHCP to assign addresses dynamically from the pool when hosts join and to reuse them when hosts leave.
   b) Use the network address and last address as host addresses.
   c) Give two hosts the same permanent address.
   d) Change the prefix length of the block from /26 to /25 without asking the ISP.
   why: DHCP leases an available address when a host joins and makes it reusable when the lease ends. This works only if simultaneous demand stays within the usable pool, not merely because fewer than 100 hosts are online. DHCP does not create more addresses.

69. An internet has an 8-bit address space divided equally among four networks connected by one router. What is the prefix length of each network, and how many addresses does each network have? [topic 4]
  *a) n = 2; 64 addresses
   b) n = 6; 4 addresses
   c) n = 2; 4 addresses
   d) n = 4; 16 addresses
   why: Four equal networks require log2(4)=2 prefix bits. In this toy 8-bit address system, that leaves 6 host bits and 2^6=64 addresses per network. Use the stated 8-bit width, not IPv4's 32 bits.

70. An internet has a 12-bit address space divided equally among eight networks N0 to N7, where the 3-bit prefix of network Nk is the binary value of k. What is the address range of N5 in decimal? [topic 4]
   a) 1280 to 1535
   b) 2560 to 3583
   c) 2048 to 2559
  *d) 2560 to 3071
   why: Eight networks need three prefix bits, leaving nine host bits: 512 addresses each. N5 starts at 5 x 512 = 2560 and ends at 2560+512-1 = 3071. Equivalently its prefix is binary 101.

71. An internet has a 9-bit address space divided among three networks with 64, 192, and 256 addresses, connected by one router. Which statement about the 192-address network is correct? [topic 4]
   a) It can be one block with the prefix length 9 - log2(192).
   b) It must be given a 256-address block, so the internet runs out of addresses.
  *c) It cannot be one CIDR block, because 192 is not a power of 2; it must be given two blocks of 128 and 64 addresses.
   d) It must be given three blocks of 64 addresses that cannot be combined.
   why: One CIDR block must have a power-of-two size and an aligned start. 192 is not a power of two, but 192=128+64. Thus that allocation must consist of multiple appropriately aligned blocks.

72. What single block combines 100.20.32.0/24, 100.20.33.0/24, and 100.20.34.0/23? [topic 4]
   a) 100.20.32.0/21
  *b) 100.20.32.0/22
   c) 100.20.34.0/22
   d) 100.20.32.0/23
   why: The two /24 blocks cover third octets 32 and 33; the /23 covers 34 and 35. Together they cover four contiguous /24 blocks, aligned at 32. Four times 256 = 1024 addresses -> /22.

73. What single block combines 16.27.24.0/26, 16.27.24.64/26, and 16.27.24.128/25? [topic 4]
  *a) 16.27.24.0/24
   b) 16.27.24.128/24
   c) 16.27.24.0/23
   d) 16.27.24.0/25
   why: The /26 blocks cover last-octet ranges 0-63 and 64-127; the /25 covers 128-255. Their union is the entire aligned 256-address block 16.27.24.0/24. No gap remains.

74. An organization with the block 10.20.96.0/20 gives 10.20.96.0/21 to a medium company and 10.20.104.0/22 to a small company. Which block remains for a second small company? [topic 4]
   a) 10.20.106.0/22
   b) 10.20.112.0/22
   c) 10.20.104.0/22
  *d) 10.20.108.0/22
   why: The /20 covers third octets 96-111. The /21 uses 96-103; the allocated /22 uses 104-107. The remaining four third-octet values are 108-111, giving 10.20.108.0/22.

75. The block 12.44.184.0/21 is split: 12.44.184.0/22 goes to a medium company and 12.44.188.0/23 to a small company. The rest of the world still knows only 12.44.184.0/21. How do datagrams reach the two small companies? [topic 4]
   a) They cannot be delivered until ICANN assigns new blocks.
   b) Each small company must advertise its own /21 block to the world.
  *c) They are delivered to the original organization's router, which forwards them using the longer /23 prefixes.
   d) Datagrams are broadcast to all three companies.
   why: The outside world can use one aggregate route to reach the organization. Its router then chooses a more specific internal route using the longest-prefix rule. Aggregation hides detail externally without removing the internal forwarding entries.

76. An ISP is granted 16.12.64.0/20 and gives eight organizations 256 addresses each, in consecutive blocks starting with the first address. Which block does the eighth organization receive, and how many addresses remain unallocated? [topic 4]
   a) 16.12.79.0/24; 2048 addresses
  *b) 16.12.71.0/24; 2048 addresses
   c) 16.12.71.0/24; 1792 addresses
   d) 16.12.72.0/24; 2048 addresses
   why: A /20 contains 4096 addresses. Each 256-address allocation is /24; starting at third octet 64, the eighth starts at 64+7=71. Eight allocations use 2048 addresses, leaving 4096-2048=2048.

77. An ISP is granted 80.70.56.0/21. It allocates, largest first and from the first address, blocks for two organizations of 500 addresses, two of 250, and three of 50. Where does the unallocated range start, and how many addresses does it hold? [topic 4]
   a) 80.70.63.0; 256 addresses
   b) 80.70.62.128; 384 addresses
   c) 80.70.62.150; 398 addresses
  *d) 80.70.62.192; 320 addresses
   why: Round each request to a power of two: 500->512, 250->256, 50->64. Used=2(512)+2(256)+3(64)=1728 of 2048. The small /26 blocks start at 62.0, 62.64, and 62.128; the reserve starts at 62.192 and contains 320 addresses.

78. In the same allocation of 80.70.56.0/21 (two 500-address, two 250-address, three 50- address organizations, largest first), which block does the first 50-address organization receive? [topic 4]
   a) 80.70.60.0/26
   b) 80.70.62.64/26
  *c) 80.70.62.0/26
   d) 80.70.62.0/27
   why: The two 512-address blocks consume third octets 56-59. The two 256-address blocks consume 60 and 61. The next aligned 64-address block is therefore 80.70.62.0/26.

79. An organization is granted 130.56.0.0/16 and creates 1024 equal subnets. What is the subnet prefix, and what are the first and last addresses of the last subnet? [topic 4]
  *a) /26; 130.56.255.192 to 130.56.255.255
   b) /25; 130.56.255.128 to 130.56.255.255
   c) /26; 130.56.255.0 to 130.56.255.63
   d) /24; 130.56.255.0 to 130.56.255.255
   why: 1024=2^10, so borrow 10 bits: /16 becomes /26. Each subnet has 64 addresses. The last block in the /16 is 130.56.255.192 through 130.56.255.255.

80. An organization is granted 150.40.0.0/16 and needs 200 equal subnets, each as large as possible. What prefix length should each subnet use? [topic 4]
   a) /22
  *b) /24
   c) /23
   d) /25
   why: To create at least 200 equal subnets, borrow the smallest b with 2^b >=200: b=8. The new prefix is /16+8=/24, giving 256 possible equal subnets. Borrowing fewer bits yields only 128, which is insufficient.

81. In classless addressing, the first address of a block is 72.16.8.0 and the last address is 72.16.15.255. What is the prefix length? [topic 4]
   a) /20
   b) /24
   c) /22
  *d) /21
   why: Third octets 8 through 15 give eight full sets of 256 addresses: 2048=2^11. Eleven host bits leave prefix 32-11=/21. The start at third octet 8 is correctly aligned.

82. In classless addressing, a block starts at 190.33.64.0 and contains 16,384 addresses. What is the prefix length? [topic 4]
   a) /14
  *b) /18
   c) /19
   d) /16
   why: 16,384=2^14, so there are 14 host bits. Prefix=32-14=/18. Such blocks advance by 64 in the third octet, matching the given start of 64.

83. In classless addressing, can two different blocks have the same prefix length? [topic 4]
  *a) Yes; for example, 10.0.0.0/8 and 11.0.0.0/8 have the same size but different prefixes.
   b) Only in classful addressing.
   c) No; each prefix length can be used by only one block.
   d) Only if the blocks overlap.
   why: Prefix length specifies the size, not the location. Both /8 blocks have 24 host bits, but their fixed leading eight bits differ. Equal-sized blocks need not contain the same addresses.

84. Using the address mask, which expression gives the last address of a block? [topic 4]
   a) (Any address in the block) AND (NOT mask)
   b) (Any address in the block) AND (mask)
  *c) (Any address in the block) OR (NOT mask)
   d) NOT (mask) + 1
   why: NOT mask has zeros in network positions and ones in host positions. OR preserves the network bits and forces every host bit to one, producing the last address. AND with the mask would instead produce the first address.

85. What are the number of addresses, first address, and last address of the block that contains 192.45.30.163/27? [topic 4]
  *a) 32; 192.45.30.160; 192.45.30.191
   b) 64; 192.45.30.128; 192.45.30.191
   c) 27; 192.45.30.160; 192.45.30.186
   d) 32; 192.45.30.128; 192.45.30.159
   why: /27 leaves five host bits, giving 32 addresses. Last-octet blocks start at multiples of 32; 163 lies in 160-191. Therefore the first is .160 and the last is .191; usable hosts would be .161-.190.

86. The address 52.17.200.77 is used with the prefix length /20. Which block does it belong to? [topic 4]
   a) 52.17.192.0 to 52.17.199.255
   b) 52.17.200.0 to 52.17.200.255
  *c) 52.17.192.0 to 52.17.207.255
   d) 52.17.200.0 to 52.17.215.255
   why: /20 uses mask 255.255.240.0, with third-octet steps of 16. 200 lies between 192 and 207. The full block is 52.17.192.0 through 52.17.207.255.

87. Which of the following is a valid block of 1024 addresses in classless addressing? [topic 4]
   a) 18.14.13.0/22
  *b) 18.14.12.0/22
   c) 18.14.10.0/22
   d) 18.14.14.0/22
   why: 1024=2^10 requires /22. Its third-octet block size is 4, so a network must start on a multiple of 4 with a zero fourth octet. 18.14.12.0 satisfies that alignment.

88. An ISP requests a block for 3000 addresses. What block size and prefix length are granted? [topic 4]
   a) 4096 addresses; /12
   b) 2048 addresses; /21
   c) 3000 addresses; /21
  *d) 4096 addresses; /20
   why: A single CIDR block must have power-of-two size. 2048 is too small for 3000, so choose 4096=2^12. Twelve host bits imply /20.

89. An organization has the block 200.18.6.0/24 and needs subblocks of 100, 50, and 25 addresses, assigned largest first from the first address. Which block does the 25-address subnet get, and how many addresses are left in reserve? [topic 4]
  *a) 200.18.6.192/27; 32 addresses
   b) 200.18.6.224/27; 32 addresses
   c) 200.18.6.192/28; 48 addresses
   d) 200.18.6.160/27; 64 addresses
   why: Round the demands to 128, 64, and 32 addresses. Assign .0/25, .128/26, then .192/27. These use 224 addresses; .224-.255 contains the remaining 32.

90. When designing subnets of different sizes, why should addresses be assigned to the larger subnetworks first? [topic 4]
   a) So that the router needs fewer interfaces.
   b) So that no addresses are left in reserve.
   c) So that the smaller subnetworks get shorter prefixes.
  *d) So that the first address of each subnetwork is divisible by the number of addresses in it.
   why: Each block must start on a boundary divisible by its size. Allocating larger blocks first helps preserve those boundaries and avoids leaving scattered holes too small or misaligned for a large subnet. This is a VLSM allocation strategy.

91. An ISP gives four organizations the blocks 160.70.14.0/26, 160.70.14.64/26, 160.70.14.128/26, and 160.70.14.192/26. Which single block can the ISP advertise to the rest of the Internet? [topic 4]
   a) 160.70.14.0/26
   b) 160.70.14.0/25
  *c) 160.70.14.0/24
   d) 160.70.0.0/16
   why: The four /26s cover .0-.63, .64-.127, .128-.191, and .192-.255. Together they form one complete, aligned /24. Advertising that aggregate reduces forwarding-table entries elsewhere.

92. Why is the network (first) address of a block particularly important? [topic 4]
   a) It identifies the host that owns the block.
  *b) A router uses it to find the forwarding-table entry and the interface for a packet.
   c) It is assigned to the default router of the network.
   d) It is used as the source address of all broadcasts.
   why: A network address identifies a whole destination block, allowing one table entry to represent many hosts. A router matches a destination against stored prefixes and selects an outgoing interface. It need not store a separate route for every host.

93. A router is connected to three different networks. How many IPv4 addresses does it have? [topic 4]
   a) None, because routers use only link-layer addresses
   b) Two, one for input and one for output
   c) One for the whole router
  *d) Three, one for each connection
   why: In the question's basic model, each router interface attached to a different IP network needs an address in that network. Three such connections therefore need three addresses. Real configurations can have additional logical addresses.

94. You are given 192.168.10.0/24 and must create equal subnets with at least 30 usable host addresses each. How many subnets can you create, and what is the new prefix? [topic 4]
   a) 32 subnets, /29
  *b) 8 subnets, /27
   c) 4 subnets, /26
   d) 16 subnets, /28
   why: Need h such that 2^h-2 >=30. h=5 gives exactly 30 usable hosts, so use /27. Borrowing 27-24=3 bits gives 2^3=8 subnets.

95. A company has 172.16.0.0/16 and needs subnets that support at least 500 usable host addresses each. Which mask should each subnet use? [topic 4]
  *a) /23 (255.255.254.0)
   b) /22 (255.255.252.0)
   c) /24 (255.255.255.0)
   d) /25 (255.255.255.128)
   why: Eight host bits provide only 254 usable addresses; nine provide 510. Thus use /23, whose mask is 255.255.254.0. Choose capacity for usable hosts, not just total addresses.

96. A subnet of 10.0.0.0/8 must support up to 1000 usable host addresses. What is the longest prefix (smallest block) that meets this need? [topic 4]
   a) /24
   b) /23
  *c) /22
   d) /21
   why: 2^9-2=510 is too small; 2^10-2=1022 supports 1000. Ten host bits mean /22. A longer prefix would leave fewer host bits and fail the requirement.

97. A branch office uses 192.168.15.0/25. What is the last (broadcast) address of this subnet? [topic 4]
   a) 192.168.15.64
   b) 192.168.15.255
   c) 192.168.15.126
  *d) 192.168.15.127
   why: /25 has 128 addresses. Starting at .0, its last address is .127. The usable range is .1-.126; .128 starts the other /25 in the /24.

98. What single route summarizes 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24, and 192.168.3.0/24? [topic 4]
  *a) 192.168.0.0/22
   b) 192.168.1.0/22
   c) 192.168.0.0/21
   d) 192.168.0.0/23
   why: Four contiguous /24s contain 4x256=1024 addresses, requiring /22. The third-octet range 0-3 is aligned on a /22 boundary. Hence 192.168.0.0/22 covers exactly those networks.

99. The block 172.30.64.0/18 is divided into four equal subnets. What are the prefix and the network addresses? [topic 4]
   a) /19: 172.30.64.0, 172.30.96.0, 172.30.128.0, 172.30.160.0
   b) /21: 172.30.64.0, 172.30.72.0, 172.30.80.0, 172.30.88.0
  *c) /20: 172.30.64.0, 172.30.80.0, 172.30.96.0, 172.30.112.0
   d) /22: 172.30.64.0, 172.30.68.0, 172.30.72.0, 172.30.76.0
   why: Four subnets require two borrowed bits: /18 becomes /20. A /20 advances by 16 in the third octet. Starting at 64, the starts are 64,80,96,112.

100. A host has the address 192.168.50.200 and the mask 255.255.255.192. What are the network address and the last (broadcast) address of its subnet? [topic 4]
   a) 192.168.50.192 and 192.168.50.223
  *b) 192.168.50.192 and 192.168.50.255
   c) 192.168.50.128 and 192.168.50.191
   d) 192.168.50.0 and 192.168.50.127
   why: 192 in the last mask octet means /26 and blocks of 64. The host's last octet 200 falls in 192-255. Therefore network=.192 and broadcast=.255.

101. A company is assigned the block 198.51.100.0/22. How many usable host addresses does it have (excluding the first and last addresses)? [topic 4]
  *a) 1022
   b) 1024
   c) 2046
   d) 510
   why: /22 leaves 10 host bits: 2^10=1024 total addresses. Excluding the network and broadcast gives 1022 usable hosts, under the question's single-subnet assumption.

102. From 10.0.0.0/16, Marketing needs 400 usable host addresses and Sales needs 200. Which prefixes give each department the smallest suitable block?  [FIGURE?] [topic 4]
   a) Marketing /23, Sales /23
   b) Marketing /22, Sales /24
   c) Marketing /24, Sales /25
  *d) Marketing /23, Sales /24
   why: Marketing needs 400 usable: 2^9-2=510 -> /23. Sales needs 200 usable: 2^8-2=254 -> /24. Smaller blocks would not fit, so these are the minimum suitable sizes.

103. Subnets of 192.168.100.0/24 must each support up to 50 usable host addresses. Which prefix gives the largest number of such subnets? [topic 4]
   a) /28
   b) /27
  *c) /26
   d) /25
   why: For 50 usable hosts, five host bits give only 30; six give 62. Use /26. A /24 divides into four /26s; using larger blocks would reduce the number of subnets.

104. From 172.16.0.0/20, how many equal subnets can be created if each must support at least 60 usable host addresses? [topic 4]
   a) 32
  *b) 64
   c) 16
   d) 128
   why: 60 usable hosts require six host bits because 2^6-2=62. The child prefix is /26. From /20 to /26, borrow six bits, creating 2^6=64 subnets.

105. Which of the following is NOT a valid host address in the block 10.5.0.0/18? [topic 4]
   a) 10.5.15.255
   b) 10.5.32.255
   c) 10.5.1.1
  *d) 10.5.64.1
   why: 10.5.0.0/18 covers third octets 0-63. 10.5.64.1 is outside that range and lies in the next /18. Check membership before deciding whether an address is a reserved endpoint.

106. What is the last (broadcast) address of the subnet 172.31.16.0/21? [topic 4]
   a) 172.31.24.255
  *b) 172.31.23.255
   c) 172.31.16.255
   d) 172.31.31.255
   why: /21 advances by eight in the third octet. The block beginning at 16 ends just before 24. Therefore its broadcast address is 172.31.23.255.

107. Which address is a valid host address in the subnet 192.168.1.64/26? [topic 4]
   a) 192.168.1.127
   b) 192.168.1.128
  *c) 192.168.1.65
   d) 192.168.1.63
   why: 192.168.1.64/26 covers .64-.127. The endpoints .64 and .127 are reserved, so usable hosts are .65-.126. Thus .65 is valid.

108. A host has the address 203.0.113.55/29. How many usable host addresses does its subnet have? [topic 4]
  *a) 6
   b) 2
   c) 4
   d) 8
   why: /29 leaves three host bits: 2^3=8 total addresses. Subtract network and broadcast to get six usable hosts. The prefix, not the specific host value .55, determines capacity.

109. Which block contains the address 172.16.45.12 when the mask is 255.255.248.0? [topic 4]
   a) 172.16.44.0/21
  *b) 172.16.40.0/21
   c) 172.16.32.0/21
   d) 172.16.48.0/21
   why: 255.255.248.0 is /21. Third-octet blocks advance by 8; 45 lies in 40-47. Set the host bits to zero to obtain 172.16.40.0/21.

110. What single route summarizes 172.16.0.0/22, 172.16.4.0/22, 172.16.8.0/22, and 172.16.12.0/22? [topic 4]
   a) 172.16.0.0/21
   b) 172.16.0.0/19
   c) 172.16.0.0/22
  *d) 172.16.0.0/20
   why: Each /22 covers four third-octet values: 0-3,4-7,8-11,12-15. The union covers 16 aligned values, corresponding to /20. The aggregate is 172.16.0.0/20.

111. Using VLSM in 192.168.20.0/24, you need one subnet for 120 hosts and one for 30 hosts. Which prefixes should you assign? [topic 4]
   a) /24 for 120 hosts and /26 for 30 hosts
   b) /26 for 120 hosts and /28 for 30 hosts
  *c) /25 for 120 hosts and /27 for 30 hosts
   d) /25 for 120 hosts and /28 for 30 hosts
   why: 120 hosts need 7 host bits: 128-2=126 -> /25. Thirty hosts need 5 host bits: 32-2=30 -> /27. VLSM allows these different sizes within the same parent block.

112. Which prefix gives the smallest block that can serve 300 devices? [topic 4]
  *a) /23
   b) /25
   c) /24
   d) /22
   why: Eight host bits give only 254 usable hosts. Nine give 510, enough for 300. Therefore the smallest suitable block is /23.

113. What is the network address of 10.15.35.10 with the mask 255.255.224.0? [topic 4]
   a) 10.15.30.0
   b) 10.15.35.0
   c) 10.15.0.0
  *d) 10.15.32.0
   why: 255.255.224.0 is /19, with third-octet steps of 32. The value 35 falls in 32-63. Zero the host bits to obtain 10.15.32.0.

114. Each subnet must support exactly 14 usable host addresses with no waste. Which prefix should you use? [topic 4]
   a) /30
   b) /27
  *c) /28
   d) /29
   why: Solve 2^h-2=14: 2^h=16, so h=4. Prefix=32-4=/28. This is 16 total addresses with exactly 14 usable.

115. What is the last (broadcast) address of the subnet that contains 198.51.100.78 with the mask 255.255.255.240? [topic 4]
   a) 198.51.100.95
  *b) 198.51.100.79
   c) 198.51.100.80
   d) 198.51.100.83
   why: 255.255.255.240 gives blocks of 16 in the last octet. 78 falls in 64-79, so the broadcast is .79. The next network begins at .80.

116. A router has entries for 192.168.5.0/26 and 192.168.5.64/26. A packet arrives for 192.168.5.65. Which entry matches the destination? [topic 4]
  *a) 192.168.5.64/26
   b) Neither entry matches
   c) Both entries match equally
   d) 192.168.5.0/26
   why: The first /26 covers .0-.63; the second covers .64-.127. The destination .65 belongs to the second range. Hence the matching route is 192.168.5.64/26.

117. What is the mask for the prefix /19? [topic 4]
   a) 255.255.192.0
  *b) 255.255.224.0
   c) 255.255.248.0
   d) 255.255.240.0
   why: /19 consists of 8+8+3 ones. Three leading ones in the third octet are 11100000=224. The mask is 255.255.224.0.

118. A host has the address 172.20.35.66/19. What is the first usable host address in its subnet? [topic 4]
  *a) 172.20.32.1
   b) 172.20.33.1
   c) 172.20.35.1
   d) 172.20.32.66
   why: /19 uses third-octet blocks of 32. The value 35 lies in 32-63, making the network 172.20.32.0. Add one to obtain the first usable host, 172.20.32.1.

119. How many equal subnets can be created from 10.0.0.0/16 if each subnet must support 200 usable host addresses? [topic 4]
   a) 512
   b) 128
   c) 1024
  *d) 256
   why: 200 usable hosts require eight host bits, giving /24 and 254 usable hosts. Subdividing /16 into /24 borrows eight bits. Thus there are 2^8=256 equal subnets.

120. Which address is NOT a valid host address in the subnet 192.168.12.128/26? [topic 4]
   a) 192.168.12.150
   b) 192.168.12.190
  *c) 192.168.12.192
   d) 192.168.12.129
   why: The /26 beginning at .128 ends at .191, with usable hosts .129-.190. Address .192 is outside this block and is the network address of the next /26. It is not this subnet's broadcast.

121. Which address belongs to the block 10.0.64.0/18? [topic 4]
   a) 10.0.150.255
  *b) 10.0.127.1
   c) 10.0.63.255
   d) 10.0.128.1
   why: 10.0.64.0/18 covers third octets 64-127. The broadcast is 10.0.127.255, not 10.0.127.1. Therefore 10.0.127.1 is an ordinary usable address inside the block.

122. Four equal subnets are created from 192.168.20.0/23. What is the new prefix? [topic 4]
   a) /27
   b) /26
   c) /24
  *d) /25
   why: Four equal subnets require two more network bits. Add them to the original /23 to get /25. Dividing a block makes the prefix longer, not shorter.

123. What is the range of usable host addresses in 203.0.113.0/27? [topic 4]
  *a) 203.0.113.1 to 203.0.113.30
   b) 203.0.113.1 to 203.0.113.31
   c) 203.0.113.2 to 203.0.113.30
   d) 203.0.113.0 to 203.0.113.31
   why: /27 contains 32 addresses: .0-.31. Exclude network .0 and broadcast .31. The usable range is .1-.30.

124. How many equal subnets can be created from 172.31.0.0/16 if each must have at least 1200 usable host addresses? [topic 4]
   a) 8
   b) 16
  *c) 32
   d) 64
   why: 1200 usable hosts need 11 host bits: 2^10-2=1022 is too small, but 2^11-2=2046 is enough. Thus use /21. A /16 contains 2^(21-16)=32 such subnets.

125. What is the prefix length of the mask 255.255.255.240? [topic 4]
   a) /26
   b) /27
   c) /29
  *d) /28
   why: The first three 255 octets contribute 24 ones. The last octet 240 is 11110000, contributing four. Total=28, so the prefix is /28.

126. The block 192.168.0.0/20 is divided into /22 subnets. What is the second subnet? [topic 4]
  *a) 192.168.4.0/22
   b) 192.168.8.0/22
   c) 192.168.2.0/22
   d) 192.168.0.0/22
   why: A /22 advances by four in the third octet. Within 192.168.0.0/20, starts are 0,4,8,12. The second is 192.168.4.0/22; do not count the first start as number zero when asked for the second subnet.

127. How many /23 subnets fit in one /19 block? [topic 4]
   a) 4
   b) 8
  *c) 16
   d) 32
   why: The prefix grows from 19 to 23, borrowing four bits. The number of children is 2^4=16. Equivalently, divide 8192 parent addresses by 512 per child.

128. What is the network address of 192.0.2.129/25? [topic 4]
   a) 192.0.2.192
  *b) 192.0.2.128
   c) 192.0.2.0
   d) 192.0.2.64
   why: /25 has last-octet blocks 0-127 and 128-255. The value 129 belongs to the second block. Its network address is 192.0.2.128.

129. What is the last (broadcast) address of the subnet 10.1.1.0/28? [topic 4]
   a) 10.1.1.31
  *b) 10.1.1.15
   c) 10.1.1.16
   d) 10.1.1.14
   why: /28 has 16 addresses. Starting at .0, the last is .15. Usable hosts are .1-.14; .16 starts the next block.

130. Which block does NOT fit inside 172.16.32.0/19? [topic 4]
   a) 172.16.40.0/21
   b) 172.16.32.0/21
  *c) 172.16.24.0/21
   d) 172.16.48.0/21
   why: 172.16.32.0/19 covers third octets 32-63. The block 172.16.24.0/21 covers 24-31, entirely outside it. A child's full range must lie within its parent.

131. What is the last (broadcast) address of the subnet 172.16.64.0/18? [topic 4]
  *a) 172.16.127.255
   b) 172.16.95.255
   c) 172.16.63.255
   d) 172.16.64.255
   why: /18 advances by 64 in the third octet. The block starting at 64 ends at 127.255, so the broadcast is 172.16.127.255.

132. What is the range of usable host addresses in the subnet 172.31.8.128/26? [topic 4]
   a) 172.31.8.129 to 172.31.8.192
   b) 172.31.8.130 to 172.31.8.193
   c) 172.31.8.128 to 172.31.8.191
  *d) 172.31.8.129 to 172.31.8.190
   why: /26 has 64 addresses. Starting at .128 gives endpoints .128 and .191. Excluding both leaves .129-.190 as usable hosts.

133. How many usable host addresses are in a subnet with the prefix /17? [topic 4]
   a) 16,382
   b) 32,768
   c) 65,534
  *d) 32,766
   why: /17 leaves 15 host bits. Total=2^15=32,768; usable=32,768-2=32,766. The subtraction applies to ordinary network and broadcast reservations.

134. What is the network address of 10.20.15.63/29? [topic 4]
  *a) 10.20.15.56
   b) 10.20.15.60
   c) 10.20.15.62
   d) 10.20.15.64
   why: /29 creates eight-address blocks. The last octet 63 lies in 56-63, so the network is .56. Note that .63 itself is the broadcast, even though the question still permits you to identify its block.

135. How many equal subnets can be created from a /24 block if each subnet needs at least 4 usable host addresses? [topic 4]
   a) 64
   b) 128
  *c) 32
   d) 16
   why: Two host bits give only two usable hosts, so at least three are needed. /29 provides six usable hosts and eight total addresses. A /24 contains 2^(29-24)=32 such subnets.

136. Which address can be used as a host address in the block 192.168.10.0/23? [topic 4]
   a) 192.168.12.1
  *b) 192.168.11.1
   c) 192.168.11.255
   d) 192.168.9.255
   why: 192.168.10.0/23 covers both third-octet values 10 and 11. Its broadcast is 192.168.11.255, so 192.168.11.1 is usable. Do not assume every subnet ends at a /24 boundary.

137. A host has the address 203.0.113.25 and the mask 255.255.255.224. What is the last (broadcast) address of its subnet? [topic 4]
   a) 203.0.113.32
   b) 203.0.113.30
   c) 203.0.113.63
  *d) 203.0.113.31
   why: 255.255.255.224 is /27, giving 32-address blocks. The value 25 falls in .0-.31. Hence the broadcast is 203.0.113.31.

138. Which prefix gives the largest number of host addresses? [topic 4]
  *a) /20
   b) /22
   c) /23
   d) /21
   why: A shorter prefix leaves more host bits. /20 has 12 host bits and 4096 total addresses, more than any longer prefix among the choices. Prefix length and block size move in opposite directions.

139. Six subnets, each with at least 25 usable host addresses, must be created from 172.16.0.0/24. Which prefix should be used? [topic 4]
   a) /25
  *b) /27
   c) /26
   d) /28
   why: 25 usable hosts require five host bits, so /27 provides 30. Splitting /24 into /27 yields eight subnets, enough for six. /26 would provide only four subnets, which is insufficient.

140. How many /28 subnets can be created from 198.51.100.0/24? [topic 4]
   a) 32
   b) 8
  *c) 16
   d) 4 Main and Auxiliary Protocols
   why: Borrow 28-24=4 bits. The number of /28 subnets is 2^4=16. Each has 16 total addresses, and 16x16=256 fills the parent /24.
