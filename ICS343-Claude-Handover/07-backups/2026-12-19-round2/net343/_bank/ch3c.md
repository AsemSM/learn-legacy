# ch3c: 111 bank questions (Practice MCQs, Ch. 3 part 2). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

1. When is a multiple-access protocol needed?
  *a) When several stations share one common (broadcast) link
   b) When two nodes use a dedicated dial-up line
   c) When a router forwards packets between networks
   d) When a host resolves a domain name
   why: A multiple-access protocol decides who may use a shared medium and when. A dedicated link has only two users and needs no access control.

2. The figure shows the taxonomy of multiple-access protocols. Which protocol belongs in the box marked “?”  [FIGURE?]
  *a) Polling
   b) CSMA
   c) Slotted ALOHA
   d) Frequency hopping
   why: Controlled access has three members: reservation, polling and token passing. CSMA and ALOHA are random access.

3. Which of the following is a random-access protocol? (Q3-19)
   a) Polling
   b) TDMA
   c) Token passing
  *d) CSMA/CD
   why: Random access = ALOHA, CSMA, CSMA/CD, CSMA/CA. Polling and token passing are controlled access; TDMA is channelization.

4. Which of the following is a channelization protocol?
   a) CSMA/CA
   b) Reservation
  *c) TDMA
   d) Pure ALOHA
   why: Channelization divides the link by frequency, time or code: FDMA, TDMA, CDMA.

5. Why is collision an issue in random-access protocols but not in controlled-access or channelization protocols? (Q3-25)
   a) Random-access protocols use larger frames
   b) Controlled-access protocols detect and repair every collision
  *c) In random access each station decides on its own when to send, so two may send at once
   d) Channelization protocols send only one bit at a time
   why: In controlled access only the authorized station sends; in channelization each station has its own band, slot or code. Random access has no such coordination.

6. Random-access methods are also called contention methods. What does “contention” mean here?
  *a) Stations compete with one another for the medium
   b) A primary station schedules every transmission
   c) Each station owns a fixed time slot
   d) Stations pass a token around a ring
   why: No station is superior and none is given permission; each one competes (contends) for the medium.

7. The figure shows frames sent in a pure ALOHA network. Even a 1-bit overlap destroys both frames. How many frames reach their destination?  [FIGURE?]
   a) 1
   b) 3
  *c) 2
   d) 4
   why: Frames starting at 0.2 and 0.8 ms overlap, as do 2.7 and 3.3 ms, and 4.9 and 5.4 ms. Only the frames starting at 7.0 ms and 9.2 ms have no other frame within 1 ms, so 2 survive.

8. The figure shows a slotted ALOHA network. In which slots is a frame sent successfully?  [FIGURE?]
   a) Slots 1 and 4
   b) Slots 2 and 6
   c) Slots 3, 5 and 6
  *d) Slots 3 and 5
   why: A slot succeeds when exactly one station uses it. Slots 1, 4 and 6 each have two frames (collision); slot 2 is empty; slots 3 and 5 have one frame each.

9. Stations in a pure ALOHA network send 1000-bit frames at 1 Mbps. What is the vulnerable time? (Q3-20)
   a) 1 ms
  *b) 2 ms
   c) 0.5 ms
   d) 4 ms
   why: Tfr = 1000 / 10⁶ = 1 ms. Pure ALOHA vulnerable time = 2 × Tfr = 2 ms.

10. Stations in a slotted ALOHA network send 1000-bit frames at 1 Mbps. What is the vulnerable time?
  *a) 1 ms
   b) 2 ms
   c) 0.5 ms
   d) 0 ms
   why: Tfr = 1 ms. Slotted ALOHA vulnerable time = Tfr = 1 ms (half of pure ALOHA).

11. A pure ALOHA network sends 200-bit frames on a 200-kbps channel. What must be true for a frame to be collision-free?
   a) No other station starts during its 1-ms transmission only
   b) No other station starts within 2 ms after it ends
   c) Every station must wait for an acknowledgment first
  *d) No other station starts in the 1 ms before it starts or during its 1-ms transmission
   why: Tfr = 200 / 200,000 = 1 ms. A frame started up to 1 ms earlier would still be on the air, so the vulnerable time is 2 ms: 1 ms before and 1 ms during.

12. In pure ALOHA, a frame starts at time t. During which interval can another frame collide with it?
  *a) From t − Tfr to t + Tfr
   b) From t to t + Tfr
   c) From t − Tfr to t
   d) From t + Tfr to t + 2Tfr
   why: A frame that starts after t − Tfr overlaps our start; one that starts before t + Tfr overlaps our end. The window is 2 × Tfr wide.

13. Which pair gives the throughput formulas of pure and slotted ALOHA?
   a) Pure: S = G·e⁻ᴳ; slotted: S = G·e⁻²ᴳ
  *b) Pure: S = G·e⁻²ᴳ; slotted: S = G·e⁻ᴳ
   c) Pure: S = e⁻²ᴳ; slotted: S = e⁻ᴳ
   d) Pure: S = 2G·e⁻ᴳ; slotted: S = G·e⁻ᴳ
   why: S = G × P(no other frame in the vulnerable time). Pure ALOHA's vulnerable time is 2Tfr, giving e⁻²ᴳ; slotted ALOHA's is Tfr, giving e⁻ᴳ.

