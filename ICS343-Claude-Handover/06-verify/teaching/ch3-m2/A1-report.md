# A1 report: Module 3.2 Error detection and correction (no-context read-through)

Reader: a student with only school mathematics and these pages. Every fact is cited by slide id. "Model" means the "Interactive model (described ...)" paragraph.

## Per-slide report

### ch3:error-detection-and-correction
1. Lost: none.
2. Implied: "Module 1 gave you frames": what a frame is is not said here.
3. Undefined: "frames" (assumed from Module 1); "HDLC and PPP", "Ethernet", "CRC-32" (forward references, flagged as later).
4. Flow: opening slide; continuous prose with a reason (noise flips bits).
5. Teaching: concrete case (bank transfer) before the idea; reason given; plain.
6. Retell: the sender adds bits computed from the data, and the receiver checks them to detect or correct errors (ch3:error-detection-and-correction).

### ch3:one-bit-or-a-burst
1. Lost: medium. "bits 4, 5 and 8 of a 16-bit unit": the direction of numbering (from left or right, from 0 or 1) is not stated. I guessed left, starting at 1. Later the Hamming slides number from the right (ch3:parity-bits-at-1-2-4-8).
2. Implied: "On the slide" and "The figure above draws it.": the figure is only in the model. "data unit": not defined.
3. Undefined: "data unit".
4. Flow: picks up from the intro's "noise flips bits". Prose.
5. Teaching: rule, then worked case; reason for counting survivors is not given beyond "the rule is easy to get wrong".
6. Retell: a burst's length runs from the first to the last corrupted bit, good bits included, so bits 4 to 8 is length 5 (ch3:one-bit-or-a-burst).

### ch3:why-bursts-are-the-common-case
1. Lost: none, but units guessed.
2. Implied: none beyond units.
3. Undefined: medium. "1 kbps", "1 Mbps": the prefixes are first defined at ch3:how-many-bits-does-the-noise-hit ("kbps is 10^3, Mbps is 10^6").
4. Flow: good seam ("Noise on a wire").
5. Teaching: car-horn case before the formula; reason given; clear.
6. Retell: bits hit = data rate × noise duration, so faster links get longer bursts (ch3:why-bursts-are-the-common-case).

### ch3:check-burst-length-1504 (quick check)
Could I answer before reading? Yes: B, 4, by counting from the left.
1. Lost: none.
2. Implied: low. "The corrupted bits are positions 4, 6 and 7": counting from the left, starting at 1, is assumed, not stated.
3-5. Fine.
6. Retell: length counts the span, not the number of flips (ch3:check-burst-length-1504).

### ch3:send-a-little-extra-so-the-receiver-can
1. Lost: medium. "computes the redundant bits 1011101": no method is given, so I could not check that 1011101 fits the data; I accepted it as an illustration.
2. Implied: "On the slide", "("OK?")": a figure label not shown. "related in a way the receiver knows": the relation is not named.
3. Undefined: none.
4. Flow: good.
5. Teaching: phone-spelling case before the rule; reason given.
6. Retell: redundancy is added by the sender and removed by the receiver after it recomputes and compares (ch3:send-a-little-extra-so-the-receiver-can).

### ch3:is-it-wrong-versus-where-is-it-wrong
1. Lost: none.
2. Implied: medium. "The number of possibilities grows fast": the numbers (8, 28, 56, 70) exist only in the model, and the model's "C(8,e)" is unexplained and clashes with the code name C(n, k) used later. "so it needs far more redundant bits": result without working.
3. Undefined: "C(8,e)" (model only).
4. Flow: good.
5. Teaching: low. No concrete case in the text; the rule comes alone.
6. Retell: detection answers yes/no; correction must also find how many bits and where (ch3:is-it-wrong-versus-where-is-it-wrong).

### ch3:datawords-become-codewords
1. Lost: none.
2. Implied: low. Model: "chosen by a CRC generator of degree r": CRC and degree come much later.
3. Undefined: "CRC generator", "degree" (model only).
4. Flow: good.
5. Teaching: counting is stated generally; the concrete k = 8, r = 2 case is only in the model.
6. Retell: of 2^n patterns only 2^k are valid codewords; receiving any other means an error (ch3:datawords-become-codewords).

### ch3:the-receiver-can-only-spot-invalid-codewords
1. Lost: none.
2. Implied: none.
3. Undefined: none.
4. Flow: good.
5. Teaching: wording low. "a generator turns each k-bit dataword": "generator" later also names the CRC divisor (ch3:make-the-codeword-divide-exactly).
6. Retell: an error is detected only if it makes the codeword invalid (ch3:the-receiver-can-only-spot-invalid-codewords).

