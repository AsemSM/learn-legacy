# ch3b: 93 bank questions (Practice MCQs, Ch. 3 part 1). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

27. The figure shows a sent and a received data unit. What is the length of the burst error?  [FIGURE?]
   a) 4 bits
  *b) 6 bits
   c) 5 bits
   d) 8 bits
   why: The burst length runs from the first corrupted bit (bit 4) to the last corrupted bit (bit 9): 9 − 4 + 1 = 6 bits. Bits inside the burst need not all be wrong; only 4 are.

28. Which figure shows a burst error of length 5?  [PICTURE OPTIONS; FIGURE?]
  *a) 
   b) 
   c) 
   d) 
   why: (picture) corrupted bits 5 to 9 Count from the first to the last corrupted bit. Bits 5 to 9 give 9 − 5 + 1 = 5. The others are a single-bit error, a burst of 4 and a burst of 7.

29. What is the maximum number of bits a 2-ms burst of noise can corrupt at 12 kbps? (P3- 3)
  *a) 24 bits
   b) 6 bits
   c) 12 bits
   d) 240 bits
   why: Bits affected = rate × duration = 12,000 bit/s × 0.002 s = 24 bits.

30. A 2-ms burst of noise hits a 100-Mbps link. What is the maximum number of bits it can corrupt? (P3-3)
   a) 200 bits
   b) 2,000 bits
   c) 20,000 bits
  *d) 200,000 bits
   why: Bits affected = 100,000,000 bit/s × 0.002 s = 200,000 bits. Faster links lose more bits to the same noise.

31. A noise burst lasts 1/100 s. How many bits can it affect on a 1-Mbps link?
   a) 10 bits
  *b) 10,000 bits
   c) 100 bits
   d) 1,000 bits
   why: 1,000,000 bit/s × 0.01 s = 10,000 bits.

32. Why is a burst error more likely than a single-bit error?
  *a) Noise usually lasts longer than one bit time, so it hits several bits
   b) Single-bit errors are always corrected by the physical layer
   c) Burst errors are caused only by collisions
   d) Receivers count every error as a burst
   why: A bit lasts a very short time (1 µs at 1 Mbps). Noise usually lasts much longer, so it covers several bits.

33. How does a single-bit error differ from a burst error? (Q3-5)
   a) Single-bit: one byte changes; burst: one frame changes
   b) Single-bit errors happen only on wireless links
  *c) Single-bit: exactly one bit changes; burst: two or more bits change
   d) A burst error always changes consecutive bits only
   why: A single-bit error changes only one bit of the data unit. A burst error changes 2 or more bits, which need not be next to each other.

34. A receiver must correct 2 errors in an 8-bit data unit. How many possible error locations must it consider?
   a) 8
   b) 16
  *c) 28
   d) 64
   why: It must find which 2 of the 8 bits are wrong: C(8, 2) = 8 × 7 / 2 = 28 possibilities.

35. In a block code, a dataword is 20 bits and the codeword is 25 bits. What are k, n and r? (Q3-7)
   a) k = 25, n = 20, r = 5
   b) k = 20, n = 45, r = 25
   c) k = 5, n = 25, r = 20
  *d) k = 20, n = 25, r = 5
   why: k is the dataword size (20), n is the codeword size (25) and r = n − k = 5 redundant bits.

36. We add 2 redundant bits to each 8-bit dataword. How many valid codewords are there? (Q3-8)
   a) 1024
  *b) 256
   c) 768
   d) 10
   why: There is one valid codeword for each dataword: 2⁸ = 256.

37. We add 2 redundant bits to each 8-bit dataword. How many invalid codewords are there? (Q3-8)
   a) 256
   b) 1024
  *c) 768
   d) 512
   why: Codewords are 10 bits, so there are 2¹⁰ = 1024 patterns. 1024 − 256 valid = 768 invalid.

38. In the code of Table 3.1 (00→000, 01→011, 10→101, 11→110), the sender sends 011 and the receiver gets 000. What happens?  [FIGURE?]
   a) 000 is invalid, so it is discarded
   b) The receiver corrects it back to 011
   c) The receiver asks for 01 again
  *d) 000 is valid, so the receiver wrongly extracts 00
   why: Two bits changed and turned one valid codeword into another valid codeword (000). The receiver cannot see the error and extracts 00.