14. What is the maximum throughput of pure ALOHA, and at what load?
   a) 0.368 at G = 1
  *b) 0.184 at G = 1/2
   c) 0.184 at G = 1
   d) 0.368 at G = 1/2
   why: S = G·e⁻²ᴳ peaks at G = 1/2: S = 0.5 × e⁻¹ = 1/(2e) ≈ 0.184.

15. What is the maximum throughput of slotted ALOHA, and at what load?
  *a) 0.368 at G = 1
   b) 0.184 at G = 1/2
   c) 0.368 at G = 1/2
   d) 0.5 at G = 1
   why: S = G·e⁻ᴳ peaks at G = 1: S = e⁻¹ ≈ 0.368.

16. A pure ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 1000 frames per second. About how many frames survive each second?
   a) 92
   b) 184
   c) 368
  *d) 135
   why: Tfr = 1 ms, so there are 1000 frame times per second and G = 1. S = 1 × e⁻² = 0.135 successful frames per frame time → 0.135 × 1000 = 135 frames per second.

17. A pure ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 500 frames per second. About how many frames survive each second?
   a) 92
  *b) 184
   c) 135
   d) 368
   why: Tfr = 1 ms → 1000 frame times per second, G = 0.5. S = 0.5 × e⁻¹ = 0.184 successes per frame time → 184 per second. Check: each frame survives with probability e⁻²ᴳ = 0.368, and 500 × 0.368 = 184. (The textbook's 92 = 500 × 0.184 is wrong: it multiplies by G twice.)

18. A pure ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 250 frames per second. About how many frames survive each second?
  *a) 152
   b) 38
   c) 61
   d) 195
   why: G = 0.25. S = 0.25 × e⁻⁰·⁵ = 0.152 per frame time × 1000 frame times per second = 152. Check: 250 × e⁻⁰·⁵ = 152. (The textbook's 38 = 250 × 0.152 is wrong.)

19. A pure ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 250 frames per second. What is the throughput S?
   a) 0.135
  *b) 0.152
   c) 0.184
   d) 0.195
   why: Tfr = 1 ms and 250 frames per second = 0.25 frame per ms, so G = 0.25. S = 0.25 × e⁻⁰·⁵ = 0.152.

20. A student solves “pure ALOHA, 200-bit frames, 200 kbps, 500 frames per second” by computing 500 × 0.184 = 92 surviving frames per second. What is wrong?
   a) Nothing; 92 is the correct answer
   b) G should be 2, so S = 0.037 and about 18 frames survive
   c) Slotted ALOHA's formula must be used, giving 500 × 0.303 = 151
  *d) S is already successes per frame time, so the answer is 0.184 × 1000 = 184
   why: S counts successful frames per frame time (1 ms here). There are 1000 frame times per second, so 0.184 × 1000 = 184 words) Explanation frames per second. Multiplying by 500 uses the load twice. This is the error in the textbook's Example 3.10(b).

21. A slotted ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 1000 frames per second. About how many frames survive each second?
  *a) 368
   b) 135
   c) 184
   d) 500
   why: G = 1, S = e⁻¹ = 0.368 per frame time × 1000 frame times per second = 368. (The book's line "1000 × 0.0368" is a typo; its final answer 368 is right.)

22. A slotted ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 500 frames per second. About how many frames survive each second?
   a) 151
   b) 184
   c) 368
  *d) 303
   why: G = 0.5, S = 0.5 × e⁻⁰·⁵ = 0.303 per slot × 1000 slots per second = 303. Check: 500 × e⁻⁰·⁵ = 303. (The textbook's 151 = 500 × 0.303 is wrong.)

23. A slotted ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 250 frames per second. About how many frames survive each second?
   a) 49
  *b) 195
   c) 152
   d) 250
   why: G = 0.25, S = 0.25 × e⁻⁰·²⁵ = 0.195 per slot × 1000 slots per second = 195. Check: 250 × e⁻⁰·²⁵ = 195. (The textbook's 49 = 250 × 0.195 is wrong.)

24. A slotted ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 500 frames per second. What is the throughput S?
   a) 0.184
  *b) 0.303
   c) 0.368
   d) 0.152
   why: G = 500 frames/s × 1 ms = 0.5. S = 0.5 × e⁻⁰·⁵ = 0.303.

25. A slotted ALOHA network sends 200-bit frames on a 200-kbps channel, and the system produces 250 frames per second. What is the throughput S?
   a) 0.152
   b) 0.303
   c) 0.368
  *d) 0.195
   why: G = 0.25. S = 0.25 × e⁻⁰·²⁵ = 0.195.

26. A pure ALOHA network works at G = 1/2. What happens to the throughput if G rises to 1, and if it falls to 1/4? (Q3-21)
   a) It rises in both cases
   b) It rises, then falls
   c) It falls, then rises
  *d) It falls in both cases
   why: G = 1/2 is the peak of pure ALOHA (S = 0.184). At G = 1, S = 0.135 (more collisions); at G = 1/4, S = 0.152 (the channel is idle more). Both are lower.

