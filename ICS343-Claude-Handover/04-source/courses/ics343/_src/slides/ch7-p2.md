# ch7-p2 (261-Ch07-Network Layer-Data Transfer-Part 02.pdf, 51 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Network Layer: Data Transfer
Chapter 07 –Part 02
These slides are based on:
Chapter 7, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair

## s02
Outlines
 INTERNET PROTOCOL VERSION 4
 Datagram Format
 Forwarding of IP Packets 
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 2

## s03
IPV4
ICS343-Fundamentals of Computer Networks – Chap 7- Network Layer
9-1+2- 3
 The network layer in the Internet has gone through different versions: 
 Only two versions have survived: IP Version 4 (IPv4) and IP Version 6 (IPv6)
IPv4 Addressing
 An identifier used in the IP packet to identify the connection of each device 
 IPv4 address is a 32-bit number that uniquely and universally defines the 
connection of a host or a router to the Internet
 Unique: one address connection to the Internet. (e.g. If a device has two 
connections it has two IPv4 addresses)
 Universal: the addressing system must be accepted by any host that 
wants to be connected to the Internet

## s04
Address Space and Notation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 4
Address space of IPv4 is the set of addresses used by the protocol 
IPv4 uses 32-bit addresses, which means that the address space has 2
32
 
= 4,294,967,296 (more than four billion) addresses 
Notations:

## s05
Hierarchy in Addressing
 In any communication network that involves delivery, such as a telephone 
network or a postal network, the addressing system is hierarchical. 
 A 32-bit IPv4 address is also hierarchical but divided only into two parts:
 Prefix defines the network
 Suffix defines the node/host connection 
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer

## s06
Classful Addressing
 IPv4 address was designed with a fixed-length prefix
 The whole address space was divided into five classes (class A, B, C, D, and E)
 To accommodate both small and large networks, three fixed-length prefixes A, B, C 
with n = 8, n = 16, and n = 24
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer

## s07
Class Activity-Active Learning
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
According to the previous figure, which IPv4 address class uses the prefix “10” 
and has a first-byte range from 128 to 191?
A. Class A
B. Class B
C. Class C
D. Class D

## s08
Address Depletion
 Classful addressing is now outdated due to address depletion
 Addresses were not distributed properly among classes
 Class B addresses were designed for midsize organizations, but 
many of the addresses in this class also remained unused.
 Class E addresses were almost never used, wasting the whole class. 
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer

## s09
Classless Addressing
 With the growth of the Internet, a larger address space was needed 
as a long-term solution
 However, requires that the length of IP addresses also be increased, 
which means the format of the IP packets needs to be changed
 Solutions
 long-range solution devised IPv6 
 short-term solution devised to use the same IPv4 address space 
but to change the distribution of addresses to provide a fair 
share to each organization ➔ called classless addressing
 Network Address Translation (NAT)
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer

## s10
Slash Notation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
 The prefix length, n, is added to the 
address, separated by a slash. 
 The notation is informally referred to as 
slash notation and formally as classless 
interdomain routing (CIDR) strategy
• Control over address allocation
• Enabling networks of various sizes to 
be assigned the exact number of 
addresses they need. 
• This prevents wasted addresses and 
ensures efficient resource utilization.

## s11
Activity
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 11
Given 167.199.170.82/27
First address in this block?
Last address in this block?
Number of addresses in this block?

## s12
Address Mask
 Given an address 167.199.170.82 and associated mask in dotted-decimal 
notation as 255.255.255.224 
 The AND, OR, and NOT operations can be applied to individual bytes 
using calculators and applets at the book website.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 12
Number of addresses in the block: N = NOT (mask) + 1 = 0.0.0.31 + 1 = 32 addresses
First address: First = (address) AND (mask) = 167.199.170. 64
Last address: Last = (address) OR (NOT mask) = 167.199.170. 95

## s13
Network Address Importance
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 13
 Important because it is used in routing a packet to its destination network
b2.c2.d2.e2hos
t

## s14
How are Blocks Allocated?
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 14
The number of requested addresses, N, needs to be a power of 2. 
The reason is that N = 2
32−𝑛
 or n = 32 − 𝑙𝑜𝑔2N. 
