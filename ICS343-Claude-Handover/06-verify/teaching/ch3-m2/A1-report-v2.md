# A1 read-through, ch3 module 2 (v2)

Reader: closed world, no prior networking. Packet regenerated 2026-12-13 from 04-source (49 slides, ids ch3:error-detection-and-correction to ch3:practice-s2). Fields not listed for a slide had no findings.

## Per-slide report

### ch3:error-detection-and-correction
1. Lost: none.
2. Implied: low. "The letter H travels as 01001000": how a letter becomes bits is not said. Low. "so that the frame has to be sent again": who resends and how the sender learns of the loss is not said.
3. Undefined: low. "data-link layer", "link". Low. Road map names "LANs", "the Internet", "HDLC and PPP", "Ethernet" with no gloss.
4. Flow: opens from Module 1 and names frames; good.
5. Teaching: concrete case (H to I) before the rule; reason given.
6. Retell: the sender adds bits computed from the data and the receiver checks them, then detects or corrects (ch3:error-detection-and-correction).

### ch3:one-bit-or-a-burst
2. Implied: low. "a burst is a stretch of time in which the line was noisy": that bits are sent one after another in time is assumed; "line" is not defined.
5. Teaching: rule, reason and a counted example; good.
6. Retell: burst length runs first to last corrupted bit, survivors included (ch3:one-bit-or-a-burst).

### ch3:why-bursts-are-the-common-case
2. Implied: low. "noise usually lasts longer than one bit": the time one bit takes (1 / rate) is never stated; only the model says bits get "thinner".
4. Flow: low. The model description already gives the 2 ms answers (3, 24, 200, 200,000) that the next slide asks for.
6. Retell: bits hit = rate × duration (ch3:why-bursts-are-the-common-case).

### ch3:how-far-does-a-2-ms-burst-reach
Could answer before reading the board: yes.
2. Implied: low. "The car-horn formula": a nickname; the formula is named on the previous slide only by its analogy.
6. Retell: convert ms to s first; the result is a maximum (ch3:how-far-does-a-2-ms-burst-reach).

### ch3:check-burst-length-1504
Could answer: yes, B. No findings.

### ch3:send-a-little-extra-so-the-receiver-can
2. Implied: low. "the receiver needs a way to tell": tell what (that bits changed) is not said. Low. "The figure's 7 redundant bits 1011101 ... from the 17 data bits": the figure exists only as a label list; the reader must count 17 bits; labels "yes" and "no:" do not say what happens on yes (accept).
5. Teaching: phone-spelling analogy, then a checkable parity case; good.
6. Retell: redundancy is added by the sender, checked and removed by the receiver (ch3:send-a-little-extra-so-the-receiver-can).

### ch3:is-it-wrong-versus-where-is-it-wrong
2. Implied: medium. "so it needs far more redundant bits": why more cases need more bits (r bits can tell 2^r cases apart) is not said here; it first appears at ch3:how-many-parity-bits. Low. Model numbers "56, 70 (... 93, 163)" given without working.
6. Retell: detection is yes/no; correction must tell 37 situations apart for 2 errors in 8 bits (ch3:is-it-wrong-versus-where-is-it-wrong).

### ch3:datawords-become-codewords
2. Implied: low. "the sender adds 1 extra bit to each": how the bit is chosen is not said until ch3:one-extra-bit-makes-the-count-of-1s-even.
3. Undefined: medium. Worked example uses "C(3, 2)", "2^2", "2^3 − 2^2" before "The general names" paragraph below it defines n, k and C(n, k).
Wording: low. "Valid2^k codewords", "Invalid2^n − 2^k patterns": labels fused to values.
6. Retell: only 2^k of 2^n patterns are valid (ch3:datawords-become-codewords).

### ch3:the-receiver-can-only-spot-invalid-codewords
2. Implied: low. "C(3, 2) is built to catch one error, not two": asserted; the reason (d_min) comes next slide.
5. Teaching: three concrete arrivals before the general receiver; good.
6. Retell: an error is caught only if it lands on an invalid codeword (ch3:the-receiver-can-only-spot-invalid-codewords).

### ch3:count-the-bits-that-differ
No findings. XOR is now defined before use.
6. Retell: d(x, y) = number of 1s in x ⊕ y (ch3:count-the-bits-that-differ).