27. A pure ALOHA network has a data rate of 10 Mbps. What is the maximum number of 1000-bit frames it can deliver successfully per second? (P3-24)
  *a) 1840
   b) 3680
   c) 10,000
   d) 184
   why: Tfr = 1000 / 10⁷ = 0.1 ms → 10,000 frame times per second. Maximum S = 0.184, so 0.184 × 10,000 = 1840.

28. A slotted ALOHA network has a data rate of 10 Mbps. What is the maximum number of 1000-bit frames it can deliver successfully per second?
   a) 1840
  *b) 3680
   c) 10,000
   d) 368
   why: 10,000 slots per second × maximum S = 0.368 → 3680 frames per second.

29. Moving from pure ALOHA to slotted ALOHA, the maximum throughput increases by about:
   a) 20%
   b) 50%
  *c) 100%
   d) 200%
   why: 0.368 / 0.184 = 2, so the maximum throughput doubles: a 100% increase.

30. Why does slotted ALOHA get a higher throughput than pure ALOHA?
  *a) Sending only at slot starts halves the vulnerable time
   b) It uses larger frames
   c) It reduces the propagation delay
   d) It removes all collisions
   why: Frames can now collide only if they start in the same slot, so the vulnerable time drops from 2Tfr to Tfr. Collisions still happen.

31. A pure ALOHA network has Tfr = 0.5 ms, and the stations together generate 2000 frames per second. Using the curve, about how many frames per second are delivered successfully?
  *a) 271
   b) 135
   c) 368
   d) 736
   why: G = 2000 × 0.0005 = 1, and the curve gives S = 0.135 per frame time. There are 1 / 0.5 ms = 2000 frame times per second, so 0.135 × 2000 = 270.

32. Which graph shows the throughput S of slotted ALOHA as a function of the load G?  [PICTURE OPTIONS]
   a) 
   b) 
  *c) 
   d) 
   why: (picture) peak 0.368 at G = 1 S = G·e⁻ᴳ rises, peaks at 0.368 when G = 1, then falls. The peak at 0.184 for G = 1/2 is pure ALOHA; the others have the wrong peak or no peak.

33. ALOHA stations are at most 600 km apart and signals travel at 3 × 10⁸ m/s. With TB = R × Tp, what backoff times are possible when K = 2?
   a) 0 or 2 ms
   b) 0, 1, 2 or 3 ms
  *c) 0, 2, 4 or 6 ms
   d) 2, 4, 6 or 8 ms
   why: Tp = 600,000 / 3 × 10⁸ = 2 ms. For K = 2, R is from 0 to 2² − 1 = 3, so TB = 0, 2, 4 or 6 ms.

34. In the same network (Tp = 2 ms, TB = R × Tp), what is the largest possible backoff time when K = 3?
   a) 6 ms
  *b) 14 ms
   c) 8 ms
   d) 16 ms
   why: R goes up to 2³ − 1 = 7, so TB(max) = 7 × 2 ms = 14 ms.

35. With Tp = 2 ms, K = 2 and TB = R × Tp, R is chosen uniformly from {0, 1, 2, 3}. What is the average backoff time?
   a) 1.5 ms
   b) 4 ms
   c) 6 ms
  *d) 3 ms
   why: Average R = (0 + 1 + 2 + 3) / 4 = 1.5, so the average TB = 1.5 × 2 ms = 3 ms.

36. A pure ALOHA station uses binary exponential backoff. How many different values of R are possible at K = 4?
   a) 4
  *b) 16
   c) 8
   d) 15
   why: R is from 0 to 2⁴ − 1 = 15, which is 16 values.

37. In pure ALOHA, how long is the time-out period that a station waits for an acknowledgment?
   a) Tp
  *b) 2 × Tp (the maximum round-trip propagation time)
   c) Tfr
   d) 2 × Tfr
   why: The frame needs up to Tp to reach the farthest station, and the ACK needs up to Tp to come back.

38. A pure ALOHA station waits a time-out of 2 × Tp and then a backoff TB = R × Tp, with Tp = 2 ms and R = 1. How long after the end of its frame does it resend?
   a) 2 ms
   b) 4 ms
   c) 8 ms
  *d) 6 ms
   why: Time-out = 2 × 2 = 4 ms, backoff = 1 × 2 = 2 ms, total = 6 ms.

39. A pure ALOHA frame arrives correctly, but its acknowledgment is lost. What does the sender do?
  *a) Resends the frame after the time-out and backoff
   b) Assumes success and sends nothing
   c) Asks the receiver for a new ACK
   d) Stops sending forever
   why: The sender cannot tell a lost ACK from a lost frame. No ACK within the time-out means it backs off and resends (the receiver gets a duplicate).

40. In ALOHA, Kmax is usually 15. What does this mean?
   a) At most 15 stations may share the channel
  *b) A station gives up after 15 failed attempts
   c) The backoff time is fixed at 15 ms
   d) R is always chosen from 0 to 15
   why: K counts the attempts. When K passes Kmax the station aborts and tries again later.

41. Three stations A, B and C share a slotted ALOHA network and send in a slot with probabilities 0.2, 0.3 and 0.4. What is the throughput of station B? (P3-13)
   a) 0.300
   b) 0.084
   c) 0.224
  *d) 0.144
   why: B succeeds when B sends and A and C do not: 0.3 × (1 − 0.2) × (1 − 0.4) = 0.3 × 0.8 × 0.6 = 0.144.

