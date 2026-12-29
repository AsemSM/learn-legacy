Chapter 7
PRACTICE SET
Answers to Questions
Q7-1. 	The transport layer communication is between two ports; the network layer communication is between two hosts. This means that each layer has a different source/destination address pair; each layer needs a different header to accommodate these pair of addresses. In addition, there are other pieces of information that need to be separately added to the corresponding header.
Q7-3. 	Forwarding is delivery to the next node. A router uses its forwarding table to send a packet out of one of its interfaces and to make it to reach to the next node. In other words, forwarding is the decision a router makes to send a packet out of one of its interfaces. Routing, on the other hand, is an end-to-end delivery resulting in a path from the source to the destination for each packet. This means a routing process is a series of forwarding processes. To enable each router to perform its forwarding duty, routing protocols need to be running all of the time to provide updated information for forwarding tables. Although forwarding is something we can see in the foreground, in the background, routing provides help to the routers to do forwarding.
Q7-5.	The number of virtual circuits is 28 = 256.
Q7-7.	None of these services are implemented for the IP protocol in order to make it simple.
Q7-9.	The throughput is the smallest transmission rate, or 140 Kbps. The bottleneck is now the link between the source host and R1.
Q7-11.	Yes. We can find the prefix length using only the block size. The prefix length is directly related to the block size as shown below:
n = 32 − log2N
Q7-13. 	The minimum length of the IPv4 header is 20 bytes and the maximum is 60 bytes. The value of the header length field defines the header length in multiples of four bytes, which means that HLEN can be between 5 and 15. It cannot be less than 5 and it cannot be greater than 15. It is exactly 5 when there is no option.
Q7-15. 	Since the fragmentation offset field shows the offset from the beginning of the original datagram in multiples of 8 bytes, an offset of 100 indicates that the first byte in this fragment is numbered 800, which means bytes numbered 0 to 799 (for a total of 800 bytes) were sent before.
Q7-17.	The header length is 6 × 4 = 24. The option length is then 24 − 20 = 4 bytes.
Q7-19. 	The protocol field and the port numbers both have the same functionality: multiplexing and demultiplexing. Port numbers are used to do these tasks at the transport layer; the protocol field is used to do the same at the network layer. We need only one protocol field at the network layer because payload taken from a protocol at the source should be delivered to the same protocol at the destination. The client and server processes, on the other hand, normally have different port numbers (ephemeral and well-known), which means we need two port numbers to define the processes. The size of the protocol field defines the total number of different protocols that use the service of the network layer, which is a small number (eight bits is enough for this purpose). On the other hand, many new applications may be added every day that needs a larger size of the port number field (sixteen bits is assigned).
Q7-21.	Each datagram should have a unique identification number that distinguishes it from other datagrams sent by the same source. The identification number is copied into all fragments. In other words, the identification number glues all fragments belonging to the same datagram together.
Q7-23. 	If this happens, we may enter a loop, a vicious circle. The first datagram is in error; the second datagram reports error in the first. If the second datagram is also in error, the third datagram will be carrying error information about the second, and so.
Q7-25. 	These two messages need new fields and information that is not supported by the ICMP protocol. A new application-layer client and server are needed to send requests and receive responses. The designer of Mobile IP has decided to implement it at the application layer instead of at the network layer, which requires changes in this layer. UDP was selected instead of TCP as the transport layer because of its lower overhead and because the messages exchanged have clear boundaries and fixed size.
Q7-27. 	An ICMP solicitation message has all the necessary fields to be used as an agent solicitation. No extra fields are needed.
Q7-29.	We can say (1) larger address space, (2) better header format, (3) new options, (4) allowance for extension, (5) support for resource allocation, and (6) support for more security.
Q7-31. 	A compatible address is an address of 96 bits of 0s followed by 32 bits of an IPv4 address. A mapped address is an address of 80 bits of 0s followed by 16 bits of 1s and followed by 32 bits of an IPv4 address. A compatible address is used when a computer using IPv6 wants to send a packet to another computer using IPv6. A mapped address is used when a computer using IPv6 wants to send a packet to a computer still using IPv4.
Q7-33. 	The IP header is included because it contains the IP address of the original source. The first 8 bytes of the data are included because they contain the first section of the TCP or UDP header which contains information about the port numbers (TCP and UDP) and sequence number (TCP). This information allows the source to direct the ICMP message to the correct application.
Q7-35.	The prefix length is 3, which means the size of the block is
	N = 2128−3  =  2125		A very large block
