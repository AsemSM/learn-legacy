# Ch3C story: sharing the channel

**Guiding question.** Many stations, one cable or one piece of air. If two talk at once, both messages are lost. Who may send, and when?

**Chain of ideas**
1. The assembly: everyone may speak, nobody together. Three families of answers: compete, take turns, get a channel of your own.
2. Compete, the bluntest way: pure ALOHA. Send when you like, listen for an ACK, try again after a random wait that grows with every failure.
3. How much time is dangerous? Two frame times. Cut time into slots and it is one. From this follow the formulas, the best load, and the number of frames that get through.
4. Why talk while somebody else is talking? Listen first: CSMA. Collisions survive because the news needs time to travel. The dangerous time shrinks to T_p.
5. The line is busy: what now? Three kinds of patience.
6. A collision still costs a whole frame. Listen while sending and stop: CSMA/CD. That works only if the sender is still sending when the news comes back: T_fr at least 2 × T_p. In the air a sender cannot hear, so it avoids: CSMA/CA.
7. Under heavy load competing wastes too much. Ask first: reservation, polling, token.
8. Or never meet: own band, own time, own code. CDMA worked out in full: Walsh table, encode, decode.
9. Which family fits where leads to Ethernet (ch4).

**Examples used (deck slide numbers)**: m4: eight frames s8; 600 km s10; 200-bit frames s12, s18, s21; D1 s15; 10 Mbps s22; t1, t2 s25; T_p 5, T_fr 10 s27; persistence s29 to s31; A and C s34, s35; 25.6 μs s36; 100 Mbps to 10 Gbps s37; procedure s39, s40; energy s41; 2000 m s42; T_fr 40, T_p 25, B at 23 s44; CSMA/CA s46, s47. m5: reservation 1, 3, 4 s4; poll and select s6; token s8; rings s10; comparison s11; which family s12; FDMA, TDMA s15, s16; chips s18; Walsh s19; channel +1 +1 −1 +3 s21, s22; 12 MHz problem s24.

**Coverage**: m4 s3 to s7 shared-room; s8 pure-aloha; s9, s10 backoff; s11, s12 danger-time; s13, s14 slotted; s17 load; s18 to s23 aloha-work, check-load; s24, s25 listen-first; s26 to s28 first-bit; s29 to s31 patience, p-persistent; s32, s41 throughput in p-persistent and energy; s33 to s35 detect; s36 min-frame; s37, s38 min-frame-work; s39, s40 cd-procedure; s42, s43 check-start; s44, s45 cd-work; s46, s47 avoid. m5 s3, s4 reservation; s6 polling; s8 token; s10 rings; s11 to s13 families; s14 to s16 own-channel; s17, s18 chips; s19 walsh; s20 cdma-send, cdma-read; s21, s22 both; s24 own-channel and the problem set.

**Two numbers the sources print wrongly.** S counts successes per frame time, so 500 frames per second in pure ALOHA give 0.184 × 1000 = 184 survivors, not 500 × 0.184 = 92 (same for 250, and for slotted). The question bank uses 184; the slide says so in one calm line. One deck figure misprints station 2's chips.

**Tools**: `net-time` cable diagram, because every question about CSMA is "had the first bit arrived yet?" and this picture answers it; its lanes and the S against G curve for ALOHA; `net-small` CDMA worksheets, laid out as on paper.

**Round 2 (2026-12-19).** bad-news moves B's start to find the latest moment a collision can be heard, 2 × T_p; min-frame then follows from it. cdma-why multiplies each station's own signal by the wanted code, so the others are seen to add up to 0.