42. For the same three stations (pA = 0.2, pB = 0.3, pC = 0.4), what is the throughput of the whole network? (P3-13)
   a) 0.900
  *b) 0.452
   c) 0.224
   d) 0.024
   why: Add each station's success: A 0.2 × 0.7 × 0.6 = 0.084, B 0.144, C 0.4 × 0.8 × 0.7 = 0.224. Total = 0.452.

43. For the same three stations (pA = 0.2, pB = 0.3, pC = 0.4), what is the probability that station A sends successfully for the first time in the second slot? (P3-14)
  *a) 0.077
   b) 0.084
   c) 0.168
   d) 0.160
   why: A succeeds in a slot with p = 0.2 × 0.7 × 0.6 = 0.084. It must fail in slot 1 and succeed in slot 2: (1 − 0.084) × 0.084 = 0.077.

44. A slotted ALOHA network works at its maximum throughput (G = 1). What is the probability that a slot is empty? (P3-15)
   a) 0.184
   b) 0.500
  *c) 0.368
   d) 0.632
   why: With the Poisson model, P(0 frames in a slot) = e⁻ᴳ = e⁻¹ = 0.368. words) Explanation

45. In a pure ALOHA network with a very large number of stations (Poisson model), what is the probability that x frames are generated during the vulnerable time? (P3-11)
   a) e⁻ᴳ Gˣ / x!
   b) e⁻ᴳ (2G)ˣ / x!
  *c) e⁻²ᴳ (2G)ˣ / x!
   d) e⁻²ᴳ Gˣ / x!
   why: The vulnerable time is 2Tfr, so the average number of frames in it is 2G. Poisson: P(x) = e⁻λ λˣ / x! with λ = 2G.

46. A slotted ALOHA network has N stations, and each has a frame to send in a slot with probability p. What is the probability that a given station sends successfully? (P3-12)
   a) p(1 − p)²⁽ᴺ⁻¹⁾
  *b) p(1 − p)ᴺ⁻¹
   c) (1 − p)ᴺ
   d) Np(1 − p)
   why: The station sends (p) and each of the other N − 1 stations stays silent (1 − p each).

47. What is the main principle of CSMA?
   a) Transmit, then wait for an acknowledgment
   b) Wait for a token before sending
  *c) Sense the medium before transmitting
   d) Send only in an assigned slot
   why: CSMA = carrier sense multiple access: “listen before talk”.

48. Why can CSMA reduce collisions but not remove them?
   a) Because stations never listen while they send
   b) Because frames have different sizes
   c) Because the backoff time is too long
  *d) Because of propagation delay, a station may sense idle before another station's bits arrive
   why: A frame takes time to travel. During that time a distant station still senses an idle line and may start sending.

49. In the space–time diagram, B starts sending at t1. Why does C also start sending at t2?  [FIGURE?]
  *a) B's first bit has not reached C yet, so C senses the channel idle
   b) C has a higher priority than B
   c) C ignores the channel state in CSMA
   d) B's frame has already ended
   why: t2 comes before the point where B's first bit reaches C. At t2, C hears nothing, so it sends, and the two frames collide.

50. What is the vulnerable time of CSMA?
  *a) The propagation time Tp
   b) The frame transmission time Tfr
   c) 2 × Tfr
   d) Tfr + Tp
   why: Once the first bit has reached every station (after Tp), all of them sense busy. Collisions can only start within Tp.

51. A CSMA network has a frame transmission time of 8 ms and a propagation delay of 1 ms. What is the vulnerable time?
   a) 7 ms
  *b) 1 ms
   c) 8 ms
   d) 9 ms
   why: The CSMA vulnerable time is Tp = 1 ms; the frame length does not matter.

52. In a broadcast network, the propagation delay is 5 µs and the frame transmission time is 10 µs. How long after the first bit arrives does the last bit arrive? (Q3-22)
   a) 5 µs
   b) 15 µs
  *c) 10 µs
   d) 20 µs
   why: Every bit has the same 5-µs delay, so the last bit arrives Tfr = 10 µs after the first.

53. In the same network (Tp = 5 µs, Tfr = 10 µs), how long is the medium involved with the frame? (Q3-22)
   a) 5 µs
   b) 10 µs
  *c) 15 µs
   d) 20 µs
   why: From the first bit leaving (0) to the last bit arriving (Tfr + Tp): 10 + 5 = 15 µs.

54. A signal travels 200 m in a medium with propagation speed 2 × 10⁸ m/s. What is the propagation time?
   a) 1 ns
  *b) 1 µs
   c) 10 µs
   d) 0.1 ms
   why: Tp = distance / speed = 200 / (2 × 10⁸) = 10⁻⁶ s = 1 µs.

55. A 100-byte frame is sent on a 1-Mbps channel. What is the transmission time?
  *a) 0.8 ms
   b) 0.1 ms
   c) 1 ms
   d) 8 ms
   why: Tfr = 800 bits / 10⁶ bit/s = 0.8 ms. (Do not forget 1 byte = 8 bits.)

