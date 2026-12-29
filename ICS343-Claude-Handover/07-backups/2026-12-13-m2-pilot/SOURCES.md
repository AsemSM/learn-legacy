# Where every question comes from

One row per question the student sees: quick checks and Practice or activity slides in the lessons, and the book questions in Practice. The same text is the `src` field on the question in the chapter source and is shown under the question as its Source line. Slide numbers are the page numbers of the professor's PDFs in `01-course-files/chapter-slides/` (they match the number printed on each slide). Book numbers are Forouzan, TCP/IP Protocol Suite 6e, end-of-chapter questions (Q) and problems (P); their text is in `01-course-files/book-questions/`. The course files hold no old exams or quizzes, so no question is sourced to one.

Types: **From the slides** (a class activity on the slides, asked the same way), **Adapted from the slides** (an activity with numbers or form changed), **Written for this deck** (new question, based on the named slide), **Book** (a textbook question).

## Counts

| Chapter | From the slides | Adapted from the slides | Written for this deck | Book | Total |
|---|---|---|---|---|---|
| 3 | 26 | 2 | 66 | 46 | 140 |
| 4 | 0 | 1 | 17 | 12 | 30 |
| 6 | 7 | 2 | 12 | 17 | 38 |

Rule for new questions: see `docs/BRIEF-NEW-CHAPTER.md`, "Every question carries src".

## Chapter 3

