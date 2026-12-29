# Chapter 13 · Cryptography and Network Security

## 13.9.2 Questions

### Q13-1

Which of the following attacks is a threat to confidentiality?

- **a.** snooping
- **b.** masquerading
- **c.** repudiationr

### Q13-2

Which of the following attacks is a threat to integrity?

- **a.** modification
- **b.** replaying
- **c.** denial of service

### Q13-3

Which of the following attacks is a threat to availability?

- **a.** repudiation
- **b.** denial of service
- **c.** modification

### Q13-4

Which of the following words means “secret writing”? Which one means covered writing?

- **a.** cryptography
- **b.** steganography

### Q13-5

When a sealed letter is sent from Alice to Bob, is this an example of using cryptography or steganography for confidentiality?

### Q13-6

When a letter is sent from Bob to Alice in a language that only the two can understand, is this an example of cryptography or steganography?

### Q13-7

Alice has found a way to write secretly to Bob. Each time, she takes a new text, such as an article from the newspaper, but inserts one or two spaces between the words. A single space means a binary digit 0; a double space means a binary digit 1. Bob extracts the binary digits and interprets them using ASCII code. Is this an example of cryptography or steganography? Explain.

### Q13-8

Alice and Bob exchange confidential messages. They share a very large number as the encryption and decryption key in both directions. Is this an example of symmetric-key or asymmetric-key cryptography? Explain.

### Q13-9

Alice uses the same key when she encrypts a message to be sent to Bob and when she decrypts a message received from Bob. Is this an example of symmetric-key or asymmetric-key cryptography? Explain.

### Q13-10

Distinguish between a substitution cipher and a transposition cipher.

### Q13-11

In a cipher, all As in the plaintext have been changed to Ds in the ciphertext and all Ds in the plaintext have been changed to Hs in the ciphertext. Is this a monoalphabetic or polyalphabetic substitution cipher? Explain.

### Q13-12

Which cipher can be broken more easily, monoalphabetic or polyalphabetic?

### Q13-13

Assume Alice and Bob use an additive cipher in modulo-26 arithmetic. If Eve, the intruder, wants to break the code by trying all possible keys (brute-force attack), how many keys should she try on average?

### Q13-14

If we have a single integer key in Example 13.1 and 13.2, how many integer keys do we have in Example 13.3?

> **Source note.** Examples 13.1–13.3 appear on printed pages 644–645. Example 13.3 uses Figure 13.5.

![Figure 13.5](figures/figure-13.5.png)

### Q13-15

Assume we have a plaintext of 1000 characters. How many keys do we need to encrypt or decrypt the message in each of the following ciphers?

- **a.** additive
- **b.** monoalphabetic
- **c.** autokey

### Q13-16

According to the definitions of stream and block ciphers, find which of the following ciphers is a stream cipher.

- **a.** additive
- **b.** monoalphabetic
- **c.** autokey

### Q13-17

A permutation block (P-box) in a modern block cipher has five inputs and five outputs. This is a \_\_\_\_\_ permutation?

- **a.** straight
- **b.** compression
- **c.** compression

### Q13-18

A permutation block (P-box) in a modern block cipher is an example of a keyless transposition cipher. What does this statement mean? (See Figure 13.8.)

![Figure 13.8](figures/figure-13.8.png)

### Q13-19

In a modern block cipher, we often need to use a component in the decryption cipher that is the inverse of the component used in the encryption cipher. What is the inverse of each of the following components?

- **a.** swap
- **b.** shift right
- **c.** combine

### Q13-20

In each round of DES, we have all components defined in Figure 13.8. Which components use a key, and which components do not?

![Figure 13.8](figures/figure-13.8.png)

### Q13-21

In Figure 13.10, why do we need an expansion P-box? Why can’t we use a straight or a compression P-box?

![Figure 13.10](figures/figure-13.10.png)

### Q13-22

Figure 13.9 shows that DES creates 16 different 48-bit keys, one for each round. Why do we need 16 different keys? Why can’t we use the same key in each round?

![Figure 13.9](figures/figure-13.9.png)

### Q13-23

If the one-time pad cipher (Figure 13.12) is the simplest and most secure cipher, why is it not used all the time?

![Figure 13.12](figures/figure-13.12.png)

### Q13-24

If Alice and Bob need to communicate using asymmetric-key cryptography, how many keys do they need? Who needs to create these keys?

### Q13-25

Why do you think asymmetric-key cryptography is used only with small messages?

### Q13-26

In an asymmetric public key cipher, which key is used for encryption? Which key is used for decryption?

- **a.** public key
- **b.** private key

### Q13-27

In RSA, why can’t Bob choose 1 as the public key e?

### Q13-28

What is the role of the secret key added to the hash function in Figure 13.17 (MAC)? Explain.

![Figure 13.17](figures/figure-13.17.png)

### Q13-29

Distinguish message authentication and entity authentication.

### Q13-30

Alice signs the message she sends to Bob to prove that she is the sender of the message. Which of the following keys does Alice need to use?

- **a.** Alice’s public key
- **b.** Alice’s private key