39. In the code of Table 3.1 (00→000, 01→011, 10→101, 11→110), the receiver gets 111. What happens?  [FIGURE?]
   a) The receiver extracts 11
  *b) 111 is invalid, so it is discarded
   c) The receiver extracts 01
   d) The error goes undetected
   why: 111 is not in the table, so the receiver knows an error happened and discards it. This code only detects; it cannot correct.

40. What is the minimum Hamming distance of the code in the table?  [FIGURE?]
   a) 2
   b) 4
   c) 5
  *d) 3
   why: Compare every pair: d(00000, 01011) = 3, d(00000, 10101) = 3, d(00000, 11110) = 4, d(01011, 10101) = 4, d(01011, 11110) = 3, d(10101, 11110) = 3. The smallest is 3.

41. The code in the table is used for error detection only. Up to how many errors does it guarantee to detect?  [FIGURE?]
   a) 3
  *b) 2
   c) 4
   d) 1
   why: dmin = 3, and a code detects up to s errors when dmin = s + 1, so s = 3 − 1 = 2.

42. What is d(10101, 10000)? (P3-6)
   a) 1
  *b) 2
   c) 3
   d) 5
   why: 10101 ⊕ 10000 = 00101, which has 2 ones.

43. What is d(00000, 11111)? (P3-6)
   a) 0
   b) 1
   c) 4
  *d) 5
   why: 00000 ⊕ 11111 = 11111, which has 5 ones: every bit differs.

44. Using XOR, find d(10101, 11110).
   a) 2, because 10101 ⊕ 11110 = 01010
   b) 4, because 10101 ⊕ 11110 = 11011
  *c) 3, because 10101 ⊕ 11110 = 01011
   d) 5, because all bits differ
   why: XOR gives 1 where the bits differ: 10101 ⊕ 11110 = 01011. Count the 1s: 3.

45. What is the minimum Hamming distance of a code? (Q3-9)
   a) The number of redundant bits in each codeword
   b) The largest distance between any two codewords
  *c) The smallest Hamming distance between any two valid codewords
   d) The distance between a dataword and its codeword
   why: dmin is found by comparing every pair of valid codewords and taking the smallest distance.

46. To guarantee detection of all 2-bit errors, what minimum Hamming distance is needed? (Q3-10)
   a) 2
  *b) 3
   c) 4
   d) 5
   why: To detect up to s errors, dmin = s + 1 = 2 + 1 = 3.

47. A code has dmin = 4. Up to how many errors is it guaranteed to detect?
  *a) 3
   b) 2
   c) 4
   d) 1
   why: s = dmin − 1 = 4 − 1 = 3. Four errors could turn one codeword into another.

48. A system must correct up to 2 errors in each codeword. What minimum Hamming distance is required?
   a) 3
  *b) 5
   c) 4
   d) 6
   why: To correct t errors, dmin = 2t + 1 = 2 × 2 + 1 = 5.

49. A CRC code has dmin = 6 for the frame sizes used. Which statement is correct?
   a) It detects all errors of up to 6 bits
   b) It cannot detect all 3-bit errors
  *c) It detects all errors of up to 5 bits
   d) It detects every burst error of any length
   why: Guaranteed detection covers s = dmin − 1 = 5 errors. A 6-bit error can change one codeword into another.

50. A code guarantees detection of every 1-bit and every 2-bit error, but not of every 3-bit error. What is its minimum Hamming distance?
   a) 2
  *b) 3
   c) 4
   d) 5
   why: It detects up to s = 2 errors and no more, so dmin = s + 1 = 3. Three errors can reach another codeword.

51. What is the definition of a linear block code? (Q3-6)
   a) Every codeword has the same number of 1s
  *b) XOR of any two valid codewords gives another valid codeword
   c) Rotating any codeword gives another codeword
   d) Codewords are listed in increasing binary order
   why: Linear means closed under XOR. (Rotation giving another codeword is the cyclic property, which is extra.)

52. The code {00000, 01011, 10111, 11111} is not linear. Which XOR proves it? (P3-5)
  *a) 01011 ⊕ 10111 = 11100, which is not a codeword
   b) 00000 ⊕ 11111 = 11111, which is a codeword
   c) 01011 ⊕ 01011 = 00000, which is a codeword
   d) 10111 ⊕ 00000 = 10111, which is a codeword
   why: One counterexample is enough: 01011 ⊕ 10111 = 11100 is not in the set. The other choices show XORs that do give codewords, which proves nothing.

53. A linear code has the codewords {0000000, 1011000, 0110001, 1101001}. What is its dmin?
   a) 2
   b) 4
   c) 7
  *d) 3
   why: For a linear code, dmin is the smallest number of 1s in a nonzero codeword: weights are 3, 3 and 4, so dmin = 3.

