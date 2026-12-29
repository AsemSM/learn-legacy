# ch3-m2 (261-Ch03-Module2_Error_Detection_Correction.pdf, 49 pages)

## s01
Chapter 3 — Data-Link Layer
Module 2: Error Detection and Correction
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair
These slides are based on:
Chapter 3, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks

## s02
Module 2 Roadmap & Learning Outcomes
 By the end of this module you will be able to explain:
 Single-bit and burst errors
 Block coding and linear block codes
 Parity-check and 2D parity-check codes
 Cyclic redundancy check (CRC)
 Checksum
 Forward error correction and the Hamming code
ICS 343 Chapter 3 Module 2
2

## s03
Types of Errors: Single-Bit and Burst
ICS 343 Chapter 3 Module 2
3
Single-bit error Burst error
 Single-bit error: only one bit of the data unit changes
 Burst error: two or more bits change; length = first to last 
corrupted bit

## s04
Why Burst Errors Are More Likely
ICS 343 Chapter 3 Module 2
4
 Noise usually lasts longer than one bit, so it corrupts a 
set of bits
 Number of bits affected = data rate × noise duration
10 bits
corrupted at 1 kbps
by 1/100 s of noise
10 000 bits
corrupted at 1 Mbps
by 1/100 s of noise

## s05
B1 — How Far Does a 2-ms Burst Reach?
ICS 343 Chapter 3 Module 2
5
ClassPoint ▸ Fill in the Blanks
 What is the maximum number of bits a 2-ms burst of 
noise can corrupt at:
 1500 bps → ____ bits
 12 kbps → ____ bits
 100 kbps → ____ bits
 100 Mbps → ____ bits

## s06
B1 — Solution: How Far Does a 2-ms Burst Reach?
ICS 343 Chapter 3 Module 2
6
Answer
 Bits = rate × 0.002 s
 1500 bps → 3 bits
 12 kbps → 24 bits
 100 kbps → 200 bits
 100 Mbps → 200 000 bits
 Same noise, far more damage at high speed

## s07
Redundancy
ICS 343 Chapter 3 Module 2
7
 To detect or correct errors, send extra bits with the data
 Added by the sender, removed by the receiver
 The relationship between data and redundant bits reveals 
corruption

## s08
Detection versus Correction
Error detection
 Only asks: did any error 
occur?
 The answer is yes or no
 A single-bit error is the 
same as a burst
Error correction
 Must know the number of 
corrupted bits
 And, more importantly, 
their location
 1 error in 8 bits: 8 cases; 2 
errors: 28 cases
ICS 343 Chapter 3 Module 2
8

## s09
Block Coding: Datawords and Codewords
ICS 343 Chapter 3 Module 2
9
Dataword: k bits r redundant bits
Codeword: n = k + r bits
 Divide the message into blocks of k bits (datawords)
 Add r redundant bits to each block → n-bit codewords
 2
k datawords map one-to-one onto 2
k valid codewords
 2
n − 2
k codewords are invalid — receiving one signals 
an error

## s10
Error Detection in Block Coding
ICS 343 Chapter 3 Module 2
10
 Detection works if: 
 (1) the receiver knows the valid codewords, and
 (2) the codeword has changed into an invalid one
 An error that turns one valid codeword into another goes 
undetected

## s11
Example: A Code for Error Detection
ICS 343 Chapter 3 Module 2
11
Dataword Codeword
00 000
01 011
10 101
11 110
Sender encodes 01 as 011. The 
receiver gets…
011: Valid → extracts 01
111: Invalid → discarded (1 error)
000: Valid → wrongly extracts 00 
(2 errors undetected)
A code detects only the errors it was designed for

## s12
Hamming Distance
ICS 343 Chapter 3 Module 2
12
 d(x, y) = number of differing bits 
between two words of equal size
 Find it: XOR the words, count the 1s
 d(000, 011) = 2 since 000 ⊕ 011 = 
011
 d(10101, 11110) = 3 since 10101 ⊕
11110 = 01011

## s13
Minimum Hamming Distance for Detection
ICS 343 Chapter 3 Module 2
13
 dmin: smallest distance 
between any two valid 
codewords
 To guarantee detecting up 
to s errors: dmin = s + 1
 Previous example: 
 dmin = 2 → detects 1 error
 dmin = 4 → detects up to 3 
errors

## s14
Linear Block Codes
 XOR of any two valid codewords is another valid 
