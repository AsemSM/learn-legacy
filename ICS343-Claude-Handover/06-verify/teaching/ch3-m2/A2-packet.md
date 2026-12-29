# A2. Mastery test (prompt for a fresh agent)

You are a student whose only source is the module text below. Answer every item in the item list using only that text.

Rules:
- **Closed world.** No outside knowledge. For every step of every answer, cite the slide id you used (ids are shown under each slide heading as `id ...`).
- If an item needs a fact, rule or method that the module does not state, write `NOT IN DECK: <what is missing>` for that step, then give your best answer marked as a guess.
- If the module states something unclearly or only implies it, and that made the item harder, quote the place and say so.
- Answer in the format each item asks for (option letter, number, true or false per statement, short written answer).

Output, as JSON (one object per item) followed by a short summary:
```
[{"item": "<id>", "answer": "...", "steps": [{"step": "...", "slide": "<slide id>"}], "notInDeck": ["..."], "unclear": [{"slide": "<id>", "quote": "..."}], "confidence": "high|medium|low"}]
```
Summary: how many items you could answer fully from the deck, which you could not, and the slides that would have to change.

The grader then compares your answers with the private keys and traces each wrong or NOT IN DECK answer, through the module's lesson plan (assessment map), to the slide that should have taught it.


**Note for the grader (not a hint):** these items repeat a class activity or book item whose worked solution is printed on a slide of the module, so a correct answer shows the solution is readable, not that the method transfers; report their score apart and lean on the book and EX items for mastery: Q3-7 (class activity B2, solved on `codewords-and-distances`); Q3-8 (class activity B2, solved on `codewords-and-distances`); Q3-10 (class activity B2, solved on `codewords-and-distances`); Q3-11 (class activity B7, solved on `sizing-a-hamming-code`); Q3-13 (class activity B5, solved on `choosing-a-generator`); Q3-14 (class activity B5, solved on `choosing-a-generator`); Q3-16 (class activity B6, solved on `swapped-data-items`); P3-3 (class activity B1, solved on `how-far-does-a-2-ms-burst-reach`); P3-5 (its values and key are printed together on `generate-a-crc-codeword`); P3-6 (class activity B2, solved on `codewords-and-distances`); P3-7 (its values and key are printed together on `rotate-a-codeword-still-a-codeword`); P3-8 (class activity B5, solved on `choosing-a-generator`); P3-9 (class activity B3, solved on `find-the-parity-bit`); P3-10 (class activity B4, solved on `generate-a-crc-codeword`); CA3-B7 (class activity B7, solved on `sizing-a-hamming-code`).

---

# MODULE: 3.2 Error detection and correction

### 3.2 Error detection and correction

#### Error detection and correction

*Label: Module 2 · Chapter 3, slide 34 of 200 · teaching slide · id `ch3:error-detection-and-correction`*

Module 1 packed bits into **frames**, the blocks of bits that the data-link layer sends across one link. On the wire a frame is only a row of 0s and 1s, and noise can flip any of them. The letter H travels as 01001000. If its last bit flips on the way, 01001001 arrives, which is the letter I, and nothing on the wire notices. A receiver that passes the frame up as if nothing happened delivers a wrong file or a wrong bank transfer, and nobody knows.

Every method in this module answers that problem with one trick: the sender adds a few **extra bits**, computed from the data, and the receiver checks that the data and the extra bits still agree. After the check there are two strategies. The receiver can **detect** the damage and throw the frame away, so that the frame has to be sent again, or it can **correct** the damage on the spot.

**The road through the module**

First, how noise damages bits: one bit, or a run of bits called a burst. Then **block codes**, where only some bit patterns are allowed, and the **Hamming distance**, which measures how far apart the allowed patterns are and so how many errors a code can catch. The cheapest code, one **parity** bit, misses two errors, so **2D parity** adds checks down the columns. Real links suffer bursts, so LANs use **CRC**, a code built on division, and the Internet uses the lighter **checksum**. Last, when resending is too slow, the **Hamming code** corrects an error instead of only detecting it.

The skill you will use most is **CRC long division**. It returns in Module 3, where HDLC and PPP frames carry a CRC, and in Chapter 4, where every Ethernet frame ends with a 32-bit CRC.

**Remember:** The sender adds redundant bits computed from the data, and the receiver checks them. Then the receiver either detects the error and discards the data, or corrects it.

#### One bit, or a burst

*Label: Types of errors · Chapter 3, slide 35 of 200 · teaching slide · id `ch3:one-bit-or-a-burst`*

Noise damages bits in two ways. Call the block of bits that is checked as one piece the **data unit**. In a **single-bit error**, exactly one bit of the data unit changes: a 0 becomes 1 or a 1 becomes 0. In a **burst error**, two or more bits change.

A burst has a **length**, and the rule is easy to get wrong: the length is measured **from the first corrupted bit to the last corrupted bit**, and the bits in between count even when they survived. The reason is that a burst is a stretch of time in which the line was noisy. Every bit sent in that stretch was at risk, whether or not it happened to flip.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: three 16-bit rows. Sent 0100010001000011; a single-bit error (bit 7 changed); a burst that flips bits 4, 5 and 8, bracketed as burst length 5 from the first to the last corrupted bit, with the note that bits 6 and 7 did not change but still count.

**Worked example.**

Number the 16 bits from the left, starting at 1. The sent unit is 0100010001000011 and the received one is 0101110101000011. Bits 4, 5 and 8 changed from 0 to 1, while bits 6 and 7 arrived as they were sent. The burst runs from bit 4 to bit 8, so its length is 8 − 4 + 1 = **5**, although only 3 bits flipped. Subtracting 4 from 8 counts the steps from the first bit to the last, and the + 1 counts the first bit itself.

**Remember:** A single-bit error changes one bit. A burst error changes two or more bits, and its length runs from the first corrupted bit to the last, counting the good bits in between.

#### Why bursts are the common case

*Label: Burst errors · Chapter 3, slide 36 of 200 · teaching slide · id `ch3:why-bursts-are-the-common-case`*

Bursts are the common case because **noise usually lasts longer than one bit**. Think of a car horn while someone reads a phone number aloud. The horn lasts about a second. Read slowly, and it drowns one digit; read fast, and it drowns five. Noise on a wire behaves like the horn: it lasts a fixed time, longer than one bit takes to send, so it hits a whole run of bits.

That gives a formula for the damage: **bits affected = data rate × noise duration**, with the rate in bits per second and the duration in seconds. The prefixes matter: 1 kbps is 1,000 bits per second, 1 Mbps is 1,000,000 bits per second, and 1 ms is 0.001 s. The faster the link, the more bits fit into the same moment of noise, so on fast links bursts are the normal case and single-bit errors are rare. CRC, later in this module, is built to catch exactly these bursts.

**Interactive model (described, since it runs only in the app):** Model: a fixed noise burst (1/100 s or 2 ms) over a bit stream; a rate slider (100 bps to 100 Mbps) makes bits thinner so more fall under the noise. bits hit = rate x duration: 1 kbps x 1/100 s = 10 bits, 1 Mbps x 1/100 s = 10,000; with 2 ms: 1500 bps -> 3, 12 kbps -> 24, 100 kbps -> 200, 100 Mbps -> 200,000.

**Worked example.**

Noise lasts 1/100 s, which is 0.01 s. At 1 kbps it corrupts 1,000 × 0.01 = **10 bits**. At 1 Mbps it corrupts 1,000,000 × 0.01 = **10,000 bits**. The noise is the same; the faster link loses a thousand times as many bits.

**Remember:** Bits hit by noise = data rate × noise duration (in seconds). The same noise hits more bits on a faster link, so the burst gets bigger.

#### How far does a 2-ms burst reach?

*Label: Class activity B1 · Chapter 3, slide 37 of 200 · teaching slide · id `ch3:how-far-does-a-2-ms-burst-reach`*

**Class activity B1.**

What is the maximum number of bits a 2-ms burst of noise can corrupt at 1500 bps, 12 kbps, 100 kbps and 100 Mbps?

The car-horn formula answers all four: bits = data rate × noise duration. Before multiplying, put the duration in seconds: 2 ms is 2 × 0.001 s = **0.002 s**. Forgetting that step gives answers a thousand times too large.

**On the board:**

| Rate | Bits per second | Working | Bits corrupted |
|---|---|---|---|
| 1500 bps | 1,500 | 1,500 × 0.002 | **3** |
| 12 kbps | 12,000 | 12,000 × 0.002 | **24** |
| 100 kbps | 100,000 | 100,000 × 0.002 | **200** |
| 100 Mbps | 100,000,000 | 100,000,000 × 0.002 | **200,000** |

The answer is a **maximum** because the formula counts every bit sent while the noise lasts. Some of those bits may survive, the way bits 6 and 7 survived inside the burst of length 5 in the 16-bit example.

**Remember:** Same noise, far more damage at high speed: a 2-ms burst reaches 3 bits at 1500 bps but 200,000 bits at 100 Mbps.

#### Quick check: burst length

*Chapter 3, slide 38 of 200 · quick check · id `ch3:check-burst-length-1504`*

**Question:** Sent 0000000000, received 0001011000. What is the length of the burst error?

- **A.** 3
- **B.** 4  (correct)
- **C.** 5
- **D.** 10

**Answer:** B. 4

**Why:** Number the bits from the left, starting at 1: bits 4, 6 and 7 changed. Burst length runs from the first to the last corrupted bit: 7 − 4 + 1 = **4**.

**Why not the others:**
- A: 3 is how many bits changed. Length counts the whole span, including bit 5, which survived.
- C: Count again: positions 4 to 7 is four bits, not five.
- D: That is the size of the data unit, not the burst.

**Hint:** Find the first and the last corrupted bit.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 3*

#### Send a little extra so the receiver can check

*Label: Redundancy · Chapter 3, slide 39 of 200 · teaching slide · id `ch3:send-a-little-extra-so-the-receiver-can`*

Noise can flip one bit or thousands, so the receiver needs a way to tell. When you spell your name on the phone you say "B as in Bravo". The extra word carries no new information, but it lets the listener catch a mistake. Error control works the same way: the sender adds **redundant bits** to the data, computed from the data, so that data and redundant bits are **related in a way the receiver knows**.

The receiver recomputes that relation from what arrived. If data and redundant bits still fit, it keeps the data and strips the redundant bits off. If they do not fit, something was corrupted on the way. So redundancy is **added by the sender and removed by the receiver**, and it serves both strategies, detecting errors and correcting them.

**On the board:**

*Figure (drawn diagram). Labels: Receiver node; Sender node; Data 10100000000101010; 10100000000101010 1011101; data and redundancy; medium; OK?; yes; no:; reject.*

**Worked example.**

A relation you can check by hand: take the data 1011 and add one bit chosen so that the total number of 1s is even. 1011 holds three 1s, so the extra bit is 1 and 10111 is sent. If 10011 arrives, the receiver counts three 1s, an odd number, and knows that data and extra bit no longer fit. The figure's 7 redundant bits 1011101 come from a stronger relation, CRC division, which this module builds later; for now it is enough that the receiver can recompute them from the 17 data bits.

**Remember:** The sender computes the redundant bits from the data. The receiver recomputes them from what arrived, and if they do not match, the data was corrupted.

#### "Is it wrong?" versus "where is it wrong?"

*Label: Detection versus correction · Chapter 3, slide 40 of 200 · teaching slide · id `ch3:is-it-wrong-versus-where-is-it-wrong`*

Once the receiver can recompute the relation, it can ask one of two questions. **Error detection** asks only: did **any** error happen? The answer is yes or no. For detection, one flipped bit and a burst of twenty look the same: either way the frame is thrown away and must be sent again.

**Error correction** asks much more. To repair the data the receiver must know **how many** bits are wrong and, more importantly, **where they are**, because fixing a bit means flipping that exact bit back. Every possible answer to "where" is a separate case that the redundant bits must tell apart.

**Interactive model (described, since it runs only in the app):** Model: an 8-bit dataword, the student picks 1 to 4 corrupted bits; detection stays one yes/no question, correction must tell apart the placements drawn as strips: 8, 28, 56, 70 (up to e errors including no error: 9, 37, 93, 163).

**Worked example.**

Take an 8-bit data unit. If exactly one bit is wrong, it can be any of the 8 bits: **8 cases**. If exactly two bits are wrong, the first can be any of 8 bits and the second any of the other 7, which gives 8 × 7 = 56 choices; but each pair was counted twice (bit 2 then bit 5 is the same pair as bit 5 then bit 2), so there are 56 / 2 = **28 cases**. Detection only has to tell two answers apart: error or no error. Correcting up to two errors has to tell 1 + 8 + 28 = 37 situations apart (no error, one error, two errors). r redundant bits can spell 2^r different answers, because each extra bit doubles the count (1 bit gives 2, 2 bits give 4, 3 bits give 8). 2^5 = 32 is fewer than 37 and 2^6 = 64 is enough, so correcting two errors in 8 bits needs at least 6 redundant bits, where detection needs only 1.