56. The data rate is 100 Mbps and the propagation speed is 2 × 10⁸ m/s. How many bits fit in 1 meter of the medium? (P3-16)
  *a) 0.5 bit
   b) 2 bits
   c) 5 bits
   d) 50 bits
   why: One bit lasts 10⁻⁸ s and travels 2 × 10⁸ × 10⁻⁸ = 2 m. So 1 m holds 1/2 bit.

57. The data rate is 100 Mbps, the link is 200 m long and the propagation speed is 2 × 10⁸ m/s. What is the bit length of the medium? (P3-17)
   a) 50 bits
   b) 200 bits
  *c) 100 bits
   d) 1000 bits
   why: Tp = 200 / 2 × 10⁸ = 1 µs. Bits on the line = 10⁸ × 10⁻⁶ = 100 bits (= 200 m × 0.5 bit/m).

58. The bit length of a medium is 100 bits and the frame length is 1000 bits. What is the parameter a = Tp / Tfr? (P3-18)
   a) 10
   b) 0.01
  *c) 0.1
   d) 1
   why: Tp and Tfr are both proportional to their bit counts at the same rate: a = 100 / 1000 = 0.1.

59. In the 1-persistent method, what does a station do after it finds the line idle?
  *a) Sends its frame immediately
   b) Waits a random time, then senses again
   c) Sends with probability p
   d) Waits for one time slot, then sends
   why: 1-persistent: sense continuously and send with probability 1 as soon as the line is idle.

60. In the nonpersistent method, what does a station do if it finds the line busy?
   a) Keeps sensing and sends as soon as it is idle
  *b) Waits a random time, then senses the line again
   c) Sends anyway with probability p
   d) Sends a jamming signal
   why: Nonpersistent stations do not keep sensing; the random wait spreads them out and lowers collisions.

61. Which persistence method has the highest chance of collision?
   a) Nonpersistent
   b) p-persistent with p = 0.1
  *c) 1-persistent
   d) p-persistent with p = 0.3
   why: With 1-persistent, every waiting station sends the moment the line goes idle, so two waiting stations almost surely collide.

62. A p-persistent station with p = 0.3 finds the line idle. What is the probability that it defers to the next slot?
   a) 0.3
  *b) 0.7
   c) 0.09
   d) 1.0
   why: It sends with probability p = 0.3 and waits for the next slot with probability q = 1 − p = 0.7.

63. When is the p-persistent method used?
  *a) When the channel has time slots at least as long as the maximum propagation time
   b) Only on point-to-point links
   c) When stations cannot sense the channel
   d) Only in token-passing rings
   why: p-persistent works slot by slot; each slot must be ≥ Tp so a station's decision is heard by all before the next slot.

64. A p-persistent station defers to the next slot and then finds the line busy. What does it do?
   a) Sends at once with probability 1
   b) Waits for the line to be idle and sends with probability 1
   c) Drops the frame
  *d) Acts as though a collision occurred and uses the backoff procedure
   why: The textbook's rule: if the line is busy at the next slot, act as though a collision has occurred and use the backoff procedure.

65. Which persistence method was used by traditional 10-Mbps Ethernet?
   a) Nonpersistent
   b) p-persistent
  *c) 1-persistent
   d) Token passing
   why: Standard Ethernet uses 1-persistent CSMA/CD.

66. Which persistence method does the flow diagram show?  [FIGURE?]
   a) 1-persistent
   b) p-persistent
  *c) Nonpersistent
   d) Pure ALOHA
   why: If the channel is busy, the station waits a random time and then senses again; if idle, it sends at once. That is nonpersistent (1-persistent would keep sensing).

67. Which method can reach a throughput of up to about 90% when G is between 3 and 8?
   a) 1-persistent CSMA/CD
  *b) Nonpersistent CSMA/CD
   c) Slotted ALOHA
   d) Pure ALOHA
   why: The textbook: 1-persistent CSMA/CD peaks at about 50% (G = 1); nonpersistent reaches about 90% for G from 3 to 8. ALOHA peaks at 36.8% or less.

68. A node uses CSMA without collision detection. Two nodes start sending at the same time. When does the sending node learn of the collision from the CSMA procedure itself?
   a) Immediately
  *b) Never; plain CSMA does not detect collisions
   c) After one propagation delay
   d) After one frame time
   why: Plain CSMA only senses before sending. The collision is found only later, by a missing acknowledgment, not by CSMA.

69. A CSMA/CD network runs at 10 Mbps, and the maximum propagation time is 25.6 µs. What is the minimum frame size?
   a) 256 bits (32 bytes)
   b) 1024 bits (128 bytes)
   c) 51.2 bits
  *d) 512 bits (64 bytes)
   why: Tfr ≥ 2 × Tp = 51.2 µs. Bits = 10⁷ × 51.2 × 10⁻⁶ = 512 bits = 64 bytes. words) Explanation

70. In a CSMA/CD network, Tp = 3 µs and Tfr = 5 µs. Can every collision be detected? (Q3- 23)
   a) Yes, because Tfr is larger than Tp
  *b) No, because Tfr must be at least 2 × Tp = 6 µs
   c) Yes, because the jamming signal covers the gap
   d) No, because Tfr must be at least 4 × Tp
   why: In the worst case the collision news needs 2 × Tp = 6 µs to return. The sender stops after 5 µs, so it may miss it.

