# find-d: cold-reader findings, ch2 and ch13

# ch2

### ch2:signal-elements  DENSE  severity 3
QUOTE: Case d has three levels, so 3 elements make 27 patterns, enough to name any 4 bits: r = 4/3.
WHY: Four cases, a new ratio r, a new unit (baud) and the "half of N / r" average all arrive at once, and case d's 27 and 4/3 come from nowhere.
FIX: Split into steps. 1) A data element is one bit. A signal element is one flat piece of the wave. r = bits carried by one signal element. 2) Case a: 1 element carries 1 bit, r = 1. Case b: 2 elements carry 1 bit, r = 1/2. Case c: 1 element carries 2 bits, r = 2. 3) Case d: use 3 signal elements together. Each element has 3 possible levels, so 3 × 3 × 3 = 27 patterns. 4 bits have only 2 × 2 × 2 × 2 = 16 values, and 27 is enough for all 16. So 4 bits ride on 3 elements, r = 4/3. 4) Baud means signal elements per second. If N bits per second are sent and each element carries r bits, then S = N / r. Example: N = 1 Mbps, Manchester r = 1/2, so S = 2 Mbaud at most. 5) Say why only half on average: "In a long run of equal bits, neighbouring elements are equal and join into one longer element, so on average there are about half as many elements." Move the "average" idea to the next slide's table.

### ch2:noise-levels  JUMP  severity 3
QUOTE: so signal and noise together have 64 times the power of the noise alone. Power grows with the square of the height, so together they are √64 = 8 times as high as the noise.
WHY: "SNR = 63" becomes 64 with no reason, and the square root and "8 strips" appear without saying why height ratio equals the number of levels.
FIX: Write it as steps. 1) SNR = 63 means signal power is 63 times the noise power. 2) The receiver sees signal plus noise: 63 + 1 = 64 times the noise power. 3) Height goes with the square root of power (power is height times height). So the height of signal plus noise is √64 = 8 times the height of the noise. 4) One strip of noise has height 1. A total height of 8 holds 8 strips side by side. So about 8 levels can be told apart. (Add one line: "√64 = 8 because 8 × 8 = 64.")

### ch2:attenuation  UNKNOWN  severity 2
QUOTE: dB = 10 × log10(power after / power before)
WHY: log10 is never explained (ch7 teaches only log2), so "10 × log10(0.5) = −3" and "log10(10 000) = 40" cannot be followed or redone.
FIX: Add before the formula: "log10 of a number asks: 10 to what power gives it? log10(100) = 2 because 10² = 100. log10(10 000) = 4. log10(10) = 1. log10(0.5) is about −0.3, and 10 × (−0.3) = −3." Use the same line on the noise slide: "10 000 is 10⁴, so log10(10 000) = 4, and 10 × 4 = 40 dB."

### ch2:dsss  JUMP  severity 2
QUOTE: The receiver multiplies by the same code and gets the bits back.
WHY: Chips are never shown as numbers, so "multiplies" and "the opposite code" mean nothing, and the slide gives no worked example.
FIX: Add one worked bit. "Write the chips as +1 and −1. Take the code +1 −1 +1 +1 −1 −1. To send bit 1, send the code as it is. To send bit 0, send every chip flipped: −1 +1 −1 −1 +1 +1. The receiver multiplies each received chip by the same code chip and adds. A sent 1 gives +1+1+1+1+1+1 = +6, so the bit is 1. A sent 0 gives −6, so the bit is 0. A listener without the code cannot tell which sum to make."

### ch2:shannon  DENSE  severity 2
QUOTE: Shannon proved that no signal, however clever, can do better.
WHY: Nyquist, noise limit and Shannon follow on three slides; here the slide jumps from the 8-level answer to log2(64) and a dB conversion with no step shown, and the "doubling" sentence is hard to follow.
FIX: Show log2(1 + 63) = log2(64) = 6 because 2⁶ = 64, so 10⁶ × 6 = 6 Mbps. Move the dB conversion to a separate line: "If SNR is given in dB, undo it: SNR = 10^(dB/10). 30 dB gives 10^(30/10) = 10³ = 1000." Delete the "doubling it adds only 1" sentence, or write: "A cleaner channel helps slowly (each doubling of SNR adds just 1 bit per step); a wider channel helps directly (double the bandwidth, double the rate)."

