# Chapter 3 · Data-Link Layer

## 3.6.2 Questions

### Q3-1

Distinguish between communication at the physical layer and communication at the data-link layer.

### Q3-2

Distinguish between a point-to-point link and a broadcast link.

### Q3-3

Explain why flags are needed when we use variable-size frames.

### Q3-4

Explain why we cannot bit-stuff in character-oriented framing to change a flag byte appearing in the text.

### Q3-5

How does a single-bit error differ from a burst error?

### Q3-6

What is the definition of a linear block code?

### Q3-7

In a block code, a dataword is 20 bits and the corresponding codeword is 25 bits. What are the values of k, r, and n according to the definitions in the text? How many redundant bits are added to each dataword?

### Q3-8

In a codeword, we add two redundant bits to each 8-bit data word. Find the following:

- **a.** number of valid codewords
- **b.** number of invalid codewords

### Q3-9

What is the minimum Hamming distance?

### Q3-10

If we want to be able to detect 2-bit errors, what should be the minimum Hamming distance?

### Q3-11

A category of error-detecting (and correcting) code, called the Hamming code, is a code in which d<sub>min</sub> = 3. This code can detect up to two errors (or correct one single error). In this code, the values of n, k, and r are related as: n = 2<sup>r</sup> − 1 and k = n − r. Find the number of bits in the dataword and the codewords if r is 3.

### Q3-12

In CRC, if the dataword is 5 bits and the codeword is 8 bits, how many 0s need to be added to the dataword to make the dividend? What is the size of the remainder? What is the size of the divisor?

### Q3-13

In CRC, which of the following generators (divisors) guarantees the detection of a single bit error?

- **a.** 101
- **b.** 100
- **c.** 1

### Q3-14

In CRC, which of the following generators (divisors) guarantees the detection of an odd number of errors?

- **a.** 10111
- **b.** 101101
- **c.** 111

### Q3-15

In CRC, we have chosen the generator 1100101. What is the probability of detecting a burst error of each of the following lengths?

- **a.** 5
- **b.** 7
- **c.** 10

### Q3-16

Assume we are sending data items of 16-bit length. If two data items are swapped during transmission, can the traditional checksum detect this error? Explain.

### Q3-17

Can the value of a traditional checksum be all 0s (in binary)? Defend your answer.

### Q3-18

Explain why there is only one address field (instead of two) in an HDLC frame.

### Q3-19

Which of the following is a random-access protocol?

- **a.** CSMA/CD
- **b.** Polling
- **c.** TDMA

### Q3-20

Stations in a pure Aloha network send frames of size 1000 bits at the rate of 1 Mbps. What is the vulnerable time for this network?

### Q3-21

In a pure Aloha network with G = 1/2, how is the throughput affected in each of the following cases?

- **a.** G is increased to 1.
- **b.** G is decreased to 1/4.

### Q3-22

Assume the propagation delay in a broadcast network is 5 μs and the frame transmission time is 10 μs.

- **a.** How long does it take for the first bit to reach the destination?
- **b.** How long does it take for the last bit to reach the destination after the first bit has arrived?
- **c.** How long is the network involved with this frame (vulnerable to collision)?

### Q3-23

Assume the propagation delay in a broadcast network is 3 μs and the frame transmission time is 5 μs. Can the collision be detected no matter where it occurs?

### Q3-24

Can two hosts in two different networks have the same link-layer address?

### Q3-25

Explain why collision is an issue in random-access protocols but not in controlled access or channelizing protocols.

## 3.6.3 Problems

### P3-1

Byte-stuff the following frame payload in which E is the escape byte, F is the flag byte, and D is a data byte other than an escape or a flag character.

```text
D  E  D  D  F  D  D  E  E  D  F  D
```

### P3-2

Bit-stuff the following frame payload:

```text
0001111111001111101000111111111110000111
```

### P3-3

What is the maximum effect of a 2-ms burst of noise on data transmitted at the following rates?

