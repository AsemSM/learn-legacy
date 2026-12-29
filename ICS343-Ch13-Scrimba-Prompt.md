# Prompt for a Scrimba playlist: Network Security (ICS 343, Chapter 13)

Copy everything below the line into Scrimba.

---

Build a playlist of interactive explainer lessons that gives a university student a deep, complete overview of network security for an exam tomorrow. The course is ICS 343 Fundamentals of Computer Networks, and the textbook is Forouzan, *Data Communications and Networking with TCP/IP Protocol Suite*, 6th edition, Chapter 13. Stay exactly inside the content listed below: do not add topics, and do not leave any of them out.

## Who is watching and how to teach them

- The student is learning this for the first time, is tired, and reads English as a second language. Use plain words, but write in connected sentences that carry the reasoning ("because", "so", "which means"). Do not chop ideas into tiny separate sentences or bullet fragments.
- Do not use a fixed lesson template. Teach each topic the way that topic needs: some need a story, some a worked calculation done step by step, some a picture of boxes and arrows, some a comparison table. Do not repeat the same section headings in every lesson.
- Keep one story running through the whole playlist. **Alice** sends an order to **Bob**, and **Eve** is the attacker who tries every move. Each new tool appears because Eve found a new way to hurt Alice and Bob.
- Use an analogy only when it follows the same rule as the real thing, and say where the analogy stops working.
- Every calculation should:
  - say what we are looking for and why;
  - say which number is which;
  - do each step with its reason;
  - say what the result means;
  - let the student try the next one alone, pausing for them where Scrimba allows.
- When an older idea comes back, remind the student of it in a few words inside the sentence instead of saying "as we saw before".
- After each topic, add one or two short questions:
  - a **recall** question, where the student types the term;
  - an **analysis** question, where they compute or judge a scenario.

  The instructor said the exam has both kinds.

## The content, in playlist order

### 1. What Eve can do (security goals and attacks)
- **The three goals:**
  - **confidentiality**: the message is hidden;
  - **integrity**: the message is unchanged;
  - **availability**: the service is there when it is needed.
