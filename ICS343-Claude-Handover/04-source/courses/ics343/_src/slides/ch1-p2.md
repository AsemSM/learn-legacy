# ch1-p2 (261-02_Ch01.pdf, 17 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Network Models
These slides are based on:
Chapter 1, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & I Putu Raharja

## s02
Objectives
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.2
❑ Explain protocol layering and governing principles
❑ Describe the duties of the five layers of the TCP/IP 
protocol suite (stack)
❑ Compare the OSI model with TCP/IP and explain 
why OSI did not prevail

## s03
Example 1: A Single-Layer Protocol
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.3

## s04
Example 2: Multi-Layer Protocol
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.4
❑ Each layer must be able to perform two opposite tasks (one for each direction)
❑ The two objects under a given layer must be identical on both devices – peer entities 
❑ A logical connection is an imaginary, direct connection between a layer and its peer

## s05
Why Layered Architecture?
 Communication is 
divided into 
manageable 
components talking to 
each others. Why?
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.5
Reduced complexity
Independent development
Reusability
Standardization & Interoperability
Modularity
Easier troubleshooting

## s06
TCP/IP Protocol Suite
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.6
Provides services to the user; process-to-process
End-to-end delivery between processes (segment / datagram)
Host-to-host delivery; routers choose the route
Moves a datagram across one link as a frame
Carries individual bits across the link
Note: The combination of Data link + Physical is sometimes known as Network Access Layer

## s07
Communication from Host A to Host B
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.7

## s08
Identical Objects in TCP/IP Protocol Suite
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.8

## s09
Bits
Encapsulation & Decapsulation
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.9
Encapsulation — sender Decapsulation — receiver
Application Data (message) Message
Transport H4 Data Segment / user datagram
Network H3 H4 Data Datagram
Data link H2 H3 H4 Data T2 Frame
Physical 0 1 0 0 1 1 1 0 1 0 1 1 0 0 1 0 1 1 0
Encapsulation: at the sender, each layer wraps 
the unit from above in its own header (data-link 
also adds a trailer).
Decapsulation: at the receiver, each layer removes 
its own header/trailer and passes the rest up.

## s10
Open System Interconnection (OSI) Model
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.10
OSI was introduced when TCP/IP was already fully deployed. However, it was not deployed. Why?

## s11
Internet Protocols in Different Layers
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.11
TCP/IP and OSI models

## s12
Process-to-process delivery
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.12
Reliable process-to-process delivery of a message

## s13
Source-to-destination delivery
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.13

## s14
PDU & Address in TCP/IP Protocol Suite
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.14
PDU Layer Address

## s15
Two Addresses: Who's Next, and Where To
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.15
❑ Link addresses (physical addresses) are changed every time frame moves from one link to another.
❑ Network addresses (IP addresses/Logical addresses) are fix.

## s16
Multiplexing and Demultiplexing
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.16

## s17
The end
Important to do at home : 
 Read chapter 1 of the textbook
ICS343-Fundamentals of Computer Networks - Chap-1 - Introduction
1.17