**Remember:** Detection only answers "did any error happen?" with yes or no. Correction must also find how many bits are wrong and where they are, so it needs far more redundant bits.

#### Datawords become codewords

*Label: Block coding · Chapter 3, slide 41 of 200 · teaching slide · id `ch3:datawords-become-codewords`*

Most schemes in this module build the relation as a **block code**. Start with the smallest one, which the next slides use throughout and call C(3, 2), a name explained below. Its datawords are 2 bits long, and the sender adds 1 extra bit to each, so every codeword is 3 bits long: 00 is sent as 000, 01 as 011, 10 as 101 and 11 as 110.

Three bits can form 2 × 2 × 2 = 8 patterns, but the sender only ever produces 4 of them. Those 4 are the **valid codewords**. The other 4 are **invalid**: the sender never transmits them, so receiving one proves that something changed on the way.

**On the board:**

| 3-bit pattern | Valid? | Dataword it carries |
|---|---|---|
| 000 | valid | 00 |
| 001 | invalid |   |
| 010 | invalid |   |
| 011 | valid | 01 |
| 100 | invalid |   |
| 101 | valid | 10 |
| 110 | valid | 11 |
| 111 | invalid |   |

**The general names**

In general the message is split into blocks of **k** bits, the **datawords**. The sender adds **r** redundant bits to each, giving an **n**-bit **codeword**, so n = k + r. A code is named C(n, k): the 3-bit code in the table is C(3, 2), with n = 3, k = 2 and r = 1.

Valid: 2^k codewords, one per dataword

Invalid: 2^n − 2^k patterns

**Worked example.**

For C(3, 2): 2^2 = 4 valid codewords, and 2^3 − 2^2 = 8 − 4 = 4 invalid patterns, exactly the four "invalid" rows of the table.

**Remember:** Only 2^k of the 2^n possible n-bit patterns are valid codewords. If the receiver gets one of the other 2^n − 2^k patterns, an error happened.

#### The receiver can only spot invalid codewords

*Label: Detection in block coding · Chapter 3, slide 42 of 200 · teaching slide · id `ch3:the-receiver-can-only-spot-invalid-codewords`*

Now send C(3, 2) across a link. The sender encodes the dataword 01 as the codeword **011**, and three different things can arrive.

| Received | Bits changed | Valid? | The receiver |
|---|---|---|---|
| 011 | none | valid | extracts 01, correct |
| 111 | 1, the first bit | invalid | discards it |
| 000 | 2, the second and third bits | valid (the codeword of 00) | extracts 00, **wrong** |

The third case is the danger. Two errors turned one valid codeword into **another valid codeword**, and the receiver, which only knows the list of valid codewords, accepts 000 and delivers 00, a dataword that was never sent. **A code detects only the errors it was designed for**: C(3, 2) is built to catch one error, not two.

**What every block-code receiver does**

The sender's encoder, called the **generator** in the figure, turns each k-bit dataword into an n-bit codeword. The codeword crosses an unreliable link. The receiver's **checker** looks it up: if it is valid, the dataword is **extracted**; if not, the codeword is **discarded**. So detection works only when two things hold: (1) the receiver **knows the list of valid codewords**, and (2) the error turned the codeword into an **invalid** one. (CRC, later, reuses the word generator for its divisor.)

**On the board:**

*Figure (drawn diagram). Labels: Sender; Dataword (k); Generator; Codeword (n); unreliable link; Receiver; Checker; invalid: discard.*

**Remember:** An error is caught only if it turns a valid codeword into an invalid one. Two errors turned 011 into 000, another valid codeword, so the receiver accepted a wrong dataword.

#### Count the bits that differ

*Label: Hamming distance · Chapter 3, slide 43 of 200 · teaching slide · id `ch3:count-the-bits-that-differ`*

The C(3, 2) case turned on a count: 011 and 000 are two flips apart, and two flips were enough to fool the receiver. To reason about any code we need a name for that count. The **Hamming distance** d(x, y) between two words **of equal size** is the number of positions where their bits differ. It is also the number of bit flips that turn one word into the other.

**XOR finds the differences**

The quick way to find it uses **XOR** (exclusive or), written ⊕. XOR compares two bits: 0 ⊕ 0 = 0, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1 and 1 ⊕ 0 = 1. So XOR gives **1 exactly where the two bits differ**. Applied position by position to two words, it marks every difference with a 1, which gives the rule: **XOR the words, then count the 1s**. Two facts follow from the four rules: a word XORed with itself gives all 0s, and XOR with all 1s flips every bit of the other word (10011 ⊕ 11111 = 01100).

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the professor's two examples as rows x, y and x XOR y with the 1s highlighted: d(000, 011) = 2 (XOR 011) and d(10101, 11110) = 3 (XOR 01011). Rule: XOR the words and count the 1s.

**Worked example.**

d(000, 011): 000 ⊕ 011 = 011, which holds two 1s, so d = **2**. d(10101, 11110): position by position, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1 and 1 ⊕ 0 = 1, so 10101 ⊕ 11110 = 01011, which holds three 1s, so d = **3**.

**Remember:** The Hamming distance d(x, y) is the number of 1s in x ⊕ y, which is the number of positions where x and y differ.

#### d_min decides what a code can detect

*Label: Minimum distance · Chapter 3, slide 44 of 200 · teaching slide · id `ch3:d-min-decides-what-a-code-can-detect`*

A code has many pairs of valid codewords, and an error slips through when it carries one codeword exactly onto another. The pair that is easiest to confuse is the closest pair, so the **minimum Hamming distance** d_min of a code is the smallest distance between **any two valid codewords**. It is the weakest spot of the code.

**C(3, 2), every pair**

Four codewords make six pairs: d(000, 011) = 2, d(000, 101) = 2, d(000, 110) = 2, d(011, 101) = 2 (011 ⊕ 101 = 110), d(011, 110) = 2 (011 ⊕ 110 = 101) and d(101, 110) = 2 (101 ⊕ 110 = 011). The smallest is 2, so d_min = 2.

**Why s errors need d_min = s + 1**

Picture a valid codeword x with a circle of radius s around it: every word that s or fewer flips can reach from x. If the nearest other codeword y lies outside that circle, then s errors can never land on a valid word. They always produce an invalid word, and the receiver detects them. y lies outside the circle when d(x, y) is at least s + 1. So to guarantee detecting up to s errors, a code needs **d_min = s + 1** (or more). Turned round, a code detects up to s = d_min − 1 errors.

**Interactive model (described, since it runs only in the app):** Model on the detection circle: x and y are the closest codewords, dmin apart (chips 1 to 6, default 4); a slider sets s errors and the circle of radius s around x grows; for s < dmin y stays outside (detected), at s = dmin y is reachable (undetected). So detect up to s = dmin - 1 (dmin 2 -> 1, dmin 4 -> 3).

**Worked example.**

C(3, 2) has d_min = 2, so it detects up to s = 2 − 1 = 1 error, and the 011-to-000 case showed 2 errors slipping through. A code with d_min = 4 detects up to 4 − 1 = 3 errors.

**Remember:** To detect up to s errors, a code needs d_min = s + 1.

#### XOR two codewords, get a codeword

*Label: Linear block codes · Chapter 3, slide 45 of 200 · teaching slide · id `ch3:xor-two-codewords-get-a-codeword`*

Six pairs were easy to check for 4 codewords, but a code with 256 codewords has 256 × 255 / 2 = 32,640 pairs. A large family of codes has a shortcut. A **linear block code** is one where the XOR of **any two valid codewords** is again a valid codeword. Almost every block code in use today is linear, because the property makes codes easy to build and to analyse.

Call the number of 1s in a word its **weight**. For a linear code, **d_min is the weight of the non-zero codeword with the fewest 1s**.

**Why the lightest codeword gives d_min.**

(1) The distance d(x, y) is the weight of x ⊕ y, because the XOR has a 1 exactly where x and y differ. (2) In a linear code x ⊕ y is itself a codeword, and it is not all 0s when x and y differ, so every distance between two codewords is the weight of some non-zero codeword. (3) The other way round, the all-0s word is a codeword, because x ⊕ x = 0…0, and the distance from it to any codeword c is the weight of c. So the distances between codewords are exactly the weights of the non-zero codewords, and the smallest distance is the smallest weight.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the XOR table of the professor's C(3, 2) code 000, 011, 101, 110; every cell is again one of the codewords (marked example 011 XOR 101 = 110), and a row with the number of 1s in each codeword (0, 2, 2, 2). Point: the code is linear, so dmin = the smallest weight of a non-zero codeword = 2.

**Worked example.**

C(3, 2) is linear: 011 ⊕ 101 = 110, 011 ⊕ 110 = 101 and 101 ⊕ 110 = 011 are all codewords. Its non-zero codewords 011, 101 and 110 each have weight 2, so d_min = 2, the same answer as the six pairs, found from three words.

**Remember:** In a linear code, the XOR of any two codewords is another codeword. For such a code, d_min is the number of 1s in the non-zero codeword with the fewest 1s.

#### Codewords and distances

*Label: Class activity B2 · Chapter 3, slide 46 of 200 · teaching slide · id `ch3:codewords-and-distances`*

**Class activity B2.**

a. A 20-bit dataword becomes a 25-bit codeword: k = ?, n = ?, r = ?

b. An 8-bit dataword gets 2 redundant bits: how many valid and how many invalid codewords?

c. Find d(10000, 00000), d(10101, 10000), d(00000, 11111) and d(00000, 00000).

d. To detect 2-bit errors, d_min must be what?

Each part uses one idea of the block-code slides: the names k, r and n; the counts 2^k and 2^n − 2^k; XOR and count the 1s; and the detection rule d_min = s + 1.

**On the board:**

| Part | Working | Answer |
|---|---|---|
| a | The dataword is k bits and the codeword n bits, and r = n − k = 25 − 20 | k = 20, n = 25, r = **5** |
| b | k = 8 and r = 2, so n = 10. Valid: 2^8 = 256. Invalid: 2^10 − 2^8 = 1024 − 256 | **256** valid, **768** invalid |
| c | 10000 ⊕ 00000 = 10000 10101 ⊕ 10000 = 00101 00000 ⊕ 11111 = 11111 00000 ⊕ 00000 = 00000 | **1**, **2**, **5** and **0** |
| d | s = 2, so d_min = s + 1 = 2 + 1 | d_min = **3** |

d(00000, 00000) = 0 because a word differs from itself nowhere. A distance of 0 never appears between two different codewords.

#### Quick check: d_min

*Chapter 3, slide 47 of 200 · quick check · id `ch3:check-d-min-e5a4`*

**Question:** A linear code has the codewords 0000, 0111, 1011, 1100. What is d_min?

- **A.** 1
- **B.** 2  (correct)
- **C.** 3
- **D.** 4

**Answer:** B. 2

**Why:** For a linear code, d_min is the fewest 1s in a non-zero codeword: 0111 and 1011 have three, but **1100 has two**. Check: d(0111, 1011) = 2.

**Why not the others:**
- A: No two codewords differ in only one bit.
- C: 3 is the most common weight here, but d_min is the **smallest**.
- D: 4 is the word length. d(0000, 1100) is only 2.

**Hint:** Count the 1s in each non-zero codeword and take the smallest.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 14*

#### One extra bit makes the count of 1s even

*Label: Parity-check code · Chapter 3, slide 48 of 200 · teaching slide · id `ch3:one-extra-bit-makes-the-count-of-1s-even`*

Look again at C(3, 2): its codewords 000, 011, 101 and 110 all hold an even number of 1s. Its extra bit was chosen to make the count of 1s even, and that is the cheapest detecting code there is. With 4 data bits instead of 2 the code is **C(5, 4)**: n = k + 1, and the one added bit, the **parity bit**, is chosen so that every codeword holds an **even number of 1s** (even parity).

The dataword 1011 holds three 1s, an odd count, so its parity bit must be 1: the codeword is 1011**1**, with four 1s. The dataword 1100 already holds two 1s, so its parity bit is 0: 11000.

**On the board:**