- **a.** 1500 bps
- **b.** 12 kbps
- **c.** 100 kbps
- **d.** 100 Mbps

### P3-4

Exclusive-OR (XOR) is one of the most used operations in the calculation of codewords. Apply the exclusive-OR operation on the following pair of patterns. Interpret the results.

- **a.** (10001) ⊕ (10001)
- **b.** (11100) ⊕ (00000)
- **c.** (10011) ⊕ (11111)

### P3-5

Prove that the code represented by the following codewords is not linear. You need to find only one case that violates the linearity.

```text
{(00000), (01011), (10111), (11111)}
```

### P3-6

What is the Hamming distance for each of the following codewords?

- **a.** d (10000, 00000)
- **b.** d (10101, 10000)
- **c.** d (00000, 11111)
- **d.** d (00000, 00000)

### P3-7

Although it can be formally proved that the code in Table 3.3 is both linear and cyclic, use only two tests to partially prove the fact:

- **a.** Test the cyclic property on codeword 0101100.
- **b.** Test the linear property on codewords 0010110 and 1111111.

![Table 3.3](figures/table-3.3.png)

### P3-8

Referring to the CRC-8 in Table 3.4, answer the following questions:

- **a.** Does it detect a single error? Defend your answer.
- **b.** Does it detect a burst error of size 6? Defend your answer.
- **c.** What is the probability of detecting a burst error of size 9?
- **d.** What is the probability of detecting a burst error of size 15?

![Table 3.4](figures/table-3.4.png)

### P3-9

Assuming even parity, find the parity bit for each of the following data units.

- **a.** 1001011
- **b.** 0001100
- **c.** 1000000
- **d.** 1110111

### P3-10

Given the dataword 101001111 and the divisor 10111, show the generation of the CRC codeword at the sender site (using binary division).

### P3-11

To formulate the performance of a multiple-access network, we need a mathematical model. When the number of stations in a network is very large, the Poisson distribution, p[x] = (e<sup>−λ</sup> × λ<sup>x</sup>)/(x!), is used. In this formula, p[x] is the probability of generating x number of frames in a period of time and λ is the average number of generated frames during the same period of time. Using the Poisson distribution:

- **a.** Find the probability that a pure Aloha network generates x number of frames during the vulnerable time. Note that the vulnerable time for this network is 2 times the frame transmission time (T<sub>fr</sub>).
- **b.** Find the probability that a slotted Aloha network generates x number of frames during the vulnerable time. Note that the vulnerable time for this network is equal to the frame transmission time (T<sub>fr</sub>).

### P3-12

A multiple-access network with a large number of stations can be analyzed using the Poisson distribution. When there is a limited number of stations in a network, we need to use another approach for this analysis. In a network with N stations, we assume that each station has a frame to send during the frame transmission time (T<sub>fr</sub>) with probability p. In such a network, a station is successful in sending its frame if the station has a frame to send during the vulnerable time and no other station has a frame to send during this period of time.

- **a.** Find the probability that a station in a pure Aloha network can successfully send a frame during the vulnerable time.
- **b.** Find the probability that a station in a slotted Aloha network can successfully send a frame during the vulnerable time.

### P3-13

There are only three active stations in a slotted Aloha network: A, B, and C. Each station generates a frame in a time slot with the corresponding probabilities p<sub>A</sub> = 0.2, p<sub>B</sub> = 0.3, and p<sub>C</sub> = 0.4, respectively.

- **a.** What is the throughput of each station?
- **b.** What is the throughput of the network?

### P3-14

There are only three active stations in a slotted Aloha network: A, B, and C. Each station generates a frame in a time slot with the corresponding probabilities p<sub>A</sub> = 0.2, p<sub>B</sub> = 0.3, and p<sub>C</sub> = 0.4, respectively.

- **a.** What is the probability that any station can send a frame in the first slot?
- **b.** What is the probability that station A can successfully send a frame for the first time in the second slot?
- **c.** What is the probability that station C can successfully send a frame for the first time in the third slot?

