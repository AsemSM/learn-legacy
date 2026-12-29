# Chapter 7 · Network Layer: Data Transfer

## 7.8.2 Questions

### Q7-1

Why does the network-layer protocol need to provide packetizing service to the transport layer? Why can’t the transport layer send out the segments without encapsulating them in datagrams?

### Q7-2

Why is routing the responsibility of the network layer? In other words, why can’t the routing be done at the transport layer or the data-link layer?

### Q7-3

Distinguish between the process of routing a packet from the source to the destination and the process of forwarding a packet at each router.

### Q7-4

What is the piece of information in a packet upon which the forwarding decision is made in each of the following approaches to switching?

- **a.** Datagram approach
- **b.** Virtual-circuit approach

### Q7-5

If a label in a connection-oriented service is 8 bits, how many virtual circuits can be established at the same time?

### Q7-6

List the three phases in the virtual-circuit approach to switching.

### Q7-7

Do we have any of the following services at the network layer of TCP/IP? If not, why?

- **a.** Flow control
- **b.** Error control
- **c.** Congestion control

### Q7-8

List four types of delays in a packet-switch network.

### Q7-9

In Figure 7.2, assume that the link between R1 and R2 is upgraded to 170 kbps and the link between the source host and R1 is now downgraded to 140 kbps. What is the throughput between the source and destination after these changes? Which link is the bottleneck now?

![Figure 7.2](figures/figure-7.2.png)

### Q7-10

In classless addressing, we know the first and last addresses in the block. Can we find the prefix length? If the answer is yes, show the process.

### Q7-11

In classless addressing, we know the first address and the number of addresses in the block. Can we find the prefix length? If the answer is yes, show the process.

### Q7-12

In classless addressing, can two different blocks have the same prefix length? Explain.

### Q7-13

Can the value of the header length field in an IPv4 packet be less than 5? When is it exactly 5?

### Q7-14

A host is sending 100 datagrams to another host. If the identification number of the first datagram is 1024, what is the identification number of the last?

### Q7-15

An IP fragment has arrived with an offset value of 100. How many bytes of data were originally sent by the source before the data in this fragment?

### Q7-16

List the three auxiliary protocols at the network layer of the TCP/IP suite that are designed to help the IPv4 protocol.

### Q7-17

In an IPv4 datagram, the value of the header length (HLEN) field is (6)<sub>16</sub>. How many bytes of options have been added to the packet?

### Q7-18

Can the value of the TTL in a datagram be any of the following? Explain your answer.

- **a.** 23
- **b.** 0
- **c.** 1
- **d.** 301

### Q7-19

Compare and contrast the protocol field at the network layer with the port numbers at the transport layer. What is their common purpose? Why do we need two port-number fields but only one protocol field? Why is the size of the protocol field only half the size of each port number?

### Q7-20

Which fields in the datagram are responsible for gluing together all fragments belonging to an original datagram?

### Q7-21

Can the value of the offset field in a datagram be any of the following? Explain your answer.

- **a.** 8
- **b.** 31
- **c.** 73
- **d.** 56

### Q7-22

Assume a destination computer receives several packets from a source. How can it be sure that the fragments belonging to a datagram are not mixed with the fragments belonging to another datagram?

### Q7-23

Explain why the Internet does not create a report message to report the error in an IP datagram that carries an ICMP message.

### Q7-24

What are the source and destination IP addresses in a datagram that carries the ICMP message reported by a router?

### Q7-25

Explain why the registration request and reply are not directly encapsulated in an IP datagram. Why is there a need for the UDP user datagram?

### Q7-26

Is registration required if the mobile host acts as a foreign agent? Explain your answer.

### Q7-27

Discuss how the ICMP router solicitation message can also be used for agent solicitation. Why are there no extra fields?

### Q7-28

Which protocol is the carrier of the agent advertisement and solicitation messages?

### Q7-29

Explain the advantages of IPv6 when compared to IPv4.

### Q7-30

Explain the use of the flow field in IPv6. What is the potential application of this field?

### Q7-31

Distinguish between compatible and mapped addresses, and explain their applications.

### Q7-32

List three protocols in the IPv4 network layer that are combined into a single protocol in IPv6.

### Q7-33

What is the purpose of including the IP header and the first 8 bytes of datagram data in the error-reporting ICMP messages?

### Q7-34

If you are assigned an IPv6 address by your ISP for your personal computer at home, what should be the first (leftmost) 3 bits of this address?

### Q7-35

Find the size of the global unicast block from Table 7.5.