### ch3:a-tiny-code-c-3-2
1. Lost: medium. "C(3, 2)": the notation C(n, k) is never defined; I inferred n = 3, k = 2 from "k = 2 and n = 3".
2. Implied: "Here is the slide's code": the professor's slide. "A code detects only the errors it was designed for.": what "designed for" means is not said (d_min comes at ch3:d-min-decides-what-a-code-can-detect). Remember "catches every single-bit error": the text shows one codeword (011 to 111); the all-cases claim rests on the model.
3. Undefined: "C(3, 2)".
4. Flow: good.
5. Teaching: concrete before rule; good.
6. Retell: C(3, 2) catches 011 to 111 but not 011 to 000 (ch3:a-tiny-code-c-3-2).

### ch3:check-block-code-d9f3 (quick check)
Could I answer? Yes: B.
1. Lost: none.
2. Implied: low. "Nothing on this slide asks for retransmission": retransmission is first introduced at ch3:fix-it-without-asking-again.
6. Retell: a valid codeword is always extracted, right or wrong (ch3:check-block-code-d9f3).

### ch3:count-the-bits-that-differ
1. Lost: medium. "XOR the words, then count the 1s": XOR and the symbol "⊕" have not been defined; the truth table first appears at ch3:make-the-codeword-divide-exactly. "XOR gives 1 exactly where the bits differ" is enough to compute, so I continued.
2. Implied: none.
3. Undefined: "XOR", "⊕".
4. Flow: good seam ("To reason about which errors a code can catch").
5. Teaching: definition, then two examples; plain.
6. Retell: d(x, y) is the number of 1s in x ⊕ y (ch3:count-the-bits-that-differ).

### ch3:d-min-decides-what-a-code-can-detect
1. Lost: none.
2. Implied: "Picture each valid codeword with a circle": the circle figure is only in the model. "(and you saw 2 errors slip through)": refers back to ch3:a-tiny-code-c-3-2, fine.
3. Undefined: none.
4. Flow: good.
5. Teaching: wording low. "to guarantee detecting up to s errors, d_min = s + 1": the circle argument gives "at least s + 1", not "equal".
6. Retell: to detect up to s errors a code needs d_min = s + 1 (ch3:d-min-decides-what-a-code-can-detect).

### ch3:xor-two-codewords-get-a-codeword
1. Lost: none.
2. Implied: medium. "(The distance between two codewords is the weight of their XOR, which is itself a codeword.)": missing steps: that 000... is a codeword, and why the smallest distance over pairs equals the smallest non-zero weight.
3. Undefined: medium. "weight": never defined (I guessed "number of 1s").
4. Flow: good.
5. Teaching: example after rule; reason only in parentheses.
6. Retell: in a linear code d_min = fewest 1s in a non-zero codeword (ch3:xor-two-codewords-get-a-codeword).

### ch3:check-d-min-e5a4 (quick check)
Could I answer? Yes: B, 2. No findings.

### ch3:one-extra-bit-makes-the-count-of-1s-even
1. Lost: none.
2. Implied: medium. "Here is the full C(5, 4) code from the slide. The last bit of each codeword is the parity bit.": no table is in the text.
3. Undefined: low. Model "a3 a2 a1 a0, r0": names defined only on the next slide.
4. Flow: good.
5. Teaching: rule without a concrete codeword in the text.
6. Retell: the parity bit makes the total count of 1s even (ch3:one-extra-bit-makes-the-count-of-1s-even).

### ch3:add-everything-mod-2
1. Lost: none.
2. Implied: none.
3. Undefined: low. "b_3 b_2 b_1 b_0 q_0": why received bits get new letters, and q for the parity bit, is not said.
4. Flow: good.
5. Teaching: worked example given; clear.
6. Retell: r_0 is the data sum mod 2; the receiver's syndrome is the sum of all five mod 2 (ch3:add-everything-mod-2).

### ch3:what-parity-catches-and-what-it-misses
1. Lost: none.
2. Implied: medium. "The table is the slide's five cases: tap a row to replay it": the table is only in the model.
3. Undefined: none.
4. Flow: good.
5. Teaching: medium. "Parity detects any odd number of errors and never an even number.": generalised from five cases; the reason (each flip toggles even/odd) is not stated here (it appears in the next quick check).
6. Retell: parity catches odd numbers of flips and misses even numbers (ch3:what-parity-catches-and-what-it-misses).