- **Attacks, sorted by the goal they break:**
  - **Confidentiality:** snooping (also called packet sniffing: intercepting and copying a packet, a *passive* attack) and traffic analysis.
  - **Integrity:**
    - modification;
    - masquerading or spoofing (for example **IP spoofing**: making a packet that carries another computer's source address);
    - replaying;
    - repudiation (denying that you sent something).
  - **Availability:** denial of service.
- **Two ways to protect a message:** **cryptography** (secret writing: the contents are hidden) and **steganography** (covered writing: the message itself is hidden).

### 2. Symmetric-key ciphers by hand
- **The idea:** one shared secret key encrypts and decrypts. The algorithm is public, and only the key is secret.
- **Additive (shift, Caesar) cipher:**
  - Number the letters a = 0 to z = 25. Encrypt with **C = (P + k) mod 26** and decrypt with **P = (C − k) mod 26**, adding 26 when the result is negative.
  - Worked example: "hello" with key 15 becomes **WTAAD**. For h: 7 + 15 = 22, which is W. For o: 14 + 15 = 29, and 29 mod 26 = 3, which is D.
  - Weakness: equal plaintext letters give equal cipher letters, and there are only 25 useful keys. A brute-force attack tries at most 25 keys, about half of them on average. Letter frequency also gives the key away.
- **Autokey cipher:**
  - The first subkey is agreed, and after that each subkey is the previous plaintext letter's value.
  - Worked example: "attack" with first subkey 12 uses the key stream 12, 0, 19, 19, 0, 2 and gives **MTMTCM**.
- **Transposition cipher:**
  - Keep the letters and only move them. Write the message in rows. The key lists the old columns in their new order, so key 3 1 4 2 means: old column 3 comes first, then old columns 1, 4 and 2. Then read the new table column by column. No letter changes, only its position.
  - Worked example: "meetmeatthepark", padded with x to fill rows of 4, gives the rows meet, meat, thep, arkx. With the key 3 1 4 2 the ciphertext is **EAEK MMTA TTPX EEHR**.
- **One-time pad:** XOR each bit with a fresh random key bit. It is unbreakable, but the key is as long as the message and can never be reused, so it is almost useless in practice.

### 3. Modern block ciphers
- **Block cipher:** encrypts one fixed-size block at a time with one short key.
  - Number of blocks = message length ÷ block size, rounded up, and the last block is padded.
  - Example: a 150-bit message with 64-bit blocks needs **3 blocks**, and the last one is padded with **42 bits**, because 3 × 64 = 192 and 192 − 150 = 42.
- **Building parts:**
  - **P-boxes** move (permute) bits;
  - **S-boxes** replace bits;
  - **XOR** is where the key enters.

  Straight P-boxes, shifts, swaps and XOR can be undone. Compression P-boxes and S-boxes with fewer output bits cannot, but DES is arranged so that Bob never has to undo them.
- **DES:**
  - a 64-bit block, a 56-bit key and 16 rounds, each round with its own 48-bit round key;
  - a round is a mixer, then a swapper;
  - inside the round function, 32 bits are expanded to 48, XORed with the round key, passed through the S-boxes back to 32, then through a straight P-box.
- **3DES and AES:**
  - **3DES** is DES, then reverse DES, then DES.
  - **AES** uses 128-bit blocks, with keys of 128, 192 or 256 bits taking 10, 12 or 14 rounds.
- **Modes:**
  - **ECB** encrypts each block alone, so equal blocks look equal, which is a leak.
  - **CBC** XORs each block with the previous ciphertext block first, so equal blocks look different.

### 4. Public keys and RSA
- **Why a second family is needed:** with symmetric keys, n people need n(n − 1)/2 shared keys, so 100 people need **4950**. With asymmetric keys each person keeps only their own private key.
- **Two keys:** for secrecy, encrypt with the **receiver's public key** and decrypt with the **receiver's private key**.
- **RSA key making**, worked with p = 7 and q = 11:
  1. n = p × q = **77**.
  2. φ(n) = (p − 1)(q − 1) = **60**.
  3. Choose e = **13**, which shares no factor with 60.
  4. Find d so that e × d mod 60 = 1. That gives d = **37**, because 13 × 37 = 481 = 8 × 60 + 1.
  5. The public key is (13, 77) and the private key is (37, 77).

  Show how to find d on paper with the extended Euclidean method: divide until the remainder is 1, and if the result is negative add φ(n).
- **RSA at work:** encrypt with C = P^e mod n and decrypt with P = C^d mod n. With P = 5: 5^13 mod 77 = **26**, and 26^37 mod 77 = **5**, the message is back.
- **Why it works:** remainders go in circles. After φ(n) multiplications the remainder is back to 1, and e × d is whole rounds plus one step, which lands back on the message.
- **Fast powers:** write the exponent in binary, square down a table and take mod at every line, then multiply only the powers that are needed.
- **Why both families stay in use:** symmetric is fast, so it is used for bulk data. Asymmetric shares no secret, so it is used for keys and signatures.

### 5. Proving a message: hash, MAC, digital signature
- **Hash function:** input of any size, a short fixed-size digest out, and one changed character changes the whole digest. It has three properties, each describing a search that must be hopeless:
  - **one-way:** given the digest, you cannot find the input;
  - **weak collision resistance:** given one input, you cannot find another with the same digest;
  - **strong collision resistance:** you cannot find any two inputs with the same digest.
- **The integrity figure:** Alice sends the message and its digest, Bob recomputes the digest and compares the two. A digest protects integrity only if the digest itself travels over a channel Eve cannot change.
- **MAC:** a digest of the message together with a shared secret key. It proves the message is unchanged **and** who sent it. Learn the MAC figure: Alice hashes M with K and sends M plus MAC; Bob hashes the received M with K and compares.
- **Digital signature:**
  - Sign with the **sender's private key** and verify with the **sender's public key**. This adds **non-repudiation**: Alice cannot deny the message later.
  - In practice Alice signs the digest, not the whole document: S = D^d mod n, and Bob computes S^e mod n and compares it with his own hash.
  - A trusted center can act as a witness for later.
- **Who could have made it:**
  - a **hash** gives integrity;
  - a **MAC** gives integrity and origin;
  - a **signature** gives integrity, origin and non-repudiation.

### 6. Proving who is there, and sharing keys
- **Entity authentication:** the claimant proves and the verifier checks, using something known, something possessed, or something inherent. A fixed password can be replayed.
- **Challenge-response:** the verifier sends a fresh **nonce**, and the claimant proves the secret by using it, never by sending it.
- **KDC:** each person shares one key with the center. Alice requests a session key, gets the session key plus a ticket locked with Bob's key, and hands the ticket to Bob.
- **Diffie-Hellman**, worked with p = 23, g = 5 and secrets x = 6 and y = 15:
  1. Alice sends 5^6 mod 23 = **8**, and Bob sends 5^15 mod 23 = **19**.
  2. Alice computes 19^6 mod 23 = **2**, and Bob computes 8^15 mod 23 = **2**.
  3. They share the key 2 without ever sending it. Eve sees 8 and 19 but must solve "which power of 5 leaves 8?", which is hopeless for big numbers.
- **Certificates:** a CA signs a certificate that binds a public key to its owner. You verify it with the CA's public key, and the format is X.509.
- **Six moves and six tools:**
  - change: hash
  - origin: MAC
  - proof for a third party: signature
  - replay: nonce
  - a common key: Diffie-Hellman
  - whose key: certificate

### 7. Internet security in brief (only what the instructor's 12 slides cover)
- **Where to put the lock:**
  - **IPSec** protects packets at the network layer;
  - **SSL/TLS** protects one connection at the transport layer;
  - **PGP and S/MIME** protect one e-mail message from person to person.
- **IPSec:**
  - a collection of IETF protocols that secure a packet at the network layer;
  - used between two hosts, two routers, or a host and a router;
  - gives confidentiality and authenticity.
- **The two IPSec modes:**

  | | Transport mode | Tunnel mode |
  |---|---|---|
  | Protects | only the transport-layer payload, with an IPSec header and trailer | the whole IP packet, wrapped with a new IP header |
  | New IP header? | no | yes |
  | Typical use | host to host | router to router, as in a VPN |

- **The two IPSec protocols:**
  - **AH (Authentication Header):** source authentication and integrity with a MAC, and no confidentiality. IP protocol field = **51**. Its header holds next header, payload length, SPI, sequence number and authentication data. Show the AH figure for transport mode (IP, AH, TCP, Data) and tunnel mode (new IP, AH, IP, TCP, Data).
  - **ESP (Encapsulating Security Payload):** adds confidentiality to AH's services. Protocol = **50**. It adds a header and a trailer, with the authentication data at the end.
- **VPN:** ESP in tunnel mode between two sites' routers, so outsiders see only the two routers.
- **SSL/TLS:**
  - sits between the application and TCP and secures applications that run over TCP, such as HTTPS;
  - TLS is the IETF version of SSL;
  - services: fragmentation, compression, integrity with a MAC, confidentiality and framing;
  - client and server agree on a **cipher suite** (the algorithms for key exchange, encryption and hashing), then derive separate keys for each direction;
  - one **session** can hold many **connections**.
  - Do not teach the handshake phases or the master secret: they are outside the exam.
- **The four SSL protocols:**

  | Protocol | Role |
  |---|---|
  | Handshake | negotiates security and exchanges keys |
  | ChangeCipherSpec | switches to the new secrets |
  | Alert | reports errors, as a warning or as fatal |
  | Record | carries all the messages down to TCP |

  Handshake, ChangeCipherSpec and Alert sit on top of the Record protocol.
- **E-mail security:** e-mail is one-way, so the message carries the algorithm names and a one-time session key encrypted with the receiver's public key.

  | | PGP | S/MIME |
  |---|---|---|
  | Integrity and authentication | signed message (signed digest) | signed-data content type |
  | Confidentiality | session key plus the receiver's public key | enveloped-data content type |
  | Trust in public keys | web of trust (introducers) | X.509 CA certificates |
  | Based on | its own message format | MIME |

  In envelopedData the content is encrypted once with a session key, and the session key is encrypted once per recipient with that recipient's public key.
- **Firewalls:** a firewall sits between a site and the Internet and forwards some packets while filtering others.

  | | Packet-filter firewall | Proxy firewall |
  |---|---|---|
  | Layer | network and transport | application |
  | Decides using | IP addresses, ports, protocol, interface | message content, such as the URL |
  | Example | block incoming TELNET (port 23) | block requests for certain web pages |

  Teach how to read a rule table: each row has an interface, source IP, source port, destination IP and destination port, a * matches anything, and a packet that matches a blocking rule is dropped. Walk through two packets, one allowed and one blocked, saying which rule decides each.
- **Which one fits:**

  | Scenario | Best choice |
  |---|---|
  | Link two branch offices over the Internet | ESP in tunnel mode (VPN) |
  | Only integrity and source authentication at the IP level | AH |
  | Protect a web purchase (HTTPS) | SSL/TLS |
  | Send a signed and encrypted e-mail | PGP or S/MIME |
  | Block all incoming TELNET | packet-filter firewall |
  | Block requests for certain web pages | proxy firewall |

## How the exam asks about this chapter

Use these question styles in the practice moments:
- **Short recall:** type the term (for example "packet sniffing", "IP spoofing", "AH", "Record protocol"), or answer true or false.
- **Encrypt or decrypt** with an additive cipher, showing each letter.
- **RSA:** given p, q and e, find n, φ(n) and d, then encrypt a small number.
- **Fill the blanks in a figure:**
  - the integrity figure (hash, digest, compare);
  - the MAC figure;
  - the AH transport and tunnel packet layouts;
  - the four SSL protocols over Record;
  - envelopedData (session key, encrypted per recipient).
- **Firewall tables:** for a given packet, ALLOW or BLOCK, and which rule decides.
- **Which tool fits a scenario,** and which security service each tool gives.

End the playlist with a short lesson that replays Eve's moves in order (read, change, deny, replay, pretend) and asks the student to name the tool that stops each one.