Q7-37.	The prefix length is 7, which means the size of the block is
	N = 2128−7 = 2121		A very large block
Q7-39. 	Auto-configuration allows the DHCP to automatically allocate an IP address  to a host when the host joins the network.
Q7-41. 	The next header field is responsible for multiplexing and demultiplexing in IPv6. It is similar to the protocol field in IPv4.
Q7-43. 	The neighbor-solicitation message in ICMPv6 replaces the ARP request message in version 4. The neighbor-solicitation message in ICMPv6 replaces the ARP request message in version 4.
Q7-45.	We need to encapsulate IPv6 packets in IPv4 packets in the tunneling strategy.
Answers to Problems
P7-1. 	The size of the address in each case is the base to the power of the number of digits:
a.	The size of the address space is 216 = 65,536.
b.	The size of the address space is 166 = 16,777,216.
c.	The size of the address space is 84 = 4096.
P7-3.	We change each 8-bit section to the corresponding decimal value and insert dots between the bytes.
	a.  94.176.117.21	b.  137.142.208.49	c.  87.132.55.15
P7-5.	The class can be defined by checking the first few bits. We need to stop checking if we find a 0 bit or four bits have already been checked.
a.	Since the first bit is 0, the Class is A.
b.	Since the first four bits are 1110, the class is D.
c.	Since the first three bits are 110, the class is C.
P7-7. 	The size of the block can be found as N = 232−n:
	a.  232−0 = 4,294,967,296      b.  232−14 = 262,144	c.  232−32 = 1
P7-9.	We can first write the prefix in binary and then change each 8-bit chunk to decimal:
	a.	00000000 00000000 00000000 00000000	 mask: 0.0.0.0
	b.	11111111 11111100 00000000 00000000	 mask: 255.252.0.0
	c. 	11111111 11111111 11111111 11111100	 mask: 255.252.255.252
	P7-11. 	We first write each potential mask in binary notation and then check if it has a contiguous number of 1s from the left followed by 0s.
	a.	11111111 11100001 00000000 00000000	 Not a mask
	b. 	11111111 11000000 00000000 00000000	 A mask
	c. 	11111111 11111111 11111111 00000110	 Not a mask
	P7-13.	We write the address in binary and then keep only the leftmost n bits.
		 [image] 
	P7-15. 	The total number of addresses is 28 = 256. This means we have 64 addresses  for each network. We can divide the whole address space into four blocks (blocks 0 to 3), each of 64 addresses. The addresses in each block are allo- cated as (0 to 63), (64 to 127), (128 to 191), and (192 to 255). It can be checked that each block is allocated according to the two restrictions needed for the proper operation of CIDR. First, the number of addresses in each block is a power of 2. Second, the first address in each block is divisible by the number of addresses in the block, as shown below:
		 [image] 
		The prefix length for each group is ni = 8 − log264 = 2. We can then write the ranges in binary to find the prefix for each block.
	 [image] 
	Figure 7.1 shows the outline and the forwarding table. Note that each interface can use one of the addresses in the corresponding block.
Figure 7.1  Solution to Problem P7-15
 [image] 
