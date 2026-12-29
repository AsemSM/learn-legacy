# Chapter 1 · Introduction

## 1.8.2 Questions

### Q1-1

Identify the five components of a data communications system.

### Q1-2

What are the three criteria necessary for an effective and efficient network?

### Q1-3

What are the advantages of a multipoint connection over a point-to-point connection?

### Q1-4

What are the two types of line configuration?

### Q1-5

Categorize the four basic topologies in terms of line configuration.

### Q1-6

What is the difference between half-duplex and full-duplex transmission modes?

### Q1-7

Name the four basic network topologies, and cite an advantage of each type.

### Q1-8

For n devices in a network, what is the number of cable links required for a mesh, ring, bus, and star topology?

### Q1-9

What are some of the factors that determine whether a communications system is a LAN or WAN?

### Q1-10

What is an internet? What is the Internet?

### Q1-11

Why are protocols needed?

### Q1-12

In a LAN with a link-layer switch (Figure 1.8b), host 1 wants to send a message to host 3. Because communication is through the link-layer switch, does the switch need to have an address? Explain.

![Figure 1.8](figures/figure-1.8.png)

### Q1-13

How many point-to-point WANs are needed to connect n LANs if each LAN should be able to directly communicate with any other LAN?

### Q1-14

When a resident uses a dial-up or DLS service to connect to the Internet, what is the role of the telephone company?

### Q1-15

What is the first principle we discussed in this chapter for protocol layering that needs to be followed to make the communication bidirectional?

### Q1-16

Which layers of the TCP/IP protocol suite are involved in a link-layer switch?

### Q1-17

A router connects three links (networks). How many of each of the following layers can the router be involved with?

- **a.** physical layer
- **b.** data-link layer
- **c.** network layer

### Q1-18

In the TCP/IP protocol suite, what are the identical objects at the sender and the receiver sites when we think about the logical connection at the application layer?

### Q1-19

A host communicates with another host using the TCP/IP protocol suite. What is the unit of data sent or received at each of the following layers?

- **a.** application layer
- **b.** network layer
- **c.** data-link layer

### Q1-20

Which of the following data units is encapsulated in a frame?

- **a.** a user datagram
- **b.** a datagram
- **c.** a segment

### Q1-21

Which of the following data units has an application-layer message plus the header from layer 4?

- **a.** a frame
- **b.** a user datagram
- **c.** a bit

### Q1-22

List some application-layer protocols mentioned in this chapter.

### Q1-23

If a port number is 16 bits (2 bytes), what is the minimum header size at the transport layer of the TCP/IP protocol suite?

### Q1-24

What are the types of addresses (identifiers) used in each of the following layers?

- **a.** application layer
- **b.** network layer
- **c.** data-link layer

### Q1-25

Assume we want to connect two isolated hosts together to let each host communicate with the other. Do we need a link-layer switch between the two? Explain.

### Q1-26

If there is a single path between the source host and the destination host, do we need a router between the two hosts?

## 1.8.3 Problems

### P1-1

What is the maximum number of characters or symbols that can be represented by Unicode?

### P1-2

A color image uses 16 bits to represent a pixel. What is the maximum number of different colors that can be represented?

### P1-3

Assume six devices are arranged in a mesh topology. How many cables are needed? How many ports are needed for each device?

### P1-4

For each of the following four networks, discuss the consequences if a connection fails.

- **a.** Five devices arranged in a mesh topology
- **b.** Five devices arranged in a star topology (not counting the hub)
- **c.** Five devices arranged in a bus topology
- **d.** Five devices arranged in a ring topology

### P1-5

In the ring topology in Figure 1.7, what happens if one of the stations is unplugged?

![Figure 1.7](figures/figure-1.7.png)

### P1-6

In the bus topology in Figure 1.6, what happens if one of the stations is unplugged?

![Figure 1.6](figures/figure-1.6.png)

### P1-7

When a party makes a local telephone call to another party, is this a point-to-point or multipoint connection? Explain your answer.

### P1-8

Compare the telephone network and the Internet. What are the similarities? What are the differences?

### P1-9

Answer the following questions about Figure 1.15 when the communication is from Maria to Ann:

- **a.** What is the service provided by layer 2 to layer 3 at Maria’s site?
- **b.** What is the service provided by layer 2 to layer 3 at Ann’s site?

![Figure 1.15](figures/figure-1.15.png)

### P1-10

Assume that the number of hosts connected to the Internet at year 2010 is 500 million. If the number of hosts increases only 20 percent per year, what is the number of hosts in year 2020?

### P1-11

Assume a system uses five protocol layers. If the application program creates a message of 100 bytes and each layer (including the fifth and the first) adds a header of 10 bytes to the data unit, what is the efficiency (the ratio of application-layer bytes to the number of bytes transmitted) of the system?

### P1-12

Match the following to one or more layers of the TCP/IP protocol suite:

- **a.** route determination
- **b.** connection to transmission media
- **c.** providing services for the end user

### P1-13

Match the following to one or more layers of the TCP/IP protocol suite:

- **a.** creating user datagrams
- **b.** responsibility for handling frames between adjacent nodes

### P1-14

Assume that a private internet requires that the messages at the application layer be encrypted and decrypted for security purposes. If we need to add some information about the encryption/decryption process (such as the algorithms used in the process), does it mean that we are adding one layer to the TCP/IP protocol suite? Redraw the TCP/IP layers (Figure 1.17b) if you think so.

> **Source note.** The PDF labels the included diagram Figure 1.17 without a part letter.

![Figure 1.17](figures/figure-1.17.png)

### P1-15

Protocol layering can be found in many aspects of our lives such as air travelling. Imagine you make a round trip to spend some time on vacation at a resort. You need to go through some processes at your city airport before flying. You also need to go through some processes when you arrive at the resort airport. Show the protocol layering for the round trip using some layers such as baggage checking/claiming, boarding/unboarding, takeoff/landing.

### P1-16

The presentation of data is becoming more and more important in today’s Internet. Some people argue that the TCP/IP protocol suite needs to add a new layer to take care of the presentation of data (see Appendix C). If this new layer is added in the future, where should its position be in the suite? Redraw Figure 1.17 to include this layer.

![Figure 1.17](figures/figure-1.17.png)
