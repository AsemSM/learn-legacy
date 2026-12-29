# A3 flow and delete-test, ch3 module 2 (v2)

## Pass 1: retelling from the spine alone

Noise flips bits, one or in bursts, and because the same noise hits more bits on a faster link, bursts are the common case. So the sender adds redundant bits computed from the data, and the receiver recomputes them, either only detecting (yes or no) or also correcting, which needs far more redundancy. In a block code only 2^k of the 2^n patterns are valid, so an error is caught only if it lands on an invalid one, but two errors can turn 011 into 000. Because of that, the minimum Hamming distance decides detection: s errors need d_min = s + 1, and in a linear code d_min is the lightest non-zero codeword. The cheapest code adds one even-parity bit, so d_min = 2 and it catches any odd number of flips, but never an even number. So 2D parity adds a column check: one error is located at a crossing, two in a row still fail two columns, but four at rectangle corners slip through. But a parity bit cannot count an even number of flips in a burst, so LANs and WANs use CRC, which makes the codeword divide exactly by a generator and catches every burst up to its degree. The Internet's lighter checksum only adds and complements, so changes that cancel in the sum, and swapped items, pass, while CRC catches the swap because position matters in division. When a resend arrives too late, the receiver must correct, which needs d_min = 2t + 1, and the Hamming code does it with parity bits at 1, 2, 4, 8 whose failing checks spell the bad bit's position.

## Seams

| Slide | Previous last sentence | This first sentence | Note |
|---|---|---|---|
| ch3:codewords-and-distances | "For such a code, d_min is the number of 1s in the non-zero codeword with the fewest 1s." | "Class activity B2 a." | No lead-in; the spine's first sentence is a fragment. Same for ch3:choosing-a-generator ("Class activity B5 a."). |
| ch3:add-everything-mod-2 | "C(5, 4) has d_min = 2, so it detects any single-bit error." | "A circuit does not count to four and ask whether the answer is even." | Jump from distance to circuits; "four" points at nothing. |
| ch3:bits-as-a-polynomial | "...the codeword 1010011110101 divides by 10111 with remainder 0000." | "The rules for choosing a good divisor are written in a different notation, so we need it first." | "The rules for choosing a good divisor" were never announced. |
| ch3:which-errors-a-generator-always-catches | "A usable generator has at least 2 bits and starts and ends with 1." | "Write the damage as a pattern too: the error e(x) has a 1 for every flipped bit." | Mild: "too" bridges to polynomials, not to the previous last sentence. |
| ch3:d-min-2t-1 | "It pays off on links with long delays and in real-time multimedia, where a resent copy would arrive too late." | "Return to the picture used for detection: each valid codeword with a circle around it." | Spine artefact: the body's last line ("The question is how far apart the codewords must be.") bridges; the Remember line used as "last" does not. |
| ch3:how-many-parity-bits | "To only detect up to s errors, it needs d_min = s + 1." | "The Hamming code is the classic FEC code." | Mild: ends on detection, starts on a new code. |

Quick checks end on a "Hint:" line, so every slide after a quick check looks like a seam in the spine; read against the slide before the check, none of them is.

## Implied meaning in first or last sentences

| Slide | Quote | Missing |
|---|---|---|
| ch3:send-a-little-extra-so-the-receiver-can | "the receiver needs a way to tell" | tell what |
| ch3:is-it-wrong-versus-where-is-it-wrong | "Once the receiver can recompute the relation" | which relation (data vs redundant bits) |
| ch3:datawords-become-codewords | "build the relation as a block code" | same |
| ch3:xor-two-codewords-get-a-codeword | "Six pairs were easy to check for 4 codewords" | which code (C(3, 2)) |
| ch3:add-everything-mod-2 | "count to four"; last "It learns that the count is wrong" | four of what; "It" = receiver |
| ch3:the-16-bit-algorithm | "does the same ... exactly like the 4-bit example" | acceptable pointer, but names no slide |
| ch3:d-min-2t-1 | "Return to the picture used for detection" | which slide (ch3:d-min-decides-what-a-code-can-detect) |
| ch3:practice-s2 | "see the Practice part of this file" | not in the module |

## Pass 2: delete-test

No teaching slide is fully redundant. Partial overlaps:
- ch3:how-far-does-a-2-ms-burst-reach: all four answers already appear in the model description of ch3:why-bursts-are-the-common-case. Keep the activity; drop the 2 ms values from the earlier model text.
- ch3:sizing-a-hamming-code: the r = 3 part repeats ch3:how-many-parity-bits ("r = 3 gives n = 7 and k = 4"); the m = 10 part repeats the m = 7 method.
- ch3:codewords-and-distances, ch3:choosing-a-generator, ch3:find-the-parity-bit: practice of rules taught just before. ch3:find-the-parity-bit cannot go: its last paragraph is the only bridge to CRC.
- ch3:five-tools-one-job: summary by design.

## Unclear places (full text)

| Slide | Quote | Problem |
|---|---|---|
| ch3:is-it-wrong-versus-where-is-it-wrong | "so it needs far more redundant bits" | count-to-bits link deferred to ch3:how-many-parity-bits |
| ch3:datawords-become-codewords | "For C(3, 2): 2^2 = 4 valid codewords" | notation used before defined further down the slide |
| ch3:what-2d-parity-catches-and-what-it-misses | "With 1, 2 or 3 errors at least one row or column ends up with an odd count" | no argument |
| ch3:rotate-a-codeword-still-a-codeword | "The table is the textbook's C(7, 4) CRC code (Table 3.3)" | table absent |
| ch3:the-generators-in-real-use | "at least 2 bits" | next slide says "2 terms" |
| ch3:which-errors-a-generator-always-catches | "is x^i times a polynomial of degree L − 1"; "Longer bursts are missed even more rarely." | skipped steps |
| ch3:evaluating-crc-32 | "465 × 10^−12 ... cut off" vs "≈ 233 × 10^−12" | rounding inconsistent |
| ch3:add-it-all-up-send-the-complement | worked example on the all-0s checksum before the step-through | order |
| ch3:the-16-bit-algorithm | "The flowchart keeps the running Sum"; "0x3456 + 0xABCC = 0xE022" | no flowchart; hex addition untaught |
| ch3:parity-bits-at-1-2-4-8 | "The parity bits sit at the powers of two" | no reason |
| ch3:sizing-a-hamming-code | "r = 32^3 = 8" | fused label |

All other A1 findings (see A1-report-v2.md) also apply here.

## Comparison with the plan's chain

| Chain | Recovered from spine? |
|---|---|
| 1 noise, bursts because noise outlasts a bit | Partly: "bursts get bigger on faster links" is in the spine; "noise lasts longer than one bit" is only in the body |
| 2 redundancy, detect or correct | Yes |
| 3 block code, invalid patterns, d_min = s + 1 | Yes |
| 4 parity, d_min 2, odd vs even | Yes |
| 5 2D parity locates one, misses rectangle | Yes |
| 6 CRC for bursts, position matters, bursts ≤ degree | Yes (position matters only via ch3:swapped-data-items last line) |
| 7 checksum misses cancelling changes and swaps | Yes |
| 8 FEC, 2t + 1, Hamming position, 2D crossing made exact | Partly: "2D parity crossing made exact" is only in bodies (ch3:what-2d-parity-catches-and-what-it-misses, ch3:parity-bits-at-1-2-4-8) |

6 of 8 fully recovered, 2 partly. The spine carries the story; the two missing links sit in body text, not in first or last sentences.
