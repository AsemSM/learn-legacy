# ch4: 78 bank questions (Practice MCQs, Ch. 4 and 6). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

1. A company upgrades its LAN from Standard Ethernet to Gigabit Ethernet. By what factor does the data rate increase?
   a) 10 times
  *b) 100 times
   c) 10,000 times
   d) 1000 times
   why: Standard Ethernet runs at 10 Mbps and Gigabit Ethernet at 1000 Mbps: 1000 ÷ 10 = 100.

2. Which pairing of Ethernet generation and data rate is correct?
   a) Standard Ethernet – 100 Mbps
  *b) Fast Ethernet – 100 Mbps
   c) 10 Gigabit Ethernet – 1 Gbps
   d) Gigabit Ethernet – 10 Gbps
   why: The four generations are Standard (10 Mbps), Fast (100 Mbps), Gigabit (1 Gbps) and 10 Gigabit (10 Gbps).

3. How long does it take to transmit one maximum-size Ethernet frame (1518 bytes, without preamble and SFD) on Fast Ethernet?
   a) 15.18 µs
   b) 12.144 µs
  *c) 121.44 µs
   d) 1214.4 µs
   why: 1518 × 8 = 12,144 bits; 12,144 bits ÷ 100 Mbps = 121.44 µs. (1214.4 µs is the 10-Mbps time; 12.144 µs is the 1-Gbps time.)

4. Ignoring all overhead, how long does it take to send a 50-Mbyte file (1 Mbyte = 106 bytes) over Gigabit Ethernet?
   a) 4 s
  *b) 0.4 s
   c) 0.05 s
   d) 40 s
   why: 50 × 106 × 8 = 4 × 108 bits; 4 × 108 ÷ 109 bps = 0.4 s. Fast Ethernet would need 4 s and Standard Ethernet 40 s.

5. What does the IEEE committee call the 10 Gigabit Ethernet standard?
  *a) 802.3ae
   b) 802.3z
   c) 802.1Q
   d) 802.1d
   why: 10 Gigabit Ethernet is 802.3ae. Gigabit Ethernet is 802.3z, 802.1Q is VLAN frame tagging and 802.1d covers transparent switches.

6. Which Standard Ethernet implementation uses thin coaxial cable with a maximum segment length of 185 m?
   a) 10Base-T
   b) 10Base5
   c) 10Base-F
  *d) 10Base2
   why: Table 4.1: 10Base5 = thick coax, 500 m; 10Base2 = thin coax, 185 m; 10BaseT = UTP, 100 m; 10Base-F = fiber, 2000 m.

7. In the name 10Base5, what do the parts “10”, “Base” and “5” mean?
   a) 10 Mbps, broadband signal, 500 m segment
   b) 10 Mbps, baseband signal, 5 km segment
  *c) 10 Mbps, baseband signal, 500 m segment
   d) 10 stations, baseband signal, 5 repeaters
   why: 10 = data rate (10 Mbps), Base = baseband (digital) signal, 5 = maximum cable length in hundreds of metres (500 m).

8. Two buildings are 1.5 km apart. Which Standard Ethernet implementation can join them with a single cable segment?
  *a) 10Base-F
   b) 10Base2
   c) 10Base5
   d) 10Base-T
   why: Only 10Base-F (fiber, 2000 m) reaches 1.5 km. 10Base5 is limited to 500 m, 10Base2 to 185 m and 10Base-T to 100 m.

9. The figure shows a 10-Mbps Ethernet LAN. Each station connects to a hub by a twistedpair cable up to 100 m long. Which implementation is it?  [FIGURE?]
   a) 10Base5
   b) 100Base-TX
   c) 10Base2
  *d) 10Base-T
   why: A star around a hub, twisted pair, 100 m and 10 Mbps match 10Base-T. 10Base2 and 10Base5 use a coaxial bus; 100Base-TX runs at 100 Mbps.

10. Which kind of signal and encoding does Standard Ethernet use?
  *a) Baseband digital signal with Manchester encoding
   b) Baseband signal with 4B/5B and MLT-3
   c) Baseband signal with 8B/10B and NRZ
   d) Broadband analog signal with QAM
   why: Standard Ethernet sends a baseband (digital) signal at 10 Mbps using Manchester encoding. 4B/5B + MLT-3 is 100Base-TX; 8B/10B + NRZ is Gigabit Ethernet.