### ch3:check-parity-3fbe (quick check)
Could I answer? Yes: C. No findings.

### ch3:parity-on-every-row-and-every-column
1. Lost: none. I verified rows (1, 1, 0, 1) and column row 01010101.
2-3. None.
4. Flow: good seam ("One parity bit is weak because two errors cancel").
5. Teaching: concrete step-through; good.
6. Retell: 2D parity adds a parity bit per row and a parity row under the columns (ch3:parity-on-every-row-and-every-column).

### ch3:what-2d-parity-catches-and-what-it-misses
1. Lost: none.
2. Implied: low. "The four panels use the slide's block.": panels only in the model.
3. Undefined: none.
4. Flow: good.
5. Teaching: medium. "Two or three errors always break at least one row or column, so they are always detected.": no reason given (the rectangle reason is given for four).
6. Retell: 2D parity detects 1 to 3 errors and misses four at rectangle corners (ch3:what-2d-parity-catches-and-what-it-misses).

### ch3:check-2d-parity-a477 (quick check)
Could I answer? Yes: D.
2. Implied: low. "C: The slides say that 1, 2 or 3 errors are always detected.": cites authority, not a reason.

### ch3:rotate-a-codeword-still-a-codeword
1. Lost: medium. "Below is the textbook's C(7, 4) CRC code (Table 3.3)." and "Both are in the table": no table in the text, so I cannot check the claim.
2. Implied: as above.
3. Undefined: low. "LANs and WANs", "Ethernet frame".
4. Flow: good.
5. Teaching: rotation example given.
6. Retell: rotating a cyclic codeword gives another codeword; CRC is such a code (ch3:rotate-a-codeword-still-a-codeword).

### ch3:make-the-codeword-divide-exactly
1. Lost: none.
2. Implied: medium. "Adding the remainder is the same as subtracting it, so the result divides exactly": missing that dividend = quotient × divisor + remainder, and that the r appended zeros make room so the remainder does not touch the data.
3. Undefined: low. "divisor (also called the generator)": "generator" already meant the encoder box at ch3:the-receiver-can-only-spot-invalid-codewords.
4. Flow: low. The "Worked example." heading holds no numbers, only the receiver rule.
5. Teaching: no concrete division here (deferred to next slide).
6. Retell: append r zeros, divide mod 2, replace the zeros by the remainder; the receiver's zero syndrome means accept (ch3:make-the-codeword-divide-exactly).

### ch3:1001-divided-by-1011-step-by-step
1. Lost: none; I re-did the division and got 110, quotient 1010.
2. Implied: low. "this is a C(7, 4) code": n = 4 + 3 = 7 is inferred.
3. Undefined: low. "multiply = AND": AND is not defined, and where multiplication enters is not said.
4. Flow: good.
5. Teaching: step by step; clear.
6. Retell: 1001 with divisor 1011 gives remainder 110 and codeword 1001110 (ch3:1001-divided-by-1011-step-by-step).

### ch3:the-crc-division-machine
1. Lost: medium. "This is the receiver's side of the division you just watched.": the receiver's division is taught on the next slide (ch3:zero-syndrome-or-not), so this slide uses results before their method.
2. Implied: medium. "The right-hand case is the rare one": both cases and all their numbers are only in the model. "Adding a multiple of the divisor": mod-2 multiple not defined.
3. Undefined: "multiple of the divisor".
4. Flow: medium (above). Also repeats ch3:make-the-codeword-divide-exactly.
5. Teaching: low. Title "The CRC division machine" and label "Your turn", but the model says the machine is in Practice; no task, no Remember.
6. Retell: CRC misses errors whose pattern is a shifted divisor (ch3:the-crc-division-machine).

### ch3:zero-syndrome-or-not
1. Lost: medium. "The division now ends with syndrome 011.": no working, and which bit flipped is shown only "(in red)". I worked it myself and got 011.
2. Implied: as above.
3. Undefined: none.
4. Flow: low. "without appending anything" repeats the two previous slides.
5. Teaching: step 2 gives a result without the process.
6. Retell: 1001110 gives syndrome 000 (accept), 1000110 gives 011 (discard) (ch3:zero-syndrome-or-not).

### ch3:check-mod-2-division-6b9f (quick check)
Could I answer? Yes: B. No findings.