The prefix length is calculated as n = 32 − 𝑙𝑜𝑔2 N. 
First address = prefix in decimal x N
 (first address is divisible by the number of allocated addresses) 
◼ Example
◼ An ISP has requested a block of 1000 addresses.
◼ Since 1000 is not a power of 2, 1024 addresses are granted.
◼ The prefix length is calculated as n = 32 − 𝑙𝑜𝑔2 1024 = 22 
◼ An available block 18.14.12.0/22 can be allocated to the ISP

## s15
Subnetting
 More levels can be created, e.g. IPv4 can have three levels 
 Network identifier
 Subnet identifier
 Connection of host identifier 
ICS343-Fundamentals of Computer Networks - Chap-9.1&2 - Transport Layer
9-1+2- 15

## s16
Example
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 16
An organization is granted a block of addresses 14.24.74.0/24
The organization needs to have 3 subblocks of addresses (subnets): 
one subblock of 10 addresses, 
one subblock of 60 addresses, and 
one subblock of 120 addresses. 
Design the subblocks.
Solution:
There are 2
32– 24 = 256 addresses in this block
First address is 14.24.74.0/24; last address is 14.24.74.255/24.
To satisfy requirement, we assign addresses to subblocks, starting
with the largest and ending with the smallest one.

## s17
Example (cont.)
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 17
Largest subblock requires 120 addresses, is not a power of 2. 
Allocate 128 addresses. 
Subnet mask for this subnet can be found as :
n1 = 32 − 𝑙𝑜𝑔2128 = 25. 
First address is 14.24.74.0/25; last address is 14.24.74.127/25.
Second largest subblock requires 60 addresses, is not a power of 2.
Allocate 64 addresses. 
Subnet mask for this subnet can be found as:
n2 = 32 − 𝑙𝑜𝑔264 = 26. 
First address is 14.24.74.128/26; last address is 14.24.74.191/26.

## s18
Example (cont.)
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 18
Smallest subblock requires 10 addresses, is not a power of 2. 
Allocate 16 addresses. 
Subnet mask for this subnet can be found as:
n3 = 32 - 𝑙𝑜𝑔216 = 28. 
First address is 14.24.74.192/28; last address is 14.24.74.207/28.
Adding all addresses in the subblocks= 208 addresses
The remaining 48 addresses are left in reserve. 
First address is 14.24.74.208. 
Last address is 14.24.74.255.

## s19
Example (cont.)
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 19

## s20
Address Aggregation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 20
The ISP combines these four blocks into one single block and advertises 
the larger block to the rest of the world. 
Any packet for this larger block should be sent to this ISP. 
It is the responsibility of the ISP to forward the packet to the 
appropriate organization.

## s21
Datagram Format
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 21
▪ Packets used by the IP are called datagrams.

## s22
Multiplexing and demultiplexing using the value of 
the protocol field
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 22
Note: protocol fields at the network layer play the same role as the port 
numbers at the transport layer

## s23
Class Activity-Active Learning
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 23
Protocol Value (in 
decimal) Meaning / Use
ICMP 1
IGMP 2
TCP 6
UDP 17
OSPF 89
Fill the meaning/use column of the following table: search and answer

## s24
Answer
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 24
Protocol Value (in 
decimal) Meaning / Use
ICMP 1
Internet Control Message Protocol – used for error messages and 
diagnostics (e.g., ping, traceroute).
IGMP 2
Internet Group Management Protocol – used for managing 
multicast group memberships.
TCP 6
Transmission Control Protocol – reliable, connection-oriented 
transport (e.g., web, email).
UDP 17 User Datagram Protocol – connectionless transport (e.g., DNS, 
streaming).
OSPF 89 Open Shortest Path First – routing protocol used by routers to 
exchange routing information.
Fill the meaning/use column of the following table:

## s25
Example 7.7
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 25
An IPv4 packet has arrived with the first 8 bits as (01000010)2
The receiver discards the packet. Why?
Solution
There is an error in this packet.
The 4 leftmost bits (0100)2
show the version, which is correct. =4
The next 4 bits (0010)2 =2 show an invalid header length (2 × 4 = 8)
HLEN = 2 → This means the header length is 2 × 32 bits = 64 bits = 8 bytes
but the minimum number of bytes in the header must be 20.
The packet has been corrupted in transmission.