| Dataword | 1s | Codeword |   | Dataword | 1s | Codeword |
|---|---|---|---|---|---|---|
| 0000 | 0 | 0000**0** |   | 1000 | 1 | 1000**1** |
| 0001 | 1 | 0001**1** |   | 1001 | 2 | 1001**0** |
| 0010 | 1 | 0010**1** |   | 1010 | 2 | 1010**0** |
| 0011 | 2 | 0011**0** |   | 1011 | 3 | 1011**1** |
| 0100 | 1 | 0100**1** |   | 1100 | 2 | 1100**0** |
| 0101 | 2 | 0101**0** |   | 1101 | 3 | 1101**1** |
| 0110 | 2 | 0110**0** |   | 1110 | 3 | 1110**1** |
| 0111 | 3 | 0111**1** |   | 1111 | 4 | 1111**0** |

All sixteen codewords of C(5, 4). The parity bit, in bold, is the last bit; an odd count in the "1s" column gets a 1, an even count a 0.

**Why d_min is 2.**

The code is linear: XOR two words with an even number of 1s and the result again has an even number. So d_min is the fewest 1s in a non-zero codeword. Every non-zero codeword holds at least two 1s (00011 is one with exactly two), because one 1 alone would be an odd count. By d_min = s + 1, the code is guaranteed to detect s = 1 error. The next slides test how far that goes.

**Remember:** Even parity: the parity bit makes the total number of 1s even. C(5, 4) has d_min = 2, so it detects any single-bit error.

#### Add everything mod 2

*Label: Parity encoder and decoder · Chapter 3, slide 49 of 200 · teaching slide · id `ch3:add-everything-mod-2`*

A circuit does not count to four and ask whether the answer is even. It adds the bits **modulo 2**, where 1 + 1 = 0, which is exactly XOR. The running sum flips with every 1 it meets, so it **ends at 1 exactly when the count of 1s is odd**. Name the dataword bits a_3 a_2 a_1 a_0 and the parity bit r_0. At the receiver the same five positions get new names, b_3 b_2 b_1 b_0 q_0, because what arrives may differ from what was sent.

Sender: r_0 = a_3 + a_2 + a_1 + a_0 (mod 2)

Receiver: s_0 = b_3 + b_2 + b_1 + b_0 + q_0 (mod 2)

The receiver's result s_0 is called the **syndrome**. A syndrome of 0 means the count of 1s is still even, so the receiver accepts the dataword; a syndrome of 1 means the count became odd, so it discards the codeword.

**On the board:**

*Figure (drawn diagram). Labels: Sender: encoder; Receiver: decoder; Dataword a₃a₂a₁a₀ = 1011; Generator: r₀ = 1+0+1+1 = 1; Codeword 10111; link; Received b₃b₂b₁b₀q₀ = 10111; Checker: s₀ = 1+0+1+1+1 = 0; Decision: s₀ = 0, accept 1011.*

**Worked example.**

Sender: 1 + 0 + 1 + 1 = 3, and 3 mod 2 = **1**, the same parity bit that counting gave. Receiver, if 10111 arrives untouched: 1 + 0 + 1 + 1 + 1 = 4, and 4 mod 2 = **0**, so the syndrome is 0 and the receiver accepts 1011.

**Remember:** The sender sets the parity bit to the sum of the data bits mod 2. The receiver adds all the received bits mod 2 to get the syndrome: 0 means accept, 1 means discard. It learns that the count is wrong, never which bit.

#### What parity catches and what it misses

*Label: Five scenarios · Chapter 3, slide 50 of 200 · teaching slide · id `ch3:what-parity-catches-and-what-it-misses`*

So which kinds of damage make the count of 1s odd? Send the dataword 1011 as the codeword 10111 and damage it in five ways. The column that decides each case is the number of 1s that arrive.

**On the board:**

| Case | Received | Flips | 1s | s_0 | Result |
|---|---|---|---|---|---|
| No error | 10111 | 0 | 4 | 0 | Dataword 1011 accepted |
| One data bit flipped | 10011 | 1 | 3 | 1 | Discarded |
| Parity bit r_0 flipped | 10110 | 1 | 3 | 1 | Discarded (the data was fine) |
| **r_0 and a_3 flipped** | **00110** | **2** | **2** | **0** | **Wrong dataword 0011 accepted** |
| a_3, a_2, a_1 flipped | 01011 | 3 | 3 | 1 | Discarded |

**Why even numbers slip through**

**Every flipped bit changes the count of 1s by exactly one**, turning an even count odd or an odd count even. One flip or three flips leave the count odd, and the receiver discards. Two flips undo each other: 4 ones became 2, still even. So parity **detects any odd number of errors and never an even number**.

**Watch the third case.** Only the parity bit flipped and the four data bits arrived intact, yet the codeword is thrown away, because the receiver cannot tell which of the five bits changed.

The fourth case is the weakness to fix. Two errors in the same unit are invisible to a parity bit that looks along that unit. What if a second set of parity bits looked across the units?

**Remember:** Parity detects any odd number of errors and never an even number, because each flip changes the count of 1s by one.

#### Quick check: parity

*Chapter 3, slide 51 of 200 · quick check · id `ch3:check-parity-3fbe`*

**Question:** A C(5, 4) even-parity codeword suffers **two** bit errors, both in the data part. What happens at the receiver?

- **A.** Syndrome 1, discarded
- **B.** Syndrome 0, the correct dataword is accepted
- **C.** Syndrome 0, a wrong dataword is accepted  (correct)
- **D.** Syndrome 1, the parity bit is corrected

**Answer:** C. Syndrome 0, a wrong dataword is accepted

**Why:** Two flips keep the count of 1s even, so the syndrome is 0 and the codeword is accepted. Since data bits changed, the extracted dataword is **wrong**.

**Why not the others:**
- A: Two flips leave the count even. Only an odd number of flips makes the syndrome 1.
- B: The data bits changed, so the dataword can't be the correct one.
- D: Simple parity never corrects anything; it can only say yes or no.

**Hint:** Does flipping two bits change whether the count of 1s is even?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 19*

#### Parity on every row and every column

*Label: Two-dimensional parity · Chapter 3, slide 52 of 200 · teaching slide · id `ch3:parity-on-every-row-and-every-column`*

Lay several data units out as the rows of a table and give every row its parity bit, as C(5, 4) did. Then add one more row that holds a parity bit for every **column**. Two errors in one row cancel along that row, but **they sit in two different columns, so the columns can still see them**. The receiver re-checks every row and every column, and any line with an odd count of 1s means an error.

**Building the block**

The data is four 7-bit units: 1100111, 1011101, 0111001 and 0101001, one per row. First each row is counted: 5, 5, 4 and 3 ones, so the row parity bits are 1, 1, 0 and 1. Then each of the 8 columns is counted downwards, the new parity column included: 2, 3, 2, 3, 2, 1, 4 and 3. Each odd count gets a 1, so the column-parity row is 01010101.

**Interactive model (described, since it runs only in the app):** Static count-annotated grid (figure kit bitGrid), no controls. The sender builds 2D parity on the four 7-bit units 1100111, 1011101, 0111001, 0101001: row counts 5, 5, 4, 3 give row parity bits 1, 1, 0, 1 (amber); the 1s-down row under the block counts each of the 8 columns, parity column included: 2, 3, 2, 3, 2, 1, 4, 3; under a rule, the column-parity row 01010101 (odd count down gives 1). Sent: 11001111 10111011 01110010 01010011 01010101.

**Worked example.**

The sender transmits the five rows one after another, 40 bits for 28 bits of data: 11001111 10111011 01110010 01010011 01010101. The last bit of the column-parity row checks the row parities 1, 1, 0 and 1: three 1s, an odd count, so it is 1.

**Remember:** The sender adds a parity bit to every row, then a row of parity bits under every column, the parity column included. The receiver re-checks every row and every column.

#### One error has an address

*Label: At the receiver · Chapter 3, slide 53 of 200 · teaching slide · id `ch3:one-error-has-an-address`*

Suppose one bit is flipped on the way: row 2, column 3, where a 1 arrives as 0. The receiver recounts every row and every column of the block it received. Next to it is the case that defeated a single parity bit: two flips in the same row, at columns 3 and 6.

**Interactive model (described, since it runs only in the app):** Two static grids of the received block (rows 11001111, 10111011, 01110010, 01010011 and the column-parity row 01010101), every row count beside the rows and every column count under them, failing lines tinted, flipped bits outlined. Left: one error at row 2, column 3: row 2 has 5 ones and fails, column 3 has 1 and fails, every other line is even; the error is located at the crossing. Right: two errors in row 2, columns 3 and 6: row 2 has 6 ones and passes, columns 3 and 6 hold 1 and 3 ones and fail; detected, not located.

**Worked example.**

**One error.** Row 2 drops from 6 ones to 5 and fails; column 3 drops from 2 ones to 1 and fails; every other row and column still holds an even count. The bad bit must sit where the failing row and the failing column cross, so the receiver has not only **detected** the error, it has **located** it, and could flip it back.

**Two errors in row 2.** Row 2 is back to 6 ones and passes, because the two flips cancel along the row. But the flips sit in columns 3 and 6, which now hold 1 and 3 ones and fail. The pair is **detected**; with two failing columns and no failing row, it is not located.

**Remember:** One error fails one row and one column, and sits where they cross. Two errors in one row pass the row but fail two columns.

#### What 2D parity catches and what it misses

*Label: 2D parity · Chapter 3, slide 54 of 200 · teaching slide · id `ch3:what-2d-parity-catches-and-what-it-misses`*

More errors make the picture less clear, and at four errors it can go wrong. The first block has three errors: row 1 column 2, row 2 column 4 and row 3 column 4. The second has four errors placed on the corners of a rectangle: rows 1 and 3, columns 2 and 5.

**Interactive model (described, since it runs only in the app):** Two static grids of the same received block. Left: three errors (row 1 column 2, row 2 column 4, row 3 column 4): rows 1, 2 and 3 fail (5, 5 and 3 ones) and column 2 fails (3 ones); column 4 holds two flips that cancel; detected, not located. Right: four errors at the corners of a rectangle (rows 1 and 3, columns 2 and 5): every row and column count is even, nothing fails, the error is missed.

**Worked example.**

**Three errors** fail rows 1, 2 and 3 and column 2. Column 4 holds two of the flips, which cancel there. The error is detected, but there is no single crossing to fix. **Four errors at the corners of a rectangle** put two flips in each of rows 1 and 3 and two in each of columns 2 and 5, so every count stays even and nothing fails: the receiver accepts a block with four wrong bits.

| Errors | Lines that fail | Detected | Located |
|---|---|---|---|
| 1 | one row and one column | yes | yes, at the crossing |
| 2 in one row | two columns | yes | no |
| 2 in different rows and columns | two rows and two columns | yes | no (four crossings) |
| 3, as in the first block | three rows and one column | yes | no |
| **4 at rectangle corners** | **none** | **no** | no |

**Why 1, 2 or 3 errors always show.**

A line fails when it holds an odd number of flips. One flip makes its row odd. Two flips in the same row sit in two different columns, one flip each, so both columns fail; two flips in different rows put one flip in each row, so both rows fail. Three flips cannot pair up in every row: the rows' flip counts add up to 3, an odd number, so at least one row holds an odd count and fails. Only with four flips can every row and every column hold an even number, and the smallest such pattern is the rectangle.

So 2D parity always detects 1, 2 or 3 errors. The blind spot is **four errors at the corners of a rectangle**, where each pair cancels in its row and in its column.

**Keep this idea.**

A failing row and a failing column together name one cell. The Hamming code at the end of this module makes that address exact, without the grid.

**Remember:** 2D parity always detects 1, 2 or 3 errors, and it locates a single error where the failing row and column cross. Four errors at the corners of a rectangle are missed.

#### Find the parity bit

*Label: Class activity B3 · Chapter 3, slide 55 of 200 · teaching slide · id `ch3:find-the-parity-bit`*

**Class activity B3.**

Assuming even parity, find the parity bit for each data unit: a. 1001011, b. 0001100, c. 1000000, d. 1110111.

Count the 1s in each unit. **An odd count needs a parity bit of 1** to become even; an even count already is even, so its parity bit is 0.

**On the board:**

|   | Data unit | 1s | Parity bit | Sent |
|---|---|---|---|---|
| a. | 1001011 | 4, even | **0** | 1001011**0** |
| b. | 0001100 | 2, even | **0** | 0001100**0** |
| c. | 1000000 | 1, odd | **1** | 1000000**1** |
| d. | 1110111 | 6, even | **0** | 1110111**0** |

Only unit c needs a 1: its single 1 becomes two. Every codeword in the last column holds an even number of 1s.

Parity, flat or in two directions, was built for scattered errors. On a real wire, noise usually lasts longer than one bit and flips a run of neighbours, a burst, and an even number of flips in one unit is exactly what a parity bit cannot count. That is why LANs and WANs use the next method, CRC.