54. What is (10011) ⊕ (11111), and what does the result show? (P3-4)
   a) 10011: XOR with all 1s changes nothing
   b) 11111: XOR with all 1s gives all 1s
  *c) 01100: XOR with all 1s gives the complement
   d) 00000: the two words are equal
   why: x ⊕ 1 = NOT x, so every bit flips: 10011 → 01100.

55. What is (10001) ⊕ (10001)? (P3-4)
  *a) 00000, since XOR of a word with itself is all 0s
   b) 10001, since XOR keeps the word
   c) 11111, since XOR inverts every bit
   d) 01110, since XOR flips the middle bits
   why: Equal bits give 0 in XOR, so any word XOR itself is all 0s.

56. Using even parity, find the parity bits for a. 1001011, b. 0001100, c. 1000000, d. 1110111 (P3-9).
   a) 1, 0, 1, 0
   b) 0, 0, 0, 1
  *c) 0, 0, 1, 0
   d) 1, 1, 0, 1
   why: Count the 1s: 1001011 has 4 → 0; 0001100 has 2 → 0; 1000000 has 1 → 1; 1110111 has 6 → 0. The parity bit makes the total count even.

57. A robot controller uses odd parity. What parity bit is added to the data 1010110?
  *a) 1
   b) 0
   c) 01
   d) It cannot be found
   why: 1010110 has four 1s (even). Odd parity needs an odd total, so the parity bit is 1.

58. A sensor sends the 7-bit data 1101101 with an even-parity bit appended. The receiver records 11010011. What does the receiver conclude?
   a) No error: the parity is still even
   b) Error: the parity bit itself is missing
   c) Nothing can be decided
  *d) Error: the number of 1s is odd
   why: 11010011 has 5 ones. With even parity the total must be even, so an error is detected.

59. Even parity is used. The codeword 11010101 1 is sent and bits 3 and 7 flip. What happens at the receiver?
   a) The error is detected
   b) The error is detected and corrected
  *c) The error is not detected
   d) The receiver asks for a resend at once
   why: Two flips keep the number of 1s even (each flip changes the count by 1, twice). The parity check passes, so the error is missed.

60. A burst error flips 5 bits of a byte protected by one even-parity bit. What does the parity check do?
   a) Misses it, because burst errors are never detected
  *b) Detects it, because an odd number of bits changed
   c) Corrects it
   d) Misses it, because more than one bit changed
   why: Five flips change the parity (odd number of changes), so the check fails and the error is detected. Parity never corrects.

61. In the parity-check code C(5, 4), the dataword 1011 is sent as 10111. Errors change a3 and r0, so 00110 arrives. What does the receiver do?
   a) Syndrome is 1, so it discards the word
  *b) Syndrome is 0, so it wrongly accepts 0011
   c) Syndrome is 0, so it accepts 1011
   d) It corrects the 2 bits
   why: 00110 has two 1s, so the syndrome is 0. The receiver accepts the first 4 bits, 0011, which is wrong: two errors cancel out.

62. In C(5, 4), the receiver gets 10011. What is the syndrome and the decision?
  *a) Syndrome 1: discard
   b) Syndrome 0: accept 1001
   c) Syndrome 1: accept 1001
   d) Syndrome 0: discard
   why: 10011 has three 1s (odd), so the syndrome is 1 and the word is discarded.

63. What is the minimum Hamming distance of a simple parity-check code?
   a) 1
  *b) 2
   c) 3
   d) 4
   why: Changing one data bit also changes the parity bit, so two valid codewords always differ in at least 2 bits: dmin = 2.

64. Which errors can a simple parity check always detect?
   a) Any even number of bit errors
   b) Any burst error
   c) Only errors in the parity bit
  *d) Any odd number of bit errors
   why: An odd number of flips makes the count of 1s odd, which the check sees. An even number of flips keeps it even and is missed.

65. The figure shows a received 2D even-parity block (shaded cells are parity bits). Which data bit is in error?  [FIGURE?]
   a) Row 2, column 4
   b) Row 3, column 5
   c) Row 1, column 5
  *d) Row 2, column 5
   why: Recount each row and column with its parity bit. Only row 2 (1011001 + 1) and column 5 have an odd number of 1s. The bad bit is where they cross: row 2, column 5.

