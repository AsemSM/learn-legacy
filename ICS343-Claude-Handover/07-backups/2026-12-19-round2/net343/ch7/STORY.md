# STORY: ch7 (Data transfer and IPv4 addresses)
Sources: ch7-p1 (all), ch7-p2 slides 1 to 20, book 7.1 to 7.4.1, Examples 7.1 to 7.6, P7-1 to P7-22, homework 2 Q3.

**Guiding question:** Alice sends Bob a message across networks she knows nothing about. How does it find him, how long does it take, and how does a 32-bit number tell each router where it belongs?

## Chain of ideas
1. One packet, opened only at its two ends; every router reads just the destination address (p1 s3, s5). The Internet's network layer carries and routes; damage and slow receivers are left to the ends (s4, s6).
2. Four packets of one message: each can go its own way (datagrams, s8, s9). Or agree on one path first and carry a label (virtual circuit, s10). A dead router shows what each costs (activity s11, s12).
3. Time. The sender can be finished before the receiver sees a bit: two separate clocks, transmission and propagation (s14 to s16, s23, s24). Inside a router two more: processing and queuing (s17, s18). Added over the path: the total (s19).
4. Rate. The narrowest link decides (s20, s21). When packets arrive faster than they leave, the queue fills: loss, resending, congestion collapse (s7, s13, s22).
5. Back to the number in the header. It names a connection, 32 bits, three ways to write it (p2 s3, s4), in two parts (s5). First idea: fixed prefixes, five classes (s6, s7). 300 computers break it: 256 is too few, 65,536 wastes nearly all (s8). Fix: any prefix length, written after a slash (s9, s10).
6. From one address and /n: count, first, last in bits (s11), by mask (s12), then the fast way in one byte (P7-12). The first address is what routers store (s13). Two addresses of a subnet are not given to hosts (homework 2 part 9, bank).
7. Cutting blocks: a size is a power of 2 and the start is a multiple of it (s14, 1000 addresses). Equal subnets borrow suffix bits (s15, P7-22). Unequal: largest first (s16 to s19). What is left. When it cannot fit: rounded sizes overflow, or the equal share is not a power of 2 (homework 2 part 5). In reverse: aggregation (s20, P7-18).

## Where every in-scope slide is taught
- p1: s3 across-networks; s4 to s6 the-carrier; s7 and s22 packet-loss; s8, s9 datagrams; s10 virtual-circuit; s11, s12 two-approaches; s13, s20, s21 throughput; s14 to s16, s23, s24 two-delays and which-knob; s17, s18 inside-router; s19 total-delay.
- p2: s3 an-address; s4 notations; s5 prefix-suffix; s6, s7 classes; s8, s9 class-waste; s10 slash; s11 first-last; s12 mask; s13 network-address; s14 block-rules; s15 equal-subnets; s16 to s18 vlsm; s18, s19 leftovers; s20 aggregation.
- ICMP, datagram fields, fragmentation detail, longest-prefix forwarding: out of scope, not taught.

## Tools
- net-addr: every block, boundary and plan is computed, so prose, figure and key agree. The bar that splits and merges is the professors' own figure.
- net-time (delay view): the professors' slanted-band sketch made exact; transmission and propagation become two lengths on two sides.
- Beats on four procedures only: first-last, fast-byte, vlsm, merge-or-not.
- np-grid sets: the exam's one mark per blank, for delays, masks, VLSM.