#### Rotate a codeword, still a codeword

*Label: Cyclic codes · Chapter 3, slide 56 of 200 · teaching slide · id `ch3:rotate-a-codeword-still-a-codeword`*

The method LANs and WANs use against bursts is the **CRC** (cyclic redundancy check), and its name comes from the family it belongs to. A **cyclic code** is a linear code with one extra property: **rotating any codeword gives another codeword**. To rotate left, every bit moves one place to the left and the bit pushed off the left end comes back on the right.

The table is the textbook's C(7, 4) CRC code (Table 3.3): 16 codewords of 7 bits, each a 4-bit dataword followed by 3 redundant bits. The redundant bits come from dividing by 1011, which the next slides teach; here only the rotation matters. The Ethernet frame in Chapter 4 ends with a CRC of the same kind, only longer.

| Dataword | Codeword |   | Dataword | Codeword |
|---|---|---|---|---|
| 0000 | 0000000 |   | 1000 | 1000101 |
| 0001 | 0001011 |   | 1001 | 1001110 |
| 0010 | 0010110 |   | 1010 | 1010011 |
| 0011 | 0011101 |   | 1011 | 1011000 |
| 0100 | 0100111 |   | 1100 | 1100010 |
| 0101 | 0101100 |   | 1101 | 1101001 |
| 0110 | 0110001 |   | 1110 | 1110100 |
| 0111 | 0111010 |   | 1111 | 1111111 |

**Interactive model (described, since it runs only in the app):** Table 3.3 C(7,4) codewords: rotate a codeword left or right and see it stays in the table; XOR two codewords and see the result is a codeword (e.g. 0010110 xor 1111111 = 1101001).

**Worked example.**

Rotate 1011000 left: the leading 1 leaves the left end and returns on the right, giving 0110001. Both are in the table: 1011000 is the codeword of the dataword 1011, and 0110001 is the codeword of 0110.

Rotation only names the family; nobody computes with it. What you will do with CRC is division, which comes next.

**Remember:** In a cyclic code, rotating any codeword gives another codeword. CRC is the cyclic code used in LANs and WANs, and it is computed by division.

#### Make the codeword divide exactly

*Label: How CRC works · Chapter 3, slide 57 of 200 · teaching slide · id `ch3:make-the-codeword-divide-exactly`*

CRC turns error detection into a divisibility test. Sender and receiver agree on a **divisor**, which CRC also calls the **generator**. The sender builds a codeword that the divisor goes into **exactly**, with remainder 0. The receiver divides what arrives by the same divisor: a remainder of 0 means it accepts, any other remainder means bits were damaged.

**First in ordinary numbers**

Say the data is the digit 1 and the agreed divisor is 7. The sender appends three zeros to make room, giving 1000, and divides: 1000 = 7 × 142 + 6, remainder 6. Taking the remainder away gives 1000 − 6 = 994 = 7 × 142, which 7 divides exactly. But the subtraction borrowed from the front: the data digit 1 has become 0, so the data is lost.

**Mod-2 arithmetic has no borrows**

CRC computes in **mod-2 arithmetic**. Each column of bits is worked on its own, with no carries and no borrows, and adding and subtracting are both **XOR**: 0 ⊕ 0 = 0, 0 ⊕ 1 = 1, 1 ⊕ 0 = 1 and 1 ⊕ 1 = 0. In ordinary binary 1001 + 1011 = 10100 (9 + 11 = 20), with carries; in mod 2, 1001 ⊕ 1011 = 0010, and 1001 − 1011 gives the same 0010. So when the sender takes the remainder away from the appended zeros, nothing borrows from the dataword: the remainder simply fills in the zeros.

**On the board:**

Sender: append n − k 0s to the dataword, divide by the divisor, put the remainder in place of the 0s

Receiver: divide the whole codeword as it arrived; the remainder is the syndrome; all 0s means accept

*Figure (drawn diagram). Labels: Sender: encoder; Receiver: decoder; Dataword a₃a₂a₁a₀ + 000; Generator: divide, keep remainder; Codeword a₃a₂a₁a₀ r₂r₁r₀; link; Codeword b₃b₂b₁b₀ q₂q₁q₀; Checker: divide → syndrome s₂s₁s₀; Decision logic: 000 accept; any other syndrome: discard.*

**Worked example.**

Why the codeword divides exactly: the dividend with zeros appended equals quotient × divisor + remainder. Taking the remainder away leaves quotient × divisor, a multiple of the divisor. In mod 2, taking away is the same as adding, and adding the remainder to the appended zeros only writes the remainder into them, so the dataword in front is untouched. The receiver does the same division on the whole codeword, with nothing appended, and its remainder, the **syndrome**, is all 0s when nothing changed.

**Remember:** The sender appends r zeros, divides mod 2 (XOR), and puts the remainder in place of the zeros. The receiver divides the whole codeword again, and a syndrome of all 0s means accept.

#### 1001 divided by 1011, step by step

*Label: Division in the encoder · Chapter 3, slide 58 of 200 · teaching slide · id `ch3:1001-divided-by-1011-step-by-step`*

Now a real division: dataword **1001**, divisor **1011**. The divisor has 4 bits, so every remainder fits in 3 bits: r = 4 − 1 = 3 = n − k, and with k = 4 the codeword has n = 4 + 3 = 7 bits, a C(7, 4) code. Append three zeros, giving the dividend 1001000.

Each step looks at a window as wide as the divisor. If its **leftmost bit is 1**, the divisor "goes in": write 1 in the quotient and XOR the window with the divisor. If it is **0**, write 0 and XOR with 0000. Then drop the leading 0 and bring down the next bit. The rule "multiply = AND, subtract = XOR" says the same: the quotient bit times the divisor is a bit-by-bit AND (1 AND a bit keeps the bit, 0 AND a bit gives 0), so it gives 1011 or 0000, and subtracting is XOR.

**Step through** (5 steps):
1. Dividend 1001000, divisor 1011. The first window is the first 4 bits, **1001**.
2. The window is **1001**. Its leftmost bit is **1**, so the divisor goes in: quotient bit 1, and you XOR with **1011**. 1001 ⊕ 1011 = 0010. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **0100**.
3. The window is **0100**. Its leftmost bit is **0**, so the divisor does not go in: quotient bit 0, and you XOR with **0000**, which changes nothing. 0100 ⊕ 0000 = 0100. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **1000**.
4. The window is **1000**. Its leftmost bit is **1**, so the divisor goes in: quotient bit 1, and you XOR with **1011**. 1000 ⊕ 1011 = 0011. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **0110**.
5. The window is **0110**. Its leftmost bit is **0**, so the divisor does not go in: quotient bit 0, and you XOR with **0000**, which changes nothing. 0110 ⊕ 0000 = 0110. The leading bit is always 0 now, so drop it. Nothing is left to bring down, so **110** is the **remainder**. The quotient 1010 is **discarded**; only the remainder matters. Codeword: 1001 | **110** = **1001110**.

**Interactive model (described, since it runs only in the app):** Step-through of the professor's  encoder: dataword 1001, divisor 1011, dividend 1001000; remainder 110, codeword 1001110.

**Remember:** If the leftmost bit of the window is 1, XOR the window with the divisor. If it is 0, XOR it with all zeros. The quotient is thrown away, and only the remainder is kept.

#### Zero syndrome or not

*Label: Division in the decoder · Chapter 3, slide 59 of 200 · teaching slide · id `ch3:zero-syndrome-or-not`*

The receiver of 1001110 divides by the same divisor 1011, but **without appending anything**: the 3 redundant bits already sit where the zeros were. Two cases, side by side: the codeword arriving intact, and the same codeword with bit a_0, the fourth bit from the left, flipped from 1 to 0, so that 1000110 arrives.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: two printed long divisions by 1011 with nothing appended. Intact 1001110: rows 1001 xor 1011 = 0010, 0101 xor 0000 = 0101, 1011 xor 1011 = 0000, 0000 xor 0000 = 0000, syndrome 000, accept 1001. Bit a0 (fourth from the left) flipped, 1000110: 1000 xor 1011 = 0011, 0111 xor 0000 = 0111, 1111 xor 1011 = 0100, 1000 xor 1011 = 0011, syndrome 011, discard.

**Worked example.**

**Intact, 1001110.** 1001 ⊕ 1011 = 0010; bring down 1: 0101 ⊕ 0000 = 0101; bring down 1: 1011 ⊕ 1011 = 0000; bring down 0: 0000 ⊕ 0000 = 0000. The syndrome is **000**, so the receiver accepts and keeps the dataword 1001.

**Corrupted, 1000110.** 1000 ⊕ 1011 = 0011; bring down 1: 0111 ⊕ 0000 = 0111; bring down 1: 1111 ⊕ 1011 = 0100; bring down 0: 1000 ⊕ 1011 = 0011. The syndrome is **011**. **Non-zero, so the dataword is discarded.**

**Remember:** The receiver divides the codeword as it arrived, with no zeros appended. A syndrome of 000 means accept, and any other syndrome means discard.

#### Quick check: mod-2 division

*Chapter 3, slide 60 of 200 · quick check · id `ch3:check-mod-2-division-6b9f`*

**Question:** In CRC division, the current window is 0110 and the divisor is 1011. What do you XOR the window with?

- **A.** 1011, because the window is not zero
- **B.** 0000, because its leftmost bit is 0  (correct)
- **C.** 1011, then shift the quotient left
- **D.** Nothing: stop, 0110 is the remainder

**Answer:** B. 0000, because its leftmost bit is 0

**Why:** The decision only looks at the **leftmost bit**. It is 0, so the divisor does not go in: quotient bit 0, XOR with **0000**.

**Why not the others:**
- A: It's not about the whole window being zero. Only the leftmost bit decides.
- C: The quotient bit here is 0, and you still use 0000.
- D: You stop only when there is no bit left to bring down. The remainder is one bit shorter than the divisor.

**Hint:** Which single bit decides?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 26*

#### Generate a CRC codeword

*Label: Class activity B4 · Chapter 3, slide 61 of 200 · teaching slide · id `ch3:generate-a-crc-codeword`*

**Class activity B4.**

Dataword 101001111, divisor 10111. How many 0s do you append before dividing? Show the binary division and give the codeword sent.

The divisor has 5 bits, so the remainder has 5 − 1 = 4 bits and the sender appends **four 0s**: the dividend is 1010011110000, 13 bits. Then the 1001-by-1011 method runs for 9 steps, one per bit of the dataword.

**Interactive model (described, since it runs only in the app):** Static printed long division for class activity B4, no controls: 1010011110000 (dataword 101001111 with four 0s) divided by 10111; nine steps, quotient 100110111, remainder 0101; codeword 1010011110101. The receiver dividing 1010011110101 by 10111 gets 0000.

**Worked example.**

1. 10100 ⊕ 10111 = 00011, bring down 1: 00111. 2. 00111 ⊕ 00000 = 00111, bring down 1: 01111. 3. 01111 ⊕ 00000 = 01111, bring down 1: 11111. 4. 11111 ⊕ 10111 = 01000, bring down 1: 10001. 5. 10001 ⊕ 10111 = 00110, bring down 0: 01100. 6. 01100 ⊕ 00000 = 01100, bring down 0: 11000. 7. 11000 ⊕ 10111 = 01111, bring down 0: 11110. 8. 11110 ⊕ 10111 = 01001, bring down 0: 10010. 9. 10010 ⊕ 10111 = 00101, nothing left to bring down.

The remainder is **0101** (keep the leading 0: it must have 4 bits), so the codeword is 101001111 followed by 0101: **1010011110101**. The receiver's check: dividing 1010011110101 by 10111 runs the same first six steps, then 11001 ⊕ 10111 = 01110, 11100 ⊕ 10111 = 01011 and 10111 ⊕ 10111 = 00000, leaving 0000. The quotient, 100110111, is thrown away as always.

**Remember:** With a 5-bit divisor, append four 0s; the remainder 0101 replaces them, and the codeword 1010011110101 divides by 10111 with remainder 0000.

#### Bits as a polynomial

*Label: Polynomials · Chapter 3, slide 62 of 200 · teaching slide · id `ch3:bits-as-a-polynomial`*

The rules for choosing a good divisor are written in a different notation, so we need it first. CRC is usually described with **polynomials**, which are just another way of writing the same bits. Each bit is the coefficient of a power of x, with the rightmost bit as x^0. A 7-bit pattern a_6 … a_0 becomes a_6x^6 + … + a_0x^0, and the terms with coefficient 0 are dropped. The **degree** of a polynomial is its highest power, one less than the number of bits.