## s26
Example 7.8
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 26
In an IPv4 packet, the value of HLEN is (1000)2
. How many 
bytes of options are being carried by this packet?
Solution
HLEN value is 8, ➔ total number of bytes in the header = 8 × 4 = 32 bytes.
First 20 bytes are base header and the next 12 bytes are the options.
Options can be used for network testing and debugging.

## s27
Example 7.9
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 27
In an IPv4 packet, the value of HLEN is 5, and the value of 
the total length field is (0028)16. How many bytes of data are 
being carried by this packet?
Solution
HLEN = 5 ➔ total number of bytes in the header = 5 × 4= 20 bytes
(no options).
Total length = (0028)16 = 40 bytes ➔ packet is carrying 40 - 20 = 20 bytes of data
28 in hexadecimal:
• Binary: 00101000
• Decimal: 40

## s28
Example 7.10
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 28
An IPv4 packet has arrived with the first few hexadecimal
digits as shown.
How many hops can this packet travel before being dropped?
The data belong to what upper-layer protocol?
Solution
To find the TTL field, we skip 8 bytes (16 hexadecimal digits).
TTL field is the ninth byte, which is (01)16.
This means the packet can travel only one hop.
The protocol field is the next byte (02)16, which means that the upper-layer
protocol is IGMP.

## s29
Example 7.11
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 29
Figure 7.15 shows an example of a checksum calculation for an IPv4 header without 
options. The header is divided into 16-bit sections. All the sections are added and the 
sum is complemented after wrapping the leftmost digit. The result is inserted in the 
checksum field.

## s30
Example of checksum calculation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 30
WrappedSum=Sum mod FFFF
Checksum=FFFF - WrappedSum
=1's complement of WrappedSum

## s31
Fragmentation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 31
▪ A datagram can travel through different networks. 
▪ Each router decapsulates the IP datagram from the frame it 
receives, processes it, and then encapsulates it in another frame. 
▪ The format and size of the received frame depend on the protocol 
used by the physical network through which the frame has just 
traveled. 
▪ The format and size of the sent frame depend on the protocol used 
by the physical network through which the frame is going to travel. 
▪ For example, if a router connects a LAN to a WAN, it receives a 
frame in the LAN format and sends a frame in the WAN format.

## s32
Maximum Transfer Unit
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 32
Each link-layer protocol has its own frame format. One of the features of each format is 
the maximum size of the payload that can be encapsulated in a frame, total size of the 
datagram must be less than the maximum size

## s33
Fragmentation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 33
3-bit Flags
 Leftmost is reserved (not used) 
 Middle bit = D Don’t fragment 
 (if D = 1 & pkt >MTU, discard pkt, send ICMP error)
 Rightmost = M More fragment 
 (if M =1, pkt is not last fragment, more fragment to come) 
Example

## s34
Detailed fragmentation example
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 34
It indicates the position of a 
fragment relative to the 
beginning of the original,
Offset=Starting byte
position/8
In F2=1400/8=175​

## s35
Security of IPv4 Datagrams
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 35
We give a brief idea about the security issues in IP protocol.
Packet Sniffing
An intruder may intercept an IP packet and make a copy of it. 
Packet Modification
The attacker intercepts the packet, changes its contents, and sends the new packet to 
the receiver.. 
IP Spoofing
An attacker can masquerade as somebody else and create an IP packet that carries 
the source address of another computer.

## s36
ICMPv4
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 36
IPv4 lacks 
• has no error-reporting or error-correcting mechanism. 
• lacks a mechanism for host and management queries. 
The Internet Control Message Protocol version 4 
(ICMPv4) has been designed to compensate for the above 
two deficiencies

## s37
ICMPv4 Messages 
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 37
ICMP messages are divided into two broad categories: 
• error-reporting messages: to report problems that a router or a 
host (destination) may encounter when it processes an IP packet 
• query messages: occur in pairs, help a host or a network manager 
get specific information from a router or another host, e.g. nodes 
can discover their neighbors. also, hosts can discover and learn about 
routers on their network and routers can help a node redirect its 
messages.
❑ In ICMP, checksum is calculated over the entire message (header 
and data).
❑ In IPv6, is there IP header checksum?

