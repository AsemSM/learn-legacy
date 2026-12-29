# ch4 (261-Ch04-LANs.pdf, 24 pages)

## s01
Local Area Networks
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair
These slides are based on:
Chapter 3, 4, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks

## s02
Outline
 Introduction to LANs
 Ethernet LAN Technologies (IEEE 802 Model)
 Ethernet Frame
 MAC Address & ARP
 Categories of Traditional Ethernet & Cabling
 Categories of Fast Ethernet & Cabling
 Categories of Gigabit Ethernet & Cabling
 Bus Topology and Ethernet Frame Length 
 Bridged and Switched LANs 
ICS 343 Chapter 3 Module 4
2

## s03
Introduction 
 LAN is a computer network that is designed for 
a limited geographic area such as a building or 
a campus.
 But today most LANs are connected to a WAN 
or the Internet
 LAN topologies: bus, ring, star, hybrid
 In the 1980s and 1990s several different types 
of wired LANs were used
 LAN technologies: 
 IBM Token Ring
 Token Bus: like Token Ring but on a bus
 Fiber Distributed Data Interface (FDDI):
 now mostly replaced by Gigabit Ethernet
 Asynchronous Transfer Mode (ATM) 
 Ethernet: Dominant LAN technology- Speed: 10 Mbps
 Fast Ethernet: 100 Mbps
 Gigabit Ethernet: 1 Gbps
 10-Gigabit Ethernet
 Wireless (WiFi ) LAN (WLAN)
ICS 343 Chapter 4
10.3.5-3

## s04
IEEE 802 Standard for LANs
ICS 343 Chapter 4
10.3.5-4
• LAN specifications are defined only in 
physical layer and data link layer (LLC and 
MAC sublayers) --- IEEE Proj 802 (started in 
1985 by IEEE Computer Society)
• Each station on Ethernet network has its 
own network interface card (NIC)

## s05
Ethernet Evolution
 Original Ethernet was developed in 1970s at Xerox’s Palo Alto Research Center 
(PARC) by Robert Metcalfe and David Boggs. 
 Commercialized in 1980s and has gone thro several generations to upgrade 
data rates 
 Compatible to earlier versions: Use same 48 bits address, same frame format, 
same min and max frame lengths (64bytes and 1518bytes), support auto￾negotiation, same LLC 
ICS 343 Chapter 4
10.3.5-5
(1980s) (1995) (1999) (2002)
40Gbps
100Gbps
(2010 -
present)
200Gbps
400Gbps

## s06
Standard Ethernet
 Original Ethernet technology with the data rate of 10 Mbps
 Connectionless and Unreliable Service
 Connectionless, unreliable similar to IP and UDP 
 Uses CRC-32 for error detection 
 Uses CSMA/CD with 1-persistent MAC strategy 
 Ethernet Frame Format: contains seven fields
ICS 343 Chapter 4
10.3.5-6
Ethernet frame is a variable-length frame
Type defines the type of encapsulated data (e.g. IP, ARP, OSPF)

## s07
Link Addressing 
ICS 343 Chapter 4
10.3.5-7
Each frame carries the
same datagram with the same source and 
destination addresses (N1 and N8),
but the link-layer addresses of the frame change from link to link

## s08
Ethernet Address
 Addressing
 The NIC fits inside the station and provides the station with a link-layer 
address composed of 6 bytes (48 bits), normally written in hexadecimal 
notation, with a colon between the bytes, e.g. 
 Transmission of Address Bits
 The way addresses are sent online is different from the way they are 
written in hexadecimal notation: 
 Transmission is left to right, byte by byte; however, for each byte, it is 
sent right to left, bit by bit
 Example: How the address 47:20:1B:2E:08:EE is sent out online. 
ICS 343 Chapter 4
10.3.5-8
Hexadecimal 47 20 1B 2E 08 EE
Binary 01000111 00100000 00011011 00101110 00001000 11101110
Transmitted ← 11100010 00000100 11011000 01110100 00010000 01110111
4A:30:10:21:10:1A

## s09
Unicast, Multicast, Broadcast Addresses
ICS 343 Chapter 4
10.3.5-9
 Source address is always unicast
 Destination address can be unicast, multicast or broadcast
