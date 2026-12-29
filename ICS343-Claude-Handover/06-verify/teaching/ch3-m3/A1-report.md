# A1 report: no-context read-through, Ch3 Module 3 (HDLC and PPP)

Reader: student with no networking knowledge, closed world. Ids below drop the `ch3:` prefix. Slide numbers are the deck positions (83 to 114).

## Per slide (condensed; every finding is in the table)

- **83 hdlc-and-ppp-the-rules-that-run-a-link.** Retell: a DLC protocol is the full rule book (who sends, numbering, acks, open/close) on top of flags, stuffing and CRC (83). Concrete-before-rule: no, it is an overview. Flow: good, picks up Modules 1 and 2 by restating them.
- **84 who-is-allowed-to-talk-first.** Retell: NRM has one primary commanding secondaries; ABM has two equal combined stations, point-to-point only (84). Analogies (teacher/class, phone call) good; reason for ABM given.
- **85 three-frame-types-one-skeleton.** Retell: I carries data and can piggyback an ack, S only flow/error control, U manages the link; all share flag, address, control, FCS, flag (85). Worked 6-byte S-frame is a good concrete case.
- **86 why-one-address-is-enough.** Retell: the one address field always names the secondary, "to" going down, "from" coming back (86). Envelope analogy good. Got lost on ABM (finding 12).
- **87 check.** Answered B from 85 before reading: yes.
- **88 eight-bits-that-run-the-conversation.** Retell: type bits 0/10/11, N(S) own number, N(R) next expected, 3 bits wrap at 7 (88). Field positions only inferable from the worked example.
- **89 four-ways-to-say-got-it-or-send-again.** Retell: RR 00, RNR 10, REJ 01, SREJ 11 and what N(R) means for each (89). Reason for REJ resending later frames given. Good.
- **90, 91 checks.** Answered both (B, B) from 88 and 89: yes.
- **92 u-opens-and-closes-i-talks-s-says-uh-huh.** Retell: SABM/UA/DISC open and close, I talks, S is the listener (92). New names arrive inside an analogy slide, acceptable.
- **93 opening-the-link-and-sending-data.** Retell: SABM, UA, I0, I1, RR N(R)=2 (93). Strong concrete session.
- **94 an-error-a-reply-and-goodbye.** Retell: I2 fails CRC, REJ 2, resend, B piggybacks N(R)=3 in its own I0, DISC/UA (94).
- **95 check.** Answered B from 89 and 94: yes.
- **96 reading-hdlc-frames.** Retell: C1 solved: one address, three control fields decoded (96). Solution printed directly under "Try it on paper first".
- **97 what-ppp-does-and-what-it-leaves-out.** Retell: PPP gives framing, negotiation, multi-protocol payloads, optional login, address setup; no flow control, no sequence numbers, silent discard (97). Several undefined networking terms.
- **98 check.** Answered C from 97: yes.
- **99 an-hdlc-style-frame-with-a-protocol-label.** Retell: 7E FF 03, protocol field, payload up to 1500, FCS, 7E; escape 7D; 108-byte example (99). Hex letters not taught.
- **100 size-a-ppp-frame.** Retell: each 7E or 7D payload byte adds one byte; 300-byte packet gives 311 (100). Layout broken (finding 34).
- **101 from-no-wire-to-surfing-and-back.** Retell: Dead, Establish, Authenticate (optional), Network, Open, Terminate, Dead; data only in Open (101). Reason for Network before Open given. Failure path missing.
- **102 check.** Answered B from 101: yes.
- **103 one-link-many-protocols-one-label.** Retell: LCP, PAP/CHAP, IPCP, IP data share the link and the protocol field tells them apart (103).
- **104 sending-the-password-or-proving-you-know-it.** Retell: PAP sends the password, CHAP answers a fresh challenge with f(challenge, password) (104). Replay reason given. Good.
- **105 check.** Answered B from 104: yes.
- **106 a-ppp-session-is-like-checking-in-to-a-hotel.** Retell: hotel analogy maps phases to protocols (106). Restates 101 and 103.
- **107, 108 PPP in action.** Retell: LCP 2 frames, CHAP 3 frames, IPCP gets 203.0.113.25, IP data 0x0021, LCP terminate, Dead (107, 108).
- **109 check.** Answered B from 103: yes.
- **110 one-logical-frame-over-several-channels.** Retell: multilink PPP splits one frame over channels in 0x003D frames and needs sequence numbers because arrival order changes (110).
- **111 check.** Answered B from 110: yes.
- **112 when-the-login-fails.** Retell: wrong PAP password goes Establish C021, Authenticate C023, Terminate C021, never Network or Open (112).
- **113 hdlc-and-ppp-side-by-side.** Retell: HDLC numbers and repairs, PPP drops bad frames but adds login and address (113).