71. In a 10-Mbps bus CSMA/CD network, a collision occurs 20 µs after the first bit leaves the sender. What is the minimum frame length that lets the sender detect it? (P3-19)
   a) 200 bits
   b) 20 bits
   c) 800 bits
  *d) 400 bits
   why: The collision signal needs up to another 20 µs to come back, so the sender must still be sending at 40 µs: 10⁷ × 40 × 10⁻⁶ = 400 bits.

72. Stations A and B are 2000 m apart on a CSMA/CD bus (2 × 10⁸ m/s). A starts at t1. Can B start at t1 + 8 µs? (P3-20)
   a) No; the channel is already busy at B
   b) Yes; no collision happens
  *c) Yes; A's signal has not arrived, so B sends and a collision follows
   d) No; B must wait for a token
   why: Tp = 2000 / 2 × 10⁸ = 10 µs. At t1 + 8 µs, A's first bit has not reached B, so B senses idle and sends; the frames then collide.

73. In the same network (2000 m, 2 × 10⁸ m/s), can B start at t1 + 11 µs? (P3-20)
   a) Yes; and a collision follows
  *b) No; A's signal reached B at t1 + 10 µs, so B senses busy
   c) Yes; and no collision happens
   d) No; B must wait 2 × Tp first
   why: Tp = 10 µs. From t1 + 10 µs on, B hears A's signal, so at t1 + 11 µs it senses busy and does not send.

74. On a CSMA/CD bus, Tfr = 40 µs and Tp = 25 µs. A starts at 0 µs and B starts at 23 µs. Which statement is correct? (P3-22)
   a) The frames collide; both A and B detect it
   b) The frames collide; A detects it, but B does not
  *c) The frames collide; B detects it, but A does not
   d) The frames do not collide
   why: A's first bit reaches B at 25 µs, while B is sending (23–63 µs): B detects. B's first bit reaches A at 23 + 25 = 48 µs, but A finished at 40 µs: A does not detect.

75. On a 1-persistent CSMA/CD bus, Tp = 50 µs and Tfr = 120 µs. A and B collide; then A picks R = 0 and B picks R = 1 (TB = R × Tfr). Do the frames collide again? (P3-23)
   a) Yes; both resend at the same moment
   b) Yes; R = 0 always causes another collision
  *c) No; when B is ready to resend, it senses A's frame and waits
   d) No; B gives up after one try
   why: A resends at once (TB = 0). B waits 120 µs, but A's signal reaches B after only 50 µs. When B is ready the line is busy, so B (1-persistent) waits until A's frame has passed.

76. A 10-Mbps CSMA/CD network needs a minimum frame of 512 bits. If the network size stays the same and the rate rises to 1 Gbps, what is the minimum frame size? (P3-25)
  *a) 51,200 bits
   b) 512 bits
   c) 5120 bits
   d) 512,000 bits
   why: 2 × Tp is unchanged, and minimum frame = rate × 2Tp. The rate is 100 times higher, so 512 × 100 = 51,200 bits.

77. A CSMA/CD network runs at 100 Mbps over a 2-km cable (2 × 10⁸ m/s). What is the minimum frame size?
   a) 1000 bits
  *b) 2000 bits
   c) 2048 bits
   d) 4000 bits
   why: Tp = 2000 / 2 × 10⁸ = 10 µs; 2Tp = 20 µs; 10⁸ × 20 × 10⁻⁶ = 2000 bits. (The old key 2048 is wrong; there is no rounding to a power of 2.)

78. A CSMA/CD network runs at 100 Mbps with a maximum cable length of 240 m (2 × 10⁸ m/s). What is the minimum frame size?
  *a) 30 bytes
   b) 300 bytes
   c) 60 bytes
   d) 15 bytes
   why: Tp = 240 / 2 × 10⁸ = 1.2 µs; 2Tp = 2.4 µs; 10⁸ × 2.4 × 10⁻⁶ = 240 bits = 30 bytes.

79. A CSMA/CD network runs at 100 Mbps with a maximum propagation delay of 10 µs. What is the minimum frame size?
   a) 125 bytes
   b) 256 bytes
  *c) 250 bytes
   d) 500 bytes
   why: 2Tp = 20 µs; 10⁸ × 20 × 10⁻⁶ = 2000 bits = 250 bytes.

80. A 10-Mbps CSMA/CD network uses a minimum frame of 64 bytes (2 × 10⁸ m/s). What is the maximum cable length?
  *a) 5120 m
   b) 2560 m
   c) 10,240 m
   d) 1280 m
   why: Tfr = 512 bits / 10⁷ = 51.2 µs = 2Tp, so Tp = 25.6 µs. Length = 2 × 10⁸ × 25.6 × 10⁻⁶ = 5120 m. (Real Ethernet allows much less because of repeater and other delays.)

81. Two stations on a 1-Gbps CSMA/CD network are 500 m apart (2 × 10⁸ m/s). Is a 500-byte minimum frame enough to detect collisions?
   a) Yes, 500 bytes is more than enough
   b) Yes, exactly 500 bytes are needed
   c) No, at least 5000 bytes are needed
  *d) No, at least 625 bytes are needed
   why: Tp = 500 / 2 × 10⁸ = 2.5 µs; 2Tp = 5 µs; 10⁹ × 5 × 10⁻⁶ = 5000 bits = 625 bytes > 500 bytes.