### ch3:check-syndrome-c7c7 (quick check)
Could I answer? Yes, by doing the division (got 001).
2. Implied: medium. "The valid part divides exactly, so what remains is the error itself" and hint "Mod-2 division is linear": that the remainder of a sum is the sum of remainders is never taught; "linear" was defined only for codes. Low: "one flipped bit always shows with this divisor": the rule is taught later (ch3:which-errors-a-generator-always-catches).

### ch3:bits-as-a-polynomial
1. Lost: high. "dataword x^3 + 1 (1001) divided by x^3 + x + 1 (1011) leaves the remainder x^2 + x (110)": false as written. 1001 ÷ 1011 leaves 0010 = x. The division is of x^6 + x^3 (1001000), the dataword times x^3; that step is missing.
2. Implied: "The slide's example is the same division you just did": the appended-zeros step is not translated into polynomial form.
3. Undefined: medium. "degree": first stated only in the Remember ("The degree is the number of bits minus 1"), and used next slide as known.
4. Flow: good.
5. Teaching: concrete 1000011 case first; good.
6. Retell: bits are polynomial coefficients, 1000011 = x^6 + x + 1 (ch3:bits-as-a-polynomial).

### ch3:the-generators-in-real-use
1. Lost: none.
2. Implied: none.
3. Undefined: low. "ATM header", "ATM AAL", "HDLC", "LANs"; the CRC-32 bit pattern is given nowhere.
4. Flow: good.
5. Teaching: low. "both its leftmost and rightmost bits must be 1": no reason.
6. Retell: CRC-n has degree n and n + 1 generator bits; a generator starts and ends with 1 (ch3:the-generators-in-real-use).

### ch3:which-errors-a-generator-always-catches
1. Lost: medium. "every qualified generator (at least 2 bits, rightmost bit 1)": the previous slide's rule was leftmost and rightmost 1; which condition matters is unclear. "qualified" is not defined.
2. Implied: "The slides give four rules.": I count single, odd, burst (three cases) and hardware; the four are not named.
3. Undefined: low. "shift registers"; "divisible by 11" (binary eleven, not stated as binary).
4. Flow: good.
5. Teaching: medium. "a polynomial is divisible by x + 1 exactly when it has an even number of terms" and the burst probabilities are given with no reason and no concrete generator first.
6. Retell: bursts L ≤ r are always caught; L = r + 1 with 1 − (½)^(r−1); longer with 1 − (½)^r (ch3:which-errors-a-generator-always-catches).

### ch3:evaluating-crc-32
1. Lost: none.
2. Implied: none.
3. Undefined: low. "Ethernet frame".
4. Flow: good.
5. Teaching: wording low. "(½)^31 ≈ 465 × 10^−12": (½)^31 ≈ 4.657 × 10^−10, which rounds to 466.
6. Retell: CRC-32 catches all bursts up to 32 and misses longer ones about once in 10^10 (ch3:evaluating-crc-32).

### ch3:check-burst-probability-df44 (quick check)
Could I answer? Yes: B. No findings.

### ch3:add-it-all-up-send-the-complement
1. Lost: none; arithmetic checks.
2. Implied: low. "the result should be all 1s": why sum plus its complement is all 1s is not said.
3. Undefined: low. "The traditional checksum": contrasted with nothing.
4. Flow: good.
5. Teaching: shopping-bill case, then step-through; good.
6. Retell: the sender sends the complement of the wrapped sum; the receiver's wrapped total complemented is 0 for accept (ch3:add-it-all-up-send-the-complement).

### ch3:the-16-bit-algorithm
1. Lost: medium. "one's complement arithmetic", "Sum AND 0000FFFF", hex values: hexadecimal, AND and one's complement are not defined.
2. Implied: low. "Below is the slide's flowchart": only in the model; the text gives no worked numbers.
3. Undefined: "one's complement", "AND", "0000FFFF", hex.
4. Flow: good.
5. Teaching: rule without numbers in the text.
6. Retell: the Internet checksum sums 16-bit words, folds carries with Left + Right, and complements (ch3:the-16-bit-algorithm).

### ch3:16-bit-checksum-at-sender-and-receiver
1. Lost: none.
2. Implied: low. "(b) The complement is 0xFFFD": no working shown.
3-4. Fine.
5. Teaching: reason for (c) given; good.
6. Retell: equal and opposite changes cancel in the sum and go undetected (ch3:16-bit-checksum-at-sender-and-receiver).

### ch3:check-checksum-fe71 (quick check)
Could I answer? Yes: A, 2. No findings.