### ch3:d-min-decides-what-a-code-can-detect
Wording: low. Body says "d_min = s + 1 (or more)"; Remember says "needs d_min = s + 1", dropping "or more".
6. Retell: detecting s errors needs d_min ≥ s + 1 (ch3:d-min-decides-what-a-code-can-detect).

### ch3:xor-two-codewords-get-a-codeword
2. Implied: low. "256 × 255 / 2 = 32,640 pairs": the pair-count rule is used without pointing back to the 8 × 7 / 2 reasoning on ch3:is-it-wrong-versus-where-is-it-wrong. Low. "the all-0s word is a codeword, because x ⊕ x = 0…0": applies "any two codewords" to a codeword with itself without saying so.
6. Retell: in a linear code d_min is the smallest non-zero weight (ch3:xor-two-codewords-get-a-codeword).

### ch3:codewords-and-distances
Could answer all four parts: yes.
Wording: low. Part c working runs four equations together with no separators.

### ch3:check-d-min-e5a4
Could answer: yes, B. No findings.

### ch3:one-extra-bit-makes-the-count-of-1s-even
2. Implied: low. "that is the cheapest detecting code there is": asserted without reason.
6. Retell: even parity bit; C(5, 4) has d_min = 2 (ch3:one-extra-bit-makes-the-count-of-1s-even).

### ch3:add-everything-mod-2
2. Implied: low. "A circuit does not count to four": four of what (the four 1s of 10111? four data bits?) is not said.
3. Undefined: low. "3 mod 2 = 1": mod as the remainder after dividing by 2 is not stated; modulo 2 is given only as "1 + 1 = 0".
Wording: low. "Senderr_0 =", "Receivers_0 =" fused labels.
6. Retell: syndrome = sum of received bits mod 2; 0 accept, 1 discard (ch3:add-everything-mod-2).

### ch3:what-parity-catches-and-what-it-misses
No findings.
6. Retell: parity catches odd numbers of flips, never even (ch3:what-parity-catches-and-what-it-misses).

### ch3:check-parity-3fbe
Could answer: yes, C. No findings.

### ch3:parity-on-every-row-and-every-column
No findings; I verified all row and column counts.
6. Retell: row parity plus a column-parity row, parity column included (ch3:parity-on-every-row-and-every-column).

### ch3:one-error-has-an-address
2. Implied: low. "Next to it is the case": refers to the figure layout; that rows count from the top and columns from the left is not stated.
6. Retell: one error fails one row and one column and is located at the crossing (ch3:one-error-has-an-address).

### ch3:what-2d-parity-catches-and-what-it-misses
2. Implied: low. Two errors in different rows and different columns (two rows and two columns fail, four candidate crossings) are not covered; the table only has "2 in one row".
5. Teaching: medium. "With 1, 2 or 3 errors at least one row or column ends up with an odd count": a general claim with no argument; only two examples are shown.
6. Retell: 2D parity detects 1 to 3 errors, misses 4 at rectangle corners (ch3:what-2d-parity-catches-and-what-it-misses).

### ch3:find-the-parity-bit
Could answer: yes.
3. Undefined: low. "LANs and WANs" (WAN first appears here).

### ch3:rotate-a-codeword-still-a-codeword
1. Lost: medium. "The table is the textbook's C(7, 4) CRC code (Table 3.3)" and "Both are in the table": no table is in the text. I could not check the rotation claim, and later needed the table for practice (A2 P3-7).
3. Undefined: low. "The Ethernet frame in Chapter 4".
6. Retell: cyclic code: any rotation of a codeword is a codeword (ch3:rotate-a-codeword-still-a-codeword).

### ch3:make-the-codeword-divide-exactly
2. Implied: low. "appends three zeros to make room": why three in the decimal example is not said.
Wording: low. Figure label "a₃a₂a₁a₀ + 000": "+" here means append, while the slide just taught that + is XOR. "Senderappend", "Receiverdivide" fused.
5. Teaching: decimal case showing the borrow problem, then mod 2; good.
6. Retell: sender makes the codeword a multiple of the divisor; receiver checks for remainder 0 (ch3:make-the-codeword-divide-exactly).

### ch3:1001-divided-by-1011-step-by-step
2. Implied: low. "The divisor has 4 bits, so every remainder fits in 3 bits": the reason (each step clears the leading bit) only appears later inside the steps. Low. "The rule 'multiply = AND, subtract = XOR'": quoted as a known rule; AND appears only in a parenthesis here.
6. Retell: leftmost bit 1 means XOR with the divisor, 0 means XOR with 0000; remainder 110, codeword 1001110 (ch3:1001-divided-by-1011-step-by-step).