66. The receiver checks this 2D even-parity block. What can it conclude?
  *a) An error is detected, but the bad bits cannot be located
   b) No error is present
   c) One bit is wrong and can be corrected
   d) Only the parity bits are wrong
   why: Columns 2 and 6 fail but every row passes (two errors in row 3 cancel in the row check). Failing checks show an error, but with no failing row the bits cannot be located.

67. Which error pattern can pass undetected through a 2D parity check?
   a) One error anywhere
   b) Two errors in different rows
   c) Three errors in the same row
  *d) Four errors at the corners of a rectangle
   why: With 4 errors at the corners of a rectangle, each affected row and each affected column has exactly 2 errors, so every check stays even.

68. A 4 × 4 block with 2D parity arrives. Only the Row 3 parity and the Column 1 parity fail. What does the receiver do?
  *a) Flips the bit at row 3, column 1
   b) Accepts the block as correct
   c) Flips all bits of row 3
   d) Flips the parity bits only
   why: One failing row and one failing column point to a single bad bit where they cross, so it can be corrected by flipping that bit.

69. Which block is a correct 2D even-parity block (shaded cells are parity bits)?  [PICTURE OPTIONS]
  *a) 
   b) 
   c) 
   d) 
   why: (picture) all checks even Row parities must be 1, 0, 1, column parities 0011 and the corner 0. The other blocks have a wrong row-2 parity, a wrong column-3 parity or a wrong corner bit.

70. 2D parity is added to a block of 4 rows × 7 data bits, including the corner parity bit. How many parity bits are added?
   a) 11
  *b) 12
   c) 8
   d) 28
   why: One bit per row (4) + one bit per column (7) + the corner bit (1) = 12.

71. In CRC, the dataword is 5 bits and the codeword is 8 bits. How many 0s are added to the dataword, and how long is the divisor? (Q3-12)
   a) 3 zeros; 3-bit divisor
   b) 4 zeros; 4-bit divisor
   c) 8 zeros; 5-bit divisor
  *d) 3 zeros; 4-bit divisor
   why: r = n − k = 8 − 5 = 3. The sender appends r = 3 zeros, and the divisor has r + 1 = 4 bits.

72. In CRC, the dataword is 5 bits and the codeword is 8 bits. What is the size of the remainder? (Q3-12)
   a) 4 bits
  *b) 3 bits
   c) 5 bits
   d) 8 bits
   why: The remainder is the redundancy: r = n − k = 3 bits (one bit shorter than the 4- bit divisor).

73. Which generator guarantees the detection of a single-bit error? (Q3-13)
   a) 100
  *b) 101
   c) 1
   d) 110
   why: The generator needs at least two terms and a 1 in its rightmost bit (x⁰ term). 101 = x² + 1 has both; 100 and 110 end in 0, and 1 has only one term.

74. Which generator does NOT guarantee the detection of an odd number of errors? (Q3-14)
   a) 10111
   b) 101101
  *c) 111
   d) 11
   why: To catch all odd-numbered errors, the generator must have x + 1 as a factor, which means an even number of 1s. 111 has three 1s; the others have an even number.

75. Which generator polynomial detects all odd numbers of bit errors?
   a) x⁸ + x⁶ + x³ + x² + 1
  *b) x⁴ + x³ + x² + 1
   c) x⁷ + x³ + 1
   d) x⁵ + x² + 1
   why: It needs the factor x + 1, i.e. an even number of terms. x⁴ + x³ + x² + 1 has 4 terms (= (x + 1)(x³ + x + 1)); the others have 5 or 3 terms.

76. The CRC generator is 1100101. What is the probability of detecting a burst error of length 5? (Q3-15)
   a) 0.969
  *b) 1 (all are detected)
   c) 0.984
   d) 0.5
   why: The generator has 7 bits, so r = 6. Every burst of length L ≤ r is detected, and 5 ≤ 6.

77. The CRC generator is 1100101. What is the probability of detecting a burst error of length 7? (Q3-15)
   a) 1 (all are detected)
   b) 0.984
  *c) 0.969
   d) 0.031
   why: r = 6 and L = 7 = r + 1, so the detection probability is 1 − (1/2)ʳ⁻¹ = 1 − (1/2)⁵ = 0.969.

78. The CRC generator is 1100101. What is the probability of detecting a burst error of length 10? (Q3-15)
   a) 0.969
  *b) 0.984
   c) 1 (all are detected)
   d) 0.016
   why: r = 6 and L = 10 > r + 1, so the detection probability is 1 − (1/2)ʳ = 1 − (1/2)⁶ = 0.984.

