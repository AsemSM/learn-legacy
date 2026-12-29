# Chapter 13: the short version

Alice sends messages to Bob, and Eve sits on the wire between them. Everything in this chapter is a tool that stops one thing Eve can do. Lines marked ★ were asked in a past final.

## 1. What Eve can do ★

Eve can hurt a message in three ways. She can **read** it, she can **change** it, or she can **block** it. The three security goals are simply the opposites: **confidentiality** (nobody else reads it), **integrity** (nobody changes it) and **availability** (it is there when you need it).

Every attack is sorted by the goal it breaks. If Eve only listens, she breaks confidentiality. **Snooping** is reading the contents. **Traffic analysis** is watching who talks to whom, which works even when the message is encrypted.

If the message Bob gets cannot be trusted, integrity is broken ★. Eve may change it (**modification**), pretend to be Alice (**masquerading**) or send an old message again (**replaying**). In **repudiation** the liar is not Eve but Alice, who denies what she sent.

If the service stops, availability is broken. That is **denial of service**. One kind is **connection flooding** ★, where the attacker opens so many TCP connections, half-open or fully open, that no room is left for real users.

Two more names: **packet sniffing** ★ is copying packets without changing them, so it is a passive attack. **IP spoofing** ★ is putting another computer's address as the source of your packet.

## 2. Hiding a message by hand ★ (10 to 14 marks)

The oldest idea is to shift every letter by a secret number, the **key**. This is the **additive cipher**. To calculate with letters, number them from a = 0 to z = 25.

- Encrypt: **C = (P + k) mod 26**. The alphabet is a circle, so if you pass 25, subtract 26.
- Decrypt: **P = (C − k) mod 26**. If you fall below 0, add 26.

The exam wants to see the steps, so write one row for each. With key 20:

| Plain | n | e | t | w | o | r | k |
|---|---|---|---|---|---|---|---|
| Value | 13 | 4 | 19 | 22 | 14 | 17 | 10 |
| + 20 | 33 | 24 | 39 | 42 | 34 | 37 | 30 |
| mod 26 | 7 | 24 | 13 | 16 | 8 | 11 | 4 |
| Cipher | H | Y | N | Q | I | L | E |

This cipher is weak because there are only 25 useful keys, so Eve tries them all. Also, the same letter always becomes the same letter.

The **autokey cipher** repairs that second weakness by using a new key for every letter. The first key is agreed, and after that the message itself supplies the keys, because each letter is the key for the next one. That is why 1000 characters use **1000** keys ★, while the additive cipher uses 1.

A **transposition cipher** works differently. It does not replace letters, it only moves them to other places.

## 3. Hiding a message by computer: DES and AES

A computer does not work on letters but on bits, and it takes them in pieces of a fixed size. One piece is called a **block**. If the last piece is too short, it is filled up, which is called padding.

To scramble a block, the cipher does the same things you did by hand: it replaces some bits, moves others around and mixes in the key. Doing this once is too weak, because Eve could still see how the output is connected to the input. So the cipher repeats the whole step many times, and **one repetition is called a round**. Each round gets its own key, made from the main key, and it is called the **round key**.

**DES** is the older cipher. It takes blocks of 64 bits and repeats 16 rounds. Its key has only 56 bits, and that became its problem, because computers got fast enough to try every possible key.

**AES** replaced it with larger blocks and longer keys. You choose the key length, and a longer key also brings more rounds. The block size never changes.

| | Block | Key | Rounds |
|---|---|---|---|
| DES | 64 bits | 56 bits (each round key has 48) | 16 |
| AES | always 128 bits | 128, 192 or 256 bits | 10, 12 or 14 |

To remember AES: the key grows by 64 each time, and the rounds grow by 2.

**What if a message contains the same block twice?** The simple way, **ECB**, encrypts every block alone, so two equal blocks give two equal results, and Eve sees the repetition. **CBC** mixes each block with the encrypted block before it, so equal blocks come out different.

