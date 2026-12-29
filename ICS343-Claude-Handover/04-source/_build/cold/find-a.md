# find-a: ch7 and ch3a

## ch7

### ch7:mask  JUMP  severity 3
QUOTE: N = (NOT mask) + 1 = 31 + 1 = 32
WHY: The 31 comes from nowhere (NOT of the last mask byte 224), and "255.255.255.224" is never worked out from 27 ones; AND, OR and NOT are each defined in one phrase and used on 32-bit numbers at once.
FIX: Replace the middle of the slide with these steps, using the last byte only (the other three bytes are 255 for AND and 0 for NOT, so they change nothing):
1. 27 ones, 5 zeros. Cut into bytes: 11111111.11111111.11111111.11100000. The last byte is 128 + 64 + 32 = 224. So the mask is 255.255.255.224.
2. AND works bit by bit: 1 AND x = x, and 0 AND x = 0. So AND with the mask keeps the prefix and clears the suffix. 01010010 AND 11100000 = 01000000 = 64. That is the first address.
3. NOT turns each 1 into 0 and each 0 into 1. NOT 11100000 = 00011111 = 31.
4. OR: 1 OR x = 1, and 0 OR x = x. 01010010 OR 00011111 = 01011111 = 95. That is the last address.
5. Count: NOT mask is 31, the largest suffix value, and 31 + 1 = 32 addresses.

### ch7:notations  UNKNOWN  severity 2
QUOTE: In hexadecimal each byte becomes two digits, one for every 4 bits.
WHY: The figure shows 0B, 1F, 80 but the slide never says how a 4-bit group becomes a digit or what the letter B means.
FIX: Add after that sentence: "Four bits give a value from 0 to 15. Values 0 to 9 are written 0 to 9. Then 10 is A, 11 is B, 12 is C, 13 is D, 14 is E, 15 is F. Example: 00001011 is 0000 and 1011, which are 0 and 11, so 0B. And 10000000 is 1000 and 0000, which are 8 and 0, so 80."

### ch7:which-knob  JUMP  severity 2
QUOTE: transmission = length ÷ rate= 10,000 ÷ 100,000,000 s = 100 µs
WHY: The step from 0.0001 s to 100 µs is skipped, and the signal speed "2 × 10^8 m each second" is given with no reason.
FIX: Add after the line: "10,000 ÷ 100,000,000 = 0.0001 s. A microsecond is 0.000001 s, so 0.0001 s = 100 µs." For propagation add: "2,000 ÷ 200,000,000 = 0.00001 s = 10 µs. Signals in cable or fiber travel at about 2 × 10^8 m/s, two thirds of the speed of light; you will be given this number."

### ch7:first-last  DENSE  severity 2
QUOTE: Only that byte needs binary: 82 is 01010010, and the prefix ends after 010.
WHY: The student is not shown how to turn 82 into bits, nor why 3 bits of the fourth byte are prefix, in one fast step.
FIX: Steps: 1. 27 = 8 + 8 + 8 + 3, so the first three bytes (167.199.170) are all prefix and 3 bits of the last byte are prefix. 2. Write 82 in 8 bits with the weights: 64 + 16 + 2 = 82, so 01010010. 3. Split after 3 bits: prefix 010, suffix 10010. 4. Suffix all 0: 010 00000 = 64. 5. Suffix all 1: 010 11111 = 64 + 31 = 95.

### ch7:largest-first  JUMP  severity 2
QUOTE: so it skips to .128 and leaves a hole
WHY: Why .128 and not .17 or .32 is not said, and the sizes (10 becomes 16) are not repeated.
FIX: Replace with: "The 16 takes .0 to .15, so the next free address is .16. A block of 128 must start at a multiple of 128: 0 or 128. Zero is used, so it starts at 128 and runs to .255. Addresses .16 to .127 (112 of them) are skipped. That is the hole."

### ch7:class-waste  JUMP  severity 1
QUOTE: Class A was worse: 128 organizations with 16 million addresses each.
WHY: Where 128 and 16 million come from is not shown.
FIX: Add: "Class A has an 8-bit prefix that must start with 0, so only 7 bits are free: 2^7 = 128 networks. The suffix has 24 bits: 2^24 = 16,777,216 addresses each."

### ch7:equal-subnets  JUMP  severity 1
QUOTE: The last one is 130.56.255.192 to 130.56.255.255.
WHY: The result is stated with no working.
FIX: Add: "Each /26 has 64 addresses. The last subnet ends where the whole /16 ends, at 130.56.255.255. Its first address is 255.255 minus 63 = 255.192."

## ch3a

### ch3a:lost-frames  UNKNOWN  severity 2
QUOTE: It must recognize the copy, drop it, and send the ACK once more.
WHY: How the receiver can tell a copy from a new frame is not said here, and no numbering has been taught (ch3b has none).
FIX: Add: "How can it tell? Later you will see that each frame carries a number. Here, just remember: the receiver must be able to spot a copy, and it must still answer with an ACK, or the sender would keep resending."

### ch3a:bit-flag  UNKNOWN  severity 1
QUOTE: Unicode, for example, also has characters of 16 and 32 bits.
WHY: "Unicode" is a new word with no explanation.
FIX: Replace with: "Newer text standards, such as Unicode, use characters of 16 or 32 bits, so a byte-by-byte rule no longer fits."