11. Use the IEEE 802.3 Manchester rule: bit 0 = high-to-low change in the middle of the bit, bit 1 = low-to-high change in the middle of the bit. Which waveform encodes the bits 1 0 1 1?  [PICTURE OPTIONS]
   a) 
  *b) 
   c) 
   d) 
   why: [Diagram] rises mid-bit for 1 Each 1 must rise and each 0 must fall in the middle of the bit. One wrong waveform has no mid-bit changes (NRZ), one uses the opposite rule, and one encodes 1 0 0 1.

12. Why is Manchester encoding called self-synchronizing?
   a) A parity bit is added to every byte
  *b) Every bit has a transition in its middle
   c) It uses three voltage levels
   d) It sends the clock on a separate wire
   why: The change in the middle of every bit lets the receiver recover the sender's clock.

13. Which Fast Ethernet implementation uses four pairs of UTP cable and 8B/6T encoding?
  *a) 100Base-T4
   b) 100Base-FX
   c) 100Base-TX
   d) 1000Base-T
   why: Table 4.2: 100Base-T4 is the four-wire UTP version with 8B/6T. 100Base-TX and 100Base-FX are two-wire versions.

14. 100Base-TX applies 4B/5B block coding to its 100-Mbps data before MLT-3. What bit rate is fed to the MLT-3 encoder?
   a) 80 Mbps
   b) 100 Mbps
   c) 200 Mbps
  *d) 125 Mbps
   why: 4B/5B sends 5 bits for every 4 data bits: 100 × 5/4 = 125 Mbps.

15. Why did the Fast Ethernet designers not use Manchester encoding on twisted-pair cable?
   a) It is not self-synchronizing
  *b) It would need a 200-Mbaud signal rate
   c) It cannot carry 48-bit addresses
   d) It works only on fiber-optic cable
   why: Manchester needs two signal changes per bit, so 100 Mbps needs 200 Mbaud: too much bandwidth for twisted pair.

16. Standard Ethernet allows a maximum network length of 2500 m. Fast Ethernet keeps the 512-bit minimum frame and uses CSMA/CD with a hub. What is its maximum network length?
  *a) 250 m
   b) 25 m
   c) 2500 m
   d) 25,000 m
   why: Sending 10 times faster with the same minimum frame means a collision must be detected 10 times sooner, so the network must be 10 times shorter: 2500 ÷ 10 = 250 m.

17. Which feature did Fast Ethernet keep unchanged from Standard Ethernet?
   a) The bus topology on coaxial cable
   b) The 2500-m maximum network length
  *c) The frame format and 48-bit address
   d) The 10-Mbps data rate
   why: The goals of Fast Ethernet: upgrade to 100 Mbps, stay compatible, keep the 48-bit address and keep the same frame format.

18. A new 100-Mbps network card is plugged into an older device that supports only 10 Mbps. Which Fast Ethernet feature lets the two agree to work at 10 Mbps?
  *a) Autonegotiation
   b) Carrier extension
   c) The spanning tree algorithm
   d) Frame bursting
   why: Autonegotiation lets two devices negotiate the mode or data rate, so a 10- Mbps device can talk to a 100-Mbps device.

19. Which encoding does 100Base-FX use?
   a) 8B/6T
   b) 8B/10B with NRZ
  *c) 4B/5B with NRZ-I
   d) 4B/5B with MLT-3
   why: Table 4.2: 100Base-FX (fiber) uses 4B/5B + NRZ-I. 100Base-TX uses 4B/5B + MLT-3 and 100Base-T4 uses 8B/6T.

20. A school already has Category 5 twisted-pair cable in every room and wants Gigabit Ethernet without new wiring. Which implementation was designed for this case?
   a) 1000Base-CX
   b) 1000Base-SX
   c) 1000Base-LX
  *d) 1000Base-T
   why: 1000Base-T uses four pairs of Category 5 UTP (100 m). SX and LX need fiber, and CX uses short STP (25 m).

21. Two campus buildings are 3 km apart. Which Gigabit Ethernet implementation can link them with one cable run?
   a) 1000Base-SX
  *b) 1000Base-LX
   c) 1000Base-T
   d) 1000Base-CX
   why: Table 4.3: 1000Base-LX (long-wave fiber) reaches 5000 m. SX reaches 550 m, CX 25 m and T 100 m.