| In the deck | Question | Type | Source |
|---|---|---|---|
| Quick check 1 of 60 (slide 6) | A datagram goes from a source host to a destination host through 3 routers. How many... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 3 (its "how many links" question) |
| Slide 9, Activity A1 | Point-to-point or broadcast? | From the slides | Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1, a poll |
| Quick check 2 of 60 (slide 10) | A leased line joins two routers. Which data-link sublayers does that link need? | From the slides | Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1, the leased-line link |
| Quick check 3 of 60 (slide 14) | Why does an ATM link need no flags between cells? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 11 |
| Slide 17, Activity A2 | Byte-stuff a payload | From the slides | Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, class activity A2 (also book P3-1) |
| Quick check 4 of 60 (slide 18) | A 20-byte payload contains 3 flag bytes and 2 ESC bytes. How many bytes long is the... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 14 |
| Slide 19, Practice · byte stuffing | Stuff it, then unstuff it | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, in the format of class activity A2 |
| Slide 23, Activity A3 | Bit-stuff a payload | From the slides | Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, class activity A3 (also book P3-2) |
| Quick check 5 of 60 (slide 25) | A payload is a 0 followed by fifteen 1s: 0111111111111111 . How many bits does the... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18 |
| Quick check 6 of 60 (slide 26) | Data 0111110 is sent by a sender who thinks: "the bit after the five 1s is already 0, so... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18 |
| Slide 27, Practice · bit stuffing | Stuff it, then unstuff it | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, in the format of class activity A3 |
| Quick check 7 of 60 (slide 30) | A fast server sends frames to a slow embedded device faster than the device can store... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 21 |
| Quick check 8 of 60 (slide 31) | In stop-and-wait, a frame arrives but its CRC check fails. What happens next? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 22 |
| Quick check 9 of 60 (slide 36) | Sent 0000000000 , received 0001011000 . What is the length of the burst error? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 3 |
| Quick check 10 of 60 (slide 42) | Using the C(3, 2) code (00→000, 01→011, 10→101, 11→110), the receiver gets 101 . What... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 11 |
| Quick check 11 of 60 (slide 46) | A linear code has the codewords 0000, 0111, 1011, 1100 . What is d min ? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 14 |
| Quick check 12 of 60 (slide 50) | A C(5, 4) even-parity codeword suffers two bit errors, both in the data part. What... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 19 |
| Quick check 13 of 60 (slide 53) | Which error pattern can two-dimensional parity miss ? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 21 |
| Quick check 14 of 60 (slide 59) | In CRC division, the current window is 0110 and the divisor is 1011 . What do you XOR... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 26 |
| Quick check 15 of 60 (slide 60) | Divisor 1011 . The codeword 1001110 is sent, and the last bit flips, so 1001111 arrives.... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 27 |
| Quick check 16 of 60 (slide 65) | The generator is 1100101 . With what probability is a burst of length 7 detected? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 32 |
| Quick check 17 of 60 (slide 69) | 4-bit traditional checksum. The data is 5, 9, 14 . What checksum is sent? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 37 |
| Quick check 18 of 60 (slide 72) | A code has d min = 5 . What is it guaranteed to do? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 42 |
| Quick check 19 of 60 (slide 78) | A Hamming receiver finds that P4 and P2 fail and P1 passes . Which position does it flip? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 46 |
| Slide 79, Practice · B1 | How far does a 2-ms burst reach? | From the slides | Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5, class activity B1 (also book P3-3) |
| Slide 80, Practice · burst drill | How many bits does the noise hit? | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5, in the format of class activity B1 |
| Slide 81, Practice · B2 | Codewords and distances | From the slides | Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15, class activity B2 (also book P3-6) |
| Slide 82, Practice · Hamming distance drill | Distances and d min | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 12 |
| Slide 83, Practice · B3 | Find the parity bit | From the slides | Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 22, class activity B3 (also book P3-9) |
| Slide 84, Practice · parity drill | Even and odd parity | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 17 |
| Slide 85, Practice · B4 | Generate a CRC codeword | From the slides | Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 28, class activity B4 (also book P3-10) |
| Slide 86, Practice · CRC drill | Sender and receiver | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 26 |
| Slide 87, Practice · B5 | Choosing a generator | From the slides | Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34, class activity B5 |
| Slide 88, Practice · B6 | Swapped data items | From the slides | Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39, class activity B6 (also book Q3-16) |
| Slide 89, Practice · checksum drill | Wrapped sums and complements | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 37 |
| Slide 90, Practice · B7 | Sizing a Hamming code | From the slides | Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47, class activity B7 (also book Q3-11) |
| Slide 91, Practice · Hamming code drill | Parity bits and bad bits | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 44 |
| Quick check 20 of 60 (slide 93) | Two 16-bit words swap places during transmission. Which method can detect it? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39 (the idea of class activity B6) |
| Quick check 21 of 60 (slide 98) | Which HDLC frame type is used only for flow and error control and carries no user data? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 4 |
| Quick check 22 of 60 (slide 102) | B sends an S-frame RR with N(R) = 5. What does it tell A? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5 |
| Slide 106, Class question C1 | Reading HDLC frames | From the slides | Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9, class activity C1 |
| Quick check 23 of 60 (slide 107) | Class question C1, part c: decode the control field 10 01 0 101 (first bit on the left). | From the slides | Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9, class activity C1, part c |
| Quick check 24 of 60 (slide 108) | A sends I-frames with N(S) = 3, 4, 5, 6. Frame 4 fails B's CRC check, and B uses REJ.... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 8 |
| Quick check 25 of 60 (slide 109) | A sends I-frames with N(S) = 6, 7, 0 and all three arrive correctly. B answers with RR.... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5 |
| Slide 110, Practice · Be router B | Be router B | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 8 |
| Slide 111, Practice · Control fields | Decode and build control fields | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5, in the format of class activity C1 |
| Quick check 26 of 60 (slide 113) | Which of these is NOT a service PPP provides? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 11 |
| Quick check 27 of 60 (slide 118) | A PPP link is set up with no authentication. Right after the options are agreed in the... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 13 |
| Quick check 28 of 60 (slide 120) | Which statement about CHAP is TRUE? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 15 |
| Quick check 29 of 60 (slide 125) | A PPP frame arrives with protocol field 0x8021. What is in its payload? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 14 |
| Slide 127, Class question C2 | When the login fails | From the slides | Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 20, class activity C2 |
| Quick check 30 of 60 (slide 128) | Class question C2: a PAP login fails because the password is wrong. Which phases does... | From the slides | Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 20, class activity C2, last part |
| Quick check 31 of 60 (slide 129) | Why does multilink PPP need a sequence number, when ordinary PPP has none? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 19 |
| Slide 130, Practice · PPP frame size | Size PPP frames | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 12 |
| Slide 131, Practice · Protocol field | Read the protocol field | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 14 |
| Quick check 32 of 60 (slide 139) | Which statement describes a random-access network? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 6 |
| Quick check 33 of 60 (slide 147) | D1. Stations in an ALOHA network send frames of 1000 bits at 1 Mbps . What is the... | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15, class activity D1 (also book Q3-20) |
| Quick check 34 of 60 (slide 148) | A slotted ALOHA network sends 500-bit frames at 250 kbps. What is the vulnerable time? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 14 |
| Quick check 35 of 60 (slide 152) | D2. A pure ALOHA network runs at G = ½ . What happens to the throughput if G rises to 1... | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 19, class activity D2 (also book Q3-21) |
| Quick check 36 of 60 (slide 154) | D3. A pure ALOHA network has a data rate of 10 Mbps . What is the maximum number of... | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22, class activity D3 (also book P3-24) |
| Quick check 37 of 60 (slide 155) | Slotted ALOHA reaches its maximum throughput when G is: | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17 |
| Slide 159, D4 · Example | Follow one frame down the wire | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 27, class activity D4 (also book Q3-22) |
| Quick check 38 of 60 (slide 160) | Why can CSMA not eliminate collisions? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 25 |
| Quick check 39 of 60 (slide 166) | A station uses p-persistent CSMA with p = 0.3 and finds the channel idle . What does it... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 29 |
| Quick check 40 of 60 (slide 170) | In CSMA/CD, how does station A learn that its frame collided? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 33 |
| Quick check 41 of 60 (slide 174) | D5. T p = 3 µs and T fr = 5 µs in a CSMA/CD network. Can a collision always be detected? | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37, class activity D5, first part |
| Quick check 42 of 60 (slide 175) | D5. A 10-Mbps CSMA/CD network needs a minimum frame of 512 bits . Keeping the network... | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37, class activity D5, second part (also book P3-25) |
| Quick check 43 of 60 (slide 178) | D6. Stations A and B on a CSMA/CD bus are 2000 m apart, and signals travel at 2 × 10 8... | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 42, class activity D6 (also book P3-20) |
| Quick check 44 of 60 (slide 179) | D7. A bus with two stations: T fr = 40 µs , T p = 25 µs . A starts sending at 0 µs , B... | From the slides | Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44, class activity D7 (also book P3-22) |
| Quick check 45 of 60 (slide 180) | A CSMA/CD network runs at 100 Mbps and its maximum propagation time is 5 µs . What is... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 36 |
| Quick check 46 of 60 (slide 181) | T p = 20 µs and T fr = 30 µs. A starts at 0 µs, B at the far end starts at 15 µs. Who... | Adapted from the slides | Adapted from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44, class activity D7 (new times) |
| Quick check 47 of 60 (slide 184) | Which pairing is correct? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17 |
| Slide 185, Practice · ALOHA | ALOHA with fresh numbers | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slides 15 to 22, in the format of class activities D1 to D3 |
| Slide 186, Practice · CSMA/CD | CSMA/CD with fresh numbers | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slides 27 to 44, in the format of class activities D4 to D7 |
| Quick check 48 of 60 (slide 193) | Five stations use reservation. The reservation frame, written under the labels 5 4 3 2 1... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 4 |
| Quick check 49 of 60 (slide 194) | In a polling system, the primary has a frame to deliver to secondary B. What does the... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 6 |
| Quick check 50 of 60 (slide 199) | Which of these is a random-access protocol? | From the slides | Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12, class activity E1, first part |
| Slide 201, Practice · reservation frames | Practice: read and write reservation frames | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 4 |
| Quick check 51 of 60 (slide 205) | Four stations share a channel with TDMA. In one frame, station 3 has nothing to send.... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 16 |
| Slide 211, Practice · E2 decode | Your turn: decode a CDMA channel | From the slides | Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 21, class activity E2 |
| Slide 212, Practice · CDMA drill | CDMA drill | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20 |
| Slide 213, Practice · Walsh tables | Walsh table drill | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 19 |
| Quick check 52 of 60 (slide 214) | A receiver computes channel · c 3 and gets 0. What did station 3 send? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20 |
| Quick check 53 of 60 (slide 215) | You need CDMA codes for 5 stations from a Walsh table. What is the smallest table you... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 19 |
| Slide 217, Practice · take-home activity | One channel, three ways to split it | From the slides | Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 24, take-home activity |
| Slide 218, Practice · channelization numbers | Channelization numbers drill | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 24, in the format of the take-home activity |
| Quick check 54 of 60 (slide 219) | In CDMA, all four stations transmit at the same time in the same band, and their signals... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 18 |
| Slide 220, Practice · which family? | Practice: which family is it? | Written for this deck | Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12, in the format of class activity E1 |
| Quick check 55 of 60 (slide 223) | A bit-oriented frame's payload happens to contain 01111110, the same pattern as the... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18 |
| Quick check 56 of 60 (slide 224) | A code has d min = 3. What can it guarantee? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 42 |
| Quick check 57 of 60 (slide 225) | A receiver divides a received codeword by the generator and gets a non-zero remainder... | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 27 |
| Quick check 58 of 60 (slide 226) | Why must a CSMA/CD frame take at least 2 × T p to send? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 36 |
| Quick check 59 of 60 (slide 227) | Which of these access methods can have collisions? | Adapted from the slides | Adapted from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12, class activity E1 (its second part as multiple choice; also book Q3-25) |
| Quick check 60 of 60 (slide 228) | In CDMA, how does a receiver recover station 2's bit from the channel signal? | Written for this deck | Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20 |
| Practice, Q3-1 | Complete the comparison between the physical layer and the data-link layer. | Book | Book (Forouzan 6e), Ch. 3, Q3-1 |
| Practice, Q3-2 | True or false, about point-to-point and broadcast links. | Book | Book (Forouzan 6e), Ch. 3, Q3-2; see Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1 |
| Practice, Q3-3 | Explain why flags are needed when we use variable-size frames. | Book | Book (Forouzan 6e), Ch. 3, Q3-3 |
| Practice, Q3-4 | Why can't we use bit stuffing in character-oriented framing to change a flag byte that... | Book | Book (Forouzan 6e), Ch. 3, Q3-4 |
| Practice, Q3-24 | Can two hosts in two different networks have the same link-layer address? | Book | Book (Forouzan 6e), Ch. 3, Q3-24 |
| Practice, P3-1 | Byte-stuff this payload. E is the escape byte, F is the flag byte, D is any other data... | Book | Book (Forouzan 6e), Ch. 3, P3-1; also asked as class activity A2 on Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15 |
| Practice, P3-2 | Bit-stuff the following frame payload:0001111111001111101000111111111110000111 | Book | Book (Forouzan 6e), Ch. 3, P3-2; also asked as class activity A3 on Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19 |
| Practice, Q3-5 | How does a single-bit error differ from a burst error? | Book | Book (Forouzan 6e), Ch. 3, Q3-5 |
| Practice, Q3-6 | Complete the definition. | Book | Book (Forouzan 6e), Ch. 3, Q3-6 |
| Practice, Q3-7 | A dataword is 20 bits and its codeword is 25 bits. Find k, r and n, and the redundant... | Book | Book (Forouzan 6e), Ch. 3, Q3-7 |
| Practice, Q3-8 | We add two redundant bits to each 8-bit dataword. Find the number of valid and invalid... | Book | Book (Forouzan 6e), Ch. 3, Q3-8 |
| Practice, Q3-9 | What is the minimum Hamming distance of a code? | Book | Book (Forouzan 6e), Ch. 3, Q3-9 |
| Practice, Q3-10 | If we want to be able to detect 2-bit errors, what should the minimum Hamming distance be? | Book | Book (Forouzan 6e), Ch. 3, Q3-10 |
| Practice, Q3-11 | The Hamming code has dmin = 3, with n = 2r − 1 and k = n − r. Find the number of bits in... | Book | Book (Forouzan 6e), Ch. 3, Q3-11; also asked as class activity B7 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47 |
| Practice, Q3-12 | In CRC, the dataword is 5 bits and the codeword is 8 bits. How many 0s are added to the... | Book | Book (Forouzan 6e), Ch. 3, Q3-12 |
| Practice, Q3-13 | In CRC, which generator (divisor) guarantees the detection of a single-bit error? | Book | Book (Forouzan 6e), Ch. 3, Q3-13 |
| Practice, Q3-14 | In CRC, which generators guarantee the detection of an odd number of errors? Pick all... | Book | Book (Forouzan 6e), Ch. 3, Q3-14 |
| Practice, Q3-15 | The CRC generator is 1100101. What is the probability of detecting a burst error of... | Book | Book (Forouzan 6e), Ch. 3, Q3-15 |
| Practice, Q3-16 | 16-bit data items are sent with the traditional checksum. Two data items are swapped... | Book | Book (Forouzan 6e), Ch. 3, Q3-16; also asked as class activity B6 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39 |
| Practice, Q3-17 | Can a traditional checksum be all 0s? True or false. | Book | Book (Forouzan 6e), Ch. 3, Q3-17 |
| Practice, P3-3 | What is the maximum effect (bits corrupted) of a 2-ms burst of noise on data sent at… | Book | Book (Forouzan 6e), Ch. 3, P3-3; also asked as class activity B1 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5 |
| Practice, P3-4 | Apply XOR to each pair, then pick the interpretation. | Book | Book (Forouzan 6e), Ch. 3, P3-4 |
| Practice, P3-5 | Which single fact proves that the code {00000, 01011, 10111, 11111} is not linear? | Book | Book (Forouzan 6e), Ch. 3, P3-5 |
| Practice, P3-6 | Find each Hamming distance. | Book | Book (Forouzan 6e), Ch. 3, P3-6; also asked as class activity B2 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15 |
| Practice, P3-7 | Table 3.3 is the C(7, 4) CRC code with divisor 1011 (the code in the "Cyclic codes"... | Book | Book (Forouzan 6e), Ch. 3, P3-7 |
| Practice, P3-8 | CRC-8 from Table 3.4 is 100000111. | Book | Book (Forouzan 6e), Ch. 3, P3-8; see Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34, class activity B5 |
| Practice, P3-9 | Assuming even parity, find the parity bit for each data unit. | Book | Book (Forouzan 6e), Ch. 3, P3-9; also asked as class activity B3 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 22 |
| Practice, P3-10 | Dataword 101001111, divisor 10111. Generate the CRC codeword at the sender by binary... | Book | Book (Forouzan 6e), Ch. 3, P3-10; also asked as class activity B4 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 28 |
| Practice, Q3-18 | Explain why there is only one address field (instead of two) in an HDLC frame. | Book | Book (Forouzan 6e), Ch. 3, Q3-18; also asked as class activity C1, first part on Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9 |
| Practice, Q3-19 | Which of the following is a random-access protocol? | Book | Book (Forouzan 6e), Ch. 3, Q3-19 |
| Practice, Q3-20 | Stations in a pure Aloha network send frames of 1000 bits at 1 Mbps. What is the... | Book | Book (Forouzan 6e), Ch. 3, Q3-20; also asked as class activity D1 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15 |
| Practice, Q3-21 | A pure Aloha network runs at G = ½ (S = 0.184). Work out the new throughput in each case. | Book | Book (Forouzan 6e), Ch. 3, Q3-21; also asked as class activity D2 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 19 |
| Practice, Q3-22 | The propagation delay in a broadcast network is 5 μs and the frame transmission time is... | Book | Book (Forouzan 6e), Ch. 3, Q3-22; also asked as class activity D4 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 27 |
| Practice, Q3-23 | The propagation delay in a broadcast network is 3 μs and the frame transmission time is... | Book | Book (Forouzan 6e), Ch. 3, Q3-23 |
| Practice, P3-13 | Only three stations are active in a slotted Aloha network: A, B and C. In each slot they... | Book | Book (Forouzan 6e), Ch. 3, P3-13 |
| Practice, P3-16 | One useful LAN parameter is the number of bits that fit in 1 meter of the medium, nb/m.... | Book | Book (Forouzan 6e), Ch. 3, P3-16 |
| Practice, P3-17 | The bit length of the medium, Lb, is how many bits the medium holds at any time. Find it... | Book | Book (Forouzan 6e), Ch. 3, P3-17 |
| Practice, P3-18 | The parameter a is the number of frames that fit in the medium between two stations, a =... | Book | Book (Forouzan 6e), Ch. 3, P3-18 |
| Practice, P3-19 | In a bus CSMA/CD network with a data rate of 10 Mbps, a collision occurs 20 μs after the... | Book | Book (Forouzan 6e), Ch. 3, P3-19 |
| Practice, P3-20 | A and B are on a bus CSMA/CD network, 2000 m apart, propagation speed 2 × 10⁸ m/s. A... | Book | Book (Forouzan 6e), Ch. 3, P3-20; also asked as class activity D6 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 42 |
| Practice, P3-21 | A bus 1-persistent CSMA/CD network has Tp = 25.6 μs and Tfr = 51.2 μs. Station A fails... | Book | Book (Forouzan 6e), Ch. 3, P3-21 |
| Practice, P3-22 | A bus with two stations: Tfr = 40 μs, Tp = 25 μs. A starts sending at 0 μs and B at 23... | Book | Book (Forouzan 6e), Ch. 3, P3-22; also asked as class activity D7 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44 |
| Practice, P3-23 | A bus 1-persistent CSMA/CD network, Tp = 50 μs, Tfr = 120 μs. A and B both start sending... | Book | Book (Forouzan 6e), Ch. 3, P3-23 |
| Practice, P3-24 | A pure ALOHA network has a data rate of 10 Mbps. What is the maximum number of 1000-bit... | Book | Book (Forouzan 6e), Ch. 3, P3-24; also asked as class activity D3 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22 |
| Practice, P3-25 | In a CSMA/CD network with a data rate of 10 Mbps, the minimum frame size is 512 bits for... | Book | Book (Forouzan 6e), Ch. 3, P3-25; also asked as class activity D5, second part on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37 |
| Practice, Q3-25 | Explain why collision is an issue in random-access protocols but not in... | Book | Book (Forouzan 6e), Ch. 3, Q3-25; also asked as class activity E1, second part on Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12 |

## Chapter 4

| In the deck | Question | Type | Source |
|---|---|---|---|
| Quick check 1 of 13 (slide 5) | The IEEE 802 standards for LANs are defined in which layers? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 4 |
| Quick check 2 of 13 (slide 9) | An upper layer gives Ethernet 30 bytes of data. How long is the frame, not counting... | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19 |
| Quick check 3 of 13 (slide 11) | Alice's packet is on Link 2, between R1 (L4) and R2 (L5). What are the frame and packet... | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 7 (its figure) |
| Quick check 4 of 13 (slide 17) | Which destination address is multicast? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9 |
| Quick check 5 of 13 (slide 18) | How are the ARP request and reply sent? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 10 |
| Slide 19, Practice · Address drill | Bits on the wire, both ways | Written for this deck | Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 8, like its worked example |
| Quick check 6 of 13 (slide 22) | In differential Manchester, how is a 0 sent? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 11 |
| Slide 25, Practice · Waveform drill | Read the waveform | Written for this deck | Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 11 |
| Quick check 7 of 13 (slide 31) | Which is TRUE about Fast Ethernet compared with Gigabit Ethernet? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slides 16 and 18 |
| Quick check 8 of 13 (slide 32) | Which reaches the longest cable length? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 18 |
| Slide 33, Practice · Efficiency drill | Efficiency with new numbers | Written for this deck | Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 15, like its efficiency example |
| Slide 34, Practice · Table drill | Fast and Gigabit facts | Written for this deck | Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slides 16 to 18 |
| Quick check 9 of 13 (slide 39) | Why does Ethernet have a MINIMUM frame length? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19 |
| Slide 40, Practice · Frame length drill | Frame length with real numbers | Written for this deck | Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 19 |
| Quick check 10 of 13 (slide 45) | A 12-port switch has one station per port, all full duplex. How many collision domains,... | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 23 |
| Quick check 11 of 13 (slide 46) | 10 Mbps, 512-bit frame, 1000 m cable, S = 2×10⁸ m/s. Efficiency = 1/(1 + 6.4a) is about: | Adapted from the slides | Adapted from Ch4 slides (261-Ch04-LANs.pdf), slide 15, efficiency example (1000 m cable instead of 2500 m) |
| Quick check 12 of 13 (slide 47) | Which statement about Standard Ethernet is FALSE? | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 6 |
| Quick check 13 of 13 (slide 48) | The source address of an Ethernet frame is: | Written for this deck | Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9 |
| Practice, Q4-1 | Match each Ethernet generation to its data rate. | Book | Book (Forouzan 6e), Ch. 4, Q4-1 |
| Practice, Q4-2 | Which of these are Standard Ethernet (10 Mbps) implementations? Pick all that apply. | Book | Book (Forouzan 6e), Ch. 4, Q4-2; see Ch4 slides (261-Ch04-LANs.pdf), slide 12, its figure and table |
| Practice, Q4-3 | Three of these are the common Fast Ethernet implementations. Which one is not? | Book | Book (Forouzan 6e), Ch. 4, Q4-3 |
| Practice, Q4-4 | The four common Gigabit Ethernet implementations are 1000Base-SX, -LX, -CX and -T4.... | Book | Book (Forouzan 6e), Ch. 4, Q4-4 |
| Practice, Q4-6 | How is the preamble field different from the SFD field? | Book | Book (Forouzan 6e), Ch. 4, Q4-6; see Ch4 slides (261-Ch04-LANs.pdf), slide 6, its frame figure |
| Practice, Q4-7 | What is the difference between unicast, multicast and broadcast addresses? | Book | Book (Forouzan 6e), Ch. 4, Q4-7 |
| Practice, P4-1 | What is the hexadecimal equivalent of this Ethernet address?01011010 00010001 01010101... | Book | Book (Forouzan 6e), Ch. 4, P4-1 |
| Practice, P4-2 | How does the Ethernet address 1A:2B:3C:4D:5E:6F appear on the line in binary? | Book | Book (Forouzan 6e), Ch. 4, P4-2; see Ch4 slides (261-Ch04-LANs.pdf), slide 8, its worked example |
| Practice, P4-3 | An Ethernet destination address is 07:01:02:03:04:05. What type is it? | Book | Book (Forouzan 6e), Ch. 4, P4-3; see Ch4 slides (261-Ch04-LANs.pdf), slide 9, its figure |
| Practice, P4-4 | A 10Base5 cable is 2500 m long and the signal travels at 200,000,000 m/s. How long does... | Book | Book (Forouzan 6e), Ch. 4, P4-4; see Ch4 slides (261-Ch04-LANs.pdf), slide 15, the same calculation |
| Practice, P4-6 | On a Standard Ethernet LAN the average frame is 1000 bytes. A burst of noise lasts 2 ms.... | Book | Book (Forouzan 6e), Ch. 4, P4-6 |
| Practice, P4-5 | You design a LAN for 100 employees. Find the data rate each use needs, in bps.a. Each... | Book | Book (Forouzan 6e), Ch. 4, P4-5 |

## Chapter 6

| In the deck | Question | Type | Source |
|---|---|---|---|
| Slide 2, Warm-up | Shout, ask, or mail? | From the slides | Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 3, activity 1 (warm-up) |
| Quick check 1 of 13 (slide 7) | A top hub connects two lower hubs, each with 4 stations. How many collision domains are... | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 10 |
| Quick check 2 of 13 (slide 8) | A station sends a frame through a hub to station B. Which stations receive the frame? | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 9 |
| Quick check 3 of 13 (slide 14) | A switch's table is empty. Host A (port 1) sends a frame to host B (port 2). What does... | From the slides | Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3, first frame |
| Quick check 4 of 13 (slide 15) | Which statement about a layer-2 switch is TRUE? | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 13 |
| Slide 16, Practice · be the switch | Be the switch | From the slides | Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3 |
| Quick check 5 of 13 (slide 23) | Three switches form a triangle: S1 (ID 5), S2 (ID 3), S3 (ID 9). Cost is hop count.... | Adapted from the slides | Adapted from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4 (three switches, new IDs) |
| Quick check 6 of 13 (slide 24) | What does the spanning tree algorithm do to remove loops? | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 21 |
| Slide 25, Practice · find the tree | Find the tree | From the slides | Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4, then new networks |
| Slide 26, Practice · which ports block | Which ports block? | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26 (the textbook example) |
| Slide 27, Practice · the four steps | Put the steps in order | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 21 |
| Quick check 7 of 13 (slide 31) | Which device connects independent networks and changes the MAC addresses of the frames... | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 31 (and activity 5 on slide 29) |
| Quick check 8 of 13 (slide 32) | What addresses does each interface of a router have? | Adapted from the slides | Adapted from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 29, activity 5 (item 4 as multiple choice) |
| Quick check 9 of 13 (slide 40) | A switch has VLAN 1 (3 stations) and VLAN 2 (3 stations). A VLAN 2 station sends a... | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 36 |
| Quick check 10 of 13 (slide 41) | "Ports 4, 10 and 12 are placed in VLAN 2." This describes grouping by: | From the slides | Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6, item 4 |
| Quick check 11 of 13 (slide 42) | Initial VLAN setup is done by hand, and later moves happen on their own. This... | From the slides | Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6, item 3 |
| Slide 43, Practice · does the VLAN change? | Does the VLAN change? | Written for this deck | Written for this deck (new problems each time) from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, in the format of activity 6 |
| Slide 44, Practice · exit ticket | Fill in the blanks | From the slides | Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 45, activity 8 (exit ticket) |
| Slide 45, Practice · count the domains | Count the domains | Written for this deck | Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slides 21 and 22, and Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 36 |
| Quick check 12 of 13 (slide 46) | Which IEEE standard defines the criteria for transparent (learning) switches? | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 14 |
| Quick check 13 of 13 (slide 47) | Which is NOT one of the ways switches share VLAN membership information? | Written for this deck | Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 41 |
| Practice, Q6-3 | Complete the sentence. | Book | Book (Forouzan 6e), Ch. 6, Q6-3 |
| Practice, Q6-1 | What do we mean when we say that a switch can filter traffic? Why is filtering important? | Book | Book (Forouzan 6e), Ch. 6, Q6-1; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 11 |
| Practice, Q6-9 | True or false, about a link-layer switch filtering traffic. | Book | Book (Forouzan 6e), Ch. 6, Q6-9 |
| Practice, Q6-2 | What is a transparent switch? | Book | Book (Forouzan 6e), Ch. 6, Q6-2 |
| Practice, Q6-4 | After spanning tree runs, what is the difference between a forwarding port and a... | Book | Book (Forouzan 6e), Ch. 6, Q6-4 |
| Practice, P6-2 | In Figure 6.5 (two LANs joined by two switches, both tables empty), host F in LAN 2... | Book | Book (Forouzan 6e), Ch. 6, P6-2; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 20, its figure, mirrored |
| Practice, P6-3 | Same network as Figure 6.5, both tables empty. Host B in LAN 1 sends a frame to host C,... | Book | Book (Forouzan 6e), Ch. 6, P6-3 |
| Practice, P6-45 | Figure 6.5 again. True or false? | Book | Book (Forouzan 6e), Ch. 6, P6-4 and P6-5 |
| Practice, P6-6 | Figure 6.13: four switches joined through four LANs in a ring. S1 has the smallest ID.... | Book | Book (Forouzan 6e), Ch. 6, P6-6; same method as Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26 (a different network) |
| Practice, P6-7 | Figure 6.14: three switches and three LANs. S1 has the smallest ID. Tap the port(s) that... | Book | Book (Forouzan 6e), Ch. 6, P6-7 |
| Practice, P6-1 | Complete both sentences. | Book | Book (Forouzan 6e), Ch. 6, P6-1; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 31, its table |
| Practice, Q6-10 | Which one has more overhead, a switch or a router? Explain your answer. | Book | Book (Forouzan 6e), Ch. 6, Q6-10 |
| Practice, Q6-5 | How does a VLAN save a company time and money? | Book | Book (Forouzan 6e), Ch. 6, Q6-5; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 32 and 33, their example |
| Practice, Q6-6 | How does a VLAN add security to a network? | Book | Book (Forouzan 6e), Ch. 6, Q6-6 |
| Practice, Q6-7 | True or false, about how a VLAN reduces traffic. | Book | Book (Forouzan 6e), Ch. 6, Q6-7 |
| Practice, Q6-8 | What can a vendor use as the basis for VLAN membership? Pick all that apply. | Book | Book (Forouzan 6e), Ch. 6, Q6-8; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 37, and activity 6 on slide 39 |
| Practice, Q6-11 | Which one has more overhead, a hub or a switch? | Book | Book (Forouzan 6e), Ch. 6, Q6-11 |
