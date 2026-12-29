Chapter 13
PRACTICE SET
Answers to Questions
Q13-1.	Only snooping is a threat to confidentiality. Masquerading and repudiation are threats to integrity.
Q13-3.	Only denial of service is a threat to availability. Repudiation and modification are threats to integrity.
Q13-5.	This is an example of steganography because the letter is covered by the seal.
Q13-7. 	This is an example of steganography because the message is hidden inside the essay.
Q13-9. 	This is an example of symmetric-key cryptography because the same key is used both for encryption and decryption. In asymmetric-key cryptography, a public key should be used for encryption and a private key for decryption.
Q13-11. 	This is a monoalphabetic substitution cipher because changing depends on what the character is, not on the position of the character.
Q13-13.	The key in this case needs to be between 0 and 25 (although there is no cipher if the key is 0). on average Eve needs to test 26 /2 = 13 keys to break the code.
Q13-15.	For the additive cipher, we use only one key. For the monoalphabetic cipher, we use 26 keys. For the autokey cipher, we use 1000 keys.
Q13-17. 	This is a straight permutation because the number of inputs and the number of outputs are the same.
Q13-19. 	The inverse of a swap operation is another swap operation. In other words, the swap operation is self-invertible. The inverse of a shift right operation is a shift left operation using the same number of bits to be shifted. The inverse of a combine operation is a split operation.
Q13-21. 	Half of the input in DES is only 32 bits. The key is applied only to this 32-bit section. The two inputs to an XOR should be of the same size. Since the key is 48 bits, we need to expand the 32-bit section to a 48-bit section using an expansion P-box. Making the key for each round smaller jeopardizes the security of DES.
Q13-23. The one-time pad is an ideal, but a theoretical, cipher; it cannot be implemented easily because it requires that the sender and receiver have a secure channel to exchange the key stream. However, it is controversial; if there is a secure channel, the main message, in plaintext, can be sent through that channel.
Q13-25. To be safe, the keys used in asymmetric-key cryptography should be very large. This makes the calculation very long if the message is also long. Compare the short key of DES (56 bits) with the long key of RSA (500 to 1000 bits).
Q13-27. 	If e = 1, there is no encryption: C  P1  P. If Eve intercepts the ciphertext, she has the plaintext.
Q13-29. 	Message authentication and entity authentication both authenticate the sender for the receiver. As their names indicate, however, message authentication authenticates the sender for a particular message, while entity authentication authenticates the sender for the entire session in which several messages can be sent. If the sender is sending only a single message, message authentication has the same effect as entity authentication; if a sender is sending several messages, one entity authentication authenticates the sender for all messages.
Q13-31. 	The first choice is actually very inefficient and not practical because Alice needs to have a shared secret key between herself and each of the recipients. She also needs to create fifty separate MACs, one for each secret key. Alice can use digital signature and sign only one message with her own private key. She then sends a copy of the message to each recipient. Each recipient needs to use Alice’s public key to verify the message.
Q13-33. 	Alice needs 101 keys. She needs her own private key to sign the document. She needs 100 public keys of the recipients to encrypt the signed document.
Q13-35. 	A key distribution center (KDC) is designed to solve the problem of using secret keys. The center creates a secret key between the center and each member. If two members need to communicate with each other, the center establishes a session secret key between the two. The session key is temporary and used only once.
Q13-37. 	IPSec needs a set of security parameters before it can be operative. In IPSec, the establishment of the security parameters is done via a mechanism called security association (SA).
Q13-39.	The two protocols defined by IPSec for exchanging datagrams are Authentication Header (AH) and Encapsulating Security Payload (ESP).
Q13-41. 	The Encapsulating Security Payload (ESP) protocol adds an ESP header, ESP trailer, and the digest. The ESP header contains the security parameter index and the sequence number fields. The ESP trailer contains the padding, the padding length, and the next header fields. Note that the digest is a field separate from the header or trailer.
Q13-43. 	The two dominant protocols for providing security at the transport layer are the Secure Sockets Layer (SSL) Protocol and the Transport Layer Security (TLS) Protocol. The latter is actually an IETF version of the former.
Q13-45. 	A session between two systems is an association that can last for a long time; a connection can be established and broken several times during a session. Some of the security parameters are created during the session establishment and are in effect until the session is terminated. Some of the security parameters must be recreated (or occasionally resumed) for each connection.
Q13-47. 	One of the protocols designed to provide security for email is Pretty Good Privacy (PGP). PGP is designed to create authenticated and confidential e-mails.
Q13-49. 	The Handshake Protocol establishes a cipher set and provides keys and security parameters. It also authenticates the server to the client and the client to the server, if needed.
Q13-51. 	A firewall is a security mechanism that stands between the global Internet and a network. A firewall selectively filters packets.
Q13-53. 	A VPN is a virtual network that uses VPN technology. The technology allows an organization to use the global Internet yet safely maintain private internal communication.
Answers to Problems
P13-1.
a.	This is snooping (an attack to confidentiality). Although the contents of the test are not confidential on the day of the test, they are confidential before the test day.
b.	This is modification (an attack to integrity). The value of the check is changed (from $10 to $100).
c.	This is denial of service (an attack to availability). Sending so many e-mails may crash the server and the service may be interrupted.
P3-3.
a.	The ciphertext is NBCMCMUHYRYLWCMY as shown below:
		 [image] 

		 [image] 