### P3-15

A slotted Aloha network is working with maximum throughput.

- **a.** What is the probability that a slot is empty?
- **b.** How many slots, n, on average, should pass before getting an empty slot?

### P3-16

One of the useful parameters in a LAN is the number of bits that can fit in 1 meter of the medium (n<sub>b/m</sub>). Find the value of n<sub>b/m</sub> if the data rate is 100 Mbps and the medium propagation speed is 2 ×10<sup>8</sup> m/s.

### P3-17

Another useful parameter in a LAN is the bit length of the medium (L<sub>b</sub>), which defines the number of bits that the medium can hold at any time. Find the bit length of a LAN if the data rate is 100 Mbps and the medium length in meters (L<sub>m</sub>) for a communication between two stations is 200 m. Assume the propagation speed in the medium is 2 ×10<sup>8</sup> m/s.

### P3-18

We have defined the parameter a as the number of frames that can fit the medium between two stations as a = (T<sub>p</sub>)/(T<sub>fr</sub>). Another way to define this parameter is a = L<sub>b</sub>/F<sub>b</sub>, in which L<sub>b</sub> is the bit length of the medium and F<sub>b</sub> is the frame length of the medium. Show that the two definitions are equivalent.

### P3-19

In a bus CSMD network with a data rate of 10 Mbps, a collision occurs 20 μs after the first bit of the frame leaves the sending station. What should the length of the frame be so that the sender can detect the collision?

### P3-20

Assume that there are only two stations, A and B, in a bus CSMA/CD network. The distance between the two stations is 2000 m and the propagation speed is 2 × 10<sup>8</sup> m/s. If station A starts transmitting at time t<sub>1</sub>:

- **a.** Does the protocol allow station B to start transmitting at time t<sub>1</sub> + 8 μs? If the answer is yes, what will happen?
- **b.** Does the protocol allow station B to start transmitting at time t<sub>1</sub> + 11 μs? If the answer is yes, what will happen?

### P3-21

There are only two stations, A and B, in a bus 1-persistence CSMA/CD network with T<sub>p</sub> = 25.6 μs and T<sub>fr</sub> = 51.2 μs. Station A has a frame to send to station B. The frame is unsuccessful 2 times and succeeds on the third try. Draw a time-line diagram for this problem. Assume that the R is 1 and 2, respectively, and ignore the time for sending a jamming signal.

### P3-22

To understand why we need to have a minimum frame size T<sub>fr</sub> = 2 × T<sub>p</sub> in a CDMA/CD network, assume we have a bus network with only two stations, A and B, in which T<sub>fr</sub> = 40 μs and T<sub>p</sub> = 25 μs. Station A starts sending a frame at time t = 0.0 μs, and station B starts sending a frame at t = 23.0 μs. Answer the following questions:

- **a.** Do frames collide?
- **b.** If the answer to part a is yes, does station A detect collision?
- **c.** If the answer to part a is yes, does station B detect collision?

### P3-23

In a bus 1-persistence CSMA/CD with T<sub>p</sub> = 50 μs and T<sub>fr</sub> = 120 μs, there are two stations A and B. Both stations start sending frames to each other at the same time. Because the frames collide, each station tries to retransmit. Station A comes out with R = 0 and station B with R = 1. Ignore any other delay including the delay for sending jamming signals. Do the frames collide again? Draw a time-line diagram to prove your claim. Does the generation of a random number help avoid collision in this case?

### P3-24

We have a pure ALOHA network with a data rate of 10 Mbps. What is the maximum number of 1000-bit frames that can be successfully sent by this network?

### P3-25

In a CDMA/CD network with a data rate of 10 Mbps, the minimum frame size is found to be 512 bits for the correct operation of the collision detection process. What should the minimum frame size be if we keep the size of the network constant, but we increase the data rate to each of the following?

- **a.** 100 Mbps
- **b.** 1 Gbps
- **c.** 10 Gbps
