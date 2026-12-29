# ch3b story: finding and fixing errors

**Guiding question.** The bits that arrived may not be the bits that were sent. How can the receiver tell, and can it repair them without asking again?

**Chain of ideas**
1. Noise lasts longer than a bit, so it changes several bits at once (burst, its length, rate x duration).
2. Wrong data looks as good as right data, so the sender adds bits that must agree with the data. Saying "wrong" needs less than saying "where".
3. Codewords: only some patterns are allowed. An error is missed only when it turns one codeword into another (3-bit cube).
4. Count the steps between codewords: distance, d_min, s = d_min - 1; the linear shortcut.
5. One spare bit: parity. Two errors cancel. Parity in two directions finds the crossing; a rectangle still cancels.
6. Bits that depend on position: division. Agree on a divisor, make the codeword divide evenly. Sender, receiver, rotation, powers of x.
7. When is a CRC fooled? When the error pattern is divisible. That decides how a divisor is chosen and how long a burst is safe.
8. Higher layers add instead of dividing: checksum. Changes that cancel pass.
9. Asking again can be too slow. Repair = nearest codeword, d_min = 2t + 1. Overlapping parity checks spell out the position: Hamming code.
10. The same damage against four methods.

**Slide ideas and where they are taught** (deck ch3-m2)
s3 burst; s4-6 noise-rate; s7 redundancy; s8 detect-or-correct; s9 codewords; s10-11 cube; s12 distance; s13 dmin; s14 linear; s15-16 check and practice; s17-18 parity-bit; s19 parity-misses; s20 parity-2d; s21 parity-2d-misses; s22-23 practice; s24 cyclic-table; s25-26 crc-sender; s27 crc-receiver; s28-29 problem set; s30 poly, poly-division; s31 choose-divisor, crc32; s32 burst-rule, choose-divisor; s33 crc32; s34-35 check and practice; s36 checksum-idea; s37-38 checksum-hex, checksum-receiver; s39-40 checksum-receiver, practice; s41 fec; s42 correct-distance; s43 ham-size; s44 overlap; s45 ham-sender; s46 ham-receiver; s47-48 ham-size, practice. Homework 3 Q1: error-pattern, compare, problem sets.

**Examples kept:** 1001 / 1011, 1000110, 3456 ABCC 02BC EEEE, 7 11 12 0 6, 1001101 and 10010100101, the 4 x 7 parity block, the 3-bit code.

**Tools and why**
- net-code strips and worksheets: the exam asks for exactly these layouts.
- Clickable bits (parity, 2D block, CRC receiver, Hamming receiver): flipping a bit and watching the check fail is the idea itself.
- Cube and circles: distance is a picture before it is a formula.
- Beats on four procedures only: CRC sender, polynomial division, hex checksum, Hamming sender.

**Round 2 (2026-12-19).** CRC is taught as copies of the divisor: take-off (what dividing does), crc-sender (paper layout), crc-why (why the remainder replaces the zeros and the receiver gets 0); choose-divisor and burst-rule argue from the same copies. Hamming: overlap chooses the groups so that the failed checks spell the position, parity-places explains 1, 2, 4, 8.

**CRC, third version (2026-12-19).** Goal first (why-division), then XOR as erasing (xor-cancel), the recipe (take-off), why it ends in 000 (crc-why), then the paper layout (crc-sender). No decimal analogy. This replaces the round 2 note on those slides.