22. In the traditional half-duplex method, Gigabit Ethernet keeps the 512-bit minimum frame. What is its slot time?
  *a) 0.512 µs
   b) 4.096 µs
   c) 51.2 µs
   d) 5.12 µs
   why: 512 bits × 1/1000 µs = 0.512 µs. 51.2 µs is the 10-Mbps value and 5.12 µs the 100-Mbps value.

23. With the traditional half-duplex method, what is the maximum network length of Gigabit Ethernet?
   a) 200 m
   b) 2500 m
  *c) 25 m
   d) 250 m
   why: Collisions must be detected 100 times sooner than in 10-Mbps Ethernet: 2500 m ÷ 100 = 25 m. A 200-m network needs carrier extension.

24. With carrier extension, the minimum frame length is 512 bytes. A station has a 100-byte frame to send. How many bytes of extension must it add?
   a) 0 bytes
   b) 3996 bytes
  *c) 412 bytes
   d) 448 bytes
   why: 512 − 100 = 412 bytes. (448 = 512 − 64 uses the wrong frame size; 3996 = 4096 − 100 mixes bits and bytes.)

25. Why was frame bursting proposed for half-duplex Gigabit Ethernet?
   a) Frames longer than 1518 bytes had to be split
   b) Manchester encoding needed 2 Gbaud
   c) Full-duplex links had too many collisions
  *d) Carrier extension wastes capacity on short frames
   why: With carrier extension every short frame carries padding. Frame bursting sends several frames together, with padding only between them, so they look like one large frame.

26. In full-duplex Gigabit Ethernet, what limits the maximum cable length?
   a) The minimum frame size
  *b) Signal attenuation in the cable
   c) The number of stations
   d) The time to detect a collision
   why: In full-duplex mode there are no collisions and CSMA/CD is not used, so only signal attenuation limits the length.

27. Which encoding do the two-wire Gigabit implementations (1000Base-SX, 1000Base-LX and 1000Base-CX) use?
   a) 4B/5B with MLT-3
   b) 4D-PAM5
   c) Manchester
  *d) 8B/10B with NRZ
   why: Table 4.3: the two-wire versions use 8B/10B with NRZ; the four-wire UTP version uses 4D-PAM5. Manchester would need 2 Gbaud.

28. Which goal was part of the Gigabit Ethernet design?
   a) Use Manchester encoding on all media
  *b) Keep the same minimum and maximum frame lengths
   c) Replace the 48-bit address with a 64-bit address
   d) Drop support for autonegotiation
   why: Gigabit Ethernet keeps the 48-bit address, the frame format and the minimum and maximum frame lengths, and supports autonegotiation.

29. An operator must connect two sites 25 km apart with 10 Gigabit Ethernet. Which implementation from the textbook can span this distance?
   a) 10GBase-SR
   b) 10GBase-X4
  *c) 10GBase-EW
   d) 10GBase-LR
   why: Table 4.4: 10GBase-EW reaches 40 km. LR reaches 10 km, SR 300 m and X4 300 m to 10 km.

30. Why is CSMA/CD not used in 10 Gigabit Ethernet?
   a) Its frames have no source address
  *b) It operates only in full-duplex mode
   c) It uses a bus topology
   d) It uses token passing instead
   why: 10 Gigabit Ethernet works only in full-duplex mode, so there is no contention and no need for CSMA/CD.

31. The WAN PHY of 10 Gigabit Ethernet connects its links through which technology?
   a) Infrared light
   b) Thick coaxial cable
   c) Category 5 UTP
  *d) SONET OC-192
   why: The standard defines LAN PHY (for existing LANs) and WAN PHY, which uses links connected through SONET OC-192.

32. Which block encoding do 10GBase-SR and 10GBase-LR use?
   a) 4B/5B
   b) 8B/6T
  *c) 64B/66B
   d) 8B/10B
   why: Table 4.4: SR and LR use 64B/66B; 10GBase-X4 uses 8B/10B.

33. How is the SFD different from the preamble?
   a) The preamble is checked by the CRC, but the SFD is not
  *b) The SFD ends in 11 and marks where the frame starts
   c) The preamble is 1 byte long and the SFD is 7 bytes long
   d) The SFD carries the source address of the frame
   why: The preamble is 7 bytes of alternating 1s and 0s for alerting and clock synchronization. The 1-byte SFD (10101011) is a flag that marks the start of the frame; its last two bits (11) say the destination address is next.