So **1000011 = x^6 + x + 1**, of degree 6. Encoding is then polynomial division by the generator g(x). Appending 3 zeros is the same as multiplying by x^3, so the dataword x^3 + 1 (1001) becomes x^6 + x^3 (1001000) before it is divided by g(x) = x^3 + x + 1 (1011).

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the bits 1000011 with the power of x under each (x^6 ... x^0, rightmost bit x^0), the 1 bits highlighted with leaders to x^6 + x + 1. Below, the professor's division written both ways: dataword 1001 = x^3 + 1, divisor g(x) 1011 = x^3 + x + 1, remainder 110 = x^2 + x, codeword 1001110 = x^6 + x^3 + x^2 + x.

**Worked example.**

The 1001-by-1011 division in polynomials: x^6 ÷ x^3 = x^3, and x^3 × (x^3 + x + 1) = x^6 + x^4 + x^3. Subtracting it from x^6 + x^3 (mod 2, equal terms cancel) leaves x^4. Then x^4 ÷ x^3 = x, and x × (x^3 + x + 1) = x^4 + x^2 + x, which leaves the remainder **x^2 + x** (110). The quotient x^3 + x is 1010, as in the bit division, and the codeword is x^6 + x^3 + x^2 + x (1001110).

**Remember:** Each bit is the coefficient of one power of x, so 1000011 = x^6 + x + 1. The degree is the number of bits minus 1.

#### The generators in real use

*Label: Standard polynomials · Chapter 3, slide 63 of 200 · teaching slide · id `ch3:the-generators-in-real-use`*

The standard generators carry their degree in their name: CRC-32 has degree 32. The generator has one more bit than its degree (x^32 down to x^0 is 33 bits), and the remainder it adds has as many bits as the degree, so CRC-32 adds 32 bits to every frame.

Not every bit pattern makes a good generator. A **qualified** generator must **have at least 2 bits**, and **both its leftmost and rightmost bits must be 1**. Together these mean it has at least 2 terms, one of them x^0. The leftmost bit is the highest power, which sets the degree, so it is 1 by definition. The rightmost 1 (an x^0 term) is what lets the generator catch every single-bit error, as the next slide shows.

**On the board:**

| Name | Bits | Used in |
|---|---|---|
| CRC-8 | 9 | ATM header |
| CRC-10 | 11 | ATM AAL |
| CRC-16 | 17 | HDLC |
| CRC-32 | 33 | LANs |

**Interactive model (described, since it runs only in the app):** Static table, no controls: CRC-8 100000111 (9 bits, degree 8, ATM header), CRC-10 11000110101 (11 bits, degree 10, ATM AAL), CRC-16 10001000000100001 (17 bits, degree 16, HDLC), CRC-32 (33 bits, degree 32, LANs), each with the remainder length r = degree and the rule check (at least 2 bits, first and last bit 1: yes); plus 1010 as a counter-example (last bit 0, not usable).

**Remember:** The number in the name is the degree (CRC-32 has degree 32), and the generator has one more bit (33). A qualified generator has at least 2 bits and starts and ends with 1, so it has at least 2 terms.

#### Which errors a generator always catches

*Label: CRC performance · Chapter 3, slide 64 of 200 · teaching slide · id `ch3:which-errors-a-generator-always-catches`*

Write the damage as a pattern too: the **error** e(x) has a 1 for every flipped bit. The receiver gets codeword + error. Dividing a sum leaves the sum of the two remainders, as with ordinary numbers: 14 divided by 7 leaves 0 and 9 leaves 2, so 14 + 9 = 23 leaves 0 + 2 = 2. The codeword leaves 0, so the syndrome is the remainder of the error alone, and **an error is missed only when the generator divides it exactly**. The table names, for each kind of error, the generators that can never divide it, and why. Let r be the generator's degree.

**On the board:**

| Errors | Caught when | Why |
|---|---|---|
| Single-bit | always, if the generator is qualified (at least 2 bits, both end bits 1, so at least 2 terms with an x^0 term) | The error is one term, x^i. Multiply the generator by anything: the product's highest term comes from the generator's highest term and its lowest term from the generator's x^0 term. They are different powers, so every multiple has at least two terms and is never the single term x^i. |
| Any odd number | if the generator is divisible by x + 1 (binary 11) | Put x = 1 into a polynomial: every term becomes 1, so its value is the number of terms mod 2, 0 for an even number of terms and 1 for an odd number. x + 1 at x = 1 is 1 + 1 = 0. A generator divisible by x + 1 is (x + 1) × q(x), so at x = 1 it is 0 × q(1) = 0, and every multiple of it contains the factor x + 1 too and is also 0: every multiple has an even number of terms. An error with an odd number of terms gives 1 at x = 1, so it is never a multiple, and it is caught. |
| Burst, L ≤ r | always | Pull the 0s to the right of a burst out as a power of x. The error 0001011000 is x^6 + x^4 + x^3 = x^3 × (x^3 + x + 1): the shift x^3 times the burst itself, 1011. In general a burst of length L (first to last corrupted bit) is x^i times a polynomial b(x) of degree L − 1 that starts and ends with 1. The generator has an x^0 term, so it shares no factor x with x^i and could only divide b(x). But b(x) has degree L − 1, below r, and a non-zero polynomial of lower degree than the generator is never a multiple of it. |
| Burst, L = r + 1 | with probability 1 − (½)^(r−1) | Now b(x) has degree r, the same as the generator, so the only multiple it can be is the generator itself. Its first and last bits are 1 and its r − 1 middle bits can be anything; if each is equally likely to be 0 or 1, the chance that all r − 1 match the generator is (½)^(r−1). |
| Burst, L > r + 1 | with probability 1 − (½)^r | Now b(x) has degree above r, so it can be the generator times several different polynomials, not just times 1. Counting those cases gives a miss chance of (½)^r; the course takes this value as given. |

Two quick tests follow from the reasons. A polynomial is divisible by x + 1 exactly when it has an **even number of terms** (an even number of 1s). And r is the **degree**, one less than the number of bits. On top of this, CRC is fast and simple in hardware: the division runs in a **shift register**, a row of 1-bit memory cells that shift one place per clock tick, with XOR gates between them.

**Remember:** A burst of length L ≤ r is always detected. A burst of L = r + 1 is detected with probability 1 − (½)^(r−1), and a burst of L > r + 1 with probability 1 − (½)^r.

#### Evaluating CRC-32

*Label: Example · Chapter 3, slide 65 of 200 · teaching slide · id `ch3:evaluating-crc-32`*

Here are four questions about CRC-32, where r = 32, each answered with the facts about single errors and bursts. Its generator has more than one term and a 1 as its rightmost bit.

**Step through** (4 steps):
1. Shows: **Does it detect every single-bit error?** Yes. It has more than one term, and the coefficient of x^0 is 1. To catch every single-bit error, a generator only needs more than one term and a 1 as its rightmost bit.
2. Shows: **Does it detect a burst of 16 bits?** Yes. r = 32, so every burst of 32 bits or fewer is detected. 16 ≤ 32, and every burst of length L ≤ r is always detected.
3. Shows: **A burst of 33 bits?** L = 33 = r + 1, so it is missed with probability (½)^31 = 1 / 2,147,483,648 ≈ 465.7 × 10^−12, about 465 × 10^−12. The miss probability is 1 minus the detect probability: (½)^(r−1) = (½)^31. The two missed probabilities are 465.7 and 232.8 × 10^−12; the course writes them as about 465 and 233 × 10^−12, which is close enough, since only the size, about 10^−10, matters.
4. Shows: **A burst of 55 bits?** L = 55 > r + 1 = 33, so it is missed with probability (½)^32 = 1 / 4,294,967,296 ≈ 232.8 × 10^−12, about 233 × 10^−12. Practically never. This is why every Ethernet frame carries a CRC-32.

**Interactive model (described, since it runs only in the app):** Step-through Q and A evaluating CRC-32 (r = 32): single errors yes, burst 16 yes, burst 33 missed with (1/2)^31 ~ 465e-12, burst 55 missed with (1/2)^32 ~ 233e-12.

**Remember:** CRC-32 catches every burst up to 32 bits and misses longer ones with odds around 10^−10.

#### Choosing a generator

*Label: Class activity B5 · Chapter 3, slide 66 of 200 · teaching slide · id `ch3:choosing-a-generator`*

**Class activity B5.**

a. Which generator guarantees detecting a single-bit error: 101, 100 or 1?

b. Which generators guarantee detecting an odd number of errors: 10111, 101101 or 111?

c. CRC-8 is 100000111. What is the probability of detecting a burst of 9 bits? Of 15 bits?

Each part is one rule from the performance table: the single-bit rule (a qualified generator: at least 2 bits, both end bits 1), the x + 1 rule (an even number of terms), and the burst probabilities, which need r, the degree.

**On the board:**

| Part | Working | Answer |
|---|---|---|
| a | 101 is x^2 + 1: qualified, with 3 bits, both end bits 1, two terms. 100 ends in 0. 1 has only one bit. | **101** |
| b | 10111 has four 1s and 101101 has four 1s, both even, so both are divisible by x + 1. 111 has three 1s. | **10111 and 101101** |
| c | 100000111 has 9 bits, so r = 8. A burst of 9 is L = r + 1: 1 − (½)^7 = 1 − 1/128 = 0.9921875. A burst of 15 is longer than r + 1 = 9: 1 − (½)^8 = 1 − 1/256 = 0.99609375. | **≈ 0.992** and **≈ 0.996** |

**Remember:** r is the degree, one less than the number of bits: CRC-8 (9 bits) has r = 8.

#### Quick check: generator

*Chapter 3, slide 67 of 200 · quick check · id `ch3:m2-check-generator`*

**Question:** A CRC uses the generator 10011, which is x^4 + x + 1. A burst error of length **4** hits a codeword. What happens?

- **A.** It is always detected  (correct)
- **B.** It is detected with probability 1 − (½)^3
- **C.** It is detected with probability 1 − (½)^4
- **D.** It can never be detected

**Answer:** A. It is always detected

**Why:** 10011 has 5 bits, so its degree is r = 4. A burst of length L = 4 is not longer than r, and every burst with L ≤ r is detected.

**Why not the others:**
- B: 1 − (½)^3 is the rule for L = r + 1 = 5, one bit longer than this burst.
- C: 1 − (½)^4 is the rule for bursts longer than r + 1 = 5.
- D: An error is missed only when the generator divides it, and a burst no longer than the degree is never a multiple of the generator.

**Hint:** First find r: the degree is one less than the number of bits.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 32*

#### Add it all up, send the complement

*Label: Checksum · Chapter 3, slide 68 of 200 · teaching slide · id `ch3:add-it-all-up-send-the-complement`*

CRC needs a division for every frame, which is cheap in hardware. The Internet's software uses a lighter check built on addition, like checking a shopping bill. The sender adds up all the numbers and sends the total along. The receiver adds them again; if its total does not match, something changed.

The **traditional checksum** adds one twist so that the receiver's test is simple: the sender sends the **complement** of the sum, every bit flipped. A number plus its complement is all 1s, because in every position exactly one of the two has a 1 (0110 + 1001 = 1111). So when the receiver adds **everything, checksum included**, an undamaged message gives all 1s, whose complement is **0, meaning accept**. Because the words have a fixed size, any carry bits that spill past the left end are **wrapped around** and added back at the right end.

**Step through** (4 steps):
1. Shows: ```
Data:   7  11  12  0  6
Sum = 7 + 11 + 12 + 0 + 6 = 36 = 100100
``` The sender has five 4-bit numbers. Their sum, 36, needs 6 bits, but a word only has 4.
2. Shows: ```
Sum = 36 = 100100
Wrap: 10 + 0100 = 0110 (6)
``` Take the bits that spilled over (**10**) and add them back to the low 4 bits (**0100**). The wrapped sum is 0110, which is 6.
3. Shows: ```
Wrapped sum = 0110
Checksum = complement = 1001 (9)
Sent:  7  11  12  0  6  9
``` Flip every bit: 0110 becomes **1001**, which is 9. That is the checksum, sent after the data.
4. Shows: ```
Receiver: 7 + 11 + 12 + 0 + 6 + 9 = 45 = 101101
Wrap: 10 + 1101 = 1111 (15)
Complement = 0000, accept
``` The receiver adds all six numbers: 45. Wrapping gives 1111, all ones, and its complement is **0**. Accept. One edge case follows: the checksum itself is all 0s exactly when the wrapped sum of the data is all 1s, since the complement of 1111 is 0000. All-zero data does the opposite: its sum is 0000 and its checksum 1111.

