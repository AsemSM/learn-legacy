# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch13 (71 slides)

- used before introduced: 6  |  never introduced (used 2+ slides): 22  |  introduced without saying what kind of thing: 9  |  term dumps: 12  |  long slides with nothing concrete: 11  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 10 slides early: `MIME` on "Where along the way do you put the lock?" -> introduced on "Two ways to trust a public key: PGP and S/MIME". First use: Lock the message itself, with PGP or S/MIME.
- 6 slides early: `RSA` on "RSA: how Bob makes his two keys" -> introduced on "Why both families are still in use". First use: Two primes The best-known asymmetric cipher is RSA, published in 1977 by Rivest, Shamir and Adleman.
- 5 slides early: `TLS` on "Where along the way do you put the lock?" -> introduced on "Protecting one connection: SSL and TLS". First use: Lock the connection from Alice's program to the mail server, with SSL/TLS.
- 4 slides early: `AES` on "When 56 bits became too few: 3DES, then AES" -> introduced on "A shared key for every pair runs out of hand". First use: The Advanced Encryption Standard (AES) replaced it in 2001.
- 3 slides early: `Security` on "AH proves, ESP proves and hides" -> introduced on "Protecting one connection: SSL and TLS". First use: The Encapsulating Security Payload (ESP) also encrypts the payload and its own trailer.
- 1 slides early: `ChangeCipherSpec` on "What happens to the data: the Record Protocol" -> introduced on "Quick check: SSL". First use: Besides Record there are Handshake, ChangeCipherSpec and Alert, whose messages also travel in records.

**Never introduced** (slides it appears on, term, first use)
- 27: `Eve` first on "Network security: what can Bob still be sure of?": The routers and cables belong to strangers, and one stranger, Eve, is listening.
- 5: `power` first on "Finish": Listed so you know what the deck can calculate. - `additive`: {text, k, dec?} -> {out, rows}. e.g. {text:"hello",k:15} -> WTAAD - `autokey`: {text, k...
- 5: `additive` first on "Finish": Listed so you know what the deck can calculate. - `additive`: {text, k, dec?} -> {out, rows}. e.g. {text:"hello",k:15} -> WTAAD - `autokey`: {text, k...
- 5: `SSL` first on "Where along the way do you put the lock?": Lock the connection from Alice's program to the mail server, with SSL/TLS.
- 5: `Encryption` first on "DES: the same small step, sixteen times": The classic example is the Data Encryption Standard (DES).
- 3: `autokey` first on "Finish": Listed so you know what the deck can calculate. - `additive`: {text, k, dec?} -> {out, rows}. e.g. {text:"hello",k:15} -> WTAAD - `autokey`: {text, k...
- 3: `PGP` first on "Where along the way do you put the lock?": Lock the message itself, with PGP or S/MIME.
- 3: `Handshake` first on "The handshake: from strangers to six shared keys": The Handshake Protocol gets them to a protected connection in four phases.
- 3: `ESP` first on "AH proves, ESP proves and hides": Press ESP.
- 3: `DES` first on "DES: the same small step, sixteen times": The classic example is the Data Encryption Standard (DES).
- 2: `WTAAD` first on "Going back, with the key and without it": Bob receives WTAAD.
- 2: `VPN` first on "A private network over public cables: the VPN": A virtual private network (VPN) runs over the Internet and is as private as a line of their own.
- 2: `Transport` first on "IPSec: wrap the payload, or the whole packet": Tunnel mode protects the whole original packet.** **Remember:** Transport mode: only the transport-layer payload, host to host.
- 2: `Standard` first on "DES: the same small step, sixteen times": The classic example is the Data Encryption Standard (DES).
- 2: `Repudiation` first on "Quick check: Attacks": Which attack is this, and which goal does it break? - **A.** Snooping, which threatens confidentiality - **B.** Modification, which threatens integri...

**Term dumps** (4+ new terms in one sentence)
- "Quick check: Attacks": Modification, Replaying, Repudiation, Snooping. Which attack is this, and which goal does it break? - **A.** Snooping, which threatens confidentiality - **B.** Modific...
- "Transposition: keep the letters, move them": EAKI, ETTH, MAOT, NTSG, YCNZ. Read by columns She reads the new table column by column: ETTH, EAKI, MAOT, YCNZ, NTSG.
- "Quick check: Autokey": WAA, WHD, WIF, WXE. What does she send? - **A.** WHD - **B.** WXE (correct) - **C.** WAA - **D.** WIF **Answer:** B.
- "When 56 bits became too few: 3DES, then AES": AES, Advanced, Encryption, Standard. The Advanced Encryption Standard (AES) replaced it in 2001.
- "When 56 bits became too few: 3DES, then AES": AddRoundKey, MixColumns, ShiftRows, SubBytes. Each round uses four steps, SubBytes, ShiftRows, MixColumns and AddRoundKey.
- "RSA: how Bob makes his two keys": Adleman, RSA, Rivest, Shamir. Two primes The best-known asymmetric cipher is RSA, published in 1977 by Rivest, Shamir and Adleman.
- "Where along the way do you put the lock?": MIME, PGP, SSL, TLS. **For each of the three ask: where does its protection begin and end, and who holds the key there?** **Remember:** IPSe...
- "AH proves, ESP proves and hides": ESP, Encapsulating, Payload, Security. The Encapsulating Security Payload (ESP) also encrypts the payload and its own trailer.

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `pay omar 100` on "Network security: what can Bob still be sure of?": Today she sends him three words: **pay omar 100**.
- `what if nobody had to share a secret?` on "A shared key for every pair runs out of hand": **What if nobody had to share a secret?** Give each person one secret of their own and something public to go with it.
- `rsa` on "Why both families are still in use": On long messages RSA is much too slow.
- `hmac` on "Put a secret into the digest: the MAC": **A MAC gives integrity and authentication of the origin.** A common way to build one is called HMAC.
- `tls` on "Protecting one connection: SSL and TLS": Transport Layer Security (TLS) is the standardised version of it.
- `security` on "Protecting one connection: SSL and TLS": Transport Layer Security (TLS) is the standardised version of it.
- `http` on "Protecting one connection: SSL and TLS": HTTP running on top is called HTTPS.
- `https` on "Protecting one connection: SSL and TLS": HTTP running on top is called HTTPS.
- `url` on "Reading the message: the proxy firewall": The difference is inside the message, in the URL, the address of the page.

**Long slides with no number, code, example or new term** (possible filler)
- "Three things Eve can do to one order" (118 words)
- "One secret key, used at both ends" (129 words)
- "Two keys: one to lock, another to unlock" (136 words)
- "When Alice denies it: the digital signature" (145 words)
- "A witness for later" (132 words)
- "Ask a question that was never asked before" (142 words)
- "Six moves, six tools" (153 words)
- "Where along the way do you put the lock?" (145 words)
- "IPSec: wrap the payload, or the whole packet" (136 words)
- "An e-mail cannot negotiate" (147 words)
- "Two envelopes in S/MIME" (140 words)

## Symbols (courses/<course>/symbols.json)

A symbol must arrive on the running example, and each formal definition must be worked on it right away.

**Back after a long gap with no plain words** (2, first 12)
- ch13 "Block ciphers: a short key for a long message": `n` (back after 11 slides with no plain words): Call the block size n; here it is 64 bits.
- ch13 "Finish": `n` (back after 21 slides with no plain words): Listed so you know what the deck can calculate. - `additive`: {text, k, dec?} -> {out, rows}. e.g. ...