**Is anything unbreakable?** Yes, the **one-time pad**. It uses a random key as long as the message, and only once. But that long key must reach Bob secretly first, and if you could do that, you could have sent the message itself. So it is perfect but not practical.

## 4. The key problem ★

DES and AES are **symmetric**: Alice and Bob use the same secret key. With many people that gets out of hand, because every pair needs a key of its own.

★ For n people that is **n(n − 1)/2** keys. For 19 people it is 19 × 18 / 2 = **171**. You divide by 2 because Alice with Bob is the same pair as Bob with Alice.

**Asymmetric** cryptography ★ solves this by giving each person **two** keys: a public one that everyone may know, and a private one that never leaves its owner. What one of them locks, only the other one opens. So ask who must be the only one able to do the thing, and use that person's private key there.

- **Secrecy:** only Bob may open it. So Alice locks with **Bob's public** key, and Bob opens with his private key.
- **Signature** ★: only Alice may make it. So Alice signs with **her private** key, and anyone checks it with **Alice's public** key.

**RSA** is the best-known asymmetric cipher. You make the keys from two primes, for example p = 3 and q = 11:

1. n = p × q = 33, which is part of both keys.
2. φ = (p − 1)(q − 1) = 2 × 10 = 20, which stays secret.
3. Choose e that shares no factor with φ: e = 7.
4. Find d so that e × d leaves 1 when divided by φ: 7 × 3 = 21 = 20 + 1, so d = 3.

Encrypt with C = P^e mod n, decrypt with P = C^d mod n. RSA is slow, so in practice it only locks a short key, and AES encrypts the long message.

**Diffie-Hellman** is another way to get a shared key. Alice sends g^x mod p and Bob sends g^y mod p, where x and y are their own secrets. Each raises what arrives to their own secret, and both end at the same key, g^(xy) mod p. The key itself never crosses the wire.

## 5. Proving who wrote it ★

Encryption hides a message, but it does not prove that nobody changed it. For that Alice sends a short fingerprint along with the message. There are three kinds, and each one fixes the weakness of the one before.

A **hash** turns any message into a short **digest**, and one changed letter changes the whole digest. But a hash needs no secret. So Eve can change the message and calculate a new digest, unless the digest travels by a way she cannot touch.

A **MAC** adds a secret key that Alice and Bob share. Now Eve cannot make a correct one, so Bob knows that the message is unchanged and that Alice sent it. But Bob has the same key. If Alice denies the message, a judge cannot tell which of the two made the MAC.

A **digital signature** is made with Alice's private key, which only she has. So she cannot deny it. That is called **non-repudiation**.

| | Unchanged? | Who sent it? | Cannot be denied? |
|---|---|---|---|
| Hash | yes, if the digest is safe | no | no |
| MAC ★ | yes | yes | **no** |
| Signature ★ | yes | yes | **yes** |

None of the three hides the message, so none gives confidentiality.

★ **What Bob does with a message and its MAC:** he hashes the message together with the shared key, which gives him his own MAC. He compares it with the one he received. If they are the same he keeps the message, if not he discards it. With a plain hash he does the same without a key.

★ Alice writes to fifty people and needs non-repudiation with the fewest keys: a **signature**, because one key pair is enough for everyone.

**Three helpers:**
- A **nonce** is a number used only once. Bob asks a new question each time, so an old recorded answer is useless. It stops **replay**.
- A **KDC** is a center that everyone shares one key with. It hands Alice and Bob a fresh key for one conversation, called a session key.
- A **certificate** answers "is this really Bob's public key?" A trusted authority (CA) signs that it is. The format is X.509.

## 6. Protecting packets: IPSec ★ (network layer)

Now the tools are used on the real Internet. The first place to put them is the packet itself, and that is **IPSec**. It has two protocols, and the difference is whether they hide anything.

**AH** (Authentication Header) ★ adds a MAC to the packet, so it proves the source and the integrity, but everybody can still read the data. **ESP** (Encapsulating Security Payload) does the same and also encrypts, so it adds confidentiality. Each has a number that announces it in the IP header: AH is **51** and ESP is **50**.

