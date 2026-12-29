# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch3b (49 slides)

- used before introduced: 1  |  never introduced (used 2+ slides): 12  |  introduced without saying what kind of thing: 3  |  term dumps: 1  |  long slides with nothing concrete: 1  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 2 slides early: `XOR` on "Counting the bits that differ" -> introduced on "A shortcut to the minimum distance". First use: To find it, put the words under each other and take the XOR of each column, written ⊕: 1 where the bits differ, 0 where they are the same.

**Never introduced** (slides it appears on, term, first use)
- 8: `Hamming` first on "Counting the bits that differ": That count is the Hamming distance, written d(x, y).
- 7: `Take` first on "The same noise hits more bits on a faster link": So count the bits that pass: bits hit = data rate × duration of the noise Take noise that lasts 1/100 of a second.
- 5: `Parity` first on "The same damage against four methods": You choose which errors must not pass, and pay for it in redundant bits.** **Remember:** Parity costs 1 bit and misses pairs; a CRC costs r bits and ...
- 4: `linear` first on "Finish": Listed so you know what the deck can calculate. - `noise`: {rate, seconds} -> {bits}. {rate:12000, seconds:0.002} -> 24 - `burst`: {sent, received} -...
- 3: `Checksum` first on "Higher up, add instead of dividing": Receiver: the same over everything, and expect 0.** **Remember:** Checksum = complement of the wrapped sum.
- 2: `noise` first on "Finish": Listed so you know what the deck can calculate. - `noise`: {rate, seconds} -> {bits}. {rate:12000, seconds:0.002} -> 24 - `burst`: {sent, received} -...
- 2: `generator` first on "Finish": Listed so you know what the deck can calculate. - `noise`: {rate, seconds} -> {bits}. {rate:12000, seconds:0.002} -> 24 - `burst`: {sent, received} -...
- 2: `Up` first on "Quick check: Distance": How many wrong bits is it sure to detect? - **A.** Up to 3, because the smallest distance is 3 - **B.** Up to 4, because the largest distance is 4 - ...
- 2: `Positions` first on "Hamming code at the sender, worked in full": The groups of 2 and 4 Positions 3, 6, 7, 10 and 11 hold four 1s: r_2 = 0.
- 2: `Flip` first on "The failed checks spell the position": Write them with P_8 first: P_8 P_4 P_2 P_1 = 0111 = 7 **This syndrome, read as a binary number, is the position of the wrong bit.** Flip bit 7 and th...
- 2: `Exactly` first on "Quick check: Two-dimensional parity": What can it conclude? - **A.** There is no error in the data, because every column passes - **B.** Exactly one bit is wrong, so it can find it and re...
- 2: `Even` first on "One extra bit that makes the number of 1s even": Syndrome 1: discard.** **Remember:** Even parity: the extra bit makes the count of 1s even.

**Term dumps** (4+ new terms in one sentence)
- "Finish": burstChance, check2d, checksum, checksumCheck, crcCheck, dmin, flip, generator, hamCheck, hamEncode, hamSize, linear, noise, parity, parity2d, parityCheck, poly, polyDivide. Listed so you know what the deck can calculate. - `noise`: {rate, seconds} -> {bits}. {rate:12000, seconds:0.002} -> 24...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `burst` on "Noise rarely changes only one bit": The length of the burst is counted from the first wrong bit to the last, both included: 8 − 4 + 1 = 5 bits **The length...
- `detection` on "Finding out that something is wrong, and finding where": Error **detection** asks one question: did anything change?
- `correction` on "Finding out that something is wrong, and finding where": Error **correction** repairs the frame on the spot.

**Long slides with no number, code, example or new term** (possible filler)
- "When asking again takes too long" (131 words)

## Symbols (courses/<course>/symbols.json)

A symbol must arrive on the running example, and each formal definition must be worked on it right away.

**Back after a long gap with no plain words** (2, first 12)
- ch3b "Send only some of the possible patterns": `n` (back after 12 slides with no plain words): Add r redundant bits to get a codeword of n bits.
- ch3b "Finish": `n` (back after 29 slides with no plain words): Listed so you know what the deck can calculate. - `noise`: {rate, seconds} -> {bits}. {rate:12000, ...