# Errata: where the professor's slides are wrong, inconsistent or silent

One row per flag the student sees. A flag is a muted line on a slide (`<p class="muted">` whose text starts with "The slide", "Your slide", "The slides", "Two oddities", "The textbook figure" or "The solutions"), or a note in a quick check's text. Page numbers are the PDF pages in `01-course-files/chapter-slides/` (they match the number printed on each slide).

`tools/lint_content.py` checks this table both ways: every row's **Flag starts with** text must appear in that chapter's content, and every muted flag in the content must start with the text of one row. Add the row when you add the flag.

| Chapter | PDF | Page | The slide says | What is right | Flag starts with |
|---|---|---|---|---|---|
| ch3 | 261-Ch03-Module1_Datalink_Basics_Framing_1.pdf | 20 | A3 answer: "one in each run of five 1s" | The first run is seven 1s; it still gets one stuffed 0 | The slide's answer says "one in each run of five 1s" |
| ch3 | 261-Ch03-Module1_Datalink_Basics_Framing_1.pdf | 21 | Both nodes labelled "Producer" | The receiving node is the consumer | Your slide's figure labels both nodes "Producer" |
| ch3 | 261-Ch03-Module3_HDLC_PPP.pdf | 13, 20 | Phase diagram has no arrow for a failed login | C2's solution goes Authenticate to Terminate | The professor's phase diagram has no arrow for a failed login |
| ch3 | 261-Ch03-Module4_Random_access.pdf | 31 | p-persistent, channel busy: "Wait for the next slot" | Slide 30's flow diagram and the book keep sensing | The slide's table says "wait for the next slot" |
| ch3 | 261-Ch03-Module4_Random_access.pdf | 45 | D7 answer: "the rule of M4-27 is broken" | The rule T_fr ≥ 2 × T_p is on slide 36 | (The slide's answer points to M4-27 |
| ch3 | 261-Ch03-Module5_Controlled_access_Channelization.pdf | 20 | C_2 = [+1 +1 +1 −1] in the figure | The W_4 row [+1 −1 +1 −1], which the figure's own sum and decoding use | The textbook figure prints station 2 |
| ch3 | 261-Ch03-Module5_Controlled_access_Channelization.pdf | 23 | Channelization called "controlled-access" | The roadmap and E1 treat it as its own family | Some summaries call channelization |
| ch4 | 261-Ch04-LANs.pdf | 16, 17 | 100Base-TX "STP" in the table, "Cat 5 UTP" in the figure; FX 185 m | Teach TX as "Cat 5 UTP or STP" (both are used); keep FX 185 m as the course value and note the standard reaches about 2 km | Two oddities on the slide |
| ch4 | 261-Ch04-LANs.pdf | 18 | Table row "1000Base-T4" | 1000Base-T, as in the slide's tree | The slide table writes "1000Base-T4" |
| ch4 | 261-Ch04-LANs.pdf | 19 | Figure: "Fmax = 1500 Bytes"; bullet: max 1518 bytes | 1500 is the largest data field; the largest frame is 1518 bytes | The slide's figure writes F |
| ch6 | Chapter6_Devices_VLANs.pdf | 13 | Switch: "No collisions: send any time" | True only with full duplex (Ch4 slides 22, 23) | The line "no collisions: send any time" holds for full-duplex links |
| ch6 | Chapter6_Devices_VLANs.pdf | 36 | Only "a VLAN is a broadcast domain" | Not on the slides: each router interface is its own broadcast domain | The router stopping the broadcast follows from |