34. Which bit pattern is the Start Frame Delimiter (SFD)?
   a) 01111110
   b) 10101010
  *c) 10101011
   d) 11111111
   why: The SFD is 10101011. The preamble bytes are 10101010 (alternating bits).

35. At which layer are the preamble and the SFD added to an Ethernet frame?
  *a) Physical layer
   b) Network layer
   c) Transport layer
   d) LLC sublayer
   why: Both are added at the physical layer and are not formally part of the frame.

36. Including the preamble and SFD, how many bits does a minimum-size Ethernet frame occupy on the line?
  *a) 576 bits
   b) 568 bits
   c) 512 bits
   d) 672 bits
   why: 64-byte frame + 7-byte preamble + 1-byte SFD = 72 bytes = 576 bits. (568 bits forgets the SFD.)

37. The figure shows the Ethernet frame. Which field is marked “?”?  [FIGURE?]
   a) Preamble
  *b) Type
   c) Start frame delimiter
   d) CRC
   why: The 2-byte field after the source address is Type. It names the upper-layer protocol carried in the frame (IP, ARP, OSPF and so on).

38. An upper layer gives Ethernet a 30-byte packet. How many bytes of padding are added?
  *a) 16 bytes
   b) 34 bytes
   c) 18 bytes
   d) 0 bytes
   why: The data field must be at least 46 bytes: 46 − 30 = 16 bytes of padding. (34 = 64 − 30 forgets the 18 bytes of header and trailer.)

39. A 4000-byte IP packet must be carried by Ethernet. Ignoring any headers added by fragmentation, what is the minimum number of frames?
   a) 1
   b) 2
   c) 4
  *d) 3
   why: The maximum payload is 1500 bytes: 1500 + 1500 + 1000 = 4000, so 3 frames are needed.

40. A host sends a 10-byte message in one Ethernet frame. What percentage of the frame (without preamble and SFD) is the message?
   a) About 35.7%
   b) About 21.7%
  *c) About 15.6%
   d) About 13.9%
   why: The frame is padded to the 64-byte minimum: 10 ÷ 64 ≈ 15.6%. (21.7% = 10/46 ignores the header; 13.9% = 10/72 counts the preamble and SFD.)

41. A receiver finds that a frame is corrupted because its CRC check fails. What happens?
  *a) The receiver drops the frame silently
   b) The receiver sends a negative acknowledgment
   c) The sender's Ethernet layer resends it after a timeout
   d) The receiver corrects the error using the CRC
   why: Ethernet is connectionless and unreliable: a corrupted frame is discarded silently. Higher-level protocols must find out about the loss.

42. Why does Ethernet limit the maximum frame length to 1518 bytes?
   a) To let the CRC correct errors
   b) To make collision detection work on long cables
  *c) To save buffer memory and prevent monopolizing
   d) To make room for the 48-bit destination address
   why: Two historical reasons: memory was expensive, so a limit reduced buffer size, and a limit prevents one station from blocking the shared medium.

43. Why must an Ethernet frame be at least 64 bytes long?
  *a) So that CSMA/CD can detect a collision before sending ends
   b) So that the NIC buffer is always full
   c) So that every frame can carry an IP header
   d) So the receiver has time to check the CRC
   why: The minimum length is required for the correct operation of CSMA/CD: the sender must still be sending when news of a collision comes back.

44. Which destination address is a multicast address?
   a) 02:1B:3C:4D:5E:6F
  *b) 4B:30:10:21:10:1A
   c) 1C:01:02:03:04:05
   d) 4A:30:10:21:10:1B
   why: Check the second hex digit from the left. B = 1011 is odd, so 4B:… is multicast. 4A, 02 and 1C have an even second digit, so they are unicast; the last byte does not matter.

45. A captured frame shows the source address 01:00:5E:00:00:01. What can you conclude?
   a) It is a valid broadcast source address
   b) It is a valid multicast source address
   c) It is a valid unicast source address
  *d) It is not a valid source address
   why: The second hex digit (1) is odd, so this is a multicast address. A source address is always unicast because a frame comes from only one station.

46. An Ethernet destination address is 07:01:02:03:04:05. What type of address is it?
  *a) Multicast
   b) It depends on the Type field
   c) Broadcast
   d) Unicast
   why: The second hex digit, 7 = 0111, is odd, so the address is multicast. A broadcast address is FF:FF:FF:FF:FF:FF.