79. CRC-8 uses the generator 100000111. What is the probability of detecting a burst error of length 9? (P3-8)
   a) 0.996
  *b) 0.992
   c) 1 (all are detected)
   d) 0.998
   why: The 9-bit generator gives r = 8. L = 9 = r + 1, so P = 1 − (1/2)⁷ = 0.992.

80. CRC-8 (100000111) receives a frame with a burst error of length 6. Is it detected? (P3- 8)
   a) Only with probability 1 − (0.5)⁷
   b) Only with probability 1 − (0.5)⁸
  *c) Yes, always: the burst length is not more than r = 8
   d) No, bursts are never detected
   why: r = 8, and every burst with L ≤ r is detected. L = 6, so detection is certain.

81. CRC-8 (100000111) receives a frame with a burst error of length 15. What is the detection probability? (P3-8)
  *a) 0.996
   b) 0.992
   c) 1 (all are detected)
   d) 0.500
   why: r = 8 and L = 15 > r + 1, so P = 1 − (1/2)⁸ = 0.996.

82. The dataword is 101001111 and the divisor is 10111. What CRC codeword is sent? (P3- 10)
   a) 1010011110000
   b) 1010011111010
   c) 1010011110111
  *d) 1010011110101
   why: Append r = 4 zeros: 1010011110000. Divide by 10111 using XOR (modulo2). The remainder is 0101, so the codeword is 101001111 + 0101 = 1010011110101.

83. The figure shows the CRC division at the sender. What codeword is sent?  [FIGURE?]
  *a) 1010011
   b) 1010000
   c) 1010101
   d) 1001110
   why: Finish the last XOR step in the figure: the remainder is 011. The codeword is the dataword 1010 followed by the remainder: 1010011.

84. With the divisor 1011 (Table 3.3), what codeword is sent for the dataword 1001?  [FIGURE?]
  *a) 1001110
   b) 1001011
   c) 1001000
   d) 1001101
   why: Append r = 3 zeros: 1001000. Divide by 1011 using XOR (modulo-2). The remainder is 110, so the codeword is 1001 + 110 = 1001110.

85. The divisor is 1011. The receiver gets 1000110. What is the syndrome and the decision?
   a) Syndrome 000: accept 1000
  *b) Syndrome 011: discard
   c) Syndrome 011: accept 1000
   d) Syndrome 110: discard
   why: Divide the whole received word 1000110 by 1011 (no zeros are added at the receiver). The remainder is 011, not 000, so the word is discarded.

86. Which bit pattern cannot be used as a CRC generator?
   a) 1011
   b) 11
   c) 100000111
  *d) 1010
   why: A generator must end in 1 (have an x⁰ term). 1010 ends in 0, so it cannot even catch every single-bit error.

87. How many bits does the CRC-32 divisor have?
   a) 32
   b) 31
  *c) 33
   d) 64
   why: CRC-32 makes a 32-bit remainder, and the divisor is one bit longer than the remainder: 32 + 1 = 33 bits (degree-32 polynomial).

88. Which standard CRC from Table 3.4 is used in LANs?  [FIGURE?]
   a) CRC-8
  *b) CRC-32
   c) CRC-10
   d) CRC-16
   why: Table 3.4 lists CRC-32 for LANs (Ethernet). CRC-8 and CRC-10 are used in ATM, and CRC-16 in WAN link protocols.

89. Test the cyclic property of the code in Table 3.3: rotate the codeword 0101100 one bit to the left. What is the result? (P3-7a)  [FIGURE?]
   a) 0010110, which is also a codeword
   b) 1011001, which is not a codeword
  *c) 1011000, which is also a codeword
   d) 0101100, the same word
   why: Left rotation moves the leftmost 0 to the right end: 0101100 → 1011000, which is the codeword for 1011 in Table 3.3.

90. Test the linear property of the code in Table 3.3: what is 0010110 ⊕1111111? (P3-7b)  [FIGURE?]
   a) 1101000, which is not a codeword
   b) 0010110, the same word
   c) 1111111, which is also a codeword
  *d) 1101001, which is also a codeword
   why: XOR with all 1s flips every bit: 1101001, which is the codeword for 1101 in Table 3.3.

91. Which polynomial represents the bit pattern 10011?
   a) x⁴ + x³ + 1
   b) x³ + x + 1
   c) x⁵ + x² + x
  *d) x⁴ + x + 1
   why: The leftmost bit is x⁴. The 1s are at powers 4, 1 and 0: x⁴ + x + 1.