codeword, e.g. 
 Previous example: 011 ⊕ 101 = 110 ✓
 Almost every block code in use today is linear
 Easy 
 dmin: the number of 1s in the non-zero codeword with 
the fewest 1s
 Previous example: non-zero codewords have 2, 2 and 2 ones 
→ dmin = 2
ICS 343 Chapter 3 Module 2
14

## s15
B2 — Codewords and Distances
ICS 343 Chapter 3 Module 2
15
ClassPoint ▸ Fill in the Blanks
 20-bit dataword, 25-bit codeword: k = ___ n = ___ r = 
___
 8-bit dataword + 2 redundant bits: ___ valid, ___ invalid 
codewords
 d(10000, 00000) = ___ d(10101, 10000) = ___
 d(00000, 11111) = ___ d(00000, 00000) = ___
 To detect 2-bit errors, dmin must be ___

## s16
B2 — Solution: Codewords and Distances
ICS 343 Chapter 3 Module 2
16
Answer
 k = 20, n = 25, r = 5
 2
8 = 256 valid; 210 − 28 = 768 invalid
 d(10000, 00000) = 1 d(10101, 10000) = 2
 d(00000, 11111) = 5 d(00000, 00000) = 0
 dmin = s + 1 = 3

## s17
Parity-Check Code C(5, 4)
ICS 343 Chapter 3 Module 2
17
Dataword Codeword Dataword Codeword
0000 00000 1000 10001
0001 00011 1001 10010
0010 00101 1010 10100
0011 00110 1011 10111
0100 01001 1100 11000
0101 01010 1101 11011
0110 01100 1110 11101
0111 01111 1111 11110
n = k + 1; the parity bit (orange) makes the count of 1s even

## s18
Parity Encoder and Decoder
ICS 343 Chapter 3 Module 2
18
 r0 = a3 + a2 + a1 + a0
(modulo 2)
 Syndrome s0 = b3 + b2 + b1 + b0 + q0
; 0 → accept, 1 → discard

## s19
Example: Five Transmission Scenarios
ICS 343 Chapter 3 Module 2
19
Dataword 1011 is sent as codeword 10111
Case Received Syndrome Result
No error 10111 0 Dataword 1011 accepted
One data bit flipped 10011 1 Discarded
Parity bit r0
flipped 10110 1 Discarded (data was fine)
r0 and a3
flipped 00110 0
Wrong dataword 0011 
accepted
a3
, a2
, a1
flipped 01011 1 Discarded
Parity detects any odd number of errors, never an even number

## s20
Two-Dimensional Parity Check
ICS 343 Chapter 3 Module 2
20
 Arrange data in rows
 Add a parity bit to 
each row and each 
column
 Receiver re-checks all 
rows and columns
 Any failed row or 
column → error 
detected

## s21
What 2D Parity Detects and Misses
ICS 343 Chapter 3 Module 2
21
 1, 2 or 3 errors: always detected; a single error can even be 
located
 4 errors at the corners of a rectangle cancel out →
undetected

## s22
B3 — Find the Parity Bit
ICS 343 Chapter 3 Module 2
22
ClassPoint ▸ Short Answer
 Assuming even parity, find the parity bit for each data 
unit:
a. 1001011
b. 0001100
c. 1000000
d. 1110111

## s23
B3 — Solution: Find the Parity Bit
ICS 343 Chapter 3 Module 2
23
Answer
 a. 1001011 → four 1s → parity 0
 b. 0001100 → two 1s → parity 0
 c. 1000000 → one 1 → parity 1
 d. 1110111 → six 1s → parity 0
 Even parity: the codeword always has an even number 
of 1s

## s24
Cyclic Codes and CRC
ICS 343 Chapter 3 Module 2
24
 Cyclic code: a linear code in which any rotation of a 
codeword is a codeword
 Example: 1011000 rotated left gives 0110001
 CRC (cyclic redundancy check) is the cyclic code used in 
LANs and WANs

## s25
CRC Encoder and Decoder
ICS 343 Chapter 3 Module 2
25
 Sender: append n − k 0s, divide by the divisor, append the remainder
 Receiver: divide the codeword; syndrome all 0s → accept

## s26
Division in the CRC Encoder
ICS 343 Chapter 3 Module 2
26
Why 3 redundant bits?
The divisor 1011 has 4 
bits
➔ remainder always fits 
in 3 bits
r = 4 − 1 = 3 = n − k 
(C(7, 4))