![Table 7.5](figures/table-7.5.png)

### Q7-36

Find the size of the special address block from Table 7.5.

![Table 7.5](figures/table-7.5.png)

### Q7-37

Find the size of the unique local unicast block from Table 7.5.

![Table 7.5](figures/table-7.5.png)

### Q7-38

Find the size of the multicast block from Table 7.5.

![Table 7.5](figures/table-7.5.png)

### Q7-39

Explain the benefit of autoconfiguration.

### Q7-40

Explain the benefit of renumbering.

### Q7-41

Which field in the IPv6 packet is responsible for multiplexing and demultiplexing?

### Q7-42

Assume a datagram carries no option; do we still need a value for the next header field in Figure 7.47?

![Figure 7.47](figures/figure-7.47.png)

### Q7-43

Which message in version 6 replaces the ARP request message in version 4? Which replaces the ARP reply message?

### Q7-44

Which messages in version 6 replace the IGMPv6 messages in version 4?

### Q7-45

In which transition strategy, do we need to encapsulate IPv6 packets in the IPv4 packets?

### Q7-46

In which transition strategy, do we need to have both IPv4 and IPv6 in the path?

## 7.8.3 Problems

### P7-1

What is the size of the address space in each of the following systems?

- **a.** A system in which each address is only 16 bits
- **b.** A system in which each address is made up of six hexadecimal digits
- **c.** A system in which each address is made up of four octal digits

### P7-2

Rewrite the following IP addresses using binary notation.

- **a.** 110.11.5.88
- **b.** 12.74.16.18
- **c.** 201.24.44.32

### P7-3

Rewrite the following IP addresses using dotted-decimal notation.

- **a.** 01011110 10110000 01110101 00010101
- **b.** 10001001 10001110 11010000 00110001
- **c.** 01010111 10000100 00110111 00001111

### P7-4

Find the class of the following classful IP addresses.

- **a.** 130.34.54.12
- **b.** 200.34.2.1
- **c.** 245.34.2.8

### P7-5

Find the class of the following classful IP addresses.

- **a.** 01110111 11110011 10000111 11011101
- **b.** 11101111 11000000 11110000 00011101
- **c.** 11011111 10110000 00011111 01011101

### P7-6

In classless addressing, show the whole address space as a single block using the CIDR notation.

### P7-7

In classless addressing, what is the size of the block (N) if the value of the prefix length (n) is one of the following?

- **a.** n = 0
- **b.** n = 14
- **c.** n = 32

### P7-8

In classless addressing, what is the value of prefix length (n) if the size of the block (N) is one of the following?

- **a.** N = 1
- **b.** N = 1024
- **c.** N = 2<sup>32</sup>

### P7-9

Change each of the following prefix lengths to a mask in dotted-decimal notation.

- **a.** n = 0
- **b.** n = 14
- **c.** n = 30

### P7-10

Change each of the following masks to a prefix length.

- **a.** 255.224.0.0
- **b.** 255.240.0.0
- **c.** 255.255.255.128

### P7-11

Which of the following cannot be a mask in CIDR?

- **a.** 255.225.0.0
- **b.** 255.192.0.0
- **c.** 255.255.255.6

### P7-12

Each of the following addresses belongs to a block. Find the first and last address in each block.

- **a.** 14.12.72.8/24
- **b.** 200.107.16.17/18
- **c.** 70.110.19.17/16

### P7-13

Show the n leftmost bits of the following network-addresses/masks that can be used in a forwarding table.

- **a.** 170.40.11.0/24
- **b.** 110.40.240.0/22
- **c.** 70.14.0.0./18

### P7-14

Explain how DHCP can be used when the size of the block assigned to an organization is less than the number of hosts in the organization.

### P7-15

Assume we have an internet with an 8-bit address space. The addresses are equally divided between four networks (N<sub>0</sub> to N<sub>3</sub>). The internetwork communication is done through a router with four interfaces (m0 to m3). Show the internet outline and the forwarding table (with two columns: prefix in binary and the interface number) for the only router that connects the networks. Assign a network address to each network.

### P7-16

Assume we have an internet with a 12-bit address space. The addresses are equally divided between eight networks (N<sub>0</sub> to N<sub>7</sub>). The internetwork communication is done through a router with eight interfaces (m0 to m7). Show the internet outline and the forwarding table (with two columns: prefix in binary and the interface number) for the only router that connects the networks. Assign a network address to each network.

### P7-17

