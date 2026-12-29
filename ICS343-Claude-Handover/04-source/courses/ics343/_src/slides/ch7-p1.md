# ch7-p1 (261-Ch07-Network Layer-Data Transfer-Part 01.pdf, 25 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Network Layer: Data Transfer
Chapter 07 –Part 01
These slides are based on:
Chapter 7, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair

## s02
Outlines
 7.1 Services
 7.2 Packet Switching
 7.3 Performance
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 2

## s03
Network Layer? 
ICS343-Fundamentals of Computer Networks – Chap 7- Network Layer
9-1+2- 3
 Source host: network layer
encapsulates data received
from the transport layer in a
network layer packet
 Destination host: the network
layer decapsulates data from
the network layer and delivers
it to the transportlayer
 Router: ??
Communication at the network layer
receives a network-layer packet, 
examines its destination IP address, 
selects the next hop, and 
forwards the packet toward the 
destination network

## s04
Network Layer Services
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 4
Services provided at the network layer: 
• Packetizing
• Routing 
• Error Control
• Flow Control
• Congestion Control

## s05
Packetizing
 Encapsulating the payload in a network-layer packet at the source.
 Decapsulating the payload from the network-layer packet at the destination. 
 Carry a payload from the source to the destination without changing it or using it. 
 The network layer is doing the service of a carrier such as the postal office.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
Routing
 The network layer is responsible for routing a network-layer packet from its 
source to the destination. 
 If there are more than one route from the source to the destination, 
• The network layer is responsible for finding the best one among these 
possible routes. 
• The network layer needs to have some specific strategies for defining the 
best route.

## s06
Error Control
 Although error control can be implemented in the network layer, the designers of 
the network layer in the Internet ignored this issue for the data being carried by 
the network layer. Why?
 One reason is the fact that the packet in the network layer may be 
fragmented at each router, which makes error checking at this layer 
inefficient.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
Flow Control
 Flow control regulates the amount of data a source can send without 
overwhelming the receiver. 
 If the upper layer at the source computer produces data faster than the upper 
layer at the destination computer can consume it, the receiver will be 
overwhelmed with data.
 To control the flow of data, the receiver needs to send some feedback to the 
sender to inform the latter that it is overwhelmed with data.

## s07
Congestion Control
 Congestion in the network layer is a situation in which too many datagrams 
are present in an area of the Internet. 
 Congestion may occur if the number of datagrams sent by source 
computers is beyond the capacity of the network or routers.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
Congestion Collapse
 Network traffic increases. 
 Router queues become full. 
 Routers drop some datagrams. 
 Lost datagrams
 Duplicate packets increase network traffic.

## s08
PACKET SWITCHING
 Although in data communications switching techniques are 
divided into two broad categories: 
 circuit switching and 
 packet switching.
 Only packet switching is used at the network layer because 
the unit of data at this layer is a packet.
 A packet-switched network can use two different approaches 
to route the packets: 
 datagram approach - connectionless service and 
 virtual-circuit approach - connection-oriented service.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer

## s09
Datagram Approach: Connectionless Service
 When the Internet started, to make it simple, the network layer was 
designed to provide a connectionless service:
 Each packet is treated independently, with each packet having no 
relationship to any other packet.
 In this approach, the packets in a message may or may not travel the 
same path to their destination.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer

## s10
Virtual-Circuit Approach: Connection-Oriented Service
 There is a relationship between all packets belonging to a message.
 Before all datagrams in a message can be sent, a virtual connection 
should be set up to define the path for the datagrams. 
 After connection setup, the datagrams can all follow the same path. 
 In this type of service, not only must the packet contain the source and 
destination addresses, it must also contain a flow label, a virtual circuit 
identifier that defines the virtual path the packet should follow.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer

## s11
Class Activity (Active learning-Think)
 Q1: Complete the table using the specified features.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 11
Feature Datagram Approach Virtual-Circuit Approach
Service
Connection setup
Route
Packet order
Failure handling
 Q2: Which approach is more suitable for a live video call, and which is more suitable 
for sending independent web packets? Explain why?
 Answer: ??

## s12
Class Activity (Active learning-Think)
 Q1: Complete the table using the specified features.
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 12
Feature Datagram Approach Virtual-Circuit Approach
Service Connectionless Connection-oriented
Connection setup Not required Required
Route May differ for each packet Same route for all packets
Packet order May be different Usually maintained
Failure handling Packets may use another 
route
Circuit may need to be re￾established
 Q2: Which approach is more suitable for a live video call, and which is more suitable 
for sending independent web packets? Explain why.?
 Answer: A virtual circuit is suitable for a live video call because a consistent route 
helps maintain order and timing. Datagram service is suitable for independent 
web packets because it is flexible and can adapt to network changes.

## s13
PERFORMANCE
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 13
 The upper-layer protocols that use the service of the network layer expect to 
