Chapter 3
PRACTICE SET
Answers to Questions
Q3-1.	Communication at the network layer is host-to-host; communication at the data-link layer is node-to-node.
Q3-3. 	In variable-size framing, flags are needed to separate a frame from the previous one and the next one.
Q3-5. 	In a single-bit error only one bit of a data unit is corrupted; in a burst error more than one bit is corrupted (not necessarily contiguous).
Q3-7.	In this case, k = 20, r = 5, and n = 20. Five redundant bits are added to the dataword to create the corresponding codeword.
Q3-9.	The minimum Hamming distance is the smallest Hamming distance between all possible pairs in a set of words.
Q3-11. 	We have n = 2r − 1 = 7 and k = n − 3 = 7 − 3 = 4. A dataword has four bits and a codeword has seven bits. Note that the minimum distance between the two valid codewords is 3.
Q3-13.
a. 	The generator has three bits (more than required). Both the rightmost bit and leftmost bits are 1s; it can detect all single-bit errors.
b. 	This cannot be used as a generator: the rightmost bit is 0.
c. 	This cannot be used as a generator; it has only one bit.
Q3-15. 	In this case r  7  1  6.
a. 	The length of the error is L = 5, which means L  r. All burst errors of this size will be detected.
b. 	The length of the error is L = 7, which means L  r  1. This CRC will detect all burst errors of this size with the probability 1  (0.5)5  0.9688. Almost 312 out of 10,000 errors of this length may be passed undetected.
c. 	The length of the error is L = 10, which means L  r. This CRC will detect all burst errors of this size with the probability 1  (0.5)6  0.9844. Almost 156 out of 10,000 errors of this length may be passed undetected. Although the length of the burst error is increased, the probability of errors being passed undetected is decreased.
Q3-17. 	The value of a checksum can be all 0s (in binary). This happens when the  value of the sum (after wrapping) becomes all 1s (in binary).
Q3-19. 	The answer is CSM/CD.
a. 	CSMA/CD is a random-access protocol.
b. 	Polling is a controlled-access protocol.
c. 	TDMA is a channelization protocol.
Q3-21.	In a pure Aloha, the throughput at G = 1/2 is 18.4% (maximum value).
a. 	When G = 1, the throughput is decreased to 13.5%.
b. 	When G = 1/4, the throughput is decreased to 15.2%.
Q3-23.	The sender needs to detect the collision before the last bit of the frame is sent out. If the collision occurs near the destination, it takes 2 × 3 = 6 s for the collision news to reach the sender. The sender has already sent out the whole frame; it is not listening for a collision anymore.
Q3-25. 	In random access methods, there is no control over medium access. Each station can transmit when it desires. This liberty may create collisions. In channelization methods, the medium is divided into channels and each station has its own channel.
Answers to Problems
P3-1.	Each escape or flag byte must be pre-stuffed with an escape byte. The following shows the result. The red bytes show the added ones.
	 [image] 
P3-3. 	We have (vulnerable bits) = (data rate) × (burst duration). The last example shows how a noise of small duration can affect a large number of bits if the data rate is high.
a. 	vulnerable bits 	=	(1500) × (2 × 10−3) 		= 3 bits
b. 	vulnerable bits 	=	(12 × 103) × (2 × 10−3) 	= 24 bits
c. 	vulnerable bits 	=	(100 × 103) × (2 × 10−3) 	= 200 bits
d. 	vulnerable bits 	=	(100 × 103) × (2 × 10−3) 	= 200,000 bits
	P3-5.	The exclusive-OR of the second and the third codewords (01011)  (10111) is 11100, which is not in the code. The code is not linear.
P3-7.
a. 	If we rotate 0101100 one bit, the result is 0010110, which is in the code.
b. 	The XORing of the two codewords (0010110)  (1111111) = 1101001, which is in the code.
P3-9. 	We need to add all bits modulo-2 (XORing). However, it is simpler to count the number of 1s and make them even by adding a 0 or a 1. We have shown the parity bit in the codeword in color and separated for emphasis.
	 [image] 