**Interactive model (described, since it runs only in the app):** Step-through of the 4-bit checksum: 7, 11, 12, 0, 6 sum 36 = 100100, wrap 10 + 0100 = 0110 (6), checksum 1001 (9); receiver sum 45 = 101101, wrap 10 + 1101 = 1111, complement 0 -> accept.

**Remember:** The sender adds the words, wraps the carries back in, and sends the complement of the sum as the checksum. The receiver adds every word plus the checksum, wraps, and complements: 0 means accept. The checksum is all 0s only when the wrapped sum of the data is all 1s.

#### The 16-bit algorithm

*Label: Traditional checksum · Chapter 3, slide 69 of 200 · teaching slide · id `ch3:the-16-bit-algorithm`*

The Internet's traditional checksum does the same with **16-bit words**, in **one's complement** arithmetic, which is addition where a carry out of the top bit wraps around to the bottom, exactly like the 4-bit example. The words are written in **hexadecimal**: each hex digit stands for 4 bits, with A to F meaning 10 to 15, and the prefix 0x marks a hex number. So a 16-bit word is four hex digits, such as 0x3456. Hex numbers add digit by digit from the right, as in decimal, except that a digit carries when its sum reaches 16 instead of 10. For 0x3456 + 0xABCC: 6 + C = 6 + 12 = 18 = 16 + 2, write 2 and carry 1; 5 + C + 1 = 18, write 2 and carry 1; 4 + B + 1 = 4 + 11 + 1 = 16, write 0 and carry 1; 3 + A + 1 = 14 = E. The sum is 0xE022.

The professor's flowchart for the 16-bit checksum, run in the figure below, has the three steps listed next. It keeps the running Sum in 32 bits, so that the carries pile up in the left half, then folds them back in. **Left(Sum)** is the upper 16 bits of Sum, and **Right(Sum)** the lower 16 bits (Sum AND 0000FFFF keeps only the lower 16 bits, since AND gives 1 only where both bits are 1).

**Sum = 0.** While there are more words: Sum = Sum + next word.

While **Left(Sum)** is not zero: Sum = Left(Sum) + Right(Sum).

**Checksum = complement(Sum)**, cut to 16 bits. In hex, complementing replaces each digit d with F − d.

The receiver runs the same loop over all the words **and** the checksum; **a complement of 0 means accept**.

**Interactive model (described, since it runs only in the app):** The 16-bit checksum flowchart run step by step on the items 0x3456, 0xABCC, 0x02BC, 0xEEEE with a 32-bit Sum register: sums 0x00003456, 0x0000E022, 0x0000E2DE, 0x0001D1CC; Left = 0x0001 nonzero, fold to 0x0000D1CD; complement 0xFFFF2E32, truncated checksum 0x2E32. Receiver mode adds 0x2E32: 0x0001FFFE folds to 0xFFFF, checksum 0x0000, accept. Opens complete, at the end of the run (checksum 0x2E32); stepping is optional.

**Worked example.**

Add: 0x3456 + 0xABCC = 0xE022

Add: 0xE022 + 0x02BC = 0xE2DE

Add: 0xE2DE + 0xEEEE = 0x1D1CC

Fold: Left = 0x0001, Right = 0xD1CC: 0x0001 + 0xD1CC = 0xD1CD

Complement: F−D, F−1, F−C, F−D = 0x2E32

After the fold Left(Sum) is 0, so the loop stops. The checksum sent with the four items is **0x2E32**.

**Remember:** The Internet checksum adds 16-bit words, folds the carries back in with Sum = Left(Sum) + Right(Sum), and sends the complement of the sum as the checksum.

#### 16-bit checksum at sender and receiver

*Label: Example · Chapter 3, slide 70 of 200 · teaching slide · id `ch3:16-bit-checksum-at-sender-and-receiver`*

The sender's four items 0x3456, 0xABCC, 0x02BC and 0xEEEE gave the wrapped sum 0xD1CD and the checksum **0x2E32**. Now play the receiver in three cases: (a) nothing changes; (b) item 2 arrives as 0xABCE; (c) item 2 arrives as 0xABCE **and** item 3 as 0x02BA. In each case the receiver adds the four items and the checksum, folds, and complements.

**On the board:**

| Case | Running sum (items 1 to 4, then the checksum) | Fold | Complement | Result |
|---|---|---|---|---|
| (a) | 0x3456, 0xE022, 0xE2DE, 0x1D1CC, 0x1FFFE | 0x0001 + 0xFFFE = 0xFFFF | 0x0000 | accept |
| (b) | 0x3456, 0xE024, 0xE2E0, 0x1D1CE, 0x20000 | 0x0002 + 0x0000 = 0x0002 | 0xFFFD | error detected |
| (c) | 0x3456, 0xE024, 0xE2DE, 0x1D1CC, 0x1FFFE | 0x0001 + 0xFFFE = 0xFFFF | 0x0000 | **accepted, error missed** |

**Worked example.**

In case (c) item 2 went up by 2 (0xABCC to 0xABCE) and item 3 went down by 2 (0x02BC to 0x02BA). After item 3 the running sum is back at 0xE2DE, exactly as in case (a), so everything that follows is the same and the complement is 0x0000. Two changes that **cancel in the sum** are invisible to the checksum.

**Remember:** If one item goes up and another goes down by the same amount (0xABCC + 2 and 0x02BC − 2), the sum stays the same, so the checksum misses the error.

#### Swapped data items

*Label: Class activity B6 · Chapter 3, slide 71 of 200 · teaching slide · id `ch3:swapped-data-items`*

**Class activity B6.**

A sender transmits 16-bit data items with a traditional checksum. Two of the data items are swapped during transmission. Can the checksum detect this error? A. Yes, always. B. Only if the items differ. C. No, never.

The answer is **C, no, never**. Addition does not care about order (it is commutative), so swapping two items leaves the sum unchanged. Swap the first two items of the 16-bit example and the receiver's running sum is 0xABCC, 0xE022, 0xE2DE, 0x1D1CC and, with the checksum, 0x1FFFE: from the second item on, the same numbers as case (a). The complement is 0x0000 and the frame is accepted. It is the same weakness as case (c): **errors that cancel in a sum are invisible**.

**CRC does not have this weakness**

In CRC division the position of a bit matters, because each bit is the coefficient of a different power of x. Take two 4-bit items, 1001 and 0110, and the divisor 1011. The sender divides 10010110000 and gets the remainder 011, so it sends 10010110 011. Suppose the two items swap on the way and 01101001 011 arrives.

**Interactive model (described, since it runs only in the app):** Static figure, two printed divisions by 1011, no controls. Sender: the items 1001 and 0110, dividend 10010110000, remainder 011, codeword 10010110011. Receiver: the items swapped, 01101001011 arrives; dividing by 1011 leaves the syndrome 011, not 000, so CRC detects the swap, while the checksum (addition) cannot.

**Worked example.**

The receiver divides 01101001011 by 1011: 0110 ⊕ 0000 = 0110; 1101 ⊕ 1011 = 0110; 1100 ⊕ 1011 = 0111; 1110 ⊕ 1011 = 0101; 1011 ⊕ 1011 = 0000; 0000 ⊕ 0000 = 0000; 0001 ⊕ 0000 = 0001; 0011 ⊕ 0000 = 0011. The syndrome is **011**, not 000, so the swap is detected. The same 1s in different places give a different remainder.

**Remember:** A checksum can never detect reordered items, because addition ignores order. CRC can, because a bit's position matters in division.

#### Quick check: checksum

*Chapter 3, slide 72 of 200 · quick check · id `ch3:check-checksum-fe71`*

**Question:** 4-bit traditional checksum. The data is **5, 9, 14**. What checksum is sent?

- **A.** 2  (correct)
- **B.** 3
- **C.** 12
- **D.** 13

**Answer:** A. 2

**Why:** The sum is 5 + 9 + 14 = 28 = 11100. Wrapping the carry gives 1 + 1100 = 1101 (13). The checksum is its complement, **0010 = 2**.

**Why not the others:**
- B: That complements 28 mod 16 = 12. You dropped the carry instead of wrapping it.
- C: 12 is the sum with the carry thrown away.
- D: 13 is the wrapped sum. The checksum is its complement.

**Hint:** Add the three numbers, wrap the carry back into the low 4 bits, then complement.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 37*

#### Fix it without asking again

*Label: Forward error correction · Chapter 3, slide 73 of 200 · teaching slide · id `ch3:fix-it-without-asking-again`*

So far the receiver only threw bad data away: parity, 2D parity, CRC and the checksum all detect. Something must then send the frame again, a **retransmission**, which costs a round trip: the time for the receiver's request to reach the sender plus the time for the new copy to come back. **Forward error correction (FEC)** lets the receiver **correct errors without asking for a retransmission**. The encoder still turns k-bit datawords into n-bit codewords, but the receiver's checker now **corrects** a damaged codeword instead of just discarding it.

When is that worth the extra redundancy? On links with **long delays but enough bandwidth**, where waiting for a resend is slow but extra bits are cheap. And in **real-time multimedia**, where a packet must be played the moment it arrives, so a late copy is useless.

Correcting asks more than detecting: for an 8-bit unit there were already 8 places for one error and 28 pairs for two. The question is how far apart the codewords must be.

**Remember:** With FEC the receiver corrects errors itself, so nothing is resent. It pays off on links with long delays and in real-time multimedia, where a resent copy would arrive too late.

#### d_min = 2t + 1

*Label: Correction needs more distance · Chapter 3, slide 74 of 200 · teaching slide · id `ch3:d-min-2t-1`*

Return to the picture used for detection: each valid codeword with a circle around it. To **correct**, the receiver maps a damaged word back to the **nearest** valid codeword. Give every codeword a territory of radius t: all words within t flips of it. If no two territories touch, any word with up to t errors sits inside exactly one territory, and the receiver knows which codeword was sent.

Two territories of radius t stay apart only if their codewords are at least 2t + 1 flips apart. With only 2t, a word t flips from x would also be t flips from y, exactly halfway, and the receiver could not choose. So to correct up to t errors a code needs **d_min = 2t + 1**. That is expensive: correcting 10 bits needs d_min = 2 × 10 + 1 = 21, usually far too much redundancy.

**Interactive model (described, since it runs only in the app):** Model on the correction territories: x and y dmin apart (chips 2, 3, 4, 5, 7, 21; default 3), territories of radius t = floor((dmin-1)/2); a slider moves the received word e flips from x: e <= t fixed to x (correct), halfway (even dmin) not correctable, closer to y fixed wrongly to y. Correct t needs dmin = 2t + 1 (2 -> 5, 10 -> 21).

**Worked example.**

Read the rule both ways. A code with d_min = 3 corrects t = (3 − 1) / 2 = 1 error, or, used only for detection, detects s = 3 − 1 = 2 errors. A code with d_min = 5 corrects t = 2.

**Remember:** To correct up to t errors, a code needs d_min = 2t + 1. To only detect up to s errors, it needs d_min = s + 1.

#### How many parity bits?

*Label: Hamming code · Chapter 3, slide 75 of 200 · teaching slide · id `ch3:how-many-parity-bits`*

The **Hamming code** is the classic FEC code. It has d_min = 3, and 3 = 2t + 1 gives t = 1, so it can **correct any single-bit error**. It does so with several parity bits, each checking a different group of positions. For the Hamming code the number of data bits is written **m** (the k of a block code) and the number of parity bits **r**.

How many parity bits does m data bits need? Each of the r parity checks passes or fails, so together they give an r-bit answer, the **syndrome**, which can take 2^r values. One value must mean "no error", and each of the m + r positions needs its own value to say "this bit is wrong". So **2^r ≥ m + r + 1**, and the code uses the smallest r that passes.

**On the board:**

| Data bits m | Parity bits r | Total m + r |
|---|---|---|
| 1 | 2 | 3 |
| 2 | 3 | 5 |
| 3 | 3 | 6 |
| 4 | 3 | 7 |
| 5 | 4 | 9 |
| 6 | 4 | 10 |
| 7 | 4 | 11 |

**Interactive model (described, since it runs only in the app):** Hamming sizing model: slider m (1 to 26) and stepper r; shows 2^r syndrome values as boxes labelled no error / bit 1..n / unused, and positions with no value when 2^r < m + r + 1. Smallest r: m=1 -> 2, m=2..4 -> 3, m=5..11 -> 4, m=12..26 -> 5 (m=7: r=4, 11 bits; m=10: r=4, 14 bits).

**Worked example.**

For m = 7: r = 3 gives 2^3 = 8, but 7 + 3 + 1 = 11 values are needed, and 8 < 11. r = 4 gives 2^4 = 16 ≥ 7 + 4 + 1 = 12. So r = 4 and the codeword has 7 + 4 = 11 bits.