receive an ideal service, but the network layer is not perfect. 
 The performance of a network can be measured in terms of :
 delay, throughput, and packet loss. 
 Congestion control is an issue that can improve the performance.

## s14
Delay
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 14
The delays in a network can be divided into four types:
▪ Transmission delay
▪ Propagation delay
▪ Processing delay
▪ Queuing delay

## s15
Transmission Delay
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 15
▪ A source host or a router cannot send a packet immediately. 
▪ A sender needs to put the bits in a packet on the line one by one.
▪ If the first bit of the packet is put on the line at time t1 and the last 
bit is put on the line at time t2, the transmission delay of the packet 
is (t2 − t1). 
Note: The transmission delay is longer for a longer packet and shorter if 
the sender can transmit faster. 
Example: A LAN with a transmission rate of 100 million bits per second 
and a packet of 10,000 bits, it takes (10,000)/(100,000,000) or 100 
microseconds for all bits of the packet to be put on the line.

## s16
Propagation Delay
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 16
Propagation delay is the time it takes for a bit to travel from point A to 
point B in the transmission media. 
The propagation delay depends on:
the propagation speed of the media, and
it also depends on the distance of the link
Example: if the distance of a cable link in a point-to-point WAN is 2000 
meters and the propagation speed of the bits in the cable is 2×108
meters/second, then the propagation delay is 10 microseconds.

## s17
Processing Delay
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 17
The time required for a router or a destination host to: 
▪ receive a packet from its input port, 
▪ remove the header, 
▪ perform an error detection procedure, and 
▪ deliver the packet to the output port (in the case of a router) or deliver the packet to 
the upper-layer protocol (in the case of the destination host). 
May be different for each packet, but normally is calculated as an average.

## s18
Queuing Delay
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 18
▪ Queuing delay can normally happen in a router. 
▪ A router has an input queue connected to each of its input ports to 
store packets waiting to be processed; 
▪ Also has an output queue connected to each of its output ports to 
store packets waiting to be transmitted. 
▪ The queuing delay for a packet in a router is measured as the time a 
packet waits in the input queue and output queue of a router. 
▪ We can compare the situation with a busy airport. 
▪ Some planes may need to wait to get the landing band (input 
delay); some planes may need to wait to get the departure band 
(output delay).

## s19
Total Delay
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 19
Assuming equal delays for the sender, routers, and receiver, the total 
delay (source-to-destination delay) a packet encounters can be 
calculated if we know the number of routers, n, in the whole path.
Note that if we have n routers, we have (n + 1) links.
Therefore, we have 
(n + 1) transmission delays related to n routers and the source, 
(n + 1) propagation delays related to (n + 1) links, 
(n + 1) processing delays related to n routers and the destination, 
only n queuing delays related to n routers.

## s20
Throughput
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 20
▪ Throughput at any point in a network is defined as the number of 
bits passing through the point in a second, which is actually the 
transmission rate of data at that point. 
▪ In a path from source to destination, a packet may pass through 
several links (networks), each with a different transmission rate. 
▪ How, then, can we determine the throughput of the whole path?
The average throughput is determined by the bottleneck,

## s21
A Path through the Internet Backbone
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 21
The Internet backbone has a very high transmission rate, in the range of gigabits 
per second (Gbps)
This means that the throughput is normally defined as the minimum transmission 
rate of the two access links that connect the source and destination to the 
backbone.
Example:
if a server connects to the Internet via a Fast Ethernet LAN with a data rate 
of 100 Mbps, but a user who wants to download a file connects to the 
Internet via a dial-up telephone line with a data rate of 40 kbps, the 
throughput is 40 kbps. 
The bottleneck is definitely the dial-up line.

## s22
Packet Loss
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 22
▪ Another issue that severely affects the performance of 
communication is the number of packets lost during transmission. 
▪ When a router receives a packet while processing another packet, 
the received packet needs to be stored in the input buffer 
waiting for its turn. 
▪ A router, however, has an input buffer with a limited size. 
▪ A time may come when the buffer is full and the next packet 
needs to be dropped. 
▪ The effect of packet loss on the Internet network layer is that the 
packet needs to be resent, which in turn may create overflow and 
cause more packet loss.

## s23
Class Activity –Active Learning - Think
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 23
▪ A point-to-point WAN cable link is 5,000 meters long. The 
propagation speed of signals in the cable is 2×10^8 
meters/second. Calculate the propagation delay?
▪ Answer ??

## s24
Class Activity –Active Learning - Think
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 24
▪ A point-to-point WAN cable link is 5,000 meters long. The 
propagation speed of signals in the cable is 2×10^8 
meters/second. Calculate the propagation delay?

## s25
END of Chapter 7 Part 01
ICS343-Fundamentals of Computer Networks - Chap-7- Network Layer
9-1+2- 25