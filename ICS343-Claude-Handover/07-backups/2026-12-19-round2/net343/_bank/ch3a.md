# ch3a: 26 bank questions (Practice MCQs, Ch. 3 part 1). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

1. The figure shows the path of a packet from Alice to Bob. How many separate node-tonode (data-link) connections does the packet use on its way?  [FIGURE?]
   a) 4
   b) 6
  *c) 5
   d) 7
   why: Six nodes in a row (Alice, R2, R4, R5, R7, Bob) are joined by 6 − 1 = 5 links. Each link is one node-to-node data-link connection.

2. In the same path (Alice, R2, R4, R5, R7, Bob), how many data-link layers are involved at router R4 while it forwards the packet?
  *a) Two: one for the incoming link and one for the outgoing link
   b) One, shared by both links
   c) Three: LAN, WAN and the router itself
   d) None, routers work only at the network layer
   why: A router is attached to two links here. It removes the frame with the datalink layer of the incoming link and builds a new frame with the data-link layer of the outgoing link.

3. Communication at the application, transport and network layers is end-to-end. How is communication at the data-link layer described?
  *a) Node-to-node
   b) End-to-end
   c) Process-to-process
   d) Host-to-host only
   why: The data-link layer only moves a frame across one link, from one node to the next node. The upper layers work endto-end.

4. Which statement best distinguishes communication at the data-link layer from communication at the physical layer? (Q3-1)
   a) The data-link layer moves bits as signals; the physical layer packs bits into frames
   b) Both layers deliver packets end-to-end between the two hosts
  *c) The data-link layer delivers frames between two adjacent nodes; the physical layer moves individual bits as signals
   d) The physical layer adds addresses; the data-link layer only adds timing
   why: Both layers are node-to-node, but the units differ: the data-link layer handles frames (with header, addresses and error check); the physical layer only turns bits into signals.

5. Two friends talk using their cellular phones. What kind of link are they using? (Q3-2)
  *a) A broadcast link, because the air is shared by many users
   b) A point-to-point link, because only two people talk
   c) A dedicated link, because each call has its own wire
   d) A multipoint link controlled by a primary station
   why: The radio channel between a phone and the cell tower is shared by all phones in the cell. A shared medium is a broadcast link, even though the call itself is between two people.

6. A leased line connects exactly two routers and is used only by them. Which sublayer(s) does the data-link layer of this link need?
   a) Only the media-access-control (MAC) sublayer
   b) Both DLC and MAC sublayers
   c) Neither; the physical layer is enough
  *d) Only the data-link-control (DLC) sublayer
   why: A point-to-point link has no other users to compete with, so no media access control is needed. Framing and error control (DLC) are still needed.

7. For which of the following links is a media-access-control (MAC) sublayer needed?
   a) A fiber link joining two switches
   b) A leased line joining two routers
   c) A dial-up telephone line between two modems
  *d) A Wi-Fi network in a classroom
   why: Only Wi-Fi is a shared (broadcast) medium where many stations compete. The other three are pointto-point links, which need only DLC.

8. Which diagram correctly shows the data-link layer of a broadcast link?  [PICTURE OPTIONS; FIGURE?]
   a) 
  *b) 
   c) 
   d) 
   why: (picture) DLC above MAC A broadcast link needs both sublayers, with DLC on top and MAC below it (next to the physical layer). A DLC-only layer is the point-to-point case.

9. The MAC sublayer deals with which issues?
   a) Issues common to point-to-point and broadcast links
   b) Routing of packets between networks
   c) Bit synchronization between sender and receiver
  *d) Issues specific to broadcast (shared) links only
   why: DLC covers issues common to both kinds of link (framing, error control). MAC covers only access to a shared medium.

10. A 20 MB message is sent in one very large frame instead of many small frames. What is the main drawback?
   a) The receiver cannot find the sender address
   b) Bit stuffing becomes impossible
   c) The physical layer cannot synchronize the bits
  *d) A single-bit error forces the whole large frame to be resent
   why: Error control works per frame. With one huge frame, any single error means resending all 20 MB; with small frames only the damaged frame is resent.

11. ATM uses fixed-size frames called cells. Why does fixed-size framing not need flags?
   a) Each cell carries a length field
   b) ATM uses bit stuffing instead
  *c) The size itself acts as the delimiter
   d) ATM links never have errors
   why: Every ATM cell is 53 bytes, so the receiver knows where each cell ends simply by counting bytes.

12. Why are flags needed when frames have variable size? (Q3-3)
   a) To carry the sender and receiver addresses
   b) To detect bit errors in the payload
  *c) To mark where one frame ends and the next begins
   d) To tell the receiver the frame priority
   why: With variable sizes the receiver cannot count to find the boundary, so a special flag pattern marks the start and end of each frame.

13. Why can we not use bit stuffing in character-oriented framing to change a flag byte that appears in the text? (Q3-4)
  *a) Data are handled as whole 8-bit characters, so one inserted bit would break the character boundaries
   b) Bit stuffing adds too many bits for text
   c) Character-oriented protocols have no flags
   d) The flag in character-oriented framing is only 1 bit long
   why: A character-oriented receiver reads 8 bits at a time. One extra bit would shift every following character, so a whole extra byte (the escape byte) is used instead.