P3-11.	In both pure and slotted Aloha networks, the average number of frames created during a frame transmission time (Tfr) is G.
a. 	For a pure Aloha network, the vulnerable time is (2  Tfr), which means that   2G.
		p [x]  (e  x) / (x!)  (e2G  (2G)x) / (x!)
b. 	For a slotted Aloha network, the vulnerable time is (Tfr), which means that   G.
			p [x]  (e  x) / (x!)  (eG  (G)x) / (x!)
P3-13.	The throughput for each network is S = G × P[success for a frame].
a.	For a pure Aloha network, P[success for a frame] = e−2G.
		S = G × P[success for a frame] = Ge−2G
b. 	For a pure Aloha network, P[success for a frame] = e−G.
		S = G × P[success for a frame] = Ge−G
P3-15.	We can find the probability for each network type separately:
a.	In a pure Aloha network, a station can send a frame successfully if no other station has a frame to send during two frame transmission times (vulnerable time). The probability that a station has no frame to send is (1 − p). The probability that none of the N − 1 stations have a frame to send is definitely (1 − p)N−1. The probability that none of the N − 1 stations have a frame to send during a vulnerable time is (1 − p)2(N −1). The probability of success for a station is then 
		P[success for a particular station] = p (1 − p)2(N−1)
b.	In a slotted Aloha network, a station can send a frame successfully if no other station has a frame to send during one frame transmission time (vulnerable time).
		P[success for a particular station] = p (1 − p)(N−1)
P3-17. 	To find the value of p that maximizes the throughput, we need to find the derivative of S with respect to p, dS/dp, and set the derivative to zero. Note that for large N, we can say N  1  N.
	a.	The following shows that, in a pure Aloha network, for a maximum throughput p  1/(2N) and the value of the maximum throughput for a large N is Smax  e1/ 2, as we found using the Poisson distribution:		 [image] 
b.	The following shows that, in a slotted Aloha network, for a maximum throughput p  1/N and the value of the maximum throughput for a large N is Smax  e1, as we found using the Poisson distribution:
		 [image] 
P3-19. 	We first find the probability of success for each station in any slot (PSA, PSB, and PSC). A station is successful in sending a frame in any slot if it has a frame to send and the other stations do not.
	 [image] 
	We then find the probability of failure for each station in any slot (PFA, PFB, and PFC).
	 [image] 
a. 	Probability of success for any frame in any slot is the sum of probabilities of success.
		 [image] 
b. 	Probability of success for the first time in the second slot is the product of failure in the first and success in the second.
		 [image] 
c. 	Probability of success for the first time in the third slot is the product of failure in two slots and success in the third.
		 [image] 
P3-21.	The data rate (R) defines how many bits are generated in one second and the propagation speed (V) defines how many meters each bit is moving per second. Therefore, the number of bits in each meter nb/m= R / V. In this case,
	 [image] 
P3-23. 	Let Lm be the length of the medium in meters, V the propagation speed, R the data rate, and nb/m the number of bits that can fit in each meter of the medium (defined in the previous problems). We can then proceed as follows:
			 [image] 
P3-25.	The propagation delay for this network is Tp = (2000 m) /(2 × 108 m/s) = 10 s. The first bit of station A’s frame reaches station B at (t1 + 10 s). 
a. 	Station B has not received the first bit of A’s frame at (t1 + 10 s). It senses the medium and finds it free. It starts sending its frame, which results in a collision.
b. 	At time (t1 + 11 s), station B has already received the first bit of station A’s frame. It knows that the medium is busy and refrains from sending.
P3-27.	The first bit of each frame needs at least 25 s to reach its destination.
a. 	The frames collide because 2 s before the first bit of A’s frame reaches the destination, station B starts sending its frame. The collision of the first bit occurs at t = 24 s.
b. 	The collision news reaches station A at time t = 24 s + 24 s = 48 s. Station A has finished transmission at t = 0 + 40 = 40 s, which means that the collision news reaches station A 8 s after the whole frame is sent and station A has stopped listening to the channel for collision. Station A cannot detect the collision because Tfr < 2 × Tp.
c. 	The collision news reaches station B at time t = 24 + 1 = 25 s, just two s after it has started sending its frame. Station B can detect the collision.
P3-29. 	The maximum efficiency in a pure Aloha network is 0.184.
	 [image] 