### ch3:fix-it-without-asking-again
1. Lost: none.
2. Implied: none.
3. Undefined: low. "round trip", "retransmission", "packet": not defined in the module.
4. Flow: good seam ("So far the receiver only threw bad data away").
5. Teaching: reason given.
6. Retell: FEC corrects at the receiver, useful on long-delay links and real-time media (ch3:fix-it-without-asking-again).

### ch3:d-min-2t-1
1. Lost: none.
2. Implied: low. "Two territories of radius t need the codewords at least 2t + 1 apart": why 2t is not enough is not said.
3-4. Fine.
5. Teaching: reason by picture; good.
6. Retell: correcting t errors needs d_min = 2t + 1 (ch3:d-min-2t-1).

### ch3:check-correction-ba2c (quick check)
Could I answer? Yes: B. No findings.

### ch3:how-many-parity-bits
1. Lost: none.
2. Implied: none.
3. Undefined: none.
4. Flow: low. "m data bits": the data length was k up to now; the switch is not announced.
5. Teaching: reason for 2^r ≥ m + r + 1 given; good.
6. Retell: use the smallest r with 2^r ≥ m + r + 1 (ch3:how-many-parity-bits).

### ch3:parity-bits-at-1-2-4-8
1. Lost: medium. "Number the codeword positions from the right": earlier positions were counted from the left (ch3:check-burst-length-1504, ch3:the-crc-division-machine model "bits 3, 5 and 6").
2. Implied: none.
3. Undefined: medium. "Each parity bit r_i": r was the number of parity bits; now r_i names a bit by its position, and "a 1 in the i's place" means the place worth i. "bit [1 + log_2(i)] of the position": bit numbering not stated.
4. Flow: good.
5. Teaching: lists before the payoff; reason given.
6. Retell: parity bits sit at 1, 2, 4, 8 and each position is checked by a unique set of them (ch3:parity-bits-at-1-2-4-8).

### ch3:the-sender-1001101
1. Lost: none; I got 10011100101.
2. Implied: low. "r_1 covers 3, 5, 7, 9, 11": the previous slide said r_1 checks 1, 3, 5, ...; that the parity bit is computed over the others is not said.
3-4. Fine.
5. Teaching: concrete; good.
6. Retell: data 1001101 becomes codeword 10011100101 (ch3:the-sender-1001101).

### ch3:the-receiver-find-and-fix-the-bad-bit
1. Lost: none; I checked P1 to P8.
2. Implied: low. "They hold an odd number of 1s": the bit values at each position are not listed.
3. Undefined: low. "P8 P4 P2 P1": relation to r_1 ... r_8 not stated.
4-5. Fine.
6. Retell: syndrome 0111 = 7 points to the bad bit (ch3:the-receiver-find-and-fix-the-bad-bit).

### ch3:encode-corrupt-correct
1. Lost: none.
2. Implied: low. "(or points at a position that does not exist)": why (syndromes 12 to 15 in an 11-bit code) is not said.
5. Teaching: model only; text is instructions.
6. Retell: two errors make Hamming flip a wrong bit (ch3:encode-corrupt-correct).

### ch3:check-hamming-syndrome-d769 (quick check)
Could I answer? Yes: C.
2. Implied: low. "Syndrome P4 P2 P1": that this is a 7-bit code with no P8 is not stated.

### ch3:how-far-does-a-2-ms-burst-reach
2. Implied: medium. The B1 rates (1500 bps, 12 kbps, 100 kbps, 100 Mbps) are only in the model.
6. Retell: practice of bits = rate × duration (ch3:how-far-does-a-2-ms-burst-reach).

### ch3:how-many-bits-does-the-noise-hit
No findings (this is where the prefixes are finally defined; see ch3:why-bursts-are-the-common-case).

### ch3:codewords-and-distances
2. Implied: medium. The B2 questions are only in the model.

### ch3:distances-and-d-min
3. Undefined: low. "t = ⌊(d_min − 1)/2⌋": floor notation not defined in any slide text.

### ch3:find-the-parity-bit
2. Implied: medium. B3 data only in the model.

### ch3:even-and-odd-parity
No findings.

### ch3:generate-a-crc-codeword
2. Implied: medium. "The divisor has 5 bits": the dataword and divisor are not in the text (they appear only in the ch3:the-crc-division-machine model, "B4 101001111/10111"). I verified the model's answer 0101.

### ch3:sender-and-receiver
No findings.

### ch3:choosing-a-generator
2. Implied: medium. The B5 questions are only in the model.

### ch3:swapped-data-items
2. Implied: medium. "Think before you answer": the question is only in the model.
5. Teaching: low. "CRC can, because bit positions matter in division.": asserted, never shown.