### ch2:fdm  JUMP  severity 2
QUOTE: A device called a modulator combines the voice with a carrier, a high-frequency sine wave, and the voice's spectrum moves up to the place of that carrier.
WHY: "Moves up" is stated but not explained: why mixing with a carrier shifts the band, and what the carrier frequency is here.
FIX: "Each voice uses 0 to 4 kHz. To put it at 20 to 24 kHz, the modulator mixes it with a carrier at 20 kHz. The result is the voice spectrum shifted up by 20 kHz: 0 to 4 becomes 20 to 24. The second voice uses a 24 kHz carrier, the third a 28 kHz carrier."

### ch2:fhss  JUMP  severity 2
QUOTE: A code of k bits picks a row of the frequency table. Here the first code is 101, so the first hop uses 700 kHz.
WHY: Where the codes come from and how one is read in the table is not said, and "k" appears without a value.
FIX: "Here k = 3, so the table has 2³ = 8 rows. A pattern generator makes a fresh 3-bit code for every hop; both ends run the same generator, so both know the list. Hop 1: code 101, look it up in the table, 700 kHz. Hop 2: code 111, 900 kHz."

### ch2:diff-manchester  DENSE  severity 2
QUOTE: Here the middle says nothing about the bit. Look at the start of each bit.
WHY: A new rule in 4 sentences that borrows both NRZ-I and Manchester and the walk-through stops after two bits.
FIX: Give the steps for bits 0 1 0: 1) Line was high before bit 1. 2) Bit 1 is 0: change at the start, so go low. Then always change in the middle, so go high. 3) Bit 2 is 1: no change at the start, so stay high. Change in the middle, go low. 4) Bit 3 is 0: change at the start, so go high. Middle change, go low.

### ch2:t1  JUMP  severity 1
QUOTE: measure the height of its wave 8000 times a second, twice its highest frequency
WHY: The reason for "twice" is given in one clause and "sample" and "PCM" are new together; only a short line is missing.
FIX: Add: "To follow a wave you need at least 2 measurements in each cycle, one on the high part and one on the low part. A 4 kHz wave has 4000 cycles a second, so 8000 measurements."

# ch13

### ch13:rsa-find-d  DENSE  severity 3
QUOTE: The three t columns start with 0 and 1 and use the same quotient: t = t1 − q × t2, here 0 − 4 × 1 = −4.
WHY: A new table with seven columns, a hidden recurrence and a sign trick, taught in five short paragraphs; "t1, t2, t" and "slide left" are not defined.
FIX: Steps. 0) Name the goal: find d with 13 × d mod 60 = 1. 1) Start: r1 = 60, r2 = 13, t1 = 0, t2 = 1. 2) Divide r1 by r2: 60 = 4 × 13 + 8, so q = 4, r = 8. 3) New t = t1 − q × t2 = 0 − 4 × 1 = −4. 4) Slide: new r1 = 13, r2 = 8, t1 = 1, t2 = −4. 5) Repeat. 13 = 1 × 8 + 5, t = 1 − 1 × (−4) = 5. 6) 8 = 1 × 5 + 3, t = −4 − 1 × 5 = −9. 7) 5 = 1 × 3 + 2, t = 5 − 1 × (−9) = 14. 8) 3 = 1 × 2 + 1, t = −9 − 1 × 14 = −23. 9) Remainder is 1, stop: d = −23. 10) Negative, so add 60: d = 37. Check: 13 × 37 = 481 = 8 × 60 + 1. Also say "you are never asked to know why it works, only to fill the table the same way each row."

### ch13:rsa-why  DENSE  severity 3
QUOTE: Every prime has this law, for every number it does not divide.
WHY: Remainders, the prime law, combining two primes into 77, "φ(n) steps", "481 = 8 × 60 + 1" and the ring figure all come in four paragraphs.
FIX: Order it as steps. 1) Goal: show (5^13)^37 = 5^481 ends back at 5, mod 77. 2) Look at powers of 5 mod 7: 5, 4, 6, 2, 3, 1, then again 5. After 6 fives the remainder is 1. 6 = 7 − 1. (Same law for any prime and any number it does not divide.) 3) Mod 11: after 10 fives the remainder is 1. 4) 60 = 6 × 10, so after 60 fives the remainder is 1 mod 7 and mod 11. Then it is also 1 mod 77, because 77 = 7 × 11. So 5^60 mod 77 = 1. 5) 481 = 8 × 60 + 1: 5^481 = (5^60)^8 × 5 = 1 × 5. So you get 5 back. 6) That is why d was chosen with e × d = (a multiple of 60) + 1. Drop the sentence "a single one may come back sooner, as 5 does after 30" (it only confuses).