Assume we have an internet with a 9-bit address space. The addresses are divided between three networks (N<sub>0</sub> to N<sub>2</sub>), with 64, 192, and 256 addresses, respectively. The internetwork communication is done through a router with three interfaces (m0 to m2). Show the internet outline and the forwarding table (with two columns: prefix in binary and the interface number) for the only router that connects the networks. Assign a network address to each network.

### P7-18

Combine the following three blocks of addresses into a single block:

- **a.** 16.27.24.0/26
- **b.** 16.27.24.64/26
- **c.** 16.27.24.128/25

### P7-19

A large organization with a large block address (12.44.184.0/21) is split into one medium-size company using the block address (12.44.184.0/22) and two small organizations. If the first small company uses the block (12.44.188.0/23), what is the remaining block that can be used by the second small company? Explain how the datagrams destined for the two small companies can be correctly routed to these companies if their address blocks are still part of the original company.

### P7-20

An ISP is granted the block 16.12.64.0/20. The ISP needs to allocate addresses for eight organizations, each with 256 addresses.

- **a.** Find the number and range of addresses in the ISP block.
- **b.** Find the range of addresses for each organization and the range of unallocated addresses.
- **c.** Show the outline of the address distribution and the forwarding table.

### P7-21

An ISP is granted the block 80.70.56.0/21. The ISP needs to allocate addresses for two organizations each with 500 addresses, two organizations each with 250 addresses, and three organizations each with 50 addresses.

- **a.** Find the number and range of addresses in the ISP block.
- **b.** Find the range of addresses for each organization and the range of unallocated addresses.
- **c.** Show the outline of the address distribution and the forwarding table.

### P7-22

An organization is granted the block 130.56.0.0/16. The administrator wants to create 1024 subnets. Find the following:

- **a.** Number of addresses in each subnet
- **b.** Subnet prefix
- **c.** First and last addresses in the first subnet
- **d.** First and last addresses in the last subnet

### P7-23

Can router R1 in Figure 7.35 receive a packet with destination address 140.24.7.194? What will happen to the packet if this occurs?

![Figure 7.35](figures/figure-7.35.png)

### P7-24

Assume router R2 in Figure 7.35 receives a packet with destination address 140.24.7.42. How is the packet routed to its final destination?

![Figure 7.35](figures/figure-7.35.png)

### P7-25

In an IPv4 datagram, the value of the total-length field is (00A0)<sub>16</sub> and the value of the header-length (HLEN) is (5)<sub>16</sub>. How many bytes of payload are being carried by the datagram? What is the efficiency (ratio of the payload length to the total length) of this datagram?

### P7-26

An IP datagram has arrived with the following partial information in the header (in hexadecimal):

```text
45000054 00030000 2006...
```

- **a.** What is the header size?
- **b.** Are there any options in the packet?
- **c.** What is the size of the data?
- **d.** Is the packet fragmented?
- **e.** How many more routers can the packet travel to?
- **f.** What is the protocol number of the payload being carried by the packet?

### P7-27

Referring to Figure 7.15, show the following:

- **a.** How the wrapped sum can be calculated from the sum using modular arithmetic
- **b.** How checksum can be calculated from the wrapped sum using modular arithmetic

![Figure 7.15](figures/figure-7.15.png)

### P7-28

In Figure 7.15, show how the sum, wrapped sum, and checksum can be calculated when each word (16 bits) is created instead of waiting for the whole packet to be created.

![Figure 7.15](figures/figure-7.15.png)

### P7-29

In Figure 7.15, show how the sum, wrapped sum, and checksum can be calculated when the words are given in decimal numbers (the way the words are stored in a computer memory).

![Figure 7.15](figures/figure-7.15.png)

### P7-30

Which fields of the IPv4 main header may change from router to router?

### P7-31

Determine if a datagram with the following information is a first fragment, a middle fragment. a last fragment, or the only fragment (no fragmentation):

- **a.** M bit is set to 1 and the value of the offset field is zero.
- **b.** M bit is set to 1 and the value of the offset field is nonzero.

### P7-32

A packet has arrived in which the offset value is 300 and the payload size is 100 bytes. What are the numbers of the first and the last byte?

### P7-33

Redo the checksum in Figure 7.22 using hexadecimal values.

![Figure 7.22](figures/figure-7.22.png)

### P7-34

Redo the checksum in Figure 7.22 using decimal values and modular arithmetic.

![Figure 7.22](figures/figure-7.22.png)

### P7-35

Briefly describe how we can defeat the following security attacks:

- **a.** Packet sniffing
- **b.** Packet modification
- **c.** IP spoofing

### P7-36

