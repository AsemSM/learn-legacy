# find-c: cold read of ch3b, ch3c, ch6

## ch3b

### ch3b:crc-sender  DENSE  severity 3
QUOTE: Drop the 0 in its place and bring down the next bit: 0100.
WHY: "Drop" and "bring down" are never explained, "drop the 0 in its place" and later "drop the first 0" say different things, and the whole division is squeezed into four short paragraphs, so this student cannot redo it on paper.
FIX: Replace the four middle steps with these, one bit at a time. Say once before them: "Bring down means: take the next bit of the data row and put it at the end, so you have four bits again."
Step 1, leading bit 1: "Take 1001. It starts with 1. Write 1 on top, in the quotient row, and write 1011 under 1001. XOR: 0010. Cross out the first bit, which is always 0. Left: 010. Bring down the next bit, a 0: 0100."
Step 2, leading bit 0: "0100 starts with 0. Write 0 on top and 0000 under it. XOR changes nothing: 0100. Cross out the first bit: 100. Bring down the next bit, a 0: 1000."
Step 3, leading bit 1: "1000 starts with 1. Write 1 on top and 1011 under it. XOR: 0011. Cross out the first bit: 011. Bring down the last bit, a 0: 0110."
Step 4, leading bit 0: "0110 starts with 0. Write 0 on top and 0000 under it. XOR: 0110. Cross out the first bit: 110. No bits are left to bring down, so stop. 110 is the remainder. The quotient 1010 is not used."

### ch3b:take-off  JUMP  severity 2
QUOTE: Why three? Always one fewer than the bits of the divisor, and 1011 has four.
WHY: The rule is stated with no reason, so the student must memorise it blindly.
FIX: "Why three? The divisor has 4 bits. When 1011 no longer fits, what is left is at most 3 bits, so the check bits always fit in 3 places. Always use one fewer than the bits of the divisor."

### ch3b:crc-why  JUMP  severity 2
QUOTE: The receiver has 110 there, and the recipe changes it in the same way:
WHY: "Changes it in the same way" is the key step and it is not shown: the student does not see that the two copies together put 110 into the last three places.
FIX: Replace the last three sentences before the 110 line with: "Both sides put the same two copies of 1011, under the same places. Together, the two copies change the last three places by 110. At the sender, 000 ⊕ 110 = 110, which is the remainder we got. At the receiver, the place holds 110 already, so 110 ⊕ 110 = 000." Then keep "The pattern erases itself, so 000 is left."

### ch3b:error-pattern  JUMP  severity 2
QUOTE: Whatever is left at the receiver comes from e alone:
WHY: The step from "copies erase the codeword" to "only e is left" is asserted, and the words "divisible" and "divides evenly" are not tied to "the recipe ends in 000".
FIX: Add before it: "XOR works column by column. The copies erase every 1 of the codeword part, as in the sender's work. Any 1 that e added is still there, so only e is left to erase." Add after "A CRC misses an error exactly when...": "Divisible by the divisor means: the recipe on that pattern ends in 0000."

### ch3b:choose-divisor  DENSE  severity 2
QUOTE: Where copies overlap, 1s disappear in pairs, so the count stays even.
WHY: Two proofs in one slide, each skipped through in one sentence, and "divisible by x + 1" is a new idea with no explanation.
FIX: Use steps with numbers. Test 1: "A missed pattern is copies of the divisor XORed together. Its first 1 comes from the first copy and nothing can erase it. Its last 1 comes from the last copy, and nothing can erase it if the divisor ends in 1. So the pattern has at least two 1s, and one wrong bit is always caught." Test 2: "101101 has four 1s. Write a second copy one place to the right and XOR: 1011010 ⊕ 0101101 = 1110111, six 1s. Each place where two 1s meet removes two 1s, so the number of 1s changes by 0 or 2 and stays even. So no missed pattern has an odd number of 1s." Delete "In powers of x, it is divisible by x + 1" or move it to the polynomial slide.

### ch3b:burst-rule  JUMP  severity 2
QUOTE: the chance of exactly that pattern is (½)⁷.
WHY: The chance only works if every free bit is equally likely 0 or 1, which is never said, so (½)⁷ and (½)⁸ come from nowhere.
FIX: Add: "We assume every bit of a long burst is wrong or right with equal chance, like a coin. The 7 free bits must each match the divisor: ½ × ½ × ... seven times = (½)⁷. For a longer burst the remainder is one of 2⁸ = 256 values, all equally likely, and only 000 00000 is accepted: 1 in 256 = (½)⁸."