There are also two ways to wrap. In **transport mode** ★ only the contents are protected, and the IPSec header stands between the IP header and the rest. In **tunnel mode** the whole old packet, header included, is packed into a new one, so it needs a new IP header in front. ★ Draw both:

```
Transport:  [ IP header ][ AH ][ data ]
Tunnel:     [ NEW IP header ][ AH ][ old IP header ][ data ]
```

A **VPN** ★ connects two offices over the public Internet. It uses **IPSec and tunneling**, which means **ESP in tunnel mode**. The packet is encrypted with its old header, so Eve sees only two routers talking and not who is talking inside.

ESP also numbers its packets with **sequence numbers** ★. If Eve sends an old packet again, its number is old, so it is dropped. That stops replay.

## 7. Protecting a connection: SSL/TLS ★ (transport layer)

Your browser and a shop have never met, so they cannot have arranged IPSec. **SSL**, and its newer version **TLS**, lets the two programs agree by themselves. It sits between the application and TCP.

It has ★ **four protocols**, and you can remember them as a conversation. First they agree on the algorithms and keys (**Handshake**). Then one says "from now on we use them" (**ChangeCipherSpec**). If something goes wrong, they report it (**Alert**). And one protocol does the carrying for all of them (**Record**). ★ Draw it:

```
[ Handshake ][ ChangeCipherSpec ][ Alert ][ application data ]
[                       Record                               ]
[                        TCP                                 ]
```

Before the data goes to TCP, Record cuts it into pieces, may compress them, adds a MAC, encrypts, and puts a header in front.

## 8. Protecting one e-mail: PGP and S/MIME ★ (application layer)

★ Why not use SSL for e-mail? Because SSL needs a **session**, where both sides are there and agree. Bob may be asleep when Alice sends her mail, so there is no session between them. The message must carry everything he needs.

PGP and S/MIME both do that. The difference is whom they trust. **PGP** trusts people: friends confirm each other's keys, which is called a **web of trust**. **S/MIME** trusts an authority, through X.509 certificates from a CA. Encrypted bits are not normal text, so PGP turns them into printable characters with **Base-64** ★ (also called Radix-64).

S/MIME packs a message in one of two ways:

- **signedData** proves who wrote it. The digest is signed with the sender's private key, and the text stays readable.
- **envelopedData** ★ hides it, and that is **all** it does: confidentiality only, no integrity, no authentication, no non-repudiation.

★ envelopedData is made in three steps. Public-key encryption is slow, so the long content gets a fast key:

1. Generate a random session key.
2. Encrypt the content with the session key, once.
3. Encrypt the session key with the **public key of each recipient**.

★ So whoever steals the session key can read the content.

## 9. Keeping bad packets out: firewalls ★ (8 marks)

Encryption does not stop Eve from sending something harmful of her own. So a guard stands at the door of the network, the **firewall**.

A **packet filter** ★ looks only at the outside of a packet, at the addresses and port numbers. Addresses belong to the network layer and ports to the transport layer, so it works at the **network and transport** layers. A **proxy firewall** opens the message and reads it, for example the web address, so it works at the **application** layer.

**How to answer a table question:**

1. Look only at the rules for the interface where the packet arrives. Interface 1 is usually the Internet side.
2. The packet matches a rule only if **every** column fits. A star fits everything.
3. In the exam's table a match meant **block**, and no match meant **allow**. Read what yours says.
4. The trap: a rule about a **destination** address says nothing about packets that come **from** that address.

Ports: 80 is HTTP, 443 is HTTPS, 22 is SSH, 23 is Telnet.

## Tell it as one story

Close the sheet and say it: Eve reads, so we encrypt with **AES**. The key must reach Bob, so we lock it with **RSA** or agree on it with **Diffie-Hellman**. Eve changes the message, so we add a **MAC**. Alice denies it, so we use a **signature**. Eve replays it, so we use a **nonce**. We protect packets with **IPSec**, connections with **SSL**, e-mails with **PGP or S/MIME**, and the door with a **firewall**.