## s38
Debugging Tools 
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 38
▪ There are several tools that can be used in the Internet for 
debugging. 
▪ We can determine the viability of a host or router. 
▪ We can trace the route of a packet. 
▪ We introduce two tools that use ICMP for debugging: ping 
and traceroute.

## s39
Example 7.17: Ping
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 39
The following shows how we send a ping message to the auniversity.edu site.
$ ping auniversity.edu
PING auniversity.edu (152.181.8.3) 56 (84) bytes of data. ttl=62 time=1.91 ms
64 bytes from auniversity.edu (152.181.8.3): icmp_seq=0 ttl=62 time=2.04 ms
64 bytes from auniversity.edu (152.181.8.3): icmp_seq=1 ttl=62 time=1.90 ms
64 bytes from auniversity.edu (152.181.8.3): icmp_seq=2 ttl=62 time=1.90 ms
64 bytes from auniversity.edu (152.181.8.3): icmp_seq=3 ttl=62 time=1.97 ms
64 bytes from auniversity.edu (152.181.8.3): icmp_seq=4 ttl=62 time=1.93 ms
64 bytes from auniversity.edu (152.181.8.3): icmp_seq=5 ttl=62 time=2.00 ms
--- auniversity.edu statistics ---
6 packets transmitted, 6 received, 0% packet loss
rtt min/avg/max = 1.90/1.95/2.04 ms
The following shows how we send a ping message to the auniversity.edu site.

## s40
Traceroute or Tracert
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 40
The following shows how we send a ping message to the auniversity.edu site.
▪ traceroute program in UNIX or tracert in Windows can be used to trace the path of a packet 
from a source to the destination. 
▪ It can find the IP addresses of all the routers that are visited along the path. 
▪ The program is usually set to check for the maximum of 30 hops (routers) to be visited.

## s41
Forwarding of IP Packets
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 41
▪ What role IP addresses play in forwarding?
▪ Forwarding means placing the packet on its route to its 
destination. 
▪ Since the Internet today is made of a combination of links 
(networks), forwarding means delivering the packet to the 
next hop (which can be the final destination or an 
intermediate connecting device)

## s42
Forwarding Based on Destination Address
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 42
▪ This is a traditional approach, which is prevalent today. 
▪ Forwarding requires a host or a router to have a forwarding table. 
▪ When a host has a packet to send or when a router has received a 
packet to be forwarded, it looks at this table to find the next hop to 
deliver the packet to.

## s43
Example
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 43
Make a forwarding table for router R1

## s44
Answer
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 44
Network address/mask Next hop Interface
180.70.65.192/26 — m2
180.70.65.128/25 — m0
201.4.22.0/24 — m3
201.4.16.0/22 — m1
Default 180.70.65.200 m2

## s45
Example
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 45
Show the forwarding process if a packet arrives at R1 with the destination 
address 180.70.65.140.
Solution
The router performs the following steps:
The first mask (/26) is applied to the destination address. 
This gives 180.70.65.128, which does not match corresponding network address.
The second mask (/25) is applied to the destination address. 
This gives 180.70.65.128, which matches the corresponding network address. 
Next-hop address and interface number m0 are extracted for forwarding the packet.

## s46
Address Aggregation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 46
▪ When we use classful addressing, there is only one entry in the 
forwarding table for each site outside the organization. 
▪ The entry defines the site even if that site is subnetted. When a 
packet arrives at the router, the router checks the corresponding 
entry and forwards the packet accordingly. 
▪ When we use classless addressing, it is likely that the number of 
forwarding table entries will increase. 
▪ To alleviate the problem, the idea of address aggregation was 
designed.

## s47
Address Aggregation
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 47

## s48
Longest mask addressing
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 48

## s49
Class Activity –Active Learning - Think
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 49
▪ Which command is commonly used to discover the path that packets 
take from a source computer to a destination?
A. ping
B. traceroute / tracert
C. ipconfig
D. nslookup

## s50
Class Activity –Active Learning - Answer
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 50
Correct answer: B. 
traceroute / tracert
ping tests reachability and measures delay, while traceroute displays the 
routers along the path.

## s51
END of Chapter 7
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 51