## s27
Division in the CRC Decoder — Two Cases
ICS 343 Chapter 3 Module 2
27
 Uncorrupted 1001110 → syndrome 000 → accept 1001
 One bit corrupted: 1000110 → syndrome 011 → discard

## s28
B4 — Generate a CRC Codeword
ICS 343 Chapter 3 Module 2
28
ClassPoint ▸ Short Answer
 Dataword: 101001111
 Divisor: 10111
 How many 0s do you append before dividing?
 Show the binary division and give the codeword sent.

## s29
B4 — Solution: Generate a CRC Codeword
ICS 343 Chapter 3 Module 2
29
Answer
 Divisor has 5 bits → append four 0s: 1010011110000
 Divide modulo 2 (XOR) by 10111 → remainder 0101
 Codeword = dataword + remainder:
1010011110101
 Check: dividing the codeword by 10111 leaves 0000

## s30
Polynomial Representation
ICS 343 Chapter 3 Module 2
30
 Bit pattern polynomial: 
1000011 = x6 + x + 1
 Encoding = polynomial division 
by the generator g(x)

## s31
Standard Polynomials and Generator Requirements
ICS 343 Chapter 3 Module 2
31
Name Bits Used in
CRC-8 9 ATM header
CRC-10 11 ATM AAL
CRC-16 17 HDLC
CRC-32 33 LANs
 Degree of the polynomial = number in the name; bits = 
degree + 1
 A generator must:
 have at least 2 bits
 have 1 as both its leftmost and rightmost bit

## s32
CRC Performance
 Single errors: every qualified generator detects them
 Odd numbers of errors: detected if the generator is 
divisible by 11 (x + 1)
 Burst errors (r = degree of the generator):
 L ≤ r: all detected
 L = r + 1: detected with probability 1 − (½)r−1
 L > r + 1: detected with probability 1 − (½)r
 Fast and simple in hardware (shift registers)
ICS 343 Chapter 3 Module 2
32

## s33
Example — Evaluating CRC-32
ICS 343 Chapter 3 Module 2
33
 Does it detect every single-bit error?
Yes — more than one term, and the x0 coefficient is 1
 Does it detect a burst of 16 bits?
Yes — r = 32, so every burst of 32 bits or fewer
 Burst of 33 bits (L = r + 1)?
Missed with probability (½)31 ≈ 465 × 10−12
 Burst of 55 bits (L > r + 1)?
Missed with probability (½)32 ≈ 233 × 10−12

## s34
B5 — Choosing a Generator
ICS 343 Chapter 3 Module 2
34
ClassPoint ▸ Multiple Choice
 Which generator guarantees detecting a single-bit error?
 a. 101 b. 100 c. 1
 Which generators guarantee detecting an odd number of 
errors?
 a. 10111 b. 101101 c. 111
 CRC-8 (100000111): probability of detecting a burst of 9 
bits? Of 15?

## s35
B5 — Solution: Choosing a Generator
ICS 343 Chapter 3 Module 2
35
Answer
 Single-bit: 101 — 100 ends in 0, and 1 has only one bit
 Odd errors: 10111 and 101101 — an even number of terms, 
so divisible by x + 1; 111 is not
 CRC-8, r = 8:
 Burst of 9 = r + 1 → 1 − (½)7 ≈ 0.992
 Burst of 15 > r + 1 → 1 − (½)8 ≈ 0.996

## s36
Checksum — The Idea
ICS 343 Chapter 3 Module 2
36
Send five 4-bit numbers plus a checksum:
7 11 12 0 6 9
Sender
 Sum = 36 = 100100
 Wrap the extra bits: 10 + 
0100 = 0110 (6)
 Checksum = complement = 
1001 (9)
Receiver
 Sum of all six = 45 = 101101
 Wrap: 10 + 1101 = 1111 (15)
 Complement = 0 → accept

## s37
Traditional Checksum Algorithm
ICS 343 Chapter 3 Module 2
37
Flowchart for a 16-bit 
checksum
 Add 16-bit words in one's 
complement
 Carries out of the top bit 
wrap around
 Checksum = complement 
of the sum
 Receiver adds everything; 
complement 0 → accept