92. In CRC encoding, which part of the modulo-2 division is appended to the dataword?
  *a) The remainder
   b) The quotient
   c) The divisor
   d) The dividend
   why: The quotient is thrown away. The remainder replaces the appended zeros, so the codeword divides evenly.

93. Which operation does CRC use for subtraction in modulo-2 division?
   a) AND
   b) OR
  *c) XOR
   d) XNOR
   why: In modulo-2 arithmetic there are no carries or borrows; adding and subtracting are both XOR.

94. A CRC misses an error. What must be true about the error pattern?
  *a) It is exactly divisible by the generator
   b) It contains an odd number of bit errors
   c) It is shorter than the generator
   d) It occurs in the remainder only
   why: The received word is codeword ⊕ error. The codeword divides evenly, so the syndrome is 0 only when the error pattern also divides evenly by the generator.

95. Why is CRC widely used in LAN hardware?
   a) It can correct any burst error
   b) It needs no redundant bits
   c) It works without a divisor
  *d) Its division is fast and simple with shift registers
   why: Modulo-2 division needs only XOR gates and shift registers, so it runs at line speed in hardware. CRC detects errors; it does not correct them.

96. An industrial robot sends control frames over a noisy Ethernet line. Which method gives the strongest error detection?
   a) Simple parity
   b) 2D parity
  *c) CRC-32
   d) Traditional checksum
   why: CRC-32 detects all bursts up to 32 bits and almost all longer ones. Parity and checksums miss many multi-bit and burst errors.

97. A sender sends five 4-bit numbers: 7, 11, 12, 0, 6. Using the traditional (one's complement) checksum, what checksum is sent?
   a) 6
   b) 15
   c) 36
  *d) 9
   why: Sum = 36. Wrap the carries (one's complement, 4 bits): 6. Complement: 15 − 6 = 9. (36 = 2 × 16 + 4, so wrapped sum = 4 + 2 = 6.)

98. The receiver gets 7, 11, 12, 0, 6 and the checksum 9 (4-bit words). What does it find?
   a) Sum wraps to 6; complement is 9, so it rejects
   b) Sum is 45; complement is 2, so it rejects
   c) Sum wraps to 0; complement is 15, so it accepts
  *d) Sum wraps to 15; complement is 0, so it accepts
   why: 7 + 11 + 12 + 0 + 6 + 9 = 45 = 2 × 16 + 13. Wrap: 13 + 2 = 15 (1111). Complement of 15 is 0, so no error is detected.

99. Four 4-bit words are sent: 9, 13, 5, 8. What is the 4-bit one's-complement checksum?
   a) 5
  *b) 10
   c) 12
   d) 0
   why: Sum = 35. Wrap the carries (one's complement, 4 bits): 5. Complement: 15 − 5 = 10. (35 = 2 × 16 + 3, so wrapped sum = 3 + 2 = 5.)

100. A message has the 16-bit words 0x0800 0x0100 0xF244 0x0010 0x1000 (checksum field set to 0). What checksum is sent?
  *a) 0xF4AA
   b) 0x0B55
   c) 0xF5AB
   d) 0xFA54
   why: Add the words: 0x10B54. Wrap the carry back into the low 16 bits: 0x0B55. Complement it (FFFF − 0x0B55) to get 0xF4AA.

101. A message has the 16-bit words 0x0800 0x4A31 0x0001 0xA280 (checksum field set to 0). What checksum is sent?
   a) 0xF4B2
   b) 0x91EE
  *c) 0x0B4D
   d) 0x8A31
   why: Add the words: 0xF4B2. Wrap the carry back into the low 16 bits: 0xF4B2. Complement it (FFFF − 0xF4B2) to get 0x0B4D. No carry occurs here.

102. A message has the 16-bit words 0x45A2 0x0010 0x7F20 0x1248 (checksum field set to 0). What checksum is sent?
   a) 0xD71A
  *b) 0x28E5
   c) 0x45A2
   d) 0xC568
   why: Add the words: 0xD71A. Wrap the carry back into the low 16 bits: 0xD71A. Complement it (FFFF − 0xD71A) to get 0x28E5.

103. Two 16-bit data items are swapped during transmission. Can the traditional checksum detect this? (Q3-16)
   a) Yes, always
   b) Only if the two items are different
  *c) No, addition is commutative, so the sum does not change
   d) Only if the items are next to each other
   why: a + b = b + a, so the sum, and therefore the checksum, is the same in any order. (Fletcher and Adler checksums weight each word by its position to fix this.)