47. A station receives an Ethernet frame. In which case does it drop the frame instead of passing the data up?
   a) The destination is its own unicast address
   b) The destination is FF:FF:FF:FF:FF:FF
   c) The destination is a multicast group it belongs to
  *d) The destination is another station's unicast address
   why: A station keeps frames sent to its own address, to a multicast group it belongs to, or to the broadcast address. Frames for other stations are dropped.

48. Which bit tells a receiver whether a destination address is unicast or multicast?
   a) The most significant bit of the last byte
   b) The least significant bit of the last byte
   c) The most significant bit of the first byte
  *d) The least significant bit of the first byte
   why: The least significant bit of the first byte: 0 = unicast, 1 = multicast. Because each byte is sent least significant bit first, it is the first bit on the line.

49. What is the hexadecimal form of the Ethernet address 01011010 00010001 01010101 00011000 10101010 00001111?
  *a) 5A:11:55:18:AA:0F
   b) 5A:21:55:18:AA:0F
   c) A5:11:55:81:AA:F0
   d) 5A:11:55:18:AA:F0
   why: Convert each 4-bit group: 0101 1010 = 5A, 0001 0001 = 11, 0101 0101 = 55, 0001 1000 = 18, 1010 1010 = AA, 0000 1111 = 0F.

50. How does the address 1A:2B:3C:4D:5E:6F appear on the line? (The first bit sent is on the left.)
   a) 01101111 01011110 01001101 00111100 00101011 00011010
   b) 11110110 01111010 10110010 00111100 11010100 01011000
  *c) 01011000 11010100 00111100 10110010 01111010 11110110
   d) 00011010 00101011 00111100 01001101 01011110 01101111
   why: Bytes are sent left to right, but each byte is sent least significant bit first: 1A = 00011010 → 01011000, 2B = 00101011 → 11010100, and so on.

51. The address 47:20:1B:2E:08:EE is sent on the line. What is the first bit sent, and what does it tell the receiver?
   a) 0, so the address is unicast
   b) 1, so the address is broadcast
   c) 0, so the address is multicast
  *d) 1, so the address is multicast
   why: 47 = 01000111. Its least significant bit (1) is sent first, and a first bit of 1 means multicast.

52. A 10Base5 network is 2500 m long. Signals travel at 2 × 108 m/s, and the equipment adds 10 µs of delay. How long does a bit take to travel from one end to the other?
   a) 35 µs
  *b) 22.5 µs
   c) 25 µs
   d) 12.5 µs
   why: Propagation time = 2500 ÷ (2 × 108 ) = 12.5 µs. Adding the 10-µs equipment delay gives 22.5 µs.

53. A 10-Mbps CSMA/CD LAN is 1000 m long, and signals travel at 2 × 108 m/s. Ignore equipment delay. A frame must last at least one round-trip time. What is the minimum frame size?
   a) 200 bits
   b) 50 bits
  *c) 100 bits
   d) 1000 bits
   why: One-way delay = 1000 ÷ (2 × 108 ) = 5 µs; round trip = 10 µs; 10 µs × 10 Mbps = 100 bits.

54. A Standard Ethernet LAN runs at 10 Mbps. The medium is 2500 m long, frames are 512 bits, and signals travel at 2 × 108 m/s. Using Efficiency = 1/(1 + 6.4a), what is the efficiency?
   a) About 24%
   b) About 94%
  *c) About 39%
   d) About 61%
   why: Propagation delay = 12.5 µs and transmission delay = 51.2 µs, so a = 12.5/51.2 ≈ 0.244. Efficiency = 1/(1 + 6.4 × 0.244) ≈ 0.39.

55. A Standard Ethernet LAN runs at 10 Mbps. The medium is 2500 m long, frames are 12,144 bits, and signals travel at 2 × 108 m/s. Using Efficiency = 1/(1 + 6.4a), what is the efficiency?
   a) About 99%
  *b) About 94%
   c) About 50%
   d) About 39%
   why: Transmission delay = 1214.4 µs, so a = 12.5/1214.4 ≈ 0.0103. Efficiency = 1/(1 + 0.066) ≈ 0.94. Longer frames make Ethernet more efficient.

56. In the Ethernet efficiency formula, what does a = (propagation delay)/(transmission delay) represent?
   a) The ratio of payload to header
  *b) The number of frames that fit on the medium
   c) The fraction of frames that collide
   d) The number of stations on the LAN
   why: The slides define a as the number of frames that can fit on the medium: propagation delay divided by transmission delay.

