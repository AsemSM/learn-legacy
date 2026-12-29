# Ch3A story: framing and flow control

**Guiding question.** A photo has to cross one link as a stream of bits. How does the neighbor at the other end know where a frame starts and ends, when the photo itself may contain any bits at all, and what if the neighbor is slow?

**Chain of ideas**
1. A route (ch8) is a row of links. The data-link layer does one link at a time, in a new frame each time.
2. Some links belong to two nodes, some are shared. Shared ones need a second job, taking turns (left to 3C).
3. Why cut a message into frames: an error costs one frame, not the message.
4. Where does a frame end? Equal sizes: count. Different sizes: mark the ends with a flag.
5. The flag can appear inside the data. Put an escape before it. Then the escape can appear too. One rule for both, and the receiver undoes it left to right.
6. Data that is not made of 8-bit characters: a flag of bits, 01111110, and one extra 0 after five 1s.
7. The frames are now cut correctly, but may arrive faster than the receiver can take them: Stop-and-Wait, then the timer for a lost frame, and the copy after a lost ACK. A damaged frame leads to 3B.

**Examples used (deck ch3-m1 slide numbers)**: Alice to Bob s3, s4; encapsulation s5; link types s6, s8, s9; DLC and MAC s7; one huge frame s10; ATM cell 5 + 48 s11; character frame s12; byte stuffing s13, four cases s14, D E D D F... s15, s16; bit frame s17, rule s18, 40-bit payload s19, s20; flow and error control s21; Stop-and-Wait s22.

**Coverage**: s3, s4 one-hop; s5 new-frame; s6 to s9 two-links, check-links; s10 why-frames; s11 where-ends; s12 to s14 byte-flag, byte-work, check-bytes; s15, s16 byte-work; s17, s18 bit-flag; s19, s20 bit-work; s21 flow-error; s22 stop-wait, lost-frames. From the book: Unicode and 8-bit characters (bank 20). The HDLC and PPP slides are out of scope.

**Tools**: `net-small` stuffing strips, because the inserted cell must be seen beside the data it protects; `net-time` space-time diagram for Stop-and-Wait, the same picture as in ch7, because waiting is a length of time. The small drawings (path, envelope, layers, sizes, buffer) are in widgets.js.