### ch3:zero-syndrome-or-not
2. Implied: low. "keeps the dataword 1001": that the receiver drops the last 3 bits to extract it is not said.
6. Retell: receiver divides with nothing appended; 000 accept (ch3:zero-syndrome-or-not).

### ch3:check-mod-2-division-6b9f
Could answer: yes, B. No findings.

### ch3:generate-a-crc-codeword
2. Implied: low. "runs the same first six steps": why the steps match is not said, and the bit brought down at step 6 differs (11000 at the sender, 11001 at the receiver).
4. Flow: low. "runs for 9 steps, one per bit of the dataword": the 1001 example was labelled "5 steps" (4 divisions plus setup), so the step count does not match the earlier picture.
6. Retell: 4 zeros appended, remainder 0101, codeword 1010011110101 (ch3:generate-a-crc-codeword).

### ch3:bits-as-a-polynomial
2. Implied: low. "1000011 = x^6 + x + 1": that x^1 is written x and x^0 is 1 is not said. Low. Polynomial long division (divide the leading terms) is used as if known.
Baseline high finding (dividend missing ×x^3) is fixed: the slide now divides x^6 + x^3.
6. Retell: bits are polynomial coefficients; appending r zeros multiplies by x^r (ch3:bits-as-a-polynomial).

### ch3:the-generators-in-real-use
3. Undefined: low. "ATM header", "ATM AAL", "HDLC".
Wording: medium. "A generator must have at least 2 bits": the next slide and B5 say "at least 2 terms". 100 has 3 bits but one term; "usable" here and "qualified" on the next slide name the same idea differently.
6. Retell: CRC-n has degree n and n + 1 bits (ch3:the-generators-in-real-use).

