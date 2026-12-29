# ch13 Network security: the story

**Guiding question:** a message crosses networks that Eve can tap. What can Bob still be sure of, and which tool gives him each certainty?

**Running exchange:** Alice runs a shop; Bob is her accountant and pays what she orders. Her order is `pay omar 100`. Eve sits on the wire.

Chain of ideas (each tool arrives because the last one left a hole):
1. Eve reads, changes or blocks: three goals, seven attacks. Hide the meaning (cryptography) or the message itself (steganography).
2. One shared secret key. Shift every letter (additive): 25 tries break it, and repeated letters stay visible. Let the key change with the position (autokey). Or move the letters instead (transposition).
3. Same two moves on bits: a random key as long as the message (one-time pad) is perfect and impractical. So a short key on fixed blocks: components, DES, 3DES, AES. Equal blocks still show (ECB), so chain them (CBC).
4. All of this needs a key shared by every pair: 4950 for 100 people, delivered safely. So two keys per person. RSA: make the keys, find d, encrypt, fast powers. Slow, so it carries only short things.
5. Secret is not the same as unchanged. Digest; Eve can replace the digest too, so put a key in (MAC); Alice can deny a MAC because Bob holds the same key, so sign with a key only she has; a trusted center settles later denial.
6. A recorded password still opens the door: challenge with a nonce. Where do shared keys come from: KDC, or Diffie-Hellman with nothing shared before. Whose public key is it: certificate.
7. Put the tools into the Internet: packet (IPSec, VPN), connection (SSL/TLS), one message (PGP, S/MIME). Each protects a different stretch of the path.
8. A harmful packet can be perfectly encrypted. Firewalls filter: by header, or by content.

## Where each source idea is taught (deck p1, p2, p3)
p1: s3 goals; s4 attacks; s5 hide-or-cover; s6-7 symmetric-key; s8-10 additive, break-additive; s11-12 autokey; s13 transposition; s14 one-time-pad; s15 block-cipher; s16 components; s17 des; s18-19 des-function; s20-21 aes; s22 ecb-cbc.
p2: s3 key-count, two-keys; s4 two-families; s5-6 rsa-keys, rsa-find-d, rsa-encrypt, rsa-why; s7 fast-powers; s8, s12 hash; s9-10 hash-properties; s11 digest-path; s13-14 mac; s15 signature; s16-17 sign-digest; s18 trusted-center; s19 three-tools; s20 which-tool and the class activity; s21 who-is-there; s22-25 challenge; s26-28 kdc-ticket; s29-30 diffie-hellman; s31 certificate.
p3: s3-6 ipsec-modes; s7-9 ah-esp; s10 vpn; s11, s14 tls-place; s16, s13 tls-handshake; s12, s15, s17 tls-record; s18 email-pgp, pgp-smime; s19-21 email-pgp; s22 pgp-smime; s23-24 smime-objects; s25-26 packet-filter; s27 proxy-firewall.
Not taught (not on the slides): security associations, IKE, DES tables, AES round detail.

## Professors' examples used
hello and WTAAD with key 15; "Attack is today" with k1 = 12; "enemy attacks tonight" with 3 1 4 5 2; 7, 11, 13, 37 and 26^37 mod 77 (book example behind the slide); 100 people, 4950 keys; p = 23, g = 5, 6 and 15; stations 100 and 200 behind R1 and R2; the four-row filter table.

## Tools
net-small worksheets (additive, brute force, autokey, transposition, Euclid, powers, Diffie-Hellman, modes): the hand methods, checked by one engine. A message-and-digest figure used twice (digest, then MAC) because the MAC is the fix of the first figure's hole. A packet bar with a switch for the two IPSec questions: what is wrapped, what is readable. np-grid sets for the arithmetic, order items for the handshake and record steps.

## Round 2 (2026-12-19)
Nine sections instead of eleven: IPSec, SSL/TLS and e-mail are one section, "Inside the Internet", opened by `boundaries` (which stretch of the way each one locks, who sets it up, who can open it). In questions.js the topic numbers 7 to 10 stay in `S13` and are mapped to slide sections in `it()`. `kdc` was merged into `kdc-ticket` and `tls-secrets` into `tls-handshake` (one drawing that grows). New: `rsa-why`, the ring of 60 places (481 = 8 rounds and 1 step), with the remainders by 7 and 11 that explain phi(n). The start slide lists Eve's moves, `which-tool` closes the list.
