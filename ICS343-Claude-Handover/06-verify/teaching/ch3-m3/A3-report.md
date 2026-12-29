# A3 report: flow check and delete-test, Ch3 Module 3 (HDLC and PPP)

Ids drop the `ch3:` prefix.

## Pass 1: retelling from the spine only

1. Flags, stuffing and a CRC make frames, but a link also needs rules for who sends, numbering, acks and opening and closing, so a DLC protocol is the full rule book.
2. HDLC is bit-oriented, and because stations must agree who talks, it has NRM (primary commands) and ABM (equals), and ABM is common today.
3. Its frames come in three types on one skeleton, and the address field always holds the secondary, "to" or "from".
4. The control field carries the type and the numbers, so N(S) numbers a frame and N(R) names the next expected, wrapping 0 to 7.
5. S-frames turn N(R) into RR, RNR, REJ or SREJ, so a receiver can acknowledge, pause, or ask for a resend.
6. A bank session uses U-frames to open, I-frames to send, RR to acknowledge, and DISC and UA to close.
7. But PPP makes the opposite choice: no flow control and no sequence numbers, and a bad frame is silently discarded.
8. It keeps an HDLC-like frame with a protocol field and escape byte 7D, and because the link must be set up first, it moves through phases from Dead to Open and back, with data only in Open.
9. The protocol field tells LCP, PAP, CHAP, IPCP and IP data apart, and CHAP is safer because the password never crosses the link.
10. Multilink PPP needs sequence numbers, a failed login never reaches Network or Open, so HDLC repairs errors while PPP adds login and address setup.

## Seams (spine)

| Slide | Previous last sentence | This first sentence | Note |
|---|---|---|---|
| who-is-allowed-to-talk-first | "A DLC protocol is the full rule book for one link: ..." | "HDLC, High-level Data Link Control, is bit-oriented: ..." | mild; the bridge ("its first question is who ... talk") is in 83's body, not its last line |
| why-one-address-is-enough | "The FCS is a 2- or 4-byte CRC." | "A letter's envelope carries two addresses, the receiver's and the sender's." | jump; the link is 85's mid-slide forward reference |
| size-a-ppp-frame | "The escape byte is 7D." | "The same count, now with stuffing." | "the same count" is not in the spine |
| agreeing-the-rules-and-logging-in | "Agree the house rules with LCP, ... check out with LCP again." | "A home router connects to its ISP's server over PPP." | mild; bridge "Next, the real thing" sits mid-slide |
| one-logical-frame-over-several-channels | "IPCP is IP's value with an 8 in front." | "One value in the protocol table, 0x003D, has not appeared in the session." | refers to a table not in the text |
| hdlc-and-ppp-side-by-side | "Only the middle changes: a failed login cuts out Network and Open, ..." | "Both protocols put each frame between flags 01111110 ..." | mild; summary restart |

Seams: 6 (2 strong, 4 mild).

## Implied meaning in first or last sentences

| Slide | Quote | Missing |
|---|---|---|
| size-a-ppp-frame | "The same count, now with stuffing." | Which count (the 108-byte example on 99) |
| getting-an-address-surfing-hanging-up | "The same session, continued." | Names it only by reference (home router to ISP, 107) |
| one-logical-frame-over-several-channels | "One value in the protocol table" | No protocol table exists in the text |
| u-opens-and-closes-i-talks-s-says-uh-huh | "their numbers" | N(S) and N(R) not named |
| reading-hdlc-frames | "The second protocol makes the opposite choice." | Which choice (repair vs no repair) |

## Pass 2: delete-test

| Slide | Fully present elsewhere? | Where |
|---|---|---|
| a-ppp-session-is-like-checking-in-to-a-hotel | Yes | Phases on 101, protocol per phase on 103, same order in 107 and 108, table on 112; the analogy is its only new content |
| reading-hdlc-frames (address part) | Yes | why-one-address-is-enough states it almost word for word; the decode part is needed as the class activity |
| hdlc-and-ppp-side-by-side | Yes, by design | Every row is stated on 84 to 112; keep as the module summary |
| All other teaching slides | No | Each adds at least one fact used later |

## Unclear places (full text)

| Slide | Quote | Problem |
|---|---|---|
| why-one-address-is-enough | "Every exchange is between the **primary** and a **secondary**." | Does not hold in ABM, the mode called common on 84 |
| eight-bits-that-run-the-conversation | "The type then decides how the other bits are read." | Field positions only by example and figure labels |
| eight-bits-that-run-the-conversation | "near the end of the bank session" | Forward reference to an unintroduced session |
| eight-bits-that-run-the-conversation | "(The professor's figure only names the P/F bit; its meaning is from the textbook.)" | Provenance aside in the student's text |
| four-ways-to-say-got-it-or-send-again | "stop sending for now" vs "the sender must slow down" | RNR defined two ways |
| an-error-a-reply-and-goodbye | "N(R) points at the bad frame itself" | Why the receiver knows the number of a discarded frame |
| what-ppp-does-and-what-it-leaves-out | "network-layer protocols", "the layers above it", "payloads" | Undefined in this module |
| an-hdlc-style-frame-with-a-protocol-label | "1110 = E" | Hex letters untaught |
| size-a-ppp-frame | "Frame size1 + 1 + 1 ..." and the "Worked example." heading over a transition sentence | Broken structure |
| from-no-wire-to-surfing-and-back | "along the dashed arrow" / "After successful authentication" | Diagram only in app; failure path missing |
| one-link-many-protocols-one-label | "Each phase is run by a different protocol" | LCP runs two phases |
| sending-the-password ... / agreeing-the-rules ... | "three steps (... compare)" vs "three frames: challenge, response and success" | Step count does not map to frames |
| agreeing-the-rules-and-logging-in | "1500-byte frames" | 99: payload, not frame, is up to 1500 |
| one-logical-frame-over-several-channels | "several channels" | Channel undefined |
| when-the-login-fails | "Try it on paper first. One step is not on the phase diagram ..." then "The slide's phase diagram has no arrow for a failed login." | Gives the answer before the try, and twice |
| hdlc-and-ppp-side-by-side | "Both modules so far assumed a link with one station at each end" | Which modules; contradicts HDLC multipoint |

## Chain comparison

| Chain | Recovered from spine? |
|---|---|
| 1 DLC protocol as full rule book | Yes |
| 2 NRM/ABM, ABM common because both routers have data | Partly: the "because both routers have data" reason is not in the spine |
| 3 three frame types; address names the secondary | Yes; the reason (primary is always the other party) only in full text |
| 4 control field, N(S), N(R), S codes | Yes |
| 5 bank session incl. REJ repair, piggyback, C1 | Partly: open, RR and close recovered; REJ repair, piggybacking and C1 not visible in the spine |
| 6 PPP drops numbering, adds login and address | Partly: the drop is recovered; "home link needs login and address more than repair" is not in the spine |
| 7 PPP frame and size formula | Partly: protocol field and 7D recovered; the size formula is not in the spine |
| 8 phases and protocol per phase | Yes |
| 9 CHAP safer; real session; multilink sequence numbers | Yes, except the real session's ordering of values |
| 10 C2 failed login; HDLC vs PPP; Module 4 | Partly: failed login recovered; the turn to Module 4 is not in the spine |

Recovered fully: 4 of 10 (1, 3, 4, 8). Partly: 6 (2, 5, 6, 7, 9, 10). Missed: 0. Main cause of partial recovery: last sentences are mostly Remember boxes, which restate facts but carry no bridge to the next slide; the bridges sit mid-slide.