Redraw Figure 7.29 for the case where the mobile host acts as a foreign agent.

![Figure 7.29](figures/figure-7.29.png)

### P7-37

Given the following information, show the contents of the IP datagram header sent from the remote host to the home agent.

Mobile host home address: 130.45.6.7/16  
Mobile host care-of address: 14.56.8.9/8  
Remote host address: 200.4.7.14/24  
Home agent address: 130.45.10.20/16  
Foreign agent address: 14.67.34.6/8

### P7-38

Create a home agent advertisement message using 1456 as the sequence number and a lifetime of 3 h. Select your own values for the bits in the code field. Calculate and insert the value for the length field.

### P7-39

Create a foreign agent advertisement message using 1672 as the sequence number and a lifetime of 4 h. Select your own values for the bits in the code field. Use at least three care-of addresses of your choice. Calculate and insert the value for the length field.

### P7-40

Compare and contrast the IPv4 header with the IPv6 header. Create a table to compare each field.

### P7-41

Show the unabbreviated colon hex notation for the following IPv6 addresses:

- **a.** An address with 64 zeros followed by 32 two-bit (01)s
- **b.** An address with 64 zeros followed by 32 two-bit (10)s
- **c.** An address with 64 two-bit (01)s
- **d.** An address with 32 four-bit (0111)s

### P7-42

Show abbreviations for the following addresses:

- **a.** 0000 : FFFF : FFFF : 0000:0000 : 0000 : 0000 :0000
- **b.** 1234 : 2346 : 3456: 0000:0000 : 0000 : 0000 :FFFF
- **c.** 0000 : 0001 : 0000: 0000:0000 : FFFF : 1200 :1000
- **d.** 0000 : 0000 :0000 : 0000 : FFFF: FFFF: 24.123.12.6

### P7-43

Decompress the following addresses, and show the complete unabbreviated IPv6 address.

- **a.** :: 2222
- **b.** 1111::
- **c.** B : A :CC :: 1234:A

### P7-44

Show the original (unabbreviated) form of the following IPv6 addresses.

- **a.** ::2
- **b.** 0:23::0
- **c.** 0:A::3

### P7-45

Give the corresponding block or subblock associated with each of the following IPv6 addresses based on Table 7.5.

- **a.** FE80::12/10
- **b.** FD23::/7
- **c.** 32::/3

![Table 7.5](figures/table-7.5.png)

### P7-46

An organization is assigned the block 2000:1234:1423/48. What is the CIDR for the blocks in the first and second subnets in this organization?

### P7-47

Find the interface identifier if the physical address of the EUI is (F5-A9-23AA-07-14-7A-23)<sub>16</sub> using the format we defined for Ethernet addresses.

### P7-48

Find the interface identifier if the Ethernet physical address is (F5-A9-23-127A-B2)<sub>16</sub> using the format we defined for Ethernet addresses.

### P7-49

An organization is assigned the block 2000:1110:1287/48. What is the IPv6 address of an interface in the third subnet if the IEEE physical address of the computer is (F5-A9-23-14-7A-D2)<sub>16</sub>?

### P7-50

Using the CIDR notation, show the IPv6 address compatible to the IPv4 address 129.6.12.34.

### P7-51

Using the CIDR notation, show the IPv6 address mapped to the IPv4 address 129.6.12.34.

### P7-52

Using the CIDR notation, show the IPv6 loopback address.

### P7-53

Using the CIDR notation, show the link local address in which the node identifier is 0::123/48.

### P7-54

Using the CIDR notation, show the site local address in which the node identifier is 0::123/48.

### P7-55

An IPv6 packet consists of the base header and a TCP segment. The length of data is 320 bytes. Show the packet, and enter a value for each field.

### P7-56

An IPv6 packet consists of a base header and a TCP segment. The length of data is 128,000 bytes (jumbo payload). Show the packet, and enter a value for each field.

### P7-57

Which ICMP messages contain part of the IP datagram? Why is this needed?

### P7-58

Make a table to compare and contrast error-reporting messages in ICMPv6 with error-reporting messages in ICMPv4.

### P7-59

Make a table to compare and contrast informational messages in ICMPv6 with informational messages in ICMPv4.

### P7-60

Make a table to compare and contrast neighbor-discovery messages in ICMPv6 with the corresponding messages in version 4.

### P7-61

Make a table to compare and contrast inverse-neighbor-discovery messages in ICMPv6 with the corresponding messages in version 4.

### P7-62

Make a table to compare and contrast group-membership messages in ICMPv6 with the corresponding messages in version 4.