82. A station on a 1-Gbps CSMA/CD network detects a collision 2 µs after it starts sending. How many bytes has it sent?
   a) 200 bytes
   b) 2000 bytes
  *c) 250 bytes
   d) 500 bytes
   why: 10⁹ bit/s × 2 × 10⁻⁶ s = 2000 bits = 250 bytes.

83. A 1500-byte frame is sent on a 10-Mbps CSMA/CD network with a propagation delay of 5 µs. What is the total time (transmission + propagation)?
   a) 1.2 ms
   b) 1.25 ms
  *c) 1.205 ms
   d) 1.5 ms
   why: Tfr = 12,000 bits / 10⁷ = 1.2 ms. Total = 1.2 ms + 0.005 ms = 1.205 ms.

84. A 1500-byte packet is sent at 1 Gbps over 2 km (2.5 × 10⁸ m/s). What are the transmission time and the propagation time?
   a) 12 µs and 4 µs
  *b) 12 µs and 8 µs
   c) 15 µs and 8 µs
   d) 12 ms and 8 ms
   why: Tfr = 12,000 / 10⁹ = 12 µs. Tp = 2000 / 2.5 × 10⁸ = 8 µs.

85. In the figure, A starts at 0 µs and C starts at 4 µs. How long does C transmit before it detects the collision and aborts?  [FIGURE?]
   a) 4 µs
   b) 10 µs
   c) 14 µs
  *d) 6 µs
   why: A's first bit reaches C at 0 + 10 = 10 µs. C started at 4 µs, so it sent for 10 − 4 = 6 µs.

86. In the same figure, how long does A transmit before it detects the collision and aborts?  [FIGURE?]
   a) 6 µs
   b) 10 µs
  *c) 14 µs
   d) 4 µs
   why: C's first bit reaches A at 4 + 10 = 14 µs. A started at 0, so it sent for 14 µs.

87. A CSMA/CD station has collided for the 4th time (K = 4). From which range is R chosen?
   a) 0 to 3
   b) 0 to 7
  *c) 0 to 15
   d) 1 to 16
   why: R is chosen from 0 to 2ᴷ − 1 = 2⁴ − 1 = 15.

88. A CSMA/CD backoff slot is 1 µs. What is the largest possible backoff time after the 5th collision?
  *a) 31 µs
   b) 5 µs
   c) 16 µs
   d) 32 µs
   why: R ≤ 2⁵ − 1 = 31, so the largest backoff is 31 × 1 µs = 31 µs. (The old key 32 forgot the − 1.)

89. Why does a CSMA/CD station send a short jamming signal after it detects a collision?
  *a) To make sure all other stations learn about the collision
   b) To reserve the channel for its next frame
   c) To synchronize the stations' clocks
   d) To tell the receiver the frame size
   why: The jam strengthens the collision so that every station, including the other sender, notices it and discards the damaged frame.

90. The figure shows the energy level on a CSMA/CD channel. Which interval shows a collision?  [FIGURE?]
   a) Interval P
   b) Interval Q
  *c) Interval R
   d) Interval S
   why: Zero energy (P) = idle; normal energy E (Q, S) = one transmission; abnormal energy 2E (R) = two signals at once, a collision.

91. How is CSMA/CD different from ALOHA when sending a frame?
   a) It sends the whole frame and then waits for an acknowledgment
  *b) It transmits and listens at the same time and stops as soon as it detects a collision
   c) It never needs a backoff
   d) It sends only at the start of a time slot
   why: ALOHA sends the whole frame and learns of a collision only from a missing ACK. CSMA/CD senses first and keeps monitoring while sending, aborting early.

92. Why does CSMA/CD need a minimum frame size?
   a) To keep the backoff time short
   b) To raise the data rate
  *c) The sender must still be sending when news of a collision comes back
   d) To fill the channel with jamming bits
   why: A station learns of a collision only while it is transmitting. So Tfr ≥ 2Tp, or the frame would be sent completely before the collision news arrived. words) Explanation

93. Which access method is used in wireless LANs because stations cannot reliably detect collisions?
   a) CSMA/CD
   b) Pure ALOHA
   c) Polling
  *d) CSMA/CA
   why: A wireless station cannot hear a collision while it is sending (its own signal is too strong), so it avoids collisions (CA) instead of detecting them (CD).

94. A reservation system has 8 stations. How many minislots does each reservation frame contain?
   a) 1
   b) 4
   c) 16
  *d) 8
   why: There is one minislot per station; N stations need N minislots.

95. The figure shows the reservation frame of one interval for five stations. Which stations send data in this interval?  [FIGURE?]
  *a) Stations 2, 3 and 5
   b) Stations 1 and 4
   c) Stations 2 and 3 only
   d) All five stations
   why: A 1 in minislot k means station k has reserved a slot. The frame is 0 1 1 0 1, so stations 2, 3, 5 send.

96. Which reservation frame lets only stations 2 and 5 send in the next interval?  [PICTURE OPTIONS]
  *a) 
   b) 
   c) 
   d) 
   why: (picture) minislots 0 1 0 0 1 Only minislots 2 and 5 may hold a 1: 0 1 0 0 1. The others reserve for stations 1 and 4, 2, 3 and 5, or 3 and 5.