Quick checks: 9 of 9 answerable from earlier slides.

Does it read like lecture slides from a good book? Mostly yes: one voice, continuous prose, a reason box on most concept slides, two full step-through sessions, worked numbers. It falls short in four ways: networking terms the course never defines here (router, IP, network layer, payload, channel, hex digits); provenance remarks that break the voice ("the professor's figure", "the professor's example"); two slides whose layout is broken in text (100, 112); and one real conceptual hole (the address field under ABM).

## Findings table

| # | Slide | Sev | Kind | Quote | What is missing |
|---|---|---|---|---|---|
| 1 | 83 | low | undefined | "Module 1 cut a stream of bits into frames." | What a frame is, in one clause |
| 2 | 83 | med | undefined | "HDLC is the classic one: bit-oriented" ... "byte-oriented" | Bit/byte-oriented used before 84 and 99 define them |
| 3 | 83 | med | undefined | "PPP is what a home router uses" | Router never defined, yet used on most slides |
| 4 | 83 | low | implied | "a remainder computed from the frame's bits" | Remainder of which division |
| 5 | 83 | low | undefined | figure label "Ethernet frames" | Ethernet unknown |
| 6 | 84 | med | implied | "sends **commands**, and the **secondary** stations only send **responses**" | What makes a frame a command or a response |
| 7 | 84 | low | implied | "waits until the primary asks it" | How it asks (poll, P=1) only in the app model and 88 |
| 8 | 84 | low | teaching | "because "either side" needs exactly two sides" | Circular reason for point-to-point only |
| 9 | 84 | low | wording | "asynchronous balanced mode" | What "asynchronous" means here |
| 10 | 85 | low | implied | "then something or nothing" | Name the middle field per type |
| 11 | 85 | low | implied | "computed exactly as in Module 2" | Relies on recall |
| 12 | 86 | med | lost | "Every exchange is between the **primary** and a **secondary**." | In ABM (84, the common mode) both ends are combined stations; whose address goes in the field is never said |
| 13 | 86 | low | flow | "Why one address is enough is the first part of class activity C1, which comes after the HDLC session, and the whole answer to book question Q3-18." | Admin note breaks the story |
| 14 | 88 | med | implied | "The type then decides how the other bits are read." | Bit positions of N(S), P/F, N(R) and the S code are never stated in prose, only inferable from the label list and examples |
| 15 | 88 | low | flow | "(The professor's figure only names the P/F bit; its meaning is from the textbook.)" | Provenance note, breaks voice |
| 16 | 88 | med | implied | "The frame 0 000 0 011 turns up again near the end of the bank session." | Bank session not introduced until 92 and 93 |
| 17 | 88 | low | implied | "sent by a secondary it means "final..."" | Meaning of P/F between ABM combined stations |
| 18 | 88 | low | implied | "its 2 + 3 code bits name a command" | Which bits; where P/F sits in a U-frame |
| 19 | 89 | med | wording | "stop sending for now" vs table "the sender must slow down" | Two different meanings for RNR |
| 20 | 89 | low | implied | "they are not in the order the names suggest" | What order the names suggest |
| 21 | 89 | low | undefined | "ACK", "NAK" in the table | Abbreviations never expanded |
| 22 | 93 | low | implied | "The numbers let several frames be on the line at once." | Why numbering enables it |
| 23 | 94 | med | implied | "N(R) points at the bad frame itself" | B discarded the frame, so how B knows it was frame 2 (it is the next expected) is not said |
| 24 | 94 | low | implied | "the worked example of the control-field slide" | Referral instead of restating |
| 25 | 96 | low | implied | "P/F = 1" | Poll or final here; sender unknown |
| 26 | 96 | low | implied | "The second protocol makes the opposite choice." | Which choice |
| 27 | 97 | med | undefined | "several network-layer protocols, not only IP" / "the layers above it" | Network layer, layers, IP never defined |
| 28 | 97 | med | undefined | "payloads" | Payload defined only on 99 |
| 29 | 97 | low | undefined | "dial-up modem" | Unknown device |
| 30 | 99 | med | teaching | "0111 = 7 and 1110 = E" | Hex digits A to F (E = 14) not taught |
| 31 | 99 | low | undefined | "0x0021" | 0x prefix unexplained (earlier "hex 7E") |
| 32 | 99 | low | implied | "is padded if it is short" | Padded to what |
| 33 | 99 | low | undefined | "the broadcast address" | Broadcast undefined at this point |
| 34 | 100 | med | flow | "Frame size1 + 1 + 1 ..." and "**Worked example.** Before the first of these frames can carry data, though..." | Formula label runs into formula; the "Worked example" heading sits on a transition sentence, the computation is above it; no Remember |
| 35 | 100 | low | implied | "The frame below" | Figure exists only in the app |
| 36 | 101 | med | implied | "along the dashed arrow straight to Network" | The diagram and its arrows are not in the text |
| 37 | 101 | med | lost | "After **successful authentication**" | What happens on failure; answered only on 112 (the app model shows it, the text does not) |
| 38 | 101 | low | undefined | "no carrier" | Carrier only glossed as "nothing on the line" |
| 39 | 103 | low | wording | "Each phase is run by a different protocol" | LCP runs two phases, Dead none |
| 40 | 103 | med | implied | Remember: "0x003D multilink fragment" | Value appears with no text on this slide; no protocol table in the text |
| 41 | 104 | low | teaching | "whose result does not reveal the password" | No concrete f shown |
| 42 | 104/107 | med | wording | "three steps (challenge, response ..., compare)" vs "three frames: challenge, response and success" | Steps vs frames do not match |
| 43 | 107 | med | wording | "1500-byte frames" | 99 says the payload is up to 1500, not the frame |
| 44 | 107 | low | undefined | "its ISP's server" | Server undefined |
| 45 | 108 | low | undefined | "203.0.113.25" | IP address format unexplained |
| 46 | 110 | med | implied | "One value in the protocol table" | No protocol table in the text |
| 47 | 110 | med | undefined | "made of **several channels**" | Channel undefined |
| 48 | 110 | low | flow | "In the professor's example" | Voice break; where the sequence number sits is not said |
| 49 | 112 | med | flow | "Try it on paper first. One step is not on the phase diagram ... a failed login goes from Authenticate straight to Terminate" then "The slide's phase diagram has no arrow for a failed login." | Answer given before the try, then said twice |
| 50 | 112 | low | implied | "The slide's phase diagram" | Which slide |
| 51 | 113 | med | wording | "Both modules so far assumed a link with one station at each end, or a primary in charge." | Which two modules; HDLC multipoint has many stations |
| 52 | 102 | low | implied | "Look for the dashed arrow on the phase diagram." | Diagram only in the app |

## Counts

By severity: high 0, medium 21, low 31 (total 52).

By kind: implied 22, undefined 14, wording 6, flow 5, teaching 3, lost 2.

## Five worst places

1. 86: "Every exchange is between the **primary** and a **secondary**." (ABM has no single primary; the rule is unexplained for the common mode.)
2. 88: "The type then decides how the other bits are read." (field positions never stated in words)
3. 101: "After **successful authentication** it reaches **Network**" (failure path withheld until 112)
4. 100: "Frame size1 + 1 + 1 ..." / "**Worked example.** Before the first of these frames can carry data, though, ..." (broken slide layout)
5. 97: "payloads from several network-layer protocols, not only IP" (three undefined terms in one phrase)