P7-17. 	The total number of addresses is 29 = 512. We need, however, to check whether address allocation is done according to the restrictions for CIDR’s proper operation. The address allocations to the networks are (N0: 0 to 63), (N1: 64 to 255), and (N2: 256 to 511). Each range is a power of 2, which means that the first restriction is fulfilled. The second restriction (the first address in the block should divide the number of addresses in the block) is fulfilled for N0 and N2, but not for N1:
	 [image] 
	One solution would be to think of the addresses in N1 as the aggregation of two contiguous blocks (64 to 127) and (128 to 256) connected to the same interface. We call these blocks 1-1 and 1-2. The prefixes for blocks are
	 [image] 
	 [image] 
	Based on the above table, we can show the outline of the internet and addresses and the forwarding table, as shown in Figure 7.3. Note that the address aggregation in N1 is transparent to the user as long as the router forwards the packet according to its forwarding table. If we need to be fair, we should say that N1 actually has two network addresses because it is made of two blocks. The administration can easily divide the block into two subblocks with a router.
Figure 7.3  Solution to P7-17
 [image] 
P7-19. 	The organization is granted 232−21 = 211 = 2048 addresses. The medium-size company has 232−22 = 210 = 1024 addresses. Each small organization has 232−23 = 29 = 512 addresses. We can plot the range of addresses for each organization as shown below:
	 [image] 
	The company install a router whose forwarding table is based on the longest prefix match first principle as shown below:
	 [image] 
	Let us use three cases to show that the packets are forwarded correctly.