b.	We can retrieve the plaintext by subtracting 20 from each ciphertext character using modulo 26 arithmetic as shown below:
	 [image] 
P13-5.	The plaintext and ciphertext are shown below, ignoring the space:
	 [image] 
P13-7.	We apply the key = 1, 2, 3, 4, 5, 6, and 7 to find the plaintext.
	 [image] 
P13-9. 	The content of each element represents the input column number; the index represents the output column number.
a.	The encryption key can be represented as shown below.
	 [image] 
b.	The decryption key can be represented as shown below. Note that the indexes are sorted.
	 [image] 
c.	We can first exchange the content and index and then sort the array according to the index. For example, to get the decryption key from the encryption key in part a, we can first swap the contents and the index and then sort it according to the index.
		 [image] 
P13-11.	
a.	Swap of (10011011) is (10111001).
b.	Swap of (10111001) is (10011011).
c.	The original word in part a and the result of part b are the same, which shows that swapping is a self-invertible operation.
P13-13. 	As we said about the keys for the transposition cipher, permutation boxes (Pboxes) can be represented by a table in which the contents of each element shows the input number and the index show the output number.
a.	A straight permutation box of n  n size is a table of n entries in which each entry is unique. A compression permutation of n  m size is a table of m entries in which the blocked inputs are not shown. An expansion permutation of n  m size is a table of n entries in which some of the entries are repeated. The following shows the three tables for permutation boxes in Figure 10.8 in the text. We have not shown the indexes.
	 [image] 
b.	The compression and expansion boxes have no inversions because the number of inputs and outputs is not equal. Only the straight boxes can be inverted. We first need to swap the contents and the indexes and then sort the result according to the index. The following shows the inversion of a straight permutation box used in the decryption.
	 [image] 
P13-15. 	We need to show that P2 = P1 although NI is not invertible. In other words, we need to show that the component NI is eliminated in the decryption process.
	 [image] 
P13-17. 	When IPSec is used in the transport mode, two parties need to first create cryptographic secrets between themselves before exchanging secure data. This cannot be done using the connectionless service provided by IP. The two parties need to create a virtual connection-oriented service between themselves over the services provided by IP. This is done using the Security Association (SA) described in the text.
P13-19. 	Although it is possible to create an SA permanently, it is strongly discouraged because of the leak of security parameters. With the passage of time, Eve may find the secrets between Alice and Bob and misuse them.
P13-21. 	An SA provides two services for IPSec: it creates a virtual connection and establishes security parameters between the two parties. The first service is not needed in the case of SSL because SSL runs over TCP, which is a connection-oriented protocol. The second service of SA is provided by the handshake protocol in SSL.
P13-23. 	The handshake protocol in SSL should start its function after the three-way handshaking in TCP because the handshaking protocol in SSL does not create a connection; it uses the connection established by TCP to exchange security parameters.
P13-25. 	Alice creates a message digest and signs it with her private key. She then  sends the message and the signed digest.
P13-27. 	Alice creates a message digest from the content. Alice then sends the digest, the hash algorithm, and the content. The whole is referred to as digestedData object.
P13-29. 	Alice uses an envelopedData. She creates a random number as the session  key. She then encrypts the session key with Bob’s public key. The message is encrypted with the session key.
P13-31.	In e-mail communication, there is no virtual connection between the two parties. Each e-mail is a unidirectional communication between the sender and receiver. This means that there cannot be entity authentication in PGP or in S/ MIME. When we talk about authentication in PGP or S/MIME, we mean message authentication.