57. A LAN has 100 employees. Each downloads a 10-Mbyte file 10 times during an 8-hour day (1 Mbyte = 106 bytes). What average data rate does the LAN carry for these files?
   a) About 80 Mbps
   b) About 0.35 Mbps
   c) About 22.2 Mbps
  *d) About 2.78 Mbps
   why: 100 × 10 × 10 × 106 × 8 = 8 × 1010 bits in 8 × 3600 = 28,800 s, which is about 2.78 Mbps.

58. One employee must receive a 10-Mbyte file in 1 second (1 Mbyte = 106 bytes). What data rate is needed, and what is the slowest Ethernet generation that can provide it?
   a) 80 Mbps, so Standard Ethernet
   b) 10 Mbps, so Standard Ethernet
   c) 800 Mbps, so Gigabit Ethernet
  *d) 80 Mbps, so Fast Ethernet
   why: 10 × 106 × 8 = 80 × 106 bits in 1 s = 80 Mbps. That is above 10 Mbps but below 100 Mbps, so Fast Ethernet is the slowest that works.

59. Each employee needs 250 kbps for Internet access, and 10 employees may use it at the same time. What data rate must the LAN support for this traffic?
   a) 25 Mbps
   b) 25 kbps
  *c) 2.5 Mbps
   d) 250 kbps
   why: 10 × 250 kbps = 2500 kbps = 2.5 Mbps.

60. Each employee receives 10 e-mails per hour, 100 kbytes each on average (1 kbyte = 1000 bytes). Half of the 100 employees may receive e-mail at the same time. What data rate is needed?
   a) About 13.9 kbps
   b) About 222 kbps
   c) About 2.2 kbps
  *d) About 111 kbps
   why: 50 × 10 × 100,000 × 8 = 4 × 108 bits per hour; 4 × 108 ÷ 3600 s ≈ 111 kbps. (13.9 kbps forgets × 8; 222 kbps counts all 100 employees.)

61. On a Standard Ethernet LAN, 1000-byte frames are sent back to back. A 2-ms burst of noise starts exactly at the beginning of a frame. How many frames are destroyed?
  *a) 3
   b) 25
   c) 2
   d) 1
   why: One frame lasts 8000 bits ÷ 10 Mbps = 0.8 ms. 2 ms covers 2.5 frame times, so the noise hits 3 frames (two fully, the third in part).

62. On a Fast Ethernet LAN, 1000-byte frames are sent back to back. A 2-ms burst of noise starts exactly at the beginning of a frame. How many frames are destroyed?
   a) 20
   b) 250
  *c) 25
   d) 3
   why: One frame lasts 8000 bits ÷ 100 Mbps = 0.08 ms; 2 ms ÷ 0.08 ms = 25 frames exactly.

63. What is the job of ARP (Address Resolution Protocol)?
   a) To find the IP address for a domain name
   b) To detect errors in a received frame
   c) To choose the best route to a network
  *d) To find the link-layer address of a host or router
   why: ARP finds the link-layer (MAC) address of another host or router in the same network.

212. Alice sends a datagram to Bob through R1 and R2, as in the figure. What addresses does the frame on Link 2 carry?  [FIGURE?]
  *a) Link-layer: destination L4, source L3; IP: source N1, destination N6
   b) Link-layer: destination L6, source L1; IP: source N1, destination N6
   c) Link-layer: destination L4, source L3; IP: source N3, destination N4
   d) Link-layer: destination L3, source L4; IP: source N1, destination N6
   why: Link 2 joins R1's right interface (L3) to R2's left interface (L4), so the frame goes L3 → L4. The IP addresses stay end-to-end: Alice (N1) to Bob (N6).

213. As a datagram moves from link to link, which addresses change?
   a) The IP addresses change; the link-layer addresses stay the same
   b) Both kinds of address change
  *c) The link-layer addresses change; the IP addresses stay the same
   d) Neither kind of address changes
   why: Each router builds a new frame for the next link, with new link-layer addresses. The datagram inside keeps its source and destination IP addresses.

214. In which order are addresses written in frames and datagrams?
   a) Both: source then destination
  *b) IP: source then destination; link-layer: destination then source
   c) Both: destination then source
   d) IP: destination then source; link-layer: source then destination
   why: The textbook's convention: in a datagram the source IP comes first; in a frame the destination link-layer address comes first (as in Ethernet).