### Q13-31

Alice needs to send a message to a group of 50 people. If Alice needs to use message authentication, which of the following schemes do you recommend?

- **a.** MAC
- **b.** digital signature

### Q13-32

Which of the following services are not provided by digital signature?

- **a.** message authentication
- **b.** confidentiality
- **c.** non-repudiation

### Q13-33

Assume Alice needs to send a confidential signed document to 100 people. How many keys does Alice need to use to prepare 100 copies if she uses asymmetric-key confidentiality? Explain.

### Q13-34

In a club with 50 members, how many secret keys are needed to allow secret messages to be exchanged between any pair of members?

### Q13-35

A key distribution center (KDC) is designed to solve the problem of distributing \_\_\_\_\_\_\_\_\_\_ keys.

- **a.** secret
- **b.** public
- **c.** private

### Q13-36

A certification authority (CA) is designed to solve the problem of distributing \_\_\_\_\_\_\_\_\_\_ keys.

- **a.** secret
- **b.** public
- **c.** private

### Q13-37

Why does IPSec need a security association?

### Q13-38

How does IPSec create a set of security parameters?

### Q13-39

What are the two protocols defined by IPSec?

### Q13-40

What does AH add to the IP packet?

### Q13-41

What does ESP add to the IP packet?

### Q13-42

Are both AH and ESP needed for IP security? Why or why not?

### Q13-43

What are the two protocols discussed in this chapter that provide security at the transport layer?

### Q13-44

What is IKE? What is its role in IPSec?

### Q13-45

What is the difference between a session and a connection in SSL?

### Q13-46

How does SSL create a set of security parameters?

### Q13-47

What are the names of the protocols, discussed in this chapter, that provide security for e-mail?

### Q13-48

How does PGP create a set of security parameters?

### Q13-49

What is the purpose of the Handshake Protocol in SSL?

### Q13-50

What is the purpose of the Record Protocol in SSL?

### Q13-51

What is the purpose of a firewall?

### Q13-52

What are the two types of firewalls?

### Q13-53

What is a VPN, and why is it needed?

### Q13-54

How do LANs on a fully private internet communicate?

## 13.9.3 Problems

### P13-1

Define the type of attack in each of the following cases:

- **a.** A student breaks into a professor’s office to obtain a copy of the next test.
- **b.** A student gives a check for $10 to buy a used book. Later the student finds out that the check was cashed for $100.
- **c.** A student sends hundreds of e-mails per day to the school using a phony return e-mail address.

### P13-2

Use the additive cipher with k = 10 to encrypt the plaintext “book”. Then decrypt the message to get the original plaintext.

### P13-3

Encrypt the message “this is an exercise” using an additive cipher with key = 20. Ignore the space between words. Decrypt the message to get the original plaintext.

### P13-4

Atbash was a popular cipher among Biblical writers. In Atbash, “A” is encrypted as “Z”, “B” is encrypted as “Y”, and so on. Similarly, “Z” is encrypted as “A”, “Y” is encrypted as “B”, and so on. Suppose that the alphabet is divided into halves and the letters in the first half are encrypted as the letters in the second, and vice versa. Find the type of cipher and key. Encipher the plaintext “an exercise” using the Atbash cipher.

### P13-5

A substitution cipher does not have to be a character-to-character transformation. In a Polybius cipher, each letter in the plaintext is encrypted as two integers. The key is a 5 × 5 matrix of characters. The plaintext is the character in the matrix; the ciphertext is the two integers (each between 1 and 5) representing the row and column numbers. Encipher the message “An exercise” using the Polybius cipher with the following key:

|  | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | z | q | p | f | e |
| 2 | y | r | o | g | d |
| 3 | x | s | n | h | c |
| 4 | w | t | m | i / j | b |
| 5 | v | u | l | k | a |

![P13-5 data table](figures/p13-5-data-table.png)

### P13-6

Alice can use only the additive cipher on her computer to send a message to a friend. She thinks that the message is more secure if she encrypts the message two times, each time with a different key. Is she right? Defend your answer.

### P13-7

One of the attacks an intruder can apply to a simple cipher like an additive cipher is called the ciphertext attack. In this type of attack, the intruder intercepts the cipher and tries to find the key and eventually the plaintext. One of the methods used in a ciphertext attack is called the brute-force approach, in which the intruder tries several keys and decrypts the message until the message makes sense. Assume the intruder has intercepted the ciphertext “UVACLYZLJBYL”. Try to decrypt the message by using keys from 1 until a plaintext appears that makes sense.

### P13-8

Another method used in a ciphertext attack (see problem P13-7) is called the statistical approach, in which the intruder intercepts a long ciphertext and tries to analyze the statistics of the characters in the ciphertext. A simple cipher like the additive cipher does not change the statistics of the characters because encryption is one-to-one. Assume the intruder has intercepted the following ciphertext and the most common character in an English plaintext is the character “e”. Use this knowledge to find the key of the cipher and decrypt the ciphertext.