## s38
Example — 16-Bit Checksum at Sender and Receiver
ICS 343 Chapter 3 Module 2
38
Sender Value
Item 1 0x3456
Item 2 0xABCC
Item 3 0x02BC
Item 4 0xEEEE
Sum (wrapped) 0xD1CD
Checksum 0x2E32
(a) No error
Complement of sum = 0x0000 →
accept
(b) Item 2 → 0xABCE
Complement = 0xFFFD → error 
detected
(c) Also item 3 → 0x02BA
Complement = 0x0000 → accepted, 
error missed
 Receiver adds the four items and the checksum, then 
complements the result

## s39
B6 — Swapped Data Items
ICS 343 Chapter 3 Module 2
39
ClassPoint ▸ Multiple Choice
 A sender transmits 16-bit data items with a traditional 
checksum.
 Two of the data items are swapped during 
transmission.
 Can the checksum detect this error?
 A. Yes, always
 B. Only if the items differ
 C. No, never

## s40
B6 — Solution: Swapped Data Items
ICS 343 Chapter 3 Module 2
40
Answer
 C — No. Addition is commutative: swapping two items 
leaves the sum unchanged
 The checksum is identical, so the receiver accepts the 
frame
 Same weakness as case (c) on the previous example: errors 
that cancel are invisible
 CRC does not have this weakness — position matters in 
polynomial division

## s41
Forward Error Correction (FEC)
ICS 343 Chapter 3 Module 2
41
 The receiver corrects errors without asking for a retransmission
 Suits links with long delays but enough bandwidth
 Suits real-time multimedia: the packet must be reproduced at once

## s42
Correction Needs dmin = 2t + 1
ICS 343 Chapter 3 Module 2
42
 To correct up to t errors: dmin = 2t + 1
 Each codeword owns a territory of radius t; territories must not touch
 Correcting 10 bits needs dmin = 21 — usually too much redundancy

## s43
Hamming Code — How Many Parity Bits?
ICS 343 Chapter 3 Module 2
43
2
r ≥ m + r + 1
Data bits m Parity bits r Total m + r
1 2 3
2 3 5
3 3 6
4 3 7
5 4 9
6 4 10
7 4 11
Corrects any single-bit error and locates it

## s44
Hamming Code — Positions and Coverage
ICS 343 Chapter 3 Module 2
44
 Parity bits sit at 
positions 1, 2, 4, 8 
(powers of two)
 r1
: positions with bit 1 
set (1, 3, 5, 7, 9, 11)
 r2
: 2, 3, 6, 7, 10, 11
 r4
: 4, 5, 6, 7, 12, …
 r8
: 8, 9, 10, 11, 12, …
 r16: 16, 17, 18, 19, …
 In all of those positions 
for ri
, bit-[1+log2
(i)] = 1

## s45
Hamming Code Example — Sender
ICS 343 Chapter 3 Module 2
45
 Place data bits; compute r1
, r2
, r4
, r8 by even parity
m = 7, r = 4

## s46
Hamming Code Example — Receiver
ICS 343 Chapter 3 Module 2
46
Received 10010100101 —
recompute each check:
P1: 1, 3, 5, 7, 9, 11 fails → 1
P2: 2, 3, 6, 7, 10, 11 fails → 1
P4: 4, 5, 6, 7 fails → 1
P8: 8, 9, 10, 11 passes → 0
Syndrome P8 P4 P2 P1 = 0111 = 
7
Flip bit 7 → 10011100101

## s47
B7 — Sizing a Hamming Code
ICS 343 Chapter 3 Module 2
47
ClassPoint ▸ Fill in the Blanks
 A Hamming code has dmin = 3, n = 2
r − 1 and k = n − r.
 If r = 3: n = ____, k = ____
 How many parity bits are needed for m = 10 data bits? 
r = ____
 How long is that codeword? ____ bits

## s48
B7 — Solution: Sizing a Hamming Code
ICS 343 Chapter 3 Module 2
48
Answer
 r = 3: n = 23 − 1 = 7, k = 7 − 3 = 4 (Hamming(7, 4))
 m = 10: r = 3 gives 8 < 14 ✗; r = 4 gives 16 ≥ 15 ✓ → r = 
4
 Codeword: 10 + 4 = 14 bits

## s49
ICS 343 Chapter 3 Module 2
49
END of Chapter 3 Part 02
Errors: single-bit and burst · Redundancy · Block codes, 
Hamming distance
Detection: parity, 2D parity, CRC, checksum · Correction: 
FEC, Hamming code
Next — Module 3: HDLC and PPP put framing and error 
control to work in real protocols