215. A router is connected to three links. How many pairs of addresses (IP and link-layer) does it have?
   a) One
   b) Two
   c) Six
  *d) Three
   why: Each interface (one per link) has its own IP address and its own link-layer address: 3 pairs. words) Explanation

216. Two hosts on two different links happen to have the same link-layer address. Does this cause a delivery problem? (Q3-24)
   a) Yes, frames will always go to the wrong host
   b) Yes, because IP addresses are built from link addresses
   c) No, because routers ignore link-layer addresses
  *d) No, because a link-layer address is used only inside its own link
   why: linklayer Link-layer addresses only need to be unique on one link; a frame never leaves its link. Routers do use link-layer addresses, but only on each link separately.

217. How large is a unicast link-layer address in Ethernet?
   a) 32 bits (4 bytes)
   b) 64 bits (8 bytes)
  *c) 48 bits (6 bytes)
   d) 128 bits (16 bytes)
   why: Ethernet addresses are 48 bits, written as 12 hex digits in 6 colon-separated bytes. 32 bits is an IPv4 address.

218. Which is the Ethernet broadcast link-layer address?
   a) 00:00:00:00:00:00
   b) A3:34:45:11:92:F1
   c) FF:FF:FF:00:00:00
  *d) FF:FF:FF:FF:FF:FF
   why: Broadcast = all 48 bits set to 1 = FF:FF:FF:FF:FF:FF.

219. What does a multicast link-layer address mean?
  *a) One-to-many communication inside the link
   b) One-to-one communication
   c) One-to-all communication
   d) Communication across the whole Internet
   why: Multicast reaches a group of stations, and only within the local link. One-to-one is unicast; one-to-all is broadcast.

220. In Ethernet, how can you tell that a destination address is a multicast address?
   a) The second hex digit is even (the last bit of the first byte is 0)
   b) The first hex digit is F
   c) All 12 hex digits are the same
  *d) The second hex digit is odd (the last bit of the first byte is 1)
   why: The least significant bit of the first byte is the group bit: 1 = multicast, 0 = unicast. That bit is the last bit of the second hex digit, so an odd digit means multicast. (The textbook says “even”; that is reversed.)

221. Which Ethernet address is a multicast address?
   a) 4A:30:10:21:10:1A
   b) A2:34:45:11:92:F1
   c) 00:1B:44:11:3A:B7
  *d) 47:20:1B:2E:08:EE
   why: Look at the second hex digit: 7 = 0111 ends in 1, so multicast. A (1010), 2 (0010) and 0 (0000) end in 0, so those three are unicast.

222. Example 3.14 in the textbook gives A2:34:45:11:92:F1 as a multicast address. What type of address is it really?
   a) Multicast, because 2 is an even digit
  *b) Unicast, because 2 = 0010 makes the group bit 0
   c) Broadcast, because it starts with A
   d) It is not a valid address
   why: The first byte is A2 = 1010 0010. Its last bit is 0, so the address is unicast. The book's “even digit = multicast” rule is reversed; a multicast example would be A3:34:45:11:92:F1.

223. A student writes A3:34:45:11:92:F1 as the address of a computer's network card (as in Example 3.13). Why can this not be a real card's own address?
   a) It has too many hex digits
   b) Addresses starting with A are reserved for routers
   c) A card's address must start with 00
  *d) The second hex digit 3 is odd, which marks a group (multicast) address
   why: A3 = 1010 0011 ends in 1, so this is a multicast address. A card's own (unicast) address must have an even second digit, e.g. A2:34:45:11:92:F1.

224. A host knows the IP address of its default router but not its link-layer address. Which protocol finds it?
  *a) ARP
   b) DNS
   c) DHCP
   d) ICMP
   why: ARP maps a next-hop IP address to its link-layer address. DNS maps names to IP addresses.

225. Why does a datagram need link-layer addresses in addition to IP addresses?
   a) IP addresses are too long to put in frames
   b) Routers cannot read IP addresses
   c) Link-layer addresses are needed only for broadcasting
  *d) IP addresses name the two ends but not the links the datagram passes through
   why: The IP header never contains the routers' addresses. Each frame needs the link-layer address of the next node to reach it across that link.

226. Which is another name for a link-layer address?
   a) Port number
   b) IP address
   c) Domain name
  *d) MAC address
   why: Link-layer addresses are also called link addresses, physical addresses or MAC addresses.