```text
XLILSYWIMWRSAJSVWEPIJSVJSYVQMPPMSRHSPPEVWMXMWASVXLQSVILYVVCF
IJSVIXLIWIPPIVVIGIMZIWQSVISJJIVW
```

### P13-9

In a transposition cipher, the encryption and decryption keys are often represented as two one-dimensional tables (arrays) and the cipher is represented as a piece of software (a program).

- **a.** Show the array for the encryption key in Figure 13.6. Hint: The value of each element can show the input-column number; the index can show the output-column number.
- **b.** Show the array for the decryption key in Figure 13.6.
- **c.** Explain, given the encryption key, how we can find the decryption key.

![Figure 13.6](figures/figure-13.6.png)

### P13-10

The circular shift operation is one of the components of the modern block cipher.

- **a.** Show the result of a 3-bit circular left shift on the word (10011011)<sub>2</sub>.
- **b.** Show the result of a 3-bit circular right shift on the result of part a.
- **c.** Compare the result of part b with the original word in part a to show that shift-right and shift-left operations are inverses of each other.

### P13-11

The swap operation is one of the components of the modern block cipher.

- **a.** Swap the word (10011011)<sub>2</sub>.
- **b.** Swap the word resulting from part a.
- **c.** Compare the results of part a and part b to show that swapping is a self-invertible operation.

### P13-12

A very common operation in block ciphers is the XOR operation. Find the result of the following operations. Interpret the results.

- **a.** (01001101) ⊕ (01001101)
- **b.** (01001101) ⊕ (00000000)

### P13-13

Assume you want to write a program to simulate the permutation boxes in Figure 13.8.

- **a.** Show how you represent each box as a table.
- **b.** Show the inversion of each box as a table.

![Figure 13.8](figures/figure-13.8.png)

### P13-14

Assume we have a keyless substitution box (S-box) with three inputs (x<sub>1</sub>, x<sub>2</sub>, and x<sub>3</sub>) and two outputs (y<sub>1</sub> and y<sub>2</sub>). The relation between the inputs and outputs is defined as follows (⊕ means XOR):

y<sub>1</sub> = x<sub>1</sub> ⊕ x<sub>2</sub> ⊕ x<sub>3</sub>  
y<sub>2</sub> = x<sub>1</sub>

What is the output if the input is (110)? What is the output if the input is (001)?

### P13-15

Each round in a block cipher should be invertible to make the whole block invertible. Modern block ciphers use two approaches to achieve this. In the first approach, each component is invertible; in the second approach some components are not invertible but the whole round is invertible using what is called a Feistel cipher. This approach is used in DES, as described in the text. The trick in the Feistel cipher is to use the XOR operation as one of the components. To see the point, assume that a round is made up of a noninvertible component, NI, and an XOR operation, as shown in Figure 13.63. Prove that the whole round is invertible, which means that the plaintext can be recovered from the ciphertext. Hint: Use XOR properties (x ⊕ x = 0 and x ⊕ 0 = x).

> **Source note.** In the PDF, Figure 13.63 is captioned “Problem P31-15”.

![Figure 13.63](figures/figure-13.63.png)

### P13-16

In Figure 13.9, we have a swapper in each round. What is the use of this swapper?

![Figure 13.9](figures/figure-13.9.png)

### P13-17

Host A and host B use IPSec in the transport mode. Can we say that the two hosts need to create a virtual connection-oriented service between them? Explain.

### P13-18

When we talk about authentication in IPSec, do we mean message authentication or entity authentication? Explain.

### P13-19

If Alice and Bob are continuously sending messages to each other, can they create a security association once and use it for every packet exchanged? Explain.

### P13-20

Can we use SSL with UDP? Explain.

### P13-21

Why is there no need for a Security Association with SSL?

### P13-22

Compare and contrast PGP and S/MIME. What are the advantages and disadvantages of each?

### P13-23

Should the handshaking in SSL occur before or after the three-way handshaking in TCP? Can they be combined? Explain.

### P13-24

We defined two security services for e-mail (PGP and S/MIME). Explain why e-mail applications cannot use the services of SSL/TLS and need to use either PGP or S/MIME.

### P13-25

Assume Alice needs to send an e-mail to Bob. Explain how the integrity of the e-mail is achieved using PGP.

### P13-26

Assume Alice needs to send an e-mail to Bob. Explain how the confidentiality of the e-mail is achieved using PGP.

### P13-27

Assume Alice needs to send an e-mail to Bob. Explain how the integrity of the e-mail is achieved using S/MIME.

### P13-28

Assume Alice needs to send an e-mail to Bob. Explain how the authentication of the e-mail is achieved using S/MIME.

### P13-29

Assume Alice needs to send an e-mail to Bob. Explain how the confidentiality of the e-mail is achieved using S/MIME.

### P13-30

When we talk about authentication in SSL, do we mean message authentication or entity authentication? Explain.

### P13-31

When we talk about authentication in PGP (or S/MIME), do we mean message authentication or entity authentication? Explain.

### P13-32

If cryptography algorithms in PGP or S/MIME cannot be negotiated, how can the receiver of the e-mail determine which algorithm has been used by the sender?
