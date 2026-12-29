---
id: ch3:fix-it-without-asking-again
type: teach
order: 73
label: Forward error correction
title: Fix it without asking again
remember: "With FEC the receiver corrects errors itself, so nothing is resent. It pays off on links with long delays and in real-time multimedia, where a resent copy would arrive too late."
---
So far the receiver only threw bad data away: parity, 2D parity, CRC and the checksum all detect. Something must then send the frame again, a **retransmission**, which costs a round trip: the time for the receiver's request to reach the sender plus the time for the new copy to come back. <mark>**Forward error correction (FEC)** lets the receiver **correct errors without asking for a retransmission**.</mark> The encoder still turns k-bit datawords into n-bit codewords, but the receiver's checker now **corrects** a damaged codeword instead of just discarding it.

When is that worth the extra redundancy? On links with **long delays but enough bandwidth**, where waiting for a resend is slow but extra bits are cheap. And in **real-time multimedia**, where a packet must be played the moment it arrives, so a late copy is useless.

Correcting asks more than detecting: for an 8-bit unit there were already 8 places for one error and 28 pairs for two. The question is how far apart the codewords must be.