104. Can the value of a traditional checksum be all 0s? (Q3-17)
   a) No, a checksum is never 0
   b) Yes, but only when all data words are 0
   c) No, because 0 means no checksum
  *d) Yes, when the wrapped sum of the data is all 1s
   why: The checksum is the complement of the wrapped sum. If the sum is all 1s (e.g. 0xFFFF), its complement is all 0s.

105. A receiver adds all words and the checksum, then complements the result, and gets 0. What does this mean?
   a) An error is detected
   b) The checksum field is missing
  *c) No error is detected
   d) Two words were swapped
   why: Data sum + checksum gives all 1s when nothing changed, and its complement is 0. A nonzero result means an error.

106. At which layers of the Internet is the checksum technique mostly used?
   a) Data-link layer only
  *b) Network and transport layers
   c) Physical layer
   d) Application layer only
   why: IP, UDP and TCP use the 16-bit checksum. The data-link layer mostly uses CRC.

107. A live video call runs over a long-delay satellite link with enough bandwidth. Which approach fits best?
   a) Retransmission of every bad frame
   b) A simple parity check only
   c) A checksum only
  *d) Forward error correction, such as a Hamming code
   why: Resending takes at least one long round trip, which a live call cannot wait for. FEC lets the receiver fix errors itself, using the spare bandwidth for redundant bits.

108. A Hamming code has dmin = 3, n = 2ʳ − 1 and k = n − r. If r = 3, what are n and k? (Q3- 11)
  *a) n = 7, k = 4
   b) n = 8, k = 5
   c) n = 7, k = 3
   d) n = 6, k = 3
   why: n = 2³ − 1 = 7 and k = 7 − 3 = 4: the Hamming (7, 4) code.

109. How many Hamming parity bits are needed for m = 10 data bits (2ʳ ≥ m + r + 1)?
   a) 3
   b) 5
  *c) 4
   d) 10
   why: Try r = 3: 8 ≥ 14? No. r = 4: 16 ≥ 15? Yes. So r = 4.

110. Encode the dataword 1011 using a Hamming code. (Hamming (7, 4), even parity, parity bits at positions 1, 2 and 4; positions are numbered 1 to 7 from right to left, so the rightmost bit is position 1.)
   a) 1010010
   b) 1010110
  *c) 1010101
   d) 1110101
   why: Positions are numbered 1 to 7 from right to left. The data bits fill positions 7, 6, 5, 3 (leftmost data bit first): 1, 0, 1, 1. r1 covers positions 3, 5, 7 (1+1+1), so r1 = 1. r2 covers positions 3, 6, 7 (1+0+1), so r2 = 0. r4 covers positions 5, 6, 7 (1+0+1), so r4 = 0. Codeword, written with position 7 on the left and position 1 on the right: 1010101.

111. Encode the dataword 0110 using a Hamming code. (Hamming (7, 4), even parity, parity bits at positions 1, 2 and 4; positions are numbered 1 to 7 from right to left, so the rightmost bit is position 1.)
   a) 0110001
   b) 0101011
   c) 0110110
  *d) 0110011
   why: Positions are numbered 1 to 7 from right to left. The data bits fill positions 7, 6, 5, 3 (leftmost data bit first): 0, 1, 1, 0. r1 covers positions 3, 5, 7 (0+1+0), so r1 = 1. r2 covers positions 3, 6, 7 (0+1+0), so r2 = 1. r4 covers positions 5, 6, 7 (1+1+0), so r4 = 0. Codeword, written with position 7 on the left and position 1 on the right: 0110011.

112. Encode the dataword 1101 using a Hamming code. (Hamming (7, 4), even parity, parity bits at positions 1, 2 and 4; positions are numbered 1 to 7 from right to left, so the rightmost bit is position 1.)
  *a) 1100110
   b) 1100100
   c) 1110110
   d) 1000110
   why: Positions are numbered 1 to 7 from right to left. The data bits fill positions 7, 6, 5, 3 (leftmost data bit first): 1, 1, 0, 1. r1 covers positions 3, 5, 7 (1+0+1), so r1 = 0. r2 covers positions 3, 6, 7 (1+1+1), so r2 = 1. r4 covers positions 5, 6, 7 (0+1+1), so r4 = 0. Codeword, written with position 7 on the left and position 1 on the right: 1100110.