a.	Assume a packet with the destination address 12.44.185.110 is arrived. The router first extracts the first 23 bits (00001100 00101100 1011100) and check to see if it matches with the first row of the table, which does not. It then checks with the second row, which does not match either. The router next extracts the first 22 bits (00001100 00101100 101110), which matches with the last entry. The packet is correctly forwarded to the interface of the medium organization.
b.	Assume a packet with the destination address 12.44.190.25 is arrived. The router first extracts the first 23 bits (00001100 00101100 1011111) and check to see if it matches with the first row of the table, which does not. It then checks with the second row, which does. The packet is correctly forwarded to the interface of second small organization.
c.	Assume a packet with the destination address 12.44.189.24 is arrived. The router first extracts the first 23 bits (00001100 00101100 1011110) and check to see if it matches with the first row of the table, which does The packet is correctly forwarded to the interface of first small organization.
P7-21.
a.	The number of addresses in the ISP block is N = 232−21 = 2048. We can add 2047 (which is N − 1) to the first address to find the last one (note that the addition can be done in base 256, as described in Appendix B. In base 256, 2047 is (7.255). We have
	 [image] 
b.	To make the number of addresses in each block a power of 2 (first CIDR restriction), we assign the following ranges to each organization. The pre- fix length for each organization is ni = 32 − log2Ni where Ni is the number of addresses assigned to that organization. Note that the unused addresses cannot fit in a single block (second CIDR restriction).
	 [image] 
c.	The simplified outline is given in Figure 7.6. Note that to make the forwarding table operable, we need to divide the unused addresses into two blocks. Packets with destination addresses matching the last two prefixes are discarded by the router.
Figure 7.6  Solution to Problem P7-21
 [image] 
P7-23. 	Router R1 has four interfaces. Let us investigate the possibility of a packet  with destination 140.24.7.194 from each of these interfaces and see how it is routed.
a.	The packet can arrive from one of the interfaces m0, m1, and m2, because one of the computers in organization 1, 2, or 3 could have sent this packet. The prefix /26 is applied to the address, resulting in the network address 140.24.7.192/26. Since none of the network addresses/masks matches this result, the packet is sent to the default router R2.
b.	The packet cannot arrive at router R1 from interface m3 because this means that the packet must have arrived from interface m0 of router R2, which is impossible because if this packet arrives at router R2 (from any interface), the prefix length /26 is applied to the destination address, resulting in the network address/mask of 140.24.7.192/26. The packet is sent out from interface m1 and directed to organization 4 and never reaches router R1.
P7-25.  	The total length of the datagram is (00A0)16 = 160 bytes. The header length is 5 × 4 = 20. The size of the payload is then 160 − 20 = 140. The efficiency = 140 / 160 = 87.5%.
P7-27.	Using hexadecimal notations, we have
a.	The wrapped sum can be found by adding the quotient and remainder when dividing the sum by the modulus, which is 216 or (10000)16 in this case. Note that the modulus is actually (FFFF + 1)16. Since the wrapped sum has less than 8 digits (we can use the following steps); otherwise; we need a loop to continuously find the quotient and remainder. Note that we use the symbol (/) to define quotient and (%) to define remainder. All calculations are in hexadecimal.
	 [image] 
 [image] b. 	The checksum can be calculated from the wrapped sum easily. All calculations are in hexadecimal.
P7-29. 	We can calculate the sum, wrapped sum and checksum after each word if we keep track of the sum in each step. The following shows the process. The value of the last row in the last column shows the final checksum. All calculations are in decimal.
 [image] 
P7-31. 	In each case, we first need to think about the value of M and then the value of the offset:
a.	Since M = 1, it means there are more fragments and this is the first or middle; since the offset field is zero, it means this is the first fragment.
b.	Since M = 1, it means there are more fragments and this the first or middle; since the offset field is nonzero, it means this is a middle fragment.
P7-33. 	We show the value of each word in hexadecimal and then add them to get the sum. Note the value of the sum in this case is less than FFFF + 1, so we do not need to wrap the sum using quotient and remainder. We subtract the sum from the FFFF to get the checksum.
 [image] 
P7-35.	Let us discuss each case separately:
a.	Packet sniffing can be defeated if the datagram is encrypted at the source and decrypted at the destination using an unbreakable scheme.
b.	Packet modification can be defeated using a strong message integrity scheme.
c.	IP spoofing can be defeated using a strong entity authentication scheme.
P7-37.	See Figure 7.8.
Figure 7.8  Solution to Problem P7-37
 [image] 
P7-39. 	See Figure 7.10.
Figure 7.10  Solution to Problem P7-39
 [image] 
P7-41.
	 [image] 
P7-43.
a. 	0000: 0000:0000:0000: 0000:0000:0000:2222
b. 	1111: 0000:0000:0000: 0000:0000:0000:0000
c. 	000B: 000A:00CC:0000: 0000:0000:1234:000A
P7-45.	We can easily find the block by looking at the prefix length.
a.	Link local
b.	Unique local unicast
c.	Global unicast
P7-47.	We change the seventh bits from 0 to 1 (F5 is changed to F7):
| F5 | 	-	A9 | - | 23 | 	-	AA | - | 07 | - | 14 | 	-	7A | - | 23 |
| F7 | 	-	A9 | - | 23 | 	-	AA | - | 07 | - | 14 | 	-	7A | - | 23 |
	The resulting preface address in IPv6 is F7A9:23AA:0714:7A23.
P7-49. 	We assume the subnet identifiers start from (0001)16, but they can also start from (0000)16.
a. 	The block for the third subnet is 2000:1110:1287:0003/64.
b. 	We change the IEEE address to EUI address: F7A9:23FF:FE14:7AD2.
c. 	We add the interface to the block prefix to get the IPv6 address of the station as 2000:1110:1287:0003:F7A9:23FF:FE14:7AD2.
P7-51. 	The address is ::1111:129.6.12.34/128.
P7-53.	The prefix is FE80::/10. After adding the suffix (0::123/48), we can get the link local address as FE80::123/48.
P7-55. 	See Figure 7.11.
Figure 7.11  Solution to Problem P7-55
 [image] 
P7-57. 	Error-reporting messages contain part of the IP datagram for which the error message has be created. This is needed to let the sender of the datagram to identifier which datagram has been discarded due to the error.
P7-59. 	Two informational messages in ICMPv4 is kept in ICMPv6, but the other two have been deleted. The following table shows a comparison.
| Message | v4 | v6 | Explanation |
| Echo Request/Response |  |  |  |
| Timestamp request/ response |  |  | Deleted from ICMPv6; rarely used |
P7-61.  	These message are new in Version 6. Version 4 was using RARP protocol, but it is now deprecated. The following table shows a comparison.
| Message | v4 | v6 | Explanation |
| Inverse neighbor solicitation |  |  | Version 4 used RARP request message |
| Message | v4 | v6 | Explanation |
| Inverse neighbor advertisement |  |  | Version 4 used RARP reply message |