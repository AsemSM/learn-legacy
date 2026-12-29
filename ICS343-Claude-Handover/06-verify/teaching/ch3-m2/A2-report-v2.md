# A2 mastery, ch3 module 2 (v2)

Answers were written from the module text only, saved before the keys file was opened, then graded against A2-keys.json.

## Answers and grading

| Item | My answer | Slides used | Key | Result |
|---|---|---|---|---|
| Q3-5 | A | ch3:one-bit-or-a-burst | A | correct |
| Q3-6 | XOR | ch3:xor-two-codewords-get-a-codeword | XOR | correct |
| Q3-7 | k 20, n 25, r 5, 5 redundant | ch3:datawords-become-codewords, ch3:codewords-and-distances | same | correct |
| Q3-8 | 256 valid, 768 invalid | ch3:datawords-become-codewords | same | correct |
| Q3-9 | A | ch3:d-min-decides-what-a-code-can-detect | A | correct |
| Q3-10 | 3 | ch3:d-min-decides-what-a-code-can-detect | 3 | correct |
| Q3-11 | k 4, n 7 | ch3:how-many-parity-bits | same | correct |
| Q3-12 | 3 zeros, remainder 3, divisor 4 | ch3:make-the-codeword-divide-exactly, ch3:1001-divided-by-1011-step-by-step | same | correct |
| Q3-13 | 101 | ch3:which-errors-a-generator-always-catches, ch3:choosing-a-generator | 101 | correct |
| Q3-14 | 10111, 101101 | same | same | correct |
| Q3-15 | 1; 0.96875; 0.984375 (r = 6) | ch3:the-generators-in-real-use, ch3:which-errors-a-generator-always-catches | same | correct |
| Q3-16 | A | ch3:swapped-data-items | A | correct |
| Q3-17 | True, when the wrapped sum is all 1s; all-zero data gives 1111 | ch3:add-it-all-up-send-the-complement | T, T, F | correct |
| P3-3 | 3, 24, 200, 200,000 | ch3:how-far-does-a-2-ms-burst-reach | same | correct |
| P3-4 | 00000, 11100, 01100, complements | ch3:count-the-bits-that-differ | same | correct (answers leaked, see below) |
| P3-5 | A | ch3:xor-two-codewords-get-a-codeword | A | correct |
| P3-6 | 1, 2, 5, 0 | ch3:codewords-and-distances | same | correct |
| P3-7 | 1011000 yes; 1101001 yes | ch3:rotate-a-codeword-still-a-codeword, ch3:zero-syndrome-or-not | same | correct (answers leaked) |
| P3-8 | yes; yes; 0.9921875; 0.99609375 | ch3:choosing-a-generator | same | correct |
| P3-9 | 0, 0, 1, 0 | ch3:find-the-parity-bit | same | correct (answers leaked) |
| P3-10 | 1010011110000, 0101, 1010011110101 | ch3:generate-a-crc-codeword | same | correct (answers leaked) |
| CA3-B7 | r 4, 14 bits | ch3:sizing-a-hamming-code | same | correct |

Score: 22 of 22 items, 54 of 54 parts. Clean score, excluding the 4 items whose answers were visible in the packet: 18 of 18.

NOT IN DECK: none.

## Where the text made items harder

- P3-7 (ch3:rotate-a-codeword-still-a-codeword): "The table is the textbook's C(7, 4) CRC code (Table 3.3)". The table is absent, so "is it in the table?" had to be settled by dividing 1101001 by 1011 (remainder 000) with the method of ch3:zero-syndrome-or-not. A student who has not reached that slide cannot answer.
- Q3-12: the deck states divisor bits → remainder bits ("The divisor has 4 bits, so every remainder fits in 3 bits"); the reverse (remainder 3, so divisor 4) is left to the reader. Easy, but not said.
- Q3-15: needs r from a 7-bit generator; the rule "r is the degree, one less than the number of bits" is clear (ch3:choosing-a-generator).

## Misses traced to slides

No misses. Each item maps to a slide that teaches it directly; most book items are also worked as class activities on the slides (B1 to B7), so the test mostly measures recall of worked answers.

## Packet defects (test tooling, not module text)

1. Answer leak: the "ans" field is not in KEY_FIELDS of tests/teaching_agents/make_packet.py, so P3-4, P3-7, P3-9 and P3-10 ship their answers in A2-packet.md. P3-7's select options also name the dataword ("Yes (dataword 1011)").
2. Position bias: every keyed single choice is option index 0 (11 of 11, across the 5 MCQs and 6 select parts), the multi-choice Q3-14 key is [0, 1], and the packet does not shuffle. Always picking the first option scores full marks on all of them.
3. Q3-17 lost its statements: "st" is stripped as a key field, so the packet shows one question while the keys grade three true/false statements.