### ch3b:detect-or-correct  JUMP  severity 1
QUOTE: With two wrong bits there are 28 possible pairs.
WHY: 28 appears with no calculation.
FIX: "Pick the first wrong bit from 8, the second from the other 7, and count each pair once: 8 × 7 / 2 = 28."

## ch3c

### ch3c:load  JUMP  severity 2
QUOTE: That chance is e−G for one frame time (e is 2.718) and e−2G for two.
WHY: A student with school maths has never seen why e appears, so the key formula looks invented.
FIX: Add: "Frames start at random moments, and G is how many start per frame time on average. Probability theory says the chance that none starts in one frame time is e^(−G). You do not derive it in this course; use it as a given formula. For two frame times none must start in either, so e^(−G) × e^(−G) = e^(−2G)."

### ch3c:backoff  JUMP  severity 2
QUOTE: Each failure doubles the choices, so the same draw gets rarer: 1 in 2, 1 in 4, 1 in 8.
WHY: "The same draw" is not defined, and the order of waiting (2 × Tp first, then TB) is not stated.
FIX: "Two stations that collided each pick R. They collide again only if they pick the same R. After failure 1 there are 2 values (0, 1): the chance is 1 in 2. After failure 2 there are 4 values: 1 in 4. After failure 3, 8 values: 1 in 8." Also: "A station first waits 2 × Tp for the ACK. If it does not come, it waits TB more, then sends again."

### ch3c:own-channel  UNKNOWN  severity 2
QUOTE: Four stations share a channel of 12 MHz that carries 8 Mbps.
WHY: MHz is never taught in the earlier chapters, and the TDMA numbers (5 ms, 40,000 bits) are not worked out.
FIX: Add: "MHz (megahertz) is the width of a band of frequencies. A wider band can carry more bits per second. Here we only split the width, like cutting a ribbon." For TDMA: "Four stations take turns in a round of 20 ms, so each slot is 20 / 4 = 5 ms. In 5 ms = 0.005 s at 8 Mbps a station sends 8,000,000 × 0.005 = 40,000 bits."

### ch3c:walsh  JUMP  severity 2
QUOTE: To double a table, copy it three times and write the fourth copy, at the bottom right, with every sign turned.
WHY: It does not say that the four copies sit in a 2 × 2 square, so the student cannot build W4 alone.
FIX: "To double a table, put four copies in a square, two on top and two below. The bottom right copy has every sign turned (+1 becomes −1 and −1 becomes +1). Example: W1 = [+1]. Then W2 has the rows [+1 +1] and [+1 −1]. For W4, write W2 in the top left, top right and bottom left, and turned W2 in the bottom right: rows +1 +1 +1 +1, +1 −1 +1 −1, +1 +1 −1 −1, +1 −1 −1 +1."

## ch6

### ch6:tree-lans  DENSE  severity 3
QUOTE: To count hops, going from a switch into a LAN costs 1, and going from a LAN into a switch costs 0.
WHY: The previous slide counted one hop per cable; this slide changes the rule with no reason, then does five new things (costs, LAN paths, leftovers, ties) in one slide.
FIX: Put the steps in order with numbers. 1: "Now a link joins a switch to a LAN, not two switches. A frame is sent onto a LAN once, so that is what costs. Switch into LAN: cost 1. LAN into switch: cost 0." 2: "Root S1. Through its port 1 it reaches LAN 1: cost 1. LAN 1 into S2 is free: S2 has cost 1." 3: "S1 reaches LAN 2: cost 1, and S3 and S4 on LAN 2 cost 1." 4: "S2 reaches LAN 3 at 1 + 1 = 2. S4 reaches LAN 4 at 1 + 1 = 2. S5 is on LAN 4, so it costs 2." 5: "Each LAN keeps one port toward the root. The ports left over block: S3 port 2, S3 port 3, S5 port 1." Keep the tie note last.

### ch6:loop  JUMP  severity 2
QUOTE: With a third switch they even multiply. Two others hear each copy, so 3 copies become 6, then 12, then 24
WHY: The third switch, where it sits, and why 3 copies appear first are not said.
FIX: "Add a third switch between the same two LANs. One frame now makes 3 copies on LAN 2. Each copy is heard by the 2 other switches, and each of them floods it back. So every copy makes 2 new ones: 3, 6, 12, 24, and so on."

### ch6:tree-steps  JUMP  severity 2
QUOTE: The cable from S2 to S3 is not on any shortest path, so its ports block.
WHY: A cable has two ends, and the student does not know which port blocks (one or both).
FIX: "Only one end of the cable has to block. Block the end on the switch with the bigger ID. S2 has ID 12 and S3 has ID 20, so S3 blocks its port toward S2, and S2 keeps its port open."