A broadcast destination address is forty-eight 1s
Unicast is distinguished from multicast using LSB in Byte 1
i.e. second hexadecimal digit 
from the left is either even 
(unicast) or odd (multicast)
FF:FF:FF:FF:FF:FF

## s10
Address Resolution Protocol (ARP)
ICS 343 Chapter 4
10.3.5-10
find the link-layer address of another host or router in its network

## s11
◼ Manchester Encoding
 Encoding is a serial data signaling system for line code in which each data bit is 
either low then high, or high then low, for equal time
 Manchester encoding is self-clocked encoding used in classic Ethernet (IEEE 802.3) 
 Differential Manchester encoding is used in Token Ring (IEEE 802.5)
ICS 343 Chapter 4
10.3.5-11
Always has a 
transition at the 
middle of each bit
or vice-versa depending on the convention
Differential Manchester always features a transition at the beginning a bit to 
indicate 0 and no transition to indicate 1.

## s12
Standard Ethernet Implementations
ICS 343 Chapter 4
10.3.5-12

## s13
10Base5 & 10Base2 Implementations
ICS 343 Chapter 4
10.3.5-13

## s14
10Base-T & 10Base-F Implementations
ICS 343 Chapter 4
10.3.5-14

## s15
Standard Ethernet Efficiency 
ICS 343 Chapter 4
10.3.5-15
 Example
In the Standard Ethernet with the transmission rate of 10 Mbps, we assume 
that the length of the medium is 2500 m and the size of the frame is 512 
bits. The propagation speed of a signal in a cable is normally 2 × 108 m/s.
 Ans. 
a = number of frames that can fit on the medium 
= (propagation delay)/(transmission delay)
1 Mbps=106 bps
10 Mbps=10× 106 bps

## s16
Fast Ethernet Implementations & Cabling
ICS 343 Chapter 4
10.3.5-16
1990s
Kept MAC unchanged
Changes in physical layer 
And reduced network size

## s17
Encoding for fast Ethernet
ICS 343 Chapter 4
10.3.5-17
Cat 5 UTP) is an Ethernet 
cable standard widely used 
for wired networking
MLT-3 (Multi-Level 
Transmission - 3) and 4B/5B 
Encoding
These are two key line 
coding techniques used in 
networking to improve 
signal integrity and efficiency
NRZ-I Non-Return to Zero Inverted is 
a line coding technique used 
in digital communication, 
where a bit transition 
(voltage change) represents a 
binary "1", and no transition 
represents a "0".

## s18
Gigabit Ethernet Implementations
ICS 343 Chapter 4
10.3.5-18
Standard IEEE 802.3z
upgrade the data rate to 1 Gbps, 
keep same address length, 
 frame format, 
 max and min frame length
Changed MAC 
Two modes: half-duplex (ignored)
 full-duplex (mostly used)
Complicated phy
Later 10G Ethernet
 (802.3ae standard)

## s19
Bus Topology & Ethernet Frame Length
 To provide fairness and correct operation of CSMA/CD, Ethernet imposed 
restriction on max and min frame length 
 Min = 64 bytes and max = 1518 bytes (without preamble and SFD); i.e. 
the min payload = 46 bytes and max payload = 1500 bytes
ICS 343 Chapter 4
10.3.5-19

## s20
Bridged Ethernet
ICS 343 Chapter 4
10.3.5-20
◼ Benefits of bridging: 
◼ Separating collision domains 
◼ Raising the bandwidth

## s21
Collision Domains
ICS 343 Chapter 4
10.3.5-21
the collision domain 
becomes much 
smaller and the 
probability of 
collision is reduced

## s22
Switched Ethernet
ICS 343 Chapter 4
10.3.5-22
A layer 2 switch (L2 switch) is an N-port bridge with additional 
sophistication that allows faster handling of packets

## s23
Full-Duplex Switched Ethernet
ICS 343 Chapter 4
10.3.5-23
◼ Uses two links: one to transmit and one to receive
◼ Doubles the bandwidth from 10 to 20Mbps
◼ No need for CSMA/CD: each station is connected to the switch via two separate links

## s24
Common LAN Topologies
ICS 343 Chapter 4
10.3.5-24