113. The Hamming codeword 1010110 is received. (Hamming (7, 4), even parity, parity bits at positions 1, 2 and 4; positions are numbered 1 to 7 from right to left, so the rightmost bit is position 1.) Which is correct?
  *a) Syndrome 011 (position 3); corrected word 1010010
   b) Syndrome 010 (position 2); corrected word 1010100
   c) Syndrome 101 (position 5); corrected word 1000110
   d) No error; accept 1010110
   why: Number the bits 1 to 7 from right to left. Check 1 (positions 1, 3, 5, 7) has 3 ones → 1; check 2 (positions 2, 3, 6, 7) has 3 ones → 1; check 4 (positions 4, 5, 6, 7) has 2 ones → 0. Syndrome = 011 = 3, so the bit at position 3 (the 5th bit from the left) is flipped, giving 1010010.

114. The Hamming codeword 0111001 is received. (Hamming (7, 4), even parity, parity bits at positions 1, 2 and 4; positions are numbered 1 to 7 from right to left, so the rightmost bit is position 1.) Which is correct?
   a) Syndrome 110 (position 6); corrected word 0111011
  *b) Syndrome 110 (position 6); corrected word 0011001
   c) Syndrome 100 (position 4); corrected word 0110001
   d) No error; accept 0111001
   why: Number the bits 1 to 7 from right to left. Check 1 (positions 1, 3, 5, 7) has 2 ones → 0; check 2 (positions 2, 3, 6, 7) has 1 one → 1; check 4 (positions 4, 5, 6, 7) has 3 ones → 1. Syndrome = 110 = 6, so the bit at position 6 (the 2nd bit from the left) is flipped, giving 0011001.

115. The Hamming codeword 1100101 is received. (Hamming (7, 4), even parity, parity bits at positions 1, 2 and 4; positions are numbered 1 to 7 from right to left, so the rightmost bit is position 1.) Which is correct?
  *a) Syndrome 011 (position 3); corrected word 1100001
   b) Syndrome 001 (position 1); corrected word 1100100
   c) Syndrome 101 (position 5); corrected word 1110101
   d) No error; accept 1100101
   why: Number the bits 1 to 7 from right to left. Check 1 (positions 1, 3, 5, 7) has 3 ones → 1; check 2 (positions 2, 3, 6, 7) has 3 ones → 1; check 4 (positions 4, 5, 6, 7) has 2 ones → 0. Syndrome = 011 = 3, so the bit at position 3 (the 5th bit from the left) is flipped, giving 1100001.

116. An 11-bit Hamming codeword 10010100101 is received (even parity, parity bits at positions 1, 2, 4 and 8; positions are numbered 1 to 11 from right to left, so the rightmost bit is position 1). What does the receiver do?
   a) Flips bit 4 to get 10010101101
   b) Flips bit 8 to get 10000100101
  *c) Flips bit 7 to get 10011100101
   d) Accepts it; there is no error
   why: Number the bits 1 to 11 from right to left. Check 1 (positions 1, 3, 5, 7, 9, 11) has 3 ones → 1; check 2 (positions 2, 3, 6, 7, 10, 11) has 3 ones → 1; check 4 (positions 4, 5, 6, 7) has 1 one → 1; check 8 (positions 8, 9, 10, 11) has 2 ones → 0. Syndrome = 0111 = 7, so the bit at position 7 (the 5th bit from the left) is flipped, giving 10011100101.

117. The figure shows the bit positions of a Hamming (7, 4) codeword. Which positions does parity bit r2 check?  [FIGURE?]
   a) 1, 3, 5, 7
   b) 4, 5, 6, 7
   c) 2, 3, 4, 5
  *d) 2, 3, 6, 7
   why: r2 checks every position whose binary number has the 2s bit set: 2 (010), 3 (011), 6 (110), 7 (111). 1, 3, 5, 7 belong to r1 and 4, 5, 6, 7 to r4.

118. A Hamming (7, 4) receiver computes the syndrome 101 (positions are numbered 1 to 7 from right to left). What does this mean?
   a) There is no error
  *b) The bit at position 5 is in error
   c) Only a parity bit is in error
   d) Two bits are in error
   why: The syndrome, read as a binary number, is the position of the bad bit: 101₂ = 5. Counting from the right, position 5 is the third bit from the left, a data bit.

119. Why does a Hamming code do better than a single parity bit?
  *a) It finds and corrects a single-bit error using the syndrome
   b) It uses fewer redundant bits
   c) It detects only odd numbers of errors
   d) It works only with odd parity
   why: Several overlapping parity checks give a syndrome that points to the bad bit (dmin = 3). One parity bit can only say that an error exists.