### ch13:fast-powers  JUMP  severity 2
QUOTE: Split the exponent into powers of two: 37 is 32 + 4 + 1. So he needs 2632, 264 and 261, multiplied together.
WHY: It never says why splitting the exponent lets you multiply the parts (a^(x+y) = a^x × a^y), where "2632" comes from (flattened 26^32), or how to find 32 + 4 + 1.
FIX: Add: "Powers add when you multiply: 26^37 = 26^32 × 26^4 × 26^1, because 32 + 4 + 1 = 37. To find the parts, write 37 in binary: 100101 means 32 + 4 + 1. The table makes 26^1, 26^2, 26^4, 26^8 ... by squaring the line above (squaring doubles the power). Take a remainder by 77 after each squaring so the numbers stay small." On rsa-encrypt, also say after "computes 5^13 mod 77 = 26": "The same method gives 26. The next slides show how."

### ch13:packet-filter  UNKNOWN  severity 3
QUOTE: Rule 2 stops everything arriving for port 23, remote login. Rule 4 stops the staff from browsing the web, port 80.
WHY: "Port" is never defined in earlier chapters (no port number slide found), nor why 23 means remote login and 80 means the web.
FIX: Add before the table: "A port number is a 16-bit number in the transport header that says which program on a computer gets the packet. A server program listens on a fixed, well-known port: 80 for web pages, 25 for e-mail, 23 for remote login. So blocking port 80 blocks web browsing. A star in the table means any value." Also: "source port 5100 is just a number the sender's program picked."

### ch13:tls-handshake  DENSE  severity 2
QUOTE: Each side hashes it together with the two random numbers into a 48-byte master secret.
WHY: Four phases, cipher suite, three secrets (pre-master, master, key material) and six keys appear in one slide, with no reason for the chain.
FIX: Say first what the goal is: "The client and server must end up with the same six secret keys, without sending them." Then number: 1) Agree on rules and swap two random numbers. 2) Server shows its certificate. 3) Client and server make one shared value, the pre-master secret (by RSA or Diffie-Hellman). 4) Both hash it with the two random numbers to make the master secret. Random numbers make every connection different. 5) Both hash again to make as many key bits as needed (key material). 6) Cut the key material into six pieces: client MAC key, server MAC key, client encryption key, server encryption key, client IV, server IV. 7) Switch to them. Consider splitting this across two slides at step 4.

### ch13:diffie-hellman  JUMP  severity 2
QUOTE: Alice raised 5 to the power 15, then 6; Bob to 6, then 15. The order does not matter: both have gxy mod p.
WHY: The key fact that (g^x)^y = (g^y)^x = g^(xy) is stated as a point, and the arithmetic (5^6 mod 23 = 8) is not shown.
FIX: Add: "(g^x)^y = g^(x × y) = g^(y × x) = (g^y)^x, because x × y = y × x. That is why both reach the same number." Show one: 5^6 = 15 625; 15 625 − 679 × 23 = 15 625 − 15 617 = 8, so 5^6 mod 23 = 8. Make clear Eve can see 8 and 19 but not 6 or 15.

### ch13:components  DENSE  severity 2
QUOTE: Follow the word 1001 1011 through the rest.
WHY: Seven new parts (three P-box kinds, S-box, shift, swap, split, combine, XOR) are introduced in four short paragraphs.
FIX: Introduce two groups. Group 1, move bits: P-box, circular shift, swap. Group 2, change bits: S-box (table lookup) and XOR (with the key). Say split and combine only cut and join a word. Give one worked line for each: shift left 3 of 1001 1011 gives 1101 1100; XOR with 0110 0110 gives 1111 1101 for the right half (bit by bit: 1⊕0 = 1, ...).

### ch13:des  DENSE  severity 2
QUOTE: R itself passes through unchanged. So Bob has it too, can scramble it with the same round key, and XOR the result once more. That undoes the round.
WHY: Why the round can be undone is the key idea, but it is squeezed into three sentences with names mixer, swapper, f.
FIX: Write it as: "Round: new R = L ⊕ f(R, key). New L = old R. Bob has new L, which is old R, so he computes f(R, key) himself, XORs it with new R, and gets L back (a ⊕ b ⊕ b = a). So the round is reversible even if f is hard to reverse."

### ch13:transposition  JUMP  severity 1
QUOTE: It says which old column goes where: old column 3 comes first, then old columns 1, 4, 5 and 2.
WHY: Correct, but "goes where" is easy to misread as the opposite direction.
FIX: Replace with: "The key 3 1 4 5 2 lists the old columns in the order they appear in the new table. New column 1 is old column 3, new column 2 is old column 1, and so on."