97. In polling, the primary has data for a secondary. What does it send first?
   a) A poll frame
   b) A token
   c) A NAK frame
  *d) A select (SEL) frame
   why: Select (primary → secondary) tells the secondary to get ready to receive. Poll is used when the primary wants to receive.

98. The figure shows a polling exchange. Which statement is correct?  [FIGURE?]
   a) A sent data, but it was lost
   b) B selected the primary to receive data
   c) The primary sent data to both A and B
  *d) A had nothing to send; B sent one data frame, which the primary acknowledged
   why: A answers the poll with NAK (nothing to send). B answers with a data frame, and the primary replies with ACK.

99. What is the main drawback of the polling method?
   a) Collisions happen often
  *b) If the primary station fails, the system goes down
   c) Every station needs a token
   d) Stations must sense the channel first
   why: All traffic goes through the primary, so it is a single point of failure. Polling has no collisions.

100. In token passing, when may a station send data?
   a) Whenever it senses the line idle
   b) Only in its own reserved minislot
   c) Whenever the primary polls it
  *d) Only while it holds the token
   why: The token is the right to send. A station sends while it holds the token, then passes it to its successor.

101. Which is a job of token management?
   a) Choosing the backoff number R
  *b) Detecting a lost or destroyed token
   c) Sending jamming signals
   d) Assigning frequency bands
   why: Token management limits holding time, monitors the token, regenerates it if it is lost, and handles priorities.

102. Which diagram shows a star-ring topology, where a failed link can be bypassed?  [PICTURE OPTIONS; FIGURE?]
   a) 
   b) 
   c) 
  *d) 
   why: (picture) stations wired to hub In a star ring the logical ring runs through a central hub, which can bypass a failed link. The others show a physical ring, a dual ring and a bus.

103. What is the main weakness of a physical ring in token passing?
   a) The token must carry the successor's address
   b) Stations need two transmitters
  *c) If one link fails, the whole system fails
   d) A hub is needed
   why: The token must go round every link. One broken link stops the token, so the ring stops.

104. In the dual-ring topology used by FDDI, what is the second ring for?
   a) It doubles the data rate all the time
  *b) It runs in the reverse direction and is used only when a link fails
   c) It carries only the token
   d) It connects the stations to a hub
   why: The secondary ring is a backup in the opposite direction. On a link failure the rings join to form a temporary single ring.

105. In a bus ring (token bus), how does the token reach the right station?
   a) The token follows the physical cable order
   b) The hub forwards it
  *c) The token carries the address of the successor
   d) Every station keeps the token in turn by time slot
   why: On a bus every station hears every frame, so the logical ring is made by addressing the token to the next station.

106. A 12-MHz channel is shared by 4 stations using FDMA, with a 0.5-MHz guard band between adjacent bands. What bandwidth does each station get?
  *a) 2.625 MHz
   b) 3 MHz
   c) 2.5 MHz
   d) 2.875 MHz
   why: 4 bands need 3 guard bands between them: 3 × 0.5 = 1.5 MHz. (12 − 1.5) / 4 = 2.625 MHz.

107. Four stations share an 8-Mbps channel by TDMA with a 20-ms frame. How many bits can each station send per frame?
   a) 160,000
   b) 20,000
  *c) 40,000
   d) 80,000
   why: Each station gets one slot of 20 / 4 = 5 ms per frame at the full 8 Mbps: 8 × 10⁶ × 0.005 = 40,000 bits.

108. CDMA uses a chip rate of 8 Mchips/s and 8-chip codes. What is the maximum data rate per station?
  *a) 1 Mbps
   b) 8 Mbps
   c) 2 Mbps
   d) 64 Mbps
   why: Each data bit is sent as 8 chips, so 8 × 10⁶ / 8 = 1 × 10⁶ bits per second.

109. Four stations use the chips c1 = [+1 +1 +1 +1], c2 = [+1 −1 +1 −1], c3 = [+1 +1 −1 −1], c4 = [+1 −1 −1 +1]. Station 1 sends 0, stations 2 and 3 send 1, station 4 is silent. What is on the channel?
   a) [+1 +1 −1 +3]
  *b) [+1 −1 −1 −3]
   c) [−1 +1 +1 +3]
   d) [+1 −1 +1 −3]
   why: Bit 0 → −1, bit 1 → +1, silent → 0. Channel = −c1 + c2 + c3 = [+1 −1 −1 −3] (add the chips position by position).

110. The channel carries [+1 −1 −1 −3] with the same four chip codes. What does the receiver decode for station 3?
  *a) Bit 1
   b) Bit 0
   c) Silent
   d) It cannot be decoded
   why: Multiply by c3 = [+1 +1 −1 −1] and add: (+1)(+1) + (−1)(+1) + (−1)(−1) + (−3)(−1) = 4. Divide by 4: +1 → bit 1.

111. Which channelization method lets all stations send at the same time over the whole bandwidth?
   a) FDMA
  *b) CDMA
   c) TDMA
   d) Polling
   why: FDMA splits the bandwidth and TDMA splits the time; CDMA separates stations by orthogonal codes, so all share the whole band all the time.