### ch3:wrapped-sums-and-complements
No findings.

### ch3:sizing-a-hamming-code
3. Undefined: medium. "Use n = 2^r − 1 and k = n − r": this formula is taught on no earlier slide.

### ch3:parity-bits-and-bad-bits
No findings.

### ch3:five-tools-one-job
5. Teaching: low. "Hamming ... Misses: 2 errors: it flips a good bit": that a d_min = 3 code could instead detect 2 errors (by ch3:d-min-decides-what-a-code-can-detect) is not reconciled.
6. Retell: four methods detect; Hamming corrects (ch3:five-tools-one-job).

### ch3:check-pick-the-method-bff5 (quick check)
Could I answer? Yes: C, but only from the bare assertion at ch3:swapped-data-items.
3. Undefined: low. "each bit's position changes its weight in the division": "weight" in a new sense (it meant count of 1s at ch3:xor-two-codewords-get-a-codeword).

### ch3:practice-s2
2. Implied: low. "see the Practice part of this file" and "P3-8": no exercise in the module is tied to P3-8, and the book questions are not given.

## Findings table

| # | Slide id | Severity | Kind | Quote | What is missing |
|---|---|---|---|---|---|
| 1 | ch3:error-detection-and-correction | low | undefined | "Module 1 gave you frames" | what a frame is |
| 2 | ch3:one-bit-or-a-burst | medium | lost | "bits 4, 5 and 8 of a 16-bit unit" | numbering direction and start |
| 3 | ch3:one-bit-or-a-burst | low | implied | "The figure above draws it." | figure only in model |
| 4 | ch3:one-bit-or-a-burst | low | undefined | "data unit" | definition |
| 5 | ch3:why-bursts-are-the-common-case | medium | undefined | "at 1 kbps ... at 1 Mbps" | prefixes defined only at slide 81 |
| 6 | ch3:check-burst-length-1504 | low | implied | "The corrupted bits are positions 4, 6 and 7" | counting from the left assumed |
| 7 | ch3:send-a-little-extra-so-the-receiver-can | medium | implied | "computes the redundant bits 1011101" | how they are computed |
| 8 | ch3:send-a-little-extra-so-the-receiver-can | low | implied | "On the slide ... ("OK?")" | figure not shown |
| 9 | ch3:is-it-wrong-versus-where-is-it-wrong | medium | implied | "The number of possibilities grows fast" | numbers only in model; "C(8,e)" unexplained |
| 10 | ch3:is-it-wrong-versus-where-is-it-wrong | low | teaching | "so it needs far more redundant bits" | no concrete case in text |
| 11 | ch3:datawords-become-codewords | low | undefined | "chosen by a CRC generator of degree r" (model) | CRC, degree come later |
| 12 | ch3:the-receiver-can-only-spot-invalid-codewords | low | wording | "a generator turns each k-bit dataword" | "generator" later means CRC divisor |
| 13 | ch3:a-tiny-code-c-3-2 | medium | undefined | "C(3, 2)" | notation C(n, k) |
| 14 | ch3:a-tiny-code-c-3-2 | low | implied | "A code detects only the errors it was designed for." | what "designed for" means |
| 15 | ch3:a-tiny-code-c-3-2 | low | implied | "catches every single-bit error" | only one case shown in text |
| 16 | ch3:check-block-code-d9f3 | low | flow | "Nothing on this slide asks for retransmission" | retransmission not yet introduced |
| 17 | ch3:count-the-bits-that-differ | medium | undefined | "XOR the words" / "⊕" | XOR defined only at slide 56 |
| 18 | ch3:d-min-decides-what-a-code-can-detect | low | wording | "d_min = s + 1" | argument gives "at least" |
| 19 | ch3:d-min-decides-what-a-code-can-detect | low | implied | "Picture each valid codeword with a circle" | figure only in model |
| 20 | ch3:xor-two-codewords-get-a-codeword | medium | undefined | "the weight of their XOR" | weight |
| 21 | ch3:xor-two-codewords-get-a-codeword | medium | implied | "which is itself a codeword" | zero codeword; why min pair = min weight |
| 22 | ch3:one-extra-bit-makes-the-count-of-1s-even | medium | implied | "Here is the full C(5, 4) code from the slide." | table absent |
| 23 | ch3:one-extra-bit-makes-the-count-of-1s-even | low | undefined | "a3 a2 a1 a0, r0" (model) | defined next slide |
| 24 | ch3:add-everything-mod-2 | low | undefined | "b_3 b_2 b_1 b_0 q_0" | why new letters |
| 25 | ch3:what-parity-catches-and-what-it-misses | medium | implied | "The table is the slide's five cases: tap a row" | table only in model |
| 26 | ch3:what-parity-catches-and-what-it-misses | medium | teaching | "Parity detects any odd number of errors and never an even number." | reason not given |
| 27 | ch3:what-2d-parity-catches-and-what-it-misses | medium | teaching | "Two or three errors always break at least one row or column" | reason |
| 28 | ch3:what-2d-parity-catches-and-what-it-misses | low | implied | "The four panels use the slide's block." | panels only in model |
| 29 | ch3:check-2d-parity-a477 | low | implied | "The slides say that 1, 2 or 3 errors are always detected." | reason instead of authority |
| 30 | ch3:rotate-a-codeword-still-a-codeword | medium | implied | "Below is the textbook's C(7, 4) CRC code (Table 3.3)." | table absent; claim unverifiable |
| 31 | ch3:rotate-a-codeword-still-a-codeword | low | undefined | "LANs and WANs" | definition |
| 32 | ch3:make-the-codeword-divide-exactly | medium | implied | "Adding the remainder is the same as subtracting it, so the result divides exactly" | dividend = quotient × divisor + remainder |
| 33 | ch3:make-the-codeword-divide-exactly | low | flow | "Worked example." | heading with no example |
| 34 | ch3:make-the-codeword-divide-exactly | low | undefined | "divisor (also called the generator)" | clash with slide 41 |
| 35 | ch3:1001-divided-by-1011-step-by-step | low | undefined | "multiply = AND" | AND; role of multiplication |
| 36 | ch3:1001-divided-by-1011-step-by-step | low | implied | "this is a C(7, 4) code" | n = 7 inferred |
| 37 | ch3:the-crc-division-machine | medium | flow | "This is the receiver's side of the division you just watched." | receiver division taught on next slide |
| 38 | ch3:the-crc-division-machine | medium | implied | "The right-hand case is the rare one" | both cases only in model |
| 39 | ch3:the-crc-division-machine | low | undefined | "Adding a multiple of the divisor" | mod-2 multiple |
| 40 | ch3:the-crc-division-machine | low | teaching | "The CRC division machine" / "Your turn" | no machine, no task, no Remember |
| 41 | ch3:zero-syndrome-or-not | medium | implied | "The division now ends with syndrome 011." | working; which bit ("in red") |
| 42 | ch3:zero-syndrome-or-not | low | flow | "without appending anything" | repeats two earlier slides |
| 43 | ch3:check-syndrome-c7c7 | medium | implied | "The valid part divides exactly, so what remains is the error itself" | linearity of remainder not taught |
| 44 | ch3:check-syndrome-c7c7 | low | implied | "one flipped bit always shows with this divisor" | rule taught later |
| 45 | ch3:bits-as-a-polynomial | high | lost | "dataword x^3 + 1 (1001) divided by x^3 + x + 1 (1011) leaves the remainder x^2 + x" | false: dividend is x^6 + x^3; ×x^3 step missing |
| 46 | ch3:bits-as-a-polynomial | medium | undefined | "The degree is the number of bits minus 1." | degree only in Remember |
| 47 | ch3:the-generators-in-real-use | low | teaching | "both its leftmost and rightmost bits must be 1" | reason |
| 48 | ch3:the-generators-in-real-use | low | undefined | "ATM header", "ATM AAL", "HDLC" | definitions; CRC-32 pattern |
| 49 | ch3:which-errors-a-generator-always-catches | medium | lost | "every qualified generator (at least 2 bits, rightmost bit 1)" | conflicts with slide 63 rule; "qualified" |
| 50 | ch3:which-errors-a-generator-always-catches | medium | teaching | "divisible by x + 1 exactly when it has an even number of terms" | reasons; no concrete case first |
| 51 | ch3:which-errors-a-generator-always-catches | low | wording | "The slides give four rules." | which four |
| 52 | ch3:which-errors-a-generator-always-catches | low | undefined | "shift registers", "divisible by 11" | definitions; binary |
| 53 | ch3:evaluating-crc-32 | low | wording | "(½)^31 ≈ 465 × 10^−12" | rounds to 466 |
| 54 | ch3:evaluating-crc-32 | low | undefined | "Ethernet frame" | definition |
| 55 | ch3:add-it-all-up-send-the-complement | low | implied | "the result should be all 1s" | why |
| 56 | ch3:add-it-all-up-send-the-complement | low | undefined | "The traditional checksum" | contrast |
| 57 | ch3:the-16-bit-algorithm | medium | undefined | "one's complement arithmetic", "Sum AND 0000FFFF" | hex, AND, one's complement |
| 58 | ch3:the-16-bit-algorithm | low | implied | "Below is the slide's flowchart" | only in model |
| 59 | ch3:16-bit-checksum-at-sender-and-receiver | low | implied | "(b) The complement is 0xFFFD" | working |
| 60 | ch3:fix-it-without-asking-again | low | undefined | "round trip", "packet" | definitions |
| 61 | ch3:d-min-2t-1 | low | implied | "need the codewords at least 2t + 1 apart" | why 2t fails |
| 62 | ch3:how-many-parity-bits | low | flow | "m data bits" | switch from k |
| 63 | ch3:parity-bits-at-1-2-4-8 | medium | undefined | "Each parity bit r_i", "bit [1 + log_2(i)]" | r reused; bit numbering |
| 64 | ch3:parity-bits-at-1-2-4-8 | medium | lost | "Number the codeword positions from the right" | reverses earlier left numbering |
| 65 | ch3:the-sender-1001101 | low | implied | "r_1 covers 3, 5, 7, 9, 11" | own position excluded, not said |
| 66 | ch3:the-receiver-find-and-fix-the-bad-bit | low | implied | "They hold an odd number of 1s" | bit values per position |
| 67 | ch3:the-receiver-find-and-fix-the-bad-bit | low | undefined | "P8 P4 P2 P1" | relation to r_i |
| 68 | ch3:encode-corrupt-correct | low | implied | "(or points at a position that does not exist)" | why |
| 69 | ch3:check-hamming-syndrome-d769 | low | implied | "Syndrome P4 P2 P1" | 7-bit code assumed |
| 70 | ch3:how-far-does-a-2-ms-burst-reach | medium | implied | B1 rates | only in model |
| 71 | ch3:codewords-and-distances | medium | implied | B2 questions | only in model |
| 72 | ch3:distances-and-d-min | low | undefined | "t = ⌊(d_min − 1)/2⌋" | floor notation |
| 73 | ch3:find-the-parity-bit | medium | implied | B3 data | only in model |
| 74 | ch3:generate-a-crc-codeword | medium | implied | "The divisor has 5 bits" | dataword and divisor not in text |
| 75 | ch3:choosing-a-generator | medium | implied | B5 questions | only in model |
| 76 | ch3:swapped-data-items | medium | implied | "Think before you answer" | question only in model |
| 77 | ch3:swapped-data-items | low | teaching | "CRC can, because bit positions matter in division." | never shown |
| 78 | ch3:sizing-a-hamming-code | medium | undefined | "Use n = 2^r − 1 and k = n − r" | formula never taught |
| 79 | ch3:five-tools-one-job | low | teaching | "2 errors: it flips a good bit" | not reconciled with d_min = 3 detecting 2 |
| 80 | ch3:check-pick-the-method-bff5 | low | undefined | "changes its weight in the division" | "weight" in a new sense |
| 81 | ch3:practice-s2 | low | implied | "see the Practice part of this file", "P3-8" | no exercise tied to P3-8 |

## Counts

By severity: high 1, medium 31, low 49 (total 81).

By kind: implied 35, undefined 25, teaching 8, flow 5, lost 4, wording 4.

## Five worst places

1. ch3:bits-as-a-polynomial: "dataword x^3 + 1 (1001) divided by x^3 + x + 1 (1011) leaves the remainder x^2 + x (110)". False as written; the divided polynomial is x^6 + x^3, and the multiply-by-x^3 step is missing.
2. ch3:the-crc-division-machine: "This is the receiver's side of the division you just watched." Receiver results are shown before the receiver division is taught (ch3:zero-syndrome-or-not), and both cases exist only in the model.
3. ch3:parity-bits-at-1-2-4-8: "Number the codeword positions from the right". Earlier slides counted from the left (ch3:one-bit-or-a-burst, ch3:check-burst-length-1504) without ever stating it.
4. ch3:sizing-a-hamming-code: "Use n = 2^r − 1 and k = n − r". A formula used in practice that no slide teaches.
5. ch3:which-errors-a-generator-always-catches: "every qualified generator (at least 2 bits, rightmost bit 1)". Conflicts with the rule one slide earlier, and the rules that follow come with no reason and no concrete case.