When the two sides are exactly equal, every syndrome value is used. Then n = m + r = 2^r − 1 and k = n − r: r = 3 gives n = 2^3 − 1 = 7 and k = 7 − 3 = 4, the Hamming(7, 4) code, the row m = 4 of the table.

**Remember:** For m data bits, use the smallest r with 2^r ≥ m + r + 1. If the two sides are equal, n = 2^r − 1 and k = n − r.

#### Parity bits at 1, 2, 4, 8

*Label: Positions and coverage · Chapter 3, slide 76 of 200 · teaching slide · id `ch3:parity-bits-at-1-2-4-8`*

2D parity found one bad bit where a failing row crossed a failing column. The Hamming code makes that crossing exact, with no grid: each position gets its own combination of parity checks. Where do the r parity bits go, and what does each check? Number the codeword positions from the **right**, starting at 1: in the 11-bit codeword written on paper, the rightmost bit is position 1 and the leftmost is position 11. (The burst example counted from the left; the Hamming code always counts from the right.) The parity bits sit at the **powers of two**: 1, 2, 4 and 8. The data bits fill the other positions, 3, 5, 6, 7, 9, 10 and 11.

Each parity bit is named after its position: r_1 sits at position 1, r_2 at 2, r_4 at 4 and r_8 at 8. Write a position in binary: r_i checks every position whose binary number has a 1 in the place worth i. So r_1 checks 1, 3, 5, 7, 9, 11; r_2 checks 2, 3, 6, 7, 10, 11; r_4 checks 4, 5, 6, 7, 12, …; r_8 checks 8, 9, 10, 11, 12, …; r_16 checks 16, 17, 18, 19, …. This is why the parity bits sit at the powers of two: a power of two has a single 1 in binary (1, 10, 100, 1000), so its position is checked by its own parity bit and by no other. A flip of a parity bit then fails only that one check and the syndrome names its own position, while every other position, with two or more 1s in binary, is checked by two or more parity bits and can hold data. The formula "for r_i, bit [1 + log_2(i)] of the position is 1" says the same, counting the binary places from the right: for r_4, 1 + log_2(4) = 3, the third place, which is worth 4.

**Interactive model (described, since it runs only in the app):** Static coverage figure, no controls: positions 11 down to 1 numbered from the right with their 4-bit binary, parity positions 1, 2, 4, 8 marked; four strips r1 (1,3,5,7,9,11), r2 (2,3,6,7,10,11), r4 (4,5,6,7), r8 (8,9,10,11) with covered positions shaded and the parity bit's own cell outlined. Annotation: position 11 = 1011 = 8+2+1, checked by r8, r2 and r1.

**Worked example.**

Position 11 is 1011 in binary = 8 + 2 + 1, so r_8, r_2 and r_1 check it. Position 7 is 0111 = 4 + 2 + 1, so r_4, r_2 and r_1 check it. No two positions are checked by the same set, so **the set of failing checks spells out the position of the error**. It is the 2D parity crossing again, where a failing row and a failing column named one cell, made exact: four checks name one of up to 15 positions.

**Remember:** Position p is checked by the parity bits whose positions add up to p: 11 = 8 + 2 + 1, so r_8, r_2 and r_1 check position 11.

#### The sender: 1001101

*Label: Hamming code example · Chapter 3, slide 77 of 200 · teaching slide · id `ch3:the-sender-1001101`*

Encode the data **1001101**. m = 7, so r = 4 and the codeword has 11 bits. The data fills positions 11, 10, 9, 7, 6, 5 and 3 from left to right: 1 at 11, 0 at 10, 0 at 9, 1 at 7, 1 at 6, 0 at 5 and 1 at 3. Then each parity bit is set by **even parity** over the other positions it checks, so that its whole group, itself included, holds an even number of 1s.

**Step through** (5 steps):
1. Place the data 1001101 into positions 11, 10, 9, 7, 6, 5, 3. Positions 8, 4, 2, 1 wait for parity bits.
2. **r_1** covers 3, 5, 7, 9, 11, holding 1, 0, 1, 0, 1: three 1s, so r_1 = **1** to make it even.
3. **r_2** covers 3, 6, 7, 10, 11, holding 1, 1, 1, 0, 1: four 1s, so r_2 = **0**.
4. **r_4** covers 5, 6, 7, holding 0, 1, 1: two 1s, so r_4 = **0**.
5. **r_8** covers 9, 10, 11, holding 0, 0, 1: one 1, so r_8 = **1**. The codeword is **10011100101**.

**Interactive model (described, since it runs only in the app):** Step-through of the professor's  sender: data 1001101 (m=7, r=4), r1=1, r2=0, r4=0, r8=1, codeword 10011100101.

**Remember:** Put the data bits in the positions that are not powers of 2. Then set each parity bit (positions 1, 2, 4, 8) so the positions it checks hold an even number of 1s.

#### The receiver: find and fix the bad bit

*Label: Hamming code example · Chapter 3, slide 78 of 200 · teaching slide · id `ch3:the-receiver-find-and-fix-the-bad-bit`*

The receiver gets **10010100101**, the codeword 10011100101 with one bit corrupted. It recomputes every parity check over the received bits, now with the parity bit included, and names the checks after the parity bits: P1 is the check of r_1, P2 of r_2, and so on. A check whose positions hold an odd number of 1s **fails and gives 1**; an even count **passes and gives 0**. Read with the highest check on the left, P8 P4 P2 P1, the results form the **syndrome**, and the syndrome read as a binary number is **the position of the bad bit**.

**On the board:**

| Position | 11 | 10 | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 | Count |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Received | 1 | 0 | 0 | 1 | **0** | 1 | 0 | 0 | 1 | 0 | 1 |   |
| P1 | 1 |   | 0 |   | 0 |   | 0 |   | 1 |   | 1 | 3, fails: 1 |
| P2 | 1 | 0 |   |   | 0 | 1 |   |   | 1 | 0 |   | 3, fails: 1 |
| P4 |   |   |   |   | 0 | 1 | 0 | 0 |   |   |   | 1, fails: 1 |
| P8 | 1 | 0 | 0 | 1 |   |   |   |   |   |   |   | 2, passes: 0 |

**Worked example.**

P1 checks positions 1, 3, 5, 7, 9 and 11, which hold 1, 1, 0, 0, 0 and 1: three 1s, an odd count, so P1 fails. P2 checks 2, 3, 6, 7, 10 and 11, holding 0, 1, 1, 0, 0 and 1: three 1s, fails. P4 checks 4, 5, 6 and 7, holding 0, 0, 1 and 0: one 1, fails. P8 checks 8, 9, 10 and 11, holding 1, 0, 0 and 1: two 1s, passes. The syndrome P8 P4 P2 P1 = 0111 = 4 + 2 + 1 = **7**. Position 7 is the only one checked by P1, P2 and P4 but not P8, so the receiver flips bit 7 from 0 back to 1 and gets 10011100101 again.

**What two errors do.**

d_min = 3 corrects only t = 1. Flip positions 7 and 2 of 10011100101 and 10010100111 arrives: P1 holds three 1s and fails, P2 holds four and passes, P4 holds one and fails, P8 holds two and passes. The syndrome is 0101 = 5, so the receiver flips bit 5, a bit that was right, and ends with three wrong bits instead of two.

**Remember:** Syndrome P8 P4 P2 P1, read in binary, is the position of the error. With two errors it points at a wrong position.

#### Quick check: Hamming syndrome

*Chapter 3, slide 79 of 200 · quick check · id `ch3:check-hamming-syndrome-d769`*

**Question:** A Hamming receiver finds that **P4 and P2 fail** and **P1 passes**. Which position does it flip?

- **A.** 3
- **B.** 5
- **C.** 6  (correct)
- **D.** None, two checks failed so it is uncorrectable

**Answer:** C. 6

**Why:** In a 7-bit Hamming code (positions 7 to 1) there is no P8, so the syndrome is P4 P2 P1 = 110 = 4 + 2 = **6**. Position 6 is checked by r_4 and r_2 only.

**Why not the others:**
- A: That reads the syndrome backwards (011). P4 is the most significant bit.
- B: 5 = 101 would need P4 and P1 to fail.
- D: Several checks failing is normal for one error. The combination names the position.

**Hint:** Write the syndrome as P4 P2 P1 and read it in binary.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 46*

#### Sizing a Hamming code

*Label: Class activity B7 · Chapter 3, slide 80 of 200 · teaching slide · id `ch3:sizing-a-hamming-code`*

**Class activity B7.**

A Hamming code has d_min = 3, n = 2^r − 1 and k = n − r. If r = 3, what are n and k? How many parity bits are needed for m = 10 data bits, and how long is that codeword?

The first part uses the exact case of the sizing rule, where every syndrome value is used; the second uses the inequality 2^r ≥ m + r + 1 with the smallest r that passes.

**On the board:**

r = 3: n = 2^3 − 1 = 7, k = 7 − 3 = 4: Hamming(7, 4)

m = 10, r = 3: 2^3 = 8, need 10 + 3 + 1 = 14: 8 < 14, too few

m = 10, r = 4: 2^4 = 16, need 10 + 4 + 1 = 15: 16 ≥ 15, enough

Codeword: 10 + 4 = 14 bits

With m = 10 the formula n = 2^r − 1 = 15 does not give the length: 15 is what four checks could name, but only 10 data bits are sent, so the codeword is m + r = 14 bits and one syndrome value stays unused.

**Remember:** r = 3 gives Hamming(7, 4). For m = 10 data bits, r = 4 parity bits and a 14-bit codeword.

#### Five tools, one job

*Label: Wrap-up · Chapter 3, slide 81 of 200 · teaching slide · id `ch3:five-tools-one-job`*

Every method in this module adds redundancy computed from the data and checks it at the receiver. Parity counts 1s, 2D parity counts them in two directions, CRC divides, the checksum adds, and the Hamming code overlaps parity checks so that their failures name a position. They differ in what they catch and what they cost.

**On the board:**

| Method | Adds | Catches | Misses |
|---|---|---|---|
| **Parity** | 1 bit | any odd number of errors | any even number |
| **2D parity** | a parity bit per row and a parity row | 1, 2 or 3 errors; locates a single error | 4 at rectangle corners |
| **CRC** | r-bit remainder (r = degree of the generator) | single-bit errors, every burst up to r bits, odd numbers of errors (if the generator is divisible by x + 1) | error patterns that are multiples of the generator (rare) |
| **Checksum** | one word | most changes, as long as they alter the sum | changes that cancel in the sum, swapped items |
| **Hamming** | r parity bits, 2^r ≥ m + r + 1 | corrects 1 error (d_min = 3) | 2 errors: it flips a good bit (used only to detect, d_min = 3 would catch 2) |

The story in four sentences. Noise flips bits, mostly in bursts, so the sender adds redundancy and the receiver checks it. A code catches s errors when its valid codewords are at least s + 1 flips apart, which is why one parity bit catches one error but misses two. 2D parity, CRC and the checksum detect more cheaply or more strongly, and only the bursts and cancelling changes they were not built for slip through. When a resend is too slow, d_min = 2t + 1 lets the Hamming code correct, its failing checks spelling out the bad bit's position.

Next, Module 3 puts these tools to work in real protocols: HDLC and PPP frames end with a CRC, and in Chapter 4 every Ethernet frame ends with a CRC-32.

**Remember:** Parity, 2D parity, CRC and the checksum only detect errors. The Hamming code corrects them. In Module 3, HDLC and PPP frames carry a CRC.

#### Practice from the book