14. In character-oriented framing, what is the size of the flag?
   a) 1 bit
   b) 2 bytes
  *c) 1 byte (8 bits)
   d) Variable, equal to the header size
   why: Character-oriented protocols work in 8-bit characters, so the flag is one special 8-bit character.

15. In a character-oriented protocol, E is the escape byte, F is the flag byte and D is any other data byte. Byte-stuff this payload (P3-1): D E D D F D D E E D F D
  *a) D E E D D E F D D E E E E D E F D
   b) D E D D E F D D E E D E F D
   c) D E E D D E F D D E E D E F D
   d) E D E D D F E D D E E D F E D
   why: Put an extra E in front of every E and every F in the data. The payload has 3 E bytes and 2 F bytes, so 5 escape bytes are added.

16. Using the same payload D E D D F D D E E D F D (12 bytes), how many bytes does the stuffed payload contain?
   a) 12
   b) 15
  *c) 17
   d) 19
   why: 12 original bytes + 5 escape bytes (one for each of the 3 E and 2 F bytes) = 17 bytes.

17. A receiver gets the stuffed payload D E E E F D (E = escape, F = flag, D = data). What data are passed to the upper layer?
   a) D E E F D
   b) D F D
   c) D E E E F D
  *d) D E F D
   why: Read left to right. Each E is an escape: drop it and keep the next byte as data. D, (E)E → E, (E)F → F, D gives D E F D.

18. A sender must send the data D F D E D (E = escape, F = flag). Which frame shows correct byte stuffing?  [PICTURE OPTIONS]
   a) 
   b) 
   c) 
  *d) 
   why: (picture) D E F D E E D An E goes in front of the F and in front of the E: D E F D E E D. The other frames miss an escape, put the escape after the byte, or add an extra one.

19. Byte stuffing in a character-oriented protocol adds one extra byte whenever the data contain:
   a) Only a flag byte
  *b) A flag byte or an escape byte
   c) Only an escape byte
   d) Any byte whose value is greater than 127
   why: A flag in the data must be escaped so it is not taken as the frame end; an escape in the data must also be escaped so it is not taken as an escape.

20. Why is the trend moving from character-oriented framing toward bit-oriented framing?
   a) Bit-oriented framing needs no delimiter
   b) Character-oriented framing cannot carry addresses
  *c) Modern codes such as Unicode use 16- and 32-bit characters that conflict with 8-bit characters
   d) Bit-oriented framing has no stuffing overhead
   why: Text, audio, video and Unicode data are not built from 8-bit characters, so an 8-bit-character framing scheme no longer fits. Bit-oriented framing treats data as a plain bit stream.

21. Bit-stuff the following payload (P3-2): 0001111111001111101000111111111110000111
  *a) 00011111011001111100100011111011111010000111
   b) 0001111111001111100100011111011111010000111
   c) 00011111011001111101000111110111110110000111
   d) 000111110110011111010001111101111101110000111
   why: Scan the bits and insert a 0 after every run of five 1s (the counter restarts after each stuffed 0). This happens 4 times, giving 44 bits.

22. How many bits are stuffed into the payload 0001111111001111101000111111111110000111?
   a) 2
   b) 3
   c) 5
  *d) 4
   why: The payload has runs of 7, 5 and 11 ones. A 0 is stuffed after each group of five 1s: 1 + 1 + 2 = 4 bits.

23. The bit pattern 01111110 appears in the data of a bit-oriented frame. What is actually sent?
   a) 01111110
   b) 0111111010
  *c) 011111010
   d) 001111110
   why: After the 0 come five 1s, so a 0 is inserted: 0 11111 0 then the remaining 1 0 → 011111010. The data can no longer look like a flag.

24. In bit stuffing, when does the sender add an extra 0?
   a) After every six consecutive 1s
  *b) After a 0 followed by five consecutive 1s, whatever the next bit is
   c) Only when the next bit after five 1s is also 1
   d) Before every flag found in the data
   why: The rule does not look ahead: after any five 1s in a row the 0 is always added, so the receiver can always remove it.

25. The figure shows a received bit-oriented frame. What data are passed to the upper layer after unstuffing?  [FIGURE?]
  *a) 0111111111110111110
   b) 0111110111110101111100
   c) 0111111011111011111
   d) 011111111111011111100
   why: Remove the 0 that follows each run of five 1s in the data field 0111110111110101111100. 3 zeros are removed, leaving 0111111111110111110.

26. How does the receiver tell a real flag 01111110 from data in a bit-oriented frame?
  *a) The sender never lets six 1s in a row appear in the data, so 01111110 can only be a flag
   b) Real flags are sent at a higher voltage
   c) The header carries the position of the flag
   d) The receiver counts bytes from the start of the frame
   why: Bit stuffing breaks every run of five 1s in the data, so six 1s in a row can appear only in a flag.
