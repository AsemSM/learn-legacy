# ICS 343 conventions: one set of rules for slides, figures, keys and engines

The professors' slides decide, then the book. [ok] = checked against the slide image on 2026-12-19. [draft] = confirm against the slide before an engine uses it. Found a rule wrong? Fix it here, with the slide number.

**Scope words**
- "Out" list: `ICS343-NOTES.md`. Never teach or ask an excluded topic, not even in an option that needs it.

**Addresses (ch7)**
- Say **addresses**, as the slides do: a subnet that needs 120 addresses gets 128, so /25. [ok, ch7-p2 s16-18]
- "Usable hosts" is 2 fewer (network and broadcast). Use it only where a question says so, as homework 2 does.
- Unequal subnets: largest first, from the lowest address; each block starts at a multiple of its size; leftovers are listed as reserve. [ok]
- Last address = address OR (NOT mask). Count = NOT(mask) + 1. [ok, s12]

**Routing (ch8)**
- Cost infinity is written ∞. RIP counts hops; more than 15 is unreachable. [ok]
- Distance vector in rounds: every router uses only the previous round's vectors (homework 3 says so). Single-message examples (count to infinity) say "this message arrives first". [ok]
- Dijkstra ties: the slides give no rule. Accept any valid order; our worked answer takes the alphabetical one and says so.
- The slide's Dijkstra run from A adds B, D, E, C, F, G. [ok, ch8-p1 s26]

**Framing (ch3a)**
- Bit stuffing: add a 0 after every five 1s in the payload, even when a 0 follows. The flag is 01111110. [ok]
- Byte stuffing: an escape before every flag and every escape in the payload. [ok]

**Error codes (ch3b)**
- CRC: append r zeros, r = divisor length minus 1. The receiver's remainder is the **syndrome**; zero means accept. [ok, ch3-m2 s27]
- The slides' division writes a row of zeros when the leading bit is 0. Follow that layout. [ok]
- Checksum: 16-bit words, add, wrap the carry, complement. The slides' example: 3456, ABCC, 02BC, EEEE gives sum D1CD, checksum 2E32. [ok, s38]
- Hamming: position 1 is on the **right**, parity at 1, 2, 4, 8, even parity. Syndrome is read P8 P4 P2 P1. Data 1001101 gives 10011100101. [ok, s44-46]

**Channel (ch3c)**
- T_fr = frame time, T_p = one-way propagation time. Vulnerable time: pure ALOHA 2 × T_fr, slotted T_fr, CSMA T_p. Minimum frame: T_fr ≥ 2 × T_p. [ok]
- CDMA: bit 0 is −1, bit 1 is +1, silence is 0. W_2N copies W_N three times and negates the last one. [ok, ch3-m5 s19]
- One slide figure misprints station 2's chips; use [+1 −1 +1 −1]. [ok, design/sources/ERRATA.md]

**Line codes (ch2, ch4)**
- NRZ-L: 0 is high, 1 is low. [ok, ch2-p2 s9]
- NRZ-I: 1 inverts, 0 does not. [ok]
- Unipolar: 1 is high, 0 is zero. [ok, s7]
- RZ: 1 is high then zero, 0 is low then zero. [ok, s10]
- Manchester: 0 is high to low, 1 is low to high, in the middle of the bit. [ok, s11]
- Differential Manchester: a transition at the **start** of the bit means **0**, none means 1; there is always one in the middle. The book's glossary says the opposite. The slides win in both Ch2 and Ch4. [ok, s11]
- AMI: 0 is zero level, 1s alternate. Pseudoternary: 1 is zero level, 0s alternate. [ok, s12]
- Every trace prints its starting level and, where it matters, the last nonzero level.
- Average signal rate: NRZ codes and AMI N/2, RZ and biphase N. [ok, s9-17]

**Capacity and multiplexing (ch2)**
- Nyquist: 2 × B × log2(L), noiseless. Shannon: B × log2(1 + SNR), SNR as a ratio, not dB. [draft, read s36-37 images]
- FDM: n channels need n − 1 guard bands. [ok, ch2-p2 s25]
- TDM example: 3 inputs at 1 kbps, 1-bit units: input slot 1 ms, output slot 1/3 ms, frame 1 ms. [ok, s30]

**Devices (ch6)**
- A switch learns from the **source** address and forwards by the **destination**. Unknown or broadcast destination: flood every port but the one it came in on. [ok]
- Spanning tree: the smallest ID is the root; cost is the hop count in the slide's example. [ok, s22]

**Security (ch13)**
- Letters: a = 0 to z = 25. Plaintext lowercase, ciphertext uppercase. [ok, ch13-p1 s8, s12]
- Autokey: the key stream is k1, then the plaintext's own values. k1 = 12 turns "attackistoday" into MTMTCMSALHRDY. [ok, s12]
- Transposition: write row by row, permute the columns with key 3 1 4 5 2, read column by column. "enemyattackstonightz" gives ETTHEAKIMAOTYCNZNTSG. [ok, s13]
- RSA: public (e, n), private (d, n). Sign with the private key, verify with the public key. [ok]
- Textbook RSA and classical ciphers are hand arithmetic, not real protection: the slide says so once.

**Writing**
- No em dashes. "Slides", "lecture", "textbook", professors' names and slide numbers never appear in student text, except in a source tag or a calm errata line.
- Units sit beside every number. Rates use k = 1000. A hex number starts with 0x or stands in a byte grid.