### ch3:which-errors-a-generator-always-catches
2. Implied: medium. Odd-number row: "A generator divisible by x + 1 gives 0": why (x + 1 is 1 + 1 = 0 at x = 1, so every multiple is 0) is skipped. Medium. Burst row: "is x^i times a polynomial of degree L − 1. A non-zero polynomial of degree below r is never a multiple": what the factor x^i does (and that the generator's x^0 term is needed) is skipped. Low. "The receiver gets codeword + error": + as mod-2 addition is not said. Low. L = r + 1 row assumes every middle pattern is equally likely.
5. Teaching: medium. "Longer bursts are missed even more rarely.": no reason for (½)^r.
Wording: low. "divisible by x + 1 exactly when it has an even number of terms": only one direction is argued.
4. Flow: low. Shift-register sentence is tacked on; "the professor calls" breaks the single voice.
6. Retell: an error is missed only if the generator divides it; bursts L ≤ r always caught (ch3:which-errors-a-generator-always-catches).

### ch3:evaluating-crc-32
2. Implied: low. "Its generator has more than one term and a 1 as its rightmost bit": CRC-32's bits are never shown.
Wording: medium. Step 3 cuts 465.66 to "465 ... when the decimals are cut off"; step 4 rounds 232.83 up to "233". Low. Step 1 states the same rule twice.
6. Retell: CRC-32 catches singles and bursts ≤ 32; misses longer ones about 2 to 5 × 10^−10 (ch3:evaluating-crc-32).

### ch3:choosing-a-generator
Could answer: yes. No findings.

### ch3:m2-check-generator
Could answer: yes, A. No findings.

### ch3:add-it-all-up-send-the-complement
2. Implied: low. "cheap in hardware. The Internet's software uses a lighter check": why division is costly in software is not said.
5. Teaching: medium. The "Worked example" (when is the checksum all 0s) comes before the first checksum is computed in the step-through below it: edge case before the main case.
6. Retell: send the complement of the wrapped sum; receiver's complemented total 0 means accept (ch3:add-it-all-up-send-the-complement).

### ch3:the-16-bit-algorithm
1. Lost: medium. "0x3456 + 0xABCC = 0xE022": how to add in hex (carry at 16) is not taught; I could not verify any of the sums without converting.
2. Implied: medium. "The flowchart keeps the running Sum in 32 bits": there is no flowchart in the text; the loop is given as prose.
3. Undefined: low. "Sum AND 0000FFFF": a hex value without 0x and AND on whole words.
6. Retell: add 16-bit words, fold Left into Right while Left ≠ 0, complement (ch3:the-16-bit-algorithm).

### ch3:16-bit-checksum-at-sender-and-receiver
No findings.
6. Retell: changes that cancel in the sum are missed (ch3:16-bit-checksum-at-sender-and-receiver).

### ch3:swapped-data-items
Could answer: yes, C.
2. Implied: low. "The sender divides 10010110000 and gets the remainder 011": the division is not shown.
6. Retell: checksum cannot see order; CRC can (ch3:swapped-data-items).

### ch3:check-checksum-fe71
Could answer: yes, A. No findings.

### ch3:fix-it-without-asking-again
3. Undefined: low. "bandwidth".
6. Retell: FEC corrects at the receiver; worth it on long-delay links and real-time media (ch3:fix-it-without-asking-again).

### ch3:d-min-2t-1
2. Implied: low. "usually far too much redundancy": how d_min relates to the number of redundant bits is never stated. Low. "t = (3 − 1) / 2": for even d_min the rounding down appears only in the model ("floor").
6. Retell: correcting t errors needs d_min = 2t + 1 (ch3:d-min-2t-1).

### ch3:how-many-parity-bits
2. Implied: low. "It has d_min = 3": asserted, never shown.
6. Retell: smallest r with 2^r ≥ m + r + 1 (ch3:how-many-parity-bits).

### ch3:parity-bits-at-1-2-4-8
2. Implied: low. "four checks name one of up to 15 positions": 2^4 − 1 (16 values minus "no error") not shown.
3. Undefined: low. "log_2".
5. Teaching: medium. Why the parity bits sit at the powers of two (each such position has a single 1 in binary, so only its own check covers it) is not said.
6. Retell: each position is checked by the parity bits that sum to it (ch3:parity-bits-at-1-2-4-8).

### ch3:the-sender-1001101
2. Implied: low. "The codeword is 10011100101": assembling positions 11 to 1 into the string is not shown.
6. Retell: data 1001101 gives r_1 = 1, r_2 = 0, r_4 = 0, r_8 = 1 (ch3:the-sender-1001101).

### ch3:the-receiver-find-and-fix-the-bad-bit
No findings; I checked both the one-error and two-error cases.
6. Retell: syndrome P8 P4 P2 P1 in binary is the error position (ch3:the-receiver-find-and-fix-the-bad-bit).

### ch3:check-hamming-syndrome-d769
Could answer: yes, C.
2. Implied: low. "In a 7-bit Hamming code": the question never said 7-bit.

### ch3:sizing-a-hamming-code
Could answer: yes.
Wording: medium. Fused labels read as wrong maths: "r = 3n = 2^3 − 1 = 7", "m = 10, r = 32^3 = 8", "m = 10, r = 42^4 = 16".

### ch3:five-tools-one-job
Wording: low. "2D parity, CRC and the checksum detect more cheaply or more strongly": which is cheaper or stronger than what is not said.

### ch3:practice-s2
2. Implied: low. "see the Practice part of this file": not in the module text.

### Module-wide
4. Flow: low. Model descriptions read "the professor's  encoder" / "the professor's  sender" with a word missing (ch3:1001-divided-by-1011-step-by-step, ch3:the-sender-1001101).
Wording: low. The checked block is called frame, data unit, unit, dataword, item and word across the module without saying they are the same thing at different layers.

## Findings table

| # | Slide | Sev | Kind | Quote | Missing |
|---|---|---|---|---|---|
| 1 | error-detection-and-correction | low | undefined | "data-link layer", "link" | definitions |
| 2 | error-detection-and-correction | low | implied | "The letter H travels as 01001000" | letter-to-bits encoding |
| 3 | error-detection-and-correction | low | undefined | "LANs", "the Internet", "HDLC and PPP", "Ethernet" | gloss |
| 4 | error-detection-and-correction | low | implied | "the frame has to be sent again" | who resends, how sender learns |
| 5 | one-bit-or-a-burst | low | implied | "a stretch of time in which the line was noisy" | bits sent in sequence; "line" |
| 6 | why-bursts-are-the-common-case | low | implied | "noise usually lasts longer than one bit" | bit time = 1/rate |
| 7 | why-bursts-are-the-common-case | low | flow | model "with 2 ms: 1500 bps -> 3 ..." | spoils next activity |
| 8 | how-far-does-a-2-ms-burst-reach | low | implied | "The car-horn formula" | nickname |
| 9 | send-a-little-extra | low | implied | "a way to tell" | tell what |
| 10 | send-a-little-extra | low | implied | "The figure's 7 redundant bits ... 17 data bits" | figure only as labels; yes branch |
| 11 | is-it-wrong-versus-where | medium | implied | "so it needs far more redundant bits" | r bits tell 2^r cases |
| 12 | is-it-wrong-versus-where | low | implied | "56, 70 (... 93, 163)" | working |
| 13 | datawords-become-codewords | medium | undefined | "For C(3, 2): 2^2 = 4" | n, k, C(n,k) defined below |
| 14 | datawords-become-codewords | low | implied | "adds 1 extra bit to each" | how chosen |
| 15 | datawords-become-codewords | low | wording | "Valid2^k codewords" | fused label |
| 16 | receiver-can-only-spot-invalid | low | implied | "built to catch one error, not two" | reason deferred |
| 17 | d-min-decides | low | wording | Remember "needs d_min = s + 1" | "or more" dropped |
| 18 | xor-two-codewords | low | implied | "256 × 255 / 2" | pair rule pointer |
| 19 | xor-two-codewords | low | implied | "because x ⊕ x = 0…0" | x with itself counts as a pair |
| 20 | codewords-and-distances | low | wording | part c run-together cell | separators |
| 21 | one-extra-bit | low | implied | "the cheapest detecting code there is" | reason |
| 22 | add-everything-mod-2 | low | implied | "count to four" | four of what |
| 23 | add-everything-mod-2 | low | undefined | "3 mod 2 = 1" | mod as remainder |
| 24 | add-everything-mod-2 | low | wording | "Senderr_0 =" | fused label |
| 25 | one-error-has-an-address | low | implied | "Next to it is the case" | layout; row/column numbering |
| 26 | what-2d-parity-catches | medium | teaching | "With 1, 2 or 3 errors at least one row or column ends up with an odd count" | argument |
| 27 | what-2d-parity-catches | low | implied | table "2 in one row" | 2 errors in different rows and columns |
| 28 | find-the-parity-bit | low | undefined | "LANs and WANs" | WAN |
| 29 | rotate-a-codeword | medium | lost | "The table is the textbook's C(7, 4) CRC code (Table 3.3)" | table absent |
| 30 | rotate-a-codeword | low | undefined | "The Ethernet frame in Chapter 4" | Ethernet |
| 31 | make-the-codeword-divide | low | implied | "appends three zeros to make room" | why three |
| 32 | make-the-codeword-divide | low | wording | "a₃a₂a₁a₀ + 000" | + means append here |
| 33 | 1001-divided-by-1011 | low | implied | "every remainder fits in 3 bits" | reason given later |
| 34 | 1001-divided-by-1011 | low | implied | "The rule 'multiply = AND, subtract = XOR'" | rule not introduced |
| 35 | zero-syndrome-or-not | low | implied | "keeps the dataword 1001" | drop last 3 bits |
| 36 | generate-a-crc-codeword | low | implied | "runs the same first six steps" | why; 6th bit differs |
| 37 | generate-a-crc-codeword | low | flow | "runs for 9 steps" | vs "5 steps" earlier |
| 38 | bits-as-a-polynomial | low | implied | "1000011 = x^6 + x + 1" | x^1 = x, x^0 = 1 |
| 39 | bits-as-a-polynomial | low | implied | "x^6 ÷ x^3 = x^3" | polynomial division method |
| 40 | generators-in-real-use | medium | wording | "at least 2 bits" | vs "at least 2 terms"; usable vs qualified |
| 41 | generators-in-real-use | low | undefined | "ATM header", "ATM AAL", "HDLC" | gloss |
| 42 | which-errors-a-generator | medium | implied | "A generator divisible by x + 1 gives 0" | x + 1 = 0 at x = 1 mod 2 |
| 43 | which-errors-a-generator | medium | implied | "is x^i times a polynomial of degree L − 1" | role of x^i, x^0 term |
| 44 | which-errors-a-generator | medium | teaching | "Longer bursts are missed even more rarely." | reason for (½)^r |
| 45 | which-errors-a-generator | low | implied | "only one choice of them equals the generator" | equal likelihood |
| 46 | which-errors-a-generator | low | implied | "codeword + error" | + is XOR |
| 47 | which-errors-a-generator | low | flow | shift register; "the professor calls" | tacked on; voice |
| 48 | which-errors-a-generator | low | wording | "exactly when it has an even number of terms" | converse not argued |
| 49 | evaluating-crc-32 | medium | wording | "465 × 10^−12 when the decimals are cut off" vs "≈ 233 × 10^−12" | inconsistent rounding |
| 50 | evaluating-crc-32 | low | implied | "Its generator has more than one term" | bits never shown |
| 51 | evaluating-crc-32 | low | wording | step 1 rule stated twice | repetition |
| 52 | add-it-all-up | medium | teaching | "When is the checksum itself all 0s?" | edge case before main case |
| 53 | add-it-all-up | low | implied | "cheap in hardware ... software uses a lighter check" | why |
| 54 | the-16-bit-algorithm | medium | implied | "The flowchart keeps the running Sum" | no flowchart |
| 55 | the-16-bit-algorithm | medium | lost | "0x3456 + 0xABCC = 0xE022" | hex addition |
| 56 | the-16-bit-algorithm | low | undefined | "Sum AND 0000FFFF" | hex notation, AND on words |
| 57 | swapped-data-items | low | implied | "gets the remainder 011" | division not shown |
| 58 | fix-it-without-asking-again | low | undefined | "bandwidth" | definition |
| 59 | d-min-2t-1 | low | implied | "far too much redundancy" | d_min to bit count |
| 60 | d-min-2t-1 | low | implied | "t = (3 − 1) / 2" | rounding for even d_min |
| 61 | how-many-parity-bits | low | implied | "It has d_min = 3" | not shown |
| 62 | parity-bits-at-1-2-4-8 | medium | teaching | "The parity bits sit at the powers of two" | why |
| 63 | parity-bits-at-1-2-4-8 | low | implied | "one of up to 15 positions" | 2^4 − 1 |
| 64 | parity-bits-at-1-2-4-8 | low | undefined | "log_2" | definition |
| 65 | the-sender-1001101 | low | implied | "The codeword is 10011100101" | assembly |
| 66 | check-hamming-syndrome | low | implied | "In a 7-bit Hamming code" | question never says so |
| 67 | sizing-a-hamming-code | medium | wording | "r = 32^3 = 8" | fused labels read as wrong maths |
| 68 | five-tools-one-job | low | wording | "more cheaply or more strongly" | compared with what |
| 69 | practice-s2 | low | implied | "see the Practice part of this file" | absent |
| 70 | module-wide | low | flow | "the professor's  encoder" | missing word |
| 71 | module-wide | low | wording | frame / data unit / dataword / item / word | sameness not stated |

## Counts

By severity: high 0, medium 14, low 57 (total 71).

By kind: implied 39, wording 12, undefined 10, teaching 4, flow 4, lost 2.

Medium by kind: implied 4, teaching 4, wording 3, lost 2, undefined 1.

## Five worst places

1. ch3:rotate-a-codeword-still-a-codeword: "The table is the textbook's C(7, 4) CRC code (Table 3.3)" ... "Both are in the table." The table is not in the text.
2. ch3:which-errors-a-generator-always-catches: "is x^i times a polynomial of degree L − 1. A non-zero polynomial of degree below r is never a multiple of a degree-r generator" and "Longer bursts are missed even more rarely." The exam-critical burst rules rest on skipped steps.
3. ch3:the-16-bit-algorithm: "0x3456 + 0xABCC = 0xE022" with no hex addition taught, under "The flowchart keeps the running Sum in 32 bits" with no flowchart.
4. ch3:parity-bits-at-1-2-4-8: the powers-of-two placement is given with no reason.
5. ch3:sizing-a-hamming-code: "m = 10, r = 32^3 = 8" (fused label and value, reads as wrong maths; same export defect on ch3:datawords-become-codewords, ch3:add-everything-mod-2, ch3:make-the-codeword-divide-exactly, ch3:the-16-bit-algorithm).

## Does it read like lecture slides from a good book?

Mostly yes. Prose is continuous, one voice except "the professor calls", nearly every slide opens on a concrete case and gives a reason, and the module tells one story from noise to Hamming. It falls short of book quality in three places: the CRC performance slide (proof steps skipped), the 16-bit checksum slide (hex arithmetic and a missing flowchart), and slides that point at figures or tables the text does not carry.