*Label: Practice · Error detection and correction · Chapter 3, slide 82 of 200 · practice launcher · id `ch3:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-11, Q3-16, P3-3, P3-6, P3-8, P3-9, P3-10.

---

# ITEMS

```json
[
 {
  "id": "Q3-5",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-5",
  "sec": 2,
  "kind": "mcq",
  "form": "Converted: multiple choice",
  "orig": "How does a single-bit error differ from a burst error?",
  "prompt": "<p>How does a <b>single-bit error</b> differ from a <b>burst error</b>?</p>",
  "o": [
   "A single-bit error flips a 0 to 1, while a burst error flips 1s to 0s",
   "A single-bit error is more likely than a burst error on fast links",
   "A burst error always corrupts every bit between the first and last corrupted bit",
   "In a single-bit error only one bit of the data unit changes; in a burst error two or more bits change, and the burst length runs from the first to the last corrupted bit"
  ]
 },
 {
  "id": "Q3-6",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-6",
  "sec": 2,
  "kind": "fill",
  "form": "Converted: complete the sentence",
  "orig": "What is the definition of a linear block code?",
  "prompt": "<p>Complete the definition.</p>",
  "parts": [
   {
    "label": "In a linear block code, the ______ of any two valid codewords is another valid codeword.",
    "sel": [
     "XOR (exclusive-OR)",
     "rotation",
     "arithmetic sum",
     "AND"
    ]
   }
  ]
 },
 {
  "id": "Q3-7",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-7; also asked as class activity B2, first part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15",
  "sec": 2,
  "kind": "fill",
  "form": "Converted: compute",
  "orig": "In a block code, a dataword is 20 bits and the corresponding codeword is 25 bits. What are the values of k, r, and n according to the definitions in the text? How many redundant bits are added to each dataword?",
  "prompt": "<p>A dataword is <b>20 bits</b> and its codeword is <b>25 bits</b>. Find k, r and n, and the redundant bits added to each dataword.</p>",
  "parts": [
   {
    "label": "k",
    "ph": "bits"
   },
   {
    "label": "n",
    "ph": "bits"
   },
   {
    "label": "r",
    "ph": "bits"
   },
   {
    "label": "Redundant bits per dataword",
    "ph": "bits"
   }
  ]
 },
 {
  "id": "Q3-8",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-8; also asked as class activity B2, second part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15",
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>We add <b>two</b> redundant bits to each <b>8-bit</b> dataword. Find the number of valid and invalid codewords.</p>",
  "parts": [
   {
    "label": "a. Valid codewords"
   },
   {
    "label": "b. Invalid codewords"
   }
  ]
 },
 {
  "id": "Q3-9",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-9",
  "sec": 2,
  "kind": "mcq",
  "form": "Converted: multiple choice",
  "orig": "What is the minimum Hamming distance?",
  "prompt": "<p>What is the <b>minimum Hamming distance</b> of a code?</p>",
  "o": [
   "The distance between a sent codeword and the received word",
   "The number of redundant bits r",
   "The smallest number of 1s in any codeword, including all-zeros",
   "The smallest Hamming distance between any two valid codewords of the code"
  ]
 },
 {
  "id": "Q3-10",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-10; also asked as class activity B2, last part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15",
  "sec": 2,
  "kind": "type",
  "form": "Original: compute",
  "prompt": "<p>If we want to be able to <b>detect 2-bit errors</b>, what should the minimum Hamming distance be?</p>",
  "norm": "num"
 },
 {
  "id": "Q3-11",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-11; also asked as class activity B7 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47",
  "imp": 1,
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>The Hamming code has d<sub>min</sub> = 3, with n = 2<sup>r</sup> − 1 and k = n − r. Find the number of bits in the dataword and in the codeword if <b>r = 3</b>.</p>",
  "parts": [
   {
    "label": "Dataword (k)",
    "ph": "bits"
   },
   {
    "label": "Codeword (n)",
    "ph": "bits"
   }
  ]
 },
 {
  "id": "Q3-12",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-12",
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>In CRC, the dataword is <b>5 bits</b> and the codeword is <b>8 bits</b>. How many 0s are added to the dataword to make the dividend? What is the size of the remainder? Of the divisor?</p>",
  "parts": [
   {
    "label": "0s appended"
   },
   {
    "label": "Remainder size",
    "ph": "bits"
   },
   {
    "label": "Divisor size",
    "ph": "bits"
   }
  ]
 },
 {
  "id": "Q3-13",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-13; also asked as class activity B5, first part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34",
  "sec": 2,
  "kind": "mcq",
  "form": "Original: multiple choice",
  "prompt": "<p>In CRC, which generator (divisor) guarantees the detection of a <b>single-bit error</b>?</p>",
  "o": [
   "101",
   "100",
   "1"
  ]
 },
 {
  "id": "Q3-14",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-14; also asked as class activity B5, second part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34",
  "sec": 2,
  "kind": "multi",
  "form": "Original: choose all that apply",
  "prompt": "<p>In CRC, which generators guarantee the detection of an <b>odd number of errors</b>? Pick all that apply.</p>",
  "o": [
   "101101",
   "10111",
   "111"
  ]
 },
 {
  "id": "Q3-15",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-15",
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>The CRC generator is <b>1100101</b>. What is the probability of detecting a burst error of length…</p>",
  "parts": [
   {
    "label": "a. 5",
    "ph": "probability"
   },
   {
    "label": "b. 7",
    "ph": "probability"
   },
   {
    "label": "c. 10",
    "ph": "probability"
   }
  ]
 },
 {
  "id": "Q3-16",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-16; also asked as class activity B6 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39",
  "imp": 1,
  "sec": 2,
  "kind": "mcq",
  "form": "Converted: multiple choice",
  "orig": "Assume we are sending data items of 16-bit length. If two data items are swapped during transmission, can the traditional checksum detect this error? Explain.",
  "prompt": "<p>16-bit data items are sent with the traditional checksum. Two data items are <b>swapped</b> during transmission. Can the checksum detect this?</p>",
  "o": [
   "No: addition is commutative, so the sum and the checksum are unchanged",
   "Only if the two items differ",
   "Yes: the receiver complements the sum, which exposes the order",
   "Yes: the wrap-around of carries depends on the order of the items"
  ]
 },
 {
  "id": "Q3-17",
  "src": "Book (Forouzan 6e), Ch. 3, Q3-17",
  "sec": 2,
  "kind": "tf",
  "form": "Converted: true or false",
  "orig": "Can the value of a traditional checksum be all 0s (in binary)? Defend your answer.",
  "prompt": "<p>Can a traditional checksum be all 0s? True or false.</p>",
  "st": [
   {
    "t": "The checksum can be all 0s."
   },
   {
    "t": "This happens when the wrapped sum of the data is all 1s (0xFFFF for 16 bits)."
   },
   {
    "t": "The checksum is 0 only when all the data items are 0."
   }
  ]
 },
 {
  "id": "P3-3",
  "src": "Book (Forouzan 6e), Ch. 3, P3-3; also asked as class activity B1 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5",
  "imp": 1,
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>What is the maximum effect (bits corrupted) of a <b>2-ms</b> burst of noise on data sent at…</p>",
  "parts": [
   {
    "label": "a. 1500 bps",
    "ph": "bits"
   },
   {
    "label": "b. 12 kbps",
    "ph": "bits"
   },
   {
    "label": "c. 100 kbps",
    "ph": "bits"
   },
   {
    "label": "d. 100 Mbps",
    "ph": "bits"
   }
  ]
 },
 {
  "id": "P3-4",
  "src": "Book (Forouzan 6e), Ch. 3, P3-4",
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute and interpret",
  "prompt": "<p>Apply XOR to each pair, then pick the interpretation.</p>",
  "parts": [
   {
    "label": "a. 10001 ⊕ 10001",
    "norm": "bin",
    "ph": "5 bits"
   },
   {
    "label": "b. 11100 ⊕ 00000",
    "norm": "bin",
    "ph": "5 bits"
   },
   {
    "label": "c. 10011 ⊕ 11111",
    "norm": "bin",
    "ph": "5 bits"
   },
   {
    "label": "XOR with all 1s…",
    "sel": [
     "leaves the word unchanged",
     "gives all 0s",
     "complements (flips) every bit"
    ]
   }
  ]
 },
 {
  "id": "P3-5",
  "src": "Book (Forouzan 6e), Ch. 3, P3-5",
  "sec": 2,
  "kind": "mcq",
  "form": "Converted: multiple choice",
  "orig": "Prove that the code represented by the following codewords is not linear. You need to find only one case that violates the linearity. {(00000), (01011), (10111), (11111)}",
  "prompt": "<p>Which single fact proves that the code <span class=\"mono\">{00000, 01011, 10111, 11111}</span> is <b>not linear</b>?</p>",
  "o": [
   "00000 ⊕ 01011 = 01011, which is a codeword",
   "01011 ⊕ 10111 = 11100, which is not a codeword",
   "It has 4 codewords, which is not a power of 2",
   "11111 ⊕ 11111 = 00000, which is a codeword"
  ]
 },
 {
  "id": "P3-6",
  "src": "Book (Forouzan 6e), Ch. 3, P3-6; also asked as class activity B2 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15",
  "imp": 1,
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>Find each Hamming distance.</p>",
  "parts": [
   {
    "label": "a. d(10000, 00000)"
   },
   {
    "label": "b. d(10101, 10000)"
   },
   {
    "label": "c. d(00000, 11111)"
   },
   {
    "label": "d. d(00000, 00000)"
   }
  ]
 },
 {
  "id": "P3-7",
  "src": "Book (Forouzan 6e), Ch. 3, P3-7",
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>Table 3.3 is the C(7, 4) CRC code with divisor 1011 (the code in the \"Cyclic codes\" slide).</p><p>a. Rotate codeword <b>0101100</b> one place left. b. XOR <b>0010110</b> with <b>1111111</b>. Give each result and say whether it is in the table.</p>",
  "parts": [
   {
    "label": "a. 0101100 rotated left",
    "norm": "bin",
    "ph": "7 bits"
   },
   {
    "label": "Is it a codeword?",
    "sel": [
     "No",
     "Yes (dataword 1011)"
    ]
   },
   {
    "label": "b. 0010110 ⊕ 1111111",
    "norm": "bin",
    "ph": "7 bits"
   },
   {
    "label": "Is it a codeword?",
    "sel": [
     "Yes (dataword 1101)",
     "No"
    ]
   }
  ]
 },
 {
  "id": "P3-8",
  "src": "Book (Forouzan 6e), Ch. 3, P3-8; see Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34, class activity B5",
  "imp": 1,
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute and defend",
  "prompt": "<p>CRC-8 from Table 3.4 is <b>100000111</b>.</p>",
  "parts": [
   {
    "label": "a. Does it detect every single error?",
    "sel": [
     "Yes: more than one term and the rightmost bit is 1",
     "No: it has too many 0s",
     "Only in the data part"
    ]
   },
   {
    "label": "b. Does it detect every burst of size 6?",
    "sel": [
     "Yes: 6 ≤ r = 8",
     "Only with probability 1 − (½)⁸",
     "No: only bursts of 9 or more"
    ]
   },
   {
    "label": "c. P(detect a burst of size 9)",
    "ph": "probability"
   },
   {
    "label": "d. P(detect a burst of size 15)",
    "ph": "probability"
   }
  ]
 },
 {
  "id": "P3-9",
  "src": "Book (Forouzan 6e), Ch. 3, P3-9; also asked as class activity B3 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 22",
  "imp": 1,
  "sec": 2,
  "kind": "fill",
  "form": "Original: compute",
  "prompt": "<p>Assuming <b>even parity</b>, find the parity bit for each data unit.</p>",
  "parts": [
   {
    "label": "a. 1001011",
    "norm": "bin"
   },
   {
    "label": "b. 0001100",
    "norm": "bin"
   },
   {
    "label": "c. 1000000",
    "norm": "bin"
   },
   {
    "label": "d. 1110111",
    "norm": "bin"
   }
  ]
 },
 {
  "id": "P3-10",
  "src": "Book (Forouzan 6e), Ch. 3, P3-10; also asked as class activity B4 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 28",
  "imp": 1,
  "sec": 2,
  "kind": "fill",
  "form": "Converted: compute (show the division in the CRC machine)",
  "orig": "Given the dataword 101001111 and the divisor 10111, show the generation of the CRC codeword at the sender site (using binary division).",
  "prompt": "<p>Dataword <b class=\"mono\">101001111</b>, divisor <b class=\"mono\">10111</b>. Generate the CRC codeword at the sender by binary division.</p>",
  "parts": [
   {
    "label": "Dividend (after appending 0s)",
    "norm": "bin",
    "ph": "13 bits"
   },
   {
    "label": "Remainder",
    "norm": "bin",
    "ph": "4 bits"
   },
   {
    "label": "Codeword",
    "norm": "bin",
    "ph": "13 bits"
   }
  ]
 },
 {
  "id": "CA3-B7",
  "label": "B7 b",
  "act": "B7",
  "sec": 2,
  "slideId": "ch3:sizing-a-hamming-code",
  "src": "Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47, class activity B7, second part (first part also book Q3-11)",
  "kind": "fill",
  "form": "Class activity: compute",
  "orig": "A Hamming code has dmin = 3, n = 2^r - 1 and k = n - r. How many parity bits are needed for m = 10 data bits? r = ____. How long is that codeword? ____ bits",
  "prompt": "<p>A Hamming code has d<sub>min</sub> = 3, n = 2<sup>r</sup> − 1 and k = n − r.</p><p>How many parity bits are needed for <b>m = 10</b> data bits, and how long is that codeword?</p>",
  "parts": [
   {
    "label": "Parity bits r",
    "ph": "bits"
   },
   {
    "label": "Codeword length",
    "ph": "bits"
   }
  ]
 }
]
```
